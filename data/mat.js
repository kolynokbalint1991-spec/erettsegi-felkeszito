// MATEMATIKA – középszint. Saját készítésű tananyag és gyakorlófeladatok a hivatalos követelmények témakörei szerint.
import { OFFICIAL } from './official.js';

const T = [];

// ===================== GONDOLKODÁSI MÓDSZEREK =====================
T.push({
  id: 'gondolkodas', title: 'Halmazok és logika', group: 'Gondolkodási módszerek', prio: 1, w: 2, est: 40, prereq: [],
  need: 'Halmaz, elem, részhalmaz; unió (∪), metszet (∩), különbség (\\), komplementer; Venn-diagram; logikai „és”, „vagy”, „nem”, „ha…, akkor”.',
  sum: '- **Unió** $A \\cup B$: ami A-ban VAGY B-ben van.\n- **Metszet** $A \\cap B$: ami A-ban ÉS B-ben is benne van.\n- **Különbség** $A \\setminus B$: ami A-ban benne van, de B-ben nincs.\n- $|A \\cup B| = |A| + |B| - |A \\cap B|$\n- „Minden” tagadása: „van olyan, amelyik nem”.',
  lesson: `## Mi az a halmaz?
A **halmaz** dolgok összessége, amelyekről egyértelműen eldönthető, hogy benne vannak-e. A halmazban lévő dolgokat **elemeknek** hívjuk.
- Példa: $A = \\{1; 2; 3; 4\\}$ – az A halmaz elemei az 1, 2, 3, 4.
- Jelölés: $3 \\in A$ („3 eleme A-nak”), $7 \\notin A$.
- $|A|$ az elemek száma: itt $|A| = 4$.

:::tip Hétköznapi példa
Az osztályod tanulói egy halmaz. Az „angolt tanulók” egy másik halmaz. Aki mindkettőben benne van, az angolt tanuló osztálytárs.
:::

## Halmazműveletek
| Művelet | Jele | Jelentése | Példa: A={1;2;3;4}, B={3;4;5} |
|---|---|---|---|
| unió | $A \\cup B$ | A-ban **vagy** B-ben | {1;2;3;4;5} |
| metszet | $A \\cap B$ | A-ban **és** B-ben | {3;4} |
| különbség | $A \\setminus B$ | A-ban, de **nem** B-ben | {1;2} |
| komplementer | $\\bar{A}$ | ami az alaphalmazban van, de A-ban nincs | – |

@@venn {"A":"A","B":"B","onlyA":"1; 2","both":"3; 4","onlyB":"5","cap":"Venn-diagram: a két kör közös része a metszet"}

## A legfontosabb képlet: unió elemszáma
$$|A \\cup B| = |A| + |B| - |A \\cap B|$$
Miért vonjuk ki a metszetet? Mert ha összeadjuk A és B elemeit, a közös elemeket **kétszer** számoltuk.

## Logika: állítások és tagadásuk
Egy **állítás** vagy igaz, vagy hamis. Fontos tagadások:
- „Minden diák szereti a matekot.” tagadása: „**Van olyan** diák, aki **nem** szereti a matekot.”
- „Van olyan szám, amely páros.” tagadása: „**Minden** szám páratlan.” (azaz egyik sem páros)
- „Ha esik az eső, akkor vizes az út.” – ez csak akkor hamis, ha esik, de az út mégsem vizes.

| A | B | A és B | A vagy B | ha A, akkor B |
|---|---|---|---|---|
| i | i | i | i | i |
| i | h | h | i | h |
| h | i | h | i | i |
| h | h | h | h | i |

:::mem
A „vagy” a matematikában **megengedő**: akkor is igaz, ha mindkettő igaz.
:::`,
  examples: [
    `**Feladat:** Egy 30 fős osztályban 18-an kosaraznak, 12-en fociznak, 5-en mindkettőt csinálják. Hányan nem sportolnak egyiket sem?

**Megoldás:** Legalább egy sportot űz: $18 + 12 - 5 = 25$ fő. Egyiket sem: $30 - 25 = 5$ fő.

@@venn {"A":"kosár","B":"foci","onlyA":"13","both":"5","onlyB":"7","out":"5","U":"osztály (30)","cap":"Csak kosár: 18−5 = 13, csak foci: 12−5 = 7"}`,
    `**Feladat:** Legyen $A = \\{2; 4; 6; 8\\}$, $B = \\{1; 2; 3; 4\\}$. Add meg: $A \\cap B$, $A \\cup B$, $B \\setminus A$.

**Megoldás:** $A \\cap B = \\{2; 4\\}$ (mindkettőben benne van), $A \\cup B = \\{1; 2; 3; 4; 6; 8\\}$, $B \\setminus A = \\{1; 3\\}$ (B-ben igen, A-ban nem).`,
  ],
  mistakes: '- Az unió elemszámánál kétszer számolják a közös elemeket.\n- A különbség sorrendje számít: $A \\setminus B \\ne B \\setminus A$.\n- A „minden” tagadása NEM „egyik sem”, hanem „van olyan, amelyik nem”.',
  tip: 'Venn-diagramot mindig a **metszettel kezdve** töltsd ki (belülről kifelé)!',
  exam: 'Az I. részben gyakori: halmazműveletek kis halmazokkal, Venn-diagram kitöltése, állítások igazságértéke, tagadás. A II. részben szöveges feladatként (pl. kérdőív, sportkörök).',
  flash: [['$A \\cap B$', 'metszet: A-ban és B-ben is'], ['$A \\cup B$', 'unió: A-ban vagy B-ben'], ['$A \\setminus B$', 'különbség: A-ban, de B-ben nem'], ['$|A \\cup B| = ?$', '$|A| + |B| - |A \\cap B|$'], ['„Minden madár repül.” tagadása', '„Van olyan madár, amelyik nem repül.”']],
  q: [
    { id: 'mat-hal-01', st: 'műveletek', d: 1, type: 'mc', q: 'Legyen $A = \\{1; 3; 5; 7\\}$ és $B = \\{3; 4; 5; 6\\}$. Melyik halmaz $A \\cap B$?', opts: ['$\\{3; 5\\}$', '$\\{1; 3; 4; 5; 6; 7\\}$', '$\\{1; 7\\}$', '$\\{4; 6\\}$'], a: 0,
      h: ['A metszet a mindkét halmazban szereplő elemek halmaza.', 'Menj végig A elemein, és nézd meg mindegyiknél: benne van-e B-ben is?'],
      steps: ['A elemei: 1, 3, 5, 7.', '1 ∈ B? Nem. 3 ∈ B? Igen. 5 ∈ B? Igen. 7 ∈ B? Nem.', '$A \\cap B = \\{3; 5\\}$.'],
      exp: 'A metszetbe azok az elemek kerülnek, amelyek **mindkét** halmazban szerepelnek: a 3 és az 5.',
      simple: 'Metszet = „közös rész”. Melyik szám van ott mindkét listában? Csak a 3 és az 5.',
      why: { 1: 'Ez az unió (minden elem, ami legalább az egyikben benne van).', 2: 'Ez az $A \\setminus B$ különbség (A-ban igen, B-ben nem).', 3: 'Ez a $B \\setminus A$ különbség.' }, pts: 2 },
    { id: 'mat-hal-02', st: 'elemszám', d: 2, type: 'num', q: 'Egy 32 fős osztályban 20-an tanulnak angolt, 15-en németet, 6-an egyiket sem. Hányan tanulják mindkét nyelvet?', a: 9,
      h: ['Először számold ki, hányan tanulnak legalább egy nyelvet!', 'Legalább egyet: 32 − 6 = 26. Most használd: $|A \\cup B| = |A| + |B| - |A \\cap B|$.'],
      steps: ['Legalább egy nyelvet tanul: $32 - 6 = 26$ fő.', '$26 = 20 + 15 - x$, ahol $x$ a mindkettőt tanulók száma.', '$26 = 35 - x$ → $x = 9$.', 'Ellenőrzés: csak angol 11, csak német 6, mindkettő 9, egyik sem 6: $11+6+9+6 = 32$ ✓'],
      exp: 'Ha összeadjuk az angolosokat és a németeseket (35), a mindkettőt tanulókat kétszer számoltuk. A valódi létszám 26, a különbség (9) pont a kétszer számolt tanulók száma.',
      simple: '20 + 15 = 35 „jelentkezés” van, de csak 26 ember tanul nyelvet. A 9 „plusz” jelentkezés azoké, akik mindkét nyelvre járnak.',
      ex: 'Hasonló: 25 fős csoport, 14 úszik, 13 fut, 4 egyiket sem. Mindkettő: $21 = 14 + 13 - x$ → $x = 6$.', pts: 3 },
    { id: 'mat-hal-03', st: 'logika', d: 2, type: 'mc', q: 'Melyik a tagadása ennek az állításnak: „Minden szám osztható 2-vel.”?', opts: ['Van olyan szám, amely nem osztható 2-vel.', 'Egyetlen szám sem osztható 2-vel.', 'Minden szám osztható 3-mal.', 'Van olyan szám, amely osztható 2-vel.'], a: 0,
      h: ['A tagadás akkor igaz, amikor az eredeti állítás hamis.', 'Mikor hamis, hogy „minden szám osztható 2-vel”? Ha akár csak egy kivétel is van.'],
      steps: ['Az eredeti állítás: „minden” típusú.', 'Ahhoz, hogy hamis legyen, elég egyetlen ellenpélda.', 'A tagadás: „Van olyan szám, amely nem osztható 2-vel.”'],
      exp: 'A „minden … igaz” állítás tagadása: „van olyan, amelyre nem igaz”. Elég egyetlen ellenpélda (pl. 3).',
      simple: 'Ha valaki azt mondja: „minden macska fekete”, elég egy fehér macskát mutatni, hogy megcáfold. A tagadás tehát: „van olyan macska, amelyik nem fekete”.',
      why: { 1: 'Ez túl erős: ez nem a tagadás, hanem egy másik (szintén hamis) állítás. A tagadáshoz elég egy kivétel.', 2: 'Ez egy teljesen másik állítás.', 3: 'Ez nem mond ellent az eredetinek.' }, pts: 2 },
    { id: 'mat-hal-04', st: 'logika', d: 1, type: 'tf', q: 'Igaz vagy hamis? „A 12 páros szám **vagy** osztható 3-mal.”', a: 0,
      h: ['A matematikai „vagy” akkor igaz, ha legalább az egyik tagja igaz.', 'Igaz-e, hogy a 12 páros? Igaz-e, hogy osztható 3-mal?'],
      steps: ['„A 12 páros” – igaz.', '„A 12 osztható 3-mal” – igaz.', 'Igaz VAGY igaz → igaz.'],
      exp: 'A „vagy” (megengedő vagy) akkor is igaz, ha mindkét tagja igaz. Itt mindkettő igaz, tehát az állítás igaz.',
      simple: 'A matekban a „vagy” nem „vagy-vagy”: nyugodtan lehet mindkettő igaz.',
      why: { 1: 'A hétköznapi nyelvben a „vagy” néha kizáró („vagy ez, vagy az, de nem mindkettő”), de a matematikában megengedő.' }, pts: 2 },
    { id: 'mat-hal-05', st: 'műveletek', d: 2, type: 'num', q: 'Az $A$ halmaz a 30-nál kisebb pozitív, 4-gyel osztható számok halmaza, a $B$ halmaz a 30-nál kisebb pozitív, 6-tal osztható számoké. Hány eleme van az $A \\cap B$ halmaznak?', a: 2,
      h: ['Írd fel mindkét halmaz elemeit!', 'A = {4; 8; 12; 16; 20; 24; 28}, B = {6; 12; 18; 24}. Melyek közösek?'],
      steps: ['A = {4; 8; 12; 16; 20; 24; 28}', 'B = {6; 12; 18; 24}', 'Közös elemek: 12 és 24 (ezek 12-vel, azaz 4 és 6 legkisebb közös többszörösével oszthatók).', '$|A \\cap B| = 2$'],
      exp: 'A metszetben a 4-gyel és 6-tal is osztható számok vannak, vagyis a 12 többszörösei: 12 és 24.',
      simple: 'Sorold fel mindkét listát, és karikázd be, ami mindkettőben ott van.', pts: 2 },
  ],
});

T.push({
  id: 'kombi', title: 'Kombinatorika (sorrendek, kiválasztások)', group: 'Gondolkodási módszerek', prio: 2, w: 2, est: 45, prereq: ['gondolkodas'],
  need: 'Összeszámlálás szorzási szabállyal; faktoriális ($n!$); sorrend számít / nem számít; binomiális együttható $\\binom{n}{k}$.',
  sum: '- Sorrend (permutáció): $n!$\n- k helyezés n emberből (sorrend számít): $n(n-1)\\cdots(n-k+1)$\n- k kiválasztása n-ből (sorrend NEM számít): $\\binom{n}{k}$\n- Ismétléses: pl. 4 jegyű PIN: $10^4$',
  lesson: `## A szorzási szabály
Ha egy döntést több lépésben hozunk, és az első lépésben $a$, a másodikban $b$ lehetőség van, akkor összesen $a \\cdot b$ lehetőség van.

:::ex Példa
3 póló és 4 nadrág: $3 \\cdot 4 = 12$ különböző öltözet.
:::

## Sorrendek: faktoriális
$n$ különböző dolog sorba rendezése: $n! = n \\cdot (n-1) \\cdot \\ldots \\cdot 2 \\cdot 1$.
- $4! = 4\\cdot3\\cdot2\\cdot1 = 24$ – négy ember 24-féle sorrendben állhat sorba.

## Számít a sorrend, vagy nem?
Ez a legfontosabb kérdés!
| Helyzet | Számít a sorrend? | Képlet |
|---|---|---|
| 10 futóból arany, ezüst, bronz | igen | $10\\cdot9\\cdot8 = 720$ |
| 10 emberből 3 fős bizottság | nem | $\\binom{10}{3} = \\frac{10\\cdot9\\cdot8}{3\\cdot2\\cdot1} = 120$ |
| 4 jegyű PIN-kód (ismétlődhet) | igen, ismétléssel | $10^4 = 10\\,000$ |

## Binomiális együttható
$$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$$
Számológépen: **nCr** gomb (pl. 10 nCr 3 = 120).

:::tip Miért osztunk k!-sal?
Ha a sorrend nem számít, minden 3 fős csoportot $3! = 6$-szor számoltunk volna (ABC, ACB, BAC…). Ezért osztunk 6-tal.
:::`,
  examples: [
    `**Feladat:** Hány háromjegyű szám készíthető az 1, 2, 3, 4, 5 számjegyekből, ha minden jegy legfeljebb egyszer szerepel?

**Megoldás:** Százasok helyére 5, tízesekére 4, egyesekére 3 lehetőség: $5\\cdot4\\cdot3 = 60$.`,
    `**Feladat:** Egy 12 fős osztályból 2 fős küldöttséget választanak. Hányféleképpen?

**Megoldás:** A sorrend nem számít: $\\binom{12}{2} = \\frac{12\\cdot11}{2} = 66$.`,
  ],
  mistakes: '- Nem gondolják végig, számít-e a sorrend.\n- Ismétléses esetben (pl. kód) faktoriálissal számolnak.\n- Kiválasztásnál elfelejtenek osztani $k!$-sal.',
  tip: 'Kérdezd meg: „Ha felcserélem a kiválasztottakat, más lesz az eredmény?” Ha igen → sorrend számít.',
  exam: 'Rövid feladatként (I. rész) és összetett feladatok részeként, sokszor valószínűségszámítással együtt.',
  flash: [['$5!$', '$120$'], ['$\\binom{6}{2}$', '$15$'], ['Mikor használunk $\\binom{n}{k}$-t?', 'Ha k elemet választunk n-ből, és a sorrend NEM számít.'], ['4 jegyű PIN-kódok száma', '$10^4 = 10\\,000$']],
  q: [
    { id: 'mat-kom-01', st: 'szorzási szabály', d: 1, type: 'num', q: 'Egy étteremben 3-féle leves, 4-féle főétel és 2-féle desszert közül lehet választani. Hányféle háromfogásos menü állítható össze (mindegyikből egyet választva)?', a: 24,
      h: ['Minden levest minden főétellel és minden desszerttel párosíthatunk.', 'Szorzási szabály: $3 \\cdot 4 \\cdot 2$'],
      steps: ['Leves: 3 lehetőség.', 'Mindegyikhez főétel: 4 lehetőség → $3\\cdot4 = 12$ pár.', 'Mindegyikhez desszert: 2 lehetőség → $12\\cdot2 = 24$.'],
      exp: 'A független választások lehetőségeinek számát összeszorozzuk: $3\\cdot4\\cdot2 = 24$.',
      simple: 'Rajzolj fát: 3 ág (leves), mindegyikből 4 (főétel), mindegyikből 2 (desszert). A fa végén 24 ág van.', pts: 2 },
    { id: 'mat-kom-02', st: 'kiválasztás', d: 2, type: 'mc', q: 'Egy 8 fős csapatból 3 embert kell kiválasztani egy feladatra (a sorrend nem számít). Hányféleképpen tehető ez meg?', opts: ['56', '336', '24', '512'], a: 0,
      h: ['A sorrend nem számít → binomiális együttható.', '$\\binom{8}{3} = \\frac{8\\cdot7\\cdot6}{3\\cdot2\\cdot1}$'],
      steps: ['Ha a sorrend számítana: $8\\cdot7\\cdot6 = 336$.', 'Minden hármast $3! = 6$-szor számoltunk.', '$336 : 6 = 56$.'],
      exp: '$\\binom{8}{3} = 56$.', simple: 'Ha Ani, Bea, Cili kerül be, mindegy, milyen sorrendben választottuk őket – ezért a sorrendes eseteket el kell osztani 6-tal.',
      why: { 1: 'Ez akkor lenne jó, ha a sorrend számítana (pl. 1., 2., 3. hely).', 2: 'Ez 4!, nincs köze a feladathoz.', 3: '$8^3$ – ez ismétléses, sorrendes eset lenne.' }, pts: 2 },
    { id: 'mat-kom-03', st: 'ismétléses', d: 2, type: 'num', q: 'Hány különböző 4 jegyű PIN-kód létezik, ha a kód 0-val is kezdődhet, és a számjegyek ismétlődhetnek?', a: 10000,
      h: ['Mindegyik helyre hány számjegy kerülhet?', 'Mind a 4 helyre 10 lehetőség: $10\\cdot10\\cdot10\\cdot10$'],
      steps: ['Minden pozícióra 10 számjegy (0–9) kerülhet.', '$10^4 = 10\\,000$'],
      exp: 'Ismétléses esetben minden helyen ugyanannyi lehetőség van: $10^4$.',
      simple: 'A kódok 0000-tól 9999-ig mennek: ez pont 10 000 szám.', pts: 2 },
    { id: 'mat-kom-04', st: 'sorrend', d: 2, type: 'num', q: 'Hányféleképpen ülhet le 5 barát egy padra (egy sorban), ha Anna és Bence mindenképpen egymás mellé szeretne ülni?', a: 48,
      h: ['Tekintsd Annát és Bencét egy „blokknak”!', 'A blokk és a másik 3 ember: 4 egység → $4!$ sorrend. A blokkon belül Anna–Bence vagy Bence–Anna.'],
      steps: ['Anna és Bence egy egységként kezelendő → 4 egység.', '4 egység sorrendje: $4! = 24$.', 'A blokkon belül 2 sorrend lehet (AB vagy BA).', 'Összesen: $24\\cdot2 = 48$.'],
      exp: 'Az „egymás mellett” feltételt úgy kezeljük, hogy a két embert összeragasztjuk: $4!\\cdot2 = 48$.',
      simple: 'Képzeld el, hogy Anna és Bence kézen fog: így egy „dupla ember” lesz belőlük. 4 „egység” 24-féleképpen ülhet le, és a kézen fogva is kétféleképpen állhatnak.', pts: 3 },
  ],
});

