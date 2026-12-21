import 'dotenv/config';
import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  type BetRecord,
  computeIssueWindow,
  createMockJwt,
  decodeMockJwt,
  generate5DResult,
  generateK3Result,
  generatePastWinGoResults,
  generateTRXResult,
  getIntervalConfig,
  mapSelectType,
} from './src/server/gameEngine.ts';
import {
  allocateBankId,
  allocateLiveChatId,
  allocateTicketId,
  allocateTxId,
  allocateUserId,
  appendLiveChatMessage,
  bankCardsByUser,
  type BankCardRecord,
  betsByUser,
  bumpTxSeq,
  demoUser,
  depositSessions,
  expireStaleLiveChatSessions,
  findSpecialPaymentLinkById,
  giftCodes,
  isUserLiveChatAllowed,
  liveChatSessions,
  type LiveChatSessionRecord,
  maskAccount,
  nowStr,
  persistLiveChatSessionNow,
  persistStoreToDisk,
  readDepositQrBinary,
  readLiveChatImage,
  redeemedGiftsByUser,
  serializeLiveChatSession,
  setLiveChatTypingMemory,
  settleUserBets,
  siteSettings,
  sortLiveChatSessionsQueue,
  sortSupportTicketsQueue,
  sortTransactionsQueue,
  supportTickets,
  type SupportTicketRecord,
  transactions,
  type TransactionRecord,
  type UserAccount,
  usersById,
  usersByMobile,
  verifyLiveChatImageToken,
  vipRewardTiers,
  wingoOverrides,
} from './src/server/store.ts';
import {
  buildDefaultDepositQrSvg,
  createDepositWindow,
  createSignedDepositSessionToken,
  DEPOSIT_SESSION_TTL_MS,
  getRemainingSeconds,
  isAllowedThirdPartyGame,
  isDepositSessionExpired,
  markMessagesSeen,
  sanitizeMessagesForCustomer,
  validateSupportTicketInput,
  validateUtrNumber,
  verifySignedDepositSessionToken,
} from './src/server/depositSupport.ts';
import {
  buildVipBenefitsForLevel,
  buildVipUserRewardsForLevel,
  canAccessGames,
  checkSpendAllowed,
  computeVipLevelForExp,
  getLockedBonusAmount,
  getUsableBalance,
} from './src/server/bonusVip.ts';
import {
  buildDepositQuickAmounts,
  getLotteryFamilyForAction,
  validateDepositAmount,
  validateLotteryBetBounds,
  validateWithdrawAmount,
} from './src/server/platformConfig.ts';
import {
  buildRealDailyProfitRank,
  computeRealPromotionStats,
  DEFAULT_REFERRAL_CODE,
  extractMobileDigits,
  hashPassword,
  isPasswordHashed,
  normalizeIndianMobile,
  resolveReferralCode,
  validatePasswordStrength,
  verifyPassword,
} from './src/server/authPromotion.ts';
import { createAdminRouter } from './src/server/adminRouter.ts';
import { AssetResolver, buildGameThumbnailSvg } from './src/server/assetResolver.ts';
import { aviatorEngine, ensureAviatorSynced, getAviatorSyncVersion, withAviatorTransaction } from './src/server/aviatorStore.ts';
import { isSqlConfigured } from './src/db/index.ts';
import {
  ensureDepositQrLoaded,
  ensureSqlHydrated,
  flushSqlSync,
  getLiveChatTypingMapFromSql,
  getTransactionStatusFromSql,
  isSqlHydrated,
  submitDepositAtomicToSql,
  submitSpecialPaymentAtomicToSql,
  upsertLiveChatTypingInSql,
} from './src/db/sqlSync.ts';
import { requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import { getOrCreateFirebaseUser, getTransactionsForFirebaseUid } from './src/db/users.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveExistingPath(...candidates: string[]): string {
  for (const candidate of candidates) {
    try {
      if (fs.existsSync(candidate)) return candidate;
    } catch {
      // try next
    }
  }
  return candidates[0];
}

const ASSET_ROOT_DIR = fs.existsSync(path.resolve(__dirname, 'public/index.html'))
  ? __dirname
  : process.cwd();
const WEBAPI_DIR = resolveExistingPath(
  path.resolve(__dirname, 'dkh/api/webapi'),
  path.resolve(process.cwd(), 'dkh/api/webapi')
);
const PAY_CHECKOUT_HTML = resolveExistingPath(
  path.resolve(__dirname, 'public/pay-checkout.html'),
  path.resolve(process.cwd(), 'public/pay-checkout.html')
);
const SUPPORT_HTML = resolveExistingPath(
  path.resolve(__dirname, 'public/support.html'),
  path.resolve(process.cwd(), 'public/support.html')
);
const AVIATOR_DIR = resolveExistingPath(
  path.resolve(__dirname, 'public/aviator'),
  path.resolve(process.cwd(), 'public/aviator')
);
const assetResolver = new AssetResolver(ASSET_ROOT_DIR);

const ALLWIN_LOGO = '/src/assets/images/allwin_logo.png';
const ALLWIN_ICON = '/src/assets/images/allwin_icon_1797126213914.jpg';
const ALLWIN_HERO_WELCOME = '/src/assets/images/allwin_hero_welcome_1797126216509.jpg';
const ALLWIN_HERO_AVIATOR = '/src/assets/images/allwin_hero_aviator_1797126216236.jpg';
const ALLWIN_HERO_UPI = '/src/assets/images/allwin_hero_upi_1797126218329.jpg';

const BANK_CATALOG: Array<{ bankID: number; bankName: string; bankLogo: string; reserved: string }> = [
  { bankID: 16, bankName: 'STATE BANK OF INDIA (SBI)', bankLogo: '/assets/png/bank-0d9eee86.png', reserved: '1' },
  { bankID: 17, bankName: 'HDFC BANK', bankLogo: '/assets/png/bank-0d9eee86.png', reserved: '1' },
  { bankID: 18, bankName: 'ICICI BANK', bankLogo: '/assets/png/bank-0d9eee86.png', reserved: '1' },
  { bankID: 19, bankName: 'AXIS BANK', bankLogo: '/assets/png/bank-0d9eee86.png', reserved: '1' },
  { bankID: 20, bankName: 'KOTAK MAHINDRA BANK', bankLogo: '/assets/png/bank-0d9eee86.png', reserved: '1' },
  { bankID: 21, bankName: 'PUNJAB NATIONAL BANK', bankLogo: '/assets/png/bank-0d9eee86.png', reserved: '1' },
  { bankID: 22, bankName: 'BANK OF BARODA', bankLogo: '/assets/png/bank-0d9eee86.png', reserved: '1' },
  { bankID: 23, bankName: 'UPI (GPAY / PHONEPE / PAYTM)', bankLogo: '/assets/png/bank-0d9eee86.png', reserved: '1' },
];

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '8mb' }));
app.use(express.urlencoded({ extended: true }));

// CORS headers (avoid wildcard '*' when credentials are enabled)
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization, AR-REAL-IP, noLoading, x-admin-token'
  );
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

const STATELESS_WEBAPI_ACTIONS = new Set([
  'GetHomeSettings',
  'GetBannerList',
  'GetGameCategoryList',
  'GetLotteryCategoryList',
  'GetHotLotteryList',
  'GetAllGameList',
  'GetElectronWithChildGame',
  'GetVideWithChildGame',
  'GetSlotGamesList',
  'GetThirdGameCategory',
  'GetThirdGameList',
  'GetSmallGameOrFishList',
  'ChampionEntrance',
  'GetSiteMessageList',
  'GetSitePopMsgList',
  'GetActivityList',
  'GetFirstRechargeList',
  'GetCustomerServiceTypelist',
  'GetCustomerServiceList',
  'GetAgentServiceList',
  'GetCustomerServiceGroup',
  'GetAgentServiceTypeList',
  'GetSelfCustomerServiceLink',
  'GetAppDownloadUrl',
  'GetUrlAddress',
  'GetLoadedSetting',
  'GetSettingByKey',
  'GetAgreement',
  'GetProtocols',
  'RegisterState',
  'GetTypeList',
  'GetK3TypeList',
  'Get5DtypeList',
  'GetTRXtypeList',
  'GetGameIssue',
  'GetGameK3Issue',
  'GetGame5DIssue',
  'GetTRXGameIssue',
  'GetEmerdList',
  'GetK3NoaverageEmerdList',
  'GetNoaverage5DEmerdList',
  'GetTRXNoaverageEmerdList',
  'GetHomeGrandAwardPageList',
  'GetGrandAwardPageList',
  'GetGrandAwardConfigList',
  'GetActiveSetting',
  'GetTaskList',
  'GetCurrentActivityTasks',
  'GetCodeWashAmount',
  'GetDailyAwardCount',
  'GetContinuousSignInRecharges',
  'GetContinuousSinInList',
  'GetTotalRebateRules',
]);

const FORCE_SQL_ACTIONS = new Set([
  'Login',
  'Register',
  'NewSetWithdrawal',
  'GameBetting',
  'GameTRXBetting',
  'K3GameBetting',
  'Game5DBetting',
  'ConversionRedEnvelope',
  'GetRedEnvelope',
  'AddReceiveAward',
]);

