// Tanulási motor: válaszellenőrzés, ismétlési ütemezés (spaced repetition), témakör-elsajátítás,
// hibafüzet, tapasztalati pontok, jelvények, ajánlások. Szabályalapú – nem használ fizetős AI-t.
import { S, save } from './store.js';
import { dayKey, addDays, daysBetween, weekday, norm, deaccent, parseNum, rng, hashStr, shuffle, randomSeed } from './util.js';
import { subj, allSubjects, topic, question, questionsOf, gensForTopic, genQuestion, practiceable, topicOf } from './content.js';

export const LEVELS = ['Új', 'Ismerkedés', 'Gyakorlás', 'Jól megy', 'Mesterszint'];
const SRS = [0, 1, 3, 7, 16, 35];

// ---------- Válaszellenőrzés ----------
export function check(q, resp) {
  switch (q.type) {
    case 'mc': case 'tf': return { ok: resp === q.a, score: resp === q.a ? 1 : 0 };
    case 'multi': {
      const want = new Set(q.a), got = new Set(resp || []);
      const ok = want.size === got.size && [...want].every(x => got.has(x));
      let part = 0; want.forEach(x => got.has(x) && part++); got.forEach(x => !want.has(x) && part--);
      return { ok, score: ok ? 1 : Math.max(0, part / want.size) };
    }
    case 'num': {
      const v = parseNum(resp);
      if (isNaN(v)) return { ok: false, score: 0, empty: String(resp ?? '').trim() === '', invalid: String(resp ?? '').trim() !== '' };
      const targets = Array.isArray(q.a) ? q.a : [q.a];
      const ok = targets.some(t => Math.abs(v - t) <= Math.max(q.tol ?? 0.011, (q.rtol || 0) * Math.abs(t)));
      return { ok, score: ok ? 1 : 0 };
    }
    case 'text': {
      const r = norm(resp);
      if (!r) return { ok: false, score: 0, empty: true };
      const acc = q.a.map(norm);
      if (acc.includes(r)) return { ok: true, score: 1 };
      const ra = deaccent(r);
      if (acc.map(deaccent).includes(ra)) return { ok: true, score: 1, accentNote: true };
      return { ok: false, score: 0 };
    }
    case 'order': {
      const ok = Array.isArray(resp) && resp.every((v, i) => v === i);
      let right = 0; (resp || []).forEach((v, i) => v === i && right++);
      return { ok, score: ok ? 1 : right / q.items.length };
    }
    case 'match': {
      const n = q.pairs.length; let right = 0;
      (resp || []).forEach((v, i) => v === i && right++);
      return { ok: right === n, score: right / n, right };
    }
    case 'cloze': {
      const res = q.a.map((accs, i) => {
        const r = norm((resp || [])[i]);
        const A = accs.map(norm);
        return A.includes(r) || A.map(deaccent).includes(deaccent(r));
      });
      const right = res.filter(Boolean).length;
      return { ok: right === q.a.length, score: right / q.a.length, each: res };
    }
    default: return { ok: false, score: 0 };
  }
}

// ---------- Állapot segédfüggvények ----------
const st = () => S();
function qStat(id) { const s = st(); return (s.q[id] ||= { n: 0, ok: 0, box: 0, due: null, last: null, wrong: 0 }); }
function tStat(sid, tid) { const s = st(); return (s.topics[`${sid}/${tid}`] ||= { hist: [], lessonRead: null }); }
export function topicStat(sid, tid) { return st().topics[`${sid}/${tid}`] || { hist: [], lessonRead: null }; }
function dayStat(k = dayKey()) { const s = st(); return (s.days[k] ||= { answered: 0, correct: 0, indep: 0, xp: 0, minutes: 0, done: [], activities: [] }); }
export function today() { return dayStat(); }

