// Próbaérettségi: hivatalos felépítés és időkeret szerint, segítség nélkül; részletes értékelés utána.
import { S, save } from '../store.js';
import { esc, $, $$, dayKey, renderMath, toast, rng, randomSeed, confirmDialog, fmtDate } from '../util.js';
import { md, inline } from '../md.js';
import { allSubjects, subj, topic, question, questionsOf, genQuestion, gensForTopic, practiceable } from '../content.js';
import { check, record, gradeFromPct, GRADE_NAMES, addXP, checkBadges, markActivity } from '../engine.js';
import { planProgress } from '../planner.js';
import { renderQuestion, renderEssay, renderTask, answerText, checkPart, partAnswer, rubricHTML } from '../question.js';
import { mascotSay, mascotSVG, crumbs, bar, pct } from './common.js';
import { refreshChrome } from '../app.js';

export function examHome(main) {
  const s = S();
  const hist = s.exams.filter(e => e.finished).slice(-10).reverse();
  main.innerHTML = `<h1>📝 Próbaérettségi</h1>
  <div class="card">${mascotSay('grad', 'A próbaérettségi olyan, mint az igazi: időre megy, és közben nincs segítség. A végén mindent részletesen elmagyarázok!')}</div>
  ${s.examInProgress ? `<div class="box tip"><b>Van egy félbehagyott próbaérettségid</b> (${esc(subj(s.examInProgress.sid).name)}). <a class="btn sm" href="#/proba/${s.examInProgress.sid}/vizsga">Folytatás</a></div>` : ''}
  <div class="grid g2">${allSubjects().map(x => `<div class="card"><h2>${x.icon} ${esc(x.name)}</h2><p class="small muted">${esc(x.mock?.summary || '')}</p><a class="btn" href="#/proba/${x.id}">Részletek és indítás</a></div>`).join('')}</div>
  ${hist.length ? `<div class="card"><h2>Korábbi próbaérettségik</h2><ul class="list-plain">${hist.map(e => `<li><a href="#/proba/eredmeny/${e.id}"><b>${esc(subj(e.sid).name)}</b> – ${fmtDate(e.date)}</a>: ${e.got}/${e.max} pont (${e.pct}%) · ${GRADE_NAMES[e.grade]} <span class="muted small">(becslés)</span></li>`).join('')}</ul></div>` : ''}`;
}

export function examIntro(main, sid) {
  const x = subj(sid); const m = x.mock; const s = S();
  const totalMin = m.parts.reduce((a, p) => a + p.minutes, 0);
  main.innerHTML = `${crumbs([['Próbaérettségi', '#/proba'], [x.name]])}
  <h1>📝 ${esc(m.title)}</h1>
  <div class="card lesson">${md(m.intro)}
   <h3>Felépítés</h3><div class="tblwrap"><table><thead><tr><th>Rész</th><th>Idő</th><th>Pont</th><th>Megjegyzés</th></tr></thead><tbody>${m.parts.map(p => `<tr><td>${esc(p.title)}</td><td>${p.minutes} perc</td><td>${p.points}</td><td>${inline(p.note || '')}</td></tr>`).join('')}</tbody></table></div>
   <p class="small">Összesen: <b>${totalMin} perc</b>. Az időzítő akkor is fut, ha közben bezárod az oldalt – a válaszaid mentődnek.</p>
   <div class="box warn"><span class="box-title">Fontos</span>A próbaérettségi <b>saját készítésű gyakorlófeladatokból</b> áll, a hivatalos felépítést, időkeretet és pontozási elveket követve. Az érdemjegy <b>becslés</b>, nem garantált eredmény.</div>
  </div>
  ${m.shortOption ? `<div class="card"><h3>Kevés időd van?</h3><p>Megírhatod csak az egyik részt is (pl. ${esc(m.parts[0].title)}). Így is részletes értékelést kapsz.</p></div>` : ''}
  <div class="row">${s.examInProgress && s.examInProgress.sid === sid ? `<a class="btn big" href="#/proba/${sid}/vizsga">Folytatom a megkezdettet</a>` : ''}
   <button class="btn big" data-start="all">▶ Teljes próbaérettségi indítása</button>
   ${m.parts.length > 1 ? m.parts.map((p, i) => `<button class="btn sec" data-start="${i}">Csak: ${esc(p.title)}</button>`).join('') : ''}</div>`;
  $$('[data-start]').forEach(b => b.addEventListener('click', async () => {
    if (S().examInProgress && !(await confirmDialog('Van egy félbehagyott próbaérettségid. Elkezded az újat? (A régi elveszik.)', 'Igen, újat kezdek'))) return;
    const only = b.dataset.start === 'all' ? null : Number(b.dataset.start);
    S().examInProgress = buildExam(sid, only); save(true);
    location.hash = `#/proba/${sid}/vizsga`;
  }));
}

