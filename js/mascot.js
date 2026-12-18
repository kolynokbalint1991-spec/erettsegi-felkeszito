// A francia bulldog kabala – eredeti SVG rajz a referenciafotó alapján.
// Jellemzők: sötét faszénszürke bunda, szabálytalan fehér mellfolt, kis fehér folt az áll felé,
// nagy felálló fülek, barna szemek, rövid pofa, zömök test, kissé megdöntött fej.
// A kutya SOHA nem rózsaszín: rózsaszín csak a kiegészítőkön és a háttérben szerepel.

const C = {
  fur: '#4a4c54',      // faszénszürke bunda
  furDark: '#3b3d44',  // árnyék
  furLight: '#5a5d66', // finom fény
  ear: '#7d706d',      // fül belseje (meleg szürkésbarna, nem rózsaszín)
  line: '#1f1f25',     // vonal
  white: '#ffffff',
  eye: '#7a4a2a',      // barna szem
  pupil: '#1b1210',
  nose: '#1c1c21',
  pink: '#f08fb0', pinkD: '#c9517d', pinkL: '#fbd3e0',
  paper: '#fffaf3', book1: '#f4a9c0', book2: '#a9c8f4', book3: '#f6d38b',
};
const S = `stroke="${C.line}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
const SL = `stroke="${C.line}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"`;

function eyes(kind) {
  const L = 78, R = 122, Y = 80;
  if (kind === 'closed') return `<path d="M${L - 8} ${Y} Q${L} ${Y + 6} ${L + 8} ${Y}" ${SL} stroke-width="2.6"/><path d="M${R - 8} ${Y} Q${R} ${Y + 6} ${R + 8} ${Y}" ${SL} stroke-width="2.6"/>`;
  if (kind === 'happy') return `<path d="M${L - 8} ${Y + 2} Q${L} ${Y - 7} ${L + 8} ${Y + 2}" ${SL} stroke-width="2.8"/><path d="M${R - 8} ${Y + 2} Q${R} ${Y - 7} ${R + 8} ${Y + 2}" ${SL} stroke-width="2.8"/>`;
  const dx = kind === 'up' ? 2 : 0, dy = kind === 'up' ? -3 : kind === 'down' ? 2 : 0;
  const one = (x) => `<circle cx="${x}" cy="${Y}" r="8.8" fill="${C.white}" ${S} stroke-width="2"/>` +
    `<circle cx="${x + dx}" cy="${Y + dy}" r="6.4" fill="${C.eye}"/>` +
    `<circle cx="${x + dx}" cy="${Y + dy}" r="3.3" fill="${C.pupil}"/>` +
    `<circle cx="${x + dx - 2}" cy="${Y + dy - 2.2}" r="1.6" fill="${C.white}"/>`;
  let brows = '';
  if (kind === 'soft') brows = `<path d="M${L - 9} ${Y - 13} Q${L} ${Y - 17} ${L + 7} ${Y - 12}" ${SL}/><path d="M${R - 7} ${Y - 12} Q${R} ${Y - 17} ${R + 9} ${Y - 13}" ${SL}/>`;
  if (kind === 'up') brows = `<path d="M${L - 8} ${Y - 14} Q${L} ${Y - 18} ${L + 8} ${Y - 15}" ${SL}/><path d="M${R - 8} ${Y - 17} Q${R} ${Y - 20} ${R + 8} ${Y - 14}" ${SL}/>`;
  return one(L) + one(R) + brows;
}

function mouth(kind) {
  if (kind === 'open') return `<path d="M89 108 Q100 125 111 108 Z" fill="#5a2a2a" ${S} stroke-width="2"/><path d="M94 114 Q100 122 106 114 Q100 112 94 114Z" fill="#d98a8f"/>`;
  if (kind === 'o') return `<ellipse cx="100" cy="112" rx="3.5" ry="3" fill="#5a2a2a" ${S} stroke-width="1.6"/>`;
  return `<path d="M100 103 L100 108" ${SL}/><path d="M88 107 Q94 113 100 108 Q106 113 112 107" ${SL}/>`;
}

// A fej – minden pózban ugyanaz, így felismerhető marad.
function head(o) {
  // széles, lekerekített végű "denevérfülek"
  const ears =
    `<path d="M60 68 C50 52 41 30 45 15 C47 6 58 5 65 11 C75 21 85 36 89 50 Z" fill="${C.fur}" ${S}/>` +
    `<path d="M63 59 C56 45 50 31 52 21 C54 14 61 15 66 20 C73 28 79 38 82 48 Z" fill="${C.ear}"/>` +
    `<path d="M140 68 C150 52 159 29 155 13 C153 4 142 3 135 9 C125 20 115 36 111 50 Z" fill="${C.fur}" ${S}/>` +
    `<path d="M137 59 C144 45 150 30 148 19 C146 12 139 13 134 18 C127 27 121 38 118 48 Z" fill="${C.ear}"/>`;
  // széles, szögletes fej, lógó pofazacskókkal
  const shape = `<path d="M55 76 C51 51 74 39 100 39 C126 39 149 51 145 76 C147 100 139 118 123 126 C111 132 89 132 77 126 C61 118 53 100 55 76 Z" fill="${C.fur}" ${S}/>`;
  const shade = `<path d="M62 104 C67 116 77 123 90 126" ${SL} stroke="${C.furDark}" stroke-width="5" opacity=".55"/><path d="M138 104 C133 116 123 123 110 126" ${SL} stroke="${C.furDark}" stroke-width="5" opacity=".55"/>`;
  const wrinkles = `<path d="M89 57 Q100 52 111 57" ${SL} stroke-width="1.6" opacity=".55"/><path d="M92 63 Q100 60 108 63" ${SL} stroke-width="1.4" opacity=".45"/>`;
  const muzzle = `<path d="M75 103 C74 92 88 88 100 90 C112 88 126 92 125 103 C126 116 115 123 100 123 C85 123 74 116 75 103 Z" fill="${C.furLight}" ${S} stroke-width="2.2"/>`;
  const muzzleWr = `<path d="M83 92 Q100 84 117 92" ${SL} stroke-width="1.7"/>`;
  const nose = `<path d="M90 96 C90 91 110 91 110 96 C110 100.5 104 103.5 100 103.5 C96 103.5 90 100.5 90 96 Z" fill="${C.nose}"/><ellipse cx="95.5" cy="95" rx="2.4" ry="1.2" fill="#55555c"/>`;
  // kis fehér folt az áll alatt, a mellfolt "csíkja" felé
  const chin = `<path d="M96 124 C97.5 121.5 102.5 121.5 104 124.5 C103 128 101 130 100 131.5 C99 129.5 96.5 127 96 124 Z" fill="${C.white}"/>`;
  return `<g transform="rotate(${o.tilt} 100 95)">${ears}${shape}${shade}${wrinkles}${muzzle}${muzzleWr}${nose}${mouth(o.mouth)}${chin}${eyes(o.eyes)}${o.headAcc || ''}</g>`;
}

// Ülő test a jellegzetes, szabálytalan fehér mellfolttal.
function bodySit(o) {
  const haunch = `<ellipse cx="60" cy="188" rx="19" ry="17" fill="${C.furDark}" ${S}/><ellipse cx="140" cy="188" rx="19" ry="17" fill="${C.furDark}" ${S}/>` +
    `<ellipse cx="53" cy="204" rx="11" ry="5.5" fill="${C.fur}" ${S} stroke-width="2.2"/><ellipse cx="147" cy="204" rx="11" ry="5.5" fill="${C.fur}" ${S} stroke-width="2.2"/>`;
  const body = `<path d="M58 204 C50 176 53 144 71 130 C83 121 117 121 129 130 C147 144 150 176 142 204 Z" fill="${C.fur}" ${S}/>`;
  // szabálytalan fehér mellfolt: keskeny csík a torokból, amely a mellkason széles, aszimmetrikus folttá nyílik
  const chest = `<path d="M97 127 C99 125 103 125 104 128 L105.5 141 C111 139.5 118 136.5 126 133 C127 140 125 146 121.5 150.5 C126.5 154 127.5 160 123.5 165 C112 169.5 98 170.5 86 168.5 C79 167.5 73 164.5 70.5 159.5 C76.5 155.5 83.5 153.5 89.5 151.5 C92.5 146 95 138.5 96 132 Z" fill="${C.white}"/>` +
    `<path d="M108 157 C110.5 160 111.5 162.5 110.5 165.5M90 158 C92 161 92.5 163 92 165" stroke="#e6e6ec" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  const legs = o.legs === 'none' ? '' :
    `<path d="M67 170 C65.5 182 65 194 67 205 L87 205 C88 194 89 182 88 170 Z" fill="${C.fur}"/>` +
    `<path d="M112 170 C111.5 182 112 194 113 205 L133 205 C135 194 135 182 133 170 Z" fill="${C.fur}"/>` +
    `<path d="M67 175 C65.5 186 65.5 195 67 204M88 175 C88.5 186 88 195 87 204M112 175 C111.5 186 112 195 113 204M133 175 C134.5 186 134.5 195 133 204" ${SL} stroke-width="2.6"/>` +
    `<ellipse cx="77" cy="206" rx="13" ry="6" fill="${C.fur}" ${S} stroke-width="2.3"/><ellipse cx="123" cy="206" rx="13" ry="6" fill="${C.fur}" ${S} stroke-width="2.3"/>` +
    `<path d="M73 203v5M77 203v5M81 203v5M119 203v5M123 203v5M127 203v5" ${SL} stroke-width="1.4"/>`;
  return haunch + body + chest + legs;
}