// ---------- Tapasztalati pont ----------
export function addXP(x, why) {
  const s = st(); s.xp += x; dayStat().xp += x;
  s.xpLog.push({ d: dayKey(), x, why });
  return x;
}
export function xpLevel(xp = st().xp) {
  // szintenként növekvő pontigény: 100, 150, 200...
  let lvl = 1, need = 100, acc = 0;
  while (xp >= acc + need) { acc += need; lvl++; need += 50; }
  return { lvl, into: xp - acc, need };
}

// ---------- Válasz rögzítése ----------
// opt: { assisted: bool (segítséget kért), mode, exam: bool }
export function record(q, result, opt = {}) {
  const s = st(); const k = dayKey();
  const qs = qStat(q.id);
  const indep = !opt.assisted;
  qs.n++; qs.last = k;
  const ok = result.ok;
  if (ok) qs.ok++; else qs.wrong++;
  // ismétlési doboz
  if (!opt.exam) {
    if (ok && indep) { qs.box = Math.min(5, (qs.box || 0) + 1); qs.due = addDays(k, SRS[qs.box]); }
    else if (ok) { qs.box = Math.max(1, qs.box || 0); qs.due = addDays(k, 1); }
    else { qs.box = 0; qs.due = addDays(k, 1); }
  }
  // témakör-történet
  const tid = q.tid;
  let before = null, after = null;
  if (tid) {
    const ts = tStat(q.sid, tid);
    before = masteryLevel(q.sid, tid);
    ts.hist.push({ t: k, ok: ok ? 1 : 0, i: indep ? 1 : 0, d: q.d || 1, s: Math.round((result.score || 0) * 100) / 100 });
    if (ts.hist.length > 40) ts.hist = ts.hist.slice(-40);
    after = masteryLevel(q.sid, tid);
  }
  // hibafüzet
  const mk = q.gen ? `gen:${q.gen}:${q.seed}` : q.id;
  if (!ok) {
    const m = s.mistakes[mk] ||= { id: mk, sid: q.sid, tid, first: k, count: 0, fixed: false, okSince: 0 };
    m.count++; m.last = k; m.fixed = false; m.okSince = 0;
  } else if (s.mistakes[mk] && !s.mistakes[mk].fixed) {
    const m = s.mistakes[mk];
    if (indep && m.last !== k) { m.okSince = (m.okSince || 0) + 1; m.lastOk = k; }
    if (m.okSince >= 2) { m.fixed = true; m.fixedOn = k; addXP(15, 'Hiba kijavítva'); }
  }
  // napi statisztika
  const d = dayStat(k); d.answered++; if (ok) d.correct++; if (ok && indep) d.indep++;
  // pontok: a megértést és az erőfeszítést jutalmazzuk, nem csak a mennyiséget
  let xp = 0;
  if (ok && indep) xp += 6 + 3 * ((q.d || 1) - 1);
  else if (ok) xp += 3;
  else xp += 1; // a próbálkozás is számít
  if (opt.readExplanation) xp += 1;
  addXP(xp, ok ? 'Helyes válasz' : 'Próbálkozás');
  let levelUp = null;
  if (after != null && after > before) { levelUp = { sid: q.sid, tid, level: after }; addXP(25 * after, `Szintlépés: ${LEVELS[after]}`); }
  const badges = checkBadges();
  save();
  return { xp, levelUp, badges };
}

export function markActivity(kind, sid, tid, extra = {}) {
  const d = dayStat();
  d.activities.push({ kind, sid, tid, ...extra });
  if (d.activities.length > 80) d.activities = d.activities.slice(-80);
  save();
}

export function lessonRead(sid, tid) {
  const ts = tStat(sid, tid);
  const first = !ts.lessonRead;
  ts.lessonRead = dayKey(); ts.lessonCount = (ts.lessonCount || 0) + 1;
  if (first) addXP(20, 'Lecke elolvasva');
  markActivity('lesson', sid, tid);
  checkBadges(); save();
  return first;
}

