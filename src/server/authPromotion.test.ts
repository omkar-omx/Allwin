import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRealDailyProfitRank,
  computeRealPromotionStats,
  DEFAULT_REFERRAL_CODE,
  hashPassword,
  isPasswordHashed,
  normalizeIndianMobile,
  resolveReferralCode,
  validatePasswordStrength,
  verifyPassword,
} from './authPromotion.ts';
import type { UserAccount, TransactionRecord } from './store.ts';
import type { BetRecord } from './gameEngine.ts';

function makeUser(overrides: Partial<UserAccount>): UserAccount {
  return {
    id: 20001,
    mobile: '9876500001',
    password: hashPassword('Secret123'),
    nickName: 'AllWin0001',
    owncode: 'OWN20001',
    invitecode: DEFAULT_REFERRAL_CODE,
    balance: 30,
    lockedWelcomeBonus: 30,
    hasDeposited: false,
    vipLevel: 0,
    vipExp: 0,
    claimedVipRewards: [],
    vipRecords: [],
    userPhoto: '1',
    status: 1,
    createdate: '2026-12-13 09:00:00',
    lastLogin: '2026-12-13 09:00:00',
    token: 'tok',
    ...overrides,
  };
}

describe('authPromotion password hashing and verification', () => {
  it('hashes passwords with scrypt and verifies exact match only', () => {
    const hashed = hashPassword('MyPass@2026');
    assert.equal(isPasswordHashed(hashed), true);
    assert.notEqual(hashed, 'MyPass@2026');
    assert.equal(verifyPassword('MyPass@2026', hashed), true);
    assert.equal(verifyPassword('WrongPass', hashed), false);
    assert.equal(verifyPassword('', hashed), false);
  });

  it('supports legacy plaintext verification safely and rejects mismatches', () => {
    assert.equal(isPasswordHashed('password123'), false);
    assert.equal(verifyPassword('password123', 'password123'), true);
    assert.equal(verifyPassword('password124', 'password123'), false);
    assert.equal(verifyPassword('any', ''), false);
  });
});

describe('Indian mobile & referral code helpers', () => {
  it('normalizes valid +91 Indian mobile numbers and rejects invalid ones', () => {
    assert.deepEqual(normalizeIndianMobile('+919876543210'), { ok: true, mobile: '9876543210' });
    assert.deepEqual(normalizeIndianMobile('91 81234-56789'), { ok: true, mobile: '8123456789' });
    assert.deepEqual(normalizeIndianMobile('07000112233'), { ok: true, mobile: '7000112233' });
    assert.equal(normalizeIndianMobile('12345').ok, false);
    assert.equal(normalizeIndianMobile('5123456789').ok, false);
  });

  it('validates password strength', () => {
    assert.equal(validatePasswordStrength('12345').ok, false);
    assert.deepEqual(validatePasswordStrength('abc123'), { ok: true, password: 'abc123' });
  });

  it('auto-applies app default referral code when blank', () => {
    assert.equal(resolveReferralCode(''), DEFAULT_REFERRAL_CODE);
    assert.equal(resolveReferralCode('   '), DEFAULT_REFERRAL_CODE);
    assert.equal(resolveReferralCode(undefined), DEFAULT_REFERRAL_CODE);
    assert.equal(resolveReferralCode(null), DEFAULT_REFERRAL_CODE);
    assert.equal(resolveReferralCode('  FRIEND99  '), 'FRIEND99');
  });
});

