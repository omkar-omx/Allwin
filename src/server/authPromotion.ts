import crypto from 'crypto';
import type { BetRecord } from './gameEngine.ts';
import type { TransactionRecord, UserAccount } from './store.ts';

export const DEFAULT_REFERRAL_CODE = 'ALLWIN001';
export const DEFAULT_COUNTRY_CODE = '91';

const SCRYPT_PREFIX = 'scrypt:';
const SCRYPT_KEYLEN = 64;

export function isPasswordHashed(stored: string): boolean {
  return typeof stored === 'string' && stored.startsWith(SCRYPT_PREFIX);
}

export function hashPassword(plain: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(plain, salt, SCRYPT_KEYLEN).toString('hex');
  return `${SCRYPT_PREFIX}${salt}:${derived}`;
}

export function verifyPassword(plain: string, stored: string): boolean {
  if (typeof plain !== 'string' || typeof stored !== 'string') return false;
  if (!plain || !stored) return false;

  if (stored.startsWith(SCRYPT_PREFIX)) {
    const rest = stored.slice(SCRYPT_PREFIX.length);
    const sep = rest.indexOf(':');
    if (sep <= 0) return false;
    const salt = rest.slice(0, sep);
    const expectedHex = rest.slice(sep + 1);
    if (!salt || !expectedHex) return false;
    try {
      const expectedBuf = Buffer.from(expectedHex, 'hex');
      const actualBuf = crypto.scryptSync(plain, salt, expectedBuf.length);
      if (actualBuf.length !== expectedBuf.length) return false;
      return crypto.timingSafeEqual(actualBuf, expectedBuf);
    } catch {
      return false;
    }
  }

  // Constant-time comparison for legacy seeded accounts before upgrade to scrypt
  const a = crypto.createHash('sha256').update(plain).digest();
  const b = crypto.createHash('sha256').update(stored).digest();
  return crypto.timingSafeEqual(a, b);
}

export function extractMobileDigits(raw: unknown): string {
  let digits = String(raw ?? '').replace(/\D/g, '');
  if (digits.length === 12 && (digits.startsWith('91') || digits.startsWith('92'))) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits;
}

export function normalizeIndianMobile(
  raw: unknown
): { ok: true; mobile: string } | { ok: false; error: string } {
  const digits = extractMobileDigits(raw);
  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      ok: false,
      error: 'Please enter a valid 10-digit Indian mobile number (+91).',
    };
  }
  return { ok: true, mobile: digits };
}

export function validatePasswordStrength(
  raw: unknown
): { ok: true; password: string } | { ok: false; error: string } {
  const password = String(raw ?? '').trim();
  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters long.' };
  }
  if (password.length > 64) {
    return { ok: false, error: 'Password is too long.' };
  }
  return { ok: true, password };
}

export function resolveReferralCode(raw: unknown): string {
  const cleaned = String(raw ?? '').trim();
  return cleaned.length > 0 ? cleaned.slice(0, 32) : DEFAULT_REFERRAL_CODE;
}

export interface RealPromotionStats {
  mycode: string;
  children_Lv_1_Count: number;
  children_Lv_Count_X: number;
  children_Lv_1_Count_Add: number;
  children_Lv_Count_X_Add: number;
  children_Lv_1_Count_Add_Yesterday: number;
  children_Lv_Count_X_Add_Yesterday: number;
  children_Lv_1_RechargesSumCount: number;
  children_Lv_RechargesSumCount: number;
  children_Lv_1_FirstRechargesCount: number;
  children_Lv_FirstRechargesCount: number;
  children_Lv_1_RechargesSumAmount: number;
  children_Lv_RechargesSumAmount: number;
  children_Lv_RebateAmount_Yesterday: number;
  children_Lv_1_RebateAmount_Yesterday: number;
  children_Lv_1_RebateAmount_X_Yesterday: number;
  children_Lv_RebateAmount_Week: number;
  children_Lv_RebateAmount: number;
  directSubordinates: UserAccount[];
  teamSubordinates: UserAccount[];
  subordinateLevels: Map<number, number>;
}

