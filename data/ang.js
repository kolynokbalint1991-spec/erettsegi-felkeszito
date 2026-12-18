// ANGOL NYELV – középszint. Saját készítésű tananyag és gyakorlófeladatok.
// A nyelvtani magyarázatok magyarul, a példák angolul (felolvasható: [[en:...]]).
import { OFFICIAL } from './official.js';

const T = [];
const NYH = ['nyh'];

// ================= NYELVTAN =================
T.push({
  id: 'present', title: 'Jelen idők: Present Simple és Present Continuous', group: 'Nyelvtan', prio: 1, w: 2, est: 35, prereq: [],
  need: 'Az egyszerű jelen és a folyamatos jelen képzése, használata; az állapotot kifejező igék (state verbs).',
  sum: '- **Present Simple:** szokás, ismétlődés, általános igazság – *I play tennis every Sunday.* (E/3: **-s**: she play**s**)\n- **Present Continuous:** most, éppen zajló, vagy átmeneti dolog – *I am playing tennis now.* (am/is/are + **-ing**)\n- Állapotot kifejező igék (know, like, want, believe, understand) általában **nem** állnak -ing alakban.',
  lesson: `## Present Simple – egyszerű jelen
**Mikor?** Szokások, ismétlődő cselekvések, általános igazságok, menetrendek.
- [[en:I usually get up at seven.]] – Általában hétkor kelek.
- [[en:Water boils at 100 degrees.]] – A víz 100 fokon forr.

**Képzés:**
| | Állító | Tagadó | Kérdő |
|---|---|---|---|
| I/you/we/they | I **work** | I **don't** work | **Do** you work? |
| he/she/it | she **works** | she **doesn't** work | **Does** she work? |

:::warn Az E/3 -s
He/she/it után az ige **-s** végződést kap: *she work**s***, *he go**es***, *it watch**es***. Tagadásban és kérdésben viszont a **does** viszi az -s-t, az ige alapalakban marad: *Does she work?* (nem: ~~Does she works?~~)
:::

**Jelzőszavak:** always, usually, often, sometimes, never, every day, on Mondays.

## Present Continuous – folyamatos jelen
**Mikor?** Ami **most, a beszéd pillanatában** zajlik, vagy átmeneti helyzet.
- [[en:Look! It is snowing.]] – Nézd! Esik a hó.
- [[en:I am staying with my aunt this week.]] – Ezen a héten a nagynénémnél lakom (átmenetileg).

**Képzés:** am/is/are + ige**-ing**: *I am reading, she is reading, they are reading.*

**Jelzőszavak:** now, at the moment, Look!, Listen!, this week, today.

## Állapotot kifejező igék (state verbs)
Ezek nem cselekvést, hanem állapotot fejeznek ki, ezért **nem** használjuk őket folyamatos alakban: *know, understand, believe, like, love, hate, want, need, prefer, belong, seem.*
- ✅ [[en:I know the answer.]] ❌ ~~I am knowing the answer.~~`,
  examples: [`**Feladat:** *My brother ___ (play) football every Saturday, but today he ___ (help) our dad.*

**Megoldás:** *plays* (szokás, every Saturday → Present Simple, E/3 -s) · *is helping* (ma, átmeneti → Present Continuous).`],
  mistakes: '- Elmarad az E/3 -s: ~~she work~~ → *she works*.\n- Kérdésben kétszer jelölik: ~~Does he plays?~~ → *Does he play?*\n- State verb -ing alakban: ~~I am wanting~~ → *I want*.',
  tip: 'Kérdezd meg magadtól: **szokás** (→ Simple) vagy **most éppen** (→ Continuous)?',
  exam: 'A nyelvhelyességi részben gyakori: igét kell a megfelelő alakba tenni egy összefüggő szövegben.',
  flash: [['I usually get up at seven.', 'Általában hétkor kelek. (szokás → Present Simple)'], ['Look! It is snowing.', 'Nézd! Esik a hó. (most → Present Continuous)'], ['Does she work here?', 'Itt dolgozik? (does + alapalak)'], ['state verbs', 'know, like, want, believe… – nem állnak -ing alakban']],
  q: [
    { id: 'ang-pres-01', st: 'Present Continuous', d: 1, tags: NYH, type: 'mc', q: 'Look! It ___ outside.', opts: ['is snowing', 'snows', 'snow', 'has snowed'], a: 0,
      h: ['A „Look!” azt jelzi, hogy valami **éppen most** történik.', 'Most zajló cselekvés → am/is/are + -ing.'],
      steps: ['Jelzőszó: **Look!** → a cselekvés most zajlik.', 'Most zajló cselekvés: Present Continuous.', 'it → **is** + snow**ing** = *is snowing*.'],
      exp: 'A „Look!” felkiáltás a beszéd pillanatában zajló eseményre utal, ezért Present Continuous kell: *It is snowing.*', simple: 'Ha valamit „most, a szemed előtt” látsz történni, -ing alakot használj: is snowing.',
      why: { 1: 'A Present Simple szokásra vagy általános igazságra utal, nem a most zajló eseményre.', 2: 'Az „it” után az ige nem állhat puszta alapalakban.', 3: 'A Present Perfect múltbeli eseményt köt a jelenhez, de a „Look!” azt mutatja, hogy most is zajlik.' },
      mis: 'Sokan a magyar „esik” alapján egyszerű jelent írnak – az angol külön jelöli, ha valami éppen most történik.', pts: 2 },
    { id: 'ang-pres-02', st: 'Simple vs Continuous', d: 2, tags: NYH, type: 'cloze', q: 'Írd be az igét a megfelelő alakban!', text: 'My sister {{1}} (work) in a bank, but this week she {{2}} (stay) at home because she is ill.', a: [['works'], ['is staying', "'s staying", '’s staying']],
      h: ['Az első ige egy állandó helyzetet ír le (hol dolgozik).', 'A második egy átmeneti helyzetet (ezen a héten).'],
      steps: ['1. *works*: állandó helyzet → Present Simple; my sister = she → -s.', '2. *is staying*: „this week” → átmeneti helyzet → Present Continuous.'],
      exp: 'Az állandó helyzetet (munkahely) Present Simple-lel, az átmeneti helyzetet („this week”) Present Continuous-szal fejezzük ki.', simple: 'Ami mindig így van: works. Ami csak most, ezen a héten: is staying.', pts: 2 },
    { id: 'ang-pres-03', st: 'state verbs', d: 2, tags: NYH, type: 'mc', q: 'Melyik mondat helyes?', opts: ['I know the answer.', 'I am knowing the answer.', 'I knows the answer.', 'I am know the answer.'], a: 0,
      h: ['A „know” állapotot fejez ki, nem cselekvést.', 'Az állapotot kifejező igék nem állnak -ing alakban.'],
      steps: ['A *know* (tudni) state verb → nem lehet -ing alakban.', 'I után nincs -s.', 'Helyes: *I know the answer.*'],
      exp: 'A *know* állapotot kifejező ige, ezért akkor is egyszerű jelenben áll, ha a mondat a jelen pillanatra vonatkozik.', simple: 'Tudni valamit nem „cselekvés”, hanem állapot – ezért nincs -ing.',
      why: { 1: 'State verb nem áll folyamatos alakban.', 2: 'Az -s csak E/3-ban (he/she/it) kell.', 3: 'Az „am” után nem állhat az ige alapalakja.' }, pts: 2 },
  ],
});

T.push({
  id: 'past', title: 'Múlt idők: Past Simple, Past Continuous, used to', group: 'Nyelvtan', prio: 1, w: 2, est: 35, prereq: ['present'],
  need: 'A szabályos és rendhagyó igék múlt ideje, a folyamatos múlt, valamint a „used to” szerkezet.',
  sum: '- **Past Simple:** lezárt múltbeli esemény – *I visited London last year.* (szabályos: -ed; rendhagyó: go → went)\n- Tagadás/kérdés: **did** + alapalak – *Did you see it? I didn\'t see it.*\n- **Past Continuous:** a múlt egy pontján folyamatban lévő cselekvés – *I was reading when you called.*\n- **used to:** régi szokás, ami már nincs – *I used to play the piano.*',
  lesson: `## Past Simple – egyszerű múlt
**Mikor?** Befejezett, lezárt múltbeli események, gyakran pontos időponttal: *yesterday, last week, in 2020, two days ago*.
- Szabályos igék: **-ed**: *work → worked, play → played, stop → stopped*.
- Rendhagyó igék: meg kell tanulni őket! *go → went, see → saw, buy → bought, take → took, write → wrote*.

| Állító | Tagadó | Kérdő |
|---|---|---|
| I **went** | I **didn't go** | **Did** you **go**? |

:::warn did után alapalak!
Tagadásban és kérdésben a **did** jelöli a múltat, az ige alapalakban marad: *Did you **see**?* (nem: ~~Did you saw?~~)
:::

## Past Continuous – folyamatos múlt
**Mikor?** Egy múltbeli pillanatban éppen zajló cselekvés; gyakran egy rövid esemény „szakítja meg”.
- [[en:I was having a shower when the phone rang.]] – Épp zuhanyoztam, amikor megszólalt a telefon.
- Képzés: **was/were + -ing**.

## used to – régi szokás
Olyan múltbeli szokás vagy állapot, ami **ma már nem igaz**.
- [[en:I used to live in Debrecen.]] – Régen Debrecenben laktam (de már nem).
- Tagadás: *I didn't use to…* · Kérdés: *Did you use to…?*

:::tip Ne keverd!
*be used to + -ing* = hozzá van szokva valamihez: [[en:I am used to getting up early.]]
:::`,
  examples: [`**Feladat:** *When I ___ (arrive) home, my parents ___ (watch) TV.*

**Megoldás:** *arrived* (rövid, lezárt esemény → Past Simple) · *were watching* (folyamatban volt, amikor megérkeztem → Past Continuous).`],
  mistakes: '- ~~Did you went?~~ → *Did you go?*\n- ~~goed, buyed~~ → *went, bought*.\n- A *used to* és a *be used to* összekeverése.',
  tip: 'Rövid esemény = Past Simple; háttérben zajló, hosszabb cselekvés = Past Continuous.',
  exam: 'Elbeszélő szövegekben (történet, beszámoló) gyakran kell a múlt idők közül választani.',
  flash: [['go – went – gone', 'megy'], ['see – saw – seen', 'lát'], ['buy – bought – bought', 'vesz (vásárol)'], ['I used to live in Debrecen.', 'Régen Debrecenben laktam (már nem).'], ['I was reading when you called.', 'Épp olvastam, amikor hívtál.']],
  q: [
    { id: 'ang-past-01', st: 'Past Simple vs Continuous', d: 2, tags: NYH, type: 'cloze', q: 'Írd be az igét a megfelelő alakban!', text: 'When I {{1}} (arrive) home, my parents {{2}} (watch) TV.', a: [['arrived'], ['were watching']],
      h: ['Melyik a rövid, lezárt esemény, és melyik volt „folyamatban”?', 'A háttérben zajló cselekvés: was/were + -ing.'],
      steps: ['A megérkezés rövid, lezárt esemény → *arrived*.', 'A tévézés már folyamatban volt, amikor megérkeztem → *were watching* (my parents = they → were).'],
      exp: 'A rövid, „közbeszóló” eseményt Past Simple-lel, a háttérben zajló cselekvést Past Continuous-szal fejezzük ki.', simple: 'Megérkeztem (egy pillanat) – ők épp tévéztek (már tartott).', pts: 2 },
    { id: 'ang-past-02', st: 'rendhagyó igék', d: 1, tags: NYH, type: 'mc', q: 'Yesterday we ___ to the cinema.', opts: ['went', 'goed', 'have gone', 'go'], a: 0,
      h: ['A „yesterday” lezárt múltbeli időpont.', 'A „go” rendhagyó ige.'],
      steps: ['yesterday → Past Simple.', 'go → **went** (rendhagyó).'],
      exp: 'A *yesterday* lezárt múltbeli időpont, ezért Past Simple kell; a *go* múlt ideje rendhagyó: *went*.', simple: 'Tegnap = múlt idő. A „go” múltja: went.',
      why: { 1: 'A „go” rendhagyó ige, nem kap -ed végződést.', 2: 'A Present Perfect nem állhat pontos múltbeli időponttal (yesterday).', 3: 'Ez jelen idő.' }, pts: 2 },
    { id: 'ang-past-03', st: 'used to', d: 2, tags: NYH, type: 'mc', q: 'I ___ play the piano when I was a child, but I stopped when I was twelve.', opts: ['used to', 'use to', 'was used to', 'am used to'], a: 0,
      h: ['Régi szokás, ami ma már nincs.', 'Állító mondatban: used to + alapalak.'],
      steps: ['Gyerekkori szokás, ami megszűnt → **used to** + alapalak.', 'Állító mondatban *used* (-d-vel).'],
      exp: 'A *used to* múltbeli, már megszűnt szokást fejez ki: *I used to play the piano.*', simple: 'Régen zongoráztam, ma már nem → used to.',
      why: { 1: 'Állító mondatban „used” kell (a „use to” csak did után áll: didn’t use to).', 2: 'A „be used to” = hozzá van szokva valamihez, és -ing alak követi.', 3: 'Jelen idejű „hozzá vagyok szokva” – nem illik ide.' }, pts: 2 },
  ],
});

T.push({
  id: 'perfect', title: 'Present Perfect (és Past Simple)', group: 'Nyelvtan', prio: 1, w: 2, est: 40, prereq: ['past'],
  need: 'A befejezett jelen képzése és használata; for/since; already/yet/just/ever/never; különbség a Past Simple-lel szemben.',
  sum: '- **have/has + 3. alak** (worked, gone, seen).\n- Használat: múltban kezdődött és máig tart (*I have lived here for 5 years*), vagy múltbeli esemény, amelynek **jelenbeli eredménye** van, pontos időpont nélkül.\n- **for** + időtartam (for ten years), **since** + kezdőpont (since 2015).\n- Pontos múltbeli időponttal (yesterday, in 2010, ago) → **Past Simple**!',
  lesson: `## Present Perfect – befejezett jelen
**Képzés:** have/has + az ige **3. alakja** (szabályos: -ed; rendhagyó: *go – went – **gone***).
- [[en:I have finished my homework.]] – Befejeztem a házimat (most kész van).
- [[en:She has never been to London.]] – Még sosem járt Londonban.

## Mikor használjuk?
1. **Múltban kezdődött, és még most is tart:** [[en:I have lived here since 2015.]] (Magyarul jelen időt mondunk: „2015 óta itt lakom”!)
2. **Tapasztalat** (valaha / soha): *Have you ever eaten sushi?*
3. **Múltbeli esemény jelenbeli eredménnyel, időpont nélkül:** *I have lost my keys.* (most nincs meg)

## for vagy since?
| for + időtartam | since + kezdőpont |
|---|---|
| for ten years, for two weeks | since 2015, since Monday, since I was a child |

## already, yet, just
- *already* = már (állító): *I have already eaten.*
- *yet* = már? / még nem (kérdő, tagadó, mondat végén): *Have you finished **yet**? I haven't finished **yet**.*
- *just* = épp most: *She has just left.*

:::warn Present Perfect vagy Past Simple?
Ha van **pontos múltbeli időpont** (yesterday, last week, in 2010, two days ago, when I was young) → **Past Simple**.
✅ *I lost my keys yesterday.* ❌ ~~I have lost my keys yesterday.~~
:::`,
  examples: [`**Feladat:** *We ___ (know) each other ___ (for/since) we were children.*

**Megoldás:** *have known* (máig tart → Present Perfect) · *since* (kezdőpont: „amióta gyerekek voltunk”).`],
  mistakes: '- Magyaros jelen idő: ~~I live here since 2015~~ → *I have lived here since 2015*.\n- Present Perfect pontos múltbeli időponttal.\n- for és since felcserélése.',
  tip: 'Van pontos múltbeli időpont? → Past Simple. Nincs, és a jelenhez kötődik? → Present Perfect.',
  exam: 'A nyelvhelyességi feladatokban az egyik leggyakoribb nyelvtani pont.',
  flash: [['I have lived here since 2015.', '2015 óta itt lakom. (since + kezdőpont)'], ['for ten years', 'tíz éve, tíz évig (for + időtartam)'], ['Have you finished yet?', 'Befejezted már?'], ['She has just left.', 'Épp most ment el.'], ['be – was/were – been', 'van, lenni']],
  q: [
    { id: 'ang-perf-01', st: 'since', d: 1, tags: NYH, type: 'mc', q: 'I ___ in this town since 2015.', opts: ['have lived', 'live', 'lived', 'am living'], a: 0,
      h: ['A „since 2015” azt jelzi, hogy a helyzet 2015-ben kezdődött, és még most is tart.', 'Múltban kezdődött és máig tart → have/has + 3. alak.'],
      steps: ['since + kezdőpont → a cselekvés máig tart.', 'Ilyenkor angolul Present Perfect kell: *have lived*.'],
      exp: 'A *since* kezdőpontot jelöl; a máig tartó helyzetet Present Perfect fejezi ki. (Magyarul jelen időt mondunk: „2015 óta itt lakom”.)', simple: 'Ami régen kezdődött és még most is tart: have + 3. alak.',
      why: { 1: 'Ez magyaros szerkezet: angolul since mellett nem állhat egyszerű jelen.', 2: 'A Past Simple lezárt múltat jelent – de még most is ott lakom.', 3: 'A Present Continuous nem fejezi ki a múltban kezdődött időtartamot.' },
      mis: 'A magyar „óta” jelen idővel áll – ezt sokan tükörfordítják.', pts: 2 },
    { id: 'ang-perf-02', st: 'Past Simple időponttal', d: 1, tags: NYH, type: 'mc', q: 'I ___ my keys yesterday.', opts: ['lost', 'have lost', 'have been losing', 'had lose'], a: 0,
      h: ['Van a mondatban pontos múltbeli időpont?', 'yesterday → …'],
      steps: ['„yesterday” pontos, lezárt múltbeli időpont.', 'Ilyenkor Past Simple kell: *lost*.'],
      exp: 'Pontos múltbeli időpont (yesterday) mellett nem állhat Present Perfect, csak Past Simple.', simple: 'Tegnap → egyszerű múlt.',
      why: { 1: 'Present Perfect nem állhat a „yesterday” mellett.', 2: 'Folyamatos befejezett jelen – értelmetlen ebben a mondatban.', 3: 'Nyelvtanilag hibás alak.' }, pts: 2 },
    { id: 'ang-perf-03', st: 'for / since', d: 1, tags: NYH, type: 'cloze', q: 'Írd be: for vagy since?', text: 'We have known each other {{1}} ten years – {{2}} we were at primary school.', a: [['for'], ['since']],
      h: ['Időtartam vagy kezdőpont?', '„ten years” időtartam; „we were at primary school” kezdőpont.'],
      steps: ['ten years = időtartam → **for**.', '„amióta általános iskolások voltunk” = kezdőpont → **since**.'],
      exp: '*for* + időtartam, *since* + kezdőpont (időpont vagy esemény).', simple: 'Mennyi ideje? → for. Mióta? → since.', pts: 2 },
    { id: 'ang-perf-04', st: 'yet / already', d: 2, tags: NYH, type: 'mc', q: 'Have you finished your homework ___?', opts: ['yet', 'already', 'since', 'ago'], a: 0,
      h: ['Kérdő mondat végére melyik szó illik?', '„már?” a kérdés végén.'],
      steps: ['Kérdő mondat végén a „már?” jelentést a **yet** fejezi ki.'],
      exp: 'A *yet* kérdő és tagadó mondatok végén áll: *Have you finished yet?* / *I haven’t finished yet.*', simple: 'Kérdés végén: yet.',
      why: { 1: 'Az „already” főleg állító mondatban, az ige előtt áll.', 2: 'A since kezdőpontot jelöl, utána időpont kellene.', 3: 'Az „ago” Past Simple-lel áll, és időtartam előzi meg (two days ago).' }, pts: 2 },
  ],
});