// Lazy Cloud SQL hydration on incoming backend requests (bypass static catalog/assets for fast first paint)
const ensureSqlMiddleware: express.RequestHandler = async (req, res, next) => {
  try {
    const cleanPath = req.originalUrl.split('?')[0];

    if (
      cleanPath === '/api/game-thumb' ||
      cleanPath === '/chat-links.js' ||
      cleanPath.startsWith('/api/live-chat/image/')
    ) {
      return next();
    }
    if (cleanPath === '/admin' || cleanPath === '/admin/' || cleanPath.endsWith('.html')) {
      return next();
    }
    if (
      cleanPath.startsWith('/aviator/') &&
      /\.(css|js|png|svg|jpg|jpeg|webp|gif|woff2|mp3|ico)$/i.test(cleanPath)
    ) {
      return next();
    }
    if (
      (cleanPath === '/api/user/access-status' ||
        cleanPath === '/api/support/me' ||
        cleanPath === '/api/live-chat/status') &&
      !req.headers.authorization
    ) {
      return next();
    }

    const webapiMatch = /^\/(?:dkh\/)?api\/webapi\/([^/?#]+)/i.exec(cleanPath);
    const webapiAction = webapiMatch ? webapiMatch[1] : '';
    if (webapiAction && STATELESS_WEBAPI_ACTIONS.has(webapiAction)) {
      return next();
    }

    const isAviatorPoll = cleanPath.startsWith('/api/aviator/') || (req.method === 'GET' && cleanPath === '/admin/api/aviator');
    if (isAviatorPoll) {
      const hasToken = Boolean(req.headers.authorization || (typeof req.query?.token === 'string' && req.query.token.trim()));
      if (!isSqlHydrated() && (hasToken || req.method !== 'GET' || cleanPath.startsWith('/admin/'))) {
        await ensureSqlHydrated(false);
      }
      return next();
    }

    const isTypingHeartbeat = req.method === 'POST' && /^\/api\/live-chat\/[^/]+\/typing$/i.test(cleanPath);
    if (isTypingHeartbeat) {
      if (!isSqlHydrated()) {
        await ensureSqlHydrated(false);
      }
      return next();
    }

    const forceRefresh =
      cleanPath.startsWith('/admin/api') ||
      (webapiAction ? FORCE_SQL_ACTIONS.has(webapiAction) : false) ||
      (cleanPath === '/api/support/tickets' && req.method === 'GET' && req.query.markSeen === '1') ||
      (cleanPath === '/api/live-chat/status' && req.method === 'GET' && (req.query.markRead === '1' || req.query.live === '1')) ||
      (req.method === 'POST' &&
        (cleanPath.startsWith('/api/support/tickets') ||
          cleanPath.startsWith('/api/live-chat/')));
    await ensureSqlHydrated(forceRefresh);
    next();
  } catch (error: unknown) {
    console.error('SQL hydration middleware error:', error);
    res.status(503).json({
      ok: false,
      code: 1,
      msg: 'Database is temporarily unavailable. Please try again shortly.',
      error: 'Database is temporarily unavailable. Please try again shortly.',
    });
  }
};

app.use(['/dkh/api', '/api', '/admin', '/aviator'], ensureSqlMiddleware);

app.get('/api/game-thumb', (req, res) => {
  const title = String(req.query.title || '').slice(0, 48);
  const vendor = String(req.query.vendor || '').slice(0, 32);
  const kind = String(req.query.kind || '').slice(0, 24);
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=31536000');
  const realSprite =
    assetResolver.resolveSpriteSvg(title) ||
    (kind.toLowerCase() === 'category' ? assetResolver.resolveSpriteSvg(kind) : null) ||
    (!title || title.toLowerCase() === vendor.toLowerCase() ? assetResolver.resolveSpriteSvg(vendor) : null);
  if (realSprite) {
    return res.send(realSprite);
  }
  return res.send(buildGameThumbnailSvg({ title, vendor, kind }));
});

function successRes(data: unknown, msg = 'Succeed') {
  return {
    data,
    code: 0,
    msg,
    msgCode: 0,
    serviceNowTime: nowStr(),
  };
}

function failRes(code: number, msg: string, msgCode = code, data: unknown = null) {
  return {
    data,
    code,
    msg,
    msgCode,
    serviceNowTime: nowStr(),
  };
}

function getTokenUserId(req: express.Request): number | undefined {
  const auth = req.headers.authorization || '';
  const bearerToken = auth.replace(/^Bearer\s+/i, '').trim();
  const queryToken = typeof req.query?.token === 'string' ? req.query.token.trim() : '';
  const bodyToken = typeof req.body?.token === 'string' ? req.body.token.trim() : '';
  const token = bearerToken || queryToken || bodyToken;
  if (!token) return undefined;
  const payload = decodeMockJwt(token);
  return payload && typeof payload.id === 'number' && Number.isInteger(payload.id) && payload.id > 0
    ? payload.id
    : undefined;
}

function getAuthUser(req: express.Request): UserAccount | null {
  const uid = getTokenUserId(req);
  if (!uid) return null;
  const existing = usersById.get(uid);
  if (existing && existing.status !== 0) {
    return existing;
  }
  return null;
}

// Cache static JSON .php payloads from dkh/api/webapi/
const STATIC_JSON_SKIP = new Set(['GetSitePopMsgList', 'GetBannerList', 'GetSiteMessageList', 'RegisterState']);
const staticJsonCache = new Map<string, any>();

function makeThumbUrl(title: string, vendor: string, kind: string): string {
  return `/api/game-thumb?title=${encodeURIComponent(title || vendor || kind)}&vendor=${encodeURIComponent(vendor || '')}&kind=${encodeURIComponent(kind || '')}`;
}

function rewriteExternalMediaUrl(url: unknown, title: string, vendor: string, kind: string): string {
  const raw = typeof url === 'string' ? url.trim() : '';
  if (!raw) return makeThumbUrl(title, vendor, kind);
  // Keep working CDN hosts (ossimg.diuacting.com, ossimg.yuk87k786d.com, etc.) intact;
  // only replace dead legacy hosts that fail DNS/HTML.
  if (/^https?:\/\/(?:in555\.site|p7game\.xyz)(?:\/|$)/i.test(raw)) {
    return makeThumbUrl(title, vendor, kind);
  }
  return raw;
}

function resolveLotteryThumb(codeOrName: string): string {
  const s = String(codeOrName || '').toLowerCase();
  if (s.includes('trx')) return '/assets/png/wingoissue-01be2fcd.png';
  if (s.includes('k3')) return '/assets/png/icon-k3-dabf0a83.png';
  if (s.includes('5d')) return '/assets/png/icon-5d-dadd282e.png';
  if (s.includes('win')) return '/assets/png/icon-wg-b65da4c5.png';
  return makeThumbUrl(codeOrName || 'Lottery', 'ALL WIN', 'lottery');
}

function loadStaticPhpJson(action: string): any | null {
  if (STATIC_JSON_SKIP.has(action)) {
    return null;
  }
  if (staticJsonCache.has(action)) {
    const cached = staticJsonCache.get(action);
    return cached ? { ...cached, serviceNowTime: nowStr() } : null;
  }
  const filePath = path.join(WEBAPI_DIR, `${action}.php`);
  if (!fs.existsSync(filePath)) {
    staticJsonCache.set(action, null);
    return null;
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf8').trim();
    if (raw.startsWith('{')) {
      const parsed = JSON.parse(raw);
      if (action === 'GetHomeSettings' && parsed.data) {
        parsed.data.projectName = 'All Win';
        parsed.data.projectLogo = ALLWIN_LOGO;
        parsed.data.headLogo = ALLWIN_LOGO;
        parsed.data.webIco = ALLWIN_ICON;
        parsed.data.dollarSign = '₹';
        parsed.data.areaPhoneLenList = [{ area: '+91', len: '10' }];
        parsed.data.isSelfCustomerService = false;
        parsed.data.webSiteUrl = '';
        parsed.data.eventRegionConfigList = [];
      }
      if (action === 'GetGameCategoryList' && Array.isArray(parsed.data)) {
        parsed.data = parsed.data.map((cat: any) => ({
          ...cat,
          categoryImg: rewriteExternalMediaUrl(
            cat?.categoryImg,
            cat?.categoryCode || cat?.categoryName || 'Games',
            'ALL WIN',
            'category'
          ),
        }));
      }
      if (action === 'GetAllGameList' && parsed.data) {
        const patchPopularList = (arr: any[]) =>
          arr.map((item: any) => {
            if (!item) return item;
            const isAviator = item.gameCode === '800' || item.gameNameEn === 'Aviator';
            return {
              ...item,
              imgUrl: isAviator
                ? '/aviator/images/aviator-img.png'
                : rewriteExternalMediaUrl(
                    item.imgUrl,
                    item.gameNameEn || item.gameCode || 'Game',
                    item.vendorCode || 'POPULAR',
                    'popular'
                  ),
            };
          });

        if (Array.isArray(parsed.data.flash)) {
          parsed.data.flash = parsed.data.flash.map((item: any) => {
            if (!item) return item;
            const isAviator = item.gameID === '800' || item.gameNameEn === 'Aviator';
            return {
              ...item,
              img: isAviator
                ? '/aviator/images/aviator-img.png'
                : rewriteExternalMediaUrl(
                    item.img,
                    item.gameNameEn || item.gameID || 'Flash',
                    item.vendorCode || 'MINI',
                    'flash'
                  ),
            };
          });
        }
        if (Array.isArray(parsed.data.fish)) {
          parsed.data.fish = parsed.data.fish.map((item: any) => ({
            ...item,
            img: rewriteExternalMediaUrl(
              item?.img,
              item?.gameNameEn || item?.gameID || 'Fishing',
              item?.vendorCode || 'FISH',
              'fish'
            ),
          }));
        }
        for (const catKey of ['sport', 'video', 'slot', 'chess'] as const) {
          if (Array.isArray(parsed.data[catKey])) {
            parsed.data[catKey] = parsed.data[catKey].map((item: any) => ({
              ...item,
              vendorImg: rewriteExternalMediaUrl(
                item?.vendorImg,
                item?.slotsName || item?.vendorCode || catKey,
                item?.vendorCode || catKey,
                catKey
              ),
            }));
          }
        }
        if (Array.isArray(parsed.data.lottery)) {
          parsed.data.lottery = parsed.data.lottery.map((item: any) => ({
            ...item,
            categoryImg: item?.categoryImg
              ? rewriteExternalMediaUrl(
                  item.categoryImg,
                  item?.categoryCode || item?.categoryName || 'Lottery',
                  'ALL WIN',
                  'lottery'
                )
              : resolveLotteryThumb(item?.categoryCode || item?.categoryName || ''),
          }));
        }
        if (parsed.data.popular && typeof parsed.data.popular === 'object') {
          if (Array.isArray(parsed.data.popular.platformList)) {
            parsed.data.popular.platformList = patchPopularList(parsed.data.popular.platformList);
          }
          if (Array.isArray(parsed.data.popular.clicksTopList)) {
            const rest = patchPopularList(
              parsed.data.popular.clicksTopList.filter((item: any) => item?.gameCode !== '800')
            );
            parsed.data.popular.clicksTopList = [
              {
                vendorId: '23',
                vendorCode: 'TB_Chess',
                gameCode: '800',
                gameNameEn: 'Aviator',
                imgUrl: '/aviator/images/aviator-img.png',
                imgUrl2: '',
                winOdds: 97.6,
              },
              ...rest,
            ];
          }
          if (Array.isArray(parsed.data.popular.clicksVideoTopList)) {
            parsed.data.popular.clicksVideoTopList = patchPopularList(
              parsed.data.popular.clicksVideoTopList
            );
          }
        }
        if (Array.isArray(parsed.data.awardRecordList)) {
          parsed.data.awardRecordList = parsed.data.awardRecordList.map((item: any) => ({
            ...item,
            imgUrl: rewriteExternalMediaUrl(
              item?.imgUrl,
              item?.gameName || 'Winner',
              'AWARD',
              'popular'
            ),
          }));
        }
      }
      if ((action === 'GetElectronWithChildGame' || action === 'GetVideWithChildGame') && Array.isArray(parsed.data)) {
        const kind = action === 'GetVideWithChildGame' ? 'video' : 'slot';
        parsed.data = parsed.data.map((group: any) => ({
          ...group,
          childList: Array.isArray(group?.childList)
            ? group.childList.map((child: any) => ({
                ...child,
                img: rewriteExternalMediaUrl(
                  child?.img,
                  child?.gameNameEn || child?.gameID || kind,
                  child?.vendorCode || group?.vendorCode || kind,
                  kind
                ),
              }))
            : [],
        }));
      }
      staticJsonCache.set(action, parsed);
      return { ...parsed, serviceNowTime: nowStr() };
    }
  } catch (err) {
    console.warn(`[API] Failed to parse static JSON for ${action}:`, err);
  }
  staticJsonCache.set(action, null);
  return null;
}

function loadDailyProfitRank(): any {
  return successRes(buildRealDailyProfitRank(usersById, betsByUser));
}



const apiRouter = express.Router();

apiRouter.all('/:action', (req, res) => {
  const action = req.params.action;
  const body = req.body || {};

  // 1. Check static JSON endpoints directly from the imported PHP files
  const staticPayload = loadStaticPhpJson(action);
  if (staticPayload) {
    return res.json(staticPayload);
  }

  // 2. Public endpoints (no auth required)
  if (action === 'GetBannerList') {
    return res.json(
      successRes([
        { url: '/#/activity/FirstRecharge', bannerUrl: ALLWIN_HERO_WELCOME },
        { url: '/aviator', bannerUrl: ALLWIN_HERO_AVIATOR },
        { url: '/#/wallet/Recharge', bannerUrl: ALLWIN_HERO_UPI },
      ])
    );
  }

  if (action === 'GetSiteMessageList') {
    const now = nowStr();
    return res.json(
      successRes({
        list: [
          {
            title: 'Welcome to All Win',
            siteMessage:
              'Welcome to All Win! Enjoy Aviator, WinGo, K3, and 5D with instant ₹ INR UPI deposits and fast withdrawals.',
            sort: 1,
            addtime: now,
          },
          {
            title: 'Account Security Reminder',
            siteMessage:
              'For your safety, never share your OTP, UPI PIN, or password with anyone. All Win support is available 24/7 inside the app.',
            sort: 2,
            addtime: now,
          },
        ],
        pageNo: 1,
        totalPage: 1,
        totalCount: 2,
      })
    );
  }

  if (action === 'RegisterState') {
    return res.json(
      successRes({
        isOpenRegisterSMS: '0',
        isOpenRegisterEmail: '0',
        registerEmailState: '0',
        registerMobileState: '1',
        registerPrivacyChecked: '0',
        registerStateMsg: null,
        isOpenForgetPasswordSMS: '0',
        isOpenForgetPasswordEmail: '0',
        isOpenAddWithdrawSMS: '0',
        isOpenAddWithdrawEmail: '0',
        isOpenCaptcha: '0',
        isOpenRegisterCaptcha: '0',
        isOpenGoogleVerifySms: '0',
        isOpenGoogleVerifyEmail: '0',
        addBankCardOpenEmail: '0',
        isOpenExternalAccount: '0',
        isInvitecode: '0',
        defaultReferralCode: DEFAULT_REFERRAL_CODE,
      })
    );
  }

  if (action === 'GetDailyProfitRank') {
    return res.json(loadDailyProfitRank());
  }

  if (action === 'GetCustomerServiceTypelist') {
    return res.json(successRes([{ typeID: 3, typeName: '24/7 Ticket & Live Support' }]));
  }

  if (action === 'GetCustomerServiceList' || action === 'GetAgentServiceList') {
    return res.json(
      successRes([
        {
          id: 1,
          name: 'All Win 24/7 Support Center',
          url: '/support?from=app',
          typeID: 3,
        },
      ])
    );
  }

  if (action === 'GetCustomerServiceGroup' || action === 'GetAgentServiceTypeList') {
    return res.json(
      successRes({
        status: 1,
        mainTitle: 'All Win 24/7 Customer Support',
        subTitle: 'Submit a ticket for QR deposit, withdrawal, or game issues.',
        url: '/support?from=app',
        imageUrl: ALLWIN_ICON,
      })
    );
  }

  if (action === 'GetSelfCustomerServiceLink') {
    return res.json(successRes('/support?from=app'));
  }

  if (action === 'GetAppDownloadUrl') {
    return res.json(successRes({ androidUrl: '', iosUrl: '' }));
  }

  if (action === 'GetUrlAddress' || action === 'GetLoadedSetting' || action === 'GetSettingByKey') {
    return res.json(successRes({}));
  }

  if (action === 'GetSmallGameOrFishList') {
    const allGames = loadStaticPhpJson('GetAllGameList');
    const gameType = Number(body.gameType ?? 8);
    if (gameType === 3 && Array.isArray(allGames?.data?.fish)) {
      return res.json(successRes(allGames.data.fish));
    }
    if (Array.isArray(allGames?.data?.flash)) {
      return res.json(successRes(allGames.data.flash));
    }
    return res.json(
      successRes([
        {
          gameID: '800',
          gameCode: '800',
          gameNameEn: 'Aviator',
          img: '/aviator/images/aviator-img.png',
          vendorId: 23,
          vendorCode: 'TB_Chess',
          imgUrl2: '',
          customGameType: 0,
        },
      ])
    );
  }

  if (action === 'GetLotteryCategoryList' || action === 'GetHotLotteryList') {
    const allGames = loadStaticPhpJson('GetAllGameList');
    return res.json(successRes(allGames?.data?.lottery || []));
  }

  if (action === 'GetSlotGamesList') {
    const electron = loadStaticPhpJson('GetElectronWithChildGame');
    const reqVendor = String(body.vendorCode || body.vendorId || body.slotsTypeID || '').trim().toLowerCase();
    const groups = Array.isArray(electron?.data) ? electron.data : [];
    const list: any[] = [];
    for (const grp of groups) {
      const children = Array.isArray(grp?.childList) ? grp.childList : [];
      for (const ch of children) {
        if (
          !reqVendor ||
          String(ch.vendorCode || '').toLowerCase() === reqVendor ||
          String(ch.vendorId || '').toLowerCase() === reqVendor
        ) {
          list.push(ch);
        }
      }
    }
    return res.json(successRes(list));
  }

  if (action === 'GetThirdGameCategory') {
    const cats = loadStaticPhpJson('GetGameCategoryList');
    return res.json(successRes(Array.isArray(cats?.data) ? cats.data : []));
  }

  if (action === 'GetThirdGameList') {
    const allGames = loadStaticPhpJson('GetAllGameList');
    const list = Array.isArray(allGames?.data?.flash) ? allGames.data.flash : [];
    return res.json(successRes({ list, pageNo: 1, totalPage: 1, totalCount: list.length }));
  }

  if (action === 'GetGameUrl') {
    const authUser = getAuthUser(req);
    const active = authUser || demoUser;
    if (authUser && !canAccessGames(authUser, siteSettings.welcomeBonusRequiresDeposit)) {
      return res.json(
        failRes(1, 'Please complete your first deposit to unlock your ₹30 Welcome Bonus and open games.', 0, {
          requiresDeposit: true,
          redirectUrl: '/#/wallet/Recharge?depositRequired=1',
        })
      );
    }
    const gameCode = String(body.gameCode || '').trim();
    const vendorCode = String(body.vendorCode || '').trim();
    if (!isAllowedThirdPartyGame(gameCode, vendorCode)) {
      return res.json(failRes(1, 'Something went wrong', 0));
    }
    const launchUrl = `/aviator?token=${encodeURIComponent(active.token)}&game=${encodeURIComponent(gameCode)}&vendor=${encodeURIComponent(vendorCode || 'TB_Chess')}`;
    return res.json(successRes({ url: launchUrl }));
  }

  if (action === 'GetHomeGrandAwardPageList' || action === 'GetGrandAwardPageList') {
    return res.json(successRes({ list: [], pageNo: 1, totalPage: 1, totalCount: 0 }));
  }

  // 3. Authentication endpoints
  if (action === 'Register') {
    const mobileCheck = normalizeIndianMobile(body.username);
    if (!mobileCheck.ok) {
      return res.json(failRes(1, mobileCheck.error, 0));
    }
    const pwdCheck = validatePasswordStrength(body.pwd);
    if (!pwdCheck.ok) {
      return res.json(failRes(1, pwdCheck.error, 0));
    }
    const mobile = mobileCheck.mobile;
    if (usersByMobile.has(mobile)) {
      return res.json(failRes(1, 'Phone number has already been registered', 111));
    }
    const id = allocateUserId();
    const nickName = `AllWin${String(id).slice(-5)}`;
    const owncode = String(Math.floor(10000000000 + Math.random() * 89999999999));
    const expiresIn = Math.floor(Date.now() / 1000) + 86400;
    const token = createMockJwt({
      id,
      mobile,
      status: 1,
      expire: expiresIn,
      codechorkamukala: nickName,
    });
    const welcomeBonus = Math.max(0, Number(siteSettings.welcomeBonusAmount ?? 30));
    const requireDep = Boolean(siteSettings.welcomeBonusRequiresDeposit);
    const invitecode = resolveReferralCode(body.invitecode);
    const user: UserAccount = {
      id,
      mobile,
      password: hashPassword(pwdCheck.password),
      nickName,
      owncode,
      invitecode,
      balance: Number(welcomeBonus.toFixed(2)),
      lockedWelcomeBonus: requireDep ? Number(welcomeBonus.toFixed(2)) : 0,
      hasDeposited: !requireDep || welcomeBonus <= 0,
      vipLevel: 0,
      vipExp: 0,
      claimedVipRewards: [],
      vipRecords: [],
      userPhoto: '1',
      status: 1,
      withdrawLocked: false,
      withdrawLockReason: '',
      createdate: nowStr(),
      lastLogin: nowStr(),
      token,
    };
    usersByMobile.set(mobile, user);
    usersById.set(id, user);
    persistStoreToDisk();
    return res.json(
      successRes({
        tokenHeader: 'Bearer ',
        token,
        expiresIn,
        refreshToken: token,
        invitecode,
      })
    );
  }

  if (action === 'Login') {
    const mobile = extractMobileDigits(body.username);
    const pwd = String(body.pwd ?? '').trim();
    if (!mobile || !pwd) {
      return res.json(failRes(1, 'Please enter your registered mobile number and password.', 0));
    }
    const user = usersByMobile.get(mobile);
    if (!user) {
      return res.json(
        failRes(1, 'Phone number is not registered. Please register first.', 0, {
          tokenHeader: 'Bearer ',
          token: null,
          expiresIn: 0,
          refreshToken: null,
          passwordErrorNum: 0,
          passwordErrorMaxNum: 30,
        })
      );
    }
    if (user.status === 0) {
      return res.json(failRes(1, 'Account has been suspended by admin.', 0));
    }
    if (!verifyPassword(pwd, user.password)) {
      return res.json(
        failRes(1, 'Incorrect phone number or password.', 0, {
          tokenHeader: 'Bearer ',
          token: null,
          expiresIn: 0,
          refreshToken: null,
          passwordErrorNum: 1,
          passwordErrorMaxNum: 30,
        })
      );
    }
    // Upgrade legacy plaintext password to scrypt hash on successful login
    if (!isPasswordHashed(user.password)) {
      user.password = hashPassword(pwd);
    }
    const expiresIn = Math.floor(Date.now() / 1000) + 86400;
    const token = createMockJwt({
      id: user.id,
      mobile: user.mobile,
      status: 1,
      expire: expiresIn,
      codechorkamukala: user.nickName,
    });
    user.token = token;
    user.lastLogin = nowStr();
    persistStoreToDisk();
    return res.json(
      successRes({
        expiresIn,
        tokenHeader: 'Bearer ',
        token,
        refreshToken: token,
        passwordErrorNum: 0,
        passwordErrorMaxNum: 30,
      })
    );
  }

  if (action === 'LoginOff') {
    return res.json(successRes(true));
  }

  if (action === 'RefreshToken') {
    const authUser = getAuthUser(req);
    if (!authUser) {
      return res.status(401).json(failRes(4, 'No operation permission', 2));
    }
    const expiresIn = Math.floor(Date.now() / 1000) + 86400;
    return res.json(
      successRes({
        tokenHeader: 'Bearer ',
        token: authUser.token,
        refreshToken: authUser.token,
        expiresIn,
      })
    );
  }

  // 4. Authenticated endpoints (resolve user from Bearer token)
  const user = getAuthUser(req);

  if (action === 'GetUserInfo') {
    if (!user) {
      return res.status(401).json(failRes(4, 'No operation permission', 2));
    }
    settleUserBets(user);
    return res.json(
      successRes({
        userId: user.id,
        userPhoto: user.userPhoto,
        userName: `91${user.mobile}`,
        nickName: user.nickName,
        amount: user.balance,
        uRate: siteSettings.usdtRate,
        amountofCode: 0.0,
        isWithdraw: null,
        message: null,
        withdrawCount: 0,
        addTime: user.createdate,
        userLoginDate: user.lastLogin,
        startTime: null,
        endTime: null,
        fee: 0.0,
        unRead: 1,
        facebookAppID: null,
        googleAppID: null,
        twitterAppID: null,
        keyCode: null,
        trxRate: 10.0,
        uGold: 0.0,
        googleVerify: 0,
        isvalidator: 0,
        isRePwd: '1',
        integral: 0,
        isOpenPointMall: '0',
        isOpenAmountOfCode: '1',
        isOpenOfficialRechargeInputDialog: '0',
        isAllowUserAddUSDT: '1',
        isShowWalletTotalCT: '0',
        isShowRechargeBankList: '0',
        isPopupCommissionSwitch: '0',
        groupDataShowAuth: [11, 12, 15, 16, 17, 18, 19, 20].map((id) => ({ id, isShow: true })),
        verifyMethods: { mobile: `91${user.mobile}`, email: '', google: '0' },
        regType: 1,
        userGroupAuth: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
        bindReward: 0.0,
        isGoogle: '0',
        isOpenChampion: '0',
        isAllowWithdraw: 1,
        vipLevel: user.vipLevel,
        lockedWelcomeBonus: getLockedBonusAmount(user, siteSettings.welcomeBonusRequiresDeposit),
        usableBalance: getUsableBalance(user, siteSettings.welcomeBonusRequiresDeposit),
        hasDeposited: Boolean(user.hasDeposited),
        canAccessGames: canAccessGames(user, siteSettings.welcomeBonusRequiresDeposit),
        requiresDeposit: !canAccessGames(user, siteSettings.welcomeBonusRequiresDeposit),
      })
    );
  }

  if (action === 'GetBalance' || action === 'GetUserAmount' || action === 'RecoverBalance') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    settleUserBets(user);
    return res.json(successRes({ amount: user.balance }));
  }

  if (action === 'GetAllwallets') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    settleUserBets(user);
    const vendors = [
      'Lottery', 'TB_Chess', 'Wickets9', 'CQ9', 'MG', 'JDB', 'DG', 'CMD',
      'SaBa', 'EVO_Video', 'JILI', 'Card365', 'V8Card', 'AG_Video', 'PG', 'TB', 'WM_Video', 'SEXY_Video',
    ];
    const userTx = transactions.filter((t) => t.userId === user.id && t.status === 'approved');
    const totalRecharge = Number(
      userTx.filter((t) => t.type === 'deposit').reduce((acc, t) => acc + t.amount, 0).toFixed(2)
    );
    const totalWithdraw = Number(
      userTx.filter((t) => t.type === 'withdrawal').reduce((acc, t) => acc + t.amount, 0).toFixed(2)
    );
    return res.json(
      successRes({
        thidGameBalanceList: vendors.map((vendorCode, idx) => ({
          vendorCode,
          balance: idx === 0 ? user.balance : 0,
        })),
        totalWithdraw,
        totalRecharge,
      })
    );
  }

  if (action === 'GetAllowBetSetting') {
    if (user && !canAccessGames(user, siteSettings.welcomeBonusRequiresDeposit)) {
      return res.json(
        successRes({
          canDirectToGame: false,
          userRechargeTimes: 0,
          allowNoRechargeGame: '0',
          userRechargeAmount: 0,
          lowestRechargeAmountToGame: String(siteSettings.minDeposit || 300),
          requiresDeposit: true,
          redirectUrl: '/#/wallet/Recharge?depositRequired=1',
        })
      );
    }
    const approvedDeposits = user
      ? transactions.filter((t) => t.userId === user.id && t.type === 'deposit' && t.status === 'approved')
      : [];
    const totalDeposited = Number(
      approvedDeposits.reduce((acc, t) => acc + Number(t.amount || 0), 0).toFixed(2)
    );
    return res.json(
      successRes({
        canDirectToGame: true,
        userRechargeTimes: approvedDeposits.length,
        allowNoRechargeGame: '1',
        userRechargeAmount: totalDeposited,
        lowestRechargeAmountToGame: '0',
        requiresDeposit: false,
      })
    );
  }

  // 5. WinGo Lottery endpoints
  if (action === 'GetTypeList') {
    return res.json(
      successRes([
        { typeID: 4, typeName: 'Win Go 30s', intervalM: 0.5, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 100 },
        { typeID: 1, typeName: 'Win Go 1Min', intervalM: 1, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 99 },
        { typeID: 2, typeName: 'Win Go 3Min', intervalM: 3, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 98 },
        { typeID: 3, typeName: 'Win Go 5Min', intervalM: 5, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 97 },
      ])
    );
  }

  if (action === 'GetGameIssue') {
    const typeId = Number(body.typeId || 1);
    const win = computeIssueWindow(typeId, new Date());
    return res.json(
      successRes({
        issueNumber: win.issueNumber,
        startTime: win.startTime,
        endTime: win.endTime,
        serviceTime: win.serviceTime,
        intervalM: win.intervalM,
      })
    );
  }

  if (action === 'GetNoaverageEmerdList') {
    const typeId = Number(body.typeId || 1);
    const pageNo = Math.max(1, Number(body.pageNo || 1));
    const pageSize = Math.max(1, Math.min(50, Number(body.pageSize || 10)));
    const allResults = generatePastWinGoResults(typeId, 50, new Date(), wingoOverrides);
    const start = (pageNo - 1) * pageSize;
    return res.json(
      successRes({
        list: allResults.slice(start, start + pageSize),
        pageNo,
        totalPage: Math.ceil(allResults.length / pageSize),
        totalCount: allResults.length,
      })
    );
  }

  if (action === 'GetEmerdList') {
    const makeRow = (type: number, typeName: string, vals: number[]) => ({
      type,
      typeName,
      type_Number: 0,
      number_0: vals[0],
      number_1: vals[1],
      number_2: vals[2],
      number_3: vals[3],
      number_4: vals[4],
      number_5: vals[5],
      number_6: vals[6],
      number_7: vals[7],
      number_8: vals[8],
      number_9: vals[9],
    });
    return res.json(
      successRes([
        makeRow(5, 'Interval Number', [8, 12, 6, 15, 9, 11, 7, 14, 10, 13]),
        makeRow(4, 'Avg Missing', [9, 11, 8, 10, 7, 12, 9, 10, 11, 8]),
        makeRow(3, 'Max Continued', [2, 3, 2, 1, 2, 2, 3, 1, 2, 2]),
        makeRow(2, 'Missing', [3, 0, 5, 2, 7, 1, 4, 8, 2, 6]),
        makeRow(1, 'Frequency', [10, 12, 9, 11, 8, 10, 13, 9, 10, 8]),
      ])
    );
  }

  if (action === 'GetLastFiveIssueNumberResult') {
    const typeId = Number(body.typeId || 1);
    const recent = generatePastWinGoResults(typeId, 5, new Date(), wingoOverrides);
    return res.json(successRes(recent.map((r) => ({ issueNumber: r.issueNumber, number: r.number }))));
  }

  if (action === 'GameBetting' || action === 'GameTRXBetting' || action === 'K3GameBetting' || action === 'Game5DBetting') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    const amount = Number(body.amount || 0);
    const betCount = Number(body.betCount || 1);
    const totalAmount = Number((amount * betCount).toFixed(2));
    if (totalAmount <= 0) {
      return res.json(failRes(7, 'Param is Invalid', 6));
    }
    const typeId = Number(body.typeId || 1);
    const lotteryFamily = getLotteryFamilyForAction(action, typeId);
    const lotteryCheck = validateLotteryBetBounds(totalAmount, lotteryFamily, siteSettings);
    if (!lotteryCheck.ok) {
      return res.json(failRes(1, lotteryCheck.error, 0));
    }
    const spendCheck = checkSpendAllowed(user, totalAmount, siteSettings.welcomeBonusRequiresDeposit);
    if (!spendCheck.ok) {
      return res.json(
        failRes(1, spendCheck.error, spendCheck.reason === 'welcome_bonus_locked' ? 0 : 142)
      );
    }
    user.balance = Number((user.balance - totalAmount).toFixed(2));
    user.vipExp += Math.round(totalAmount);
    user.vipLevel = Math.max(user.vipLevel, computeVipLevelForExp(user.vipExp, vipRewardTiers));
    const fee = Number((totalAmount * 0.02).toFixed(2));
    const realAmount = Number((totalAmount - fee).toFixed(2));
    const issueNumber = String(body.issuenumber || body.issueNumber || computeIssueWindow(typeId).issueNumber);
    const record: BetRecord = {
      orderNumber: `WG${Date.now()}${Math.floor(Math.random() * 100)}`,
      userId: user.id,
      typeId,
      issueNumber,
      amount,
      betCount,
      totalAmount,
      realAmount,
      fee,
      selectType: mapSelectType(body.selectType ?? '11'),
      rawSelectType: body.selectType ?? '11',
      gameType: Number(body.gameType || 1),
      addTime: nowStr(),
      state: 2,
      profitAmount: 0,
    };
    const existing = betsByUser.get(user.id) || [];
    existing.unshift(record);
    betsByUser.set(user.id, existing);
    persistStoreToDisk();
    return res.json(successRes(null, 'Succeed'));
  }

  if (action === 'GetMyEmerdList' || action === 'GetNewMyEmerdList' || action === 'GetMyK3EmerdList' || action === 'GetMy5DEmerdList') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    settleUserBets(user);
    const typeId = body.typeId ? Number(body.typeId) : null;
    const pageNo = Math.max(1, Number(body.pageNo || 1));
    const pageSize = Math.max(1, Number(body.pageSize || 10));
    const all = (betsByUser.get(user.id) || []).filter((b) => (typeId ? b.typeId === typeId : true));
    const start = (pageNo - 1) * pageSize;
    return res.json(
      successRes({
        list: all.slice(start, start + pageSize),
        pageNo,
        totalPage: Math.max(1, Math.ceil(all.length / pageSize)),
        totalCount: all.length,
      })
    );
  }

  if (action === 'GetWinTheLotteryResult' || action === 'GetTrxWinTheLotteryResult' || action === 'GetK3TheLotteryResult' || action === 'GetD5TheLotteryResult') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    settleUserBets(user);
    const issueNumber = String(body.issueNumber || '');
    const match = (betsByUser.get(user.id) || []).find((b) => b.issueNumber === issueNumber);
    return res.json(successRes(match ? [match] : []));
  }

  // 6. K3, 5D, TRX game types & issues
  if (action === 'GetK3TypeList') {
    return res.json(
      successRes([
        { typeID: 9, typeName: 'K3 1Min', intervalM: 1, scope: '5|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 1 },
        { typeID: 10, typeName: 'K3 3Min', intervalM: 3, scope: '5|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 2 },
        { typeID: 11, typeName: 'K3 5Min', intervalM: 5, scope: '5|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 3 },
        { typeID: 12, typeName: 'K3 10Min', intervalM: 10, scope: '5|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 4 },
      ])
    );
  }

  if (action === 'Get5DtypeList') {
    return res.json(
      successRes([
        { typeID: 5, typeName: '5D 1Min', intervalM: 1, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 1 },
        { typeID: 6, typeName: '5D 3Min', intervalM: 3, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 2 },
        { typeID: 7, typeName: '5D 5Min', intervalM: 5, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 3 },
        { typeID: 8, typeName: '5D 10Min', intervalM: 10, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 4 },
      ])
    );
  }

  if (action === 'GetTRXtypeList') {
    return res.json(
      successRes([
        { typeID: 13, typeName: 'Trx Win 1Min', intervalM: 1, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 4 },
        { typeID: 14, typeName: 'Trx Win 3Min', intervalM: 3, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 3 },
        { typeID: 15, typeName: 'Trx Win 5Min', intervalM: 5, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 2 },
        { typeID: 16, typeName: 'Trx Win 30s', intervalM: 0.5, scope: '1|10|100|1000', betMultiple: '1|5|10|20|50|100', sort: 1 },
      ])
    );
  }

  if (action === 'GetGameK3Issue' || action === 'GetGame5DIssue' || action === 'GetTRXGameIssue') {
    const typeId = Number(body.typeId || 9);
    const win = computeIssueWindow(typeId, new Date());
    const lastPast = new Date(Date.now() - win.intervalSeconds * 1000);
    const lastWin = computeIssueWindow(typeId, lastPast);
    return res.json(
      successRes({
        predraw: {
          issueNumber: win.issueNumber,
          startTime: win.startTime,
          endTime: win.endTime,
          serviceTime: win.serviceTime,
          intervalM: win.intervalM,
        },
        settled: {
          issueNumber: lastWin.issueNumber,
          sumCount: 10,
          premium: action === 'GetGameK3Issue' ? '235' : '1,4,7,2,8',
        },
        issueNumber: win.issueNumber,
        startTime: win.startTime,
        endTime: win.endTime,
        serviceTime: win.serviceTime,
        intervalM: win.intervalM,
      })
    );
  }

  if (action === 'GetK3NoaverageEmerdList') {
    const typeId = Number(body.typeId || 9);
    const { intervalSeconds } = getIntervalConfig(typeId);
    const list = Array.from({ length: 10 }, (_, idx) => {
      const w = computeIssueWindow(typeId, new Date(Date.now() - (idx + 1) * intervalSeconds * 1000));
      return generateK3Result(typeId, w.issueNumber);
    });
    return res.json(successRes({ list, pageNo: 1, totalPage: 5, totalCount: 50 }));
  }

  if (action === 'GetNoaverage5DEmerdList') {
    const typeId = Number(body.typeId || 5);
    const { intervalSeconds } = getIntervalConfig(typeId);
    const list = Array.from({ length: 10 }, (_, idx) => {
      const w = computeIssueWindow(typeId, new Date(Date.now() - (idx + 1) * intervalSeconds * 1000));
      return generate5DResult(typeId, w.issueNumber);
    });
    return res.json(successRes({ list, pageNo: 1, totalPage: 5, totalCount: 50 }));
  }

  if (action === 'GetTRXNoaverageEmerdList') {
    const typeId = Number(body.typeId || 13);
    const { intervalSeconds } = getIntervalConfig(typeId);
    const list = Array.from({ length: 10 }, (_, idx) => {
      const w = computeIssueWindow(typeId, new Date(Date.now() - (idx + 1) * intervalSeconds * 1000));
      return generateTRXResult(typeId, w.issueNumber);
    });
    return res.json(successRes({ list, pageNo: 1, totalPage: 5, totalCount: 50 }));
  }

  // 7. Activity, Promotion, VIP, Wallet & Messages
  if (action === 'GetActivityList') {
    return res.json(
      successRes({
        list: [
          { bannerTitle: 'All Win First Deposit Bonus up to ₹10,000', bannerID: 71, bannerUrl: ALLWIN_HERO_WELCOME, jumpType: 2, contents: '/activity/FirstRecharge' },
          { bannerTitle: 'All Win Aviator Crash — Win up to 100X', bannerID: 66, bannerUrl: ALLWIN_HERO_AVIATOR, jumpType: 1, contents: '' },
          { bannerTitle: 'Instant UPI Deposits & INR Withdrawals', bannerID: 62, bannerUrl: ALLWIN_HERO_UPI, jumpType: 2, contents: '/wallet/Recharge' },
        ],
        pageNo: 1,
        totalPage: 1,
        totalCount: 3,
      })
    );
  }

  if (action === 'GetFirstRechargeList') {
    return res.json(
      successRes([
        { id: 1, rewardAmount: 60, rechargeAmount: 300, order: 1, state: 1, canReceive: true, isFinshed: false },
        { id: 2, rewardAmount: 150, rechargeAmount: 1000, order: 2, state: 1, canReceive: true, isFinshed: false },
        { id: 3, rewardAmount: 300, rechargeAmount: 3000, order: 3, state: 1, canReceive: false, isFinshed: false },
        { id: 4, rewardAmount: 600, rechargeAmount: 10000, order: 4, state: 1, canReceive: false, isFinshed: false },
        { id: 5, rewardAmount: 2000, rechargeAmount: 30000, order: 5, state: 1, canReceive: false, isFinshed: false },
      ])
    );
  }

  if (action === 'NewPromotion') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    const hostOrigin = `${req.protocol}://${req.get('host')}`;
    const stats = computeRealPromotionStats(user, usersById.values(), transactions, betsByUser, new Date());
    return res.json(
      successRes({
        mylink: `${hostOrigin}/#/register?r_code=${user.owncode}`,
        aglink: user.owncode,
        mycode: stats.mycode,
        children_Lv_1_Count: stats.children_Lv_1_Count,
        children_Lv_Count_X: stats.children_Lv_Count_X,
        children_Lv_1_Count_Add: stats.children_Lv_1_Count_Add,
        children_Lv_Count_X_Add: stats.children_Lv_Count_X_Add,
        children_Lv_1_Count_Add_Yesterday: stats.children_Lv_1_Count_Add_Yesterday,
        children_Lv_Count_X_Add_Yesterday: stats.children_Lv_Count_X_Add_Yesterday,
        children_Lv_1_RechargesSumCount: stats.children_Lv_1_RechargesSumCount,
        children_Lv_RechargesSumCount: stats.children_Lv_RechargesSumCount,
        children_Lv_1_FirstRechargesCount: stats.children_Lv_1_FirstRechargesCount,
        children_Lv_FirstRechargesCount: stats.children_Lv_FirstRechargesCount,
        children_Lv_1_RechargesSumAmount: stats.children_Lv_1_RechargesSumAmount,
        children_Lv_RechargesSumAmount: stats.children_Lv_RechargesSumAmount,
        children_Lv_RebateAmount_Yesterday: stats.children_Lv_RebateAmount_Yesterday,
        children_Lv_1_RebateAmount_Yesterday: stats.children_Lv_1_RebateAmount_Yesterday,
        children_Lv_1_RebateAmount_X_Yesterday: stats.children_Lv_1_RebateAmount_X_Yesterday,
        children_Lv_RebateAmount_Week: stats.children_Lv_RebateAmount_Week,
        children_Lv_RebateAmount: stats.children_Lv_RebateAmount,
      })
    );
  }

  if (action === 'TeamDayReport') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    const stats = computeRealPromotionStats(user, usersById.values(), transactions, betsByUser, new Date());
    const reqLv = Number(body.lv || 0);
    const filterUid = body.userId ? Number(body.userId) : null;
    const dayPrefix = String(body.day || '').slice(0, 10);
    const pageNo = Math.max(1, Number(body.pageNo || 1));
    const pageSize = Math.max(1, Math.min(50, Number(body.pageSize || 10)));

    const filteredSubs = stats.teamSubordinates.filter((sub) => {
      const subLv = stats.subordinateLevels.get(sub.id) || 1;
      if (reqLv > 0 && subLv !== reqLv) return false;
      if (filterUid && sub.id !== filterUid) return false;
      return true;
    });

    let betCountSum = 0;
    let betAmountSum = 0;
    let firstRecahrgeCount = 0;
    let firstRecahrgeAmountSum = 0;
    let recahrgeCount = 0;
    let recahrgeAmountSum = 0;
    let rebateAmountSum = 0;

    const rows = filteredSubs.map((sub) => {
      const subLv = stats.subordinateLevels.get(sub.id) || 1;
      const rate = subLv === 1 ? 0.006 : 0.002;
      const subBets = (betsByUser.get(sub.id) || []).filter((b) =>
        dayPrefix ? String(b.addTime || '').startsWith(dayPrefix) : true
      );
      const subBetAmt = subBets.reduce((acc, b) => acc + Number(b.totalAmount || 0), 0);
      const subRebate = Number((subBetAmt * rate).toFixed(2));
      const subDeps = transactions.filter(
        (t) =>
          t.type === 'deposit' &&
          t.status === 'approved' &&
          t.userId === sub.id &&
          (dayPrefix ? String(t.createdAt || '').startsWith(dayPrefix) : true)
      );
      const subDepAmt = subDeps.reduce((acc, t) => acc + Number(t.amount || 0), 0);

      betCountSum += subBets.length;
      betAmountSum += subBetAmt;
      recahrgeCount += subDeps.length;
      recahrgeAmountSum += subDepAmt;
      if (subDeps.length > 0) {
        firstRecahrgeCount += 1;
        firstRecahrgeAmountSum += Number(subDeps[subDeps.length - 1].amount || 0);
      }
      rebateAmountSum += subRebate;

      return {
        userID: sub.id,
        lv: subLv,
        rechargeAmount: Number(subDepAmt.toFixed(2)),
        lotteryAmount: Number(subBetAmt.toFixed(2)),
        rebateAmount: subRebate,
        searchTime: dayPrefix || nowStr().slice(0, 10),
      };
    });

    const start = (pageNo - 1) * pageSize;
    return res.json(
      successRes({
        betCountSum,
        betAmountSum: Number(betAmountSum.toFixed(2)),
        firstRecahrgeCount,
        firstRecahrgeAmountSum: Number(firstRecahrgeAmountSum.toFixed(2)),
        recahrgeCount,
        recahrgeAmountSum: Number(recahrgeAmountSum.toFixed(2)),
        rebateAmountSum: Number(rebateAmountSum.toFixed(2)),
        list: rows.slice(start, start + pageSize),
        pageNo,
        totalPage: Math.max(1, Math.ceil(rows.length / pageSize)),
        totalCount: rows.length,
      })
    );
  }

  if (action === 'GetPromotionRecord') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    const stats = computeRealPromotionStats(user, usersById.values(), transactions, betsByUser, new Date());
    const startDate = String(body.startDate || '').trim();
    const endDate = String(body.endDate || '').trim();
    const pageNo = Math.max(1, Number(body.pageNo || 1));
    const pageSize = Math.max(1, Math.min(50, Number(body.pageSize || 10)));
    const matching = stats.directSubordinates.filter((sub) => {
      if (startDate && sub.createdate < startDate) return false;
      if (endDate && sub.createdate > endDate) return false;
      return true;
    });
    const start = (pageNo - 1) * pageSize;
    const list = matching.slice(start, start + pageSize).map((sub) => ({
      userID: sub.id,
      userName: `91${sub.mobile.slice(0, 2)}****${sub.mobile.slice(-2)}`,
      nickName: sub.nickName,
      bindTime: sub.createdate,
    }));
    return res.json(
      successRes({
        list,
        pageNo,
        totalPage: Math.max(1, Math.ceil(matching.length / pageSize)),
        totalCount: matching.length,
      })
    );
  }

  if (action === 'GetCommissionDetails') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    const stats = computeRealPromotionStats(user, usersById.values(), transactions, betsByUser, new Date());
    return res.json(
      successRes({
        settlementTime: String(body.date || nowStr().slice(0, 10)),
        children_LotteryAmount_Users: stats.teamSubordinates.length,
        rebateAmount_Last: stats.children_Lv_RebateAmount_Yesterday,
        rebateAmount: stats.children_Lv_RebateAmount,
        list: [],
      })
    );
  }

  if (action === 'GetPartnerRewards' || action === 'GetPartnerRewardsDeatilList') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    return res.json(
      successRes({
        invitationCount: 0,
        effectiveCount: 0,
        totalAmount: 0,
        list: [],
        pageNo: 1,
        totalPage: 1,
        totalCount: 0,
      })
    );
  }

  if (action === 'GetVipUsers') {
    const active = user || demoUser;
    active.vipLevel = Math.max(active.vipLevel, computeVipLevelForExp(active.vipExp, vipRewardTiers));
    return res.json(
      successRes({
        vipLevel: active.vipLevel,
        exp: active.vipExp,
        nickName: active.nickName,
        userPhoto: active.userPhoto,
        settlementDate: 15,
      })
    );
  }

  if (action === 'GetVipUserLevelDetail' || action === 'GetAllVipLevelList') {
    const active = user || demoUser;
    active.vipLevel = Math.max(active.vipLevel, computeVipLevelForExp(active.vipExp, vipRewardTiers));
    const levels = vipRewardTiers.map((tier) => ({
      id: tier.level,
      vipName: tier.vipName,
      upgrade: tier.requiredExp,
      relegation: tier.relegationExp,
      deductExp: Math.round(tier.requiredExp / 2),
      status: 1,
      currentExp: active.vipExp,
      relegationExp: 0,
      amount: 1,
      upgradeStatus: active.vipLevel >= tier.level ? 1 : 0,
    }));
    return res.json(successRes(levels));
  }

  if (action === 'GetListVipLevel') {
    const reqLevel = Math.max(1, Math.min(10, Number(body.vipLevel || 1)));
    const tier = vipRewardTiers.find((t) => t.level === reqLevel) || vipRewardTiers[0];
    return res.json(successRes(buildVipBenefitsForLevel(tier)));
  }

  if (action === 'GetListVipUserRewards') {
    const active = user || demoUser;
    active.vipLevel = Math.max(active.vipLevel, computeVipLevelForExp(active.vipExp, vipRewardTiers));
    const reqLevel = Math.max(1, Math.min(10, Number(body.vipLevel || 1)));
    const tier = vipRewardTiers.find((t) => t.level === reqLevel) || vipRewardTiers[0];
    return res.json(
      successRes(buildVipUserRewardsForLevel(tier, active.vipLevel, active.claimedVipRewards || []))
    );
  }

  if (action === 'AddReceiveAward') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    user.vipLevel = Math.max(user.vipLevel, computeVipLevelForExp(user.vipExp, vipRewardTiers));
    const vipLevel = Math.floor(Number(body.vipLevel || 0));
    const rewardType = Math.floor(Number(body.rewardType || 0));
    const tier = vipRewardTiers.find((t) => t.level === vipLevel);
    if (!tier || (rewardType !== 1 && rewardType !== 2)) {
      return res.json(failRes(1, 'Invalid VIP reward selection.', 0));
    }
    if (user.vipLevel < tier.level) {
      return res.json(failRes(1, `Reach ${tier.vipName} to claim this reward.`, 0));
    }
    const claimKey = `${tier.level}:${rewardType}`;
    if (!Array.isArray(user.claimedVipRewards)) user.claimedVipRewards = [];
    if (user.claimedVipRewards.includes(claimKey)) {
      return res.json(failRes(1, 'You have already claimed this VIP reward.', 0));
    }
    const rewardAmount = rewardType === 1 ? tier.levelUpReward : tier.monthlyReward;
    if (rewardAmount <= 0) {
      return res.json(failRes(1, 'No reward amount configured for this tier.', 0));
    }
    user.claimedVipRewards.push(claimKey);
    user.balance = Number((user.balance + rewardAmount).toFixed(2));
    if (!Array.isArray(user.vipRecords)) user.vipRecords = [];
    user.vipRecords.unshift({
      id: `VIP-${Date.now()}`,
      type: rewardType,
      vipLevel: tier.level,
      remark:
        rewardType === 1
          ? `${tier.vipName} Level-Up Reward`
          : `${tier.vipName} Monthly Reward`,
      awardAmount: rewardAmount,
      experience: user.vipExp,
      createTime: nowStr(),
    });
    persistStoreToDisk();
    return res.json(successRes({ balance: rewardAmount, integral: 0 }, 'VIP reward claimed!'));
  }

  if (action === 'GetPageListVipUserRecord') {
    const active = user || demoUser;
    const pageNo = Math.max(1, Number(body.pageNo || 1));
    const pageSize = Math.max(1, Math.min(50, Number(body.pageSize || 10)));
    const all = Array.isArray(active.vipRecords) ? active.vipRecords : [];
    const start = (pageNo - 1) * pageSize;
    return res.json(
      successRes({
        list: all.slice(start, start + pageSize),
        pageNo,
        totalPage: Math.max(1, Math.ceil(all.length / pageSize)),
        totalCount: all.length,
      })
    );
  }

  if (action === 'GetMessageList') {
    const active = user || demoUser;
    const locked = getLockedBonusAmount(active, siteSettings.welcomeBonusRequiresDeposit);
    const welcomeText =
      locked > 0
        ? `Welcome to All Win! You received a ₹${locked} Welcome Bonus. Complete your first deposit to unlock and use it across Aviator & Lottery games.`
        : `Welcome to All Win! Your wallet is unlocked and ready to play Aviator, WinGo, K3, and 5D.`;
    return res.json(
      successRes({
        list: [
          {
            messageID: 1,
            title: locked > 0 ? `₹${locked} Welcome Bonus (Deposit to Unlock)` : 'Welcome to All Win',
            messages: welcomeText,
            state: 0,
            addTime: nowStr(),
          },
        ],
        pageNo: 1,
        totalPage: 1,
        totalCount: 1,
      })
    );
  }

  if (action === 'GetPayTypeName') {
    const minDep = Math.max(1, Number(siteSettings.minDeposit || 300));
    const maxDep = Math.max(minDep, Number(siteSettings.maxDeposit || 50000));
    return res.json(
      successRes({
        typelist: [
          {
            payID: 2,
            payTypeID: 0,
            payName: 'QR Pay',
            paySysName: 'QR Pay',
            payNameUrl: '/api/deposit/qr-image',
            payNameUrl2: '/api/deposit/qr-image',
            minPrice: minDep,
            maxPrice: maxDep,
            scope: null,
            typeName: 'QR Pay',
            typeNameCode: 0,
            maxRechargeRifts: 0.0,
            sort: 10,
          },
        ],
      })
    );
  }

  if (action === 'GetRechargeTypes') {
    const minDep = Math.max(1, Number(siteSettings.minDeposit || 300));
    const maxDep = Math.max(minDep, Number(siteSettings.maxDeposit || 50000));
    const quickVals = buildDepositQuickAmounts(minDep, maxDep);
    const quickAmounts = quickVals.map((v) => ({
      rechargeAmount: v,
      giftAmount: 0,
    }));

    const rechargetypelist = [
      {
        payTypeID: 1023,
        payID: 2,
        payName: 'Instant QR Pay',
        paySysName: 'QR',
        miniPrice: minDep,
        maxPrice: maxDep,
        scope: quickVals.join('|'),
        paySendUrl: '/pay/checkout',
        parameters: '',
        startTime: '00:00',
        endTime: '24:00',
        rechargeRifts: 0,
        c2cUnitAmount: null,
        quickConfig: '',
        quickConfigList: quickAmounts,
        random: 0.819226,
        sort: 90000,
      },
    ];

    return res.json(
      successRes({
        rechargetypelist,
        banklist: null,
        localUsdtlist: null,
        thirdPayBankList: null,
      })
    );
  }

  if (action === 'GetRechargeRecord') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    const pageNo = Math.max(1, Number(body.pageNo || 1));
    const pageSize = Math.max(1, Math.min(50, Number(body.pageSize || 10)));
    const stateFilter = body.state !== undefined && body.state !== null ? Number(body.state) : -1;
    const payIdFilter = body.payId !== undefined && body.payId !== null ? Number(body.payId) : -1;

    const mapStatus = (st: TransactionRecord['status']) => (st === 'approved' ? 1 : st === 'rejected' ? 2 : 0);
    const mapPayId = (ch: string) => {
      const c = ch.toLowerCase();
      if (c.includes('usdt')) return 11;
      if (c.includes('phonepe') || c.includes('paytm')) return 1;
      return 2;
    };

    const filtered = sortTransactionsQueue(
      transactions
        .filter((t) => (t.type === 'deposit' || t.type === 'special_charge') && t.userId === user.id)
        .filter((t) => (stateFilter === -1 ? true : mapStatus(t.status) === stateFilter))
        .filter((t) => (payIdFilter === -1 ? true : mapPayId(t.channel) === payIdFilter))
    );

    const start = (pageNo - 1) * pageSize;
    const list = filtered.slice(start, start + pageSize).map((t) => {
      const pid = mapPayId(t.channel);
      return {
        rechargeNumber: t.id,
        addTime: t.createdAt,
        type: pid,
        price: t.amount,
        state: mapStatus(t.status),
        uRate: pid === 11 ? siteSettings.usdtRate : null,
        uGold: 0,
        payID: pid,
        payName: t.channel,
      };
    });

    return res.json(
      successRes({
        list,
        pageNo,
        totalPage: Math.max(1, Math.ceil(filtered.length / pageSize)),
        totalCount: filtered.length,
      })
    );
  }

  if (action === 'GetWithdrawalTypes') {
    return res.json(
      successRes({
        withdrawlist: [
          {
            withdrawID: 1,
            name: 'BANK CARD',
            withBeforeImgUrl: '/assets/png/bank-0d9eee86.png',
            withAfterImgUrl: '/assets/png/bank-0d9eee86.png',
            isAdd: 0,
          },
          {
            withdrawID: 3,
            name: 'USDT',
            withBeforeImgUrl: '/assets/png/usdt-40311708.png',
            withAfterImgUrl: '/assets/png/usdt-40311708.png',
            isAdd: 0,
          },
        ],
      })
    );
  }

  if (action === 'getWithdrawals') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    settleUserBets(user);
    const withdrawId = Number(body.withdrawid ?? body.withdrawId ?? 1) === 3 ? 3 : 1;
    const allCards = bankCardsByUser.get(user.id) || [];
    const matchingCards = allCards.filter((c) => c.withType === withdrawId);
    const todayPrefix = nowStr().slice(0, 10);
    const todayWithdrawCount = transactions.filter(
      (t) => t.type === 'withdrawal' && t.userId === user.id && t.createdAt.startsWith(todayPrefix)
    ).length;

    const withdrawalslist = matchingCards.map((c) => ({
      bid: c.bid,
      bankName: c.bankName,
      beneficiaryName: c.beneficiaryName,
      accountNo: maskAccount(c.accountNo),
      ifsCode: c.ifsCode,
      withType: c.withType,
      mobileNo: maskAccount(c.mobileNo),
      bankProvince: '',
      bankCity: '',
      bankAddress: '',
    }));

    return res.json(
      successRes({
        lastBandCarkName: matchingCards[0]?.beneficiaryName || user.nickName,
        withdrawalslist,
        withdrawalsrule: {
          withdrawCount: todayWithdrawCount,
          withdrawRemainingCount: Math.max(0, 3 - todayWithdrawCount),
          startTime: '00:00',
          endTime: '23:59',
          fee: 0,
          minPrice: withdrawId === 3 ? 10 : Math.max(1, Number(siteSettings.minWithdraw || 110)),
          maxPrice: Math.max(
            withdrawId === 3 ? 10 : Math.max(1, Number(siteSettings.minWithdraw || 110)),
            Number(siteSettings.maxWithdraw || 50000)
          ),
          amount: user.balance,
          amountofCode: 0,
          canWithdrawAmount: getUsableBalance(user, siteSettings.welcomeBonusRequiresDeposit),
          c2cUnitAmount: 0,
          uRate: siteSettings.usdtRate || 86,
          uGold: 0,
        },
      })
    );
  }

  if (action === 'GetBankList') {
    const withdrawId = Number(body.withdrawid ?? body.withdrawId ?? 1);
    if (withdrawId === 3) {
      return res.json(
        successRes({
          banklist: [{ bankID: 99, bankLogo: '/assets/png/usdt-40311708.png', bankName: 'TRC', reserved: '1' }],
        })
      );
    }
    return res.json(successRes({ banklist: BANK_CATALOG }));
  }

  if (action === 'SetWithdrawalBankCard') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    const accountNo = String(body.accountno || body.accountNo || '').trim();
    const beneficiaryName = String(body.beneficiaryname || body.beneficiaryName || user.nickName).trim();
    const bankId = Number(body.bankid || body.bankId || 16);
    const ifsCode = String(body.ifsccode || body.ifsCode || 'SBIN0001234').trim();
    const mobileNo = String(body.mobileno || body.mobileNo || user.mobile).trim();
    const email = String(body.email || '').trim();
    if (!accountNo || !beneficiaryName) {
      return res.json(failRes(7, 'Please enter beneficiary name and account number', 6));
    }
    const foundBank = BANK_CATALOG.find((b) => b.bankID === bankId);
    const card: BankCardRecord = {
      bid: allocateBankId(),
      userId: user.id,
      withType: 1,
      bankId,
      bankName: foundBank?.bankName || 'STATE BANK OF INDIA (SBI)',
      beneficiaryName,
      accountNo,
      ifsCode,
      mobileNo,
      email,
      createdAt: nowStr(),
    };
    const existing = bankCardsByUser.get(user.id) || [];
    existing.unshift(card);
    bankCardsByUser.set(user.id, existing);
    persistStoreToDisk();
    return res.json(successRes(null, 'Succeed'));
  }

  if (action === 'SetWithdrawalUsdt') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    const usdtAddress = String(body.usdtaddress || body.usdtAddress || '').trim();
    const remarkName = String(body.usdtRemarkName || user.nickName).trim();
    if (usdtAddress.length < 10) {
      return res.json(failRes(7, 'Please enter a valid USDT TRC20 address', 6));
    }
    const card: BankCardRecord = {
      bid: allocateBankId(),
      userId: user.id,
      withType: 3,
      bankId: Number(body.bankid || 99),
      bankName: 'TRC',
      beneficiaryName: remarkName || 'USDT Wallet',
      accountNo: usdtAddress,
      ifsCode: 'TRC20',
      mobileNo: user.mobile,
      email: '',
      createdAt: nowStr(),
    };
    const existing = bankCardsByUser.get(user.id) || [];
    existing.unshift(card);
    bankCardsByUser.set(user.id, existing);
    persistStoreToDisk();
    return res.json(successRes(null, 'Succeed'));
  }

  if (action === 'NewSetWithdrawal') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    settleUserBets(user);
    const amount = Number(body.amount || 0);
    const bid = Number(body.bid || 0);
    const withType = Number(body.type || 1) === 3 ? 3 : 1;

    if (user.withdrawLocked) {
      const reason =
        (user.withdrawLockReason || '').trim() ||
        'Your withdrawal is temporarily locked for account review.';
      return res.json(
        failRes(1, `Withdrawal Locked: ${reason} Please contact Customer Care to resolve.`, 0)
      );
    }

    const lockedBonus = getLockedBonusAmount(user, siteSettings.welcomeBonusRequiresDeposit);
    if (lockedBonus > 0 && !user.hasDeposited) {
      return res.json(
        failRes(
          1,
          `Your ₹${lockedBonus} Welcome Bonus is locked until your first deposit. Please deposit first to unlock and withdraw!`,
          0
        )
      );
    }
    const wdrCheck = validateWithdrawAmount(
      amount,
      siteSettings.minWithdraw,
      siteSettings.maxWithdraw,
      withType === 3
    );
    if (!wdrCheck.ok) {
      return res.json(failRes(1, wdrCheck.error, 0));
    }
    const withdrawCheck = checkSpendAllowed(user, amount, siteSettings.welcomeBonusRequiresDeposit);
    if (!withdrawCheck.ok) {
      return res.json(
        failRes(1, withdrawCheck.error, withdrawCheck.reason === 'welcome_bonus_locked' ? 0 : 142)
      );
    }
    const cards = bankCardsByUser.get(user.id) || [];
    const selectedCard = cards.find((c) => c.bid === bid) || cards.find((c) => c.withType === withType);
    if (!selectedCard) {
      return res.json(failRes(1, 'Please add a bank account or USDT address first', 143));
    }

    user.balance = Number((user.balance - amount).toFixed(2));
    const txId = allocateTxId('WDR');
    const now = nowStr();
    const record: TransactionRecord = {
      id: txId,
      type: 'withdrawal',
      userId: user.id,
      mobile: user.mobile,
      amount: Number(amount.toFixed(2)),
      channel: withType === 3 ? 'USDT' : selectedCard.bankName || 'BANK CARD',
      reference: `${selectedCard.beneficiaryName} · ${selectedCard.accountNo}`,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    };
    transactions.unshift(record);
    persistStoreToDisk();

    return res.json(
      successRes({
        shonuid: user.id,
        serial: txId,
        amount: record.amount,
        type: withType,
        time: now,
      })
    );
  }

  if (action === 'GetWithdrawLog') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    const pageNo = Math.max(1, Number(body.pageNo || 1));
    const pageSize = Math.max(1, Math.min(50, Number(body.pageSize || 10)));
    const typeFilter = body.type !== undefined && body.type !== null ? Number(body.type) : -1;

    const mapType = (ch: string) => (ch.toLowerCase().includes('usdt') ? 3 : 1);
    const mapState = (st: TransactionRecord['status']) => (st === 'approved' ? 1 : st === 'rejected' ? 2 : 0);

    const filtered = transactions
      .filter((t) => t.type === 'withdrawal' && t.userId === user.id)
      .filter((t) => (typeFilter === -1 ? true : mapType(t.channel) === typeFilter));

    const start = (pageNo - 1) * pageSize;
    const list = filtered.slice(start, start + pageSize).map((t, idx) => {
      const wType = mapType(t.channel);
      const st = mapState(t.status);
      return {
        withdrawID: start + idx + 1,
        type: wType,
        withdrawNumber: t.id,
        withdrawName: wType === 3 ? 'USDT' : 'BANK CARD',
        price: t.amount,
        addTime: t.createdAt,
        realityAmount: t.amount,
        remark: t.status === 'pending' ? 'Processing' : t.status === 'approved' ? 'Paid' : 'Rejected (Refunded)',
        state: st,
        thirdpartyState: st,
      };
    });

    return res.json(
      successRes({
        list,
        pageNo,
        totalPage: Math.max(1, Math.ceil(filtered.length / pageSize)),
        totalCount: filtered.length,
      })
    );
  }

  if (action === 'ConversionRedEnvelope' || action === 'GetRedEnvelope') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    const code = String(body.giftCode || body.code || body.redEnvelopeCode || '').trim().toUpperCase();
    const gift = giftCodes.find((g) => g.code === code && g.active);
    if (!gift) {
      return res.json(failRes(1, 'Invalid or expired gift code', 151));
    }
    if (gift.usedCount >= gift.maxUses) {
      return res.json(failRes(1, 'Gift code claim limit reached', 152));
    }
    const redeemed = redeemedGiftsByUser.get(user.id) || [];
    if (redeemed.includes(code)) {
      return res.json(failRes(1, 'You have already claimed this gift code', 153));
    }
    gift.usedCount += 1;
    redeemed.unshift(code);
    redeemedGiftsByUser.set(user.id, redeemed);
    user.balance = Number((user.balance + gift.amount).toFixed(2));
    persistStoreToDisk();
    return res.json(successRes({ amount: gift.amount, balance: user.balance }, 'Gift code claimed!'));
  }

  if (action === 'GetRedpagePageList') {
    if (!user) return res.status(401).json(failRes(4, 'No operation permission', 2));
    const redeemed = redeemedGiftsByUser.get(user.id) || [];
    const list = redeemed.map((code) => {
      const g = giftCodes.find((x) => x.code === code);
      return {
        giftCode: code,
        amount: g?.amount || 0,
        addTime: nowStr(),
      };
    });
    return res.json(successRes({ list, pageNo: 1, totalPage: 1, totalCount: list.length }));
  }

  if (action === 'GetCodeWashAmount') {
    return res.json(successRes({ codeWashAmount: 0, washRate: 0.05, totalCodeWashAmount: 0 }));
  }

  if (action === 'GetDailyAwardCount') {
    return res.json(successRes({ totalCount: 0, receiveCount: 0 }));
  }

  if (action === 'GetGrandAwardConfigList') {
    return res.json(
      successRes([
        { id: 1, multipleName: '10-19.99', betAmountName: '30-99', awardAmount: 20, sort: 99 },
        { id: 2, multipleName: '20-29.99', betAmountName: '30-99', awardAmount: 50, sort: 98 },
        { id: 3, multipleName: '30-39.99', betAmountName: '30-99', awardAmount: 100, sort: 97 },
      ])
    );
  }

  if (action === 'GetSitePopMsgList') {
    return res.json(successRes([]));
  }

  if (action === 'GetActiveSetting') {
    return res.json(
      successRes({
        isTaskState: '1',
        isOpenJackpotReward: '1',
        isOpenWashCode: '1',
        unJackpotCount: 0,
        isOpenActivityAward: '0',
        unWeeklyAwardCount: 0,
        isFinishUserGuidelines: true,
        isFirstUserDayRequest: false,
        isOpenChampion: '0',
        newbieGiftPackCount: 0,
        newMemberGiftPackageSwitch: 0,
      })
    );
  }

  if (action === 'GetTaskList' || action === 'GetCurrentActivityTasks') {
    return res.json(successRes({ taskList: [], list: [] }));
  }

  // Fallback: return safe empty list/object response
  return res.json(
    successRes({
      list: [],
      pageNo: 1,
      totalPage: 1,
      totalCount: 0,
    })
  );
});

