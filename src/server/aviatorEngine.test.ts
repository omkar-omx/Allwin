import assert from 'node:assert/strict';
import test from 'node:test';
import {
  AviatorEngine,
  BETTING_DURATION_MS,
  CRASHED_DURATION_MS,
  calculateCashoutPayout,
  elapsedMsForMultiplier,
  generateCrashMultiplier,
  multiplierAtElapsedMs,
} from './aviatorEngine.ts';

function createTestAdapter(initialBalance = 1000) {
  const balances = new Map<number, number>([[10001, initialBalance]]);
  return {
    balances,
    adapter: {
      getUserBalance: (userId: number) => balances.get(userId) ?? 0,
      creditBalance: (userId: number, delta: number) => {
        const next = Number(((balances.get(userId) ?? 0) + delta).toFixed(2));
        balances.set(userId, next);
        return next;
      },
      debitBalance: (userId: number, amount: number) => {
        const current = balances.get(userId) ?? 0;
        if (current < amount) {
          return { ok: false, balance: current, error: 'Insufficient balance' };
        }
        const next = Number((current - amount).toFixed(2));
        balances.set(userId, next);
        return { ok: true, balance: next };
      },
      getUserDisplay: (userId: number) => ({
        userName: `Member${userId}`,
        avatar: '/aviator/images/avtar/av-1.png',
      }),
    },
  };
}

test('multiplierAtElapsedMs and elapsedMsForMultiplier are consistent and monotonic', () => {
  assert.equal(multiplierAtElapsedMs(0), 1.0);
  const m5s = multiplierAtElapsedMs(5000);
  const m10s = multiplierAtElapsedMs(10000);
  assert.ok(m5s > 1.3 && m5s < 1.6, `expected ~1.45x at 5s, got ${m5s}`);
  assert.ok(m10s > 2.0 && m10s < 2.3, `expected ~2.11x at 10s, got ${m10s}`);

  const msFor2x = elapsedMsForMultiplier(2.0);
  assert.ok(multiplierAtElapsedMs(msFor2x + 50) >= 2.0);
});

test('generateCrashMultiplier stays within [1.00, 100.00] and handles instant crash', () => {
  assert.equal(generateCrashMultiplier(() => 0.01), 1.0);
  assert.ok(generateCrashMultiplier(() => 0.5) >= 1.9);
  assert.equal(generateCrashMultiplier(() => 0.9999), 100.0);
  assert.equal(calculateCashoutPayout(250, 2.45), 612.5);
});

test('AviatorEngine supports placing bet, cancelling before takeoff, flying, and manual cashout', () => {
  const start = 1_700_000_000_000;
  const { adapter, balances } = createTestAdapter(1000);
  // randFn returning 0.8 gives crash point ~ 0.97 / 0.2 = 4.85x
  const engine = new AviatorEngine(adapter, { startNowMs: start, randFn: () => 0.8, seedHistory: false });
  engine.setNextCrashOverride(5.0);

  // Place bet in slot 0 and cancel it during betting
  const bet0 = engine.placeBet(10001, 0, 200, null, start + 1000);
  assert.equal(bet0.ok, true);
  assert.equal(balances.get(10001), 800);

  const cancel0 = engine.cancelBet(10001, 0, start + 1500);
  assert.equal(cancel0.ok, true);
  assert.equal(balances.get(10001), 1000);

  // Place active bet in slot 0 before takeoff
  const bet1 = engine.placeBet(10001, 0, 100, null, start + 2000);
  assert.equal(bet1.ok, true);
  assert.equal(balances.get(10001), 900);

  // Advance to flying at ~2.11x (10s into flight)
  const flyingTime = start + BETTING_DURATION_MS + 10000;
  engine.advance(flyingTime);
  assert.equal(engine.phase, 'flying');
  const mult = engine.currentMultiplier(flyingTime);
  assert.ok(mult >= 2.0 && mult < engine.crashMultiplier);

  // Cash out manually
  const cash = engine.cashOut(10001, 0, flyingTime);
  assert.equal(cash.ok, true);
  if (cash.ok) {
    assert.equal(cash.multiplier, mult);
    assert.equal(balances.get(10001), Number((900 + cash.payout).toFixed(2)));
  }
  assert.equal(engine.myBetHistory.length, 1);
  assert.equal(engine.myBetHistory[0].status, 'cashed');
});

