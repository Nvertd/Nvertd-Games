import { GAMES } from './games.js';
import { CHANGES } from './changes.js';
import { STRINGS, LANGUAGES, language, setLanguage, t } from './strings.js';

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
const ROBOT = '<path d="M12 8V4.500M9.500 13v1M14.500 13v1M2.500 12v3M21.500 12v3"/><rect x="5.500" y="8" width="13" height="11" rx="2.500"/>';
const EYE = '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>';
const GLOBE = '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5.5 5.5 5.5 12.5 0 18M12 3c-5.5 5.5-5.5 12.5 0 18"/>';
const INFO = '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.500v.01"/>';
const HISTORY = '<path d="M3.500 12a8.500 8.500 0 1 0 2.800-6.300L3.500 8.200M3.500 3.500v4.700h4.700M12 7.500V12l3 2"/>';
const root = document.documentElement;
function paintTheme() {
  const light = root.dataset.theme === 'light';
  $('theme').replaceChildren(svg('0 0 24 24', light ? MOON : SUN));
  $('theme').dataset.tip = $('theme').ariaLabel = t(light ? 'toDark' : 'toLight');
  document.querySelector('meta[name=theme-color]').content = light ? '#e9edf3' : '#36393f';
}
$('theme').onclick = () => {
  if (root.dataset.theme === 'light') delete root.dataset.theme; else root.dataset.theme = 'light';
  try { localStorage.setItem('nvertd-games:theme', root.dataset.theme ?? 'dark'); } catch {}
  paintTheme();
};

// ---- Language --------------------------------------------------------------
function closeMenu() {
  $('menu').hidden = true;
  $('language').ariaExpanded = 'false';
}
$('language').append(svg('0 0 24 24', GLOBE));
$('language').onclick = () => {
  $('menu').hidden = !$('menu').hidden;
  $('language').ariaExpanded = String(!$('menu').hidden);
};
addEventListener('pointerdown', e => { if (!$('language').parentNode.contains(e.target)) closeMenu(); });
addEventListener('keydown', e => {
  if (e.key !== 'Escape' || $('menu').hidden) return;
  closeMenu();
  $('language').focus();
});
function paintMenu() {
  $('language').dataset.tip = $('language').ariaLabel = t('language');
  $('menu').replaceChildren(...Object.entries(LANGUAGES).map(([tag, name]) => el('button', {
    type: 'button', lang: tag, ariaPressed: String(tag === language()),
    onclick: () => { setLanguage(tag); closeMenu(); $('language').focus(); $('games').classList.add('still'); paint(); },
  }, name)));
}

// ---- Games -----------------------------------------------------------------
function card(game, i) {
  const live = game.status === 'live';
  const [min, max] = game.players;
  const count = min === max ? `${min}` : `${min}\u2013${max}`;
  // An icon with its meaning for screen readers.
  const fact = (path, label, text) => el('span', { className: 'fact' }, svg('0 0 24 24', path), text && el('span', { ariaHidden: 'true' }, text), el('span', { className: 'sr' }, label));
  const about = text => text[language()] ?? text.en;
  const art = el('span', { className: 'art' }, game.art ? svg('0 0 100 100', game.art) : el('span', { className: 'letter', ariaHidden: 'true' }, game.name[0]));
  const body = el('div', { className: 'body' },
    // The link covers the whole card, so the corner buttons can sit on top of it.
    el('div', { className: 'head' }, el('h2', {}, live ? el('a', { href: game.url }, game.name) : game.name), fact(PERSON, t('players', { n: count }), count)),
    el('p', { className: 'about' }, about(game.about)),
    !live && el('span', { className: 'status' }, t(game.status)));
  const box = el('div', { className: live ? 'card live' : 'card' }, art, body);
  const corner = el('div', { className: 'facts' });
  const item = el('li', {}, box, corner);
  // Top right of the card, from right to left.
  if (game.info) addPopup(item, corner, `info-${game.id}`, INFO, t('about', { name: game.name }), about(game.info));
  if (game.bots) addPopup(item, corner, `bots-${game.id}`, ROBOT, t('bots'), t('bots'));
  if (game.spectate) addPopup(item, corner, `spectate-${game.id}`, EYE, t('spectate'), t('spectate'));
  item.style.setProperty('--i', i);
  return item;
}

