// Főoldal (vezérlőpult), első beállítás, menü
import { S, save, OFFICIAL_DATES_2027, requestPersist } from '../store.js';
import { esc, $, $$, dayKey, fmtDate, toast } from '../util.js';
import { allSubjects, subj, topic } from '../content.js';
import { subjectProgress, estimate, GRADE_NAMES, gapAnalysis, dueMistakes, dailyChallenge, BADGES, xpLevel, nextTopic, topicAction, streak } from '../engine.js';
import { todayPlan, examDaysLeft, activeSubjects, planStatus } from '../planner.js';
import { bar, ring, pct, mascotSay, mascotSVG, MSG, pick, dogName } from './common.js';

function greeting() { const h = new Date().getHours(); return h < 10 ? 'Jó reggelt' : h < 18 ? 'Szia' : 'Jó estét'; }

export function home(main) {
  const s = S(); const p = s.profile;
  const plan = todayPlan();
  const next = plan.items.find(x => !x.done && !x.optional) || plan.items.find(x => !x.done);
  const subs = activeSubjects().map(subj).filter(Boolean);
  const overall = subs.length ? subs.reduce((a, x) => a + subjectProgress(x.id), 0) / subs.length : 0;
  const dm = dueMistakes().length;
  const dc = s.daily[dayKey()];
  const lastDay = Object.keys(s.days).filter(k => k < dayKey() && (s.days[k].answered || (s.days[k].activities || []).length)).sort().pop();
  const away = lastDay && (Date.parse(dayKey()) - Date.parse(lastDay)) / 864e5 >= 3;
  const doneToday = plan.items.filter(x => x.done).length;
  const msg = away ? pick(MSG.return) : doneToday && doneToday === plan.items.length ? pick(MSG.done) : pick(MSG.start);
  const pose = doneToday && doneToday === plan.items.length ? 'celebrate' : new Date().getHours() >= 21 ? 'sleep' : 'glasses';
  const gaps = gapAnalysis().filter(g => p.subjects.includes(g.sid)).slice(0, 4);
  const recentBadges = BADGES.filter(b => s.badges[b.id]).sort((a, b) => (s.badges[b.id] > s.badges[a.id] ? 1 : -1)).slice(0, 3);
  const lv = xpLevel();
  const status = planStatus();
  const nextHref = next ? next.href : (() => { const sid = subs[0]?.id || 'mat'; const nt = nextTopic(sid); return topicAction(sid, nt.t.id).href; })();

  main.innerHTML = `
  <section class="hero">
    <div class="dog bob">${mascotSVG(pose)}</div>
    <div style="flex:1;min-width:0">
      <h1>${greeting()}${p.name ? ', ' + esc(p.name) : ''}! 💗</h1>
      <div class="bubble">${esc(dogName())} üzeni: „${esc(msg)}”</div>
      <div class="countdown mt">${subs.map(x => { const d = examDaysLeft(x.id); return d == null ? '' : `<div class="cd"><b>${d}</b><span>nap · ${esc(x.short || x.name)}</span></div>`; }).join('')}</div>
      <div class="row mt"><a class="btn big" href="${nextHref}">▶ Folytatom a tanulást</a>${next ? `<span class="small muted">Következik: ${esc(next.title)}</span>` : ''}</div>
    </div>
  </section>

  ${status.focus ? `<div class="box tip"><span class="box-title">⏳ Fókusz mód</span>A vizsgáig hátralévő idő kevesebb, mint amennyi minden témakör alapos átvételéhez kellene. Ezért a terv most a <b>legfontosabb, leggyakrabban kérdezett</b> témakörökre és a biztos elégségeshez szükséges alapokra koncentrál. Ha több időd lesz, a <a href="#/terv">tervben</a> növeld a napi tanulási időt.</div>` : ''}

  <div class="grid g2">
    <section class="card">
      <div class="spread"><h2 class="mb0">🗓️ Mai terv</h2><span class="small muted">${doneToday} / ${plan.items.length} kész · kb. ${plan.items.reduce((a, x) => a + x.min, 0)} perc</span></div>
      ${bar(plan.items.length ? 100 * doneToday / plan.items.length : 0, 'ok')}
      <div class="mt">${plan.items.map(it => `<a class="plan-item ${it.done ? 'done' : ''}" href="${it.href}" style="text-decoration:none;color:inherit"><span class="pi-ico" aria-hidden="true">${it.done ? '✅' : it.icon}</span><span class="pi-body"><b>${esc(it.title)}</b><span class="small muted" style="display:block">${it.min} perc${it.optional ? ' · nem kötelező' : ''}${it.note ? ' · ' + esc(it.note) : ''}</span></span></a>`).join('') || '<p class="muted">Ma pihenőnap van. 🌙</p>'}</div>
      <a class="small" href="#/terv">A teljes terv és a heti célok ›</a>
    </section>
    <section class="card cream">
      <h2>🌸 Összesített felkészültség</h2>
      <div class="row">${ring(pct(overall), 'Összesített felkészültség')}<div style="flex:1;min-width:180px"><p class="mb0">Ez azt mutatja, mennyit sajátítottál el a választott tantárgyak témaköreiből (ismételt, önálló sikerek alapján).</p></div></div>
      <hr>
      <div class="grid g2">
        <a class="plan-item" href="#/napi" style="text-decoration:none;color:inherit"><span class="pi-ico">🎯</span><span class="pi-body"><b>Napi kihívás</b><span class="small muted" style="display:block">${dc && dc.completed ? 'Ma már teljesítetted! 🎉' : 'Személyre szabott vegyes kérdések'}</span></span></a>
        <a class="plan-item" href="#/hibafuzet" style="text-decoration:none;color:inherit"><span class="pi-ico">🩹</span><span class="pi-body"><b>Hibafüzet</b><span class="small muted" style="display:block">${dm ? dm + ' feladat vár ismétlésre' : 'Nincs esedékes ismétlés'}</span></span></a>
      </div>
      <div class="mt"><div class="spread small"><b>🌟 ${lv.lvl}. szint</b><span class="muted">${lv.into} / ${lv.need} XP a következő szintig</span></div>${bar(100 * lv.into / lv.need)}</div>
    </section>
  </div>

  <h2 class="mt">📚 Tantárgyaid</h2>
  <div class="grid g3">${subs.map(x => subjCard(x)).join('')}</div>

  <div class="grid g2 mt">
    <section class="card">
      <h2>🔎 Ezeket érdemes megerősíteni</h2>
      ${gaps.length ? `<ul class="list-plain">${gaps.map(g => `<li><a href="${topicAction(g.sid, g.tid).href}"><b>${esc(subj(g.sid).short || subj(g.sid).name)}: ${esc(g.title)}</b></a><div class="small muted">${g.struggling ? 'Most nehezen megy – egyszerűbb lépésekkel újrakezdjük. ' : ''}${g.open ? g.open + ' nyitott hiba. ' : ''}${g.acc != null ? 'Pontosság: ' + pct(g.acc) + '%. ' : ''}${g.weakPrereq.length ? 'Előbb nézd át: ' + g.weakPrereq.map(t => esc(t.title)).join(', ') : ''}</div></li>`).join('')}</ul>` : `<p class="muted">Még nincs elég adat a gyenge pontokhoz. Gyakorolj egy kicsit, vagy töltsd ki a <a href="#/targyak">tantárgyi szintfelmérőt</a>!</p>`}
    </section>
    <section class="card">
      <h2>🏅 Legutóbbi jelvények</h2>
      ${recentBadges.length ? recentBadges.map(b => `<div class="badge mb"><span class="bi">${b.icon}</span><div><b>${esc(b.name)}</b><div class="small muted">${esc(b.desc)}</div></div></div>`).join('') : '<p class="muted">Az első jelvényed egy kérdésnyire van! 🐾</p>'}
      <div class="row"><a class="btn sec sm" href="#/haladas">Összes jelvény és haladás</a><a class="btn sec sm" href="#/proba">📝 Próbaérettségi</a></div>
    </section>
  </div>`;
}

