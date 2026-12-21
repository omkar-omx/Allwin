import crypto from 'node:crypto';

export const DEPOSIT_SESSION_TTL_MS = 5 * 60 * 1000; // 5 minutes
export const LIVE_CHAT_INVITE_TTL_MS = 5 * 60 * 1000; // 5 minutes for user to accept admin invite
export const MAX_QR_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB
export const MAX_CHAT_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

export type TicketCategory =
  | 'deposit'
  | 'withdrawal'
  | 'game'
  | 'account'
  | 'other';

export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

export const ALLOWED_TICKET_CATEGORIES: readonly TicketCategory[] = [
  'deposit',
  'withdrawal',
  'game',
  'account',
  'other',
];

export const ALLOWED_TICKET_STATUSES: readonly TicketStatus[] = [
  'open',
  'in_progress',
  'resolved',
  'closed',
];

export function validateUtrNumber(raw: unknown): { ok: true; utr: string } | { ok: false; error: string } {
  const cleaned = String(raw ?? '')
    .trim()
    .replace(/[\s-]+/g, '')
    .toUpperCase();
  if (!cleaned) {
    return { ok: false, error: 'Please enter your 12-digit UTR number to confirm payment.' };
  }
  if (!/^[A-Z0-9]{10,22}$/.test(cleaned)) {
    return {
      ok: false,
      error: 'UTR number must be 10 to 22 letters/digits (e.g. 12-digit UPI UTR reference).',
    };
  }
  return { ok: true, utr: cleaned };
}

export interface SignedDepositSessionPayload {
  nonce: string;
  userId: number;
  amount: number;
  createdAtMs: number;
  expiresAtMs: number;
}

function getDepositSessionHmacKey(secret: string): Buffer {
  return crypto.createHash('sha256').update(secret || 'allwin-deposit-session-secret-v1').digest();
}

export function createSignedDepositSessionToken(
  payload: SignedDepositSessionPayload,
  secret: string
): string {
  const bodyObj = {
    s: String(payload.nonce),
    u: Number(payload.userId),
    a: Number(Number(payload.amount).toFixed(2)),
    c: Math.floor(payload.createdAtMs),
    e: Math.floor(payload.expiresAtMs),
  };
  const encoded = Buffer.from(JSON.stringify(bodyObj), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getDepositSessionHmacKey(secret))
    .update(encoded)
    .digest('hex')
    .slice(0, 32);
  return `QRS.${encoded}.${sig}`;
}

export function verifySignedDepositSessionToken(
  token: unknown,
  secret: string
): SignedDepositSessionPayload | null {
  if (typeof token !== 'string') return null;
  const trimmed = token.trim();
  const parts = trimmed.split('.');
  if (parts.length !== 3 || parts[0] !== 'QRS') return null;
  const encoded = parts[1];
  const sig = parts[2];
  if (!encoded || !sig || sig.length !== 32) return null;

  const expected = crypto
    .createHmac('sha256', getDepositSessionHmacKey(secret))
    .update(encoded)
    .digest('hex')
    .slice(0, 32);
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      s?: unknown;
      u?: unknown;
      a?: unknown;
      c?: unknown;
      e?: unknown;
    };
    const nonce = typeof parsed.s === 'string' ? parsed.s.trim() : '';
    const userId = Number(parsed.u);
    const amount = Number(parsed.a);
    const createdAtMs = Number(parsed.c);
    const expiresAtMs = Number(parsed.e);
    if (
      !nonce ||
      !Number.isInteger(userId) ||
      userId < 0 ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !Number.isFinite(createdAtMs) ||
      !Number.isFinite(expiresAtMs)
    ) {
      return null;
    }
    return { nonce, userId, amount: Number(amount.toFixed(2)), createdAtMs, expiresAtMs };
  } catch {
    return null;
  }
}

export function createDepositWindow(nowMs = Date.now()): { createdAtMs: number; expiresAtMs: number } {
  const createdAtMs = Math.floor(nowMs);
  return {
    createdAtMs,
    expiresAtMs: createdAtMs + DEPOSIT_SESSION_TTL_MS,
  };
}

export function getRemainingSeconds(expiresAtMs: number, nowMs = Date.now()): number {
  const diff = expiresAtMs - nowMs;
  if (diff <= 0) return 0;
  return Math.ceil(diff / 1000);
}

export function isDepositSessionExpired(expiresAtMs: number, nowMs = Date.now()): boolean {
  return nowMs >= expiresAtMs;
}

