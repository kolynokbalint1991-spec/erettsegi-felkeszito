// DIGITÁLIS KULTÚRA – középszint. Saját készítésű tananyag, gyakorló- és gyakorlati feladatok.
// A gyakorlati feladatok forrásfájljai az assets/files mappában vannak (saját, kitalált adatok).
import { OFFICIAL } from './official.js';

// A sablonszövegekben a ¤ jel helyén kódjelölő backtick (`) áll – így nem kell mindenhol escape-elni.
const c = (s) => s.replace(/¤/g, '`');
const F = (name) => ({ name, url: `assets/files/${name}` });
const T = [];

// ================= ALAPOK =================
T.push({
  id: 'alap', title: 'Digitális alapismeretek: adat, fájl, kódolás', group: 'Alapok és elmélet', prio: 2, w: 1, est: 35, prereq: [],
  need: 'Bit és bájt, mértékegységek, számrendszerek (kettes), szöveg- és képkódolás, fájlformátumok, tömörítés.',
  sum: '- 1 bájt = 8 bit. 1 KiB = 1024 B (bináris előtag); 1 kB = 1000 B (SI-előtag).\n- Kettes számrendszer: 1011₂ = 8 + 2 + 1 = 11.\n- Kép mérete (tömörítetlen): szélesség × magasság × színmélység (bit) / 8 bájt.\n- Formátumok: szöveg (txt, docx, odt, pdf), táblázat (xlsx, ods, csv), kép (png, jpg, svg), program (py).',
  lesson: c(`## Bit és bájt
Az információ legkisebb egysége a **bit** (0 vagy 1). **1 bájt = 8 bit.**

| Előtag | SI (szabvány) | Bináris |
|---|---|---|
| kilo | 1 kB = 1000 B | 1 KiB = 1024 B |
| mega | 1 MB = 1000 kB | 1 MiB = 1024 KiB |
| giga | 1 GB = 1000 MB | 1 GiB = 1024 MiB |

:::info Melyiket használjuk?
A szabvány szerint a kB, MB a 1000-es, a KiB, MiB a 1024-es váltószámot jelenti. A hétköznapokban (és sok programban) a „KB, MB” jelölést 1024-es váltószámmal is használják – a feladatban mindig nézd meg, melyikre gondolnak!
:::

## Kettes számrendszer
A számítógép kettes (bináris) számrendszerben tárol. Helyiértékek jobbról balra: 1, 2, 4, 8, 16, 32, 64, 128.
- **1011₂** = 8 + 0 + 2 + 1 = **11**
- **13** = 8 + 4 + 1 → **1101₂**

## Szöveg és kép kódolása
- **Szöveg:** minden karakternek kódja van (ASCII, **Unicode / UTF-8**). Ha egy fájlban az ékezetes betűk „furcsák” (pl. Ã©), rossz kódolással nyitották meg – UTF-8-at válassz!
- **Kép:** a raszteres (bittérképes) kép képpontokból (pixelekből) áll. Egy képpont színe **RGB** összetevőkből: pl. (255, 0, 0) = piros, (255, 255, 255) = fehér. Webes jelölés: ¤#FF0000¤.
- **Tömörítetlen kép mérete:** szélesség × magasság × színmélység (bit) ÷ 8 = bájt.

## Fájlformátumok
| Típus | Formátumok |
|---|---|
| szöveg | ¤.txt¤ (formázás nélkül), ¤.docx¤, ¤.odt¤ (formázott), ¤.pdf¤ (nyomtatási kép) |
| táblázat | ¤.xlsx¤, ¤.ods¤, ¤.csv¤ (pontosvesszővel tagolt szöveg) |
| kép | ¤.png¤ (veszteségmentes), ¤.jpg¤ (veszteséges, fotókhoz), ¤.svg¤ (vektoros) |
| prezentáció | ¤.pptx¤, ¤.odp¤ |
| program | ¤.py¤ (Python), ¤.cs¤ (C#) |

**Tömörítés:** veszteségmentes (zip, png – az eredeti visszaállítható) és veszteséges (jpg, mp3 – kisebb fájl, de adatvesztéssel).`),
  examples: [`**Feladat:** Mekkora egy 800 × 600 képpontos, 24 bites színmélységű tömörítetlen kép?

**Megoldás:** 800 · 600 = 480 000 képpont; 24 bit = 3 bájt → 480 000 · 3 = **1 440 000 bájt** ≈ 1,44 MB (≈ 1,37 MiB).`],
  mistakes: '- Bit és bájt keverése (8-cal szorozni/osztani kell!).\n- A kettes számrendszerben a helyiértékeket balról kezdik.\n- A jpg-t „veszteségmentesnek” hiszik.',
  tip: 'Helyiértékek: 128 – 64 – 32 – 16 – 8 – 4 – 2 – 1.',
  exam: 'Középszinten a gyakorlati vizsgán a fájlformátumokat és a kódolást (pl. UTF-8-as szövegfájl megnyitása) használnod kell; a szóbelin elméleti kérdésként is előjöhet.',
  flash: [['1 bájt', '8 bit'], ['1 KiB', '1024 bájt'], ['1011₂', '11'], ['UTF-8', 'Unicode karakterkódolás – ékezetes betűkhöz ezt válaszd'], ['RGB (255, 255, 255)', 'fehér'], ['png vs jpg', 'veszteségmentes vs veszteséges tömörítés']],
  q: [
    { id: 'dig-alap-01', st: 'bit-bájt', d: 1, type: 'num', q: 'Hány bitből áll 5 bájt?', a: 40, tol: 0, unit: 'bit',
      h: ['1 bájt hány bit?', '5 · 8 = ?'],
      steps: ['1 bájt = 8 bit.', '5 bájt = 5 · 8 = **40 bit**.'],
      exp: 'Mivel 1 bájt 8 bit, 5 bájt 40 bit.', simple: 'Minden bájtban 8 bit van, öt bájtban ötször annyi.', pts: 2 },
    { id: 'dig-alap-02', st: 'kettes számrendszer', d: 1, type: 'num', q: 'Mennyi a **1011₂** kettes számrendszerbeli szám értéke tízes számrendszerben?', a: 11, tol: 0,
      h: ['Helyiértékek jobbról: 1, 2, 4, 8.', 'Add össze azokat a helyiértékeket, ahol 1-es áll!'],
      steps: ['1011: jobbról 1·1 + 1·2 + 0·4 + 1·8.', '1 + 2 + 0 + 8 = **11**.'],
      exp: 'A kettes számrendszerben a helyiértékek 2 hatványai: 8 + 0 + 2 + 1 = 11.', simple: 'Ahol 1-es van, azt a helyiértéket összeadod: 8 + 2 + 1 = 11.', pts: 2 },
    { id: 'dig-alap-03', st: 'kettes számrendszer', d: 2, type: 'text', q: 'Írd fel a **13**-at kettes számrendszerben! (csak a számjegyeket írd)', a: ['1101'],
      h: ['Melyik a legnagyobb 2-hatvány, ami ≤ 13? (8)', '13 = 8 + 4 + 1'],
      steps: ['13 = 8 + 4 + 1.', 'Helyiértékek: 8 → 1, 4 → 1, 2 → 0, 1 → 1.', 'Eredmény: **1101**.'],
      exp: 'A 13-at 2-hatványok összegére bontjuk: 8 + 4 + 1, így a kettes számrendszerbeli alak 1101.', simple: '8-as, 4-es, 1-es helyre 1-es kell, a 2-esre 0.', pts: 2 },
    { id: 'dig-alap-04', st: 'képméret', d: 2, type: 'num', q: 'Hány **bájt** egy 1920 × 1080 képpontos, 24 bites színmélységű **tömörítetlen** kép?', a: 6220800, tol: 0, unit: 'bájt',
      h: ['Képpontok száma: 1920 · 1080.', '24 bit = hány bájt? (24 : 8)'],
      steps: ['Képpontok: 1920 · 1080 = 2 073 600.', '24 bit = 3 bájt.', '2 073 600 · 3 = **6 220 800 bájt** (≈ 6,2 MB).'],
      exp: 'A tömörítetlen kép mérete: képpontok száma × képpontonkénti bájtok száma.', simple: 'Ennyi pötty × 3 bájt pöttyönként.', pts: 2 },
    { id: 'dig-alap-05', st: 'formátumok', d: 1, type: 'match', q: 'Párosítsd a fájlkiterjesztést a tartalommal!', pairs: [['.csv', 'pontosvesszővel tagolt táblázatos szöveg'], ['.svg', 'vektoros kép'], ['.jpg', 'veszteségesen tömörített kép (fotó)'], ['.py', 'Python program']],
      h: ['csv = comma-separated values', 'svg = scalable vector graphics'],
      steps: ['.csv – tagolt szöveg', '.svg – vektoros kép', '.jpg – fotó, veszteséges', '.py – Python'],
      exp: 'A kiterjesztés megmutatja, milyen típusú adat van a fájlban, és melyik program nyitja meg.', simple: 'csv = táblázat szövegként, svg = rajz, jpg = fotó, py = program.', pts: 2 },
  ],
});

T.push({
  id: 'biztonsag', title: 'Internet, információbiztonság, jogok', group: 'Alapok és elmélet', prio: 2, w: 1, est: 30, prereq: [],
  need: 'Biztonságos internethasználat, jelszavak, kétlépcsős azonosítás, adathalászat, személyes adatok védelme, szerzői jog és Creative Commons licencek, forráskritika.',
  sum: '- Erős jelszó: hosszú, egyedi (minden oldalon más), jelszókezelő; kétlépcsős azonosítás.\n- Adathalászat (phishing): megtévesztő e-mail/oldal, amely adataidat akarja megszerezni.\n- https: titkosított kapcsolat (de nem garantálja, hogy az oldal megbízható!).\n- Creative Commons: BY = nevezd meg a szerzőt, NC = nem kereskedelmi, ND = ne változtasd meg, SA = azonos licenccel oszd meg.',
  lesson: `## Biztonságos internethasználat
- **Jelszó:** legyen hosszú (pl. több szóból álló jelmondat), és **minden szolgáltatásnál más**. Használj jelszókezelőt!
- **Kétlépcsős azonosítás:** a jelszó mellé egy második lépés (pl. kód a telefonon) is kell.
- **Frissítések:** az operációs rendszer és a programok frissítései biztonsági hibákat javítanak.

## Adathalászat (phishing)
Megtévesztő üzenet, amely sürgetéssel vagy ijesztgetéssel próbálja megszerezni az adataidat („Azonnal erősítsd meg a bankkártyaadataidat!”).
:::warn Gyanús jelek
Ismeretlen feladó, furcsa e-mail-cím, helyesírási hibák, sürgetés, a link címe nem egyezik a valódi oldaléval, jelszót vagy kártyaadatot kérnek.
:::

## https és lakat ikon
A **https** azt jelenti, hogy a kapcsolat **titkosított** – de egy csaló oldalnak is lehet https-e! Mindig nézd meg a pontos webcímet is.

## Személyes adatok
Gondold át, mit osztasz meg nyilvánosan (lakcím, telefonszám, iskola, tartózkodási hely). Az EU-ban a **GDPR** szabályozza a személyes adatok kezelését.

## Szerzői jog és Creative Commons
Egy mű (kép, szöveg, zene) felhasználásához általában engedély kell. A **Creative Commons (CC)** licencek előre megadják, mit szabad:
| Jelölés | Jelentés |
|---|---|
| **BY** | a szerzőt meg kell nevezni |
| **NC** | csak nem kereskedelmi célra |
| **ND** | nem szabad megváltoztatni |
| **SA** | a módosított művet azonos licenccel kell megosztani |

## Forráskritika
Ki írta? Mikor? Milyen céllal? Más források is megerősítik? Különösen vigyázz a manipulált képekre és a mesterséges intelligenciával készült tartalmakra.`,
  examples: [`**Feladat:** Egy kép licence CC BY-NC. Felhasználhatod-e az iskolai prezentációdban?

**Megoldás:** Igen, ha **megnevezed a szerzőt** (BY), és nem kereskedelmi célra használod (NC) – az iskolai prezentáció ilyen.`],
  mistakes: '- A https-t a megbízhatóság garanciájának hiszik.\n- Ugyanazt a jelszót használják mindenhol.\n- Azt hiszik, ami az interneten van, azt szabadon fel lehet használni.',
  tip: 'BY = név, NC = nem pénzért, ND = ne módosítsd, SA = add tovább ugyanígy.',
  exam: 'A gyakorlati vizsgán is fontos: a felhasznált képek, források jogszerű használata; a szóbelin elméleti tétel lehet.',
  flash: [['adathalászat (phishing)', 'megtévesztő üzenet adatszerzés céljából'], ['kétlépcsős azonosítás', 'jelszó + második lépés (pl. kód a telefonon)'], ['https', 'titkosított kapcsolat – nem garancia a megbízhatóságra'], ['CC BY', 'a szerzőt meg kell nevezni'], ['CC NC', 'csak nem kereskedelmi célra']],
  q: [
    { id: 'dig-bizt-01', st: 'adathalászat', d: 1, type: 'mc', q: 'E-mailt kapsz: „Fiókodat 24 órán belül letiltjuk! Kattints ide, és add meg a jelszavadat!” Mi a helyes teendő?', opts: ['Nem kattintok, és a hivatalos oldalon/alkalmazásban ellenőrzöm a fiókomat.', 'Gyorsan megadom a jelszavam, hogy ne tiltsák le.', 'Továbbítom a barátaimnak, hogy ők is lépjenek be.', 'Válaszolok az e-mailre a jelszavammal.'], a: 0,
      h: ['Sürgetés + jelszókérés = gyanús jel.', 'Komoly szolgáltató e-mailben nem kéri a jelszavadat.'],
      steps: ['A sürgetés és a jelszókérés tipikus adathalász jel.', 'Ne kattints a linkre; ha kétséges, a hivatalos oldalon (begépelt címen) nézd meg a fiókodat.'],
      exp: 'Ez tipikus adathalász üzenet: sürget, és jelszót kér. Soha ne add meg a jelszavad ilyen linken keresztül.', simple: 'Ha sürgetnek és jelszót kérnek, az szinte biztosan csalás.',
      why: { 1: 'Ezzel a csalók megszerzik a fiókodat.', 2: 'Ezzel másokat is veszélybe sodorsz.', 3: 'Ugyanaz a hiba: kiadod a jelszavad.' }, pts: 2 },
    { id: 'dig-bizt-02', st: 'licenc', d: 2, type: 'mc', q: 'Mit jelent a **CC BY-ND** licenc?', opts: ['A szerzőt meg kell nevezni, és a művet nem szabad módosítani.', 'Csak nem kereskedelmi célra használható.', 'Szabadon módosítható, név nélkül is.', 'Semmilyen módon nem használható fel.'], a: 0,
      h: ['BY = ?', 'ND = No Derivatives'],
      steps: ['BY: a szerző megnevezése kötelező.', 'ND: nem készíthető belőle módosított mű.'],
      exp: 'A BY a szerző feltüntetését, az ND a módosítás tilalmát jelenti.', simple: 'Megnevezed, és változatlanul használod.',
      why: { 1: 'Ez az NC jelentése.', 2: 'Ellentmond a BY és az ND feltételnek.', 3: 'A CC licenc éppen engedélyt ad a felhasználásra.' }, pts: 2 },
    { id: 'dig-bizt-03', st: 'https', d: 1, type: 'tf', q: 'Igaz vagy hamis? Ha egy weboldal címe https-sel kezdődik, az oldal biztosan nem csaló.', a: 1,
      h: ['Mit garantál a https?', 'A titkosítás nem azonos a megbízhatósággal.'],
      steps: ['A https csak azt jelenti, hogy a kapcsolat titkosított.', 'Egy csaló oldal is kaphat tanúsítványt.', 'Az állítás tehát hamis.'],
      exp: 'A https a kapcsolat titkosítását jelzi, nem az oldal tisztességességét.', simple: 'A lakat azt jelenti, hogy senki nem hallgatja le a beszélgetést – de nem azt, hogy jó emberrel beszélsz.',
      why: { 0: 'Csaló oldalnak is lehet https-e.' }, pts: 2 },
  ],
});

