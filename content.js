/* =====================================================================
   Matek 2 – TANANYAG (ezt a fájlt kell bővíteni új anyagnál)
   Frissítéskor növeld az APP_VERSION-t, és az sw.js-ben a CACHE nevét.

   Kérdéstípusok (type):
     card  – kártya:        q, a
     mcq   – feleletválasztós: q, o:[opciók], a: helyes index, e: magyarázat, h:[tippek]
     tf    – igaz/hamis:    q (állítás), a: true/false, e
     cloze – kiegészítés:   q (benne ___), a:[elfogadott válaszok], e
     open  – szöveges:      q, m: mintaválasz, k:[{p:pont, w:[kulcsszavak]}]
     num   – számolós:      q, a: szám, h:[tippek], e: megoldás
   Minden elemnek egyedi id kell (ehhez kötődik a haladás, utólag ne változtasd).
   t: témakulcs (TOPICS), ahead:true = "előre", még nem vett anyag.
   ===================================================================== */

var APP_VERSION = "2.7";

var TOPICS = {
  alap: "0. Számolási alapok",
  szem: "1. Szemléltetés: grafikon, szint- és rétegvonal",
  ert:  "2. Értelmezési tartomány",
  parc: "3. Parciális differenciálhányados"
};

var Q = [
/* ---------- KÁRTYÁK ---------- */
{id:"s01",type:"card",t:"szem",q:"Mi a kétváltozós valós függvény?",a:"Adott két nemüres halmaz: A elemei valós számpárok (x; y), B elemei valós számok. Ha A minden eleméhez <b>pontosan egy</b> B-beli számot rendelünk, kétváltozós függvényt kapunk: z = f(x; y), (x; y) → z.<br>Fordítva nem kell egyértelműnek lennie: több számpárhoz is tartozhat ugyanaz a z."},
{id:"s02",type:"card",t:"ert",q:"Mi az értelmezési tartomány? Hol „él”?",a:"Azon (x; y) számpárok halmaza, amelyekre a függvény értelmezve van. A <b>sík</b> (ℝ²) része, nem a számegyenesé.<br>Nem függ z₀-tól: a képlet tiltott műveletei határozzák meg."},
{id:"s03",type:"card",t:"ert",q:"Melyek a tiltott műveletek az értelmezési tartomány meghatározásakor?",a:"• nullával osztás<br>• páros gyök alatt negatív szám<br>• logaritmus argumentuma ≤ 0<br>• arcsin / arccos argumentuma nem esik [−1; 1]-be<br>Több feltételnél mindnek <b>egyszerre</b> teljesülnie kell."},
{id:"s04",type:"card",t:"szem",q:"Mi az értékkészlet?",a:"Azon z értékek halmaza, amelyeket a függvény ténylegesen felvesz.<br>Pl. f = x² + y² esetén [0; ∞), mert a négyzetek nemnegatívak."},
{id:"s05",type:"card",t:"szem",q:"Mi a kétváltozós függvény grafikonja?",a:"A Q(x; y; z) pontok összessége, ahol P(x; y) bejárja az értelmezési tartományt, és z = f(x; y). Általában egy <b>felület</b> a térben.<br>Jelölés: Q(x; y; z) (nem Q(z; x; y))."},
{id:"s06",type:"card",t:"szem",q:"Hogyan szemléltetjük a kétváltozós függvényt?",a:"Térbeli derékszögű koordináta-rendszerben, a koordinátasíkokkal párhuzamos <b>síkmetszetekkel</b> (a koordinátatengelyekre merőleges síkokkal vágjuk el a felületet)."},
{id:"s07",type:"card",t:"szem",q:"Mi a szintvonal? Mi az egyenlete?",a:"A felület és a z = z₀ sík (az xy-síkkal párhuzamos sík) metszése. Az xy-síkon: f(x; y) = z₀.<br><b>A sík csak a vágósík, a szintvonal a görbe.</b>"},
{id:"s08",type:"card",t:"szem",q:"Mi a rétegvonal? Mi az egyenlete?",a:"A felület és az y = y₀ sík (xz-síkkal párhuzamos) metszése: z = f(x; y₀).<br>Illetve az x = x₀ sík (yz-síkkal párhuzamos) metszése: z = f(x₀; y).<br>Mindkettő rétegvonal."},
{id:"s09",type:"card",t:"szem",q:"Egy mondatban: mi a különbség a szintvonal és a rétegvonal között?",a:"Szintvonal: <b>z állandó</b> (vízszintes vágás). Rétegvonal: <b>x vagy y állandó</b> (függőleges vágás).<br>Hasonlat: torta (vízszintes vagy függőleges szelet), épület (minden szinten állandó a z)."},
{id:"s10",type:"card",t:"szem",q:"f(x; y) = x² + y²: milyen a szintvonal z₀ szerint?",a:"z₀ &gt; 0: kör, r = √z₀ (pl. z₀ = 25 → r = 5)<br>z₀ = 0: egyetlen pont, az origó<br>z₀ &lt; 0: üres (nincs olyan számpár, amire x² + y² negatív)"},
{id:"s11",type:"card",t:"szem",q:"f(x; y) = x² + y²: milyen a rétegvonal?",a:"x₀ rögzítve: z = x₀² + y², parabola, mélypontja z = x₀².<br>y₀ rögzítve: z = x² + y₀², mélypontja z = y₀².<br>x₀ = 0-nál z = y² (a felület és az yz-sík metszése), a többi ennek felfelé tolt példánya."},
{id:"s12",type:"card",t:"szem",q:"Milyen felület az x² + y² grafikonja?",a:"Tál alakú <b>forgási paraboloid</b>: a vízszintes metszetek körök, a függőlegesek parabolák.<br>Nem félgömb (annak a függőleges metszetei is körök lennének)."},
{id:"s13",type:"card",t:"szem",q:"f(x; y) = x + y: milyen a szintvonal?",a:"x + y = z₀, azaz y = z₀ − x: <b>egyenes</b> (nem kör). A szintvonalak párhuzamos egyenesek, a grafikon ferde sík.<br>A szintvonal alakja a függvénytől függ."},
{id:"s14",type:"card",t:"alap",q:"Számolás: 4² = ?   (−2)² = ?   −2² = ?",a:"4² = 16 (nem 8!), (−2)² = 4, de −2² = −4 (a hatványozás előbb van, mint az előjel).<br>A zárójel- és műveleti hibák súlyos hibának számítanak."},
{id:"p01",type:"card",t:"parc",q:"Mi a parciális differenciálhányados (y szerinti), szavakkal?",a:"Az x-et rögzítjük (x = x₀), így f(x₀; y) egyváltozós függvény. Ha ez az y₀ helyen differenciálható, akkor f a P₀ pontban y szerint parciálisan differenciálható. Ennek differenciálhányadosát nevezzük az f P₀(x₀; y₀) pontbeli y szerinti parciális differenciálhányadosának.<br>Feltétel: f értelmezett P₀-ban <b>és környezetében</b>."},
{id:"p02",type:"card",t:"parc",q:"Az y szerinti parciális differenciálhányados képlete?",a:"lim<sub>Δy→0</sub> [ f(x₀; y₀ + Δy) − f(x₀; y₀) ] / Δy<br>(x₀ végig rögzített)"},
{id:"p03",type:"card",t:"parc",q:"Az x szerinti parciális differenciálhányados képlete?",a:"lim<sub>Δx→0</sub> [ f(x₀ + Δx; y₀) − f(x₀; y₀) ] / Δx<br>(y₀ végig rögzített)"},
{id:"p04",type:"card",t:"parc",q:"Milyen jelölései vannak a parciális differenciálhányadosnak?",a:"∂f/∂y a (x₀; y₀) pontban = ∂z/∂y a (x₀; y₀) pontban = f<sub>y</sub>′(x₀; y₀)<br>Az x szerintire hasonlóan: ∂f/∂x, ∂z/∂x, f<sub>x</sub>′."},
{id:"p05",type:"card",t:"parc",q:"Mi a parciális differenciálhányados geometriai jelentése?",a:"A z = f(x; y) felület Q₀(x₀; y₀; f(x₀; y₀)) pontjában a felülethez húzható, yz-síkkal párhuzamos érintő <b>iránytangense</b> (y szerinti).<br>Az x szerinti: az xz-síkkal párhuzamos érintő iránytangense."},
{id:"p06",type:"card",t:"parc",q:"Mi a kapcsolat a parciális derivált és a rétegvonal között?",a:"Az f(x₀; y) függvény képe a felületnek a P₀-ra illeszkedő, yz-síkkal párhuzamos metszete, azaz a <b>rétegvonal</b>. Az y szerinti derivált ennek a rétegvonalnak az érintő-meredeksége Q₀-ban. Az x szerinti az y = y₀ rétegvonalé."},
{id:"p07",type:"card",t:"parc",q:"Mit jelent a parciális derivált előjele?",a:"Pozitív: az adott tengelyirányban emelkedik a felület. Negatív: lejt. Nulla: az érintő vízszintes.<br>A szám a meredekség."},
{id:"p08",type:"card",t:"parc",q:"Túrázós szemléltetés a parciális deriváltra?",a:"Egy dombon az észak–déli és a kelet–nyugati meredekség különbözhet. A parciális derivált mindig egy adott tengelyirányban adja meg, milyen gyorsan változik z. Egy pontban így két meredekséget kapunk (x és y szerint)."},
{id:"p09",type:"card",t:"parc",q:"Számold ki: f(x; y) = x² + y², f<sub>x</sub>′(3; 4) = ?",a:"y = 4 rögzítve: g(x) = x² + 16, g′(x) = 2x, g′(3) = 6.<br>Jelentés: az y = 4 rétegvonal érintőjének meredeksége x = 3-nál 6, tehát +x irányban emelkedik. (A 16 deriváltja 0.)"},
{id:"p10",type:"card",t:"parc",q:"Számold ki: f(x; y) = x² + y², f<sub>y</sub>′(3; 4) = ?",a:"x = 3 rögzítve: h(y) = 9 + y², h′(y) = 2y, h′(4) = 8."},

/* ---------- FELELETVÁLASZTÓS ---------- */
{id:"m01",type:"mcq",t:"szem",q:"Mi a kétváltozós függvény grafikonja?",o:["A Q(x; y; f(x; y)) pontok összessége a térben, általában felület","Egy görbe az xy-síkon","Az értelmezési tartomány az xy-síkon","A szintvonalak összessége az xy-síkon"],a:0,e:"A grafikon a térben van: minden (x; y) fölé a z = f(x; y) magasságba teszünk egy pontot."},
{id:"m02",type:"mcq",t:"szem",q:"f(x; y) = x² + y². Mi a szintvonal z₀ = 16 esetén?",o:["Kör, r = 4","Kör, r = 16","Kör, r = 8","Parabola"],a:0,e:"x² + y² = 16 = 4², tehát r = √16 = 4."},
{id:"m03",type:"mcq",t:"szem",q:"f(x; y) = x² + y². Mi a szintvonal z₀ = −9 esetén?",o:["Üres halmaz","Kör, r = 3","Egyetlen pont, az origó","Kör, r = −3"],a:0,e:"x² + y² ≥ 0 minden pontban, így soha nem lehet −9. Sugár nem lehet negatív."},
{id:"m04",type:"mcq",t:"szem",q:"f(x; y) = x² + y². Mi a rétegvonal x₀ = 3 esetén?",o:["z = 9 + y², parabola, mélypontja z = 9","z = 3 + y², parabola, mélypontja z = 3","Kör, r = 3","z = y² − 9"],a:0,e:"x helyére 3: z = 3² + y² = 9 + y². A 3²-et ki kell számolni (nem 3, nem 6)."},
{id:"m05",type:"mcq",t:"szem",q:"Melyik síkkal vett metszet a szintvonal?",o:["z = z₀ (az xy-síkkal párhuzamos)","x = x₀ (az yz-síkkal párhuzamos)","y = y₀ (az xz-síkkal párhuzamos)","Maga az xz-sík"],a:0,e:"Szintvonal: z állandó. Az x = x₀ és y = y₀ metszetek a rétegvonalak."},
{id:"m06",type:"mcq",t:"szem",q:"Milyenek az f(x; y) = x + y függvény szintvonalai?",o:["Párhuzamos egyenesek","Koncentrikus körök","Parabolák","V alakú görbék"],a:0,e:"x + y = z₀ ⇔ y = z₀ − x: minden z₀-ra egy −1 meredekségű egyenes."},
{id:"m07",type:"mcq",t:"szem",q:"Milyen felület az f(x; y) = x² + y² grafikonja?",o:["Forgási paraboloid","Félgömb","Kúp","Ferde sík"],a:0,e:"Vízszintes metszetei körök, függőleges metszetei parabolák. A félgömb függőleges metszetei is körök lennének."},
{id:"m08",type:"mcq",t:"ert",q:"Kétváltozós függvénynél hol van az értelmezési tartomány?",o:["A sík egy részhalmaza (számpárok)","A valós számegyenes része","A z értékek halmaza","Mindig az egész sík"],a:0,e:"A bemenet egy (x; y) számpár, ezért az értelmezési tartomány ℝ² része."},
{id:"m09",type:"mcq",t:"ert",q:"f(x; y) = √(16 − x² − y²). Mi az értelmezési tartomány?",o:["x² + y² ≤ 16: zárt körlap, r = 4","x² + y² < 16: nyílt körlap, r = 4","x² + y² ≥ 16: a körön kívül","x² + y² ≤ 16: zárt körlap, r = 16"],a:0,h:["Gyök alatt mi nem lehet?","16 − x² − y² ≥ 0, rendezd át."],e:"16 − x² − y² ≥ 0 ⇔ x² + y² ≤ 16 = 4². A ≤ miatt a kör pontjai is benne vannak."},
{id:"m10",type:"mcq",t:"ert",q:"f(x; y) = ln(y − 3x). Mi az értelmezési tartomány?",o:["y > 3x: az y = 3x egyenes feletti nyílt félsík","y ≥ 3x: félsík a határral","y < 3x: az egyenes alatti félsík","x > 0 és y > 0"],a:0,h:["A logaritmus argumentuma milyen lehet?"],e:"ln argumentuma szigorúan pozitív: y − 3x > 0 ⇔ y > 3x. A határ (az egyenes) nem tartozik bele."},
{id:"m11",type:"mcq",t:"ert",q:"f(x; y) = 1 / (x − y). Mi az értelmezési tartomány?",o:["x ≠ y: a sík az y = x egyenes nélkül","x > y","x ≠ 0 és y ≠ 0","Az egész sík"],a:0,e:"Nevező ≠ 0: x − y ≠ 0 ⇔ x ≠ y. Csak az y = x egyenes pontjai esnek ki."},
{id:"m12",type:"mcq",t:"ert",q:"f(x; y) = √(y − x²). Mi az értelmezési tartomány?",o:["y ≥ x²: a parabola és felette","y ≤ x²: a parabola és alatta","y > x²: csak a parabola felett","x ≥ 0"],a:0,e:"y − x² ≥ 0 ⇔ y ≥ x². A parabola pontjai benne vannak (≥)."},
{id:"m13",type:"mcq",t:"ert",q:"Melyik NEM okoz korlátozást az értelmezési tartományban?",o:["Negatív szám négyzetre emelése","Osztás nullával","Negatív szám logaritmusa","Negatív szám négyzetgyöke"],a:0,e:"(−3)² = 9, ez mindig elvégezhető. A másik három tiltott művelet."},
{id:"m14",type:"mcq",t:"parc",q:"Az y szerinti parciális differenciálhányados meghatározásakor mit rögzítünk?",o:["Az x-et: x = x₀","Az y-t: y = y₀","Mindkét változót","Egyiket sem"],a:0,e:"Az y szerint deriválunk, ezért y változik, x = x₀ rögzített (42–43. dia)."},
{id:"m15",type:"mcq",t:"parc",q:"Mi az y szerinti parciális differenciálhányados geometriai jelentése?",o:["A felülethez Q₀-ban húzható, yz-síkkal párhuzamos érintő iránytangense","Az xz-síkkal párhuzamos érintő iránytangense","A szintvonal érintője az xy-síkon","A felület normálvektora"],a:0,e:"Az x = x₀ rétegvonal az yz-síkkal párhuzamos síkban fekszik, ennek az érintője."},
{id:"m16",type:"mcq",t:"parc",q:"f(x; y) = x² + y². f<sub>x</sub>′(2; 5) = ?",o:["4","10","29","2"],a:0,h:["y = 5 rögzítve: g(x) = x² + 25","g′(x) = 2x"],e:"g(x) = x² + 25, g′(x) = 2x, g′(2) = 4. A 25 konstans, deriváltja 0."},
{id:"m17",type:"mcq",t:"parc",q:"Melyik az x szerinti parciális differenciálhányados definíciója?",o:["lim<sub>Δx→0</sub> [f(x₀ + Δx; y₀) − f(x₀; y₀)] / Δx","lim<sub>Δx→0</sub> [f(x₀; y₀ + Δx) − f(x₀; y₀)] / Δx","lim<sub>Δx→∞</sub> [f(x₀ + Δx; y₀) − f(x₀; y₀)] / Δx","lim<sub>Δx→0</sub> [f(x₀ + Δx; y₀ + Δx) − f(x₀; y₀)] / Δx"],a:0,e:"Csak az x változik (x₀ + Δx), y₀ marad. A lépés 0-hoz tart, nem végtelenhez."},
{id:"m18",type:"mcq",t:"parc",q:"f(x; y) = 3xy. Mi az x szerinti parciális derivált?",o:["3y","3x","3","3xy"],a:0,e:"y konstansnak számít: 3y · x deriváltja x szerint 3y."},
{id:"m19",type:"mcq",t:"parc",q:"f<sub>x</sub>′(P₀) &lt; 0. Mit jelent ez?",o:["Az y = y₀ rétegvonal mentén x növelésével a felület ott lejt","A felület ott emelkedik x irányban","Az érintő vízszintes","A függvény ott nem differenciálható"],a:0,e:"Negatív meredekség: az x tengely irányában haladva csökken z."},

/* ---------- IGAZ / HAMIS ---------- */
{id:"t01",type:"tf",t:"szem",q:"A szintvonal egy sík.",a:false,e:"A szintvonal görbe (vagy pont, vagy üres). A z = z₀ sík csak a vágósík."},
{id:"t02",type:"tf",t:"szem",q:"A rétegvonal a felület x = x₀ vagy y = y₀ síkkal vett metszete.",a:true,e:"Így van, mindkét függőleges metszetet rétegvonalnak nevezzük (36. dia)."},
{id:"t03",type:"tf",t:"szem",q:"Az x² + y² függvény szintvonala z₀ = 0 esetén egyetlen pont.",a:true,e:"x² + y² = 0 csak az origóban teljesül."},
{id:"t04",type:"tf",t:"szem",q:"Ha két különböző (x; y) párhoz ugyanaz a z tartozik, akkor ez nem függvény.",a:false,e:"Csak az kötelező, hogy minden párhoz pontosan egy z tartozzon. Az azonos z-t adó párok alkotják épp a szintvonalat."},
{id:"t05",type:"tf",t:"ert",q:"Az értelmezési tartomány attól függ, melyik szintvonalat nézzük.",a:false,e:"Az értelmezési tartományt a képlet tiltott műveletei határozzák meg, z₀-tól független."},
{id:"t06",type:"tf",t:"szem",q:"A szintvonal mindig kör.",a:false,e:"Csak pl. az x² + y²-nél. Az x + y szintvonalai egyenesek."},
{id:"t07",type:"tf",t:"szem",q:"Az x² + y² rétegvonalai |x₀| növelésével egyre magasabb mélypontú parabolák.",a:true,e:"A mélypont z = x₀², ami |x₀|-lal nő."},
{id:"t08",type:"tf",t:"parc",q:"Az y szerinti parciális deriválásnál az x-et konstansnak tekintjük.",a:true,e:"x = x₀ rögzített, csak y változik."},
{id:"t09",type:"tf",t:"parc",q:"A parciális differenciálhányados a megfelelő rétegvonal érintőjének meredeksége.",a:true,e:"Az y szerinti az x = x₀ rétegvonalé, az x szerinti az y = y₀ rétegvonalé."},
{id:"t10",type:"tf",t:"parc",q:"f(x; y) = x² + y² esetén f<sub>x</sub>′(3; 4) értéke a 4-től is függ.",a:false,e:"f<sub>x</sub>′ = 2x, ebben nincs y. Az y² tag x szerint konstans, deriváltja 0. f<sub>x</sub>′(3; 4) = 6."},
{id:"t11",type:"tf",t:"alap",q:"(−3)² = −9",a:false,e:"(−3)² = (−3)·(−3) = 9."},
{id:"t12",type:"tf",t:"alap",q:"−3² = −9",a:true,e:"Zárójel nélkül csak a 3-at emeljük négyzetre: −(3²) = −9. Ezért kell behelyettesítéskor zárójel!"},
{id:"t13",type:"tf",t:"ert",q:"Az f(x; y) = √(x² − y) függvény az egész síkon értelmezett.",a:false,e:"x² − y ≥ 0 kell, azaz y ≤ x². A parabola feletti pontokban nincs értelmezve."},
{id:"t14",type:"tf",t:"ert",q:"Ha több feltétel van, elég, ha az egyik teljesül.",a:false,e:"Mindnek egyszerre kell teljesülnie (a feltételek metszete)."},

/* ---------- KIEGÉSZÍTÉS ---------- */
{id:"z01",type:"cloze",t:"szem",q:"A szintvonal a felület és a z = ___ sík metszete.",a:["z0","z₀"],e:"z = z₀, az xy-síkkal párhuzamos sík."},
{id:"z02",type:"cloze",t:"szem",q:"A rétegvonal az x = x₀ vagy az y = ___ síkkal vett metszet.",a:["y0","y₀"],e:"y = y₀ (xz-síkkal párhuzamos), illetve x = x₀ (yz-síkkal párhuzamos)."},
{id:"z03",type:"cloze",t:"szem",q:"f(x; y) = x² + y² szintvonala z₀ = 49 esetén kör, amelynek sugara ___.",a:["7"],e:"r = √49 = 7."},
{id:"z04",type:"cloze",t:"szem",q:"A kétváltozós függvény grafikonja általában egy ___ a térben.",a:["felület","felulet"],e:"Felület: a Q(x; y; f(x; y)) pontok összessége."},
{id:"z05",type:"cloze",t:"szem",q:"Az x² + y² grafikonja szaknyelven ___ paraboloid.",a:["forgási","forgasi"],e:"Forgási paraboloid (tál alakú)."},
{id:"z06",type:"cloze",t:"ert",q:"A logaritmus argumentuma csak ___ lehet.",a:["pozitív","pozitiv",">0","nagyobb mint 0","nagyobb mint nulla"],e:"Szigorúan pozitív (> 0), a 0 sem megengedett."},
{id:"z07",type:"cloze",t:"ert",q:"Kétváltozós függvény értelmezési tartománya a ___ részhalmaza.",a:["sík","sik","r2","ℝ²","számsík"],e:"A sík (ℝ²) részhalmaza."},
{id:"z08",type:"cloze",t:"parc",q:"Az x szerinti parciális deriválásnál az ___ változót rögzítjük.",a:["y"],e:"y = y₀ rögzített, x változik."},
{id:"z09",type:"cloze",t:"parc",q:"A parciális differenciálhányados geometriailag egy érintő ___.",a:["iránytangense","iránytangens","meredeksége","meredekség"],e:"Iránytangense (meredeksége)."},
{id:"z10",type:"cloze",t:"parc",q:"f(x; y) = x² + y² esetén f_y′(1; 3) = ___",a:["6"],e:"x = 1 rögzítve: h(y) = 1 + y², h′(y) = 2y, h′(3) = 6."},
{id:"z11",type:"cloze",t:"szem",q:"Az értelmezési tartomány minden számpárjához ___ z érték tartozik.",a:["pontosan egy","egy","1","pontosan 1","egyetlen"],e:"Pontosan egy."},
{id:"z12",type:"cloze",t:"alap",q:"(−5)² = ___",a:["25"],e:"(−5)·(−5) = 25."},

/* ---------- SZÖVEGES VÁLASZ (felelet-gyakorlás) ---------- */
{id:"o01",type:"open",t:"szem",q:"<b>8A tétel</b>: Mondd el (írd le) – kétváltozós függvények szemléltetése: grafikon, szintvonal, rétegvonal.",
 m:"Kétváltozós függvény: számpárokhoz pontosan egy z-t rendel. Grafikon: a Q(x; y; f(x; y)) pontok összessége, általában felület a térben. Szemléltetés síkmetszetekkel: z = z₀ síkkal → szintvonal, f(x; y) = z₀ (xy-síkon); x = x₀ vagy y = y₀ síkkal → rétegvonal, z = f(x₀; y) ill. z = f(x; y₀). Példa: x² + y²: szintvonalak körök (r = √z₀), rétegvonalak parabolák (mélypont x₀²), a felület forgási paraboloid.",
 k:[{p:"Függvény fogalma: számpár → pontosan egy z",w:["számpár","pontosan egy","hozzárendel"]},{p:"Grafikon: Q(x; y; z) pontok, felület",w:["felület","grafikon","q(x"]},{p:"Szintvonal: z = z₀ metszet, f(x; y) = z₀",w:["szintvonal","z0","z=z0","vízszintes"]},{p:"Rétegvonal: x = x₀ vagy y = y₀ metszet",w:["rétegvonal","x0","y0","függőleges"]},{p:"Példa: x² + y² (kör, parabola, paraboloid)",w:["x2+y2","kör","parabola","paraboloid"]}]},
{id:"o02",type:"open",t:"ert",q:"<b>1A tétel (részlet)</b>: Mi az értelmezési tartomány, és hogyan határozod meg egy képletből?",
 m:"Azon (x; y) számpárok halmaza, ahol a képlet elvégezhető; a sík részhalmaza. Megkeressük a tiltott műveleteket: nevező ≠ 0, páros gyök alatt ≥ 0, logaritmus argumentuma > 0, arcsin/arccos argumentuma [−1; 1]-ben. Felírjuk a feltételeket, egyszerre kell teljesülniük, majd ábrázoljuk a síkon (pl. √(9 − x² − y²): x² + y² ≤ 9, zárt körlap).",
 k:[{p:"Számpárok halmaza, a sík része",w:["számpár","sík","r2"]},{p:"Tiltott műveletek felsorolása",w:["nullával","nevező","gyök","logaritmus","ln","lg"]},{p:"A feltételek egyszerre teljesülnek",w:["egyszerre","mindkét","metszet","egyidejű"]},{p:"Ábrázolás a síkon",w:["ábrázol","rajz","körlap","félsík"]},{p:"Konkrét példa",w:["példa","9-x2-y2","x2+y2","körlap"]}]},
{id:"o03",type:"open",t:"parc",q:"<b>2A tétel</b>: Mondd el – parciális differenciálhányados fogalma és geometriai jelentése.",
 m:"f értelmezett P₀-ban és környezetében. y szerinti: x = x₀ rögzítése után f(x₀; y) egyváltozós függvény; ha ez y₀-ban differenciálható, a deriváltja az y szerinti parciális differenciálhányados: lim Δy→0 [f(x₀; y₀ + Δy) − f(x₀; y₀)]/Δy. Jelölés: ∂f/∂y, ∂z/∂y, f_y′. Hasonlóan x szerint. Geometriai jelentés: a felülethez Q₀-ban húzható, yz-síkkal (x szerintinél xz-síkkal) párhuzamos érintő iránytangense, vagyis a rétegvonal meredeksége. Példa: x² + y², f_x′(3; 4) = 6.",
 k:[{p:"Egyik változó rögzítése, egyváltozós függvény",w:["rögzít","konstans","egyváltozós"]},{p:"Határértékes definíció",w:["lim","határérték","δy","δx","dy","dx"]},{p:"Jelölések (∂f/∂x, f_x′)",w:["∂","jelöl","fx","fy"]},{p:"Geometriai jelentés: érintő iránytangense",w:["érintő","iránytangens","meredek"]},{p:"Kapcsolat a rétegvonallal / példa",w:["rétegvonal","példa","x2+y2"]}]},
{id:"o04",type:"open",t:"szem",q:"Mi a különbség a szintvonal és a rétegvonal között, és milyen síkban fekszenek?",
 m:"Szintvonal: z = z₀ (xy-síkkal párhuzamos) sík metszete, egyenlete f(x; y) = z₀. Rétegvonal: x = x₀ (yz-síkkal párhuzamos) vagy y = y₀ (xz-síkkal párhuzamos) sík metszete, egyenlete z = f(x₀; y) ill. z = f(x; y₀). Mindkettő síkmetszet; a sík a vágósík, a vonal a görbe.",
 k:[{p:"Szintvonal: z = z₀, xy-síkkal párhuzamos",w:["z0","xy"]},{p:"Rétegvonal: x = x₀ / y = y₀",w:["x0","y0"]},{p:"Egyenletek",w:["f(x","=z0","z=f"]},{p:"Sík ≠ vonal: a sík csak vágósík",w:["vágósík","metszet","görbe"]}]},
{id:"o05",type:"open",t:"parc",q:"Írd le a lépéseket: hogyan számolod ki f<sub>x</sub>′(x₀; y₀)-t egy konkrét függvénynél?",
 m:"1) y-t konstansnak tekintem. 2) Tagonként deriválok x szerint (a csak y-t tartalmazó tagok deriváltja 0). 3) Behelyettesítem x₀-t és y₀-t, negatív számot zárójelbe téve. 4) Kiszámolom, ellenőrzöm az előjeleket.",
 k:[{p:"y konstans",w:["konstans","rögzít"]},{p:"Deriválás x szerint, y-os tag → 0",w:["deriv","nulla"]},{p:"Behelyettesítés",w:["behelyettes","helyettes"]},{p:"Zárójel negatív számnál",w:["zárójel"]}]},
{id:"o06",type:"open",t:"ert",q:"Miért nem függ az értelmezési tartomány attól, hogy melyik szintvonalat nézzük?",
 m:"Az értelmezési tartomány a bemenetre (x; y) vonatkozik: azt mondja meg, hol számolható ki a képlet. A szintvonal ennek csak egy részhalmaza: azok a pontok, ahol az érték épp z₀. Más z₀ más részhalmazt jelöl ki, de a teljes értelmezési tartomány ugyanaz marad.",
 k:[{p:"Az ÉT a bemenetről (x; y) szól",w:["bemenet","x;y","számpár","kiszámol"]},{p:"A szintvonal az ÉT részhalmaza",w:["részhalmaz","része"]},{p:"Képlet / tiltott műveletek határozzák meg",w:["képlet","tiltott"]}]},

/* ---------- FELADATGYŰJTEMÉNY 75. ---------- */
{id:"f751d",type:"mcq",t:"ert",src:"Fgy. 75.1",q:"<b>Fgy. 75.1</b> – f(x; y) = √(x² − y). Mi az értelmezési tartomány?",o:["y ≤ x²: a parabola és alatta","y ≥ x²: a parabola és felette","y < x²: a parabola alatt, a parabola nélkül","x ≥ 0 és y ≥ 0"],a:0,h:["Gyök alatt mi nem lehet?","Írd fel: x² − y ≥ 0, és rendezd y-ra."],e:"x² − y ≥ 0 ⇔ y ≤ x². Az y = x² parabola pontjai is benne vannak, és az alatta lévő tartomány."},
{id:"f751v",type:"num",t:"ert",src:"Fgy. 75.1",q:"<b>Fgy. 75.1</b> – f(x; y) = √(x² − y), P₀(2; 3). Mennyi f(P₀)?",a:1,h:["Helyettesíts zárójellel: √((2)² − (3))","2² = 4, és 4 − 3 = ?"],e:"√(2² − 3) = √(4 − 3) = √1 = 1. (P₀ benne van az ÉT-ben: 3 ≤ 4.)"},
{id:"f752d",type:"mcq",t:"ert",src:"Fgy. 75.2",q:"<b>Fgy. 75.2</b> – f(x; y) = lg(x − 2y). Mi az értelmezési tartomány?",o:["x − 2y > 0, azaz y < x/2: az egyenes alatti nyílt félsík","y > x/2: az egyenes feletti félsík","y ≤ x/2: félsík a határral","x > 0 és y > 0"],a:0,h:["A logaritmus argumentuma milyen lehet?","x − 2y > 0 ⇔ 2y < x ⇔ y < ?"],e:"x − 2y > 0 ⇔ y < x/2. Az y = x/2 egyenes alatti félsík, maga az egyenes nem tartozik bele."},
{id:"f752v",type:"num",t:"ert",src:"Fgy. 75.2",q:"<b>Fgy. 75.2</b> – f(x; y) = lg(x − 2y), P₀(−2; −6). Mennyi f(P₀)?",a:1,h:["Zárójellel: lg((−2) − 2·(−6))","2·(−6) = −12, és (−2) − (−12) = ?","lg 10 = ?"],e:"x − 2y = (−2) − 2·(−6) = −2 + 12 = 10, lg 10 = 1."},
{id:"f753d",type:"mcq",t:"ert",src:"Fgy. 75.3",q:"<b>Fgy. 75.3</b> – f(x; y) = √(9 − x² − y²). Mi az értelmezési tartomány?",o:["x² + y² ≤ 9: zárt körlap, középpont az origó, r = 3","x² + y² < 9: nyílt körlap, r = 3","x² + y² ≥ 9: a körön kívül","x² + y² ≤ 9: zárt körlap, r = 9"],a:0,h:["9 − x² − y² ≥ 0","Vidd át: x² + y² ≤ 9. Mi ez a síkon? Mekkora a sugár?"],e:"9 − x² − y² ≥ 0 ⇔ x² + y² ≤ 9 = 3². Zárt körlap, r = 3 (a kör is benne van)."},
{id:"f753v",type:"num",t:"ert",src:"Fgy. 75.3",q:"<b>Fgy. 75.3</b> – f(x; y) = √(9 − x² − y²), P₀(2; −1). Mennyi f(P₀)?",a:2,h:["√(9 − (2)² − (−1)²)","(−1)² = 1, nem −1!"],e:"√(9 − 4 − 1) = √4 = 2."},
{id:"f754d",type:"mcq",t:"ert",src:"Fgy. 75.4",q:"<b>Fgy. 75.4</b> – f(x; y) = 1/(xy). Mi az értelmezési tartomány?",o:["x ≠ 0 és y ≠ 0: a sík a két koordinátatengely nélkül","x ≠ 0 vagy y ≠ 0: csak az origó esik ki","xy > 0: az 1. és 3. síknegyed","x ≠ y"],a:0,h:["Nevező ≠ 0: xy ≠ 0","Mikor nulla egy szorzat?"],e:"xy ≠ 0 pontosan akkor, ha egyik tényező sem 0: x ≠ 0 ÉS y ≠ 0. Mindkét tengely pontjai kiesnek."},
{id:"f754v",type:"num",t:"ert",src:"Fgy. 75.4",q:"<b>Fgy. 75.4</b> – f(x; y) = 1/(xy), P₀(1; −5). Mennyi f(P₀)? (törtként is megadhatod, pl. −1/5)",a:-0.2,h:["1 / (1 · (−5))"],e:"1 / (1·(−5)) = 1/(−5) = −1/5 = −0,2."}
];

