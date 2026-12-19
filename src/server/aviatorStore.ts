import { waitUntil } from '@vercel/functions';
import {
  AviatorEngine,
  type AviatorAccountAdapter,
  type AviatorBetHistoryItem,
  type AviatorLiveSnapshot,
  type AviatorRoundRecord,
} from './aviatorEngine.ts';
import {
  type AviatorPersistedState,
  demoUser,
  persistedAviatorState,
  persistStoreToDisk,
  registerAviatorStateHydrator,
  registerAviatorStateProvider,
  siteSettings,
  usersById,
  vipRewardTiers,
} from './store.ts';
import { checkSpendAllowed, computeVipLevelForExp } from './bonusVip.ts';
import { isSqlConfigured } from '../db/index.ts';
import {
  type AviatorSqlUserBalanceRow,
  mutateAviatorStateLocked,
  readAviatorAndUserFromSql,
} from '../db/sqlSync.ts';

let inFlightAviatorTx = false;
const modifiedUserIdsInTx = new Set<number>();
let localAviatorVersion = 0;
let hasPersistedLiveStateInDb = false;
let inFlightAviatorRead: Promise<void> | null = null;
let inFlightCrashCommit: Promise<void> | null = null;
let localTxChain: Promise<unknown> = Promise.resolve();

function applySqlUserBalance(info: AviatorSqlUserBalanceRow) {
  const user = usersById.get(info.id);
  if (user) {
    user.balance = info.balance;
    user.lockedWelcomeBonus = info.lockedWelcomeBonus;
    user.hasDeposited = info.hasDeposited;
    user.vipLevel = info.vipLevel;
    user.vipExp = info.vipExp;
  }
}

const adapter: AviatorAccountAdapter = {
  getUserBalance: (userId: number) => {
    const user = usersById.get(userId) || demoUser;
    return Number(user.balance.toFixed(2));
  },
  creditBalance: (userId: number, delta: number) => {
    const user = usersById.get(userId) || demoUser;
    user.balance = Number((user.balance + delta).toFixed(2));
    if (usersById.has(userId)) {
      modifiedUserIdsInTx.add(userId);
    }
    return user.balance;
  },
  debitBalance: (userId: number, amount: number) => {
    const user = usersById.get(userId) || demoUser;
    const spendCheck = checkSpendAllowed(user, amount, siteSettings.welcomeBonusRequiresDeposit);
    if (!spendCheck.ok) {
      return { ok: false, balance: user.balance, error: spendCheck.error };
    }
    user.balance = Number((user.balance - amount).toFixed(2));
    user.vipExp += Math.round(amount);
    user.vipLevel = Math.max(user.vipLevel, computeVipLevelForExp(user.vipExp, vipRewardTiers));
    if (usersById.has(userId)) {
      modifiedUserIdsInTx.add(userId);
    }
    return { ok: true, balance: user.balance };
  },
  getUserDisplay: (userId: number) => {
    const user = usersById.get(userId) || demoUser;
    const avatarIdx = ((Number(user.userPhoto) || 1) % 20) + 1;
    return {
      userName: user.nickName || `Member${user.id}`,
      avatar: `/aviator/images/avtar/av-${avatarIdx}.png`,
    };
  },
  getBetLimits: () => ({
    minBet: siteSettings.aviatorMinBet,
    maxBet: siteSettings.aviatorMaxBet,
  }),
  onPersist: () => {
    if (inFlightAviatorTx || isSqlConfigured()) return;
    persistStoreToDisk();
  },
};

export const aviatorEngine = new AviatorEngine(adapter);

export function getAviatorSyncVersion(): number {
  return localAviatorVersion;
}