app.use('/dkh/api/webapi', apiRouter);
app.use('/api/webapi', apiRouter);

// Mount 99 Club Admin Panel BEFORE static middleware so /admin and /admin/*.php render the admin panel instead of raw PHP
app.use('/admin', createAdminRouter());

// Protected Firebase Auth <-> Cloud SQL account synchronization routes
app.post('/api/auth/firebase-sync', requireAuth, async (req: AuthRequest, res) => {
  try {
    const uid = req.user!.uid;
    const email = req.user!.email ?? '';
    const welcomeBonus = Math.max(0, Number(siteSettings.welcomeBonusAmount ?? 30));
    const requireDep = Boolean(siteSettings.welcomeBonusRequiresDeposit);
    const sqlUser = await getOrCreateFirebaseUser(
      uid,
      email,
      allocateUserId(),
      welcomeBonus,
      requireDep,
      nowStr()
    );
    if (!usersById.has(sqlUser.id)) {
      const token = createMockJwt({
        id: sqlUser.id,
        mobile: sqlUser.mobile,
        status: 1,
        expire: Math.floor(Date.now() / 1000) + 86400,
        codechorkamukala: sqlUser.nickName,
      });
      const synced: UserAccount = {
        id: sqlUser.id,
        mobile: sqlUser.mobile,
        password: sqlUser.password || '',
        nickName: sqlUser.nickName,
        owncode: sqlUser.owncode,
        invitecode: sqlUser.invitecode,
        balance: Number(sqlUser.balance || 0),
        lockedWelcomeBonus: Number(sqlUser.lockedWelcomeBonus || 0),
        hasDeposited: Boolean(sqlUser.hasDeposited),
        vipLevel: Number(sqlUser.vipLevel || 0),
        vipExp: Number(sqlUser.vipExp || 0),
        claimedVipRewards: Array.isArray(sqlUser.claimedVipRewards) ? sqlUser.claimedVipRewards : [],
        vipRecords: Array.isArray(sqlUser.vipRecords) ? sqlUser.vipRecords : [],
        userPhoto: sqlUser.userPhoto || '1',
        status: sqlUser.status === 0 ? 0 : 1,
        createdate: sqlUser.createdate || nowStr(),
        lastLogin: nowStr(),
        token,
      };
      usersById.set(synced.id, synced);
      usersByMobile.set(synced.mobile, synced);
      persistStoreToDisk();
    }
    const active = usersById.get(sqlUser.id)!;
    return res.json({
      ok: true,
      user: {
        id: active.id,
        uid,
        email,
        nickName: active.nickName,
        balance: active.balance,
        lockedWelcomeBonus: getLockedBonusAmount(active, siteSettings.welcomeBonusRequiresDeposit),
        hasDeposited: active.hasDeposited,
        vipLevel: active.vipLevel,
      },
      token: active.token,
    });
  } catch (error: unknown) {
    console.error('Firebase user sync failed:', error);
    const message = error instanceof Error ? error.message : 'Failed to sync user account.';
    return res.status(500).json({ ok: false, error: message });
  }
});