/* ---------- PÁROSÍTÁS ---------- */
var MATCH = [
{id:"g01",t:"szem",title:"Fogalmak",pairs:[["Grafikon","Q(x; y; f(x; y)) pontok: felület"],["Szintvonal","z = z₀ síkkal vett metszet"],["Rétegvonal","x = x₀ vagy y = y₀ metszet"],["Értelmezési tartomány","a megengedett (x; y) párok"],["Értékkészlet","a felvett z értékek"]]},
{id:"g02",t:"szem",title:"Szint- és rétegvonalak",pairs:[["x² + y², z₀ = 9","kör, r = 3"],["x² + y², z₀ = 0","egyetlen pont: origó"],["x² + y², z₀ = −4","üres halmaz"],["x + y, z₀ = 2","egyenes: y = 2 − x"],["x² + y², x₀ = 2","parabola: z = 4 + y²"]]},
{id:"g03",t:"ert",title:"Tiltott műveletek",pairs:[["√A","A ≥ 0"],["ln A","A > 0"],["1 / A","A ≠ 0"],["arcsin A","−1 ≤ A ≤ 1"]]},
{id:"g04",t:"parc",title:"Parciális derivált",pairs:[["∂f/∂x","x szerinti parciális derivált"],["f_y′(x₀; y₀)","y szerinti, a P₀ pontban"],["x = x₀ rögzítése","az y szerinti deriváláshoz"],["y = y₀ rögzítése","az x szerinti deriváláshoz"],["iránytangens","az érintő meredeksége"]]}
];

/* ---------- KÉPLETLAP ---------- */
var FORMULAS = [
{t:"szem",n:"Kétváltozós függvény",f:"z = f(x; y),  (x; y) → z,  minden párhoz pontosan egy z"},
{t:"szem",n:"Grafikon",f:"{ Q(x; y; f(x; y)) : (x; y) ∈ D<sub>f</sub> }  – felület"},
{t:"szem",n:"Szintvonal",f:"f(x; y) = z₀   (z = z₀ sík metszete)"},
{t:"szem",n:"Rétegvonal",f:"z = f(x₀; y)   (x = x₀ sík)<br>z = f(x; y₀)   (y = y₀ sík)"},
{t:"szem",n:"Kör egyenlete",f:"x² + y² = r²   ⇒   x² + y² = z₀ esetén r = √z₀"},
{t:"ert",n:"Feltételek",f:"√A: A ≥ 0   ·   log A: A > 0   ·   1/A: A ≠ 0   ·   arcsin A, arccos A: −1 ≤ A ≤ 1"},
{t:"parc",n:"y szerinti parciális",f:"f<sub>y</sub>′(x₀; y₀) = lim<sub>Δy→0</sub> [f(x₀; y₀ + Δy) − f(x₀; y₀)] / Δy"},
{t:"parc",n:"x szerinti parciális",f:"f<sub>x</sub>′(x₀; y₀) = lim<sub>Δx→0</sub> [f(x₀ + Δx; y₀) − f(x₀; y₀)] / Δx"},
{t:"parc",n:"Jelölések",f:"∂f/∂x = ∂z/∂x = f<sub>x</sub>′   ·   ∂f/∂y = ∂z/∂y = f<sub>y</sub>′"},
{t:"parc",n:"Geometriai jelentés",f:"f<sub>y</sub>′: a Q₀-beli, yz-síkkal párhuzamos érintő iránytangense<br>f<sub>x</sub>′: az xz-síkkal párhuzamos érintő iránytangense"},
{t:"alap",n:"Előjel, zárójel",f:"(−a)² = a²   ·   −a² = −(a²)   ·   (−a)³ = −a³   ·   a − (−b) = a + b"}
];

/* ---------- TÉTELSOR (tematika 2026/27) ---------- */
var TETELEK = [
{n:1,A:"Kétváltozós valós függvények, értelmezési tartomány, szintvonalak és rétegvonalak.",B:"A határozott integrál fogalma, Riemann-összegek és integrálhatóság.",C:"Elsőrendű lineáris homogén differenciálegyenletek."},
{n:2,A:"Parciális differenciálhányadosok fogalma és geometriai jelentése.",B:"Az integrálszámítás alkalmazásai: görbe alatti terület és előjeles terület.",C:"Másodrendű lineáris homogén differenciálegyenletek karakterisztikus egyenlete."},
{n:3,A:"Magasabbrendű parciális deriváltak és a Schwarz-tétel.",B:"Primitív függvény és határozatlan integrál fogalma.",C:"Improprius integrálok és konvergenciájuk."},
{n:4,A:"Iránymenti differenciálhányados fogalma és geometriai jelentése.",B:"Newton–Leibniz-tétel és alkalmazásai.",C:"Szétválasztható változójú differenciálegyenletek."},
{n:5,A:"A gradiens fogalma és tulajdonságai.",B:"Numerikus integrálás: bal oldali, jobb oldali és középponti téglalapmódszer.",C:"Másodrendű lineáris egyenletek komplex gyökök esetén."},
{n:6,A:"Kétváltozós függvények parciális deriváltjai és magasabbrendű deriváltjai.",B:"Az integrálfüggvény és az analízis alaptétele.",C:"Elsőrendű lineáris inhomogén differenciálegyenletek."},
{n:7,A:"A gradiens és kapcsolata az iránymenti deriválttal.",B:"Két görbe által határolt síkidom területének meghatározása.",C:"Tiszta hiányos másodrendű differenciálegyenletek."},
{n:8,A:"Kétváltozós függvények szemléltetése: grafikon, szintvonal és rétegvonal.",B:"Trapézmódszer és összetett trapézmódszer.",C:"Általános és partikuláris megoldás fogalma differenciálegyenleteknél."},
{n:9,A:"Parciális differenciálhányadosok és iránymenti differenciálhányadosok összehasonlítása.",B:"Simpson-módszer és a numerikus integrálási módszerek összehasonlítása.",C:"Másodrendű lineáris inhomogén differenciálegyenletek és a próbafüggvény módszere."},
{n:10,A:"A gradiens geometriai jelentése és kapcsolata a szintvonalakkal.",B:"Improprius integrálok különböző típusai.",C:"Elsőrendű és másodrendű differenciálegyenletek összehasonlítása, kezdeti- és peremérték-feladatok."}
];

/* Tételrészek állapota: kesz / folyamat / (hiányzik = még nincs), és a hozzá tartozó témák + feleletvázlat */
var COVER = {
"1A":{s:"folyamat",t:["szem","ert"],pts:["Függvény fogalma: (x; y) → pontosan egy z","Értelmezési tartomány: a sík része, tiltott műveletek, példa (pl. √(9 − x² − y²))","Grafikon: felület","Szintvonal: z = z₀, f(x; y) = z₀","Rétegvonal: x = x₀ / y = y₀","Példa: x² + y² (körök, parabolák)"]},
"8A":{s:"kesz",t:["szem"],pts:["Függvény fogalma (A, B halmaz, pontosan egy z)","Grafikon: Q(x; y; f(x; y)) pontok, felület","Szemléltetés síkmetszetekkel","Szintvonal: z = z₀, egyenlete f(x; y) = z₀","Rétegvonal: x = x₀ / y = y₀, z = f(x₀; y), z = f(x; y₀)","Példa: x² + y² – kör r = √z₀, parabola, forgási paraboloid"]},
"2A":{s:"kesz",t:["parc"],pts:["Feltétel: P₀-ban és környezetében értelmezett","Egyik változó rögzítése → egyváltozós függvény","Definíció határértékkel (x és y szerint)","Jelölések: ∂f/∂x, ∂z/∂x, f_x′","Geometriai jelentés: érintő iránytangense, rétegvonal","Példa: x² + y², f_x′(3; 4) = 6"]}
};

var EXAM_GENERIC = ["Szemlélet / motiváció (miért kell?)","Pontos definíció","Tétel / képlet (levezetés vagy indoklás)","Példa","Ábra vagy geometriai jelentés"];

/* =====================================================================
   ELŐRE ELKÉSZÍTETT ANYAG (még nem vettük) – ahead:true
   Forrás: előadásdiák, nálad 44–52. dia. Alapból rejtve, Beállítások → „Előre”.
   ===================================================================== */
TOPICS.deriv = "4. Parciális deriváltfüggvény, magasabbrendű, Schwarz";
TOPICS.irany = "5. Iránymenti derivált";
TOPICS.grad  = "6. Gradiens";

