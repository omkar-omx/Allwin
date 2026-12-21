import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  computeIssueWindow,
  createMockJwt,
  generate5DResult,
  generateK3Result,
  generatePastWinGoResults,
  generateTRXResult,
  getIntervalConfig,
  getOverrideKey,
  md5Hash,
  verifyMockJwt,
} from './gameEngine.ts';
import {
  LOTTERY_FAMILIES,
  validatePlatformSettingsUpdate,
} from './platformConfig.ts';
import { aviatorEngine, ensureAviatorSynced, withAviatorTransaction } from './aviatorStore.ts';
import { isSqlConfigured } from '../db/index.ts';
import {
  type AdminAccount,
  admins,
  allocateLiveChatId,
  allocateSpecialLinkId,
  allocateUserId,
  appendLiveChatMessage,
  bankCardsByUser,
  betsByUser,
  clearDepositQrBinary,
  createAdminLiveChatInviteWindow,
  expireStaleLiveChatSessions,
  findSpecialPaymentLinkById,
  giftCodes,
  type GiftCodeRecord,
  isUserLiveChatAllowed,
  listAllSpecialPaymentLinks,
  liveChatSessions,
  type LiveChatSessionRecord,
  nowStr,
  parseRecordTimestampMs,
  persistLiveChatSessionNow,
  persistStoreToDisk,
  saveDepositQrBinary,
  saveSpecialPaymentLinkRecord,
  serializeLiveChatSession,
  setLiveChatTypingMemory,
  settleAllPendingBets,
  siteSettings,
  sortByNewestTimestamp,
  sortLiveChatSessionsQueue,
  sortSupportTicketsQueue,
  sortTransactionsQueue,
  type SpecialPaymentLinkRecord,
  supportTickets,
  transactions,
  type TransactionRecord,
  type UserAccount,
  usersById,
  usersByMobile,
  vipRewardTiers,
  wingoOverrides,
} from './store.ts';
import {
  flushSqlSync,
  getLiveChatTypingMapFromSql,
  updateTransactionStatusInSql,
  upsertLiveChatTypingInSql,
} from '../db/sqlSync.ts';
import {
  ALLOWED_TICKET_STATUSES,
  markMessagesSeen,
  type TicketStatus,
  validateQrImageDataUrl,
} from './depositSupport.ts';
import {
  cloneDefaultVipTiers,
  DEFAULT_WELCOME_BONUS,
  getLockedBonusAmount,
  getUsableBalance,
  unlockWelcomeBonusOnDeposit,
  validateVipTiers,
} from './bonusVip.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ADMIN_HTML = path.resolve(__dirname, '../../public/admin.html');

