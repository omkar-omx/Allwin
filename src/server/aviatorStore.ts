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
  mutateAviatorStateLocked,
  readAviatorStateFromSql,
  readUsersBalancesFromSql,
} from '../db/sqlSync.ts';

let hasPendingUserMutation = false;
let inFlightAviatorTx = false;
const modifiedUserIdsInTx = new Set<number>();
let localAviatorVersion = 0;
let hasPersistedLiveStateInDb = false;
let lastAviatorSqlReadMs = 0;
let lastUserBalanceReadMs = 0;
let inFlightAviatorRead: Promise<void> | null = null;
let inFlightCrashCommit: Promise<void> | null = null;
let localTxChain: Promise<unknown> = Promise.resolve();

function triggerDeferredCrashCommit(): void {
  if (inFlightCrashCommit || inFlightAviatorTx) return;
  const commitPromise = withAviatorTransaction(
    (txNow) => {
      aviatorEngine.advance(txNow);
      return txNow;
    },
    undefined,
    (txNow) => !hasPersistedLiveStateInDb || aviatorEngine.needsStateCommit(txNow),
    { tryAdvisoryLock: true },
  )
    .catch((err) => {
      console.error('Deferred Aviator crash commit failed:', err);
    })
    .finally(() => {
      if (inFlightCrashCommit === commitPromise) {
        inFlightCrashCommit = null;
      }
    });
  inFlightCrashCommit = commitPromise.then(() => undefined);
  if (process.env.VERCEL) {
    waitUntil(inFlightCrashCommit);
  }
}

function applyFreshUserBalances(
  freshUsers: Map<
    number,
    { balance: number; lockedWelcomeBonus: number; hasDeposited: boolean; vipLevel: number; vipExp: number }
  >
) {
  for (const [uid, info] of freshUsers.entries()) {
    const user = usersById.get(uid);
    if (user) {
      user.balance = info.balance;
      user.lockedWelcomeBonus = info.lockedWelcomeBonus;
      user.hasDeposited = info.hasDeposited;
      user.vipLevel = info.vipLevel;
      user.vipExp = info.vipExp;
    }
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
    hasPendingUserMutation = true;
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
    hasPendingUserMutation = true;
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
    if (inFlightAviatorTx) return;
    if (isSqlConfigured()) {
      // With Postgres enabled, all live Aviator mutations commit atomically inside withAviatorTransaction.
      return;
    }
    hasPendingUserMutation = false;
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
      aviatorEngine.importSnapshot(live as Partial<AviatorLiveSnapshot>);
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

registerAviatorStateProvider(() => {
  const full = aviatorEngine.exportSnapshot();
  return {
    roundId: full.roundId,
    version: Math.max(1, localAviatorVersion),
    history: full.history,
    myBetHistory: full.myBetHistory,
    liveState: full as unknown as Record<string, unknown>,
  };
});

export async function withAviatorTransaction<T>(
  fn: (nowMs: number) => T,
  userIds?: number[],
  shouldCommit?: (nowMs: number) => boolean,
  options?: { tryAdvisoryLock?: boolean }
): Promise<T> {
  if (!isSqlConfigured()) {
    return fn(Date.now());
  }

  const exec = async () => {
    const cleanIds = (userIds || []).filter((id) => Number.isInteger(id) && id > 0 && usersById.has(id));
    inFlightAviatorTx = true;
    modifiedUserIdsInTx.clear();
    hasPendingUserMutation = false;
    try {
      let lockedNow = Date.now();
      const txRes = await mutateAviatorStateLocked({
        userIds: cleanIds,
        tryAdvisoryLock: Boolean(options?.tryAdvisoryLock),
        onApplySqlState: (sqlState, freshUsers) => {
          applyFreshUserBalances(freshUsers);
          if (sqlState) {
            applyHydratedAviatorState(sqlState, true);
          }
          lockedNow = Date.now();
        },
        shouldCommit: shouldCommit ? () => shouldCommit(lockedNow) : undefined,
        runMutation: () => fn(lockedNow),
        getSnapshotAfter: () => {
          const full = aviatorEngine.exportSnapshot();
          return {
            roundId: full.roundId,
            history: full.history,
            myBetHistory: full.myBetHistory,
            liveState: full as unknown as Record<string, unknown>,
          };
        },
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
        lastAviatorSqlReadMs = Date.now();
      }
      return txRes.result;
    } finally {
      modifiedUserIdsInTx.clear();
      hasPendingUserMutation = false;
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

export async function ensureAviatorSynced(
  nowMs: number = Date.now(),
  authUserId?: number,
  options?: { deferCrashCommit?: boolean }
): Promise<number> {
  if (!isSqlConfigured()) {
    aviatorEngine.advance(nowMs);
    return nowMs;
  }

  // Always read fresh authoritative Postgres state (coalescing concurrent reads),
  // but skip overwriting local memory while an in-flight transaction is actively mutating it.
  const needBalRefresh = Boolean(authUserId && usersById.has(authUserId) && nowMs - lastUserBalanceReadMs >= 600);
  if (needBalRefresh) {
    lastUserBalanceReadMs = nowMs;
  }

  if (!inFlightAviatorTx) {
    if (!inFlightAviatorRead) {
      inFlightAviatorRead = (async () => {
        try {
          const avState = await readAviatorStateFromSql();
          if (avState && !inFlightAviatorTx) {
            applyHydratedAviatorState(avState, !hasPersistedLiveStateInDb);
          }
          lastAviatorSqlReadMs = Date.now();
        } catch (err) {
          console.error('Aviator SQL read failed:', err);
        } finally {
          inFlightAviatorRead = null;
        }
      })();
    }

    if (needBalRefresh && authUserId) {
      await Promise.all([
        inFlightAviatorRead,
        readUsersBalancesFromSql([authUserId])
          .then((fresh) => applyFreshUserBalances(fresh))
          .catch(() => {}),
      ]);
    } else {
      await inFlightAviatorRead;
    }
  } else if (needBalRefresh && authUserId) {
    await readUsersBalancesFromSql([authUserId])
      .then((fresh) => applyFreshUserBalances(fresh))
      .catch(() => {});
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
      { tryAdvisoryLock: !mustBootRow },
    );
    effectiveNow =
      typeof committedNow === 'number' && Number.isFinite(committedNow) ? committedNow : lockedCheckedNow;
  }
  return effectiveNow;
}

// Keep server round progression and auto-cashout active even between polls on persistent servers
if (!process.env.VERCEL) {
  setInterval(() => {
    if (!isSqlConfigured()) {
      aviatorEngine.advance(Date.now());
    }
  }, 250).unref();
}
