// Általános segédfüggvények
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Determinisztikus véletlenszám-generátor (mulberry32) – a generált feladatok ismételhetőségéhez
export function rng(seed) {
  let a = (typeof seed === 'number' ? seed : hashStr(String(seed))) >>> 0;
  const f = () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.shuffle = (arr) => { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  f.nz = (lo, hi) => { let v = 0; while (v === 0) v = f.int(lo, hi); return v; };
  return f;
}
export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function shuffle(arr) { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
export const randomSeed = () => Math.floor(Math.random() * 2 ** 31);

// Dátumok (helyi idő szerinti nap)
export function dayKey(d = new Date()) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}
export function parseDay(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); }
export function addDays(k, n) { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d); }
export function daysBetween(a, b) { return Math.round((parseDay(b) - parseDay(a)) / 86400000); }
export const HU_DAYS = ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'];
export const HU_DAYS_SHORT = ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'];
export const HU_MONTHS = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
export function fmtDate(k) { const d = parseDay(k); return `${d.getFullYear()}. ${HU_MONTHS[d.getMonth()]} ${d.getDate()}.`; }
export function fmtDateShort(k) { const d = parseDay(k); return `${HU_MONTHS[d.getMonth()].slice(0, 3)}. ${d.getDate()}.`; }
export function weekday(k) { return parseDay(k).getDay(); }

// Számok magyar formában
export function fmtNum(x, maxDec = 4) {
  if (typeof x !== 'number' || !isFinite(x)) return String(x);
  const r = Math.round(x * 10 ** maxDec) / 10 ** maxDec;
  let s = String(r);
  if (s.includes('e')) s = r.toFixed(maxDec);
  const [i, d] = s.split('.');
  const neg = i.startsWith('-');
  const ii = (neg ? i.slice(1) : i).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
  return (neg ? '−' : '') + ii + (d ? ',' + d : '');
}
// TeX-be illeszthető szám (tizedesvessző)
export function tn(x, maxDec = 4) {
  const r = Math.round(x * 10 ** maxDec) / 10 ** maxDec;
  let s = String(r);
  if (s.includes('e')) s = r.toFixed(maxDec);
  const [i, d] = s.split('.');
  const neg = i.startsWith('-');
  const ii = (neg ? i.slice(1) : i).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  return (neg ? '-' : '') + ii + (d ? '{,}' + d : '');
}
export function parseNum(s) {
  if (s == null) return NaN;
  let t = String(s).trim().replace(/\s|\u202f|\u00a0/g, '').replace(/−/g, '-').replace(',', '.');
  t = t.replace(/(ft|forint|cm2|cm3|cm|m2|m3|km|kg|db|fok|°|%|m)$/i, '');
  if (/^-?\d+\/\d+$/.test(t)) { const [a, b] = t.split('/').map(Number); return b ? a / b : NaN; }
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return NaN;
  return Number(t);
}
export function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }
export function round(x, d = 2) { return Math.round(x * 10 ** d) / 10 ** d; }
export function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

