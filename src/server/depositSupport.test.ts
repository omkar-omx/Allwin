import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import {
  buildDefaultDepositQrSvg,
  createDepositWindow,
  createSignedDepositSessionToken,
  DEPOSIT_SESSION_TTL_MS,
  formatCountdownMMSS,
  getRemainingSeconds,
  isAllowedThirdPartyGame,
  isDepositSessionExpired,
  LIVE_CHAT_INVITE_TTL_MS,
  validateLiveChatImageDataUrl,
  validateQrImageDataUrl,
  validateSupportTicketInput,
  validateUtrNumber,
  verifySignedDepositSessionToken,
} from './depositSupport';

test('validateUtrNumber accepts 12-digit UTRs and rejects short or invalid strings', () => {
  const ok = validateUtrNumber('  4352 9081-7263  ');
  assert.equal(ok.ok, true);
  if (ok.ok) assert.equal(ok.utr, '435290817263');

  assert.equal(validateUtrNumber('').ok, false);
  assert.equal(validateUtrNumber('12345').ok, false);
  assert.equal(validateUtrNumber('43529081<script>').ok, false);
});

test('signed deposit session tokens verify across lambdas and reject tampering', () => {
  const secret = 'test-deposit-secret';
  const win = createDepositWindow(1_700_000_000_000);
  const token = createSignedDepositSessionToken(
    {
      nonce: 'abc12345',
      userId: 10007,
      amount: 300,
      createdAtMs: win.createdAtMs,
      expiresAtMs: win.expiresAtMs,
    },
    secret
  );
  assert.ok(token.startsWith('QRS.'));
  const verified = verifySignedDepositSessionToken(token, secret);
  assert.ok(verified);
  assert.equal(verified?.userId, 10007);
  assert.equal(verified?.amount, 300);
  assert.equal(verified?.expiresAtMs, win.expiresAtMs);

  const tampered = token.slice(0, -1) + (token.endsWith('a') ? 'b' : 'a');
  assert.equal(verifySignedDepositSessionToken(tampered, secret), null);
  assert.equal(verifySignedDepositSessionToken(token, 'wrong-secret'), null);
  assert.equal(verifySignedDepositSessionToken('QRS-LEGACY-1234', secret), null);
});

test('5-minute deposit timer calculations handle active and expired windows accurately', () => {
  const start = 1_700_000_000_000;
  const win = createDepositWindow(start);
  assert.equal(win.expiresAtMs - win.createdAtMs, DEPOSIT_SESSION_TTL_MS);
  assert.equal(getRemainingSeconds(win.expiresAtMs, start), 300);
  assert.equal(formatCountdownMMSS(300), '05:00');
  assert.equal(formatCountdownMMSS(65), '01:05');
  assert.equal(isDepositSessionExpired(win.expiresAtMs, start + 299_000), false);
  assert.equal(isDepositSessionExpired(win.expiresAtMs, start + 300_000), true);
  assert.equal(getRemainingSeconds(win.expiresAtMs, start + 305_000), 0);
});

test('validateQrImageDataUrl verifies PNG magic bytes and rejects SVG or spoofed payloads', () => {
  // Minimal valid PNG header + padding bytes
  const validPngBuf = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    Buffer.alloc(40, 0x01),
  ]);
  const res = validateQrImageDataUrl(`data:image/png;base64,${validPngBuf.toString('base64')}`);
  assert.equal(res.ok, true);
  if (res.ok) assert.equal(res.mime, 'image/png');

  // Reject SVG XSS vector
  const svgRes = validateQrImageDataUrl('data:image/svg+xml;base64,PHN2Zz48c2NyaXB0Pjwvc2NyaXB0Pjwvc3ZnPg==');
  assert.equal(svgRes.ok, false);

  // Reject disguised text claiming to be PNG
  const fakePng = Buffer.from('<html><script>alert(1)</script></html>paddingpadding');
  const spoofRes = validateQrImageDataUrl(`data:image/png;base64,${fakePng.toString('base64')}`);
  assert.equal(spoofRes.ok, false);
});

