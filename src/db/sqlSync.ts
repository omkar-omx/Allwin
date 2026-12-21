import { waitUntil } from '@vercel/functions';
import { inArray, sql } from 'drizzle-orm';
import { db, isSqlConfigured } from './index.ts';
import {
  appSequences,
  aviatorState,
  bankCards,
  giftCodes as giftCodesTable,
  liveChatImages as liveChatImagesTable,
  liveChatSessions as liveChatSessionsTable,
  lotteryBets,
  redeemedGifts,
  siteSettingsTable,
  supportTickets as supportTicketsTable,
  transactions as transactionsTable,
  users as usersTable,
  vipRewardTiers as vipRewardTiersTable,
  wingoOverrides as wingoOverridesTable,
} from './schema.ts';
import type { BetRecord } from '../server/gameEngine.ts';
import type { VipRewardTier } from '../server/bonusVip.ts';
import type {
  AviatorPersistedState,
  BankCardRecord,
  GiftCodeRecord,
  LiveChatSessionRecord,
  LiveChatTypingRecord,
  SiteSettings,
  SupportTicketRecord,
  TransactionRecord,
  UserAccount,
} from '../server/store.ts';

export interface StoreSnapshot {
  nextUserId: number;
  nextTxSeq: number;
  nextBankId: number;
  nextTicketSeq: number;
  nextLiveChatSeq: number;
  users: UserAccount[];
  bets: Array<[number, BetRecord[]]>;
  bankCards: Array<[number, BankCardRecord[]]>;
  redeemedGifts: Array<[number, string[]]>;
  wingoOverrides: Array<[string, number]>;
  transactions: TransactionRecord[];
  giftCodes: GiftCodeRecord[];
  supportTickets: SupportTicketRecord[];
  liveChatSessions: LiveChatSessionRecord[];
  siteSettings: SiteSettings;
  depositQrBase64: string;
  vipRewardTiers: VipRewardTier[];
  aviatorState: AviatorPersistedState | null;
}

export interface SqlStoreBridge {
  getSnapshot: () => StoreSnapshot;
  applyHydratedSnapshot: (snapshot: Partial<StoreSnapshot>) => void;
}

let bridge: SqlStoreBridge | null = null;
let hydrated = false;
let lastHydratedAt = 0;
let loadedQrVersion = '';
let hydrationPromise: Promise<void> | null = null;
let syncInFlight: Promise<void> | null = null;
let pendingResync = false;
let siteSettingsSupportSeenReady = false;

const HYDRATE_TTL_MS = 4000;

async function ensureSiteSettingsSupportSeenColumnSql(): Promise<void> {
  if (!isSqlConfigured() || siteSettingsSupportSeenReady) return;
  try {
    await db.execute(
      sql`ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS support_seen_enabled BOOLEAN NOT NULL DEFAULT true`
    );
    siteSettingsSupportSeenReady = true;
  } catch (err) {
    console.error('Failed ensuring support_seen_enabled column:', err);
  }
}

export function registerSqlStoreBridge(nextBridge: SqlStoreBridge) {
  bridge = nextBridge;
}

export function isSqlHydrated(): boolean {
  return hydrated;
}

