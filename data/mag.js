// MAGYAR NYELV ÉS IRODALOM – középszint. Saját készítésű tananyag és gyakorlófeladatok.
// Az idézett versek szerzői 70 évnél régebben hunytak el, ezért műveik közkincsnek számítanak.
import { OFFICIAL } from './official.js';

const MEK = { t: 'Magyar Elektronikus Könyvtár (a teljes művek olvasásához)', url: 'https://mek.oszk.hu/' };
const DIA = { t: 'Digitális Irodalmi Akadémia', url: 'https://pim.hu/hu/dia' };
const T = [];

// ============ SZÖVEGÉRTÉS, KOMMUNIKÁCIÓ ============
T.push({
  id: 'szovegertes', title: 'Szövegértés: így olvass vizsgán', group: 'Szövegértés és kommunikáció', prio: 1, w: 3, est: 40, prereq: [],
  need: 'Olvasási stratégiák: átfutás, kulcsszavak, bekezdések fő gondolata, a kérdés pontos megértése, válasz a szöveg alapján (nem saját vélemény alapján).',
  sum: '- Először a kérdéseket fusd át, aztán olvass!\n- Bekezdésenként egy mondatban foglald össze a lényeget.\n- A válasz a **szövegből** jöjjön, ne a saját tudásodból.\n- Ha idézni kell: pontosan, idézőjelben.\n- „Saját szavaival” = ne másold ki a mondatot.',
  lesson: `## Miért fontos?
A középszintű írásbeli első feladatlapján egy (vagy több) ismeretlen szöveget kapsz, és kérdésekre kell válaszolnod. Ez a rész sok pontot ér, és **jól gyakorolható**.

## Az olvasás 5 lépése
1. **Átfutás:** nézd meg a címet, a bekezdéseket, és fusd át a kérdéseket. Így tudod, mit keress.
2. **Figyelmes olvasás:** húzd alá a kulcsszavakat, karikázd be a számokat, neveket, évszámokat.
3. **Bekezdés-összefoglalás:** írj a margóra minden bekezdés mellé 2–3 szót: miről szól.
4. **Válaszadás:** minden kérdésnél keresd meg a szöveg megfelelő részét, és onnan dolgozz.
5. **Ellenőrzés:** pontosan arra válaszoltál, amit kérdeztek? (Pl. „két példát” kértek – kettőt írtál?)

:::tip A kérdések típusai
- **Visszakeresés:** a válasz szó szerint benne van a szövegben.
- **Következtetés:** a szöveg nem mondja ki, de logikusan következik belőle.
- **Értelmezés:** mi a szerző célja, véleménye, mit jelent egy kifejezés az adott helyen.
- **Szövegtípus, nyelvi kérdés:** milyen műfajú a szöveg, milyen eszközt használ.
:::

## Gyakori csapdák
- A válasz igaz, **de nem a szövegből** következik – ez nem ér pontot.
- Túl hosszú, kimásolt válasz, amikor „saját szavaiddal” kérték.
- „Igaz/hamis” kérdésnél egyetlen szó (pl. „mindig”, „soha”, „csak”) teszi hamissá az állítást.`,
  examples: [`**Kérdés:** „Mi a szerző célja a szövegben?”

**Rossz válasz:** „A méhek nagyon fontosak.” (Ez a téma, nem a cél.)

**Jó válasz:** „A szerző fel akarja hívni a figyelmet arra, hogy a méhek pusztulása az élelmiszer-termelést is veszélyezteti, és cselekvésre buzdít.” (Ige + kinek + mit + miért.)`],
  mistakes: '- Saját vélemény a szövegben foglaltak helyett.\n- Félreolvasott kérdés (pl. „ellenvetés” helyett érvet írnak).\n- A „mindig, soha, csak” típusú szavak figyelmen kívül hagyása igaz–hamis kérdésnél.',
  tip: 'Minden válasznál kérdezd meg magadtól: „Melyik mondat bizonyítja ezt a szövegben?” Ha nem találod, gyanús a válasz.',
  exam: 'Az I. feladatlap szövegértési-nyelvi része 40 pontot ér – ennek nagy része szövegértési kérdés.',
  flash: [['Visszakereső kérdés', 'A válasz szó szerint benne van a szövegben.'], ['Következtető kérdés', 'A szöveg nem mondja ki, de logikusan következik belőle.'], ['A szerző célja', 'Igével fogalmazd meg: tájékoztat, meggyőz, figyelmeztet, szórakoztat…']],
  q: [],
});

const SZOVEG1 = `**Csendes munkások**

(1) Ha a beporzásra gondolunk, legtöbbünknek a háziméh jut eszébe. Pedig a virágok megtermékenyítésében vadon élő rovarok ezrei vesznek részt: poszméhek, magányos méhek, zengőlegyek és lepkék. Egyes kutatások szerint bizonyos növényeknél a vadon élő beporzók munkája legalább olyan fontos, mint a háziméheké.

(2) Az utóbbi évtizedekben azonban sok faj állománya megfogyatkozott. Az okok összetettek: eltűnnek a virágos rétek, a kertekben gyakran csak gondosan nyírt pázsit marad, a növényvédő szerek egy része pedig a hasznos rovarokat is károsítja. A hosszabb aszályos időszakok tovább nehezítik a helyzetüket.

(3) Hogy ez miért érint minket? A termesztett növényeink jelentős része – például sok gyümölcs és zöldség – rovarbeporzástól függ. Ahol kevesebb a beporzó, ott kevesebb és gyengébb minőségű termés érhet be.

(4) A jó hír az, hogy egyénileg is tehetünk valamit. Egy erkélyen tartott virágos láda, egy nyíratlanul hagyott fűsáv vagy néhány üreges szárú növényből készített „rovarhotel” már menedéket és táplálékot nyújthat. A változás tehát nemcsak a nagy döntéseken múlik: a sok apró lépés együtt is számít.

*(Saját készítésű ismeretterjesztő gyakorlószöveg.)*`;

const SZOVEG2 = `**A lassú olvasás dicsérete**

(1) Az okostelefonok korában naponta több száz rövid szöveget olvasunk: üzeneteket, hírek címeit, rövid bejegyzéseket. Ezeket többnyire csak átfutjuk, a szemünk ugrál a sorok között, és ritkán jutunk el a szöveg végéig.

(2) Ez a fajta olvasás bizonyos helyzetekben hasznos: gyorsan tájékozódunk, kiszűrjük a számunkra fontos információt. A gond akkor kezdődik, ha egy hosszabb, összetettebb szöveggel is így bánunk. Egy regény vagy egy tudományos érvelés megértéséhez idő kell: vissza kell lapozni, el kell gondolkodni egy-egy mondaton.

(3) Egyes olvasáskutatók szerint a figyelmes, elmélyült olvasás olyan képesség, amelyet – akár egy izmot – edzésben kell tartani. Aki hetekig csak rövid szövegeket olvas, annak egy idő után egy hosszabb cikk is fárasztóbbnak tűnhet.

(4) Nem kell lemondanunk a telefonról. Elég, ha naponta szánunk egy fél órát arra, hogy értesítések nélkül, egyetlen szövegre figyeljünk. Ez eleinte talán nehéz, de ahogy minden edzésnél, itt is a rendszeresség hozza meg az eredményt.

*(Saját készítésű gyakorlószöveg.)*`;

const readingTasks = [
  { id: 'mag-szoveg-1', type: 'task', tid: 'szovegertes', d: 2, src: 'own', q: 'Olvasd el figyelmesen a szöveget, majd válaszolj a kérdésekre!\n\n' + SZOVEG1,
    exp: 'A szövegértési feladatoknál a válaszokat mindig a szöveg megfelelő bekezdésével kell alátámasztani. A hivatalos vizsgán a nyitott kérdésekre saját mondatokban kell válaszolni; itt a gyakorlás kedvéért rövid válaszokat és feleletválasztást használunk.',
    parts: [
      { q: 'Mi a szöveg fő témája?', type: 'mc', opts: ['A vadon élő beporzók szerepe, veszélyeztetettsége és védelme', 'A háziméhek tartásának módja', 'A növényvédő szerek gyártása', 'Az aszály hatása a folyókra'], a: 0, pts: 2, ans: 'A vadon élő beporzók szerepe, veszélyeztetettsége és védelme', steps: ['Az 1. bekezdés bemutatja a vadon élő beporzókat, a 2. a veszélyeket, a 3. a következményeket, a 4. a megoldásokat.', 'A fő téma az, ami mind a négy bekezdést összeköti.'] },
      { q: 'Írj le a szövegből **egy** olyan rovarcsoportot, amely a háziméhen kívül részt vesz a beporzásban!', type: 'text', a: ['poszméh', 'poszméhek', 'magányos méh', 'magányos méhek', 'zengőlégy', 'zengőlegyek', 'lepke', 'lepkék'], pts: 1, ans: 'poszméhek / magányos méhek / zengőlegyek / lepkék (bármelyik)', steps: ['Visszakereső kérdés: az 1. bekezdés felsorolja őket.'] },
      { q: 'Melyik NEM szerepel a szövegben a beporzók fogyatkozásának okai között?', type: 'mc', opts: ['a fényszennyezés', 'a virágos rétek eltűnése', 'egyes növényvédő szerek', 'az aszályos időszakok'], a: 0, pts: 2, ans: 'a fényszennyezés', steps: ['A 2. bekezdés felsorolja az okokat: rétek eltűnése, nyírt pázsit, növényvédő szerek, aszály.', 'A fényszennyezés valódi probléma lehet, de **ez a szöveg nem említi** – a válasznak a szövegen kell alapulnia!'] },
      { q: 'Mi a 3. bekezdés szerepe a szöveg felépítésében?', type: 'mc', opts: ['Megmutatja, miért érinti a probléma az embert (következmények)', 'Újabb rovarfajokat sorol fel', 'Ellentmond az előző bekezdésnek', 'Összefoglalja a teljes szöveget'], a: 0, pts: 2, ans: 'A következményeket mutatja be, az ember szempontjából', steps: ['A bekezdés egy kérdéssel indul: „Hogy ez miért érint minket?”', 'A válasz: a termés mennyisége és minősége függ a beporzóktól.'] },
      { q: 'Mi a szerző célja a 4. bekezdéssel?', type: 'mc', opts: ['Cselekvésre buzdít, és reményt ad', 'Megrémíti az olvasót', 'Tudományos adatokat közöl', 'Vitatkozik egy másik szerzővel'], a: 0, pts: 2, ans: 'Cselekvésre buzdít, reményt ad', steps: ['„A jó hír az, hogy…” – pozitív fordulat.', 'Konkrét, egyszerű tennivalókat sorol (virágláda, fűsáv, rovarhotel).', 'A záró mondat („a sok apró lépés együtt is számít”) buzdítás.'] },
      { q: 'Milyen szövegtípusba sorolható a szöveg?', type: 'mc', opts: ['ismeretterjesztő szöveg', 'novella', 'hivatalos levél', 'használati utasítás'], a: 0, pts: 1, ans: 'ismeretterjesztő szöveg', steps: ['Tényeket közöl közérthetően, a nagyközönségnek, tanító szándékkal.'] },
    ] },
  { id: 'mag-szoveg-2', type: 'task', tid: 'szovegertes', d: 2, src: 'own', q: 'Olvasd el figyelmesen a szöveget, majd válaszolj a kérdésekre!\n\n' + SZOVEG2,
    exp: 'Figyeld meg, hogy az érvelő jellegű szövegekben a szerző véleménye (tézise) és az azt alátámasztó érvek elkülöníthetők. Az ilyen kérdéseknél mindig keresd meg, melyik bekezdésben mit állít a szerző!',
    parts: [
      { q: 'Mi a szöveg fő állítása (tézise)?', type: 'mc', opts: ['Az elmélyült olvasás képessége gyakorlással megőrizhető, ezért érdemes rá időt szánni.', 'Az okostelefonokat be kellene tiltani.', 'A rövid szövegek olvasása mindig káros.', 'A regények unalmasak.'], a: 0, pts: 2, ans: 'Az elmélyült olvasás gyakorlással megőrizhető, érdemes rá időt szánni.', steps: ['A szerző nem tiltana (4. bekezdés: „Nem kell lemondanunk a telefonról”).', 'A fő gondolat: az elmélyült olvasást „edzésben kell tartani”.'] },
      { q: 'A 2. bekezdés szerint milyen helyzetben hasznos az átfutó olvasás?', type: 'mc', opts: ['Ha gyorsan kell tájékozódni és kiszűrni a fontos információt', 'Ha regényt olvasunk', 'Ha tudományos érvelést kell megérteni', 'Soha'], a: 0, pts: 2, ans: 'Gyors tájékozódáskor, a fontos információ kiszűrésekor', steps: ['„Ez a fajta olvasás bizonyos helyzetekben hasznos: gyorsan tájékozódunk…”'] },
      { q: 'A 3. bekezdés egy hasonlatot használ. Mihez hasonlítja a szerző az elmélyült olvasás képességét? (egy szó)', type: 'text', a: ['izom', 'izomhoz', 'egy izomhoz', 'izmot', 'egy izom'], pts: 1, ans: 'izom („akár egy izmot”)', steps: ['„…olyan képesség, amelyet – akár egy izmot – edzésben kell tartani.”'] },
      { q: 'Igaz vagy hamis a szöveg alapján? „A szerző szerint a telefont teljesen el kell hagyni ahhoz, hogy jól olvassunk.”', type: 'mc', opts: ['Igaz', 'Hamis'], a: 1, pts: 2, ans: 'Hamis', steps: ['4. bekezdés: „Nem kell lemondanunk a telefonról.” – a szerző napi fél óra figyelmes olvasást javasol.'] },
      { q: 'Melyik bekezdés tartalmaz konkrét javaslatot?', type: 'mc', opts: ['4.', '1.', '2.', '3.'], a: 0, pts: 1, ans: 'a 4. bekezdés', steps: ['„Elég, ha naponta szánunk egy fél órát…” – ez a javaslat.'] },
      { q: 'Mi a szöveg címének („A lassú olvasás dicsérete”) szerepe?', type: 'mc', opts: ['Előre jelzi a szerző álláspontját: a lassú olvasás mellett érvel', 'Megtévesztő, mert a szöveg a gyors olvasást dicséri', 'Csak díszítő elem, nincs köze a tartalomhoz', 'Egy regény címe, amelyről a szöveg szól'], a: 0, pts: 2, ans: 'A szerző álláspontját jelzi előre', steps: ['A „dicséret” szó értékelő: a szerző pozitívan viszonyul a lassú olvasáshoz – ez a tézis.'] },
    ] },
];

T.push({
  id: 'kommunikacio', title: 'A kommunikáció', group: 'Szövegértés és kommunikáció', prio: 2, w: 1, est: 30, prereq: [],
  need: 'A kommunikáció tényezői és funkciói; nyelvi és nem nyelvi jelek; a tömegkommunikáció és a digitális kommunikáció jellemzői.',
  sum: '- Tényezők: adó, vevő, üzenet, csatorna, kód, beszédhelyzet (valóság).\n- Funkciók: tájékoztató (ábrázoló), kifejező (érzelmi), felhívó; továbbá kapcsolatfenntartó, metanyelvi, esztétikai.\n- Nem nyelvi jelek: testbeszéd, mimika, gesztus, térköz, tekintet, hanglejtés.',
  lesson: `## A kommunikáció tényezői
| Tényező | Jelentése | Példa: SMS a barátnődnek |
|---|---|---|
| **adó** | aki közöl | te |
| **vevő** | akinek szól | a barátnőd |
| **üzenet** | amit közlünk | „Késem 10 percet!” |
| **csatorna** | ahogyan eljut | telefon, írott szöveg |
| **kód** | a jelrendszer | magyar nyelv (+ emoji) |
| **beszédhelyzet** | körülmények, valóság | buszon ülsz, dugó van |

## Funkciók – mire jó egy közlés?
- **tájékoztató (ábrázoló):** tényt közöl – „Holnap 8-kor kezdődik a dolgozat.”
- **kifejező (érzelmi):** az adó érzéseit fejezi ki – „De jó, hogy itt vagy!”
- **felhívó:** a vevőt cselekvésre készteti – „Csukd be az ablakot!”
- **kapcsolatfenntartó:** a kapcsolat fenntartása – „Szia, mi újság?”
- **metanyelvi:** magáról a nyelvről szól – „A *ló* főnév.”
- **esztétikai (poétikai):** a közlés formája maga is fontos – versek, szójátékok.

:::tip Egy közlésnek több funkciója is lehet!
„Vigyázz, forró!” – tájékoztat (forró) és felhív (vigyázz).
:::

## Nem nyelvi jelek
Testtartás, mimika (arcjáték), gesztusok, tekintet, térköz (milyen közel állunk), érintés, hanglejtés, hangerő, tempó. Szóbeli vizsgán is számítanak: egyenes testtartás, szemkontaktus, nyugodt tempó!`,
  examples: [`**Feladat:** Melyik funkció a meghatározó? „Kérlek, kapcsold ki a telefonodat a vizsgateremben!”

**Megoldás:** Felhívó funkció – a közlés célja, hogy a vevő tegyen valamit.`],
  mistakes: '- Az adó és a vevő felcserélése.\n- A csatorna és a kód összekeverése (a telefon csatorna, a magyar nyelv kód).',
  tip: 'Kód = „milyen nyelven/jelrendszerben”, csatorna = „milyen úton”.',
  exam: 'Az I. feladatlap nyelvi kérdéseiben és a szóbeli nyelvi tételek között is szerepel.',
  flash: [['Csatorna', 'az út, amelyen az üzenet eljut (pl. hanghullám, telefon, papír)'], ['Kód', 'a jelrendszer (pl. magyar nyelv, Morse-jelek)'], ['Felhívó funkció', 'a vevőt cselekvésre készteti'], ['Metanyelvi funkció', 'a közlés magáról a nyelvről szól']],
  q: [
    { id: 'mag-kom-01', st: 'tényezők', d: 1, type: 'mc', q: 'Egy telefonbeszélgetésben mi a **csatorna**?', opts: ['a telefonvonal (és a hang)', 'a magyar nyelv', 'a hívó fél', 'a beszélgetés témája'], a: 0,
      h: ['A csatorna az az út, amelyen az üzenet eljut a vevőhöz.', 'A nyelv a kód, nem a csatorna.'],
      steps: ['Adó: a hívó; vevő: a hívott fél.', 'Kód: a nyelv, amelyen beszélnek.', 'Csatorna: a telefonvonal, amelyen a hang eljut.'],
      exp: 'A csatorna a közlés fizikai útja – itt a telefonvonal.', simple: 'Gondolj egy csőre: amin keresztül az üzenet „utazik”, az a csatorna.',
      why: { 1: 'A magyar nyelv a kód (jelrendszer).', 2: 'A hívó fél az adó.', 3: 'A téma az üzenet tartalma.' }, pts: 2 },
    { id: 'mag-kom-02', st: 'funkciók', d: 1, type: 'mc', q: 'Melyik mondatban a **kifejező (érzelmi)** funkció a meghatározó?', opts: ['Jaj, de boldog vagyok, hogy sikerült!', 'A vonat 14:05-kor indul.', 'Hozd ide a könyvet!', 'A „könyv” szó főnév.'], a: 0,
      h: ['A kifejező funkció az adó érzéseit fejezi ki.', 'Melyik mondat mutatja meg a beszélő érzelmeit?'],
      steps: ['„Jaj, de boldog vagyok” – érzelem, indulatszó → kifejező.', '„A vonat 14:05-kor indul” – tájékoztató.', '„Hozd ide” – felhívó.', '„A könyv szó főnév” – metanyelvi.'],
      exp: 'Az indulatszó („jaj”) és az érzelmet kifejező mondat a kifejező funkció jele.', simple: 'Ha a mondat a beszélő érzéseiről szól, az kifejező funkció.',
      why: { 1: 'Ez tényt közöl: tájékoztató funkció.', 2: 'Ez felszólítás: felhívó funkció.', 3: 'Ez a nyelvről szól: metanyelvi funkció.' }, pts: 2 },
  ],
});