// ---------- Elsajátítási szint ----------
// Egy helyes válasz NEM jelent elsajátítást: ismételt, önálló, több napon át tartó sikeresség kell.
export function masteryLevel(sid, tid) {
  const ts = topicStat(sid, tid); const h = ts.hist;
  if (!h.length) return 0;
  const indepOk = h.filter(x => x.ok && x.i);
  const days = new Set(indepOk.map(x => x.t)).size;
  const acc = (n) => { const r = h.slice(-n); return r.reduce((a, x) => a + (x.ok && x.i ? 1 : 0), 0) / r.length; };
  const hard = indepOk.filter(x => x.d >= 2).length;
  if (indepOk.length >= 8 && acc(10) >= 0.85 && days >= 3 && hard >= 2) return 4;
  if (indepOk.length >= 5 && acc(8) >= 0.7 && days >= 2) return 3;
  if (h.filter(x => x.ok).length >= 3) return 2;
  return 1;
}
export function struggling(sid, tid) {
  const h = topicStat(sid, tid).hist; if (h.length < 3) return false;
  const last3 = h.slice(-3); if (last3.every(x => !x.ok)) return true;
  const r = h.slice(-6); return r.length >= 4 && r.filter(x => x.ok).length / r.length < 0.4;
}
export function topicAccuracy(sid, tid, n = 10) {
  const h = topicStat(sid, tid).hist.slice(-n); if (!h.length) return null;
  return h.reduce((a, x) => a + (x.s ?? x.ok), 0) / h.length;
}

// Tantárgyi haladás: a témakörök elsajátítási szintjeinek súlyozott átlaga (0..1)
export function subjectProgress(sid) {
  const s = subj(sid); if (!s) return 0;
  let tot = 0, got = 0;
  s.topics.forEach(t => { const w = t.w || 1; tot += 4 * w; got += masteryLevel(sid, t.id) * w; });
  return tot ? got / tot : 0;
}

// Becsült vizsgaeredmény – csak akkor, ha van elég adat. Mindig BECSLÉS.
export function estimate(sid) {
  const s = subj(sid);
  const lastMock = [...st().exams].reverse().find(e => e.sid === sid && e.finished);
  let answered = 0, wsum = 0, psum = 0, covered = 0;
  s.topics.forEach(t => {
    const h = topicStat(sid, t.id).hist; const w = t.w || 1;
    answered += h.length; wsum += w;
    if (h.length) { covered += w; const acc = topicAccuracy(sid, t.id, 12); const lv = masteryLevel(sid, t.id); psum += w * Math.min(1, acc * (0.75 + 0.06 * lv)); }
  });
  if (answered < 15 && !lastMock) return { enough: false, answered };
  const coverage = covered / wsum;
  let pct = Math.round(100 * psum / wsum); // a nem gyakorolt témakörök 0-val számítanak
  let basis = 'gyakorlás';
  if (lastMock) { pct = Math.round(0.6 * lastMock.pct + 0.4 * pct); basis = 'próbaérettségi + gyakorlás'; }
  return { enough: true, pct, grade: gradeFromPct(pct), coverage, basis, answered };
}
export function gradeFromPct(p) { return p >= 80 ? 5 : p >= 60 ? 4 : p >= 40 ? 3 : p >= 25 ? 2 : 1; }
export const GRADE_NAMES = { 5: 'jeles (5)', 4: 'jó (4)', 3: 'közepes (3)', 2: 'elégséges (2)', 1: 'elégtelen (1)' };

// ---------- Ismétlés és hibafüzet ----------
export function dueMistakes(sid = null) {
  const s = st(); const k = dayKey();
  return Object.values(s.mistakes).filter(m => !m.fixed && (!sid || m.sid === sid)).filter(m => {
    const qs = s.q[m.id]; return !qs || !qs.due || qs.due <= k;
  });
}
export function openMistakes(sid = null) { return Object.values(st().mistakes).filter(m => !m.fixed && (!sid || m.sid === sid)); }
export function fixedMistakes() { return Object.values(st().mistakes).filter(m => m.fixed); }
export function dueReviews(sid = null, limit = 30) {
  const s = st(); const k = dayKey();
  return Object.entries(s.q).filter(([id, q]) => q.due && q.due <= k && q.box > 0 && !id.startsWith('gen:'))
    .map(([id]) => question(id)).filter(q => q && (!sid || q.sid === sid) && practiceable(q)).slice(0, limit);
}

