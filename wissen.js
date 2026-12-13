// Alle Lerninhalte und Gespräche. Frage: [Frage, richtige Antwort, falsch, falsch, falsch, Erklärung]
const WISSEN = {
  // Klein: etwa 2. bis 4. Klasse
  klein: [
    ['Wie heißt die Mehrzahl von „Maus"?', 'Mäuse', 'Mause', 'Mausen', 'Mäusen', 'Aus au wird äu: die Maus, die Mäuse.'],
    ['Welches Wort ist ein Verb, also ein Tunwort?', 'rennen', 'Hund', 'schnell', 'Garten', 'Rennen kann man tun. Deshalb ist es ein Tunwort.'],
    ['Welches Wort ist ein Adjektiv, also ein Wiewort?', 'flauschig', 'Fell', 'bellen', 'Tyson', 'Wie ist das Fell? Flauschig.'],
    ['Welches Wort ist richtig geschrieben?', 'Fahrrad', 'Farrad', 'Fahrad', 'Fahrat', 'Fahr und Rad: beide r bleiben stehen.'],
    ['Welches Wort ist richtig geschrieben?', 'vielleicht', 'vieleicht', 'fielleicht', 'vileicht', 'Viel und leicht zusammen: mit zwei l.'],
    ['Was reimt sich auf „Hund"?', 'rund', 'Hand', 'Pfote', 'Wind', 'Hund und rund klingen hinten gleich.'],
    ['Wie schreibt man Nomen, also Namenwörter?', 'groß', 'klein', 'nur in Rot', 'egal', 'Namenwörter beginnen immer mit einem großen Buchstaben.'],
    ['Was heißt „dog" auf Deutsch?', 'Hund', 'Katze', 'Pferd', 'Ente', 'The dog is called Tyson.'],
    ['Was heißt „Mountain" auf Deutsch?', 'Berg', 'Meer', 'Wald', 'Stadt', 'Davon gibt es in Bayern ganz viele.'],
    ['Was heißt „Haus" auf Englisch?', 'house', 'horse', 'mouse', 'hose', 'House ist das Haus, horse ist das Pferd.'],
    ['Was heißt „yellow" auf Deutsch?', 'gelb', 'grün', 'blau', 'rot', 'Yellow wie die Sonne.'],
    ['Wie viele Bundesländer hat Deutschland?', '16', '10', '12', '20', 'Niedersachsen und Bayern sind zwei davon.'],
    ['In welchem Bundesland liegt Hannover?', 'Niedersachsen', 'Bayern', 'Hessen', 'Hamburg', 'Hannover ist die Landeshauptstadt von Niedersachsen.'],
    ['Wie heißt die Hauptstadt von Bayern?', 'München', 'Nürnberg', 'Augsburg', 'Berlin', 'München liegt an der Isar.'],
    ['Wie heißt der höchste Berg in Deutschland?', 'Zugspitze', 'Brocken', 'Watzmann', 'Deister', 'Die Zugspitze ist 2962 Meter hoch und steht in Bayern.'],
    ['Welches Tier hält Winterschlaf?', 'Igel', 'Reh', 'Fuchs', 'Amsel', 'Igel futtern sich im Herbst rund und schlafen bis zum Frühling.'],
    ['Wie viele Beine hat eine Spinne?', '8', '6', '4', '10', 'Spinnen haben acht Beine, Insekten sechs.'],
    ['Was darf Tyson auf keinen Fall fressen?', 'Schokolade', 'Möhre', 'Hundefutter', 'gekochten Reis', 'Schokolade ist für Hunde giftig, schon in kleinen Mengen.'],
    ['Wie viele Minuten hat eine Stunde?', '60', '100', '30', '24', '60 Minuten sind eine Stunde, 24 Stunden sind ein Tag.'],
    ['Welche Jahreszeit kommt nach dem Herbst?', 'Winter', 'Sommer', 'Frühling', 'Fasching', 'Frühling, Sommer, Herbst, Winter.'],
  ],
  // Groß: etwa 7. bis 9. Klasse
  gross: [
    ['Welcher Satz ist richtig?', 'Ich weiß, dass er kommt.', 'Ich weiß, das er kommt.', 'Ich weis, dass er kommt.', 'Ich weiß dass, er kommt.', 'Kannst du „welches" einsetzen? Dann „das". Sonst „dass".'],
    ['In welchem Fall steht „wegen des Wetters"?', 'Genitiv', 'Dativ', 'Akkusativ', 'Nominativ', 'Wegen wessen? Der Genitiv lebt noch.'],
    ['„Das Auto wird von uns geputzt." Was ist das?', 'Passiv', 'Aktiv', 'Konjunktiv', 'Imperativ', 'Beim Passiv passiert etwas mit dem Subjekt.'],
    ['Welches Stilmittel ist „stark wie ein Bär"?', 'Vergleich', 'Metapher', 'Alliteration', 'Ironie', 'Das Wörtchen „wie" verrät den Vergleich.'],
    ['Wie heißt die Vergangenheit von „to go" im Englischen?', 'went', 'goed', 'gone', 'going', 'Go, went, gone.'],
    ['Was bedeutet „to become"?', 'werden', 'bekommen', 'kommen', 'beginnen', 'Falscher Freund: bekommen heißt „to get".'],
    ['„If I ... rich, I would move to Bavaria."', 'were', 'am', 'will be', 'be', 'If-Satz Typ 2: Vergangenheit im if-Teil. Bei „to be" nimmt man were.'],
    ['Welches Gas brauchen Pflanzen für die Fotosynthese?', 'Kohlendioxid', 'Stickstoff', 'Helium', 'Methan', 'Aus Kohlendioxid, Wasser und Licht werden Zucker und Sauerstoff.'],
    ['Wie lautet die chemische Formel von Wasser?', 'H₂O', 'CO₂', 'O₂', 'NaCl', 'Zwei Wasserstoff-Atome und ein Sauerstoff-Atom.'],
    ['Welche Einheit hat die elektrische Spannung?', 'Volt', 'Watt', 'Ampere', 'Ohm', 'Ampere misst den Strom, Watt die Leistung.'],
    ['Ein Solarmodul hat 450 Watt. Wie viel Leistung haben 10 davon?', '4,5 Kilowatt', '45 Kilowatt', '450 Kilowatt', '0,45 Kilowatt', '10 mal 450 sind 4500 Watt, also 4,5 Kilowatt. Onkel Lars nickt.'],
    ['Wo steckt die meiste Erbinformation einer Zelle?', 'im Zellkern', 'in der Zellwand', 'im Zellplasma', 'in der Vakuole', 'Dort liegt die DNA.'],
    ['In welchem Jahr fiel die Berliner Mauer?', '1989', '1979', '1990', '1961', 'Am 9. November 1989. Die Wiedervereinigung war 1990.'],
    ['Wie heißt der längste Fluss, der durch Bayern fließt?', 'Donau', 'Isar', 'Main', 'Inn', 'Die Donau ist rund 2850 Kilometer lang und mündet ins Schwarze Meer.'],
    ['Wie heißt der größte See, der ganz in Bayern liegt?', 'Chiemsee', 'Tegernsee', 'Bodensee', 'Maschsee', 'Der Chiemsee heißt auch Bayerisches Meer. Der Maschsee liegt in Hannover.'],
    ['Wer baute Schloss Neuschwanstein?', 'König Ludwig II.', 'Otto von Bismarck', 'Kaiser Karl', 'König Ernst August', 'Baubeginn war 1869. Ernst August war König von Hannover.'],
    ['Was ist Gluten?', 'ein Eiweiß im Getreide', 'ein Zucker', 'ein Vitamin', 'ein Fett', 'Es steckt zum Beispiel in Weizen, Dinkel, Roggen und Gerste.'],
    ['Wie viele Saiten hat eine große Konzertharfe?', '47', '24', '88', '12', '47 Saiten und 7 Pedale. 88 Tasten hat das Klavier.'],
    ['Welches Organ filtert das Blut?', 'die Niere', 'die Lunge', 'der Magen', 'das Herz', 'Beide Nieren filtern am Tag rund 180 Liter.'],
    ['Welche Zahl ist eine Primzahl?', '29', '27', '21', '33', '29 ist nur durch 1 und sich selbst teilbar.'],
  ],
  // Bayerisch-Kurs für den Umzug, für beide
  bayern: [
    ['Bayerisch-Kurs: Was ist eine „Semmel"?', 'ein Brötchen', 'ein Hut', 'ein Berg', 'ein Hund', 'In Hannover Brötchen, in Bayern Semmel.'],
    ['Bayerisch-Kurs: Was heißt „Griaß di"?', 'Hallo', 'Tschüss', 'Danke', 'Gute Nacht', 'Wörtlich: Grüß dich.'],
    ['Bayerisch-Kurs: Was heißt „Pfiat di"?', 'Tschüss', 'Hallo', 'Pfui', 'Beeil dich', 'Es kommt von „Behüte dich Gott".'],
    ['Bayerisch-Kurs: Was ist ein „Dirndl"?', 'ein Kleid oder ein Mädchen', 'ein Kuchen', 'eine kleine Tür', 'ein Vogel', 'Beides stimmt: das Trachtenkleid und das Mädchen.'],
    ['Bayerisch-Kurs: Was ist ein „Bua"?', 'ein Junge', 'ein Baum', 'ein Buch', 'ein Bauer', 'Der Bua und das Madl: Junge und Mädchen.'],
    ['Bayerisch-Kurs: Was ist ein „Erdapfel"?', 'eine Kartoffel', 'eine Birne', 'ein Radieschen', 'ein Maulwurf', 'Und die ist von Natur aus glutenfrei.'],
    ['Bayerisch-Kurs: Was heißt „a bisserl"?', 'ein bisschen', 'ein Biss', 'ein Bissen Brot', 'sehr viel', 'A bisserl was geht immer.'],
    ['Bayerisch-Kurs: Was ist ein „Wastl"?', 'ein Spitzname für Sebastian', 'ein Wasserhahn', 'ein Besen', 'eine Wurst', 'Viele Dackel heißen auch so.'],
    ['Bayerisch-Kurs: Was heißt „Passt scho"?', 'Alles in Ordnung', 'Das ist zu klein', 'Pass bloß auf', 'Wo ist der Pass?', 'Das größte Lob in Bayern ist übrigens „Da kannst ned meckern".'],
    ['Bayerisch-Kurs: Was ist eine „Brotzeit"?', 'eine Zwischenmahlzeit', 'eine Backuhr', 'ein Feiertag', 'eine Schulstunde', 'Für Paulina natürlich mit glutenfreiem Brot.'],
  ],
  mathe(gross) {
    const z = (a, b) => Math.floor(zuf(a, b + 1)), kom = x => String(Math.round(x * 100) / 100).replace('.', ','), f = (q, r, w, e) => [q, kom(r), ...misch([...new Set(w.map(kom))].filter(x => x !== kom(r))).slice(0, 3), e]; let q;
    do {
      if (!gross) {
        const a = z(2, 9), b = z(3, 9), k = z(0, 5), x = z(14, 68), y = z(13, 29), p = z(2, 6);
        q = [() => f(`Wie viel ist ${a} · ${b}?`, a * b, [a * b + a, a * b - b, a * b + 1, a * b + 10], `${a} mal die ${b} sind ${a * b}.`), () => f(`Wie viel ist ${x} + ${y}?`, x + y, [x + y + 10, x + y - 10, x + y + 1, x + y - 2], `Erst die Zehner, dann die Einer: ${x + y}.`), () => f(`Wie viel ist ${x + y} − ${y}?`, x, [x + 10, x - 10, x + 2, x - 1], `Probe: ${x} + ${y} = ${x + y}.`), () => f(`Wie viel ist ${a * b} : ${b}?`, a, [a + 1, a - 1, a + 2, b === a ? a + 3 : b], `Denn ${a} · ${b} = ${a * b}.`), () => f(`Tyson frisst ${p} Leckerlis am Tag. Wie viele in einer Woche?`, p * 7, [p * 7 + p, p * 6, p * 5, p * 7 + 7], `Eine Woche hat 7 Tage: ${p} · 7 = ${p * 7}.`), () => f(`Ein Kauknochen kostet ${b} €. Du zahlst mit 20 €. Wie viel bekommst du zurück?`, 20 - b, [20 - b + 1, 20 - b - 1, 10 + b, 20 - b + 10], `20 − ${b} = ${20 - b}.`)][k]();
      } else {
        const k = z(0, 6), a = z(3, 12), x = z(2, 9), b = z(4, 30), p = eins([5, 10, 15, 20, 25, 30, 40]), g = eins([40, 60, 80, 120, 200, 240]), m = z(3, 9), n = z(4, 12);
        q = [() => f(`Löse: ${a}x + ${b} = ${a * x + b}. Wie groß ist x?`, x, [x + 1, x - 1, x + 3, a], `Erst ${b} abziehen, dann durch ${a} teilen: x = ${x}.`), () => f(`Wie viel sind ${p} % von ${g} €?`, p * g / 100, [p * g / 100 + 2, p * g / 50, g - p, p * g / 100 - 1, p * g / 100 + 5], `${g} : 100 · ${p} = ${kom(p * g / 100)}.`), () => f(`Wie viel ist ${-a} − ${-b} ?`.replace(`− ${-b}`, `− (${-b})`), b - a, [-a - b, a + b, a - b, b - a + 2], `Minus und Minus wird Plus: ${-a} + ${b} = ${b - a}.`), () => f(`Ein Garten ist ${m} m breit und ${n} m lang. Wie groß ist die Fläche in m²?`, m * n, [2 * (m + n), m + n, m * n + m, m * n - n], `Breite mal Länge: ${m} · ${n} = ${m * n}. Der Umfang wäre ${2 * (m + n)} m.`), () => f(`Von Hannover nach Bayern sind es rund 600 km. Wie viele Stunden dauert das bei ${eins([100, 120])} km/h?`.replace(/bei (\d+)/, (s, v) => { q = +v; return s; }), 600 / q, [4, 7, 8, 600 / q + 1.5], `Strecke durch Geschwindigkeit: 600 : ${q} = ${600 / q}.`), () => f(`Wie viel ist ${m}² + ${x}?`, m * m + x, [m * 2 + x, m * m - x, m * m + x + 2, (m + x) * 2], `${m} · ${m} = ${m * m}, plus ${x}.`), () => f(`Eine Hundebürste kostet ${g} €, heute ${p} % weniger. Was zahlst du?`, g - p * g / 100, [g - p, p * g / 100, g - p * g / 100 + 4, g + p * g / 100], `${p} % von ${g} sind ${kom(p * g / 100)}. Das ziehst du ab.`)][k]();
      }
    } while (q.length !== 6 || q.slice(1, 5).some(v => v === undefined)); return /€/.test(q[0]) ? q.map((v, i) => i && i < 5 ? v + ' €' : v) : q;
  },
  // Futterwaage: [Text, Gramm]
  futter(gross) {
    const z = (a, b, s = 1) => Math.round(zuf(a, b) / s) * s; if (!gross) { const a = z(40, 150, 5), b = z(20, 60, 5), k = z(0, 3); return [[`Tyson bekommt heute ${a} Gramm.`, a], [`Morgens ${a} Gramm, dazu ${b} Gramm extra. Alles auf einmal bitte!`, a + b], [`Die Hälfte von ${a * 2} Gramm.`, a], [`Eigentlich ${a + b} Gramm. Er hatte aber schon ${b} Gramm.`, a]][k]; }
    const kg = z(12, 40), g = eins([5, 10]), p = eins([10, 20, 25, 50]), m = eins([100, 200, 300, 400]), v = z(5, 24) * 20, c = z(2, 12) * 50, k = z(0, 4); return [[`Tyson wiegt ${kg} kg und bekommt ${g} g je Kilo.`, kg * g], [`${p} % von ${m * 2} Gramm.`, m * 2 * p / 100], [`Drei Viertel von ${v} Gramm.`, v * .75], [`0,${eins([15, 25, 35, 45, 55, 65])} Kilogramm.`, 0], [`${c} Gramm, aber er ist auf Diät: 20 % weniger.`, c * .8]].map(x => x[1] ? x : [x[0], +x[0].match(/0,(\d+)/)[1] * 10])[k];
  },
};
// Küche: [Name, enthält Gluten?, Erklärung, Zutaten für die Großen]
const ESSEN = {
  reis: ['Reis', 0, 'Reis ist von Natur aus glutenfrei.'], kartoffel: ['Kartoffel', 0, 'Kartoffeln sind Gemüse, kein Getreide. Glutenfrei.'], mais: ['Maiskolben', 0, 'Mais ist ein Getreide ohne Gluten.'], ei: ['Ei', 0, 'Eier sind glutenfrei.'], apfel: ['Apfel', 0, 'Obst ist glutenfrei.'], moehre: ['Möhre', 0, 'Gemüse ist glutenfrei. Tyson mag sie auch.'], kaese: ['Käse am Stück', 0, 'Reiner Käse ist glutenfrei.'], fisch: ['Frischer Fisch', 0, 'Pur ist Fisch glutenfrei. Nur die Panade hat Gluten.'], buchweizen: ['Buchweizen', 0, 'Trotz des Namens kein Weizen. Buchweizen ist glutenfrei. Am sichersten mit Siegel.'], hirse: ['Hirse', 0, 'Hirse ist von Natur aus glutenfrei. Kauf sie am besten mit Siegel, weil fremde Körner hineinrutschen können.'],
  brot: ['Weizenbrot', 1, 'Weizen enthält Gluten.'], nudeln: ['Normale Nudeln', 1, 'Normale Nudeln sind aus Hartweizen. Es gibt aber welche aus Mais oder Reis.'], breze: ['Normale Breze', 1, 'Aus Weizenmehl. In Bayern gibt es sie auch glutenfrei.'], keks: ['Butterkeks', 1, 'Da steckt Weizenmehl drin.'], pizza: ['Normale Pizza', 1, 'Der Teig ist aus Weizenmehl.'], schnitzel: ['Paniertes Schnitzel', 1, 'In der Panade stecken Mehl und Brotbrösel.'], couscous: ['Couscous', 1, 'Couscous sieht aus wie Reis, ist aber aus Weizen.'], dinkel: ['Dinkelbrötchen', 1, 'Dinkel ist mit Weizen verwandt und enthält Gluten.'],
  p1: ['Tütensuppe', 1, 'Weizenmehl macht viele Suppen dick.', 'Zutaten: Salz, Weizenmehl, Karotten, Gewürze'], p2: ['Müsliriegel', 1, 'Gerstenmalz enthält Gluten.', 'Zutaten: Nüsse, Honig, Gerstenmalz'], p3: ['Reiswaffel mit Siegel', 0, 'Reiswaffeln werden oft auf denselben Maschinen wie Dinkelwaffeln gemacht. Mit Glutenfrei-Siegel sind sie sicher.', 'Zutaten: Vollkornreis, Meersalz. Mit durchgestrichener Ähre'], p4: ['Sojasauce', 1, 'In vielen Sojasaucen steckt Weizen.', 'Zutaten: Wasser, Sojabohnen, Weizen, Salz'], p5: ['Maischips', 0, 'Mais, Öl, Salz: kein Gluten. Bei Chips mit Geschmack immer genau die Zutaten lesen.', 'Zutaten: Mais, Sonnenblumenöl, Salz'], p6: ['Glutenfreies Brot', 0, 'Reis- und Maismehl statt Weizen.', 'Zutaten: Reismehl, Maisstärke, Wasser, Hefe'],
};
const PILZE = {
  steinpilz: ['Steinpilz', 1], pfifferling: ['Pfifferling', 1], marone: ['Maronenröhrling', 1], parasol: ['Parasol', 1], fliegen: ['Fliegenpilz', 0, 'Giftig! Rot mit weißen Tupfen: Finger weg.'], knolle: ['Knollenblätterpilz', 0, 'Lebensgefährlich! Grünlicher Hut, weiße Lamellen, Knolle unten.'], satan: ['Satansröhrling', 0, 'Giftig! Heller Hut und dicker roter Stiel.'],
};
// Lieder: alle gemeinfrei. [Name, Tempo, Noten, Winter, Harfen-Level, zweite Stimme]. Töne c d e f g a h C, darüber D E F G A H und CC (15 Saiten).
// Zahl danach = Schläge, | = Ende einer Zeile. Winter 1: nur in der Winterzeit. Zweite Stimme: eigene Notenzeile oder Kanon { k: Abstand in Schlägen, n: Stimmen, w: wie oft, o: Saiten höher }.
const TOENE = ['c', 'd', 'e', 'f', 'g', 'a', 'h', 'c'], HZ = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25];
const LIEDER = [
  ['Alle meine Entchen', 96, 'c d e f g2 g2 | a a a a g4 | a a a a g4 | f f f f e2 e2 | g g g g c4', 0, 1],
  ['Hänschen klein', 108, 'g e e2 f d d2 | c d e f g g g2 | g e e2 f d d2 | c e g g c4 | d d d d d e f2 | e e e e e f g2 | g e e2 f d d2 | c e g g c4', 0, 2],
  ['Summ, summ, summ', 132, 'g2 f2 e4 | d e f d c4 | e f g e d e f d | e f g e d e f d | g2 f2 e4 | d e f d c4', 0, 1],
  ['Bruder Jakob', 108, 'c d e c c d e c | e f g2 e f g2 | g.5 a.5 g.5 f.5 e c g.5 a.5 g.5 f.5 e c | c g c2 c g c2', 0, 3],
  ['Fuchs, du hast die Gans gestohlen', 116, 'c d e f g g g g | a f C a g4 | a f C a g4 | g f f f f e e e | e d e d c e g2 | g f f f f e e e | e d e d c4', 0, 3],
  ['Alle Vögel sind schon da', 108, 'c1.5 e.5 g C a C.5 a.5 g2 | f1.5 g.5 e c d2 c2 | g g f f e g.5 e.5 d2 | g g f f e g.5 e.5 d2 | c1.5 e.5 g C a C.5 a.5 g2 | f1.5 g.5 e c d2 c2', 0, 4],
  ['Kuckuck, Kuckuck, ruft’s aus dem Wald', 126, 'g e2 g e2 | d c d c3 | d d e f2 d | e e f g2 e | g2 e g2 e | f e d c3', 0, 1],
  ['Der Kuckuck und der Esel', 120, 'g e g e g f f2 | f d f d f e3 | g.5 f.5 e e e e f f2 | f.5 e.5 d d d d e e2 | c c d e f g1.5 a.5 | g f e e d d c4', 0, 4],
  ['Schlaf, Kindlein, schlaf', 112, 'e2 d d c3 | c.5 e.5 g g f f e3 | e f f d d g g e e | f f d d g g e2 | f2 d d c4', 0, 3],
  ['Häschen in der Grube', 144, 'c d e f g2 g2 | a f C a g4 | a f C a g4 | g f f f f e e2 | e d e d c e g2 | g g C2 g g C2 | g2 g2 c4', 0, 3],
  ['Auf der Mauer, auf der Lauer', 144, 'c c c d e e e e | d c d e c2 c2 | e e e f g g g g | f e f g e2 e2 | g g g g a a a2 | f f f f g g g2 | c c c d e e e e | d c d e c2 c2', 0, 4],
  ['Backe, backe Kuchen', 126, 'g g a a g2 e c | g g a a g2 e2 | g g a a g g e c | g g a a g g e e | g.5 g.5 g e2 g.5 g.5 g e2 | g g e2 g g a a | g g e2 | C2 g f e d c2', 0, 4],
  ['Guten Abend, gut’ Nacht', 92, 'e.5 e.5 g1.5 e.5 e g2 | e.5 g.5 C h1.5 a.5 a g | d.5 e.5 f d d.5 e.5 f2 | d.5 f.5 h.5 a.5 g h C2 | c.5 c.5 C2 a.5 f.5 g2 | e.5 c.5 f g a g2 | c.5 c.5 C2 a.5 f.5 g2 | e.5 c.5 f e d c3', 0, 5],
  ['Weißt du, wie viel Sternlein stehen', 92, 'c.5 d.5 e e f.5 d.5 a.5 g.5 g | e.5 g.5 g.5 f.5 f g.5 f.5 e2 | g.5 e.5 e.5 d.5 d a.5 f.5 f.5 e.5 e | c.5 d.5 e e f.5 d.5 a g | e.5 g.5 g.5 f.5 f g.5 f.5 e3', 0, 5],
  ['Die Vogelhochzeit', 152, 'e g e g e f d f d | e c g e d g2 | g.5 e.5 c c c g.5 e.5 d d d | f.5 d.5 e c d d c3', 0, 5],
  ['Der Mond ist aufgegangen', 100, 'c d c f e d2 | c e e a g f2 | e e e f e d3 | c d c f e d2 | c e e a g f2 | e e e f e d d c3', 0, 2],
  ['Wer hat die schönsten Schäfchen', 112, 'c g g f f e2 d | g g c f e d3 | d f f e e a2 g | f e e d d c3', 0, 2],
  ['Es regnet, es regnet', 160, 'g g2 e g g2 e g | f2 e d e3 | g g2 e g g2 e g | f2 e d c3', 0, 1],
  ['Spannenlanger Hansel', 144, 'c c c d e2 e2 | d d d e c4 | e e e f g2 g2 | f f f g e4 | g g g g a2 a2 | f f f a g4 | c c c d e2 e2 | d d d e c4', 0, 2],
  ['Old MacDonald hat ’ne Farm', 132, 'f f f c d d c2 | a a g g f3 | c f f f c d d c2 | a a g g f3 | c.5 c.5 f f f c.5 c.5 f f f2 | f.5 f.5 f f.5 f.5 f f.5 f.5 f.5 f.5 f f | f f f c d d c2 | a a g g f4', 0, 5],
  ['Mary hat ein kleines Lamm', 126, 'e d c d e e e2 | d d d2 e g g2 | e d c d e e e e | d d e d c4', 0, 1],
  ['London Bridge', 120, 'g1.5 a.5 g f e f g2 | d e f2 e f g2 | g1.5 a.5 g f e f g2 | d2 g2 e c3', 0, 2],
  ['Row, row, row your boat', 84, 'c1.5 c1.5 c d.5 e1.5 | e d.5 e f.5 g3 | C.5 C.5 C.5 g.5 g.5 g.5 e.5 e.5 e.5 c.5 c.5 c.5 | g f.5 e d.5 c3', 0, 4],
  ['Freude, schöner Götterfunken', 116, 'e e f g g f e d | c c d e e1.5 d.5 d2 | e e f g g f e d | c c d e d1.5 c.5 c2', 0, 3],
  ['Lasst uns froh und munter sein', 112, 'g g g.5 a.5 g.5 f.5 e e e2 | f f f.5 g.5 f.5 e.5 d d d2 | c d e f g.5 a.5 g.5 a.5 g2 | C g g.5 a.5 g.5 f.5 e d g2 | C g g.5 a.5 g.5 f.5 e d c2', 1, 5],
  ['Schneeflöckchen, Weißröckchen', 104, 'e.5 f.5 g g a d d | d.5 e.5 f f g e2 | e.5 f.5 g g C h a g.5 f.5 | e f d c3', 1, 4],
  ['Alle Jahre wieder', 96, 'g1.5 a.5 g f e2 d2 | c d.5 e.5 f e d4 | e g a g C2 h a | g f.5 e.5 f g e4', 1, 3],
  ['Ihr Kinderlein, kommet', 152, 'g g2 e g g2 e g | f2 d f e3 | g g2 e g g2 e g | f2 d f e3 | e d2 d d f2 f f | e2 e e a3 | a g2 g g C2 g e | f2 d d c3', 1, 4],
  ['Jingle Bells', 126, 'e e e2 e e e2 | e g c d e4 | f f f f f e e e | e d d e d2 g2 | e e e2 e e e2 | e g c d e4 | f f f f f e e e | g g f d c4', 1, 3],
  ['Morgen kommt der Weihnachtsmann', 108, 'c c g g a a g2 | f f e e d d c2 | g g f f e e d2 | g g f f e e d2 | c c g g a a g2 | f f e e d d c2', 1, 2],
  // Ab Level 5: aus den Notensätzen der Wikipedia übertragen (Quelle jeweils dahinter), in die Tonart der Harfe versetzt. Ab Level 6 auch obere Saiten C bis H und CC.
  ['Heidenröslein', 100, 'e e.5 g.75 f.25 e.5 d d.5 d1.5 | e e.5 f.5 g.5 a.5 a1.5 g1.5 | g f.5 e e.5 e d.5 c1.5 | c c.5 c.5 d.5 e.5 f e.5 d1.5 | e e.5 g.75 f.25 e.5 e1.5 d1.5 | e g.5 a a.5 g.5 a.5 h.5 C1.5 C | a.5 g e.5 d.75 e.25 d.5 c1.5', 0, 5], // H. Werner 1829, de.wikipedia „Heidenröslein“, D-Dur nach C-Dur
  ['O wie wohl ist mir am Abend', 144, 'c2 d e2 c f2 e e d c f2 e e d c | e2 f g2 e a2 g g f e a2 g g f e | c3 c3 c3 c3 c3 c3', 0, 5], // Kanon, Volkslied aus dem 19. Jh., ältester Nachweis 1812 bei K. F. Schulz († 1850), ihm zugeschrieben, aber nicht gesichert; de.wikipedia
  ['Ode an die Freude – ganz', 116, 'h h C D D C h a g g a h h1.5 a.5 a2 | h h C D D C h a g g a h a1.5 g.5 g2 | a a h g a h.5 C.5 h g a h.5 C.5 h a g a d h2 | h C D D C h a g g a h a1.5 g.5 g2', 0, 6], // Beethoven 1824, en.wikipedia „Ode to Joy“ (G-Dur)
  ['Die Gedanken sind frei', 132, 'g.5 g.5 C C E.5 C.5 g2 g f d g e c | g C C E.5 C.5 g2 g f d g e c | C h D D C E E h D D C E | C a a C.5 a.5 g2 g.5 E.5 E.5 D.5 C h C2', 0, 6], // Volkslied um 1800, de.wikipedia
  ['Im Märzen der Bauer', 132, 'g C C E D D F h h D C2 | g C C E D D F h h D C2 | G D D G E E G F F G E2 | g C C E D D F h h D C2', 0, 6], // Volkslied, de.wikipedia, B-Dur nach C-Dur
  ['Stille Nacht', 78, 'g.75 a.25 g.5 e1.5 g.75 a.25 g.5 e1.5 | D D.5 h1.5 C C.5 g1.5 | a a.5 C.75 h.25 a.5 g.75 a.25 g.5 e1.5 | a a.5 C.75 h.25 a.5 g.75 a.25 g.5 e1.5 | D D.5 F.75 D.25 h.5 C1.5 E1.5 | C.75 g.25 e.5 g.75 f.25 d.5 c3', 1, 6], // F. X. Gruber 1818, gängige Singweise (Wikipedia zeigt die Urfassung, Takt 3 und 9 etwas anders)
  ['Kein schöner Land', 90, 'g.5 g.5 g.5 C E D.5 C.5 D1.5 | g.5 g.5 g.5 C E D.5 C.5 D1.5 | E.5 C.5 D.5 E.5 G.5 F.5 E.5 D.5 C.5 D.5 F.5 E.5 D.5 C.5 D.5 E1.5 | E.5 C.5 D.5 E.5 G.5 F.5 E.5 D.5 C.5 D.5 F.5 E.5 D.5 C.5 h.5 C1.5', 0, 7], // A. W. v. Zuccalmaglio 1840, de.wikipedia, A-Dur nach C-Dur
  ['Hejo, spann den Wagen an', 108, 'a2 g2 a.5 a.5 a.5 a.5 e2 | a a h h C.5 C.5 C.5 C.5 h2 | E.5 E.5 E.5 E.5 E E E.5 E.5 E.5 E.5 E.5 D.5 C.5 h.5', 0, 7], // Kanon, Melodie seit dem 16. Jh., de.wikipedia, g-Moll nach a-Moll
  ['O wie wohl – Kanon zu zweit', 144, 'c2 d e2 c f2 e e d c f2 e e d c | e2 f g2 e a2 g g f e a2 g g f e | c3 c3 c3 c3 c3 c3', 0, 7, { k: 18, n: 2, w: 2 }],
  ['C-a-f-f-e-e', 120, 'G E C C h h h D h C.5 h.5 C.5 D.5 C | E.5 E.5 G.5 G.5 E.5 E.5 F.5 E.5 F.5 G.5 F D.5 D.5 F.5 F.5 D.5 D.5 E.5 D.5 E.5 F.5 E | C C C D D D g g G G g C', 0, 7], // Kanon von C. G. Hering († 1853), vor 1846; de.wikipedia „C-a-f-f-e-e“, F-Dur nach C-Dur (Notensatz schreibt b, gemeint ist das b der F-Dur-Tonart)
  ['Es tönen die Lieder', 150, 'g C C C D g g D D D E C | G G E.5 G.5 E.5 G.5 F D F F D.5 F.5 D.5 F.5 E2 | G CC.5 H.5 A.5 G.5 F.5 E.5 G F D h.5 C.5 D.5 E.5 F.5 D.5 C2', 0, 8], // Kanon, überliefert, de.wikipedia, F-Dur nach C-Dur
  ['Bruder Jakob – Kanon zu zweit', 108, 'c d e c c d e c | e f g2 e f g2 | g.5 a.5 g.5 f.5 e c g.5 a.5 g.5 f.5 e c | c g c2 c g c2', 0, 8, { k: 8, n: 2, w: 2, o: 7 }], // zweite Stimme eine Oktave höher
  ['Kein schöner Land – zweistimmig', 90, 'g.5 g.5 g.5 C E D.5 C.5 D1.5 | g.5 g.5 g.5 C E D.5 C.5 D1.5 | E.5 C.5 D.5 E.5 G.5 F.5 E.5 D.5 C.5 D.5 F.5 E.5 D.5 C.5 D.5 E1.5 | E.5 C.5 D.5 E.5 G.5 F.5 E.5 D.5 C.5 D.5 F.5 E.5 D.5 C.5 h.5 C1.5', 0, 8, 'g.5 g.5 g.5 e C h.5 a.5 h1.5 | g.5 g.5 g.5 e C h.5 a.5 h1.5 | C.5 C.5 h.5 C.5 E.5 D.5 C.5 h.5 C.5 h.5 D.5 C.5 h.5 C.5 h.5 g1.5 | C.5 C.5 h.5 C.5 E.5 D.5 C.5 h.5 C.5 h.5 D.5 C.5 h.5 C.5 g.5 e1.5'], // Unterstimme ebenfalls aus de.wikipedia
  ['Menuett in G', 126, 'G C.5 D.5 E.5 F.5 G C C A F.5 G.5 A.5 H.5 CC C C | F G.5 F.5 E.5 D.5 E F.5 E.5 D.5 C.5 h C.5 D.5 E.5 C.5 D3 | G C.5 D.5 E.5 F.5 G C C A F.5 G.5 A.5 H.5 CC C C | F G.5 F.5 E.5 D.5 E F.5 E.5 D.5 C.5 D E.5 D.5 C.5 h.5 C3', 0, 9], // C. Petzold um 1725, Takt 1–8 aus en.wikipedia „Minuets in G major and G minor“, Takt 9–16 Wiederholung mit Schluss, G-Dur nach C-Dur
  ['Hejo – Kanon zu zweit', 108, 'a2 g2 a.5 a.5 a.5 a.5 e2 | a a h h C.5 C.5 C.5 C.5 h2 | E.5 E.5 E.5 E.5 E E E.5 E.5 E.5 E.5 E.5 D.5 C.5 h.5', 0, 9, { k: 8, n: 2, w: 4 }],
  ['C-a-f-f-e-e – Kanon zu zweit', 120, 'G E C C h h h D h C.5 h.5 C.5 D.5 C | E.5 E.5 G.5 G.5 E.5 E.5 F.5 E.5 F.5 G.5 F D.5 D.5 F.5 F.5 D.5 D.5 E.5 D.5 E.5 F.5 E | C C C D D D g g G G g C', 0, 9, { k: 12, n: 2, w: 3 }],
  ['Es tönen die Lieder – Kanon zu zweit', 150, 'g C C C D g g D D D E C | G G E.5 G.5 E.5 G.5 F D F F D.5 F.5 D.5 F.5 E2 | G CC.5 H.5 A.5 G.5 F.5 E.5 G F D h.5 C.5 D.5 E.5 F.5 D.5 C2', 0, 10, { k: 12, n: 2, w: 3 }],
  ['O wie wohl – Kanon zu dritt', 144, 'c2 d e2 c f2 e e d c f2 e e d c | e2 f g2 e a2 g g f e a2 g g f e | c3 c3 c3 c3 c3 c3', 0, 10, { k: 18, n: 3, w: 2 }],
  ['Es tönen die Lieder + C-a-f-f-e-e', 140, 'g C C C D g g D D D E C | G G E.5 G.5 E.5 G.5 F D F F D.5 F.5 D.5 F.5 E2 | G CC.5 H.5 A.5 G.5 F.5 E.5 G F D h.5 C.5 D.5 E.5 F.5 D.5 C2 | g C C C D g g D D D E C | G G E.5 G.5 E.5 G.5 F D F F D.5 F.5 D.5 F.5 E2 | G CC.5 H.5 A.5 G.5 F.5 E.5 G F D h.5 C.5 D.5 E.5 F.5 D.5 C2', 0, 10, 'p1 G E C C h h h D h C.5 h.5 C.5 D.5 C | E.5 E.5 G.5 G.5 E.5 E.5 F.5 E.5 F.5 G.5 F D.5 D.5 F.5 F.5 D.5 D.5 E.5 D.5 E.5 F.5 E | C C C D D D g g G G g C | G E C C h h h D h C.5 h.5 C.5 D.5 C | E.5 E.5 G.5 G.5 E.5 E.5 F.5 E.5 F.5 G.5 F D.5 D.5 F.5 F.5 D.5 D.5 E.5 D.5 E.5 F.5 E | C C C D D D g g G G g C'], // zwei verschiedene Lieder zugleich (Quodlibet, laut de.wikipedia „Himmel und Erde müssen vergehn“ zusammen singbar); C-a-f-f-e-e setzt nach dem Auftakt ein, beide zweimal
];
// Anrufe von Onkel Lars. ab = Gesamtfortschritt in Prozent. a = [Antwort, Reaktion, Punkte 0 bis 2]
const ANRUFE = [
  { ab: 0, z: [['Servus, hier ist der Onkel Lars! Und, wollt ihr immer noch raus aus Hannover?', [['Ja! Wir wollen zu dir nach Bayern!', 'Das wollte ich hören!', 2], ['Wer ist da?', 'Dein Lieblingsonkel natürlich!', 1], ['Nur wenn es dort Kuchen gibt.', 'Den besten! Auch glutenfrei für Paulina.', 2]]], ['Platz ist genug. Aber eure Schrottkiste braucht erst Räder, Motor und Lenkrad. Und daheim muss alles laufen. Schafft ihr das?', [['Klar, wir sind ein Team!', 'Genau so packt man das an. Und Tyson hilft beim Schrauben.', 2], ['Können wir auch direkt fahren?', 'Ha! Ohne Räder? Netter Versuch.', 1]]]], m: ['Streichle Tyson einmal so richtig durch.', s => (s.n.streicheln || 0) >= 1, 40] },
  { ab: 6, z: [['Na, wie geht es meinem Tyson?', [['Er wedelt schon, wenn er uns sieht!', 'Dann mag er euch. Das merkt ein Hund sich.', 2], ['Er schläft gerade.', 'Auch wichtig. Hunde schlafen viele Stunden am Tag.', 1]]], ['Eine Frage für Hundeprofis: Was ist für Hunde giftig?', [['Schokolade und Weintrauben', 'Perfekt. Beides kommt nie in den Napf.', 2], ['Möhren', 'Nein, die sind gesund. Schokolade und Weintrauben sind gefährlich!', 0], ['Gekochter Reis', 'Der ist sogar gut bei Bauchweh. Gefährlich sind Schokolade und Weintrauben.', 0]]]], m: ['Kauf im Laden die Waage mit Anzeige für Tysons Futter.', s => s.lv.fuettern >= 1, 60] },
  { ab: 14, z: [['Eure Mama sagt, die Zimmer sehen aus wie nach einem Sturm?', [['Das war Tyson!', 'Der arme Hund. Immer ist er schuld.', 1], ['Wir räumen heute noch auf.', 'Stark. In Bayern habt ihr dann auch jede ein eigenes Zimmer.', 2]]], ['Was machst du zuerst, wenn alles voll liegt?', [['Erst aufheben, dann saugen', 'Schlau. Sonst ist die Socke im Staubsauger.', 2], ['Alles unters Bett schieben', 'Das kenne ich. Mama findet das immer.', 0]]]], m: ['Bring die Zimmer auf 30 %.', s => s.p.zimmer >= 30, 80] },
  { ab: 24, z: [['Ich baue ja Solaranlagen. Weißt du, was die aus Sonnenlicht machen?', [['Strom', 'Richtig. Damit laufen Licht, Herd und sogar Autos.', 2], ['Wind', 'Nein, Strom. Wind macht das Windrad nutzbar.', 0], ['Sonnencreme', 'Die brauchst du in den Bergen auch! Aber es ist Strom.', 1]]], ['Und wo muss die Anlage am besten hinschauen?', [['Nach Süden', 'Sehr gut! Dort steht mittags die Sonne.', 2], ['Nach Norden', 'Da scheint die Sonne bei uns kaum hin. Süden ist am besten.', 0]]]], m: ['Hol in der Schule 30 %.', s => s.p.schule >= 30, 90] },
  { ab: 34, z: [['Habt ihr heute schon Hockey gespielt? Wir haben hier auch Vereine!', [['Ich schieße jeden Ball rein!', 'Dann brauchen wir euch im Team.', 2], ['Der Torwart hält so viel.', 'Schau, wo er gerade nicht steht. Dann genau dorthin.', 2]]], ['Was ist wichtiger, Talent oder Üben?', [['Üben', 'Genau. Talent ohne Üben bleibt auf der Bank sitzen.', 2], ['Talent', 'Es hilft. Aber wer übt, überholt am Ende fast alle.', 1]]]], m: ['Bring Hockey auf 45 %.', s => s.p.hockey >= 45, 110] },
  { ab: 45, z: [['Bayerisch-Test! Der Bäcker sagt „Griaß di". Was sagst du?', [['Griaß di! Eine Semmel bitte.', 'Du bist ja schon fast von hier!', 2], ['Moin!', 'Da fällt dem Bäcker die Breze runter. Sag lieber „Griaß di".', 1], ['Pfiat di!', 'Das heißt Tschüss. Dann gehst du ohne Semmel heim.', 0]]], ['Und worauf achten wir beim Bäcker für Paulina?', [['Dass es glutenfrei ist und nichts krümelt', 'Genau. Schon Krümel vom normalen Brot sind zu viel.', 2], ['Dass es viel Zucker hat', 'Nein, dass es glutenfrei ist. Auch ohne fremde Krümel.', 0]]]], m: ['Bring die Küche auf 55 %.', s => s.p.kueche >= 55, 140] },
  { ab: 56, z: [['Ich habe Nachbarn eingeladen. Könnt ihr dann etwas auf der Harfe vorspielen?', [['Wir üben schon ein Lied!', 'Da hole ich gleich die guten Stühle raus.', 2], ['Nur wenn du dazu singst.', 'Das willst du nicht. Aber gut, abgemacht!', 2]]], ['Was machst du, wenn du beim Vorspielen einen Fehler machst?', [['Einfach weiterspielen', 'So machen es die Profis. Die meisten merken es nicht.', 2], ['Wegrennen', 'Bloß nicht! Weiterspielen. Das merkt kaum jemand.', 0]]]], m: ['Bring die Harfe auf 60 %.', s => s.p.harfe >= 60, 170] },
  { ab: 68, z: [['Ich war heute auf dem Berg. Was nimmt man zum Wandern mit?', [['Wasser, Jacke und gute Schuhe', 'Perfekt gepackt. Das Wetter dreht in den Bergen schnell.', 2], ['Flipflops und Cola', 'Oje. Feste Schuhe, Wasser und eine Jacke!', 0]]], ['Und wenn ein Gewitter kommt?', [['Schnell runter vom Gipfel', 'Richtig. Weg von Gipfeln und einzelnen Bäumen.', 2], ['Unter den größten Baum', 'Auf keinen Fall! Dort schlägt der Blitz gern ein.', 0]]]], m: ['Mach Tyson zu 75 % glücklich.', s => tysonP(s) >= 75, 220] },
  { ab: 80, z: [['Bei uns gibt es viele schöne Seen. Worauf achtest du, bevor du reinspringst?', [['Dass es tief genug und frei ist', 'Genau. Erst schauen, dann springen.', 2], ['Dass alle zuschauen', 'Ha! Erst mal schauen, ob es tief genug ist.', 1]]], ['Ich streiche gerade eure Zimmer. Welche Farbe soll es werden?', [['Türkis wie ein Bergsee', 'Schön. Der Eimer steht schon da.', 2], ['Sonnengelb', 'Passt zu meinem Beruf!', 2], ['Regenbogen', 'Da brauche ich mehr Pinsel. Aber gut!', 2]]], ['Was macht ihr, wenn ihr eure Freunde in Hannover vermisst?', [['Anrufen und in den Ferien einladen', 'Genau. Echte Freunde bleiben. Und hier ist Platz für alle.', 2], ['Weiß ich noch nicht', 'Das ist völlig in Ordnung. Wir finden zusammen etwas.', 2]]]], m: ['Hol das Schwimmabzeichen in Silber.', s => s.p.schwimmen >= 75, 280] },
  { ab: 92, z: [['Die Betten in Weyarn sind bezogen! Sitzt du?', [['Ich hüpfe!', 'Ich auch! Vorsicht, Lampe.', 2], ['Tyson hüpft!', 'Dann hat er es verstanden.', 2]]], ['Letzte Frage: Wer darf vorne sitzen?', [['Tyson', 'Er muss hinten gesichert mitfahren. Aber die beste Aussicht kriegt er.', 1], ['Mama, die fährt ja', 'Gutes Argument.', 2]]]], m: ['Bring alles auf 100 %. Dann kommt das letzte Stück!', s => fertigP(s) >= 99.9, 400] },
];