// ================= SZÖVEGSZERKESZTÉS =================
const PR_SZOVEG = {
  id: 'dig-gy-szoveg', type: 'essay', practical: true, tid: 'szoveg', d: 2, src: 'own', pts: 25, title: 'Gyakorlati feladat: szórólap az olvasótáborról (szövegszerkesztés)',
  files: [F('olvasotabor-nyers.txt')],
  q: c(`Töltsd le az **olvasotabor-nyers.txt** fájlt (UTF-8 kódolású), és készíts belőle egyoldalas szórólapot szövegszerkesztővel! Mentsd **olvasotabor** néven a szövegszerkesztő saját formátumában (docx vagy odt).

1. Az oldal legyen A4-es, álló; minden margó 2 cm.
2. A szöveg betűtípusa egységesen Calibri (vagy Arial / Liberation Sans), 12 pontos; a bekezdések sorkizártak, előttük 0, utánuk 6 pontos térközzel. A dokumentumban ne legyenek üres bekezdések!
3. A cím („Nyári olvasótábor a Pöttyös Könyvtárban”) legyen 24 pontos, félkövér, középre igazított, rózsaszín (vagy tetszőleges, nem fekete) betűszínű.
4. Az alcímeket („A tábor programja”, „Mit hozz magaddal?”, „Jelentkezés”) **Címsor 2** stílussal formázd!
5. A napi programot (hétfőtől péntekig) alakítsd **kétoszlopos táblázattá** (nap – program) fejléccel; a táblázat legyen vízszintesen középen.
6. Az utolsó sort („Várunk szeretettel!”) igazítsd jobbra, és legyen dőlt.
7. A részvételi díjat és a jelentkezési határidőt emeld ki félkövérrel!
8. Az oldal élőlábába kerüljön középre: „Pöttyös Könyvtár – nyári programok”.
9. Szúrj be egy könyvvel kapcsolatos (saját vagy szabadon felhasználható) képet a programtáblázat mellé, körbefuttatással; szélessége 4–5 cm legyen, arányosan méretezve.`),
  rubric: [
    { c: 'Oldalbeállítás', p: 2, d: 'A4, álló, minden margó 2 cm.' },
    { c: 'Alapformázás', p: 3, d: 'Egységes betűtípus 12 pt; sorkizárt bekezdések; térköz előtte 0, utána 6 pt; nincs üres bekezdés.' },
    { c: 'Cím', p: 3, d: '24 pt, félkövér, középre zárt, színes.' },
    { c: 'Alcímek stílussal', p: 3, d: 'Mindhárom alcím Címsor 2 stílusú (nem kézi formázás!).' },
    { c: 'Programtáblázat', p: 5, d: '5 sor + fejléc, 2 oszlop, a nap és a program külön cellában; táblázat középen.' },
    { c: 'Záró sor', p: 1, d: 'Jobbra zárt, dőlt.' },
    { c: 'Kiemelések', p: 2, d: 'A díj (18 000 Ft) és a határidő (június 15.) félkövér.' },
    { c: 'Élőláb', p: 2, d: 'A megadott szöveg középen, az élőlábban (nem a törzsszövegben!).' },
    { c: 'Kép', p: 3, d: 'Beszúrva, arányosan 4–5 cm széles, körbefuttatással, a táblázat mellett.' },
    { c: 'Mentés', p: 1, d: 'olvasotabor.docx vagy .odt néven.' },
  ],
  model: c(`### Megoldás lépésről lépésre (Word / LibreOffice Writer)
1. **Megnyitás:** Fájl → Megnyitás → a .txt fájl; ha kérdezi, **UTF-8** kódolást válassz (ékezetek!). Utána **Mentés másként** → docx/odt.
2. **Oldalbeállítás:** Word: Elrendezés → Margók → Egyéni margók (2 cm mindenhol), Tájolás: álló, Méret: A4. Writer: Formátum → Oldalstílus → Oldal fül.
3. **Alapformázás:** Ctrl+A → betűtípus, 12 pt; Bekezdés ablak: Igazítás: sorkizárt, Térköz előtte 0, utána 6 pt. Az üres bekezdéseket töröld (a ¶ gombbal jelenítsd meg a rejtett jeleket!).
4. **Cím:** jelöld ki → 24 pt, félkövér (Ctrl+B), középre (Ctrl+E), betűszín.
5. **Alcímek:** kattints az alcímbe → Stílusok → **Címsor 2** (Writer: Címsor 2 / Heading 2).
6. **Táblázat:** jelöld ki a 5 programsort → Beszúrás → Táblázat → **Szöveg átalakítása táblázattá**, elválasztó: a „:” jel (vagy előtte cseréld tabulátorra). Fejlécsort szúrj be („Nap”, „Program”). Táblázat tulajdonságai → Igazítás: középre.
7. **Záró sor:** jobbra zárás (Ctrl+R), dőlt (Ctrl+I).
8. **Kiemelés:** a „18 000 Ft” és „június 15-ig” szövegrészek félkövérre.
9. **Élőláb:** Beszúrás → Élőláb (Writer: Beszúrás → Élőfej és élőláb → Élőláb) → írd be a szöveget, középre zárva.
10. **Kép:** Beszúrás → Kép → méret: **arányok zárolása** bekapcsolva, szélesség 4,5 cm → Szövegkörbefuttatás: négyzetes/szoros.

:::tip Nem törhető szóköz
A „18 000 Ft”-ban a szám és a mértékegység közé **nem törhető szóközt** érdemes tenni (Word: Ctrl+Shift+Szóköz), hogy ne kerüljenek külön sorba.
:::`),
  modelNotes: '- A **stílusok** használata gyakori pontozási szempont: a kézzel félkövérre állított alcím nem azonos a Címsor 2 stílussal!\n- A javítási útmutatók jellemzően pontosan megadott értékeket ellenőriznek (pt, cm) – mérd le őket a programban.',
};

T.push({
  id: 'szoveg', title: 'Szövegszerkesztés', group: 'Szövegszerkesztés', prio: 1, w: 3, est: 60, prereq: ['alap'],
  need: 'Karakter- és bekezdésformázás, stílusok, oldalbeállítás, táblázat, kép, élőfej/élőláb, felsorolás, tabulátor, speciális karakterek.',
  sum: '- Bekezdésformázás: igazítás, behúzás, térköz (előtte/utána), sorköz – **nem üres sorokkal** szabályozzuk a távolságot!\n- **Stílusok** (Címsor 1, 2…): egységes formázás, tartalomjegyzék alapja.\n- Oldaltörés: Ctrl+Enter. Nem törhető szóköz: Ctrl+Shift+Szóköz.\n- Kép: arányos méretezés, körbefuttatás.',
  lesson: `## A szövegszerkesztés alapelvei
:::tip Az aranyszabály
A formázást **soha ne szóközökkel és üres sorokkal** oldd meg! Térközre a bekezdés térköze, igazításra az igazítás vagy a tabulátor, új oldalra az oldaltörés való.
:::

## Karakterformázás
Betűtípus, betűméret (pt), félkövér (Ctrl+B), dőlt (Ctrl+I), aláhúzott (Ctrl+U), betűszín, kiskapitális, felső/alsó index (m², H₂O).

## Bekezdésformázás
| Beállítás | Mire jó? |
|---|---|
| igazítás | balra, középre (Ctrl+E), jobbra (Ctrl+R), sorkizárt (Ctrl+J) |
| behúzás | bal, jobb, első sor (pl. 1 cm-es első sori behúzás) |
| térköz | előtte / utána (pt) – a bekezdések közötti távolság |
| sorköz | egyszeres, 1,5-es, dupla |
| szegély, mintázat | keret, háttérszín a bekezdés körül |

## Stílusok
A **stílus** elnevezett formázáscsomag (pl. Címsor 1, Címsor 2, Normál). Előnyei: egységes kinézet, egy helyen módosítható, és ebből készül automatikusan a **tartalomjegyzék**.

## Oldalbeállítás és szakaszok
Papírméret (A4), tájolás (álló/fekvő), margók, élőfej és élőláb, **oldalszám** (Beszúrás → Oldalszám), hasábok, oldaltörés (Ctrl+Enter).

## Felsorolás, számozás, tabulátor
- Felsorolás és számozás: a Kezdőlap / Formátum menüben.
- **Tabulátor:** oszlopszerű igazítás egy soron belül (bal, középre, jobb, decimális tabulátor; kitöltő karakter, pl. pontozott vonal).

## Táblázat és kép
- Táblázat beszúrása vagy **szöveg átalakítása táblázattá** (elválasztó: tabulátor, pontosvessző stb.).
- Kép: **arányos méretezés** (arányok zárolása), **szövegkörbefuttatás** (négyzetes, szoros, szöveg mögött stb.).

## Hasznos billentyűk
| Művelet | Billentyű |
|---|---|
| oldaltörés | Ctrl+Enter |
| nem törhető szóköz | Ctrl+Shift+Szóköz (Word, Writer) |
| sortörés bekezdésen belül | Shift+Enter |
| rejtett jelek mutatása | Ctrl+Shift+8 (Word) / Ctrl+F10 (Writer) |

Próbáld ki a lenti **gyakorlati feladatot** a letölthető forrásfájllal!`,
  examples: [`**Feladat:** Hogyan érd el, hogy minden bekezdés után 6 pt távolság legyen?

**Megoldás:** Jelöld ki a szöveget → Bekezdés ablak → Térköz **utána: 6 pt**. (Nem üres sorokkal!)`],
  mistakes: '- Üres sorokkal és szóközökkel „formáznak”.\n- Az alcímeket kézzel formázzák stílus helyett.\n- A képet nem arányosan méretezik (eltorzul).',
  tip: 'Kapcsold be a rejtett jeleket (¶) – így látod, hol van felesleges szóköz vagy üres bekezdés.',
  exam: 'A szövegszerkesztési feladat kb. 25 pontot ér: egy nyers szövegből kell a minta szerinti dokumentumot elkészíteni.',
  flash: [['Ctrl+Enter', 'oldaltörés'], ['Ctrl+Shift+Szóköz', 'nem törhető szóköz'], ['Shift+Enter', 'sortörés bekezdésen belül'], ['stílus', 'elnevezett formázáscsomag (pl. Címsor 1)'], ['térköz', 'a bekezdések előtti/utáni távolság (pt)']],
  q: [
    { id: 'dig-szov-01', st: 'térköz', d: 1, type: 'mc', q: 'Hogyan helyes a bekezdések közötti távolságot beállítani?', opts: ['A bekezdés „térköz előtte/utána” beállításával.', 'Minden bekezdés után üres sor beírásával.', 'Sok szóköz beírásával.', 'A betűméret növelésével.'], a: 0,
      h: ['Gondolj az aranyszabályra!', 'Bekezdésformázás…'],
      steps: ['A távolság a bekezdés tulajdonsága → Bekezdés ablak → Térköz.'],
      exp: 'A bekezdések közötti távolságot a térköz (előtte/utána) adja meg; az üres sorokat a javítás hibának tekinti.', simple: 'Távolság = térköz beállítás, nem üres sor.',
      why: { 1: 'Az üres bekezdés hibás megoldás, és pontlevonást ér.', 2: 'Szóközzel nem lehet függőleges távolságot pontosan beállítani.', 3: 'A betűméret a szöveg nagyságát változtatja.' }, pts: 2 },
    { id: 'dig-szov-02', st: 'billentyűk', d: 1, type: 'match', q: 'Párosítsd a műveletet a billentyűkombinációval!', pairs: [['oldaltörés', 'Ctrl+Enter'], ['nem törhető szóköz', 'Ctrl+Shift+Szóköz'], ['sortörés bekezdésen belül', 'Shift+Enter'], ['középre igazítás', 'Ctrl+E']],
      h: ['Enter = új bekezdés; Ctrl+Enter = új oldal.', 'E mint „cEntre”.'],
      steps: ['oldaltörés – Ctrl+Enter', 'nem törhető szóköz – Ctrl+Shift+Szóköz', 'sortörés – Shift+Enter', 'középre – Ctrl+E'],
      exp: 'Ezek a leggyakoribb szövegszerkesztési billentyűparancsok.', simple: 'Enter-változatok: Ctrl = oldal, Shift = sor.', pts: 2 },
    { id: 'dig-szov-03', st: 'stílus', d: 2, type: 'mc', q: 'Miért érdemes a címeket stílussal (pl. Címsor 1) formázni kézi formázás helyett?', opts: ['Egységes lesz a formázás, egy helyen módosítható, és automatikus tartalomjegyzék készíthető belőle.', 'Mert csak így lehet félkövér a betű.', 'Mert a stílus kisebb fájlméretet eredményez.', 'Mert a stílus nélküli címeket a program nem menti el.'], a: 0,
      h: ['Mi történik, ha 20 címet kell átszínezni?', 'Mi alapján készül a tartalomjegyzék?'],
      steps: ['A stílus módosításával minden ilyen stílusú cím egyszerre változik.', 'A tartalomjegyzék a címsor-stílusok alapján épül fel.'],
      exp: 'A stílusok biztosítják az egységességet, a könnyű módosítást és a tartalomjegyzék automatikus elkészítését.', simple: 'Egyszer beállítod, mindenhol érvényes.',
      why: { 1: 'Kézzel is lehet félkövérre állítani.', 2: 'A fájlméret nem ezen múlik.', 3: 'A program mindent elment.' }, pts: 2 },
    { id: 'dig-szov-04', st: 'kép', d: 2, type: 'mc', q: 'Egy képet 4 cm szélesre kell állítanod úgy, hogy ne torzuljon. Mit kell figyelned?', opts: ['Az „arányok zárolása / méretarány megtartása” legyen bekapcsolva.', 'A magasságot is írd be 4 cm-re.', 'A képet a sarkánál húzd, bármilyen irányba.', 'Vágd le a kép széleit.'], a: 0,
      h: ['Ha csak a szélességet változtatod, mi lesz a magassággal?', 'Arány…'],
      steps: ['Arányzárolás mellett a magasság automatikusan arányosan változik.'],
      exp: 'Az arányok zárolásával a kép szélessége és magassága együtt, arányosan változik – nem torzul.', simple: 'Zárold az arányt, és csak a szélességet állítsd!',
      why: { 1: 'Ha a kép nem négyzet alakú, torzulna.', 2: 'Szabadon húzva könnyen torzul.', 3: 'A vágás tartalmat távolít el, nem méretez.' }, pts: 2 },
    PR_SZOVEG,
  ],
});

