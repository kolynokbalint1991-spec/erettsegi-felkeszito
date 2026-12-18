// Tartalom- és szerkezetellenőrző. Futtatás: node tools/validate.mjs
// Hibánál 1-es kóddal lép ki (a GitHub Actions ilyenkor nem telepít).
// Ellenőrzi: kérdések szerkezete, egyedi azonosítók, a megadott helyes válasz tényleg helyesnek számít-e,
// pontszámok (esszék, próbaérettségi részei), képletek (KaTeX), ábrák, letölthető fájlok, generátorok,
// szóbeli tételek, a service worker naprakészsége, és hogy a kabala bundája nem rózsaszín.
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(root, p)).href);

// A böngészős modulok betöltéséhez minimális „böngésző” csonk.
const noop = () => {};
globalThis.window ??= { addEventListener: noop };
globalThis.document ??= { addEventListener: noop, visibilityState: 'visible', compatMode: 'CSS1Compat' };
const mem = new Map();
globalThis.localStorage ??= { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };

const katex = createRequire(import.meta.url)(join(root, 'vendor/katex/katex.min.js'));
const { check } = await imp('js/engine.js');
const { DIAGRAMS } = await imp('js/diagrams.js');
const { rng } = await imp('js/util.js');
const { GENERATORS } = await imp('data/mat-gen.js');

const errors = []; const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const SUBJECTS = ['mat', 'mag', 'tor', 'ang', 'dig'];
const TYPES = ['mc', 'tf', 'multi', 'num', 'text', 'order', 'match', 'cloze', 'task', 'essay'];
const PRACTICE = (q) => !['task', 'essay'].includes(q.type);

// ---------- szövegek bejárása: képletek, ábrák, fájlhivatkozások ----------
function strings(obj, path = '', out = []) {
  if (typeof obj === 'string') out.push([path, obj]);
  else if (Array.isArray(obj)) obj.forEach((v, i) => strings(v, `${path}[${i}]`, out));
  else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) strings(v, path ? `${path}.${k}` : k, out);
  return out;
}
let mathCount = 0;
function checkText(where, s) {
  // kódblokkok és kódrészletek nem matematikai szövegek
  const noCode = s.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`\n]+`/g, ' ');
  const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g; let m;
  while ((m = re.exec(noCode))) {
    mathCount++;
    try { katex.renderToString(m[1] ?? m[2], { throwOnError: true, displayMode: !!m[1] }); }
    catch (e) { err(where, `hibás képlet: ${m[0].slice(0, 60)} → ${e.message.slice(0, 120)}`); }
  }
  const rest = noCode.replace(re, '');
  if (/\$/.test(rest)) warn(where, `páratlan $ jel (képlet nincs lezárva?): …${rest.slice(Math.max(0, rest.indexOf('$') - 30), rest.indexOf('$') + 30)}…`);
  for (const line of s.split('\n')) {
    const d = line.trim().match(/^@@(\w+)\s*(\{.*\})?\s*$/);
    if (d) {
      if (!DIAGRAMS[d[1]]) err(where, `ismeretlen ábra: @@${d[1]}`);
      else { try { const svg = DIAGRAMS[d[1]](d[2] ? JSON.parse(d[2]) : {}); if (!/<svg/.test(svg)) err(where, `@@${d[1]} nem SVG-t adott`); } catch (e) { err(where, `@@${d[1]} ábra hiba: ${e.message}`); } }
    }
  }
  for (const a of s.matchAll(/assets\/[\w\-./]+\.\w+/g)) if (!existsSync(join(root, a[0]))) err(where, `hiányzó fájl: ${a[0]}`);
}