// Hiányzó alapok felderítése: témakörönként a hibák száma + előfeltételek
export function gapAnalysis(sid = null) {
  const res = [];
  allSubjects().filter(s => !sid || s.id === sid).forEach(s => s.topics.forEach(t => {
    const open = openMistakes(s.id).filter(m => m.tid === t.id).length;
    const acc = topicAccuracy(s.id, t.id);
    const str = struggling(s.id, t.id);
    if (open || str || (acc != null && acc < 0.6)) {
      const pre = (t.prereq || []).map(p => topic(s.id, p)).filter(Boolean).filter(p => masteryLevel(s.id, p.id) < 3);
      res.push({ sid: s.id, tid: t.id, title: t.title, open, acc, struggling: str, weakPrereq: pre });
    }
  }));
  return res.sort((a, b) => (b.struggling - a.struggling) || (b.open - a.open) || ((a.acc ?? 1) - (b.acc ?? 1)));
}

// ---------- Kérdésválasztás egy gyakorló körhöz ----------
// Adaptív nehézség: ha nehezen megy, könnyebb feladatok; ha jól, nehezebbek.
export function pickQuestions(sid, tid, n = 8, opts = {}) {
  const pool = (tid ? questionsOf(sid, tid) : questionsOf(sid)).filter(practiceable);
  const lv = tid ? masteryLevel(sid, tid) : 2;
  const str = tid ? struggling(sid, tid) : false;
  const target = str ? 1 : lv <= 1 ? 1 : lv === 2 ? 2 : 3;
  const s = st(); const k = dayKey();
  const scored = pool.map(q => {
    const qs = s.q[q.id];
    let sc = Math.random() * 0.8;
    sc -= Math.abs((q.d || 1) - target) * 0.9;
    if (!qs) sc += 0.6; // új kérdés
    else if (qs.due && qs.due <= k) sc += 0.9; // esedékes ismétlés
    else if (qs.last === k) sc -= 1.5; // ma már volt
    if (opts.exclude && opts.exclude.has(q.id)) sc -= 5;
    return { q, sc };
  }).sort((a, b) => b.sc - a.sc);
  let list = scored.slice(0, n).map(x => x.q);
  // matematikánál generált feladatokkal egészítjük ki (végtelen gyakorlási lehetőség)
  if (sid === 'mat') {
    const gens = tid ? gensForTopic(sid, tid) : [];
    const want = tid ? Math.max(Math.ceil(n * 0.4), n - list.length) : 0;
    const gq = [];
    for (let i = 0; i < want && gens.length; i++) {
      const g = gens[i % gens.length];
      const q = genQuestion(g, randomSeed());
      if (q && (!str || (q.d || 1) <= 2)) gq.push(q); else if (q && gq.length < 1) gq.push(q);
    }
    list = list.slice(0, Math.max(0, n - gq.length)).concat(gq);
  }
  return opts.keepOrder ? list : interleave(list);
}
function interleave(list) {
  // könnyebbtől a nehezebb felé, de vegyesen (interleaving)
  return list.sort((a, b) => (a.d || 1) - (b.d || 1) + (Math.random() - 0.5) * 0.9);
}
// Hasonló feladat: ugyanabból az altémából / generátorból
export function similarQuestion(q, exclude = new Set()) {
  if (q.gen) return genQuestion(q.gen, randomSeed());
  if (q.rel && q.rel.length) {
    const r = q.rel.map(question).filter(x => x && !exclude.has(x.id) && x.id !== q.id && practiceable(x));
    if (r.length) return r[Math.floor(Math.random() * r.length)];
  }
  const pool = questionsOf(q.sid, q.tid).filter(x => x.id !== q.id && !exclude.has(x.id) && practiceable(x));
  const same = pool.filter(x => x.st && x.st === q.st);
  const cand = same.length ? same : pool;
  if (q.sid === 'mat') { const g = gensForTopic(q.sid, q.tid); if (g.length && (!cand.length || Math.random() < 0.5)) return genQuestion(g[Math.floor(Math.random() * g.length)], randomSeed()); }
  if (!cand.length) return null;
  const easier = cand.filter(x => (x.d || 1) <= (q.d || 1));
  const c = easier.length ? easier : cand;
  return c[Math.floor(Math.random() * c.length)];
}