app.get('/api/account/sql-profile', requireAuth, async (req: AuthRequest, res) => {
  try {
    const uid = req.user!.uid;
    const email = req.user!.email ?? '';
    const welcomeBonus = Math.max(0, Number(siteSettings.welcomeBonusAmount ?? 30));
    const requireDep = Boolean(siteSettings.welcomeBonusRequiresDeposit);
    const userRow = await getOrCreateFirebaseUser(
      uid,
      email,
      allocateUserId(),
      welcomeBonus,
      requireDep,
      nowStr()
    );
    const txRows = await getTransactionsForFirebaseUid(uid);
    return res.json({
      ok: true,
      profile: {
        id: userRow.id,
        uid,
        email: userRow.email,
        nickName: userRow.nickName,
        balance: userRow.balance,
        hasDeposited: userRow.hasDeposited,
        vipLevel: userRow.vipLevel,
      },
      transactions: txRows,
    });
  } catch (error: unknown) {
    console.error('Failed to fetch SQL profile:', error);
    const message = error instanceof Error ? error.message : 'Failed to load profile.';
    return res.status(500).json({ ok: false, error: message });
  }
});

// Lightweight authoritative check for client-side game access lock
app.get('/api/user/access-status', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const authUser = getAuthUser(req);
  if (!authUser) {
    return res.json({
      ok: true,
      authenticated: false,
      balance: 0,
      hasDeposited: true,
      hasLinkedBank: false,
      lockedWelcomeBonus: 0,
      canAccessGames: true,
      requiresDeposit: false,
      withdrawLocked: false,
      withdrawLockReason: '',
      minDeposit: siteSettings.minDeposit || 300,
    });
  }
  const allowed = canAccessGames(authUser, siteSettings.welcomeBonusRequiresDeposit);
  const linkedBanks = bankCardsByUser.get(authUser.id) || [];
  return res.json({
    ok: true,
    authenticated: true,
    userId: authUser.id,
    balance: authUser.balance,
    hasDeposited: Boolean(authUser.hasDeposited),
    hasLinkedBank: linkedBanks.length > 0,
    lockedWelcomeBonus: getLockedBonusAmount(authUser, siteSettings.welcomeBonusRequiresDeposit),
    usableBalance: getUsableBalance(authUser, siteSettings.welcomeBonusRequiresDeposit),
    canAccessGames: allowed,
    requiresDeposit: !allowed,
    withdrawLocked: Boolean(authUser.withdrawLocked),
    withdrawLockReason: authUser.withdrawLockReason || '',
    minDeposit: siteSettings.minDeposit || 300,
  });
});

