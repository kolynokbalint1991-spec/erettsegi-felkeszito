// Jelszó beállítása / kikapcsolása a zárolóképernyőhöz.
// Használat:  node tools/set-password.mjs <új jelszó>   – a js/lock.js-be a jelszó SHA-256 lenyomata kerül (a jelszó maga nem)
//             node tools/set-password.mjs --off         – jelszavas védelem kikapcsolása
// Utána: node tools/update-sw.mjs (az offline gyorsítótár frissítése), majd commit és push.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window ??= { addEventListener() {} };
globalThis.document ??= { addEventListener() {} };
const { passwordHash, LOCK } = await import(pathToFileURL(join(root, 'js/lock.js')).href);

const arg = process.argv[2];
if (!arg) { console.error('Használat: node tools/set-password.mjs <jelszó> | --off'); process.exit(1); }
const off = arg === '--off';
const cfg = off
  ? { enabled: false, hash: LOCK.hash, numeric: LOCK.numeric }
  : { enabled: true, hash: passwordHash(arg), numeric: /^\d+$/.test(arg.trim()) };
const line = `export const LOCK = { enabled: ${cfg.enabled}, hash: '${cfg.hash}', numeric: ${cfg.numeric} };`;
const p = join(root, 'js/lock.js');
const src = readFileSync(p, 'utf8');
const next = src.replace(/(\/\/ @lock-start\n)[^\n]*(\n\/\/ @lock-end)/, `$1${line}$2`);
if (next === src && !src.includes(line)) { console.error('Nem találom a @lock-start/@lock-end jelölést a js/lock.js-ben.'); process.exit(1); }
writeFileSync(p, next);
console.log(off ? 'Jelszavas védelem kikapcsolva.' : 'Új jelszó beállítva (a fájlban csak a lenyomata szerepel).');
console.log('Ne felejtsd el: node tools/update-sw.mjs, majd commit és push.');
