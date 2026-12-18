// TÖRTÉNELEM – középszint. Saját készítésű tananyag és gyakorlófeladatok.
// A témakörök csoportosítása saját, a hivatalos követelmények korszakait követi.
import { OFFICIAL } from './official.js';

const T = [];

T.push({
  id: 'tor-alap', title: 'Történelmi alapkészségek: idő, tér, források', group: 'Alapok', prio: 1, w: 2, est: 40, prereq: [],
  need: 'Időszámítás (Kr. e. / Kr. u., évszázadok), forrástípusok és forráselemzés, térképolvasás, ok–következmény gondolkodás.',
  sum: '- Évszázad: az 1848-as év a **19.** században van (1801–1900).\n- Kr. e. időpontoknál a nagyobb szám a régebbi.\n- Forráselemzés: ki, mikor, kinek, milyen céllal készítette? Mit állít, és mit hagy ki?\n- Ok–következmény: előzmény → esemény → következmény.',
  lesson: `## Időszámítás
- **Kr. e.** (Krisztus előtt) és **Kr. u.** (Krisztus után). Kr. e.-ben visszafelé számolunk: a Kr. e. 500 régebbi, mint a Kr. e. 200.
- **Évszázad:** az 1. század az 1–100. év, a 19. század az 1801–1900. év. Gyors szabály: az évszám első két jegyéhez adj 1-et (1848 → 18 + 1 = **19.** század), kivéve a kerek „00” éveket (1900 → 19. század).
- **Évezred:** a 2. évezred: 1001–2000.

## Forrástípusok
| Típus | Példák |
|---|---|
| írott forrás | oklevél, törvény, levél, napló, újságcikk, statisztika |
| tárgyi forrás | régészeti lelet, épület, pénzérme |
| képi forrás | festmény, fénykép, plakát, karikatúra |
| szóbeli forrás | visszaemlékezés, interjú |

:::tip A forráselemzés kérdései
1. **Ki** készítette, **mikor**, **kinek** szólt?
2. **Mi a célja?** (tájékoztat, meggyőz, propaganda?)
3. **Mit állít** a forrás? Mit tudunk meg belőle?
4. **Hiteles-e?** Mit hallgat el? Mennyire elfogult?
:::

## Térképolvasás
Nézd meg: a **jelmagyarázatot**, a **méretarányt**, az **égtájakat**, és azt, hogy **milyen időpontot** ábrázol a térkép. Az érettségin a történelmi atlasz használható!

## Ok és következmény
Minden eseménynek vannak **előzményei** (hosszú és rövid távú okok, kiváltó ok) és **következményei** (rövid és hosszú távú). Pl. az első világháború kiváltó oka a szarajevói merénylet, de mélyebb okai a nagyhatalmi ellentétek voltak.`,
  examples: [`**Feladat:** Melyik évszázadban volt a mohácsi csata (1526)?

**Megoldás:** 15 + 1 = **16. század** (1501–1600).`],
  mistakes: '- 1848-at a 18. századba teszik.\n- Kr. e. évszámok sorrendjét fordítva rakják.\n- A forrás állítását tényként kezelik, a szerző szándékát nem vizsgálják.',
  tip: 'Évszázad = első két jegy + 1 (kivéve a „00”-ra végződő éveket).',
  exam: 'Az I. rész rövid feladatai szinte mind forrásokra (szöveg, kép, térkép, táblázat) épülnek.',
  flash: [['1848 melyik század?', '19. század'], ['Kr. e. 753 és Kr. e. 509 közül melyik a korábbi?', 'Kr. e. 753'], ['A forráselemzés első kérdései', 'Ki készítette, mikor, kinek, milyen céllal?']],
  q: [
    { id: 'tor-alap-01', st: 'évszázad', d: 1, type: 'mc', q: 'Melyik évszázadban történt Buda visszafoglalása (1686)?', opts: ['17. század', '16. század', '18. század', '19. század'], a: 0,
      h: ['Az évszám első két jegye 16.', 'Adj hozzá 1-et!'],
      steps: ['1686 → első két jegy: 16.', '16 + 1 = 17. század (1601–1700).'],
      exp: 'Az 1686-os év a 17. század (1601–1700) része.', simple: 'Mi most a 21. században élünk, pedig az évszám 20-szal kezdődik. Ugyanígy: 16-tal kezdődik → 17. század.',
      why: { 1: 'A 16. század 1501–1600.', 2: 'A 18. század 1701–1800.', 3: 'A 19. század 1801–1900.' }, pts: 2 },
    { id: 'tor-alap-02', st: 'forrás', d: 1, type: 'mc', q: 'Melyik **elsődleges (korabeli)** írott forrás az 1848-as forradalomról?', opts: ['A 12 pont szövege (1848)', 'Egy 2020-ban írt történelemtankönyv', 'Egy mai dokumentumfilm', 'Egy 1990-es évekbeli szobor'], a: 0,
      h: ['Az elsődleges forrás az eseménnyel egy időben keletkezett.', 'Melyik készült 1848-ban?'],
      steps: ['A 12 pontot 1848 márciusában fogalmazták meg → korabeli, írott forrás.', 'A tankönyv, a film és a szobor később készült (feldolgozások vagy emlékművek).'],
      exp: 'Elsődleges forrás az, amely az eseménnyel egy időben, annak résztvevőitől vagy szemtanúitól származik.', simple: 'Ha a forrás „ott volt” az eseménynél, elsődleges forrás. Ha később írták róla, feldolgozás.',
      why: { 1: 'Tankönyv: későbbi feldolgozás.', 2: 'Későbbi feldolgozás, nem írott forrás.', 3: 'Tárgyi emlék, de nem korabeli és nem írott.' }, pts: 2 },
  ],
});

T.push({
  id: 'okor', title: 'Az ókori világ: görögök és rómaiak', group: 'Ókor és középkor', prio: 2, w: 2, est: 50, prereq: ['tor-alap'],
  need: 'Az athéni demokrácia működése, a római köztársaság és császárság, a kereszténység kialakulása és elterjedése.',
  sum: '- Athéni demokrácia: Kleiszthenész reformjai (Kr. e. 508 körül), virágkor Periklész idején (Kr. e. 5. század); népgyűlés, cserépszavazás, sorsolás.\n- Róma: köztársaság Kr. e. 509-től (konzulok, szenátus, népgyűlés); császárság Augustustól (Kr. e. 27).\n- Nyugatrómai Birodalom bukása: Kr. u. 476.\n- Kereszténység: Milánói ediktum 313 – vallásszabadság.',
  lesson: `## Az athéni demokrácia
A **démosz** (nép) uralma – de csak a **felnőtt, szabad, athéni polgárjogú férfiak** vehettek részt benne (nők, rabszolgák, idegenek nem).
| Intézmény | Feladata |
|---|---|
| **népgyűlés** (ekklészia) | minden polgár részt vehetett; törvényeket hozott, háborúról és békéről döntött |
| **Ötszázak Tanácsa** | előkészítette a népgyűlés döntéseit; tagjait sorsolták |
| **esküdtbíróság** | igazságszolgáltatás, sorsolt esküdtekkel |
| **sztratégoszok** | hadvezérek, őket választották (pl. Periklész) |
| **cserépszavazás** (osztrakizmosz) | a zsarnokságra törekvőnek tartott politikust 10 évre száműzhették |

- **Kleiszthenész** reformjai (Kr. e. 508 körül) teremtették meg az alapokat; a demokrácia **Periklész** idején (Kr. e. 5. század) virágzott. A szegényebb polgárok részvételét **napidíj** segítette.

## Róma: a köztársaságtól a császárságig
- **Köztársaság** (Kr. e. 509-től): évente választott 2 **konzul**, a **szenátus** (volt tisztségviselők tanácsa) és a népgyűlések. Patríciusok és plebejusok küzdelme.
- Válság a Kr. e. 2–1. században; **Julius Caesar** diktátor, Kr. e. 44-ben meggyilkolták.
- **Augustus** (Kr. e. 27-től) megteremti a **principatust**: a köztársasági formák megmaradnak, de a hatalom egy kézben van – ez a császárság kezdete.
- A **Nyugatrómai Birodalom** Kr. u. **476**-ban bukott el – ezt tekintjük az ókor végének.

## A kereszténység
Jézus tanításai a Kr. u. 1. században, Júdeában. Az apostolok (pl. Pál) terjesztették. Kezdetben üldözték, majd Constantinus császár **313**-ban a **milánói ediktummal** szabad vallásgyakorlást biztosított; a 4. század végére államvallássá vált.`,
  examples: [`**Feladat:** Miért nem volt „mindenkié” az athéni demokrácia?

**Megoldás:** Mert csak a felnőtt, szabad, athéni polgárjogú férfiak vehettek részt a népgyűlésen; a nők, a rabszolgák és az idegenek (metoikoszok) ki voltak zárva.`],
  mistakes: '- Az athéni demokráciát a mai, általános választójogú demokráciával azonosítják.\n- Augustust az első római királynak vagy diktátornak tartják – ő az első császár (princeps).',
  tip: 'Athén: népgyűlés – Tanács – esküdtbíróság – sztratégoszok – cserépszavazás. Róma: konzul – szenátus – népgyűlés.',
  exam: 'Rövid feladat (pl. ábra a demokrácia intézményeiről) és rövid esszé témája is lehet.',
  flash: [['Cserépszavazás', 'a zsarnokságra törekvőt 10 évre száműzhették'], ['Római köztársaság kezdete', 'Kr. e. 509'], ['Principatus', 'Augustus (Kr. e. 27-től) hatalmi rendszere'], ['Nyugatrómai Birodalom bukása', 'Kr. u. 476'], ['Milánói ediktum', '313, vallásszabadság a keresztényeknek']],
  q: [
    { id: 'tor-okor-01', st: 'demokrácia', d: 1, type: 'mc', q: 'Kik vehettek részt az athéni népgyűlésen?', opts: ['a felnőtt, szabad, athéni polgárjogú férfiak', 'minden athéni lakos', 'csak az arisztokraták', 'csak a sztratégoszok'], a: 0,
      h: ['A nők, rabszolgák és idegenek ki voltak zárva.', 'A polgárjog volt a feltétel.'],
      steps: ['A népgyűlésen a polgárjoggal rendelkező felnőtt férfiak szavazhattak.', 'Kizártak: nők, rabszolgák, idegenek (metoikoszok).'],
      exp: 'Az athéni demokrácia a felnőtt férfi polgárok közvetlen demokráciája volt.', simple: 'Csak a szabad athéni férfi „állampolgárok” szavazhattak – a lakosság kisebb része.',
      why: { 1: 'Nők, rabszolgák, idegenek nem vehettek részt.', 2: 'A demokráciában a vagyon és a származás nem volt feltétel a polgárok között.', 3: 'A sztratégoszok tisztségviselők voltak, nem a népgyűlés egyedüli tagjai.' }, pts: 2 },
    { id: 'tor-okor-02', st: 'időrend', d: 2, type: 'order', q: 'Állítsd időrendbe! (Felül a legkorábbi.)', items: ['A római köztársaság létrejötte', 'Julius Caesar meggyilkolása', 'Augustus megszerzi a hatalmat (principatus)', 'A milánói ediktum', 'A Nyugatrómai Birodalom bukása'],
      h: ['Kr. e. 509 – Kr. e. 44 – Kr. e. 27 – Kr. u. 313 – Kr. u. 476', 'Kr. e.-ben a nagyobb szám a régebbi!'],
      steps: ['Kr. e. 509: köztársaság.', 'Kr. e. 44: Caesar halála.', 'Kr. e. 27: Augustus.', 'Kr. u. 313: milánói ediktum.', 'Kr. u. 476: Nyugatrómai Birodalom bukása.'],
      exp: 'A helyes sorrend: köztársaság → Caesar halála → Augustus → milánói ediktum → 476.', simple: 'Előbb köztársaság, aztán Caesar, aztán az első császár; utána jön a kereszténység elismerése, végül a bukás.', pts: 3 },
    { id: 'tor-okor-03', st: 'cserépszavazás', d: 2, type: 'mc', q: 'Mi volt a cserépszavazás célja Athénban?', opts: ['a zsarnokságra törekvőnek tartott politikus száműzése', 'a hadvezérek megválasztása', 'az adók kivetése', 'a rabszolgák felszabadítása'], a: 0,
      h: ['Cserépdarabra írták egy politikus nevét.', 'A cél a demokrácia védelme volt.'],
      steps: ['A népgyűlés cserépdarabokra írta annak a nevét, akit veszélyesnek tartott.', 'Elég szavazat esetén az illetőt 10 évre száműzték.', 'Cél: a zsarnokság megakadályozása.'],
      exp: 'A cserépszavazás a demokrácia védelmét szolgálta a zsarnoki törekvésekkel szemben.', simple: 'Ha valaki túl nagy hatalmat akart, a nép „kiszavazhatta” a városból 10 évre.',
      why: { 1: 'A sztratégoszokat választották, nem cserépszavazással.', 2: 'Az adózáshoz nincs köze.', 3: 'A rabszolgák helyzetén nem változtatott.' }, pts: 2 },
  ],
});

T.push({
  id: 'kozepkor', title: 'A középkori Európa', group: 'Ókor és középkor', prio: 2, w: 2, est: 45, prereq: ['okor'],
  need: 'A hűbériség és a jobbágyság, a középkori egyház, az iszlám, a középkori város és a céhek.',
  sum: '- Hűbériség: hűbérúr birtokot ad, a hűbéres katonai szolgálattal és hűséggel tartozik.\n- Jobbágy: a földesúr földjén gazdálkodik, szolgáltatásokkal tartozik (pl. robot, terményadó).\n- Nagy Károly császárrá koronázása: 800.\n- Egyházszakadás: 1054 (nyugati és keleti egyház).\n- Iszlám: Mohamed, hidzsra 622.\n- Keresztes hadjáratok: 1096-tól.\n- Városok: polgárok, céhek, önkormányzat.',
  lesson: `## Hűbériség és jobbágyság
**Hűbériség:** a hűbérúr földet (hűbérbirtokot) adományoz, a **hűbéres** cserébe **hűséggel és katonai szolgálattal** tartozik. Ez a társadalom felső rétegeinek kapcsolatrendszere.

**Jobbágyság:** a jobbágy a földesúr birtokán, a **jobbágytelken** gazdálkodik; cserébe szolgáltatásokkal tartozik: robot (ingyenmunka), terményadó, pénzadó, az egyháznak **tized**.

## Az egyház
A középkori ember életét a vallás hatotta át. A **pápa** a nyugati egyház feje; kolostorok (bencések, ciszterciek), az oktatás és a kultúra központjai. **1054**: egyházszakadás – nyugati (római katolikus) és keleti (ortodox) egyház.

## Az iszlám
Alapítója **Mohamed** próféta; **622**: a hidzsra (Mohamed Mekkából Medinába költözik) – az iszlám időszámítás kezdete. Szent könyve a **Korán**. Az arab hódítások során hatalmas birodalom jött létre.

## A középkori város
A 11–13. században a kereskedelem fellendülésével városok fejlődtek. A **polgárok** önkormányzatot kaptak; a kézművesek **céhekbe** tömörültek (minőség, árak, versenykorlátozás szabályozása).

## Keresztes hadjáratok (1096-tól)
A cél a Szentföld (Jeruzsálem) megszerzése volt. Következmény: a kereskedelem és a kulturális kapcsolatok élénkülése Kelet és Nyugat között.`,
  examples: [`**Feladat:** Mi a különbség a hűbéres és a jobbágy között?

**Megoldás:** A hűbéres nemes, aki birtokot kap uralkodójától/hűbérurától katonai szolgálatért cserébe. A jobbágy paraszt, aki a földesúr földjén gazdálkodik, és szolgáltatásokkal (robot, terményadó) tartozik.`],
  mistakes: '- Hűbérest és jobbágyot összekeverik.\n- Az egyházszakadást a reformációval keverik (1054 ≠ 1517).',
  tip: 'Hűbériség = föld ↔ katonai szolgálat (nemesek között). Jobbágyság = föld ↔ szolgáltatások (paraszt és földesúr között).',
  exam: 'Rövid feladatokban (fogalmak, ábrák) és rövid esszéként is előfordulhat (pl. középkori város, céhek).',
  flash: [['Hűbériség', 'föld (hűbérbirtok) ↔ hűség és katonai szolgálat'], ['Robot', 'a jobbágy ingyenmunkája a földesúrnak'], ['Hidzsra', '622, az iszlám időszámítás kezdete'], ['Egyházszakadás', '1054'], ['Céh', 'kézművesek érdekvédelmi szervezete']],
  q: [
    { id: 'tor-kk-01', st: 'fogalmak', d: 1, type: 'match', q: 'Párosítsd a fogalmakat a meghatározásukkal!', pairs: [['robot', 'a jobbágy ingyenmunkája a földesúr számára'], ['tized', 'az egyháznak járó szolgáltatás'], ['céh', 'a kézművesek szervezete'], ['hűbér', 'szolgálatért cserébe adott birtok']],
      h: ['A robot munkát jelent (a szláv „robota” szóból).', 'A tized a termés tizedrésze volt.'],
      steps: ['robot – ingyenmunka.', 'tized – egyházi szolgáltatás.', 'céh – kézműves-szervezet.', 'hűbér – birtok szolgálatért.'],
      exp: 'Ezek a középkori társadalom alapfogalmai.', simple: 'Robot = munka, tized = egyháznak, céh = mesterek szervezete, hűbér = föld szolgálatért.', pts: 4 },
    { id: 'tor-kk-02', st: 'évszámok', d: 1, type: 'mc', q: 'Melyik évben koronázták császárrá Nagy Károlyt?', opts: ['800', '476', '1054', '1096'], a: 0,
      h: ['Kerek évszám, a 9. század elején.', 'A pápa koronázta meg Rómában.'],
      steps: ['Nagy Károlyt 800 karácsonyán III. Leó pápa koronázta császárrá.'],
      exp: '800-ban – ezzel a Nyugatrómai Birodalom hagyományát „felújították”.', simple: 'Könnyű megjegyezni: 800, kerek szám.',
      why: { 1: 'A Nyugatrómai Birodalom bukása.', 2: 'Az egyházszakadás éve.', 3: 'Az első keresztes hadjárat kezdete.' }, pts: 2 },
  ],
});