Q = Q.concat([
/* --- 4. deriváltfüggvény, másodrendű, Schwarz (6A, 3A) --- */
{id:"d01",ahead:true,type:"card",t:"deriv",q:"Mi az x szerinti parciális deriváltfüggvény?",a:"Az a függvény, amely f értelmezési tartományának minden olyan pontjához, ahol az x szerinti parciális differenciálhányados létezik, az adott pontbeli x szerinti parciális differenciálhányadost rendeli.<br>Jelölés: ∂f(x, y)/∂x = ∂f/∂x = ∂z/∂x = f<sub>x</sub>′(x; y). (y szerint ugyanígy.)"},
{id:"d02",ahead:true,type:"card",t:"deriv",q:"Mi a különbség a pontbeli parciális differenciálhányados és a parciális deriváltfüggvény között?",a:"A pontbeli egy <b>szám</b> (P₀-ban), a deriváltfüggvény egy <b>függvény</b>, amely minden pontban megadja a pontbelit.<br>Pl. f = x² + y²: f<sub>x</sub>′(x; y) = 2x (függvény), f<sub>x</sub>′(3; 4) = 6 (szám)."},
{id:"d03",ahead:true,type:"card",t:"deriv",q:"Hogyan számolunk parciális deriváltat a gyakorlatban? Példa: f₁ = 5x + 3y + x²y³",a:"A másik változót konstansnak tekintjük, és az egyváltozós deriválási szabályokat használjuk.<br>f<sub>x</sub>′ = 5 + 2xy³,   f<sub>y</sub>′ = 3 + 3x²y²"},
{id:"d04",ahead:true,type:"card",t:"deriv",q:"Mik a másodrendű parciális deriváltak?",a:"Ha a parciálisderivált-függvények valamely tartományon parciálisan deriválhatók, ezeket a deriváltakat f másodrendű parciális deriváltjainak nevezzük. Négy van:<br><b>tiszta</b>: f<sub>xx</sub>″ = ∂²f/∂x², f<sub>yy</sub>″ = ∂²f/∂y²<br><b>vegyes</b>: f<sub>xy</sub>″, f<sub>yx</sub>″"},
{id:"d05",ahead:true,type:"card",t:"deriv",q:"Mit jelent f<sub>xy</sub>″ a diák jelölése szerint?",a:"f<sub>xy</sub>″ = ∂/∂y (∂f/∂x) = ∂²f/∂y∂x: <b>előbb x, aztán y</b> szerint deriválunk (az alsó index sorrendjében).<br>f<sub>yx</sub>″ = ∂/∂x (∂f/∂y) = ∂²f/∂x∂y."},
{id:"d06",ahead:true,type:"card",t:"deriv",q:"Mit mond ki a Schwarz–Young-tétel?",a:"Ha a vegyes másodrendű parciális deriváltak <b>folytonosak</b> a P₀(x₀; y₀) pontban, akkor ott f<sub>xy</sub>″ = f<sub>yx</sub>″ (a deriválás sorrendje felcserélhető)."},
{id:"d07",ahead:true,type:"card",t:"deriv",q:"Mi a Hesse-mátrix?",a:"A másodrendű parciális deriváltakat tartalmazó mátrix:<br>H = [ ∂²f/∂x²   ∂²f/∂y∂x ;  ∂²f/∂x∂y   ∂²f/∂y² ]<br>A Schwarz–Young-tétel következménye: ha P₀ ∈ D<sub>f</sub>-ben a vegyes deriváltak folytonosak, a Hesse-mátrix <b>szimmetrikus</b>. A szélsőérték-vizsgálatnál kerül elő."},
{id:"d08",ahead:true,type:"card",t:"deriv",q:"f₁(x; y) = 5x + 3y + x²y³ másodrendű parciális deriváltjai?",a:"f<sub>x</sub>′ = 5 + 2xy³,  f<sub>y</sub>′ = 3 + 3x²y²<br>f<sub>xx</sub>″ = 2y³,  f<sub>yy</sub>″ = 6x²y<br>f<sub>xy</sub>″ = 6xy²,  f<sub>yx</sub>″ = 6xy²  → a vegyesek egyenlők (Schwarz)."},
{id:"d09",ahead:true,type:"card",t:"deriv",q:"f₂(x; y) = x·sin y + y·cos x parciális deriváltjai?",a:"f<sub>x</sub>′ = sin y − y·sin x,  f<sub>y</sub>′ = x·cos y + cos x<br>f<sub>xx</sub>″ = −y·cos x,  f<sub>yy</sub>″ = −x·sin y<br>f<sub>xy</sub>″ = f<sub>yx</sub>″ = cos y − sin x"},
{id:"dm1",ahead:true,type:"mcq",t:"deriv",q:"f(x; y) = x³y². f<sub>x</sub>′(x; y) = ?",o:["3x²y²","2x³y","6x²y","x³y²"],a:0,e:"y² konstans szorzó, x³ deriváltja 3x²."},
{id:"dm2",ahead:true,type:"mcq",t:"deriv",q:"Hány másodrendű parciális deriváltja van egy kétváltozós függvénynek?",o:["4","2","3","6"],a:0,e:"f<sub>xx</sub>″, f<sub>xy</sub>″, f<sub>yx</sub>″, f<sub>yy</sub>″."},
{id:"dm3",ahead:true,type:"mcq",t:"deriv",q:"Mi a Schwarz–Young-tétel feltétele?",o:["A vegyes másodrendű parciális deriváltak folytonosak P₀-ban","f folytonos P₀-ban","Léteznek az elsőrendű parciális deriváltak","P₀ az origó"],a:0,e:"A vegyes másodrendűek folytonossága kell."},
{id:"dm4",ahead:true,type:"mcq",t:"deriv",q:"f(x; y) = x²y³. f<sub>xy</sub>″ = ?",o:["6xy²","2y³","6x²y","12xy"],a:0,h:["Előbb x szerint: f<sub>x</sub>′ = 2xy³","Ezt y szerint: 2x · 3y²"],e:"f<sub>x</sub>′ = 2xy³, ezt y szerint deriválva 6xy²."},
{id:"dm5",ahead:true,type:"mcq",t:"deriv",q:"Mit jelent az f<sub>xy</sub>″ jelölés (a diák szerint)?",o:["Előbb x, majd y szerint deriválunk","Előbb y, majd x szerint deriválunk","x és y szerint egyszerre","x szerint kétszer"],a:0,e:"f<sub>xy</sub>″ = ∂/∂y(∂f/∂x) = ∂²f/∂y∂x."},
{id:"dm6",ahead:true,type:"mcq",t:"deriv",q:"Mikor szimmetrikus a Hesse-mátrix?",o:["Ha a vegyes másodrendű parciális deriváltak folytonosak","Mindig","Ha f lineáris","Ha a tiszta másodrendűek egyenlők"],a:0,e:"A Schwarz–Young-tétel következménye."},
{id:"dt1",ahead:true,type:"tf",t:"deriv",q:"A parciális deriváltfüggvény egy szám.",a:false,e:"Függvény; egy adott pontban vett értéke a szám (pontbeli parciális differenciálhányados)."},
{id:"dt2",ahead:true,type:"tf",t:"deriv",q:"Folytonos vegyes másodrendű deriváltak esetén a deriválás sorrendje felcserélhető.",a:true,e:"Ez a Schwarz–Young-tétel."},
{id:"dt3",ahead:true,type:"tf",t:"deriv",q:"∂²f/∂x∂y tiszta másodrendű parciális derivált.",a:false,e:"Vegyes. Tiszta: ∂²f/∂x² és ∂²f/∂y²."},
{id:"dt4",ahead:true,type:"tf",t:"deriv",q:"A Hesse-mátrix a másodrendű parciális deriváltakat tartalmazza.",a:true,e:"2×2-es mátrix a négy másodrendű deriválttal."},
{id:"dz1",ahead:true,type:"cloze",t:"deriv",q:"f(x; y) = x²y esetén f_x′(x; y) = ___",a:["2xy"],e:"y konstans: 2x · y."},
{id:"dz2",ahead:true,type:"cloze",t:"deriv",q:"A vegyes másodrendű deriváltak egyenlőségéről szóló tétel: ___-tétel",a:["schwarz","schwarz-young","schwarz–young","schwarzyoung","schwarz young"],e:"Schwarz–Young-tétel."},
{id:"dz3",ahead:true,type:"cloze",t:"deriv",q:"A másodrendű parciális deriváltakból álló mátrix neve: ___-mátrix",a:["hesse"],e:"Hesse-mátrix."},
{id:"do1",ahead:true,type:"open",t:"deriv",q:"<b>3A tétel</b>: Magasabbrendű parciális deriváltak és a Schwarz-tétel.",
 m:"Ha az f parciálisderivált-függvényei valamely tartományon parciálisan deriválhatók, ezek a másodrendű parciális deriváltak: tiszta f_xx″ = ∂²f/∂x², f_yy″ = ∂²f/∂y², vegyes f_xy″ = ∂/∂y(∂f/∂x), f_yx″ = ∂/∂x(∂f/∂y). Schwarz–Young-tétel: ha a vegyes másodrendűek folytonosak P₀-ban, akkor ott f_xy″ = f_yx″. Hesse-mátrix: a másodrendűek mátrixa; a tétel miatt szimmetrikus. Példa: 5x + 3y + x²y³: f_xy″ = f_yx″ = 6xy².",
 k:[{p:"Másodrendű parciálisak definíciója",w:["másodrend","deriválható"]},{p:"Tiszta és vegyes deriváltak, jelölések",w:["tiszta","vegyes","fxy","fyx"]},{p:"Schwarz–Young: feltétel (folytonosság) és állítás",w:["schwarz","folytonos"]},{p:"Hesse-mátrix, szimmetria",w:["hesse","szimmetrikus","mátrix"]},{p:"Példa",w:["példa","6xy2","x2y3"]}]},
{id:"do2",ahead:true,type:"open",t:"deriv",q:"<b>6A tétel</b>: Kétváltozós függvények parciális deriváltjai és magasabbrendű deriváltjai.",
 m:"Pontbeli parciális differenciálhányados: rögzítjük a másik változót, az egyváltozós függvény deriváltja (határértékes definíció). Parciális deriváltfüggvény: minden pontjához, ahol létezik, a pontbeli értéket rendeli; jelölés ∂f/∂x = f_x′(x; y). Számolás: a másik változó konstans. Másodrendűek: a deriváltfüggvények deriváltjai, négy darab (tiszta, vegyes); Schwarz–Young: folytonos vegyesek esetén f_xy″ = f_yx″. Példa: f₁ = 5x + 3y + x²y³.",
 k:[{p:"Pontbeli parciális differenciálhányados",w:["pontbeli","rögzít","lim"]},{p:"Parciális deriváltfüggvény",w:["deriváltfüggvény","függvény","minden pont"]},{p:"Számolás: a másik változó konstans",w:["konstans"]},{p:"Másodrendűek (tiszta, vegyes)",w:["másodrend","tiszta","vegyes"]},{p:"Schwarz–Young",w:["schwarz"]},{p:"Példa",w:["példa","5x"]}]},

/* --- 5. iránymenti derivált (4A, 9A) --- */
{id:"i01",ahead:true,type:"card",t:"irany",q:"Mire szolgál az iránymenti differenciálhányados?",a:"A kétváltozós függvény <b>tetszőleges irányban</b> történő változásának jellemzésére (a parciálisak csak az x és az y tengely irányát adják)."},
{id:"i02",ahead:true,type:"card",t:"irany",q:"Hogyan adjuk meg az irányt az iránymenti deriválthoz?",a:"Az xy-síkban egy P₀-on áthaladó, az x-tengely pozitív felével α szöget bezáró irányított egyenessel, rajta P ≠ P₀ ponttal. A P₀P előjeles távolsága a t paraméter (Δt).<br>cos α = Δx/Δt, sin α = Δy/Δt ⇒ Δx = cos α·Δt, Δy = sin α·Δt."},
{id:"i03",ahead:true,type:"card",t:"irany",q:"Az iránymenti differenciálhányados képlete és feltétele?",a:"Feltétel: f elsőrendű parciális deriváltjai P₀-ban <b>folytonosak</b>.<br>f<sub>α</sub>′(x₀; y₀) = df/dt|<sub>P₀</sub> = f<sub>x</sub>′(x₀; y₀)·cos α + f<sub>y</sub>′(x₀; y₀)·sin α"},
{id:"i04",ahead:true,type:"card",t:"irany",q:"Mi az iránymenti differenciálhányados geometriai jelentése?",a:"A z = f(x; y) felület Q₀(x₀; y₀; f(x₀; y₀)) pontjában a felülethez húzható, az adott irányított egyenesre illeszkedő, <b>z-tengellyel párhuzamos síkban</b> levő érintő iránytangense."},
{id:"i05",ahead:true,type:"card",t:"irany",q:"Mi a kapcsolat az iránymenti és a parciális deriváltak között?",a:"α = 0 esetén az x szerinti, α = π/2 esetén az y szerinti parciális differenciálhányadost adja. A parciálisok az iránymenti speciális esetei, az iránymenti pedig a parciálisokból számolható."},
{id:"i06",ahead:true,type:"card",t:"irany",q:"Az irány vektorral adott: v = (2√3; 2). Mennyi cos α, sin α, α?",a:"|v| = √(12 + 4) = 4,  cos α = 2√3/4 = √3/2,  sin α = 2/4 = 1/2  ⇒  α = 30°.<br>(Általában: cos α = v₁/|v|, sin α = v₂/|v|.)"},
{id:"i07",ahead:true,type:"card",t:"irany",q:"<b>9A</b>: Hasonlítsd össze a parciális és az iránymenti differenciálhányadost!",a:"<b>Parciális</b>: csak tengelyirány (x vagy y), a másik változó rögzítésével; a rétegvonal érintőjének iránytangense.<br><b>Iránymenti</b>: tetszőleges α irány; a P₀-on átmenő irányított egyenes feletti, z-tengellyel párhuzamos sík metszetének érintője.<br>Kapcsolat: f<sub>α</sub>′ = f<sub>x</sub>′cos α + f<sub>y</sub>′sin α; α = 0 → f<sub>x</sub>′, α = 90° → f<sub>y</sub>′. Az iránymentihez folytonos parciálisok kellenek."},
{id:"im1",ahead:true,type:"mcq",t:"irany",q:"Melyik az iránymenti differenciálhányados képlete?",o:["f<sub>x</sub>′·cos α + f<sub>y</sub>′·sin α","f<sub>x</sub>′·sin α + f<sub>y</sub>′·cos α","(f<sub>x</sub>′ + f<sub>y</sub>′)·cos α","f<sub>x</sub>′·cos α − f<sub>y</sub>′·sin α"],a:0,e:"Az x irányú komponens cos α, az y irányú sin α."},
{id:"im2",ahead:true,type:"mcq",t:"irany",q:"α = 90° esetén az iránymenti derivált:",o:["f<sub>y</sub>′","f<sub>x</sub>′","0","f<sub>x</sub>′ + f<sub>y</sub>′"],a:0,e:"cos 90° = 0, sin 90° = 1."},
{id:"im3",ahead:true,type:"mcq",t:"irany",q:"f(x; y) = x² + y², P₀(1; 2), α = 0. f<sub>α</sub>′(P₀) = ?",o:["2","4","5","0"],a:0,e:"α = 0 → f<sub>x</sub>′ = 2x = 2."},
{id:"im4",ahead:true,type:"mcq",t:"irany",q:"Az irány v = (3; 4). Mennyi cos α és sin α?",o:["cos α = 3/5, sin α = 4/5","cos α = 3, sin α = 4","cos α = 4/5, sin α = 3/5","cos α = 3/4, sin α = 4/3"],a:0,e:"|v| = √(9 + 16) = 5, a koordinátákat elosztjuk a hosszal."},
{id:"im5",ahead:true,type:"mcq",t:"irany",q:"Mi az iránymenti derivált geometriai jelentése?",o:["Az irányított egyenesre illeszkedő, z-tengellyel párhuzamos síkbeli érintő iránytangense","Az xz-síkkal párhuzamos érintő iránytangense","A szintvonal sugara","A felület normálvektora"],a:0,e:"A P₀-on átmenő irányított egyenes feletti függőleges síkban lévő érintő meredeksége."},
{id:"it1",ahead:true,type:"tf",t:"irany",q:"α = 0 esetén az iránymenti derivált az x szerinti parciális derivált.",a:true,e:"cos 0 = 1, sin 0 = 0."},
{id:"it2",ahead:true,type:"tf",t:"irany",q:"A képlet használatához elég, ha a parciális deriváltak léteznek P₀-ban.",a:false,e:"A diák szerint az elsőrendű parciálisoknak folytonosnak kell lenniük P₀-ban."},
{id:"it3",ahead:true,type:"tf",t:"irany",q:"α = 180° esetén f<sub>α</sub>′ = −f<sub>x</sub>′.",a:true,e:"cos 180° = −1, sin 180° = 0."},
{id:"iz1",ahead:true,type:"cloze",t:"irany",q:"f_α′ = f_x′·cos α + f_y′·___",a:["sin α","sinα","sin a","sin(α)","sin"],e:"sin α."},
{id:"io1",ahead:true,type:"open",t:"irany",q:"<b>4A tétel</b>: Iránymenti differenciálhányados fogalma és geometriai jelentése.",
 m:"Cél: a függvény tetszőleges irányú változása. Feltétel: az elsőrendű parciálisok folytonosak P₀-ban. Irány: P₀-on átmenő, az x-tengellyel α szöget bezáró irányított egyenes, t a P₀P előjeles távolság; Δx = cos α·Δt, Δy = sin α·Δt. Képlet: f_α′ = f_x′cos α + f_y′sin α. Geometriai jelentés: Q₀-ban a felülethez húzható, az irányított egyenesre illeszkedő, z-tengellyel párhuzamos síkbeli érintő iránytangense. α = 0 → f_x′, α = π/2 → f_y′. Példa: v = (2√3; 2) → α = 30°.",
 k:[{p:"Cél: tetszőleges irányú változás",w:["tetszőleges","irány"]},{p:"Feltétel: folytonos parciálisok",w:["folytonos"]},{p:"Irány megadása (α, t, Δx = cos α Δt)",w:["cos","α","szög"]},{p:"Képlet: f_x′cos α + f_y′sin α",w:["sin","cos"]},{p:"Geometriai jelentés: érintő iránytangense",w:["érintő","iránytangens"]},{p:"Kapcsolat a parciálisokkal (α = 0, 90°)",w:["parciális","90","π/2"]}]},
{id:"io2",ahead:true,type:"open",t:"irany",q:"<b>9A tétel</b>: Parciális és iránymenti differenciálhányadosok összehasonlítása.",
 m:"Parciális: egy változó rögzítése, tengelyirányú változás, a rétegvonal érintőjének iránytangense; definíció határértékkel. Iránymenti: tetszőleges α irány, a P₀-on átmenő irányított egyenes feletti függőleges sík metszetének érintője; f_α′ = f_x′cos α + f_y′sin α, folytonos parciálisok kellenek. A parciálisok speciális esetek (α = 0, α = 90°). Mindkettő egy érintő iránytangense, csak más síkban.",
 k:[{p:"Parciális: tengelyirány, rögzítés",w:["rögzít","tengely"]},{p:"Iránymenti: tetszőleges irány",w:["tetszőleges","α"]},{p:"Képlet a kettő között",w:["cos","sin"]},{p:"Speciális esetek: α = 0, 90°",w:["90","π/2","α=0"]},{p:"Geometriai jelentések összevetése",w:["érintő","sík"]}]},

/* --- 6. gradiens (5A, 7A, 10A) --- */
{id:"gr1",ahead:true,type:"card",t:"grad",q:"Mi a gradiens?",a:"Ha f parciális differenciálhányadosai P₀(x₀; y₀)-ban léteznek: az a vektor, amelynek első koordinátája f<sub>x</sub>′(x₀; y₀), második f<sub>y</sub>′(x₀; y₀).<br>grad f|<sub>P₀</sub> = (f<sub>x</sub>′(x₀; y₀); f<sub>y</sub>′(x₀; y₀)) = f<sub>x</sub>′·<u>i</u> + f<sub>y</sub>′·<u>j</u>"},
{id:"gr2",ahead:true,type:"card",t:"grad",q:"Milyen kérdésre ad választ a gradiens?",a:"Az adott P₀ pontból kiindulva <b>melyik irány mentén változik a függvény értéke a leggyorsabban</b>."},
{id:"gr3",ahead:true,type:"card",t:"grad",q:"Mit mond ki a gradiensről szóló tétel?",a:"Ha f parciális deriváltjai P₀-ban folytonosak, és a gradiens nem nullvektor, akkor a P₀-hoz tartozó iránymenti differenciálhányados <b>a gradiens irányában a legnagyobb</b>."},
{id:"gr4",ahead:true,type:"card",t:"grad",q:"A gradiens-tétel bizonyításának vázlata?",a:"f<sub>α</sub>′ = f<sub>x</sub>′cos α + f<sub>y</sub>′sin α = grad f · <u>e</u>, ahol <u>e</u>(cos α; sin α) egységvektor (skaláris szorzat: a₁b₁ + a₂b₂).<br>= |grad f|·|<u>e</u>|·cos φ, és |<u>e</u>| = 1, így csak cos φ-n múlik: maximális, ha cos φ = 1, φ = 0, vagyis a gradiens irányában."},
{id:"gr5",ahead:true,type:"card",t:"grad",q:"Mekkora a legnagyobb változás sebessége P₀-ban?",a:"max f<sub>α</sub>′ = |grad f|<sub>P₀</sub> = √( (f<sub>x</sub>′(P₀))² + (f<sub>y</sub>′(P₀))² )"},
{id:"gr6",ahead:true,type:"card",t:"grad",q:"Merre csökken a függvény a leggyorsabban, és merre nem változik?",a:"A gradienssel <b>ellentétes</b> irányban csökken leggyorsabban (φ = 180°, cos φ = −1, az iránymenti derivált minimális).<br>A gradiensre <b>merőleges</b> irányban az iránymenti derivált 0 (φ = 90°)."},
{id:"gr7",ahead:true,type:"card",t:"grad",q:"<b>10A</b>: Mi a kapcsolat a gradiens és a szintvonalak között?",a:"A gradiensre merőleges irányban az iránymenti derivált 0: arra a függvényérték nem változik, ez a szintvonal érintőjének iránya. Ezért a gradiens <b>merőleges a szintvonalra</b>, és a növekedés irányába mutat.<br>Pl. x² + y²: grad = (2x; 2y) sugárirányú, a szintvonalak körök.<br><i>A diákon a „merőleges irányban 0” szerepel, a szintvonalas megfogalmazást ellenőrizd a tanárnál.</i>"},
{id:"gr8",ahead:true,type:"card",t:"grad",q:"Példa a diáról: f(x; y) = xy + y², P₀(1; 3). grad f|<sub>P₀</sub> = ?",a:"f<sub>x</sub>′ = y, f<sub>y</sub>′ = x + 2y.<br>grad f|<sub>P₀</sub> = (3; 1 + 6) = (3; 7), |grad f| = √(9 + 49) = √58 ≈ 7,62."},
{id:"gr9",ahead:true,type:"card",t:"grad",q:"Példa a diáról: f(x; y) = xy tetőre, P₀(1; 3)-ba tojt tojás. Merre gurul?",a:"grad f = (y; x) → (3; 1). A tojás a leggyorsabb csökkenés irányába gurul: <b>−grad f = (−3; −1)</b>."},
{id:"gr10",ahead:true,type:"card",t:"grad",q:"Példa a diáról: f(x; y) = cos x · sin 3y, P₀(π/3; −π/6). Merre változik leggyorsabban, mekkora sebességgel?",a:"f<sub>x</sub>′ = −sin x·sin 3y → −(√3/2)·(−1) = √3/2;  f<sub>y</sub>′ = 3cos x·cos 3y → 3·(1/2)·0 = 0.<br>grad = (√3/2; 0): a +x irányban, sebessége |grad| = √3/2 ≈ 0,87."},
{id:"gm1",ahead:true,type:"mcq",t:"grad",q:"Mi a gradiens P₀-ban?",o:["(f<sub>x</sub>′(P₀); f<sub>y</sub>′(P₀)) vektor","(f<sub>y</sub>′(P₀); f<sub>x</sub>′(P₀)) vektor","f<sub>x</sub>′(P₀) + f<sub>y</sub>′(P₀) szám","(f<sub>xx</sub>″; f<sub>yy</sub>″) vektor"],a:0,e:"Első koordináta az x szerinti, második az y szerinti parciális."},
{id:"gm2",ahead:true,type:"mcq",t:"grad",q:"f(x; y) = x² + y². grad f|<sub>(1; 2)</sub> = ?",o:["(2; 4)","(1; 2)","(2; 2)","6"],a:0,e:"(2x; 2y) → (2; 4)."},
{id:"gm3",ahead:true,type:"mcq",t:"grad",q:"Melyik irányban csökken a függvény a leggyorsabban?",o:["−grad f irányában","grad f irányában","a gradiensre merőlegesen","az x-tengely irányában"],a:0,e:"φ = 180°: cos φ = −1, az iránymenti derivált minimális."},
{id:"gm4",ahead:true,type:"mcq",t:"grad",q:"Mennyi az iránymenti derivált a gradiensre merőleges irányban?",o:["0","|grad f|","−|grad f|","1"],a:0,e:"cos 90° = 0."},
{id:"gm5",ahead:true,type:"mcq",t:"grad",q:"grad f|<sub>P₀</sub> = (3; 4). Mekkora a legnagyobb változás sebessége?",o:["5","7","12","25"],a:0,e:"√(3² + 4²) = √25 = 5."},
{id:"gt1",ahead:true,type:"tf",t:"grad",q:"A gradiens egy szám.",a:false,e:"Vektor: (f<sub>x</sub>′; f<sub>y</sub>′)."},
{id:"gt2",ahead:true,type:"tf",t:"grad",q:"Folytonos parciálisok és nem nulla gradiens esetén az iránymenti derivált a gradiens irányában a legnagyobb.",a:true,e:"Ez a gradiens-tétel."},
{id:"gt3",ahead:true,type:"tf",t:"grad",q:"A gradiensre merőleges irányban az iránymenti derivált maximális.",a:false,e:"Ott 0. Maximális a gradiens irányában."},
{id:"gz1",ahead:true,type:"cloze",t:"grad",q:"grad f = (f_x′; ___)",a:["fy","fy′","fy'","f_y′","f_y"],e:"(f<sub>x</sub>′; f<sub>y</sub>′)."},
{id:"gz2",ahead:true,type:"cloze",t:"grad",q:"A legnagyobb változás sebessége a gradiens ___.",a:["hossza","abszolút értéke","nagysága","hosszúsága","abszolútértéke"],e:"|grad f| = √(f<sub>x</sub>′² + f<sub>y</sub>′²)."},
{id:"go1",ahead:true,type:"open",t:"grad",q:"<b>5A tétel</b>: A gradiens fogalma és tulajdonságai.",
 m:"Kérdés: melyik irányban változik leggyorsabban f P₀-ból. Definíció: ha a parciálisok léteznek, grad f|P₀ = (f_x′(P₀); f_y′(P₀)) = f_x′i + f_y′j. Tétel: folytonos parciálisok és nem nulla gradiens esetén az iránymenti derivált a gradiens irányában a legnagyobb; bizonyítás skaláris szorzattal: f_α′ = grad f · e = |grad f| cos φ. Tulajdonságok: max f_α′ = |grad f| = √(f_x′² + f_y′²); −grad irányban csökken leggyorsabban; merőlegesen az iránymenti derivált 0. Példa: xy + y², P₀(1; 3): grad = (3; 7).",
 k:[{p:"Motiváció: leggyorsabb változás iránya",w:["leggyorsabb","irány"]},{p:"Definíció: (f_x′; f_y′) vektor",w:["vektor","fx","koordináta"]},{p:"Tétel: a gradiens irányában maximális",w:["legnagyobb","maximális"]},{p:"Bizonyítás: skaláris szorzat, cos φ",w:["skaláris","cos"]},{p:"|grad f| = legnagyobb sebesség; −grad csökken; merőleges → 0",w:["hossz","√","merőleges","ellentétes"]},{p:"Példa",w:["példa","(3;7)","xy"]}]},
{id:"go2",ahead:true,type:"open",t:"grad",q:"<b>7A tétel</b>: A gradiens és kapcsolata az iránymenti deriválttal.",
 m:"Iránymenti derivált: f_α′ = f_x′cos α + f_y′sin α. Gradiens: (f_x′; f_y′). Az e = (cos α; sin α) egységvektorral f_α′ = grad f · e (skaláris szorzat) = |grad f|·cos φ, ahol φ a gradiens és az irány szöge. Ebből: φ = 0 → maximum, |grad f|; φ = 180° → minimum, −|grad f|; φ = 90° → 0. Feltétel: folytonos parciálisok, grad ≠ 0.",
 k:[{p:"Iránymenti képlet",w:["cos","sin"]},{p:"Gradiens definíció",w:["gradiens","vektor"]},{p:"f_α′ = grad f · e (skaláris szorzat)",w:["skaláris","egységvektor"]},{p:"|grad f| cos φ, esetek: 0°, 90°, 180°",w:["φ","90","180"]},{p:"Feltételek",w:["folytonos","nullvektor"]}]},
{id:"go3",ahead:true,type:"open",t:"grad",q:"<b>10A tétel</b>: A gradiens geometriai jelentése és kapcsolata a szintvonalakkal.",
 m:"A gradiens a P₀ pontból a leggyorsabb növekedés irányába mutat, hossza a növekedés sebessége (max f_α′ = |grad f|). Ellentétes irányban csökken leggyorsabban. A gradiensre merőleges irányban az iránymenti derivált 0, arra nem változik a függvényérték: ez a szintvonal iránya, tehát a gradiens merőleges a szintvonalra. Példa: x² + y²: grad = (2x; 2y) sugárirányú, a szintvonalak origó körüli körök. Tojás példa: −grad irányba gurul.",
 k:[{p:"Leggyorsabb növekedés iránya",w:["leggyorsabb","növekedés"]},{p:"Hossza: a változás sebessége",w:["hossz","sebesség","√"]},{p:"Merőleges irányban 0",w:["merőleges","nulla"]},{p:"Merőleges a szintvonalra",w:["szintvonal"]},{p:"Példa (körök, sugárirány / tojás)",w:["kör","sugár","tojás"]}]}
]);