async function performSqlHydration(): Promise<void> {
  if (!isSqlConfigured() || !bridge) {
    hydrated = true;
    return;
  }

  try {
    await ensureSiteSettingsSupportSeenColumnSql();
    const [
      seqRows,
      userRows,
      bankRows,
      txRows,
      betRows,
      giftRows,
      redeemedRows,
      ticketRows,
      vipRows,
      settingsRows,
      overrideRows,
      aviatorRows,
      liveChatRows,
    ] = await Promise.all([
      db.select().from(appSequences),
      db.select().from(usersTable),
      db.select().from(bankCards),
      db.select().from(transactionsTable),
      db.select().from(lotteryBets),
      db.select().from(giftCodesTable),
      db.select().from(redeemedGifts),
      db.select().from(supportTicketsTable),
      db.select().from(vipRewardTiersTable),
      db
        .select({
          id: siteSettingsTable.id,
          siteName: siteSettingsTable.siteName,
          usdtRate: siteSettingsTable.usdtRate,
          minDeposit: siteSettingsTable.minDeposit,
          maxDeposit: siteSettingsTable.maxDeposit,
          minWithdraw: siteSettingsTable.minWithdraw,
          maxWithdraw: siteSettingsTable.maxWithdraw,
          aviatorMinBet: siteSettingsTable.aviatorMinBet,
          aviatorMaxBet: siteSettingsTable.aviatorMaxBet,
          lotteryMinBet: siteSettingsTable.lotteryMinBet,
          lotteryMaxBet: siteSettingsTable.lotteryMaxBet,
          wingoEnabled: siteSettingsTable.wingoEnabled,
          k3Enabled: siteSettingsTable.k3Enabled,
          d5Enabled: siteSettingsTable.d5Enabled,
          trxEnabled: siteSettingsTable.trxEnabled,
          maintenanceMode: siteSettingsTable.maintenanceMode,
          telegramLink: siteSettingsTable.telegramLink,
          upiId: siteSettingsTable.upiId,
          usdtAddress: siteSettingsTable.usdtAddress,
          depositQrLabel: siteSettingsTable.depositQrLabel,
          depositQrNote: siteSettingsTable.depositQrNote,
          depositQrMime: siteSettingsTable.depositQrMime,
          depositQrHasCustom: siteSettingsTable.depositQrHasCustom,
          depositQrUpdatedAt: siteSettingsTable.depositQrUpdatedAt,
          welcomeBonusAmount: siteSettingsTable.welcomeBonusAmount,
          welcomeBonusRequiresDeposit: siteSettingsTable.welcomeBonusRequiresDeposit,
          liveChatEnabled: siteSettingsTable.liveChatEnabled,
          supportSeenEnabled: siteSettingsTable.supportSeenEnabled,
        })
        .from(siteSettingsTable),
      db.select().from(wingoOverridesTable),
      db.select().from(aviatorState),
      db.select().from(liveChatSessionsTable),
    ]);

    if (userRows.length === 0) {
      // Fresh database: persist initial seeded records into Cloud SQL immediately
      hydrated = true;
      await writeSnapshotToSql(bridge.getSnapshot());
      return;
    }

    const hydratedUsers: UserAccount[] = userRows.map((row) => ({
      id: row.id,
      mobile: row.mobile,
      password: row.password,
      nickName: row.nickName,
      owncode: row.owncode,
      invitecode: row.invitecode,
      balance: Number(row.balance || 0),
      lockedWelcomeBonus: Number(row.lockedWelcomeBonus || 0),
      hasDeposited: Boolean(row.hasDeposited),
      vipLevel: Number(row.vipLevel || 0),
      vipExp: Number(row.vipExp || 0),
      claimedVipRewards: Array.isArray(row.claimedVipRewards) ? row.claimedVipRewards : [],
      vipRecords: Array.isArray(row.vipRecords) ? row.vipRecords : [],
      userPhoto: row.userPhoto || '1',
      status: row.status === 0 ? 0 : 1,
      withdrawLocked: Boolean(row.withdrawLocked),
      withdrawLockReason: row.withdrawLockReason || '',
      liveChatAllowed: Boolean(row.liveChatAllowed),
      createdate: row.createdate || '',
      lastLogin: row.lastLogin || '',
      token: row.token || '',
    }));

    const bankMap = new Map<number, BankCardRecord[]>();
    for (const b of bankRows) {
      const list = bankMap.get(b.userId) || [];
      list.push({
        bid: b.bid,
        userId: b.userId,
        withType: b.withType === 3 ? 3 : 1,
        bankId: b.bankId,
        bankName: b.bankName,
        beneficiaryName: b.beneficiaryName,
        accountNo: b.accountNo,
        ifsCode: b.ifsCode,
        mobileNo: b.mobileNo,
        email: b.email,
        createdAt: b.createdAt,
      });
      bankMap.set(b.userId, list);
    }

    const betMap = new Map<number, BetRecord[]>();
    for (const b of betRows) {
      const list = betMap.get(b.userId) || [];
      const full = b.payload as unknown as BetRecord;
      if (full && typeof full.orderNumber === 'string') {
        list.push(full);
      }
      betMap.set(b.userId, list);
    }

    const redeemedMap = new Map<number, string[]>();
    for (const r of redeemedRows) {
      const list = redeemedMap.get(r.userId) || [];
      if (!list.includes(r.code)) list.push(r.code);
      redeemedMap.set(r.userId, list);
    }

    const hydratedTransactions: TransactionRecord[] = txRows.map((t) => ({
      id: t.id,
      type: t.type === 'withdrawal' ? 'withdrawal' : 'deposit',
      userId: t.userId,
      mobile: t.mobile,
      amount: Number(t.amount || 0),
      channel: t.channel,
      reference: t.reference,
      status:
        t.status === 'approved' ? 'approved' : t.status === 'rejected' ? 'rejected' : 'pending',
      createdAt: t.createdAt,
      updatedAt: t.updatedAt,
    }));

    const hydratedGifts: GiftCodeRecord[] = giftRows.map((g) => ({
      code: g.code,
      amount: Number(g.amount || 0),
      maxUses: g.maxUses,
      usedCount: g.usedCount,
      active: Boolean(g.active),
      createdAt: g.createdAt,
    }));

    const hydratedTickets: SupportTicketRecord[] = ticketRows.map((t) => ({
      id: t.id,
      userId: t.userId ?? null,
      mobile: t.mobile,
      nickName: t.nickName,
      category: t.category as SupportTicketRecord['category'],
      subject: t.subject,
      referenceId: t.referenceId,
      status: t.status as SupportTicketRecord['status'],
      unreadByAdmin: Boolean(t.unreadByAdmin),
      messages: Array.isArray(t.messages) ? t.messages : [],
      createdAt: t.createdAt,
      updatedAt: t.updatedAt,
    }));

    const hydratedLiveChats: LiveChatSessionRecord[] = liveChatRows.map((c) => ({
      id: c.id,
      userId: Number(c.userId),
      mobile: c.mobile,
      nickName: c.nickName,
      initiatedBy: c.initiatedBy === 'admin' ? 'admin' : 'user',
      status: c.status as LiveChatSessionRecord['status'],
      executiveName: c.executiveName || '',
      subject: c.subject || '',
      expiresAtMs: Number(c.expiresAtMs || 0),
      acceptedAt: c.acceptedAt || '',
      endedAt: c.endedAt || '',
      unreadByAdmin: Boolean(c.unreadByAdmin),
      unreadByUser: Boolean(c.unreadByUser),
      messages: Array.isArray(c.messages) ? c.messages : [],
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
    }));

    const hydratedVip: VipRewardTier[] = vipRows
      .map((v) => ({
        level: v.level,
        vipName: v.vipName,
        requiredExp: Number(v.requiredExp || 0),
        relegationExp: Number(v.relegationExp || 0),
        levelUpReward: Number(v.levelUpReward || 0),
        monthlyReward: Number(v.monthlyReward || 0),
        rebateRate: Number(v.rebateRate || 0),
        safeRate: Number(v.safeRate || 0),
      }))
      .sort((a, b) => a.level - b.level);

    const sRow = settingsRows[0];
    const hydratedSettings: Partial<SiteSettings> | undefined = sRow
      ? {
          siteName: sRow.siteName,
          usdtRate: Number(sRow.usdtRate),
          minDeposit: Number(sRow.minDeposit),
          maxDeposit: Number(sRow.maxDeposit ?? 50000),
          minWithdraw: Number(sRow.minWithdraw),
          maxWithdraw: Number(sRow.maxWithdraw ?? 50000),
          aviatorMinBet: Number(sRow.aviatorMinBet ?? 10),
          aviatorMaxBet: Number(sRow.aviatorMaxBet ?? 100000),
          lotteryMinBet: Number(sRow.lotteryMinBet ?? 1),
          lotteryMaxBet: Number(sRow.lotteryMaxBet ?? 50000),
          wingoEnabled: sRow.wingoEnabled !== false,
          k3Enabled: sRow.k3Enabled !== false,
          d5Enabled: sRow.d5Enabled !== false,
          trxEnabled: sRow.trxEnabled !== false,
          maintenanceMode: Boolean(sRow.maintenanceMode),
          telegramLink: sRow.telegramLink,
          upiId: sRow.upiId,
          usdtAddress: sRow.usdtAddress,
          depositQrLabel: sRow.depositQrLabel,
          depositQrNote: sRow.depositQrNote,
          depositQrMime: sRow.depositQrMime,
          depositQrHasCustom: Boolean(sRow.depositQrHasCustom),
          depositQrUpdatedAt: sRow.depositQrUpdatedAt,
          welcomeBonusAmount: Number(sRow.welcomeBonusAmount),
          welcomeBonusRequiresDeposit: Boolean(sRow.welcomeBonusRequiresDeposit),
          liveChatEnabled: Boolean(sRow.liveChatEnabled),
          supportSeenEnabled: sRow.supportSeenEnabled !== false,
        }
      : undefined;

    const seq = seqRows[0];
    const maxUserId = hydratedUsers.reduce((m, u) => Math.max(m, u.id), 10003);
    const maxBankId = bankRows.reduce((m, b) => Math.max(m, b.bid), 2001);
    const maxTxSeq = hydratedTransactions.reduce((m, t) => {
      const match = /^(?:DEP|WDR)-(\d+)$/i.exec(t.id);
      return match ? Math.max(m, Number(match[1])) : m;
    }, 1004);
    const avRow = aviatorRows[0];

    bridge.applyHydratedSnapshot({
      nextUserId: Math.max(seq?.nextUserId ?? 10004, maxUserId + 1),
      nextTxSeq: Math.max(seq?.nextTxSeq ?? 1005, maxTxSeq + 1, hydratedTransactions.length + 1001),
      nextBankId: Math.max(seq?.nextBankId ?? 2002, maxBankId + 1),
      nextTicketSeq: Math.max(seq?.nextTicketSeq ?? 1002, hydratedTickets.length + 1001),
      nextLiveChatSeq: Math.max(seq?.nextLiveChatSeq ?? 1001, hydratedLiveChats.length + 1001),
      users: hydratedUsers,
      bankCards: Array.from(bankMap.entries()),
      transactions: hydratedTransactions,
      bets: Array.from(betMap.entries()),
      giftCodes: hydratedGifts,
      redeemedGifts: Array.from(redeemedMap.entries()),
      supportTickets: hydratedTickets,
      liveChatSessions: hydratedLiveChats,
      vipRewardTiers: hydratedVip.length > 0 ? hydratedVip : undefined,
      siteSettings: hydratedSettings as SiteSettings | undefined,
      wingoOverrides: overrideRows.map((o) => [o.overrideKey, o.resultNumber]),
      aviatorState: avRow
        ? {
            roundId: avRow.roundId,
            version: Number(avRow.version || 1),
            history: Array.isArray(avRow.history) ? avRow.history : [],
            myBetHistory: Array.isArray(avRow.myBetHistory) ? avRow.myBetHistory : [],
            liveState:
              avRow.liveState && typeof avRow.liveState === 'object'
                ? (avRow.liveState as Record<string, unknown>)
                : null,
          }
        : null,
    });

    hydrated = true;
    lastHydratedAt = Date.now();
  } catch (error) {
    console.error('Cloud SQL hydration failed:', error);
    throw new Error('Database initialization failed. Please try again later.', { cause: error });
  }
}

export async function ensureSqlHydrated(forceRefresh = false): Promise<void> {
  if (syncInFlight) {
    await syncInFlight;
  }
  if (hydrated && !forceRefresh && Date.now() - lastHydratedAt < HYDRATE_TTL_MS) {
    return;
  }
  if (!hydrationPromise) {
    hydrationPromise = performSqlHydration()
      .catch((err) => {
        if (!hydrated) {
          throw err;
        }
        console.error('Background SQL refresh failed, keeping cached snapshot:', err);
      })
      .finally(() => {
        hydrationPromise = null;
      });
  }
  await hydrationPromise;
}

