// Személyre szabott tanulási terv: napi és heti célok, automatikus átütemezés.
import { S, save } from './store.js';
import { dayKey, addDays, daysBetween, weekday, fmtDateShort } from './util.js';
import { subj, topic } from './content.js';
import { nextTopic, topicAction, subjectProgress, masteryLevel, topicStat, dueMistakes, dailyChallenge } from './engine.js';

const LESSON_MIN = 15, PRACTICE_MIN = 15;

export function examDaysLeft(sid) {
  const d = S().profile.examDates[sid];
  return d ? daysBetween(dayKey(), d) : null;
}
export function activeSubjects() {
  const p = S().profile;
  return p.subjects.filter(sid => { const left = examDaysLeft(sid); return left == null || left >= 0; });
}
export function studyDaysUntil(dateK) {
  const p = S().profile; let n = 0; let k = dayKey();
  const days = new Set(p.studyDays);
  for (let i = 0; i < 800 && k < dateK; i++) { if (days.has(weekday(k))) n++; k = addDays(k, 1); }
  return n;
}

// Mennyi idő kell még, és mennyi van? (fókusz mód, ha kevés az idő)
export function planStatus() {
  const p = S().profile; const res = { subjects: [], focus: false };
  let need = 0, avail = Infinity;
  activeSubjects().forEach(sid => {
    const s = subj(sid); if (!s) return;
    const left = examDaysLeft(sid);
    const sd = p.examDates[sid] ? studyDaysUntil(p.examDates[sid]) : null;
    const remainingTopics = s.topics.filter(t => masteryLevel(sid, t.id) < 3);
    const n = remainingTopics.reduce((a, t) => a + (t.est || 40) * (topicStat(sid, t.id).lessonRead ? 0.6 : 1), 0);
    need += n;
    if (sd != null) avail = Math.min(avail, sd * p.minutesPerDay * 1.0);
    res.subjects.push({ sid, left, studyDays: sd, remaining: remainingTopics.length, needMin: Math.round(n) });
  });
  res.needMin = Math.round(need); res.availMin = avail === Infinity ? null : Math.round(avail);
  res.focus = res.availMin != null && res.availMin < res.needMin;
  return res;
}

function subjectPriority(sid, k) {
  const p = S().profile; const s = S();
  const prog = subjectProgress(sid);
  const left = examDaysLeft(sid) ?? 200;
  const target = (p.target[sid] || 4) / 5;
  const lvl = { kezdo: 0.35, kozepes: 0.15, halado: 0 }[p.level[sid] || 'kezdo'];
  // mikor tanulta utoljára?
  let lastDays = 7;
  for (let i = 1; i <= 7; i++) { const d = s.days[addDays(k, -i)]; if (d && (d.activities || []).some(a => a.sid === sid)) { lastDays = i; break; } }
  const urgency = left < 30 ? 1.2 : left < 90 ? 0.6 : 0.25;
  return target + (1 - prog) + urgency + lvl + lastDays * 0.18;
}

function buildPlan(k) {
  const s = S(); const p = s.profile;
  const isStudyDay = p.studyDays.includes(weekday(k));
  const budget = isStudyDay ? p.minutesPerDay : Math.min(15, p.minutesPerDay);
  const items = [];
  let used = 0;
  const push = (it) => { items.push({ id: `${it.kind}:${it.sid || ''}:${it.tid || ''}`, done: false, ...it }); used += it.min; };
  const status = planStatus();
  if (!isStudyDay) {
    push({ kind: 'flash', min: 10, icon: '🃏', title: 'Könnyű ismétlés szókártyákkal (pihenőnap – nem kötelező)', href: '#/ismetles', optional: true });
    return { items, budget, isStudyDay, focus: status.focus };
  }
  // 1) elmaradt feladatok átütemezése (az utolsó 3 napból)
  const carried = [];
  for (let i = 1; i <= 3; i++) {
    const d = s.days[addDays(k, -i)];
    if (d && d.plan) d.plan.items.filter(x => !x.done && !x.optional && !x.carried && ['lesson', 'assisted', 'indep'].includes(x.kind)).forEach(x => {
      if (!carried.find(c => c.id === x.id)) carried.push({ ...x, carried: true, done: false, note: `Átütemezve: ${fmtDateShort(addDays(k, -i))}` });
    });
  }
  // 2) hibafüzet
  const due = dueMistakes().length;
  if (due) push({ kind: 'mistakes', min: Math.min(15, Math.max(5, due * 2)), icon: '🩹', title: `Hibafüzet: ${due} feladat vár ismétlésre`, href: '#/hibafuzet/ismetles' });
  // 3) átütemezett tételek (legfeljebb 2)
  carried.slice(0, 2).forEach(c => { if (used + c.min <= budget + 5) push(c); });
  // 4) tantárgyak rangsorolása, váltakozva (interleaving)
  const subs = activeSubjects().sort((a, b) => subjectPriority(b, k) - subjectPriority(a, k));
  const nSub = budget >= 90 ? 3 : budget >= 40 ? 2 : 1;
  for (const sid of subs.slice(0, nSub)) {
    if (used >= budget) break;
    const nt = nextTopic(sid, status.focus); if (!nt || !nt.t) continue;
    const t = nt.t; const act = topicAction(sid, t.id);
    if (items.find(x => x.sid === sid && x.tid === t.id)) continue;
    const sname = subj(sid).short || subj(sid).name;
    if (act.kind === 'lesson') {
      push({ kind: 'lesson', sid, tid: t.id, min: LESSON_MIN, icon: '📘', title: `${sname}: ${t.title} – lecke`, href: act.href, why: nt.reason });
      if (used + 10 <= budget + 5) push({ kind: 'assisted', sid, tid: t.id, min: 10, icon: '🤝', title: `${sname}: ${t.title} – segített gyakorlás`, href: `#/gyakorlas/${sid}/${t.id}/segitett` });
    } else {
      push({ kind: act.kind, sid, tid: t.id, min: PRACTICE_MIN, icon: act.kind === 'assisted' ? '🤝' : '✏️', title: `${sname}: ${t.title} – ${act.label.toLowerCase()}`, href: act.href, why: nt.reason });
    }
  }
  // 5) napi kihívás
  const dc = s.daily[k];
  if (used + 5 <= budget + 5 && !(dc && dc.completed)) push({ kind: 'daily', min: 7, icon: '🎯', title: 'Napi kihívás (vegyes kérdések)', href: '#/napi' });
  // 6) hetente egyszer próbaérettségi-javaslat, ha már van alap
  const wd = weekday(k);
  const lastStudyDayOfWeek = Math.max(...p.studyDays.map(d => (d + 6) % 7));
  if ((wd + 6) % 7 === lastStudyDayOfWeek && budget >= 45) {
    const cand = subs.find(sid => subjectProgress(sid) >= 0.25);
    if (cand) push({ kind: 'mock', sid: cand, min: 45, icon: '📝', title: `${subj(cand).short || subj(cand).name}: próbaérettségi (vagy annak egy része)`, href: `#/proba/${cand}`, optional: true });
  }
  // 7) maradék idő: szókártyák
  if (used < budget - 5) push({ kind: 'flash', min: Math.min(10, budget - used), icon: '🃏', title: 'Gyors ismétlés szókártyákkal', href: '#/ismetles', optional: true });
  return { items, budget, isStudyDay, focus: status.focus };
}

