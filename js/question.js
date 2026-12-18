// Egy kérdés megjelenítése, ellenőrzése és a részletes, többféle magyarázat.
import { esc, shuffle, renderMath, wordCount, speak, canSpeak, $ , $$ } from './util.js';
import { md, inline } from './md.js';
import { mascotSVG, MSG, pick } from './mascot.js';
import { check, record, similarQuestion } from './engine.js';
import { topicOf, subj } from './content.js';
import { S, save } from './store.js';

const KEYS = 'ABCDEFGH';
const TYPE_LABEL = { mc: 'Feleletválasztós', tf: 'Igaz / hamis', multi: 'Több helyes válasz', num: 'Számolós', text: 'Rövid válasz', order: 'Sorba rendezés', match: 'Párosítás', cloze: 'Kiegészítés', essay: 'Szövegalkotás', task: 'Összetett feladat' };
const DIFF = ['', 'Alap', 'Közepes', 'Vizsgaszint'];

export function srcTag(q) {
  if (q.src && typeof q.src === 'object' && q.src.off) return `<span class="tag off" title="${esc(q.src.ref || '')}">Hivatalos érettségi feladat</span>`;
  if (q.src === 'gen') return `<span class="tag own" title="A program által generált, saját gyakorlófeladat">Generált gyakorlófeladat</span>`;
  return `<span class="tag own" title="Saját készítésű gyakorlófeladat, nem hivatalos érettségi feladat">Saját gyakorlófeladat</span>`;
}

// Rendezett megjelenítés: a válaszlehetőségek sorrendjét keverjük, de az eredeti indexet megtartjuk
function prepare(q) {
  const v = { q };
  if (q.type === 'mc' || q.type === 'multi') v.order = q.keep ? q.opts.map((_, i) => i) : shuffle(q.opts.map((_, i) => i));
  if (q.type === 'tf') { v.order = [0, 1]; }
  if (q.type === 'order') v.order = (() => { let o; do { o = shuffle(q.items.map((_, i) => i)); } while (o.every((x, i) => x === i) && q.items.length > 1); return o; })();
  if (q.type === 'match') v.rorder = shuffle(q.pairs.map((_, i) => i));
  return v;
}
const optsOf = (q) => q.type === 'tf' ? ['Igaz', 'Hamis'] : q.opts;

export function answerText(q) {
  switch (q.type) {
    case 'mc': case 'tf': return inline(optsOf(q)[q.a]);
    case 'multi': return q.a.map(i => inline(q.opts[i])).join('; ');
    case 'num': return (q.ans ? inline(q.ans) : esc(String(Array.isArray(q.a) ? q.a.join(' vagy ') : q.a).replace('.', ','))) + (q.unit ? ' ' + esc(q.unit) : '');
    case 'text': return inline(q.a[0]) + (q.a.length > 1 ? ` <span class="muted small">(elfogadható még: ${q.a.slice(1).map(inline).join(', ')})</span>` : '');
    case 'order': return '<ol>' + q.items.map(x => `<li>${inline(x)}</li>`).join('') + '</ol>';
    case 'match': return '<ul>' + q.pairs.map(p => `<li>${inline(p[0])} → <b>${inline(p[1])}</b></li>`).join('') + '</ul>';
    case 'cloze': return q.a.map((a, i) => `${i + 1}. <b>${inline(a[0])}</b>`).join(' · ');
    default: return '';
  }
}

function inputHTML(q, v, mode) {
  const dis = '';
  switch (q.type) {
    case 'mc': case 'tf': case 'multi':
      return `<div class="opts" role="${q.type === 'multi' ? 'group' : 'radiogroup'}" aria-label="Válaszlehetőségek">${v.order.map((oi, k) =>
        `<button type="button" class="opt" data-oi="${oi}" role="${q.type === 'multi' ? 'checkbox' : 'radio'}" aria-checked="false"><span class="key">${KEYS[k]}</span><span>${inline(optsOf(q)[oi])}</span></button>`).join('')}</div>` +
        (q.type === 'multi' ? '<p class="small muted mt">Több helyes válasz is lehet – jelöld meg mindet!</p>' : '');
    case 'num':
      return `<div class="ansrow"><input data-ans type="text" aria-label="Válaszod (szám)" inputmode="decimal" autocomplete="off" placeholder="Írd be a számot (pl. 12,5)" ${dis}>${q.unit ? `<span class="unit">${esc(q.unit)}</span>` : ''}</div><p class="tiny muted mt0" style="margin-top:6px">Tizedesvessző és tizedespont is jó. Tört is beírható (pl. 3/4).</p>`;
    case 'text':
      return `<div class="ansrow"><input data-ans type="text" aria-label="Válaszod" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Írd be a válaszod"></div>`;
    case 'order':
      return `<ol class="order-list" data-olist>${v.order.map(i => `<li data-i="${i}"><span>${inline(q.items[i])}</span><button type="button" class="btn sm sec" data-mv="-1" aria-label="Feljebb">▲</button><button type="button" class="btn sm sec" data-mv="1" aria-label="Lejjebb">▼</button></li>`).join('')}</ol><p class="small muted">${esc(q.orderHint || 'Rendezd sorba a nyilakkal (felül legyen az első)!')}</p>`;
    case 'match':
      return q.pairs.map((p, i) => `<div class="match-row"><div>${inline(p[0])}</div><select data-m="${i}" aria-label="Párja: ${esc(p[0])}"><option value="">– válassz –</option>${v.rorder.map(j => `<option value="${j}">${esc(q.pairs[j][1])}</option>`).join('')}</select></div>`).join('');
    case 'cloze': {
      let k = 0;
      const body = md(q.text || '').replace(/\{\{(\d+)\}\}/g, (_, n) => `<input type="text" data-c="${Number(n) - 1}" aria-label="${Number(n)}. hiányzó szó" autocomplete="off" autocapitalize="off" spellcheck="false">`);
      return `<div class="cloze">${body}</div>`;
    }
    default: return '';
  }
}