test('AviatorEngine settles auto-cashout before crash and marks uncashed bets lost on crash', () => {
  const start = 1_700_000_000_000;
  const { adapter, balances } = createTestAdapter(1000);
  // randFn 0.7 -> crash = floor(0.97 / 0.3 * 100)/100 = 3.23x
  const engine = new AviatorEngine(adapter, { startNowMs: start, randFn: () => 0.7, seedHistory: false });
  assert.equal(engine.crashMultiplier, 3.23);

  // Slot 0 has auto-cashout at 2.00x; Slot 1 has no auto-cashout
  const b0 = engine.placeBet(10001, 0, 100, 2.0, start + 1000);
  const b1 = engine.placeBet(10001, 1, 50, null, start + 1200);
  assert.equal(b0.ok, true);
  assert.equal(b1.ok, true);
  assert.equal(balances.get(10001), 850);

  // Advance right into the crashed window (500ms after crashElapsedMs)
  const afterCrash = start + BETTING_DURATION_MS + engine.crashElapsedMs + 500;
  engine.advance(afterCrash);
  assert.equal(engine.phase, 'crashed');
  // Slot 0 auto-cashed at 2.00x (+200), Slot 1 lost (-50) => 850 + 200 = 1050
  assert.equal(balances.get(10001), 1050);
  assert.equal(engine.history.length, 1);
  assert.equal(engine.history[0].crashMultiplier, 3.23);

  // Queue a bet during crashed phase and verify it activates when next round starts
  const q = engine.placeBet(10001, 0, 100, null, engine.phaseStartMs + 500);
  assert.equal(q.ok, true);
  if (q.ok) assert.equal(q.mode, 'queued');
  assert.equal(balances.get(10001), 950);

  engine.advance(engine.phaseStartMs + CRASHED_DURATION_MS + 100);
  assert.equal(engine.phase, 'betting');
  assert.equal(engine.roundId, 10002);
  assert.equal(engine.activeBets.length, 1);
  assert.equal(engine.queuedBets.length, 0);
});

test('AviatorEngine admin controls support live crash override, instant crashNow, and admin telemetry', () => {
  const start = 1_700_000_000_000;
  const { adapter } = createTestAdapter(2000);
  const engine = new AviatorEngine(adapter, { startNowMs: start, randFn: () => 0.9, seedHistory: false });

  // Override current round during betting phase
  const setBetting = engine.setCurrentCrashMultiplier(8.5, start + 1000);
  assert.equal(setBetting.ok, true);
  assert.equal(engine.crashMultiplier, 8.5);

  // Place real player bet
  const b0 = engine.placeBet(10001, 0, 250, null, start + 1500);
  assert.equal(b0.ok, true);

  // Enter flying phase at +4s (~1.34x) and verify admin telemetry exposes planned crash & real bet totals
  const flyTime = start + BETTING_DURATION_MS + 4000;
  const adminSnap = engine.getAdminState(flyTime);
  assert.equal(adminSnap.phase, 'flying');
  assert.equal(adminSnap.plannedCrashMultiplier, 8.5);
  assert.equal(adminSnap.stats.realBetsCount, 1);
  assert.equal(adminSnap.stats.realTotalStake, 250);

  // Trigger emergency instant crash mid-flight
  const crashed = engine.crashNow(flyTime);
  assert.equal(crashed.ok, true);
  assert.equal(crashed.phase, 'crashed');
  assert.equal(engine.phase, 'crashed');
  assert.equal(engine.myBetHistory.length, 1);
  assert.equal(engine.myBetHistory[0].status, 'lost');

  const postSnap = engine.getAdminState(flyTime + 100);
  assert.equal(postSnap.stats.sessionTotalStake, 250);
  assert.equal(postSnap.stats.sessionNetProfit, 250);
  assert.equal(postSnap.history[0].crashMultiplier, crashed.crashMultiplier);
});

