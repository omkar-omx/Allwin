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
  isLiveChatTypingActive,
  LIVE_CHAT_INVITE_TTL_MS,
  markMessagesSeen,
  sanitizeMessagesForCustomer,
  type ChatSeenFields,
  validateLiveChatImageDataUrl,
  validateQrImageDataUrl,
  validateSupportTicketInput,
  validateUtrNumber,
  verifySignedDepositSessionToken,
} from './depositSupport';
import {
  allocateSpecialLinkId,
  findSpecialPaymentLinkById,
  parseRecordTimestampMs,
  saveSpecialPaymentLinkRecord,
  sortByNewestTimestamp,
  sortLiveChatSessionsQueue,
  sortSupportTicketsQueue,
  sortTransactionsQueue,
  specialPaymentLinks,
} from './store';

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

test('queue sorters prioritize pending/incomplete records first and newest timestamps first', () => {
  assert.ok(parseRecordTimestampMs('2026-12-19 15:00:00') > parseRecordTimestampMs('2026-12-18 23:59:59'));

  const sortedTx = sortTransactionsQueue([
    { id: 'T-OLD-OK', status: 'approved', createdAt: '2026-12-18 10:00:00' },
    { id: 'T-PEND-1', status: 'pending', createdAt: '2026-12-17 09:00:00' },
    { id: 'T-NEW-REJ', status: 'rejected', createdAt: '2026-12-19 12:00:00' },
    { id: 'T-PEND-2', status: 'pending', createdAt: '2026-12-19 18:00:00' },
    { id: 'T-NEW-OK', status: 'approved', createdAt: '2026-12-19 14:00:00' },
  ]);
  assert.deepEqual(
    sortedTx.map((t) => t.id),
    ['T-PEND-2', 'T-PEND-1', 'T-NEW-OK', 'T-OLD-OK', 'T-NEW-REJ']
  );

  const sortedTickets = sortSupportTicketsQueue(
    [
      { id: 'TK-RES', status: 'resolved', unreadByAdmin: false, updatedAt: '2026-12-19 20:00:00' },
      { id: 'TK-OPEN-READ', status: 'open', unreadByAdmin: false, updatedAt: '2026-12-19 21:00:00' },
      { id: 'TK-OPEN-UNREAD', status: 'open', unreadByAdmin: true, updatedAt: '2026-12-18 10:00:00' },
      { id: 'TK-PROG', status: 'in_progress', unreadByAdmin: true, updatedAt: '2026-12-19 22:00:00' },
    ],
    true
  );
  assert.deepEqual(
    sortedTickets.map((t) => t.id),
    ['TK-OPEN-UNREAD', 'TK-OPEN-READ', 'TK-PROG', 'TK-RES']
  );

  const sortedChats = sortLiveChatSessionsQueue(
    [
      { id: 'LC-CLOSED', status: 'closed', unreadByAdmin: false, updatedAt: '2026-12-19 22:00:00' },
      { id: 'LC-ACTIVE', status: 'active', unreadByAdmin: true, updatedAt: '2026-12-19 19:00:00' },
      { id: 'LC-WAIT', status: 'pending_admin', unreadByAdmin: true, updatedAt: '2026-12-19 15:00:00' },
    ],
    true
  );
  assert.deepEqual(
    sortedChats.map((s) => s.id),
    ['LC-WAIT', 'LC-ACTIVE', 'LC-CLOSED']
  );

  const newest = sortByNewestTimestamp([
    { id: 'B1', addTime: '2026-12-18 11:00:00' },
    { id: 'B2', addTime: '2026-12-19 16:00:00' },
    { id: 'B3', addTime: '2026-12-19 08:00:00' },
  ]);
  assert.deepEqual(
    newest.map((b) => b.id),
    ['B2', 'B3', 'B1']
  );
});

test('special payment link records allocate IDs, persist custom QR metadata, and resolve case-insensitively', async () => {
  const id = allocateSpecialLinkId();
  assert.ok(id.startsWith('PAY-'));

  await saveSpecialPaymentLinkRecord({
    id,
    amount: 999,
    reasonType: 'membership',
    reasonTitle: 'Purchase Membership',
    reasonText: 'VIP Gold Membership activation fee',
    walletCredit: false,
    qrMode: 'custom',
    qrLabel: 'Membership QR',
    qrNote: 'Pay exact ₹999',
    qrMime: 'image/png',
    qrBase64: 'AAAA',
    upiId: 'vip@upi',
    targetUserId: 10002,
    active: true,
    createdAt: '2026-12-20 21:45:00',
    updatedAt: '2026-12-20 21:45:00',
  });

  const found = await findSpecialPaymentLinkById(id.toLowerCase());
  assert.ok(found);
  assert.equal(found.amount, 999);
  assert.equal(found.reasonTitle, 'Purchase Membership');
  assert.equal(found.walletCredit, false);
  assert.equal(found.qrMode, 'custom');

  // Clean up test entry from in-memory array
  const idx = specialPaymentLinks.findIndex((x) => x.id === id);
  if (idx >= 0) specialPaymentLinks.splice(idx, 1);
});

test('markMessagesSeen marks opposite-party messages and sanitizeMessagesForCustomer hides support seen when disabled', () => {
  const msgs: ChatSeenFields[] = [
    { id: 'M1', sender: 'user', senderName: 'U', text: 'hi', createdAt: '2026-12-21 10:00:00', seenByAdmin: false, seenByUser: true } as ChatSeenFields & Record<string, unknown>,
    { id: 'M2', sender: 'admin', senderName: 'Exec', text: 'hello', createdAt: '2026-12-21 10:01:00', seenByAdmin: true, seenByUser: false } as ChatSeenFields & Record<string, unknown>,
  ];

  assert.equal(markMessagesSeen(msgs, 'admin', '2026-12-21 10:02:00'), true);
  assert.equal(msgs[0].seenByAdmin, true);
  assert.equal(msgs[0].seenByAdminAt, '2026-12-21 10:02:00');
  assert.equal(msgs[1].seenByUser, false);
  // Idempotent second call
  assert.equal(markMessagesSeen(msgs, 'admin', '2026-12-21 10:02:05'), false);

  assert.equal(markMessagesSeen(msgs, 'user', '2026-12-21 10:03:00'), true);
  assert.equal(msgs[1].seenByUser, true);
  assert.equal(msgs[1].seenByUserAt, '2026-12-21 10:03:00');

  const visible = sanitizeMessagesForCustomer(msgs, true);
  assert.equal(visible[0].seenByAdmin, true);

  const hidden = sanitizeMessagesForCustomer(msgs, false);
  assert.equal(hidden[0].seenByAdmin, false);
  assert.equal(hidden[0].seenByAdminAt, undefined);
  // Underlying stored array remains untouched
  assert.equal(msgs[0].seenByAdmin, true);
});

test('isLiveChatTypingActive honors 4.5s TTL accurately', () => {
  const now = 1_700_000_000_000;
  assert.equal(isLiveChatTypingActive(0, now), false);
  assert.equal(isLiveChatTypingActive(now - 2000, now), true);
  assert.equal(isLiveChatTypingActive(now - 4500, now), true);
  assert.equal(isLiveChatTypingActive(now - 4501, now), false);
});

