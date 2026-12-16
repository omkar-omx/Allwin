import { validateAviatorBetBounds } from './platformConfig.ts';

export type AviatorPhase = 'betting' | 'flying' | 'crashed';

export interface AviatorRoundRecord {
  roundId: number;
  crashMultiplier: number;
  endedAt: string;
}

export interface AviatorBetHistoryItem {
  id: string;
  roundId: number;
  userId: number;
  userName: string;
  avatar: string;
  slot: 0 | 1;
  amount: number;
  autoCashout: number | null;
  cashoutMultiplier: number | null;
  payout: number;
  status: 'cashed' | 'lost';
  createdAt: string;
}

export interface AviatorActiveBet {
  id: string;
  roundId: number;
  userId: number;
  userName: string;
  avatar: string;
  slot: 0 | 1;
  amount: number;
  autoCashout: number | null;
  status: 'active' | 'cashed' | 'lost';
  cashoutMultiplier: number | null;
  payout: number;
  createdAt: string;
}

export interface AviatorQueuedBet {
  id: string;
  userId: number;
  userName: string;
  avatar: string;
  slot: 0 | 1;
  amount: number;
  autoCashout: number | null;
  createdAt: string;
}

export interface AviatorBotBet {
  id: string;
  userName: string;
  avatar: string;
  amount: number;
  targetCashout: number | null;
}

export interface AviatorPublicBotRow {
  id: string;
  userName: string;
  avatar: string;
  amount: number;
  cashoutMultiplier: number | null;
  payout: number;
  cashedOut: boolean;
}

export interface AviatorLiveSnapshot {
  roundId: number;
  phase: AviatorPhase;
  phaseStartMs: number;
  flightStartMs: number;
  crashMultiplier: number;
  crashElapsedMs: number;
  nextCrashOverride: number | null;
  betSeq: number;
  activeBets: AviatorActiveBet[];
  queuedBets: AviatorQueuedBet[];
  simulatedBots: AviatorBotBet[];
  history: AviatorRoundRecord[];
  myBetHistory: AviatorBetHistoryItem[];
}

export interface AviatorAccountAdapter {
  getUserBalance: (userId: number) => number;
  creditBalance: (userId: number, delta: number) => number;
  debitBalance: (userId: number, amount: number) => { ok: boolean; balance: number; error?: string };
  getUserDisplay: (userId: number) => { userName: string; avatar: string };
  getBetLimits?: () => { minBet: number; maxBet: number };
  onPersist?: () => void;
}

export const BETTING_DURATION_MS = 5000;
export const CRASHED_DURATION_MS = 3000;
export const MULTIPLIER_GROWTH_RATE = 0.000075;

const BOT_NAMES = [
  'Za***19', 'Bi***04', 'Ha***88', 'Us***42', 'Sa***71', 'Al***33',
  'Fa***95', 'Im***27', 'Ta***61', 'Ra***14', 'Ka***50', 'No***82',
  'Sh***39', 'Ah***76', 'Mu***21', 'Da***68',
];

export function multiplierAtElapsedMs(elapsedMs: number): number {
  const safeMs = Math.max(0, elapsedMs);
  const raw = Math.exp(MULTIPLIER_GROWTH_RATE * safeMs);
  return Math.max(1.0, Math.floor(raw * 100) / 100);
}

export function elapsedMsForMultiplier(multiplier: number): number {
  const clamped = Math.max(1.0, multiplier);
  return Math.max(0, Math.round(Math.log(clamped) / MULTIPLIER_GROWTH_RATE));
}

export function generateCrashMultiplier(randFn: () => number = Math.random): number {
  const r = Math.min(0.9999, Math.max(0, randFn()));
  if (r < 0.03) {
    return 1.0;
  }
  const raw = 0.97 / (1 - r);
  const floored = Math.floor(raw * 100) / 100;
  return Math.min(100.0, Math.max(1.01, floored));
}

export function calculateCashoutPayout(betAmount: number, multiplier: number): number {
  return Number((betAmount * multiplier).toFixed(2));
}

export function generateSimulatedBots(roundId: number, randFn: () => number = Math.random): AviatorBotBet[] {
  const count = 12 + (roundId % 5);
  const bots: AviatorBotBet[] = [];
  const stakes = [100, 150, 200, 300, 500, 750, 1000, 1500, 2000, 3000, 5000];
  for (let i = 0; i < count; i++) {
    const name = BOT_NAMES[(roundId + i * 3) % BOT_NAMES.length];
    const avatarIdx = ((roundId + i * 7) % 20) + 1;
    const amount = stakes[Math.floor(randFn() * stakes.length)];
    const willTarget = randFn() > 0.22;
    const targetCashout = willTarget
      ? Number((1.15 + Math.pow(randFn(), 2.1) * 7.5).toFixed(2))
      : null;
    bots.push({
      id: `bot-${roundId}-${i}`,
      userName: name,
      avatar: `/aviator/images/avtar/av-${avatarIdx}.png`,
      amount,
      targetCashout,
    });
  }
  return bots;
}