function applyHydratedAviatorState(state: AviatorPersistedState, forceApply = false) {
  const incomingVer = Number(state.version || 0);
  if (!forceApply && incomingVer > 0 && incomingVer < localAviatorVersion) {
    return;
  }

  const live = state.liveState;
  if (live && typeof live === 'object' && typeof (live as { phase?: unknown }).phase === 'string') {
    hasPersistedLiveStateInDb = true;
    if (forceApply || incomingVer >= localAviatorVersion || localAviatorVersion === 0) {
      const mergedSnap: Partial<AviatorLiveSnapshot> = {
        ...(live as Partial<AviatorLiveSnapshot>),
        ...(Array.isArray(state.history) && state.history.length > 0
          ? { history: state.history as AviatorRoundRecord[] }
          : {}),
        ...(Array.isArray(state.myBetHistory) && state.myBetHistory.length > 0
          ? { myBetHistory: state.myBetHistory as AviatorBetHistoryItem[] }
          : {}),
      };
      aviatorEngine.importSnapshot(mergedSnap);
    }
  } else {
    hasPersistedLiveStateInDb = false;
    if (typeof state.roundId === 'number' && state.roundId > aviatorEngine.roundId) {
      aviatorEngine.roundId = state.roundId;
    }
    if (Array.isArray(state.history) && state.history.length > 0) {
      aviatorEngine.history = state.history as AviatorRoundRecord[];
    }
    if (Array.isArray(state.myBetHistory)) {
      aviatorEngine.myBetHistory = state.myBetHistory as AviatorBetHistoryItem[];
    }
  }

  if (incomingVer > localAviatorVersion) {
    localAviatorVersion = incomingVer;
  }
}

if (persistedAviatorState) {
  applyHydratedAviatorState(persistedAviatorState, true);
}

registerAviatorStateHydrator((st) => applyHydratedAviatorState(st, false));

function buildCompactAviatorPersistedState(): AviatorPersistedState {
  const full = aviatorEngine.exportSnapshot();
  const { history, myBetHistory, ...liveCore } = full;
  return {
    roundId: full.roundId,
    version: Math.max(1, localAviatorVersion),
    history: history.slice(0, 35),
    myBetHistory: myBetHistory.slice(0, 100),
    liveState: liveCore as unknown as Record<string, unknown>,
  };
}

registerAviatorStateProvider(() => buildCompactAviatorPersistedState());

export async function withAviatorTransaction<T>(
  fn: (nowMs: number) => T,
  userIds?: number[],
  shouldCommit?: (nowMs: number) => boolean,
  options?: { tryAdvisoryLock?: boolean; requestReceivedAtMs?: number }
): Promise<T> {
  if (!isSqlConfigured()) {
    return fn(options?.requestReceivedAtMs ?? Date.now());
  }

  const exec = async () => {
    const cleanIds = (userIds || []).filter((id) => Number.isInteger(id) && id > 0 && usersById.has(id));
    inFlightAviatorTx = true;
    modifiedUserIdsInTx.clear();
    try {
      let lockedNow = Date.now();
      let actionNow = lockedNow;
      const txRes = await mutateAviatorStateLocked({
        userIds: cleanIds,
        tryAdvisoryLock: Boolean(options?.tryAdvisoryLock),
        onApplySqlState: (sqlState, freshUsers) => {
          for (const info of freshUsers.values()) {
            applySqlUserBalance(info);
          }
          if (sqlState) {
            applyHydratedAviatorState(sqlState, true);
          }
          lockedNow = Date.now();
          if (typeof options?.requestReceivedAtMs === 'number' && Number.isFinite(options.requestReceivedAtMs)) {
            const lockWait = Math.max(0, lockedNow - options.requestReceivedAtMs);
            actionNow = lockedNow - Math.min(450, lockWait);
          } else {
            actionNow = lockedNow;
          }
        },
        shouldCommit: shouldCommit ? () => shouldCommit(actionNow) : undefined,
        runMutation: () => fn(actionNow),
        getSnapshotAfter: () => buildCompactAviatorPersistedState(),
        getModifiedUsersAfter: () => {
          const out: Array<{ id: number; balance: number; vipExp: number; vipLevel: number }> = [];
          for (const uid of modifiedUserIdsInTx) {
            const u = usersById.get(uid);
            if (u) {
              out.push({ id: u.id, balance: u.balance, vipExp: u.vipExp, vipLevel: u.vipLevel });
            }
          }
          return out;
        },
      });
      if (txRes.version > localAviatorVersion) {
        localAviatorVersion = txRes.version;
      }
      if (!txRes.skipped) {
        hasPersistedLiveStateInDb = true;
      }
      return txRes.result;
    } finally {
      modifiedUserIdsInTx.clear();
      inFlightAviatorTx = false;
    }
  };

  const queued = localTxChain.then(exec, exec);
  localTxChain = queued.then(
    () => undefined,
    () => undefined
  );
  return queued;
}