MATCH.push({id:"g05",ahead:true,t:"grad",title:"Deriváltak és gradiens",pairs:[["f_xy″","előbb x, majd y szerint"],["Schwarz–Young","folytonos vegyesek: f_xy″ = f_yx″"],["f_α′","f_x′cos α + f_y′sin α"],["grad f","(f_x′; f_y′)"],["|grad f|","a legnagyobb iránymenti derivált"]]});

FORMULAS.push(
{ahead:true,t:"deriv",n:"Másodrendű parciálisak",f:"f<sub>xx</sub>″ = ∂²f/∂x²   f<sub>yy</sub>″ = ∂²f/∂y²<br>f<sub>xy</sub>″ = ∂/∂y(∂f/∂x) = ∂²f/∂y∂x   f<sub>yx</sub>″ = ∂/∂x(∂f/∂y) = ∂²f/∂x∂y"},
{ahead:true,t:"deriv",n:"Schwarz–Young",f:"vegyes másodrendűek folytonosak P₀-ban ⇒ f<sub>xy</sub>″ = f<sub>yx</sub>″"},
{ahead:true,t:"deriv",n:"Hesse-mátrix",f:"H = [ f<sub>xx</sub>″  f<sub>xy</sub>″ ; f<sub>yx</sub>″  f<sub>yy</sub>″ ]  (szimmetrikus, ha a vegyesek folytonosak)"},
{ahead:true,t:"irany",n:"Iránymenti derivált",f:"f<sub>α</sub>′(x₀; y₀) = f<sub>x</sub>′(x₀; y₀)·cos α + f<sub>y</sub>′(x₀; y₀)·sin α"},
{ahead:true,t:"irany",n:"Irány vektorból",f:"v = (v₁; v₂):  cos α = v₁/|v|,  sin α = v₂/|v|,  |v| = √(v₁² + v₂²)"},
{ahead:true,t:"grad",n:"Gradiens",f:"grad f|<sub>P₀</sub> = (f<sub>x</sub>′(P₀); f<sub>y</sub>′(P₀)) = f<sub>x</sub>′·i + f<sub>y</sub>′·j"},
{ahead:true,t:"grad",n:"Kapcsolat",f:"f<sub>α</sub>′ = grad f · e = |grad f|·cos φ,   e = (cos α; sin α)"},
{ahead:true,t:"grad",n:"Legnagyobb változás",f:"max f<sub>α</sub>′ = |grad f| = √(f<sub>x</sub>′² + f<sub>y</sub>′²);  −grad: leggyorsabb csökkenés;  ⟂ grad: 0"}
);

COVER["6A"] = {s:"elore",t:["parc","deriv"],pts:["Pontbeli parciális differenciálhányados (rögzítés, határérték)","Parciális deriváltfüggvény definíciója, jelölések","Számolás: a másik változó konstans (példa: 5x + 3y + x²y³)","Másodrendű parciálisak: tiszta és vegyes","Schwarz–Young-tétel"]};
COVER["3A"] = {s:"elore",t:["deriv"],pts:["Másodrendű parciális deriváltak definíciója","Tiszta (f_xx″, f_yy″) és vegyes (f_xy″, f_yx″), a jelölés sorrendje","Schwarz–Young: feltétel (folytonosság) és állítás","Hesse-mátrix, szimmetria","Példa: f_xy″ = f_yx″ = 6xy²"]};
COVER["4A"] = {s:"elore",t:["irany"],pts:["Cél: tetszőleges irányú változás","Feltétel: folytonos elsőrendű parciálisok","Irány: α szög, t paraméter, Δx = cos α·Δt, Δy = sin α·Δt","Képlet: f_α′ = f_x′cos α + f_y′sin α","Geometriai jelentés: z-tengellyel párhuzamos síkbeli érintő iránytangense","α = 0 → f_x′, α = π/2 → f_y′; példa vektorral adott iránnyal"]};
COVER["9A"] = {s:"elore",t:["parc","irany"],pts:["Parciális: tengelyirány, rögzítés, rétegvonal érintője","Iránymenti: tetszőleges irány, függőleges sík metszete","Képlet a kettő között","Speciális esetek: α = 0, 90°","Feltételek összevetése (folytonosság)"]};
COVER["5A"] = {s:"elore",t:["grad"],pts:["Motiváció: leggyorsabb változás iránya","Definíció: grad f = (f_x′; f_y′)","Tétel: a gradiens irányában maximális az iránymenti derivált","Bizonyítás: skaláris szorzat, cos φ","|grad f|, −grad, merőleges irány","Példa: xy + y², P₀(1; 3) → (3; 7)"]};
COVER["7A"] = {s:"elore",t:["irany","grad"],pts:["Iránymenti képlet","Gradiens definíció","f_α′ = grad f · e = |grad f| cos φ","Esetek: φ = 0°, 90°, 180°","Feltételek: folytonos parciálisok, grad ≠ 0"]};
COVER["10A"] = {s:"elore",t:["grad","szem"],pts:["A leggyorsabb növekedés iránya","Hossza: a változás sebessége","Merőleges irányban az iránymenti derivált 0","Merőleges a szintvonalra (ellenőrizd a tanárnál a megfogalmazást)","Példa: x² + y² (körök, sugárirányú gradiens) vagy a tojás"]};

/* =====================================================================
   ELŐRE: HATÁROZATLAN INTEGRÁL (1. diasor vége, nálad kb. 57–72. dia)
   ===================================================================== */
TOPICS.prim  = "7. Primitív függvény, határozatlan integrál";
TOPICS.itip  = "8. Integrálási típusok, technikák";

Q = Q.concat([
{id:"h01",ahead:true,type:"card",t:"prim",q:"Mi a primitív függvény?",a:"Legyen f valamely véges vagy végtelen intervallumon értelmezett függvény. Ha létezik olyan Φ(x), amelyre az intervallum <b>minden pontjában</b> Φ′(x) = f(x), akkor Φ(x) az f(x) egy primitív függvénye.<br>(Az f → f′ leképezés megfordítását vizsgáljuk.)"},
{id:"h02",ahead:true,type:"card",t:"prim",q:"Hány primitív függvénye van egy függvénynek? Bizonyítás?",a:"<b>Tétel</b>: ha f-nek van primitív függvénye, akkor végtelen sok van, és ezek csak egy konstans tagban különböznek.<br><b>Biz.</b>: Φ₁′ = f és Φ₂′ = f ⇒ (Φ₁ − Φ₂)′ = 0. Aminek a deriváltja 0, az konstans (C′ = 0), így Φ₁ − Φ₂ = C, azaz Φ₁ = Φ₂ + C (C ∈ ℝ).<br>Pl. 3x² + 4x + 7, 3x² + 4x, 3x² + 4x − 100 mind ugyanannak a primitívjei."},
{id:"h03",ahead:true,type:"card",t:"prim",q:"Mi a határozatlan integrál? Jelölése?",a:"Az f(x) primitív függvényeinek <b>halmaza</b>.<br>∫ f(x) dx = { Φ(x) + C },  ∫ f(t) dt = Φ(t) + C<br>Speciálisan ∫ 1 dx = ∫ dx, ∫ (1/x) dx = ∫ dx/x."},
{id:"h04",ahead:true,type:"card",t:"prim",q:"Mi a kapcsolat a deriválás és a határozatlan integrál között (két megjegyzés)?",a:"• Minden primitív függvény deriváltja az eredeti függvény: (∫ f(x) dx)′ = f(x)<br>• Bármely függvény deriváltjának egyik primitív függvénye önmaga: ∫ Φ′(x) dx = Φ(x) + C"},
{id:"h05",ahead:true,type:"card",t:"prim",q:"Mindig felírható elemi függvényekkel a primitív függvény?",a:"Nem. Vannak függvények, amelyek primitív függvényei nem elemi függvények, vagy nem határozhatók meg így, pl. e<sup>−x²</sup>, eˣ/x, sin x / x, √(x³ + 1)."},
{id:"h06",ahead:true,type:"card",t:"prim",q:"Műveleti tulajdonságok és bizonyításuk?",a:"∫ c·f(x) dx = c·∫ f(x) dx (c ∈ ℝ),   ∫ (f + g) dx = ∫ f dx + ∫ g dx<br><b>Biz.</b>: deriváljuk mindkét oldalt! Bal oldal a definíció szerint c·f, illetve f + g. Jobb oldal a deriválás műveleti tulajdonságai miatt c·(∫f)′ = c·f, illetve (∫f)′ + (∫g)′ = f + g."},
{id:"h07",ahead:true,type:"card",t:"prim",q:"Honnan kapjuk az alapintegrálokat? Sorolj fel néhányat!",a:"Az elemi függvények deriváltjaiból, a definíció alapján (deriválási táblázat visszafelé):<br>∫ xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ −1) · ∫ 1/x dx = ln|x| + C · ∫ eˣ dx = eˣ + C · ∫ aˣ dx = aˣ/ln a + C<br>∫ cos x dx = sin x + C · ∫ sin x dx = −cos x + C · ∫ 1/cos²x dx = tg x + C · ∫ 1/sin²x dx = −ctg x + C<br>∫ 1/(1+x²) dx = arctg x + C · ∫ 1/√(1−x²) dx = arcsin x + C"},
{id:"h08",ahead:true,type:"card",t:"itip",q:"∫ f(ax + b) dx = ?  (tétel + bizonyítás)",a:"Ha Φ az f primitív függvénye: ∫ f(ax + b) dx = Φ(ax + b)/a + C  (a ≠ 0).<br><b>Biz.</b> (direkt): (Φ(ax+b)/a + C)′ = (1/a)·Φ′(ax+b)·a + 0 = f(ax + b).<br>Pl. ∫ sin(3x + π/2) dx = −cos(3x + π/2)/3 + C"},
{id:"h09",ahead:true,type:"card",t:"itip",q:"∫ f′(x)·(f(x))<sup>α</sup> dx = ?  (feltétel, bizonyítás)",a:"Ha f deriválható és α ≠ −1: ∫ f′·f<sup>α</sup> dx = f<sup>α+1</sup>/(α+1) + C.<br><b>Biz.</b>: (f<sup>α+1</sup>/(α+1) + C)′ = (1/(α+1))·(α+1)·f<sup>α</sup>·f′ = f<sup>α</sup>·f′.<br>Pl. ∫ x²/∛(2x³−5) dx = (1/6)∫ 6x²(2x³−5)<sup>−1/3</sup> dx = (1/4)(2x³−5)<sup>2/3</sup> + C"},
{id:"h10",ahead:true,type:"card",t:"itip",q:"∫ f′(x)/f(x) dx = ?",a:"Ha f deriválható és f ≠ 0: ∫ f′/f dx = ln|f(x)| + C.<br>Pl. ∫ 5/(2 − 3x) dx = −(5/3)·ln|2 − 3x| + C;  ∫ 3/(x·ln 8x) dx = 3·ln|ln 8x| + C"},
{id:"h11",ahead:true,type:"card",t:"itip",q:"sinⁿx·cosᵐx: mit csinálunk, ha legalább az egyik kitevő pozitív páratlan?",a:"Leválasztunk egy sin x (vagy cos x) tényezőt, a maradék páros hatványt átírjuk: sin²x = 1 − cos²x (ill. cos²x = 1 − sin²x), és f′·f<sup>α</sup> típusú integrálokat kapunk.<br>Pl. ∫ sin³x·cos⁶x dx = ∫ (1 − cos²x)·sin x·cos⁶x dx = −cos⁷x/7 + cos⁹x/9 + C"},
{id:"h12",ahead:true,type:"card",t:"itip",q:"sinⁿx·cosᵐx: mit csinálunk, ha mindkét kitevő nemnegatív páros?",a:"Linearizáló formulák (cos²α + sin²α = 1 és cos²α − sin²α = cos 2α alapján):<br>cos²α = ½(1 + cos 2α),  sin²α = ½(1 − cos 2α)<br>Pl. ∫ sin²(π/3 − 6x) dx = ½∫ (1 − cos(2π/3 − 12x)) dx = x/2 <b>+</b> (1/24)·sin(2π/3 − 12x) + C<br><i>A dián itt − előjel áll, de deriválással ellenőrizve + a helyes. Kérdezd meg a tanárt.</i>"},
{id:"h13",ahead:true,type:"card",t:"itip",q:"Hogyan integráljuk a sin ax·cos bx, sin ax·sin bx, cos ax·cos bx szorzatokat?",a:"Összeggé alakítva:<br>sin ax·cos bx = ½{sin[(a−b)x] + sin[(a+b)x]}<br>cos ax·cos bx = ½{cos[(a−b)x] + cos[(a+b)x]}<br>sin ax·sin bx = ½{cos[(a−b)x] − cos[(a+b)x]}<br>Pl. ∫ sin 4x·sin 5x dx = ½∫ (cos x − cos 9x) dx = ½ sin x − sin 9x/18 + C"},
{id:"h14",ahead:true,type:"card",t:"itip",q:"Hogyan integrálunk racionális törtfüggvényt?",a:"R(x) = P<sub>n</sub>/Q<sub>m</sub> = E<sub>n−m</sub>(x) + S<sub>s</sub>/Q<sub>m</sub> (s &lt; m): polinom + valódi tört. A polinomot tudjuk integrálni.<br><b>Tétel</b>: minden valós polinom felírható elsőfokú és negatív diszkriminánsú másodfokú tényezők szorzataként.<br><b>Tétel</b>: minden valódi racionális törtfüggvény egyértelműen előáll elemi törtek (parciális törtek) összegeként.<br>⇒ az elemi törtek integrálja f′/f, f′·f<sup>α</sup> vagy arctg ax típusú."},
{id:"h15",ahead:true,type:"card",t:"prim",q:"Miért kell az integrálszámítás? (a diák motivációja)",a:"Példa a PID-szabályozó (pl. sütő hőfokszabályzása): P (arányos) rész kapcsolgat, de túllövés (offset) marad; az I (integráló) rész csökkenti az offsetet; a D (differenciáló) rész gyorsítja.<br>u(t) = K<sub>P</sub>·e(t) + K<sub>I</sub>∫₀ᵗ e(τ)dτ + K<sub>D</sub>·(d/dt)e(t)"},

{id:"hm1",ahead:true,type:"mcq",t:"prim",q:"Mikor primitív függvénye Φ az f-nek egy intervallumon?",o:["Ha az intervallum minden pontjában Φ′(x) = f(x)","Ha f′(x) = Φ(x)","Ha Φ(x) = f(x) + C","Ha Φ′(x) = f(x) legalább egy pontban"],a:0,e:"Minden pontban teljesülnie kell: Φ′ = f."},
{id:"hm2",ahead:true,type:"mcq",t:"prim",q:"Két primitív függvény különbsége:",o:["konstans","nulla","x","f(x)"],a:0,e:"(Φ₁ − Φ₂)′ = 0 ⇒ Φ₁ − Φ₂ = C."},
{id:"hm3",ahead:true,type:"mcq",t:"prim",q:"Mi a határozatlan integrál?",o:["A primitív függvények halmaza","Egyetlen primitív függvény","A görbe alatti terület","A derivált függvény"],a:0,e:"∫ f(x) dx = { Φ(x) + C }."},
{id:"hm4",ahead:true,type:"mcq",t:"prim",q:"Hogyan bizonyítjuk a műveleti tulajdonságokat (∫ c·f = c·∫ f, ∫ (f + g) = ∫ f + ∫ g)?",o:["Mindkét oldalt deriváljuk","Riemann-összeggel","Teljes indukcióval","Parciális integrálással"],a:0,e:"A definíció és a deriválás műveleti tulajdonságai alapján."},
{id:"hm5",ahead:true,type:"mcq",t:"itip",q:"∫ cos(5x − 2) dx = ?",o:["sin(5x − 2)/5 + C","5·sin(5x − 2) + C","−sin(5x − 2)/5 + C","sin(5x − 2) + C"],a:0,e:"f(ax + b) szabály: a = 5, osztunk 5-tel."},
{id:"hm6",ahead:true,type:"mcq",t:"itip",q:"∫ 2x/(x² + 3) dx = ?",o:["ln(x² + 3) + C","1/(x² + 3) + C","(x² + 3)²/2 + C","2·arctg x + C"],a:0,e:"f′/f típus: f = x² + 3, f′ = 2x. (x² + 3 > 0, így az abszolút érték elhagyható.)"},
{id:"hm7",ahead:true,type:"mcq",t:"itip",q:"Melyik típus? ∫ 3x²·(x³ + 1)⁴ dx",o:["f′·fᵅ: (x³ + 1)⁵/5 + C","f′/f: ln|x³ + 1| + C","f(ax + b)","linearizálás"],a:0,e:"f = x³ + 1, f′ = 3x², α = 4."},
{id:"hm8",ahead:true,type:"mcq",t:"itip",q:"∫ sin³x·cos⁶x dx esetén mi az első lépés?",o:["sin³x = (1 − cos²x)·sin x","linearizálás: sin²x = ½(1 − cos 2x)","parciális törtekre bontás","f(ax + b) szabály"],a:0,e:"A sin páratlan kitevőjű: leválasztunk egy sin x-et."},
{id:"hm9",ahead:true,type:"mcq",t:"itip",q:"∫ cos²x dx = ?",o:["x/2 + sin 2x/4 + C","x/2 − sin 2x/4 + C","cos³x/3 + C","sin²x + C"],a:0,h:["cos²x = ½(1 + cos 2x)"],e:"½∫(1 + cos 2x) dx = x/2 + sin 2x/4 + C."},
{id:"hm10",ahead:true,type:"mcq",t:"itip",q:"sin ax·sin bx = ?",o:["½{cos[(a−b)x] − cos[(a+b)x]}","½{cos[(a−b)x] + cos[(a+b)x]}","½{sin[(a−b)x] + sin[(a+b)x]}","sin[(a+b)x]"],a:0,e:"Szorzat → összeg azonosság."},
{id:"ht1",ahead:true,type:"tf",t:"prim",q:"Ha f-nek van primitív függvénye, akkor pontosan egy van.",a:false,e:"Végtelen sok, egymástól konstansban különböznek."},
{id:"ht2",ahead:true,type:"tf",t:"prim",q:"(∫ f(x) dx)′ = f(x)",a:true,e:"Minden primitív függvény deriváltja az eredeti függvény."},
{id:"ht3",ahead:true,type:"tf",t:"prim",q:"Minden elemi függvény primitív függvénye felírható elemi függvényekkel.",a:false,e:"Pl. e<sup>−x²</sup> primitív függvénye nem elemi."},
{id:"ht4",ahead:true,type:"tf",t:"itip",q:"∫ 1/x dx = ln x + C minden x ≠ 0-ra.",a:false,e:"ln|x| + C, abszolút értékkel (negatív x-re is)."},
{id:"ht5",ahead:true,type:"tf",t:"itip",q:"Az f′·fᵅ szabály α = −1 esetén is használható.",a:false,e:"α = −1 esetén f′/f, ennek integrálja ln|f| + C."},
{id:"hz1",ahead:true,type:"cloze",t:"prim",q:"∫ f(x) dx = { Φ(x) + ___ }",a:["c"],e:"C tetszőleges valós konstans."},
{id:"hz2",ahead:true,type:"cloze",t:"itip",q:"∫ f′(x)/f(x) dx = ___ + C",a:["ln|f(x)|","ln|f|","ln(|f(x)|)","ln|f(x)| "],e:"ln|f(x)|."},
{id:"hz3",ahead:true,type:"cloze",t:"itip",q:"sin²α = ½(1 − ___)",a:["cos2α","cos 2α","cos(2α)","cos2a"],e:"sin²α = ½(1 − cos 2α)."},
{id:"ho1",ahead:true,type:"open",t:"prim",q:"<b>3B tétel</b>: Primitív függvény és határozatlan integrál fogalma.",
 m:"Az f → f′ leképezés megfordítása. Primitív függvény: Φ, ha az intervallum minden pontjában Φ′(x) = f(x). Tétel: ha van primitív függvény, végtelen sok van, konstansban különböznek; bizonyítás: (Φ₁ − Φ₂)′ = 0 ⇒ Φ₁ − Φ₂ = C. Határozatlan integrál: a primitív függvények halmaza, ∫ f(x) dx = Φ(x) + C. Megjegyzések: (∫ f dx)′ = f, ∫ Φ′ dx = Φ + C; nem minden primitív elemi (e^(−x²)). Műveleti tulajdonságok: ∫ c·f = c·∫ f, ∫ (f + g) = ∫ f + ∫ g, bizonyítás deriválással. Példa: 2x primitívjei x² + C.",
 k:[{p:"Primitív függvény definíciója (Φ′ = f minden pontban)",w:["primitív","φ′","minden pont"]},{p:"Végtelen sok, konstansban különböznek + bizonyítás",w:["konstans","végtelen","φ1"]},{p:"Határozatlan integrál = a primitívek halmaza, jelölés",w:["halmaz","∫","+c"]},{p:"Kapcsolat a deriválással",w:["deriv"]},{p:"Műveleti tulajdonságok",w:["műveleti","c·f","f+g"]},{p:"Példa",w:["példa","x2"]}]}
]);