T.push({
  id: 'arpad', title: 'Az Árpád-kor (895–1301)', group: 'A középkori Magyarország', prio: 1, w: 3, est: 55, prereq: ['kozepkor'],
  need: 'A honfoglalás, a kalandozások, az államalapítás (Géza, István), Szent László és Könyves Kálmán, II. András és az Aranybulla, a tatárjárás és IV. Béla.',
  sum: '- Honfoglalás: 895 körül; kalandozások vége: 955 (augsburgi/Lech-mezei vereség).\n- Géza fejedelem, majd **I. (Szent) István**: koronázás 1000/1001 fordulóján; vármegyék, egyházszervezet.\n- Szent László (1077–1095), Könyves Kálmán (1095–1116): rendteremtés, törvények.\n- **Aranybulla: 1222** (II. András).\n- **Tatárjárás: 1241–1242**, muhi csata 1241; IV. Béla újjáépít (kővárak).\n- Az Árpád-ház kihal: 1301.',
  lesson: `## A honfoglalás és a kalandozások
A magyarok **895 körül** költöztek a Kárpát-medencébe (honfoglalás). A következő évtizedekben Európa-szerte **kalandozó hadjáratokat** vezettek. **955**-ben az **augsburgi (Lech-mezei)** vereség után a nyugati kalandozások megszűntek.

## Az államalapítás
- **Géza fejedelem** (972 körül – 997): felvette a kereszténységet, nyugati kapcsolatokat épített.
- **I. (Szent) István** (997–1038): leverte Koppányt (997), **1000/1001 fordulóján** királlyá koronázták.
  - **Vármegyék** (ispánok vezetésével), **egyházszervezet** (érsekségek, püspökségek), **törvények**, a keresztény monarchia megszilárdítása.
  - Intelmek fiához, Imre herceghez.

## Rendteremtés és megerősödés
- **Szent László** (1077–1095): szigorú törvények a magántulajdon védelmében; az első magyar szentté avatások (1083).
- **Könyves Kálmán** (1095–1116): törvények (pl. „boszorkányok pedig nincsenek”), Horvátország perszonáluniója (1102).

## II. András és az Aranybulla (1222)
II. András a királyi birtokok nagy részét eladományozta („új berendezkedés”). A meggyengült **serviensek** (későbbi köznemesek) jogait az **Aranybulla (1222)** rögzítette: pl. adómentesség, ellenállási záradék (jog az ellenálláshoz, ha a király megszegi a rendelkezéseket).

## A tatárjárás (1241–1242) és IV. Béla
**1241**-ben a mongol (tatár) sereg betört, a **muhi csatában** legyőzte IV. Béla seregét. Az ország elpusztult. A tatárok 1242-ben kivonultak. **IV. Béla** (1235–1270) újjáépítette az országot: **kővárak** építését támogatta, telepeseket hívott be – ezért nevezik „második honalapítónak”.

**1301**: III. András halálával kihalt az Árpád-ház férfiága.`,
  examples: [`**Feladat:** Miért volt fontos István számára a vármegyerendszer?

**Megoldás:** A vármegyék (az ispánok vezetésével) a királyi hatalom helyi központjai voltak: adót szedtek, katonát állítottak, igazságot szolgáltattak. Így a király az egész országban érvényesíthette hatalmát – ez az államszervezés alapja.`],
  mistakes: '- Az Aranybullát Szent Istvánhoz kötik – II. András, 1222.\n- A tatárjárást 1526-tal keverik.\n- A koronázás évét pontosan „1000”-nek mondják: a hagyomány szerint 1000 karácsonyán vagy 1001 újév napján történt.',
  tip: 'Árpád-kori időrend: 895 – 955 – 997/1000 – 1083 – 1222 – 1241 – 1301.',
  exam: 'Magyar történelmi esszé (hosszú) témája lehet: pl. István államszervezése, a tatárjárás és következményei.',
  flash: [['Honfoglalás', '895 körül'], ['Kalandozások vége nyugaton', '955, augsburgi (Lech-mezei) csata'], ['I. István koronázása', '1000/1001 fordulója'], ['Aranybulla', '1222, II. András'], ['Muhi csata', '1241'], ['„Második honalapító”', 'IV. Béla']],
  q: [
    { id: 'tor-arp-01', st: 'időrend', d: 1, type: 'order', q: 'Állítsd időrendbe az eseményeket! (Felül a legkorábbi.)', items: ['honfoglalás', 'augsburgi (Lech-mezei) vereség', 'István koronázása', 'az Aranybulla kiadása', 'muhi csata'],
      h: ['895 – 955 – 1000/1001 – 1222 – 1241', 'Az államalapítás előbb volt, mint az Aranybulla.'],
      steps: ['895 körül: honfoglalás.', '955: augsburgi vereség.', '1000/1001: koronázás.', '1222: Aranybulla.', '1241: muhi csata.'],
      exp: 'Helyes sorrend: honfoglalás → 955 → koronázás → Aranybulla → muhi csata.', simple: 'Először ideértünk, aztán abbahagytuk a kalandozást, aztán lett királyunk, majd jött az Aranybulla és a tatárjárás.', pts: 3 },
    { id: 'tor-arp-02', st: 'Aranybulla', d: 2, type: 'mc', q: 'Kinek a jogait rögzítette elsősorban az Aranybulla (1222)?', opts: ['a serviensek (a későbbi köznemesség)', 'a jobbágyok', 'a városi polgárok', 'a mongol vezérek'], a: 0,
      h: ['II. András birtokadományai a nagybirtokosokat erősítették meg.', 'Kik kerültek emiatt hátrányba?'],
      steps: ['A király a birtokok nagy részét eladományozta → a nagybirtokosok megerősödtek.', 'A kisebb birtokú királyi serviensek érdekeit sértette ez.', 'Az Aranybulla az ő jogaikat (pl. adómentesség, ellenállási jog) rögzítette.'],
      exp: 'Az Aranybulla főleg a serviensek kiváltságait rögzítette – belőlük lett később a köznemesség.', simple: 'Az Aranybulla olyan volt, mint egy szerződés a király és a kisebb nemesek között: rögzítette a jogaikat.',
      why: { 1: 'A jobbágyok jogait nem az Aranybulla rögzítette.', 2: 'A városi polgárok kiváltságait külön kiváltságlevelek adták.', 3: 'A tatárjárás csak 1241-ben kezdődött.' }, pts: 3 },
    { id: 'tor-arp-03', st: 'IV. Béla', d: 1, type: 'mc', q: 'Miért nevezik IV. Bélát „második honalapítónak”?', opts: ['Mert a tatárjárás után újjáépítette az országot (kővárak, telepesek).', 'Mert ő vezette a honfoglalást.', 'Mert ő adta ki az Aranybullát.', 'Mert ő koronáztatta meg magát elsőként.'], a: 0,
      h: ['Mi történt 1241–1242-ben?', 'Ki építtette fel újra a lerombolt országot?'],
      steps: ['A tatárjárás elpusztította az országot.', 'IV. Béla kővárakat építtetett, telepeseket hívott be, újjászervezte az országot.'],
      exp: 'IV. Béla a tatárjárás utáni újjáépítés miatt kapta a „második honalapító” nevet.', simple: 'Az első honalapítás Árpádé, a második IV. Béláé, aki romjaiból építette újra az országot.',
      why: { 1: 'A honfoglalást Árpád fejedelem vezette.', 2: 'Az Aranybullát apja, II. András adta ki.', 3: 'Az első koronás király I. István volt.' }, pts: 2 },
  ],
});

T.push({
  id: 'kesokozep', title: 'Anjouk, Zsigmond és a Hunyadiak', group: 'A középkori Magyarország', prio: 1, w: 2, est: 50, prereq: ['arpad'],
  need: 'Károly Róbert gazdasági reformjai, Nagy Lajos törvényei, Zsigmond kora, Hunyadi János törökellenes harcai, Hunyadi Mátyás központosító politikája és reneszánsz udvara.',
  sum: '- Károly Róbert (1308–1342): gazdasági reformok – aranyforint, kapuadó, bányászat, harmincadvám.\n- Nagy Lajos (1342–1382): 1351-es törvények (ősiség, kilenced).\n- Hunyadi János: nándorfehérvári diadal 1456 – déli harangszó.\n- Hunyadi Mátyás (1458–1490): központosítás, fekete sereg, rendkívüli hadiadó, reneszánsz udvar, Corvinák.',
  lesson: `## Az Anjouk
- **Károly Róbert** (1308–1342): leverte a tartományurakat (oligarchákat), és gazdasági reformokat vezetett be: **aranyforint** (értékálló pénz), **kapuadó** (a jobbágytelkek után fizetett adó), a **bányászat** fejlesztése (bányabér), **harmincadvám** (külkereskedelmi vám).
- **Nagy Lajos** (1342–1382): **1351**-es törvények – **ősiség** (a nemesi birtok a családon belül marad), egységes **kilenced** (a földesúrnak járó terményadó), „egy és ugyanazon szabadság” elve a nemesség számára.

## Luxemburgi Zsigmond (1387–1437)
Hosszú uralkodás; a török veszély megjelenése (nikápolyi vereség, 1396), végvárrendszer kiépítésének kezdete; német-római császár is lett.

## Hunyadi János
A török elleni harcok legsikeresebb hadvezére. **1456**-ban **Nándorfehérvárnál** (ma Belgrád) visszaverte II. Mehmed szultán ostromát. Ennek emlékére szól (a pápai rendelet nyomán) a **déli harangszó**.

## Hunyadi Mátyás (1458–1490)
- **Központosítás:** a király hatalmának erősítése a bárókkal szemben.
- **Rendkívüli hadiadó** rendszeres kivetése → bevételek növelése.
- **Zsoldos sereg** (később „fekete sereg” néven ismert).
- **Reneszánsz udvar** Budán és Visegrádon, könyvtár (**Corvinák**).
- Külpolitika: a török elleni védekezés mellett nyugati hódítások (Bécs elfoglalása 1485).`,
  examples: [`**Feladat:** Miért volt szüksége Mátyásnak rendkívüli hadiadóra?

**Megoldás:** Az állandó zsoldos sereg fenntartása és a hódító háborúk nagyon drágák voltak. A rendes bevételek ehhez nem lettek volna elegendők, ezért szinte évente kivetették a rendkívüli hadiadót.`],
  mistakes: '- Hunyadi Jánost és Hunyadi Mátyást összekeverik (apa és fia).\n- A nándorfehérvári diadalt vereségként tudják.',
  tip: 'Anjouk = gazdaság (Károly Róbert) + törvények (Lajos). Hunyadiak = török elleni harc (János) + központosítás és reneszánsz (Mátyás).',
  exam: 'Hosszú esszé témája lehet: pl. Károly Róbert gazdaságpolitikája, Mátyás uralkodása.',
  flash: [['Károly Róbert pénze', 'aranyforint'], ['Kapuadó', 'a jobbágytelkek után fizetett adó (Károly Róbert)'], ['Ősiség törvénye', '1351, Nagy Lajos'], ['Nándorfehérvári diadal', '1456, Hunyadi János'], ['Mátyás uralkodása', '1458–1490']],
  q: [
    { id: 'tor-ksk-01', st: 'gazdaság', d: 2, type: 'multi', q: 'Melyek voltak Károly Róbert gazdasági intézkedései? (Több helyes válasz is lehet.)', opts: ['aranyforint bevezetése', 'kapuadó', 'harmincadvám', 'Aranybulla kiadása', 'rendkívüli hadiadó rendszeresítése'], a: [0, 1, 2],
      h: ['Három intézkedés helyes – egy II. András, egy pedig Mátyás nevéhez fűződik.', 'Az Aranybulla 1222-es; a rendkívüli hadiadó Mátyásé.'],
      steps: ['Aranyforint – Károly Róbert ✓', 'Kapuadó – Károly Róbert ✓', 'Harmincadvám – Károly Róbert ✓', 'Aranybulla – II. András ✗', 'Rendkívüli hadiadó rendszeres kivetése – Mátyás ✗'],
      exp: 'Károly Róbert reformjai: aranyforint, kapuadó, harmincadvám, bányabér.', simple: 'Károly Róbert a „pénzügyes” király: értékálló pénz, adó és vám.',
      why: { 3: 'Az Aranybullát II. András adta ki 1222-ben.', 4: 'A rendkívüli hadiadót Mátyás vetette ki rendszeresen.' }, pts: 3 },
    { id: 'tor-ksk-02', st: 'Hunyadi', d: 1, type: 'mc', q: 'Melyik eseményhez kapcsolódik a déli harangszó?', opts: ['a nándorfehérvári diadal (1456)', 'a mohácsi csata (1526)', 'a muhi csata (1241)', 'Mátyás királlyá választása (1458)'], a: 0,
      h: ['Egy győzelemről van szó a török ellen.', 'Hunyadi János vezette a védőket.'],
      steps: ['1456: Hunyadi János visszaverte a török ostromot Nándorfehérvárnál.', 'A déli harangszó ennek a győzelemnek az emlékét őrzi.'],
      exp: 'A déli harangszó a nándorfehérvári diadal emlékére szól.', simple: 'Amikor délben harangoznak, a nándorfehérvári győzelemre emlékezünk.',
      why: { 1: 'Mohács vereség volt.', 2: 'Muhi is vereség volt (tatárjárás).', 3: 'Nincs kapcsolatban a déli harangszóval.' }, pts: 2 },
  ],
});

T.push({
  id: 'koraujkor', title: 'A kora újkor: felfedezések, reformáció, felvilágosodás', group: 'Kora újkor', prio: 2, w: 2, est: 50, prereq: ['kozepkor'],
  need: 'A földrajzi felfedezések és következményeik, a reformáció és a katolikus megújulás, az abszolutizmus és az angol polgári átalakulás, a felvilágosodás eszméi.',
  sum: '- Kolumbusz: 1492; Vasco da Gama: 1498; Magellán expedíciója: 1519–1522.\n- Reformáció: Luther 1517; Kálvin; katolikus megújulás – tridenti zsinat (1545–1563).\n- Angol polgári forradalom (1640-es évek), „dicsőséges forradalom” (1688–1689), alkotmányos monarchia.\n- Felvilágosodás: Locke (természetes jogok), Montesquieu (hatalmi ágak megosztása), Rousseau (népfelség).',
  lesson: `## Földrajzi felfedezések
| Felfedező | Év | Eredmény |
|---|---|---|
| Kolumbusz Kristóf | 1492 | eljut Amerikába (Indiát kereste) |
| Vasco da Gama | 1498 | tengeri út Indiába Afrika megkerülésével |
| Magellán expedíciója | 1519–1522 | az első Föld körüli út |
**Következmények:** a világkereskedelem súlypontja az Atlanti-óceánra kerül; gyarmatbirodalmak (Spanyolország, Portugália); árforradalom; az amerikai őslakosok tragédiája.

## Reformáció
**1517**: **Luther Márton** 95 tétele (a búcsúcédulák ellen). Tanítása: üdvözülés **hit által**, a **Biblia** az egyetlen tekintély. **Kálvin János**: eleve elrendelés tana. Válaszként a katolikus egyház megújult: **tridenti zsinat (1545–1563)**, jezsuita rend.

## Abszolutizmus és alkotmányos monarchia
- **Abszolutizmus:** az uralkodó korlátlan hatalma (pl. XIV. Lajos Franciaországban).
- **Anglia:** a király és a parlament küzdelme → **polgári forradalom** (1640-es évek), majd a **dicsőséges forradalom (1688–1689)**, **Jognyilatkozat (1689)** → **alkotmányos (parlamentáris) monarchia**.

## A felvilágosodás (18. század)
Az **ész** a legfőbb tekintély; a hagyományok, a kiváltságok bírálata.
| Gondolkodó | Fő gondolat |
|---|---|
| **John Locke** | természetes jogok (élet, szabadság, tulajdon) |
| **Montesquieu** | **hatalmi ágak megosztása**: törvényhozó, végrehajtó, bírói |
| **Rousseau** | népfelség, társadalmi szerződés |
| **Voltaire** | vallási türelem, az egyház bírálata |`,
  examples: [`**Feladat:** Miért fontos ma is Montesquieu gondolata?

**Megoldás:** A hatalmi ágak megosztása (törvényhozó, végrehajtó, bírói hatalom szétválasztása) megakadályozza, hogy egy kézben összpontosuljon a hatalom – ez a mai demokratikus államok alapelve.`],
  mistakes: '- Luthert és Kálvint összekeverik.\n- A hatalmi ágak megosztását Rousseau-nak tulajdonítják – Montesquieu.',
  tip: 'Locke = jogok; Montesquieu = hatalommegosztás; Rousseau = népfelség.',
  exam: 'Rövid esszé (egyetemes) témája lehet: pl. a földrajzi felfedezések következményei, a reformáció, a felvilágosodás eszméi.',
  flash: [['Kolumbusz', '1492'], ['Luther 95 tétele', '1517'], ['Tridenti zsinat', '1545–1563'], ['Montesquieu', 'hatalmi ágak megosztása'], ['Dicsőséges forradalom', '1688–1689, Anglia']],
  q: [
    { id: 'tor-kuk-01', st: 'felvilágosodás', d: 1, type: 'match', q: 'Párosítsd a gondolkodókat az eszméikkel!', pairs: [['Montesquieu', 'hatalmi ágak megosztása'], ['Locke', 'természetes jogok: élet, szabadság, tulajdon'], ['Rousseau', 'népfelség, társadalmi szerződés'], ['Luther', 'üdvözülés hit által, a Biblia tekintélye']],
      h: ['Montesquieu – „A törvények szelleméről”.', 'Luther nem felvilágosult gondolkodó, hanem reformátor.'],
      steps: ['Montesquieu – hatalommegosztás.', 'Locke – természetes jogok.', 'Rousseau – népfelség.', 'Luther – reformáció.'],
      exp: 'A felvilágosodás eszméi alapozták meg a modern alkotmányos államot.', simple: 'Montesquieu = hármas felosztás, Locke = jogok, Rousseau = a nép akarata.', pts: 4 },
    { id: 'tor-kuk-02', st: 'felfedezések', d: 2, type: 'mc', q: 'Melyik NEM a földrajzi felfedezések következménye?', opts: ['a római köztársaság létrejötte', 'a világkereskedelem súlypontjának áthelyeződése az Atlanti-óceánra', 'gyarmatbirodalmak kialakulása', 'új növények (pl. burgonya, kukorica) megjelenése Európában'], a: 0,
      h: ['A felfedezések a 15–16. század fordulóján történtek.', 'Melyik esemény sokkal régebbi?'],
      steps: ['A római köztársaság Kr. e. 509-ben jött létre – ókori esemény.', 'A többi a felfedezések közvetlen következménye.'],
      exp: 'A római köztársaság ókori esemény, nincs köze a felfedezésekhez.', simple: 'Ez kakukktojás: több mint 2000 évvel korábbi esemény.',
      why: { 1: 'Valódi következmény.', 2: 'Valódi következmény.', 3: 'Valódi következmény.' }, pts: 2 },
  ],
});

