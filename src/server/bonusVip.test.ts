import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildVipBenefitsForLevel,
  buildVipUserRewardsForLevel,
  canAccessGames,
  checkSpendAllowed,
  cloneDefaultVipTiers,
  computeVipLevelForExp,
  DEFAULT_WELCOME_BONUS,
  getLockedBonusAmount,
  getUsableBalance,
  unlockWelcomeBonusOnDeposit,
  validateVipTiers,
} from './bonusVip';

test('new user ₹30 welcome bonus is locked until first deposit', () => {
  const user = {
    balance: DEFAULT_WELCOME_BONUS,
    lockedWelcomeBonus: DEFAULT_WELCOME_BONUS,
    hasDeposited: false,
  };

  assert.equal(getLockedBonusAmount(user, true), 30);
  assert.equal(getUsableBalance(user, true), 0);
  assert.equal(canAccessGames(user, true), false);

  const betAttempt = checkSpendAllowed(user, 10, true);
  assert.equal(betAttempt.ok, false);
  if (!betAttempt.ok) {
    assert.equal(betAttempt.reason, 'welcome_bonus_locked');
    assert.ok(betAttempt.error.includes('first deposit'));
  }

  // Even a larger bet attempt when balance is only locked ₹30 explains the lock
  const bigBet = checkSpendAllowed(user, 100, true);
  assert.equal(bigBet.ok, false);
  if (!bigBet.ok) assert.equal(bigBet.reason, 'welcome_bonus_locked');

  // If admin disables deposit lock, ₹30 becomes usable and games unlock immediately
  assert.equal(getUsableBalance(user, false), 30);
  assert.equal(canAccessGames(user, false), true);
  assert.equal(checkSpendAllowed(user, 30, false).ok, true);
});

test('approving first deposit unlocks ₹30 welcome bonus and game access cleanly', () => {
  const user = {
    balance: 30,
    lockedWelcomeBonus: 30,
    hasDeposited: false,
  };

  assert.equal(canAccessGames(user, true), false);
  const unlocked = unlockWelcomeBonusOnDeposit(user);
  assert.equal(unlocked, true);
  user.balance += 300;

  assert.equal(user.hasDeposited, true);
  assert.equal(user.lockedWelcomeBonus, 0);
  assert.equal(canAccessGames(user, true), true);
  assert.equal(getUsableBalance(user, true), 330);
  assert.equal(checkSpendAllowed(user, 330, true).ok, true);
  assert.equal(checkSpendAllowed(user, 331, true).ok, false);
});

test('validateVipTiers validates and sorts VIP rewards and rejects invalid values', () => {
  const defaults = cloneDefaultVipTiers();
  defaults[0].levelUpReward = 150;
  defaults[0].monthlyReward = 75;
  defaults[0].rebateRate = 0.5;

  const valid = validateVipTiers(defaults);
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.tiers.length, 10);
    assert.equal(valid.tiers[0].levelUpReward, 150);
    assert.equal(valid.tiers[0].monthlyReward, 75);
    assert.equal(valid.tiers[0].rebateRate, 0.5);
  }

  // Reject negative bonus
  const badBonus = cloneDefaultVipTiers();
  badBonus[0].levelUpReward = -10;
  assert.equal(validateVipTiers(badBonus).ok, false);

  // Reject rate > 100%
  const badRate = cloneDefaultVipTiers();
  badRate[0].rebateRate = 120;
  assert.equal(validateVipTiers(badRate).ok, false);
});

test('computeVipLevelForExp and VIP reward builders reflect tier values accurately', () => {
  const tiers = cloneDefaultVipTiers();
  assert.equal(computeVipLevelForExp(0, tiers), 0);
  assert.equal(computeVipLevelForExp(3000, tiers), 1);
  assert.equal(computeVipLevelForExp(35000, tiers), 2);

  const benefits = buildVipBenefitsForLevel(tiers[0]);
  assert.equal(benefits.length, 4);
  assert.equal(benefits[0].balance, tiers[0].levelUpReward);
  assert.equal(benefits[1].balance, tiers[0].monthlyReward);
  assert.equal(benefits[3].rate, tiers[0].rebateRate);

  const unclaimed = buildVipUserRewardsForLevel(tiers[0], 1, []);
  assert.equal(unclaimed[0].status, 1);
  const claimed = buildVipUserRewardsForLevel(tiers[0], 1, ['1:1']);
  assert.equal(claimed[0].status, 2);
});
