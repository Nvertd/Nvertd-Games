// The change log, newest first. It only covers the site being created and games being
// added, shown as being built, released or removed. The wording for each language is in
// strings.js, so an entry is just what happened and to which games:
//
//   { build: '64ed716', event: 'released', games: ['Game Name'] }
//
//   build    write 'new': `npm run stamp` fills in the build
//   event    'created' (the site), 'added' (as planned), 'building', 'released' or 'removed'
//   games    names as written in games.js. If a game is renamed, change them here too.
export const CHANGES = [
  {
    date: '2026-12-23',
    items: [
      { build: 'fe27398', event: 'released', games: ['Overboard'] },
      { build: '0c28d0a', event: 'building', games: ['Overboard'] },
    ],
  },
  {
    date: '2026-12-22',
    items: [
      { build: '0fee260', event: 'released', games: ['Ice Breaker'] },
      { build: '4609ca0', event: 'released', games: ['Conglomerate'] },
      { build: '64df62f', event: 'released', games: ['Merlin’s Secret'] },
      { build: 'd7e580c', event: 'released', games: ['Crater Co'] },
      { build: '65d73ac', event: 'building', games: ['Crater Co'] },
      { build: '65d73ac', event: 'released', games: ['Trip-O', 'Super Tic Tac Toe', 'Tic Tac Cube'] },
      { build: '65d73ac', event: 'created' },
    ],
  },
];