T.push({
  id: 'harom-resz', title: 'Magyarország a 16–17. században: három részre szakadás', group: 'Kora újkori Magyarország', prio: 1, w: 3, est: 55, prereq: ['kesokozep'],
  need: 'Mohács és következményei, az ország három részre szakadása, a várháborúk, az Erdélyi Fejedelemség, Bocskai és Bethlen, a török kiűzése, a Rákóczi-szabadságharc.',
  sum: '- Mohács: 1526 (II. Lajos halála) → kettős királyválasztás (Szapolyai János, I. Ferdinánd).\n- Buda eleste: **1541** → három részre szakadás.\n- Eger: 1552 (Dobó István); Szigetvár: 1566 (Zrínyi Miklós).\n- Bocskai-felkelés: 1604–1606, bécsi béke 1606.\n- Bethlen Gábor (1613–1629): Erdély aranykora.\n- Buda visszafoglalása: 1686.\n- Rákóczi-szabadságharc: 1703–1711, szatmári béke 1711.',
  lesson: `## Mohács (1526) és a kettős királyválasztás
**1526. augusztus 29-én** a mohácsi csatában I. Szulejmán szultán serege legyőzte a magyar hadat; **II. Lajos király** menekülés közben meghalt. Utána **két királyt** választottak: **Szapolyai János**t és **Habsburg I. Ferdinánd**ot – polgárháború kezdődött.

## Buda eleste (1541) – három részre szakadás
**1541**-ben a szultán csellel elfoglalta Budát. Az ország három részre szakadt:
@@map1541 {}
| Rész | Ki uralta? |
|---|---|
| **Magyar Királyság** (nyugat, észak) | a Habsburgok |
| **Hódoltság** (középső, déli rész) | az Oszmán Birodalom |
| **Erdélyi Fejedelemség** (kelet) | önálló fejedelemség, a szultán fennhatósága alatt |

## Várháborúk
- **1552**: **Eger** sikeres védelme (Dobó István).
- **1566**: **Szigetvár** elesik; Zrínyi Miklós kitörés közben hősi halált hal.
- A **végvárrendszer** a Magyar Királyság és Ausztria védelmét szolgálta.

## Erdély aranykora és a Habsburg–rendi küzdelmek
- **Bocskai István** felkelése (1604–1606) → **bécsi béke (1606)**: vallásszabadság, a rendi jogok elismerése.
- **Bethlen Gábor** (1613–1629): Erdély virágkora – erős gazdaság, kultúra (kollégium alapítása).

## A török kiűzése
**1686**-ban egyesült keresztény seregek **visszafoglalták Budát**. A karlócai béke (1699) után a Hódoltság szinte teljes területe felszabadult.

## A Rákóczi-szabadságharc (1703–1711)
**II. Rákóczi Ferenc** vezetésével harc a Habsburg-abszolutizmus ellen. **1707**: Ónodon kimondják a Habsburg-ház trónfosztását. **1711**: **szatmári béke** – a rendi jogok és a vallásszabadság (nagyrészt) megmaradnak, Magyarország a Habsburg Birodalom része marad.`,
  examples: [`**Feladat:** Miért tudott fennmaradni az Erdélyi Fejedelemség a 16–17. században?

**Megoldás:** A szultán fennhatósága alatt, de belügyeiben önállóan működött: adót fizetett a Portának, cserébe a török nem szállta meg. A két nagyhatalom (Habsburg és Oszmán) közötti egyensúlyozás tette lehetővé az önállóságot.`],
  mistakes: '- 1526-ot tekintik a három részre szakadás évének – az 1541 (Buda eleste).\n- A hódoltságot Erdéllyel keverik.',
  tip: 'Időrend: 1526 Mohács → 1541 Buda → 1552 Eger → 1566 Szigetvár → 1606 bécsi béke → 1686 Buda → 1711 szatmári béke.',
  exam: 'Hosszú (magyar) esszé gyakori témája: a három részre szakadás, a hódoltság élete, Erdély, a Rákóczi-szabadságharc.',
  flash: [['Mohácsi csata', '1526. augusztus 29.'], ['Buda eleste', '1541'], ['Eger védelme', '1552, Dobó István'], ['Buda visszafoglalása', '1686'], ['Szatmári béke', '1711']],
  q: [
    { id: 'tor-hr-01', st: 'térkép', d: 1, type: 'mc', q: 'Az ábrán az 1541 utáni állapot látható. Melyik terület állt az Oszmán Birodalom közvetlen uralma alatt?', ctx: '@@map1541 {}', opts: ['a középső, déli rész (Hódoltság)', 'a nyugati és északi rész', 'a keleti rész', 'egyik sem'], a: 0,
      h: ['Buda 1541-ben török kézre került.', 'Melyik részen van Buda a vázlaton?'],
      steps: ['A Magyar Királyság (Habsburg) a nyugati és északi rész.', 'Az Erdélyi Fejedelemség a keleti rész.', 'A középső, déli rész a Hódoltság – Budával együtt.'],
      exp: 'A Hódoltság az ország középső és déli része volt, Budával.', simple: 'A török a közepét foglalta el, mint egy ék az ország közepén.',
      why: { 1: 'Ez a Habsburg uralom alatti Magyar Királyság.', 2: 'Ez az Erdélyi Fejedelemség.', 3: 'A Hódoltság közvetlen török uralom alatt állt.' }, pts: 2 },
    { id: 'tor-hr-02', st: 'időrend', d: 2, type: 'order', q: 'Állítsd időrendbe! (Felül a legkorábbi.)', items: ['mohácsi csata', 'Buda eleste', 'Eger sikeres védelme', 'Szigetvár eleste', 'Buda visszafoglalása', 'szatmári béke'],
      h: ['1526 – 1541 – 1552 – 1566 – 1686 – 1711', 'Előbb vesztettünk, aztán védekeztünk, végül felszabadult az ország.'],
      steps: ['1526 Mohács', '1541 Buda eleste', '1552 Eger', '1566 Szigetvár', '1686 Buda visszafoglalása', '1711 szatmári béke'],
      exp: 'A helyes sorrend évszámokkal: 1526 – 1541 – 1552 – 1566 – 1686 – 1711.', simple: 'Mohács (a kezdet), Buda elesik, két nagy várostrom (Eger győzelem, Szigetvár vereség), Buda vissza, végül a béke.', pts: 3 },
    { id: 'tor-hr-03', st: 'Rákóczi', d: 2, type: 'mc', q: 'Mi zárta le a Rákóczi-szabadságharcot?', opts: ['a szatmári béke (1711)', 'a bécsi béke (1606)', 'a karlócai béke (1699)', 'a pragmatica sanctio (1723)'], a: 0,
      h: ['A szabadságharc 1703-tól 1711-ig tartott.', 'Melyik béke 1711-es?'],
      steps: ['A szabadságharc 1711-ben ért véget.', 'A szatmári béke: a rendi jogok és a vallásszabadság megmaradt, az ország a Habsburg Birodalomban maradt.'],
      exp: 'A szatmári béke (1711) zárta le a szabadságharcot – kompromisszum a Habsburgok és a magyar rendek között.', simple: 'Rákóczi-szabadságharc vége = 1711 = szatmári béke.',
      why: { 1: 'A bécsi béke a Bocskai-felkelést zárta le.', 2: 'A karlócai béke a török háborút zárta le.', 3: 'A pragmatica sanctio a nőági örökösödésről szólt.' }, pts: 2 },
  ],
});

T.push({
  id: 'habsburg18', title: 'Magyarország a 18. században', group: 'Kora újkori Magyarország', prio: 2, w: 1, est: 35, prereq: ['harom-resz'],
  need: 'A pragmatica sanctio, Mária Terézia és II. József felvilágosult abszolutizmusa, a népesség és a gazdaság változásai.',
  sum: '- Pragmatica sanctio (1722–1723): a nőági örökösödés elfogadása.\n- Mária Terézia (1740–1780): úrbéri rendelet (1767), Ratio Educationis (1777).\n- II. József (1780–1790): türelmi rendelet (1781), nyelvrendelet (1784), jobbágyrendelet (1785); halála előtt rendeletei nagy részét visszavonta.',
  lesson: `## Pragmatica sanctio
Az **1722–1723**-as országgyűlés elfogadta a Habsburg-ház **nőági örökösödését**. Cserébe az uralkodó elismerte Magyarország rendi alkotmányát.

## Mária Terézia (1740–1780)
- Az örökösödési háborúban a magyar rendek támogatták („Életünket és vérünket!”).
- **Úrbéri rendelet (1767)**: egységesen szabályozta a jobbágyok terheit.
- **Ratio Educationis (1777)**: az oktatás egységes szabályozása.
- **Vámrendelet (1754)**: Magyarország gazdasági alárendelése az örökös tartományoknak.

## II. József (1780–1790) – „kalapos király”
Nem koronáztatta meg magát, rendeletekkel kormányzott.
- **Türelmi rendelet (1781)**: a protestánsok és ortodoxok vallásgyakorlásának engedélyezése.
- **Nyelvrendelet (1784)**: a német hivatalos nyelvvé tétele.
- **Jobbágyrendelet (1785)**: a jobbágyok szabad költözése, az „örökös jobbágyság” eltörlése.
- Halála előtt **rendeletei nagy részét visszavonta** – kivéve a türelmi és a jobbágyrendeletet.`,
  examples: [`**Feladat:** Miért váltott ki ellenállást II. József nyelvrendelete?

**Megoldás:** A németet tette hivatalos nyelvvé a latin helyett, ami a magyar nemesség szemében a nemzeti önállóság veszélyét jelentette – ez erősítette a magyar nyelv ügyéért folyó mozgalmat.`],
  mistakes: '- Mária Teréziát és II. Józsefet összekeverik.\n- Azt hiszik, II. József minden rendelete érvényben maradt.',
  tip: 'Mária Terézia: úrbéri rendelet + Ratio Educationis. II. József: türelmi + nyelvrendelet + jobbágyrendelet.',
  exam: 'Rövid feladatokban gyakori (forrásrészletek a rendeletekből).',
  flash: [['Pragmatica sanctio', '1722–1723, nőági örökösödés'], ['Úrbéri rendelet', '1767, Mária Terézia'], ['Türelmi rendelet', '1781, II. József'], ['„Kalapos király”', 'II. József (nem koronáztatta meg magát)']],
  q: [
    { id: 'tor-h18-01', st: 'rendeletek', d: 1, type: 'mc', q: 'Melyik rendelet kötődik II. Józsefhez?', opts: ['türelmi rendelet (1781)', 'úrbéri rendelet (1767)', 'Ratio Educationis (1777)', 'Aranybulla (1222)'], a: 0,
      h: ['II. József 1780-tól uralkodott.', 'Vallási türelem → …'],
      steps: ['II. József uralkodása: 1780–1790.', 'Türelmi rendelet: 1781 ✓.', 'Az úrbéri rendelet és a Ratio Educationis Mária Teréziáé.'],
      exp: 'A türelmi rendelet (1781) II. József egyik legfontosabb, maradandó intézkedése.', simple: 'Ami 1780 után jött, az II. József; ami előtte, az Mária Terézia.',
      why: { 1: 'Mária Terézia rendelete.', 2: 'Mária Terézia idején készült.', 3: 'II. András kiváltságlevele.' }, pts: 2 },
  ],
});

T.push({
  id: 'forradalmak', title: 'A polgári forradalmak és az ipari forradalom kora', group: 'A modern világ születése', prio: 1, w: 2, est: 50, prereq: ['koraujkor'],
  need: 'Az amerikai függetlenségi háború, a francia forradalom szakaszai és eredményei, Napóleon, az ipari forradalom, a 19. századi eszmék (liberalizmus, nacionalizmus, konzervativizmus, szocializmus).',
  sum: '- Amerikai Függetlenségi Nyilatkozat: 1776. július 4.\n- Francia forradalom: 1789 (Bastille ostroma: július 14.), Emberi és polgári jogok nyilatkozata (1789).\n- Napóleon császár: 1804; bukása után a bécsi kongresszus (1814–1815).\n- Ipari forradalom: Anglia, 18. század második fele – gőzgép, gyáripar, urbanizáció.\n- Eszmék: liberalizmus (egyéni szabadság), nacionalizmus (nemzet), konzervativizmus (hagyomány), szocializmus (társadalmi egyenlőség).',
  lesson: `## Az amerikai függetlenség
Az angol gyarmatok adóztatás elleni tiltakozásból („nincs adózás képviselet nélkül”) fordultak szembe az anyaországgal. **1776. július 4.**: **Függetlenségi Nyilatkozat**. **1787**: az USA alkotmánya – a hatalmi ágak megosztása, szövetségi állam.

## A francia forradalom (1789–1799)
- **Okok:** pénzügyi válság, a rendi társadalom igazságtalanságai, a felvilágosodás eszméi.
- **1789. július 14.**: a **Bastille** ostroma.
- **Emberi és polgári jogok nyilatkozata (1789)**: „Az emberek szabadnak és jogokban egyenlőnek születnek és maradnak.”
- A királyság bukása, köztársaság (1792), jakobinus diktatúra (1793–1794).
- **Napóleon** hatalomra jut (1799), **császár (1804)**; a **Code civil** (polgári törvénykönyv). Bukása után a **bécsi kongresszus (1814–1815)** rendezte Európát.

## Az ipari forradalom
**Angliában** indult a 18. század második felében: **gőzgép** (James Watt), textilipar gépesítése, gyárak, vasút (19. század eleje). **Következmények:** városiasodás, munkásosztály kialakulása, új társadalmi problémák.

## A 19. század eszméi
| Eszme | Lényege |
|---|---|
| **liberalizmus** | egyéni szabadság, jogegyenlőség, alkotmányosság, szabad verseny |
| **nacionalizmus** | a nemzet mint legfőbb közösség, nemzetállam |
| **konzervativizmus** | a hagyományok, a fokozatos változás védelme |
| **szocializmus** | társadalmi egyenlőség, a munkások érdekei |`,
  examples: [`**Feladat:** Mi volt az ipari forradalom két társadalmi következménye?

**Megoldás:** (1) Városiasodás: tömegek költöztek a gyárvárosokba. (2) Kialakult a munkásság, amelynek rossz élet- és munkakörülményei miatt megjelent a munkásmozgalom.`],
  mistakes: '- A francia forradalmat 1848-cal keverik.\n- A liberalizmust és a szocializmust összemossák.',
  tip: 'Francia forradalom jelszava: „Szabadság, egyenlőség, testvériség”.',
  exam: 'Rövid (egyetemes) esszé témája lehet: pl. a francia forradalom vívmányai, az ipari forradalom hatásai.',
  flash: [['Függetlenségi Nyilatkozat', '1776. július 4.'], ['Bastille ostroma', '1789. július 14.'], ['Napóleon császár', '1804'], ['Bécsi kongresszus', '1814–1815'], ['Liberalizmus', 'egyéni szabadság, jogegyenlőség, alkotmányosság']],
  q: [
    { id: 'tor-for-01', st: 'eszmék', d: 2, type: 'match', q: 'Párosítsd az eszméket a fő gondolatukkal!', pairs: [['liberalizmus', 'egyéni szabadság, jogegyenlőség, alkotmányosság'], ['nacionalizmus', 'a nemzet mint legfőbb közösség'], ['konzervativizmus', 'a hagyományok és a fokozatos változás védelme'], ['szocializmus', 'társadalmi egyenlőség, a munkások érdekei']],
      h: ['A liberális szó a latin „szabad” szóból jön.', 'A konzervatív „megőrző”.'],
      steps: ['liberalizmus – szabadság.', 'nacionalizmus – nemzet.', 'konzervativizmus – hagyomány.', 'szocializmus – egyenlőség.'],
      exp: 'A 19. század nagy eszméi máig meghatározzák a politikai gondolkodást.', simple: 'liberális = szabadság; nemzeti = nemzet; konzervatív = megőriz; szocialista = egyenlőség.', pts: 4 },
    { id: 'tor-for-02', st: 'évszámok', d: 1, type: 'mc', q: 'Melyik évben kezdődött a francia forradalom?', opts: ['1789', '1776', '1848', '1804'], a: 0,
      h: ['A Bastille ostroma július 14-én volt.', 'Ugyanabban az évben fogadták el az Emberi és polgári jogok nyilatkozatát.'],
      steps: ['1789. július 14.: a Bastille ostroma – a forradalom jelképes kezdete.'],
      exp: '1789 a francia forradalom kezdete.', simple: '1789 – a franciák nemzeti ünnepe július 14.',
      why: { 1: 'Az amerikai Függetlenségi Nyilatkozat éve.', 2: 'Az európai forradalmak (és a magyar forradalom) éve.', 3: 'Napóleon császárrá koronázásának éve.' }, pts: 2 },
  ],
});

T.push({
  id: 'reformkor', title: 'A reformkor (1830–1848)', group: 'Magyarország a 19. században', prio: 1, w: 3, est: 50, prereq: ['habsburg18', 'forradalmak'],
  need: 'A reformkor fő kérdései (jobbágyfelszabadítás, közteherviselés, nemzeti nyelv, gazdasági modernizáció), Széchenyi István és Kossuth Lajos programja.',
  sum: '- Kezdete: 1825 (Széchenyi felajánlása az Akadémia javára) / 1830 (Hitel).\n- Széchenyi: *Hitel* (1830) – hitelhiány, ősiség, robot akadályozza a fejlődést; Lánchíd, gőzhajózás, Tisza-szabályozás.\n- Kossuth: *Pesti Hírlap* (1841-től); érdekegyesítés, kötelező örökváltság, védővám.\n- 1844: a magyar lesz az államnyelv.',
  lesson: `## Mi a reformkor?
Az **1825/1830 és 1848** közötti időszak, amikor a magyar politikusok a rendi társadalom **átalakítását** (polgári átalakulás) és a **nemzeti függetlenség** erősítését tűzték ki célul.

## A fő kérdések
| Kérdés | Mit akartak? |
|---|---|
| **jobbágyfelszabadítás** | a jobbágyok legyenek szabad földtulajdonosok (önkéntes, majd kötelező **örökváltság**) |
| **közteherviselés** | a nemesség is adózzon |
| **törvény előtti egyenlőség** | a rendi kiváltságok megszüntetése |
| **nemzeti nyelv** | a magyar legyen a hivatalos nyelv (1844-ben megvalósult) |
| **gazdasági fejlődés** | hitel, ipar, közlekedés |

## Széchenyi István – „a legnagyobb magyar”
- **1825**: birtokai egyévi jövedelmét felajánlja a **Magyar Tudós Társaság** (a mai MTA) alapítására.
- **Hitel (1830)**: a fejlődés akadálya a hitelhiány, ennek oka az **ősiség** és a **robot**.
- Gyakorlati alkotások: **Lánchíd**, gőzhajózás, Tisza-szabályozás, lóversenyek, kaszinók.
- Fokozatos reformokat akart, a **Habsburgokkal együttműködve**.

## Kossuth Lajos
- **Pesti Hírlap (1841-től)**: a reformeszmék népszerűsítése.
- **Érdekegyesítés**: a nemesség és a nép érdekeinek összekapcsolása (jogkiterjesztés).
- Kötelező örökváltság, **védővám** (Védegylet, 1844), iparfejlesztés.
- Radikálisabb, a független Magyarország felé haladt.

:::tip Széchenyi vs. Kossuth
Mindketten reformerek, de **Széchenyi** óvatosabb, a gazdaságot és a Habsburgokkal való együttműködést helyezte előtérbe; **Kossuth** gyorsabb, politikai változásokat és nagyobb önállóságot akart. Vitájuk 1841-ben (Széchenyi: *Kelet népe*) éleződött ki.
:::`,
  examples: [`**Feladat:** Miért tartotta Széchenyi a fejlődés akadályának az ősiséget?

**Megoldás:** Az ősiség miatt a nemesi birtokot nem lehetett szabadon eladni vagy elzálogosítani, így az nem lehetett hitel fedezete. Hitel nélkül a nemesek nem tudták korszerűsíteni gazdaságukat.`],
  mistakes: '- Széchenyit és Kossuthot ugyanolyan programúnak tekintik.\n- Azt hiszik, a jobbágyfelszabadítás a reformkorban megvalósult – csak 1848-ban.',
  tip: 'Széchenyi = Hitel, Lánchíd, Akadémia, fokozatosság. Kossuth = Pesti Hírlap, érdekegyesítés, védővám.',
  exam: 'Hosszú (magyar) esszé gyakori témája: a reformkor fő kérdései, Széchenyi vagy Kossuth programja.',
  flash: [['Hitel', '1830, Széchenyi István'], ['Pesti Hírlap', '1841-től, Kossuth Lajos'], ['Örökváltság', 'a jobbágy megváltja a földjét és terheit'], ['Magyar államnyelv', '1844'], ['Érdekegyesítés', 'Kossuth: a nemesség és a nép érdekeinek összekapcsolása']],
  q: [
    { id: 'tor-ref-01', st: 'Széchenyi–Kossuth', d: 2, type: 'match', q: 'Párosítsd a reformkori alkotást, intézményt a leírásával! (Mindegyik Széchenyi István vagy Kossuth Lajos nevéhez kötődik.)', pairs: [['Hitel (1830)', 'Széchenyi István könyve a gazdasági átalakulás szükségességéről'], ['Pesti Hírlap (1841)', 'Kossuth Lajos szerkesztette lap, amely széles közönséget mozgósított'], ['a Magyar Tudós Társaság (1825)', 'Széchenyi István birtokai egyévi jövedelmét ajánlotta fel rá'], ['Védegylet (1844)', 'Kossuth Lajos nevéhez kötődő mozgalom a hazai ipar védelmében']],
      h: ['Széchenyi: könyvek, Akadémia, Lánchíd.', 'Kossuth: újság, védővám.'],
      steps: ['Hitel – Széchenyi könyve a hitelről és a gazdasági átalakulásról.', 'Pesti Hírlap – Kossuth lapja.', 'Magyar Tudós Társaság (a mai Akadémia) – Széchenyi egyévi jövedelmét ajánlotta fel rá.', 'Védegylet – Kossuth nevéhez kötődik, a hazai ipart védte.'],
      exp: 'Széchenyi a gazdasági és kulturális reformok, Kossuth a politikai mozgósítás embere volt.', simple: 'Könyv és Akadémia → Széchenyi. Újság és Védegylet → Kossuth.', pts: 4 },
    { id: 'tor-ref-02', st: 'fogalmak', d: 2, type: 'mc', q: 'Mit jelent a **közteherviselés**?', opts: ['A nemesség is fizessen adót.', 'A jobbágyok ingyen kapják meg a földet.', 'A magyar legyen az államnyelv.', 'A városok önkormányzatot kapjanak.'], a: 0,
      h: ['„Teher” = adó, „közös” = mindenkire vonatkozik.', 'Ki nem fizetett addig adót?'],
      steps: ['A rendi társadalomban a nemesség adómentes volt.', 'A közteherviselés: a terhek (adók) közös viselése – a nemesség is adózzon.'],
      exp: 'A közteherviselés a nemesi adómentesség megszüntetését jelentette.', simple: 'Közös teher = mindenki fizet adót, a nemesek is.',
      why: { 1: 'Ez a (kártalanított) jobbágyfelszabadítás.', 2: 'Ez a nyelvkérdés.', 3: 'Ez nem a közteherviselés.' }, pts: 2 },
  ],
});

