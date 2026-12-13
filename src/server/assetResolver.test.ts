import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'path';
import { AssetResolver, buildFallbackIconSvg, stripAssetHash } from './assetResolver';

test('stripAssetHash removes trailing Vite hex hash while preserving asset stem', () => {
  assert.equal(stripAssetHash('bank-95c38e81.png'), 'bank');
  assert.equal(stripAssetHash('1-953c5909.png'), '1');
  assert.equal(stripAssetHash('invitationBonus-aa7acbd3.png'), 'invitationbonus');
  assert.equal(stripAssetHash('logo-57dd9283.png'), 'logo');
  assert.equal(stripAssetHash('plain.svg'), 'plain');
});

test('AssetResolver resolves missing hashed PNGs to existing workspace assets', () => {
  const resolver = new AssetResolver(process.cwd());

  const bank = resolver.resolveMissingAsset('/assets/png/bank-95c38e81.png');
  assert.equal(bank?.kind, 'file');
  assert.ok(bank?.filePath?.endsWith(path.join('assets', 'png', 'bank-0d9eee86.png')));

  const logo = resolver.resolveMissingAsset('/assets/png/logo-57dd9283.png');
  assert.equal(logo?.kind, 'file');
  assert.ok(logo?.filePath?.endsWith('allwin_logo.png'));

  const avatar1 = resolver.resolveMissingAsset('/assets/png/1-953c5909.png');
  assert.equal(avatar1?.kind, 'file');

  const inv = resolver.resolveMissingAsset('/assets/png/invitationBonus-aa7acbd3.png');
  assert.equal(inv?.kind, 'file');
});

test('AssetResolver returns clean SVG fallback for missing SVG icons', () => {
  const resolver = new AssetResolver(process.cwd());
  const speaker = resolver.resolveMissingAsset('/assets/svg/noticeBarSpeaker-736fc234.svg');
  assert.equal(speaker?.kind, 'svg');
  assert.ok(speaker?.svg?.startsWith('<svg'));

  const fallback = buildFallbackIconSvg('backButton');
  assert.ok(fallback.includes('<svg'));
});