function seedInitialRoundHistory(): AviatorRoundRecord[] {
  const presets = [
    1.84, 3.42, 1.12, 11.65, 2.09, 1.45, 5.73, 1.03, 2.86, 1.61,
    18.24, 1.29, 4.15, 1.92, 2.47, 1.00, 7.80, 1.54, 3.05, 1.38,
  ];
  const baseTime = Date.now();
  return presets.map((mult, idx) => ({
    roundId: 10000 - idx,
    crashMultiplier: mult,
    endedAt: new Date(baseTime - (idx + 1) * 18000).toISOString(),
  }));
}

export class AviatorEngine {
  private adapter: AviatorAccountAdapter;
  private randFn: () => number;
  private betSeq = 1;

  public roundId = 10001;
  public phase: AviatorPhase = 'betting';
  public phaseStartMs: number;
  public flightStartMs: number;
  public crashMultiplier: number;
  public crashElapsedMs: number;
  public nextCrashOverride: number | null = null;

  public history: AviatorRoundRecord[];
  public myBetHistory: AviatorBetHistoryItem[] = [];
  public activeBets: AviatorActiveBet[] = [];
  public queuedBets: AviatorQueuedBet[] = [];
  private simulatedBots: AviatorBotBet[] = [];

  constructor(
    adapter: AviatorAccountAdapter,
    options?: { startNowMs?: number; randFn?: () => number; seedHistory?: boolean }
  ) {
    this.adapter = adapter;
    this.randFn = options?.randFn || Math.random;
    const now = options?.startNowMs ?? Date.now();
    this.phaseStartMs = now;
    this.flightStartMs = now + BETTING_DURATION_MS;
    this.crashMultiplier = generateCrashMultiplier(this.randFn);
    this.crashElapsedMs = elapsedMsForMultiplier(this.crashMultiplier);
    this.history = options?.seedHistory === false ? [] : seedInitialRoundHistory();
    this.simulatedBots = generateSimulatedBots(this.roundId, this.randFn);
  }

  public setNextCrashOverride(value: number | null) {
    if (value === null || !Number.isFinite(value)) {
      this.nextCrashOverride = null;
      return;
    }
    this.nextCrashOverride = Math.min(100, Math.max(1.0, Number(value.toFixed(2))));
  }

  public setCurrentCrashMultiplier(
    value: number,
    nowMs: number = Date.now()
  ): { ok: true; crashMultiplier: number; crashedImmediately: boolean } | { ok: false; error: string } {
    this.advance(nowMs);
    if (!Number.isFinite(value) || value < 1.0 || value > 100.0) {
      return { ok: false, error: 'Crash multiplier must be between 1.00x and 100.00x.' };
    }
    const target = Number(value.toFixed(2));
    if (this.phase === 'crashed') {
      // Round already crashed; apply to upcoming round instead
      this.setNextCrashOverride(target);
      return { ok: true, crashMultiplier: target, crashedImmediately: false };
    }
    if (this.phase === 'betting') {
      this.crashMultiplier = target;
      this.crashElapsedMs = elapsedMsForMultiplier(target);
      return { ok: true, crashMultiplier: target, crashedImmediately: false };
    }
    // Flying phase: if target is already at or below current live multiplier, crash immediately here
    const liveMult = this.currentMultiplier(nowMs);
    if (target <= liveMult) {
      this.crashMultiplier = liveMult;
      this.crashElapsedMs = Math.max(0, nowMs - this.flightStartMs);
      this.settleAutoCashouts(liveMult, true);
      this.handleCrash(nowMs);
      return { ok: true, crashMultiplier: liveMult, crashedImmediately: true };
    }
    this.crashMultiplier = target;
    this.crashElapsedMs = elapsedMsForMultiplier(target);
    return { ok: true, crashMultiplier: target, crashedImmediately: false };
  }

  public crashNow(nowMs: number = Date.now()): { ok: true; phase: AviatorPhase; crashMultiplier: number } {
    this.advance(nowMs);
    if (this.phase === 'flying') {
      const liveMult = this.currentMultiplier(nowMs);
      this.crashMultiplier = liveMult;
      this.crashElapsedMs = Math.max(0, nowMs - this.flightStartMs);
      this.settleAutoCashouts(liveMult, true);
      this.handleCrash(nowMs);
      return { ok: true, phase: this.phase, crashMultiplier: liveMult };
    }
    if (this.phase === 'betting') {
      this.crashMultiplier = 1.0;
      this.crashElapsedMs = 0;
      return { ok: true, phase: this.phase, crashMultiplier: 1.0 };
    }
    return { ok: true, phase: this.phase, crashMultiplier: this.crashMultiplier };
  }

