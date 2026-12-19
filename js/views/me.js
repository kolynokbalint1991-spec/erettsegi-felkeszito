// Tanulási terv, haladás és jelvények, beállítások (export/import), vizsgainformációk és források
import { S, save, exportData, importData, resetAll, isStorageOk } from '../store.js';
import { LOCK, lockNow } from '../lock.js';
import { esc, $, $$, dayKey, addDays, fmtDate, fmtDateShort, download, canDownload, isEmbedded, downloadErrorText, copyText, toast, confirmDialog, HU_DAYS, weekday } from '../util.js';
import { md, inline } from '../md.js';
import { allSubjects, subj, contentStats } from '../content.js';
import { subjectProgress, estimate, GRADE_NAMES, masteryLevel, LEVELS, BADGES, xpLevel, streak, topicAccuracy } from '../engine.js';
import { todayPlan, weekPreview, weeklyGoals, planStatus, examDaysLeft, activeSubjects } from '../planner.js';
import { bar, pct, lvlDots, mascotSay, mascotSVG, ring, crumbs } from './common.js';
import { OFFICIAL, SOURCES, COVERAGE } from '../../data/official.js';

export function planner(main) {
  const s = S(); const p = s.profile;
  const pl = todayPlan(); const wk = weekPreview(); const goals = weeklyGoals(); const st = planStatus();
  main.innerHTML = `<h1>🗓️ Tanulási terv</h1>
  <div class="card">${mascotSay('pencil', 'A tervet minden nap a tudásod alapján állítom össze. Ha kimarad egy nap, semmi baj – az elmaradt feladatokat automatikusan átteszem a következő napokra.')}
   <div class="row mt"><a class="btn sec" href="#/kezdes">⚙️ Célok, vizsganapok, időbeosztás módosítása</a><button class="btn sec" data-regen>🔄 Mai terv újratervezése</button></div></div>
  <div class="grid g2">
   <div class="card"><h2>⏳ Visszaszámlálás</h2>${activeSubjects().map(sid => { const d = examDaysLeft(sid); const sx = st.subjects.find(x => x.sid === sid); return `<div class="mb"><div class="spread"><b>${subj(sid).icon} ${esc(subj(sid).name)}</b><span class="tag">${d} nap</span></div><div class="small muted">${fmtDate(p.examDates[sid])} · ${sx?.studyDays ?? '–'} tanulónap · még ${sx?.remaining ?? '–'} témakör nincs „Jól megy” szinten</div></div>`; }).join('')}
    <p class="small">Napi tanulási idő: <b>${p.minutesPerDay} perc</b> · tanulónapok: ${p.studyDays.map(d => HU_DAYS[d]).join(', ')}</p>
    ${st.focus ? `<div class="box tip"><b>Fókusz mód:</b> a hátralévő időben kb. ${Math.round(st.availMin / 60)} óra tanulás fér el, a teljes anyaghoz kb. ${Math.round(st.needMin / 60)} óra kellene. Ezért először a legfontosabb (gyakran kérdezett, alapozó) témakörökre koncentrálunk, és csak utána jönnek a nehezebbek.</div>` : st.availMin != null ? `<div class="box ok">Kb. ${Math.round(st.availMin / 60)} óra tanulásra van időd, a teljes anyaghoz becslés szerint kb. ${Math.round(st.needMin / 60)} óra kell. Jól állsz! 🌸</div>` : ''}
   </div>
   <div class="card"><h2>🎯 Heti célok</h2>${goals.map(g => `<div class="mb"><div class="spread small"><b>${g.icon} ${esc(g.label)}</b><span>${g.v} / ${g.goal}</span></div>${bar(100 * g.v / g.goal, g.v >= g.goal ? 'ok' : '')}</div>`).join('')}<p class="tiny muted">A célok a megértést és a rendszerességet jutalmazzák, nem a puszta mennyiséget. Kimaradt napért nincs büntetés.</p></div>
  </div>
  <div class="card"><h2>Ma – ${HU_DAYS[weekday(dayKey())]}, ${fmtDate(dayKey())}</h2>
   ${pl.items.map(it => `<a class="plan-item ${it.done ? 'done' : ''}" href="${it.href}" style="text-decoration:none;color:inherit"><span class="pi-ico">${it.done ? '✅' : it.icon}</span><span class="pi-body"><b>${esc(it.title)}</b><span class="small muted" style="display:block">${it.min} perc${it.optional ? ' · nem kötelező' : ''}${it.note ? ' · ' + esc(it.note) : ''}${it.why ? ' · ' + esc(it.why) : ''}</span></span></a>`).join('')}
  </div>
  <div class="card"><h2>A következő 7 nap (előnézet)</h2><div class="week">${wk.map(d => `<div class="day ${d.study ? '' : 'off'} ${d.today ? 'today' : ''}"><b>${HU_DAYS[weekday(d.k)].slice(0, 3)} ${fmtDateShort(d.k)}</b>${d.items.slice(0, 4).map(x => `<div>• ${esc(x)}</div>`).join('')}</div>`).join('')}</div>
  <p class="tiny muted mt">Az előnézet közelítő: a pontos napi feladatokat minden nap az aktuális tudásod (hibák, gyenge témakörök, ismétlések) alapján választom ki.</p></div>`;
  $('[data-regen]').addEventListener('click', () => { todayPlan(true); toast('Újraterveztem a mai napot.'); planner(main); });
}

