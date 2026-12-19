// Haladás mentése a böngésző helyi tárhelyére (localStorage), exportálás és importálás.
import { dayKey } from './util.js';

const KEY = 'erettsegi-felkeszito.v1';
export const OFFICIAL_DATES_2027 = { mag: '2027-05-03', mat: '2027-05-04', tor: '2027-05-05', ang: '2027-05-06', dig: '2027-05-07' };

export function freshState() {
  return {
    v: 1,
    created: dayKey(),
    profile: {
      name: '', dogName: '', setupDone: false,
      subjects: ['mat', 'mag', 'tor', 'ang', 'dig'],
      examDates: { ...OFFICIAL_DATES_2027 },
      minutesPerDay: 45,
      studyDays: [1, 2, 3, 4, 5, 6],
      level: { mat: 'kezdo', mag: 'kezdo', tor: 'kezdo', ang: 'kezdo', dig: 'kezdo' },
      target: { mat: 4, mag: 4, tor: 4, ang: 4, dig: 4 },
    },
    q: {}, topics: {}, mistakes: {}, flash: {},
    xp: 0, xpLog: [], days: {}, badges: {},
    exams: [], examInProgress: null,
    daily: {}, diag: {}, essays: {}, oral: {},
    settings: { bigText: false },
    last: null,
  };
}

let state = null;
let saveTimer = null;
let storageOk = true;

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    state = raw ? migrate(JSON.parse(raw)) : freshState();
  } catch (e) {
    console.warn('Mentés olvasása sikertelen', e);
    storageOk = false;
    state = freshState();
  }
  return state;
}
export function S() { return state || load(); }
export function storageAvailable() {
  try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return true; } catch { return false; }
}

function migrate(s) {
  const f = freshState();
  if (!s || typeof s !== 'object') return f;
  // Hiányzó mezők pótlása (újabb verziók miatt)
  for (const k of Object.keys(f)) if (s[k] === undefined) s[k] = f[k];
  for (const k of Object.keys(f.profile)) if (s.profile[k] === undefined) s.profile[k] = f.profile[k];
  for (const k of Object.keys(f.profile.examDates)) if (!s.profile.examDates[k]) s.profile.examDates[k] = f.profile.examDates[k];
  for (const k of ['level', 'target']) for (const sid of Object.keys(f.profile[k])) if (s.profile[k][sid] === undefined) s.profile[k][sid] = f.profile[k][sid];
  s.v = 1;
  return s;
}

export function save(now = false) {
  if (!state) return;
  clearTimeout(saveTimer);
  const doSave = () => {
    try {
      if (state.xpLog.length > 300) state.xpLog = state.xpLog.slice(-300);
      localStorage.setItem(KEY, JSON.stringify(state));
      storageOk = true;
    } catch (e) {
      storageOk = false;
      console.warn('Mentés sikertelen', e);
    }
  };
  if (now) doSave(); else saveTimer = setTimeout(doSave, 250);
}
export function isStorageOk() { return storageOk; }
// Megkéri a böngészőt, hogy tárhelyszűkében se törölje a mentett haladást.
// (Chrome és Safari maga dönt róla, kérdés nélkül; Firefox egyszer rákérdezhet.)
export function requestPersist() {
  try {
    const st = navigator.storage;
    if (st && st.persist && st.persisted) st.persisted().then(ok => ok || st.persist()).catch(() => {});
  } catch { /* nem támogatott vagy nem engedélyezett */ }
}
window.addEventListener('beforeunload', () => save(true));
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(true); });

export function exportData() {
  return JSON.stringify({ app: 'erettsegi-felkeszito', exported: new Date().toISOString(), data: S() }, null, 1);
}

export function importData(text) {
  let obj;
  try { obj = JSON.parse(text); } catch { throw new Error('A fájl nem olvasható: nem érvényes mentésfájl (JSON).'); }
  const data = obj && obj.app === 'erettsegi-felkeszito' ? obj.data : null;
  if (!data || typeof data !== 'object' || !data.profile || typeof data.q !== 'object') {
    throw new Error('Ez a fájl nem az Érettségi Felkészítő mentése. Válaszd ki a korábban exportált „.json” fájlt.');
  }
  state = migrate(data);
  save(true);
  return state;
}

export function resetAll() {
  state = freshState();
  save(true);
  return state;
}