export async function ensureDepositQrLoaded(): Promise<void> {
  if (!isSqlConfigured() || !bridge) return;
  const snap = bridge.getSnapshot();
  if (!snap.siteSettings.depositQrHasCustom) {
    loadedQrVersion = '';
    return;
  }
  const currentVersion = snap.siteSettings.depositQrUpdatedAt || '';
  if (snap.depositQrBase64 && loadedQrVersion === currentVersion) {
    return;
  }
  try {
    const rows = await db
      .select({
        depositQrBase64: siteSettingsTable.depositQrBase64,
        depositQrUpdatedAt: siteSettingsTable.depositQrUpdatedAt,
      })
      .from(siteSettingsTable);
    const row = rows[0];
    if (row?.depositQrBase64) {
      loadedQrVersion = row.depositQrUpdatedAt || currentVersion;
      bridge.applyHydratedSnapshot({ depositQrBase64: row.depositQrBase64 });
    }
  } catch (err) {
    console.error('Failed to load deposit QR blob from Cloud SQL:', err);
  }
}

async function writeSnapshotToSql(snap: StoreSnapshot): Promise<void> {
  if (!isSqlConfigured()) return;

  try {
    await ensureSiteSettingsSupportSeenColumnSql();
    await db.transaction(async (tx) => {
      // 1. Sequences
      await tx
        .insert(appSequences)
        .values({
          id: 1,
          nextUserId: snap.nextUserId,
          nextTxSeq: snap.nextTxSeq,
          nextBankId: snap.nextBankId,
          nextTicketSeq: snap.nextTicketSeq,
          nextLiveChatSeq: snap.nextLiveChatSeq,
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: appSequences.id,
          set: {
            nextUserId: sql`GREATEST(${appSequences.nextUserId}, excluded.next_user_id)`,
            nextTxSeq: sql`GREATEST(${appSequences.nextTxSeq}, excluded.next_tx_seq)`,
            nextBankId: sql`GREATEST(${appSequences.nextBankId}, excluded.next_bank_id)`,
            nextTicketSeq: sql`GREATEST(${appSequences.nextTicketSeq}, excluded.next_ticket_seq)`,
            nextLiveChatSeq: sql`GREATEST(${appSequences.nextLiveChatSeq}, excluded.next_live_chat_seq)`,
            updatedAt: new Date(),
          },
        });

      // 2. Site Settings + persistent Deposit QR binary (preserve existing QR blob when omitted)
      const siteSetUpdate: Record<string, unknown> = {
        siteName: sql`excluded.site_name`,
        usdtRate: sql`excluded.usdt_rate`,
        minDeposit: sql`excluded.min_deposit`,
        maxDeposit: sql`excluded.max_deposit`,
        minWithdraw: sql`excluded.min_withdraw`,
        maxWithdraw: sql`excluded.max_withdraw`,
        aviatorMinBet: sql`excluded.aviator_min_bet`,
        aviatorMaxBet: sql`excluded.aviator_max_bet`,
        lotteryMinBet: sql`excluded.lottery_min_bet`,
        lotteryMaxBet: sql`excluded.lottery_max_bet`,
        wingoEnabled: sql`excluded.wingo_enabled`,
        k3Enabled: sql`excluded.k3_enabled`,
        d5Enabled: sql`excluded.d5_enabled`,
        trxEnabled: sql`excluded.trx_enabled`,
        maintenanceMode: sql`excluded.maintenance_mode`,
        telegramLink: sql`excluded.telegram_link`,
        upiId: sql`excluded.upi_id`,
        usdtAddress: sql`excluded.usdt_address`,
        depositQrLabel: sql`excluded.deposit_qr_label`,
        depositQrNote: sql`excluded.deposit_qr_note`,
        depositQrMime: sql`excluded.deposit_qr_mime`,
        depositQrHasCustom: sql`excluded.deposit_qr_has_custom`,
        depositQrUpdatedAt: sql`excluded.deposit_qr_updated_at`,
        welcomeBonusAmount: sql`excluded.welcome_bonus_amount`,
        welcomeBonusRequiresDeposit: sql`excluded.welcome_bonus_requires_deposit`,
        liveChatEnabled: sql`excluded.live_chat_enabled`,
        supportSeenEnabled: sql`excluded.support_seen_enabled`,
        updatedAt: new Date(),
      };
      if (snap.depositQrBase64 || !snap.siteSettings.depositQrHasCustom) {
        siteSetUpdate.depositQrBase64 = sql`excluded.deposit_qr_base64`;
        loadedQrVersion = snap.siteSettings.depositQrUpdatedAt || '';
      }
      await tx
        .insert(siteSettingsTable)
        .values({
          id: 1,
          siteName: snap.siteSettings.siteName,
          usdtRate: snap.siteSettings.usdtRate,
          minDeposit: snap.siteSettings.minDeposit,
          maxDeposit: snap.siteSettings.maxDeposit,
          minWithdraw: snap.siteSettings.minWithdraw,
          maxWithdraw: snap.siteSettings.maxWithdraw,
          aviatorMinBet: snap.siteSettings.aviatorMinBet,
          aviatorMaxBet: snap.siteSettings.aviatorMaxBet,
          lotteryMinBet: snap.siteSettings.lotteryMinBet,
          lotteryMaxBet: snap.siteSettings.lotteryMaxBet,
          wingoEnabled: snap.siteSettings.wingoEnabled,
          k3Enabled: snap.siteSettings.k3Enabled,
          d5Enabled: snap.siteSettings.d5Enabled,
          trxEnabled: snap.siteSettings.trxEnabled,
          maintenanceMode: snap.siteSettings.maintenanceMode,
          telegramLink: snap.siteSettings.telegramLink,
          upiId: snap.siteSettings.upiId,
          usdtAddress: snap.siteSettings.usdtAddress,
          depositQrLabel: snap.siteSettings.depositQrLabel,
          depositQrNote: snap.siteSettings.depositQrNote,
          depositQrMime: snap.siteSettings.depositQrMime,
          depositQrHasCustom: snap.siteSettings.depositQrHasCustom,
          depositQrUpdatedAt: snap.siteSettings.depositQrUpdatedAt,
          depositQrBase64: snap.depositQrBase64 || '',
          welcomeBonusAmount: snap.siteSettings.welcomeBonusAmount,
          welcomeBonusRequiresDeposit: snap.siteSettings.welcomeBonusRequiresDeposit,
          liveChatEnabled: Boolean(snap.siteSettings.liveChatEnabled),
          supportSeenEnabled: snap.siteSettings.supportSeenEnabled !== false,
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: siteSettingsTable.id,
          set: siteSetUpdate,
        });

      // 3. Users
      if (snap.users.length > 0) {
        await tx
          .insert(usersTable)
          .values(
            snap.users.map((u) => ({
              id: u.id,
              mobile: u.mobile,
              password: u.password,
              nickName: u.nickName,
              owncode: u.owncode,
              invitecode: u.invitecode,
              balance: u.balance,
              lockedWelcomeBonus: u.lockedWelcomeBonus,
              hasDeposited: u.hasDeposited,
              vipLevel: u.vipLevel,
              vipExp: u.vipExp,
              claimedVipRewards: u.claimedVipRewards,
              vipRecords: u.vipRecords,
              userPhoto: u.userPhoto,
              status: u.status,
              withdrawLocked: Boolean(u.withdrawLocked),
              withdrawLockReason: String(u.withdrawLockReason || ''),
              liveChatAllowed: Boolean(u.liveChatAllowed),
              createdate: u.createdate,
              lastLogin: u.lastLogin,
              token: u.token,
              updatedAt: new Date(),
            }))
          )
          .onConflictDoUpdate({
            target: usersTable.id,
            set: {
              mobile: sql`excluded.mobile`,
              password: sql`excluded.password`,
              nickName: sql`excluded.nick_name`,
              balance: sql`excluded.balance`,
              lockedWelcomeBonus: sql`excluded.locked_welcome_bonus`,
              hasDeposited: sql`excluded.has_deposited`,
              vipLevel: sql`excluded.vip_level`,
              vipExp: sql`excluded.vip_exp`,
              claimedVipRewards: sql`excluded.claimed_vip_rewards`,
              vipRecords: sql`excluded.vip_records`,
              userPhoto: sql`excluded.user_photo`,
              status: sql`excluded.status`,
              withdrawLocked: sql`excluded.withdraw_locked`,
              withdrawLockReason: sql`excluded.withdraw_lock_reason`,
              liveChatAllowed: sql`excluded.live_chat_allowed`,
              lastLogin: sql`excluded.last_login`,
              token: sql`excluded.token`,
              updatedAt: new Date(),
            },
          });
      }

      const validUserIds = new Set(snap.users.map((u) => u.id));

      // 4. Bank Cards
      const allCards = snap.bankCards
        .filter(([userId]) => validUserIds.has(userId))
        .flatMap(([, list]) => list);
      if (allCards.length > 0) {
        await tx
          .insert(bankCards)
          .values(
            allCards.map((c) => ({
              bid: c.bid,
              userId: c.userId,
              withType: c.withType,
              bankId: c.bankId,
              bankName: c.bankName,
              beneficiaryName: c.beneficiaryName,
              accountNo: c.accountNo,
              ifsCode: c.ifsCode,
              mobileNo: c.mobileNo,
              email: c.email,
              createdAt: c.createdAt,
            }))
          )
          .onConflictDoUpdate({
            target: bankCards.bid,
            set: {
              bankName: sql`excluded.bank_name`,
              beneficiaryName: sql`excluded.beneficiary_name`,
              accountNo: sql`excluded.account_no`,
              ifsCode: sql`excluded.ifs_code`,
              mobileNo: sql`excluded.mobile_no`,
              email: sql`excluded.email`,
            },
          });
      }

      // 5. Transactions
      const validTransactions = snap.transactions.filter((t) => validUserIds.has(t.userId));
      if (validTransactions.length > 0) {
        await tx
          .insert(transactionsTable)
          .values(
            validTransactions.map((t) => ({
              id: t.id,
              type: t.type,
              userId: t.userId,
              mobile: t.mobile,
              amount: t.amount,
              channel: t.channel,
              reference: t.reference,
              status: t.status,
              createdAt: t.createdAt,
              updatedAt: t.updatedAt,
            }))
          )
          .onConflictDoUpdate({
            target: transactionsTable.id,
            set: {
              status: sql`excluded.status`,
              amount: sql`excluded.amount`,
              reference: sql`excluded.reference`,
              updatedAt: sql`excluded.updated_at`,
            },
          });
      }

      // 6. Lottery Bets
      const allBets = snap.bets
        .filter(([userId]) => validUserIds.has(userId))
        .flatMap(([userId, list]) =>
        list.map((b) => ({
          orderNumber: b.orderNumber,
          userId,
          typeId: b.typeId,
          issueNumber: b.issueNumber,
          amount: Number(b.amount || 0),
          fee: Number(b.fee || 0),
          realAmount: Number(b.realAmount || 0),
          betCount: Number(b.betCount || 1),
          selectType: String(b.selectType ?? ''),
          state: Number(b.state ?? 2),
          profitAmount: Number(b.profitAmount || 0),
          number: String(b.number ?? ''),
          colour: String(b.colour ?? ''),
          premium: String(b.premium ?? ''),
          addTime: String(b.addTime ?? ''),
          payload: b as unknown as Record<string, unknown>,
        }))
      );
      if (allBets.length > 0) {
        await tx
          .insert(lotteryBets)
          .values(allBets)
          .onConflictDoUpdate({
            target: lotteryBets.orderNumber,
            set: {
              state: sql`excluded.state`,
              profitAmount: sql`excluded.profit_amount`,
              number: sql`excluded.number`,
              colour: sql`excluded.colour`,
              premium: sql`excluded.premium`,
              payload: sql`excluded.payload`,
            },
          });
      }

      // 7. Gift Codes
      if (snap.giftCodes.length > 0) {
        await tx
          .insert(giftCodesTable)
          .values(
            snap.giftCodes.map((g) => ({
              code: g.code,
              amount: g.amount,
              maxUses: g.maxUses,
              usedCount: g.usedCount,
              active: g.active,
              createdAt: g.createdAt,
            }))
          )
          .onConflictDoUpdate({
            target: giftCodesTable.code,
            set: {
              amount: sql`excluded.amount`,
              maxUses: sql`excluded.max_uses`,
              usedCount: sql`excluded.used_count`,
              active: sql`excluded.active`,
            },
          });
      }

      // 7b. Redeemed Gifts (insert any newly redeemed user+code pairs)
      const desiredRedeemed = snap.redeemedGifts
        .filter(([userId]) => validUserIds.has(userId))
        .flatMap(([userId, codes]) => codes.map((code) => ({ userId, code })));
      if (desiredRedeemed.length > 0) {
        const existingRedeemed = await tx.select().from(redeemedGifts);
        const existingKeys = new Set(existingRedeemed.map((r) => `${r.userId}:${r.code}`));
        const toInsert = desiredRedeemed.filter((r) => !existingKeys.has(`${r.userId}:${r.code}`));
        if (toInsert.length > 0) {
          await tx.insert(redeemedGifts).values(toInsert);
        }
      }

      // 8. Support Tickets
      const validSupportTickets = snap.supportTickets.filter((t) => t.userId === null || validUserIds.has(t.userId));
      if (validSupportTickets.length > 0) {
        await tx
          .insert(supportTicketsTable)
          .values(
            validSupportTickets.map((t) => ({
              id: t.id,
              userId: t.userId,
              mobile: t.mobile,
              nickName: t.nickName,
              category: t.category,
              subject: t.subject,
              referenceId: t.referenceId,
              status: t.status,
              unreadByAdmin: t.unreadByAdmin,
              messages: t.messages,
              createdAt: t.createdAt,
              updatedAt: t.updatedAt,
            }))
          )
          .onConflictDoUpdate({
            target: supportTicketsTable.id,
            set: {
              status: sql`excluded.status`,
              unreadByAdmin: sql`excluded.unread_by_admin`,
              messages: sql`excluded.messages`,
              updatedAt: sql`excluded.updated_at`,
            },
          });
      }

      // 8b. Live Chat Sessions
      const validLiveChats = snap.liveChatSessions.filter((c) => validUserIds.has(c.userId));
      if (validLiveChats.length > 0) {
        await tx
          .insert(liveChatSessionsTable)
          .values(
            validLiveChats.map((c) => ({
              id: c.id,
              userId: c.userId,
              mobile: c.mobile,
              nickName: c.nickName,
              initiatedBy: c.initiatedBy,
              status: c.status,
              executiveName: c.executiveName,
              subject: c.subject,
              expiresAtMs: c.expiresAtMs,
              acceptedAt: c.acceptedAt,
              endedAt: c.endedAt,
              unreadByAdmin: c.unreadByAdmin,
              unreadByUser: c.unreadByUser,
              messages: c.messages,
              createdAt: c.createdAt,
              updatedAt: c.updatedAt,
            }))
          )
          .onConflictDoUpdate({
            target: liveChatSessionsTable.id,
            set: {
              status: sql`excluded.status`,
              executiveName: sql`excluded.executive_name`,
              subject: sql`excluded.subject`,
              expiresAtMs: sql`excluded.expires_at_ms`,
              acceptedAt: sql`excluded.accepted_at`,
              endedAt: sql`excluded.ended_at`,
              unreadByAdmin: sql`excluded.unread_by_admin`,
              unreadByUser: sql`excluded.unread_by_user`,
              messages: sql`excluded.messages`,
              updatedAt: sql`excluded.updated_at`,
            },
          });
      }

      // 9. VIP Reward Tiers
      if (snap.vipRewardTiers.length > 0) {
        await tx
          .insert(vipRewardTiersTable)
          .values(
            snap.vipRewardTiers.map((v) => ({
              level: v.level,
              vipName: v.vipName,
              requiredExp: v.requiredExp,
              relegationExp: v.relegationExp,
              levelUpReward: v.levelUpReward,
              monthlyReward: v.monthlyReward,
              rebateRate: v.rebateRate,
              safeRate: v.safeRate,
            }))
          )
          .onConflictDoUpdate({
            target: vipRewardTiersTable.level,
            set: {
              vipName: sql`excluded.vip_name`,
              requiredExp: sql`excluded.required_exp`,
              relegationExp: sql`excluded.relegation_exp`,
              levelUpReward: sql`excluded.level_up_reward`,
              monthlyReward: sql`excluded.monthly_reward`,
              rebateRate: sql`excluded.rebate_rate`,
              safeRate: sql`excluded.safe_rate`,
            },
          });
      }

      // 10. WinGo Overrides (sync additions, updates, and cleared overrides)
      const overrideKeys = snap.wingoOverrides.map(([overrideKey]) => overrideKey);
      if (overrideKeys.length === 0) {
        await tx.delete(wingoOverridesTable);
      } else {
        const existingOverrides = await tx.select({ overrideKey: wingoOverridesTable.overrideKey }).from(wingoOverridesTable);
        const keepSet = new Set(overrideKeys);
        const toDelete = existingOverrides
          .map((r) => r.overrideKey)
          .filter((k) => !keepSet.has(k));
        for (const k of toDelete) {
          await tx.delete(wingoOverridesTable).where(sql`${wingoOverridesTable.overrideKey} = ${k}`);
        }
        await tx
          .insert(wingoOverridesTable)
          .values(
            snap.wingoOverrides.map(([overrideKey, resultNumber]) => ({
              overrideKey,
              resultNumber,
            }))
          )
          .onConflictDoUpdate({
            target: wingoOverridesTable.overrideKey,
            set: {
              resultNumber: sql`excluded.result_number`,
            },
          });
      }

      // 11. Aviator State (seed row only if missing; live round state commits atomically via mutateAviatorStateLocked)
      if (snap.aviatorState) {
        await tx
          .insert(aviatorState)
          .values({
            id: 1,
            roundId: snap.aviatorState.roundId ?? 1000,
            version: Math.max(1, Number(snap.aviatorState.version ?? 1)),
            history: snap.aviatorState.history ?? [],
            myBetHistory: snap.aviatorState.myBetHistory ?? [],
            liveState: snap.aviatorState.liveState ?? null,
            updatedAt: new Date(),
          })
          .onConflictDoNothing({ target: aviatorState.id });
      }
    });
  } catch (error) {
    console.error('Cloud SQL sync transaction failed:', error);
    throw new Error('Database write failed. Please try again later.', { cause: error });
  }
}

