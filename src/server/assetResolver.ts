import fs from 'fs';
import path from 'path';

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
 * when legacy external CDNs return 403.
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
  if (s.includes('phone')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f95959"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25c1.12.37 2.33.57 3.6.57a1 1 0 011 1V20a1 1 0 01-1 1C10.6 21 3 13.4 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.47.57 3.59a1 1 0 01-.25 1.02l-2.22 2.19z"/></svg>`;
  }
  if (s.includes('email')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f95959" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`;
  }
  if (s.includes('bank') || s.includes('card') || s.includes('ifsc')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f95959"><rect x="2" y="5" width="20" height="14" rx="3"/><rect x="2" y="9" width="20" height="3" fill="#fff" opacity="0.45"/><rect x="5" y="14" width="6" height="2" rx="1" fill="#fff"/></svg>`;
  }
  if (s.includes('upi') || s.includes('pay') || s.includes('quickpay')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#16a34a"/><text x="20" y="25" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="13" fill="#fff">UPI</text></svg>`;
  }
  if (s.includes('usdt') || s.includes('trx') || s.includes('money') || s.includes('wallet') || s.includes('income') || s.includes('coin')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#16a34a"><circle cx="12" cy="12" r="10"/><text x="12" y="16" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="11" fill="#fff">₹</text></svg>`;
  }
  if (s.includes('edit') || s.includes('pencil')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>`;
  }
  if (s.includes('upload')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`;
  }
  if (s.includes('refresh')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f95959" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`;
  }
  if (s.includes('empty')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none"><rect x="22" y="34" width="76" height="58" rx="10" fill="#e2e8f0"/><path d="M22 48h76" stroke="#cbd5e1" stroke-width="3"/><circle cx="60" cy="68" r="12" fill="#cbd5e1"/></svg>`;
  }
  if (s.includes('diamond')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ef4444"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/></svg>`;
  }
  if (s.includes('play')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f95959"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4V8z" fill="#fff"/></svg>`;
  }
  if (s.includes('star') || s.includes('crown') || s.includes('top_') || s.includes('first') || s.includes('second') || s.includes('third')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;
  }
  if (s === 'add' || s === 'plus' || s.includes('addaddress')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f95959" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`;
  }
  if (s.includes('subtract') || s === 'minus') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f95959" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>`;
  }
  if (s === 'line' || s.endsWith('line') || s.includes('divider')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1" height="44" viewBox="0 0 1 44"><rect width="1" height="44" fill="#cbd5e1"/></svg>`;
  }
  if (s.includes('p3morebg')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64" preserveAspectRatio="none"><defs><linearGradient id="mb" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f95959"/><stop offset="100%" stop-color="#ff8a7a"/></linearGradient></defs><rect width="320" height="64" rx="32" fill="url(#mb)"/></svg>`;
  }
  if (s.includes('bg') || s.includes('background') || s.includes('banner')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 180" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f95959"/><stop offset="100%" stop-color="#c81e1e"/></linearGradient></defs><rect width="400" height="180" rx="14" fill="url(#g)"/></svg>`;
  }
  if (s.includes('hint') || s.includes('tip') || s.includes('rule') || s.includes('detail') || s.includes('question') || s.includes('shuoming')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f95959"><circle cx="12" cy="12" r="10"/><rect x="11" y="10" width="2" height="7" rx="1" fill="#fff"/><circle cx="12" cy="7.2" r="1.2" fill="#fff"/></svg>`;
  }
  if (/^(wingo|k3|d5|trx|bingo)/.test(s)) {
    return buildGameThumbnailSvg({ title: rawStem.toUpperCase(), vendor: 'ALL WIN LOTTERY', kind: 'lottery' });
  }
  if (/^(popular|lottery|slot|flash|fish|video|sport|chess|bigaward|all)/.test(s)) {
    return buildGameThumbnailSvg({ title: rawStem.replace(/active$/i, ''), kind: 'category' });
  }
  if (/^(jili|pg|cq9|mg|dg|evo|evoplay|saba|cmd|v8card|card365|wickets9|tb|ag|wm_video|sexy_video|ygg|jdb|im|hb|betsoft)/.test(s)) {
    return buildGameThumbnailSvg({ title: rawStem.toUpperCase(), vendor: 'PROVIDER', kind: 'slot' });
  }
  const diceMatch = s.match(/dice_([1-6])/);
  if (diceMatch) {
    const n = diceMatch[1];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect x="2" y="2" width="36" height="36" rx="8" fill="#fff" stroke="#e2e8f0" stroke-width="2"/><text x="20" y="26" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="18" fill="#dc2626">${n}</text></svg>`;
  }
  const numMatch = s.match(/^(?:num|prize)([0-9a-f])$/);
  if (numMatch) {
    const ch = numMatch[1].toUpperCase();
    const numVal = parseInt(ch, 10);
    const fill = Number.isNaN(numVal) ? '#2563eb' : numVal === 0 || numVal === 5 ? '#7c3aed' : numVal % 2 === 0 ? '#dc2626' : '#16a34a';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="${fill}"/><text x="20" y="26" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="18" fill="#fff">${ch}</text></svg>`;
  }

  // Clean branded badge instead of an unrelated clock icon
  const label = rawStem.replace(/[^a-zA-Z0-9]/g, '').slice(0, 3).toUpperCase() || 'AW';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#fee2e2" stroke="#f95959" stroke-width="2"/><text x="24" y="29" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="13" fill="#dc2626">${escapeXml(label)}</text></svg>`;
}

export class AssetResolver {
  private rootDir: string;
  private stemToFile = new Map<string, string>();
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

    const stem = stripAssetHash(path.basename(cleanRel));

    // 1. Check curated alias map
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

    // 2. Check existing files by stem (same asset name across assets/ and css/assets/)
    const matchedFile = this.stemToFile.get(stem);
    if (matchedFile && fs.existsSync(matchedFile)) {
      return { kind: 'file', filePath: matchedFile };
    }

    // 3. Serve crisp purpose-built SVG fallback so icons never break with 404
    return {
      kind: 'svg',
      svg: buildFallbackIconSvg(stem),
    };
  }
}
