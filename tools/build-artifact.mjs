// Builds a copy of the app for hosting as a Claude artifact (claude.ai link) into _artifact/.
// Differences from the GitHub Pages build:
//  - KaTeX is loaded from cdn.jsdelivr.net (same npm release, pinned, with SRI hashes) and Nunito
//    from Google Fonts, because the artifact host only serves the app's own files and these CDNs;
//  - no web app manifest and no service worker (the artifact frame does not allow them; app.js
//    already skips the service worker safely).
// Usage: node tools/build-artifact.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '_artifact');
const KATEX = 'https://cdn.jsdelivr.net/npm/katex@0.16.47/dist';
// sha384 of the files in the katex@0.16.47 npm package (dist/). katex.min.js and auto-render.min.js
// are byte-identical to vendor/katex; the CSS is the unmodified upstream file.
const SRI = {
  css: 'sha384-nH0MfJ44wi1dd7w6jinlyBgljjS8EJAh2JBoRad8a3VDw2K69vfaaqm4WnR+gXtA',
  js: 'sha384-CwjPRVHTvLiMBFjEoij+QZViMV5rhTOIp7CJzl24JEqpRDA1sJFHVXXLURktbYYp',
  auto: 'sha384-bjyGPfbij8/NDKJhSGZNP/khQVgtHUE5exjm4Ydllo42FwIgYsdLO2lXGmRBf5Mz',
};

function replaceOnce(s, from, to, what) {
  if (!s.includes(from)) throw new Error(`build-artifact: nem található: ${what}`);
  return s.replace(from, to);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const dir of ['js', 'data', 'assets']) fs.cpSync(path.join(ROOT, dir), path.join(OUT, dir), { recursive: true });

let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
html = replaceOnce(html, '<link rel="manifest" href="manifest.webmanifest">\n', '', 'manifest link');
html = replaceOnce(html, '<link rel="stylesheet" href="vendor/katex/katex.min.css">',
  `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap">\n` +
  `<link rel="stylesheet" href="${KATEX}/katex.min.css" integrity="${SRI.css}" crossorigin="anonymous">`, 'KaTeX CSS');
html = replaceOnce(html, '<script src="vendor/katex/katex.min.js" defer></script>',
  `<script src="${KATEX}/katex.min.js" integrity="${SRI.js}" crossorigin="anonymous" defer></script>`, 'KaTeX JS');
html = replaceOnce(html, '<script src="vendor/katex/auto-render.min.js" defer></script>',
  `<script src="${KATEX}/contrib/auto-render.min.js" integrity="${SRI.auto}" crossorigin="anonymous" defer></script>`, 'auto-render');
fs.writeFileSync(path.join(OUT, 'index.html'), html);

fs.mkdirSync(path.join(OUT, 'css'));
let css = fs.readFileSync(path.join(ROOT, 'css', 'app.css'), 'utf8');
const before = css.length;
css = css.split('\n').filter(l => !(l.startsWith('@font-face') && l.includes('vendor/fonts/'))).join('\n');
if (css.length === before) throw new Error('build-artifact: nem találtam a betűtípus-deklarációkat');
fs.writeFileSync(path.join(OUT, 'css', 'app.css'), css);

// Nothing may still point into vendor/ or at the service worker / manifest.
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? walk(p) : files.push(p); } })(OUT);
for (const f of files) {
  if (!/\.(html|css|js)$/.test(f)) continue;
  const t = fs.readFileSync(f, 'utf8');
  if (/vendor\//.test(t)) throw new Error(`build-artifact: vendor/ hivatkozás maradt: ${path.relative(OUT, f)}`);
}
console.log(`_artifact/ kész: ${files.length} fájl.`);
