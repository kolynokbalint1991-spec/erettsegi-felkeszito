// Gyors ismétlés: szókártyák (ismétlési ütemezéssel), tömör összefoglalók, képletek, történelmi idővonal
import { S, save } from '../store.js';
import { esc, $, $$, dayKey, addDays, renderMath, shuffle, speak, toast } from '../util.js';
import { md, inline } from '../md.js';
import { allSubjects, subj, topic } from '../content.js';
import { addXP, markActivity, checkBadges } from '../engine.js';
import { planProgress } from '../planner.js';
import { renderQuestion } from '../question.js';
import { mascotSay, mascotSVG, crumbs } from './common.js';
import { refreshChrome } from '../app.js';

const FBOX = [0, 1, 2, 5, 11, 25];
function cardsOf(sid, tid) {
  const x = subj(sid); const out = [];
  x.topics.filter(t => !tid || t.id === tid).forEach(t => (t.flash || []).forEach((c, i) => out.push({ id: `${sid}:${t.id}:${i}`, f: c[0], b: c[1], tid: t.id, en: sid === 'ang' })));
  if (!tid && x.extras && x.extras.flash) x.extras.flash.forEach((c, i) => out.push({ id: `${sid}:x:${i}`, f: c[0], b: c[1], en: sid === 'ang', tid: c[2] }));
  return out;
}
function dueCount(sid) { const s = S(); const k = dayKey(); return cardsOf(sid).filter(c => { const f = s.flash[c.id]; return !f || f.due <= k; }).length; }

export function reviewHome(main) {
  const subs = allSubjects();
  main.innerHTML = `<h1>🃏 Gyors ismétlés</h1>
  <div class="card">${mascotSay('books', 'Rövid, de rendszeres ismétléssel a tudás hosszú távon megmarad. Előbb próbáld meg felidézni a választ, csak utána fordítsd meg a kártyát!')}</div>
  <div class="grid g2">${subs.map(x => `<div class="card"><h2>${x.icon} ${esc(x.name)}</h2><p class="small muted">${cardsOf(x.id).length} kártya · ma esedékes vagy új: ${dueCount(x.id)}</p>
    <div class="row"><a class="btn" href="#/ismetles/${x.id}">Szókártyák</a>${x.id === 'mat' ? '<a class="btn sec" href="#/kepletek">📐 Képletek</a>' : ''}${x.id === 'tor' ? '<a class="btn sec" href="#/idovonal">⏳ Évszámok, idővonal</a>' : ''}</div>
    <details class="mt"><summary><b>📄 Tömör összefoglalók témakörönként</b></summary><div class="lesson">${x.topics.map(t => `<h3>${esc(t.title)}</h3>${md(t.sum || t.need || '')}`).join('')}</div></details></div>`).join('')}</div>`;
}