test('validateSupportTicketInput validates required fields and normalizes category', () => {
  const valid = validateSupportTicketInput({
    category: 'deposit',
    subject: 'QR Deposit Pending',
    message: 'Paid Rs 500 via QR scan, UTR 435290817263.',
    mobile: '+91 98765-43210',
    referenceId: '435290817263',
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.value.category, 'deposit');
    assert.equal(valid.value.mobile, '919876543210');
  }

  assert.equal(
    validateSupportTicketInput({ category: 'deposit', subject: 'Hi', message: 'Long enough message', mobile: '9876543210' }).ok,
    false
  );
  assert.equal(
    validateSupportTicketInput({ category: 'deposit', subject: 'Valid subject', message: 'Hi', mobile: '9876543210' }).ok,
    false
  );
  assert.equal(
    validateSupportTicketInput({ category: 'deposit', subject: 'Valid subject', message: 'Valid message body', mobile: '123' }).ok,
    false
  );
});

test('buildDefaultDepositQrSvg renders clean SVG markup', () => {
  const svg = buildDefaultDepositQrSvg('All Win QR');
  assert.ok(svg.includes('<svg'));
  assert.ok(svg.includes('All Win QR'));
});

test('isAllowedThirdPartyGame permits only Aviator and ARLottery and blocks other games', () => {
  assert.equal(isAllowedThirdPartyGame('800', 'TB_Chess'), true);
  assert.equal(isAllowedThirdPartyGame('aviator', 'SPRIBE'), true);
  assert.equal(isAllowedThirdPartyGame('wingo', 'ARLottery'), true);

  assert.equal(isAllowedThirdPartyGame('810', 'TB_Chess'), false);
  assert.equal(isAllowedThirdPartyGame('100', 'TB_Chess'), false);
  assert.equal(isAllowedThirdPartyGame('19', 'CQ9'), false);
  assert.equal(isAllowedThirdPartyGame('510', 'V8Card'), false);
  assert.equal(isAllowedThirdPartyGame('LightningBac0001', 'EVO_Video'), false);
  assert.equal(isAllowedThirdPartyGame('', 'JILI'), false);
});

test('validateLiveChatImageDataUrl accepts JPEG/PNG screenshots and rejects non-images', () => {
  const validJpegBuf = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(48, 0x02)]);
  const okRes = validateLiveChatImageDataUrl(`data:image/jpeg;base64,${validJpegBuf.toString('base64')}`);
  assert.equal(okRes.ok, true);
  if (okRes.ok) assert.equal(okRes.mime, 'image/jpeg');

  const badRes = validateLiveChatImageDataUrl('data:text/html;base64,PGgxPmhpPC9oMT4=');
  assert.equal(badRes.ok, false);

  assert.equal(LIVE_CHAT_INVITE_TTL_MS, 5 * 60 * 1000);
});

test('AllWinChatLinks converts URLs in chat to safe Click Link buttons without exposing raw links', () => {
  const require = createRequire(import.meta.url);
  const { formatChatMessageHtml, normalizeChatUrl } = require('../../public/chat-links.js');

  assert.equal(normalizeChatUrl('https://t.me/allwin_official'), 'https://t.me/allwin_official');
  assert.equal(normalizeChatUrl('www.example.com/help'), 'https://www.example.com/help');
  assert.equal(normalizeChatUrl('javascript:alert(1)'), null);
  assert.equal(normalizeChatUrl('data:text/html,hi'), null);

  const single = formatChatMessageHtml('Please check https://t.me/allwin_official');
  assert.ok(single.includes('href="https://t.me/allwin_official"'));
  assert.ok(single.includes('target="_blank" rel="noopener noreferrer"'));
  assert.ok(single.includes('>Click Link<'));
  assert.equal(single.replace(/<[^>]+>/g, '').includes('t.me/allwin_official'), false);

  const inlinePunct = formatChatMessageHtml('Visit www.example.com/pay?a=1&b=2. Thanks', 'on-dark');
  assert.ok(inlinePunct.includes('href="https://www.example.com/pay?a=1&amp;b=2"'));
  assert.ok(inlinePunct.includes('chat-click-link--dark'));
  assert.ok(inlinePunct.endsWith('. Thanks'));

  const multi = formatChatMessageHtml('One https://one.example and two https://two.example');
  assert.ok(multi.includes('>Click Link 1<'));
  assert.ok(multi.includes('>Click Link 2<'));

  const xss = formatChatMessageHtml('Ignore javascript:alert(1) <script>bad</script>');
  assert.equal(xss.includes('<a '), false);
  assert.equal(xss.includes('<script>'), false);
});