MATCH.push({id:"g06",ahead:true,t:"itip",title:"Integrálási típusok",pairs:[["∫ f(ax + b) dx","Φ(ax + b)/a + C"],["∫ f′·fᵅ dx (α ≠ −1)","fᵅ⁺¹/(α + 1) + C"],["∫ f′/f dx","ln|f| + C"],["sin²α","½(1 − cos 2α)"],["cos²α","½(1 + cos 2α)"]]});

FORMULAS.push(
{ahead:true,t:"prim",n:"Primitív függvény",f:"Φ′(x) = f(x) az intervallum minden pontjában;  Φ₁ − Φ₂ = C"},
{ahead:true,t:"prim",n:"Határozatlan integrál",f:"∫ f(x) dx = Φ(x) + C;   (∫ f dx)′ = f;   ∫ Φ′ dx = Φ + C"},
{ahead:true,t:"prim",n:"Műveleti tulajdonságok",f:"∫ c·f dx = c·∫ f dx;   ∫ (f + g) dx = ∫ f dx + ∫ g dx"},
{ahead:true,t:"prim",n:"Alapintegrálok",f:"∫ xⁿ = xⁿ⁺¹/(n+1) (n ≠ −1) · ∫ 1/x = ln|x| · ∫ eˣ = eˣ · ∫ aˣ = aˣ/ln a<br>∫ cos x = sin x · ∫ sin x = −cos x · ∫ 1/cos²x = tg x · ∫ 1/sin²x = −ctg x<br>∫ 1/(1+x²) = arctg x · ∫ 1/√(1−x²) = arcsin x   (mindegyikhez + C)"},
{ahead:true,t:"itip",n:"Lineáris belső függvény",f:"∫ f(ax + b) dx = Φ(ax + b)/a + C"},
{ahead:true,t:"itip",n:"f′·fᵅ és f′/f",f:"∫ f′·fᵅ dx = fᵅ⁺¹/(α+1) + C (α ≠ −1);   ∫ f′/f dx = ln|f| + C"},
{ahead:true,t:"itip",n:"Linearizálás",f:"cos²α = ½(1 + cos 2α);   sin²α = ½(1 − cos 2α)"},
{ahead:true,t:"itip",n:"Szorzat → összeg",f:"sin ax cos bx = ½{sin(a−b)x + sin(a+b)x}<br>cos ax cos bx = ½{cos(a−b)x + cos(a+b)x}<br>sin ax sin bx = ½{cos(a−b)x − cos(a+b)x}"}
);

COVER["3B"] = {s:"elore",t:["prim"],pts:["Motiváció: az f → f′ leképezés megfordítása","Primitív függvény definíciója","Tétel: végtelen sok, konstansban különböznek + bizonyítás","Határozatlan integrál: a primitívek halmaza, jelölés","Megjegyzések: (∫f)′ = f, ∫Φ′ = Φ + C, nem elemi primitívek","Műveleti tulajdonságok és bizonyításuk, alapintegrálok"]};

/* =====================================================================
   ELŐRE: HATÁROZOTT INTEGRÁL (2. diasor 3–21. dia)
   ===================================================================== */
TOPICS.hat  = "9. Határozott integrál: Riemann, integrálhatóság, tulajdonságok";
TOPICS.nl   = "10. Terület, integrálfüggvény, Newton–Leibniz";

Q = Q.concat([
{id:"r01",ahead:true,type:"card",t:"hat",q:"Hogyan épül fel az integrálközelítő (Riemann-) összeg?",a:"f korlátos, mindenütt értelmezett [a; b]-n. Felosztás: a = x₀ &lt; x₁ &lt; … &lt; xₙ = b, Δxᵢ = xᵢ − xᵢ₋₁. Minden [xᵢ₋₁; xᵢ]-ben tetszőleges ξᵢ pont.<br>Sₙ = Σ<sub>i=1..n</sub> f(ξᵢ)·Δxᵢ<br>Adott n-re végtelen sok ilyen összeg van (osztópontok és ξᵢ szabadon választhatók)."},
{id:"r02",ahead:true,type:"card",t:"hat",q:"Mi a határozott integrál definíciója?",a:"A felosztást minden határon túl finomítjuk: n → ∞, max Δxᵢ → 0. Ha <b>minden</b> így kapott S₁, S₂, … sorozat határértéke ugyanaz a szám, akkor f integrálható [a; b]-n, és ez a határérték a határozott integrál:<br>lim Sₙ = lim Σ f(ξᵢ)Δxᵢ = ∫ₐᵇ f(x) dx<br>Az ilyen függvény Riemann szerint integrálható."},
{id:"r03",ahead:true,type:"card",t:"hat",q:"Mik az integrálhatóság feltételei?",a:"<b>Tétel</b>: ha f folytonos [a; b]-n, akkor integrálható (elégséges feltétel).<br><b>Tétel</b>: ha f mindenütt értelmezett, korlátos, és legfeljebb véges sok szakadása van, akkor is integrálható (a folytonosság tehát nem szükséges).<br>Pl. sgn x [−1; 2]-n integrálható; a 0 racionálisra / 1 irracionálisra függvény nem."},
{id:"r04",ahead:true,type:"card",t:"hat",q:"Sorold fel a határozott integrál tulajdonságait!",a:"∫ₐᵃ f dx = 0 · ∫ₐᵇ f dx = −∫ᵦᵃ f dx · részintervallumon is integrálható<br>Additivitás: a &lt; c &lt; b esetén ∫ₐᶜ f + ∫꜀ᵇ f = ∫ₐᵇ f (és megfordítva)<br>∫ₐᵇ c·f dx = c·∫ₐᵇ f dx · ∫ₐᵇ (f + g) dx = ∫ₐᵇ f dx + ∫ₐᵇ g dx"},
{id:"r05",ahead:true,type:"card",t:"nl",q:"Mi a határozott integrál geometriai jelentése?",a:"f ≥ 0: T = ∫ₐᵇ f(x) dx a görbe alatti terület mérőszáma.<br>g ≤ 0: T = |∫ₐᵇ g(x) dx| (a görbe, x = a, x = b és az x-tengely közti terület).<br>Ha h előjelet vált c-ben (h(c) = 0): T = ∫ₐᶜ h dx + |∫꜀ᵇ h dx|.<br>Maga az integrál <b>előjeles terület</b>: az x-tengely alatti rész negatívan számít."},
{id:"r06",ahead:true,type:"card",t:"nl",q:"Mi az integrálfüggvény (felsőhatár-függvény)?",a:"Ha f integrálható [a; b]-n, akkor minden [a; x] részintervallumon is, így F(x) = ∫ₐˣ f(t) dt, D<sub>F</sub> = [a; b] értelmezhető: az integrál felső határától függ.<br>f &gt; 0 ⇒ F szigorúan nő; f &lt; 0 ⇒ F szigorúan csökken; f szakadásánál F folytonos, de a „csúcsban” nem differenciálható.<br>Pl. f(t) = t/2, [0; 4]: F(x) = x²/4."},
{id:"r07",ahead:true,type:"card",t:"nl",q:"Mit mond ki az analízis alaptétele (integrálfüggvény deriváltja)?",a:"<b>Tétel</b>: ha f folytonos [a; b]-n, akkor F(x) = ∫ₐˣ f(t) dt differenciálható [a; b]-n, és F′ = f (a végpontokban féloldali deriváltak).<br><b>Következmény</b>: folytonos f integrálfüggvénye egy primitív függvény."},
{id:"r08",ahead:true,type:"card",t:"nl",q:"Newton–Leibniz-tétel és bizonyítása?",a:"Ha f folytonos [a; b]-n és Φ primitív függvénye: ∫ₐᵇ f(x) dx = [Φ(x)]ₐᵇ = Φ(b) − Φ(a).<br><b>Biz.</b>: f folytonos ⇒ integrálható ⇒ létezik F(x) = ∫ₐˣ f; F(b) = ∫ₐᵇ f, F(a) = 0. F is primitív, Φ is, így Φ = F + C. Φ(a) = F(a) + C = C, Φ(b) = F(b) + C ⇒ ∫ₐᵇ f = F(b) = Φ(b) − C = Φ(b) − Φ(a)."},
{id:"r09",ahead:true,type:"card",t:"nl",q:"Példák: ∫₁³ (3/2)x dx és ∫ sin x dx (−π/3-tól π-ig)",a:"∫₁³ (3/2)x dx = [(3/4)x²]₁³ = (3/4)·9 − (3/4)·1 = 6 (f ≥ 0, ez a terület is).<br>∫ sin x dx = [−cos x] = −cos π − (−cos(−π/3)) = 1 + 1/2 = 3/2.<br>(Ez előjeles terület: [−π/3; 0]-n sin x &lt; 0.)"},
{id:"r10",ahead:true,type:"card",t:"hat",q:"sgn x a [−1; 2] intervallumon: integrálható? Mennyi az integrál és a terület?",a:"Integrálható: korlátos, egyetlen szakadása van (x = 0).<br>∫ = (−1)·1 + 1·2 = 1 (előjeles), a terület: 1 + 2 = 3."},
{id:"rm1",ahead:true,type:"mcq",t:"hat",q:"Mi az Sₙ = Σ f(ξᵢ)·Δxᵢ összeg neve?",o:["Integrálközelítő (Riemann-) összeg","Primitív függvény","Integrálfüggvény","Newton–Leibniz-összeg"],a:0,e:"Adott felosztáshoz és ξᵢ választáshoz tartozó integrálközelítő összeg."},
{id:"rm2",ahead:true,type:"mcq",t:"hat",q:"Melyik állítás igaz?",o:["A folytonosság elégséges, de nem szükséges feltétele az integrálhatóságnak","A folytonosság szükséges feltétel","Csak a differenciálható függvények integrálhatók","Szakadásos függvény sosem integrálható"],a:0,e:"Korlátos, véges sok szakadású függvény is integrálható."},
{id:"rm3",ahead:true,type:"mcq",t:"hat",q:"∫ₐᵇ f dx és ∫ᵦᵃ f dx kapcsolata:",o:["∫ₐᵇ f dx = −∫ᵦᵃ f dx","egyenlők","∫ₐᵇ f dx = 1/∫ᵦᵃ f dx","nincs kapcsolat"],a:0,e:"A határok felcserélése előjelet vált."},
{id:"rm4",ahead:true,type:"mcq",t:"nl",q:"g(x) ≤ 0 az [a; b]-n. Mekkora a görbe és az x-tengely közti terület?",o:["|∫ₐᵇ g(x) dx|","∫ₐᵇ g(x) dx","−∫ᵦᵃ g(x) dx","0"],a:0,e:"Az integrál negatív, a terület az abszolút értéke."},
{id:"rm5",ahead:true,type:"mcq",t:"nl",q:"F(x) = ∫ₐˣ f(t) dt, f folytonos. F′(x) = ?",o:["f(x)","f′(x)","F(x)","f(x) − f(a)"],a:0,e:"Az analízis alaptétele."},
{id:"rm6",ahead:true,type:"mcq",t:"nl",q:"∫₀² 3x² dx = ?",o:["8","12","6","4"],a:0,e:"[x³]₀² = 8 − 0 = 8."},
{id:"rm7",ahead:true,type:"mcq",t:"nl",q:"Mi a Newton–Leibniz-tétel feltétele?",o:["f folytonos [a; b]-n, és van primitív függvénye","f korlátos","f differenciálható","f ≥ 0"],a:0,e:"Folytonos f, Φ primitív függvény."},
{id:"rt1",ahead:true,type:"tf",t:"hat",q:"Adott n esetén csak egy integrálközelítő összeg képezhető.",a:false,e:"Végtelen sok: az osztópontok és a ξᵢ szabadon választhatók."},
{id:"rt2",ahead:true,type:"tf",t:"hat",q:"∫ₐᵃ f(x) dx = 0",a:true,e:"Nulla hosszúságú intervallum."},
{id:"rt3",ahead:true,type:"tf",t:"nl",q:"A határozott integrál mindig a görbe alatti terület.",a:false,e:"Csak f ≥ 0 esetén; különben előjeles terület."},
{id:"rt4",ahead:true,type:"tf",t:"nl",q:"Ha f(t) &gt; 0, az F(x) = ∫ₐˣ f(t) dt integrálfüggvény szigorúan monoton nő.",a:true,e:"Pozitív részek hozzáadásával nő."},
{id:"rz1",ahead:true,type:"cloze",t:"nl",q:"Newton–Leibniz: ∫ₐᵇ f(x) dx = Φ(b) − ___",a:["φ(a)","Φ(a)","phi(a)"],e:"Φ(b) − Φ(a)."},
{id:"rz2",ahead:true,type:"cloze",t:"hat",q:"A határozott integrál definíciójában n → ∞ és max Δxᵢ → ___",a:["0","nulla"],e:"A felosztás minden határon túl finomodik."},
{id:"ro1",ahead:true,type:"open",t:"hat",q:"<b>1B tétel</b>: A határozott integrál fogalma, Riemann-összegek és integrálhatóság.",
 m:"f korlátos, mindenütt értelmezett [a; b]-n. Felosztás a = x₀ < … < xₙ = b, Δxᵢ, ξᵢ ∈ [xᵢ₋₁; xᵢ]; integrálközelítő összeg Sₙ = Σ f(ξᵢ)Δxᵢ (adott n-re végtelen sok). n → ∞, max Δxᵢ → 0: ha minden ilyen sorozat határértéke ugyanaz, f integrálható, a határérték ∫ₐᵇ f dx (Riemann). Feltételek: folytonos ⇒ integrálható (elégséges); korlátos, véges sok szakadás ⇒ integrálható (nem szükséges a folytonosság). Példák: (3/2)x [1; 3] → 6; sgn x [−1; 2] integrálható; 0/1 (racionális/irracionális) nem.",
 k:[{p:"Felosztás, Δxᵢ, ξᵢ",w:["felosztás","ξ","δx"]},{p:"Integrálközelítő összeg Sₙ",w:["összeg","sn","σ"]},{p:"Határérték, n → ∞, max Δx → 0",w:["határérték","lim","∞"]},{p:"Riemann-integrálhatóság",w:["riemann","integrálható"]},{p:"Feltételek: folytonos; véges sok szakadás",w:["folytonos","szakadás"]},{p:"Példa",w:["példa","sgn","3/2"]}]},
{id:"ro2",ahead:true,type:"open",t:"nl",q:"<b>4B tétel</b>: Newton–Leibniz-tétel és alkalmazásai.",
 m:"Tétel: f folytonos [a; b]-n, Φ primitív függvénye ⇒ ∫ₐᵇ f dx = [Φ]ₐᵇ = Φ(b) − Φ(a). Bizonyítás az integrálfüggvénnyel: F(x) = ∫ₐˣ f, F(a) = 0, F(b) = ∫ₐᵇ f; F is primitív, ezért Φ = F + C; Φ(a) = C ⇒ ∫ₐᵇ f = Φ(b) − Φ(a). Alkalmazás: határozott integrál kiszámítása primitív függvénnyel, terület. Példák: ∫₁³ (3/2)x dx = 6, ∫ sin x (−π/3..π) = 3/2.",
 k:[{p:"Feltételek: folytonos f, primitív Φ",w:["folytonos","primitív"]},{p:"Állítás: Φ(b) − Φ(a)",w:["φ(b)","φ(a)"]},{p:"Bizonyítás integrálfüggvénnyel",w:["integrálfüggvény","f(a)=0","+c"]},{p:"Alkalmazás: kiszámítás, terület",w:["terület","kiszámít"]},{p:"Példa",w:["példa","sin","3/2"]}]},
{id:"ro3",ahead:true,type:"open",t:"nl",q:"<b>6B tétel</b>: Az integrálfüggvény és az analízis alaptétele.",
 m:"f integrálható [a; b]-n ⇒ minden [a; x]-en is, így F(x) = ∫ₐˣ f(t) dt értelmezett (felsőhatár-függvény), D_F = [a; b]. Tulajdonságok: f > 0 ⇒ F nő, f < 0 ⇒ csökken, f szakadásánál F folytonos, de ott nem differenciálható. Alaptétel: f folytonos ⇒ F differenciálható és F′ = f (végpontokban féloldali). Következmény: folytonos f integrálfüggvénye primitív függvény (erre épül a Newton–Leibniz-tétel). Példa: f(t) = t/2 [0; 4] ⇒ F(x) = x²/4.",
 k:[{p:"Integrálfüggvény definíciója",w:["integrálfüggvény","felső","∫ax"]},{p:"Monotonitás / szakadásnál viselkedés",w:["nő","monoton","szakadás"]},{p:"Alaptétel: F′ = f",w:["f′=f","alaptétel","differenciálható"]},{p:"Következmény: primitív függvény",w:["primitív"]},{p:"Példa",w:["x2/4","példa"]}]},
{id:"ro4",ahead:true,type:"open",t:"nl",q:"<b>2B tétel</b>: Görbe alatti terület és előjeles terület.",
 m:"f ≥ 0, integrálható: T = ∫ₐᵇ f dx. g ≤ 0: T = |∫ₐᵇ g dx|. Ha h előjelet vált c-ben (h(c) = 0-ból): T = ∫ₐᶜ h + |∫꜀ᵇ h|. Az integrál maga előjeles terület (x-tengely alatti rész negatív). Példa: sgn x [−1; 2]: integrál 1, terület 3; (3/2)x [1; 3]: 6.",
 k:[{p:"f ≥ 0: terület = integrál",w:["≥0","görbe alatti"]},{p:"g ≤ 0: abszolút érték",w:["abszolút","|"]},{p:"Előjelváltás: felbontás c-nél",w:["előjel","h(c)","c-nél","felbont"]},{p:"Előjeles terület fogalma",w:["előjeles"]},{p:"Példa",w:["sgn","példa"]}]}
]);