// ---------- kérdések ----------
const correctResp = (q) => {
  switch (q.type) {
    case 'mc': case 'tf': return q.a;
    case 'multi': return q.a;
    case 'num': return String(Array.isArray(q.a) ? q.a[0] : q.a).replace('.', ',');
    case 'text': return q.a[0];
    case 'order': return q.items.map((_, i) => i);
    case 'match': return q.pairs.map((_, i) => i);
    case 'cloze': return q.a.map(x => x[0]);
  }
};
function checkAnswerShape(q, where) {
  switch (q.type) {
    case 'mc': if (!Array.isArray(q.opts) || q.opts.length < 2 || !Number.isInteger(q.a) || q.a < 0 || q.a >= q.opts.length) err(where, 'mc: hibás opts/a'); else if (new Set(q.opts).size !== q.opts.length) err(where, 'mc: ismétlődő válaszlehetőség'); break;
    case 'tf': if (q.a !== 0 && q.a !== 1) err(where, 'tf: a csak 0 (igaz) vagy 1 (hamis) lehet'); break;
    case 'multi': if (!Array.isArray(q.a) || !q.a.length || q.a.some(i => i < 0 || i >= (q.opts || []).length)) err(where, 'multi: hibás a'); break;
    case 'num': if ((Array.isArray(q.a) ? q.a : [q.a]).some(v => typeof v !== 'number' || !isFinite(v))) err(where, 'num: a nem szám'); break;
    case 'text': if (!Array.isArray(q.a) || !q.a.length) err(where, 'text: a legyen nem üres tömb'); break;
    case 'order': if (!Array.isArray(q.items) || q.items.length < 2) err(where, 'order: items hiányzik'); break;
    case 'match': if (!Array.isArray(q.pairs) || q.pairs.length < 2) err(where, 'match: pairs hiányzik'); else if (new Set(q.pairs.map(p => p[1])).size !== q.pairs.length) err(where, 'match: ismétlődő jobb oldali elem'); break;
    case 'cloze': { const n = (q.text.match(/\{\{\d+\}\}/g) || []).length; if (n !== q.a.length) err(where, `cloze: ${n} hely, de ${q.a.length} válaszlista`); break; }
  }
}
function checkQuestion(q, where, ids) {
  if (!q.id) return err(where, 'nincs id');
  where = `${where} ${q.id}`;
  if (ids.has(q.id)) err(where, 'ismétlődő id'); ids.add(q.id);
  if (!TYPES.includes(q.type)) return err(where, `ismeretlen típus: ${q.type}`);
  if (q.type === 'essay') {
    for (const k of ['title', 'q', 'rubric', 'model']) if (!q[k]) err(where, `esszé: hiányzik: ${k}`);
    const sum = (q.rubric || []).reduce((a, r) => a + r.p, 0);
    if (sum !== q.pts) err(where, `esszé: a szempontok összege ${sum}, de pts = ${q.pts}`);
    if (!q.practical && !(Array.isArray(q.words) && q.words.length === 2)) warn(where, 'esszé: nincs terjedelem (words)');
    for (const f of q.files || []) if (!existsSync(join(root, f.url))) err(where, `hiányzó fájl: ${f.url}`);
    return;
  }
  if (q.type === 'task') {
    if (!Array.isArray(q.parts) || !q.parts.length) return err(where, 'task: nincs parts');
    q.parts.forEach((p, i) => {
      const w = `${where} rész ${i + 1}`;
      if (typeof p.pts !== 'number') err(w, 'nincs pts');
      if (p.type === 'mc' && !p.opts) err(w, 'mc rész opts nélkül');
      if (['mc', 'num', 'text'].includes(p.type || 'num')) {
        const pp = { type: 'num', ...p };
        checkAnswerShape(pp, w);
        const r = check(pp, correctResp(pp));
        if (!r.ok) err(w, `a megadott helyes válasz (${JSON.stringify(correctResp(pp))}) nem számít helyesnek`);
      }
      if (!p.exp && !(p.steps && p.steps.length) && !p.ans) warn(w, 'nincs magyarázat (exp/steps/ans)');
    });
    return;
  }
  checkAnswerShape(q, where);
  for (const k of ['q', 'exp', 'simple']) if (!q[k]) err(where, `hiányzik: ${k}`);
  if (!Array.isArray(q.h) || q.h.length < 2) err(where, 'legalább 2 tipp (h) kell');
  if (!Array.isArray(q.steps) || !q.steps.length) err(where, 'nincs lépésenkénti megoldás (steps)');
  if (q.d && ![1, 2, 3].includes(q.d)) err(where, `hibás nehézség: ${q.d}`);
  if (q.type === 'mc' && q.why) for (const k of Object.keys(q.why)) if (Number(k) === q.a) err(where, 'why: a helyes válaszhoz írt „miért rossz” magyarázat');
  try { const r = check(q, correctResp(q)); if (!r.ok) err(where, `a megadott helyes válasz nem számít helyesnek (${JSON.stringify(correctResp(q))})`); }
  catch (e) { err(where, `ellenőrzés hiba: ${e.message}`); }
}