// Mount Aviator Crash Game static UI and authoritative APIs
app.get(['/aviator', '/aviator/'], (req, res) => {
  const authUser = getAuthUser(req);
  if (authUser && !canAccessGames(authUser, siteSettings.welcomeBonusRequiresDeposit)) {
    return res.redirect('/#/wallet/Recharge?depositRequired=1');
  }
  return res.sendFile(path.join(AVIATOR_DIR, 'index.html'));
});
app.use('/aviator', express.static(AVIATOR_DIR, { redirect: false }));

app.get('/api/aviator/state', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const tokenUid = getTokenUserId(req);
  if (tokenUid && !usersById.has(tokenUid)) {
    await ensureSqlHydrated(true).catch(() => {});
  }
  const authUser = getAuthUser(req);
  const syncedNow = await ensureAviatorSynced(Date.now(), authUser?.id, { deferCrashCommit: true });
  const active = authUser || demoUser;
  const allowed = authUser ? canAccessGames(authUser, siteSettings.welcomeBonusRequiresDeposit) : true;
  return res.json({
    ok: true,
    syncVersion: getAviatorSyncVersion(),
    serverTimeMs: syncedNow,
    user: {
      id: active.id,
      nickName: active.nickName,
      balance: active.balance,
      lockedWelcomeBonus: getLockedBonusAmount(active, siteSettings.welcomeBonusRequiresDeposit),
      usableBalance: getUsableBalance(active, siteSettings.welcomeBonusRequiresDeposit),
      canAccessGames: allowed,
      requiresDeposit: !allowed,
    },
    ...aviatorEngine.getPublicState(active.id, syncedNow, { advanceIfNeeded: !isSqlConfigured() }),
  });
});

