import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GAMES } from '../docs/games.js';
import { stamped } from '../stamp.js';

test('every game entry is complete', () => {
  assert.equal(new Set(GAMES.map(g => g.id)).size, GAMES.length, 'ids are unique');
  for (const g of GAMES) {
    assert.match(g.id, /^[a-z0-9-]+$/);
    assert.ok(g.name, g.id);
    assert.ok(['live', 'building', 'planned'].includes(g.status), `${g.id}: status`);
    assert.ok(g.players.length === 2 && g.players[0] <= g.players[1], `${g.id}: players`);
    assert.ok(g.about.en && g.about.en.length < 60, `${g.id}: about`);
    if (g.status === 'live') assert.match(g.url ?? '', /^https:\/\//, `${g.id}: url`);
  }
});

test('npm run stamp was run after the last change', () => {
  assert.equal(readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8'), stamped());
});