T.push({
  id: 'forradalom1848', title: 'Forradalom és szabadságharc (1848–1849)', group: 'Magyarország a 19. században', prio: 1, w: 3, est: 55, prereq: ['reformkor'],
  need: 'Március 15., a 12 pont, az áprilisi törvények, a Batthyány-kormány, a szabadságharc fő eseményei, a Függetlenségi nyilatkozat, a bukás és a megtorlás.',
  sum: '- 1848. március 15.: pesti forradalom, 12 pont, Nemzeti dal.\n- Áprilisi törvények (1848. április 11.): felelős kormány, jobbágyfelszabadítás, közteherviselés, népképviselet, sajtószabadság.\n- Batthyány Lajos: az első felelős magyar miniszterelnök.\n- Pákozd: 1848. szeptember 29.\n- Függetlenségi nyilatkozat: 1849. április 14., Debrecen.\n- Világosi fegyverletétel: 1849. augusztus 13.\n- Aradi vértanúk: 1849. október 6.',
  lesson: `## Március 15. és a 12 pont
**1848. március 15-én** Pesten a márciusi ifjak (Petőfi Sándor, Vasvári Pál, Irinyi József és társaik) kinyomtatták a **12 pont**ot és a *Nemzeti dal*t – cenzúra nélkül.

:::info A 12 pont (1848) – korabeli forrás, rövidítve
1. sajtószabadság, a cenzúra eltörlése · 2. felelős minisztérium Buda-Pesten · 3. évenkénti országgyűlés Pesten · 4. törvény előtti egyenlőség · 5. nemzeti őrsereg · 6. közös teherviselés · 7. az úrbéri viszonyok megszüntetése · 8. esküdtszék, képviselet egyenlőség alapján · 9. nemzeti bank · 10. a katonaság esküdjön az alkotmányra, a magyar katonákat ne vigyék külföldre · 11. a politikai foglyok szabadon bocsátása · 12. unió Erdéllyel
:::

## Az áprilisi törvények (1848. április 11.)
V. Ferdinánd szentesítette őket. Legfontosabb tartalmuk:
- **felelős kormány** (Batthyány Lajos miniszterelnök), évenkénti országgyűlés Pesten;
- **népképviseleti** országgyűlés (vagyoni/műveltségi cenzushoz kötött választójog);
- **jobbágyfelszabadítás** állami kártalanítással, **közteherviselés**, törvény előtti egyenlőség;
- **sajtószabadság**, nemzetőrség, **unió Erdéllyel**.
Az ország **alkotmányos monarchia** lett, a polgári átalakulás jogi alapjai megszülettek.

## A szabadságharc
| Dátum | Esemény |
|---|---|
| 1848. szeptember 29. | **pákozdi csata** – Jelačić csapatainak megállítása |
| 1849. tavasz | **tavaszi hadjárat** (Görgei Artúr) – sikeres hadjárat |
| 1849. április 14. | **Függetlenségi nyilatkozat** Debrecenben – a Habsburg-ház trónfosztása, Kossuth kormányzó-elnök |
| 1849. május 21. | **Buda visszafoglalása** |
| 1849. június | **orosz beavatkozás** a Habsburgok oldalán |
| 1849. augusztus 13. | **világosi fegyverletétel** (Görgei) |
| 1849. október 6. | **aradi vértanúk** kivégzése; Batthyány Lajost Pesten végezték ki |

:::tip Miért bukott el a szabadságharc?
A Habsburg és az orosz birodalom együttes túlereje; a nemzetiségekkel való ellentétek; nemzetközi támogatás hiánya.
:::`,
  examples: [`**Feladat:** Hogyan valósultak meg a 12 pont követelései az áprilisi törvényekben? Hozz két példát!

**Megoldás:** (1) A 2. pont (felelős minisztérium) megvalósult: létrejött a Batthyány-kormány. (2) A 6–7. pont (közteherviselés, úrbéri viszonyok megszüntetése) megvalósult: kimondták a közteherviselést és a jobbágyfelszabadítást.`],
  mistakes: '- Az áprilisi törvényeket március 15-re teszik.\n- A Függetlenségi nyilatkozatot Pestre teszik – Debrecenben fogadták el.\n- Batthyány Lajost az aradi vértanúk közé sorolják – ugyanazon a napon, de Pesten végezték ki.',
  tip: '3.15 (forradalom) → 4.11 (áprilisi törvények) → 9.29 (Pákozd) → 1849.4.14 (trónfosztás) → 8.13 (Világos) → 10.6 (Arad).',
  exam: 'Hosszú (magyar) esszé klasszikus témája: az áprilisi törvények, a 12 pont, a szabadságharc fordulópontjai.',
  flash: [['Áprilisi törvények', '1848. április 11.'], ['Első felelős miniszterelnök', 'Batthyány Lajos'], ['Pákozdi csata', '1848. szeptember 29.'], ['Függetlenségi nyilatkozat', '1849. április 14., Debrecen'], ['Világos', '1849. augusztus 13., fegyverletétel'], ['Aradi vértanúk', '1849. október 6.']],
  q: [
    { id: 'tor-48-01', st: 'forrás', d: 2, type: 'multi', ctx: ':::info Forrás: a 12 pontból (1848)\n„1. Kívánjuk a sajtó szabadságát, censura eltörlését. 2. Felelős ministeriumot Buda-Pesten. … 6. Közös teherviselés. 7. Úrbéri viszonyok megszüntetését. … 12. Unió Erdéllyel.”\n:::', q: 'Melyek valósultak meg az áprilisi törvényekben? (Több helyes válasz is lehet.)', opts: ['sajtószabadság', 'felelős minisztérium', 'közteherviselés', 'az úrbéri viszonyok megszüntetése (jobbágyfelszabadítás)', 'vagyoni feltételhez nem kötött, általános választójog', 'a nemzetiségek területi önkormányzata'], a: [0, 1, 2, 3],
      h: ['Az áprilisi törvények a forrásban szereplő követelések mindegyikét teljesítették.', 'A választójog vagyoni vagy műveltségi feltételhez volt kötve, a nemzetiségek kollektív jogait pedig nem rendezték.'],
      steps: ['Sajtótörvény ✓', 'Felelős kormány (Batthyány) ✓', 'Közteherviselés ✓', 'Jobbágyfelszabadítás (állami kártalanítással) ✓', 'Általános választójog ✗ – a választójogot vagyoni vagy műveltségi cenzushoz kötötték.', 'A nemzetiségek területi önkormányzata ✗ – ezt a törvények nem rendezték, ami később súlyos konfliktusokhoz vezetett.'],
      exp: 'A forrásban szereplő követelések megjelentek az áprilisi törvényekben – ezért tekintjük a törvénycsomagot a polgári átalakulás alapjának. A választójog azonban cenzusos maradt, és a nemzetiségi kérdés megoldatlan volt.', simple: 'Az áprilisi törvények „pipálták” a 12 pont fő követeléseit, de nem adtak mindenkinek szavazati jogot, és a nemzetiségek igényeit sem rendezték.',
      why: { 4: 'A választójog vagyoni vagy műveltségi feltételhez kötött (cenzusos) volt.', 5: 'A nemzetiségek kollektív (területi) jogait nem ismerték el – ez a szabadságharc idején fegyveres konfliktusokhoz vezetett.' }, pts: 3 },
    { id: 'tor-48-02', st: 'időrend', d: 1, type: 'order', q: 'Állítsd időrendbe! (Felül a legkorábbi.)', items: ['a 12 pont kinyomtatása', 'az áprilisi törvények szentesítése', 'a pákozdi csata', 'a Függetlenségi nyilatkozat', 'a világosi fegyverletétel', 'az aradi vértanúk kivégzése'],
      h: ['1848. márc. 15. – ápr. 11. – szept. 29. – 1849. ápr. 14. – aug. 13. – okt. 6.', 'Először a forradalom és a törvények, aztán a harc, végül a bukás.'],
      steps: ['1848.03.15', '1848.04.11', '1848.09.29', '1849.04.14', '1849.08.13', '1849.10.06'],
      exp: 'A forradalom és szabadságharc fő eseményei időrendben.', simple: 'Forradalom → törvények → első győzelem → trónfosztás → fegyverletétel → megtorlás.', pts: 3 },
    { id: 'tor-48-03', st: 'Függetlenségi nyilatkozat', d: 1, type: 'mc', q: 'Hol fogadták el a Függetlenségi nyilatkozatot 1849. április 14-én?', opts: ['Debrecenben', 'Pesten', 'Pozsonyban', 'Szegeden'], a: 0,
      h: ['A kormány és az országgyűlés a császári csapatok elől keletre költözött.', 'A református nagytemplomban…'],
      steps: ['1849 elején a kormány Debrecenbe költözött.', 'A Függetlenségi nyilatkozatot a debreceni református nagytemplomban fogadták el.'],
      exp: 'Debrecenben, a református nagytemplomban mondták ki a Habsburg-ház trónfosztását.', simple: 'Az országgyűlés Debrecenbe menekült – ott született a nyilatkozat.',
      why: { 1: 'Pest akkor császári kézen volt.', 2: 'Pozsony a reformkori országgyűlések helye volt.', 3: 'Szeged nem itt játszott szerepet.' }, pts: 2 },
  ],
});

T.push({
  id: 'dualizmus', title: 'A kiegyezés és a dualizmus kora (1867–1918)', group: 'Magyarország a 19. században', prio: 1, w: 3, est: 50, prereq: ['forradalom1848'],
  need: 'A kiegyezés előzményei és tartalma, a dualista állam működése, a gazdasági fejlődés, a nemzetiségi kérdés, Budapest fejlődése, a millennium.',
  sum: '- Kiegyezés: 1867 (Deák Ferenc); Ferenc József koronázása: 1867. június 8.\n- Közös ügyek: külügy, hadügy és az ezekhez szükséges pénzügy.\n- Gazdasági kiegyezés: 10 évente megújítandó (vámunió, közös pénz).\n- Horvát–magyar kiegyezés és nemzetiségi törvény: 1868.\n- Budapest egyesítése: 1873. Millennium: 1896.',
  lesson: `## A kiegyezés előzményei
1849 után **neoabszolutizmus** (Bach-korszak). A Habsburg Birodalom külpolitikai vereségei (1859, **1866** – porosz–osztrák háború) és pénzügyi gondjai miatt az udvar megegyezésre kényszerült. **Deák Ferenc** „húsvéti cikke” (1865) nyitotta meg az utat.

## A kiegyezés (1867)
**Osztrák–Magyar Monarchia**: két, belügyeiben önálló állam, közös uralkodóval (**Ferenc József**, koronázás: 1867. június 8.).
| Közös ügyek | Önálló ügyek |
|---|---|
| **külügy, hadügy** és az ezek fedezésére szolgáló **pénzügy** | belügy, igazságügy, oktatás, saját kormány és országgyűlés |
- A közös költségekhez való hozzájárulás arányát (**kvóta**) és a **gazdasági kiegyezést** (vámunió, közös pénz) **10 évente** újratárgyalták.
- Miniszterelnök: **Andrássy Gyula** (1867–1871).

## A dualizmus kora
- **Gazdaság:** vasútépítés, malomipar, gépipar (pl. Ganz), mezőgazdasági export – gyors fejlődés.
- **Budapest egyesítése (1873)**, világvárossá fejlődés (sugárutak, földalatti 1896).
- **Nemzetiségek:** horvát–magyar kiegyezés (1868), **nemzetiségi törvény (1868)** – egyéni jogokat adott, de kollektív (területi) autonómiát nem.
- **Millennium (1896)**: a honfoglalás ezeréves évfordulója.

:::tip Érvek a kiegyezésről
Pro: béke, gazdasági fejlődés, alkotmányosság. Kontra: a teljes függetlenség feladása, a nemzetiségi problémák rendezetlensége.
:::`,
  examples: [`**Feladat:** Mi volt a kiegyezés két fő előnye Magyarország számára?

**Megoldás:** (1) Helyreállt az alkotmányosság: saját kormány és országgyűlés. (2) Gyors gazdasági fejlődés indult (vasút, ipar, Budapest).`],
  mistakes: '- A közös ügyek közé sorolják a belügyet vagy az oktatást.\n- A kiegyezést 1848-ra vagy 1896-ra teszik.',
  tip: 'Közös ügyek = külügy + hadügy + (ezekhez) pénzügy. „K-H-P”.',
  exam: 'Hosszú (magyar) esszé gyakori témája: a kiegyezés tartalma, a dualizmus kori gazdasági fejlődés.',
  flash: [['Kiegyezés', '1867, Deák Ferenc'], ['Közös ügyek', 'külügy, hadügy és az ezekhez szükséges pénzügy'], ['Gazdasági kiegyezés', '10 évente megújítandó'], ['Nemzetiségi törvény', '1868'], ['Budapest egyesítése', '1873']],
  q: [
    { id: 'tor-dua-01', st: 'közös ügyek', d: 1, type: 'multi', q: 'Melyek voltak a közös ügyek a kiegyezés után? (Több helyes válasz is lehet.)', opts: ['külügy', 'hadügy', 'a közös ügyeket fedező pénzügy', 'oktatásügy', 'belügy'], a: [0, 1, 2],
      h: ['Három közös ügy volt.', 'Az oktatás és a belügy önálló maradt.'],
      steps: ['Közös: külügy, hadügy, és az ezekhez szükséges pénzügy.', 'Önálló: belügy, igazságügy, oktatás stb.'],
      exp: 'A közös ügyek: külügy, hadügy és az ezeket fedező pénzügy.', simple: 'Közös: a „kifelé” és a „háború” ügyei. A „belső” ügyek önállóak maradtak.',
      why: { 3: 'Az oktatás magyar belügy volt.', 4: 'A belügy önálló volt.' }, pts: 3 },
    { id: 'tor-dua-02', st: 'szereplők', d: 1, type: 'mc', q: 'Ki volt a kiegyezés fő magyar kidolgozója, „a haza bölcse”?', opts: ['Deák Ferenc', 'Kossuth Lajos', 'Széchenyi István', 'Batthyány Lajos'], a: 0,
      h: ['A húsvéti cikk (1865) szerzője.', 'Kossuth emigrációból ellenezte a kiegyezést.'],
      steps: ['Deák Ferenc húsvéti cikke (1865) nyitotta meg a tárgyalásokat.', 'Ő dolgozta ki a kiegyezés magyar álláspontját.'],
      exp: 'Deák Ferenc a kiegyezés megalkotója.', simple: 'Deák = kiegyezés = 1867.',
      why: { 1: 'Kossuth ellenezte a kiegyezést (Kasszandra-levél).', 2: 'Széchenyi 1860-ban meghalt.', 3: 'Batthyányt 1849-ben kivégezték.' }, pts: 2 },
  ],
});