export function flashcards(main, sid, tid) {
  const x = subj(sid); const s = S(); const k = dayKey();
  let cards = cardsOf(sid, tid);
  const due = cards.filter(c => s.flash[c.id] && s.flash[c.id].due <= k);
  const fresh = cards.filter(c => !s.flash[c.id]);
  let deck = shuffle(due).concat(shuffle(fresh)).slice(0, 20);
  if (!deck.length) deck = shuffle(cards).slice(0, 12);
  const topicsWithCards = x.topics.filter(t => (t.flash || []).length);
  let i = 0, known = 0;
  const frame = () => `${crumbs([['Gyors ismétlés', '#/ismetles'], [x.name]])}<div class="spread"><h1 class="mb0">🃏 ${esc(x.name)}${tid ? ': ' + esc(topic(sid, tid)?.title || '') : ''}</h1>
     <select data-tsel aria-label="Témakör"><option value="">Minden témakör</option>${topicsWithCards.map(t => `<option value="${t.id}" ${t.id === tid ? 'selected' : ''}>${esc(t.title)}</option>`).join('')}</select></div>`;
  const show = () => {
    if (i >= deck.length) {
      markActivity('flash', sid, tid); planProgress('flash', sid, tid); addXP(Math.min(15, known * 2), 'Szókártyák'); checkBadges(); save(); refreshChrome();
      main.innerHTML = frame() + `<div class="card center"><div style="width:150px;margin:0 auto">${mascotSVG('celebrate')}</div><h2>Kész a kör! 🎉</h2><p>${known} / ${deck.length} kártyát tudtál elsőre.</p><p class="small muted">Amit nem tudtál, holnap újra elővesszük; amit tudtál, egyre ritkábban jön elő.</p><div class="row" style="justify-content:center"><a class="btn" href="#/ismetles/${sid}${tid ? '/' + tid : ''}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')),0)">Még egy kör</a><a class="btn sec" href="#/ismetles">Vissza</a></div></div>`;
      bindSel(); return;
    }
    const c = deck[i];
    main.innerHTML = frame() + `<p class="small muted center">${i + 1} / ${deck.length} · Gondold végig a választ, aztán fordítsd meg!</p>
    <div class="flash" data-flash><div class="flash-inner">
      <div class="flash-face"><span class="tiny muted">${esc(topic(sid, c.tid)?.title || '')}</span><div>${md(c.f)}</div>${c.en ? `<button class="speak" data-speak="${esc(c.f.replace(/[*_`]/g, ''))}" aria-label="Felolvasás">🔊</button>` : ''}</div>
      <div class="flash-face flash-back"><div>${md(c.b)}</div></div></div></div>
    <div class="row mt" style="justify-content:center" data-pre><button class="btn big" data-flip>🔄 Megfordítom</button></div>
    <div class="row mt hidden" style="justify-content:center" data-post><button class="btn sec" data-r="0">😕 Nem tudtam</button><button class="btn sec" data-r="1">🤏 Részben</button><button class="btn ok" data-r="2">😊 Tudtam</button></div>`;
    renderMath(main); bindSel();
    const fl = $('[data-flash]');
    const flip = () => { fl.classList.add('flipped'); $('[data-pre]').classList.add('hidden'); $('[data-post]').classList.remove('hidden'); $('[data-r="2"]').focus(); };
    $('[data-flip]').addEventListener('click', flip); fl.addEventListener('click', (e) => { if (!e.target.closest('button')) flip(); });
    $$('[data-r]').forEach(b => b.addEventListener('click', () => {
      const r = Number(b.dataset.r); const f = s.flash[c.id] ||= { box: 0, due: k };
      if (r === 2) { f.box = Math.min(5, f.box + 1); known++; } else if (r === 1) f.box = Math.max(1, f.box); else f.box = 0;
      f.due = addDays(k, Math.max(1, FBOX[f.box])); save(); i++; show();
    }));
  };
  const bindSel = () => { const sel = $('[data-tsel]'); sel && sel.addEventListener('change', () => location.hash = `#/ismetles/${sid}${sel.value ? '/' + sel.value : ''}`); };
  show();
}

export function formulas(main) {
  const x = subj('mat');
  main.innerHTML = `${crumbs([['Matematika', '#/targy/mat'], ['Képletgyűjtemény']])}<h1>📐 Képletgyűjtemény és a függvénytábla használata</h1>
  <div class="card lesson">${md(x.extras.formulas)}</div>`;
}

