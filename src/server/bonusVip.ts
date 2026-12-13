export const DEFAULT_WELCOME_BONUS = 30;

export interface VipRewardTier {
  level: number;
  vipName: string;
  requiredExp: number;
  relegationExp: number;
  levelUpReward: number;
  monthlyReward: number;
  rebateRate: number;
  safeRate: number;
}

export interface BonusUserState {
  balance: number;
  lockedWelcomeBonus: number;
  hasDeposited: boolean;
}

export const DEFAULT_VIP_TIERS: VipRewardTier[] = [
  { level: 1, vipName: 'VIP1', requiredExp: 3000, relegationExp: 1000, levelUpReward: 60, monthlyReward: 30, rebateRate: 0.1, safeRate: 0.1 },
  { level: 2, vipName: 'VIP2', requiredExp: 30000, relegationExp: 10000, levelUpReward: 180, monthlyReward: 90, rebateRate: 0.15, safeRate: 0.15 },
  { level: 3, vipName: 'VIP3', requiredExp: 400000, relegationExp: 100000, levelUpReward: 690, monthlyReward: 290, rebateRate: 0.2, safeRate: 0.2 },
  { level: 4, vipName: 'VIP4', requiredExp: 4000000, relegationExp: 1000000, levelUpReward: 1890, monthlyReward: 890, rebateRate: 0.25, safeRate: 0.25 },
  { level: 5, vipName: 'VIP5', requiredExp: 20000000, relegationExp: 10000000, levelUpReward: 6900, monthlyReward: 2900, rebateRate: 0.3, safeRate: 0.3 },
  { level: 6, vipName: 'VIP6', requiredExp: 80000000, relegationExp: 40000000, levelUpReward: 16900, monthlyReward: 6900, rebateRate: 0.35, safeRate: 0.35 },
  { level: 7, vipName: 'VIP7', requiredExp: 300000000, relegationExp: 150000000, levelUpReward: 69000, monthlyReward: 18900, rebateRate: 0.4, safeRate: 0.4 },
  { level: 8, vipName: 'VIP8', requiredExp: 1000000000, relegationExp: 500000000, levelUpReward: 169000, monthlyReward: 39000, rebateRate: 0.45, safeRate: 0.45 },
  { level: 9, vipName: 'VIP9', requiredExp: 5000000000, relegationExp: 2500000000, levelUpReward: 690000, monthlyReward: 169000, rebateRate: 0.5, safeRate: 0.5 },
  { level: 10, vipName: 'VIP10', requiredExp: 9999999999, relegationExp: 5000000000, levelUpReward: 1690000, monthlyReward: 690000, rebateRate: 0.6, safeRate: 0.6 },
];

export function cloneDefaultVipTiers(): VipRewardTier[] {
  return DEFAULT_VIP_TIERS.map((t) => ({ ...t }));
}

export function getLockedBonusAmount(
  user: BonusUserState,
  requireDepositToUnlock: boolean
): number {
  if (!requireDepositToUnlock || user.hasDeposited) return 0;
  const locked = Number(user.lockedWelcomeBonus || 0);
  if (!Number.isFinite(locked) || locked <= 0) return 0;
  return Number(Math.min(Math.max(0, user.balance), locked).toFixed(2));
}

export function getUsableBalance(
  user: BonusUserState,
  requireDepositToUnlock: boolean
): number {
  const locked = getLockedBonusAmount(user, requireDepositToUnlock);
  return Number(Math.max(0, user.balance - locked).toFixed(2));
}

export function canAccessGames(
  user: BonusUserState,
  requireDepositToUnlock: boolean
): boolean {
  if (!requireDepositToUnlock) return true;
  return Boolean(user.hasDeposited);
}

export function checkSpendAllowed(
  user: BonusUserState,
  amount: number,
  requireDepositToUnlock: boolean
): { ok: true } | { ok: false; reason: 'welcome_bonus_locked' | 'insufficient_balance'; error: string } {
  const spend = Number(amount || 0);
  if (!Number.isFinite(spend) || spend <= 0) {
    return { ok: false, reason: 'insufficient_balance', error: 'Invalid amount.' };
  }
  const usable = getUsableBalance(user, requireDepositToUnlock);
  if (usable + 1e-9 >= spend) {
    return { ok: true };
  }
  const locked = getLockedBonusAmount(user, requireDepositToUnlock);
  if (locked > 0 && user.balance + 1e-9 >= spend) {
    return {
      ok: false,
      reason: 'welcome_bonus_locked',
      error: `Your ₹${locked} Welcome Bonus is locked until your first deposit. Please deposit first to unlock and use it!`,
    };
  }
  if (locked > 0 && usable <= 0) {
    return {
      ok: false,
      reason: 'welcome_bonus_locked',
      error: `Your ₹${locked} Welcome Bonus is locked until your first deposit. Please deposit first to unlock and play!`,
    };
  }
  return {
    ok: false,
    reason: 'insufficient_balance',
    error: 'Insufficient wallet balance.',
  };
}