export interface AviatorSqlUserBalanceRow {
  id: number;
  balance: number;
  lockedWelcomeBonus: number;
  hasDeposited: boolean;
  vipLevel: number;
  vipExp: number;
}

export async function readAviatorAndUserFromSql(userId?: number): Promise<{
  aviatorState: AviatorPersistedState | null;
  userBalance: AviatorSqlUserBalanceRow | null;
} | null> {
  if (!isSqlConfigured()) return null;
  const cleanUid = typeof userId === 'number' && Number.isInteger(userId) && userId > 0 ? userId : 0;

  const runSelect = async () => {
    if (cleanUid > 0) {
      return db
        .select({
          roundId: aviatorState.roundId,
          version: aviatorState.version,
          history: sql`CASE WHEN ${aviatorState.liveState} IS NULL THEN ${aviatorState.history} ELSE '[]'::jsonb END`,
          myBetHistory: sql`CASE WHEN ${aviatorState.liveState} IS NULL THEN ${aviatorState.myBetHistory} ELSE '[]'::jsonb END`,
          liveState: aviatorState.liveState,
          userId: usersTable.id,
          userBalance: usersTable.balance,
          userLockedWelcomeBonus: usersTable.lockedWelcomeBonus,
          userHasDeposited: usersTable.hasDeposited,
          userVipLevel: usersTable.vipLevel,
          userVipExp: usersTable.vipExp,
        })
        .from(aviatorState)
        .leftJoin(usersTable, sql`${usersTable.id} = ${cleanUid}`)
        .where(sql`${aviatorState.id} = 1`)
        .limit(1);
    }
    return db
      .select({
        roundId: aviatorState.roundId,
        version: aviatorState.version,
        history: sql`CASE WHEN ${aviatorState.liveState} IS NULL THEN ${aviatorState.history} ELSE '[]'::jsonb END`,
        myBetHistory: sql`CASE WHEN ${aviatorState.liveState} IS NULL THEN ${aviatorState.myBetHistory} ELSE '[]'::jsonb END`,
        liveState: aviatorState.liveState,
        userId: sql<number | null>`NULL`,
        userBalance: sql<number | null>`NULL`,
        userLockedWelcomeBonus: sql<number | null>`NULL`,
        userHasDeposited: sql<boolean | null>`NULL`,
        userVipLevel: sql<number | null>`NULL`,
        userVipExp: sql<number | null>`NULL`,
      })
      .from(aviatorState)
      .where(sql`${aviatorState.id} = 1`)
      .limit(1);
  };

  const runSelectWithTimeout = async () => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([
        runSelect(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(new Error('Aviator SQL read timeout')), 1500);
        }),
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  };

  let rows;
  try {
    rows = await runSelectWithTimeout();
  } catch {
    rows = await runSelectWithTimeout();
  }
  const avRow = rows[0];
  if (!avRow) {
    return { aviatorState: null, userBalance: null };
  }
  return {
    aviatorState: {
      roundId: avRow.roundId,
      version: Number(avRow.version || 1),
      history: Array.isArray(avRow.history) ? avRow.history : [],
      myBetHistory: Array.isArray(avRow.myBetHistory) ? avRow.myBetHistory : [],
      liveState:
        avRow.liveState && typeof avRow.liveState === 'object'
          ? (avRow.liveState as Record<string, unknown>)
          : null,
    },
    userBalance:
      typeof avRow.userId === 'number' && Number.isInteger(avRow.userId)
        ? {
            id: avRow.userId,
            balance: Number(avRow.userBalance || 0),
            lockedWelcomeBonus: Number(avRow.userLockedWelcomeBonus || 0),
            hasDeposited: Boolean(avRow.userHasDeposited),
            vipLevel: Number(avRow.userVipLevel || 0),
            vipExp: Number(avRow.userVipExp || 0),
          }
        : null,
  };
}

