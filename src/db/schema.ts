import { relations } from 'drizzle-orm';
import {
  bigint,
  boolean,
  doublePrecision,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export interface StoredVipClaimRecord {
  id: string;
  type: number;
  vipLevel: number;
  remark: string;
  awardAmount: number;
  experience: number;
  createTime: string;
}

export interface StoredSupportMessage {
  id: string;
  sender: 'user' | 'admin';
  senderName: string;
  text: string;
  editedAt?: string;
  seenByAdmin?: boolean;
  seenByAdminAt?: string;
  seenByUser?: boolean;
  seenByUserAt?: string;
  createdAt: string;
}

export interface StoredLiveChatMessage {
  id: string;
  sender: 'user' | 'admin' | 'system';
  senderName: string;
  text: string;
  imageId?: string;
  imageMime?: string;
  editedAt?: string;
  seenByAdmin?: boolean;
  seenByAdminAt?: string;
  seenByUser?: boolean;
  seenByUserAt?: string;
  createdAt: string;
}

export const users = pgTable('users', {
  id: integer('id').primaryKey(),
  uid: text('uid').unique(),
  email: text('email').notNull().default(''),
  mobile: text('mobile').notNull().unique(),
  password: text('password').notNull().default(''),
  nickName: text('nick_name').notNull(),
  owncode: text('owncode').notNull().default(''),
  invitecode: text('invitecode').notNull().default(''),
  balance: doublePrecision('balance').notNull().default(0),
  lockedWelcomeBonus: doublePrecision('locked_welcome_bonus').notNull().default(0),
  hasDeposited: boolean('has_deposited').notNull().default(false),
  vipLevel: integer('vip_level').notNull().default(0),
  vipExp: integer('vip_exp').notNull().default(0),
  claimedVipRewards: jsonb('claimed_vip_rewards').$type<string[]>().notNull().default([]),
  vipRecords: jsonb('vip_records').$type<StoredVipClaimRecord[]>().notNull().default([]),
  userPhoto: text('user_photo').notNull().default('1'),
  status: integer('status').notNull().default(1),
  withdrawLocked: boolean('withdraw_locked').notNull().default(false),
  withdrawLockReason: text('withdraw_lock_reason').notNull().default(''),
  liveChatAllowed: boolean('live_chat_allowed').notNull().default(false),
  createdate: text('createdate').notNull().default(''),
  lastLogin: text('last_login').notNull().default(''),
  token: text('token').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const bankCards = pgTable('bank_cards', {
  bid: integer('bid').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  withType: integer('with_type').notNull().default(1),
  bankId: integer('bank_id').notNull().default(16),
  bankName: text('bank_name').notNull(),
  beneficiaryName: text('beneficiary_name').notNull(),
  accountNo: text('account_no').notNull(),
  ifsCode: text('ifs_code').notNull().default(''),
  mobileNo: text('mobile_no').notNull().default(''),
  email: text('email').notNull().default(''),
  createdAt: text('created_at').notNull().default(''),
});

export const transactions = pgTable('transactions', {
  id: text('id').primaryKey(),
  type: text('type').notNull(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  mobile: text('mobile').notNull(),
  amount: doublePrecision('amount').notNull(),
  channel: text('channel').notNull(),
  reference: text('reference').notNull(),
  status: text('status').notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const lotteryBets = pgTable('lottery_bets', {
  orderNumber: text('order_number').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  typeId: integer('type_id').notNull(),
  issueNumber: text('issue_number').notNull(),
  amount: doublePrecision('amount').notNull(),
  fee: doublePrecision('fee').notNull().default(0),
  realAmount: doublePrecision('real_amount').notNull(),
  betCount: integer('bet_count').notNull().default(1),
  selectType: text('select_type').notNull(),
  state: integer('state').notNull().default(2),
  profitAmount: doublePrecision('profit_amount').notNull().default(0),
  number: text('number').notNull().default(''),
  colour: text('colour').notNull().default(''),
  premium: text('premium').notNull().default(''),
  addTime: text('add_time').notNull(),
  payload: jsonb('payload').$type<Record<string, unknown>>().notNull(),
});

export const giftCodes = pgTable('gift_codes', {
  code: text('code').primaryKey(),
  amount: doublePrecision('amount').notNull(),
  maxUses: integer('max_uses').notNull(),
  usedCount: integer('used_count').notNull().default(0),
  active: boolean('active').notNull().default(true),
  createdAt: text('created_at').notNull(),
});

export const redeemedGifts = pgTable('redeemed_gifts', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  code: text('code').notNull(),
  redeemedAt: timestamp('redeemed_at').defaultNow().notNull(),
});

export const supportTickets = pgTable('support_tickets', {
  id: text('id').primaryKey(),
  userId: integer('user_id'),
  mobile: text('mobile').notNull(),
  nickName: text('nick_name').notNull(),
  category: text('category').notNull(),
  subject: text('subject').notNull(),
  referenceId: text('reference_id').notNull().default(''),
  status: text('status').notNull().default('open'),
  unreadByAdmin: boolean('unread_by_admin').notNull().default(true),
  messages: jsonb('messages').$type<StoredSupportMessage[]>().notNull().default([]),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const vipRewardTiers = pgTable('vip_reward_tiers', {
  level: integer('level').primaryKey(),
  vipName: text('vip_name').notNull(),
  requiredExp: bigint('required_exp', { mode: 'number' }).notNull(),
  relegationExp: bigint('relegation_exp', { mode: 'number' }).notNull(),
  levelUpReward: doublePrecision('level_up_reward').notNull(),
  monthlyReward: doublePrecision('monthly_reward').notNull(),
  rebateRate: doublePrecision('rebate_rate').notNull(),
  safeRate: doublePrecision('safe_rate').notNull(),
});

export const siteSettingsTable = pgTable('site_settings', {
  id: integer('id').primaryKey(),
  siteName: text('site_name').notNull(),
  usdtRate: doublePrecision('usdt_rate').notNull(),
  minDeposit: doublePrecision('min_deposit').notNull(),
  maxDeposit: doublePrecision('max_deposit').notNull().default(50000),
  minWithdraw: doublePrecision('min_withdraw').notNull(),
  maxWithdraw: doublePrecision('max_withdraw').notNull().default(50000),
  aviatorMinBet: doublePrecision('aviator_min_bet').notNull().default(10),
  aviatorMaxBet: doublePrecision('aviator_max_bet').notNull().default(100000),
  lotteryMinBet: doublePrecision('lottery_min_bet').notNull().default(1),
  lotteryMaxBet: doublePrecision('lottery_max_bet').notNull().default(50000),
  wingoEnabled: boolean('wingo_enabled').notNull().default(true),
  k3Enabled: boolean('k3_enabled').notNull().default(true),
  d5Enabled: boolean('d5_enabled').notNull().default(true),
  trxEnabled: boolean('trx_enabled').notNull().default(true),
  maintenanceMode: boolean('maintenance_mode').notNull().default(false),
  telegramLink: text('telegram_link').notNull().default(''),
  upiId: text('upi_id').notNull().default(''),
  usdtAddress: text('usdt_address').notNull().default(''),
  depositQrLabel: text('deposit_qr_label').notNull().default(''),
  depositQrNote: text('deposit_qr_note').notNull().default(''),
  depositQrMime: text('deposit_qr_mime').notNull().default('image/png'),
  depositQrHasCustom: boolean('deposit_qr_has_custom').notNull().default(false),
  depositQrUpdatedAt: text('deposit_qr_updated_at').notNull().default(''),
  depositQrBase64: text('deposit_qr_base64').notNull().default(''),
  welcomeBonusAmount: doublePrecision('welcome_bonus_amount').notNull().default(30),
  welcomeBonusRequiresDeposit: boolean('welcome_bonus_requires_deposit').notNull().default(true),
  liveChatEnabled: boolean('live_chat_enabled').notNull().default(false),
  supportSeenEnabled: boolean('support_seen_enabled').notNull().default(true),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const wingoOverrides = pgTable('wingo_overrides', {
  overrideKey: text('override_key').primaryKey(),
  resultNumber: integer('result_number').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const aviatorState = pgTable('aviator_state', {
  id: integer('id').primaryKey(),
  roundId: integer('round_id').notNull().default(1000),
  version: bigint('version', { mode: 'number' }).notNull().default(1),
  history: jsonb('history').$type<unknown[]>().notNull().default([]),
  myBetHistory: jsonb('my_bet_history').$type<unknown[]>().notNull().default([]),
  liveState: jsonb('live_state').$type<Record<string, unknown> | null>(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const appSequences = pgTable('app_sequences', {
  id: integer('id').primaryKey(),
  nextUserId: integer('next_user_id').notNull().default(10004),
  nextTxSeq: integer('next_tx_seq').notNull().default(1005),
  nextBankId: integer('next_bank_id').notNull().default(2002),
  nextTicketSeq: integer('next_ticket_seq').notNull().default(1002),
  nextLiveChatSeq: integer('next_live_chat_seq').notNull().default(1001),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const liveChatSessions = pgTable('live_chat_sessions', {
  id: text('id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  mobile: text('mobile').notNull(),
  nickName: text('nick_name').notNull(),
  initiatedBy: text('initiated_by').notNull(),
  status: text('status').notNull().default('pending_admin'),
  executiveName: text('executive_name').notNull().default(''),
  subject: text('subject').notNull().default(''),
  expiresAtMs: bigint('expires_at_ms', { mode: 'number' }).notNull().default(0),
  acceptedAt: text('accepted_at').notNull().default(''),
  endedAt: text('ended_at').notNull().default(''),
  unreadByAdmin: boolean('unread_by_admin').notNull().default(false),
  unreadByUser: boolean('unread_by_user').notNull().default(false),
  messages: jsonb('messages').$type<StoredLiveChatMessage[]>().notNull().default([]),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const liveChatImages = pgTable('live_chat_images', {
  id: text('id').primaryKey(),
  sessionId: text('session_id')
    .notNull()
    .references(() => liveChatSessions.id, { onDelete: 'cascade' }),
  mime: text('mime').notNull(),
  dataBase64: text('data_base64').notNull(),
  createdAt: text('created_at').notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  bankCards: many(bankCards),
  transactions: many(transactions),
  lotteryBets: many(lotteryBets),
  redeemedGifts: many(redeemedGifts),
}));

export const bankCardsRelations = relations(bankCards, ({ one }) => ({
  user: one(users, {
    fields: [bankCards.userId],
    references: [users.id],
  }),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  user: one(users, {
    fields: [transactions.userId],
    references: [users.id],
  }),
}));

export const lotteryBetsRelations = relations(lotteryBets, ({ one }) => ({
  user: one(users, {
    fields: [lotteryBets.userId],
    references: [users.id],
  }),
}));

export const redeemedGiftsRelations = relations(redeemedGifts, ({ one }) => ({
  user: one(users, {
    fields: [redeemedGifts.userId],
    references: [users.id],
  }),
}));