async function handleAviatorTxAction<T extends { ok: boolean; error?: string }>(
  req: express.Request,
  res: express.Response,
  action: (userId: number, now: number) => T
) {
  const tokenUid = getTokenUserId(req);
  if (tokenUid && !usersById.has(tokenUid)) {
    await ensureSqlHydrated(true).catch(() => {});
  }
  const active = getAuthUser(req) || demoUser;
  const txResult = await withAviatorTransaction(
    (now) => {
      const result = action(active.id, now);
      return {
        now,
        result,
        state: result.ok ? aviatorEngine.getPublicState(active.id, now, { advanceIfNeeded: false }) : null,
      };
    },
    [active.id],
  );
  if (!txResult.result.ok) {
    return res.status(400).json({ ok: false, error: txResult.result.error });
  }
  return res.json({
    ...txResult.result,
    state: txResult.state
      ? {
          ...txResult.state,
          syncVersion: getAviatorSyncVersion(),
          serverTimeMs: txResult.now,
        }
      : null,
  });
}

app.post('/api/aviator/bet', (req, res) => {
  const slot = Number(req.body?.slot ?? 0);
  const amount = Number(req.body?.amount ?? 0);
  const rawAuto = req.body?.autoCashout;
  const autoCashout = rawAuto === null || rawAuto === undefined || rawAuto === '' ? null : Number(rawAuto);
  return handleAviatorTxAction(req, res, (uid, now) => aviatorEngine.placeBet(uid, slot, amount, autoCashout, now));
});

app.post('/api/aviator/cancel', (req, res) => {
  const slot = Number(req.body?.slot ?? 0);
  return handleAviatorTxAction(req, res, (uid, now) => aviatorEngine.cancelBet(uid, slot, now));
});

app.post('/api/aviator/cashout', (req, res) => {
  const slot = Number(req.body?.slot ?? 0);
  return handleAviatorTxAction(req, res, (uid, now) => aviatorEngine.cashOut(uid, slot, now));
});

// Deposit & Special Link checkout UI & APIs (QR-Only with 5-minute server-enforced timer + UTR confirmation)
app.get(['/pay/checkout', '/pay/special', '/pay/special/:id', '/pay/pkpay.php', '/pay/usdt', '/pay/usdtuu'], (_req, res) => {
  res.sendFile(PAY_CHECKOUT_HTML);
});

app.get('/api/deposit/qr-image', async (_req, res) => {
  await ensureDepositQrLoaded();
  const custom = readDepositQrBinary();
  res.setHeader('Cache-Control', 'no-store');
  if (custom) {
    res.setHeader('Content-Type', custom.mime);
    return res.send(custom.buffer);
  }
  const svg = buildDefaultDepositQrSvg(siteSettings.depositQrLabel || 'All Win Official QR');
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  return res.send(svg);
});

app.get('/api/deposit/info', (_req, res) => {
  const ver = siteSettings.depositQrUpdatedAt || 'default';
  return res.json({
    ok: true,
    qrImageUrl: `/api/deposit/qr-image?v=${encodeURIComponent(ver)}`,
    qrLabel: siteSettings.depositQrLabel || 'All Win Official Payment QR',
    qrNote:
      siteSettings.depositQrNote ||
      'Scan QR using GPay, PhonePe, Paytm or any UPI app, then enter your 12-digit UTR within 5 minutes.',
    upiId: siteSettings.upiId || '',
    usdtAddress: siteSettings.usdtAddress || '',
    hasCustomQr: Boolean(siteSettings.depositQrHasCustom),
    minDeposit: siteSettings.minDeposit,
    maxDeposit: siteSettings.maxDeposit,
    ttlSeconds: Math.floor(DEPOSIT_SESSION_TTL_MS / 1000),
  });
});

const usedDepositSessions = new Set<string>();

function getDepositSessionSecret(): string {
  return process.env['DATABASE_URL'] || process.env['JWT_SECRET'] || 'allwin-deposit-session-secret-v1';
}

app.post('/api/deposit/session', (req, res) => {
  const authUser = getAuthUser(req);
  const bodyUid = Number(req.body?.userId || 0);
  const userId =
    authUser?.id ||
    (Number.isInteger(bodyUid) && bodyUid > 0 && usersById.has(bodyUid) ? bodyUid : 0) ||
    demoUser.id;
  const requestedSessionId = typeof req.body?.sessionId === 'string' ? req.body.sessionId.trim() : '';

  const depCheck = validateDepositAmount(req.body?.amount, siteSettings.minDeposit, siteSettings.maxDeposit);
  if (!depCheck.ok) {
    return res.status(400).json({ ok: false, error: depCheck.error });
  }
  const amount = depCheck.amount;

  const nowMs = Date.now();
  const secret = getDepositSessionSecret();
  if (requestedSessionId && !usedDepositSessions.has(requestedSessionId)) {
    const signedExisting = verifySignedDepositSessionToken(requestedSessionId, secret);
    const memExisting = depositSessions.get(requestedSessionId);
    const existing = signedExisting
      ? {
          sessionId: requestedSessionId,
          userId: signedExisting.userId,
          amount: signedExisting.amount,
          createdAtMs: signedExisting.createdAtMs,
          expiresAtMs: signedExisting.expiresAtMs,
          used: Boolean(memExisting?.used || usedDepositSessions.has(requestedSessionId)),
        }
      : memExisting;
    if (
      existing &&
      !existing.used &&
      existing.userId === userId &&
      existing.amount === Number(amount.toFixed(2)) &&
      !isDepositSessionExpired(existing.expiresAtMs, nowMs)
    ) {
      return res.json({
        ok: true,
        sessionId: existing.sessionId,
        userId: existing.userId,
        amount: existing.amount,
        createdAtMs: existing.createdAtMs,
        expiresAtMs: existing.expiresAtMs,
        remainingSeconds: getRemainingSeconds(existing.expiresAtMs, nowMs),
      });
    }
  }

  const { createdAtMs, expiresAtMs } = createDepositWindow(nowMs);
  const nonce = crypto.randomBytes(8).toString('hex').toUpperCase();
  const cleanAmount = Number(amount.toFixed(2));
  const sessionId = createSignedDepositSessionToken(
    {
      nonce,
      userId,
      amount: cleanAmount,
      createdAtMs,
      expiresAtMs,
    },
    secret
  );
  depositSessions.set(sessionId, {
    sessionId,
    userId,
    amount: cleanAmount,
    createdAtMs,
    expiresAtMs,
    used: false,
  });

  // Prune old expired sessions beyond 500 entries
  if (depositSessions.size > 500) {
    for (const [key, val] of depositSessions.entries()) {
      if (val.used || isDepositSessionExpired(val.expiresAtMs, nowMs)) {
        depositSessions.delete(key);
      }
    }
  }

  return res.json({
    ok: true,
    sessionId,
    userId,
    amount: cleanAmount,
    createdAtMs,
    expiresAtMs,
    remainingSeconds: getRemainingSeconds(expiresAtMs, nowMs),
  });
});

app.post('/api/deposit/submit', async (req, res) => {
  const authUser = getAuthUser(req);
  const sessionId = String(req.body?.sessionId || '').trim();
  const requestedUserId = Number(req.body?.userId || 0);
  const utrCheck = validateUtrNumber(req.body?.utr ?? req.body?.reference);
  if (!utrCheck.ok) {
    return res.status(400).json({ ok: false, error: utrCheck.error });
  }

  const nowMs = Date.now();
  const secret = getDepositSessionSecret();
  const signed = verifySignedDepositSessionToken(sessionId, secret);
  const memSession = sessionId ? depositSessions.get(sessionId) : null;
  const session = signed
    ? {
        sessionId,
        userId: signed.userId,
        amount: signed.amount,
        createdAtMs: signed.createdAtMs,
        expiresAtMs: signed.expiresAtMs,
        used: Boolean(memSession?.used || usedDepositSessions.has(sessionId)),
      }
    : memSession;

  if (!session) {
    return res.status(410).json({ ok: false, error: 'Payment session not found or expired. Please start a new 5-minute QR session.' });
  }
  if (session.used) {
    return res.status(409).json({ ok: false, error: 'This payment session was already submitted.' });
  }
  if (isDepositSessionExpired(session.expiresAtMs, nowMs)) {
    return res.status(410).json({ ok: false, error: 'The 5-minute payment timer expired. Please start a new QR deposit session.' });
  }

  const depCheck = validateDepositAmount(session.amount ?? req.body?.amount, siteSettings.minDeposit, siteSettings.maxDeposit);
  if (!depCheck.ok) {
    return res.status(400).json({ ok: false, error: depCheck.error });
  }

  const resolvedUserId =
    authUser?.id ||
    (Number.isInteger(requestedUserId) && requestedUserId > 0 && requestedUserId !== demoUser.id
      ? requestedUserId
      : session.userId || demoUser.id);
  const now = nowStr();

  if (isSqlConfigured()) {
    const sqlOut = await submitDepositAtomicToSql({
      userId: resolvedUserId,
      amount: Number(session.amount.toFixed(2)),
      utr: utrCheck.utr,
      nowStr: now,
    });
    if (!sqlOut.ok) {
      return res.status(sqlOut.status).json({ ok: false, error: sqlOut.error });
    }
    usedDepositSessions.add(sessionId);
    if (usedDepositSessions.size > 1000) {
      usedDepositSessions.clear();
    }
    if (memSession) {
      memSession.used = true;
      memSession.txId = sqlOut.transaction.id;
    }
    bumpTxSeq(sqlOut.nextTxSeq);
    if (!transactions.some((t) => t.id === sqlOut.transaction.id)) {
      transactions.unshift(sqlOut.transaction);
    }
    const targetUser = usersById.get(resolvedUserId);
    return res.json({
      ok: true,
      transaction: sqlOut.transaction,
      balance: targetUser?.balance ?? 0,
    });
  }

  const duplicate = transactions.find(
    (t) => t.type === 'deposit' && t.reference.trim().toUpperCase() === utrCheck.utr
  );
  if (duplicate) {
    return res.status(409).json({ ok: false, error: 'This UTR number has already been submitted.' });
  }

  const targetUser = usersById.get(resolvedUserId) || demoUser;
  const txId = allocateTxId('DEP');
  const record: TransactionRecord = {
    id: txId,
    type: 'deposit',
    userId: targetUser.id,
    mobile: targetUser.mobile,
    amount: Number(session.amount.toFixed(2)),
    channel: 'QR Pay',
    reference: utrCheck.utr,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  };
  usedDepositSessions.add(sessionId);
  if (memSession) {
    memSession.used = true;
    memSession.txId = txId;
  }
  transactions.unshift(record);
  persistStoreToDisk();

  return res.json({
    ok: true,
    transaction: record,
    balance: targetUser.balance,
  });
});