// ================= VIZUÁLIS ELEMEK =================
const PR_PREZ = {
  id: 'dig-gy-prez', type: 'essay', practical: true, tid: 'vizualis', d: 2, src: 'own', pts: 20, title: 'Gyakorlati feladat: prezentáció az olvasótáborról',
  files: [F('olvasotabor-nyers.txt')],
  q: c(`Készíts **3 diás** bemutatót az olvasótáborról az **olvasotabor-nyers.txt** fájl szövegének felhasználásával! Mentsd **tabor** néven (pptx vagy odp).

1. Minden dián egységes, világos háttérszín és ugyanaz a betűtípus legyen.
2. **1. dia (címdia):** cím: „Nyári olvasótábor”, alcím: „Pöttyös Könyvtár, július 6–10.”
3. **2. dia:** cím: „A tábor programja”; a napi programok **felsorolásként** (öt pont, nap + program).
4. **3. dia:** cím: „Jelentkezés”; a jelentkezési határidő, a díj és a létszám; jobb oldalon egy (saját vagy szabadon felhasználható) kép, arányosan méretezve.
5. A szövegek betűmérete legalább 24 pt legyen (a címeké nagyobb).
6. A diák között egységes, egyszerű áttűnés legyen; a 2. dia felsoroláspontjai egyenként jelenjenek meg.`),
  rubric: [
    { c: 'Diák száma, mentés', p: 2, d: '3 dia, tabor.pptx / .odp néven.' },
    { c: 'Egységes megjelenés', p: 3, d: 'Azonos háttér és betűtípus minden dián (diaminta / téma használatával a legegyszerűbb).' },
    { c: 'Címdia', p: 3, d: 'A megadott cím és alcím, címdia elrendezéssel.' },
    { c: 'Programdia', p: 4, d: 'Cím + 5 felsorolásponttal a napi program.' },
    { c: 'Jelentkezés dia', p: 4, d: 'Határidő, díj, létszám; kép jobb oldalon, arányosan.' },
    { c: 'Olvashatóság', p: 2, d: 'Szövegek ≥ 24 pt, a címek nagyobbak; jó kontraszt.' },
    { c: 'Animáció, áttűnés', p: 2, d: 'Egységes áttűnés; a 2. dia pontjai egyenként jelennek meg.' },
  ],
  model: c(`### Megoldás lépésről lépésre (PowerPoint / LibreOffice Impress)
1. Új bemutató → **Tervezés / Diaminta** (Impress: Nézet → Diaminta): háttérszín, betűtípus beállítása a mintán → így minden dián egységes lesz.
2. **1. dia:** „Címdia” elrendezés → cím és alcím beírása.
3. **2. dia:** Új dia → „Cím és tartalom” elrendezés → a 5 programpont felsorolásként (a txt-ből másold, a „:” után álló részt hagyd meg).
4. **3. dia:** „Két tartalom” (vagy „Cím és két tartalom”) elrendezés → bal oldalon a szöveg, jobb oldalon kép beszúrása; méretezéskor a **sarkánál** húzd vagy a Méret panelen zárold az arányokat.
5. Betűméret: jelöld ki a szövegdobozt → 24 pt vagy nagyobb.
6. **Áttűnések** lap → válassz egyet → „Alkalmaz mindenre”. **Animációk** → a 2. dia felsorolásán: Megjelenés, „Egyenként / bekezdésenként”.
7. Mentés: Fájl → Mentés másként → tabor.pptx / tabor.odp.`),
  modelNotes: '- A javítás gyakran ellenőrzi az **elrendezést** (címdia, cím és tartalom) – ne szövegdobozokkal rakd össze a diát!\n- Kevesebb animáció = profibb bemutató.',
};

T.push({
  id: 'vizualis', title: 'Vizuális elemek: prezentáció, kép, grafika', group: 'Vizuális elemek', prio: 1, w: 2, est: 50, prereq: ['alap'],
  need: 'Prezentáció készítése (diaminta, elrendezés, áttűnés, animáció), képek méretezése és formátumai, egyszerű ábrák, vektorgrafika alapjai.',
  sum: '- Prezentáció: diaminta az egységes megjelenéshez; elrendezések (címdia, cím és tartalom); kevés szöveg, nagy betű.\n- Kép: raszteres (pixeles, pl. jpg, png) vs vektoros (svg) – a vektoros kép torzítás nélkül nagyítható.\n- Méretezés: arányok zárolása; felbontás (képpont), fájlméret.',
  lesson: `## Prezentáció
| Fogalom | Jelentés |
|---|---|
| **diaminta / téma** | minden diára érvényes háttér, betűtípus, színek – így lesz egységes a bemutató |
| **elrendezés** | a dia szerkezete: címdia, cím és tartalom, két tartalom, csak cím, üres |
| **áttűnés** | a diák közötti váltás effektusa |
| **animáció** | egy dián belüli objektum megjelenése / mozgása |
| **jegyzetek** | az előadónak szóló szöveg (a közönség nem látja) |

:::tip Jó prezentáció
Kevés szöveg (kulcsszavak), nagy betű (≥ 24 pt), jó kontraszt, egységes stílus, mértékletes animáció.
:::

## Képek
- **Raszteres (bittérképes) kép:** képpontokból áll (jpg, png, gif). Nagyításkor „pixelesedik”.
- **Vektoros kép:** alakzatokból (vonal, kör, sokszög) áll, matematikai leírással (svg). **Torzítás nélkül nagyítható.**
- **Felbontás:** a kép képpontjainak száma (pl. 1920 × 1080).
- **Méretezés:** arányok zárolásával; **körülvágás:** a kép egy részének eltávolítása.

## Egyszerű ábrák, vektorgrafika
Alakzatok (téglalap, ellipszis, nyíl), kitöltés, körvonal, csoportosítás, igazítás, rétegek (előre/hátra hozás). Vektorgrafikus program: pl. Inkscape; egyszerű ábra bármelyik irodai programban is készülhet.

:::info Ellenőrizd a korábbi feladatsorokban!
A „vizuális elemek” feladat a korábbi vizsgákon többféle lehetett (pl. prezentáció, grafika, képszerkesztés). Nézd meg az Oktatási Hivatal korábbi digitális kultúra feladatsorait, hogy lásd a jellemző feladattípusokat!
:::`,
  examples: [`**Feladat:** Miért jobb egy logót svg-ben menteni, mint jpg-ben?

**Megoldás:** Az svg vektoros, ezért bármekkorára nagyítható minőségromlás nélkül, és egyszínű ábráknál kis fájlméretű; a jpg nagyításkor pixelesedik, és a veszteséges tömörítés miatt az éles széleken „zajos” lehet.`],
  mistakes: '- Minden dián más betűtípus és háttér.\n- Túl sok szöveg a diákon.\n- Torzított (nem arányosan méretezett) képek.',
  tip: 'Diaminta → elrendezés → tartalom → áttűnés. Ebben a sorrendben dolgozz!',
  exam: 'A vizuális elemek feladat kb. 20 pontot ér.',
  flash: [['diaminta', 'minden diára érvényes háttér és formázás'], ['elrendezés', 'a dia szerkezete (címdia, cím és tartalom…)'], ['vektoros kép', 'alakzatokból áll, torzítás nélkül nagyítható (svg)'], ['raszteres kép', 'képpontokból áll (jpg, png)'], ['áttűnés vs animáció', 'diák közötti váltás vs dián belüli mozgás']],
  q: [
    { id: 'dig-viz-01', st: 'diaminta', d: 1, type: 'mc', q: 'Hogyan érheted el a legegyszerűbben, hogy minden dián ugyanaz a háttér és betűtípus legyen?', opts: ['A diaminta (vagy téma) beállításával.', 'Minden diát egyenként formázok.', 'Az első diát 10-szer lemásolom.', 'Az áttűnések beállításával.'], a: 0,
      h: ['Van olyan „minta”, ami minden diára érvényes.', 'Nézet → …'],
      steps: ['A diaminta minden diára érvényes formázást tartalmaz.', 'Ott egyszer beállítod, és minden dián megjelenik.'],
      exp: 'A diaminta a bemutató összes diájára érvényes formázást tartalmazza.', simple: 'Egyszer állítod be a mintán, és mindenhol jó lesz.',
      why: { 1: 'Lassú, és könnyű hibázni.', 2: 'A tartalmat is másolná, és nem lesz rugalmas.', 3: 'Az áttűnés a diák közti váltás effektusa.' }, pts: 2 },
    { id: 'dig-viz-02', st: 'vektor-raszter', d: 1, type: 'mc', q: 'Melyik képformátum **vektoros**?', opts: ['svg', 'jpg', 'png', 'bmp'], a: 0,
      h: ['A vektoros kép alakzatokat ír le, nem képpontokat.', 'Scalable Vector Graphics…'],
      steps: ['Az svg (Scalable Vector Graphics) vektoros formátum; a többi raszteres.'],
      exp: 'Az svg alakzatokat ír le, ezért vektoros; a jpg, png, bmp képpontokat tárol.', simple: 'svg = vektor.',
      why: { 1: 'Raszteres, veszteséges.', 2: 'Raszteres, veszteségmentes.', 3: 'Raszteres, tömörítetlen.' }, pts: 2 },
    { id: 'dig-viz-03', st: 'animáció', d: 2, type: 'tf', q: 'Igaz vagy hamis? Az áttűnés egy dián belül egy szövegdoboz megjelenési effektusa.', a: 1,
      h: ['Mi a különbség az áttűnés és az animáció között?', 'Az áttűnés két dia között történik.'],
      steps: ['Az áttűnés a diák közötti váltás effektusa.', 'A dián belüli objektum mozgása az animáció.', 'Az állítás hamis.'],
      exp: 'A dián belüli objektum effektusa az animáció; az áttűnés a diák közötti váltás.', simple: 'Áttűnés = diák között; animáció = dián belül.',
      why: { 0: 'Ez az animáció definíciója lenne.' }, pts: 2 },
    PR_PREZ,
  ],
});

// ================= TÁBLÁZATKEZELÉS =================
const SUTI_CTX = c(`:::info Táblázat (a munkalap A1:D6 tartománya)
| | A | B | C | D |
|---|---|---|---|---|
| **1** | Termék | Eladott (db) | Egységár (Ft) | Bevétel (Ft) |
| **2** | pogácsa | 48 | 150 | |
| **3** | muffin | 30 | 300 | |
| **4** | kakaós csiga | 36 | 250 | |
| **5** | brownie | 25 | 350 | |
| **6** | limonádé | 60 | 200 | |
:::`);