function profileHash() { const p = S().profile; return JSON.stringify([p.subjects, p.minutesPerDay, p.studyDays, p.examDates, p.target, p.level]); }

export function todayPlan(force = false) {
  const s = S(); const k = dayKey();
  const d = (s.days[k] ||= { answered: 0, correct: 0, indep: 0, xp: 0, minutes: 0, done: [], activities: [] });
  if (!d.plan || force || d.plan.hash !== profileHash()) {
    const old = d.plan;
    const pl = buildPlan(k); pl.hash = profileHash();
    if (old) pl.items.forEach(it => { const o = old.items.find(x => x.id === it.id); if (o && o.done) it.done = true; });
    d.plan = pl; save();
  }
  return d.plan;
}

// Tevékenység után: a terv megfelelő tételének kipipálása
export function planProgress(kind, sid, tid) {
  const pl = todayPlan();
  let changed = false;
  pl.items.forEach(it => {
    if (it.done) return;
    const kindOk = it.kind === kind || (kind === 'indep' && it.kind === 'assisted') || (kind === 'assisted' && it.kind === 'indep');
    if (kindOk && (!it.sid || it.sid === sid) && (!it.tid || it.tid === tid)) { it.done = true; changed = true; }
  });
  if (changed) save();
  return changed;
}

// Heti előnézet (közelítő – a valós terv minden nap az aktuális tudásod alapján készül)
export function weekPreview() {
  const s = S(); const p = s.profile; const out = [];
  const subs = activeSubjects();
  for (let i = 0; i < 7; i++) {
    const k = addDays(dayKey(), i);
    const study = p.studyDays.includes(weekday(k));
    if (i === 0) { const pl = todayPlan(); out.push({ k, study, items: pl.items.map(x => x.title), today: true }); continue; }
    if (!study) { out.push({ k, study, items: ['Pihenőnap'] }); continue; }
    const nSub = p.minutesPerDay >= 90 ? 3 : p.minutesPerDay >= 40 ? 2 : 1;
    const list = [];
    for (let j = 0; j < nSub; j++) { const sid = subs[(i * nSub + j) % Math.max(1, subs.length)]; if (sid) list.push((subj(sid).short || subj(sid).name)); }
    out.push({ k, study, items: [...new Set(list)].map(x => `${x}: következő témakör`) });
  }
  return out;
}

export function weeklyGoals() {
  const s = S(); const p = s.profile; const k = dayKey();
  const wd = (weekday(k) + 6) % 7; // hétfő = 0
  const monday = addDays(k, -wd);
  let days = 0, indep = 0, lessons = 0, minutes = 0;
  for (let i = 0; i <= wd; i++) {
    const d = s.days[addDays(monday, i)]; if (!d) continue;
    if (d.answered || (d.activities || []).length) days++;
    indep += d.indep || 0; minutes += d.minutes || 0;
    lessons += (d.activities || []).filter(a => a.kind === 'lesson').length;
  }
  const sd = p.studyDays.length;
  return [
    { label: 'Tanulónapok a héten', v: days, goal: sd, icon: '📅' },
    { label: 'Önállóan, helyesen megoldott feladatok', v: indep, goal: Math.max(10, sd * Math.round(p.minutesPerDay / 4)), icon: '✏️' },
    { label: 'Elolvasott leckék', v: lessons, goal: Math.max(2, Math.ceil(sd / 2)), icon: '📘' },
  ];
}