// Special Transaction Payment Link Public APIs
app.get('/api/special-payment/:id', async (req, res) => {
  const link = await findSpecialPaymentLinkById(req.params.id);
  if (!link) {
    return res.status(404).json({ ok: false, error: 'Special payment link not found.' });
  }
  if (!link.active) {
    return res.status(410).json({ ok: false, error: 'This special payment link is currently inactive or expired.' });
  }
  const active = getAuthUser(req);
  if (link.targetUserId && active && active.id !== link.targetUserId) {
    return res.status(403).json({
      ok: false,
      error: `This special payment link is assigned specifically to Member #${link.targetUserId}.`,
    });
  }
  const effectiveUpi = link.upiId || (link.qrMode === 'default' ? siteSettings.upiId || '' : '');
  const ver = link.updatedAt || link.createdAt || '1';
  return res.json({
    ok: true,
    link: {
      id: link.id,
      amount: link.amount,
      reasonType: link.reasonType,
      reasonTitle: link.reasonTitle,
      reasonText: link.reasonText,
      walletCredit: link.walletCredit,
      qrMode: link.qrMode,
      qrLabel:
        link.qrLabel ||
        (link.qrMode === 'custom' ? `${link.reasonTitle} QR` : siteSettings.depositQrLabel || 'All Win Official Payment QR'),
      qrNote:
        link.qrNote ||
        link.reasonText ||
        'Scan QR using GPay, PhonePe, Paytm or any UPI app, then submit your 12-digit UTR within 5 minutes.',
      qrImageUrl: `/api/special-payment/${encodeURIComponent(link.id)}/qr-image?v=${encodeURIComponent(ver)}`,
      upiId: effectiveUpi,
      targetUserId: link.targetUserId,
      active: link.active,
      createdAt: link.createdAt,
      ttlSeconds: Math.floor(DEPOSIT_SESSION_TTL_MS / 1000),
    },
  });
});

app.get('/api/special-payment/:id/qr-image', async (req, res) => {
  const link = await findSpecialPaymentLinkById(req.params.id);
  res.setHeader('Cache-Control', 'no-store');
  if (link && link.qrMode === 'custom' && link.qrBase64) {
    try {
      const buffer = Buffer.from(link.qrBase64, 'base64');
      res.setHeader('Content-Type', link.qrMime || 'image/png');
      return res.send(buffer);
    } catch {
      // Fallback below
    }
  }
  await ensureDepositQrLoaded();
  const custom = readDepositQrBinary();
  if (custom) {
    res.setHeader('Content-Type', custom.mime);
    return res.send(custom.buffer);
  }
  const svg = buildDefaultDepositQrSvg(link?.qrLabel || siteSettings.depositQrLabel || 'All Win Payment QR');
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  return res.send(svg);
});

app.post('/api/special-payment/:id/session', async (req, res) => {
  const link = await findSpecialPaymentLinkById(req.params.id);
  if (!link) return res.status(404).json({ ok: false, error: 'Special payment link not found.' });
  if (!link.active) {
    return res.status(410).json({ ok: false, error: 'This special payment link has been disabled or expired.' });
  }
  const authUser = getAuthUser(req);
  if (link.targetUserId && authUser && authUser.id !== link.targetUserId) {
    return res.status(403).json({
      ok: false,
      error: `This special payment link is assigned specifically to Member #${link.targetUserId}.`,
    });
  }
  const bodyUid = Number(req.body?.userId || 0);
  const userId =
    authUser?.id ||
    (link.targetUserId && usersById.has(link.targetUserId) ? link.targetUserId : 0) ||
    (Number.isInteger(bodyUid) && bodyUid > 0 && usersById.has(bodyUid) ? bodyUid : 0) ||
    demoUser.id;
  const amount = Number(link.amount.toFixed(2));
  const nowMs = Date.now();
  const secret = getDepositSessionSecret();
  const requestedSessionId = typeof req.body?.sessionId === 'string' ? req.body.sessionId.trim() : '';

  if (requestedSessionId && !usedDepositSessions.has(requestedSessionId)) {
    const signedExisting = verifySignedDepositSessionToken(requestedSessionId, secret);
    const memExisting = depositSessions.get(requestedSessionId);
    const existing = signedExisting
      ? {
          sessionId: requestedSessionId,
          userId: signedExisting.userId,
          amount: signedExisting.amount,
          createdAtMs: signedExisting.createdAtMs,
          expiresAtMs: signedExisting.expiresAtMs,
          used: Boolean(memExisting?.used || usedDepositSessions.has(requestedSessionId)),
        }
      : memExisting;
    if (
      existing &&
      !existing.used &&
      existing.amount === amount &&
      !isDepositSessionExpired(existing.expiresAtMs, nowMs)
    ) {
      return res.json({
        ok: true,
        sessionId: existing.sessionId,
        userId: existing.userId,
        amount: existing.amount,
        createdAtMs: existing.createdAtMs,
        expiresAtMs: existing.expiresAtMs,
        remainingSeconds: getRemainingSeconds(existing.expiresAtMs, nowMs),
      });
    }
  }

  const { createdAtMs, expiresAtMs } = createDepositWindow(nowMs);
  const nonce = crypto.randomBytes(8).toString('hex').toUpperCase();
  const sessionId = createSignedDepositSessionToken(
    { nonce, userId, amount, createdAtMs, expiresAtMs },
    secret
  );
  depositSessions.set(sessionId, {
    sessionId,
    userId,
    amount,
    createdAtMs,
    expiresAtMs,
    used: false,
  });

  return res.json({
    ok: true,
    sessionId,
    userId,
    amount,
    createdAtMs,
    expiresAtMs,
    remainingSeconds: getRemainingSeconds(expiresAtMs, nowMs),
  });
});

app.post('/api/special-payment/:id/submit', async (req, res) => {
  const link = await findSpecialPaymentLinkById(req.params.id);
  if (!link) return res.status(404).json({ ok: false, error: 'Special payment link not found.' });
  if (!link.active) {
    return res.status(410).json({ ok: false, error: 'This special payment link is no longer active.' });
  }

  const utrCheck = validateUtrNumber(req.body?.utr ?? req.body?.reference);
  if (!utrCheck.ok) {
    return res.status(400).json({ ok: false, error: utrCheck.error });
  }

  const sessionId = String(req.body?.sessionId || '').trim();
  const nowMs = Date.now();
  const secret = getDepositSessionSecret();
  const signed = verifySignedDepositSessionToken(sessionId, secret);
  const memSession = sessionId ? depositSessions.get(sessionId) : null;
  const session = signed
    ? {
        sessionId,
        userId: signed.userId,
        amount: signed.amount,
        createdAtMs: signed.createdAtMs,
        expiresAtMs: signed.expiresAtMs,
        used: Boolean(memSession?.used || usedDepositSessions.has(sessionId)),
      }
    : memSession;

  if (!session) {
    return res.status(410).json({ ok: false, error: 'Payment session expired. Please refresh and try again.' });
  }
  if (session.used) {
    return res.status(409).json({ ok: false, error: 'This payment session was already submitted.' });
  }
  if (isDepositSessionExpired(session.expiresAtMs, nowMs)) {
    return res.status(410).json({ ok: false, error: 'The 5-minute payment timer expired. Please start a new session.' });
  }

  const authUser = getAuthUser(req);
  if (link.targetUserId && authUser && authUser.id !== link.targetUserId) {
    return res.status(403).json({
      ok: false,
      error: `This special payment link is assigned specifically to Member #${link.targetUserId}.`,
    });
  }

  const submittedMobile = extractMobileDigits(String(req.body?.mobile || ''));
  const mobileUser = submittedMobile.length >= 7 ? usersByMobile.get(submittedMobile) : undefined;
  const requestedUserId = Number(req.body?.userId || 0);
  const resolvedUserId =
    authUser?.id ||
    (link.targetUserId && usersById.has(link.targetUserId) ? link.targetUserId : 0) ||
    mobileUser?.id ||
    (Number.isInteger(requestedUserId) && requestedUserId > 0 && requestedUserId !== demoUser.id
      ? requestedUserId
      : session.userId || demoUser.id);

  if (!authUser && !link.targetUserId && submittedMobile && !mobileUser) {
    return res.status(404).json({ ok: false, error: 'No All Win account found with that mobile number.' });
  }

  const channelLabel = `${link.id} · ${link.reasonTitle}`.slice(0, 80);
  const cleanAmount = Number(link.amount.toFixed(2));
  const now = nowStr();

  if (isSqlConfigured()) {
    const sqlOut = await submitSpecialPaymentAtomicToSql({
      userId: resolvedUserId,
      amount: cleanAmount,
      utr: utrCheck.utr,
      channel: channelLabel,
      walletCredit: link.walletCredit,
      nowStr: now,
    });
    if (!sqlOut.ok) {
      return res.status(sqlOut.status).json({ ok: false, error: sqlOut.error });
    }
    usedDepositSessions.add(sessionId);
    if (memSession) {
      memSession.used = true;
      memSession.txId = sqlOut.transaction.id;
    }
    bumpTxSeq(sqlOut.nextTxSeq);
    if (!transactions.some((t) => t.id === sqlOut.transaction.id)) {
      transactions.unshift(sqlOut.transaction);
    }
    return res.json({
      ok: true,
      transaction: sqlOut.transaction,
      specialLink: { id: link.id, reasonTitle: link.reasonTitle, walletCredit: link.walletCredit },
    });
  }

  const duplicate = transactions.find(
    (t) => t.reference.trim().toUpperCase() === utrCheck.utr
  );
  if (duplicate) {
    return res.status(409).json({ ok: false, error: 'This UTR number has already been submitted.' });
  }

  const targetUser = usersById.get(resolvedUserId) || demoUser;
  const txId = allocateTxId('SPL');
  const record: TransactionRecord = {
    id: txId,
    type: link.walletCredit ? 'deposit' : 'special_charge',
    userId: targetUser.id,
    mobile: targetUser.mobile,
    amount: cleanAmount,
    channel: channelLabel,
    reference: utrCheck.utr,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  };
  usedDepositSessions.add(sessionId);
  if (memSession) {
    memSession.used = true;
    memSession.txId = txId;
  }
  transactions.unshift(record);
  persistStoreToDisk();

  return res.json({
    ok: true,
    transaction: record,
    specialLink: { id: link.id, reasonTitle: link.reasonTitle, walletCredit: link.walletCredit },
  });
});

app.get('/api/special-payment/:id/order/:txId', async (req, res) => {
  const linkId = String(req.params.id || '').trim().toUpperCase();
  const txId = String(req.params.txId || '').trim().toUpperCase();
  if (!linkId || !txId) {
    return res.status(400).json({ ok: false, error: 'Missing order ID.' });
  }

  let tx = isSqlConfigured() ? await getTransactionStatusFromSql(txId) : null;
  if (!tx) {
    const memTx = transactions.find((t) => t.id.toUpperCase() === txId);
    if (memTx) {
      tx = {
        id: memTx.id,
        type: memTx.type,
        amount: memTx.amount,
        channel: memTx.channel,
        reference: memTx.reference,
        status: memTx.status,
        createdAt: memTx.createdAt,
        updatedAt: memTx.updatedAt,
      };
    }
  }
  if (!tx) {
    return res.status(404).json({ ok: false, error: 'Order not found.' });
  }
  if (!(tx.channel || '').toUpperCase().startsWith(linkId)) {
    return res.status(403).json({ ok: false, error: 'Order does not belong to this payment link.' });
  }

  res.setHeader('Cache-Control', 'no-store');
  return res.json({
    ok: true,
    order: {
      id: tx.id,
      status: tx.status,
      amount: tx.amount,
      reference: tx.reference,
      channel: tx.channel,
      createdAt: tx.createdAt,
      updatedAt: tx.updatedAt,
      walletCredit: tx.type === 'deposit',
    },
  });
});

// 24/7 Customer Support Center & Ticket APIs
app.get(['/support', '/support/', '/live-chat-help.html'], (_req, res) => {
  res.sendFile(SUPPORT_HTML);
});

app.get('/api/support/me', (req, res) => {
  const active = getAuthUser(req);
  if (!active) {
    return res.json({
      ok: true,
      user: null,
      liveChatAllowed: false,
      liveChatGlobalEnabled: Boolean(siteSettings.liveChatEnabled),
      telegramLink: siteSettings.telegramLink || '',
    });
  }
  return res.json({
    ok: true,
    user: {
      id: active.id,
      mobile: active.mobile,
      nickName: active.nickName,
      withdrawLocked: Boolean(active.withdrawLocked),
      withdrawLockReason: active.withdrawLockReason || '',
      liveChatAllowed: isUserLiveChatAllowed(active),
      liveChatGlobalEnabled: Boolean(siteSettings.liveChatEnabled),
      telegramLink: siteSettings.telegramLink || '',
    },
    liveChatAllowed: isUserLiveChatAllowed(active),
    liveChatGlobalEnabled: Boolean(siteSettings.liveChatEnabled),
    telegramLink: siteSettings.telegramLink || '',
  });
});

app.get('/api/support/tickets', async (req, res) => {
  const active = getAuthUser(req);
  const rawMobile = String(req.query.mobile || '').trim();
  const normalizedQueryMobile = rawMobile ? extractMobileDigits(rawMobile) : '';
  const showSeen = Boolean(siteSettings.supportSeenEnabled);

  if (!active && normalizedQueryMobile.length < 7) {
    return res.json({ ok: true, supportSeenEnabled: showSeen, tickets: [] });
  }

  const list = sortSupportTicketsQueue(
    supportTickets.filter((t) => {
      if (active && t.userId === active.id) return true;
      if (normalizedQueryMobile && extractMobileDigits(t.mobile) === normalizedQueryMobile) return true;
      return false;
    }),
    false
  );

  if (req.query.markSeen === '1' && list.length > 0) {
    const now = nowStr();
    let changed = false;
    for (const t of list) {
      if (markMessagesSeen(t.messages, 'user', now)) {
        changed = true;
      }
    }
    if (changed) {
      persistStoreToDisk();
      await flushSqlSync().catch(() => {});
    }
  }

  const sanitized = list.map((t) => ({
    ...t,
    messages: sanitizeMessagesForCustomer(t.messages, showSeen),
  }));

  return res.json({ ok: true, supportSeenEnabled: showSeen, tickets: sanitized });
});