T.push({
  id: 'future', title: 'A jövő idő kifejezése', group: 'Nyelvtan', prio: 1, w: 2, est: 30, prereq: ['present'],
  need: 'will, be going to, Present Continuous (megbeszélt program), Present Simple (menetrend).',
  sum: '- **will:** hirtelen döntés, ígéret, jóslat véleményként – *I\'ll help you.*\n- **be going to:** előre eltervezett szándék, vagy látható jelekre épülő jóslat – *Look at the clouds! It\'s going to rain.*\n- **Present Continuous:** megbeszélt program – *I\'m meeting Anna tomorrow.*\n- **Present Simple:** menetrend – *The train leaves at 7.45.*',
  lesson: `## will
- **Hirtelen döntés** (a beszéd pillanatában): [[en:The phone is ringing. I'll answer it.]]
- **Ígéret, felajánlás:** *I'll help you with your homework.*
- **Jóslat véleményként:** *I think it will be a great party.*

## be going to
- **Előre eltervezett szándék:** [[en:I'm going to study medicine.]]
- **Látható jelekre épülő jóslat:** [[en:Look at those dark clouds! It's going to rain.]]

## Present Continuous jövő jelentéssel
**Megbeszélt, időponthoz kötött program:** *I'm meeting Anna at six tomorrow.*

## Present Simple jövő jelentéssel
**Menetrend, órarend:** *The train leaves at 7.45 tomorrow.* *The film starts at 8.*

:::tip Gyors döntési fa
Most döntöttem el? → **will**. Már eldöntöttem? → **going to**. Már meg is beszéltük időponttal? → **Present Continuous**. Menetrend? → **Present Simple**.
:::`,
  examples: [`**Feladat:** *A: I've got a terrible headache. B: Wait, I ___ (get) you some water.*

**Megoldás:** *'ll get* – hirtelen döntés, felajánlás → will.`],
  mistakes: '- Látható jel alapján will-t használnak going to helyett.\n- Menetrendnél will-t használnak (nem hiba minden esetben, de a vizsgán a Present Simple a várt válasz).',
  tip: 'will = most döntöm el; going to = már eldöntöttem / látom a jeleket.',
  exam: 'Levélírásnál is fontos: tervek leírásakor (*I\'m going to…*) és ajánlatnál (*I\'ll…*).',
  flash: [["I'll answer it.", 'Felveszem. (hirtelen döntés → will)'], ["It's going to rain.", 'Esni fog. (látható jel → going to)'], ["I'm meeting Anna tomorrow.", 'Holnap találkozom Annával. (megbeszélt program)'], ['The train leaves at 7.45.', 'A vonat 7.45-kor indul. (menetrend)']],
  q: [
    { id: 'ang-fut-01', st: 'going to', d: 2, tags: NYH, type: 'mc', q: 'Look at those dark clouds! It ___ rain.', opts: ['is going to', 'will', 'rains', 'is raining to'], a: 0,
      h: ['Mi alapján mondjuk, hogy esni fog?', 'Látható jelre épülő jóslat → …'],
      steps: ['A sötét felhők **látható jelek**.', 'Látható jelre épülő jóslat → *be going to*: *It is going to rain.*'],
      exp: 'Ha a jóslat a jelenben látható jelekre épül, a *be going to* szerkezetet használjuk.', simple: 'Látom a felhőket → going to.',
      why: { 1: 'A „will” véleményen alapuló jóslat; itt látható jel van.', 2: 'Ez szokást/általános igazságot fejez ki.', 3: 'Nyelvtanilag hibás szerkezet.' }, pts: 2 },
    { id: 'ang-fut-02', st: 'will', d: 2, tags: NYH, type: 'mc', q: 'A: The phone is ringing.  B: OK, I ___ answer it.', opts: ['will', 'am going to', 'answer', 'am answering to'], a: 0,
      h: ['B most, a beszéd pillanatában dönt.', 'Hirtelen döntés → …'],
      steps: ['B nem tervezte előre, most dönt → **will** (*I\'ll answer it*).'],
      exp: 'A beszéd pillanatában hozott döntést *will*-lel fejezzük ki.', simple: 'Most jut eszembe, most döntöm el → will.',
      why: { 1: 'A „going to” előre eltervezett szándék – itt nincs előzetes terv.', 2: 'Jelen idő, nem fejez ki döntést.', 3: 'Hibás szerkezet.' }, pts: 2 },
    { id: 'ang-fut-03', st: 'menetrend', d: 2, tags: NYH, type: 'mc', q: 'Hurry up! The train ___ at a quarter to eight.', opts: ['leaves', 'is leave', 'will leaving', 'leave'], a: 0,
      h: ['Menetrendről van szó.', 'Menetrendnél Present Simple-t használunk.'],
      steps: ['Menetrend → Present Simple.', 'the train = it → *leaves*.'],
      exp: 'Menetrendszerű jövőbeli eseményeknél Present Simple áll.', simple: 'A vonat menetrend szerint indul → leaves.',
      why: { 1: 'Hibás szerkezet (is + alapalak).', 2: 'Hibás szerkezet (will után alapalak kell).', 3: 'E/3-ban -s kell.' }, pts: 2 },
  ],
});

T.push({
  id: 'modals', title: 'Módbeli segédigék', group: 'Nyelvtan', prio: 1, w: 2, est: 30, prereq: ['present'],
  need: 'can/could, must/have to, mustn\'t/don\'t have to, should, may/might jelentése és használata.',
  sum: '- **can/could:** képesség, lehetőség, engedély kérése.\n- **must:** belső kötelesség; **have to:** külső kötelesség.\n- **mustn\'t** = tilos! · **don\'t have to** = nem kötelező.\n- **should:** tanács. · **may/might:** lehetőség (talán).',
  lesson: `## A legfontosabb módbeli segédigék
| Segédige | Jelentés | Példa |
|---|---|---|
| **can** | tud, -hat/-het | [[en:I can swim.]] |
| **could** | tudott; udvarias kérés | [[en:Could you help me, please?]] |
| **must** | kell (belső kötelesség) | [[en:I must study harder.]] |
| **have to** | kell (külső kötelesség, szabály) | [[en:We have to wear a uniform at school.]] |
| **mustn't** | **tilos** | [[en:You mustn't smoke here.]] |
| **don't have to** | **nem kell, nem kötelező** | [[en:You don't have to come if you're busy.]] |
| **should** | kellene (tanács) | [[en:You should see a doctor.]] |
| **may / might** | talán, lehet, hogy | [[en:It might rain later.]] |

:::warn A legnagyobb csapda
**mustn't** ≠ **don't have to**! *You mustn't go* = Nem mehetsz (tilos). *You don't have to go* = Nem kell elmenned (de elmehetsz).
:::

**Szabályok:** a módbeli segédige után **to nélküli alapalak** jön (*can swim*, nem ~~can to swim~~), és E/3-ban sincs -s (*she can*).`,
  examples: [`**Feladat:** *It's Sunday tomorrow, so you ___ get up early.* (mustn't / don't have to)

**Megoldás:** *don't have to* – nem kötelező korán kelni, de nem is tilos.`],
  mistakes: '- ~~She cans~~ → *she can*.\n- ~~I must to go~~ → *I must go*.\n- mustn\'t és don\'t have to keverése.',
  tip: 'mustn\'t = STOP tábla; don\'t have to = szabad választás.',
  exam: 'Levélírásnál tanácsadáskor (should), kérésnél (could) és szabályok leírásakor (have to, mustn\'t) is kell.',
  flash: [["You mustn't smoke here.", 'Itt tilos dohányozni.'], ["You don't have to come.", 'Nem kell eljönnöd (nem kötelező).'], ['You should see a doctor.', 'Orvoshoz kellene menned. (tanács)'], ['Could you help me, please?', 'Segítenél, kérlek? (udvarias kérés)'], ['It might rain later.', 'Lehet, hogy később esni fog.']],
  q: [
    { id: 'ang-mod-01', st: "mustn't", d: 1, tags: NYH, type: 'mc', q: 'You ___ smoke in the hospital. It is forbidden.', opts: ["mustn't", "don't have to", "needn't", "shouldn't have"], a: 0,
      h: ['„It is forbidden” = tilos.', 'Melyik fejezi ki a tiltást?'],
      steps: ['A „forbidden” tiltást jelent.', 'Tiltás → **mustn\'t**.'],
      exp: 'A *mustn\'t* tiltást fejez ki; a *don\'t have to* és a *needn\'t* csak azt jelenti, hogy nem kötelező.', simple: 'Tilos → mustn’t.',
      why: { 1: 'Ez azt jelenti: nem kötelező – de itt tilos.', 2: 'Szintén: nem szükséges – nem tiltás.', 3: 'Múltbeli dologra vonatkozó szemrehányás („nem kellett volna”).' }, pts: 2 },
    { id: 'ang-mod-02', st: "don't have to", d: 2, tags: NYH, type: 'mc', q: 'It\u2019s Saturday, so I ___ get up early. I can sleep until nine.', opts: ["don't have to", "mustn't", "can't", "haven't"], a: 0,
      h: ['Tilos korán kelni, vagy csak nem kötelező?', '„I can sleep until nine” – szabadon dönthet.'],
      steps: ['Szombaton nem kötelező korán kelni (de nem is tilos).', 'Nem kötelező → **don\'t have to**.'],
      exp: 'A *don\'t have to* azt fejezi ki, hogy valami nem kötelező.', simple: 'Nem kell korán kelnem – de felkelhetnék, ha akarnék.',
      why: { 1: 'Ez tiltás lenne – a korán kelés nem tilos.', 2: 'Ez képtelenséget jelentene („nem tudok”).', 3: 'Hibás szerkezet (a have to tagadása: don’t have to).' }, pts: 2 },
    { id: 'ang-mod-03', st: 'should', d: 1, tags: NYH, type: 'mc', q: 'You look really tired. You ___ go to bed earlier.', opts: ['should', "mustn't", 'could have', 'would rather'], a: 0,
      h: ['Tanácsot adunk valakinek.', 'Tanács → …'],
      steps: ['Tanácsadás → **should** + alapalak.'],
      exp: 'A *should* tanácsot fejez ki: „korábban kellene lefeküdnöd”.', simple: 'Tanács = should.',
      why: { 1: 'Tiltás lenne – értelmetlen.', 2: 'Múltbeli lehetőség („megtehetted volna”).', 3: 'Saját preferencia („inkább…”), nem tanács.' }, pts: 2 },
  ],
});

T.push({
  id: 'conditionals', title: 'Feltételes mondatok', group: 'Nyelvtan', prio: 1, w: 2, est: 35, prereq: ['future', 'past'],
  need: 'A 0., 1. és 2. típusú feltételes mondat (a 3. típus ismerete hasznos).',
  sum: '- **0.** általános igazság: *If you heat ice, it melts.* (If + jelen, jelen)\n- **1.** valós jövőbeli lehetőség: *If it rains, we will stay at home.* (If + jelen, will)\n- **2.** elképzelt, valószínűtlen helyzet: *If I had a lot of money, I would travel.* (If + múlt, would)\n- Az **if** utáni tagmondatban **nincs will / would**!',
  lesson: `## A feltételes mondatok típusai
| Típus | If-es tagmondat | Főmondat | Jelentés |
|---|---|---|---|
| **0.** | if + Present Simple | Present Simple | mindig igaz |
| **1.** | if + Present Simple | **will** + alapalak | valós, jövőbeli lehetőség |
| **2.** | if + **Past Simple** | **would** + alapalak | elképzelt, valószínűtlen |
| **3.** | if + Past Perfect | would have + 3. alak | múltbeli, már nem változtatható |

- 0.: [[en:If you heat ice, it melts.]]
- 1.: [[en:If it rains tomorrow, we will stay at home.]]
- 2.: [[en:If I had a lot of money, I would travel around the world.]]
- 3.: [[en:If I had studied more, I would have passed the exam.]]

:::warn Az if után nincs will!
❌ ~~If it will rain…~~ ✅ *If it rains…*
:::

:::tip If I were you…
Tanácsadásnál gyakori: [[en:If I were you, I would talk to her.]] (Minden személyben *were* is lehet.)
:::`,
  examples: [`**Feladat:** *If I ___ (be) taller, I ___ (play) basketball.*

**Megoldás:** *were/was* · *would play* – elképzelt helyzet (nem vagyok magasabb) → 2. típus.`],
  mistakes: '- *will* az if után.\n- 2. típusban jelen idő: ~~If I have money, I would…~~',
  tip: 'Valószínű → 1. típus (will). Csak elképzelem → 2. típus (would).',
  exam: 'Mondatkiegészítésben és levélírásnál is gyakori (pl. „If you come, we will…”).',
  flash: [['If it rains, we will stay at home.', 'Ha esik, otthon maradunk. (1. típus)'], ['If I had money, I would travel.', 'Ha lenne pénzem, utaznék. (2. típus)'], ['If I were you…', 'A helyedben…'], ['unless', 'hacsak nem (= if … not)']],
  q: [
    { id: 'ang-cond-01', st: '1. típus', d: 2, tags: NYH, type: 'cloze', q: 'Írd be az igét a megfelelő alakban!', text: 'If it {{1}} (rain) tomorrow, we {{2}} (stay) at home.', a: [['rains'], ['will stay', "'ll stay", '’ll stay']],
      h: ['Valós, jövőbeli lehetőségről van szó → 1. típus.', 'Az if után jelen idő, a főmondatban will.'],
      steps: ['Holnap eshet – valós lehetőség → 1. típusú feltételes mondat.', 'if + Present Simple: *it rains* (E/3 -s!).', 'Főmondat: *will stay*.'],
      exp: 'Az 1. típusú feltételes mondatban az if után Present Simple, a főmondatban will + alapalak áll.', simple: 'Ha holnap esik (jelen idő!), otthon maradunk (will).', pts: 2 },
    { id: 'ang-cond-02', st: '2. típus', d: 2, tags: NYH, type: 'mc', q: 'If I ___ a lot of money, I would travel around the world.', opts: ['had', 'have', 'would have', 'will have'], a: 0,
      h: ['A főmondatban „would” van – melyik típus ez?', '2. típus: if + Past Simple.'],
      steps: ['A főmondatban *would travel* → 2. típus (elképzelt helyzet).', 'Az if után Past Simple: *had*.'],
      exp: 'A 2. típusú feltételes mondatban az if után Past Simple áll (bár jelenre vonatkozik!).', simple: 'Képzeld el: ha lenne (had) pénzem, utaznék (would).',
      why: { 1: 'Jelen idő az 1. típusba illene, de a főmondatban would van.', 2: 'Az if után nem áll would.', 3: 'Az if után nem áll will.' }, pts: 2 },
    { id: 'ang-cond-03', st: '0. típus', d: 1, tags: NYH, type: 'mc', q: 'If you heat ice, it ___.', opts: ['melts', 'will melted', 'would melt', 'melted'], a: 0,
      h: ['Ez egy általános igazság – mindig így történik.', '0. típus: mindkét tagmondatban jelen idő.'],
      steps: ['Természeti törvény → 0. típus.', 'Mindkét tagmondat Present Simple: *it melts*.'],
      exp: 'Általános igazságoknál (0. típus) mindkét tagmondatban Present Simple áll.', simple: 'Ez mindig így van → jelen idő mindkét helyen.',
      why: { 1: 'Hibás alak (will után alapalak).', 2: 'Elképzelt helyzetet jelentene, pedig ez tény.', 3: 'Múlt idő – nem illik egy általános igazsághoz.' }, pts: 2 },
  ],
});