// Fekvő (alvó) test
function bodyLie() {
  return `<path d="M34 206 C26 182 40 160 70 156 L134 156 C166 158 182 178 176 206 Z" fill="${C.fur}" ${S}/>` +
    `<path d="M92 160 C96 172 104 180 114 186 C106 190 96 190 88 186 C90 178 91 168 92 160Z" fill="${C.white}"/>` +
    `<ellipse cx="72" cy="207" rx="17" ry="6.5" fill="${C.fur}" ${S} stroke-width="2.3"/><ellipse cx="128" cy="207" rx="17" ry="6.5" fill="${C.fur}" ${S} stroke-width="2.3"/>` +
    `<path d="M64 204v5M70 204v5M76 204v5M122 204v5M128 204v5M134 204v5" ${SL} stroke-width="1.4"/>`;
}

const heart = (x, y, s = 1, fill = C.pink) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -4 C-3 -10 -12 -8 -11 -1 C-10 4 0 10 0 10 C0 10 10 4 11 -1 C12 -8 3 -10 0 -4 Z" fill="${fill}" stroke="${C.pinkD}" stroke-width="1.4"/>`;

const ACC = {
  glasses: `<g fill="none" stroke="${C.pinkD}" stroke-width="2.6"><circle cx="78" cy="80" r="12" fill="rgba(255,255,255,.18)"/><circle cx="122" cy="80" r="12" fill="rgba(255,255,255,.18)"/><path d="M90 79 Q100 74 110 79"/><path d="M66 77 L57 73M134 77 L143 73"/></g>`,
  cap: `<g><path d="M70 50 L100 36 L130 50 L100 62 Z" fill="#2a2a30" ${S} stroke-width="2"/><path d="M84 54 L84 63 Q100 70 116 63 L116 54" fill="#2a2a30" ${S} stroke-width="2"/><path d="M100 49 L124 55 L124 70" fill="none" stroke="${C.pink}" stroke-width="2.6" stroke-linecap="round"/><circle cx="124" cy="72" r="3.6" fill="${C.pink}" stroke="${C.pinkD}" stroke-width="1.2"/></g>`,
  bow: `<g transform="translate(140 30) rotate(18)"><path d="M0 0 L-12 -8 L-12 8 Z M0 0 L12 -8 L12 8 Z" fill="${C.pink}" stroke="${C.pinkD}" stroke-width="1.6" stroke-linejoin="round"/><circle r="3.5" fill="${C.pinkD}"/></g>`,
};