// Hovering shows the text while the pointer is there; a click or tap keeps it open.
let closePopup = null;
function addPopup(item, corner, id, path, label, text) {
  const bubble = el('p', { id, className: 'bubble', hidden: true }, text);
  const button = el('button', { type: 'button', className: 'iconbtn fact-button', ariaLabel: label, ariaExpanded: 'false' }, svg('0 0 24 24', path));
  button.setAttribute('aria-controls', id);
  let kept = false;
  const close = () => {
    kept = false;
    bubble.hidden = true;
    button.ariaExpanded = 'false';
    item.classList.remove('open');
    if (closePopup === close) closePopup = null;
  };
  const open = () => {
    if (closePopup !== close) closePopup?.();
    closePopup = close;
    bubble.hidden = false;
    button.ariaExpanded = 'true';
    item.classList.add('open');
    bubble.classList.remove('above');
    // Open upwards when there is no room left below.
    if (bubble.getBoundingClientRect().bottom > innerHeight - 8 && button.getBoundingClientRect().top > bubble.offsetHeight + 16) bubble.classList.add('above');
  };
  button.onpointerenter = e => { if (e.pointerType === 'mouse') open(); };
  button.onpointerleave = e => { if (e.pointerType === 'mouse' && !kept) close(); };
  button.onclick = () => { if (kept) close(); else { open(); kept = true; } };
  bubble.style.setProperty('--at', corner.children.length); // line the text up with its icon
  corner.prepend(button);
  item.append(bubble);
}
// The tap that closes the text does not also open the game underneath.
let closing = false;
addEventListener('pointerdown', e => {
  closing = Boolean(closePopup) && !e.target.closest?.('.fact-button, .bubble');
  if (closing) closePopup();
});
addEventListener('click', e => { if (closing && e.target.closest?.('.head a')) e.preventDefault(); closing = false; }, true);
addEventListener('keydown', e => { if (e.key === 'Escape') closePopup?.(); });

// ---- Change log ------------------------------------------------------------
$('log').append(svg('0 0 24 24', HISTORY));
$('log').onclick = () => {
  const day = new Intl.DateTimeFormat(language(), { year: 'numeric', month: language() === 'en' ? 'short' : 'numeric', day: 'numeric', timeZone: 'UTC' });
  const names = new Intl.ListFormat(language());
  let shown;
  // The date is written once, beside the first change of its day, and a build on its first entry.
  const rows = CHANGES.flatMap(c => c.items.map((x, i) => {
    const same = shown === (shown = x.build);
    const when = el('div', { className: 'when' }, !i && el('time', { dateTime: c.date }, day.format(new Date(c.date))), !same && el('small', {}, x.build));
    return el('li', {}, when, el('span', {}, t(x.event === 'building' ? 'inProgress' : x.event, { games: names.format(x.games ?? []) })));
  }));
  const close = el('button', { type: 'button', className: 'btn', onclick: () => d.close() }, t('close'));
  const d = el('dialog', { tabIndex: -1, ariaLabel: t('changeLog'), onclose: () => { d.remove(); $('log').focus(); }, onclick: e => { if (e.target === d) d.close(); } },
    el('div', {}, el('h2', {}, t('changeLog')), el('ol', { className: 'timeline', tabIndex: 0 }, ...rows), close));
  document.body.append(d);
  d.showModal();
  d.focus({ preventScroll: true });
};

function credit() {
  const parts = { maker: el('strong', {}, 'Nvertd'), claude: el('a', { href: 'https://claude.ai', target: '_blank', rel: 'noopener' }, 'Claude') };
  return STRINGS[language()].credit.split(/\{(\w+)\}/).map((s, i) => i % 2 ? parts[s] : s);
}

const order = ['live', 'building', 'planned'];
const games = [...GAMES].sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
root.style.setProperty('--count', games.length); // for the number of cards per row
function paint() {
  closePopup?.();
  document.title = $('title').textContent = t('title');
  $('tagline').textContent = t('tagline');
  $('credit').replaceChildren(...credit());
  $('build').textContent = t('build', { tag: document.querySelector('meta[name=build]').content });
  $('log').dataset.tip = $('log').ariaLabel = t('changeLog');
  $('games').replaceChildren(...games.map(card));
  paintMenu();
  paintTheme();
}
paint();