function readResp(q, root, v) {
  switch (q.type) {
    case 'mc': case 'tf': { const b = $('.opt.sel', root); return b ? Number(b.dataset.oi) : null; }
    case 'multi': return $$('.opt.sel', root).map(b => Number(b.dataset.oi));
    case 'num': case 'text': return $('[data-ans]', root).value;
    case 'order': return $$('[data-olist] li', root).map(li => Number(li.dataset.i));
    case 'match': return $$('select[data-m]', root).map(s => s.value === '' ? -1 : Number(s.value));
    case 'cloze': { const arr = []; $$('input[data-c]', root).forEach(i => arr[Number(i.dataset.c)] = i.value); return arr; }
  }
}
function restore(q, card, r) {
  try {
    if (q.type === 'mc' || q.type === 'tf') { const b = $(`.opt[data-oi="${r}"]`, card); b && b.classList.add('sel'); }
    else if (q.type === 'multi') r.forEach(oi => { const b = $(`.opt[data-oi="${oi}"]`, card); b && b.classList.add('sel'); });
    else if (q.type === 'num' || q.type === 'text') $('[data-ans]', card).value = r;
    else if (q.type === 'order') { const ol = $('[data-olist]', card); r.forEach(i => { const li = $(`li[data-i="${i}"]`, ol); li && ol.appendChild(li); }); }
    else if (q.type === 'match') $$('select[data-m]', card).forEach((s, i) => { if (r[i] >= 0) s.value = String(r[i]); });
    else if (q.type === 'cloze') $$('input[data-c]', card).forEach(i => { i.value = r[Number(i.dataset.c)] || ''; });
  } catch (e) { console.warn(e); }
}
function isEmpty(q, r) {
  if (q.type === 'mc' || q.type === 'tf') return r == null;
  if (q.type === 'multi') return !r.length;
  if (q.type === 'num' || q.type === 'text') return !String(r).trim();
  if (q.type === 'match') return r.some(x => x < 0);
  if (q.type === 'cloze') return r.every(x => !String(x || '').trim());
  return false;
}

function showMarks(q, root, resp, res) {
  if (q.type === 'mc' || q.type === 'tf' || q.type === 'multi') {
    const right = q.type === 'multi' ? q.a : [q.a];
    $$('.opt', root).forEach(b => { const oi = Number(b.dataset.oi); b.disabled = true; if (right.includes(oi)) b.classList.add('right'); else if (b.classList.contains('sel')) b.classList.add('wrong'); });
  }
  if (q.type === 'order') $$('[data-olist] li', root).forEach((li, k) => { li.classList.add(Number(li.dataset.i) === k ? 'right' : 'wrong'); $$('button', li).forEach(b => b.disabled = true); });
  if (q.type === 'match') $$('select[data-m]', root).forEach(s => { s.disabled = true; s.style.borderColor = Number(s.value) === Number(s.dataset.m) ? '#59b48a' : '#e39a8c'; });
  if (q.type === 'cloze') $$('input[data-c]', root).forEach(i => { i.disabled = true; i.classList.add(res.each && res.each[Number(i.dataset.c)] ? 'right' : 'wrong'); });
  if (q.type === 'num' || q.type === 'text') { const i = $('[data-ans]', root); i.disabled = true; i.style.borderColor = res.ok ? '#59b48a' : '#e39a8c'; }
}