// ============ NYELVTAN ============
T.push({
  id: 'hangtan', title: 'Hangtan és mássalhangzó-törvények', group: 'Nyelvtan', prio: 2, w: 2, est: 40, prereq: [],
  need: 'Magánhangzók és mássalhangzók csoportosítása, hangrend, illeszkedés; a mássalhangzó-törvények: részleges és teljes hasonulás, összeolvadás, rövidülés, kiesés.',
  sum: '- 14 magánhangzó; magas (e, é, i, í, ö, ő, ü, ű) és mély (a, á, o, ó, u, ú).\n- Hangrend: magas, mély vagy vegyes hangrendű szó.\n- Részleges hasonulás: zöngésség (népdal → [nébdal]) vagy képzés helye (színpad → [szímpad]).\n- Teljes hasonulás: szél + vel → széllel.\n- Összeolvadás: látja → [láttya].\n- Rövidülés: jobbra → [jobra]. Kiesés: mondtam → [montam].',
  lesson: `## Magánhangzók
A magyarban **14** magánhangzó van. Csoportosítás:
- **nyelv vízszintes mozgása szerint:** magas (elöl képzett): e, é, i, í, ö, ő, ü, ű; mély (hátul képzett): a, á, o, ó, u, ú
- **időtartam szerint:** rövid – hosszú (o – ó)
- **ajakműködés szerint:** ajakkerekítéses (o, ö, u, ü…) – ajakréses (e, i, á…)

**Hangrend:** a szó lehet magas (*kert*), mély (*ablak*) vagy vegyes hangrendű (*papír*). **Illeszkedés:** a toldalék igazodik a tő hangrendjéhez: *kert-ben*, *ablak-ban*.

## Mássalhangzók: zöngés és zöngétlen párok
| zöngés | b | d | g | v | z | zs | dz | dzs | gy |
|---|---|---|---|---|---|---|---|---|---|
| zöngétlen | p | t | k | f | sz | s | c | cs | ty |

## Mássalhangzó-törvények (kiejtésben!)
| Törvény | Mi történik? | Példa |
|---|---|---|
| részleges hasonulás – zöngésség | az első mássalhangzó a másodikhoz igazodik zöngésségben | népdal → [nébdal], kútba → [kúdba], dobta → [dopta] |
| részleges hasonulás – képzés helye | az n ajakhang előtt m-nek hangzik | színpad → [szímpad], különböző → [külömböző] |
| teljes hasonulás | az egyik hang teljesen olyan lesz, mint a másik | szél + vel → széllel, egészség → [egésség] |
| összeolvadás | két hang egy harmadik (hosszú) hanggá olvad | látja → [láttya], barátság → [baráccság] |
| rövidülés | hosszú mássalhangzó egy másik mellett rövidül | jobbra → [jobra], hallgat → [halgat] |
| kiesés | három mássalhangzó közül a középső kiesik | mondtam → [montam] |

:::warn Helyesírás ≠ kiejtés
A legtöbb törvényt az írás **nem jelöli** (a szóelemzés elve miatt *népdal*-t írunk). A **teljes hasonulást a -val/-vel ragnál** viszont jelöljük: *széllel, kézzel*.
:::`,
  examples: [`**Feladat:** Milyen mássalhangzó-törvény érvényesül: *adtál* → [attál]?

**Megoldás:** Részleges hasonulás zöngésség szerint: a zöngés *d* a zöngétlen *t* előtt zöngétlenné (*t*-vé) válik.`],
  mistakes: '- Az összeolvadás (két hangból egy új) és a teljes hasonulás (az egyik hang olyan lesz, mint a másik) összekeverése.\n- Azt hiszik, a kiejtés szerinti alakot kell írni (pl. *láttya*).',
  tip: 'Mondd ki lassan, hangosan a szót, és figyeld, mi „változik” a két hang találkozásánál!',
  exam: 'Rövid nyelvi feladatként (I. feladatlap) és a szóbeli nyelvi tételek között.',
  flash: [['népdal → [nébdal]', 'részleges hasonulás zöngésség szerint'], ['látja → [láttya]', 'összeolvadás'], ['széllel', 'teljes hasonulás (írásban is jelöljük)'], ['mondtam → [montam]', 'kiesés'], ['jobbra → [jobra]', 'rövidülés']],
  q: [
    { id: 'mag-hang-01', st: 'törvények', d: 2, type: 'match', q: 'Párosítsd a szavakat a bennük kiejtéskor érvényesülő mássalhangzó-törvénnyel!', pairs: [['kútba → [kúdba]', 'részleges hasonulás (zöngésség)'], ['tanítja → [tanítytya]', 'összeolvadás'], ['kézzel', 'teljes hasonulás'], ['mondtam → [montam]', 'kiesés'], ['jobbra → [jobra]', 'rövidülés']],
      h: ['Nézd meg, mi történik a két hang találkozásánál: csak a zöngésség változik, vagy új hang jön létre?', 'Összeolvadásnál két hangból egy harmadik, hosszú hang lesz (t + j → tty).'],
      steps: ['kútba: t zöngés lesz a b előtt → részleges hasonulás.', 'tanítja: t + j → tty → összeolvadás.', 'kézzel: kéz + vel → a v teljesen z lesz → teljes hasonulás.', 'mondtam: n–d–t, a d kiesik → kiesés.', 'jobbra: a hosszú bb rövidül az r mellett → rövidülés.'],
      exp: 'Minden törvénynek jellegzetes „mintázata” van – ezt érdemes példákkal együtt megtanulni.', simple: 'Hasonulás: az egyik hang alkalmazkodik. Összeolvadás: két hangból új lesz. Kiesés: eltűnik egy. Rövidülés: a hosszú rövid lesz.', pts: 5 },
    { id: 'mag-hang-02', st: 'hangrend', d: 1, type: 'mc', q: 'Melyik szó **vegyes** hangrendű?', opts: ['papír', 'kertész', 'ablak', 'tükör'], a: 0,
      h: ['Vegyes hangrendű: magas és mély magánhangzó is van benne.', 'Nézd meg a magánhangzókat: a, í?'],
      steps: ['papír: a (mély) + í (magas) → vegyes.', 'kertész: e, é → magas.', 'ablak: a, a → mély.', 'tükör: ü, ö → magas.'],
      exp: 'A *papír* szóban mély (a) és magas (í) magánhangzó is van.', simple: 'Ha a szóban „hátul” és „elöl” képzett magánhangzó is van, vegyes hangrendű.',
      why: { 1: 'Csak magas magánhangzók (e, é).', 2: 'Csak mély magánhangzók.', 3: 'Csak magas magánhangzók (ü, ö).' }, pts: 2 },
  ],
});

T.push({
  id: 'szoelemek', title: 'Szóelemek és szófajok', group: 'Nyelvtan', prio: 1, w: 2, est: 45, prereq: [],
  need: 'Szótő és toldalékok (képző, jel, rag) sorrendje és szerepe; szófaji rendszer: alapszófajok, igenevek, viszonyszók, mondatszók.',
  sum: '- Sorrend: **tő + képző + jel + rag**\n- Képző: új szót hoz létre (*tanul → tanuló*).\n- Jel: módosítja a jelentést (többes szám -k, múlt idő -t, felszólító mód -j).\n- Rag: mondatbeli szerepet jelöl, utána már nem jöhet toldalék (*-t, -ban, -nak*).\n- Alapszófajok: ige, főnév, melléknév, számnév, határozószó, névmás.',
  lesson: `## Szóelemek
A szó **tőből** és **toldalékokból** áll. A toldalékok sorrendje: **képző → jel → rag**.
:::ex Példa: tanulóknak
- *tanul* – szótő (ige)
- *-ó* – képző (melléknévi igenév / főnév képzője: aki tanul)
- *-k* – jel (többes szám)
- *-nak* – rag (részeshatározó)
:::

| Toldalék | Szerepe | Példák |
|---|---|---|
| **képző** | új szót hoz létre, gyakran szófajt vált | -ság, -ás/-és, -ít, -ó/-ő, -hat/-het |
| **jel** | a szó jelentését módosítja, szófajt nem vált | -k (többes szám), -t/-tt (múlt idő), -na/-ne (feltételes mód), -j (felszólító mód), -bb (középfok), -é (birtokjel), -i (birtoktöbbesítő) |
| **rag** | a szó mondatbeli viszonyát jelöli; a szó végén áll | -t (tárgy), -ban, -ra, -nak, -val; igei személyragok |

## Szófajok
**Alapszófajok:** ige (*fut*), főnév (*asztal*), melléknév (*piros*), számnév (*öt*), határozószó (*itt, holnap*), névmás (*ő, ez, ki*).

**Igenevek:** főnévi (*futni*), melléknévi (*futó, futott, futandó*), határozói (*futva*).

**Viszonyszók:** névelő (*a, az, egy*), névutó (*alatt, után*), kötőszó (*és, de, mert*), igekötő (*meg, el*), segédige (*fog, volna*), módosítószó (*talán, biztosan*).

**Mondatszók:** indulatszó (*jaj*), hangutánzó mondatszó (*kukurikú*), módosító mondatszó (*igen, nem*).`,
  examples: [`**Feladat:** Bontsd szóelemekre: *barátságosabbak*.

**Megoldás:** barát (tő) + -ság (képző) + -os (képző) + -abb (fokjel) + -ak (többesjel). Nincs rag – alanyként vagy állítmányként is állhat.`],
  mistakes: '- A -t jelet és a -t ragot összekeverik: *látott* (múlt idő jele) ↔ *almát* (tárgyrag).\n- Azt hiszik, a rag után jöhet még toldalék.',
  tip: 'Rag = „lezáró” elem. Ha a szó végén -t van, kérdezd meg: mit? (tárgyrag) vagy mikor történt? (múlt idő jele).',
  exam: 'Szóelemzés, szófaj meghatározása – gyakori rövid feladat az I. feladatlapon.',
  flash: [['A toldalékok sorrendje', 'képző → jel → rag'], ['Képző', 'új szót hoz létre (pl. tanul → tanulás)'], ['Rag', 'mondatbeli viszonyt jelöl, a szó végén áll'], ['Határozói igenév', 'pl. futva, olvasván']],
  q: [
    { id: 'mag-szo-01', st: 'szóelemek', d: 2, type: 'mc', q: 'Melyik szóban van **képző**, **jel** és **rag** is?', opts: ['tanulóknak', 'házban', 'futott', 'szépen'], a: 0,
      h: ['Bontsd elemeire mindegyik szót!', 'tanul + ó + k + nak'],
      steps: ['tanulóknak: tanul + -ó (képző) + -k (jel) + -nak (rag) ✓', 'házban: ház + -ban (csak rag).', 'futott: fut + -ott (csak jel, múlt idő).', 'szépen: szép + -en (módhatározó rag / képzőszerű elem) – jel nincs.'],
      exp: 'Csak a *tanulóknak* szóban van mindhárom toldaléktípus.', simple: 'Képző: új szó (tanul → tanuló). Jel: több (tanulók). Rag: kinek? (tanulóknak).',
      why: { 1: 'Csak rag van benne (-ban).', 2: 'Csak egy jel (múlt idő -tt) van benne.', 3: 'Nincs benne jel.' }, pts: 2 },
    { id: 'mag-szo-02', st: 'szófajok', d: 1, type: 'mc', q: 'Milyen szófajú az aláhúzott szó? „A **futó** fiú gyorsan elérte a buszt.”', opts: ['melléknévi igenév', 'ige', 'főnév', 'határozószó'], a: 0,
      h: ['A szó a *fiú* főnevet jellemzi, de igéből (*fut*) származik.', 'Igéből képzett, melléknévként viselkedő szó: …'],
      steps: ['A *futó* a *fut* igéből jön (-ó képző).', 'Itt a *fiú* jelzője: milyen fiú? futó.', 'Ezért melléknévi igenév (folyamatos).'],
      exp: 'Az igéből -ó/-ő képzővel létrejött, jelzőként álló szó melléknévi igenév.', simple: 'Igéből lett, de úgy viselkedik, mint egy melléknév: melléknévi igenév.',
      why: { 1: 'Az ige cselekvést állít; a *futó* itt jellemez.', 2: 'Lehet főnév is („a futó célba ért”), de itt jelző.', 3: 'A határozószó a körülményt fejezi ki (pl. *gyorsan*).' }, pts: 2 },
    { id: 'mag-szo-03', st: 'jel vagy rag', d: 2, type: 'tf', q: 'Igaz vagy hamis? A „*Láttuk a filmet.*” mondatban a *láttuk* szó *-t*-je tárgyrag.', a: 1,
      h: ['A tárgyrag a tárgyat jelöli (kit? mit?).', 'A *láttuk* ige: mikor történt?'],
      steps: ['A *lát* igéhez járul a *-t* (múlt idő jele) és a *-uk* (személyrag).', 'A tárgyrag a *filmet* szóban van.'],
      exp: 'A *láttuk* szóban a -t a múlt idő **jele**; a tárgyrag a *filmet* szóban van.', simple: 'Igéhez nem kerül tárgyrag. Az igében a -t mindig a múlt időt jelzi.',
      why: { 0: 'Az igén a -t a múlt idő jele, nem tárgyrag.' }, pts: 2 },
  ],
});

T.push({
  id: 'mondattan', title: 'Mondattan: mondatrészek és összetett mondatok', group: 'Nyelvtan', prio: 2, w: 2, est: 45, prereq: ['szoelemek'],
  need: 'Mondatrészek (alany, állítmány, tárgy, határozók, jelzők); az összetett mondatok fajtái: alárendelő és mellérendelő; a mondatok fajtái a beszélő szándéka szerint.',
  sum: '- Fő mondatrészek: alany (ki? mi?) és állítmány (mit csinál? milyen? mi?).\n- Bővítmények: tárgy (kit? mit?), határozók (hol? mikor? hogyan?…), jelzők (milyen? hány? kié?).\n- Alárendelő összetett mondat: főmondat + mellékmondat (egyik a másik mondatrészét fejti ki).\n- Mellérendelő: kapcsolatos (és), ellentétes (de), választó (vagy), következtető (tehát), magyarázó (ugyanis).',
  lesson: `## Mondatrészek
| Mondatrész | Kérdés | Példa: *A kis macska tegnap megfogta az egeret.* |
|---|---|---|
| **állítmány** | mit csinál? milyen? mi? | megfogta |
| **alany** | ki? mi? | macska |
| **tárgy** | kit? mit? | egeret |
| **határozó** | hol? mikor? hogyan? miért?… | tegnap (időhatározó) |
| **jelző** | milyen? melyik? hány? kié? | kis (minőségjelző) |

## Összetett mondatok
**Alárendelő:** az egyik tagmondat (mellékmondat) a másik (főmondat) egy mondatrészét fejti ki.
- *Azt hiszem, hogy esni fog.* – tárgyi mellékmondat (mit hiszek?)
- *Ott várlak, ahol tegnap.* – helyhatározói mellékmondat

**Mellérendelő:** a tagmondatok egyenrangúak.
| Fajta | Kötőszó | Példa |
|---|---|---|
| kapcsolatos | és, s, is | Esik az eső, és fúj a szél. |
| ellentétes | de, pedig, viszont | Tanultam, de nem ment jól. |
| választó | vagy | Jössz, vagy maradsz? |
| következtető | tehát, ezért | Esett, ezért otthon maradtunk. |
| magyarázó | ugyanis, hiszen | Otthon maradtunk, ugyanis esett. |

:::tip Következtető vagy magyarázó?
Következtető: ok → **következmény** (ezért). Magyarázó: következmény → **ok** (ugyanis).
:::

## Mondatfajták a beszélő szándéka szerint
kijelentő, kérdő, felkiáltó, felszólító, óhajtó.`,
  examples: [`**Feladat:** Milyen viszony van a tagmondatok között? *Nem mentem el az edzésre, mert fájt a lábam.*

**Megoldás:** Alárendelő összetett mondat, okhatározói mellékmondattal (miért nem mentem? mert fájt).`],
  mistakes: '- A *mert* kötőszós mondatot mellérendelőnek gondolják (alárendelő, okhatározói).\n- A *de* és a *pedig* jelentését összekeverik.',
  tip: 'A mellékmondatot mindig egy kérdéssel „kérdezd meg” a főmondatból!',
  exam: 'Mondatrész-elemzés és összetett mondatok fajtái – I. feladatlap, szóbeli nyelvi tételek.',
  flash: [['Alany kérdése', 'ki? mi?'], ['Tárgy kérdése', 'kit? mit?'], ['Következtető mellérendelés kötőszava', 'tehát, ezért, így'], ['Magyarázó mellérendelés kötőszava', 'ugyanis, hiszen, azaz']],
  q: [
    { id: 'mag-mon-01', st: 'mondatrész', d: 1, type: 'mc', q: 'Mi az alany ebben a mondatban? „*Reggel a fáradt diákok lassan beballagtak az iskolába.*”', opts: ['diákok', 'reggel', 'fáradt', 'iskolába'], a: 0,
      h: ['Először keresd meg az állítmányt (mit csinálnak?).', 'Kik ballagtak be?'],
      steps: ['Állítmány: beballagtak.', 'Kik ballagtak be? – a diákok → alany.', 'reggel: időhatározó; fáradt: jelző; iskolába: helyhatározó.'],
      exp: 'Az alany a *diákok* (kik ballagtak be?).', simple: 'Kérdezz rá az állítmányra: Kik ballagtak? A diákok.',
      why: { 1: 'Időhatározó (mikor?).', 2: 'Minőségjelző (milyen diákok?).', 3: 'Helyhatározó (hová?).' }, pts: 2 },
    { id: 'mag-mon-02', st: 'összetett mondat', d: 2, type: 'mc', q: 'Milyen összetett mondat ez? „*Sokat gyakoroltam, ezért jól sikerült a vizsga.*”', opts: ['mellérendelő, következtető', 'mellérendelő, magyarázó', 'alárendelő, okhatározói', 'mellérendelő, ellentétes'], a: 0,
      h: ['Egyenrangú-e a két tagmondat? Kérdezhető-e az egyik a másikból?', 'Az *ezért* után a következmény áll.'],
      steps: ['A két tagmondat egyenrangú → mellérendelő.', 'Első: ok (gyakoroltam), második: következmény (sikerült).', 'Kötőszó: *ezért* → következtető.'],
      exp: 'Mellérendelő következtető: az első tagmondatból következik a második.', simple: 'Ok → ezért → eredmény. Ez a következtető.',
      why: { 1: 'Magyarázónál fordított a sorrend: „Jól sikerült, ugyanis sokat gyakoroltam.”', 2: 'Az *ezért* mellérendelő kötőszó; okhatározói mellékmondat a *mert*-tel kezdődne.', 3: 'Nincs ellentét a két tagmondat között.' }, pts: 2 },
  ],
});