T.push({
  id: 'passive', title: 'A szenvedő szerkezet (Passive)', group: 'Nyelvtan', prio: 2, w: 2, est: 30, prereq: ['perfect'],
  need: 'A szenvedő szerkezet képzése különböző igeidőkben; mikor használjuk.',
  sum: '- Képzés: **be** (megfelelő igeidőben) + **3. alak**.\n- *English is spoken here.* (jelen) · *The bridge was built in 1849.* (múlt) · *It will be finished tomorrow.* (jövő)\n- Akkor használjuk, ha a cselekvés a fontos, nem a cselekvő (vagy nem ismert).\n- A cselekvőt *by*-jal jelölhetjük: *by the postman*.',
  lesson: `## Mi a szenvedő szerkezet?
Akkor használjuk, ha **nem az a fontos, ki csinálja**, hanem hogy **mi történik** valamivel.
- Cselekvő: [[en:Somebody cleans the room every day.]]
- Szenvedő: [[en:The room is cleaned every day.]]

## Képzés: be + 3. alak
| Igeidő | Példa |
|---|---|
| Present Simple | The room **is cleaned** every day. |
| Past Simple | The bridge **was built** in 1849. |
| Present Perfect | The tickets **have been sold**. |
| Future (will) | The results **will be announced** tomorrow. |
| módbeli segédige | This must **be done** today. |

A cselekvőt **by**-jal jelölhetjük: *The book was written **by** a famous author.*`,
  examples: [`**Feladat:** Alakítsd át szenvedőre: *They make cars in this factory.*

**Megoldás:** *Cars **are made** in this factory.* (Present Simple → are + 3. alak; a „they” elhagyható.)`],
  mistakes: '- Elmarad a *be*: ~~The bridge built in 1849~~.\n- A *be* rossz igeidőben áll.',
  tip: 'A *be* mutatja az igeidőt, a 3. alak a jelentést.',
  exam: 'Ismeretterjesztő szövegekben (olvasott szöveg) és nyelvhelyességi feladatokban gyakori.',
  flash: [['English is spoken here.', 'Itt angolul beszélnek.'], ['The bridge was built in 1849.', 'A hidat 1849-ben építették.'], ['build – built – built', 'épít'], ['by', '(szenvedő szerkezetben) által']],
  q: [
    { id: 'ang-pas-01', st: 'jelen', d: 1, tags: NYH, type: 'mc', q: 'English ___ all over the world.', opts: ['is spoken', 'speaks', 'is speaking', 'spoke'], a: 0,
      h: ['Az angol nyelv nem „beszél” – azt beszélik.', 'Szenvedő szerkezet: be + 3. alak.'],
      steps: ['A nyelvet beszélik → szenvedő szerkezet.', 'Általános igazság → Present Simple: *is* + *spoken*.'],
      exp: 'Az alany (English) elszenvedi a cselekvést, ezért szenvedő szerkezet kell: *is spoken*.', simple: 'Az angolt beszélik → is spoken.',
      why: { 1: 'Cselekvő alak: azt jelentené, hogy az angol nyelv beszél.', 2: 'Cselekvő, folyamatos – értelmetlen.', 3: 'Cselekvő múlt idő.' }, pts: 2 },
    { id: 'ang-pas-02', st: 'múlt', d: 2, tags: NYH, type: 'cloze', q: 'Írd be az igét szenvedő szerkezetben!', text: 'The Chain Bridge in Budapest {{1}} (build) in the 19th century. Today it {{2}} (visit) by thousands of tourists every day.', a: [['was built'], ['is visited']],
      h: ['Az első mondat múltbeli, a második jelenbeli (every day).', 'be + 3. alak: build → built, visit → visited.'],
      steps: ['1. Múlt (19th century) → *was built*.', '2. Jelen (every day) → *is visited*.'],
      exp: 'A szenvedő szerkezetben a *be* igeidejét a mondat időhatározója határozza meg: múlt → was, jelen → is.', simple: 'Régen építették (was built), ma látogatják (is visited).', pts: 2 },
    { id: 'ang-pas-03', st: 'jelen', d: 1, tags: NYH, type: 'mc', q: 'The letters ___ by the postman every morning.', opts: ['are delivered', 'deliver', 'are delivering', 'delivered by'], a: 0,
      h: ['A leveleket kézbesítik – ki végzi? a postás (by the postman).', 'every morning → jelen idő.'],
      steps: ['A *by* jelzi a cselekvőt → szenvedő szerkezet.', 'Szokás → Present Simple: *are delivered*.'],
      exp: 'A *by the postman* a szenvedő szerkezet cselekvőjét jelöli; szokásról van szó, ezért *are delivered*.', simple: 'A leveleket hozzák (are delivered) – a postás által.',
      why: { 1: 'Cselekvő alak – azt jelentené, hogy a levelek kézbesítenek.', 2: 'Cselekvő folyamatos alak.', 3: 'Hiányzik a „be”, és a „by” kétszer szerepelne.' }, pts: 2 },
  ],
});

T.push({
  id: 'reported', title: 'Függő beszéd és kérdésképzés', group: 'Nyelvtan', prio: 2, w: 1, est: 30, prereq: ['past'],
  need: 'Kérdések képzése (segédigével, kérdőszóval), függő beszéd, függő kérdés.',
  sum: '- Kérdés: segédige + alany + ige: *Do you like it? Where does she live?*\n- Függő beszédben az igeidő „egyet hátralép”: am/is → was, will → would.\n- Függő kérdésben **egyenes szórend**, nincs do/does/did: *He asked me where I lived.*',
  lesson: `## Kérdésképzés
- Segédigés kérdés: [[en:Are you ready?]] [[en:Can you swim?]] [[en:Have you seen it?]]
- do/does/did: [[en:Do you like pizza?]] [[en:Where does she live?]] [[en:What did you do yesterday?]]
- Alanyra kérdezés (do nélkül!): [[en:Who called you?]]

## Függő beszéd (reported speech)
Ha elmeséljük, mit mondott valaki, az igeidő általában „hátralép”:
| Egyenes | Függő |
|---|---|
| "I **am** tired." | She said (that) she **was** tired. |
| "I **will** help." | He said he **would** help. |
| "I **can** come." | She said she **could** come. |

## Függő kérdés
**Egyenes szórend**, nincs do/does/did, nincs kérdőjel!
- "Where do you live?" → [[en:He asked me where I lived.]]
- "Are you coming?" → [[en:She asked if I was coming.]]`,
  examples: [`**Feladat:** Alakítsd függő kérdéssé: *"What time does the film start?" she asked.*

**Megoldás:** *She asked what time the film started.*`],
  mistakes: '- Függő kérdésben kérdő szórend: ~~He asked me where did I live.~~\n- Alanyra kérdezésnél do: ~~Who did call you?~~',
  tip: 'Függő kérdés = sima kijelentő szórend a kérdőszó után.',
  exam: 'Levélírásnál sokszor kell kérdezni (*Could you tell me what time…?* – ez is függő kérdés!).',
  flash: [['Could you tell me where the station is?', 'Meg tudná mondani, hol van az állomás? (függő kérdés: egyenes szórend)'], ['She said she was tired.', 'Azt mondta, hogy fáradt.'], ['He asked if I was coming.', 'Megkérdezte, jövök-e.']],
  q: [
    { id: 'ang-rep-01', st: 'függő beszéd', d: 2, tags: NYH, type: 'mc', q: 'She said, "I am tired." → She said that she ___ tired.', opts: ['was', 'is being', 'were', 'has'], a: 0,
      h: ['Függő beszédben az igeidő általában hátralép.', 'am → …'],
      steps: ['Egyenes beszéd: *I am* (jelen).', 'Függő beszédben hátralép: *she was*.'],
      exp: 'A függő beszédben a jelen idő múlt időbe kerül: *am → was*.', simple: 'Azt mondta, hogy fáradt volt (angolul múlt idő).',
      why: { 1: 'Folyamatos alak – nem illik ide.', 2: 'A „she” mellett „was” kell, nem „were”.', 3: 'A „has” birtoklást jelent, nem „van”.' }, pts: 2 },
    { id: 'ang-rep-02', st: 'függő kérdés', d: 2, tags: NYH, type: 'mc', q: '"Where do you live?" → He asked me where ___.', opts: ['I lived', 'did I live', 'do I live', 'I live?'], a: 0,
      h: ['Függő kérdésben egyenes szórend van.', 'Nincs do/does/did, és az igeidő hátralép.'],
      steps: ['Egyenes szórend: alany + ige → *I lived*.', 'do you live → I lived (jelen → múlt).'],
      exp: 'A függő kérdésben kijelentő szórend áll, segédige nélkül, és az igeidő hátralép.', simple: 'Megkérdezte, hol laktam → where I lived.',
      why: { 1: 'Kérdő szórend – függő kérdésben hibás.', 2: 'Kérdő szórend és jelen idő.', 3: 'Függő kérdés után nincs kérdőjel, és az igeidő hátralép.' }, pts: 2 },
  ],
});

T.push({
  id: 'nouns', title: 'Névelők és mennyiségek', group: 'Nyelvtan', prio: 1, w: 2, est: 30, prereq: [],
  need: 'a/an/the, megszámlálható és megszámlálhatatlan főnevek, some/any, much/many/a lot of, a few/a little.',
  sum: '- **a/an:** egy (nem konkrét), első említés; **an** magánhangzóval kezdődő **hang** előtt (an apple, an hour).\n- **the:** konkrét, már ismert dolog.\n- Megszámlálhatatlan: information, advice, money, water, furniture – nincs többes száma, nem áll előtte a/an.\n- **much** + megszámlálhatatlan, **many** + többes szám; **a lot of** mindkettővel.',
  lesson: `## a / an / the
- **a/an** = egy (valamilyen, nem konkrét), vagy első említés: [[en:I saw an elephant at the zoo.]]
- **the** = az (konkrét, ismert, korábban említett): [[en:The elephant was very big.]]
- **an** magánhangzó**hang** előtt: *an apple, an hour* (a h néma!), de *a university* (ju- hanggal kezdődik).

## Megszámlálható és megszámlálhatatlan főnevek
| Megszámlálható | Megszámlálhatatlan |
|---|---|
| a book – two books | **information, advice, money, water, furniture, news, homework** |
| many books | much information |
| a few books | a little information |

:::warn Magyarul megszámlálható, angolul nem!
*információ(k), tanács(ok), bútor(ok), házi feladat(ok)* – angolul megszámlálhatatlanok: ❌ ~~an information, advices~~ ✅ *some information, a piece of advice*.
:::

## some / any
- **some**: állító mondatban, és kínálásnál/kérésnél: *Can I have some water?*
- **any**: tagadó és kérdő mondatban: *Have you got any brothers? I haven't got any money.*`,
  examples: [`**Feladat:** *Could you give me ___ (some/an) advice?*

**Megoldás:** *some* – az *advice* megszámlálhatatlan, nem állhat előtte *an*.`],
  mistakes: '- ~~an information, advices, furnitures~~.\n- ~~How many money~~ → *How much money*.\n- ~~a hour~~ → *an hour*.',
  tip: 'Meg tudod számolni angolul (one, two…)? → many / a few. Nem? → much / a little.',
  exam: 'Rövid nyelvhelyességi kérdésként és levélírásnál is előfordul.',
  flash: [['information (uncountable)', 'információ – nincs többes száma: some information'], ['advice / a piece of advice', 'tanács / egy tanács'], ['How much money…?', 'Mennyi pénz…?'], ['How many books…?', 'Hány könyv…?'], ['an hour', 'egy óra (néma h → an)']],
  q: [
    { id: 'ang-noun-01', st: 'megszámlálhatatlan', d: 1, tags: NYH, type: 'mc', q: 'Can I have ___ information about the course, please?', opts: ['some', 'an', 'many', 'a few'], a: 0,
      h: ['Az „information” angolul megszámlálhatatlan.', 'Kérésnél, megszámlálhatatlan főnév előtt: …'],
      steps: ['information = megszámlálhatatlan → nem állhat előtte *an*, *many*, *a few*.', 'Kérésnél: **some**.'],
      exp: 'Az *information* megszámlálhatatlan főnév, ezért *some* állhat előtte (kérésnél).', simple: 'Az információt angolul nem számoljuk → some information.',
      why: { 1: 'Megszámlálhatatlan főnév előtt nem állhat határozatlan névelő.', 2: 'A „many” csak megszámlálható többes számú főnévvel áll.', 3: 'Az „a few” is megszámlálható főnévvel áll.' },
      mis: 'Magyarul mondhatunk „egy információt” – angolul ez hibás.', pts: 2 },
    { id: 'ang-noun-02', st: 'much/many', d: 1, tags: NYH, type: 'mc', q: 'How ___ money do you need for the trip?', opts: ['much', 'many', 'few', 'lot'], a: 0,
      h: ['A „money” megszámlálható vagy megszámlálhatatlan?', 'Megszámlálhatatlan → much.'],
      steps: ['money = megszámlálhatatlan.', 'How **much** money?'],
      exp: 'A *money* megszámlálhatatlan, ezért *how much* kérdez rá.', simple: 'Pénzt nem darabra kérdezünk → how much.',
      why: { 1: 'A „many” megszámlálható főnevekkel áll (how many coins).', 2: 'A „few” megszámlálható főnévvel áll, és nem kérdőszó.', 3: 'A „lot” egyedül nem használható így (a lot of).' }, pts: 2 },
    { id: 'ang-noun-03', st: 'a/an/the', d: 1, tags: NYH, type: 'cloze', q: 'Írd be a megfelelő névelőt (a / an / the)!', text: 'I saw {{1}} elephant at the zoo. {{2}} elephant was very big and it ate {{3}} apple.', a: [['an'], ['the', 'The'], ['an']],
      h: ['Első említés → a/an; már ismert → the.', 'Az „elephant” és az „apple” magánhangzóval kezdődik.'],
      steps: ['1. Első említés, magánhangzó előtt → *an*.', '2. Már említettük (az elefánt) → *The*.', '3. Egy alma (nem konkrét), magánhangzó előtt → *an*.'],
      exp: 'Első említésnél határozatlan névelő (magánhangzó előtt *an*), a már ismert dologra *the*-vel utalunk.', simple: 'Láttam egy elefántot. Az elefánt nagy volt, és megevett egy almát.', pts: 2 },
  ],
});

T.push({
  id: 'adjectives', title: 'Melléknevek és határozószók fokozása', group: 'Nyelvtan', prio: 1, w: 1, est: 25, prereq: [],
  need: 'Középfok és felsőfok (-er/-est, more/most), rendhagyó alakok, too/enough, as … as.',
  sum: '- Rövid melléknév: tall → **taller** → **the tallest**.\n- Hosszú melléknév: interesting → **more** interesting → **the most** interesting.\n- Rendhagyó: good → better → best; bad → worse → worst; far → further → furthest.\n- **too** + melléknév (túl); melléknév + **enough** (elég).',
  lesson: `## Fokozás
| Alapfok | Középfok | Felsőfok |
|---|---|---|
| tall | tall**er** (than) | **the** tall**est** |
| big | big**ger** | the big**gest** |
| happy | happ**ier** | the happ**iest** |
| interesting | **more** interesting | **the most** interesting |
| **good** | **better** | **the best** |
| **bad** | **worse** | **the worst** |

- Összehasonlítás: [[en:My brother is taller than me.]] · [[en:This is the best film I have ever seen.]]
- Egyenlőség: [[en:She is as clever as her sister.]]

## too és enough
- **too** + melléknév = túl: [[en:The water is too cold to swim in.]]
- melléknév + **enough** = elég(gé): [[en:The water isn't warm enough to swim in.]] (az enough a melléknév **után** áll!)`,
  examples: [`**Feladat:** *Today is ___ (hot) day of the year.*

**Megoldás:** *the hottest* – felsőfok, egy szótagú melléknév → -est (a t megduplázódik).`],
  mistakes: '- ~~more better, the most good~~.\n- ~~enough warm~~ → *warm enough*.\n- ~~than me~~ helyett ~~that me~~.',
  tip: 'Rövid szó → -er/-est. Hosszú szó → more/most. good/bad rendhagyó!',
  exam: 'Gyakori a nyelvhelyességi feladatokban és a szóbeli képleírásnál (összehasonlítás!).',
  flash: [['good – better – the best', 'jó – jobb – a legjobb'], ['bad – worse – the worst', 'rossz – rosszabb – a legrosszabb'], ['as clever as', 'olyan okos, mint'], ['warm enough', 'elég meleg'], ['too cold', 'túl hideg']],
  q: [
    { id: 'ang-adj-01', st: 'rendhagyó felsőfok', d: 1, tags: NYH, type: 'mc', q: 'This is the ___ film I have ever seen.', opts: ['best', 'better', 'most good', 'goodest'], a: 0,
      h: ['Felsőfok kell (the … I have ever seen).', 'A „good” rendhagyó.'],
      steps: ['„the … I have ever seen” → felsőfok.', 'good → better → **best**.'],
      exp: 'A *good* felsőfoka rendhagyó: *the best*.', simple: 'A valaha látott legjobb film → the best.',
      why: { 1: 'Ez középfok.', 2: 'A good-ot nem fokozzuk most-tal.', 3: 'Nincs ilyen alak.' }, pts: 2 },
    { id: 'ang-adj-02', st: 'fokozás', d: 1, tags: NYH, type: 'cloze', q: 'Írd be a melléknév megfelelő alakját!', text: 'My brother is {{1}} (tall) than me, but I am {{2}} (good) at sports than him. Our sister is {{3}} (young) person in the family.', a: [['taller'], ['better'], ['the youngest']],
      h: ['„than” → középfok. A legfiatalabb → felsőfok.', 'good → better.'],
      steps: ['1. *taller* (középfok, than).', '2. *better* (a good rendhagyó középfoka).', '3. *the youngest* (felsőfok, the + -est).'],
      exp: 'A *than* középfokot kíván; a csoporton belüli „leg-” felsőfokot (*the* + -est).', simple: 'magasabb – jobb – a legfiatalabb.', pts: 2 },
    { id: 'ang-adj-03', st: 'enough', d: 2, tags: NYH, type: 'mc', q: 'The water isn\u2019t warm ___ to swim in.', opts: ['enough', 'too', 'so', 'very'], a: 0,
      h: ['Melyik szó áll a melléknév UTÁN?', '„nem elég meleg”'],
      steps: ['Jelentés: nem elég meleg ahhoz, hogy… → **enough**.', 'Az enough a melléknév után áll: *warm enough*.'],
      exp: 'Az *enough* a melléknév után áll, és azt fejezi ki, hogy valami elegendő mértékű-e.', simple: 'Nem elég meleg → warm enough.',
      why: { 1: 'A „too” a melléknév előtt áll, és „túl”-t jelent.', 2: 'A „so” a melléknév előtt áll.', 3: 'A „very” is a melléknév előtt áll.' }, pts: 2 },
  ],
});