T.push({
  id: 'vh1', title: 'Az első világháború és a trianoni békeszerződés', group: 'A világháborúk kora', prio: 1, w: 3, est: 50, prereq: ['dualizmus'],
  need: 'Az első világháború okai, szövetségi rendszerek, fő frontok és fordulópontok, a háború vége, az 1918–1919-es magyarországi események, a trianoni békeszerződés.',
  sum: '- Szövetségek: antant (Franciaország, Nagy-Britannia, Oroszország) ↔ központi hatalmak (Németország, Osztrák–Magyar Monarchia).\n- Kiváltó ok: a szarajevói merénylet, 1914. június 28.\n- 1917: az USA belép, oroszországi forradalmak.\n- Vége: 1918. november (fegyverszünet).\n- Magyarországon: őszirózsás forradalom (1918. okt. 31.), Tanácsköztársaság (1919. márc. 21. – aug. 1.).\n- Trianon: 1920. június 4. – az ország területe kb. 282 ezer km²-ről 93 ezer km²-re csökkent (Horvátország nélkül).',
  lesson: `## Okok
- **Mélyebb okok:** nagyhatalmi versengés (gyarmatok, piacok), fegyverkezés, nacionalizmus, a Balkán feszültségei.
- **Kiváltó ok:** **1914. június 28.**, **Szarajevó** – egy szerb nacionalista merénylő megölte **Ferenc Ferdinánd** trónörököst.

## Szövetségi rendszerek
| Antant | Központi hatalmak |
|---|---|
| Franciaország, Nagy-Britannia, Oroszország (később Olaszország, USA stb.) | Németország, Osztrák–Magyar Monarchia (később Oszmán Birodalom, Bulgária) |

## A háború menete
- Nyugaton **állóháború** (lövészárkok, pl. Verdun, Somme), új fegyverek (gépfegyver, harci gáz, tank, repülő).
- **1917**: az **USA belép** a háborúba; Oroszországban forradalmak, majd kilépés (breszt-litovszki béke, 1918).
- **1918 ősze**: a központi hatalmak összeomlása; a nyugati fronton **1918. november 11.**: fegyverszünet.

## Magyarország 1918–1920
- **Őszirózsás forradalom (1918. október 31.)**, Károlyi Mihály; köztársaság kikiáltása (1918. november 16.).
- **Tanácsköztársaság (1919. március 21. – augusztus 1.)**.
- **Trianoni békeszerződés: 1920. június 4.**

## A trianoni békeszerződés következményei
| | Előtte (Horvátország nélkül) | Utána |
|---|---|---|
| terület | kb. 282 ezer km² | kb. 93 ezer km² |
| népesség | kb. 18,2 millió | kb. 7,6 millió |
- Több mint 3 millió magyar került az új határokon kívülre.
- Hadsereg korlátozása (legfeljebb 35 000 fő), jóvátétel.
- A revízió (a határok módosítása) a két világháború közötti magyar külpolitika fő célja lett.`,
  examples: [`**Feladat:** A trianoni béke után az ország területének hány százaléka maradt meg (Horvátország nélkül számolva, kerekítve)?

**Megoldás:** $93 : 282 \\approx 0{,}33$ → kb. **33%** maradt meg, vagyis kb. 67%-a (kétharmada) elveszett.`],
  mistakes: '- A kiváltó okot és a mélyebb okokat összekeverik.\n- Trianon évét 1918-ra vagy 1919-re teszik – 1920. június 4.',
  tip: 'Kiváltó ok = „gyufa” (Szarajevó). Mélyebb okok = „puskaporos hordó” (nagyhatalmi ellentétek).',
  exam: 'Mindkét esszétípusban előfordul: egyetemes (a háború jellemzői) és magyar (Trianon következményei).',
  flash: [['Szarajevói merénylet', '1914. június 28.'], ['Antant', 'Franciaország, Nagy-Britannia, Oroszország'], ['Trianoni béke', '1920. június 4.'], ['Őszirózsás forradalom', '1918. október 31.'], ['Tanácsköztársaság', '1919. március 21. – augusztus 1.']],
  q: [
    { id: 'tor-vh1-01', st: 'szövetségek', d: 1, type: 'mc', q: 'Melyik ország tartozott a központi hatalmakhoz?', opts: ['Németország', 'Franciaország', 'Nagy-Britannia', 'Oroszország'], a: 0,
      h: ['A központi hatalmak Európa közepén helyezkedtek el.', 'Az Osztrák–Magyar Monarchia szövetségese…'],
      steps: ['Központi hatalmak: Németország, Osztrák–Magyar Monarchia (+ Oszmán Birodalom, Bulgária).', 'A többi az antanthoz tartozott.'],
      exp: 'Németország a Monarchia legfőbb szövetségese volt.', simple: 'A „közepén” lévők: Németország és a Monarchia.',
      why: { 1: 'Antant.', 2: 'Antant.', 3: 'Antant.' }, pts: 2 },
    { id: 'tor-vh1-02', st: 'Trianon számok', d: 2, type: 'num', q: 'A trianoni béke előtt Magyarország területe (Horvátország nélkül) kb. 282 ezer km², utána kb. 93 ezer km² volt. Az eredeti terület hány százaléka veszett el? (Egész százalékra kerekítve)', a: 67, tol: 1.01, unit: '%',
      h: ['Számold ki először, mennyi veszett el: 282 − 93.', 'Ezt oszd el az eredeti területtel, és szorozd 100-zal.'],
      steps: ['Elveszett: $282 - 93 = 189$ ezer km².', '$189 : 282 \\approx 0{,}67$', 'Kb. **67%** (kétharmad).'],
      exp: 'Az ország területének kb. kétharmada (67%) került más államokhoz.', simple: '3 egyforma részből 2 elveszett, 1 maradt.', pts: 2 },
    { id: 'tor-vh1-03', st: 'okok', d: 2, type: 'mc', q: 'Melyik az első világháború **kiváltó** oka (és nem mélyebb oka)?', opts: ['a szarajevói merénylet', 'a nagyhatalmak gyarmati versengése', 'a fegyverkezési verseny', 'a nacionalizmus erősödése'], a: 0,
      h: ['A kiváltó ok egy konkrét esemény, amely „kirobbantja” a háborút.', 'Melyik egy konkrét, dátumhoz köthető esemény?'],
      steps: ['A gyarmati versengés, a fegyverkezés és a nacionalizmus hosszú távú, mélyebb okok.', 'A szarajevói merénylet (1914. június 28.) konkrét esemény: a kiváltó ok.'],
      exp: 'A szarajevói merénylet a kiváltó ok, a többi a háború mélyebb oka.', simple: 'A mélyebb okok a puskaporos hordó, a merénylet a gyufa.',
      why: { 1: 'Mélyebb (hosszú távú) ok.', 2: 'Mélyebb ok.', 3: 'Mélyebb ok.' }, pts: 2 },
  ],
});

T.push({
  id: 'ket-vh-kozott', title: 'A két világháború között', group: 'A világháborúk kora', prio: 1, w: 2, est: 50, prereq: ['vh1'],
  need: 'A gazdasági világválság, a totális diktatúrák (fasizmus, nácizmus, sztálini diktatúra) jellemzői; a Horthy-korszak: Bethlen konszolidációja, revízió, zsidótörvények.',
  sum: '- Gazdasági világválság: 1929 (New York-i tőzsdekrach).\n- Mussolini hatalomra jutása: 1922; Hitler kancellár: 1933. január 30.\n- Totális diktatúra: egypártrendszer, vezérkultusz, terror, propaganda, a gazdaság állami irányítása.\n- Horthy Miklós kormányzó: 1920–1944.\n- Bethlen István kormánya (1921–1931): konszolidáció, népszövetségi kölcsön, pengő (1927).\n- Revízió: első és második bécsi döntés (1938, 1940).\n- Zsidótörvények: 1938-tól.',
  lesson: `## A gazdasági világválság (1929–1933)
**1929 októberében** a New York-i tőzsde összeomlott. Következmények: csődök, tömeges munkanélküliség, a nemzetközi kereskedelem visszaesése – a válság megerősítette a szélsőséges mozgalmakat.

## Totális diktatúrák
| Jellemző | Példa |
|---|---|
| **egypártrendszer** | NSDAP Németországban, kommunista párt a Szovjetunióban |
| **vezérkultusz** | Hitler, Sztálin, Mussolini |
| **terror** | titkosrendőrség, koncentrációs táborok, Gulag |
| **propaganda** | a sajtó, a rádió, a film állami ellenőrzése |
- **Olaszország:** Mussolini (1922-től), fasizmus.
- **Németország:** Hitler kancellár (**1933. január 30.**), nemzetiszocializmus – fajelmélet, antiszemitizmus, élettér.
- **Szovjetunió:** Sztálin diktatúrája – erőltetett iparosítás, kollektivizálás, tisztogatások.

## Magyarország: a Horthy-korszak
- **Horthy Miklós** kormányzó (1920–1944).
- **Bethlen István** miniszterelnök (1921–1931): **konszolidáció** – politikai stabilitás, **népszövetségi kölcsön (1924)**, új pénz, a **pengő (1927)**.
- Válság után jobbratolódás (Gömbös Gyula).
- **Revízió:** német–olasz támogatással az **első (1938)** és a **második bécsi döntés (1940)** – területek visszacsatolása.
- **Zsidótörvények (1938-tól)**: a zsidó származású állampolgárok jogainak fokozatos korlátozása.`,
  examples: [`**Feladat:** Miért erősítette a gazdasági világválság a szélsőséges mozgalmakat?

**Megoldás:** A tömeges munkanélküliség és nyomor miatt sokan elveszítették bizalmukat a demokratikus pártokban, és a gyors, radikális megoldásokat ígérő szélsőséges mozgalmak felé fordultak (pl. a náci párt Németországban).`],
  mistakes: '- A Horthy-korszakot totális diktatúrának tekintik – tekintélyelvű, korlátozott parlamentáris rendszer volt.\n- Hitler hatalomra jutását 1939-re teszik.',
  tip: 'Totális diktatúra négy jele: egypárt, vezér, terror, propaganda.',
  exam: 'Rövid esszé: a totális diktatúrák jellemzői; hosszú esszé: Bethlen konszolidációja, a revíziós politika.',
  flash: [['Gazdasági világválság kezdete', '1929'], ['Hitler kancellár', '1933. január 30.'], ['Bethlen István miniszterelnöksége', '1921–1931'], ['A pengő bevezetése', '1927'], ['Első bécsi döntés', '1938']],
  q: [
    { id: 'tor-kvk-01', st: 'diktatúrák', d: 1, type: 'multi', q: 'Melyek a totális diktatúrák jellemzői? (Több helyes válasz is lehet.)', opts: ['egypártrendszer', 'vezérkultusz', 'terror és titkosrendőrség', 'szabad, többpárti választások', 'független sajtó'], a: [0, 1, 2],
      h: ['A totális diktatúra az élet minden területét ellenőrizni akarja.', 'A szabad választás és a független sajtó a demokrácia jellemzői.'],
      steps: ['Egypártrendszer ✓, vezérkultusz ✓, terror ✓.', 'Szabad választás és független sajtó: a demokráciára jellemző ✗.'],
      exp: 'A totális diktatúrára az egypártrendszer, a vezérkultusz, a terror és a propaganda jellemző.', simple: 'Diktatúrában egy párt, egy vezér van, és mindenkit figyelnek.',
      why: { 3: 'Ez a demokrácia jellemzője.', 4: 'Diktatúrában a sajtót állami ellenőrzés alá vonják.' }, pts: 3 },
    { id: 'tor-kvk-02', st: 'Bethlen', d: 2, type: 'mc', q: 'Melyik intézkedés kötődik Bethlen István konszolidációjához?', opts: ['a pengő bevezetése (1927)', 'a zsidótörvények (1938)', 'a kiegyezés (1867)', 'a földosztás (1945)'], a: 0,
      h: ['Bethlen 1921–1931 között volt miniszterelnök.', 'Melyik esemény esik erre az időszakra?'],
      steps: ['Bethlen-kormány: 1921–1931.', 'A pengőt 1927-ben vezették be – stabil pénz, a konszolidáció része.'],
      exp: 'A pengő bevezetése a pénzügyi stabilizáció része volt a Bethlen-korszakban.', simple: 'Bethlen = rendbe tette a gazdaságot = új, stabil pénz.',
      why: { 1: '1938 már a Bethlen-kormány után volt.', 2: 'A kiegyezés Deák nevéhez kötődik.', 3: 'A földosztás 1945-ben, a háború után történt.' }, pts: 2 },
  ],
});

T.push({
  id: 'vh2', title: 'A második világháború és a holokauszt', group: 'A világháborúk kora', prio: 1, w: 3, est: 55, prereq: ['ket-vh-kozott'],
  need: 'A második világháború kitörése, fő szakaszai és fordulópontjai, Magyarország háborús szerepvállalása, a holokauszt, a háború vége.',
  sum: '- Kitörés: 1939. szeptember 1. (Lengyelország megtámadása).\n- 1941. június 22.: Németország megtámadja a Szovjetuniót; Magyarország hadba lép (1941. június 27.).\n- Fordulópontok: Sztálingrád (1942–1943), doni katasztrófa (1943. január), Normandia (1944. június 6.).\n- Német megszállás: 1944. március 19.; deportálások: 1944 május–július.\n- Kiugrási kísérlet: 1944. október 15., nyilas hatalomátvétel.\n- Háború vége Európában: 1945. május 8.',
  lesson: `## A háború kitörése és első szakasza
**1939. szeptember 1.**: Németország megtámadja **Lengyelországot** → Nagy-Britannia és Franciaország hadat üzen. 1940: Franciaország veresége, angliai csata.

## A háború kiszélesedése
- **1941. június 22.**: Németország megtámadja a **Szovjetuniót**.
- **1941. december 7.**: Japán megtámadja **Pearl Harbort** → az **USA** belép a háborúba.

## Fordulópontok
| Esemény | Idő |
|---|---|
| **Sztálingrád** – német vereség | 1942 ősz – 1943. február |
| **El-Alamein** – a tengelyhatalmak afrikai veresége | 1942 ősz |
| **Midway** – fordulat a csendes-óceáni hadszíntéren | 1942. június |
| **normandiai partraszállás** (második front) | 1944. június 6. |

## Magyarország a háborúban
- **1941. június 27.**: hadba lépés a Szovjetunió ellen (Kassa bombázása után).
- **1943. január**: a **2. magyar hadsereg** katasztrófája a **Donnál**.
- **1944. március 19.**: **német megszállás**.
- **Holokauszt:** 1944 tavaszán–nyarán a vidéki zsidóság szinte teljes deportálása (több mint 430 ezer ember, nagyrészt **Auschwitz-Birkenauba**). A magyarországi holokauszt több százezer áldozatot követelt.
- **1944. október 15.**: Horthy sikertelen **kiugrási kísérlete** → nyilas hatalomátvétel (Szálasi Ferenc).
- **Budapest ostroma**: 1944 december – 1945 február.

## A háború vége
**1945. május 8.**: Németország feltétel nélküli megadása (Európában vége a háborúnak). **1945. augusztus**: atombomba Hirosimára és Nagaszakira; **1945. szeptember 2.**: Japán kapitulációja.

:::warn A holokausztról
A holokauszt (soá) a nemzetiszocialista Németország és szövetségesei által végrehajtott népirtás, amelynek mintegy hatmillió európai zsidó esett áldozatul, továbbá romák és más üldözött csoportok tagjai. Az emlékezés és a tények pontos ismerete közös felelősségünk.
:::`,
  examples: [`**Feladat:** Miért nevezzük Sztálingrádot a háború fordulópontjának?

**Megoldás:** A német 6. hadsereg megsemmisülése (1943. február) után a keleti fronton a kezdeményezés véglegesen a Szovjetunióhoz került; a német hadsereg ettől kezdve visszavonulásra kényszerült.`],
  mistakes: '- A német megszállást 1944 októberére teszik – 1944. március 19.\n- A doni katasztrófát 1944-re teszik – 1943 január.',
  tip: 'Magyar időrend: 1941.06.27 hadba lépés → 1943.01 Don → 1944.03.19 megszállás → 1944.05–07 deportálások → 1944.10.15 kiugrási kísérlet.',
  exam: 'Mindkét esszétípusban előfordul; a holokauszt és Magyarország háborús szerepe kiemelt téma.',
  flash: [['A második világháború kitörése', '1939. szeptember 1.'], ['Magyarország hadba lépése', '1941. június 27.'], ['Doni katasztrófa', '1943. január'], ['Német megszállás', '1944. március 19.'], ['Normandiai partraszállás', '1944. június 6.'], ['Háború vége Európában', '1945. május 8.']],
  q: [
    { id: 'tor-vh2-01', st: 'magyar időrend', d: 2, type: 'order', q: 'Állítsd időrendbe a magyar vonatkozású eseményeket! (Felül a legkorábbi.)', items: ['hadba lépés a Szovjetunió ellen', 'a doni katasztrófa', 'a német megszállás', 'a kiugrási kísérlet és a nyilas hatalomátvétel'],
      h: ['1941 – 1943 – 1944 tavasz – 1944 ősz', 'Először belépünk a háborúba, utána a nagy vereség, aztán a megszállás.'],
      steps: ['1941. június 27.: hadba lépés.', '1943. január: Don.', '1944. március 19.: német megszállás.', '1944. október 15.: kiugrási kísérlet.'],
      exp: 'Helyes sorrend: 1941 → 1943 → 1944. március → 1944. október.', simple: 'Belépés → vereség → megszállás → kiugrás kudarca.', pts: 3 },
    { id: 'tor-vh2-02', st: 'fordulópontok', d: 1, type: 'mc', q: 'Mi történt 1944. június 6-án?', opts: ['a szövetségesek partra szálltak Normandiában', 'Németország megtámadta Lengyelországot', 'Japán megtámadta Pearl Harbort', 'Németország kapitulált'], a: 0,
      h: ['Ez a „D-nap”.', 'Megnyílt a második front Nyugat-Európában.'],
      steps: ['1944. június 6.: normandiai partraszállás – a nyugati (második) front megnyitása.'],
      exp: 'A normandiai partraszállással nyílt meg a második front Nyugat-Európában.', simple: 'D-nap = 1944. június 6. = Normandia.',
      why: { 1: '1939. szeptember 1.', 2: '1941. december 7.', 3: '1945. május 8.' }, pts: 2 },
  ],
});

T.push({
  id: 'hideghaboru', title: 'A kétpólusú világ és az európai integráció', group: '1945 után', prio: 2, w: 2, est: 45, prereq: ['vh2'],
  need: 'A hidegháború kialakulása és fő eseményei, a két katonai tömb, a berlini fal, a gyarmatbirodalmak felbomlása, az európai integráció, a kétpólusú világ vége.',
  sum: '- ENSZ: 1945.\n- Truman-elv és Marshall-terv: 1947.\n- NATO: 1949; Varsói Szerződés: 1955.\n- Berlini fal: 1961–1989 (lebontás kezdete: 1989. november 9.).\n- Kubai rakétaválság: 1962.\n- Római szerződés (Európai Gazdasági Közösség): 1957.\n- A Szovjetunió felbomlása: 1991.',
  lesson: `## A hidegháború
A második világháború után a világ **két szuperhatalom** – az **USA** és a **Szovjetunió** – köré rendeződött. „Hideg”, mert közvetlen fegyveres harc nem volt köztük, de fegyverkezési verseny, ideológiai harc és helyi háborúk (pl. Korea, Vietnam) igen.

| Nyugati tömb | Keleti tömb |
|---|---|
| USA vezetésével, piacgazdaság, többpártrendszer | Szovjetunió vezetésével, tervgazdaság, egypártrendszer |
| **NATO (1949)** | **Varsói Szerződés (1955)** |
| **Marshall-terv (1947)** – gazdasági segély | KGST (1949) |

## Fontos események
- **1948–1949**: berlini blokád; két német állam (1949).
- **1961**: a **berlini fal** felépítése.
- **1962**: **kubai rakétaválság** – a világ a nukleáris háború szélén.
- **Enyhülés** (1970-es évek), majd **Gorbacsov** reformjai (1985-től).
- **1989. november 9.**: a berlini fal megnyitása; **1990**: német újraegyesítés; **1991**: a **Szovjetunió felbomlása**.

## Az európai integráció
- **1957**: **római szerződés** – Európai Gazdasági Közösség (EGK).
- **1992**: **maastrichti szerződés** → Európai Unió (1993).
- Magyarország: **NATO-tag 1999**, **EU-tag 2004. május 1.**`,
  examples: [`**Feladat:** Miért nevezték „hidegnek” a hidegháborút?

**Megoldás:** Mert a két szuperhatalom között nem tört ki közvetlen fegyveres konfliktus; a szembenállás fegyverkezési versenyben, propagandában, gazdasági versengésben és mások területén vívott helyi háborúkban nyilvánult meg.`],
  mistakes: '- A NATO és a Varsói Szerződés alapítási évét felcserélik.\n- A berlini fal építését 1949-re teszik – 1961.',
  tip: 'NATO 49, VSZ 55 – a nyugati szövetség jött létre előbb.',
  exam: 'Rövid (egyetemes) esszé témája lehet: a kétpólusú világ kialakulása, az európai integráció.',
  flash: [['NATO', '1949'], ['Varsói Szerződés', '1955'], ['Berlini fal', '1961–1989'], ['Kubai rakétaválság', '1962'], ['Római szerződés', '1957'], ['Magyarország EU-csatlakozása', '2004. május 1.']],
  q: [
    { id: 'tor-hh-01', st: 'tömbök', d: 1, type: 'mc', q: 'Melyik katonai szövetséget hozta létre a Szovjetunió és szövetségesei 1955-ben?', opts: ['Varsói Szerződés', 'NATO', 'KGST', 'ENSZ'], a: 0,
      h: ['A NATO a nyugati szövetség (1949).', 'A KGST gazdasági szervezet volt.'],
      steps: ['1955: Varsói Szerződés – a keleti tömb katonai szövetsége.'],
      exp: 'A Varsói Szerződés a keleti tömb katonai szövetsége volt (1955–1991).', simple: 'Nyugat: NATO. Kelet: Varsói Szerződés.',
      why: { 1: 'A NATO a nyugati katonai szövetség (1949).', 2: 'A KGST gazdasági együttműködési szervezet (1949).', 3: 'Az ENSZ nemzetközi szervezet (1945).' }, pts: 2 },
  ],
});

