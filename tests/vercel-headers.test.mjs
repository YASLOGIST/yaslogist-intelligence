import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const headers = new Map(config.headers?.find(x => x.source === '/(.*)')?.headers?.map(h => [h.key.toLowerCase(), h.value]));

test('Vercel Intelligence dashboard protects public transport and framing', () => {
  assert.equal(headers.get('strict-transport-security'), 'max-age=31536000');
  assert.equal(headers.get('x-content-type-options'), 'nosniff');
  assert.equal(headers.get('x-frame-options'), 'SAMEORIGIN');
  assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
});

test('security baseline does not break public-source maps or GitHub Pages fallback', () => {
  for (const key of ['content-security-policy', 'cross-origin-opener-policy', 'permissions-policy']) {
    assert.equal(headers.has(key), false);
  }
  assert.equal(config.redirects, undefined);
  assert.equal(config.rewrites, undefined);
  assert.equal(config.builds, undefined);
});