FORMULAS.push(
{ahead:true,t:"hat",n:"Riemann-összeg, definíció",f:"Sₙ = Σ f(ξᵢ)Δxᵢ;   ∫ₐᵇ f dx = lim Sₙ  (n → ∞, max Δxᵢ → 0)"},
{ahead:true,t:"hat",n:"Tulajdonságok",f:"∫ₐᵃ f = 0 · ∫ₐᵇ f = −∫ᵦᵃ f · ∫ₐᶜ f + ∫꜀ᵇ f = ∫ₐᵇ f · ∫ c·f = c·∫ f · ∫ (f + g) = ∫ f + ∫ g"},
{ahead:true,t:"nl",n:"Terület",f:"f ≥ 0: T = ∫ₐᵇ f · g ≤ 0: T = |∫ₐᵇ g| · előjelváltás c-ben: T = ∫ₐᶜ h + |∫꜀ᵇ h|"},
{ahead:true,t:"nl",n:"Integrálfüggvény, alaptétel",f:"F(x) = ∫ₐˣ f(t) dt;   f folytonos ⇒ F′ = f"},
{ahead:true,t:"nl",n:"Newton–Leibniz",f:"∫ₐᵇ f(x) dx = [Φ(x)]ₐᵇ = Φ(b) − Φ(a)"}
);

COVER["1B"] = {s:"elore",t:["hat"],pts:["Felosztás, Δxᵢ, ξᵢ választása","Integrálközelítő összeg Sₙ = Σ f(ξᵢ)Δxᵢ","Definíció: határérték, n → ∞, max Δxᵢ → 0, Riemann-integrálhatóság","Elégséges feltétel: folytonosság","Korlátos + véges sok szakadás is elég","Példák: (3/2)x; sgn x; nem integrálható függvény"]};
COVER["2B"] = {s:"elore",t:["nl"],pts:["f ≥ 0: terület = integrál","g ≤ 0: abszolút érték","Előjelváltás: felbontás a zérushelynél","Előjeles terület fogalma","Példa: sgn x [−1; 2] (1 vs. 3)"]};
COVER["4B"] = {s:"elore",t:["nl"],pts:["Feltételek: f folytonos, Φ primitív","Állítás: Φ(b) − Φ(a)","Bizonyítás integrálfüggvénnyel (F(a) = 0, Φ = F + C)","Alkalmazás: kiszámítás, terület","Példák"]};
COVER["6B"] = {s:"elore",t:["nl"],pts:["Integrálfüggvény definíciója, D_F","Monotonitás, szakadásnál viselkedés","Alaptétel: f folytonos ⇒ F′ = f","Következmény: F primitív függvény","Példa: f(t) = t/2 → F(x) = x²/4"]};


/* =====================================================================
   ELŐRE: ALKALMAZÁSOK + IMPROPRIUS INTEGRÁL (2. diasor 22–36. dia)
   ===================================================================== */
TOPICS.alk  = "11. Alkalmazások: terület, két görbe, trapézmódszer";
TOPICS.impr = "13. Improprius integrál";

Q = Q.concat([
{id:"a01",ahead:true,type:"card",t:"alk",q:"Példa a diáról: f(x) = x² − 4x a [−2; 3]-on. Határozott integrál és görbe alatti terület?",a:"Φ(x) = x³/3 − 2x². Integrál: Φ(3) − Φ(−2) = (9 − 18) − (−8/3 − 8) = <b>5/3</b>.<br>Terület: f zérushelye 0 (és 4, de az kívül esik). [−2; 0]-n f ≥ 0: 32/3; [0; 3]-on f ≤ 0: |−9| = 9. T = 32/3 + 9 = <b>59/3 ≈ 19,67</b>."},
{id:"a02",ahead:true,type:"card",t:"alk",q:"Két görbe által határolt síkidom területe (tétel)?",a:"f és g folytonos [a; b]-n, f(a) = g(a), f(b) = g(b), a belső pontokban f(x) &gt; g(x). Ekkor a közrezárt síkidom területe:<br>T = ∫ₐᵇ [f(x) − g(x)] dx  (felső mínusz alsó)."},
{id:"a03",ahead:true,type:"card",t:"alk",q:"Hogyan bizonyítjuk a két görbe közti terület képletét?",a:"Eltoljuk a síkidomot az y-tengely mentén d egységgel, hogy teljesen az x-tengely fölé kerüljön (egybevágó síkidom). Ekkor T a felső és az alsó görbe alatti terület különbsége:<br>T = ∫(f + d) − ∫(g + d) = ∫[f + d − (g + d)] = ∫ₐᵇ (f − g) dx."},
{id:"a04",ahead:true,type:"card",t:"alk",q:"Példa a diáról: f(x) = 3x + 1 és g(x) = 3 − x² közti terület?",a:"Metszéspontok: 3x + 1 = 3 − x² ⇒ x² + 3x − 2 = 0 ⇒ x = (−3 ± √17)/2.<br>Közöttük g felül: T = ∫ (3 − x² − 3x − 1) dx = ∫ (−x² − 3x + 2) dx = (√17)³/6 = <b>17√17/6 ≈ 11,68</b>."},
{id:"a05",ahead:true,type:"card",t:"alk",q:"Mi a trapézmódszer ötlete és képlete?",a:"[a; b]-t n egyenlő részre osztjuk, h = (b − a)/n. A görbét az (xᵢ; f(xᵢ)) pontokon átmenő töröttvonallal helyettesítjük, a részintervallumok fölött trapézok keletkeznek: tᵢ = (f(xᵢ₋₁) + f(xᵢ))/2 · h.<br>∫ₐᵇ f dx ≈ (b − a)/n · [½f(x₀) + f(x₁) + … + f(xₙ₋₁) + ½f(xₙ)]"},
{id:"a06",ahead:true,type:"card",t:"alk",q:"Példa a diáról: ∫ cos x dx [0; π/2]-n, n = 8, trapézmódszerrel?",a:"h = π/16, T ≈ (π/16)·[½cos 0 + cos(π/16) + … + cos(7π/16) + ½cos(π/2)] ≈ <b>0,99679</b>.<br>A pontos érték sin(π/2) − sin 0 = 1, a hiba kb. 0,003."},
{id:"am1",ahead:true,type:"mcq",t:"alk",q:"f felül, g alul a [a; b]-n (a végpontokban metszik egymást). A közrezárt terület:",o:["∫ₐᵇ (f − g) dx","∫ₐᵇ (g − f) dx","∫ₐᵇ f dx · ∫ₐᵇ g dx","|∫ₐᵇ f dx| + |∫ₐᵇ g dx|"],a:0,e:"Felső görbe mínusz alsó görbe."},
{id:"am2",ahead:true,type:"mcq",t:"alk",q:"A trapézformulában milyen súllyal szerepelnek a végpontok f(x₀) és f(xₙ)?",o:["½","1","2","¼"],a:0,e:"A belső pontok két trapézhoz is tartoznak (súly 1), a végpontok csak egyhez (súly ½)."},
{id:"am3",ahead:true,type:"mcq",t:"alk",q:"f előjelet vált az intervallumon. Mi az első lépés a terület kiszámításánál?",o:["Megkeresem a zérushelyeket, és ott felbontom az intervallumot","Kiszámolom az integrált, az a terület","Négyzetre emelem f-et","Az intervallum felezőpontjában felbontom"],a:0,e:"A negatív részeknél abszolút értéket kell venni."},
{id:"at1",ahead:true,type:"tf",t:"alk",q:"A trapézmódszerben a görbét töröttvonallal közelítjük.",a:true,e:"Részintervallumonként lineáris interpoláció."},
{id:"at2",ahead:true,type:"tf",t:"alk",q:"x² − 4x határozott integrálja [−2; 3]-on egyenlő a görbe alatti területtel.",a:false,e:"Előjelet vált 0-ban: integrál 5/3, terület 59/3."},
{id:"ao1",ahead:true,type:"open",t:"alk",q:"<b>7B tétel</b>: Két görbe által határolt síkidom területének meghatározása.",
 m:"Tétel: f, g folytonos [a; b]-n, f(a) = g(a), f(b) = g(b), belül f > g ⇒ T = ∫ₐᵇ (f − g) dx. Bizonyítás: d-vel eltolva az x-tengely fölé, T = ∫(f + d) − ∫(g + d) = ∫(f − g). Menet: metszéspontok (f = g egyenlet), melyik van felül, integrálás. Példa: 3x + 1 és 3 − x²: metszéspontok (−3 ± √17)/2, T = 17√17/6 ≈ 11,68.",
 k:[{p:"Feltételek: folytonos, metszéspontok a végpontokban, f > g",w:["folytonos","metsz","f>g"]},{p:"Képlet: ∫(f − g)",w:["f−g","f-g","felső"]},{p:"Bizonyítás eltolással (d)",w:["eltol","+d","d egység"]},{p:"Menet: metszéspontok kiszámítása",w:["metszéspont","egyenlet"]},{p:"Példa",w:["példa","√17","3x+1"]}]},
{id:"ao2",ahead:true,type:"open",t:"alk",q:"<b>8B tétel</b>: Trapézmódszer és összetett trapézmódszer.",
 m:"Cél: ∫ₐᵇ f közelítése, ha a primitív függvény nem ismert vagy bonyolult. [a; b] n egyenlő részre, h = (b − a)/n. A görbét töröttvonallal helyettesítjük (lineáris interpoláció), a trapézok területe tᵢ = (f(xᵢ₋₁) + f(xᵢ))h/2. Összegezve (összetett trapézformula): ∫ ≈ (b − a)/n · [½f(x₀) + f(x₁) + … + f(xₙ₋₁) + ½f(xₙ)]. Nagyobb n pontosabb. Példa: ∫ cos x [0; π/2], n = 8 ≈ 0,99679 (pontos: 1).",
 k:[{p:"Motiváció: közelítő integrálás",w:["közelít","numerikus"]},{p:"Felosztás, h = (b − a)/n",w:["h=","(b-a)/n","egyenlő"]},{p:"Trapéz területe, töröttvonal",w:["trapéz","töröttvonal"]},{p:"Összetett képlet: ½ a végpontokon",w:["½","1/2","f(x0)"]},{p:"Példa / pontosság",w:["példa","cos","pontos"]}]},

{id:"ip1",ahead:true,type:"card",t:"impr",q:"Mikor beszélünk improprius integrálról?",a:"Ha a Riemann-integrál valamelyik feltétele sérül: [a; b] nem véges, vagy f nem korlátos, vagy f nincs mindenhol értelmezve az intervallumon."},
{id:"ip2",ahead:true,type:"card",t:"impr",q:"Végtelen intervallum: ∫ₐ^∞ f(x) dx definíciója?",a:"f értelmezett [a; +∞[-en, bármely [a; β]-n Riemann-integrálható. Ha lim<sub>β→∞</sub> ∫ₐ^β f dx létezik és véges, az improprius integrál <b>konvergens</b>, és ez az értéke. Ha nem létezik vagy nem véges: <b>divergens</b>.<br>Hasonlóan ]−∞; b]-n (α → −∞) és ]−∞; ∞[-en (α → −∞, β → ∞)."},
{id:"ip3",ahead:true,type:"card",t:"impr",q:"Nem korlátos függvény: ∫ₐᵇ f dx, ha f a környezetében nem korlátos?",a:"f értelmezett ]a; b]-n, a környezetében nem korlátos. Ha bármely [a + ε; b]-n integrálható és lim<sub>ε→0</sub> ∫<sub>a+ε</sub>ᵇ f dx létezik és véges: konvergens. Ugyanígy b-nél: lim ∫ₐ<sup>b−ε</sup>.<br>Ha belső pontban nem korlátos: az intervallumot ott két (vagy több) részre bontjuk."},
{id:"ip4",ahead:true,type:"card",t:"impr",q:"Nincs mindenhol értelmezve: hogyan kezeljük?",a:"f [a; b]-n x₁ &lt; … &lt; xₙ kivételével értelmezett és korlátos. Ha g mindenhol értelmezett, és ezeken kívül g = f, valamint g integrálható, akkor ∫ₐᵇ f dx := ∫ₐᵇ g dx.<br>Pl. ∫₁³ (x² − 9)/(x − 3) dx = ∫₁³ (x + 3) dx = 10."},
{id:"ip5",ahead:true,type:"card",t:"impr",q:"A diák improprius példái – konvergens vagy divergens?",a:"∫₅^∞ 1/(4 − x)² dx = [1/(4 − x)] → 0 − (−1) = <b>1</b>, konvergens<br>∫ e<sup>3−4x</sup> dx (−∞-től 1-ig): <b>divergens</b> (−e<sup>3−4x</sup>/4 → ∞)<br>∫ 3/(1 + 5x²) dx (−∞..∞) = (3/√5)·π ≈ <b>4,22</b>, konvergens<br>∫₃⁵ 1/√(x − 3) dx = 2√2 ≈ 2,83, konvergens<br>∫₀⁵ 1/(4x − 20) dx: divergens (ln → −∞) · ∫₋₁² 1/x³ dx: divergens (0-nál)"},
{id:"ip6",ahead:true,type:"card",t:"impr",q:"Hasznos tájékozódás: ∫₁^∞ 1/xᵖ dx és ∫₀¹ 1/xᵖ dx mikor konvergens?",a:"∫₁^∞ 1/xᵖ dx konvergens ⇔ p &gt; 1, értéke 1/(p − 1).<br>∫₀¹ 1/xᵖ dx konvergens ⇔ p &lt; 1, értéke 1/(1 − p).<br>p = 1 mindkettőnél divergens (ln).<br><i>Ez nincs külön a diákon, a definícióból számolható.</i>"},
{id:"im6",ahead:true,type:"mcq",t:"impr",q:"Mikor konvergens az ∫ₐ^∞ f dx improprius integrál?",o:["Ha lim(β→∞) ∫ₐ^β f dx létezik és véges","Ha f(x) → 0, amikor x → ∞","Ha f korlátos","Ha f folytonos"],a:0,e:"A határértéknek léteznie kell, és végesnek kell lennie."},
{id:"im7",ahead:true,type:"mcq",t:"impr",q:"∫₁^∞ 1/x² dx = ?",o:["1 (konvergens)","divergens","2","∞"],a:0,e:"[−1/x]₁^β = −1/β + 1 → 1."},
{id:"im8",ahead:true,type:"mcq",t:"impr",q:"∫₁^∞ 1/x dx:",o:["divergens","1","0","ln 2"],a:0,e:"[ln x]₁^β = ln β → ∞."},
{id:"im9",ahead:true,type:"mcq",t:"impr",q:"∫₋₁² 1/x³ dx esetén mi a teendő?",o:["0-nál két részre bontom; a −1..0 rész divergens, így az egész divergens","Newton–Leibniz-szel közvetlenül számolom","Az eredmény 3/8","Az integrál 0, mert páratlan függvény"],a:0,e:"Belső pontban nem korlátos: felbontás kell."},
{id:"it6",ahead:true,type:"tf",t:"impr",q:"Ha az improprius integrál határértéke végtelen, akkor divergens.",a:true,e:"A konvergenciához a határértéknek léteznie kell és végesnek kell lennie; végtelen határérték ⇒ divergens."},
{id:"it7",ahead:true,type:"tf",t:"impr",q:"∫₁³ (x² − 9)/(x − 3) dx improprius, de kiszámítható: értéke 10.",a:true,e:"g(x) = x + 3 mindenhol egyezik f-fel x = 3 kivételével, ∫₁³ (x + 3) dx = 10."},
{id:"io3",ahead:true,type:"open",t:"impr",q:"<b>3C / 10B tétel</b>: Improprius integrálok, típusaik és konvergenciájuk.",
 m:"Riemann-feltételek: véges intervallum, korlátos és mindenhol értelmezett f. Ha sérül: improprius. 1) Végtelen intervallum: ∫ₐ^∞ f = lim β→∞ ∫ₐ^β f (hasonlóan −∞-ig, ill. mindkét irányban). 2) Nem korlátos f a végpontban: lim ε→0 ∫ₐ₊ε^b, ill. ∫ₐ^(b−ε); belső pontban felbontás. 3) Nem mindenhol értelmezett: g-vel helyettesítés. Konvergens, ha a határérték létezik és véges, különben divergens. Példák: ∫₅^∞ 1/(4 − x)² = 1; ∫₃⁵ 1/√(x − 3) = 2√2; ∫ e^(3−4x) (−∞..1) divergens.",
 k:[{p:"Riemann-feltételek, mikor improprius",w:["riemann","korlátos","véges"]},{p:"Végtelen intervallum: lim β → ∞",w:["β","∞"]},{p:"Nem korlátos: lim ε → 0, felbontás",w:["ε","korlátos"]},{p:"Nem értelmezett pontok: g-vel",w:["értelmez","g("]},{p:"Konvergens / divergens definíciója",w:["konvergens","divergens"]},{p:"Példák",w:["példa","2√2","1/(4−x)"]}]}
]);

MATCH.push({id:"g07",ahead:true,t:"impr",title:"Improprius integrálok",pairs:[["∫₁^∞ 1/x² dx","konvergens, 1"],["∫₁^∞ 1/x dx","divergens"],["∫₅^∞ 1/(4 − x)² dx","konvergens, 1 (a diáról)"],["∫₃⁵ 1/√(x − 3) dx","konvergens, 2√2"],["∫₁³ (x² − 9)/(x − 3) dx","10, g(x) = x + 3-mal"]]});
FORMULAS.push(
{ahead:true,t:"alk",n:"Két görbe közti terület",f:"T = ∫ₐᵇ [f(x) − g(x)] dx  (f felül, a, b a metszéspontok)"},
{ahead:true,t:"alk",n:"Trapézformula",f:"∫ₐᵇ f dx ≈ (b − a)/n · [½f(x₀) + f(x₁) + … + f(xₙ₋₁) + ½f(xₙ)],  h = (b − a)/n"},
{ahead:true,t:"impr",n:"Végtelen határ",f:"∫ₐ^∞ f dx = lim<sub>β→∞</sub> ∫ₐ^β f dx;  ∫₋∞ᵇ f dx = lim<sub>α→−∞</sub> ∫<sub>α</sub>ᵇ f dx"},
{ahead:true,t:"impr",n:"Nem korlátos végpont",f:"∫ₐᵇ f dx = lim<sub>ε→0</sub> ∫<sub>a+ε</sub>ᵇ f dx  (ill. ∫ₐ<sup>b−ε</sup>)"},
{ahead:true,t:"impr",n:"Konvergencia",f:"konvergens ⇔ a határérték létezik és véges; különben divergens"}
);
COVER["7B"] = {s:"elore",t:["alk"],pts:["Tétel feltételei: f, g folytonos, metszéspontok, f > g","Képlet: T = ∫(f − g)","Bizonyítás eltolással","Menet: metszéspontok kiszámítása","Példa: 3x + 1 és 3 − x² → 17√17/6"]};
COVER["8B"] = {s:"elore",t:["alk"],pts:["Motiváció: közelítő integrálás","Felosztás, h = (b − a)/n","Töröttvonal, trapézok területe","Összetett trapézformula (½ a végpontokon)","Példa: ∫ cos x [0; π/2], n = 8"]};
COVER["3C"] = {s:"elore",t:["impr"],pts:["Riemann-feltételek, mikor improprius","Végtelen intervallum (β → ∞, α → −∞)","Nem korlátos függvény (ε → 0, felbontás)","Konvergens és divergens definíciója","Példák a diáról"]};
COVER["10B"] = {s:"elore",t:["impr"],pts:["Végtelen intervallumon","Nem korlátos függvény (végpont, belső pont)","Nem mindenhol értelmezett függvény (g-vel)","Konvergencia definíciója","Példa mindhárom típusra"]};


/* =====================================================================
   ELŐRE: NUMERIKUS INTEGRÁLÁS (nincs a diákon) – forrás: OpenStax Calculus Vol. 2, 3.6
   https://openstax.org/books/calculus-volume-2/pages/3-6-numerical-integration
   ===================================================================== */