T.push({
  id: 'clauses', title: 'Vonatkozó mellékmondatok és kérdőcímkék', group: 'Nyelvtan', prio: 2, w: 1, est: 25, prereq: ['reported'],
  need: 'who/which/that/where/whose; question tags.',
  sum: '- **who:** emberre · **which:** tárgyra, állatra · **that:** mindkettőre (nem vesszős mondatban) · **where:** helyre · **whose:** akinek a…\n- Kérdőcímke: állító mondat → tagadó címke (*You are coming, aren\'t you?*), tagadó mondat → állító címke.',
  lesson: `## Vonatkozó névmások
| Névmás | Mire? | Példa |
|---|---|---|
| **who** | emberre | [[en:The woman who lives next door is a doctor.]] |
| **which** | tárgyra, állatra | [[en:The book which I bought is great.]] |
| **that** | emberre és tárgyra is | *The film that we saw was funny.* |
| **where** | helyre | [[en:This is the hotel where we stayed.]] |
| **whose** | birtokos (akinek a…) | [[en:That's the boy whose dog bit me.]] |

## Kérdőcímkék (question tags)
Rövid „ugye?”-kérdés a mondat végén. A segédigét ismételjük meg **ellentétes** előjellel:
- [[en:You are coming to the party, aren't you?]]
- [[en:She doesn't like fish, does she?]]
- [[en:They went home, didn't they?]]
- Kivétel: *I am late, **aren't I**?*`,
  examples: [`**Feladat:** *He can swim, ___?*

**Megoldás:** *can't he?* – állító mondat, segédige: can → tagadó címke.`],
  mistakes: '- *which* emberre: ~~the man which~~.\n- Kérdőcímkében rossz segédige: ~~She likes it, isn\'t it?~~ → *doesn\'t she?*',
  tip: 'Kérdőcímke: keresd meg a segédigét (ha nincs: do/does/did), és fordítsd meg az előjelét!',
  exam: 'Mondatkiegészítésben és szövegértésnél is előfordul.',
  flash: [['who', 'aki (emberre)'], ['which', 'ami, amely (tárgyra)'], ['where', 'ahol'], ['whose', 'akinek a…'], ["You are coming, aren't you?", 'Ugye jössz?']],
  q: [
    { id: 'ang-cl-01', st: 'who', d: 1, tags: NYH, type: 'mc', q: 'The woman ___ lives next door is a doctor.', opts: ['who', 'which', 'whose', 'where'], a: 0,
      h: ['Emberre vonatkozik.', 'Emberre: who (vagy that).'],
      steps: ['A „woman” ember → **who**.'],
      exp: 'Emberre vonatkozó mellékmondatban *who* (vagy *that*) áll.', simple: 'A nő, aki a szomszédban lakik → who.',
      why: { 1: 'A „which” tárgyra, állatra vonatkozik.', 2: 'A „whose” birtokviszonyt fejez ki (akinek a…).', 3: 'A „where” helyre vonatkozik.' }, pts: 2 },
    { id: 'ang-cl-02', st: 'kérdőcímke', d: 2, tags: NYH, type: 'mc', q: 'You are coming to the party, ___?', opts: ["aren't you", "don't you", "isn't it", 'are you'], a: 0,
      h: ['A mondat segédigéje: are.', 'Állító mondat → tagadó címke.'],
      steps: ['Segédige: *are*.', 'Állító mondat → tagadó címke: *aren\'t you?*'],
      exp: 'A kérdőcímkében a mondat segédigéjét ismételjük, ellentétes előjellel: *are → aren\'t you?*', simple: 'Ugye jössz? → aren’t you?',
      why: { 1: 'A mondatban „are” van, nem „do”.', 2: 'Az alany „you”, nem „it”.', 3: 'Állító mondat után tagadó címke kell.' }, pts: 2 },
    { id: 'ang-cl-03', st: 'where', d: 2, tags: NYH, type: 'mc', q: 'This is the hotel ___ we stayed last summer.', opts: ['where', 'which', 'who', 'whose'], a: 0,
      h: ['A mellékmondatban nincs elöljárószó (stayed in it).', 'Helyre utalva: …'],
      steps: ['„ahol megszálltunk” – helyhatározó.', 'Helyre: **where**.'],
      exp: 'Helyre vonatkozó mellékmondatban *where* áll (= in which).', simple: 'A szálloda, ahol megszálltunk → where.',
      why: { 1: 'A „which” után itt „in” kellene: the hotel which we stayed in.', 2: 'A „who” emberre vonatkozik.', 3: 'A „whose” birtokviszony.' }, pts: 2 },
  ],
});

T.push({
  id: 'verbforms', title: 'Igenevek: -ing vagy to + ige?', group: 'Nyelvtan', prio: 2, w: 1, est: 25, prereq: [],
  need: 'Mely igék után áll -ing alak, és melyek után to + alapalak; elöljárószó után -ing.',
  sum: '- -ing: enjoy, finish, mind, avoid, suggest, can\'t stand, look forward to, be interested in.\n- to + ige: want, decide, hope, plan, promise, would like, need, agree.\n- **Elöljárószó után mindig -ing:** *interested in learning, good at swimming*.',
  lesson: `## -ing alak (gerund)
Ezek után az igék után **-ing** alak áll: **enjoy, finish, mind, avoid, suggest, miss, practise, can't stand, look forward to**.
- [[en:I enjoy reading books.]] · [[en:Would you mind opening the window?]] · [[en:I'm looking forward to seeing you.]]

## to + alapalak (infinitive)
Ezek után **to + ige** áll: **want, decide, hope, plan, promise, would like, need, agree, refuse, learn**.
- [[en:We decided to buy a new car.]] · [[en:I would like to ask a question.]]

:::warn Elöljárószó után -ing!
*interested **in** learning*, *good **at** swimming*, *thank you **for** helping*, *look forward **to** seeing* (itt a „to” elöljárószó!).
:::`,
  examples: [`**Feladat:** *Thank you for ___ (help) me.*

**Megoldás:** *helping* – a *for* elöljárószó, utána -ing.`],
  mistakes: '- ~~I look forward to see you~~ → *seeing*.\n- ~~I enjoy to read~~ → *reading*.',
  tip: 'Levélzárás: *I\'m looking forward to hearing from you.* – -ing!',
  exam: 'A levélírás klasszikus zárómondata ezt a szabályt teszteli.',
  flash: [['I enjoy reading.', 'Szeretek olvasni. (enjoy + -ing)'], ['We decided to go.', 'Úgy döntöttünk, hogy elmegyünk. (decide + to)'], ["I'm looking forward to hearing from you.", 'Várom válaszodat. (to + -ing!)'], ['Would you mind…?', 'Lenne olyan kedves…? (+ -ing)']],
  q: [
    { id: 'ang-vf-01', st: '-ing', d: 1, tags: NYH, type: 'mc', q: 'I enjoy ___ books in the evening.', opts: ['reading', 'to read', 'read', 'to reading'], a: 0,
      h: ['Az enjoy után milyen alak áll?', 'enjoy + -ing'],
      steps: ['Az *enjoy* után mindig -ing alak áll: *enjoy reading*.'],
      exp: 'Az *enjoy* igét -ing alak követi.', simple: 'enjoy + -ing.',
      why: { 1: 'Az enjoy után nem állhat to + ige.', 2: 'Az enjoy után nem állhat puszta alapalak.', 3: 'Hibás szerkezet.' }, pts: 2 },
    { id: 'ang-vf-02', st: 'to + ige', d: 1, tags: NYH, type: 'mc', q: 'We decided ___ a new car.', opts: ['to buy', 'buying', 'buy', 'to buying'], a: 0,
      h: ['A decide után milyen alak áll?', 'decide + to'],
      steps: ['A *decide* után *to* + alapalak áll.'],
      exp: 'A *decide* igét *to* + alapalak követi: *decided to buy*.', simple: 'decide + to.',
      why: { 1: 'A decide után nem -ing alak áll.', 2: 'Hiányzik a „to”.', 3: 'Hibás szerkezet.' }, pts: 2 },
    { id: 'ang-vf-03', st: 'look forward to', d: 2, tags: NYH, type: 'cloze', q: 'Írd be az igét a megfelelő alakban! (Levél zárómondata)', text: "I'm looking forward to {{1}} (hear) from you.", a: [['hearing']],
      h: ['A „to” itt elöljárószó, nem az igenév része.', 'Elöljárószó után: -ing.'],
      steps: ['look forward **to** – a *to* elöljárószó.', 'Elöljárószó után -ing: *hearing*.'],
      exp: 'A *look forward to* után -ing alak áll, mert a *to* itt elöljárószó.', simple: 'Várom, hogy halljak felőled → to hearing.', mis: 'A leggyakoribb hiba: „looking forward to hear”.', pts: 2 },
  ],
});

T.push({
  id: 'prepositions', title: 'Elöljárószók és vonzatos igék', group: 'Nyelvtan', prio: 2, w: 1, est: 30, prereq: [],
  need: 'Idő- és helyhatározói elöljárószók (in/on/at), gyakori melléknév + elöljárószó kapcsolatok, phrasal verbs.',
  sum: '- **at** + pontos idő (at 7 o\'clock), **on** + nap/dátum (on Monday, on 12 May), **in** + hónap/év/évszak (in May, in 2027).\n- Hely: at home, at school, in the kitchen, on the table, on the bus.\n- good **at**, interested **in**, afraid **of**, proud **of**.\n- Phrasal verbs: look after (vigyáz), look for (keres), give up (felad), find out (kiderít).',
  lesson: `## Idő: in / on / at
| at | on | in |
|---|---|---|
| pontos időpont: **at** 7 o'clock, **at** noon, **at** the weekend (brit) | nap, dátum: **on** Monday, **on** 12 May, **on** my birthday | hónap, év, évszak, napszak: **in** May, **in** 2027, **in** summer, **in** the morning |

## Hely
- **at**: pont, intézmény – *at home, at school, at the bus stop*
- **in**: valamin belül – *in the kitchen, in Budapest, in the car*
- **on**: felületen; tömegközlekedés – *on the table, on the wall, on the bus/train*

## Melléknév + elöljárószó
*good **at**, interested **in**, afraid **of**, proud **of**, famous **for**, different **from**, keen **on**.*

## Gyakori vonzatos igék (phrasal verbs)
| angol | magyar |
|---|---|
| look after | vigyáz valakire |
| look for | keres |
| give up | abbahagy, felad |
| find out | kiderít |
| get on (with) | kijön valakivel |
| take after | hasonlít (rokonra) |
| put off | elhalaszt |`,
  examples: [`**Feladat:** *My birthday is ___ May, ___ the 12th. The party starts ___ 7 o'clock.*

**Megoldás:** *in* (hónap) · *on* (dátum) · *at* (pontos idő).`],
  mistakes: '- ~~in Monday~~ → *on Monday*.\n- ~~good in maths~~ → *good at maths*.',
  tip: 'Tölcsér: IN (nagy: év, hónap) → ON (nap) → AT (pont).',
  exam: 'A nyelvhelyességi feladatokban sok elöljárószót kell beírni.',
  flash: [['at 7 o\'clock', '7 órakor'], ['on Monday', 'hétfőn'], ['in May', 'májusban'], ['look after', 'vigyáz valakire'], ['give up', 'abbahagy, felad'], ['good at', 'jó valamiben']],
  q: [
    { id: 'ang-prep-01', st: 'in/on/at', d: 1, tags: NYH, type: 'cloze', q: 'Írd be: in, on vagy at?', text: "My birthday is {{1}} May, {{2}} the 12th. The party starts {{3}} 7 o'clock.", a: [['in'], ['on'], ['at']],
      h: ['Hónap → in; dátum → on; pontos idő → at.', 'A tölcsér: nagy → kicsi.'],
      steps: ['May (hónap) → *in*.', 'the 12th (dátum) → *on*.', '7 o\'clock (pontos idő) → *at*.'],
      exp: 'Hónap előtt *in*, nap/dátum előtt *on*, pontos időpont előtt *at* áll.', simple: 'in May – on the 12th – at 7.', pts: 2 },
    { id: 'ang-prep-02', st: 'phrasal verbs', d: 2, tags: NYH, type: 'mc', q: 'Could you ___ my cat while I\u2019m on holiday?', opts: ['look after', 'look for', 'look up', 'look into'], a: 0,
      h: ['Jelentés: vigyázni rá, amíg nem vagyok otthon.', 'look + …'],
      steps: ['„vigyáz valamire/valakire” = **look after**.'],
      exp: 'A *look after* jelentése: vigyáz, gondoskodik valakiről.', simple: 'Vigyáznál a macskámra? → look after.',
      why: { 1: 'look for = keres.', 2: 'look up = kikeres (pl. szótárban).', 3: 'look into = kivizsgál.' }, pts: 2 },
    { id: 'ang-prep-03', st: 'melléknév + elöljárószó', d: 2, tags: NYH, type: 'mc', q: 'She is very good ___ maths.', opts: ['at', 'in', 'on', 'for'], a: 0,
      h: ['Állandó kapcsolat: good + …', 'Magyarul „-ban, -ben”, de angolul nem in!'],
      steps: ['good **at** something = jó valamiben.'],
      exp: 'A *good* melléknév vonzata: *at*.', simple: 'good at = jó valamiben.',
      why: { 1: 'Magyaros tükörfordítás („-ban”).', 2: 'Nem ez a vonzata.', 3: 'A „good for” = jót tesz valakinek/valaminek (más jelentés).' }, pts: 2 },
  ],
});

T.push({
  id: 'wordform', title: 'Szóképzés (word formation)', group: 'Nyelvtan', prio: 2, w: 1, est: 25, prereq: [],
  need: 'Gyakori képzők és előképzők: főnév, melléknév, határozószó képzése; ellentétes jelentés.',
  sum: '- Főnév: -tion (decide → decision), -ment (develop → development), -ness (happy → happiness), -er/-or/-ist (teach → teacher, science → scientist).\n- Melléknév: -ful, -less, -ous, -al, -able, -ing/-ed.\n- Határozószó: -ly (quick → quickly).\n- Ellentét: un-, in-/im-, dis- (unhappy, impossible, dislike).',
  lesson: `## Miért fontos?
A nyelvhelyességi feladatokban gyakori, hogy egy szót **más szófajúvá** kell alakítani, hogy beleillő legyen a mondatba.

## Főnévképzők
| Képző | Példa |
|---|---|
| -tion / -sion | inform → informa**tion**, decide → deci**sion** |
| -ment | develop → develop**ment** |
| -ness | happy → happi**ness**, kind → kind**ness** |
| -er / -or / -ist | teach → teach**er**, act → act**or**, science → scient**ist** |

## Melléknévképzők
| Képző | Példa |
|---|---|
| -ful / -less | help → help**ful** / help**less** |
| -ous | danger → danger**ous** |
| -al | nature → natur**al** |
| -able | comfort → comfort**able** |
| -ing / -ed | bore → bor**ing** (unalmas) / bor**ed** (unatkozó) |

:::tip -ing vagy -ed?
*The film was **boring**.* (a film unalmas) · *I was **bored**.* (én unatkoztam)
:::

## Ellentétes jelentés
**un**happy, **im**possible, **in**correct, **dis**like, **ir**regular, **il**legal.`,
  examples: [`**Feladat:** *It was a very ___ (interest) lecture.*

**Megoldás:** *interesting* – melléknév kell a főnév elé; a lecture érdekes (nem „érdeklődő”) → -ing.`],
  mistakes: '- -ing és -ed összekeverése (I am boring ≠ I am bored!).\n- Rossz előképző: ~~unpossible~~ → *impossible*.',
  tip: 'Nézd meg, mi áll a hiány előtt és után: névelő után főnév, főnév előtt melléknév, ige mellett határozószó.',
  exam: 'A nyelvhelyességi rész egyik tipikus feladattípusa.',
  flash: [['decide → decision', 'dönt → döntés'], ['science → scientist', 'tudomány → tudós'], ['boring / bored', 'unalmas / unatkozó'], ['possible → impossible', 'lehetséges → lehetetlen'], ['health → healthy → unhealthy', 'egészség → egészséges → egészségtelen']],
  q: [
    { id: 'ang-wf-01', st: '-ing/-ed, un-', d: 2, tags: NYH, type: 'cloze', q: 'Képezd a zárójelben lévő szóból a mondatba illő alakot!', text: 'The film was so {{1}} (bore) that I fell asleep. Eating too much sugar is {{2}} (health).', a: [['boring'], ['unhealthy']],
      h: ['1: a film milyen volt? (nem az érzés, hanem a tulajdonság)', '2: ellentétes jelentésű melléknév kell: un-…-y'],
      steps: ['1. A film tulajdonsága → *boring* (-ing).', '2. health → healthy (melléknév) → ellentét: *unhealthy*.'],
      exp: 'A dolog tulajdonságát -ing végű melléknév fejezi ki; a „nem egészséges” jelentéshez un- előképző kell.', simple: 'unalmas film; az túl sok cukor egészségtelen.', pts: 2 },
    { id: 'ang-wf-02', st: 'személynév képzése', d: 1, tags: NYH, type: 'mc', q: 'Marie Curie was a famous ___. (science)', opts: ['scientist', 'sciencer', 'scientific', 'sciencist'], a: 0,
      h: ['Személyt jelentő főnév kell (a famous … ).', 'science → scient + -ist'],
      steps: ['Az „a famous” után főnév kell, ami személyt jelöl.', 'science → **scientist**.'],
      exp: 'A *science* (tudomány) szóból a személyt jelentő főnév: *scientist* (tudós).', simple: 'tudomány → tudós = science → scientist.',
      why: { 1: 'Nincs ilyen szó.', 2: 'Ez melléknév (tudományos).', 3: 'Nincs ilyen szó.' }, pts: 2 },
    { id: 'ang-wf-03', st: 'főnévképzés', d: 2, tags: NYH, type: 'text', q: 'Írd le a **decide** ige főnévi alakját! (Pl.: *It was a difficult ___.*)', a: ['decision', 'a decision'],
      h: ['A főnév -sion végződésű.', 'deci… + sion'],
      steps: ['decide → **decision** (-de → -sion).'],
      exp: 'A *decide* főnévi alakja *decision* (döntés).', simple: 'dönt → döntés = decide → decision.', pts: 2 },
    { id: 'ang-wf-04', st: 'előképző', d: 1, tags: NYH, type: 'mc', q: 'Mi a „possible” ellentéte?', opts: ['impossible', 'unpossible', 'inpossible', 'dispossible'], a: 0,
      h: ['p betű előtt melyik előképző áll?', 'im- (p, b, m előtt)'],
      steps: ['p előtt az in- előképzőből **im-** lesz: *impossible*.'],
      exp: 'A p, b, m kezdetű szavak előtt az in- tagadó előképző im- alakot vesz fel: *impossible*.', simple: 'lehetetlen = impossible.',
      why: { 1: 'Nincs ilyen szó.', 2: 'p előtt im- áll, nem in-.', 3: 'Nincs ilyen szó.' }, pts: 2 },
  ],
});