export function unlockWelcomeBonusOnDeposit(user: BonusUserState): boolean {
  const wasLocked = !user.hasDeposited && user.lockedWelcomeBonus > 0;
  user.hasDeposited = true;
  user.lockedWelcomeBonus = 0;
  return wasLocked;
}

export function computeVipLevelForExp(exp: number, tiers: VipRewardTier[]): number {
  const safeExp = Math.max(0, Number(exp || 0));
  let earned = 0;
  for (const t of tiers) {
    if (safeExp >= t.requiredExp && t.level > earned) {
      earned = t.level;
    }
  }
  return earned;
}

export function validateVipTiers(
  rawList: unknown
): { ok: true; tiers: VipRewardTier[] } | { ok: false; error: string } {
  if (!Array.isArray(rawList) || rawList.length === 0 || rawList.length > 10) {
    return { ok: false, error: 'VIP rewards list must contain between 1 and 10 levels.' };
  }

  const seenLevels = new Set<number>();
  const sanitized: VipRewardTier[] = [];

  for (const item of rawList) {
    if (!item || typeof item !== 'object') {
      return { ok: false, error: 'Invalid VIP tier entry.' };
    }
    const row = item as Record<string, unknown>;
    const level = Math.floor(Number(row.level));
    if (!Number.isInteger(level) || level < 1 || level > 10 || seenLevels.has(level)) {
      return { ok: false, error: 'Each VIP level must be a unique integer from 1 to 10.' };
    }
    seenLevels.add(level);

    const requiredExp = Math.max(0, Math.round(Number(row.requiredExp ?? 0)));
    const relegationExp = Math.max(0, Math.round(Number(row.relegationExp ?? Math.floor(requiredExp / 3))));
    const levelUpReward = Number(Number(row.levelUpReward ?? 0).toFixed(2));
    const monthlyReward = Number(Number(row.monthlyReward ?? 0).toFixed(2));
    const rebateRate = Number(Number(row.rebateRate ?? 0).toFixed(2));
    const safeRate = Number(Number(row.safeRate ?? 0).toFixed(2));

    if (
      !Number.isFinite(requiredExp) ||
      !Number.isFinite(relegationExp) ||
      !Number.isFinite(levelUpReward) ||
      levelUpReward < 0 ||
      levelUpReward > 100_000_000 ||
      !Number.isFinite(monthlyReward) ||
      monthlyReward < 0 ||
      monthlyReward > 100_000_000 ||
      !Number.isFinite(rebateRate) ||
      rebateRate < 0 ||
      rebateRate > 100 ||
      !Number.isFinite(safeRate) ||
      safeRate < 0 ||
      safeRate > 100
    ) {
      return { ok: false, error: `Invalid reward values for VIP${level}.` };
    }

    sanitized.push({
      level,
      vipName: `VIP${level}`,
      requiredExp,
      relegationExp,
      levelUpReward,
      monthlyReward,
      rebateRate,
      safeRate,
    });
  }

  sanitized.sort((a, b) => a.level - b.level);
  return { ok: true, tiers: sanitized };
}

export function buildVipBenefitsForLevel(tier: VipRewardTier) {
  return [
    { id: 1, balance: tier.levelUpReward, integral: 0, rate: 0 },
    { id: 2, balance: tier.monthlyReward, integral: 0, rate: 0 },
    { id: 3, balance: 0, integral: 0, rate: tier.safeRate },
    { id: 4, balance: 0, integral: 0, rate: tier.rebateRate },
  ];
}

export function buildVipUserRewardsForLevel(
  tier: VipRewardTier,
  userVipLevel: number,
  claimedKeys: string[]
) {
  const claimedSet = new Set(claimedKeys);
  const unlocked = userVipLevel >= tier.level;
  const levelUpClaimed = claimedSet.has(`${tier.level}:1`);
  const monthlyClaimed = claimedSet.has(`${tier.level}:2`);

  return [
    {
      id: tier.level * 10 + 1,
      rewardType: 1,
      balance: tier.levelUpReward,
      integral: 0,
      rate: 0,
      status: levelUpClaimed ? 2 : unlocked ? 1 : 2,
      canClaim: unlocked && !levelUpClaimed && tier.levelUpReward > 0,
    },
    {
      id: tier.level * 10 + 2,
      rewardType: 2,
      balance: tier.monthlyReward,
      integral: 0,
      rate: 0,
      status: monthlyClaimed ? 2 : unlocked ? 1 : 2,
      canClaim: unlocked && !monthlyClaimed && tier.levelUpReward >= 0 && tier.monthlyReward > 0,
    },
    {
      id: tier.level * 10 + 3,
      rewardType: 3,
      balance: 0,
      integral: 0,
      rate: tier.safeRate,
      status: 1,
    },
    {
      id: tier.level * 10 + 4,
      rewardType: 4,
      balance: 0,
      integral: 0,
      rate: tier.rebateRate,
      status: 1,
    },
  ];
}