T.push({
  id: 'graf', title: 'Gráfok', group: 'Gondolkodási módszerek', prio: 2, w: 1, est: 30, prereq: [],
  need: 'Gráf: csúcsok és élek. Fokszám, fokszámösszeg = 2 · élek száma; teljes gráf, összefüggő gráf, fa.',
  sum: '- Fokszám: hány él indul a csúcsból.\n- Fokszámok összege = 2 · élek száma.\n- n csúcsú teljes gráf éleinek száma: $\\frac{n(n-1)}{2}$.\n- Fa: összefüggő, kört nem tartalmaz; n csúcsú fának n−1 éle van.',
  lesson: `## Mi az a gráf?
A gráf **pontokból (csúcsokból)** és őket összekötő **vonalakból (élekből)** áll. Modellezhet barátságokat, utakat, mérkőzéseket.

@@graph {"nodes":["A","B","C","D","E"],"edges":[[0,1],[0,2],[1,2],[2,3],[3,4]],"cap":"Egy 5 csúcsú, 5 élű gráf"}

## Fokszám
Egy csúcs **fokszáma** a belőle induló élek száma. A fenti gráfban: A: 2, B: 2, C: 3, D: 2, E: 1.

:::info A legfontosabb összefüggés
**A fokszámok összege mindig az élek számának kétszerese**, mert minden él két csúcs fokszámát növeli. Fenti példa: $2+2+3+2+1 = 10 = 2\\cdot5$.
Következmény: páratlan fokú csúcsból mindig páros sok van.
:::

## Fontos gráftípusok
- **Teljes gráf:** minden csúcs mindegyikkel össze van kötve. n csúcs esetén $\\frac{n(n-1)}{2}$ él (pl. körmérkőzés: mindenki mindenkivel egyszer játszik).
- **Összefüggő gráf:** bármely csúcsból bármelyikbe el lehet jutni az éleken.
- **Fa:** összefüggő és nincs benne kör. n csúcsú fának pontosan $n-1$ éle van.`,
  examples: [`**Feladat:** Egy 6 csapatos bajnokságban mindenki mindenkivel egyszer játszik. Hány mérkőzés lesz?

**Megoldás:** Teljes gráf 6 csúcson: $\\frac{6\\cdot5}{2} = 15$ mérkőzés.`],
  mistakes: '- Elfelejtik 2-vel osztani a fokszámösszeget.\n- Azt hiszik, létezhet olyan gráf, ahol a fokszámok összege páratlan – ilyen nincs!',
  tip: 'Fokszámösszeg = 2 · élszám. Ezzel ellenőrizheted, hogy egy fokszámsorozat egyáltalán lehetséges-e.',
  exam: 'Rövid feladatok: gráf rajzolása adott fokszámokkal, élszám meghatározása, „létezik-e ilyen gráf?”.',
  flash: [['Fokszámok összege = ?', 'Az élek számának kétszerese'], ['n csúcsú teljes gráf éleinek száma', '$\\frac{n(n-1)}{2}$'], ['Fa definíciója', 'Összefüggő, körmentes gráf; n csúcs esetén n−1 él']],
  q: [
    { id: 'mat-graf-01', st: 'fokszám', d: 2, type: 'tf', q: 'Igaz vagy hamis? Létezik olyan 5 csúcsú egyszerű gráf, amelynek csúcsai fokszámai: 3, 3, 2, 2, 1.', a: 1,
      h: ['Add össze a fokszámokat!', 'A fokszámok összege mindig páros (az élszám kétszerese).'],
      steps: ['Fokszámösszeg: $3+3+2+2+1 = 11$.', 'Ez páratlan, de a fokszámösszegnek páros számnak kell lennie (2 · élszám).', 'Tehát nincs ilyen gráf – az állítás hamis.'],
      exp: 'A fokszámok összege 11, ami páratlan – ilyen gráf nem létezhet, mert minden él 2-vel növeli a fokszámösszeget.',
      simple: 'Minden vonalnak két vége van. Ha megszámolod az összes vonalvéget, mindig páros számot kapsz.',
      why: { 0: 'Hiába próbálnál ilyet rajzolni, nem sikerülne: a fokszámösszeg páratlan.' }, pts: 2 },
    { id: 'mat-graf-02', st: 'teljes gráf', d: 1, type: 'num', q: 'Egy 8 fős baráti társaságban bármely két ember pontosan egyszer beszél egymással telefonon. Hány telefonbeszélgetés történik összesen?', a: 28,
      h: ['Minden pár egyszer beszél – ez egy teljes gráf élszáma.', '$\\frac{8\\cdot7}{2}$'],
      steps: ['Minden ember 7 másikkal beszél: $8\\cdot7 = 56$.', 'Így minden beszélgetést kétszer számoltunk.', '$56 : 2 = 28$.'],
      exp: '8 csúcsú teljes gráf: $\\frac{8\\cdot7}{2} = 28$ él.', simple: 'Ugyanaz, mint a kézfogás-feladat: minden párhoz egy beszélgetés tartozik.', pts: 2 },
  ],
});

// ===================== SZÁMTAN, ALGEBRA =====================
T.push({
  id: 'szamok', title: 'Számok, műveletek, törtek, oszthatóság', group: 'Számtan és algebra', prio: 1, w: 2, est: 45, prereq: [],
  need: 'Műveleti sorrend, negatív számok, törtek (bővítés, egyszerűsítés, műveletek), oszthatósági szabályok, prímszámok, lnko és lkkt, kerekítés.',
  sum: '- Műveleti sorrend: zárójel → hatvány → szorzás/osztás → összeadás/kivonás.\n- Törtek összeadása: közös nevező!\n- Törtek szorzása: számláló·számláló, nevező·nevező.\n- Törttel osztás: a reciprokkal szorzunk.\n- Prím: pontosan 2 osztója van (az 1 nem prím).',
  lesson: `## Műveleti sorrend
1. zárójelek, 2. hatványozás, 3. szorzás és osztás (balról jobbra), 4. összeadás és kivonás (balról jobbra).
- $2 + 3\\cdot4 = 14$ (nem 20!)
- $(2+3)\\cdot4 = 20$
- $-3^2 = -9$, de $(-3)^2 = 9$

## Törtek
| Művelet | Szabály | Példa |
|---|---|---|
| egyszerűsítés | számláló és nevező osztása ugyanazzal | $\\frac{6}{8} = \\frac{3}{4}$ |
| összeadás | közös nevező, aztán számlálók összege | $\\frac{1}{2}+\\frac{1}{3} = \\frac{3}{6}+\\frac{2}{6} = \\frac{5}{6}$ |
| szorzás | számláló · számláló, nevező · nevező | $\\frac{2}{3}\\cdot\\frac{3}{5} = \\frac{6}{15} = \\frac{2}{5}$ |
| osztás | szorzás a reciprokkal | $\\frac{2}{3} : \\frac{4}{5} = \\frac{2}{3}\\cdot\\frac{5}{4} = \\frac{10}{12} = \\frac{5}{6}$ |

## Oszthatóság
- 2-vel: utolsó jegy páros; 3-mal: a számjegyek összege osztható 3-mal; 4-gyel: az utolsó két jegyből álló szám osztható 4-gyel; 5-tel: 0-ra vagy 5-re végződik; 9-cel: számjegyösszeg osztható 9-cel; 10-zel: 0-ra végződik.
- **Prímszám**: pontosan két osztója van (1 és önmaga). Az első prímek: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.
- **Prímtényezős felbontás**: $60 = 2^2\\cdot3\\cdot5$.
- **Lnko** (legnagyobb közös osztó): közös prímtényezők a kisebb kitevőn. **Lkkt** (legkisebb közös többszörös): minden prímtényező a nagyobb kitevőn.

:::ex Példa
$24 = 2^3\\cdot3$, $36 = 2^2\\cdot3^2$. Lnko: $2^2\\cdot3 = 12$. Lkkt: $2^3\\cdot3^2 = 72$.
:::`,
  examples: [`**Feladat:** Számold ki: $\\frac{3}{4} - \\frac{1}{6}$.

**Megoldás:** Közös nevező: 12. $\\frac{9}{12} - \\frac{2}{12} = \\frac{7}{12}$.`, `**Feladat:** Osztható-e 3-mal a 4 572?

**Megoldás:** Számjegyösszeg: $4+5+7+2 = 18$, ami osztható 3-mal (és 9-cel is), tehát a 4 572 osztható 3-mal.`],
  mistakes: '- $-3^2$ és $(-3)^2$ összekeverése.\n- Törtek összeadásánál a nevezők összeadása.\n- Az 1-et prímnek tekintik.',
  tip: 'Lnko ≤ a kisebbik szám, lkkt ≥ a nagyobbik szám. Ha nem így jön ki, valamit elszámoltál.',
  exam: 'Az I. részben gyakoriak a rövid számolások, oszthatósági kérdések, lnko/lkkt (pl. „mikor találkoznak újra?” típusú szöveges feladatok).',
  flash: [['Mi az a prímszám?', 'Pontosan két pozitív osztója van: 1 és önmaga.'], ['Oszthatóság 3-mal', 'A számjegyek összege osztható 3-mal.'], ['Törttel osztás', 'Szorzás a reciprokkal.'], ['$(-2)^4$', '$16$'], ['$-2^4$', '$-16$']],
  q: [
    { id: 'mat-szam-01', st: 'műveleti sorrend', d: 1, type: 'num', q: 'Számold ki: $18 - 4 \\cdot 3 + 6 : 2$', a: 9,
      h: ['Először a szorzás és osztás, utána az összeadás és kivonás.', '$4\\cdot3 = 12$ és $6:2 = 3$'],
      steps: ['Szorzás: $4\\cdot3 = 12$.', 'Osztás: $6 : 2 = 3$.', 'Balról jobbra: $18 - 12 + 3 = 9$.'],
      exp: 'A műveleti sorrend miatt előbb a szorzást és az osztást végezzük el: $18 - 12 + 3 = 9$.',
      simple: 'A szorzás és osztás „erősebb” művelet, ezek előre kerülnek. Ha balról jobbra számolnál, $14\\cdot3 = 42$… – ez hibás.', mis: 'Sokan balról jobbra haladva előbb kivonnak: $(18-4)\\cdot3$ – ez nem a helyes sorrend.', pts: 2 },
    { id: 'mat-szam-02', st: 'törtek', d: 1, type: 'mc', q: 'Mennyi $\\frac{2}{3} : \\frac{4}{9}$?', opts: ['$\\frac{3}{2}$', '$\\frac{8}{27}$', '$\\frac{2}{3}$', '$\\frac{6}{9}$'], a: 0,
      h: ['Törttel úgy osztunk, hogy a reciprokával szorzunk.', '$\\frac{4}{9}$ reciproka $\\frac{9}{4}$'],
      steps: ['$\\frac{2}{3} : \\frac{4}{9} = \\frac{2}{3}\\cdot\\frac{9}{4}$', '$= \\frac{18}{12}$', 'Egyszerűsítve 6-tal: $\\frac{3}{2}$.'],
      exp: '$\\frac{2}{3}\\cdot\\frac{9}{4} = \\frac{18}{12} = \\frac{3}{2}$.', simple: 'Hányszor van meg a 4/9 a 2/3-ban? A 2/3 = 6/9, és a 4/9 ebben másfélszer van meg.',
      why: { 1: 'Ez a két tört szorzata, nem a hányadosa.', 2: 'Ez az első tört maga.', 3: 'A 6/9 a 2/3 bővített alakja, nem a hányados.' }, pts: 2 },
    { id: 'mat-szam-03', st: 'oszthatóság', d: 2, type: 'mc', q: 'Melyik szám osztható 6-tal az alábbiak közül?', opts: ['3 474', '2 345', '1 234', '4 444'], a: 0,
      h: ['6-tal az a szám osztható, amely 2-vel ÉS 3-mal is osztható.', 'Páros-e? A számjegyek összege osztható-e 3-mal?'],
      steps: ['6 = 2 · 3, és 2 és 3 relatív prímek, ezért a 6-tal oszthatósághoz mindkettő kell.', '3 474: páros ✓, számjegyösszeg $3+4+7+4 = 18$ ✓ → osztható 6-tal.', '1 234: páros, de $1+2+3+4 = 10$ ✗.', '4 444: páros, de $4\\cdot4 = 16$ ✗.'],
      exp: 'A 3 474 páros, és számjegyeinek összege (18) osztható 3-mal, ezért osztható 6-tal.', simple: 'Két ellenőrzés: páros? (2-vel osztható) és a jegyek összege osztható 3-mal? Ha mindkettő igen, 6-tal is osztható.',
      why: { 1: 'A 2 345 páratlan, ezért 2-vel sem osztható.', 2: 'Számjegyösszege 10, nem osztható 3-mal.', 3: 'Számjegyösszege 16, nem osztható 3-mal.' }, pts: 2 },
    { id: 'mat-szam-04', st: 'lkkt', d: 2, type: 'num', q: 'Egy buszjárat 12 percenként, egy villamos 18 percenként indul ugyanarról a megállóról. Reggel 7:00-kor egyszerre indultak. Hány perc múlva indulnak legközelebb egyszerre?', a: 36, unit: 'perc',
      h: ['Olyan időpont kell, amely 12-nek és 18-nak is többszöröse.', 'Ez a legkisebb közös többszörös: $[12; 18]$.'],
      steps: ['$12 = 2^2\\cdot3$, $18 = 2\\cdot3^2$.', 'Lkkt: $2^2\\cdot3^2 = 36$.', 'Ellenőrzés: busz 12, 24, **36**; villamos 18, **36** ✓', 'Tehát 36 perc múlva, 7:36-kor.'],
      exp: 'Az együttes indulás ideje 12 és 18 legkisebb közös többszöröse: 36 perc.',
      simple: 'Írd fel a busz indulásait (12, 24, 36, 48…) és a villamosét (18, 36, 54…). Az első közös szám a 36.', pts: 2 },
  ],
});

T.push({
  id: 'szazalek', title: 'Százalékszámítás és arányosság', group: 'Számtan és algebra', prio: 1, w: 3, est: 50, prereq: ['szamok'],
  need: 'Alap, százalékláb, százalékérték; százalékos növelés/csökkentés szorzóval; egyenes és fordított arányosság.',
  sum: '- Százalékérték = alap · p/100\n- p%-os növelés: · (1 + p/100); csökkentés: · (1 − p/100)\n- Változás %-ban: (új − régi) / régi · 100\n- Egyenes arányosság: hányados állandó; fordított: szorzat állandó.',
  lesson: `## Az alapfogalmak
- **Alap**: a teljes mennyiség (100%).
- **Százalékláb**: hány százalékról van szó (p%).
- **Százalékérték**: az alap p%-a.

$$\\text{százalékérték} = \\text{alap}\\cdot\\frac{p}{100}$$

:::tip Szorzóval sokkal gyorsabb!
- 20%-kal növelünk → szorozzuk **1,2**-vel.
- 15%-kal csökkentünk → szorozzuk **0,85**-tel.
- Kétszeri változás: a szorzók összeszorzódnak! 10%-os emelés, majd 10%-os csökkentés: $1{,}1\\cdot0{,}9 = 0{,}99$ → összesen 1%-os csökkenés (nem 0%!).
:::

## Hány százalékos a változás?
$$\\text{változás \\%} = \\frac{\\text{új} - \\text{régi}}{\\text{régi}}\\cdot 100$$
Mindig a **régi** (eredeti) értékhez viszonyítunk.

## Arányosság
| | Egyenes arányosság | Fordított arányosság |
|---|---|---|
| Mit jelent? | ha az egyik k-szoros, a másik is k-szoros | ha az egyik k-szoros, a másik k-ad része |
| Mi állandó? | a hányados ($y/x$) | a szorzat ($x\\cdot y$) |
| Példa | ár és mennyiség | munkások száma és a munka ideje |

@@plot {"fns":[{"f":"2*x","label":"y = 2x","lx":2.5},{"f":"6/x","label":"y = 6/x","lx":4.5}],"x":[0,6],"y":[0,8],"cap":"Egyenes arányosság (egyenes) és fordított arányosság (hiperbola)"}`,
  examples: [`**Feladat:** Egy 12 000 Ft-os cipő árát 25%-kal csökkentik. Mennyi az új ár?

**Megoldás:** Szorzó: $1 - 0{,}25 = 0{,}75$. Új ár: $12\\,000\\cdot0{,}75 = 9\\,000$ Ft.`, `**Feladat:** Egy termék árát 20%-kal emelték, így 6 000 Ft lett. Mennyi volt az eredeti ár?

**Megoldás:** Eredeti · 1,2 = 6 000 → eredeti = $6\\,000 : 1{,}2 = 5\\,000$ Ft. (Nem 6 000 · 0,8 = 4 800!)`],
  mistakes: '- A változást az új értékhez viszonyítják.\n- Visszafelé számolásnál (eredeti ár) levonják a százalékot ahelyett, hogy a szorzóval osztanának.\n- Egymás utáni százalékos változásokat összeadnak.',
  tip: 'Egy mondat, ami megment: „**Mindig az eredetihez viszonyítunk, és a változást szorzóval írjuk fel.**”',
  exam: 'Szinte minden feladatsorban szerepel: árváltozás, kedvezmény, ÁFA, statisztikai adatok százalékos változása, keverékek.',
  flash: [['20%-os növelés szorzója', '1,2'], ['35%-os csökkentés szorzója', '0,65'], ['Változás %-ban', '(új − régi) / régi · 100'], ['Fordított arányosságnál mi állandó?', 'A két mennyiség szorzata']],
  q: [
    { id: 'mat-sz-01', st: 'visszafelé', d: 2, type: 'num', q: 'Egy kabát árát 20%-kal leárazták, így 16 000 Ft-ba kerül. Mennyi volt az eredeti ára?', a: 20000, unit: 'Ft',
      h: ['A leárazott ár az eredeti ár hány százaléka?', 'Eredeti · 0,8 = 16 000'],
      steps: ['20%-os csökkentés után az ár az eredeti 80%-a: szorzó 0,8.', 'Eredeti · 0,8 = 16 000', 'Eredeti = $16\\,000 : 0{,}8 = 20\\,000$ Ft.', 'Ellenőrzés: $20\\,000\\cdot0{,}8 = 16\\,000$ ✓'],
      exp: 'A 16 000 Ft az eredeti ár 80%-a, ezért az eredeti ár $16\\,000 : 0{,}8 = 20\\,000$ Ft.',
      simple: '16 000 Ft a 80%. Akkor 10% = 2 000 Ft, és 100% = 20 000 Ft.',
      mis: 'Tipikus hiba: $16\\,000\\cdot1{,}2 = 19\\,200$. Ez rossz, mert a 20% az EREDETI árra vonatkozik, nem a 16 000-re.', pts: 3 },
    { id: 'mat-sz-02', st: 'többszöri változás', d: 2, type: 'mc', q: 'Egy részvény árfolyama hétfőn 10%-kal nőtt, kedden 10%-kal csökkent. Hogyan változott összesen a két nap alatt?', opts: ['1%-kal csökkent', 'Nem változott', '1%-kal nőtt', '20%-kal csökkent'], a: 0,
      h: ['Írd fel a két változást szorzóval!', '$1{,}1\\cdot0{,}9 = ?$'],
      steps: ['Hétfő: · 1,1; kedd: · 0,9.', 'Összesen: $1{,}1\\cdot0{,}9 = 0{,}99$.', 'A 0,99-es szorzó 1%-os csökkenést jelent.'],
      exp: 'A szorzók összeszorzódnak: $1{,}1\\cdot0{,}9 = 0{,}99$, ami 1%-os csökkenés.',
      simple: 'Legyen 100 Ft. Hétfőn +10% → 110 Ft. Kedden a 110 Ft 10%-a 11 Ft, ezt vonjuk le → 99 Ft. Kevesebb, mint az eredeti 100!',
      why: { 1: 'A második 10% egy nagyobb összegből (110-ből) számolódik, ezért többet von le, mint amennyit az első hozzáadott.', 2: 'Az ár csökkent, nem nőtt.', 3: 'A százalékokat nem lehet egyszerűen összeadni.' }, pts: 2 },
    { id: 'mat-sz-03', st: 'arányosság', d: 1, type: 'mc', q: 'Melyik esetben van **fordított** arányosság a két mennyiség között?', opts: ['Egy adott út megtételéhez szükséges idő és az autó sebessége', 'A vásárolt kenyerek száma és a fizetett összeg', 'A négyzet oldala és a kerülete', 'A megtett út és az idő állandó sebességnél'], a: 0,
      h: ['Fordított arányosság: ha az egyik kétszeresére nő, a másik felére csökken.', 'Ha kétszer olyan gyorsan mész, mennyi idő alatt érsz oda?'],
      steps: ['Sebesség kétszeres → idő fele: fordított arányosság (sebesség · idő = út, állandó).', 'Kenyér száma kétszeres → ár kétszeres: egyenes.', 'Oldal kétszeres → kerület kétszeres: egyenes.', 'Idő kétszeres → út kétszeres: egyenes.'],
      exp: 'Adott útnál a sebesség és az idő szorzata (az út) állandó – ez a fordított arányosság.',
      simple: 'Ha gyorsabban mész, hamarabb odaérsz. Az egyik nő, a másik csökken – fordított arányosság.',
      why: { 1: 'Kétszer annyi kenyér kétszer annyiba kerül: egyenes arányosság.', 2: 'K = 4a, a kerület egyenesen arányos az oldallal.', 3: 's = v·t, az út egyenesen arányos az idővel.' }, pts: 2 },
    { id: 'mat-sz-04', st: 'százalékérték', d: 1, type: 'num', q: 'Egy 28 fős osztály 25%-a szemüveges. Hány tanuló szemüveges?', a: 7, unit: 'fő',
      h: ['25% = egynegyed.', '$28\\cdot0{,}25$'],
      steps: ['25% tizedestörtként 0,25 (vagy törtként 1/4).', '$28\\cdot0{,}25 = 7$'],
      exp: 'A 28 negyede 7.', simple: 'A 25% azt jelenti, hogy minden negyedik ember. 28 embernek a negyede 7.', pts: 2 },
  ],
});