T.push({
  id: 'helyesiras', title: 'Helyesírás', group: 'Nyelvtan', prio: 1, w: 3, est: 50, prereq: ['hangtan', 'szoelemek'],
  need: 'A magyar helyesírás négy alapelve; j és ly; egybe- és különírás alapjai; tulajdonnevek írása; az írásbelin levonható pontok.',
  sum: '- Négy alapelv: kiejtés szerinti, szóelemző, hagyományos, egyszerűsítő írásmód.\n- Szabályzat: *A magyar helyesírás szabályai*, 12. kiadás (2015).\n- Az írásbelin helyesírási hibákért legfeljebb 8 pont vonható le – a vizsgán helyesírási szótár használható!',
  lesson: `## Miért fontos?
Az írásbeli vizsgán a helyesírási hibákért **legfeljebb 8 pontot** vonhatnak le. A vizsgán **helyesírási szótárt** használhatsz – tanuld meg gyorsan kezelni!

## A négy alapelv
| Alapelv | Lényege | Példa |
|---|---|---|
| **kiejtés szerinti** | úgy írjuk, ahogy kiejtjük | *alma, kerek, ír* |
| **szóelemző** | a szóelemeket megőrizzük, akkor is, ha másképp ejtjük | *látja* [láttya], *népdal* [nébdal] |
| **hagyományos** | a régi írásmódot őrizzük | *Kossuth, Széchenyi, ly (folyó)* |
| **egyszerűsítő** | bizonyos kettőzéseket egyszerűsítünk | *toll + val → tollal*, *sz + sz → ssz (asszony)* |

## Gyakori problémák
- **j vagy ly?** Hagyomány alapján: *folyó, gólya, mély*, de *fej, máj, éj*. Ha bizonytalan vagy, használd a szótárt!
- **Hosszú mássalhangzó kettős betűvel:** *sz + sz → ssz* (*asszony*), *gy + gy → ggy* (*eggyel*), *ty + ty → tty* (*hattyú*).
- **Toldalékolás három azonos mássalhangzónál:** *toll + -val = tollal*, *sakk + -kal = sakkal* (két betűt írunk).
- **-val/-vel rag:** a v hasonul: *kéz + vel = kézzel*, *víz + vel = vízzel*.
- **Tulajdonnevek:** *Petőfi Sándor*, *Duna*, *Magyar Tudományos Akadémia*; képzett alakjuk kisbetűs: *petőfis, dunai*.

:::tip Szótárhasználat a vizsgán
Ha bizonytalan vagy, **fogalmazd át** a mondatot, vagy nézd meg a szótárban. Jobb egy egyszerűbb szó, mint egy hibásan írt bonyolult.
:::`,
  examples: [`**Feladat:** Melyik alapelv érvényesül: *barátság* (ejtés: [baráccság])?

**Megoldás:** Szóelemző írásmód: a *barát* tövet és a *-ság* képzőt külön-külön megőrizzük, bár ejtéskor összeolvadnak.`],
  mistakes: '- A kiejtés szerinti alakot írják (*láttya*).\n- Tulajdonnévből képzett melléknevet nagy kezdőbetűvel írnak (*Budapesti* helyett *budapesti*).\n- j/ly tévesztése.',
  tip: 'Minden vizsga előtti héten írj le 10 olyan szót, amelyben korábban hibáztál – és ellenőrizd szótárral!',
  exam: 'Az írásbeli egészét érinti (levonás), és nyelvi feladat is lehet belőle.',
  flash: [['A helyesírás négy alapelve', 'kiejtés szerinti, szóelemző, hagyományos, egyszerűsítő'], ['Helyesírási levonás az írásbelin', 'legfeljebb 8 pont'], ['toll + val', 'tollal (egyszerűsítés)'], ['Kossuth – melyik elv?', 'hagyományos írásmód']],
  q: [
    { id: 'mag-hely-01', st: 'alapelvek', d: 1, type: 'match', q: 'Párosítsd a példákat a helyesírási alapelvekkel!', pairs: [['tanítja (ejtve: [tanítytya])', 'szóelemző'], ['Széchenyi', 'hagyományos'], ['tollal (toll + val)', 'egyszerűsítő'], ['kerek', 'kiejtés szerinti']],
      h: ['Szóelemző: másképp ejtjük, de megőrizzük a szóelemeket.', 'Hagyományos: régi írásmód (pl. családnevekben).'],
      steps: ['tanítja: tanít + ja – szóelemző.', 'Széchenyi: régies írásmód – hagyományos.', 'tollal: három l helyett kettő – egyszerűsítő.', 'kerek: úgy írjuk, ahogy ejtjük – kiejtés szerinti.'],
      exp: 'Minden alapelvnek van jellegzetes példája – ezeket érdemes megjegyezni.', simple: 'Kiejtés: ahogy mondjuk. Szóelemző: ahogy a darabjai. Hagyományos: ahogy régen. Egyszerűsítő: rövidebben.', pts: 4 },
    { id: 'mag-hely-02', st: 'szóalakok', d: 2, type: 'mc', q: 'Melyik szó van helyesen írva?', opts: ['eggyel', 'egyel', 'egygyel', 'eggyell'], a: 0,
      h: ['egy + vel → a v hasonul: gy + gy.', 'A kétjegyű betű kettőzésekor csak az első betűt kettőzzük.'],
      steps: ['egy + -vel → a *v* teljesen hasonul → *gy + gy*.', 'A hosszú *gy*-t úgy írjuk: *ggy*.', 'Helyes: *eggyel*.'],
      exp: 'A hosszú kétjegyű mássalhangzót az első betű kettőzésével jelöljük: *ggy*.', simple: 'Kétbetűs hang (gy, sz, ty…) hosszan: csak az első betűt írjuk kétszer → ggy, ssz.',
      why: { 1: 'Hiányzik a hasonulás jelölése: a -vel ragnál a hosszú mássalhangzót jelölni kell.', 2: 'A kétjegyű betűt nem írjuk le kétszer egészében.', 3: 'A rag végén nincs kettős l.' }, pts: 2 },
    { id: 'mag-hely-03', st: 'tulajdonnév', d: 2, type: 'mc', q: 'Melyik mondat helyesírása hibátlan?', opts: ['A balatoni nyaralás után Szegedre utaztunk.', 'A Balatoni nyaralás után szegedre utaztunk.', 'A balatoni nyaralás után szegedre utaztunk.', 'A Balatoni nyaralás után Szegedre utaztunk.'], a: 0,
      h: ['Tulajdonnévből képzett melléknév (-i képzővel) kisbetűs.', 'A városnév ragozva is nagybetűs marad.'],
      steps: ['balatoni: a *Balaton* tulajdonnévből -i képzővel → kisbetű.', 'Szegedre: a *Szeged* ragos alakja → nagybetű marad.'],
      exp: 'A -i képzős melléknév kisbetűs (*balatoni*), a ragozott tulajdonnév nagybetűs (*Szegedre*).', simple: 'Ha a névből melléknév lesz (-i), kicsi betű; ha csak ragot kap (-re), marad a nagy.',
      why: { 1: 'Mindkét szó hibás.', 2: 'A *Szegedre* nagybetűs.', 3: 'A *balatoni* kisbetűs.' }, pts: 2 },
  ],
});

T.push({
  id: 'jelentestan', title: 'Jelentéstan', group: 'Nyelvtan', prio: 2, w: 1, est: 30, prereq: [],
  need: 'A szavak hangalakja és jelentése közötti viszonyok: egyjelentésű, többjelentésű, azonos alakú, rokon értelmű, ellentétes jelentésű szavak; hangutánzó és hangulatfestő szavak.',
  sum: '- Többjelentésű: a jelentések összefüggnek (*körte*: gyümölcs, villanykörte).\n- Azonos alakú: a jelentések függetlenek (*vár*: ige és főnév).\n- Rokon értelmű: hasonló jelentés (*ház – lak – otthon*).\n- Ellentétes: *meleg – hideg*.\n- Hangutánzó: *csobog*; hangulatfestő: *bandukol*.',
  lesson: `## Hangalak és jelentés
| Típus | Lényege | Példa |
|---|---|---|
| egyjelentésű | egy hangalak – egy jelentés | *hidrogén, ceruza* |
| **többjelentésű** | egy hangalak – több, **összefüggő** jelentés | *körte* (gyümölcs, villanykörte – hasonló alak) |
| **azonos alakú** | egy hangalak – több, **független** jelentés | *vár* (ige: várakozik; főnév: erődítmény), *ég* |
| **rokon értelmű** | több hangalak – hasonló jelentés | *megy, sétál, bandukol, siet* |
| ellentétes jelentésű | ellentétes jelentés | *magas – alacsony* |
| hasonló alakú | majdnem azonos hangalak | *egyelőre – egyenlőre* (a második hibás!), *helység – helyiség* |

## Hangutánzó és hangulatfestő szavak
- **hangutánzó:** valódi hangot utánoz – *csobog, kukorékol, zümmög*.
- **hangulatfestő:** mozgást, látványt idéz fel hangzásával – *bandukol, cammog, totyog*.

:::tip Hasonló alakú szópárok – gyakori hibaforrás!
*helység* = település; *helyiség* = szoba, terem. *egyelőre* = egyelőre nem (ma még); az „egyenlőre” hibás alak.
:::`,
  examples: [`**Feladat:** Többjelentésű vagy azonos alakú? *A hold fénye; a fél hold (földterület).*

**Megoldás:** Azonos alakú: a két jelentés (égitest és földmérték) nem függ össze.`],
  mistakes: '- Többjelentésű és azonos alakú szavak összekeverése.\n- *helység* és *helyiség* tévesztése.',
  tip: 'Kérdezd meg: „Van-e közös mag a két jelentésben?” Ha igen → többjelentésű; ha nincs → azonos alakú.',
  exam: 'Rövid nyelvi feladatok; a szóbeli nyelvi tételek között is szerepelhet.',
  flash: [['Többjelentésű szó', 'egy hangalak, több összefüggő jelentés'], ['Azonos alakú szó', 'egy hangalak, több független jelentés'], ['helység – helyiség', 'település – szoba, terem']],
  q: [
    { id: 'mag-jel-01', st: 'típusok', d: 2, type: 'mc', q: 'Melyik szópár mutat **azonos alakú** szavakat?', opts: ['nyúl (állat) – nyúl (kinyújtja a kezét)', 'körte (gyümölcs) – körte (villanykörte)', 'ház – otthon', 'magas – alacsony'], a: 0,
      h: ['Azonos alakú: ugyanaz a hangalak, de a jelentések között nincs összefüggés.', 'Van-e kapcsolat a nyúl állat és a nyúl ige között?'],
      steps: ['nyúl (állat) és nyúl (ige): nincs jelentésbeli kapcsolat → azonos alakú.', 'körte: a villanykörte a gyümölcs alakjáról kapta a nevét → többjelentésű.', 'ház – otthon: rokon értelmű.', 'magas – alacsony: ellentétes.'],
      exp: 'A *nyúl* főnév és ige jelentése független – azonos alakú szavak.', simple: 'Ha a két jelentésnek semmi köze egymáshoz, csak véletlenül ugyanúgy hangzanak: azonos alakú.',
      why: { 1: 'A két jelentés összefügg (hasonló alak): többjelentésű.', 2: 'Rokon értelmű szavak.', 3: 'Ellentétes jelentésű szavak.' }, pts: 2 },
    { id: 'mag-jel-02', st: 'hangulatfestő', d: 1, type: 'mc', q: 'Melyik szó **hangulatfestő** (és nem hangutánzó)?', opts: ['bandukol', 'csobog', 'zümmög', 'kukorékol'], a: 0,
      h: ['A hangutánzó szó valódi hangot utánoz.', 'Melyik ír le mozgást, nem hangot?'],
      steps: ['csobog, zümmög, kukorékol: valódi hangot utánoznak.', 'bandukol: lassú, ráérős mozgást fest le a hangzásával.'],
      exp: 'A *bandukol* nem hangot utánoz, hanem egy mozgás hangulatát idézi fel.', simple: 'Hangutánzó = hallod. Hangulatfestő = látod, érzed.',
      why: { 1: 'A víz hangját utánozza: hangutánzó.', 2: 'A rovarok hangját utánozza: hangutánzó.', 3: 'A kakas hangját utánozza: hangutánzó.' }, pts: 2 },
  ],
});

T.push({
  id: 'nyelvtortenet', title: 'Nyelvtörténet és nyelvrokonság', group: 'Nyelvtan', prio: 2, w: 1, est: 35, prereq: [],
  need: 'A magyar nyelv eredete (uráli/finnugor nyelvcsalád), a legfontosabb nyelvemlékek, a nyelvújítás.',
  sum: '- A magyar az uráli nyelvcsalád finnugor ágába, azon belül az ugor nyelvekhez tartozik; legközelebbi rokonai a manysi (vogul) és a hanti (osztják).\n- Tihanyi apátság alapítólevele (1055): az első magyar szavakat tartalmazó oklevél.\n- Halotti beszéd és könyörgés (1192–1195 körül): az első összefüggő magyar nyelvű szövegemlék.\n- Ómagyar Mária-siralom (1300 körül): az első ismert magyar nyelvű vers.\n- Nyelvújítás (18–19. század fordulója): Kazinczy Ferenc vezetésével.',
  lesson: `## Nyelvrokonság
A magyar az **uráli nyelvcsaládba** tartozik, azon belül a **finnugor**, majd az **ugor** ágba. Legközelebbi rokonai: a **manysi (vogul)** és a **hanti (osztják)**. Távolabbi rokonok: finn, észt, számi (lapp) stb.

A rokonságot a **szabályos hangmegfelelések** és a közös alapszókincs (testrészek, számnevek, rokonsági nevek: *kéz, szem, víz, két, három*) bizonyítja – nem az, hogy a nyelvek „hasonlóan hangzanak”.

## Nyelvemlékek
| Nyelvemlék | Kor | Jelentősége |
|---|---|---|
| Tihanyi apátság alapítólevele | 1055 | latin szövegben magyar szavak, szókapcsolatok – az első ilyen fennmaradt oklevél |
| Halotti beszéd és könyörgés | 1192–1195 körül | az első összefüggő magyar nyelvű szövegemlék (temetési beszéd) |
| Ómagyar Mária-siralom | 1300 körül | az első ismert magyar nyelvű vers |

## A nyelvújítás
A 18–19. század fordulóján a magyar nyelvet alkalmassá akarták tenni a tudományos és irodalmi nyelvhasználatra. Vezéralakja **Kazinczy Ferenc**. Szóalkotási módok: képzés (*ír → iroda*), összetétel (*gőzmozdony*), elvonás (*ábrándozik → ábránd*), szóösszevonás (*cső + orr → csőr*), régi szavak felújítása.

:::warn Nyelvújítási szavak
Sok ma is használt szavunk a nyelvújítás korából származik (pl. *iroda, zongora, csőr*).
:::`,
  examples: [`**Feladat:** Melyik az első összefüggő magyar nyelvű szövegemlékünk?

**Megoldás:** A Halotti beszéd és könyörgés (1192–1195 körül), a Pray-kódexben maradt fenn.`],
  mistakes: '- A Halotti beszédet versnek gondolják (prózai prédikáció); az első vers az Ómagyar Mária-siralom.\n- A finnugor rokonságot a „hasonló hangzásra” vezetik vissza, nem a szabályos hangmegfelelésekre.',
  tip: 'Időrend: 1055 – Tihany (szavak); ~1195 – Halotti beszéd (szöveg); ~1300 – Mária-siralom (vers).',
  exam: 'Rövid ismereti kérdés az írásbelin; a szóbeli nyelvi tételek egyik témaköre.',
  flash: [['Halotti beszéd és könyörgés', '1192–1195 körül; első összefüggő magyar szöveg'], ['Ómagyar Mária-siralom', '1300 körül; első magyar nyelvű vers'], ['Tihanyi apátság alapítólevele', '1055'], ['Legközelebbi nyelvrokonaink', 'manysi (vogul) és hanti (osztják)']],
  q: [
    { id: 'mag-nyt-01', st: 'nyelvemlékek', d: 1, type: 'order', q: 'Állítsd időrendbe a nyelvemlékeket (a legrégebbi legyen felül)!', items: ['Tihanyi apátság alapítólevele', 'Halotti beszéd és könyörgés', 'Ómagyar Mária-siralom'],
      h: ['Az egyik 1055-ös, a másik 12. század végi, a harmadik 1300 körüli.', 'Szavak → szöveg → vers.'],
      steps: ['1055: Tihanyi alapítólevél.', '1192–1195 körül: Halotti beszéd.', '1300 körül: Ómagyar Mária-siralom.'],
      exp: 'Az időrend: Tihany (1055) → Halotti beszéd (~1195) → Mária-siralom (~1300).', simple: 'Először csak szavak, aztán egy egész beszéd, végül egy vers.', pts: 3 },
    { id: 'mag-nyt-02', st: 'nyelvrokonság', d: 1, type: 'mc', q: 'Melyik nyelv a magyar legközelebbi rokona?', opts: ['manysi (vogul)', 'finn', 'török', 'észt'], a: 0,
      h: ['A magyar az ugor ágba tartozik.', 'Az ugor ág másik két nyelve a manysi és a hanti.'],
      steps: ['Uráli → finnugor → ugor ág.', 'Az ugor ágban: magyar, manysi, hanti.'],
      exp: 'A legközelebbi rokonaink az ob-ugor nyelvek: a manysi és a hanti.', simple: 'A finn és az észt is rokon, de távolabbi – mint az unokatestvér a testvérhez képest.',
      why: { 1: 'Rokon, de a finnugor ág távolabbi (finnségi) csoportjába tartozik.', 2: 'A török nem uráli nyelv; a magyarba sok török jövevényszó került, de ez nem rokonság.', 3: 'Rokon, de távolabbi.' }, pts: 2 },
  ],
});

// ============ STILISZTIKA, RETORIKA ============
T.push({
  id: 'stilus', title: 'Szóképek és alakzatok (stilisztika)', group: 'Stilisztika és retorika', prio: 1, w: 3, est: 50, prereq: [],
  need: 'A legfontosabb szóképek (hasonlat, metafora, megszemélyesítés, metonímia, szinesztézia, allegória, szimbólum) és alakzatok (ismétlés, anafora, alliteráció, fokozás, ellentét, felsorolás, retorikai kérdés, paradoxon) felismerése és hatásuk megfogalmazása.',
  sum: '- Hasonlat: *mint, akár* – két dolog összevetése.\n- Metafora: azonosítás hasonlóság alapján (*Az élet: út*).\n- Megszemélyesítés: emberi tulajdonság élettelennek.\n- Metonímia: érintkezés alapján (*Petőfit olvasom*).\n- Szinesztézia: különböző érzékterületek összekapcsolása (*meleg szín*).\n- Anafora: sorok, mondatok elején ismétlődő szó.\n- Alliteráció: azonos kezdőhangok.',
  lesson: `## Szóképek (trópusok) – „képes beszéd”
| Szókép | Lényege | Példa |
|---|---|---|
| **hasonlat** | két dolog összevetése (*mint, akár, -ként*) | „Olyan a szeme, mint a csillag.” |
| **metafora** | azonosítás hasonlóság alapján | „Az élet egy utazás.” |
| **megszemélyesítés** | élettelen dolog emberi tulajdonságot kap | „Az ősz beszökött Párizsba.” |
| **metonímia** | névcsere **érintkezés** alapján (térbeli, időbeli, ok-okozati) | „Petőfit olvasom.” (a műveit) |
| **szinesztézia** | különböző érzékterületek összekapcsolása | „puha hang”, „sárga csönd” |
| **allegória** | végigvitt, összetett kép (pl. egy egész vers) | Arany János: *A walesi bárdok* (a hatalom és a költő viszonya) |
| **szimbólum** | jelkép, amely több jelentést hordoz | kereszt, galamb, ősz (elmúlás) |

## Alakzatok – a szöveg „szerkezeti” díszei
| Alakzat | Lényege | Példa |
|---|---|---|
| **ismétlés** | szó, kifejezés megismétlése | „Esküszünk, / Esküszünk…” |
| **anafora** | sor- vagy mondatkezdő ismétlés | „Még nyílnak… / Még zöldel…” |
| **alliteráció** | azonos kezdőhangok egymás után | „**b**úsak, **b**íborak” |
| **fokozás** | erősödő sor | „Kicsi, nagy, hatalmas” |
| **ellentét (antitézis)** | ellentétes fogalmak szembeállítása | nyár ↔ tél, élet ↔ halál |
| **felsorolás** | egymás melletti elemek sorolása | „Füstösek, furcsák, búsak, bíborak” |
| **retorikai kérdés** | választ nem váró kérdés | „Rabok legyünk vagy szabadok?” |
| **paradoxon** | ellentmondásnak látszó, mégis igaz állítás | „Ki a halálban is él…” |

:::tip Nem elég megnevezni!
Az érettségin az a jó válasz, amely **a hatást is megfogalmazza**: „A megszemélyesítés élővé, szinte szereplővé teszi az évszakot, így az elmúlás finom, váratlan érkezésként jelenik meg.”
:::`,
  examples: [`**Feladat:** Nevezd meg a szóképet: „*Párisba tegnap beszökött az Ősz.*” (Ady Endre)

**Megoldás:** Megszemélyesítés: az ősz emberként „beszökik”. Hatása: az elmúlás titokban, észrevétlenül érkezik meg a költő életébe.`],
  mistakes: '- Hasonlat és metafora keverése: ha van *mint/akár*, az hasonlat!\n- Metafora és metonímia keverése: a metafora **hasonlóságon**, a metonímia **érintkezésen** alapul.\n- Csak megnevezik az eszközt, a hatását nem írják le.',
  tip: 'Kérdések a felismeréshez: Van „mint”? → hasonlat. Él-e, ami nem él? → megszemélyesítés. Keveredik-e két érzék? → szinesztézia.',
  exam: 'Az irodalmi feladatlap és a műértelmező szövegalkotás alapja – szinte minden évben szerepel.',
  flash: [['Hasonlat', 'összevetés: mint, akár, -ként'], ['Metafora', 'azonosítás hasonlóság alapján'], ['Metonímia', 'névcsere érintkezés alapján (pl. „Petőfit olvasom”)'], ['Szinesztézia', 'különböző érzékterületek összekapcsolása'], ['Anafora', 'sor- vagy mondatkezdő ismétlés'], ['Alliteráció', 'azonos kezdőhangok egymás után']],
  q: [
    { id: 'mag-sti-01', st: 'szóképek', d: 1, type: 'mc', q: 'Milyen szókép található ebben a kifejezésben: „*sárga csönd*”?', opts: ['szinesztézia', 'hasonlat', 'metonímia', 'alliteráció'], a: 0,
      h: ['Melyik érzékszervünkkel érzékeljük a sárgát? És a csöndet?', 'Két különböző érzékterület kapcsolódik össze.'],
      steps: ['sárga: látás.', 'csönd: hallás.', 'Két érzékterület összekapcsolása → szinesztézia.'],
      exp: 'A látás (sárga) és a hallás (csönd) összekapcsolása szinesztézia.', simple: 'A csöndet nem lehet látni – a költő mégis színt ad neki. Ez a szinesztézia.',
      why: { 1: 'Nincs összevetés (mint, akár).', 2: 'A metonímia érintkezésen alapuló névcsere.', 3: 'Az alliteráció azonos kezdőhangot jelent (s – cs nem azonos).' }, pts: 2 },
    { id: 'mag-sti-02', st: 'szóképek', d: 2, type: 'mc', q: 'Melyik mondatban van **metonímia**?', opts: ['Egész délután Jókait olvastam.', 'A szél sírt az ablak alatt.', 'Szeme olyan, mint a tenger.', 'Az élet egy hosszú vonatút.'], a: 0,
      h: ['A metonímia érintkezésen alapul: pl. a szerző neve áll a művei helyett.', 'Melyik mondatban áll egy név valami vele összefüggő dolog helyett?'],
      steps: ['„Jókait olvastam” = Jókai műveit olvastam → a szerző neve a mű helyett: metonímia.', '„A szél sírt” – megszemélyesítés.', '„olyan, mint a tenger” – hasonlat.', '„Az élet egy vonatút” – metafora.'],
      exp: 'A szerző neve a művei helyett áll – ez érintkezésen alapuló névcsere: metonímia.', simple: 'Nem Jókai bácsit olvasod, hanem a könyveit. A név „helyettesíti” a könyvet.',
      why: { 1: 'Megszemélyesítés: a szél emberi cselekvést végez.', 2: 'Hasonlat (mint).', 3: 'Metafora (azonosítás hasonlóság alapján).' }, pts: 2 },
    { id: 'mag-sti-03', st: 'alakzatok', d: 2, type: 'mc', q: '„*Még nyílnak a völgyben a kerti virágok, / Még zöldel a nyárfa az ablak előtt…*” (Petőfi Sándor) Melyik alakzat figyelhető meg a sorok elején?', opts: ['anafora', 'alliteráció', 'paradoxon', 'fokozás'], a: 0,
      h: ['Nézd meg, melyik szó ismétlődik, és hol.', 'Sorkezdő ismétlés neve…'],
      steps: ['Mindkét sor a *Még* szóval kezdődik.', 'A sor eleji ismétlés neve: anafora.', 'Hatása: hangsúlyozza, hogy *még* tart a nyár – de ebben ott a mulandóság előérzete is.'],
      exp: 'A sorkezdő *Még* ismétlése anafora; kiemeli a „még tart, de már nem sokáig” érzést.', simple: 'Ana-fora: a sor „elején” ismétlődik valami.',
      why: { 1: 'Az alliteráció azonos kezdőhangot jelent egymás utáni szavakban.', 2: 'Nincs látszólagos ellentmondás.', 3: 'Nincs erősödő sor.' }, pts: 2 },
    { id: 'mag-sti-04', st: 'hatás', d: 2, type: 'mc', q: 'Melyik a legjobb **értelmezés** (nem csak megnevezés) a következő sorról: „*Párisba tegnap beszökött az Ősz.*”?', opts: ['A megszemélyesítés révén az ősz titokban, észrevétlenül érkező szereplővé válik – az elmúlás váratlanul jelenik meg a nyár közepén.', 'Ez egy megszemélyesítés.', 'A sorban alliteráció van.', 'A vers Párizsról szól, ezért leíró költemény.'], a: 0,
      h: ['A jó válasz megnevezi az eszközt ÉS a hatását.', 'Mit jelent a *beszökik* ige? Milyen hangulatot kelt?'],
      steps: ['Eszköz: megszemélyesítés (az ősz *beszökik*).', 'Hatás: a *szökik* titkos, váratlan mozgást jelent → az elmúlás, a halál előérzete észrevétlenül érkezik.'],
      exp: 'Az érettségin az eszköz megnevezése csak az első lépés – a pontot az értelmezés hozza.', simple: 'Ne csak mondd, mi az eszköz – mondd el, mit érzel tőle, és miért tette oda a költő!',
      why: { 1: 'Helyes megnevezés, de hiányzik az értelmezés – ez kevés.', 2: 'Nincs alliteráció a sorban.', 3: 'A vers nem Párizs leírása, hanem az elmúlás élményéről szól.' }, pts: 3 },
  ],
});

