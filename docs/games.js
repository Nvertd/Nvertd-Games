// Every game on the page, one entry each. Playable games are always listed first;
// otherwise the page keeps the order used here.
//
//   id       lowercase letters, numbers and dashes, unique
//   name     as shown on the card
//   status   'live' (playable), 'building' or 'planned'
//   players  [fewest, most]
//   url      the game's page; required once the status is 'live'
//   bots     true if players can add bots (shows a robot icon)
//   spectate true if people can watch without playing (shows an eye icon)
//   about    one short sentence in en, zh-Hant and ja, under 60 characters each
//   info     what the game is about, two or three sentences in each language, shown by
//            the info button
//   art      optional SVG shapes on a 100 x 100 canvas. Without it the card shows the
//            first letter of the name. Wrap a part in move('css transform', shapes) and
//            it slides in from there, and back out when the card is hovered.

const move = (to, shapes) => `<g class="move" style="--to:${to}">${shapes}</g>`;
// Colors as light mode, dark mode.
const BLUE = 'light-dark(#0a679e, #5cc0f5)', ORANGE = 'light-dark(#b0430c, #ff9a6b)', PINK = 'light-dark(#bd4081, #e34f9b)';
const RED = 'light-dark(#b5321f, #ff8371)';
const TEAL = 'light-dark(#1f7a67, #45c4a6)';
const cross = (x, y, r, w) => `<path d="M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}" style="fill:none;stroke:${BLUE};stroke-width:${w};stroke-linecap:round"/>`;
const ring = (x, y, r, w) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${ORANGE};stroke-width:${w}"/>`;

function threeCards() {
  const card = `<rect x="33" y="26" width="34" height="48" rx="5" style="fill:var(--face);stroke:var(--face-line)"/>
    <text x="50" y="59" text-anchor="middle" style="fill:${PINK};font-size:27px;font-weight:800">5</text>`;
  return [-1, 1, 0].map(i => `<g transform="translate(${i * 25} ${Math.abs(i) * 4}) rotate(${i * 9} 50 50)">${move(`translate(${i * 5}px, ${i ? 1 : -6}px)`, card)}</g>`).join('');
}

function nineBoards() {
  const won = { 0: 'x', 4: 'x', 2: 'o', 7: 'o' };
  const small = { 1: 'x..o.x...', 3: 'o...x..o.', 5: '.x.o....x', 6: '..x.o....', 8: 'x...o.o..' };
  let out = '';
  for (let b = 0; b < 9; b++) {
    const cx = b % 3 - 1, cy = Math.floor(b / 3) - 1, x = 50 + cx * 27, y = 50 + cy * 27;
    let s = `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" rx="3.500" style="fill:var(--raise);stroke:var(--line)"/>`;
    if (won[b]) s += won[b] === 'x' ? cross(x, y, 6, 3) : ring(x, y, 6.5, 3);
    else [...small[b]].forEach((m, i) => {
      const px = x + (i % 3 - 1) * 7, py = y + (Math.floor(i / 3) - 1) * 7;
      s += m === 'x' ? cross(px, py, 1.7, 1.3) : m === 'o' ? ring(px, py, 1.9, 1.3) : `<circle cx="${px}" cy="${py}" r=".7" style="fill:var(--line)"/>`;
    });
    out += move(`translate(${cx * 4}px, ${cy * 4}px)`, s);
  }
  return out;
}

