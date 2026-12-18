// Ikonok előállítása a kabala SVG-rajzából (fejlesztői eszköz, a weboldal működéséhez nem kell).
// Használat: node tools/make-icons.mjs
// A PNG-khez Playwright + Chromium kell (npx playwright install chromium). A kész ikonok a repóban vannak.
import { writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { mascotHead } from '../js/mascot.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets', 'icons');
mkdirSync(out, { recursive: true });

const headInner = mascotHead().replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');

// Rózsaszín csak a háttér; a kutya faszénszürke marad.
function iconSVG({ pad = 0.1, round = 0.22, bg = true } = {}) {
  const S = 512;
  const r = bg ? S * round : 0;
  const box = S * (1 - 2 * pad);
  const VB = [24, -16, 152, 156];
  const h = box; const w = h * VB[2] / VB[3];
  const x = (S - w) / 2; const y = (S - h) / 2 + S * 0.02;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}">
<rect width="${S}" height="${S}" rx="${r}" fill="#f7d6e1"/>
<circle cx="${S / 2}" cy="${S / 2 + S * 0.03}" r="${S * (0.5 - pad * 0.9)}" fill="#fffaf3"/>
<svg x="${x}" y="${y}" width="${w}" height="${h}" overflow="visible" viewBox="${VB.join(' ')}">${headInner}</svg>
<path transform="translate(${S * 0.8} ${S * 0.8}) scale(${S / 512 * 1.5})" d="M0 -6 c-4 -9 -18 -7 -16 4 c1 7 11 12 16 18 c5 -6 15 -11 16 -18 c2 -11 -12 -13 -16 -4z" fill="#f08fb0"/>
</svg>`;
}

const fav = iconSVG({ pad: 0.04, round: 0.22 });
writeFileSync(join(out, 'favicon.svg'), fav);
writeFileSync(join(out, 'icon.svg'), iconSVG({ pad: 0.08 }));
console.log('SVG ikonok kész.');

let chromium;
try { chromium = createRequire(import.meta.url)('playwright').chromium; } catch { console.log('Playwright nem érhető el – a PNG ikonok kimaradnak.'); process.exit(0); }

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
async function png(svg, size, file) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('width="512" height="512"', `width="${size}" height="${size}"`)}</body></html>`);
  await page.screenshot({ path: join(out, file), omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  console.log(file);
}
await png(iconSVG({ pad: 0.08 }), 192, 'icon-192.png');
await png(iconSVG({ pad: 0.08 }), 512, 'icon-512.png');
// maszkolható ikon: teljes kitöltésű háttér, nagyobb biztonsági margó
await png(iconSVG({ pad: 0.16, round: 0 }), 512, 'icon-maskable-512.png');
// iOS: nem átlátszó, kerekítés nélküli háttér (a rendszer kerekít)
await png(iconSVG({ pad: 0.1, round: 0 }), 180, 'apple-touch-icon.png');
await browser.close();