T.push({
  id: 'retorika', title: 'Retorika és érvelés', group: 'Stilisztika és retorika', prio: 1, w: 2, est: 40, prereq: ['kommunikacio'],
  need: 'A beszéd részei, az érv felépítése (állítás, indoklás, bizonyíték), érvtípusok, a meggyőzés eszközei; érvelési hibák.',
  sum: '- Beszéd részei: bevezetés – tárgyalás (elbeszélés, bizonyítás, cáfolás) – befejezés.\n- Érv = állítás + indoklás + bizonyíték/példa.\n- Érvtípusok: tényekre, tapasztalatra, tekintélyre, példára, logikára épülő.\n- Meggyőzés: logosz (értelem), éthosz (hitelesség), pátosz (érzelem).',
  lesson: `## A beszéd felépítése (klasszikus retorika)
1. **Bevezetés:** figyelemfelkeltés, a téma megjelölése.
2. **Tárgyalás:** elbeszélés (a helyzet bemutatása), **bizonyítás** (saját érvek), **cáfolás** (ellenérvek gyengítése).
3. **Befejezés:** összegzés, felhívás.

## Az érv felépítése
**Állítás** → **indoklás** (miért?) → **bizonyíték, példa**.
:::ex Példa
*Állítás:* A rendszeres olvasás fejleszti a szókincset.
*Indoklás:* Olvasás közben olyan szavakkal találkozunk, amelyeket a hétköznapi beszédben ritkán használunk.
*Példa:* Egy regényben természetesen tanuljuk meg például a *hömpölyög* vagy *kacskaringós* szavakat.
:::

## Érvtípusok
- **tényekre, adatokra épülő** érv
- **tapasztalati** érv (saját vagy közös élmény)
- **tekintélyi** érv (szakértő, híres ember véleménye)
- **példára épülő** érv
- **logikai** érv (ok–okozat, következtetés)

## A meggyőzés három útja
**logosz** – észérvek; **éthosz** – a beszélő hitelessége; **pátosz** – érzelmekre hatás.

:::warn Érvelési hibák
- **általánosítás**: „Mindenki ezt csinálja.”
- **személyeskedés**: a vitapartnert támadjuk az érve helyett.
- **hamis dilemma**: csak két lehetőséget kínálunk, holott több van.
:::`,
  examples: [`**Feladat:** Milyen érvtípus? „Egy orvos szerint a napi 8 óra alvás javítja a koncentrációt.”

**Megoldás:** Tekintélyi érv (szakértő véleményére hivatkozik).`],
  mistakes: '- Csak állítást írnak, indoklás és példa nélkül.\n- A személyeskedést érvnek tekintik.',
  tip: 'Minden érvhez kérdezd meg: „Miért? Honnan tudom?” – ha van rá válasz a szövegben, erős az érv.',
  exam: 'A szövegértési feladatokban gyakran kell érvet, ellenérvet azonosítani; a szóbelin is szerepel.',
  flash: [['Az érv három eleme', 'állítás, indoklás, bizonyíték/példa'], ['Pátosz', 'érzelmekre ható meggyőzés'], ['Éthosz', 'a beszélő hitelessége'], ['Személyeskedés', 'érvelési hiba: a személyt támadja az érv helyett']],
  q: [
    { id: 'mag-ret-01', st: 'érvtípus', d: 1, type: 'mc', q: '„*Tavaly, amikor minden nap gyakoroltam, sokkal jobban ment a matek.*” Milyen érvtípus ez?', opts: ['tapasztalati érv', 'tekintélyi érv', 'statisztikai érv', 'személyeskedés'], a: 0,
      h: ['Kinek a tapasztalatára hivatkozik a beszélő?', 'Saját élmény → …'],
      steps: ['A beszélő saját élményére hivatkozik.', 'Ez tapasztalati érv.'],
      exp: 'Saját élményre épülő érv: tapasztalati érv.', simple: 'Ha valaki azt mondja: „én kipróbáltam”, az tapasztalati érv.',
      why: { 1: 'Nincs szakértőre vagy híres emberre hivatkozás.', 2: 'Nincsenek adatok, számok.', 3: 'Nem támad senkit.' }, pts: 2 },
    { id: 'mag-ret-02', st: 'érvelési hiba', d: 2, type: 'mc', q: 'Melyik mondat tartalmaz **érvelési hibát**?', opts: ['Úgysem érdemes rá hallgatni, hiszen még autót sem tud vezetni.', 'A kutatás szerint a diákok 60%-a reggel fáradt.', 'Ha korábban fekszem le, kipihentebb leszek.', 'Szerintem a könyvtár hasznos, mert csendes tanulóhelyet kínál.'], a: 0,
      h: ['Keresd azt a mondatot, amely nem az érvet, hanem a személyt támadja!', 'Van-e köze az autóvezetésnek a vita tárgyához?'],
      steps: ['Az első mondat nem az álláspontot cáfolja, hanem az illető egy (nem kapcsolódó) tulajdonságát támadja.', 'Ez személyeskedés – érvelési hiba.'],
      exp: 'A személyeskedés nem érv: az, hogy valaki nem tud vezetni, nem cáfolja a véleményét.', simple: 'Ha valaki a másik embert szidja ahelyett, hogy a gondolatával vitatkozna, az hibás érvelés.',
      why: { 1: 'Adatra épülő érv – nem hibás.', 2: 'Logikai (ok–okozati) érv.', 3: 'Helyes érv: állítás + indoklás.' }, pts: 2 },
  ],
});

// ============ IRODALMI ALAPOK ============
T.push({
  id: 'irodalom-alap', title: 'Irodalmi alapfogalmak: műnemek, műfajok, verstan', group: 'Irodalmi alapok', prio: 1, w: 3, est: 55, prereq: [],
  need: 'A három műnem (líra, epika, dráma), a legfontosabb műfajok, a verselés rendszerei (időmértékes, ütemhangsúlyos), a rímfajták, a lírai én, a beszédhelyzet.',
  sum: '- Líra: érzelmek, gondolatok közvetlen kifejezése (dal, óda, elégia, epigramma).\n- Epika: történetet mesél el elbeszélő (regény, novella, elbeszélő költemény, eposz).\n- Dráma: párbeszédekben, színpadra szánva (tragédia, komédia, színmű).\n- Ballada: „tragédia dalban elbeszélve” (Gyulai Pál) – mindhárom műnem jegyeit hordozza.\n- Időmértékes verselés: hosszú és rövid szótagok; ütemhangsúlyos: hangsúlyos ütemek.\n- Rímek: páros (aabb), keresztrím (abab), ölelkező (abba), bokorrím (aaaa), félrím (xaxa).',
  lesson: `## A három műnem
| Műnem | Lényege | Műfajok |
|---|---|---|
| **líra** | érzések, gondolatok, hangulatok közvetlen kifejezése; a lírai én szól | dal, óda, himnusz, elégia, epigramma, ars poetica |
| **epika** | történet, amelyet egy elbeszélő mond el | eposz, regény, novella, elbeszélő költemény, mese, monda |
| **dráma** | szereplők párbeszéde, cselekmény; színpadra szánt | tragédia, komédia, színmű |

**Ballada:** kevert műfaj – lírai (versforma, hangulat), epikus (történet), drámai (párbeszéd, sűrített cselekmény). Gyulai Pál meghatározása: „*tragédia dalban elbeszélve*”. A magyar ballada mestere **Arany János**.

## Fontos lírai műfajok
- **óda:** magasztos tárgyú, ünnepélyes hangú vers.
- **elégia:** a veszteség, elmúlás feletti fájdalmas, mérsékelt hangú vers.
- **epigramma:** rövid, tömör, gyakran csattanós vers (eredetileg disztichonban).
- **ars poetica:** a költészetről, a költő szerepéről szóló vers.

## Verstan
**Időmértékes verselés:** hosszú (–) és rövid (U) szótagok szabályos váltakozása. Egy szótag hosszú, ha hosszú a magánhangzója, vagy ha a magánhangzó után legalább két mássalhangzó következik.
| Versláb | Képlet |
|---|---|
| jambus | U – |
| trochaeus | – U |
| daktilus | – U U |
| spondeus | – – |
- **hexameter:** hat verslábas sor (daktilusok és spondeusok); **pentameter**: ötmértékű sor; **disztichon** = hexameter + pentameter.

**Ütemhangsúlyos (magyaros) verselés:** a sorok hangsúlyos szótaggal kezdődő ütemekre tagolódnak. Pl. **felező tizenkettes**: 6 | 6 szótag (*Toldi*).

## Rímképletek
páros rím: **aabb** · keresztrím: **abab** · ölelkező rím: **abba** · bokorrím: **aaaa** · félrím: **xaxa**

## Lírai én és beszédhelyzet
A versben megszólaló hang a **lírai én** (nem feltétlenül azonos a költővel!). Beszédhelyzet: ki beszél, kihez, milyen helyzetben (pl. megszólítás, monológ, párbeszéd).`,
  examples: [`**Feladat:** Milyen rímképletű ez a versszak?
:::poem
Még nyílnak a völgyben a kerti virágok,
Még zöldel a nyárfa az ablak előtt,
De látod amottan a téli világot?
Már hó takará el a bérci tetőt.
:::
**Megoldás:** virágok – világot (a), előtt – tetőt (b): **keresztrím (abab)**.`],
  mistakes: '- A lírai ént automatikusan a költővel azonosítják.\n- Időmértékes verselésnél elfelejtik, hogy a két mássalhangzó előtti rövid magánhangzós szótag is hosszú.\n- A ballada műnemét csak epikának tekintik.',
  tip: 'Rímképlet: a sorvégekhez írj betűket (a, b, c…) – ugyanaz a betű, ha rímelnek.',
  exam: 'Az irodalmi feladatlap rendszeresen kérdez műnemet, műfajt, versformát, rímképletet.',
  flash: [['Ballada (Gyulai Pál)', '„tragédia dalban elbeszélve”'], ['Jambus', 'U – (rövid–hosszú)'], ['Daktilus', '– U U'], ['Disztichon', 'hexameter + pentameter'], ['Keresztrím', 'abab'], ['Elégia', 'a veszteség feletti fájdalmas, mérsékelt hangú vers']],
  q: [
    { id: 'mag-ia-01', st: 'műnemek', d: 1, type: 'mc', q: 'Melyik műfaj tartozik az **epika** műnemébe?', opts: ['novella', 'óda', 'epigramma', 'tragédia'], a: 0,
      h: ['Az epika történetet mesél el egy elbeszélő.', 'Melyik műfajban van elbeszélő és cselekmény?'],
      steps: ['novella: rövid prózai elbeszélés → epika.', 'óda, epigramma → líra.', 'tragédia → dráma.'],
      exp: 'A novella rövid, epikus műfaj.', simple: 'Ha valaki egy történetet mesél el neked – az epika.',
      why: { 1: 'Az óda lírai műfaj.', 2: 'Az epigramma lírai műfaj.', 3: 'A tragédia drámai műfaj.' }, pts: 2 },
    { id: 'mag-ia-02', st: 'rím', d: 1, type: 'mc', q: 'Milyen rímképletű az a versszak, amelynek sorvégei: *ház – kert – száz – hegy* (a *ház* és *száz* rímel)?', opts: ['abac', 'aabb (páros rím)', 'abba (ölelkező rím)', 'aaaa (bokorrím)'], a: 0,
      h: ['Írj betűt minden sorvég mellé!', 'ház (a), kert (b), száz (a), hegy (c)'],
      steps: ['ház – a, kert – b, száz – a, hegy – c.', 'Csak az 1. és a 3. sor rímel: ez a b a c.'],
      exp: 'Csak az 1. és a 3. sor rímel – ez nem tiszta keresztrím (ahhoz a 2. és a 4. sornak is rímelnie kellene).', simple: 'Ha csak két sor rímel, jelöld meg őket ugyanazzal a betűvel, a többit új betűkkel.',
      why: { 1: 'Páros rímnél az 1–2. és a 3–4. sor rímelne.', 2: 'Ölelkező rímnél az 1–4. és a 2–3. sor rímelne.', 3: 'Bokorrímnél mind a négy sor rímelne.' }, pts: 2 },
    { id: 'mag-ia-03', st: 'ballada', d: 1, type: 'tf', q: 'Igaz vagy hamis? A ballada a líra, az epika és a dráma jegyeit is magában hordozza.', a: 0,
      h: ['Gyulai Pál szerint a ballada „tragédia dalban elbeszélve”.', 'Tragédia → dráma, dal → líra, elbeszélve → epika.'],
      steps: ['Lírai: versforma, hangulat.', 'Epikus: történetet mesél el.', 'Drámai: párbeszédek, sűrített, tragikus cselekmény.'],
      exp: 'A ballada mindhárom műnem jegyeit egyesíti – ezért „műnemek határán álló” műfaj.', simple: 'A ballada olyan, mint egy rövid, versben elmondott tragikus film.', pts: 2 },
    { id: 'mag-ia-04', st: 'verstan', d: 2, type: 'mc', q: 'Melyik versláb képlete **– U U** (egy hosszú, két rövid szótag)?', opts: ['daktilus', 'jambus', 'trochaeus', 'spondeus'], a: 0,
      h: ['A daktilus a görög „ujj” szóból jön: egy hosszú ujjperc és két rövid.', 'Jambus: U –; trochaeus: – U; spondeus: – –.'],
      steps: ['daktilus: – U U ✓', 'jambus: U –', 'trochaeus: – U', 'spondeus: – –'],
      exp: 'A daktilus egy hosszú és két rövid szótagból áll.', simple: 'Nézd meg az ujjadat: egy hosszú és két rövid perc – daktilus.',
      why: { 1: 'A jambus: rövid–hosszú.', 2: 'A trochaeus: hosszú–rövid.', 3: 'A spondeus: két hosszú.' }, pts: 2 },
  ],
});