// ---------- tantárgyak ----------
const allIds = new Set(); const summary = [];
for (const sid of SUBJECTS) {
  const x = (await imp(`data/${sid}.js`)).default;
  if (x.id !== sid) err(sid, `id eltérés: ${x.id}`);
  for (const k of ['name', 'intro', 'topics', 'mock']) if (!x[k]) err(sid, `hiányzik: ${k}`);
  for (const [p, s] of strings({ intro: x.intro, extras: x.extras || {}, oral: x.oral || {} })) checkText(`${sid}.${p}`, s);
  const tids = new Set(); const qById = new Map(); let prac = 0, ess = 0, flash = 0;
  for (const t of x.topics) {
    const w = `${sid}/${t.id}`;
    if (tids.has(t.id)) err(w, 'ismétlődő témakör-id'); tids.add(t.id);
    for (const k of ['title', 'lesson', 'sum', 'need', 'exam']) if (!t[k]) err(w, `témakör: hiányzik: ${k}`);
    for (const c of t.flash || []) { flash++; if (!Array.isArray(c) || c.length < 2 || !c[0] || !c[1]) err(w, 'hibás szókártya'); }
    for (const [p, s] of strings({ lesson: t.lesson, sum: t.sum, examples: t.examples || [], mistakes: t.mistakes || '', tip: t.tip || '', exam: t.exam, flash: t.flash || [] })) checkText(`${w}.${p}`, s);
    for (const q of t.q || []) {
      checkQuestion(q, w, allIds); qById.set(q.id, { ...q, tid: t.id });
      if (PRACTICE(q)) prac++; if (q.type === 'essay') ess++;
      for (const [p, s] of strings(q)) checkText(`${w}/${q.id}.${p}`, s);
    }
  }
  for (const t of x.topics) for (const p of t.prereq || []) if (!tids.has(p)) err(`${sid}/${t.id}`, `ismeretlen előfeltétel: ${p}`);
  for (const q of x.examTasks || []) {
    checkQuestion(q, `${sid}/examTasks`, allIds); qById.set(q.id, q);
    if (q.tid && !tids.has(q.tid)) err(`${sid}/${q.id}`, `ismeretlen témakör (tid): ${q.tid}`);
    for (const [p, s] of strings(q)) checkText(`${sid}/${q.id}.${p}`, s);
  }
  // próbaérettségi
  const genIds = Object.keys(GENERATORS);
  x.mock.parts.forEach((part, pi) => {
    const w = `${sid}.mock.${part.id || pi}`;
    let pts = 0; const groups = {};
    for (const it of part.items) {
      if (it.qid) { if (!qById.has(it.qid)) err(w, `ismeretlen qid: ${it.qid}`); pts += it.pts; }
      else if (it.gen) { if (!genIds.includes(it.gen)) err(w, `ismeretlen generátor: ${it.gen}`); pts += it.pts; }
      else if (it.pool) {
        const P = it.pool;
        const cand = [...qById.values()].filter(q => PRACTICE(q) && x.topics.some(t => t.id === q.tid) && (!P.topics || P.topics.includes(q.tid)) && (!P.types || P.types.includes(q.type)) && (!P.d || P.d.includes(q.d || 1)) && (!P.tag || (q.tags || []).includes(P.tag)));
        if (cand.length < it.n && !(P.gens && P.gens.length)) err(w, `a feladatkészlet túl kicsi: ${cand.length} < ${it.n}`);
        for (const g of P.gens || []) if (!genIds.includes(g)) err(w, `ismeretlen generátor: ${g}`);
        for (const t of P.topics || []) if (!tids.has(t)) err(w, `ismeretlen témakör: ${t}`);
        pts += it.n * (it.pts || 2);
      } else if (it.tasks) {
        const tp = it.tasks.map(id => { const q = qById.get(id); if (!q) { err(w, `ismeretlen feladat: ${id}`); return 0; } return q.parts ? q.parts.reduce((a, p) => a + p.pts, 0) : (it.pts || q.pts); });
        const n = it.n || it.tasks.length;
        if (it.group) { if (new Set(tp).size > 1) err(w, `a(z) ${it.group} csoport feladatai eltérő pontszámúak: ${tp}`); (groups[it.group] ||= 0); groups[it.group] += (it.need || n) * tp[0]; }
        else { if (new Set(tp).size > 1) warn(w, `a választható feladatok pontszáma eltér: ${tp}`); pts += n * tp[0]; }
      } else err(w, 'ismeretlen elem');
    }
    pts += Object.values(groups).reduce((a, b) => a + b, 0);
    if (pts !== part.points) err(w, `a részpontok összege ${pts}, de a rész ${part.points} pontos`);
    if (!part.minutes) err(w, 'nincs időkeret');
  });
  // szóbeli
  if (x.oral) {
    const o = x.oral;
    for (const it of o.items || []) for (const k of ['id', 'title', 'outline', 'answer', 'followups']) if (!it[k] || (Array.isArray(it[k]) && !it[k].length)) err(`${sid}.oral.${it.id}`, `hiányzik: ${k}`);
    if (o.rubric && !o.rubric.every(r => r.c && typeof r.p === 'number')) err(`${sid}.oral`, 'hibás értékelési szempont');
  }
  summary.push(`${sid}: ${x.topics.length} témakör, ${prac} gyakorló kérdés, ${ess} szövegalkotási/gyakorlati feladat, ${(x.examTasks || []).length} összetett feladat, ${flash} szókártya, próba: ${x.mock.parts.map(p => p.points).join('+')} pont`);
}