function sec(title, body, open = true) {
  if (!body) return '';
  return open ? `<div class="exp-sec"><h4>${title}</h4>${body}</div>` : `<details class="exp-sec"><summary><b>${title}</b></summary><div style="margin-top:6px">${body}</div></details>`;
}
function listenBox(q) {
  return `<div class="box info"><span class="box-title">🎧 Hallgasd meg!</span><div class="row"><button type="button" class="btn sm" data-listen>▶ Lejátszás</button><span class="small muted" data-listen-n></span></div>${canSpeak() ? '<p class="small muted">Gépi felolvasás (a böngésződ beépített hangja) – a valódi vizsgán anyanyelvi felvételt hallasz.</p>' : '<p class="small">A böngésződ nem tud felolvasni. Ilyenkor a szöveget elolvashatod lent.</p>'}<details class="mt"><summary class="small">Átirat (csak ha elakadtál)</summary><div lang="en">${md(q.listen)}</div></details></div>`;
}
const stepsHTML = (steps) => steps && steps.length ? `<ol class="steps">${steps.map(s => `<li>${md(s)}</li>`).join('')}</ol>` : '';

// Fő függvény: kérdés kirajzolása egy konténerbe.
// mode: 'assisted' | 'indep' | 'exam' | 'review'
export function renderQuestion(root, q, opts = {}) {
  const mode = opts.mode || 'indep';
  const t = topicOf(q) || {};
  const v = prepare(q);
  let hintsUsed = 0; let answered = false; let stepsSeen = false;
  const startT = Date.now();
  if (q.type === 'essay') return renderEssay(root, q, opts);
  if (q.type === 'task') return renderTask(root, q, opts);

  root.innerHTML = `<article class="card qcard" data-qid="${esc(q.id)}" aria-live="polite">
    <div class="qhead"><div class="row">${opts.number ? `<span class="chip">${opts.number}${opts.total ? ' / ' + opts.total : ''}</span>` : ''}<span class="tag">${esc(TYPE_LABEL[q.type] || '')}</span><span class="tag">${DIFF[q.d || 1]}</span>${srcTag(q)}</div>
    <span class="small muted">${esc(subj(q.sid)?.short || '')}${t.title ? ' · ' + esc(t.title) : ''}${q.pts && mode === 'exam' ? ` · <b>${q.pts} pont</b>` : ''}</span></div>
    ${q.ctx ? `<div class="mb">${md(q.ctx)}</div>` : ''}
    ${q.listen ? listenBox(q) : ''}
    <div class="qtext">${md(q.q)}</div>
    <div class="qinput">${inputHTML(q, v, mode)}</div>
    ${mode === 'assisted' ? `<div class="helpbar" data-hints>
      <button type="button" class="btn sm sec" data-hint="1">💡 Kis tipp</button>
      <button type="button" class="btn sm sec" data-hint="2">🧭 Részletes útmutatás</button>
      <button type="button" class="btn sm sec" data-hint="3">📖 Teljes megoldás</button></div><div data-hintout></div>` : ''}
    <div class="row mt ${mode === 'exam' ? 'hidden' : ''}" data-actions>
      <button type="button" class="btn" data-submit>Ellenőrzés</button>
      ${mode !== 'exam' && opts.allowSkip !== false ? '<button type="button" class="btn ghost" data-skip>Nem tudom – mutasd a megoldást</button>' : ''}
      <span class="kbd-hint" aria-hidden="true">Enter = ellenőrzés</span>
    </div>
    <div data-msg class="small" role="alert"></div>
    <div data-feedback></div>
  </article>`;
  renderMath(root);
  const card = $('.qcard', root);
  if (opts.initial != null) restore(q, card, opts.initial);

  // interakciók
  $$('.opt', card).forEach(b => b.addEventListener('click', () => {
    if (answered) return;
    if (q.type === 'multi') { b.classList.toggle('sel'); b.setAttribute('aria-checked', b.classList.contains('sel')); }
    else { $$('.opt', card).forEach(x => { x.classList.remove('sel'); x.setAttribute('aria-checked', 'false'); }); b.classList.add('sel'); b.setAttribute('aria-checked', 'true'); }
    if (mode === 'exam' && opts.onResponse) opts.onResponse(readResp(q, card, v));
  }));
  $$('[data-olist] [data-mv]', card).forEach(b => b.addEventListener('click', () => {
    const li = b.closest('li'); const dir = Number(b.dataset.mv);
    if (dir < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling);
    if (dir > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li);
    b.focus();
    if (mode === 'exam' && opts.onResponse) opts.onResponse(readResp(q, card, v));
  }));
  if (mode === 'exam') $$('input,select', card).forEach(i => i.addEventListener('input', () => opts.onResponse && opts.onResponse(readResp(q, card, v))));
  const lb = $('[data-listen]', card);
  if (lb) { let n = 0; lb.addEventListener('click', () => { n++; speak(q.listen, { rate: 0.9 }); $('[data-listen-n]', card).textContent = `Meghallgatva: ${n}×  (a vizsgán általában kétszer hallod)`; }); }
  $$('[data-hint]', card).forEach(b => b.addEventListener('click', () => {
    const lvl = Number(b.dataset.hint); hintsUsed = Math.max(hintsUsed, lvl);
    const out = $('[data-hintout]', card);
    let html = '';
    if (lvl >= 1) html += `<div class="hintbox"><b>💡 Kis tipp:</b> ${md((q.h && q.h[0]) || t.need || 'Gondold végig, mit kérdez pontosan a feladat!')}</div>`;
    if (lvl >= 2) html += `<div class="hintbox"><b>🧭 Részletes útmutatás:</b> ${md((q.h && q.h[1]) || (q.steps && q.steps.length ? 'Első lépés: ' + q.steps[0] : q.simple || ''))}</div>`;
    if (lvl >= 3) { stepsSeen = true; html += `<div class="hintbox"><b>📖 Teljes megoldás lépésről lépésre:</b>${stepsHTML(q.steps) || md(q.exp)}<p class="small mt">Most már tudod a megoldást – próbáld meg beírni / kiválasztani, hogy rögzüljön!</p></div>`; }
    out.innerHTML = html; renderMath(out);
  }));
  const submit = () => {
    if (answered) { if (opts.onNext && mode !== 'exam') opts.onNext(); return; }
    const resp = readResp(q, card, v);
    if (mode === 'exam') { opts.onResponse && opts.onResponse(resp); opts.onSubmitExam && opts.onSubmitExam(); return; }
    if (isEmpty(q, resp)) { $('[data-msg]', card).innerHTML = '<p class="mt" style="color:var(--bad)">Még nem adtál meg választ. Ha nem tudod, nyomd meg a „Nem tudom” gombot – abból is tanulunk!</p>'; return; }
    const res = check(q, resp);
    if (res.invalid) { $('[data-msg]', card).innerHTML = '<p class="mt" style="color:var(--bad)">Ezt nem tudom számként értelmezni. Csak a számot írd be (pl. 12,5 vagy −3 vagy 3/4), mértékegység nélkül.</p>'; return; }
    finish(resp, res, false);
  };
  const finish = (resp, res, skipped) => {
    answered = true;
    $('[data-msg]', card).innerHTML = '';
    showMarks(q, card, resp, res);
    const assisted = hintsUsed > 0 || skipped;
    const rec = opts.noRecord ? { xp: 0 } : record(q, res, { assisted, mode });
    if (opts.onAnswered) opts.onAnswered({ q, ok: res.ok, score: res.score, assisted, skipped, rec, ms: Date.now() - startT });
    $('[data-actions]', card).innerHTML = opts.onNext ? `<button type="button" class="btn" data-next>${opts.nextLabel || 'Következő ➜'}</button>` : '';
    const nb = $('[data-next]', card); nb && nb.addEventListener('click', () => opts.onNext());
    feedback(card, q, t, resp, res, { skipped, assisted, rec, opts });
    $('[data-hints]', card)?.remove();
    nb && setTimeout(() => nb.focus({ preventScroll: true }), 50);
  };
  $('[data-submit]', card).addEventListener('click', submit);
  const sk = $('[data-skip]', card);
  sk && sk.addEventListener('click', () => finish(readResp(q, card, v), { ok: false, score: 0 }, true));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'SELECT') { e.preventDefault(); submit(); }
    if (!answered && (q.type === 'mc' || q.type === 'tf') && /^[1-6a-fA-F]$/.test(e.key) && e.target.tagName !== 'INPUT') {
      const idx = /\d/.test(e.key) ? Number(e.key) - 1 : 'abcdef'.indexOf(e.key.toLowerCase());
      const b = $$('.opt', card)[idx]; b && b.click();
    }
  });
  const first = $('input,select', card);
  if (first && opts.autofocus !== false && window.matchMedia('(min-width: 900px)').matches) first.focus({ preventScroll: true });
  return { card };
}