function cubeLayers() {
  const W = 37, H = 13; // half the width and height of one layer, seen at an angle
  const at = (r, c, y) => [50 + (c - r) * W / 4, y + (c + r - 4) * H / 4];
  const pieces = [[[3, 0, 'o'], [1, 3, 'x']], [[2, 1, 'o'], [2, 3, 'x']], [[1, 2, 'o'], [3, 1, 'x']], [[0, 3, 'o'], [1, 1, 'x']]];
  // Drawn from the bottom layer up, so each layer covers the one below.
  return pieces.map((marks, layer) => {
    const y = 77 - layer * 18;
    let s = `<path d="M50 ${y - H}L${50 + W} ${y}L50 ${y + H}L${50 - W} ${y}z" style="fill:var(--raise);stroke:var(--line);stroke-linejoin:round"/>`;
    for (const i of [1, 2, 3]) {
      s += `<path d="M${at(i, 0, y)}L${at(i, 4, y)}M${at(0, i, y)}L${at(4, i, y)}" style="stroke:var(--line);stroke-width:.7"/>`;
    }
    for (const [r, c, who] of marks) {
      const [x, py] = at(r + .5, c + .5, y);
      s += `<ellipse cx="${x}" cy="${py}" rx="5" ry="2.200" style="fill:${who === 'o' ? ORANGE : BLUE}"/>`;
    }
    return move(`translate(0, ${(1.5 - layer) * 4}px)`, s);
  }).join('');
}

function moonColony() {
  const pip = (x, y) => `<circle cx="${x}" cy="${y}" r="2" style="fill:${TEAL}"/>`;
  return `<g style="fill:var(--line)"><circle cx="16" cy="24" r="1.200"/><circle cx="37" cy="13" r=".9"/><circle cx="54" cy="25" r="1.200"/><circle cx="90" cy="14" r="1"/><circle cx="91" cy="45" r="1.200"/></g>
    ${move('translate(5px, -7px) rotate(24deg)', `<g transform="rotate(12 72 33)"><rect x="60" y="21" width="24" height="24" rx="5" style="fill:var(--face);stroke:var(--face-line)"/>${pip(66, 27)}${pip(78, 27)}${pip(72, 33)}${pip(66, 39)}${pip(78, 39)}</g>`)}
    ${move('translate(0, 9px)', `<path d="M20 74a21 21 0 0 1 42 0z" style="fill:color-mix(in srgb, ${TEAL} 22%, var(--surface));stroke:${TEAL};stroke-width:2"/>
      <path d="M28 74V65h7v9M38 74V59h8v15M49 74v-7h6v7" style="fill:${TEAL}"/>`)}
    <path d="M6 82Q50 62 94 82V88Q94 92 90 92H10Q6 92 6 88z" style="fill:var(--raise);stroke:var(--line)"/>
    <g style="fill:var(--line)"><ellipse cx="29" cy="83" rx="7" ry="2.300"/><ellipse cx="68" cy="81" rx="5" ry="1.700"/><ellipse cx="51" cy="87" rx="4" ry="1.300"/></g>`;
}

function wizardHat() {
  const star = (x, y, r) => `<path d="M${x} ${y - r}l${r * .3} ${r * .7} ${r * .7} ${r * .3} ${-r * .7} ${r * .3} ${-r * .3} ${r * .7} ${-r * .3} ${-r * .7} ${-r * .7} ${-r * .3} ${r * .7} ${-r * .3}z" style="fill:${RED}"/>`;
  return `<path d="M12 74c14-9 62-9 76 0-16 11-60 11-76 0z" style="fill:var(--raise);stroke:${BLUE};stroke-width:2.5;stroke-linejoin:round"/>
    ${move('translate(0, -7px)', `<path d="M58 14l17 56c-14 6-36 6-50 0C35 52 43 30 58 14z" style="fill:color-mix(in srgb, ${BLUE} 22%, var(--surface));stroke:${BLUE};stroke-width:2.5;stroke-linejoin:round"/>${star(50, 48, 8)}${star(60, 60, 4)}`)}
    ${move('translate(5px, -4px)', star(82, 28, 7))}${move('translate(-5px, -3px)', star(22, 40, 5))}`;
}