T.push({
  id: 'hatvany', title: 'Hatványok, gyökök, normálalak, logaritmus', group: 'Számtan és algebra', prio: 2, w: 2, est: 50, prereq: ['szamok'],
  need: 'Hatványozás azonosságai, negatív és nulla kitevő, négyzetgyök, normálalak, a logaritmus definíciója.',
  sum: '- $a^m a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$\n- $a^0 = 1$, $a^{-n} = \\frac{1}{a^n}$\n- $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$\n- Normálalak: $a\\cdot10^k$, $1 \\le a < 10$\n- $\\log_a b = c \\iff a^c = b$',
  lesson: `## Hatványozás
$a^n$ azt jelenti: $n$ darab $a$ összeszorozva. $2^5 = 2\\cdot2\\cdot2\\cdot2\\cdot2 = 32$.

| Azonosság | Példa |
|---|---|
| $a^m\\cdot a^n = a^{m+n}$ | $2^3\\cdot2^4 = 2^7$ |
| $a^m : a^n = a^{m-n}$ | $5^6 : 5^2 = 5^4$ |
| $(a^m)^n = a^{m\\cdot n}$ | $(3^2)^3 = 3^6$ |
| $(ab)^n = a^n b^n$ | $(2\\cdot5)^3 = 2^3\\cdot5^3$ |
| $a^0 = 1$ ($a \\neq 0$) | $7^0 = 1$ |
| $a^{-n} = \\frac{1}{a^n}$ | $2^{-3} = \\frac{1}{8}$ |

## Négyzetgyök
$\\sqrt{a}$ az a **nemnegatív** szám, amelynek négyzete $a$. $\\sqrt{49} = 7$. Negatív számnak nincs valós négyzetgyöke.
- $\\sqrt{a\\cdot b} = \\sqrt{a}\\cdot\\sqrt{b}$, pl. $\\sqrt{50} = \\sqrt{25\\cdot2} = 5\\sqrt{2}$.
- **Vigyázat:** $\\sqrt{a+b} \\neq \\sqrt{a}+\\sqrt{b}$!

## Normálalak
Nagyon nagy vagy kicsi számokat írunk így: $a\\cdot10^k$, ahol $1 \\le a < 10$.
- $340\\,000 = 3{,}4\\cdot10^5$
- $0{,}00052 = 5{,}2\\cdot10^{-4}$

## Logaritmus
$$\\log_a b = c \\quad\\Longleftrightarrow\\quad a^c = b$$
A logaritmus az a **kitevő**, amire az alapot emelni kell. $\\log_2 8 = 3$, mert $2^3 = 8$. $\\lg 1000 = 3$ (a $\\lg$ a 10-es alapú logaritmus).

:::tip Exponenciális egyenlet
$2^x = 50$ → $x = \\log_2 50 = \\frac{\\lg 50}{\\lg 2} \\approx 5{,}64$. (Számológépen: log 50 ÷ log 2.)
:::`,
  examples: [`**Feladat:** Írd fel egyetlen hatványként: $\\frac{3^5\\cdot3^2}{3^4}$.

**Megoldás:** $3^{5+2-4} = 3^3 = 27$.`, `**Feladat:** Oldd meg: $3^x = 81$.

**Megoldás:** $81 = 3^4$, ezért $x = 4$.`],
  mistakes: '- Szorzásnál a kitevőket összeszorozzák (helyesen: összeadják).\n- $2^{-3}$-at negatív számnak gondolják (valójában 1/8).\n- $\\sqrt{9+16}$-ot $3+4$-nek számolják (helyesen 5).',
  tip: 'A logaritmus egy kérdés: „Hányadik hatvány?” Mondd ki hangosan: „log 2 alapon 8 = ahányadik hatványra a 2-t emelve 8-at kapok.”',
  exam: 'Rövid feladatokban: azonosságok, normálalak, egyszerű logaritmus; szöveges feladatban exponenciális növekedés/csökkenés (pl. baktériumszám, radioaktív bomlás).',
  flash: [['$a^m\\cdot a^n$', '$a^{m+n}$'], ['$a^{-2}$', '$\\frac{1}{a^2}$'], ['$a^0$', '1 (ha $a \\neq 0$)'], ['$\\log_3 81$', '4'], ['$0{,}0007$ normálalakban', '$7\\cdot10^{-4}$']],
  q: [
    { id: 'mat-hat-01', st: 'azonosságok', d: 1, type: 'mc', q: 'Mennyi $2^{-2}$?', opts: ['$\\frac{1}{4}$', '$-4$', '$-\\frac{1}{4}$', '$4$'], a: 0,
      h: ['A negatív kitevő a reciprokot jelenti.', '$a^{-n} = \\frac{1}{a^n}$'],
      steps: ['$2^{-2} = \\frac{1}{2^2}$', '$= \\frac{1}{4}$'],
      exp: 'Negatív kitevő: $2^{-2} = \\frac{1}{2^2} = \\frac{1}{4}$ – a szám pozitív marad!',
      simple: 'A kitevő csökkentésekor mindig 2-vel osztunk: $2^2 = 4$, $2^1 = 2$, $2^0 = 1$, $2^{-1} = \\frac{1}{2}$, $2^{-2} = \\frac{1}{4}$.',
      why: { 1: 'A negatív kitevő nem teszi negatívvá a számot.', 2: 'A negatív kitevő reciprokot jelent, nem negatív előjelet.', 3: 'Ez $2^2$.' }, pts: 2 },
    { id: 'mat-hat-02', st: 'gyök', d: 2, type: 'num', q: 'Számold ki: $\\sqrt{2}\\cdot\\sqrt{18}$', a: 6,
      h: ['$\\sqrt{a}\\cdot\\sqrt{b} = \\sqrt{a\\cdot b}$', '$\\sqrt{2\\cdot18} = \\sqrt{36}$'],
      steps: ['$\\sqrt{2}\\cdot\\sqrt{18} = \\sqrt{2\\cdot18}$', '$= \\sqrt{36} = 6$'],
      exp: 'A gyökök szorzata a szorzat gyöke: $\\sqrt{36} = 6$.', simple: 'Két gyököt összeszorozhatsz egy gyökjel alatt. A 36 szép négyzetszám!', pts: 2 },
    { id: 'mat-hat-03', st: 'exponenciális egyenlet', d: 2, type: 'num', q: 'Oldd meg: $5^{x-1} = 125$. Mennyi $x$?', a: 4,
      h: ['Írd fel a 125-öt 5 hatványaként!', '$125 = 5^3$, tehát $x - 1 = 3$.'],
      steps: ['$125 = 5^3$', '$5^{x-1} = 5^3$', 'Azonos alapú hatványok egyenlők → kitevők egyenlők: $x - 1 = 3$', '$x = 4$', 'Ellenőrzés: $5^{3} = 125$ ✓'],
      exp: 'Mindkét oldalt 5 hatványaként írjuk fel, így a kitevők egyenlők: $x = 4$.',
      simple: 'Kérdezd meg: az 5-öt hányadik hatványra kell emelni, hogy 125 legyen? A 3-ra. Akkor $x-1 = 3$.', pts: 2 },
    { id: 'mat-hat-04', st: 'normálalak', d: 1, type: 'mc', q: 'A Föld és a Nap közepes távolsága kb. 150 000 000 km. Melyik a normálalakja?', opts: ['$1{,}5\\cdot10^8$', '$15\\cdot10^7$', '$1{,}5\\cdot10^9$', '$150\\cdot10^6$'], a: 0,
      h: ['Normálalakban az első tényező 1 és 10 közötti.', 'Hány helyiértékkel kell balra tolni a tizedesvesszőt, hogy 1,5 legyen?'],
      steps: ['150 000 000 = 1,5 · 100 000 000', '100 000 000 = $10^8$ (8 nulla)', 'Tehát $1{,}5\\cdot10^8$.'],
      exp: '$150\\,000\\,000 = 1{,}5\\cdot10^8$, mert a tizedesvesszőt 8 helyiértékkel toltuk balra.',
      simple: 'Számold meg, hány számjegy van az első jegy után: 1|50 000 000 → 8 számjegy → $10^8$.',
      why: { 1: 'Értékben helyes, de nem normálalak: az első tényezőnek 10-nél kisebbnek kell lennie.', 2: 'Ez tízszer nagyobb (1,5 milliárd).', 3: 'Értékben helyes, de nem normálalak.' }, pts: 2 },
  ],
});

T.push({
  id: 'algebra', title: 'Algebrai kifejezések, nevezetes azonosságok', group: 'Számtan és algebra', prio: 1, w: 2, est: 45, prereq: ['szamok'],
  need: 'Összevonás, zárójelbontás, kiemelés, nevezetes azonosságok, szorzattá alakítás, algebrai törtek egyszerűsítése.',
  sum: '- $(a+b)^2 = a^2 + 2ab + b^2$\n- $(a-b)^2 = a^2 - 2ab + b^2$\n- $(a+b)(a-b) = a^2 - b^2$\n- Kiemelés: $6x + 9 = 3(2x + 3)$',
  lesson: `## Összevonás
Csak az **egynemű** tagok vonhatók össze (ugyanaz a betű, ugyanazon a hatványon): $3x + 5x = 8x$, de $3x + 5x^2$ nem vonható össze.

## Zárójelbontás
- $a(b + c) = ab + ac$
- $-(x - 3) = -x + 3$ (a mínusz minden tag előjelét megfordítja!)
- $(a+b)(c+d) = ac + ad + bc + bd$ – „mindent mindennel”.

## Nevezetes azonosságok
| Azonosság | Példa |
|---|---|
| $(a+b)^2 = a^2 + 2ab + b^2$ | $(x+3)^2 = x^2 + 6x + 9$ |
| $(a-b)^2 = a^2 - 2ab + b^2$ | $(2x-1)^2 = 4x^2 - 4x + 1$ |
| $(a+b)(a-b) = a^2 - b^2$ | $(x+5)(x-5) = x^2 - 25$ |

## Szorzattá alakítás
1. **Kiemelés:** $4x^2 - 6x = 2x(2x - 3)$
2. **Azonosság visszafelé:** $x^2 - 9 = (x+3)(x-3)$; $x^2 + 10x + 25 = (x+5)^2$

:::tip Miért jó a szorzattá alakítás?
Mert egy szorzat akkor nulla, ha valamelyik tényezője nulla – így könnyen megoldható egyenlet lesz belőle, és algebrai törteket is egyszerűsíthetünk vele.
:::`,
  examples: [`**Feladat:** Egyszerűsítsd: $\\frac{x^2 - 4}{x + 2}$ ($x \\neq -2$).

**Megoldás:** $x^2 - 4 = (x+2)(x-2)$, így $\\frac{(x+2)(x-2)}{x+2} = x - 2$.`, `**Feladat:** Bontsd fel: $(3x - 2)^2$.

**Megoldás:** $(3x)^2 - 2\\cdot3x\\cdot2 + 2^2 = 9x^2 - 12x + 4$.`],
  mistakes: '- $(a+b)^2 = a^2 + b^2$ – kimarad a $2ab$!\n- Mínuszjeles zárójel felbontásánál csak az első tag előjelét fordítják meg.\n- Összegből „egyszerűsítenek”: $\\frac{x+3}{3} \\neq x$.',
  tip: 'Ellenőrzés behelyettesítéssel: írj x helyére egy egyszerű számot (pl. 2) mindkét alakba – ha nem egyenlő az eredmény, hiba van.',
  exam: 'Rövid feladatokban: kifejezés egyszerűsítése, szorzattá alakítás. Összetett feladatokban az egyenletmegoldás része.',
  flash: [['$(a+b)^2$', '$a^2 + 2ab + b^2$'], ['$(a-b)^2$', '$a^2 - 2ab + b^2$'], ['$a^2 - b^2$', '$(a+b)(a-b)$'], ['$x^2 - 49$ szorzat alakja', '$(x+7)(x-7)$']],
  q: [
    { id: 'mat-alg-01', st: 'azonosság', d: 1, type: 'mc', q: 'Melyik kifejezés egyenlő $(x - 4)^2$-nel?', opts: ['$x^2 - 8x + 16$', '$x^2 - 16$', '$x^2 + 16$', '$x^2 - 4x + 16$'], a: 0,
      h: ['$(a-b)^2 = a^2 - 2ab + b^2$', 'Itt $a = x$, $b = 4$. Mennyi $2ab$?'],
      steps: ['$a = x$, $b = 4$', '$a^2 = x^2$, $2ab = 8x$, $b^2 = 16$', '$(x-4)^2 = x^2 - 8x + 16$'],
      exp: 'A különbség négyzete: első tag négyzete, mínusz a kétszeres szorzat, plusz a második tag négyzete.',
      simple: '$(x-4)^2 = (x-4)(x-4)$. Szorozz ki mindent mindennel: $x\\cdot x - 4x - 4x + 16$.',
      why: { 1: 'Ez $(x+4)(x-4)$ lenne, kimaradt a középső tag.', 2: 'Kimaradt a középső tag, és az előjel sem stimmel.', 3: 'A középső tag $2\\cdot x\\cdot4 = 8x$, nem $4x$.' }, pts: 2 },
    { id: 'mat-alg-02', st: 'kiemelés', d: 1, type: 'mc', q: 'Alakítsd szorzattá: $6x^2 + 9x$', opts: ['$3x(2x + 3)$', '$3(2x^2 + 3)$', '$x(6x + 9x)$', '$9x(x + 1)$'], a: 0,
      h: ['Keresd meg a legnagyobb közös tényezőt mindkét tagban!', 'A 6 és 9 közös osztója 3, és mindkét tagban van $x$.'],
      steps: ['Közös tényező: $3x$.', '$6x^2 : 3x = 2x$, $9x : 3x = 3$.', '$6x^2 + 9x = 3x(2x + 3)$.', 'Ellenőrzés: $3x\\cdot2x + 3x\\cdot3 = 6x^2 + 9x$ ✓'],
      exp: 'A legnagyobb közös tényezőt ($3x$) kiemeljük: $3x(2x+3)$.',
      simple: 'Kiemelés = „kivesszük a közös részt a zárójel elé”. Ami mindkét tagban benne van: a 3 és az x.',
      why: { 1: 'Visszaszorozva $6x^2 + 9$ jönne ki – az x hiányzik a második tagból.', 2: 'Visszaszorozva $6x^2 + 9x^2$ lenne.', 3: 'Visszaszorozva $9x^2 + 9x$ lenne.' }, pts: 2 },
    { id: 'mat-alg-03', st: 'egyszerűsítés', d: 2, type: 'mc', q: 'Egyszerűsítsd: $\\frac{x^2 - 9}{x^2 + 3x}$ (ahol $x \\neq 0$ és $x \\neq -3$)', opts: ['$\\frac{x - 3}{x}$', '$\\frac{-9}{3x}$', '$\\frac{x-3}{3}$', '$-3$'], a: 0,
      h: ['Alakítsd szorzattá a számlálót és a nevezőt is!', 'Számláló: $(x+3)(x-3)$, nevező: $x(x+3)$.'],
      steps: ['$x^2 - 9 = (x+3)(x-3)$', '$x^2 + 3x = x(x+3)$', 'Egyszerűsítés $(x+3)$-mal: $\\frac{x-3}{x}$'],
      exp: 'Csak szorzat tényezőivel lehet egyszerűsíteni; szorzattá alakítás után az $(x+3)$ kiesik.',
      simple: 'Algebrai törtnél ugyanúgy egyszerűsítünk, mint számoknál: csak közös **tényezővel**. Ezért előbb szorzattá alakítunk.',
      why: { 1: 'Tagokból nem lehet egyszerűsíteni ($x^2$-et nem lehet „kihúzni”).', 2: 'A nevezőben $x$ marad, nem 3.', 3: 'Ez szabálytalan „kiejtés” eredménye.' }, pts: 3 },
  ],
});