const PR_TABLA = {
  id: 'dig-gy-tabla', type: 'essay', practical: true, tid: 'tablazat', d: 2, src: 'own', pts: 25, title: 'Gyakorlati feladat: iskolai süti-vásár (táblázatkezelés)',
  files: [F('suti-vasar.csv')],
  q: c(`Töltsd be a **suti-vasar.csv** fájlt (UTF-8, pontosvesszővel tagolt) táblázatkezelőbe úgy, hogy az A1 cellában legyen az „Osztály” fejléc! Mentsd **sutivasar** néven (xlsx vagy ods). Ahol lehet, **képletet / függvényt** használj!

1. Az E1 cellába írd: „Bevétel (Ft)”, és az E oszlopban számold ki minden sorra az eladott darabszám és az egységár szorzatát!
2. Az I2:I7 cellákba írd a lenti kérdések rövid megnevezését (pl. „Teljes bevétel”), a J2:J7 cellákba pedig a képleteket!
3. J2: a teljes bevétel.
4. J3: az egy sorra jutó átlagos bevétel, **egészre kerekítve** (KEREKÍTÉS).
5. J4: a legnagyobb bevétel.
6. Az F oszlopban (F1: „Értékelés”) jelenjen meg a „kiemelkedő” szó, ha a sor bevétele legalább 10 000 Ft, egyébként maradjon üresen a cella (HA)!
7. J5: hány sor kapta a „kiemelkedő” értékelést (DARABTELI)?
8. J6: összesen hány darab pogácsát adtak el (SZUMHA)?
9. J7: a 10.A osztály teljes bevétele (SZUMHA).
10. A G oszlopban (G1: „Arány”) számold ki, hogy az egyes sorok bevétele hány százaléka a teljes bevételnek – **abszolút hivatkozással**, hogy a képlet másolható legyen; százalék formátum, 1 tizedes.
11. A fejléc legyen félkövér, az összegek ezres tagolással jelenjenek meg; az oszlopok legyenek olyan szélesek, hogy minden adat látsszon.
12. Készíts oszlopdiagramot a soronkénti bevételekről (vagy egy osztályonkénti összesítésről) „Süti-vásár bevételei” címmel!`),
  rubric: [
    { c: 'Betöltés, mentés', p: 2, d: 'Az adatok az A1 cellától, helyes ékezetekkel; sutivasar.xlsx/.ods.' },
    { c: 'Bevétel (E oszlop)', p: 3, d: c('¤=C2*D2¤ (a darabszám a C, az egységár a D oszlopban), lemásolva E17-ig. Pl. E2 = 7 200.') },
    { c: 'Teljes bevétel (J2)', p: 2, d: c('¤=SZUM(E2:E17)¤ → **136 700** Ft.') },
    { c: 'Átlag kerekítve (J3)', p: 2, d: c('¤=KEREKÍTÉS(ÁTLAG(E2:E17);0)¤ → **8 544** (az átlag 8 543,75).') },
    { c: 'Legnagyobb bevétel (J4)', p: 2, d: c('¤=MAX(E2:E17)¤ → **15 200** (12.A, gofri).') },
    { c: 'Értékelés (HA)', p: 3, d: c('¤=HA(E2>=10000;"kiemelkedő";"")¤, lemásolva.') },
    { c: 'Kiemelkedők száma (J5)', p: 2, d: c('¤=DARABTELI(F2:F17;"kiemelkedő")¤ → **4**.') },
    { c: 'Pogácsa darabszáma (J6)', p: 2, d: c('¤=SZUMHA(B2:B17;"pogácsa";C2:C17)¤ → **140**.') },
    { c: '10.A bevétele (J7)', p: 2, d: c('¤=SZUMHA(A2:A17;"10.A";E2:E17)¤ → **20 750** Ft.') },
    { c: 'Arány abszolút hivatkozással', p: 2, d: c('¤=E2/$J$2¤, százalék formátum 1 tizedessel; G2 = **5,3%**.') },
    { c: 'Formázás, megnevezések', p: 1, d: 'Félkövér fejléc, ezres tagolás, olvasható oszlopszélesség; az I oszlopban a megnevezések.' },
    { c: 'Diagram', p: 2, d: 'Oszlopdiagram a kért adatokról, a megadott címmel.' },
  ],
  model: c(`### Megoldás lépésről lépésre (Excel / LibreOffice Calc, magyar függvénynevekkel)
1. **Betöltés:** Excel: Adatok → Szövegből/CSV-ből → Fájl eredete: **UTF-8**, Határoló: pontosvessző → Betöltés. Calc: Fájl → Megnyitás → Karakterkészlet: Unicode (UTF-8), Elválasztó: pontosvessző.
2. **E2:** ¤=C2*D2¤ → a cella jobb alsó sarkát (kitöltőjel) húzd le E17-ig.
3. **J2:** ¤=SZUM(E2:E17)¤ → 136 700
4. **J3:** ¤=KEREKÍTÉS(ÁTLAG(E2:E17);0)¤ → 8 544
5. **J4:** ¤=MAX(E2:E17)¤ → 15 200
6. **F2:** ¤=HA(E2>=10000;"kiemelkedő";"")¤ → másold le F17-ig.
7. **J5:** ¤=DARABTELI(F2:F17;"kiemelkedő")¤ → 4
8. **J6:** ¤=SZUMHA(B2:B17;"pogácsa";C2:C17)¤ → 140
9. **J7:** ¤=SZUMHA(A2:A17;"10.A";E2:E17)¤ → 20 750
10. **G2:** ¤=E2/$J$2¤ → Százalék formátum, 1 tizedes → másold le. (A ¤$¤ jel rögzíti a J2 cellát – F4 billentyűvel is beteheted.)
11. **Diagram:** jelöld ki az adatokat (pl. B1:B17 és E1:E17 – nem szomszédos tartományokat Ctrl-lal jelölhetsz ki –, vagy egy osztályonkénti összesítést) → Beszúrás → Oszlopdiagram → Diagramcím.

| Függvény (magyar) | Angol név | Mit csinál? |
|---|---|---|
| SZUM | SUM | összead |
| ÁTLAG | AVERAGE | átlagot számol |
| KEREKÍTÉS | ROUND | kerekít |
| HA | IF | feltételtől függő érték |
| DARABTELI | COUNTIF | feltételnek megfelelő cellák száma |
| SZUMHA | SUMIF | feltételnek megfelelő sorok összege |`),
  modelNotes: '- A javítás a **képletet** is nézi: beírt (kiszámolt) számért általában nem jár pont!\n- Az abszolút hivatkozás hiánya tipikus hiba: lemásolva a képlet elcsúszik.',
};

const TASK_TABLA = {
  id: 'dig-tabla-eredmenyek', type: 'task', tid: 'tablazat', d: 2, src: 'own',
  q: c(`Töltsd le a **[suti-vasar.csv](assets/files/suti-vasar.csv)** fájlt, nyisd meg táblázatkezelőben, és **függvényekkel** számold ki az alábbiakat! Az eredményeket írd be ide – a program ellenőrzi őket.

*(Oszlopok: A = Osztály, B = Termék, C = Eladott (db), D = Egységár (Ft). A bevétel = darabszám × egységár.)*`),
  exp: 'Ha valamelyik eredmény nem egyezik, nézd meg a képletedet: jó tartományra hivatkozik? Mindegyik sort tartalmazza (2–17. sor)?',
  parts: [
    { q: 'Mennyi a teljes bevétel (Ft)?', type: 'num', a: 136700, tol: 0, pts: 2, ans: '136 700 Ft', steps: [c('Segédoszlop: ¤=C2*D2¤ (E2), lemásolva.'), c('¤=SZUM(E2:E17)¤')] },
    { q: 'Mennyi az egy sorra jutó átlagos bevétel, egészre kerekítve?', type: 'num', a: 8544, tol: 0, pts: 2, ans: '8 544 Ft', steps: [c('¤=KEREKÍTÉS(ÁTLAG(E2:E17);0)¤ – az átlag 8 543,75.')] },
    { q: 'Hány sorban volt a bevétel legalább 10 000 Ft?', type: 'num', a: 4, tol: 0, pts: 2, ans: '4', steps: [c('¤=DARABTELI(E2:E17;">=10000")¤')] },
    { q: 'Összesen hány darab pogácsát adtak el?', type: 'num', a: 140, tol: 0, pts: 2, ans: '140 db', steps: [c('¤=SZUMHA(B2:B17;"pogácsa";C2:C17)¤')] },
    { q: 'Mennyi volt a 10.A osztály teljes bevétele (Ft)?', type: 'num', a: 20750, tol: 0, pts: 2, ans: '20 750 Ft', steps: [c('¤=SZUMHA(A2:A17;"10.A";E2:E17)¤')] },
    { q: 'Melyik termék hozta a legnagyobb bevételt egy sorban? (a termék neve)', type: 'text', a: ['gofri'], pts: 1, ans: 'gofri (12.A, 15 200 Ft)', steps: [c('¤=MAX(E2:E17)¤ → 15 200; a hozzá tartozó termék: gofri (pl. ¤=INDEX(B2:B17;HOL.VAN(MAX(E2:E17);E2:E17;0))¤).')] },
  ],
};

T.push({
  id: 'tablazat', title: 'Táblázatkezelés', group: 'Táblázatkezelés', prio: 1, w: 3, est: 70, prereq: ['alap'],
  need: 'Cellahivatkozások (relatív, abszolút, vegyes), képletek, alapfüggvények (SZUM, ÁTLAG, MIN, MAX, DARAB, KEREKÍTÉS), feltételes függvények (HA, DARABTELI, SZUMHA), formázás, diagram, rendezés, szűrés, CSV-betöltés.',
  sum: c('- Képlet: ¤=¤ jellel kezdődik. Relatív hivatkozás (¤A1¤) másoláskor változik, abszolút (¤$A$1¤) nem.\n- HA: ¤=HA(feltétel;igaz_érték;hamis_érték)¤.\n- DARABTELI: ¤=DARABTELI(tartomány;feltétel)¤ · SZUMHA: ¤=SZUMHA(tartomány;feltétel;összegtartomány)¤.\n- A magyar Excelben a függvény argumentumait pontosvessző választja el.'),
  lesson: c(`## Cellák és hivatkozások
Egy cellát oszlopbetű + sorszám azonosít (pl. ¤B3¤). A képlet mindig **=** jellel kezdődik.

| Hivatkozás | Példa | Másoláskor |
|---|---|---|
| relatív | ¤A1¤ | sor és oszlop is változik |
| abszolút | ¤$A$1¤ | nem változik |
| vegyes | ¤$A1¤ vagy ¤A$1¤ | csak a ¤$¤ nélküli rész változik |

:::tip F4 billentyű
A képletben a hivatkozáson állva az **F4** billentyű (Excel) váltogatja a ¤$¤ jeleket. (Calc: Shift+F4.)
:::

## Alapfüggvények
| Magyar | Angol | Példa |
|---|---|---|
| SZUM | SUM | ¤=SZUM(B2:B6)¤ |
| ÁTLAG | AVERAGE | ¤=ÁTLAG(B2:B6)¤ |
| MIN / MAX | MIN / MAX | ¤=MAX(C2:C6)¤ |
| DARAB | COUNT | számokat tartalmazó cellák száma |
| DARABTELI | COUNTIF | ¤=DARABTELI(D2:D6;">=9000")¤ |
| SZUMHA | SUMIF | ¤=SZUMHA(A2:A17;"pogácsa";C2:C17)¤ |
| HA | IF | ¤=HA(B2>40;"sok";"kevés")¤ |
| KEREKÍTÉS | ROUND | ¤=KEREKÍTÉS(B7;1)¤ |

:::info Pontosvessző vagy vessző?
A magyar nyelvű táblázatkezelőkben a függvény argumentumait **pontosvessző** választja el, a tizedesjel **vessző**. Angol nyelvű programban ez fordítva van (vessző, illetve tizedespont).
:::

## Formázás, diagram, rendezés, szűrés
- **Számformátum:** pénznem, ezres tagolás, százalék, tizedesjegyek száma.
- **Feltételes formázás:** a cella formája az értékétől függ (pl. piros, ha < 0).
- **Diagram:** jelöld ki az adatokat (a feliratokkal együtt) → Beszúrás → diagram; adj neki címet, tengelyfeliratot.
- **Rendezés, szűrés:** Adatok menü (a fejlécsor maradjon a helyén!).

## CSV-fájl betöltése
A .csv fájl egyszerű szöveg, a mezőket pontosvessző választja el. Betöltéskor figyelj a **karakterkódolásra (UTF-8)** és az **elválasztóra (pontosvessző)**.`),
  examples: [c(`**Feladat:** A D2 cellában ¤=B2*C2¤ áll. Mi lesz a D3 cellában, ha a képletet lemásolod?

**Megoldás:** ¤=B3*C3¤ – a relatív hivatkozások sorszáma eggyel nő.`)],
  mistakes: c('- Kiszámolt számot írnak be képlet helyett.\n- Hiányzik az abszolút hivatkozás (¤$¤), ezért a lemásolt képlet hibás.\n- A feltételt nem teszik idézőjelbe: ¤">=9000"¤.'),
  tip: 'Mindig az első cellában írd meg a képletet, ellenőrizd, és csak utána másold le!',
  exam: 'A táblázatkezelési feladat kb. 25 pontot ér – a vizsga egyik legtöbb pontot érő része.',
  flash: [[c('¤$A$1¤'), 'abszolút hivatkozás – másoláskor nem változik'], ['DARABTELI (COUNTIF)', 'feltételnek megfelelő cellák száma'], ['SZUMHA (SUMIF)', 'feltételnek megfelelő sorok összege'], ['HA (IF)', c('¤=HA(feltétel;igaz;hamis)¤')], ['KEREKÍTÉS (ROUND)', c('¤=KEREKÍTÉS(szám;tizedesjegyek)¤')], ['F4', 'a hivatkozás abszolúttá tétele (Excel)']],
  q: [
    { id: 'dig-tab-01', st: 'képlet', d: 1, type: 'num', ctx: SUTI_CTX, q: c('A D2 cellába a ¤=B2*C2¤ képletet írjuk. Mi lesz a cella értéke?'), a: 7200, tol: 0,
      h: ['B2 = 48, C2 = 150.', '48 · 150 = ?'],
      steps: ['B2 = 48, C2 = 150.', '48 · 150 = **7200**.'],
      exp: 'A képlet a B2 és a C2 cella értékét szorozza össze: 48 · 150 = 7200.', simple: '48 pogácsa, darabja 150 Ft → 7200 Ft.', pts: 2 },
    { id: 'dig-tab-02', st: 'SZUM', d: 2, type: 'num', ctx: SUTI_CTX, q: c('A D oszlopot kitöltjük a ¤=B2*C2¤ képlet lemásolásával. Mi lesz a ¤=SZUM(D2:D6)¤ eredménye?'), a: 45950, tol: 0,
      h: ['Számold ki minden sorra a bevételt!', '7200 + 9000 + 9000 + 8750 + 12000'],
      steps: ['D2 = 48·150 = 7200; D3 = 30·300 = 9000; D4 = 36·250 = 9000; D5 = 25·350 = 8750; D6 = 60·200 = 12000.', 'Összeg: **45 950**.'],
      exp: 'A SZUM a tartomány összes értékét összeadja: 45 950.', simple: 'Az öt bevétel összege 45 950 Ft.', pts: 2 },
    { id: 'dig-tab-03', st: 'DARABTELI', d: 2, type: 'num', ctx: SUTI_CTX, q: c('A D oszlop kitöltése után mi lesz a ¤=DARABTELI(D2:D6;">=9000")¤ eredménye?'), a: 3, tol: 0,
      h: ['Bevételek: 7200, 9000, 9000, 8750, 12000.', 'Hány érték legalább 9000?'],
      steps: ['≥ 9000: 9000, 9000, 12000 → **3** cella.', 'A 8750 és a 7200 kisebb.'],
      exp: 'A DARABTELI megszámolja, hány cella felel meg a feltételnek: 3.', simple: 'Hány bevétel legalább 9000? Három.', pts: 2 },
    { id: 'dig-tab-04', st: 'abszolút hivatkozás', d: 2, type: 'mc', q: c('Az E2 cellában a ¤=D2/$D$7¤ képlet áll. Mi lesz az E3 cellában, ha lemásolod?'), opts: [c('¤=D3/$D$7¤'), c('¤=D3/$D$8¤'), c('¤=D2/$D$7¤'), c('¤=E3/$D$7¤')], a: 0,
      h: ['A relatív rész változik, az abszolút (`$` jellel rögzített) nem.', 'Lefelé másolva a `D2`-ből `D3` lesz, de a `$D$7` marad.'],
      steps: [c('¤D2¤ relatív → egy sorral lejjebb ¤D3¤.'), c('¤$D$7¤ abszolút → változatlan.')],
      exp: c('Másoláskor a relatív hivatkozás (¤D2¤) elmozdul, az abszolút (¤$D$7¤) rögzített marad.'), simple: 'A dollárjeles cím „le van szögezve”.',
      why: { 1: 'Az abszolút hivatkozás nem változik.', 2: 'A relatív hivatkozás változik másoláskor.', 3: 'Az oszlop nem változik, ha lefelé másolunk.' }, pts: 2 },
    { id: 'dig-tab-05', st: 'HA', d: 1, type: 'mc', ctx: SUTI_CTX, q: c('Mi lesz a ¤=HA(B2>40;"sok";"kevés")¤ képlet eredménye?'), opts: ['sok', 'kevés', 'IGAZ', '48'], a: 0,
      h: ['B2 = 48.', '48 > 40 igaz?'],
      steps: ['B2 = 48, és 48 > 40 → a feltétel igaz.', 'Igaz esetén a második argumentum jelenik meg: **sok**.'],
      exp: 'A HA függvény igaz feltétel esetén a második, hamis esetén a harmadik argumentumot adja vissza.', simple: '48 több, mint 40 → „sok”.',
      why: { 1: 'Ez akkor lenne, ha a feltétel hamis.', 2: 'A HA a megadott szöveget adja vissza, nem a logikai értéket.', 3: 'Nem a cella értékét adja vissza.' }, pts: 2 },
    { id: 'dig-tab-06', st: 'ÁTLAG', d: 1, type: 'num', ctx: SUTI_CTX, q: c('Mi lesz az ¤=ÁTLAG(B2:B6)¤ eredménye? (tizedesvesszővel is beírhatod)'), a: 39.8, tol: 0.001,
      h: ['48 + 30 + 36 + 25 + 60 = ?', 'Oszd el 5-tel!'],
      steps: ['Összeg: 48 + 30 + 36 + 25 + 60 = 199.', '199 : 5 = **39,8**.'],
      exp: 'Az ÁTLAG a számok összegét elosztja a darabszámmal: 199 / 5 = 39,8.', simple: 'Átlagosan 39,8 darabot adtak el termékenként.', pts: 2 },
    PR_TABLA,
  ],
});

