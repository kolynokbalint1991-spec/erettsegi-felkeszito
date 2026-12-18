// Tantárgyak, leckék, gyakorlás (segített/önálló), szintfelmérő, napi kihívás, hibafüzet
import { S, save } from '../store.js';
import { esc, $, $$, dayKey, renderMath, toast, fmtDate } from '../util.js';
import { md, inline } from '../md.js';
import { allSubjects, subj, topic, question, questionsOf, practiceable } from '../content.js';
import { subjectProgress, estimate, GRADE_NAMES, masteryLevel, LEVELS, topicStat, lessonRead, pickQuestions, diagnosticSet, dailyChallenge, openMistakes, dueMistakes, fixedMistakes, gapAnalysis, nextTopic, topicAction, struggling, markActivity, addXP, topicAccuracy, checkBadges, hasPractice } from '../engine.js';
import { planProgress, examDaysLeft } from '../planner.js';
import { renderQuestion, renderEssay, renderTask } from '../question.js';
import { bar, pct, lvlDots, levelTag, mascotSay, mascotSVG, MSG, pick, crumbs } from './common.js';
import { refreshChrome } from '../app.js';

export function subjects(main) {
  const p = S().profile;
  const list = allSubjects();
  main.innerHTML = `<h1>📚 Tantárgyak</h1>
  ${mascotSay('books', 'Válassz egy tantárgyat! Ha még nem tudod, hol tartasz, kezdd a szintfelmérővel – így tudom, honnan induljunk.')}
  <div class="grid g2 mt">${list.map(x => {
    const prog = subjectProgress(x.id); const est = estimate(x.id); const sel = p.subjects.includes(x.id); const d = examDaysLeft(x.id);
    return `<div class="card"><div class="spread"><h2 class="mb0">${x.icon} ${esc(x.name)}</h2>${sel ? '' : '<span class="tag off">nincs kiválasztva</span>'}</div>
      <p class="small muted">${x.topics.length} témakör · ${d != null && sel ? d + ' nap a vizsgáig' : ''}</p>
      ${bar(pct(prog))}<p class="small mt">${pct(prog)}% elsajátítva · ${est.enough ? `becsült eredmény: <b>${GRADE_NAMES[est.grade]}</b> <span class="muted">(becslés)</span>` : 'becsléshez még kevés az adat'}</p>
      <div class="row"><a class="btn" href="#/targy/${x.id}">Megnyitás</a>${S().diag[x.id] ? '' : `<a class="btn sec" href="#/diagnosztika/${x.id}">🔍 Szintfelmérő</a>`}</div></div>`;
  }).join('')}</div>`;
}

export function subject(main, sid) {
  const x = subj(sid); if (!x) throw new Error('Ismeretlen tantárgy');
  const s = S(); const est = estimate(sid); const nt = nextTopic(sid); const act = topicAction(sid, nt.t.id);
  const groups = [];
  x.topics.forEach(t => { let g = groups.find(g => g.name === (t.group || '')); if (!g) groups.push(g = { name: t.group || '', items: [] }); g.items.push(t); });
  const nTasks = examTaskList(sid).length;
  const diag = s.diag[sid];
  main.innerHTML = `${crumbs([['Tantárgyak', '#/targyak'], [x.name]])}
  <section class="hero"><div class="dog">${mascotSVG(sid === 'mat' ? 'pencil' : sid === 'ang' ? 'glasses' : sid === 'tor' ? 'books' : sid === 'dig' ? 'think' : 'read')}</div>
   <div style="flex:1"><h1>${x.icon} ${esc(x.name)}</h1>
   <p class="mb0">${pct(subjectProgress(sid))}% elsajátítva · ${est.enough ? `becsült eredmény: <b>${GRADE_NAMES[est.grade]}</b> (${est.pct}%, ${esc(est.basis)} alapján – <i>becslés, nem garantált</i>)` : 'A becsült eredményhez még kevés az adat (kb. 15 megoldott feladat kell).'}</p>
   <div class="box info"><b>Ajánlott következő lépés:</b> ${esc(nt.t.title)} – ${esc(nt.reason)}<div class="row mt"><a class="btn" href="${act.href}">▶ ${esc(act.label)}</a></div></div></div></section>
  <div class="row mb">
    <a class="btn sec" href="#/diagnosztika/${sid}">🔍 Szintfelmérő${diag ? ` (utoljára: ${pct(diag.score / diag.max)}%)` : ''}</a>
    <a class="btn sec" href="#/proba/${sid}">📝 Próbaérettségi</a>
    <a class="btn sec" href="#/szobeli/${sid}">🎤 Szóbeli</a>
    <a class="btn sec" href="#/ismetles/${sid}">🃏 Gyors ismétlés</a>
    ${nTasks ? `<a class="btn sec" href="#/feladatok/${sid}">${TASKS_LABEL[sid] || '🖋️ Érettségi-típusú feladatok'}</a>` : ''}
    ${sid === 'mat' ? '<a class="btn sec" href="#/kepletek">📐 Képletgyűjtemény</a>' : ''}
    ${sid === 'tor' ? '<a class="btn sec" href="#/idovonal">⏳ Idővonal</a>' : ''}
    <a class="btn sec" href="#/gyakorlas/${sid}/vegyes/onallo">🔀 Vegyes gyakorlás</a>
  </div>
  <details class="card"><summary><b>🎓 A vizsgáról röviden (${esc(x.name)}, középszint)</b></summary><div class="lesson mt">${md(x.intro)}</div></details>
  ${x.extrasHTML ? x.extrasHTML() : ''}
  ${groups.map(g => `<h2 class="mt">${esc(g.name)}</h2>${g.items.map(t => topicRow(sid, t)).join('')}`).join('')}`;
}