function feedback(card, q, t, resp, res, ctx) {
  const ok = res.ok;
  const partial = !ok && res.score > 0;
  const head = ok ? pick(MSG.correct) : ctx.skipped ? 'Semmi baj, nézzük meg együtt!' : pick(MSG.wrong);
  let wrongWhy = '';
  if (!ok && q.why && (q.type === 'mc' || q.type === 'tf') && resp != null && q.why[resp]) wrongWhy = md(q.why[resp]);
  if (!ok && q.why && q.type === 'multi') wrongWhy = (resp || []).filter(i => !q.a.includes(i) && q.why[i]).map(i => `<p><b>${inline(q.opts[i])}</b>: ${inline(q.why[i])}</p>`).join('');
  if (!ok && q.whyWrong) wrongWhy += md(q.whyWrong);
  const accent = res.accentNote ? '<p class="small">✍️ Jó válasz, de figyelj az ékezetekre is – a helyesírás az érettségin számít!</p>' : '';
  const fb = $('[data-feedback]', card);
  fb.innerHTML = `<div class="feedback ${ok ? 'ok' : 'bad'} pop">
    <div class="fb-head"><div class="dog">${mascotSVG(ok ? 'celebrate' : 'encourage')}</div><div><b>${ok ? '✅ ' : partial ? '🟡 Részben jó. ' : '💗 '}${esc(head)}</b>${ctx.rec && ctx.rec.xp ? `<div class="small muted">+${ctx.rec.xp} XP${ctx.assisted && ok ? ' (segítséggel – önállóan többet ér!)' : ''}</div>` : ''}${ctx.rec && ctx.rec.levelUp ? `<div class="small"><b>🎉 Szintlépés!</b></div>` : ''}</div></div>
    ${accent}
    <div class="exp-sec"><h4>✅ A helyes válasz</h4><div>${answerText(q)}</div></div>
    ${sec('🤔 Miért ez a helyes?', md(q.exp))}
    ${wrongWhy ? sec('🔎 Hol csúszott el a válaszod?', wrongWhy) : ''}
    ${sec('🪜 Lépésről lépésre – így jöhetsz rá egyedül', stepsHTML(q.steps), !ok)}
    ${sec('❓ Mit kérdezett a feladat, és mit kellett hozzá tudni?', md(q.ask || t.need || ''), false)}
    ${sec('⚠️ Gyakori hibák – és hogyan kerüld el', md(q.mis || t.mistakes || ''), false)}
    ${sec('🧠 Így jegyezd meg', md(q.tip || t.tip || ''), false)}
    ${sec('🎓 Így jöhet elő az érettségin', md(q.examNote || t.exam || ''), false)}
    <div class="helpbar" data-alt>
      <button type="button" class="btn sm sec" data-alt-k="nemertem">🙋 Nem értem</button>
      <button type="button" class="btn sm sec" data-alt-k="egyszerubben">🐾 Magyarázd el egyszerűbben</button>
      <button type="button" class="btn sm sec" data-alt-k="miert">❔ Miért?</button>
      <button type="button" class="btn sm sec" data-alt-k="pelda">✏️ Mutass egy példát</button>
      <button type="button" class="btn sm sec" data-alt-k="lepes">🪜 Mutasd lépésenként</button>
      ${ctx.opts.noSimilar ? '' : '<button type="button" class="btn sm sec" data-alt-k="hasonlo">🔁 Próbáljunk egy hasonló feladatot</button>'}
    </div>
    <div class="extra" data-extra></div>
  </div>`;
  renderMath(fb);
  let exIdx = 0;
  $$('[data-alt-k]', fb).forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.altK; const out = $('[data-extra]', fb);
    let html = '';
    if (k === 'nemertem') {
      html = `<div class="exp-sec"><h4>🙋 Semmi baj – kezdjük az elejéről!</h4>
        <p><b>1. Mit kérdez a feladat?</b></p>${md(q.ask || ('Ez a feladat a(z) „' + (t.title || '') + '” témakörhöz tartozik.'))}
        <p><b>2. Mit kell hozzá tudni?</b></p>${md(t.need || '')}
        <p><b>3. Egyszerűbben:</b></p>${md(q.simple || q.exp)}
        ${t.id ? `<p class="small">Ha az alapok is homályosak, nézd meg a leckét: <a href="#/lecke/${q.sid}/${t.id}">${esc(t.title)} – lecke az alapoktól</a>.</p>` : ''}</div>`;
    } else if (k === 'egyszerubben') {
      html = `<div class="exp-sec"><h4>🐾 Egyszerűbben</h4>${md(q.simple || '')}${q.simple ? '' : stepsHTML(q.steps)}${q.analogy ? `<p><b>Hasonlat:</b> ${inline(q.analogy)}</p>` : ''}</div>`;
    } else if (k === 'miert') {
      let all = '';
      if (q.why && (q.type === 'mc' || q.type === 'multi' || q.type === 'tf')) all = '<ul>' + optsOf(q).map((o, i) => { const right = q.type === 'multi' ? q.a.includes(i) : q.a === i; return `<li><b>${inline(o)}</b> – ${right ? '✅ helyes: ' + (q.whyRight ? inline(q.whyRight) : 'ez felel meg a feladatnak.') : '❌ ' + (q.why[i] ? inline(q.why[i]) : 'nem felel meg a feladat feltételeinek.')}</li>`; }).join('') + '</ul>';
      html = `<div class="exp-sec"><h4>❔ Miért?</h4>${md(q.exp)}${all ? '<p><b>Minden lehetőség végiggondolva:</b></p>' + all : ''}${q.deeper ? md(q.deeper) : ''}</div>`;
    } else if (k === 'pelda') {
      const exs = [q.ex, ...(t.examples || [])].filter(Boolean);
      if (exs.length) { html = `<div class="exp-sec"><h4>✏️ Egy hasonló, kidolgozott példa ${exs.length > 1 ? `(${(exIdx % exs.length) + 1}/${exs.length})` : ''}</h4>${md(exs[exIdx % exs.length])}</div>`; exIdx++; }
      else html = `<div class="exp-sec"><h4>✏️ Példa</h4><p>Ehhez a feladathoz a lecke kidolgozott példáit ajánlom: <a href="#/lecke/${q.sid}/${t.id}">lecke megnyitása</a>.</p></div>`;
    } else if (k === 'lepes') {
      html = `<div class="exp-sec"><h4>🪜 Lépésenként</h4>${stepsHTML(q.steps) || md(q.exp)}</div>`;
    } else if (k === 'hasonlo') {
      const sq = similarQuestion(q, new Set([q.id]));
      if (!sq) { html = '<div class="exp-sec"><p>Ehhez a feladathoz most nincs további hasonló feladat. Próbáld a témakör gyakorlását!</p></div>'; }
      else {
        out.insertAdjacentHTML('beforeend', '<div class="exp-sec"><h4>🔁 Hasonló feladat</h4><div data-sim></div></div>');
        const slot = out.lastElementChild.querySelector('[data-sim]');
        renderQuestion(slot, sq, { mode: 'assisted', allowSkip: true, autofocus: true });
        slot.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    out.insertAdjacentHTML('beforeend', html);
    renderMath(out);
    out.lastElementChild && out.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }));
}

