export type LotteryFamily = 'wingo' | 'k3' | 'd5' | 'trx';

export interface LotteryFamilyMeta {
  id: LotteryFamily;
  name: string;
  settingKey: 'wingoEnabled' | 'k3Enabled' | 'd5Enabled' | 'trxEnabled';
  typeIds: number[];
  labels: Record<number, string>;
}

export const LOTTERY_FAMILIES: LotteryFamilyMeta[] = [
  {
    id: 'wingo',
    name: 'Win Go',
    settingKey: 'wingoEnabled',
    typeIds: [4, 1, 2, 3],
    labels: {
      4: 'Win Go 30s',
      1: 'Win Go 1Min',
      2: 'Win Go 3Min',
      3: 'Win Go 5Min',
    },
  },
  {
    id: 'k3',
    name: 'K3 Lotre',
    settingKey: 'k3Enabled',
    typeIds: [9, 10, 11, 12],
    labels: {
      9: 'K3 1Min',
      10: 'K3 3Min',
      11: 'K3 5Min',
      12: 'K3 10Min',
    },
  },
  {
    id: 'd5',
    name: '5D Lotre',
    settingKey: 'd5Enabled',
    typeIds: [5, 6, 7, 8],
    labels: {
      5: '5D 1Min',
      6: '5D 3Min',
      7: '5D 5Min',
      8: '5D 10Min',
    },
  },
  {
    id: 'trx',
    name: 'TRX Win Go',
    settingKey: 'trxEnabled',
    typeIds: [16, 13, 14, 15],
    labels: {
      16: 'TRX 30s',
      13: 'TRX 1Min',
      14: 'TRX 3Min',
      15: 'TRX 5Min',
    },
  },
];

export interface LotteryEnableFlags {
  wingoEnabled: boolean;
  k3Enabled: boolean;
  d5Enabled: boolean;
  trxEnabled: boolean;
}

export interface PlatformLimits extends LotteryEnableFlags {
  minDeposit: number;
  maxDeposit: number;
  minWithdraw: number;
  maxWithdraw: number;
  aviatorMinBet: number;
  aviatorMaxBet: number;
  lotteryMinBet: number;
  lotteryMaxBet: number;
}

export const DEFAULT_PLATFORM_LIMITS: PlatformLimits = {
  minDeposit: 300,
  maxDeposit: 50000,
  minWithdraw: 110,
  maxWithdraw: 50000,
  aviatorMinBet: 10,
  aviatorMaxBet: 100000,
  lotteryMinBet: 1,
  lotteryMaxBet: 50000,
  wingoEnabled: true,
  k3Enabled: true,
  d5Enabled: true,
  trxEnabled: true,
};

export interface PlatformSettingsLike extends PlatformLimits {
  siteName: string;
  usdtRate: number;
  maintenanceMode: boolean;
  telegramLink: string;
  upiId?: string;
  usdtAddress: string;
  welcomeBonusAmount: number;
  welcomeBonusRequiresDeposit: boolean;
  supportSeenEnabled?: boolean;
}

export function getLotteryFamilyForAction(action: string, typeId?: number): LotteryFamily {
  if (action === 'K3GameBetting') return 'k3';
  if (action === 'Game5DBetting') return 'd5';
  if (action === 'GameTRXBetting') return 'trx';
  if (action === 'GameBetting') return 'wingo';

  if (typeof typeId === 'number') {
    if ([9, 10, 11, 12].includes(typeId)) return 'k3';
    if ([5, 6, 7, 8].includes(typeId)) return 'd5';
    if ([13, 14, 15, 16].includes(typeId)) return 'trx';
  }
  return 'wingo';
}

export function getLotteryFamilyName(family: LotteryFamily): string {
  const found = LOTTERY_FAMILIES.find((f) => f.id === family);
  return found ? found.name : 'Lottery';
}

export function isLotteryFamilyEnabled(family: LotteryFamily, flags: Partial<LotteryEnableFlags>): boolean {
  if (family === 'wingo') return flags.wingoEnabled !== false;
  if (family === 'k3') return flags.k3Enabled !== false;
  if (family === 'd5') return flags.d5Enabled !== false;
  if (family === 'trx') return flags.trxEnabled !== false;
  return true;
}