T.push({
  id: 'egyenlet', title: 'Egyenletek, egyenlőtlenségek, egyenletrendszerek, szöveges feladatok', group: 'Számtan és algebra', prio: 1, w: 3, est: 60, prereq: ['algebra'],
  need: 'Mérlegelv, elsőfokú egyenlet és egyenlőtlenség megoldása, ellenőrzés; két ismeretlenes egyenletrendszer (behelyettesítés, egyenlő együtthatók); szöveges feladat felírása egyenletként.',
  sum: '- Mérlegelv: mindkét oldalon ugyanazt a műveletet végezzük.\n- Negatív számmal szorzás/osztás → a reláció megfordul.\n- Egyenletrendszer: behelyettesítő vagy egyenlő együtthatók módszere.\n- Szöveges feladat: ismeretlen kijelölése → egyenlet → megoldás → ellenőrzés a szövegben → szöveges válasz.',
  lesson: `## Mérlegelv
Az egyenlet olyan, mint egy egyensúlyban lévő mérleg. Ha mindkét oldalon **ugyanazt** tesszük, egyensúlyban marad.

:::ex Példa: $3x + 5 = 20$
1. $-5$ mindkét oldalon: $3x = 15$
2. $:3$ mindkét oldalon: $x = 5$
3. Ellenőrzés: $3\\cdot5 + 5 = 20$ ✓
:::

## Egyenlőtlenségek
Ugyanúgy oldjuk meg, mint az egyenletet, **egy kivétellel**: ha negatív számmal szorzunk vagy osztunk, a relációs jel **megfordul**.
- $-2x > 6$ → $x < -3$

@@numline {"from":-6,"to":2,"iv":[null,-3,false,false],"cap":"Az x < −3 megoldáshalmaz a számegyenesen (üres karika: a −3 nem megoldás)"}

## Egyenletrendszerek
:::ex $x + y = 10$ és $x - y = 4$
**Egyenlő együtthatók:** összeadva a két egyenletet: $2x = 14$ → $x = 7$, és $y = 10 - 7 = 3$.
**Behelyettesítés:** az elsőből $y = 10 - x$; a másodikba: $x - (10 - x) = 4$ → $2x = 14$ → $x = 7$.
:::

## Szöveges feladatok – 5 lépés
1. Jelöld ki az ismeretlent („Legyen x a …”).
2. Írd fel az egyenletet a szöveg alapján.
3. Oldd meg.
4. **Ellenőrizd a szöveg alapján** (nem csak az egyenletbe helyettesítve).
5. Válaszolj szövegesen.

:::tip Részpontok
Az érettségin az ismeretlen jelöléséért, a helyes egyenletért és az ellenőrzésért is jár pont – akkor is, ha elszámolod a végét!
:::`,
  examples: [`**Feladat:** Egy apa 3-szor annyi idős, mint a fia. 10 év múlva csak kétszer annyi idős lesz. Hány évesek most?

**Megoldás:** Legyen a fiú $x$ éves, az apa $3x$. 10 év múlva: $3x + 10 = 2(x + 10)$ → $3x + 10 = 2x + 20$ → $x = 10$. A fiú 10, az apa 30 éves. Ellenőrzés: 10 év múlva 20 és 40 – valóban kétszeres ✓.`, `**Feladat:** Oldd meg: $\\frac{x}{2} + \\frac{x}{3} = 10$.

**Megoldás:** Szorozzunk 6-tal: $3x + 2x = 60$ → $5x = 60$ → $x = 12$.`],
  mistakes: '- A zárójel előtti mínusz elfelejtése.\n- Negatív számmal osztva nem fordítják meg a relációt.\n- Szöveges feladatnál hiányzik a szöveges válasz vagy az ellenőrzés.\n- Törtes egyenletnél nem minden tagot szoroznak meg.',
  tip: 'Mindig ellenőrizz! Az ellenőrzés az érettségin pontot ér, és kiszűri a számolási hibát.',
  exam: 'Minden feladatsorban: rövid egyenletek az I. részben, szöveges feladatok és egyenletrendszerek a II. részben.',
  flash: [['Mikor fordul meg a reláció?', 'Negatív számmal való szorzáskor/osztáskor.'], ['Szöveges feladat lépései', 'ismeretlen → egyenlet → megoldás → ellenőrzés a szövegben → válasz'], ['Egyenletrendszer két módszere', 'behelyettesítő és egyenlő együtthatók módszere']],
  q: [
    { id: 'mat-egy-01', st: 'elsőfokú', d: 1, type: 'num', q: 'Oldd meg: $5(x - 2) = 2x + 11$. Mennyi $x$?', a: 7,
      h: ['Először bontsd fel a zárójelet!', '$5x - 10 = 2x + 11$'],
      steps: ['Zárójelbontás: $5x - 10 = 2x + 11$', '$-2x$: $3x - 10 = 11$', '$+10$: $3x = 21$', '$:3$: $x = 7$', 'Ellenőrzés: $5\\cdot(7-2) = 25$ és $2\\cdot7 + 11 = 25$ ✓'],
      exp: 'Zárójelbontás és mérlegelv: $x = 7$.', simple: 'Szorozd be a zárójelet (5-tel mindkét tagot), aztán gyűjtsd az x-eket balra, a számokat jobbra.',
      mis: 'Gyakori hiba: $5(x-2) = 5x - 2$. A szorzás a zárójel MINDEN tagjára vonatkozik!', pts: 2 },
    { id: 'mat-egy-02', st: 'szöveges', d: 2, type: 'num', q: 'Egy mozijegy 2 400 Ft, egy diákjegy 1 600 Ft. Egy csoport 15 jegyet vett összesen 28 000 Ft-ért. Hány diákjegyet vettek?', a: 10, unit: 'db',
      h: ['Legyen x a diákjegyek száma. Ekkor a teljes árú jegyek száma 15 − x.', '$1600x + 2400(15 - x) = 28000$'],
      steps: ['Legyen $x$ a diákjegyek száma, ekkor $15 - x$ teljes árú jegy van.', 'Egyenlet: $1600x + 2400(15 - x) = 28\\,000$', '$1600x + 36\\,000 - 2400x = 28\\,000$', '$-800x = -8\\,000$ → $x = 10$', 'Ellenőrzés: 10 diákjegy (16 000 Ft) + 5 teljes jegy (12 000 Ft) = 28 000 Ft ✓', 'Válasz: 10 diákjegyet vettek.'],
      exp: '10 diákjegy és 5 teljes árú jegy: $16\\,000 + 12\\,000 = 28\\,000$ Ft.',
      simple: 'Ha mind a 15 jegy teljes árú lenne, 36 000 Ft lenne. Minden diákjegy 800 Ft-tal olcsóbb. 8 000 Ft-tal fizettek kevesebbet → 8 000 : 800 = 10 diákjegy.', pts: 4 },
    { id: 'mat-egy-03', st: 'egyenlőtlenség', d: 2, type: 'mc', q: 'Mi a $3 - 2x \\ge 9$ egyenlőtlenség megoldáshalmaza?', opts: ['$x \\le -3$', '$x \\ge -3$', '$x \\le 3$', '$x \\ge 6$'], a: 0,
      h: ['Vonj ki 3-at mindkét oldalból!', '$-2x \\ge 6$ – most negatív számmal osztasz!'],
      steps: ['$3 - 2x \\ge 9$ → $-2x \\ge 6$', 'Osztás $-2$-vel → **a reláció megfordul**: $x \\le -3$'],
      exp: 'Negatív számmal osztva a relációs jel megfordul: $x \\le -3$.',
      simple: 'Próbáld ki: $x = -5$ esetén $3 + 10 = 13 \\ge 9$ ✓; $x = 0$ esetén $3 \\ge 9$ ✗. Tehát a kicsi (negatív) számok a jók.',
      why: { 1: 'Elfelejtetted megfordítani a relációt a negatív számmal való osztáskor.', 2: 'Előjelhiba: a $-2x \\ge 6$-ból $x \\le -3$ következik.', 3: 'Ez nem jön ki semmilyen helyes átalakításból.' }, pts: 2 },
    { id: 'mat-egy-04', st: 'egyenletrendszer', d: 2, type: 'num', q: 'Egy kávé és két kifli 1 100 Ft, két kávé és egy kifli 1 600 Ft. Mennyibe kerül egy kávé?', a: 700, unit: 'Ft',
      h: ['Legyen k a kávé, f a kifli ára. $k + 2f = 1100$ és $2k + f = 1600$.', 'Add össze a két egyenletet: $3k + 3f = 2700$ → $k + f = 900$.'],
      steps: ['$k + 2f = 1100$, $2k + f = 1600$', 'Összeadva: $3k + 3f = 2700$ → $k + f = 900$', 'Az elsőből kivonva: $f = 1100 - 900 = 200$', '$k = 900 - 200 = 700$', 'Ellenőrzés: $700 + 400 = 1100$ ✓; $1400 + 200 = 1600$ ✓'],
      exp: 'Az egyenletrendszer megoldása: kávé 700 Ft, kifli 200 Ft.', simple: 'Ha a két rendelést összeadod, 3 kávé és 3 kifli 2 700 Ft, vagyis 1 kávé + 1 kifli 900 Ft. Az első rendelésben ehhez képest +1 kifli van → a kifli 200 Ft.', pts: 3 },
  ],
});

T.push({
  id: 'masodfoku', title: 'Másodfokú egyenletek', group: 'Számtan és algebra', prio: 1, w: 2, est: 50, prereq: ['egyenlet', 'algebra'],
  need: 'A másodfokú egyenlet általános alakja, a megoldóképlet, a diszkrimináns, a gyöktényezős alak és a Viète-formulák.',
  sum: '- $ax^2 + bx + c = 0$, $a \\neq 0$\n- $x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$\n- $D = b^2 - 4ac$: D > 0 → 2 gyök; D = 0 → 1; D < 0 → nincs valós gyök\n- Gyöktényezős alak: $a(x - x_1)(x - x_2)$\n- $x_1 + x_2 = -\\frac{b}{a}$, $x_1 x_2 = \\frac{c}{a}$',
  lesson: `## Általános alak
$$ax^2 + bx + c = 0 \\quad (a \\neq 0)$$
Előbb mindig **0-ra rendezünk**, és leolvassuk $a$-t, $b$-t, $c$-t (előjelükkel együtt!).

## Megoldóképlet
$$x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$
Ez megtalálható a függvénytáblában is – de érdemes fejből tudni.

:::ex Példa: $x^2 - 5x + 6 = 0$
$a = 1$, $b = -5$, $c = 6$. $D = 25 - 24 = 1$.
$x_{1,2} = \\frac{5 \\pm 1}{2}$ → $x_1 = 3$, $x_2 = 2$.
Ellenőrzés: $9 - 15 + 6 = 0$ ✓, $4 - 10 + 6 = 0$ ✓
:::

## Speciális esetek (gyorsabban!)
- **Nincs elsőfokú tag** ($b = 0$): $x^2 - 16 = 0$ → $x^2 = 16$ → $x = \\pm 4$.
- **Nincs konstans** ($c = 0$): $x^2 - 7x = 0$ → $x(x - 7) = 0$ → $x = 0$ vagy $x = 7$.

## Diszkrimináns
A gyökjel alatti kifejezés, $D = b^2 - 4ac$ megmondja, hány megoldás van.

@@plot {"fns":[{"f":"x^2-2*x-3","label":"D>0","lx":3.4},{"f":"x^2-2*x+1","label":"D=0","lx":2.6},{"f":"x^2-2*x+3","label":"D<0","lx":-0.6}],"x":[-3,5],"y":[-5,8],"cap":"A parabola 2, 1 vagy 0 pontban metszi az x tengelyt"}

## Viète-formulák
$x_1 + x_2 = -\\frac{b}{a}$ és $x_1\\cdot x_2 = \\frac{c}{a}$ – ellenőrzésre kiváló!`,
  examples: [`**Feladat:** Oldd meg: $2x^2 + 3x - 2 = 0$.

**Megoldás:** $D = 9 + 16 = 25$, $\\sqrt{D} = 5$. $x_{1,2} = \\frac{-3 \\pm 5}{4}$ → $x_1 = \\frac{1}{2}$, $x_2 = -2$.`, `**Feladat:** Egy téglalap egyik oldala 3 cm-rel hosszabb a másiknál, területe 40 cm². Mekkorák az oldalai?

**Megoldás:** $x(x+3) = 40$ → $x^2 + 3x - 40 = 0$ → $x = 5$ vagy $x = -8$. A hossz nem lehet negatív, ezért az oldalak 5 cm és 8 cm.`],
  mistakes: '- Nem rendezik 0-ra az egyenletet a megoldóképlet előtt.\n- $b$ előjelét elrontják ($-b$ ha $b = -5$, akkor $+5$).\n- $x^2 = 16$-nál elfelejtik a negatív gyököt.\n- Szöveges feladatban nem dobják el a nem értelmes (pl. negatív hosszúságú) gyököt.',
  tip: 'Mindig ellenőrizd a gyököket visszahelyettesítéssel vagy a Viète-formulákkal.',
  exam: 'Rövid feladatban egyenletmegoldás, összetett feladatban szöveges probléma (terület, sebesség) vagy függvényhez kapcsolva (zérushely).',
  flash: [['Megoldóképlet', '$x_{1,2} = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$'], ['Diszkrimináns', '$D = b^2 - 4ac$'], ['$D < 0$ jelentése', 'nincs valós megoldás'], ['$x_1 + x_2$', '$-\\frac{b}{a}$']],
  q: [
    { id: 'mat-mf-01', st: 'hiányos', d: 1, type: 'mc', q: 'Oldd meg a $3x^2 = 27$ egyenletet!', opts: ['$x = 3$ vagy $x = -3$', '$x = 3$', '$x = 9$', '$x = 9$ vagy $x = -9$'], a: 0,
      h: ['Oszd el mindkét oldalt 3-mal!', '$x^2 = 9$ – melyik számok négyzete 9?'],
      steps: ['$3x^2 = 27$ → $x^2 = 9$', 'Két szám négyzete 9: a 3 és a −3.', '$x = 3$ vagy $x = -3$'],
      exp: '$x^2 = 9$-nek két megoldása van: $\\pm3$, mert $(-3)^2 = 9$ is igaz.',
      simple: 'A négyzetre emelés „elnyeli” az előjelet: $3^2$ és $(-3)^2$ is 9. Ezért visszafelé két megoldás van.',
      why: { 1: 'Hiányzik a negatív megoldás: $(-3)^2 = 9$ is igaz.', 2: '$9^2 = 81$, nem 9.', 3: 'Előbb el kell osztani 3-mal, és a 9 nem $x$, hanem $x^2$.' }, pts: 2 },
    { id: 'mat-mf-02', st: 'megoldóképlet', d: 2, type: 'num', q: 'Oldd meg: $x^2 + 2x - 15 = 0$. Add meg a **kisebbik** gyököt!', a: -5,
      h: ['$a = 1$, $b = 2$, $c = -15$', '$D = 4 + 60 = 64$, $\\sqrt{D} = 8$'],
      steps: ['$D = 2^2 - 4\\cdot1\\cdot(-15) = 4 + 60 = 64$', '$x_{1,2} = \\frac{-2 \\pm 8}{2}$', '$x_1 = 3$, $x_2 = -5$', 'Kisebbik: $-5$'],
      exp: 'A gyökök 3 és −5, a kisebbik −5.', simple: 'Keress két számot, amelyek szorzata −15, összege −2 (Viète): ezek a −5 és a 3. Tehát $(x+5)(x-3) = 0$.', pts: 2 },
    { id: 'mat-mf-03', st: 'szöveges', d: 3, type: 'num', q: 'Egy téglalap alakú kert egyik oldala 4 m-rel hosszabb a másiknál. A kert területe 96 m². Hány méter a rövidebb oldal?', a: 8, unit: 'm',
      h: ['Legyen a rövidebb oldal x, a hosszabb x + 4.', '$x(x+4) = 96$ → $x^2 + 4x - 96 = 0$'],
      steps: ['Legyen a rövidebb oldal $x$ m, a hosszabb $x + 4$ m.', 'Terület: $x(x+4) = 96$', '$x^2 + 4x - 96 = 0$', '$D = 16 + 384 = 400$, $\\sqrt{D} = 20$', '$x = \\frac{-4 \\pm 20}{2}$ → $x = 8$ vagy $x = -12$', 'Hosszúság nem lehet negatív → $x = 8$ m.', 'Ellenőrzés: $8\\cdot12 = 96$ ✓'],
      exp: 'A rövidebb oldal 8 m, a hosszabb 12 m.', simple: 'Melyik két szám szorzata 96, ha az egyik 4-gyel nagyobb? Próbálgatással is kijön: 8 és 12.', pts: 4 },
  ],
});

T.push({
  id: 'fuggveny', title: 'Függvények és grafikonjaik', group: 'Függvények, sorozatok', prio: 1, w: 3, est: 60, prereq: ['egyenlet'],
  need: 'Függvény, értelmezési tartomány, értékkészlet; lineáris, másodfokú, abszolútérték-, gyök-, exponenciális és logaritmusfüggvény; zérushely, szélsőérték, monotonitás, transzformációk; grafikon leolvasása.',
  sum: '- Lineáris: $f(x) = mx + b$ (m: meredekség, b: tengelymetszet)\n- Másodfokú: $f(x) = a(x - u)^2 + v$, csúcs: $(u; v)$\n- $|x|$: V alak; $\\sqrt{x}$: csak $x \\ge 0$\n- Eltolás: $f(x - u) + v$ → u-val jobbra, v-vel fel',
  lesson: `## Mi a függvény?
A függvény egy **hozzárendelés**: minden bemenethez (x) pontosan **egy** kimenetet (f(x)) rendel.
- **Értelmezési tartomány**: mely x-ekre értelmezett.
- **Értékkészlet**: milyen értékeket vesz fel.
- **Zérushely**: ahol $f(x) = 0$ (a grafikon metszi az x tengelyt).

## Lineáris függvény: $f(x) = mx + b$
- $m$ a **meredekség**: ha x 1-gyel nő, y m-mel változik. $m > 0$ → növekvő, $m < 0$ → csökkenő.
- $b$: ahol a grafikon metszi az y tengelyt.

@@plot {"fns":[{"f":"2*x+1","label":"y = 2x + 1","lx":1.6},{"f":"-0.5*x+3","label":"y = −0,5x + 3","lx":-3}],"x":[-5,5],"y":[-5,6],"cap":"Növekvő és csökkenő lineáris függvény"}

## Másodfokú függvény: parabola
$f(x) = a(x - u)^2 + v$ – a **csúcspont** $(u; v)$. Ha $a > 0$, a parabola „mosolyog” (minimuma van), ha $a < 0$, „szomorú” (maximuma van).

@@plot {"fns":[{"f":"(x-1)^2-3","label":"f(x) = (x − 1)² − 3","lx":3.2}],"x":[-3,5],"y":[-4,6],"pts":[[1,-3,"csúcs (1; −3)"]],"cap":"Az alapparabola 1-gyel jobbra és 3-mal lefelé tolva"}

## Transzformációk
| Változás | Hatás a grafikonra |
|---|---|
| $f(x) + v$ | v-vel felfelé (v < 0: lefelé) |
| $f(x - u)$ | u-val **jobbra** (vigyázat: mínusz → jobbra!) |
| $-f(x)$ | tükrözés az x tengelyre |
| $c\\cdot f(x)$ | nyújtás y irányban |

## További alapfüggvények
@@plot {"fns":[{"f":"abs(x)","label":"|x|","lx":-3},{"f":"sqrt(x)","label":"√x","lx":4},{"f":"2^x","label":"2^x","lx":1.9}],"x":[-4,5],"y":[-1,6],"cap":"Abszolútérték-, gyök- és exponenciális függvény"}

:::tip Grafikon leolvasása
Az érettségin gyakran grafikonról kell leolvasni: hol nő/csökken a függvény, hol van a minimuma, milyen értékeket vesz fel. Használj vonalzót!
:::`,
  examples: [`**Feladat:** Add meg az $f(x) = x^2 - 6x + 5$ függvény csúcspontját és zérushelyeit!

**Megoldás:** Teljes négyzet: $(x-3)^2 - 9 + 5 = (x-3)^2 - 4$. Csúcs: $(3; -4)$. Zérushelyek: $(x-3)^2 = 4$ → $x - 3 = \\pm2$ → $x = 5$ vagy $x = 1$.

@@plot {"fns":[{"f":"x^2-6*x+5"}],"x":[-1,7],"y":[-5,6],"pts":[[3,-4,"csúcs"],[1,0,"1"],[5,0,"5"]],"cap":"f(x) = (x − 3)² − 4"}`, `**Feladat:** Egy egyenes átmegy a (0; 2) és (3; 8) pontokon. Mi az egyenlete?

**Megoldás:** $m = \\frac{8-2}{3-0} = 2$, $b = 2$ (itt metszi az y tengelyt). $y = 2x + 2$.`],
  mistakes: '- $f(x-3)$ eltolást balra tolásnak gondolják (valójában jobbra).\n- A gyökfüggvényt negatív x-re is értelmezik.\n- Grafikon leolvasásánál összekeverik az x és y értékeket.',
  tip: 'Eltolás: „ami a zárójelben van, az fordítva hat” – $(x - 2)$ → jobbra 2-vel.',
  exam: 'Grafikon ábrázolása, jellemzése (értékkészlet, zérushely, szélsőérték, monotonitás), leolvasás grafikonról, hozzárendelési szabály megadása.',
  flash: [['$f(x) = mx + b$ – mit jelent m?', 'A meredekséget: x egységnyi növekedésére y változása.'], ['$(x-2)^2 + 1$ csúcspontja', '$(2; 1)$'], ['Zérushely', 'Ahol $f(x) = 0$'], ['$\\sqrt{x}$ értelmezési tartománya', '$x \\ge 0$']],
  q: [
    { id: 'mat-fv-01', st: 'csúcspont', d: 1, type: 'mc', q: 'Melyik pont az $f(x) = (x + 2)^2 - 5$ függvény grafikonjának csúcspontja?', opts: ['$(-2; -5)$', '$(2; -5)$', '$(-2; 5)$', '$(2; 5)$'], a: 0,
      h: ['A csúcsos alak: $a(x - u)^2 + v$, csúcs: $(u; v)$.', '$x + 2 = x - (-2)$, tehát $u = -2$.'],
      steps: ['$(x + 2)^2 - 5 = (x - (-2))^2 + (-5)$', '$u = -2$, $v = -5$', 'Csúcspont: $(-2; -5)$'],
      exp: 'A zárójelben lévő $+2$ balra tolást jelent ($u = -2$), a $-5$ lefelé tolást.',
      simple: 'A parabola alja ott van, ahol a zárójel nulla: $x + 2 = 0$ → $x = -2$. Ott az érték $0 - 5 = -5$.',
      why: { 1: 'A $+2$ a zárójelben balra tolás, nem jobbra.', 2: 'A $-5$ lefelé tolás.', 3: 'Mindkét koordináta előjele hibás.' }, pts: 2 },
    { id: 'mat-fv-02', st: 'lineáris', d: 2, type: 'mc', q: 'Melyik függvény grafikonja megy át a $(1; 3)$ és a $(3; 7)$ ponton?', opts: ['$f(x) = 2x + 1$', '$f(x) = x + 2$', '$f(x) = 2x + 3$', '$f(x) = 4x - 1$'], a: 0,
      h: ['Számold ki a meredekséget a két pontból!', '$m = \\frac{7-3}{3-1} = 2$'],
      steps: ['$m = \\frac{7 - 3}{3 - 1} = 2$', '$3 = 2\\cdot1 + b$ → $b = 1$', '$f(x) = 2x + 1$', 'Ellenőrzés: $f(3) = 7$ ✓'],
      exp: 'A meredekség 2, és az $(1; 3)$ pontból $b = 1$.', simple: 'Behelyettesítéssel is ellenőrizheted: melyik képletnél lesz $f(1) = 3$ ÉS $f(3) = 7$?',
      why: { 1: '$f(3) = 5 \\neq 7$.', 2: '$f(1) = 5 \\neq 3$.', 3: '$f(3) = 11 \\neq 7$.' }, pts: 2 },
    { id: 'mat-fv-03', st: 'jellemzés', d: 2, type: 'mc', q: 'Mi az $f(x) = -x^2 + 4$ függvény értékkészlete (a valós számok halmazán)?', opts: ['$y \\le 4$', '$y \\ge 4$', 'minden valós szám', '$y \\ge -4$'], a: 0,
      h: ['A $-x^2$ miatt a parabola lefelé nyílik.', 'A legnagyobb érték az $x = 0$ helyen van.'],
      steps: ['$-x^2 \\le 0$ minden x-re, ezért $-x^2 + 4 \\le 4$.', 'A maximum $x = 0$-nál: $f(0) = 4$.', 'Lefelé bármilyen kicsi értéket felvesz.', 'Értékkészlet: $y \\le 4$.'],
      exp: 'Lefelé nyíló parabola, maximuma 4 → értékkészlete $(-\\infty; 4]$.',
      simple: 'A parabola feje teteje 4-nél van, onnan lefelé „lóg”. Minden érték 4 vagy annál kisebb.',
      ex: '@@plot {"fns":[{"f":"-x^2+4"}],"x":[-4,4],"y":[-5,5],"pts":[[0,4,"max (0; 4)"]],"cap":"f(x) = −x² + 4"}',
      why: { 1: 'A parabola lefelé nyílik, nem felfelé.', 2: 'Felülről korlátos, a 4-nél nagyobb értéket nem veszi fel.', 3: 'A −4 nem határa semminek.' }, pts: 2 },
  ],
});