// ---------- Szövegalkotás (esszé, fogalmazás, e-mail): önértékelés részletes szempontsorral ----------
export function renderEssay(root, q, opts = {}) {
  const s = S(); const saved = s.essays[q.id] || {};
  const [mn, mx] = q.words || [0, 0];
  const maxPts = (q.rubric || []).reduce((a, r) => a + r.p, 0);
  root.innerHTML = `<article class="card">
    <div class="qhead"><div class="row"><span class="tag">${q.practical ? 'Gyakorlati feladat' : 'Szövegalkotás'}</span>${srcTag(q)}</div>${q.pts ? `<span class="pts">${q.pts} pont</span>` : ''}</div>
    ${q.ctx ? md(q.ctx) : ''}
    <div class="qtext">${md(q.q)}</div>
    ${q.guide && opts.mode !== 'exam' ? `<details class="exp-sec"><summary><b>🧭 Hogyan fogj hozzá? (felépítés, tippek)</b></summary>${md(q.guide)}</details>` : ''}
    ${q.files ? `<div class="box info"><span class="box-title">📥 Forrásfájlok</span>${q.files.map(f => `<a class="btn sm sec" href="${esc(f.url)}" download>📄 ${esc(f.name)}</a>`).join(' ')}<p class="small muted mt">A feladatot a saját gépeden, valódi programban végezd el (pl. Word / LibreOffice, Excel / LibreOffice Calc, Python)!</p></div>` : ''}
    <div class="field mt"><label for="essay">${q.practical ? 'Jegyzeteid (nem kötelező): mit csináltál meg, hol akadtál el?' : 'A te szöveged'}</label><textarea id="essay" rows="${q.practical ? 5 : 14}" placeholder="${q.practical ? 'Pl.: 1–4. kész, a diagramnál elakadtam…' : 'Itt írhatsz. A szöveget a program elmenti ezen az eszközön.'}">${esc(saved.text || '')}</textarea>
    <div class="wc" data-wc></div></div>
    ${opts.mode === 'exam' ? '' : `<div class="row"><button type="button" class="btn" data-eval>${q.practical ? 'Kész – ellenőrzöm a munkám' : 'Kész – értékelem magam'}</button><button type="button" class="btn sec" data-model>${q.practical ? 'Megoldás lépésről lépésre' : 'Mintamegoldás megtekintése'}</button></div>`}
    <div data-evalout></div>
  </article>`;
  renderMath(root);
  const ta = $('#essay', root), wc = $('[data-wc]', root);
  const upd = () => {
    const n = wordCount(ta.value);
    wc.textContent = q.practical ? '' : `${n} szó` + (mn ? ` (elvárt terjedelem: ${mn}–${mx} szó)` : '');
    wc.className = 'wc ' + (mn ? (n < mn || n > mx ? 'bad' : 'ok') : '');
    s.essays[q.id] = { ...(s.essays[q.id] || {}), text: ta.value, date: new Date().toISOString().slice(0, 10) }; save();
    opts.onResponse && opts.onResponse(ta.value);
  };
  ta.addEventListener('input', upd); upd();
  const showModel = () => `<div class="exp-sec"><h4>${q.practical ? '🪜 Megoldás lépésről lépésre' : '📄 Mintamegoldás és szerkezete'}</h4>${md(q.model || '')}</div>${q.modelNotes ? `<div class="exp-sec"><h4>🔍 Miért jó ez a megoldás? – bekezdésről bekezdésre</h4>${md(q.modelNotes)}</div>` : ''}`;
  $('[data-model]', root)?.addEventListener('click', () => { $('[data-evalout]', root).innerHTML = showModel(); renderMath(root); });
  $('[data-eval]', root)?.addEventListener('click', () => {
    if (!q.practical && wordCount(ta.value) < 15) { $('[data-evalout]', root).innerHTML = '<p class="mt" style="color:var(--bad)">Írj legalább néhány mondatot, mielőtt értékeled! (Ha csak a mintát szeretnéd látni, használd a „Mintamegoldás” gombot.)</p>'; return; }
    $('[data-evalout]', root).innerHTML = rubricHTML(q, maxPts) + showModel();
    renderMath(root);
    const out = $('[data-evalout]', root);
    const recalc = () => { const sum = $$('[data-rp]', out).reduce((a, i) => a + Number(i.value || 0), 0); $('[data-sum]', out).textContent = `${sum} / ${maxPts} pont`; return sum; };
    $$('[data-rp]', out).forEach(i => i.addEventListener('change', recalc)); recalc();
    $('[data-save-self]', out).addEventListener('click', () => {
      const sum = recalc();
      s.essays[q.id] = { ...(s.essays[q.id] || {}), self: sum, max: maxPts, evaluated: new Date().toISOString().slice(0, 10) };
      const res = { ok: sum / maxPts >= 0.6, score: sum / maxPts };
      if (!opts.noRecord) record(q, res, { assisted: false, mode: 'essay' });
      save();
      $('[data-save-self]', out).outerHTML = `<p class="box ok">Elmentve: ${sum}/${maxPts} pont (önértékelés). ${sum / maxPts >= 0.6 ? 'Szép munka! ' : ''}Javaslat: a gyengébb szempontokhoz olvasd el a mintát, majd írd át a szöveged egy részét!</p>`;
      opts.onAnswered && opts.onAnswered({ q, ok: res.ok, score: res.score, self: true });
    });
  });
  return { getText: () => ta.value };
}

