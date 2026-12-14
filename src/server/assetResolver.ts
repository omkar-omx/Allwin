import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const MODULE_DIR = path.dirname(fileURLToPath(import.meta.url));

export interface ResolvedAsset {
  kind: 'file' | 'svg';
  filePath?: string;
  svg?: string;
}

export function stripAssetHash(filename: string): string {
  const ext = path.extname(filename);
  const base = path.basename(filename, ext);
  // Strip Vite-style trailing -<6..12 hex chars> hash
  return base.replace(/-[a-f0-9]{6,12}$/i, '').toLowerCase();
}

function escapeXml(value: string): string {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const THUMB_PALETTES: Array<[string, string, string]> = [
  ['#f95959', '#b91c1c', '#fee2e2'],
  ['#2563eb', '#1e3a8a', '#dbeafe'],
  ['#059669', '#065f46', '#d1fae5'],
  ['#7c3aed', '#4c1d95', '#ede9fe'],
  ['#ea580c', '#9a3412', '#ffedd5'],
  ['#db2777', '#831843', '#fce7f3'],
  ['#0891b2', '#164e63', '#cffafe'],
  ['#d97706', '#78350f', '#fef3c7'],
];

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Generates a vibrant, cached vector thumbnail for game categories, providers, and game cards
 * when no real raster image or sprite SVG is available.
 */
export function buildGameThumbnailSvg(opts: {
  title?: string;
  vendor?: string;
  kind?: string;
}): string {
  const rawTitle = (opts.title || opts.vendor || opts.kind || 'ALL WIN').trim();
  const rawVendor = (opts.vendor || opts.kind || 'ALL WIN').trim();
  const kind = (opts.kind || '').trim().toLowerCase();

  let palette = THUMB_PALETTES[hashString(rawTitle + ':' + rawVendor) % THUMB_PALETTES.length];
  if (kind === 'lottery' || /win\s*go/i.test(rawTitle)) palette = ['#ef4444', '#991b1b', '#fef2f2'];
  else if (kind === 'bigaward' || /jackpot/i.test(rawTitle)) palette = ['#f59e0b', '#92400e', '#fef3c7'];
  else if (kind === 'slot' || /jili|pg|cq9/i.test(rawVendor)) palette = ['#7c3aed', '#3b0764', '#f3e8ff'];
  else if (kind === 'flash' || /aviator|crash/i.test(rawTitle)) palette = ['#e11d48', '#881337', '#ffe4e6'];
  else if (kind === 'fish') palette = ['#0284c7', '#0c4a6e', '#e0f2fe'];
  else if (kind === 'video') palette = ['#16a34a', '#14532d', '#dcfce7'];
  else if (kind === 'sport') palette = ['#ea580c', '#7c2d12', '#ffedd5'];
  else if (kind === 'chess') palette = ['#0f766e', '#134e4a', '#ccfbf1'];

  const [c1, c2, badgeText] = palette;

  if (kind === 'category') {
    const label = rawTitle.slice(0, 12).toUpperCase();
    const mono = rawTitle.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase() || 'AW';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="120" height="120" rx="28" fill="url(#cg)"/>
  <circle cx="96" cy="24" r="24" fill="#ffffff" opacity="0.14"/>
  <circle cx="24" cy="96" r="20" fill="#ffffff" opacity="0.1"/>
  <circle cx="60" cy="48" r="26" fill="#ffffff" opacity="0.22"/>
  <text x="60" y="57" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="24" fill="#ffffff">${escapeXml(mono)}</text>
  <rect x="14" y="84" width="92" height="22" rx="11" fill="#0f172a" fill-opacity="0.34"/>
  <text x="60" y="99" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="11" fill="#ffffff">${escapeXml(label)}</text>
</svg>`;
  }

  const words = rawTitle.split(/\s+/).filter(Boolean);
  const line1 = (words[0] || rawTitle).slice(0, 13);
  const line2 = words.length > 1 ? words.slice(1).join(' ').slice(0, 14) : '';
  const initials = (words.length >= 2 ? words[0][0] + words[1][0] : rawTitle.slice(0, 2)).toUpperCase();
  const vendorTag = rawVendor.slice(0, 12).toUpperCase();

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="38%" r="55%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="240" height="280" rx="22" fill="url(#bg)"/>
  <rect width="240" height="280" rx="22" fill="url(#glow)"/>
  <rect x="10" y="10" width="220" height="260" rx="16" fill="none" stroke="#ffffff" stroke-opacity="0.24" stroke-width="2"/>
  <rect x="18" y="18" width="110" height="26" rx="13" fill="#0f172a" fill-opacity="0.4"/>
  <text x="73" y="35" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="12" fill="${badgeText}">${escapeXml(vendorTag)}</text>
  <circle cx="120" cy="118" r="52" fill="#ffffff" fill-opacity="0.16" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
  <text x="120" y="133" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="42" fill="#ffffff">${escapeXml(initials)}</text>
  <rect x="16" y="196" width="208" height="62" rx="12" fill="#0f172a" fill-opacity="0.52"/>
  <text x="120" y="${line2 ? '223' : '234'}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="20" fill="#ffffff">${escapeXml(line1)}</text>
  ${line2 ? `<text x="120" y="246" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="15" fill="${badgeText}">${escapeXml(line2)}</text>` : ''}
</svg>`;
}

export function buildFallbackIconSvg(rawStem: string): string {
  const s = rawStem.toLowerCase();

  if (s.includes('back') || s.includes('bcak') || s === 'left' || s.includes('arr-left') || s === 'backbutton') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`;
  }
  if (s.includes('right') || s.includes('arr-right') || s === 'nexticon') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`;
  }
  if (s.includes('arrowbottom') || s.includes('dropdown') || s.includes('down')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`;
  }
  if (s.includes('speaker') || s.includes('notice') || s.includes('notify')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f95959"><path d="M3 10v4h4l5 4V6L7 10H3zm13.5 2c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`;
  }
  if (s.includes('copy')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f95959" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
  }
  if (s.includes('search')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>`;
  }
  if (s.includes('success') || s.includes('succeed') || s.includes('agree') || s.includes('confirm') || s.includes('verified') || s.includes('signed') || s.includes('completed')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#16a34a"><circle cx="12" cy="12" r="10"/><path d="M8 12.5l2.5 2.5 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  if (s.includes('wrong') || s.includes('fail') || s.includes('cancel') || s.includes('del') || s.includes('forbhidden') || s.includes('notwinning')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#dc2626"><circle cx="12" cy="12" r="10"/><path d="M9 9l6 6M15 9l-6 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  }
  if (s.includes('warning')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2L1 21h22L12 2z"/><rect x="11" y="9" width="2" height="6" rx="1" fill="#fff"/><circle cx="12" cy="17.5" r="1.2" fill="#fff"/></svg>`;
  }
  if (s.includes('safety') || s.includes('lock') || s.includes('vault')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#2563eb"><path d="M12 2l7 3v6c0 5-3.4 9.7-7 11-3.6-1.3-7-6-7-11V5l7-3z"/><path d="M9.5 12.5l1.8 1.8 3.7-3.8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  if (s.includes('p3morebg')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64" preserveAspectRatio="none"><defs><linearGradient id="mb" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f95959"/><stop offset="100%" stop-color="#ff8a7a"/></linearGradient></defs><rect width="320" height="64" rx="32" fill="url(#mb)"/></svg>`;
  }
  if (s.includes('bg') || s.includes('background') || s.includes('banner')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 180" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f95959"/><stop offset="100%" stop-color="#c81e1e"/></linearGradient></defs><rect width="400" height="180" rx="14" fill="url(#g)"/></svg>`;
  }
  const label = rawStem.replace(/[^a-zA-Z0-9]/g, '').slice(0, 3).toUpperCase() || 'AW';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#fee2e2" stroke="#f95959" stroke-width="2"/><text x="24" y="29" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="13" fill="#dc2626">${escapeXml(label)}</text></svg>`;
}

const SPRITE_ALIASES: Record<string, string> = {
  slotgame: 'slot',
  slots: 'slot',
  bigaward: 'crown',
  big_award: 'crown',
  arlottery: 'lottery',
  slot_wallet: 'wallet_game',
  wallets: 'wallets',
  wallet1: 'wallet1',
  wallet2: 'wallet2',
  'arrow-right': 'rightcircle',
  righticon: 'rightcircle',
  right: 'rightcircle',
  left: 'arrleft',
  arr_left: 'arrleft',
  copyicon: 'copy',
  'copy_code': 'copy_code',
  balanceicon: 'refreshbalance',
  balance: 'refreshbalance',
  mycoin: 'pointssmallincon',
  present: 'gifts',
  delete: 'deletemain',
  del: 'deletemain',
  edit: 'editmain',
  searchicon: 'searchtrx',
  search: 'searchtrx',
  addwallet: 'icon_addwallet',
  service: 'servicecenter',
  customerservice: 'servicecenter',
  servericon: 'server',
  vip: 'vipicon',
  setting: 'settingcenter',
  notification: 'notificationcenter',
  privacy: 'privacyicon',
  messageiconisread: 'messageicon',
  closegrey: 'close',
  warn: 'warningtriangle',
  warning: 'warningtriangle',
  cip: 'rule',
  p3_home: 'p3_home',
  p3_activity: 'p3_activity',
  p3_promotion: 'p3_promotion',
  p3_wallet: 'p3_wallet',
  p3_main: 'p3_main',
  tb_chess: 'tb_chess',
  v8card: 'v8card',
  wickets9: 'wickets9',
  wm_video: 'wm_video',
  sexy_video: 'sexy_video',
  evo_video: 'evo_video',
  evo_electronic: 'evo_electronic',
  ag_video: 'ag_video',
  ag_electronic: 'ag_electronic',
  ag_fish: 'ag_fish',
  ag_sport: 'ag_sport',
  mg_fish: 'mg_fish',
  mg_video: 'mg_video',
  saba: 'saba',
  spribe: 'spribe',
};

const CSS_VAR_DEFAULTS: Record<string, string> = {
  '--main-color': '#1ab266',
  '--light-main-color': '#1ab266',
  '--sheet_nva_color': '#1ab266',
  '--text_white': '#ffffff',
  '--light-bg_white': '#ffffff',
  '--norm_red-color': '#fb5b5b',
  '--norm_green-color': '#18b660',
  '--norm_secondary-color': '#feaa57',
  '--text_color_L1': '#020d37',
  '--text_color_L2': '#768096',
  '--text_color_L3': '#b6bcc8',
  '--text_color_L4': '#ffffff',
  '--bg_color_L1': '#f2f2f1',
  '--bg_color_L2': '#ffffff',
  '--bg_color_L3': '#f6f6f6',
  '--tab1': '#21d9cc',
  '--tab2': '#3baf4c',
  '--icon1': '#1ab266',
  '--teshu-icon': '#1ab266',
  '--blackgoldn': '#1ab266',
};

function resolveCssVariablesAndViewBox(svgStr: string): string {
  let out = svgStr.replace(/var\(\s*(--[a-zA-Z0-9_-]+)(?:\s*,\s*([^)]+))?\)/g, (_m, varName, fallback) => {
    const mapped = CSS_VAR_DEFAULTS[varName] || CSS_VAR_DEFAULTS[String(varName).toLowerCase()];
    if (mapped) return mapped;
    return fallback ? String(fallback).trim() : '#1ab266';
  });
  out = out.replace(/\bcurrentColor\b/g, '#1ab266');
  const firstTagEnd = out.indexOf('>');
  if (firstTagEnd !== -1) {
    const openTag = out.slice(0, firstTagEnd + 1);
    if (!/\bviewBox\s*=/i.test(openTag)) {
      const wm = openTag.match(/\bwidth="([0-9.]+)"/i);
      const hm = openTag.match(/\bheight="([0-9.]+)"/i);
      if (wm && hm) {
        const patchedOpen = openTag.replace(
          /^<svg\b/i,
          `<svg viewBox="0 0 ${wm[1]} ${hm[1]}"`
        );
        out = patchedOpen + out.slice(firstTagEnd + 1);
      }
    }
  }
  return out;
}

function convertSymbolToStandaloneSvg(viewBox: string, inner: string): string {
  return resolveCssVariablesAndViewBox(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${escapeXml(viewBox)}" fill="none">${inner}</svg>`
  );
}

export class AssetResolver {
  private rootDir: string;
  private stemToFile = new Map<string, string>();
  private n1SvgByRelPath = new Map<string, string>();
  private n1SvgByStem = new Map<string, string>();
  private spriteSvgByKey = new Map<string, string>();
  private curatedAliases: Record<string, string>;

  constructor(rootDir: string) {
    this.rootDir = rootDir;
    this.curatedAliases = {
      logo: 'src/assets/images/allwin_logo.png',
      headlogo: 'src/assets/images/allwin_logo.png',
      bank: 'assets/png/bank-0d9eee86.png',
      bankcard: 'assets/png/bank-0d9eee86.png',
      banklogo: 'assets/png/bank-0d9eee86.png',
      seletebank: 'assets/png/bank-0d9eee86.png',
      cards: 'assets/png/bank-0d9eee86.png',
      usdt: 'assets/png/usdt-40311708.png',
      usdtlogo3: 'assets/png/usdt-40311708.png',
      uamount: 'assets/png/usdt-40311708.png',
      invitationbonus: 'src/assets/images/allwin_hero_welcome_1797126216509.jpg',
      wallet: 'assets/png/walletbg-f5c62a26.png',
      walletbg: 'assets/png/walletbg-f5c62a26.png',
      totalassetsbg: 'assets/png/TotalAssetsBg-70f9c4e4.png',
      rechargeicon: 'assets/png/rechargeIcon-e515aee4.png',
      rechargehistory: 'assets/png/rechargeHistory-b5a853c0.png',
      withdrawhistory: 'assets/png/withdrawHistory-fb2bafcf.png',
      avatar: 'assets/png/avatar-2f23f3bd.png',
      easypaisa: 'assets/png/bank-0d9eee86.png',
      jazzcash: 'assets/png/bank-0d9eee86.png',
      wingoissue: 'assets/png/wingoissue-01be2fcd.png',
      p3morebg: 'assets/png/p3morebg-94bcb6ca.png',
      dailyprofitrankstage: 'assets/png/DailyProfitRankStage-ce00a6d6.png',
      superjackpothome: 'assets/png/superjackpotHome-72bbeb43.png',
      agree: 'assets/png/agree-a-790c0dac.png',
      'agree-b': 'assets/png/agree-a-790c0dac.png',
      bcakicon: 'assets/png/close-00101b6c.png',
      icon_sevice: 'assets/png/icon_sevice-a09bbaa6.png',
      iconservr: 'assets/png/iconservr-6e6ee69a.png',
      kefu: 'assets/png/kefu-b361c42f.png',
      turntable: 'assets/png/turntable-b345db9e.png',
      aviator: 'public/aviator/images/aviator-img.png',
    };
    this.scanExistingAssets();
    this.loadRealN1Svgs();
    this.loadSpriteSymbols();
  }

  private resolveDir(relDir: string): string | null {
    const direct = path.join(this.rootDir, relDir);
    if (fs.existsSync(direct)) return direct;
    const inPublic = path.join(this.rootDir, 'public', relDir);
    if (fs.existsSync(inPublic)) return inPublic;
    return null;
  }

  private scanExistingAssets() {
    const dirs = [
      'assets/png',
      'assets/svg',
      'assets/jpg',
      'assets/webp',
      'css/assets/png',
      'css/assets/svg',
      'img',
      'images',
      'src/assets/images',
      'public/aviator/images',
    ];
    for (const relDir of dirs) {
      const fullDir = this.resolveDir(relDir);
      if (!fullDir) continue;
      for (const entry of fs.readdirSync(fullDir)) {
        const fullPath = path.join(fullDir, entry);
        try {
          if (!fs.statSync(fullPath).isFile()) continue;
        } catch {
          continue;
        }
        const stem = stripAssetHash(entry);
        if (stem && !this.stemToFile.has(stem)) {
          this.stemToFile.set(stem, fullPath);
        }
      }
    }
  }

  private loadRealN1Svgs() {
    const candidates = [
      path.join(this.rootDir, 'src', 'server', 'n1Svgs.json'),
      path.join(process.cwd(), 'src', 'server', 'n1Svgs.json'),
      path.join(MODULE_DIR, 'n1Svgs.json'),
    ];
    const jsonPath = candidates.find((p) => fs.existsSync(p));
    if (!jsonPath) return;
    try {
      const map = JSON.parse(fs.readFileSync(jsonPath, 'utf8')) as Record<string, string>;
      for (const [relKey, svgStr] of Object.entries(map)) {
        if (!relKey || typeof svgStr !== 'string') continue;
        const normalizedSvg = resolveCssVariablesAndViewBox(svgStr);
        const normKey = relKey.toLowerCase();
        this.n1SvgByRelPath.set(normKey, normalizedSvg);
        const stem = stripAssetHash(path.basename(normKey));
        if (stem) {
          // Prefer green1Style active-theme icons if a stem isn't stored yet
          if (!this.n1SvgByStem.has(stem) || normKey.includes('/green1style/')) {
            this.n1SvgByStem.set(stem, normalizedSvg);
          }
        }
      }
    } catch (err) {
      console.warn('[AssetResolver] Failed to load n1Svgs.json:', err);
    }
  }

  private loadSpriteSymbols() {
    const indexCandidates = [
      path.join(this.rootDir, 'public', 'index.html'),
      path.join(this.rootDir, 'index.html'),
      path.join(process.cwd(), 'public', 'index.html'),
    ];
    const htmlPath = indexCandidates.find((p) => fs.existsSync(p));
    if (!htmlPath) return;
    try {
      const html = fs.readFileSync(htmlPath, 'utf8');
      const symbolRegex = /<symbol\s+([^>]*)>([\s\S]*?)<\/symbol>/g;
      for (const m of html.matchAll(symbolRegex)) {
        const attrs = m[1];
        const inner = m[2];
        const idMatch = attrs.match(/\bid="([^"]+)"/);
        if (!idMatch) continue;
        const rawId = idMatch[1];
        const key = rawId.replace(/^icon-/i, '').toLowerCase();
        if (!key || !inner.trim()) continue;
        const vbMatch = attrs.match(/\bviewBox="([^"]+)"/);
        const svg = convertSymbolToStandaloneSvg(vbMatch ? vbMatch[1] : '0 0 48 48', inner);
        if (!this.spriteSvgByKey.has(key)) {
          this.spriteSvgByKey.set(key, svg);
        }
      }
    } catch (err) {
      console.warn('[AssetResolver] Failed to parse sprite symbols from index.html:', err);
    }
  }

  public resolveSpriteSvg(nameOrStem: string): string | null {
    const raw = String(nameOrStem || '').trim().toLowerCase();
    if (!raw) return null;
    const direct = this.spriteSvgByKey.get(raw);
    if (direct) return direct;
    const aliased = SPRITE_ALIASES[raw];
    if (aliased) {
      const hit = this.spriteSvgByKey.get(aliased) || this.n1SvgByStem.get(aliased);
      if (hit) return hit;
    }
    const n1Hit = this.n1SvgByStem.get(raw);
    if (n1Hit) return n1Hit;
    return null;
  }

  private lookupRealN1SvgForRequest(cleanRel: string, stem: string): string | null {
    const lowerRel = cleanRel.toLowerCase();
    if (this.n1SvgByRelPath.has(lowerRel)) {
      return this.n1SvgByRelPath.get(lowerRel)!;
    }
    // Theme-normalize /assets/<anyStyle>/icons/... -> assets/green1style/icons/...
    const themeFolded = lowerRel
      .replace(/^assets\/[a-z0-9_-]+style\/icons\//, 'assets/green1style/icons/')
      .replace(/^css\/assets\//, 'assets/');
    if (this.n1SvgByRelPath.has(themeFolded)) {
      return this.n1SvgByRelPath.get(themeFolded)!;
    }
    const iconsOnly = themeFolded.replace(/^assets\/green1style\/icons\//, 'assets/icons/');
    if (this.n1SvgByRelPath.has(iconsOnly)) {
      return this.n1SvgByRelPath.get(iconsOnly)!;
    }
    if (this.n1SvgByStem.has(stem)) {
      return this.n1SvgByStem.get(stem)!;
    }
    return null;
  }

  public resolveMissingAsset(reqPath: string): ResolvedAsset | null {
    if (!/^\/(?:assets|css\/assets|img|images)\/.+\.(?:png|svg|jpg|jpeg|webp|gif)$/i.test(reqPath)) {
      return null;
    }
    const cleanRel = reqPath.replace(/^\/+/, '');
    const exactCandidates = [
      path.join(this.rootDir, cleanRel),
      path.join(this.rootDir, 'public', cleanRel),
    ];
    for (const candidate of exactCandidates) {
      if (fs.existsSync(candidate)) {
        return { kind: 'file', filePath: candidate };
      }
    }

    const ext = path.extname(cleanRel).toLowerCase();
    const stem = stripAssetHash(path.basename(cleanRel));

    // 1. Check real extracted N1 SVG first when an SVG asset is requested
    if (ext === '.svg') {
      const realN1Svg = this.lookupRealN1SvgForRequest(cleanRel, stem);
      if (realN1Svg) {
        return { kind: 'svg', svg: realN1Svg };
      }
      const spriteSvg = this.resolveSpriteSvg(stem);
      if (spriteSvg) {
        return { kind: 'svg', svg: spriteSvg };
      }
    }

    // 2. Check curated disk alias map
    const aliasRel = this.curatedAliases[stem];
    if (aliasRel) {
      for (const aliasCandidate of [
        path.join(this.rootDir, aliasRel),
        path.join(this.rootDir, 'public', aliasRel),
      ]) {
        if (fs.existsSync(aliasCandidate)) {
          return { kind: 'file', filePath: aliasCandidate };
        }
      }
    }

    // 3. Check existing disk files by stem (same asset name across assets/ and css/assets/)
    const matchedFile = this.stemToFile.get(stem);
    if (matchedFile && fs.existsSync(matchedFile)) {
      return { kind: 'file', filePath: matchedFile };
    }

    // 4. For missing PNG/icon paths that have a real vector <symbol> or extracted N1 SVG (e.g. JILI, PG, YGG, Wickets9),
    // serve the genuine original vector SVG rather than a generic text placeholder!
    const realSvgMatch = this.resolveSpriteSvg(stem) || this.lookupRealN1SvgForRequest(cleanRel, stem);
    if (realSvgMatch) {
      return { kind: 'svg', svg: realSvgMatch };
    }

    // 5. Fallback only if no real file or SVG exists anywhere in the repo
    return {
      kind: 'svg',
      svg: buildFallbackIconSvg(stem),
    };
  }
}