function triggerDeferredCrashCommit(): void {
  if (inFlightCrashCommit || inFlightAviatorTx) return;
  const commitPromise: Promise<void> = withAviatorTransaction(
    (txNow) => {
      aviatorEngine.advance(txNow);
      return txNow;
    },
    undefined,
    (txNow) => !hasPersistedLiveStateInDb || aviatorEngine.needsStateCommit(txNow),
    { tryAdvisoryLock: true },
  )
    .then(() => undefined)
    .catch((err) => {
      console.error('Deferred Aviator crash commit failed:', err);
    })
    .finally(() => {
      if (inFlightCrashCommit === commitPromise) {
        inFlightCrashCommit = null;
      }
    });
  inFlightCrashCommit = commitPromise;
  if (process.env.VERCEL) {
    waitUntil(commitPromise);
  }
}

export async function ensureAviatorSynced(
  nowMs: number = Date.now(),
  authUserId?: number,
  options?: { deferCrashCommit?: boolean }
): Promise<number> {
  if (!isSqlConfigured()) {
    aviatorEngine.advance(nowMs);
    return nowMs;
  }

  if (!inFlightAviatorTx) {
    if (!inFlightAviatorRead) {
      inFlightAviatorRead = (async () => {
        try {
          const snap = await readAviatorAndUserFromSql(authUserId);
          if (snap?.userBalance) {
            applySqlUserBalance(snap.userBalance);
          }
          if (snap?.aviatorState && !inFlightAviatorTx) {
            applyHydratedAviatorState(snap.aviatorState, !hasPersistedLiveStateInDb);
          }
        } catch (err) {
          console.error('Aviator SQL read failed:', err);
        } finally {
          inFlightAviatorRead = null;
        }
      })();
    }
    await inFlightAviatorRead;
  }

  let effectiveNow = Date.now();
  const mustBootRow = !hasPersistedLiveStateInDb;
  if (mustBootRow || aviatorEngine.needsStateCommit(effectiveNow)) {
    if (options?.deferCrashCommit && !mustBootRow && aviatorEngine.canDeferCrashCommit(effectiveNow)) {
      triggerDeferredCrashCommit();
      return effectiveNow;
    }
    let lockedCheckedNow = effectiveNow;
    const committedNow = await withAviatorTransaction(
      (txNow) => {
        aviatorEngine.advance(txNow);
        return txNow;
      },
      undefined,
      (txNow) => {
        lockedCheckedNow = txNow;
        return !hasPersistedLiveStateInDb || aviatorEngine.needsStateCommit(txNow);
      },
      { tryAdvisoryLock: false },
    );
    effectiveNow =
      typeof committedNow === 'number' && Number.isFinite(committedNow) ? committedNow : lockedCheckedNow;
  }
  return effectiveNow;
}

// Keep server round progression active locally when SQL is not configured
if (!process.env.VERCEL) {
  setInterval(() => {
    if (!isSqlConfigured()) {
      aviatorEngine.advance(Date.now());
    }
  }, 250).unref();
}