TOPICS.num = "12. Téglalap- és Simpson-módszer (forrás: OpenStax)";
Q = Q.concat([
{id:"n01",ahead:true,type:"card",t:"num",q:"Bal, jobb és középponti téglalapmódszer?",a:"[a; b] n egyenlő részre, h = Δx = (b − a)/n, xᵢ = a + i·h.<br>Bal oldali: Lₙ = h·[f(x₀) + f(x₁) + … + f(xₙ₋₁)]<br>Jobb oldali: Rₙ = h·[f(x₁) + f(x₂) + … + f(xₙ)]<br>Középponti: Mₙ = h·[f(m₁) + … + f(mₙ)], mᵢ = (xᵢ₋₁ + xᵢ)/2<br>Ezek speciális Riemann-összegek: ξᵢ a részintervallum bal végpontja, jobb végpontja, ill. felezőpontja (vö. Fgy. 86–88).<br><i>Forrás: OpenStax Calculus Vol. 2, 3.6 (a diákon nincs).</i>"},
{id:"n02",ahead:true,type:"card",t:"num",q:"Mi a kapcsolat a trapézmódszer és a téglalapmódszerek között?",a:"Tₙ = (Lₙ + Rₙ)/2: a trapézformula a bal és a jobb oldali téglalapösszeg átlaga.<br>Tₙ = (h/2)·[f(x₀) + 2f(x₁) + … + 2f(xₙ₋₁) + f(xₙ)]"},
{id:"n03",ahead:true,type:"card",t:"num",q:"Mi a Simpson-módszer (képlet, feltétel)?",a:"n <b>páros</b>, h = (b − a)/n:<br>Sₙ = (h/3)·[f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + 2f(xₙ₋₂) + 4f(xₙ₋₁) + f(xₙ)]<br>Ötlet: két szomszédos részintervallumon a görbét a három ponton átmenő parabolával közelítjük.<br><i>Forrás: OpenStax Calculus Vol. 2, 3.6.</i>"},
{id:"n04",ahead:true,type:"card",t:"num",q:"Hibakorlátok: középponti, trapéz, Simpson?",a:"Középponti: |hiba| ≤ M(b − a)³/(24n²), M = max|f″|<br>Trapéz: |hiba| ≤ M(b − a)³/(12n²), M = max|f″|<br>Simpson: |hiba| ≤ M(b − a)⁵/(180n⁴), M = max|f⁽⁴⁾|<br>Következmény: n duplázásakor a trapéz hibája kb. ¼-ére, a Simpsoné kb. 1/16-ára csökken; harmadfokú polinomra a Simpson pontos."},
{id:"n05",ahead:true,type:"card",t:"num",q:"<b>9B</b>: Hasonlítsd össze a numerikus integrálási módszereket!",a:"Téglalap (bal/jobb): egyszerű, de durva; monoton függvénynél az egyik alá-, a másik fölébecsül.<br>Középponti: a hibakorlátja fele a trapézénak (24n² vs 12n²).<br>Trapéz: töröttvonal, (Lₙ + Rₙ)/2; hibája ~1/n².<br>Simpson: parabolaívek, n páros, hibája ~1/n⁴, általában a legpontosabb azonos n mellett."},
{id:"nm1",ahead:true,type:"mcq",t:"num",q:"Mi a Simpson-módszer feltétele?",o:["n páros","n páratlan","n ≥ 10","f monoton"],a:0,e:"A részintervallumokat párosával fogjuk össze (parabolaívek)."},
{id:"nm2",ahead:true,type:"mcq",t:"num",q:"Milyen súlyokkal szerepelnek a függvényértékek a Simpson-formulában?",o:["1, 4, 2, 4, …, 2, 4, 1 (szorzó h/3)","1, 2, 2, …, 2, 1 (szorzó h/2)","mind 1 (szorzó h)","1, 3, 3, 1 (szorzó h/8)"],a:0,e:"Sₙ = (h/3)[f₀ + 4f₁ + 2f₂ + … + 4fₙ₋₁ + fₙ]."},
{id:"nm3",ahead:true,type:"mcq",t:"num",q:"Melyik módszer hibája csökken 1/n⁴ szerint?",o:["Simpson","trapéz","középponti téglalap","bal oldali téglalap"],a:0,e:"Simpson: M(b − a)⁵/(180n⁴)."},
{id:"nm4",ahead:true,type:"mcq",t:"num",q:"A középponti téglalapmódszerben ξᵢ:",o:["a részintervallum felezőpontja","a bal végpont","a jobb végpont","a maximumhely"],a:0,e:"mᵢ = (xᵢ₋₁ + xᵢ)/2."},
{id:"nt1",ahead:true,type:"tf",t:"num",q:"A trapézformula a bal és jobb oldali téglalapösszeg átlaga.",a:true,e:"Tₙ = (Lₙ + Rₙ)/2."},
{id:"nt2",ahead:true,type:"tf",t:"num",q:"A Simpson-módszer harmadfokú polinomokra pontos értéket ad.",a:true,e:"A hibakorlát f⁽⁴⁾-et tartalmaz, ami harmadfokú polinomnál 0."},
{id:"no1",ahead:true,type:"open",t:"num",q:"<b>5B tétel</b>: Numerikus integrálás: bal oldali, jobb oldali és középponti téglalapmódszer.",
 m:"Cél: ∫ₐᵇ f közelítése, ha a primitív függvény nem ismert. [a; b] n egyenlő részre, h = (b − a)/n. A határozott integrál Riemann-összegéből indulunk: Sₙ = Σ f(ξᵢ)Δxᵢ, a ξᵢ választása adja a módszert. Bal: ξᵢ = xᵢ₋₁, Lₙ = h·Σ f(xᵢ₋₁); jobb: ξᵢ = xᵢ, Rₙ = h·Σ f(xᵢ); középponti: ξᵢ = mᵢ, Mₙ = h·Σ f(mᵢ). Monoton f-nél L és R közrefogja az integrált; Mₙ hibakorlátja M(b − a)³/(24n²). n → ∞ esetén mindegyik az integrálhoz tart. Példa: ∫₀² x² dx, n = 2: L = 1, R = 5, M = 2,5 (pontos: 8/3).",
 k:[{p:"Motiváció, felosztás, h",w:["közelít","h=","(b-a)/n"]},{p:"Kapcsolat a Riemann-összeggel (ξᵢ választása)",w:["riemann","ξ"]},{p:"Bal és jobb oldali képlet",w:["bal","jobb"]},{p:"Középponti képlet",w:["közép","felezőpont"]},{p:"Pontosság / hiba, n → ∞",w:["hiba","pontos","∞"]},{p:"Példa",w:["példa","x2"]}]},
{id:"no2",ahead:true,type:"open",t:"num",q:"<b>9B tétel</b>: Simpson-módszer és a numerikus integrálási módszerek összehasonlítása.",
 m:"Simpson: n páros, Sₙ = (h/3)[f₀ + 4f₁ + 2f₂ + … + 4fₙ₋₁ + fₙ]; két részintervallumon parabolával közelít. Hiba ≤ M(b − a)⁵/(180n⁴) (f⁽⁴⁾). Összehasonlítás: téglalap (bal/jobb) ~1/n, középponti ≤ M(b − a)³/(24n²), trapéz ≤ M(b − a)³/(12n²), Tₙ = (Lₙ + Rₙ)/2; Simpson ~1/n⁴, harmadfokúig pontos. Példa: ∫₀² x² dx, n = 2: T = 3, S = 8/3 (pontos).",
 k:[{p:"Simpson-képlet, n páros",w:["simpson","páros","4f"]},{p:"Parabolaív ötlete",w:["parabola"]},{p:"Hibakorlátok összevetése",w:["hiba","n²","n⁴","n4","n2"]},{p:"Trapéz és téglalapok kapcsolata",w:["trapéz","(l+r)/2","téglalap"]},{p:"Példa",w:["példa","8/3"]}]}
]);
FORMULAS.push(
{ahead:true,t:"num",n:"Téglalapmódszerek",f:"Lₙ = h·Σ f(xᵢ₋₁) · Rₙ = h·Σ f(xᵢ) · Mₙ = h·Σ f(mᵢ),  h = (b − a)/n"},
{ahead:true,t:"num",n:"Simpson (n páros)",f:"Sₙ = (h/3)[f₀ + 4f₁ + 2f₂ + … + 4fₙ₋₁ + fₙ]"},
{ahead:true,t:"num",n:"Hibakorlátok",f:"M: M(b−a)³/(24n²) · T: M(b−a)³/(12n²) · S: M(b−a)⁵/(180n⁴)"}
);
COVER["5B"] = {s:"elore",t:["num"],pts:["Motiváció, felosztás, h = (b − a)/n","Riemann-összeg: ξᵢ választása","Bal, jobb, középponti képlet","Pontosság, hibakorlát, n → ∞","Példa (forrás: OpenStax, a diákon nincs)"]};
COVER["9B"] = {s:"elore",t:["num","alk"],pts:["Simpson-képlet, n páros","Parabolaív ötlete","Hibakorlátok összevetése (1/n, 1/n², 1/n⁴)","Trapéz = (L + R)/2","Példa (forrás: OpenStax, a diákon nincs)"]};

/* =====================================================================
   ELŐRE: DIFFERENCIÁLEGYENLETEK (2. diasor 37–68. dia)
   ===================================================================== */
