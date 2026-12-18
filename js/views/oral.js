// Szóbeli felkészülés: hivatalos információk, mintatételek, vázlat, mintafelelet, kiegészítő kérdések,
// felkészülési és felelési időzítő, hangfelvétel (ha a böngésző engedi), önértékelés.
import { S, save } from '../store.js';
import { esc, $, $$, dayKey, renderMath, toast, speak, canSpeak } from '../util.js';
import { md, inline } from '../md.js';
import { allSubjects, subj } from '../content.js';
import { addXP, markActivity, checkBadges } from '../engine.js';
import { planProgress } from '../planner.js';
import { mascotSay, mascotSVG, crumbs } from './common.js';
import { refreshChrome } from '../app.js';

export function oralHome(main) {
  main.innerHTML = `<h1>🎤 Szóbeli felkészülés</h1>
  <div class="card">${mascotSay('encourage', 'A szóbelin nem csak a tudás számít, hanem az is, hogyan mondod el. Gyakoroljunk hangosan, időre – én figyelek az órára!')}</div>
  <div class="grid g2">${allSubjects().map(x => `<div class="card"><h2>${x.icon} ${esc(x.name)}</h2><p class="small">${inline(x.oral?.short || '')}</p><p class="small muted">${x.oral?.items.length || 0} kidolgozott minta</p><a class="btn" href="#/szobeli/${x.id}">Megnyitás</a></div>`).join('')}</div>`;
}

export function oralSubject(main, sid) {
  const x = subj(sid); const o = x.oral; const s = S();
  main.innerHTML = `${crumbs([['Szóbeli', '#/szobeli'], [x.name]])}<h1>🎤 ${esc(x.name)} – szóbeli</h1>
  <div class="card lesson">${md(o.intro)}</div>
  <h2>Mintatételek és gyakorlás</h2>
  ${o.items.map(it => `<div class="topic"><div class="tinfo"><b>${inline(it.title)}</b><div class="tiny muted">${esc(it.kind || '')}${s.oral[it.id]?.practiced ? ` · gyakorolva: ${s.oral[it.id].practiced}×` : ''}</div></div><div class="tact"><a class="btn sm" href="#/szobeli/${sid}/${it.id}">Megnyitás</a></div></div>`).join('')}
  <p class="small muted mt">A hivatalos tételsort középszinten az iskolád állítja össze a vizsgakövetelmények alapján. Az itt található tételek <b>saját mintatételek</b>, amelyek a gyakori témaköröket fedik le.</p>`;
}

