import crypto from 'crypto';
import fs from 'fs';
import {
  type BetRecord,
  calculateWinGoPayout,
  computeIssueWindow,
  createMockJwt,
  formatDateTime,
  generateWinGoResult,
  md5Hash,
} from './gameEngine.ts';
import {
  isLiveChatTypingActive,
  LIVE_CHAT_INVITE_TTL_MS,
  markMessagesSeen,
  sanitizeMessagesForCustomer,
  type TicketCategory,
  type TicketStatus,
  validateLiveChatImageDataUrl,
} from './depositSupport.ts';
import {
  cloneDefaultVipTiers,
  DEFAULT_WELCOME_BONUS,
  type VipRewardTier,
} from './bonusVip.ts';
import { DEFAULT_PLATFORM_LIMITS } from './platformConfig.ts';
import { isSqlConfigured } from '../db/index.ts';
import type { StoredLiveChatMessage } from '../db/schema.ts';
import {
  getSpecialLinkFromSql,
  listSpecialLinksFromSql,
  loadLiveChatImageFromSql,
  registerSqlStoreBridge,
  saveLiveChatImageToSql,
  saveLiveChatSessionToSql,
  scheduleSqlSync,
  type SqlSpecialPaymentLinkRecord,
  type StoreSnapshot,
  upsertLiveChatTypingInSql,
  upsertSpecialLinkToSql,
} from '../db/sqlSync.ts';

export interface VipClaimRecord {
  id: string;
  type: number; // 1 = Level-up, 2 = Monthly, 3 = Safe, 4 = Rebate
  vipLevel: number;
  remark: string;
  awardAmount: number;
  experience: number;
  createTime: string;
}

export interface UserAccount {
  id: number;
  mobile: string;
  password: string;
  nickName: string;
  owncode: string;
  invitecode: string;
  balance: number;
  lockedWelcomeBonus: number;
  hasDeposited: boolean;
  vipLevel: number;
  vipExp: number;
  claimedVipRewards: string[];
  vipRecords: VipClaimRecord[];
  userPhoto: string;
  status: 1 | 0; // 1 = active, 0 = banned
  withdrawLocked?: boolean;
  withdrawLockReason?: string;
  liveChatAllowed?: boolean;
  createdate: string;
  lastLogin: string;
  token: string;
}

export interface BankCardRecord {
  bid: number;
  userId: number;
  withType: 1 | 3; // 1 = bank/wallet card, 3 = USDT TRC20
  bankId: number;
  bankName: string;
  beneficiaryName: string;
  accountNo: string;
  ifsCode: string;
  mobileNo: string;
  email: string;
  createdAt: string;
}

export interface AdminAccount {
  id: number;
  username: string;
  displayName: string;
  passwordHash: string; // MD5 matching original nirvahaka_shonu table
  role: string;
  active: boolean;
}

