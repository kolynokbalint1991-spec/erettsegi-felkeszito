// SVG ábrák a tananyagokhoz és a magyarázatokhoz (függvénygrafikon, háromszög, Venn-diagram, számegyenes, oszlopdiagram stb.)
import { esc, fmtNum } from './util.js';

const PAL = ['#ad3762', '#2f6fb3', '#2e8a5c', '#c77d14', '#7a3cd1'];
const fig = (svg, cap) => `<figure class="diagram">${svg}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 13}" font-family="Nunito,Arial,sans-serif" font-weight="${o.fw || 700}" fill="${o.c || '#3b2730'}" text-anchor="${o.a || 'middle'}"${o.it ? ' font-style="italic"' : ''}>${esc(s)}</text>`;

function compile(expr) {
  if (!/^[0-9x+\-*/().^ ,a-z]*$/i.test(expr)) throw new Error('Érvénytelen kifejezés');
  let js = expr.replace(/\^/g, '**').replace(/\b(sqrt|abs|sin|cos|tan|log|exp|PI|log10|log2)\b/g, 'Math.$1');
  // Matematikai szokás: −x² = −(x²). JS-ben a „-x**2” szintaxishiba, ezért az előjelet (−1)-gyel szorzásra cseréljük
  // (kivéve a kitevőben álló előjelet, pl. x**-2, ami JS-ben is helyes).
  js = js.replace(/(^|[(,+*/])(\s*)-(?=\s*[\w.(])/g, (m, pre, sp, off) => (pre === '*' && js[off - 1] === '*') ? m : `${pre}${sp}(0-1)*`);
  // eslint-disable-next-line no-new-func
  return new Function('x', `return (${js});`);
}

export function plot({ fns = [], x = [-5, 5], y = [-5, 5], pts = [], w = 380, h = 320, cap = '', grid = true }) {
  const pad = 26;
  const sx = v => pad + (v - x[0]) / (x[1] - x[0]) * (w - 2 * pad);
  const sy = v => h - pad - (v - y[0]) / (y[1] - y[0]) * (h - 2 * pad);
  let g = '';
  if (grid) {
    for (let i = Math.ceil(x[0]); i <= x[1]; i++) g += `<line x1="${sx(i)}" y1="${sy(y[0])}" x2="${sx(i)}" y2="${sy(y[1])}" stroke="#f3dde6" stroke-width="1"/>`;
    for (let j = Math.ceil(y[0]); j <= y[1]; j++) g += `<line x1="${sx(x[0])}" y1="${sy(j)}" x2="${sx(x[1])}" y2="${sy(j)}" stroke="#f3dde6" stroke-width="1"/>`;
  }
  // tengelyek
  if (y[0] <= 0 && y[1] >= 0) g += `<line x1="${sx(x[0])}" y1="${sy(0)}" x2="${sx(x[1])}" y2="${sy(0)}" stroke="#5b3343" stroke-width="1.6" marker-end="url(#arr)"/>` + T(sx(x[1]) - 4, sy(0) - 6, 'x', { it: 1, a: 'end' });
  if (x[0] <= 0 && x[1] >= 0) g += `<line x1="${sx(0)}" y1="${sy(y[0])}" x2="${sx(0)}" y2="${sy(y[1])}" stroke="#5b3343" stroke-width="1.6" marker-end="url(#arr)"/>` + T(sx(0) + 8, sy(y[1]) + 12, 'y', { it: 1, a: 'start' });
  // egységjelölés
  if (x[0] <= 0 && x[1] >= 1 && y[0] <= 0 && y[1] >= 0) g += T(sx(1), sy(0) + 15, '1', { fs: 11, fw: 600, c: '#735a64' }) + T(sx(0) - 7, sy(1) + 4, '1', { fs: 11, fw: 600, c: '#735a64' });
  fns.forEach((fd, k) => {
    const f = compile(fd.f); const col = fd.c || PAL[k % PAL.length];
    let d = '', pen = false;
    const N = 240;
    for (let i = 0; i <= N; i++) {
      const xv = x[0] + (x[1] - x[0]) * i / N;
      let yv; try { yv = f(xv); } catch { yv = NaN; }
      if (!isFinite(yv) || yv < y[0] - 50 || yv > y[1] + 50) { pen = false; continue; }
      const cy = Math.max(-1000, Math.min(1000, sy(yv)));
      d += (pen ? 'L' : 'M') + sx(xv).toFixed(1) + ' ' + cy.toFixed(1) + ' ';
      pen = true;
    }
    g += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"/>`;
    if (fd.label) {
      const lx = fd.lx ?? x[1] - (x[1] - x[0]) * 0.18; let ly; try { ly = f(lx); } catch { ly = 0; }
      if (isFinite(ly)) g += T(sx(lx), Math.max(14, Math.min(h - 8, sy(ly) - 8)), fd.label, { c: col, it: 1 });
    }
  });
  pts.forEach(p => { g += `<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="4.2" fill="#fff" stroke="#3b2730" stroke-width="2"/>` + (p[2] ? T(sx(p[0]) + 6, sy(p[1]) - 8, p[2], { a: 'start', fs: 12 }) : ''); });
  const defs = `<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#5b3343"/></marker></defs>`;
  return fig(`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(cap || 'Függvénygrafikon')}">${defs}<rect width="${w}" height="${h}" fill="#fff"/>${g}</svg>`, cap);
}

export function tri({ a = 'a', b = 'b', c = 'c', alpha = 'α', beta = '', cap = 'Derékszögű háromszög' }) {
  // A=(40,200) derékszög C-nél: C=(300,200), B=(300,60)
  const A = [40, 210], Cc = [300, 210], B = [300, 60];
  return fig(`<svg viewBox="0 0 360 250" role="img" aria-label="${esc(cap)}"><rect width="360" height="250" fill="#fff"/>
  <path d="M${A} L${Cc} L${B} Z" fill="#fde6ee" stroke="#ad3762" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M${Cc[0] - 18} ${Cc[1]} L${Cc[0] - 18} ${Cc[1] - 18} L${Cc[0]} ${Cc[1] - 18}" fill="none" stroke="#3b2730" stroke-width="1.6"/>
  <path d="M${A[0] + 46} ${A[1]} A46 46 0 0 0 ${A[0] + 40} ${A[1] - 23}" fill="none" stroke="#2f6fb3" stroke-width="2"/>
  ${T(A[0] + 62, A[1] - 8, alpha, { c: '#2f6fb3', it: 1 })}
  ${beta ? T(B[0] - 14, B[1] + 40, beta, { c: '#2e8a5c', it: 1 }) : ''}
  ${T((A[0] + Cc[0]) / 2, A[1] + 22, b, { it: 1, fs: 15 })}
  ${T(Cc[0] + 18, (Cc[1] + B[1]) / 2, a, { it: 1, fs: 15, a: 'start' })}
  ${T((A[0] + B[0]) / 2 - 14, (A[1] + B[1]) / 2 - 10, c, { it: 1, fs: 15, a: 'end' })}
  ${T(A[0] - 10, A[1] + 4, 'A', { fs: 12 })}${T(Cc[0] + 10, Cc[1] + 14, 'C', { fs: 12 })}${T(B[0] + 10, B[1] - 4, 'B', { fs: 12 })}
  </svg>`, cap);
}

export function venn({ A = 'A', B = 'B', onlyA = '', both = '', onlyB = '', out = '', U = 'U', cap = '' }) {
  return fig(`<svg viewBox="0 0 360 220" role="img" aria-label="${esc(cap || 'Venn-diagram')}"><rect x="6" y="6" width="348" height="208" rx="14" fill="#fff" stroke="#c9a3b3" stroke-width="1.6"/>
  ${T(24, 28, U, { a: 'start', it: 1 })}
  <circle cx="140" cy="115" r="78" fill="rgba(244,169,192,.38)" stroke="#ad3762" stroke-width="2.2"/>
  <circle cx="220" cy="115" r="78" fill="rgba(169,200,244,.38)" stroke="#2f6fb3" stroke-width="2.2"/>
  ${T(92, 44, A, { c: '#ad3762', fs: 15 })}${T(268, 44, B, { c: '#2f6fb3', fs: 15 })}
  ${T(105, 120, onlyA, { fs: 16 })}${T(180, 120, both, { fs: 16 })}${T(255, 120, onlyB, { fs: 16 })}${out !== '' ? T(330, 200, out, { fs: 14, a: 'end' }) : ''}
  </svg>`, cap);
}

export function numline({ from = -5, to = 5, marks = [], iv = null, cap = '' }) {
  const w = 400, pad = 24, sx = v => pad + (v - from) / (to - from) * (w - 2 * pad);
  let g = `<line x1="${pad - 10}" y1="50" x2="${w - pad + 10}" y2="50" stroke="#3b2730" stroke-width="2"/>`;
  for (let i = from; i <= to; i++) g += `<line x1="${sx(i)}" y1="44" x2="${sx(i)}" y2="56" stroke="#3b2730" stroke-width="1.5"/>` + T(sx(i), 74, String(i).replace('-', '−'), { fs: 12, fw: 600 });
  if (iv) {
    const [a, b, ca, cb] = iv;
    const xa = a === null ? pad - 8 : sx(a), xb = b === null ? w - pad + 8 : sx(b);
    g += `<line x1="${xa}" y1="34" x2="${xb}" y2="34" stroke="#ad3762" stroke-width="5" stroke-linecap="round"/>`;
    if (a !== null) g += `<circle cx="${xa}" cy="34" r="6" fill="${ca ? '#ad3762' : '#fff'}" stroke="#ad3762" stroke-width="2.4"/>`;
    if (b !== null) g += `<circle cx="${xb}" cy="34" r="6" fill="${cb ? '#ad3762' : '#fff'}" stroke="#ad3762" stroke-width="2.4"/>`;
  }
  marks.forEach(m => { g += `<circle cx="${sx(m[0])}" cy="50" r="5" fill="#2f6fb3"/>` + (m[1] ? T(sx(m[0]), 24, m[1], { c: '#2f6fb3', fs: 12 }) : ''); });
  return fig(`<svg viewBox="0 0 ${w} 90" role="img" aria-label="${esc(cap || 'Számegyenes')}"><rect width="${w}" height="90" fill="#fff"/>${g}</svg>`, cap);
}

export function bars({ labels = [], values = [], cap = '', unit = '' }) {
  const w = 400, h = 230, pad = 34, max = Math.max(...values, 1);
  const bw = (w - 2 * pad) / labels.length;
  let g = `<line x1="${pad}" y1="${h - pad}" x2="${w - pad + 6}" y2="${h - pad}" stroke="#3b2730" stroke-width="1.6"/>`;
  labels.forEach((l, i) => {
    const bh = values[i] / max * (h - 2 * pad - 10);
    const x = pad + i * bw + bw * 0.18;
    g += `<rect x="${x}" y="${h - pad - bh}" width="${bw * 0.64}" height="${bh}" rx="5" fill="${PAL[i % 2 ? 1 : 0]}" opacity=".85"/>` +
      T(x + bw * 0.32, h - pad - bh - 6, fmtNum(values[i]) + unit, { fs: 12 }) + T(x + bw * 0.32, h - pad + 16, l, { fs: 12, fw: 600 });
  });
  return fig(`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(cap || 'Oszlopdiagram')}"><rect width="${w}" height="${h}" fill="#fff"/>${g}</svg>`, cap);
}

export function pie({ labels = [], values = [], cap = '' }) {
  const tot = values.reduce((a, b) => a + b, 0); let ang = -Math.PI / 2; let g = '';
  const cx = 110, cy = 110, r = 90;
  values.forEach((v, i) => {
    const a2 = ang + v / tot * Math.PI * 2;
    const large = a2 - ang > Math.PI ? 1 : 0;
    g += `<path d="M${cx} ${cy} L${cx + r * Math.cos(ang)} ${cy + r * Math.sin(ang)} A${r} ${r} 0 ${large} 1 ${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)} Z" fill="${['#f4a9c0', '#a9c8f4', '#f6d38b', '#a9dcc1', '#d4b8f0'][i % 5]}" stroke="#fff" stroke-width="2"/>`;
    g += `<rect x="232" y="${30 + i * 26}" width="14" height="14" rx="3" fill="${['#f4a9c0', '#a9c8f4', '#f6d38b', '#a9dcc1', '#d4b8f0'][i % 5]}"/>` + T(252, 42 + i * 26, `${labels[i]}: ${fmtNum(v)}`, { a: 'start', fs: 12 });
    ang = a2;
  });
  return fig(`<svg viewBox="0 0 400 220" role="img" aria-label="${esc(cap || 'Kördiagram')}"><rect width="400" height="220" fill="#fff"/>${g}</svg>`, cap);
}

export function coords({ pts = [], segs = [], x = [-1, 8], y = [-1, 7], cap = '', lines = [] }) {
  return plot({ fns: lines.map(l => ({ f: l.f, c: l.c, label: l.label })), x, y, pts, cap });
}

export function circle({ r = 'r', cap = 'Kör', d = false }) {
  return fig(`<svg viewBox="0 0 240 200" role="img" aria-label="${esc(cap)}"><rect width="240" height="200" fill="#fff"/>
  <circle cx="120" cy="100" r="80" fill="#fde6ee" stroke="#ad3762" stroke-width="2.6"/><circle cx="120" cy="100" r="3.5" fill="#3b2730"/>
  ${d ? `<line x1="40" y1="100" x2="200" y2="100" stroke="#2f6fb3" stroke-width="2.2"/>${T(120, 92, 'd', { it: 1, c: '#2f6fb3' })}` : `<line x1="120" y1="100" x2="200" y2="100" stroke="#2f6fb3" stroke-width="2.2"/>${T(160, 92, r, { it: 1, c: '#2f6fb3' })}`}
  ${T(112, 116, 'O', { fs: 12 })}</svg>`, cap);
}

export function flow({ a = '', b = '', c = '', ta = 'Előzmény / ok', tb = 'Esemény', tc = 'Következmény' }) {
  return `<div class="flow"><div class="fbox"><b>${esc(ta)}</b>${esc(a)}</div><div class="arrow" aria-hidden="true">➜</div><div class="fbox"><b>${esc(tb)}</b>${esc(b)}</div><div class="arrow" aria-hidden="true">➜</div><div class="fbox"><b>${esc(tc)}</b>${esc(c)}</div></div>`;
}

// Egyszerű gráf (csúcsok és élek) – a gráfelmélet témakörhöz
export function graph({ nodes = [], edges = [], cap = '' }) {
  const n = nodes.length, cx = 170, cy = 110, R = 80;
  const pos = nodes.map((_, i) => [cx + R * Math.cos(-Math.PI / 2 + i * 2 * Math.PI / n), cy + R * Math.sin(-Math.PI / 2 + i * 2 * Math.PI / n)]);
  let g = edges.map(([a, b]) => `<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}" stroke="#ad3762" stroke-width="2.4"/>`).join('');
  g += nodes.map((l, i) => `<circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="15" fill="#fff" stroke="#3b2730" stroke-width="2"/>` + T(pos[i][0], pos[i][1] + 5, l, { fs: 13 })).join('');
  return fig(`<svg viewBox="0 0 340 220" role="img" aria-label="${esc(cap || 'Gráf')}"><rect width="340" height="220" fill="#fff"/>${g}</svg>`, cap);
}

// Vázlatos magyarországi térkép a három részre szakadt országról (1541 után) – szemléltető, nem méretarányos
export function map1541({ cap = 'Vázlat: az ország három részre szakadása 1541 után (nem méretarányos, a határok csak hozzávetőlegesek)' }) {
  const O = 'M40 120 C50 70 110 40 170 36 C230 30 300 40 350 70 C380 100 370 150 340 180 C300 220 220 236 150 226 C90 218 40 180 40 120 Z';
  return fig(`<svg viewBox="0 0 400 260" role="img" aria-label="${esc(cap)}"><defs><clipPath id="hu1541"><path d="${O}"/></clipPath></defs><rect width="400" height="260" fill="#eef6fb"/>
  <g clip-path="url(#hu1541)">
   <path d="${O}" fill="#f6e2b5"/>
   <polygon points="0,0 330,0 318,58 292,72 182,84 128,124 104,260 0,260" fill="#f9d3df" stroke="#ad3762" stroke-width="1.5"/>
   <polygon points="292,72 318,58 400,40 400,260 236,260 252,178 272,122" fill="#cfe8d9" stroke="#2e8a5c" stroke-width="1.5"/>
  </g>
  <path d="${O}" fill="none" stroke="#3b2730" stroke-width="2"/>
  ${T(196, 56, 'Magyar Királyság (Habsburg)', { fs: 12, c: '#8a2a4d' })}
  ${T(76, 150, 'Magyar', { fs: 11, c: '#8a2a4d' })}${T(76, 164, 'Királyság', { fs: 11, c: '#8a2a4d' })}
  ${T(186, 162, 'Hódoltság', { fs: 12, c: '#8a5a00' })}${T(186, 177, '(Oszmán Birodalom)', { fs: 11, c: '#8a5a00', fw: 600 })}
  ${T(318, 140, 'Erdélyi', { fs: 12, c: '#276b4f' })}${T(318, 155, 'Fejedelemség', { fs: 12, c: '#276b4f' })}
  <circle cx="190" cy="110" r="4" fill="#3b2730"/>${T(190, 102, 'Buda', { fs: 11 })}
  </svg>`, cap);
}

export const DIAGRAMS = { plot, tri, venn, numline, bars, pie, coords, circle, flow, graph, map1541 };
