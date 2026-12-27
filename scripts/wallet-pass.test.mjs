import assert from 'node:assert/strict';
import test from 'node:test';
import jsQR from 'jsqr';
import { PASS_TEMPLATES, payloadBytes, decodePayload, makeDraft, MAX_QR_BYTES } from '../src/lib/wallet-pass.ts';
import { makeQrPixels } from '../src/lib/wallet-qr.ts';

test('24 unique templates, valid colors, six pattern families', () => {
  assert.equal(PASS_TEMPLATES.length, 24);
  assert.equal(new Set(PASS_TEMPLATES.map(t => t.id)).size, 24);
  assert.equal(new Set(PASS_TEMPLATES.map(t => t.pattern)).size, 6);
  for (const template of PASS_TEMPLATES) {
    assert.match(template.base, /^#[0-9a-f]{6}$/);
    assert.match(template.accent, /^#[0-9a-f]{6}$/);
  }
});

test('regenerated QR round-trips exact bytes (synthetic only)', () => {
  for (const payload of [
    'https://anh4gs.xyz',
    '000201' + 'A'.repeat(164), // synthetic 170 bytes, not a valid payment request
    '  Xin chào 🌈\n2026  ',
    'a'.repeat(1200),
  ]) {
    const { pixels, width } = makeQrPixels(payload);
    const qr = jsQR(pixels, width, width, { inversionAttempts: 'dontInvert' });
    assert.ok(qr);
    assert.deepEqual(Uint8Array.from(qr.binaryData), payloadBytes(payload));
    assert.equal(decodePayload(Uint8Array.from(qr.binaryData)), payload);
    assert.deepEqual(Array.from(pixels.slice(0,4)), [255,255,255,255]);
  }
});

test('invalid or changing encodings fail closed', () => {
  assert.throws(() => payloadBytes(''));
  assert.throws(() => payloadBytes('x'.repeat(MAX_QR_BYTES + 1)));
  assert.throws(() => payloadBytes('a\r\nb'));
  assert.throws(() => payloadBytes('\ud800'));
  assert.throws(() => decodePayload(Uint8Array.of(0xff)));
});

test('design customization never changes barcode data or supplies signing IDs', () => {
  const draft = makeDraft({...PASS_TEMPLATES[0], base:'#101010'}, { title:'Custom', label:'A', value:'B', note:'' }, '  test  ');
  assert.equal(draft.barcode.message, '  test  ');
  assert.equal(draft.barcode.messageEncoding, 'utf-8');
  assert.equal(draft.appearance.base, '#101010');
  assert.ok(!('passTypeIdentifier' in draft));
});