// ---------- Diagnosztika ----------
export function diagnosticSet(sid) {
  const s = subj(sid);
  const out = [];
  s.topics.forEach(t => {
    const pool = (t.q || []).filter(q => practiceable(q) && (q.d || 1) <= 2);
    if (pool.length) out.push(pool[Math.floor(Math.random() * pool.length)]);
    else if (sid === 'mat') { const g = gensForTopic(sid, t.id); if (g.length) out.push(genQuestion(g[0], randomSeed())); }
  });
  return out.slice(0, 14);
}

// ---------- Napi kihívás ----------
export function dailyChallenge() {
  const s = st(); const k = dayKey();
  if (s.daily[k]) return s.daily[k];
  const r = rng(hashStr(k + (s.created || '')));
  const subs = s.profile.subjects.length ? s.profile.subjects : ['mat'];
  const items = [];
  const used = new Set();
  const add = (q) => { if (q && !used.has(q.id) && practiceable(q)) { used.add(q.id); items.push(q.id); } };
  // 1) 2 esedékes hiba / ismétlés
  dueMistakes().slice(0, 2).forEach(m => add(question(m.id)));
  dueReviews(null, 6).filter(q => subs.includes(q.sid)).slice(0, 2 - Math.min(2, items.length)).forEach(add);
  // 2) gyenge témakörök
  const gaps = gapAnalysis().filter(g => subs.includes(g.sid)).slice(0, 2);
  gaps.forEach(g => { const pool = questionsOf(g.sid, g.tid).filter(q => practiceable(q) && (q.d || 1) <= 2 && !used.has(q.id)); if (pool.length) add(r.pick(pool)); });
  // 3) vegyes, több tantárgyból (interleaving), elsősorban már elkezdett témakörökből
  let guard = 0;
  while (items.length < 7 && guard++ < 60) {
    const sid = subs[Math.floor(r() * subs.length)];
    const sb = subj(sid); if (!sb) continue;
    const started = sb.topics.filter(t => topicStat(sid, t.id).hist.length || topicStat(sid, t.id).lessonRead);
    const ts = started.length && r() < 0.7 ? started : sb.topics.filter(t => (t.prio || 2) === 1);
    const t = r.pick(ts.length ? ts : sb.topics);
    if (sid === 'mat' && r() < 0.5) { const g = gensForTopic(sid, t.id); if (g.length) { add(genQuestion(r.pick(g), Math.floor(r() * 1e9))); continue; } }
    const pool = (t.q || []).filter(q => practiceable(q) && !used.has(q.id));
    if (pool.length) add(r.pick(pool));
  }
  s.daily[k] = { items, done: {}, completed: false };
  // régi napok takarítása
  Object.keys(s.daily).filter(d => daysBetween(d, k) > 14).forEach(d => delete s.daily[d]);
  save();
  return s.daily[k];
}