describe('computeRealPromotionStats', () => {
  it('returns all zeros for a newly registered user with no referrals', () => {
    const u = makeUser({ id: 30001, owncode: 'NEWCODE1' });
    const stats = computeRealPromotionStats(u, [u], [], new Map(), new Date('2026-12-13T12:00:00'));
    assert.equal(stats.children_Lv_1_Count, 0);
    assert.equal(stats.children_Lv_Count_X, 0);
    assert.equal(stats.children_Lv_1_RechargesSumAmount, 0);
    assert.equal(stats.children_Lv_RechargesSumAmount, 0);
    assert.equal(stats.children_Lv_RebateAmount, 0);
    assert.equal(stats.children_Lv_RebateAmount_Yesterday, 0);
  });

  it('computes real Lv1 and Lv2 team counts, approved deposits, and bet rebates only', () => {
    const root = makeUser({ id: 40001, owncode: 'ROOT01' });
    const lv1 = makeUser({
      id: 40002,
      mobile: '9876500002',
      owncode: 'LV1CODE',
      invitecode: 'ROOT01',
      createdate: '2026-12-12 15:00:00',
    });
    const lv2 = makeUser({
      id: 40003,
      mobile: '9876500003',
      owncode: 'LV2CODE',
      invitecode: 'LV1CODE',
      createdate: '2026-12-13 08:00:00',
    });

    const txs: TransactionRecord[] = [
      {
        id: 'DEP-1',
        type: 'deposit',
        userId: 40002,
        mobile: '9876500002',
        amount: 1000,
        channel: 'QR Pay',
        reference: 'UTR1',
        status: 'approved',
        createdAt: '2026-12-12 16:00:00',
        updatedAt: '2026-12-12 16:05:00',
      },
      {
        id: 'DEP-2',
        type: 'deposit',
        userId: 40002,
        mobile: '9876500002',
        amount: 500,
        channel: 'QR Pay',
        reference: 'UTR2',
        status: 'pending', // Must NOT be counted
        createdAt: '2026-12-13 09:00:00',
        updatedAt: '2026-12-13 09:00:00',
      },
      {
        id: 'DEP-3',
        type: 'deposit',
        userId: 40003,
        mobile: '9876500003',
        amount: 2000,
        channel: 'QR Pay',
        reference: 'UTR3',
        status: 'approved',
        createdAt: '2026-12-13 09:30:00',
        updatedAt: '2026-12-13 09:35:00',
      },
    ];

    const bets = new Map<number, BetRecord[]>([
      [
        40002,
        [
          {
            orderNumber: 'B1',
            userId: 40002,
            typeId: 1,
            issueNumber: '202612120001',
            amount: 1000,
            betCount: 1,
            totalAmount: 1000,
            realAmount: 980,
            fee: 20,
            selectType: 'Green',
            rawSelectType: '11',
            gameType: 1,
            addTime: '2026-12-12 17:00:00',
            state: 1,
            profitAmount: 1960,
          },
        ],
      ],
      [
        40003,
        [
          {
            orderNumber: 'B2',
            userId: 40003,
            typeId: 1,
            issueNumber: '202612130001',
            amount: 500,
            betCount: 1,
            totalAmount: 500,
            realAmount: 490,
            fee: 10,
            selectType: 'Big',
            rawSelectType: '13',
            gameType: 1,
            addTime: '2026-12-13 10:00:00',
            state: 0,
            profitAmount: 0,
          },
        ],
      ],
    ]);

    const stats = computeRealPromotionStats(
      root,
      [root, lv1, lv2],
      txs,
      bets,
      new Date('2026-12-13T12:00:00')
    );

    assert.equal(stats.children_Lv_1_Count, 1);
    assert.equal(stats.children_Lv_Count_X, 2);
    assert.equal(stats.children_Lv_1_Count_Add_Yesterday, 1);
    assert.equal(stats.children_Lv_Count_X_Add, 1);
    assert.equal(stats.children_Lv_1_RechargesSumCount, 1);
    assert.equal(stats.children_Lv_1_RechargesSumAmount, 1000);
    assert.equal(stats.children_Lv_RechargesSumCount, 2);
    assert.equal(stats.children_Lv_RechargesSumAmount, 3000);
    assert.equal(stats.children_Lv_1_FirstRechargesCount, 1);
    assert.equal(stats.children_Lv_FirstRechargesCount, 2);
    // Lv1 0.6% of 1000 = 6.00 (yesterday), Lv2 0.2% of 500 = 1.00 (today)
    assert.equal(stats.children_Lv_RebateAmount_Yesterday, 6);
    assert.equal(stats.children_Lv_RebateAmount, 7);
  });
});

describe('buildRealDailyProfitRank', () => {
  it('returns empty lists when there are no real winning bets (no fake winners)', () => {
    const users = new Map<number, UserAccount>([[1, makeUser({ id: 1 })]]);
    const res = buildRealDailyProfitRank(users, new Map());
    assert.deepEqual(res.dataList, []);
    assert.deepEqual(res.penarikanList, []);
  });

  it('ranks only real settled winning bets with masked nicknames', () => {
    const u1 = makeUser({ id: 1, nickName: 'RahulIndia' });
    const users = new Map<number, UserAccount>([[1, u1]]);
    const bets = new Map<number, BetRecord[]>([
      [
        1,
        [
          {
            orderNumber: 'W1',
            userId: 1,
            typeId: 1,
            issueNumber: '202612130010',
            amount: 100,
            betCount: 1,
            totalAmount: 100,
            realAmount: 98,
            fee: 2,
            selectType: 'Green',
            rawSelectType: '11',
            gameType: 1,
            addTime: '2026-12-13 11:00:00',
            state: 1,
            profitAmount: 196,
          },
        ],
      ],
    ]);
    const res = buildRealDailyProfitRank(users, bets);
    assert.equal(res.dataList.length, 1);
    assert.equal(res.dataList[0].nickName, 'Rah***ia');
    assert.equal(res.dataList[0].amount, 196);
    assert.equal(res.penarikanList[0].amount, 196);
  });
});