  public exportSnapshot(): AviatorLiveSnapshot {
    return {
      roundId: this.roundId,
      phase: this.phase,
      phaseStartMs: this.phaseStartMs,
      flightStartMs: this.flightStartMs,
      crashMultiplier: this.crashMultiplier,
      crashElapsedMs: this.crashElapsedMs,
      nextCrashOverride: this.nextCrashOverride,
      betSeq: this.betSeq,
      activeBets: this.activeBets.map((b) => ({ ...b })),
      queuedBets: this.queuedBets.map((q) => ({ ...q })),
      simulatedBots: this.simulatedBots.map((s) => ({ ...s })),
      history: this.history.slice(0, 60).map((h) => ({ ...h })),
      myBetHistory: this.myBetHistory.slice(0, 200).map((b) => ({ ...b })),
    };
  }

  public importSnapshot(snap: Partial<AviatorLiveSnapshot> | null | undefined): void {
    if (!snap || typeof snap !== 'object') return;
    if (typeof snap.roundId === 'number' && Number.isFinite(snap.roundId) && snap.roundId >= 1) {
      this.roundId = Math.floor(snap.roundId);
    }
    if (snap.phase === 'betting' || snap.phase === 'flying' || snap.phase === 'crashed') {
      this.phase = snap.phase;
    }
    if (typeof snap.phaseStartMs === 'number' && Number.isFinite(snap.phaseStartMs)) {
      this.phaseStartMs = snap.phaseStartMs;
    }
    if (typeof snap.flightStartMs === 'number' && Number.isFinite(snap.flightStartMs)) {
      this.flightStartMs = snap.flightStartMs;
    }
    if (typeof snap.crashMultiplier === 'number' && Number.isFinite(snap.crashMultiplier)) {
      this.crashMultiplier = snap.crashMultiplier;
    }
    if (typeof snap.crashElapsedMs === 'number' && Number.isFinite(snap.crashElapsedMs)) {
      this.crashElapsedMs = snap.crashElapsedMs;
    }
    if (snap.nextCrashOverride === null) {
      this.nextCrashOverride = null;
    } else if (typeof snap.nextCrashOverride === 'number' && Number.isFinite(snap.nextCrashOverride)) {
      this.nextCrashOverride = snap.nextCrashOverride;
    }
    if (typeof snap.betSeq === 'number' && Number.isFinite(snap.betSeq) && snap.betSeq > this.betSeq) {
      this.betSeq = Math.floor(snap.betSeq);
    }
    if (Array.isArray(snap.activeBets)) {
      this.activeBets = snap.activeBets.map((b) => ({ ...b }));
    }
    if (Array.isArray(snap.queuedBets)) {
      this.queuedBets = snap.queuedBets.map((q) => ({ ...q }));
    }
    if (Array.isArray(snap.simulatedBots) && snap.simulatedBots.length > 0) {
      this.simulatedBots = snap.simulatedBots.map((s) => ({ ...s }));
    }
    if (Array.isArray(snap.history) && snap.history.length > 0) {
      this.history = snap.history.map((h) => ({ ...h }));
    }
    if (Array.isArray(snap.myBetHistory)) {
      this.myBetHistory = snap.myBetHistory.map((b) => ({ ...b }));
    }
  }

  private hasReachedAutoCashout(elapsedMs: number): boolean {
    if (this.activeBets.length === 0) return false;
    const liveMult = Math.min(this.crashMultiplier, multiplierAtElapsedMs(elapsedMs));
    for (const bet of this.activeBets) {
      if (bet.status === 'active' && bet.autoCashout !== null && liveMult >= bet.autoCashout && bet.autoCashout < this.crashMultiplier) {
        return true;
      }
    }
    return false;
  }

  public needsStateCommit(nowMs: number = Date.now()): boolean {
    if (this.phase === 'betting') {
      const takeoffAt = this.phaseStartMs + BETTING_DURATION_MS;
      if (nowMs < takeoffAt) return false;
      // Normal betting -> flying takeoff is derived deterministically across Lambdas with zero DB lock wait
      if (this.crashMultiplier <= 1.0 || nowMs >= this.flightStartMs + this.crashElapsedMs) {
        return true;
      }
      return this.hasReachedAutoCashout(Math.max(0, nowMs - this.flightStartMs));
    }
    if (this.phase === 'crashed') {
      return nowMs >= this.phaseStartMs + CRASHED_DURATION_MS;
    }
    const targetCrashTime = this.flightStartMs + this.crashElapsedMs;
    if (nowMs >= targetCrashTime) return true;
    return this.hasReachedAutoCashout(Math.max(0, nowMs - this.flightStartMs));
  }