// A vizsga összeállítása a tantárgy "mock" leírása alapján
function buildExam(sid, only) {
  const x = subj(sid); const m = x.mock; const r = rng(randomSeed());
  const used = new Set();
  const parts = m.parts.map((p, pi) => ({ ...p, pi })).filter(p => only == null || p.pi === only).map(p => {
    const entries = [];
    for (const it of p.items) {
      if (it.qid) { entries.push({ qid: it.qid, pts: it.pts }); used.add(it.qid); }
      else if (it.gen) { entries.push({ qid: genQuestion(it.gen, Math.floor(r() * 1e9)).id, pts: it.pts }); }
      else if (it.pool) {
        const pool = (it.pool.topics ? it.pool.topics.flatMap(t => questionsOf(sid, t)) : questionsOf(sid))
          .filter(q => practiceable(q) && !used.has(q.id) && (!it.pool.types || it.pool.types.includes(q.type)) && (!it.pool.d || it.pool.d.includes(q.d || 1)) && (!it.pool.tag || (q.tags || []).includes(it.pool.tag)));
        const genIds = it.pool.gens || [];
        const chosen = r.shuffle(pool).slice(0, it.n);
        chosen.forEach(q => { used.add(q.id); entries.push({ qid: q.id, pts: it.pts || q.pts || 2 }); });
        for (let k = chosen.length; k < it.n && genIds.length; k++) entries.push({ qid: genQuestion(r.pick(genIds), Math.floor(r() * 1e9)).id, pts: it.pts || 2 });
      }
      else if (it.tasks) {
        const pick = r.shuffle(it.tasks).slice(0, it.n || it.tasks.length);
        pick.forEach(id => { const q = question(id); entries.push({ qid: id, pts: q.parts ? q.parts.reduce((a, pp) => a + pp.pts, 0) : (it.pts || q.pts), group: it.group, need: it.need }); });
      }
    }
    return { id: p.id, title: p.title, minutes: p.minutes, points: p.points, note: p.note, choose: p.choose, entries, startedAt: null, submittedAt: null };
  });
  return { id: 'e' + Date.now().toString(36), sid, date: dayKey(), parts, cur: 0, resp: {}, chosen: {}, only };
}

