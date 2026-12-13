import {
  AviatorEngine,
  type AviatorAccountAdapter,
  type AviatorBetHistoryItem,
  type AviatorRoundRecord,
} from './aviatorEngine.ts';
import {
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
import { scheduleAviatorStateSync } from '../db/sqlSync.ts';

let hasPendingUserMutation = false;

const adapter: AviatorAccountAdapter = {
  getUserBalance: (userId: number) => {
    const user = usersById.get(userId) || demoUser;
    return Number(user.balance.toFixed(2));
  },
  creditBalance: (userId: number, delta: number) => {
    const user = usersById.get(userId) || demoUser;
    user.balance = Number((user.balance + delta).toFixed(2));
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
    if (hasPendingUserMutation || !isSqlConfigured()) {
      hasPendingUserMutation = false;
      persistStoreToDisk();
      return;
    }
    scheduleAviatorStateSync();
  },
};

export const aviatorEngine = new AviatorEngine(adapter);

function applyHydratedAviatorState(state: {
  roundId?: number;
  history?: unknown[];
  myBetHistory?: unknown[];
}) {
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

if (persistedAviatorState) {
  applyHydratedAviatorState(persistedAviatorState);
}

registerAviatorStateHydrator(applyHydratedAviatorState);

registerAviatorStateProvider(() => ({
  roundId: aviatorEngine.roundId,
  history: aviatorEngine.history.slice(0, 60),
  myBetHistory: aviatorEngine.myBetHistory.slice(0, 200),
}));

// Keep server round progression and auto-cashout active even between polls on persistent servers
if (!process.env.VERCEL) {
  setInterval(() => {
    aviatorEngine.advance(Date.now());
  }, 250).unref();
}