T.push({
  id: 'sorozat', title: 'Számtani és mértani sorozatok', group: 'Függvények, sorozatok', prio: 1, w: 2, est: 45, prereq: ['egyenlet'],
  need: 'Számtani sorozat (különbség d), mértani sorozat (hányados q), n-edik tag és az első n tag összege.',
  sum: '- Számtani: $a_n = a_1 + (n-1)d$, $S_n = \\frac{a_1 + a_n}{2}\\cdot n$\n- Mértani: $a_n = a_1 q^{n-1}$, $S_n = a_1\\frac{q^n - 1}{q - 1}$ ($q \\neq 1$)',
  lesson: `## Számtani sorozat
Minden tag az előzőből **ugyanannyi hozzáadásával** jön: ez a különbség, $d$.
- Példa: 3, 7, 11, 15, … ($d = 4$)
- $a_n = a_1 + (n-1)\\cdot d$
- $S_n = \\frac{a_1 + a_n}{2}\\cdot n$

:::tip A kis Gauss ötlete
1 + 2 + … + 100: párosítsd 1+100, 2+99, … – 50 pár, mindegyik 101. Összeg: 5 050.
:::

## Mértani sorozat
Minden tag az előző **ugyanannyiszorosa**: ez a hányados, $q$.
- Példa: 2, 6, 18, 54, … ($q = 3$)
- $a_n = a_1\\cdot q^{n-1}$
- $S_n = a_1\\cdot\\frac{q^n - 1}{q - 1}$ (ha $q \\neq 1$)

| | Számtani | Mértani |
|---|---|---|
| szabály | + d | · q |
| n-edik tag | $a_1 + (n-1)d$ | $a_1 q^{n-1}$ |
| hétköznapi példa | havonta ugyanannyi zsebpénz-emelés | kamatos kamat, baktériumszaporodás |

## Hogyan ismerd fel?
- Különbségek állandók? → számtani.
- Hányadosok állandók? → mértani.`,
  examples: [`**Feladat:** Egy számtani sorozat 3. tagja 11, 7. tagja 27. Mennyi az első tag és a különbség?

**Megoldás:** $a_7 - a_3 = 4d = 16$ → $d = 4$. $a_1 = a_3 - 2d = 11 - 8 = 3$.`, `**Feladat:** Egy mértani sorozat első tagja 5, hányadosa 2. Mennyi az első 6 tag összege?

**Megoldás:** $S_6 = 5\\cdot\\frac{2^6 - 1}{2 - 1} = 5\\cdot63 = 315$.`],
  mistakes: '- $(n-1)$ helyett $n$-nel számolnak.\n- Számtani és mértani képleteket összekeverik.\n- Mértaninál $q^{n-1}$ helyett $q\\cdot(n-1)$-et írnak.',
  tip: 'Két tag ismeretében: $a_m - a_k = (m - k)\\cdot d$ (számtani), $\\frac{a_m}{a_k} = q^{m-k}$ (mértani).',
  exam: 'Rövid feladatok (n-edik tag, összeg) és összetett szöveges feladatok (pl. edzésterv, megtakarítás, népesség).',
  flash: [['Számtani sorozat n-edik tagja', '$a_1 + (n-1)d$'], ['Mértani sorozat n-edik tagja', '$a_1 q^{n-1}$'], ['Számtani sorozat összege', '$\\frac{a_1 + a_n}{2}\\cdot n$'], ['Mértani sorozat összege', '$a_1\\frac{q^n - 1}{q - 1}$']],
  q: [
    { id: 'mat-sor-01', st: 'felismerés', d: 1, type: 'mc', q: 'Melyik sorozat mértani?', opts: ['3; 6; 12; 24', '3; 6; 9; 12', '1; 4; 9; 16', '2; 4; 7; 11'], a: 0,
      h: ['Mértani: a szomszédos tagok hányadosa állandó.', 'Oszd el minden tagot az előzővel!'],
      steps: ['3; 6; 12; 24: $6:3 = 2$, $12:6 = 2$, $24:12 = 2$ → mértani ($q = 2$).', '3; 6; 9; 12: különbség állandó (3) → számtani.', '1; 4; 9; 16: négyzetszámok – sem nem számtani, sem nem mértani.', '2; 4; 7; 11: különbségek 2, 3, 4 – egyik sem.'],
      exp: 'A 3; 6; 12; 24 sorozatban minden tag az előző kétszerese.', simple: 'Mértani = „mindig ugyanannyiszorosára nő”. Itt mindig duplázódik.',
      why: { 1: 'Ez számtani sorozat (mindig +3).', 2: 'A hányadosok (4; 2,25; 1,78) nem állandók.', 3: 'Sem a különbségek, sem a hányadosok nem állandók.' }, pts: 2 },
    { id: 'mat-sor-02', st: 'két tagból', d: 2, type: 'num', q: 'Egy számtani sorozat 2. tagja 7, 5. tagja 19. Mennyi a 10. tagja?', a: 39,
      h: ['A 2. tagtól az 5.-ig 3 lépés van: $3d = 19 - 7$.', '$d = 4$, $a_1 = 3$'],
      steps: ['$a_5 - a_2 = 3d = 12$ → $d = 4$', '$a_1 = a_2 - d = 3$', '$a_{10} = 3 + 9\\cdot4 = 39$'],
      exp: '$d = 4$, $a_1 = 3$, ezért $a_{10} = 39$.', simple: 'A 2. és 5. tag között 3 „ugrás” van, ami összesen 12 → egy ugrás 4. Az 5. tagtól a 10.-ig még 5 ugrás: $19 + 20 = 39$.', pts: 3 },
    { id: 'mat-sor-03', st: 'szöveges', d: 2, type: 'num', q: 'Egy futó az első héten naponta 2 km-t fut, és minden héten 0,5 km-rel növeli a napi távot. Hány km lesz a napi táv a 9. héten?', a: 6, unit: 'km',
      h: ['Számtani sorozat: $a_1 = 2$, $d = 0{,}5$.', '$a_9 = 2 + 8\\cdot0{,}5$'],
      steps: ['$a_1 = 2$, $d = 0{,}5$', '$a_9 = a_1 + 8d = 2 + 4 = 6$ km'],
      exp: 'A 9. héten a napi táv 6 km.', simple: 'Az első héthez képest 8-szor emel 0,5 km-t: 4 km-rel fut többet, vagyis 6 km-t.', pts: 2 },
  ],
});

T.push({
  id: 'penzugy', title: 'Pénzügyi számítások (kamatos kamat, gyűjtőjáradék, törlesztés)', group: 'Függvények, sorozatok', prio: 2, w: 2, est: 45, prereq: ['szazalek', 'sorozat', 'hatvany'],
  need: 'Kamatos kamat, értékcsökkenés, rendszeres megtakarítás (gyűjtőjáradék) mértani sorozattal; törlesztőrészlet alapgondolata; THM fogalma.',
  sum: '- Kamatos kamat: $t_n = t_0\\cdot q^n$, $q = 1 + \\frac{p}{100}$\n- Értékcsökkenés: $q = 1 - \\frac{p}{100}$\n- Gyűjtőjáradék: befizetések felnövekedett értékei mértani sorozatot alkotnak.\n- Mennyi idő alatt? → logaritmus: $n = \\frac{\\lg(t_n/t_0)}{\\lg q}$',
  lesson: `## Kamatos kamat
Ha a kamatot minden évben hozzáírják a tőkéhez, a következő évben a kamat is kamatozik.
$$t_n = t_0\\cdot\\left(1 + \\frac{p}{100}\\right)^n$$

:::ex Példa
500 000 Ft, évi 4% kamat, 3 év: $500\\,000\\cdot1{,}04^3 \\approx 562\\,432$ Ft.
:::

## Értékcsökkenés
Egy autó értéke évente 15%-kal csökken: $q = 0{,}85$. 4 év után a 6 millió Ft-os autó: $6\\,000\\,000\\cdot0{,}85^4 \\approx 3\\,132\\,038$ Ft.

## Mennyi idő alatt duplázódik a pénz? (logaritmus)
$1{,}05^n = 2$ → $n = \\frac{\\lg 2}{\\lg 1{,}05} \\approx 14{,}2$ → a **15. év végére** duplázódik.

## Gyűjtőjáradék (rendszeres megtakarítás)
Minden év elején $a$ Ft-ot teszünk be, évi $p$% kamat. Az n. év végén:
$$S = a\\cdot q\\cdot\\frac{q^n - 1}{q - 1}$$
Mert az első befizetés n évig, a második n−1 évig, …, az utolsó 1 évig kamatozik: ez egy mértani sorozat összege.

:::warn Figyelj a befizetés időpontjára!
Ha a befizetés az év **végén** történik, az utolsó befizetés nem kamatozik: $S = a\\cdot\\frac{q^n - 1}{q - 1}$.
:::

## Törlesztőrészlet és THM
Hitelnél egyenlő részletekben fizetünk vissza; a részlet a kamatból és a tőketörlesztésből áll. A **THM** (teljes hiteldíj mutató) megmutatja a hitel teljes éves költségét százalékban – minél kisebb, annál olcsóbb a hitel.`,
  examples: [`**Feladat:** Mennyit kell ma betenni évi 5%-os kamatos kamatra, hogy 4 év múlva 1 000 000 Ft legyen?

**Megoldás:** $t_0\\cdot1{,}05^4 = 1\\,000\\,000$ → $t_0 = 1\\,000\\,000 : 1{,}05^4 \\approx 822\\,702$ Ft.`],
  mistakes: '- Egyszerű kamattal számolnak kamatos kamat helyett.\n- A százalékot nem alakítják szorzóvá ($p = 5$ → $q = 1{,}05$, nem 5).\n- Évek számát elrontják (n vagy n−1).',
  tip: 'Mindig írd le: $q = 1 + \\frac{p}{100}$. Ez az egy sor megóv a legtöbb hibától.',
  exam: '2024-től kifejezetten szerepelhet: gyűjtőjáradék, törlesztőrészlet, kamatos kamat, értékcsökkenés – főleg a II. részben.',
  flash: [['Kamatos kamat képlete', '$t_n = t_0 q^n$'], ['3%-os csökkenés szorzója', '0,97'], ['THM', 'teljes hiteldíj mutató – a hitel teljes éves költsége %-ban']],
  q: [
    { id: 'mat-pu-01', st: 'értékcsökkenés', d: 2, type: 'num', q: 'Egy 2 000 000 Ft-os gép értéke évente 10%-kal csökken. Mennyit ér 3 év múlva? (Egész Ft-ra kerekítve)', a: 1458000, tol: 1, unit: 'Ft',
      h: ['Csökkenés szorzója: 0,9.', '$2\\,000\\,000\\cdot0{,}9^3$'],
      steps: ['$q = 1 - 0{,}1 = 0{,}9$', '$0{,}9^3 = 0{,}729$', '$2\\,000\\,000\\cdot0{,}729 = 1\\,458\\,000$ Ft'],
      exp: 'Évente az előző érték 90%-a marad: $2\\,000\\,000\\cdot0{,}9^3 = 1\\,458\\,000$ Ft.',
      simple: 'Minden évben az aktuális érték 10%-a tűnik el – nem mindig 200 000 Ft, hanem egyre kevesebb.',
      mis: 'Hiba: $2\\,000\\,000 - 3\\cdot200\\,000 = 1\\,400\\,000$. Ez egyszerű (lineáris) csökkenés lenne.', pts: 3 },
    { id: 'mat-pu-02', st: 'logaritmus', d: 3, type: 'num', q: 'Évi 6%-os kamatos kamat mellett legalább hány év kell ahhoz, hogy a betett összeg megduplázódjon? (Egész évben)', a: 12, unit: 'év',
      h: ['$1{,}06^n \\ge 2$', '$n \\ge \\frac{\\lg 2}{\\lg 1{,}06}$'],
      steps: ['$t_0\\cdot1{,}06^n = 2t_0$ → $1{,}06^n = 2$', '$n = \\frac{\\lg 2}{\\lg 1{,}06} \\approx \\frac{0{,}3010}{0{,}0253} \\approx 11{,}9$', 'Mivel egész év kell, és 11 év nem elég: $n = 12$.', 'Ellenőrzés: $1{,}06^{11} \\approx 1{,}898$, $1{,}06^{12} \\approx 2{,}012$ ✓'],
      exp: '11,9 év kell, tehát a 12. év végére duplázódik meg.', simple: 'Próbálgatással is megy: szorozd a számológépen 1,06-tal újra és újra, és számold, hányadik lépésben éred el a 2-t.', pts: 4 },
  ],
});

// ===================== GEOMETRIA =====================
T.push({
  id: 'geo-alap', title: 'Síkgeometria: szögek, háromszögek, négyszögek, kör', group: 'Geometria', prio: 1, w: 3, est: 60, prereq: ['szamok'],
  need: 'Szögfajták, háromszög szögösszege, Pitagorasz-tétel, nevezetes négyszögek, kör kerülete, területe, körív, körcikk; kerület- és területszámítás; hasonlóság alapjai.',
  sum: '- Háromszög szögösszege 180°, n-szögé $(n-2)\\cdot180°$\n- Pitagorasz: $a^2 + b^2 = c^2$\n- Háromszög területe: $\\frac{a\\cdot m_a}{2}$\n- Kör: $K = 2r\\pi$, $T = r^2\\pi$\n- Körcikk: $T = r^2\\pi\\cdot\\frac{\\alpha}{360°}$',
  lesson: `## Szögek
- hegyesszög < 90°, derékszög = 90°, tompaszög > 90°, egyenesszög = 180°.
- **Háromszög belső szögeinek összege: 180°.** Négyszögé: 360°. n-szögé: $(n-2)\\cdot180°$.

## Pitagorasz-tétel
Derékszögű háromszögben a két **befogó** négyzetösszege egyenlő az **átfogó** négyzetével:
$$a^2 + b^2 = c^2$$
@@tri {"a":"a","b":"b","c":"c","alpha":"","cap":"c az átfogó (a derékszöggel szemközti oldal)"}

## Kerület és terület
| Alakzat | Kerület | Terület |
|---|---|---|
| téglalap | $2(a+b)$ | $a\\cdot b$ |
| négyzet | $4a$ | $a^2$ |
| háromszög | $a+b+c$ | $\\frac{a\\cdot m_a}{2}$ |
| paralelogramma | $2(a+b)$ | $a\\cdot m_a$ |
| trapéz | $a+b+c+d$ | $\\frac{(a+c)\\cdot m}{2}$ |
| kör | $2r\\pi$ | $r^2\\pi$ |

## Körív és körcikk
Az $\\alpha$ középponti szögű körcikk a teljes kör $\\frac{\\alpha}{360°}$ része:
- ívhossz: $i = 2r\\pi\\cdot\\frac{\\alpha}{360°}$, terület: $T = r^2\\pi\\cdot\\frac{\\alpha}{360°}$.

## Hasonlóság
Ha két alakzat hasonló, és a hasonlóság aránya $\\lambda$: a hosszak $\\lambda$-szorosra, a területek $\\lambda^2$-szeresre, a térfogatok $\\lambda^3$-szorosra változnak.

:::tip Rajzolj!
Geometriai feladatnál **mindig készíts ábrát**, és jelöld rajta az ismert adatokat. Az érettségin az ábráért is járhat pont.
:::`,
  examples: [`**Feladat:** Egy téglalap átlója 13 cm, egyik oldala 5 cm. Mekkora a területe?

**Megoldás:** Pitagorasz: $b = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$ cm. $T = 5\\cdot12 = 60$ cm².`, `**Feladat:** Egy 10 cm sugarú kör 72°-os középponti szögű körcikkének területe?

**Megoldás:** $T = 100\\pi\\cdot\\frac{72}{360} = 20\\pi \\approx 62{,}83$ cm².`],
  mistakes: '- A Pitagorasz-tételt nem derékszögű háromszögre alkalmazzák.\n- Befogót keresve összeadnak kivonás helyett.\n- Átmérőt helyettesítenek a sugár helyére.\n- Hasonlóságnál a területet is λ-szorosnak veszik (λ² helyett).',
  tip: 'A függvénytáblázatban minden képlet megvan – gyakorold, hogy gyorsan megtaláld bennük!',
  exam: 'Rövid feladatokban: szögszámítás, Pitagorasz, terület. Összetett feladatban több lépéses számítás ábrával.',
  flash: [['Háromszög szögösszege', '180°'], ['Pitagorasz-tétel', '$a^2 + b^2 = c^2$ (c az átfogó)'], ['Kör területe', '$r^2\\pi$'], ['Trapéz területe', '$\\frac{(a+c)\\cdot m}{2}$'], ['Hasonlóságnál a terület aránya', '$\\lambda^2$']],
  q: [
    { id: 'mat-geo-01', st: 'szögek', d: 1, type: 'num', q: 'Egy háromszög két szöge 48° és 77°. Hány fokos a harmadik szöge?', a: 55, unit: '°',
      h: ['A háromszög belső szögeinek összege 180°.', '$180° - 48° - 77°$'],
      steps: ['Szögösszeg: 180°', '$180° - (48° + 77°) = 180° - 125° = 55°$'],
      exp: 'A háromszög szögeinek összege 180°, ezért a harmadik szög 55°.', simple: 'Ha egy háromszög három sarkát letépnéd és egymás mellé tennéd, pont egy egyenest (180°) kapnál.', pts: 2 },
    { id: 'mat-geo-02', st: 'terület', d: 2, type: 'num', q: 'Egy trapéz párhuzamos oldalai 12 cm és 8 cm, magassága 5 cm. Mekkora a területe?', a: 50, unit: 'cm²',
      h: ['Trapéz területe: $\\frac{(a + c)\\cdot m}{2}$', '$\\frac{(12 + 8)\\cdot5}{2}$'],
      steps: ['$T = \\frac{(a + c)\\cdot m}{2}$', '$= \\frac{(12 + 8)\\cdot5}{2} = \\frac{100}{2} = 50$ cm²'],
      exp: 'A párhuzamos oldalak átlaga szorozva a magassággal: $10\\cdot5 = 50$ cm².', simple: 'A trapéz olyan, mint egy téglalap, amelynek a szélessége a két alap átlaga (10 cm).', pts: 2 },
    { id: 'mat-geo-03', st: 'hasonlóság', d: 2, type: 'mc', q: 'Egy fénykép méreteit kétszeresére nagyítjuk (minden oldal kétszeres lesz). Hányszorosára nő a kép területe?', opts: ['4-szeresére', '2-szeresére', '8-szorosára', '6-szorosára'], a: 0,
      h: ['A terület két hosszúság szorzata.', 'Mindkét oldal kétszeres: $2a\\cdot2b = ?$'],
      steps: ['Eredeti terület: $a\\cdot b$.', 'Új terület: $2a\\cdot2b = 4ab$.', 'Tehát 4-szeresére nő ($\\lambda^2 = 2^2 = 4$).'],
      exp: 'Hasonlóságnál a terület a hasonlósági arány négyzetével változik: $2^2 = 4$.',
      simple: 'Rajzolj egy négyzetet, és mellé egy kétszer akkora oldalú négyzetet. A nagyba pontosan 4 kicsi fér bele!',
      why: { 1: 'Ez csak az oldalakra igaz, a területre nem.', 2: 'A 8-szoros ($2^3$) a térfogatra vonatkozna (térbeli nagyításnál).', 3: 'Nincs ilyen összefüggés.' }, pts: 2 },
  ],
});