export async function mutateAviatorStateLocked<T>(opts: {
  userIds?: number[];
  tryAdvisoryLock?: boolean;
  onApplySqlState: (
    row: AviatorPersistedState | null,
    freshUsers: Map<number, AviatorSqlUserBalanceRow>
  ) => void;
  shouldCommit?: () => boolean;
  runMutation: () => T;
  getSnapshotAfter: () => AviatorPersistedState;
  getModifiedUsersAfter: () => Array<{ id: number; balance: number; vipExp: number; vipLevel: number }>;
}): Promise<{ result: T; version: number; skipped?: boolean }> {
  return await db.transaction(async (tx) => {
    await tx.execute(sql`SET LOCAL lock_timeout = '3000'`);
    await tx.execute(sql`SET LOCAL idle_in_transaction_session_timeout = '8000'`);
    if (opts.tryAdvisoryLock) {
      const lockRes = await tx.execute(sql`SELECT pg_try_advisory_xact_lock(991001) AS acquired`);
      const row0 = (lockRes as unknown as Array<{ acquired?: boolean }>)?.[0];
      if (row0 && row0.acquired === false) {
        return { result: undefined as unknown as T, version: 0, skipped: true };
      }
    } else {
      await tx.execute(sql`SELECT pg_advisory_xact_lock(991001)`);
    }

    let avRows = await tx
      .select({
        roundId: aviatorState.roundId,
        version: aviatorState.version,
        history: aviatorState.history,
        myBetHistory: aviatorState.myBetHistory,
        liveState: aviatorState.liveState,
      })
      .from(aviatorState)
      .where(sql`${aviatorState.id} = 1`)
      .for('update');

    if (avRows.length === 0) {
      await tx
        .insert(aviatorState)
        .values({
          id: 1,
          roundId: 10001,
          version: 1,
          history: [],
          myBetHistory: [],
          liveState: null,
        })
        .onConflictDoNothing();
      avRows = await tx
        .select({
          roundId: aviatorState.roundId,
          version: aviatorState.version,
          history: aviatorState.history,
          myBetHistory: aviatorState.myBetHistory,
          liveState: aviatorState.liveState,
        })
        .from(aviatorState)
        .where(sql`${aviatorState.id} = 1`)
        .for('update');
    }

    const avRow = avRows[0];
    const sqlState: AviatorPersistedState | null = avRow
      ? {
          roundId: avRow.roundId,
          version: Number(avRow.version || 1),
          history: Array.isArray(avRow.history) ? avRow.history : [],
          myBetHistory: Array.isArray(avRow.myBetHistory) ? avRow.myBetHistory : [],
          liveState:
            avRow.liveState && typeof avRow.liveState === 'object'
              ? (avRow.liveState as Record<string, unknown>)
              : null,
        }
      : null;

    const liveObj = (sqlState?.liveState || {}) as {
      activeBets?: Array<{ userId?: number }>;
      queuedBets?: Array<{ userId?: number }>;
    };
    const allIds = new Set<number>();
    for (const id of opts.userIds || []) {
      if (Number.isInteger(id) && id > 0) allIds.add(id);
    }
    for (const b of liveObj.activeBets || []) {
      if (typeof b?.userId === 'number' && Number.isInteger(b.userId) && b.userId > 0) allIds.add(b.userId);
    }
    for (const q of liveObj.queuedBets || []) {
      if (typeof q?.userId === 'number' && Number.isInteger(q.userId) && q.userId > 0) allIds.add(q.userId);
    }

    const freshUsers = new Map<number, AviatorSqlUserBalanceRow>();
    const idList = Array.from(allIds);
    if (idList.length > 0) {
      const uRows = await tx
        .select({
          id: usersTable.id,
          balance: usersTable.balance,
          lockedWelcomeBonus: usersTable.lockedWelcomeBonus,
          hasDeposited: usersTable.hasDeposited,
          vipLevel: usersTable.vipLevel,
          vipExp: usersTable.vipExp,
        })
        .from(usersTable)
        .where(inArray(usersTable.id, idList))
        .for('update');
      for (const r of uRows) {
        freshUsers.set(r.id, {
          id: r.id,
          balance: Number(r.balance || 0),
          lockedWelcomeBonus: Number(r.lockedWelcomeBonus || 0),
          hasDeposited: Boolean(r.hasDeposited),
          vipLevel: Number(r.vipLevel || 0),
          vipExp: Number(r.vipExp || 0),
        });
      }
    }

    opts.onApplySqlState(sqlState, freshUsers);
    if (opts.shouldCommit && !opts.shouldCommit()) {
      return { result: undefined as unknown as T, version: Number(avRow?.version || 1), skipped: true };
    }
    const result = opts.runMutation();
    const afterSnap = opts.getSnapshotAfter();
    const nextVersion = Number(avRow?.version || 1) + 1;

    await tx
      .update(aviatorState)
      .set({
        roundId: afterSnap.roundId ?? 10001,
        version: nextVersion,
        history: afterSnap.history ?? [],
        myBetHistory: afterSnap.myBetHistory ?? [],
        liveState: afterSnap.liveState ?? null,
        updatedAt: new Date(),
      })
      .where(sql`${aviatorState.id} = 1`);

    for (const mod of opts.getModifiedUsersAfter()) {
      await tx
        .update(usersTable)
        .set({
          balance: mod.balance,
          vipExp: mod.vipExp,
          vipLevel: mod.vipLevel,
          updatedAt: new Date(),
        })
        .where(sql`${usersTable.id} = ${mod.id}`);
    }

    return { result, version: nextVersion };
  });
}

