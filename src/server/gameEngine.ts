import crypto from 'crypto';

export interface IssueWindow {
  issueNumber: string;
  startTime: string;
  endTime: string;
  serviceTime: string;
  intervalM: number;
  intervalSeconds: number;
}

export interface WinGoResult {
  issueNumber: string;
  number: string;
  colour: string;
  premium: string;
}

export interface BetRecord {
  orderNumber: string;
  userId: number;
  typeId: number;
  issueNumber: string;
  amount: number;
  betCount: number;
  totalAmount: number;
  realAmount: number;
  fee: number;
  selectType: string;
  rawSelectType: string | number;
  gameType: number;
  addTime: string;
  state: number; // 2 = waiting, 1 = win, 0 = lose
  number?: string;
  colour?: string;
  profitAmount: number;
  premium?: string;
}

export function formatDateTime(date: Date): string {
  // Always format in IST (Asia/Kolkata, UTC+05:30) so timestamps match India time on UTC serverless hosts like Vercel
  const ist = new Date(date.getTime() + 5.5 * 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${ist.getUTCFullYear()}-${pad(ist.getUTCMonth() + 1)}-${pad(ist.getUTCDate())} ${pad(ist.getUTCHours())}:${pad(ist.getUTCMinutes())}:${pad(ist.getUTCSeconds())}`;
}

export function getIntervalConfig(typeId: number): { intervalM: number; intervalSeconds: number; prefix: string } {
  switch (Number(typeId)) {
    case 4: // WinGo 30s
    case 16: // TRX 30s
      return { intervalM: 0.5, intervalSeconds: 30, prefix: '10005' };
    case 1: // WinGo 1m
    case 5: // 5D 1m
    case 9: // K3 1m
    case 13: // TRX 1m
      return { intervalM: 1, intervalSeconds: 60, prefix: '10001' };
    case 2: // WinGo 3m
    case 6: // 5D 3m
    case 10: // K3 3m
    case 14: // TRX 3m
      return { intervalM: 3, intervalSeconds: 180, prefix: '10002' };
    case 3: // WinGo 5m
    case 7: // 5D 5m
    case 11: // K3 5m
    case 15: // TRX 5m
      return { intervalM: 5, intervalSeconds: 300, prefix: '10003' };
    case 8: // 5D 10m
    case 12: // K3 10m
      return { intervalM: 10, intervalSeconds: 600, prefix: '10004' };
    default:
      return { intervalM: 1, intervalSeconds: 60, prefix: '10001' };
  }
}

export function computeIssueWindow(typeId: number, now: Date = new Date()): IssueWindow {
  const { intervalM, intervalSeconds, prefix } = getIntervalConfig(typeId);
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const elapsedSec = Math.floor((now.getTime() - startOfDay.getTime()) / 1000);
  const slotIndex = Math.floor(elapsedSec / intervalSeconds);
  const startMs = startOfDay.getTime() + slotIndex * intervalSeconds * 1000;
  const endMs = startMs + intervalSeconds * 1000;

  const pad = (n: number, len = 2) => String(n).padStart(len, '0');
  const datePart = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const seqPart = pad(slotIndex + 1, 4);
  const issueNumber = `${datePart}${prefix}${seqPart}`;

  return {
    issueNumber,
    startTime: formatDateTime(new Date(startMs)),
    endTime: formatDateTime(new Date(endMs)),
    serviceTime: formatDateTime(now),
    intervalM,
    intervalSeconds,
  };
}

export function numberToColour(num: number): string {
  if (num === 0) return 'red,violet';
  if (num === 5) return 'green,violet';
  return num % 2 === 0 ? 'red' : 'green';
}

export function deterministicDigit(seed: string, mod = 10): number {
  const hash = crypto.createHash('sha256').update(seed).digest();
  return hash.readUInt32BE(0) % mod;
}

export function getOverrideKey(typeId: number, issueNumber: string): string {
  return `${Number(typeId)}:${issueNumber}`;
}

export function generateWinGoResult(
  typeId: number,
  issueNumber: string,
  overrides?: ReadonlyMap<string, number>
): WinGoResult {
  const overrideNum = overrides?.get(getOverrideKey(typeId, issueNumber));
  const num =
    typeof overrideNum === 'number' && Number.isInteger(overrideNum) && overrideNum >= 0 && overrideNum <= 9
      ? overrideNum
      : deterministicDigit(`wingo:${typeId}:${issueNumber}`, 10);
  const premiumNum = 30000 + deterministicDigit(`premium:${typeId}:${issueNumber}`, 60000);
  return {
    issueNumber,
    number: String(num),
    colour: numberToColour(num),
    premium: String(premiumNum),
  };
}

export function generatePastWinGoResults(
  typeId: number,
  count: number,
  now: Date = new Date(),
  overrides?: ReadonlyMap<string, number>
): WinGoResult[] {
  const { intervalSeconds } = getIntervalConfig(typeId);
  const results: WinGoResult[] = [];
  for (let i = 1; i <= count; i++) {
    const pastDate = new Date(now.getTime() - i * intervalSeconds * 1000);
    const win = computeIssueWindow(typeId, pastDate);
    results.push(generateWinGoResult(typeId, win.issueNumber, overrides));
  }
  return results;
}

export function mapSelectType(selectType: string | number): string {
  const s = String(selectType);
  if (s === '10') return 'red';
  if (s === '11') return 'green';
  if (s === '12') return 'violet';
  if (s === '13') return 'big';
  if (s === '14') return 'small';
  return s;
}

export function calculateWinGoPayout(selectType: string, resultNumber: number, realAmount: number): { won: boolean; payout: number } {
  const sel = mapSelectType(selectType).toLowerCase();
  const n = Number(resultNumber);

  if (/^[0-9]$/.test(sel)) {
    const won = Number(sel) === n;
    return { won, payout: won ? Number((realAmount * 9).toFixed(2)) : 0 };
  }
  if (sel === 'green') {
    if (n === 1 || n === 3 || n === 7 || n === 9) {
      return { won: true, payout: Number((realAmount * 2).toFixed(2)) };
    }
    if (n === 5) {
      return { won: true, payout: Number((realAmount * 1.5).toFixed(2)) };
    }
    return { won: false, payout: 0 };
  }
  if (sel === 'red') {
    if (n === 2 || n === 4 || n === 6 || n === 8) {
      return { won: true, payout: Number((realAmount * 2).toFixed(2)) };
    }
    if (n === 0) {
      return { won: true, payout: Number((realAmount * 1.5).toFixed(2)) };
    }
    return { won: false, payout: 0 };
  }
  if (sel === 'violet') {
    const won = n === 0 || n === 5;
    return { won, payout: won ? Number((realAmount * 4.5).toFixed(2)) : 0 };
  }
  if (sel === 'big') {
    const won = n >= 5 && n <= 9;
    return { won, payout: won ? Number((realAmount * 2).toFixed(2)) : 0 };
  }
  if (sel === 'small') {
    const won = n >= 0 && n <= 4;
    return { won, payout: won ? Number((realAmount * 2).toFixed(2)) : 0 };
  }
  return { won: false, payout: 0 };
}

export function generateK3Result(typeId: number, issueNumber: string) {
  const d1 = deterministicDigit(`k3:${typeId}:${issueNumber}:1`, 6) + 1;
  const d2 = deterministicDigit(`k3:${typeId}:${issueNumber}:2`, 6) + 1;
  const d3 = deterministicDigit(`k3:${typeId}:${issueNumber}:3`, 6) + 1;
  return {
    issueNumber,
    premium: `${d1}${d2}${d3}`,
    sumCount: d1 + d2 + d3,
  };
}

export function generate5DResult(typeId: number, issueNumber: string) {
  const digits = [0, 1, 2, 3, 4].map((idx) => deterministicDigit(`5d:${typeId}:${issueNumber}:${idx}`, 10));
  return {
    issueNumber,
    premium: digits.join(','),
    sumCount: digits.reduce((a, b) => a + b, 0),
  };
}

export function generateTRXResult(typeId: number, issueNumber: string) {
  const hashHex = crypto.createHash('sha256').update(`trx:${typeId}:${issueNumber}`).digest('hex');
  const lastDigitMatch = hashHex.match(/[0-9](?=[^0-9]*$)/);
  const num = lastDigitMatch ? Number(lastDigitMatch[0]) : 0;
  const blockNum = 68000000 + deterministicDigit(`trxblock:${typeId}:${issueNumber}`, 900000);
  return {
    issueNumber,
    number: String(num),
    colour: numberToColour(num),
    premium: hashHex.slice(-5).toUpperCase(),
    blockNumber: String(blockNum),
    blockTime: formatDateTime(new Date()),
  };
}

export function md5Hash(value: string): string {
  return crypto.createHash('md5').update(value).digest('hex');
}

export function createMockJwt(payload: Record<string, unknown>): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', '99club-session-secret').update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${sig}`;
}

export function verifyMockJwt(token: string): Record<string, any> | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, body, sig] = parts;
    const expected = crypto
      .createHmac('sha256', '99club-session-secret')
      .update(`${header}.${body}`)
      .digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const decoded = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (typeof decoded.exp === 'number' && decoded.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export function decodeMockJwt(token: string): Record<string, any> | null {
  try {
    const parts = token.split('.');
    if (parts.length < 2) return null;
    const json = Buffer.from(parts[1], 'base64url').toString('utf8');
    return JSON.parse(json);
  } catch {
    return null;
  }
}