T.push({
  id: 'magy1945', title: 'Magyarország 1945–1990: diktatúra, forradalom, rendszerváltás', group: '1945 után', prio: 1, w: 3, est: 60, prereq: ['vh2', 'hideghaboru'],
  need: 'A koalíciós évek és a kommunista hatalomátvétel, a Rákosi-diktatúra, az 1956-os forradalom és szabadságharc, a Kádár-korszak, a rendszerváltás.',
  sum: '- 1945: földosztás; novemberi választás – Kisgazdapárt győzelme.\n- 1948–1949: kommunista hatalomátvétel („a fordulat éve”), 1949: alkotmány.\n- Rákosi-diktatúra: ÁVH, koncepciós perek (Rajk-per, 1949), kollektivizálás, erőltetett iparosítás.\n- 1956. október 23. – november 4.: forradalom és szabadságharc; Nagy Imre kivégzése: 1958. június 16.\n- Kádár-korszak (1956–1988): megtorlás, majd „puha diktatúra”; új gazdasági mechanizmus (1968).\n- Rendszerváltás: Nemzeti Kerekasztal (1989), Nagy Imre újratemetése (1989. június 16.), köztársaság kikiáltása (1989. október 23.), szabad választások (1990).',
  lesson: `## A koalíciós évek (1945–1948)
- **1945**: **földosztás**; **novemberi választás** – a Független Kisgazdapárt abszolút többséget szerzett.
- A kommunisták a szovjet megszállók támogatásával, „**szalámitaktikával**” gyengítették ellenfeleiket.
- **1947**: „kékcédulás” választás (csalások). **1948**: a „**fordulat éve**” – a pártok felszámolása, az MDP létrejötte, államosítások.

## A Rákosi-diktatúra (1949–1956)
- **1949**: szovjet mintájú **alkotmány** (augusztus 20.).
- Terror: **ÁVH** (Államvédelmi Hatóság), **koncepciós perek** (pl. Rajk-per, 1949; Mindszenty-per), kitelepítések.
- **Erőltetett iparosítás**, a mezőgazdaság **kollektivizálása** (téeszek), beszolgáltatás.
- **1953**: Sztálin halála után **Nagy Imre** első kormánya – enyhítések.

## Az 1956-os forradalom és szabadságharc
| Dátum | Esemény |
|---|---|
| október 23. | tüntetés Budapesten, a Sztálin-szobor ledöntése, harc a Rádiónál |
| október 24–28. | fegyveres harcok; Nagy Imre miniszterelnök |
| október 28–30. | tűzszünet, a forradalom győzelme; többpártrendszer |
| november 1. | a Varsói Szerződésből való kilépés és a semlegesség kinyilvánítása |
| **november 4.** | **szovjet támadás**, a forradalom leverése; Kádár János kormánya |
Megtorlás: sok ezer bebörtönzött, több száz kivégzett; **Nagy Imrét 1958. június 16-án kivégezték**. Mintegy 200 ezer ember menekült el az országból.

## A Kádár-korszak (1956–1988)
Megtorlás után **konszolidáció**: amnesztia (1963), „aki nincs ellenünk, az velünk van”. **Új gazdasági mechanizmus (1968)**: piaci elemek. Viszonylagos jólét („gulyáskommunizmus”), de növekvő **eladósodás**.

## A rendszerváltás (1989–1990)
- Ellenzéki szervezetek (MDF, SZDSZ, Fidesz), **Ellenzéki Kerekasztal**, majd **Nemzeti Kerekasztal** (1989).
- **1989. június 16.**: Nagy Imre és társai **újratemetése**.
- **1989. október 23.**: a **Magyar Köztársaság** kikiáltása.
- **1990 tavasza**: első **szabad választások**; **Antall József** miniszterelnök.
- **1991**: a szovjet csapatok kivonulása.`,
  examples: [`**Feladat:** Miért volt jelentős 1956. november 1.?

**Megoldás:** Nagy Imre kormánya kinyilvánította a Varsói Szerződésből való kilépést és Magyarország semlegességét – ez a szovjet tömbből való kiszakadás szándékát jelentette, és a szovjet vezetés számára elfogadhatatlan volt.`],
  mistakes: '- Az 1956-os forradalom kezdetét november 4-re teszik – október 23.\n- A köztársaság 1989-es kikiáltását 1990-re teszik.',
  tip: '1945 földosztás → 1948 fordulat → 1949 alkotmány → 1956 forradalom → 1968 reform → 1989 rendszerváltás.',
  exam: 'A hosszú (magyar) esszék egyik leggyakoribb korszaka: Rákosi-diktatúra, 1956, Kádár-korszak.',
  flash: [['A fordulat éve', '1948'], ['ÁVH', 'Államvédelmi Hatóság – politikai rendőrség'], ['1956-os forradalom kezdete', '1956. október 23.'], ['Szovjet támadás', '1956. november 4.'], ['Nagy Imre kivégzése', '1958. június 16.'], ['Új gazdasági mechanizmus', '1968']],
  q: [
    { id: 'tor-45-01', st: '1956', d: 1, type: 'order', q: 'Állítsd időrendbe az 1956-os eseményeket! (Felül a legkorábbi.)', items: ['a tüntetés és a harc a Rádiónál', 'a tűzszünet és a forradalom győzelme', 'a semlegesség kinyilvánítása', 'a szovjet támadás'],
      h: ['október 23. – október 28. – november 1. – november 4.', 'A forradalom győzelme után jött a semlegesség, utána a támadás.'],
      steps: ['október 23.: tüntetés, Rádió.', 'október 28.: tűzszünet.', 'november 1.: semlegesség.', 'november 4.: szovjet támadás.'],
      exp: 'Az 1956-os forradalom fő eseményei időrendben.', simple: 'Kitör → győz → kilép a Varsói Szerződésből → leverik.', pts: 3 },
    { id: 'tor-45-02', st: 'Rákosi', d: 2, type: 'multi', q: 'Mely jelenségek jellemezték a Rákosi-diktatúrát? (Több helyes válasz is lehet.)', opts: ['koncepciós perek', 'kollektivizálás', 'erőltetett iparosítás', 'többpárti szabad választások', 'az új gazdasági mechanizmus'], a: [0, 1, 2],
      h: ['Az új gazdasági mechanizmus 1968-as, a Kádár-korszakhoz tartozik.', 'Diktatúrában nincsenek szabad választások.'],
      steps: ['Koncepciós perek ✓ (pl. Rajk-per).', 'Kollektivizálás ✓.', 'Erőltetett iparosítás ✓.', 'Szabad választások ✗.', 'Új gazdasági mechanizmus ✗ (Kádár-korszak, 1968).'],
      exp: 'A Rákosi-diktatúra jellemzői: terror, koncepciós perek, kollektivizálás, erőltetett iparosítás.', simple: 'Rákosi = félelem, perek, téesz, nehézipar.',
      why: { 3: 'A diktatúrában nem voltak szabad választások.', 4: 'Ez a Kádár-korszak reformja (1968).' }, pts: 3 },
    { id: 'tor-45-03', st: 'rendszerváltás', d: 1, type: 'mc', q: 'Mikor kiáltották ki a Magyar Köztársaságot?', opts: ['1989. október 23.', '1956. október 23.', '1990. május 2.', '1949. augusztus 20.'], a: 0,
      h: ['A dátum szándékosan esett egy 1956-os évfordulóra.', 'A rendszerváltás éve.'],
      steps: ['1989. október 23.: Szűrös Mátyás ideiglenes köztársasági elnök kikiáltotta a Magyar Köztársaságot.'],
      exp: 'A köztársaság kikiáltása 1989. október 23-án, az 1956-os forradalom évfordulóján történt.', simple: 'Október 23. – kétszer is: 1956-ban a forradalom, 1989-ben a köztársaság.',
      why: { 1: 'A forradalom kezdete.', 2: 'Az első szabadon választott Országgyűlés alakuló ülése.', 3: 'A szovjet mintájú alkotmány elfogadása.' }, pts: 2 },
  ],
});

T.push({
  id: 'allampolgari', title: 'Társadalmi és állampolgári ismeretek', group: '1945 után', prio: 2, w: 1, est: 35, prereq: [],
  need: 'Magyarország alkotmányos rendje: az Alaptörvény, a hatalmi ágak, az Országgyűlés, a Kormány, a köztársasági elnök, az Alkotmánybíróság; választójog, alapvető jogok.',
  sum: '- Alaptörvény: 2012. január 1-jén lépett hatályba.\n- Országgyűlés: 199 képviselő, 4 évre választják.\n- A köztársasági elnököt az Országgyűlés választja 5 évre.\n- A miniszterelnököt az Országgyűlés választja.\n- Választójog: 18 éves kortól.\n- Hatalmi ágak: törvényhozó, végrehajtó, igazságszolgáltatás.',
  lesson: `:::info Megjegyzés
A hivatalos történelem-követelmények a korszakok mellett társadalmi és állampolgári ismereteket is tartalmaznak. Ez a lecke az alapokat foglalja össze; a pontos témaköröket ellenőrizd az aktuális vizsgaleírásban!
:::

## Magyarország alkotmányos rendje
- **Alaptörvény**: 2011-ben fogadták el, **2012. január 1-jén** lépett hatályba.
- **Hatalmi ágak megosztása** (Montesquieu nyomán):
| Hatalmi ág | Intézmény |
|---|---|
| törvényhozó | **Országgyűlés** (199 képviselő, 4 évre választják) |
| végrehajtó | **Kormány** (élén a miniszterelnök, akit az Országgyűlés választ) |
| igazságszolgáltatás | **bíróságok** (Kúria a legfőbb bírói szerv) |
- **Köztársasági elnök**: az államfő; az Országgyűlés választja **5 évre**.
- **Alkotmánybíróság**: a jogszabályok alaptörvény-ellenességét vizsgálja.

## Választójog és alapvető jogok
- **Választójog**: nagykorú (18. életévét betöltött) magyar állampolgárokat illeti meg.
- **Alapvető jogok**: emberi méltóság, élethez való jog, véleményszabadság, egyenlő bánásmód, vallásszabadság, tulajdonhoz való jog stb.

:::tip Állampolgári tudatosság
Az állampolgár jogai mellett kötelezettségei is vannak (pl. közteherviselés: adófizetés). Tájékozódj több forrásból, és ellenőrizd a hírek hitelességét!
:::`,
  examples: [`**Feladat:** Melyik hatalmi ághoz tartozik a Kormány?

**Megoldás:** A végrehajtó hatalomhoz: a törvények végrehajtásáról és az ország irányításáról gondoskodik.`],
  mistakes: '- A köztársasági elnököt közvetlenül választottnak gondolják – az Országgyűlés választja.\n- A hatalmi ágakat összekeverik.',
  tip: 'Törvényt HOZ: Országgyűlés. VÉGREHAJT: Kormány. ÍTÉLKEZIK: bíróság.',
  exam: 'Rövid feladatok (pl. ábra az államszervezetről) formájában fordulhat elő.',
  flash: [['Alaptörvény hatálybalépése', '2012. január 1.'], ['Országgyűlés létszáma', '199 képviselő'], ['Köztársasági elnök megbízatása', '5 év, az Országgyűlés választja'], ['Választójog', '18 éves kortól']],
  q: [
    { id: 'tor-ap-01', st: 'hatalmi ágak', d: 1, type: 'match', q: 'Párosítsd a hatalmi ágakat az intézményekkel!', pairs: [['törvényhozó hatalom', 'Országgyűlés'], ['végrehajtó hatalom', 'Kormány'], ['igazságszolgáltatás', 'bíróságok']],
      h: ['Ki hozza a törvényeket?', 'Ki ítélkezik?'],
      steps: ['Törvényhozó – Országgyűlés.', 'Végrehajtó – Kormány.', 'Igazságszolgáltatás – bíróságok.'],
      exp: 'A hatalmi ágak megosztása megakadályozza a hatalom egy kézben való összpontosulását.', simple: 'Törvényt hoz – végrehajt – ítélkezik.', pts: 3 },
    { id: 'tor-ap-02', st: 'intézmények', d: 2, type: 'tf', q: 'Igaz vagy hamis? Magyarországon a köztársasági elnököt a választópolgárok közvetlenül választják.', a: 1,
      h: ['Ki választja a köztársasági elnököt?', 'Az Országgyűlés…'],
      steps: ['A köztársasági elnököt az Országgyűlés választja 5 évre.', 'Tehát az állítás hamis.'],
      exp: 'Az államfőt az Országgyűlés választja – közvetett választás.', simple: 'A képviselők szavaznak az elnökről, nem közvetlenül az emberek.',
      why: { 0: 'Közvetlenül a választópolgárok az országgyűlési képviselőket választják; az államfőt viszont az Országgyűlés választja.' }, pts: 2 },
  ],
});

// ============ ESSZÉK ============
const RUB_SHORT = [
  { c: 'Feladatmegértés', p: 2, d: 'A válasz a feladat kérdésére irányul. (A hivatalos értékelésben: ha ez 0 pont, az egész esszé 0 pont!)' },
  { c: 'Tájékozódás térben és időben', p: 2, d: 'Pontos időpontok, korszak és helyszín megjelölése.' },
  { c: 'Szaknyelv alkalmazása', p: 2, d: 'A témához tartozó szakkifejezések helyes használata (pl. népgyűlés, polgárjog).' },
  { c: 'Források használata', p: 4, d: 'A feladatban kapott források információinak felhasználása és értelmezése (nem csak kimásolása).' },
  { c: 'Események okainak és következményeinek feltárása', p: 4, d: 'Ok–okozati összefüggések, a jelenségek magyarázata.' },
  { c: 'Megszerkesztettség, nyelvhelyesség', p: 3, d: 'Logikus felépítés, összefüggő szöveg, helyesírás.' },
];
const RUB_LONG = [
  { c: 'Feladatmegértés', p: 2, d: 'A válasz a feladat kérdésére irányul. (A hivatalos értékelésben: ha ez 0 pont, az egész esszé 0 pont!)' },
  { c: 'Tájékozódás térben és időben', p: 4, d: 'Pontos időpontok, helyszínek; a térképi források helyes használata.' },
  { c: 'Szaknyelv alkalmazása', p: 4, d: 'A korszakhoz és témához illő szakkifejezések pontos használata.' },
  { c: 'Források használata', p: 8, d: 'Több forrás információinak értelmezése, összevetése, beépítése a gondolatmenetbe.' },
  { c: 'Események okainak és következményeinek feltárása', p: 10, d: 'Okok és következmények, a szereplők szándékainak és a folyamatoknak a bemutatása.' },
  { c: 'Megszerkesztettség, nyelvhelyesség', p: 5, d: 'Bevezetés, kifejtés, befejezés; összefüggő, igényes szöveg.' },
];
const ESSAY_TIPS = `### Hogyan írj történelmi esszét?
1. **Olvasd el a feladatot**: pontosan mit kérdez? (pl. „mutassa be a … működését”, „ismertesse a … okait és következményeit”).
2. **Elemezd a forrásokat**: minden forrásból írj ki 1–2 használható információt.
3. **Vázlat**: bevezetés (idő, hely, előzmény) – kifejtés (a kérdés szempontjai, források beépítése, ok–okozat) – befejezés (következmény, értékelés).
4. **Írás**: használj szakszavakat, évszámokat, helyneveket, és **hivatkozz a forrásokra** („az 1. forrás szerint…”).
5. **Ellenőrzés**: a terjedelmet, a helyesírást és azt, hogy minden kérdésre válaszoltál-e.

:::warn A pontozás
Az alkalmazás szempontsora a hivatalos értékelési szempontok **nevét** követi, de a szempontonkénti pontmegosztás **saját becslés**. A hivatalos javítási útmutatót az Oktatási Hivatal korábbi feladatsorainál találod.
:::`;

