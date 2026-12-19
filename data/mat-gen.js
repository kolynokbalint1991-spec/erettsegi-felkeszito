// Matematikai feladatgenerátorok: minden feladatot a program számol ki, a lépésenkénti megoldással együtt.
// Minden generátor determinisztikus (a seed alapján), így a hibafüzetben pontosan ugyanaz a feladat jön vissza.
import { tn, gcd } from '../js/util.js';

const F = (n, d) => { const g = gcd(n, d) || 1; let a = n / g, b = d / g; if (b < 0) { a = -a; b = -b; } return b === 1 ? `${a}` : `\\frac{${a}}{${b}}`; };
const sg = (x) => x < 0 ? `- ${-x}` : `+ ${x}`; // előjeles tag
const co = (a, v = 'x') => a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`;
const r2 = (x) => Math.round(x * 100) / 100;
const fact = (n) => n <= 1 ? 1 : n * fact(n - 1);
const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };

function mk(o) { return { type: 'num', d: 1, src: 'gen', ...o }; }

export const GENERATORS = {
  // ---------- Számok, műveletek ----------
  'tort-osszeadas': { tid: 'szamok', make: r => {
    const b = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), d = r.pick([2, 3, 4, 5, 6, 9]); const a = r.int(1, b - 1), c = r.int(1, d - 1);
    const den = b * d / gcd(b, d); const num = a * den / b + c * den / d; const g = gcd(num, den);
    return mk({ d: 1, q: `Mennyi $\\frac{${a}}{${b}} + \\frac{${c}}{${d}}$ értéke? Add meg tizedestört alakban (ha kell, két tizedesre kerekítve), vagy törtként (pl. 7/12).`,
      a: num / den, tol: 0.006, ans: `$${F(num, den)}$ ≈ ${tn(r2(num / den))}`,
      ask: 'Két törtet kell összeadni. Ehhez **közös nevező** kell: csak azonos nevezőjű törteket lehet összeadni.',
      h: ['Keress közös nevezőt: a két nevező legkisebb közös többszörösét!', `A közös nevező ${den}. Bővítsd mindkét törtet erre a nevezőre!`],
      steps: [`Közös nevező: $[${b};${d}] = ${den}$ (a legkisebb szám, amely mindkét nevezővel osztható).`, `Bővítés: $\\frac{${a}}{${b}} = \\frac{${a * den / b}}{${den}}$ és $\\frac{${c}}{${d}} = \\frac{${c * den / d}}{${den}}$.`, `Összeadás (a számlálókat adjuk össze, a nevező marad): $\\frac{${a * den / b} + ${c * den / d}}{${den}} = \\frac{${num}}{${den}}$.`, g > 1 ? `Egyszerűsítés ${g}-vel: $${F(num, den)}$.` : 'A tört már nem egyszerűsíthető.', `Tizedestört alakban: ≈ ${tn(r2(num / den))}.`],
      exp: `Közös nevezőre hozás után a számlálókat összeadjuk: $\\frac{${a}}{${b}} + \\frac{${c}}{${d}} = ${F(num, den)}$.`,
      simple: 'Képzeld el, hogy pizzaszeleteket adsz össze: csak akkor tudod megszámolni őket, ha egyforma méretűre vágod a szeleteket. Ezt csinálja a közös nevező.',
      mis: 'Gyakori hiba a számlálók és a nevezők külön összeadása (pl. 1/2 + 1/3 ≠ 2/5). A nevezőket SOSEM adjuk össze!' }); } },
  'lnko-lkkt': { tid: 'szamok', make: r => {
    const g0 = r.pick([2, 3, 4, 5, 6]); const x = g0 * r.pick([2, 3, 5, 7]), y = g0 * r.pick([3, 4, 7, 9, 11]); const L = r() < 0.5;
    const g = gcd(x, y), l = x * y / g;
    return mk({ d: 2, q: `Mennyi a ${x} és a ${y} ${L ? 'legkisebb közös többszöröse' : 'legnagyobb közös osztója'}?`, a: L ? l : g,
      ask: L ? 'A legkisebb közös többszörös (lkkt) az a legkisebb pozitív szám, amely mindkét számmal osztható.' : 'A legnagyobb közös osztó (lnko) az a legnagyobb szám, amellyel mindkét szám osztható.',
      h: ['Bontsd fel mindkét számot prímtényezőkre!', L ? 'Az lkkt-hoz minden előforduló prímtényezőt a legnagyobb kitevőn veszünk.' : 'Az lnko-hoz csak a közös prímtényezőket vesszük, a kisebbik kitevőn.'],
      steps: [`Prímtényezős felbontás: $${x} = ${pf(x)}$, $${y} = ${pf(y)}$.`, L ? 'Lkkt: minden prímtényező, a nagyobbik kitevővel.' : 'Lnko: csak a közös prímtényezők, a kisebbik kitevővel.', `Eredmény: ${L ? `$[${x};${y}] = ${l}$` : `$(${x};${y}) = ${g}$`}.`, `Ellenőrzés: ${L ? `${l} : ${x} = ${l / x} és ${l} : ${y} = ${l / y}, mindkettő egész.` : `${x} : ${g} = ${x / g} és ${y} : ${g} = ${y / g}, mindkettő egész.`}`],
      exp: L ? `A ${l} a legkisebb szám, amely ${x}-vel és ${y}-nal is osztható.` : `A ${g} a legnagyobb szám, amellyel ${x} és ${y} is osztható.`,
      simple: L ? 'Lkkt: írd fel a nagyobbik szám többszöröseit sorban, és keresd meg az elsőt, amelyik a kisebbikkel is osztható.' : 'Lnko: keresd meg a kisebbik szám osztóit a legnagyobbtól lefelé, és nézd meg, melyik osztja a másikat is.',
      mis: 'Gyakori, hogy az lnko-t és az lkkt-t összekeverik. Segítség: az lkkt mindig legalább akkora, mint a nagyobbik szám; az lnko legfeljebb akkora, mint a kisebbik.' }); } },

  // ---------- Százalék, arányosság ----------
  'szazalek-resz': { tid: 'szazalek', make: r => {
    const p = r.pick([5, 8, 12, 15, 20, 25, 30, 35, 40, 60, 75]); const x = r.pick([40, 80, 120, 250, 360, 480, 600, 1200, 2500]); const v = x * p / 100;
    return mk({ q: `Mennyi a ${x} ${p}%-a?`, a: v,
      ask: 'Az alapból (a teljes mennyiségből) kell kiszámolni egy adott százaléknyi részt, a **százalékértéket**.',
      h: ['1% az alap századrésze.', `1% = ${x} : 100 = ${tn(x / 100)}. Ezt szorozd meg ${p}-vel!`],
      steps: [`Az alap: ${x}, a százalékláb: ${p}%.`, `1% kiszámolása: $${x} : 100 = ${tn(x / 100)}$.`, `${p}%: $${tn(x / 100)} \\cdot ${p} = ${tn(v)}$.`, `Rövidebben: $${x} \\cdot ${tn(p / 100)} = ${tn(v)}$ (a ${p}% tizedestört alakja ${tn(p / 100)}).`],
      exp: `Százalékérték = alap · százalékláb/100 = $${x} \\cdot ${tn(p / 100)} = ${tn(v)}$.`,
      simple: `Ha valaminek a ${p}%-át keresed, gondolj arra, hogy a ${p}% azt jelenti: minden 100-ból ${p}. A ${x}-ban ${tn(x / 100)}-szer van meg a 100, ezért ${tn(x / 100)} · ${p} = ${tn(v)}.`,
      tip: 'Százalékból tizedestört: oszd el 100-zal (15% = 0,15). Szorzásnál ezt használd – gyorsabb és kevesebb a hibalehetőség.' }); } },
  'szazalek-valtozas': { tid: 'szazalek', make: r => {
    const a = r.pick([2000, 2500, 4000, 5000, 8000, 12000, 15000, 20000]); const p = r.pick([5, 10, 12, 15, 20, 25, 30]); const up = r() < 0.5; const b = a * (1 + (up ? p : -p) / 100);
    return mk({ d: 2, q: `Egy termék ára ${a} Ft-ról ${b} Ft-ra ${up ? 'nőtt' : 'csökkent'}. Hány százalékkal ${up ? 'nőtt' : 'csökkent'} az ár?`, a: p, unit: '%',
      ask: 'A változás mértékét az **eredeti** (régi) árhoz viszonyítva kell százalékban megadni.',
      h: ['Először számold ki, mennyivel változott az ár forintban!', `A változás ${Math.abs(b - a)} Ft. Ezt oszd el az eredeti árral (${a} Ft)!`],
      steps: [`Változás: $|${b} - ${a}| = ${Math.abs(b - a)}$ Ft.`, `Viszonyítás az eredeti árhoz: $\\frac{${Math.abs(b - a)}}{${a}} = ${tn(p / 100)}$.`, `Százalékban: $${tn(p / 100)} \\cdot 100 = ${p}\\%$.`, `Ellenőrzés: $${a} \\cdot ${tn(1 + (up ? p : -p) / 100)} = ${b}$ ✓`],
      exp: `A változás (${Math.abs(b - a)} Ft) az eredeti ár (${a} Ft) ${p}%-a.`,
      simple: 'Mindig ahhoz viszonyítunk, ami az elején volt. Kérdezd meg magadtól: a régi ár hányad része a változás?',
      mis: 'A leggyakoribb hiba: az új árhoz viszonyítani. A százalékos változást mindig az eredeti értékhez képest számoljuk!' }); } },
  'szazalek-alap': { tid: 'szazalek', make: r => {
    const p = r.pick([4, 5, 8, 10, 12, 15, 20, 25, 40]); const x = r.pick([150, 200, 300, 450, 500, 800, 1200]); const v = x * p / 100;
    return mk({ d: 2, q: `Melyik az a szám, amelynek ${p}%-a $${tn(v)}$?`, a: x,
      ask: 'Most a **rész** (százalékérték) és a százalék ismert, az egészet (alapot) keressük.',
      h: [`Ha ${p}% = ${tn(v)}, mennyi az 1%?`, `1% = ${tn(v)} : ${p} = ${tn(v / p)}. A 100% ennek 100-szorosa.`],
      steps: [`${p}% → ${tn(v)}`, `1% → $${tn(v)} : ${p} = ${tn(v / p)}$`, `100% → $${tn(v / p)} \\cdot 100 = ${x}$`, `Ellenőrzés: $${x} \\cdot ${tn(p / 100)} = ${tn(v)}$ ✓`],
      exp: `Alap = százalékérték : (százalékláb/100) = $${tn(v)} : ${tn(p / 100)} = ${x}$.`,
      simple: 'Következtess az egységre: előbb kiszámolod, mennyi 1%, utána, mennyi 100%.' }); } },
  'aranyossag': { tid: 'szazalek', make: r => {
    const inv = r() < 0.5;
    if (inv) { const w = r.pick([2, 3, 4, 5, 6]), days = r.pick([12, 15, 18, 20, 24, 30]); const w2 = r.pick([w * 2, w * 3, w + w]); const res = w * days / w2;
      return mk({ d: 2, q: `${w} egyforma teljesítményű munkás egy munkát ${days} nap alatt végez el. Hány nap alatt végezne ${w2} munkás?`, a: res, unit: 'nap',
        ask: 'Fordított arányosság: ha több a munkás, kevesebb nap kell. A munkások száma és a napok száma **szorzata állandó**.',
        h: ['A teljes munka „munkásnapban” mérhető: munkások · napok.', `A munka ${w} · ${days} = ${w * days} munkásnap.`],
        steps: [`Teljes munka: $${w} \\cdot ${days} = ${w * days}$ munkásnap.`, `${w2} munkással: $${w * days} : ${w2} = ${tn(res)}$ nap.`, 'Ellenőrzés: több munkás → kevesebb nap ✓'],
        exp: `Fordított arányosság: $${w} \\cdot ${days} = ${w2} \\cdot x$, ebből $x = ${tn(res)}$.`,
        simple: 'Ha kétszer annyian dolgoznak, fele annyi idő kell. A szorzat (munkás · nap) mindig ugyanannyi.',
        mis: 'Hiba lenne egyenes arányossággal számolni (több munkás → több nap). Mindig gondold végig: ha az egyik nő, a másik nő vagy csökken?' }); }
    const kg = r.pick([2, 3, 4, 5]), price = r.pick([450, 600, 780, 900, 1200]), kg2 = r.pick([6, 7, 8, 10, 12]);
    return mk({ q: `${kg} kg alma ${price * kg} Ft. Mennyibe kerül ${kg2} kg ugyanilyen alma?`, a: price * kg2, unit: 'Ft',
      ask: 'Egyenes arányosság: kétszer annyi alma kétszer annyiba kerül. A hányados (ár/kg) állandó.',
      h: ['Számold ki, mennyibe kerül 1 kg!', `1 kg ára: ${price * kg} : ${kg} = ${price} Ft.`],
      steps: [`1 kg ára: $${price * kg} : ${kg} = ${price}$ Ft.`, `${kg2} kg ára: $${price} \\cdot ${kg2} = ${price * kg2}$ Ft.`],
      exp: `Egyenes arányosság: az ár a tömeggel arányos, $\\frac{${price * kg}}{${kg}} = \\frac{x}{${kg2}}$, így $x = ${price * kg2}$ Ft.`,
      simple: 'Következtess egyre: először 1 kg árát számold ki, aztán szorozd meg annyival, ahány kg kell.' }); } },

  // ---------- Hatvány, gyök, logaritmus ----------
  'hatvany-azonossag': { tid: 'hatvany', make: r => {
    const b = r.pick([2, 3, 5, 10]); const m = r.int(2, 7), n = r.int(2, 6), k = r.int(1, 4); const res = m + n - k;
    return mk({ q: `Írd fel a $\\frac{${b}^{${m}} \\cdot ${b}^{${n}}}{${b}^{${k}}}$ kifejezést $${b}^{x}$ alakban! Mennyi $x$?`, a: res,
      ask: 'Azonos alapú hatványok szorzását és osztását kell alkalmazni.',
      h: ['Azonos alapú hatványok szorzásakor a kitevőket összeadjuk.', 'Osztáskor a kitevőket kivonjuk.'],
      steps: [`Számláló: $${b}^{${m}} \\cdot ${b}^{${n}} = ${b}^{${m}+${n}} = ${b}^{${m + n}}$.`, `Osztás: $\\frac{${b}^{${m + n}}}{${b}^{${k}}} = ${b}^{${m + n}-${k}} = ${b}^{${res}}$.`, `Tehát $x = ${res}$.`],
      exp: `$a^m \\cdot a^n = a^{m+n}$ és $\\frac{a^m}{a^n} = a^{m-n}$, így a kitevő $${m}+${n}-${k} = ${res}$.`,
      simple: `A hatvány csak rövidítés: $${b}^{${m}}$ azt jelenti, hogy ${m} darab ${b}-est szorzunk össze. Ha összeszorzod a ${m} és a ${n} darabot, ${m + n} darab lesz; ha ebből ${k} darabbal egyszerűsítesz, ${res} marad.`,
      mis: 'Ne szorozd össze a kitevőket szorzásnál! $a^m \\cdot a^n = a^{m+n}$, nem $a^{m \\cdot n}$.' }); } },
  'normalalak': { tid: 'hatvany', make: r => {
    const big = r() < 0.5; const mant = r.pick([1.2, 2.5, 3.4, 4.05, 6.7, 7.25, 8.1, 9.6]); const e = big ? r.int(3, 8) : -r.int(2, 6);
    const val = mant * 10 ** e; const s = big ? String(Math.round(val)) : val.toFixed(-e + 2).replace(/0+$/, '');
    return mk({ d: 1, q: `Írd fel normálalakban a következő számot: ${s.replace('.', ',')}. A normálalak $${tn(mant)} \\cdot 10^{k}$. Mennyi $k$?`, a: e,
      ask: 'A normálalak: $a \\cdot 10^k$, ahol $1 \\le a < 10$. A $k$ megmutatja, hány helyiértékkel kell a tizedesvesszőt elmozdítani.',
      h: ['Számold meg, hány helyiértékkel kell elmozdítani a tizedesvesszőt, hogy egyetlen nem nulla számjegy álljon előtte.', big ? 'Ha a szám nagy (≥ 10), a kitevő pozitív.' : 'Ha a szám 1-nél kisebb, a kitevő negatív.'],
      steps: [`A tizedesvesszőt úgy toljuk el, hogy ${tn(mant)} legyen az első tényező (1 és 10 közötti szám).`, `${Math.abs(e)} helyiértékkel kellett ${big ? 'balra' : 'jobbra'} mozgatni.`, `Ezért $k = ${e}$: ${s.replace('.', ',')} $= ${tn(mant)} \\cdot 10^{${e}}$.`],
      exp: `${s.replace('.', ',')} $= ${tn(mant)} \\cdot 10^{${e}}$, mert ${big ? `${tn(mant)}-et ${Math.abs(e)}-szer szorozva 10-zel` : `${tn(mant)}-et ${Math.abs(e)}-szer osztva 10-zel`} kapjuk vissza az eredeti számot.`,
      simple: 'Nagy számoknál a 10 kitevője pozitív (sokszor szorzunk 10-zel), nagyon kicsi számoknál negatív (sokszor osztunk 10-zel).' }); } },
  'logaritmus': { tid: 'hatvany', make: r => {
    const b = r.pick([2, 3, 5, 10]); const k = b === 10 ? r.int(-2, 4) : r.int(1, b === 2 ? 7 : 4); const x = b ** k;
    const xs = k < 0 ? tn(x) : String(x);
    return mk({ d: 2, q: `Mennyi $\\log_{${b}} ${xs}$ értéke?`, a: k,
      ask: `A logaritmus azt a kitevőt keresi, amelyre a ${b}-et emelve ${xs}-t kapunk.`,
      h: [`Kérdezd meg: ${b} hányadik hatványa a ${xs}?`, `Próbálgasd: $${b}^1 = ${b}$, $${b}^2 = ${b * b}$, …`],
      steps: [`Definíció: $\\log_{${b}} ${xs} = k$ pontosan akkor, ha $${b}^k = ${xs}$.`, `Mivel $${b}^{${k}} = ${xs}$,`, `ezért $\\log_{${b}} ${xs} = ${k}$.`],
      exp: `$${b}^{${k}} = ${xs}$, ezért a logaritmus értéke ${k}.`,
      simple: 'A logaritmus egy kérdés: „hányszor kell az alapot önmagával szorozni, hogy megkapjam a számot?” Erre a kérdésre a válasz a logaritmus.',
      mis: 'A logaritmus nem osztás! $\\log_2 8$ nem 4, hanem 3, mert $2^3 = 8$.' }); } },

  // ---------- Algebra ----------
  'nevezetes-azonossag': { tid: 'algebra', make: r => {
    const a = r.int(2, 9); const minus = r() < 0.5;
    return mk({ d: 1, q: `Bontsd fel a zárójelet: $(x ${minus ? '-' : '+'} ${a})^2 = x^2 + bx + c$. Mennyi $b$ értéke?`, a: minus ? -2 * a : 2 * a,
      ask: 'Egy kéttagú összeg (különbség) négyzetét kell kifejteni a nevezetes azonosság segítségével.',
      h: ['$(u+v)^2 = u^2 + 2uv + v^2$', `Itt $u = x$, $v = ${minus ? -a : a}$. Mennyi $2uv$?`],
      steps: [`Azonosság: $(u ${minus ? '-' : '+'} v)^2 = u^2 ${minus ? '-' : '+'} 2uv + v^2$.`, `$u = x$, $v = ${a}$.`, `$(x ${minus ? '-' : '+'} ${a})^2 = x^2 ${minus ? '-' : '+'} ${2 * a}x + ${a * a}$.`, `Tehát $b = ${minus ? -2 * a : 2 * a}$, $c = ${a * a}$.`],
      exp: `A középső tag a két tag szorzatának kétszerese: $2 \\cdot x \\cdot (${minus ? -a : a}) = ${minus ? -2 * a : 2 * a}x$.`,
      simple: `$(x ${minus ? '-' : '+'} ${a})^2$ azt jelenti: $(x ${minus ? '-' : '+'} ${a})(x ${minus ? '-' : '+'} ${a})$. Szorozz be mindent mindennel: $x\\cdot x$, $x \\cdot (${minus ? -a : a})$ kétszer, és $(${minus ? -a : a})\\cdot(${minus ? -a : a})$.`,
      mis: `A leggyakoribb hiba: $(x+${a})^2 = x^2 + ${a * a}$ – kimarad a középső tag! Mindig 3 tagot kapsz.` }); } },
  'kifejezes-ertek': { tid: 'algebra', make: r => {
    const a = r.nz(-4, 5), b = r.int(-6, 6), c = r.int(-9, 9), x = r.nz(-3, 4); const v = a * x * x + b * x + c;
    return mk({ q: `Mennyi a $${co(a, 'x^2')} ${b ? sg(b) + 'x' : ''} ${c ? sg(c) : ''}$ kifejezés értéke, ha $x = ${x}$?`, a: v,
      ask: 'Behelyettesítés: az $x$ helyére a megadott számot kell írni, és kiszámolni az értéket a műveleti sorrend szerint.',
      h: ['Írd be zárójelben az x helyére a számot!', `Előbb a hatványozás: $(${x})^2 = ${x * x}$.`],
      steps: [`Behelyettesítés: $${a}\\cdot(${x})^2 ${b ? sg(b) + '\\cdot(' + x + ')' : ''} ${c ? sg(c) : ''}$`, `Hatványozás: $(${x})^2 = ${x * x}$.`, `Szorzások: $${a}\\cdot ${x * x} = ${a * x * x}$${b ? `, $${b}\\cdot(${x}) = ${b * x}$` : ''}.`, `Összeadás: $${a * x * x} ${b ? sg(b * x) : ''} ${c ? sg(c) : ''} = ${v}$.`],
      exp: `Behelyettesítés és műveleti sorrend (hatvány → szorzás → összeadás) után az érték ${v}.`,
      simple: 'Úgy, mint egy receptnél: az x egy üres hely, ahová most beírjuk a számot. Mindig zárójelbe tedd, főleg ha negatív!',
      mis: `Negatív szám négyzete pozitív: $(${x < 0 ? x : -x})^2 = ${x * x}$. Ha zárójel nélkül írod, könnyen előjelhibát vétesz.` }); } },

  // ---------- Egyenletek ----------
  'elsofoku-egyenlet': { tid: 'egyenlet', make: r => {
    const x = r.int(-6, 9); const a = r.nz(2, 7), c = r.nz(-3, 5); if (a === c) return GENERATORS['elsofoku-egyenlet'].make(r);
    const b = r.int(-10, 10); const d = a * x + b - c * x;
    return mk({ d: 1, q: `Oldd meg az egyenletet a valós számok halmazán: $${co(a)} ${sg(b)} = ${co(c)} ${sg(d)}$`, a: x, ans: `$x = ${x}$`,
      ask: 'Elsőfokú egyenlet: azt az x értéket keressük, amelyre a bal és a jobb oldal egyenlő.',
      h: ['Gyűjtsd az x-es tagokat az egyik oldalra, a számokat a másikra!', `Vonj ki mindkét oldalból ${c}x-et és ${b}-t.`],
      steps: [`Kiindulás: $${co(a)} ${sg(b)} = ${co(c)} ${sg(d)}$`, `Mindkét oldalból kivonunk $${co(c)}$-et: $${co(a - c)} ${sg(b)} = ${d}$`, `Mindkét oldalból kivonunk ${b}-t: $${co(a - c)} = ${d - b}$`, `Osztunk ${a - c}-vel: $x = ${x}$`, `Ellenőrzés: bal oldal $${a}\\cdot${x < 0 ? '(' + x + ')' : x} ${sg(b)} = ${a * x + b}$, jobb oldal $${c}\\cdot${x < 0 ? '(' + x + ')' : x} ${sg(d)} = ${c * x + d}$ ✓`],
      exp: `Mérlegelv: mindkét oldalon ugyanazt a műveletet végezzük, így kapjuk: $x = ${x}$.`,
      simple: 'Képzelj el egy kétkarú mérleget: ha mindkét oldalról ugyanannyit veszel el, egyensúlyban marad. Addig „pakolj”, amíg az egyik oldalon csak az x marad.',
      tip: 'Mindig ellenőrizz visszahelyettesítéssel – az érettségin ezért is jár pont, és kiszűröd a számolási hibát!' }); } },
  'egyenlotlenseg': { tid: 'egyenlet', make: r => {
    const a = r.nz(2, 6), x0 = r.int(-4, 6), b = r.int(-8, 8); const neg = r() < 0.35; const A = neg ? -a : a; const c = A * x0 + b;
    // A x + b < c  →  x < x0 (ha A>0) ; x > x0 (ha A<0)
    const ans = A > 0 ? x0 - 1 : x0 + 1; // legnagyobb / legkisebb egész megoldás
    return mk({ d: 2, q: `Melyik a${A > 0 ? ' legnagyobb' : ' legkisebb'} egész szám, amely megoldása a $${co(A)} ${sg(b)} < ${c}$ egyenlőtlenségnek?`, a: ans,
      ask: 'Egyenlőtlenséget kell megoldani, majd a megoldáshalmazból kiválasztani a kért egész számot.',
      h: ['Úgy oldd meg, mint egy egyenletet – de figyelj: negatív számmal osztva megfordul a reláció!', `Rendezés után: $${co(A)} < ${c - b}$.`],
      steps: [`$${co(A)} ${sg(b)} < ${c}$ → kivonunk ${b}-t: $${co(A)} < ${c - b}$.`, A > 0 ? `Osztunk ${A}-val (pozitív, a reláció marad): $x < ${x0}$.` : `Osztunk ${A}-val (**negatív**, a reláció megfordul!): $x > ${x0}$.`, A > 0 ? `A ${x0} már nem megoldás (szigorú egyenlőtlenség), így a legnagyobb egész megoldás ${ans}.` : `A ${x0} már nem megoldás, így a legkisebb egész megoldás ${ans}.`],
      exp: `A megoldás: ${A > 0 ? `$x < ${x0}$` : `$x > ${x0}$`}, ebből a kért egész szám ${ans}.`,
      simple: 'Az egyenlőtlenség olyan, mint az egyenlet, csak nem egyetlen számot keresünk, hanem egy egész „tartományt”. Rajzold fel számegyenesre!',
      mis: 'Negatív számmal való szorzáskor/osztáskor a relációs jel megfordul – ezt nagyon sokan elfelejtik!' }); } },
  'egyenletrendszer': { tid: 'egyenlet', make: r => {
    const x = r.int(-4, 7), y = r.int(-4, 7); const a1 = r.nz(1, 4), b1 = r.nz(1, 3), a2 = r.nz(1, 3), b2 = r.nz(-3, 3);
    if (a1 * b2 - a2 * b1 === 0) return GENERATORS['egyenletrendszer'].make(r);
    const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y; const askX = r() < 0.5;
    return mk({ d: 2, q: `Oldd meg az egyenletrendszert! Mennyi ${askX ? '$x$' : '$y$'} értéke? $$\\begin{cases} ${co(a1)} ${b1 < 0 ? '-' : '+'} ${co(Math.abs(b1), 'y')} = ${c1} \\\\ ${co(a2)} ${b2 < 0 ? '-' : '+'} ${co(Math.abs(b2), 'y')} = ${c2} \\end{cases}$$`, a: askX ? x : y, ans: `$x = ${x}$, $y = ${y}$`,
      ask: 'Két ismeretlenes, két egyenletből álló rendszer: olyan (x; y) számpárt keresünk, amely mindkét egyenletet kielégíti.',
      h: ['Használd az egyenlő együtthatók módszerét: szorozd meg az egyenleteket úgy, hogy az egyik ismeretlen együtthatói ellentettek legyenek!', 'Vagy: fejezd ki az egyik egyenletből az egyik ismeretlent, és helyettesítsd be a másikba.'],
      steps: [`Az első egyenletet ${a2}-vel, a másodikat ${a1}-gyel szorozzuk, hogy x együtthatója egyenlő legyen.`, `Kivonva egymásból: $(${b1 * a2} - ${b2 * a1})y = ${c1 * a2} - ${c2 * a1}$, azaz $${b1 * a2 - b2 * a1}y = ${c1 * a2 - c2 * a1}$, így $y = ${y}$.`, `Visszahelyettesítve az első egyenletbe: $${a1}x ${sg(b1 * y)} = ${c1}$, így $x = ${x}$.`, `Ellenőrzés a második egyenletben: $${a2}\\cdot${x < 0 ? '(' + x + ')' : x} ${sg(b2)}\\cdot${y < 0 ? '(' + y + ')' : y} = ${c2}$ ✓`],
      exp: `A megoldás: $x = ${x}$, $y = ${y}$ – ez mindkét egyenletet kielégíti.`,
      simple: 'Két egyenlet, két rejtélyes szám. Az egyik egyenletből „kiderítjük”, mennyit ér az egyik szám a másikkal kifejezve, és ezt beírjuk a másikba – így marad egy ismeretlen.' }); } },

  // ---------- Másodfokú ----------
  'masodfoku-gyokok': { tid: 'masodfoku', make: r => {
    let p = r.int(-6, 7), q = r.int(-6, 7); if (p === q) q = p + r.pick([1, 2, 3]); const a = r.pick([1, 1, 1, 2]);
    const b = -a * (p + q), c = a * p * q; const D = b * b - 4 * a * c; const big = Math.max(p, q), small = Math.min(p, q);
    return mk({ d: 2, q: `Oldd meg a $${co(a, 'x^2')} ${b ? sg(b) + 'x' : ''} ${c ? sg(c) : ''} = 0$ egyenletet! Add meg a **nagyobbik** gyököt!`, a: big, ans: `$x_1 = ${big}$, $x_2 = ${small}$`,
      ask: 'Másodfokú egyenlet: a megoldóképlettel (vagy szorzattá alakítással) kapjuk a gyököket.',
      h: ['Megoldóképlet: $x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$', `Itt $a = ${a}$, $b = ${b}$, $c = ${c}$. Először a diszkriminánst számold ki!`],
      steps: [`Együtthatók: $a = ${a}$, $b = ${b}$, $c = ${c}$.`, `Diszkrimináns: $D = b^2 - 4ac = ${b * b} - 4\\cdot${a}\\cdot${c < 0 ? '(' + c + ')' : c} = ${D}$; $\\sqrt{D} = ${Math.sqrt(D)}$.`, `$x_{1,2} = \\frac{${-b} \\pm ${Math.sqrt(D)}}{${2 * a}}$`, `$x_1 = \\frac{${-b} + ${Math.sqrt(D)}}{${2 * a}} = ${big}$, $x_2 = \\frac{${-b} - ${Math.sqrt(D)}}{${2 * a}} = ${small}$.`, `Ellenőrzés (Viète): $x_1 + x_2 = ${p + q} = -\\frac{b}{a}$ ✓, $x_1 x_2 = ${p * q} = \\frac{c}{a}$ ✓`],
      exp: `A két gyök ${big} és ${small}; a nagyobbik ${big}.`,
      simple: `Az egyenlet így is írható: $${a === 1 ? '' : a}(x ${sg(-p)})(x ${sg(-q)}) = 0$. Egy szorzat akkor nulla, ha valamelyik tényezője nulla – így $x = ${p}$ vagy $x = ${q}$.`,
      mis: 'Figyelj az előjelekre a megoldóképletben: $-b$ azt jelenti, hogy b ellentettje. Ha $b = -5$, akkor $-b = 5$!' }); } },
  'diszkriminans': { tid: 'masodfoku', make: r => {
    const a = r.nz(-2, 3), b = r.int(-6, 6), c = r.int(-6, 6); const D = b * b - 4 * a * c; const n = D > 0 ? 2 : D === 0 ? 1 : 0;
    return mk({ type: 'mc', d: 2, q: `Hány valós megoldása van a $${co(a, 'x^2')} ${b ? sg(b) + 'x' : ''} ${c ? sg(c) : ''} = 0$ egyenletnek?`, opts: ['0', '1', '2', 'végtelen sok'], a: n, keep: true,
      ask: 'Nem kell megoldani az egyenletet – a diszkrimináns előjele megmondja a megoldások számát.',
      h: ['Számold ki a diszkriminánst: $D = b^2 - 4ac$.', 'D > 0: két megoldás; D = 0: egy; D < 0: nincs valós megoldás.'],
      steps: [`$a = ${a}$, $b = ${b}$, $c = ${c}$`, `$D = ${b * b} - 4\\cdot${a < 0 ? '(' + a + ')' : a}\\cdot${c < 0 ? '(' + c + ')' : c} = ${D}$`, D > 0 ? 'D > 0, tehát 2 valós megoldás van.' : D === 0 ? 'D = 0, tehát 1 (kétszeres) valós megoldás van.' : 'D < 0, negatív számból nem vonható valós négyzetgyök, tehát nincs valós megoldás.'],
      exp: `A diszkrimináns ${D}, ezért ${n === 2 ? 'két' : n === 1 ? 'egy' : 'nincs'} valós megoldás${n === 0 ? '' : ' van'}.`,
      why: { 0: 'Ez akkor lenne igaz, ha D negatív lenne.', 1: 'Ez akkor lenne igaz, ha D = 0 lenne.', 2: 'Ez akkor lenne igaz, ha D pozitív lenne.', 3: 'Egy másodfokú egyenletnek legfeljebb két megoldása lehet.' },
      simple: 'A diszkrimináns a megoldóképlet gyökjel alatti része. Ha pozitív, a ± két különböző eredményt ad; ha nulla, egyet; ha negatív, nem tudunk gyököt vonni.' }); } },

  // ---------- Függvények ----------
  'linearis-ertek': { tid: 'fuggveny', make: r => {
    const m = r.nz(-4, 4), b = r.int(-6, 6), x = r.int(-5, 6); const asZero = r() < 0.4 && b % m === 0;
    if (asZero) return mk({ d: 2, q: `Hol metszi az $f(x) = ${co(m)} ${b ? sg(b) : ''}$ függvény grafikonja az x tengelyt? Add meg a zérushely értékét!`, a: -b / m,
      ask: 'A zérushely az az x, ahol a függvényérték 0 (ott metszi a grafikon az x tengelyt).',
      h: ['Írd fel: $f(x) = 0$, és oldd meg az egyenletet!', `$${co(m)} ${b ? sg(b) : ''} = 0$`],
      steps: [`$${co(m)} ${b ? sg(b) : ''} = 0$`, `$${co(m)} = ${-b}$`, `$x = ${-b / m}$`],
      exp: `A zérushely $x = ${-b / m}$, mert $f(${-b / m}) = 0$.`, simple: 'A grafikon ott metszi az x tengelyt, ahol a pont „magassága” (y értéke) nulla.',
      ex: `@@plot {"fns":[{"f":"${m}*x+${b}","label":"f"}],"x":[-7,7],"y":[-7,7],"pts":[[${-b / m},0,"zérushely"]],"cap":"Az f(x) = ${m}x ${b >= 0 ? '+' : '−'} ${Math.abs(b)} grafikonja"}` });
    return mk({ q: `Legyen $f(x) = ${co(m)} ${b ? sg(b) : ''}$. Mennyi $f(${x})$?`, a: m * x + b,
      ask: 'Függvényérték: az x helyére a megadott számot helyettesítjük.',
      h: [`Írd az x helyére: ${x}`, `$${m}\\cdot ${x < 0 ? '(' + x + ')' : x} = ${m * x}$`],
      steps: [`$f(${x}) = ${m}\\cdot${x < 0 ? '(' + x + ')' : x} ${b ? sg(b) : ''}$`, `$= ${m * x} ${b ? sg(b) : ''} = ${m * x + b}$`],
      exp: `Behelyettesítve: $f(${x}) = ${m * x + b}$.`, simple: 'A függvény olyan, mint egy gép: beteszel egy számot (x), és a szabály szerint kiad egy másikat.',
      ex: `@@plot {"fns":[{"f":"${m}*x+${b}","label":"f"}],"x":[-7,7],"y":[-8,8],"pts":[[${x},${Math.max(-8, Math.min(8, m * x + b))},"(${x}; ${m * x + b})"]],"cap":"A grafikon pontja"}` }); } },
  'parabola-csucs': { tid: 'fuggveny', make: r => {
    const u = r.int(-4, 4), v = r.int(-5, 5); const askMin = r() < 0.5;
    const b = -2 * u, c = u * u + v;
    return mk({ d: 2, q: `Az $f(x) = x^2 ${b ? sg(b) + 'x' : ''} ${c ? sg(c) : ''}$ függvénynek hol van a minimuma? Add meg ${askMin ? 'a **minimum értékét** (a legkisebb függvényértéket)' : 'a **minimumhelyet** (azt az x-et, ahol a minimum van)'}!`, a: askMin ? v : u,
      ask: 'A másodfokú függvény grafikonja parabola; a legalsó pontja a csúcspont. Teljes négyzetté alakítással megkapjuk.',
      h: ['Alakítsd teljes négyzetté: $x^2 + bx + c = (x + \\frac{b}{2})^2 - (\\frac{b}{2})^2 + c$.', `$\\frac{b}{2} = ${b / 2}$`],
      steps: [`Teljes négyzetté alakítás: $f(x) = (x ${sg(-u)})^2 ${v ? sg(v) : ''}$.`, `A $(x ${sg(-u)})^2$ legkisebb értéke 0, ezt $x = ${u}$-nál veszi fel.`, `Minimumhely: $x = ${u}$, minimum érték: $f(${u}) = ${v}$. Csúcspont: $(${u}; ${v})$.`],
      exp: `$f(x) = (x ${sg(-u)})^2 ${v ? sg(v) : ''}$, ezért a minimumhely ${u}, a minimum értéke ${v}.`,
      simple: 'Egy négyzet sosem negatív, a legkisebb értéke 0. Ezért a függvény ott a legkisebb, ahol a zárójel nullává válik.',
      ex: `@@plot {"fns":[{"f":"(x-(${u}))^2+(${v})","label":"f"}],"x":[-7,7],"y":[-6,10],"pts":[[${u},${v},"csúcs"]],"cap":"A parabola csúcspontja (${u}; ${v})"}` }); } },
  'meredekseg': { tid: 'koord', make: r => {
    const x1 = r.int(-5, 3), y1 = r.int(-5, 5); const dx = r.nz(1, 5), m = r.pick([-3, -2, -1, 1, 2, 3, 0.5, -0.5]); const x2 = x1 + dx * (Number.isInteger(m) ? 1 : 2), y2 = y1 + m * (x2 - x1);
    return mk({ d: 2, q: `Mennyi az $A(${x1}; ${y1})$ és $B(${x2}; ${tn(y2)})$ pontokon átmenő egyenes meredeksége?`, a: m,
      ask: 'A meredekség megmutatja, mennyit változik y, ha x 1-gyel nő.',
      h: ['Meredekség: $m = \\frac{y_2 - y_1}{x_2 - x_1}$', `$y_2 - y_1 = ${tn(y2 - y1)}$, $x_2 - x_1 = ${x2 - x1}$`],
      steps: [`$m = \\frac{y_B - y_A}{x_B - x_A} = \\frac{${tn(y2)} - ${y1 < 0 ? '(' + y1 + ')' : y1}}{${x2} - ${x1 < 0 ? '(' + x1 + ')' : x1}}$`, `$= \\frac{${tn(y2 - y1)}}{${x2 - x1}} = ${tn(m)}$`],
      exp: `A meredekség $${tn(m)}$: ${m > 0 ? 'az egyenes emelkedik' : m < 0 ? 'az egyenes csökken' : 'vízszintes egyenes'}.`,
      simple: 'Gondolj egy lejtőre: a meredekség = emelkedés / vízszintes távolság. Ha 1 lépést teszel jobbra, ennyit mész fel (vagy le).',
      ex: `@@plot {"fns":[{"f":"${m}*(x-(${x1}))+(${y1})"}],"x":[-7,8],"y":[-8,8],"pts":[[${x1},${y1},"A"],[${x2},${Math.max(-8, Math.min(8, y2))},"B"]],"cap":"Az A és B ponton átmenő egyenes"}` }); } },

  // ---------- Sorozatok ----------
  'szamtani-n': { tid: 'sorozat', make: r => {
    const a1 = r.int(-5, 12), d = r.nz(-4, 6), n = r.int(8, 30); const an = a1 + (n - 1) * d;
    return mk({ q: `Egy számtani sorozat első tagja ${a1}, különbsége ${d}. Mennyi a sorozat ${n}. tagja?`, a: an,
      ask: 'Számtani sorozat: minden tag az előzőből ugyanannyi (d) hozzáadásával kapható. Az n-edik tagot keressük.',
      h: ['Képlet: $a_n = a_1 + (n-1)\\cdot d$', `$a_{${n}} = ${a1} + ${n - 1}\\cdot ${d < 0 ? '(' + d + ')' : d}$`],
      steps: [`Képlet: $a_n = a_1 + (n-1)d$.`, `Behelyettesítés: $a_{${n}} = ${a1} + (${n} - 1)\\cdot ${d < 0 ? '(' + d + ')' : d}$`, `$= ${a1} ${sg((n - 1) * d)} = ${an}$`],
      exp: `Az első tagtól ${n - 1} lépés vezet a ${n}. tagig, minden lépésben ${d}-${d > 0 ? 'vel nő' : 'vel változik'}: $${a1} + ${n - 1}\\cdot${d < 0 ? '(' + d + ')' : d} = ${an}$.`,
      simple: `Miért n−1? Az 1. tagtól a 2.-ig 1 lépés van, a 3.-ig 2 lépés… a ${n}.-ig ${n - 1} lépés. Mint egy lépcső: ${n} lépcsőfokon ${n - 1} lépést teszel.`,
      mis: 'Gyakori hiba $n \\cdot d$-vel számolni $(n-1)\\cdot d$ helyett.' }); } },
  'szamtani-osszeg': { tid: 'sorozat', make: r => {
    const a1 = r.int(1, 10), d = r.nz(1, 5), n = r.pick([10, 12, 15, 20, 25]); const an = a1 + (n - 1) * d; const S = n * (a1 + an) / 2;
    return mk({ d: 2, q: `Egy számtani sorozat első tagja ${a1}, különbsége ${d}. Mennyi az első ${n} tag összege?`, a: S,
      ask: 'Az első n tag összegét kell kiszámolni (összegképlet).',
      h: ['Összegképlet: $S_n = \\frac{a_1 + a_n}{2}\\cdot n$', `Először számold ki $a_{${n}}$-et: $a_{${n}} = ${a1} + ${n - 1}\\cdot${d} = ${an}$.`],
      steps: [`$a_{${n}} = ${a1} + ${n - 1}\\cdot ${d} = ${an}$`, `$S_{${n}} = \\frac{a_1 + a_{${n}}}{2}\\cdot ${n} = \\frac{${a1} + ${an}}{2}\\cdot ${n}$`, `$= ${tn((a1 + an) / 2)}\\cdot ${n} = ${S}$`],
      exp: `Az összeg = (első tag + utolsó tag) átlaga · tagok száma = ${S}.`,
      simple: 'Gauss ötlete: párosítsd az első és utolsó tagot, a másodikat és az utolsó előttit… minden pár összege ugyanannyi! Ezért elég az első és utolsó átlagát megszorozni a tagok számával.' }); } },
  'mertani-n': { tid: 'sorozat', make: r => {
    const a1 = r.pick([1, 2, 3, 4, 5]), q = r.pick([2, 3, -2]), n = r.int(4, 8); const an = a1 * q ** (n - 1);
    return mk({ d: 2, q: `Egy mértani sorozat első tagja ${a1}, hányadosa ${q}. Mennyi a ${n}. tagja?`, a: an,
      ask: 'Mértani sorozat: minden tag az előző q-szorosa. Az n-edik tagot keressük.',
      h: ['Képlet: $a_n = a_1 \\cdot q^{n-1}$', `$q^{${n - 1}} = ${q ** (n - 1)}$`],
      steps: [`$a_{${n}} = ${a1}\\cdot ${q < 0 ? '(' + q + ')' : q}^{${n - 1}}$`, `$${q < 0 ? '(' + q + ')' : q}^{${n - 1}} = ${q ** (n - 1)}$`, `$a_{${n}} = ${a1}\\cdot ${q ** (n - 1)} = ${an}$`],
      exp: `Az első tagot ${n - 1}-szer szorozzuk ${q}-vel: ${an}.`,
      simple: 'Mint a pletyka: ha mindenki 2 embernek mondja tovább, minden körben duplázódik. n−1 kör kell az első tagtól az n-edikig.',
      mis: 'Ne keverd a számtani sorozattal! Itt szorzunk (q), nem adunk hozzá (d).' }); } },

  // ---------- Pénzügy ----------
  'kamatos-kamat': { tid: 'penzugy', make: r => {
    const P = r.pick([100000, 200000, 250000, 500000, 1000000]), p = r.pick([2, 3, 4, 5, 6]), n = r.int(2, 8); const V = P * (1 + p / 100) ** n;
    return mk({ d: 2, q: `${P.toLocaleString('hu-HU')} Ft-ot évi ${p}%-os kamatos kamatra helyezünk el. Mennyi pénzünk lesz ${n} év múlva? (Egész forintra kerekíts!)`, a: Math.round(V), tol: 1.01, unit: 'Ft',
      ask: 'Kamatos kamat: minden évben az előző évi összeg nő meg p%-kal (a kamat is kamatozik).',
      h: ['Képlet: $t_n = t_0 \\cdot q^n$, ahol $q = 1 + \\frac{p}{100}$', `$q = ${tn(1 + p / 100)}$, $n = ${n}$`],
      steps: [`Növekedési tényező: $q = 1 + \\frac{${p}}{100} = ${tn(1 + p / 100)}$.`, `$t_{${n}} = ${P} \\cdot ${tn(1 + p / 100)}^{${n}}$`, `$${tn(1 + p / 100)}^{${n}} \\approx ${tn((1 + p / 100) ** n, 6)}$`, `$t_{${n}} \\approx ${tn(Math.round(V))}$ Ft.`],
      exp: `Évente ${tn(1 + p / 100)}-szorosára nő a pénz, ${n} év alatt $${tn(1 + p / 100)}^{${n}}$-szorosára: kb. ${tn(Math.round(V))} Ft.`,
      simple: `Minden évben a pénzed ${p}%-kal több lesz, és a következő évben már ezt a nagyobb összeget növeli a kamat. Ezért nem ${p}·${n} = ${p * n}%-kal nő, hanem kicsit többel.`,
      mis: `Hiba: egyszerű kamattal számolni ($${P}\\cdot ${tn(1 + p * n / 100)}$). A kamatos kamatnál hatványozni kell.`, tip: 'Számológépen: P × 1,0p ^ n. Az érettségin írd le a képletet és a behelyettesítést is!' }); } },
  'gyujtojaradek': { tid: 'penzugy', make: r => {
    const a = r.pick([50000, 100000, 120000, 200000]), p = r.pick([3, 4, 5, 6]), n = r.int(3, 6); const q = 1 + p / 100; const S = a * q * (q ** n - 1) / (q - 1);
    return mk({ d: 3, q: `Minden év **elején** ${a.toLocaleString('hu-HU')} Ft-ot teszünk egy számlára, amely évi ${p}%-os kamatos kamatot fizet (év végén). Mennyi pénz lesz a számlán az ${n}. év végén? (Egész forintra kerekíts!)`, a: Math.round(S), tol: 2, unit: 'Ft',
      ask: 'Gyűjtőjáradék: rendszeres, egyforma befizetések, amelyek mind kamatoznak – az összeg egy mértani sorozat összege.',
      h: ['Az első befizetés n évig kamatozik, a második n−1 évig, …, az utolsó 1 évig.', `Az összeg: $${a}\\cdot q + ${a}\\cdot q^2 + \\dots + ${a}\\cdot q^{${n}}$, ahol $q = ${tn(q)}$. Ez mértani sorozat összege!`],
      steps: [`$q = ${tn(q)}$. Az utolsó befizetés 1 évig, az első ${n} évig kamatozik.`, `Összeg: $S = ${a}q + ${a}q^2 + \\dots + ${a}q^{${n}}$ – mértani sorozat, első tag $${a}q$, hányados $q$, ${n} tag.`, `Mértani sorozat összegképlete: $S_n = a_1 \\cdot \\frac{q^n - 1}{q - 1}$.`, `$S = ${a}\\cdot ${tn(q)} \\cdot \\frac{${tn(q)}^{${n}} - 1}{${tn(q)} - 1} \\approx ${tn(Math.round(S))}$ Ft.`],
      exp: `A befizetések felnövekedett értékei mértani sorozatot alkotnak; összegük kb. ${tn(Math.round(S))} Ft.`,
      simple: `${n} külön „kis kamatos kamat” feladatot oldunk meg egyszerre: minden befizetést annyiszor szorzunk ${tn(q)}-vel, ahány évig a számlán volt, majd összeadjuk. A mértani sorozat összegképlete ezt gyorsítja meg.`,
      mis: 'Figyelj, hogy a befizetés az év elején vagy végén történik! Év eleji befizetésnél az utolsó befizetés is kamatozik egy évig.' }); } },

  // ---------- Geometria ----------
  'pitagorasz': { tid: 'geo-alap', make: r => {
    const [a0, b0, c0] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29]]); const k = r.pick([1, 1, 2, 3]);
    const a = a0 * k, b = b0 * k, c = c0 * k; const askLeg = r() < 0.4;
    return mk({ d: askLeg ? 2 : 1, q: askLeg ? `Egy derékszögű háromszög átfogója ${c} cm, egyik befogója ${a} cm. Milyen hosszú a másik befogó?` : `Egy derékszögű háromszög befogói ${a} cm és ${b} cm. Milyen hosszú az átfogó?`, a: askLeg ? b : c, unit: 'cm',
      ask: 'Derékszögű háromszögben a Pitagorasz-tételt használjuk: a befogók négyzetösszege egyenlő az átfogó négyzetével.',
      h: ['Pitagorasz-tétel: $a^2 + b^2 = c^2$ (c az átfogó – a derékszöggel szemközti, leghosszabb oldal).', askLeg ? `$b^2 = c^2 - a^2 = ${c * c} - ${a * a}$` : `$c^2 = ${a * a} + ${b * b}$`],
      steps: askLeg ? [`$a^2 + b^2 = c^2$ → $b^2 = c^2 - a^2$`, `$b^2 = ${c}^2 - ${a}^2 = ${c * c} - ${a * a} = ${b * b}$`, `$b = \\sqrt{${b * b}} = ${b}$ cm`, `Ellenőrzés: a befogó rövidebb az átfogónál (${b} < ${c}) ✓`] : [`$c^2 = a^2 + b^2 = ${a}^2 + ${b}^2$`, `$= ${a * a} + ${b * b} = ${c * c}$`, `$c = \\sqrt{${c * c}} = ${c}$ cm`, 'Ellenőrzés: az átfogó a leghosszabb oldal ✓'],
      exp: askLeg ? `$b = \\sqrt{${c}^2 - ${a}^2} = ${b}$ cm.` : `$c = \\sqrt{${a}^2 + ${b}^2} = ${c}$ cm.`,
      simple: 'Ha a két rövidebb oldalra négyzeteket rajzolsz, azok területének összege pont akkora, mint a leghosszabb oldalra rajzolt négyzet területe.',
      ex: '@@tri {"a":"a (befogó)","b":"b (befogó)","c":"c (átfogó)","alpha":"","cap":"A derékszöggel szemközti oldal az átfogó"}',
      mis: askLeg ? 'Befogó keresésekor KIVONUNK: $b^2 = c^2 - a^2$. Gyakori hiba összeadni.' : 'Ne felejts el gyököt vonni a végén! $c^2$ még nem a válasz.' }); } },
  'kor': { tid: 'geo-alap', make: r => {
    const rr = r.int(2, 15); const area = r() < 0.5; const v = area ? Math.PI * rr * rr : 2 * Math.PI * rr;
    return mk({ q: `Egy kör sugara ${rr} cm. Mekkora a ${area ? 'területe' : 'kerülete'}? (Két tizedesjegyre kerekíts!)`, a: r2(v), tol: 0.02, unit: area ? 'cm²' : 'cm',
      ask: `A kör ${area ? 'területét' : 'kerületét'} kell kiszámolni a sugárból.`,
      h: [area ? 'Terület: $T = r^2 \\pi$' : 'Kerület: $K = 2r\\pi$', `$r = ${rr}$ cm. A π értékét a számológépből vedd!`],
      steps: area ? [`$T = r^2\\pi = ${rr}^2 \\cdot \\pi = ${rr * rr}\\pi$`, `$\\approx ${tn(r2(v))}$ cm²`] : [`$K = 2r\\pi = 2 \\cdot ${rr} \\cdot \\pi = ${2 * rr}\\pi$`, `$\\approx ${tn(r2(v))}$ cm`],
      exp: `${area ? `$T = ${rr * rr}\\pi \\approx ${tn(r2(v))}$ cm²` : `$K = ${2 * rr}\\pi \\approx ${tn(r2(v))}$ cm`}.`,
      simple: area ? 'A terület azt mutatja, mennyi festék kellene a kör belsejének befestéséhez; ezért négyzetcentiméter a mértékegysége.' : 'A kerület az, amilyen hosszú kerítés kellene a kör köré.',
      ex: '@@circle {"r":"r","cap":"A kör sugara (r) a középpontot a kör egy pontjával köti össze"}',
      mis: 'Ne keverd: kerület $2r\\pi$, terület $r^2\\pi$. Ha átmérőt adnak meg, előbb oszd el 2-vel!' }); } },
  'sokszog-szog': { tid: 'geo-alap', make: r => {
    const n = r.int(5, 12); const S = (n - 2) * 180; const one = r() < 0.5;
    return mk({ q: one ? `Mekkora egy szabályos ${n}-szög egy belső szöge (fokban)?` : `Mekkora egy ${n}-szög belső szögeinek összege (fokban)?`, a: one ? S / n : S, unit: '°', tol: 0.02,
      ask: 'A sokszög belső szögeinek összegét a csúcsok számából lehet kiszámolni.',
      h: ['Belső szögek összege: $(n-2)\\cdot 180°$', one ? 'A szabályos sokszög minden szöge egyenlő, ezért oszd el az összeget n-nel.' : `$n = ${n}$`],
      steps: [`Egy csúcsból húzott átlókkal a ${n}-szög ${n - 2} háromszögre bontható.`, `Szögösszeg: $(${n} - 2) \\cdot 180° = ${S}°$.`, ...(one ? [`Egy szög: $${S}° : ${n} = ${tn(S / n)}°$.`] : [])],
      exp: one ? `$(n-2)\\cdot180° / n = ${tn(S / n)}°$.` : `$(${n}-2)\\cdot 180° = ${S}°$.`,
      simple: 'Minden háromszög szögösszege 180°. Ha a sokszöget háromszögekre vágod (n−2 darab lesz), a szögösszeg ennyiszer 180°.' }); } },

  'trigo-oldal': { tid: 'trigo', make: r => {
    const c = r.int(5, 20), al = r.pick([20, 25, 30, 35, 40, 50, 55, 60, 65]); const sinCase = r() < 0.5; const v = sinCase ? c * Math.sin(al * Math.PI / 180) : c * Math.cos(al * Math.PI / 180);
    return mk({ d: 2, q: `Egy derékszögű háromszög átfogója ${c} cm, egyik hegyesszöge ${al}°. Milyen hosszú a szöggel ${sinCase ? 'szemközti' : 'szomszédos'} befogó? (Két tizedesjegyre kerekíts!)`, a: r2(v), tol: 0.02, unit: 'cm',
      ask: 'Derékszögű háromszögben a szögfüggvények kapcsolják össze a szögeket és az oldalakat.',
      h: [sinCase ? '$\\sin\\alpha = \\frac{\\text{szemközti befogó}}{\\text{átfogó}}$' : '$\\cos\\alpha = \\frac{\\text{szomszédos befogó}}{\\text{átfogó}}$', `Fejezd ki a befogót: befogó = átfogó · ${sinCase ? 'sin' : 'cos'} α`],
      steps: [`${sinCase ? '$\\sin' : '$\\cos'} ${al}° = \\frac{x}{${c}}$`, `$x = ${c} \\cdot ${sinCase ? '\\sin' : '\\cos'} ${al}°$`, `$x \\approx ${c} \\cdot ${tn(sinCase ? Math.sin(al * Math.PI / 180) : Math.cos(al * Math.PI / 180), 4)} \\approx ${tn(r2(v))}$ cm`, 'A számológép legyen **DEG** (fok) módban!'],
      exp: `$x = ${c}\\cdot ${sinCase ? '\\sin' : '\\cos'} ${al}° \\approx ${tn(r2(v))}$ cm.`,
      simple: 'A szinusz és a koszinusz egy-egy arányszám: megmondja, az átfogó hányad része a befogó egy adott szögnél.',
      ex: `@@tri {"a":"${sinCase ? 'szemközti' : 'a'}","b":"${sinCase ? 'b' : 'szomszédos'}","c":"${c} cm","alpha":"${al}°","cap":"Az α szöggel szemközti és szomszédos befogó"}`,
      mis: 'A számológép RAD módban rossz eredményt ad! Ellenőrizd, hogy DEG mód van-e beállítva (sin 30° = 0,5).', tip: 'SZEMközti → SZinusz (mindkettő SZ-szel kezdődik!), szomszédos (KÖzeli) → KOszinusz.' }); } },
  'koszinusztetel': { tid: 'trigo', make: r => {
    const a = r.int(4, 12), b = r.int(4, 12), g = r.pick([40, 50, 60, 70, 80, 100, 110, 120]); const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(g * Math.PI / 180));
    return mk({ d: 3, q: `Egy háromszög két oldala ${a} cm és ${b} cm, az általuk közrezárt szög ${g}°. Milyen hosszú a harmadik oldal? (Két tizedesjegyre kerekíts!)`, a: r2(c), tol: 0.02, unit: 'cm',
      ask: 'Két oldal és a közbezárt szög ismert – ilyenkor a koszinusztétellel számolható a harmadik oldal.',
      h: ['Koszinusztétel: $c^2 = a^2 + b^2 - 2ab\\cos\\gamma$', `$c^2 = ${a * a} + ${b * b} - 2\\cdot${a}\\cdot${b}\\cdot\\cos ${g}°$`],
      steps: [`$c^2 = ${a}^2 + ${b}^2 - 2\\cdot ${a}\\cdot ${b} \\cdot \\cos ${g}°$`, `$\\cos ${g}° \\approx ${tn(Math.cos(g * Math.PI / 180), 4)}$`, `$c^2 \\approx ${tn(r2(c * c))}$`, `$c \\approx ${tn(r2(c))}$ cm`],
      exp: `A koszinusztétellel $c \\approx ${tn(r2(c))}$ cm.`,
      simple: `A koszinusztétel a Pitagorasz-tétel „általánosítása”: derékszögnél (cos 90° = 0) a levonandó tag eltűnik, és visszakapjuk a Pitagorasz-tételt.${g > 90 ? ' Tompaszögnél a koszinusz negatív, ezért a harmadik oldal hosszabb lesz.' : ''}` }); } },

  'tavolsag': { tid: 'koord', make: r => {
    const [dx, dy, dd] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [12, 5, 13]]); const x1 = r.int(-5, 4), y1 = r.int(-5, 4); const sx = r.pick([1, -1]), sy = r.pick([1, -1]);
    const x2 = x1 + sx * dx, y2 = y1 + sy * dy; const mid = r() < 0.35;
    if (mid) return mk({ q: `Mi az $A(${x1}; ${y1})$ és $B(${x2}; ${y2})$ pontok által meghatározott szakasz felezőpontjának **első** (x) koordinátája?`, a: (x1 + x2) / 2,
      ask: 'A felezőpont koordinátái a végpontok koordinátáinak átlagai.', h: ['$F\\left(\\frac{x_1+x_2}{2}; \\frac{y_1+y_2}{2}\\right)$', `$\\frac{${x1} + ${x2}}{2}$`],
      steps: [`$x_F = \\frac{${x1} + ${x2 < 0 ? '(' + x2 + ')' : x2}}{2} = \\frac{${x1 + x2}}{2} = ${tn((x1 + x2) / 2)}$`, `(A második koordináta: $\\frac{${y1} + ${y2 < 0 ? '(' + y2 + ')' : y2}}{2} = ${tn((y1 + y2) / 2)}$.)`],
      exp: `A felezőpont: $F(${tn((x1 + x2) / 2)}; ${tn((y1 + y2) / 2)})$.`, simple: 'A felezőpont pont középen van: mindkét koordinátája a két végpont koordinátáinak átlaga.' });
    return mk({ d: 2, q: `Milyen messze van egymástól az $A(${x1}; ${y1})$ és a $B(${x2}; ${y2})$ pont?`, a: dd,
      ask: 'Két pont távolsága a koordinátasíkon – Pitagorasz-tétellel számolható.',
      h: ['$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$', `$x_2 - x_1 = ${x2 - x1}$, $y_2 - y_1 = ${y2 - y1}$`],
      steps: [`Különbségek: $\\Delta x = ${x2} - ${x1 < 0 ? '(' + x1 + ')' : x1} = ${x2 - x1}$, $\\Delta y = ${y2} - ${y1 < 0 ? '(' + y1 + ')' : y1} = ${y2 - y1}$.`, `$d = \\sqrt{(${x2 - x1})^2 + (${y2 - y1})^2} = \\sqrt{${dx * dx} + ${dy * dy}} = \\sqrt{${dd * dd}} = ${dd}$`],
      exp: `A két pont távolsága ${dd} egység.`, simple: 'Rajzolj egy derékszögű háromszöget, amelynek átfogója az AB szakasz: a befogók a vízszintes és függőleges eltérés. Pitagorasz-tétel!',
      ex: `@@plot {"fns":[],"x":[${Math.min(x1, x2) - 1},${Math.max(x1, x2) + 1}],"y":[${Math.min(y1, y2) - 1},${Math.max(y1, y2) + 1}],"pts":[[${x1},${y1},"A"],[${x2},${y2},"B"]],"cap":"A két pont a koordinátarendszerben"}` }); } },

  'terfogat': { tid: 'ter', make: r => {
    const t = r.pick(['kocka', 'teglatest', 'henger', 'gomb', 'kup']);
    if (t === 'kocka') { const a = r.int(2, 12); return mk({ q: `Mekkora a ${a} cm élű kocka térfogata?`, a: a ** 3, unit: 'cm³', ask: 'A kocka térfogata: él · él · él.', h: ['$V = a^3$', `$${a}^3 = ${a}\\cdot${a}\\cdot${a}$`], steps: [`$V = a^3 = ${a}^3 = ${a ** 3}$ cm³`], exp: `$V = ${a}^3 = ${a ** 3}$ cm³.`, simple: 'Hány darab 1 cm-es kis kocka fér bele? Egy sorban ' + a + ', egy rétegben ' + a * a + ', és ' + a + ' réteg van.' }); }
    if (t === 'teglatest') { const a = r.int(2, 10), b = r.int(2, 10), c = r.int(2, 10); return mk({ q: `Mekkora az ${a} cm, ${b} cm és ${c} cm élű téglatest térfogata?`, a: a * b * c, unit: 'cm³', ask: 'A téglatest térfogata a három élhossz szorzata.', h: ['$V = abc$', `$${a}\\cdot${b}\\cdot${c}$`], steps: [`$V = abc = ${a}\\cdot${b}\\cdot${c} = ${a * b * c}$ cm³`], exp: `$V = ${a * b * c}$ cm³.`, simple: 'Alapterület (a·b) szorozva a magassággal (c).' }); }
    if (t === 'henger') { const rr = r.int(2, 8), m = r.int(3, 15); const V = Math.PI * rr * rr * m; return mk({ d: 2, q: `Egy henger alapkörének sugara ${rr} cm, magassága ${m} cm. Mekkora a térfogata? (Két tizedesre kerekíts!)`, a: r2(V), tol: 0.05, unit: 'cm³', ask: 'A henger térfogata: alapterület · magasság.', h: ['$V = r^2\\pi \\cdot m$', `Alapterület: $${rr}^2\\pi = ${rr * rr}\\pi$`], steps: [`Alapterület: $T = r^2\\pi = ${rr * rr}\\pi$ cm²`, `$V = T\\cdot m = ${rr * rr}\\pi \\cdot ${m} = ${rr * rr * m}\\pi \\approx ${tn(r2(V))}$ cm³`], exp: `$V = ${rr * rr * m}\\pi \\approx ${tn(r2(V))}$ cm³.`, simple: 'A henger olyan, mint egymásra rakott sok vékony korong: egy korong területe szorozva a halom magasságával.' }); }
    if (t === 'kup') { const rr = r.int(2, 8), m = r.int(3, 15); const V = Math.PI * rr * rr * m / 3; return mk({ d: 2, q: `Egy kúp alapkörének sugara ${rr} cm, magassága ${m} cm. Mekkora a térfogata? (Két tizedesre kerekíts!)`, a: r2(V), tol: 0.05, unit: 'cm³', ask: 'A kúp térfogata az ugyanakkora alapú és magasságú henger harmada.', h: ['$V = \\frac{r^2\\pi \\cdot m}{3}$', `$\\frac{${rr * rr}\\pi\\cdot ${m}}{3}$`], steps: [`$V = \\frac{r^2\\pi m}{3} = \\frac{${rr * rr}\\pi \\cdot ${m}}{3} = ${tn(rr * rr * m / 3)}\\pi \\approx ${tn(r2(V))}$ cm³`], exp: `$V \\approx ${tn(r2(V))}$ cm³.`, simple: 'Egy tölcsér (kúp) pontosan háromszor tölthető meg egy ugyanakkora alapú és magasságú pohárból (henger).', mis: 'Ne felejtsd el a 3-mal való osztást!' }); }
    const rr = r.int(2, 9); const V = 4 / 3 * Math.PI * rr ** 3; return mk({ d: 2, q: `Mekkora a ${rr} cm sugarú gömb térfogata? (Két tizedesre kerekíts!)`, a: r2(V), tol: 0.05, unit: 'cm³', ask: 'A gömb térfogatképletét kell alkalmazni.', h: ['$V = \\frac{4r^3\\pi}{3}$ (a függvénytáblában megtalálod!)', `$${rr}^3 = ${rr ** 3}$`], steps: [`$V = \\frac{4 r^3 \\pi}{3} = \\frac{4\\cdot ${rr ** 3}\\pi}{3} \\approx ${tn(r2(V))}$ cm³`], exp: `$V \\approx ${tn(r2(V))}$ cm³.`, simple: 'Nem kell fejből tudni: a képlet benne van a függvénytáblázatban. A lényeg a helyes behelyettesítés.' }); } },

  // ---------- Statisztika ----------
  'statisztika': { tid: 'stat', make: r => {
    const n = r.pick([5, 6, 7, 8]); const data = Array.from({ length: n }, () => r.int(1, 10)); const kind = r.pick(['atlag', 'median', 'terjedelem', 'modusz']);
    const sorted = data.slice().sort((a, b) => a - b); const mean = data.reduce((a, b) => a + b, 0) / n;
    const med = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    const cnt = {}; data.forEach(x => cnt[x] = (cnt[x] || 0) + 1); const maxc = Math.max(...Object.values(cnt)); const modes = Object.keys(cnt).filter(k => cnt[k] === maxc).map(Number);
    if (kind === 'modusz' && modes.length !== 1) return GENERATORS.statisztika.make(r);
    const L = data.join('; ');
    const base = { ask: 'Statisztikai mutatót kell kiszámolni egy adathalmazból.', ex: `@@bars {"labels":${JSON.stringify(data.map((_, i) => (i + 1) + '.'))},"values":${JSON.stringify(data)},"cap":"Az adatok oszlopdiagramon"}` };
    if (kind === 'atlag') return mk({ ...base, q: `Egy dolgozat pontszámai: ${L}. Mennyi a pontszámok átlaga? (Két tizedesre kerekíts, ha kell!)`, a: r2(mean), tol: 0.006, h: ['Átlag = az adatok összege osztva az adatok számával.', `Összeg: ${data.reduce((a, b) => a + b, 0)}, darabszám: ${n}`], steps: [`Összeg: $${data.join(' + ')} = ${data.reduce((a, b) => a + b, 0)}$`, `Darabszám: ${n}`, `Átlag: $${data.reduce((a, b) => a + b, 0)} : ${n} \\approx ${tn(r2(mean))}$`], exp: `Az átlag ${tn(r2(mean))}.`, simple: 'Az átlag az az érték, amit mindenki kapna, ha az összes pontot egyenlően elosztanánk.' });
    if (kind === 'median') return mk({ ...base, d: 2, q: `Adatok: ${L}. Mennyi a mediánjuk?`, a: med, h: ['Először rendezd az adatokat növekvő sorrendbe!', n % 2 ? 'Páratlan sok adat van: a középső a medián.' : 'Páros sok adat van: a két középső átlaga a medián.'], steps: [`Rendezve: ${sorted.join('; ')}`, n % 2 ? `${n} adat, a középső a ${(n + 1) / 2}. → ${med}` : `${n} adat, a két középső: ${sorted[n / 2 - 1]} és ${sorted[n / 2]}, átlaguk: ${tn(med)}`], exp: `A medián ${tn(med)}.`, simple: 'A medián a „középső” érték: ugyanannyi adat kisebb nála, mint amennyi nagyobb.', mis: 'Rendezés nélkül a középső elem nem a medián! Mindig rendezd először az adatokat.' });
    if (kind === 'terjedelem') return mk({ ...base, q: `Adatok: ${L}. Mennyi az adatok terjedelme?`, a: sorted[n - 1] - sorted[0], h: ['Terjedelem = legnagyobb adat − legkisebb adat.', `Legnagyobb: ${sorted[n - 1]}, legkisebb: ${sorted[0]}`], steps: [`Max: ${sorted[n - 1]}, min: ${sorted[0]}`, `Terjedelem: $${sorted[n - 1]} - ${sorted[0]} = ${sorted[n - 1] - sorted[0]}$`], exp: `A terjedelem ${sorted[n - 1] - sorted[0]}.`, simple: 'A terjedelem megmutatja, milyen „szélesen” szóródnak az adatok: mekkora a különbség a legnagyobb és a legkisebb között.' });
    return mk({ ...base, q: `Adatok: ${L}. Melyik az adatok módusza?`, a: modes[0], h: ['A módusz a leggyakrabban előforduló adat.', 'Számold meg, melyik érték hányszor szerepel!'], steps: [`Gyakoriságok: ${Object.entries(cnt).map(([k, v]) => `${k}: ${v}×`).join(', ')}`, `A leggyakoribb: ${modes[0]} (${maxc}×)`], exp: `A módusz ${modes[0]}, mert ez fordul elő a legtöbbször.`, simple: 'Módusz = „divatos” érték: amelyikből a legtöbb van.' });
  } },

  // ---------- Valószínűség ----------
  'kocka-valsz': { tid: 'valsz', make: r => {
    const two = r() < 0.6;
    if (two) { const s = r.int(3, 11); let fav = 0; const pairs = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) { fav++; pairs.push(`(${i};${j})`); }
      return mk({ d: 2, q: `Két szabályos dobókockával dobunk. Mekkora a valószínűsége, hogy a dobott számok összege ${s}? (Törtként vagy tizedestörtként, 4 tizedesre)`, a: fav / 36, tol: 0.0006, ans: `$${F(fav, 36)}$ ≈ ${tn(r2(fav / 36 * 100) / 100, 4)}`,
        ask: 'Klasszikus valószínűség: kedvező esetek száma / összes eset száma.',
        h: ['Összes eset: 6 · 6 = 36 (a két kockát megkülönböztetjük).', `Sorold fel a ${s} összegű párokat!`],
        steps: ['Összes eset: $6 \\cdot 6 = 36$.', `Kedvező esetek: ${pairs.join(', ')} – összesen ${fav}.`, `$P = \\frac{${fav}}{36} = ${F(fav, 36)} \\approx ${tn(fav / 36, 4)}$`],
        exp: `${fav} kedvező eset van a 36-ból: $P = ${F(fav, 36)}$.`,
        simple: 'Gondolj egy piros és egy kék kockára: a (2;5) és az (5;2) két különböző eset! Ezért 36 eset van, nem 21.',
        mis: 'Gyakori hiba, hogy a (2;5) és (5;2) dobást egynek számolják. A két kocka különböző!' }); }
    const k = r.pick(['páros', 'prím', '4-nél nagyobb', 'hárommal osztható']); const fav = { 'páros': 3, 'prím': 3, '4-nél nagyobb': 2, 'hárommal osztható': 2 }[k];
    return mk({ q: `Egy szabályos dobókockával egyszer dobunk. Mekkora a valószínűsége, hogy ${k} számot dobunk? (Tizedestörtként, 4 tizedesre)`, a: fav / 6, tol: 0.0006, ans: `$${F(fav, 6)}$ ≈ ${tn(fav / 6, 4)}`,
      ask: 'Klasszikus valószínűség: kedvező esetek / összes eset.', h: ['Összes eset: 6 (1, 2, 3, 4, 5, 6).', `Melyik számok ${k}ak?`],
      steps: ['Összes eset: 6.', `Kedvező: ${{ 'páros': '2, 4, 6', 'prím': '2, 3, 5', '4-nél nagyobb': '5, 6', 'hárommal osztható': '3, 6' }[k]} → ${fav} eset.`, `$P = \\frac{${fav}}{6} = ${F(fav, 6)}$`],
      exp: `$P = ${F(fav, 6)}$.`, simple: 'Hányféle jó dobás van, és hányféle dobás van összesen? A kettő hányadosa a valószínűség.', mis: k === 'prím' ? 'Az 1 nem prímszám!' : '' }); } },
  'urna': { tid: 'valsz', make: r => {
    const p = r.int(2, 8), k = r.int(2, 8), z = r.int(1, 6); const n = p + k + z;
    return mk({ q: `Egy dobozban ${p} piros, ${k} kék és ${z} zöld golyó van. Véletlenszerűen kihúzunk egyet. Mekkora a valószínűsége, hogy **nem kék** golyót húzunk? (4 tizedesre)`, a: (p + z) / n, tol: 0.0006, ans: `$${F(p + z, n)}$ ≈ ${tn((p + z) / n, 4)}`,
      ask: 'Klasszikus valószínűség; a „nem kék” esemény a „kék” komplementere.', h: [`Összesen ${n} golyó van.`, `Nem kék: piros vagy zöld → ${p + z} golyó.`],
      steps: [`Összes eset: $${p} + ${k} + ${z} = ${n}$.`, `Kedvező (nem kék): $${p} + ${z} = ${p + z}$.`, `$P = \\frac{${p + z}}{${n}} \\approx ${tn((p + z) / n, 4)}$`, `Másképp: $1 - P(\\text{kék}) = 1 - \\frac{${k}}{${n}} = \\frac{${p + z}}{${n}}$ ✓`],
      exp: `$P(\\text{nem kék}) = \\frac{${p + z}}{${n}}$.`, simple: 'Ha tudod, mekkora eséllyel húzol kéket, a „nem kék” esélye 1 mínusz ez.', tip: 'A komplementer esemény (az ellentett) valószínűsége: $P(\\bar A) = 1 - P(A)$. A „legalább egy” típusú feladatoknál ez nagyon hasznos!' }); } },

  // ---------- Kombinatorika ----------
  'kombinatorika': { tid: 'kombi', make: r => {
    const t = r.pick(['perm', 'var', 'komb', 'kezfogas']);
    if (t === 'perm') { const n = r.int(4, 7); return mk({ q: `Hányféle sorrendben állhat fel ${n} tanuló egy sorba?`, a: fact(n), ask: 'Ismétlés nélküli permutáció: n különböző elem összes sorrendje.', h: ['Az első helyre n-féle tanuló állhat, a másodikra már csak n−1…', `$${n}! = ${Array.from({ length: n }, (_, i) => n - i).join('\\cdot')}$`], steps: [`Első hely: ${n} lehetőség, második: ${n - 1}, …, utolsó: 1.`, `$${n}! = ${Array.from({ length: n }, (_, i) => n - i).join('\\cdot')} = ${fact(n)}$`], exp: `$${n}! = ${fact(n)}$ sorrend.`, simple: 'Képzeld el, hogy egyesével állnak be: az elsőnek a legtöbb a választása, utána mindig eggyel kevesebb. Ezeket a lehetőségeket összeszorozzuk.' }); }
    if (t === 'var') { const n = r.int(6, 12), k = r.pick([2, 3]); const v = Array.from({ length: k }, (_, i) => n - i).reduce((a, b) => a * b, 1); return mk({ d: 2, q: `Egy ${n} fős versenyen hányféleképpen alakulhat ki az első ${k} helyezés (holtverseny nincs)?`, a: v, ask: 'A sorrend számít (arany, ezüst, bronz különböző), és egy ember csak egy helyezést kaphat.', h: ['Az első helyre ' + n + ' ember kerülhet, a másodikra ' + (n - 1) + '…', `$${Array.from({ length: k }, (_, i) => n - i).join('\\cdot')}$`], steps: [`1. hely: ${n} lehetőség, 2. hely: ${n - 1}${k === 3 ? `, 3. hely: ${n - 2}` : ''}.`, `Összesen: $${Array.from({ length: k }, (_, i) => n - i).join('\\cdot')} = ${v}$`], exp: `${v} különböző eredménylista lehetséges.`, simple: 'Mivel számít a sorrend, nem osztunk semmivel – csak összeszorozzuk a lehetőségeket.' }); }
    if (t === 'komb') { const n = r.int(5, 12), k = r.pick([2, 3]); return mk({ d: 2, q: `Egy ${n} fős osztályból ${k} tanulót kell kiválasztani egy versenyre. Hányféleképpen tehetjük ezt meg?`, a: C(n, k), ask: 'Kiválasztás, ahol a sorrend NEM számít: kombináció, $\\binom{n}{k}$.', h: ['A sorrend nem számít, ezért binomiális együtthatót használunk.', `$\\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join('\\cdot')}}{${k}!}$`], steps: [`Ha számítana a sorrend: $${Array.from({ length: k }, (_, i) => n - i).join('\\cdot')} = ${Array.from({ length: k }, (_, i) => n - i).reduce((a, b) => a * b, 1)}$.`, `De ugyanaz a ${k} ember ${fact(k)}-féle sorrendben is kiválasztható, ezért osztunk ${k}! = ${fact(k)}-vel.`, `$\\binom{${n}}{${k}} = ${C(n, k)}$`], exp: `$\\binom{${n}}{${k}} = ${C(n, k)}$.`, simple: 'Ha Annát és Bencét választod, az ugyanaz, mint Bencét és Annát. Ezért a sorrendes eseteket el kell osztani az ismétlődésekkel.', mis: 'Kérdezd meg mindig: számít a sorrend? Ha igen: nem osztunk. Ha nem: binomiális együttható.' }); }
    const n = r.int(5, 15); return mk({ d: 2, q: `Egy társaságban ${n} ember van, mindenki mindenkivel egyszer kezet fog. Hány kézfogás történik?`, a: n * (n - 1) / 2, ask: 'Minden kézfogás egy pár ember – kétfős kiválasztás, a sorrend nem számít.', h: ['Mindenki ' + (n - 1) + ' emberrel fog kezet.', 'De így minden kézfogást kétszer számolnánk!'], steps: [`Mindenki ${n - 1} kézfogásban vesz részt: $${n}\\cdot${n - 1} = ${n * (n - 1)}$.`, `Minden kézfogást kétszer számoltunk (A–B és B–A), ezért osztunk 2-vel: $${n * (n - 1) / 2}$.`, `Ez ugyanaz, mint $\\binom{${n}}{2}$, vagy a ${n} csúcsú teljes gráf éleinek száma.`], exp: `$\\frac{${n}\\cdot${n - 1}}{2} = ${n * (n - 1) / 2}$ kézfogás.`, simple: 'Rajzolj pontokat (emberek) és kösd össze mindet mindegyikkel. Minden vonal egy kézfogás.' }); } },
  'graf-elek': { tid: 'graf', make: r => {
    const n = r.int(4, 8); const degs = Array.from({ length: n }, () => r.int(1, n - 1)); let sum = degs.reduce((a, b) => a + b, 0); if (sum % 2) { degs[0] = degs[0] === n - 1 ? degs[0] - 1 : degs[0] + 1; sum = degs.reduce((a, b) => a + b, 0); }
    return mk({ d: 2, q: `Egy ${n} csúcsú egyszerű gráf csúcsainak fokszámai: ${degs.join(', ')}. Hány éle van a gráfnak?`, a: sum / 2,
      ask: 'A fokszám az adott csúcsból induló élek száma. Kapcsolat: a fokszámok összege = az élek számának kétszerese.',
      h: ['Add össze a fokszámokat!', 'Minden él két csúcsot köt össze, ezért mindkét végén számoljuk.'],
      steps: [`Fokszámösszeg: $${degs.join(' + ')} = ${sum}$.`, 'Minden él két fokszámot ad (mindkét végpontjánál 1-et).', `Élek száma: $${sum} : 2 = ${sum / 2}$.`],
      exp: `A fokszámok összege ${sum}, ez az élszám kétszerese, így ${sum / 2} él van.`,
      simple: 'Minden kézfogásban két kéz vesz részt. Ha megszámolod, hány kéz fogott kezet összesen, és elosztod 2-vel, megkapod a kézfogások számát.',
      tip: 'Ebből következik: a páratlan fokú csúcsok száma mindig páros!' }); } },
  'halmaz-unio': { tid: 'gondolkodas', make: r => {
    const both = r.int(2, 10), onlyA = r.int(3, 15), onlyB = r.int(3, 15), out = r.int(0, 8); const A = onlyA + both, B = onlyB + both, U = onlyA + onlyB + both + out;
    const askOut = r() < 0.5;
    return mk({ d: 2, q: askOut ? `Egy ${U} fős osztályban ${A} tanuló jár angolra, ${B} németre, és ${both} tanuló mindkettőre. Hány tanuló nem tanul egyik nyelvet sem?` : `Egy osztályban ${A} tanuló jár angolra, ${B} németre, és ${both} tanuló mindkettőre. Hány tanuló tanul legalább az egyik nyelvet?`, a: askOut ? out : A + B - both,
      ask: 'Két halmaz uniójának elemszámát kell kiszámolni úgy, hogy a közös részt ne számoljuk kétszer.',
      h: ['$|A \\cup B| = |A| + |B| - |A \\cap B|$', `$|A \\cup B| = ${A} + ${B} - ${both}$`],
      steps: [`Legalább egy nyelvet tanul: $${A} + ${B} - ${both} = ${A + B - both}$ (a mindkettőre járókat egyszer kell számolni).`, ...(askOut ? [`Egyiket sem: $${U} - ${A + B - both} = ${out}$.`] : []), `Venn-diagrammal: csak angol: ${onlyA}, mindkettő: ${both}, csak német: ${onlyB}${askOut ? `, egyik sem: ${out}` : ''}.`],
      exp: askOut ? `${U} − ${A + B - both} = ${out} tanuló nem tanul egyik nyelvet sem.` : `${A} + ${B} − ${both} = ${A + B - both} tanuló.`,
      simple: `Ha összeadod az angolosokat és a németeseket, azt a ${both} tanulót, aki mindkettőre jár, kétszer számoltad. Ezért egyszer le kell vonni őket.`,
      ex: `@@venn {"A":"angol","B":"német","onlyA":"${onlyA}","both":"${both}","onlyB":"${onlyB}","out":"${askOut ? out : ''}","U":"osztály","cap":"Venn-diagram"}`,
      mis: 'A leggyakoribb hiba: elfelejteni levonni a metszetet (a mindkettőt tanulókat).' }); } },
};

function pf(n) { const f = []; let x = n; for (let p = 2; p * p <= x; p++) { let k = 0; while (x % p === 0) { x /= p; k++; } if (k) f.push(k > 1 ? `${p}^{${k}}` : `${p}`); } if (x > 1) f.push(String(x)); return f.join('\\cdot'); }