  public canDeferCrashCommit(nowMs: number = Date.now()): boolean {
    if (this.phase === 'crashed') return false;
    const view = this.resolveViewState(nowMs);
    if (view.phase !== 'crashed') return false;
    const crashAtMs =
      this.phase === 'betting' && this.crashMultiplier <= 1.0
        ? this.phaseStartMs + BETTING_DURATION_MS
        : this.flightStartMs + this.crashElapsedMs;
    // Defer DB commit only inside the crashed display window; once the next round is due, commit synchronously
    if (nowMs >= crashAtMs + CRASHED_DURATION_MS) return false;
    if (this.hasReachedAutoCashout(this.crashElapsedMs)) return false;
    return true;
  }

  private resolveViewState(nowMs: number): {
    phase: AviatorPhase;
    mult: number;
    elapsedMs: number;
    bettingRemainingMs: number;
  } {
    if (this.phase === 'betting') {
      const takeoffAt = this.phaseStartMs + BETTING_DURATION_MS;
      if (nowMs < takeoffAt) {
        return {
          phase: 'betting',
          mult: 1.0,
          elapsedMs: 0,
          bettingRemainingMs: Math.max(0, takeoffAt - nowMs),
        };
      }
      if (this.crashMultiplier <= 1.0) {
        return { phase: 'crashed', mult: 1.0, elapsedMs: 0, bettingRemainingMs: 0 };
      }
      const elapsed = Math.max(0, nowMs - this.flightStartMs);
      if (nowMs >= this.flightStartMs + this.crashElapsedMs) {
        return { phase: 'crashed', mult: this.crashMultiplier, elapsedMs: 0, bettingRemainingMs: 0 };
      }
      return {
        phase: 'flying',
        mult: Math.min(this.crashMultiplier, multiplierAtElapsedMs(elapsed)),
        elapsedMs: elapsed,
        bettingRemainingMs: 0,
      };
    }

    if (this.phase === 'flying') {
      const elapsed = Math.max(0, nowMs - this.flightStartMs);
      if (nowMs >= this.flightStartMs + this.crashElapsedMs) {
        return { phase: 'crashed', mult: this.crashMultiplier, elapsedMs: 0, bettingRemainingMs: 0 };
      }
      return {
        phase: 'flying',
        mult: Math.min(this.crashMultiplier, multiplierAtElapsedMs(elapsed)),
        elapsedMs: elapsed,
        bettingRemainingMs: 0,
      };
    }

    return {
      phase: 'crashed',
      mult: this.crashMultiplier,
      elapsedMs: 0,
      bettingRemainingMs: 0,
    };
  }

  public currentMultiplier(nowMs: number = Date.now()): number {
    return this.resolveViewState(nowMs).mult;
  }

  public advance(nowMs: number = Date.now()): void {
    // Fast-forward long idle gaps cleanly without burning Admin nextCrashOverride
    if (this.activeBets.length === 0 && this.queuedBets.length === 0) {
      if (this.phase === 'flying') {
        const targetCrashTime = this.flightStartMs + this.crashElapsedMs;
        if (nowMs - targetCrashTime > CRASHED_DURATION_MS + 15000) {
          this.handleCrash(targetCrashTime);
          this.startNextRound(nowMs);
          return;
        }
      } else if (this.phase === 'crashed' && nowMs - this.phaseStartMs > CRASHED_DURATION_MS + 15000) {
        this.startNextRound(nowMs);
        return;
      } else if (this.phase === 'betting' && nowMs - this.phaseStartMs > BETTING_DURATION_MS + this.crashElapsedMs + CRASHED_DURATION_MS + 15000) {
        const takeoffAt = this.phaseStartMs + BETTING_DURATION_MS;
        this.phase = 'flying';
        this.flightStartMs = takeoffAt;
        this.handleCrash(takeoffAt + this.crashElapsedMs);
        this.startNextRound(nowMs);
        return;
      }
    }

    // Step across elapsed phase transitions cleanly
    let safety = 0;
    while (safety++ < 200) {
      if (this.phase === 'betting') {
        const takeoffAt = this.phaseStartMs + BETTING_DURATION_MS;
        if (nowMs < takeoffAt) {
          break;
        }
        this.phase = 'flying';
        this.flightStartMs = takeoffAt;
        this.phaseStartMs = takeoffAt;
        // Handle instant 1.00x crash immediately
        if (this.crashMultiplier <= 1.0) {
          this.handleCrash(takeoffAt);
          continue;
        }
      }

      if (this.phase === 'flying') {
        const elapsed = Math.max(0, nowMs - this.flightStartMs);
        const targetCrashTime = this.flightStartMs + this.crashElapsedMs;
        const reachedMult = nowMs >= targetCrashTime
          ? this.crashMultiplier
          : multiplierAtElapsedMs(elapsed);

        // Settle any auto-cashout bets whose threshold was reached before crash
        this.settleAutoCashouts(reachedMult, nowMs >= targetCrashTime);

        if (nowMs >= targetCrashTime || reachedMult >= this.crashMultiplier) {
          this.handleCrash(targetCrashTime);
          continue;
        }
        break;
      }

      if (this.phase === 'crashed') {
        const nextBettingAt = this.phaseStartMs + CRASHED_DURATION_MS;
        if (nowMs < nextBettingAt) {
          break;
        }
        this.startNextRound(nextBettingAt);
      }
    }
  }

