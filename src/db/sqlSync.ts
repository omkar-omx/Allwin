import { waitUntil } from '@vercel/functions';
import { sql } from 'drizzle-orm';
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

const HYDRATE_TTL_MS = 4000;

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
        }
      : undefined;

    const seq = seqRows[0];
    const maxUserId = hydratedUsers.reduce((m, u) => Math.max(m, u.id), 10003);
    const maxBankId = bankRows.reduce((m, b) => Math.max(m, b.bid), 2001);
    const avRow = aviatorRows[0];

    bridge.applyHydratedSnapshot({
      nextUserId: Math.max(seq?.nextUserId ?? 10004, maxUserId + 1),
      nextTxSeq: Math.max(seq?.nextTxSeq ?? 1005, hydratedTransactions.length + 1001),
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
            nextUserId: sql`excluded.next_user_id`,
            nextTxSeq: sql`excluded.next_tx_seq`,
            nextBankId: sql`excluded.next_bank_id`,
            nextTicketSeq: sql`excluded.next_ticket_seq`,
            nextLiveChatSeq: sql`excluded.next_live_chat_seq`,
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
          history: aviatorState.history,
          myBetHistory: aviatorState.myBetHistory,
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
        history: aviatorState.history,
        myBetHistory: aviatorState.myBetHistory,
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

export async function hydrateSingleUserFromSql(userId: number): Promise<void> {
  if (!isSqlConfigured() || !bridge || !Number.isInteger(userId) || userId <= 0) return;
  try {
    const [uRows, sRows] = await Promise.all([
      db.select().from(usersTable).where(sql`${usersTable.id} = ${userId}`).limit(1),
      db
        .select({
          aviatorMinBet: siteSettingsTable.aviatorMinBet,
          aviatorMaxBet: siteSettingsTable.aviatorMaxBet,
          welcomeBonusRequiresDeposit: siteSettingsTable.welcomeBonusRequiresDeposit,
        })
        .from(siteSettingsTable)
        .limit(1),
    ]);
    const r = uRows[0];
    const s = sRows[0];
    if (s) {
      const snap = bridge.getSnapshot();
      bridge.applyHydratedSnapshot({
        siteSettings: {
          ...snap.siteSettings,
          aviatorMinBet: Number(s.aviatorMinBet || snap.siteSettings.aviatorMinBet),
          aviatorMaxBet: Number(s.aviatorMaxBet || snap.siteSettings.aviatorMaxBet),
          welcomeBonusRequiresDeposit: Boolean(s.welcomeBonusRequiresDeposit),
        },
      });
    }
    if (r) {
      const existing = bridge.getSnapshot().users;
      const mapped: UserAccount = {
        id: r.id,
        mobile: r.mobile,
        password: r.password,
        nickName: r.nickName,
        owncode: r.owncode,
        invitecode: r.invitecode,
        balance: Number(r.balance || 0),
        lockedWelcomeBonus: Number(r.lockedWelcomeBonus || 0),
        hasDeposited: Boolean(r.hasDeposited),
        vipLevel: Number(r.vipLevel || 0),
        vipExp: Number(r.vipExp || 0),
        claimedVipRewards: Array.isArray(r.claimedVipRewards) ? r.claimedVipRewards : [],
        vipRecords: Array.isArray(r.vipRecords) ? r.vipRecords : [],
        userPhoto: r.userPhoto || '1',
        status: r.status === 0 ? 0 : 1,
        withdrawLocked: Boolean(r.withdrawLocked),
        withdrawLockReason: r.withdrawLockReason || '',
        liveChatAllowed: Boolean(r.liveChatAllowed),
        createdate: r.createdate,
        lastLogin: r.lastLogin,
        token: r.token,
      };
      const merged = existing.filter((u) => u.id !== mapped.id);
      merged.push(mapped);
      bridge.applyHydratedSnapshot({ users: merged });
    }
  } catch (err) {
    console.error('Failed fast user/limits load for Aviator:', err);
  }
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
    const staticIds = (opts.userIds || []).filter((id) => Number.isInteger(id) && id > 0);
    const lockClause = opts.tryAdvisoryLock ? sql.raw('FOR UPDATE SKIP LOCKED') : sql.raw('FOR UPDATE');
    const staticIdsJson = JSON.stringify(staticIds);

    const runCombinedRead = async () => {
      const res = await tx.execute(sql`
        WITH av AS MATERIALIZED (
          SELECT
            round_id AS "roundId",
            version,
            history,
            my_bet_history AS "myBetHistory",
            live_state AS "liveState"
          FROM aviator_state
          WHERE id = 1
          ${lockClause}
        ),
        raw_ids AS (
          SELECT value::int AS id
          FROM jsonb_array_elements_text(${staticIdsJson}::jsonb) AS value
          WHERE value ~ '^[0-9]+$'
          UNION
          SELECT (elem->>'userId')::int AS id
          FROM av, jsonb_array_elements(COALESCE(av."liveState"->'activeBets', '[]'::jsonb)) AS elem
          WHERE (elem->>'userId') ~ '^[0-9]+$'
          UNION
          SELECT (elem->>'userId')::int AS id
          FROM av, jsonb_array_elements(COALESCE(av."liveState"->'queuedBets', '[]'::jsonb)) AS elem
          WHERE (elem->>'userId') ~ '^[0-9]+$'
        ),
        ordered_users AS MATERIALIZED (
          SELECT
            u.id,
            u.balance,
            u.locked_welcome_bonus AS "lockedWelcomeBonus",
            u.has_deposited AS "hasDeposited",
            u.vip_level AS "vipLevel",
            u.vip_exp AS "vipExp"
          FROM users u
          JOIN raw_ids r ON r.id = u.id
          ORDER BY u.id ASC
          FOR UPDATE OF u
        )
        SELECT
          (SELECT row_to_json(av) FROM av) AS av,
          (SELECT COALESCE(json_agg(ordered_users), '[]'::json) FROM ordered_users) AS "lockedUsers"
      `);
      const firstRow = (res as { rows?: Array<Record<string, unknown>> }).rows?.[0];
      return {
        avRow: (firstRow?.av as Record<string, unknown> | null | undefined) ?? null,
        lockedUsers: Array.isArray(firstRow?.lockedUsers)
          ? (firstRow.lockedUsers as Array<Record<string, unknown>>)
          : [],
      };
    };

    let { avRow, lockedUsers } = await runCombinedRead();

    if (!avRow) {
      if (opts.tryAdvisoryLock) {
        return { result: undefined as unknown as T, version: 0, skipped: true };
      }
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
      const retry = await runCombinedRead();
      avRow = retry.avRow;
      lockedUsers = retry.lockedUsers;
    }

    const sqlState: AviatorPersistedState | null = avRow
      ? {
          roundId: Number(avRow.roundId || 10001),
          version: Number(avRow.version || 1),
          history: Array.isArray(avRow.history) ? avRow.history : [],
          myBetHistory: Array.isArray(avRow.myBetHistory) ? avRow.myBetHistory : [],
          liveState:
            avRow.liveState && typeof avRow.liveState === 'object'
              ? (avRow.liveState as Record<string, unknown>)
              : null,
        }
      : null;

    const freshUsers = new Map<number, AviatorSqlUserBalanceRow>();
    for (const r of lockedUsers) {
      const uid = Number(r.id);
      if (!Number.isInteger(uid) || uid <= 0) continue;
      freshUsers.set(uid, {
        id: uid,
        balance: Number(r.balance || 0),
        lockedWelcomeBonus: Number(r.lockedWelcomeBonus || 0),
        hasDeposited: Boolean(r.hasDeposited),
        vipLevel: Number(r.vipLevel || 0),
        vipExp: Number(r.vipExp || 0),
      });
    }

    opts.onApplySqlState(sqlState, freshUsers);
    if (opts.shouldCommit && !opts.shouldCommit()) {
      return { result: undefined as unknown as T, version: Number(avRow?.version || 1), skipped: true };
    }
    const result = opts.runMutation();
    const afterSnap = opts.getSnapshotAfter();
    const nextVersion = Number(avRow?.version || 1) + 1;

    const modifiedUsers = opts.getModifiedUsersAfter().map((mod) => ({
      id: Math.trunc(mod.id),
      balance: Number(mod.balance),
      vip_exp: Math.round(Number(mod.vipExp || 0)),
      vip_level: Math.trunc(Number(mod.vipLevel || 0)),
    }));

    if (modifiedUsers.length === 0) {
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
    } else {
      const historyJson = JSON.stringify(afterSnap.history ?? []);
      const myBetHistoryJson = JSON.stringify(afterSnap.myBetHistory ?? []);
      const liveStateJson = afterSnap.liveState ? JSON.stringify(afterSnap.liveState) : null;
      const usersJson = JSON.stringify(modifiedUsers);
      await tx.execute(sql`
        WITH upd_av AS (
          UPDATE aviator_state
          SET
            round_id = ${afterSnap.roundId ?? 10001},
            version = ${nextVersion},
            history = ${historyJson}::jsonb,
            my_bet_history = ${myBetHistoryJson}::jsonb,
            live_state = ${liveStateJson}::jsonb,
            updated_at = NOW()
          WHERE id = 1
        )
        UPDATE users AS u
        SET
          balance = v.balance,
          vip_exp = v.vip_exp,
          vip_level = v.vip_level,
          updated_at = NOW()
        FROM jsonb_to_recordset(${usersJson}::jsonb)
          AS v(id int, balance double precision, vip_exp int, vip_level int)
        WHERE u.id = v.id
      `);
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