// ---------- generátorok ----------
let genCount = 0;
for (const [gid, g] of Object.entries(GENERATORS)) {
  for (let seed = 1; seed <= 150; seed++) {
    let q;
    try { q = g.make(rng(seed)); } catch (e) { err(`gen ${gid} #${seed}`, e.message); break; }
    genCount++;
    const w = `gen ${gid} #${seed}`;
    if (/NaN|undefined|Infinity/.test(JSON.stringify(q))) { err(w, 'NaN/undefined a feladatban'); break; }
    q.type ||= 'num';
    checkAnswerShape(q, w);
    if (!q.steps?.length || !q.exp || !q.simple || !(q.h?.length >= 2)) { err(w, 'hiányzó magyarázó mező'); break; }
    const r = check(q, correctResp(q)); if (!r.ok) { err(w, 'a helyes válasz nem számít helyesnek'); break; }
    const before = errors.length;
    for (const [p, s] of strings(q)) checkText(`${w}.${p}`, s);
    if (errors.length > before) break;
  }
}

// ---------- egyéb ----------
for (const [p, s] of strings((await imp('data/official.js')))) checkText(`official.${p}`, s);
const { buildBlock } = await imp('tools/update-sw.mjs');
const sw = readFileSync(join(root, 'sw.js'), 'utf8');
if (!sw.includes(buildBlock())) err('sw.js', 'az előtöltési lista/verzió nem naprakész – futtasd: node tools/update-sw.mjs');
for (const f of ['index.html', 'manifest.webmanifest', 'sw.js', '.nojekyll', 'assets/icons/favicon.svg', 'assets/icons/apple-touch-icon.png', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png']) if (!existsSync(join(root, f))) err('fájl', `hiányzik: ${f}`);
const man = JSON.parse(readFileSync(join(root, 'manifest.webmanifest'), 'utf8'));
for (const ic of man.icons) if (!existsSync(join(root, ic.src))) err('manifest', `hiányzó ikon: ${ic.src}`);
if (/(^|["'(\s])\/(js|css|data|assets|vendor)\//.test(readFileSync(join(root, 'index.html'), 'utf8'))) err('index.html', 'abszolút útvonal – GitHub Pages alútvonalon nem működne');

// Jelszavas védelem: ha be van kapcsolva, érvényes SHA-256 lenyomat kell (a jelszó maga ne legyen a fájlban).
{
  const { LOCK } = await imp('js/lock.js');
  if (LOCK.enabled && !/^[0-9a-f]{64}$/.test(LOCK.hash)) err('js/lock.js', 'érvénytelen jelszó-lenyomat – futtasd: node tools/set-password.mjs <jelszó>');
}

// A kabala soha nem rózsaszín: a bunda, a fül és a szem színe nem lehet rózsaszín/piros árnyalatú és telített.
const mascot = readFileSync(join(root, 'js/mascot.js'), 'utf8');
function hsl(hex) { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); const l = (mx + mn) / 2; const d = mx - mn; const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1)); let h = 0; if (d) { h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; } return { h, s, l }; }
for (const k of ['fur', 'furDark', 'furLight', 'ear']) {
  const m = mascot.match(new RegExp(`\\b${k}:\\s*'(#[0-9a-fA-F]{6})'`));
  if (!m) { err('mascot', `nem található szín: ${k}`); continue; }
  const { h, s } = hsl(m[1]);
  if (s > 0.25 || ((h > 290 || h < 20) && s > 0.12)) err('mascot', `${k} = ${m[1]} túl színes/rózsaszínes – a kutya nem lehet rózsaszín!`);
}

// ---------- eredmény ----------
console.log(summary.join('\n'));
console.log(`Generátorok: ${Object.keys(GENERATORS).length} db, ${genCount} generált feladat ellenőrizve. Képletek: ${mathCount} db.`);
if (warnings.length) { console.log(`\n⚠️  ${warnings.length} figyelmeztetés:`); warnings.slice(0, 40).forEach(w => console.log('  - ' + w)); }
if (errors.length) { console.error(`\n❌ ${errors.length} hiba:`); errors.slice(0, 80).forEach(e => console.error('  - ' + e)); process.exit(1); }
console.log('\n✅ Minden ellenőrzés sikeres.');