export function scheduleSqlSync(): void {
  if (!hydrated || !isSqlConfigured() || !bridge) return;

  if (syncInFlight) {
    pendingResync = true;
    return;
  }

  const run = async () => {
    try {
      do {
        pendingResync = false;
        if (!bridge) break;
        await writeSnapshotToSql(bridge.getSnapshot());
      } while (pendingResync);
    } catch (error) {
      console.error('Background Cloud SQL sync error:', error);
    } finally {
      syncInFlight = null;
    }
  };

  syncInFlight = run();
  if (process.env.VERCEL) {
    waitUntil(syncInFlight);
  }
}

export async function saveLiveChatSessionToSql(session: LiveChatSessionRecord): Promise<void> {
  if (!isSqlConfigured()) return;
  try {
    await db
      .insert(liveChatSessionsTable)
      .values({
        id: session.id,
        userId: session.userId,
        mobile: session.mobile,
        nickName: session.nickName,
        initiatedBy: session.initiatedBy,
        status: session.status,
        executiveName: session.executiveName,
        subject: session.subject,
        expiresAtMs: session.expiresAtMs,
        acceptedAt: session.acceptedAt,
        endedAt: session.endedAt,
        unreadByAdmin: session.unreadByAdmin,
        unreadByUser: session.unreadByUser,
        messages: session.messages,
        createdAt: session.createdAt,
        updatedAt: session.updatedAt,
      })
      .onConflictDoUpdate({
        target: liveChatSessionsTable.id,
        set: {
          status: sql`excluded.status`,
          executiveName: sql`excluded.executive_name`,
          subject: sql`excluded.subject`,
          expiresAtMs: sql`excluded.expires_at_ms`,
          acceptedAt: sql`excluded.accepted_at`,
          endedAt: sql`excluded.ended_at`,
          unreadByAdmin: sql`excluded.unread_by_admin`,
          unreadByUser: sql`excluded.unread_by_user`,
          messages: sql`excluded.messages`,
          updatedAt: sql`excluded.updated_at`,
        },
      });
    lastHydratedAt = Date.now();
  } catch (err) {
    console.error('Failed to persist live chat session to Cloud SQL:', err);
  }
}

export async function saveLiveChatImageToSql(img: {
  id: string;
  sessionId: string;
  mime: string;
  dataBase64: string;
  createdAt: string;
}): Promise<void> {
  if (!isSqlConfigured()) return;
  try {
    await db
      .insert(liveChatImagesTable)
      .values(img)
      .onConflictDoNothing();
  } catch (err) {
    console.error('Failed to save live chat image to Cloud SQL:', err);
  }
}

export async function loadLiveChatImageFromSql(imageId: string): Promise<{
  id: string;
  sessionId: string;
  mime: string;
  dataBase64: string;
  createdAt: string;
} | null> {
  if (!isSqlConfigured()) return null;
  try {
    const rows = await db
      .select()
      .from(liveChatImagesTable)
      .where(sql`${liveChatImagesTable.id} = ${imageId}`)
      .limit(1);
    return rows[0] || null;
  } catch (err) {
    console.error('Failed to load live chat image from Cloud SQL:', err);
    return null;
  }
}

export async function flushSqlSync(): Promise<void> {
  if (!hydrated || !isSqlConfigured() || !bridge) return;
  if (syncInFlight) {
    pendingResync = true;
    await syncInFlight;
    return;
  }
  await writeSnapshotToSql(bridge.getSnapshot());
}

export type AtomicDepositSqlResult =
  | { ok: true; transaction: TransactionRecord; nextTxSeq: number }
  | { ok: false; status: number; error: string };

