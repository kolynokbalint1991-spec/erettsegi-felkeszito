// Belépési pont: betöltés, útvonalválasztás (hash alapú – GitHub Pages alútvonalon is működik), navigáció.
import { load, S, save, storageAvailable, requestPersist } from './store.js';
import { loadAll } from './content.js';
import { mascotHead } from './mascot.js';
import { $, $$, esc, speak, renderMath, toast, showFile, initDownloads } from './util.js';
import { streak, xpLevel, dueMistakes } from './engine.js';
import * as V from './views/index.js';
import { isUnlocked, showLock } from './lock.js';

const NAV = [
  { sec: 'Tanulás' },
  { href: '#/', ico: '🏠', label: 'Főoldal', bottom: true },
  { href: '#/targyak', ico: '📚', label: 'Tantárgyak', bottom: true },
  { href: '#/terv', ico: '🗓️', label: 'Tanulási terv' },
  { href: '#/napi', ico: '🎯', label: 'Napi kihívás', bottom: true },
  { sec: 'Gyakorlás' },
  { href: '#/hibafuzet', ico: '🩹', label: 'Hibafüzet', bottom: true },
  { href: '#/ismetles', ico: '🃏', label: 'Gyors ismétlés' },
  { href: '#/proba', ico: '📝', label: 'Próbaérettségi' },
  { href: '#/szobeli', ico: '🎤', label: 'Szóbeli felkészülés' },
  { href: '#/idovonal', ico: '⏳', label: 'Történelmi idővonal' },
  { sec: 'Én' },
  { href: '#/haladas', ico: '🌸', label: 'Haladás és jelvények' },
  { href: '#/beallitasok', ico: '⚙️', label: 'Beállítások, mentés' },
  { href: '#/forrasok', ico: 'ℹ️', label: 'Vizsgainfó és források' },
  { href: '#/menu', ico: '☰', label: 'Továbbiak', bottom: true, only: 'bottom' },
];