const essays = [
  { id: 'tor-es-1', type: 'essay', tid: 'okor', d: 2, src: 'own', pts: 17, title: 'Rövid esszé: az athéni demokrácia működése',
    q: `Mutassa be az athéni demokrácia működését a Kr. e. 5. században a források és ismeretei segítségével! Térjen ki a népgyűlés és más intézmények szerepére, valamint arra, kik vehettek részt a politikai életben!

:::info 1. forrás (saját összeállítású ábra leírása)
Népgyűlés (minden felnőtt, szabad, athéni polgárjogú férfi) → választja a sztratégoszokat (10 fő) · sorsolással: Ötszázak Tanácsa, esküdtbíróság · cserépszavazás: a zsarnokságra törekvők 10 évre száműzhetők.
:::
:::info 2. forrás (saját összefoglalás)
Periklész idején bevezették a napidíjat a tisztségviselők és az esküdtek számára, így a szegényebb polgárok is részt vehettek a közügyekben.
:::`,
    words: [100, 130], guide: ESSAY_TIPS, rubric: RUB_SHORT,
    model: `A Kr. e. 5. században Athénban – Kleiszthenész reformjaira (Kr. e. 508 körül) épülve – közvetlen demokrácia működött, amely Periklész idején virágzott. A legfőbb döntéshozó szerv a **népgyűlés** volt, amelyen minden felnőtt, szabad, athéni polgárjogú férfi részt vehetett (1. forrás); itt döntöttek a törvényekről, a háborúról és a békéről. A döntéseket a **sorsolással** választott Ötszázak Tanácsa készítette elő, az igazságszolgáltatást esküdtbíróság végezte. A hadvezéreket (sztratégoszokat) választották. A demokrácia védelmét a **cserépszavazás** szolgálta. Periklész a **napidíj** bevezetésével (2. forrás) a szegényebb polgárok részvételét is lehetővé tette. A nők, a rabszolgák és az idegenek azonban ki voltak zárva a politikai életből.`,
    modelNotes: ['Kb. 120 szó – megfelel a rövid esszé terjedelmének.', 'Idő (Kr. e. 5. sz., Kr. e. 508) és hely (Athén) pontosan szerepel.', 'Mindkét forrásra hivatkozik, és ki is egészíti őket saját tudással.', 'Szakszavak: népgyűlés, sztratégosz, cserépszavazás, polgárjog, napidíj.', 'A korlátok (kizártak köre) bemutatása az értékelést is mutatja.'] },
  { id: 'tor-es-2', type: 'essay', tid: 'forradalmak', d: 2, src: 'own', pts: 17, title: 'Rövid esszé: az Emberi és polgári jogok nyilatkozata (1789)',
    q: `Mutassa be a források és ismeretei segítségével, milyen elveket fogalmazott meg az Emberi és polgári jogok nyilatkozata (1789), és miért jelentett ez szakítást a rendi társadalommal!

:::info 1. forrás – részlet a nyilatkozat 1. cikkéből (saját fordítás)
„Az emberek szabadnak és jogokban egyenlőnek születnek és maradnak. A társadalmi megkülönböztetés csak a közhasznon alapulhat.”
:::
:::info 2. forrás – a 3. cikk tartalma (saját összefoglalás)
Minden szuverenitás (főhatalom) alapja a nemzet; egyetlen testület vagy személy sem gyakorolhat olyan hatalmat, amely nem kifejezetten tőle ered.
:::`,
    words: [100, 130], guide: ESSAY_TIPS, rubric: RUB_SHORT,
    model: `A francia forradalom kezdetén, **1789 augusztusában** a Nemzetgyűlés elfogadta az **Emberi és polgári jogok nyilatkozatát**, amely a felvilágosodás eszméit foglalta törvénybe. Az 1. cikk kimondta, hogy az emberek **szabadnak és jogokban egyenlőnek** születnek (1. forrás). Ez szakítás volt a **rendi társadalommal**, ahol a születés határozta meg a jogokat, és a nemesség és a papság kiváltságokat élvezett. A 3. cikk a **népfelség** elvét rögzítette: a hatalom forrása a nemzet (2. forrás), nem az uralkodó isteni joga – ez az **abszolutizmus** elutasítását jelentette. A nyilatkozat a **természetes jogok** (pl. szabadság, tulajdon) védelmét is célul tűzte ki, és a későbbi alkotmányok mintájává vált.`,
    modelNotes: ['A bevezetés elhelyezi a dokumentumot (idő, hely, szereplő).', 'Mindkét forrást értelmezi, nem csak idézi.', 'Ok–okozat: miért volt szakítás (rendi kiváltságok, abszolutizmus).', 'Szakszavak: rendi társadalom, népfelség, abszolutizmus, természetes jogok.'] },
  { id: 'tor-es-3', type: 'essay', tid: 'forradalom1848', d: 3, src: 'own', pts: 33, title: 'Hosszú esszé: az áprilisi törvények és a polgári átalakulás',
    q: `Mutassa be a források és ismeretei segítségével, hogyan valósultak meg a 12 pont követelései az 1848-as áprilisi törvényekben, és milyen változásokat hoztak ezek Magyarország társadalmában és államszervezetében!

:::info 1. forrás – részlet a 12 pontból (1848. március 15., közkincs)
„1. Kívánjuk a sajtó szabadságát, censura eltörlését. 2. Felelős ministeriumot Buda-Pesten. 3. Évenkénti országgyűlést Pesten. 4. Törvény előtti egyenlőséget polgári és vallási tekintetben. … 6. Közös teherviselés. 7. Úrbéri viszonyok megszüntetését. … 12. Unió Erdéllyel.”
:::
:::info 2. forrás – saját összefoglalás
Az áprilisi törvényeket V. Ferdinánd 1848. április 11-én szentesítette. A választójogot vagyoni vagy műveltségi feltételhez kötötték; a felszabadított jobbágyok földesurai állami kártalanítást kaptak.
:::`,
    words: [210, 260], guide: ESSAY_TIPS, rubric: RUB_LONG,
    model: `A reformkor évtizedes vitái után az **1848-as európai forradalmi hullám** teremtett lehetőséget a polgári átalakulásra. **1848. március 15-én** Pesten a márciusi ifjak kinyomtatták a **12 pontot**, amely a reformellenzék programját sűrítette követelésekbe (1. forrás). A Pozsonyban ülésező utolsó rendi országgyűlés ezek nagy részét törvénybe foglalta; az **áprilisi törvényeket V. Ferdinánd 1848. április 11-én szentesítette** (2. forrás).

Az **államszervezetben** alapvető változás történt: létrejött a **felelős magyar kormány** Batthyány Lajos vezetésével (a 2. pont), az országgyűlés **népképviseleti** alapon, évente Pesten ülésezett (3. pont). Kimondták a **sajtószabadságot** (1. pont) és az **unió Erdéllyel** (12. pont) megteremtését. Magyarország így **alkotmányos monarchiává** vált.

A **társadalomban** a legfontosabb változás a **jobbágyfelszabadítás** volt (7. pont): a jobbágyok saját földjük tulajdonosai lettek, a földesurak **állami kártalanítást** kaptak (2. forrás). Kimondták a **közteherviselést** (6. pont) és a **törvény előtti egyenlőséget** (4. pont), ezzel megszűntek a rendi kiváltságok.

A változásoknak voltak korlátai: a választójogot **vagyoni és műveltségi cenzushoz** kötötték (2. forrás), a zsellérek nem kaptak földet, a nemzetiségek igényeit pedig a törvények nem rendezték – ez a szabadságharc idején súlyos konfliktusokhoz vezetett. Az áprilisi törvények mégis a **polgári Magyarország jogi alapjait** teremtették meg.`,
    modelNotes: ['Kb. 250 szó – a hosszú esszé terjedelmének felső határa körül.', 'Bevezetés: előzmények (reformkor, európai forradalmak), pontos dátumok.', 'Szempontonkénti kifejtés: államszervezet, társadalom, korlátok.', 'Minden bekezdés hivatkozik a forrásokra (pontok számával).', 'Értékelő zárás: jelentőség és korlátok együtt.'] },
  { id: 'tor-es-4', type: 'essay', tid: 'harom-resz', d: 3, src: 'own', pts: 33, title: 'Hosszú esszé: az ország három részre szakadása',
    q: `Mutassa be a források és ismeretei segítségével, hogyan és miért szakadt három részre Magyarország a 16. század közepére! Térjen ki a három országrész eltérő helyzetére is!

:::info 1. forrás – vázlatos térkép (nem méretarányos)
@@map1541 {}
:::
:::info 2. forrás – saját összefoglalás
Mohács után két királyt választottak: Szapolyai Jánost és Habsburg Ferdinándot. Szapolyai halála (1540) után a szultán 1541-ben csellel elfoglalta Budát, és a keleti országrészt Szapolyai fiának, János Zsigmondnak a nevében, török fennhatóság alatt hagyta.
:::`,
    words: [210, 260], guide: ESSAY_TIPS, rubric: RUB_LONG,
    model: `A 16. század elején az **Oszmán Birodalom** I. Szulejmán vezetésével Közép-Európa felé terjeszkedett. **1526. augusztus 29-én** a **mohácsi csatában** a török legyőzte a magyar sereget, II. Lajos király meghalt. Ezután **kettős királyválasztás** történt: a nemesség egy része **Szapolyai Jánost**, más része **Habsburg Ferdinándot** választotta királlyá (2. forrás), és polgárháború kezdődött.

Szapolyai halála után (1540) a szultán **1541-ben csellel elfoglalta Budát** (2. forrás). Az ország **három részre szakadt** (1. forrás):
- a nyugati és északi területeken a **Habsburgok** uralta **Magyar Királyság** jött létre, amely a török elleni védekezés terhét viselte, és a **végvárrendszer** kiépítésével védte Bécset is;
- a középső és déli területek, Budával együtt, a **hódoltság** részei lettek, ahol a török közigazgatás adót szedett, és a lakosság sokszor kettős (török és magyar földesúri) adózás terhe alatt élt;
- a keleti részen kialakult az **Erdélyi Fejedelemség**, amely a szultán fennhatósága alatt, de belügyeiben önállóan működött, és fontos szerepet játszott a vallási türelem (1568, tordai határozat) terén.

A három részre szakadás oka tehát a **török katonai fölénye**, a **belső megosztottság** (kettős királyválasztás) és a **Habsburgok korlátozott ereje** volt. Következménye a **másfél évszázados** hódoltság, a népesség csökkenése és az ország fejlődésének megtörése lett – egészen Buda **1686**-os visszafoglalásáig.`,
    modelNotes: ['Előzmény → esemény → következmény szerkezet.', 'A térképet (1. forrás) a három rész leírására használja.', 'Pontos évszámok: 1526, 1540, 1541, 1568, 1686.', 'Az okokat külön összegzi – ez a legtöbb pontot érő szempont.'] },
];
T.find(t => t.id === 'okor').q.push(essays[0]);
T.find(t => t.id === 'forradalmak').q.push(essays[1]);
T.find(t => t.id === 'forradalom1848').q.push(essays[2]);
T.find(t => t.id === 'harom-resz').q.push(essays[3]);

// ============ IDŐVONAL ============
const events = [
  { era: 'Ókor', y: 'Kr. e. 508 körül', sort: -508, t: 'Kleiszthenész reformjai Athénban', short: 'az athéni demokrácia alapjai', what: 'Kleiszthenész átszervezte Athén politikai rendszerét: területi alapú phülék, Ötszázak Tanácsa, cserépszavazás.', where: 'Athén', who: 'Kleiszthenész', why: 'az arisztokrácia és a zsarnokok hatalmának korlátozása', after: 'a demokrácia kiteljesedése Periklész idején', tid: 'okor', imp: 'Az athéni demokrácia intézményei gyakori rövid esszé-témát adnak.' },
  { era: 'Ókor', y: 'Kr. e. 509', sort: -509, t: 'A római köztársaság létrejötte', short: 'a királyság helyett köztársaság', what: 'Rómában elűzték az utolsó királyt, és köztársaság jött létre: két konzul, szenátus, népgyűlések.', where: 'Róma', why: 'a királyi önkény elleni fellépés', after: 'Róma terjeszkedése Itáliában, majd a Földközi-tenger térségében', tid: 'okor' },
  { era: 'Ókor', y: 'Kr. e. 27', sort: -27, t: 'Augustus principatusa', short: 'a római császárság kezdete', what: 'Octavianus megkapta az Augustus nevet; a köztársasági formák mögött egyszemélyi uralmat épített ki.', where: 'Róma', who: 'Augustus', why: 'a köztársaság válsága, polgárháborúk', after: 'a „római béke” (pax Romana) időszaka', tid: 'okor' },
  { era: 'Ókor', y: 'Kr. u. 313', sort: 313, t: 'A milánói ediktum', short: 'vallásszabadság a keresztényeknek', what: 'Constantinus és Licinius biztosította a szabad vallásgyakorlást.', where: 'Milánó', who: 'Constantinus', why: 'a kereszténység terjedése, a birodalom egységének igénye', after: 'a kereszténység államvallássá válik a 4. század végére', tid: 'okor' },
  { era: 'Ókor', y: 'Kr. u. 476', sort: 476, t: 'A Nyugatrómai Birodalom bukása', short: 'az ókor vége', what: 'Odoaker germán vezér letette az utolsó nyugatrómai császárt.', where: 'Itália', why: 'belső válság, népvándorlás, germán törzsek nyomása', after: 'germán királyságok jönnek létre; kezdődik a középkor', tid: 'okor' },
  { era: 'Középkor', y: '622', sort: 622, t: 'A hidzsra', short: 'az iszlám időszámítás kezdete', what: 'Mohamed próféta Mekkából Medinába költözött.', where: 'Arab-félsziget', who: 'Mohamed', why: 'a mekkai előkelők ellenállása az új vallással szemben', after: 'az iszlám elterjedése, arab hódítások', tid: 'kozepkor' },
  { era: 'Középkor', y: '800', sort: 800, t: 'Nagy Károly császárrá koronázása', short: 'a nyugati császárság felújítása', what: 'III. Leó pápa Rómában császárrá koronázta Nagy Károly frank királyt.', where: 'Róma', who: 'Nagy Károly, III. Leó pápa', why: 'a Frank Birodalom kiterjedése, a pápaság szövetségének igénye', after: 'a nyugati keresztény birodalmi eszme, később a Német-római Birodalom', tid: 'kozepkor' },
  { era: 'Középkor', y: '1054', sort: 1054, t: 'Az egyházszakadás', short: 'nyugati és keleti egyház', what: 'A római és a konstantinápolyi egyház kölcsönösen kiközösítette egymást.', why: 'tanítási és hatalmi viták a pápa és a pátriárka között', after: 'római katolikus és ortodox egyház', tid: 'kozepkor' },
  { era: 'Középkori Magyarország', y: '895 körül', sort: 895, t: 'A honfoglalás', short: 'a magyarok a Kárpát-medencébe érkeznek', what: 'A magyar törzsek a Kárpát-medencébe költöztek.', where: 'Kárpát-medence', who: 'Árpád fejedelem', why: 'besenyő támadás, a terület kedvező adottságai', after: 'kalandozások, majd letelepedés és államalapítás', tid: 'arpad', imp: 'A magyar történelem kezdőpontja.' },
  { era: 'Középkori Magyarország', y: '955', sort: 955, t: 'Az augsburgi (Lech-mezei) csata', short: 'a nyugati kalandozások vége', what: 'I. Ottó német király legyőzte a kalandozó magyar sereget.', where: 'Augsburg mellett', why: 'a kalandozó hadjáratok', after: 'a nyugati kalandozások megszűnése, a letelepedés és a kereszténység felvétele felé fordulás', tid: 'arpad' },
  { era: 'Középkori Magyarország', y: '1000/1001', sort: 1000, t: 'I. István királlyá koronázása', short: 'a keresztény magyar királyság', what: 'Istvánt királlyá koronázták (a pápa áldásával).', who: 'I. (Szent) István', why: 'Géza fejedelem politikája, a kereszténység felvétele, Koppány legyőzése', after: 'vármegyék, egyházszervezet, törvények – a magyar állam megszilárdulása', tid: 'arpad', imp: 'Az államalapítás klasszikus hosszú esszé-téma.' },
  { era: 'Középkori Magyarország', y: '1222', sort: 1222, t: 'Az Aranybulla', short: 'a serviensek jogai', what: 'II. András kiváltságlevelet adott ki a serviensek jogairól.', who: 'II. András', why: 'a nagy birtokadományok miatt sérelmet szenvedett serviensek elégedetlensége', after: 'a köznemesség kialakulásának egyik alapja', tid: 'arpad' },
  { era: 'Középkori Magyarország', y: '1241–1242', sort: 1241, t: 'A tatárjárás', short: 'muhi csata, az ország pusztulása', what: 'A mongol sereg legyőzte IV. Béla hadát Muhinál, és feldúlta az országot.', where: 'Muhi', who: 'IV. Béla, Batu kán', why: 'a mongol birodalom nyugati terjeszkedése', after: 'IV. Béla újjáépítő politikája: kővárak, telepítések', tid: 'arpad' },
  { era: 'Középkori Magyarország', y: '1456', sort: 1456, t: 'A nándorfehérvári diadal', short: 'déli harangszó', what: 'Hunyadi János és Kapisztrán János visszaverte II. Mehmed ostromát.', where: 'Nándorfehérvár (Belgrád)', who: 'Hunyadi János', why: 'az oszmán terjeszkedés', after: 'évtizedekre megállt a török előrenyomulás', tid: 'kesokozep' },
  { era: 'Középkori Magyarország', y: '1458–1490', sort: 1458, t: 'Hunyadi Mátyás uralkodása', short: 'központosítás, reneszánsz', what: 'Mátyás erős központi hatalmat épített ki, zsoldos sereget tartott, reneszánsz udvart teremtett.', who: 'Hunyadi Mátyás', why: 'a bárói ligák elleni küzdelem, a török fenyegetés', after: 'halála után meggyengült a központi hatalom', tid: 'kesokozep' },
  { era: 'Kora újkor', y: '1492', sort: 1492, t: 'Kolumbusz eléri Amerikát', short: 'földrajzi felfedezések', what: 'Kolumbusz Kristóf a spanyol uralkodók megbízásából nyugat felé hajózva elérte Amerikát.', who: 'Kolumbusz Kristóf', why: 'új kereskedelmi útvonal keresése Indiába', after: 'gyarmatosítás, a világkereskedelem átalakulása', tid: 'koraujkor' },
  { era: 'Kora újkor', y: '1517', sort: 1517, t: 'Luther 95 tétele', short: 'a reformáció kezdete', what: 'Luther Márton közzétette a búcsúcédulák elleni téziseit.', where: 'Wittenberg', who: 'Luther Márton', why: 'az egyház világiasodása, a búcsúcédula-árusítás', after: 'protestáns egyházak, vallásháborúk, katolikus megújulás', tid: 'koraujkor' },
  { era: 'Kora újkori Magyarország', y: '1526', sort: 1526, t: 'A mohácsi csata', short: 'II. Lajos halála', what: 'I. Szulejmán serege legyőzte a magyar hadat; II. Lajos meghalt.', where: 'Mohács', why: 'az oszmán terjeszkedés, a magyar állam gyengesége', after: 'kettős királyválasztás, polgárháború', tid: 'harom-resz', imp: 'A középkori magyar állam összeomlásának kezdete.' },
  { era: 'Kora újkori Magyarország', y: '1541', sort: 1541, t: 'Buda eleste', short: 'három részre szakadás', what: 'A szultán csellel elfoglalta Budát.', where: 'Buda', why: 'Szapolyai János halála, a török terjeszkedés', after: 'Magyar Királyság, Hódoltság, Erdélyi Fejedelemség', tid: 'harom-resz' },
  { era: 'Kora újkori Magyarország', y: '1552', sort: 1552, t: 'Eger védelme', short: 'Dobó István', what: 'Eger védői visszaverték a török ostromot.', where: 'Eger', who: 'Dobó István', why: 'a török hódító hadjárat', after: 'a végvárrendszer jelképe lett', tid: 'harom-resz' },
  { era: 'Kora újkori Magyarország', y: '1686', sort: 1686, t: 'Buda visszafoglalása', short: 'a török kiűzésének kezdete', what: 'Egyesült keresztény seregek visszafoglalták Budát.', where: 'Buda', why: 'a török 1683-as bécsi kudarca, a Szent Liga', after: 'a hódoltság felszabadulása (karlócai béke, 1699)', tid: 'harom-resz' },
  { era: 'Kora újkori Magyarország', y: '1703–1711', sort: 1703, t: 'A Rákóczi-szabadságharc', short: 'szatmári béke, 1711', what: 'II. Rákóczi Ferenc vezetésével harc a Habsburg-abszolutizmus ellen.', who: 'II. Rákóczi Ferenc', why: 'a Habsburg-kormányzat sérelmei, súlyos terhek', after: 'szatmári béke: kompromisszum a rendekkel', tid: 'harom-resz' },
  { era: 'A modern világ születése', y: '1776', sort: 1776, t: 'Az amerikai Függetlenségi Nyilatkozat', short: 'az USA születése', what: 'A 13 angol gyarmat kinyilvánította függetlenségét.', where: 'Philadelphia', why: 'adóztatás képviselet nélkül, a felvilágosodás eszméi', after: 'függetlenségi háború, az USA alkotmánya (1787)', tid: 'forradalmak' },
  { era: 'A modern világ születése', y: '1789', sort: 1789, t: 'A francia forradalom kitörése', short: 'Bastille, emberi jogok', what: 'A Bastille ostroma; az Emberi és polgári jogok nyilatkozata.', where: 'Párizs', why: 'pénzügyi válság, rendi igazságtalanságok, felvilágosodás', after: 'a rendi társadalom felszámolása, köztársaság, Napóleon', tid: 'forradalmak', imp: 'A modern politikai eszmék kiindulópontja.' },
  { era: 'Magyarország a 19. században', y: '1830', sort: 1830, t: 'Széchenyi: Hitel', short: 'a reformkor programadó műve', what: 'Széchenyi István könyve a magyar gazdaság elmaradottságának okairól.', who: 'Széchenyi István', why: 'a rendi gazdaság válsága, hitelhiány', after: 'a reformmozgalom kibontakozása', tid: 'reformkor' },
  { era: 'Magyarország a 19. században', y: '1848. március 15.', sort: 1848.2, t: 'A pesti forradalom', short: '12 pont, Nemzeti dal', what: 'A márciusi ifjak cenzúra nélkül kinyomtatták a 12 pontot és a Nemzeti dalt.', where: 'Pest', who: 'Petőfi Sándor és a márciusi ifjak', why: 'az európai forradalmi hullám, a reformkor eredményei', after: 'az áprilisi törvények', tid: 'forradalom1848', imp: 'Nemzeti ünnepünk.' },
  { era: 'Magyarország a 19. században', y: '1848. április 11.', sort: 1848.3, t: 'Az áprilisi törvények', short: 'polgári átalakulás', what: 'V. Ferdinánd szentesítette a polgári átalakulás törvényeit.', why: 'a 12 pont, a forradalmi nyomás', after: 'felelős kormány, jobbágyfelszabadítás, közteherviselés', tid: 'forradalom1848' },
  { era: 'Magyarország a 19. században', y: '1849. október 6.', sort: 1849.8, t: 'Az aradi vértanúk kivégzése', short: 'megtorlás', what: 'Aradon kivégezték a honvédsereg 13 vezetőjét (12 tábornokot és egy ezredest); ugyanaznap Pesten Batthyány Lajos volt miniszterelnököt.', where: 'Arad, Pest', why: 'a szabadságharc leverése (Világos, augusztus 13.)', after: 'neoabszolutizmus', tid: 'forradalom1848', imp: 'Nemzeti gyásznap.' },
  { era: 'Magyarország a 19. században', y: '1867', sort: 1867, t: 'A kiegyezés', short: 'Osztrák–Magyar Monarchia', what: 'Megállapodás a Habsburg-uralkodó és a magyar politikai elit között.', who: 'Deák Ferenc, Ferenc József, Andrássy Gyula', why: 'a birodalom vereségei (1859, 1866), pénzügyi válság', after: 'dualizmus, gyors gazdasági fejlődés', tid: 'dualizmus', imp: 'Gyakori hosszú esszé-téma.' },
  { era: 'A világháborúk kora', y: '1914', sort: 1914, t: 'Az első világháború kitörése', short: 'szarajevói merénylet', what: 'A trónörökös meggyilkolása után a Monarchia hadat üzent Szerbiának; a szövetségi rendszerek miatt világháború lett belőle.', where: 'Szarajevó', why: 'nagyhatalmi ellentétek, fegyverkezés, nacionalizmus', after: 'négy évig tartó háború, birodalmak bukása', tid: 'vh1' },
  { era: 'A világháborúk kora', y: '1920', sort: 1920, t: 'A trianoni békeszerződés', short: 'az ország területének kb. kétharmada elveszett', what: 'A győztes hatalmak és Magyarország békeszerződése (június 4.).', where: 'Versailles, Nagy-Trianon palota', why: 'vereség a háborúban, a nemzetiségek elszakadása, a győztesek érdekei', after: 'revíziós politika a két világháború között', tid: 'vh1', imp: 'Nemzeti összetartozás napja: június 4.' },
  { era: 'A világháborúk kora', y: '1929', sort: 1929, t: 'A gazdasági világválság', short: 'New York-i tőzsdekrach', what: 'A tőzsde összeomlása után világméretű gazdasági válság.', why: 'túltermelés, spekuláció', after: 'tömeges munkanélküliség, a szélsőséges mozgalmak erősödése', tid: 'ket-vh-kozott' },
  { era: 'A világháborúk kora', y: '1939', sort: 1939, t: 'A második világháború kitörése', short: 'Lengyelország megtámadása', what: 'Németország megtámadta Lengyelországot (szeptember 1.).', why: 'a náci terjeszkedés, a békerendszer felbomlása', after: 'világháború 1945-ig', tid: 'vh2' },
  { era: 'A világháborúk kora', y: '1944', sort: 1944, t: 'Magyarország német megszállása', short: 'holokauszt, deportálások', what: 'A német hadsereg megszállta Magyarországot (március 19.); május–júliusban deportálták a vidéki zsidóságot.', why: 'Hitler meg akarta akadályozni Magyarország kiugrását', after: 'a magyarországi holokauszt, nyilas hatalomátvétel (október)', tid: 'vh2', imp: 'A holokauszt kiemelt érettségi téma.' },
  { era: '1945 után', y: '1949', sort: 1949, t: 'A NATO megalakulása', short: 'a nyugati tömb katonai szövetsége', what: 'Az USA és nyugat-európai szövetségesei létrehozták az Észak-atlanti Szerződés Szervezetét.', why: 'a szovjet terjeszkedéstől való félelem, hidegháború', after: 'a keleti tömb válasza: Varsói Szerződés (1955)', tid: 'hideghaboru' },
  { era: '1945 után', y: '1956', sort: 1956, t: 'Az 1956-os forradalom és szabadságharc', short: 'október 23. – november 4.', what: 'Népfelkelés a Rákosi-diktatúra és a szovjet uralom ellen; a szovjet hadsereg leverte.', where: 'Budapest és az egész ország', who: 'Nagy Imre, a pesti srácok', why: 'a diktatúra terrorja, a szovjet megszállás, a desztalinizáció', after: 'megtorlás, Kádár-korszak', tid: 'magy1945', imp: 'Nemzeti ünnepünk: október 23.' },
  { era: '1945 után', y: '1961', sort: 1961, t: 'A berlini fal felépítése', short: 'a megosztott Európa jelképe', what: 'Az NDK vezetése falat épített Kelet- és Nyugat-Berlin közé.', where: 'Berlin', why: 'a keletnémetek tömeges menekülése nyugatra', after: 'a fal 1989. november 9-ig állt', tid: 'hideghaboru' },
  { era: '1945 után', y: '1989', sort: 1989, t: 'A rendszerváltás Magyarországon', short: 'Nemzeti Kerekasztal, köztársaság', what: 'Tárgyalásos átmenet a pártállamból a többpárti demokráciába; október 23-án kikiáltották a Magyar Köztársaságot.', why: 'gazdasági válság, a szovjet befolyás gyengülése, ellenzéki mozgalmak', after: 'szabad választások (1990), piacgazdaság', tid: 'magy1945' },
  { era: '1945 után', y: '2004', sort: 2004, t: 'Magyarország csatlakozása az Európai Unióhoz', short: 'május 1.', what: 'Magyarország további kilenc országgal együtt az EU tagja lett.', why: 'a rendszerváltás utáni nyugati integráció', after: 'közös piac, uniós források, szabad mozgás', tid: 'hideghaboru' },
];

