import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDepositQuickAmounts,
  DEFAULT_PLATFORM_LIMITS,
  getLotteryFamilyForAction,
  validateAviatorBetBounds,
  validateDepositAmount,
  validateLotteryBetBounds,
  validatePlatformSettingsUpdate,
  validateWithdrawAmount,
} from './platformConfig.ts';

const baseSettings = {
  siteName: 'All Win',
  usdtRate: 86,
  maintenanceMode: false,
  telegramLink: 'https://t.me/allwin',
  usdtAddress: 'TTestAddress123',
  welcomeBonusAmount: 30,
  welcomeBonusRequiresDeposit: true,
  ...DEFAULT_PLATFORM_LIMITS,
};

describe('platformConfig validation & bounds', () => {
  it('maps betting actions and typeIds to lottery families', () => {
    assert.equal(getLotteryFamilyForAction('GameBetting', 1), 'wingo');
    assert.equal(getLotteryFamilyForAction('K3GameBetting', 9), 'k3');
    assert.equal(getLotteryFamilyForAction('Game5DBetting', 5), 'd5');
    assert.equal(getLotteryFamilyForAction('GameTRXBetting', 13), 'trx');
    assert.equal(getLotteryFamilyForAction('unknown', 10), 'k3');
    assert.equal(getLotteryFamilyForAction('unknown', 16), 'trx');
  });

  it('enforces configurable aviator min & max bet bounds', () => {
    const tooLow = validateAviatorBetBounds(20, 50, 10000);
    assert.equal(tooLow.ok, false);
    const valid = validateAviatorBetBounds(50, 50, 10000);
    assert.equal(valid.ok, true);
    const tooHigh = validateAviatorBetBounds(15000, 50, 10000);
    assert.equal(tooHigh.ok, false);
  });

  it('enforces configurable deposit & withdrawal min/max amounts', () => {
    assert.equal(validateDepositAmount(150, 200, 25000).ok, false);
    assert.equal(validateDepositAmount(200, 200, 25000).ok, true);
    assert.equal(validateDepositAmount(30000, 200, 25000).ok, false);

    assert.equal(validateWithdrawAmount(99, 100, 10000).ok, false);
    assert.equal(validateWithdrawAmount(100, 100, 10000).ok, true);
    assert.equal(validateWithdrawAmount(10001, 100, 10000).ok, false);
    // USDT respects its own 10 USDT floor
    assert.equal(validateWithdrawAmount(10, 500, 10000, true).ok, true);
  });

  it('enforces lottery game enable toggles and min/max bet limits', () => {
    const disabled = validateLotteryBetBounds(100, 'k3', { ...DEFAULT_PLATFORM_LIMITS, k3Enabled: false });
    assert.equal(disabled.ok, false);
    if (!disabled.ok) assert.match(disabled.error, /paused/i);

    const low = validateLotteryBetBounds(5, 'wingo', { ...DEFAULT_PLATFORM_LIMITS, lotteryMinBet: 10, lotteryMaxBet: 5000 });
    assert.equal(low.ok, false);

    const ok = validateLotteryBetBounds(50, 'trx', { ...DEFAULT_PLATFORM_LIMITS, lotteryMinBet: 10, lotteryMaxBet: 5000 });
    assert.equal(ok.ok, true);
  });

  it('validates platform settings updates and rejects inverted min > max', () => {
    const badDep = validatePlatformSettingsUpdate({ minDeposit: 1000, maxDeposit: 500 }, baseSettings);
    assert.equal(badDep.ok, false);

    const badWdr = validatePlatformSettingsUpdate({ minWithdraw: 2000, maxWithdraw: 1000 }, baseSettings);
    assert.equal(badWdr.ok, false);

    const badAv = validatePlatformSettingsUpdate({ aviatorMinBet: 500, aviatorMaxBet: 100 }, baseSettings);
    assert.equal(badAv.ok, false);

    const badLot = validatePlatformSettingsUpdate({ lotteryMinBet: 500, lotteryMaxBet: 50 }, baseSettings);
    assert.equal(badLot.ok, false);

    const good = validatePlatformSettingsUpdate(
      {
        minDeposit: 200,
        maxDeposit: 75000,
        minWithdraw: 150,
        maxWithdraw: 60000,
        aviatorMinBet: 25,
        aviatorMaxBet: 50000,
        lotteryMinBet: 10,
        lotteryMaxBet: 20000,
        k3Enabled: false,
        supportSeenEnabled: false,
      },
      baseSettings
    );
    assert.equal(good.ok, true);
    if (good.ok) {
      assert.equal(good.updates.minDeposit, 200);
      assert.equal(good.updates.maxDeposit, 75000);
      assert.equal(good.updates.aviatorMinBet, 25);
      assert.equal(good.updates.k3Enabled, false);
      assert.equal(good.updates.supportSeenEnabled, false);
    }
  });

  it('builds quick deposit chips respecting min/max range', () => {
    const chips = buildDepositQuickAmounts(250, 5000);
    assert.ok(chips.includes(250));
    assert.ok(chips.every((v) => v >= 250 && v <= 5000));
  });
});
