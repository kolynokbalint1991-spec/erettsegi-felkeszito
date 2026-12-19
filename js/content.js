// Tartalomkezelés: a tantárgyi adatbázisok betöltése és indexelése
import { rng } from './util.js';

export const SUBJECT_LIST = [
  { id: 'mat', name: 'Matematika', icon: '📐' },
  { id: 'mag', name: 'Magyar nyelv és irodalom', icon: '📖' },
  { id: 'tor', name: 'Történelem', icon: '🏛️' },
  { id: 'ang', name: 'Angol nyelv', icon: '🇬🇧' },
  { id: 'dig', name: 'Digitális kultúra', icon: '💻' },
];

const subjects = {};
const qIndex = new Map();
const topicIndex = new Map();
let GEN = {};

export async function loadAll() {
  const mods = await Promise.all([
    import('../data/mat.js'), import('../data/mag.js'), import('../data/tor.js'), import('../data/ang.js'), import('../data/dig.js'),
    import('../data/mat-gen.js'),
  ]);
  mods.slice(0, 5).forEach(m => register(m.default));
  GEN = mods[5].GENERATORS;
  return subjects;
}

function register(sub) {
  subjects[sub.id] = sub;
  sub.topics.forEach((t, i) => {
    t.sid = sub.id; t.order = i;
    topicIndex.set(`${sub.id}/${t.id}`, t);
    (t.q || []).forEach(q => { q.sid = sub.id; q.tid = t.id; qIndex.set(q.id, q); });
  });
  // vizsgafeladatok (pl. matematika II. rész) – ezek is kérdések
  (sub.examTasks || []).forEach(q => { q.sid = sub.id; qIndex.set(q.id, q); });
}

export const subj = (sid) => subjects[sid];
export const allSubjects = () => SUBJECT_LIST.map(s => subjects[s.id]).filter(Boolean);
export const topic = (sid, tid) => topicIndex.get(`${sid}/${tid}`);
export const topicOf = (q) => topicIndex.get(`${q.sid}/${q.tid}`);

// Generált (matematika) feladat: id = gen:<generátor>:<seed>
export function genQuestion(gid, seed) {
  const g = GEN[gid];
  if (!g) return null;
  const q = g.make(rng(seed));
  q.id = `gen:${gid}:${seed}`; q.gen = gid; q.seed = seed; q.sid = g.sid || 'mat'; q.tid = g.tid;
  q.src = q.src || 'gen';
  return q;
}
export const generators = () => GEN;
export function gensForTopic(sid, tid) { return Object.keys(GEN).filter(k => GEN[k].tid === tid && (GEN[k].sid || 'mat') === sid); }

export function question(id) {
  if (id.startsWith('gen:')) { const [, gid, seed] = id.split(':'); return genQuestion(gid, Number(seed)); }
  return qIndex.get(id) || null;
}
export function questionsOf(sid, tid) {
  if (tid) { const t = topic(sid, tid); return t ? (t.q || []) : []; }
  return subj(sid).topics.flatMap(t => t.q || []);
}
export function allQuestionsCount() { return qIndex.size; }
export function practiceable(q) { return q.type !== 'essay' && q.type !== 'task'; }

// Statisztika a lefedettség oldalhoz
export function contentStats() {
  return allSubjects().map(s => ({
    id: s.id, name: s.name,
    topics: s.topics.length,
    lessons: s.topics.filter(t => t.lesson).length,
    questions: s.topics.reduce((n, t) => n + (t.q || []).length, 0),
    essays: s.topics.reduce((n, t) => n + (t.q || []).filter(q => q.type === 'essay').length, 0),
    flash: s.topics.reduce((n, t) => n + (t.flash || []).length, 0) + ((s.extras && s.extras.flash) ? s.extras.flash.length : 0),
    gens: s.id === 'mat' ? Object.keys(GEN).length : 0,
    oral: s.oral ? s.oral.items.length : 0,
    tasks: (s.examTasks || []).length,
  }));
}
