// Service worker: offline működés. Minden útvonal relatív, így a GitHub Pages alútvonalán (/repo-nev/) is működik.
// A VERSION és a PRECACHE lista automatikusan frissül: node tools/update-sw.mjs (a validátor ellenőrzi, hogy naprakész-e).
// @precache-start
const VERSION = '56ce3c048c36';
const PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/app.css',
  'js/app.js',
  'js/content.js',
  'js/diagrams.js',
  'js/engine.js',
  'js/lock.js',
  'js/mascot.js',
  'js/md.js',
  'js/planner.js',
  'js/question.js',
  'js/store.js',
  'js/util.js',
  'js/views/common.js',
  'js/views/exam.js',
  'js/views/home.js',
  'js/views/index.js',
  'js/views/learn.js',
  'js/views/me.js',
  'js/views/oral.js',
  'js/views/review.js',
  'data/ang.js',
  'data/dig.js',
  'data/mag.js',
  'data/mat-gen.js',
  'data/mat.js',
  'data/official.js',
  'data/tor.js',
  'vendor/fonts/nunito-latin-400-normal.woff2',
  'vendor/fonts/nunito-latin-600-normal.woff2',
  'vendor/fonts/nunito-latin-700-normal.woff2',
  'vendor/fonts/nunito-latin-800-normal.woff2',
  'vendor/fonts/nunito-latin-ext-400-normal.woff2',
  'vendor/fonts/nunito-latin-ext-600-normal.woff2',
  'vendor/fonts/nunito-latin-ext-700-normal.woff2',
  'vendor/fonts/nunito-latin-ext-800-normal.woff2',
  'vendor/katex/auto-render.min.js',
  'vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  'vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  'vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  'vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  'vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  'vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  'vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  'vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  'vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  'vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2',
  'vendor/katex/katex.min.css',
  'vendor/katex/katex.min.js',
  'assets/files/kolcsonzesek.csv',
  'assets/files/konyvek.csv',
  'assets/files/lepesek.txt',
  'assets/files/olvasotabor-nyers.txt',
  'assets/files/suti-vasar.csv',
  'assets/icons/apple-touch-icon.png',
  'assets/icons/favicon.svg',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png',
  'assets/icons/icon.svg',
];
// @precache-end

const CACHE = 'erettsegi-' + VERSION;
const scopeURL = (p) => new URL(p, self.registration.scope).href;

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // cache: 'reload' – ne a böngésző HTTP-gyorsítótárából töltsük az új verziót
    await Promise.all(PRECACHE.map(async (p) => {
      const res = await fetch(new Request(scopeURL(p), { cache: 'reload' }));
      if (!res.ok) throw new Error(`${p}: ${res.status}`);
      await cache.put(scopeURL(p), res);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('erettsegi-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Oldalbetöltés: előbb hálózat (friss verzió), offline esetén a tárolt index.html (hash-alapú útvonalak miatt mindig ez kell).
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        return res;
      } catch {
        const cache = await caches.open(CACHE);
        return (await cache.match(scopeURL('index.html'))) || (await cache.match(scopeURL('./'))) || Response.error();
      }
    })());
    return;
  }

  // Minden más: előbb a gyorsítótár, ha nincs benne, hálózat (és eltároljuk).
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok && res.type === 'basic') cache.put(req, res.clone());
    return res;
  })());
});
