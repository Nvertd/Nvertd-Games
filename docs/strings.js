// The page's own text, one block per language. Text about a game is in games.js.
export const STRINGS = {
  en: {
    title: 'Nvertd Games', tagline: 'Online games to play with friends.',
    credit: 'Made by {maker} with {claude}', build: 'Build {tag}',
    building: 'Being built', planned: 'Planned',
    players: '{n} players', bots: 'Bots available', spectate: 'Spectating allowed',
    toLight: 'Switch to light mode', toDark: 'Switch to dark mode', language: 'Language', about: 'About {name}',
  },
  'zh-Hant': {
    title: 'Nvertd Games', tagline: '和朋友一起玩的線上遊戲。',
    credit: '由 {maker} 與 {claude} 共同製作', build: '版本 {tag}',
    building: '製作中', planned: '計畫中',
    players: '{n} 位玩家', bots: '可加入電腦玩家', spectate: '可觀戰',
    toLight: '切換為淺色模式', toDark: '切換為深色模式', language: '語言', about: '關於 {name}',
  },
  ja: {
    title: 'Nvertd Games', tagline: '友だちと遊べるオンラインゲーム。',
    credit: '制作：{maker} with {claude}', build: 'ビルド {tag}',
    building: '制作中', planned: '予定',
    players: '{n}人用', bots: 'ボット対応', spectate: '観戦できます',
    toLight: 'ライトモードに切り替え', toDark: 'ダークモードに切り替え', language: '言語', about: '{name} について',
  },
};
export const LANGUAGES = { en: 'English', 'zh-Hant': '繁體中文', ja: '日本語' };

const KEY = 'nvertd-games:lang';
// Which of our languages suits a browser language such as zh-TW or ja-JP.
const matchLanguage = tag => (/^zh\b/i.test(tag) ? 'zh-Hant' : /^ja\b/i.test(tag) ? 'ja' : /^en\b/i.test(tag) ? 'en' : null);
let current = 'en';
export const language = () => current;
export function setLanguage(tag, keep = true) {
  current = tag;
  if (globalThis.document) document.documentElement.lang = tag;
  if (keep) try { localStorage.setItem(KEY, tag); } catch {}
}
let saved = null;
try { saved = localStorage.getItem(KEY); } catch {}
setLanguage(STRINGS[saved] ? saved : (globalThis.navigator?.languages ?? []).map(matchLanguage).find(Boolean) ?? 'en', false);

export const t = (key, values = {}) => (STRINGS[current][key] ?? STRINGS.en[key]).replace(/\{(\w+)\}/g, (_, k) => values[k]);