// Szövegnormalizálás a rövid szöveges válaszokhoz
export function norm(s) {
  return String(s ?? '').toLowerCase().trim()
    .replace(/[„”"“'’.!?;:]/g, '')
    .replace(/\s+/g, ' ');
}
export function deaccent(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }

let toastTimer;
export function toast(msg, ms = 2600) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

export function modal(html, { onClose } = {}) {
  const root = document.getElementById('modal-root');
  const back = el(`<div class="modal-back" role="dialog" aria-modal="true"><div class="modal">${html}</div></div>`);
  const prev = document.activeElement;
  const close = () => { back.remove(); document.removeEventListener('keydown', key); onClose && onClose(); prev && prev.focus && prev.focus(); };
  const key = (e) => { if (e.key === 'Escape') close(); };
  back.addEventListener('click', (e) => { if (e.target === back || e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', key);
  root.appendChild(back);
  const f = back.querySelector('button, [href], input, textarea, select');
  f && f.focus();
  return { el: back, close };
}

export function confirmDialog(text, okLabel = 'Igen', cancelLabel = 'Mégse') {
  return new Promise((res) => {
    const m = modal(`<p>${esc(text)}</p><div class="row" style="justify-content:flex-end"><button class="btn sec" data-c="0">${esc(cancelLabel)}</button><button class="btn" data-c="1">${esc(okLabel)}</button></div>`, { onClose: () => res(false) });
    m.el.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { const v = b.dataset.c === '1'; m.el.remove(); res(v); }));
  });
}

export function renderMath(root) {
  if (!root || !window.renderMathInElement) return;
  try {
    window.renderMathInElement(root, {
      delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
      throwOnError: false, ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'input', 'select', 'option'],
    });
  } catch (e) { console.warn('KaTeX', e); }
}

// Letöltés. Beágyazott (pl. Claude-on belüli) oldalon a böngésző tiltja a közvetlen letöltést;
// ott a beágyazó felület letöltési szolgáltatását használjuk, ha elérhető.
export function isEmbedded() { try { return window.self !== window.top; } catch { return true; } }
let dlApi = null;
export function initDownloads() {
  try {
    if (window.claude && typeof window.claude.use === 'function') {
      Promise.resolve(window.claude.use('downloads')).then(ns => { dlApi = ns || null; }).catch(() => { dlApi = null; });
    }
  } catch { /* nincs beágyazó felület */ }
}
export function canDownload() { return !isEmbedded() || !!dlApi; }
export async function download(filename, content, type = 'text/plain;charset=utf-8') {
  if (isEmbedded()) {
    if (!dlApi) throw Object.assign(new Error('unavailable'), { code: 'unavailable' });
    await dlApi.save({ filename, data: content });
    return 'saved';
  }
  const blob = content instanceof Blob ? content : new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  return 'started';
}
export function downloadErrorText(e) {
  const code = e && e.code;
  if (code === 'declined') return 'A letöltés megszakítva.';
  if (code === 'rate_limited') return 'Egy letöltési ablak már nyitva van – próbáld újra pár másodperc múlva.';
  if (code === 'host_unavailable') return 'Ebben az alkalmazásban nem lehet fájlt menteni – használd a másolást, vagy nyisd meg böngészőben.';
  return 'Itt nem lehet letölteni – használd a másolást.';
}

// Szöveg vágólapra másolása. Ha a böngésző/beágyazás nem engedi, egy kijelölhető szövegdobozban mutatja.
export async function copyText(text, title = 'Másold ki a szöveget') {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* nem engedélyezett – lent próbáljuk tovább */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand && document.execCommand('copy');
    ta.remove();
    if (ok) return true;
  } catch { /* nincs régi másolás sem */ }
  const m = modal(`<h2>${esc(title)}</h2><p class="small muted">A böngésző nem engedte az automatikus másolást. Jelöld ki a szöveget (pl. hosszan nyomva → Összes kijelölése), és másold ki.</p><textarea class="copybox" readonly rows="10">${esc(text)}</textarea><div class="row" style="justify-content:flex-end"><button class="btn" data-close>Bezárás</button></div>`);
  const ta = m.el.querySelector('textarea'); ta.focus(); ta.select();
  return false;
}

// Gyakorlati forrásfájl megnyitása: előnézet, letöltés, és másolás (ahol a letöltés tiltott, pl. beágyazott oldalon).
export async function showFile(url) {
  const name = url.split('/').pop();
  let text, raw;
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(String(r.status));
    raw = await r.text();
    text = raw.replace(/^\uFEFF/, '');
  } catch { toast('A fájlt nem sikerült betölteni. Ellenőrizd az internetkapcsolatot!'); return; }
  const isCsv = /\.csv$/i.test(name);
  const m = modal(`<h2>📄 ${esc(name)}</h2>
    <p class="small muted">Töltsd le, vagy ha a letöltés nem indul el (pl. beágyazott oldalon vagy telefonon), másold ki a tartalmát. ${isCsv ? 'A „Másolás táblázatba” után egy üres munkalap A1 cellájába illesztve a táblázatkezelő oszlopokra bontja az adatokat.' : 'Illeszd be egy üres szövegfájlba, és mentsd el ugyanezzel a névvel.'}</p>
    <textarea class="copybox" readonly rows="8" aria-label="A fájl tartalma">${esc(text)}</textarea>
    <div class="row">
      ${isCsv ? '<button type="button" class="btn" data-cp="tab">📋 Másolás táblázatba</button>' : ''}
      <button type="button" class="btn${isCsv ? ' sec' : ''}" data-cp="raw">📋 Másolás szövegként</button>
      ${!isEmbedded() ? `<a class="btn sec" href="${esc(url)}" download="${esc(name)}" data-direct>⬇ Letöltés</a>` : canDownload() ? '<button type="button" class="btn sec" data-dl>⬇ Letöltés</button>' : ''}
      <button type="button" class="btn sec" data-close>Bezárás</button>
    </div>`);
  m.el.querySelectorAll('[data-cp]').forEach(b => b.addEventListener('click', async () => {
    const t = b.dataset.cp === 'tab' ? text.replace(/;/g, '\t') : text;
    if (await copyText(t, name)) toast('Vágólapra másolva!');
  }));
  m.el.querySelector('[data-dl]')?.addEventListener('click', async () => {
    try { await download(name, raw); toast('Fájl letöltve!'); } catch (e) { toast(downloadErrorText(e)); }
  });
}

export function wordCount(s) { return (String(s).trim().match(/[^\s]+/g) || []).length; }

// Angol felolvasás (Web Speech API), ha a böngésző támogatja
export function canSpeak() { return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window; }
export function speak(text, { lang = 'en-GB', rate = 0.92, onend } = {}) {
  if (!canSpeak()) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = rate;
  const voices = synth.getVoices();
  const v = voices.find(v => v.lang === lang) || voices.find(v => v.lang && v.lang.startsWith(lang.slice(0, 2)));
  if (v) u.voice = v;
  if (onend) u.onend = onend;
  synth.speak(u);
  return true;
}
export function stopSpeak() { if (canSpeak()) window.speechSynthesis.cancel(); }