app.post('/api/support/tickets', async (req, res) => {
  const active = getAuthUser(req);
  const parsed = validateSupportTicketInput(req.body || {});
  if (!parsed.ok) {
    return res.status(400).json({ ok: false, error: parsed.error });
  }

  const cleanMobile = extractMobileDigits(parsed.value.mobile);
  const matchedUser = active || usersByMobile.get(cleanMobile) || null;
  const now = nowStr();
  const ticketId = allocateTicketId();
  const ticket: SupportTicketRecord = {
    id: ticketId,
    userId: matchedUser ? matchedUser.id : null,
    mobile: cleanMobile,
    nickName: matchedUser ? matchedUser.nickName : `Guest +91 ${cleanMobile.slice(-4)}`,
    category: parsed.value.category,
    subject: parsed.value.subject,
    referenceId: parsed.value.referenceId,
    status: 'open',
    unreadByAdmin: true,
    messages: [
      {
        id: `MSG-${Date.now()}`,
        sender: 'user',
        senderName: matchedUser ? matchedUser.nickName : `+91 ${cleanMobile}`,
        text: parsed.value.message,
        seenByAdmin: false,
        seenByUser: true,
        seenByUserAt: now,
        createdAt: now,
      },
    ],
    createdAt: now,
    updatedAt: now,
  };
  supportTickets.unshift(ticket);
  persistStoreToDisk();
  await flushSqlSync().catch(() => {});

  return res.json({
    ok: true,
    ticket: {
      ...ticket,
      messages: sanitizeMessagesForCustomer(ticket.messages, Boolean(siteSettings.supportSeenEnabled)),
    },
  });
});

app.post('/api/support/tickets/:id/reply', async (req, res) => {
  const ticket = supportTickets.find((t) => t.id === req.params.id);
  if (!ticket) {
    return res.status(404).json({ ok: false, error: 'Support ticket not found.' });
  }
  if (ticket.status === 'closed') {
    return res.status(400).json({ ok: false, error: 'This ticket is closed. Please submit a new ticket.' });
  }

  const active = getAuthUser(req);
  const suppliedMobile = extractMobileDigits(String(req.body?.mobile || ''));
  const isOwner =
    (active && ticket.userId === active.id) ||
    (suppliedMobile.length >= 7 && extractMobileDigits(ticket.mobile) === suppliedMobile);
  if (!isOwner) {
    return res.status(403).json({ ok: false, error: 'Not authorized to reply to this ticket.' });
  }

  const text = String(req.body?.message || '').trim().slice(0, 2000);
  if (text.length < 1) {
    return res.status(400).json({ ok: false, error: 'Please enter a message.' });
  }

  const now = nowStr();
  markMessagesSeen(ticket.messages, 'user', now);
  ticket.messages.push({
    id: `MSG-${Date.now()}`,
    sender: 'user',
    senderName: active?.nickName || ticket.nickName,
    text,
    seenByAdmin: false,
    seenByUser: true,
    seenByUserAt: now,
    createdAt: now,
  });
  ticket.unreadByAdmin = true;
  if (ticket.status === 'resolved') ticket.status = 'open';
  ticket.updatedAt = now;
  persistStoreToDisk();
  await flushSqlSync().catch(() => {});

  return res.json({
    ok: true,
    ticket: {
      ...ticket,
      messages: sanitizeMessagesForCustomer(ticket.messages, Boolean(siteSettings.supportSeenEnabled)),
    },
  });
});

function resolveOwnedLiveChatSession(
  req: express.Request,
  res: express.Response
): { active: UserAccount; session: LiveChatSessionRecord } | null {
  const active = getAuthUser(req);
  if (!active) {
    res.status(401).json({ ok: false, error: 'Please log in first to use Live Chat.' });
    return null;
  }
  if (expireStaleLiveChatSessions()) persistStoreToDisk();
  const session = liveChatSessions.find((s) => s.id === req.params.id && s.userId === active.id);
  if (!session) {
    res.status(404).json({ ok: false, error: 'Live chat session not found.' });
    return null;
  }
  return { active, session };
}

app.get('/api/live-chat/image/:imageId', async (req, res) => {
  const imageId = String(req.params.imageId || '').trim();
  const sessionId = String(req.query.s || '').trim();
  const sig = String(req.query.sig || '').trim();
  if (!imageId || !sessionId || !sig || !verifyLiveChatImageToken(imageId, sessionId, sig)) {
    return res.status(403).send('Forbidden');
  }
  const binary = await readLiveChatImage(imageId, sessionId);
  if (!binary) {
    return res.status(404).send('Not found');
  }
  res.setHeader('Content-Type', binary.mime);
  res.setHeader('Cache-Control', 'private, max-age=86400');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  return res.send(binary.buffer);
});

app.get('/api/live-chat/status', async (req, res) => {
  if (expireStaleLiveChatSessions()) persistStoreToDisk();
  const active = getAuthUser(req);
  const globalEnabled = Boolean(siteSettings.liveChatEnabled);
  const showSeen = Boolean(siteSettings.supportSeenEnabled);
  if (!active) {
    return res.json({
      ok: true,
      authenticated: false,
      allowed: false,
      globalEnabled,
      supportSeenEnabled: showSeen,
      pendingInvite: null,
      waitingSession: null,
      activeSession: null,
      sessions: [],
    });
  }

  const userSessions = sortLiveChatSessionsQueue(
    liveChatSessions.filter((s) => s.userId === active.id),
    false
  );
  const pendingInvite = userSessions.find((s) => s.status === 'pending_user') || null;
  const waitingSession = userSessions.find((s) => s.status === 'pending_admin') || null;
  const activeSession = userSessions.find((s) => s.status === 'active') || null;

  if (req.query.markRead === '1' && activeSession) {
    const seenChanged = markMessagesSeen(activeSession.messages, 'user', nowStr());
    if (activeSession.unreadByUser || seenChanged) {
      activeSession.unreadByUser = false;
      await persistLiveChatSessionNow(activeSession);
      persistStoreToDisk();
    }
  }

  const typingMap = activeSession ? await getLiveChatTypingMapFromSql([activeSession.id]) : new Map();
  const serializeCust = (s: LiveChatSessionRecord) =>
    serializeLiveChatSession(s, {
      audience: 'customer',
      supportSeenEnabled: showSeen,
      typingRecord: typingMap.get(s.id) || null,
    });

  return res.json({
    ok: true,
    authenticated: true,
    userId: active.id,
    allowed: isUserLiveChatAllowed(active),
    globalEnabled,
    supportSeenEnabled: showSeen,
    pendingInvite: pendingInvite ? serializeCust(pendingInvite) : null,
    waitingSession: waitingSession ? serializeCust(waitingSession) : null,
    activeSession: activeSession ? serializeCust(activeSession) : null,
    sessions: userSessions.slice(0, 15).map(serializeCust),
  });
});

app.post('/api/live-chat/request', async (req, res) => {
  const active = getAuthUser(req);
  if (!active) {
    return res.status(401).json({ ok: false, error: 'Please log in first to start Live Chat.' });
  }
  if (expireStaleLiveChatSessions()) persistStoreToDisk();

  const existing = liveChatSessions.find(
    (s) =>
      s.userId === active.id &&
      (s.status === 'active' || s.status === 'pending_admin' || s.status === 'pending_user')
  );
  if (existing) {
    return res.json({
      ok: true,
      reused: true,
      session: serializeLiveChatSession(existing, {
        audience: 'customer',
        supportSeenEnabled: Boolean(siteSettings.supportSeenEnabled),
      }),
    });
  }

  if (!isUserLiveChatAllowed(active)) {
    return res.status(403).json({
      ok: false,
      error: 'Live Chat will unlock after an administrator allows Live Chat for you or globally.',
    });
  }

  const subject = String(req.body?.subject || '').trim().slice(0, 140) || 'Customer Live Support';
  const initialMessage = String(req.body?.message || '').trim().slice(0, 1000);
  const now = nowStr();
  const messages: LiveChatSessionRecord['messages'] = [
    {
      id: `LCM-${Date.now()}`,
      sender: 'system',
      senderName: 'All Win Support',
      text: 'Assigning a customer executive... Please wait while our support executive accepts your request.',
      createdAt: now,
    },
  ];
  if (initialMessage) {
    messages.push({
      id: `LCM-${Date.now()}-1`,
      sender: 'user',
      senderName: active.nickName || active.mobile,
      text: initialMessage,
      seenByAdmin: false,
      seenByUser: true,
      seenByUserAt: now,
      createdAt: now,
    });
  }

  const session: LiveChatSessionRecord = {
    id: allocateLiveChatId(),
    userId: active.id,
    mobile: active.mobile,
    nickName: active.nickName,
    initiatedBy: 'user',
    status: 'pending_admin',
    executiveName: 'Customer Executive',
    subject,
    expiresAtMs: 0,
    acceptedAt: '',
    endedAt: '',
    unreadByAdmin: true,
    unreadByUser: false,
    messages,
    createdAt: now,
    updatedAt: now,
  };
  liveChatSessions.unshift(session);
  await persistLiveChatSessionNow(session);
  persistStoreToDisk();
  return res.json({
    ok: true,
    session: serializeLiveChatSession(session, {
      audience: 'customer',
      supportSeenEnabled: Boolean(siteSettings.supportSeenEnabled),
    }),
  });
});

app.post('/api/live-chat/:id/accept', async (req, res) => {
  const ctx = resolveOwnedLiveChatSession(req, res);
  if (!ctx) return;
  const { active, session } = ctx;

  if (session.status === 'expired') {
    return res.status(410).json({
      ok: false,
      expired: true,
      error: 'This live chat invitation expired after 5 minutes. Please wait for a new executive invite.',
    });
  }
  if (session.status === 'active') {
    return res.json({
      ok: true,
      session: serializeLiveChatSession(session, {
        audience: 'customer',
        supportSeenEnabled: Boolean(siteSettings.supportSeenEnabled),
      }),
    });
  }
  if (session.status !== 'pending_user') {
    return res.status(409).json({ ok: false, error: `Invitation cannot be accepted in "${session.status}" state.` });
  }

  const now = nowStr();
  session.status = 'active';
  session.acceptedAt = now;
  session.unreadByAdmin = true;
  session.unreadByUser = false;
  session.updatedAt = now;
  session.messages.push({
    id: `LCM-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    sender: 'system',
    senderName: 'All Win Support',
    text: `${active.nickName || active.mobile} accepted the invitation. Live chat session started.`,
    createdAt: now,
  });
  await persistLiveChatSessionNow(session);
  persistStoreToDisk();
  return res.json({
    ok: true,
    session: serializeLiveChatSession(session, {
      audience: 'customer',
      supportSeenEnabled: Boolean(siteSettings.supportSeenEnabled),
    }),
  });
});

app.post('/api/live-chat/:id/decline', async (req, res) => {
  const ctx = resolveOwnedLiveChatSession(req, res);
  if (!ctx) return;
  const { active, session } = ctx;

  if (session.status !== 'pending_user' && session.status !== 'pending_admin') {
    return res.status(409).json({ ok: false, error: `Cannot cancel or decline in "${session.status}" state.` });
  }
  const now = nowStr();
  const wasWaitingAdmin = session.status === 'pending_admin';
  session.status = wasWaitingAdmin ? 'closed' : 'rejected';
  session.endedAt = now;
  session.unreadByUser = false;
  session.unreadByAdmin = !wasWaitingAdmin;
  session.updatedAt = now;
  session.messages.push({
    id: `LCM-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    sender: 'system',
    senderName: 'All Win Support',
    text: wasWaitingAdmin
      ? 'Customer cancelled the live chat request.'
      : `${active.nickName || active.mobile} declined the live chat invitation.`,
    createdAt: now,
  });
  await persistLiveChatSessionNow(session);
  persistStoreToDisk();
  return res.json({
    ok: true,
    session: serializeLiveChatSession(session, {
      audience: 'customer',
      supportSeenEnabled: Boolean(siteSettings.supportSeenEnabled),
    }),
  });
});

app.post('/api/live-chat/:id/typing', async (req, res) => {
  const ctx = resolveOwnedLiveChatSession(req, res);
  if (!ctx) return;
  const { session } = ctx;
  if (session.status !== 'active') {
    return res.json({ ok: true, active: false });
  }
  const typing = Boolean(req.body?.typing);
  setLiveChatTypingMemory(session.id, 'user', typing);
  await upsertLiveChatTypingInSql(session.id, 'user', typing);
  return res.json({ ok: true, typing });
});

app.post('/api/live-chat/:id/message', async (req, res) => {
  const ctx = resolveOwnedLiveChatSession(req, res);
  if (!ctx) return;
  const { active, session } = ctx;
  const result = await appendLiveChatMessage(session, {
    sender: 'user',
    senderName: active.nickName || active.mobile,
    text: req.body?.text ?? req.body?.message,
    imageDataUrl: req.body?.imageDataUrl,
  });
  if (!result.ok) {
    return res.status(result.status).json({ ok: false, error: result.error });
  }
  return res.json({
    ok: true,
    session: serializeLiveChatSession(session, {
      audience: 'customer',
      supportSeenEnabled: Boolean(siteSettings.supportSeenEnabled),
    }),
  });
});

app.post('/api/live-chat/:id/end', async (req, res) => {
  const ctx = resolveOwnedLiveChatSession(req, res);
  if (!ctx) return;
  const { session } = ctx;
  if (session.status === 'closed' || session.status === 'rejected' || session.status === 'expired') {
    return res.json({
      ok: true,
      session: serializeLiveChatSession(session, {
        audience: 'customer',
        supportSeenEnabled: Boolean(siteSettings.supportSeenEnabled),
      }),
    });
  }
  const now = nowStr();
  session.status = 'closed';
  session.endedAt = now;
  session.unreadByUser = false;
  session.unreadByAdmin = false;
  session.updatedAt = now;
  session.messages.push({
    id: `LCM-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    sender: 'system',
    senderName: 'All Win Support',
    text: 'Live chat ended by customer.',
    createdAt: now,
  });
  await persistLiveChatSessionNow(session);
  persistStoreToDisk();
  return res.json({
    ok: true,
    session: serializeLiveChatSession(session, {
      audience: 'customer',
      supportSeenEnabled: Boolean(siteSettings.supportSeenEnabled),
    }),
  });
});

// Block direct download of raw PHP source or SQL dumps via static middleware
app.use((req, res, next) => {
  if (/\.(php|sql|env)$/i.test(req.path)) {
    return res.status(404).send('Not Found');
  }
  next();
});

// Resolve mismatched Vite-hashed icon/image URLs and serve crisp SVG fallbacks for missing icons
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  const resolved = assetResolver.resolveMissingAsset(req.path);
  if (!resolved) return next();
  if (resolved.kind === 'file' && resolved.filePath) {
    res.setHeader('Cache-Control', 'public, max-age=300, must-revalidate');
    return res.sendFile(resolved.filePath);
  }
  if (resolved.kind === 'svg' && resolved.svg) {
    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300, must-revalidate');
    return res.send(resolved.svg);
  }
  return next();
});

// Serve the new All Win brand logo & icon even if any legacy bundle path requests /99logo.png or /99headlogo.png
app.get('/99logo.png', (_req, res) => {
  res.sendFile(path.resolve(ASSET_ROOT_DIR, ALLWIN_LOGO.slice(1)));
});
app.get('/99headlogo.png', (_req, res) => {
  res.sendFile(path.resolve(ASSET_ROOT_DIR, ALLWIN_ICON.slice(1)));
});

// Serve the All Win SPA entry at root BEFORE express.static so root index.html (Vite template) is not served raw
const APP_ENTRY_HTML = resolveExistingPath(
  path.resolve(__dirname, 'public/index.html'),
  path.resolve(process.cwd(), 'public/index.html')
);
app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(APP_ENTRY_HTML);
});

// Serve all imported static assets, scripts, stylesheets, images, manifests, and data.json
app.use(
  express.static(path.resolve(ASSET_ROOT_DIR, 'public'), {
    index: false,
  })
);
app.use(
  express.static(path.resolve(ASSET_ROOT_DIR), {
    index: false,
  })
);

// SPA fallback for client-side routes; return 404 for missing static assets so JSON/JS parsers never get HTML
app.get('*', (req, res) => {
  if (/\.[a-z0-9]+$/i.test(req.path)) {
    return res.status(404).send('Not Found');
  }
  res.sendFile(APP_ENTRY_HTML);
});

if (!process.env.VERCEL) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[All Win] Server running on http://0.0.0.0:${PORT}`);
  });
}

export default app;