let timerInt = null;
export function examRun(main, sid) {
  const s = S(); const ex = s.examInProgress;
  if (!ex || ex.sid !== sid) { location.replace(`#/proba/${sid}`); return; }
  const part = ex.parts[ex.cur];
  if (!part) return finishExam(main, ex);
  if (!part.startedAt) {
    main.innerHTML = `${crumbs([['Próbaérettségi', '#/proba'], [subj(sid).name]])}<div class="card center">${mascotSay('glasses', ex.cur === 0 ? 'Mély levegő! Olvasd el figyelmesen a feladatokat. Sok sikert!' : 'Szuper, az előző rész kész! Pihenj egy kicsit, igyál egy kortyot, és jöhet a következő.')}
      <h2 class="mt">${esc(part.title)}</h2><p>${part.minutes} perc · ${part.points} pont</p>${part.note ? `<p class="small">${inline(part.note)}</p>` : ''}
      ${part.choose ? `<div class="box info">${inline(part.choose)}</div>` : ''}
      <button class="btn big" data-go>Indítás – az időzítő elindul</button></div>`;
    $('[data-go]').addEventListener('click', () => { part.startedAt = Date.now(); save(true); examRun(main, sid); });
    return;
  }
  const end = part.startedAt + part.minutes * 60000;
  main.innerHTML = `<div class="sticky-exam"><div class="spread"><b>${esc(part.title)}</b><span class="timer" data-timer></span></div>
    <div class="exam-nav" data-nav>${part.entries.map((e, i) => `<button type="button" data-j="${i}" aria-label="${i + 1}. feladat">${i + 1}</button>`).join('')}</div></div>
    ${part.choose ? `<div class="box info mt">${inline(part.choose)}</div>` : ''}
    <div id="exq"></div>
    <div class="card center"><p>Ha mindennel végeztél, add be a részt. Beadás után ezen a részen már nem módosíthatsz.</p><button class="btn big" data-submitpart>Rész beadása</button></div>`;
  // (a válaszok visszaállításakor már hívódhat, ezért a kirajzolás előtt definiáljuk)
  const markNav = () => $$('[data-nav] button').forEach((b, i) => { const r = ex.resp[part.entries[i].qid]; const has = r != null && (Array.isArray(r) ? r.some(v => v !== '' && v !== -1 && v != null) : String(r).trim() !== ''); b.classList.toggle('done', !!has); });
  const wrap = $('#exq');
  part.entries.forEach((e, i) => {
    const q = question(e.qid); const box = document.createElement('div'); box.id = `exq-${i}`; wrap.appendChild(box);
    if (!q) { box.innerHTML = '<div class="card">Hiányzó feladat.</div>'; return; }
    const selectable = e.group ? `<label class="check mb"><input type="checkbox" data-choose="${i}" ${(ex.chosen[part.id] || []).includes(i) ? 'checked' : ''}> Ezt a feladatot kérem értékelni</label>` : '';
    if (selectable) box.insertAdjacentHTML('beforeend', `<div class="card flat" style="padding:10px 14px;margin-bottom:6px">${selectable}</div>`);
    const inner = document.createElement('div'); box.appendChild(inner);
    const onResponse = (r) => { ex.resp[e.qid] = r; save(); markNav(); };
    if (q.type === 'essay') { renderEssay(inner, q, { mode: 'exam', onResponse, noRecord: true }); const ta = $('textarea', inner); if (ex.resp[e.qid] != null) { ta.value = ex.resp[e.qid]; ta.dispatchEvent(new Event('input')); } }
    else if (q.type === 'task') { renderTask(inner, q, { mode: 'exam', number: i + 1, onResponse }); const prev = ex.resp[e.qid]; if (prev) $$('[data-pa]', inner).forEach((inp, k) => inp.value = prev[k] ?? ''); }
    else renderQuestion(inner, { ...q, pts: e.pts }, { mode: 'exam', number: i + 1, total: part.entries.length, onResponse, initial: ex.resp[e.qid], autofocus: false });
  });
  $$('[data-choose]').forEach(c => c.addEventListener('change', () => { ex.chosen[part.id] = $$('[data-choose]:checked').map(x => Number(x.dataset.choose)); save(); }));
  markNav();
  $$('[data-nav] button').forEach(b => b.addEventListener('click', () => $(`#exq-${b.dataset.j}`).scrollIntoView({ behavior: 'smooth', block: 'start' })));
  renderMath(main);
  const tick = () => {
    const left = Math.max(0, end - Date.now());
    const mm = Math.floor(left / 60000), ss = Math.floor(left % 60000 / 1000);
    const t = $('[data-timer]'); if (!t) return;
    t.textContent = `⏱ ${String(Math.floor(mm / 60)).padStart(1, '0')}:${String(mm % 60).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
    t.classList.toggle('low', left < 5 * 60000);
    if (left <= 0) { clearInterval(timerInt); toast('Lejárt az idő! A részt automatikusan beadtam.', 4000); submitPart(); }
  };
  const submitPart = () => {
    clearInterval(timerInt);
    part.submittedAt = Date.now(); ex.cur++; save(true);
    examRun(main, sid); window.scrollTo(0, 0);
  };
  $('[data-submitpart]').addEventListener('click', async () => {
    if (part.entries.some(e => e.group) && part.choose) {
      const ch = ex.chosen[part.id] || [];
      const groups = groupsOf(part);
      const multi = Object.keys(groups).length > 1;
      for (const g of Object.values(groups)) {
        const c = g.idx.filter(i => ch.includes(i)).length;
        if (g.need && c !== g.need) { toast(multi ? `Minden csoportból pontosan ${g.need} feladatot jelölj be értékelésre!` : `Jelöld be pontosan ${g.need} feladatot értékelésre!`, 4500); return; }
      }
    }
    if (await confirmDialog('Biztosan beadod ezt a részt? Utána már nem módosíthatsz rajta.', 'Beadom')) submitPart();
  });
  clearInterval(timerInt); tick(); timerInt = setInterval(tick, 1000);
  return () => clearInterval(timerInt);
}

// Választható feladatcsoportok (pl. matek II.B, töri rövid/hosszú esszé)
function groupsOf(part) {
  const g = {};
  part.entries.forEach((e, i) => { if (e.group) (g[e.group] ||= { need: e.need, idx: [] }).idx.push(i); });
  return g;
}
// Mely választható feladatokat értékeljük? Ha a jelölés hiányos (pl. lejárt az idő),
// a hivatalos matematikai szabályhoz hasonlóan a sorrendben első feladatokat vesszük.
function evaluatedIdx(part, chosen) {
  const out = new Set();
  for (const g of Object.values(groupsOf(part))) {
    const need = g.need || g.idx.length;
    const sel = g.idx.filter(i => chosen.includes(i));
    const use = sel.length === need ? sel : [...sel, ...g.idx.filter(i => !sel.includes(i))].slice(0, need);
    use.forEach(i => out.add(i));
  }
  return out;
}

// Értékelés: automatikus pontozás + önértékelés (esszék, részpontok)
function finishExam(main, ex) {
  const sid = ex.sid; const x = subj(sid);
  const items = [];
  ex.parts.forEach(p => {
    const evalIdx = evaluatedIdx(p, ex.chosen[p.id] || []);
    p.entries.forEach((e, i) => {
      if (e.group && !evalIdx.has(i)) return; // nem kért értékelést (pl. II.B harmadik feladata)
      const q = question(e.qid); if (!q) return;
      const r = ex.resp[e.qid];
      const it = { qid: e.qid, part: p.title, pts: e.pts, got: 0, auto: true, tid: q.tid, resp: r };
      if (q.type === 'essay') { it.auto = false; it.self = true; it.text = r || ''; }
      else if (q.type === 'task') {
        it.partRes = q.parts.map((pp, k) => { const ok = checkPart(pp, (r || [])[k] ?? '').ok; return { ok, pts: pp.pts, got: ok ? pp.pts : 0 }; });
        it.got = it.partRes.reduce((a, b) => a + b.got, 0); it.selfPartial = true;
      } else {
        const res = (r == null || (typeof r === 'string' && !r.trim())) ? { ok: false, score: 0 } : check(q, r);
        it.ok = res.ok; it.got = res.ok ? e.pts : Math.floor((res.score || 0) * e.pts);
        if (!res.ok && ['mc', 'tf', 'num', 'text'].includes(q.type)) it.got = 0;
      }
      items.push(it);
    });
  });
  const res = { id: ex.id, sid, date: ex.date, only: ex.only, items, finished: false, partsMeta: ex.parts.map(p => ({ title: p.title, points: p.points })) };
  S().exams.push(res); S().examInProgress = null; save(true);
  location.replace(`#/proba/eredmeny/${res.id}`);
}

function partResp(pp, v) {
  if (v == null || String(v).trim() === '') return '(üres)';
  if (pp.type === 'mc') return inline(pp.opts[Number(v)] ?? '(üres)');
  return esc(String(v));
}
function respText(q, r) {
  if (r == null || r === '' || (Array.isArray(r) && !r.length)) return '(nem válaszoltál)';
  const opts = q.type === 'tf' ? ['Igaz', 'Hamis'] : q.opts;
  if (q.type === 'mc' || q.type === 'tf') return inline(opts[r]);
  if (q.type === 'multi') return r.map(i => inline(opts[i])).join('; ');
  if (q.type === 'order') return r.map(i => inline(q.items[i])).join(' → ');
  if (q.type === 'match') return r.map((j, i) => `${inline(q.pairs[i][0])} → ${j >= 0 ? inline(q.pairs[j][1]) : '–'}`).join('; ');
  if (q.type === 'cloze') return r.map((v, i) => `${i + 1}. ${esc(v || '–')}`).join(' · ');
  return esc(String(r));
}

function totals(e) {
  const got = e.items.reduce((a, i) => a + (i.got || 0) + (i.extra || 0), 0);
  const max = e.partsMeta.reduce((a, p) => a + p.points, 0);
  return { got: Math.min(got, max), max };
}

export function examResult(main, id) {
  const s = S(); const e = s.exams.find(x => x.id === id);
  if (!e) { main.innerHTML = '<div class="card">Nem található ez az eredmény.</div>'; return; }
  const x = subj(e.sid);
  const pending = e.items.filter(i => i.self && i.selfGot == null);
  const render = () => {
    const { got, max } = totals(e);
    const p = Math.round(100 * got / max);
    const below12 = p < 12;
    const grade = below12 ? 1 : gradeFromPct(p);
    e.got = got; e.max = max; e.pct = p; e.grade = grade;
    const byPart = {}; e.items.forEach(i => { (byPart[i.part] ||= { got: 0, max: 0 }); byPart[i.part].got += (i.got || 0) + (i.extra || 0); byPart[i.part].max += i.pts; });
    const byTopic = {}; e.items.forEach(i => { if (!i.tid) return; (byTopic[i.tid] ||= { got: 0, max: 0 }); byTopic[i.tid].got += (i.got || 0) + (i.extra || 0); byTopic[i.tid].max += i.pts; });
    const weak = Object.entries(byTopic).filter(([, v]) => v.max && v.got / v.max < 0.6).sort((a, b) => a[1].got / a[1].max - b[1].got / b[1].max);
    const stillPending = e.items.filter(i => i.self && i.selfGot == null).length;
    main.innerHTML = `${crumbs([['Próbaérettségi', '#/proba'], [x.name, `#/proba/${e.sid}`], ['Eredmény']])}
    <div class="card center"><div style="width:150px;margin:0 auto">${mascotSVG(p >= 60 ? 'celebrate' : p >= 25 ? 'grad' : 'encourage')}</div>
     <h1>${esc(x.name)} – próbaérettségi eredménye</h1>
     ${stillPending ? `<div class="box tip">Még ${stillPending} önértékelést igénylő feladat (szövegalkotás vagy gyakorlati feladat) pontozása hiányzik – lent tudod megadni. Addig az eredmény hiányos.</div>` : ''}
     <div class="row" style="justify-content:center;gap:24px"><div><div class="score-big">${got} / ${max}</div><div class="muted">pont</div></div><div><div class="score-big">${p}%</div><div class="muted">eredmény</div></div><div><div class="grade">${grade}</div><div class="muted">becsült jegy</div></div></div>
     <p class="mt">${GRADE_NAMES[grade]} – <b>becslés</b>${x.mock.oralNote ? ', ' + esc(x.mock.oralNote) : ''}. ${below12 ? 'Az írásbeli vizsgarészen legalább 12% kell – ezt most még nem érted el, de innen csak felfelé vezet az út! 💗' : ''}</p>
     <p class="small muted">Ponthatárok (középszint): 80–100% jeles, 60–79% jó, 40–59% közepes, 25–39% elégséges, 0–24% elégtelen; vizsgarészenként legalább 12% szükséges. Ez a saját gyakorlófeladatokon elért eredmény, nem garantálja a vizsgaeredményt.</p></div>
    <div class="grid g2">
     <div class="card"><h2>Részenként</h2>${Object.entries(byPart).map(([k, v]) => `<div class="mb"><div class="spread small"><b>${esc(k)}</b><span>${v.got}/${v.max}</span></div>${bar(100 * v.got / (v.max || 1))}</div>`).join('')}</div>
     <div class="card"><h2>Témakörönként</h2>${Object.entries(byTopic).map(([k, v]) => `<div class="mb"><div class="spread small"><b>${esc(topic(e.sid, k)?.title || k)}</b><span>${v.got}/${v.max}</span></div>${bar(100 * v.got / (v.max || 1), v.got / v.max >= 0.6 ? 'ok' : '')}</div>`).join('')}</div>
    </div>
    ${weak.length ? `<div class="card"><h2>🧭 Javasolt következő lépések</h2><ul>${weak.slice(0, 5).map(([tid]) => `<li><b>${esc(topic(e.sid, tid)?.title || tid)}</b>: <a href="#/lecke/${e.sid}/${tid}">lecke átnézése</a> · <a href="#/gyakorlas/${e.sid}/${tid}/segitett">segített gyakorlás</a></li>`).join('')}</ul><p class="small muted">A hibás feladatokat betettem a hibafüzetbe is.</p></div>` : ''}
    <h2 class="mt">Feladatonként – részletes magyarázattal</h2>
    <div id="items"></div>`;
    const wrap = $('#items');
    e.items.forEach((it, idx) => {
      const q = question(it.qid); if (!q) return;
      const box = document.createElement('div'); box.className = 'card';
      let body = '';
      if (q.type === 'essay') {
        const maxR = q.rubric.reduce((a, r) => a + r.p, 0);
        body = `<div class="qtext">${md(q.q)}</div><div class="exp-sec"><h4>${q.practical ? 'Jegyzeteid' : `A te szöveged (${(it.text || '').trim().split(/\s+/).filter(Boolean).length} szó)`}</h4><div style="white-space:pre-wrap">${esc(it.text || '(üres)')}</div></div>
          ${it.selfGot == null ? `<div data-rub></div>` : `<p class="box ok">Önértékelés: ${it.selfRaw}/${maxR} szempontpont → <b>${it.got} / ${it.pts} vizsgapont</b> (arányosan átszámítva).</p>`}
          <details class="exp-sec"><summary><b>${q.practical ? '🪜 Megoldás lépésről lépésre' : '📄 Mintamegoldás és értékelési útmutató'}</b></summary>${md(q.model || '')}${q.modelNotes ? md(q.modelNotes) : ''}</details>`;
      } else if (q.type === 'task') {
        body = `${q.listen ? `<details class="small"><summary>A hallott szöveg átirata</summary><div lang="en">${md(q.listen)}</div></details>` : ''}<div class="qtext">${md(q.q)}</div>${q.parts.map((pp, k) => { const pr = it.partRes[k]; const sp = (it.partial || {})[k] || 0; return `<div class="part"><div class="spread"><b>${pp.label || String.fromCharCode(97 + k) + ')'}</b><span class="pts">${pr.got + sp}/${pp.pts} pont</span></div>${md(pp.q)}
          <p class="small">Válaszod: <b>${partResp(pp, (it.resp || [])[k])}</b> · Helyes: <b>${partAnswer(pp)}${pp.unit ? ' ' + esc(pp.unit) : ''}</b> ${pr.ok ? '✅' : '❌'}</p>
          ${pp.exp || (pp.steps && pp.steps.length) ? `<details class="exp-sec" ${pr.ok ? '' : 'open'}><summary><b>🪜 Magyarázat, megoldás lépésről lépésre</b></summary>${pp.exp ? md(pp.exp) : ''}<ol class="steps">${(pp.steps || []).map(st => `<li>${md(st)}</li>`).join('')}</ol></details>` : ''}
          ${!pr.ok && pp.rubric ? `<div class="exp-sec rubric"><h4>Részpontok (önértékelés): mely lépések voltak meg a megoldásodban?</h4>${pp.rubric.map((rb, j) => `<label class="check"><input type="checkbox" data-part="${idx}:${k}:${j}" data-p="${rb.p}" ${((it.partialSel || {})[k] || []).includes(j) ? 'checked' : ''}> ${rb.p} pont – ${inline(rb.t)}</label>`).join('')}<p class="tiny muted">A végeredmény hibás volt, de a vizsgán a helyes lépésekért részpont jár. Csak azt jelöld be, ami tényleg szerepelt a megoldásodban! (Legfeljebb ${pp.pts - 1} pont.)</p></div>` : ''}</div>`; }).join('')}`;
      } else {
        body = `<div class="spread"><span class="small muted">${esc(it.part)} · ${esc(topic(e.sid, q.tid)?.title || '')}</span><span class="pts">${it.got}/${it.pts} pont</span></div>
          ${q.ctx ? `<details class="small"><summary>Szöveg / forrás</summary>${md(q.ctx)}</details>` : ''}<div class="qtext">${md(q.q)}</div>
          ${it.ok ? '' : `<p class="small">Válaszod: <b>${respText(q, it.resp)}</b></p>`}
          <p>${it.ok ? '✅ Helyes válasz.' : '❌ A helyes válasz:'} ${it.ok ? '' : answerText(q)}</p>
          <details class="exp-sec" ${it.ok ? '' : 'open'}><summary><b>🤔 Magyarázat</b></summary>${md(q.exp)}${q.steps ? `<ol class="steps">${q.steps.map(st => `<li>${md(st)}</li>`).join('')}</ol>` : ''}${q.mis ? `<p><b>Gyakori hiba:</b> ${inline(q.mis)}</p>` : ''}</details>`;
      }
      box.innerHTML = `<div class="spread"><b>${idx + 1}. feladat</b><span class="pts">${(it.got || 0) + (it.extra || 0)}/${it.pts} pont</span></div>` + body;
      wrap.appendChild(box);
      if (q.type === 'essay' && it.selfGot == null) {
        const maxR = q.rubric.reduce((a, r) => a + r.p, 0);
        const rb = box.querySelector('[data-rub]'); rb.innerHTML = rubricHTML(q, maxR);
        const recalc = () => { const sum = $$('[data-rp]', rb).reduce((a, i) => a + Number(i.value || 0), 0); $('[data-sum]', rb).textContent = `${sum} / ${maxR} pont`; return sum; };
        $$('[data-rp]', rb).forEach(i => i.addEventListener('change', recalc)); recalc();
        $('[data-save-self]', rb).addEventListener('click', () => { const sum = recalc(); it.selfRaw = sum; it.selfGot = Math.round(it.pts * sum / maxR); it.got = it.selfGot; save(true); render(); });
      }
      $$('[data-part]', box).forEach(c => c.addEventListener('change', () => {
        const [ii, k] = c.dataset.part.split(':').map(Number);
        const pp = q.parts[k];
        const sel = $$(`[data-part^="${ii}:${k}:"]`, box).filter(z => z.checked);
        let sp = sel.reduce((a, z) => a + Number(z.dataset.p), 0); sp = Math.min(sp, pp.pts - 1);
        it.partial = it.partial || {}; it.partial[k] = sp;
        it.partialSel = it.partialSel || {}; it.partialSel[k] = sel.map(z => Number(z.dataset.part.split(':')[2]));
        it.extra = Object.values(it.partial).reduce((a, b) => a + b, 0);
        save(); render();
      }));
    });
    renderMath(main);
    if (!e.finished && !stillPending) {
      e.finished = true;
      // a hibás feladatok bekerülnek a hibafüzetbe, a témakör-statisztikába is
      e.items.forEach(it => { const q = question(it.qid); if (q && it.auto && q.type !== 'task') record(q, { ok: !!it.ok, score: it.ok ? 1 : 0 }, { exam: true, mode: 'exam' }); });
      addXP(60, 'Próbaérettségi befejezve'); markActivity('mock', e.sid, null); planProgress('mock', e.sid); checkBadges(); save(true); refreshChrome();
      toast('📝 Próbaérettségi kész! +60 XP');
    }
  };
  // a válaszokat is eltároljuk a feladatnál a megjelenítéshez
  render();
}