  private settleAutoCashouts(currentMult: number, atCrashMoment: boolean) {
    let changed = false;
    for (const bet of this.activeBets) {
      if (bet.status !== 'active' || bet.autoCashout === null) continue;
      // If autoCashout < crashMultiplier (or <= crashMultiplier when crash > 1.0), settle win
      const canTrigger = atCrashMoment
        ? bet.autoCashout < this.crashMultiplier
        : currentMult >= bet.autoCashout && bet.autoCashout < this.crashMultiplier;
      if (canTrigger) {
        const mult = bet.autoCashout;
        const payout = calculateCashoutPayout(bet.amount, mult);
        bet.status = 'cashed';
        bet.cashoutMultiplier = mult;
        bet.payout = payout;
        this.adapter.creditBalance(bet.userId, payout);
        this.recordBetHistory(bet);
        changed = true;
      }
    }
    if (changed) {
      this.adapter.onPersist?.();
    }
  }

  private handleCrash(crashTimestampMs: number) {
    this.phase = 'crashed';
    this.phaseStartMs = crashTimestampMs;

    for (const bet of this.activeBets) {
      if (bet.status === 'active') {
        bet.status = 'lost';
        bet.cashoutMultiplier = null;
        bet.payout = 0;
        this.recordBetHistory(bet);
      }
    }

    this.history.unshift({
      roundId: this.roundId,
      crashMultiplier: this.crashMultiplier,
      endedAt: new Date(crashTimestampMs).toISOString(),
    });
    if (this.history.length > 60) {
      this.history.length = 60;
    }
    this.adapter.onPersist?.();
  }

  private startNextRound(startTimestampMs: number) {
    this.roundId += 1;
    this.phase = 'betting';
    this.phaseStartMs = startTimestampMs;
    this.flightStartMs = startTimestampMs + BETTING_DURATION_MS;

    if (this.nextCrashOverride !== null) {
      this.crashMultiplier = this.nextCrashOverride;
      this.nextCrashOverride = null;
    } else {
      this.crashMultiplier = generateCrashMultiplier(this.randFn);
    }
    this.crashElapsedMs = elapsedMsForMultiplier(this.crashMultiplier);
    this.simulatedBots = generateSimulatedBots(this.roundId, this.randFn);

    // Move queued bets into activeBets for the new round
    this.activeBets = this.queuedBets.map((q) => ({
      id: q.id,
      roundId: this.roundId,
      userId: q.userId,
      userName: q.userName,
      avatar: q.avatar,
      slot: q.slot,
      amount: q.amount,
      autoCashout: q.autoCashout,
      status: 'active',
      cashoutMultiplier: null,
      payout: 0,
      createdAt: q.createdAt,
    }));
    this.queuedBets = [];
    this.adapter.onPersist?.();
  }

  private recordBetHistory(bet: AviatorActiveBet) {
    if (this.myBetHistory.some((h) => h.id === bet.id)) return;
    this.myBetHistory.unshift({
      id: bet.id,
      roundId: bet.roundId,
      userId: bet.userId,
      userName: bet.userName,
      avatar: bet.avatar,
      slot: bet.slot,
      amount: bet.amount,
      autoCashout: bet.autoCashout,
      cashoutMultiplier: bet.cashoutMultiplier,
      payout: bet.payout,
      status: bet.status === 'cashed' ? 'cashed' : 'lost',
      createdAt: bet.createdAt,
    });
    if (this.myBetHistory.length > 200) {
      this.myBetHistory.length = 200;
    }
  }