export function progress(main) {
  const s = S(); const lv = xpLevel();
  const days = Object.entries(s.days).sort().slice(-14);
  const totalAns = Object.values(s.days).reduce((a, d) => a + (d.answered || 0), 0);
  const totalOk = Object.values(s.days).reduce((a, d) => a + (d.correct || 0), 0);
  const best = Object.values(s.days).reduce((m, d) => Math.max(m, d.indep || 0), 0);
  main.innerHTML = `<h1>🌸 Haladás és jelvények</h1>
  <div class="grid g4">
   <div class="card center"><div class="score-big">${lv.lvl}</div><div class="small muted">szint</div>${bar(100 * lv.into / lv.need)}<div class="tiny muted">${lv.into}/${lv.need} XP</div></div>
   <div class="card center"><div class="score-big">${streak()}</div><div class="small muted">napos sorozat 🔥</div></div>
   <div class="card center"><div class="score-big">${totalAns}</div><div class="small muted">megoldott feladat</div><div class="tiny muted">${totalAns ? pct(totalOk / totalAns) : 0}% helyes</div></div>
   <div class="card center"><div class="score-big">${best}</div><div class="small muted">rekord: önálló helyes válasz egy nap alatt</div></div>
  </div>
  <div class="card"><h2>Az utolsó 14 nap</h2>${days.length ? `<div class="tblwrap"><table class="tbl"><thead><tr><th>Nap</th><th>Feladat</th><th>Helyes</th><th>Önállóan</th><th>XP</th></tr></thead><tbody>${days.reverse().map(([k, d]) => `<tr><td>${fmtDateShort(k)}</td><td>${d.answered || 0}</td><td>${d.correct || 0}</td><td>${d.indep || 0}</td><td>${d.xp || 0}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Még nincs adat.</p>'}</div>
  ${allSubjects().map(x => { const est = estimate(x.id); return `<details class="card"><summary><b>${x.icon} ${esc(x.name)}</b> – ${pct(subjectProgress(x.id))}% elsajátítva ${est.enough ? `· becslés: ${GRADE_NAMES[est.grade]}` : ''}</summary>
    <p class="small muted mt">${est.enough ? `Becsült eredmény: ${est.pct}% (${esc(est.basis)} alapján, a témakörök ${pct(est.coverage)}%-át gyakoroltad). Ez <b>becslés</b>, nem garantált eredmény.` : 'A becsléshez még kevés az adat.'}</p>
    <div class="tblwrap"><table class="tbl"><thead><tr><th>Témakör</th><th>Szint</th><th>Pontosság (utolsó 10)</th></tr></thead><tbody>${x.topics.map(t => { const a = topicAccuracy(x.id, t.id); return `<tr><td><a href="#/lecke/${x.id}/${t.id}">${esc(t.title)}</a></td><td>${lvlDots(masteryLevel(x.id, t.id))} ${LEVELS[masteryLevel(x.id, t.id)]}</td><td>${a == null ? '–' : pct(a) + '%'}</td></tr>`; }).join('')}</tbody></table></div></details>`; }).join('')}
  <h2 class="mt">🏅 Jelvények</h2>
  <div class="grid g3">${BADGES.map(b => `<div class="badge ${s.badges[b.id] ? '' : 'locked'}"><span class="bi">${b.icon}</span><div><b>${esc(b.name)}</b><div class="small muted">${esc(b.desc)}</div>${s.badges[b.id] ? `<div class="tiny muted">Megszerezve: ${fmtDate(s.badges[b.id])}</div>` : ''}</div></div>`).join('')}</div>
  <p class="small muted mt">A szintek jelentése: <b>Ismerkedés</b> – már próbálkoztál; <b>Gyakorlás</b> – legalább 3 helyes megoldás; <b>Jól megy</b> – legalább 5 önálló helyes megoldás, 70%+ pontosság, legalább 2 különböző napon; <b>Mesterszint</b> – 8+ önálló helyes, 85%+ pontosság, 3+ napon, nehezebb feladatokkal is.</p>`;
}

export function settings(main) {
  const s = S();
  main.innerHTML = `<h1>⚙️ Beállítások és mentés</h1>
  <div class="card"><h2>Profil és tanulási terv</h2><p>Név, bulldog neve, tantárgyak, vizsganapok, napi idő, célok.</p><a class="btn" href="#/kezdes">Módosítás</a></div>
  <div class="card"><h2>💾 Haladás mentése és visszatöltése</h2>
   <p>A haladásod <b>csak ezen az eszközön, a böngészőben</b> tárolódik (automatikusan). Ha másik eszközre váltanál, vagy biztonsági mentést szeretnél, mentsd el a haladásodat (letöltéssel vagy szövegként másolva), és a másik eszközön töltsd vissza.</p>
   ${isStorageOk() ? '<p class="small" style="color:var(--ok)">✔ Az automatikus mentés működik.</p>' : '<p class="small" style="color:var(--bad)">⚠ A böngésző nem engedi az automatikus mentést (pl. privát böngészés). Mentsd el rendszeresen a haladásodat (lent)!</p>'}
   <div class="row">${canDownload() ? '<button class="btn" data-export>⬇ Mentés letöltése</button>' : ''}<label class="btn sec" for="imp">⬆ Mentés visszatöltése fájlból</label><input id="imp" type="file" accept=".json,application/json" class="hidden"></div>
   ${canDownload() ? '' : '<p class="small">Ezen az oldalon a fájlletöltés nem érhető el, ezért a mentést szövegként tudod elmenteni (lent).</p>'}
   <details class="mt"${canDownload() ? '' : ' open'}><summary>Mentés szövegként (másolás és beillesztés)</summary>
    <p class="small">Másold a mentést a vágólapra, és tedd el például egy jegyzetbe vagy e-mailbe. Visszatöltéskor illeszd be ide a teljes szöveget.</p>
    <div class="row"><button class="btn sec" data-copyexp>📋 Mentés másolása vágólapra</button></div>
    <label class="small mt" for="imptext">Mentés beillesztése:</label>
    <textarea id="imptext" class="copybox" rows="5" placeholder='{"app":"erettsegi-felkeszito", …}'></textarea>
    <div class="row"><button class="btn sec" data-imptext>⬆ Visszatöltés a beillesztett szövegből</button></div>
   </details>
   <p data-impmsg class="small"></p></div>
  ${isEmbedded() ? '' : `<div class="card"><h2>📱 Telepítés a kezdőképernyőre</h2>
   <p><b>Android (Chrome):</b> menü (⋮) → „Alkalmazás telepítése” vagy „Hozzáadás a kezdőképernyőhöz”.<br><b>iPhone (Safari):</b> Megosztás gomb (□↑) → „Főképernyőhöz adás”.</p>
   <p class="small muted">Telepítés után internet nélkül is használhatod (az első betöltés után).</p></div>`}
  ${LOCK.enabled ? `<div class="card"><h2>🔒 Jelszavas védelem</h2><p>Az oldal jelszóval védett. Ezen az eszközön a böngésző megjegyezte a belépést. Ha mások is használják ezt az eszközt, zárold le az oldalt – a következő megnyitáskor újra kérni fogja a jelszót. A haladásod megmarad.</p><button class="btn sec" data-lock>🔒 Zárolás ezen az eszközön</button></div>` : ''}
  <div class="card"><h2>🧹 Újrakezdés</h2><p>Minden haladás törlése ezen az eszközön. Előtte érdemes elmenteni a haladást!</p><button class="btn sec" data-reset>Minden adat törlése</button></div>
  <div class="card small muted"><h2>Adatvédelem</h2><p>Az alkalmazás nem küld adatot sehová, nincs fiók, nincs reklám, nincs követés. Minden a saját böngésződben marad.</p></div>`;
  $('[data-lock]')?.addEventListener('click', () => lockNow());
  $('[data-export]')?.addEventListener('click', async () => {
    try { const r = await download(`erettsegi-mentes-${dayKey()}.json`, exportData(), 'application/json'); toast(r === 'saved' ? 'Mentés letöltve!' : 'A mentés letöltése elindult.'); }
    catch (e) { toast(downloadErrorText(e)); }
  });
  const restore = async (text) => {
    if (!(await confirmDialog('A visszatöltés felülírja a jelenlegi haladást ezen az eszközön. Folytatod?', 'Igen, visszatöltöm'))) return;
    const out = (html) => { const el = $('[data-impmsg]'); if (el) el.innerHTML = html; };
    try { importData(text); out('<span style="color:var(--ok)">✔ Sikeres visszatöltés!</span>'); toast('Haladás visszatöltve!'); setTimeout(() => location.hash = '#/', 800); }
    catch (err) { out(`<span style="color:var(--bad)">${esc(err.message)}</span>`); toast(err.message, 5000); }
  };
  $('#imp').addEventListener('change', async (e) => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 8e6) { $('[data-impmsg]').textContent = 'Ez a fájl túl nagy ahhoz, hogy mentés legyen.'; return; }
    await restore(await f.text());
  });
  $('[data-copyexp]').addEventListener('click', async () => { if (await copyText(exportData(), 'A mentésed (szövegként)')) toast('Mentés a vágólapra másolva!'); });
  $('[data-imptext]').addEventListener('click', async () => {
    const text = $('#imptext').value.trim();
    if (!text) { $('[data-impmsg]').textContent = 'Előbb illeszd be a mentés szövegét a mezőbe.'; return; }
    await restore(text);
  });
  $('[data-reset]').addEventListener('click', async () => {
    if (await confirmDialog('Biztosan törölsz minden haladást? Ez nem vonható vissza.', 'Igen, törlöm')) { resetAll(); toast('Minden adat törölve.'); location.hash = '#/kezdes'; }
  });
}

