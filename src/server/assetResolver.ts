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

export function buildFallbackIconSvg(rawStem: string): string {
  const s = rawStem.toLowerCase();

  if (s.includes('back') || s.includes('bcak') || s === 'left' || s.includes('arr-left')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`;
  }
  if (s.includes('right') || s.includes('arr-right')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`;
  }
  if (s.includes('arrowbottom') || s.includes('down')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`;
  }
  if (s.includes('speaker') || s.includes('notice')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f95959"><path d="M3 10v4h4l5 4V6L7 10H3zm13.5 2c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`;
  }
  if (s.includes('copy')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f95959" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
  }
  if (s.includes('search')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>`;
  }
  if (s.includes('success') || s.includes('agree') || s.includes('confirm')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#16a34a"><circle cx="12" cy="12" r="10"/><path d="M8 12.5l2.5 2.5 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  if (s.includes('wrong') || s.includes('fail') || s.includes('cancel') || s.includes('del')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#dc2626"><circle cx="12" cy="12" r="10"/><path d="M9 9l6 6M15 9l-6 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  }
  if (s.includes('safety') || s.includes('lock')) {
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
  if (s.includes('usdt') || s.includes('money') || s.includes('wallet')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#16a34a"><circle cx="12" cy="12" r="10"/><text x="12" y="16" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="11" fill="#fff">Rs</text></svg>`;
  }
  if (s.includes('play')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f95959"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4V8z" fill="#fff"/></svg>`;
  }
  if (s.includes('star') || s.includes('crown') || s.includes('top_') || s.includes('first') || s.includes('second') || s.includes('third')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;
  }
  if (s.includes('add')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f95959" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`;
  }
  if (s.includes('subtract')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#f95959" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>`;
  }
  if (s === 'line' || s.endsWith('line') || s.includes('divider')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1" height="44" viewBox="0 0 1 44"><rect width="1" height="44" fill="#cbd5e1"/></svg>`;
  }
  if (s.includes('bg') || s.includes('background')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 180" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#16a34a"/><stop offset="100%" stop-color="#15803d"/></linearGradient></defs><rect width="400" height="180" rx="14" fill="url(#g)"/></svg>`;
  }
  if (s.includes('hint') || s.includes('tip') || s.includes('rule') || s.includes('detail')) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f95959"><circle cx="12" cy="12" r="10"/><rect x="11" y="10" width="2" height="7" rx="1" fill="#fff"/><circle cx="12" cy="7.2" r="1.2" fill="#fff"/></svg>`;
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

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l2.5 2.5"/></svg>`;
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
      rechargeicon: 'assets/png/rechargeIcon-e515aee4.png',
      rechargehistory: 'assets/png/rechargeHistory-b5a853c0.png',
      withdrawhistory: 'assets/png/withdrawHistory-fb2bafcf.png',
      avatar: 'assets/png/avatar-2f23f3bd.png',
      easypaisa: 'assets/png/bank-0d9eee86.png',
      jazzcash: 'assets/png/bank-0d9eee86.png',
    };
    this.scanExistingAssets();
  }

  private scanExistingAssets() {
    const dirs = ['assets/png', 'assets/svg', 'assets/jpg', 'assets/webp', 'img', 'images'];
    for (const relDir of dirs) {
      const fullDir = path.join(this.rootDir, relDir);
      if (!fs.existsSync(fullDir)) continue;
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
    // Only handle /assets/(png|svg|jpg|jpeg|webp|gif)/* requests
    if (!/^\/assets\/(?:png|svg|jpg|jpeg|webp|gif)\//i.test(reqPath)) {
      return null;
    }
    const cleanRel = reqPath.replace(/^\/+/, '');
    const exactPath = path.join(this.rootDir, cleanRel);
    if (fs.existsSync(exactPath)) {
      return { kind: 'file', filePath: exactPath };
    }

    const stem = stripAssetHash(path.basename(cleanRel));

    // 1. Check curated alias map
    const aliasRel = this.curatedAliases[stem];
    if (aliasRel) {
      const aliasFull = path.join(this.rootDir, aliasRel);
      if (fs.existsSync(aliasFull)) {
        return { kind: 'file', filePath: aliasFull };
      }
    }

    // 2. Check existing files by stem (same asset name with a different Vite build hash)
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