function cityBoard() {
  const GREEN = 'light-dark(#3fa65c, #4cb469)', GOLD = 'light-dark(#ec8230, #f08a3c)', NAVY = 'light-dark(#3f5ccb, #6a86f0)';
  const cell = (x, y, color, band) => `<rect x="${x}" y="${y}" width="16" height="16" rx="2.5" style="fill:var(--raise);stroke:var(--line)"/>${color ? `<rect x="${x + band[0]}" y="${y + band[1]}" width="${band[2]}" height="${band[3]}" rx="1" style="fill:${color}"/>` : ''}`;
  let out = '';
  for (const i of [0, 1, 2, 3, 4]) {
    const k = 8 + i * 17, inner = i > 0 && i < 4;
    out += cell(k, 8, inner && RED, [1, 12, 14, 3]) + cell(k, 76, inner && BLUE, [1, 1, 14, 3]);
    if (inner) out += cell(8, k, GOLD, [12, 1, 3, 14]) + cell(76, k, GREEN, [1, 1, 3, 14]);
  }
  const tower = (x, y, w, h, color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" style="fill:${color}"/>`;
  return out + move('translate(0, 7px)', tower(34, 48, 9, 22, GOLD)) + move('translate(0, -5px)', tower(45, 33, 11, 37, NAVY)) + move('translate(0, 9px)', tower(58, 53, 9, 17, GREEN));
}

function iceTiles() {
  const YELLOW = 'light-dark(#c99700, #ffd84a)', ICE = 'light-dark(#0b7f99, #8fe3f2)';
  const tile = (x, y, inside) => `<rect x="${x}" y="${y}" width="25" height="34" rx="5" style="fill:var(--face);stroke:var(--face-line)"/>${inside}`;
  const number = (x, y, n, c) => tile(x, y, `<text x="${x + 12.5}" y="${y + 24}" text-anchor="middle" style="fill:${c};font-size:20px;font-weight:800">${n}</text>`);
  const flake = `<path d="M50 40v20M41.300 45l17.400 10M58.700 45l-17.400 10M50 44l-2.500-2.500M50 44l2.500-2.500M50 56l-2.500 2.500M50 56l2.500 2.500" style="fill:none;stroke:${ICE};stroke-width:2.200;stroke-linecap:round"/>`;
  return move('translate(-5px, 3px) rotate(-4deg)', number(8.5, 33, 6, YELLOW)) + move('translate(5px, 3px) rotate(4deg)', number(66.5, 33, 8, YELLOW)) + move('translate(0, -8px)', tile(37.5, 33, flake));
}

function cardOverboard() {
  const wave = (y, x) => `<path d="M${x} ${y}q6 -6 12 0t12 0t12 0t12 0t12 0t12 0t12 0" style="fill:none;stroke:${BLUE};stroke-width:2.500;stroke-linecap:round"/>`;
  return `${move('translate(-4px, 3px) rotate(-5deg)', `<path d="M36 18V60" style="stroke:var(--face-line);stroke-width:2.500;stroke-linecap:round"/>
      <path d="M40 20Q60 34 58 53H40z" style="fill:color-mix(in srgb, ${RED} 22%, var(--surface));stroke:${RED};stroke-width:2;stroke-linejoin:round"/>
      <path d="M32 26Q17 38 16 53H32z" style="fill:color-mix(in srgb, ${RED} 22%, var(--surface));stroke:${RED};stroke-width:2;stroke-linejoin:round"/>
      <path d="M8 60H66L58 77H17z" style="fill:var(--raise);stroke:var(--face-line);stroke-width:2;stroke-linejoin:round"/>`)}
    ${move('translate(-3px, -14px) rotate(-35deg)', `<g transform="rotate(24 80 57)"><rect x="70" y="43" width="20" height="28" rx="3.500" style="fill:var(--face);stroke:var(--face-line)"/>
      <path d="M80 50l5 7-5 7-5-7z" style="fill:${ORANGE}"/></g>`)}
    <path d="M4 76H96V92H4z" style="fill:var(--surface)"/>${wave(77, 8)}${wave(86, 8)}`;
}

export const GAMES = [
  {
    id: 'trip-o', name: 'Trip-O', status: 'live', players: [3, 6], bots: true,
    url: 'https://nvertd.github.io/Trip-O/',
    about: {
      en: 'Find three of a kind. Remember everything.',
      'zh-Hant': '找出三張相同的牌，記住一切。',
      ja: '同じ数字を3枚。すべてを覚えよう。',
    },
    info: {
      en: 'Reveal cards in the middle, or the lowest or highest card in anyone’s hand, to find three of the same number. Win with two sets linked by the numbers on the cards, or with the three 7s.',
      'zh-Hant': '翻開中央的牌，或任何人手中最小或最大的牌，找出三張相同的數字。收集兩組以牌上數字相連的牌，或湊齊三張 7 就獲勝。',
      ja: '中央のカードや、誰かの手札で最小か最大のカードをめくり、同じ数字を3枚そろえます。カードの数字でつながる2組か、7を3枚集めれば勝ちです。',
    },
    art: threeCards(),
  },
  {
    id: 'super-tic-tac-toe', name: 'Super Tic Tac Toe', status: 'live', players: [2, 2], bots: true,
    url: 'https://nvertd.github.io/Super-Tic-Tac-Toe/',
    about: {
      en: 'Nine small boards inside one big board.',
      'zh-Hant': '一個大棋盤，裡面有九個小棋盤。',
      ja: '大きな盤の中に、小さな盤が九つ。',
    },
    info: {
      en: 'Win three small boards in a row to win the big one. The square you pick decides which small board your opponent plays in next.',
      'zh-Hant': '贏得連成一線的三個小棋盤，就能拿下大棋盤。你下的格子，會決定對手接著要在哪個小棋盤下。',
      ja: '小さな盤を3つ一列に取れば勝ちです。あなたが選んだマスで、相手が次に打つ小さな盤が決まります。',
    },
    art: nineBoards(),
  },
  {
    id: 'tic-tac-cube', name: 'Tic Tac Cube', status: 'live', players: [2, 2], bots: true,
    url: 'https://nvertd.github.io/Tic-Tac-Cube/',
    about: {
      en: 'Tic tac toe in every direction of a 3D cube.',
      'zh-Hant': '在立體方塊中，朝任何方向連成一線。',
      ja: '立体キューブのあらゆる方向で一列をそろえよう。',
    },
    info: {
      en: 'Fill a straight line across the whole cube, in any direction. Play on 4×4×4 or 5×5×5, and turn on gravity to make pieces fall.',
      'zh-Hant': '在立方體中朝任何方向連成一整條直線就獲勝。可選 4×4×4 或 5×5×5，也能開啟重力，讓棋子往下掉。',
      ja: '立体の端から端まで、どの方向でも一直線にそろえれば勝ちです。4×4×4か5×5×5で遊べ、重力をオンにすると駒が下に落ちます。',
    },
    art: cubeLayers(),
  },
  {
    id: 'crater-co', name: 'Crater Co', status: 'live', players: [2, 4], bots: true,
    url: 'https://nvertd.github.io/Crater-Co/',
    about: {
      en: 'Roll dice and grow a colony on the moon.',
      'zh-Hant': '擲骰子，打造你的月球殖民地。',
      ja: 'サイコロを振って、月面コロニーを育てよう。',
    },
    info: {
      en: 'Roll the dice, and buildings with that number earn credits. Spend them on more buildings, and be the first to finish all four projects of your moon colony.',
      'zh-Hant': '擲骰子，對應數字的建築就會賺進月幣。用月幣蓋更多建築，最先完成月球殖民地的四項計畫就獲勝。',
      ja: 'サイコロを振ると、その数字の建物がお金を稼ぎます。建物を増やし、月面コロニーの4つの計画を最初に完成させた人の勝ちです。',
    },
    art: moonColony(),
  },
  {
    id: 'merlins-secret', name: 'Merlin’s Secret', status: 'live', players: [5, 10],
    url: 'https://nvertd.github.io/Merlins-Secret/',
    about: {
      en: 'Serve Camelot, or make its quests fail.',
      'zh-Hant': '效忠卡美洛，或讓任務失敗。',
      ja: 'キャメロットに尽くすか、クエストを失敗させるか。',
    },
    info: {
      en: 'Everyone gets a secret role. The loyal need three of five quests to succeed, while hidden traitors try to make them fail. Merlin knows the traitors, but must not be found out.',
      'zh-Hant': '每個人都有秘密身分。忠臣要讓五個任務中的三個成功，隱藏的叛徒則想讓任務失敗。梅林知道誰是叛徒，但不能被識破。',
      ja: '全員に秘密の役割が配られます。忠臣は5つのクエストのうち3つの成功を目指し、潜む裏切り者は失敗を狙います。マーリンは裏切り者を知っていますが、正体を見破られてはいけません。',
    },
    art: wizardHat(),
  },
  {
    id: 'conglomerate', name: 'Conglomerate', status: 'live', players: [2, 6], bots: true,
    url: 'https://nvertd.github.io/Conglomerate/',
    about: {
      en: 'Buy a whole city, one street at a time.',
      'zh-Hant': '一條街接一條街，買下整座城市。',
      ja: '通りをひとつずつ、街をまるごと買い占めよう。',
    },
    info: {
      en: 'Pick one of eight cities, roll the dice, buy its lands and charge rent to whoever stops there. Trade and bid to own a whole area, then build on it. The last player who is not bankrupt wins.',
      'zh-Hant': '從八座城市中選一座，擲骰子買下土地，向停在上面的人收租。透過交易和競標拿下整個區域，再蓋房子。最後一個沒有破產的玩家獲勝。',
      ja: '8つの街から1つを選び、サイコロを振って土地を買い、止まった人から家賃を受け取ります。交換や競売でエリアをまるごと手に入れ、家を建てましょう。最後まで破産しなかった人の勝ちです。',
    },
    art: cityBoard(),
  },
  {
    id: 'ice-breaker', name: 'Ice Breaker', status: 'live', players: [2, 6], bots: true,
    url: 'https://nvertd.github.io/Ice-Breaker/',
    about: {
      en: 'Lay number tiles and rearrange the whole table.',
      'zh-Hant': '打出數字牌，重新排列整張桌面。',
      ja: '数字タイルを出して、場をまるごと組み替えよう。',
    },
    info: {
      en: 'Lay runs and groups of number tiles, and take apart any set on the table to fit in more. Your first move needs 30 points. The first to empty their rack wins.',
      'zh-Hant': '打出順子或同數字的牌組，也能拆開桌上任何牌組，好放進更多牌。第一次出牌要滿 30 分。最先出完手牌的人獲勝。',
      ja: '数字タイルの連番や同じ数字の組を出します。場の組を崩して組み替え、さらに出すこともできます。最初の一手は30点以上が必要です。最初に手持ちをなくした人の勝ちです。',
    },
    art: iceTiles(),
  },
  {
    id: 'overboard', name: 'Overboard', status: 'live', players: [2, 6], bots: true,
    url: 'https://nvertd.github.io/Overboard/',
    about: {
      en: 'Draw one more card, or keep your loot?',
      'zh-Hant': '再抽一張，還是見好就收？',
      ja: 'もう1枚引く？それとも宝を持ち帰る？',
    },
    info: {
      en: 'Draw cards one at a time and stop whenever you like to keep them. Draw a suit you already have this turn and you lose them all. Only your highest card in each suit scores.',
      'zh-Hant': '一次抽一張牌，隨時可以收手，把牌留下。如果抽到這回合已有的花色，這些牌就全部失去。每種花色只計最大的一張。',
      ja: 'カードを1枚ずつ引き、好きなところでやめれば自分のものになります。その手番ですでに出たマークを引くと、すべて失います。得点になるのは、各マークの一番大きいカードだけです。',
    },
    art: cardOverboard(),
  },
];