export function formatCountdownMMSS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface ValidatedQrImage {
  ok: true;
  mime: 'image/png' | 'image/jpeg' | 'image/webp';
  buffer: Buffer;
}

export function validateImageDataUrl(
  dataUrl: unknown,
  label = 'image',
  maxBytes = MAX_QR_IMAGE_BYTES
): ValidatedQrImage | { ok: false; error: string } {
  if (typeof dataUrl !== 'string') {
    return { ok: false, error: `Please choose a valid ${label} (PNG, JPG, or WEBP).` };
  }
  const trimmed = dataUrl.trim();
  const match = /^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=\s]+)$/i.exec(trimmed);
  if (!match) {
    return { ok: false, error: `Only PNG, JPG, and WEBP image uploads are supported for ${label}.` };
  }

  const rawMime = match[1].toLowerCase();
  const mime: 'image/png' | 'image/jpeg' | 'image/webp' =
    rawMime === 'image/jpg' ? 'image/jpeg' : (rawMime as 'image/png' | 'image/jpeg' | 'image/webp');
  const b64 = match[2].replace(/\s+/g, '');
  const buffer = Buffer.from(b64, 'base64');

  if (buffer.length < 32) {
    return { ok: false, error: `Uploaded ${label} appears empty or corrupted.` };
  }
  if (buffer.length > maxBytes) {
    const mb = Math.round((maxBytes / (1024 * 1024)) * 10) / 10;
    return { ok: false, error: `${label} is too large. Please upload an image under ${mb} MB.` };
  }

  // Verify magic bytes match claimed MIME type (blocks disguised scripts/HTML)
  const isPng =
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47;
  const isJpeg =
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff;
  const isWebp =
    buffer.length >= 12 &&
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP';

  if ((mime === 'image/png' && !isPng) || (mime === 'image/jpeg' && !isJpeg) || (mime === 'image/webp' && !isWebp)) {
    return { ok: false, error: 'Image file header does not match its format. Please upload a valid PNG, JPG, or WEBP.' };
  }

  return { ok: true, mime, buffer };
}

export function validateQrImageDataUrl(
  dataUrl: unknown
): ValidatedQrImage | { ok: false; error: string } {
  return validateImageDataUrl(dataUrl, 'Deposit QR', MAX_QR_IMAGE_BYTES);
}

export function validateLiveChatImageDataUrl(
  dataUrl: unknown
): ValidatedQrImage | { ok: false; error: string } {
  return validateImageDataUrl(dataUrl, 'Screenshot / Photo', MAX_CHAT_IMAGE_BYTES);
}

export interface SupportTicketInput {
  category: TicketCategory;
  subject: string;
  message: string;
  mobile: string;
  referenceId: string;
}

export function validateSupportTicketInput(raw: Record<string, unknown>):
  | { ok: true; value: SupportTicketInput }
  | { ok: false; error: string } {
  const rawCat = String(raw.category ?? 'other').trim().toLowerCase() as TicketCategory;
  const category: TicketCategory = ALLOWED_TICKET_CATEGORIES.includes(rawCat) ? rawCat : 'other';
  const subject = String(raw.subject ?? '').trim().slice(0, 120);
  const message = String(raw.message ?? '').trim().slice(0, 2000);
  const mobile = String(raw.mobile ?? '').replace(/\D/g, '').slice(0, 15);
  const referenceId = String(raw.referenceId ?? '').trim().slice(0, 64);

  if (subject.length < 3) {
    return { ok: false, error: 'Please enter a short subject (at least 3 characters).' };
  }
  if (message.length < 5) {
    return { ok: false, error: 'Please describe your issue (at least 5 characters).' };
  }
  if (mobile.length < 7) {
    return { ok: false, error: 'Please enter a valid mobile number so support can reach you.' };
  }

  return {
    ok: true,
    value: { category, subject, message, mobile, referenceId },
  };
}

/**
 * Generates a crisp deterministic placeholder QR SVG shown until an Admin uploads their own payment QR.
 */