// ============ ÉLETMŰVEK ÉS SZERZŐK ============
T.push({
  id: 'petofi', title: 'Petőfi Sándor', group: 'Szerzők és életművek', prio: 1, w: 3, est: 55, prereq: ['irodalom-alap', 'stilus'],
  sources: [MEK, DIA],
  need: 'Petőfi életútja, költészetének fő témái (népiesség, tájköltészet, szerelmi líra, forradalmi költészet, a költő szerepe), a legfontosabb művek.',
  sum: '- Élt: 1823–1849 (Kiskőrös – Segesvár/Fehéregyháza).\n- Népiesség: *János vitéz* (1844–1845), népdalszerű versek.\n- Tájköltészet: *Az alföld* (1844), *A Tisza* (1847).\n- Szerelmi líra: Szendrey Júlia – *Szeptember végén* (1847).\n- Látomásos, forradalmi versek: *Egy gondolat bánt engemet…* (1846), *Nemzeti dal* (1848).\n- Ars poetica: *A XIX. század költői* (1847).',
  lesson: `## Életút röviden
**Petőfi Sándor** 1823. január 1-jén született Kiskőrösön. Vándorszínész, katona, diák volt, majd 1844-ben Pesten Vörösmarty támogatásával jelent meg első kötete. 1847-ben feleségül vette **Szendrey Júliát**. **1848. március 15-én** ő szavalta el a *Nemzeti dal*t. A szabadságharcban Bem tábornok segédtisztje volt; **1849. július 31-én** a segesvári (fehéregyházi) csatában tűnt el, valószínűleg ott halt meg.

## A költészet fő területei
| Terület | Jellemzők | Példák |
|---|---|---|
| **népiesség** | népdalszerű forma, egyszerű nyelv, népi hősök | *János vitéz* (elbeszélő költemény), *A helység kalapácsa* |
| **tájköltészet** | az Alföld felfedezése mint költői téma, a táj és a szabadság összekapcsolása | *Az alföld* (1844), *A puszta, télen*, *A Tisza* (1847) |
| **szerelmi líra** | Júlia-versek: szerelem, házasság, halálfélelem | *Szeptember végén* (1847), *Minek nevezzelek?* |
| **forradalmi, látomásos líra** | a világszabadság eszméje, áldozatvállalás | *Egy gondolat bánt engemet…* (1846), *Nemzeti dal* (1848) |
| **ars poetica** | a költő feladata: a nép vezetése | *A XIX. század költői* (1847) |

:::poem Szabadság, szerelem! (1847)
Szabadság, szerelem!
E kettő kell nekem.
Szerelmemért föláldozom
Az életet,
Szabadságért föláldozom
Szerelmemet.
:::
Ez a rövid vers Petőfi értékrendjének összefoglalása: **a szabadság a legfőbb érték**.

## Szeptember végén (1847) – mintaelemzés vázlata
:::poem Az első versszak
Még nyílnak a völgyben a kerti virágok,
Még zöldel a nyárfa az ablak előtt,
De látod amottan a téli világot?
Már hó takará el a bérci tetőt.
Még ifjú szivemben a lángsugarú nyár
S még benne virít az egész kikelet,
De íme sötét hajam őszbe vegyül már,
A tél dere már megüté fejemet.
:::
- **Keletkezés:** 1847 szeptemberében, a koltói mézesheteken.
- **Szerkezet:** tájkép → a természet és az emberi élet párhuzama (nyár–tél = ifjúság–öregség) → kérdések a feleséghez (elfelejt-e halála után?) → túlvilági látomás és örök hűség.
- **Eszközök:** ellentét (*még* ↔ *már*), anafora, időszimbolika (évszakok = életszakaszok), megszólítás, retorikai kérdések.
- **Fő gondolat:** a boldogság pillanatában is jelen van a mulandóság tudata; a szerelem a halálon túl is tart.`,
  examples: [`**Feladat:** Milyen ellentét szervezi a *Szeptember végén* első versszakát?

**Megoldás:** A *még* és a *már* szavak ellentéte: a völgyben **még** nyár van (virágok, zöld nyárfa), a hegytetőn **már** tél (hó). Ugyanez a beszélő életében: szívében még ifjúság, de haja már őszül. A táj és az emberi élet párhuzamba kerül.`],
  mistakes: '- A *János vitéz*t versnek (lírának) tekintik – elbeszélő költemény (epika).\n- A *Nemzeti dal*t 1849-re teszik – 1848. március 15.\n- A *Szeptember végén*t csak szerelmes versnek értelmezik, a halál- és mulandóságtémát kihagyják.',
  tip: 'Petőfi-kulcsszavak: népiesség, Alföld, Júlia, szabadság, világszabadság, a költő mint népvezér.',
  exam: 'Petőfi életműve az érettségi kiemelt témái közé tartozik; versei rendszeresen szerepelnek az irodalmi feladatlapon és a szóbeli tételekben.',
  flash: [['Petőfi születése és halála', '1823. jan. 1., Kiskőrös – 1849. júl. 31., Segesvár (Fehéregyháza)'], ['Szeptember végén', '1847, Koltó; szerelem és mulandóság'], ['Nemzeti dal', '1848. március 15.'], ['A XIX. század költői', 'ars poetica: a költő a nép vezére'], ['Az alföld', 'tájköltészet, 1844']],
  q: [
    { id: 'mag-pet-01', st: 'életrajz', d: 1, type: 'mc', q: 'Melyik évben született a *Szeptember végén* című vers?', opts: ['1847', '1844', '1848', '1849'], a: 0,
      h: ['A verset a mézeshetek alatt írta, Koltón.', 'Petőfi és Szendrey Júlia 1847 szeptemberében házasodott össze.'],
      steps: ['Házasság: 1847. szeptember.', 'A vers a koltói mézeshetek idején keletkezett: 1847.'],
      exp: 'A *Szeptember végén* 1847 szeptemberében, a koltói mézeshetek alatt keletkezett.', simple: 'Esküvő 1847 szeptember → a vers címe is szeptember → 1847.',
      why: { 1: '1844-ben jelent meg első kötete; ekkor még nem ismerte Júliát.', 2: '1848 a forradalom éve.', 3: '1849-ben halt meg.' }, pts: 2 },
    { id: 'mag-pet-02', st: 'művek', d: 1, type: 'match', q: 'Párosítsd a Petőfi-műveket a költészete területeivel!', pairs: [['Az alföld', 'tájköltészet'], ['Szeptember végén', 'szerelmi líra'], ['A XIX. század költői', 'ars poetica'], ['János vitéz', 'népies elbeszélő költemény']],
      h: ['Melyik szól tájról? Melyik a feleségéhez? Melyik a költők feladatáról?', 'A János vitéz egy történet – epika.'],
      steps: ['Az alföld – a szülőföld tája.', 'Szeptember végén – Júliához szól.', 'A XIX. század költői – a költő szerepéről.', 'János vitéz – elbeszélő költemény népi hőssel.'],
      exp: 'Petőfi életművének fő területei: táj, szerelem, ars poetica, népiesség, forradalom.', simple: 'Kérdezd meg minden címnél: miről szól? táj? szerelem? költészet? történet?', pts: 4 },
    { id: 'mag-pet-03', st: 'értelmezés', d: 2, type: 'mc', q: 'Mit fejez ki a *Szabadság, szerelem!* című epigramma?', opts: ['A szabadság a legfőbb érték, ezért a szerelmet is feláldozná érte.', 'A szerelem fontosabb a szabadságnál.', 'A költő nem tud választani a két érték között.', 'A szabadság és a szerelem összeegyeztethetetlen.'], a: 0,
      h: ['Nézd meg a sorrendet: miért áldozza fel az életet, és miért a szerelmet?', '„Szabadságért föláldozom / Szerelmemet.”'],
      steps: ['Szerelemért feláldozza az életét → a szerelem az életnél fontosabb.', 'Szabadságért feláldozza a szerelmét → a szabadság a szerelemnél is fontosabb.', 'Értékrend: élet < szerelem < szabadság.'],
      exp: 'A vers értékhierarchiát állít fel: élet < szerelem < szabadság.', simple: 'Olyan, mint egy dobogó: harmadik az élet, második a szerelem, első a szabadság.',
      why: { 1: 'Épp fordítva: a szerelmet áldozná fel a szabadságért.', 2: 'Egyértelműen választ.', 3: 'Mindkettő „kell neki” – nem mondja, hogy összeegyeztethetetlenek, csak rangsorolja őket.' }, pts: 3 },
  ],
});

T.push({
  id: 'arany', title: 'Arany János', group: 'Szerzők és életművek', prio: 1, w: 3, est: 55, prereq: ['irodalom-alap'],
  sources: [MEK, DIA],
  need: 'Arany életútja, a *Toldi*, a balladák (típusai, a balladai homály), az *Őszikék*; a legfontosabb művek és jellemzőik.',
  sum: '- Élt: 1817–1882 (Nagyszalonta – Budapest).\n- *Toldi* (1846): a Kisfaludy Társaság pályázatán nyert; barátság Petőfivel.\n- Balladák: nagykőrösi évek (1850-es évek): *Ágnes asszony* (1853), *Szondi két apródja* (1856), *A walesi bárdok* (1857).\n- *Őszikék* (1877): kései versek, pl. *Epilógus*, *Tetemre hívás*.\n- Balladai homály: elhallgatás, sejtetés, kihagyás.',
  lesson: `## Életút röviden
**Arany János** 1817-ben született Nagyszalontán. Jegyzőként dolgozott, amikor a **Kisfaludy Társaság** pályázatára megírta a *Toldi*t (1846), amely díjat nyert, és amelynek nyomán **Petőfi Sándor** barátjává vált. A szabadságharc bukása után Nagykőrösön tanított (1851–1860); ekkor írta nagy balladáinak egy részét. Később Pesten a Kisfaludy Társaság, majd a Magyar Tudományos Akadémia titkára lett. Kései verseit az *Őszikék* (1877) foglalja össze. 1882-ben hunyt el.

## Toldi (1846)
Elbeszélő költemény **felező tizenkettes** sorokban, páros rímmel. Toldi Miklós, a hatalmas erejű parasztlegény útja a királyi udvarig: erő, becsület, testvéri viszály (György), anyai szeretet, megbocsátás.

## A balladák
| Ballada | Év | Téma |
|---|---|---|
| *Ágnes asszony* | 1853 | bűn és bűnhődés, a lelkiismeret kínja (megőrülés) |
| *Szondi két apródja* | 1856 | hűség a hősi halált halt urukhoz, a csábítás elutasítása |
| *A walesi bárdok* | 1857 | zsarnokság és a költői helytállás; a bárdok nem dicsőítik a hódítót |
| *Tetemre hívás* | 1877 | bűn és bűnhődés, ősi ítélkezési szokás |

**Balladai homály:** a történet egyes részeit a költő elhallgatja, csak sejteti – az olvasónak kell kitalálnia, mi történt. **Szaggatott előadásmód**, párbeszédek, ismétlődő refrén.

:::poem A walesi bárdok – kezdősorok
Edward király, angol király
Léptet fakó lován:
Hadd látom, úgymond, mennyit ér
A velszi tartomány.
:::
*A walesi bárdok* **allegorikus** olvasata: a hódító angol király és a meghódított Wales viszonya a szabadságharc utáni Magyarország helyzetére utal, a bárdok helytállása pedig a költői hűség példája.

## Őszikék (1877)
Kései, személyes hangú versek és balladák: öregség, számvetés, magány. *Epilógus*: összegzés, keserű életmérleg.`,
  examples: [`**Feladat:** Mit jelent a „balladai homály”? Mutasd be egy példán!

**Megoldás:** A balladai homály az elhallgatás, kihagyás technikája: a költő nem mondja ki, mi történt, az olvasónak kell kikövetkeztetnie. Az *Ágnes asszony*ban nem tudjuk meg pontosan, hogyan halt meg a férj – csak sejtjük Ágnes bűnét a véres lepedőből és a lelkiismeret-furdalásából.`],
  mistakes: '- A *Toldi*t balladának tartják – elbeszélő költemény.\n- A *walesi bárdok*at csak történelmi elbeszélésként olvassák, az allegóriát kihagyják.',
  tip: 'Arany-kulcsszavak: Toldi, ballada, balladai homály, Nagykőrös, bűn és bűnhődés, Őszikék, Kisfaludy Társaság.',
  exam: 'Arany életműve a kiemelt témák között szerepel; balladáinak elemzése gyakori feladat.',
  flash: [['Arany János élete', '1817–1882, Nagyszalonta'], ['Toldi', '1846, felező tizenkettes, Kisfaludy Társaság pályadíja'], ['A walesi bárdok', '1857, allegorikus ballada'], ['Balladai homály', 'elhallgatás, sejtetés a történetmondásban'], ['Őszikék', '1877, kései versek']],
  q: [
    { id: 'mag-ara-01', st: 'művek', d: 1, type: 'mc', q: 'Melyik Arany-mű NEM ballada?', opts: ['Toldi', 'Ágnes asszony', 'A walesi bárdok', 'Szondi két apródja'], a: 0,
      h: ['Az egyik mű hosszú, több énekből álló történet.', 'Melyik nyerte meg a Kisfaludy Társaság pályázatát?'],
      steps: ['A *Toldi* tizenkét énekből álló elbeszélő költemény.', 'A többi ballada.'],
      exp: 'A *Toldi* elbeszélő költemény, nem ballada.', simple: 'A ballada rövid és tragikus; a Toldi hosszú és jó véget ér.',
      why: { 1: 'Ballada (1853).', 2: 'Ballada (1857).', 3: 'Ballada (1856).' }, pts: 2 },
    { id: 'mag-ara-02', st: 'értelmezés', d: 2, type: 'mc', q: 'Mi *A walesi bárdok* allegorikus jelentése a keletkezés korában?', opts: ['A zsarnoki hatalommal szembeni költői helytállás – utalás a szabadságharc utáni magyar helyzetre', 'Egy angol király dicsőítése', 'A walesi táj szépségének bemutatása', 'Egy szerelmi tragédia'], a: 0,
      h: ['1857-ben keletkezett, a szabadságharc leverése után.', 'Kik a bárdok, és mit nem hajlandók megtenni?'],
      steps: ['Edward király meghódította Walest – mint az uralkodóház a levert Magyarországot.', 'A bárdok nem dicsőítik a zsarnokot, inkább vállalják a halált.', 'Üzenet: a költőnek hűnek kell maradnia népéhez.'],
      exp: 'A ballada a hódító hatalommal szembeni erkölcsi ellenállást mutatja be – a kortársak a saját helyzetükre ismertek benne.', simple: 'A bárdok olyanok, mint a magyar költők az elnyomás idején: nem írnak dicsőítő verset a hódítónak.',
      why: { 1: 'Épp az ellenkezője: a bárdok nem dicsőítik.', 2: 'A táj nem központi téma.', 3: 'Nincs benne szerelmi szál.' }, pts: 3 },
  ],
});

T.push({
  id: 'ady', title: 'Ady Endre', group: 'Szerzők és életművek', prio: 1, w: 3, est: 55, prereq: ['stilus', 'irodalom-alap'],
  sources: [MEK, DIA],
  need: 'Ady életútja, az *Új versek* jelentősége, a Nyugat; költészetének fő témái (magyarság, szerelem – Léda és Csinszka, Isten, halál, háború) és a szimbolizmus.',
  sum: '- Élt: 1877–1919 (Érmindszent – Budapest).\n- *Új versek* (1906): a modern magyar líra kezdete.\n- A *Nyugat* (1908-tól) legnagyobb hatású költője.\n- Léda-versek (*Lédával a bálban*), Csinszka-versek (*Őrizem a szemed*).\n- Magyarság-versek: *Góg és Magóg fia vagyok én*, *A Hortobágy poétája*.\n- Szimbolizmus: jelképek, hangulat, sejtetés.',
  lesson: `## Életút röviden
**Ady Endre** 1877-ben született Érmindszenten. Újságíró volt Nagyváradon, ahol megismerte **Diósy Ödönnét (Brüll Adél)**, akit verseiben **Lédá**nak nevezett. Vele járt Párizsban, amely a modern művészet élményét jelentette számára. 1906-ban jelent meg az *Új versek*, amely heves vitákat váltott ki. 1908-tól a **Nyugat** folyóirat vezető költője lett. 1915-ben feleségül vette Boncza Bertát (**Csinszka**). Az első világháborút ellenezte. 1919 januárjában halt meg Budapesten.

## A költészet fő témái
| Téma | Jellemzők | Példák |
|---|---|---|
| **magyarság** | a „magyar Ugar” elmaradottsága, a költő magányos küzdelme | *Góg és Magóg fia vagyok én*, *A Hortobágy poétája* |
| **szerelem** | Léda: küzdelmes, démoni szerelem; Csinszka: megnyugvás, menedék | *Lédával a bálban*, *Elbocsátó, szép üzenet*, *Őrizem a szemed* |
| **halál, elmúlás** | szimbolikus halál-képek | *Párisban járt az ősz* |
| **Isten-keresés** | kétely és vágy a hitre | istenes versek |
| **háború** | humanizmus, a világháború elleni tiltakozás | *Az eltévedt lovas* |

## Szimbolizmus
A szimbolista vers **jelképekkel** dolgozik: a kép több jelentést hordoz, hangulatot teremt, sejtet. Ady jellegzetes szimbólumai: az **ugar**, a **Hortobágy**, az **ősz**, a **lovas**.

:::poem Párisban járt az ősz (1906) – első versszak
Párisba tegnap beszökött az Ősz.
Szent Mihály útján suhant nesztelen,
Kánikulában, halk lombok alatt
S találkozott velem.
:::
Az **ősz** itt az elmúlás, a halál szimbóluma, amely a nyár (élet) közepén váratlanul megjelenik. A megszemélyesítés (*beszökött*, *suhant*) titokzatossá teszi a találkozást.`,
  examples: [`**Feladat:** Miért nevezik az *Új versek*et a modern magyar líra kezdetének?

**Megoldás:** Mert új témákat (nagyvárosi élmény, a magyar elmaradottság kritikája, démoni szerelem) új formában, szimbolista eszközökkel jelenített meg; a magyar költészetben szokatlan hangvétele (öntudatos, lázadó) éles vitákat váltott ki.`],
  mistakes: '- Lédát és Csinszkát összekeverik: Léda – Brüll Adél (Diósy Ödönné); Csinszka – Boncza Berta, a felesége.\n- A szimbólumot egyetlen jelentésre szűkítik.',
  tip: 'Ady-kulcsszavak: Új versek, Nyugat, Léda, Csinszka, ugar, szimbolizmus, magyarság-versek.',
  exam: 'Ady életműve kiemelt téma; versei gyakran szerepelnek műelemzési feladatként.',
  flash: [['Ady Endre élete', '1877–1919, Érmindszent'], ['Új versek', '1906, a modern magyar líra kezdete'], ['Léda', 'Diósy Ödönné Brüll Adél'], ['Csinszka', 'Boncza Berta, Ady felesége (1915)'], ['Szimbólum', 'jelkép, amely több jelentést hordoz']],
  q: [
    { id: 'mag-ady-01', st: 'életrajz', d: 1, type: 'mc', q: 'Melyik kötet jelent meg 1906-ban, és lett a modern magyar líra nyitánya?', opts: ['Új versek', 'Számadás', 'Tiszta szívvel', 'Őszikék'], a: 0,
      h: ['A címe is az újdonságra utal.', 'Ady kötete.'],
      steps: ['Ady Endre: *Új versek* (1906).'],
      exp: 'Az *Új versek* (1906) Ady harmadik, de első igazán jelentős kötete.', simple: 'A cím maga mondja: új versek, új korszak.',
      why: { 1: 'Kosztolányi kései kötete (1935).', 2: 'József Attila-kötet címe (1925 körüli versből).', 3: 'Arany János kései versei (1877).' }, pts: 2 },
    { id: 'mag-ady-02', st: 'szimbólum', d: 2, type: 'mc', q: 'Mit jelképez az **ősz** a *Párisban járt az ősz* című versben?', opts: ['az elmúlást, a halál közelségét', 'a szüretet és a bőséget', 'Párizs városát', 'a tanév kezdetét'], a: 0,
      h: ['A vers második versszakában a beszélő „arról” énekel, „hogy meghalok”.', 'Az ősz a nyár közepén jelenik meg: mit jelenthet ez egy életben?'],
      steps: ['Az ősz évszakként a természet elmúlásának ideje.', 'A versben a beszélő halálra gondol („Arról, hogy meghalok”).', 'Az ősz tehát az elmúlás, a halál szimbóluma.'],
      exp: 'Az ősz a szimbolista versben az elmúlás jelképe; a kánikula közepén megjelenő ősz a fiatal életbe betörő halálsejtelmet jelenti.', simple: 'Az ősz az az évszak, amikor minden elmúlik. A költő érzi: az ő élete is elmúlik egyszer.',
      why: { 1: 'A versben nincs szó szüretről.', 2: 'Párizs a helyszín, nem a jelkép.', 3: 'Ez a vers világától teljesen idegen.' }, pts: 3 },
  ],
});