export interface TransactionRecord {
  id: string;
  type: 'deposit' | 'withdrawal' | 'special_charge';
  userId: number;
  mobile: string;
  amount: number;
  channel: string;
  reference: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export type SpecialPaymentLinkRecord = SqlSpecialPaymentLinkRecord;

export interface GiftCodeRecord {
  code: string;
  amount: number;
  maxUses: number;
  usedCount: number;
  active: boolean;
  createdAt: string;
}

export interface DepositSessionRecord {
  sessionId: string;
  userId: number;
  amount: number;
  createdAtMs: number;
  expiresAtMs: number;
  used: boolean;
  txId?: string;
}

export interface SupportTicketMessage {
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

export interface SupportTicketRecord {
  id: string;
  userId: number | null;
  mobile: string;
  nickName: string;
  category: TicketCategory;
  subject: string;
  referenceId: string;
  status: TicketStatus;
  unreadByAdmin: boolean;
  messages: SupportTicketMessage[];
  createdAt: string;
  updatedAt: string;
}

export type LiveChatStatus =
  | 'pending_user'
  | 'pending_admin'
  | 'active'
  | 'rejected'
  | 'expired'
  | 'closed';

export type LiveChatMessage = StoredLiveChatMessage & { editedAt?: string };

export interface LiveChatSessionRecord {
  id: string;
  userId: number;
  mobile: string;
  nickName: string;
  initiatedBy: 'user' | 'admin';
  status: LiveChatStatus;
  executiveName: string;
  subject: string;
  expiresAtMs: number;
  acceptedAt: string;
  endedAt: string;
  unreadByAdmin: boolean;
  unreadByUser: boolean;
  messages: LiveChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface LiveChatTypingRecord {
  sessionId: string;
  userTypingAtMs: number;
  adminTypingAtMs: number;
  adminTypingName: string;
}

export interface LiveChatImageRecord {
  id: string;
  sessionId: string;
  mime: string;
  dataBase64: string;
  createdAt: string;
}

export interface SiteSettings {
  siteName: string;
  usdtRate: number;
  minDeposit: number;
  maxDeposit: number;
  minWithdraw: number;
  maxWithdraw: number;
  aviatorMinBet: number;
  aviatorMaxBet: number;
  lotteryMinBet: number;
  lotteryMaxBet: number;
  wingoEnabled: boolean;
  k3Enabled: boolean;
  d5Enabled: boolean;
  trxEnabled: boolean;
  maintenanceMode: boolean;
  telegramLink: string;
  upiId: string;
  usdtAddress: string;
  depositQrLabel: string;
  depositQrNote: string;
  depositQrMime: string;
  depositQrHasCustom: boolean;
  depositQrUpdatedAt: string;
  welcomeBonusAmount: number;
  welcomeBonusRequiresDeposit: boolean;
  liveChatEnabled: boolean;
  supportSeenEnabled: boolean;
}

export function nowStr(): string {
  return formatDateTime(new Date());
}

const PERSIST_PATH = '/tmp/allwin_db.json';
const DEPOSIT_QR_BIN_PATH = '/tmp/allwin_deposit_qr.bin';
const LIVE_CHAT_IMGS_PATH = '/tmp/allwin_lc_imgs.json';

let nextUserId = 10004;
let nextTxSeq = 1005;
let nextBankId = 2002;
let nextTicketSeq = 1002;
let nextLiveChatSeq = 1001;

export const usersByMobile = new Map<string, UserAccount>();
export const usersById = new Map<number, UserAccount>();
export const betsByUser = new Map<number, BetRecord[]>();
export const bankCardsByUser = new Map<number, BankCardRecord[]>();
export const redeemedGiftsByUser = new Map<number, string[]>();
export const wingoOverrides = new Map<string, number>();
export const depositSessions = new Map<string, DepositSessionRecord>();
export const liveChatSessions: LiveChatSessionRecord[] = [];
export const liveChatTypingBySession = new Map<string, LiveChatTypingRecord>();
const liveChatImagesCache = new Map<string, LiveChatImageRecord>();

export const supportTickets: SupportTicketRecord[] = [
  {
    id: 'TKT-1001',
    userId: 10002,
    mobile: '9820112233',
    nickName: 'AaravVIP',
    category: 'deposit',
    subject: 'QR Deposit confirmation check',
    referenceId: 'UTR435198812045',
    status: 'open',
    unreadByAdmin: true,
    messages: [
      {
        id: 'MSG-1',
        sender: 'user',
        senderName: 'AaravVIP',
        text: 'Hello team, I scanned the deposit QR and paid ₹2,500. Please verify my UTR 435198812045.',
        createdAt: nowStr(),
      },
    ],
    createdAt: nowStr(),
    updatedAt: nowStr(),
  },
];

export interface AviatorPersistedState {
  roundId?: number;
  version?: number;
  history: unknown[];
  myBetHistory: unknown[];
  liveState?: Record<string, unknown> | null;
}

export let persistedAviatorState: AviatorPersistedState | null = null;
let aviatorStateProvider: (() => AviatorPersistedState) | null = null;
let aviatorStateHydrator: ((state: AviatorPersistedState) => void) | null = null;
export function registerAviatorStateProvider(provider: () => AviatorPersistedState) {
  aviatorStateProvider = provider;
}
export function registerAviatorStateHydrator(hydrator: (state: AviatorPersistedState) => void) {
  aviatorStateHydrator = hydrator;
}

export const admins: AdminAccount[] = [
  {
    id: 38,
    username: '8591673723',
    displayName: 'All Win Super Admin',
    passwordHash: 'e10adc3949ba59abbe56e057f20f883e', // 123456
    role: 'Super Admin',
    active: true,
  },
  {
    id: 1,
    username: 'admin',
    displayName: 'All Win Admin',
    passwordHash: md5Hash('123456'),
    role: 'Admin',
    active: true,
  },
];

export const transactions: TransactionRecord[] = [
  {
    id: 'DEP-1001',
    type: 'deposit',
    userId: 10001,
    mobile: '9876543210',
    amount: 1000,
    channel: 'UPI Pay',
    reference: 'UTR435190827411',
    status: 'approved',
    createdAt: '2026-12-12 09:15:00',
    updatedAt: '2026-12-12 09:17:00',
  },
  {
    id: 'DEP-1002',
    type: 'deposit',
    userId: 10002,
    mobile: '9820112233',
    amount: 2500,
    channel: 'PhonePe / Paytm',
    reference: 'UTR435198812045',
    status: 'pending',
    createdAt: nowStr(),
    updatedAt: nowStr(),
  },
  {
    id: 'WDR-1003',
    type: 'withdrawal',
    userId: 10003,
    mobile: '9711445566',
    amount: 1500,
    channel: 'STATE BANK OF INDIA',
    reference: 'SBIN0001234 · 30482910482',
    status: 'pending',
    createdAt: nowStr(),
    updatedAt: nowStr(),
  },
  {
    id: 'WDR-1004',
    type: 'withdrawal',
    userId: 10001,
    mobile: '9876543210',
    amount: 500,
    channel: 'USDT',
    reference: 'TAllWinDemoAddr7k2mQ',
    status: 'approved',
    createdAt: '2026-12-12 11:20:00',
    updatedAt: '2026-12-12 11:24:00',
  },
];

export const giftCodes: GiftCodeRecord[] = [
  {
    code: 'ALLWINWELCOME',
    amount: 100,
    maxUses: 100,
    usedCount: 0,
    active: true,
    createdAt: '2026-12-12 08:00:00',
  },
  {
    code: 'ALLWIN500',
    amount: 500,
    maxUses: 25,
    usedCount: 0,
    active: true,
    createdAt: '2026-12-12 10:30:00',
  },
];

export const siteSettings: SiteSettings = {
  siteName: 'All Win',
  usdtRate: 86,
  ...DEFAULT_PLATFORM_LIMITS,
  maintenanceMode: false,
  telegramLink: 'https://t.me/allwinofficial',
  upiId: '',
  usdtAddress: 'TAllWinOfficialTRC20Wallet88xK',
  depositQrLabel: 'All Win Official Payment QR',
  depositQrNote: 'Scan QR using GPay, PhonePe, Paytm or any UPI app, then enter your 12-digit UTR within 5 minutes.',
  depositQrMime: 'image/png',
  depositQrHasCustom: false,
  depositQrUpdatedAt: '',
  welcomeBonusAmount: DEFAULT_WELCOME_BONUS,
  welcomeBonusRequiresDeposit: true,
  liveChatEnabled: false,
  supportSeenEnabled: true,
};

export const vipRewardTiers: VipRewardTier[] = cloneDefaultVipTiers();

let cachedDepositQrBase64 = '';

export function getCachedDepositQrBase64(): string {
  return cachedDepositQrBase64;
}

export function setCachedDepositQrBase64(base64: string) {
  cachedDepositQrBase64 = base64;
}

export function saveDepositQrBinary(
  buffer: Buffer,
  mime: 'image/png' | 'image/jpeg' | 'image/webp',
  label?: string,
  note?: string
) {
  cachedDepositQrBase64 = buffer.toString('base64');
  try {
    fs.writeFileSync(DEPOSIT_QR_BIN_PATH, buffer);
  } catch {
    // Non-fatal; Cloud SQL stores the canonical base64 binary
  }
  siteSettings.depositQrMime = mime;
  siteSettings.depositQrHasCustom = true;
  siteSettings.depositQrUpdatedAt = String(Date.now());
  if (typeof label === 'string' && label.trim()) {
    siteSettings.depositQrLabel = label.trim().slice(0, 80);
  }
  if (typeof note === 'string') {
    siteSettings.depositQrNote = note.trim().slice(0, 240);
  }
  persistStoreToDisk();
}

export function clearDepositQrBinary() {
  cachedDepositQrBase64 = '';
  try {
    if (fs.existsSync(DEPOSIT_QR_BIN_PATH)) fs.unlinkSync(DEPOSIT_QR_BIN_PATH);
  } catch {
    // ignore
  }
  siteSettings.depositQrHasCustom = false;
  siteSettings.depositQrUpdatedAt = String(Date.now());
  persistStoreToDisk();
}

export function readDepositQrBinary(): { buffer: Buffer; mime: string } | null {
  if (!siteSettings.depositQrHasCustom) return null;
  if (cachedDepositQrBase64) {
    try {
      const buf = Buffer.from(cachedDepositQrBase64, 'base64');
      if (buf.length >= 32) {
        return { buffer: buf, mime: siteSettings.depositQrMime || 'image/png' };
      }
    } catch {
      // fall through to disk fallback
    }
  }
  try {
    if (!fs.existsSync(DEPOSIT_QR_BIN_PATH)) return null;
    const buffer = fs.readFileSync(DEPOSIT_QR_BIN_PATH);
    if (!buffer || buffer.length < 32) return null;
    cachedDepositQrBase64 = buffer.toString('base64');
    return { buffer, mime: siteSettings.depositQrMime || 'image/png' };
  } catch {
    return null;
  }
}

function seedUser(
  id: number,
  mobile: string,
  password: string,
  nickName: string,
  balance: number,
  vipLevel: number,
  vipExp: number
): UserAccount {
  const user: UserAccount = {
    id,
    mobile,
    password,
    nickName,
    owncode: `86783${id}3`,
    invitecode: id === 10001 ? '000000' : '86783100013',
    balance,
    lockedWelcomeBonus: 0,
    hasDeposited: true,
    vipLevel,
    vipExp,
    claimedVipRewards: [],
    vipRecords: [],
    userPhoto: String((id % 5) + 1),
    status: 1,
    withdrawLocked: false,
    withdrawLockReason: '',
    liveChatAllowed: false,
    createdate: id === 10001 ? '2025-01-15 10:00:00' : nowStr(),
    lastLogin: nowStr(),
    token: '',
  };
  user.token = createMockJwt({
    id: user.id,
    mobile: user.mobile,
    status: user.status,
    codechorkamukala: user.nickName,
  });
  usersByMobile.set(user.mobile, user);
  usersById.set(user.id, user);
  return user;
}

export const demoUser = seedUser(10001, '9876543210', 'password123', 'AllWinPlayer', 1000.0, 1, 1200);
seedUser(10002, '9820112233', 'password123', 'AaravVIP', 4250.5, 2, 18500);
seedUser(10003, '9711445566', 'password123', 'RohanWin', 2890.0, 1, 5400);

// Seed a default Indian bank card for demoUser so Withdraw works immediately and users can also add more
bankCardsByUser.set(10001, [
  {
    bid: 2001,
    userId: 10001,
    withType: 1,
    bankId: 16,
    bankName: 'STATE BANK OF INDIA',
    beneficiaryName: 'AllWinPlayer',
    accountNo: '30482910482',
    ifsCode: 'SBIN0001234',
    mobileNo: '9876543210',
    email: 'demo@allwin.app',
    createdAt: '2026-12-12 09:00:00',
  },
]);

function buildStoreSnapshot(): StoreSnapshot {
  return {
    nextUserId,
    nextTxSeq,
    nextBankId,
    nextTicketSeq,
    nextLiveChatSeq,
    users: Array.from(usersById.values()),
    bets: Array.from(betsByUser.entries()),
    bankCards: Array.from(bankCardsByUser.entries()),
    redeemedGifts: Array.from(redeemedGiftsByUser.entries()),
    wingoOverrides: Array.from(wingoOverrides.entries()),
    transactions: [...transactions],
    giftCodes: [...giftCodes],
    supportTickets: [...supportTickets],
    liveChatSessions: [...liveChatSessions],
    siteSettings: { ...siteSettings },
    depositQrBase64: cachedDepositQrBase64,
    vipRewardTiers: [...vipRewardTiers],
    aviatorState: aviatorStateProvider ? aviatorStateProvider() : persistedAviatorState,
  };
}

function applyStoreSnapshot(parsed: Partial<StoreSnapshot>) {
  if (typeof parsed.nextUserId === 'number') nextUserId = Math.max(nextUserId, parsed.nextUserId);
  if (typeof parsed.nextTxSeq === 'number') nextTxSeq = Math.max(nextTxSeq, parsed.nextTxSeq);
  if (typeof parsed.nextBankId === 'number') nextBankId = Math.max(nextBankId, parsed.nextBankId);
  if (typeof parsed.nextTicketSeq === 'number') nextTicketSeq = Math.max(nextTicketSeq, parsed.nextTicketSeq);
  if (typeof parsed.nextLiveChatSeq === 'number') nextLiveChatSeq = Math.max(nextLiveChatSeq, parsed.nextLiveChatSeq);

  if (Array.isArray(parsed.users) && parsed.users.length > 0) {
    usersById.clear();
    usersByMobile.clear();
    for (const u of parsed.users) {
      if (u && typeof u.id === 'number' && typeof u.mobile === 'string') {
        u.lockedWelcomeBonus = typeof u.lockedWelcomeBonus === 'number' ? u.lockedWelcomeBonus : 0;
        u.hasDeposited = typeof u.hasDeposited === 'boolean' ? u.hasDeposited : true;
        u.claimedVipRewards = Array.isArray(u.claimedVipRewards) ? u.claimedVipRewards : [];
        u.vipRecords = Array.isArray(u.vipRecords) ? u.vipRecords : [];
        u.withdrawLocked = Boolean(u.withdrawLocked);
        u.withdrawLockReason = typeof u.withdrawLockReason === 'string' ? u.withdrawLockReason : '';
        u.liveChatAllowed = Boolean(u.liveChatAllowed);
        if (u.id === demoUser.id) {
          Object.assign(demoUser, u);
          usersById.set(demoUser.id, demoUser);
          usersByMobile.set(demoUser.mobile, demoUser);
        } else {
          usersById.set(u.id, u);
          usersByMobile.set(u.mobile, u);
        }
      }
    }
  }
  if (Array.isArray(parsed.bets)) {
    betsByUser.clear();
    for (const [uid, list] of parsed.bets) {
      if (typeof uid === 'number' && Array.isArray(list)) betsByUser.set(uid, list);
    }
  }
  if (Array.isArray(parsed.bankCards)) {
    bankCardsByUser.clear();
    for (const [uid, list] of parsed.bankCards) {
      if (typeof uid === 'number' && Array.isArray(list)) bankCardsByUser.set(uid, list);
    }
  }
  if (Array.isArray(parsed.redeemedGifts)) {
    redeemedGiftsByUser.clear();
    for (const [uid, list] of parsed.redeemedGifts) {
      if (typeof uid === 'number' && Array.isArray(list)) redeemedGiftsByUser.set(uid, list);
    }
  }
  if (Array.isArray(parsed.wingoOverrides)) {
    wingoOverrides.clear();
    for (const [k, v] of parsed.wingoOverrides) {
      if (typeof k === 'string' && typeof v === 'number') wingoOverrides.set(k, v);
    }
  }
  if (Array.isArray(parsed.transactions)) {
    transactions.splice(0, transactions.length, ...parsed.transactions);
  }
  if (Array.isArray(parsed.giftCodes)) {
    giftCodes.splice(0, giftCodes.length, ...parsed.giftCodes);
  }
  if (Array.isArray(parsed.supportTickets)) {
    supportTickets.splice(0, supportTickets.length, ...parsed.supportTickets);
  }
  if (Array.isArray(parsed.liveChatSessions)) {
    liveChatSessions.splice(0, liveChatSessions.length, ...parsed.liveChatSessions);
  }
  if (parsed.siteSettings && typeof parsed.siteSettings === 'object') {
    Object.assign(siteSettings, parsed.siteSettings);
    if (typeof siteSettings.welcomeBonusAmount !== 'number' || !Number.isFinite(siteSettings.welcomeBonusAmount)) {
      siteSettings.welcomeBonusAmount = DEFAULT_WELCOME_BONUS;
    }
    if (typeof siteSettings.welcomeBonusRequiresDeposit !== 'boolean') {
      siteSettings.welcomeBonusRequiresDeposit = true;
    }
    if (typeof siteSettings.liveChatEnabled !== 'boolean') {
      siteSettings.liveChatEnabled = false;
    }
    if (typeof siteSettings.supportSeenEnabled !== 'boolean') {
      siteSettings.supportSeenEnabled = true;
    }
    if (!Number.isFinite(Number(siteSettings.maxDeposit)) || siteSettings.maxDeposit < siteSettings.minDeposit) {
      siteSettings.maxDeposit = Math.max(siteSettings.minDeposit, DEFAULT_PLATFORM_LIMITS.maxDeposit);
    }
    if (!Number.isFinite(Number(siteSettings.maxWithdraw)) || siteSettings.maxWithdraw < siteSettings.minWithdraw) {
      siteSettings.maxWithdraw = Math.max(siteSettings.minWithdraw, DEFAULT_PLATFORM_LIMITS.maxWithdraw);
    }
    if (!Number.isFinite(Number(siteSettings.aviatorMinBet)) || siteSettings.aviatorMinBet < 1) {
      siteSettings.aviatorMinBet = DEFAULT_PLATFORM_LIMITS.aviatorMinBet;
    }
    if (!Number.isFinite(Number(siteSettings.aviatorMaxBet)) || siteSettings.aviatorMaxBet < siteSettings.aviatorMinBet) {
      siteSettings.aviatorMaxBet = Math.max(siteSettings.aviatorMinBet, DEFAULT_PLATFORM_LIMITS.aviatorMaxBet);
    }
    if (!Number.isFinite(Number(siteSettings.lotteryMinBet)) || siteSettings.lotteryMinBet < 1) {
      siteSettings.lotteryMinBet = DEFAULT_PLATFORM_LIMITS.lotteryMinBet;
    }
    if (!Number.isFinite(Number(siteSettings.lotteryMaxBet)) || siteSettings.lotteryMaxBet < siteSettings.lotteryMinBet) {
      siteSettings.lotteryMaxBet = Math.max(siteSettings.lotteryMinBet, DEFAULT_PLATFORM_LIMITS.lotteryMaxBet);
    }
    siteSettings.wingoEnabled = siteSettings.wingoEnabled !== false;
    siteSettings.k3Enabled = siteSettings.k3Enabled !== false;
    siteSettings.d5Enabled = siteSettings.d5Enabled !== false;
    siteSettings.trxEnabled = siteSettings.trxEnabled !== false;
  }
  if (typeof parsed.depositQrBase64 === 'string') {
    if (parsed.depositQrBase64.length > 0 || parsed.siteSettings?.depositQrHasCustom === false) {
      cachedDepositQrBase64 = parsed.depositQrBase64;
    }
  } else if (parsed.siteSettings?.depositQrHasCustom === false) {
    cachedDepositQrBase64 = '';
  }
  if (Array.isArray(parsed.vipRewardTiers) && parsed.vipRewardTiers.length > 0) {
    vipRewardTiers.splice(0, vipRewardTiers.length, ...parsed.vipRewardTiers);
  }
  if (parsed.aviatorState && typeof parsed.aviatorState === 'object') {
    persistedAviatorState = parsed.aviatorState as AviatorPersistedState;
    if (aviatorStateHydrator) {
      aviatorStateHydrator(persistedAviatorState);
    }
  }
}

export function persistStoreToDisk() {
  if (isSqlConfigured()) {
    scheduleSqlSync();
    return;
  }
  try {
    fs.writeFileSync(PERSIST_PATH, JSON.stringify(buildStoreSnapshot()), 'utf8');
  } catch {
    // Non-fatal in read-only or ephemeral environments
  }
}

export function loadStoreFromDisk() {
  if (isSqlConfigured()) {
    // Cloud SQL hydrates lazily on the first incoming request via ensureSqlHydrated()
    return;
  }
  try {
    if (!fs.existsSync(PERSIST_PATH)) return;
    const raw = fs.readFileSync(PERSIST_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    applyStoreSnapshot(parsed);
  } catch {
    // Fallback cleanly to default seed data
  }
}

registerSqlStoreBridge({
  getSnapshot: buildStoreSnapshot,
  applyHydratedSnapshot: applyStoreSnapshot,
});

loadStoreFromDisk();

export function allocateUserId(): number {
  const id = nextUserId++;
  persistStoreToDisk();
  return id;
}

export function allocateTxId(prefix: 'DEP' | 'WDR' | 'SPL'): string {
  const id = `${prefix}-${nextTxSeq++}`;
  persistStoreToDisk();
  return id;
}

const SPECIAL_LINKS_PATH = '/tmp/allwin_special_links.json';
export const specialPaymentLinks: SpecialPaymentLinkRecord[] = [];

function loadSpecialLinksFromDisk(): SpecialPaymentLinkRecord[] {
  try {
    if (!fs.existsSync(SPECIAL_LINKS_PATH)) return [];
    const parsed = JSON.parse(fs.readFileSync(SPECIAL_LINKS_PATH, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSpecialLinksToDisk(list: SpecialPaymentLinkRecord[]): void {
  try {
    fs.writeFileSync(SPECIAL_LINKS_PATH, JSON.stringify(list), 'utf8');
  } catch {
    // ignore read-only disk environments
  }
}

export async function listAllSpecialPaymentLinks(): Promise<SpecialPaymentLinkRecord[]> {
  if (isSqlConfigured()) {
    const sqlList = await listSpecialLinksFromSql();
    if (sqlList) {
      specialPaymentLinks.splice(0, specialPaymentLinks.length, ...sqlList);
      return [...specialPaymentLinks];
    }
  }
  if (specialPaymentLinks.length === 0) {
    const disk = loadSpecialLinksFromDisk();
    if (disk.length > 0) {
      specialPaymentLinks.splice(0, specialPaymentLinks.length, ...disk);
    }
  }
  return sortByNewestTimestamp(specialPaymentLinks);
}

export async function findSpecialPaymentLinkById(id: string): Promise<SpecialPaymentLinkRecord | null> {
  const cleanId = String(id || '').trim().toUpperCase();
  if (!cleanId) return null;
  if (isSqlConfigured()) {
    const sqlItem = await getSpecialLinkFromSql(cleanId);
    if (sqlItem) {
      const idx = specialPaymentLinks.findIndex((x) => x.id === cleanId);
      if (idx >= 0) specialPaymentLinks[idx] = sqlItem;
      else specialPaymentLinks.unshift(sqlItem);
      return sqlItem;
    }
  }
  if (specialPaymentLinks.length === 0) {
    const disk = loadSpecialLinksFromDisk();
    if (disk.length > 0) {
      specialPaymentLinks.splice(0, specialPaymentLinks.length, ...disk);
    }
  }
  return specialPaymentLinks.find((x) => x.id.toUpperCase() === cleanId) || null;
}

export function allocateSpecialLinkId(): string {
  const code = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `PAY-${Date.now().toString(36).toUpperCase().slice(-4)}${code}`;
}

export async function saveSpecialPaymentLinkRecord(rec: SpecialPaymentLinkRecord): Promise<SpecialPaymentLinkRecord> {
  const idx = specialPaymentLinks.findIndex((x) => x.id === rec.id);
  if (idx >= 0) specialPaymentLinks[idx] = rec;
  else specialPaymentLinks.unshift(rec);
  writeSpecialLinksToDisk(specialPaymentLinks);
  if (isSqlConfigured()) {
    await upsertSpecialLinkToSql(rec);
  }
  return rec;
}

export function bumpTxSeq(minNextSeq: number): void {
  if (Number.isInteger(minNextSeq) && minNextSeq > nextTxSeq) {
    nextTxSeq = minNextSeq;
  }
}

export function allocateBankId(): number {
  const id = nextBankId++;
  persistStoreToDisk();
  return id;
}

export function allocateTicketId(): string {
  const id = `TKT-${nextTicketSeq++}`;
  persistStoreToDisk();
  return id;
}

export function allocateLiveChatId(): string {
  const id = `LC-${nextLiveChatSeq++}`;
  persistStoreToDisk();
  return id;
}

export function isUserLiveChatAllowed(user?: UserAccount | null): boolean {
  return Boolean(siteSettings.liveChatEnabled || user?.liveChatAllowed);
}

function getLiveChatHmacSecret(): Buffer {
  return crypto
    .createHash('sha256')
    .update(process.env['DATABASE_URL'] || process.env['JWT_SECRET'] || 'allwin-live-chat-secret-v1')
    .digest();
}

export function signLiveChatImageToken(imageId: string, sessionId: string): string {
  return crypto
    .createHmac('sha256', getLiveChatHmacSecret())
    .update(`${imageId}:${sessionId}`)
    .digest('hex')
    .slice(0, 32);
}

export function buildSignedLiveChatImageUrl(imageId: string, sessionId: string): string {
  const sig = signLiveChatImageToken(imageId, sessionId);
  return `/api/live-chat/image/${encodeURIComponent(imageId)}?s=${encodeURIComponent(sessionId)}&sig=${sig}`;
}

export function verifyLiveChatImageToken(imageId: string, sessionId: string, sig: string): boolean {
  if (!imageId || !sessionId || !sig || sig.length !== 32) return false;
  const expected = signLiveChatImageToken(imageId, sessionId);
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function setLiveChatTypingMemory(
  sessionId: string,
  role: 'user' | 'admin',
  typing: boolean,
  adminName?: string,
  nowMs = Date.now()
): LiveChatTypingRecord {
  const prev = liveChatTypingBySession.get(sessionId) || {
    sessionId,
    userTypingAtMs: 0,
    adminTypingAtMs: 0,
    adminTypingName: '',
  };
  if (role === 'user') {
    prev.userTypingAtMs = typing ? nowMs : 0;
  } else {
    prev.adminTypingAtMs = typing ? nowMs : 0;
    if (adminName) prev.adminTypingName = adminName;
  }
  liveChatTypingBySession.set(sessionId, prev);
  return prev;
}

export function serializeLiveChatSession(
  session: LiveChatSessionRecord,
  opts?: {
    audience?: 'admin' | 'customer';
    supportSeenEnabled?: boolean;
    typingRecord?: LiveChatTypingRecord | null;
    nowMs?: number;
  }
) {
  const user = usersById.get(session.userId);
  const nowMs = opts?.nowMs ?? Date.now();
  const remainingSeconds =
    session.status === 'pending_user' && session.expiresAtMs > nowMs
      ? Math.ceil((session.expiresAtMs - nowMs) / 1000)
      : 0;
  const typingRec = opts?.typingRecord ?? liveChatTypingBySession.get(session.id) ?? null;
  const isActive = session.status === 'active';
  const showSeen = opts?.supportSeenEnabled ?? Boolean(siteSettings.supportSeenEnabled);
  const withImages = (session.messages || []).map((m) => ({
    ...m,
    imageUrl: m.imageId ? buildSignedLiveChatImageUrl(m.imageId, session.id) : undefined,
  }));
  const messages =
    opts?.audience === 'customer'
      ? sanitizeMessagesForCustomer(withImages, showSeen)
      : withImages;

  return {
    ...session,
    remainingSeconds,
    userWithdrawLocked: Boolean(user?.withdrawLocked),
    userWithdrawLockReason: user?.withdrawLockReason || '',
    userLiveChatAllowed: isUserLiveChatAllowed(user),
    userTyping: isActive && isLiveChatTypingActive(typingRec?.userTypingAtMs, nowMs),
    adminTyping: isActive && isLiveChatTypingActive(typingRec?.adminTypingAtMs, nowMs),
    adminTypingName: typingRec?.adminTypingName || session.executiveName || 'Customer Executive',
    supportSeenEnabled: showSeen,
    messages,
  };
}

export function expireStaleLiveChatSessions(nowMs = Date.now()): boolean {
  let changed = false;
  for (const s of liveChatSessions) {
    if (s.status === 'pending_user' && s.expiresAtMs > 0 && nowMs >= s.expiresAtMs) {
      const now = nowStr();
      s.status = 'expired';
      s.endedAt = now;
      s.updatedAt = now;
      s.unreadByUser = false;
      s.messages.push({
        id: `LCM-${nowMs}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'system',
        senderName: 'All Win Support',
        text: 'Live chat invitation expired after 5 minutes without acceptance.',
        createdAt: now,
      });
      changed = true;
      if (isSqlConfigured()) {
        saveLiveChatSessionToSql(s).catch(() => {});
      }
    }
  }
  if (changed) {
    persistStoreToDisk();
  }
  return changed;
}

export async function persistLiveChatSessionNow(session: LiveChatSessionRecord): Promise<void> {
  if (isSqlConfigured()) {
    await saveLiveChatSessionToSql(session);
  }
  persistStoreToDisk();
}

function loadLiveChatImgsDiskMap(): Record<string, LiveChatImageRecord> {
  try {
    if (!fs.existsSync(LIVE_CHAT_IMGS_PATH)) return {};
    return JSON.parse(fs.readFileSync(LIVE_CHAT_IMGS_PATH, 'utf8')) || {};
  } catch {
    return {};
  }
}

export async function saveLiveChatImage(
  sessionId: string,
  mime: 'image/png' | 'image/jpeg' | 'image/webp',
  buffer: Buffer
): Promise<LiveChatImageRecord> {
  const id = `LCI-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
  const rec: LiveChatImageRecord = {
    id,
    sessionId,
    mime,
    dataBase64: buffer.toString('base64'),
    createdAt: nowStr(),
  };
  liveChatImagesCache.set(id, rec);
  if (isSqlConfigured()) {
    await saveLiveChatImageToSql(rec);
  } else {
    try {
      const disk = loadLiveChatImgsDiskMap();
      disk[id] = rec;
      fs.writeFileSync(LIVE_CHAT_IMGS_PATH, JSON.stringify(disk), 'utf8');
    } catch {
      // ignore ephemeral disk errors
    }
  }
  return rec;
}

export async function readLiveChatImage(
  imageId: string,
  sessionId: string
): Promise<{ mime: string; buffer: Buffer } | null> {
  let rec = liveChatImagesCache.get(imageId) || null;
  if (!rec && isSqlConfigured()) {
    rec = await loadLiveChatImageFromSql(imageId);
    if (rec) liveChatImagesCache.set(imageId, rec);
  }
  if (!rec && !isSqlConfigured()) {
    const disk = loadLiveChatImgsDiskMap();
    rec = disk[imageId] || null;
    if (rec) liveChatImagesCache.set(imageId, rec);
  }
  if (!rec || rec.sessionId !== sessionId || !rec.dataBase64) return null;
  return {
    mime: rec.mime || 'image/png',
    buffer: Buffer.from(rec.dataBase64, 'base64'),
  };
}

export async function appendLiveChatMessage(
  session: LiveChatSessionRecord,
  opts: {
    sender: 'user' | 'admin';
    senderName: string;
    text?: unknown;
    imageDataUrl?: unknown;
  }
): Promise<{ ok: true; session: ReturnType<typeof serializeLiveChatSession> } | { ok: false; status: number; error: string }> {
  if (session.status !== 'active') {
    return {
      ok: false,
      status: 400,
      error:
        session.status === 'pending_admin'
          ? 'Waiting for a customer executive to accept this live chat request.'
          : session.status === 'pending_user'
            ? 'Waiting for the user to accept the live chat invitation.'
            : 'This live chat session is closed or expired.',
    };
  }

  const text = String(opts.text ?? '').trim().slice(0, 2000);
  const rawImg = typeof opts.imageDataUrl === 'string' ? opts.imageDataUrl.trim() : '';
  if (!text && !rawImg) {
    return { ok: false, status: 400, error: 'Please enter a message or attach a screenshot/photo.' };
  }

  let imageId: string | undefined;
  let imageMime: string | undefined;
  if (rawImg) {
    const validated = validateLiveChatImageDataUrl(rawImg);
    if (!validated.ok) {
      return { ok: false, status: 400, error: validated.error };
    }
    const saved = await saveLiveChatImage(session.id, validated.mime, validated.buffer);
    imageId = saved.id;
    imageMime = saved.mime;
  }

  const now = nowStr();
  markMessagesSeen(session.messages, opts.sender, now);
  session.messages.push({
    id: `LCM-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    sender: opts.sender,
    senderName: opts.senderName,
    text,
    ...(imageId ? { imageId, imageMime } : {}),
    seenByAdmin: opts.sender === 'admin',
    ...(opts.sender === 'admin' ? { seenByAdminAt: now } : {}),
    seenByUser: opts.sender === 'user',
    ...(opts.sender === 'user' ? { seenByUserAt: now } : {}),
    createdAt: now,
  });
  setLiveChatTypingMemory(session.id, opts.sender, false);
  session.updatedAt = now;
  if (opts.sender === 'user') {
    session.unreadByAdmin = true;
    session.unreadByUser = false;
  } else {
    session.unreadByUser = true;
    session.unreadByAdmin = false;
  }
  await persistLiveChatSessionNow(session);
  await upsertLiveChatTypingInSql(session.id, opts.sender, false);
  return { ok: true, session: serializeLiveChatSession(session) };
}

export function createAdminLiveChatInviteWindow(nowMs = Date.now()): number {
  return nowMs + LIVE_CHAT_INVITE_TTL_MS;
}

export function maskAccount(input: string): string {
  if (!input || input.length < 8) return input || '';
  return `${input.slice(0, 4)}****${input.slice(-4)}`;
}

export function settleUserBets(user: UserAccount) {
  const list = betsByUser.get(user.id);
  if (!list || list.length === 0) return;
  const now = new Date();
  let changed = false;
  for (const bet of list) {
    if (bet.state !== 2) continue;
    const currentWin = computeIssueWindow(bet.typeId, now);
    if (bet.issueNumber !== currentWin.issueNumber) {
      const res = generateWinGoResult(bet.typeId, bet.issueNumber, wingoOverrides);
      const { won, payout } = calculateWinGoPayout(bet.selectType, Number(res.number), bet.realAmount);
      bet.number = res.number;
      bet.colour = res.colour;
      bet.premium = res.premium;
      bet.state = won ? 1 : 0;
      bet.profitAmount = payout;
      if (won && payout > 0) {
        user.balance = Number((user.balance + payout).toFixed(2));
      }
      changed = true;
    }
  }
  if (changed) persistStoreToDisk();
}

export function settleAllPendingBets() {
  for (const user of usersById.values()) {
    settleUserBets(user);
  }
}

export function parseRecordTimestampMs(value?: string): number {
  const raw = String(value || '').trim();
  if (!raw) return 0;
  const normalized = /^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}/.test(raw) ? raw.replace(/\s+/, 'T') : raw;
  const ms = Date.parse(normalized);
  return Number.isFinite(ms) ? ms : 0;
}

function compareDescTimestamp(
  a: { updatedAt?: string; createdAt?: string; addTime?: string },
  b: { updatedAt?: string; createdAt?: string; addTime?: string }
): number {
  const aStr = String(a.updatedAt || a.createdAt || a.addTime || '');
  const bStr = String(b.updatedAt || b.createdAt || b.addTime || '');
  const diff = parseRecordTimestampMs(bStr) - parseRecordTimestampMs(aStr);
  if (diff !== 0) return diff;
  return bStr.localeCompare(aStr);
}

const TX_STATUS_PRIORITY: Record<string, number> = {
  pending: 0,
  approved: 1,
  rejected: 2,
};

export function sortTransactionsQueue<
  T extends { status: string; updatedAt?: string; createdAt?: string }
>(list: T[]): T[] {
  return [...list].sort((a, b) => {
    const ra = TX_STATUS_PRIORITY[String(a.status || '').toLowerCase()] ?? 3;
    const rb = TX_STATUS_PRIORITY[String(b.status || '').toLowerCase()] ?? 3;
    if (ra !== rb) return ra - rb;
    return compareDescTimestamp(a, b);
  });
}

const TICKET_STATUS_PRIORITY: Record<string, number> = {
  open: 0,
  in_progress: 1,
  resolved: 2,
  closed: 3,
};

export function sortSupportTicketsQueue<
  T extends { status: string; unreadByAdmin?: boolean; updatedAt?: string; createdAt?: string }
>(list: T[], prioritizeUnreadAdmin = false): T[] {
  return [...list].sort((a, b) => {
    const ra = TICKET_STATUS_PRIORITY[String(a.status || '').toLowerCase()] ?? 9;
    const rb = TICKET_STATUS_PRIORITY[String(b.status || '').toLowerCase()] ?? 9;
    if (ra !== rb) return ra - rb;
    if (prioritizeUnreadAdmin) {
      const ua = a.unreadByAdmin ? 1 : 0;
      const ub = b.unreadByAdmin ? 1 : 0;
      if (ua !== ub) return ub - ua;
    }
    return compareDescTimestamp(a, b);
  });
}

const LIVE_CHAT_STATUS_PRIORITY: Record<string, number> = {
  pending_admin: 0,
  active: 1,
  pending_user: 2,
  closed: 3,
  rejected: 4,
  expired: 5,
};

export function sortLiveChatSessionsQueue<
  T extends { status: string; unreadByAdmin?: boolean; updatedAt?: string; createdAt?: string }
>(list: T[], prioritizeUnreadAdmin = false): T[] {
  return [...list].sort((a, b) => {
    const ra = LIVE_CHAT_STATUS_PRIORITY[String(a.status || '').toLowerCase()] ?? 9;
    const rb = LIVE_CHAT_STATUS_PRIORITY[String(b.status || '').toLowerCase()] ?? 9;
    if (ra !== rb) return ra - rb;
    if (prioritizeUnreadAdmin) {
      const ua = a.unreadByAdmin ? 1 : 0;
      const ub = b.unreadByAdmin ? 1 : 0;
      if (ua !== ub) return ub - ua;
    }
    return compareDescTimestamp(a, b);
  });
}

export function sortByNewestTimestamp<
  T extends { updatedAt?: string; createdAt?: string; addTime?: string }
>(list: T[]): T[] {
  return [...list].sort((a, b) => compareDescTimestamp(a, b));
}