function book(x, y) {
  return `<g transform="translate(${x} ${y})"><path d="M-34 0 Q-17 -8 0 0 Q17 -8 34 0 L34 22 Q17 14 0 22 Q-17 14 -34 22 Z" fill="${C.paper}" ${S} stroke-width="2.2"/><path d="M0 0 L0 22" ${SL}/><path d="M-26 6 Q-15 2 -6 6M-26 12 Q-15 8 -6 12M6 6 Q15 2 26 6M6 12 Q15 8 26 12" stroke="#d9b9c6" stroke-width="1.4" fill="none"/><path d="M-34 22 Q-17 14 0 22 Q17 14 34 22 L34 26 Q17 19 0 26 Q-17 19 -34 26Z" fill="${C.book1}" ${S} stroke-width="1.8"/></g>`;
}
function bookStack(x, y) {
  return `<g transform="translate(${x} ${y})"><rect x="-26" y="0" width="52" height="13" rx="3" fill="${C.book2}" ${S} stroke-width="2"/><rect x="-22" y="-13" width="46" height="13" rx="3" fill="${C.book1}" ${S} stroke-width="2"/><rect x="-24" y="-26" width="44" height="13" rx="3" fill="${C.book3}" ${S} stroke-width="2"/><rect x="-18" y="-39" width="40" height="13" rx="3" fill="${C.pinkL}" ${S} stroke-width="2"/><path d="M-18 6h34M-14 -7h30M-16 -20h28M-10 -33h24" stroke="#fff" stroke-width="1.6" opacity=".8"/></g>`;
}
function pencil(x, y, r = -30) {
  return `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-4.5" y="-34" width="9" height="52" rx="2" fill="${C.book3}" ${S} stroke-width="2"/><rect x="-4.5" y="-40" width="9" height="7" rx="2" fill="${C.pink}" ${S} stroke-width="2"/><path d="M-4.5 18 L0 29 L4.5 18 Z" fill="#f3dcc0" ${S} stroke-width="2"/><path d="M-1.6 25 L0 29 L1.6 25Z" fill="${C.line}"/></g>`;
}
const thought = `<g><ellipse cx="176" cy="66" rx="21" ry="17" fill="#fff" stroke="${C.pinkD}" stroke-width="2"/><circle cx="158" cy="90" r="4.5" fill="#fff" stroke="${C.pinkD}" stroke-width="2"/><circle cx="151" cy="100" r="2.6" fill="#fff" stroke="${C.pinkD}" stroke-width="1.8"/><text x="176" y="75" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="800" font-size="24" fill="${C.pinkD}">?</text></g>`;
const zzz = `<g font-family="Nunito,Arial,sans-serif" font-weight="800" fill="${C.pinkD}"><text x="150" y="78" font-size="16">z</text><text x="161" y="62" font-size="20">z</text><text x="174" y="46" font-size="25">Z</text></g>`;
const confetti = `<g>${heart(30, 40, 1.1)}${heart(176, 70, .9)}${heart(22, 110, .7, C.pinkL)}<path d="M160 22 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="${C.book3}" stroke="#d6a640" stroke-width="1.2"/><path d="M40 72 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="${C.book3}" stroke="#d6a640" stroke-width="1.2"/><circle cx="150" cy="104" r="3" fill="${C.book2}"/><circle cx="52" cy="22" r="3" fill="${C.pink}"/><rect x="178" y="112" width="6" height="3" rx="1" transform="rotate(30 181 113)" fill="${C.pink}"/></g>`;
const pillow = `<path d="M24 214 C20 196 30 190 60 192 L150 192 C176 190 184 198 178 214 Z" fill="${C.pinkL}" stroke="${C.pinkD}" stroke-width="2"/>`;