// ================= ADATBÁZIS-KEZELÉS =================
const DB_CTX = c(`:::info A „konyvek” tábla
| id | cim | szerzo | mufaj | kiadas_eve | oldalszam |
|---|---|---|---|---|---|
| 1 | A csillagász lánya | Szabó Réka | regény | 2015 | 312 |
| 2 | Kódolj velem! | Varga Bence | ismeretterjesztő | 2021 | 198 |
| 3 | Tavaszi szél | Kiss Lilla | verseskötet | 2018 | 96 |
| 4 | A titkos kert kulcsa | Szabó Réka | regény | 2019 | 280 |
| 5 | Bolygók és holdak | Tóth Ádám | ismeretterjesztő | 2016 | 240 |
| 6 | Éjféli vonat | Nagy Márton | krimi | 2020 | 350 |
| 7 | Az utolsó nyár | Kiss Lilla | regény | 2022 | 264 |
| 8 | A rejtélyes térkép | Nagy Márton | krimi | 2017 | 302 |
| 9 | Konyhai kémia | Tóth Ádám | ismeretterjesztő | 2023 | 176 |
| 10 | Hajnali csend | Kiss Lilla | verseskötet | 2014 | 88 |
:::`);

const PR_ADATB = {
  id: 'dig-gy-adatb', type: 'essay', practical: true, tid: 'adatbazis', d: 2, src: 'own', pts: 15, title: 'Gyakorlati feladat: iskolai könyvtár (adatbázis-kezelés)',
  files: [F('konyvek.csv'), F('kolcsonzesek.csv')],
  q: c(`Hozz létre egy **konyvtar** nevű adatbázist, és importáld bele a **konyvek.csv** és a **kolcsonzesek.csv** fájlt (UTF-8, pontosvesszővel tagolt, az első sor a mezőneveket tartalmazza) azonos nevű táblákba! Mindkét táblában az **id** legyen az elsődleges kulcs; a ¤kolcsonzesek.konyv_id¤ mező a ¤konyvek.id¤-re hivatkozik.

Készítsd el az alábbi lekérdezéseket (a zárójelben lévő néven mentsd őket)!
1. **(1regeny)** Hány regény van a könyvtárban?
2. **(2uj)** A 2018 után kiadott könyvek címe és kiadási éve, kiadási év szerint növekvő sorrendben.
3. **(3kiss)** Kiss Lilla könyveinek címe.
4. **(4atlag)** A könyvek átlagos oldalszáma.
5. **(5vissza)** Hány kölcsönzésnél nem hozták még vissza a könyvet (visszahozta = „nem”)?
6. **(6anna)** Anna által kikölcsönzött könyvek címe (a két tábla összekapcsolásával).
7. **(7mufaj)** Műfajonként a könyvek száma.`),
  rubric: [
    { c: 'Import, kulcsok', p: 2, d: 'Két tábla helyes mezőnevekkel és típusokkal (szám/szöveg), id elsődleges kulcs.' },
    { c: '1regeny', p: 1, d: c('¤SELECT COUNT(*) FROM konyvek WHERE mufaj = "regény";¤ → **3**') },
    { c: '2uj', p: 2, d: c('¤SELECT cim, kiadas_eve FROM konyvek WHERE kiadas_eve > 2018 ORDER BY kiadas_eve;¤ → 5 sor: A titkos kert kulcsa (2019), Éjféli vonat (2020), Kódolj velem! (2021), Az utolsó nyár (2022), Konyhai kémia (2023)') },
    { c: '3kiss', p: 2, d: c('¤SELECT cim FROM konyvek WHERE szerzo = "Kiss Lilla";¤ → Tavaszi szél, Az utolsó nyár, Hajnali csend') },
    { c: '4atlag', p: 2, d: c('¤SELECT AVG(oldalszam) FROM konyvek;¤ → **230,6**') },
    { c: '5vissza', p: 2, d: c('¤SELECT COUNT(*) FROM kolcsonzesek WHERE visszahozta = "nem";¤ → **6**') },
    { c: '6anna', p: 2, d: c('¤SELECT konyvek.cim FROM konyvek, kolcsonzesek WHERE konyvek.id = kolcsonzesek.konyv_id AND olvaso = "Anna";¤ → A csillagász lánya, A rejtélyes térkép, Az utolsó nyár') },
    { c: '7mufaj', p: 2, d: c('¤SELECT mufaj, COUNT(*) FROM konyvek GROUP BY mufaj;¤ → ismeretterjesztő 3, krimi 2, regény 3, verseskötet 2') },
  ],
  model: c(`### Megoldás lépésről lépésre
**Import (Access):** Külső adatok → Új adatforrás → Fájlból → Szövegfájl → Tagolt, Határoló: pontosvessző, **Az első sor mezőneveket tartalmaz**, Kódlap: Unicode (UTF-8) → Elsődleges kulcs: id.
**Import (LibreOffice Base):** nyisd meg a CSV-t Calcban (UTF-8, pontosvessző), jelöld ki az adatokat, és húzd/másold be a Base „Táblák” részébe → Tábla létrehozása, id elsődleges kulcs.

**Lekérdezések (SQL nézetben):**
¤¤¤sql
-- 1regeny
SELECT COUNT(*) FROM konyvek WHERE mufaj = "regény";
-- 2uj
SELECT cim, kiadas_eve FROM konyvek WHERE kiadas_eve > 2018 ORDER BY kiadas_eve;
-- 3kiss
SELECT cim FROM konyvek WHERE szerzo = "Kiss Lilla";
-- 4atlag
SELECT AVG(oldalszam) FROM konyvek;
-- 5vissza
SELECT COUNT(*) FROM kolcsonzesek WHERE visszahozta = "nem";
-- 6anna
SELECT konyvek.cim
FROM konyvek INNER JOIN kolcsonzesek ON konyvek.id = kolcsonzesek.konyv_id
WHERE kolcsonzesek.olvaso = "Anna";
-- 7mufaj
SELECT mufaj, COUNT(*) AS db FROM konyvek GROUP BY mufaj;
¤¤¤
:::info Idézőjelek
Az Access a szöveget idézőjelben (¤"regény"¤), a legtöbb más adatbázis-kezelő (pl. LibreOffice Base) aposztrófok között (¤'regény'¤) várja. A lekérdezést tervező nézetben is összeállíthatod.
:::`),
  modelNotes: '- A JOIN-os lekérdezésnél a kapcsolómezők egyezését (konyvek.id = kolcsonzesek.konyv_id) nem szabad kihagyni – különben minden könyv minden kölcsönzéssel párosul!',
};

const TASK_ADATB = {
  id: 'dig-adatb-eredmenyek', type: 'task', tid: 'adatbazis', d: 2, src: 'own',
  q: c(`Töltsd le a **[konyvek.csv](assets/files/konyvek.csv)** és a **[kolcsonzesek.csv](assets/files/kolcsonzesek.csv)** fájlt, importáld adatbázis-kezelőbe, és **lekérdezésekkel** válaszolj a kérdésekre! Az eredményeket a program ellenőrzi.`),
  exp: 'Ha egy eredmény nem egyezik, nézd meg a lekérdezés feltételét (pontos írásmód, ékezetek, > vagy >=).',
  parts: [
    { q: 'Hány regény van a könyvek között?', type: 'num', a: 3, tol: 0, pts: 2, ans: '3', steps: [c('¤SELECT COUNT(*) FROM konyvek WHERE mufaj = "regény";¤')] },
    { q: 'Hány könyvet adtak ki 2018 után (2018 nem számít)?', type: 'num', a: 5, tol: 0, pts: 2, ans: '5', steps: [c('¤SELECT COUNT(*) FROM konyvek WHERE kiadas_eve > 2018;¤')] },
    { q: 'Mennyi a könyvek átlagos oldalszáma?', type: 'num', a: 230.6, tol: 0.01, pts: 2, ans: '230,6', steps: [c('¤SELECT AVG(oldalszam) FROM konyvek;¤')] },
    { q: 'Hány kölcsönzésnél nem hozták még vissza a könyvet?', type: 'num', a: 6, tol: 0, pts: 2, ans: '6', steps: [c('¤SELECT COUNT(*) FROM kolcsonzesek WHERE visszahozta = "nem";¤')] },
    { q: 'Hány olyan könyv van, amelyet még senki nem kölcsönzött ki?', type: 'num', a: 2, tol: 0, pts: 2, ans: '2 (Tavaszi szél, Hajnali csend)', steps: [c('¤SELECT cim FROM konyvek WHERE id NOT IN (SELECT konyv_id FROM kolcsonzesek);¤'), 'Középszinten erre egyszerűbb módszer is jó: nézd meg, mely id-k nem szerepelnek a kölcsönzések konyv_id oszlopában (3 és 10).'] },
  ],
};