// ---------- Jelvények ----------
export const BADGES = [
  { id: 'first', icon: '🌱', name: 'Első lépés', desc: 'Megválaszoltad az első kérdést.', test: s => Object.keys(s.q).length >= 1 },
  { id: 'lesson1', icon: '📘', name: 'Kíváncsi elme', desc: 'Elolvastad az első leckét.', test: s => Object.values(s.topics).some(t => t.lessonRead) },
  { id: 'lessons10', icon: '📚', name: 'Könyvmoly', desc: '10 különböző leckét elolvastál.', test: s => Object.values(s.topics).filter(t => t.lessonRead).length >= 10 },
  { id: 'q50', icon: '✏️', name: 'Szorgalmas', desc: '50 kérdéssel foglalkoztál.', test: s => sumDays(s, 'answered') >= 50 },
  { id: 'q300', icon: '🏋️', name: 'Kitartó', desc: '300 kérdéssel foglalkoztál.', test: s => sumDays(s, 'answered') >= 300 },
  { id: 'fix1', icon: '🩹', name: 'Hibából tanulok', desc: 'Kijavítottál egy hibát a hibafüzetből.', test: s => Object.values(s.mistakes).some(m => m.fixed) },
  { id: 'fix20', icon: '🛠️', name: 'Hibavadász', desc: '20 hibát kijavítottál.', test: s => Object.values(s.mistakes).filter(m => m.fixed).length >= 20 },
  { id: 'lvl3', icon: '⭐', name: 'Megy ez!', desc: 'Egy témakörben elérted a „Jól megy” szintet.', test: s => anyLevel(s, 3) },
  { id: 'lvl4', icon: '🏅', name: 'Mesterszint', desc: 'Egy témakört mesterszinten tudsz.', test: s => anyLevel(s, 4) },
  { id: 'days3', icon: '🔥', name: 'Lendületben', desc: '3 különböző napon tanultál.', test: s => activeDays(s) >= 3 },
  { id: 'days15', icon: '🌸', name: 'Rendszeres', desc: '15 különböző napon tanultál.', test: s => activeDays(s) >= 15 },
  { id: 'daily', icon: '🎯', name: 'Napi kihívó', desc: 'Teljesítetted a napi kihívást.', test: s => Object.values(s.daily).some(d => d.completed) },
  { id: 'mock', icon: '📝', name: 'Vizsgázó', desc: 'Befejeztél egy próbaérettségit.', test: s => s.exams.some(e => e.finished) },
  { id: 'diag', icon: '🔍', name: 'Önismeret', desc: 'Kitöltöttél egy szintfelmérőt.', test: s => Object.keys(s.diag).length >= 1 },
  { id: 'allsubj', icon: '🌈', name: 'Sokoldalú', desc: 'Mind az öt tantárgyból gyakoroltál.', test: s => new Set(Object.keys(s.topics).filter(k => s.topics[k].hist.length).map(k => k.split('/')[0])).size >= 5 },
  { id: 'oral', icon: '🎤', name: 'Szóbeli bajnok', desc: 'Elgyakoroltál egy szóbeli tételt időre.', test: s => Object.values(s.oral).some(o => o.practiced) },
  { id: 'essay', icon: '🖋️', name: 'Tollforgató', desc: 'Megírtál és önértékeltél egy fogalmazást vagy esszét.', test: s => Object.values(s.essays).some(e => e.self != null) },
];
function sumDays(s, f) { return Object.values(s.days).reduce((a, d) => a + (d[f] || 0), 0); }
function activeDays(s) { return Object.values(s.days).filter(d => d.answered > 0 || (d.activities && d.activities.length)).length; }
function anyLevel(s, l) { return Object.keys(s.topics).some(k => { const [sid, tid] = k.split('/'); return masteryLevel(sid, tid) >= l; }); }
export function checkBadges() {
  const s = st(); const got = [];
  BADGES.forEach(b => { if (!s.badges[b.id]) { try { if (b.test(s)) { s.badges[b.id] = dayKey(); got.push(b); addXP(30, `Jelvény: ${b.name}`); } } catch { } } });
  return got;
}