test('AviatorEngine exportSnapshot and importSnapshot keep exact flight & admin override across instances', () => {
  const start = 1_700_000_000_000;
  const { adapter: adapterA, balances: balA } = createTestAdapter(1000);
  const engineA = new AviatorEngine(adapterA, { startNowMs: start, randFn: () => 0.85, seedHistory: false });

  const bet = engineA.placeBet(10001, 0, 100, 2.5, start + 1000);
  assert.equal(bet.ok, true);
  engineA.setNextCrashOverride(5.5);

  const flySample = start + BETTING_DURATION_MS + 2200;
  engineA.advance(flySample);
  assert.equal(engineA.phase, 'flying');

  const snap = engineA.exportSnapshot();
  const { adapter: adapterB, balances: balB } = createTestAdapter(balA.get(10001) ?? 900);
  const engineB = new AviatorEngine(adapterB, { startNowMs: start + 999999, randFn: () => 0.1, seedHistory: false });
  engineB.importSnapshot(snap);

  assert.equal(engineB.roundId, engineA.roundId);
  assert.equal(engineB.phase, 'flying');
  assert.equal(engineB.flightStartMs, engineA.flightStartMs);
  assert.equal(engineB.crashMultiplier, engineA.crashMultiplier);
  assert.equal(engineB.nextCrashOverride, 5.5);
  assert.equal(engineB.currentMultiplier(flySample), engineA.currentMultiplier(flySample));
  assert.equal(engineB.activeBets.length, 1);

  // Advance engineB past current round crash + crashed window -> next round must honor 5.5x override
  const crashAt = engineB.flightStartMs + engineB.crashElapsedMs;
  engineB.advance(crashAt + CRASHED_DURATION_MS + 50);
  assert.equal(engineB.phase, 'betting');
  assert.equal(engineB.crashMultiplier, 5.5);
  assert.equal(engineB.nextCrashOverride, null);
  assert.equal(balB.get(10001), 1150);
});

test('AviatorEngine advance fast-forwards idle gaps without burning Admin nextCrashOverride', () => {
  const start = 1_700_000_000_000;
  const { adapter } = createTestAdapter(1000);
  const engine = new AviatorEngine(adapter, { startNowMs: start, randFn: () => 0.5, seedHistory: false });
  engine.setNextCrashOverride(7.77);

  // Simulate 2-minute idle gap with zero bets
  engine.advance(start + 120_000);
  assert.equal(engine.phase, 'betting');
  assert.equal(engine.crashMultiplier, 7.77);
  assert.equal(engine.nextCrashOverride, null);
  assert.ok(engine.phaseStartMs <= start + 120_000);
});

test('AviatorEngine needsStateCommit detects exact crash boundaries and auto-cashouts without blocking normal takeoff', () => {
  const start = 1_700_000_000_000;
  const { adapter } = createTestAdapter(1000);
  const engine = new AviatorEngine(adapter, { startNowMs: start, randFn: () => 0.9, seedHistory: false });
  engine.placeBet(10001, 0, 100, 1.5, start + 500);

  assert.equal(engine.needsStateCommit(start + 1000), false);
  // Normal betting -> flying takeoff is lock-free
  assert.equal(engine.needsStateCommit(start + BETTING_DURATION_MS + 100), false);
  // Reached auto-cashout DOES require a commit even if Postgres row hasn't moved out of betting yet
  assert.equal(engine.needsStateCommit(start + BETTING_DURATION_MS + elapsedMsForMultiplier(1.5) + 50), true);

  engine.advance(start + BETTING_DURATION_MS + 100);
  assert.equal(engine.phase, 'flying');
  assert.equal(engine.needsStateCommit(engine.flightStartMs + 500), false);
  assert.equal(engine.needsStateCommit(engine.flightStartMs + engine.crashElapsedMs), true);

  // 1.00x instant crash MUST commit right at takeoff
  const instant = new AviatorEngine(adapter, { startNowMs: start, randFn: () => 0.01, seedHistory: false });
  assert.equal(instant.crashMultiplier, 1.0);
  assert.equal(instant.needsStateCommit(start + BETTING_DURATION_MS), true);
});