export async function submitDepositAtomicToSql(opts: {
  userId: number;
  amount: number;
  utr: string;
  nowStr: string;
}): Promise<AtomicDepositSqlResult> {
  const cleanUtr = opts.utr.trim().toUpperCase();
  const cleanAmount = Number(Number(opts.amount).toFixed(2));

  try {
    const out = await db.transaction(async (tx): Promise<AtomicDepositSqlResult> => {
      const userRows = await tx
        .select({ id: usersTable.id, mobile: usersTable.mobile })
        .from(usersTable)
        .where(sql`${usersTable.id} = ${opts.userId}`)
        .limit(1);
      const userRow = userRows[0];
      if (!userRow) {
        return {
          ok: false,
          status: 400,
          error: 'Account not found. Please sign in to your account and open Deposit from Wallet.',
        };
      }

      const dupRows = await tx.execute(sql`
        SELECT id FROM transactions
        WHERE type = 'deposit' AND upper(trim(reference)) = ${cleanUtr}
        LIMIT 1
      `);
      const dupList = (dupRows as { rows?: Array<Record<string, unknown>> }).rows || [];
      if (dupList.length > 0) {
        return {
          ok: false,
          status: 409,
          error: 'This UTR number has already been submitted.',
        };
      }

      await tx
        .insert(appSequences)
        .values({
          id: 1,
          nextUserId: 10004,
          nextTxSeq: 1005,
          nextBankId: 2002,
          nextTicketSeq: 1002,
          nextLiveChatSeq: 1001,
          updatedAt: new Date(),
        })
        .onConflictDoNothing({ target: appSequences.id });

      const seqRes = await tx.execute(sql`
        SELECT next_tx_seq AS "nextTxSeq"
        FROM app_sequences
        WHERE id = 1
        FOR UPDATE
      `);
      const currentSeq = Number(
        ((seqRes as { rows?: Array<Record<string, unknown>> }).rows?.[0]?.nextTxSeq) || 1005
      );

      const maxRes = await tx.execute(sql`
        SELECT COALESCE(MAX((substring(id from '([0-9]+)$'))::int), 1004) AS "maxSeq"
        FROM transactions
        WHERE id ~ '^(DEP|WDR|SPL)-[0-9]+$'
      `);
      const maxExisting = Number(
        ((maxRes as { rows?: Array<Record<string, unknown>> }).rows?.[0]?.maxSeq) || 1004
      );

      const allocatedSeq = Math.max(currentSeq, maxExisting + 1);
      const nextTxSeq = allocatedSeq + 1;
      const txId = `DEP-${allocatedSeq}`;

      await tx
        .update(appSequences)
        .set({ nextTxSeq, updatedAt: new Date() })
        .where(sql`${appSequences.id} = 1`);

      const record: TransactionRecord = {
        id: txId,
        type: 'deposit',
        userId: userRow.id,
        mobile: userRow.mobile,
        amount: cleanAmount,
        channel: 'QR Pay',
        reference: cleanUtr,
        status: 'pending',
        createdAt: opts.nowStr,
        updatedAt: opts.nowStr,
      };

      await tx.insert(transactionsTable).values({
        id: record.id,
        type: record.type,
        userId: record.userId,
        mobile: record.mobile,
        amount: record.amount,
        channel: record.channel,
        reference: record.reference,
        status: record.status,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
      });

      return { ok: true, transaction: record, nextTxSeq };
    });

    if (out.ok) {
      lastHydratedAt = Date.now();
    }
    return out;
  } catch (err) {
    console.error('Atomic deposit SQL submit failed:', err);
    return {
      ok: false,
      status: 503,
      error: 'Database is temporarily unavailable. Please try submitting your UTR again.',
    };
  }
}