export function timeline(main) {
  const x = subj('tor'); const ev = x.extras.events;
  const eras = [...new Set(ev.map(e => e.era))];
  let filter = '';
  const draw = () => {
    const list = ev.filter(e => !filter || e.era === filter);
    let lastEra = '';
    $('#tl').innerHTML = list.map((e, i) => { const head = e.era !== lastEra ? `<div class="tl-era">${esc(e.era)}</div>` : ''; lastEra = e.era; return head + `<div class="tl-item"><button type="button" data-ev="${ev.indexOf(e)}" aria-expanded="false"><span class="tl-year">${esc(e.y)}</span><b>${esc(e.t)}</b><div class="small muted">${esc(e.short || '')}</div></button><div class="tl-det hidden" data-det="${ev.indexOf(e)}"></div></div>`; }).join('');
    $$('[data-ev]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.ev); const e = ev[idx]; const det = $(`[data-det="${idx}"]`);
      const open = det.classList.toggle('hidden') === false; b.setAttribute('aria-expanded', open);
      if (open && !det.innerHTML) {
        det.innerHTML = `<div class="card" style="margin-top:6px">
          <div class="tblwrap"><table><tbody>
          <tr><th>Mi történt?</th><td>${inline(e.what)}</td></tr>
          <tr><th>Mikor és hol?</th><td>${inline(e.y)}${e.where ? ' – ' + inline(e.where) : ''}</td></tr>
          ${e.who ? `<tr><th>Kik vettek részt?</th><td>${inline(e.who)}</td></tr>` : ''}
          </tbody></table></div>
          <div class="flow"><div class="fbox"><b>Előzmények, okok</b>${inline(e.why)}</div><div class="arrow" aria-hidden="true">➜</div><div class="fbox"><b>Esemény</b>${inline(e.t)}</div><div class="arrow" aria-hidden="true">➜</div><div class="fbox"><b>Következmények</b>${inline(e.after)}</div></div>
          ${e.link ? `<p><b>🔗 Kapcsolódások:</b> ${inline(e.link)}</p>` : ''}
          ${e.imp ? `<div class="box info"><span class="box-title">🎓 Miért fontos az érettségin?</span>${inline(e.imp)}</div>` : ''}
          ${e.tid ? `<a class="btn sm sec" href="#/lecke/tor/${e.tid}">📘 Kapcsolódó lecke</a> <a class="btn sm sec" href="#/gyakorlas/tor/${e.tid}/segitett">✏️ Gyakorlás</a>` : ''}</div>`;
      }
    }));
  };
  main.innerHTML = `${crumbs([['Történelem', '#/targy/tor'], ['Idővonal']])}<h1>⏳ Interaktív történelmi idővonal</h1>
  <div class="card">${mascotSay('think', 'A történelem nem évszámok listája, hanem okok és következmények láncolata. Kattints egy eseményre: megmutatom, mi vezetett hozzá, és mi lett belőle!')}
   <div class="row mt"><label for="era" class="small">Korszak:</label><select id="era" style="max-width:340px"><option value="">Minden korszak</option>${eras.map(e => `<option>${esc(e)}</option>`).join('')}</select><button class="btn sec" data-game>🎲 Időrend-játék</button></div></div>
  <div id="game"></div>
  <div class="tl-wrap" id="tl"></div>`;
  $('#era').addEventListener('change', (e) => { filter = e.target.value; draw(); });
  $('[data-game]').addEventListener('click', () => {
    const pool = ev.filter(e => e.sort != null && (!filter || e.era === filter));
    const pick = shuffle(pool).slice(0, 4).sort((a, b) => a.sort - b.sort);
    if (pick.length < 3) { toast('Ebben a korszakban kevés az esemény – válassz „Minden korszak”-ot!'); return; }
    const q = { id: 'tl-game', sid: 'tor', tid: pick[0].tid || 'kozepkor', type: 'order', d: 1, q: 'Állítsd időrendbe az eseményeket! (Felül legyen a legkorábbi.)', items: pick.map(e => e.t),
      exp: 'A helyes sorrend évszámokkal: ' + pick.map(e => `**${e.y}** – ${e.t}`).join('; ') + '.',
      steps: pick.map(e => `**${e.y}**: ${e.t} – ${e.short || ''}`), simple: 'Keresd meg először a legkorábbit (melyik történt legrégebben?), aztán a következőt. Segít, ha a korszakokra gondolsz: ókor → középkor → újkor → jelenkor.',
      tip: 'Évszám helyett jegyezd meg az ok-okozati láncot: ha tudod, mi miből következett, a sorrend magától adódik.', noSim: true };
    renderQuestion($('#game'), q, { mode: 'indep', noRecord: true, noSimilar: true, onNext: () => { $('#game').innerHTML = ''; }, nextLabel: 'Bezárás' });
    $('#game').scrollIntoView({ behavior: 'smooth' });
  });
  draw();
}