const oral = {
  short: 'Kötelező szóbeli, 50 pont. A felelet legfeljebb 15 perc, legalább 30 perc felkészülési idővel.',
  intro: `## Hogyan zajlik a történelem szóbeli?
Középszinten a szóbeli **kötelező**, 50 pontot ér. A vizsgázó egy tételt húz; a tételhez **forrásokat** (szöveg, kép, térkép, ábra) kap, amelyeket a feleletben fel kell használnia. Felkészülési idő legalább 30 perc, a felelet legfeljebb 15 perc.

:::tip Felépítés
1. Bevezetés: idő, hely, előzmények.
2. A tétel fő kérdései – a források beépítésével.
3. Okok és következmények.
4. Összegzés.
:::

:::warn Saját mintatételek
Az alábbi tételek saját készítésűek; az iskolád tételsora eltérhet. A pontozás szempontjai a hivatalos értékelés fő elemeit követik, a pontmegosztás saját becslés.
:::`,
  prepMin: 30, talkMin: 15, timeNote: 'Felkészülési idő legalább 30 perc, felelet legfeljebb 15 perc.',
  rubric: [
    { c: 'A feladat megértése, a tétel kifejtése', p: 15, d: 'A tétel kérdésére válaszol, a lényeges elemeket bemutatja.' },
    { c: 'Források használata', p: 10, d: 'A kapott forrásokat értelmezi és beépíti a feleletbe.' },
    { c: 'Tájékozódás térben és időben', p: 5, d: 'Pontos évszámok, helyszínek, térképhasználat.' },
    { c: 'Szaknyelv', p: 5, d: 'A korszakhoz illő szakkifejezések pontos használata.' },
    { c: 'Ok–okozati összefüggések', p: 10, d: 'Az események okainak és következményeinek feltárása.' },
    { c: 'Előadásmód, felépítés', p: 5, d: 'Logikus, összefüggő, önálló felelet.' },
  ],
  items: [
    { id: 'istvan', title: 'Szent István államszervező tevékenysége', kind: 'Saját mintatétel', task: 'Mutassa be I. (Szent) István államszervező tevékenységét!',
      outline: ['Előzmények: Géza fejedelem politikája, a kereszténység felvétele.', 'Koppány legyőzése (997), a koronázás (1000/1001).', 'Vármegyerendszer, ispánok; királyi birtokok.', 'Egyházszervezet: érsekségek, püspökségek; tized.', 'Törvények; Intelmek Imre herceghez.', 'Jelentőség: a keresztény magyar állam megszilárdulása.'],
      answer: `**Előzmények.** A honfoglalás (895 körül) és a kalandozások kudarca (955) után Géza fejedelem felismerte, hogy a magyarság fennmaradásához a keresztény Európához kell csatlakozni. Felvette a kereszténységet, és nyugati kapcsolatokat épített; fiát, Vajkot (Istvánt) megkeresztelték, és bajor hercegnőt, Gizellát vette feleségül.

**A hatalom megszerzése.** Géza halála (997) után a trónra a régi szokás (szeniorátus) szerint Koppány tartott igényt, de István – a nyugati típusú öröklés (primogenitúra) alapján – legyőzte őt. **1000/1001 fordulóján** királlyá koronázták, a pápa áldásával.

**Államszervezet.** István kiépítette a **vármegyerendszert**: a vármegyék élén a király által kinevezett **ispánok** álltak, akik adót szedtek, katonát állítottak és ítélkeztek. A királyi hatalom anyagi alapját a hatalmas **királyi birtokok** adták.

**Egyházszervezet.** Két **érsekséget** (Esztergom, Kalocsa) és több püspökséget alapított, elrendelte a templomépítést („minden tíz falu építsen egy templomot”) és a **tized** fizetését. A bencés rend kolostorai (pl. Pannonhalma) az oktatás és a kultúra központjai lettek.

**Törvények és Intelmek.** Törvényei a magántulajdont és a keresztény hitet védték. Fiának, Imre hercegnek írt *Intelmei* az uralkodói erényekről szólnak (pl. a vendégek befogadásának fontossága).

**Jelentőség.** István munkájával a magyarság keresztény, európai típusú királysággá vált, amely évszázadokon át fennmaradt.`,
      followups: ['Mi volt a különbség a szeniorátus és a primogenitúra között?', 'Miért volt fontos a vármegyerendszer?', 'Mit tudunk az Intelmekről?'] },
    { id: 'kiegyezes-oral', title: 'A kiegyezés', kind: 'Saját mintatétel', task: 'Mutassa be a kiegyezés előzményeit, tartalmát és következményeit!',
      outline: ['Előzmények: neoabszolutizmus, a birodalom vereségei (1859, 1866), pénzügyi válság.', 'Deák Ferenc húsvéti cikke (1865).', 'A kiegyezés tartalma: közös ügyek, önálló ügyek, kvóta, gazdasági kiegyezés.', 'Ferenc József koronázása (1867. június 8.), Andrássy-kormány.', 'Értékelés: előnyök és hátrányok; Kossuth bírálata.'],
      answer: `**Előzmények.** A szabadságharc leverése után a Habsburgok **neoabszolutista** rendszert vezettek be (Bach-korszak), a magyarság passzív ellenállással válaszolt. A birodalom **külpolitikai vereségei** (1859: Itália, **1866: Königgrätz**, porosz–osztrák háború) és súlyos **pénzügyi gondjai** miatt Ferenc József megegyezésre kényszerült.

**A tárgyalások.** **Deák Ferenc** 1865-ös **húsvéti cikke** jelezte a kiegyezési szándékot, a magyar alkotmányosság (az áprilisi törvények) alapján.

**Tartalom (1867).** Létrejött az **Osztrák–Magyar Monarchia**: két, belügyeiben önálló állam közös uralkodóval. **Közös ügyek:** a **külügy**, a **hadügy** és az ezek fedezésére szolgáló **pénzügy**. Az önálló ügyekben (belügy, igazságügy, oktatás) Magyarországnak saját **kormánya** (miniszterelnök: **Andrássy Gyula**) és **országgyűlése** volt. A közös költségek arányát (**kvóta**) és a **gazdasági kiegyezést** (vámunió, közös pénz) **10 évente** újratárgyalták. Ferenc Józsefet **1867. június 8-án** magyar királlyá koronázták.

**Következmények.** A kiegyezés **alkotmányosságot**, belső önállóságot és hosszú **békét** hozott, amely gyors **gazdasági fejlődést** tett lehetővé (vasút, ipar, Budapest). Hátránya, hogy a külügyekben és a hadügyben Magyarország nem volt önálló, és a **nemzetiségi kérdés** megoldatlan maradt. **Kossuth Lajos** emigrációból (Kasszandra-levél) bírálta, mert szerinte a Monarchia sorsához kötötte Magyarországot.`,
      followups: ['Mik voltak a közös ügyek?', 'Miért kényszerült Ferenc József a kiegyezésre?', 'Miért bírálta Kossuth a kiegyezést?'] },
    { id: '1956-oral', title: 'Az 1956-os forradalom és szabadságharc', kind: 'Saját mintatétel', task: 'Mutassa be az 1956-os forradalom okait, fő eseményeit és következményeit!',
      outline: ['Okok: a Rákosi-diktatúra terrorja, gazdasági nehézségek, szovjet megszállás; Sztálin halála, desztalinizáció.', 'Október 23.: tüntetés, Sztálin-szobor, Rádió.', 'Fegyveres harcok, Nagy Imre kormánya, tűzszünet (október 28.).', 'November 1.: kilépés a Varsói Szerződésből, semlegesség.', 'November 4.: szovjet támadás; megtorlás, emigráció.', 'Jelentőség.'],
      answer: `**Okok.** A Rákosi-diktatúra (1949–1956) **terrorja** (ÁVH, koncepciós perek), az **erőltetett iparosítás** és a **kollektivizálás** okozta nyomor, valamint a **szovjet megszállás** mély elégedetlenséget szült. Sztálin halála (1953) után Nagy Imre reformjai reményt keltettek, majd Hruscsov 1956-os beszéde (a személyi kultusz bírálata) és a lengyel események tovább erősítették a változás igényét.

**A forradalom kitörése.** **1956. október 23-án** egyetemisták tüntetése népfelkeléssé nőtt: ledöntötték a **Sztálin-szobrot**, a **Magyar Rádiónál** fegyveres harc tört ki. Másnap szovjet csapatok avatkoztak be, de a felkelők (pl. a pesti srácok) ellenálltak.

**A forradalom győzelme.** **Nagy Imre** miniszterelnök **október 28-án** tűzszünetet hirdetett, forradalomnak ismerte el a felkelést. Visszaállt a **többpártrendszer**, munkástanácsok alakultak. **November 1-jén** a kormány kinyilvánította a **Varsói Szerződésből** való kilépést és az ország **semlegességét**.

**Leverés és megtorlás.** **November 4-én** a szovjet hadsereg általános támadást indított; **Kádár János** kormánya a szovjetek támogatásával vette át a hatalmat. A megtorlás során több százan halálos ítéletet kaptak, Nagy Imrét **1958. június 16-án** kivégezték. Mintegy **200 ezer** ember hagyta el az országot.

**Jelentőség.** 1956 a szovjet rendszer elleni első nagy, nemzeti méretű felkelés volt, amely megmutatta a diktatúra törékenységét; emléke a rendszerváltás (1989) egyik alapja lett.`,
      followups: ['Miért volt jelentős november 1.?', 'Mi volt a nyugati hatalmak magatartása?', 'Hogyan emlékeztek 1956-ra 1989-ben?'] },
  ],
};

export default {
  id: 'tor', name: 'Történelem', short: 'Töri', icon: '🏛️',
  intro: OFFICIAL.tor + `

### Hogyan készülj?
1. **Korszakonként** haladj: lecke → segített gyakorlás → önálló gyakorlás.
2. Használd az **Idővonalat**: minden eseménynél nézd meg az okokat és a következményeket.
3. Gyakorold a **forráselemzést** és az **esszéírást** – a II. rész 50 pontot ér!
4. Vegyél elő egy **történelmi atlaszt**, és nézd meg a leckékhez tartozó térképeket – az érettségin is használhatod.`,
  topics: T,
  extras: { events },
  mock: {
    title: 'Történelem próbaérettségi (középszint)',
    summary: '180 perc · I. rész: rövid, forrásokra épülő feladatok (50 pont) · II. rész: egy rövid és egy hosszú esszé (50 pont)',
    intro: 'A próbaérettségi a hivatalos középszintű írásbeli felépítését követi. **A valódi vizsgán a két rész feladatait egyszerre kapod meg, és a 180 percet szabadon osztod be**; itt a gyakorlás kedvéért javasolt időkeret szerint bontjuk (80 + 100 perc). A II. részben egy rövid (egyetemes) és egy hosszú (magyar) esszét kell írnod. Készíts elő egy történelmi atlaszt!',
    oralNote: 'a kötelező szóbelit nem tartalmazza (azt a Szóbeli felkészülés menüben gyakorolhatod)',
    shortOption: true,
    parts: [
      { id: 'I', title: 'I. rész – rövid feladatok', minutes: 80, points: 50, note: 'Rövid, forrásokra és ismeretekre épülő feladatok.',
        items: [{ pool: { d: [1] }, n: 10, pts: 2 }, { pool: { d: [2, 3] }, n: 10, pts: 3 }] },
      { id: 'II', title: 'II. rész – esszék', minutes: 100, points: 50, note: 'Egy rövid (egyetemes, 17 pont) és egy hosszú (magyar, 33 pont) esszé.',
        choose: 'Mindkét csoportból **egy-egy** esszét jelölj be és írj meg: egy **rövidet** (egyetemes történelem) és egy **hosszút** (magyar történelem)! Írhatsz papíron is – ilyenkor a mezőbe írd: „papíron”.',
        items: [{ tasks: ['tor-es-1', 'tor-es-2'], n: 2, group: 'R', need: 1 }, { tasks: ['tor-es-3', 'tor-es-4'], n: 2, group: 'H', need: 1 }] },
    ],
  },
  oral,
};