// ================= SZÓKINCS =================
T.push({
  id: 'voc-people', title: 'Szókincs: én, a családom, emberi kapcsolatok', group: 'Szókincs és témakörök', prio: 2, w: 1, est: 30, prereq: [],
  need: 'Család, külső és belső tulajdonságok, emberi kapcsolatok, ünnepek – a szóbeli „Személyes vonatkozások, család” és „Ember és társadalom” témaköreihez.',
  sum: '- Család: parents, siblings, aunt, uncle, cousin, nephew, niece, grandparents, in-laws.\n- Jellem: generous, reliable, shy, outgoing, lazy, hard-working, honest, patient.\n- Kapcsolatok: get on well with, take after, fall out with, make friends.',
  lesson: `## Család
| angol | magyar |
|---|---|
| parents / siblings | szülők / testvérek |
| aunt / uncle | nagynéni / nagybácsi |
| cousin | unokatestvér |
| nephew / niece | unokaöcs / unokahúg |
| grandparents / grandchildren | nagyszülők / unokák |
| stepmother, half-brother | mostohaanya, féltestvér |

## Külső és belső tulajdonságok
- Külső: [[en:She has got long, curly hair and blue eyes.]] · tall, short, slim, well-built, in his twenties.
- Belső: **generous** (nagylelkű), **reliable** (megbízható), **outgoing** (társaságkedvelő), **shy** (félénk), **hard-working** (szorgalmas), **lazy** (lusta), **honest** (őszinte), **patient** (türelmes).

## Kapcsolatok
- *get on well with* – jól kijön valakivel · *take after* – hasonlít (rokonra) · *fall out with* – összevész · *make friends* – barátkozik

:::exam Így jöhet elő
Szóbeli beszélgetésben: [[en:Tell me about your family.]] Válaszolj teljes mondatokban, és mondj egy-két részletet is (kivel jössz ki a legjobban, és miért)!
:::`,
  examples: [`**Minta:** *I've got one younger sister. We get on quite well, although she sometimes borrows my clothes without asking. I take after my dad – we are both calm and patient.*`],
  mistakes: '- ~~My sister has 15 years~~ → *My sister is 15 (years old)*.\n- relative ≠ rokonszenves (relative = rokon).',
  tip: 'Minden melléknévhez tanulj meg egy saját példamondatot magadról vagy a családodról!',
  exam: 'A szóbeli első része (beszélgetés) gyakran a családról, barátokról szól.',
  flash: [['cousin', 'unokatestvér'], ['nephew / niece', 'unokaöcs / unokahúg'], ['generous', 'nagylelkű'], ['reliable', 'megbízható'], ['outgoing', 'társaságkedvelő'], ['get on well with', 'jól kijön valakivel'], ['take after', 'hasonlít (rokonra)']],
  q: [
    { id: 'ang-voc1-01', st: 'család', d: 1, type: 'mc', q: 'My mother\u2019s brother is my ___.', opts: ['uncle', 'cousin', 'nephew', 'grandfather'], a: 0,
      h: ['Anyukám testvére → nagybácsi.', 'nagybácsi = …'],
      steps: ['Anyukám fiútestvére = a nagybátyám = **uncle**.'],
      exp: 'A szülő fiútestvére: *uncle* (nagybácsi).', simple: 'Anya öccse/bátyja = uncle.',
      why: { 1: 'cousin = unokatestvér (a nagybácsi gyereke).', 2: 'nephew = unokaöcs (a testvérem fia).', 3: 'grandfather = nagyapa.' }, pts: 2 },
    { id: 'ang-voc1-02', st: 'jellem', d: 1, type: 'match', q: 'Párosítsd a mellékneveket a jelentésükkel!', pairs: [['generous', 'nagylelkű'], ['reliable', 'megbízható'], ['shy', 'félénk'], ['lazy', 'lusta']],
      h: ['A „generous” rokon a magyar „generózus” szóval.', 'rely on = számít valakire → reliable.'],
      steps: ['generous – nagylelkű', 'reliable – megbízható', 'shy – félénk', 'lazy – lusta'],
      exp: 'Ezek a leggyakoribb jellemleíró melléknevek – a szóbelin és a levélírásnál is jól jönnek.', simple: 'Tanuld meg párban: generous ↔ mean, hard-working ↔ lazy, shy ↔ outgoing.', pts: 2 },
    { id: 'ang-voc1-03', st: 'phrasal verbs', d: 2, tags: NYH, type: 'mc', q: 'She really ___ her grandmother – they have the same eyes and smile.', opts: ['takes after', 'takes off', 'looks after', 'gets on'], a: 0,
      h: ['Hasonlít valakire a családban.', 'take + …'],
      steps: ['„hasonlít (rokonra)” = **take after**.'],
      exp: 'A *take after somebody* jelentése: hasonlít valakire (főleg családtagra).', simple: 'Hasonlít a nagymamájára → takes after.',
      why: { 1: 'take off = levesz (ruhát) / felszáll (repülő).', 2: 'look after = vigyáz valakire.', 3: 'get on (with) = kijön valakivel.' }, pts: 2 },
  ],
});

T.push({
  id: 'voc-life', title: 'Szókincs: otthon, iskola, munka, egészség', group: 'Szókincs és témakörök', prio: 2, w: 1, est: 30, prereq: [],
  need: 'Lakás, iskola, foglalkozások, munkavállalás, egészséges életmód, betegségek – a „Környezetünk”, „Az iskola”, „A munka világa” és „Életmód” témakörökhöz.',
  sum: '- Iskola: subject (tantárgy), timetable, take/pass/fail an exam, school-leaving exam.\n- Munka: job, apply for a job, salary, part-time, CV, interview.\n- Egészség: I\'ve got a headache / a sore throat / a temperature; see a doctor; healthy lifestyle.',
  lesson: `## Iskola
| angol | magyar |
|---|---|
| subject | tantárgy |
| timetable | órarend |
| take an exam / pass / fail | vizsgázik / átmegy / megbukik |
| school-leaving exam | érettségi |
| break | szünet (két óra között) |
| mark / grade | jegy |

:::warn Hamis barátok
*gymnasium* = tornaterem (nem gimnázium – az *grammar school / secondary school*) · *academic* ≠ akadémikus pályán dolgozó · *actual* = tényleges (nem aktuális!) · *eventually* = végül (nem esetleg!)
:::

## Munka
*apply for a job* (megpályáz egy állást), *CV* (önéletrajz), *job interview* (állásinterjú), *salary* (fizetés), *part-time / full-time* (részmunkaidős / teljes munkaidős), *colleague* (kolléga).

## Egészség
- [[en:I've got a headache and a sore throat.]] – Fáj a fejem és a torkom.
- *have a temperature* – lázas · *catch a cold* – megfázik · *take medicine* – gyógyszert szed
- Életmód: *do exercise, eat a balanced diet, get enough sleep, avoid stress*.`,
  examples: [`**Minta (szóbeli):** *I think a healthy lifestyle is mostly about balance. I try to do some sport three times a week and I avoid fast food, but I don't always get enough sleep before exams.*`],
  mistakes: '- ~~I have pain in my throat~~ → *I\'ve got a sore throat*.\n- ~~make an exam~~ → *take an exam*.',
  tip: 'Tanulj „kész mondatokat” (chunks): *I\'ve got a sore throat*, *apply for a job* – így gyorsabban tudsz beszélni.',
  exam: 'A szóbeli szituációs feladatokban gyakori: orvosnál, állásinterjún, iskolai helyzetekben.',
  flash: [['subject', 'tantárgy'], ['take an exam', 'vizsgázik'], ['school-leaving exam', 'érettségi'], ['apply for a job', 'megpályáz egy állást'], ['salary', 'fizetés'], ['sore throat', 'torokfájás'], ['eventually', 'végül (hamis barát!)'], ['actual', 'tényleges, valódi (hamis barát!)']],
  q: [
    { id: 'ang-voc2-01', st: 'egészség', d: 2, type: 'mc', q: 'I\u2019ve got a ___ throat and a high temperature, so I can\u2019t go to school today.', opts: ['sore', 'pain', 'hurt', 'ache'], a: 0,
      h: ['Állandó kifejezés: … throat.', 'torokfájás = …'],
      steps: ['A torokfájás angolul: *a sore throat*.'],
      exp: 'A *sore throat* állandó kifejezés (torokfájás).', simple: 'Fáj a torkom → I’ve got a sore throat.',
      why: { 1: 'A „pain” főnév; nem áll így a throat előtt.', 2: 'A „hurt” ige (fáj, megsért).', 3: 'Az „-ache” összetételekben él: headache, toothache – de torokra nem használjuk.' }, pts: 2 },
    { id: 'ang-voc2-02', st: 'foglalkozások', d: 1, type: 'match', q: 'Párosítsd a foglalkozásokat!', pairs: [['plumber', 'vízvezeték-szerelő'], ['nurse', 'ápoló'], ['lawyer', 'jogász, ügyvéd'], ['accountant', 'könyvelő']],
      h: ['law = jog → lawyer.', 'account = számla → accountant.'],
      steps: ['plumber – vízvezeték-szerelő', 'nurse – ápoló', 'lawyer – jogász', 'accountant – könyvelő'],
      exp: 'Ezek a foglalkozásnevek gyakran előkerülnek „A munka világa” témakörben.', simple: 'Képzeld el mindegyiket munka közben!', pts: 2 },
    { id: 'ang-voc2-03', st: 'hamis barátok', d: 1, type: 'mc', q: 'Melyik angol szó jelenti azt, hogy „tantárgy”?', opts: ['subject', 'object', 'theme', 'matter'], a: 0,
      h: ['Iskolai szókincs.', 'Maths and History are school …'],
      steps: ['tantárgy = **subject** (school subject).'],
      exp: 'A *subject* jelentése: tantárgy (és alany, téma is).', simple: 'Kedvenc tantárgyam: My favourite subject is…',
      why: { 1: 'object = tárgy, cél.', 2: 'theme = téma (pl. egy műé).', 3: 'matter = ügy, anyag.' }, pts: 2 },
  ],
});

T.push({
  id: 'voc-world', title: 'Szókincs: szabadidő, utazás, technika, környezet', group: 'Szókincs és témakörök', prio: 2, w: 1, est: 30, prereq: [],
  need: 'Szabadidős tevékenységek, utazás és szállás, tudomány és technika, környezetvédelem, vásárlás – a „Szabadidő”, „Utazás, turizmus”, „Tudomány és technika” és „Gazdaság” témakörökhöz.',
  sum: '- Utazás: book a room, check in, reception, single/return ticket, platform, delay.\n- Technika: download, charger, password, screen, app, social media.\n- Környezet: reduce, reuse, recycle, pollution, climate change, carbon footprint.',
  lesson: `## Utazás
| angol | magyar |
|---|---|
| book a room | szobát foglal |
| check in / check out | bejelentkezik / kijelentkezik (szállodában) |
| reception | recepció |
| single / return ticket | egy útra szóló / retúrjegy |
| platform | vágány, peron |
| delay | késés |
| luggage | csomag (megszámlálhatatlan!) |

## Technika
*download* (letölt), *upload* (feltölt), *charger* (töltő), *password* (jelszó), *screen* (képernyő), *app* (alkalmazás), *social media* (közösségi média).

## Környezetvédelem
*pollution* (szennyezés), *climate change* (éghajlatváltozás), *recycle* (újrahasznosít), *reduce* (csökkent), *waste* (hulladék, pazarol), *carbon footprint* (szénlábnyom), *public transport* (tömegközlekedés).

:::tip Szóbeli: vélemény kifejezése
[[en:In my opinion, public transport is the best way to protect the environment in cities.]] · *On the one hand… on the other hand…* · *I'm not sure, but I think…*
:::`,
  examples: [`**Minta:** *Last summer we travelled to Croatia by train. We booked a small apartment online, and the journey took about eight hours because of a delay.*`],
  mistakes: '- ~~luggages~~ → *luggage* (megszámlálhatatlan).\n- ~~travel~~ főnévként egy útra: inkább *trip* vagy *journey*.',
  tip: 'Csoportosíts: egy témakörhöz 15–20 szó + 3–4 kész mondat.',
  exam: 'Az utazás és a környezetvédelem a szóbeli képes témakifejtés gyakori témái.',
  flash: [['book a room', 'szobát foglal'], ['return ticket', 'retúrjegy'], ['delay', 'késés'], ['luggage', 'csomag (megszámlálhatatlan)'], ['recycle', 'újrahasznosít'], ['pollution', 'szennyezés'], ['charger', 'töltő'], ['password', 'jelszó']],
  q: [
    { id: 'ang-voc3-01', st: 'utazás', d: 1, type: 'mc', q: 'When we arrived at the hotel, we went to the ___ to get our keys.', opts: ['reception', 'check-out', 'luggage', 'receipt'], a: 0,
      h: ['Hol kapod meg a szállodában a kulcsot?', 'recepció = …'],
      steps: ['A szálloda bejáratánál a **reception**-nél (recepció) kapjuk meg a kulcsot.'],
      exp: 'A *reception* a szálloda recepciója.', simple: 'Recepció = reception.',
      why: { 1: 'check-out = kijelentkezés (távozáskor).', 2: 'luggage = csomag.', 3: 'receipt = nyugta, blokk.' }, pts: 2 },
    { id: 'ang-voc3-02', st: 'környezet', d: 2, type: 'mc', q: 'Many people try to ___ their carbon footprint by cycling instead of driving.', opts: ['reduce', 'raise', 'grow', 'increase'], a: 0,
      h: ['A biciklizés csökkenti vagy növeli a szénlábnyomot?', 'csökkent = …'],
      steps: ['A biciklizés **csökkenti** a szénlábnyomot → *reduce*.'],
      exp: 'A *reduce* jelentése: csökkent. A biciklizés kevesebb kibocsátással jár, mint az autózás.', simple: 'Kerékpárral kevesebb a szennyezés → csökkentik (reduce).',
      why: { 1: 'raise = emel, növel.', 2: 'grow = nő, termeszt.', 3: 'increase = növel – épp az ellenkezője.' }, pts: 2 },
    { id: 'ang-voc3-03', st: 'technika', d: 1, type: 'match', q: 'Párosítsd a szavakat!', pairs: [['download', 'letölt'], ['charger', 'töltő'], ['password', 'jelszó'], ['screen', 'képernyő']],
      h: ['down = le, load = tölt.', 'pass + word = jelszó.'],
      steps: ['download – letölt', 'charger – töltő', 'password – jelszó', 'screen – képernyő'],
      exp: 'Technikai alapszókincs – a mindennapi életben és a szóbelin is hasznos.', simple: 'Mindegyiket használod naponta!', pts: 2 },
  ],
});

// ================= KÉSZSÉGEK =================
const READ1 = `### The Library of Things

When Emma Clarke moved to a new neighbourhood in Bristol, she noticed something strange. Almost every family in her street owned a drill, but most of them used it for only a few minutes a year. "It seemed like such a waste of money and space," she says.

In 2019 Emma and two friends opened a "Library of Things" in an empty shop. It works like a normal library, but instead of books, people can borrow useful objects: tools, camping equipment, sewing machines, even a projector for film nights. Members pay a small fee – usually between one and five pounds – for each item they borrow.

At first, only a few people came. "We were worried that the project would fail," Emma admits. But after a local newspaper wrote about them, the number of members grew quickly. Today the library has over 600 items and more than 1,500 members.

The library is run mainly by volunteers. Some of them repair broken items, while others teach workshops, for example on how to fix a bicycle. "People don't just borrow things here," Emma explains. "They meet their neighbours and learn new skills."

Emma believes that projects like hers can help the environment, because fewer things need to be produced. Her advice to anyone who wants to start a similar project is simple: "Start small, and ask your community what they really need."`;

const READ2 = `### Why teenagers need more sleep

Scientists agree that teenagers need between eight and ten hours of sleep a night. However, research shows that most of them get much less, especially on school days.

One reason is biological. During puberty, the body starts to produce the sleep hormone melatonin later in the evening than in childhood. This means that many teenagers simply do not feel tired until around eleven o'clock at night – but they still have to get up early for school.

Technology makes the problem worse. The blue light from phone and laptop screens tells the brain that it is still daytime, so it becomes even harder to fall asleep. Messages and notifications can also wake young people up during the night.

The effects of too little sleep are serious. Tired students find it more difficult to concentrate and remember information, and they are more likely to feel stressed or irritable. Some studies have also found a link between lack of sleep and unhealthy eating.

What can be done? Experts suggest keeping phones out of the bedroom and going to bed at the same time every day, even at weekends. In some countries, schools have even started lessons later in the morning. One school in the United States that tried this reported that students were late less often and their marks improved.`;

const READ3 = `### Volunteering in the mountains – a blog post by Lukas

Last summer, instead of going on a normal holiday, I spent three weeks as a volunteer in a national park in Scotland. A friend of mine had done the same programme the year before, and she told me it was the best experience of her life – so I decided to try it.

There were twelve volunteers in our group, from seven different countries. We lived together in a small wooden house without Wi-Fi, which was strange for the first few days. But soon we started to play cards and talk in the evenings instead of looking at our phones.

Our main job was to repair the footpaths that walkers use. It was hard physical work: we carried stones, dug ditches and planted trees, often in the rain. On my second day I was so exhausted that I wanted to go home. Luckily, our group leader, Fiona, was very encouraging, and after a week I got used to the work.

The best part was the nature. We saw deer almost every day, and once even a golden eagle. I also improved my English a lot, because it was the only language that everyone in the group spoke.

Would I do it again? Definitely. Next year I'm planning to volunteer in a different country – maybe Norway.`;