const POSES = {
  happy:     { tilt: -8, eyes: 'open', mouth: 'smile' },
  read:      { tilt: -6, eyes: 'down', mouth: 'smile', front: () => book(100, 182) },
  glasses:   { tilt: -8, eyes: 'open', mouth: 'smile', headAcc: ACC.glasses, front: () => book(100, 184) },
  pencil:    { tilt: -8, eyes: 'open', mouth: 'smile', front: () => pencil(140, 176, -22) },
  think:     { tilt: -12, eyes: 'up', mouth: 'o', back: thought },
  celebrate: { tilt: -4, eyes: 'happy', mouth: 'open', back: confetti, headAcc: ACC.bow },
  encourage: { tilt: -10, eyes: 'soft', mouth: 'smile', back: `${heart(166, 46, 1.3)}${heart(30, 60, .8, C.pinkL)}` },
  sleep:     { tilt: -16, eyes: 'closed', mouth: 'smile', lying: true, back: zzz },
  books:     { tilt: -8, eyes: 'open', mouth: 'smile', side: () => bookStack(30, 196), shift: 14 },
  heart:     { tilt: -8, eyes: 'happy', mouth: 'smile', front: () => heart(100, 186, 2.1) },
  grad:      { tilt: -8, eyes: 'happy', mouth: 'smile', headAcc: ACC.cap, back: `${heart(28, 40, .9)}${heart(172, 40, .9)}` },
};