T.push({
  id: 'trigo', title: 'Trigonometria', group: 'Geometria', prio: 2, w: 2, est: 50, prereq: ['geo-alap'],
  need: 'Szögfüggvények derékszögű háromszögben (sin, cos, tg); szinusztétel, koszinusztétel; háromszög területe két oldalból és a közbezárt szögből.',
  sum: '- $\\sin\\alpha = \\frac{\\text{szemközti}}{\\text{átfogó}}$, $\\cos\\alpha = \\frac{\\text{szomszédos}}{\\text{átfogó}}$, $\\tg\\alpha = \\frac{\\text{szemközti}}{\\text{szomszédos}}$\n- Szinusztétel: $\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta}$\n- Koszinusztétel: $c^2 = a^2 + b^2 - 2ab\\cos\\gamma$\n- $T = \\frac{ab\\sin\\gamma}{2}$',
  lesson: `## Szögfüggvények derékszögű háromszögben
@@tri {"a":"a (szemközti)","b":"b (szomszédos)","c":"c (átfogó)","alpha":"α","cap":"Az α szöghöz viszonyított oldalak"}

| | Definíció | Emlékeztető |
|---|---|---|
| $\\sin\\alpha$ | szemközti befogó / átfogó | **SZ**emközti – **SZ**inusz |
| $\\cos\\alpha$ | szomszédos befogó / átfogó | **KO**zeli – **KO**szinusz |
| $\\tg\\alpha$ | szemközti / szomszédos befogó | – |

:::warn Számológép!
Állítsd **DEG** (fok) módba! Próba: $\\sin 30° = 0{,}5$.
:::

## Szög kiszámítása
Ha az oldalak ismertek: $\\sin\\alpha = 0{,}6$ → $\\alpha = \\sin^{-1}(0{,}6) \\approx 36{,}87°$ (számológépen: SHIFT + sin).

## Általános háromszög
- **Koszinusztétel** (két oldal + közbezárt szög, vagy három oldal): $c^2 = a^2 + b^2 - 2ab\\cos\\gamma$
- **Szinusztétel** (oldal + szemközti szög ismert): $\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta}$
- **Terület:** $T = \\frac{a\\cdot b\\cdot\\sin\\gamma}{2}$

:::tip Melyiket mikor?
Derékszög van? → szögfüggvények. Nincs derékszög, és szöggel szemközti oldal ismert? → szinusztétel. Különben → koszinusztétel.
:::`,
  examples: [`**Feladat:** Egy 5 m hosszú létra 70°-os szöget zár be a talajjal. Milyen magasra ér a falon?

**Megoldás:** A magasság a 70°-kal szemközti befogó: $m = 5\\cdot\\sin70° \\approx 4{,}70$ m.`, `**Feladat:** Egy háromszög két oldala 6 cm és 8 cm, közbezárt szögük 30°. Mekkora a területe?

**Megoldás:** $T = \\frac{6\\cdot8\\cdot\\sin30°}{2} = \\frac{48\\cdot0{,}5}{2} = 12$ cm².`],
  mistakes: '- RAD mód a számológépen.\n- Szemközti és szomszédos befogó felcserélése.\n- A koszinusztételben a szög nem a keresett oldallal szemközti szög.',
  tip: 'Rajzold meg az ábrát, és a szöghöz viszonyítva írd rá: „szemközti”, „szomszédos”, „átfogó”.',
  exam: 'Rövid feladatban derékszögű háromszög, összetett feladatban terep-, épület- vagy telekfeladatok koszinusz-/szinusztétellel.',
  flash: [['$\\sin 30°$', '$0{,}5$'], ['$\\cos 60°$', '$0{,}5$'], ['$\\tg 45°$', '$1$'], ['Koszinusztétel', '$c^2 = a^2 + b^2 - 2ab\\cos\\gamma$'], ['Háromszög területe szöggel', '$\\frac{ab\\sin\\gamma}{2}$']],
  q: [
    { id: 'mat-tri-01', st: 'definíció', d: 1, type: 'mc', q: 'Egy derékszögű háromszögben az α szöggel szemközti befogó 3, a szomszédos befogó 4, az átfogó 5. Mennyi $\\sin\\alpha$?', opts: ['0,6', '0,8', '0,75', '1,25'], a: 0,
      h: ['$\\sin\\alpha = \\frac{\\text{szemközti}}{\\text{átfogó}}$', '$\\frac{3}{5}$'],
      steps: ['$\\sin\\alpha = \\frac{3}{5} = 0{,}6$'],
      exp: 'Szinusz = szemközti befogó / átfogó = 3/5 = 0,6.', simple: 'SZemközti → SZinusz. A szemközti oldal 3, az átfogó 5.',
      why: { 1: 'Ez $\\cos\\alpha = 4/5$.', 2: 'Ez $\\tg\\alpha = 3/4$.', 3: 'Szögfüggvény (sin, cos) értéke nem lehet 1-nél nagyobb.' }, pts: 2 },
    { id: 'mat-tri-02', st: 'terület', d: 2, type: 'num', q: 'Egy háromszög két oldala 10 cm és 7 cm, az általuk közrezárt szög 30°. Mekkora a háromszög területe?', a: 17.5, unit: 'cm²',
      h: ['$T = \\frac{a\\cdot b\\cdot\\sin\\gamma}{2}$', '$\\sin30° = 0{,}5$'],
      steps: ['$T = \\frac{10\\cdot7\\cdot\\sin30°}{2}$', '$= \\frac{70\\cdot0{,}5}{2} = 17{,}5$ cm²'],
      exp: 'A trigonometrikus területképlettel $T = 17{,}5$ cm².', simple: 'A $b\\cdot\\sin\\gamma$ éppen a háromszög magassága az a oldalhoz – így ugyanaz, mint az „alap · magasság / 2”.', pts: 2 },
  ],
});

T.push({
  id: 'koord', title: 'Koordinátageometria (pontok, vektorok, egyenesek, kör)', group: 'Geometria', prio: 2, w: 2, est: 55, prereq: ['fuggveny', 'geo-alap'],
  need: 'Pontok távolsága, felezőpont, vektorok, egyenes egyenlete (meredekség), párhuzamos és merőleges egyenesek, kör egyenlete.',
  sum: '- Távolság: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$\n- Felezőpont: $\\left(\\frac{x_1+x_2}{2}; \\frac{y_1+y_2}{2}\\right)$\n- Egyenes: $y = mx + b$; párhuzamos: azonos m; merőleges: $m_1 m_2 = -1$\n- Kör: $(x - u)^2 + (y - v)^2 = r^2$',
  lesson: `## Pontok és vektorok
- Két pont távolsága (Pitagorasz-tételből): $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$
- Felezőpont: a koordináták átlaga.
- $\\vec{AB} = (x_B - x_A; y_B - y_A)$ – „vég mínusz kezdet”.

## Egyenes egyenlete
- Meredekséges alak: $y = mx + b$, $m = \\frac{y_2 - y_1}{x_2 - x_1}$
- Ponton átmenő, m meredekségű: $y - y_0 = m(x - x_0)$
- **Párhuzamos** egyenesek: azonos meredekség. **Merőleges**: $m_1\\cdot m_2 = -1$ (pl. 2 és $-\\frac{1}{2}$).

@@plot {"fns":[{"f":"2*x-1","label":"y = 2x − 1","lx":2.6},{"f":"-0.5*x+4","label":"y = −0,5x + 4","lx":-2.5}],"x":[-4,5],"y":[-3,6],"cap":"Merőleges egyenesek: 2 · (−0,5) = −1"}

## Kör egyenlete
A $(u; v)$ középpontú, $r$ sugarú kör: $(x - u)^2 + (y - v)^2 = r^2$.
- Példa: $(x - 2)^2 + (y + 1)^2 = 9$ → középpont $(2; -1)$, sugár 3.

:::tip Pont rajta van-e?
Helyettesítsd be a pont koordinátáit az egyenletbe: ha egyenlőség jön ki, rajta van.
:::`,
  examples: [`**Feladat:** Írd fel az $A(1; 2)$ és $B(3; 8)$ pontokon átmenő egyenes egyenletét!

**Megoldás:** $m = \\frac{8-2}{3-1} = 3$. $y - 2 = 3(x - 1)$ → $y = 3x - 1$.`, `**Feladat:** Rajta van-e a $P(4; 3)$ pont az $x^2 + y^2 = 25$ körön?

**Megoldás:** $16 + 9 = 25$ ✓ – igen, rajta van.`],
  mistakes: '- A kör egyenletéből a középpont előjelét rosszul olvassák le.\n- Merőlegességnél csak előjelet váltanak (a reciprok ellentettje kell!).\n- Vektornál „kezdet mínusz vég”-et számolnak.',
  tip: 'Merőleges meredekség: „fordítsd meg és válts előjelet” (2 → −1/2).',
  exam: 'Rövid feladatokban: távolság, felezőpont, egyenes egyenlete. Összetett feladatban háromszög, kör, metszéspont.',
  flash: [['Kör egyenlete', '$(x-u)^2 + (y-v)^2 = r^2$'], ['Merőleges egyenesek meredekségei', '$m_1 m_2 = -1$'], ['Felezőpont', 'a koordináták átlaga']],
  q: [
    { id: 'mat-ko-01', st: 'kör', d: 2, type: 'mc', q: 'Mi a középpontja és sugara az $(x + 3)^2 + (y - 1)^2 = 16$ egyenletű körnek?', opts: ['K(−3; 1), r = 4', 'K(3; −1), r = 4', 'K(−3; 1), r = 16', 'K(3; 1), r = 8'], a: 0,
      h: ['A kör egyenlete: $(x - u)^2 + (y - v)^2 = r^2$.', '$x + 3 = x - (-3)$, és $r^2 = 16$.'],
      steps: ['$x + 3 = x - (-3)$ → $u = -3$', '$y - 1$ → $v = 1$', '$r^2 = 16$ → $r = 4$'],
      exp: 'Középpont $(-3; 1)$, sugár $\\sqrt{16} = 4$.', simple: 'A középpont koordinátái azok a számok, amelyeknél a zárójelek nullák lesznek: $x = -3$, $y = 1$.',
      why: { 1: 'Az előjeleket megfordítottad: a $+3$ jelenti a $-3$-at.', 2: 'A jobb oldalon $r^2$ áll, a sugár ennek gyöke.', 3: 'Sem a középpont, sem a sugár nem helyes.' }, pts: 2 },
    { id: 'mat-ko-02', st: 'merőleges', d: 2, type: 'num', q: 'Mennyi annak az egyenesnek a meredeksége, amely merőleges az $y = 4x - 7$ egyenesre?', a: -0.25,
      h: ['Merőleges egyenesek meredekségeinek szorzata −1.', '$4\\cdot m = -1$'],
      steps: ['$m_1 = 4$', '$4\\cdot m_2 = -1$ → $m_2 = -\\frac{1}{4} = -0{,}25$'],
      exp: 'A merőleges meredekség a reciprok ellentettje: $-\\frac{1}{4}$.', simple: 'Fordítsd meg a 4-et (1/4), és válts előjelet: −1/4.', pts: 2 },
  ],
});

T.push({
  id: 'ter', title: 'Térgeometria (felszín, térfogat)', group: 'Geometria', prio: 2, w: 2, est: 45, prereq: ['geo-alap'],
  need: 'Hasáb, henger, gúla, kúp, gömb felszíne és térfogata; mértékegység-átváltás (cm³, dm³, liter).',
  sum: '- Hasáb, henger: $V = T_{alap}\\cdot m$\n- Gúla, kúp: $V = \\frac{T_{alap}\\cdot m}{3}$\n- Gömb: $V = \\frac{4r^3\\pi}{3}$, $A = 4r^2\\pi$\n- 1 dm³ = 1 liter = 1 000 cm³',
  lesson: `## Térfogat: „alapterület · magasság”
| Test | Térfogat | Felszín |
|---|---|---|
| kocka | $a^3$ | $6a^2$ |
| téglatest | $abc$ | $2(ab + bc + ac)$ |
| henger | $r^2\\pi\\cdot m$ | $2r^2\\pi + 2r\\pi m$ |
| gúla | $\\frac{T\\cdot m}{3}$ | alap + oldallapok |
| kúp | $\\frac{r^2\\pi\\cdot m}{3}$ | $r^2\\pi + r\\pi a$ (a: alkotó) |
| gömb | $\\frac{4r^3\\pi}{3}$ | $4r^2\\pi$ |

:::tip Mértékegységek
1 m³ = 1 000 dm³; **1 dm³ = 1 liter**; 1 dm³ = 1 000 cm³; 1 cm³ = 1 ml.
:::

## Hogyan dolgozz?
1. Ismerd fel a testet, rajzolj!
2. Keresd ki a képletet a függvénytáblából.
3. Ha hiányzik adat (pl. kúp magassága), sokszor **Pitagorasz-tétellel** számolható.`,
  examples: [`**Feladat:** Egy henger alakú bögre belső átmérője 8 cm, magassága 10 cm. Hány dl fér bele?

**Megoldás:** $r = 4$ cm. $V = 16\\pi\\cdot10 \\approx 502{,}65$ cm³ ≈ 0,503 liter ≈ 5 dl.`],
  mistakes: '- Átmérőt helyettesítenek sugár helyett.\n- Gúlánál, kúpnál elfelejtik a 3-mal való osztást.\n- Mértékegység-átváltás (cm³ → liter) hibás.',
  tip: 'A „hegyes” testek (gúla, kúp) térfogata a megfelelő „egyenes” test (hasáb, henger) harmada.',
  exam: 'Gyakorlati feladatok: tartály, doboz, bögre térfogata, festékmennyiség (felszín), átöntés.',
  flash: [['Kúp térfogata', '$\\frac{r^2\\pi m}{3}$'], ['Gömb térfogata', '$\\frac{4r^3\\pi}{3}$'], ['1 dm³ = ?', '1 liter']],
  q: [
    { id: 'mat-ter-01', st: 'átváltás', d: 1, type: 'num', q: 'Egy akvárium belső méretei: 50 cm × 30 cm × 40 cm. Hány liter víz fér bele?', a: 60, unit: 'liter',
      h: ['Számold ki a térfogatot cm³-ben, aztán váltsd át literre!', '1 liter = 1 000 cm³'],
      steps: ['$V = 50\\cdot30\\cdot40 = 60\\,000$ cm³', '$60\\,000$ cm³ $= 60$ dm³ $= 60$ liter'],
      exp: '$60\\,000$ cm³ = 60 liter.', simple: 'Ha dm-ben számolsz (5 × 3 × 4 dm), rögtön litert kapsz: 60.', pts: 2 },
    { id: 'mat-ter-02', st: 'kúp', d: 2, type: 'mc', q: 'Egy kúp és egy henger alapköre és magassága megegyezik. Hányszorosa a henger térfogata a kúpénak?', opts: ['3-szorosa', '2-szerese', 'Egyenlők', '$\\pi$-szerese'], a: 0,
      h: ['Hasonlítsd össze a két képletet!', 'Henger: $r^2\\pi m$, kúp: $\\frac{r^2\\pi m}{3}$'],
      steps: ['Henger: $V_h = r^2\\pi m$', 'Kúp: $V_k = \\frac{r^2\\pi m}{3}$', '$V_h : V_k = 3$'],
      exp: 'A kúp térfogata az azonos alapú és magasságú henger harmada.', simple: 'Egy tölcsérnyi (kúp) vízzel háromszor kell megtölteni, hogy a pohár (henger) tele legyen.',
      why: { 1: 'Nem 2, hanem 3 a szorzó.', 2: 'A kúp kisebb, hiszen hegyes.', 3: 'A π mindkét képletben szerepel, ezért kiesik.' }, pts: 2 },
  ],
});

// ===================== STATISZTIKA, VALÓSZÍNŰSÉG =====================
T.push({
  id: 'stat', title: 'Statisztika és diagramok', group: 'Statisztika, valószínűség', prio: 1, w: 2, est: 45, prereq: ['szamok'],
  need: 'Átlag, medián, módusz, terjedelem, szórás; gyakoriság, relatív gyakoriság; oszlop- és kördiagram, dobozábra (box plot) olvasása és készítése.',
  sum: '- Átlag: összeg / darabszám\n- Medián: rendezett adatsor középső eleme (páros sok adatnál a két középső átlaga)\n- Módusz: leggyakoribb adat\n- Terjedelem: max − min\n- Kördiagram: középponti szög = relatív gyakoriság · 360°',
  lesson: `## Középértékek
| Mutató | Jelentés | 2, 3, 3, 5, 7, 10 adatsorra |
|---|---|---|
| átlag | összeg / darabszám | $30 : 6 = 5$ |
| medián | középső érték (rendezve!) | $(3 + 5) : 2 = 4$ |
| módusz | leggyakoribb | 3 |
| terjedelem | max − min | $10 - 2 = 8$ |

## Szórás
A szórás azt mutatja, mennyire térnek el az adatok átlagosan az átlagtól. Számítása:
1. átlag kiszámolása; 2. minden adat eltérése az átlagtól; 3. ezek négyzeteinek átlaga; 4. gyökvonás.
$$\\sigma = \\sqrt{\\frac{(x_1 - \\bar{x})^2 + \\ldots + (x_n - \\bar{x})^2}{n}}$$
:::tip Számológép
A legtöbb számológép STAT módban kiszámolja az átlagot és a szórást ($\\sigma_x$) – érdemes begyakorolni!
:::

## Diagramok
@@bars {"labels":["1","2","3","4","5"],"values":[2,4,8,10,6],"cap":"Egy dolgozat jegyeinek gyakorisága (30 tanuló)"}
- **Kördiagram**: egy kategória középponti szöge = (gyakoriság / összes) · 360°. Például 10 fő a 30-ból: $\\frac{10}{30}\\cdot360° = 120°$.
@@pie {"labels":["jeles","jó","közepes","elégséges"],"values":[6,10,8,6],"cap":"Kördiagram"}
- **Dobozábra (box plot)**: minimum, alsó kvartilis, medián, felső kvartilis, maximum.`,
  examples: [`**Feladat:** Egy osztály dolgozatjegyei: 5 db ötös, 8 db négyes, 10 db hármas, 4 db kettes, 3 db egyes. Mennyi az átlag?

**Megoldás:** $\\frac{5\\cdot5 + 8\\cdot4 + 10\\cdot3 + 4\\cdot2 + 3\\cdot1}{30} = \\frac{98}{30} \\approx 3{,}27$.`, `**Feladat:** A fenti osztályban mekkora a kördiagramon a hármasok körcikkének középponti szöge?

**Megoldás:** $\\frac{10}{30}\\cdot360° = 120°$.`],
  mistakes: '- A mediánt rendezés nélkül olvassák le.\n- Gyakorisági táblából az átlagnál nem súlyoznak (a jegyeket átlagolják a darabszámok helyett).\n- Kördiagramnál a százalékot fokként használják.',
  tip: 'Medián: „**rendezd, aztán keresd a közepét**”.',
  exam: 'Szinte minden évben: adatsor elemzése (átlag, medián, módusz, szórás), diagram készítése vagy leolvasása, gyakorisági táblázat.',
  flash: [['Medián', 'rendezett adatsor középső eleme'], ['Módusz', 'leggyakoribb érték'], ['Kördiagram szöge', 'relatív gyakoriság · 360°'], ['Terjedelem', 'max − min']],
  q: [
    { id: 'mat-st-01', st: 'medián', d: 1, type: 'num', q: 'Hét tanuló magassága (cm): 172, 165, 180, 158, 176, 169, 171. Mennyi a medián?', a: 171, unit: 'cm',
      h: ['Rendezd növekvő sorrendbe az adatokat!', '7 adat van, a 4. a középső.'],
      steps: ['Rendezve: 158, 165, 169, **171**, 172, 176, 180', 'A középső (4.) elem: 171 cm.'],
      exp: 'A rendezett adatsor középső eleme 171 cm.', simple: 'Állítsd sorba a tanulókat magasság szerint – a sor közepén álló tanuló magassága a medián.',
      mis: 'Rendezés nélkül a 4. adat a 158 lenne – ez hibás!', pts: 2 },
    { id: 'mat-st-02', st: 'súlyozott átlag', d: 2, type: 'num', q: 'Egy dobókockával 20-szor dobtunk. Az eredmények: 1-es: 2-szer, 2-es: 3-szor, 3-as: 4-szer, 4-es: 5-ször, 5-ös: 3-szor, 6-os: 3-szor. Mennyi a dobott számok átlaga?', a: 3.65,
      h: ['Minden értéket szorozz meg a gyakoriságával, és add össze!', '$(1\\cdot2 + 2\\cdot3 + 3\\cdot4 + 4\\cdot5 + 5\\cdot3 + 6\\cdot3) : 20$'],
      steps: ['Szorzatok: $1\\cdot2 = 2$, $2\\cdot3 = 6$, $3\\cdot4 = 12$, $4\\cdot5 = 20$, $5\\cdot3 = 15$, $6\\cdot3 = 18$.', 'Összeg: $2 + 6 + 12 + 20 + 15 + 18 = 73$.', 'Ellenőrzés: a gyakoriságok összege $2+3+4+5+3+3 = 20$ ✓', 'Átlag: $73 : 20 = 3{,}65$'],
      exp: 'Súlyozott átlag: $73 : 20 = 3{,}65$.', simple: 'Képzeld el, hogy mind a 20 dobást leírod egy sorba, összeadod, és elosztod 20-szal.', pts: 3 },
    { id: 'mat-st-03', st: 'kördiagram', d: 2, type: 'num', q: 'Egy 40 fős évfolyamon 14 tanuló választotta a kosárlabdát. Hány fokos a kosárlabdát jelölő körcikk a kördiagramon?', a: 126, unit: '°',
      h: ['A körcikk szöge arányos a gyakorisággal.', '$\\frac{14}{40}\\cdot360°$'],
      steps: ['Relatív gyakoriság: $\\frac{14}{40} = 0{,}35$', 'Szög: $0{,}35\\cdot360° = 126°$'],
      exp: '$\\frac{14}{40}\\cdot360° = 126°$.', simple: 'A teljes kör (360°) a 40 tanuló. Egy tanuló $360 : 40 = 9°$. 14 tanuló: $14\\cdot9 = 126°$.', pts: 2 },
  ],
});

