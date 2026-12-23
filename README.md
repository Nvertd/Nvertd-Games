# Nvertd Games

*Made by Nvertd with Claude*

One page for all the games: https://nvertd.github.io/Nvertd-Games/

## Add or update a game

1. Edit its entry in `docs/games.js`. The fields are explained at the top of that file.
   When a game goes live, change `status` to `'live'` and check its `url`.
2. If a game is added, shown as being built, released or removed, add an entry to
   `docs/changes.js`, the page's change log, with `build: 'new'`. Nothing else goes there.
3. Run `npm run stamp`, so browsers load the new files straight away. It also fills in
   the build of the new entry.
4. Run `npm test`, then push to `main`.

GitHub Pages serves `docs/` from `main`. Page text is in `docs/strings.js`.
The Red Hat Display font is in `docs/vendor`.