  public placeBet(
    userId: number,
    slotRaw: number,
    amountRaw: number,
    autoCashoutRaw?: number | null,
    nowMs: number = Date.now()
  ): { ok: true; mode: 'active' | 'queued'; bet: AviatorActiveBet | AviatorQueuedBet; balance: number } | { ok: false; error: string } {
    this.advance(nowMs);
    const slot: 0 | 1 = Number(slotRaw) === 1 ? 1 : 0;
    const limits = this.getBetLimits();
    const betCheck = validateAviatorBetBounds(amountRaw, limits.minBet, limits.maxBet);
    if (!betCheck.ok) {
      return { ok: false, error: betCheck.error };
    }
    const amount = betCheck.amount;

    let autoCashout: number | null = null;
    if (autoCashoutRaw !== null && autoCashoutRaw !== undefined && Number(autoCashoutRaw) > 0) {
      const parsed = Number(Number(autoCashoutRaw).toFixed(2));
      if (!Number.isFinite(parsed) || parsed < 1.01 || parsed > 100) {
        return { ok: false, error: 'Auto cash out must be between 1.01x and 100.00x.' };
      }
      autoCashout = parsed;
    }

    // Check existing active bet in same slot for current betting round, or queued bet
    const existingActive = this.activeBets.find((b) => b.userId === userId && b.slot === slot && b.status === 'active');
    const existingQueued = this.queuedBets.find((b) => b.userId === userId && b.slot === slot);

    if (this.phase === 'betting') {
      if (existingActive) {
        return { ok: false, error: 'Bet already placed in this panel for the current round.' };
      }
      const debit = this.adapter.debitBalance(userId, amount);
      if (!debit.ok) {
        return { ok: false, error: debit.error || 'Insufficient balance.' };
      }
      const disp = this.adapter.getUserDisplay(userId);
      const bet: AviatorActiveBet = {
        id: `AVB-${this.roundId}-${this.betSeq++}`,
        roundId: this.roundId,
        userId,
        userName: disp.userName,
        avatar: disp.avatar,
        slot,
        amount,
        autoCashout,
        status: 'active',
        cashoutMultiplier: null,
        payout: 0,
        createdAt: new Date(nowMs).toISOString(),
      };
      this.activeBets.unshift(bet);
      this.adapter.onPersist?.();
      return { ok: true, mode: 'active', bet, balance: debit.balance };
    }

    // Flying or crashed: queue for next round
    if (existingQueued) {
      return { ok: false, error: 'Bet already queued for the next round in this panel.' };
    }
    const debit = this.adapter.debitBalance(userId, amount);
    if (!debit.ok) {
      return { ok: false, error: debit.error || 'Insufficient balance.' };
    }
    const disp = this.adapter.getUserDisplay(userId);
    const queued: AviatorQueuedBet = {
      id: `AVB-${this.roundId + 1}-${this.betSeq++}`,
      userId,
      userName: disp.userName,
      avatar: disp.avatar,
      slot,
      amount,
      autoCashout,
      createdAt: new Date(nowMs).toISOString(),
    };
    this.queuedBets.push(queued);
    this.adapter.onPersist?.();
    return { ok: true, mode: 'queued', bet: queued, balance: debit.balance };
  }

  public cancelBet(
    userId: number,
    slotRaw: number,
    nowMs: number = Date.now()
  ): { ok: true; refunded: number; balance: number } | { ok: false; error: string } {
    this.advance(nowMs);
    const slot: 0 | 1 = Number(slotRaw) === 1 ? 1 : 0;

    // Can always cancel queued bets
    const qIdx = this.queuedBets.findIndex((b) => b.userId === userId && b.slot === slot);
    if (qIdx !== -1) {
      const [removed] = this.queuedBets.splice(qIdx, 1);
      const balance = this.adapter.creditBalance(userId, removed.amount);
      this.adapter.onPersist?.();
      return { ok: true, refunded: removed.amount, balance };
    }

    // Can only cancel active round bets before takeoff
    if (this.phase === 'betting') {
      const aIdx = this.activeBets.findIndex(
        (b) => b.userId === userId && b.slot === slot && b.status === 'active'
      );
      if (aIdx !== -1) {
        const [removed] = this.activeBets.splice(aIdx, 1);
        const balance = this.adapter.creditBalance(userId, removed.amount);
        this.adapter.onPersist?.();
        return { ok: true, refunded: removed.amount, balance };
      }
    }

    return { ok: false, error: 'No cancellable bet found in this panel.' };
  }