T.push({
  id: 'babits', title: 'Babits Mihály', group: 'Szerzők és életművek', prio: 1, w: 2, est: 45, prereq: ['irodalom-alap'],
  sources: [MEK, DIA],
  need: 'Babits életútja, szerepe a Nyugatban, a *Jónás könyve*, az ars poeticák (*A lírikus epilógja*), a műveltség és az erkölcsi felelősség költészete.',
  sum: '- Élt: 1883–1941 (Szekszárd – Budapest).\n- A Nyugat első nemzedékének tagja, 1929-től a folyóirat szerkesztője.\n- *A lírikus epilógja*: a költő bezártsága saját énjébe.\n- *Jónás könyve* (1938): a prófétai küldetés és az erkölcsi felelősség – „vétkesek közt cinkos, aki néma”.\n- Fordító: Dante *Isteni színjáték*.',
  lesson: `## Életút röviden
**Babits Mihály** 1883-ban született Szekszárdon. Tanárként dolgozott, majd a **Nyugat** első nemzedékének egyik vezető alakja lett; **1929-től haláláig a folyóirat szerkesztője** (eleinte Móricz Zsigmonddal együtt). A Baumgarten-díj kurátoraként is meghatározó volt az irodalmi életben. Lefordította Dante *Isteni színjáték*át. Élete utolsó éveiben gégerákban szenvedett; 1941-ben halt meg.

## Fontos művek
| Mű | Téma |
|---|---|
| *A lírikus epilógja* | ars poetica: a költő nem tud kilépni saját énjéből („Csak én birok versemnek hőse lenni”) |
| *Esti kérdés* (1909) | filozofikus vers az élet értelméről |
| *Húsvét előtt* (1916) | háborúellenes, békevágy |
| *Jónás könyve* (1938) | a prófétai küldetés vállalása, a hallgatás bűne |

:::poem A lírikus epilógja – első versszak
Csak én birok versemnek hőse lenni,
első s utolsó mindenik dalomban:
a mindenséget vágyom versbe venni,
de még tovább magamnál nem jutottam.
:::
A versszak ellentétre épül: a költő a **mindenséget** akarja megragadni, de csak **önmagáig** jut el – ez a lírai én bezártságának élménye.

## Jónás könyve (1938)
A bibliai Jónás történetének újraírása. Jónás menekül a prófétai küldetés elől, de végül vállalja. A mű egyik legtöbbet idézett gondolata: „**vétkesek közt cinkos, aki néma**” – a hallgatás is bűn, ha igazságtalanság történik. A mű Babits saját helyzetére is utal: a betegsége idején is vállalnia kell a szót.`,
  examples: [`**Feladat:** Milyen ellentét szervezi *A lírikus epilógja* első versszakát?

**Megoldás:** A *mindenség* és az *én* ellentéte: a költő mindent versbe szeretne venni, de csak saját magáról tud írni.`],
  mistakes: '- A *Jónás könyvé*t csak bibliai történetként értelmezik, az erkölcsi üzenetet kihagyják.\n- Babitsot összekeverik Adyval mint „a Nyugat szerkesztőjével” – Babits volt a szerkesztő (1929-től).',
  tip: 'Babits-kulcsszavak: Nyugat-szerkesztő, műveltség, ars poetica, Jónás, prófétaság, erkölcsi felelősség.',
  exam: 'Babits életműve kiemelt téma; a *Jónás könyve* és ars poeticái gyakori elemzési tárgyak.',
  flash: [['Babits Mihály élete', '1883–1941, Szekszárd'], ['Jónás könyve', '1938; „vétkesek közt cinkos, aki néma”'], ['A lírikus epilógja', 'ars poetica: a lírai én bezártsága'], ['Babits és a Nyugat', '1929-től a folyóirat szerkesztője']],
  q: [
    { id: 'mag-bab-01', st: 'idézet', d: 1, type: 'mc', q: 'Melyik műből származik a „*vétkesek közt cinkos, aki néma*” gondolat?', opts: ['Babits Mihály: Jónás könyve', 'Ady Endre: Góg és Magóg fia vagyok én', 'Arany János: A walesi bárdok', 'Petőfi Sándor: Nemzeti dal'], a: 0,
      h: ['A mű egy bibliai próféta történetét dolgozza fel.', 'A szerző a Nyugat szerkesztője volt.'],
      steps: ['A gondolat a prófétai felelősségről szól.', 'Babits Mihály: *Jónás könyve* (1938).'],
      exp: 'A *Jónás könyve* erkölcsi üzenete: aki hallgat a bűn láttán, maga is bűnrészes.', simple: 'Ha látod, hogy valami rossz történik, és nem szólsz, te is hibás vagy – ezt mondja Babits.',
      why: { 1: 'Ady versében a magyar költő küzdelméről van szó.', 2: 'A bárdok tettekkel állnak ki, de ez az idézet nem Aranytól van.', 3: 'A *Nemzeti dal* a forradalomra szólít.' }, pts: 2 },
    { id: 'mag-bab-02', st: 'értelmezés', d: 2, type: 'mc', q: 'Mi *A lírikus epilógja* központi problémája?', opts: ['A költő nem tud kilépni önmagából, csak a saját énjét tudja ábrázolni.', 'A költő Lédához való viszonya.', 'A háború borzalmai.', 'A falusi élet szépsége.'], a: 0,
      h: ['„Csak én birok versemnek hőse lenni…”', 'A mindenséget akarja versbe venni, de meddig jut?'],
      steps: ['A beszélő a mindenséget szeretné megírni.', 'De „még tovább magamnál nem jutottam”.', 'Probléma: a lírai én bezártsága.'],
      exp: 'A vers az én és a világ közti szakadékról, a lírai én bezártságáról szól.', simple: 'Olyan, mintha a költő egy üvegbúra alatt lenne: kifelé néz, de csak a saját tükörképét látja.',
      why: { 1: 'Léda Ady múzsája volt.', 2: 'Nem háborús vers.', 3: 'Nem tájvers.' }, pts: 3 },
  ],
});

T.push({
  id: 'kosztolanyi', title: 'Kosztolányi Dezső', group: 'Szerzők és életművek', prio: 1, w: 2, est: 45, prereq: ['irodalom-alap'],
  sources: [MEK, DIA],
  need: 'Kosztolányi életútja, a *Nyugat* első nemzedéke; *A szegény kisgyermek panaszai*, a *Hajnali részegség*, az *Édes Anna*.',
  sum: '- Élt: 1885–1936 (Szabadka – Budapest).\n- *A szegény kisgyermek panaszai* (1910): a gyermeki nézőpont.\n- *Édes Anna* (1926): egy cselédlány tragédiája, társadalom- és lélekrajz.\n- *Hajnali részegség* (1933): a létezés csodája, ünnepi pillanat.\n- Homo aestheticus: a szépség és a játék szerepe.',
  lesson: `## Életút röviden
**Kosztolányi Dezső** 1885-ben született Szabadkán. Budapesten újságíróként dolgozott, a **Nyugat** első nemzedékének kiemelkedő költője és prózaírója lett. Költészetében és prózájában a **szépség, a játék, a halál** és az emberi lélek rejtelmei állnak a középpontban. Élete végén gégerákban szenvedett; 1936-ban halt meg.

## Fontos művek
| Mű | Műfaj | Lényeg |
|---|---|---|
| *A szegény kisgyermek panaszai* (1910) | verseskötet | a gyermek szemével látott világ, a halál első élménye |
| *Édes Anna* (1926) | regény | egy cselédlány tragédiája a Tanácsköztársaság bukása után |
| *Esti Kornél* (1933) | novellafüzér | a szerző „hasonmása”, játékos, ironikus történetek |
| *Hajnali részegség* (1933) | vers | egy álmatlan éjszaka után az ég látványa ráébreszti a lét csodájára |

## Édes Anna (1926)
Anna, a csendes, szorgalmas cselédlány Vizyéknél szolgál. Vizyné tárgyként bánik vele; Patikárius Jancsi elcsábítja, majd magára hagyja. Egy éjszaka Anna megöli gazdáit. A tettre a regény **nem ad egyértelmű magyarázatot**. Moviszter doktor szavai szerint nem bántak vele emberként. A regény a **lélektani** és **társadalmi** okok összetettségét mutatja be.

## Hajnali részegség (1933)
Hosszú, prózához közelítő, laza szerkezetű vers. A beszélő hajnalban kinéz az ablakon, és az égbolt látványa „bálként”, ünnepként tárul fel. Fő gondolata: **az élet csodája** és a hála a létezésért – a halál tudatában is.`,
  examples: [`**Feladat:** Miért nem ad a regény egyértelmű választ arra, miért gyilkolt Anna?

**Megoldás:** Kosztolányi a lélek kiszámíthatatlanságát mutatja be: a tettet sok tényező együtt okozhatta (megalázás, kihasználás, magány, Jancsi viselkedése). A nyitott kérdés az olvasót gondolkodásra készteti.`],
  mistakes: '- Az *Édes Anná*t egyszerű bűnügyi történetnek tekintik – lélektani és társadalmi regény.\n- Kosztolányit Ady-tanítványnak tartják – mindketten a Nyugat körébe tartoztak, de költészetük nagyon különböző.',
  tip: 'Kosztolányi-kulcsszavak: szépség, játék, halál, gyermeki nézőpont, homo aestheticus, lélektani regény.',
  exam: 'Kosztolányi életműve kiemelt téma; regényei és versei gyakran szerepelnek.',
  flash: [['Kosztolányi Dezső élete', '1885–1936, Szabadka'], ['Édes Anna', '1926, lélektani-társadalmi regény'], ['Hajnali részegség', '1933, a lét csodája'], ['A szegény kisgyermek panaszai', '1910, gyermeki nézőpont']],
  q: [
    { id: 'mag-kos-01', st: 'művek', d: 1, type: 'mc', q: 'Ki az *Édes Anna* című regény szerzője?', opts: ['Kosztolányi Dezső', 'Móricz Zsigmond', 'Mikszáth Kálmán', 'Babits Mihály'], a: 0,
      h: ['A szerző a Nyugat első nemzedékéhez tartozott, és Szabadkán született.', 'Ő írta a *Hajnali részegség*et is.'],
      steps: ['*Édes Anna* – Kosztolányi Dezső, 1926.'],
      exp: 'Az *Édes Anna* Kosztolányi Dezső 1926-os regénye.', simple: 'Kosztolányi: Édes Anna, Esti Kornél, Hajnali részegség.',
      why: { 1: 'Móricz fő művei: *Légy jó mindhalálig*, *Úri muri*.', 2: 'Mikszáth: *Szent Péter esernyője*.', 3: 'Babits: *Jónás könyve*.' }, pts: 2 },
    { id: 'mag-kos-02', st: 'értelmezés', d: 2, type: 'mc', q: 'Mi a *Hajnali részegség* alapélménye?', opts: ['Az éjszakai égbolt látványa ráébreszti a beszélőt az élet csodájára.', 'A beszélő egy bálban táncol.', 'A beszélő egy háborús élményt idéz fel.', 'A beszélő a szerelmét siratja.'], a: 0,
      h: ['A címben a „részegség” nem szó szerint értendő.', 'A beszélő nem tud aludni, és kinéz az ablakon…'],
      steps: ['Álmatlan éjszaka után kinéz az ablakon.', 'Az égbolt csillagait egy ünnepi „bálként” látja.', 'Ráébred: mennyi csoda vette körül egész életében – hála a létezésért.'],
      exp: 'A „részegség” itt a létezés csodájától való megittasulás, ünnepi elragadtatás.', simple: 'Olyan, mint amikor egy reggel hirtelen rájössz, milyen szép a világ – és boldog vagy, hogy élsz.',
      why: { 1: 'A „bál” csak kép: a csillagos eget látja bálnak.', 2: 'Nincs háborús élmény.', 3: 'Nem szerelmes vers.' }, pts: 3 },
  ],
});

T.push({
  id: 'jozsef-attila', title: 'József Attila', group: 'Szerzők és életművek', prio: 1, w: 3, est: 50, prereq: ['irodalom-alap', 'stilus'],
  sources: [MEK, DIA],
  need: 'József Attila életútja, a *Tiszta szívvel* és következményei, a *Mama*, *A Dunánál*, az *Óda*, a kései versek.',
  sum: '- Élt: 1905–1937 (Budapest – Balatonszárszó).\n- *Tiszta szívvel* (1925): emiatt a szegedi egyetemről eltanácsolták.\n- *Óda* (1933): szerelmi vers.\n- *Mama* (1934): az anya emléke, a gyermeki vágy.\n- *A Dunánál* (1936): történelmi felelősség, a múlt és jelen összekapcsolása.\n- Kései versek: *Születésnapomra*, *Íme, hát megleltem hazámat* (1937).',
  lesson: `## Életút röviden
**József Attila** 1905-ben született Budapesten, szegény családban. Apja elhagyta a családot, anyja, Pőcze Borbála mosónőként dolgozott, és 1919-ben meghalt. A szegedi egyetemen tanult, de a *Tiszta szívvel* című verse miatt Horger Antal professzor eltanácsolta a tanári pályáról. Bécsben és Párizsban is tanult. Élete során sokat küzdött a szegénységgel és lelki betegséggel. **1937. december 3-án Balatonszárszón** halt meg.

## Fontos versek
| Vers | Év | Téma |
|---|---|---|
| *Tiszta szívvel* | 1925 | lázadás, kitaszítottság |
| *Óda* | 1933 | szerelem, a kedves testének kozmikus ábrázolása |
| *Mama* | 1934 | az anya emléke, a gyermeki vágy a figyelemre |
| *A Dunánál* | 1936 | a múlt és jelen, a nemzedékek közti felelősség |
| *Születésnapomra* | 1937 | ironikus önéletrajzi vers |

:::poem Tiszta szívvel (1925) – első versszak
Nincsen apám, se anyám,
se istenem, se hazám,
se bölcsőm, se szemfedőm,
se csókom, se szeretőm.
:::
A versszak **felsorolás** és **tagadás** (*se… se…*) alakzataira épül: a beszélő mindent elveszített, ami az embernek kapaszkodót jelent – a teljes kitaszítottság élménye.

:::poem Mama (1934) – első versszak
Már egy hete csak a mamára
gondolok mindig, meg-megállva.
Nyikorgó kosárral ölében,
ment a padlásra, ment serényen.
:::
A vers **emlékidézés**: a felnőtt beszélő a gyermekkori jelenetet idézi fel (az anya teregetni megy a padlásra, a gyermek figyelmet követel). A végén az anya alakja kozmikus méretűvé nő.

## A Dunánál (1936)
A Duna a múlt, a jelen és a jövő egységének jelképe. A beszélő vállalja ősei örökségét („Én dolgozni akarok”) és a jelen feladatát: a közös múlt rendezését, a békét.`,
  examples: [`**Feladat:** Milyen alakzat uralja a *Tiszta szívvel* első versszakát, és mi a hatása?

**Megoldás:** A felsorolás és a tagadó ismétlés (*se… se…*): a halmozás fokozza a hiány érzését, a beszélő teljes magányát és kitaszítottságát érzékelteti.`],
  mistakes: '- József Attila halálának helyét és idejét rosszul tudják: 1937, Balatonszárszó.\n- A *Mamá*t csak gyermekversnek tekintik – felnőtt emlékező vers.',
  tip: 'József Attila-kulcsszavak: árvaság, szegénység, Mama, kitaszítottság, Duna, történelmi felelősség, Balatonszárszó.',
  exam: 'József Attila életműve kiemelt téma; az elmúlt években többször szerepelt verse a feladatsorokban.',
  flash: [['József Attila élete', '1905–1937, Budapest – Balatonszárszó'], ['Tiszta szívvel', '1925; emiatt eltanácsolták a tanári pályáról'], ['Mama', '1934, emlékidéző vers'], ['A Dunánál', '1936, történelmi felelősség']],
  q: [
    { id: 'mag-jat-01', st: 'életrajz', d: 1, type: 'mc', q: 'Melyik verse miatt tanácsolták el József Attilát a szegedi egyetemen a tanári pályáról?', opts: ['Tiszta szívvel', 'Mama', 'A Dunánál', 'Óda'], a: 0,
      h: ['A vers 1925-ben jelent meg, lázadó hangú.', '„Nincsen apám, se anyám…”'],
      steps: ['A *Tiszta szívvel* (1925) lázadó hangja miatt Horger Antal professzor eltanácsolta.'],
      exp: 'A *Tiszta szívvel* miatt tanácsolta el Horger Antal.', simple: 'Ez az a vers, amely azzal kezdődik: „Nincsen apám, se anyám”.',
      why: { 1: 'A *Mama* 1934-es.', 2: '*A Dunánál* 1936-os.', 3: 'Az *Óda* 1933-as.' }, pts: 2 },
    { id: 'mag-jat-02', st: 'alakzat', d: 2, type: 'mc', q: '„*Nincsen apám, se anyám, / se istenem, se hazám*” – melyik alakzat jellemző a sorokra?', opts: ['felsorolás és tagadó ismétlés', 'hasonlat', 'szinesztézia', 'oxymoron'], a: 0,
      h: ['Mi ismétlődik a sorokban?', 'A *se* szó többször visszatér.'],
      steps: ['A *se* tagadószó ismétlődik.', 'Egymás után sorolja fel, mi nincs neki: felsorolás.', 'Hatás: a hiány halmozása, teljes magány.'],
      exp: 'A tagadó felsorolás a hiányok halmozásával a kitaszítottságot erősíti.', simple: 'Olyan, mintha egy listát olvasna fel arról, mi mindene nincs.',
      why: { 1: 'Nincs összevetés (mint).', 2: 'Nem keverednek érzékterületek.', 3: 'Nincs ellentmondásos jelzős szerkezet.' }, pts: 2 },
  ],
});

T.push({
  id: 'reformkor', title: 'Kölcsey Ferenc és Vörösmarty Mihály', group: 'Szerzők és életművek', prio: 2, w: 2, est: 40, prereq: ['irodalom-alap'],
  sources: [MEK],
  need: 'A *Himnusz* (1823) és a *Szózat* (1836) keletkezése, szerkezete, összehasonlítása; Vörösmarty egyéb fő művei.',
  sum: '- Kölcsey: *Himnusz* (1823. január 22., Cseke), alcíme: „a magyar nép zivataros századaiból”.\n- Vörösmarty: *Szózat* (1836), *Csongor és Tünde* (1830), *Gondolatok a könyvtárban* (1844), *A vén cigány* (1854).\n- Himnusz: imádság Istenhez, a bűn–bűnhődés gondolata.\n- Szózat: a nemzethez szól, a hazához való hűségre buzdít.',
  lesson: `## Himnusz (Kölcsey Ferenc, 1823)
Kölcsey 1823. január 22-én, Csekén fejezte be. Alcíme: *„a magyar nép zivataros századaiból”* – a beszélő egy régi (17. századi) magyar ember szemszögéből szól Istenhez.
:::poem Himnusz – első versszak
Isten, áldd meg a magyart
Jó kedvvel, bőséggel,
Nyújts feléje védő kart,
Ha küzd ellenséggel;
Bal sors akit régen tép,
Hozz rá víg esztendőt,
Megbűnhődte már e nép
A multat s jövendőt!
:::
- **Szerkezet:** keretes (az első és az utolsó versszak hasonló kérés) – közben a dicső múlt, majd a csapások felsorolása.
- **Fő gondolat:** a nemzet bűnei miatt szenved, de már megbűnhődött – kegyelmet kér.

## Szózat (Vörösmarty Mihály, 1836)
:::poem Szózat – első versszak
Hazádnak rendületlenűl
Légy híve, oh magyar;
Bölcsőd az s majdan sírod is,
Mely ápol s eltakar.
:::
- **Megszólított:** a magyar nép (nem Isten!).
- **Szerkezet:** keretes; felszólítás a hűségre → a múlt dicsősége és szenvedései → a jelen és a jövő két lehetősége (jobb kor vagy „nagyszerű halál”).

## Összehasonlítás
| | Himnusz | Szózat |
|---|---|---|
| kinek szól? | Istenhez | a magyarokhoz |
| hangnem | imádság, könyörgés | buzdítás, felszólítás |
| a sors oka | a nemzet bűnei (bűnhődés) | a történelem; a jövő a nemzeten múlik |
| keret | igen | igen |`,
  examples: [`**Feladat:** Kinek szól a *Himnusz* és kinek a *Szózat*?

**Megoldás:** A *Himnusz* Istenhez szóló imádság; a *Szózat* a magyar néphez szóló felszólítás („Hazádnak rendületlenűl / Légy híve, oh magyar”).`],
  mistakes: '- A két vers szerzőjét felcserélik.\n- A Himnusz évszámát 1844-re teszik (a megzenésítés éve, Erkel Ferenc) – a vers 1823-as.',
  tip: 'Himnusz → Kölcsey → Isten → 1823. Szózat → Vörösmarty → magyar nép → 1836.',
  exam: 'Az összehasonlító értelmezés klasszikus párosa; nemzeti önismereti témájú feladatokban is előkerülhet.',
  flash: [['Himnusz', 'Kölcsey Ferenc, 1823, Cseke'], ['Szózat', 'Vörösmarty Mihály, 1836'], ['A Himnusz alcíme', '„a magyar nép zivataros századaiból”'], ['A Himnusz megzenésítője', 'Erkel Ferenc (1844)'], ['A Szózat megzenésítője', 'Egressy Béni (1843)']],
  q: [
    { id: 'mag-ref-01', st: 'összehasonlítás', d: 1, type: 'mc', q: 'Kit szólít meg a *Szózat*?', opts: ['a magyar népet', 'Istent', 'a királyt', 'a költő kedvesét'], a: 0,
      h: ['„Hazádnak rendületlenűl / Légy híve, oh …”', 'Kinek kell hűnek lennie a hazához?'],
      steps: ['„Légy híve, oh magyar” – a megszólított a magyar.'],
      exp: 'A *Szózat* a magyar néphez szóló buzdítás.', simple: 'A *Szózat* a magyarokhoz beszél, a *Himnusz* Istenhez.',
      why: { 1: 'Istent a *Himnusz* szólítja meg.', 2: 'A király nem szerepel megszólítottként.', 3: 'Nem szerelmes vers.' }, pts: 2 },
    { id: 'mag-ref-02', st: 'évszámok', d: 1, type: 'mc', q: 'Melyik évben írta Kölcsey a *Himnusz*t?', opts: ['1823', '1836', '1844', '1848'], a: 0,
      h: ['Csekén, január 22-én fejezte be – ez ma a magyar kultúra napja.', 'Jóval a forradalom előtt.'],
      steps: ['1823. január 22. – a *Himnusz* befejezése.'],
      exp: 'A *Himnusz* 1823-ban készült; január 22. a magyar kultúra napja.', simple: 'A magyar kultúra napja (január 22.) a Himnusz születésnapja: 1823.',
      why: { 1: 'A *Szózat* éve.', 2: 'Erkel Ferenc ekkor zenésítette meg.', 3: 'A forradalom éve.' }, pts: 2 },
  ],
});