T.push({
  id: 'adatbazis', title: 'Adatbázis-kezelés', group: 'Adatbázis-kezelés', prio: 1, w: 2, est: 60, prereq: ['tablazat'],
  need: 'Tábla, rekord, mező, elsődleges és idegen kulcs, kapcsolat; adatok importálása; lekérdezések: szűrés (WHERE), rendezés (ORDER BY), összesítés (COUNT, SUM, AVG, MIN, MAX), csoportosítás (GROUP BY), két tábla összekapcsolása.',
  sum: c('- Tábla = rekordok (sorok) és mezők (oszlopok). Elsődleges kulcs: egyedi azonosító.\n- ¤SELECT mezők FROM tábla WHERE feltétel ORDER BY mező;¤\n- Összesítés: ¤COUNT(*)¤, ¤SUM()¤, ¤AVG()¤, ¤MIN()¤, ¤MAX()¤; csoportonként: ¤GROUP BY¤.\n- Két tábla: ¤INNER JOIN … ON¤ (vagy ¤WHERE tábla1.kulcs = tábla2.idegen_kulcs¤).'),
  lesson: c(`## Alapfogalmak
| Fogalom | Jelentés | Példa |
|---|---|---|
| **tábla** | egy egyedtípus adatai | konyvek |
| **rekord** | egy sor (egy egyed) | 1; A csillagász lánya; … |
| **mező** | egy oszlop (tulajdonság) | cim, szerzo |
| **elsődleges kulcs** | a rekordot egyértelműen azonosító mező | id |
| **idegen kulcs** | másik tábla kulcsára hivatkozó mező | kolcsonzesek.konyv_id |

## Lekérdezések (SQL)
¤¤¤sql
SELECT cim, kiadas_eve          -- mely mezők?
FROM konyvek                    -- melyik táblából?
WHERE kiadas_eve > 2018         -- milyen feltétellel?
ORDER BY kiadas_eve;            -- milyen sorrendben? (DESC = csökkenő)
¤¤¤

## Összesítés és csoportosítás
- ¤SELECT COUNT(*) FROM konyvek;¤ → rekordok száma
- ¤SELECT AVG(oldalszam) FROM konyvek;¤ → átlag
- ¤SELECT mufaj, COUNT(*) FROM konyvek GROUP BY mufaj;¤ → műfajonként

## Két tábla összekapcsolása
¤¤¤sql
SELECT konyvek.cim, kolcsonzesek.olvaso
FROM konyvek INNER JOIN kolcsonzesek ON konyvek.id = kolcsonzesek.konyv_id;
¤¤¤

:::info Tervező nézet
Az adatbázis-kezelő programokban (pl. Access, LibreOffice Base) a lekérdezést **tervező nézetben** is összeállíthatod: kiválasztod a táblákat és mezőket, beírod a feltételt. A háttérben ugyanilyen SQL utasítás készül. Ellenőrizd a korábbi feladatsorokban, hogyan kell a megoldást menteni!
:::`),
  examples: [c(`**Feladat:** Listázd ki a 250 oldalnál hosszabb könyvek címét, oldalszám szerint csökkenő sorrendben!

**Megoldás:** ¤SELECT cim FROM konyvek WHERE oldalszam > 250 ORDER BY oldalszam DESC;¤`)],
  mistakes: '- JOIN-nál elmarad a kapcsolómezők egyeztetése.\n- Szöveges feltételnél hiányzik az idézőjel.\n- GROUP BY nélkül próbálnak csoportonként számolni.',
  tip: 'Kérdezd meg: MIT (SELECT) – HONNAN (FROM) – MILYEN FELTÉTELLEL (WHERE) – MILYEN SORRENDBEN (ORDER BY)?',
  exam: 'Az adatbázis-kezelési feladat kb. 15 pontot ér: importálás és lekérdezések.',
  flash: [['elsődleges kulcs', 'a rekord egyedi azonosítója'], ['idegen kulcs', 'másik tábla kulcsára hivatkozó mező'], ['WHERE', 'szűrési feltétel'], ['ORDER BY … DESC', 'csökkenő rendezés'], ['GROUP BY', 'csoportosítás összesítéshez'], ['COUNT(*)', 'rekordok száma']],
  q: [
    { id: 'dig-db-01', st: 'fogalmak', d: 1, type: 'match', q: 'Párosítsd a fogalmakat!', pairs: [['rekord', 'a tábla egy sora'], ['mező', 'a tábla egy oszlopa'], ['elsődleges kulcs', 'a rekord egyedi azonosítója'], ['idegen kulcs', 'másik tábla kulcsára hivatkozik']],
      h: ['Rekord = sor, mező = oszlop.', 'A kulcsok kapcsolják össze a táblákat.'],
      steps: ['rekord – sor', 'mező – oszlop', 'elsődleges kulcs – egyedi azonosító', 'idegen kulcs – hivatkozás másik táblára'],
      exp: 'Az adatbázisok alapfogalmai – a vizsgán a feladatleírás ezeket a szavakat használja.', simple: 'Sor = rekord, oszlop = mező, kulcs = azonosító.', pts: 2 },
    { id: 'dig-db-02', st: 'COUNT', d: 1, type: 'num', ctx: DB_CTX, q: c('Mi a ¤SELECT COUNT(*) FROM konyvek WHERE mufaj = "regény";¤ lekérdezés eredménye?'), a: 3, tol: 0,
      h: ['Számold meg a „regény” műfajú sorokat!', 'id: 1, 4, 7'],
      steps: ['Regények: A csillagász lánya, A titkos kert kulcsa, Az utolsó nyár.', 'Darabszám: **3**.'],
      exp: 'A COUNT(*) megszámolja a feltételnek megfelelő rekordokat: 3 regény van.', simple: 'Három regény van.', pts: 2 },
    { id: 'dig-db-03', st: 'ORDER BY', d: 2, type: 'mc', ctx: DB_CTX, q: c('Melyik cím lesz az **első** sor a ¤SELECT cim FROM konyvek ORDER BY oldalszam DESC;¤ eredményében?'), opts: ['Éjféli vonat', 'Hajnali csend', 'A csillagász lánya', 'Kódolj velem!'], a: 0,
      h: ['DESC = csökkenő sorrend.', 'Melyik a leghosszabb könyv?'],
      steps: ['DESC → a legnagyobb oldalszám kerül előre.', 'Legnagyobb: 350 oldal → **Éjféli vonat**.'],
      exp: 'Csökkenő rendezésnél a legnagyobb érték áll elöl: az Éjféli vonat (350 oldal).', simple: 'A leghosszabb könyv lesz az első.',
      why: { 1: 'Ez a legrövidebb (88 oldal) – növekvő sorrendben lenne az első.', 2: '312 oldal, a második leghosszabb.', 3: '198 oldal.' }, pts: 2 },
    { id: 'dig-db-04', st: 'WHERE', d: 2, type: 'mc', q: 'Melyik lekérdezés listázza ki a 2020-ban vagy később kiadott könyvek címét?', opts: [c('¤SELECT cim FROM konyvek WHERE kiadas_eve >= 2020;¤'), c('¤SELECT cim FROM konyvek WHERE kiadas_eve > 2020;¤'), c('¤SELECT kiadas_eve FROM konyvek WHERE cim >= 2020;¤'), c('¤SELECT cim FROM konyvek ORDER BY 2020;¤')], a: 0,
      h: ['„2020-ban vagy később” → ≥', 'A címet kell kiírni, a feltétel a kiadási évre vonatkozik.'],
      steps: ['Mező: cim. Feltétel: kiadas_eve >= 2020.'],
      exp: 'A „vagy később” miatt a >= relációt kell használni; a megjelenítendő mező a cim.', simple: '2020 is benne van → >=.',
      why: { 1: 'A > kihagyja a 2020-as könyveket.', 2: 'Rossz mezőt jelenít meg, és a címre ad feltételt.', 3: 'Az ORDER BY rendez, nem szűr.' }, pts: 2 },
    { id: 'dig-db-05', st: 'GROUP BY', d: 2, type: 'mc', ctx: DB_CTX, q: c('A ¤SELECT mufaj, COUNT(*) FROM konyvek GROUP BY mufaj;¤ eredményében mennyi a „krimi” sorhoz tartozó szám?'), opts: ['2', '3', '1', '10'], a: 0,
      h: ['Csoportonként számol.', 'Hány krimi van?'],
      steps: ['Krimik: Éjféli vonat, A rejtélyes térkép → **2**.'],
      exp: 'A GROUP BY műfajonként csoportosít, a COUNT(*) csoportonként számol: 2 krimi van.', simple: 'Két krimi van.',
      why: { 1: 'Regényből és ismeretterjesztőből van 3.', 2: 'Kevés.', 3: 'Ez az összes könyv száma.' }, pts: 2 },
    PR_ADATB,
  ],
});

// ================= PROGRAMOZÁS =================
const PROG_SOL = c(`¤¤¤python
napok = []
with open('lepesek.txt', encoding='utf-8') as f:
    for sor in f:
        nap, lepes = sor.split()
        napok.append(int(lepes))

print('1. Napok száma:', len(napok))
osszes = sum(napok)
print('2. Összes lépés:', osszes)
print('3. Napi átlag:', round(osszes / len(napok)))

# maximumkiválasztás
maxi = 0
for i in range(1, len(napok)):
    if napok[i] > napok[maxi]:
        maxi = i
print('4. Legtöbb lépés:', napok[maxi], '- ezen a napon:', maxi + 1)

# megszámolás
db = 0
for lepes in napok:
    if lepes >= 10000:
        db += 1
print('5. Legalább 10000 lépéses napok száma:', db)

# keresés (lineáris keresés)
i = 0
while i < len(napok) and napok[i] < 12000:
    i += 1
if i < len(napok):
    print('6. Először ezen a napon volt legalább 12000 lépés:', i + 1)
else:
    print('6. Nem volt ilyen nap.')
¤¤¤
**Kimenet:**
¤¤¤
1. Napok száma: 14
2. Összes lépés: 131306
3. Napi átlag: 9379
4. Legtöbb lépés: 15230 - ezen a napon: 6
5. Legalább 10000 lépéses napok száma: 6
6. Először ezen a napon volt legalább 12000 lépés: 4
¤¤¤`);

const PR_PROG = {
  id: 'dig-gy-prog', type: 'essay', practical: true, tid: 'tetelek', d: 2, src: 'own', pts: 15, title: 'Gyakorlati feladat: lépésszámláló (programozás)',
  files: [F('lepesek.txt')],
  q: c(`A **lepesek.txt** fájl egy diák 14 napos lépésszámait tartalmazza. Minden sorban a nap sorszáma és az aznapi lépésszám áll, szóközzel elválasztva (pl. ¤1 8234¤). Írj programot (pl. Python nyelven) **lepesek** néven, amely:
1. beolvassa a fájl tartalmát, és tárolja az adatokat;
2. kiírja, hány napról van adat;
3. kiírja az összes lépésszámot;
4. kiírja a napi átlagos lépésszámot egészre kerekítve;
5. kiírja a legtöbb lépést és azt, hogy hányadik napon volt;
6. megszámolja, hány napon volt legalább 10 000 lépés;
7. megkeresi, hányadik napon volt először legalább 12 000 lépés (ha nem volt ilyen, ezt írja ki).

A kiírások előtt jelenjen meg a feladat sorszáma (pl. „3. Napi átlag: …”)!`),
  rubric: [
    { c: 'Beolvasás és tárolás', p: 3, d: 'A fájl megnyitása, soronkénti feldolgozás, számmá alakítás, tárolás listában.' },
    { c: 'Napok száma', p: 1, d: '**14**' },
    { c: 'Összes lépés', p: 2, d: '**131 306** (összegzés)' },
    { c: 'Átlag', p: 2, d: '**9379** (131 306 / 14 = 9379)' },
    { c: 'Maximum és napja', p: 3, d: '**15 230**, a **6.** napon (maximumkiválasztás)' },
    { c: 'Megszámolás', p: 2, d: '**6** nap (≥ 10 000 – a 10 000 pontosan is beleszámít!)' },
    { c: 'Keresés', p: 2, d: '**4.** nap (12 007 lépés); kezelte azt az esetet is, ha nincs ilyen nap' },
  ],
  model: `### Egy lehetséges megoldás (Python)\n${PROG_SOL}`,
  modelNotes: '- A programozási tételek (összegzés, megszámolás, maximumkiválasztás, keresés) szinte minden programozási feladatban előfordulnak.\n- Figyelj a relációkra: „legalább 10 000” → >=.',
};

const TASK_PROG = {
  id: 'dig-prog-eredmenyek', type: 'task', tid: 'tetelek', d: 2, src: 'own',
  q: c(`Töltsd le a **[lepesek.txt](assets/files/lepesek.txt)** fájlt (soronként: nap sorszáma és lépésszám), írj rá programot, és add meg a program által kiszámolt eredményeket! *(A program kódját nem látjuk – csak az eredményeket ellenőrizzük.)*`),
  exp: 'Ha egy eredmény eltér, ellenőrizd: minden sort beolvastál? Számmá alakítottad az adatot (int)? Jó relációt (>=) használtál?',
  parts: [
    { q: 'Mennyi az összes lépés?', type: 'num', a: 131306, tol: 0, pts: 2, ans: '131 306', steps: [c('Összegzés: ¤osszes = sum(napok)¤')] },
    { q: 'Mennyi a napi átlag (egészre kerekítve)?', type: 'num', a: 9379, tol: 0, pts: 2, ans: '9379', steps: [c('¤round(osszes / len(napok))¤')] },
    { q: 'Hányadik napon volt a legtöbb lépés?', type: 'num', a: 6, tol: 0, pts: 2, ans: '6. nap (15 230 lépés)', steps: ['Maximumkiválasztás az indexszel; a nap sorszáma = index + 1.'] },
    { q: 'Hány napon volt legalább 10 000 lépés?', type: 'num', a: 6, tol: 0, pts: 2, ans: '6', steps: ['Megszámolás: a 10 000 is számít (>=). Ha 5 jött ki, valószínűleg > relációt használtál.'] },
    { q: 'Hányadik napon volt először legalább 12 000 lépés?', type: 'num', a: 4, tol: 0, pts: 2, ans: '4. nap (12 007 lépés)', steps: ['Lineáris keresés: az első olyan elem, amely ≥ 12 000.'] },
  ],
};