let timerInt = null; let rec = null; let chunks = [];
export function oralItem(main, sid, id) {
  const x = subj(sid); const o = x.oral; const it = o.items.find(i => i.id === id);
  if (!it) throw new Error('Ismeretlen tétel');
  const s = S(); const prepDef = o.prepMin ?? 30, talkDef = o.talkMin ?? 15;
  main.innerHTML = `${crumbs([['Szóbeli', '#/szobeli'], [x.name, `#/szobeli/${sid}`], [it.title]])}
  <h1>${inline(it.title)}</h1>
  <div class="card"><h2>⏱ Gyakorlás időre</h2>
    <p class="small">1) Felkészülés: írj vázlatot (papírra vagy ide). 2) Felelet: mondd el hangosan, szabad előadásban. 3) Értékeld magad a szempontok alapján.</p>
    <div class="row"><label class="small">Felkészülés <input type="number" min="1" max="60" value="${prepDef}" data-prep style="width:80px;display:inline-block"> perc</label><label class="small">Felelet <input type="number" min="1" max="30" value="${talkDef}" data-talk style="width:80px;display:inline-block"> perc</label></div>
    <p class="tiny muted">${esc(o.timeNote || '')}</p>
    <div class="row mt"><button class="btn" data-startprep>▶ Felkészülés indítása</button><button class="btn sec" data-starttalk>🎙 Felelet indítása</button><span class="timer" data-timer>–</span></div>
    ${it.task ? `<div class="box info mt" data-task><span class="box-title">A tétel feladata</span>${md(it.task)}${canSpeak() && sid === 'ang' ? `<button class="btn sm sec mt" data-read>🔊 A vizsgáztató kérdéseinek felolvasása</button>` : ''}</div>` : ''}
    <div class="field mt"><label for="notes">Vázlatod</label><textarea id="notes" rows="6" placeholder="Kulcsszavak, sorrend, példák…">${esc(s.oral[id]?.notes || '')}</textarea></div>
    <div class="row" data-recrow>${window.MediaRecorder ? '<button class="btn sec" data-rec>⏺ Hangfelvétel</button><span class="small muted">A felvétel csak ezen az eszközön, ideiglenesen marad meg – visszahallgathatod magad.</span>' : '<span class="small muted">A böngésződ nem támogatja a hangfelvételt – mondd el hangosan, és figyeld meg magad!</span>'}</div>
    <div data-audio></div>
  </div>
  <details class="card" open><summary><b>🧭 Vázlat – erre építsd fel a feleletet</b></summary><div class="lesson mt">${it.outline.map((p, i) => `<p><b>${i + 1}.</b> ${inline(p)}</p>`).join('')}</div></details>
  <details class="card"><summary><b>🗣️ Mintafelelet</b> <span class="small muted">(előbb próbáld meg magad!)</span></summary><div class="lesson mt">${md(it.answer)}</div></details>
  <details class="card"><summary><b>❓ Lehetséges kiegészítő kérdések</b></summary><div class="lesson mt"><ul>${it.followups.map(f => `<li>${inline(f)}</li>`).join('')}</ul></div></details>
  ${it.tips ? `<details class="card"><summary><b>💡 Tippek ehhez a tételhez</b></summary><div class="lesson mt">${md(it.tips)}</div></details>` : ''}
  <div class="card"><h2>📋 Önértékelés</h2><p class="small muted">A szempontok a hivatalos értékelési szempontokhoz igazodnak, a pontok megosztása azonban részben saját becslés. Légy őszinte magaddal!</p>
   ${o.rubric.map((r, i) => `<div class="field"><label>${esc(r.c)} <span class="pts">max. ${r.p}</span></label><div class="small muted">${inline(r.d)}</div><select data-or="${i}">${Array.from({ length: r.p + 1 }, (_, k) => `<option value="${k}">${k} pont</option>`).join('')}</select></div>`).join('')}
   <p><b>Összesen: <span data-osum></span></b></p><button class="btn" data-osave>Gyakorlás mentése</button></div>`;
  renderMath(main);
  const maxO = o.rubric.reduce((a, r) => a + r.p, 0);
  const recalc = () => { const v = $$('[data-or]').reduce((a, i) => a + Number(i.value), 0); $('[data-osum]').textContent = `${v} / ${maxO}`; return v; };
  $$('[data-or]').forEach(i => i.addEventListener('change', recalc)); recalc();
  $('#notes').addEventListener('input', (e) => { (s.oral[id] ||= {}).notes = e.target.value; save(); });
  const runTimer = (min, label, done) => {
    clearInterval(timerInt); const end = Date.now() + min * 60000; const t = $('[data-timer]');
    const tick = () => { const left = Math.max(0, end - Date.now()); const m = Math.floor(left / 60000), sec = Math.floor(left % 60000 / 1000); if (!t.isConnected) return clearInterval(timerInt); t.textContent = `${label}: ${m}:${String(sec).padStart(2, '0')}`; t.classList.toggle('low', left < 60000); if (left <= 0) { clearInterval(timerInt); done && done(); } };
    tick(); timerInt = setInterval(tick, 1000);
  };
  $('[data-startprep]').addEventListener('click', () => runTimer(Number($('[data-prep]').value) || prepDef, 'Felkészülés', () => toast('Letelt a felkészülési idő! Jöhet a felelet. 🎤', 4000)));
  $('[data-starttalk]').addEventListener('click', () => runTimer(Number($('[data-talk]').value) || talkDef, 'Felelet', () => toast('Lejárt a felelet ideje. Most értékeld magad! 📋', 4000)));
  $('[data-read]')?.addEventListener('click', () => speak(it.speakText || it.followups.join(' ... ')));
  const rb = $('[data-rec]');
  rb && rb.addEventListener('click', async () => {
    if (rec && rec.state === 'recording') { rec.stop(); rb.textContent = '⏺ Hangfelvétel'; return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks = []; rec = new MediaRecorder(stream);
      rec.ondataavailable = e => chunks.push(e.data);
      rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); const url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })); $('[data-audio]').innerHTML = `<audio controls src="${url}" class="mt" style="width:100%"></audio>`; };
      rec.start(); rb.textContent = '⏹ Felvétel leállítása';
    } catch { toast('Nem kaptam engedélyt a mikrofonhoz. A felvétel nélkül is tudsz gyakorolni!', 4000); }
  });
  $('[data-osave]').addEventListener('click', () => {
    const v = recalc(); const o2 = s.oral[id] ||= {};
    o2.practiced = (o2.practiced || 0) + 1; o2.self = v; o2.max = maxO; o2.last = dayKey();
    addXP(25, 'Szóbeli gyakorlás'); markActivity('oral', sid, null); planProgress('oral', sid); checkBadges(); save(); refreshChrome();
    toast('Elmentve! Büszke vagyok rád! 🎤💗');
  });
  return () => { clearInterval(timerInt); if (rec && rec.state === 'recording') rec.stop(); };
}
