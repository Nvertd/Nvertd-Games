import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GAMES } from '../docs/games.js';
import { CHANGES } from '../docs/changes.js';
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

test('change log: newest first, and it matches the games on the page', () => {
  const dates = CHANGES.map(c => c.date);
  assert.deepEqual(dates, [...new Set(dates)].sort().reverse());
  const latest = {};
  for (const x of CHANGES.flatMap(c => c.items)) {
    assert.match(x.build, /^[0-9a-f]{7}$/, 'run `npm run stamp`');
    assert.ok(['created', 'added', 'building', 'released', 'removed'].includes(x.event), x.event);
    for (const name of x.games ?? []) latest[name] ??= x.event;
  }
  const event = { live: 'released', building: 'building', planned: 'added' };
  for (const g of GAMES) assert.equal(latest[g.name], event[g.status], `docs/changes.js needs an entry: ${g.name} is ${g.status}`);
  for (const [name, last] of Object.entries(latest)) if (!GAMES.some(g => g.name === name)) assert.equal(last, 'removed', `docs/changes.js needs an entry: ${name} is gone`);
});