T.push({
  id: 'prog-alap', title: 'Programozás alapjai (Python)', group: 'Programozás', prio: 1, w: 2, est: 60, prereq: [],
  need: 'Változók, adattípusok, beolvasás és kiírás, műveletek, elágazás (if), ciklusok (for, while), lista, függvényhívás.',
  sum: c('- Változó: ¤x = 5¤; típusok: int, float, str, bool, list.\n- Kiírás: ¤print()¤; beolvasás: ¤input()¤ – szöveget ad, számmá alakítás: ¤int()¤, ¤float()¤.\n- Egész osztás: ¤//¤, maradék: ¤%¤.\n- Elágazás: ¤if / elif / else¤; ciklus: ¤for i in range(…)¤, ¤while feltétel:¤.\n- Behúzás (4 szóköz) jelöli a blokkot!'),
  lesson: c(`:::info Milyen nyelven?
A vizsgán a megengedett programozási környezetek közül választhatsz (a hivatalos szoftverlistában szerepelnek). Az alkalmazás példái **Python** nyelvűek, mert ez a legegyszerűbben tanulható.
:::

## Változók és típusok
¤¤¤python
nev = "Anna"        # str (szöveg)
kor = 17            # int (egész)
magassag = 1.68     # float (valós)
diak = True         # bool (logikai)
jegyek = [5, 4, 5]  # list (lista)
¤¤¤

## Beolvasás és kiírás
¤¤¤python
nev = input("Hogy hívnak? ")
kor = int(input("Hány éves vagy? "))   # az input szöveget ad – számmá alakítjuk!
print("Szia,", nev, "! Jövőre", kor + 1, "éves leszel.")
¤¤¤

## Műveletek
| Művelet | Példa | Eredmény |
|---|---|---|
| osztás | ¤7 / 2¤ | 3.5 |
| egész osztás | ¤7 // 2¤ | 3 |
| maradék | ¤7 % 2¤ | 1 |
| hatvány | ¤2 ** 3¤ | 8 |

## Elágazás
¤¤¤python
pont = 72
if pont >= 80:
    print("jeles")
elif pont >= 60:
    print("jó")
else:
    print("dolgozzunk még rajta")
¤¤¤

## Ciklusok
¤¤¤python
for i in range(1, 6):     # 1, 2, 3, 4, 5  (a 6 már nem!)
    print(i)

n = 1
while n < 100:            # amíg a feltétel igaz
    n = n * 2
print(n)                  # 128
¤¤¤

## Lista
¤¤¤python
jegyek = [5, 3, 4, 5]
print(len(jegyek))        # 4
print(jegyek[0])          # 5  (az indexelés 0-tól indul!)
jegyek.append(2)          # hozzáfűzés
¤¤¤`),
  examples: [c(`**Feladat:** Mit ír ki a program?
¤¤¤python
s = 0
for i in range(1, 5):
    s = s + i
print(s)
¤¤¤
**Megoldás:** i értékei: 1, 2, 3, 4 → s = 1 + 2 + 3 + 4 = **10**. (A range(1, 5) az 5-öt már nem tartalmazza!)`)],
  mistakes: c('- Elfelejtik számmá alakítani az ¤input()¤ eredményét.\n- A ¤range(1, 5)¤-ről azt hiszik, hogy az 5 is benne van.\n- Hibás behúzás.\n- A lista indexelését 1-től kezdik.'),
  tip: c('Ha nem érted, mit csinál egy ciklus, írd ki minden lépésben a változókat (¤print(i, s)¤) – ez a „nyomkövetés”.'),
  exam: 'A programozási feladat kb. 15 pontot ér: fájlból beolvasott adatokon kell számításokat végezni.',
  flash: [[c('¤7 // 2¤'), '3 (egész osztás)'], [c('¤7 % 2¤'), '1 (maradék)'], [c('¤range(1, 5)¤'), '1, 2, 3, 4'], [c('¤int(input())¤'), 'beolvasott szöveg számmá alakítása'], [c('¤len(lista)¤'), 'a lista elemeinek száma'], [c('¤lista[0]¤'), 'a lista első eleme']],
  q: [
    { id: 'dig-py-01', st: 'változók', d: 1, type: 'num', q: c('Mit ír ki a program?\n¤¤¤python\nx = 5\nx = x + 3\nprint(x * 2)\n¤¤¤'), a: 16, tol: 0,
      h: ['Kövesd x értékét lépésről lépésre!', 'x = 5, majd x = 8.'],
      steps: ['x = 5', 'x = 5 + 3 = 8', 'kiírás: 8 · 2 = **16**'],
      exp: 'Az x változó értéke 8 lesz, a kiírás pedig ennek kétszerese: 16.', simple: '5 + 3 = 8, és 8 · 2 = 16.', pts: 2 },
    { id: 'dig-py-02', st: 'ciklus', d: 1, type: 'num', q: c('Mit ír ki a program?\n¤¤¤python\ns = 0\nfor i in range(1, 5):\n    s = s + i\nprint(s)\n¤¤¤'), a: 10, tol: 0,
      h: ['Milyen értékeket vesz fel i? (Az 5 már nem!)', '1 + 2 + 3 + 4'],
      steps: ['range(1, 5) → i = 1, 2, 3, 4.', 's = 1 + 2 + 3 + 4 = **10**.'],
      exp: 'A range(1, 5) az 1-től 4-ig terjedő egészeket adja, ezek összege 10.', simple: 'Az 5 már nincs benne: 1 + 2 + 3 + 4 = 10.', mis: 'Sokan 15-öt írnak, mert azt hiszik, az 5 is benne van.', pts: 2 },
    { id: 'dig-py-03', st: 'műveletek', d: 1, type: 'mc', q: c('Mit ír ki: ¤print(17 // 5, 17 % 5)¤'), opts: ['3 2', '3.4 2', '3 3', '2 3'], a: 0,
      h: ['// = egész osztás, % = maradék.', '17 = 3 · 5 + 2'],
      steps: ['17 // 5 = 3 (egész rész).', '17 % 5 = 2 (maradék).', 'Kiírás: **3 2**.'],
      exp: 'Az egész osztás a hányados egész részét (3), a maradékos osztás a maradékot (2) adja.', simple: '17-ben az 5 megvan 3-szor, maradék 2.',
      why: { 1: 'A 3.4 a sima osztás (/) eredménye.', 2: 'A maradék 2, nem 3.', 3: 'Felcserélted a két eredményt.' }, pts: 2 },
    { id: 'dig-py-04', st: 'elágazás', d: 2, type: 'mc', q: c('Mit ír ki a program, ha a ¤pont¤ értéke 60?\n¤¤¤python\nif pont >= 80:\n    print("jeles")\nelif pont >= 60:\n    print("jó")\nelse:\n    print("gyakoroljunk")\n¤¤¤'), opts: ['jó', 'jeles', 'gyakoroljunk', 'semmit'], a: 0,
      h: ['60 >= 80? Nem.', '60 >= 60? Igen!'],
      steps: ['Az első feltétel (60 >= 80) hamis.', 'Az elif feltétele (60 >= 60) igaz → **jó**.', 'Az else ágra már nem kerül sor.'],
      exp: 'A >= reláció az egyenlőséget is megengedi, ezért a 60 az elif ágba kerül.', simple: '60 pont pont eléri a 60-at → jó.',
      why: { 1: '60 nem éri el a 80-at.', 2: 'Az else csak akkor fut, ha egyik feltétel sem igaz.', 3: 'Az egyik ág mindig lefut.' }, pts: 2 },
    { id: 'dig-py-05', st: 'lista', d: 1, type: 'mc', q: c('¤jegyek = [5, 3, 4, 5]¤ – mit ad vissza a ¤jegyek[1]¤?'), opts: ['3', '5', '4', 'hibát'], a: 0,
      h: ['Az indexelés 0-tól indul.', 'jegyek[0] = 5, jegyek[1] = ?'],
      steps: ['Indexek: 0 → 5, 1 → 3, 2 → 4, 3 → 5.', 'jegyek[1] = **3**.'],
      exp: 'A Python listák indexelése 0-tól kezdődik, így az [1] a második elem: 3.', simple: 'A második elem a [1]-es indexű: 3.',
      why: { 1: 'Ez a jegyek[0] (első elem).', 2: 'Ez a jegyek[2].', 3: 'Az 1-es index létezik.' }, pts: 2 },
  ],
});

T.push({
  id: 'tetelek', title: 'Programozási tételek és fájlkezelés', group: 'Programozás', prio: 1, w: 2, est: 60, prereq: ['prog-alap'],
  need: 'Összegzés, megszámolás, maximum- és minimumkiválasztás, eldöntés, (lineáris) keresés, kiválogatás; szövegfájl beolvasása soronként.',
  sum: '- **Összegzés:** s = 0; minden elemre s += elem.\n- **Megszámolás:** db = 0; ha feltétel → db += 1.\n- **Maximumkiválasztás:** maxi = 0; ha a[i] > a[maxi] → maxi = i.\n- **Eldöntés/keresés:** while i < n és nem jó: i += 1.\n- **Kiválogatás:** új lista a feltételnek megfelelő elemekből.',
  lesson: c(`## Fájl beolvasása soronként
¤¤¤python
adatok = []
with open('lepesek.txt', encoding='utf-8') as f:
    for sor in f:
        reszek = sor.strip().split()     # pl. "1 8234" → ['1', '8234']
        adatok.append(int(reszek[1]))
¤¤¤

## A programozási tételek
**Összegzés**
¤¤¤python
s = 0
for x in adatok:
    s += x
¤¤¤
**Megszámolás**
¤¤¤python
db = 0
for x in adatok:
    if x >= 10000:
        db += 1
¤¤¤
**Maximumkiválasztás** (az indexet is megjegyezzük)
¤¤¤python
maxi = 0
for i in range(1, len(adatok)):
    if adatok[i] > adatok[maxi]:
        maxi = i
¤¤¤
**Eldöntés / keresés**
¤¤¤python
i = 0
while i < len(adatok) and not (adatok[i] >= 12000):
    i += 1
van = i < len(adatok)      # eldöntés: van-e ilyen?
# ha van, i a keresett elem indexe
¤¤¤
**Kiválogatás**
¤¤¤python
sok = [x for x in adatok if x >= 10000]
¤¤¤

:::tip Beépített függvények
Pythonban a ¤sum()¤, ¤max()¤, ¤min()¤, ¤len()¤ is használható – de a tételeket érdemes „kézzel” is tudni, mert összetettebb feltételeknél ezek kellenek.
:::

Gyakorolj a lenti **gyakorlati feladattal** (lépésszámláló)!`),
  examples: [c(`**Feladat:** Hány páros szám van a [3, 6, 8, 11, 14] listában?

**Megoldás:** megszámolás, feltétel: ¤x % 2 == 0¤ → 6, 8, 14 → **3**.`)],
  mistakes: '- A maximum kezdőértékét 0-ra állítják (negatív számoknál hibás!) – jobb az első elemmel kezdeni.\n- A keresésnél a két feltétel sorrendje fordított (indexhatár először!).\n- „legalább” helyett > relációt használnak.',
  tip: 'Minden feladatnál kérdezd meg: összeadni, megszámolni, legnagyobbat keresni vagy megtalálni kell?',
  exam: 'A középszintű programozási feladat jellemzően ezekre a tételekre épül.',
  flash: [['összegzés', 's = 0; minden elemre s += x'], ['megszámolás', 'db = 0; ha feltétel: db += 1'], ['maximumkiválasztás', 'maxi = 0; ha a[i] > a[maxi]: maxi = i'], ['lineáris keresés', 'while i < n and nem jó: i += 1'], ['kiválogatás', 'új lista a feltételnek megfelelő elemekből']],
  q: [
    { id: 'dig-tet-01', st: 'megszámolás', d: 1, type: 'num', q: c('Mit ír ki a program?\n¤¤¤python\nlista = [3, 6, 8, 11, 14]\ndb = 0\nfor x in lista:\n    if x % 2 == 0:\n        db += 1\nprint(db)\n¤¤¤'), a: 3, tol: 0,
      h: ['x % 2 == 0 → páros szám.', 'Melyik páros: 3, 6, 8, 11, 14?'],
      steps: ['Páros elemek: 6, 8, 14.', 'db = **3**.'],
      exp: 'A program a páros számokat számolja meg (maradék 0 kettővel osztva): 3 ilyen van.', simple: 'Három páros szám van: 6, 8, 14.', pts: 2 },
    { id: 'dig-tet-02', st: 'maximum', d: 2, type: 'num', q: c('Mit ír ki a program?\n¤¤¤python\na = [4, 9, 2, 9, 7]\nmaxi = 0\nfor i in range(1, len(a)):\n    if a[i] > a[maxi]:\n        maxi = i\nprint(maxi)\n¤¤¤'), a: 1, tol: 0,
      h: ['A program az indexet írja ki, nem az értéket!', 'A második 9-nél a > feltétel nem teljesül (9 > 9 hamis).'],
      steps: ['i = 1: 9 > 4 → maxi = 1.', 'i = 2: 2 > 9? nem.', 'i = 3: 9 > 9? **nem** (egyenlő!).', 'i = 4: 7 > 9? nem.', 'Kiírás: **1**.'],
      exp: 'A szigorú > reláció miatt az első előforduló maximum indexe marad meg: 1.', simple: 'Az első 9-es indexe 1 – a második 9-es már nem „nagyobb”.',
      mis: 'Sokan 9-et írnak (az értéket), vagy 3-at (az utolsó maximum indexét).', pts: 2 },
    { id: 'dig-tet-03', st: 'tételek', d: 1, type: 'match', q: 'Melyik tétel kell az adott kérdéshez?', pairs: [['Mennyi az összes bevétel?', 'összegzés'], ['Hány diák kapott ötöst?', 'megszámolás'], ['Ki a legmagasabb?', 'maximumkiválasztás'], ['Van-e 18 év alatti a csoportban?', 'eldöntés']],
      h: ['„Mennyi összesen?” → összeadás.', '„Van-e?” → igen/nem válasz.'],
      steps: ['összes → összegzés', 'hány → megszámolás', 'legnagyobb → maximumkiválasztás', 'van-e → eldöntés'],
      exp: 'A kérdés szavai elárulják a szükséges tételt: összes, hány, leg-, van-e.', simple: 'Figyeld a kérdőszót!', pts: 2 },
    { id: 'dig-tet-04', st: 'fájlbeolvasás', d: 2, type: 'mc', q: c('Egy fájl sora: ¤"3 12007\\n"¤. Melyik kifejezés adja meg számként a lépésszámot?'), opts: [c('¤int(sor.split()[1])¤'), c('¤sor.split()[1]¤'), c('¤int(sor[1])¤'), c('¤int(sor.split()[0])¤')], a: 0,
      h: ['A split() a szóközöknél darabol: ["3", "12007"].', 'A második elem kell, számként.'],
      steps: [c('¤sor.split()¤ → ¤["3", "12007"]¤.'), c('A második elem: ¤[1]¤ → "12007" (szöveg).'), c('¤int(…)¤ → 12007 (szám).')],
      exp: c('A sort a split() darabolja; az [1] indexű rész a lépésszám, amelyet int()-tel számmá alakítunk.'), simple: 'Feldarabolod, kiveszed a második darabot, és számmá alakítod.',
      why: { 1: 'Szöveget ad, nem számot.', 2: 'A sor egyetlen karakterét (szóköz) adná.', 3: 'Ez a nap sorszáma.' }, pts: 2 },
    PR_PROG,
  ],
});