function topicRow(sid, t) {
  const ts = topicStat(sid, t.id); const l = masteryLevel(sid, t.id); const str = struggling(sid, t.id);
  const nq = (t.q || []).filter(practiceable).length;
  const nTask = examTaskList(sid, t.id).length;
  return `<div class="topic"><div class="tinfo"><b>${esc(t.title)}</b>
    <div class="small">${lvlDots(l)} <span class="muted">${LEVELS[l]}</span> ${t.prio === 1 ? '<span class="tag">kiemelten fontos</span>' : ''} ${str ? '<span class="tag warn">most nehezen megy</span>' : ''} ${ts.lessonRead ? '<span class="tag ok">lecke ✓</span>' : ''}</div>
    <div class="tiny muted">${nq ? `${nq} gyakorló kérdés` : 'rövid gyakorló kérdés nincs'}${sid === 'mat' && t.gens !== false ? ' + generált feladatok' : ''}${nTask ? ` · ${nTask} érettségi-típusú feladat` : ''}${t.status === 'partial' ? ' · <span title="Ez a témakör még bővítésre vár">részleges tartalom</span>' : ''}</div></div>
    <div class="tact"><a class="btn sm ${ts.lessonRead ? 'sec' : ''}" href="#/lecke/${sid}/${t.id}">📘 Lecke</a>${hasPractice(sid, t.id) ? `<a class="btn sm sec" href="#/gyakorlas/${sid}/${t.id}/segitett">🤝 Segített</a><a class="btn sm sec" href="#/gyakorlas/${sid}/${t.id}/onallo">✏️ Önálló</a>` : ''}${examTaskList(sid, t.id).length ? `<a class="btn sm sec" href="#/feladatok/${sid}?t=${t.id}">📝 Feladatok (${examTaskList(sid, t.id).length})</a>` : ''}</div></div>`;
}

const TASKS_LABEL = { mat: '🧮 II. részes feladatok', mag: '🖋️ Szövegértés és szövegalkotás', tor: '🖋️ Esszék', ang: '📖 Olvasás, hallás, írás', dig: '💻 Gyakorlati feladatok' };
// Érettségi-típusú (összetett) feladatok és szövegalkotások egy tantárgyban / témakörben
function examTaskList(sid, tid) {
  const x = subj(sid);
  return x.topics.filter(t => !tid || t.id === tid).flatMap(t => [
    ...(x.examTasks || []).filter(q => q.tid === t.id),
    ...(t.q || []).filter(q => q.type === 'essay'),
  ].map(q => ({ q, t })));
}
function kindOf(q) { return q.type === 'task' ? (q.listen ? '🎧 Hallott szöveg' : 'Összetett feladat') : q.practical ? '💻 Gyakorlati feladat' : '🖋️ Szövegalkotás'; }