function buildNav() {
  $('#sidenav').innerHTML = NAV.filter(n => n.only !== 'bottom').map(n => n.sec ? `<div class="navsec">${n.sec}</div>` : `<a href="${n.href}"><span class="nav-ico" aria-hidden="true">${n.ico}</span>${n.label}${n.href === '#/hibafuzet' ? ' <span data-mcount></span>' : ''}</a>`).join('');
  $('#bottomnav').innerHTML = NAV.filter(n => n.bottom).map(n => `<a href="${n.href}"><span class="nav-ico" aria-hidden="true">${n.ico}</span>${n.label === 'Tanulási terv' ? 'Terv' : n.label.split(' ')[0]}</a>`).join('');
  $('#brand-dog').innerHTML = mascotHead();
}
export function refreshChrome() {
  const s = S(); const lv = xpLevel();
  const st = streak();
  $('#topbar-stats').innerHTML = `<span class="chip" title="Tapasztalati szint">🌟 ${lv.lvl}. szint</span><span class="chip opt" title="Összes tapasztalati pont">${s.xp} XP</span><span class="chip" title="Tanulási sorozat (napok)">🔥 ${st}</span>`;
  const dm = dueMistakes().length;
  $$('[data-mcount]').forEach(e => e.innerHTML = dm ? `<span class="tag">${dm}</span>` : '');
}
function setActive(hash) {
  const base = '#/' + (hash.split('/')[1] || '');
  $$('#sidenav a, #bottomnav a').forEach(a => {
    const h = a.getAttribute('href');
    a.classList.toggle('active', h === base || (h === '#/' && base === '#/'));
    if (a.classList.contains('active')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

const ROUTES = [
  [/^#\/?$/, V.home],
  [/^#\/kezdes$/, V.onboarding],
  [/^#\/targyak$/, V.subjects],
  [/^#\/targy\/(\w+)$/, V.subject],
  [/^#\/lecke\/(\w+)\/([\w-]+)$/, V.lesson],
  [/^#\/gyakorlas\/(\w+)\/([\w-]+)\/(segitett|onallo)$/, V.practice],
  [/^#\/diagnosztika\/(\w+)$/, V.diagnostic],
  [/^#\/napi$/, V.daily],
  [/^#\/hibafuzet$/, V.mistakes],
  [/^#\/hibafuzet\/ismetles(?:\?.*)?$/, V.mistakeReview],
  [/^#\/ismetles$/, V.reviewHome],
  [/^#\/ismetles\/(\w+)(?:\/([\w-]+))?$/, V.flashcards],
  [/^#\/kepletek$/, V.formulas],
  [/^#\/proba$/, V.examHome],
  [/^#\/proba\/(\w+)$/, V.examIntro],
  [/^#\/proba\/(\w+)\/vizsga$/, V.examRun],
  [/^#\/proba\/eredmeny\/([\w-]+)$/, V.examResult],
  [/^#\/szobeli$/, V.oralHome],
  [/^#\/szobeli\/(\w+)$/, V.oralSubject],
  [/^#\/szobeli\/(\w+)\/([\w-]+)$/, V.oralItem],
  [/^#\/terv$/, V.planner],
  [/^#\/haladas$/, V.progress],
  [/^#\/beallitasok$/, V.settings],
  [/^#\/forrasok$/, V.sources],
  [/^#\/idovonal$/, V.timeline],
  [/^#\/menu$/, V.menu],
  [/^#\/(?:esszek|feladatok)\/(\w+)(?:\?t=([\w-]+))?$/, V.essays],
];

let cleanup = null;
async function route() {
  const hash = location.hash || '#/';
  const main = $('#main');
  if (cleanup) { try { cleanup(); } catch { } cleanup = null; }
  window.speechSynthesis && window.speechSynthesis.cancel();
  const s = S();
  if (!s.profile.setupDone && !/^#\/(kezdes|forrasok|beallitasok)/.test(hash)) { location.replace('#/kezdes'); return; }
  let found = null, m = null;
  for (const [re, fn] of ROUTES) { m = hash.match(re); if (m) { found = fn; break; } }
  setActive(hash);
  main.innerHTML = '';
  if (!found) { main.innerHTML = `<div class="card center"><h1>Ez az oldal nem található</h1><p>Lehet, hogy elírás van a címben.</p><a class="btn" href="#/">Vissza a főoldalra</a></div>`; return; }
  try {
    const r = await found(main, ...m.slice(1).map(x => x && decodeURIComponent(x)));
    if (typeof r === 'function') cleanup = r;
  } catch (e) {
    console.error(e);
    main.innerHTML = `<div class="card"><h1>Hoppá, valami hiba történt</h1><p>Ne aggódj, a haladásod el van mentve. Próbáld újra, vagy menj vissza a főoldalra.</p><p class="small muted">${esc(e.message)}</p><a class="btn" href="#/">Főoldal</a></div>`;
  }
  renderMath(main);
  refreshChrome();
  s.last = hash; save();
  if (!hash.includes('/vizsga')) window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
}

// felolvasás gomb (angol szavak) – eseménydelegálással
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-speak]');
  if (b) { e.preventDefault(); if (!speak(b.dataset.speak)) toast('A böngésződ nem támogatja a felolvasást.'); }
});
// gyakorlati forrásfájlok: előnézet + letöltés + másolás (a letöltés beágyazva le lehet tiltva)
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="assets/files/"]');
  if (!a || a.hasAttribute('data-direct') || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  e.preventDefault();
  showFile(a.getAttribute('href'));
});

async function start() {
  initDownloads();
  load();
  if (!storageAvailable()) setTimeout(() => toast('Figyelem: a böngésző nem engedi a mentést (pl. privát mód). A haladásod nem marad meg.', 6000), 800);
  buildNav();
  if (!isUnlocked()) await showLock($('#main'));
  await loadAll();
  if (S().profile.setupDone) requestPersist();
  window.__appStarted = true;
  window.addEventListener('hashchange', route);
  await route();
  // Some embedding contexts (sandboxed frames) forbid service workers and may even throw on access.
  try {
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      navigator.serviceWorker.register('sw.js').catch(e => console.warn('SW', e));
    }
  } catch (e) { console.warn('SW', e); }
}
start().catch(e => {
  console.error(e);
  $('#main').innerHTML = `<div class="card"><h1>Nem sikerült betölteni</h1><p>Kérlek, frissítsd az oldalt. Ha a hiba megmarad, próbáld meg egy másik böngészővel.</p><p class="small muted">${esc(e.message)}</p></div>`;
});