export function buildDefaultDepositQrSvg(label = 'All Win Official QR'): string {
  const size = 25;
  const cell = 10;
  const pad = 20;
  const total = size * cell + pad * 2;
  const rects: string[] = [];

  const isFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  const isFinderOn = (r: number, c: number) => {
    const lr = r >= size - 7 ? r - (size - 7) : r;
    const lc = c >= size - 7 ? c - (size - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let on = false;
      if (isFinder(r, c)) {
        on = isFinderOn(r, c);
      } else if (
        (r === 7 && c < 8) ||
        (c === 7 && r < 8) ||
        (r === 7 && c >= size - 8) ||
        (c === size - 8 && r < 8) ||
        (r === size - 8 && c < 8) ||
        (c === 7 && r >= size - 8)
      ) {
        on = false;
      } else if (r >= 9 && r <= 15 && c >= 9 && c <= 15) {
        // Center badge cutout
        on = false;
      } else {
        const hash = ((r * 31 + c * 17 + r * c * 7 + 13) ^ (r * 5 + c * 11)) & 7;
        on = hash === 0 || hash === 2 || hash === 5;
      }
      if (on) {
        rects.push(`<rect x="${pad + c * cell}" y="${pad + r * cell}" width="${cell}" height="${cell}" rx="1.5" fill="#0f172a"/>`);
      }
    }
  }

  const safeLabel = label.replace(/[<>&"]/g, '').slice(0, 32);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total + 28}" width="${total}" height="${total + 28}">
  <rect width="100%" height="100%" rx="16" fill="#ffffff"/>
  ${rects.join('')}
  <rect x="${pad + 9 * cell - 2}" y="${pad + 9 * cell - 2}" width="${7 * cell + 4}" height="${7 * cell + 4}" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
  <rect x="${pad + 9 * cell + 4}" y="${pad + 9 * cell + 4}" width="${7 * cell - 8}" height="${7 * cell - 8}" rx="8" fill="#16a34a"/>
  <text x="${total / 2}" y="${pad + 12.5 * cell + 6}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="16" fill="#ffffff">QR</text>
  <text x="${total / 2}" y="${total + 16}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="13" fill="#334155">${safeLabel}</text>
</svg>`;
}

/**
 * Only Aviator (gameCode '800' or containing 'aviator') and Lottery games (handled locally or ARLottery)
 * are allowed to launch. All other third-party games (slots, casino, fishing, sports, other mini games)
 * must return a "Something went wrong" error.
 */
export function isAllowedThirdPartyGame(gameCode: unknown, vendorCode?: unknown): boolean {
  const code = String(gameCode ?? '').trim().toLowerCase();
  const vendor = String(vendorCode ?? '').trim().toLowerCase();
  if (vendor === 'arlottery') return true;
  if (!code) return false;
  return code === '800' || code.includes('aviator');
}

export const LIVE_CHAT_TYPING_TTL_MS = 4500;

export interface ChatSeenFields {
  sender: string;
  seenByAdmin?: boolean;
  seenByAdminAt?: string;
  seenByUser?: boolean;
  seenByUserAt?: string;
}

/**
 * Marks messages from the opposite party as seen when the reader views the conversation.
 */
export function markMessagesSeen<T extends ChatSeenFields>(
  messages: T[] | undefined,
  readerRole: 'admin' | 'user',
  seenAt: string
): boolean {
  if (!Array.isArray(messages) || messages.length === 0) return false;
  let changed = false;
  const targetSender = readerRole === 'admin' ? 'user' : 'admin';
  for (const m of messages) {
    if (!m || m.sender !== targetSender) continue;
    if (readerRole === 'admin') {
      if (!m.seenByAdmin) {
        m.seenByAdmin = true;
        m.seenByAdminAt = seenAt;
        changed = true;
      }
    } else if (!m.seenByUser) {
      m.seenByUser = true;
      m.seenByUserAt = seenAt;
      changed = true;
    }
  }
  return changed;
}

/**
 * Masks support seen status on user messages when Seen Activity is disabled in Admin Settings.
 */
export function sanitizeMessagesForCustomer<T extends ChatSeenFields>(
  messages: T[] | undefined,
  supportSeenEnabled: boolean
): T[] {
  if (!Array.isArray(messages)) return [];
  if (supportSeenEnabled) {
    return messages.map((m) => ({ ...m }));
  }
  return messages.map((m) => {
    const copy: T = { ...m };
    if (copy.sender === 'user') {
      copy.seenByAdmin = false;
      delete copy.seenByAdminAt;
    }
    return copy;
  });
}

export function isLiveChatTypingActive(typingAtMs: unknown, nowMs = Date.now()): boolean {
  const ts = Number(typingAtMs || 0);
  return Number.isFinite(ts) && ts > 0 && nowMs - ts <= LIVE_CHAT_TYPING_TTL_MS;
}