function datePrefix(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function computeRealPromotionStats(
  user: UserAccount,
  allUsers: Iterable<UserAccount>,
  allTransactions: TransactionRecord[],
  betsByUser: Map<number, BetRecord[]>,
  now: Date = new Date()
): RealPromotionStats {
  const usersArr = Array.from(allUsers);
  const childrenByInviteCode = new Map<string, UserAccount[]>();
  for (const u of usersArr) {
    if (!u.invitecode) continue;
    const key = u.invitecode.trim();
    const bucket = childrenByInviteCode.get(key) || [];
    bucket.push(u);
    childrenByInviteCode.set(key, bucket);
  }

  const visited = new Set<number>([user.id]);
  const directSubordinates: UserAccount[] = [];
  const teamSubordinates: UserAccount[] = [];
  const subordinateLevels = new Map<number, number>();

  let currentFrontier: UserAccount[] = [user];
  for (let level = 1; level <= 6; level++) {
    const nextFrontier: UserAccount[] = [];
    for (const parent of currentFrontier) {
      const code = (parent.owncode || '').trim();
      if (!code) continue;
      const children = childrenByInviteCode.get(code) || [];
      for (const child of children) {
        if (visited.has(child.id)) continue;
        visited.add(child.id);
        subordinateLevels.set(child.id, level);
        teamSubordinates.push(child);
        if (level === 1) {
          directSubordinates.push(child);
        }
        nextFrontier.push(child);
      }
    }
    currentFrontier = nextFrontier;
    if (currentFrontier.length === 0) break;
  }

  const today = datePrefix(now);
  const yesterdayDate = new Date(now.getTime() - 86400 * 1000);
  const yesterday = datePrefix(yesterdayDate);
  const weekStartDate = new Date(now.getTime() - 6 * 86400 * 1000);
  const weekStart = datePrefix(weekStartDate);

  const directIds = new Set(directSubordinates.map((u) => u.id));
  const teamIds = new Set(teamSubordinates.map((u) => u.id));

  const children_Lv_1_Count_Add = directSubordinates.filter((u) =>
    String(u.createdate || '').startsWith(today)
  ).length;
  const children_Lv_Count_X_Add = teamSubordinates.filter((u) =>
    String(u.createdate || '').startsWith(today)
  ).length;
  const children_Lv_1_Count_Add_Yesterday = directSubordinates.filter((u) =>
    String(u.createdate || '').startsWith(yesterday)
  ).length;
  const children_Lv_Count_X_Add_Yesterday = teamSubordinates.filter((u) =>
    String(u.createdate || '').startsWith(yesterday)
  ).length;

  let lv1RechargeCount = 0;
  let lv1RechargeSum = 0;
  let teamRechargeCount = 0;
  let teamRechargeSum = 0;
  const lv1Depositors = new Set<number>();
  const teamDepositors = new Set<number>();

  for (const tx of allTransactions) {
    if (tx.type !== 'deposit' || tx.status !== 'approved') continue;
    if (!teamIds.has(tx.userId)) continue;
    teamRechargeCount += 1;
    teamRechargeSum += Number(tx.amount || 0);
    teamDepositors.add(tx.userId);
    if (directIds.has(tx.userId)) {
      lv1RechargeCount += 1;
      lv1RechargeSum += Number(tx.amount || 0);
      lv1Depositors.add(tx.userId);
    }
  }

  let rebateTotal = 0;
  let rebateWeek = 0;
  let rebateYesterday = 0;
  let rebateLv1Yesterday = 0;
  let rebateIndirectYesterday = 0;

  for (const sub of teamSubordinates) {
    const level = subordinateLevels.get(sub.id) || 1;
    const rate = level === 1 ? 0.006 : 0.002;
    const bets = betsByUser.get(sub.id) || [];
    for (const bet of bets) {
      const stake = Number(bet.totalAmount || 0);
      if (stake <= 0) continue;
      const comm = stake * rate;
      rebateTotal += comm;
      const day = String(bet.addTime || '').slice(0, 10);
      if (day >= weekStart && day <= today) {
        rebateWeek += comm;
      }
      if (day === yesterday) {
        rebateYesterday += comm;
        if (level === 1) rebateLv1Yesterday += comm;
        else rebateIndirectYesterday += comm;
      }
    }
  }

  const round2 = (v: number) => Number(v.toFixed(2));

  return {
    mycode: user.owncode,
    children_Lv_1_Count: directSubordinates.length,
    children_Lv_Count_X: teamSubordinates.length,
    children_Lv_1_Count_Add,
    children_Lv_Count_X_Add,
    children_Lv_1_Count_Add_Yesterday,
    children_Lv_Count_X_Add_Yesterday,
    children_Lv_1_RechargesSumCount: lv1RechargeCount,
    children_Lv_RechargesSumCount: teamRechargeCount,
    children_Lv_1_FirstRechargesCount: lv1Depositors.size,
    children_Lv_FirstRechargesCount: teamDepositors.size,
    children_Lv_1_RechargesSumAmount: round2(lv1RechargeSum),
    children_Lv_RechargesSumAmount: round2(teamRechargeSum),
    children_Lv_RebateAmount_Yesterday: round2(rebateYesterday),
    children_Lv_1_RebateAmount_Yesterday: round2(rebateLv1Yesterday),
    children_Lv_1_RebateAmount_X_Yesterday: round2(rebateIndirectYesterday),
    children_Lv_RebateAmount_Week: round2(rebateWeek),
    children_Lv_RebateAmount: round2(rebateTotal),
    directSubordinates,
    teamSubordinates,
    subordinateLevels,
  };
}

export function maskNickName(nick: string): string {
  const clean = String(nick || 'Player').trim();
  if (clean.length <= 4) return `${clean.slice(0, 1)}***`;
  return `${clean.slice(0, 3)}***${clean.slice(-2)}`;
}

export function buildRealDailyProfitRank(
  usersById: Map<number, UserAccount>,
  betsByUser: Map<number, BetRecord[]>
): {
  dataList: Array<{
    userId: number;
    nickName: string;
    userPhoto: string;
    gameName: string;
    amount: number;
    addTime: string;
  }>;
  penarikanList: Array<{
    userId: number;
    nickName: string;
    userPhoto: string;
    amount: number;
  }>;
} {
  const winEntries: Array<{
    userId: number;
    nickName: string;
    userPhoto: string;
    gameName: string;
    amount: number;
    addTime: string;
  }> = [];
  const totalWinsByUser = new Map<number, number>();

  for (const [uid, bets] of betsByUser.entries()) {
    const u = usersById.get(uid);
    if (!u) continue;
    for (const bet of bets) {
      if (bet.state !== 1 || Number(bet.profitAmount || 0) <= 0) continue;
      const amt = Number(Number(bet.profitAmount).toFixed(2));
      winEntries.push({
        userId: uid,
        nickName: maskNickName(u.nickName),
        userPhoto: u.userPhoto || '1',
        gameName: 'Win Go',
        amount: amt,
        addTime: bet.addTime,
      });
      totalWinsByUser.set(uid, Number(((totalWinsByUser.get(uid) || 0) + amt).toFixed(2)));
    }
  }

  winEntries.sort((a, b) => (b.addTime || '').localeCompare(a.addTime || ''));

  const penarikanList = Array.from(totalWinsByUser.entries())
    .map(([uid, amount]) => {
      const u = usersById.get(uid);
      return {
        userId: uid,
        nickName: maskNickName(u?.nickName || `AllWin${uid}`),
        userPhoto: u?.userPhoto || '1',
        amount,
      };
    })
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 10);

  return {
    dataList: winEntries.slice(0, 20),
    penarikanList,
  };
}