const examTasks = [
  { id: 'ang-read-1', type: 'task', tid: 'reading', d: 2, src: 'own', q: 'Read the article and answer the questions. *(Olvasd el a cikket, és válaszolj a kérdésekre!)*\n\n' + READ1,
    exp: 'A szövegértésnél a válasz mindig a szövegben van – keresd meg a kulcsszót, majd olvasd el figyelmesen a környező mondatokat. Vigyázz a csapdákra: a szöveg más szavakkal (szinonimákkal) mondja ugyanazt, mint a kérdés!',
    parts: [
      { q: 'What gave Emma the idea for the project?', type: 'mc', opts: ['Her neighbours owned tools they hardly used.', 'She needed a drill but could not afford one.', 'A local newspaper asked her to start it.', 'Her old library closed down.'], a: 0, pts: 2, exp: '1. bekezdés: „Almost every family… owned a drill, but most of them used it for only a few minutes a year.”' },
      { q: 'True or False? Members can borrow items for free.', type: 'mc', opts: ['True', 'False'], a: 1, pts: 2, exp: '2. bekezdés: „Members pay a small fee – usually between one and five pounds” → nem ingyenes, tehát **False**.' },
      { q: 'What helped the library become popular? (max. 4 words)', type: 'text', a: ['a newspaper article', 'a local newspaper', 'a newspaper', 'newspaper article', 'an article in a local newspaper', 'local newspaper', 'the local newspaper', 'a newspaper wrote about them', 'newspaper'], pts: 2, ans: 'a local newspaper (article)', exp: '3. bekezdés: „after a local newspaper wrote about them, the number of members grew quickly.”' },
      { q: 'How many members does the library have today?', type: 'mc', opts: ['more than 1,500', 'about 600', 'exactly 1,000', 'fewer than 100'], a: 0, pts: 2, exp: '3. bekezdés: „over 600 items and more than 1,500 members” – a 600 a tárgyak száma (csapda!).' },
      { q: 'According to Emma, what else do people get from the library besides objects?', type: 'mc', opts: ['They meet neighbours and learn new skills.', 'They get paid for volunteering.', 'They receive free books.', 'They can sell their old things.'], a: 0, pts: 2, exp: '4. bekezdés: „They meet their neighbours and learn new skills.”' },
      { q: 'What is Emma\u2019s advice? Complete: "Start ___."', type: 'text', a: ['small', 'start small'], pts: 1, ans: 'small', exp: 'Utolsó bekezdés: „Start small, and ask your community what they really need.”' },
    ] },
  { id: 'ang-read-2', type: 'task', tid: 'reading', d: 2, src: 'own', q: 'Read the article and answer the questions. *(Olvasd el a cikket, és válaszolj a kérdésekre!)*\n\n' + READ2,
    exp: 'Figyeld meg a szöveg felépítését: probléma (1.) → okok (2–3.) → következmények (4.) → megoldások (5.). Ha tudod, melyik bekezdés miről szól, gyorsabban megtalálod a válaszokat.',
    parts: [
      { q: 'How many hours of sleep do teenagers need according to scientists?', type: 'mc', opts: ['between eight and ten', 'about six', 'more than ten', 'exactly seven'], a: 0, pts: 2, exp: '1. bekezdés: „between eight and ten hours of sleep a night”.' },
      { q: 'What is the biological reason mentioned in paragraph 2?', type: 'mc', opts: ['The body produces melatonin later in the evening.', 'Teenagers eat too much in the evening.', 'Schools start too late.', 'Teenagers do not do enough sport.'], a: 0, pts: 2, exp: '2. bekezdés: „the body starts to produce the sleep hormone melatonin later in the evening”.' },
      { q: 'Why does blue light make it harder to fall asleep? It tells the brain that it is still ___. (one word)', type: 'text', a: ['daytime', 'day'], pts: 2, ans: 'daytime', exp: '3. bekezdés: „tells the brain that it is still daytime”.' },
      { q: 'Which effect of too little sleep is NOT mentioned in the text?', type: 'mc', opts: ['getting lower grades in PE', 'difficulty concentrating', 'feeling stressed', 'unhealthy eating'], a: 0, pts: 2, exp: 'A 4. bekezdés a koncentrációt, a stresszt, az ingerlékenységet és az egészségtelen étkezést említi – a testnevelésjegyet nem.' },
      { q: 'True or False? Experts suggest going to bed later at weekends.', type: 'mc', opts: ['True', 'False'], a: 1, pts: 2, exp: '5. bekezdés: „going to bed at the same time every day, even at weekends” → **False**.' },
      { q: 'What happened at the school in the United States that started lessons later?', type: 'mc', opts: ['Students were late less often.', 'Students slept less.', 'The school closed.', 'Teachers complained.'], a: 0, pts: 1, exp: 'Utolsó mondat: „students were late less often and their marks improved”.' },
    ] },
  { id: 'ang-read-3', type: 'task', tid: 'reading', d: 2, src: 'own', q: 'Read the blog post and answer the questions. *(Olvasd el a blogbejegyzést, és válaszolj a kérdésekre!)*\n\n' + READ3,
    exp: 'Blogbejegyzésnél figyelj a szerző érzéseire és véleményére is – ezekre is szoktak kérdezni.',
    parts: [
      { q: 'Why did Lukas decide to volunteer?', type: 'mc', opts: ['A friend recommended the programme.', 'His school made it compulsory.', 'He wanted to earn money.', 'He had lived in Scotland before.'], a: 0, pts: 2, exp: '1. bekezdés: a barátja előző évben részt vett, és azt mondta, ez volt élete legjobb élménye.' },
      { q: 'How many countries did the volunteers come from?', type: 'num', a: 7, tol: 0, pts: 2, ans: '7 (seven)', exp: '2. bekezdés: „twelve volunteers in our group, from seven different countries” – a 12 a csoport létszáma (csapda!).' },
      { q: 'What did the volunteers do in the evenings after the first few days?', type: 'mc', opts: ['They played cards and talked.', 'They watched films online.', 'They went to the nearest town.', 'They phoned their families.'], a: 0, pts: 2, exp: '2. bekezdés: „we started to play cards and talk in the evenings instead of looking at our phones” (nem volt Wi-Fi).' },
      { q: 'How did Lukas feel on his second day?', type: 'mc', opts: ['very tired and wanted to go home', 'excited and happy', 'bored', 'angry with Fiona'], a: 0, pts: 2, exp: '3. bekezdés: „I was so exhausted that I wanted to go home”. Exhausted = nagyon fáradt.' },
      { q: 'Why did Lukas\u2019s English improve?', type: 'mc', opts: ['It was the only common language in the group.', 'He took English lessons in the evenings.', 'Fiona was an English teacher.', 'He read English books.'], a: 0, pts: 2, exp: '4. bekezdés: „it was the only language that everyone in the group spoke”.' },
      { q: 'Which country is Lukas thinking of volunteering in next year? (one word)', type: 'text', a: ['Norway'], pts: 1, ans: 'Norway', exp: 'Utolsó bekezdés: „maybe Norway”.' },
    ] },
  { id: 'ang-listen-1', type: 'task', tid: 'listening', d: 2, src: 'own',
    listen: 'Good morning, ladies and gentlemen. This is an announcement for passengers travelling to Oxford. The ten fifteen train to Oxford will depart from platform four, not platform two as shown on the timetable. The train is running approximately twenty minutes late because of a technical problem. We apologise for any inconvenience. Passengers who need help with heavy luggage should go to the information desk next to the main entrance. Please remember that bicycles are not allowed on this train during the morning rush hour. Thank you.',
    q: 'Listen to the announcement at a railway station and answer the questions. *(Hallgasd meg a pályaudvari bemondást, és válaszolj!)* A vizsgán a szöveget kétszer hallod – itt is hallgasd meg kétszer, mielőtt az átiratot megnéznéd!',
    exp: 'Bemondásoknál a számokra (idő, vágány, perc) és a változásokra figyelj – a csapda gyakran az, hogy két számot is hallasz (pl. a régi és az új vágányt).',
    parts: [
      { q: 'Where is the train going?', type: 'text', a: ['Oxford', 'to Oxford'], pts: 2, ans: 'Oxford' },
      { q: 'Which platform will the train leave from?', type: 'num', a: 4, tol: 0, pts: 2, ans: '4 (platform four)', exp: '„from platform four, not platform two” – a kettes a régi, téves vágány.' },
      { q: 'How many minutes late is the train?', type: 'num', a: 20, tol: 0, pts: 2, ans: '20 minutes' },
      { q: 'Why is the train late?', type: 'mc', opts: ['because of a technical problem', 'because of bad weather', 'because of an accident', 'because of a strike'], a: 0, pts: 2, exp: '„running approximately twenty minutes late **because of a technical problem**” – az időjárásról, balesetről, sztrájkról nem esik szó.' },
      { q: 'Where can passengers get help with heavy luggage?', type: 'mc', opts: ['at the information desk', 'on platform two', 'from the driver', 'at the ticket machine'], a: 0, pts: 2, exp: '„Passengers who need help with heavy luggage should go to **the information desk** next to the main entrance.” A „platform two” csak a téves vágány volt.' },
      { q: 'True or False? Bicycles are allowed on this train in the morning rush hour.', type: 'mc', opts: ['True', 'False'], a: 1, pts: 1, exp: '„bicycles are not allowed on this train during the morning rush hour” → **False**.' },
    ] },
  { id: 'ang-listen-2', type: 'task', tid: 'listening', d: 2, src: 'own',
    listen: "Hi Anna, it's Kate. I'm calling about our project presentation. Unfortunately, we can't meet on Thursday because I have a dentist's appointment. Could we meet on Friday afternoon instead, at half past three? Let's meet at the café opposite the school, not in the library, because the library closes early on Fridays. Please bring your laptop, because mine isn't working at the moment. I'll bring the photos we printed last week. Oh, and don't forget, the presentation has to be no longer than ten minutes. Call me back if Friday is not OK for you. Bye!",
    q: 'Listen to the voicemail message and answer the questions. *(Hallgasd meg a hangüzenetet, és válaszolj!)*',
    exp: 'Hangüzeneteknél jegyzetelj: KI, MIKOR, HOL, MIT kell vinni / tenni. A „not… but…”, „instead” szavak változást jeleznek!',
    parts: [
      { q: 'Why can\u2019t Kate meet on Thursday?', type: 'mc', opts: ['She has a dentist\u2019s appointment.', 'She is ill.', 'She has to work.', 'The library is closed.'], a: 0, pts: 2, exp: '„we can\'t meet on Thursday **because I have a dentist\'s appointment**” – a könyvtár a pénteki zárás miatt kerül elő, nem a csütörtök miatt.' },
      { q: 'On which day does Kate suggest meeting?', type: 'text', a: ['Friday', 'on Friday', 'Friday afternoon'], pts: 2, ans: 'Friday' },
      { q: 'At what time? (e.g. 3.30)', type: 'text', a: ['3.30', '3:30', '15.30', '15:30', 'half past three', 'half three', '3.30 pm', '3:30 pm'], pts: 2, ans: '3.30 (half past three)' },
      { q: 'Where will they meet?', type: 'mc', opts: ['at the café opposite the school', 'in the library', 'at Kate\u2019s house', 'at the school gate'], a: 0, pts: 2, exp: '„at the café opposite the school, not in the library” – a könyvtár pénteken korán zár.' },
      { q: 'What should Anna bring?', type: 'mc', opts: ['her laptop', 'the photos', 'a projector', 'her notes'], a: 0, pts: 2, exp: 'A fotókat Kate hozza; Annának a laptopját kell vinnie, mert Kate-é nem működik.' },
      { q: 'What is the maximum length of the presentation? (minutes)', type: 'num', a: 10, tol: 0, pts: 1, ans: '10 minutes' },
    ] },
  { id: 'ang-listen-3', type: 'task', tid: 'listening', d: 2, src: 'own',
    listen: "Hello, I'm Daniel, and I'm seventeen. For the last two years I've been volunteering at an animal shelter near my town every Saturday morning. I first went there with my school, as part of a community service project, but I enjoyed it so much that I decided to continue. At the shelter, I usually walk the dogs and clean their cages, which is not always pleasant, to be honest. The most difficult thing for me is when an animal is very old or ill and nobody wants to adopt it. But the best moment is when a family comes to take one of our dogs home. Last month a little dog called Biscuit, who had been with us for almost a year, finally found a new family. I nearly cried! Volunteering has taught me to be more patient and responsible. In the future, I'd like to study to become a vet.",
    q: 'Listen to Daniel talking about his volunteer work and answer the questions. *(Hallgasd meg Daniel beszámolóját, és válaszolj!)*',
    exp: 'Beszámolóknál gyakran kérdeznek érzésekre (best / most difficult) és tervekre (in the future). Figyelj a jelzőszavakra!',
    parts: [
      { q: 'How long has Daniel been volunteering?', type: 'mc', opts: ['for two years', 'for seventeen years', 'for one year', 'for two months'], a: 0, pts: 2, exp: '„For the last two years I\'ve been volunteering” – a 17 az életkora.' },
      { q: 'When does he go to the shelter?', type: 'mc', opts: ['every Saturday morning', 'every day after school', 'on Sunday afternoons', 'only in the summer'], a: 0, pts: 2, exp: '„volunteering at an animal shelter near my town **every Saturday morning**”.' },
      { q: 'How did he first get to the shelter?', type: 'mc', opts: ['with his school', 'with his parents', 'with a friend', 'he saw an advertisement'], a: 0, pts: 2, exp: '„I first went there **with my school**, as part of a community service project”.' },
      { q: 'What is the most difficult thing for him?', type: 'mc', opts: ['when nobody wants to adopt an old or ill animal', 'cleaning the cages', 'getting up early', 'walking big dogs'], a: 0, pts: 2, exp: 'A ketrectisztítás „nem mindig kellemes”, de a legnehezebb az, ha egy idős vagy beteg állatot senki nem fogad örökbe.' },
      { q: 'What was the name of the dog that found a new family last month?', type: 'text', a: ['Biscuit'], pts: 2, ans: 'Biscuit' },
      { q: 'What would Daniel like to become? (one word)', type: 'text', a: ['vet', 'a vet', 'veterinarian', 'a veterinarian'], pts: 1, ans: 'a vet (állatorvos)' },
    ] },
];

T.push({
  id: 'reading', title: 'Olvasott szöveg értése: stratégiák', group: 'Vizsgakészségek', prio: 1, w: 2, est: 40, prereq: [],
  need: 'Gyors olvasás (skimming), célzott információkeresés (scanning), szinonimák felismerése, igaz/hamis/nem derül ki típusú kérdések.',
  sum: '- Először a **kérdéseket** olvasd el, utána a szöveget!\n- **Skimming:** átfutás a fő gondolatért. **Scanning:** konkrét adat keresése.\n- A szöveg és a kérdés gyakran **szinonimákat** használ.\n- Ismeretlen szó? A szövegkörnyezetből találd ki – ne akadj el!',
  lesson: `## A vizsgán
Az olvasott szöveg értése **60 perc, 33 pont**. Több szöveg, különböző feladattípusokkal (pl. feleletválasztás, igaz/hamis, rövid válasz, párosítás, hiányzó mondatok vagy bekezdéscímek).

## Lépésről lépésre
1. **Olvasd el a feladat utasítását és a kérdéseket** – tudd, mit keresel!
2. **Skimming:** fusd át a szöveget – miről szól, mi az egyes bekezdések témája?
3. **Scanning:** keresd meg a kérdés kulcsszavát (név, szám, dátum) a szövegben.
4. **Olvasd el figyelmesen** a kulcsszó körüli 2–3 mondatot.
5. Ellenőrizd: tényleg **ezt** állítja a szöveg, vagy csak hasonló szavak szerepelnek benne?

:::warn Csapdák
- **Számok:** a szövegben gyakran több szám is van (pl. 600 tárgy, 1500 tag) – melyikre kérdeznek?
- **Szinonimák:** a kérdés *exhausted* helyett *very tired*-ot írhat.
- **Saját tudás:** csak az számít, ami a szövegben van!
:::

:::tip Ismeretlen szavak
Ne szótárazz minden szót! Gyakran a mondat többi részéből kitalálható, vagy nem is kell a válaszhoz. (Az olvasási részben szótár **nem** használható.)
:::

Gyakorolj a lenti „Érettségi-típusú feladatok” rész olvasási feladataival!`,
  examples: [`**Példa a szinonimára:** Szöveg: *„I was so exhausted that I wanted to go home.”* Kérdés: *How did he feel?* – Helyes válasz: *very tired*. Az *exhausted* = *very tired*.`],
  mistakes: '- A szöveg egy szava szerepel a válaszlehetőségben, ezért azt választják – pedig a jelentés más.\n- Saját véleményt vagy tudást használnak a szöveg helyett.',
  tip: 'Kérdés → kulcsszó → keresés → figyelmes olvasás → ellenőrzés.',
  exam: 'Az olvasási rész 33 pontot ér – a teljes írásbeli majdnem harmadát!',
  flash: [['skimming', 'átfutó olvasás (fő gondolat)'], ['scanning', 'célzott keresés (konkrét adat)'], ['exhausted', 'nagyon fáradt, kimerült'], ['according to', 'valaki szerint'], ['NOT mentioned', 'nem szerepel (a szövegben)']],
  q: [
    { id: 'ang-read-s1', st: 'szinonima', d: 1, tags: ['read'], type: 'mc', ctx: ':::info Text\n„After the long walk, the children were starving, so we stopped at a small restaurant.”\n:::', q: 'How did the children feel after the walk?', opts: ['very hungry', 'very cold', 'very bored', 'very happy'], a: 0,
      h: ['Mit jelent a „starving”?', 'Utána étterembe mentek…'],
      steps: ['*starving* = nagyon éhes (szó szerint: éhezik).', 'A szövegkörnyezet is segít: utána étterembe mentek.'],
      exp: 'A *starving* jelentése: nagyon éhes – erre utal az is, hogy utána étterembe mentek.', simple: 'Starving = farkaséhes.',
      why: { 1: 'A hidegről nincs szó.', 2: 'Az unalomról nincs szó.', 3: 'A boldogságról nincs szó.' }, pts: 2 },
    { id: 'ang-read-s2', st: 'igaz/hamis', d: 2, tags: ['read'], type: 'mc', ctx: ':::info Text\n„The museum is open every day except Mondays. Entry is free for children under 12, and students get a 50% discount with a valid student card.”\n:::', q: 'Which statement is TRUE according to the text?', opts: ['A 15-year-old student pays half price with a student card.', 'The museum is open on Mondays.', 'Everybody can enter for free.', 'Students do not need a student card.'], a: 0,
      h: ['Olvasd el figyelmesen mindegyik állítást, és keresd meg a szövegben!', 'Aki 15 éves, az már nem 12 év alatti – de diák.'],
      steps: ['Hétfőn zárva → a 2. hamis.', 'Ingyenes csak 12 év alatt → a 3. hamis.', 'Diákkedvezmény: 50% érvényes diákigazolvánnyal → az 1. igaz, a 4. hamis.'],
      exp: 'A 15 éves diák nem ingyenes (12 év felett van), de diákigazolvánnyal 50% kedvezményt kap.', simple: '15 éves → nem ingyenes, de diákként fél áron megy be.',
      why: { 1: '„every day except Mondays” – hétfőn zárva.', 2: 'Csak 12 év alatt ingyenes.', 3: '„with a valid student card” – kell igazolvány.' }, pts: 2 },
  ],
});