T.push({
  id: 'proza', title: 'A magyar próza mesterei (Jókai, Mikszáth, Móricz, Herczeg)', group: 'Szerzők és életművek', prio: 2, w: 2, est: 40, prereq: ['irodalom-alap'], status: 'partial',
  sources: [MEK, DIA],
  need: 'A 19–20. századi magyar próza legfontosabb szerzői és műveik alapadatai; romantika és realizmus.',
  sum: '- Jókai Mór (1825–1904): romantikus regények – *A kőszívű ember fiai* (1869), *Az arany ember* (1872).\n- Mikszáth Kálmán (1847–1910): anekdotikus, ironikus próza – *A jó palócok* (1882), *Szent Péter esernyője* (1895), *A Noszty fiú esete Tóth Marival* (1908).\n- Móricz Zsigmond (1879–1942): realista próza – *Hét krajcár* (1908), *Légy jó mindhalálig* (1920), *Barbárok* (1931).\n- Herczeg Ferenc (1863–1954): *Az élet kapuja* (1919).',
  lesson: `:::warn Részleges tartalom
Ez a témakör **csak összefoglaló szintű**. A művek alapos ismeretéhez olvasd el őket (pl. a Magyar Elektronikus Könyvtárban), és nézd meg, hogy a hivatalos vizsgakövetelmény mely szerzőket és műveket emeli ki az adott évben!
:::

## Romantika és realizmus
- **Romantika:** rendkívüli hősök, éles jó–rossz ellentétek, kalandos cselekmény, érzelmesség.
- **Realizmus:** a valóság hiteles, árnyalt ábrázolása, hétköznapi hősök, társadalmi problémák.

## Szerzők és fő műveik
| Szerző | Fő művek | Jellemző |
|---|---|---|
| **Jókai Mór** (1825–1904) | *A kőszívű ember fiai* (1869), *Az arany ember* (1872) | romantikus regények, a szabadságharc és a reformkor világa |
| **Mikszáth Kálmán** (1847–1910) | *A jó palócok* (1882), *Szent Péter esernyője* (1895), *A Noszty fiú esete Tóth Marival* (1908) | anekdotikus előadásmód, humor és társadalomkritika |
| **Móricz Zsigmond** (1879–1942) | *Hét krajcár* (1908), *Légy jó mindhalálig* (1920), *Barbárok* (1931) | realista, a parasztság és a dzsentri világa |
| **Herczeg Ferenc** (1863–1954) | *Az élet kapuja* (1919) | történelmi regény a reneszánsz korából (Bakócz Tamás pápaválasztási kudarca) |

## Az arany ember (1872) – röviden
Tímár Mihály hajóbiztos titokban meggazdagszik, és kettős életet él: Komáromban Tímea férje, a Senki szigetén Noémival talál igazi boldogságot. A regény a **becsület, a gazdagság és a lelkiismeret** kérdéseit járja körül.`,
  examples: [`**Feladat:** Romantikus vagy realista vonás: „A főhős szinte hibátlan, a gonosz szereplő teljesen fekete lelkű.”

**Megoldás:** Romantikus: a jó és rossz éles szembeállítása a romantika jellemzője.`],
  mistakes: '- Jókait realista szerzőként jellemzik – alapvetően romantikus.\n- A *Hét krajcár*t Mikszáthnak tulajdonítják – Móricz novellája.',
  tip: 'Készíts magadnak egy „olvasónaplót”: mű – szerző – év – főszereplők – 3 mondatos tartalom – fő gondolat.',
  exam: 'A próza a szóbeli tételekben és az irodalmi feladatlap ismereti kérdéseiben jelenik meg.',
  flash: [['Az arany ember', 'Jókai Mór, 1872'], ['Szent Péter esernyője', 'Mikszáth Kálmán, 1895'], ['Hét krajcár', 'Móricz Zsigmond, 1908'], ['Az élet kapuja', 'Herczeg Ferenc, 1919']],
  q: [
    { id: 'mag-pro-01', st: 'szerzők', d: 1, type: 'match', q: 'Párosítsd a műveket a szerzőikkel!', pairs: [['Az arany ember', 'Jókai Mór'], ['Szent Péter esernyője', 'Mikszáth Kálmán'], ['Légy jó mindhalálig', 'Móricz Zsigmond'], ['Az élet kapuja', 'Herczeg Ferenc']],
      h: ['Jókai: romantikus regények (Tímár Mihály).', 'Móricz: Nyilas Misi, a debreceni kollégium diákja.'],
      steps: ['Az arany ember – Jókai (1872).', 'Szent Péter esernyője – Mikszáth (1895).', 'Légy jó mindhalálig – Móricz (1920).', 'Az élet kapuja – Herczeg (1919).'],
      exp: 'A négy mű a 19–20. századi magyar próza jelentős darabja.', simple: 'Tímár Mihály → Jókai; esernyő → Mikszáth; Nyilas Misi → Móricz; Bakócz Tamás → Herczeg.', pts: 4 },
  ],
});

T.push({
  id: 'radnoti', title: 'Radnóti Miklós', group: 'Szerzők és életművek', prio: 2, w: 1, est: 35, prereq: ['irodalom-alap'],
  sources: [MEK],
  need: 'Radnóti életútja, az eclogák, a Bori notesz versei (*Hetedik ecloga*, *Razglednicák*), a *Nem tudhatom*.',
  sum: '- Élt: 1909–1944 (Budapest – Abda).\n- Munkaszolgálat, a bori láger; a Bori notesz versei.\n- Eclogák: Vergilius pásztori költeményeinek mintájára – a háború idején.\n- *Nem tudhatom* (1944): a haza mást jelent a bombázó pilótának és a benne élőnek.\n- *Razglednicák* (1944): képeslap-versek az erőltetett menetből.',
  lesson: `## Életút röviden
**Radnóti Miklós** 1909-ben született Budapesten. Zsidó származása miatt a második világháború idején többször **munkaszolgálatra** hívták be. 1944-ben a szerbiai **Borba** vitték, ahol egy kis füzetbe (a **Bori notesz**be) írta utolsó verseit. Az erőltetett menet során, **1944 novemberében Abdánál** a kimerült foglyokkal együtt agyonlőtték. Holttestét 1946-ban exhumálták, kabátja zsebében megtalálták a noteszt.

## Fontos művek
| Mű | Lényeg |
|---|---|
| eclogák (pl. *Hetedik ecloga*, 1944) | a vergiliusi pásztori dialógus formájában a láger embertelen valósága; hexameter |
| *Nem tudhatom* (1944) | a haza fogalma: a bombázó pilóta csak térképet lát, a költő az emlékeket, embereket |
| *Erőltetett menet* (1944) | a menetelő fogoly reménye és kétsége |
| *Razglednicák* (1944) | négy rövid „képeslap” a halálmenetből |

:::poem Nem tudhatom – kezdősorok
Nem tudhatom, hogy másnak e tájék mit jelent,
nekem szülőhazám itt e lángoktól ölelt
kis ország, messzeringó gyerekkorom világa.
:::
A vers ellentétre épül: a **felülről** néző pilóta számára a táj csak katonai célpont, a **belülről** látó költő számára emlékek, emberek, szeretet.`,
  examples: [`**Feladat:** Miért választotta Radnóti a klasszikus ecloga formát a háború idején?

**Megoldás:** A klasszikus, rendezett forma (hexameter, párbeszéd) ellentétben áll a láger kaotikus, embertelen világával – a forma a kultúra és az emberi méltóság megőrzésének eszköze.`],
  mistakes: '- Az eclogát egyszerű tájversnek tekintik.\n- Radnóti halálának helyét összekeverik a lágerrel (Bor) – Abdánál halt meg.',
  tip: 'Radnóti-kulcsszavak: munkaszolgálat, Bor, Bori notesz, ecloga, hexameter, Abda.',
  exam: 'Radnóti versei az irodalmi feladatlapon és a szóbelin is szerepelhetnek.',
  flash: [['Radnóti Miklós élete', '1909–1944, Budapest – Abda'], ['Bori notesz', 'a lágerben írt utolsó versek füzete'], ['Ecloga', 'pásztori párbeszédes költemény (Vergilius mintájára)'], ['Nem tudhatom', '1944; a haza belülről és felülről nézve']],
  q: [
    { id: 'mag-rad-01', st: 'életrajz', d: 1, type: 'mc', q: 'Hol írta Radnóti utolsó verseit?', opts: ['a bori munkatáborban és az erőltetett menet során (Bori notesz)', 'Párizsban', 'Szegeden, az egyetemen', 'Nagyváradon'], a: 0,
      h: ['1944-ben munkaszolgálatra vitték Szerbiába.', 'A verseket egy kis füzetbe írta.'],
      steps: ['1944: Bor, munkatábor.', 'A versek a Bori noteszben maradtak fenn.'],
      exp: 'A Bori notesz versei (pl. *Hetedik ecloga*, *Razglednicák*) a lágerben és a halálmenetben születtek.', simple: 'Egy kis füzetbe írt a lágerben – ezt a füzetet a halála után a kabátja zsebében találták meg.',
      why: { 1: 'Párizsban járt fiatalon, de nem ott írta utolsó verseit.', 2: 'Szegeden egyetemista volt.', 3: 'Nagyvárad Ady pályájához kötődik.' }, pts: 2 },
  ],
});

// ============ SZÖVEGALKOTÁS ============
const RUBRIC_MU = [
  { c: 'A feladat megértése, a mű értelmezése', p: 12, d: 'Válaszolsz-e a feladat kérdésére? Van-e saját, végigvitt értelmezésed? A téma, a beszédhelyzet, a fő gondolat helyes megértése.' },
  { c: 'Szövegbeli bizonyítás, a műelemzés eszközei', p: 10, d: 'Hivatkozol-e a szövegre (rövid idézetek)? Megnevezed-e a költői eszközöket ÉS a hatásukat? Használsz-e szakszavakat (műfaj, szerkezet, szóképek)?' },
  { c: 'Szerkezet és terjedelem', p: 8, d: 'Bevezetés – tárgyalás – befejezés; arányos, logikusan egymásra épülő bekezdések; a terjedelem megfelelő.' },
  { c: 'Nyelvi minőség', p: 10, d: 'Választékos, pontos szóhasználat, változatos mondatszerkezetek, a szaknyelv helyes használata, nyelvhelyesség, megfelelő stílus.' },
];

const ESSAY_GUIDE = `### Hogyan írj műértelmező szöveget? (6 lépés)
1. **Olvasd el többször** a művet és a feladatot. Húzd alá a feladat kulcsszavait (pl. „mutasd be”, „értelmezd”, „hasonlítsd össze”).
2. **Jegyzetelj:** téma, beszédhelyzet (ki beszél, kihez?), szerkezet (hány egység, hol a fordulat?), költői eszközök és hatásuk, fő gondolat.
3. **Fogalmazz meg egy értelmezési tételt** (1–2 mondat: miről szól valójában a mű?).
4. **Vázlat:** bevezetés (a mű elhelyezése, a tétel) – tárgyalás (3–4 bekezdés, mindegyik egy szempont) – befejezés (összegzés, saját gondolat).
5. **Írás:** minden állításod mellé tegyél rövid szövegbeli bizonyítékot (idézet!), és mondd meg, mi a hatása.
6. **Ellenőrzés:** helyesírás (szótár!), ismétlések, bekezdések, olvasható íráskép.

:::warn Terjedelem
Az alkalmazásban megadott szószám **saját ajánlás** a gyakorláshoz. A hivatalos terjedelmi elvárásokat mindig az adott évi vizsgaleírásban és feladatlapon ellenőrizd!
:::`;

T.push({
  id: 'muertelmezes', title: 'Műértelmező szövegalkotás (a II. feladatlap)', group: 'Szövegalkotás', prio: 1, w: 3, est: 60, prereq: ['stilus', 'irodalom-alap'],
  need: 'A műértelmező szöveg felépítése, az értelmezési tétel, a szövegbeli bizonyítás, a bekezdésszerkezet és az önellenőrzés.',
  sum: '- 40 pont: tartalmi minőség 30, nyelvi minőség 10.\n- Felépítés: bevezetés – tárgyalás – befejezés.\n- Minden állítás mellé: idézet + eszköz + hatás.\n- Helyesírásért max. 8, írásképért max. 2 pont vonható le.',
  lesson: ESSAY_GUIDE + `

## Egy jó bekezdés felépítése (PIÉ-módszer)
- **P**ont: a bekezdés állítása (pl. „A vers ellentétre épül.”)
- **I**dézet: rövid szövegbeli bizonyíték („*Még nyílnak… / Már hó takará…*”)
- **É**rtelmezés: mi a hatása, mit jelent („A *még* és *már* szembeállítása a boldog jelen mulandóságát érezteti.”)

## Hasznos kifejezések
- **Bevezetéshez:** „A vers … évben keletkezett, a költő … korszakában.” / „A mű központi kérdése…”
- **Átvezetéshez:** „Ezzel szemben…”, „A második egységben fordulat következik…”, „Ezt a gondolatot erősíti…”
- **Befejezéshez:** „Összességében elmondható…”, „A mű ma is érvényes üzenete…”

:::tip Ne tartalommondás legyen!
A leggyakoribb hiba, hogy a vizsgázó **elmeséli** a verset vagy a novellát. A feladat az **értelmezés**: miért, hogyan, milyen eszközökkel hat a mű.
:::`,
  examples: [`**Rossz bekezdés (csak tartalommondás):** „A vers első versszakában a költő leírja, hogy nyílnak a virágok, és zöldel a nyárfa, de a hegyen már hó van.”

**Jó bekezdés (értelmezés):** „Az első versszak a természet képeiben jeleníti meg a mulandóság gondolatát. A völgyben *még* virágok nyílnak, a bérci tetőt *már* hó takarja: a két időhatározó szó ellentéte az élet két szakaszát állítja szembe. A második négy sorban a táj és az emberi élet párhuzamba kerül – a fiatal szívben *még* nyár van, de a haj *már* őszül –, így a természeti kép a beszélő saját sorsának jelképévé válik.”`],
  mistakes: '- Tartalommondás értelmezés helyett.\n- Idézet nélküli állítások.\n- Eszközök felsorolása a hatásuk nélkül.\n- Hiányzó befejezés vagy aránytalan bekezdések.',
  tip: 'Az idő beosztása (150 perc): 20 perc olvasás és jegyzetelés, 15 perc vázlat, 90 perc írás, 15–20 perc ellenőrzés.',
  exam: 'A II. feladatlap 40 pontot ér – ez a teljes írásbeli 40%-a!',
  flash: [['A II. feladatlap pontszáma', '40 pont (tartalom 30 + nyelvi minőség 10)'], ['PIÉ-bekezdés', 'Pont – Idézet – Értelmezés'], ['Értelmezési tétel', '1–2 mondatos összefoglalás: miről szól valójában a mű']],
  q: [
    { id: 'mag-essze-1', type: 'essay', d: 3, src: 'own', pts: 40,
      title: 'Ady Endre: Párisban járt az ősz – műértelmezés',
      q: `Értelmezd Ady Endre *Párisban járt az ősz* című versét! Mutasd be, hogyan jelenik meg a versben az elmúlás élménye! Térj ki a vers szerkezetére, a beszédhelyzetre, az ellentétekre és a költői képekre!

:::poem Ady Endre: Párisban járt az ősz (1906)
Párisba tegnap beszökött az Ősz.
Szent Mihály útján suhant nesztelen,
Kánikulában, halk lombok alatt
S találkozott velem.

Ballagtam éppen a Szajna felé
S égtek lelkemben kis rőzse-dalok:
Füstösek, furcsák, búsak, bíborak,
Arról, hogy meghalok.

Elért az Ősz és súgott valamit,
Szent Mihály útja beleremegett,
Züm, züm: röpködtek végig az uton
Tréfás falevelek.

Egy perc: a Nyár meg sem hőkölt belé
S Párisból az Ősz kacagva szaladt.
Itt járt s hogy itt járt, én tudom csupán
Nyögő lombok alatt.
:::`,
      words: [400, 700],
      guide: ESSAY_GUIDE,
      rubric: RUBRIC_MU,
      model: `**Bevezetés.** Ady Endre 1906-ban megjelent *Új versek* című kötete a modern magyar líra kezdetét jelentette. Ebben a kötetben kapott helyet a *Párisban járt az ősz* is, amely a költő párizsi élményeiből született. A vers egy látszólag apró, pillanatnyi élményt rögzít – az ősz „átsuhan” a nyári városon –, valójában azonban a halál első, félelmetes és titokzatos megsejtéséről szól.

**A beszédhelyzet és az első versszak.** A beszélő múlt időben, egyes szám első személyben mondja el élményét: „*Párisba tegnap beszökött az Ősz*”. Az ősz nagybetűs, megszemélyesített szereplő, aki „*beszökött*” és „*suhant nesztelen*” – a két ige titkos, észrevétlen mozgást sugall. Ellentmondásos, hogy mindez „*Kánikulában*” történik: a nyár, az élet teljessége közepén jelenik meg az elmúlás előhírnöke.

**A lélek belső világa.** A második versszakban a figyelem a beszélő lelkére irányul. A „*kis rőzse-dalok*” a gyorsan fellobbanó, majd kihunyó tűz képét idézik. Az alliterációval is összekapcsolt felsorolás – „*Füstösek, furcsák, búsak, bíborak*” – színekkel és hangulatokkal festi meg ezeket a dalokat, a versszak zárósora pedig kimondja témájukat: „*Arról, hogy meghalok*”. A külső és a belső világ így párhuzamba kerül: az ősz érkezése a lélekben élő halálsejtelemmel találkozik.

**A találkozás pillanata.** A harmadik versszak a vers csúcspontja. Az ősz „*súgott valamit*” – a titok nem hangzik el, a vers csak sejteti, s ez a szimbolista költészet jellegzetes eljárása. A természet is reagál: „*Szent Mihály útja beleremegett*”. A „*Züm, züm*” hangutánzás és a „*Tréfás falevelek*” könnyed, szinte játékos képe különös feszültséget teremt a halál komoly témájával.

**A zárás és az ellentétek.** Az utolsó versszakban a nyár „*meg sem hőkölt*”, az ősz „*kacagva szaladt*” el: a világ nem vett észre semmit. Csak a beszélő tudja, hogy „*itt járt*”, és a „*Nyögő lombok*” már a fájdalmat jelzik – szemben az első versszak „*halk lombjaival*”. A vers egészét a nyár és az ősz, az élet és a halál, a külső nyugalom és a belső megrendülés ellentéte szervezi.

**Befejezés.** A *Párisban járt az ősz* a szimbolista líra kiemelkedő darabja: egyetlen pillanatnyi élményben sűríti össze az elmúlás tudatának megszületését. Ady nem mondja ki, mit súgott az ősz – az olvasóra bízza a titkot, így mindenki a saját halálsejtelmét ismerheti fel benne.`,
      modelNotes: [
        'A bevezetés elhelyezi a verset (kötet, évszám, korszak), és megfogalmaz egy értelmezési tételt: „a halál első megsejtéséről szól”.',
        'Minden bekezdés egy szempontot dolgoz ki, és rövid idézetekkel bizonyít.',
        'A költői eszközöket (megszemélyesítés, alliteráció, hangutánzás, ellentét) mindig a hatásukkal együtt nevezi meg.',
        'Nem tartalommondás: a bekezdések az értelmezést viszik előre (beszédhelyzet → lélek → csúcspont → ellentétek).',
        'A befejezés összegez, és visszautal a tételre, egy saját gondolattal zárva.',
      ] },
    { id: 'mag-essze-2', type: 'essay', d: 3, src: 'own', pts: 40,
      title: 'Petőfi Sándor: Szeptember végén – műértelmezés',
      q: `Értelmezd Petőfi Sándor *Szeptember végén* című versét! Mutasd be, hogyan kapcsolódik össze a versben a szerelem és a mulandóság gondolata! Térj ki a természeti képek szerepére és a vers szerkezetére!

:::poem Petőfi Sándor: Szeptember végén (1847) – első versszak
Még nyílnak a völgyben a kerti virágok,
Még zöldel a nyárfa az ablak előtt,
De látod amottan a téli világot?
Már hó takará el a bérci tetőt.
Még ifjú szivemben a lángsugarú nyár
S még benne virít az egész kikelet,
De íme sötét hajam őszbe vegyül már,
A tél dere már megüté fejemet.
:::
**A vers teljes szövegét olvasd el** a tankönyvedben vagy a Magyar Elektronikus Könyvtárban (mek.oszk.hu), mielőtt írni kezdesz! (A teljes vers három nyolcsoros versszakból áll.)`,
      words: [400, 700],
      guide: ESSAY_GUIDE,
      rubric: RUBRIC_MU,
      model: `**Bevezetés.** Petőfi Sándor 1847 szeptemberében, a koltói mézesheteken írta a *Szeptember végén* című versét, néhány nappal Szendrey Júliával kötött házassága után. A boldogság idején született vers mégsem felhőtlen szerelmes költemény: a beszélő a beteljesült szerelem pillanatában a halál és a feledés lehetőségével néz szembe.

**A természeti kép és a párhuzam.** Az első versszak tájképpel indul. A völgyben „*még*” virágok nyílnak, a hegytetőt „*már*” hó takarja. Az időhatározók anaforikus ismétlése és ellentéte (még – már) a nyár és a tél, az élet és az elmúlás határhelyzetét teremti meg. A versszak második felében a természet és az ember sorsa párhuzamba kerül: a fiatal szívben „*még*” nyár van, de a haj „*már*” őszül. A természeti kép így a beszélő saját életének jelképévé válik.

**A megszólított kedves és a kérdések.** A második versszakban a beszélő közvetlenül feleségéhez fordul. A mulandóság gondolata („*Elhull a virág, eliramlik az élet…*”) után kérdések sora következik: vajon a fiatal feleség gyászolni fogja-e, ha ő hamarabb hal meg, és nem hagyja-e el emlékét egy új szerelemért? A retorikai kérdések a féltékenység és a halálfélelem feszültségét érzékeltetik.

**A látomás és a zárlat.** A harmadik versszak túlvilági látomás: ha a feleség eldobja az özvegyi fátyolt, a beszélő a sírból is visszatér érte. A zárás azonban nem fenyegetés, hanem az örök hűség vallomása: a beszélő a halálon túl is szereti kedvesét. A vers így a mulandóságtól az örökkévalóság felé halad.

**Befejezés.** A *Szeptember végén* a magyar szerelmi líra egyik legszebb darabja, mert a boldogságot nem önmagában, hanem a mulandóság tudatával együtt ábrázolja. Petőfi verse azt mutatja meg, hogy a szerelem ereje éppen abban rejlik, hogy a halál árnyékában is vállalja az örök hűséget.`,
      modelNotes: [
        'A mintaesszé csak az első versszakból idéz szó szerint; a többi versszakot összefoglalja – a saját esszédben a teljes szövegből idézz!',
        'A bevezetés egy paradoxont emel ki tételként: boldogság + halálfélelem.',
        'A szerkezet követi a vers három egységét: tájkép/párhuzam → kérdések → látomás.',
        'A fogalmak (anafora, ellentét, párhuzam, retorikai kérdés, látomás) mindig a hatásukkal együtt szerepelnek.',
      ] },
    { id: 'mag-essze-3', type: 'essay', d: 3, src: 'own', pts: 40,
      title: 'Himnusz és Szózat – összehasonlító értelmezés',
      q: `Hasonlítsd össze Kölcsey Ferenc *Himnusz* és Vörösmarty Mihály *Szózat* című versét! Térj ki a megszólítottra, a beszédhelyzetre, a szerkezetre és a nemzeti sorsról alkotott képükre!

**Olvasd el mindkét vers teljes szövegét** a tankönyvedben vagy a Magyar Elektronikus Könyvtárban (mek.oszk.hu)!`,
      words: [400, 700],
      guide: ESSAY_GUIDE + `

### Az összehasonlító értelmezés szerkezete
- **Bevezetés:** a két mű elhelyezése (szerző, év), a közös téma és az összehasonlítás szempontja.
- **Tárgyalás:** szempontonként haladj (pl. megszólított → szerkezet → történelemkép → jövőkép), és minden bekezdésben **mindkét** műről írj!
- **Befejezés:** a hasonlóságok és különbségek összegzése, saját gondolat.`,
      rubric: RUBRIC_MU,
      model: `**Vázlat (mintamegoldás vázlatos formában):**

1. **Bevezetés:** Mindkét vers a reformkor nemzeti költészetének kiemelkedő alkotása (*Himnusz* 1823, *Szózat* 1836); mindkettő nemzeti imádságunkká vált. Közös témájuk a nemzet sorsa.
2. **Megszólított és beszédhelyzet:** a *Himnusz* Istenhez szól, imádság („*Isten, áldd meg a magyart*”); alcíme szerint a beszélő a „zivataros századok” embere. A *Szózat* a magyar néphez szól, felszólító módban („*Légy híve, oh magyar*”).
3. **Szerkezet:** mindkettő keretes szerkezetű; a középső részben a történelmi múlt jelenik meg.
4. **Történelemkép:** a *Himnusz* a dicső múlt után a csapásokat a nemzet bűneinek büntetéseként mutatja be (bűn–bűnhődés); a *Szózat* a múlt hősiességét és szenvedéseit idézi fel, s a jövőt a nemzet döntésére bízza.
5. **Jövőkép:** a *Himnusz* kegyelmet kér; a *Szózat* két lehetőséget mutat (jobb kor vagy „nagyszerű halál”), de a hűséget mindkét esetben kötelezőnek tartja.
6. **Befejezés:** a két vers kiegészíti egymást: az egyik a könyörgés, a másik a cselekvésre buzdító szózat hangja.`,
      modelNotes: ['Szempontonként haladj, ne előbb az egyik, aztán a másik verset elemezd!', 'Minden szempontnál legyen hasonlóság VAGY különbség megfogalmazva.', 'A saját esszédben idézz mindkét versből!'] },
  ],
});

