import { GAMES } from './games.js';
import { STRINGS } from './strings.js';

const lang = 'en';
const t = (key, values = {}) => (STRINGS[lang][key] ?? STRINGS.en[key]).replace(/\{(\w+)\}/g, (_, k) => values[k]);
const $ = id => document.getElementById(id);
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}
function svg(box, shapes) {
  const holder = el('span', { innerHTML: `<svg viewBox="${box}" aria-hidden="true">${shapes}</svg>` });
  return holder.firstChild;
}

// ---- Theme -----------------------------------------------------------------
const SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>';
const MOON = '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.500z"/>';
const PERSON = '<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>';
const root = document.documentElement;
function paintTheme() {
  const light = root.dataset.theme === 'light';
  $('theme').replaceChildren(svg('0 0 24 24', light ? MOON : SUN));
  $('theme').title = $('theme').ariaLabel = t(light ? 'toDark' : 'toLight');
  document.querySelector('meta[name=theme-color]').content = light ? '#e9edf3' : '#36393f';
}
$('theme').onclick = () => {
  if (root.dataset.theme === 'light') delete root.dataset.theme; else root.dataset.theme = 'light';
  try { localStorage.setItem('nvertd-games:theme', root.dataset.theme ?? 'dark'); } catch {}
  paintTheme();
};

// ---- Games -----------------------------------------------------------------
function card(game, i) {
  const live = game.status === 'live';
  const [min, max] = game.players;
  const count = min === max ? `${min}` : `${min}\u2013${max}`;
  const players = el('span', { className: 'players', title: t('players', { n: count }) }, svg('0 0 24 24', PERSON), el('span', { ariaHidden: 'true' }, count), el('span', { className: 'sr' }, t('players', { n: count })));
  const art = el('span', { className: 'art' }, game.art ? svg('0 0 100 100', game.art) : el('span', { className: 'letter', ariaHidden: 'true' }, game.name[0]));
  const body = el('span', { className: 'body' },
    el('span', { className: 'head' }, el('h2', {}, game.name), players),
    el('span', { className: 'about' }, game.about[lang] ?? game.about.en),
    !live && el('span', { className: 'status' }, t(game.status)));
  const box = live ? el('a', { className: 'card live', href: game.url }, art, body) : el('div', { className: 'card' }, art, body);
  box.style.setProperty('--i', i);
  return el('li', {}, box);
}

function credit() {
  const parts = { maker: el('strong', {}, 'Nvertd'), claude: el('a', { href: 'https://claude.ai', target: '_blank', rel: 'noopener' }, 'Claude') };
  return STRINGS[lang].credit.split(/\{(\w+)\}/).map((s, i) => i % 2 ? parts[s] : s);
}

root.lang = lang;
document.title = $('title').textContent = t('title');
$('tagline').textContent = t('tagline');
$('credit').replaceChildren(...credit());
$('build').textContent = t('build', { tag: document.querySelector('meta[name=build]').content });
const order = ['live', 'building', 'planned'];
$('games').replaceChildren(...[...GAMES].sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status)).map(card));
paintTheme();
