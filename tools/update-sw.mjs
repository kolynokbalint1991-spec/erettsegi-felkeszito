// A service worker előtöltési listájának és verziójának frissítése a tényleges fájlok alapján.
// Használat: node tools/update-sw.mjs        (frissíti az sw.js-t)
//            node tools/update-sw.mjs --check (csak ellenőriz; hiba, ha az sw.js nem naprakész)
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, sep } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const INCLUDE_DIRS = ['css', 'js', 'data', 'vendor', 'assets'];
const SKIP = (p) => /(^|\/)(LICENSE|README[^/]*|\.DS_Store)$/i.test(p);

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(relative(root, full).split(sep).join('/'));
  }
  return out;
}

export function precacheList() {
  const files = ['index.html', 'manifest.webmanifest'];
  for (const d of INCLUDE_DIRS) files.push(...walk(join(root, d)).filter(p => !SKIP(p)).sort());
  return files;
}

export function buildBlock() {
  const files = precacheList();
  const h = createHash('sha256');
  for (const f of files) { h.update(f); h.update(readFileSync(join(root, f))); }
  const version = h.digest('hex').slice(0, 12);
  return `// @precache-start\nconst VERSION = '${version}';\nconst PRECACHE = [\n  './',\n${files.map(f => `  '${f}',`).join('\n')}\n];\n// @precache-end`;
}

const swPath = join(root, 'sw.js');
const re = /\/\/ @precache-start[\s\S]*?\/\/ @precache-end/;

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const sw = readFileSync(swPath, 'utf8');
  const next = sw.replace(re, buildBlock());
  if (process.argv.includes('--check')) {
    if (next !== sw) { console.error('Az sw.js nem naprakész – futtasd: node tools/update-sw.mjs'); process.exit(1); }
    console.log('sw.js naprakész.');
  } else {
    writeFileSync(swPath, next);
    console.log(`sw.js frissítve (${precacheList().length} fájl).`);
  }
}