export function sanitizePositiveNumber(raw: unknown, fallback: number, minAllowed = 1, maxAllowed = 10_000_000): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < minAllowed || n > maxAllowed) return fallback;
  return Number(n.toFixed(2));
}

export function validateDepositAmount(
  amountRaw: unknown,
  minDepositRaw: number,
  maxDepositRaw: number
): { ok: true; amount: number } | { ok: false; error: string } {
  const minDeposit = sanitizePositiveNumber(minDepositRaw, DEFAULT_PLATFORM_LIMITS.minDeposit, 1);
  const maxDeposit = Math.max(minDeposit, sanitizePositiveNumber(maxDepositRaw, DEFAULT_PLATFORM_LIMITS.maxDeposit, minDeposit));
  const amount = Number(Number(amountRaw).toFixed(2));
  if (!Number.isFinite(amount) || amount < minDeposit || amount > maxDeposit) {
    return {
      ok: false,
      error: `Deposit amount must be between ₹${minDeposit.toLocaleString('en-IN')} and ₹${maxDeposit.toLocaleString('en-IN')}.`,
    };
  }
  return { ok: true, amount };
}

export function validateWithdrawAmount(
  amountRaw: unknown,
  minWithdrawRaw: number,
  maxWithdrawRaw: number,
  isUsdt = false
): { ok: true; amount: number } | { ok: false; error: string } {
  const minWithdraw = isUsdt
    ? 10
    : sanitizePositiveNumber(minWithdrawRaw, DEFAULT_PLATFORM_LIMITS.minWithdraw, 1);
  const maxWithdraw = Math.max(
    minWithdraw,
    sanitizePositiveNumber(maxWithdrawRaw, DEFAULT_PLATFORM_LIMITS.maxWithdraw, minWithdraw)
  );
  const amount = Number(Number(amountRaw).toFixed(2));
  if (!Number.isFinite(amount) || amount < minWithdraw || amount > maxWithdraw) {
    const unit = isUsdt ? 'USDT ' : '₹';
    return {
      ok: false,
      error: `Withdrawal amount must be between ${unit}${minWithdraw.toLocaleString('en-IN')} and ${unit}${maxWithdraw.toLocaleString('en-IN')}.`,
    };
  }
  return { ok: true, amount };
}

export function validateAviatorBetBounds(
  amountRaw: unknown,
  minBetRaw: number,
  maxBetRaw: number
): { ok: true; amount: number } | { ok: false; error: string } {
  const minBet = sanitizePositiveNumber(minBetRaw, DEFAULT_PLATFORM_LIMITS.aviatorMinBet, 1);
  const maxBet = Math.max(minBet, sanitizePositiveNumber(maxBetRaw, DEFAULT_PLATFORM_LIMITS.aviatorMaxBet, minBet));
  const amount = Number(Number(amountRaw).toFixed(2));
  if (!Number.isFinite(amount) || amount < minBet || amount > maxBet) {
    return {
      ok: false,
      error: `Bet amount must be between ₹${minBet.toLocaleString('en-IN')} and ₹${maxBet.toLocaleString('en-IN')}.`,
    };
  }
  return { ok: true, amount };
}

export function validateLotteryBetBounds(
  amountRaw: unknown,
  family: LotteryFamily,
  limits: Partial<PlatformLimits>
): { ok: true; amount: number } | { ok: false; error: string } {
  if (!isLotteryFamilyEnabled(family, limits)) {
    return {
      ok: false,
      error: `${getLotteryFamilyName(family)} is currently paused by admin. Please try another game.`,
    };
  }
  const minBet = sanitizePositiveNumber(limits.lotteryMinBet, DEFAULT_PLATFORM_LIMITS.lotteryMinBet, 1);
  const maxBet = Math.max(minBet, sanitizePositiveNumber(limits.lotteryMaxBet, DEFAULT_PLATFORM_LIMITS.lotteryMaxBet, minBet));
  const amount = Number(Number(amountRaw).toFixed(2));
  if (!Number.isFinite(amount) || amount < minBet || amount > maxBet) {
    return {
      ok: false,
      error: `Lottery bet amount must be between ₹${minBet.toLocaleString('en-IN')} and ₹${maxBet.toLocaleString('en-IN')}.`,
    };
  }
  return { ok: true, amount };
}