T.push({
  id: 'valsz', title: 'Valószínűségszámítás', group: 'Statisztika, valószínűség', prio: 1, w: 2, est: 45, prereq: ['kombi', 'szamok'],
  need: 'Esemény, klasszikus valószínűség (kedvező / összes), komplementer esemény, független események, geometriai valószínűség alapjai.',
  sum: '- $P(A) = \\frac{\\text{kedvező esetek}}{\\text{összes eset}}$, $0 \\le P \\le 1$\n- $P(\\bar{A}) = 1 - P(A)$\n- Független események: $P(A \\text{ és } B) = P(A)\\cdot P(B)$\n- „Legalább egy” → komplementerrel!',
  lesson: `## Klasszikus valószínűség
Ha minden kimenetel egyformán valószínű:
$$P(A) = \\frac{\\text{kedvező esetek száma}}{\\text{összes eset száma}}$$
- Kockadobás, hatost dobunk: $P = \\frac{1}{6}$.
- A valószínűség mindig 0 és 1 közötti szám (0: lehetetlen, 1: biztos).

## Komplementer (ellentett) esemény
$P(\\text{nem } A) = 1 - P(A)$.

:::tip „Legalább egy” → komplementer!
Mekkora az esélye, hogy 3 dobásból legalább egy hatos lesz? Egyszerűbb a „**egy sem**” esélyét kiszámolni: $\\left(\\frac{5}{6}\\right)^3 \\approx 0{,}579$. Így $P = 1 - 0{,}579 \\approx 0{,}421$.
:::

## Két kockával dobás – az összes eset
Két kocka esetén $6\\cdot6 = 36$ egyformán valószínű eset van (a kockákat megkülönböztetjük).

| Összeg | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| esetek | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

## Független események
Ha az egyik bekövetkezése nem befolyásolja a másikat: $P(A \\text{ és } B) = P(A)\\cdot P(B)$. Pl. két érmedobás, mindkettő fej: $\\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{1}{4}$.

## Visszatevéses és visszatevés nélküli húzás
Golyóhúzásnál figyelj: ha nem tesszük vissza, a második húzásnál már kevesebb golyó van!`,
  examples: [`**Feladat:** Egy dobozban 5 piros és 3 fehér golyó van. Visszatevés nélkül kettőt húzunk. Mekkora a valószínűsége, hogy mindkettő piros?

**Megoldás:** $\\frac{5}{8}\\cdot\\frac{4}{7} = \\frac{20}{56} = \\frac{5}{14} \\approx 0{,}357$. (Kombinatorikával: $\\frac{\\binom{5}{2}}{\\binom{8}{2}} = \\frac{10}{28}$ – ugyanaz.)`],
  mistakes: '- Két kockánál 36 helyett 21 esettel számolnak.\n- Visszatevés nélküli húzásnál nem csökkentik a golyók számát.\n- 1-nél nagyobb valószínűséget kapnak – ez mindig hibát jelez!',
  tip: 'Ellenőrzés: a valószínűség 0 és 1 közé esik? Ha nem, biztosan hiba van.',
  exam: 'Rövid és összetett feladatokban is: kocka, érme, golyóhúzás, kártya, statisztikai adatokból számolt valószínűség.',
  flash: [['Klasszikus valószínűség', 'kedvező / összes eset'], ['Komplementer esemény valószínűsége', '$1 - P(A)$'], ['Két kocka összes esete', '36'], ['Két kocka: összeg 7 valószínűsége', '$\\frac{6}{36} = \\frac{1}{6}$']],
  q: [
    { id: 'mat-val-01', st: 'klasszikus', d: 1, type: 'mc', q: 'Egy 32 lapos magyar kártyacsomagban 8 piros lap van. Mekkora a valószínűsége, hogy véletlenszerűen húzva piros lapot kapunk?', opts: ['$\\frac{1}{4}$', '$\\frac{1}{8}$', '$\\frac{8}{24}$', '$\\frac{1}{32}$'], a: 0,
      h: ['Kedvező esetek: 8, összes eset: 32.', '$\\frac{8}{32}$ egyszerűsítve?'],
      steps: ['$P = \\frac{8}{32} = \\frac{1}{4}$'],
      exp: '$\\frac{8}{32} = \\frac{1}{4} = 0{,}25$.', simple: 'Minden negyedik lap piros (4 szín van, mindegyikből 8 lap).',
      why: { 1: 'A 8 a kedvező esetek száma, nem a nevező.', 2: 'A nevezőbe az összes eset (32) kerül, nem a nem piros lapok száma.', 3: 'Ez egy konkrét lap kihúzásának esélye.' }, pts: 2 },
    { id: 'mat-val-02', st: 'komplementer', d: 2, type: 'num', q: 'Egy szabályos érmét 4-szer feldobunk. Mekkora a valószínűsége, hogy **legalább egyszer** fejet dobunk? (Tizedestörtként, 4 tizedesre)', a: 0.9375, tol: 0.0006,
      h: ['Számold ki az ellentett esemény valószínűségét: egyszer sem dobunk fejet!', 'Egyszer sem fej = mind a 4 írás: $\\left(\\frac{1}{2}\\right)^4$'],
      steps: ['Ellentett esemény: mind a 4 dobás írás.', '$P(\\text{4 írás}) = \\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16} = 0{,}0625$', '$P(\\text{legalább 1 fej}) = 1 - 0{,}0625 = 0{,}9375$'],
      exp: 'A „legalább egy” esemény valószínűsége: $1 - \\frac{1}{16} = \\frac{15}{16} = 0{,}9375$.',
      simple: 'Az összes 16 lehetséges dobássorozatból csak egyetlen olyan van, amelyikben nincs fej (IIII). A többi 15 jó.', pts: 3 },
    { id: 'mat-val-03', st: 'két kocka', d: 2, type: 'mc', q: 'Két kockával dobunk. Melyik összeg a legvalószínűbb?', opts: ['7', '12', '6 és 8 egyformán, és ezek a legvalószínűbbek', 'Minden összeg egyformán valószínű'], a: 0,
      h: ['Számold meg, hány módon jöhet ki egy-egy összeg!', 'A 7: (1;6), (2;5), (3;4), (4;3), (5;2), (6;1)'],
      steps: ['A 7 hatféleképpen jöhet ki – ez a legtöbb.', 'A 6 és a 8 ötféleképpen.', 'A 12 csak egyféleképpen (6;6).'],
      exp: 'A 7-es összegnek 6 kedvező esete van a 36-ból – ez a legtöbb.', simple: 'A szélső összegek (2, 12) csak egy módon jönnek ki, a középsők sokféleképpen. A legtöbb a 7.',
      why: { 1: 'A 12 csak a (6;6) dobással jön ki: $\\frac{1}{36}$.', 2: 'A 6 és 8 öt-öt esettel jön ki, a 7 hattal.', 3: 'Az összegek nem egyformán valószínűek.' }, pts: 2 },
  ],
});

// ===================== VIZSGAFELADATOK (II. rész mintájára, saját készítésű) =====================
const examTasks = [
  { id: 'mat-IIA-1', type: 'task', tid: 'masodfoku', d: 3, q: 'Egy osztály kirándulásának buszköltsége 60 000 Ft, amelyet a résztvevők egyenlően fizetnek ki. Ha 5 diákkal többen mennének, mindenkinek 400 Ft-tal kevesebbet kellene fizetnie.',
    parts: [
      { q: 'Hány diák megy a kirándulásra? (A vizsgán az egyenletet és a megoldás menetét is le kell írni!)', a: 25, pts: 7, unit: 'fő',
        steps: ['Legyen $x$ a résztvevők száma; egy fő $\\frac{60\\,000}{x}$ Ft-ot fizet.', 'Ha 5-tel többen mennének: $\\frac{60\\,000}{x+5} = \\frac{60\\,000}{x} - 400$.', 'Szorzás $x(x+5)$-tel: $60\\,000x = 60\\,000(x+5) - 400x(x+5)$.', 'Rendezve: $400x^2 + 2000x - 300\\,000 = 0$, osztva 400-zal: $x^2 + 5x - 750 = 0$.', '$D = 25 + 3000 = 3025$, $\\sqrt{D} = 55$, $x = \\frac{-5 \\pm 55}{2}$ → $x = 25$ (a $-30$ nem lehet létszám).', 'Ellenőrzés: $60\\,000 : 25 = 2400$ Ft; $60\\,000 : 30 = 2000$ Ft; a különbség 400 Ft ✓'],
        rubric: [{ p: 1, t: 'az ismeretlen megválasztása, a fejenkénti költség felírása ($60\\,000/x$)' }, { p: 2, t: 'helyes egyenlet felírása' }, { p: 2, t: 'rendezés másodfokú egyenletté ($x^2 + 5x - 750 = 0$)' }, { p: 1, t: 'a megoldóképlet helyes alkalmazása, a negatív gyök kizárása' }] },
      { q: 'Mennyit fizet egy diák?', a: 2400, pts: 2, unit: 'Ft', steps: ['$60\\,000 : 25 = 2\\,400$ Ft.'], rubric: [{ p: 1, t: 'helyes osztás a kiszámolt létszámmal' }] },
      { q: 'A diákok 40%-a lány. Hány fiú megy a kirándulásra?', a: 15, pts: 3, unit: 'fő', steps: ['Lányok: $25\\cdot0{,}4 = 10$.', 'Fiúk: $25 - 10 = 15$ (vagy $25\\cdot0{,}6 = 15$).'], rubric: [{ p: 1, t: 'a lányok (vagy fiúk) arányának helyes értelmezése' }, { p: 1, t: 'a lányok száma: 10' }] },
    ] },
  { id: 'mat-IIA-2', type: 'task', tid: 'koord', d: 3, q: 'Adott a koordináta-rendszerben az $A(-2; 1)$, a $B(4; 3)$ és a $C(2; 9)$ pont.',
    parts: [
      { q: 'Mekkora az AB szakasz hossza? (Két tizedesre kerekítve)', a: 6.32, tol: 0.02, pts: 3, ans: '$\\sqrt{40} \\approx 6{,}32$',
        steps: ['$\\vec{AB} = (4 - (-2); 3 - 1) = (6; 2)$', '$|AB| = \\sqrt{6^2 + 2^2} = \\sqrt{40} \\approx 6{,}32$'], rubric: [{ p: 1, t: 'a koordináták különbségei' }, { p: 1, t: 'helyes képlet a távolságra' }] },
      { q: 'Mennyi az AB egyenes meredeksége? (Tizedestört alakban, két tizedesre)', a: 0.33, tol: 0.006, pts: 2, ans: '$\\frac{1}{3} \\approx 0{,}33$',
        steps: ['$m_{AB} = \\frac{3 - 1}{4 - (-2)} = \\frac{2}{6} = \\frac{1}{3}$'], rubric: [{ p: 1, t: 'meredekség képlete, helyes behelyettesítés' }] },
      { q: 'Mennyi a BC egyenes meredeksége?', a: -3, pts: 2,
        steps: ['$m_{BC} = \\frac{9 - 3}{2 - 4} = \\frac{6}{-2} = -3$'], rubric: [{ p: 1, t: 'helyes behelyettesítés' }] },
      { q: 'Igazold, hogy a háromszögnek B-nél derékszöge van! Melyik a helyes indoklás?', type: 'mc', opts: ['m(AB) · m(BC) = (1/3) · (−3) = −1, tehát AB és BC merőleges', '|AB| = |BC|, ezért B-nél derékszög van', 'm(AB) + m(BC) = 0, ezért merőlegesek'], a: 0, pts: 2, ans: '$m_{AB}\\cdot m_{BC} = -1$',
        steps: ['Két egyenes akkor merőleges, ha meredekségeik szorzata $-1$.', '$\\frac{1}{3}\\cdot(-3) = -1$ ✓, tehát $AB \\perp BC$, B-nél derékszög van.', '(Vektorokkal is igazolható: $\\vec{BA} = (-6; -2)$, $\\vec{BC} = (-2; 6)$, skaláris szorzatuk $12 - 12 = 0$.)'], rubric: [{ p: 1, t: 'a merőlegesség feltételének ismerete' }, { p: 1, t: 'helyes következtetés' }] },
      { q: 'Mekkora az ABC háromszög területe?', a: 20, pts: 3, unit: 'területegység',
        steps: ['$|BC| = \\sqrt{(-2)^2 + 6^2} = \\sqrt{40}$', 'Derékszögű háromszög területe a befogók szorzatának fele: $T = \\frac{\\sqrt{40}\\cdot\\sqrt{40}}{2} = \\frac{40}{2} = 20$'], rubric: [{ p: 1, t: '$|BC|$ kiszámítása' }, { p: 1, t: 'a derékszögű háromszög területképlete' }] },
    ] },
  { id: 'mat-IIA-3', type: 'task', tid: 'stat', d: 3, q: 'Egy 12 fős szakkör tagjainak egy heti sportolással töltött ideje (órában): 2, 5, 3, 4, 6, 3, 8, 4, 3, 5, 2, 3.',
    parts: [
      { q: 'Mennyi az adatok átlaga?', a: 4, pts: 2, steps: ['Összeg: $2+5+3+4+6+3+8+4+3+5+2+3 = 48$', 'Átlag: $48 : 12 = 4$ óra'], rubric: [{ p: 1, t: 'az összeg helyes kiszámítása' }] },
      { q: 'Mennyi az adatok mediánja?', a: 3.5, pts: 2, steps: ['Rendezve: 2, 2, 3, 3, 3, **3, 4**, 4, 5, 5, 6, 8', '12 adat → a 6. és 7. átlaga: $(3 + 4) : 2 = 3{,}5$'], rubric: [{ p: 1, t: 'rendezés' }] },
      { q: 'Mennyi a módusz?', a: 3, pts: 1, steps: ['A 3 fordul elő a legtöbbször (4-szer).'] },
      { q: 'Mennyi az adatok szórása? (Két tizedesre kerekítve)', a: 1.68, tol: 0.02, pts: 4, steps: ['Eltérések az átlagtól (4): −2, 1, −1, 0, 2, −1, 4, 0, −1, 1, −2, −1', 'Négyzetek: 4, 1, 1, 0, 4, 1, 16, 0, 1, 1, 4, 1 → összeg: 34', 'Szórás: $\\sqrt{34 : 12} = \\sqrt{2{,}8\\overline{3}} \\approx 1{,}68$'], rubric: [{ p: 1, t: 'eltérések az átlagtól' }, { p: 1, t: 'eltérésnégyzetek összege' }, { p: 1, t: 'osztás és gyökvonás' }] },
      { q: 'Véletlenszerűen kiválasztunk egy tagot. Mekkora valószínűséggel sportol legalább 5 órát? (Tizedestörtként, két tizedesre)', a: 0.33, tol: 0.006, pts: 3, ans: '$\\frac{4}{12} = \\frac{1}{3} \\approx 0{,}33$', steps: ['Legalább 5 óra: 5, 6, 8, 5 → 4 fő', '$P = \\frac{4}{12} = \\frac{1}{3} \\approx 0{,}33$'], rubric: [{ p: 1, t: 'kedvező esetek száma (4)' }, { p: 1, t: 'klasszikus képlet alkalmazása' }] },
    ] },
  { id: 'mat-IIA-4', type: 'task', tid: 'sorozat', d: 3, q: 'Egy könyvtár olvasótermében az első napon 120 könyvet kölcsönöztek ki. A kölcsönzések száma minden nap 15-tel nőtt az előző naphoz képest (30 napon át).',
    parts: [
      { q: 'Hány könyvet kölcsönöztek ki a 10. napon?', a: 255, pts: 3, steps: ['Számtani sorozat: $a_1 = 120$, $d = 15$', '$a_{10} = 120 + 9\\cdot15 = 255$'], rubric: [{ p: 1, t: 'számtani sorozat felismerése, $a_1$ és $d$' }, { p: 1, t: 'helyes képlet' }] },
      { q: 'Összesen hány könyvet kölcsönöztek ki az első 30 napon?', a: 10125, pts: 4, steps: ['$a_{30} = 120 + 29\\cdot15 = 555$', '$S_{30} = \\frac{120 + 555}{2}\\cdot30 = 337{,}5\\cdot30 = 10\\,125$'], rubric: [{ p: 1, t: '$a_{30}$ kiszámítása' }, { p: 1, t: 'összegképlet' }, { p: 1, t: 'helyes behelyettesítés' }] },
      { q: 'Hányadik napon kölcsönöztek ki először legalább 400 könyvet?', a: 20, pts: 5, steps: ['$120 + (n-1)\\cdot15 \\ge 400$', '$(n-1)\\cdot15 \\ge 280$ → $n - 1 \\ge 18{,}67$ → $n \\ge 19{,}67$', 'A legkisebb egész: $n = 20$.', 'Ellenőrzés: $a_{19} = 390$, $a_{20} = 405$ ✓'], rubric: [{ p: 2, t: 'egyenlőtlenség felírása' }, { p: 1, t: 'megoldása' }, { p: 1, t: 'egészre kerekítés helyes indoklása' }] },
    ] },
  { id: 'mat-IIB-1', type: 'task', tid: 'penzugy', d: 3, q: 'Anna 18. születésnapjától kezdve minden év elején 150 000 Ft-ot tesz egy megtakarítási számlára, amely évi 5%-os kamatos kamatot fizet (az év végén írják jóvá).',
    parts: [
      { q: 'Mennyi pénz lesz a számlán az első év végén?', a: 157500, pts: 2, unit: 'Ft', steps: ['$150\\,000\\cdot1{,}05 = 157\\,500$ Ft'], rubric: [{ p: 1, t: 'a kamatos szorzó (1,05) helyes alkalmazása' }] },
      { q: 'Mennyi pénz lesz a számlán az 5. év végén (öt befizetés után)? (Egész Ft-ra)', a: 870287, tol: 2, pts: 7, unit: 'Ft', steps: ['Befizetések felnövekedett értéke: $150\\,000\\cdot1{,}05^5 + 150\\,000\\cdot1{,}05^4 + \\dots + 150\\,000\\cdot1{,}05$', 'Mértani sorozat: $a_1 = 150\\,000\\cdot1{,}05 = 157\\,500$, $q = 1{,}05$, $n = 5$', '$S_5 = 157\\,500\\cdot\\frac{1{,}05^5 - 1}{0{,}05} \\approx 157\\,500\\cdot5{,}52563 \\approx 870\\,287$ Ft (kerekítési eltérés ±1 Ft)'], rubric: [{ p: 2, t: 'annak felismerése, hogy a felnövekedett értékek mértani sorozatot alkotnak' }, { p: 2, t: 'helyes $a_1$, $q$, $n$' }, { p: 2, t: 'az összegképlet helyes alkalmazása' }] },
      { q: 'Anna egy másik bankban egyszerre teszi be a 750 000 Ft-ot 5 évre, évi 4,5%-os kamatos kamatra. Melyik a kedvezőbb a 5. év végén? Írd be, mennyi pénze lenne a második esetben! (Egész Ft-ra)', a: 934636, tol: 2, pts: 8, unit: 'Ft', steps: ['$750\\,000\\cdot1{,}045^5 \\approx 750\\,000\\cdot1{,}24618 \\approx 934\\,636$ Ft', 'Ez több, mint 870 287 Ft – az egyszeri befizetés kedvezőbb, mert a teljes összeg már az első évtől kamatozik.'], rubric: [{ p: 2, t: 'kamatos kamat képlete' }, { p: 2, t: 'helyes számolás' }, { p: 2, t: 'összehasonlítás és szöveges válasz' }] },
    ] },
  { id: 'mat-IIB-2', type: 'task', tid: 'valsz', d: 3, q: 'Egy dobozban 6 piros és 4 kék golyó van. Visszatevés nélkül kihúzunk 3 golyót.',
    parts: [
      { q: 'Hányféleképpen húzhatunk ki 3 golyót (a sorrend nem számít)?', a: 120, pts: 3, steps: ['$\\binom{10}{3} = \\frac{10\\cdot9\\cdot8}{6} = 120$'], rubric: [{ p: 1, t: 'kombináció felismerése' }, { p: 1, t: 'helyes számolás' }] },
      { q: 'Mekkora a valószínűsége, hogy mindhárom golyó piros? (Tizedestörtként, 4 tizedesre)', a: 0.1667, tol: 0.0006, pts: 4, ans: '$\\frac{20}{120} = \\frac{1}{6} \\approx 0{,}1667$', steps: ['Kedvező: $\\binom{6}{3} = 20$', '$P = \\frac{20}{120} = \\frac{1}{6} \\approx 0{,}1667$'], rubric: [{ p: 2, t: 'kedvező esetek száma' }, { p: 1, t: 'hányados' }] },
      { q: 'Mekkora a valószínűsége, hogy pontosan 2 piros golyót húzunk? (4 tizedesre)', a: 0.5, tol: 0.0006, pts: 5, steps: ['2 piros: $\\binom{6}{2} = 15$, 1 kék: $\\binom{4}{1} = 4$', 'Kedvező: $15\\cdot4 = 60$', '$P = \\frac{60}{120} = 0{,}5$'], rubric: [{ p: 2, t: 'a két kiválasztás szorzata' }, { p: 1, t: 'helyes számolás' }, { p: 1, t: 'valószínűség' }] },
      { q: 'Mekkora a valószínűsége, hogy legalább 1 kék golyót húzunk? (4 tizedesre)', a: 0.8333, tol: 0.0006, pts: 5, steps: ['Komplementer: egyik sem kék = mindhárom piros: $\\frac{1}{6}$', '$P = 1 - \\frac{1}{6} = \\frac{5}{6} \\approx 0{,}8333$'], rubric: [{ p: 2, t: 'komplementer esemény felismerése' }, { p: 2, t: 'helyes számolás' }] },
    ] },
  { id: 'mat-IIB-3', type: 'task', tid: 'ter', d: 3, q: 'Egy henger alakú víztartály belső átmérője 1,2 m, magassága 1,5 m. A tartály tetejére egy kúp alakú tető kerül, amelynek alapköre megegyezik a henger alapkörével, magassága 0,8 m.',
    parts: [
      { q: 'Hány liter víz fér a tartályba (a henger részbe)? (Egész literre kerekítve)', a: 1696, tol: 2, pts: 5, unit: 'liter', steps: ['$r = 0{,}6$ m', '$V = r^2\\pi m = 0{,}36\\pi\\cdot1{,}5 = 0{,}54\\pi \\approx 1{,}6965$ m³', '$1{,}6965$ m³ $= 1\\,696{,}5$ dm³ ≈ 1 696 liter (1 697 is elfogadható kerekítés)'], rubric: [{ p: 1, t: 'sugár helyes meghatározása (0,6 m)' }, { p: 2, t: 'térfogatképlet és behelyettesítés' }, { p: 1, t: 'átváltás literre' }] },
      { q: 'Mekkora a kúp alakú tető alkotója (oldalél hossza)? (Méterben, két tizedesre)', a: 1, tol: 0.011, pts: 4, unit: 'm', steps: ['Pitagorasz: $a = \\sqrt{0{,}6^2 + 0{,}8^2} = \\sqrt{0{,}36 + 0{,}64} = 1$ m'], rubric: [{ p: 2, t: 'a derékszögű háromszög felismerése' }, { p: 1, t: 'helyes számolás' }] },
      { q: 'Hány m² lemez kell a kúp palástjához? (Két tizedesre)', a: 1.88, tol: 0.02, pts: 4, unit: 'm²', steps: ['Palást: $P = r\\pi a = 0{,}6\\cdot\\pi\\cdot1 \\approx 1{,}885$ m²'], rubric: [{ p: 2, t: 'palástképlet' }, { p: 1, t: 'helyes számolás' }] },
      { q: 'A tartályt percenként 12 liter vízzel töltik. Hány perc alatt telik meg a henger rész (egész percre felfelé kerekítve)?', a: 142, tol: 0, pts: 4, unit: 'perc', steps: ['$1\\,696{,}5 : 12 \\approx 141{,}4$ perc', 'Felfelé kerekítve: 142 perc.'], rubric: [{ p: 2, t: 'osztás a térfogattal' }, { p: 1, t: 'értelmes kerekítés' }] },
    ] },
  { id: 'mat-IIB-4', type: 'task', tid: 'fuggveny', d: 3, q: 'Egy labdát elrúgnak; a labda talajtól mért magassága (méterben) a rúgás után eltelt $t$ másodpercben: $h(t) = -5t^2 + 20t$ ($0 \\le t \\le 4$).',
    parts: [
      { q: 'Milyen magasan van a labda 1 másodperc múlva?', a: 15, pts: 2, unit: 'm', steps: ['$h(1) = -5 + 20 = 15$ m'], rubric: [{ p: 1, t: 'behelyettesítés' }] },
      { q: 'Hány másodperc múlva éri el a labda a legnagyobb magasságot?', a: 2, pts: 5, unit: 's', steps: ['Teljes négyzet: $h(t) = -5(t^2 - 4t) = -5(t - 2)^2 + 20$', 'A maximum $t = 2$-nél van.'], rubric: [{ p: 2, t: 'teljes négyzetté alakítás (vagy a zérushelyek felezőpontja)' }, { p: 2, t: 'maximumhely' }] },
      { q: 'Mekkora a legnagyobb magasság?', a: 20, pts: 3, unit: 'm', steps: ['$h(2) = -20 + 40 = 20$ m'], rubric: [{ p: 1, t: 'helyes behelyettesítés' }] },
      { q: 'Mennyi ideig van a labda 15 m-nél magasabban?', a: 2, pts: 7, unit: 's', steps: ['$-5t^2 + 20t > 15$ → $t^2 - 4t + 3 < 0$', 'Gyökök: $t = 1$ és $t = 3$', 'A labda $1 < t < 3$ között van 15 m felett: 2 másodpercig.'], rubric: [{ p: 2, t: 'egyenlőtlenség felírása' }, { p: 2, t: 'a másodfokú egyenlet megoldása' }, { p: 2, t: 'a megoldáshalmaz helyes értelmezése' }] },
    ] },
];
examTasks.forEach(t => { t.src = 'own'; t.exp = 'Ez egy saját készítésű, a hivatalos II. részes feladatok mintájára szerkesztett gyakorlófeladat.'; });