function subjCard(x) {
  const prog = subjectProgress(x.id);
  const est = estimate(x.id);
  const nt = nextTopic(x.id);
  return `<a class="subj" href="#/targy/${x.id}">
    <div class="spread"><span class="ico" aria-hidden="true">${x.icon}</span>${est.enough ? `<span class="tag" title="Becslés – nem garantált eredmény">becslés: ${GRADE_NAMES[est.grade]}</span>` : '<span class="tag off">még kevés adat</span>'}</div>
    <h3>${esc(x.name)}</h3>
    ${bar(pct(prog))}
    <div class="small muted mt">${pct(prog)}% elsajátítva · következő: ${esc(nt.t.title)}</div>
  </a>`;
}

export function onboarding(main) {
  const s = S(); const p = s.profile;
  const subs = allSubjects();
  const lvlOpts = [['kezdo', 'Kezdő – az alapoktól kezdeném'], ['kozepes', 'Közepes – vannak hiányaim'], ['halado', 'Haladó – inkább gyakorolnék']];
  main.innerHTML = `
  <section class="hero"><div class="dog">${mascotSVG('heart')}</div><div><h1>Üdv! Én leszek a tanulótársad. 💗</h1><p class="mb0">Néhány kérdés, és összeállítom a személyre szabott tanulási tervedet. Bármikor módosíthatod a <b>Beállításokban</b>.</p></div></section>
  <form class="card" id="ob">
    <div class="grid g2">
      <div class="field"><label for="nm">Hogy szólíthatlak? (név vagy becenév)</label><input id="nm" type="text" maxlength="40" value="${esc(p.name)}" placeholder="pl. Dóri"></div>
      <div class="field"><label for="dn">Hogy hívják a bulldogot? (nem kötelező)</label><input id="dn" type="text" maxlength="30" value="${esc(p.dogName)}" placeholder="pl. a kutyusod neve"></div>
    </div>
    <h3>Melyik tantárgyakból érettségizel középszinten?</h3>
    ${subs.map(x => `<div class="card flat" style="padding:12px 14px;margin-bottom:10px">
      <label class="check"><input type="checkbox" name="sub" value="${x.id}" ${p.subjects.includes(x.id) ? 'checked' : ''}> ${x.icon} ${esc(x.name)}</label>
      <div class="grid g3 mt" data-subopts="${x.id}">
        <div class="field mb0"><label class="small" for="d-${x.id}">Vizsga napja</label><input id="d-${x.id}" type="date" value="${esc(p.examDates[x.id] || '')}"><span class="tiny muted">2027. tavasz, hivatalos írásbeli: ${fmtDate(OFFICIAL_DATES_2027[x.id])}${x.id === 'dig' ? ' (ellenőrizd!)' : ''}</span></div>
        <div class="field mb0"><label class="small" for="l-${x.id}">Jelenlegi tudásod</label><select id="l-${x.id}">${lvlOpts.map(([v, t]) => `<option value="${v}" ${p.level[x.id] === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
        <div class="field mb0"><label class="small" for="t-${x.id}">Célod (érdemjegy)</label><select id="t-${x.id}">${[2, 3, 4, 5].map(g => `<option value="${g}" ${Number(p.target[x.id]) === g ? 'selected' : ''}>${g} – ${['', '', 'elégséges', 'közepes', 'jó', 'jeles'][g]}</option>`).join('')}</select></div>
      </div></div>`).join('')}
    <div class="grid g2">
      <div class="field"><label for="mpd">Naponta ennyi időm van tanulni</label><select id="mpd">${[15, 20, 30, 45, 60, 90, 120].map(m => `<option value="${m}" ${p.minutesPerDay === m ? 'selected' : ''}>${m} perc</option>`).join('')}</select></div>
      <div class="field"><label>Ezeken a napokon tanulok</label><div class="daypick" id="days">${[1, 2, 3, 4, 5, 6, 0].map(d => `<label class="${p.studyDays.includes(d) ? 'on' : ''}"><input type="checkbox" value="${d}" ${p.studyDays.includes(d) ? 'checked' : ''}>${['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'][d]}</label>`).join('')}</div></div>
    </div>
    <p class="small muted">Minden adat csak ezen az eszközön, a böngésződben tárolódik. Nem küldünk semmit sehová.</p>
    <div class="row"><button class="btn big" type="submit">Kész – kezdjük! 🐾</button></div>
    <p data-err class="small" style="color:var(--bad)"></p>
  </form>`;
  $$('#days label').forEach(l => l.querySelector('input').addEventListener('change', e => l.classList.toggle('on', e.target.checked)));
  $('#ob').addEventListener('submit', (e) => {
    e.preventDefault();
    const chosen = $$('input[name=sub]:checked').map(i => i.value);
    const days = $$('#days input:checked').map(i => Number(i.value));
    if (!chosen.length) { $('[data-err]').textContent = 'Válassz legalább egy tantárgyat!'; return; }
    if (!days.length) { $('[data-err]').textContent = 'Válassz legalább egy tanulónapot!'; return; }
    p.name = $('#nm').value.trim(); p.dogName = $('#dn').value.trim();
    p.subjects = chosen; p.studyDays = days; p.minutesPerDay = Number($('#mpd').value);
    subs.forEach(x => { const d = $(`#d-${x.id}`).value; if (d) p.examDates[x.id] = d; p.level[x.id] = $(`#l-${x.id}`).value; p.target[x.id] = Number($(`#t-${x.id}`).value); });
    const first = !p.setupDone; p.setupDone = true;
    s.days[dayKey()] && delete s.days[dayKey()].plan;
    save(true); requestPersist();
    toast('Elmentve! Elkészült a tanulási terved. 💗');
    location.hash = first ? '#/targyak' : '#/';
  });
}