  public cashOut(
    userId: number,
    slotRaw: number,
    nowMs: number = Date.now()
  ): { ok: true; multiplier: number; payout: number; balance: number } | { ok: false; error: string } {
    this.advance(nowMs);
    if (this.phase !== 'flying') {
      return { ok: false, error: 'Plane is not currently flying.' };
    }
    const slot: 0 | 1 = Number(slotRaw) === 1 ? 1 : 0;
    const bet = this.activeBets.find(
      (b) => b.userId === userId && b.slot === slot && b.status === 'active'
    );
    if (!bet) {
      return { ok: false, error: 'No active bet to cash out in this panel.' };
    }

    const mult = this.currentMultiplier(nowMs);
    if (mult >= this.crashMultiplier) {
      return { ok: false, error: 'Too late — plane already flew away.' };
    }

    const payout = calculateCashoutPayout(bet.amount, mult);
    bet.status = 'cashed';
    bet.cashoutMultiplier = mult;
    bet.payout = payout;
    const balance = this.adapter.creditBalance(userId, payout);
    this.recordBetHistory(bet);
    this.adapter.onPersist?.();

    return { ok: true, multiplier: mult, payout, balance };
  }

  public getPublicState(userId: number, nowMs: number = Date.now(), opts?: { advanceIfNeeded?: boolean }) {
    if (opts?.advanceIfNeeded !== false) {
      this.advance(nowMs);
    }
    const view = this.resolveViewState(nowMs);
    const mult = view.mult;
    const balance = this.adapter.getUserBalance(userId);
    const elapsedMs = view.elapsedMs;
    const bettingRemainingMs = view.bettingRemainingMs;

    const botRows: AviatorPublicBotRow[] = this.simulatedBots.map((bot) => {
      const hasCashed =
        view.phase !== 'betting' &&
        bot.targetCashout !== null &&
        bot.targetCashout < this.crashMultiplier &&
        mult >= bot.targetCashout;
      return {
        id: bot.id,
        userName: bot.userName,
        avatar: bot.avatar,
        amount: bot.amount,
        cashoutMultiplier: hasCashed ? bot.targetCashout : null,
        payout: hasCashed && bot.targetCashout ? calculateCashoutPayout(bot.amount, bot.targetCashout) : 0,
        cashedOut: hasCashed,
      };
    });

    const userRows: AviatorPublicBotRow[] = this.activeBets.map((b) => ({
      id: b.id,
      userName: b.userName,
      avatar: b.avatar,
      amount: b.amount,
      cashoutMultiplier: b.cashoutMultiplier,
      payout: b.payout,
      cashedOut: b.status === 'cashed',
    }));

    const allBets = [...userRows, ...botRows];
    const totalBetAmount = Number(allBets.reduce((acc, r) => acc + r.amount, 0).toFixed(2));
    const cashedCount = allBets.filter((r) => r.cashedOut).length;

    const isDeferredCrash = this.phase !== 'crashed' && view.phase === 'crashed';
    const myActiveBets = this.activeBets
      .filter((b) => b.userId === userId)
      .map((b) =>
        isDeferredCrash && b.status === 'active'
          ? { ...b, status: 'lost' as const, cashoutMultiplier: null, payout: 0 }
          : b
      );
    const myQueuedBets = this.queuedBets.filter((b) => b.userId === userId);
    const myHistory = this.myBetHistory.filter((h) => h.userId === userId).slice(0, 40);
    const publicHistory =
      isDeferredCrash && this.history[0]?.roundId !== this.roundId
        ? [
            {
              roundId: this.roundId,
              crashMultiplier: this.crashMultiplier,
              endedAt: new Date(
                this.crashMultiplier <= 1.0
                  ? this.phaseStartMs + BETTING_DURATION_MS
                  : this.flightStartMs + this.crashElapsedMs
              ).toISOString(),
            },
            ...this.history,
          ].slice(0, 30)
        : this.history.slice(0, 30);

    // Top wins list combines highest real & notable round wins
    const topWins = [...this.myBetHistory.filter((h) => h.status === 'cashed')]
      .sort((a, b) => b.payout - a.payout)
      .slice(0, 15);

    const limits = this.getBetLimits();
    return {
      roundId: this.roundId,
      phase: view.phase,
      multiplier: mult,
      elapsedMs,
      bettingRemainingMs,
      bettingDurationMs: BETTING_DURATION_MS,
      crashedAt: view.phase === 'crashed' ? this.crashMultiplier : null,
      balance,
      minBet: limits.minBet,
      maxBet: limits.maxBet,
      history: publicHistory,
      myActiveBets,
      myQueuedBets,
      allBets,
      totalBetsCount: allBets.length,
      totalBetAmount,
      cashedCount,
      myHistory,
      topWins,
    };
  }

