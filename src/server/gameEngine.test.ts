import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeIssueWindow,
  generateWinGoResult,
  generatePastWinGoResults,
  getOverrideKey,
  calculateWinGoPayout,
  numberToColour,
  createMockJwt,
  verifyMockJwt,
  decodeMockJwt,
  md5Hash,
} from './gameEngine';

test('computeIssueWindow produces aligned issue windows for 30s and 1m games', () => {
  const now = new Date(2026, 11, 12, 10, 5, 42); // 10:05:42
  const win1m = computeIssueWindow(1, now);
  assert.equal(win1m.intervalM, 1);
  assert.equal(win1m.startTime, '2026-12-12 10:05:00');
  assert.equal(win1m.endTime, '2026-12-12 10:06:00');
  assert.match(win1m.issueNumber, /^2026121210001\d{4}$/);

  const win30s = computeIssueWindow(4, now);
  assert.equal(win30s.intervalM, 0.5);
  assert.equal(win30s.startTime, '2026-12-12 10:05:30');
  assert.equal(win30s.endTime, '2026-12-12 10:06:00');
});

test('generateWinGoResult is deterministic and supports admin manual overrides', () => {
  const issue = '20261212100010606';
  const r1 = generateWinGoResult(1, issue);
  const r2 = generateWinGoResult(1, issue);
  assert.deepEqual(r1, r2);
  assert.equal(numberToColour(0), 'red,violet');
  assert.equal(numberToColour(5), 'green,violet');
  assert.equal(numberToColour(2), 'red');
  assert.equal(numberToColour(7), 'green');

  const overrides = new Map<string, number>([[getOverrideKey(1, issue), 5]]);
  const forced = generateWinGoResult(1, issue, overrides);
  assert.equal(forced.number, '5');
  assert.equal(forced.colour, 'green,violet');
});

test('generatePastWinGoResults returns requested count with distinct sequential issues', () => {
  const now = new Date(2026, 11, 12, 10, 15, 10);
  const past = generatePastWinGoResults(1, 10, now);
  assert.equal(past.length, 10);
  assert.notEqual(past[0].issueNumber, past[1].issueNumber);
});

test('calculateWinGoPayout computes exact WinGo payouts for colours, numbers, and big/small', () => {
  assert.deepEqual(calculateWinGoPayout('11', 7, 98), { won: true, payout: 196 }); // green win 2x
  assert.deepEqual(calculateWinGoPayout('11', 5, 98), { won: true, payout: 147 }); // green on 5 -> 1.5x
  assert.deepEqual(calculateWinGoPayout('10', 0, 98), { won: true, payout: 147 }); // red on 0 -> 1.5x
  assert.deepEqual(calculateWinGoPayout('12', 0, 98), { won: true, payout: 441 }); // violet 4.5x
  assert.deepEqual(calculateWinGoPayout('7', 7, 98), { won: true, payout: 882 }); // exact number 9x
  assert.deepEqual(calculateWinGoPayout('13', 8, 98), { won: true, payout: 196 }); // big 2x
  assert.deepEqual(calculateWinGoPayout('14', 8, 98), { won: false, payout: 0 }); // small loss
});

test('JWT signing/verification and MD5 admin hash work as expected', () => {
  const token = createMockJwt({ id: 38, username: '8591673723', role: 'admin', exp: Math.floor(Date.now() / 1000) + 3600 });
  const decoded = decodeMockJwt(token);
  assert.equal(decoded?.id, 38);
  const verified = verifyMockJwt(token);
  assert.equal(verified?.username, '8591673723');
  assert.equal(verifyMockJwt(`${token}tampered`), null);
  assert.equal(md5Hash('123456'), 'e10adc3949ba59abbe56e057f20f883e');
});