let uid = 0;
export function mascotSVG(pose = 'happy', opts = {}) {
  const p = POSES[pose] || POSES.happy;
  const title = opts.title || 'A francia bulldog tanulótársad';
  const id = 'dog' + (++uid);
  let inner = '';
  if (p.lying) {
    inner = (p.back || '') + pillow + bodyLie() + `<g transform="translate(0 60)">${head(p)}</g>`;
  } else {
    const dx = p.shift || 0;
    inner = (p.back || '') + (p.side ? p.side() : '') + `<g transform="translate(${dx} 0)">${bodySit(p)}${head(p)}${p.front ? p.front() : ''}</g>`;
  }
  const vb = p.lying ? '0 28 200 192' : '0 0 200 215';
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${id}"><title id="${id}">${title}</title>${inner}</svg>`;
}

// Csak a fej (kis ikonokhoz)
export function mascotHead(opts = {}) {
  const p = { tilt: -8, eyes: opts.eyes || 'open', mouth: 'smile' };
  return `<svg viewBox="44 0 112 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${head(p)}</svg>`;
}

export const POSE_NAMES = Object.keys(POSES);

// Bátorító, soha nem lekezelő üzenetek
export const MSG = {
  correct: ['Ügyes vagy!', 'Ez már nagyon jól megy!', 'Szuper, pontosan így!', 'Büszke vagyok rád!', 'Látod? Meg tudod csinálni!', 'Már megint tanultál valami újat!'],
  wrong: ['Semmi baj, próbáljuk meg együtt!', 'Minden hibából tanulunk!', 'Nézzük meg lépésről lépésre!', 'Nem baj – most legalább kiderült, mit érdemes átnézni.', 'Ez egy fontos lépés a tanulásban. Nézzük meg együtt!'],
  start: ['Meg tudod csinálni!', 'Egyre közelebb vagy az érettségihez!', 'Kezdjük kicsiben, haladjunk lépésről lépésre!', 'Ma is okosabb leszel egy kicsit!'],
  break: ['Tartsunk egy kis szünetet!', 'Igyál egy pohár vizet, nyújtózz egyet!', 'Pihenés nélkül nincs jó tanulás. Szünet!'],
  done: ['Egyre közelebb vagy az érettségihez!', 'Büszke vagyok rád!', 'Nagyszerű munka volt ma!', 'Már megint tanultál valami újat!'],
  return: ['De jó, hogy újra itt vagy!', 'Folytassuk ott, ahol abbahagytuk!', 'Nem baj, ha kimaradt egy nap – a lényeg, hogy most itt vagy!'],
};
export function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