  public getBetLimits(): { minBet: number; maxBet: number } {
    const raw = this.adapter.getBetLimits?.();
    const minBet = raw && Number.isFinite(raw.minBet) && raw.minBet >= 1 ? Number(raw.minBet) : 10;
    const maxBet = raw && Number.isFinite(raw.maxBet) && raw.maxBet >= minBet ? Number(raw.maxBet) : Math.max(minBet, 100000);
    return { minBet, maxBet };
  }

  public getAdminState(nowMs: number = Date.now(), opts?: { advanceIfNeeded?: boolean }) {
    if (opts?.advanceIfNeeded !== false) {
      this.advance(nowMs);
    }
    const view = this.resolveViewState(nowMs);
    const mult = view.mult;
    const elapsedMs = view.elapsedMs;
    const bettingRemainingMs = view.bettingRemainingMs;

    const realLiveRows = this.activeBets.map((b) => ({
      id: b.id,
      userId: b.userId,
      userName: b.userName,
      avatar: b.avatar,
      slot: b.slot,
      amount: b.amount,
      autoCashout: b.autoCashout,
      cashoutMultiplier: b.cashoutMultiplier,
      payout: b.payout,
      status: b.status,
      isReal: true,
    }));

    const botLiveRows = this.simulatedBots.map((bot) => {
      const hasCashed =
        view.phase !== 'betting' &&
        bot.targetCashout !== null &&
        bot.targetCashout < this.crashMultiplier &&
        mult >= bot.targetCashout;
      return {
        id: bot.id,
        userId: null as number | null,
        userName: bot.userName,
        avatar: bot.avatar,
        slot: 0 as 0 | 1,
        amount: bot.amount,
        autoCashout: bot.targetCashout,
        cashoutMultiplier: hasCashed ? bot.targetCashout : null,
        payout: hasCashed && bot.targetCashout ? calculateCashoutPayout(bot.amount, bot.targetCashout) : 0,
        status: hasCashed ? ('cashed' as const) : view.phase === 'crashed' ? ('lost' as const) : ('active' as const),
        isReal: false,
      };
    });

    const allLiveBets = [...realLiveRows, ...botLiveRows];

    const realTotalStake = Number(this.activeBets.reduce((s, b) => s + b.amount, 0).toFixed(2));
    const realTotalPayout = Number(this.activeBets.reduce((s, b) => s + b.payout, 0).toFixed(2));
    const realNetProfit = Number((realTotalStake - realTotalPayout).toFixed(2));

    const queuedTotalStake = Number(this.queuedBets.reduce((s, b) => s + b.amount, 0).toFixed(2));
    const allTotalStake = Number(allLiveBets.reduce((s, b) => s + b.amount, 0).toFixed(2));
    const allCashedCount = allLiveBets.filter((b) => b.status === 'cashed').length;

    const sessionTotalStake = Number(this.myBetHistory.reduce((s, h) => s + h.amount, 0).toFixed(2));
    const sessionTotalPayout = Number(this.myBetHistory.reduce((s, h) => s + h.payout, 0).toFixed(2));
    const sessionNetProfit = Number((sessionTotalStake - sessionTotalPayout).toFixed(2));

    const isDeferredCrash = this.phase !== 'crashed' && view.phase === 'crashed';
    const adminHistory =
      isDeferredCrash && this.history[0]?.roundId !== this.roundId
        ? [
            {
              roundId: this.roundId,
              crashMultiplier: this.crashMultiplier,
              endedAt: new Date(
                this.crashMultiplier <= 1.0
                  ? this.phaseStartMs + BETTING_DURATION_MS
                  : this.flightStartMs + this.crashElapsedMs
              ).toISOString(),
            },
            ...this.history,
          ].slice(0, 30)
        : this.history.slice(0, 30);

    const limits = this.getBetLimits();
    return {
      roundId: this.roundId,
      phase: view.phase,
      currentMultiplier: mult,
      elapsedMs,
      bettingRemainingMs,
      plannedCrashMultiplier: this.crashMultiplier,
      nextCrashOverride: this.nextCrashOverride,
      minBet: limits.minBet,
      maxBet: limits.maxBet,
      stats: {
        realBetsCount: this.activeBets.length,
        realTotalStake,
        realTotalPayout,
        realNetProfit,
        queuedBetsCount: this.queuedBets.length,
        queuedTotalStake,
        allBetsCount: allLiveBets.length,
        allTotalStake,
        allCashedCount,
        sessionTotalBets: this.myBetHistory.length,
        sessionTotalStake,
        sessionTotalPayout,
        sessionNetProfit,
      },
      activeBets: this.activeBets.map((b) => ({ ...b })),
      queuedBets: this.queuedBets.map((q) => ({ ...q })),
      allLiveBets,
      history: adminHistory,
      betHistory: this.myBetHistory.slice(0, 50),
    };
  }
}