export function lesson(main, sid, tid) {
  const x = subj(sid), t = topic(sid, tid); if (!t) throw new Error('Ismeretlen témakör');
  const pre = (t.prereq || []).map(p => topic(sid, p)).filter(Boolean);
  const weakPre = pre.filter(p => masteryLevel(sid, p.id) < 2 && !topicStat(sid, p.id).lessonRead);
  const checks = (t.q || []).filter(q => practiceable(q) && (q.d || 1) === 1).slice(0, 3);
  const started = Date.now();
  main.innerHTML = `${crumbs([['Tantárgyak', '#/targyak'], [x.name, `#/targy/${sid}`], [t.title]])}
  <article class="card lesson">
    <div class="spread"><h1 class="mb0">📘 ${esc(t.title)}</h1><span>${levelTag(sid, tid)}</span></div>
    <p class="small muted">Tanulás az alapoktól · kb. ${t.est ? Math.round(t.est / 2) : 15} perc ${t.prio === 1 ? '· <span class="tag">kiemelten fontos az érettségin</span>' : ''}</p>
    ${weakPre.length ? `<div class="box tip"><span class="box-title">🧩 Előbb ezeket érdemes átnézni</span>Ehhez a leckéhez ezek az alapok kellenek: ${weakPre.map(p => `<a href="#/lecke/${sid}/${p.id}">${esc(p.title)}</a>`).join(', ')}. Ha ezek már mennek, nyugodtan folytasd itt!</div>` : ''}
    ${t.need ? `<div class="box info"><span class="box-title">🎯 Mit fogsz megtanulni?</span>${md(t.need)}</div>` : ''}
    ${md(t.lesson)}
    ${(t.examples || []).length ? `<h2>✏️ Kidolgozott példák</h2>${t.examples.map((e, i) => `<div class="box ex"><span class="box-title">${i + 1}. példa</span>${md(e)}</div>`).join('')}` : ''}
    ${t.mistakes ? `<div class="box warn"><span class="box-title">⚠️ Gyakori hibák</span>${md(t.mistakes)}</div>` : ''}
    ${t.tip ? `<div class="box ok"><span class="box-title">🧠 Így jegyezd meg</span>${md(t.tip)}</div>` : ''}
    ${t.exam ? `<div class="box info"><span class="box-title">🎓 Így jöhet az érettségin</span>${md(t.exam)}</div>` : ''}
    ${t.sources ? `<p class="tiny muted">Források: ${t.sources.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.t)}</a>`).join(', ')}</p>` : ''}
  </article>
  ${checks.length ? `<section class="card cream"><h2>🧪 Rövid tudásellenőrzés</h2><p class="small muted">${checks.length} egyszerű kérdés – nyugodtan kérj segítséget, ez még tanulás!</p><div id="lchk"></div></section>` : ''}
  <div class="card center">${mascotSay('happy', 'Ha a lecke nagy része érthető volt, jöhet a gyakorlás! Ha nem, olvasd el újra a példákat – az is teljesen rendben van.')}
   <div class="row mt" style="justify-content:center"><button class="btn big" data-read>✅ Elolvastam – ${hasPractice(sid, tid) ? 'jöhet a segített gyakorlás' : 'jöhetnek a feladatok'}</button>${hasPractice(sid, tid) && examTaskList(sid, tid).length ? `<a class="btn sec" href="#/feladatok/${sid}?t=${tid}">📝 Érettségi-típusú feladatok (${examTaskList(sid, tid).length})</a>` : ''}<a class="btn sec" href="#/targy/${sid}">Vissza a témakörökhöz</a></div></div>`;
  if (checks.length) {
    let i = 0; const slot = $('#lchk');
    const show = () => {
      if (i >= checks.length) { slot.innerHTML = `<div class="box ok">Kész a tudásellenőrzés! 🎉 Nyomd meg lent az „Elolvastam” gombot, és gyakoroljunk tovább.</div>`; return; }
      renderQuestion(slot, checks[i], { mode: 'assisted', number: i + 1, total: checks.length, autofocus: false, onNext: () => { i++; show(); slot.scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
    };
    show();
  }
  const markRead = () => { lessonRead(sid, tid); planProgress('lesson', sid, tid); const d = S().days[dayKey()]; if (d) d.minutes += Math.min(25, Math.round((Date.now() - started) / 60000)); save(); };
  $('[data-read]').addEventListener('click', () => { markRead(); location.hash = hasPractice(sid, tid) ? `#/gyakorlas/${sid}/${tid}/segitett` : `#/feladatok/${sid}?t=${tid}`; });
}

// Általános gyakorló kör
function runSession(main, { title, sub, questions, mode, sid, tid, kind, onEnd, crumb, intro }) {
  const results = []; let i = 0; const s = S();
  const xp0 = s.xp; const started = Date.now();
  if (!questions.length) {
    main.innerHTML = `${crumb || ''}<div class="card center">${mascotSay('think', 'Ehhez most nincs gyakorló kérdés. Próbálj egy másik témakört!')}<a class="btn mt" href="${sid ? '#/targy/' + sid : '#/'}">Vissza</a></div>`;
    return;
  }
  main.innerHTML = `${crumb || ''}<div class="spread"><h1 class="mb0">${esc(title)}</h1><span class="tag">${mode === 'assisted' ? '🤝 Segített gyakorlás' : '✏️ Önálló gyakorlás'}</span></div>
   ${sub ? `<p class="small muted">${sub}</p>` : ''}
   ${intro || ''}
   <div class="progress-top"><span class="small" data-cnt></span><div class="bar"><i data-pb style="width:0%"></i></div></div>
   <div id="qslot"></div>`;
  const slot = $('#qslot');
  const step = () => {
    $('[data-cnt]').textContent = `${Math.min(i + 1, questions.length)} / ${questions.length}`;
    $('[data-pb]').style.width = `${100 * i / questions.length}%`;
    if (i >= questions.length) return end();
    const q = questions[i];
    renderQuestion(slot, q, {
      mode, number: i + 1, total: questions.length,
      onAnswered: (r) => { results.push(r); const d = s.days[dayKey()]; if (d) d.minutes += Math.min(4, r.ms / 60000); refreshChrome(); if (r.rec && r.rec.levelUp) toast(`🎉 Szintlépés: ${LEVELS[r.rec.levelUp.level]}!`); (r.rec?.badges || []).forEach(b => toast(`🏅 Új jelvény: ${b.name}`)); },
      onNext: () => { i++; step(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
      nextLabel: i + 1 >= questions.length ? 'Eredmény megtekintése ➜' : 'Következő ➜',
    });
    renderMath(slot);
  };
  const end = () => {
    const ok = results.filter(r => r.ok).length, indep = results.filter(r => r.ok && !r.assisted).length;
    const acc = results.length ? ok / results.length : 0;
    if (kind) { markActivity(kind, sid, tid, { n: results.length, ok }); planProgress(kind, sid, tid); }
    let bonus = 0;
    if (results.length >= 5) bonus = addXP(10, 'Gyakorló kör befejezve');
    checkBadges(); save(); refreshChrome();
    const gained = S().xp - xp0;
    let rec = '';
    if (tid && tid !== 'vegyes') {
      const l = masteryLevel(sid, tid);
      if (struggling(sid, tid)) rec = `<div class="box tip"><b>Javaslat:</b> ez a témakör most nehezen megy – teljesen normális! Olvasd el újra a <a href="#/lecke/${sid}/${tid}">leckét</a> és a kidolgozott példákat, utána próbáld a <a href="#/gyakorlas/${sid}/${tid}/segitett">segített gyakorlást</a> – könnyebb feladatokkal kezdünk.</div>`;
      else if (mode === 'assisted' && acc >= 0.7) rec = `<div class="box ok"><b>Javaslat:</b> nagyon jól ment segítséggel – most próbáld meg <a href="#/gyakorlas/${sid}/${tid}/onallo">önállóan</a>!</div>`;
      else if (l >= 3) { const nt = nextTopic(sid); rec = `<div class="box ok"><b>Ez a témakör már jól megy!</b> Néhány nap múlva ismételd át, hogy hosszú távon is megmaradjon. Következő javaslat: <a href="${topicAction(sid, nt.t.id).href}">${esc(nt.t.title)}</a>.</div>`; }
      else rec = `<div class="box info"><b>Javaslat:</b> még egy-két kör, és a tudás megszilárdul. Az elsajátításhoz több napon át ismételt, önálló sikeres megoldás kell – egy jó válasz még nem elég.</div>`;
    }
    main.innerHTML = `<div class="card center">
      <div style="width:170px;margin:0 auto">${mascotSVG(acc >= 0.7 ? 'celebrate' : acc >= 0.4 ? 'happy' : 'encourage')}</div>
      <h1>${acc >= 0.7 ? 'Szép munka! 🎉' : acc >= 0.4 ? 'Jól haladsz! 💪' : 'Fontos kör volt – sokat tanultunk belőle! 💗'}</h1>
      <p class="score-big">${ok} / ${results.length}</p><p class="muted">helyes válasz · ebből önállóan: ${indep} · +${gained} XP</p>
      <p>${esc(acc >= 0.7 ? pick(MSG.correct) : pick(MSG.wrong))}</p>
    </div>
    ${rec}
    ${results.some(r => !r.ok) ? `<div class="card"><h2>🩹 Ezeket a hibafüzetbe tettem</h2><p class="small muted">Holnap és a következő napokon újra elő fognak kerülni, amíg kétszer egymás után önállóan meg nem oldod őket.</p><ul class="list-plain">${results.filter(r => !r.ok).map(r => `<li>${inline(String(r.q.q).replace(/\n/g, ' ').slice(0, 140))}${String(r.q.q).length > 140 ? '…' : ''}</li>`).join('')}</ul></div>` : ''}
    <div class="row">${onEnd ? onEnd() : ''}<a class="btn" href="${location.hash}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')),0)">🔁 Még egy kör</a><a class="btn sec" href="${sid ? '#/targy/' + sid : '#/'}">Vissza</a><a class="btn sec" href="#/">Főoldal</a></div>`;
    renderMath(main);
  };
  step();
}

export function practice(main, sid, tid, modeName) {
  const x = subj(sid); const mode = modeName === 'segitett' ? 'assisted' : 'indep';
  const t = tid === 'vegyes' ? null : topic(sid, tid);
  if (tid !== 'vegyes' && !t) throw new Error('Ismeretlen témakör');
  const qs = pickQuestions(sid, t ? tid : null, t ? 8 : 10);
  const str = t && struggling(sid, tid);
  runSession(main, {
    title: t ? t.title : `${x.name}: vegyes gyakorlás`, sid, tid, mode, kind: mode === 'assisted' ? 'assisted' : 'indep', questions: qs,
    crumb: crumbs([['Tantárgyak', '#/targyak'], [x.name, `#/targy/${sid}`], [t ? t.title : 'Vegyes']]),
    sub: mode === 'assisted' ? 'Bármikor kérhetsz segítséget: kis tippet, részletes útmutatást vagy a teljes megoldást. Válasz után részletes magyarázatot kapsz.' : 'Most egyedül oldod meg a feladatokat, utána részletes visszajelzést kapsz. Az önálló sikerek számítanak az elsajátításba.',
    intro: str ? `<div class="box tip">🐾 Ez a témakör most nehezen megy, ezért <b>könnyebb feladatokkal</b> kezdünk, és több magyarázatot adok. Lépésről lépésre haladunk!</div>` : '',
  });
}

export function diagnostic(main, sid) {
  const x = subj(sid); const qs = diagnosticSet(sid);
  main.innerHTML = `${crumbs([['Tantárgyak', '#/targyak'], [x.name, `#/targy/${sid}`], ['Szintfelmérő']])}
  <div class="card">${mascotSay('think', 'Ez nem dolgozat! Csak azt nézzük meg, hol tartasz, hogy jó helyről indulhassunk.')}
  <p class="mt">${qs.length} kérdés, minden témakörből egy. Ha valamit nem tudsz, nyugodtan nyomd meg a „Nem tudom” gombot – ez is hasznos információ. Kb. ${Math.round(qs.length * 1.5)} perc.</p>
  <button class="btn big" data-go>Kezdjük!</button></div>`;
  $('[data-go]').addEventListener('click', () => {
    runSession(main, {
      title: `${x.name}: szintfelmérő`, sid, mode: 'indep', questions: qs, kind: 'diag',
      onEnd: () => {
        const s = S(); const by = {};
        qs.forEach(q => { const h = topicStat(sid, q.tid).hist; const last = h[h.length - 1]; by[q.tid] = last ? last.ok : 0; });
        const score = Object.values(by).reduce((a, b) => a + b, 0);
        s.diag[sid] = { date: dayKey(), score, max: qs.length, by };
        checkBadges(); save();
        const weak = qs.filter(q => !by[q.tid]).map(q => topic(sid, q.tid));
        setTimeout(() => {
          const box = document.createElement('div'); box.className = 'card';
          box.innerHTML = `<h2>🔍 A szintfelmérő eredménye</h2><p>${score} / ${qs.length} témakörben volt helyes a válasz.</p>${weak.length ? `<p><b>Ezekkel kezdjük (alapoktól):</b></p><ul>${weak.map(t => `<li><a href="#/lecke/${sid}/${t.id}">${esc(t.title)}</a></li>`).join('')}</ul>` : '<p>Minden témakörben jó volt a válasz! Most a gyakorlással mélyítjük el a tudást.</p>'}<p class="small muted">Egy-egy kérdés még nem bizonyítja, hogy egy témakör megy vagy nem megy – a terv a további gyakorlás alapján folyamatosan igazodik.</p>`;
          main.insertBefore(box, main.children[1] || null);
        }, 0);
        return '';
      },
    });
  });
}

export function daily(main) {
  const s = S(); const dc = dailyChallenge();
  const qs = dc.items.map(question).filter(Boolean);
  main.innerHTML = `<h1>🎯 Napi kihívás</h1>
  <div class="card">${mascotSay(dc.completed ? 'celebrate' : 'pencil', dc.completed ? 'A mai kihívást már teljesítetted! Holnap újat kapsz. 🎉' : 'Ma ezekre a kérdésekre készítettelek fel: a gyengébb pontjaid, az ismétlésre váró feladatok és egy kis vegyes gyakorlás.')}
  <p class="mt small muted">${qs.length} kérdés · a gyenge témaköreid és az ismétlésre esedékes feladatok alapján, több tantárgyból vegyesen (így jobban rögzül).</p>
  <button class="btn big" data-go>${dc.completed ? 'Újra megoldom' : 'Indulás!'}</button></div>`;
  $('[data-go]').addEventListener('click', () => runSession(main, {
    title: 'Napi kihívás', mode: 'indep', questions: qs, kind: null,
    onEnd: () => { if (!dc.completed) { dc.completed = true; addXP(30, 'Napi kihívás teljesítve'); planProgress('daily'); checkBadges(); save(); refreshChrome(); toast('🎯 Napi kihívás teljesítve! +30 XP'); } return ''; },
  }));
}

export function mistakes(main) {
  const open = openMistakes(); const due = dueMistakes(); const fixed = fixedMistakes();
  const gaps = gapAnalysis().slice(0, 6);
  const bySub = {};
  open.forEach(m => { (bySub[m.sid] ||= []).push(m); });
  main.innerHTML = `<h1>🩹 Hibafüzet</h1>
  <div class="card">${mascotSay('encourage', open.length ? 'Minden hibából tanulunk! Ide gyűjtöm a feladatokat, amelyekben elcsúsztál, és a megfelelő időközönként újra elővesszük őket.' : 'Most nincs nyitott hiba a füzetben. Szép munka! 💗')}
   <div class="row mt">${due.length ? `<a class="btn big" href="#/hibafuzet/ismetles">▶ Esedékes ismétlés (${due.length})</a>` : open.length ? '<span class="muted">Ma nincs esedékes ismétlés – holnap visszajönnek.</span>' : ''}${open.length && !due.length ? `<a class="btn sec" href="#/hibafuzet/ismetles?mind=1">Mégis gyakorlom mindet most</a>` : ''}</div>
   <p class="small muted mt">Egy hiba akkor kerül a „kijavítva” listára, ha két külön alkalommal, segítség nélkül jól oldod meg.</p></div>
  ${gaps.length ? `<div class="card"><h2>🔎 Hiányzó alapok és gyenge pontok</h2><ul class="list-plain">${gaps.map(g => `<li><b>${esc(subj(g.sid).short || subj(g.sid).name)}: ${esc(g.title)}</b> – ${g.open} nyitott hiba${g.acc != null ? `, pontosság ${pct(g.acc)}%` : ''}${g.struggling ? ' · <span class="tag warn">most nehezen megy</span>' : ''}
    ${g.weakPrereq.length ? `<div class="small">🧩 Lehet, hogy az alapok hiányoznak: ${g.weakPrereq.map(t => `<a href="#/lecke/${g.sid}/${t.id}">${esc(t.title)}</a>`).join(', ')}</div>` : ''}
    <div class="row mt"><a class="btn sm sec" href="#/lecke/${g.sid}/${g.tid}">📘 Lecke újra</a><a class="btn sm sec" href="#/gyakorlas/${g.sid}/${g.tid}/segitett">🤝 Segített gyakorlás</a></div></li>`).join('')}</ul></div>` : ''}
  ${Object.keys(bySub).map(sid => `<div class="card"><h2>${subj(sid).icon} ${esc(subj(sid).name)}</h2><ul class="list-plain">${bySub[sid].map(m => { const q = question(m.id); if (!q) return ''; return `<li><div>${inline(String(q.q).replace(/\n/g, ' ').slice(0, 160))}${String(q.q).length > 160 ? '…' : ''}</div><div class="tiny muted">${esc(topic(sid, m.tid)?.title || '')} · ${m.count}× hibás · utoljára: ${fmtDate(m.last)}${m.okSince ? ` · ${m.okSince}/2 sikeres ismétlés` : ''}</div></li>`; }).join('')}</ul></div>`).join('')}
  ${fixed.length ? `<details class="card"><summary><b>✅ Kijavított hibák (${fixed.length})</b></summary><ul class="list-plain mt">${fixed.slice(-40).reverse().map(m => { const q = question(m.id); return q ? `<li class="small">${inline(String(q.q).replace(/\n/g, ' ').slice(0, 120))}… <span class="muted">(kijavítva: ${fmtDate(m.fixedOn)})</span></li>` : ''; }).join('')}</ul></details>` : ''}`;
}

export function mistakeReview(main) {
  const all = location.hash.includes('mind=1');
  const list = (all ? openMistakes() : dueMistakes()).slice(0, 15).map(m => question(m.id)).filter(Boolean).filter(practiceable);
  runSession(main, {
    title: 'Hibafüzet – ismétlés', mode: 'indep', questions: list, kind: 'mistakes',
    crumb: crumbs([['Hibafüzet', '#/hibafuzet'], ['Ismétlés']]),
    sub: 'Ezekben korábban elcsúsztál. Próbáld meg most önállóan! Ha elakadsz, a válasz után minden lépést elmagyarázok.',
  });
}

export function essays(main, sid, tid) {
  const x = subj(sid); if (!x) throw new Error('Ismeretlen tantárgy');
  const t0 = tid ? topic(sid, tid) : null;
  const list = examTaskList(sid, t0 ? tid : null);
  const title = (TASKS_LABEL[sid] || '🖋️ Érettségi-típusú feladatok');
  main.innerHTML = `${crumbs([['Tantárgyak', '#/targyak'], [x.name, `#/targy/${sid}`], ['Érettségi-típusú feladatok']])}
  <h1>${esc(title)}${t0 ? ` <span class="small muted">– ${esc(t0.title)}</span>` : ''}</h1>
  <div class="card">${mascotSay('pencil', 'Ezek a feladatok az érettségi nagyobb, összetett feladataihoz hasonlítanak. Dolgozz nyugodtan, a végén minden részhez megmutatom a megoldást és a magyarázatot!')}
   ${t0 ? `<p class="small mt"><a href="#/feladatok/${sid}">Az összes feladat megjelenítése ➜</a></p>` : ''}</div>
  ${list.length ? '' : '<div class="card">Ehhez a témakörhöz még nincs érettségi-típusú feladat.</div>'}
  <div id="elist">${list.map(({ q, t }, i) => `<div class="topic"><div class="tinfo"><b>${inline(q.title || (q.type === 'task' ? kindOf(q) + ': ' + t.title : String(q.q).slice(0, 90)))}</b><div class="tiny muted">${kindOf(q)} · ${esc(t.title)}${q.words ? ` · ${q.words[0]}–${q.words[1]} szó` : ''}${q.type === 'task' ? ` · ${q.parts.reduce((a, p) => a + p.pts, 0)} pont` : q.pts ? ` · ${q.pts} pont` : ''}${S().essays[q.id]?.self != null ? ` · önértékelés: ${S().essays[q.id].self}/${S().essays[q.id].max}` : ''}</div></div><div class="tact"><button class="btn sm" data-e="${i}">Megnyitás</button></div></div>`).join('')}</div>
  <div id="eslot"></div>`;
  const open = (i) => { const it = list[i]; const slot = $('#eslot'); if (it.q.type === 'task') renderTask(slot, it.q, { mode: 'indep' }); else renderEssay(slot, it.q, {}); slot.scrollIntoView({ behavior: 'smooth' }); };
  $$('[data-e]').forEach(b => b.addEventListener('click', () => open(Number(b.dataset.e))));
  if (list.length === 1) open(0);
}