export function rubricHTML(q, maxPts) {
  return q.practical ? `<div class="exp-sec rubric"><h4>📋 Ellenőrző lista (a hivatalos javítási útmutatók mintájára, saját összeállítás)</h4>
  <p class="small muted">A kész fájlodat a program nem látja, ezért <b>te ellenőrzöd</b> a lista alapján: nyisd meg a munkádat, és nézd végig pontonként. Csak azt a pontot add meg, ami tényleg pontosan úgy készült el!</p>${rubricFields(q)}` : `<div class="exp-sec rubric"><h4>📋 Önértékelés a hivatalos szempontokhoz igazodó értékelési szempontsor szerint</h4>
  <p class="small muted">Egy program nem tudja megbízhatóan pontozni a fogalmazást, ezért itt <b>te értékeled magad</b> a szempontok alapján. Légy szigorú, de igazságos! Ha teheted, mutasd meg egy tanárnak is.</p>${rubricFields(q)}`;
}
function rubricFields(q) {
  return `
  ${(q.rubric || []).map((r, i) => `<div class="field"><label>${esc(r.c)} <span class="pts">max. ${r.p} pont</span></label><div class="small muted">${inline(r.d || '')}</div>
    <select data-rp="${i}" aria-label="${esc(r.c)}">${Array.from({ length: r.p + 1 }, (_, k) => `<option value="${k}">${k} pont</option>`).join('')}</select></div>`).join('')}
  ${q.deduct ? `<p class="small">${inline(q.deduct)}</p>` : ''}
  <p><b>Összesen: <span data-sum></span></b></p>
  <button type="button" class="btn" data-save-self>Önértékelés mentése</button></div>`;
}