// ================= SZÓBELI =================
const oral = {
  short: 'Középszinten csak akkor kell szóbelizni, ha a gyakorlati vizsga eredménye legalább 12%, de nem éri el a 25%-ot. Ekkor 50 pontos.',
  intro: `## Mikor kell digitális kultúrából szóbelizni?
Középszinten **csak akkor**, ha a gyakorlati vizsga eredménye legalább 12%, de nem éri el a 25%-ot. A szóbeli ilyenkor 50 pontos; a tételek elméleti és gyakorlati ismeretekre is kérdeznek.

:::warn Saját mintatételek
Az alábbi tételek saját készítésűek; az iskolád tételsora eltérhet. Az önértékelési szempontok pontmegosztása saját becslés.
:::`,
  prepMin: 30, talkMin: 15, timeNote: 'Felkészülési idő legalább 30 perc, felelet legfeljebb 15 perc (középszint).',
  rubric: [
    { c: 'Tartalmi helyesség, teljesség', p: 25, d: 'A tétel fő kérdéseire pontos, teljes választ adsz.' },
    { c: 'Szaknyelv', p: 10, d: 'A szakkifejezések pontos használata.' },
    { c: 'Példák, alkalmazás', p: 10, d: 'Konkrét példák a gyakorlatból (programok, fájlok, helyzetek).' },
    { c: 'Előadásmód', p: 5, d: 'Logikus, érthető felépítés.' },
  ],
  items: [
    { id: 'biztonsag-oral', title: 'Információbiztonság és adatvédelem', kind: 'Saját mintatétel', task: 'Mutassa be a biztonságos internethasználat legfontosabb szabályait! Térjen ki a jelszavakra, az adathalászatra és a személyes adatok védelmére!',
      outline: ['Miért fontos? (fiókok, személyes adatok, pénz)', 'Erős, egyedi jelszó, jelszókezelő, kétlépcsős azonosítás.', 'Adathalászat felismerése: sürgetés, gyanús link, adatkérés.', 'https: titkosítás, de nem garancia a megbízhatóságra.', 'Személyes adatok: mit osszunk meg; GDPR.', 'Frissítések, vírusirtó, biztonsági mentés.'],
      answer: `**Bevezetés.** Az interneten tárolt fiókjaink és adataink értékesek: a csalók hozzáférhetnek a közösségimédia-fiókunkhoz, e-mailjeinkhez, sőt a pénzünkhöz is. Ezért fontos néhány alapszabály betartása.

**Jelszavak.** Az erős jelszó **hosszú** (pl. több szóból álló jelmondat), és **minden szolgáltatásnál más**. Ha egy oldalt feltörnek, így nem kerül veszélybe a többi fiókunk. Sok jelszót **jelszókezelővel** érdemes tárolni. A **kétlépcsős azonosítás** (pl. kód a telefonon) akkor is véd, ha a jelszavunk kiszivárgott.

**Adathalászat.** Az adathalász üzenetek megtévesztők: sürgetnek („24 órán belül letiltjuk a fiókodat”), és arra kérnek, hogy egy linken add meg a jelszavad vagy a kártyaadataidat. Gyanús jel az ismeretlen feladó, a hibás helyesírás és az, ha a link címe nem egyezik a valódi oldaléval. Ilyenkor ne kattintsunk, hanem a hivatalos oldalon ellenőrizzük a fiókunkat.

**https.** A webcím elején a https és a lakat azt jelenti, hogy a kapcsolat **titkosított** – de egy csaló oldalnak is lehet https-e, ezért a pontos címet is ellenőrizni kell.

**Személyes adatok.** Gondoljuk át, mit osztunk meg nyilvánosan (lakcím, telefonszám, tartózkodási hely). Az EU-ban a **GDPR** szabályozza a személyes adatok kezelését: jogunk van tudni, ki és mire használja az adatainkat.

**Egyéb.** A rendszer és a programok **frissítései** biztonsági hibákat javítanak; a fontos fájlokról készítsünk **biztonsági mentést**.`,
      followups: ['Mi a különbség a vírus és az adathalászat között?', 'Miért veszélyes ugyanazt a jelszót mindenhol használni?', 'Mire figyelsz, ha nyilvános Wi-Fi-t használsz?'] },
    { id: 'tablazat-oral', title: 'A táblázatkezelés alapjai', kind: 'Saját mintatétel', task: 'Mutassa be a táblázatkezelők alapfogalmait és a hivatkozástípusokat! Hozzon példát függvények használatára!',
      outline: ['Munkafüzet, munkalap, cella, tartomány.', 'Képlet: = jellel kezdődik.', 'Relatív, abszolút, vegyes hivatkozás – másoláskor.', 'Függvények: SZUM, ÁTLAG, MAX, HA, DARABTELI, SZUMHA.', 'Diagramok, formázás.', 'Gyakorlati példa (süti-vásár).'],
      answer: c(`**Alapfogalmak.** A táblázatkezelő (pl. Excel, LibreOffice Calc) fájlja a **munkafüzet**, amely **munkalapokból** áll. A munkalap **cellákból** épül fel; egy cellát az oszlop betűje és a sor száma azonosít (pl. B3). Több cella együtt **tartomány** (pl. B2:B17).

**Képletek.** A képlet **=** jellel kezdődik, és hivatkozhat más cellákra: ¤=C2*D2¤. Ha a hivatkozott cella értéke megváltozik, a képlet eredménye automatikusan frissül – ez a táblázatkezelés legnagyobb előnye.

**Hivatkozások.** A **relatív** hivatkozás (¤A1¤) másoláskor elmozdul: ha a ¤=C2*D2¤ képletet egy sorral lejjebb másolom, ¤=C3*D3¤ lesz belőle. Az **abszolút** hivatkozás (¤$H$2¤) nem változik – ez kell például akkor, ha minden sort ugyanahhoz az összeghez viszonyítok: ¤=E2/$J$2¤. A **vegyes** hivatkozásnál (¤$A1¤, ¤A$1¤) csak az egyik koordináta rögzített.

**Függvények.** ¤SZUM¤ – összead, ¤ÁTLAG¤ – átlagol, ¤MAX¤/¤MIN¤ – legnagyobb/legkisebb érték, ¤HA¤ – feltételtől függő érték (pl. ¤=HA(E2>=10000;"kiemelkedő";"")¤), ¤DARABTELI¤ – feltételnek megfelelő cellák száma, ¤SZUMHA¤ – feltételnek megfelelő sorok összege.

**Megjelenítés.** Számformátumok (pénznem, százalék, tizedesjegyek), feltételes formázás, valamint **diagramok** (oszlop-, kör-, vonaldiagram) segítik az adatok értelmezését.

**Példa.** Egy iskolai süti-vásár adataiban kiszámoltam a soronkénti bevételt, a teljes bevételt SZUM-mal, és SZUMHA-val egy osztály bevételét; az arányokat abszolút hivatkozással számoltam, és oszlopdiagramot készítettem.`),
      followups: ['Mikor használsz abszolút hivatkozást?', 'Mi a különbség a DARAB és a DARABTELI között?', 'Milyen diagram való egy egész részeinek ábrázolására?'] },
    { id: 'algoritmus-oral', title: 'Algoritmusok és programozási tételek', kind: 'Saját mintatétel', task: 'Mutassa be, mi az algoritmus, milyen vezérlési szerkezetekből épül fel, és ismertessen két programozási tételt példával!',
      outline: ['Algoritmus: véges számú, egyértelmű lépés egy feladat megoldására.', 'Leírási módok: mondatszerű leírás, folyamatábra, programkód.', 'Vezérlési szerkezetek: szekvencia, elágazás, ciklus.', 'Tételek: összegzés, megszámolás (példa kóddal).', 'Hol használjuk a gyakorlatban?'],
      answer: c(`**Az algoritmus** egy feladat megoldásának **véges számú, egyértelmű lépésből** álló leírása. Leírhatjuk mondatszerűen, **folyamatábrával** vagy egy programozási nyelven.

**Vezérlési szerkezetek.** Minden algoritmus háromféle szerkezetből építhető fel:
- **szekvencia** – utasítások egymás után;
- **elágazás** – feltételtől függően más-más utasítás fut (¤if / else¤);
- **ciklus** – utasítások ismétlése (¤for¤, ¤while¤).

**Programozási tételek** – gyakran előforduló feladattípusok általános megoldásai.

*Összegzés:* egy sorozat elemeinek összege.
¤¤¤python
s = 0
for x in lepesek:
    s += x
¤¤¤
*Megszámolás:* hány elem felel meg egy feltételnek.
¤¤¤python
db = 0
for x in lepesek:
    if x >= 10000:
        db += 1
¤¤¤
További tételek: **maximumkiválasztás** (a legnagyobb elem és helye), **eldöntés** (van-e adott tulajdonságú elem), **keresés** (melyik az első ilyen elem), **kiválogatás** (a megfelelő elemek összegyűjtése).

**A gyakorlatban.** Egy lépésszámláló alkalmazás összegzéssel számolja a heti lépéseket, megszámolással a „célt elért” napokat, maximumkiválasztással a legaktívabb napot.`),
      followups: ['Mi a különbség a for és a while ciklus között?', 'Hogyan működik a maximumkiválasztás?', 'Mit jelent, hogy egy algoritmus véges?'] },
  ],
};

export default {
  id: 'dig', name: 'Digitális kultúra', short: 'Digi', icon: '💻',
  intro: OFFICIAL.dig + `

### Hogyan készülj?
1. **Tanuld meg a lépéseket** a leckékből (szövegszerkesztés, prezentáció, táblázat, adatbázis, programozás).
2. **Töltsd le a forrásfájlokat**, és csináld meg a gyakorlati feladatokat **valódi programban** a saját gépeden.
3. Az eredményeidet (számokat) a „Gyakorlati feladatok” oldalon a program ellenőrzi; a formázást az ellenőrző lista alapján te nézed át.
4. A végén oldj meg hivatalos feladatsorokat is az Oktatási Hivatal honlapjáról!

:::info Forrásfájlok
${['olvasotabor-nyers.txt', 'suti-vasar.csv', 'konyvek.csv', 'kolcsonzesek.csv', 'lepesek.txt'].map(n => `[📥 ${n}](assets/files/${n})`).join(' · ')} – saját, kitalált adatok, szabadon használhatók gyakorlásra.
:::`,
  topics: T,
  examTasks: [TASK_TABLA, TASK_ADATB, TASK_PROG],
  mock: {
    title: 'Digitális kultúra próba gyakorlati vizsga (középszint)',
    summary: '180 perc · 100 pont · 5 gyakorlati feladat számítógépen (25 + 20 + 25 + 15 + 15)',
    intro: 'A próbavizsga a hivatalos középszintű gyakorlati vizsga felépítését követi: öt feladat, 180 perc. **A feladatokat a saját gépeden, valódi programokban végezd el** a letölthető forrásfájlokkal. Az alkalmazás méri az időt; a végén minden feladathoz megkapod a lépésenkénti megoldást és egy ellenőrző listát, amely alapján pontozod a munkádat.',
    oralNote: 'a szóbelit (amely csak 12–25% közötti gyakorlati eredménynél kell) nem tartalmazza',
    shortOption: false,
    parts: [
      { id: 'GY', title: 'Gyakorlati vizsga', minutes: 180, points: 100, note: 'Szövegszerkesztés (25), vizuális elemek (20), táblázatkezelés (25), adatbázis-kezelés (15), programozás (15).',
        items: [{ qid: 'dig-gy-szoveg', pts: 25 }, { qid: 'dig-gy-prez', pts: 20 }, { qid: 'dig-gy-tabla', pts: 25 }, { qid: 'dig-gy-adatb', pts: 15 }, { qid: 'dig-gy-prog', pts: 15 }] },
    ],
  },
  oral,
};