T.push({
  id: 'listening', title: 'Hallott szöveg értése: stratégiák', group: 'Vizsgakészségek', prio: 1, w: 2, est: 40, prereq: [],
  need: 'Felkészülés a hallgatás előtt, jegyzetelés, számok és nevek felismerése, a kétszeri meghallgatás kihasználása.',
  sum: '- Hallgatás **előtt** olvasd el a kérdéseket, és jósold meg a válasz típusát (szám? név? hely?).\n- Első hallgatás: a lényeg; második: ellenőrzés és a hiányok pótlása.\n- Figyelj a „változást jelző” szavakra: *not… but*, *instead*, *actually*.\n- Számok: *thirteen* (13) ≠ *thirty* (30)!',
  lesson: `## A vizsgán
A hallott szöveg értése **kb. 30 perc, 33 pont**. Több felvételt hallasz (bemondás, interjú, beszélgetés, üzenet), általában **kétszer**.

## Stratégia
1. **Mielőtt elindul a felvétel:** olvasd el a kérdéseket, húzd alá a kulcsszavakat. Gondold végig: milyen típusú választ vársz?
2. **Első hallgatás:** jelöld be, amit biztosan hallasz; a többinél írj jegyzetet.
3. **Második hallgatás:** ellenőrizd a válaszaidat, pótold a hiányzókat.
4. **Soha ne hagyj üresen** egy választ sem – egy jó tipp is érhet pontot.

:::warn Számok és betűzés
- [[en:thirteen]] (13) – [[en:thirty]] (30): a hangsúly segít! thir**TEEN** vs. **THIR**ty
- Időpontok: [[en:a quarter past three]] (3.15), [[en:half past three]] (3.30), [[en:a quarter to four]] (3.45)
:::

:::info Gépi felolvasás
Az alkalmazásban a böngésző beépített felolvasója olvassa fel a szövegeket. Ez nem anyanyelvi felvétel, és a hangja eszközönként eltér. A valódi vizsgára készülve hallgass hivatalos érettségi hanganyagokat is (Oktatási Hivatal, korábbi feladatsorok)!
:::

Gyakorolj a lenti „Érettségi-típusú feladatok” rész hallási feladataival!`,
  examples: [`**Példa:** Kérdés: *Which platform?* Hallod: *„…will depart from platform four, not platform two as shown on the timetable.”* → Válasz: **4**. A „not” után elhangzó 2 csak a régi, téves adat.`],
  mistakes: '- Az első hallott számot írják be, pedig utána javítják („not… but…”).\n- Túl sokáig gondolkodnak egy kérdésen, és lemaradnak a következőről.',
  tip: 'Előre olvasd el a kérdéseket – így tudod, mire figyelj!',
  exam: 'A hallási rész 33 pontot ér. Rendszeres angol nyelvű hallgatással (podcast, sorozat angol felirattal) sokat fejlődhetsz.',
  flash: [['thirteen / thirty', '13 / 30 (hangsúly: thirTEEN / THIRty)'], ['a quarter past three', 'negyed négy (3.15)'], ['half past three', 'fél négy (3.30)'], ['a quarter to four', 'háromnegyed négy (3.45)'], ['platform', 'vágány, peron']],
  q: [
    { id: 'ang-lis-01', st: 'időpont', d: 1, tags: ['listen'], type: 'mc', listen: "The museum tour starts at a quarter past ten. Please meet your guide at the main entrance.", q: 'What time does the tour start?', opts: ['10.15', '10.45', '9.45', '10.30'], a: 0,
      h: ['„a quarter past” = negyed… (15 perccel múlt)', 'past ten → 10 után.'],
      steps: ['*a quarter past ten* = 10 óra + 15 perc = **10.15**.'],
      exp: 'A *quarter past* 15 perccel múltat jelent: *a quarter past ten* = 10.15.', simple: 'negyed tizenegy = 10.15.',
      why: { 1: 'Az „a quarter to eleven” lenne.', 2: 'Az „a quarter to ten” lenne.', 3: 'Az „half past ten” lenne.' }, pts: 2 },
    { id: 'ang-lis-02', st: 'számok', d: 1, tags: ['listen'], type: 'mc', listen: "Hello, this is Mark. I've booked a table for thirteen people for Saturday evening.", q: 'How many people is the table for?', opts: ['13', '30', '3', '33'], a: 0,
      h: ['thirteen vagy thirty?', 'A -teen végződés hangsúlyos.'],
      steps: ['A hangsúly a szó végén van: thir**TEEN** → **13**.'],
      exp: 'A *thirteen* (13) a második szótagon hangsúlyos, a *thirty* (30) az elsőn.', simple: 'thirteen = 13.',
      why: { 1: 'Az „thirty” lenne.', 2: 'Az „three” lenne.', 3: 'Az „thirty-three” lenne.' }, pts: 2 },
    { id: 'ang-lis-03', st: 'változás', d: 2, tags: ['listen'], type: 'mc', listen: "Attention please. Today's English lesson will not be in room twelve as usual. It will be in the computer room on the second floor.", q: 'Where will the English lesson be today?', opts: ['in the computer room', 'in room twelve', 'on the first floor', 'in the library'], a: 0,
      h: ['Figyelj a „not … as usual” szerkezetre!', 'Hol LESZ az óra?'],
      steps: ['„not in room twelve as usual” → ma NEM a 12-esben.', '„It will be in the computer room” → a számítógépteremben.'],
      exp: 'A „not… as usual” jelzi, hogy a szokásos terem helyett máshol lesz az óra: a számítógépteremben (2. emelet).', simple: 'Nem a szokásos teremben, hanem a gépteremben.',
      why: { 1: 'Ez a szokásos terem, de ma nem ott lesz.', 2: 'A második emeletről van szó.', 3: 'A könyvtár nem szerepel.' }, pts: 2 },
    { id: 'ang-lis-04', st: 'szándék', d: 2, tags: ['listen'], type: 'mc', listen: "I was going to buy the blue jacket, but in the end I chose the black one because it was cheaper and it goes with everything.", q: 'Which jacket did the speaker buy, and why?', opts: ['the black one, because it was cheaper', 'the blue one, because it was cheaper', 'the black one, because it was warmer', 'the blue one, because it goes with everything'], a: 0,
      h: ['„I was going to…, but in the end…” – mi lett végül?', 'Két okot is mond.'],
      steps: ['„I was going to buy the blue jacket” = a kéket akarta.', '„but in the end I chose the black one” = végül a feketét vette.', 'Ok: olcsóbb volt, és mindenhez illik.'],
      exp: 'A *was going to* elmaradt szándékot jelez; a *but in the end* után derül ki a valódi döntés: a fekete kabát, mert olcsóbb volt.', simple: 'A kéket akarta, de végül a feketét vette, mert olcsóbb.',
      why: { 1: 'A kéket csak tervezte megvenni.', 2: 'A melegségről nincs szó.', 3: 'A kéket nem vette meg.' }, pts: 2 },
  ],
});

// ---- ÍRÁSKÉSZSÉG ----
const RUB_SHORT = [
  { c: 'A feladat teljesítése, terjedelem', p: 5, d: 'Minden irányító szempontra (bulletpontra) érdemben válaszoltál, és a terjedelem megfelelő.' },
  { c: 'Szókincs, kifejezésmód', p: 3, d: 'A témához illő, változatos szókincs; a hangnem illik a címzetthez.' },
  { c: 'Nyelvtan, helyesírás', p: 3, d: 'A hibák nem zavarják a megértést; változatos szerkezetek.' },
];
const RUB_LONG = [
  { c: 'A feladat teljesítése', p: 6, d: 'Mind a 3–4 irányító szempontot érdemben, részletesen kifejtetted; a terjedelem megfelelő.' },
  { c: 'Hangnem, a címzetthez illő stílus', p: 2, d: 'Formális vagy informális levélnek megfelelő megszólítás, zárás és stílus.' },
  { c: 'Szövegalkotás (felépítés, kohézió)', p: 4, d: 'Bekezdések, logikus sorrend, kötőszavak (however, because, so, first of all…).' },
  { c: 'Szókincs', p: 5, d: 'Változatos, a témához illő szókincs, pontos szóhasználat.' },
  { c: 'Nyelvtan, helyesírás', p: 5, d: 'Változatos és helyes nyelvtani szerkezetek, kevés hiba.' },
];
const WRITING_GUIDE = `### Így írj jó levelet / e-mailt
1. **Olvasd el az irányító szempontokat** (bulletpontokat) – mindegyikre válaszolni kell, legalább 1–2 mondatban!
2. **Hangnem:** barátnak informálisan (*Hi Tom, … Love / Best wishes*), ismeretlennek, intézménynek formálisan (*Dear Sir or Madam, … Yours faithfully*).
3. **Szerkezet:** megszólítás → bevezetés (miért írsz) → bekezdés minden szempontra → befejezés (kérés, búcsú) → elköszönés, név.
4. **Kötőszavak:** *and, but, because, so, however, also, first of all, finally*.
5. **Szószám:** tartsd be a feladatban megadott terjedelmet!

:::warn A pontozásról
A hivatalos értékelés a feladat teljesítését, a szókincset és a nyelvhelyességet nézi (a hosszabb feladatnál a hangnemet és a szövegalkotást is). Az itteni szempontonkénti pontmegosztás a rövidebb feladatnál **saját becslés**; a hosszabb feladatnál egy korábbi hivatalos javítási útmutató felosztását követi – a 2024-től érvényes rendszer ettől eltérhet. 40 szó alatt a szöveg nem értékelhető. A pontos szabályokat a hivatalos javítási-értékelési útmutatóban találod.
:::`;

const writing = [
  { id: 'ang-wr-1', type: 'essay', tid: 'writing', d: 2, src: 'own', pts: 11, title: '1. feladat (rövidebb): e-mail egy angol barátnak',
    q: `You have just come back from a school trip. Write an e-mail to your English friend, Sam. In your e-mail:
- tell Sam where you went and how you travelled,
- write about the best part of the trip,
- invite Sam to visit you next summer.

Write about **80–100 words**.`,
    words: [80, 100], guide: WRITING_GUIDE, rubric: RUB_SHORT,
    model: `Hi Sam,

How are you? I've just got back from a fantastic school trip, so I wanted to tell you about it.

Our class went to Lake Balaton for three days. We travelled by train, which took about two hours, and we played cards all the way.

The best part was the boat trip on the last afternoon. The weather was sunny, and we even saw the sunset from the boat. It was amazing!

By the way, why don't you come and visit me next summer? We could go to the lake together. Let me know!

Best wishes,
Réka`,
    modelNotes: ['Kb. 100 szó – a felső határon belül.', 'Mindhárom szempont külön bekezdést kapott.', 'Informális hangnem: *Hi Sam*, *By the way*, *Best wishes*.', 'Változatos igeidők: Present Perfect (*I\'ve just got back*), Past Simple, *could* javaslatnál.'] },
  { id: 'ang-wr-2', type: 'essay', tid: 'writing', d: 2, src: 'own', pts: 11, title: '1. feladat (rövidebb): üzenet a nyelviskolának',
    q: `You want to join an English summer course. Write an e-mail to the language school. In your e-mail:
- introduce yourself briefly,
- ask about the dates and the price of the course,
- ask whether accommodation is included.

Write about **80–100 words**.`,
    words: [80, 100], guide: WRITING_GUIDE, rubric: RUB_SHORT,
    model: `Dear Sir or Madam,

I am writing to ask for information about your English summer course.

I am a seventeen-year-old student from Hungary, and I have been learning English for six years. I would like to improve my speaking skills before my school-leaving exam.

Could you tell me when the courses start and how long they last? I would also like to know how much the two-week course costs.

Finally, could you let me know whether accommodation is included in the price?

I look forward to hearing from you.

Yours faithfully,
Balázs Kovács`,
    modelNotes: ['Formális hangnem: *Dear Sir or Madam … Yours faithfully*.', 'Udvarias kérdések függő kérdéssel: *Could you tell me when the courses start…*', 'Klasszikus formális zárómondat: *I look forward to hearing from you.*', 'Kb. 100 szó.'] },
  { id: 'ang-wr-3', type: 'essay', tid: 'writing', d: 3, src: 'own', pts: 22, title: '2. feladat (hosszabb): levél egy nemzetközi diákmagazinnak',
    q: `An international student magazine is asking readers about their free time. Write a letter to the magazine. In your letter:
- write about what you usually do in your free time,
- explain how much time you spend online and what you do there,
- compare free-time activities of young people today and your parents' generation,
- give one piece of advice to students who feel they never have enough free time.

Write about **100–120 words**.`,
    words: [100, 120], guide: WRITING_GUIDE, rubric: RUB_LONG,
    model: `Dear Editor,

I am writing in response to your question about free time.

On weekdays I don't have much free time because of school, but I usually go to the gym twice a week and read in the evenings.

To be honest, I spend about two hours online every day. I mainly chat with my friends and watch videos, but I also use the internet for homework.

I think our parents spent more time outside when they were young. They used to play football in the street, while we often meet online.

My advice is to plan your week. If you write down your tasks, you will find time for things you love.

Yours faithfully,
Dóra Szabó`,
    modelNotes: ['Kb. 115 szó – a terjedelmen belül.', 'Mind a négy irányító szempont külön bekezdésben.', 'Összehasonlítás: *used to*, *while*, középfok (*more time*).', 'Tanács 1. típusú feltételes mondattal: *If you write down…, you will find…*', 'Formális keret: *Dear Editor … Yours faithfully*.'] },
  { id: 'ang-wr-4', type: 'essay', tid: 'writing', d: 3, src: 'own', pts: 22, title: '2. feladat (hosszabb): panaszlevél egy webáruháznak',
    q: `Two weeks ago you ordered a pair of headphones from an online shop, but there were problems. Write an e-mail to the customer service. In your e-mail:
- describe what you ordered and when,
- explain what the problems were (at least two),
- say how you felt about the situation,
- say what you would like the shop to do.

Write about **100–120 words**.`,
    words: [100, 120], guide: WRITING_GUIDE, rubric: RUB_LONG,
    model: `Dear Sir or Madam,

I am writing to complain about an order I placed on your website.

On 3 March I ordered a pair of black wireless headphones (order number 4521). According to your website, delivery should have taken three days, but the parcel arrived ten days later.

Unfortunately, that was not the only problem. When I opened the box, I found that the headphones were white, not black, and the left side did not work at all.

I was very disappointed, because I had bought them as a birthday present for my brother.

I would like you to send me the correct headphones as soon as possible or give me a full refund.

Yours faithfully,
Péter Nagy`,
    modelNotes: ['Kb. 120 szó.', 'Formális panaszlevél: tényszerű, udvarias, de határozott.', 'Két konkrét probléma: késés + rossz szín és hibás termék.', 'Érzés kifejezése: *I was very disappointed, because…*', 'Kérés: *I would like you to…* – egyértelmű megoldási javaslat.'] },
];

T.push({
  id: 'writing', title: 'Íráskészség: levél és e-mail', group: 'Vizsgakészségek', prio: 1, w: 2, est: 50, prereq: [],
  need: 'Formális és informális levél/e-mail felépítése, megszólítás és zárás, kötőszavak, hasznos kifejezések, az irányító szempontok kifejtése.',
  sum: '- **Informális:** Hi/Dear + keresztnév … Love / Best wishes / Take care.\n- **Formális:** Dear Sir or Madam … **Yours faithfully**; Dear Mr Smith … **Yours sincerely**.\n- Minden irányító szempontra érdemben válaszolj (1 szempont = 1 bekezdés).\n- Tartsd be a szószámot; használj kötőszavakat.',
  lesson: `## A vizsgán
Az íráskészség **60 perc, 33 pont**: egy **rövidebb** (kb. **80–100 szó**, 11 pont) és egy **hosszabb** (kb. **100–120 szó**, 22 pont) szöveg – általában e-mail vagy levél, **irányító szempontokkal**. Ebben a részben **nyomtatott szótár használható**.

:::info Ellenőrizd!
A feladatlapon mindig megadják a terjedelmet – mindig az a mérvadó. 40 szó alatt a szöveg nem értékelhető, a jelentős túllépés pontlevonással járhat.
:::

## Informális vagy formális?
| | Informális (barát) | Formális (intézmény, ismeretlen) |
|---|---|---|
| Megszólítás | *Hi Sam, / Dear Sam,* | *Dear Sir or Madam, / Dear Mr Brown,* |
| Nyitás | *Thanks for your e-mail! How are you?* | *I am writing to ask about / complain about…* |
| Stílus | rövidítések (*I'm, don't*), lazább | teljes alakok (*I am, do not*), udvarias |
| Zárás | *Write soon! / Can't wait to see you!* | *I look forward to hearing from you.* |
| Elköszönés | *Love, / Best wishes, / Take care,* | *Yours faithfully,* (ha nem tudod a nevét) · *Yours sincerely,* (ha tudod) |

## Hasznos kifejezések
- Javaslat: [[en:Why don't we go to the cinema?]] · [[en:How about meeting on Saturday?]]
- Kérés: [[en:Could you tell me…?]] · [[en:I would be grateful if you could…]]
- Vélemény: [[en:In my opinion…]] · [[en:I think that…]]
- Bocsánatkérés: [[en:I'm sorry I haven't written for so long.]]

:::tip A legbiztosabb pontok
Minden bulletpont = egy bekezdés, legalább 2 mondat. Ha egy szempontra nem válaszolsz, a „feladat teljesítése” pontszámod jelentősen csökken!
:::`,
  examples: [`**Rossz:** *I went to Balaton. It was good.* (túl rövid, semmitmondó)

**Jó:** *Our class went to Lake Balaton for three days. The best part was the boat trip – we watched the sunset from the boat, and it was amazing!* (konkrét, részletes, érzelmeket is kifejez)`],
  mistakes: '- Formális levélben rövidítések, laza stílus.\n- *Yours sincerely* és *Yours faithfully* felcserélése.\n- Egy-egy irányító szempont kimarad.',
  tip: 'Írás előtt készíts 1 perces vázlatot: melyik bekezdésbe mi kerül?',
  exam: 'Az íráskészség 33 pontot ér; a hosszabb feladat (22 pont) a legtöbb pontot érő egyedi feladat.',
  flash: [['Yours faithfully', 'Tisztelettel (ha nem tudod a címzett nevét)'], ['Yours sincerely', 'Tisztelettel (ha tudod a nevét)'], ['I look forward to hearing from you.', 'Várom válaszát.'], ['I am writing to…', 'Azért írok, hogy…'], ["Why don't we…?", 'Mi lenne, ha…? (javaslat)'], ['I would be grateful if you could…', 'Hálás lennék, ha…']],
  q: [
    { id: 'ang-wr-q1', st: 'formális zárás', d: 1, type: 'mc', q: 'You start a formal e-mail with „Dear Sir or Madam”. How should you end it?', opts: ['Yours faithfully,', 'Love,', 'Cheers,', 'See you soon,'], a: 0,
      h: ['A címzett nevét nem tudod.', 'Formális levél, ismeretlen címzett → …'],
      steps: ['Dear Sir or Madam → nem ismered a nevet → **Yours faithfully**.'],
      exp: 'Ha a megszólítás *Dear Sir or Madam*, az elköszönés *Yours faithfully*.', simple: 'Ismeretlen címzett = Yours faithfully.',
      why: { 1: 'Informális, közeli ismerősnek.', 2: 'Nagyon informális.', 3: 'Informális búcsú.' }, pts: 2 },
    { id: 'ang-wr-q2', st: 'hangnem', d: 2, type: 'mc', q: 'Which sentence is suitable for an **informal** e-mail to a friend?', opts: ["Thanks for your e-mail – it was great to hear from you!", 'I am writing to inform you about my recent trip.', 'I would be grateful if you could reply at your earliest convenience.', 'Please find attached the requested documents.'], a: 0,
      h: ['Barátnak írsz.', 'Melyik hangzik természetesen, lazán?'],
      steps: ['Az informális levél közvetlen, gyakran felkiáltó, rövidített alakokat is használ.', 'A többi mondat hivatalos stílusú.'],
      exp: 'A *Thanks for your e-mail – it was great to hear from you!* tipikus, baráti nyitómondat.', simple: 'Barátnak lazán: Thanks for your e-mail!',
      why: { 1: 'Formális bevezető.', 2: 'Nagyon formális kérés.', 3: 'Hivatalos ügyintézési mondat.' }, pts: 2 },
    ...writing,
  ],
});

