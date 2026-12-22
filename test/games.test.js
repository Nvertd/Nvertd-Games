import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GAMES } from '../docs/games.js';
import { LANGUAGES, STRINGS } from '../docs/strings.js';
import { stamped } from '../stamp.js';

test('every game entry is complete', () => {
  assert.equal(new Set(GAMES.map(g => g.id)).size, GAMES.length, 'ids are unique');
  for (const g of GAMES) {
    assert.match(g.id, /^[a-z0-9-]+$/);
    assert.ok(g.name, g.id);
    assert.ok(['live', 'building', 'planned'].includes(g.status), `${g.id}: status`);
    assert.ok(g.players.length === 2 && g.players[0] <= g.players[1], `${g.id}: players`);
    for (const lang of Object.keys(LANGUAGES)) assert.ok(g.about[lang] && g.about[lang].length < 60, `${g.id}: about in ${lang}`);
    if (g.info) for (const lang of Object.keys(LANGUAGES)) assert.ok(g.info[lang], `${g.id}: info in ${lang}`);
    if (g.status === 'live') assert.match(g.url ?? '', /^https:\/\//, `${g.id}: url`);
  }
});

test('npm run stamp was run after the last change', () => {
  assert.equal(readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8'), stamped());
});

test('every language has all the page text', () => {
  for (const lang of Object.keys(LANGUAGES)) assert.deepEqual(Object.keys(STRINGS[lang]), Object.keys(STRINGS.en), lang);
});