function parseCookie(header: string | undefined, name: string): string | null {
  if (!header) return null;
  const pairs = header.split(';');
  for (const part of pairs) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    if (k === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

function getAuthenticatedAdmin(req: express.Request): AdminAccount | null {
  const bearer = (req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
  const cookieToken = parseCookie(req.headers.cookie, 'club99_admin_token');
  const token = bearer || cookieToken;
  if (!token) return null;
  const payload = verifyMockJwt(token);
  if (!payload || payload.scope !== 'admin') return null;
  const admin = admins.find((a) => a.id === payload.id && a.active);
  return admin || null;
}

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return res.status(401).json({ ok: false, error: 'Unauthorized. Please log in.' });
  }
  (req as any).admin = admin;
  next();
}

function setAdminCookie(req: express.Request, res: express.Response, token: string) {
  const isSecure = req.secure || req.headers['x-forwarded-proto'] === 'https';
  const attrs = isSecure
    ? 'Path=/admin; HttpOnly; SameSite=None; Secure; Max-Age=86400'
    : 'Path=/admin; HttpOnly; SameSite=Lax; Max-Age=86400';
  res.setHeader('Set-Cookie', `club99_admin_token=${encodeURIComponent(token)}; ${attrs}`);
}

function clearAdminCookie(req: express.Request, res: express.Response) {
  const isSecure = req.secure || req.headers['x-forwarded-proto'] === 'https';
  const attrs = isSecure
    ? 'Path=/admin; HttpOnly; SameSite=None; Secure; Max-Age=0'
    : 'Path=/admin; HttpOnly; SameSite=Lax; Max-Age=0';
  res.setHeader('Set-Cookie', `club99_admin_token=; ${attrs}`);
}

function createAdminToken(admin: AdminAccount): string {
  return createMockJwt({
    id: admin.id,
    username: admin.username,
    role: admin.role,
    scope: 'admin',
    exp: Math.floor(Date.now() / 1000) + 86400,
  });
}

export function createAdminRouter(): express.Router {
  const router = express.Router();

  // Handle legacy PHP login POST (admin/maulyikarisalu.php)
  router.post('/maulyikarisalu.php', (req, res) => {
    const username = String(req.body?.username || '').trim();
    const password = String(req.body?.password || '');
    const hash = md5Hash(password);
    const admin = admins.find((a) => a.active && a.username === username && a.passwordHash === hash);
    if (!admin) {
      return res.redirect('/admin?err=invalid');
    }
    const token = createAdminToken(admin);
    setAdminCookie(req, res, token);
    return res.redirect('/admin#dashboard');
  });

  router.get('/logout.php', (req, res) => {
    clearAdminCookie(req, res);
    return res.redirect('/admin?logout=1');
  });

  // Admin Auth API
  router.post('/api/login', (req, res) => {
    const username = String(req.body?.username || '').trim();
    const password = String(req.body?.password || '');
    if (!username || !password) {
      return res.status(400).json({ ok: false, error: 'Username and password are required.' });
    }
    const hash = md5Hash(password);
    const admin = admins.find((a) => a.active && a.username === username && a.passwordHash === hash);
    if (!admin) {
      return res.status(401).json({ ok: false, error: 'Invalid username or password.' });
    }
    const token = createAdminToken(admin);
    setAdminCookie(req, res, token);
    return res.json({
      ok: true,
      token,
      admin: {
        id: admin.id,
        username: admin.username,
        displayName: admin.displayName,
        role: admin.role,
      },
    });
  });

  router.post('/api/logout', (req, res) => {
    clearAdminCookie(req, res);
    return res.json({ ok: true });
  });

  router.get('/api/me', (req, res) => {
    const admin = getAuthenticatedAdmin(req);
    if (!admin) {
      return res.json({ ok: true, authenticated: false, admin: null });
    }
    return res.json({
      ok: true,
      authenticated: true,
      admin: {
        id: admin.id,
        username: admin.username,
        displayName: admin.displayName,
        role: admin.role,
      },
    });
  });

  // Dashboard Overview Metrics
  router.get('/api/dashboard', requireAdmin, (_req, res) => {
    settleAllPendingBets();
    const allUsers = Array.from(usersById.values());
    const todayPrefix = nowStr().slice(0, 10);

    const todayUsers = allUsers.filter((u) => u.createdate.startsWith(todayPrefix)).length;
    const totalUserBalance = Number(allUsers.reduce((acc, u) => acc + u.balance, 0).toFixed(2));

    const todayRecharge = transactions
      .filter((t) => t.type === 'deposit' && t.status === 'approved' && t.createdAt.startsWith(todayPrefix))
      .reduce((acc, t) => acc + t.amount, 0);
    const todayWithdrawal = transactions
      .filter((t) => t.type === 'withdrawal' && t.status === 'approved' && t.createdAt.startsWith(todayPrefix))
      .reduce((acc, t) => acc + t.amount, 0);
    const lockedWithdrawUsersCount = allUsers.filter((u) => Boolean(u.withdrawLocked)).length;
    const bannedUsersCount = allUsers.filter((u) => u.status !== 1).length;

    const successRecharge = transactions
      .filter((t) => t.type === 'deposit' && t.status === 'approved')
      .reduce((acc, t) => acc + t.amount, 0);
    const pendingRecharge = transactions
      .filter((t) => t.type === 'deposit' && t.status === 'pending')
      .reduce((acc, t) => acc + t.amount, 0);
    const totalWithdrawal = transactions
      .filter((t) => t.type === 'withdrawal' && t.status === 'approved')
      .reduce((acc, t) => acc + t.amount, 0);
    const pendingWithdrawal = transactions
      .filter((t) => t.type === 'withdrawal' && t.status === 'pending')
      .reduce((acc, t) => acc + t.amount, 0);

    let totalBet = 0;
    let totalWin = 0;
    let activeBetsCount = 0;
    for (const list of betsByUser.values()) {
      for (const b of list) {
        totalBet += b.totalAmount;
        if (b.state === 1) totalWin += b.profitAmount;
        if (b.state === 2) activeBetsCount++;
      }
    }

    if (expireStaleLiveChatSessions()) persistStoreToDisk();
    const openTicketsCount = supportTickets.filter((t) => t.status === 'open' || t.status === 'in_progress').length;
    const unreadTicketsCount = supportTickets.filter((t) => t.unreadByAdmin).length;
    const liveChatPendingCount = liveChatSessions.filter((s) => s.status === 'pending_admin').length;
    const liveChatActiveCount = liveChatSessions.filter((s) => s.status === 'active').length;
    const liveChatUnreadCount = liveChatSessions.filter((s) => s.unreadByAdmin || s.status === 'pending_admin').length;

    return res.json({
      ok: true,
      stats: {
        todayUsers,
        totalUsers: allUsers.length,
        lockedWithdrawUsersCount,
        bannedUsersCount,
        totalUserBalance,
        todayRecharge: Number(todayRecharge.toFixed(2)),
        todayWithdrawal: Number(todayWithdrawal.toFixed(2)),
        successRecharge: Number(successRecharge.toFixed(2)),
        pendingRecharge: Number(pendingRecharge.toFixed(2)),
        pendingRechargeCount: transactions.filter((t) => t.type === 'deposit' && t.status === 'pending').length,
        totalWithdrawal: Number(totalWithdrawal.toFixed(2)),
        pendingWithdrawal: Number(pendingWithdrawal.toFixed(2)),
        pendingWithdrawalCount: transactions.filter((t) => t.type === 'withdrawal' && t.status === 'pending').length,
        totalBet: Number(totalBet.toFixed(2)),
        totalWin: Number(totalWin.toFixed(2)),
        profit: Number((totalBet - totalWin).toFixed(2)),
        activeBetsCount,
        openTicketsCount,
        unreadTicketsCount,
        liveChatPendingCount,
        liveChatActiveCount,
        liveChatUnreadCount,
        liveChatGlobalEnabled: Boolean(siteSettings.liveChatEnabled),
        hasCustomQr: Boolean(siteSettings.depositQrHasCustom),
      },
      serverTime: nowStr(),
    });
  });

  // User Management
  router.get('/api/users', requireAdmin, (req, res) => {
    settleAllPendingBets();
    const q = String(req.query.q || '').trim().toLowerCase();
    let list = Array.from(usersById.values()).map((u) => ({
      id: u.id,
      mobile: u.mobile,
      nickName: u.nickName,
      owncode: u.owncode,
      invitecode: u.invitecode,
      balance: u.balance,
      lockedWelcomeBonus: getLockedBonusAmount(u, siteSettings.welcomeBonusRequiresDeposit),
      usableBalance: getUsableBalance(u, siteSettings.welcomeBonusRequiresDeposit),
      hasDeposited: Boolean(u.hasDeposited),
      vipLevel: u.vipLevel,
      vipExp: u.vipExp,
      status: u.status,
      withdrawLocked: Boolean(u.withdrawLocked),
      withdrawLockReason: u.withdrawLockReason || '',
      liveChatAllowed: Boolean(u.liveChatAllowed),
      liveChatEffectiveAllowed: isUserLiveChatAllowed(u),
      createdate: u.createdate,
      lastLogin: u.lastLogin,
      betsCount: (betsByUser.get(u.id) || []).length,
    }));
    if (q) {
      list = list.filter(
        (u) =>
          u.mobile.toLowerCase().includes(q) ||
          u.nickName.toLowerCase().includes(q) ||
          String(u.id).includes(q)
      );
    }
    list.sort((a, b) => b.id - a.id);
    return res.json({ ok: true, users: list });
  });

  // Member Detail Profile Inspector (complete history + profile-level admin actions, zero DB schema changes)
  router.get('/api/users/:id/profile', requireAdmin, async (req, res) => {
    settleAllPendingBets();
    await ensureAviatorSynced().catch(() => {});
    const id = Number(req.params.id);
    const u = usersById.get(id);
    if (!u) return res.status(404).json({ ok: false, error: 'User not found.' });

    const allUsers = Array.from(usersById.values());
    const f1Users = allUsers.filter((other) => other.invitecode && other.invitecode === u.owncode);
    const f1Codes = new Set(f1Users.map((other) => other.owncode).filter(Boolean));
    const f2Count = allUsers.filter((other) => other.invitecode && f1Codes.has(other.invitecode)).length;
    const f1Members = f1Users
      .map((other) => ({
        id: other.id,
        mobile: other.mobile,
        nickName: other.nickName,
        vipLevel: other.vipLevel,
        balance: other.balance,
        status: other.status,
        withdrawLocked: Boolean(other.withdrawLocked),
        createdate: other.createdate,
      }))
      .sort((a, b) => b.id - a.id);

    const userTx = sortTransactionsQueue(transactions.filter((t) => t.userId === u.id));
    const approvedDeposits = userTx.filter((t) => t.type === 'deposit' && t.status === 'approved');
    const approvedWithdrawals = userTx.filter((t) => t.type === 'withdrawal' && t.status === 'approved');
    const pendingDepositsCount = userTx.filter((t) => t.type === 'deposit' && t.status === 'pending').length;
    const pendingWithdrawalsCount = userTx.filter((t) => t.type === 'withdrawal' && t.status === 'pending').length;
    const totalDeposited = Number(approvedDeposits.reduce((acc, t) => acc + t.amount, 0).toFixed(2));
    const totalWithdrawn = Number(approvedWithdrawals.reduce((acc, t) => acc + t.amount, 0).toFixed(2));

    const userBets = sortByNewestTimestamp(betsByUser.get(u.id) || []);
    const totalBetVolume = Number(userBets.reduce((acc, b) => acc + Number(b.totalAmount || 0), 0).toFixed(2));
    const totalBetWon = Number(
      userBets
        .filter((b) => b.state === 1)
        .reduce((acc, b) => acc + Number(b.profitAmount || 0), 0)
        .toFixed(2)
    );

    const rawAvBets = (aviatorEngine.myBetHistory || [])
      .filter((b) => b.userId === u.id)
      .sort((a, b) => {
        const ams = typeof a.createdAt === 'number' ? a.createdAt : parseRecordTimestampMs(String(a.createdAt || ''));
        const bms = typeof b.createdAt === 'number' ? b.createdAt : parseRecordTimestampMs(String(b.createdAt || ''));
        return bms - ams;
      });
    const avTotalStaked = Number(rawAvBets.reduce((acc, b) => acc + Number(b.amount || 0), 0).toFixed(2));
    const avTotalPayout = Number(rawAvBets.reduce((acc, b) => acc + Number(b.payout || 0), 0).toFixed(2));

    const userTickets = sortSupportTicketsQueue(
      supportTickets.filter((t) => t.userId === u.id || (u.mobile && t.mobile === u.mobile)),
      true
    );
    const userLiveChats = sortLiveChatSessionsQueue(
      liveChatSessions.filter((s) => s.userId === u.id || (u.mobile && s.mobile === u.mobile)),
      true
    ).map((s) => serializeLiveChatSession(s, { audience: 'admin' }));

    const cards = (bankCardsByUser.get(u.id) || []).map((c) => ({
      bid: c.bid,
      withType: c.withType,
      bankName: c.bankName,
      beneficiaryName: c.beneficiaryName,
      accountNo: c.accountNo,
      ifsCode: c.ifsCode,
      mobileNo: c.mobileNo,
      createdAt: c.createdAt,
    }));

    return res.json({
      ok: true,
      user: {
        id: u.id,
        mobile: u.mobile,
        nickName: u.nickName,
        owncode: u.owncode,
        invitecode: u.invitecode,
        balance: u.balance,
        lockedWelcomeBonus: getLockedBonusAmount(u, siteSettings.welcomeBonusRequiresDeposit),
        usableBalance: getUsableBalance(u, siteSettings.welcomeBonusRequiresDeposit),
        hasDeposited: Boolean(u.hasDeposited),
        vipLevel: u.vipLevel,
        vipExp: u.vipExp,
        status: u.status,
        withdrawLocked: Boolean(u.withdrawLocked),
        withdrawLockReason: u.withdrawLockReason || '',
        liveChatAllowed: Boolean(u.liveChatAllowed),
        liveChatEffectiveAllowed: isUserLiveChatAllowed(u),
        createdate: u.createdate,
        lastLogin: u.lastLogin,
      },
      summary: {
        totalDeposited,
        totalWithdrawn,
        approvedDepositsCount: approvedDeposits.length,
        approvedWithdrawalsCount: approvedWithdrawals.length,
        pendingDepositsCount,
        pendingWithdrawalsCount,
        totalBetsCount: userBets.length,
        totalBetVolume,
        totalBetWon,
        aviatorBetsCount: rawAvBets.length,
        aviatorTotalStaked: avTotalStaked,
        aviatorTotalPayout: avTotalPayout,
        aviatorNetPnl: Number((avTotalPayout - avTotalStaked).toFixed(2)),
        ticketsCount: userTickets.length,
        openTicketsCount: userTickets.filter((t) => t.status === 'open' || t.status === 'in_progress').length,
        liveChatsCount: userLiveChats.length,
        f1Count: f1Users.length,
        f2Count,
      },
      bankCards: cards,
      recentTransactions: userTx.slice(0, 100),
      recentBets: userBets.slice(0, 100),
      aviatorBets: rawAvBets.slice(0, 100),
      userTickets: userTickets.slice(0, 50),
      userLiveChats: userLiveChats.slice(0, 50),
      f1Members: f1Members.slice(0, 100),
    });
  });

  // Read-only Collaborators / Referral Agents directory (computed from usersById + transactions)
  router.get('/api/collaborators', requireAdmin, (req, res) => {
    const q = String(req.query.search || '').trim().toLowerCase();
    const allUsers = Array.from(usersById.values());

    const byInvite = new Map<string, UserAccount[]>();
    for (const u of allUsers) {
      if (!u.invitecode) continue;
      const bucket = byInvite.get(u.invitecode) || [];
      bucket.push(u);
      byInvite.set(u.invitecode, bucket);
    }

    const approvedDepositByUser = new Map<number, number>();
    for (const tx of transactions) {
      if (tx.type === 'deposit' && tx.status === 'approved') {
        approvedDepositByUser.set(tx.userId, (approvedDepositByUser.get(tx.userId) || 0) + Number(tx.amount || 0));
      }
    }

    let list = allUsers.map((u) => {
      const f1Users = u.owncode ? (byInvite.get(u.owncode) || []) : [];
      let f2Count = 0;
      let teamDepositTotal = 0;
      for (const f1 of f1Users) {
        teamDepositTotal += approvedDepositByUser.get(f1.id) || 0;
        const f2Users = f1.owncode ? (byInvite.get(f1.owncode) || []) : [];
        f2Count += f2Users.length;
        for (const f2 of f2Users) {
          teamDepositTotal += approvedDepositByUser.get(f2.id) || 0;
        }
      }
      return {
        id: u.id,
        mobile: u.mobile,
        nickName: u.nickName,
        owncode: u.owncode,
        invitecode: u.invitecode,
        vipLevel: u.vipLevel,
        balance: Number(u.balance.toFixed(2)),
        status: u.status,
        withdrawLocked: Boolean(u.withdrawLocked),
        f1Count: f1Users.length,
        f2Count,
        teamDepositTotal: Number(teamDepositTotal.toFixed(2)),
        createdate: u.createdate,
      };
    });

    const withNetwork = list.filter((c) => c.f1Count > 0 || c.f2Count > 0 || c.vipLevel >= 2);
    if (withNetwork.length > 0 && !q) {
      list = withNetwork;
    }

    if (q) {
      list = list.filter(
        (c) =>
          c.mobile.toLowerCase().includes(q) ||
          c.nickName.toLowerCase().includes(q) ||
          c.owncode.toLowerCase().includes(q) ||
          String(c.id).includes(q)
      );
    }

    list.sort((a, b) => (b.f1Count + b.f2Count) - (a.f1Count + a.f2Count) || b.teamDepositTotal - a.teamDepositTotal || b.id - a.id);
    return res.json({ ok: true, collaborators: list });
  });

  router.post('/api/users', requireAdmin, (req, res) => {
    const rawMobile = String(req.body?.mobile || '').replace(/\D/g, '');
    const password = String(req.body?.password || '').trim();
    const balance = Number(req.body?.balance ?? 0);
    if (rawMobile.length < 7 || password.length < 4 || !Number.isFinite(balance) || balance < 0) {
      return res.status(400).json({ ok: false, error: 'Valid mobile (7+ digits), password (4+ chars), and balance >= 0 required.' });
    }
    if (usersByMobile.has(rawMobile)) {
      return res.status(409).json({ ok: false, error: 'Mobile number already registered.' });
    }
    const id = allocateUserId();
    const nickName = String(req.body?.nickName || `AllWin${String(id).slice(-5)}`).trim();
    const user: UserAccount = {
      id,
      mobile: rawMobile,
      password,
      nickName,
      owncode: `86783${id}3`,
      invitecode: '86783100013',
      balance: Number(balance.toFixed(2)),
      lockedWelcomeBonus: 0,
      hasDeposited: true,
      vipLevel: 1,
      vipExp: 0,
      claimedVipRewards: [],
      vipRecords: [],
      userPhoto: '1',
      status: 1,
      withdrawLocked: false,
      withdrawLockReason: '',
      liveChatAllowed: false,
      createdate: nowStr(),
      lastLogin: nowStr(),
      token: '',
    };
    user.token = createMockJwt({ id: user.id, mobile: user.mobile, status: 1, codechorkamukala: user.nickName });
    usersById.set(id, user);
    usersByMobile.set(rawMobile, user);
    persistStoreToDisk();
    return res.json({ ok: true, user });
  });

  router.post('/api/users/:id/balance', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    const delta = Number(req.body?.delta);
    const user = usersById.get(id);
    if (!user) return res.status(404).json({ ok: false, error: 'User not found.' });
    if (!Number.isFinite(delta) || delta === 0) {
      return res.status(400).json({ ok: false, error: 'Enter a non-zero amount.' });
    }
    const nextBalance = Number((user.balance + delta).toFixed(2));
    if (nextBalance < 0) {
      return res.status(400).json({ ok: false, error: 'Balance cannot go below ₹0.00.' });
    }
    user.balance = nextBalance;
    persistStoreToDisk();
    return res.json({ ok: true, id: user.id, balance: user.balance });
  });

  router.post('/api/users/:id/status', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    const user = usersById.get(id);
    if (!user) return res.status(404).json({ ok: false, error: 'User not found.' });
    user.status = req.body?.status === 0 ? 0 : 1;
    persistStoreToDisk();
    return res.json({ ok: true, id: user.id, status: user.status });
  });

  router.post('/api/users/:id/withdraw-lock', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    const user = usersById.get(id);
    if (!user) return res.status(404).json({ ok: false, error: 'User not found.' });
    const locked = Boolean(req.body?.locked);
    const rawReason = String(req.body?.reason ?? '').trim().slice(0, 300);
    user.withdrawLocked = locked;
    user.withdrawLockReason = locked
      ? rawReason || 'Your withdrawal is temporarily under review. Please contact Customer Support.'
      : '';
    persistStoreToDisk();
    return res.json({
      ok: true,
      id: user.id,
      withdrawLocked: user.withdrawLocked,
      withdrawLockReason: user.withdrawLockReason,
    });
  });

  router.post('/api/users/:id/live-chat-allow', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const user = usersById.get(id);
    if (!user) return res.status(404).json({ ok: false, error: 'User not found.' });
    user.liveChatAllowed = Boolean(req.body?.allowed);
    persistStoreToDisk();
    await flushSqlSync().catch(() => {});
    return res.json({
      ok: true,
      id: user.id,
      liveChatAllowed: Boolean(user.liveChatAllowed),
      liveChatEffectiveAllowed: isUserLiveChatAllowed(user),
    });
  });

  router.post('/api/users/:id/vip', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    const user = usersById.get(id);
    if (!user) return res.status(404).json({ ok: false, error: 'User not found.' });
    const level = Math.floor(Number(req.body?.vipLevel));
    if (!Number.isInteger(level) || level < 0 || level > 10) {
      return res.status(400).json({ ok: false, error: 'VIP level must be an integer between 0 and 10.' });
    }
    user.vipLevel = level;
    const tier = vipRewardTiers.find((t) => t.level === level);
    if (tier && user.vipExp < tier.requiredExp) {
      user.vipExp = tier.requiredExp;
    }
    persistStoreToDisk();
    return res.json({ ok: true, id: user.id, vipLevel: user.vipLevel, vipExp: user.vipExp });
  });

  // WinGo Live Manager & Result Override
  router.get('/api/wingo/:typeId', requireAdmin, (req, res) => {
    settleAllPendingBets();
    const typeId = Number(req.params.typeId || 1);
    const now = new Date();
    const current = computeIssueWindow(typeId, now);
    const endMs = new Date(current.endTime.replace(' ', 'T')).getTime();
    const remainingSec = Math.max(0, Math.ceil((endMs - now.getTime()) / 1000));
    const overrideKey = getOverrideKey(typeId, current.issueNumber);
    const activeOverride = wingoOverrides.has(overrideKey) ? wingoOverrides.get(overrideKey) : null;
    const recent = generatePastWinGoResults(typeId, 10, now, wingoOverrides);

    // Aggregate current-round bets across all users
    const currentBets: Array<{
      orderNumber: string;
      userId: number;
      mobile: string;
      selectType: string;
      totalAmount: number;
      addTime: string;
    }> = [];
    const totalsByChoice: Record<string, number> = {
      green: 0,
      red: 0,
      violet: 0,
      big: 0,
      small: 0,
      '0': 0,
      '1': 0,
      '2': 0,
      '3': 0,
      '4': 0,
      '5': 0,
      '6': 0,
      '7': 0,
      '8': 0,
      '9': 0,
    };
    for (const [uid, list] of betsByUser.entries()) {
      const u = usersById.get(uid);
      for (const b of list) {
        if (b.typeId === typeId && b.issueNumber === current.issueNumber) {
          currentBets.push({
            orderNumber: b.orderNumber,
            userId: uid,
            mobile: u?.mobile || String(uid),
            selectType: b.selectType,
            totalAmount: b.totalAmount,
            addTime: b.addTime,
          });
          const key = b.selectType.toLowerCase();
          totalsByChoice[key] = Number(((totalsByChoice[key] || 0) + b.totalAmount).toFixed(2));
        }
      }
    }

    return res.json({
      ok: true,
      typeId,
      current,
      remainingSec,
      activeOverride,
      recent,
      currentBets,
      totalsByChoice,
    });
  });

  router.post('/api/wingo/override', requireAdmin, (req, res) => {
    const typeId = Number(req.body?.typeId || 1);
    const issueNumber = String(req.body?.issueNumber || computeIssueWindow(typeId, new Date()).issueNumber);
    const rawNum = req.body?.number;
    const key = getOverrideKey(typeId, issueNumber);

    if (rawNum === null || rawNum === '' || rawNum === undefined) {
      wingoOverrides.delete(key);
      persistStoreToDisk();
      return res.json({ ok: true, typeId, issueNumber, activeOverride: null });
    }
    const num = Number(rawNum);
    if (!Number.isInteger(num) || num < 0 || num > 9) {
      return res.status(400).json({ ok: false, error: 'Preset number must be an integer between 0 and 9.' });
    }
    wingoOverrides.set(key, num);
    persistStoreToDisk();
    return res.json({ ok: true, typeId, issueNumber, activeOverride: num });
  });

  // All-Lottery Operational Overview & Controls (Win Go, K3, 5D, TRX Win)
  router.get('/api/lottery/overview', requireAdmin, (_req, res) => {
    settleAllPendingBets();
    const now = new Date();
    const nowMs = now.getTime();

    const games = LOTTERY_FAMILIES.map((fam) => {
      const enabled = siteSettings[fam.settingKey] !== false;
      const intervals = fam.typeIds.map((typeId) => {
        const current = computeIssueWindow(typeId, now);
        const { intervalSeconds } = getIntervalConfig(typeId);
        const endMs = new Date(current.endTime.replace(' ', 'T')).getTime();
        const remainingSec = Math.max(0, Math.floor((endMs - nowMs) / 1000));

        let activeBetCount = 0;
        let activeBetVolume = 0;
        for (const list of betsByUser.values()) {
          for (const b of list) {
            if (b.typeId === typeId && b.issueNumber === current.issueNumber) {
              activeBetCount += 1;
              activeBetVolume += Number(b.totalAmount || 0);
            }
          }
        }

        let recent: Array<{ issueNumber: string; summary: string; detail: string }> = [];
        if (fam.id === 'wingo') {
          recent = generatePastWinGoResults(typeId, 8, now, wingoOverrides).map((r) => ({
            issueNumber: r.issueNumber,
            summary: String(r.number),
            detail: `${Number(r.number) >= 5 ? 'Big' : 'Small'} · ${String(r.colour).replace(',', ' + ')}`,
          }));
        } else if (fam.id === 'k3') {
          recent = Array.from({ length: 8 }, (_, idx) => {
            const w = computeIssueWindow(typeId, new Date(nowMs - (idx + 1) * intervalSeconds * 1000));
            const r = generateK3Result(typeId, w.issueNumber);
            const sum = Number(r.sumCount);
            return {
              issueNumber: r.issueNumber,
              summary: `${r.premium.split('').join(' + ')} = ${sum}`,
              detail: `${sum >= 11 ? 'Big' : 'Small'} · ${sum % 2 === 0 ? 'Even' : 'Odd'}`,
            };
          });
        } else if (fam.id === 'd5') {
          recent = Array.from({ length: 8 }, (_, idx) => {
            const w = computeIssueWindow(typeId, new Date(nowMs - (idx + 1) * intervalSeconds * 1000));
            const r = generate5DResult(typeId, w.issueNumber);
            const sum = Number(r.sumCount);
            return {
              issueNumber: r.issueNumber,
              summary: `${r.premium} (Sum ${sum})`,
              detail: `${sum >= 23 ? 'Big' : 'Small'} · ${sum % 2 === 0 ? 'Even' : 'Odd'}`,
            };
          });
        } else {
          recent = Array.from({ length: 8 }, (_, idx) => {
            const w = computeIssueWindow(typeId, new Date(nowMs - (idx + 1) * intervalSeconds * 1000));
            const r = generateTRXResult(typeId, w.issueNumber);
            const n = Number(r.number);
            return {
              issueNumber: r.issueNumber,
              summary: `${n} (Block #${r.blockNumber})`,
              detail: `${n >= 5 ? 'Big' : 'Small'} · ${String(r.colour).replace(',', ' + ')}`,
            };
          });
        }

        return {
          typeId,
          label: fam.labels[typeId] || `Type ${typeId}`,
          intervalSeconds,
          issueNumber: current.issueNumber,
          remainingSec,
          activeBetCount,
          activeBetVolume: Number(activeBetVolume.toFixed(2)),
          recent,
        };
      });

      const totalActiveBets = intervals.reduce((acc, it) => acc + it.activeBetCount, 0);
      const totalActiveVolume = Number(
        intervals.reduce((acc, it) => acc + it.activeBetVolume, 0).toFixed(2)
      );

      return {
        id: fam.id,
        name: fam.name,
        settingKey: fam.settingKey,
        enabled,
        totalActiveBets,
        totalActiveVolume,
        intervals,
      };
    });

    return res.json({
      ok: true,
      lotteryMinBet: siteSettings.lotteryMinBet,
      lotteryMaxBet: siteSettings.lotteryMaxBet,
      flags: {
        wingoEnabled: siteSettings.wingoEnabled,
        k3Enabled: siteSettings.k3Enabled,
        d5Enabled: siteSettings.d5Enabled,
        trxEnabled: siteSettings.trxEnabled,
      },
      games,
    });
  });

  router.post('/api/lottery/config', requireAdmin, (req, res) => {
    const body = req.body || {};
    const patch: Record<string, unknown> = {};
    if (body.lotteryMinBet !== undefined) patch.lotteryMinBet = body.lotteryMinBet;
    if (body.lotteryMaxBet !== undefined) patch.lotteryMaxBet = body.lotteryMaxBet;
    if (typeof body.wingoEnabled === 'boolean') patch.wingoEnabled = body.wingoEnabled;
    if (typeof body.k3Enabled === 'boolean') patch.k3Enabled = body.k3Enabled;
    if (typeof body.d5Enabled === 'boolean') patch.d5Enabled = body.d5Enabled;
    if (typeof body.trxEnabled === 'boolean') patch.trxEnabled = body.trxEnabled;

    const validated = validatePlatformSettingsUpdate(patch, siteSettings);
    if (!validated.ok) {
      return res.status(400).json({ ok: false, error: validated.error });
    }
    Object.assign(siteSettings, validated.updates);
    persistStoreToDisk();
    return res.json({
      ok: true,
      lotteryMinBet: siteSettings.lotteryMinBet,
      lotteryMaxBet: siteSettings.lotteryMaxBet,
      flags: {
        wingoEnabled: siteSettings.wingoEnabled,
        k3Enabled: siteSettings.k3Enabled,
        d5Enabled: siteSettings.d5Enabled,
        trxEnabled: siteSettings.trxEnabled,
      },
    });
  });

  // Aviator Live Manager, Current/Next Crash Override, Bet Limits & Instant Crash
  router.get('/api/aviator', requireAdmin, async (_req, res) => {
    const syncedNow = await ensureAviatorSynced(Date.now(), undefined, { deferCrashCommit: true });
    const data = aviatorEngine.getAdminState(syncedNow, { advanceIfNeeded: !isSqlConfigured() });
    return res.json({
      ok: true,
      ...data,
    });
  });

  router.post('/api/aviator/limits', requireAdmin, async (req, res) => {
    const body = req.body || {};
    const patch: Record<string, unknown> = {};
    if (body.minBet !== undefined) patch.aviatorMinBet = body.minBet;
    if (body.aviatorMinBet !== undefined) patch.aviatorMinBet = body.aviatorMinBet;
    if (body.maxBet !== undefined) patch.aviatorMaxBet = body.maxBet;
    if (body.aviatorMaxBet !== undefined) patch.aviatorMaxBet = body.aviatorMaxBet;

    const validated = validatePlatformSettingsUpdate(patch, siteSettings);
    if (!validated.ok) {
      return res.status(400).json({ ok: false, error: validated.error });
    }
    Object.assign(siteSettings, validated.updates);
    persistStoreToDisk();
    await flushSqlSync().catch(() => {});
    const syncedNow = await ensureAviatorSynced(Date.now(), undefined, { deferCrashCommit: true });
    return res.json({
      ok: true,
      minBet: siteSettings.aviatorMinBet,
      maxBet: siteSettings.aviatorMaxBet,
      state: aviatorEngine.getAdminState(syncedNow, { advanceIfNeeded: !isSqlConfigured() }),
    });
  });

  router.post('/api/aviator/override', requireAdmin, async (req, res) => {
    const raw = req.body?.multiplier;
    const scope = req.body?.scope === 'current' ? 'current' : 'next';

    if (scope === 'next') {
      if (raw === null || raw === '' || raw === undefined) {
        const txRes = await withAviatorTransaction((now) => {
          aviatorEngine.setNextCrashOverride(null);
          return { state: aviatorEngine.getAdminState(now, { advanceIfNeeded: false }) };
        });
        return res.json({ ok: true, scope: 'next', nextCrashOverride: null, state: txRes.state });
      }
      const mult = Number(raw);
      if (!Number.isFinite(mult) || mult < 1.0 || mult > 100) {
        return res.status(400).json({ ok: false, error: 'Crash multiplier must be between 1.00x and 100.00x.' });
      }
      const txRes = await withAviatorTransaction((now) => {
        aviatorEngine.setNextCrashOverride(mult);
        return {
          nextCrashOverride: aviatorEngine.nextCrashOverride,
          state: aviatorEngine.getAdminState(now, { advanceIfNeeded: false }),
        };
      });
      return res.json({
        ok: true,
        scope: 'next',
        nextCrashOverride: txRes.nextCrashOverride,
        state: txRes.state,
      });
    }

    const mult = Number(raw);
    if (!Number.isFinite(mult) || mult < 1.0 || mult > 100) {
      return res.status(400).json({ ok: false, error: 'Crash multiplier must be between 1.00x and 100.00x.' });
    }
    const txRes = await withAviatorTransaction((now) => {
      const result = aviatorEngine.setCurrentCrashMultiplier(mult, now);
      return {
        result,
        state: result.ok ? aviatorEngine.getAdminState(now, { advanceIfNeeded: false }) : null,
      };
    });
    if (!txRes.result.ok) {
      return res.status(400).json(txRes.result);
    }
    return res.json({
      ok: true,
      scope: 'current',
      crashMultiplier: txRes.result.crashMultiplier,
      crashedImmediately: txRes.result.crashedImmediately,
      state: txRes.state,
    });
  });

  router.post('/api/aviator/crash-now', requireAdmin, async (_req, res) => {
    const txRes = await withAviatorTransaction((now) => ({
      result: aviatorEngine.crashNow(now),
      state: aviatorEngine.getAdminState(now, { advanceIfNeeded: false }),
    }));
    return res.json({
      ...txRes.result,
      state: txRes.state,
    });
  });

  // Finance: Deposits & Withdrawals
  router.get('/api/transactions', requireAdmin, (req, res) => {
    const typeFilter = String(req.query.type || 'all');
    const list = sortTransactionsQueue(
      transactions.filter((t) => (typeFilter === 'all' ? true : t.type === typeFilter))
    );
    return res.json({ ok: true, transactions: list });
  });

  router.post('/api/transactions/:id/action', requireAdmin, async (req, res) => {
    const tx = transactions.find((t) => t.id === req.params.id);
    if (!tx) return res.status(404).json({ ok: false, error: 'Transaction not found.' });
    if (tx.status !== 'pending') {
      return res.status(400).json({ ok: false, error: 'Transaction already processed.' });
    }
    const decision = req.body?.decision === 'approve' ? 'approved' : req.body?.decision === 'reject' ? 'rejected' : null;
    if (!decision) return res.status(400).json({ ok: false, error: 'Decision must be approve or reject.' });

    const user = usersById.get(tx.userId);
    tx.status = decision;
    tx.updatedAt = nowStr();
    let bonusUnlocked = false;
    if (user) {
      if (tx.type === 'deposit' && decision === 'approved') {
        bonusUnlocked = unlockWelcomeBonusOnDeposit(user);
        user.balance = Number((user.balance + tx.amount).toFixed(2));
      } else if (tx.type === 'withdrawal' && decision === 'rejected') {
        user.balance = Number((user.balance + tx.amount).toFixed(2));
      }
      // Note: 'special_charge' transactions (membership/fees) do not alter wallet balance
    }
    persistStoreToDisk();
    await updateTransactionStatusInSql(tx.id, tx.status, tx.updatedAt);
    await flushSqlSync().catch(() => {});
    return res.json({
      ok: true,
      transaction: tx,
      userBalance: user?.balance ?? null,
      bonusUnlocked,
    });
  });

  // Special Transaction Links (membership purchases, rare verification charges, custom QR per link)
  const SPECIAL_REASON_LABELS: Record<string, string> = {
    membership: 'Purchase Membership',
    vip_upgrade: 'VIP Upgrade Charge',
    verification_charge: 'Verification / Processing Charge',
    security_fee: 'Account Security / Activation Fee',
    adjustment: 'Penalty / Adjustment Charge',
    custom: 'Special Payment',
  };

  router.get('/api/special-links', requireAdmin, async (_req, res) => {
    const links = await listAllSpecialPaymentLinks();
    const specialTxs = sortTransactionsQueue(
      transactions.filter((t) => t.id.startsWith('SPL-') || t.type === 'special_charge' || /^PAY-/i.test(t.channel || ''))
    );

    const serialized = links.map((l) => {
      const prefix = l.id + ' ';
      const matchingTxs = specialTxs.filter((t) => (t.channel || '').startsWith(prefix) || t.channel === l.id);
      return {
        id: l.id,
        amount: l.amount,
        reasonType: l.reasonType,
        reasonTitle: l.reasonTitle,
        reasonText: l.reasonText,
        walletCredit: l.walletCredit,
        qrMode: l.qrMode,
        hasCustomQr: l.qrMode === 'custom' && Boolean(l.qrBase64),
        qrLabel: l.qrLabel,
        qrNote: l.qrNote,
        qrImageUrl: `/api/special-payment/${encodeURIComponent(l.id)}/qr-image?v=${encodeURIComponent(l.updatedAt || l.createdAt)}`,
        upiId: l.upiId,
        targetUserId: l.targetUserId,
        active: l.active,
        createdAt: l.createdAt,
        updatedAt: l.updatedAt,
        pendingCount: matchingTxs.filter((t) => t.status === 'pending').length,
        approvedCount: matchingTxs.filter((t) => t.status === 'approved').length,
      };
    });

    return res.json({
      ok: true,
      links: serialized,
      submissions: specialTxs.slice(0, 80),
    });
  });

  router.post('/api/special-links', requireAdmin, async (req, res) => {
    const body = req.body || {};
    const amount = Number(body.amount);
    if (!Number.isFinite(amount) || amount < 1 || amount > 500000) {
      return res.status(400).json({ ok: false, error: 'Amount must be between ₹1 and ₹5,00,000.' });
    }

    const reasonType = String(body.reasonType || 'membership').trim().toLowerCase();
    const defaultTitle = SPECIAL_REASON_LABELS[reasonType] || 'Special Payment';
    const reasonTitle = String(body.reasonTitle || defaultTitle).trim().slice(0, 80) || defaultTitle;
    const reasonText = String(body.reasonText || '').trim().slice(0, 400);
    if (!reasonText) {
      return res.status(400).json({ ok: false, error: 'Please enter the exact reason shown to the user on checkout.' });
    }

    const walletCredit = Boolean(body.walletCredit);
    const upiId = String(body.upiId || '').trim().slice(0, 120);
    const qrLabel = String(body.qrLabel || '').trim().slice(0, 80);
    const qrNote = String(body.qrNote || '').trim().slice(0, 240);

    let targetUserId: number | null = null;
    const rawTarget = String(body.targetUser || '').trim();
    if (rawTarget) {
      const cleanDigits = rawTarget.replace(/^\+91/, '').replace(/\D/g, '');
      const byId = /^\d{1,7}$/.test(rawTarget) ? usersById.get(Number(rawTarget)) : undefined;
      const byMob = cleanDigits.length >= 7 ? usersByMobile.get(cleanDigits) : undefined;
      const matched = byId || byMob;
      if (!matched) {
        return res.status(404).json({ ok: false, error: `Member not found for "${rawTarget}". Leave blank for any member.` });
      }
      targetUserId = matched.id;
    }

    const requestedQrMode = String(body.qrMode || 'default').toLowerCase();
    let qrMode: 'default' | 'custom' = 'default';
    let qrMime = 'image/png';
    let qrBase64 = '';

    if (requestedQrMode === 'custom') {
      const rawDataUrl = String(body.qrImageDataUrl || '').trim();
      const check = validateQrImageDataUrl(rawDataUrl);
      if (!check.ok) {
        return res.status(400).json({ ok: false, error: check.error });
      }
      qrMode = 'custom';
      qrMime = check.mime;
      qrBase64 = check.buffer.toString('base64');
    } else if (requestedQrMode === 'reuse') {
      const reuseId = String(body.reuseLinkId || '').trim().toUpperCase();
      const src = reuseId ? await findSpecialPaymentLinkById(reuseId) : null;
      if (!src || src.qrMode !== 'custom' || !src.qrBase64) {
        return res.status(400).json({ ok: false, error: 'Selected custom QR template could not be found.' });
      }
      qrMode = 'custom';
      qrMime = src.qrMime;
      qrBase64 = src.qrBase64;
    }

    const now = nowStr();
    const rec: SpecialPaymentLinkRecord = {
      id: allocateSpecialLinkId(),
      amount: Number(amount.toFixed(2)),
      reasonType,
      reasonTitle,
      reasonText,
      walletCredit,
      qrMode,
      qrLabel,
      qrNote,
      qrMime,
      qrBase64,
      upiId,
      targetUserId,
      active: true,
      createdAt: now,
      updatedAt: now,
    };

    await saveSpecialPaymentLinkRecord(rec);
    return res.json({
      ok: true,
      link: {
        ...rec,
        qrBase64: undefined,
        hasCustomQr: rec.qrMode === 'custom' && Boolean(rec.qrBase64),
        qrImageUrl: `/api/special-payment/${encodeURIComponent(rec.id)}/qr-image?v=${encodeURIComponent(rec.updatedAt)}`,
      },
    });
  });

  router.post('/api/special-links/:id/toggle', requireAdmin, async (req, res) => {
    const existing = await findSpecialPaymentLinkById(req.params.id);
    if (!existing) {
      return res.status(404).json({ ok: false, error: 'Special payment link not found.' });
    }
    const nextActive = typeof req.body?.active === 'boolean' ? req.body.active : !existing.active;
    const updated: SpecialPaymentLinkRecord = {
      ...existing,
      active: nextActive,
      updatedAt: nowStr(),
    };
    await saveSpecialPaymentLinkRecord(updated);
    return res.json({ ok: true, id: updated.id, active: updated.active });
  });

  // Gift Codes
  router.get('/api/giftcodes', requireAdmin, (_req, res) => {
    return res.json({ ok: true, giftCodes });
  });

  router.post('/api/giftcodes', requireAdmin, (req, res) => {
    const code = String(req.body?.code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    const amount = Number(req.body?.amount || 0);
    const maxUses = Number(req.body?.maxUses || 1);
    if (code.length < 4 || !Number.isFinite(amount) || amount <= 0 || !Number.isInteger(maxUses) || maxUses < 1) {
      return res.status(400).json({ ok: false, error: 'Code (4+ alphanumeric chars), positive amount, and max uses >= 1 are required.' });
    }
    if (giftCodes.some((g) => g.code === code)) {
      return res.status(409).json({ ok: false, error: 'Gift code already exists.' });
    }
    const record = {
      code,
      amount: Number(amount.toFixed(2)),
      maxUses,
      usedCount: 0,
      active: true,
      createdAt: nowStr(),
    };
    giftCodes.unshift(record);
    persistStoreToDisk();
    return res.json({ ok: true, giftCode: record });
  });

  router.delete('/api/giftcodes/:code', requireAdmin, (req, res) => {
    const idx = giftCodes.findIndex((g) => g.code === req.params.code);
    if (idx === -1) return res.status(404).json({ ok: false, error: 'Gift code not found.' });
    giftCodes.splice(idx, 1);
    persistStoreToDisk();
    return res.json({ ok: true });
  });

  // Deposit QR Code Management
  router.get('/api/deposit-qr', requireAdmin, (_req, res) => {
    const ver = siteSettings.depositQrUpdatedAt || 'default';
    return res.json({
      ok: true,
      qrImageUrl: `/api/deposit/qr-image?v=${encodeURIComponent(ver)}`,
      qrLabel: siteSettings.depositQrLabel || 'All Win Official Payment QR',
      qrNote:
        siteSettings.depositQrNote ||
        'Scan QR using GPay, PhonePe, Paytm or any UPI app, then enter your 12-digit UTR within 5 minutes.',
      hasCustomQr: Boolean(siteSettings.depositQrHasCustom),
      updatedAt: siteSettings.depositQrUpdatedAt || '',
    });
  });

  router.post('/api/deposit-qr', requireAdmin, (req, res) => {
    const imageDataUrl = typeof req.body?.imageDataUrl === 'string' ? req.body.imageDataUrl.trim() : '';
    const qrLabel = typeof req.body?.qrLabel === 'string' ? req.body.qrLabel.trim().slice(0, 80) : '';
    const qrNote = typeof req.body?.qrNote === 'string' ? req.body.qrNote.trim().slice(0, 240) : '';

    if (imageDataUrl) {
      const validated = validateQrImageDataUrl(imageDataUrl);
      if (!validated.ok) {
        return res.status(400).json({ ok: false, error: validated.error });
      }
      saveDepositQrBinary(validated.buffer, validated.mime, qrLabel || undefined, qrNote);
    } else {
      if (qrLabel) siteSettings.depositQrLabel = qrLabel;
      if (typeof req.body?.qrNote === 'string') siteSettings.depositQrNote = qrNote;
      siteSettings.depositQrUpdatedAt = String(Date.now());
      persistStoreToDisk();
    }

    const ver = siteSettings.depositQrUpdatedAt || String(Date.now());
    return res.json({
      ok: true,
      qrImageUrl: `/api/deposit/qr-image?v=${encodeURIComponent(ver)}`,
      qrLabel: siteSettings.depositQrLabel,
      qrNote: siteSettings.depositQrNote,
      hasCustomQr: Boolean(siteSettings.depositQrHasCustom),
      updatedAt: ver,
    });
  });

  router.delete('/api/deposit-qr', requireAdmin, (_req, res) => {
    clearDepositQrBinary();
    const ver = siteSettings.depositQrUpdatedAt || String(Date.now());
    return res.json({
      ok: true,
      qrImageUrl: `/api/deposit/qr-image?v=${encodeURIComponent(ver)}`,
      hasCustomQr: false,
    });
  });

  // Customer Support Tickets Management
  router.get('/api/tickets', requireAdmin, (req, res) => {
    const statusFilter = String(req.query.status || 'all').toLowerCase();
    const q = String(req.query.q || '').trim().toLowerCase();

    let list = [...supportTickets];
    if (statusFilter !== 'all' && ALLOWED_TICKET_STATUSES.includes(statusFilter as TicketStatus)) {
      list = list.filter((t) => t.status === statusFilter);
    }
    if (q) {
      list = list.filter(
        (t) =>
          t.id.toLowerCase().includes(q) ||
          t.mobile.toLowerCase().includes(q) ||
          t.nickName.toLowerCase().includes(q) ||
          t.subject.toLowerCase().includes(q) ||
          t.referenceId.toLowerCase().includes(q)
      );
    }

    const counts = {
      total: supportTickets.length,
      open: supportTickets.filter((t) => t.status === 'open').length,
      inProgress: supportTickets.filter((t) => t.status === 'in_progress').length,
      resolved: supportTickets.filter((t) => t.status === 'resolved').length,
      closed: supportTickets.filter((t) => t.status === 'closed').length,
      unread: supportTickets.filter((t) => t.unreadByAdmin).length,
    };

    const sorted = sortSupportTicketsQueue(list, true);

    const enriched = sorted.map((t) => {
      const u = t.userId ? usersById.get(t.userId) : undefined;
      return {
        ...t,
        userWithdrawLocked: Boolean(u?.withdrawLocked),
        userWithdrawLockReason: u?.withdrawLockReason || '',
        userLiveChatAllowed: isUserLiveChatAllowed(u),
      };
    });

    return res.json({ ok: true, tickets: enriched, counts });
  });

  router.post('/api/tickets/:id/reply', requireAdmin, async (req, res) => {
    const admin: AdminAccount = (req as any).admin;
    const ticket = supportTickets.find((t) => t.id === req.params.id);
    if (!ticket) return res.status(404).json({ ok: false, error: 'Support ticket not found.' });

    const text = String(req.body?.message || '').trim().slice(0, 2000);
    const nextStatus = String(req.body?.status || '').trim().toLowerCase() as TicketStatus;
    if (text.length < 1) {
      return res.status(400).json({ ok: false, error: 'Please enter a reply message.' });
    }

    const now = nowStr();
    markMessagesSeen(ticket.messages, 'admin', now);
    ticket.messages.push({
      id: `MSG-${Date.now()}`,
      sender: 'admin',
      senderName: admin.displayName || 'All Win Support',
      text,
      seenByAdmin: true,
      seenByAdminAt: now,
      seenByUser: false,
      createdAt: now,
    });
    ticket.unreadByAdmin = false;
    if (ALLOWED_TICKET_STATUSES.includes(nextStatus)) {
      ticket.status = nextStatus;
    } else if (ticket.status === 'open') {
      ticket.status = 'in_progress';
    }
    ticket.updatedAt = now;
    persistStoreToDisk();
    await flushSqlSync().catch(() => {});

    return res.json({ ok: true, ticket });
  });

  router.post('/api/tickets/:id/seen', requireAdmin, async (req, res) => {
    const ticket = supportTickets.find((t) => t.id === req.params.id);
    if (!ticket) return res.status(404).json({ ok: false, error: 'Support ticket not found.' });
    const now = nowStr();
    const msgChanged = markMessagesSeen(ticket.messages, 'admin', now);
    const unreadChanged = Boolean(ticket.unreadByAdmin);
    if (msgChanged || unreadChanged) {
      ticket.unreadByAdmin = false;
      persistStoreToDisk();
      await flushSqlSync().catch(() => {});
    }
    return res.json({ ok: true, changed: msgChanged || unreadChanged, ticket });
  });

  router.post('/api/tickets/:id/messages/:msgId/edit', requireAdmin, async (req, res) => {
    const ticket = supportTickets.find((t) => t.id === req.params.id);
    if (!ticket) return res.status(404).json({ ok: false, error: 'Support ticket not found.' });
    const msg = (ticket.messages || []).find((m) => m.id === req.params.msgId);
    if (!msg) return res.status(404).json({ ok: false, error: 'Message not found.' });
    if (msg.sender !== 'admin') {
      return res.status(403).json({ ok: false, error: 'Only admin support messages can be edited.' });
    }
    const text = String(req.body?.message ?? req.body?.text ?? '').trim().slice(0, 2000);
    if (text.length < 1) {
      return res.status(400).json({ ok: false, error: 'Edited message cannot be empty.' });
    }
    const now = nowStr();
    msg.text = text;
    msg.editedAt = now;
    ticket.unreadByAdmin = false;
    ticket.updatedAt = now;
    persistStoreToDisk();
    await flushSqlSync().catch(() => {});
    return res.json({ ok: true, ticket });
  });

  router.post('/api/tickets/:id/status', requireAdmin, async (req, res) => {
    const ticket = supportTickets.find((t) => t.id === req.params.id);
    if (!ticket) return res.status(404).json({ ok: false, error: 'Support ticket not found.' });
    const nextStatus = String(req.body?.status || '').trim().toLowerCase() as TicketStatus;
    if (!ALLOWED_TICKET_STATUSES.includes(nextStatus)) {
      return res.status(400).json({ ok: false, error: 'Invalid ticket status.' });
    }
    const now = nowStr();
    markMessagesSeen(ticket.messages, 'admin', now);
    ticket.status = nextStatus;
    ticket.unreadByAdmin = false;
    ticket.updatedAt = now;
    persistStoreToDisk();
    await flushSqlSync().catch(() => {});
    return res.json({ ok: true, ticket });
  });

  // Live Chat Management
  router.get('/api/live-chat', requireAdmin, async (_req, res) => {
    if (expireStaleLiveChatSessions()) persistStoreToDisk();
    const ordered = sortLiveChatSessionsQueue(liveChatSessions, true);
    const slice = ordered.slice(0, 120);
    const activeIds = slice.filter((s) => s.status === 'active').map((s) => s.id);
    const typingMap = await getLiveChatTypingMapFromSql(activeIds);
    const counts = {
      pendingAdmin: liveChatSessions.filter((s) => s.status === 'pending_admin').length,
      pendingUser: liveChatSessions.filter((s) => s.status === 'pending_user').length,
      active: liveChatSessions.filter((s) => s.status === 'active').length,
      unread: liveChatSessions.filter((s) => s.unreadByAdmin || s.status === 'pending_admin').length,
    };
    return res.json({
      ok: true,
      globalEnabled: Boolean(siteSettings.liveChatEnabled),
      counts,
      sessions: slice.map((s) =>
        serializeLiveChatSession(s, { audience: 'admin', typingRecord: typingMap.get(s.id) || null })
      ),
    });
  });

  router.get('/api/live-chat/:id', requireAdmin, async (req, res) => {
    if (expireStaleLiveChatSessions()) persistStoreToDisk();
    const session = liveChatSessions.find((s) => s.id === req.params.id);
    if (!session) return res.status(404).json({ ok: false, error: 'Live chat session not found.' });
    if (req.query.markRead !== '0') {
      const seenChanged = markMessagesSeen(session.messages, 'admin', nowStr());
      if (session.unreadByAdmin || seenChanged) {
        session.unreadByAdmin = false;
        await persistLiveChatSessionNow(session);
        persistStoreToDisk();
      }
    }
    const typingMap = session.status === 'active' ? await getLiveChatTypingMapFromSql([session.id]) : new Map();
    return res.json({
      ok: true,
      session: serializeLiveChatSession(session, {
        audience: 'admin',
        typingRecord: typingMap.get(session.id) || null,
      }),
    });
  });

  router.post('/api/live-chat/settings', requireAdmin, async (req, res) => {
    siteSettings.liveChatEnabled = Boolean(req.body?.enabled);
    persistStoreToDisk();
    await flushSqlSync().catch(() => {});
    return res.json({ ok: true, globalEnabled: Boolean(siteSettings.liveChatEnabled) });
  });

  router.post('/api/live-chat/invite', requireAdmin, async (req, res) => {
    const admin: AdminAccount = (req as any).admin;
    if (expireStaleLiveChatSessions()) persistStoreToDisk();

    const rawUserId = Number(req.body?.userId);
    const rawMobile = String(req.body?.mobile || '').trim();
    const user =
      Number.isFinite(rawUserId) && rawUserId > 0
        ? usersById.get(rawUserId)
        : rawMobile
          ? usersByMobile.get(rawMobile) || Array.from(usersById.values()).find((u) => u.mobile.endsWith(rawMobile))
          : undefined;
    if (!user) return res.status(404).json({ ok: false, error: 'User not found.' });

    const executiveName = admin.displayName || 'Customer Executive';
    const subject =
      String(req.body?.subject || '').trim().slice(0, 140) || 'Account & Withdrawal Verification Support';
    const note = String(req.body?.note || '').trim().slice(0, 500);

    // Inviting a user automatically allows live chat access for that user
    user.liveChatAllowed = true;

    const existingActive = liveChatSessions.find((s) => s.userId === user.id && s.status === 'active');
    if (existingActive) {
      persistStoreToDisk();
      await flushSqlSync().catch(() => {});
      return res.json({ ok: true, alreadyActive: true, session: serializeLiveChatSession(existingActive) });
    }

    const waitingUserReq = liveChatSessions.find((s) => s.userId === user.id && s.status === 'pending_admin');
    if (waitingUserReq) {
      const now = nowStr();
      waitingUserReq.status = 'active';
      waitingUserReq.executiveName = executiveName;
      waitingUserReq.acceptedAt = now;
      waitingUserReq.unreadByAdmin = false;
      waitingUserReq.unreadByUser = true;
      waitingUserReq.updatedAt = now;
      waitingUserReq.messages.push({
        id: `LCM-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        sender: 'system',
        senderName: executiveName,
        text: `${executiveName} joined the live chat. You can now chat and share screenshots.`,
        createdAt: now,
      });
      await persistLiveChatSessionNow(waitingUserReq);
      persistStoreToDisk();
      await flushSqlSync().catch(() => {});
      return res.json({ ok: true, acceptedWaitingRequest: true, session: serializeLiveChatSession(waitingUserReq) });
    }

    const now = nowStr();
    for (const s of liveChatSessions) {
      if (s.userId === user.id && s.status === 'pending_user') {
        s.status = 'expired';
        s.endedAt = now;
        s.updatedAt = now;
        await persistLiveChatSessionNow(s);
      }
    }

    const expiresAtMs = createAdminLiveChatInviteWindow();
    const session: LiveChatSessionRecord = {
      id: allocateLiveChatId(),
      userId: user.id,
      mobile: user.mobile,
      nickName: user.nickName,
      initiatedBy: 'admin',
      status: 'pending_user',
      executiveName,
      subject,
      expiresAtMs,
      acceptedAt: '',
      endedAt: '',
      unreadByAdmin: false,
      unreadByUser: true,
      messages: [
        {
          id: `LCM-${Date.now()}`,
          sender: 'system',
          senderName: executiveName,
          text:
            note ||
            `${executiveName} invited you to a Live Support Chat regarding "${subject}". Please accept within 5 minutes.`,
          createdAt: now,
        },
      ],
      createdAt: now,
      updatedAt: now,
    };
    liveChatSessions.unshift(session);
    await persistLiveChatSessionNow(session);
    persistStoreToDisk();
    await flushSqlSync().catch(() => {});
    return res.json({ ok: true, session: serializeLiveChatSession(session) });
  });

  router.post('/api/live-chat/:id/accept', requireAdmin, async (req, res) => {
    const admin: AdminAccount = (req as any).admin;
    if (expireStaleLiveChatSessions()) persistStoreToDisk();
    const session = liveChatSessions.find((s) => s.id === req.params.id);
    if (!session) return res.status(404).json({ ok: false, error: 'Live chat session not found.' });
    if (session.status === 'active') {
      return res.json({ ok: true, session: serializeLiveChatSession(session) });
    }
    if (session.status !== 'pending_admin') {
      return res.status(409).json({ ok: false, error: `Cannot accept session in "${session.status}" state.` });
    }
    const now = nowStr();
    const executiveName = admin.displayName || 'Customer Executive';
    session.status = 'active';
    session.executiveName = executiveName;
    session.acceptedAt = now;
    session.unreadByAdmin = false;
    session.unreadByUser = true;
    session.updatedAt = now;
    markMessagesSeen(session.messages, 'admin', now);
    session.messages.push({
      id: `LCM-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      sender: 'system',
      senderName: executiveName,
      text: `${executiveName} accepted your request and joined the live chat.`,
      createdAt: now,
    });
    await persistLiveChatSessionNow(session);
    persistStoreToDisk();
    return res.json({ ok: true, session: serializeLiveChatSession(session) });
  });

  router.post('/api/live-chat/:id/decline', requireAdmin, async (req, res) => {
    const admin: AdminAccount = (req as any).admin;
    const session = liveChatSessions.find((s) => s.id === req.params.id);
    if (!session) return res.status(404).json({ ok: false, error: 'Live chat session not found.' });
    if (session.status !== 'pending_admin' && session.status !== 'pending_user') {
      return res.status(409).json({ ok: false, error: `Cannot decline session in "${session.status}" state.` });
    }
    const now = nowStr();
    const executiveName = admin.displayName || 'Customer Executive';
    session.status = 'rejected';
    session.endedAt = now;
    session.unreadByAdmin = false;
    session.unreadByUser = true;
    session.updatedAt = now;
    session.messages.push({
      id: `LCM-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      sender: 'system',
      senderName: executiveName,
      text: `${executiveName} is currently unavailable and declined the live chat request.`,
      createdAt: now,
    });
    await persistLiveChatSessionNow(session);
    persistStoreToDisk();
    return res.json({ ok: true, session: serializeLiveChatSession(session) });
  });

  router.post('/api/live-chat/:id/typing', requireAdmin, async (req, res) => {
    const admin: AdminAccount = (req as any).admin;
    const session = liveChatSessions.find((s) => s.id === req.params.id);
    if (!session) return res.status(404).json({ ok: false, error: 'Live chat session not found.' });
    if (session.status !== 'active') {
      return res.json({ ok: true, active: false });
    }
    const typing = Boolean(req.body?.typing);
    const execName = admin.displayName || session.executiveName || 'Customer Executive';
    setLiveChatTypingMemory(session.id, 'admin', typing, execName);
    await upsertLiveChatTypingInSql(session.id, 'admin', typing, execName);
    return res.json({ ok: true, typing });
  });

  router.post('/api/live-chat/:id/message', requireAdmin, async (req, res) => {
    const admin: AdminAccount = (req as any).admin;
    const session = liveChatSessions.find((s) => s.id === req.params.id);
    if (!session) return res.status(404).json({ ok: false, error: 'Live chat session not found.' });
    const result = await appendLiveChatMessage(session, {
      sender: 'admin',
      senderName: admin.displayName || 'Customer Executive',
      text: req.body?.text ?? req.body?.message,
      imageDataUrl: req.body?.imageDataUrl,
    });
    if (!result.ok) {
      return res.status(result.status).json({ ok: false, error: result.error });
    }
    return res.json({ ok: true, session: serializeLiveChatSession(result.session) });
  });

  router.post('/api/live-chat/:id/messages/:msgId/edit', requireAdmin, async (req, res) => {
    const session = liveChatSessions.find((s) => s.id === req.params.id);
    if (!session) return res.status(404).json({ ok: false, error: 'Live chat session not found.' });
    const msg = (session.messages || []).find((m) => m.id === req.params.msgId);
    if (!msg) return res.status(404).json({ ok: false, error: 'Message not found.' });
    if (msg.sender !== 'admin') {
      return res.status(403).json({ ok: false, error: 'Only admin executive messages can be edited.' });
    }
    const text = String(req.body?.message ?? req.body?.text ?? '').trim().slice(0, 2000);
    if (text.length < 1 && !msg.imageId) {
      return res.status(400).json({ ok: false, error: 'Edited message cannot be empty.' });
    }
    const now = nowStr();
    msg.text = text;
    msg.editedAt = now;
    session.updatedAt = now;
    session.unreadByUser = true;
    await persistLiveChatSessionNow(session);
    await flushSqlSync().catch(() => {});
    return res.json({ ok: true, session: serializeLiveChatSession(session) });
  });

  router.post('/api/live-chat/:id/end', requireAdmin, async (req, res) => {
    const admin: AdminAccount = (req as any).admin;
    const session = liveChatSessions.find((s) => s.id === req.params.id);
    if (!session) return res.status(404).json({ ok: false, error: 'Live chat session not found.' });
    if (session.status === 'closed' || session.status === 'rejected' || session.status === 'expired') {
      return res.json({ ok: true, session: serializeLiveChatSession(session) });
    }
    const now = nowStr();
    const executiveName = admin.displayName || 'Customer Executive';
    session.status = 'closed';
    session.endedAt = now;
    session.unreadByAdmin = false;
    session.unreadByUser = false;
    session.updatedAt = now;
    session.messages.push({
      id: `LCM-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      sender: 'system',
      senderName: executiveName,
      text: `Live chat closed by ${executiveName}.`,
      createdAt: now,
    });
    await persistLiveChatSessionNow(session);
    persistStoreToDisk();
    return res.json({ ok: true, session: serializeLiveChatSession(session) });
  });

  // VIP Rewards & Welcome Bonus Configuration
  router.get('/api/vip-rewards', requireAdmin, (_req, res) => {
    return res.json({
      ok: true,
      welcomeBonusAmount: siteSettings.welcomeBonusAmount,
      welcomeBonusRequiresDeposit: siteSettings.welcomeBonusRequiresDeposit,
      tiers: vipRewardTiers,
    });
  });

  router.post('/api/vip-rewards', requireAdmin, (req, res) => {
    const body = req.body || {};

    if (body.welcomeBonusAmount !== undefined) {
      const wb = Number(body.welcomeBonusAmount);
      if (!Number.isFinite(wb) || wb < 0 || wb > 100000) {
        return res.status(400).json({ ok: false, error: 'Welcome bonus must be between ₹0 and ₹100,000.' });
      }
      siteSettings.welcomeBonusAmount = Number(wb.toFixed(2));
    }

    if (typeof body.welcomeBonusRequiresDeposit === 'boolean') {
      siteSettings.welcomeBonusRequiresDeposit = body.welcomeBonusRequiresDeposit;
    }

    if (body.tiers !== undefined) {
      const validated = validateVipTiers(body.tiers);
      if (!validated.ok) {
        return res.status(400).json({ ok: false, error: validated.error });
      }
      vipRewardTiers.splice(0, vipRewardTiers.length, ...validated.tiers);
    }

    persistStoreToDisk();
    return res.json({
      ok: true,
      welcomeBonusAmount: siteSettings.welcomeBonusAmount,
      welcomeBonusRequiresDeposit: siteSettings.welcomeBonusRequiresDeposit,
      tiers: vipRewardTiers,
    });
  });

  router.post('/api/vip-rewards/reset', requireAdmin, (_req, res) => {
    siteSettings.welcomeBonusAmount = DEFAULT_WELCOME_BONUS;
    siteSettings.welcomeBonusRequiresDeposit = true;
    vipRewardTiers.splice(0, vipRewardTiers.length, ...cloneDefaultVipTiers());
    persistStoreToDisk();
    return res.json({
      ok: true,
      welcomeBonusAmount: siteSettings.welcomeBonusAmount,
      welcomeBonusRequiresDeposit: siteSettings.welcomeBonusRequiresDeposit,
      tiers: vipRewardTiers,
    });
  });

  // Site Settings & Admin Password
  router.get('/api/settings', requireAdmin, (_req, res) => {
    return res.json({ ok: true, settings: siteSettings });
  });

  router.post('/api/settings', requireAdmin, async (req, res) => {
    const body = req.body || {};
    const validated = validatePlatformSettingsUpdate(body, siteSettings);
    if (!validated.ok) {
      return res.status(400).json({ ok: false, error: validated.error });
    }
    Object.assign(siteSettings, validated.updates);
    persistStoreToDisk();
    await flushSqlSync().catch(() => {});
    return res.json({ ok: true, settings: siteSettings });
  });

  router.post('/api/password', requireAdmin, (req, res) => {
    const admin: AdminAccount = (req as any).admin;
    const currentPassword = String(req.body?.currentPassword || '');
    const newPassword = String(req.body?.newPassword || '');
    if (md5Hash(currentPassword) !== admin.passwordHash) {
      return res.status(400).json({ ok: false, error: 'Current password is incorrect.' });
    }
    if (newPassword.length < 4) {
      return res.status(400).json({ ok: false, error: 'New password must be at least 4 characters.' });
    }
    admin.passwordHash = md5Hash(newPassword);
    persistStoreToDisk();
    return res.json({ ok: true, message: 'Password updated successfully.' });
  });

  // Cloud Firestore Sync snapshot export & hydrate endpoints
  router.get('/api/sync/export', requireAdmin, (_req, res) => {
    settleAllPendingBets();
    return res.json({
      ok: true,
      snapshot: {
        users: Array.from(usersById.values()).map((u) => ({
          id: u.id,
          mobile: u.mobile,
          nickName: u.nickName,
          owncode: u.owncode,
          invitecode: u.invitecode,
          balance: u.balance,
          vipLevel: u.vipLevel,
          vipExp: u.vipExp,
          status: u.status,
          createdate: u.createdate,
        })),
        transactions,
        giftCodes,
        wingoOverrides: Array.from(wingoOverrides.entries()).map(([key, digit]) => {
          const [typeIdStr, issueNumber] = key.split(':');
          return {
            id: `${typeIdStr}_${issueNumber}`,
            typeId: Number(typeIdStr),
            issueNumber,
            digit,
          };
        }),
        siteSettings,
      },
    });
  });

  router.post('/api/sync/import', requireAdmin, (req, res) => {
    const body = req.body || {};
    let importedCount = 0;

    if (Array.isArray(body.users)) {
      for (const u of body.users) {
        const numericId = Number(u.numericId || u.id);
        const mobile = String(u.mobile || '').replace(/\D/g, '');
        if (!numericId || mobile.length < 7) continue;
        const existing = usersById.get(numericId);
        if (existing) {
          existing.nickName = String(u.nickName || existing.nickName);
          existing.balance = Number(u.balance ?? existing.balance);
          existing.vipLevel = Number(u.vipLevel ?? existing.vipLevel);
          existing.vipExp = Number(u.vipExp ?? existing.vipExp);
          existing.status = u.status === 0 ? 0 : 1;
        } else {
          const created: UserAccount = {
            id: numericId,
            mobile,
            password: 'password123',
            nickName: String(u.nickName || `Member${numericId}`),
            owncode: String(u.owncode || `86783${numericId}3`),
            invitecode: String(u.invitecode || '86783100013'),
            balance: Number(u.balance ?? 0),
            lockedWelcomeBonus: Number(u.lockedWelcomeBonus ?? 0),
            hasDeposited: u.hasDeposited !== false,
            vipLevel: Number(u.vipLevel ?? 1),
            vipExp: Number(u.vipExp ?? 0),
            claimedVipRewards: [],
            vipRecords: [],
            userPhoto: String((numericId % 5) + 1),
            status: u.status === 0 ? 0 : 1,
            createdate: nowStr(),
            lastLogin: nowStr(),
            token: '',
          };
          created.token = createMockJwt({ id: created.id, mobile: created.mobile, status: created.status, codechorkamukala: created.nickName });
          usersById.set(created.id, created);
          usersByMobile.set(created.mobile, created);
        }
        importedCount++;
      }
    }

    if (Array.isArray(body.transactions)) {
      for (const t of body.transactions) {
        const id = String(t.orderId || t.id || '').trim();
        if (!id) continue;
        const existing = transactions.find((x) => x.id === id);
        if (existing) {
          if (t.status === 'pending' || t.status === 'approved' || t.status === 'rejected') {
            existing.status = t.status;
          }
        } else {
          const rec: TransactionRecord = {
            id,
            type: t.type === 'withdrawal' ? 'withdrawal' : 'deposit',
            userId: Number(t.userId || 10001),
            mobile: String(t.mobile || '9876543210'),
            amount: Number(t.amount || 0),
            channel: String(t.channel || 'UPI Pay'),
            reference: String(t.reference || id),
            status: t.status === 'approved' || t.status === 'rejected' ? t.status : 'pending',
            createdAt: nowStr(),
            updatedAt: nowStr(),
          };
          transactions.unshift(rec);
        }
        importedCount++;
      }
    }

    if (Array.isArray(body.giftCodes)) {
      for (const g of body.giftCodes) {
        const code = String(g.code || '').trim().toUpperCase();
        if (code.length < 4) continue;
        const existing = giftCodes.find((x) => x.code === code);
        if (existing) {
          existing.amount = Number(g.amount ?? existing.amount);
          existing.maxUses = Number(g.maxUses ?? existing.maxUses);
          existing.usedCount = Number(g.usedCount ?? existing.usedCount);
          existing.active = Boolean(g.active ?? existing.active);
        } else {
          const rec: GiftCodeRecord = {
            code,
            amount: Number(g.amount || 100),
            maxUses: Number(g.maxUses || 10),
            usedCount: Number(g.usedCount || 0),
            active: g.active !== false,
            createdAt: nowStr(),
          };
          giftCodes.unshift(rec);
        }
        importedCount++;
      }
    }

    if (body.siteSettings && typeof body.siteSettings === 'object') {
      const s = body.siteSettings;
      if (typeof s.siteName === 'string' && s.siteName.trim()) siteSettings.siteName = s.siteName.trim();
      if (Number.isFinite(Number(s.usdtRate)) && Number(s.usdtRate) > 0) siteSettings.usdtRate = Number(s.usdtRate);
      if (Number.isFinite(Number(s.minDeposit)) && Number(s.minDeposit) > 0) siteSettings.minDeposit = Number(s.minDeposit);
      if (Number.isFinite(Number(s.minWithdraw)) && Number(s.minWithdraw) > 0) siteSettings.minWithdraw = Number(s.minWithdraw);
      if (typeof s.maintenanceMode === 'boolean') siteSettings.maintenanceMode = s.maintenanceMode;
      if (typeof s.telegramLink === 'string') siteSettings.telegramLink = s.telegramLink;
      if (typeof s.upiId === 'string') siteSettings.upiId = s.upiId;
      if (typeof s.usdtAddress === 'string') siteSettings.usdtAddress = s.usdtAddress;
      importedCount++;
    }

    persistStoreToDisk();
    return res.json({ ok: true, importedCount });
  });

  function expandShortSupportReply(input: string): { text: string; expanded: boolean } {
    const trimmed = input.trim();
    const low = trimmed.toLowerCase().replace(/[.!?]+$/g, '').replace(/\s+/g, ' ');

    // Exact / short Hinglish & English customer-support intent templates
    const templates: Array<[RegExp, string]> = [
      [
        /^(wait|ruko|please wait|thoda wait|wait kro|wait karo|wait karo bhai|wait pls|plz wait|wait kr|wait kijiye)$/,
        'Thank you for your patience. Our support team is currently checking your request—please wait a few minutes and we will update you shortly.',
      ],
      [
        /^(check|checking|check kr rhe|check kr rha|check kar rahe|check kar raha|checking now|wait check|check kr rhe h|check kar rahe hai|check kr rhe hai|checking your account|check karke batata|check karke batate)$/,
        'Thank you for reaching out to All Win Support. We are currently checking your account details and will share an update with you shortly. Please stay tuned.',
      ],
      [
        /^(utr|utr do|utr bhejo|utr send|utr number do|send utr|utr number|share utr|please send utr)$/,
        'Thank you for contacting All Win Support. To help us verify your deposit quickly, please share your 12-digit UTR / transaction reference number along with the payment screenshot.',
      ],
      [
        /^(ss|ss do|ss bhejo|screenshot|screenshot do|screenshot bhejo|send ss|send screenshot|share screenshot|photo bhejo|proof bhejo|proof do)$/,
        'Thank you for your message. To resolve your issue as quickly as possible, please share a clear screenshot / proof of the transaction or error in this chat.',
      ],
      [
        /^(done|ho gaya|ho gya|kar diya|kr diya|complete|completed|resolved|fixed|ok done|done sir)$/,
        'Great news! Your request has been successfully processed and completed. Please check your account and let us know if you need any further assistance.',
      ],
      [
        /^(approved|approve|approve kr diya|approve kar diya|deposit approved|withdrawal approved|wdr approved|credit ho gaya|paise add ho gaye|paisa aa gaya)$/,
        'We are happy to inform you that your request has been approved and processed. Please refresh your account to see the updated balance. Thank you for choosing All Win!',
      ],
      [
        /^(reject|rejected|reject kr diya|reject kar diya|nahi hua|wrong utr|invalid utr|galat utr)$/,
        'We checked your submission and unfortunately we could not verify the details provided, so the request was rejected. Please re-check your UTR / transaction details and submit a valid screenshot for assistance.',
      ],
      [
        /^(bank|bank detail|bank details|bank galat|wrong bank|ifsc galat|account no galat|check bank)$/,
        'Please double-check your linked bank account number, account holder name, and IFSC code to make sure they are correct. Once verified, let us know and our team will assist you further.',
      ],
      [
        /^(lock|locked|withdraw lock|withdrawal lock|account lock|verify|verification|verify kro|verify karo|kyc)$/,
        'For your account security, your withdrawal is currently under verification review. Please complete the requested verification details and reply here so our team can assist you in unlocking it quickly.',
      ],
      [
        /^(time lagega|thoda time|24 hour|24 hours|15 min|30 min|5 min|soon|jald hi|jaldi)$/,
        'Your request is actively being processed by our team. It may take a short while to reflect in your account. Thank you for your patience—we will notify you as soon as it is updated.',
      ],
      [
        /^(hi|hello|hey|namaste|good morning|good evening|good afternoon)$/,
        'Hello! Welcome to All Win 24/7 Customer Support. How may I assist you today? Please share your issue or order/UTR number so we can help you quickly.',
      ],
      [
        /^(thanks|thank you|thx|tnx|dhanyawad|shukriya|ok|okay|ok sir)$/,
        'Thank you for contacting All Win Support! Please let us know if there is anything else we can help you with. Have a great day ahead!',
      ],
      [
        /^(sorry|sory|maaf|apologize|issue|problem|glitch|error)$/,
        'We sincerely apologize for the inconvenience caused. Our technical team is looking into this issue with priority to resolve it as soon as possible. Thank you for your patience.',
      ],
    ];

    for (const [pattern, reply] of templates) {
      if (pattern.test(low)) {
        return { text: reply, expanded: true };
      }
    }

    // Also expand very short 1-5 word phrases containing key support words
    const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
    if (wordCount <= 6) {
      if (/\b(utr|ref|reference)\b/i.test(low)) {
        return {
          text: `${trimmed.charAt(0).toUpperCase() + trimmed.slice(1).replace(/[.!?]*$/, '')}. Please share your exact 12-digit UTR / reference number so our team can verify it right away.`,
          expanded: true,
        };
      }
      if (/\b(ss|screenshot|photo|image|proof)\b/i.test(low)) {
        return {
          text: `${trimmed.charAt(0).toUpperCase() + trimmed.slice(1).replace(/[.!?]*$/, '')}. Kindly attach a clear screenshot here so we can review and assist you immediately.`,
          expanded: true,
        };
      }
      if (/\b(wait|ruko|hold|check|checking)\b/i.test(low)) {
        return {
          text: `Thank you for your patience. ${trimmed.charAt(0).toUpperCase() + trimmed.slice(1).replace(/[.!?]*$/, '')} — we will update you as soon as possible.`,
          expanded: true,
        };
      }
    }

    return { text: trimmed, expanded: false };
  }

  // Grammar, spelling & customer-support AI rewriter (optional GEMINI_API_KEY / OPENAI_API_KEY -> smart support expander -> LanguageTool fallback, links protected)
  router.post('/api/autocorrect', requireAdmin, async (req, res) => {
    const raw = String(req.body?.text || '').slice(0, 2000);
    if (!raw.trim()) {
      return res.json({ ok: true, text: '', changed: false, engine: 'local' });
    }

    const links: string[] = [];
    let masked = raw.replace(/\b((?:https?:\/\/|www\.)[^\s<>"]+)/gi, (match) => {
      const token = `AWLINKTOKEN${links.length}Z`;
      links.push(match);
      return token;
    });

    const systemPrompt =
      'You are a senior customer support executive for All Win. Rewrite the agent message so that all spelling, grammar, and missing words are corrected, AND expand short or blunt replies into a clear, polite, helpful, complete customer-support response (1-3 sentences). Keep the same language (English stays English; Hinglish stays clean polite Hinglish). Preserve placeholders like AWLINKTOKEN0Z EXACTLY unchanged. Reply ONLY with the final rewritten message.';

    let engine: 'gemini' | 'openai' | 'support-ai' | 'languagetool' | 'local' = 'local';

    // 1) Optional Gemini API (if GEMINI_API_KEY is configured in environment)
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 5500);
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\nMessage:\n${masked}` }] }],
              generationConfig: { temperature: 0.3, maxOutputTokens: 256 },
            }),
          }
        );
        clearTimeout(timer);
        if (resp.ok) {
          const data: any = await resp.json();
          const candidate = String(data?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
          const allTokensPreserved = links.every((_, idx) => candidate.includes(`AWLINKTOKEN${idx}Z`));
          if (candidate && allTokensPreserved) {
            masked = candidate.replace(/^["']|["']$/g, '').trim();
            engine = 'gemini';
          }
        }
      } catch {
        // Continue to next engine
      }
    }

    // 2) Optional OpenAI API (if OPENAI_API_KEY is configured in environment)
    const openaiKey = process.env.OPENAI_API_KEY;
    if (engine === 'local' && openaiKey) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 5500);
        const resp = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${openaiKey}`,
          },
          signal: controller.signal,
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            temperature: 0.3,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: masked },
            ],
          }),
        });
        clearTimeout(timer);
        if (resp.ok) {
          const data: any = await resp.json();
          const candidate = String(data?.choices?.[0]?.message?.content || '').trim();
          const allTokensPreserved = links.every((_, idx) => candidate.includes(`AWLINKTOKEN${idx}Z`));
          if (candidate && allTokensPreserved) {
            masked = candidate.replace(/^["']|["']$/g, '').trim();
            engine = 'openai';
          }
        }
      } catch {
        // Continue to next engine
      }
    }

    // 3) Free zero-key smart support intent expander (always works on Hinglish + English!)
    if (engine === 'local') {
      const exp = expandShortSupportReply(masked);
      if (exp.expanded) {
        masked = exp.text;
        engine = 'support-ai';
      }
    }

    // 4) Open-source LanguageTool API pass for grammar & spelling polish
    if (engine === 'local') {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 4500);
        const params = new URLSearchParams({
          text: masked,
          language: 'auto',
        });
        const resp = await fetch('https://api.languagetool.org/v2/check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: params.toString(),
          signal: controller.signal,
        });
        clearTimeout(timer);

        if (resp.ok) {
          const data: any = await resp.json();
          const matches: any[] = Array.isArray(data?.matches) ? data.matches : [];
          const applicable = matches
            .filter(
              (m) =>
                Number.isInteger(m?.offset) &&
                Number.isInteger(m?.length) &&
                Array.isArray(m?.replacements) &&
                m.replacements.length > 0 &&
                typeof m.replacements[0]?.value === 'string'
            )
            .sort((a, b) => b.offset - a.offset);

          let updated = masked;
          let lastStart = Infinity;
          for (const m of applicable) {
            const start = m.offset;
            const end = start + m.length;
            if (end > lastStart) continue;
            const slice = updated.slice(start, end);
            if (slice.includes('AWLINKTOKEN')) continue;
            updated = updated.slice(0, start) + m.replacements[0].value + updated.slice(end);
            lastStart = start;
          }
          masked = updated;
          engine = 'languagetool';
        }
      } catch {
        // Fallback gracefully to masked text if LanguageTool is unavailable
      }
    }

    let restored = masked;
    links.forEach((url, idx) => {
      restored = restored.replace(`AWLINKTOKEN${idx}Z`, url);
    });

    return res.json({
      ok: true,
      text: restored,
      changed: restored !== raw,
      engine,
    });
  });

  // Intercept /admin, /admin/, and any /admin/*.php routes BEFORE express.static so raw PHP is never leaked
  router.get(['/', '/index.php', '/dashboard.php', '/*.php'], (_req, res) => {
    res.sendFile(ADMIN_HTML);
  });

  return router;
}