// ---------- Összetett, több részből álló feladat (pl. matematika II. rész) ----------
export function renderTask(root, q, opts = {}) {
  const mode = opts.mode || 'indep';
  root.innerHTML = `<article class="card">
    <div class="qhead"><div class="row">${opts.number ? `<span class="chip">${opts.number}. feladat</span>` : ''}<span class="tag">Összetett feladat</span>${srcTag(q)}</div><span class="pts">${q.parts.reduce((a, p) => a + p.pts, 0)} pont</span></div>
    ${q.listen ? listenBox(q) : ''}
    ${q.ctx ? `<div class="mb">${md(q.ctx)}</div>` : ''}
    <div class="qtext">${md(q.q)}</div>
    ${q.parts.map((p, i) => `<div class="part" data-part="${i}"><div class="spread"><span class="part-h">${p.label || String.fromCharCode(97 + i) + ')'}</span><span class="pts">${p.pts} pont</span></div>
      <div>${md(p.q)}</div>
      <div class="ansrow mt">${p.type === 'mc' ? `<select data-pa="${i}"><option value="">– válassz –</option>${p.opts.map((o, k) => `<option value="${k}">${esc(o)}</option>`).join('')}</select>` : `<input data-pa="${i}" type="text" inputmode="${p.type === 'num' ? 'decimal' : 'text'}" autocomplete="off" placeholder="${p.type === 'num' ? 'Végeredmény (szám)' : 'Válasz'}">`}${p.unit ? `<span class="unit">${esc(p.unit)}</span>` : ''}</div>
      <div data-pfb></div></div>`).join('')}
    ${mode === 'exam' ? `<p class="small muted">${q.sid === 'mat' ? 'A vizsgán a megoldás menetét is le kell írnod a feladatlapra! Itt csak a végeredményt rögzítjük; a részpontokat az értékelésnél önértékeléssel adhatod meg.' : 'A válaszaidat a beadás után automatikusan ellenőrizzük; az értékelésnél minden részkérdésnél látod a helyes választ és a magyarázatot.'}</p>` : '<div class="row mt"><button type="button" class="btn" data-check>Ellenőrzés</button></div>'}
    <div data-tfb></div></article>`;
  renderMath(root);
  const lb = $('[data-listen]', root);
  if (lb) { let n = 0; lb.addEventListener('click', () => { n++; speak(q.listen, { rate: 0.9 }); $('[data-listen-n]', root).textContent = `Meghallgatva: ${n}×  (a vizsgán általában kétszer hallod)`; }); }
  const read = () => $$('[data-pa]', root).map(i => i.value);
  if (mode === 'exam') $$('[data-pa]', root).forEach(i => i.addEventListener('input', () => opts.onResponse && opts.onResponse(read())));
  $('[data-check]', root)?.addEventListener('click', () => {
    const r = read(); let pts = 0, max = 0;
    q.parts.forEach((p, i) => {
      const pr = checkPart(p, r[i]); max += p.pts; if (pr.ok) pts += p.pts;
      const box = $(`[data-part="${i}"] [data-pfb]`, root);
      box.innerHTML = `<div class="feedback ${pr.ok ? 'ok' : 'bad'}" style="padding:10px 12px"><b>${pr.ok ? '✅ Helyes' : '💗 Nézzük meg együtt'}</b> – helyes válasz: <b>${partAnswer(p)}${p.unit ? ' ' + esc(p.unit) : ''}</b>
        ${p.exp ? `<div class="mt">${md(p.exp)}</div>` : ''}
        ${p.steps && p.steps.length ? sec('🪜 Megoldás lépésről lépésre', stepsHTML(p.steps), !pr.ok) : ''}
        ${p.rubric ? sec('📋 Így adják a pontokat (javítási szempontok mintájára)', '<ul>' + p.rubric.map(x => `<li><b>${x.p} pont:</b> ${inline(x.t)}</li>`).join('') + '</ul>', false) : ''}</div>`;
      $(`[data-pa="${i}"]`, root).disabled = true;
    });
    const res = { ok: pts === max, score: max ? pts / max : 0 };
    if (!opts.noRecord) record(q, res, { assisted: false, mode });
    $('[data-check]', root).remove();
    $('[data-tfb]', root).innerHTML = `<div class="box ${res.ok ? 'ok' : 'tip'}"><b>${q.sid === 'mat' ? 'Végeredmény alapján' : 'Eredményed'}: ${pts} / ${max} pont.</b> ${q.sid === 'mat' ? 'A vizsgán a jól levezetett, de elszámolt megoldásért is jár részpont – ezért mindig írd le a gondolatmenetedet!' : 'A hibás részeknél nézd meg, hol található a válasz a szövegben, és miért az a helyes megoldás.'}${q.exp ? md(q.exp) : ''}</div>`;
    renderMath(root);
    opts.onAnswered && opts.onAnswered({ q, ok: res.ok, score: res.score });
    if (opts.onNext) { const b = document.createElement('button'); b.className = 'btn mt'; b.textContent = 'Következő ➜'; b.onclick = opts.onNext; $('[data-tfb]', root).appendChild(b); }
  });
  return {};
}
export function partAnswer(p) {
  if (p.ans) return inline(p.ans);
  if (p.type === 'mc') return inline(p.opts[p.a]);
  if (Array.isArray(p.a)) return esc(String(p.a[0]).replace('.', ','));
  return esc(String(p.a).replace('.', ','));
}
export function checkPart(p, val) {
  if (p.type === 'mc') return { ok: val !== '' && Number(val) === p.a };
  return check({ type: p.type || 'num', a: p.a, tol: p.tol, rtol: p.rtol }, val);
}