export function sources(main) {
  const stats = contentStats();
  main.innerHTML = `<h1>ℹ️ Vizsgainformációk, források, lefedettség</h1>
  <div class="card lesson">${md(OFFICIAL.general)}</div>
  ${allSubjects().map(x => `<details class="card"><summary><b>${x.icon} ${esc(x.name)} – a középszintű vizsga felépítése</b></summary><div class="lesson mt">${md(OFFICIAL[x.id])}</div></details>`).join('')}
  <div class="card"><h2>📚 Források</h2><p class="small muted">A vizsgaszerkezet adatai az alábbi forrásokból származnak (ellenőrzés: 2026. december). A legfrissebb hivatalos információ mindig az Oktatási Hivatal honlapján található.</p>
   <ul>${SOURCES.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.t)}</a> <span class="small muted">– ${esc(s.what)}${s.date ? ' (' + esc(s.date) + ')' : ''}</span></li>`).join('')}</ul></div>
  <div class="card"><h2>📊 Tartalom és lefedettség</h2>
   <p>A feladatok <b>saját készítésű gyakorlófeladatok</b> (címke: „Saját gyakorlófeladat”), illetve a program által számolt, generált matematikai feladatok. A hivatalos érettségi feladatsorokat az Oktatási Hivatal honlapján találod – ezeket szerzői jogi okból nem másoltuk be, de a felépítésüket, feladattípusaikat és pontozási elveiket követjük.</p>
   <div class="tblwrap"><table class="tbl"><thead><tr><th>Tantárgy</th><th>Témakör</th><th>Lecke</th><th>Kérdés</th><th>Szövegalkotás</th><th>Szókártya</th><th>Generátor</th><th>Szóbeli minta</th></tr></thead><tbody>${stats.map(r => `<tr><td>${esc(r.name)}</td><td>${r.topics}</td><td>${r.lessons}</td><td>${r.questions}</td><td>${r.essays}</td><td>${r.flash}</td><td>${r.gens || '–'}</td><td>${r.oral}</td></tr>`).join('')}</tbody></table></div>
   <h3 class="mt">Mi hiányzik még? (őszintén)</h3><div class="lesson">${md(COVERAGE)}</div></div>`;
}