// ---------- Sorozat (nem büntető) ----------
// Tanulási sorozat: egymást követő tanulónapok; a nem tanulónapnak jelölt napok nem szakítják meg.
export function streak() {
  const s = st(); let k = dayKey(); let n = 0; let guard = 0;
  const studyDays = new Set(s.profile.studyDays);
  const active = (d) => s.days[d] && (s.days[d].answered > 0 || (s.days[d].activities || []).length);
  if (!active(k)) k = addDays(k, -1); // a mai nap még nem szakítja meg
  let grace = 1; // hetente egy kimaradt nap belefér
  while (guard++ < 400) {
    if (active(k)) n++;
    else if (!studyDays.has(weekday(k))) { /* pihenőnap */ }
    else if (grace > 0) grace--;
    else break;
    k = addDays(k, -1);
    if (n % 7 === 0 && n > 0) grace = 1;
  }
  return n;
}
export function bestStreakInfo() { const s = st(); return Object.keys(s.days).length; }

// ---------- Ajánlás: mit tanuljon most? ----------
export function nextTopic(sid, focus = false) {
  const s = subj(sid);
  // 1) ha egy témakör nagyon nehezen megy: előbb az előfeltétel
  for (const t of s.topics) {
    if (struggling(sid, t.id)) {
      const weakPre = (t.prereq || []).map(p => topic(sid, p)).find(p => p && masteryLevel(sid, p.id) < 3);
      return { t: weakPre || t, reason: weakPre ? `A(z) „${t.title}” témához hiányzó alapokat erősítünk: előbb ezt nézzük át.` : 'Ez most nehezen megy – visszalépünk az egyszerűbb feladatokhoz és új magyarázatokhoz.', remedial: true, from: t };
    }
  }
  // 2) elkezdett, de még nem "Jól megy" témakör
  const started = s.topics.filter(t => { const ts = topicStat(sid, t.id); return hasPractice(sid, t.id) && (ts.lessonRead || ts.hist.length) && masteryLevel(sid, t.id) < 3; });
  if (started.length) return { t: started[0], reason: 'Folytassuk, amit elkezdtél – még néhány önálló sikeres megoldás, és meglesz!' };
  // 3) következő új témakör (előfeltételek figyelembevételével, a fontosabbak előre)
  const fresh = s.topics.filter(t => masteryLevel(sid, t.id) === 0 && !topicStat(sid, t.id).lessonRead)
    .filter(t => (t.prereq || []).every(p => masteryLevel(sid, p) >= 2 || topicStat(sid, p).lessonRead))
    .sort((a, b) => (a.prio || 2) - (b.prio || 2) || a.order - b.order);
  if (focus && fresh.some(t => t.prio === 1)) return { t: fresh.find(t => t.prio === 1), reason: 'Fókusz mód: a legfontosabb, gyakran kérdezett témakörök előre.' };
  if (fresh.length) return { t: fresh[0], reason: 'Következő új témakör a tanulási úton.' };
  // 4) ismétlés: a leggyengébb
  const weakest = s.topics.filter(t => hasPractice(sid, t.id)).sort((a, b) => masteryLevel(sid, a.id) - masteryLevel(sid, b.id))[0] || s.topics[0];
  return { t: weakest, reason: 'Minden témakört elkezdtél – most a leggyengébbet erősítjük.' };
}
// Van-e a témakörben rövid gyakorló kérdés (vagy generátor)? Ha nincs, a gyakorlás az érettségi-típusú feladatokkal megy.
export function hasPractice(sid, tid) {
  const t = topic(sid, tid);
  return !!t && ((t.q || []).some(practiceable) || gensForTopic(sid, tid).length > 0);
}
export function topicAction(sid, tid) {
  const ts = topicStat(sid, tid); const lv = masteryLevel(sid, tid);
  if (!ts.lessonRead) return { kind: 'lesson', label: 'Lecke az alapoktól', href: `#/lecke/${sid}/${tid}` };
  if (!hasPractice(sid, tid)) return { kind: 'tasks', label: 'Érettségi-típusú feladatok', href: `#/feladatok/${sid}?t=${tid}` };
  if (struggling(sid, tid) || lv <= 1) return { kind: 'assisted', label: 'Segített gyakorlás', href: `#/gyakorlas/${sid}/${tid}/segitett` };
  return { kind: 'indep', label: 'Önálló gyakorlás', href: `#/gyakorlas/${sid}/${tid}/onallo` };
}