T.push({
  id: 'speaking', title: 'Beszédkészség: a szóbeli vizsga', group: 'Vizsgakészségek', prio: 1, w: 2, est: 40, prereq: [],
  need: 'A szóbeli részei, hasznos kifejezések (időnyerés, vélemény, összehasonlítás, képleírás), a témakörök áttekintése.',
  sum: '- Szóbeli: kb. 15 perc, 33 pont.\n- Részei (a korábbi vizsgaleírások szerint): beszélgetés, szituációs feladat, önálló témakifejtés képek alapján.\n- Időnyerés: *Well, let me think…* · Összehasonlítás: *In the first picture… while in the second…*',
  lesson: `## A szóbeli felépítése
A korábbi vizsgaleírások szerint a középszintű angol szóbeli kb. **15 perc** és **33 pont**, és három részből áll *(ellenőrizd az aktuális vizsgaleírásban!)*:
1. **Bemutatkozás és beszélgetés** – a vizsgáztató általános kérdéseket tesz fel (pl. család, iskola, szabadidő).
2. **Szituációs feladat (szerepjáték)** – pl. jegyvásárlás, panasz, programszervezés.
3. **Önálló témakifejtés** – képek vagy irányító szempontok alapján beszélsz egy témáról, összehasonlítasz, véleményt mondasz.

## Hasznos kifejezések
**Időnyerés:** [[en:Well, let me think about it for a second.]] · [[en:That's a good question.]]
**Ha nem értesz valamit:** [[en:Sorry, could you repeat the question, please?]]
**Vélemény:** [[en:In my opinion…]] · [[en:I'd say that…]] · [[en:I'm not sure, but I think…]]
**Képleírás:** [[en:In the first picture I can see…]] · [[en:In the background there is…]] · [[en:It looks like…]]
**Összehasonlítás:** [[en:Both pictures show…]] · [[en:While the first picture…, the second one…]]

## A témakörök (a vizsgaleírás szerint – ellenőrizd!)
Személyes vonatkozások, család · Ember és társadalom · Környezetünk · Az iskola · A munka világa · Életmód · Szabadidő, művelődés, szórakozás · Utazás, turizmus · Tudomány és technika · Gazdaság és pénzügyek.

:::tip Hogyan gyakorolj?
Minden témakörhöz készíts egy „szókincslistát” (15–20 szó) és 5 kész mondatot magadról. Mondd fel hangosan, vedd fel a telefonodra, és hallgasd vissza!
:::`,
  examples: [`**Kérdés:** *What do you usually do at the weekend?*

**Gyenge válasz:** *Sport.*

**Jó válasz:** *Well, on Saturdays I usually play basketball with my friends, and in the evening we sometimes go to the cinema. On Sundays I prefer to relax at home and prepare for the next week.*`],
  mistakes: '- Egyszavas válaszok – mindig fejtsd ki 2–3 mondatban!\n- Hosszú hallgatás – inkább használj időnyerő kifejezést.',
  tip: 'Válasz + indoklás + példa = jó szóbeli válasz.',
  exam: 'A szóbeli a teljes vizsga 33 pontját adja. Gyakorold a Szóbeli felkészülés menüben a mintatételekkel!',
  flash: [['Well, let me think…', 'Hát, hadd gondolkozzam… (időnyerés)'], ['Could you repeat the question, please?', 'Megismételné a kérdést?'], ['In the background…', 'A háttérben…'], ['Both pictures show…', 'Mindkét kép … mutat'], ['While the first picture…, the second one…', 'Míg az első kép…, a második…']],
  q: [
    { id: 'ang-sp-01', st: 'időnyerés', d: 1, type: 'mc', q: 'The examiner asks you a difficult question and you need a few seconds to think. What is the best thing to say?', opts: ['Well, let me think about it for a second…', 'I don\u2019t know.', 'Next question, please.', '(stay silent)'], a: 0,
      h: ['A cél az, hogy a beszélgetés ne akadjon el.', 'Melyik mutatja, hogy gondolkodsz, és mindjárt válaszolsz?'],
      steps: ['Időnyerő kifejezéssel jelzed, hogy gondolkodsz.', 'Utána mindenképp válaszolj – akár egyszerűen is.'],
      exp: 'Az időnyerő kifejezések (*Well, let me think…*) természetessé teszik a beszédet, és időt adnak a gondolkodásra.', simple: 'Ne hallgass – mondd: Well, let me think…',
      why: { 1: 'Ezzel lezárod a beszélgetést, és nem kapsz pontot a tartalomra.', 2: 'Udvariatlan, és kihagyod a feladatot.', 3: 'A hosszú csend rontja az értékelést.' }, pts: 2 },
    { id: 'ang-sp-02', st: 'képleírás', d: 2, type: 'order', q: 'Állítsd sorrendbe a képek összehasonlításának lépéseit!', items: ['Röviden leírom, mit látok az első képen.', 'Röviden leírom, mit látok a második képen.', 'Megmondom, mi a közös és mi a különbség a két képen.', 'Elmondom a véleményemet / saját tapasztalatomat a témáról.'],
      h: ['Haladj a konkréttól az általános felé!', 'A vélemény a végére kerül.'],
      steps: ['1. kép leírása.', '2. kép leírása.', 'Hasonlóságok és különbségek.', 'Saját vélemény, tapasztalat.'],
      exp: 'Ez a logikus felépítés: leírás → összehasonlítás → vélemény. Így semmi nem marad ki.', simple: 'Először nézd, aztán hasonlítsd, végül mondd el, te mit gondolsz.', pts: 2 },
  ],
});

// ================= SZÓBELI =================
const oral = {
  short: 'Kb. 15 perc, 33 pont. Részei (a korábbi vizsgaleírások szerint): beszélgetés, szituációs feladat, önálló témakifejtés.',
  intro: `## Hogyan zajlik az angol szóbeli?
A korábbi vizsgaleírások szerint a középszintű szóbeli **kb. 15 perc** és **33 pont**, három részből áll: **beszélgetés** (általános kérdések), **szituációs feladat** (szerepjáték a vizsgáztatóval) és **önálló témakifejtés** (képek / szempontok alapján). *A pontos felépítést ellenőrizd az aktuális vizsgaleírásban!*

:::warn Saját mintatételek
Az alábbi tételek saját készítésűek. A képeket itt szöveges leírás helyettesíti (szerzői jogi okokból). Az önértékelési szempontok a hivatalos értékelés fő elemeit (feladatteljesítés, szókincs, nyelvhelyesség, kiejtés) követik, de a pontmegosztás saját becslés.
:::

:::tip Gyakorlási tipp
Nyomd meg a 🔊 gombot: a gép felolvassa a vizsgáztató kérdéseit. Válaszolj hangosan, és vedd fel magad!
:::`,
  prepMin: 5, talkMin: 15, timeNote: 'A szóbelin a részek között nincs hosszú felkészülési idő – itt a gyakorlás kedvéért adhatsz magadnak néhány percet.',
  rubric: [
    { c: 'A feladat teljesítése, a kommunikáció sikere', p: 12, d: 'Minden kérdésre / szempontra érdemben válaszolsz, a beszélgetés gördülékeny.' },
    { c: 'Szókincs, kifejezésmód', p: 8, d: 'A témához illő, változatos szavak és kifejezések.' },
    { c: 'Nyelvhelyesség', p: 8, d: 'Változatos szerkezetek, a hibák nem zavarják a megértést.' },
    { c: 'Kiejtés, folyékonyság', p: 5, d: 'Érthető kiejtés, kevés megakadás.' },
  ],
  items: [
    { id: 'beszelgetes-iskola', title: 'Beszélgetés: iskola és szabadidő', kind: 'Saját mintatétel – 1. rész (beszélgetés)', task: `A vizsgáztató kérdései:
1. *What's your favourite subject at school, and why?*
2. *What do you usually do after school?*
3. *What are your plans after the school-leaving exam?*
4. *How do you prefer to spend your weekends?*`,
      speakText: "What's your favourite subject at school, and why? ... What do you usually do after school? ... What are your plans after the school-leaving exam? ... How do you prefer to spend your weekends?",
      outline: ['Minden kérdésre 2–4 mondat: válasz + indoklás + példa.', 'Kedvenc tantárgy: *My favourite subject is… because…*', 'Iskola után: Present Simple + gyakoriság (*usually, twice a week*).', 'Tervek: *I\'m going to… / I\'d like to…*', 'Hétvége: *I prefer… / I enjoy + -ing*.'],
      answer: `**1.** *My favourite subject is biology, because I'm really interested in how the human body works. Our teacher often shows us experiments, which makes the lessons exciting.*

**2.** *After school I usually go home, have lunch and do my homework. Twice a week I have dance classes, and on Fridays I meet my friends in a café.*

**3.** *After the exam I'm going to apply to university – I'd like to study to become a nurse. But first I'm planning to work in the summer to save some money.*

**4.** *At weekends I prefer to relax. On Saturdays I often go hiking with my family, and on Sundays I enjoy cooking and watching films.*`,
      followups: ['Which subject do you find the most difficult?', 'Do you think school prepares you well for life?', 'Would you like to study abroad? Why / why not?'],
      tips: 'Ne tanulj be szóról szóra hosszú szövegeket – inkább kulcsmondatokat és kifejezéseket gyakorolj, hogy természetesen tudj reagálni.' },
    { id: 'szituacio-jegy', title: 'Szituáció: koncertjegy visszaváltása', kind: 'Saját mintatétel – 2. rész (szituációs feladat)', task: `**Szituáció:** Vettél egy koncertjegyet, de a koncert napján beteg leszel. Felhívod a jegyirodát (a vizsgáztató a jegyiroda munkatársa).
- Mondd el, miért telefonálsz!
- Kérdezd meg, visszaváltható-e a jegy, vagy át lehet-e cserélni egy másik időpontra!
- Kérdezd meg, mit kell tenned (pl. milyen dokumentum kell)!
- Köszönd meg a segítséget!`,
      speakText: "Good morning, City Ticket Office, how can I help you? ... I see. Unfortunately, tickets can't be refunded, but you can exchange it for another date. ... You just need to bring your ticket and an ID card to our office. ... You're welcome. Goodbye!",
      outline: ['Köszönés, bemutatkozás, a telefonálás oka (Present Perfect / Past Simple).', 'Udvarias kérdés: *Could you tell me if…? / Is it possible to…?*', 'Reagálj a válaszra (*I see. That\'s fine.*).', 'Kérdezz rá a teendőkre: *What do I need to do?*', 'Köszönd meg, köszönj el.'],
      answer: `**Vizsgázó:** *Good morning. My name is Anna Kiss. I'm calling because I bought a ticket for tonight's concert, but unfortunately I'm ill and I can't go.*

**Vizsgáztató:** *I see. Unfortunately, tickets can't be refunded, but you can exchange it for another date.*

**Vizsgázó:** *Oh, that's great. Is there another concert next month? I'd like to exchange my ticket for that one, if possible.*

**Vizsgáztató:** *Yes, there is one on the 15th.*

**Vizsgázó:** *Perfect. What do I need to do? Do I need to bring any documents?*

**Vizsgáztató:** *You just need to bring your ticket and an ID card to our office.*

**Vizsgázó:** *Thank you very much for your help. Have a nice day. Goodbye!*`,
      followups: ['What would you do if the ticket couldn’t be exchanged?', 'Do you often go to concerts?'],
      tips: 'A szituációs feladatnál minden irányító pontot teljesíts – a vizsgáztató csak „partner”, neked kell vezetned a beszélgetést!' },
    { id: 'temakifejtes-utazas', title: 'Témakifejtés: utazás vonattal vagy repülővel', kind: 'Saját mintatétel – 3. rész (önálló témakifejtés)', task: `**Téma: Utazás.** Két képet kapsz *(itt leírás helyettesíti őket)*:
- **1. kép:** fiatalok ülnek egy vonatfülkében, kártyáznak, az ablakon túl hegyek látszanak.
- **2. kép:** egy zsúfolt repülőtéri várócsarnok, emberek bőröndökkel sorban állnak a biztonsági ellenőrzésnél.

Hasonlítsd össze a képeket, és beszélj arról, hogyan szeretsz utazni és miért! Szempontok: kényelem, ár, idő, környezetvédelem.`,
      speakText: 'Please compare the two pictures and tell me how you prefer to travel and why. ... Which is better for the environment, in your opinion? ... What was your best journey?',
      outline: ['1. kép leírása (*In the first picture I can see…*).', '2. kép leírása (*In the second picture…*).', 'Hasonlóság és különbség (*Both pictures show… / While…*).', 'Szempontok: kényelem, ár, idő, környezet – középfok!', 'Saját vélemény + saját élmény.'],
      answer: `*Both pictures show people travelling, but in very different ways.*

*In the first picture I can see a group of young people sitting in a train compartment. They are playing cards and they look relaxed and happy. Through the window you can see mountains, so I think they are travelling through a beautiful area.*

*In the second picture there is a busy airport. Lots of people are standing in a long queue at the security check with their suitcases. They look a bit stressed and tired.*

*While flying is much faster, especially over long distances, travelling by train is usually more comfortable and relaxing – you can walk around, talk or enjoy the view. Trains are also better for the environment, because they produce less pollution than planes. On the other hand, a plane ticket can sometimes be cheaper than a train ticket.*

*Personally, I prefer travelling by train. Last summer I went to Vienna by train with my friends, and the journey itself was part of the fun. But if I travelled to another continent, I would of course choose the plane.*`,
      followups: ['Which is better for the environment, in your opinion?', 'What was your best journey?', 'Do you think people travel too much today?'],
      tips: 'Használj középfokot (*faster, more comfortable, cheaper*) és kötőszavakat (*while, on the other hand, however*) – ezek mutatják, hogy összehasonlítasz.' },
  ],
};

export default {
  id: 'ang', name: 'Angol nyelv', short: 'Angol', icon: '🇬🇧',
  intro: OFFICIAL.ang + `

### Hogyan készülj?
1. **Nyelvtan:** minden leckében magyar magyarázat és felolvasható angol példák (🔊).
2. **Szókincs:** szókártyák minden témakörhöz – a 🔊 gombbal meghallgathatod a kiejtést.
3. **Készségek:** olvasási és hallási feladatok, levélírás mintákkal, szóbeli mintatételek.
4. **Próbaérettségi:** a négy írásbeli vizsgarész a hivatalos időkeret szerint.

:::info A felolvasásról
A 🔊 gombok a böngésző beépített felolvasóját használják (gépi hang). Eszközönként eltérhet a hangja, és nem minden böngésző támogatja. Hivatalos érettségi hanganyagokat az Oktatási Hivatal korábbi feladatsorainál találsz.
:::`,
  topics: T,
  examTasks,
  mock: {
    title: 'Angol nyelv próbaérettségi (középszint)',
    summary: '180 perc · olvasás 60 perc/33 p. · nyelvhelyesség 30 perc/18 p. · hallás kb. 30 perc/33 p. · írás 60 perc/33 p.',
    intro: 'A próbaérettségi a hivatalos középszintű írásbeli négy vizsgarészét követi. A hallási részben a szövegeket a böngésző gépi hangja olvassa fel – hallgasd meg mindegyiket kétszer, ahogy a vizsgán is! Az íráskészség részben nyomtatott szótárt használhatsz. A szövegeidet a végén a szempontsor alapján értékeled.',
    oralNote: 'a szóbelit (33 pont) nem tartalmazza – azt a Szóbeli felkészülés menüben gyakorolhatod',
    shortOption: true,
    parts: [
      { id: 'R', title: 'Olvasott szöveg értése', minutes: 60, points: 33, note: 'Három szöveg, feleletválasztós és rövid válaszos kérdésekkel.',
        items: [{ tasks: ['ang-read-1', 'ang-read-2', 'ang-read-3'], n: 3 }] },
      { id: 'N', title: 'Nyelvhelyesség', minutes: 30, points: 18, note: 'Nyelvtani és szóképzési feladatok.',
        items: [{ pool: { tag: 'nyh' }, n: 9, pts: 2 }] },
      { id: 'L', title: 'Hallott szöveg értése', minutes: 30, points: 33, note: 'Három felvétel – mindegyiket kétszer hallgasd meg!',
        items: [{ tasks: ['ang-listen-1', 'ang-listen-2', 'ang-listen-3'], n: 3 }] },
      { id: 'W', title: 'Íráskészség', minutes: 60, points: 33, note: 'Egy rövidebb (kb. 80–100 szó, 11 p.) és egy hosszabb (kb. 100–120 szó, 22 p.) e-mail/levél. Szótár használható.',
        items: [{ tasks: ['ang-wr-1', 'ang-wr-2'], n: 1 }, { tasks: ['ang-wr-3', 'ang-wr-4'], n: 1 }] },
    ],
  },
  oral,
};