export interface SqlSpecialPaymentLinkRecord {
  id: string;
  amount: number;
  reasonType: string;
  reasonTitle: string;
  reasonText: string;
  walletCredit: boolean;
  qrMode: 'default' | 'custom';
  qrLabel: string;
  qrNote: string;
  qrMime: string;
  qrBase64: string;
  upiId: string;
  targetUserId: number | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

let specialLinksTableReady = false;

async function ensureSpecialLinksTableSql(): Promise<void> {
  if (!isSqlConfigured() || specialLinksTableReady) return;
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS special_payment_links (
      id TEXT PRIMARY KEY,
      amount DOUBLE PRECISION NOT NULL,
      reason_type TEXT NOT NULL,
      reason_title TEXT NOT NULL,
      reason_text TEXT NOT NULL DEFAULT '',
      wallet_credit BOOLEAN NOT NULL DEFAULT false,
      qr_mode TEXT NOT NULL DEFAULT 'default',
      qr_label TEXT NOT NULL DEFAULT '',
      qr_note TEXT NOT NULL DEFAULT '',
      qr_mime TEXT NOT NULL DEFAULT 'image/png',
      qr_base64 TEXT NOT NULL DEFAULT '',
      upi_id TEXT NOT NULL DEFAULT '',
      target_user_id INTEGER,
      active BOOLEAN NOT NULL DEFAULT true,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);
  specialLinksTableReady = true;
}

function mapSpecialLinkRow(row: Record<string, unknown>): SqlSpecialPaymentLinkRecord {
  return {
    id: String(row.id || ''),
    amount: Number(row.amount || 0),
    reasonType: String(row.reason_type || 'custom'),
    reasonTitle: String(row.reason_title || 'Special Payment'),
    reasonText: String(row.reason_text || ''),
    walletCredit: Boolean(row.wallet_credit),
    qrMode: String(row.qr_mode) === 'custom' ? 'custom' : 'default',
    qrLabel: String(row.qr_label || ''),
    qrNote: String(row.qr_note || ''),
    qrMime: String(row.qr_mime || 'image/png'),
    qrBase64: String(row.qr_base64 || ''),
    upiId: String(row.upi_id || ''),
    targetUserId: row.target_user_id == null ? null : Number(row.target_user_id),
    active: row.active !== false,
    createdAt: String(row.created_at || ''),
    updatedAt: String(row.updated_at || ''),
  };
}

export async function listSpecialLinksFromSql(): Promise<SqlSpecialPaymentLinkRecord[] | null> {
  if (!isSqlConfigured()) return null;
  try {
    await ensureSpecialLinksTableSql();
    const res = await db.execute(sql`
      SELECT * FROM special_payment_links
      ORDER BY created_at DESC, id DESC
    `);
    const rows = (res as { rows?: Array<Record<string, unknown>> }).rows || [];
    return rows.map(mapSpecialLinkRow);
  } catch (err) {
    console.error('Failed to list special payment links from Cloud SQL:', err);
    return null;
  }
}

export async function getSpecialLinkFromSql(id: string): Promise<SqlSpecialPaymentLinkRecord | null> {
  if (!isSqlConfigured()) return null;
  try {
    await ensureSpecialLinksTableSql();
    const res = await db.execute(sql`
      SELECT * FROM special_payment_links
      WHERE id = ${id}
      LIMIT 1
    `);
    const row = (res as { rows?: Array<Record<string, unknown>> }).rows?.[0];
    return row ? mapSpecialLinkRow(row) : null;
  } catch (err) {
    console.error('Failed to load special payment link from Cloud SQL:', err);
    return null;
  }
}

export async function upsertSpecialLinkToSql(link: SqlSpecialPaymentLinkRecord): Promise<boolean> {
  if (!isSqlConfigured()) return false;
  try {
    await ensureSpecialLinksTableSql();
    await db.execute(sql`
      INSERT INTO special_payment_links (
        id, amount, reason_type, reason_title, reason_text, wallet_credit,
        qr_mode, qr_label, qr_note, qr_mime, qr_base64, upi_id,
        target_user_id, active, created_at, updated_at
      ) VALUES (
        ${link.id}, ${link.amount}, ${link.reasonType}, ${link.reasonTitle}, ${link.reasonText}, ${link.walletCredit},
        ${link.qrMode}, ${link.qrLabel}, ${link.qrNote}, ${link.qrMime}, ${link.qrBase64}, ${link.upiId},
        ${link.targetUserId}, ${link.active}, ${link.createdAt}, ${link.updatedAt}
      )
      ON CONFLICT (id) DO UPDATE SET
        amount = EXCLUDED.amount,
        reason_type = EXCLUDED.reason_type,
        reason_title = EXCLUDED.reason_title,
        reason_text = EXCLUDED.reason_text,
        wallet_credit = EXCLUDED.wallet_credit,
        qr_mode = EXCLUDED.qr_mode,
        qr_label = EXCLUDED.qr_label,
        qr_note = EXCLUDED.qr_note,
        qr_mime = EXCLUDED.qr_mime,
        qr_base64 = EXCLUDED.qr_base64,
        upi_id = EXCLUDED.upi_id,
        target_user_id = EXCLUDED.target_user_id,
        active = EXCLUDED.active,
        updated_at = EXCLUDED.updated_at
    `);
    return true;
  } catch (err) {
    console.error('Failed to save special payment link to Cloud SQL:', err);
    return false;
  }
}

export async function submitSpecialPaymentAtomicToSql(opts: {
  userId: number;
  amount: number;
  utr: string;
  channel: string;
  walletCredit: boolean;
  nowStr: string;
}): Promise<AtomicDepositSqlResult> {
  const cleanUtr = opts.utr.trim().toUpperCase();
  const cleanAmount = Number(Number(opts.amount).toFixed(2));
  const txType: 'deposit' | 'special_charge' = opts.walletCredit ? 'deposit' : 'special_charge';

  try {
    const out = await db.transaction(async (tx): Promise<AtomicDepositSqlResult> => {
      const userRows = await tx
        .select({ id: usersTable.id, mobile: usersTable.mobile })
        .from(usersTable)
        .where(sql`${usersTable.id} = ${opts.userId}`)
        .limit(1);
      const userRow = userRows[0];
      if (!userRow) {
        return {
          ok: false,
          status: 400,
          error: 'Account not found. Please log in or enter your registered mobile number.',
        };
      }

      const dupRows = await tx.execute(sql`
        SELECT id FROM transactions
        WHERE upper(trim(reference)) = ${cleanUtr}
        LIMIT 1
      `);
      const dupList = (dupRows as { rows?: Array<Record<string, unknown>> }).rows || [];
      if (dupList.length > 0) {
        return {
          ok: false,
          status: 409,
          error: 'This UTR number has already been submitted.',
        };
      }

      await tx
        .insert(appSequences)
        .values({
          id: 1,
          nextUserId: 10004,
          nextTxSeq: 1005,
          nextBankId: 2002,
          nextTicketSeq: 1002,
          nextLiveChatSeq: 1001,
          updatedAt: new Date(),
        })
        .onConflictDoNothing({ target: appSequences.id });

      const seqRes = await tx.execute(sql`
        SELECT next_tx_seq AS "nextTxSeq"
        FROM app_sequences
        WHERE id = 1
        FOR UPDATE
      `);
      const currentSeq = Number(
        ((seqRes as { rows?: Array<Record<string, unknown>> }).rows?.[0]?.nextTxSeq) || 1005
      );

      const maxRes = await tx.execute(sql`
        SELECT COALESCE(MAX((substring(id from '([0-9]+)$'))::int), 1004) AS "maxSeq"
        FROM transactions
        WHERE id ~ '^(DEP|WDR|SPL)-[0-9]+$'
      `);
      const maxExisting = Number(
        ((maxRes as { rows?: Array<Record<string, unknown>> }).rows?.[0]?.maxSeq) || 1004
      );

      const allocatedSeq = Math.max(currentSeq, maxExisting + 1);
      const nextTxSeq = allocatedSeq + 1;
      const txId = `SPL-${allocatedSeq}`;

      await tx
        .update(appSequences)
        .set({ nextTxSeq, updatedAt: new Date() })
        .where(sql`${appSequences.id} = 1`);

      const record: TransactionRecord = {
        id: txId,
        type: txType,
        userId: userRow.id,
        mobile: userRow.mobile,
        amount: cleanAmount,
        channel: opts.channel,
        reference: cleanUtr,
        status: 'pending',
        createdAt: opts.nowStr,
        updatedAt: opts.nowStr,
      };

      await tx.insert(transactionsTable).values({
        id: record.id,
        type: record.type,
        userId: record.userId,
        mobile: record.mobile,
        amount: record.amount,
        channel: record.channel,
        reference: record.reference,
        status: record.status,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
      });

      return { ok: true, transaction: record, nextTxSeq };
    });

    if (out.ok) {
      lastHydratedAt = Date.now();
    }
    return out;
  } catch (err) {
    console.error('Atomic special payment SQL submit failed:', err);
    return {
      ok: false,
      status: 503,
      error: 'Database is temporarily unavailable. Please try submitting your UTR again.',
    };
  }
}

export async function getTransactionStatusFromSql(txId: string): Promise<{
  id: string;
  type: string;
  amount: number;
  channel: string;
  reference: string;
  status: string;
  createdAt: string;
  updatedAt: string;
} | null> {
  if (!isSqlConfigured()) return null;
  try {
    const res = await db.execute(sql`
      SELECT id, type, amount, channel, reference, status, created_at, updated_at
      FROM transactions
      WHERE id = ${txId}
      LIMIT 1
    `);
    const row = (res as { rows?: Array<Record<string, unknown>> }).rows?.[0];
    if (!row) return null;
    return {
      id: String(row.id || ''),
      type: String(row.type || 'deposit'),
      amount: Number(row.amount || 0),
      channel: String(row.channel || ''),
      reference: String(row.reference || ''),
      status: String(row.status || 'pending'),
      createdAt: String(row.created_at || ''),
      updatedAt: String(row.updated_at || ''),
    };
  } catch (err) {
    console.error('Failed to read transaction status from Cloud SQL:', err);
    return null;
  }
}

export async function updateTransactionStatusInSql(
  txId: string,
  status: string,
  updatedAt: string
): Promise<void> {
  if (!isSqlConfigured()) return;
  try {
    await db.execute(sql`
      UPDATE transactions
      SET status = ${status}, updated_at = ${updatedAt}
      WHERE id = ${txId}
    `);
  } catch (err) {
    console.error('Failed to update transaction status in Cloud SQL:', err);
  }
}

let liveChatTypingTableReady = false;

async function ensureLiveChatTypingTableSql(): Promise<void> {
  if (!isSqlConfigured() || liveChatTypingTableReady) return;
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS live_chat_typing (
      session_id TEXT PRIMARY KEY,
      user_typing_at BIGINT NOT NULL DEFAULT 0,
      admin_typing_at BIGINT NOT NULL DEFAULT 0,
      admin_typing_name TEXT NOT NULL DEFAULT ''
    )
  `);
  liveChatTypingTableReady = true;
}

export async function upsertLiveChatTypingInSql(
  sessionId: string,
  role: 'user' | 'admin',
  typing: boolean,
  adminName?: string,
  nowMs = Date.now()
): Promise<void> {
  if (!isSqlConfigured() || !sessionId) return;
  try {
    await ensureLiveChatTypingTableSql();
    const ts = typing ? nowMs : 0;
    if (role === 'user') {
      await db.execute(sql`
        INSERT INTO live_chat_typing (session_id, user_typing_at, admin_typing_at, admin_typing_name)
        VALUES (${sessionId}, ${ts}, 0, '')
        ON CONFLICT (session_id) DO UPDATE SET
          user_typing_at = ${ts}
      `);
    } else {
      const cleanName = String(adminName || '').slice(0, 80);
      await db.execute(sql`
        INSERT INTO live_chat_typing (session_id, user_typing_at, admin_typing_at, admin_typing_name)
        VALUES (${sessionId}, 0, ${ts}, ${cleanName})
        ON CONFLICT (session_id) DO UPDATE SET
          admin_typing_at = ${ts},
          admin_typing_name = CASE WHEN ${cleanName} <> '' THEN ${cleanName} ELSE live_chat_typing.admin_typing_name END
      `);
    }
  } catch (err) {
    console.error('Failed updating live chat typing in Cloud SQL:', err);
  }
}

export async function getLiveChatTypingMapFromSql(
  sessionIds: string[]
): Promise<Map<string, LiveChatTypingRecord>> {
  const out = new Map<string, LiveChatTypingRecord>();
  if (!isSqlConfigured() || !sessionIds.length) return out;
  try {
    await ensureLiveChatTypingTableSql();
    const res = await db.execute(sql`
      SELECT session_id, user_typing_at, admin_typing_at, admin_typing_name
      FROM live_chat_typing
      WHERE session_id IN (${sql.join(sessionIds.map((id) => sql`${id}`), sql`, `)})
    `);
    const rows = (res as { rows?: Array<Record<string, unknown>> }).rows || [];
    for (const r of rows) {
      const sid = String(r.session_id || '');
      if (!sid) continue;
      out.set(sid, {
        sessionId: sid,
        userTypingAtMs: Number(r.user_typing_at || 0),
        adminTypingAtMs: Number(r.admin_typing_at || 0),
        adminTypingName: String(r.admin_typing_name || ''),
      });
    }
  } catch (err) {
    console.error('Failed loading live chat typing from Cloud SQL:', err);
  }
  return out;
}