// ============ SZÓBELI ============
const oral = {
  short: 'Kötelező szóbeli: egy irodalmi és egy nyelvi tétel (20–20 tétel, az iskola állítja össze). 50 pont: irodalom 25, nyelv 15, a kifejtés nyelvi minősége 10.',
  intro: `## Hogyan zajlik a magyar szóbeli?
A vizsgázó **egy irodalmi és egy nyelvi tételt** húz. A tételsort az iskola állítja össze (középszinten 20–20 tétel). A felkészülési idő legalább 30 perc, a felelet legfeljebb 15 perc.

**Értékelés (50 pont):** az irodalmi felelet tartalmi minősége 25, a nyelvi felelet tartalmi minősége 15, a kifejtés nyelvi minősége (mindkét feleletben) 10 pont.

:::tip Hogyan készülj?
- Minden tételhez készíts **egyoldalas vázlatot** (kulcsszavak, évszámok, idézetek).
- Gyakorold **hangosan**, órával – 7 perc irodalom, 7 perc nyelvtan körül.
- Tanulj meg néhány **rövid idézetet** minden szerzőtől – ezek nagyon sokat érnek.
:::

:::warn A mintatételek saját készítésűek
A te iskolád tételsora eltérhet! Kérd el a tanárodtól a tételcímeket, és ezek alapján gyakorolj.
:::`,
  prepMin: 30, talkMin: 15, timeNote: 'Felkészülési idő legalább 30 perc, a felelet legfeljebb 15 perc (irodalom és nyelv együtt).',
  rubric: [
    { c: 'Irodalmi tétel tartalmi minősége', p: 25, d: 'A tétel kérdésének kifejtése, tájékozottság a műben és a szerző pályájában, elemző megállapítások, idézetek, szakszavak.' },
    { c: 'Nyelvi tétel tartalmi minősége', p: 15, d: 'Fogalmak pontos ismerete, példák, összefüggések bemutatása.' },
    { c: 'A kifejtés nyelvi minősége', p: 10, d: 'Szabatos, érthető, folyamatos előadás; logikus felépítés; helyes szaknyelv; megfelelő hangnem és testbeszéd.' },
  ],
  items: [
    { id: 'petofi-taj', title: 'Petőfi Sándor tájköltészete', kind: 'Irodalmi mintatétel (saját)', task: 'Mutasd be Petőfi tájköltészetét legalább két vers alapján!',
      outline: ['Petőfi és az Alföld felfedezése mint költői téma.', '*Az alföld* (1844): a Kárpátok szépségével szemben az Alföld vallása; táj és szabadság.', '*A Tisza* (1847): a nyugodt és a megáradt folyó ellentéte – a természet ereje, forradalmi előérzet.', 'Eszközök: megszemélyesítés, ellentét, nézőpontváltás, festői leírás.', 'Összegzés: a táj Petőfinél a szabadság és az otthon jelképe.'],
      answer: `Petőfi előtt az Alföld nem számított „költői” tájnak: a romantika a hegyeket, a vadregényes, zord vidékeket kedvelte. Petőfi felfedezte és költészete rangjára emelte szülőföldje, az alföldi róna szépségét.

**Az alföld (1844).** A vers elején a beszélő szembefordul a romantikus tájeszménnyel: a Kárpátok fenyves, vadregényes világa csak „bámulatra” készteti, de nem szereti. Ezzel szemben az Alföld a „világa”, az otthona. A tájleírás a magasból – a sas nézőpontjából – indul, majd egyre közelebbi részletekre (gulya, ménes, tanyák, kisváros) tér át. A tájhoz a szabadság érzése kapcsolódik: a sík vidéken „börtönéből szabadult sas” a lelke. A vers végén a beszélő azt kívánja, hogy itt, ezen a tájon legyen a sírja – így a táj az élet és a halál, az otthon és a hűség tere.

**A Tisza (1847).** A vers két nagy egységre oszlik. Az első egy nyugodt nyári alkonyat festői leírása: a folyó szelíden, „csendesen” halad, a táj szinte idilli. A második rész fordulat: éjjel megárad a folyó, és pusztító erővel tör ki a medréből. A szelíd és a vad Tisza ellentéte a természet kettős arcát mutatja meg; sokan ebben a nép erejének, a közelgő forradalomnak az előérzetét látják. Költői eszközök: megszemélyesítés (a Tisza mint élőlény), hasonlatok, ellentét, festői jelzők.

**Összegzés.** Petőfi tájköltészetében a táj nem csupán háttér: a szabadság, az otthon és a nép jelképe. A népies, közvetlen hang és a festői részletek miatt ezek a versek a magyar tájköltészet csúcsai.`,
      followups: ['Melyik korszakban írta *Az alföld*et?', 'Milyen szóképekkel teszi élővé a Tiszát?', 'Mit jelent a táj a szabadság szempontjából?'],
      tips: 'Vigyél magaddal egy-két rövid idézetet – a vizsgáztató ezt értékeli.' },
    { id: 'arany-ballada', title: 'Arany János balladái', kind: 'Irodalmi mintatétel (saját)', task: 'Mutasd be Arany János balladaköltészetét két ballada alapján!',
      outline: ['A ballada műfaja: „tragédia dalban elbeszélve” (Gyulai Pál).', 'A nagykőrösi évek (1850-es évek) balladái.', '*Ágnes asszony*: bűn és bűnhődés, lélektani ballada, refrén.', '*A walesi bárdok*: történelmi ballada, allegória, a költői helytállás.', 'Balladai homály, párbeszédek, sűrítés.'],
      answer: `**A műfaj.** A ballada a líra, az epika és a dráma határán álló műfaj; Gyulai Pál szerint „tragédia dalban elbeszélve”. Lírai, mert versben szól és erős hangulatot teremt; epikus, mert történetet mesél el; drámai, mert sűrített, párbeszédes, tragikus kimenetelű. Arany János a magyar műballada megteremtője; nagy balladáinak egy része a szabadságharc bukása utáni nagykőrösi években (1850-es évek) született, a többi a kései *Őszikék* idején (1877).

**Ágnes asszony (1853).** Lélektani ballada a bűnről és a bűnhődésről. Ágnes asszony a patakban egy véres lepedőt mos: szeretője segítségével megölte férjét. A bíróság nem ítéli halálra, hanem hazaengedi – a valódi büntetés a lelkiismeret, amely megőrjíti. A refrén („Oh! irgalom atyja, ne hagyj el”) ismétlődése a mosás és a megőrülés végtelenségét érzékelteti. A balladai homály miatt a gyilkosság részleteit nem ismerjük, csak sejtjük.

**A walesi bárdok (1857).** Történelmi ballada: I. Edward angol király a meghódított Walesben lakomát rendez, és dalt követel, amely dicsőíti őt. A bárdok egymás után megtagadják ezt, inkább a máglyahalált vállalják; a király pedig a „vértanúk dalától” üldözve megőrül. A ballada allegória: a hódító hatalom és a meghódított nép viszonya a szabadságharc utáni magyar helyzetre utal, a bárdok helytállása a költői hűség példája.

**Közös vonások.** Szaggatott előadásmód, párbeszédek, ismétlés és refrén, a balladai homály (elhallgatás, kihagyás), és a bűn–bűnhődés vagy a hűség erkölcsi kérdése. Arany balladái a magyar irodalom legsűrűbb, legdrámaibb költeményei közé tartoznak.`,
      followups: ['Mit jelent a balladai homály?', 'Miért nevezzük *A walesi bárdok*at allegóriának?'] },
    { id: 'nyelvemlekek', title: 'Nyelvemlékeink', kind: 'Nyelvi mintatétel (saját)', task: 'Mutasd be a legfontosabb magyar nyelvemlékeket!',
      outline: ['Mi a nyelvemlék? Szórványemlék és szövegemlék.', 'Tihanyi apátság alapítólevele (1055).', 'Halotti beszéd és könyörgés (1192–1195 körül), Pray-kódex.', 'Ómagyar Mária-siralom (1300 körül).', 'Mit tanulunk belőlük a nyelv változásáról?'],
      answer: `**Fogalmak.** Nyelvemléknek nevezzük azokat az írásos emlékeket, amelyek egy nyelv régebbi állapotáról tanúskodnak. Két fő típusuk: a **szórványemlék** (idegen – általában latin – nyelvű szövegben elszórtan előforduló magyar szavak, főleg helynevek, személynevek) és a **szövegemlék** (összefüggő magyar nyelvű szöveg).

**Tihanyi apátság alapítólevele (1055).** I. András király alapította a tihanyi bencés apátságot. Az oklevél latin nyelvű, de számos magyar szót, szókapcsolatot (főleg helyneveket) tartalmaz – a leghíresebb: „feheruuaru rea meneh hodu utu rea” (Fehérvárra menő hadi útra). Ez a legrégebbi olyan, eredeti formájában fennmaradt oklevél, amely magyar szavakat őriz.

**Halotti beszéd és könyörgés (1192–1195 körül).** Az első összefüggő magyar nyelvű szövegemlék; a Pray-kódexben maradt fenn. Temetési prédikáció és ima: a bűnbeesésről, a halandóságról és a megváltás reményéről szól. Kezdete: „Látjátuk feleim szümtükhel, mik vogymuk” (Látjátok, testvéreim, szemetekkel, mik vagyunk). Nyelvileg sok, ma már nem használt szóalakot őriz.

**Ómagyar Mária-siralom (1300 körül).** Az első ismert magyar nyelvű vers. Egy latin egyházi költemény szabad átdolgozása: Mária siratja a keresztre feszített Jézust. Gazdag a hangzásban: alliterációk, rímek jellemzik.

**Mit tanulunk belőlük?** A nyelvemlékek megmutatják, hogyan változott a magyar nyelv hangrendszere, szókincse és nyelvtana. Például sok szó végén akkor még magánhangzó állt, amely azóta lekopott.`,
      followups: ['Mi a különbség a szórványemlék és a szövegemlék között?', 'Melyik az első magyar nyelvű vers?'] },
    { id: 'kommunikacio-tetel', title: 'A kommunikáció tényezői és funkciói', kind: 'Nyelvi mintatétel (saját)', task: 'Mutasd be a kommunikáció tényezőit és funkcióit példákkal!',
      outline: ['A kommunikáció fogalma.', 'Tényezők: adó, vevő, üzenet, csatorna, kód, beszédhelyzet.', 'Funkciók: tájékoztató, kifejező, felhívó, kapcsolatfenntartó, metanyelvi, esztétikai.', 'Nem nyelvi jelek.', 'Saját példa: egy hétköznapi helyzet elemzése.'],
      answer: `**Fogalom.** A kommunikáció információcsere: az adó egy kód segítségével, valamilyen csatornán keresztül üzenetet juttat el a vevőhöz, egy adott beszédhelyzetben.

**Tényezők.** Adó (aki közöl), vevő (akinek szól), üzenet (a közlés tartalma), csatorna (a közlés fizikai útja: hanghullám, papír, telefon, internet), kód (a jelrendszer: pl. a magyar nyelv, a Morse-jelek), beszédhelyzet vagy valóság (a körülmények: hely, idő, a résztvevők viszonya). Egy példa: ha a buszról írok egy üzenetet a barátnőmnek, hogy késem, én vagyok az adó, ő a vevő, az üzenet a késés ténye, a csatorna a telefon, a kód a magyar nyelv (és néhány emoji), a beszédhelyzet a dugó.

**Funkciók.** A közlésnek egyszerre több funkciója is lehet, de rendszerint egy a meghatározó: tájékoztató (tényt közöl), kifejező (az adó érzelmeit fejezi ki), felhívó (cselekvésre késztet), kapcsolatfenntartó (pl. köszönés, „Ugye értitek?”), metanyelvi (a nyelvről szól, pl. „A *ló* főnév.”), esztétikai (a közlés formája maga is érték, pl. versben, szójátékban).

**Nem nyelvi jelek.** A szóbeli kommunikációt mimika, gesztusok, testtartás, tekintet, térköz és a hangzás (hanglejtés, hangerő, tempó) kíséri. Ezek erősíthetik vagy akár meg is cáfolhatják a szavak jelentését.

**Összegzés.** A sikeres kommunikációhoz minden tényezőnek működnie kell: ha például az adó és a vevő nem ugyanazt a kódot használja, vagy zajos a csatorna, félreértés keletkezik.`,
      followups: ['Mi a különbség a csatorna és a kód között?', 'Mondj példát a metanyelvi funkcióra!'] },
  ],
};

export default {
  id: 'mag', name: 'Magyar nyelv és irodalom', short: 'Magyar', icon: '📖',
  intro: OFFICIAL.mag + `

### Hogyan készülj?
1. **Nyelvtan és szövegértés:** ezek gyorsan fejleszthetők – gyakorolj sokat a feladatokkal.
2. **Irodalom:** a szerzőket és a fő műveket leckéről leckére tanuld; a verseket olvasd el teljes terjedelmükben is!
3. **Szövegalkotás:** havonta legalább egy műértelmező szöveget írj meg, és értékeld a szempontsor alapján.
4. **Szóbeli:** kérd el az iskolai tételsort, és minden tételhez készíts vázlatot.

:::info A kötelező szerzők listája
A vizsgakövetelmény kiemelt szerzőket és műveket nevez meg. A sajtóban megjelent összefoglalók szerint ezek között szerepel például Ady Endre, Arany János, Babits Mihály, Jókai Mór és Herczeg Ferenc, de **a pontos, aktuális listát az Oktatási Hivatal vizsgaleírásában ellenőrizd!** Az alkalmazás leckéi a legfontosabb szerzőket dolgozzák fel; a hiányzókat a Források oldal sorolja fel.
:::`,
  topics: T,
  examTasks: readingTasks,
  extrasHTML: null,
  mock: {
    title: 'Magyar nyelv és irodalom próbaérettségi (középszint)',
    summary: '240 perc · I. feladatlap: 90 perc, 60 pont · II. feladatlap: 150 perc, 40 pont',
    intro: 'A próbaérettségi a hivatalos középszintű írásbeli felépítését követi. Az **I. feladatlap** szövegértési-nyelvi (40 pont) és irodalmi (20 pont) feladatokat tartalmaz; a **II. feladatlapon** két műértelmező szövegalkotási feladat közül egyet választasz (40 pont). A szövegalkotást papíron is megírhatod – a végén a szempontsor alapján értékeled.',
    oralNote: 'a kötelező szóbelit nem tartalmazza (azt a Szóbeli felkészülés menüben gyakorolhatod)',
    shortOption: true,
    parts: [
      { id: 'I', title: 'I. feladatlap', minutes: 90, points: 60, note: 'Szövegértési-nyelvi feladatsor (40 pont) és irodalmi feladatlap (20 pont).',
        items: [
          { tasks: ['mag-szoveg-1', 'mag-szoveg-2'], n: 1 },
          { pool: { topics: ['kommunikacio', 'hangtan', 'szoelemek', 'mondattan', 'helyesiras', 'jelentestan', 'nyelvtortenet', 'stilus', 'retorika'] }, n: 15, pts: 2 },
          { pool: { topics: ['irodalom-alap', 'petofi', 'arany', 'ady', 'babits', 'kosztolanyi', 'jozsef-attila', 'reformkor', 'proza', 'radnoti'] }, n: 10, pts: 2 },
        ] },
      { id: 'II', title: 'II. feladatlap', minutes: 150, points: 40, note: 'Műértelmező szövegalkotás: két feladat közül egyet kell választani.',
        choose: 'A két feladat közül **egyet** jelölj be és írj meg! A szöveget írhatod itt, vagy papíron (ilyenkor a mezőbe írd be: „papíron”). Az értékeléskor a szempontsor alapján pontozod magad.',
        items: [{ tasks: ['mag-essze-1', 'mag-essze-2'], n: 2, group: 'E', need: 1 }] },
    ],
  },
  oral,
  extras: {},
};
