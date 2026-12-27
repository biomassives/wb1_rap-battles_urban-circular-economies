import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CLOSED, closedPage, closedStatus } from '../src/lib/closed-pages.js';

test('money and NFT pages are closed, unknown addresses are not found, the rest is open', () => {
  for (const p of CLOSED) {
    assert.equal(closedStatus(p), 410);
    assert.ok(existsSync(new URL(`../src/pages${p}.astro`, import.meta.url)), p);
  }
  assert.equal(closedStatus('/invest/'), 410);
  assert.equal(closedStatus('/[id]'), 404);
  for (const p of ['/', '/about', '/beat-pad', '/rap-battle', '/api/signup']) assert.equal(closedStatus(p), 0);
  assert.match(closedPage(410), /does not sell NFTs/);
});