test('AviatorEngine getPublicState and getAdminState with advanceIfNeeded=false derive live phase without mutating state', () => {
  const start = 1_700_000_000_000;
  const { adapter } = createTestAdapter(1000);
  // randFn 0.7 -> crash = 3.23x (~15,632ms flight), so +3000ms is cleanly mid-flight
  const engine = new AviatorEngine(adapter, { startNowMs: start, randFn: () => 0.7, seedHistory: false });
  const initialRound = engine.roundId;
  const initialCrash = engine.crashMultiplier;

  // Deterministic betting -> flying does not require a DB write lock
  assert.equal(engine.needsStateCommit(start + BETTING_DURATION_MS + 3000), false);
  // Crash past crashElapsedMs DOES require a DB commit
  assert.equal(engine.needsStateCommit(start + BETTING_DURATION_MS + engine.crashElapsedMs + 10), true);

  // Query past BETTING_DURATION_MS in read-only mode
  const pubSnap = engine.getPublicState(10001, start + BETTING_DURATION_MS + 3000, { advanceIfNeeded: false });
  const admSnap = engine.getAdminState(start + BETTING_DURATION_MS + 3000, { advanceIfNeeded: false });

  assert.equal(engine.phase, 'betting');
  assert.equal(engine.roundId, initialRound);
  assert.equal(engine.crashMultiplier, initialCrash);
  assert.equal(pubSnap.phase, 'flying');
  assert.equal(admSnap.phase, 'flying');
  assert.ok(pubSnap.multiplier > 1.0 && pubSnap.multiplier < initialCrash);
});

test('AviatorEngine canDeferCrashCommit allows non-blocking crash views except when auto-cashout is pending', () => {
  const start = 1_700_000_000_000;
  const { adapter } = createTestAdapter(1000);
  // randFn 0.7 -> crash = 3.23x
  const engine = new AviatorEngine(adapter, { startNowMs: start, randFn: () => 0.7, seedHistory: false });
  engine.placeBet(10001, 0, 100, null, start + 500);
  engine.advance(start + BETTING_DURATION_MS + 100);
  assert.equal(engine.phase, 'flying');

  // Before crash time: cannot defer crash
  assert.equal(engine.canDeferCrashCommit(engine.flightStartMs + 500), false);

  // At/after crash time with no uncredited auto-cashout: can defer crash DB commit!
  const afterCrashMs = engine.flightStartMs + engine.crashElapsedMs + 25;
  assert.equal(engine.canDeferCrashCommit(afterCrashMs), true);
  const view = engine.getPublicState(10001, afterCrashMs, { advanceIfNeeded: false });
  assert.equal(engine.phase, 'flying');
  assert.equal(view.phase, 'crashed');
  assert.equal(view.crashedAt, engine.crashMultiplier);
  assert.equal(view.history[0]?.roundId, engine.roundId);
  assert.equal(view.myActiveBets[0]?.status, 'lost');

  // When an uncredited auto-cashout exists before crash, commit synchronously instead of deferring
  const autoEngine = new AviatorEngine(adapter, { startNowMs: start, randFn: () => 0.7, seedHistory: false });
  autoEngine.placeBet(10001, 0, 100, 1.5, start + 500);
  autoEngine.advance(start + BETTING_DURATION_MS + 100);
  assert.equal(autoEngine.canDeferCrashCommit(autoEngine.flightStartMs + autoEngine.crashElapsedMs + 25), false);
});