TOPICS.de1 = "14. DE alapfogalmak, osztályozás, megoldások";
TOPICS.de2 = "15. Elsőrendű differenciálegyenletek";
TOPICS.de3 = "16. Másodrendű differenciálegyenletek";
Q = Q.concat([
{id:"e01",ahead:true,type:"card",t:"de1",q:"Függvényegyenlet, differenciálegyenlet, közönséges és parciális DE?",a:"Függvényegyenlet: az ismeretlen egy függvény.<br>Differenciálegyenlet (DE): függvényegyenlet, amelyben az ismeretlen függvény deriváltja vagy deriváltjai is szerepelnek (lehetnek benne a független változó ismert függvényei és konstansok is).<br>Közönséges DE: az ismeretlen függvény egyváltozós. Parciális DE: többváltozós."},
{id:"e02",ahead:true,type:"card",t:"de1",q:"Hogyan osztályozzuk a DE-ket?",a:"<b>Rendűség</b>: a legmagasabb rendű derivált rendje (elsőrendű, másodrendű, n-edrendű).<br><b>Linearitás</b>: lineáris, ha y és deriváltjai csak első hatványon szerepelnek, és nincs szorzatuk, irracionális vagy transzcendens függvényük; különben nemlineáris.<br><b>Homogenitás</b>: homogén, ha nincs benne csak x-től függő tag, illetve konstans tag; különben inhomogén."},
{id:"e03",ahead:true,type:"card",t:"de1",q:"Osztályozd: y′ + 7xy = cos x · y″x² = −4y′ · y″y − 3x² = 0 · y‴ − 9log₂y = 0 · y′ + y³ − 3eˣ = 2 + 5x",a:"y′ + 7xy = cos x: elsőrendű, lineáris, inhomogén<br>y″x² = −4y′: másodrendű, lineáris, homogén<br>y″y − 3x² = 0: másodrendű, nemlineáris (y″·y), inhomogén<br>y‴ − 9log₂y = 0: harmadrendű, nemlineáris, homogén<br>y′ + y³ − 3eˣ = 2 + 5x: elsőrendű, nemlineáris, inhomogén"},
{id:"e04",ahead:true,type:"card",t:"de1",q:"Általános, partikuláris és szinguláris megoldás?",a:"<b>Általános</b>: az a függvénysereg, amely deriváltjaival együtt azonosan kielégíti a DE-t, és pontosan n független paramétert tartalmaz (n-edrendű DE).<br><b>Partikuláris</b>: kielégíti a DE-t, és legfeljebb n − 1 független paramétert tartalmaz (pl. a kezdeti feltétel kiválaszt egyet).<br><b>Szinguláris</b>: megoldás, de nem eleme az általános megoldás függvényseregének. Teljes megoldás = általános + szinguláris."},
{id:"e05",ahead:true,type:"card",t:"de1",q:"Kezdeti feltétel és peremfeltétel?",a:"Elsőrendű DE: a kezdeti feltétel (pl. y(x₀) = y₀) az egyparaméteres görbeseregből kiválasztja azt, amely átmegy a sík adott pontján.<br>Másodrendű DE: kezdeti feltétel: y(x₀) = y₀ és y′(x₀) = y₁ (érintő meredeksége); peremfeltétel: a görbe két adott ponton megy át, P₁(x₁; y₁), P₂(x₂; y₂).<br>Pl. y′ = 2x: y = x² + C; y(−1) = 3 ⇒ y = x² + 2."},
{id:"e06",ahead:true,type:"card",t:"de2",q:"Elsőrendű DE általános alakja, explicit és implicit alak?",a:"y′ = f(x, y) (explicit), illetve F(x, y, y′) = 0 (implicit).<br>Explicit: az ismeretlen függvényt „magában” látjuk; implicit: valamely függvényét (pl. sin y)."},
{id:"e07",ahead:true,type:"card",t:"de2",q:"Szétválasztható változójú DE megoldása?",a:"Alak: y′ = f(x)·g(y). g(y) ≠ 0 esetén y′/g(y) = f(x), integrálunk x szerint (y′dx = dy):<br>∫ 1/g(y) dy = ∫ f(x) dx ⇒ G(y) = F(x) + C (általános megoldás, egy paraméter).<br>A g(y) = 0 gyökei konstans (esetleg szinguláris) megoldások."},
{id:"e08",ahead:true,type:"card",t:"de2",q:"Példa: y′ − cos x · y = cos x, illetve y(0) = 3",a:"y′ = cos x·(1 + y) ⇒ ∫ dy/(1 + y) = ∫ cos x dx ⇒ ln|1 + y| = sin x + C₁ ⇒ <b>y = C·e<sup>sin x</sup> − 1</b>.<br>y(0) = 3: C − 1 = 3 ⇒ C = 4 ⇒ <b>y = 4e<sup>sin x</sup> − 1</b>."},
{id:"e09",ahead:true,type:"card",t:"de2",q:"Elsőrendű lineáris DE alakja; mikor homogén?",a:"y′ + p(x)·y = q(x). q ≡ 0: homogén; q ≢ 0: inhomogén."},
{id:"e10",ahead:true,type:"card",t:"de2",q:"<b>1C</b>: Elsőrendű lineáris homogén DE megoldása (levezetés)?",a:"y′ + p(x)y = 0 ⇒ y′/y = −p(x) ⇒ ∫ dy/y = −∫ p dx ⇒ ln|y| = −∫ p dx + C₁ = ln|C·e<sup>−∫p dx</sup>|<br><b>y = C·e<sup>−∫p(x)dx</sup></b><br>y = 0 szinguláris megoldás (a diák szerint): megoldás, de a levezetés y ≠ 0 feltevéssel készült.<br>Pl. y′ − tg x·y = 0: ∫(−tg x)dx = ln|cos x| ⇒ y = C/cos x."},
{id:"e11",ahead:true,type:"card",t:"de2",q:"<b>6C</b>: Elsőrendű lineáris inhomogén DE: állandó variálása?",a:"1) Homogén rész: Y = C·e<sup>−∫p dx</sup>.<br>2) Az állandót variáljuk: y = C(x)·e<sup>−∫p dx</sup>, behelyettesítve: C′(x) = q(x)·e<sup>∫p dx</sup> ⇒ C(x) = ∫ q·e<sup>∫p dx</sup> dx + C₂.<br>3) y = [∫ q·e<sup>∫p</sup> dx + C₂]·e<sup>−∫p</sup> = y<sub>p</sub> + Y (partikuláris + homogén általános)."},
{id:"e12",ahead:true,type:"card",t:"de2",q:"Példák: y′ − 2y = e<sup>5x</sup> · y′ + (2/x)y = sin x/x² · xy′ − 3y = x − 3, y(1) = 5/2",a:"y′ − 2y = e<sup>5x</sup>: Y = Ce<sup>2x</sup>, C′ = e<sup>3x</sup> ⇒ <b>y = e<sup>5x</sup>/3 + C₂e<sup>2x</sup></b><br>y′ + (2/x)y = sin x/x²: e<sup>∫p</sup> = x², C′ = sin x ⇒ <b>y = (C₂ − cos x)/x²</b><br>xy′ − 3y = x − 3 ⇒ y′ − (3/x)y = 1 − 3/x: Y = Cx³, C′ = x⁻³ − 3x⁻⁴ ⇒ y = −x/2 + 1 + C₂x³; y(1) = 5/2 ⇒ C₂ = 2 ⇒ <b>y = 2x³ − x/2 + 1</b>"},
{id:"e13",ahead:true,type:"card",t:"de3",q:"<b>7C</b>: Tiszta hiányos másodrendű DE megoldása?",a:"y″ = f(x): kétszeres integrálás.<br>y′ = ∫ f(x)dx + C₁,  y = ∫(∫ f(x)dx)dx + C₁x + C₂<br>Pl. y″ = 1/(1 + x²): y′ = arctg x + C₁, y = x·arctg x − ½ln(1 + x²) + C₁x + C₂."},
{id:"e14",ahead:true,type:"card",t:"de3",q:"Peremérték-példa: y″ = cos 5x, y(0) = 1, y(π/2) = 0",a:"y = −cos 5x/25 + C₁x + C₂. y(0) = −1/25 + C₂ = 1 ⇒ C₂ = 26/25. y(π/2) = 0 + C₁π/2 + 26/25 = 0 ⇒ C₁ = −52/(25π).<br><b>y = −cos 5x/25 − 52x/(25π) + 26/25</b>"},
{id:"e15",ahead:true,type:"card",t:"de3",q:"Függőlegesen v₀ sebességgel feldobott test út-idő függvénye?",a:"y″ = −g (csak nehézségi erő), y(0) = 0, y′(0) = v₀.<br>y′ = −gt + v₀, <b>y = v₀t − gt²/2</b>."},
{id:"e16",ahead:true,type:"card",t:"de3",q:"Homogén másodrendű lineáris állandó együtthatós DE: szuperpozíció és lineáris függetlenség?",a:"y″ + A·y′ + B·y = 0. Ha y₁, y₂ megoldás, akkor C₁y₁ + C₂y₂ is (C₁, C₂ tetszőleges).<br>y₁, y₂ lineárisan független, ha egyetlen intervallumon sem konstansszorosa egyik a másiknak (y₁ ≠ k·y₂).<br>Két lineárisan független partikuláris megoldásból: y = C₁y₁ + C₂y₂ az általános megoldás."},
{id:"e17",ahead:true,type:"card",t:"de3",q:"<b>2C</b>: Honnan jön a karakterisztikus egyenlet?",a:"Partikuláris megoldást y = e<sup>λx</sup> alakban keresünk: y′ = λe<sup>λx</sup>, y″ = λ²e<sup>λx</sup>. Behelyettesítve: e<sup>λx</sup>(λ² + Aλ + B) = 0, és e<sup>λx</sup> ≠ 0, így<br><b>λ² + Aλ + B = 0</b>,  λ₁,₂ = (−A ± √(A² − 4B))/2. A megoldás a diszkriminánstól függ."},
{id:"e18",ahead:true,type:"card",t:"de3",q:"A karakterisztikus egyenlet három esete?",a:"A² − 4B &gt; 0 (két valós gyök): y = C₁e<sup>λ₁x</sup> + C₂e<sup>λ₂x</sup><br>A² − 4B = 0 (kettős gyök λ): y = C₁e<sup>λx</sup> + C₂·x·e<sup>λx</sup><br>A² − 4B &lt; 0 (λ = α ± βi, α = −A/2, β = √(4B − A²)/2): y = e<sup>αx</sup>(C₁cos βx + C₂sin βx)"},
{id:"e19",ahead:true,type:"card",t:"de3",q:"<b>5C</b>: Komplex gyökök esete – figyelem az előjelre!",a:"λ₁,₂ = (−A ± i√(4B − A²))/2, tehát α = <b>−A/2</b>, β = √(4B − A²)/2.<br>y₁ = e<sup>αx</sup>cos βx, y₂ = e<sup>αx</sup>sin βx; y = C₁e<sup>αx</sup>cos βx + C₂e<sup>αx</sup>sin βx.<br>Pl. y″ + 4y′ + 13y = 0: λ = −2 ± 3i ⇒ y = e<sup>−2x</sup>(C₁cos 3x + C₂sin 3x).<br><i>A dián α = A/2 olvasható; a gyökképletből −A/2 következik. Kérdezd meg a tanárt.</i>"},
{id:"e20",ahead:true,type:"card",t:"de3",q:"Példák: y″ + 2y′ − 8y = 0 · 3y″ − 6y′ + 3y = 0, y(0) = 1/e, y(1) = 1 + e",a:"λ² + 2λ − 8 = 0 ⇒ λ = 2, −4: <b>y = C₁e<sup>2x</sup> + C₂e<sup>−4x</sup></b><br>λ² − 2λ + 1 = 0 ⇒ λ = 1 (kettős): y = (C₁ + C₂x)eˣ; y(0) = C₁ = 1/e; y(1) = (1/e + C₂)e = 1 + e ⇒ C₂ = 1 ⇒ <b>y = e<sup>x−1</sup> + x·eˣ</b>"},
{id:"e21",ahead:true,type:"card",t:"de3",q:"<b>9C</b>: Inhomogén másodrendű lineáris DE: a megoldás szerkezete és a próbafüggvény?",a:"y″ + Ay′ + By = f(x): <b>y = Y + y<sub>p</sub></b> (homogén általános + egy partikuláris).<br>Ha f polinom, exponenciális, sin(ax + b)/cos(ax + b), vagy ezek összege, szorzata: y<sub>p</sub>-t ugyanolyan típusú függvényként keressük határozatlan együtthatókkal (próbafüggvény), és behelyettesítéssel határozzuk meg őket.<br>f = x² + 1 → Ax² + Bx + C · 2e<sup>3x</sup> → Ae<sup>3x</sup> · 3cos 2x → A sin 2x + B cos 2x · x·e<sup>5x</sup> → (Ax + B)e<sup>5x</sup>"},
{id:"e22",ahead:true,type:"card",t:"de3",q:"Rezonancia: mi van, ha a próbafüggvény (egy tagja) a homogén egyenlet megoldása?",a:"Megszorozzuk x-szel; ha még mindig megoldás, x²-tel.<br>Pl. y″ + 3y′ − 10y = 3e<sup>−5x</sup>: −5 egyszeres gyök ⇒ y<sub>p</sub> = A·x·e<sup>−5x</sup>, A = −3/7.<br>y″ + 6y′ + 9y = 2e<sup>−3x</sup>: −3 kettős gyök ⇒ y<sub>p</sub> = A·x²·e<sup>−3x</sup>, A = 1.<br><i>A diák ezt csak példán mutatják. Forrás: OpenStax Calculus Vol. 3, 7.2.</i>"},
{id:"e23",ahead:true,type:"card",t:"de3",q:"Példák: y″ + y′ − 6y = 4 (y(0) = 0, y′(0) = 0) · y″ + y′ − 6y = −3x² − 5x · y″ + 3y′ − 10y = 6e<sup>4x</sup>",a:"Y = C₁e<sup>2x</sup> + C₂e<sup>−3x</sup>; y<sub>p</sub> = A, −6A = 4 ⇒ A = −2/3; a kezdeti feltételekből C₁ = 2/5, C₂ = 4/15: <b>y = (2/5)e<sup>2x</sup> + (4/15)e<sup>−3x</sup> − 2/3</b><br>y<sub>p</sub> = Ax² + Bx + C ⇒ A = 1/2, B = 1, C = 1/3: <b>y<sub>p</sub> = x²/2 + x + 1/3</b><br>Y = C₁e<sup>2x</sup> + C₂e<sup>−5x</sup>, y<sub>p</sub> = Ae<sup>4x</sup>: 18A = 6 ⇒ <b>y = Y + e<sup>4x</sup>/3</b>"},
{id:"e24",ahead:true,type:"card",t:"de1",q:"<b>10C</b>: Elsőrendű és másodrendű DE-k összehasonlítása; kezdeti- és peremérték-feladat?",a:"Elsőrendű: általános megoldás egy paraméterrel (C); egy feltétel (y(x₀) = y₀) határozza meg; geometriailag egyparaméteres görbesereg. Típusok: szétválasztható, lineáris (homogén, inhomogén – állandó variálása).<br>Másodrendű: két paraméter (C₁, C₂); két feltétel kell: kezdetiérték (y(x₀), y′(x₀)) vagy peremérték (két pont). Típusok: tiszta hiányos (kétszeres integrálás), állandó együtthatós lineáris (karakterisztikus egyenlet, próbafüggvény)."},
{id:"em1",ahead:true,type:"mcq",t:"de1",q:"y″y − 3x² = 0 osztályozása:",o:["másodrendű, nemlineáris, inhomogén","másodrendű, lineáris, homogén","elsőrendű, nemlineáris, homogén","másodrendű, lineáris, inhomogén"],a:0,e:"y″·y szorzat ⇒ nemlineáris; −3x² csak x-től függő tag ⇒ inhomogén."},
{id:"em2",ahead:true,type:"mcq",t:"de1",q:"Hány független paramétert tartalmaz egy n-edrendű DE általános megoldása?",o:["pontosan n-et","legfeljebb n − 1-et","egyet","n + 1-et"],a:0,e:"A partikuláris legfeljebb n − 1-et."},
{id:"em3",ahead:true,type:"mcq",t:"de2",q:"y′ + p(x)y = 0 általános megoldása:",o:["y = C·e<sup>−∫p(x)dx</sup>","y = C·e<sup>∫p(x)dx</sup>","y = −∫p(x)dx + C","y = C·p(x)"],a:0,e:"ln|y| = −∫p dx + C₁."},
{id:"em4",ahead:true,type:"mcq",t:"de2",q:"Melyik szétválasztható változójú?",o:["y′ = x²·(1 + y²)","y′ = x + y","y′ = sin(xy)","y′ + y² = x"],a:0,e:"f(x)·g(y) alakú: f = x², g = 1 + y²."},
{id:"em5",ahead:true,type:"mcq",t:"de2",q:"Az állandó variálásánál mit teszünk fel?",o:["y = C(x)·e<sup>−∫p dx</sup>","y = C·e<sup>−∫p dx</sup> + x","y = C(x)","C′(x) = 0"],a:0,e:"A homogén megoldás szerkezete marad, a C konstans helyére C(x) kerül."},
{id:"em6",ahead:true,type:"mcq",t:"de3",q:"y″ + 4y′ + 13y = 0 általános megoldása:",o:["e<sup>−2x</sup>(C₁cos 3x + C₂sin 3x)","e<sup>2x</sup>(C₁cos 3x + C₂sin 3x)","C₁e<sup>−2x</sup> + C₂e<sup>3x</sup>","e<sup>3x</sup>(C₁cos 2x + C₂sin 2x)"],a:0,e:"λ² + 4λ + 13 = 0 ⇒ λ = −2 ± 3i."},
{id:"em7",ahead:true,type:"mcq",t:"de3",q:"Kettős gyök (λ) esetén a második lineárisan független megoldás:",o:["x·e<sup>λx</sup>","e<sup>−λx</sup>","λ·e<sup>λx</sup>","e<sup>λx</sup> + 1"],a:0,e:"y₂ = x·e<sup>λx</sup>."},
{id:"em8",ahead:true,type:"mcq",t:"de3",q:"y″ + y′ − 6y = −3x² − 5x esetén a próbafüggvény:",o:["Ax² + Bx + C","Ax² + Bx","Ax²","A·e<sup>x²</sup>"],a:0,e:"Polinomnál minden alacsonyabb fokú tag kell, akkor is, ha f-ből hiányzik."},
{id:"em9",ahead:true,type:"mcq",t:"de1",q:"Másodrendű DE peremérték-feladatánál mit adunk meg?",o:["két pontot, amelyen a görbe átmegy","y(x₀)-t és y′(x₀)-t","csak y(x₀)-t","a görbe területét"],a:0,e:"Kezdetiérték: y(x₀), y′(x₀); peremérték: két pont."},
{id:"et1",ahead:true,type:"tf",t:"de1",q:"A szinguláris megoldás eleme az általános megoldás függvényseregének.",a:false,e:"Nem eleme, de megoldás."},
{id:"et2",ahead:true,type:"tf",t:"de2",q:"Az elsőrendű lineáris inhomogén DE általános megoldása y = Y + y<sub>p</sub>.",a:true,e:"Homogén általános + egy partikuláris."},
{id:"et3",ahead:true,type:"tf",t:"de3",q:"Ha y₁ és y₂ megoldása y″ + Ay′ + By = 0-nak, akkor C₁y₁ + C₂y₂ is az.",a:true,e:"Szuperpozíció (lineáris homogén DE)."},
{id:"et4",ahead:true,type:"tf",t:"de3",q:"A² − 4B &lt; 0 esetén a karakterisztikus egyenletnek két különböző valós gyöke van.",a:false,e:"Két komplex (konjugált) gyöke van."},
{id:"ez1",ahead:true,type:"cloze",t:"de3",q:"y″ + Ay′ + By = 0 karakterisztikus egyenlete: λ² + Aλ + ___ = 0",a:["b"],e:"λ² + Aλ + B = 0."},
{id:"ez2",ahead:true,type:"cloze",t:"de2",q:"Szétválasztható változójú DE alakja: y′ = f(x)·___",a:["g(y)"],e:"y′ = f(x)·g(y)."},
{id:"eo1",ahead:true,type:"open",t:"de2",q:"<b>1C tétel</b>: Elsőrendű lineáris homogén differenciálegyenletek.",
 m:"Alak: y′ + p(x)y = q(x), homogén, ha q ≡ 0. Megoldás szétválasztással: y′/y = −p(x), ∫ dy/y = −∫ p dx, ln|y| = −∫ p dx + C₁ = ln|C·e^(−∫p dx)|, így y = C·e^(−∫p dx). y = 0 szinguláris megoldás. Példa: y′ − tg x·y = 0 ⇒ y = C/cos x. Kezdeti feltétel kiválasztja C-t.",
 k:[{p:"Alak, homogenitás (q ≡ 0)",w:["y′+p","homogén","q≡0","q=0"]},{p:"Szétválasztás, integrálás",w:["szétválaszt","∫","ln|y|"]},{p:"Általános megoldás C·e^(−∫p)",w:["e^(−∫p","ce","−∫p"]},{p:"Szinguláris megoldás y = 0",w:["szinguláris","y=0"]},{p:"Példa",w:["tg","példa","cos"]}]},
{id:"eo2",ahead:true,type:"open",t:"de3",q:"<b>2C tétel</b>: Másodrendű lineáris homogén DE-k karakterisztikus egyenlete.",
 m:"y″ + Ay′ + By = 0. Szuperpozíció: C₁y₁ + C₂y₂ is megoldás; két lineárisan független partikulárisból az általános. Próbálkozás y = e^(λx)-szel: e^(λx)(λ² + Aλ + B) = 0 ⇒ karakterisztikus egyenlet λ² + Aλ + B = 0, λ = (−A ± √(A² − 4B))/2. Esetek: D > 0: C₁e^(λ₁x) + C₂e^(λ₂x); D = 0: (C₁ + C₂x)e^(λx); D < 0: e^(αx)(C₁cos βx + C₂sin βx), α = −A/2. Példa: y″ + 2y′ − 8y = 0 ⇒ C₁e^(2x) + C₂e^(−4x).",
 k:[{p:"Alak, szuperpozíció, lineáris függetlenség",w:["szuperpozíció","független","c1y1"]},{p:"y = e^(λx) behelyettesítése",w:["e^(λx)","eλx","λ"]},{p:"Karakterisztikus egyenlet",w:["karakterisztikus","λ2"]},{p:"Három eset a diszkrimináns szerint",w:["diszkrimináns","kettős","komplex"]},{p:"Példa",w:["példa","−8y","-8y"]}]},
{id:"eo3",ahead:true,type:"open",t:"de2",q:"<b>4C tétel</b>: Szétválasztható változójú differenciálegyenletek.",
 m:"Alak: y′ = f(x)·g(y). g(y) ≠ 0: y′/g(y) = f(x); x szerint integrálva, y′dx = dy: ∫ dy/g(y) = ∫ f(x)dx ⇒ G(y) = F(x) + C (általános megoldás egy paraméterrel). g(y) = 0 gyökei konstans megoldások lehetnek. Példa: y′ − cos x·y = cos x ⇒ y′ = cos x(1 + y) ⇒ y = Ce^(sin x) − 1; y(0) = 3 ⇒ y = 4e^(sin x) − 1.",
 k:[{p:"Alak: f(x)·g(y)",w:["f(x)","g(y)"]},{p:"Szétválasztás (g ≠ 0)",w:["szétválaszt","g(y)≠0","oszt"]},{p:"Integrálás: ∫dy/g = ∫f dx",w:["∫","integrál"]},{p:"Általános megoldás G(y) = F(x) + C",w:["+c","általános"]},{p:"Példa kezdeti feltétellel",w:["sin x","példa","y(0)"]}]},
{id:"eo4",ahead:true,type:"open",t:"de3",q:"<b>5C tétel</b>: Másodrendű lineáris egyenletek komplex gyökök esetén.",
 m:"Karakterisztikus egyenlet λ² + Aλ + B = 0, A² − 4B < 0: λ = (−A ± i√(4B − A²))/2 = α ± βi, α = −A/2, β = √(4B − A²)/2. Két lineárisan független valós megoldás: e^(αx)cos βx, e^(αx)sin βx. Általános: y = e^(αx)(C₁cos βx + C₂sin βx). Példa: y″ + 4y′ + 13y = 0 ⇒ λ = −2 ± 3i ⇒ y = e^(−2x)(C₁cos 3x + C₂sin 3x).",
 k:[{p:"Negatív diszkrimináns, komplex gyökök",w:["komplex","<0","negatív"]},{p:"α és β kiszámítása",w:["α","β"]},{p:"Partikuláris megoldások e^(αx)cos βx, sin βx",w:["cos","sin"]},{p:"Általános megoldás",w:["c1","általános"]},{p:"Példa",w:["13y","példa","3i"]}]},
{id:"eo5",ahead:true,type:"open",t:"de2",q:"<b>6C tétel</b>: Elsőrendű lineáris inhomogén differenciálegyenletek.",
 m:"y′ + p(x)y = q(x), q ≢ 0. 1) Homogén rész: Y = C·e^(−∫p dx). 2) Állandó variálása: y = C(x)e^(−∫p dx); behelyettesítve C′(x) = q(x)e^(∫p dx), C(x) = ∫ q·e^(∫p) dx + C₂. 3) y = [∫ q e^(∫p) dx + C₂]·e^(−∫p) = y_p + Y. Példa: y′ − 2y = e^(5x) ⇒ y = e^(5x)/3 + C₂e^(2x); xy′ − 3y = x − 3, y(1) = 5/2 ⇒ y = 2x³ − x/2 + 1.",
 k:[{p:"Alak, inhomogén",w:["inhomogén","q(x)"]},{p:"Homogén rész megoldása",w:["homogén","y=c"]},{p:"Állandó variálása: C(x)",w:["c(x)","variál"]},{p:"C′ = q·e^(∫p), integrálás",w:["c′","c'"]},{p:"y = y_p + Y",w:["yp","y_p","partikuláris"]},{p:"Példa",w:["e^(5x)","példa"]}]},
{id:"eo6",ahead:true,type:"open",t:"de3",q:"<b>7C tétel</b>: Tiszta hiányos másodrendű differenciálegyenletek.",
 m:"Alak: y″ = f(x). Kétszeres integrálás: y′ = ∫ f dx + C₁, y = ∫(∫ f dx)dx + C₁x + C₂ (két paraméter). Kezdeti feltétel: y(x₀), y′(x₀); peremfeltétel: két pont. Példák: y″ = 1/(1 + x²) ⇒ y = x·arctg x − ½ln(1 + x²) + C₁x + C₂; y″ = cos 5x, y(0) = 1, y(π/2) = 0; feldobott test: y″ = −g ⇒ y = v₀t − gt²/2.",
 k:[{p:"Alak y″ = f(x)",w:["y″=f","y''=f"]},{p:"Kétszeres integrálás",w:["kétszer","integrál"]},{p:"Két paraméter C₁, C₂",w:["c1","c2","két paraméter"]},{p:"Kezdeti / peremfeltétel",w:["kezdeti","perem"]},{p:"Példa",w:["arctg","feldobott","cos 5x","−g"]}]},
{id:"eo7",ahead:true,type:"open",t:"de1",q:"<b>8C tétel</b>: Általános és partikuláris megoldás fogalma.",
 m:"n-edrendű DE általános megoldása: függvénysereg, amely azonosan kielégíti a DE-t, és pontosan n független paramétert tartalmaz. Partikuláris: kielégíti, legfeljebb n − 1 paraméterrel (pl. kezdeti feltétellel kiválasztva). Szinguláris: megoldás, de nem eleme az általános megoldásnak; teljes megoldás = általános + szinguláris. Geometria: elsőrendűnél egyparaméteres görbesereg, a kezdeti feltétel egy pontot ír elő. Példa: y′ = 2x ⇒ y = x² + C; y(−1) = 3 ⇒ y = x² + 2; y′ + py = 0-nál y = 0 szinguláris.",
 k:[{p:"Általános: pontosan n paraméter",w:["általános","n paraméter","független"]},{p:"Partikuláris: ≤ n − 1 paraméter",w:["partikuláris","n−1","n-1"]},{p:"Szinguláris, teljes megoldás",w:["szinguláris","teljes"]},{p:"Kezdeti feltétel, görbesereg",w:["kezdeti","görbesereg"]},{p:"Példa",w:["x2+c","példa","2x"]}]},
{id:"eo8",ahead:true,type:"open",t:"de3",q:"<b>9C tétel</b>: Másodrendű lineáris inhomogén DE-k és a próbafüggvény módszere.",
 m:"y″ + Ay′ + By = f(x). Tétel: y = Y + y_p (homogén általános + egy partikuláris). Y a karakterisztikus egyenletből. y_p próbafüggvénnyel: ha f polinom, exponenciális, sin/cos(ax + b) vagy ezek összege/szorzata, y_p ugyanilyen típusú határozatlan együtthatókkal (polinomnál minden alacsonyabb fokú tag; sin és cos együtt). Rezonancia: ha a próba (egy tagja) megoldja a homogént, x-szel (x²-tel) szorozzuk. Együtthatók behelyettesítéssel. Példa: y″ + 3y′ − 10y = 6e^(4x) ⇒ y_p = e^(4x)/3; 3e^(−5x)-re y_p = −(3/7)x·e^(−5x).",
 k:[{p:"Tétel: y = Y + y_p",w:["y=y+yp","yp","partikuláris"]},{p:"Homogén rész: karakterisztikus egyenlet",w:["karakterisztikus"]},{p:"Próbafüggvény típusai",w:["próbafüggvény","polinom","exponenciális"]},{p:"Rezonancia: x-szel szorzás",w:["rezonancia","x-szel","x·e"]},{p:"Együtthatók behelyettesítéssel; példa",w:["behelyettes","példa","e^(4x)"]}]},
{id:"eo9",ahead:true,type:"open",t:"de1",q:"<b>10C tétel</b>: Elsőrendű és másodrendű DE-k összehasonlítása, kezdeti- és peremérték-feladatok.",
 m:"Elsőrendű: y′ = f(x, y); általános megoldás egy paraméterrel; egy feltétel (y(x₀) = y₀) – kezdetiérték-feladat; típusok: szétválasztható, lineáris homogén (C·e^(−∫p)), inhomogén (állandó variálása). Másodrendű: két paraméter; két feltétel: kezdetiérték (y(x₀) = y₀, y′(x₀) = y₁ – érintő meredeksége) vagy peremérték (két adott pont); típusok: tiszta hiányos (kétszeres integrálás), állandó együtthatós lineáris (karakterisztikus egyenlet, próbafüggvény). Példák: y′ = 2x, y(−1) = 3; y″ = cos 5x, y(0) = 1, y(π/2) = 0.",
 k:[{p:"Paraméterek száma (1 vs 2)",w:["paraméter","c1","c2"]},{p:"Kezdetiérték-feladat",w:["kezdeti"]},{p:"Peremérték-feladat",w:["perem","két pont"]},{p:"Elsőrendű típusok",w:["szétválaszt","lineáris"]},{p:"Másodrendű típusok",w:["hiányos","karakterisztikus","próbafüggvény"]},{p:"Példák",w:["példa","y(0)"]}]}
]);
MATCH.push({id:"g08",ahead:true,t:"de3",title:"Differenciálegyenletek",pairs:[["y′ = f(x)·g(y)","szétválasztható változójú"],["y′ + p(x)y = 0","y = C·e<sup>−∫p dx</sup>"],["y″ = f(x)","kétszeres integrálás"],["A² − 4B = 0","y = (C₁ + C₂x)e<sup>λx</sup>"],["A² − 4B &lt; 0","e<sup>αx</sup>(C₁cos βx + C₂sin βx)"]]});
FORMULAS.push(
{ahead:true,t:"de2",n:"Szétválasztható",f:"y′ = f(x)g(y) ⇒ ∫ dy/g(y) = ∫ f(x) dx"},
{ahead:true,t:"de2",n:"Lineáris homogén",f:"y′ + p(x)y = 0 ⇒ y = C·e<sup>−∫p dx</sup>"},
{ahead:true,t:"de2",n:"Lineáris inhomogén",f:"y = [∫ q·e<sup>∫p dx</sup> dx + C]·e<sup>−∫p dx</sup> = y<sub>p</sub> + Y"},
{ahead:true,t:"de3",n:"Tiszta hiányos",f:"y″ = f(x) ⇒ y = ∫(∫ f dx)dx + C₁x + C₂"},
{ahead:true,t:"de3",n:"Karakterisztikus egyenlet",f:"λ² + Aλ + B = 0, λ = (−A ± √(A² − 4B))/2"},
{ahead:true,t:"de3",n:"Három eset",f:"D &gt; 0: C₁e<sup>λ₁x</sup> + C₂e<sup>λ₂x</sup> · D = 0: (C₁ + C₂x)e<sup>λx</sup> · D &lt; 0: e<sup>αx</sup>(C₁cos βx + C₂sin βx), α = −A/2, β = √(4B − A²)/2"},
{ahead:true,t:"de3",n:"Inhomogén",f:"y = Y + y<sub>p</sub>; próbafüggvény f típusa szerint; rezonancia: ×x (×x²)"}
);
COVER["1C"] = {s:"elore",t:["de2"],pts:["Alak, homogén eset (q ≡ 0)","Szétválasztás és integrálás","y = C·e^(−∫p dx)","y = 0 szinguláris megoldás","Példa: y′ − tg x·y = 0 ⇒ y = C/cos x"]};
COVER["2C"] = {s:"elore",t:["de3"],pts:["Alak, szuperpozíció, lineáris függetlenség","y = e^(λx) próba","Karakterisztikus egyenlet, gyökképlet","Három eset (D > 0, = 0, < 0)","Példa"]};
COVER["4C"] = {s:"elore",t:["de2"],pts:["Alak: y′ = f(x)g(y)","Szétválasztás (g ≠ 0)","Integrálás, G(y) = F(x) + C","Konstans megoldások","Példa: y = Ce^(sin x) − 1, y(0) = 3"]};
COVER["5C"] = {s:"elore",t:["de3"],pts:["Negatív diszkrimináns, komplex gyökök","α = −A/2, β = √(4B − A²)/2","Valós alapmegoldások: e^(αx)cos βx, sin βx","Általános megoldás","Példa: y″ + 4y′ + 13y = 0"]};
COVER["6C"] = {s:"elore",t:["de2"],pts:["Alak, inhomogén","Homogén rész","Állandó variálása, C′ = q·e^(∫p)","y = y_p + Y","Példák a diáról"]};
COVER["7C"] = {s:"elore",t:["de3"],pts:["Alak y″ = f(x)","Kétszeres integrálás, C₁, C₂","Kezdeti- és peremfeltétel","Példák (arctg, cos 5x)","Feldobott test"]};
COVER["8C"] = {s:"elore",t:["de1"],pts:["Általános megoldás: n paraméter","Partikuláris: ≤ n − 1","Szinguláris, teljes megoldás","Kezdeti feltétel geometriai jelentése","Példa y′ = 2x"]};
COVER["9C"] = {s:"elore",t:["de3"],pts:["y = Y + y_p tétel","Homogén rész","Próbafüggvény-táblázat","Rezonancia (OpenStax)","Példák"]};
COVER["10C"] = {s:"elore",t:["de1","de2","de3"],pts:["Paraméterek száma","Kezdetiérték-feladat","Peremérték-feladat","Elsőrendű típusok","Másodrendű típusok","Példák"]};

(function () { var order = ["alap","szem","ert","parc","deriv","irany","grad","prim","itip","hat","nl","alk","num","impr","de1","de2","de3"], T = {};
  order.forEach(function (k) { if (TOPICS[k]) T[k] = TOPICS[k]; }); Object.keys(TOPICS).forEach(function (k) { if (!T[k]) T[k] = TOPICS[k]; }); TOPICS = T; })();