export function menu(main) {
  const items = [['#/terv', '🗓️', 'Tanulási terv', 'Napi és heti célok, visszaszámlálás'], ['#/ismetles', '🃏', 'Gyors ismétlés', 'Szókártyák, képletek, évszámok, szavak'], ['#/proba', '📝', 'Próbaérettségi', 'Időre, a hivatalos felépítés szerint'], ['#/szobeli', '🎤', 'Szóbeli felkészülés', 'Mintatételek, időzítő, önértékelés'], ['#/idovonal', '⏳', 'Történelmi idővonal', 'Események ok-okozati összefüggésekkel'], ['#/haladas', '🌸', 'Haladás és jelvények', 'Statisztikák, szintek, eredmények'], ['#/beallitasok', '⚙️', 'Beállítások és mentés', 'Profil, exportálás, importálás'], ['#/forrasok', 'ℹ️', 'Vizsgainfó és források', 'Hivatalos követelmények, lefedettség']];
  main.innerHTML = `<h1>Továbbiak</h1><div class="grid g2">${items.map(([h, i, t, d]) => `<a class="plan-item" href="${h}" style="text-decoration:none;color:inherit"><span class="pi-ico">${i}</span><span class="pi-body"><b>${t}</b><span class="small muted" style="display:block">${d}</span></span></a>`).join('')}</div>`;
}