const formulas = `## Hogyan használd a függvénytáblázatot?
Az érettségin **bármely engedélyezett függvénytáblázatot** használhatod (akár többet is). A legtöbb képlet benne van – a cél, hogy **gyorsan megtaláld**!

:::tip Gyakorlási tipp
Ragassz színes jelölőcetliket a gyakran használt oldalakra: másodfokú egyenlet, sorozatok, kamatos kamat, terület- és térfogatképletek, trigonometria, koordinátageometria, statisztika.
:::

## A számológép használata
- **DEG** mód (fok) a trigonometriához! Próba: $\\sin 30° = 0{,}5$.
- Hatvány: $x^y$ vagy ^ gomb; gyök: √; logaritmus: log (10-es alapú), ln.
- Kombináció: **nCr** (pl. 10 nCr 3 = 120); faktoriális: x!
- Statisztika: STAT mód – átlag ($\\bar{x}$), szórás ($\\sigma_x$).
- Kerekítés: csak a **végeredményt** kerekítsd; részeredményeket tárold a memóriában (Ans gomb)!

## Algebra
| | |
|---|---|
| $(a \\pm b)^2$ | $a^2 \\pm 2ab + b^2$ |
| $a^2 - b^2$ | $(a+b)(a-b)$ |
| másodfokú megoldóképlet | $x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ |
| Viète | $x_1 + x_2 = -\\frac{b}{a}$, $x_1 x_2 = \\frac{c}{a}$ |
| hatványok | $a^m a^n = a^{m+n}$, $(a^m)^n = a^{mn}$, $a^{-n} = \\frac{1}{a^n}$ |
| logaritmus | $\\log_a b = c \\iff a^c = b$; $\\log_a b = \\frac{\\lg b}{\\lg a}$ |

## Sorozatok, pénzügy
| | |
|---|---|
| számtani | $a_n = a_1 + (n-1)d$, $S_n = \\frac{a_1 + a_n}{2}n$ |
| mértani | $a_n = a_1 q^{n-1}$, $S_n = a_1\\frac{q^n - 1}{q - 1}$ |
| kamatos kamat | $t_n = t_0\\left(1 + \\frac{p}{100}\\right)^n$ |

## Geometria
| | |
|---|---|
| Pitagorasz | $a^2 + b^2 = c^2$ |
| sin, cos, tg | szemközti/átfogó, szomszédos/átfogó, szemközti/szomszédos |
| koszinusztétel | $c^2 = a^2 + b^2 - 2ab\\cos\\gamma$ |
| szinusztétel | $\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta}$ |
| háromszög területe | $\\frac{a m_a}{2} = \\frac{ab\\sin\\gamma}{2}$ |
| kör | $K = 2r\\pi$, $T = r^2\\pi$ |
| körcikk | $T = r^2\\pi\\frac{\\alpha}{360°}$, ív: $2r\\pi\\frac{\\alpha}{360°}$ |
| henger | $V = r^2\\pi m$ |
| kúp | $V = \\frac{r^2\\pi m}{3}$, palást: $r\\pi a$ |
| gömb | $V = \\frac{4r^3\\pi}{3}$, $A = 4r^2\\pi$ |

## Koordinátageometria
| | |
|---|---|
| távolság | $\\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$ |
| meredekség | $m = \\frac{y_2 - y_1}{x_2 - x_1}$ |
| egyenes | $y - y_0 = m(x - x_0)$ |
| kör | $(x-u)^2 + (y-v)^2 = r^2$ |

## Statisztika, valószínűség
| | |
|---|---|
| átlag | $\\bar{x} = \\frac{x_1 + \\ldots + x_n}{n}$ |
| szórás | $\\sigma = \\sqrt{\\frac{\\sum(x_i - \\bar{x})^2}{n}}$ |
| klasszikus valószínűség | $P = \\frac{k}{n}$ |
| binomiális együttható | $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ |`;

export default {
  id: 'mat', name: 'Matematika', short: 'Matek', icon: '📐',
  intro: OFFICIAL.mat + `

### Hogyan készülj?
1. Menj végig a témakörökön a **leckékkel** – kezdd az alapokkal (Számok, Százalék, Egyenletek).
2. Gyakorolj **segítséggel**, majd **önállóan** – a generált feladatokkal végtelen sok gyakorlási lehetőséged van.
3. Havonta írj **próbaérettségit** időre.
4. A végén oldj meg hivatalos feladatsorokat az Oktatási Hivatal honlapjáról.`,
  topics: T,
  examTasks,
  extras: { formulas },
  mock: {
    title: 'Matematika próbaérettségi (középszint)',
    summary: '180 perc · I. rész: 45 perc, 30 pont · II. rész: 135 perc, 70 pont',
    intro: 'A próbaérettségi a hivatalos középszintű írásbeli felépítését követi. Az **I. részben** rövid feladatok vannak (itt elég a végeredmény), a **II. részben** összetett, több lépéses feladatok. Készíts elő papírt, számológépet és függvénytáblázatot – a II. rész feladatait írd le papíron is, mintha élesben lenne!',
    oralNote: 'a szóbelit (amely csak 12–25% közötti írásbeli eredménynél kell) nem tartalmazza',
    shortOption: true,
    parts: [
      { id: 'I', title: 'I. rész', minutes: 45, points: 30, note: 'Rövid feladatok, a végeredményt kell megadni.',
        items: [{ pool: { d: [1], types: ['mc', 'num', 'tf'], gens: ['szazalek-resz', 'elsofoku-egyenlet', 'pitagorasz', 'statisztika', 'logaritmus', 'szamtani-n'] }, n: 6, pts: 2 }, { pool: { d: [2], types: ['mc', 'num'], gens: ['masodfoku-gyokok', 'kombinatorika', 'halmaz-unio', 'kocka-valsz', 'meredekseg', 'egyenletrendszer'] }, n: 6, pts: 3 }] },
      { id: 'II', title: 'II. rész', minutes: 135, points: 70, note: 'II.A: 3 kötelező feladat (36 pont). II.B: 3 feladatból 2-t kell értékeltetni (2 × 17 pont).',
        choose: 'A II.B feladatok közül (a jelölőnégyzettel ellátott feladatok) **pontosan kettőt** jelölj be értékelésre! A hivatalos vizsgán a nem értékelendő feladat számát kell beírni a kijelölt négyzetbe; ha ezt elmulasztod, a sorrendben utolsó feladatot nem értékelik.',
        items: [{ tasks: ['mat-IIA-1', 'mat-IIA-2', 'mat-IIA-3', 'mat-IIA-4'], n: 3 }, { tasks: ['mat-IIB-1', 'mat-IIB-2', 'mat-IIB-3', 'mat-IIB-4'], n: 3, group: 'B', need: 2 }] },
    ],
  },
  oral: {
    short: 'Középszinten csak akkor kell szóbelizni, ha az írásbeli 12% és 25% közötti. Ekkor 50 pont: elmélet 15, feladatok 30, kommunikáció 5.',
    intro: `## Mikor kell matematikából szóbelizni?
Középszinten **csak akkor**, ha az írásbeli eredményed legalább 12%, de nem éri el a 25%-ot. A szóbeli ilyenkor 50 pontos: elméleti kérdés(ek) 15 pont, feladatok 30 pont, matematikai kommunikáció 5 pont.

## Hogyan épül fel egy tétel?
A tétel egy témakörhöz kapcsolódik: definíciók, tételek kimondása (egyes tételeknél bizonyítás is), és ehhez kapcsolódó feladatok. A felkészülési idő legalább 30 perc.

:::tip Mit értékelnek?
A fogalmak pontos kimondását, a tételek helyes alkalmazását, a feladatmegoldás menetét és azt, hogy **érthetően, a matematikai szaknyelvet használva** magyarázol.
:::`,
    prepMin: 30, talkMin: 15, timeNote: 'Felkészülési idő legalább 30 perc, felelet legfeljebb 15 perc (középszint).',
    rubric: [{ c: 'Elméleti rész (definíciók, tételek)', p: 15, d: 'Pontos definíciók, tételek helyes kimondása, a bizonyítás (ha kérik) logikus menete.' }, { c: 'Feladatok megoldása', p: 30, d: 'Helyes megoldási terv, pontos számolás, ellenőrzés, válasz.' }, { c: 'Matematikai kommunikáció', p: 5, d: 'Érthető, összefüggő előadás, helyes szaknyelv, önálló felelet.' }],
    items: [
      { id: 'sorozatok', title: 'Számtani és mértani sorozatok', kind: 'Saját mintatétel', outline: ['Definíció: számtani sorozat (különbség d), mértani sorozat (hányados q).', 'Az n-edik tag képlete mindkettőre, magyarázattal.', 'Összegképletek; a számtani sorozat összegképletének bizonyítása (Gauss-féle párosítás: kétszer felírjuk az összeget, egyszer fordított sorrendben).', 'Alkalmazás: kamatos kamat, gyűjtőjáradék.', 'Feladat: pl. „Egy számtani sorozat 3. tagja 10, 8. tagja 25. Mennyi az első 10 tag összege?”'],
        answer: `**Definíció.** Számtani sorozatnak nevezzük azt a sorozatot, amelyben bármely tag és az azt megelőző tag különbsége állandó; ezt különbségnek ($d$) nevezzük. Mértani sorozatban bármely tag és az előző tag hányadosa állandó ($q$), és egyik tag sem nulla.

**Képletek.** Számtani: $a_n = a_1 + (n-1)d$. Mértani: $a_n = a_1q^{n-1}$.

**Összegképlet bizonyítása (számtani).** Írjuk fel $S_n$-t kétszer, egyszer növekvő, egyszer csökkenő sorrendben, és adjuk össze a két sort tagonként. Minden oszlopban az összeg $a_1 + a_n$ (mert amennyivel nő az egyik tag, annyival csökken a másik). $n$ oszlop van, így $2S_n = n(a_1 + a_n)$, vagyis $S_n = \\frac{a_1 + a_n}{2}\\cdot n$.

**Feladat.** $a_8 - a_3 = 5d = 15$ → $d = 3$, $a_1 = 10 - 6 = 4$, $a_{10} = 4 + 27 = 31$, $S_{10} = \\frac{4 + 31}{2}\\cdot10 = 175$.`,
        followups: ['Mi a különbség a számtani és a mértani sorozat között?', 'Mondj egy hétköznapi példát mértani sorozatra!', 'Mi történik, ha egy mértani sorozat hányadosa 0 és 1 közötti?'], tips: 'A bizonyításnál rajzold fel a két sort egymás alá – a vizsgáztató így pontosan látja a gondolatmenetet.' },
      { id: 'pitagorasz', title: 'Derékszögű háromszög, Pitagorasz-tétel, szögfüggvények', kind: 'Saját mintatétel', outline: ['A derékszögű háromszög részei: befogók, átfogó.', 'A Pitagorasz-tétel kimondása (és megfordítása).', 'Szögfüggvények definíciója derékszögű háromszögben.', 'Nevezetes szögek szögfüggvényei (30°, 45°, 60°).', 'Feladat: létra, lejtő vagy árnyék-feladat.'],
        answer: `**Pitagorasz-tétel:** Bármely derékszögű háromszögben a befogók négyzetösszege egyenlő az átfogó négyzetével: $a^2 + b^2 = c^2$. **Megfordítása:** ha egy háromszögben két oldal négyzetösszege egyenlő a harmadik oldal négyzetével, akkor a háromszög derékszögű.

**Szögfüggvények:** $\\sin\\alpha = \\frac{a}{c}$ (szemközti befogó / átfogó), $\\cos\\alpha = \\frac{b}{c}$ (szomszédos befogó / átfogó), $\\tg\\alpha = \\frac{a}{b}$.

**Feladat:** Egy 4 m-es létra alja 1,5 m-re van a faltól. Milyen magasra ér? $m = \\sqrt{16 - 2{,}25} \\approx 3{,}71$ m. A létra és a talaj szöge: $\\cos\\alpha = \\frac{1{,}5}{4}$ → $\\alpha \\approx 68{,}0°$.`,
        followups: ['Mikor használhatjuk a Pitagorasz-tételt?', 'Mennyi sin 30° és cos 60°? Miért egyenlők?', 'Hogyan számolod ki a szöget, ha két oldal ismert?'] },
      { id: 'valsz-oral', title: 'Klasszikus valószínűség és kombinatorika', kind: 'Saját mintatétel', outline: ['Esemény, eseménytér, biztos és lehetetlen esemény.', 'Klasszikus valószínűségi modell: $P = \\frac{k}{n}$, feltétele.', 'Komplementer esemény.', 'Permutáció, kombináció – mikor melyik.', 'Feladat: kártyahúzás vagy kockadobás.'],
        answer: `**Klasszikus modell:** ha egy kísérletnek véges sok, egyenlően valószínű kimenetele van, akkor egy A esemény valószínűsége a kedvező kimenetelek ($k$) és az összes kimenetel ($n$) hányadosa: $P(A) = \\frac{k}{n}$.

**Komplementer:** $P(\\bar{A}) = 1 - P(A)$.

**Feladat:** Két kockával dobva mekkora az esélye, hogy az összeg legalább 10? Kedvező: (4;6), (5;5), (6;4), (5;6), (6;5), (6;6) → 6 eset; $P = \\frac{6}{36} = \\frac{1}{6}$.`,
        followups: ['Mondj példát olyan kísérletre, ahol nem egyenlő valószínűségűek a kimenetelek!', 'Mikor számít a sorrend?', 'Mekkora lehet egy valószínűség legkisebb és legnagyobb értéke?'] },
    ],
  },
};