export function buildDepositQuickAmounts(minDeposit: number, maxDeposit: number): number[] {
  const base = [100, 300, 500, 1000, 2000, 5000, 10000, 25000, 50000, 100000];
  const filtered = base.filter((v) => v >= minDeposit && v <= maxDeposit);
  if (!filtered.includes(minDeposit)) filtered.unshift(minDeposit);
  if (filtered.length < 2 && maxDeposit > minDeposit) filtered.push(maxDeposit);
  return Array.from(new Set(filtered)).sort((a, b) => a - b).slice(0, 6);
}

export function validatePlatformSettingsUpdate(
  patch: Record<string, unknown>,
  current: PlatformSettingsLike
): { ok: true; updates: Partial<PlatformSettingsLike> } | { ok: false; error: string } {
  const updates: Partial<PlatformSettingsLike> = {};

  if (patch.siteName !== undefined) {
    const s = String(patch.siteName || '').trim();
    if (s.length < 2 || s.length > 60) {
      return { ok: false, error: 'Site Name must be between 2 and 60 characters.' };
    }
    updates.siteName = s;
  }

  if (patch.usdtRate !== undefined) {
    const rate = Number(patch.usdtRate);
    if (!Number.isFinite(rate) || rate < 1 || rate > 1000) {
      return { ok: false, error: 'USDT Rate must be between ₹1 and ₹1,000.' };
    }
    updates.usdtRate = Number(rate.toFixed(2));
  }

  const nextMinDeposit =
    patch.minDeposit !== undefined ? Number(patch.minDeposit) : current.minDeposit;
  const nextMaxDeposit =
    patch.maxDeposit !== undefined ? Number(patch.maxDeposit) : current.maxDeposit;
  if (patch.minDeposit !== undefined || patch.maxDeposit !== undefined) {
    if (!Number.isFinite(nextMinDeposit) || nextMinDeposit < 1 || nextMinDeposit > 5_000_000) {
      return { ok: false, error: 'Minimum deposit must be between ₹1 and ₹50,00,000.' };
    }
    if (!Number.isFinite(nextMaxDeposit) || nextMaxDeposit < 1 || nextMaxDeposit > 10_000_000) {
      return { ok: false, error: 'Maximum deposit must be between ₹1 and ₹1,00,00,000.' };
    }
    if (nextMinDeposit > nextMaxDeposit) {
      return { ok: false, error: 'Minimum deposit cannot be greater than maximum deposit.' };
    }
    updates.minDeposit = Number(nextMinDeposit.toFixed(2));
    updates.maxDeposit = Number(nextMaxDeposit.toFixed(2));
  }

  const nextMinWithdraw =
    patch.minWithdraw !== undefined ? Number(patch.minWithdraw) : current.minWithdraw;
  const nextMaxWithdraw =
    patch.maxWithdraw !== undefined ? Number(patch.maxWithdraw) : current.maxWithdraw;
  if (patch.minWithdraw !== undefined || patch.maxWithdraw !== undefined) {
    if (!Number.isFinite(nextMinWithdraw) || nextMinWithdraw < 1 || nextMinWithdraw > 5_000_000) {
      return { ok: false, error: 'Minimum withdrawal must be between ₹1 and ₹50,00,000.' };
    }
    if (!Number.isFinite(nextMaxWithdraw) || nextMaxWithdraw < 1 || nextMaxWithdraw > 10_000_000) {
      return { ok: false, error: 'Maximum withdrawal must be between ₹1 and ₹1,00,00,000.' };
    }
    if (nextMinWithdraw > nextMaxWithdraw) {
      return { ok: false, error: 'Minimum withdrawal cannot be greater than maximum withdrawal.' };
    }
    updates.minWithdraw = Number(nextMinWithdraw.toFixed(2));
    updates.maxWithdraw = Number(nextMaxWithdraw.toFixed(2));
  }

  const nextAvMin =
    patch.aviatorMinBet !== undefined ? Number(patch.aviatorMinBet) : current.aviatorMinBet;
  const nextAvMax =
    patch.aviatorMaxBet !== undefined ? Number(patch.aviatorMaxBet) : current.aviatorMaxBet;
  if (patch.aviatorMinBet !== undefined || patch.aviatorMaxBet !== undefined) {
    if (!Number.isFinite(nextAvMin) || nextAvMin < 1 || nextAvMin > 1_000_000) {
      return { ok: false, error: 'Aviator minimum bet must be between ₹1 and ₹10,00,000.' };
    }
    if (!Number.isFinite(nextAvMax) || nextAvMax < 1 || nextAvMax > 10_000_000) {
      return { ok: false, error: 'Aviator maximum bet must be between ₹1 and ₹1,00,00,000.' };
    }
    if (nextAvMin > nextAvMax) {
      return { ok: false, error: 'Aviator minimum bet cannot be greater than maximum bet.' };
    }
    updates.aviatorMinBet = Number(nextAvMin.toFixed(2));
    updates.aviatorMaxBet = Number(nextAvMax.toFixed(2));
  }

  const nextLotMin =
    patch.lotteryMinBet !== undefined ? Number(patch.lotteryMinBet) : current.lotteryMinBet;
  const nextLotMax =
    patch.lotteryMaxBet !== undefined ? Number(patch.lotteryMaxBet) : current.lotteryMaxBet;
  if (patch.lotteryMinBet !== undefined || patch.lotteryMaxBet !== undefined) {
    if (!Number.isFinite(nextLotMin) || nextLotMin < 1 || nextLotMin > 1_000_000) {
      return { ok: false, error: 'Lottery minimum bet must be between ₹1 and ₹10,00,000.' };
    }
    if (!Number.isFinite(nextLotMax) || nextLotMax < 1 || nextLotMax > 10_000_000) {
      return { ok: false, error: 'Lottery maximum bet must be between ₹1 and ₹1,00,00,000.' };
    }
    if (nextLotMin > nextLotMax) {
      return { ok: false, error: 'Lottery minimum bet cannot be greater than maximum bet.' };
    }
    updates.lotteryMinBet = Number(nextLotMin.toFixed(2));
    updates.lotteryMaxBet = Number(nextLotMax.toFixed(2));
  }

  if (patch.welcomeBonusAmount !== undefined) {
    const wb = Number(patch.welcomeBonusAmount);
    if (!Number.isFinite(wb) || wb < 0 || wb > 100000) {
      return { ok: false, error: 'Welcome bonus must be between ₹0 and ₹1,00,000.' };
    }
    updates.welcomeBonusAmount = Number(wb.toFixed(2));
  }

  if (typeof patch.welcomeBonusRequiresDeposit === 'boolean') {
    updates.welcomeBonusRequiresDeposit = patch.welcomeBonusRequiresDeposit;
  }
  if (typeof patch.supportSeenEnabled === 'boolean') {
    updates.supportSeenEnabled = patch.supportSeenEnabled;
  }
  if (typeof patch.maintenanceMode === 'boolean') {
    updates.maintenanceMode = patch.maintenanceMode;
  }
  if (typeof patch.wingoEnabled === 'boolean') {
    updates.wingoEnabled = patch.wingoEnabled;
  }
  if (typeof patch.k3Enabled === 'boolean') {
    updates.k3Enabled = patch.k3Enabled;
  }
  if (typeof patch.d5Enabled === 'boolean') {
    updates.d5Enabled = patch.d5Enabled;
  }
  if (typeof patch.trxEnabled === 'boolean') {
    updates.trxEnabled = patch.trxEnabled;
  }
  if (typeof patch.telegramLink === 'string') {
    updates.telegramLink = patch.telegramLink.trim().slice(0, 240);
  }
  if (typeof patch.upiId === 'string') {
    updates.upiId = patch.upiId.trim().slice(0, 120);
  }
  if (typeof patch.usdtAddress === 'string') {
    updates.usdtAddress = patch.usdtAddress.trim().slice(0, 120);
  }

  return { ok: true, updates };
}
