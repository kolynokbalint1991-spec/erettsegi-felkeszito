// Jelszavas belépés (zárolóképernyő).
// FONTOS: ez egy statikus weboldal, ezért a jelszó csak az illetéktelen, véletlen használatot akadályozza meg
// – valódi titkosítást nem jelent (a tananyag fájljai nyilvánosan elérhetők a tárhelyen és a GitHub-repóban).
// A kódban nem a jelszó, hanem annak SHA-256 lenyomata szerepel. Új jelszó: node tools/set-password.mjs <jelszó>
import { mascotSVG } from './mascot.js';
import { $, esc } from './util.js';

// @lock-start
export const LOCK = { enabled: true, hash: '3fc8d039c58f99a78c417d42f1842d4749475c41e6dc3c3efe4d3ddf1f8535ee', numeric: true };
// @lock-end

const SALT = 'erettsegi-felkeszito|';
const KEY = 'erettsegi-felkeszito.unlock';

// Kompakt SHA-256 (nem függ a crypto.subtle-től, így http-n és régi böngészőn is működik).
export function sha256(str) {
  const bytes = new TextEncoder().encode(str);
  const K = [];
  const H = [];
  let n = 2, found = 0;
  const frac = (x) => ((x - Math.floor(x)) * 4294967296) | 0;
  while (found < 64) {
    let prime = true;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) { prime = false; break; }
    if (prime) { if (found < 8) H[found] = frac(Math.pow(n, 1 / 2)); K[found] = frac(Math.pow(n, 1 / 3)); found++; }
    n++;
  }
  const len = bytes.length;
  const total = ((len + 9 + 63) >> 6) << 6;
  const m = new Uint8Array(total);
  m.set(bytes); m[len] = 0x80;
  const bitLen = len * 8;
  const dv = new DataView(m.buffer);
  dv.setUint32(total - 4, bitLen >>> 0); dv.setUint32(total - 8, Math.floor(bitLen / 4294967296));
  const W = new Int32Array(64);
  const rotr = (x, r) => (x >>> r) | (x << (32 - r));
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) W[i] = dv.getInt32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
      const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + W[i]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}
export const passwordHash = (pw) => sha256(SALT + String(pw).trim());

function remembered() {
  try { return localStorage.getItem(KEY) === LOCK.hash; } catch { return false; }
}
let unlockedThisSession = false;
export const isUnlocked = () => !LOCK.enabled || unlockedThisSession || remembered();

export function lockNow() {
  try { localStorage.removeItem(KEY); } catch { /* nincs tárhely */ }
  unlockedThisSession = false;
  location.reload();
}

// A zárolóképernyő; a visszaadott Promise a sikeres belépéskor teljesül.
export function showLock(main) {
  document.body.classList.add('locked');
  return new Promise((resolve) => {
    main.innerHTML = `<div class="card center lockcard">
      <div class="lockdog">${mascotSVG('heart', { title: 'A francia bulldog vár rád' })}</div>
      <h1>🔒 Belépés</h1>
      <p>Ez a tanulóoldal jelszóval védett. Írd be a jelszót a folytatáshoz!</p>
      <form id="lockform" autocomplete="on" novalidate>
        <input type="text" name="username" value="erettsegi" autocomplete="username" class="hidden" aria-hidden="true" tabindex="-1">
        <div class="field"><label for="pw">Jelszó</label>
          <input id="pw" name="password" type="password" ${LOCK.numeric ? 'inputmode="numeric"' : ''} autocomplete="current-password" required></div>
        <button class="btn big" type="submit">Belépés 🐾</button>
        <p data-err class="small" role="alert" style="color:var(--bad);min-height:1.4em"></p>
      </form>
      <p class="small muted">A böngésző ezen az eszközön megjegyzi a belépést, így legközelebb nem kell újra beírnod. (Zárolni a Beállításokban tudod.)</p>
    </div>`;
    const pw = $('#pw'); const err = $('[data-err]'); const btn = $('#lockform button');
    let wrong = 0;
    setTimeout(() => pw.focus(), 50);
    $('#lockform').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!pw.value.trim()) { err.textContent = 'Írd be a jelszót!'; return; }
      if (passwordHash(pw.value) === LOCK.hash) {
        unlockedThisSession = true;
        try { localStorage.setItem(KEY, LOCK.hash); } catch { /* privát mód: csak erre a munkamenetre */ }
        document.body.classList.remove('locked');
        resolve();
        return;
      }
      wrong++;
      pw.value = '';
      err.textContent = 'Ez nem a jó jelszó. Próbáld újra! 💗';
      if (wrong >= 3) { // kis várakozás az ismételt találgatás ellen
        btn.disabled = true; pw.disabled = true;
        const wait = Math.min(10, wrong);
        err.textContent = `Ez nem a jó jelszó. ${esc(String(wait))} másodperc múlva újra próbálhatod.`;
        setTimeout(() => { btn.disabled = false; pw.disabled = false; pw.focus(); err.textContent = 'Próbáld újra! 💗'; }, wait * 1000);
      }
    });
  });
}
