// Lehrplan-Fragen für Niedersachsen: Grundschule Klasse 1–4, Gymnasium Klasse 5–10. Erzeugt mit node test/lehrplan-bauen.js aus test/lehrplan-roh.json.
// Alle Fragen sind selbst formuliert (keine Schulbuchaufgaben). 3415 Fragen.
//
// Quellen (Kerncurricula Niedersachsen, Niedersächsischer Bildungsserver: https://cuvo.nibis.de und https://www.nibis.de):
// - KC Mathematik Grundschule (Fassung 2025, gelesen als Anhörfassung 24.10.2024): https://www.mk.niedersachsen.de/download/211766/KC_Mathematik_fuer_die_Grundschule.pdf
// - KC Deutsch Grundschule (Fassung 2025, Landtagsdrucksache 19/7062): https://www.landtag-niedersachsen.de/Drucksachen/Drucksachen_19_07500/07001-07500/19-07062.pdf
// - KC Sachunterricht Grundschule (2017, gelesen als Anhörungsfassung 2016): über https://cuvo.nibis.de
// - KC Englisch Grundschule Klasse 3–4 (2018, Landtagsdrucksache 18/865): über https://cuvo.nibis.de
// - KC Mathematik Gymnasium 5–10: https://cuvo.nibis.de/index.php?p=download&upload=63
// - KC Deutsch Gymnasium 5–10: https://cuvo.nibis.de/index.php?p=download&upload=186
// - KC Englisch Gymnasium 5–10: https://cuvo.nibis.de/index.php?p=download&upload=139 (neues KC Englisch Sek I 2026: upload=799)
// - KC Naturwissenschaften Gymnasium 5–10 (Biologie, Physik, Chemie): https://cuvo.nibis.de/index.php?p=download&upload=18
// - KC Erdkunde Gymnasium 5–10: https://cuvo.nibis.de/index.php?p=download&upload=61
// - KC Geschichte Gymnasium 5–10: https://cuvo.nibis.de/index.php?p=download&upload=62
// - KC Politik-Wirtschaft Gymnasium 8–10: https://cuvo.nibis.de/index.php?p=download&upload=65
// ANNAHME: Die Kerncurricula geben meist nur Doppeljahrgänge vor (1/2, 3/4, 5/6, 7/8, 9/10). Die Verteilung auf Klasse und Halbjahr
// und die Reihenfolge der Themen im Halbjahr folgen der üblichen Schulbuch-Reihenfolge bzw. den Beispiel-Themenfolgen der KCs.
// Jede Schule legt das in ihrem Schulcurriculum selbst fest, darum kann es im echten Unterricht etwas abweichen.
//
// Aufbau: "@Klasse.Halbjahr Fach" beginnt einen Block, "#Thema" ein Thema (in Unterrichtsreihenfolge),
// danach Fragen im gewohnten Zeilenformat: Frage|richtig|falsch|falsch|falsch|Erklärung
const LEHRPLAN = `
@1.1 Mathematik
#Zählen und Mengen bis 10
Wie viele Finger hast du an einer Hand?|5|4|6|10|Zähl einfach nach: Daumen und vier Finger sind zusammen 5.
Wie viele Beine hat eine Katze?|4|2|3|6|Eine Katze läuft auf 4 Beinen.
Wie viele Punkte zeigt ein normaler Spielwürfel höchstens?|6|5|8|10|Ein normaler Würfel hat 1 bis 6 Punkte. 6 ist die höchste Zahl.
Du siehst 5 Punkte und noch 2 Punkte. Wie viele sind es?|7|6|8|9|5 und 2 sind zusammen 7. Die Fünf siehst du auf einen Blick.
#Lage im Raum
Der Ball liegt unter dem Tisch. Wo ist der Tisch?|über dem Ball|unter dem Ball|neben dem Ball|hinter dem Ball|Liegt der Ball unten, dann ist der Tisch oben, also über dem Ball.
Anna steht zwischen Tom und Lea. Wer steht in der Mitte?|Anna|Tom|Lea|keiner|Zwischen heißt in der Mitte. Also steht Anna in der Mitte.
Die Mütze sitzt auf dem Kopf. Wo ist sie?|oben|unten|hinten|links|Der Kopf ist oben am Körper. Die Mütze ist also oben.
#Zahlen bis 10 ordnen
Welche Zahl kommt nach 6?|7|5|8|9|Der Nachfolger ist immer 1 mehr. 6 und 1 sind 7.
Welche Zahl kommt vor 9?|8|10|7|6|Der Vorgänger ist immer 1 weniger. Vor 9 kommt 8.
Welche Zahl ist am größten: 3, 8, 5 oder 1?|8|3|5|1|Beim Zählen kommt 8 zuletzt. Darum ist 8 am größten.
#Zahlen zerlegen bis 10
10 sind 7 und ...?|3|2|4|5|7 und 3 sind zusammen 10. Diese Zerlegung der 10 lohnt sich zu merken.
6 sind 4 und ...?|2|1|3|4|4 und 2 sind zusammen 6.
Welche zwei Zahlen ergeben zusammen 10?|6 und 4|5 und 4|6 und 3|7 und 2|6 und 4 sind 10. Die anderen Paare ergeben nur 9.
#Plusaufgaben bis 10
Was ist 3 + 4?|7|6|8|5|Zu 3 legst du 4 dazu. Dann hast du 7.
Was ist 5 + 5?|10|9|11|8|Zwei Hände mit je 5 Fingern sind 10 Finger.
Was ist 2 + 6?|8|7|9|6|6 und noch 2 dazu, das sind 8.
#Tauschaufgaben und Muster
Was ist die Tauschaufgabe zu 2 + 5?|5 + 2|5 - 2|2 + 3|7 - 5|Bei der Tauschaufgabe tauschen die Zahlen den Platz. Das Ergebnis bleibt gleich.
Wie geht es weiter? 2, 4, 6, ...|8|7|9|10|Es kommen immer 2 dazu. Nach 6 kommt also 8.
#Kleiner, größer, gleich
Welches Zeichen passt? 4 ... 7|<|>|=|+|4 ist kleiner als 7. Die Spitze zeigt zur kleineren Zahl.
Welches Zeichen passt? 5 ... 5|=|<|>|-|Beide Zahlen sind gleich. Darum kommt das Gleichzeichen.
#Minusaufgaben bis 10
Was ist 9 - 3?|6|5|7|4|Von 9 nimmst du 3 weg. Dann bleiben 6 übrig.
Was ist 7 - 7?|0|7|1|14|Nimmst du alles weg, bleibt nichts übrig. Das ist 0.
3 + 5 = 8. Was ist die Umkehraufgabe?|8 - 5 = 3|5 + 3 = 8|8 + 5 = 13|5 - 3 = 2|Die Umkehraufgabe rechnet zurück. Von 8 nimmst du die 5 wieder weg.
#Ordnungszahlen
Lisa kommt direkt nach dem Zweiten ins Ziel. Welcher Platz ist das?|der dritte Platz|der erste Platz|der zweite Platz|der vierte Platz|Nach dem Zweiten kommt der Dritte.
#Körper erkennen
Welcher Körper rollt in jede Richtung?|die Kugel|der Würfel|der Zylinder|die Pyramide|Die Kugel ist überall rund. Darum rollt sie in jede Richtung.
Eine Dose hat die Form von ...|einem Zylinder|einer Kugel|einem Würfel|einem Dreieck|Eine Dose ist rund und hat oben und unten einen Kreis. Das ist ein Zylinder.
Welcher Körper hat 6 gleiche Quadrate als Flächen?|der Würfel|die Kugel|der Zylinder|der Kegel|Ein Würfel hat 6 gleich große Flächen. Er kann nicht rollen, nur kippen.
#Flächen und Muster
Wie viele Ecken hat ein Dreieck?|3|4|2|5|Drei-eck sagt es schon: Es hat 3 Ecken.
Welche Form hat gar keine Ecken?|der Kreis|das Dreieck|das Viereck|das Quadrat|Ein Kreis ist ganz rund. Er hat keine Ecken.
Rot, blau, rot, blau, ... Was kommt als Nächstes?|rot|blau|gelb|grün|Rot und Blau wechseln sich immer ab. Nach Blau kommt Rot.
@1.1 Deutsch
#Anlaute hören
Mit welchem Laut beginnt Maus?|M|N|A|S|Sprich langsam: Mmm-aus. Am Anfang hörst du M.
Welches Wort beginnt wie Sonne?|Sofa|Hose|Mond|Tisch|Sonne und Sofa beginnen beide mit S.
Mit welchem Laut beginnt Igel?|I|E|L|G|Sprich langsam: Iii-gel. Am Anfang hörst du I.
#Silben
Wie viele Silben hat Ba-na-ne?|3|2|4|1|Klatsch mit: Ba - na - ne. Das sind 3 Silben.
Wie viele Silben hat Ball?|1|2|3|4|Bei Ball klatschst du nur einmal. Es hat 1 Silbe.
Welches Wort hat 2 Silben?|Son-ne|Haus|Baum|To-ma-te|Son - ne: Du klatschst zweimal.
#Reimwörter
Was reimt sich auf Haus?|Maus|Hund|Hand|Hose|Haus und Maus klingen am Ende gleich.
Was reimt sich auf Hose?|Rose|Hase|Nase|Hemd|Hose und Rose klingen am Ende gleich: -ose.
Was reimt sich auf Kind?|Wind|Kuh|Kopf|Kerze|Kind und Wind klingen am Ende gleich: -ind.
#Erste Buchstaben: Selbstlaute
Welcher Buchstabe ist ein Selbstlaut?|O|M|L|T|Die Selbstlaute sind A, E, I, O und U.
Welcher Buchstabe ist kein Selbstlaut?|R|A|E|U|A, E und U sind Selbstlaute. R ist ein Mitlaut.
Zähle die Selbstlaute A, E, I, O, U. Wie viele sind es?|5|3|4|6|Zähl nach: A, E, I, O, U. Das sind 5.
#Groß- und Kleinbuchstaben
Welcher kleine Buchstabe gehört zu M?|m|n|w|u|Das große M und das kleine m gehören zusammen.
Welcher große Buchstabe gehört zu e?|E|F|A|L|Das kleine e und das große E gehören zusammen.
Welcher kleine Buchstabe gehört zu T?|t|f|l|i|Das große T und das kleine t gehören zusammen.
#Erste Wörter lesen
Welches Wort steht da: L-i-m-o?|Limo|Lama|Lima|Mole|Lies die Laute zusammen: L - i - m - o. Das ergibt Limo.
Welches Wort steht da: O-m-a?|Oma|Opa|Mama|Ole|O - m - a zusammen gelesen heißt Oma.
Welches Wort ist richtig geschrieben?|Mama|Mamma|Mahma|Mamah|Ma - ma: In jeder Silbe steht ein einzelnes m und ein a.
#Erste Sätze
Wie beginnt ein Satz?|mit einem großen Buchstaben|mit einem Punkt|mit einem kleinen Buchstaben|mit einer Zahl|Das erste Wort im Satz schreibt man immer groß.
Was steht am Ende von einem Satz wie: Oma malt|ein Punkt|ein Komma|ein Strich|ein Buchstabe|Ein Satz endet mit einem Punkt.
Welcher Satz ist richtig geschrieben?|Oma malt.|oma malt.|Oma malt|oma Malt|Groß anfangen und am Ende ein Punkt. So ist der Satz richtig.
#Zuhören und Gesprächsregeln
Du willst in der Klasse etwas sagen. Was tust du?|Ich melde mich.|Ich rufe laut rein.|Ich stehe auf und gehe.|Ich klopfe auf den Tisch.|Wer sich meldet, kommt der Reihe nach dran. So können alle gut zuhören.
Ein anderes Kind spricht. Was tust du?|Ich höre zu.|Ich rede dazwischen.|Ich singe ein Lied.|Ich drehe mich weg.|Gutes Zuhören ist eine wichtige Regel. Dann kannst du später auch antworten.
Wie viele Kinder sollen gleichzeitig reden?|nur eins|alle|zwei|drei|Redet nur ein Kind, können alle anderen es verstehen.
#Anlaute hören
Mit welchem Laut beginnt Esel?|E|A|S|L|Sprich langsam: Eee-sel. Am Anfang hörst du E.
#Silben
Wie viele Silben hat Roller?|2|1|3|4|Klatsch mit: Rol - ler. Das sind 2 Silben.
@1.1 Sachunterricht
#Die neue Schule
Was zeigt ein Fluchtwegplan?|den Weg nach draußen|den Weg zur Turnhalle|den Stundenplan|die Pausenzeiten|Der Plan zeigt, wie du bei Gefahr schnell und sicher hinauskommst.
Der Feueralarm klingelt. Was tust du?|Ruhig mit der Klasse rausgehen|Schnell die Tasche packen|Mich unter dem Tisch verstecken|Alleine nach Hause rennen|Bleib ruhig und geh mit deiner Lehrerin und der Klasse nach draußen.
Wo kannst du in der Schule Bücher ausleihen?|in der Bücherei|in der Turnhalle|auf dem Schulhof|in der Toilette|In der Schulbücherei stehen viele Bücher zum Ausleihen.
#Klassenregeln und Dienste
Warum gibt es Klassenregeln?|Damit sich alle wohlfühlen|Damit es lauter wird|Damit keiner spielt|Damit die Pause ausfällt|Regeln helfen, dass alle gut lernen und nett miteinander sind.
Was macht ein Kind beim Tafeldienst?|Es wischt die Tafel.|Es gießt die Blumen.|Es teilt Milch aus.|Es fegt den Hof.|Beim Tafeldienst sorgt ein Kind dafür, dass die Tafel sauber ist.
Was ist eine gute Klassenregel?|Wir lassen andere ausreden.|Wir rufen immer rein.|Wir schubsen beim Anstellen.|Wir nehmen fremde Stifte weg.|Wer andere ausreden lässt, ist fair und höflich.
#Sicherer Schulweg
Bei welcher Farbe der Fußgängerampel darfst du gehen?|grün|rot|gelb|blau|Grün heißt gehen. Bei Rot bleibst du stehen.
Was tust du, bevor du über die Straße gehst?|links, rechts, links schauen|schnell losrennen|nur nach oben schauen|die Augen zumachen|Erst schauen, ob ein Auto kommt. Dann sicher gehen.
Wo gehst du am sichersten über die Straße?|am Zebrastreifen|zwischen parkenden Autos|in einer Kurve|mitten auf der Kreuzung|Am Zebrastreifen oder an der Ampel müssen Autos auf dich achten.
Warum sind Reflektoren an der Jacke gut?|Autofahrer sehen dich besser.|Die Jacke wird wärmer.|Du läufst damit schneller.|Sie machen Musik.|Reflektoren leuchten im Licht der Scheinwerfer. So wirst du im Dunkeln gesehen.
#Ich und mein Körper
Wie heißt das Gelenk in der Mitte vom Bein?|das Knie|der Ellenbogen|die Schulter|der Hals|Mit dem Knie kannst du dein Bein beugen.
Was verbindet den Kopf mit dem Körper?|der Hals|der Bauch|das Knie|der Fuß|Der Hals trägt deinen Kopf.
Wie heißt das Gelenk in der Mitte vom Arm?|der Ellenbogen|das Knie|die Ferse|der Nacken|Mit dem Ellenbogen kannst du deinen Arm beugen.
#Die fünf Sinne
Wie viele Sinne lernst du in der Schule kennen?|5|3|4|10|Sehen, Hören, Riechen, Schmecken und Fühlen. Das sind 5 Sinne.
Womit riechst du?|mit der Nase|mit den Ohren|mit den Augen|mit den Händen|Die Nase ist dein Riech-Sinn.
Womit hörst du?|mit den Ohren|mit der Nase|mit dem Mund|mit den Füßen|Die Ohren sind dein Hör-Sinn.
Warum schaust du nie direkt in die Sonne?|Das schadet den Augen.|Dann wird man müde.|Dann regnet es gleich.|Die Sonne geht dann aus.|Die Sonne ist so hell, dass sie die Augen verletzen kann.
#Herbst: Bäume und Früchte
An welchem Baum wachsen Eicheln?|an der Eiche|an der Birke|an der Tanne|am Apfelbaum|Eicheln sind die Früchte der Eiche.
Welcher Teil der Pflanze steckt in der Erde?|die Wurzel|die Blüte|das Blatt|die Frucht|Die Wurzel hält die Pflanze fest und holt Wasser aus der Erde.
Was passiert im Herbst mit vielen Blättern?|Sie werden bunt und fallen ab.|Sie werden ganz blau.|Sie wachsen doppelt so groß.|Sie fangen an zu blühen.|Im Herbst färben sich die Blätter und fallen. So kommt der Baum gut durch den Winter.
#Zeit und Jahreszeiten
Welche Jahreszeit kommt nach dem Sommer?|der Herbst|der Winter|der Frühling|noch mal Sommer|Die Reihe ist: Frühling, Sommer, Herbst, Winter.
Wie viele Jahreszeiten gibt es bei uns?|4|2|3|12|Frühling, Sommer, Herbst und Winter. Das sind 4.
Wann ist es bei uns dunkel und die meisten Menschen schlafen?|in der Nacht|am Mittag|am Vormittag|am Nachmittag|Nachts ist es dunkel. Dann schlafen wir.
#Gefühle und Nein sagen
Ein fremder Mensch will dich im Auto mitnehmen. Was tust du?|Laut Nein sagen und weggehen|Einfach einsteigen|Stehen bleiben und warten|Ihm meinen Namen sagen|Geh nie mit Fremden mit. Sag laut Nein und erzähle es einem Erwachsenen, dem du vertraust.
Wie fühlen sich viele Kinder, wenn sie ein Geschenk bekommen?|froh|wütend|traurig|ängstlich|Über ein Geschenk freuen sich die meisten. Sie sind froh.
Dir ist etwas unangenehm. Was darfst du sagen?|Nein, das will ich nicht.|Gar nichts.|Ja, immer.|Das ist mir egal.|Dein Körper gehört dir. Du darfst Nein sagen und dir Hilfe holen.
@1.2 Mathematik
#Zahlenraum bis 20
Wie viele Zehner hat die Zahl 14?|1|4|2|14|14 ist 1 Zehner und 4 Einer.
Wie viele Einer hat die Zahl 17?|7|1|10|17|17 ist 1 Zehner und 7 Einer.
Welche Zahl hat 1 Zehner und 5 Einer?|15|51|6|16|1 Zehner sind 10. Mit 5 Einern sind das 15.
Welche Zahl liegt zwischen 12 und 14?|13|11|15|16|Auf dem Zahlenstrahl kommt nach 12 die 13 und dann die 14.
#Rechnen im zweiten Zehner
Was ist 13 + 4?|17|16|18|14|3 + 4 = 7. Also ist 13 + 4 = 17.
Was ist 18 - 5?|13|12|14|15|8 - 5 = 3. Also ist 18 - 5 = 13.
Was ist 11 + 6?|17|16|18|15|1 + 6 = 7. Also ist 11 + 6 = 17.
#Geld
Wie viele Cent sind 1 Euro?|100 Cent|10 Cent|50 Cent|1000 Cent|1 Euro hat genau 100 Cent.
Welche Münze ist am meisten wert?|2 Euro|1 Euro|50 Cent|20 Cent|2 Euro sind 200 Cent. Das ist mehr als die anderen Münzen.
Du hast 5 Euro und 2 Euro. Wie viel ist das?|7 Euro|6 Euro|3 Euro|8 Euro|5 und 2 sind 7. Du hast also 7 Euro.
#Plus mit Zehnerübergang
Was ist 8 + 5?|13|12|14|11|Erst 8 + 2 = 10, dann noch 3 dazu. Das sind 13.
Was ist 9 + 4?|13|12|14|15|Erst 9 + 1 = 10, dann noch 3 dazu. Das sind 13.
Was ist 7 + 5?|12|11|13|10|Erst 7 + 3 = 10, dann noch 2 dazu. Das sind 12.
#Rechnen mit Geld bis 20 Euro
Ein Ball kostet 12 Euro. Du zahlst mit 20 Euro. Wie viel bekommst du zurück?|8 Euro|7 Euro|9 Euro|12 Euro|Von 12 bis 20 fehlen 8. Du bekommst 8 Euro zurück.
Ein 10-Euro-Schein und ein 5-Euro-Schein. Wie viel ist das?|15 Euro|105 Euro|5 Euro|50 Euro|10 und 5 sind zusammen 15 Euro.
#Minus mit Zehnerübergang
Was ist 14 - 6?|8|7|9|10|Erst 14 - 4 = 10, dann noch 2 weg. Das sind 8.
Was ist 12 - 5?|7|6|8|9|Erst 12 - 2 = 10, dann noch 3 weg. Das sind 7.
Was ist 15 - 7?|8|7|9|6|Erst 15 - 5 = 10, dann noch 2 weg. Das sind 8.
#Verdoppeln und Halbieren
Was ist das Doppelte von 6?|12|8|11|13|Verdoppeln heißt: 6 + 6. Das sind 12.
Was ist die Hälfte von 18?|9|8|6|10|9 + 9 = 18. Also ist 9 die Hälfte von 18.
6 + 6 = 12. Was ist dann 6 + 7?|13|12|14|11|7 ist 1 mehr als 6. Also ist das Ergebnis auch 1 mehr: 13.
#Kernaufgaben des kleinen Einspluseins
Was ist 10 + 8?|18|17|19|108|1 Zehner und 8 Einer sind 18.
Was ist 0 + 9?|9|0|10|90|Plus 0 ändert nichts. Es bleiben 9.
#Symmetrie und Spiegeln
Welcher Buchstabe sieht links und rechts gleich aus?|A|F|G|R|Faltest du ein A in der Mitte, passen beide Hälften genau aufeinander.
Was stimmt bei einem Schmetterling meistens?|Beide Flügel sehen gleich aus.|Er hat nur einen Flügel.|Die Flügel sind ganz anders.|Er hat gar keine Flügel.|Ein Schmetterling ist symmetrisch. Seine Flügel sehen wie gespiegelt aus.
#Zeit: Wochentage und Monate
Wie viele Tage hat eine Woche?|7|5|6|10|Montag bis Sonntag, das sind 7 Tage.
Wie viele Monate hat ein Jahr?|12|10|7|4|Von Januar bis Dezember sind es 12 Monate.
Welcher Monat kommt nach Mai?|Juni|April|Juli|März|Die Reihe geht so: April, Mai, Juni, Juli.
#Gleiche Gruppen zählen (Vorbereitung auf das Malnehmen)
Auf 3 Tellern liegen je 2 Äpfel. Wie viele Äpfel sind es?|6|5|3|8|2 + 2 + 2 = 6. Das sind 3 gleich große Gruppen.
#Ungleichungen
Was ist mehr: 8 + 5 oder 6 + 6?|8 + 5|6 + 6|beide gleich|man weiß es nicht|8 + 5 = 13 und 6 + 6 = 12. 13 ist mehr.
#Daten und Strichlisten
In einer Strichliste: 4 Striche und ein Strich quer darüber. Wie viele sind das?|5|4|6|10|Der fünfte Strich wird quer gemacht. So sieht man die 5 schnell.
Eine Strichliste zeigt ein Fünferbündel und 3 Striche. Wie viele sind es?|8|7|9|4|Das Bündel sind 5, dazu 3 Striche. 5 + 3 = 8.
@1.2 Deutsch
#Seltene Buchstaben
In welchem Wort steckt ein x?|Hexe|Hose|Hase|Hand|Hexe schreibt man mit x in der Mitte.
Welches Wort beginnt mit V?|Vogel|Fisch|Wolke|Fuchs|Vogel schreibt man mit V, obwohl man ein F hört.
In welchem Wort steckt ein y?|Pony|Pilz|Pinsel|Puppe|Pony endet mit dem Buchstaben y.
#Mehrgraphen
Welches Wort beginnt mit Sch?|Schaf|Sofa|Stuhl|Seil|Sch-af: Hier stehen die drei Buchstaben S, c und h am Anfang.
In welchem Wort hörst du ei?|Eis|Esel|Igel|Ofen|Eis schreibt man mit ei am Anfang.
In welchem Wort steht ie?|Biene|Birne|Bild|Bett|Biene schreibt man mit ie. Das i klingt dann lang.
Mit welchen Buchstaben beginnt Qualle?|Qu|Kw|Ku|Q|Nach dem Q kommt im Deutschen immer ein u.
Welches Wort beginnt mit Sp?|Spinne|Schaf|Stern|Sonne|Man sagt Schpinne, aber man schreibt Sp.
Was fehlt bei H _ _ s, wenn das Wort Haus heißt?|au|ei|eu|ie|Haus schreibt man mit au in der Mitte.
#Umlaute
In welchem Wort steckt ein ä?|Käse|Kuchen|Katze|Kerze|Käse schreibt man mit ä.
Wie schreibt man das Tier richtig?|Bär|Ber|Baer|Bähr|Bär schreibt man mit ä und einem r am Ende.
In welchem Wort steckt ein ü?|Tür|Tor|Turm|Tal|Tür schreibt man mit ü.
#Wörter in Silben gliedern
Wie trennt man Hase richtig?|Ha-se|Has-e|H-ase|Hase-|Sprich langsam und klatsche: Ha - se.
Wie trennt man Bruder richtig?|Bru-der|Br-uder|Brud-er|B-ruder|Klatsch mit: Bru - der. Das sind zwei Silben.
#Kurze Texte lesen
Tim hat einen roten Ball. Welche Farbe hat der Ball?|rot|blau|grün|gelb|Im Satz steht: einen roten Ball. Also ist er rot.
Lea geht mit ihrem Hund in den Park. Wohin geht Lea?|in den Park|in die Schule|nach Hause|zum Bäcker|Im Text steht: in den Park.
#Nomen mit Begleiter
Welcher Begleiter passt? ___ Sonne scheint.|Die|Der|Das|Ein|Man sagt: die Sonne.
Welcher Begleiter passt? ___ Tisch steht im Zimmer.|Der|Die|Das|Eine|Man sagt: der Tisch.
Welcher Begleiter passt? ___ Auto fährt schnell.|Das|Der|Die|Eine|Man sagt: das Auto.
Welches Wort schreibt man groß?|Hund|laufen|rot|schnell|Hund ist ein Namenwort. Namenwörter schreibt man groß.
#Satzschlusszeichen
Welches Zeichen gehört ans Ende? Wie heißt du|Fragezeichen|Punkt|Komma|Ausrufezeichen|Das ist eine Frage. Am Ende steht ein Fragezeichen.
Welches Zeichen gehört ans Ende? Pass auf|Ausrufezeichen|Fragezeichen|Komma|Doppelpunkt|Das ist ein Ausruf. Am Ende steht ein Ausrufezeichen.
#Das Abc
Welcher Buchstabe kommt im Abc nach A?|B|C|D|Z|Das Abc beginnt so: A, B, C, D.
Welcher Buchstabe kommt im Abc vor D?|C|B|E|F|A, B, C, D. Vor dem D steht das C.
Welcher Buchstabe steht ganz am Ende vom Abc?|Z|A|X|Y|Das Abc geht von A bis Z. Das Z ist der letzte Buchstabe.
#Reime und Gedichte
Was haben Kinderreime oft am Zeilenende?|Reimwörter|Zahlen|Bilder|Fragezeichen|In Gedichten reimen sich oft die Wörter am Ende der Zeilen.
#Kurze Texte schreiben
Stell dir ein Bild vor: Eine Katze liegt auf dem Sofa. Welcher Satz passt dazu?|Die Katze liegt auf dem Sofa.|Der Hund liegt im Bett.|Die Katze springt ins Wasser.|Das Sofa liegt auf der Katze.|Der Satz beschreibt genau, was auf dem Bild zu sehen ist.
@1.2 Sachunterricht
#Tiere im Winter
Welches Tier hält einen Winterschlaf?|der Igel|der Hund|die Amsel|das Pferd|Der Igel schläft im Winter in einem Blätterhaufen.
Was fressen viele Vögel im Winter gern am Futterhaus?|Körner|Brot mit Salz|Schokolade|Pommes|Körner und Samen sind gutes Vogelfutter. Salziges Brot ist schlecht für Vögel.
Wohin fliegen viele Störche im Winter?|in warme Länder|in den Keller|zum Nordpol|in den Wald|Störche sind Zugvögel. Sie fliegen schon im Spätsommer in den warmen Süden.
Warum haben viele Tiere im Winter ein dichtes Fell?|Es hält sie warm.|Es macht sie schneller.|Es hält sie kühl.|Es macht sie unsichtbar.|Ein dickes Winterfell schützt die Tiere vor der Kälte.
#Gesund leben
Was ist ein gesundes Frühstück?|Vollkornbrot und Apfel|Chips und Cola|Gummibärchen|Kekse und Limo|Vollkornbrot und Obst geben dir lange Kraft für die Schule.
Wie oft am Tag solltest du Zähne putzen?|zweimal|einmal pro Woche|gar nicht|zehnmal|Morgens und abends Zähne putzen hält die Zähne gesund.
Welches Getränk ist am besten gegen Durst?|Wasser|Cola|Limo|Eistee|Wasser löscht den Durst und hat keinen Zucker.
Wie lange solltest du ungefähr Zähne putzen?|zwei bis drei Minuten|zehn Sekunden|eine Stunde|zwanzig Minuten|Zwei bis drei Minuten reichen, damit alle Zähne sauber werden.
#Frühling: Pflanzen wachsen
Welche Blume blüht schon ganz früh im Jahr?|das Schneeglöckchen|die Sonnenblume|die Rose|die Aster|Schneeglöckchen sind Frühblüher. Sie blühen oft schon, wenn noch Schnee liegt.
Was braucht eine Bohne, damit sie keimt?|Wasser und Wärme|Salz und Kälte|Zucker und Eis|nur trockenen Sand|Mit Wasser und Wärme quillt der Samen auf und beginnt zu wachsen.
Was wächst bei einer Bohne zuerst aus dem Samen?|die Wurzel|die Blüte|die Frucht|die neue Bohne|Zuerst kommt die Wurzel. Sie holt Wasser, dann wächst der Spross nach oben.
Woher hat die Tulpe im Frühling so früh Kraft?|aus ihrer Zwiebel|aus dem Schnee|aus ihren Blüten|aus dem Wind|In der Zwiebel in der Erde hat die Tulpe Nahrung gespeichert.
#Meine Familie
Was stimmt über Familien?|Familien sind ganz verschieden.|Alle Familien sind gleich.|Jede Familie hat vier Kinder.|Familien haben nie Haustiere.|Manche Kinder leben mit Mama und Papa, manche mit einem Elternteil, mit Oma oder in anderen Familien. Alles ist Familie.
Wie nennt man die Mutter von deiner Mutter?|Oma|Tante|Schwester|Cousine|Die Mutter von Mama oder Papa ist deine Oma.
Wer ist der Bruder von deinem Vater?|dein Onkel|dein Opa|dein Cousin|dein Neffe|Der Bruder von Mama oder Papa ist dein Onkel.
#Wünsche und Bedürfnisse
Was braucht jeder Mensch zum Leben?|Wasser|ein Handy|ein Fahrrad|Spielzeug|Wasser ist ein Bedürfnis. Ohne Wasser kann niemand leben.
Was ist ein Wunsch und kein Bedürfnis?|eine Spielkonsole|Essen|Schlaf|ein Zuhause|Eine Spielkonsole ist schön, aber man braucht sie nicht zum Leben.
#Stoffe erkunden
Was fühlt sich weich an?|Watte|Stein|Holzbrett|Glas|Watte gibt nach, wenn du drückst. Sie ist weich.
Durch welchen Stoff kannst du hindurchsehen?|Glas|Holz|Pappe|Stein|Fensterglas ist durchsichtig.
Was zieht ein Magnet an?|einen Nagel aus Eisen|ein Stück Holz|ein Blatt Papier|einen Radiergummi|Magnete ziehen Eisen an. Holz und Papier ziehen sie nicht an.
#Wasser, Wetter, Licht und Schatten
Wann hast du draußen am Tag einen Schatten?|wenn die Sonne scheint|nur wenn es regnet|nur wenn dicke Wolken da sind|nie|Dein Körper hält das Sonnenlicht auf. Dahinter entsteht dein Schatten.
Was zeigt ein Thermometer an?|wie warm es ist|wie spät es ist|wie schwer etwas ist|wie lang etwas ist|Ein Thermometer misst die Temperatur.
Woran siehst du, dass Wind weht?|Die Blätter bewegen sich.|Die Steine werden warm.|Die Straße wird nass.|Der Mond geht auf.|Wind kann man nicht sehen. Aber man sieht, wie er Blätter und Fahnen bewegt.
Was passiert mit Eis in deiner warmen Hand?|Es schmilzt zu Wasser.|Es wird zu Stein.|Es wird größer.|Es wird zu Luft.|Wärme lässt Eis schmelzen. Dann wird es wieder Wasser.
#Vergangenheit, Gegenwart und Zukunft
Heute ist Dienstag. Welcher Tag war gestern?|Montag|Mittwoch|Sonntag|Donnerstag|Gestern ist der Tag vor heute. Vor Dienstag kommt Montag.
Heute ist Freitag. Welcher Tag ist morgen?|Samstag|Donnerstag|Sonntag|Montag|Morgen ist der Tag nach heute. Nach Freitag kommt Samstag.
Was gehört zur Vergangenheit?|dein erster Geburtstag|dein nächster Geburtstag|die Ferien im nächsten Jahr|dein Leben als Erwachsener|Vergangenheit ist alles, was schon passiert ist. Dein erster Geburtstag ist lange vorbei.
@2.1 Mathematik
#Wiederholung: Rechnen bis 20
Wie viel ist 7 + 8?|15|14|16|13|7 + 3 = 10, dann noch 5 dazu: 15.
Wie viel ist 13 − 5?|8|7|9|6|13 − 3 = 10, dann noch 2 weg: 8.
Wie viel ist 9 + 9?|18|17|19|16|Das ist eine Verdopplung: 9 + 9 = 18.
#Orientierung im Raum
Rechts neben dir liegt ein Ball. Du drehst dich um und schaust jetzt in die andere Richtung. Wo liegt der Ball jetzt?|links von dir|rechts von dir|vor dir|über dir|Wenn du dich in die andere Richtung drehst, sind rechts und links vertauscht.
#Würfelgebäude
Ein Turm hat unten 3 Würfel, darauf 2 Würfel und ganz oben 1 Würfel. Wie viele Würfel sind es?|6|5|7|4|3 + 2 + 1 = 6 Würfel.
#Zahlen bis 100: Stellenwert
Welche Zahl hat 5 Zehner und 8 Einer?|58|85|13|508|Zuerst kommen die Zehner, dann die Einer: 58.
Wie viele Zehner hat die Zahl 73?|7|3|10|73|73 = 7 Zehner und 3 Einer.
#Zahlen bis 100: Hundertertafel
Welche Zahl steht in der Hundertertafel direkt unter der 34?|44|35|24|43|Eine Reihe tiefer ist immer 10 mehr: 34 + 10 = 44.
#Zahlen bis 100: Stellenwert
Welche Zahl hat 3 Zehner und 0 Einer?|30|3|300|13|3 Zehner sind 30, Einer kommen keine dazu.
#Zahlen ordnen und vergleichen
Welche Zahl ist größer als 67?|76|59|66|61|76 hat 7 Zehner, 67 nur 6 Zehner. Also ist 76 größer.
Was sind die Nachbarzehner von 47?|40 und 50|46 und 48|30 und 40|45 und 50|47 liegt zwischen den Zehnerzahlen 40 und 50.
#Gerade und ungerade Zahlen
Welche Zahl ist gerade?|38|27|45|51|Gerade Zahlen enden auf 0, 2, 4, 6 oder 8. 38 endet auf 8.
#Zahlenfolgen
Wie geht es weiter: 15, 20, 25, 30, …?|35|31|40|32|Es kommen immer 5 dazu: 30 + 5 = 35.
#Zahlen ordnen und vergleichen
Welche Zahl kommt direkt vor der 60?|59|61|50|58|Der Vorgänger ist immer 1 weniger: 60 − 1 = 59.
#Längen: Zentimeter und Meter
Wie viele Zentimeter sind 1 Meter?|100 cm|10 cm|50 cm|1000 cm|1 Meter hat genau 100 Zentimeter.
Wie lang ist ein neuer Bleistift ungefähr?|15 cm|15 m|2 cm|1 m|Ein Bleistift passt gut auf ein Lineal: etwa 15 Zentimeter.
Was misst man am besten in Metern?|die Länge des Klassenzimmers|die Länge eines Radiergummis|die Breite eines Fingers|die Länge einer Ameise|Große Längen wie ein Raum werden in Metern gemessen.
#Plus und Minus ohne Zehnerübergang
Wie viel ist 40 + 30?|70|60|80|43|4 Zehner und 3 Zehner sind 7 Zehner, also 70.
Wie viel ist 54 + 3?|57|84|56|58|Nur die Einer ändern sich: 4 + 3 = 7, also 57.
Wie viel ist 86 − 4?|82|46|83|81|6 − 4 = 2, die 8 Zehner bleiben: 82.
Wie viel ist 75 − 20?|55|73|45|65|7 Zehner minus 2 Zehner sind 5 Zehner. Die 5 Einer bleiben: 55.
#Geld bis 100 €
Wie viel Geld sind zwei 10-€-Scheine und ein 5-€-Schein?|25 €|15 €|20 €|30 €|10 € + 10 € + 5 € = 25 €.
Welchen Euro-Schein gibt es nicht?|30 €|5 €|10 €|20 €|Es gibt Scheine zu 5, 10, 20, 50 € und mehr, aber keinen 30-€-Schein.
Du tauschst einen 20-€-Schein in 5-€-Scheine. Wie viele bekommst du?|4|2|5|10|5 + 5 + 5 + 5 = 20. Also 4 Scheine.
#Formen und Achsensymmetrie
Welcher Buchstabe ist achsensymmetrisch?|A|F|G|R|Beim A sind linke und rechte Hälfte gleich, wie im Spiegel.
Du faltest ein Herz aus Papier genau in der Mitte. Was passiert?|Beide Hälften liegen genau aufeinander.|Eine Hälfte ist viel größer.|Die Hälften passen gar nicht.|Das Herz wird zum Kreis.|Ein Herz ist achsensymmetrisch. Die Faltlinie ist die Spiegelachse.
#Malaufgaben verstehen
Was bedeutet 3 · 4?|4 + 4 + 4|3 + 4|4 + 3 + 4 + 3|3 + 3|3 mal 4 heißt: 3 Vierer. 4 + 4 + 4 = 12.
Welche Malaufgabe passt zu 5 + 5 + 5?|3 · 5|5 · 5|3 + 5|2 · 5|Es sind 3 Fünfer, also 3 · 5 = 15.
#Malaufgaben zu Bildern
Im Kino stehen 2 Reihen mit je 6 Stühlen. Wie viele Stühle sind es?|12|8|10|14|2 · 6 = 12, denn 6 + 6 = 12.
#Kombinieren
Paula hat 2 Hosen und 3 T-Shirts. Wie viele verschiedene Kombinationen kann sie anziehen?|6|5|3|8|Zu jeder Hose passen 3 T-Shirts: 2 · 3 = 6.
Ein Eis hat eine Kugel Erdbeere und eine Kugel Schoko. Auf wie viele Arten kann man die Kugeln übereinander setzen?|2|1|3|4|Erdbeere unten und Schoko oben, oder umgekehrt: 2 Möglichkeiten.
@2.1 Deutsch
#Alphabet
Welcher Buchstabe kommt im Alphabet nach M?|N|L|O|K|… L, M, N, O … Nach M kommt N.
Wie viele Buchstaben hat das Alphabet ohne Ä, Ö, Ü und ß?|26|24|30|20|Von A bis Z sind es 26 Buchstaben.
#In der Wörterliste nachschlagen
Welches Wort steht in der Wörterliste ganz vorne?|Apfel|Banane|Kiwi|Birne|Apfel beginnt mit A. A steht im ABC ganz vorne.
Welches Wort steht in der Wörterliste vor „Hund“?|Haus|Igel|Kuh|Maus|Beide beginnen mit H. Dann zählt der zweite Buchstabe: a kommt vor u.
#Silbentrennung
Wie trennt man das Wort „Ampel“ richtig?|Am-pel|A-mpel|Amp-el|Ampe-l|Sprich und schwinge mit: Am – pel.
Wie viele Silben hat das Wort „Banane“?|3|2|4|6|Ba – na – ne: Du klatschst dreimal.
Wie trennt man „baden“ richtig?|ba-den|bad-en|b-aden|bade-n|Schwinge das Wort: ba – den.
#Nomen: Einzahl und Mehrzahl
Wie heißt die Mehrzahl von „der Hund“?|die Hunde|die Hunds|die Hunden|die Hünde|Ein Hund, viele Hunde.
Wie heißt die Mehrzahl von „die Maus“?|die Mäuse|die Mause|die Mäusen|die Mauses|Eine Maus, viele Mäuse. Aus au wird äu.
#Nomen und Begleiter
Welcher Begleiter passt zu „Sonne“?|die|der|das|den|Es heißt: die Sonne.
#Verben
Welches Wort ist ein Verb (Tunwort)?|laufen|Tisch|schön|rot|Ein Verb sagt, was jemand tut. Laufen kann man tun.
#Verben: Personalformen
Welche Form ist richtig: „du … Fußball“ (spielen)?|spielst|spielt|spiele|spielen|Zu du gehört die Endung -st: du spielst.
Welche Form ist richtig: „er … ein Bild“ (malen)?|malt|malst|male|malen|Zu er, sie, es gehört die Endung -t: er malt.
#Satzarten
Welches Zeichen gehört ans Ende: „Kommst du mit“?|?|.|!|,|Das ist eine Frage. Am Ende steht ein Fragezeichen.
Welches Zeichen steht meist nach einem Aufforderungssatz wie „Räum dein Zimmer auf“?|!|?|.|:|Nach Aufforderungen steht meist ein Ausrufezeichen.
Welcher Satz ist ein Fragesatz?|Wo wohnst du?|Ich wohne hier.|Komm schnell!|Der Hund bellt.|Fragesätze beginnen oft mit einem Fragewort wie wo und enden mit ?.
#Verbundene Schrift
Was ist bei der verbundenen Schrift anders als bei Druckbuchstaben?|Die Buchstaben hängen zusammen.|Es gibt keine Großbuchstaben.|Man schreibt von rechts.|Es gibt keine Punkte.|Bei der verbundenen Schrift werden die Buchstaben eines Wortes miteinander verbunden.
#Wortfamilie und Wortstamm
Welches Wort gehört zur Wortfamilie „fahren“?|Fahrrad|Farbe|Vater|Fenster|In Fahrrad steckt der Wortstamm fahr.
Was ist der Wortstamm in „spielen, Spieler, Spielzeug“?|spiel|spie|zeug|ler|Der Teil spiel steckt in allen drei Wörtern.
#Merkwörter
Welches Wort schreibt man mit „aa“?|Haare|Nase|Tafel|Hose|Haare ist ein Merkwort mit doppeltem a.
Welches Wort ist richtig geschrieben?|Schnee|Schne|Schneh|Schnehe|Schnee ist ein Merkwort mit doppeltem e.
Welches Wort ist richtig geschrieben?|Boot|Bot|Boht|Bood|Boot schreibt man mit doppeltem o. Das muss man sich merken.
#Erlebnisse erzählen
Was erzählst du am Anfang einer Erlebnisgeschichte?|wer dabei war, wann und wo|wie die Geschichte ausgeht|nur das Allerletzte|gar nichts Wichtiges|Am Anfang erfahren die Zuhörer, wer, wann und wo.
Welche Wörter helfen, der Reihe nach zu erzählen?|zuerst, dann, zum Schluss|Hund, Katze, Maus|rot, gelb, blau|groß, klein, dick|Mit zuerst, dann und zum Schluss bleibt die Reihenfolge klar.
#Erlebnisse aufschreiben
Was ist eine gute Überschrift für eine Geschichte über einen Zoobesuch?|Unser Tag im Zoo|Dann gingen wir|Es war|Und danach|Eine Überschrift sagt kurz, worum es in der Geschichte geht.
@2.1 Sachunterricht
#Unterwegs im Verkehr
Bei welcher Farbe der Fußgängerampel darfst du gehen?|Grün|Rot|Gelb|Blau|Bei Grün darfst du gehen, bei Rot musst du stehen.
#Verkehrszeichen
Welche Form hat das Stoppschild?|Achteck|Kreis|Dreieck|Quadrat|Das rote Stoppschild hat 8 Ecken. So erkennt man es sofort.
#Sicher über die Straße
Wo überquerst du eine Straße am sichersten?|am Zebrastreifen oder an der Ampel|zwischen parkenden Autos|hinter einer Kurve|dort, wo es am kürzesten ist|Am Zebrastreifen und an der Ampel sehen dich die Autofahrer gut.
Wie schaust du, bevor du über die Straße gehst?|links, rechts, links|nur nach vorne|nur nach rechts|nach oben|Zuerst links, dann rechts und noch einmal links. Dann ist der Weg frei.
#Schulweg
Was hilft dir, im Dunkeln von Autofahrern gesehen zu werden?|Reflektoren und helle Kleidung|dunkle Kleidung|eine Mütze|leises Gehen|Reflektoren leuchten im Scheinwerferlicht hell auf.
#Einfache Pläne
Von wo aus sieht man einen Raum auf einem Plan?|von oben|von unten|von der Seite|von hinten|Ein Plan zeigt alles so, wie ein Vogel es von oben sieht.
Was erklärt die Legende auf einem Plan?|was die Zeichen bedeuten|wer den Plan gemalt hat|wie spät es ist|eine alte Sage|In der Legende steht, wofür jedes Zeichen auf dem Plan steht.
#Tiere im Herbst: Igel
Was macht der Igel im Winter?|Er hält Winterschlaf.|Er fliegt in den Süden.|Er sammelt Nüsse.|Er bekommt ein weißes Fell.|Der Igel schläft im Winter in einem Laubhaufen.
Was frisst ein Igel am liebsten?|Käfer, Würmer und Schnecken|Gras und Heu|Eicheln und Nüsse|Äpfel und Birnen|Der Igel frisst vor allem kleine Tiere wie Käfer, Würmer und Schnecken.
Wann ist der Igel meistens unterwegs?|nachts|mittags|morgens früh|nur im Winter|Der Igel ist nachtaktiv. Tagsüber schläft er.
Was macht der Igel, wenn er Angst hat?|Er rollt sich zu einer Stachelkugel ein.|Er rennt auf einen Baum.|Er gräbt sich tief ein.|Er springt ins Wasser.|Die Stacheln schützen ihn dann rundherum vor Feinden.
#Mein Körper und meine Zähne
Wie oft am Tag solltest du deine Zähne putzen?|mindestens zweimal|einmal pro Woche|nur abends|nur nach Süßem|Morgens und abends Zähne putzen hält sie gesund.
Wie viele Milchzähne hat ein Kind?|20|10|32|28|Ein Kind hat 20 Milchzähne. Erwachsene haben bis zu 32 Zähne.
Was schadet deinen Zähnen am meisten?|viel Zucker|Wasser trinken|Äpfel essen|Käse essen|Zucker ist Futter für Bakterien, die Löcher in die Zähne machen.
#Mein Körper
Welches Organ pumpt das Blut durch deinen Körper?|das Herz|die Lunge|der Magen|das Gehirn|Das Herz ist ein Muskel und pumpt den ganzen Tag Blut.
#Streit und Konflikte lösen
Was hilft am besten bei einem Streit?|ruhig reden und zuhören|laut schreien|weglaufen und schweigen|schubsen|Wenn beide sagen, was sie stört, und zuhören, findet man eine Lösung.
Welcher Satz ist eine Ich-Botschaft?|Ich bin traurig, weil du mich ausgelacht hast.|Du bist doof!|Du machst immer alles falsch!|Hau ab!|Bei einer Ich-Botschaft sagst du, wie du dich fühlst, ohne zu beleidigen.
#Vielfalt und Respekt
In deiner Klasse sind Kinder aus vielen Ländern. Was ist richtig?|Alle verdienen den gleichen Respekt.|Nur manche dürfen mitspielen.|Man soll sie auslachen.|Alle müssen gleich aussehen.|Jedes Kind ist anders, und alle sind gleich viel wert.
#Klassensprecher wählen
Wie wird bei einer Klassensprecherwahl richtig gewählt?|geheim, jedes Kind hat eine Stimme|Die Lehrerin bestimmt allein.|Wer am lautesten ruft, gewinnt.|Die Größten haben mehr Stimmen.|Bei einer demokratischen Wahl zählt jede Stimme gleich viel.
Wer wird bei einer Wahl Klassensprecher?|wer die meisten Stimmen hat|wer am ältesten ist|wer zuerst kommt|wer die wenigsten Stimmen hat|Die Mehrheit entscheidet. Das ist demokratisch.
#Licht und Schatten
Wie entsteht ein Schatten?|Ein Gegenstand hält das Licht ab.|Das Licht wird bunt.|Der Boden wird nass.|Die Sonne geht aus.|Hinter dem Gegenstand kommt kein Licht an. Dort ist der Schatten.
Die Lampe steht hinter dir. Wo ist dein Schatten?|vor dir|hinter dir|über dir|nirgends|Der Schatten liegt immer auf der Seite, die vom Licht weg zeigt.
Wann ist dein Schatten draußen am kürzesten?|mittags|morgens|abends|bei Vollmond|Mittags steht die Sonne am höchsten. Dann sind Schatten kurz.
#Werkzeuge
Mit welchem Werkzeug schlägt man einen Nagel ins Holz?|Hammer|Säge|Feile|Zange|Mit dem Hammer schlägt man Nägel ein.
Womit macht man raue Holzkanten glatt?|Feile|Hammer|Schraubenzieher|Säge|Mit der Feile reibt man Kanten glatt.
Wofür braucht man eine Säge?|um Holz zu zerteilen|um Nägel einzuschlagen|um Schrauben zu drehen|um Papier zu kleben|Mit den Zähnen der Säge schneidet man Holz durch.
@2.2 Mathematik
#Geteiltaufgaben: verteilen
12 Bonbons werden gerecht an 3 Kinder verteilt. Wie viele bekommt jedes Kind?|4|3|6|9|12 : 3 = 4, denn 3 · 4 = 12.
#Geteiltaufgaben: aufteilen
20 Äpfel kommen in Tüten mit je 5 Äpfeln. Wie viele Tüten braucht man?|4|5|15|3|20 : 5 = 4, denn 4 Tüten mit je 5 Äpfeln sind 20.
#Plus und Minus mit Zehnerübergang
Wie viel ist 38 + 7?|45|44|35|46|38 + 2 = 40, dann noch 5 dazu: 45.
Wie viel ist 52 − 9?|43|47|42|41|52 − 2 = 50, dann noch 7 weg: 43.
Wie viel ist 45 + 27?|72|62|71|73|45 + 20 = 65, dann 65 + 7 = 72.
Wie viel ist 63 − 28?|35|45|25|36|63 − 20 = 43, dann 43 − 8 = 35.
Wie viel ist 29 + 14?|43|33|42|44|29 + 1 = 30, dann 30 + 13 = 43.
#Sachaufgaben
Lea hat 35 Murmeln. Sie bekommt 18 dazu. Wie viele hat sie jetzt?|53|43|17|52|35 + 18 = 53. Rechne 35 + 10 = 45, dann + 8 = 53.
Im Bus sitzen 42 Leute. 15 steigen aus. Wie viele sind noch im Bus?|27|37|33|57|42 − 15 = 27. Rechne 42 − 10 = 32, dann − 5 = 27.
Was schreibst du bei einer Rechengeschichte nach Frage und Rechnung auf?|die Antwort|die Überschrift|ein Bild|das Datum|Frage, Rechnung, Antwort: So löst du Sachaufgaben.
#Einmaleins-Kernaufgaben
Wie viel ist 5 · 6?|30|25|35|11|5 · 6 = 30. Das ist die Hälfte von 10 · 6 = 60.
Wie viel ist 10 · 7?|70|17|77|60|Mal 10 ist leicht: 7 Zehner sind 70.
Wie viel ist 4 · 4?|16|8|12|14|Das ist eine Quadrataufgabe: 4 · 4 = 16.
Wie viel ist 2 · 9?|18|11|16|19|Mal 2 heißt verdoppeln: 9 + 9 = 18.
#Umkehraufgaben (Geteilt)
Wie viel ist 40 : 5?|8|5|9|35|Denk an die Malaufgabe: 8 · 5 = 40. Also ist 40 : 5 = 8.
Welche Umkehraufgabe passt zu 3 · 5 = 15?|15 : 5 = 3|15 − 5 = 10|5 : 3 = 15|15 + 3 = 18|Geteilt ist die Umkehrung von Mal: 15 : 5 = 3.
#Nachbaraufgaben
Du weißt: 5 · 4 = 20. Wie viel ist dann 6 · 4?|24|21|25|30|6 · 4 ist ein Vierer mehr als 5 · 4: 20 + 4 = 24.
#Ebene Figuren
Welche Figur hat keine Ecken?|Kreis|Quadrat|Dreieck|Rechteck|Ein Kreis ist ganz rund und hat keine Ecken.
Wie viele gleich lange Seiten hat ein Quadrat?|4|2|3|6|Beim Quadrat sind alle 4 Seiten gleich lang.
#Weitere Einmaleinsreihen
Wie viel ist 3 · 7?|21|24|18|10|2 · 7 = 14, dazu noch 7: 21.
Wie viel ist 8 · 4?|32|28|36|12|8 · 4 ist das Doppelte von 4 · 4 = 16. Also 32.
Wie viel ist 9 · 6?|54|56|48|45|10 · 6 = 60, einen Sechser weniger: 60 − 6 = 54.
#Uhrzeit
Der große Zeiger zeigt auf die 12, der kleine auf die 3. Wie spät ist es?|3 Uhr|12 Uhr|halb 3|Viertel nach 12|Der kleine Zeiger zeigt die Stunde. Steht der große auf 12, ist es eine volle Stunde.
Es ist halb 5 am Morgen. Was zeigt die Digitaluhr an?|4:30|5:30|5:00|4:15|Halb 5 heißt: Die halbe Stunde bis 5 Uhr ist schon vorbei, also 4:30.
Wie viel Uhr ist „Viertel vor 6“?|5:45|6:15|6:45|5:15|Viertel vor 6 heißt: noch 15 Minuten bis 6 Uhr, also 5:45.
#Zeitspannen
Wie viele Minuten hat eine Stunde?|60|100|30|24|Eine Stunde hat 60 Minuten.
#Körper
Welche Form hat ein Fußball?|Kugel|Würfel|Zylinder|Quader|Ein Fußball ist rund wie eine Kugel.
Welche Form hat eine Konservendose?|Zylinder|Kugel|Würfel|Pyramide|Eine Dose hat einen runden Boden und Deckel: ein Zylinder.
Wie viele Flächen hat ein Würfel?|6|4|8|12|Ein Würfel hat 6 gleich große Quadrate als Flächen, wie die Zahlen 1 bis 6.
#Daten und Zufall
Du würfelst mit einem normalen Würfel. Eine 7 zu würfeln ist …|unmöglich|sicher|möglich|sehr oft|Auf einem normalen Würfel gibt es nur die Zahlen 1 bis 6.
Du würfelst mit einem normalen Würfel. Eine Zahl kleiner als 7 zu würfeln ist …|sicher|unmöglich|selten|verboten|Alle Zahlen von 1 bis 6 sind kleiner als 7. Das passiert also immer.
In einer Strichliste stehen 4 senkrechte Striche und ein Querstrich darüber. Wie viele sind das?|5|4|6|10|Der Querstrich ist der fünfte Strich. So sieht man Fünferbündel schnell.
@2.2 Deutsch
#Adjektive
Welches Wort ist ein Adjektiv (Wiewort)?|bunt|Ball|werfen|und|Adjektive sagen, wie etwas ist: Der Ball ist bunt.
#Adjektive: Gegensätze
Was ist das Gegenteil von „laut“?|leise|schnell|hell|lustig|Laut und leise sind Gegensätze.
Was ist das Gegenteil von „warm“?|kalt|nass|heiß|weich|Warm und kalt sind Gegensätze.
#Adjektive
Welches Adjektiv beschreibt eine Zitrone gut?|sauer|flauschig|süß wie Honig|laut|Zitronen schmecken sauer.
#Rechtschreibstrategie Verlängern
Schreibt man „Hun_“ mit d oder t am Ende?|mit d, weil man „Hunde“ sagt|mit t, weil man es so hört|mit d, weil es kurz ist|mit t, weil es ein Tier ist|Verlängere das Wort: Hunde. Dann hörst du das d deutlich.
Wie schreibt man das Wort richtig?|Wald|Walt|Waldt|Wahlt|Verlängern: Wälder. Man hört ein d, also Wald.
Wie schreibt man das Wort richtig?|Berg|Berk|Bergk|Beerk|Verlängern: Berge. Man hört ein g, also Berg.
Wie schreibt man das Wort richtig?|Kind|Kint|Kindt|Kiend|Verlängern: Kinder. Man hört ein d.
#Rechtschreibstrategie Ableiten
Warum schreibt man „Bäume“ mit äu?|weil es von „Baum“ kommt|weil es lang klingt|weil es ein Nomen ist|weil es viele sind|Ableiten: Baum hat au, also schreibt man Bäume mit äu.
Welches Wort ist richtig geschrieben?|Häuser|Heuser|Häuserr|Hoiser|Häuser kommt von Haus. Darum schreibt man äu.
Welches Wort ist richtig geschrieben?|Hände|Hende|Händde|Hänte|Hände kommt von Hand. Darum schreibt man ä.
#Zusammengesetzte Nomen
Was ergibt „Haus“ + „Tür“?|die Haustür|das Haustür|der Haustür|die Türhaus|Das letzte Wort bestimmt den Begleiter: die Tür, also die Haustür.
Aus welchen Wörtern besteht „Schneemann“?|Schnee und Mann|Schnee und Mond|Schuh und Mann|Schnecke und Mann|Schnee + Mann = Schneemann.
#Wortfelder
Welches Wort gehört zum Wortfeld „sagen“?|flüstern|rennen|essen|schlafen|Flüstern ist eine leise Art zu sagen.
Welches Wort gehört zum Wortfeld „gehen“?|schlendern|rufen|lachen|malen|Schlendern heißt langsam und gemütlich gehen.
#Wörtliche Rede
Welche Zeichen zeigen, was jemand sagt?|Anführungszeichen|Fragezeichen|Klammern|Kommas|Wörtliche Rede steht zwischen Anführungszeichen: „Hallo!“
Mia ruft: „Paul, komm her!“ Wer spricht?|Mia|Paul|beide|niemand|Mia ruft. Paul wird nur angesprochen.
#Märchen
Wie fangen viele Märchen an?|Es war einmal …|Gestern Abend …|Liebe Oma …|Achtung, fertig …|„Es war einmal“ ist ein typischer Märchenanfang.
Wer ist im Märchen „Rotkäppchen“ der Böse?|der Wolf|der Jäger|die Großmutter|der Bär|Der Wolf frisst die Großmutter. Der Jäger rettet sie.
#Fabeln
Wer spricht und handelt in einer Fabel meistens?|Tiere|Roboter|Autos|Planeten|In Fabeln verhalten sich Tiere wie Menschen. Am Ende gibt es eine Lehre.
#Gedichte
Welche Wörter reimen sich?|Haus und Maus|Haus und Hund|Baum und Blatt|Tisch und Stuhl|Haus und Maus klingen am Ende gleich. Das ist ein Reim.
#Sachtexte
Was steht über einem Text und sagt, worum es geht?|die Überschrift|der Absatz|die Zeile|der Punkt|Die Überschrift steht ganz oben und verrät das Thema.
Wie heißt ein Textabschnitt, nach dem eine neue Zeile beginnt?|Absatz|Überschrift|Silbe|Reim|Ein Absatz fasst zusammen, was zusammengehört.
#Anleitungen
Was steht in einer Bastelanleitung?|die Arbeitsschritte der Reihe nach|ein Märchen mit Hexe|ein Gedicht mit Reimen|die Wettervorhersage|Eine Anleitung zeigt Schritt für Schritt, was du tun musst.
#Texte schreiben: Einladung
Was muss unbedingt in eine Einladung zum Geburtstag?|wann und wo gefeiert wird|dein Lieblingsessen|die Farbe deiner Schuhe|wie alt dein Hund ist|Die Gäste müssen wissen, wann und wo sie hinkommen sollen.
#Gesprochene und geschriebene Sprache
Was ist geschriebene Sprache?|ein Brief an Oma|ein Telefonat|ein Lied singen|eine Sprachnachricht|Einen Brief schreibt man auf. Die anderen Dinge spricht man.
#Digitale Kommunikation
Was solltest du in einer Nachricht an Fremde im Internet nicht verraten?|deine Adresse|dein Lieblingstier|deine Lieblingsfarbe|dein Lieblingsspiel|Persönliche Daten wie die Adresse bleiben privat.
@2.2 Sachunterricht
#Lebensräume: Teich
Welches Tier lebt typischerweise am Teich?|Frosch|Eichhörnchen|Maulwurf|Fuchs|Frösche legen ihren Laich ins Wasser und leben am Teich.
#Lebensräume: Wald
An welchem Baum wachsen Eicheln?|Eiche|Buche|Tanne|Birke|Eicheln sind die Früchte der Eiche.
Welches Waldtier hat ein großes Geweih?|Hirsch|Fuchs|Dachs|Wildschwein|Der männliche Hirsch trägt ein Geweih. Er wirft es jedes Jahr ab.
#Lebensräume: Wiese
Welche Pflanze wächst oft auf der Wiese und wird zur Pusteblume?|Löwenzahn|Seerose|Farn|Moos|Der gelbe Löwenzahn wird später zur Pusteblume.
#Vom Ei zum Schmetterling
Was schlüpft aus dem Ei eines Schmetterlings?|eine Raupe|ein kleiner Schmetterling|eine Puppe|eine Kaulquappe|Aus dem Ei schlüpft zuerst eine Raupe.
Was ist die richtige Reihenfolge?|Ei, Raupe, Puppe, Schmetterling|Ei, Puppe, Raupe, Schmetterling|Raupe, Ei, Puppe, Schmetterling|Puppe, Ei, Raupe, Schmetterling|Die Raupe frisst viel, verpuppt sich und wird dann zum Schmetterling.
#Entwicklung von Tieren
Was wird aus einer Kaulquappe?|ein Frosch|ein Fisch|eine Schnecke|ein Käfer|Die Kaulquappe bekommt Beine, verliert den Schwanz und wird ein Frosch.
#Achtsam mit Tieren umgehen
Du findest ein Vogelnest mit Eiern. Was tust du?|Ich lasse es in Ruhe.|Ich nehme die Eier mit.|Ich stelle das Nest woanders hin.|Ich fasse die Eier an.|Die Vogeleltern kommen zurück. Das Nest braucht Ruhe.
#Achtsam mit Pflanzen umgehen
Was ist achtsam im Wald?|auf den Wegen bleiben|Äste von Bäumen abreißen|laut schreien|Blumen ausreißen|Auf den Wegen störst du Tiere und Pflanzen am wenigsten.
#Schwimmen und Sinken
Was schwimmt auf dem Wasser?|ein Korken|ein Stein|ein Schlüssel|eine Münze|Ein Korken ist sehr leicht für seine Größe und schwimmt.
Eine Knetkugel sinkt. Was kannst du tun, damit die Knete schwimmt?|sie zu einem Schiffchen formen|sie fester drücken|sie kleiner rollen|sie nass machen|Als Schiffchen verdrängt die Knete mehr Wasser und schwimmt.
Warum schwimmt ein großes Schiff aus Stahl?|weil es innen hohl ist und viel Wasser verdrängt|weil Stahl leichter als Wasser ist|weil der Motor es hochhält|weil es Flügel hat|Durch seine Form drückt das Schiff viel Wasser weg. Das Wasser trägt es.
#Türme und Mauern bauen
Wie wird ein Turm aus Bausteinen besonders stabil?|unten breit, oben schmal|unten schmal, oben breit|ganz schief|oben die schwersten Steine|Eine breite Grundfläche hält den Turm sicher.
Wie legt man Steine, damit eine Mauer gut hält?|versetzt übereinander|genau übereinander in Säulen|hochkant nebeneinander|mit großen Lücken|Versetzte Steine halten sich gegenseitig fest.
#Wippe und Hebel
Auf der Wippe sitzt ein schweres und ein leichtes Kind. Wie kommen sie ins Gleichgewicht?|Das schwere Kind rückt näher zur Mitte.|Das leichte Kind rückt zur Mitte.|Beide stehen auf.|Das schwere Kind rückt nach außen.|Näher an der Mitte drückt das Gewicht weniger stark.
#Waage
Auf einer Balkenwaage geht eine Seite nach unten. Was bedeutet das?|Diese Seite ist schwerer.|Diese Seite ist leichter.|Beide sind gleich schwer.|Die Waage ist kaputt.|Die schwerere Seite sinkt nach unten.
#Schiefe Ebene und Rad
Wozu hilft eine Rampe?|schwere Dinge leichter hochzubringen|Dinge schneller fallen zu lassen|Wasser zu sparen|Licht zu machen|Über eine schiefe Ebene braucht man weniger Kraft als beim Hochheben.
#Müll trennen
Wohin gehört ein leerer Joghurtbecher aus Plastik?|in den Gelben Sack|in die Biotonne|in die Papiertonne|in den Glascontainer|Verpackungen aus Plastik kommen in den Gelben Sack oder die Gelbe Tonne.
Wohin gehört eine Bananenschale?|in die Biotonne|in den Gelben Sack|in die Papiertonne|in den Glascontainer|Essensreste aus der Natur kommen in den Biomüll und werden zu Erde.
#Recycling
Was passiert mit gesammeltem Altpapier?|Daraus wird neues Papier gemacht.|Es wird ins Meer gekippt.|Es wird gegessen.|Es wird zu Glas.|Das nennt man Recycling: Aus Altem wird Neues.
#Wasser sparen
Wie kannst du Wasser sparen?|beim Zähneputzen den Hahn zudrehen|jeden Tag baden|den Hahn laufen lassen|mit dem Schlauch spielen|Wenn das Wasser nicht unnötig läuft, sparst du viel.
#Berufe und Arbeitsstätten
Wer backt schon ganz früh am Morgen Brötchen?|der Bäcker|der Förster|die Ärztin|der Briefträger|In der Bäckerei beginnt die Arbeit oft mitten in der Nacht.
Welche Notrufnummer rufst du an, wenn es brennt?|112|110|911|100|Die 112 ruft Feuerwehr und Rettungswagen. Die 110 ist die Polizei.
Welche Nummer hat der Notruf der Polizei?|110|112|911|118|Die Polizei erreichst du unter 110.
#Tauschen und Gerechtigkeit
Wann ist ein Tausch von Sammelbildern fair?|wenn beide einverstanden sind|wenn einer den anderen drängt|wenn einer alles bekommt|wenn einer heimlich tauscht|Ein fairer Tausch macht beide Seiten zufrieden.
#Meine Lebensgeschichte
Was steht auf deiner Zeitleiste ganz am Anfang?|deine Geburt|dein erster Schultag|dein letzter Geburtstag|die Sommerferien|Eine Lebens-Zeitleiste beginnt mit dem Tag, an dem du geboren wurdest.
Wie erfährst du, wie es früher war, als deine Großeltern Kinder waren?|Ich frage sie und schaue alte Fotos an.|Ich rate einfach.|Ich schaue in den Kühlschrank.|Ich frage meinen Hund.|Großeltern und alte Fotos erzählen viel über früher.
#Fakten und Fantasie
Welcher Satz ist Fantasie und keine Tatsache?|Ein Drache wohnt in unserem Garten.|Oma ist früher zu Fuß zur Schule gegangen.|Mama hatte als Kind ein Fahrrad.|Opa ist in Hannover geboren.|Drachen gibt es nur in Geschichten. Das ist ausgedacht.
@3.1 Mathematik
#Plus und Minus bis 100
Wie viel ist 47 + 28?|75|65|85|74|47 + 20 = 67, dann noch 8 dazu: 67 + 8 = 75.
Wie viel ist 83 − 37?|46|56|44|54|83 − 30 = 53, dann noch 7 weg: 53 − 7 = 46.
Wie viel ist 56 + 39?|95|85|94|96|Tipp: 56 + 40 = 96, dann 1 weniger, also 95.
#Kleines Einmaleins
Wie viel ist 7 · 8?|56|54|48|64|7 · 8 = 56. Merkhilfe: 5, 6, 7, 8 – also 56 = 7 · 8.
Wie viel ist 6 · 9?|54|56|45|63|6 · 10 = 60, dann eine 6 weniger: 60 − 6 = 54.
Wie viel ist 72 : 8?|9|8|7|6|Umkehraufgabe: 9 · 8 = 72, also ist 72 : 8 = 9.
Welche Aufgabe ist die Tauschaufgabe zu 4 · 7?|7 · 4|28 : 4|4 + 7|7 · 7|Bei der Tauschaufgabe tauschen die Zahlen ihren Platz. Das Ergebnis bleibt gleich: 28.
#Zahlenraum bis 1000
Wie schreibt man 346 in Stufenschrift?|3H 4Z 6E|6H 4Z 3E|3H 6Z 4E|4H 3Z 6E|346 hat 3 Hunderter, 4 Zehner und 6 Einer.
Welche Zahl ist 5H 0Z 8E?|508|580|58|850|5 Hunderter, 0 Zehner, 8 Einer ergeben 508. Die 0 hält den Platz für die Zehner frei.
Wie viele Zehner stecken in 1000?|100|10|1000|50|10 Zehner sind 100. Also stecken in 1000 genau 100 Zehner.
#Zahlen ordnen und vergleichen
Welche Zahl ist die größte?|790|709|789|780|Alle haben 7 Hunderter. Dann vergleicht man die Zehner: 790 hat die meisten Zehner.
Was sind die Nachbarhunderter von 463?|400 und 500|460 und 470|300 und 400|450 und 550|463 liegt zwischen den vollen Hundertern 400 und 500.
Welches Zeichen gehört in die Lücke: 608 _ 680?|<|>|=|+|608 ist kleiner als 680, denn 0 Zehner sind weniger als 8 Zehner.
#Gerade und ungerade Zahlen, Hälfte und Doppeltes
Welche Zahl ist gerade?|438|437|251|699|Eine Zahl ist gerade, wenn sie auf 0, 2, 4, 6 oder 8 endet. 438 endet auf 8.
Was ist die Hälfte von 640?|320|302|340|300|Die Hälfte von 600 ist 300, die Hälfte von 40 ist 20. Zusammen 320.
Was ist das Doppelte von 250?|500|450|520|125|250 + 250 = 500.
#Zahlenfolgen
Wie geht die Zahlenfolge weiter: 120, 140, 160, …?|180|170|200|161|Es kommt immer 20 dazu. 160 + 20 = 180.
#Plus und Minus bis 1000
Wie viel ist 450 + 300?|750|480|720|650|Nur die Hunderter ändern sich: 4 Hunderter + 3 Hunderter = 7 Hunderter, also 750.
Wie viel ist 640 − 250?|390|410|490|380|640 − 200 = 440, dann 440 − 50 = 390.
Welche Zahl fehlt: 380 + ? = 1000|620|720|680|610|Ergänzen: 380 + 20 = 400, 400 + 600 = 1000. Zusammen 620.
#Geld
Wie viele Cent sind 3,50 €?|350 Cent|305 Cent|35 Cent|3500 Cent|3 Euro sind 300 Cent, dazu 50 Cent: zusammen 350 Cent.
Lena bezahlt mit 5 €. Ihr Einkauf kostet 3,20 €. Wie viel Geld bekommt sie zurück?|1,80 €|2,80 €|2,20 €|1,20 €|Von 3,20 € bis 4 € sind es 80 Cent, bis 5 € noch 1 €. Zusammen 1,80 €.
#Längen
Wie viele Millimeter sind 1 Zentimeter?|10 mm|100 mm|5 mm|1000 mm|Auf dem Lineal ist jeder Zentimeter in 10 kleine Striche geteilt. Das sind Millimeter.
Wie viele Zentimeter sind 2,50 m?|250 cm|205 cm|25 cm|2500 cm|2 m sind 200 cm, dazu 50 cm. Zusammen 250 cm.
#Würfelgebäude und Baupläne
Was bedeutet eine Zahl in einem Bauplan für Würfelgebäude?|Wie viele Würfel übereinander stehen|Wie groß ein Würfel ist|Welche Farbe der Würfel hat|Wie viele Würfel nebeneinander liegen|Im Bauplan siehst du das Gebäude von oben. Die Zahl sagt, wie hoch der Turm an dieser Stelle ist.
Ein Bauplan hat die Zahlen 3, 2, 1 und 1. Wie viele Würfel braucht man?|7|4|6|8|Man zählt alle Zahlen zusammen: 3 + 2 + 1 + 1 = 7.
Ein Turm besteht aus 4 Würfeln genau übereinander. Was siehst du von oben?|Ein Quadrat|Vier Quadrate|Ein langes Rechteck|Ein Dreieck|Von oben siehst du nur die oberste Fläche des Turms. Das ist ein Quadrat.
@3.1 Deutsch
#Alphabet und Nachschlagen
Welcher Buchstabe kommt im Alphabet direkt nach M?|N|L|O|P|Das Alphabet geht so: … K, L, M, N, O …
Welches Wort steht im Wörterbuch ganz vorne?|Ameise|Apfel|Banane|Birne|Ameise und Apfel beginnen beide mit A. Dann schaut man auf den 2. Buchstaben: m kommt vor p.
Zwei Wörter beginnen mit demselben Buchstaben. Wonach ordnest du sie?|Nach dem zweiten Buchstaben|Nach der Wortlänge|Nach dem letzten Buchstaben|Nach der Silbenzahl|Ist der erste Buchstabe gleich, entscheidet der zweite. Ist der auch gleich, der dritte.
#Laute und Buchstaben
Welcher Buchstabe ist ein Vokal?|e|t|m|s|Die Vokale (Selbstlaute) sind a, e, i, o und u.
Welcher Buchstabe ist ein Umlaut?|ü|u|ei|au|Umlaute sind ä, ö und ü.
Welches Wort hat einen Zwielaut?|Haus|Hand|Hose|Hut|In Haus steckt au. Das ist ein Zwielaut, genau wie ei und eu.
Wie viele Vokale (Selbstlaute) gibt es im Alphabet, ohne die Umlaute?|5|3|7|10|a, e, i, o, u – das sind fünf Vokale.
#Silben und Doppelkonsonant
Wie trennt man das Wort Tanne richtig?|Tan-ne|Ta-nne|Tann-e|T-anne|Bei Doppelkonsonanten trennt man zwischen den beiden gleichen Buchstaben.
Wie viele Silben hat das Wort Schokolade?|4|3|5|2|Scho-ko-la-de: Klatsche mit, dann hörst du vier Silben.
Welches Wort ist richtig geschrieben?|kommen|komen|kohmen|kommmen|Das o in kommen klingt kurz. Danach folgt oft ein doppelter Mitlaut: mm.
Warum schreibt man Teller mit ll?|Weil das e kurz gesprochen wird|Weil das e lang gesprochen wird|Weil es ein Verb ist|Weil es am Satzanfang steht|Nach einem kurzen Vokal steht oft ein doppelter Mitlaut, zum Beispiel ll, mm oder nn.
#Nomen und Artikel
Welches Wort ist ein Nomen?|Baum|laufen|schön|unter|Nomen sind Namen für Menschen, Tiere, Pflanzen und Dinge. Man kann der, die oder das davorsetzen: der Baum.
Welches Wort ist ein unbestimmter Artikel?|eine|die|das|der|Unbestimmte Artikel sind ein und eine. Der, die, das sind bestimmte Artikel.
Wie heißt die Mehrzahl von Maus?|Mäuse|Mause|Mäusen|Mäuser|Eine Maus, viele Mäuse. Aus au wird in der Mehrzahl äu.
Wie heißt die Mehrzahl von Kind?|Kinder|Kinds|Kinde|Kindern|Ein Kind, viele Kinder.
Wie schreibt man Nomen?|Immer groß|Immer klein|Nur am Satzanfang groß|Nur in der Mehrzahl groß|Nomen schreibt man immer mit großem Anfangsbuchstaben.
#Verben
Wie heißt die Grundform von „du läufst“?|laufen|läufen|lauft|gelaufen|Die Grundform eines Verbs findest du im Wörterbuch. Sie endet meist auf -en: laufen.
Ich gehe, du …?|gehst|gehe|geht|gehen|Zu du gehört die Endung -st: du gehst.
Welches Wort ist ein Verb?|springen|Sprung|lustig|neben|Verben sagen, was jemand tut. Springen ist ein Tunwort.
#Adjektive
Welches Wort ist ein Adjektiv?|leise|Leiter|lesen|links|Adjektive sagen, wie etwas ist. Man kann sagen: Die Musik ist leise.
Groß – größer – …?|am größten|am großesten|am größer|am meisten groß|Die Vergleichsstufen heißen: groß, größer, am größten.
Gut – besser – …?|am besten|am gutesten|am bessersten|am güten|Gut ist eine Ausnahme: gut, besser, am besten.
#Verlängern
Schreibt man Hun_ mit d oder t?|Hund, weil man Hunde sagt|Hunt, weil man es so hört|Hund, weil es ein Tier ist|Hunt, weil es kurz ist|Verlängere das Wort: Hunde. Jetzt hörst du deutlich das d.
Welches Wort ist richtig geschrieben?|Korb|Korp|Korbp|Korrb|Mehrzahl bilden: die Körbe. Da hört man das b.
#Erlebniserzählung
In welchem Teil einer Erlebniserzählung steht das Spannendste?|Im Hauptteil|In der Einleitung|Im Schluss|In der Überschrift|Im Hauptteil passiert das Wichtigste. Dort steigt die Spannung bis zum Höhepunkt.
Was gehört in die Einleitung einer Erzählung?|Wer, wo und wann|Wie die Geschichte ausgeht|Nur der Höhepunkt|Eine Liste mit Wörtern|In der Einleitung erfährt der Leser, wer dabei ist, wo und wann es passiert.
Was hilft dir, bevor du eine Geschichte schreibst?|Ein Schreibplan|Ein Wörterbuch auswendig lernen|Sofort den Schluss schreiben|Die Überschrift weglassen|Im Schreibplan notierst du Ideen für Einleitung, Hauptteil und Schluss.
#Lesen: Märchen und Lesestrategien
Wie beginnen viele Märchen?|Es war einmal …|Gestern im Fernsehen …|Liebe Oma …|Heute habe ich …|„Es war einmal“ ist ein typischer Märchenanfang.
Welches Märchen stammt von den Brüdern Grimm?|Hänsel und Gretel|Pippi Langstrumpf|Das Sams|Die kleine Hexe|Die Brüder Grimm haben viele Märchen gesammelt, zum Beispiel Hänsel und Gretel.
Du findest beim Lesen ein Wort, das du nicht kennst. Was tust du?|Nachschlagen oder nachfragen|Den Text weglegen|Das Wort einfach erfinden|Schneller weiterlesen|Im Wörterbuch nachschlagen oder jemanden fragen hilft, den Text zu verstehen.
Warum schaust du dir vor dem Lesen Überschrift und Bilder an?|Um zu vermuten, worum es geht|Um die Seiten zu zählen|Um den Text zu überspringen|Um die Wörter zu zählen|So weißt du schon vorher ungefähr, worum es geht. Dann verstehst du den Text leichter.
@3.1 Sachunterricht
#Schulweg und Verkehr
Welche Form hat ein Stoppschild?|Achteckig|Dreieckig|Rund|Viereckig|Das Stoppschild hat acht Ecken. So erkennt man es sogar von hinten.
Welcher Schulweg ist der beste?|Der sicherste, auch wenn er länger ist|Immer der kürzeste|Der mit den meisten Straßen|Der quer über die Wiese|Sicherheit geht vor. Ampeln und Zebrastreifen machen einen Weg sicherer.
Wie gehst du sicher über einen Zebrastreifen?|Anhalten, schauen, Blickkontakt suchen|Schnell rennen, ohne zu schauen|Nur nach links schauen|Mitten auf dem Streifen stehen bleiben|Bleib am Rand stehen, schau nach beiden Seiten und warte, bis die Autos halten.
Die Fußgängerampel zeigt Rot. Was tust du?|Stehen bleiben und warten|Schnell rübergehen|Nur schauen, ob Autos kommen|Über die Straße rennen|Bei Rot bleibt man stehen, auch wenn kein Auto kommt. Du bist auch ein Vorbild für Kleinere.
#Pläne und Karten
Was erklärt die Legende einer Karte?|Was die Zeichen bedeuten|Wer die Karte gemalt hat|Eine alte Sage|Wie alt die Karte ist|Die Legende ist die Zeichenerklärung. Dort steht zum Beispiel, welches Zeichen eine Kirche ist.
Aus welcher Sicht ist eine Karte gezeichnet?|Von oben|Von der Seite|Von unten|Von vorne|Eine Karte zeigt die Welt so, wie ein Vogel sie von oben sieht.
Welche Himmelsrichtung liegt gegenüber von Norden?|Süden|Osten|Westen|Nordosten|Norden und Süden liegen sich gegenüber, Osten und Westen auch.
In welcher Himmelsrichtung geht die Sonne auf?|Im Osten|Im Westen|Im Norden|Im Süden|Die Sonne geht im Osten auf und im Westen unter.
Wohin zeigt die Nadel eines Kompasses?|Nach Norden|Nach Süden|Zur Sonne|Nach Hause|Die Kompassnadel ist magnetisch und zeigt immer nach Norden.
Welche Himmelsrichtung kommt im Uhrzeigersinn nach Osten?|Süden|Norden|Westen|Nordosten|Merksatz: Nie Ohne Seife Waschen – Norden, Osten, Süden, Westen.
#Heimatort Hannover
Welcher Fluss fließt durch Hannover?|Die Leine|Der Rhein|Die Elbe|Die Donau|Die Leine fließt mitten durch Hannover.
Hannover ist die Hauptstadt von …|Niedersachsen|Bayern|Hamburg|Sachsen|Hannover ist die Landeshauptstadt von Niedersachsen.
Wie heißt der große See mitten in Hannover?|Maschsee|Bodensee|Steinhuder Meer|Chiemsee|Der Maschsee liegt in Hannover. Das Steinhuder Meer liegt nicht in der Stadt, sondern weiter weg.
Wie heißen die berühmten Gärten in Hannover?|Herrenhäuser Gärten|Englischer Garten|Palmengarten|Zwinger|Die Herrenhäuser Gärten sind über 300 Jahre alt und sehr berühmt.
Wie heißt die rote Linie auf dem Boden, die durch Hannovers Innenstadt führt?|Der Rote Faden|Die Rote Spur|Der Rote Weg|Die Rote Schlange|Der Rote Faden ist eine aufgemalte Linie. Er führt zu vielen Sehenswürdigkeiten.
#Lebensraum Wald und Wiese
Welcher Baum ist ein Nadelbaum?|Fichte|Eiche|Buche|Ahorn|Die Fichte hat Nadeln statt Blätter. Eiche, Buche und Ahorn sind Laubbäume.
An welchem Baum wachsen Eicheln?|An der Eiche|An der Kastanie|An der Birke|An der Tanne|Eicheln sind die Früchte der Eiche. Eichhörnchen und Wildschweine fressen sie gern.
Was machen die meisten Laubbäume im Herbst?|Sie verlieren ihre Blätter|Sie bekommen neue Blüten|Sie wachsen am schnellsten|Sie bekommen Nadeln|Im Herbst färben sich die Blätter und fallen ab. So kommt der Baum gut durch den Winter.
Welches Tier lebt bei uns im Wald?|Reh|Kamel|Pinguin|Zebra|Rehe leben in unseren Wäldern. Die anderen Tiere leben in fernen Ländern.
Wie heißt das oberste Stockwerk des Waldes?|Baumschicht|Moosschicht|Krautschicht|Strauchschicht|Der Wald hat Stockwerke: Moos, Kräuter, Sträucher und ganz oben die Baumkronen.
Welche Pflanze wächst häufig auf einer Wiese?|Löwenzahn|Kaktus|Seerose|Palme|Löwenzahn wächst auf fast jeder Wiese. Seine Samen fliegen wie kleine Schirme.
#Zeit und Jahreslauf
Warum gibt es Tag und Nacht?|Weil sich die Erde dreht|Weil die Sonne ausgeht|Weil der Mond die Sonne verdeckt|Weil Wolken die Sonne verstecken|Die Erde dreht sich. Die Seite zur Sonne hat Tag, die andere Seite hat Nacht.
Wie lange braucht die Erde für eine Drehung um sich selbst?|Etwa 24 Stunden|Etwa 1 Stunde|Etwa 1 Woche|Etwa 1 Jahr|Eine Drehung dauert etwa einen Tag, also 24 Stunden.
Welche Jahreszeit kommt nach dem Herbst?|Winter|Frühling|Sommer|Herbst|Die Reihenfolge ist: Frühling, Sommer, Herbst, Winter.
Wie viele Tage hat ein normales Jahr?|365|356|300|400|Ein Jahr hat 365 Tage. In einem Schaltjahr sind es 366.
#Klassengemeinschaft
Wozu gibt es einen Klassenrat?|Um gemeinsam Probleme zu lösen|Um Noten zu verteilen|Um Hausaufgaben zu machen|Um den Lehrer zu wählen|Im Klassenrat besprechen alle Kinder zusammen, was gut läuft und was besser werden soll.
Was bedeutet es, wenn die Klassensprecherwahl geheim ist?|Niemand sieht, wen du wählst|Nur der Lehrer darf wählen|Die Wahl findet nachts statt|Man darf mehrmals wählen|Bei einer geheimen Wahl schreibt jeder still seinen Zettel. So kann jeder frei entscheiden.
Warum hat eine Klasse Regeln?|Damit alle gut zusammen lernen können|Damit es mehr Strafen gibt|Damit niemand spielen darf|Damit der Unterricht länger dauert|Regeln helfen, dass sich alle wohlfühlen und fair miteinander umgehen.
@3.1 Englisch
#Begrüßen und Vorstellen
Jemand fragt: „What's your name?“ Was antwortest du?|My name is Tom.|I'm fine.|I'm eight.|Goodbye!|„What's your name?“ heißt „Wie heißt du?“. Du sagst deinen Namen.
Jemand fragt: „How are you?“ Was antwortest du?|I'm fine, thank you.|My name is Anna.|I'm from Hanover.|It's red.|„How are you?“ heißt „Wie geht es dir?“. „I'm fine“ heißt „Mir geht es gut“.
Was heißt „Goodbye“?|Auf Wiedersehen|Guten Morgen|Danke|Hallo|Mit „Goodbye“ verabschiedet man sich.
Was heißt „Good morning“?|Guten Morgen|Gute Nacht|Guten Abend|Gute Besserung|„Morning“ ist der Morgen. „Good morning“ sagt man am Vormittag.
#Classroom phrases
Die Lehrerin sagt: „Stand up!“ Was sollst du tun?|Aufstehen|Hinsetzen|Zuhören|Malen|„Stand up“ heißt „Steh auf“.
Was heißt „Open your book“?|Öffne dein Buch|Schließe dein Buch|Lies dein Buch|Hol dein Buch|„Open“ heißt öffnen, „book“ heißt Buch.
Was heißt „Listen!“?|Hör zu!|Schau her!|Sei leise!|Sprich!|„Listen“ heißt zuhören.
Was heißt „Sit down, please“?|Setz dich bitte|Steh bitte auf|Komm bitte her|Geh bitte raus|„Sit down“ heißt „setz dich“, „please“ heißt „bitte“.
#Zahlen 1–20
Welche Zahl ist „seven“?|7|6|9|11|„Seven“ ist die Sieben. Klingt fast wie „sieben“.
Wie heißt die Zahl 12 auf Englisch?|twelve|twenty|eleven|two|12 heißt „twelve“. 11 heißt „eleven“, 20 heißt „twenty“.
Welche Zahl ist „fifteen“?|15|50|5|14|„Fifteen“ ist 15. Zahlen mit -teen liegen zwischen 13 und 19.
Three plus four is …?|seven|six|eight|five|3 + 4 = 7, also „seven“.
Wie heißt die Zahl 20 auf Englisch?|twenty|twelve|two|thirty|20 heißt „twenty“.
#Farben
Was heißt „red“?|rot|blau|grün|gelb|„Red“ ist rot, wie eine Erdbeere.
Was heißt „blue“?|blau|braun|schwarz|lila|„Blue“ ist blau, wie der Himmel.
Wie heißt gelb auf Englisch?|yellow|green|orange|white|Gelb heißt „yellow“.
What colour is a banana?|yellow|blue|black|pink|Eine Banane ist gelb, also „yellow“.
Was heißt „green“?|grün|grau|rot|weiß|„Green“ ist grün, wie Gras.
#Schulsachen
Was ist ein „pencil“?|Ein Bleistift|Ein Lineal|Ein Radiergummi|Eine Schere|Mit einem „pencil“ schreibst oder malst du.
Was ist ein „rubber“?|Ein Radiergummi|Ein Kleber|Ein Heft|Ein Spitzer|Im britischen Englisch heißt der Radiergummi „rubber“.
Was ist ein „ruler“?|Ein Lineal|Ein Stift|Ein Buch|Eine Tafel|Mit einem „ruler“ ziehst du gerade Linien.
Wie heißt Schultasche auf Englisch?|schoolbag|pencil case|schoolbook|classroom|„School“ ist die Schule, „bag“ ist die Tasche.
#Feste: Halloween und Christmas
An welchem Tag ist Halloween?|Am 31. Oktober|Am 24. Dezember|Am 1. Januar|Am 14. Februar|Halloween feiert man am Abend des 31. Oktober.
Was rufen Kinder an Halloween an der Haustür?|Trick or treat!|Happy birthday!|Merry Christmas!|Good night!|„Trick or treat“ heißt ungefähr „Süßes oder Saures“.
Wie heißt Kürbis auf Englisch?|pumpkin|pancake|potato|peach|Zu Halloween schnitzt man Gesichter in einen „pumpkin“.
Was heißt „Merry Christmas“?|Frohe Weihnachten|Frohe Ostern|Alles Gute zum Geburtstag|Gutes neues Jahr|„Christmas“ ist Weihnachten, „merry“ heißt froh.
Wo finden Kinder in England am Weihnachtsmorgen oft kleine Geschenke?|In einem Strumpf|In einem Schuh vor der Tür|Unter dem Kopfkissen|In einem Osternest|In England hängt man einen Strumpf (stocking) auf. Am Morgen des 25. Dezember sind Geschenke darin.
@3.2 Mathematik
#Schriftliche Addition
Rechne schriftlich: 345 + 278 = ?|623|613|523|633|Einer: 5 + 8 = 13, schreibe 3, merke 1. Zehner: 4 + 7 + 1 = 12, schreibe 2, merke 1. Hunderter: 3 + 2 + 1 = 6.
Du rechnest schriftlich plus. Bei den Einern rechnest du 7 + 8. Was machst du?|5 schreiben, 1 merken|15 schreiben|1 schreiben, 5 merken|8 schreiben, 7 merken|7 + 8 = 15. Die 5 Einer schreibst du hin, den 1 Zehner nimmst du als Übertrag mit.
Rechne schriftlich: 236 + 125 + 304 = ?|665|655|565|675|Einer: 6 + 5 + 4 = 15, schreibe 5, merke 1. Zehner: 3 + 2 + 0 + 1 = 6. Hunderter: 2 + 1 + 3 = 6.
#Schriftliche Subtraktion
Rechne schriftlich: 724 − 358 = ?|366|376|434|466|Probe: 366 + 358 = 724. Es stimmt!
Rechne: 500 − 237 = ?|263|273|337|363|Probe: 263 + 237 = 500.
Mit welcher Aufgabe machst du die Probe zu 812 − 345 = 467?|467 + 345|812 + 345|467 − 345|812 + 467|Bei der Probe rechnet man mit der Umkehraufgabe. 467 + 345 muss wieder 812 ergeben.
#Runden und Überschlagen
Runde 347 auf Zehner.|350|340|300|400|Die Einerziffer ist 7. Bei 5 bis 9 rundet man auf. Also 350.
Runde 347 auf Hunderter.|300|350|400|340|Die Zehnerziffer ist 4. Bei 0 bis 4 rundet man ab. Also 300.
Runde 650 auf Hunderter.|700|600|650|750|Die Zehnerziffer ist 5. Bei 5 rundet man auf. Also 700.
Überschlage: 398 + 203 ist ungefähr …|600|500|700|400|398 ist fast 400, 203 ist fast 200. 400 + 200 = 600.
#Malnehmen und Teilen bis 1000
Wie viel ist 4 · 30?|120|12|34|150|4 · 3 = 12, also sind 4 · 3 Zehner = 12 Zehner = 120.
Wie viel ist 240 : 6?|40|4|30|60|24 : 6 = 4, also sind 24 Zehner : 6 = 4 Zehner = 40.
Wie viel ist 7 · 60?|420|360|480|4200|7 · 6 = 42, also 7 · 60 = 420.
Wie viel ist 23 : 5?|4 Rest 3|5 Rest 2|4 Rest 2|3 Rest 8|4 · 5 = 20. Bis 23 fehlen noch 3. Das ist der Rest.
Rechne halbschriftlich: 6 · 14 = ?|84|74|64|90|6 · 10 = 60 und 6 · 4 = 24. Zusammen 60 + 24 = 84.
#Gewichte
Wie viele Gramm sind 1 Kilogramm?|1000 g|100 g|10 g|500 g|1 kg = 1000 g.
Wie viele Gramm sind 2 kg 500 g?|2500 g|2050 g|250 g|2005 g|2 kg sind 2000 g. Dazu 500 g ergibt 2500 g.
Was wiegt ungefähr 1 Kilogramm?|Eine Packung Zucker|Ein Blatt Papier|Ein Fahrrad|Ein Radiergummi|Eine Packung Zucker aus dem Supermarkt wiegt meistens genau 1 kg.
#Zeit
Wie viele Sekunden hat eine Minute?|60|100|10|30|1 Minute = 60 Sekunden.
Die Digitaluhr zeigt 14:30. Wie sagt man dazu?|Halb drei am Nachmittag|Halb zwei am Nachmittag|Viertel nach zwei|Halb vier am Nachmittag|14 Uhr ist 2 Uhr nachmittags. 30 Minuten später ist es halb drei.
Die Stunde beginnt um 8:15 Uhr und endet um 9:00 Uhr. Wie lange dauert sie?|45 Minuten|15 Minuten|60 Minuten|35 Minuten|Von 8:15 bis 9:00 Uhr fehlen 45 Minuten bis zur vollen Stunde.
Wie viele Tage hat der Monat Juni?|30|31|28|29|Der Juni hat 30 Tage. Du kannst es mit den Fingerknöcheln nachzählen.
#Achsensymmetrie
Welcher Großbuchstabe ist achsensymmetrisch?|A|F|G|R|Beim A kannst du eine Spiegelachse senkrecht durch die Mitte legen. Beide Hälften sind gleich.
Was macht eine Spiegelachse?|Sie teilt eine Figur in zwei spiegelgleiche Hälften|Sie macht eine Figur doppelt so groß|Sie dreht eine Figur im Kreis|Sie zeigt die längste Seite|Wenn du an der Spiegelachse faltest, liegen beide Hälften genau aufeinander.
#Ebene Figuren
Welche Figur hat vier gleich lange Seiten und vier rechte Winkel?|Quadrat|Dreieck|Kreis|Fünfeck|Beim Quadrat sind alle vier Seiten gleich lang. Alle Ecken sind rechte Winkel.
#Kombinatorik
Mia hat 3 T-Shirts und 2 Hosen. Wie viele verschiedene Kombinationen kann sie anziehen?|6|5|3|8|Zu jedem T-Shirt passen 2 Hosen: 3 · 2 = 6 Möglichkeiten.
Drei Kinder stellen sich in eine Reihe. Wie viele verschiedene Reihenfolgen gibt es?|6|3|9|4|Für Platz 1 gibt es 3 Kinder, für Platz 2 noch 2, für Platz 3 noch 1. 3 · 2 · 1 = 6.
#Daten
In einer Strichliste sind 4 Striche mit einem Querstrich verbunden. Für welche Zahl steht das?|5|4|10|6|Der Querstrich ist der fünfte Strich. So kann man schnell in Fünfern zählen.
In einem Säulendiagramm über Lieblingstiere ist die Säule für Katze am höchsten. Was bedeutet das?|Die meisten Kinder mögen Katzen|Katzen sind die größten Tiere|Niemand mag Katzen|Katzen sind am schnellsten|Je höher die Säule, desto mehr Kinder haben dieses Tier gewählt.
#Sachaufgaben
Ein Bus hat 48 Sitzplätze. Wie viele Plätze haben 3 Busse zusammen?|144|124|51|154|3 · 40 = 120 und 3 · 8 = 24. Zusammen 144.
Tom hat 20 €. Er kauft 3 Hefte zu je 2 € und ein Buch für 9 €. Wie viel Geld bleibt übrig?|5 €|9 €|3 €|11 €|Die Hefte kosten 3 · 2 € = 6 €. 6 € + 9 € = 15 €. 20 € − 15 € = 5 €.
@3.2 Deutsch
#Präsens und Präteritum
Ich lache. Wie heißt das im Präteritum?|ich lachte|ich lache|ich lachen|ich luchte|Im Präteritum bekommt lachen die Endung -te: ich lachte.
Ich gehe. Wie heißt das im Präteritum?|ich ging|ich gehte|ich gang|ich gegangen|Gehen ist unregelmäßig: ich gehe, ich ging.
„Wir spielen Fußball.“ In welcher Zeitform steht der Satz?|Präsens|Präteritum|Futur|Perfekt|Der Satz erzählt, was jetzt passiert. Das ist die Gegenwart, das Präsens.
Sie singt. Wie heißt das im Präteritum?|sie sang|sie singte|sie sung|sie sangte|Singen ist unregelmäßig: sie singt, sie sang.
#Wortfamilie und Wortstamm
Welches Wort gehört NICHT zur Wortfamilie fahren?|Farbe|Fahrt|Fahrrad|Fähre|Fahrt, Fahrrad und Fähre haben den Stamm fahr. Farbe hat damit nichts zu tun.
Was ist der gemeinsame Wortstamm von Spieler, spielen und Spielplatz?|spiel|platz|spie|er|Der Wortstamm ist der Teil, der in allen Wörtern der Familie vorkommt: spiel.
Welches Wort gehört zur Wortfamilie backen?|Bäcker|Becher|Bach|Backe|Ein Bäcker backt. Beide Wörter haben den Stamm back. Die Backe im Gesicht ist ein ganz anderes Wort.
#Ableiten: ä und äu
Warum schreibt man Hände mit ä?|Weil es von Hand kommt|Weil man e hört|Weil es ein Verb ist|Weil es lang ist|Leite ab: Hände kommt von Hand. Aus a wird ä.
Warum schreibt man Bäume mit äu?|Weil es von Baum kommt|Weil man oi hört|Weil es viele sind|Weil es groß ist|Bäume kommt von Baum. Aus au wird äu.
Welches Wort ist richtig geschrieben?|Wälder|Welder|Wellder|Wäller|Wälder kommt von Wald. Darum schreibt man ä.
#Dehnungs-h, ie und Merkwörter
Welches Wort hat ein Dehnungs-h?|fahren|fallen|Farbe|finden|In fahren steht nach dem langen a ein h. Man hört es nicht, aber man schreibt es.
Welches Wort ist richtig geschrieben?|Sahne|Sane|Sanne|Saane|Sahne schreibt man mit Dehnungs-h. Das muss man sich merken.
Welches Wort ist richtig geschrieben?|Biene|Bine|Bihne|Bienne|Das lange i schreibt man meistens als ie.
Welches Wort hat ein langes i, das man nur mit i schreibt?|Tiger|Liebe|Spiel|Wiese|Tiger ist ein Merkwort. Das lange i wird hier ohne e geschrieben.
Wie schreibt man das Wort richtig: Kommt … mit?|ihr|ier|ir|iehr|Ihr ist ein Merkwort mit ih.
#Satzarten
Welches Zeichen steht am Ende eines Fragesatzes?|Fragezeichen|Punkt|Ausrufezeichen|Komma|Nach einer Frage steht ein Fragezeichen.
„Pass auf!“ Was für ein Satz ist das?|Ausrufesatz|Fragesatz|Aussagesatz|Nebensatz|Ein Ausruf oder eine Aufforderung endet mit einem Ausrufezeichen.
„Ich habe einen Hund.“ Was für ein Satz ist das?|Aussagesatz|Fragesatz|Ausrufesatz|Befehlssatz|Der Satz teilt etwas mit und endet mit einem Punkt.
#Wörtliche Rede
Welche Zeichen setzt man um die wörtliche Rede?|Anführungszeichen|Klammern|Kommas|Bindestriche|Die Redezeichen heißen Anführungszeichen. Sie zeigen, was jemand genau sagt.
Mia ruft: „Komm her!“ Welcher Teil ist die wörtliche Rede?|Komm her!|Mia ruft|Mia|ruft: Komm|Die wörtliche Rede ist das, was Mia genau sagt. Es steht in den Anführungszeichen.
#Subjekt und Prädikat
Was ist das Subjekt im Satz „Der Hund bellt laut.“?|Der Hund|bellt|laut|bellt laut|Frage: Wer oder was bellt? Der Hund. Das ist das Subjekt.
Was ist das Prädikat im Satz „Lena malt ein Bild.“?|malt|Lena|ein Bild|Bild|Das Prädikat sagt, was jemand tut. Lena malt.
Wozu macht man die Umstellprobe?|Um Satzglieder zu finden|Um Wörter zu trennen|Um Fehler zu zählen|Um Reime zu finden|Wörter, die beim Umstellen zusammenbleiben, bilden ein Satzglied.
#Wortfelder
Welches Wort passt NICHT zum Wortfeld gehen?|essen|schleichen|rennen|schlendern|Schleichen, rennen und schlendern sind Arten, sich zu Fuß zu bewegen. Essen nicht.
Welches Wort gehört zum Wortfeld sagen?|flüstern|hüpfen|schlafen|malen|Flüstern ist eine Art zu sprechen, also zu sagen.
#Beschreiben
In welcher Zeitform schreibt man eine Tierbeschreibung?|Präsens|Präteritum|Futur|Perfekt|Eine Beschreibung sagt, wie etwas jetzt ist. Darum schreibt man im Präsens.
Was gehört NICHT in eine Tierbeschreibung?|Ein erfundenes Abenteuer|Die Farbe des Fells|Die Größe des Tieres|Was das Tier frisst|Eine Beschreibung soll genau und sachlich sein. Erfundene Abenteuer gehören in eine Geschichte.
#Gedichte und Sachtexte
Wie nennt man eine Zeile in einem Gedicht?|Vers|Strophe|Kapitel|Absatz|Eine Gedichtzeile heißt Vers. Mehrere Verse bilden eine Strophe.
Wie nennt man mehrere Verse, die in einem Gedicht zusammenstehen?|Strophe|Reim|Satz|Titel|Eine Strophe ist ein Abschnitt im Gedicht, der aus mehreren Versen besteht.
Welches Wort reimt sich auf Haus?|Maus|Hose|Hund|Hase|Haus und Maus klingen am Ende gleich: -aus.
Wozu liest man einen Sachtext?|Um etwas zu erfahren|Um zu reimen|Um ein Märchen zu hören|Um zu singen|Sachtexte geben Informationen, zum Beispiel über Tiere oder Länder.
@3.2 Sachunterricht
#Wasser
Was passiert mit Wasser bei 0 °C?|Es gefriert zu Eis|Es kocht|Es verdampft sofort|Es wird zu Sand|Bei 0 Grad wird flüssiges Wasser fest. Es wird zu Eis.
Bei wie viel Grad kocht Wasser?|Bei 100 °C|Bei 50 °C|Bei 0 °C|Bei 30 °C|Bei 100 Grad kocht Wasser und wird zu Wasserdampf.
Welchen Zustand hat Wasserdampf?|Gasförmig|Fest|Flüssig|Klebrig|Wasser gibt es fest (Eis), flüssig (Wasser) und gasförmig (Dampf).
Wie entstehen Wolken?|Wasser verdunstet, steigt auf und kühlt ab|Rauch aus Schornsteinen sammelt sich|Der Wind bläst Schnee in die Luft|Die Sonne macht sie aus Licht|Warmes Wasser verdunstet. Oben in der kalten Luft bilden sich winzige Tröpfchen. Das sind Wolken.
Was passiert im Wasserkreislauf, wenn die Tropfen in der Wolke zu schwer werden?|Es regnet|Die Wolke verschwindet sofort|Das Wasser verdunstet|Es wird windig|Schwere Tropfen fallen als Regen herunter. Dann beginnt der Kreislauf von vorn.
Wie kannst du zu Hause Wasser sparen?|Duschen statt baden|Den Wasserhahn laufen lassen|Jeden Tag baden|Mit dem Gartenschlauch spielen|Für ein Vollbad braucht man viel mehr Wasser als für eine kurze Dusche.
#Menschlicher Körper
Was bewegt unsere Knochen?|Die Muskeln|Die Haare|Die Nägel|Das Blut|Muskeln ziehen an den Knochen. So können wir uns bewegen.
Was schützt der Schädel?|Das Gehirn|Das Herz|Den Magen|Die Lunge|Der Schädel ist wie ein harter Helm für das Gehirn.
Wie heißt die Stelle, an der zwei Knochen beweglich verbunden sind?|Gelenk|Muskel|Sehne|Ader|Knie, Ellenbogen und Schulter sind Gelenke. Ohne Gelenke wären wir steif.
Wie viele Sinne hat der Mensch nach der üblichen Zählung?|Fünf|Drei|Zehn|Sieben|Sehen, Hören, Riechen, Schmecken und Tasten – das sind die fünf Sinne.
Mit welchem Sinnesorgan schmeckst du?|Mit der Zunge|Mit den Ohren|Mit der Haut|Mit den Augen|Auf der Zunge gibt es viele kleine Geschmacksknospen.
#Gesunde Ernährung
Was ist das beste Getränk gegen Durst?|Wasser|Limonade|Cola|Kakao|Wasser löscht den Durst und hat keinen Zucker.
Wovon sollte man nur wenig essen?|Süßigkeiten|Gemüse|Obst|Vollkornbrot|Süßigkeiten stehen in der Ernährungspyramide ganz oben. Davon isst man nur wenig.
Welches Pausenbrot ist am gesündesten?|Vollkornbrot mit Käse und ein Apfel|Schokoriegel und Limo|Chips und Cola|Kuchen und Gummibärchen|Vollkornbrot macht lange satt. Obst gibt Vitamine.
Wie viel Schlaf brauchen Grundschulkinder ungefähr pro Nacht?|Etwa 10 Stunden|Etwa 5 Stunden|Etwa 3 Stunden|Etwa 16 Stunden|Kinder brauchen viel Schlaf, damit Körper und Gehirn sich erholen.
#Pflanzen und Tiere pflegen
Was braucht eine Bohne unbedingt, damit sie keimt?|Wasser|Dünger|Musik|Zucker|Zum Keimen braucht die Bohne Wasser, Luft und Wärme.
Was wächst bei einer keimenden Bohne zuerst heraus?|Die Wurzel|Die Blüte|Die Frucht|Das Blatt|Zuerst kommt die Wurzel. Sie hält die Pflanze fest und nimmt Wasser auf.
Warum sollte man ein Kaninchen nicht allein halten?|Weil Kaninchen Gesellschaft brauchen|Weil es sonst zu dick wird|Weil es sonst zu laut ist|Weil es sonst wegfliegt|Kaninchen leben gern in Gruppen. Allein werden sie traurig.
#Früher und heute
Worauf schrieben Schulkinder vor etwa 100 Jahren oft?|Auf eine Schiefertafel|Auf ein Tablet|In ein Ringheft aus Plastik|Auf einen Computer|Früher schrieben Kinder mit einem Griffel auf eine kleine Tafel aus Schiefer.
Was ist ein Zeitzeuge?|Ein Mensch, der von früher erzählen kann|Eine besonders genaue Uhr|Ein altes Foto|Ein Buch über Uhren|Zeitzeugen, zum Beispiel Großeltern, haben die Zeit selbst erlebt.
Welches Spielzeug gab es vor 100 Jahren noch nicht?|Eine Spielkonsole|Einen Kreisel|Eine Puppe|Murmeln|Spielkonsolen brauchen Strom und Computer. Die gab es damals noch nicht.
#Werkzeuge, Maschinen, Bauen
Was funktioniert wie ein Hebel?|Eine Wippe|Ein Ball|Ein Seil|Eine Tasse|Eine Wippe hat einen Drehpunkt in der Mitte. So kann man mit wenig Kraft jemanden hochheben.
Was macht die Kette am Fahrrad?|Sie überträgt die Kraft auf das Hinterrad|Sie bremst das Fahrrad|Sie hält den Sattel fest|Sie lenkt das Fahrrad|Wenn du in die Pedale trittst, zieht die Kette das Hinterrad mit.
Welche Form macht eine Brücke aus Stäben besonders stabil?|Dreiecke|Kreise|Lose Vierecke|Wellenlinien|Ein Dreieck kann man nicht so leicht verbiegen. Darum findet man es oft bei Brücken und Kränen.
Was hilft, damit ein Turm aus Bausteinen nicht umfällt?|Eine breite Grundfläche unten|Eine ganz schmale Grundfläche|Die schwersten Steine oben|Möglichst schief bauen|Unten breit und schwer, oben schmal und leicht – so steht ein Turm sicher.
#Müll und Recycling
Wohin gehört ein leerer Joghurtbecher?|In die Gelbe Tonne oder den Gelben Sack|In die Papiertonne|In die Biotonne|In den Glascontainer|Verpackungen aus Plastik und Metall kommen in die Gelbe Tonne oder den Gelben Sack.
Wohin gehört eine Bananenschale?|In die Biotonne|In die Gelbe Tonne|In die Papiertonne|In den Glascontainer|Obst- und Gemüsereste kommen in die Biotonne. Daraus wird Kompost.
Was bedeutet Recycling?|Aus Altem wird etwas Neues gemacht|Müll wird verbrannt|Müll wird im Wald versteckt|Alles wird weggeworfen|Aus altem Papier kann zum Beispiel neues Papier werden. Das schont die Umwelt.
@3.2 Englisch
#Familie
Was heißt „mother“?|Mutter|Vater|Schwester|Oma|„Mother“ ist die Mutter. Kinder sagen oft „mum“.
Was heißt „brother“?|Bruder|Schwester|Opa|Onkel|„Brother“ ist der Bruder.
Wie heißt Oma auf Englisch?|grandma|grandpa|mum|aunt|Oma heißt „grandma“, Opa heißt „grandpa“.
Wie heißt Schwester auf Englisch?|sister|brother|father|cousin|Schwester heißt „sister“.
Was heißt „father“?|Vater|Mutter|Bruder|Baby|„Father“ ist der Vater. Kinder sagen oft „dad“.
#Körper und Kleidung
Was heißt „head“?|Kopf|Hand|Fuß|Bauch|„Head“ ist der Kopf.
Was heißt „leg“?|Bein|Arm|Ohr|Knie|„Leg“ ist das Bein.
Wie heißt Nase auf Englisch?|nose|mouth|ear|eye|Nase heißt „nose“.
Was heißt „shoes“?|Schuhe|Socken|Hosen|Jacken|„Shoes“ sind Schuhe.
Was heißt „trousers“?|Hose|Pullover|Mütze|Kleid|„Trousers“ ist im britischen Englisch die Hose.
Wie heißt Jacke auf Englisch?|jacket|jeans|jumper|cap|Jacke heißt „jacket“.
#Tiere und Haustiere
Was heißt „dog“?|Hund|Katze|Pferd|Maus|„Dog“ ist der Hund.
Wie heißt Kuh auf Englisch?|cow|pig|sheep|hen|Kuh heißt „cow“. „Pig“ ist das Schwein.
Was heißt „horse“?|Pferd|Hase|Ziege|Hund|„Horse“ ist das Pferd.
Was sind „pets“?|Haustiere|Waldtiere|Spielsachen|Bauernhöfe|„Pets“ sind Haustiere, zum Beispiel Hunde, Katzen oder Hamster.
#Essen und Trinken
Was heißt „I like apples“?|Ich mag Äpfel|Ich esse keine Äpfel|Ich kaufe Äpfel|Ich habe Äpfel|„I like“ heißt „ich mag“.
Was heißt „I don't like milk“?|Ich mag keine Milch|Ich mag Milch|Ich trinke viel Milch|Ich brauche Milch|„I don't like“ heißt „ich mag nicht“.
Was heißt „bread“?|Brot|Butter|Käse|Milch|„Bread“ ist das Brot.
#Wetter, Jahreszeiten, Wochentage
Was heißt „It's sunny“?|Die Sonne scheint|Es regnet|Es schneit|Es ist windig|„Sunny“ kommt von „sun“, der Sonne.
Was heißt „It's raining“?|Es regnet|Es ist heiß|Es ist neblig|Die Sonne scheint|„Rain“ ist der Regen.
Welche Jahreszeit ist „autumn“?|Herbst|Frühling|Sommer|Winter|„Autumn“ ist der Herbst. Frühling heißt „spring“.
Welcher Tag ist „Monday“?|Montag|Mittwoch|Sonntag|Freitag|„Monday“ ist der Montag.
Welcher Tag kommt nach „Friday“?|Saturday|Sunday|Thursday|Monday|Nach Friday (Freitag) kommt Saturday (Samstag).
#Feste: Valentine's Day und Easter
Was ist „Easter“?|Ostern|Weihnachten|Fasching|Geburtstag|„Easter“ ist Ostern. Der Osterhase heißt „Easter bunny“.
An welchem Tag ist Valentine's Day?|Am 14. Februar|Am 31. Oktober|Am 25. Dezember|Am 1. Mai|Am Valentinstag, dem 14. Februar, schenkt man sich oft Karten mit Herzen.
#Einzahl, Mehrzahl und Fragen
One cat, two …?|cats|cat|cates|caten|Für die Mehrzahl hängt man meistens ein -s an: cats.
One dog, three …?|dogs|dog|doges|dogen|Mehrzahl mit -s: one dog, three dogs.
„Do you like pizza?“ Du magst Pizza. Was antwortest du?|Yes, I do.|No, I don't.|Yes, I am.|I'm pizza.|Auf eine Frage mit „Do you …?“ antwortet man mit „Yes, I do“ oder „No, I don't“.
„Do you have a pet?“ Du hast kein Haustier. Was antwortest du?|No, I don't.|Yes, I do.|No, I'm not.|I'm a pet.|Wenn die Antwort nein ist, sagst du „No, I don't“.
@4.1 Mathematik
#Zahlenraum bis 1 000 000
Wie viele Tausender hat eine Million?|1 000|100|10|10 000|1 000 mal 1 000 ergibt 1 000 000. Eine Million hat also tausend Tausender.
#Große Zahlen lesen und schreiben
Wie schreibt man dreihundertviertausendfünfzig als Zahl?|304 050|340 050|304 500|3 040 050|304 Tausender und 50 Einer: 304 050. Die Hunderter-Stelle ist leer, deshalb steht dort eine 0.
#Stellenwerttafel
Welche Ziffer steht in 582 316 an der Hunderttausender-Stelle?|5|8|2|3|Die erste Ziffer einer sechsstelligen Zahl steht an der Hunderttausender-Stelle. Hier ist das die 5.
#Große Zahlen ordnen
Welche Zahl ist am größten?|120 001|102 100|112 010|100 999|Alle haben 1 Hunderttausender. Dann vergleichst du die Zehntausender: 2 ist am meisten.
#Nachbartausender
Was sind die Nachbartausender von 46 718?|46 000 und 47 000|46 700 und 46 800|40 000 und 50 000|45 000 und 46 000|46 718 liegt zwischen den vollen Tausendern 46 000 und 47 000.
#Runden
Runde 74 638 auf Tausender.|75 000|74 000|74 600|70 000|Die Hunderter-Ziffer ist 6. Bei 5 oder mehr wird aufgerundet, also 75 000.
Runde 349 999 auf Hunderttausender.|300 000|400 000|350 000|340 000|Die Zehntausender-Ziffer ist 4. Bei 4 oder weniger wird abgerundet, also 300 000.
#Überschlagen
Mach einen Überschlag: 3 980 + 5 020 ist ungefähr ...|9 000|8 000|10 000|90 000|3 980 ist etwa 4 000, 5 020 ist etwa 5 000. Zusammen etwa 9 000.
#Schriftliche Addition
Rechne schriftlich: 45 678 + 23 451|69 129|68 129|69 029|68 029|Stelle für Stelle von rechts addieren und die Überträge nicht vergessen: 69 129.
#Schriftliche Subtraktion
Rechne: 80 000 − 1|79 999|79 000|70 999|79 990|Die Zahl direkt vor 80 000 ist 79 999.
Rechne schriftlich: 52 304 − 18 576|33 728|34 728|33 828|44 272|Mit der Probe prüfst du: 33 728 + 18 576 = 52 304. Stimmt!
#Schriftliche Multiplikation
Rechne schriftlich: 2 345 · 3|7 035|6 935|7 015|6 035|5·3 = 15, 4·3 = 12, 3·3 = 9, 2·3 = 6. Mit den Überträgen ergibt das 7 035.
Rechne: 213 · 12|2 556|2 456|2 566|426|213 · 10 = 2 130 und 213 · 2 = 426. Zusammen sind das 2 556.
#Malnehmen mit großen Zahlen
Rechne: 400 · 30|12 000|1 200|120 000|7 000|4 · 3 = 12. Dazu kommen drei Nullen: 12 000.
#Malkreuz
Mit dem Malkreuz: 23 · 7 = 20 · 7 + 3 · 7. Was kommt heraus?|161|141|151|171|20 · 7 = 140 und 3 · 7 = 21. 140 + 21 = 161.
#Teilen mit großen Zahlen
Rechne: 4 800 : 6|800|80|8 000|700|48 : 6 = 8. Also ist 4 800 : 6 = 800.
#Rechengesetze nutzen
Rechne geschickt: 25 · 7 · 4|700|175|400|600|Tausche: 25 · 4 = 100. Dann 100 · 7 = 700.
#Rechenfehler finden
Tim rechnet 600 − 248 = 448. Was ist richtig?|352|362|452|348|Probe: 352 + 248 = 600. Tim hat sich beim Entbündeln vertan.
#Längen
Wie kann man 2 500 m noch schreiben?|2 km 500 m|25 km|2 km 50 m|250 km|1 km sind 1 000 m. 2 500 m sind also 2 km und 500 m.
Wie viele Meter sind 3 km?|3 000 m|300 m|30 000 m|30 m|1 km = 1 000 m, also sind 3 km = 3 000 m.
Wie kann man 45 mm noch schreiben?|4 cm 5 mm|45 cm|4 cm 50 mm|450 cm|1 cm = 10 mm. 45 mm sind also 4 cm und 5 mm.
#Hohlmaße
Wie viele Milliliter sind ein halber Liter?|500 ml|50 ml|5 000 ml|250 ml|1 l = 1 000 ml. Die Hälfte davon sind 500 ml.
Wie viel Wasser passt ungefähr in eine Badewanne?|150 l|150 ml|15 ml|15 000 l|Eine Badewanne fasst etwa 150 Liter. 150 ml wäre nur ein kleines Glas.
#Zahlenmauern
In einer Zahlenmauer stehen unten 120 und 250. Welche Zahl steht oben darauf?|370|130|360|380|In der Zahlenmauer addierst du die zwei Steine darunter: 120 + 250 = 370.
#Aufgabenreihen mit Mustern
Wie geht es weiter? 1 000, 2 500, 4 000, 5 500, ...|7 000|6 500|7 500|6 000|Es kommen immer 1 500 dazu. 5 500 + 1 500 = 7 000.
#Stellenwerttafel
Wie viele Hunderter sind 10 000?|100|10|1 000|10 000|100 · 100 = 10 000. Also hat 10 000 genau 100 Hunderter.
@4.1 Deutsch
#Zeitformen: Perfekt
Wie heißt "ich lache" im Perfekt?|ich habe gelacht|ich lachte|ich werde lachen|ich hatte gelacht|Das Perfekt bildest du mit haben oder sein und dem Partizip: ich habe gelacht.
#Zeitformen: Futur
"Wir werden morgen schwimmen." In welcher Zeitform steht der Satz?|Futur|Perfekt|Präteritum|Präsens|Mit werden und der Grundform sprichst du über die Zukunft. Das ist das Futur.
#Zeitformen vergleichen
"Sie lief nach Hause." In welcher Zeitform steht der Satz?|Präteritum|Präsens|Perfekt|Futur|Lief ist die Vergangenheitsform von laufen. Das ist das Präteritum.
#Zeitformen: Perfekt
Wie heißt "ich gehe" im Perfekt?|ich bin gegangen|ich habe gegangen|ich ging|ich bin gegeht|Bei Verben der Bewegung nimmt man oft sein: ich bin gegangen.
#Zeitformen: Futur
Wie heißt "du spielst" im Futur?|du wirst spielen|du hast gespielt|du spieltest|du wurdest spielen|Futur: eine Form von werden plus Grundform. Du wirst spielen.
#Wortbausteine: Vorsilben
Welches Wort hat die Vorsilbe ent-?|entdecken|Ente|Engel|endlich|Entdecken besteht aus ent- und decken. Bei Ente, Engel und endlich ist ent kein Baustein.
#Wortbausteine: Nachsilben
Mit welcher Nachsilbe wird aus "frei" ein Nomen?|-heit|-ig|-lich|-en|Frei plus -heit ergibt die Freiheit. Das ist ein Nomen.
Mit welcher Nachsilbe wird aus "Sonne" ein Adjektiv?|-ig|-ung|-heit|-keit|Sonne wird zu sonnig. Die Nachsilbe -ig macht ein Adjektiv daraus.
#Großschreibung
Welches dieser Wörter schreibt man groß?|zeitung|zeigen|zeitig|zuerst|Wörter mit der Endung -ung sind Nomen. Darum schreibt man die Zeitung groß.
#Kern der Nominalgruppe
"das kleine haus": Welches Wort muss man großschreiben?|Haus|kleine|das|alle drei Wörter|Haus ist der Kern der Nominalgruppe und ein Nomen. Kleine ist ein Adjektiv.
#Adjektivprobe
Woran erkennst du mit der Adjektivprobe ein Nomen?|Man kann ein Adjektiv davorsetzen.|Es endet immer auf -en.|Man kann es steigern.|Es steht immer am Satzanfang.|Der Tisch, der runde Tisch: Passt ein Adjektiv davor, ist es ein Nomen.
#Pronomen
Welches Pronomen passt für "Johanna und Paulina"?|sie|er|es|du|Für mehrere Personen, über die man spricht, nimmt man sie.
Welches Wort ist ein Pronomen?|wir|Wald|wild|weil|Pronomen sind Fürwörter wie ich, du, er, sie, es, wir, ihr.
#Nomen in den vier Fällen
"Ich gebe dem Hund einen Knochen." In welchem Fall steht "dem Hund"?|3. Fall (Wem?)|1. Fall (Wer?)|2. Fall (Wessen?)|4. Fall (Wen?)|Wem gebe ich den Knochen? Dem Hund. Das ist der 3. Fall, der Dativ.
Mit welcher Frage findest du den 4. Fall?|Wen oder was?|Wer oder was?|Wessen?|Wem?|Der 4. Fall heißt Akkusativ. Du fragst: Wen oder was?
#Satzglieder: Subjekt
Was ist das Subjekt in "Der Hund bellt laut."?|Der Hund|bellt|laut|Der Hund bellt|Wer oder was bellt? Der Hund. Das ist das Subjekt.
#Satzglieder: Prädikat
Was ist das Prädikat in "Paulina malt ein Bild."?|malt|Paulina|ein Bild|Bild|Das Prädikat sagt, was jemand tut. Paulina malt.
#Satzglieder: Proben
Du ersetzt "Paulina" durch "Sie". Wie heißt diese Probe?|Ersatzprobe|Weglassprobe|Ergänzungsprobe|Klangprobe|Bei der Ersatzprobe tauschst du ein Satzglied gegen ein anderes Wort aus.
Was findest du mit der Weglassprobe heraus?|welche Wörter für den Satz nötig sind|wie man ein Wort schreibt|ob ein Wort groß ist|wie viele Silben ein Wort hat|Du streichst Wörter weg. Bleibt der Satz verständlich, waren sie nicht unbedingt nötig.
#Satzglieder: Objekte
"Lena sucht ihren Schlüssel." Was ist das Objekt im 4. Fall?|ihren Schlüssel|Lena|sucht|ihren|Wen oder was sucht Lena? Ihren Schlüssel. Das ist das Akkusativobjekt.
#Wörtliche Rede: vorangestellt
Welcher Satz ist richtig geschrieben?|Mama sagt: „Komm bitte her.“|Mama sagt „Komm bitte her.“|Mama sagt: Komm bitte her.|Mama sagt, „komm bitte her.“|Steht der Begleitsatz vorne, folgt ein Doppelpunkt. Die wörtliche Rede steht in Anführungszeichen.
#Wörtliche Rede: nachgestellt
Welcher Satz ist richtig geschrieben?|„Ich habe Hunger“, sagt Tim.|„Ich habe Hunger.“ sagt Tim.|„Ich habe Hunger“ sagt Tim.|„Ich habe Hunger“: sagt Tim.|Steht der Begleitsatz hinten, kommt nach den Anführungszeichen ein Komma.
#Komma bei Aufzählungen
Welcher Satz hat die Kommas richtig?|Ich kaufe Äpfel, Birnen und Bananen.|Ich kaufe Äpfel Birnen, und Bananen.|Ich kaufe Äpfel, Birnen, und Bananen.|Ich kaufe Äpfel Birnen und Bananen.|Bei Aufzählungen trennt ein Komma die Wörter. Vor und steht kein Komma.
#Brief schreiben
Was steht in einem Brief nach Ort und Datum?|die Anrede, z. B. Liebe Oma,|die Unterschrift|der Schlussgruß|das P.S.|Zuerst kommen Ort und Datum, dann die Anrede. Gruß und Unterschrift stehen am Ende.
#Einladung schreiben
Was muss in einer Einladung unbedingt stehen?|wann und wo die Feier ist|deine Lieblingsfarbe|wie das Wetter wird|wie alt deine Oma ist|Die Gäste müssen wissen, wann und wo sie hinkommen sollen.
#E-Mail schreiben
Was schreibst du in einer E-Mail in die Betreffzeile?|kurz, worum es geht|die ganze Nachricht|nur das Datum|deine Adresse|Der Betreff zeigt schnell, worum es in der E-Mail geht, z. B. Einladung zum Geburtstag.
#Fabeln
Was hat eine Fabel fast immer am Ende?|eine Lehre|eine Hexe|einen Reim|einen Zauberspruch|Eine Fabel will uns etwas lehren. Diese Lehre nennt man auch Moral.
#Märchen
Welcher Satzanfang ist typisch für ein Märchen?|Es war einmal ...|Die Lehre daraus ist ...|Heute in der Zeitung ...|Liebe Oma, ...|Viele Märchen beginnen mit Es war einmal und enden glücklich.
#Fabeln und Märchen unterscheiden
Wer handelt in Fabeln meistens?|Tiere, die sich wie Menschen verhalten|Feen und Zauberer|Roboter|Könige und Prinzessinnen|In Fabeln sprechen Tiere wie der schlaue Fuchs. Feen und Prinzessinnen gibt es eher im Märchen.
@4.1 Sachunterricht
#Niedersachsen
Wie heißt die Hauptstadt von Niedersachsen?|Hannover|Bremen|Braunschweig|Hamburg|Hannover ist die Landeshauptstadt. Dort tagt der Landtag.
#Landschaften in Niedersachsen
Wie heißt das höchste Gebirge in Niedersachsen?|Harz|Alpen|Eifel|Schwarzwald|Der Harz liegt im Süden von Niedersachsen. Sein höchster Berg in Niedersachsen ist der Wurmberg.
In welcher Landschaft blüht im Spätsommer überall lila Heidekraut?|Lüneburger Heide|Wattenmeer|Harz|Ostfriesische Inseln|Die Lüneburger Heide liegt nördlich von Hannover und ist für ihre Heideblüte bekannt.
#Ebbe und Flut
Was passiert an der Nordsee bei Ebbe?|Das Wasser zieht sich zurück.|Das Wasser steigt an.|Das Meer friert zu.|Das Wasser wird warm.|Bei Ebbe sinkt das Wasser, bei Flut kommt es zurück.
Wie lange dauert es ungefähr von Niedrigwasser bis Hochwasser?|etwa 6 Stunden|etwa 1 Stunde|etwa 24 Stunden|etwa 3 Tage|Ebbe und Flut wechseln sich etwa alle 6 Stunden ab.
#Küste und Wattenmeer
Was ist das Wattenmeer?|Meeresboden, der bei Ebbe trocken liegt|ein See im Harz|ein Fluss in Hannover|ein Wald an der Küste|Bei Ebbe kann man im Watt laufen. Dort leben Wattwürmer, Muscheln und Krebse.
#Heimatort Hannover
Welcher Fluss fließt durch Hannover?|Leine|Elbe|Rhein|Donau|Die Leine fließt mitten durch Hannover, auch am Landtag vorbei.
#Deutschland
Wie viele Bundesländer hat Deutschland?|16|12|10|20|Deutschland hat 16 Bundesländer. Niedersachsen ist eins davon.
#Niedersachsen auf der Karte
An welches Meer grenzt Niedersachsen?|Nordsee|Ostsee|Mittelmeer|Schwarzes Meer|Niedersachsen hat eine Küste an der Nordsee. An die Ostsee grenzt es nicht.
#Deutschland, Europa, Welt
Auf welchem Kontinent liegt Deutschland?|Europa|Asien|Afrika|Amerika|Deutschland liegt mitten in Europa.
#Globus und Karten
Was ist ein Globus?|ein Modell der Erde als Kugel|eine flache Landkarte|ein Kompass|ein Fernrohr|Der Globus zeigt die Erde rund, so wie sie wirklich ist, nur viel kleiner.
#Kartenarten
Was zeigt eine politische Karte vor allem?|Länder und ihre Grenzen|Berge und Täler|das Wetter|die Sterne|Politische Karten zeigen Länder, Grenzen und Städte. Berge zeigt die physische Karte.
Was bedeutet die Farbe Grün meistens auf einer physischen Karte?|flaches, tiefes Land|hohe Gebirge|Wasser|große Städte|Grün steht für Tiefland, Braun für Gebirge und Blau für Wasser.
#Stromkreis
Wann leuchtet die Lampe im Stromkreis?|wenn der Stromkreis geschlossen ist|wenn der Stromkreis offen ist|wenn nur ein Kabel dran ist|wenn keine Batterie da ist|Der Strom muss im Kreis fließen können. Erst dann leuchtet die Lampe.
Welcher Stoff leitet Strom gut?|Metall|Holz|Plastik|Gummi|Metalle wie Kupfer leiten Strom. Darum sind Kabel innen aus Kupfer.
#Gefahren durch Strom
Was ist gefährlich?|einen Föhn in der Badewanne benutzen|eine Taschenlampe benutzen|das Licht ausschalten|eine Batterie in ein Spielzeug legen|Wasser und Strom aus der Steckdose sind lebensgefährlich zusammen.
#Strom wird zu Licht und Wärme
Was entsteht in einer Glühlampe außer Licht?|Wärme|Kälte|Wasser|Wind|Eine Glühlampe wird heiß. Strom wird zu Licht und Wärme.
#Erfindungen
In welchem Land wurde das Papier erfunden?|China|Deutschland|Ägypten|Amerika|Papier wurde vor fast 2 000 Jahren in China erfunden. In Ägypten schrieb man auf Papyrus.
Vor wie vielen Jahren wurde ungefähr das Rad erfunden?|vor über 5 000 Jahren|vor 100 Jahren|vor 500 Jahren|vor 50 Jahren|Das Rad ist eine sehr alte Erfindung. Es ist über 5 000 Jahre alt.
#Erfinder
Was hat Johannes Gutenberg erfunden?|den Buchdruck mit beweglichen Buchstaben|das Telefon|die Glühlampe|das Auto|Mit Gutenbergs Buchdruck konnte man Bücher viel schneller herstellen.
#Erfindungen
Wozu dient eine Thermosflasche?|Getränke lange warm oder kalt halten|Wasser kochen|Saft herstellen|Wasser filtern|Die doppelte Wand der Thermosflasche hält die Wärme oder Kälte drin.
#Demokratie: Wahlen
Wer wählt in Hannover den Oberbürgermeister?|die Bürgerinnen und Bürger der Stadt|der Bundeskanzler|die Lehrerinnen und Lehrer|ein König|In Niedersachsen wählen die Menschen ihren Bürgermeister direkt.
#Demokratie: Gemeinderat
Worüber entscheidet der Rat einer Stadt oder Gemeinde?|über Dinge vor Ort, z. B. neue Spielplätze|über Gesetze für ganz Deutschland|über Schulnoten|über Fußballregeln|Der Gemeinderat kümmert sich um die Gemeinde, zum Beispiel um Straßen und Spielplätze.
#Demokratie: Wahlen
Was bedeutet geheime Wahl?|Niemand sieht, wen man wählt.|Alle sehen, wen man wählt.|Man wählt nur nachts.|Nur Kinder dürfen wählen.|Bei der geheimen Wahl kreuzt man allein in einer Kabine an. So kann jeder frei wählen.
Ab welchem Alter darf man in Niedersachsen bei der Kommunalwahl wählen?|ab 16 Jahren|ab 18 Jahren|ab 14 Jahren|ab 21 Jahren|Bei Wahlen für Stadt und Gemeinde darf man in Niedersachsen schon mit 16 wählen.
#Kinderrechte
Welches ist ein Kinderrecht?|das Recht auf Bildung|das Recht auf ein Handy|das Recht auf ein eigenes Auto|das Recht auf täglich Süßigkeiten|Jedes Kind hat das Recht, zur Schule zu gehen und zu lernen.
Wer hat die Kinderrechte für fast alle Länder der Welt beschlossen?|die Vereinten Nationen (UNO)|die Schule|der Bürgermeister|ein Fußballverein|1989 haben die Vereinten Nationen die Kinderrechtskonvention beschlossen.
#Streit schlichten
Was hilft, einen Streit zu schlichten?|ruhig zuhören und Ich-Botschaften sagen|laut schreien|einfach weglaufen|den anderen schubsen|Mit Ich-Botschaften wie Ich bin traurig, weil ... sagt man, wie man sich fühlt, ohne anzugreifen.
@4.1 Englisch
#Ich und meine Freunde: Alter
Wie sagst du auf Englisch: Ich bin zehn Jahre alt.|I'm ten years old.|I have ten years.|I am ten year old.|I'm ten years.|Im Englischen sagt man: I'm ... years old.
#Ich und meine Freunde: Wohnort
Wie sagst du auf Englisch: Ich wohne in Hannover.|I live in Hanover.|I life in Hanover.|I living in Hanover.|I lives in Hanover.|Mit I live in ... sagst du, wo du wohnst. Hannover heißt auf Englisch Hanover.
#Steckbrief
Someone asks: What's your name? Was antwortest du?|My name is Paulina.|I'm fine, thank you.|I'm nine.|I live in Hanover.|What's your name? heißt: Wie heißt du? Du antwortest mit deinem Namen.
Someone asks: How old are you? Was antwortest du?|I'm nine.|My name is Johanna.|I'm from Germany.|I like pizza.|How old are you? heißt: Wie alt bist du?
#Hobbys: I can
Wie sagst du auf Englisch: Ich kann schwimmen.|I can swim.|I can swimming.|I can to swim.|I cans swim.|Nach can kommt das Verb in der Grundform: I can swim.
#Hobbys: I can't
Wie sagst du auf Englisch: Ich kann nicht singen.|I can't sing.|I don't can sing.|I not can sing.|I can sing not.|Can't ist die Kurzform von cannot und heißt: kann nicht.
#Hobbys: I like playing
Was bedeutet: I like playing football.|Ich spiele gern Fußball.|Ich spiele nie Fußball.|Ich schaue gern Fußball.|Ich habe einen Fußball.|I like playing ... heißt: Ich spiele gern ...
#Zahlen bis 100
Wie heißt 47 auf Englisch?|forty-seven|fourteen-seven|seventy-four|four-seven|Im Englischen sagt man zuerst die Zehner: forty (40) und dann seven (7).
Welche Zahl ist twenty?|20|12|2|200|Twenty ist 20. Twelve wäre 12.
Wie heißt 100 auf Englisch?|one hundred|one thousand|ten|ninety|100 heißt one hundred. One thousand ist 1 000.
#Uhrzeit
It's half past three. Wie spät ist es?|3:30 Uhr|2:30 Uhr|3:15 Uhr|3:00 Uhr|Half past three heißt: halb nach drei, also 3:30 Uhr. Achtung: nicht halb drei!
It's seven o'clock. Wie spät ist es?|7:00 Uhr|7:30 Uhr|6:30 Uhr|7:15 Uhr|O'clock sagt man bei vollen Stunden.
#Monate
Welcher Monat kommt nach March?|April|May|February|June|January, February, March, April. Nach März kommt April.
Wie heißt Juli auf Englisch?|July|June|Juli|Jule|Juli heißt July. June ist der Juni.
#Geburtstag
Someone asks: When is your birthday? Was antwortest du?|My birthday is in May.|I'm ten years old.|It's my cake.|I like birthdays.|When heißt wann. Du sagst, in welchem Monat du Geburtstag hast.
#Gebäude in der Stadt
Wie heißt Bahnhof auf Englisch?|train station|library|supermarket|park|Train heißt Zug, station heißt Haltestelle oder Bahnhof.
Was bedeutet library?|Bücherei|Labor|Spielplatz|Bäckerei|In der library kann man Bücher ausleihen.
#Wege beschreiben
Wie sagst du auf Englisch: Geh geradeaus.|Go straight on.|Turn left.|Turn right.|Stop here.|Straight on heißt geradeaus.
Was bedeutet: Turn left.|Biege links ab.|Biege rechts ab.|Geh geradeaus.|Geh zurück.|Left heißt links, right heißt rechts.
#Präpositionen
Was bedeutet: The cat is under the table.|Die Katze ist unter dem Tisch.|Die Katze ist auf dem Tisch.|Die Katze ist neben dem Tisch.|Die Katze ist hinter dem Tisch.|Under heißt unter.
Was bedeutet next to?|neben|hinter|in|auf|The ball is next to the box: Der Ball ist neben der Kiste.
Wie sagst du auf Englisch: auf dem Bett|on the bed|in the bed|under the bed|next to the bed|On heißt auf. In the bed wäre im Bett.
#Feste: Halloween
An welchem Tag ist Halloween?|am 31. Oktober|am 31. Dezember|am 1. November|am 24. Dezember|Halloween ist am Abend vor Allerheiligen, am 31. Oktober.
Zu welchem Fest sagen Kinder: Trick or treat!|Halloween|Christmas|Easter|Thanksgiving|An Halloween gehen Kinder verkleidet von Tür zu Tür und sammeln Süßigkeiten.
#Feste: Thanksgiving
In welchem Land feiert man Thanksgiving besonders groß?|in den USA|in Großbritannien|in Deutschland|in Australien|Thanksgiving ist ein großes Erntedankfest in Amerika, mit Truthahn als Festessen.
#Feste: Christmas
Wann packen Kinder in England meist ihre Weihnachtsgeschenke aus?|am Morgen des 25. Dezember|am Abend des 24. Dezember|am 6. Dezember|am 31. Dezember|In England findet man die Geschenke am Christmas Morning, oft in einem Strumpf.
Wie nennt man in England den Weihnachtsmann oft?|Father Christmas|Easter Bunny|Tooth Fairy|Jack-o'-lantern|In England heißt er Father Christmas. Der Easter Bunny ist der Osterhase.
@4.2 Mathematik
#Teilen im großen Zahlenraum
Rechne: 7 200 : 8|900|90|800|9 000|72 : 8 = 9. Also ist 7 200 : 8 = 900.
#Teilen mit Rest
Rechne: 47 : 5|9 Rest 2|9 Rest 3|8 Rest 7|9 Rest 1|9 · 5 = 45. Bis 47 fehlen noch 2, das ist der Rest.
#Teilen halbschriftlich
Rechne: 360 : 12|30|3|36|300|12 · 30 = 360. Also ist 360 : 12 = 30.
#Gewichte
Wie viele Gramm sind 2 kg 300 g?|2 300 g|2 030 g|230 g|23 000 g|1 kg = 1 000 g. 2 kg sind 2 000 g, dazu 300 g ergibt 2 300 g.
Wie viele Kilogramm sind 1 Tonne?|1 000 kg|100 kg|10 000 kg|10 kg|1 t = 1 000 kg. Das ist ungefähr so schwer wie ein kleines Auto.
#Stützpunktvorstellungen
Was wiegt ungefähr 1 kg?|ein Paket Mehl|ein Apfel|ein Blatt Papier|ein Fahrrad|Ein Paket Mehl wiegt 1 kg. Ein Apfel wiegt nur etwa 150 g.
#Größen vergleichen
Welche Angabe ist am schwersten?|2 kg|1 900 g|1 kg 950 g|1 999 g|2 kg sind 2 000 g. Das ist mehr als alle anderen Angaben.
#Zeit
Wie viele Minuten sind 2 h 15 min?|135 min|215 min|120 min|145 min|1 h = 60 min. 2 h sind 120 min, plus 15 min ergibt 135 min.
Wie viele Sekunden sind 3 Minuten?|180 s|300 s|120 s|160 s|1 min = 60 s. 3 · 60 = 180.
#Zeitspannen und Fahrpläne
Der Bus fährt um 8:45 Uhr ab und kommt um 9:20 Uhr an. Wie lange fährt er?|35 min|25 min|45 min|75 min|Von 8:45 bis 9:00 sind es 15 min, von 9:00 bis 9:20 noch 20 min. Zusammen 35 min.
#Zeitspannen
Ein Film beginnt um 17:30 Uhr und dauert 1 h 40 min. Wann ist er zu Ende?|19:10 Uhr|18:10 Uhr|19:00 Uhr|19:20 Uhr|17:30 plus 1 h ist 18:30. Plus 40 min ist 19:10 Uhr.
#Geometrische Körper
Wie viele Ecken hat ein Würfel?|8|6|12|4|Ein Würfel hat 8 Ecken, 12 Kanten und 6 Flächen.
Wie viele Kanten hat ein Quader?|12|8|6|10|Ein Quader hat wie der Würfel 12 Kanten: 4 oben, 4 unten und 4 an den Seiten.
Welcher Körper hat keine Ecke und keine Kante?|Kugel|Zylinder|Würfel|Pyramide|Die Kugel ist ganz rund. Der Zylinder hat oben und unten je eine runde Kante.
Eine Pyramide hat ein Quadrat als Grundfläche. Wie viele Flächen hat sie?|5|4|6|8|1 quadratische Grundfläche und 4 Dreiecke an den Seiten. Das sind 5 Flächen.
#Würfelnetze
Aus wie vielen Quadraten besteht ein Würfelnetz?|6|4|8|5|Ein Würfel hat 6 Flächen. Darum hat sein Netz 6 Quadrate.
#Kantenmodelle
Du baust ein Kantenmodell von einem Würfel mit Stäben und Knetkugeln. Was brauchst du?|12 Stäbe und 8 Kugeln|8 Stäbe und 12 Kugeln|6 Stäbe und 8 Kugeln|12 Stäbe und 6 Kugeln|Die Stäbe sind die 12 Kanten, die Kugeln sind die 8 Ecken.
#Senkrecht und parallel
Zwei gerade Linien, die immer den gleichen Abstand haben und sich nie treffen, sind ...|parallel|senkrecht|gekreuzt|schräg|Parallele Linien laufen nebeneinander her wie Schienen.
#Rechter Winkel
Wie viele rechte Winkel hat ein Rechteck?|4|2|1|0|Jede Ecke eines Rechtecks ist ein rechter Winkel. Du kannst das mit dem Geodreieck prüfen.
#Flächeninhalt
Ein Rechteck ist mit 4 Reihen zu je 5 Kästchen ausgelegt. Wie groß ist die Fläche?|20 Kästchen|9 Kästchen|18 Kästchen|25 Kästchen|4 Reihen mal 5 Kästchen sind 20 Kästchen.
#Rauminhalt
Ein Quader ist 3 Würfel lang, 2 Würfel breit und 2 Würfel hoch. Aus wie vielen Würfeln besteht er?|12|7|10|14|Eine Schicht hat 3 · 2 = 6 Würfel. Zwei Schichten sind 12 Würfel.
#Spiegeln
Welche Aussage über Spiegelbilder stimmt?|Bild und Spiegelbild sind gleich groß.|Das Spiegelbild ist immer kleiner.|Das Spiegelbild ist doppelt so groß.|Das Spiegelbild hat eine andere Form.|Beim Spiegeln bleiben Größe und Form gleich. Das Spiegelbild ist nur seitenverkehrt.
#Bandornamente
Wie entsteht ein Bandornament?|durch Verschieben eines Musters|durch Vergrößern einer Figur|durch Ausmalen eines Kreises|durch Halbieren eines Bildes|Ein Muster wird immer wieder ein Stück weitergeschoben, so entsteht ein Band.
#Diagramme lesen
Im Säulendiagramm ist die Säule für Hund 8 hoch und die für Katze 5. Wie viele Kinder mehr haben Hund gewählt als Katze?|3|13|2|4|8 − 5 = 3. Drei Kinder mehr haben Hund gewählt.
#Wahrscheinlichkeit
Du würfelst mit einem normalen Würfel. Eine 7 zu würfeln ist ...|unmöglich|sicher|möglich|sehr wahrscheinlich|Ein Würfel hat nur die Zahlen 1 bis 6. Eine 7 gibt es nicht.
Du würfelst mit einem normalen Würfel. Eine Zahl kleiner als 7 zu würfeln ist ...|sicher|unmöglich|möglich, aber selten|eher unwahrscheinlich|Alle Zahlen von 1 bis 6 sind kleiner als 7. Das passiert also immer.
#Gewinnchancen
Ein Glücksrad hat 3 rote und 1 blaues Feld, alle gleich groß. Was ist wahrscheinlicher?|Rot|Blau|Beide sind gleich wahrscheinlich|Das kann man nicht sagen|Es gibt mehr rote Felder. Darum bleibt das Rad öfter auf Rot stehen.
#Tabellen Menge und Preis
1 Heft kostet 2 €, 3 Hefte kosten 6 €. Wie viel kosten 5 Hefte?|10 €|8 €|12 €|7 €|Jedes Heft kostet 2 €. 5 · 2 € = 10 €.
#Sachaufgaben Weg und Zeit
Paulina fährt mit dem Rad in 1 Minute 200 m. Wie weit kommt sie in 5 Minuten?|1 000 m|500 m|205 m|1 200 m|5 · 200 m = 1 000 m. Das ist genau 1 km.
@4.2 Deutsch
#Hauptsatz und Nebensatz
"Ich bleibe zu Hause, weil es regnet." Was ist der Nebensatz?|weil es regnet|Ich bleibe zu Hause|zu Hause|Ich bleibe|Der Nebensatz beginnt hier mit weil. Er kann nicht allein stehen.
#Stellung des gebeugten Verbs
Wo steht das gebeugte Verb im Nebensatz?|am Ende|an zweiter Stelle|ganz am Anfang|gar nicht|... weil es regnet. Das Verb regnet steht am Ende des Nebensatzes.
Wo steht das gebeugte Verb in einem normalen Aussagesatz?|an zweiter Stelle|am Ende|an erster Stelle|an dritter Stelle|Johanna liest ein Buch. Das Verb liest ist das zweite Satzglied.
#Hauptsatz und Nebensatz
Welches Wort leitet oft einen Nebensatz ein?|weil|und|oder|aber|Wörter wie weil, dass oder wenn leiten Nebensätze ein. Und, oder, aber verbinden Hauptsätze.
#Adverbiale Bestimmungen
"Am Morgen fährt Johanna mit dem Rad zur Schule." Was antwortet auf die Frage Wann?|Am Morgen|mit dem Rad|zur Schule|Johanna|Wann fährt Johanna? Am Morgen. Das ist eine Angabe der Zeit.
"Der Ball liegt unter dem Tisch." Was antwortet auf die Frage Wo?|unter dem Tisch|Der Ball|liegt|Tisch liegt|Wo liegt der Ball? Unter dem Tisch. Das ist eine Angabe des Ortes.
"Paulina singt fröhlich." Was antwortet auf die Frage Wie?|fröhlich|Paulina|singt|Paulina singt|Wie singt Paulina? Fröhlich. Das ist eine Angabe der Art und Weise.
#Fremdwörter
Welches Wort ist richtig geschrieben?|Maschine|Maschiene|Mashine|Maschihne|Maschine ist ein Fremdwort. Das lange i wird hier ohne e oder h geschrieben.
Wie schreibt man den Feuer spuckenden Berg richtig?|Vulkan|Wulkan|Vulkahn|Fulkan|Vulkan schreibt man mit V am Anfang und ohne Dehnungs-h.
#Verben auf -ieren
Welches Wort ist richtig geschrieben?|telefonieren|telefoniren|telefonihren|telefoneren|Verben mit der Endung -ieren schreibt man immer mit ie.
#Merkwörter mit Doppelvokal
Wie schreibt man das kleine Schiff auf dem See richtig?|Boot|Boht|Bood|Bohd|Boot ist ein Merkwort mit oo.
Welches Wort ist richtig geschrieben?|Haare|Hare|Haahre|Hahre|Haare ist ein Merkwort mit aa.
#Zusammengesetzte Wörter
Haus und Tür ergeben ...|die Haustür|der Haustür|das Haustür|die Türhaus|Das letzte Wort bestimmt den Artikel. Es heißt die Tür, also die Haustür.
Was ist das Grundwort in "Fußballschuh"?|Schuh|Fuß|Ball|Fußball|Das Grundwort steht am Ende und sagt, was es ist: ein Schuh.
#Ableitungen und Wortfamilien
Welches Wort gehört NICHT zur Wortfamilie "fahren"?|Farbe|Fahrt|Fahrer|abfahren|Farbe klingt ähnlich, hat aber nichts mit fahren zu tun. Es fehlt der Wortstamm fahr.
#Rezepte schreiben
Was steht in einem Rezept vor der Zubereitung?|die Liste der Zutaten|das Ende der Geschichte|eine Anrede|ein Gedicht|Erst schreibt man auf, was man braucht. Dann folgen die Arbeitsschritte.
#Anleitungen schreiben
Wie schreibt man eine gute Anleitung?|Schritt für Schritt in der richtigen Reihenfolge|als Gedicht mit Reimen|mit viel wörtlicher Rede|wie ein Märchen|Bei einer Anleitung muss man jeden Schritt nacheinander nachmachen können.
#Lexikoneintrag
Wie sind die Wörter in einem Lexikon geordnet?|nach dem Alphabet|nach der Farbe|nach der Länge|nach dem Datum|Im Lexikon stehen die Stichwörter von A bis Z.
#Buchtipp schreiben
Was gehört in einen Buchtipp?|Titel, Autor und warum dir das Buch gefällt|das ganze Ende des Buchs|nur die Seitenzahl|nur der Preis|Ein Buchtipp macht neugierig. Das Ende verrät man besser nicht.
#Schreibkonferenz
Was macht man in einer Schreibkonferenz?|Texte gemeinsam lesen und Tipps zum Verbessern geben|ein Diktat schreiben|Noten verteilen|nur still abschreiben|In der Schreibkonferenz helfen sich Kinder gegenseitig, ihre Texte besser zu machen.
#Meinung begründen
Mit welchem Wort kannst du deine Meinung begründen?|weil|ob|als|oder|Ich finde Hunde toll, weil sie treu sind. Mit weil nennst du einen Grund.
#Lyrische Texte
Woran erkennst du oft ein Gedicht?|an Versen und Strophen|an Kapiteln|an einer Zutatenliste|an einer Anrede|Gedichte bestehen aus Versen (Zeilen) und Strophen. Oft reimen sie sich.
#Szenische Texte
Was ist ein szenischer Text?|ein Theaterstück mit Rollen|ein Gedicht|ein Lexikoneintrag|ein Brief|Szenische Texte kann man vorspielen. Jede Figur hat ihre Rolle.
#Comics
Wo steht in einem Comic, was eine Figur laut sagt?|in der Sprechblase|in der Denkblase|in der Bildunterschrift|in der Überschrift|In der Sprechblase steht, was gesagt wird. In der Denkblase steht, was die Figur nur denkt.
#Informationen prüfen (Fake News)
Was hilft gegen Fake News?|prüfen, wer es schreibt, und andere Quellen vergleichen|sofort an alle weiterschicken|glauben, wenn es viele Likes hat|nur die Überschrift lesen|Gute Nachrichten kann man in mehreren sicheren Quellen finden.
#Suchmaschinen für Kinder
Welche ist eine Suchmaschine extra für Kinder?|fragFINN|WhatsApp|Instagram|TikTok|fragFINN zeigt nur geprüfte Seiten für Kinder. Die anderen sind keine Kinder-Suchmaschinen.
#Netiquette
Was bedeutet Netiquette?|Regeln für freundliches Verhalten im Internet|ein geheimes Passwort|ein Computerspiel|ein neues Handy|Netiquette heißt: auch im Internet höflich und fair miteinander umgehen.
#Sprachliche Vielfalt
Welche Sprache spricht man in manchen Gegenden von Niedersachsen noch?|Plattdeutsch|Bairisch|Schwäbisch|Sächsisch|Plattdeutsch wird vor allem in Norddeutschland gesprochen, auch in Niedersachsen.
#Standardsprache und Dialekt
Wie heißt die Sprache, die man überall in Deutschland versteht und die in Büchern steht?|Standardsprache (Hochdeutsch)|Dialekt|Plattdeutsch|Jugendsprache|Die Standardsprache wird überall verstanden. Dialekte gibt es nur in bestimmten Gegenden.
@4.2 Sachunterricht
#Pubertät
Was ist die Pubertät?|die Zeit, in der der Körper vom Kind zum Erwachsenen wird|eine Kinderkrankheit|eine Jahreszeit|eine Sportart|In der Pubertät verändern sich Körper und Gefühle. Das ist ganz normal.
Wann beginnt die Pubertät ungefähr?|etwa zwischen 8 und 14 Jahren|mit 3 bis 5 Jahren|mit 20 bis 25 Jahren|mit 40 Jahren|Bei jedem Kind beginnt sie etwas anders. Bei Mädchen oft etwas früher als bei Jungen.
#Pubertät: körperliche Veränderungen
Welche Veränderung passiert in der Pubertät?|Die Stimme von Jungen wird tiefer.|Man wird wieder kleiner.|Die Augenfarbe ändert sich.|Die Haare werden grau.|Bei Jungen kommt der Stimmbruch. Auch Mädchen und Jungen wachsen stark.
#Pubertät: seelische Veränderungen
Welche Aussage über die Pubertät stimmt?|Gefühle können schnell wechseln, das ist normal.|Nur Jungen kommen in die Pubertät.|Die Pubertät dauert nur eine Woche.|In der Pubertät wächst man nicht mehr.|Alle Kinder kommen in die Pubertät. Wechselnde Gefühle gehören dazu.
#Entstehung des Lebens
Wo wächst ein Baby vor der Geburt?|in der Gebärmutter der Mutter|im Magen der Mutter|im Herzen der Mutter|in der Lunge der Mutter|Das Baby wächst in der Gebärmutter und wird dort über die Nabelschnur versorgt.
Wie lange dauert eine Schwangerschaft ungefähr?|etwa 9 Monate|etwa 3 Monate|etwa 2 Jahre|etwa 6 Wochen|Ein Baby wächst etwa 9 Monate im Bauch der Mutter.
#Lebensraum Regenwald
Wo liegt der größte tropische Regenwald der Erde?|am Amazonas in Südamerika|am Kongo in Afrika|in Europa|in der Arktis|Der Amazonas-Regenwald ist der größte. Am Kongo liegt der zweitgrößte.
#Anpassung von Tieren
Wie ist der Eisbär an die Kälte angepasst?|dicke Fettschicht und dichtes Fell|große Ohren zum Abkühlen|Kiemen zum Atmen|dünne, nackte Haut|Fett und Fell halten den Eisbären auch im eisigen Wasser warm.
#Lebensraum Arktis
Wo leben Eisbären?|in der Arktis|in der Antarktis|im Regenwald|in der Wüste|Eisbären leben im Norden, in der Arktis. In der Antarktis gibt es keine Eisbären.
#Lebensräume der Erde
Wo leben Pinguine in freier Natur vor allem?|auf der Südhalbkugel, z. B. in der Antarktis|in der Arktis|im Regenwald|am Nordpol|Pinguine leben im Süden der Erde. Eisbären und Pinguine treffen sich in der Natur nie.
#Lebensraum Meer
Womit atmen Fische im Wasser?|mit Kiemen|mit einer Lunge|mit der Nase|mit den Flossen|Fische holen den Sauerstoff mit ihren Kiemen aus dem Wasser.
#Naturschutz
Warum ist es wichtig, den Regenwald zu schützen?|Dort leben sehr viele Tier- und Pflanzenarten.|Dort ist es sehr kalt.|Dort gibt es keine Tiere.|Dort wächst kein Baum.|Im Regenwald leben mehr Arten als fast überall sonst. Außerdem ist er wichtig für das Klima.
#Treibhauseffekt
Was verstärkt den Treibhauseffekt?|Kohlenstoffdioxid aus Autos und Kraftwerken|Sauerstoff aus Bäumen|Schnee im Winter|Wind an der Küste|Zu viel Kohlenstoffdioxid in der Luft hält mehr Wärme fest. Die Erde wird wärmer.
Was ist eine Folge der Erderwärmung?|Gletscher schmelzen.|Es gibt mehr Eis an den Polen.|Der Meeresspiegel sinkt.|Alle Winter werden kälter.|Wenn es wärmer wird, schmilzt Eis und der Meeresspiegel steigt.
#Wasserverschmutzung
Was darf nicht in den Abfluss oder die Toilette?|alte Medikamente|Regenwasser|sauberes Leitungswasser|Wasser vom Gemüsewaschen|Medikamente verschmutzen das Wasser. Man bringt sie zur Apotheke oder in den Restmüll.
#Bionik
Welches Vorbild aus der Natur hat der Klettverschluss?|die Klette, eine Pflanze|das Spinnennetz|die Vogelfeder|die Fischschuppe|Die Früchte der Klette haben kleine Haken und bleiben im Fell hängen. So entstand der Klettverschluss.
Was bedeutet Bionik?|Technik lernt von der Natur.|die Lehre von den Bienen|Sammeln von Biomüll|eine Sportart|Bionik setzt sich aus Biologie und Technik zusammen.
#Wünsche und Bedürfnisse
Was ist ein Grundbedürfnis?|Essen und Trinken|eine Spielkonsole|Markenschuhe|ein eigenes Handy|Grundbedürfnisse braucht jeder Mensch zum Leben. Die anderen sind Wünsche.
#Konsum und Werbung
Was will Werbung vor allem erreichen?|dass man etwas kauft|dass man nichts mehr kauft|dass man Geschenke bekommt|dass man Geld spart|Werbung zeigt Produkte besonders schön, damit wir sie kaufen wollen.
#Fairer Handel
Was bedeutet das Fairtrade-Siegel?|Die Bauern bekommen einen gerechteren Lohn.|Das Produkt ist besonders billig.|Das Produkt kommt aus Deutschland.|Das Produkt ist kostenlos.|Fairer Handel sorgt dafür, dass die Menschen, die z. B. Kakao anbauen, besser bezahlt werden.
#Arbeit: Dienstleistung und Produktion
Bei welchem Beruf wird eine Dienstleistung erbracht, aber nichts hergestellt?|Friseurin|Bäckerin|Autobauerin|Tischlerin|Die Friseurin schneidet Haare. Sie stellt dabei kein neues Ding her.
#Arbeit: Ehrenamt
Was bedeutet Ehrenamt?|Man hilft freiwillig, ohne Geld dafür zu bekommen.|Man wird besonders gut bezahlt.|Nur Erwachsene über 60 dürfen helfen.|Man arbeitet in einer Fabrik.|Viele Menschen in der Freiwilligen Feuerwehr oder im Sportverein arbeiten ehrenamtlich.
#Einzel- und Massenproduktion
Was ist Massenproduktion?|Viele gleiche Dinge werden mit Maschinen hergestellt.|Ein einzelnes Stück wird von Hand gemacht.|Dinge werden repariert.|Dinge werden verschenkt.|In einer Fabrik entstehen zum Beispiel tausende gleiche Flaschen. Das ist Massenproduktion.
#Vielfalt und Migration
Was bedeutet Migration?|Menschen ziehen in ein anderes Land, um dort zu leben.|Eine Familie macht eine Woche Urlaub.|Ein Kind zieht in ein anderes Zimmer.|Vögel bauen ein Nest.|Migration heißt, dass Menschen ihren Wohnort für lange Zeit wechseln, oft in ein anderes Land.
#Vorurteile und Respekt
Was ist ein Vorurteil?|eine Meinung über Menschen, ohne sie zu kennen|eine geprüfte Tatsache|ein Lob für eine gute Tat|eine Spielregel|Vorurteile sind oft falsch. Besser ist es, Menschen erst kennenzulernen.
#Radfahrausbildung
Welche Farbe hat das Licht vorne am Fahrrad?|weiß|rot|grün|blau|Vorne leuchtet das Fahrrad weiß, hinten rot.
Welche Farbe hat das Rücklicht am Fahrrad?|rot|weiß|gelb|grün|Hinten sind Rücklicht und Rückstrahler rot, damit Autos dich sehen.
#Verkehrssicherheit
Was machst du, bevor du mit dem Rad links abbiegst?|umschauen und den linken Arm ausstrecken|schnell ohne Schauen abbiegen|laut klingeln und losfahren|den rechten Arm ausstrecken|Erst nach hinten schauen, dann Handzeichen geben, dann einordnen und abbiegen.
Wozu trägst du einen Fahrradhelm?|Er schützt den Kopf bei einem Sturz.|Er macht das Rad schneller.|Er hält die Ohren warm.|Er ist nur Schmuck.|Bei einem Sturz kann der Helm schwere Kopfverletzungen verhindern.
#Geschichte vor Ort
Wo findest du alte Fotos und Urkunden über deine Stadt?|im Stadtarchiv|im Supermarkt|im Schwimmbad|an der Tankstelle|Im Archiv werden alte Dokumente aufbewahrt. Auch Museen zeigen viel über früher.
#Fakt und Fiktion
Welche Aussage ist ausgedacht, also eine Fiktion?|Früher wohnte ein Drache im Harz.|Hannover liegt an der Leine.|Im Harz gibt es Berge.|Niedersachsen hat eine Küste.|Drachen gab es nie wirklich. Die anderen Sätze sind Tatsachen, also Fakten.
@4.2 Englisch
#Einkaufen
Was bedeutet: How much is it?|Wie viel kostet das?|Wie viele sind das?|Wie alt ist das?|Wie spät ist es?|Mit How much is it? fragst du im Laden nach dem Preis.
#Einkaufen: Geld
Mit welchem Geld bezahlt man in Großbritannien?|mit Pfund (pounds)|mit Euro|mit Dollar|mit Franken|In Großbritannien bezahlt man mit Pfund und Pence.
Wie viele Pence sind ein Pfund?|100|10|1 000|50|Wie bei Euro und Cent: 100 pence sind 1 pound.
#Einkaufen
Was bedeutet: Can I have an apple, please?|Kann ich bitte einen Apfel haben?|Ich habe einen Apfel.|Magst du Äpfel?|Wo ist der Apfel?|Can I have ..., please? ist eine höfliche Bitte.
Was sagst du, wenn dir jemand etwas gibt?|Thank you.|Sorry.|Bless you.|Good night.|Thank you heißt Danke.
#Essen: English breakfast
Was gehört zu einem typischen Full English Breakfast?|Eier, Speck und Baked Beans|Brezel und Weißwurst|Sushi und Reis|Pizza und Cola|Zum englischen Frühstück gibt es oft Eier, Speck, Würstchen, Toast und Bohnen in Tomatensoße.
#Essen: Tea time
Was isst man in England oft zur Tea Time?|Scones mit Marmelade|Bratwurst mit Senf|Sauerkraut|Pommes mit Ketchup|Zur Tea Time gibt es Tee, oft mit Milch, dazu Scones oder Kekse.
#Essen: Lieblingsessen
Was bedeutet: My favourite food is pizza.|Mein Lieblingsessen ist Pizza.|Ich mag keine Pizza.|Ich koche Pizza.|Pizza ist teuer.|Favourite heißt Lieblings-.
#Essen
Wie heißt Brot auf Englisch?|bread|butter|bean|breakfast|Brot heißt bread. Breakfast ist das Frühstück.
#Schulfächer
Wie heißt das Schulfach Sport in England?|PE|art|maths|science|PE steht für Physical Education, also Sport.
Was bedeutet das Schulfach art?|Kunst|Sport|Musik|Mathe|In art malt und bastelt man.
#Stundenplan
Welcher Tag ist Wednesday?|Mittwoch|Montag|Dienstag|Donnerstag|Monday, Tuesday, Wednesday: Wednesday ist der Mittwoch.
Welcher Tag kommt nach Friday?|Saturday|Sunday|Thursday|Monday|Nach Friday (Freitag) kommt Saturday (Samstag).
#Großbritannien: London
Wie heißt die Hauptstadt von Großbritannien?|London|Manchester|Liverpool|Dublin|London ist die Hauptstadt. Dublin ist die Hauptstadt von Irland.
#Sehenswürdigkeiten in London
Was ist Big Ben?|die große Glocke im Uhrturm am Parlament|eine Brücke|ein Riesenrad|ein Fußballstadion|Big Ben ist eigentlich die Glocke. Viele nennen aber auch den ganzen Turm so.
Wie heißt das berühmte Schloss des Königs in London?|Buckingham Palace|Tower Bridge|London Eye|Big Ben|Der Buckingham Palace ist der offizielle Palast des Königs in London. Vor dem Tor ist die Wachablösung.
Was ist das London Eye?|ein großes Riesenrad|ein hoher Turm|ein Museum|ein Fluss|Vom London Eye hat man einen tollen Blick über die Stadt.
#Großbritannien: London
Welcher Fluss fließt durch London?|die Themse (Thames)|die Leine|der Rhein|die Seine|Die Themse fließt durch London. Die Leine fließt durch Hannover.
#Alltag in England
Auf welcher Straßenseite fahren Autos in Großbritannien?|links|rechts|in der Mitte|auf dem Gehweg|In Großbritannien herrscht Linksverkehr. Darum schaut man dort zuerst nach rechts.
#Postkarte schreiben
Wie beginnt eine Postkarte an deine Freundin Lisa oft?|Dear Lisa,|Love, Lisa|Goodbye Lisa,|See you, Lisa|Dear heißt Liebe oder Lieber. Mit Love schließt man die Karte am Ende.
#Grammatik: Verneinung
Wie sagst du auf Englisch: Ich mag keine Bananen.|I don't like bananas.|I not like bananas.|I doesn't like bananas.|I no like bananas.|Die Verneinung bildest du mit don't: I don't like ...
#Grammatik: Frage
Wie fragst du auf Englisch: Ist es ein Hund?|Is it a dog?|It is a dog?|Are it a dog?|Is a dog it?|Bei der Frage tauschen is und it die Plätze: Is it ...?
#Grammatik: there is, there are
Welches Wort passt? There ___ three cats in the garden.|are|is|am|be|Bei mehreren Dingen sagt man there are.
Welches Wort passt? There ___ a ball under the bed.|is|are|am|have|Bei einem Ding sagt man there is.
#Grammatik: have got
Was bedeutet: I have got a brother.|Ich habe einen Bruder.|Ich bin ein Bruder.|Ich hätte gern einen Bruder.|Ich suche meinen Bruder.|Have got heißt haben oder besitzen.
Welches Wort passt? She ___ got a bike.|has|have|is|am|Bei he, she und it sagt man has got.
#Feste: Easter
Wie heißt Ostern auf Englisch?|Easter|Eastern|Christmas|Oster|Ostern heißt Easter. Eastern bedeutet östlich.
Zu welchem Fest isst man in England Hot Cross Buns?|Easter|Christmas|Halloween|Thanksgiving|Hot Cross Buns sind süße Brötchen mit einem Kreuz. Man isst sie an Ostern, besonders am Karfreitag.
#Feste: Bräuche im Vergleich
Wer bringt in England wie bei uns die Ostereier?|the Easter Bunny|Father Christmas|the Tooth Fairy|a pumpkin|Auch in England versteckt der Easter Bunny, der Osterhase, die Eier.
@5.1 Mathematik
#Große Zahlen
Welchen Stellenwert hat die Ziffer 4 in der Zahl 3 405 210?|Hunderttausender|Zehntausender|Millionen|Tausender|3 Millionen, 4 Hunderttausender, 0 Zehntausender, 5 Tausender.
Wie schreibt man „zwei Millionen dreißigtausend“ mit Ziffern?|2 030 000|2 300 000|2 003 000|230 000|Dreißigtausend sind 30 000, dazu kommen 2 000 000.
Wie viele Nullen hat eine Milliarde?|9|6|12|8|Eine Milliarde ist 1 000 000 000, also tausend Millionen.
#Zahlengerade
Auf einer Zahlengerade liegt ein Strich genau in der Mitte zwischen 400 und 500. Welche Zahl ist das?|450|440|405|460|Die Mitte zwischen 400 und 500 ist 450.
#Runden
Runde 47 863 auf Tausender.|48 000|47 000|47 900|50 000|Die Hunderterziffer ist 8, also wird aufgerundet.
Runde 2 449 auf Hunderter.|2 400|2 500|2 450|2 000|Die Zehnerziffer ist 4, also wird abgerundet.
#Zahlen vergleichen
Welche Zahl ist am größten?|1 010 100|1 001 100|1 010 010|1 001 010|Vergleiche Stelle für Stelle von links. 1 010 100 und 1 010 010 haben bei den Zehntausendern eine 1. Bei den Hundertern hat nur 1 010 100 eine 1.
#Überschlag
Mach einen Überschlag: 398 + 512 ist ungefähr …|900|800|1 000|700|398 ist fast 400, 512 ist fast 500. Zusammen ungefähr 900.
#Schriftliche Addition
Wie viel ist 2 345 + 4 678?|7 023|6 923|7 013|7 123|Schriftlich addieren mit Übertrag ergibt 7 023.
#Schriftliche Subtraktion
Wie viel ist 5 002 − 1 347?|3 655|3 665|4 655|3 755|Probe: 3 655 + 1 347 = 5 002.
#Schriftliche Multiplikation
Wie viel ist 234 · 12?|2 808|2 708|2 818|2 908|234 · 10 = 2 340 und 234 · 2 = 468. Zusammen 2 808.
#Schriftliche Division
Wie viel ist 864 : 8?|108|18|180|106|8 · 108 = 864. Die Null in der Mitte nicht vergessen!
Wie viel ist 1 476 : 12?|123|132|113|124|Probe: 12 · 123 = 1 476.
#Umkehraufgaben
Welche Aufgabe ist die Umkehraufgabe zu 56 : 7 = 8?|8 · 7 = 56|56 − 7 = 49|8 + 7 = 15|56 + 7 = 63|Die Umkehrung von Teilen ist Malnehmen.
#Punkt vor Strich
Wie viel ist 3 + 4 · 5?|23|35|27|60|Punkt vor Strich: erst 4 · 5 = 20, dann plus 3.
#Klammern
Wie viel ist (12 − 4) · 3?|24|0|6|36|Die Klammer zuerst: 12 − 4 = 8, dann 8 · 3 = 24.
#Vorteilhaftes Rechnen
Rechne geschickt: 25 · 17 · 4|1 700|1 600|1 750|170|Erst 25 · 4 = 100 rechnen, dann 100 · 17.
#Rechengesetze
Welches Gesetz zeigt 7 · 13 = 13 · 7?|Vertauschungsgesetz|Verbindungsgesetz|Verteilungsgesetz|Punkt vor Strich|Beim Malnehmen darf man die Zahlen vertauschen. Das heißt auch Kommutativgesetz.
Rechne geschickt: 6 · 98|588|598|578|688|6 · 100 − 6 · 2 = 600 − 12 = 588. Das ist das Verteilungsgesetz.
#Primzahlen
Welche Zahl ist eine Primzahl?|29|27|33|39|29 ist nur durch 1 und sich selbst teilbar. 27, 33 und 39 sind durch 3 teilbar.
#Teilbarkeitsregeln
Welche Zahl ist durch 3 teilbar?|471|472|473|475|Quersumme von 471: 4 + 7 + 1 = 12. 12 ist durch 3 teilbar.
Woran erkennst du, dass eine Zahl durch 5 teilbar ist?|Sie endet auf 0 oder 5.|Ihre Quersumme ist 5.|Sie endet auf 5 oder 10.|Sie ist ungerade.|Zum Beispiel 35, 120 oder 1 005.
#Teiler und Vielfache
Welche Zahl ist kein Teiler von 36?|8|9|12|4|36 : 8 geht nicht ohne Rest auf. 36 : 9 = 4, 36 : 12 = 3, 36 : 4 = 9.
Welche Zahl ist ein Vielfaches von 7?|63|57|67|71|63 = 9 · 7.
#ggT und kgV
Was ist der größte gemeinsame Teiler von 12 und 18?|6|3|2|36|6 teilt 12 und 18, eine größere Zahl tut das nicht.
Was ist das kleinste gemeinsame Vielfache von 4 und 6?|12|24|2|10|Vielfache von 4: 4, 8, 12. Vielfache von 6: 6, 12. Die 12 ist die erste gemeinsame.
#Daten erheben
Bei einer Strichliste macht man den fünften Strich quer. Für welche Zahl steht so ein Bündel?|5|4|10|6|Vier Striche und ein Querstrich sind fünf. So zählt man schneller.
Lina will wissen, welches Lieblingstier die Kinder ihrer Klasse haben. Was macht sie am besten?|eine Umfrage|ein Experiment|eine Messung|eine Schätzung|Bei einer Umfrage fragt man viele Leute und notiert die Antworten.
Wie kannst du prüfen, ob ein Würfel alle Zahlen gleich oft zeigt?|oft würfeln und mitzählen|einmal würfeln|den Würfel wiegen|die Augen zählen|Bei vielen Würfen siehst du in der Strichliste, ob eine Zahl auffällig oft kommt.
@5.1 Deutsch
#Gesprächsregeln
Welche Regel gehört zu einem guten Gespräch?|andere ausreden lassen|möglichst laut reden|schnell dazwischenrufen|nur selbst erzählen|Wer ausreden lässt und zuhört, zeigt Respekt.
#Sich vorstellen
Was passt gut, wenn du dich in der neuen Klasse vorstellst?|Name, Hobbys und Lieblingsfach|nur deine Handynummer|deine Zeugnisnoten|die Namen aller Nachbarn|So lernen dich die anderen kennen, ohne dass du Privates verrätst.
#Erzählen
In welcher Zeitform schreibt man meist eine Erlebniserzählung?|Präteritum|Präsens|Futur|Plusquamperfekt|Erzählungen stehen meist in der Vergangenheit: Ich lief, sie rief.
Wo ist die Spannung in einer Erzählung am größten?|am Höhepunkt im Hauptteil|in der Einleitung|in der Überschrift|ganz am Schluss|Auf den Höhepunkt baut man die Spannung Schritt für Schritt auf.
#Spannung aufbauen
Welches Wort macht eine Erzählung besonders spannend?|plötzlich|dann|und|danach|„Plötzlich“ zeigt, dass etwas Unerwartetes passiert.
Wie machst du eine Erzählung lebendig?|Gedanken und Gefühle beschreiben|nur Fakten aufzählen|sehr kurze Sätze ohne Gefühle|alles im Futur schreiben|Wenn der Leser weiß, was die Figur fühlt, fiebert er mit.
#Reizwortgeschichte
Was ist eine Reizwortgeschichte?|eine Geschichte mit vorgegebenen Wörtern|eine Geschichte über Ärger|eine Geschichte ohne Ende|eine Geschichte mit Bildern|Die Reizwörter müssen alle in deiner Geschichte vorkommen.
#Bildergeschichte
Was ist bei einer Bildergeschichte wichtig?|zu jedem Bild der Reihe nach erzählen|nur das letzte Bild beschreiben|die Bilder durcheinander erzählen|nur die Farben nennen|Die Bilder geben die Reihenfolge der Handlung vor.
#Wörtliche Rede
Welcher Satz ist richtig geschrieben?|Mia rief: „Komm schnell!“|Mia rief „Komm schnell!“|Mia rief: Komm schnell!|Mia rief, „komm schnell!“|Nach dem Begleitsatz kommt ein Doppelpunkt, die Rede steht in Anführungszeichen.
#Märchen
Welche Zahl kommt in Märchen besonders oft vor?|3|5|10|4|Drei Wünsche, drei Brüder, drei Aufgaben. Auch 7 und 12 sind Märchenzahlen.
Was gilt für die Figuren in Märchen?|Sie sind meist klar gut oder böse.|Sie haben immer echte Namen.|Sie leben heute in Städten.|Sie sind alle Tiere.|Am Ende siegt im Märchen meist das Gute.
Wer hat viele deutsche Märchen gesammelt und aufgeschrieben?|die Brüder Grimm|Johann Wolfgang von Goethe|Hans Christian Andersen|Wilhelm Busch|Jacob und Wilhelm Grimm veröffentlichten die „Kinder- und Hausmärchen“.
#Wortarten
Welches Wort ist ein Nomen?|Freude|freuen|fröhlich|gern|Vor ein Nomen kann man einen Artikel setzen: die Freude.
#Pronomen
Welches Wort ist ein Personalpronomen?|sie|mein|der|schnell|Personalpronomen stehen für Personen: ich, du, er, sie, es, wir, ihr, sie.
Welches Wort ist ein Possessivpronomen?|unser|wir|uns|euch|Possessivpronomen zeigen, wem etwas gehört: unser Haus.
#Die vier Fälle
Ich gebe dem Hund einen Knochen. In welchem Fall steht „dem Hund“?|Dativ|Akkusativ|Genitiv|Nominativ|Frage: Wem gebe ich den Knochen? Dem Hund. Wem fragt nach dem Dativ.
Mit welcher Frage findest du den Akkusativ?|Wen oder was?|Wem?|Wessen?|Wer oder was?|Ich sehe den Baum. Wen oder was sehe ich? Den Baum.
Mit welcher Frage findest du den Genitiv?|Wessen?|Wem?|Wen oder was?|Wo?|Das Fahrrad des Lehrers. Wessen Fahrrad? Des Lehrers.
#Verben und Zeitformen
Wie heißt das Präteritum von „ich gehe“?|ich ging|ich gehte|ich bin gegangen|ich gang|Gehen ist ein unregelmäßiges Verb.
Wie heißt das Perfekt von „ich laufe“?|ich bin gelaufen|ich habe gelaufen|ich lief|ich bin gelauft|Bei Bewegungsverben bildet man das Perfekt meist mit „sein“.
In welcher Zeitform steht „Wir haben gespielt.“?|Perfekt|Präteritum|Präsens|Futur|Das Perfekt bildet man mit „haben“ oder „sein“ und dem Partizip.
#Rechtschreibung
Welches Wort ist richtig geschrieben?|Sonne|Sone|Sohne|Sonnee|Nach einem kurzen Vokal folgt oft ein doppelter Konsonant.
Welches Wort ist richtig geschrieben?|Wiese|Wise|Wiehse|Wihse|Ein lang gesprochenes i schreibt man meistens ie.
#Großschreibung
Welcher Satz ist richtig geschrieben?|Das Laufen macht Spaß.|Das laufen macht Spaß.|Das Laufen macht spaß.|das laufen macht Spaß.|Mit Artikel davor wird ein Verb zum Nomen und groß geschrieben.
#Lesetechniken
Was sind Schlüsselwörter in einem Text?|die wichtigsten Wörter|die längsten Wörter|alle Nomen|die ersten Wörter|Schlüsselwörter helfen dir, den Inhalt schnell zu verstehen.
Wozu gibt man Textabschnitten eigene Überschriften?|um den Inhalt kurz zusammenzufassen|damit der Text länger wird|um Fehler zu finden|damit er schöner aussieht|So behältst du den Überblick über einen langen Text.
@5.1 Englisch
#Begrüßen
Wann sagt man „Good morning“?|am Vormittag|am Abend|in der Nacht|am Nachmittag|Am Nachmittag sagt man „Good afternoon“, am Abend „Good evening“.
#Sich vorstellen
Wie fragst du auf Englisch: „Wie heißt du?“|What's your name?|How are you?|Where are you from?|How old are you?|Antwort: My name is …
#Classroom phrases
Was heißt „Can you repeat that, please?“|Kannst du das bitte wiederholen?|Kannst du das bitte aufschreiben?|Kannst du bitte leiser sein?|Kannst du mir bitte helfen?|Repeat heißt wiederholen.
Was bedeutet „Open your books, please.“?|Öffnet bitte eure Bücher.|Schließt bitte eure Bücher.|Holt bitte eure Bücher.|Lest bitte eure Bücher.|Open heißt öffnen, close heißt schließen.
#Familie
Was heißt „aunt“?|Tante|Onkel|Oma|Cousine|Der Onkel heißt „uncle“.
Was heißt „grandparents“?|Großeltern|Eltern|Geschwister|Enkel|Grandma und grandpa sind die Großeltern.
#Zahlen
Wie schreibt man 13 auf Englisch?|thirteen|thirty|threeteen|thirdteen|Thirty ist 30. Die Zahlen 13 bis 19 enden auf -teen.
#Uhrzeit
Wie spät ist es bei „half past seven“?|7:30 Uhr|6:30 Uhr|7:15 Uhr|7:45 Uhr|Half past seven heißt: eine halbe Stunde nach sieben.
Wie spät ist es bei „quarter to nine“?|8:45 Uhr|9:15 Uhr|8:15 Uhr|9:45 Uhr|Quarter to nine heißt: Viertel vor neun.
#Wochentage
Welcher Tag kommt nach Monday?|Tuesday|Thursday|Sunday|Wednesday|Monday, Tuesday, Wednesday, Thursday …
#Farben
Was heißt „grey“?|grau|grün|braun|gelb|Grün heißt „green“, braun „brown“, gelb „yellow“.
#to be
Welches Wort passt? „I ___ ten years old.“|am|is|are|be|I am, you are, he/she/it is.
Welches Wort passt? „She ___ my best friend.“|is|am|are|be|Bei he, she und it heißt es „is“.
Welches Wort passt? „They ___ in class 5a.“|are|is|am|be|We, you und they haben „are“.
#Personalpronomen
Welches Pronomen ersetzt „Tom and I“?|we|they|you|he|Tom und ich sind zusammen „wir“, also „we“.
#have got
Welches passt? „She ___ a cat.“|has got|have got|is got|haves got|Bei he, she und it heißt es „has got“.
#Plural
Was ist die Mehrzahl von „child“?|children|childs|childes|childen|Child hat einen unregelmäßigen Plural.
Was ist die Mehrzahl von „box“?|boxes|boxs|boxen|boxies|Nach x, s, sh und ch hängt man -es an.
#Possessivbegleiter
Das ist Sarahs Fahrrad. „That's ___ bike.“|her|his|she|hers|Für ein Mädchen oder eine Frau sagt man „her“.
#Genitiv-s
Wie sagt man „Toms Hund“ auf Englisch?|Tom's dog|Toms dog|dog Tom|Tom dog's|Beim Genitiv-s steht ein Apostroph vor dem s.
#Imperativ
Welcher Satz ist eine Aufforderung?|Sit down, please.|She sits down.|Is he sitting?|They sat down.|Der Imperativ beginnt mit der Grundform des Verbs.
#can
Wie sagt man „Ich kann nicht schwimmen.“?|I can't swim.|I don't can swim.|I can swim not.|I not can swim.|Can't ist die Kurzform von „cannot“.
#Simple Present
Welches passt? „He ___ football every day.“|plays|play|playing|is play|He, she, it – das s muss mit!
Welches passt? „She ___ to school by bus.“|goes|go|gos|going|Bei „go“ hängt man -es an: goes.
#Landeskunde
Was tragen viele Kinder in Großbritannien in der Schule?|eine Schuluniform|einen Helm|Hausschuhe|eine Badekappe|An vielen britischen Schulen ist eine school uniform Pflicht.
Mit welchem Geld bezahlt man in Großbritannien?|Pfund|Euro|Dollar|Franken|Das britische Geld heißt pound.
@5.1 Biologie
#Kennzeichen des Lebendigen
Was ist ein Kennzeichen von Lebewesen?|Wachstum|Farbe|Härte|Glanz|Alle Lebewesen wachsen, auch Pflanzen.
Was hat ein Lebewesen, ein Stein aber nicht?|Stoffwechsel|Gewicht|eine Form|eine Temperatur|Lebewesen nehmen Stoffe auf und geben andere ab.
Was bedeutet Reizbarkeit bei Lebewesen?|auf Reize aus der Umwelt reagieren|schnell wütend werden|immer müde sein|sich nicht bewegen|Eine Pflanze wächst zum Licht, eine Katze hört ein Geräusch.
Was bedeutet Fortpflanzung?|Nachkommen bekommen|umziehen|sich ernähren|größer werden|Tiere bekommen Junge, Pflanzen bilden Samen.
Warum ist ein Feuer kein Lebewesen, obwohl es „wächst“?|Es zeigt nicht alle Kennzeichen des Lebendigen.|Es ist zu heiß.|Es ist nicht grün.|Es hat keine Farbe.|Ein Lebewesen muss alle Kennzeichen zeigen, zum Beispiel auch Fortpflanzung.
#Der Hund
Von welchem Tier stammt der Hund ab?|vom Wolf|vom Fuchs|vom Schakal|vom Luchs|Menschen haben vor vielen tausend Jahren Wölfe gezähmt.
Was bedeutet Züchtung?|Tiere mit gewünschten Merkmalen auswählen und vermehren|Tiere im Zoo füttern|wilde Tiere jagen|Tiere in die Freiheit lassen|So entstanden die vielen verschiedenen Hunderassen.
Welche Art Gebiss hat ein Hund?|ein Fleischfressergebiss|ein Pflanzenfressergebiss|ein Nagetiergebiss|gar keine Zähne|Der Hund hat lange Fangzähne und scharfe Reißzähne.
Welche Zähne sind beim Hund die Fangzähne?|die Eckzähne|die Schneidezähne|die Backenzähne|die Milchzähne|Mit den langen Eckzähnen packt und hält der Hund die Beute fest.
Wozu dienen die Reißzähne des Hundes?|Fleisch zerschneiden wie eine Schere|Gras zermahlen|Nüsse knacken|Wasser trinken|Die Reißzähne sind große, scharfe Backenzähne.
Wie läuft ein Hund?|als Zehengänger|als Sohlengänger|als Zehenspitzengänger|auf den Fersen|Der Hund läuft auf den Zehen. Das macht ihn schnell und ausdauernd.
Welcher Sinn ist beim Hund besonders gut?|der Geruchssinn|der Geschmackssinn|der Tastsinn|das Farbensehen|Hunde riechen viel besser als Menschen. Darum gibt es Spürhunde.
Warum folgt ein Hund seinem Menschen?|Er sieht seine Familie als Rudel.|Er hat Angst vor Katzen.|Er sieht schlecht.|Er ist ein Einzelgänger.|Wölfe leben im Rudel. Dieses Verhalten hat der Hund behalten.
Was zeigt ein Hund oft, wenn er den Schwanz einklemmt?|Angst oder Unterwerfung|Freude|Hunger|Angriffslust|Hunde verständigen sich mit Körpersprache.
#Haustierhaltung
Was braucht ein Hund jeden Tag?|viel Bewegung und Auslauf|ein warmes Bad|Schokolade|einen eigenen Fernseher|Zu richtiger Haltung gehören Bewegung, Futter, Wasser und Zuwendung.
#Haustiere im Vergleich
Was kann eine Katze, ein Hund aber nicht?|die Krallen einziehen|gut riechen|schnell laufen|bellen|So bleiben die Krallen der Katze scharf und sie läuft leise.
Wie jagt die Katze?|als Schleichjäger|als Hetzjäger im Rudel|als Aasfresser|gar nicht|Die Katze schleicht sich an und lauert. Der Wolf hetzt seine Beute.
Warum sieht eine Katze in der Dämmerung gut?|Ihre Pupillen werden sehr weit.|Sie hat Lampen im Auge.|Sie hat vier Augen.|Sie schließt die Augen.|Weite Pupillen lassen viel Licht ins Auge.
#Nutztiere
Wie nennt man Tiere wie das Rind, die ihr Futter nochmal kauen?|Wiederkäuer|Allesfresser|Nagetiere|Raubtiere|Das Rind holt das Gras wieder hoch und kaut es noch einmal.
Aus wie vielen Abschnitten besteht der Magen eines Rindes?|4|1|2|6|Pansen, Netzmagen, Blättermagen und Labmagen.
Was hat ein Rind im Oberkiefer statt Schneidezähnen?|eine Hornplatte|Fangzähne|Reißzähne|einen Schnabel|Das Rind drückt das Gras gegen die Hornplatte und rupft es ab.
#Tiere im Winter
Welche Tiere sind gleichwarm?|Vögel und Säugetiere|Fische und Frösche|Eidechsen und Schlangen|Schnecken und Käfer|Ihre Körpertemperatur bleibt immer etwa gleich.
Welches Tier ist wechselwarm?|Eidechse|Igel|Amsel|Fuchs|Die Körpertemperatur wechselwarmer Tiere hängt von der Umgebung ab.
Welches Tier hält Winterschlaf?|Igel|Eichhörnchen|Frosch|Reh|Beim Winterschlaf sinken Körpertemperatur und Herzschlag stark.
Welches Tier hält Winterruhe?|Eichhörnchen|Igel|Eidechse|Fledermaus|Bei der Winterruhe wacht das Tier öfter auf und frisst von seinen Vorräten.
Was passiert bei der Winterstarre?|Das Tier kühlt aus und bewegt sich nicht mehr.|Das Tier fliegt in den Süden.|Das Tier frisst besonders viel.|Das Tier bekommt Junge.|Winterstarre gibt es bei wechselwarmen Tieren wie Fröschen.
Warum fliegen Zugvögel im Herbst nach Süden?|weil sie im Winter zu wenig Futter finden|weil sie Urlaub machen|weil sie nicht schwimmen können|weil sie Angst vor Schnee haben|Störche und Schwalben fressen Insekten. Die gibt es bei uns im Winter kaum.
Wie schützen sich viele Säugetiere vor Kälte?|mit einem dichten Winterfell|mit Schuppen|mit dünner Haut|mit Kiemen|Im dichten Fell bleibt warme Luft hängen.
@5.1 Physik
#Dauermagnete
Welcher Gegenstand wird von einem Magneten angezogen?|ein Eisennagel|ein Stück Alufolie|eine Glasmurmel|ein Holzlöffel|Magnete ziehen Eisen, Nickel und Kobalt an.
Welches Metall wird von einem Magneten nicht angezogen?|Kupfer|Eisen|Nickel|Kobalt|Nicht alle Metalle sind magnetisch. Kupfer und Aluminium nicht.
#Magnetpole
Wie heißen die beiden Pole eines Magneten?|Nordpol und Südpol|Pluspol und Minuspol|Ostpol und Westpol|Oberpol und Unterpol|Oft ist der Nordpol rot und der Südpol grün gefärbt.
Was passiert, wenn du zwei Nordpole zusammenhältst?|Sie stoßen sich ab.|Sie ziehen sich an.|Nichts passiert.|Sie werden heiß.|Gleichnamige Pole stoßen sich ab.
Was passiert, wenn ein Nordpol und ein Südpol sich nähern?|Sie ziehen sich an.|Sie stoßen sich ab.|Sie verlieren ihre Kraft.|Sie drehen sich weg.|Ungleichnamige Pole ziehen sich an.
Wo ist ein Stabmagnet am stärksten?|an den beiden Enden|genau in der Mitte|überall gleich|nur an der Seite|An den Polen bleiben die meisten Büroklammern hängen.
Was passiert, wenn man einen Stabmagneten durchbricht?|Es entstehen zwei Magnete mit je zwei Polen.|Man hat einen Nordpol und einen Südpol einzeln.|Beide Teile sind unmagnetisch.|Nur ein Teil bleibt magnetisch.|Pole lassen sich nicht trennen. Jedes Stück hat wieder Nord- und Südpol.
#Magnetisieren
Wie kannst du einen Eisennagel magnetisieren?|mit einem Magneten oft in eine Richtung darüberstreichen|ihn ins Wasser legen|ihn mit Papier reiben|ihn anmalen|Dabei richten sich die Elementarmagnete im Nagel aus.
#Entmagnetisieren
Wodurch verliert ein Magnet seine Kraft?|durch starkes Erhitzen|durch Abkühlen im Kühlschrank|durch Lesen daneben|durch Einpacken in Papier|Auch kräftige Schläge können einen Magneten schwächen.
#Elementarmagnete
Wie sind die Elementarmagnete in einem unmagnetischen Eisenstück angeordnet?|durcheinander|alle in eine Richtung|im Kreis|es gibt keine|Erst wenn sie geordnet sind, wirkt das Eisen wie ein Magnet.
Was stellt man sich im Modell der Elementarmagnete vor?|viele winzige Magnete im Eisen|kleine Batterien im Eisen|Luftblasen im Eisen|Wasser im Eisen|Ein Modell hilft, etwas Unsichtbares zu erklären.
#Magnetfeld
Womit kann man die Wirkung um einen Magneten sichtbar machen?|mit Eisenfeilspänen|mit Sand|mit Zucker|mit Wasser|Die Späne ordnen sich zu Linien, den Feldlinien.
#Dauermagnete
Wirkt ein Magnet durch ein Blatt Papier hindurch?|Ja, durch Papier und Holz.|Nein, gar nicht.|Nur durch Eisen.|Nur im Wasser.|Darum hält ein Magnet einen Zettel am Kühlschrank.
Warum hält ein Magnet an der Kühlschranktür?|Die Tür enthält Stahl, also Eisen.|Die Tür ist klebrig.|Die Tür ist kalt.|Die Tür ist aus Kunststoff.|Stahl besteht größtenteils aus Eisen.
#Kompass
Was ist die Nadel eines Kompasses?|ein kleiner Magnet|ein Thermometer|ein Holzstab|eine Batterie|Die Nadel dreht sich frei und richtet sich nach Norden aus.
Wohin zeigt der Nordpol einer Kompassnadel?|nach Norden|nach Süden|nach Osten|nach Westen|Daher hat der Nordpol seinen Namen.
#Erde als Magnet
Welcher magnetische Pol liegt in der Nähe des geografischen Nordpols?|ein magnetischer Südpol|ein magnetischer Nordpol|gar keiner|ein Pluspol|Der Nordpol der Nadel wird angezogen. Das geht nur von einem Südpol.
#Kompass
Warum war der Kompass für Seefahrer so wichtig?|Sie fanden die Richtung auch ohne Sonne und Sterne.|Er zeigte die Tiefe des Meeres.|Er maß die Geschwindigkeit.|Er sagte das Wetter voraus.|Ohne Kompass wären viele Entdeckungsreisen nicht möglich gewesen.
Was passiert, wenn du einen Magneten neben einen Kompass legst?|Die Nadel zeigt falsch.|Der Kompass wird schwerer.|Nichts passiert.|Die Nadel fällt ab.|Der Magnet lenkt die Kompassnadel ab.
Wo wurde der Kompass sehr früh benutzt?|in China|in Australien|in Brasilien|in Kanada|In China kannte man magnetische Kompasse schon vor rund tausend Jahren.
#Sicherheit
Warum dürfen kleine Kinder keine starken Mini-Magnete verschlucken?|Sie können sich im Körper anziehen und verletzen.|Sie schmecken schlecht.|Sie machen müde.|Sie werden im Bauch heiß.|Verschluckte Magnete sind ein Notfall für den Arzt.
Wovon sollte man starke Magnete fernhalten?|von Bankkarten mit Magnetstreifen|von Holzstiften|von Wasser|von Papier|Magnete können Magnetstreifen und manche Geräte stören.
#Dauermagnete
Wo hat ein Hufeisenmagnet seine Pole?|an den beiden Enden|in der Biegung|überall|an der Außenseite|Die Form bringt beide Pole nah zusammen.
Welche drei Metalle werden von Magneten angezogen?|Eisen, Nickel, Kobalt|Eisen, Kupfer, Gold|Silber, Nickel, Zinn|Aluminium, Eisen, Blei|Stahl wird angezogen, weil er Eisen enthält.
#Magnetisieren
Was passiert mit einer Büroklammer, die lange an einem Magneten hängt?|Sie wird selbst kurz magnetisch.|Sie wird zu Kupfer.|Sie wird leichter.|Sie schmilzt.|Sie kann dann eine zweite Klammer festhalten.
@5.1 Chemie
#Stoffe und Körper
Welches Wort bezeichnet einen Stoff?|Holz|Tisch|Löffel|Flasche|Ein Stoff ist das Material. Ein Körper ist der Gegenstand daraus.
Welches Wort bezeichnet einen Körper?|Nagel|Eisen|Glas|Kupfer|Der Nagel ist ein Gegenstand, er besteht aus dem Stoff Eisen.
Was stimmt über einen Löffel?|Er kann aus verschiedenen Stoffen bestehen.|Er ist immer aus Holz.|Er ist ein Stoff.|Er kann nur aus Metall sein.|Es gibt Löffel aus Metall, Holz oder Kunststoff.
#Chemie im Alltag
Wo begegnet dir Chemie im Alltag?|beim Kuchenbacken|nirgendwo|nur im Labor|nur in Fabriken|Beim Backen verändern sich Stoffe. Chemie ist überall.
#Sicher experimentieren
Was trägst du beim Experimentieren zum Schutz der Augen?|eine Schutzbrille|eine Sonnenbrille|eine Taucherbrille|nichts|Die Schutzbrille schützt vor Spritzern.
Was ist im Chemieraum verboten?|essen und trinken|zuhören|Protokoll schreiben|die Schutzbrille tragen|Im Fachraum könnten Reste von Chemikalien ins Essen gelangen.
Wie prüft man im Chemieraum den Geruch eines Stoffes?|vorsichtig zufächeln|tief einatmen|direkt dranhalten|probieren|So kommt nur wenig von dem Stoff in die Nase.
Darf man im Chemieraum Stoffe probieren?|Nein, niemals.|Ja, wenn sie weiß sind.|Ja, ein kleines bisschen.|Ja, wenn sie gut riechen.|Auch harmlos aussehende Stoffe können giftig sein.
Was machst du mit langen Haaren beim Arbeiten am Gasbrenner?|zusammenbinden|offen lassen|nass machen|nach vorne legen|Offene Haare können Feuer fangen.
#Gasbrenner
Was machst du beim Anzünden eines Gasbrenners, bevor du das Gas aufdrehst?|das Streichholz anzünden|die Luftzufuhr ganz öffnen|den Schlauch abziehen|den Brenner schütteln|Luftzufuhr zu, Streichholz brennt – erst dann das Gas öffnen.
Welche Flamme des Gasbrenners ist am heißesten?|die blaue, rauschende Flamme|die gelbe, leuchtende Flamme|die rote Flamme|alle sind gleich heiß|Mit viel Luft verbrennt das Gas vollständig und heißer.
Wann leuchtet die Flamme des Gasbrenners gelb?|wenn die Luftzufuhr geschlossen ist|wenn die Luftzufuhr ganz offen ist|wenn kein Gas fließt|wenn es draußen regnet|Die gelbe Flamme ist gut sichtbar und darum die Sicherheitsflamme.
#Sicher experimentieren
Wohin zeigt die Öffnung eines Reagenzglases beim Erhitzen?|von allen Personen weg|zum Gesicht|zum Nachbarn|nach unten|So trifft niemanden etwas, falls es herausspritzt.
#Gefahrensymbole
Was bedeutet das Gefahrensymbol mit der Flamme?|leicht entzündbar|giftig|ätzend|umweltschädlich|Solche Stoffe von Feuer fernhalten.
Was bedeutet das Gefahrensymbol mit dem Totenkopf?|giftig|entzündbar|explosiv|harmlos|Giftige Stoffe können schon in kleinen Mengen schaden.
#Versuchsprotokoll
Was schreibt man im Versuchsprotokoll unter „Beobachtung“?|was man sieht, hört oder riecht|was man vermutet|wer mitgemacht hat|was man zu Mittag isst|Die Erklärung kommt erst danach in der Auswertung.
Was steht ganz am Anfang eines Versuchsprotokolls?|die Frage oder Vermutung|das Ergebnis|die Auswertung|die Note|Danach folgen Material, Durchführung, Beobachtung und Auswertung.
#Sicher experimentieren
Wozu dient der Not-Aus-Schalter im Chemieraum?|Er stellt im Notfall Gas und Strom ab.|Er schaltet das Licht heller.|Er öffnet die Fenster.|Er startet den Unterricht.|Merk dir, wo er hängt.
#Stoffeigenschaften
Mit welchem Sinn erkennst du, ob ein Stoff glänzt?|mit den Augen|mit der Nase|mit den Ohren|mit der Zunge|Glanz und Farbe sieht man.
Welche Farbe hat Kupfer?|rötlich-braun|silbern|gelb|schwarz|An der Farbe kann man Kupfer gut erkennen.
Wie prüft man, welcher von zwei Stoffen härter ist?|Man ritzt den einen mit dem anderen.|Man riecht daran.|Man wiegt sie.|Man legt sie ins Wasser.|Der härtere Stoff hinterlässt einen Kratzer im weicheren.
Woran erkennt man Metalle oft schon mit den Augen?|am typischen Metallglanz|an ihrer grünen Farbe|an ihrem Duft|an ihrer Durchsichtigkeit|Frisch poliert glänzen Metalle stark.
Wie kannst du Zucker und Salz sicher unterscheiden, ohne zu probieren?|erhitzen: Zucker wird braun|anschauen: Salz ist rot|daran riechen|sie schütteln|Zucker karamellisiert, Salz bleibt weiß.
Welche Eigenschaften hat Glas?|durchsichtig und zerbrechlich|weich und biegsam|magnetisch und rostig|flüssig und klebrig|Darum nimmt man Glas für Fenster.
Wie riecht Essig?|sauer und stechend|süß wie Vanille|gar nicht|wie Rosen|Der Geruch ist eine Eigenschaft, an der man Essig erkennt.
Woran erkennt man einen Stoff sicher?|an mehreren Eigenschaften zusammen|nur an der Farbe|nur an der Form|nur am Gewicht|Man stellt einen Steckbrief mit vielen Eigenschaften auf.
@5.1 Erdkunde
#Himmelsrichtungen
In welcher Himmelsrichtung geht die Sonne auf?|im Osten|im Westen|im Norden|im Süden|Im Osten geht sie auf, im Süden nimmt sie ihren Lauf, im Westen geht sie unter.
Wo steht die Sonne bei uns mittags?|im Süden|im Norden|im Osten|im Westen|Mittags steht die Sonne bei uns im Süden am höchsten.
Welche Himmelsrichtung liegt zwischen Norden und Osten?|Nordosten|Südosten|Nordwesten|Südwesten|Die Zwischenrichtungen setzen sich aus zwei Richtungen zusammen.
#Orientierung
Womit bestimmt ein GPS-Gerät deinen Standort?|mit Signalen von Satelliten|mit einem Magneten|mit dem Sonnenstand|mit einem Thermometer|Satelliten kreisen um die Erde und senden Signale.
#Maßstab
Auf einer Karte im Maßstab 1 : 100 000 ist 1 cm wie viel in echt?|1 km|100 m|10 km|100 km|100 000 cm sind 1 000 m, also 1 km.
Auf einer Karte 1 : 50 000 misst du 4 cm. Wie weit ist das in echt?|2 km|4 km|20 km|500 m|1 cm sind 500 m. 4 · 500 m = 2 000 m.
#Karten lesen
Was erklärt die Legende einer Karte?|die Bedeutung der Zeichen und Farben|eine alte Sage|den Weg zur Schule|das Alter der Karte|Ohne Legende versteht man die Kartenzeichen nicht.
Was bedeutet die grüne Farbe auf einer physischen Karte?|Tiefland|Wald|Gebirge|Wiese|Die Farben zeigen die Höhe. Grün ist niedrig.
Was zeigt Braun auf einer physischen Karte?|Gebirge|Ackerland|Wüste|Städte|Je dunkler das Braun, desto höher das Land.
Was zeigt eine politische Karte?|Staaten und ihre Grenzen|Höhen und Tiefen|das Wetter|Tiere und Pflanzen|Die Staaten sind meist in verschiedenen Farben gemalt.
Wie heißt eine Karte zu einem bestimmten Thema, zum Beispiel Klima?|thematische Karte|physische Karte|politische Karte|Stadtplan|Im Atlas findest du viele thematische Karten.
#Kontinente und Ozeane
Wie viele Kontinente gibt es?|7|5|6|9|Afrika, Antarktika, Asien, Australien, Europa, Nord- und Südamerika.
Welcher Ozean ist der größte?|der Pazifik|der Atlantik|der Indische Ozean|das Mittelmeer|Der Pazifik heißt auch Stiller Ozean.
Welcher Kontinent ist der kleinste?|Australien|Europa|Antarktika|Südamerika|Europa ist der zweitkleinste.
#Gradnetz
Was teilt der Äquator?|die Erde in Nord- und Südhalbkugel|die Erde in Ost und West|Europa und Asien|den Atlantik in zwei Meere|Der Äquator ist der längste Breitenkreis.
Durch welche Stadt verläuft der Nullmeridian?|London|Berlin|Paris|Rom|Er geht durch den Londoner Stadtteil Greenwich.
Wie verlaufen die Breitenkreise?|parallel zum Äquator|von Pol zu Pol|schräg über die Erde|nur auf der Südhalbkugel|Die Längenkreise verlaufen von Pol zu Pol.
#Topografie Niedersachsen
Wie heißt die Landeshauptstadt von Niedersachsen?|Hannover|Braunschweig|Oldenburg|Göttingen|In Hannover sitzt der Landtag.
Welcher Fluss fließt durch Hannover?|die Leine|die Elbe|der Rhein|die Donau|Die Leine mündet später in die Aller.
Welches Mittelgebirge liegt im Südosten Niedersachsens?|der Harz|der Schwarzwald|die Alpen|das Erzgebirge|Der höchste Berg im Harz ist der Brocken.
#Topografie Deutschland
Welcher Fluss mündet bei Bremerhaven in die Nordsee?|die Weser|die Elbe|die Ems|der Main|Die Weser fließt durch Niedersachsen und Bremen.
Wie heißt der höchste Berg Deutschlands?|die Zugspitze|der Brocken|der Feldberg|der Watzmann|Die Zugspitze ist fast 3 000 m hoch und liegt in den Alpen.
Wie heißt die Hauptstadt von Bayern?|München|Nürnberg|Stuttgart|Augsburg|Stuttgart ist die Hauptstadt von Baden-Württemberg.
#Naturräume Deutschlands
Welche Reihenfolge der Naturräume stimmt von Norden nach Süden?|Küste, Tiefland, Mittelgebirge, Alpenvorland, Alpen|Alpen, Küste, Tiefland, Mittelgebirge, Alpenvorland|Tiefland, Küste, Alpen, Mittelgebirge, Alpenvorland|Küste, Mittelgebirge, Tiefland, Alpen, Alpenvorland|Von Norden nach Süden wird Deutschland immer höher.
In welchem Naturraum liegt Hannover?|im Norddeutschen Tiefland|in den Alpen|im Alpenvorland|an der Küste|Hannover liegt am Südrand des Tieflandes, nicht weit vom Bergland.
Wo liegt das Wattenmeer?|an der Nordseeküste|in den Alpen|am Bodensee|im Harz|Bei Ebbe fällt das Watt trocken.
#Topografie Europa
Wie viele Nachbarländer hat Deutschland?|9|5|7|12|Zum Beispiel Dänemark, Polen, Frankreich und Österreich.
@5.1 Geschichte
#Zeitrechnung
Was bedeutet „v. Chr.“?|vor Christi Geburt|vor Christoph Kolumbus|viele Christen|von Christus gemacht|Unsere Zeitrechnung beginnt mit der Geburt von Jesus Christus.
Was liegt länger zurück?|500 v. Chr.|300 v. Chr.|100 n. Chr.|500 n. Chr.|Vor Christus zählt man rückwärts: Größere Zahlen sind älter.
Wie viele Jahre hat ein Jahrhundert?|100|10|1 000|50|Ein Jahrtausend hat 1 000 Jahre.
In welchem Jahrhundert leben wir heute?|im 21. Jahrhundert|im 20. Jahrhundert|im 22. Jahrhundert|im 19. Jahrhundert|Die Jahre 2001 bis 2100 sind das 21. Jahrhundert.
#Epochen
In welcher Reihenfolge folgen die Epochen aufeinander?|Antike, Mittelalter, Neuzeit|Mittelalter, Antike, Neuzeit|Neuzeit, Antike, Mittelalter|Antike, Neuzeit, Mittelalter|Davor liegt die Ur- und Frühgeschichte.
#Zeitstrahl
Wozu benutzt man einen Zeitstrahl?|um Ereignisse zeitlich zu ordnen|um Entfernungen zu messen|um Karten zu zeichnen|um zu rechnen|Auf dem Zeitstrahl sieht man, was früher und was später war.
#Quellen
Welches ist eine geschichtliche Quelle?|ein alter Brief aus jener Zeit|ein Schulbuchtext von heute|ein neuer Spielfilm|ein Sachbuch von heute|Quellen stammen aus der Zeit, über die wir etwas wissen wollen.
Was ist ein Schulbuchtext über die Steinzeit?|eine Darstellung|eine Sachquelle|eine Bildquelle|eine Textquelle|Darstellungen schreiben Menschen später über die Vergangenheit.
Was für eine Quelle ist ein Faustkeil?|eine Sachquelle|eine Textquelle|eine Bildquelle|eine mündliche Quelle|Sachquellen sind Gegenstände aus der Vergangenheit.
#Spurensuche
Wer sucht im Boden nach Spuren aus der Vergangenheit?|Archäologen|Astronauten|Architekten|Apotheker|Archäologen graben vorsichtig und untersuchen die Funde.
Was ist ein Zeitzeuge?|jemand, der etwas selbst erlebt hat|eine besonders alte Uhr|ein Richter|ein Buch über die Zeit|Deine Großeltern sind Zeitzeugen für ihre Kindheit.
#Spurensuche Region
Was ist Plattdeutsch?|eine alte Regionalsprache im Norden|eine Sprache aus Bayern|eine Geheimschrift|eine Sprache aus Österreich|In Niedersachsen sprechen manche Menschen noch Platt.
#Spurensuche Familie
Wie erfährst du etwas über die Geschichte deiner Familie?|alte Fotos ansehen und Großeltern fragen|im Lexikon nach deinem Namen suchen|nur raten|eine Zeitung von heute lesen|Familienfotos und Erzählungen sind wichtige Quellen.
#Altsteinzeit
Wie lebten die Menschen in der Altsteinzeit?|als Jäger und Sammler|als Bauern in Dörfern|als Händler in Städten|als Ritter auf Burgen|Sie jagten Tiere und sammelten Beeren, Nüsse und Wurzeln.
Warum zogen die Menschen der Altsteinzeit oft weiter?|Sie folgten den Tierherden.|Sie machten Urlaub.|Sie hatten Streit mit Nachbarn.|Sie suchten Schulen.|Menschen, die umherziehen, nennt man Nomaden.
Was war der Faustkeil?|ein Werkzeug aus Stein|eine Waffe aus Eisen|ein Musikinstrument|ein Spielzeug aus Holz|Mit dem Faustkeil konnte man schneiden, schaben und hacken.
Warum war das Feuer für die Steinzeitmenschen so wichtig?|für Wärme, Licht und Schutz vor Tieren|um Metall zu schmelzen|um Strom zu erzeugen|um Glas zu machen|Mit Feuer konnte man auch Fleisch braten.
Was malten Steinzeitmenschen oft an Höhlenwände?|Tiere|Autos|Burgen|Landkarten|Berühmte Höhlenmalereien gibt es zum Beispiel in Frankreich.
Wo in Niedersachsen fand man uralte Holzspeere aus der Altsteinzeit?|in Schöningen|in Hannover|in Cuxhaven|auf Norderney|Die Schöninger Speere gehören zu den ältesten Jagdwaffen der Welt.
#Steinzeit
Warum heißt die Steinzeit so?|Werkzeuge waren vor allem aus Stein.|Die Menschen wohnten in Steinhäusern.|Es gab nur Steine zu essen.|Es regnete Steine.|Metalle kannten die Menschen damals noch nicht.
#Jungsteinzeit
Wann begannen Menschen, sesshaft zu werden?|vor etwa 10 000 Jahren|vor etwa 1 000 Jahren|vor etwa 500 Jahren|vor etwa 100 Jahren|Das begann zuerst im Vorderen Orient, in Mitteleuropa etwas später. Diese große Veränderung nennt man neolithische Revolution.
Was bedeutet „sesshaft werden“?|an einem festen Ort wohnen|viel sitzen|umherziehen|auf Bäumen wohnen|Die Menschen bauten Häuser und legten Felder an.
Wovon lebten die Menschen in der Jungsteinzeit vor allem?|von Ackerbau und Viehzucht|von Fabrikarbeit|vom Handel mit Gold|nur vom Fischen|Sie bauten Getreide an und hielten Tiere.
Welche Tiere hielten die ersten Bauern?|Schafe, Ziegen und Rinder|Pferde, Kamele und Elefanten|Löwen, Tiger und Bären|Hamster, Katzen und Papageien|Sie lieferten Fleisch, Milch, Wolle und Leder.
Was erfanden die Menschen in der Jungsteinzeit?|Töpfe aus gebranntem Ton|das Auto|das Telefon|die Eisenbahn|In Tontöpfen konnten sie Vorräte aufbewahren.
Wo begann der Ackerbau zuerst?|im Vorderen Orient|in Skandinavien|in Australien|in Nordamerika|Das Gebiet heißt auch „Fruchtbarer Halbmond“.
@5.2 Mathematik
#Körper
Welcher Körper hat weder Ecken noch Kanten?|Kugel|Zylinder|Kegel|Würfel|Die Kugel ist überall rund. Zylinder und Kegel haben Kanten am Kreisrand.
Welcher Körper hat eine Kreisfläche und eine Spitze?|Kegel|Zylinder|Pyramide|Prisma|Eine Eistüte hat die Form eines Kegels.
Wie viele Ecken hat eine Pyramide mit quadratischer Grundfläche?|5|4|6|8|4 Ecken unten und eine Spitze oben.
Welcher Körper hat zwei gleiche Vielecke als Grund- und Deckfläche und Rechtecke als Seitenflächen?|Prisma|Pyramide|Kegel|Kugel|Auch Würfel und Quader sind besondere Prismen.
#Netze
Aus welchen Flächen besteht das Netz eines Würfels?|aus 6 Quadraten|aus 4 Quadraten|aus 4 Quadraten und 2 Rechtecken|aus 8 Quadraten|Faltet man das Netz, entstehen die 6 gleichen Seiten des Würfels.
#Schrägbilder
Wozu zeichnet man ein Schrägbild?|um einen Körper räumlich darzustellen|um Flächen zu berechnen|um ein Netz zu falten|um Winkel zu messen|Im Schrägbild sieht ein Körper auf dem Papier fast wie echt aus.
#Kantenmodelle
Du baust ein Kantenmodell eines Würfels mit 5 cm langen Kanten. Wie viel Draht brauchst du?|60 cm|30 cm|40 cm|125 cm|Ein Würfel hat 12 Kanten. 12 · 5 cm = 60 cm.
#Geraden
In welchem Winkel schneiden sich zwei zueinander senkrechte Geraden?|90°|45°|180°|60°|Senkrechte Geraden bilden einen rechten Winkel.
Was gilt für zwei zueinander parallele Geraden?|Sie schneiden sich nie.|Sie schneiden sich rechtwinklig.|Sie schneiden sich einmal.|Sie sind immer gleich lang.|Parallele Geraden haben überall den gleichen Abstand, wie Schienen.
#Koordinatensystem
Ein Punkt hat den x-Wert 3 und den y-Wert 5. Wie kommst du vom Nullpunkt dorthin?|3 nach rechts, 5 nach oben|5 nach rechts, 3 nach oben|3 nach oben, 5 nach links|3 nach links, 5 nach oben|Zuerst kommt immer der x-Wert nach rechts, dann der y-Wert nach oben.
#Größen
Wie viel Gramm sind 2 kg 300 g?|2 300 g|2 030 g|230 g|23 000 g|2 kg sind 2 000 g. Dazu kommen 300 g.
Wie viele Sekunden hat eine Stunde?|3 600|600|360|6 000|60 Minuten mal 60 Sekunden ergibt 3 600 Sekunden.
Wie viel ist 4,50 € + 2,75 €?|7,25 €|6,25 €|7,15 €|6,75 €|4 € + 2 € = 6 €, 50 ct + 75 ct = 1,25 €. Zusammen 7,25 €.
Wie viele Kilogramm sind eine Tonne?|1 000 kg|100 kg|10 000 kg|500 kg|1 t = 1 000 kg. Ein kleines Auto wiegt etwa eine Tonne.
Wie viele Millimeter sind 7 cm?|70 mm|7 mm|700 mm|0,7 mm|1 cm hat 10 mm.
#Flächeninhalt
Ein Rechteck ist 6 cm lang und 4 cm breit. Wie groß ist sein Flächeninhalt?|24 cm²|20 cm²|10 cm²|48 cm²|Flächeninhalt = Länge mal Breite: 6 cm · 4 cm = 24 cm².
#Umfang
Ein Rechteck ist 6 cm lang und 4 cm breit. Wie groß ist sein Umfang?|20 cm|24 cm|10 cm|48 cm|Umfang = 6 + 4 + 6 + 4 = 20 cm.
#Flächeninhalt
Ein Quadrat hat 7 m lange Seiten. Wie groß ist sein Flächeninhalt?|49 m²|28 m²|14 m²|21 m²|7 m · 7 m = 49 m².
#Umfang
Ein Quadrat hat 9 cm lange Seiten. Wie groß ist sein Umfang?|36 cm|81 cm|18 cm|27 cm|Ein Quadrat hat 4 gleiche Seiten: 4 · 9 cm = 36 cm.
#Flächeneinheiten
Wie viele Quadratdezimeter sind 1 m²?|100 dm²|10 dm²|1 000 dm²|50 dm²|Bei Flächeneinheiten ist die Umrechnungszahl 100.
#Zusammengesetzte Figuren
Eine L-Form besteht aus einem Rechteck mit 5 cm mal 3 cm und einem Quadrat mit 2 cm Seitenlänge. Wie groß ist die Fläche?|19 cm²|15 cm²|17 cm²|23 cm²|15 cm² + 4 cm² = 19 cm².
#Volumen
Ein Quader ist 5 cm lang, 3 cm breit und 2 cm hoch. Wie groß ist sein Volumen?|30 cm³|10 cm³|15 cm³|60 cm³|Volumen = Länge mal Breite mal Höhe: 5 · 3 · 2 = 30.
Ein Würfel hat 3 cm lange Kanten. Wie groß ist sein Volumen?|27 cm³|9 cm³|18 cm³|54 cm³|3 cm · 3 cm · 3 cm = 27 cm³.
#Raumeinheiten
Wie viel ist ein Liter?|1 dm³|1 cm³|1 m³|10 dm³|Ein Würfel mit 10 cm Kantenlänge fasst genau einen Liter.
Wie viele Kubikzentimeter sind 1 dm³?|1 000 cm³|100 cm³|10 cm³|10 000 cm³|Bei Raumeinheiten ist die Umrechnungszahl 1 000.
#Formeln
Welche Formel gilt für das Volumen eines Quaders mit den Kanten a, b und c?|V = a · b · c|V = a + b + c|V = 2 · a · b|V = 4 · a · b|Man multipliziert Länge, Breite und Höhe.
@5.2 Deutsch
#Beschreiben
In welcher Zeitform schreibt man eine Beschreibung?|Präsens|Präteritum|Perfekt|Futur|Eine Beschreibung sagt, wie etwas jetzt ist.
Wie geht man bei einer Tierbeschreibung am besten vor?|vom Gesamteindruck zu Einzelheiten|von hinten nach vorn springend|nur mit Gefühlen|nur mit Zahlen|Erst Größe und Art, dann Kopf, Körper, Beine und Schwanz.
Was ist bei einer Beschreibung wichtig?|genau und sachlich sein|möglichst spannend sein|viele Gefühle zeigen|wörtliche Rede benutzen|Der Leser soll sich das Tier oder Ding genau vorstellen können.
In welcher Reihenfolge beschreibt man oft eine Person?|von Kopf bis Fuß|von den Schuhen zur Nase und zurück|zuerst die Hobbys|nach dem Alphabet|Eine feste Reihenfolge macht die Beschreibung übersichtlich.
Du hast deinen Rucksack verloren. Was gehört in die Suchanzeige?|Farbe, Größe und Besonderheiten|wie traurig du bist|was du gefrühstückt hast|wann du Geburtstag hast|Mit genauen Merkmalen kann man den Rucksack erkennen.
#Adjektive steigern
Wie heißt der Komparativ von „groß“?|größer|am größten|großer|mehr groß|Positiv groß, Komparativ größer, Superlativ am größten.
Wie heißt der Superlativ von „gut“?|am besten|am gutesten|besser|am güten|Gut wird unregelmäßig gesteigert: gut, besser, am besten.
Wie steigert man „viel“?|viel, mehr, am meisten|viel, vieler, am vielsten|viel, mehr, am mehrsten|viel, besser, am meisten|Auch „viel“ ist unregelmäßig.
Wie heißt die Grundform eines Adjektivs, zum Beispiel „klein“?|Positiv|Komparativ|Superlativ|Infinitiv|Der Positiv ist die ungesteigerte Form.
#Adjektive deklinieren
Welches Wort passt? „Ich spiele mit dem ___ Hund.“|kleinen|kleiner|kleines|kleine|Nach „mit dem“ steht der Dativ: mit dem kleinen Hund.
#Gedichte
Wie heißt eine Zeile in einem Gedicht?|Vers|Strophe|Absatz|Reim|Mehrere Verse zusammen bilden eine Strophe.
Wie nennt man einen Abschnitt aus mehreren Versen?|Strophe|Kapitel|Reim|Titel|Zwischen den Strophen ist oft eine Leerzeile.
#Reimformen
Welches Reimschema hat ein Paarreim?|aabb|abab|abba|abcd|Beim Paarreim reimen sich zwei Zeilen direkt hintereinander.
Welches Reimschema hat ein Kreuzreim?|abab|aabb|abba|aaaa|Die Reime überkreuzen sich: Zeile 1 mit 3, Zeile 2 mit 4.
Welches Reimschema hat ein umarmender Reim?|abba|abab|aabb|abcb|Das äußere Reimpaar umarmt das innere.
#Gedichte vortragen
Was hilft beim Vortragen eines Gedichts?|langsam sprechen und Pausen machen|so schnell wie möglich sprechen|leise in das Blatt murmeln|den Reim weglassen|Pausen und Betonung machen den Vortrag lebendig.
#Jugendbuch
Wer ist die Hauptfigur in einem Buch?|die Figur, um die es vor allem geht|die älteste Figur|der Autor des Buches|die Figur auf Seite eins|Die Hauptfigur erlebt die wichtigsten Dinge der Handlung.
Wie nennt man den Ort, an dem eine Geschichte spielt?|Schauplatz|Höhepunkt|Erzähler|Kapitel|Zum Schauplatz gehören Ort und oft auch die Zeit.
#Präpositionen
Welches Wort ist eine Präposition?|unter|unten|unser|und|Präpositionen zeigen Verhältnisse an: unter dem Tisch.
Welchen Fall verlangt die Präposition „mit“?|Dativ|Akkusativ|Genitiv|Nominativ|Mit dem Rad, mit der Mutter.
Welchen Fall verlangt die Präposition „für“?|Akkusativ|Dativ|Genitiv|Nominativ|Für den Vater, für dich.
Welchen Fall verlangt „wegen“ in der Schriftsprache?|Genitiv|Akkusativ|Nominativ|keinen Fall|Wegen des Regens fiel das Spiel aus.
#Wortstamm
Was ist der Wortstamm von „Spielerin“?|spiel|spieler|erin|pie|An den Stamm hängen sich Endungen wie -er und -in.
#Zeichensetzung
Welcher Satz ist richtig?|Ich kaufe Äpfel, Birnen und Bananen.|Ich kaufe Äpfel Birnen, und Bananen.|Ich kaufe, Äpfel, Birnen und Bananen.|Ich kaufe Äpfel, Birnen, und, Bananen.|Bei Aufzählungen trennt man mit Komma, vor „und“ steht keins.
Welches Zeichen gehört ans Ende von „Kommst du morgen mit“?|ein Fragezeichen|ein Punkt|ein Komma|ein Doppelpunkt|Fragesätze enden mit einem Fragezeichen.
#Wörterbuch
Welches Wort steht im Wörterbuch zuerst?|Bahn|Ball|Bank|Baum|Der dritte Buchstabe entscheidet: h kommt vor l, n und u.
Unter welchem Wort findest du „lief“ im Wörterbuch?|laufen|lief|Lauf|liefern|Verben stehen im Wörterbuch in der Grundform.
#Bibliothek
Wie findest du in der Bibliothek schnell ein bestimmtes Buch?|im Katalog nach dem Titel suchen|alle Regale abgehen|nach der Farbe suchen|das dickste Buch nehmen|Der Katalog zeigt dir, in welchem Regal das Buch steht.
@5.2 Englisch
#Freizeit
Was heißt „swimming pool“?|Schwimmbad|Badewanne|Badeanzug|Teich|Swim heißt schwimmen, pool heißt Becken.
#Haus und Zimmer
Was heißt „kitchen“?|Küche|Kinderzimmer|Keller|Wohnzimmer|Das Wohnzimmer heißt „living room“.
Was heißt „bedroom“?|Schlafzimmer|Badezimmer|Esszimmer|Flur|Bed heißt Bett. Das Badezimmer ist das „bathroom“.
#Einkaufen
Was heißt „How much is it?“|Wie viel kostet das?|Wie viele sind das?|Wie alt ist das?|Wie spät ist es?|Das fragt man beim Einkaufen.
Wie bittest du im Laden höflich um ein Eis?|Can I have an ice cream, please?|Give me ice cream!|I want ice cream now.|Ice cream, you!|Mit „Can I have …, please?“ klingst du freundlich.
#Simple Present Fragen
Welches Wort passt? „___ you like pizza?“|Do|Does|Are|Is|Bei I, you, we, they fragt man mit „do“.
Welches Wort passt? „___ she play tennis?“|Does|Do|Is|Has|Bei he, she, it fragt man mit „does“. Dann hat „play“ kein s.
#Simple Present Verneinung
Welches passt? „He ___ like milk.“|doesn't|don't|isn't|not|Bei he, she, it verneint man mit „doesn't“.
Welches passt? „We ___ have a dog.“|don't|doesn't|aren't|not|Bei I, you, we, they verneint man mit „don't“.
#Häufigkeitsadverbien
Was heißt „never“?|nie|oft|manchmal|immer|Always = immer, often = oft, sometimes = manchmal.
Welcher Satz ist richtig?|I always get up at seven.|I get always up at seven.|Always I get up at seven at.|I get up always at seven.|Häufigkeitswörter stehen meist vor dem Verb.
#Present Progressive
Welches passt? „Look! The baby ___.“|is sleeping|sleeps|sleeping|are sleeping|„Look!“ zeigt: Es passiert gerade jetzt.
Welcher Satz beschreibt, was gerade passiert?|I am reading a book.|I read books every day.|I read a book yesterday.|I can read a book.|Present Progressive: am/is/are + Verb mit -ing.
Wie heißt die -ing-Form von „swim“?|swimming|swiming|swimeing|swimmming|Nach kurzem Vokal wird der Endkonsonant verdoppelt.
#Fragewörter
Wie heißt „wo“ auf Englisch?|where|who|when|what|Where are you? Wo bist du?
Wie heißt „warum“ auf Englisch?|why|who|how|which|Die Antwort beginnt oft mit „because“.
Was heißt „who“?|wer|wie|wo|was|Who is that? Wer ist das?
Welches Wort passt? „___ old are you?“|How|What|Who|Where|How old are you? Wie alt bist du?
#some und any
Welches passt? „Have you got ___ apples?“|any|some|much|a|In Fragen und verneinten Sätzen steht meist „any“.
Welches passt? „There is ___ milk in the fridge.“|some|any|many|a|In bejahten Sätzen steht meist „some“.
#Objektpronomen
Ich mag Lisa. „I like ___.“|her|she|hers|his|Nach dem Verb steht das Objektpronomen: her.
Kannst du uns helfen? „Can you help ___?“|us|we|our|ours|We wird als Objekt zu „us“.
#Simple Past
Welches passt? „Yesterday I ___ at home.“|was|were|am|is|Die Vergangenheit von am und is ist „was“.
Welches passt? „They ___ at the zoo last Sunday.“|were|was|are|be|Die Vergangenheit von are ist „were“.
Wie heißt die Vergangenheit von „play“?|played|plaid|playd|plaied|Regelmäßige Verben bekommen -ed.
Wie heißt die Vergangenheit von „visit“?|visited|visitted|visitet|visits|Visit ist regelmäßig: visited.
#Nachrichten schreiben
Wie beginnt man eine kurze Nachricht an einen Freund?|Hi Ben,|Goodbye Ben,|Thank you Ben,|Yours Ben,|Am Ende schreibt man zum Beispiel „See you, Mia“.
@5.2 Biologie
#Wirbeltiere
In wie viele Klassen teilt man die Wirbeltiere ein?|5|3|4|7|Fische, Amphibien, Reptilien, Vögel und Säugetiere.
#Fische
Womit atmen Fische?|mit Kiemen|mit Lungen|mit der Haut allein|mit dem Maul|Die Kiemen holen Sauerstoff aus dem Wasser.
Wozu dient die Schwimmblase der Fische?|zum Schweben im Wasser|zum Atmen|zum Fressen|zum Hören|Mit mehr oder weniger Gas darin schwebt der Fisch höher oder tiefer.
Warum hat ein Fisch eine stromlinienförmige Körperform?|Er gleitet leichter durchs Wasser.|Er kann besser hören.|Er bleibt wärmer.|Er kann an Land gehen.|Diese Form ist an das Leben im Wasser angepasst.
Was spürt ein Fisch mit dem Seitenlinienorgan?|Wasserbewegungen|Licht|Gerüche|Wärme|So merkt der Fisch Feinde und Hindernisse.
#Amphibien
Wie ist die Haut von Amphibien?|nackt und feucht|mit Federn|mit Hornschuppen|mit Fell|Frösche atmen auch durch ihre feuchte Haut.
Womit atmet eine Kaulquappe?|mit Kiemen|mit Lungen|mit Federn|mit Tracheen|Die Kaulquappe ist die Larve des Frosches und lebt im Wasser.
Wie heißt die Verwandlung von der Kaulquappe zum Frosch?|Metamorphose|Häutung|Mauser|Winterstarre|Dabei wachsen Beine, der Schwanz verschwindet und Lungen entstehen.
Welches Tier ist eine Amphibie?|Feuersalamander|Eidechse|Schlange|Schildkröte|Eidechse, Schlange und Schildkröte sind Reptilien.
#Reptilien
Womit ist die Haut von Reptilien bedeckt?|mit Hornschuppen|mit Federn|mit Schleim|mit Haaren|Hornschuppen schützen vor dem Austrocknen.
Wo legen die meisten Reptilien ihre Eier ab?|an Land|im Wasser|in Vogelnestern|auf Bäumen|Die Eier haben eine feste, ledrige Schale.
#Vögel
Womit ist der Körper der Vögel bedeckt?|mit Federn|mit Schuppen|mit Fell|mit nackter Haut|Nur Vögel haben Federn.
Warum sind Vogelknochen gut zum Fliegen?|Sie sind hohl und leicht.|Sie sind besonders schwer.|Sie sind aus Knorpel.|Sie sind sehr dick.|Ein leichter Körper braucht weniger Kraft zum Fliegen.
Wozu dienen die Daunenfedern?|Sie halten warm.|Sie lenken beim Flug.|Sie bilden den Schwanz.|Sie schützen vor Feinden.|Daunen sind weich und liegen unter den Konturfedern.
Welcher Muskel bewegt beim Vogel die Flügel nach unten?|der große Brustmuskel|der Beinmuskel|der Halsmuskel|der Schwanzmuskel|Er ist der kräftigste Muskel des Vogels.
#Säugetiere
Was haben alle Säugetiere gemeinsam?|Sie säugen ihre Jungen mit Milch.|Sie legen Eier mit Kalkschale.|Sie atmen mit Kiemen.|Sie haben Federn.|Daher kommt der Name Säugetier.
Welches Tier ist ein Säugetier?|Wal|Hai|Pinguin|Krokodil|Der Wal atmet mit Lungen und säugt seine Jungen.
Zu welcher Wirbeltierklasse gehört die Fledermaus?|Säugetiere|Vögel|Reptilien|Amphibien|Sie kann fliegen, hat aber Fell und säugt ihre Jungen.
#Skelett des Menschen
Welche Form hat die Wirbelsäule des Menschen?|doppelt S-förmig|ganz gerade|wie ein C|wie ein Kreis|Die S-Form federt Stöße beim Gehen und Springen ab.
Was liegt als Puffer zwischen den Wirbeln?|die Bandscheiben|die Sehnen|die Rippen|die Muskeln|Bandscheiben wirken wie kleine Stoßdämpfer.
Was schützt die Wirbelsäule?|das Rückenmark|das Herz|die Lunge|den Magen|Das Rückenmark läuft durch einen Kanal in den Wirbeln.
Ungefähr wie viele Knochen hat ein erwachsener Mensch?|etwa 200|etwa 50|etwa 500|etwa 1 000|Es sind ungefähr 206 Knochen.
#Gelenke
Welches Gelenk ist das Kniegelenk vor allem?|ein Scharniergelenk|ein Kugelgelenk|ein Sattelgelenk|gar kein Gelenk|Wie eine Tür lässt es sich vor allem in eine Richtung beugen.
Welches Gelenk erlaubt Bewegungen in alle Richtungen?|das Kugelgelenk|das Scharniergelenk|das Kniegelenk|das Fingergelenk|Die Schulter ist ein Kugelgelenk, du kannst den Arm kreisen.
#Muskeln
Welcher Muskel beugt den Arm?|der Bizeps|der Trizeps|der Wadenmuskel|der Bauchmuskel|Der Trizeps auf der Rückseite streckt den Arm. Sie sind Gegenspieler.
Warum braucht man zwei Muskeln für ein Gelenk?|Ein Muskel kann nur ziehen, nicht drücken.|Einer ist immer müde.|Einer ist nur Reserve.|Muskeln wachsen nur zu zweit.|Darum arbeiten Beuger und Strecker als Gegenspieler.
Was verbindet Muskeln mit den Knochen?|Sehnen|Nerven|Adern|Bandscheiben|Die Achillessehne verbindet den Wadenmuskel mit der Ferse.
#Haltung
Wie trägst du deinen Schulranzen am besten?|auf beiden Schultern|nur auf einer Schulter|in einer Hand|vor dem Bauch|So wird die Wirbelsäule gleichmäßig belastet.
@5.2 Physik
#Stromkreis
Wann leuchtet eine Lampe in einem Stromkreis?|wenn der Stromkreis geschlossen ist|wenn ein Kabel fehlt|wenn der Schalter offen ist|wenn die Batterie leer ist|Der Strom braucht einen geschlossenen Weg von der Quelle und zurück.
Was gehört zu einem einfachen Stromkreis?|Quelle, Leitungen und Lampe|nur eine Lampe|nur eine Batterie|Magnet und Kompass|Oft kommt noch ein Schalter dazu.
Was macht ein geöffneter Schalter?|Er unterbricht den Stromkreis.|Er verstärkt den Strom.|Er schließt den Stromkreis.|Er lädt die Batterie.|Ist der Schalter offen, ist die Lampe aus.
#Schaltzeichen
Wofür steht im Schaltplan ein Kreis mit einem Kreuz darin?|für eine Lampe|für eine Batterie|für einen Schalter|für einen Motor|Ein Motor ist ein Kreis mit einem M.
#Schaltpläne
Was ist ein Schaltplan?|eine Zeichnung mit Schaltzeichen|ein Foto vom Stromkreis|eine Liste der Preise|eine Bauanleitung für Möbel|Mit Schaltzeichen versteht jeder auf der Welt den Plan.
#Reihenschaltung
Zwei Lampen sind in Reihe geschaltet. Eine geht kaputt. Was passiert?|Beide gehen aus.|Die andere leuchtet heller.|Nichts passiert.|Die andere blinkt.|In der Reihenschaltung gibt es nur einen Weg für den Strom.
#Parallelschaltung
Wie sind die Lampen in einer Wohnung geschaltet?|parallel|in Reihe|gar nicht|alle an einem Schalter|So kann man jede Lampe einzeln ein- und ausschalten.
#UND-Schaltung
Bei einer UND-Schaltung sind zwei Schalter in Reihe. Wann leuchtet die Lampe?|nur wenn beide Schalter geschlossen sind|wenn einer geschlossen ist|immer|wenn beide offen sind|Beispiel: Eine Maschine startet nur, wenn man mit beiden Händen drückt.
#ODER-Schaltung
Im Bus kann man an vielen Knöpfen den Halt-Wunsch drücken. Welche Schaltung ist das?|ODER-Schaltung|UND-Schaltung|Reihenschaltung von Lampen|gar keine Schaltung|Egal welcher Knopf gedrückt wird, das Signal geht an.
#Leiter und Isolatoren
Welcher Stoff leitet den Strom gut?|Kupfer|Kunststoff|Glas|Gummi|Metalle sind gute Leiter. Darum sind Kabel innen aus Kupfer.
Welcher Stoff ist ein Isolator?|Kunststoff|Eisen|Aluminium|Kupfer|Isolatoren leiten den Strom nicht.
Warum ist ein Kabel außen mit Kunststoff ummantelt?|damit man keinen Stromschlag bekommt|damit es bunt ist|damit es schneller leitet|damit es schwerer ist|Der Kunststoff isoliert den Kupferdraht.
Leitet eine Bleistiftmine den Strom?|Ja, sie besteht aus Graphit.|Nein, nie.|Nur, wenn sie nass ist.|Nur, wenn sie spitz ist.|Graphit ist kein Metall, leitet aber trotzdem.
#Gefahren durch Strom
Warum darf man nie mit nassen Händen an Steckdosen fassen?|Wasser leitet den Strom.|Die Steckdose rostet.|Die Hände werden kalt.|Das Wasser verdampft.|Leitungswasser enthält gelöste Stoffe und leitet darum.
#Spannung
In welcher Einheit misst man die elektrische Spannung?|Volt|Meter|Gramm|Grad|Die Einheit ist nach Alessandro Volta benannt.
Welche Spannung hat eine Steckdose in Deutschland?|230 Volt|1,5 Volt|12 Volt|4,5 Volt|Diese Spannung ist lebensgefährlich!
Welche Spannung hat eine normale kleine Batterie (Mignon)?|1,5 Volt|230 Volt|100 Volt|50 Volt|Damit kann man gefahrlos experimentieren.
#Gefahren durch Strom
Womit darfst du in der Schule selbst Stromkreise bauen?|mit einer 4,5-Volt-Batterie|mit der Steckdose|mit einem Stromkabel vom Herd|mit der Oberleitung der Bahn|Experimente nur mit kleinen, ungefährlichen Spannungen!
#Sicherung
Was macht eine Sicherung im Haus?|Sie unterbricht bei Gefahr den Stromkreis.|Sie erzeugt Strom.|Sie macht das Licht heller.|Sie speichert Strom.|So schützt sie vor Bränden durch zu viel Strom.
#Kurzschluss
Was ist ein Kurzschluss?|Strom fließt ohne Gerät direkt zurück zur Quelle.|ein sehr kurzes Kabel|eine leere Batterie|ein ausgeschaltetes Licht|Dabei kann ein Kabel sehr heiß werden.
#Schutzleiter
Welche Farbe hat der Schutzleiter im Kabel?|grün-gelb|rot|blau|schwarz|Der Schutzleiter leitet gefährlichen Strom sicher ab.
#Elektromagnet
Woraus besteht ein Elektromagnet?|aus einer Drahtspule mit Eisenkern|aus einem Holzstab|aus einem Stück Glas|aus zwei Batterien|Fließt Strom durch die Spule, wird sie magnetisch.
Was ist der große Vorteil eines Elektromagneten?|Man kann ihn ein- und ausschalten.|Er braucht keinen Strom.|Er zieht auch Holz an.|Er ist immer an.|Ein Dauermagnet wirkt dagegen immer.
Wie macht man einen Elektromagneten stärker?|mit mehr Windungen in der Spule|mit weniger Draht|ohne Eisenkern|mit einem Holzkern|Auch mehr Strom macht ihn stärker.
Wo wird ein Elektromagnet benutzt?|im Kran auf dem Schrottplatz|in einer Kerze|in einem Bleistift|in einem Holztisch|Der Kran hebt Eisenschrott an und lässt ihn durch Ausschalten wieder fallen.
@5.2 Chemie
#Aggregatzustände
Welche drei Aggregatzustände gibt es?|fest, flüssig, gasförmig|heiß, warm, kalt|groß, mittel, klein|hart, weich, nass|Wasser kann Eis, Wasser oder Dampf sein.
In welchem Aggregatzustand ist Wasserdampf?|gasförmig|fest|flüssig|pulvrig|Wasserdampf ist unsichtbar. Den weißen Nebel sieht man erst, wenn er kondensiert.
#Zustandsänderungen
Wie heißt der Übergang von fest zu flüssig?|Schmelzen|Erstarren|Verdampfen|Kondensieren|Eis schmilzt zu Wasser.
Wie heißt der Übergang von flüssig zu fest?|Erstarren|Schmelzen|Sublimieren|Verdampfen|Wasser erstarrt im Gefrierfach zu Eis.
Wie heißt der Übergang von flüssig zu gasförmig beim Kochen?|Verdampfen|Kondensieren|Erstarren|Schmelzen|Kochendes Wasser verdampft.
Nach dem Duschen ist der Spiegel beschlagen. Wie heißt dieser Vorgang?|Kondensieren|Verdampfen|Schmelzen|Sublimieren|Wasserdampf wird am kalten Spiegel wieder flüssig.
Wie heißt der direkte Übergang von fest zu gasförmig?|Sublimieren|Schmelzen|Kondensieren|Erstarren|Wäsche trocknet so auch bei Frost an der Leine.
Eine Pfütze trocknet in der Sonne, ohne zu kochen. Wie nennt man das?|Verdunsten|Schmelzen|Erstarren|Kondensieren|Verdunsten ist Verdampfen unterhalb der Siedetemperatur.
#Schmelz- und Siedetemperatur
Bei welcher Temperatur schmilzt Eis?|0 °C|10 °C|100 °C|−20 °C|Das ist die Schmelztemperatur von Wasser.
Bei welcher Temperatur siedet Wasser normalerweise?|100 °C|50 °C|80 °C|200 °C|Das gilt bei normalem Luftdruck.
#Temperatur und Aggregatzustand
In welchem Zustand ist Wasser bei −10 °C?|fest|flüssig|gasförmig|halb flüssig|Unter 0 °C ist Wasser gefroren.
In welchem Zustand ist Wasser bei 50 °C?|flüssig|fest|gasförmig|gefroren|Zwischen 0 °C und 100 °C ist Wasser flüssig.
#Zustandsänderungen
Was passiert mit flüssigem Kerzenwachs, wenn es abkühlt?|Es erstarrt.|Es verdampft.|Es kondensiert.|Es sublimiert.|Wachs wird beim Abkühlen wieder fest.
#Schmelztemperatur
Welcher Stoff hat die höchste Schmelztemperatur?|Eisen|Eis|Butter|Kerzenwachs|Eisen schmilzt erst bei über 1 500 °C.
#Aggregatzustände
Welcher Stoff ist bei Zimmertemperatur gasförmig?|Sauerstoff|Quecksilber|Eisen|Zucker|Sauerstoff ist ein Teil der Luft.
Welches Metall ist bei Zimmertemperatur flüssig?|Quecksilber|Eisen|Kupfer|Gold|Quecksilber ist giftig und darf nicht angefasst werden.
#Löslichkeit
Welcher Stoff löst sich in Wasser?|Zucker|Sand|Öl|Kieselsteine|Gelöster Zucker ist unsichtbar, aber man schmeckt ihn.
Wie bekommst du das Salz aus Salzwasser zurück?|das Wasser verdampfen lassen|das Wasser filtern|das Wasser schütteln|das Wasser einfrieren|Das Wasser geht in die Luft, das Salz bleibt zurück.
#Brennbarkeit
Welcher Stoff ist brennbar?|Holz|Glas|Stein|Sand|Brennbarkeit ist eine wichtige Stoffeigenschaft.
#Elektrische Leitfähigkeit
Welche Stoffe leiten den elektrischen Strom gut?|Metalle|Kunststoffe|Glas|Holz|Die elektrische Leitfähigkeit kann man mit einem Stromkreis prüfen.
#Eigenschaft und Verwendung
Warum sind Stromkabel innen aus Kupfer?|Kupfer leitet Strom sehr gut.|Kupfer ist durchsichtig.|Kupfer ist magnetisch.|Kupfer ist brennbar.|Aus der Eigenschaft folgt die Verwendung.
Warum sind Topfgriffe oft aus Kunststoff?|Kunststoff leitet Wärme schlecht.|Kunststoff ist sehr schwer.|Kunststoff leitet Wärme gut.|Kunststoff ist durchsichtig.|So verbrennst du dir nicht die Finger.
Warum sind Kochtöpfe meist aus Metall?|Metall leitet Wärme gut.|Metall ist durchsichtig.|Metall ist brennbar.|Metall löst sich in Wasser.|Die Hitze der Herdplatte kommt schnell ans Essen.
Warum macht man Fensterscheiben aus Glas?|Glas ist durchsichtig.|Glas ist biegsam.|Glas ist brennbar.|Glas ist weich.|Licht kommt hindurch, Wind und Regen nicht.
#Zustandsänderungen
Was passiert mit einem Eiswürfel in deiner warmen Hand?|Er schmilzt.|Er verdampft sofort.|Er wird größer.|Er erstarrt.|Die Wärme deiner Hand lässt das Eis schmelzen.
@5.2 Erdkunde
#Daseinsgrundfunktionen
Was gehört zu den Daseinsgrundfunktionen?|sich erholen|Fernsehen schauen|Geburtstag feiern|Fußball sammeln|Wohnen, arbeiten, sich versorgen, sich bilden, sich erholen und am Verkehr teilnehmen.
Zu welcher Daseinsgrundfunktion gehört der Schulbesuch?|sich bilden|wohnen|sich erholen|sich versorgen|Schule, Bücherei und Kurse gehören zum Bilden.
#Stadt und Umland
Was ist ein Pendler?|jemand, der täglich zur Arbeit in einen anderen Ort fährt|jemand, der nie das Haus verlässt|ein Uhrmacher|ein Tourist im Urlaub|Viele Menschen wohnen im Umland und arbeiten in Hannover.
Was ist das Umland einer Stadt?|das Gebiet rund um die Stadt|die Innenstadt|ein anderes Land|der Stadtpark|Stadt und Umland brauchen einander.
Womit fahren viele Pendler aus dem Umland nach Hannover?|mit der S-Bahn|mit dem Schiff|mit dem Flugzeug|mit der Seilbahn|Die S-Bahn verbindet Hannover mit der Region.
#Stadt und Land
Was ist ein Vorteil des Lebens in der Stadt?|kurze Wege zu Geschäften und Ärzten|niedrige Mieten|sehr wenig Verkehr|viel Platz für Tiere|Dafür sind Wohnungen in der Stadt oft teuer.
Was ist oft ein Nachteil auf dem Land?|weite Wege und seltene Busse|zu viele Hochhäuser|zu laute Straßen|zu viele Kinos|Auf dem Land braucht man öfter ein Auto oder Fahrrad.
#Erholung
Welcher See ist ein beliebtes Ausflugsziel nahe Hannover?|das Steinhuder Meer|der Bodensee|der Chiemsee|die Müritz|Es ist der größte See in Nordwestdeutschland.
#Landwirtschaft
Was ist eine Börde?|ein Gebiet mit sehr fruchtbarem Boden|ein hohes Gebirge|ein Moor|ein großer Wald|Der Boden in der Börde heißt Löss.
Was wird in der Hildesheimer Börde viel angebaut?|Zuckerrüben und Weizen|Bananen und Reis|Wein und Oliven|Kaffee und Tee|Der fruchtbare Boden ist ideal für den Ackerbau.
#Wirtschaftssektoren
Zu welchem Sektor gehört die Landwirtschaft?|primärer Sektor|sekundärer Sektor|tertiärer Sektor|gar keinem|Im primären Sektor werden Rohstoffe gewonnen.
Zu welchem Sektor gehört eine Autofabrik?|sekundärer Sektor|primärer Sektor|tertiärer Sektor|Freizeitsektor|Im sekundären Sektor werden Waren hergestellt.
Welcher Beruf gehört zum tertiären Sektor (Dienstleistungen)?|Friseurin|Bäuerin|Bergmann|Fabrikarbeiter|Dienstleister stellen keine Waren her, sie helfen anderen.
In welchem Sektor arbeiten heute die meisten Menschen in Deutschland?|im tertiären Sektor|im primären Sektor|im sekundären Sektor|in allen gleich viele|Etwa drei von vier Menschen arbeiten in Dienstleistungen.
#Landwirtschaft
Wie hat sich der Bauernhof seit früher verändert?|Heute machen Maschinen viel Arbeit.|Heute arbeiten mehr Menschen dort.|Heute gibt es keine Tiere mehr.|Heute wird alles von Hand gemacht.|Früher halfen viele Menschen und Pferde auf dem Hof.
Was bedeutet Massentierhaltung?|sehr viele Tiere auf engem Raum|Tiere auf großen Weiden|nur ein Tier pro Hof|Tiere im Zoo|Sie liefert billiges Fleisch, ist aber für die Tiere oft schlecht.
Was gilt für Bio-Landwirtschaft?|Die Tiere haben mehr Platz.|Es gibt mehr chemische Spritzmittel.|Die Tiere stehen nur im Stall.|Es gibt keine Regeln.|Im Ökolandbau sind künstliche Dünger und viele Spritzmittel verboten.
Wo in Niedersachsen werden besonders viele Schweine und Hühner gehalten?|im Westen, z. B. bei Vechta und Cloppenburg|im Harz|in der Innenstadt Hannovers|auf den Ostfriesischen Inseln|Diese Gegend heißt Oldenburger Münsterland.
#Industrie
In welcher niedersächsischen Stadt steht das große VW-Stammwerk?|Wolfsburg|Lüneburg|Celle|Cuxhaven|Volkswagen ist einer der größten Arbeitgeber Niedersachsens.
Welcher Weg führt vom Rohstoff zum Auto?|Eisenerz, Stahl, Blech, Auto|Auto, Blech, Stahl, Eisenerz|Holz, Papier, Stahl, Auto|Sand, Glas, Eisenerz, Auto|Aus Eisenerz wird Stahl, daraus Bleche für die Karosserie.
Was machen Zulieferbetriebe?|Sie liefern Teile an eine Fabrik.|Sie verkaufen Autos.|Sie reparieren Straßen.|Sie bauen Getreide an.|Ein Auto besteht aus Tausenden Teilen von vielen Firmen.
Was ist typisch für die Arbeit am Fließband?|Jeder macht einen kleinen Arbeitsschritt.|Einer baut das ganze Auto.|Es wird nur draußen gearbeitet.|Es gibt keine Maschinen.|Diese Arbeitsteilung macht die Herstellung schneller.
#Dienstleistungen
Wofür ist Hannover weltweit bekannt?|für große Messen|für hohe Berge|für einen Meereshafen|für Wüsten|Zur Hannover Messe kommen Besucher aus aller Welt.
#Daseinsgrundfunktionen
Zu welcher Daseinsgrundfunktion gehört der Einkauf im Supermarkt?|sich versorgen|sich bilden|sich erholen|wohnen|Wir versorgen uns mit Lebensmitteln und anderen Dingen.
#Landwirtschaft
Was ist Viehhaltung?|Tiere wie Kühe oder Schweine halten|Gemüse anbauen|Bäume pflanzen|Fische angeln|Ackerbau und Viehhaltung sind die zwei Teile der Landwirtschaft.
@5.2 Geschichte
#Ägypten
An welchem Fluss entstand die Hochkultur Ägypten?|am Nil|am Rhein|an der Donau|am Amazonas|Ohne den Nil wäre Ägypten eine Wüste.
Was brachte die jährliche Nilüberschwemmung?|fruchtbaren Schlamm für die Felder|Gold aus den Bergen|Sand für die Wüste|Salz aus dem Meer|Auf dem schwarzen Schlamm wuchs das Getreide gut.
Wie hieß der Herrscher im alten Ägypten?|Pharao|Kaiser|Sultan|Zar|Die Ägypter verehrten den Pharao wie einen Gott.
Wozu wurden die Pyramiden gebaut?|als Gräber für Pharaonen|als Wohnhäuser|als Kornspeicher|als Sternwarten|Die bekanntesten stehen bei Gizeh.
Wie heißt die größte Pyramide in Gizeh?|Cheops-Pyramide|Tutanchamun-Pyramide|Nofretete-Pyramide|Kleopatra-Pyramide|Sie war über 140 Meter hoch.
Warum wurden Tote in Ägypten mumifiziert?|Man glaubte an ein Leben nach dem Tod.|Damit sie leichter wurden.|Weil es zu heiß war.|Damit man sie verkaufen konnte.|Der Körper sollte für das Jenseits erhalten bleiben.
Wie hieß der Sonnengott der Ägypter?|Re|Zeus|Odin|Jupiter|Die Ägypter verehrten viele Götter, oft mit Tierköpfen.
#Arbeitsteilung
Was bedeutet Arbeitsteilung in Ägypten?|Jeder hatte eine bestimmte Aufgabe.|Alle machten dasselbe.|Niemand musste arbeiten.|Nur der Pharao arbeitete.|Es gab Bauern, Handwerker, Schreiber, Priester und Beamte.
#Schrift
Wie heißt die Schrift der alten Ägypter?|Hieroglyphen|Runen|Keilschrift|Lateinschrift|Hieroglyphen sind Bildzeichen.
Worauf schrieben die Ägypter oft?|auf Papyrus|auf Papier aus Holz|auf Plastik|auf Glas|Papyrus wurde aus einer Sumpfpflanze am Nil gemacht.
Warum waren Schreiber in Ägypten so wichtig?|Nur wenige konnten lesen und schreiben.|Sie bauten die Pyramiden allein.|Sie waren die Könige.|Sie fuhren die Schiffe.|Sie notierten Ernten, Steuern und Befehle.
Mit welchem Fund konnte man die Hieroglyphen entschlüsseln?|mit dem Stein von Rosette|mit der Maske des Tutanchamun|mit der Himmelsscheibe|mit einem Faustkeil|Darauf stand derselbe Text in drei Schriften.
Ungefähr wann entstanden die ersten Hieroglyphen?|um 3000 v. Chr.|um 500 n. Chr.|um 1000 n. Chr.|um 100 v. Chr.|Das ist über 5 000 Jahre her.
#Medien
Wer erfand um 1450 den Buchdruck mit beweglichen Buchstaben?|Johannes Gutenberg|Martin Luther|Albert Einstein|Karl der Große|Danach konnten Bücher viel schneller hergestellt werden.
Welche Reihenfolge der Medien stimmt?|Hieroglyphen, Buchdruck, Radio, Internet|Radio, Hieroglyphen, Internet, Buchdruck|Buchdruck, Internet, Hieroglyphen, Radio|Internet, Radio, Buchdruck, Hieroglyphen|Medien haben sich über Tausende Jahre entwickelt.
#Griechen
Was ist eine Polis?|ein griechischer Stadtstaat|ein griechischer Gott|ein Schiff|ein Tempel|Athen und Sparta waren berühmte Poleis.
Wofür war Sparta bekannt?|für eine harte Erziehung zum Kämpfen|für die erste Demokratie|für die Olympischen Spiele|für große Pyramiden|Jungen wurden in Sparta schon früh zu Kriegern ausgebildet.
#Demokratie in Athen
Was bedeutet das Wort Demokratie?|Herrschaft des Volkes|Herrschaft eines Königs|Herrschaft der Götter|Herrschaft der Reichen|Das Wort kommt aus dem Griechischen: demos = Volk.
Wer durfte in Athen in der Volksversammlung abstimmen?|nur freie Männer mit Bürgerrecht|alle Einwohner|auch Frauen und Sklaven|nur der König|Frauen, Sklaven und Fremde durften nicht mitbestimmen.
#Griechen
Was war die griechische Kolonisation?|Griechen gründeten Städte rund ums Mittelmeer.|Griechen bauten Pyramiden.|Griechen entdeckten Amerika.|Griechen zogen nach Skandinavien.|Gründe waren zum Beispiel Landmangel und Handel.
#Olympische Spiele
Zu Ehren welches Gottes fanden die Olympischen Spiele statt?|Zeus|Poseidon|Hermes|Apollon|In Olympia stand ein großer Zeus-Tempel.
Alle wie viele Jahre fanden die Olympischen Spiele statt?|alle 4 Jahre|jedes Jahr|alle 2 Jahre|alle 10 Jahre|Das ist bei den heutigen Spielen immer noch so.
Was bekamen Sieger in Olympia?|einen Kranz aus Olivenzweigen|eine Goldmedaille|ein Auto|einen Pokal aus Silber|Zu Hause wurden sie dann wie Helden gefeiert.
#Götter und Mythen
Auf welchem Berg wohnten die griechischen Götter?|auf dem Olymp|auf dem Vesuv|auf dem Mount Everest|auf der Zugspitze|Der Olymp ist der höchste Berg Griechenlands.
Wer war die griechische Göttin der Weisheit?|Athene|Aphrodite|Hera|Artemis|Nach ihr ist die Stadt Athen benannt.
#Mythos und Logos
Was ist der Unterschied zwischen Mythos und Logos?|Mythos erklärt mit Göttern, Logos mit dem Verstand.|Mythos ist eine Zahl, Logos ein Bild.|Beides bedeutet Krieg.|Mythos ist Sport, Logos ist Musik.|Griechische Denker suchten erstmals natürliche Erklärungen. Das war der Anfang der Wissenschaft.
#Griechen
Woher kommt das Wort Alphabet?|von den griechischen Buchstaben Alpha und Beta|vom Namen eines Pharaos|von einem Berg|von einer Stadt in Italien|Alpha und Beta sind die ersten Buchstaben des griechischen Alphabets.
@6.1 Mathematik
#Brüche im Alltag
In einer Klasse sind 24 Kinder. Ein Viertel davon ist krank. Wie viele Kinder sind krank?|6|4|8|12|Ein Viertel heißt: durch 4 teilen. 24 : 4 = 6.
Welcher Bruch passt zu 50 %?|1/2|1/5|1/4|2/5|50 % heißt 50 von 100, also die Hälfte.
Ein Plan hat den Maßstab 1 : 100. Wie lang ist 1 cm auf dem Plan in echt?|1 m|10 cm|10 m|1 km|1 cm mal 100 sind 100 cm, und das ist 1 m.
Für Saft mischt man 1 Teil Sirup mit 4 Teilen Wasser. Wie viel Wasser braucht man für 2 Teile Sirup?|8 Teile|6 Teile|4 Teile|5 Teile|Doppelt so viel Sirup braucht doppelt so viel Wasser: 2 · 4 = 8.
#Brüche darstellen
Eine Pizza hat 8 gleich große Stücke. 3 Stücke sind gegessen. Welcher Bruch ist gegessen?|3/8|5/8|3/5|8/3|3 von 8 gleichen Teilen sind 3/8.
Wie schreibt man 2 1/3 als Bruch?|7/3|5/3|6/3|8/3|2 Ganze sind 6/3. Dazu 1/3 ergibt 7/3.
Wie schreibt man 11/4 als gemischte Zahl?|2 3/4|3 1/4|2 1/4|1 3/4|In 11 passt die 4 zweimal (8), Rest 3. Also 2 3/4.
Welcher Bruch liegt auf der Zahlengeraden genau in der Mitte zwischen 0 und 1?|1/2|1/3|2/3|1/4|Die Mitte zwischen 0 und 1 ist die Hälfte, also 1/2.
#Brüche vergleichen, kürzen, erweitern
Welcher Bruch ist am größten?|3/4|2/3|5/8|1/2|Auf den Nenner 24 gebracht: 18/24 ist mehr als 16/24, 15/24 und 12/24.
Kürze 12/18 so weit wie möglich.|2/3|4/6|3/4|6/9|Zähler und Nenner teilt man durch 6. Dann kommt 2/3 heraus. 4/6 und 6/9 kann man noch weiter kürzen.
Erweitere 3/5 auf den Nenner 20.|12/20|15/20|9/20|8/20|5 · 4 = 20, also muss man auch den Zähler mal 4 nehmen: 3 · 4 = 12.
#Rechnen mit Brüchen
Was ergibt 1/4 + 2/4?|3/4|3/8|2/4|3/16|Bei gleichen Nennern addiert man nur die Zähler. Der Nenner bleibt gleich.
Was ergibt 1/2 + 1/3?|5/6|2/5|2/6|1/5|Gemeinsamer Nenner ist 6: 3/6 + 2/6 = 5/6.
Was ergibt 5/6 − 1/3?|1/2|4/3|2/3|1/3|1/3 sind 2/6. 5/6 − 2/6 = 3/6, gekürzt 1/2.
Was ergibt 2/3 · 3/4?|1/2|5/7|6/7|8/9|Zähler mal Zähler, Nenner mal Nenner: 6/12, gekürzt 1/2.
Was ergibt 3/4 : 1/2?|3/2|3/8|2/3|1/4|Durch einen Bruch teilt man, indem man mit dem Kehrwert malnimmt: 3/4 · 2/1 = 6/4 = 3/2.
#Gleichungen mit Umkehraufgaben
Löse: x + 17 = 45. Wie groß ist x?|28|62|38|27|Die Umkehraufgabe ist 45 − 17 = 28.
Löse: 6 · x = 54. Wie groß ist x?|9|8|48|60|Die Umkehraufgabe ist 54 : 6 = 9.
#Dezimalzahlen
Welche Ziffer steht in 3,507 an der Hundertstelstelle?|0|5|7|3|Nach dem Komma kommen Zehntel (5), Hundertstel (0) und Tausendstel (7).
Wie schreibt man 3/4 als Dezimalzahl?|0,75|0,34|0,43|7,5|3/4 = 75/100 = 0,75.
Wie schreibt man 1/3 als Dezimalzahl?|0,333… (Periode 3)|0,3 (genau)|0,13|3,1|1 : 3 geht nie auf. Die 3 wiederholt sich immer weiter. Das nennt man Periode.
Welcher vollständig gekürzte Bruch ist 0,4?|2/5|4/100|1/4|4/5|0,4 = 4/10. Gekürzt durch 2 ergibt das 2/5.
#Rechnen mit Dezimalzahlen
Was ergibt 2,5 + 0,75?|3,25|2,8|3,15|3,5|Komma unter Komma schreiben: 2,50 + 0,75 = 3,25.
Was ergibt 0,3 · 0,2?|0,06|0,6|0,5|0,006|3 · 2 = 6. Beide Zahlen haben je eine Stelle nach dem Komma, das Ergebnis also zwei: 0,06.
Runde 4,368 auf Zehntel.|4,4|4,3|4,37|4,0|Die Ziffer nach den Zehnteln ist eine 6. Darum rundet man auf: 4,4.
#Größen umrechnen
Wie viel sind 2,5 kg in Gramm?|2500 g|250 g|25 g|25 000 g|1 kg sind 1000 g, also 2,5 · 1000 = 2500 g.
Wie viele dm² sind 1 m²?|100 dm²|10 dm²|1000 dm²|1 dm²|Ein Quadrat mit 10 dm mal 10 dm hat 100 dm².
Wie viele Minuten sind 1,5 Stunden?|90 min|150 min|105 min|75 min|1 Stunde = 60 min, eine halbe = 30 min. Zusammen 90 min.
Wie viel ist 1 Liter?|1 dm³|1 cm³|1 m³|10 cm³|Ein Würfel mit 1 dm Kantenlänge fasst genau 1 Liter.
@6.1 Deutsch
#Fabeln
Was ist typisch für eine Fabel?|Tiere sprechen und handeln wie Menschen.|Sie spielt immer in der Zukunft.|Sie hat keine Hauptfigur.|Sie ist ein Sachtext.|In Fabeln haben Tiere menschliche Eigenschaften.
Was steht oft am Ende einer Fabel?|eine Lehre|ein Rezept|eine Wegbeschreibung|ein Gedicht|Die Lehre (Moral) zeigt, was man aus der Geschichte lernen kann.
Welche Eigenschaft hat der Fuchs meistens in Fabeln?|listig|dumm|ängstlich|faul|Der Fuchs gilt in Fabeln als schlau und listig.
Wofür steht der Löwe oft in Fabeln?|für Macht und Stärke|für Fleiß|für Dummheit|für Geduld|Der Löwe ist in Fabeln oft der König der Tiere.
Welcher Dichter aus dem alten Griechenland ist für Fabeln bekannt?|Äsop|Goethe|Andersen|Grimm|Äsop lebte vor über 2500 Jahren. Viele Fabeln gehen auf ihn zurück.
Was gehört zum typischen Aufbau einer Fabel?|Ausgangslage, Konflikt, Lösung, Lehre|Einleitung, Tabelle, Quelle|Frage, Rätsel, Lösungswort|Anrede, Gruß, Unterschrift|Fabeln sind kurz: Die Tiere treffen sich, es gibt einen Streit, dann eine Lösung und eine Lehre.
#Sagen
Was unterscheidet eine Sage von einem Märchen?|Sie hat einen wahren Kern.|Sie ist immer lustig.|Sie hat nie Figuren.|Sie spielt nur im Weltall.|Sagen erzählen von echten Orten, Personen oder Ereignissen, die ausgeschmückt wurden.
Welche bekannte Sage spielt in Niedersachsen?|Der Rattenfänger von Hameln|Die Bremer Stadtmusikanten|Rotkäppchen|Hänsel und Gretel|Hameln liegt in Niedersachsen. Die Stadtmusikanten und die anderen sind Märchen.
Was ist typisch für eine Sage?|Sie spielt an einem echten Ort.|Sie beginnt mit „Es war einmal“.|Sie endet immer glücklich.|Sie hat immer eine Lehre am Ende.|Sagen nennen oft echte Orte, die man heute noch besuchen kann.
#Berichten
In welcher Zeitform schreibt man einen Bericht?|im Präteritum|im Futur|im Präsens|im Plusquamperfekt|Ein Bericht erzählt etwas Vergangenes, darum nimmt man das Präteritum.
Was gehört nicht in einen Bericht?|eigene Gefühle und Meinungen|der Ort des Geschehens|die Zeit des Geschehens|die beteiligten Personen|Ein Bericht ist sachlich. Er gibt nur Tatsachen wieder.
Ein Bericht beantwortet die W-Fragen. Welche Frage passt nicht dazu?|Was hätte ich mir gewünscht?|Wer war beteiligt?|Wann ist es passiert?|Wo ist es passiert?|Wünsche sind persönlich. Ein Bericht beantwortet sachliche Fragen wie Wer, Was, Wann, Wo, Wie, Warum.
#Vorgangsbeschreibung
In welcher Zeitform schreibt man eine Vorgangsbeschreibung, zum Beispiel ein Rezept?|im Präsens|im Präteritum|im Perfekt|im Plusquamperfekt|Die Schritte gelten immer, darum schreibt man im Präsens.
Was ist bei einer Vorgangsbeschreibung am wichtigsten?|die richtige Reihenfolge der Schritte|viele spannende Gefühle|wörtliche Rede|ein überraschendes Ende|Wer die Beschreibung liest, soll alles Schritt für Schritt nachmachen können.
#Satzglieder
Mit welcher Frage findet man das Subjekt?|Wer oder was?|Wem?|Wen oder was?|Wo?|Das Subjekt ist der Satzteil, nach dem man mit „Wer oder was?“ fragt.
„Paulina schenkt ihrer Schwester ein Buch.“ Welches Satzglied ist das Dativobjekt?|ihrer Schwester|Paulina|schenkt|ein Buch|Wem schenkt Paulina etwas? Ihrer Schwester. Das ist das Dativobjekt.
„Paulina schenkt ihrer Schwester ein Buch.“ Welches Satzglied ist das Akkusativobjekt?|ein Buch|Paulina|ihrer Schwester|schenkt|Wen oder was schenkt sie? Ein Buch. Das ist das Akkusativobjekt.
„Die Kinder spielen im Garten.“ Welches Satzglied ist das Prädikat?|spielen|Die Kinder|im Garten|Garten|Das Prädikat ist das Verb. Es sagt, was jemand tut.
„Die Kinder spielen im Garten.“ Was ist „im Garten“?|adverbiale Bestimmung des Ortes|Subjekt|Akkusativobjekt|Prädikat|Wo spielen die Kinder? Im Garten. Das ist eine Ortsangabe.
Wozu benutzt man die Umstellprobe?|um Satzglieder zu finden|um Kommas zu setzen|um Fehler in Wörtern zu finden|um Silben zu trennen|Was beim Umstellen zusammenbleibt, ist ein Satzglied.
#Satzarten
„Mach bitte das Fenster zu!“ Welche Satzart ist das?|Aufforderungssatz|Aussagesatz|Fragesatz|Nebensatz|Man fordert jemanden zu etwas auf. Am Ende steht oft ein Ausrufezeichen.
#Zeitformen
Wie heißt „ich laufe“ im Plusquamperfekt?|ich war gelaufen|ich bin gelaufen|ich lief|ich werde laufen|Das Plusquamperfekt bildet man mit „war“ oder „hatte“ und dem Partizip.
Wie heißt „wir spielen“ im Futur?|wir werden spielen|wir spielten|wir haben gespielt|wir hatten gespielt|Das Futur bildet man mit „werden“ und der Grundform des Verbs.
#Rechtschreibung
Welches Wort ist richtig geschrieben?|Straße|Strasse|Strase|Strahse|Nach dem langen a steht ß.
Welches Wort ist richtig geschrieben?|Fluss|Fluß|Flus|Fluhs|Nach einem kurzen Vokal schreibt man ss.
Wie trennt man das Wort „Fenster“ richtig?|Fens-ter|Fe-nster|Fen-ster|Fenst-er|Steht zwischen Vokalen mehr als ein Konsonant, kommt nur der letzte in die neue Zeile.
@6.1 Englisch
#Simple Past
Was ist das Simple Past von „go“?|went|goed|gone|goes|„go“ ist unregelmäßig: go – went – gone.
Was ist das Simple Past von „see“?|saw|seed|seen|sawed|see – saw – seen.
Was ist das Simple Past von „buy“?|bought|buyed|brought|boughted|buy – bought – bought. Achtung: „brought“ kommt von „bring“.
Was ist das Simple Past von „write“?|wrote|writed|written|writes|write – wrote – written.
Welches Wort fehlt? „___ you visit London last year?“|Did|Do|Are|Have|Fragen im Simple Past bildet man mit „did“.
Welcher Satz ist richtig?|She didn't go to school yesterday.|She didn't went to school yesterday.|She don't go to school yesterday.|She not went to school yesterday.|Nach „didn't“ steht die Grundform des Verbs: go.
Welches Signalwort zeigt das Simple Past an?|yesterday|tomorrow|now|usually|„yesterday“ (gestern) zeigt die Vergangenheit an.
Welches Wort fehlt? „Where ___ you yesterday?“|were|was|are|did|Bei „you“ heißt die Vergangenheit von „be“ immer „were“.
#Von Erlebnissen erzählen
Welches Wort fehlt? „We ___ a great holiday last summer.“|had|have|has|haved|„last summer“ ist Vergangenheit. have – had – had.
#going to-Future
Welches Wort fehlt? „Look at the dark clouds! It ___ rain.“|is going to|is going|goes to|going to|Wenn man schon Anzeichen sieht, benutzt man „going to“.
Welcher Satz drückt einen Plan aus?|I'm going to visit my aunt.|I visited my aunt.|I have visited my aunt.|I was visiting my aunt.|Mit „going to“ spricht man über Pläne und Absichten.
#Steigerung von Adjektiven
Wie heißt die erste Steigerungsform (Komparativ) von „big“?|bigger|biger|more big|biggest|Nach kurzem Vokal wird der Endbuchstabe verdoppelt: big – bigger – the biggest.
Was ist die höchste Stufe von „good“?|the best|the goodest|the better|the most good|„good“ ist unregelmäßig: good – better – the best.
Wie heißt die erste Steigerungsform (Komparativ) von „interesting“?|more interesting|interestinger|most interesting|interestinger than|Lange Adjektive steigert man mit „more“ und „the most“.
Wie heißt die erste Steigerungsform (Komparativ) von „bad“?|worse|badder|more bad|worst|bad – worse – the worst.
#Vergleiche
Welche Wörter fehlen? „Tom is ___ tall ___ Ben.“ (gleich groß)|as … as|than … as|more … than|so … than|Bei Gleichheit benutzt man „as … as“.
Welches Wort fehlt? „My bike is faster ___ yours.“|than|then|as|like|Nach der Steigerung kommt „than“ (als).
#Wege beschreiben
Was bedeutet „Turn left“?|Biege links ab.|Biege rechts ab.|Geh geradeaus.|Dreh dich um.|left = links, right = rechts.
Was bedeutet „Go straight on“?|Geh geradeaus.|Geh zurück.|Bleib stehen.|Geh nach oben.|„straight on“ heißt geradeaus.
Was bedeutet „opposite“?|gegenüber|neben|hinter|zwischen|The bank is opposite the school = Die Bank ist gegenüber der Schule.
#Stadt und Verkehrsmittel
Wie nennen viele Leute die U-Bahn in London?|the Tube|the Bus|the Ferry|the Tram|Die Londoner U-Bahn heißt Underground oder kurz Tube.
#Landeskunde Großbritannien
Wie heißt die Hauptstadt von Schottland?|Edinburgh|Glasgow|Cardiff|Dublin|Edinburgh ist die Hauptstadt. Glasgow ist die größte Stadt Schottlands.
Wie heißt die Hauptstadt von Wales?|Cardiff|Belfast|Edinburgh|Manchester|Cardiff liegt im Süden von Wales.
Welches Land gehört nicht zum Vereinigten Königreich?|Republik Irland|Wales|Schottland|Nordirland|Zum UK gehören England, Schottland, Wales und Nordirland. Irland ist ein eigener Staat.
Welcher Fluss fließt durch London?|die Themse|der Rhein|die Seine|die Donau|Auf Englisch heißt die Themse „the Thames“.
@6.1 Biologie
#Pubertät
Was ist die Pubertät?|die Zeit, in der Kinder zu Erwachsenen werden|eine ansteckende Krankheit|eine Zeit nur im Alter|ein Schulfach|In der Pubertät verändern sich Körper und Gefühle. Man wird geschlechtsreif.
Was löst die Veränderungen in der Pubertät aus?|Hormone|Vitamine|Viren|Muskeln|Hormone sind Botenstoffe im Körper. Sie steuern die Pubertät.
Was passiert typischerweise bei Jungen in der Pubertät?|Stimmbruch|Milchzähne wachsen nach|Die Augenfarbe ändert sich|Sie werden kleiner|Der Kehlkopf wächst, und die Stimme wird tiefer.
Was passiert typischerweise bei Mädchen in der Pubertät?|Die Brüste wachsen.|Die Stimme wird sehr tief.|Ein Bart wächst.|Sie bekommen neue Milchzähne.|Bei Mädchen wachsen die Brüste, und die Hüften werden breiter.
Was passiert bei Mädchen und Jungen in der Pubertät?|Achsel- und Schamhaare wachsen.|Die Haare werden grau.|Man hört schlechter.|Die Füße schrumpfen.|Bei beiden Geschlechtern wachsen neue Körperhaare.
Welche seelische Veränderung ist in der Pubertät häufig?|Stimmungsschwankungen|Man braucht keinen Schlaf mehr.|Man kann nicht mehr lachen.|Man vergisst alles.|Die Hormone können die Laune schnell wechseln lassen. Das ist ganz normal.
Wann beginnt die Pubertät bei Mädchen meistens?|etwas früher als bei Jungen|erst mit 30 Jahren|immer später als bei Jungen|schon mit 3 Jahren|Mädchen kommen im Durchschnitt ein bis zwei Jahre früher in die Pubertät.
#Geschlechtsorgane
Wo reifen bei der Frau die Eizellen?|in den Eierstöcken|in der Blase|im Magen|in der Lunge|Die Frau hat zwei Eierstöcke. Dort reifen die Eizellen.
Wo werden beim Mann die Spermien gebildet?|in den Hoden|in der Niere|im Herzen|in der Leber|In den Hoden entstehen ab der Pubertät ständig neue Spermien.
Wo werden die Spermien gespeichert, bis sie reif sind?|in den Nebenhoden|in der Blase|in den Eierstöcken|im Darm|Die Nebenhoden liegen an den Hoden. Dort reifen die Spermien.
Wo wächst ein Baby im Körper der Mutter heran?|in der Gebärmutter|im Magen|im Eierstock|in der Blase|Die Gebärmutter ist ein Muskel, der mit dem Baby mitwächst.
#Menstruation
Was passiert bei der Menstruation (Periode)?|Die Gebärmutterschleimhaut wird abgestoßen.|Ein Baby wird geboren.|Spermien werden gebildet.|Der Eierstock wächst nach.|Wenn keine Befruchtung stattfindet, verlässt die Schleimhaut mit etwas Blut den Körper.
Wie lange dauert ein Menstruationszyklus ungefähr?|etwa 28 Tage|etwa 2 Tage|etwa 1 Jahr|etwa 7 Tage|Der Zyklus dauert meist um die 4 Wochen. Am Anfang ist er oft noch unregelmäßig.
Was ist der Eisprung?|Eine reife Eizelle verlässt den Eierstock.|Ein Baby dreht sich im Bauch.|Spermien verlassen den Hoden.|Die Periode hört für immer auf.|Nach dem Eisprung wandert die Eizelle durch den Eileiter.
#Befruchtung
Was passiert bei der Befruchtung?|Ein Spermium verschmilzt mit der Eizelle.|Zwei Eizellen verschmelzen.|Die Eizelle teilt sich ohne Spermium.|Die Gebärmutter verschwindet.|Aus Eizelle und Spermium entsteht eine befruchtete Eizelle.
Wo findet die Befruchtung meistens statt?|im Eileiter|im Magen|in der Scheide|im Hoden|Die befruchtete Eizelle wandert dann weiter in die Gebärmutter.
#Schwangerschaft
Wo nistet sich die befruchtete Eizelle ein?|in der Gebärmutterschleimhaut|im Eierstock|in der Harnblase|im Nebenhoden|In der Schleimhaut der Gebärmutter kann der Embryo wachsen.
Wodurch wird das ungeborene Kind mit Nährstoffen versorgt?|durch die Nabelschnur|durch den Mund|durch die Haut|durch die Lunge|Die Nabelschnur verbindet das Kind mit dem Mutterkuchen (Plazenta).
Was schützt das Baby im Bauch vor Stößen?|das Fruchtwasser in der Fruchtblase|ein harter Knochenpanzer|die Nabelschnur|die Bauchhaare|Das Baby schwimmt geschützt im Fruchtwasser.
Wie heißt das Organ, über das Mutter und Kind Stoffe austauschen?|Plazenta (Mutterkuchen)|Eierstock|Eileiter|Nebenhoden|Über die Plazenta bekommt das Kind Nährstoffe und Sauerstoff.
#Geburt
Womit beginnt eine Geburt?|mit Wehen|mit Fieber|mit dem Eisprung|mit Stimmbruch|Wehen sind Muskelbewegungen der Gebärmutter. Sie schieben das Baby heraus.
#Verhütung
Welches Verhütungsmittel schützt auch vor ansteckenden Krankheiten wie HIV?|das Kondom|die Pille|ein Kalender|Händewaschen|Das Kondom verhindert, dass Spermien und Krankheitserreger übertragen werden.
Wie wirkt die Antibabypille?|Hormone verhindern den Eisprung.|Sie tötet Viren.|Sie stoppt das Wachstum.|Sie wirkt wie ein Vitamin.|Ohne Eisprung kann keine Eizelle befruchtet werden.
#Körperhygiene
Warum ist tägliches Waschen in der Pubertät besonders wichtig?|Man schwitzt mehr, und Schweiß kann riechen.|Die Haut wird sonst blau.|Wasser macht größer.|Sonst wachsen keine Haare.|In der Pubertät arbeiten die Schweißdrüsen stärker.
Was ist während der Periode wichtig?|Binden oder Tampons regelmäßig wechseln|gar nicht mehr duschen|keinen Sport mehr machen|nichts mehr trinken|Regelmäßiges Wechseln ist hygienisch und beugt Entzündungen vor.
@6.1 Physik
#Sehen
Welcher Körper leuchtet selbst?|die Sonne|der Mond|ein Spiegel|ein Reflektor|Die Sonne erzeugt ihr Licht selbst. Die anderen werfen nur Licht zurück.
Warum können wir den Mond sehen?|Er wird von der Sonne beleuchtet.|Er leuchtet selbst.|Er ist aus Glas.|Er ist sehr heiß.|Der Mond ist ein beleuchteter Körper. Er wirft Sonnenlicht zurück.
Wann sehen wir einen Gegenstand?|wenn Licht von ihm in unser Auge fällt|wenn unser Auge Strahlen aussendet|nur wenn er laut ist|nur wenn er warm ist|Das Auge ist ein Empfänger. Es sendet selbst kein Licht aus.
Was ist das Auge beim Sehen?|der Empfänger|der Sender|die Lichtquelle|der Spiegel|Die Lichtquelle ist der Sender, das Auge der Empfänger.
#Lichtausbreitung
Wie breitet sich Licht aus?|geradlinig|in Kurven|im Zickzack|nur nach oben|Licht läuft immer geradeaus, solange es nicht abgelenkt wird.
Was ist ein Lichtstrahl in der Physik?|ein Modell: eine Linie mit Pfeil|ein echter Faden aus Licht|ein Laser im Auge|ein Teil des Schattens|Mit Lichtstrahlen zeichnet man, welchen Weg das Licht nimmt.
Wie schnell ist Licht ungefähr?|300 000 km pro Sekunde|300 km pro Stunde|3 km pro Sekunde|so schnell wie Schall|Licht ist viel schneller als Schall. Darum sieht man den Blitz vor dem Donner.
#Lichtdurchlässigkeit
Welcher Stoff ist durchsichtig?|klares Glas|Holz|Pappe|Metall|Klares Glas lässt fast alles Licht durch.
#Schatten
Wann entsteht ein Schatten?|wenn ein lichtundurchlässiger Körper Licht abhält|wenn es überall hell ist|wenn Licht durch Glas geht|nur nachts|Hinter dem Körper kommt kein Licht an. Dort ist der Schatten.
Zwei Lampen beleuchten einen Ball. Wie heißt der Bereich, in den von keiner Lampe Licht kommt?|Kernschatten|Halbschatten|Spiegelbild|Lichtkegel|Im Kernschatten ist es am dunkelsten.
Wie heißt der Bereich, in den nur von einer der beiden Lampen Licht kommt?|Halbschatten|Kernschatten|Vollschatten|Brennpunkt|Im Halbschatten ist es nicht ganz dunkel, weil eine Lampe noch hinleuchtet.
Was passiert mit dem Schatten, wenn man den Gegenstand näher an die Lampe hält?|Der Schatten wird größer.|Der Schatten wird kleiner.|Der Schatten verschwindet.|Der Schatten wird bunt.|Nahe an der Lampe hält der Gegenstand mehr Licht ab.
Wann ist dein Schatten an einem sonnigen Tag am kürzesten?|mittags, wenn die Sonne am höchsten steht|morgens früh|abends spät|immer gleich lang|Je höher die Sonne steht, desto kürzer wird der Schatten.
#Mondphasen
Wie entstehen die Mondphasen?|Wir sehen verschieden große Teile der beleuchteten Mondhälfte.|Der Erdschatten bedeckt den Mond jeden Tag.|Der Mond wird wirklich kleiner.|Wolken verdecken den Mond.|Der Mond kreist um die Erde. Darum sehen wir seine beleuchtete Seite unterschiedlich.
Wo steht der Mond bei Neumond?|ungefähr zwischen Sonne und Erde|hinter der Erde im Erdschatten|neben der Sonne im Weltall weit weg|über dem Nordpol|Die beleuchtete Seite zeigt dann von uns weg. Wir sehen den Mond kaum.
Wie lange dauert es ungefähr von einem Vollmond zum nächsten?|etwa 29 bis 30 Tage|etwa 7 Tage|etwa 1 Tag|etwa 1 Jahr|Ein Mondumlauf mit allen Phasen dauert etwa einen Monat.
#Finsternisse
Was passiert bei einer Mondfinsternis?|Der Mond liegt im Schatten der Erde.|Der Mond verdeckt die Sonne.|Die Sonne geht aus.|Der Mond leuchtet selbst.|Die Erde steht dann genau zwischen Sonne und Mond.
Bei welcher Mondphase kann eine Mondfinsternis stattfinden?|bei Vollmond|bei Neumond|bei Halbmond|bei jeder Phase|Nur bei Vollmond steht die Erde zwischen Sonne und Mond.
Was passiert bei einer Sonnenfinsternis?|Der Schatten des Mondes fällt auf die Erde.|Der Erdschatten fällt auf den Mond.|Die Sonne kühlt ab.|Die Erde dreht sich nicht.|Der Mond schiebt sich vor die Sonne. Das geht nur bei Neumond.
Was musst du bei einer Sonnenfinsternis unbedingt beachten?|nur mit spezieller Schutzbrille hinsehen|mit einer Sonnenbrille direkt hinsehen|durch ein Fernglas schauen|ohne Schutz kurz hinsehen|Das Sonnenlicht kann sonst die Augen dauerhaft schädigen.
#Sichtbarkeit im Verkehr
Warum sieht man Fußgänger in heller Kleidung nachts früher?|Helle Kleidung wirft mehr Licht zurück.|Helle Kleidung leuchtet selbst.|Helle Kleidung ist wärmer.|Helle Kleidung macht Geräusche.|Dunkle Kleidung verschluckt viel Licht. Darum sieht man sie schlecht.
Was macht ein Reflektor am Fahrrad?|Er wirft Licht zur Lichtquelle zurück.|Er erzeugt eigenes Licht.|Er verschluckt alles Licht.|Er macht das Rad schneller.|Das Scheinwerferlicht eines Autos kommt zum Fahrer zurück. So sieht er dich.
#Lichtdurchlässigkeit
Welcher Stoff ist durchscheinend, aber nicht durchsichtig?|Butterbrotpapier|klares Fensterglas|eine Holzplatte|ein Stein|Butterbrotpapier lässt Licht durch, man kann aber nichts klar dahinter erkennen.
#Sehen
Was ist ein beleuchteter Körper?|ein Körper, der Licht von einer Lichtquelle zurückwirft|ein Körper, der selbst glüht|ein Körper, der kein Licht bekommt|nur eine Lampe|Ein Buch, ein Baum oder der Mond sind beleuchtete Körper.
#Mondphasen
Wo steht der Mond bei Vollmond?|auf der von der Sonne abgewandten Seite der Erde|genau zwischen Sonne und Erde|direkt neben der Sonne|im Erdkern|Dann sehen wir die ganze beleuchtete Seite des Mondes.
@6.1 Chemie
#Reinstoffe und Gemische
Welcher Stoff ist ein Reinstoff?|destilliertes Wasser|Salzwasser|Müsli|Luft|Ein Reinstoff besteht nur aus einem einzigen Stoff.
Warum ist Müsli ein Gemisch?|Es besteht aus mehreren Stoffen.|Es ist flüssig.|Es ist heiß.|Es besteht aus einem Stoff.|Im Müsli erkennt man Haferflocken, Nüsse und Rosinen.
Was ist Luft?|ein Gemisch aus Gasen|ein reiner Stoff|eine Flüssigkeit|ein Feststoff|Luft besteht vor allem aus Stickstoff und Sauerstoff.
Welches Gas macht den größten Teil der Luft aus?|Stickstoff|Sauerstoff|Kohlenstoffdioxid|Wasserstoff|Luft besteht zu etwa 78 % aus Stickstoff und zu etwa 21 % aus Sauerstoff.
Was ist Salzwasser?|eine Lösung|ein Reinstoff|ein Gas|ein Metall|Das Salz ist im Wasser gelöst. Man sieht es nicht mehr.
Was ist typisch für eine Lösung?|Sie ist klar, der gelöste Stoff ist nicht sichtbar.|Man sieht feste Brocken darin.|Sie ist immer trüb.|Sie trennt sich sofort.|Zucker in Tee ist ein Beispiel für eine Lösung.
#Stoffe trennen
Was passiert beim Sedimentieren?|Feste Teilchen setzen sich unten ab.|Die Flüssigkeit verdampft.|Farben werden getrennt.|Das Gemisch wird erhitzt.|Lässt man schlammiges Wasser stehen, sinkt der Schlamm nach unten.
Womit trennt man Sand von Wasser am besten?|durch Filtrieren|durch Chromatografie|mit einem Magneten|durch Schütteln|Der Sand bleibt im Filterpapier hängen, das Wasser läuft durch.
Wie heißt die Flüssigkeit, die durch einen Filter läuft?|Filtrat|Rückstand|Sediment|Destillat|Was im Filter bleibt, heißt Rückstand. Was durchläuft, heißt Filtrat.
Kann man Salz aus Salzwasser herausfiltern?|Nein, das gelöste Salz geht durch den Filter.|Ja, es bleibt im Filter hängen.|Ja, aber nur mit kaltem Wasser.|Ja, wenn man schüttelt.|Gelöste Teilchen sind viel zu klein für einen Filter.
Wie bekommt man Salz aus Salzwasser zurück?|durch Eindampfen|durch Filtrieren|durch Sedimentieren|mit einem Magneten|Das Wasser verdampft, das Salz bleibt übrig.
Was erhält man, wenn man Salzwasser destilliert?|reines Wasser|reines Salz als Dampf|Sand|Öl|Das Wasser verdampft und wird im Kühler wieder flüssig. Das Salz bleibt zurück.
Welche Eigenschaft nutzt man beim Destillieren?|unterschiedliche Siedetemperaturen|unterschiedliche Farben|unterschiedliche Formen|unterschiedliche Gerüche|Der Stoff mit der niedrigeren Siedetemperatur verdampft zuerst.
Welche Aufgabe hat der Kühler bei der Destillation?|Er macht den Dampf wieder flüssig.|Er erhitzt die Flüssigkeit.|Er filtert Sand heraus.|Er färbt das Wasser.|Im Kühler kondensiert der Dampf.
#Chromatografie
Wozu nutzt man die Chromatografie?|um Farbstoffe zu trennen|um Sand zu trennen|um Wasser zu erhitzen|um Eisen zu finden|Zum Beispiel trennt man so die Farben in einem Filzstift.
Was wandert bei der Papierchromatografie im Papier nach oben?|das Laufmittel, zum Beispiel Wasser|das Papier selbst|die Luft|der Bleistiftstrich|Das Wasser nimmt die Farbstoffe unterschiedlich weit mit.
Was zeigt sich oft, wenn man schwarze Filzstiftfarbe chromatografiert?|Sie besteht aus mehreren Farbstoffen.|Sie ist ein reiner Stoff.|Sie wird weiß.|Sie verschwindet ganz.|Schwarz ist oft ein Gemisch aus Blau, Rot, Gelb und anderen Farben.
#Stoffe trennen
Wie trennt man Eisenspäne von Sand?|mit einem Magneten|durch Eindampfen|durch Destillieren|mit Wasser und Filter|Eisen wird vom Magneten angezogen, Sand nicht.
Wie trennt man ein Gemisch aus Salz und Sand?|lösen, filtrieren, dann eindampfen|nur sieben|nur mit einem Magneten|nur schütteln|Salz löst sich in Wasser, Sand nicht. Danach holt man das Salz durch Eindampfen zurück.
Was passiert, wenn man Öl und Wasser mischt und stehen lässt?|Das Öl schwimmt oben.|Das Öl sinkt nach unten.|Beides wird zu einer Lösung.|Das Wasser verschwindet.|Öl hat eine geringere Dichte als Wasser (es ist leichter) und löst sich nicht darin.
#Kläranlage
Was passiert in der ersten Stufe einer Kläranlage?|Grober Schmutz wird mechanisch entfernt.|Bakterien werden ins Meer geleitet.|Das Wasser wird gekocht.|Das Wasser wird gefärbt.|Rechen und Sandfang halten Müll, Sand und Steine zurück.
Wer reinigt das Wasser in der biologischen Stufe der Kläranlage?|winzige Lebewesen wie Bakterien|Fische|Menschen mit Sieben|Magnete|Die Bakterien fressen gelösten Schmutz.
#Trinkwasser
Woher kommt in Deutschland ein Großteil des Trinkwassers?|aus dem Grundwasser|aus dem Meer|aus Regentonnen|aus Kläranlagen direkt|Grundwasser wird durch Boden und Gestein natürlich gefiltert.
#Stoffe trennen
Wie nennt man den Schlamm, der sich am Boden absetzt?|Sediment|Filtrat|Destillat|Lösung|Daher kommt das Wort Sedimentieren.
@6.1 Erdkunde
#Tourismus
Was ist sanfter Tourismus?|Urlaub, der Natur und Menschen vor Ort schont|Urlaub nur mit dem Flugzeug|möglichst viele große Hotels bauen|Urlaub nur im Winter|Zum Beispiel mit der Bahn anreisen und in kleinen Pensionen wohnen.
Was ist eine negative Folge des Skitourismus in den Alpen?|Wald wird für Skipisten abgeholzt.|Es gibt mehr Gletscher.|Die Berge werden höher.|Es schneit mehr.|Ohne Bäume kann der Boden leichter abrutschen.
Was ist eine gute Folge des Tourismus für eine Region?|Es gibt neue Arbeitsplätze.|Es gibt mehr Müll.|Es gibt mehr Staus.|Die Natur wird stärker belastet.|Hotels, Restaurants und Geschäfte brauchen viele Mitarbeiter.
#Wirtschaftsräume
Wofür war das Ruhrgebiet früher bekannt?|für Steinkohle und Stahl|für Weinbau|für Bananen|für Fischfang|Im Ruhrgebiet gab es viele Zechen und Stahlwerke.
Was ist mit dem Strukturwandel im Ruhrgebiet gemeint?|Statt Bergbau gibt es heute mehr Dienstleistungen.|Es werden mehr Zechen gebaut.|Das Ruhrgebiet wird zum Meer.|Alle Menschen ziehen weg.|Die letzte Steinkohlenzeche schloss 2018. Heute gibt es dort zum Beispiel Hochschulen und Firmen.
Welcher ist der größte Seehafen Deutschlands?|Hamburg|Hannover|München|Köln|Der Hamburger Hafen ist einer der größten Häfen Europas.
An welchem Fluss liegt der Hamburger Hafen?|an der Elbe|am Rhein|an der Weser|an der Donau|Über die Elbe kommen große Schiffe von der Nordsee nach Hamburg.
Warum nutzt man im Hafen Container?|Genormte Kisten lassen sich schnell umladen.|Sie schwimmen allein.|Sie sind aus Holz und leicht.|Sie sind nur für Tiere.|Container passen auf Schiffe, Lkw und Züge.
#Küste
Wie nennt man das regelmäßige Steigen und Fallen des Meeres?|Gezeiten|Strömung|Sturm|Brandung|Die Gezeiten sind Ebbe und Flut.
Was verursacht vor allem Ebbe und Flut?|die Anziehungskraft des Mondes|der Wind allein|Schiffe|Regen|Auch die Sonne wirkt mit, aber der Mond hat den größten Einfluss.
Wie viel Zeit liegt ungefähr zwischen zwei Hochwassern?|etwa 12 Stunden|etwa 1 Stunde|etwa 3 Tage|etwa 1 Woche|Genau sind es etwa 12 Stunden und 25 Minuten.
Was passiert bei Ebbe?|Das Wasser zieht sich zurück.|Das Wasser steigt an.|Es gibt immer Sturm.|Das Meer friert zu.|Bei Ebbe liegt das Watt trocken.
#Wattenmeer
Welchen Schutz hat das Wattenmeer?|Es ist Nationalpark und Weltnaturerbe.|Es ist ein Industriegebiet.|Es ist ein Flughafen.|Es hat gar keinen Schutz.|Das Wattenmeer ist seit 2009 UNESCO-Weltnaturerbe.
Wie heißen die Wasserrinnen im Watt, die auch bei Ebbe Wasser führen?|Priele|Deiche|Dünen|Moränen|Priele können bei Flut sehr schnell volllaufen. Darum nur mit Führung ins Watt!
Warum sollte man nur mit einer Führung ins Watt gehen?|Die Flut kommt schnell zurück.|Das Watt ist zu heiß.|Es gibt dort Löwen.|Das Watt ist immer verschlossen.|Wattführer kennen die Gezeiten und die sicheren Wege.
Welches Tier ruht oft auf Sandbänken im Wattenmeer?|der Seehund|der Eisbär|der Pinguin|das Krokodil|Seehunde liegen bei Ebbe gern auf Sandbänken.
#Küstenschutz
Wovor schützen Deiche das Land?|vor Sturmfluten|vor Erdbeben|vor Hitze|vor Vulkanen|Deiche sind hohe Wälle aus Erde und Gras an der Küste.
Wie entsteht eine Sturmflut?|Starker Wind drückt bei Flut Wasser gegen die Küste.|Ein Vulkan bricht aus.|Es regnet einen Tag lang.|Der Mond verschwindet.|Das Wasser steigt dann viel höher als bei normaler Flut.
#Küste
Welche Insel gehört zu den Ostfriesischen Inseln in Niedersachsen?|Norderney|Sylt|Rügen|Mallorca|Sylt gehört zu Schleswig-Holstein, Rügen zu Mecklenburg-Vorpommern.
#Eiszeit
Woher kamen die Gletscher der Eiszeit nach Norddeutschland?|aus Skandinavien|aus Afrika|aus den Alpen über Hannover|aus Amerika|Riesige Eismassen schoben sich von Norden bis nach Norddeutschland.
Was sind Findlinge?|große Steine, die das Eis mitgebracht hat|Steine aus Vulkanen|verlorene Spielsachen|alte Häuser|Viele Findlinge stammen aus Skandinavien. Das Eis hat sie transportiert.
Was ist eine Moräne?|Gesteinsschutt, den ein Gletscher abgelagert hat|ein Fluss im Watt|ein Vulkan|ein Deich|Moränen bilden oft Hügel in der Landschaft.
Wie entstanden Urstromtäler?|Schmelzwasser der Gletscher floss dort ab.|Menschen haben sie gegraben.|Ein Erdbeben riss sie auf.|Die Flut hat sie gebaut.|Urstromtäler sind breite Täler. Heute fließen dort oft Flüsse wie die Elbe.
Wann endete die letzte Kaltzeit ungefähr?|vor etwa 12 000 Jahren|vor etwa 100 Jahren|vor etwa 1 Million Jahren|vor etwa 500 Jahren|Seitdem ist es bei uns deutlich wärmer.
Welche Landschaft mit Sandböden liegt nördlich von Hannover?|die Lüneburger Heide|der Schwarzwald|die Zugspitze|das Allgäu|Die sandigen Böden dort stammen aus der Eiszeit.
@6.1 Geschichte
#Gründung Roms
Wer gründete Rom nach der Sage?|Romulus|Caesar|Augustus|Karl der Große|Nach der Sage gründete Romulus die Stadt und gab ihr seinen Namen.
Welches Tier soll Romulus und Remus nach der Sage gesäugt haben?|eine Wölfin|eine Bärin|eine Löwin|eine Kuh|Die Wölfin ist bis heute ein Wahrzeichen Roms.
In welchem Jahr wurde Rom nach der Sage gegründet?|753 v. Chr.|753 n. Chr.|1492|44 v. Chr.|Ein Merksatz lautet: „Sieben, fünf, drei, Rom schlüpft aus dem Ei.“
An welchem Fluss liegt Rom?|am Tiber|am Nil|an der Themse|am Rhein|Der Tiber war wichtig für Handel und Wasser.
#Leben in der Republik
Wer war der pater familias?|das Familienoberhaupt|der Sklave im Haus|der jüngste Sohn|ein Priester im Tempel|Der pater familias hatte große Macht über alle in seiner familia.
Wer gehörte zur römischen familia?|alle Menschen im Haushalt, auch Sklaven|nur Vater und Mutter|nur die Kinder|nur die Nachbarn|Die familia war größer als unsere Familie heute.
Wer waren die Patrizier?|reiche, adlige Familien|die Sklaven|das einfache Volk|fremde Händler|Die Patrizier hatten anfangs die meiste Macht in Rom.
Wer waren die Plebejer?|das einfache Volk|die Adligen|die Kaiser|die Germanen|Die Plebejer kämpften lange für mehr Rechte.
Was bedeutete das Klientelwesen?|Ein Patron half seinen Klienten, sie unterstützten ihn.|Händler kauften Sklaven ein.|Kinder gingen in die Schule.|Soldaten bauten Straßen.|Die Klienten gaben dem Patron zum Beispiel ihre Stimme bei Wahlen.
Welche Stellung hatten Sklaven in Rom?|Sie galten als Besitz und hatten kaum Rechte.|Sie regierten den Staat.|Sie waren reiche Bürger.|Sie wählten die Konsuln.|Manche Sklaven wurden später freigelassen.
#Politik in der Republik
Was bedeutet „res publica“?|die öffentliche Sache|der König herrscht|die Stadt am Meer|das große Heer|Davon kommt unser Wort Republik.
Wie viele Konsuln standen an der Spitze der Republik?|zwei|einer|zehn|hundert|Zwei Konsuln wurden für ein Jahr gewählt. So hatte keiner allein die Macht.
Was war der Senat?|ein Rat erfahrener Politiker|ein Sportplatz|eine Armee|ein Tempel für Götter|Im Senat saßen meist ehemalige Beamte. Er beriet die Konsuln.
#Ende der Republik
Welches große Gebiet eroberte Caesar?|Gallien|Amerika|China|Australien|Gallien entspricht ungefähr dem heutigen Frankreich.
Wann wurde Caesar ermordet?|44 v. Chr.|753 v. Chr.|9 n. Chr.|800 n. Chr.|Senatoren töteten ihn, weil sie Angst vor seiner Alleinherrschaft hatten.
#Augustus und der Prinzipat
Wer gilt als erster römischer Kaiser?|Augustus|Caesar|Romulus|Nero|Augustus begründete den Prinzipat.
Wie nannte sich Augustus?|princeps, der erste Bürger|rex, der König|plebs, das Volk|servus, der Sklave|Er tat so, als gäbe es die Republik noch, hatte aber die ganze Macht.
#Rom und die Germanen
Was war der Limes?|eine befestigte Grenze des Römischen Reiches|eine römische Münze|ein Wagenrennen|ein Gott der Germanen|Teile des Limes kann man in Deutschland heute noch sehen.
Wann fand die Varusschlacht statt?|9 n. Chr.|9 v. Chr.|753 v. Chr.|1492|Germanen besiegten drei römische Legionen. Viele Forscher vermuten den Ort bei Kalkriese in Niedersachsen.
Wer führte die Germanen in der Varusschlacht an?|Arminius|Augustus|Caesar|Varus|Varus war der römische Feldherr, der verlor.
#Romanisierung
Was bedeutet Romanisierung?|Andere Völker übernehmen römische Lebensweise.|Rom wird zerstört.|Die Römer lernen Germanisch.|Rom wird ein Dorf.|Zum Beispiel übernahm man Sprache, Kleidung, Bäder und Straßen.
Welche deutsche Stadt wurde von den Römern gegründet?|Köln|Hannover|Berlin|Wolfsburg|Köln kommt vom lateinischen Wort Colonia.
Was ist ein Aquädukt?|eine römische Wasserleitung|ein Kriegsschiff|ein Theater|ein Kaiserthron|Aquädukte brachten frisches Wasser in die Städte.
#Christentum
Wie erging es den Christen im Römischen Reich zuerst?|Sie wurden oft verfolgt.|Sie regierten sofort das Reich.|Sie waren alle Kaiser.|Sie lebten nur in Germanien.|Später förderte Kaiser Konstantin das Christentum.
Was wurde das Christentum Ende des 4. Jahrhunderts im Römischen Reich?|Staatsreligion|verboten für immer|eine Sportart|eine Sprache|Im Jahr 380 wurde es unter Kaiser Theodosius Staatsreligion.
@6.2 Mathematik
#Winkel
Wie heißt ein Winkel, der größer als 90° und kleiner als 180° ist?|stumpfer Winkel|spitzer Winkel|rechter Winkel|überstumpfer Winkel|Stumpfe Winkel liegen zwischen 90° und 180°.
Wie groß ist ein gestreckter Winkel?|180°|90°|360°|270°|Beim gestreckten Winkel bilden die Schenkel eine gerade Linie. Das sind 180°.
Welchen Winkel bilden die Uhrzeiger um genau 3 Uhr?|90°|30°|180°|45°|Der Minutenzeiger zeigt auf 12, der Stundenzeiger auf 3. Das ist ein Viertel vom Kreis, also 90°.
Welcher Winkel ist überstumpf?|250°|170°|90°|45°|Überstumpfe Winkel sind größer als 180° und kleiner als 360°.
Womit misst man im Unterricht einen Winkel?|mit dem Geodreieck|mit dem Zirkel|mit der Waage|mit dem Lineal ohne Skala|Auf dem Geodreieck ist eine Winkelskala. Damit misst und zeichnet man Winkel.
#Winkel an Geraden
Wie groß sind zwei Nebenwinkel zusammen?|180°|90°|360°|270°|Nebenwinkel liegen nebeneinander an einer Geraden. Zusammen ergeben sie 180°.
Ein Winkel ist 65° groß. Wie groß ist sein Nebenwinkel?|115°|25°|65°|295°|180° − 65° = 115°.
Was gilt für Scheitelwinkel?|Sie sind gleich groß.|Sie ergeben zusammen 90°.|Sie ergeben zusammen 360°.|Einer ist doppelt so groß.|Scheitelwinkel liegen sich gegenüber, wenn sich zwei Geraden kreuzen. Sie sind immer gleich groß.
Eine Gerade schneidet zwei parallele Geraden. Was gilt für die Stufenwinkel?|Sie sind gleich groß.|Sie ergeben zusammen 90°.|Sie sind immer 45°.|Sie ergeben zusammen 360°.|An parallelen Geraden sind Stufenwinkel immer gleich groß.
#Winkelsumme
Ein Dreieck hat die Winkel 50° und 60°. Wie groß ist der dritte Winkel?|70°|80°|90°|60°|Im Dreieck sind alle Winkel zusammen 180°. 180° − 50° − 60° = 70°.
Ein Viereck hat die Winkel 90°, 90° und 100°. Wie groß ist der vierte Winkel?|80°|90°|100°|170°|Im Viereck sind alle Winkel zusammen 360°. 360° − 280° = 80°.
Wie groß ist jeder Winkel in einem gleichseitigen Dreieck?|60°|90°|45°|30°|Alle drei Winkel sind gleich groß: 180° : 3 = 60°.
#Symmetrie
Welcher Großbuchstabe ist punktsymmetrisch?|S|A|E|T|Dreht man das S um 180°, sieht es wieder gleich aus.
Wie viele Symmetrieachsen hat ein Quadrat?|4|2|1|8|Zwei Achsen gehen durch die Seitenmitten und zwei durch die Ecken.
Um wie viel Grad muss man ein gleichseitiges Dreieck mindestens drehen, damit es wieder gleich aussieht?|120°|60°|90°|180°|360° : 3 Ecken = 120°.
Was gilt beim Spiegeln an einer Achse für Punkt und Bildpunkt?|Sie sind gleich weit von der Achse entfernt.|Der Bildpunkt liegt auf der Achse.|Der Bildpunkt ist doppelt so weit weg.|Beide liegen auf derselben Seite.|Beim Spiegeln haben Punkt und Bildpunkt den gleichen Abstand zur Achse, nur auf verschiedenen Seiten.
#Dreiecke und Vierecke
Welches Viereck hat vier gleich lange Seiten, aber nicht unbedingt rechte Winkel?|Raute|Rechteck|Trapez|Drachen|Die Raute hat vier gleich lange Seiten. Ein Quadrat ist eine besondere Raute mit rechten Winkeln.
Wie heißt ein Viereck mit mindestens einem Paar paralleler Seiten?|Trapez|Drachen|Dreieck|Kreis|Ein Trapez hat mindestens zwei Seiten, die parallel zueinander sind.
Was ist typisch für ein gleichschenkliges Dreieck?|Zwei Seiten sind gleich lang.|Alle Winkel sind 90°.|Keine Seite ist gleich lang.|Es hat vier Ecken.|Die zwei gleich langen Seiten heißen Schenkel.
#Kreis
Ein Kreis hat den Radius 4 cm. Wie groß ist der Durchmesser?|8 cm|2 cm|4 cm|16 cm|Der Durchmesser ist doppelt so lang wie der Radius.
Alle Punkte haben den gleichen Abstand zu einem Mittelpunkt. Welche Figur bilden sie?|einen Kreis|ein Quadrat|eine Gerade|ein Dreieck|Der Kreis ist die Ortslinie aller Punkte mit gleichem Abstand zum Mittelpunkt.
#Mittelsenkrechte und Winkelhalbierende
Was gilt für jeden Punkt auf der Mittelsenkrechten einer Strecke AB?|Er ist gleich weit von A und B entfernt.|Er liegt immer zwischen A und B.|Er ist näher an A als an B.|Er liegt immer auf der Strecke.|Die Mittelsenkrechte ist die Ortslinie aller Punkte, die von A und B gleich weit weg sind.
Eine Winkelhalbierende teilt einen 80°-Winkel. Wie groß sind die beiden Teile?|je 40°|je 80°|je 20°|40° und 80°|Die Winkelhalbierende teilt einen Winkel in zwei gleich große Hälften.
#Daten darstellen
In einem Kreisdiagramm ist ein Feld ein halber Kreis. Wie viel Prozent sind das?|50 %|25 %|180 %|75 %|Der ganze Kreis sind 100 %. Die Hälfte sind 50 %.
5 von 20 Kindern spielen Fußball. Wie groß ist die relative Häufigkeit?|25 %|5 %|20 %|50 %|5/20 = 1/4, und das sind 25 %.
#Mittelwert, Modalwert, Spannweite
Wie groß ist der Mittelwert von 2, 4, 6 und 8?|5|4|6|20|Alle zusammenzählen (20) und durch die Anzahl (4) teilen: 5.
Welcher Wert ist der Modalwert von 3, 5, 5, 7, 9?|5|3|7|9|Der Modalwert ist der Wert, der am häufigsten vorkommt.
Wie groß ist die Spannweite von 3, 8, 12 und 5?|9|12|7|28|Spannweite = größter Wert minus kleinster Wert: 12 − 3 = 9.
@6.2 Deutsch
#Hauptsatz und Nebensatz
„Ich bleibe drinnen, weil es regnet.“ Welcher Teil ist der Nebensatz?|weil es regnet|Ich bleibe drinnen|Ich bleibe|drinnen|Der Nebensatz beginnt mit „weil“ und kann nicht allein stehen.
Wo steht im Nebensatz das gebeugte Verb?|am Ende|ganz am Anfang|an zweiter Stelle|es fehlt immer|Zum Beispiel: …, weil es regnet. Das Verb „regnet“ steht am Schluss.
Woraus besteht eine Satzreihe?|aus mindestens zwei Hauptsätzen|aus zwei Nebensätzen|aus einem einzigen Wort|nur aus Nomen|In einer Satzreihe stehen Hauptsätze nebeneinander.
Woraus besteht ein Satzgefüge?|aus Hauptsatz und Nebensatz|aus zwei Hauptsätzen|aus zwei Fragen|aus Überschrift und Text|Im Satzgefüge hängt ein Nebensatz an einem Hauptsatz.
#Konjunktionen
Welche Konjunktion leitet einen Nebensatz ein?|weil|und|aber|oder|„weil“ leitet einen Nebensatz ein. „und“, „aber“, „oder“ verbinden Hauptsätze.
#Kommasetzung
In welchem Satz steht das Komma richtig?|Ich weiß, dass du kommst.|Ich weiß dass, du kommst.|Ich, weiß dass du kommst.|Ich weiß dass du, kommst.|Vor „dass“ beginnt ein Nebensatz. Davor steht ein Komma.
Welcher Satz mit Anrede ist richtig?|Johanna, kommst du mit?|Johanna kommst, du mit?|Johanna kommst du, mit?|Johanna kommst du mit, ?|Eine Anrede trennt man mit Komma vom übrigen Satz ab.
#Briefe und E-Mails
Welche Anrede passt zu einem sachlichen Brief an eine Lehrerin?|Sehr geehrte Frau Müller,|Hi Müller,|Hallo du,|Hey Leute,|In sachlichen Briefen schreibt man höflich: „Sehr geehrte …“.
Welche Anrede passt zu einem persönlichen Brief an die Oma?|Liebe Oma,|Sehr geehrte Damen und Herren,|Werte Kundin,|An die Verwaltung,|Persönliche Briefe beginnen oft mit „Liebe“ oder „Lieber“.
Wie schreibt man die höfliche Anrede „Sie“ in einem Brief?|immer groß|immer klein|nur am Satzanfang groß|mit Bindestrich|Die höfliche Anrede Sie, Ihnen, Ihr schreibt man immer groß.
#Meinungen begründen
Mit welchem Wort leitet man oft eine Begründung ein?|weil|obwohl|wenn|bevor|Mit „weil“ sagt man, warum man etwas meint.
#Plakate und Aufrufe
Was macht ein gutes Plakat aus?|große Schrift und wenig Text|sehr viel kleiner Text|keine Überschrift|nur Bleistift|Ein Plakat muss man schon von Weitem schnell lesen können.
#Szenisches Spiel
Was sagen Regieanweisungen in einem Theaterstück?|wie die Figuren sprechen und sich bewegen|wie viel die Karten kosten|wer das Stück gedruckt hat|welche Note man bekommt|Regieanweisungen stehen meist in Klammern und helfen beim Spielen.
Wie nennt man ein Gespräch zwischen zwei Figuren im Theater?|Dialog|Monolog|Strophe|Bericht|Im Dialog sprechen mehrere Figuren miteinander. Beim Monolog spricht nur eine.
#Wortbildung
Was ist bei „Haustür“ das Grundwort?|Tür|Haus|Haustür|Hau|Das Grundwort steht hinten und bestimmt, was es ist: eine Tür.
Wie entsteht das Wort „freundlich“?|aus Freund und der Nachsilbe -lich|aus frei und Ende|aus zwei Nomen|aus einer Vorsilbe allein|Das ist eine Ableitung: An ein Wort wird eine Nachsilbe angehängt.
In welchem Satz ist das Verb nominalisiert?|Beim Schwimmen bin ich schnell.|Ich schwimme gern.|Wir schwimmen heute.|Sie kann schwimmen.|„beim“ macht aus dem Verb ein Nomen. Darum schreibt man „Schwimmen“ groß.
#Konjunktiv II
Wie heißt „ich bin“ im Konjunktiv II?|ich wäre|ich war|ich sei|ich werde|Mit dem Konjunktiv II drückt man Wünsche aus: Ich wäre gern ein Vogel.
Wie heißt „ich habe“ im Konjunktiv II?|ich hätte|ich hatte|ich habe gehabt|ich habe|Zum Beispiel: Ich hätte gern einen Hund.
#Sprachbilder
„Der Wind heulte ums Haus.“ Welches Sprachbild ist das?|Personifikation|Vergleich|Reim|Bericht|Der Wind bekommt eine menschliche Eigenschaft: Er heult.
„Sie rannte schnell wie der Blitz.“ Welches Sprachbild ist das?|Vergleich|Personifikation|Frage|Aufzählung|Einen Vergleich erkennt man oft am Wort „wie“.
#Erzähler
Woran erkennt man einen Ich-Erzähler?|Er erzählt in der Ich-Form über sich.|Er schreibt nur in Reimen.|Er kommt nie in der Geschichte vor.|Er erzählt nur über Tiere.|Der Ich-Erzähler ist selbst eine Figur der Geschichte.
#Film
Man sieht im Film nur das Gesicht einer Person. Welche Einstellungsgröße ist das?|Großaufnahme|Totale|Weit|Halbtotale|Die Großaufnahme zeigt das Gesicht. So sieht man Gefühle gut.
Die Kamera filmt von unten nach oben. Wie heißt diese Perspektive?|Froschperspektive|Vogelperspektive|Normalsicht|Rückblende|Wie ein Frosch schaut man nach oben. Die Person wirkt dadurch groß und mächtig.
#Sachtexte
Was ist die Hauptaufgabe eines Sachtextes?|informieren|unterhalten mit Reimen|eine Lehre mit Tieren zeigen|Spannung durch Fantasie|Sachtexte geben Informationen zu einem Thema.
@6.2 Englisch
#will-Future
Welcher Satz ist eine Vorhersage?|I think it will be sunny tomorrow.|It was sunny yesterday.|It is sunny every day.|It has been sunny.|Mit „will“ sagt man, was man für die Zukunft vermutet.
Das Telefon klingelt. Was sagst du spontan?|I'll get it!|I got it yesterday!|I'm getting it last week!|I have got it!|Für spontane Entscheidungen nimmt man „will“, kurz „I'll“.
Was ist die Kurzform von „will not“?|won't|willn't|wont't|wiln't|will not wird zu won't.
#Present Perfect
Welches Wort fehlt? „I ___ never been to Paris.“|have|has|am|did|Present Perfect: have oder has + 3. Form. Bei „I“ heißt es „have“.
Welches Wort fehlt? „Have you ___ seen a whale?“|ever|yet|never|ago|„ever“ heißt „jemals“ und steht oft in Fragen.
Welches Wort fehlt? „I haven't finished my homework ___.“|yet|already|ever|just|„yet“ (noch nicht) steht am Ende von verneinten Sätzen und Fragen.
Welcher Satz ist richtig?|She has just eaten.|She have just eaten.|She has just eat.|She just has ate.|Bei he, she, it heißt es „has“. Dann folgt die 3. Form: eaten.
Was ist die 3. Form von „write“?|written|wrote|writed|writing|write – wrote – written.
Was ist die 3. Form von „go“?|gone|went|goed|going|go – went – gone.
Was bedeutet „already“?|schon|noch nie|jemals|gestern|I have already done it = Ich habe es schon gemacht.
#Adverbien
Wie heißt das Adverb zu „quick“?|quickly|quickely|quicker|quickful|Viele Adverbien bildet man mit -ly.
Wie heißt das Adverb zu „good“?|well|goodly|better|goodely|„good“ ist eine Ausnahme: Das Adverb heißt „well“.
Welches Wort fehlt? „She sings very ___.“|beautifully|beautiful|beauty|beautifuly|Das Adverb beschreibt, wie sie singt: beautiful + ly.
#Modalverben
Was bedeutet „You mustn't run here.“?|Du darfst hier nicht rennen.|Du musst hier rennen.|Du musst hier nicht rennen.|Du kannst hier rennen.|„mustn't“ ist ein Verbot: nicht dürfen.
Was bedeutet „You needn't help me.“?|Du musst mir nicht helfen.|Du darfst mir nicht helfen.|Du musst mir helfen.|Du kannst mir nie helfen.|„needn't“ heißt: nicht müssen, nicht brauchen.
Welches Wort fehlt? „He ___ to wear a uniform at school.“|has|have|must|does|Bei „he“ heißt es „has to“ (muss).
Wozu sagt man „May I open the window?“|um Erlaubnis zu fragen|um etwas zu verbieten|um sich zu entschuldigen|um sich zu verabschieden|„May I …?“ ist eine höfliche Bitte um Erlaubnis.
#Alltagsgespräche
Wie lädst du jemanden höflich zu deiner Party ein?|Would you like to come to my party?|You must come to my party!|Did you come to my party?|Have you came to my party?|„Would you like to …?“ ist eine freundliche Einladung.
Wie nimmst du eine Einladung freundlich an?|Yes, I'd love to.|No, I don't.|Yes, I did.|I'm sorry.|„I'd love to“ heißt: Sehr gern.
Du kommst zu spät. Was sagst du?|I'm sorry I'm late.|You're welcome.|Nice to meet you.|Here you are.|Mit „I'm sorry“ entschuldigt man sich.
Du willst im Laden den Preis wissen. Was fragst du?|How much is it?|How many is it?|How old is it?|How far is it?|„How much …?“ fragt nach dem Preis.
#Präsentation
Wie beginnst du eine kurze Präsentation?|Today I'm going to talk about …|Yesterday I talked about …|Goodbye, everybody!|Thank you for listening.|Am Anfang sagt man, worüber man spricht. „Thank you for listening“ kommt am Ende.
#E-Mails schreiben
Wie kannst du eine E-Mail an eine Freundin beenden?|Best wishes|Dear Sir|Hello|Yours faithfully, Sir|„Best wishes“ oder „Love“ passen gut an Freunde.
@6.2 Biologie
#Pflanzenorgane
Welche Aufgabe hat die Wurzel?|Wasser aufnehmen und Halt geben|Licht einfangen|Pollen bilden|Insekten anlocken|Die Wurzel verankert die Pflanze und nimmt Wasser mit Mineralstoffen auf.
Welche Aufgabe hat die Sprossachse (der Stängel)?|Sie trägt die Blätter und leitet Wasser.|Sie bildet die Samen.|Sie nimmt Wasser aus dem Boden auf.|Sie lockt Bienen an.|Durch die Sprossachse fließt Wasser von der Wurzel zu den Blättern.
Was stellen grüne Blätter mithilfe von Licht her?|Traubenzucker als Nährstoff|Spermien|Salz|Wasser|Diesen Vorgang nennt man Fotosynthese.
Welches Gas geben Pflanzen bei der Fotosynthese ab?|Sauerstoff|Kohlenstoffdioxid|Stickstoff|Helium|Pflanzen nehmen Kohlenstoffdioxid auf und geben Sauerstoff ab.
#Pflanzen sind Lebewesen
Woran erkennt man, dass Pflanzen Lebewesen sind?|Sie wachsen und vermehren sich.|Sie können laufen.|Sie sind immer grün.|Sie sind aus Stein.|Wachstum, Fortpflanzung, Stoffwechsel und Reaktion auf Reize sind Kennzeichen des Lebens.
#Keimung
Was braucht ein Bohnensamen nicht unbedingt zum Keimen?|Licht|Wasser|Wärme|Sauerstoff|Bohnen keimen auch im Dunkeln. Licht brauchen sie erst später für die Blätter.
Was steckt in den Keimblättern der Bohne?|ein Nährstoffvorrat|Pollen|Nektar|Fruchtwasser|Von diesem Vorrat lebt der Keimling, bis er eigene Blätter hat.
Was wächst bei der Keimung meistens zuerst aus dem Samen?|die Keimwurzel|die Blüte|die Frucht|das Laubblatt|Zuerst kommt die Wurzel, damit der Keimling Wasser aufnehmen kann.
#Lebenszyklus
Welche Reihenfolge passt zum Leben einer Blütenpflanze?|Samen, Keimling, Pflanze, Blüte, Frucht|Blüte, Samen, Frucht, Keimling, Wurzel|Frucht, Keimling, Blüte, Samen, Pflanze|Keimling, Frucht, Samen, Blüte, Pflanze|In der Frucht stecken neue Samen. So beginnt alles von vorn.
#Aufbau der Blüte
Wie heißt der weibliche Teil der Blüte?|Stempel|Staubblatt|Kelchblatt|Kronblatt|Der Stempel besteht aus Narbe, Griffel und Fruchtknoten.
Wie heißen die männlichen Teile der Blüte?|Staubblätter|Kelchblätter|Kronblätter|Fruchtblätter|In den Staubbeuteln der Staubblätter entsteht der Pollen.
Welche Aufgabe haben die grünen Kelchblätter?|Sie schützen die Knospe.|Sie bilden Pollen.|Sie werden zur Frucht.|Sie nehmen Wasser auf.|Die Kelchblätter umhüllen die Blüte, solange sie noch Knospe ist.
#Bestäubung
Was ist Bestäubung?|Pollen gelangt auf die Narbe.|Wasser gelangt in die Wurzel.|Die Frucht fällt herunter.|Die Blätter werden gelb.|Pollen wird von Insekten oder vom Wind zur Narbe einer Blüte gebracht.
#Blüte und Insekt
Wodurch locken Blüten Bienen an?|durch bunte Farben, Duft und Nektar|durch laute Geräusche|durch Wärme aus der Wurzel|durch Stacheln|Die Biene bekommt Nektar und trägt dabei Pollen von Blüte zu Blüte.
#Bestäubung
Welche Pflanzen werden vor allem durch den Wind bestäubt?|Gräser|Kirschen|Apfelbäume|Sonnenblumen|Windblüten sind meist unscheinbar und bilden sehr viel leichten Pollen.
#Befruchtung bei Pflanzen
Was wächst nach der Bestäubung von der Narbe zur Eizelle?|ein Pollenschlauch|eine Wurzel|ein Blatt|ein Dorn|Durch den Pollenschlauch gelangt die männliche Zelle zur Eizelle.
#Früchte und Samen
Woraus entsteht nach der Befruchtung die Frucht?|aus dem Fruchtknoten|aus dem Staubbeutel|aus dem Kelchblatt|aus der Wurzel|Der Fruchtknoten wächst zur Frucht. Darin liegen die Samen.
#Samenverbreitung
Wie werden die Samen des Löwenzahns verbreitet?|durch den Wind|durch Ameisen allein|durch Wasser|durch Schleudern|Die Samen haben kleine Schirmchen und fliegen weit.
Wie werden die Früchte der Klette verbreitet?|Sie haken sich im Fell von Tieren fest.|Sie fliegen mit Schirmchen.|Sie schwimmen im Meer.|Sie explodieren laut.|Die Früchte der Klette haben kleine Haken. So reisen sie mit Tieren mit.
Wie werden Kirschkerne oft verbreitet?|Vögel fressen die Frucht und scheiden die Kerne aus.|Der Wind trägt sie mit Flügeln.|Sie kleben an Schuhen.|Sie rollen bergauf.|Die süße Frucht lockt Tiere an. Die Kerne landen an anderen Orten.
Wie verbreitet das Springkraut seine Samen?|Es schleudert sie selbst weg.|Es braucht Fische.|Es lässt sie vom Regen tragen.|Es vergräbt sie selbst.|Bei Berührung platzen die Kapseln und schleudern die Samen fort.
#Pflanzen bestimmen
Was ist ein Herbar?|eine Sammlung gepresster, getrockneter Pflanzen|ein Kräutertee|ein Gewächshaus|ein Gartenwerkzeug|Im Herbar werden Pflanzen mit Namen und Fundort aufgeklebt.
Wie hilft ein Bestimmungsschlüssel?|Man beantwortet Schritt für Schritt Fragen zu Merkmalen.|Man rät einfach den Namen.|Man misst die Temperatur.|Man zählt nur die Wurzeln.|Am Ende der Fragen kommt man beim Namen der Pflanze an.
#Aufbau der Blüte
Wo wird der Pollen gebildet?|in den Staubbeuteln|im Fruchtknoten|in der Narbe|in den Kelchblättern|Die Staubbeutel sitzen oben an den Staubblättern.
@6.2 Physik
#Reflexion
Was sagt das Reflexionsgesetz?|Einfallswinkel und Reflexionswinkel sind gleich groß.|Der Reflexionswinkel ist immer 90°.|Licht wird immer gerade zurückgeworfen.|Der Einfallswinkel ist doppelt so groß.|Licht wird am Spiegel so zurückgeworfen, wie ein Ball von der Wand abprallt.
#Spiegelbilder
Du stehst 2 m vor einem Spiegel. Wie weit hinter dem Spiegel scheint dein Spiegelbild zu stehen?|2 m|1 m|4 m|0 m|Das Spiegelbild scheint genauso weit hinter dem Spiegel zu sein wie du davor.
#Streuung
Was passiert mit Licht an einer rauen, weißen Wand?|Es wird in alle Richtungen gestreut.|Es wird ganz verschluckt.|Es geht durch die Wand.|Es wird nur in eine Richtung gespiegelt.|Darum sieht man eine weiße Wand von überall, aber kein Spiegelbild darin.
#Reflexion
Wie viele Spiegel hat ein einfaches Periskop?|zwei|einen|keinen|zehn|Mit zwei schrägen Spiegeln kann man über eine Mauer schauen.
#Brechung
Was passiert mit Licht, wenn es schräg von Luft in Wasser geht?|Es ändert seine Richtung.|Es bleibt stehen.|Es wird zu Wärme.|Es läuft genau gleich weiter.|Diese Richtungsänderung heißt Brechung.
Ein Löffel steht im Wasserglas und sieht geknickt aus. Warum?|wegen der Lichtbrechung|weil das Wasser ihn biegt|wegen der Schwerkraft|weil der Löffel schmilzt|Das Licht wird an der Wasseroberfläche gebrochen. Der Löffel bleibt gerade.
Ein Fisch schwimmt im Teich. Wo scheint er für dich zu sein?|höher, als er wirklich ist|tiefer, als er wirklich ist|genau dort, wo er ist|außerhalb des Wassers|Durch die Brechung wirkt das Wasser flacher, als es ist. Vorsicht beim Baden!
Was passiert, wenn Licht senkrecht auf eine Wasseroberfläche trifft?|Es geht ohne Richtungsänderung weiter.|Es wird stark abgelenkt.|Es wird ganz zurückgeworfen.|Es wird bunt.|Nur schräg einfallendes Licht wird gebrochen.
#Lochkamera
Wie sieht das Bild in einer Lochkamera aus?|Es steht auf dem Kopf und ist seitenverkehrt.|Es steht aufrecht und ist seitenrichtig.|Es ist immer größer als der Gegenstand.|Es ist gar nicht zu sehen.|Die Lichtstrahlen kreuzen sich im Loch. Darum ist das Bild gedreht.
Was passiert, wenn man das Loch der Lochkamera größer macht?|Das Bild wird heller, aber unschärfer.|Das Bild wird dunkler und schärfer.|Das Bild dreht sich um.|Das Bild verschwindet.|Durch ein großes Loch kommt mehr Licht, aber die Bildpunkte überlappen sich.
Was passiert, wenn der Schirm weiter vom Loch entfernt ist?|Das Bild wird größer.|Das Bild wird kleiner.|Das Bild steht aufrecht.|Das Bild wird heller.|Die Lichtstrahlen laufen weiter auseinander, darum wird das Bild größer.
#Linsen
Woran erkennt man eine Sammellinse?|Sie ist in der Mitte dicker als am Rand.|Sie ist in der Mitte dünner.|Sie ist ganz flach.|Sie ist immer bunt.|Eine Sammellinse ist nach außen gewölbt.
Woran erkennt man eine Zerstreuungslinse?|Sie ist in der Mitte dünner als am Rand.|Sie ist in der Mitte dicker.|Sie ist ein Spiegel.|Sie ist undurchsichtig.|Eine Zerstreuungslinse ist nach innen gewölbt.
Wie heißt der Punkt, in dem eine Sammellinse paralleles Licht bündelt?|Brennpunkt|Mittelpunkt|Schattenpunkt|Endpunkt|Im Brennpunkt kann es so heiß werden, dass Papier anbrennt. Darum Vorsicht!
Welche Linse ist eine Lupe?|eine Sammellinse|eine Zerstreuungslinse|ein flacher Spiegel|eine Lochblende|Mit einer Sammellinse sieht man nahe Dinge vergrößert.
#Auge
Wo entsteht im Auge das Bild?|auf der Netzhaut|auf der Pupille|auf dem Augenlid|in der Tränendrüse|Die Augenlinse wirft ein Bild auf die Netzhaut hinten im Auge.
Welche Linse ist die Augenlinse?|eine Sammellinse|eine Zerstreuungslinse|ein Spiegel|ein Prisma|Wie eine Sammellinse erzeugt sie ein Bild, das auf dem Kopf steht. Das Gehirn dreht es um.
Welche Brillengläser bekommt man bei Kurzsichtigkeit?|Zerstreuungslinsen|Sammellinsen|Spiegel|Prismen|Bei Kurzsichtigkeit entsteht das Bild vor der Netzhaut. Die Zerstreuungslinse schiebt es nach hinten.
#Fotoapparat
Welcher Teil im Fotoapparat entspricht der Netzhaut im Auge?|der Bildsensor|das Objektiv|der Blitz|der Akku|Auf dem Sensor entsteht das Bild, so wie auf der Netzhaut.
#Farben
Was passiert mit weißem Licht in einem Prisma?|Es wird in Farben zerlegt.|Es wird schwarz.|Es wird verschluckt.|Es wird heißer.|Weißes Licht besteht aus vielen Farben. Man nennt sie Spektrum.
Wann kannst du einen Regenbogen sehen?|wenn die Sonne hinter dir steht und vor dir Regen fällt|wenn du direkt in die Sonne schaust|nur bei Nacht|nur bei Schnee|Das Sonnenlicht wird in den Regentropfen gebrochen und in Farben zerlegt.
Welche Farbe ist beim Regenbogen ganz außen?|Rot|Violett|Grün|Blau|Außen ist Rot, innen Violett.
Welche Farbe wird im Prisma am stärksten abgelenkt?|Violett|Rot|Gelb|Orange|Violett wird am stärksten, Rot am schwächsten gebrochen.
Warum sieht ein Apfel rot aus?|Er wirft vor allem rotes Licht zurück.|Er leuchtet selbst rot.|Er verschluckt rotes Licht.|Er färbt die Luft rot.|Die anderen Farben des Lichts werden verschluckt.
@6.2 Chemie
#Teilchenmodell
Was sagt das Teilchenmodell?|Alle Stoffe bestehen aus kleinsten Teilchen.|Stoffe bestehen aus Luft.|Nur Gase haben Teilchen.|Stoffe sind innen leer ohne Teilchen.|Die Teilchen sind so klein, dass man sie nicht sehen kann.
Was gilt für die Teilchen verschiedener Stoffe?|Sie sind unterschiedlich.|Sie sind alle gleich.|Sie sind alle rot.|Sie haben alle dieselbe Größe.|Wasserteilchen sind anders als Zuckerteilchen.
Was ist zwischen den Teilchen eines Stoffes?|nichts, leerer Raum|Luft|Wasser|Klebstoff|Im Teilchenmodell ist zwischen den Teilchen einfach leerer Raum.
#Aggregatzustände
Wie verhalten sich die Teilchen in einem Feststoff?|Sie sind dicht gepackt und schwingen am Platz.|Sie fliegen frei herum.|Sie sind weit auseinander.|Sie sind gegeneinander frei verschiebbar.|Darum hat ein Feststoff eine feste Form.
Wie verhalten sich die Teilchen in einer Flüssigkeit?|Sie sind nah beieinander, aber verschiebbar.|Sie sind fest an einem Platz.|Sie sind sehr weit voneinander entfernt.|Sie sind verschwunden.|Darum passt sich eine Flüssigkeit jedem Gefäß an.
Wie verhalten sich die Teilchen in einem Gas?|Sie sind weit auseinander und bewegen sich schnell.|Sie sind dicht gepackt.|Sie stehen still.|Sie kleben aneinander.|Gase verteilen sich im ganzen Raum.
Warum kann man ein Gas zusammendrücken, Wasser aber kaum?|Zwischen Gasteilchen ist viel Platz.|Gasteilchen sind weich.|Wasserteilchen sind größer als der Raum.|Gase haben keine Teilchen.|Beim Zusammendrücken rücken die Gasteilchen näher zusammen.
Was passiert mit den Teilchen beim Erwärmen?|Sie bewegen sich schneller.|Sie werden größer.|Sie bewegen sich langsamer.|Sie verschwinden.|Wärme bedeutet im Teilchenmodell mehr Bewegung.
Wie heißt der Übergang von gasförmig zu flüssig?|Kondensieren|Verdampfen|Schmelzen|Sublimieren|Wasserdampf kondensiert zum Beispiel am kalten Spiegel im Bad.
Wie heißt der Übergang von flüssig zu gasförmig?|Verdampfen|Erstarren|Kondensieren|Schmelzen|Kochendes Wasser verdampft.
Bei welcher Temperatur siedet Wasser normalerweise?|bei 100 °C|bei 0 °C|bei 50 °C|bei 37 °C|Bei 0 °C schmilzt Eis, bei 100 °C siedet Wasser.
#Diffusion
Was ist Diffusion?|Stoffe vermischen sich von selbst durch Teilchenbewegung.|Stoffe werden durch Rühren getrennt.|Ein Stoff wird zu Eis.|Licht wird gebrochen.|Die Teilchen bewegen sich ständig und verteilen sich so.
Warum verteilt sich Tinte in warmem Wasser schneller als in kaltem?|Die Teilchen bewegen sich schneller.|Warmes Wasser ist dicker.|Kaltes Wasser hat keine Teilchen.|Tinte mag keine Kälte.|Je wärmer, desto schneller bewegen sich die Teilchen.
Jemand öffnet eine Parfümflasche. Bald riecht man es im ganzen Raum. Warum?|Die Duftteilchen verteilen sich durch Diffusion.|Der Duft wird größer.|Die Wand gibt Duft ab.|Das Licht trägt den Duft.|Die Duftteilchen bewegen sich durch die Luft bis zu deiner Nase.
#Stoffebene und Teilchenebene
Welche Aussage gehört zur Teilchenebene?|Die Wasserteilchen bewegen sich gegeneinander.|Wasser ist durchsichtig.|Wasser fühlt sich nass an.|Wasser schmeckt nach nichts.|Auf der Stoffebene beschreibt man, was man sieht und fühlt. Die Teilchenebene erklärt es.
Ist ein einzelnes Wasserteilchen flüssig?|Nein, flüssig ist nur der Stoff als Ganzes.|Ja, jedes Teilchen ist flüssig.|Ja, aber nur im Sommer.|Nein, es ist immer fest.|Eigenschaften wie flüssig oder nass hat nur der Stoff, nicht das einzelne Teilchen.
#Indikatoren
Wozu benutzt man einen Indikator?|um zu zeigen, ob eine Lösung sauer oder alkalisch ist|um Wasser zu erhitzen|um Salz zu filtern|um Licht zu brechen|Der Indikator ändert je nach Lösung seine Farbe.
Welche Farbe bekommt Rotkohlsaft in Essig?|rot|grün|gelb|blau|Essig ist sauer. In sauren Lösungen wird Rotkohlsaft rot.
Welche Farbe bekommt Rotkohlsaft in einer alkalischen Lösung wie Seifenlauge?|grün|rot|rosa|farblos|In alkalischen Lösungen färbt sich Rotkohlsaft grün bis gelb.
Welche Farbe hat Rotkohlsaft in neutralem Wasser?|violett|rot|grün|gelb|Violett zeigt eine neutrale Lösung an.
Was ist Zitronensaft?|sauer|alkalisch|neutral|ein Gas|Zitronensaft enthält Zitronensäure.
Darf man im Chemieraum unbekannte Lösungen probieren?|Nein, niemals.|Ja, ein kleiner Schluck geht.|Ja, wenn sie farblos sind.|Ja, wenn sie gut riechen.|Unbekannte Stoffe können giftig oder ätzend sein. Man prüft sie mit Indikatoren.
@6.2 Erdkunde
#Aufbau der Erde
Welche Reihenfolge der Erdschichten ist richtig, von innen nach außen?|Kern, Mantel, Kruste|Kruste, Kern, Mantel|Mantel, Kruste, Kern|Kern, Kruste, Mantel|Wir leben auf der Kruste, der äußersten Schicht.
Welche Erdschicht ist die dünnste?|die Erdkruste|der Erdmantel|der äußere Kern|der innere Kern|Die Kruste ist im Vergleich zur Erde dünn wie die Schale eines Apfels.
Woraus besteht der Erdkern vor allem?|aus Eisen und Nickel|aus Wasser|aus Sand|aus Holz|Der Erdkern ist sehr heiß, mehrere tausend Grad.
#Plattentektonik
Was sagt die Plattentektonik?|Die Erdkruste besteht aus Platten, die sich bewegen.|Die Erde ist eine Scheibe.|Die Kontinente stehen für immer still.|Die Erde ist innen hohl.|Die Platten bewegen sich langsam auf dem zähen, verformbaren Gestein des Erdmantels.
Wie schnell bewegen sich die Erdplatten ungefähr?|wenige Zentimeter pro Jahr|mehrere Meter pro Tag|100 km pro Stunde|gar nicht|Das ist ungefähr so schnell, wie deine Fingernägel wachsen.
#Vulkane
Wie heißt flüssiges Gestein, wenn es aus dem Vulkan austritt?|Lava|Magma|Asche|Granit|Unter der Erde heißt es Magma, an der Oberfläche Lava.
Wo sammelt sich das Magma unter einem Vulkan?|in der Magmakammer|im Krater oben|im Erdkern|in einem Fluss|Von der Magmakammer steigt das Magma durch den Schlot nach oben.
Welcher aktive Vulkan liegt auf Sizilien in Italien?|der Ätna|die Zugspitze|der Brocken|der Mont Blanc|Der Ätna ist einer der aktivsten Vulkane Europas.
Warum leben trotz Gefahr viele Menschen an Vulkanen?|Die Böden sind sehr fruchtbar.|Dort ist es immer kühl.|Vulkane schützen vor Regen.|Dort gibt es keine Erdbeben.|Vulkanasche enthält viele Mineralstoffe für Pflanzen.
#Erdbeben
Wie entsteht ein Erdbeben?|Erdplatten verschieben sich plötzlich ruckartig.|Der Mond zieht am Boden.|Es regnet sehr stark.|Ein Gewitter schlägt ein.|Die Spannung zwischen Platten löst sich auf einmal.
Mit welchem Gerät misst man Erdbeben?|mit einem Seismografen|mit einem Thermometer|mit einem Kompass|mit einem Barometer|Der Seismograf zeichnet die Erschütterungen auf.
Was ist ein Tsunami?|eine riesige Welle, oft durch ein Seebeben|ein starker Wind|ein Vulkan im Gebirge|ein Schneesturm|Ein Beben unter dem Meer kann gewaltige Wellen auslösen.
Was solltest du bei einem Erdbeben im Haus tun?|unter einen stabilen Tisch kriechen|mit dem Aufzug fahren|ans Fenster stellen|auf einen Schrank klettern|Der Tisch schützt vor herabfallenden Teilen.
Wie warnt man Küsten frühzeitig vor Tsunamis?|mit Messbojen und Sensoren im Meer|mit Wetterballons|mit Brieftauben|gar nicht|Frühwarnsysteme geben den Menschen Zeit, sich in Sicherheit zu bringen.
#Gebirge
Wie entstanden die Alpen?|Die Afrikanische und die Eurasische Platte stießen zusammen.|Ein Vulkan brach aus.|Menschen schütteten sie auf.|Das Meer trocknete aus.|Beim Zusammenstoß wurde Gestein nach oben gefaltet.
Wie heißt der höchste Berg Deutschlands?|Zugspitze|Brocken|Feldberg|Mont Blanc|Die Zugspitze ist 2962 m hoch und liegt in Bayern.
#Täler und Flüsse
Was ist Erosion?|Abtragung von Gestein durch Wasser, Wind oder Eis|Aufbau neuer Vulkane|Wachstum von Pflanzen|Bau eines Deiches|Über lange Zeit formt Erosion Täler und Felsen.
Welche Talform schafft ein Fluss im Gebirge oft?|ein V-Tal|ein U-Tal|ein Krater|eine Düne|Der Fluss schneidet sich tief ein. Ein Gletscher formt dagegen ein U-Tal.
#Wasserkreislauf
Welche Reihenfolge passt zum Wasserkreislauf?|Verdunstung, Wolken, Niederschlag, Abfluss|Niederschlag, Verdunstung, Abfluss, Wolken|Wolken, Abfluss, Verdunstung, Niederschlag|Abfluss, Niederschlag, Wolken, Verdunstung|Das Wasser verdunstet, bildet Wolken, regnet ab und fließt zurück ins Meer.
#Gesteinskreislauf
Welches Gestein entsteht aus erkaltetem Magma?|Granit|Sandstein|Kalkstein aus Muscheln|Ton|Granit ist ein Erstarrungsgestein (magmatisches Gestein).
Welches Gestein ist ein Sedimentgestein?|Sandstein|Granit|Basalt|Bimsstein|Sandstein entsteht aus abgelagertem und zusammengepresstem Sand.
#Hochwasser
Was hilft gegen Hochwasser an Flüssen?|Flüssen mehr Platz und Überschwemmungsflächen geben|mehr Flächen zubetonieren|alle Wiesen bebauen|Flüsse begradigen und einengen|Auf Überschwemmungsflächen kann sich das Wasser ausbreiten, ohne Häuser zu treffen.
Warum verstärken versiegelte Flächen wie Straßen das Hochwasser?|Das Regenwasser kann nicht versickern.|Straßen erzeugen Regen.|Asphalt zieht Wolken an.|Straßen machen Flüsse tiefer.|Das Wasser fließt schnell in die Flüsse, statt im Boden zu bleiben.
#Täler und Flüsse
Welche Talform formt ein Gletscher?|ein U-Tal|ein V-Tal|eine Schlucht aus Lava|ein Krater|Das breite Eis schleift das Tal rund aus.
@6.2 Geschichte
#König und Reich
Wann wurde Karl der Große in Rom zum Kaiser gekrönt?|im Jahr 800|im Jahr 1492|im Jahr 44 v. Chr.|im Jahr 1517|Der Papst krönte Karl am Weihnachtstag 800.
Warum reisten mittelalterliche Könige oft durch ihr Reich?|Es gab keine feste Hauptstadt.|Sie machten Urlaub.|Sie suchten neue Länder.|Sie waren auf der Flucht.|Die Könige wohnten unterwegs in Pfalzen und regierten vor Ort.
#Lehnswesen
Was gab ein König im Lehnswesen seinem Vasallen?|Land als Lehen|ein Auto|eine Zeitung|einen Computer|Dafür versprach der Vasall Treue und Kriegsdienst.
Was musste ein Vasall dem Lehnsherrn versprechen?|Treue und Hilfe im Krieg|Geld für Urlaub|Schweigen für immer|eine Reise nach Rom|Lehnsherr und Vasall waren durch gegenseitige Treue verbunden.
#Stände
Welche drei Stände gab es im Mittelalter?|Geistliche, Adlige, Bauern|Kinder, Eltern, Großeltern|Römer, Germanen, Griechen|Lehrer, Schüler, Eltern|Man sagte: Die einen beten, die anderen kämpfen, die dritten arbeiten.
#Grundherrschaft
Was mussten hörige Bauern dem Grundherrn geben?|Abgaben und Frondienste|gar nichts|nur Blumen|ihre Häuser für immer|Sie mussten zum Beispiel einen Teil der Ernte abgeben und auf seinen Feldern arbeiten.
Was ist ein Frondienst?|Arbeit für den Grundherrn ohne Lohn|ein Gottesdienst im Dom|eine Reise zum König|ein Ritterturnier|Bauern mussten an bestimmten Tagen für den Herrn arbeiten.
#Leben der Bauern
Wie funktionierte die Dreifelderwirtschaft?|Wintergetreide, Sommergetreide und Brache wechselten sich ab.|Man pflanzte immer dasselbe.|Man baute nur Kartoffeln an.|Man ließ alle Felder leer.|So konnte sich der Boden erholen, und die Ernte wurde besser.
#Kloster
Was bedeutet „ora et labora“?|Bete und arbeite.|Iss und schlafe.|Kämpfe und siege.|Lies und schreibe.|So fasst man oft die Regel der Benediktiner-Mönche zusammen.
Auf wen geht die Klosterregel der Benediktiner zurück, die man oft mit „ora et labora“ zusammenfasst?|Benedikt von Nursia|Karl der Große|Martin Luther|Kolumbus|Benedikt lebte im 6. Jahrhundert in Italien und schrieb eine Regel für das Leben im Kloster.
Wie wurden Bücher im Kloster vor dem Buchdruck hergestellt?|Mönche schrieben sie mit der Hand ab.|Mit dem Computer gedruckt|Mit Schreibmaschinen|Sie wurden fotografiert.|Die Schreibstube im Kloster hieß Skriptorium.
#Stadt im Mittelalter
Was bedeutete „Stadtluft macht frei“?|Wer Jahr und Tag in der Stadt lebte, wurde frei.|In der Stadt war die Luft sauber.|Stadtbewohner zahlten keine Steuern.|Jeder durfte König werden.|Hörige Bauern konnten so ihrem Grundherrn entkommen.
Was war eine Zunft?|ein Zusammenschluss von Handwerkern|eine Burg|eine Krankheit|ein Kloster|Die Zunft regelte zum Beispiel Preise und Ausbildung.
#Hanse
Was war die Hanse?|ein Bund von Kaufleuten und Handelsstädten|eine Ritterburg|ein Königreich in Spanien|ein Klosterorden|Die Hanse trieb Handel an Nord- und Ostsee.
Welche Stadt galt als „Königin der Hanse“?|Lübeck|München|Rom|Paris|Lübeck war die wichtigste Hansestadt.
#Jüdisches Leben
Wie heißt das Gotteshaus der Juden?|Synagoge|Moschee|Kloster|Pfalz|In vielen mittelalterlichen Städten gab es jüdische Gemeinden mit Synagogen.
Was geschah vielen Juden zur Zeit der Pest?|Sie wurden zu Unrecht beschuldigt und verfolgt.|Sie wurden zu Königen gekrönt.|Sie bekamen eigene Burgen.|Sie waren von der Pest ausgenommen.|Man gab ihnen falsch die Schuld an der Krankheit. Das war ein schweres Unrecht.
#Spätmittelalter
Wann wütete die große Pest in Europa?|Mitte des 14. Jahrhunderts|im Jahr 800|um 1900|zur Zeit Caesars|Von 1347 bis etwa 1351 starb rund ein Drittel der Menschen in Europa.
Wie wurde die Pest vor allem übertragen?|durch Flöhe von Ratten|durch Sonnenlicht|durch Kälte|durch Bücher|Die Flöhe übertrugen Bakterien auf den Menschen.
#Buchdruck
Was war das Neue an Gutenbergs Erfindung?|bewegliche Metallbuchstaben|Papier aus Plastik|Bücher ohne Seiten|Schreiben mit Federn|Die Buchstaben (Lettern) konnte man immer wieder neu zusammensetzen.
#Aufbruch in die Neuzeit
Was geschah im Jahr 1492?|Kolumbus erreichte Amerika.|Rom wurde gegründet.|Karl der Große wurde Kaiser.|Caesar wurde ermordet.|Das Jahr 1492 gilt oft als Beginn der Neuzeit.
Wohin wollte Kolumbus eigentlich segeln?|nach Indien|nach Australien|zum Nordpol|nach Afrika|Er glaubte, im Westen einen Seeweg nach Indien zu finden.
#Konfessionen
Wer veröffentlichte 1517 Thesen und löste damit die Reformation aus?|Martin Luther|Gutenberg|Benedikt|Arminius|Danach teilten sich die Christen in Katholiken und Protestanten.
#Stände
Welche Reihenfolge hatte die Ausbildung zum Ritter?|Page, Knappe, Ritter|Knappe, Page, Ritter|Ritter, Page, Knappe|Mönch, Knappe, Ritter|Mit etwa 7 Jahren wurde man Page, später Knappe und schließlich zum Ritter geschlagen.
#Stadt im Mittelalter
Wer durfte in einer mittelalterlichen Stadt als Bürger mitbestimmen?|vor allem reiche Kaufleute und Handwerksmeister|alle Kinder|nur Bauern vom Land|nur Sklaven|Arme Menschen und Mägde hatten meist kein Bürgerrecht.
@7.1 Mathematik
#Negative Zahlen
Welche Zahl ist am kleinsten?|−7|−3|0|2|Auf der Zahlengeraden liegt −7 am weitesten links. Darum ist sie am kleinsten.
Es sind −4 °C. Es wird 6 Grad wärmer. Wie warm ist es jetzt?|2 °C|−10 °C|10 °C|−2 °C|Von −4 gehst du 6 Schritte nach rechts: −4 + 6 = 2.
Ein Konto steht bei −50 €. Es werden 120 € eingezahlt. Wie ist der neue Kontostand?|70 €|−170 €|170 €|−70 €|−50 + 120 = 70. Die Schulden sind weg und es bleiben 70 € übrig.
Was ist der Betrag von −12?|12|−12|0|1/12|Der Betrag ist der Abstand zur Null. Er ist nie negativ.
Was ist die Gegenzahl von 8?|−8|1/8|0|−1/8|Die Gegenzahl hat den gleichen Abstand zur Null, aber das andere Vorzeichen.
#Addieren und Subtrahieren
Wie viel ist (−5) + 8?|3|−13|13|−3|Von −5 gehst du 8 Schritte nach rechts und landest bei 3.
Wie viel ist (−6) − 4?|−10|−2|2|10|Minus 4 heißt: 4 Schritte nach links. Von −6 aus kommst du zu −10.
Wie viel ist 3 − (−5)?|8|−2|2|−8|Eine negative Zahl abziehen ist dasselbe wie die Gegenzahl addieren: 3 + 5 = 8.
Wie viel ist (−7) + (−2)?|−9|−5|5|9|Zwei negative Zahlen addieren: Die Beträge zusammenzählen und das Minus behalten.
#Multiplizieren und Dividieren
Wie viel ist (−4) · (−6)?|24|−24|−10|10|Minus mal minus ergibt plus. 4 · 6 = 24.
Wie viel ist (−36) : 4?|−9|9|−32|−8|Minus geteilt durch plus ergibt minus. 36 : 4 = 9.
Wie viel ist (−2) · 3 · (−5)?|30|−30|10|−10|Zwei Minuszeichen heben sich auf. 2 · 3 · 5 = 30.
Wie viel ist (−3)²?|9|−9|6|−6|(−3)² heißt (−3) · (−3). Minus mal minus ist plus, also 9.
Du multiplizierst drei negative Zahlen. Welches Vorzeichen hat das Ergebnis?|Minus|Plus|Es ist immer null|Das kann man nicht sagen|Bei einer ungeraden Anzahl von Minuszeichen ist das Ergebnis negativ.
#Vorteilhaftes Rechnen
Rechne geschickt: 25 · (−4) · 7|−700|700|−175|−100|Erst 25 · (−4) = −100 rechnen, dann mal 7. Das ergibt −700.
#Zuordnungen
1 kg Äpfel kostet 2 €. Wie viel kosten 3 kg?|6 €|5 €|1,50 €|8 €|Dreimal so viele Äpfel kosten dreimal so viel: 3 · 2 € = 6 €.
Wie sieht der Graph einer proportionalen Zuordnung aus?|Eine Gerade durch den Nullpunkt|Eine Hyperbel|Eine Gerade ohne Nullpunkt|Eine gebogene Parabel|Bei proportionalen Zuordnungen liegen alle Punkte auf einer Geraden, die im Ursprung beginnt.
Wie sieht der Graph einer antiproportionalen Zuordnung aus?|Eine Hyperbel|Eine Gerade durch den Nullpunkt|Eine waagerechte Linie|Ein Kreis|Bei antiproportionalen Zuordnungen ergibt sich eine gebogene Kurve, die Hyperbel.
#Proportionale Zuordnungen
4 Hefte kosten 6 €. Wie viel kosten 10 Hefte?|15 €|12 €|24 €|20 €|Ein Heft kostet 6 € : 4 = 1,50 €. Zehn Hefte kosten 15 €.
Was ist bei einer proportionalen Zuordnung immer gleich?|Der Quotient|Das Produkt|Die Summe|Die Differenz|y geteilt durch x ergibt immer denselben Wert, zum Beispiel den Preis pro Stück.
Ein Auto fährt gleichmäßig 60 km in einer Stunde. Wie weit kommt es in 2 Stunden?|120 km|62 km|30 km|90 km|Doppelte Zeit heißt doppelte Strecke: 2 · 60 km = 120 km.
x: 2, 4, 6 und y: 3, 6, 9. Welche Zuordnung ist das?|Proportional|Antiproportional|Gar keine Zuordnung|Immer gleich bleibend|y : x ist immer 1,5. Der Quotient bleibt gleich, also proportional.
#Dreisatz
Was macht man beim Dreisatz im zweiten Satz meistens?|Auf eine Einheit schließen|Das Ergebnis raten|Alle Zahlen addieren|Die Einheit weglassen|Man rechnet zuerst aus, wie viel eine Einheit ist, zum Beispiel ein Stück.
#Antiproportionale Zuordnungen
3 Pumpen brauchen 12 Stunden, um ein Becken zu leeren. Wie lange brauchen 6 Pumpen?|6 Stunden|24 Stunden|9 Stunden|4 Stunden|Doppelt so viele Pumpen brauchen nur die halbe Zeit.
Eine Pizza hat 10 Stücke. 2 Kinder teilen sie gerecht. Wie viele Stücke bekommt jedes Kind?|5|4|10|2|10 Stücke durch 2 Kinder sind 5 Stücke. Je mehr Kinder, desto weniger pro Kind.
Was ist bei einer antiproportionalen Zuordnung immer gleich?|Das Produkt|Der Quotient|Die Summe|Die Differenz|x mal y ergibt immer dieselbe Gesamtgröße.
x: 1, 2, 4 und y: 12, 6, 3. Welche Zuordnung ist das?|Antiproportional|Proportional|Gar keine Zuordnung|Immer gleich bleibend|x · y ist immer 12. Das Produkt bleibt gleich, also antiproportional.
@7.1 Deutsch
#Berichten
In welcher Zeitform schreibt man meistens einen Bericht über ein vergangenes Ereignis?|Präteritum|Futur I|Futur II|Plusquamperfekt|Ein Bericht erzählt, was passiert ist. Dafür nimmt man meistens das Präteritum.
Wie soll ein Bericht geschrieben sein?|Sachlich und genau|Spannend mit vielen Gefühlen|Lustig mit Witzen|Mit viel eigener Meinung|Ein Bericht informiert. Er bleibt sachlich und erfindet nichts dazu.
Was gehört NICHT in einen Unfallbericht?|Eigene Vermutungen und Gefühle|Der Ort des Unfalls|Die Uhrzeit|Die beteiligten Personen|Ein Bericht beantwortet die W-Fragen, aber ohne eigene Gefühle.
Welche Fragen beantwortet ein guter Bericht?|Die W-Fragen|Die Ja-Nein-Fragen|Nur die Warum-Frage|Die Rätselfragen|Wer? Was? Wann? Wo? Wie? Warum? Welche Folgen? So erfährt der Leser alles Wichtige.
#Zeitungstexte
Wo steht in einer Zeitungsnachricht das Wichtigste?|Gleich am Anfang|Ganz am Ende|Versteckt in der Mitte|Nur in der Bildunterschrift|Wer nur den Anfang liest, soll schon das Wichtigste wissen.
Was ist der Unterschied zwischen Nachricht und Bericht in der Zeitung?|Der Bericht ist ausführlicher.|Die Nachricht ist immer länger.|Der Bericht ist erfunden.|Die Nachricht enthält eine Meinung.|Die Nachricht ist kurz. Der Bericht erzählt mehr Einzelheiten und Hintergründe.
#Beschreiben
Worauf kommt es bei einer Vorgangsbeschreibung besonders an?|Auf die richtige Reihenfolge der Schritte|Auf spannende Wendungen|Auf möglichst viele Gefühle|Auf eine überraschende Pointe|Wer zum Beispiel ein Rezept beschreibt, muss die Schritte in der richtigen Reihenfolge nennen.
Wie geht man bei einer Bildbeschreibung sinnvoll vor?|Geordnet, zum Beispiel vom Vordergrund zum Hintergrund|Durcheinander, wie es gerade einfällt|Nur die Farben aufzählen|Nur sagen, ob es gefällt|Eine feste Ordnung hilft dem Leser, sich das Bild vorzustellen.
Was beschreibt man bei einer literarischen Figur?|Aussehen, Verhalten und Charakter|Nur die Haarfarbe|Nur den Namen des Autors|Nur das Ende der Geschichte|Zu einer Figur gehören äußere Merkmale und innere Eigenschaften.
Was nennt man zuerst, wenn man ein Diagramm beschreibt?|Thema, Quelle und Art des Diagramms|Die eigene Meinung dazu|Die kleinste Zahl im Diagramm|Die Lieblingsfarbe im Diagramm|Zuerst sagt man, worum es geht. Danach erst kommen die Einzelheiten.
#Balladen
Was ist eine Ballade?|Ein Gedicht, das eine spannende Geschichte erzählt|Ein kurzer Zeitungsbericht|Ein Sachtext über Tiere|Ein Brief an einen Freund|Balladen sind Gedichte mit Handlung, oft dramatisch und mit wörtlicher Rede.
Welche drei Gattungen stecken in einer Ballade?|Lyrik, Epik und Dramatik|Bericht, Brief und Rezept|Märchen, Sage und Fabel|Roman, Comic und Film|Eine Ballade hat Verse (Lyrik), erzählt (Epik) und hat oft Dialoge (Dramatik).
Welcher Text ist eine Ballade?|„Erlkönig“|„Emil und die Detektive“|„Rotkäppchen“|„Die Zauberflöte“|„Erlkönig“ ist eine berühmte Ballade über einen Vater und sein Kind.
Wer hat die Ballade „Erlkönig“ geschrieben?|Johann Wolfgang von Goethe|Friedrich Schiller|Theodor Fontane|Heinrich Heine|Goethe schrieb den „Erlkönig“ im Jahr 1782.
Wer schrieb die Ballade über Herrn von Ribbeck und seinen Birnbaum?|Theodor Fontane|Johann Wolfgang von Goethe|Friedrich Schiller|Erich Kästner|Fontane erzählt darin von einem großzügigen Herrn, der Kindern Birnen schenkt.
#Lyrik
Was ist das lyrische Ich?|Die Stimme, die im Gedicht spricht|Immer der Dichter selbst|Der Titel des Gedichts|Die letzte Strophe|Das lyrische Ich ist der Sprecher im Gedicht. Es ist nicht automatisch der Autor.
Was ist ein Vers?|Eine Zeile in einem Gedicht|Ein ganzes Gedicht|Ein Abschnitt aus vielen Zeilen|Der Name des Dichters|Jede Gedichtzeile heißt Vers. Mehrere Verse bilden eine Strophe.
Was ist eine Strophe?|Eine Gruppe von Versen|Ein einzelnes Reimwort|Eine Zeile im Gedicht|Die Überschrift|Strophen sind die Abschnitte eines Gedichts.
Welcher Satz enthält eine Metapher?|Er ist ein schlauer Fuchs.|Er ist schlau wie ein Fuchs.|Er sieht einen Fuchs.|Der Fuchs ist schlau.|Die Metapher ist ein Bild ohne „wie“. Mit „wie“ wäre es ein Vergleich.
#Wortarten
Zu welcher Art gehört das Pronomen „dieser“ im Satz „Dieser Hund bellt“?|Demonstrativpronomen|Reflexivpronomen|Personalpronomen|Interrogativpronomen|Demonstrativpronomen zeigen auf etwas: dieser, jener, derjenige.
Zu welcher Art gehören die Pronomen „jemand“ und „niemand“?|Indefinitpronomen|Demonstrativpronomen|Possessivpronomen|Reflexivpronomen|Indefinitpronomen stehen für etwas Unbestimmtes: jemand, niemand, alle, man.
Welches Wort ist ein Interrogativpronomen?|welcher|dieser|mich|jemand|Interrogativpronomen sind Fragewörter wie wer, was oder welcher.
Welches Wort ist im Satz „Ich wasche mich“ ein Reflexivpronomen?|mich|Ich|wasche|Es gibt keins|Reflexivpronomen beziehen sich auf das Subjekt zurück.
Welches Wort ist im Satz „Wir treffen uns morgen“ ein Adverb?|morgen|Wir|treffen|uns|Adverbien sagen, wann, wo oder wie etwas geschieht. „Morgen“ sagt, wann.
Welches Wort ist in „drei rote Äpfel“ ein Numerale (Zahlwort)?|drei|rote|Äpfel|Keins davon|Numeralien sind Zahlwörter wie drei, erste oder doppelt.
#Rechtschreibung
Welches Fremdwort ist richtig geschrieben?|Rhythmus|Rythmus|Rhytmus|Rytmus|Rhythmus hat zweimal ein h: nach dem R und nach dem t.
Welche Schreibung ist richtig? Ich will heute …|Rad fahren|radfahren|Radfahren|rad fahren|Als Verb schreibt man „Rad fahren“ getrennt, und „Rad“ groß.
@7.1 Englisch
#Present perfect
I ___ in Hanover since 2015.|have lived|lived|am living|live|Mit since benutzt man das present perfect: Es hat begonnen und dauert noch an.
We have known her ___ three years.|for|since|ago|while|For steht vor einem Zeitraum, since vor einem Zeitpunkt.
She has lived here ___ May.|since|for|ago|during|May ist ein Zeitpunkt. Deshalb heißt es since.
Welches Signalwort passt zum present perfect?|already|yesterday|last week|ago|Already, just, ever, never und yet sind typische Signalwörter für das present perfect.
___ you ever been to London?|Have|Did|Are|Was|Fragen im present perfect beginnen mit have oder has.
Wie heißt das past participle von go?|gone|went|goed|going|Go ist unregelmäßig: go, went, gone.
Wie heißt das past participle von write?|written|wrote|writed|writing|Write ist unregelmäßig: write, wrote, written.
#Simple past
Welches Signalwort passt zum simple past?|yesterday|already|ever|since|Yesterday nennt einen abgeschlossenen Zeitpunkt in der Vergangenheit.
Last summer we ___ to Scotland.|went|have gone|go|going|Last summer ist vorbei und abgeschlossen. Darum nimmt man das simple past.
#Past progressive
I ___ TV when the phone rang.|was watching|have watched|am watching|watch|Eine Handlung lief gerade, als etwas anderes dazwischenkam: past progressive.
Wie bildet man das past progressive?|was oder were und Verb mit -ing|have und past participle|will und Grundform|did und Grundform|Beispiel: She was reading. They were playing.
They ___ playing football at 5 o'clock yesterday.|were|was|are|have|Zu they gehört were. Yesterday zeigt die Vergangenheit.
#Steigerung
Wie heißt der Komparativ von big?|bigger|more big|biger|biggest|Nach kurzem Vokal wird der Endkonsonant verdoppelt: big, bigger, biggest.
Wie heißt der Superlativ von good?|the best|the goodest|the better|the most good|Good ist unregelmäßig: good, better, best.
Wie heißt der Komparativ von interesting?|more interesting|interestinger|most interesting|interestingest|Lange Adjektive steigert man mit more und most.
Wie heißt der Komparativ von bad?|worse|badder|more bad|worst|Bad ist unregelmäßig: bad, worse, worst.
Tom is taller ___ Ben.|than|then|as|like|Nach dem Komparativ kommt than: taller than.
My bike is as fast ___ yours.|as|than|like|then|Gleichheit drückt man mit as … as aus.
#Adverbien
Wie heißt das Adverb zu quick?|quickly|quicker|quickful|quick|Viele Adverbien bildet man mit -ly.
Wie heißt das Adverb zu good?|well|goodly|better|good|Good hat ein eigenes Adverb: well. She plays well.
She sings ___.|beautifully|beautiful|beauty|more beauty|Das Adverb beschreibt, wie sie singt: beautifully.
#London
In welcher Stadt steht Big Ben?|London|Edinburgh|Cardiff|Dublin|Big Ben ist die Glocke im Uhrturm am Parlament in London.
Welcher Fluss fließt durch London?|The Thames|The Rhine|The Seine|The Danube|Die Themse heißt auf Englisch Thames.
Wie nennen die Londoner ihre U-Bahn?|The Tube|The Train|The Bus|The Metro|Die Londoner U-Bahn heißt Underground, meist sagt man the Tube.
#Wortschatz
Was heißt Verein auf Englisch?|club|class|crowd|court|Zum Beispiel: I'm in a football club.
Was bedeutet ticket auf Deutsch?|Fahrkarte oder Eintrittskarte|Tasche oder Koffer|Zeitung oder Heft|Haltestelle oder Bahnhof|Ein ticket brauchst du für den Bus, den Zug oder das Kino.
@7.1 Biologie
#Nährstoffe
Welche drei Hauptnährstoffe braucht der Mensch?|Kohlenhydrate, Fette und Eiweiße|Salz, Zucker und Wasser|Vitamine, Mineralien und Luft|Wasser, Fette und Salz|Diese drei Nährstoffe liefern Energie und Baustoffe für den Körper.
Welcher Nährstoff liefert pro Gramm die meiste Energie?|Fett|Eiweiß|Kohlenhydrate|Ballaststoffe|Fett hat etwa doppelt so viel Energie pro Gramm wie Kohlenhydrate.
Wofür braucht der Körper vor allem Eiweiße?|Als Baustoff für Zellen und Muskeln|Nur zum Wärmen im Winter|Nur für gute Laune|Zum Färben der Haare|Eiweiße sind wichtige Baustoffe, zum Beispiel für Muskeln und Haut.
Welches Lebensmittel enthält besonders viele Kohlenhydrate?|Nudeln|Butter|Quark|Gurke|Nudeln, Brot, Reis und Kartoffeln enthalten viel Stärke. Das ist ein Kohlenhydrat.
#Ernährung
Wofür sind Ballaststoffe wichtig?|Für eine gute Verdauung|Für starke Knochen|Für gutes Sehen|Für schnelles Wachstum der Haare|Ballaststoffe sorgen dafür, dass der Darm gut arbeitet.
Welches Lebensmittel enthält viel Vitamin C?|Paprika|Weißbrot|Butter|Nudeln|Paprika, Zitrusfrüchte und Kiwi haben viel Vitamin C.
#Verdauung
Wo beginnt die Verdauung?|Im Mund|Im Magen|Im Dünndarm|Im Dickdarm|Im Mund wird die Nahrung zerkaut und mit Speichel vermischt.
Was spaltet das Enzym im Speichel?|Stärke|Fett|Eiweiß|Wasser|Der Speichel enthält Amylase. Sie zerlegt Stärke. Darum schmeckt lange gekautes Brot süß.
Wie gelangt die Nahrung vom Mund in den Magen?|Durch die Speiseröhre|Durch die Luftröhre|Durch die Bronchien|Durch den Dickdarm|Muskeln der Speiseröhre schieben den Bissen nach unten.
Wozu dient die Salzsäure im Magen?|Sie tötet viele Krankheitserreger ab.|Sie macht das Essen salziger.|Sie baut Knochen auf.|Sie färbt das Blut rot.|Außerdem hilft die Säure bei der Eiweißverdauung.
Wo werden die meisten Nährstoffe ins Blut aufgenommen?|Im Dünndarm|Im Magen|Im Dickdarm|In der Speiseröhre|Der Dünndarm ist lang und hat eine riesige Oberfläche.
Wozu haben die Wände des Dünndarms viele kleine Zotten?|Um die Oberfläche zu vergrößern|Um Nahrung zu zerkleinern|Um Luft aufzunehmen|Um Geräusche zu machen|Eine große Oberfläche kann mehr Nährstoffe gleichzeitig aufnehmen.
Was ist eine wichtige Aufgabe des Dickdarms?|Er entzieht dem Nahrungsbrei Wasser.|Er zerkaut die Nahrung.|Er bildet Speichel.|Er pumpt das Blut.|Im Dickdarm wird der Brei eingedickt, bevor er ausgeschieden wird.
Was macht die Gallenflüssigkeit mit Fett?|Sie zerteilt es in feine Tröpfchen.|Sie macht es zu Zucker.|Sie färbt es grün.|Sie speichert es im Magen.|So können Enzyme das Fett besser angreifen. Die Galle kommt aus der Leber.
Welches Organ gibt viele Verdauungsenzyme in den Dünndarm ab?|Die Bauchspeicheldrüse|Die Lunge|Das Herz|Die Niere|Ihre Enzyme spalten Kohlenhydrate, Fette und Eiweiße.
#Enzyme
Was sind Enzyme?|Stoffe, die Reaktionen beschleunigen und dabei nicht verbraucht werden|Kleine Lebewesen im Darm|Eine Art von Vitaminen|Teile des Skeletts|Enzyme sind Biokatalysatoren. Sie helfen zum Beispiel beim Zerlegen der Nahrung.
Was bedeutet das Schlüssel-Schloss-Prinzip bei Enzymen?|Jedes Enzym passt nur zu einem bestimmten Stoff.|Enzyme schließen den Magen ab.|Enzyme öffnen alle Zellen.|Enzyme brauchen einen Schlüssel aus Eisen.|Wie ein Schlüssel nur in ein Schloss passt, passt ein Enzym nur zu einem Stoff.
Bei welcher Temperatur arbeiten unsere Verdauungsenzyme am besten?|Bei etwa 37 °C|Bei etwa 0 °C|Bei etwa 70 °C|Bei etwa 100 °C|Das ist unsere Körpertemperatur. Bei großer Hitze werden Enzyme zerstört.
In welche Bausteine wird Stärke bei der Verdauung zerlegt?|Traubenzucker|Aminosäuren|Fettsäuren|Salz|Stärke ist eine lange Kette aus Traubenzucker-Bausteinen.
In welche Bausteine werden Eiweiße zerlegt?|Aminosäuren|Traubenzucker|Glycerin|Stärke|Eiweiße bestehen aus vielen Aminosäuren.
In welche Bausteine werden Fette zerlegt?|Glycerin und Fettsäuren|Aminosäuren und Zucker|Stärke und Wasser|Salz und Säure|Diese kleinen Bausteine können dann ins Blut und in die Lymphe aufgenommen werden.
#Nachweis
Was weist man mit Iod-Kaliumiodid-Lösung nach?|Stärke|Fett|Eiweiß|Vitamin C|Ist Stärke da, färbt sich die Probe blauschwarz.
#Zellatmung
Was entsteht bei der Zellatmung aus Traubenzucker und Sauerstoff?|Kohlenstoffdioxid, Wasser und Energie|Stärke, Fett und Licht|Eiweiß und Sauerstoff|Salz und Wasserstoff|Die Zellen gewinnen so die Energie, die wir zum Leben brauchen.
Wo in der Zelle findet die Zellatmung statt?|In den Mitochondrien|Im Zellkern|In der Zellwand|In den Chloroplasten|Die Mitochondrien nennt man auch die Kraftwerke der Zelle.
Warum atmen wir beim Sport schneller?|Die Muskeln brauchen mehr Sauerstoff für die Zellatmung.|Die Lunge wird beim Sport kleiner.|Wir müssen mehr Wasser trinken.|Das Blut wird beim Sport kälter.|Mehr Bewegung braucht mehr Energie. Dafür brauchen die Zellen mehr Sauerstoff.
@7.1 Physik
#Energie
In welcher Einheit misst man Energie?|Joule|Ampere|Watt|Volt|Die Einheit der Energie heißt Joule, abgekürzt J.
Wie viele Joule sind 1 Kilojoule?|1000 J|100 J|10 J|1 000 000 J|Kilo bedeutet tausend, wie bei Kilogramm.
#Energieformen
Welche Energie hat ein fahrendes Fahrrad?|Bewegungsenergie|Spannenergie|Chemische Energie|Lichtenergie|Alles, was sich bewegt, hat Bewegungsenergie.
Welche Energie steckt in einer gespannten Feder?|Spannenergie|Bewegungsenergie|Thermische Energie|Elektrische Energie|Eine gespannte Feder kann die gespeicherte Energie wieder abgeben.
Welche Energie hat das Wasser in einem hoch gelegenen Stausee?|Höhenenergie|Chemische Energie|Lichtenergie|Spannenergie|Je höher etwas liegt, desto mehr Höhenenergie hat es.
Welche Energie ist in einer Batterie gespeichert?|Chemische Energie|Bewegungsenergie|Höhenenergie|Lichtenergie|In der Batterie wird chemische Energie in elektrische umgewandelt.
Welche Energie hat ein warmer Tee?|Thermische Energie|Spannenergie|Elektrische Energie|Höhenenergie|Thermische Energie nennt man im Alltag oft Wärme.
#Energieumwandlung
Was macht eine Solarzelle?|Sie wandelt Licht in elektrische Energie um.|Sie wandelt Wärme in Wind um.|Sie speichert Wasser.|Sie macht aus Strom Licht.|Solarzellen auf dem Dach liefern Strom, wenn die Sonne scheint.
Was passiert in einem Wasserkocher?|Elektrische Energie wird zu thermischer Energie.|Thermische Energie wird zu Strom.|Licht wird zu Bewegung.|Wasser wird zu Strom.|Der Strom erhitzt eine Heizspirale, und die erwärmt das Wasser.
Welche Energie nutzt ein Windrad?|Die Bewegungsenergie des Windes|Die Höhenenergie von Wasser|Die chemische Energie von Kohle|Die Lichtenergie der Sterne|Der Wind dreht die Flügel, ein Generator macht daraus elektrische Energie.
Was nutzt ein Wasserkraftwerk an einem Stausee?|Die Energie des herabfließenden Wassers|Die Wärme des Wassers|Das Licht im Wasser|Das Salz im Wasser|Höhenenergie wird zu Bewegungsenergie und dann zu elektrischer Energie.
#Energieübertragungskette
Welche Kette passt zum Fahrrad mit Dynamo-Licht?|Chemische Energie, Bewegungsenergie, elektrische Energie, Licht|Licht, Wärme, Bewegungsenergie, chemische Energie|Elektrische Energie, Höhenenergie, Licht|Wärme, Spannenergie, chemische Energie|Die Energie aus der Nahrung treibt die Beine an, der Dynamo macht Strom für die Lampe.
#Energieflussdiagramm
Was zeigt die Breite eines Pfeils in einem Energieflussdiagramm?|Wie viel Energie übertragen wird|Wie schnell sich etwas bewegt|Welche Farbe das Licht hat|Wie schwer das Gerät ist|Breite Pfeile bedeuten viel Energie, schmale Pfeile wenig.
#Energieerhaltung
Was sagt der Energieerhaltungssatz?|Energie geht nicht verloren, sie wird nur umgewandelt.|Energie wird bei jeder Nutzung vernichtet.|Energie entsteht von selbst aus dem Nichts.|Energie gibt es nur in Batterien.|Die Gesamtmenge der Energie bleibt immer gleich.
Was bedeutet im Alltag das Wort Energieverlust eigentlich?|Energie geht ungenutzt an die Umgebung, meist als Wärme.|Die Energie verschwindet für immer.|Die Energie wird zu Luft.|Die Energie wird zu Masse.|Die Energie ist noch da, aber wir können sie nicht mehr gut nutzen.
Womit vergleicht man Energie beim Kontomodell?|Mit Geld, das von Konto zu Konto fließt|Mit Wasser, das verdunstet|Mit Luft, die verschwindet|Mit Zeit, die vergeht|Geld wechselt nur das Konto. Die Summe bleibt gleich. So ist es auch bei Energie.
Ein Ball springt jedes Mal etwas weniger hoch. Wo bleibt die Energie?|Sie geht als Wärme an Ball, Boden und Luft.|Sie verschwindet einfach.|Sie wird im Ball für immer gespeichert.|Sie wird zu Licht.|Bei jedem Aufprall wird ein Teil der Energie zu thermischer Energie.
#Energie
In welche Richtung fließt thermische Energie von selbst?|Vom warmen zum kalten Körper|Vom kalten zum warmen Körper|Immer nach oben|Gar nicht, sie bleibt stehen|Darum wird heißer Tee in der Tasse mit der Zeit kühler.
#Energie in Nahrung
Wie viel Energie steckt ungefähr in 100 g Schokolade?|Etwa 2000 kJ|Etwa 2 J|Etwa 20 J|Etwa 2 Millionen kJ|Schokolade enthält viel Fett und Zucker und hat darum viel Energie.
Welches Lebensmittel hat pro 100 g die meiste Energie?|Erdnüsse|Gurke|Apfel|Tomate|Nüsse enthalten viel Fett. Gurken bestehen fast nur aus Wasser.
Wie viel Energie braucht ein Jugendlicher ungefähr am Tag?|Etwa 10 000 kJ|Etwa 10 kJ|Etwa 100 kJ|Etwa 10 Millionen kJ|Der genaue Bedarf hängt von Alter, Größe und Bewegung ab.
#Energie im Haushalt
Wofür wird in einem deutschen Haushalt die meiste Energie gebraucht?|Für die Heizung|Für das Handy|Für die Türklingel|Für den Toaster|Das Heizen der Räume braucht viel mehr Energie als die meisten Geräte.
Wie kann man im Haushalt leicht Energie sparen?|LED-Lampen statt Glühlampen benutzen|Den Kühlschrank offen lassen|Bei offenem Fenster heizen|Geräte immer auf Stand-by lassen|LED-Lampen geben weniger Energie als Wärme ab und brauchen daher viel weniger.
Was stimmt über Geräte im Stand-by-Betrieb?|Sie verbrauchen weiter Energie.|Sie brauchen gar keine Energie.|Sie erzeugen selbst Strom.|Sie laden das Stromnetz auf.|Auch im Stand-by fließt etwas Strom. Ganz ausschalten spart Energie.
#Energieumwandlung
Warum wird eine alte Glühlampe so heiß?|Ein großer Teil der Energie wird zu Wärme statt zu Licht.|Sie speichert die Sonnenwärme.|Sie wird von innen beheizt, damit sie hält.|Das Glas erzeugt selbst Wärme.|Glühlampen machen nur aus einem kleinen Teil der Energie Licht.
@7.1 Chemie
#Stoffeigenschaften
Bei welcher Temperatur siedet Wasser bei normalem Luftdruck?|100 °C|0 °C|50 °C|200 °C|Bei 100 °C wird flüssiges Wasser zu Wasserdampf.
Woran erkennt man einen Reinstoff?|Er hat eine feste Schmelz- und Siedetemperatur.|Er ist immer durchsichtig.|Er riecht immer gut.|Er ist immer flüssig.|Gemische schmelzen oder sieden dagegen oft in einem Temperaturbereich.
Welche Eigenschaft hilft NICHT, einen Stoff zu erkennen?|Die Größe des Stücks|Die Schmelztemperatur|Die Dichte|Die Löslichkeit in Wasser|Ein großes und ein kleines Stück Zucker sind derselbe Stoff.
Welche Stoffe leiten elektrischen Strom gut?|Metalle|Kunststoffe|Holz und Papier|Glas und Porzellan|Elektrische Leitfähigkeit ist eine typische Eigenschaft der Metalle.
Welcher Stoff löst sich gut in Wasser?|Kochsalz|Sand|Speiseöl|Kerzenwachs|Salz verschwindet im Wasser, Sand und Öl nicht.
#Dichte
Wie berechnet man die Dichte?|Masse geteilt durch Volumen|Volumen geteilt durch Masse|Masse mal Volumen|Masse plus Volumen|Die Dichte sagt, wie viel Masse in einem bestimmten Volumen steckt.
Welche Dichte hat Wasser ungefähr?|1 g/cm³|10 g/cm³|0,1 g/cm³|100 g/cm³|1 cm³ Wasser wiegt etwa 1 g.
Ein Würfel wiegt 20 g und hat ein Volumen von 10 cm³. Wie groß ist seine Dichte?|2 g/cm³|200 g/cm³|0,5 g/cm³|30 g/cm³|20 g geteilt durch 10 cm³ ergibt 2 g/cm³.
Warum schwimmt Holz meistens auf Wasser?|Seine Dichte ist kleiner als die von Wasser.|Es ist immer leichter als 1 kg.|Holz stößt Wasser ab wie ein Magnet.|Seine Dichte ist größer als die von Wasser.|Stoffe mit geringerer Dichte als Wasser schwimmen oben.
#Nachweisreaktionen
Welches Gas weist man mit der Glimmspanprobe nach?|Sauerstoff|Kohlenstoffdioxid|Wasserstoff|Stickstoff|Ein glimmender Holzspan flammt in Sauerstoff hell auf.
Welches Gas macht Kalkwasser trüb?|Kohlenstoffdioxid|Sauerstoff|Wasserstoff|Helium|Kalkwasser wird milchig trüb, wenn Kohlenstoffdioxid hineinkommt.
Was weist man mit Watesmo-Papier nach?|Wasser|Sauerstoff|Kohlenstoffdioxid|Zucker|Watesmo-Papier färbt sich blau, wenn es mit Wasser in Kontakt kommt.
Weißes Kupfersulfat wird blau. Was ist hinzugekommen?|Wasser|Sauerstoff|Salz|Kohlenstoffdioxid|Wasserfreies Kupfersulfat ist weiß und wird mit Wasser blau.
#Sicherheit
Was trägt man beim Experimentieren im Chemieraum immer?|Eine Schutzbrille|Eine Sonnenbrille|Einen Fahrradhelm|Handschuhe aus Wolle|Die Schutzbrille schützt die Augen vor Spritzern.
Was macht man mit langen Haaren beim Experimentieren?|Man bindet sie zusammen.|Man lässt sie offen.|Man macht sie nass.|Man steckt sie in den Kragen.|Offene Haare können in die Flamme des Brenners geraten.
Darf man im Chemieraum essen und trinken?|Nein, niemals|Ja, aber nur Wasser|Ja, in der Pause am Tisch|Nur wenn der Lehrer weg ist|Chemikalien könnten an Essen oder Händen kleben und in den Mund gelangen.
Worauf muss man beim Erhitzen im Reagenzglas achten?|Die Öffnung nie auf Menschen richten|Das Glas ganz voll machen|Das Glas mit einem Stopfen fest verschließen|Direkt von oben hineinschauen|Heiße Flüssigkeit kann plötzlich herausspritzen.
Was bedeutet das Gefahrensymbol mit der Flamme?|Entzündbar|Giftig|Ätzend|Umweltgefährlich|Stoffe mit diesem Zeichen können leicht brennen.
#Protokoll
Was gehört in die Beobachtung eines Versuchsprotokolls?|Nur das, was man sieht, hört oder riecht|Die Erklärung, warum es passiert|Die eigene Vermutung vor dem Versuch|Die Liste der Geräte|Die Erklärung kommt erst danach in die Auswertung.
Welche Reihenfolge passt zu einem Versuchsprotokoll?|Frage, Material, Durchführung, Beobachtung, Auswertung|Auswertung, Frage, Beobachtung, Material|Beobachtung, Material, Frage, Durchführung|Material, Auswertung, Frage, Beobachtung|So kann jeder den Versuch verstehen und nachmachen.
#Gasbrenner
Welche Flamme des Gasbrenners ist am heißesten?|Die rauschende blaue Flamme|Die leuchtende gelbe Flamme|Die kleine rote Flamme|Alle Flammen sind gleich heiß|Mit viel Luftzufuhr verbrennt das Gas vollständig und die Flamme wird sehr heiß.
@7.1 Erdkunde
#Jahreszeiten
Warum gibt es Jahreszeiten?|Die Erdachse ist geneigt, während die Erde um die Sonne kreist.|Die Erde ist im Sommer viel näher an der Sonne.|Die Sonne wird im Winter kleiner.|Der Mond verdeckt im Winter die Sonne.|Durch die schräge Achse treffen die Sonnenstrahlen je nach Jahreszeit steiler oder flacher auf.
Um wie viel Grad ist die Erdachse ungefähr geneigt?|Etwa 23,5 Grad|Etwa 5 Grad|Etwa 45 Grad|Etwa 90 Grad|Diese Schrägstellung sorgt für die Jahreszeiten.
Bei uns ist Sommer. Welche Jahreszeit ist dann in Australien?|Winter|Auch Sommer|Frühling|Es gibt dort keine Jahreszeiten|Auf der Südhalbkugel sind die Jahreszeiten genau umgekehrt.
Über welchem Breitenkreis steht die Sonne am 21. Juni mittags senkrecht?|Über dem nördlichen Wendekreis|Über dem Äquator|Über dem südlichen Wendekreis|Über dem Nordpol|Dann ist auf der Nordhalbkugel Sommeranfang.
Was ist der Polartag?|Die Sonne geht tagelang nicht unter.|Die Sonne geht tagelang nicht auf.|Es schneit den ganzen Tag.|Ein Feiertag am Nordpol|Im Sommer bleibt die Sonne nahe den Polen rund um die Uhr am Himmel.
#Tageszeitenklima
Wie lang sind die Tage am Äquator ungefähr?|Das ganze Jahr etwa 12 Stunden|Im Sommer 20 Stunden|Im Winter nur 4 Stunden|Immer 24 Stunden|Am Äquator ändern sich Tag und Nacht übers Jahr kaum.
Was bedeutet Tageszeitenklima?|Zwischen Tag und Nacht schwankt die Temperatur stärker als übers Jahr.|Es gibt vier deutliche Jahreszeiten.|Es ist immer gleich kalt.|Es regnet nur nachts.|Das gibt es in den Tropen. Dort ist es das ganze Jahr ähnlich warm.
#Klima
Was ist der Unterschied zwischen Wetter und Klima?|Klima ist der Durchschnitt des Wetters über viele Jahre.|Klima ist das Wetter von heute.|Wetter dauert viele Jahre.|Es gibt keinen Unterschied.|Für das Klima schaut man meist auf 30 Jahre Wetterdaten.
#Luftdruck
Welches Wetter bringt ein Hochdruckgebiet meistens?|Sonniges, trockenes Wetter|Starken Regen|Dichte Wolken und Sturm|Gewitter jeden Tag|Im Hoch sinkt die Luft ab. Dabei lösen sich Wolken auf.
Was passiert mit der Luft in einem Tiefdruckgebiet?|Sie steigt auf, es bilden sich Wolken.|Sie sinkt ab und wird trocken.|Sie bleibt völlig still.|Sie wird zu Eis.|Aufsteigende Luft kühlt ab. Dann entstehen Wolken und oft Regen.
In welche Richtung weht der Wind?|Vom Hoch zum Tief|Vom Tief zum Hoch|Immer von Norden nach Süden|Immer von Osten nach Westen|Die Luft strömt dorthin, wo der Luftdruck niedriger ist.
Was macht warme Luft?|Sie steigt auf.|Sie sinkt zu Boden.|Sie bleibt immer liegen.|Sie wird schwerer als kalte Luft.|Warme Luft ist leichter als kalte und steigt deshalb nach oben.
#Atmosphärische Zirkulation
Was ist die innertropische Konvergenzzone (ITC)?|Ein Gebiet nahe dem Äquator, wo Passate zusammentreffen und Luft aufsteigt|Ein Hochdruckgebiet über den Polen|Eine Wüste in Afrika|Ein kalter Meeresstrom|Dort steigt feuchte, warme Luft auf. Es gibt starke Regenfälle.
Wohin wehen die Passatwinde?|In Richtung Äquator|In Richtung der Pole|Immer nach Westen in die Wüste|Nur über Europa|Die Passate wehen aus den Subtropen zur Äquatorregion.
#Seeklima und Landklima
Was ist typisch für Seeklima?|Milde Winter und kühle Sommer|Eiskalte Winter und heiße Sommer|Gar kein Regen|Immer über 30 °C|Das Meer speichert Wärme und gleicht die Temperaturen aus.
Was ist typisch für Landklima?|Große Unterschiede zwischen Sommer und Winter|Immer gleiche Temperaturen|Sehr milde Winter|Jeden Tag Regen|Fern vom Meer sind die Winter sehr kalt und die Sommer heiß.
Welche Stadt hat ein ausgeprägtes Landklima?|Jakutsk in Sibirien|London|Dublin|Bergen in Norwegen|Jakutsk liegt sehr weit vom Meer entfernt. Die Winter sind extrem kalt.
Warum ist es in Westeuropa milder als in gleicher Breite in Kanada?|Wegen des warmen Golfstroms|Wegen der Alpen|Wegen der vielen Städte|Weil Europa näher an der Sonne liegt|Der Golfstrom bringt warmes Wasser aus dem Süden bis vor Europa.
#Klimazonen
In welcher Klimazone liegt Deutschland?|In der gemäßigten Zone|In den Tropen|In der Polarzone|In den Subtropen|In der gemäßigten Zone gibt es vier Jahreszeiten.
Welche Klimazone liegt rund um den Äquator?|Die Tropen|Die gemäßigte Zone|Die Polarzone|Die Subpolarzone|In den Tropen ist es das ganze Jahr warm.
Was passiert mit der Temperatur, wenn man in den Bergen höher steigt?|Sie sinkt.|Sie steigt.|Sie bleibt gleich.|Sie springt hin und her.|Darum liegt auf hohen Bergen sogar in den Tropen Schnee.
#Klimadiagramme
Was zeigt in einem Klimadiagramm meistens die rote Linie?|Die Temperatur|Den Niederschlag|Die Windstärke|Die Sonnenstunden|Die rote Kurve zeigt die Monatsmittel der Temperatur.
Was zeigen in einem Klimadiagramm meistens die blauen Säulen?|Den Niederschlag|Die Temperatur|Die Höhe über dem Meer|Die Anzahl der Einwohner|Die blauen Säulen zeigen, wie viel Regen im Monat fällt.
Was bedeutet humid?|Feucht, es fällt mehr Niederschlag als verdunsten kann|Trocken, es regnet kaum|Kalt, es gibt immer Frost|Windig, es stürmt oft|Das Gegenteil von humid ist arid, also trocken.
Was bedeutet arid?|Trocken|Feucht|Eiskalt|Sehr windig|In ariden Monaten verdunstet mehr Wasser, als Regen fällt.
@7.1 Geschichte
#Dreißigjähriger Krieg
Von wann bis wann dauerte der Dreißigjährige Krieg?|1618 bis 1648|1517 bis 1547|1789 bis 1819|1914 bis 1944|Wie der Name sagt, dauerte er 30 Jahre.
Welches Ereignis gilt als Auslöser des Dreißigjährigen Krieges?|Der Prager Fenstersturz|Der Sturm auf die Bastille|Die Boston Tea Party|Die Entdeckung Amerikas|1618 warfen protestantische Adlige in Prag kaiserliche Beamte aus dem Fenster.
Welche Glaubensgruppen standen sich im Dreißigjährigen Krieg zunächst gegenüber?|Katholiken und Protestanten|Christen und Muslime|Juden und Christen|Römer und Germanen|Es ging um Glauben, aber auch um Macht zwischen Fürsten und Kaiser.
Mit welchem Frieden endete der Dreißigjährige Krieg?|Dem Westfälischen Frieden|Dem Frieden von Versailles|Dem Wiener Kongress|Dem Augsburger Religionsfrieden|Er wurde 1648 in Münster und Osnabrück geschlossen. Osnabrück liegt in Niedersachsen.
Welche Folge hatte der Dreißigjährige Krieg für Deutschland?|Viele Gebiete waren verwüstet und die Bevölkerung stark geschrumpft.|Deutschland wurde reicher als je zuvor.|Es gab danach keine Fürsten mehr.|Alle Menschen wurden katholisch.|Krieg, Hunger und Seuchen kosteten Millionen Menschen das Leben.
Was waren Söldner?|Soldaten, die für Geld kämpften|Bauern, die Salz verkauften|Mönche, die Bücher schrieben|Ritter, die nur Turniere ritten|Söldner kämpften für den, der sie bezahlte, und plünderten oft Dörfer.
Wer war ein berühmter Feldherr des Kaisers im Dreißigjährigen Krieg?|Albrecht von Wallenstein|Napoleon Bonaparte|Otto von Bismarck|Karl der Große|Wallenstein stellte für den Kaiser ein riesiges Söldnerheer auf.
Welcher schwedische König griff auf protestantischer Seite in den Krieg ein?|Gustav II. Adolf|Ludwig XIV.|Friedrich II.|Heinrich VIII.|Er fiel 1632 in der Schlacht bei Lützen.
#Absolutismus
Was bedeutet Absolutismus?|Ein Herrscher regiert allein und ohne Kontrolle.|Das Volk wählt die Regierung.|Ein Parlament hat die ganze Macht.|Die Kirche regiert das Land.|Der absolute Herrscher stand über den Gesetzen.
Welchen Beinamen hatte der französische König Ludwig XIV.?|Sonnenkönig|Mondkönig|Löwenherz|Der Große Kurfürst|Wie die Sonne sollte sich alles um ihn drehen.
Welches prächtige Schloss ließ Ludwig XIV. bauen?|Versailles|Neuschwanstein|Sanssouci|Buckingham Palace|Versailles liegt bei Paris und war Vorbild für viele Schlösser in Europa.
Welcher berühmte Satz wird Ludwig XIV. zugeschrieben?|Der Staat bin ich.|Ich bin ein Berliner.|Wissen ist Macht.|Ich denke, also bin ich.|Auf Französisch: L'État, c'est moi. Der Satz zeigt den absoluten Machtanspruch.
Was bedeutet Gottesgnadentum?|Der König sah seine Macht als von Gott gegeben an.|Der König wurde vom Volk gewählt.|Gott regierte direkt das Land.|Der Papst war der König.|Darum glaubte der König, er müsse sich nur vor Gott verantworten.
Was ist ein stehendes Heer?|Eine Armee, die auch im Frieden besteht|Soldaten, die nie sitzen dürfen|Eine Armee nur für einen Krieg|Eine Gruppe von Wachleuten am Tor|Absolute Herrscher hielten ständig Soldaten bereit, um ihre Macht zu sichern.
Welches Ziel hatte der Merkantilismus?|Viele Waren ausführen und wenig einführen|Alle Fabriken schließen|Steuern ganz abschaffen|Nur noch Landwirtschaft betreiben|So sollte viel Geld in die Staatskasse des Königs fließen.
Was war eine Manufaktur?|Ein Großbetrieb mit Handarbeit und Arbeitsteilung|Eine moderne Fabrik mit Robotern|Ein Bauernhof mit Kühen|Eine Kirche im Dorf|Viele Arbeiter machten jeweils nur einen Arbeitsschritt.
Welche drei Stände gab es im Frankreich des Absolutismus?|Geistlichkeit, Adel und Dritter Stand|Kaiser, König und Fürst|Arbeiter, Lehrer und Ärzte|Kinder, Eltern und Großeltern|Der Dritte Stand umfasste Bauern und Bürger, also fast alle Menschen.
Was war das Lever am Hof von Versailles?|Das feierliche Aufstehen des Königs am Morgen|Ein großes Ritterturnier|Ein Kartenspiel der Bauern|Eine Steuer auf Brot|Adlige durften zusehen. Das war eine große Ehre.
#Frühe Neuzeit
Wann beginnt ungefähr die Frühe Neuzeit?|Um 1500|Um 500|Um 1000|Um 1900|Ereignisse wie die Entdeckung Amerikas und die Reformation markieren den Beginn.
#Aufklärung
Worauf setzten die Denker der Aufklärung besonders?|Auf die Vernunft|Auf blinden Gehorsam|Auf Aberglauben|Auf Gewalt|Die Menschen sollten selbst nachdenken und nicht alles glauben.
Welcher Philosoph forderte, Mut zu haben, sich des eigenen Verstandes zu bedienen?|Immanuel Kant|Ludwig XIV.|Martin Luther|Karl der Große|Kant erklärte so 1784, was Aufklärung bedeutet.
Welche Idee stammt von Montesquieu?|Die Gewaltenteilung|Der Sonnenkönig|Das stehende Heer|Der Merkantilismus|Die Macht im Staat sollte aufgeteilt werden, damit niemand zu mächtig wird.
Wie heißen die drei Gewalten in der Gewaltenteilung?|Gesetzgebung, Ausführung und Rechtsprechung|Kaiser, König und Papst|Adel, Klerus und Bürger|Heer, Polizei und Feuerwehr|Fachwörter: Legislative, Exekutive und Judikative.
Was forderten viele Aufklärer?|Gleiche Rechte und Toleranz für alle Menschen|Mehr Macht für den König|Abschaffung aller Schulen|Verbot von Büchern|Sie meinten, alle Menschen hätten von Natur aus Rechte.
Welcher König nannte sich selbst den ersten Diener des Staates?|Friedrich II. von Preußen|Ludwig XIV. von Frankreich|Gustav II. Adolf von Schweden|Heinrich VIII. von England|Er gilt als Beispiel für den aufgeklärten Absolutismus.
@7.2 Mathematik
#Prozentrechnung
Wie viel sind 20 % von 150?|30|20|75|15|10 % von 150 sind 15. 20 % sind doppelt so viel, also 30.
Wie viel Prozent sind 15 von 60?|25 %|15 %|40 %|4 %|15 : 60 = 0,25. Das sind 25 %, also ein Viertel.
10 % sind 8 €. Wie groß ist der Grundwert?|80 €|0,80 €|18 €|800 €|10 % sind ein Zehntel. Also ist das Ganze zehnmal so groß: 80 €.
Eine Jacke kostet 40 €. Sie wird um 25 % billiger. Was kostet sie jetzt?|30 €|15 €|35 €|10 €|25 % von 40 € sind 10 €. 40 € − 10 € = 30 €.
Was bedeutet das Wort Prozent?|Von Hundert|Von Tausend|Von Zehn|Pro Stück|Prozent kommt aus dem Lateinischen und heißt so viel wie von hundert.
30 % von 200 € sind 60 €. Wie heißen die 60 €?|Prozentwert|Grundwert|Prozentsatz|Zinssatz|Der Grundwert ist das Ganze (200 €), der Prozentsatz 30 %, der Anteil 60 € ist der Prozentwert.
Wie viel ist 1 % von 3000?|30|300|3|0,3|1 % ist ein Hundertstel: 3000 : 100 = 30.
#Zinsrechnung
500 € liegen ein Jahr lang mit 2 % Zinsen auf der Bank. Wie viele Zinsen gibt es?|10 €|100 €|1 €|25 €|1 % von 500 € sind 5 €. 2 % sind 10 €.
#Wahrscheinlichkeit
Wie groß ist die Wahrscheinlichkeit, mit einem normalen Würfel eine 6 zu werfen?|1/6|1/2|1/3|6|Der Würfel hat 6 gleich wahrscheinliche Seiten. Eine davon ist die 6.
Wie groß ist die Wahrscheinlichkeit, mit einem Würfel eine gerade Zahl zu werfen?|1/2|1/6|1/3|2/3|Die Zahlen 2, 4 und 6 sind gerade. Das sind 3 von 6, also die Hälfte.
Du wirfst eine Münze. Wie wahrscheinlich ist Kopf?|1/2|1/4|1/3|1|Die Münze hat zwei Seiten, die gleich wahrscheinlich sind.
Wie wahrscheinlich ist es, mit einem Würfel keine 6 zu werfen?|5/6|1/6|1/5|6/5|Das ist das Gegenereignis: 1 − 1/6 = 5/6.
Zwischen welchen Werten liegt eine Wahrscheinlichkeit immer?|Zwischen 0 und 1|Zwischen −1 und 1|Zwischen 0 und 10|Zwischen 1 und 100|0 heißt unmöglich, 1 heißt sicher. Dazwischen liegt alles andere.
Was sagt das Gesetz der großen Zahlen?|Bei vielen Versuchen nähert sich die relative Häufigkeit der Wahrscheinlichkeit.|Große Zahlen werden beim Würfeln öfter geworfen.|Nach vielen Würfen kommt die 6 immer seltener.|Bei vielen Versuchen wird jedes Ergebnis sicher.|Je öfter man würfelt, desto näher liegt der Anteil der Sechsen bei 1/6.
Bei 20 Würfen kommt 5-mal eine Sechs. Wie groß ist die relative Häufigkeit?|0,25|5|0,2|0,5|Relative Häufigkeit = Anzahl durch alle Versuche: 5 : 20 = 0,25.
In einer Tüte sind 3 rote und 7 blaue Kugeln. Wie wahrscheinlich ziehst du blind eine rote?|3/10|3/7|7/10|1/3|Es sind 10 Kugeln insgesamt, davon 3 rote.
Wie wahrscheinlich ist es, mit einem Würfel eine 1 oder eine 2 zu werfen?|1/3|1/36|1/6|1/2|Die Wahrscheinlichkeiten werden addiert: 1/6 + 1/6 = 2/6 = 1/3.
#Termumformungen
Fasse zusammen: 3x + 5x|8x|8x²|15x|8|Gleiche Variablen kann man addieren: 3 + 5 = 8, also 8x.
Multipliziere aus: 4(a + 3)|4a + 12|4a + 3|7a|a + 12|Jeder Summand in der Klammer wird mit 4 multipliziert.
Klammere aus: 6x + 9|3(2x + 3)|6(x + 9)|3(2x + 9)|9(6x + 1)|Beide Zahlen sind durch 3 teilbar: 6x = 3 · 2x und 9 = 3 · 3.
Vereinfache: 2a · 3b|6ab|5ab|6a + b|5a + b|Zahlen werden multipliziert (2 · 3 = 6), die Variablen bleiben stehen.
#Binomische Formeln
Was ergibt (a + b)²?|a² + 2ab + b²|a² + b²|a² + ab + b²|2a + 2b|Das ist die erste binomische Formel. Das 2ab wird oft vergessen.
Was ergibt (x − 3)²?|x² − 6x + 9|x² − 9|x² + 9|x² − 3x + 9|Zweite binomische Formel: x² − 2 · 3 · x + 3².
Was ergibt (a + b)(a − b)?|a² − b²|a² + b²|a² − 2ab + b²|2a − 2b|Das ist die dritte binomische Formel. Die mittleren Teile heben sich auf.
#Lineare Gleichungen
Löse: 2x + 4 = 10|x = 3|x = 7|x = 2|x = 12|Erst minus 4 rechnen: 2x = 6. Dann durch 2: x = 3.
Löse: 5x − 3 = 2x + 9|x = 4|x = 2|x = 6|x = 3|Minus 2x und plus 3 ergibt 3x = 12. Also x = 4.
#Verhältnisgleichungen
Löse: x : 4 = 6 : 8|x = 3|x = 12|x = 2|x = 4|6 : 8 ist dasselbe wie 3 : 4. Also ist x = 3.
@7.2 Deutsch
#Jugendbuch
Was ist eine Ganzschrift?|Ein ganzes Buch, das man vollständig liest|Ein Text in Schönschrift|Ein kurzer Auszug aus einem Buch|Eine Sammlung von Gedichten|Im Deutschunterricht liest man oft ein Jugendbuch ganz. Das nennt man Ganzschrift.
#Erzählperspektive
Woran erkennst du einen Ich-Erzähler?|Er erzählt in der Ich-Form als Figur der Geschichte.|Er weiß immer alles über alle Figuren.|Er erzählt nur in der Er-Form.|Er kommt in der Geschichte nie vor.|Der Ich-Erzähler ist selbst eine Figur und erzählt aus seiner Sicht.
Wie nennt man einen Erzähler, der in die Gedanken aller Figuren sehen kann?|Auktorialer Erzähler|Ich-Erzähler|Personaler Erzähler|Innerer Monolog|Der auktoriale Erzähler weiß alles und kommentiert oft auch.
Was ist typisch für einen personalen Erzähler?|Er erzählt in der Er-Form aus der Sicht einer Figur.|Er erzählt in der Ich-Form.|Er weiß, was alle Figuren denken.|Er spricht den Leser oft direkt an.|Der personale Erzähler bleibt nah bei einer Figur, nutzt aber „er“ oder „sie“.
Ist der Erzähler einer Geschichte dasselbe wie der Autor?|Nein, der Erzähler ist eine erfundene Stimme.|Ja, das ist immer dieselbe Person.|Nur wenn das Buch dick ist.|Ja, aber nur bei Märchen.|Der Autor schreibt das Buch. Den Erzähler hat er sich ausgedacht.
#Innerer Monolog
Was ist ein innerer Monolog?|Die Gedanken einer Figur in der Ich-Form|Ein Gespräch zwischen zwei Figuren|Ein Bericht über das Wetter|Die Zusammenfassung des Buches|Im inneren Monolog liest man direkt, was eine Figur denkt, meist im Präsens.
#Handlung
Was gehört zur inneren Handlung?|Gefühle und Gedanken einer Figur|Der Ort der Geschichte|Das Wetter draußen|Die genaue Uhrzeit|Die innere Handlung zeigt, was in einer Figur vorgeht.
Was ist die äußere Handlung?|Das, was man von außen sehen und hören kann|Nur die Träume einer Figur|Die Meinung des Lesers|Die Gefühle einer Figur|Zur äußeren Handlung gehört, was passiert: wer wohin geht, was gesagt wird.
#Inhaltsangabe
In welcher Zeitform schreibt man eine Inhaltsangabe?|Präsens|Präteritum|Perfekt|Futur I|Inhaltsangaben stehen immer im Präsens.
Was darf in einer Inhaltsangabe nicht vorkommen?|Wörtliche Rede|Das Präsens|Der Titel des Textes|Die wichtigsten Figuren|Was Figuren sagen, gibt man in indirekter Rede oder eigenen Worten wieder.
Was gehört in die Einleitung einer Inhaltsangabe?|Titel, Autor, Textart und Thema|Das spannende Ende|Die eigene Lieblingsstelle|Eine lustige Überschrift|Die Einleitung sagt kurz, um welchen Text es geht und worum es darin geht.
Wie ist der Stil einer Inhaltsangabe?|Sachlich und knapp|Spannend und ausgeschmückt|Witzig und übertrieben|Gefühlvoll mit Ausrufen|Die Inhaltsangabe informiert nur. Sie will keine Spannung erzeugen.
#Konjunktiv I
Welcher Modus wird für die indirekte Rede benutzt?|Konjunktiv I|Imperativ|Indikativ Präteritum|Futur II|Mit dem Konjunktiv I zeigt man: Das hat jemand anderes gesagt.
Er sagt: „Ich komme morgen.“ Wie lautet das in indirekter Rede?|Er sagt, er komme morgen.|Er sagt, ich komme morgen.|Er sagt, er kam morgen.|Er sagt, er kommt gestern.|Das Pronomen wird angepasst und das Verb steht im Konjunktiv I: komme.
Wie heißt der Konjunktiv I von „sein“ in der Form „er“?|er sei|er wäre|er ist|er sein|„Er sei“ ist Konjunktiv I. „Er wäre“ ist Konjunktiv II.
Wie heißt der Konjunktiv I von „haben“ in der Form „sie“ (Einzahl)?|sie habe|sie hätte|sie hat|sie haben|„Sie habe“ ist Konjunktiv I. „Sie hätte“ wäre Konjunktiv II.
Was nimmt man, wenn der Konjunktiv I genauso aussieht wie der Indikativ?|Den Konjunktiv II als Ersatz|Den Imperativ|Das Futur II|Die wörtliche Rede|Beispiel: Sie sagen, sie hätten Hunger. „Haben“ wäre nicht eindeutig.
#Aktiv und Passiv
Welcher Satz steht im Passiv?|Das Fenster wird geöffnet.|Tom öffnet das Fenster.|Das Fenster ist offen.|Öffne das Fenster!|Passiv bildet man mit „werden“ und dem Partizip II: wird geöffnet.
Wie bildet man das Passiv?|Mit werden und dem Partizip II|Mit haben und dem Infinitiv|Mit sein und dem Präsens|Nur mit einem Modalverb|Zum Beispiel: Der Kuchen wird gebacken.
„Der Hund beißt den Briefträger.“ Wie heißt der Satz im Passiv?|Der Briefträger wird vom Hund gebissen.|Der Hund wird vom Briefträger gebissen.|Der Briefträger beißt den Hund.|Der Hund hat den Briefträger gebissen.|Im Passiv wird das Objekt zum Subjekt. Wer etwas tut, steht mit „von“ dabei.
Wann benutzt man oft das Passiv?|Wenn die Handlung wichtiger ist als die handelnde Person|Wenn man jemandem einen Befehl gibt|Wenn man eine Frage stellt|Wenn man über die Zukunft redet|Beispiel: Die Straße wird repariert. Wer genau repariert, ist nicht so wichtig.
#Satzglieder
Mit welcher Frage findest du das Subjekt?|Wer oder was?|Wen oder was?|Wem?|Wessen?|Das Subjekt steht im Nominativ und antwortet auf „wer oder was“.
Mit welcher Frage findest du das Akkusativobjekt?|Wen oder was?|Wer oder was?|Wem?|Wo?|Beispiel: Paul liest ein Buch. Wen oder was liest Paul? Ein Buch.
Mit welcher Frage findest du das Dativobjekt?|Wem?|Wen oder was?|Wer oder was?|Wann?|Beispiel: Ich helfe meiner Oma. Wem helfe ich? Meiner Oma.
Wozu dient die Umstellprobe?|Um Satzglieder zu erkennen|Um Fehler zu zählen|Um Reime zu finden|Um die Zeitform zu ändern|Wörter, die beim Umstellen zusammenbleiben, bilden ein Satzglied.
#Attribut
Welches Wort ist in „Das rote Auto parkt“ ein Attribut?|rote|Das|Auto|parkt|„Rote“ beschreibt das Auto näher. Es ist ein Attribut.
Was stimmt über das Attribut?|Es ist ein Teil eines Satzglieds.|Es ist immer das Prädikat.|Es steht immer allein am Satzanfang.|Es ist ein eigenes Satzglied.|Beim Umstellen bleibt das Attribut immer bei seinem Bezugswort.
@7.2 Englisch
#Going to
Look at those dark clouds! It ___ rain.|is going to|rained|has rained|rain|Wenn man etwas schon kommen sieht, nimmt man going to.
#Will-future
I think it ___ be sunny tomorrow.|will|was|is going|did|Bei Vermutungen mit I think nimmt man oft das will-future.
#Going to
We ___ visit Grandma next weekend. We have already bought the tickets.|are going to|were|have|did|Für feste Pläne und Absichten benutzt man going to.
#Will-future
Wie heißt die Kurzform von will not?|won't|willn't|wont't|wan't|Will not wird zu won't, zum Beispiel: I won't be late.
#If-clauses
If it rains, we ___ at home.|will stay|stayed|would stay|stays|Typ 1: im if-Satz simple present, im Hauptsatz will-future.
Welche Zeitform steht im if-Satz bei Typ 1?|Simple present|Will-future|Simple past|Present perfect|Im if-Teil steht nie will, sondern das simple present.
If you ___ hard, you will pass the test.|study|will study|studied|studying|Im if-Satz steht das simple present: If you study …
Wann setzt man bei einem if-Satz ein Komma?|Wenn der if-Satz am Anfang steht|Wenn der if-Satz am Ende steht|Nie, im Englischen gibt es kein Komma|Immer nach dem Wort if|If it rains, we stay inside. Aber: We stay inside if it rains.
#Relativsätze
Welches Relativpronomen benutzt man für Personen?|who|which|what|where|Who steht für Menschen. Which steht für Dinge und Tiere.
Welches Relativpronomen benutzt man für Dinge?|which|who|whose|when|The bike which I bought is red.
That's the boy ___ won the race.|who|which|what|whom|Es geht um eine Person, die das Subjekt im Relativsatz ist: who.
Wofür kann man that als Relativpronomen benutzen?|Für Personen und Dinge|Nur für Personen|Nur für Orte|Nur für Zeitangaben|That geht in notwendigen Relativsätzen für Menschen und Dinge.
#Contact clauses
In welchem Satz kann man das Relativpronomen weglassen?|The book that I read was great.|The girl who lives next door is nice.|The dog which barks is ours.|The man who called is my uncle.|Weglassen geht nur, wenn das Pronomen Objekt ist. Das nennt man contact clause.
#Modalverben
Welche Ersatzform hat must?|have to|be able to|be allowed to|used to|Must hat keine Vergangenheit. Man sagt dann had to.
Welche Ersatzform hat can?|be able to|have to|must to|need to|Für die Zukunft sagt man zum Beispiel: I will be able to swim.
Yesterday I ___ help my dad in the garden.|had to|must|musted|have to|Must gibt es nicht in der Vergangenheit. Darum: had to.
Was bedeutet „You mustn't run here“?|Du darfst hier nicht rennen.|Du musst hier nicht rennen.|Du musst hier rennen.|Du kannst hier rennen.|Mustn't ist ein Verbot. Achtung: Es heißt nicht „muss nicht“.
Was bedeutet „You don't have to come“?|Du musst nicht kommen.|Du darfst nicht kommen.|Du sollst sofort kommen.|Du kannst nicht kommen.|Don't have to heißt: Es ist nicht nötig. Du darfst aber, wenn du willst.
Next year I ___ swim one kilometre.|will be able to|can|was able to|am able|Can hat keine Zukunftsform. Man nimmt will be able to.
#Schottland und Wales
In welchem Land liegt der See Loch Ness?|Schottland|Wales|England|Irland|Loch Ness liegt in den schottischen Highlands. Dort soll Nessie wohnen.
Welche Sprache spricht man in Wales neben Englisch?|Walisisch|Französisch|Niederländisch|Norwegisch|Walisisch heißt auf Englisch Welsh. Viele Schilder in Wales sind zweisprachig.
Aus welchem Land stammt der Kilt, der karierte Rock für Männer?|Schottland|Wales|England|Kanada|Der Kilt gehört zur traditionellen Kleidung in Schottland.
#Reisen
Was heißt Jugendherberge auf Englisch?|youth hostel|youth hotel|young house|kids camp|In einem youth hostel übernachten oft Schulklassen auf Reisen.
Was bedeutet sightseeing?|Sehenswürdigkeiten besichtigen|Gut sehen können|Eine Brille kaufen|Fernsehen schauen|Beim sightseeing schaut man sich berühmte Orte an.
@7.2 Biologie
#Atmung
Welchen Weg nimmt die Luft beim Einatmen?|Nase, Rachen, Luftröhre, Bronchien, Lungenbläschen|Mund, Speiseröhre, Magen, Lunge|Nase, Speiseröhre, Herz, Lunge|Rachen, Magen, Bronchien, Herz|Die Luft gelangt über die Luftröhre und die Bronchien bis in die Lungenbläschen.
Wo findet der Gasaustausch in der Lunge statt?|In den Lungenbläschen|In der Luftröhre|Im Kehlkopf|In der Nase|Die Lungenbläschen sind von feinen Blutgefäßen umgeben.
Welches Gas nimmt das Blut in der Lunge auf?|Sauerstoff|Kohlenstoffdioxid|Stickstoff|Wasserstoff|Der Sauerstoff wird dann mit dem Blut zu allen Zellen gebracht.
Welches Gas geben wir beim Ausatmen verstärkt ab?|Kohlenstoffdioxid|Sauerstoff|Helium|Wasserstoff|Kohlenstoffdioxid entsteht bei der Zellatmung und wird ausgeatmet.
Was macht das Zwerchfell beim Einatmen?|Es zieht sich zusammen und senkt sich.|Es wölbt sich weit nach oben.|Es bleibt ganz locker liegen.|Es drückt die Lunge zusammen.|So wird der Brustraum größer und Luft strömt in die Lunge.
Warum ist es besser, durch die Nase einzuatmen?|Die Luft wird gereinigt, angefeuchtet und erwärmt.|Die Luft wird dort zu Sauerstoff.|Die Nase speichert die Luft.|Die Luft wird dort kälter.|Härchen und Schleimhaut in der Nase bereiten die Luft vor.
Was verhindert, dass Essen in die Luftröhre gerät?|Der Kehldeckel|Das Zwerchfell|Die Zunge allein|Die Bronchien|Beim Schlucken verschließt der Kehldeckel die Luftröhre.
#Blut
Welche Aufgabe haben die roten Blutkörperchen?|Sie transportieren Sauerstoff.|Sie bekämpfen Krankheitserreger.|Sie schließen Wunden.|Sie verdauen Nahrung.|Der rote Blutfarbstoff Hämoglobin bindet den Sauerstoff.
Welche Aufgabe haben die weißen Blutkörperchen?|Sie wehren Krankheitserreger ab.|Sie transportieren Sauerstoff.|Sie geben dem Blut die Farbe.|Sie pumpen das Blut.|Sie gehören zum Immunsystem und schützen uns vor Krankheiten.
Wofür sind die Blutplättchen wichtig?|Für die Blutgerinnung|Für den Sauerstofftransport|Für die Verdauung|Für die Atmung|Bei einer Wunde helfen sie, die Blutung zu stoppen.
Was ist das Blutplasma?|Der flüssige Teil des Blutes|Ein Teil des Herzens|Eine Art Blutgefäß|Ein Organ in der Lunge|Im Plasma werden zum Beispiel Nährstoffe und Abfallstoffe transportiert.
Wie viel Blut hat ein erwachsener Mensch ungefähr?|Etwa 5 bis 6 Liter|Etwa 1 Liter|Etwa 20 Liter|Etwa 50 Liter|Das ist ungefähr der Inhalt von fünf großen Wasserflaschen.
#Herz
Aus wie vielen Räumen besteht das menschliche Herz?|Vier|Zwei|Drei|Sechs|Es hat zwei Vorhöfe und zwei Herzkammern.
Wohin pumpt die rechte Herzhälfte das Blut?|Zur Lunge|Ins Gehirn|In die Beine|In den Magen|Das ist der Lungenkreislauf. Dort nimmt das Blut Sauerstoff auf.
Warum hat die linke Herzkammer die dickste Wand?|Sie pumpt das Blut durch den ganzen Körper.|Sie pumpt nur zur Lunge.|Sie speichert das Blut.|Sie ist für die Atmung da.|Für den großen Körperkreislauf braucht man viel Kraft.
#Blutgefäße
Wie heißen die Blutgefäße, die Blut vom Herzen wegführen?|Arterien|Venen|Bronchien|Zotten|Arterien führen vom Herzen weg, Venen führen zum Herzen hin.
Wie heißen die Blutgefäße, die Blut zum Herzen zurückführen?|Venen|Arterien|Kapillaren|Bronchien|Venen bringen das Blut aus dem Körper zurück zum Herzen.
Wo findet der Stoffaustausch zwischen Blut und Zellen statt?|In den Kapillaren|In der Hauptschlagader|Im Herzvorhof|In der Luftröhre|Kapillaren sind die feinsten Blutgefäße mit ganz dünnen Wänden.
Wozu haben Venen Klappen?|Damit das Blut nicht zurückfließt|Damit das Blut schneller kalt wird|Damit Luft hineinkommt|Damit das Blut die Farbe wechselt|Die Venenklappen wirken wie Ventile, besonders in den Beinen.
#Herz
Was fühlst du, wenn du den Puls am Handgelenk misst?|Die Druckwelle des Blutes in einer Arterie|Das Atmen der Lunge|Die Bewegung der Knochen|Die Verdauung im Darm|Bei jedem Herzschlag wird Blut in die Arterien gedrückt.
Welcher Wert ist ein normaler Ruhepuls bei Jugendlichen?|75 Schläge pro Minute|15 Schläge pro Minute|200 Schläge pro Minute|300 Schläge pro Minute|In Ruhe schlägt das Herz von Jugendlichen meist etwa 60- bis 100-mal pro Minute.
#Rauchen
Welcher Stoff im Tabak macht süchtig?|Nikotin|Teer|Sauerstoff|Koffein|Nikotin wirkt auf das Gehirn und führt schnell zur Abhängigkeit.
Was macht der Teer aus dem Zigarettenrauch?|Er lagert sich in der Lunge ab und kann Krebs auslösen.|Er reinigt die Bronchien.|Er stärkt die Lungenbläschen.|Er wird sofort wieder ausgeatmet.|Teer verklebt die Lunge und enthält krebserregende Stoffe.
Warum ist Kohlenmonoxid im Rauch gefährlich?|Es behindert den Sauerstofftransport im Blut.|Es macht die Zähne weiß.|Es verdünnt das Blut zu Wasser.|Es kühlt den Körper ab.|Kohlenmonoxid besetzt die roten Blutkörperchen. Dann passt weniger Sauerstoff dran.
Warum haben viele Raucher einen Raucherhusten?|Die Flimmerhärchen in den Bronchien sind geschädigt.|Sie haben zu viel Sauerstoff.|Ihr Herz ist zu groß.|Sie trinken zu viel Wasser.|Ohne Flimmerhärchen wird Schleim schlechter abtransportiert und muss abgehustet werden.
Was ist Passivrauchen?|Das Einatmen von Rauch, den andere erzeugen|Rauchen nur am Wochenende|Rauchen ohne Feuerzeug|Eine harmlose Art zu rauchen|Auch wer nicht selbst raucht, kann durch fremden Rauch krank werden.
@7.2 Physik
#Stromkreis
Was braucht eine Lampe, damit sie leuchtet?|Einen geschlossenen Stromkreis|Einen offenen Stromkreis|Nur ein Kabel ohne Batterie|Einen Magneten daneben|Nur wenn der Kreis geschlossen ist, können Elektronen fließen.
Welcher Stoff leitet elektrischen Strom gut?|Kupfer|Kunststoff|Holz|Glas|Metalle wie Kupfer sind gute Leiter. Kunststoff ist ein Isolator.
Was ist die Aufgabe der Batterie im Stromkreis?|Sie treibt die Elektronen an und liefert Energie.|Sie unterbricht den Stromkreis.|Sie misst die Stromstärke.|Sie macht aus Licht Strom.|Die Batterie ist die Energiequelle im Stromkreis.
Was passiert, wenn man den Schalter öffnet?|Der Strom hört auf zu fließen.|Der Strom fließt doppelt so stark.|Die Batterie lädt sich auf.|Die Lampe leuchtet heller.|Ein offener Schalter unterbricht den Stromkreis.
#Elektronenmodell
Was bewegt sich in einem Metalldraht, wenn Strom fließt?|Elektronen|Wassertropfen|Luftteilchen|Lichtstrahlen|Elektrischer Strom ist die Bewegung von Elektronen im Metall.
Welche Ladung haben Elektronen?|Negative Ladung|Positive Ladung|Gar keine Ladung|Mal positiv, mal negativ|Elektronen sind immer negativ geladen.
In welche Richtung bewegen sich die Elektronen im Draht?|Vom Minuspol zum Pluspol|Vom Pluspol zum Minuspol|Immer im Kreis um die Batterie|Sie bewegen sich gar nicht|Die negativen Elektronen werden vom Pluspol angezogen.
#Ladungen
Was passiert mit zwei negativ geladenen Körpern?|Sie stoßen sich ab.|Sie ziehen sich an.|Sie verschmelzen.|Nichts, sie bleiben ruhig.|Gleiche Ladungen stoßen sich ab.
Was passiert mit einem positiv und einem negativ geladenen Körper?|Sie ziehen sich an.|Sie stoßen sich ab.|Sie werden beide positiv.|Sie leuchten auf.|Unterschiedliche Ladungen ziehen sich an.
Warum stehen die Haare ab, wenn man einen Luftballon daran reibt?|Die Haare werden gleich geladen und stoßen sich ab.|Der Ballon macht die Haare nass.|Die Haare werden magnetisch wie Eisen.|Die Luft im Ballon zieht sie hoch.|Beim Reiben werden Elektronen verschoben. Gleich geladene Haare stoßen sich ab.
#Stromstärke
In welcher Einheit misst man die Stromstärke?|Ampere|Watt|Joule|Kilogramm|Die Einheit heißt Ampere, abgekürzt A.
Welches Formelzeichen hat die Stromstärke?|I|P|S|E|Die Stromstärke kürzt man mit I ab.
Wie viele Ampere sind 500 mA?|0,5 A|5 A|50 A|500 A|Milli heißt ein Tausendstel. 500 mA sind also 0,5 A.
Wie baut man ein Strommessgerät in den Stromkreis ein?|In Reihe, also hintereinander|Parallel zur Batterie|Gar nicht, man hält es daneben|Nur an den Schalter|Der Strom muss durch das Messgerät hindurchfließen.
Was gilt für die Stromstärke in einem unverzweigten Stromkreis?|Sie ist überall gleich groß.|Sie nimmt hinter jeder Lampe ab.|Sie ist am Minuspol null.|Sie verdoppelt sich in jeder Lampe.|Die Elektronen werden nicht verbraucht. Darum ist die Stromstärke überall gleich.
Im Hauptzweig fließen 0,6 A. In einem Teilzweig fließen 0,2 A. Wie viel fließt im anderen Teilzweig?|0,4 A|0,8 A|0,2 A|0,6 A|Die Teilströme ergeben zusammen den Gesamtstrom: 0,2 A + 0,4 A = 0,6 A.
#Schaltungen
Wie sind die Lampen in einer Wohnung geschaltet?|Parallel|In Reihe|Gar nicht verbunden|Alle an einem Schalter|So kann man jede Lampe einzeln ein- und ausschalten.
In einer Reihenschaltung geht eine Lampe kaputt. Was passiert?|Alle Lampen gehen aus.|Die anderen leuchten heller.|Nur diese Lampe geht aus.|Die Batterie wird voll.|Der Stromkreis ist unterbrochen, weil es nur einen Weg gibt.
#Energiestromstärke
In welcher Einheit misst man die Energiestromstärke?|Watt|Ampere|Joule|Meter|Watt sagt, wie viel Energie pro Sekunde übertragen wird.
Welches Formelzeichen hat die Energiestromstärke?|P|I|W|J|Sie wird mit P abgekürzt, auch Leistung genannt.
Wie viele Watt sind 1 Kilowatt?|1000 W|100 W|10 W|10 000 W|Kilo bedeutet tausend.
Was bedeutet es, wenn ein Gerät mehr Watt hat?|Es überträgt pro Sekunde mehr Energie.|Es ist auf jeden Fall leiser.|Es braucht keinen Strom.|Es ist immer kleiner.|Ein Föhn mit 2000 W braucht pro Sekunde mehr Energie als eine Lampe mit 10 W.
Eine Lampe mit 10 W leuchtet 5 Sekunden. Wie viel Energie wird übertragen?|50 J|2 J|15 J|0,5 J|1 Watt bedeutet 1 Joule pro Sekunde. 10 J pro Sekunde mal 5 Sekunden sind 50 J.
#Sicherheit
Was macht eine Sicherung im Stromkreis?|Sie unterbricht den Strom, wenn er zu stark wird.|Sie macht den Strom stärker.|Sie speichert Strom für später.|Sie wandelt Strom in Licht um.|So schützt sie Leitungen vor Überhitzung und Brand.
Was ist ein Kurzschluss?|Der Strom fließt am Gerät vorbei, die Leitung wird heiß.|Ein besonders kurzes Kabel|Eine Lampe, die kurz flackert|Ein Stromkreis mit Schalter|Bei einem Kurzschluss wird die Stromstärke sehr groß. Das ist gefährlich.
Warum darf man niemals mit der Steckdose experimentieren?|Ihre 230 Volt sind lebensgefährlich.|Die Steckdose könnte kaputtgehen.|Dann fällt das WLAN aus.|Das kostet sehr viel Geld.|Experimente macht man nur mit Batterien oder sicheren Netzgeräten in der Schule.
@7.2 Chemie
#Chemische Reaktion
Woran erkennt man eine chemische Reaktion?|Es entstehen neue Stoffe mit neuen Eigenschaften.|Ein Stoff ändert nur seine Form.|Ein Stoff wird nur kleiner geschnitten.|Ein Stoff wird nur warm.|Außerdem wird bei jeder chemischen Reaktion Energie umgesetzt.
Welcher Vorgang ist eine chemische Reaktion?|Holz verbrennt.|Eis schmilzt.|Zucker löst sich in Tee.|Wasser verdunstet.|Beim Verbrennen entstehen Asche und Gase, also neue Stoffe.
Wie nennt man die Ausgangsstoffe einer chemischen Reaktion?|Edukte|Produkte|Moleküle|Gemische|Aus den Edukten entstehen die Produkte.
#Kerze
Was brennt bei einer Kerze eigentlich?|Der Wachsdampf|Der feste Wachsblock|Nur der Docht|Die Luft um die Kerze|Das Wachs schmilzt, steigt im Docht hoch, verdampft und erst der Dampf brennt.
Welche Aufgabe hat der Docht?|Er saugt flüssiges Wachs nach oben.|Er kühlt die Flamme ab.|Er macht die Kerze schwerer.|Er erzeugt den Sauerstoff.|Wie ein Strohhalm transportiert der Docht das flüssige Wachs zur Flamme.
Was entsteht beim Verbrennen von Kerzenwachs?|Kohlenstoffdioxid und Wasser|Sauerstoff und Salz|Wasserstoff und Eisen|Nur Wärme, sonst nichts|Wachs enthält Kohlenstoff und Wasserstoff, die mit Sauerstoff reagieren.
#Verbrennung
Was ist eine Verbrennung?|Eine Reaktion eines Stoffes mit Sauerstoff|Das Schmelzen eines Stoffes|Das Lösen in Wasser|Das Zerbrechen eines Stoffes|Verbrennungen sind Reaktionen mit Sauerstoff, bei denen Energie frei wird.
#Brandbedingungen
Welche drei Dinge braucht ein Feuer?|Brennbaren Stoff, Sauerstoff und Zündtemperatur|Wasser, Holz und Wind|Licht, Luft und Sand|Strom, Gas und Wasser|Fehlt nur eins davon, geht das Feuer aus. Das nennt man Branddreieck.
Was ist die Zündtemperatur?|Die Temperatur, ab der ein Stoff zu brennen beginnt|Die Temperatur der Flamme am Ende|Die Temperatur im Zimmer|Die Temperatur, bei der Wasser kocht|Papier hat zum Beispiel eine niedrigere Zündtemperatur als Holzkohle.
Man stülpt ein Glas über eine brennende Kerze. Warum geht sie aus?|Es fehlt bald der Sauerstoff.|Das Glas wird zu kalt.|Das Wachs wird zu hart.|Das Licht kann nicht hinaus.|Ohne neuen Sauerstoff kann die Verbrennung nicht weitergehen.
Warum brennt feiner Mehlstaub viel heftiger als ein Mehlhaufen?|Er hat eine viel größere Oberfläche.|Er enthält mehr Wasser.|Er ist schwerer.|Er ist kälter.|Je größer die Oberfläche, desto mehr Sauerstoff kann gleichzeitig angreifen.
#Löschen
Wie löscht Wasser ein Holzfeuer?|Es kühlt unter die Zündtemperatur ab.|Es macht das Holz schwerer.|Es bringt mehr Sauerstoff.|Es macht das Holz brennbarer.|Wird es zu kalt, kann das Holz nicht weiterbrennen.
Wie löscht man einen Fettbrand in der Pfanne richtig?|Deckel drauflegen und Herd ausschalten|Viel Wasser darüberkippen|Kräftig hineinpusten|Mehl hineinwerfen|Wasser auf brennendem Fett führt zu einer gefährlichen Stichflamme.
Wie wirkt ein Kohlenstoffdioxid-Löscher?|Er verdrängt den Sauerstoff.|Er bringt neuen Brennstoff.|Er erhöht die Temperatur.|Er macht das Feuer heller.|Ohne Sauerstoff kann das Feuer nicht weiterbrennen.
Welche Notrufnummer hat die Feuerwehr in Deutschland?|112|110|115|911|Die 112 erreicht Feuerwehr und Rettungsdienst. Die 110 ist die Polizei.
Was hilft, wenn die Kleidung einer Person brennt?|Eine Löschdecke oder sich auf dem Boden wälzen|Schnell weglaufen|Mit Papier fächeln|Kräftig darauf pusten|Beim Weglaufen bekommt das Feuer mehr Sauerstoff.
#Energie bei Reaktionen
Was bedeutet exotherm?|Bei der Reaktion wird Energie abgegeben.|Bei der Reaktion wird Energie aufgenommen.|Bei der Reaktion passiert nichts.|Die Reaktion läuft nur im Eis ab.|Eine Verbrennung ist exotherm. Sie gibt Wärme und Licht ab.
Was bedeutet endotherm?|Die Reaktion nimmt ständig Energie auf.|Die Reaktion gibt viel Wärme ab.|Die Reaktion braucht keinen Stoff.|Die Reaktion endet sofort.|Endotherme Reaktionen laufen nur, solange Energie zugeführt wird.
Was ist die Aktivierungsenergie?|Die Energie, die eine Reaktion zum Starten braucht|Die Energie am Ende der Reaktion|Die Energie in einer Batterie|Die Energie, die ein Stoff verliert|Auch eine Kerze muss erst angezündet werden, bevor sie selbst weiterbrennt.
Wozu braucht man ein Streichholz, um eine Kerze anzuzünden?|Es liefert die Aktivierungsenergie.|Es liefert den Sauerstoff.|Es macht das Wachs schwerer.|Es kühlt den Docht ab.|Danach liefert die Flamme selbst die nötige Energie zum Weiterbrennen.
Magnesium verbrennt mit grellem Licht. Was für eine Reaktion ist das?|Eine exotherme Reaktion|Eine endotherme Reaktion|Ein Schmelzvorgang|Gar keine Reaktion|Es wird viel Energie als Licht und Wärme abgegeben.
#Erhaltung der Masse
Was sagt das Gesetz von der Erhaltung der Masse?|Bei einer Reaktion bleibt die Gesamtmasse gleich.|Bei einer Reaktion wird alles leichter.|Bei einer Reaktion wird alles schwerer.|Masse verschwindet beim Erhitzen.|Die Teilchen werden nur neu angeordnet. Keins geht verloren.
Eisenwolle wird in einem fest verschlossenen Glaskolben erhitzt. Was passiert mit der Gesamtmasse?|Sie bleibt gleich.|Sie wird größer.|Sie wird kleiner.|Sie wird null.|Im geschlossenen Gefäß kann nichts hinein und nichts heraus.
Eisenwolle verbrennt an der offenen Luft und wird danach schwerer. Warum?|Sie hat sich mit Sauerstoff aus der Luft verbunden.|Sie hat Wasser verloren.|Feuer hat selbst ein Gewicht.|Die Waage ist kaputt.|Der Sauerstoff kommt dazu. Darum ist das Produkt schwerer als die Eisenwolle.
Warum scheint Papier nach dem Verbrennen leichter zu sein?|Gase wie Kohlenstoffdioxid entweichen in die Luft.|Die Masse wird vernichtet.|Asche hat gar keine Masse.|Das Feuer frisst die Masse auf.|Fängt man die Gase auf, bleibt die Gesamtmasse gleich.
#Chemische Reaktion
Was ist Rosten?|Eine langsame Reaktion von Eisen mit Sauerstoff|Das Schmelzen von Eisen|Ein Farbanstrich auf Eisen|Das Verdunsten von Eisen|Rost ist ein neuer Stoff. Dafür braucht Eisen Sauerstoff und Wasser.
@7.2 Erdkunde
#Vegetationszonen
Welche Reihenfolge der Vegetationszonen stimmt vom Äquator aus?|Regenwald, Feuchtsavanne, Trockensavanne, Dornsavanne, Wüste|Wüste, Regenwald, Dornsavanne, Feuchtsavanne|Dornsavanne, Regenwald, Wüste, Trockensavanne|Feuchtsavanne, Wüste, Regenwald, Dornsavanne|Je weiter weg vom Äquator, desto trockener wird es.
Was ist eine Savanne?|Grasland mit einzelnen Bäumen|Dichter Nadelwald|Eine Eiswüste|Ein großer Sumpf|In Savannen wechseln Regenzeit und Trockenzeit.
Was passiert mit der Regenzeit, je weiter man sich in den Tropen vom Äquator entfernt?|Sie wird kürzer.|Sie wird länger.|Sie bleibt immer gleich.|Sie findet nur nachts statt.|Darum wird die Vegetation vom Regenwald zur Wüste immer spärlicher.
#Tropischer Regenwald
Wie ist das Klima im tropischen Regenwald?|Das ganze Jahr warm und feucht|Heiße Sommer und eisige Winter|Das ganze Jahr kalt und trocken|Ein halbes Jahr Schnee|Es regnet fast täglich und ist immer etwa 25 bis 28 °C warm.
Wo liegt der größte tropische Regenwald der Erde?|Im Amazonasgebiet in Südamerika|In Nordeuropa|In der Sahara|In Australien|Der Amazonas-Regenwald ist riesig und sehr artenreich.
Wie nennt man den Aufbau des Regenwaldes in verschiedene Schichten?|Stockwerkbau|Treppenbau|Schichtkuchen|Turmbau|Von der Bodenschicht bis zu den Urwaldriesen gibt es mehrere Stockwerke.
Wie ist der Boden im tropischen Regenwald meistens?|Nährstoffarm|Sehr nährstoffreich|Immer gefroren|Aus reinem Sand wie am Strand|Die Nährstoffe stecken vor allem in den Pflanzen, nicht im Boden.
Wo sind im Regenwald die meisten Nährstoffe gespeichert?|In den Pflanzen|Tief im Boden|Im Regenwasser|In den Flüssen|Abgestorbene Blätter werden schnell zersetzt und sofort wieder aufgenommen.
Was stimmt über die Artenvielfalt im Regenwald?|Sie ist die höchste auf der Erde.|Sie ist sehr gering.|Dort leben nur Affen.|Es gibt kaum Insekten.|Im Regenwald leben mehr Tier- und Pflanzenarten als irgendwo sonst.
#Landnutzung
Was ist Brandrodung?|Wald wird abgebrannt, um Felder anzulegen.|Ein Feuer wird mit Wasser gelöscht.|Bäume werden neu gepflanzt.|Holz wird im Ofen verheizt.|Die Asche düngt kurz, doch nach wenigen Jahren ist der Boden ausgelaugt.
Was ist eine Plantage?|Ein großer Betrieb, der meist nur eine Pflanze anbaut|Ein kleiner Gemüsegarten|Ein Zoo im Regenwald|Ein Dorf von Nomaden|Auf Plantagen wachsen zum Beispiel Ölpalmen, Bananen oder Kaffee.
Für welches Produkt wird viel Regenwald in Südostasien gerodet?|Palmöl|Olivenöl|Ahornsirup|Apfelsaft|Palmöl steckt in vielen Lebensmitteln und Kosmetik.
Wofür wird im Amazonasgebiet viel Wald gerodet?|Für Rinderweiden und Sojafelder|Für Skipisten|Für Weinberge|Für Apfelplantagen|Soja wird oft als Tierfutter verwendet, auch für Tiere in Europa.
Was ist eine angepasste Nutzung des Regenwaldes?|Mischanbau unter Bäumen (Agroforstwirtschaft)|Großflächige Brandrodung|Nur Monokultur mit Ölpalmen|Alle Bäume für Holz fällen|Bäume schützen den Boden, und verschiedene Pflanzen wachsen zusammen.
Welches Siegel zeigt Holz aus verantwortungsvoller Waldwirtschaft?|FSC|TÜV|DIN|ABS|Das FSC-Siegel steht für nachhaltig bewirtschaftete Wälder.
Wie ziehen Nomaden mit ihren Herden umher?|Sie wandern von Weideplatz zu Weideplatz.|Sie bleiben immer im gleichen Haus.|Sie fahren mit dem Schiff übers Meer.|Sie leben nur in großen Städten.|So finden ihre Tiere in trockenen Gebieten immer wieder Futter.
Wodurch gibt es in einer Oase mitten in der Wüste Wasser?|Durch Grundwasser oder Quellen|Durch tägliche Regenschauer|Durch Schnee von den Bergen jeden Tag|Durch Meerwasser|In Oasen kommt Wasser aus dem Boden. Dort können Dattelpalmen wachsen.
Welche Landnutzung ist in der gemäßigten Zone, zum Beispiel in Niedersachsen, typisch?|Ackerbau mit Weizen, Zuckerrüben und Mais|Anbau von Kakao und Bananen|Rentierzucht im Eis|Reisanbau auf Terrassen|Böden und Klima eignen sich in Niedersachsen gut für Ackerbau.
Wie leben Menschen in der Polarzone traditionell?|Vor allem von Jagd und Fischfang|Vom Anbau von Weizen|Von Bananenplantagen|Vom Weinbau|Es ist so kalt, dass Ackerbau kaum möglich ist.
#Folgen der Landnutzung
Welche Folge hat das Abholzen des Regenwaldes?|Viele Tier- und Pflanzenarten verschwinden.|Es regnet dort viel mehr.|Der Boden wird fruchtbarer.|Es entstehen mehr Tierarten.|Außerdem wird der Boden abgetragen und das Klima belastet.
Warum schadet Abholzung dem Weltklima?|Bäume speichern Kohlenstoff, der beim Roden frei wird.|Bäume erzeugen Kälte.|Ohne Bäume regnet es überall mehr.|Bäume halten die Sonne fern vom Weltall.|Beim Verbrennen von Wald entsteht viel Kohlenstoffdioxid.
Was ist Bodenerosion?|Der Abtrag von Boden durch Wind und Regen|Das Wachsen neuer Bäume|Das Düngen eines Feldes|Das Gefrieren des Bodens|Ohne schützende Pflanzen wird die fruchtbare Erde weggespült.
Was bedeutet Desertifikation?|Land wird durch menschliche Übernutzung wüstenähnlich.|Eine Wüste wird zu Regenwald.|Ein Fluss friert im Winter zu.|Ein Berg wird höher.|Überweidung und Abholzung in Trockengebieten können dazu führen.
Welche Region südlich der Sahara ist stark von Desertifikation betroffen?|Der Sahel|Die Alpen|Das Amazonasbecken|Die Lüneburger Heide|Der Sahel ist ein trockener Streifen am Südrand der Sahara.
Was ist Überweidung?|Zu viele Tiere fressen auf einer Fläche die Pflanzen ab.|Zu wenig Tiere auf einer Wiese|Das Mähen eines Rasens|Das Pflanzen von Hecken|Ohne Pflanzen ist der Boden ungeschützt und trocknet aus.
Welche Gefahr hat falsche Bewässerung in heißen Trockengebieten?|Der Boden versalzt.|Der Boden friert.|Der Boden wird fruchtbarer.|Der Boden wird zu Regenwald.|Das Wasser verdunstet schnell, und das Salz bleibt im Boden zurück.
@7.2 Geschichte
#England 1688/89
Wie nennt man den Machtwechsel in England 1688/89?|Glorious Revolution|Französische Revolution|Industrielle Revolution|Boston Tea Party|Glorreich, weil der Machtwechsel fast ohne Blutvergießen ablief.
Was regelte die englische Bill of Rights von 1689?|Sie stärkte die Rechte des Parlaments gegenüber dem König.|Sie machte den König allmächtig.|Sie schaffte das Parlament ab.|Sie verbot alle Steuern für immer.|Der König durfte zum Beispiel ohne Parlament keine Steuern erheben.
#Monarchieformen
Was ist eine parlamentarische Monarchie?|Es gibt einen König, aber das Parlament hat die eigentliche Macht.|Der König regiert ganz allein.|Es gibt keinen König und kein Parlament.|Der Papst ernennt die Regierung.|Der König hat vor allem repräsentative Aufgaben.
Was ist eine konstitutionelle Monarchie?|Der König ist an eine Verfassung gebunden.|Der König steht über allen Gesetzen.|Das Volk wählt jedes Jahr einen neuen König.|Es gibt mehrere Könige gleichzeitig.|Die Verfassung begrenzt die Macht des Königs.
Welches Land ist heute eine parlamentarische Monarchie?|Großbritannien|Frankreich|USA|Schweiz|Großbritannien hat einen König, aber das Parlament macht die Gesetze.
#Nordamerika 1776
An welchem Tag wurde die amerikanische Unabhängigkeitserklärung verabschiedet?|4. Juli 1776|14. Juli 1789|3. Oktober 1990|1. Mai 1776|Der 4. Juli ist bis heute der Nationalfeiertag der USA.
Von welchem Land erklärten sich die amerikanischen Kolonien unabhängig?|Großbritannien|Frankreich|Spanien|Deutschland|Die Kolonien gehörten vorher zum britischen Königreich.
Wie viele Kolonien schlossen sich zu den Vereinigten Staaten zusammen?|13|50|7|20|Daran erinnern die 13 Streifen der US-Flagge.
Was bedeutet der Ruf „No taxation without representation“?|Keine Steuern ohne Mitsprache im Parlament|Keine Steuern für den König|Keine Vertretung ohne Geld|Keine Waren ohne Zoll|Die Kolonisten durften im britischen Parlament nicht mitbestimmen.
Was geschah bei der Boston Tea Party 1773?|Kolonisten warfen aus Protest Tee ins Hafenbecken.|Der König lud zu einer Teeparty ein.|Tee wurde billig verkauft.|Es wurde ein Teehaus eröffnet.|Sie protestierten damit gegen die britische Teesteuer.
Wer schrieb den größten Teil der Unabhängigkeitserklärung?|Thomas Jefferson|George Washington|Abraham Lincoln|Benjamin Franklin|Jefferson wurde später selbst Präsident der USA.
Wer wurde der erste Präsident der USA?|George Washington|Thomas Jefferson|Abraham Lincoln|John F. Kennedy|Washington war vorher Oberbefehlshaber im Unabhängigkeitskrieg.
#Frankreich 1789
In welchem Jahr begann die Französische Revolution?|1789|1648|1776|1848|1789 ist eines der wichtigsten Jahre der europäischen Geschichte.
Welches Gefängnis stürmten die Pariser am 14. Juli 1789?|Die Bastille|Den Tower|Versailles|Den Louvre|Die Bastille war ein Zeichen für die Macht des Königs.
Wie lautete der Leitspruch der Französischen Revolution?|Freiheit, Gleichheit, Brüderlichkeit|Einigkeit und Recht und Freiheit|Gott, König, Vaterland|Brot und Spiele|Auf Französisch: Liberté, Égalité, Fraternité.
Wer war König von Frankreich, als die Revolution begann?|Ludwig XVI.|Ludwig XIV.|Napoleon|Karl der Große|Ludwig XVI. wurde 1793 hingerichtet.
Warum kam es zur Französischen Revolution?|Der Staat war verschuldet und der Dritte Stand trug fast alle Lasten.|Frankreich hatte zu viel Geld.|Der Adel zahlte die meisten Steuern.|Der König wollte eine Demokratie.|Hunger, hohe Steuern und Ungerechtigkeit machten viele Menschen wütend.
Wozu erklärten sich die Vertreter des Dritten Standes im Juni 1789?|Zur Nationalversammlung|Zum Königshof|Zum Ritterorden|Zum Kirchenrat|Sie sagten: Wir vertreten das ganze Volk.
Was schworen die Abgeordneten beim Ballhausschwur?|Nicht auseinanderzugehen, bis Frankreich eine Verfassung hat|Dem König ewig zu gehorchen|Nie wieder Steuern zu zahlen|Sofort in den Krieg zu ziehen|Der Schwur fand in einer Halle für Ballspiele statt.
Welche Staatsform bekam Frankreich mit der Verfassung von 1791?|Eine konstitutionelle Monarchie|Eine absolute Monarchie|Ein Kaiserreich|Eine Diktatur|Der König blieb, war aber an die Verfassung gebunden.
Wer war ein führender Kopf der Schreckensherrschaft in Frankreich?|Maximilien de Robespierre|George Washington|Immanuel Kant|Ludwig XIV.|In dieser Zeit wurden viele vermeintliche Gegner mit der Guillotine hingerichtet.
#Menschenrechte
Wann verkündete Frankreich die Erklärung der Menschen- und Bürgerrechte?|1789|1648|1918|1949|Sie wurde im August 1789 von der Nationalversammlung beschlossen.
Was ist typisch für Menschenrechte?|Sie gelten für alle Menschen von Geburt an.|Sie gelten nur für Könige.|Man muss sie kaufen.|Sie gelten nur für Erwachsene mit Geld.|Menschenrechte kann man niemandem wegnehmen.
Was ist ein Beispiel für ein Menschenrecht?|Meinungsfreiheit|Das Recht auf ein Schloss|Das Recht, andere zu bestrafen|Das Recht auf Adelstitel|Jeder darf seine Meinung sagen, ohne dafür bestraft zu werden.
Wer forderte 1791 gleiche Rechte für Frauen?|Olympe de Gouges|Marie Antoinette|Jeanne d'Arc|Kleopatra|Sie schrieb eine Erklärung der Rechte der Frau und Bürgerin.
@8.1 Mathematik
#Dreiecke konstruieren (Kongruenzsätze)
Von einem Dreieck kennst du alle drei Seitenlängen. Welcher Kongruenzsatz passt?|SSS|SWS|WSW|WWW|Drei Seiten legen ein Dreieck eindeutig fest. Das ist der Kongruenzsatz SSS.
Du kennst zwei Seiten und den Winkel, der zwischen ihnen liegt. Welcher Kongruenzsatz passt?|SWS|SSS|WSW|SsW|Bei SWS liegt der Winkel genau zwischen den beiden bekannten Seiten.
Du kennst eine Seite und die beiden Winkel, die an dieser Seite anliegen. Welcher Satz passt?|WSW|SWS|SSS|SsW|WSW: Winkel, Seite, Winkel. Die Seite liegt zwischen den beiden Winkeln.
Warum ist WWW (drei Winkel) kein Kongruenzsatz?|Die Dreiecke können verschieden groß sein|Drei Winkel kann man nicht messen|Die Winkelsumme wäre dann 360°|Man braucht dafür einen Zirkel|Mit drei gleichen Winkeln kann ein Dreieck klein oder groß sein. Es ist dann nur ähnlich, nicht deckungsgleich.
Beim Satz SsW muss der bekannte Winkel ...|der längeren Seite gegenüberliegen|der kürzeren Seite gegenüberliegen|zwischen den beiden Seiten liegen|immer ein rechter Winkel sein|Das große S zeigt die längere Seite. Ihr liegt der Winkel gegenüber, dann ist das Dreieck eindeutig.
Kann man ein Dreieck mit den Seiten 3 cm, 4 cm und 8 cm zeichnen?|Nein, denn 3 + 4 ist kleiner als 8|Ja, das geht immer|Ja, aber nur rechtwinklig|Nein, weil 8 eine gerade Zahl ist|Zwei Seiten zusammen müssen länger sein als die dritte Seite. 3 + 4 = 7 reicht nicht für 8.
Ein Dreieck hat die Winkel 50° und 70°. Wie groß ist der dritte Winkel?|60°|80°|120°|50°|Die Winkelsumme im Dreieck ist 180°. 180° − 50° − 70° = 60°.
#Satz des Thales
Punkt C liegt auf dem Halbkreis über der Strecke AB. Wie groß ist der Winkel bei C?|90°|60°|45°|180°|Das ist der Satz des Thales: Der Winkel bei C ist immer ein rechter Winkel.
Wo liegt der Mittelpunkt des Thaleskreises über der Strecke AB?|In der Mitte der Strecke AB|Im Punkt C|Im Punkt A|Über der Strecke AB|Der Thaleskreis ist ein Kreis um die Mitte von AB. AB ist sein Durchmesser.
Die Strecke AB ist 10 cm lang. Welchen Radius hat der Thaleskreis?|5 cm|10 cm|20 cm|2,5 cm|AB ist der Durchmesser. Der Radius ist halb so lang: 5 cm.
Ein Dreieck ABC hat bei C einen rechten Winkel. Was gilt dann für C?|C liegt auf dem Thaleskreis über AB|C liegt in der Mitte von AB|C liegt außerhalb jedes Kreises|C liegt auf der Strecke AB|Das ist die Umkehrung des Satzes des Thales: Rechter Winkel bei C bedeutet, C liegt auf dem Halbkreis.
#Besondere Linien im Dreieck
Die Mittelsenkrechten eines Dreiecks schneiden sich im Mittelpunkt ...|des Umkreises|des Inkreises|des Thaleskreises|der längsten Seite|Der Schnittpunkt der Mittelsenkrechten ist von allen Ecken gleich weit weg. Er ist der Umkreismittelpunkt.
Die Winkelhalbierenden eines Dreiecks schneiden sich im Mittelpunkt ...|des Inkreises|des Umkreises|der Grundseite|des Thaleskreises|Der Schnittpunkt der Winkelhalbierenden ist von allen Seiten gleich weit weg. Er ist der Inkreismittelpunkt.
Wie heißt der Schnittpunkt der Seitenhalbierenden?|Schwerpunkt|Umkreismittelpunkt|Inkreismittelpunkt|Höhenfußpunkt|Die Seitenhalbierenden treffen sich im Schwerpunkt. Dort könnte man das Dreieck auf einer Nadelspitze balancieren.
Was ist eine Höhe im Dreieck?|Ein Lot von einer Ecke auf die Gegenseite|Die längste Seite des Dreiecks|Eine Linie durch die Seitenmitte|Eine Linie, die einen Winkel halbiert|Die Höhe geht durch eine Ecke und steht senkrecht auf der gegenüberliegenden Seite.
Was gilt für jeden Punkt auf der Mittelsenkrechten der Strecke AB?|Er ist von A und B gleich weit entfernt|Er liegt immer auf der Strecke AB|Er ist näher an A als an B|Er bildet mit A und B 90°|Die Mittelsenkrechte ist die Linie aller Punkte, die von A und B gleich weit entfernt sind.
Wo liegt der Umkreismittelpunkt bei einem rechtwinkligen Dreieck?|In der Mitte der Hypotenuse|Im rechten Winkel|Außerhalb des Dreiecks|Auf einer Kathete|Wegen des Satzes des Thales ist die Hypotenuse der Durchmesser des Umkreises.
#Umfang und Flächeninhalt
Ein Dreieck hat die Grundseite 8 cm und die Höhe 5 cm. Wie groß ist sein Flächeninhalt?|20 cm²|40 cm²|13 cm²|26 cm²|A = g · h : 2 = 8 · 5 : 2 = 20 cm².
Ein Parallelogramm hat die Grundseite 7 cm und die Höhe 4 cm. Wie groß ist der Flächeninhalt?|28 cm²|14 cm²|22 cm²|11 cm²|Beim Parallelogramm gilt A = g · h = 7 · 4 = 28 cm².
Ein Trapez hat die parallelen Seiten 6 cm und 4 cm und die Höhe 5 cm. Wie groß ist A?|25 cm²|50 cm²|120 cm²|15 cm²|A = (a + c) : 2 · h = (6 + 4) : 2 · 5 = 25 cm².
Welche Formel gilt für den Flächeninhalt eines Trapezes?|A = (a + c) : 2 · h|A = a · c · h|A = (a + c) · h · 2|A = a · h : 2|Man nimmt den Mittelwert der beiden parallelen Seiten und multipliziert mit der Höhe.
Ein Dreieck hat die Seiten 5 cm, 6 cm und 7 cm. Wie groß ist sein Umfang?|18 cm|210 cm|13 cm|21 cm|Der Umfang ist die Summe aller Seiten: 5 + 6 + 7 = 18 cm.
#Prisma
Wie berechnet man das Volumen eines Prismas?|Grundfläche mal Körperhöhe|Grundfläche plus Körperhöhe|Mantelfläche mal Körperhöhe|Umfang mal Grundfläche|Für jedes Prisma gilt V = G · h.
Ein Prisma hat eine Grundfläche von 12 cm² und ist 10 cm hoch. Wie groß ist sein Volumen?|120 cm³|22 cm³|120 cm²|1200 cm³|V = G · h = 12 cm² · 10 cm = 120 cm³.
Wie berechnet man die Oberfläche eines Prismas?|2 · Grundfläche + Mantelfläche|Grundfläche · Mantelfläche|Grundfläche + Mantelfläche|2 · Mantelfläche + Höhe|Ein Prisma hat Boden und Deckel (gleich groß) und den Mantel drumherum.
Wie viele Flächen hat ein Prisma mit dreieckiger Grundfläche?|5|3|6|9|Zwei Dreiecke (Boden und Deckel) und drei Rechtecke als Mantel: zusammen 5 Flächen.
Was ist ein Netz eines Prismas?|Die aufgeklappte Oberfläche in der Ebene|Eine räumliche Zeichnung mit Schräge|Die Grundfläche mit Höhe|Ein Gitter aus Hilfslinien|Wenn man ein Prisma aufschneidet und flach hinlegt, erhält man sein Netz.
@8.1 Deutsch
#Kurzgeschichte
Wie beginnt eine Kurzgeschichte meistens?|Unvermittelt, mitten im Geschehen|Mit einer langen Vorgeschichte|Mit „Es war einmal“|Mit einem Inhaltsverzeichnis|Kurzgeschichten springen direkt hinein. Eine lange Einleitung fehlt.
Wie endet eine Kurzgeschichte oft?|Mit einem offenen Ende|Immer mit einem Happy End|Mit einer Moral wie in der Fabel|Mit „und wenn sie nicht gestorben sind“|Das offene Ende regt die Leser zum Nachdenken an.
Welche Figuren kommen in Kurzgeschichten meistens vor?|Ganz normale Alltagsmenschen|Könige und Feen|Sprechende Tiere|Berühmte Helden der Sage|Kurzgeschichten erzählen von Alltagssituationen ganz gewöhnlicher Menschen.
Wie zitierst du richtig aus einem Text?|In Anführungszeichen mit Zeilenangabe|In eigenen Worten ohne Angabe|Nur fett gedruckt|In Klammern ohne Zeilenangabe|Ein Zitat steht wörtlich in Anführungszeichen. Die Zeile zeigt, wo es steht.
Warum belegt man eine Deutung mit Textstellen?|Damit man sie am Text überprüfen kann|Damit der Aufsatz länger wird|Weil man keine eigene Meinung haben darf|Damit man nicht nachdenken muss|Belege zeigen, dass deine Deutung wirklich aus dem Text kommt.
Was ist ein Wendepunkt in einer Geschichte?|Eine Stelle, an der sich etwas entscheidend ändert|Der erste Satz der Geschichte|Der Name der Hauptfigur|Die Seite mit der Überschrift|Am Wendepunkt kippt die Lage, oft ändert sich das Verhalten einer Figur.
#Novelle
Was steht im Mittelpunkt einer Novelle?|Eine unerhörte, besondere Begebenheit|Viele gleich wichtige Handlungen|Ein Gedicht mit Reimen|Eine Anleitung für den Alltag|Goethe beschrieb die Novelle als Erzählung einer unerhörten Begebenheit.
Was ist ein Dingsymbol in einer Novelle?|Ein wiederkehrender Gegenstand mit tieferer Bedeutung|Ein Bild auf dem Buchumschlag|Ein Satzzeichen am Kapitelende|Der Name des Verlags|Ein Gegenstand taucht immer wieder auf und steht für etwas Wichtiges in der Handlung.
Wie unterscheidet sich eine Novelle von einem Roman?|Sie ist kürzer und auf ein Ereignis gebündelt|Sie ist immer in Reimen geschrieben|Sie hat keine Figuren|Sie ist immer länger als ein Roman|Die Novelle ist kürzer und konzentriert sich auf ein zentrales Geschehen.
#Argumentieren
Was ist eine These?|Eine Behauptung, die man begründen will|Ein Beispiel aus dem Alltag|Der Schlusssatz einer Geschichte|Eine Frage ohne Antwort|Die These ist deine Meinung als Behauptung. Danach folgen die Begründungen.
Was ist ein Argument?|Eine Begründung für eine These|Ein Streit mit lauter Stimme|Eine Überschrift|Eine Zusammenfassung des Textes|Das Argument erklärt, warum die These stimmt.
Wozu dient ein Beispiel beim Argumentieren?|Es veranschaulicht und stützt das Argument|Es ersetzt die These|Es widerlegt das eigene Argument|Es beendet den Text|Ein Beispiel macht das Argument anschaulich und überzeugender.
Was bedeutet ein steigernder Aufbau der Argumente?|Das stärkste Argument kommt zum Schluss|Das stärkste Argument kommt zuerst|Alle Argumente sind gleich stark|Die Argumente werden immer kürzer|Am Ende bleibt das stärkste Argument am besten im Gedächtnis.
Warum nimmt man auch ein Gegenargument auf?|Um zu zeigen, dass man beide Seiten bedacht hat|Um die eigene Meinung aufzugeben|Weil man sonst kein Beispiel hat|Um den Leser zu verwirren|Wer ein Gegenargument nennt und entkräftet, wirkt überlegt und überzeugend.
Welches Wort leitet typischerweise eine Begründung ein?|weil|obwohl|damals|trotzdem|„Weil“ nennt einen Grund. „Obwohl“ und „trotzdem“ zeigen einen Gegensatz.
#Diskutieren und Referate
Welche Regel ist bei einer Diskussion besonders wichtig?|Andere ausreden lassen|Möglichst laut sprechen|Immer als Erste reden|Nur die eigene Meinung zählen lassen|Wer ausreden lässt, zeigt Respekt. So kommt jede Meinung zu Wort.
Wie ist ein gutes Referat aufgebaut?|Einleitung, Hauptteil, Schluss|Schluss, Einleitung, Hauptteil|Nur ein langer Hauptteil|Fragen, Pause, Ende|Die Einleitung führt hin, der Hauptteil informiert, der Schluss fasst zusammen.
Was ist eine Aufgabe der Diskussionsleitung?|Das Wort erteilen und auf die Regeln achten|Die eigene Meinung durchsetzen|Allen anderen widersprechen|Die Diskussion möglichst früh beenden|Die Leitung sorgt dafür, dass alle fair drankommen.
#Nebensätze
„Ich weiß, dass du kommst.“ Welche Art Nebensatz ist „dass du kommst“?|Objektsatz|Subjektsatz|Relativsatz|Temporalsatz|Frage: Was weiß ich? Der Nebensatz ersetzt das Objekt.
„Wer zu spät kommt, muss warten.“ Welche Art Nebensatz ist „Wer zu spät kommt“?|Subjektsatz|Objektsatz|Relativsatz zu einem Nomen|Infinitivsatz|Frage: Wer muss warten? Der Nebensatz ersetzt das Subjekt.
„Als es regnete, blieben wir drinnen.“ Welche Art Nebensatz ist das?|Adverbialsatz der Zeit|Relativsatz|Objektsatz|Subjektsatz|Frage: Wann blieben wir drinnen? Er nennt die Zeit, also ein Temporalsatz.
„Das Buch, das ich lese, ist spannend.“ Was ist „das ich lese“?|Ein Relativsatz|Ein Objektsatz|Ein Hauptsatz|Ein Infinitivsatz|Der Nebensatz beschreibt das Nomen „Buch“ genauer. Das ist ein Relativsatz.
„Sie versuchte, das Rätsel zu lösen.“ Was ist „das Rätsel zu lösen“?|Ein Infinitivsatz|Ein Relativsatz|Ein Subjektsatz|Ein Hauptsatz|Er hat kein gebeugtes Verb, sondern „zu“ + Infinitiv.
Wo steht im Nebensatz meistens das gebeugte Verb?|Am Ende|An erster Stelle|An zweiter Stelle|Es fehlt immer|Beispiel: „…, weil ich müde bin.“ Das gebeugte Verb „bin“ steht hinten.
#Kommasetzung
Wann trennt man Hauptsatz und Nebensatz durch ein Komma?|Immer|Nur bei langen Sätzen|Nie|Nur vor „und“|Zwischen Haupt- und Nebensatz steht immer ein Komma.
Welcher Satz mit Apposition ist richtig?|Herr Meier, unser Lehrer, kommt heute.|Herr Meier unser Lehrer, kommt heute.|Herr Meier, unser Lehrer kommt heute.|Herr, Meier unser Lehrer kommt heute.|Eine Apposition ist ein Einschub zu einem Nomen. Sie steht zwischen zwei Kommas.
Welcher Satz ist richtig?|Sie lernt, um die Prüfung zu bestehen.|Sie lernt um, die Prüfung zu bestehen.|Sie lernt um die Prüfung, zu bestehen.|Sie, lernt um die Prüfung zu bestehen.|Ein Infinitivsatz mit „um … zu“ wird immer mit Komma abgetrennt.
Ein Nebensatz ist mitten in einen Hauptsatz eingeschoben. Wo stehen Kommas?|Vor und nach dem Nebensatz|Nur vor dem Nebensatz|Nur nach dem Nebensatz|Gar nicht|Beispiel: „Der Hund, der bellt, heißt Max.“ Der Einschub wird eingerahmt.
@8.1 Englisch
#Passive
Wie lautet „They build houses.“ im Passiv?|Houses are built.|Houses were build.|Houses is built.|Houses are building.|Simple present passive: am, is, are + past participle (built).
The letter ___ yesterday.|was written|is written|was wrote|has write|„Yesterday“ zeigt simple past. Passiv: was/were + past participle.
Wie bildet man das simple present passive?|am/is/are + past participle|was/were + past participle|have + past participle|am/is/are + ing-Form|Beispiel: The room is cleaned every day.
„The window was broken by Tom.“ Wer hat das Fenster kaputt gemacht?|Tom|The window|Niemand|Das steht nicht da|Mit „by“ nennt man im Passiv, wer die Handlung ausführt.
English ___ in many countries.|is spoken|is speaking|speaks|are spoke|Englisch wird gesprochen: is + past participle (spoken).
Was ist das past participle von „steal“?|stolen|stealed|stole|stealt|steal, stole, stolen. Zum Beispiel: My bike was stolen.
„The pyramids were built thousands of years ago.“ Welche Zeit ist das?|Simple past passive|Simple present passive|Present perfect|Past progressive|were + past participle ist das Passiv im simple past.
#Conditional type 2
If I had a dog, I ___ walk it every day.|would|will|am|did|Typ 2: if + simple past, Hauptsatz mit would + Infinitiv.
Welche Zeit steht im if-Satz beim Bedingungssatz Typ 2?|Simple past|Simple present|Will-future|Present perfect|Beispiel: If I knew the answer, I would tell you.
If she ___ the answer, she would tell us.|knew|knows|will know|known|Im if-Satz von Typ 2 steht simple past: knew.
Wofür benutzt man den Bedingungssatz Typ 2?|Für unwahrscheinliche oder gedachte Situationen|Für ganz sichere Pläne|Für Dinge in der Vergangenheit|Für Befehle|Typ 2 beschreibt Wünsche und Vorstellungen, die eher nicht eintreten.
What would you do if you ___ a million dollars?|won|win|will win|winning|Gedachte Situation, Typ 2: if + simple past (won).
Welcher Satz ist ein Bedingungssatz Typ 2?|If it rained, we would stay home.|If it rains, we will stay home.|If it had rained, we would have stayed.|If it rains, we stayed home.|Typ 2 erkennt man an simple past im if-Satz und would im Hauptsatz.
#Past perfect
Wie bildet man das past perfect?|had + past participle|have + past participle|was + ing-Form|did + Infinitiv|Beispiel: She had finished her homework.
When we arrived, the film ___.|had already started|has already started|already starts|is already starting|Der Film begann vor unserer Ankunft. Das frühere Ereignis steht im past perfect.
Wofür benutzt man das past perfect?|Für das frühere von zwei vergangenen Ereignissen|Für Dinge in der Zukunft|Für Gewohnheiten heute|Für Befehle|Es zeigt, was noch vorher passiert war (Vorvergangenheit).
After she ___ her homework, she went out.|had finished|has finished|finishes|will finish|Erst die Hausaufgaben (past perfect), dann rausgehen (simple past).
Welcher Satz steht im past perfect?|They had eaten.|They have eaten.|They were eating.|They eat.|had + past participle (eaten) ist past perfect.
#USA
How many states does the USA have?|50|48|52|13|Die USA haben 50 Bundesstaaten. Darum hat die Flagge 50 Sterne.
What is the capital of the USA?|Washington, D.C.|New York City|Los Angeles|Chicago|Hauptstadt ist Washington, D.C. New York ist nur die größte Stadt.
In which city is the Statue of Liberty?|New York|Boston|San Francisco|Washington|Die Freiheitsstatue steht im Hafen von New York.
Which New York borough is home to Central Park?|Manhattan|Brooklyn|Queens|The Bronx|Der Central Park liegt mitten in Manhattan.
Which is the largest US state by area?|Alaska|Texas|California|Florida|Alaska ist der flächengrößte Bundesstaat, noch vor Texas.
Which city is called „the Big Apple“?|New York City|Seattle|Miami|Detroit|„The Big Apple“ ist ein Spitzname für New York City.
#Media and advertising
Was bedeutet „commercial“ im Fernsehen?|Werbespot|Nachrichtensendung|Zeichentrickfilm|Wetterbericht|A commercial ist eine Werbung im Fernsehen oder Radio.
What is a slogan?|A short, catchy phrase in an advert|A long newspaper article|A type of camera|A price list in a shop|Ein Slogan ist ein kurzer Werbespruch, den man sich leicht merkt.
What does an influencer often do?|Promote products on social media|Write school textbooks|Deliver newspapers|Repair TV sets|Influencer zeigen Produkte und bekommen oft Geld dafür.
@8.1 Biologie
#Zellaufbau
Was hat nur die Pflanzenzelle, nicht die Tierzelle?|Zellwand|Zellkern|Zellmembran|Zellplasma|Die feste Zellwand gibt der Pflanzenzelle Form. Tierzellen haben keine.
Welche Aufgabe haben die Chloroplasten?|Sie betreiben Fotosynthese|Sie speichern die Erbinformation|Sie grenzen die Zelle ab|Sie geben der Zelle Festigkeit|In den grünen Chloroplasten entsteht mit Licht Traubenzucker.
Welche Aufgabe hat der Zellkern?|Er steuert die Zelle und enthält die Erbinformation|Er macht Fotosynthese|Er speichert Zellsaft|Er bildet die Zellwand|Der Zellkern ist die Steuerzentrale der Zelle.
Welche Aufgabe hat die Zellmembran?|Sie grenzt die Zelle ab und regelt den Stoffaustausch|Sie macht die Zelle grün|Sie enthält die Erbinformation|Sie stellt Traubenzucker her|Die dünne Membran entscheidet, welche Stoffe hinein und hinaus dürfen.
Wozu dient die große Vakuole in der Pflanzenzelle?|Sie speichert Zellsaft und gibt Festigkeit|Sie steuert die Zellteilung|Sie fängt Licht ein|Sie bewegt die Zelle|Die Vakuole ist mit Zellsaft gefüllt und drückt von innen gegen die Wand.
#Mikroskopieren
Mit welchem Objektiv beginnt man beim Mikroskopieren?|Mit der kleinsten Vergrößerung|Mit der größten Vergrößerung|Mit irgendeinem|Ganz ohne Objektiv|Mit kleiner Vergrößerung findet man das Objekt leichter.
Okular 10-fach, Objektiv 40-fach. Wie groß ist die Gesamtvergrößerung?|400-fach|50-fach|4000-fach|30-fach|Man multipliziert: 10 · 40 = 400.
Warum legt man das Deckgläschen schräg auf?|Damit keine Luftblasen entstehen|Damit das Bild bunter wird|Damit es schneller trocknet|Damit es nicht zerbricht|Langsam und schräg auflegen drückt die Luft heraus.
Warum sieht man in Zellen der Zwiebelhaut keine Chloroplasten?|Die Zwiebelschuppen wachsen ohne Licht unter der Erde|Zwiebeln sind keine Pflanzen|Die Chloroplasten sind zu groß|Das Mikroskop ist zu schwach|Ohne Licht ist keine Fotosynthese möglich. Diese Zellen brauchen keine Chloroplasten.
#Zellaufbau
Welche Form haben Tierzellen meistens?|Unregelmäßig, weil die feste Wand fehlt|Immer genau rechteckig|Immer sechseckig|Immer dreieckig|Ohne Zellwand sind Tierzellen weich und rundlich bis unregelmäßig.
#Fotosynthese
Welche Ausgangsstoffe braucht die Fotosynthese?|Kohlenstoffdioxid und Wasser|Sauerstoff und Zucker|Stickstoff und Salz|Erde und Stärke|Aus CO₂ und Wasser baut die Pflanze mit Licht Traubenzucker auf.
Was entsteht bei der Fotosynthese?|Traubenzucker und Sauerstoff|Kohlenstoffdioxid und Wasser|Eiweiß und Stickstoff|Stärke und Kohlenstoffdioxid|Den Zucker nutzt die Pflanze, den Sauerstoff gibt sie ab.
Woher kommt die Energie für die Fotosynthese?|Aus dem Sonnenlicht|Aus dem Boden|Aus dem Regen|Aus dem Wind|Licht liefert die Energie. Ohne Licht keine Fotosynthese.
Wie heißt der grüne Blattfarbstoff?|Chlorophyll|Hämoglobin|Melanin|Karotin|Chlorophyll fängt das Licht ein und macht Blätter grün.
Wie gelangt Kohlenstoffdioxid in das Blatt?|Durch die Spaltöffnungen|Durch die Wurzeln|Durch die Blüte|Durch den Stamm|Spaltöffnungen an der Blattunterseite lassen Gase hinein und hinaus.
Wie nimmt eine Pflanze vor allem Wasser auf?|Über die Wurzeln|Über die Blüten|Über die Spaltöffnungen|Über die Früchte|Die Wurzeln saugen Wasser aus dem Boden. Es steigt bis in die Blätter.
Warum nennt man Pflanzen Produzenten?|Sie stellen ihre Nährstoffe selbst her|Sie fressen andere Lebewesen|Sie zersetzen tote Tiere|Sie verkaufen Früchte|Durch Fotosynthese erzeugen Pflanzen Nahrung für sich und andere.
Womit weist man Stärke im Blatt nach?|Mit Iod-Lösung, sie färbt blauschwarz|Mit Wasser, es färbt rot|Mit Salz, es färbt grün|Mit Essig, es schäumt|Iod-Kaliumiodid-Lösung färbt Stärke blauschwarz.
Was passiert nachts in einer Pflanze?|Keine Fotosynthese, aber Zellatmung|Doppelt so viel Fotosynthese|Weder Atmung noch Fotosynthese|Nur Fotosynthese|Ohne Licht gibt es keine Fotosynthese. Atmen tut die Pflanze immer.
#Kohlenstoffkreislauf
Was entsteht bei der Zellatmung?|Kohlenstoffdioxid, Wasser und Energie|Traubenzucker und Sauerstoff|Stärke und Licht|Chlorophyll und Wasser|Zucker wird mit Sauerstoff abgebaut. Dabei wird Energie frei.
Welche Lebewesen betreiben Zellatmung?|Alle Lebewesen, auch Pflanzen|Nur Tiere|Nur Menschen|Nur Pflanzen|Jede Zelle braucht Energie. Darum atmen auch Pflanzen.
Wie gelangt Kohlenstoff aus der Luft in Lebewesen?|Durch die Fotosynthese der Pflanzen|Durch das Ausatmen der Tiere|Durch Regen auf die Haut|Durch Verbrennung von Holz|Pflanzen bauen CO₂ in Zucker ein. Tiere fressen dann die Pflanzen.
Was bewirkt das Verbrennen von Kohle, Öl und Gas?|Mehr Kohlenstoffdioxid in der Luft|Mehr Sauerstoff in der Luft|Weniger Kohlenstoffdioxid|Mehr Chlorophyll in Pflanzen|Der lange gespeicherte Kohlenstoff wird als CO₂ frei.
Was geben Zersetzer beim Abbau toter Lebewesen ab?|Kohlenstoffdioxid|Sauerstoff|Chlorophyll|Traubenzucker|Bakterien und Pilze atmen. So kommt der Kohlenstoff zurück in die Luft.
Wie hängen Fotosynthese und Zellatmung zusammen?|Ausgangsstoffe und Produkte sind genau vertauscht|Sie sind genau dasselbe|Sie haben nichts miteinander zu tun|Beide brauchen kein Wasser|Die Produkte der einen sind die Ausgangsstoffe der anderen.
@8.1 Physik
#Spannung
Was gibt die Spannung an?|Wie viel Energie jede Ladung transportiert|Wie viele Elektronen pro Sekunde fließen|Wie lang das Kabel ist|Wie schwer die Batterie ist|Je höher die Spannung, desto mehr Energie trägt jede Ladung, zum Beispiel jedes Elektron.
Welche Spannung hat eine normale Haushaltssteckdose in Deutschland?|230 V|12 V|1,5 V|1000 V|Unsere Steckdosen liefern 230 Volt. Das ist lebensgefährlich.
#Messen mit dem Vielfachmessgerät
Wie schließt man ein Spannungsmessgerät an?|Parallel zum Bauteil|In Reihe zum Bauteil|Gar nicht an den Stromkreis|Nur an den Minuspol|Die Spannung misst man zwischen zwei Punkten, also parallel.
Wie schließt man ein Strommessgerät an?|In Reihe in den Stromkreis|Parallel zur Batterie|Direkt an die Steckdose|Neben den Stromkreis|Der ganze Strom muss durch das Messgerät fließen.
Welchen Messbereich stellt man am Anfang ein?|Den größten|Den kleinsten|Irgendeinen|Gar keinen|So schützt man das Messgerät vor zu großen Werten.
#Knotenregel und Maschenregel
Was sagt die Knotenregel?|Was in einen Knoten fließt, fließt auch wieder hinaus|Am Knoten geht Strom verloren|Am Knoten verdoppelt sich der Strom|Die Spannung am Knoten ist null|Die Summe der zufließenden Ströme ist gleich der Summe der abfließenden.
In einen Knoten fließen 2 A und 3 A. Wie viel fließt hinaus?|5 A|1 A|6 A|2,5 A|Nach der Knotenregel: 2 A + 3 A = 5 A.
Zwei gleiche Lampen sind in Reihe an 12 V. Welche Spannung liegt an jeder Lampe?|6 V|12 V|24 V|3 V|In Reihe teilen sich die Spannungen auf: 6 V + 6 V = 12 V.
Was gilt für die Spannung in einer Parallelschaltung?|An jedem Zweig liegt die gleiche Spannung|Die Spannung teilt sich auf|Die Spannung ist überall null|Nur der erste Zweig hat Spannung|Jeder Zweig ist direkt mit der Quelle verbunden.
Was gilt für die Stromstärke in einer Reihenschaltung?|Sie ist überall gleich groß|Sie wird hinter jeder Lampe kleiner|Sie ist an der Batterie null|Sie verdoppelt sich in jeder Lampe|Es gibt nur einen Weg. Darum fließt überall derselbe Strom.
#Widerstand und ohmsches Gesetz
Wie berechnet man den elektrischen Widerstand?|R = U : I|R = U · I|R = I : U|R = U + I|Widerstand ist Spannung geteilt durch Stromstärke.
In welcher Einheit misst man den Widerstand?|Ohm|Volt|Ampere|Joule|Die Einheit ist Ohm, das Zeichen ist Ω.
U = 6 V und I = 0,5 A. Wie groß ist R?|12 Ω|3 Ω|6,5 Ω|0,08 Ω|R = 6 V : 0,5 A = 12 Ω.
R = 100 Ω und I = 0,2 A. Wie groß ist U?|20 V|500 V|100,2 V|2 V|U = R · I = 100 Ω · 0,2 A = 20 V.
U = 12 V und R = 4 Ω. Wie groß ist I?|3 A|48 A|8 A|16 A|I = U : R = 12 V : 4 Ω = 3 A.
Was sagt das ohmsche Gesetz?|Bei gleicher Temperatur ist I proportional zu U|I ist immer null|U und I haben nichts miteinander zu tun|Doppelte Spannung halbiert den Strom|Doppelte Spannung gibt doppelte Stromstärke, wenn R gleich bleibt.
Wie sieht die Kennlinie eines ohmschen Widerstands aus?|Eine Gerade durch den Ursprung|Eine waagerechte Linie|Ein Kreis|Eine Zickzacklinie|U und I sind proportional, darum ergibt sich eine Ursprungsgerade.
Warum ist die Kennlinie einer Glühlampe gekrümmt?|Ihr Widerstand steigt, wenn sie heiß wird|Sie hat gar keinen Widerstand|Ihr Widerstand sinkt mit der Hitze|Sie leuchtet nur bei 230 V|Der heiße Glühdraht leitet schlechter. Der Strom steigt langsamer.
#Schaltungen im Haushalt
Wozu dient eine Sicherung?|Sie unterbricht bei zu großer Stromstärke|Sie erhöht die Spannung|Sie spart Strom|Sie macht das Licht heller|So werden Leitungen nicht zu heiß und es brennt nicht.
Welche Farbe hat der Schutzleiter?|Grün-gelb|Blau|Braun|Rot|Der grün-gelbe Schutzleiter leitet Fehlerströme sicher ab.
Wovor schützt ein FI-Schalter vor allem?|Vor einem gefährlichen Stromschlag|Vor zu hohen Stromkosten|Vor Blitzen im Fernseher|Vor schwachen Batterien|Er schaltet ab, wenn Strom über einen Menschen abfließt.
Wie sind die Geräte im Haushalt geschaltet?|Parallel|In Reihe|Gar nicht verbunden|Abwechselnd in Reihe und parallel|So bekommt jedes Gerät 230 V und kann einzeln an- und ausgehen.
Warum ist es gefährlich, viele starke Geräte an eine Mehrfachsteckdose zu hängen?|Die Stromstärke in der Zuleitung wird zu groß|Die Spannung wird zu klein|Die Geräte laufen langsamer|Der Strom fließt rückwärts|Die Ströme addieren sich. Das Kabel kann heiß werden und brennen.
Was ist ein Kurzschluss?|Strom fließt fast ohne Widerstand, sehr stark|Ein besonders kurzes Kabel|Strom fließt gar nicht|Eine sehr kleine Batterie|Ohne Widerstand wird die Stromstärke riesig. Die Sicherung löst aus.
@8.1 Chemie
#Atommodell nach Dalton
Was sagt das Atommodell von Dalton?|Atome eines Elements sind untereinander gleich|Alle Atome sind genau gleich|Atome bestehen aus Wasser|Atome kann man leicht zerteilen|Nach Dalton hat jedes Element seine eigene Atomsorte.
Wie stellt sich Dalton ein Atom vor?|Als winzige, unteilbare Kugel|Als kleiner Würfel mit Ecken|Als Wolke ohne Masse|Als Stab mit zwei Enden|Im Dalton-Modell sind Atome kleine, massive Kugeln.
#Atomsymbole
Welches Atomsymbol hat Sauerstoff?|O|S|Sa|Ox|Das Symbol kommt vom lateinischen Namen Oxygenium.
Welches Element hat das Symbol Fe?|Eisen|Fluor|Phosphor|Blei|Fe kommt vom lateinischen Wort Ferrum für Eisen.
Welches Atomsymbol hat Natrium?|Na|N|Nt|So|Na steht für Natrium. N ist Stickstoff.
Welches Element hat das Symbol Cu?|Kupfer|Kohlenstoff|Calcium|Chlor|Cu kommt vom lateinischen Cuprum. Kohlenstoff ist C.
#Elemente und Verbindungen
Was ist ein Element?|Ein Reinstoff, der sich chemisch nicht weiter zerlegen lässt|Ein Gemisch aus vielen Stoffen|Jeder Stoff, der flüssig ist|Ein Stoff aus verschiedenen Atomsorten|Ein Element besteht nur aus einer Atomsorte.
Was ist eine Verbindung?|Ein Stoff aus verschiedenen Atomsorten in festem Verhältnis|Ein Gemisch, das man sieben kann|Ein Stoff aus nur einer Atomsorte|Ein Kabel zwischen zwei Geräten|Verbindungen entstehen durch chemische Reaktionen, zum Beispiel Wasser.
Welcher Stoff ist eine Verbindung?|Wasser|Sauerstoff|Gold|Schwefel|Wasser besteht aus Wasserstoff- und Sauerstoffatomen.
#Metalle, Nichtmetalle und Salze
Welche Eigenschaft haben alle Metalle?|Sie leiten elektrischen Strom|Sie sind alle flüssig|Sie lösen sich in Wasser|Sie sind durchsichtig|Metalle leiten Strom und Wärme und glänzen.
Welcher Stoff ist ein Salz?|Natriumchlorid|Eisen|Schwefel|Sauerstoff|Natriumchlorid ist unser Kochsalz.
Welcher Stoff ist ein Nichtmetall?|Schwefel|Kupfer|Aluminium|Magnesium|Schwefel ist gelb, glänzt nicht und leitet keinen Strom.
#Atomanzahlverhältnisse
In welchem Verhältnis stehen H- und O-Atome im Wasser (H₂O)?|2 : 1|1 : 2|1 : 1|3 : 1|Ein Wasserteilchen hat zwei Wasserstoffatome und ein Sauerstoffatom.
Aus welchen Atomen besteht ein CO₂-Molekül?|1 Kohlenstoff- und 2 Sauerstoffatome|2 Kohlenstoff- und 1 Sauerstoffatom|1 Kupfer- und 2 Sauerstoffatome|1 Kobalt- und 2 Sauerstoffatome|C ist Kohlenstoff, O₂ bedeutet zwei Sauerstoffatome.
Was gibt die kleine tiefgestellte Zahl in H₂O an?|Wie viele Atome des Elements davor im Teilchen sind|Die Masse in Gramm|Die Temperatur|Die Anzahl der Moleküle|Die 2 gehört zum H: Es sind zwei Wasserstoffatome.
Was bedeutet: Eine Verbindung hat ein festes Atomanzahlverhältnis?|Sie hat immer dieselbe Zusammensetzung|Sie kann jede Mischung haben|Sie ist immer ein Gas|Sie besteht nur aus einem Atom|Wasser ist immer H₂O, egal ob aus dem Meer oder dem Wasserhahn.
#Reaktionsgleichungen
Was passiert mit den Atomen bei einer chemischen Reaktion?|Sie bleiben erhalten und werden neu angeordnet|Sie verschwinden teilweise|Es entstehen neue Atomsorten|Sie werden alle zu Sauerstoff|Atome gehen nicht verloren. Sie verbinden sich nur anders.
Welche Reaktionsgleichung ist richtig ausgeglichen?|2 H₂ + O₂ → 2 H₂O|H₂ + O₂ → H₂O|H₂ + O₂ → 2 H₂O|2 H₂ + 2 O₂ → H₂O|Links und rechts stehen je 4 H-Atome und 2 O-Atome.
Welche Gleichung ist ausgeglichen?|2 Mg + O₂ → 2 MgO|Mg + O₂ → MgO|Mg + O₂ → 2 MgO|2 Mg + 2 O₂ → MgO|Links: 2 Mg und 2 O. Rechts: 2 Mg und 2 O. Das passt.
Eisen reagiert mit Schwefel: Fe + S → FeS. Wie heißt das Produkt?|Eisensulfid|Eisenoxid|Schwefeleisenoxid|Eisenchlorid|Verbindungen mit Schwefel heißen Sulfide.
C + O₂ → CO₂. Welcher Stoff entsteht?|Kohlenstoffdioxid|Kohlenstoffmonoxid|Wasser|Calciumoxid|Kohlenstoff verbrennt mit Sauerstoff zu Kohlenstoffdioxid.
Was passiert mit der Masse bei einer Reaktion im geschlossenen Gefäß?|Sie bleibt gleich|Sie wird größer|Sie wird kleiner|Sie wird null|Das ist das Gesetz von der Erhaltung der Masse.
#Masse und Teilchenanzahl
Wie liegt Wasserstoff als Element vor?|Als H₂-Molekül aus zwei Atomen|Als einzelnes H-Atom|Als H₂O|Als Metall|Wasserstoffatome treten paarweise auf: H₂.
Wie hängt die Masse einer Stoffportion mit ihren Teilchen zusammen?|Teilchenanzahl mal Masse eines Teilchens|Teilchenanzahl plus Temperatur|Masse ist immer gleich 1 g|Masse hängt nur von der Farbe ab|Mehr Teilchen bedeuten mehr Masse.
In welcher Einheit gibt man die Masse einzelner Atome an?|u (atomare Masseneinheit)|Liter|Newton|Grad Celsius|Atome sind winzig. Darum nutzt man die besondere Einheit u.
Du verdoppelst die Masse einer Eisenportion. Was gilt für die Anzahl der Atome?|Sie verdoppelt sich auch|Sie halbiert sich|Sie bleibt gleich|Sie verzehnfacht sich|Alle Eisenatome sind gleich schwer. Doppelte Masse heißt doppelt so viele Atome.
@8.1 Erdkunde
#Ökosystem Meer
Wie viel der Erdoberfläche ist ungefähr von Meeren bedeckt?|Etwa 71 %|Etwa 30 %|Etwa 50 %|Etwa 95 %|Gut zwei Drittel der Erde sind Wasser. Darum heißt sie auch blauer Planet.
Welcher ist der größte Ozean der Erde?|Pazifik|Atlantik|Indischer Ozean|Nordpolarmeer|Der Pazifik ist größer als alle Kontinente zusammen.
Was bildet die Grundlage der Nahrungskette im Meer?|Plankton|Haie|Wale|Muscheln|Winzige Algen und Tiere im Wasser sind Futter für viele Meerestiere.
Wo wachsen Korallenriffe am besten?|In warmem, klarem, flachem Wasser|In eiskaltem Polarwasser|In der dunklen Tiefsee|In Flüssen mit viel Schlamm|Korallen brauchen Licht und Wärme, darum leben sie in tropischen Küstengewässern.
Wie hoch ist der Salzgehalt im Meer durchschnittlich?|Etwa 3,5 %|Etwa 35 %|Etwa 0,01 %|Etwa 15 %|In einem Liter Meerwasser stecken etwa 35 Gramm Salz.
Was ist der Golfstrom?|Eine warme Meeresströmung im Atlantik|Ein Fluss in Amerika|Ein kalter Wind aus dem Norden|Ein Kanal für Schiffe|Der Golfstrom bringt warmes Wasser nach Europa und macht das Klima milder.
Welcher besondere Lebensraum liegt an der Küste Niedersachsens?|Das Wattenmeer|Ein Korallenriff|Ein Mangrovenwald|Ein Fjord|Das Wattenmeer ist Nationalpark und UNESCO-Weltnaturerbe.
Was verursacht vor allem Ebbe und Flut?|Die Anziehungskraft des Mondes|Der Wind über dem Meer|Schiffe auf dem Meer|Regen über dem Festland|Der Mond zieht am Wasser der Erde. Auch die Sonne wirkt etwas mit.
#Nutzung der Meere
Warum transportieren Schiffe Waren in Containern?|Genormte Kisten lassen sich schnell umladen|Container schwimmen allein|Container sind billiger als Waren|Container ersetzen den Kapitän|Alle Container haben gleiche Maße und passen auf Schiff, Zug und Lkw.
Wie weit reicht die Ausschließliche Wirtschaftszone eines Küstenstaates?|Bis 200 Seemeilen vor die Küste|Bis 2 Seemeilen|Bis 20 Seemeilen|Über das ganze Meer|In dieser Zone darf nur der Küstenstaat fischen und Rohstoffe abbauen.
Was ist ein Offshore-Windpark?|Windräder, die im Meer stehen|Windräder auf Berggipfeln|Ein Park mit vielen Drachen|Ein Hafen für Segelboote|Auf dem Meer weht der Wind stärker und gleichmäßiger.
Was ist Aquakultur?|Die Zucht von Fischen und Meerestieren|Ein Schwimmkurs im Meer|Das Reinigen von Stränden|Ein Museum für Fische|In Aquakulturen werden zum Beispiel Lachse oder Muscheln gezüchtet.
Was sind Manganknollen?|Rohstoffklumpen am Boden der Tiefsee|Seltene Fischarten|Pflanzen im Watt|Eisberge in der Arktis|Sie enthalten Metalle wie Mangan, Kupfer und Nickel.
Welche Bedeutung hat das Meer für den Welthandel?|Der größte Teil der Waren wird per Schiff transportiert|Fast keine Waren fahren mit dem Schiff|Nur Fisch wird über das Meer gehandelt|Schiffe transportieren nur Menschen|Schiffe können riesige Mengen günstig über weite Strecken bringen.
Welche Meere verbindet der Nord-Ostsee-Kanal?|Nordsee und Ostsee|Nordsee und Mittelmeer|Ostsee und Schwarzes Meer|Atlantik und Pazifik|So müssen Schiffe nicht um Dänemark herumfahren.
Welches Problem kann starker Tourismus an Küsten verursachen?|Müll, Lärm und gestörte Tiere|Mehr Korallen und sauberes Wasser|Weniger Verkehr an der Küste|Kälteres Meerwasser|Viele Urlauber belasten die empfindliche Küstennatur.
#Bedrohung der Weltmeere
Was bedeutet Überfischung?|Es werden mehr Fische gefangen, als nachwachsen|Es gibt zu viele Fische im Meer|Fische essen zu viel Plankton|Fischer fahren zu selten raus|Die Bestände schrumpfen, manche Arten sind bedroht.
Was ist Beifang?|Tiere, die ungewollt mit ins Netz geraten|Fische, die extra bestellt werden|Futter für Zuchtfische|Eine besondere Fangmethode|Auch Delfine, Schildkröten oder Jungfische landen so oft im Netz.
Wozu zerfällt Plastik im Meer mit der Zeit?|Zu winzigem Mikroplastik|Zu Sand und Wasser|Zu Fischfutter ohne Folgen|Es zerfällt gar nicht|Die kleinen Teilchen werden von Tieren gefressen und landen in der Nahrungskette.
Was ist der Große Pazifische Müllstrudel?|Eine riesige Ansammlung von Plastikmüll|Ein gefährlicher Wirbelsturm|Ein Unterwasservulkan|Eine Insel mit Mülldeponie|Meeresströmungen treiben dort den Müll zusammen.
Wofür steht das blaue MSC-Siegel auf Fischprodukten?|Für nachhaltigere Fischerei|Für besonders frischen Fisch|Für Fisch aus Deutschland|Für Fisch ohne Gräten|Es soll zeigen, dass Bestände geschont werden.
Was ist eine Folge einer Ölpest?|Das Gefieder von Seevögeln verklebt|Das Wasser wird sauberer|Die Fische wachsen schneller|Das Meer wird süßer|Verklebte Vögel können nicht mehr fliegen und kühlen aus.
Was ist eine Hauptursache für die Korallenbleiche?|Zu warmes Meerwasser|Zu viel Regen über dem Meer|Zu kaltes Wasser|Zu viele Fische im Riff|Bei Hitze stoßen Korallen ihre bunten Algen ab und werden weiß.
Was ist eine Fangquote?|Eine festgelegte Höchstmenge an Fisch|Die Mindestmenge für jeden Fischer|Der Preis pro Kilo Fisch|Die Größe eines Netzes|Fangquoten sollen verhindern, dass Bestände überfischt werden.
@8.1 Geschichte
#Deutscher Nationalstaat
In welchem Jahr fand das Wartburgfest statt?|1817|1848|1871|1789|Studenten trafen sich auf der Wartburg und forderten Einheit und Freiheit.
In welchem Jahr fand das Hambacher Fest statt?|1832|1817|1848|1914|Etwa 30 000 Menschen forderten auf dem Hambacher Schloss Freiheit und Einheit.
Welche Farben trug die deutsche Nationalbewegung?|Schwarz-Rot-Gold|Schwarz-Weiß-Rot|Blau-Weiß-Rot|Grün-Weiß-Gelb|Diese Farben stehen heute in unserer Bundesflagge.
Was bezeichnet man als Vormärz?|Die Zeit vor der Revolution im März 1848|Den Monat Februar jedes Jahres|Die Zeit nach dem Ersten Weltkrieg|Die Zeit der Römer|In dieser Zeit wuchs der Wunsch nach Freiheit und Einheit.
Was regelten die Karlsbader Beschlüsse von 1819?|Zensur und Überwachung der Universitäten|Die Gründung des Kaiserreichs|Die Abschaffung der Fürsten|Das Wahlrecht für Frauen|Die Fürsten wollten die Nationalbewegung unterdrücken.
#Revolution 1848
Wo tagte 1848 die erste deutsche Nationalversammlung?|In der Paulskirche in Frankfurt|Im Reichstag in Berlin|Im Schloss Versailles|Auf der Wartburg|Gewählte Abgeordnete schrieben dort eine Verfassung.
Warum scheiterte die Paulskirchenverfassung?|Der preußische König lehnte die Kaiserkrone ab|Niemand wollte eine Verfassung|Die Paulskirche brannte ab|Frankreich verbot sie|Friedrich Wilhelm IV. wollte keine Krone aus der Hand des Volkes.
Was enthielt die Paulskirchenverfassung erstmals für ganz Deutschland?|Grundrechte für alle Bürger|Das Recht auf ein Auto|Eine Mauer um Deutschland|Die Abschaffung der Schulen|Dazu gehörten etwa Meinungs- und Pressefreiheit.
#Reichsgründung 1871
Wo wurde das Deutsche Kaiserreich 1871 ausgerufen?|Im Spiegelsaal von Versailles|In der Paulskirche|Auf der Wartburg|Im Kölner Dom|Nach dem Sieg über Frankreich geschah das am 18. Januar 1871.
Wer war der erste Reichskanzler des Kaiserreichs?|Otto von Bismarck|Friedrich Ebert|Wilhelm II.|Konrad Adenauer|Bismarck gilt als der „Reichsgründer“.
Wer wurde 1871 deutscher Kaiser?|Wilhelm I.|Wilhelm II.|Friedrich Wilhelm IV.|Karl der Große|Der preußische König Wilhelm I. wurde Kaiser.
Warum nennt man die Reichsgründung 1871 eine Gründung „von oben“?|Fürsten und Militär bestimmten sie, nicht das Volk|Sie fand auf einem Berg statt|Sie kam aus dem Himmel|Das Volk stimmte in Wahlen dafür|Anders als 1848 entstand das Reich durch Kriege und Fürsten.
Gegen welche Länder führte Preußen die Einigungskriege?|Dänemark, Österreich und Frankreich|England, Russland und Italien|Spanien, Polen und Schweden|USA, Japan und China|Die Kriege fanden 1864, 1866 und 1870/71 statt.
#Nation und Nationalismus
Was ist übersteigerter Nationalismus?|Die eigene Nation wird über andere gestellt|Die Liebe zu allen Völkern|Das Lernen fremder Sprachen|Das Reisen ins Ausland|Übersteigerter Nationalismus kann zu Feindschaft und Krieg führen.
#Industrialisierung
In welchem Land begann die Industrialisierung?|England|Deutschland|Frankreich|USA|Im 18. Jahrhundert entstanden in England die ersten Fabriken.
Welche Maschine war besonders wichtig für die Industrialisierung?|Die Dampfmaschine|Der Computer|Das Fahrrad|Der Elektromotor|James Watt verbesserte sie stark. Sie trieb Fabriken und Loks an.
Wann fuhr die erste deutsche Eisenbahn?|1835 von Nürnberg nach Fürth|1900 von Berlin nach Hamburg|1750 von Köln nach Bonn|1871 von Hannover nach Bremen|Die Lokomotive hieß „Adler“.
Was kennzeichnet den Kapitalismus?|Privatbesitz an Fabriken und Streben nach Gewinn|Alle Fabriken gehören dem Staat|Es gibt kein Geld|Jeder bekommt gleich viel Lohn|Unternehmer besitzen die Produktionsmittel und wollen Gewinn machen.
Welcher Rohstoff war für Dampfmaschinen am wichtigsten?|Kohle|Erdöl|Uran|Gold|Kohle wurde verbrannt, um Wasser zu Dampf zu erhitzen.
#Soziale Frage
Was meint man mit der „sozialen Frage“?|Die große Not der Arbeiter in der Industrialisierung|Eine Frage im Unterricht|Die Frage nach dem Wahlrecht für Kinder|Ein Spiel in der Fabrik|Lange Arbeitszeiten, wenig Lohn und schlechte Wohnungen prägten das Leben.
Wie lange arbeiteten Fabrikarbeiter oft am Tag?|12 bis 16 Stunden|4 bis 5 Stunden|Genau 8 Stunden|Nur am Wochenende|Freizeit, Urlaub und Schutz bei Krankheit gab es kaum.
Wo mussten Kinder in der Industrialisierung oft arbeiten?|In Fabriken und Bergwerken|Nur in Spielzeugläden|Gar nicht, sie gingen alle zur Schule|Als Lehrer in Schulen|Ihre kleinen Hände und der geringe Lohn wurden ausgenutzt.
Welche Versicherung führte Bismarck 1883 als erste ein?|Die Krankenversicherung|Die Autoversicherung|Die Pflegeversicherung|Die Handyversicherung|Später folgten Unfall- sowie Alters- und Invaliditätsversicherung.
Welche Schrift veröffentlichten Karl Marx und Friedrich Engels 1848?|Das Kommunistische Manifest|Die Paulskirchenverfassung|Das Grundgesetz|Die Bibel|Sie forderten, dass die Arbeiter die Macht übernehmen.
Was sind Gewerkschaften?|Zusammenschlüsse von Arbeitern für bessere Bedingungen|Vereine von Fabrikbesitzern|Staatliche Polizeibehörden|Kirchen für Bergleute|Gemeinsam konnten Arbeiter mehr Lohn und kürzere Arbeitszeiten fordern.
Was bezeichnete man im 19. Jahrhundert als Proletariat?|Die Arbeiterschaft ohne eigenen Besitz|Den Adel|Die reichen Fabrikbesitzer|Die Bauern mit großem Hof|Proletarier besaßen nur ihre Arbeitskraft.
Wer gründete Gesellenvereine als kirchliche Hilfe für junge Handwerker?|Adolph Kolping|Otto von Bismarck|Karl Marx|James Watt|Kolping wollte jungen Gesellen Halt und Bildung geben.
@8.1 Politik-Wirtschaft
#Politik in der Gemeinde
Was bedeutet kommunale Selbstverwaltung?|Die Gemeinde regelt ihre eigenen Angelegenheiten|Der Bund entscheidet alles für die Gemeinde|Jeder Bürger macht, was er will|Die Gemeinde hat keine Aufgaben|Das Grundgesetz garantiert Gemeinden dieses Recht.
Wer wählt den Rat einer Gemeinde?|Die wahlberechtigten Bürgerinnen und Bürger|Der Bundestag|Der Bürgermeister allein|Die Landesregierung|Der Rat ist die gewählte Vertretung der Bürger.
#Mitbestimmen in der Gemeinde
Alle wie viele Jahre finden in Niedersachsen Kommunalwahlen statt?|Alle 5 Jahre|Jedes Jahr|Alle 10 Jahre|Alle 2 Jahre|Die Wahlperiode der Räte dauert in Niedersachsen fünf Jahre.
Ab welchem Alter darf man in Niedersachsen bei Kommunalwahlen wählen?|Ab 16 Jahren|Ab 14 Jahren|Ab 18 Jahren|Ab 21 Jahren|Bei Kommunalwahlen dürfen in Niedersachsen schon 16-Jährige wählen.
#Politik in der Gemeinde
Wie wird der hauptamtliche Bürgermeister in Niedersachsen bestimmt?|Direkt von den Bürgern gewählt|Vom Bundespräsidenten ernannt|Vom Rat ausgelost|Vom ältesten Ratsmitglied bestimmt|Die Bürger wählen ihn in einer eigenen Direktwahl.
Was ist eine freiwillige Aufgabe einer Gemeinde?|Ein Schwimmbad betreiben|Den Müll entsorgen|Das Abwasser reinigen|Wahlen durchführen|Freiwillige Aufgaben kann die Gemeinde übernehmen, wenn Geld da ist.
Was ist eine Pflichtaufgabe einer Gemeinde?|Abwasser beseitigen|Ein Theater betreiben|Ein Stadtfest feiern|Einen Zoo eröffnen|Pflichtaufgaben muss die Gemeinde erfüllen, auch bei wenig Geld.
#Mitbestimmen in der Gemeinde
Was ist ein Bürgerbegehren?|Ein Antrag von Bürgern auf einen Bürgerentscheid|Eine Beschwerde beim Bundestag|Ein Wunschzettel an den Bürgermeister|Eine Wahl des Schulsprechers|Unterschreiben genug Bürger, kann es zu einem Bürgerentscheid kommen.
Was passiert bei einem Bürgerentscheid?|Die Bürger stimmen selbst über eine Sachfrage ab|Der Rat wählt den Bürgermeister ab|Die Polizei entscheidet einen Streit|Das Gericht fällt ein Urteil|Der Bürgerentscheid ersetzt einen Beschluss des Rates.
Wie können Jugendliche in vielen Gemeinden mitwirken?|In einem Jugendparlament oder Jugendrat|Nur durch Briefe an den Kanzler|Gar nicht, erst ab 18|Nur durch Demonstrationen nachts|Dort bringen Jugendliche ihre Ideen in die Gemeindepolitik ein.
Was bedeutet „kumulieren“ bei der Kommunalwahl in Niedersachsen?|Mehrere Stimmen, bis zu drei, einer Person geben|Nur eine einzige Stimme haben|Stimmen verkaufen|Den Wahlzettel falten|Jeder Wähler hat drei Stimmen und darf sie auf eine Person häufen.
Was bedeutet „panaschieren“ bei der Kommunalwahl?|Stimmen auf Personen verschiedener Listen verteilen|Alle Stimmen ungültig machen|Nur eine Partei ankreuzen dürfen|Per Brief wählen|So kann man Kandidaten aus unterschiedlichen Parteien unterstützen.
Wer darf neben Deutschen bei Kommunalwahlen wählen?|Bürger anderer EU-Staaten, die dort wohnen|Alle Touristen|Niemand sonst|Nur Menschen aus den USA|EU-Bürger mit Wohnsitz in der Gemeinde haben kommunales Wahlrecht.
#Politikzyklus
Womit beginnt der Politikzyklus?|Mit einem Problem|Mit einer Entscheidung|Mit einer Wahl|Mit einem Fest|Erst wenn ein Problem erkannt wird, beginnt die politische Arbeit.
Welche Reihenfolge passt zum Politikzyklus?|Problem, Auseinandersetzung, Entscheidung, Bewertung|Entscheidung, Problem, Bewertung, Streit|Bewertung, Entscheidung, Problem, Streit|Problem, Entscheidung, Ende|Nach der Bewertung kann ein neues Problem entstehen. Darum heißt es Zyklus.
Jugendliche wünschen sich einen Skaterpark. Der Rat stimmt darüber ab. Welche Phase ist das?|Entscheidung|Problem|Bewertung|Auseinandersetzung|Die Abstimmung im Rat ist die Entscheidung.
Was passiert nach einer politischen Entscheidung im Politikzyklus?|Die Folgen werden bewertet, es gibt Reaktionen|Die Politik hört für immer auf|Der Rat wird aufgelöst|Das Problem ist sicher gelöst|Menschen reagieren auf die Entscheidung. Manchmal entsteht ein neues Problem.
#Haushalt der Gemeinde
Welche Steuer ist eine wichtige Einnahme der Gemeinden?|Gewerbesteuer|Tabaksteuer|Kaffeesteuer|Kfz-Steuer|Unternehmen zahlen die Gewerbesteuer an die Gemeinde. Tabak-, Kaffee- und Kfz-Steuer bekommt der Bund.
Wofür wird die Grundsteuer erhoben?|Für Grundstücke und Gebäude|Für Hunde|Für Autos|Für Einkäufe im Laden|Eigentümer von Grundstücken zahlen sie an die Gemeinde.
Wer beschließt den Haushaltsplan einer Gemeinde?|Der Rat|Die Schulleitung|Die Bundesregierung|Der Sportverein|Der Rat entscheidet, wofür das Geld ausgegeben wird.
Was sind Schlüsselzuweisungen?|Geld, das Gemeinden vom Land bekommen|Neue Schlüssel für das Rathaus|Strafen für Falschparker|Spenden von Bürgern|So bekommen auch ärmere Gemeinden genug Geld für ihre Aufgaben.
Was passiert, wenn eine Gemeinde mehr ausgibt als sie einnimmt?|Sie macht Schulden|Sie bekommt automatisch Gewinn|Nichts, das ist egal|Sie wird sofort aufgelöst|Schulden schränken später die Möglichkeiten ein.
Warum hat eine Gemeinde oft wenig Spielraum für neue Projekte?|Pflichtaufgaben kosten bereits viel Geld|Sie darf kein Geld ausgeben|Sie hat zu viele Einnahmen|Projekte sind verboten|Für freiwillige Aufgaben wie Jugendzentren bleibt oft wenig übrig.
Was sind Gebühren?|Bezahlung für eine bestimmte Leistung, z. B. Müllabfuhr|Freiwillige Spenden|Steuern ohne Gegenleistung|Strafen für Schüler|Wer die Leistung nutzt, zahlt dafür eine Gebühr.
Wohin fließt die Hundesteuer?|An die Gemeinde|An den Tierarzt|An den Bund|An den Tierschutzverein|Die Hundesteuer ist eine Steuer, die die Gemeinde selbst erhebt.
@8.2 Mathematik
#Lineare Funktionen
Welche Steigung hat die Funktion y = 2x + 3?|2|3|5|x|Bei y = mx + b ist m die Steigung. Hier ist m = 2.
Wo schneidet y = 2x + 3 die y-Achse?|Bei y = 3|Bei y = 2|Bei y = 5|Bei y = 0|b ist der y-Achsenabschnitt. Setzt man x = 0 ein, bekommt man y = 3.
Welche Nullstelle hat y = 2x − 4?|x = 2|x = −4|x = 4|x = −2|Nullstelle heißt y = 0: 2x − 4 = 0, also x = 2.
Die Steigung einer Geraden ist negativ. Was bedeutet das?|Die Gerade fällt nach rechts|Die Gerade steigt nach rechts|Die Gerade ist waagerecht|Die Gerade geht durch null|Bei negativer Steigung wird y kleiner, wenn x größer wird. Die Gerade fällt.
Wie verläuft eine Gerade mit der Steigung m = 0?|Parallel zur x-Achse|Parallel zur y-Achse|Durch den Ursprung|Steil nach oben|Ohne Steigung bleibt y immer gleich. Die Gerade ist waagerecht.
Was zeigt das Steigungsdreieck bei m = 3?|1 nach rechts, 3 nach oben|3 nach rechts, 1 nach oben|1 nach rechts, 3 nach unten|3 nach rechts, 3 nach oben|Die Steigung sagt, um wie viel y wächst, wenn x um 1 größer wird.
#Geradengleichung aufstellen
Eine Gerade geht durch P(0; 1) und Q(2; 5). Wie groß ist ihre Steigung?|2|4|3|0,5|m = (5 − 1) : (2 − 0) = 4 : 2 = 2.
Welche Gleichung hat die Gerade durch P(0; 1) und Q(2; 5)?|y = 2x + 1|y = x + 2|y = 4x + 1|y = 2x + 5|Die Steigung ist 2 und die Gerade schneidet die y-Achse bei 1.
Liegt der Punkt P(3; 7) auf der Geraden y = 2x + 1?|Ja, denn 2 · 3 + 1 = 7|Nein, denn 2 · 3 + 1 = 8|Nein, denn 3 + 1 = 4|Ja, denn 3 + 7 = 10|Setze x = 3 ein: y = 7. Das passt zum Punkt.
Wo schneidet die Gerade y = −x + 4 die y-Achse?|Bei 4|Bei −1|Bei −4|Bei 1|Der y-Achsenabschnitt ist die Zahl ohne x: hier 4.
#Lineare Gleichungen
Löse: 3x + 5 = 20|x = 5|x = 15|x = 25 : 3|x = 4|Minus 5 ergibt 3x = 15. Geteilt durch 3 ergibt x = 5.
Löse: 2 · (x − 1) = 10|x = 6|x = 5|x = 4|x = 11|Geteilt durch 2: x − 1 = 5. Plus 1: x = 6.
Löse: 5x − 7 = 2x + 8|x = 5|x = 3|x = 15|x = 1|Minus 2x: 3x − 7 = 8. Plus 7: 3x = 15. Also x = 5.
Welche Umformung ist bei Gleichungen nicht erlaubt?|Beide Seiten mit 0 multiplizieren|Auf beiden Seiten 3 addieren|Beide Seiten durch 2 teilen|Auf beiden Seiten x abziehen|Mit 0 multipliziert wird alles zu 0 = 0. Dann ist die Information weg.
Löse: 4x = −12|x = −3|x = 3|x = −8|x = −48|−12 geteilt durch 4 ist −3.
#Lineare Gleichungssysteme
Löse: x + y = 10 und x − y = 2|x = 6, y = 4|x = 4, y = 6|x = 5, y = 5|x = 8, y = 2|Addiert man beide Gleichungen, ergibt sich 2x = 12, also x = 6 und y = 4.
Was ist bei der grafischen Lösung die Lösung des Gleichungssystems?|Der Schnittpunkt der beiden Geraden|Der Schnittpunkt mit der y-Achse|Die Steigung der ersten Geraden|Der Ursprung des Koordinatensystems|Im Schnittpunkt erfüllen x und y beide Gleichungen gleichzeitig.
Die beiden Geraden sind parallel und verschieden. Wie viele Lösungen gibt es?|Keine Lösung|Genau eine Lösung|Genau zwei Lösungen|Unendlich viele Lösungen|Parallele Geraden schneiden sich nie. Darum gibt es keine Lösung.
Die beiden Geraden liegen genau aufeinander. Wie viele Lösungen gibt es?|Unendlich viele Lösungen|Keine Lösung|Genau eine Lösung|Genau zwei Lösungen|Jeder Punkt der Geraden erfüllt beide Gleichungen.
Was macht man beim Einsetzungsverfahren?|Eine Gleichung auflösen und in die andere einsetzen|Beide Gleichungen voneinander abziehen|Beide Geraden zeichnen und ablesen|Beide Gleichungen mit 0 multiplizieren|Man löst z. B. nach y auf und setzt diesen Term in die andere Gleichung ein.
Was macht man beim Gleichsetzungsverfahren?|Beide nach derselben Variable auflösen und gleichsetzen|Eine Zahl für x raten|Beide Gleichungen addieren|Nur die erste Gleichung lösen|Zum Beispiel y = … und y = …. Dann setzt man die beiden rechten Seiten gleich.
Löse: y = 2x und x + y = 9|x = 3, y = 6|x = 6, y = 3|x = 2, y = 7|x = 4, y = 5|Einsetzen: x + 2x = 9, also 3x = 9 und x = 3. Dann ist y = 6.
#Mehrstufige Zufallsversuche
Was besagt die Pfadmultiplikationsregel?|Wahrscheinlichkeiten entlang eines Pfades multipliziert man|Wahrscheinlichkeiten entlang eines Pfades addiert man|Man zählt nur die Äste|Man nimmt immer den größten Wert|Die Wahrscheinlichkeit für einen Pfad ist das Produkt der Zahlen an seinen Ästen.
Was besagt die Pfadadditionsregel?|Die Wahrscheinlichkeiten passender Pfade addiert man|Die Äste eines Pfades multipliziert man|Man teilt durch die Anzahl der Pfade|Man zieht die Pfade voneinander ab|Gehören mehrere Pfade zu einem Ereignis, zählt man ihre Wahrscheinlichkeiten zusammen.
Eine Münze wird zweimal geworfen. Wie wahrscheinlich ist zweimal Kopf?|1/4|1/2|1/3|2/4|1/2 · 1/2 = 1/4.
In einer Urne sind 3 rote und 2 blaue Kugeln. Du ziehst zwei ohne Zurücklegen. Wie wahrscheinlich sind beide rot?|3/10|9/25|6/25|1/2|3/5 · 2/4 = 6/20 = 3/10. Beim zweiten Zug ist eine rote Kugel weniger drin.
Was ist beim Ziehen mit Zurücklegen besonders?|Die Wahrscheinlichkeiten bleiben bei jedem Zug gleich|Die Wahrscheinlichkeiten werden immer kleiner|Man kann dieselbe Kugel nie wieder ziehen|Es gibt kein Baumdiagramm|Die Kugel kommt zurück. Darum ist der Inhalt der Urne bei jedem Zug gleich.
Wie groß ist die Summe der Wahrscheinlichkeiten an allen Ästen, die von einem Punkt ausgehen?|1|0|0,5|100|Einer der Äste passiert sicher. Darum ergeben sie zusammen 1 (also 100 %).
@8.2 Deutsch
#Drama
Wie heißt die größte Einheit eines Dramas?|Akt|Szene|Strophe|Kapitel|Ein Drama ist in Akte gegliedert. Jeder Akt besteht aus Szenen.
Was ist ein Monolog?|Eine Figur spricht allein|Zwei Figuren streiten|Der Chor singt|Der Vorhang fällt|Im Monolog spricht eine Figur mit sich selbst oder zum Publikum.
Was ist ein Dialog?|Ein Gespräch zwischen Figuren|Eine Rede einer einzigen Figur|Eine Bühnenbeschreibung|Ein Lied am Ende|Im Dialog reden zwei oder mehr Figuren miteinander.
Was sind Regieanweisungen?|Hinweise zu Bühne, Handlung und Sprechweise|Die Texte, die gesprochen werden|Die Namen der Schauspieler|Der Preis für die Eintrittskarte|Regieanweisungen sagen, wie gespielt werden soll. Sie werden nicht gesprochen.
Was fehlt im Drama im Unterschied zur Erzählung?|Ein Erzähler|Figuren|Handlung|Gespräche|Im Drama erfährt man alles über die Reden der Figuren und die Bühne.
Wozu dient szenisches Spiel im Unterricht?|Figuren und ihre Gefühle besser verstehen|Den Text schneller auswendig lernen|Die Rechtschreibung üben|Die Noten verbessern|Wer eine Szene nachspielt, versetzt sich in die Figuren hinein.
#Zeitungstexte
Was ist typisch für eine Reportage?|Anschauliche Eindrücke direkt vom Ort|Nur nackte Zahlen ohne Bilder|Ein Gedicht mit Reim|Eine kurze Wettervorhersage|Die Reportage lässt die Leser miterleben, wie es vor Ort ist.
Wie beginnt eine Reportage oft?|Mit einem szenischen Einstieg|Mit einer Tabelle|Mit einem Inhaltsverzeichnis|Mit der Unterschrift|Ein lebendiger Einstieg zieht die Leser direkt ins Geschehen.
Wie ist ein Interview aufgebaut?|Fragen und Antworten im Wechsel|Ein langer Text ohne Absätze|Nur Überschriften|Ein Bericht in der Ich-Form|Im Interview fragt jemand und eine andere Person antwortet.
Was ist ein Leserbrief?|Die Meinung eines Lesers zu einem Thema|Ein Bericht der Redaktion|Eine Werbeanzeige|Eine Liste der Fernsehsendungen|Leser schreiben an die Zeitung, oft als Antwort auf einen Artikel.
Welche dieser Textsorten ist meinungsbetont?|Leserbrief|Nachricht|Wetterbericht|Fahrplan|Im Leserbrief sagt jemand offen seine Meinung. Eine Nachricht soll sachlich sein.
#Medien
Wie prüfst du, ob eine Information im Internet zuverlässig ist?|Quelle prüfen und mit anderen vergleichen|Auf die Anzahl der Likes achten|Der ersten Seite immer glauben|Nur auf die Farben achten|Gute Infos haben eine klare Quelle und stehen auch woanders so.
Woran kann man eine Falschmeldung oft erkennen?|Reißerische Überschrift ohne Quellenangabe|Ein Impressum mit Adresse|Mehrere seriöse Quellen|Ein sachlicher Ton|Falschmeldungen wollen aufregen. Belege fehlen häufig.
Was ist im Film ein Schnitt?|Der Übergang von einer Einstellung zur nächsten|Eine Verletzung beim Dreh|Das Ende des Abspanns|Die Lautstärke der Musik|Beim Schnitt wechselt das Bild von einer Einstellung in die nächste.
Was ist Montage im Film?|Das Zusammenfügen von Einstellungen zu einer Handlung|Das Aufbauen der Kulisse|Der Montag als Drehtag|Das Schminken der Schauspieler|Durch die Montage entsteht aus vielen Einzelbildern eine Geschichte.
Die Kamera dreht sich auf der Stelle von links nach rechts. Wie heißt das?|Schwenk|Zoom|Schnitt|Rückblende|Beim Schwenk bleibt die Kamera am Ort und dreht sich nur.
Was ist ein Beispiel für eine virtuelle Welt?|Die Spielwelt in einem Computerspiel|Ein Wald hinter der Schule|Ein gedrucktes Schulbuch|Ein Fußballplatz|Virtuell heißt: nur digital vorhanden, nicht in der echten Welt.
#Appellative Texte
Was ist das Ziel eines appellativen Textes?|Leser zu etwas bewegen|Nur neutral informieren|Eine Geschichte erfinden|Ein Gedicht reimen|Appell heißt Aufforderung. Der Text will, dass man etwas tut oder denkt.
Welcher Satz ist typisch für einen Aufruf?|Macht alle mit beim Müllsammeln!|Gestern wurde Müll gesammelt.|Müll besteht aus vielen Stoffen.|Es war einmal ein Müllberg.|Aufrufe sprechen direkt an und nutzen oft die Befehlsform.
Welche Form nutzt eine Anzeige oft, um Leser anzusprechen?|Direkte Anrede mit „du“ oder „Sie“|Lange Fachwörterlisten|Nur die Vergangenheitsform|Keine Überschrift|Die direkte Anrede fühlt sich persönlich an und weckt Aufmerksamkeit.
#Wortbedeutung
Was ist der Oberbegriff zu Apfel, Birne und Kirsche?|Obst|Gemüse|Baum|Süßigkeit|Obst ist der Oberbegriff. Apfel, Birne und Kirsche sind Unterbegriffe.
Welches Wort ist ein Synonym zu „beginnen“?|anfangen|aufhören|warten|beenden|Synonyme haben fast die gleiche Bedeutung.
Welches Wort ist ein Antonym zu „laut“?|leise|schrill|kräftig|deutlich|Ein Antonym ist das Gegenwort.
Welcher Ausdruck ist eine Metapher?|Er hat ein Herz aus Stein.|Er ist sehr groß.|Er geht nach Hause.|Er isst einen Apfel.|Eine Metapher ist ein sprachliches Bild. Gemeint ist: Er ist gefühllos.
#Sprachvarianten
Welches Wort gehört zur Fachsprache der Mathematik?|Hypotenuse|Kumpel|Moin|krass|Fachsprache benutzt genaue Begriffe eines Fachgebiets.
Welches Wort für Geld ist Umgangssprache?|Kohle|Zahlungsmittel|Währung|Bargeld|„Kohle“ benutzt man locker unter Freunden, nicht in einem Brief an die Schule.
Was ist Ironie?|Man sagt das Gegenteil von dem, was man meint|Man spricht besonders leise|Man benutzt nur Fachwörter|Man redet im Dialekt|Beispiel bei Regen: „Na toll, herrliches Wetter!“
Was bedeutet Sprachwandel?|Sprache verändert sich im Laufe der Zeit|Man wechselt die Schule|Man lernt eine Fremdsprache|Man schreibt in Schönschrift|Wörter, Bedeutungen und Schreibweisen ändern sich über die Jahrhunderte.
Wo benutzt man am ehesten Standardsprache?|In einem Referat vor der Klasse|Beim Quatschen in der Pause|In einer Sprachnachricht an Freunde|Beim Spielen im Garten|In offiziellen Situationen spricht man Standardsprache, also Hochdeutsch.
@8.2 Englisch
#Present perfect progressive
Wie bildet man das present perfect progressive?|have/has been + ing-Form|had + past participle|was/were + ing-Form|will be + ing-Form|Beispiel: I have been waiting for an hour.
I ___ for two hours.|have been waiting|am waiting since|waited since|have wait|Die Handlung dauert schon zwei Stunden an. Die Dauer steht im Vordergrund.
Wofür benutzt man das present perfect progressive?|Für Handlungen, die schon länger andauern|Für abgeschlossene Ereignisse von 1990|Für Pläne für morgen|Für Befehle|Es betont, wie lange etwas schon geht, oft bis jetzt.
How long ___ English?|have you been learning|are you learning|did you learning|you have learn|Frage nach der Dauer bis heute: have you been + ing.
She has been running ___ 8 o'clock.|since|for|ago|during|„since“ steht vor einem Zeitpunkt, „for“ vor einem Zeitraum.
We have been playing ___ three hours.|for|since|ago|at|Drei Stunden sind ein Zeitraum. Dafür benutzt man „for“.
#Gerund and infinitive
I enjoy ___.|swimming|to swim|swim|swam|Nach „enjoy“ folgt das gerund (ing-Form).
She wants ___ a doctor.|to become|becoming|become|became|Nach „want“ folgt to + Infinitiv.
He is good at ___ football.|playing|to play|play|played|Nach einer Präposition wie „at“ steht das gerund.
We decided ___ the bus.|to take|taking|take|took|Nach „decide“ folgt to + Infinitiv.
Please stop ___!|talking|talk|talked|to talks|„Stop talking“ heißt: Hör auf zu reden. Nach stop steht hier das gerund.
I'm looking forward to ___ you.|seeing|see|saw|be see|Bei „look forward to“ ist „to“ eine Präposition. Danach kommt das gerund.
Welcher Satz benutzt ein gerund als Subjekt?|Reading is fun.|I read a book.|She will read.|Read this!|„Reading“ ist hier das Subjekt des Satzes.
#Reported speech
„I am tired,“ she said. Wie lautet das in indirekter Rede?|She said that she was tired.|She said that I am tired.|She said that she is tire.|She says that I was tired.|Pronomen ändern sich (I zu she), und die Zeit rückt zurück (am zu was).
„We like pizza,“ they said. In indirekter Rede:|They said they liked pizza.|They said we like pizza.|They said they likes pizza.|They said we liked pizza.|we wird zu they, like wird zu liked.
Tom says: „I am hungry.“ Wie wird „I“ in der indirekten Rede?|he|I|you|we|Man erzählt über Tom, also: Tom said that he was hungry.
Was wird aus „now“ in der indirekten Rede nach „said“?|then|tomorrow|ago|later|Auch Zeitangaben verschieben sich: now wird zu then.
Mit welchem Verb gibt man eine Frage wieder?|asked|told|answered|shouted|Beispiel: She asked where I lived.
#Australia
What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth|Viele denken an Sydney, aber die Hauptstadt ist Canberra.
Which Australian animal carries its baby in a pouch?|Kangaroo|Emu|Crocodile|Dingo|Kängurus sind Beuteltiere. Das Junge wächst im Beutel auf.
Who were the first people living in Australia?|Aboriginal peoples|British settlers|Dutch sailors|American cowboys|Aboriginal peoples leben seit Zehntausenden von Jahren in Australien.
What is Uluru?|A huge red rock in central Australia|A big city on the coast|A famous Australian river|A kind of kangaroo|Uluru ist ein riesiger Sandsteinfelsen. Für Aboriginal peoples ist er heilig.
#Sport
Cricket is played with ...|a bat and a ball|a racket and a shuttlecock|a stick and a puck|a net and a frisbee|Cricket ist in Australien sehr beliebt. Man spielt mit Schläger und Ball.
#Jobs
Was bedeutet „job application“?|Bewerbung|Arbeitsvertrag|Kündigung|Gehalt|Mit einer application bewirbt man sich um eine Stelle.
Was ist ein „CV“?|Lebenslauf|Zeugnis|Stellenanzeige|Firmenwagen|CV steht für curriculum vitae, auf Deutsch Lebenslauf.
#Discussions
Welche Wendung nutzt man, um seine Meinung zu sagen?|In my opinion, ...|Once upon a time, ...|See you later, ...|Nice to meet you, ...|„In my opinion“ heißt „meiner Meinung nach“.
Wie widersprichst du höflich?|I see your point, but ...|You are totally stupid.|Shut up, please.|Whatever, I don't care.|So zeigst du Respekt und bringst trotzdem deine Meinung ein.
Wie fragst du nach der Meinung einer anderen Person?|What do you think about it?|Where do you live?|How old are you?|What time is it?|Damit lädst du die andere Person ein, ihre Meinung zu sagen.
@8.2 Biologie
#Leben im Wald
Welche Schicht des Waldes liegt direkt auf dem Waldboden?|Moosschicht|Krautschicht|Strauchschicht|Baumschicht|Von unten nach oben: Moos-, Kraut-, Strauch- und Baumschicht.
Welche ist die höchste Schicht im Wald?|Baumschicht|Strauchschicht|Krautschicht|Moosschicht|Die Kronen der Bäume bilden das oberste Stockwerk.
Warum blühen Frühblüher wie das Buschwindröschen so früh?|Vor dem Laubaustrieb bekommen sie viel Licht|Weil es im Frühling am kältesten ist|Weil dann keine Insekten da sind|Weil sie im Sommer schlafen müssen|Sobald die Bäume Blätter haben, wird es am Boden dunkel.
#Ökosystem
Woraus besteht ein Ökosystem?|Aus Lebensraum und Lebensgemeinschaft|Nur aus Pflanzen|Nur aus Tieren|Nur aus Boden und Wasser|Ökosystem = Biotop (Lebensraum) + Biozönose (alle Lebewesen).
Welcher ist ein abiotischer (unbelebter) Umweltfaktor?|Licht|Fressfeinde|Konkurrenten|Parasiten|Abiotisch sind Licht, Temperatur, Wasser und Boden.
Welcher ist ein biotischer (belebter) Umweltfaktor?|Fressfeinde|Temperatur|Niederschlag|Bodenart|Biotische Faktoren gehen von anderen Lebewesen aus.
#Nahrungsbeziehungen
Wer sind im Wald die Produzenten?|Pflanzen|Füchse|Pilze|Raupen|Pflanzen stellen durch Fotosynthese Nährstoffe her.
Was sind Konsumenten erster Ordnung?|Pflanzenfresser|Fleischfresser|Zersetzer|Grüne Pflanzen|Sie fressen die Produzenten direkt, zum Beispiel Rehe oder Raupen.
Was machen Destruenten wie Pilze und Bakterien?|Sie zersetzen tote Pflanzen und Tiere|Sie betreiben Fotosynthese|Sie jagen Pflanzenfresser|Sie bestäuben Blüten|Sie machen aus totem Material wieder Mineralstoffe für die Pflanzen.
Welche Nahrungskette ist richtig?|Eichenblatt → Raupe → Meise → Sperber|Meise → Raupe → Eichenblatt → Sperber|Sperber → Meise → Raupe → Eichenblatt|Raupe → Eichenblatt → Sperber → Meise|Der Pfeil zeigt: wird gefressen von. Am Anfang steht die Pflanze.
Was ist ein Nahrungsnetz?|Viele miteinander verknüpfte Nahrungsketten|Ein Netz, mit dem man Tiere fängt|Eine einzige kurze Kette|Ein Spinnennetz im Wald|Die meisten Tiere fressen mehrere Arten. So entsteht ein Netz.
Was passiert zuerst, wenn alle Füchse aus einem Wald verschwinden?|Die Zahl der Mäuse steigt|Die Zahl der Mäuse sinkt|Die Bäume wachsen schneller|Nichts verändert sich|Den Mäusen fehlt ein Fressfeind. Sie vermehren sich stärker.
Was passiert mit der Energie entlang einer Nahrungskette?|Auf jeder Stufe geht ein Großteil verloren|Sie wird auf jeder Stufe mehr|Sie bleibt immer gleich|Sie wird von Destruenten verdoppelt|Jedes Lebewesen verbraucht viel Energie selbst. Nur etwa ein Zehntel geht weiter.
#Angepasstheiten
Wie ist der Buntspecht an das Leben am Baum angepasst?|Meißelschnabel und Stützschwanz|Schwimmhäute an den Füßen|Ein langer Rüssel|Flossen statt Flügel|Mit dem Schnabel hackt er Löcher, der Schwanz stützt ihn am Stamm.
Wie überwintert der Igel?|Er hält Winterschlaf|Er zieht nach Süden|Er bleibt ganz normal aktiv|Er lebt im Wasser|Im Winterschlaf sinken Herzschlag und Körpertemperatur stark ab.
Wie überwintert das Eichhörnchen?|Es hält Winterruhe und nutzt Vorräte|Es hält tiefen Winterschlaf|Es zieht nach Afrika|Es erstarrt wie ein Frosch|Bei der Winterruhe wacht es oft auf und frisst von seinen Verstecken.
Wie sehen Schattenblätter im Vergleich zu Sonnenblättern aus?|Größer und dünner|Kleiner und dicker|Immer rot gefärbt|Ganz ohne Chlorophyll|Große, dünne Blätter fangen auch wenig Licht noch gut ein.
Warum kann eine Eule fast lautlos fliegen?|Ihre Federn haben weiche, gezähnte Ränder|Sie schlägt nie mit den Flügeln|Sie hat keine Federn|Sie fliegt nur am Tag|Die besonderen Federränder dämpfen das Fluggeräusch.
Wozu hat ein Rehkitz ein geflecktes Fell?|Zur Tarnung im Licht und Schatten|Um Fressfeinde anzulocken|Um besser zu schwimmen|Um im Winter zu schwitzen|Die hellen Flecken sehen aus wie Sonnenflecken am Waldboden.
#Nachhaltigkeit und Waldschutz
Was bedeutet nachhaltige Forstwirtschaft?|Nicht mehr Holz fällen als nachwächst|Möglichst viele Bäume auf einmal fällen|Nur Nadelbäume pflanzen|Den Wald ganz einzäunen|So bleibt der Wald auch für spätere Generationen erhalten.
Aus welchem Bereich stammt der Begriff „Nachhaltigkeit“?|Aus der Forstwirtschaft|Aus der Raumfahrt|Aus dem Fußball|Aus der Musik|Hans Carl von Carlowitz forderte 1713, den Wald nachhaltig zu nutzen.
Warum ist ein Mischwald oft stabiler als eine Fichten-Monokultur?|Er übersteht Stürme und Schädlinge besser|Er wächst nur halb so hoch|Er braucht kein Wasser|Er hat keine Tiere|Viele Baumarten verteilen das Risiko. Ein Schädling trifft nicht alle.
Warum ist der Wald wichtig für das Klima?|Bäume speichern Kohlenstoff im Holz|Bäume erzeugen Kohlenstoffdioxid aus Licht|Wälder machen die Luft wärmer|Wälder verbrauchen Sauerstoff|Bei der Fotosynthese binden Bäume CO₂ und speichern es lange.
Warum lässt man Totholz im Wald liegen?|Es ist Lebensraum für viele Tiere und Pilze|Weil es niemand wegräumen will|Weil es den Wald schöner riecht|Weil es Feuer verhindert|Käfer, Pilze und Spechte nutzen totes Holz als Nahrung und Wohnung.
Wie verhältst du dich im Wald richtig?|Auf den Wegen bleiben und keinen Müll lassen|Laut rufen, um Tiere zu sehen|Junge Bäume als Andenken ausgraben|Ein kleines Lagerfeuer machen|So störst du Tiere nicht und schützt die Pflanzen.
@8.2 Physik
#Geradlinige Bewegungen
Wie berechnet man die Geschwindigkeit?|v = s : t|v = s · t|v = t : s|v = s + t|Geschwindigkeit ist Weg geteilt durch Zeit.
Jana läuft 100 m in 20 s. Wie schnell ist sie im Durchschnitt?|5 m/s|2000 m/s|0,2 m/s|120 m/s|v = 100 m : 20 s = 5 m/s.
Wie viel sind 72 km/h in m/s?|20 m/s|72 m/s|7,2 m/s|259 m/s|Man teilt km/h durch 3,6: 72 : 3,6 = 20 m/s.
Im Zeit-Weg-Diagramm siehst du eine steigende Gerade. Was bedeutet das?|Eine Bewegung mit gleichbleibender Geschwindigkeit|Der Körper steht still|Der Körper wird immer schneller|Der Körper fällt nach unten|In gleichen Zeiten wird der gleiche Weg zurückgelegt.
Im Zeit-Weg-Diagramm ist die Linie waagerecht. Was macht der Körper?|Er steht still|Er fährt sehr schnell|Er bremst stark|Er beschleunigt|Der Weg ändert sich nicht. Also bewegt sich der Körper nicht.
Was ist Beschleunigung?|Die Änderung der Geschwindigkeit pro Zeit|Der zurückgelegte Weg|Die Masse eines Körpers|Die Zeit bis zum Ziel|Die Einheit ist m/s². Sie sagt, wie schnell man schneller wird.
Ein Auto fährt in 10 s von 0 auf 20 m/s. Wie groß ist die Beschleunigung?|2 m/s²|200 m/s²|0,5 m/s²|30 m/s²|a = 20 m/s : 10 s = 2 m/s².
Im Zeit-Geschwindigkeit-Diagramm ist die Linie waagerecht. Was bedeutet das?|Die Geschwindigkeit bleibt gleich|Der Körper steht immer still|Der Körper wird schneller|Der Körper fährt rückwärts|Die Geschwindigkeit ändert sich nicht. Die Bewegung ist gleichförmig.
#Trägheit und Masse
Was bedeutet Trägheit?|Ein Körper behält seine Bewegung ohne Kraft bei|Ein Körper wird von allein langsamer|Ein Körper ist faul|Ein Körper verliert Masse|Ohne Kraft bleibt ein ruhender Körper ruhig und ein bewegter in Bewegung.
Warum kippst du bei einer Vollbremsung im Bus nach vorn?|Wegen deiner Trägheit|Weil der Bus dich schiebt|Wegen der Schwerkraft nach vorn|Weil der Fahrer bremst und zieht|Dein Körper will sich weiter bewegen, obwohl der Bus bremst.
In welcher Einheit misst man die Masse?|Kilogramm|Newton|Meter|Joule|Die Masse wird in kg angegeben, die Kraft in Newton.
Ein Astronaut hat auf der Erde 70 kg Masse. Welche Masse hat er auf dem Mond?|70 kg|etwa 12 kg|0 kg|etwa 420 kg|Die Masse bleibt überall gleich. Nur die Gewichtskraft ändert sich.
#Kraft
In welcher Einheit misst man Kräfte?|Newton|Kilogramm|Watt|Volt|Die Einheit der Kraft ist Newton (N).
Was können Kräfte bewirken?|Bewegungsänderung oder Verformung|Nur Erwärmung|Nur Licht|Nur Geräusche|Kräfte bremsen, beschleunigen, lenken oder verformen Körper.
#Hookesches Gesetz und Gewichtskraft
Was sagt das hookesche Gesetz?|Die Verlängerung der Feder ist proportional zur Kraft|Jede Feder reißt bei 1 N|Die Feder wird bei Kraft kürzer|Die Kraft hat keinen Einfluss|Doppelte Kraft gibt doppelte Verlängerung, solange die Feder nicht überdehnt wird.
Eine Feder dehnt sich bei 1 N um 2 cm. Wie weit bei 3 N?|6 cm|5 cm|3 cm|1,5 cm|Dreifache Kraft gibt dreifache Verlängerung: 3 · 2 cm = 6 cm.
Wie berechnet man die Gewichtskraft?|F = m · g|F = m : g|F = m + g|F = g : m|Masse mal Ortsfaktor ergibt die Gewichtskraft.
Wie groß ist der Ortsfaktor g auf der Erde ungefähr?|9,81 N/kg|1,62 N/kg|100 N/kg|0,98 N/kg|Auf der Erde wirkt auf 1 kg eine Gewichtskraft von etwa 9,81 N.
Welche Gewichtskraft hat ein Körper mit 5 kg auf der Erde ungefähr?|49 N|5 N|0,5 N|490 N|F = 5 kg · 9,81 N/kg ≈ 49 N.
Warum ist man auf dem Mond leichter?|Der Ortsfaktor ist dort kleiner|Die Masse wird dort kleiner|Es gibt dort keine Luft|Der Mond dreht sich schneller|Auf dem Mond ist g nur etwa 1,6 N/kg. Die Gewichtskraft ist kleiner.
#Kräfte als Pfeile
Was zeigt die Länge eines Kraftpfeils?|Wie groß die Kraft ist|Wie schwer der Körper ist|Wie lange die Kraft wirkt|Welche Farbe der Körper hat|Länge zeigt den Betrag, die Pfeilspitze zeigt die Richtung.
Zwei Kräfte von 3 N und 4 N wirken in dieselbe Richtung. Wie groß ist die Ersatzkraft?|7 N|1 N|12 N|5 N|Gleiche Richtung: Man addiert, 3 N + 4 N = 7 N.
10 N ziehen nach rechts, 6 N nach links. Wie groß ist die Ersatzkraft?|4 N nach rechts|16 N nach rechts|4 N nach links|0 N|Entgegengesetzt: Man subtrahiert, 10 N − 6 N = 4 N in Richtung der größeren Kraft.
Wann herrscht Kräftegleichgewicht?|Gleich große, entgegengesetzte Kräfte am selben Körper|Wenn nur eine Kraft wirkt|Wenn zwei Kräfte in dieselbe Richtung zeigen|Wenn ein Körper beschleunigt|Die Kräfte heben sich auf. Der Körper ändert seine Bewegung nicht.
Was besagt das Wechselwirkungsprinzip?|Zu jeder Kraft gibt es eine gleich große Gegenkraft|Kräfte wirken immer nur einseitig|Die Gegenkraft ist immer doppelt so groß|Kräfte verschwinden nach kurzer Zeit|Drückst du gegen eine Wand, drückt die Wand gleich stark zurück.
#Sicherheit im Straßenverkehr
Woraus setzt sich der Anhalteweg zusammen?|Reaktionsweg plus Bremsweg|Nur aus dem Bremsweg|Bremsweg minus Reaktionsweg|Nur aus dem Reaktionsweg|Erst reagiert man, dann bremst das Auto. Beides zusammen ist der Anhalteweg.
Wie ändert sich der Bremsweg bei doppelter Geschwindigkeit?|Er wird viermal so lang|Er wird doppelt so lang|Er bleibt gleich|Er wird halb so lang|Der Bremsweg wächst mit dem Quadrat der Geschwindigkeit.
Warum schützt der Sicherheitsgurt?|Er hält den trägen Körper beim Aufprall fest|Er macht das Auto schneller|Er verringert die Masse|Er verhindert das Bremsen|Ohne Gurt würde der Körper wegen der Trägheit weiter nach vorn fliegen.
@8.2 Chemie
#Oxidation und Reduktion
Was ist eine Oxidation im Sinne der Sauerstoffübertragung?|Eine Reaktion, bei der ein Stoff Sauerstoff aufnimmt|Eine Reaktion, bei der ein Stoff Sauerstoff abgibt|Das Schmelzen eines Stoffes|Das Lösen von Salz in Wasser|Zum Beispiel: Magnesium nimmt Sauerstoff auf und wird zu Magnesiumoxid.
Was ist eine Reduktion?|Ein Stoff gibt Sauerstoff ab|Ein Stoff nimmt Sauerstoff auf|Ein Stoff wird kleiner gesägt|Ein Stoff verdampft|Ein Oxid wird reduziert, wenn ihm der Sauerstoff entzogen wird.
Was ist eine Redoxreaktion?|Oxidation und Reduktion laufen gleichzeitig ab|Eine Reaktion ganz ohne Sauerstoff|Nur eine Oxidation|Eine Reaktion, die rot leuchtet|Was ein Stoff an Sauerstoff abgibt, nimmt der andere auf.
Kupferoxid reagiert mit Eisen zu Kupfer und Eisenoxid. Welcher Stoff wird reduziert?|Kupferoxid|Eisen|Eisenoxid|Kupfer|Kupferoxid gibt seinen Sauerstoff an das Eisen ab.
Was ist ein Reduktionsmittel?|Ein Stoff, der einem Oxid den Sauerstoff entzieht|Ein Stoff, der Sauerstoff abgibt|Ein Mittel zum Abnehmen|Ein Stoff, der nicht reagiert|Das Reduktionsmittel nimmt den Sauerstoff auf und wird selbst oxidiert.
Was ist das Rosten von Eisen?|Eine langsame Oxidation|Eine schnelle Reduktion|Ein Schmelzvorgang|Eine Verdunstung|Eisen reagiert mit Sauerstoff und Wasser langsam zu Rost.
Welcher Stoff entsteht, wenn Magnesium verbrennt?|Magnesiumoxid|Magnesiumsulfid|Kohlenstoffdioxid|Wasser|Magnesium verbindet sich mit Sauerstoff zu weißem Magnesiumoxid.
Welches Metall ist ein Edelmetall und reagiert kaum mit Sauerstoff?|Gold|Magnesium|Natrium|Eisen|Gold rostet nicht und bleibt glänzend.
Beim Thermitverfahren reagiert Aluminium mit Eisenoxid. Was macht das Aluminium?|Es entzieht dem Eisenoxid den Sauerstoff|Es gibt Sauerstoff an das Eisen ab|Es schmilzt ohne zu reagieren|Es kühlt das Eisen ab|Aluminium ist unedler als Eisen und wirkt als Reduktionsmittel.
#Metallgewinnung
Was gewinnt man im Hochofen?|Eisen aus Eisenerz|Gold aus Sand|Salz aus Meerwasser|Glas aus Quarz|Im Hochofen wird Eisenoxid zu Eisen reduziert.
Welcher Stoff wirkt im Hochofen hauptsächlich als Reduktionsmittel?|Kohlenstoffmonoxid aus Koks|Sauerstoff aus der Luft|Wasser aus dem Regen|Kalk aus Gestein|Koks verbrennt zu Kohlenstoffmonoxid, das dem Erz den Sauerstoff entzieht.
Wie heißt das Produkt, das unten aus dem Hochofen fließt?|Roheisen|Edelstahl|Rost|Kupfer|Roheisen enthält noch viel Kohlenstoff und ist spröde.
Wie wird aus Roheisen Stahl?|Man senkt den Kohlenstoffanteil|Man fügt mehr Kohlenstoff hinzu|Man lässt es rosten|Man löst es in Wasser|Mit weniger Kohlenstoff wird das Eisen zäh und formbar.
Was ist ein Erz?|Gestein mit einer nutzbaren Metallverbindung|Reines Metall in der Natur|Ein Edelstein|Ein Werkzeug zum Graben|Erze enthalten Metalle oft als Oxide.
#Katalysatoren
Was macht ein Katalysator?|Er senkt die Aktivierungsenergie und wird nicht verbraucht|Er wird bei der Reaktion aufgebraucht|Er verhindert jede Reaktion|Er erhöht die Aktivierungsenergie|Mit Katalysator läuft die Reaktion leichter und schneller ab.
Was ist die Aktivierungsenergie?|Die Energie, die man zum Start einer Reaktion braucht|Die Energie, die am Ende frei wird|Die Energie eines Akkus|Die Masse der Ausgangsstoffe|Wie beim Streichholz: Erst muss man es anreiben, dann brennt es.
Wozu dient der Katalysator im Auto?|Er wandelt giftige Abgase in weniger schädliche um|Er macht das Auto schneller|Er spart Benzin beim Tanken|Er kühlt den Motor|Er hilft, dass giftige Gase wie Kohlenstoffmonoxid umgesetzt werden.
Wie nennt man Katalysatoren im Körper?|Enzyme|Hormone|Vitamine|Mineralien|Enzyme beschleunigen zum Beispiel die Verdauung.
#Stoffkreisläufe
Was passiert mit Kohlenstoffatomen im Kohlenstoffkreislauf?|Sie werden umgebaut, gehen aber nicht verloren|Sie verschwinden bei der Atmung|Sie werden zu Sauerstoffatomen|Sie entstehen jeden Tag neu|Dieselben Atome wandern zwischen Luft, Pflanzen und Tieren.
Was passiert mit dem CO₂, das Tiere ausatmen?|Pflanzen nehmen es bei der Fotosynthese auf|Es verschwindet sofort|Es wird zu Eisen|Es bleibt für immer in der Lunge|Pflanzen bauen daraus wieder Traubenzucker auf.
Wohin gelangt der Kohlenstoff, wenn Holz verbrennt?|Als Kohlenstoffdioxid in die Luft|Als Sauerstoff in die Luft|Er wird komplett vernichtet|Er wird zu Wasser|Beim Verbrennen reagiert der Kohlenstoff mit Sauerstoff zu CO₂.
#Wärme und Energie
Was passiert mit den Teilchen, wenn ein Stoff wärmer wird?|Sie bewegen sich schneller|Sie bleiben ganz still|Sie werden größer|Sie werden weniger|Wärme ist Bewegung der Teilchen. Mehr Wärme heißt mehr Bewegung.
Was ist eine exotherme Reaktion?|Eine Reaktion, die Energie abgibt|Eine Reaktion, die Energie aufnimmt|Eine Reaktion ohne Energie|Eine Reaktion nur im Kühlschrank|Beispiel: Eine Kerze verbrennt und gibt Wärme und Licht ab.
Was ist eine endotherme Reaktion?|Eine Reaktion, die ständig Energie aufnehmen muss|Eine Reaktion, die Wärme abgibt|Eine Reaktion, die explodiert|Eine Reaktion ohne Ausgangsstoffe|Ohne Energiezufuhr hört sie auf, zum Beispiel beim Zerlegen von Wasser.
Wie sieht das Energiediagramm einer exothermen Reaktion aus?|Die Produkte liegen tiefer als die Ausgangsstoffe|Die Produkte liegen höher|Beide liegen genau gleich hoch|Es gibt keine Aktivierungsenergie|Die Differenz wird als Energie an die Umgebung abgegeben.
Bei welcher Temperatur stehen die Teilchen nach dem Modell still?|Bei etwa −273 °C|Bei 0 °C|Bei −100 °C|Bei 100 °C|Das ist der absolute Nullpunkt. Kälter geht es nicht.
@8.2 Erdkunde
#Historische Entwicklung von Städten
Wo wurden früher viele Städte gegründet?|An Flüssen und Handelswegen|Mitten in Sümpfen ohne Wege|Nur auf hohen Berggipfeln|Weit weg von jedem Wasser|Flüsse und Handelswege brachten Waren, Wasser und Händler.
Was ist typisch für eine mittelalterliche Stadt?|Stadtmauer, Marktplatz und Kirche|Hochhäuser und Autobahnen|Flughafen und Bahnhof|Einkaufszentrum am Stadtrand|Die Mauer schützte, der Markt war das Zentrum des Handels.
Was geschah mit den Städten während der Industrialisierung?|Sie wuchsen sehr schnell|Sie wurden leer|Sie blieben genau gleich|Sie wurden alle abgerissen|Viele Menschen zogen vom Land in die Städte, um in Fabriken zu arbeiten.
Was bedeutete der Satz „Stadtluft macht frei“ im Mittelalter?|Leibeigene wurden nach einem Jahr in der Stadt frei|Die Luft in Städten war sauberer|In der Stadt musste man nichts zahlen|Alle Bürger wurden reich|Wer ein Jahr und einen Tag in der Stadt lebte, war nicht mehr leibeigen.
#Gliederung der Stadt
Was findet man vor allem in der City, also der Innenstadt?|Geschäfte, Banken und Verwaltung|Große Bauernhöfe|Viele Einfamilienhäuser mit Garten|Kiesgruben und Felder|Die City ist das Geschäftszentrum mit vielen Arbeitsplätzen.
Wo liegen Gewerbegebiete oft?|Am Stadtrand, nahe an Autobahnen|Mitten in der Altstadt|Direkt am Rathausplatz|In Fußgängerzonen|Dort ist Platz und Lkw kommen gut an.
Was sind Pendler?|Menschen, die zwischen Wohnort und Arbeitsort fahren|Menschen, die nie ihre Stadt verlassen|Uhren in Kirchtürmen|Touristen auf Weltreise|Viele wohnen im Umland und fahren täglich zur Arbeit in die Stadt.
Was bedeutet Suburbanisierung?|Menschen ziehen aus der Stadt ins Umland|Menschen ziehen in U-Bahn-Schächte|Städte werden komplett abgerissen|Dörfer werden zu Großstädten|Im Umland gibt es oft mehr Platz und günstigere Grundstücke.
Warum ist die City nachts oft leer?|Dort wohnen nur wenige Menschen|Nachts ist das Betreten verboten|Dort gibt es keine Straßenlampen|Alle Häuser sind nachts verschlossen|In der City wird vor allem gearbeitet und eingekauft, kaum gewohnt.
#Stadttypen
Was ist typisch für eine orientalische Altstadt?|Basar, enge Gassen und Moschee|Schachbrettstraßen mit Hochhäusern|Eine Plaza mit Kathedrale|Fachwerkhäuser mit Burg|Der Basar (Suk) ist das Handelszentrum, Sackgassen schützen die Wohnviertel.
Was ist typisch für eine nordamerikanische Stadt?|Schachbrettmuster und Hochhäuser im Zentrum|Enge, krumme Gassen und Basar|Eine Stadtmauer rundherum|Viele Kanäle statt Straßen|Die Straßen kreuzen sich rechtwinklig, die Mitte bildet der CBD.
Wofür steht CBD in der Stadtgeographie?|Central Business District|City Bus Depot|Central Bank of Germany|Community Building Design|Das ist das Geschäftszentrum einer nordamerikanischen Stadt.
Was liegt im Zentrum einer typischen lateinamerikanischen Stadt?|Eine Plaza mit Kirche und Regierungsgebäuden|Ein Basar mit Moschee|Ein großer Hafen|Ein Hochhausviertel ohne Plätze|Die spanischen Kolonialherren legten Städte um eine Plaza an.
Was sind Marginalsiedlungen, zum Beispiel Favelas?|Selbst gebaute, ärmliche Siedlungen am Stadtrand|Luxusvillen am Strand|Alte Burgen in der Altstadt|Neue Bürotürme im Zentrum|Dort fehlen oft Wasser, Strom und sichere Häuser.
Ab wie vielen Einwohnern spricht man meist von einer Megastadt?|Ab etwa 10 Millionen|Ab 100 000|Ab 1 Million|Ab 100 Millionen|Beispiele sind Tokio, Delhi oder São Paulo.
Welche ist die größte Stadt Deutschlands?|Berlin|Hamburg|München|Hannover|Berlin hat rund 3,7 Millionen Einwohner.
Welche Stadt ist die Landeshauptstadt von Niedersachsen?|Hannover|Braunschweig|Oldenburg|Bremen|Hannover ist Landeshauptstadt. Bremen ist ein eigenes Bundesland.
#Städte heute und in Zukunft
Wie viele Menschen leben heute weltweit in Städten?|Mehr als die Hälfte|Etwa ein Zehntel|Fast niemand|Genau ein Viertel|Seit einigen Jahren leben mehr Menschen in Städten als auf dem Land.
Was ist eine Smart City?|Eine Stadt, die Verkehr und Energie digital steuert|Eine Stadt ohne Strom|Eine Stadt nur für Kinder|Eine Stadt mit besonders kleinen Häusern|Sensoren und Daten sollen das Leben in der Stadt effizienter machen.
Was bedeutet Gentrifizierung?|Ein Viertel wird aufgewertet, Mieten steigen stark|Ein Viertel wird abgerissen|Die Mieten sinken in einem Viertel|Ein Viertel wird zum Park|Alte Bewohner können sich das Viertel oft nicht mehr leisten.
Warum sind Grünflächen in Städten wichtig?|Sie kühlen und bieten Erholung|Sie machen die Stadt heißer|Sie verhindern jeden Verkehr|Sie bringen mehr Lärm|Pflanzen verdunsten Wasser, spenden Schatten und verbessern die Luft.
Was ist mit der „Stadt der kurzen Wege“ gemeint?|Wohnen, Arbeiten und Einkaufen liegen nah beieinander|Alle Straßen sind sehr kurz|Man darf nur kurz parken|Die Stadt ist besonders klein|So kann man viel zu Fuß oder mit dem Rad erledigen.
Was ist eine städtische Wärmeinsel?|Die Stadt ist wärmer als ihr Umland|Eine Insel mit Thermalbad|Ein beheiztes Rathaus|Ein Park mit Heizpilzen|Beton und Asphalt speichern Wärme, es gibt wenig Grün.
Was legt ein Flächennutzungsplan fest?|Wie die Flächen einer Gemeinde genutzt werden|Wie viel Miete jemand zahlt|Welche Busse wann fahren|Wer Bürgermeister wird|Er zeigt, wo Wohnen, Gewerbe, Grün und Verkehr geplant sind.
@8.2 Geschichte
#Geschichte der Energienutzung
Welcher Energieträger war im Mittelalter am wichtigsten?|Holz|Erdöl|Strom|Erdgas|Holz wurde zum Heizen, Kochen und für Werkstätten genutzt.
Was bedeutete Landesausbau im Mittelalter?|Wälder wurden gerodet, um Ackerland zu gewinnen|Neue Autobahnen wurden gebaut|Städte wurden abgerissen|Flüsse wurden zugeschüttet|Die Bevölkerung wuchs und brauchte mehr Felder.
Was versteht man unter Raubbau?|Mehr nutzen, als nachwachsen kann|Einen Überfall auf eine Burg|Das Pflanzen neuer Bäume|Das Sparen von Energie|Raubbau zerstört Ressourcen auf Dauer.
Welcher Energieträger ersetzte in der Industrialisierung zunehmend das Holz?|Steinkohle|Sonnenenergie|Erdgas|Atomkraft|Kohle lieferte viel mehr Energie für Dampfmaschinen und Hochöfen.
Welche Region wurde durch Steinkohlebergbau zum Industriezentrum Deutschlands?|Das Ruhrgebiet|Die Lüneburger Heide|Das Allgäu|Der Schwarzwald|Zechen und Stahlwerke prägten das Ruhrgebiet.
Welche erneuerbaren Energien nutzte man schon vor der Industrialisierung?|Wasser- und Windmühlen|Solaranlagen auf Dächern|Atomkraftwerke|Erdgaskraftwerke|Mühlen mahlten Getreide mit Wind- oder Wasserkraft.
Was war eine Folge der starken Kohleverbrennung im 19. Jahrhundert?|Starke Luftverschmutzung in Industriestädten|Sauberere Luft|Mehr Wälder in Städten|Weniger Krankheiten|Rauch und Ruß machten die Menschen krank.
#Imperialismus
Was versteht man unter Imperialismus?|Das Streben von Staaten nach Kolonien und Weltmacht|Den Handel mit Briefmarken|Die Abschaffung aller Kolonien|Eine Kunstrichtung|Europäische Mächte teilten im 19. Jahrhundert große Teile der Welt unter sich auf.
Welche Motive hatten die Kolonialmächte?|Rohstoffe, Absatzmärkte und Ansehen|Den Kolonien Freiheit schenken|Urlaub machen|Fremde Sprachen lernen|Die Kolonien sollten die Wirtschaft und Macht des Mutterlandes stärken.
Wann fand die Berliner Kongokonferenz statt, auf der Afrika aufgeteilt wurde?|1884/85|1817|1914|1945|Europäische Staaten verhandelten über Afrika, ohne Afrikaner zu fragen.
Welche deutsche Kolonie lag im heutigen Namibia?|Deutsch-Südwestafrika|Deutsch-Ostafrika|Kiautschou|Togo|Deutsch-Ostafrika lag etwa im heutigen Tansania.
Welches Verbrechen beging die deutsche Kolonialmacht 1904 bis 1908?|Den Völkermord an Herero und Nama|Die Gründung eines Freistaats|Den Bau einer Schule für alle|Die Befreiung der Sklaven|Zehntausende Menschen wurden getötet oder starben in der Wüste.
Was behauptete der Sozialdarwinismus?|Völker kämpfen ums Überleben, der Stärkere siegt zu Recht|Alle Menschen sind gleich viel wert|Tiere stammen von Pflanzen ab|Kriege sind immer falsch|Diese falsche Lehre diente dazu, Unterdrückung zu rechtfertigen.
Wofür stand der Ausdruck „Platz an der Sonne“ (1897)?|Für Deutschlands Wunsch nach Kolonien|Für Urlaub am Mittelmeer|Für Solaranlagen|Für einen Platz im Theater|Deutschland wollte wie England und Frankreich Weltmacht werden.
Mit welchem Land lieferte sich Deutschland vor 1914 ein Flottenwettrüsten?|Großbritannien|Schweiz|Österreich|Belgien|Der Bau großer Kriegsschiffe verschärfte die Spannungen.
Welches Land besaß das größte Kolonialreich?|Großbritannien|Deutschland|Italien|Dänemark|Man sagte, im Britischen Weltreich gehe die Sonne nie unter.
#Erster Weltkrieg
In welchem Jahr begann der Erste Weltkrieg?|1914|1918|1939|1871|Der Krieg dauerte von 1914 bis 1918.
Was war der Auslöser des Ersten Weltkriegs?|Das Attentat von Sarajevo auf Franz Ferdinand|Die Reichsgründung 1871|Der Untergang der Titanic|Die Revolution 1848|Der österreichische Thronfolger wurde im Juni 1914 erschossen.
Mit welchem Land bildete Deutschland die Mittelmächte?|Österreich-Ungarn|Frankreich|Großbritannien|Russland|Später kamen das Osmanische Reich und Bulgarien hinzu.
In welchem Jahr fand die Schlacht um Verdun statt?|1916|1914|1918|1940|Hunderttausende Soldaten starben, ohne dass sich die Front stark verschob.
Was kennzeichnete den Stellungskrieg an der Westfront?|Soldaten kämpften jahrelang aus Schützengräben|Schnelle Siege in wenigen Tagen|Kämpfe nur auf dem Meer|Es wurde gar nicht gekämpft|Die Front bewegte sich kaum. Das Leben in den Gräben war grausam.
Welche neuen Waffen kamen im Ersten Weltkrieg zum Einsatz?|Giftgas, Panzer und Flugzeuge|Pfeil und Bogen|Atombomben|Raketen zum Mond|Diese Waffen machten den Krieg besonders zerstörerisch.
In welchem Jahr traten die USA in den Krieg ein?|1917|1914|1916|1919|Ihr Eintritt half den Gegnern Deutschlands, den Krieg zu gewinnen.
Was war das Ziel des Schlieffenplans?|Frankreich schnell besiegen, um einen Zweifrontenkrieg zu vermeiden|England vom Meer aus erobern|Russland zuerst angreifen|Gar nicht kämpfen|Der Plan sah einen Angriff durch das neutrale Belgien vor. Er scheiterte.
Wann endete der Erste Weltkrieg mit einem Waffenstillstand?|November 1918|Mai 1945|August 1914|Januar 1871|Am 11. November 1918 schwiegen die Waffen. 1919 folgte der Vertrag von Versailles.
@8.2 Politik-Wirtschaft
#Konsumentscheidungen Jugendlicher
Was bedeutet Knappheit in der Wirtschaft?|Die Wünsche sind größer als die verfügbaren Mittel|Es gibt von allem genug|Geld spielt keine Rolle|Alle Waren sind kostenlos|Weil Geld knapp ist, muss man entscheiden, was man kauft.
Was ist der Unterschied zwischen Bedürfnis und Bedarf?|Bedarf ist ein Bedürfnis, für das man Geld hat|Es gibt keinen Unterschied|Bedarf ist immer größer als Bedürfnis|Bedürfnis ist nur für Erwachsene|Erst mit Kaufkraft wird aus einem Wunsch ein Bedarf.
Welches ist ein Grundbedürfnis?|Essen und Trinken|Eine Spielkonsole|Markenturnschuhe|Ein Konzertticket|Grundbedürfnisse sind lebensnotwendig.
Was sind Opportunitätskosten?|Der Verzicht auf die nächstbeste Möglichkeit|Die Mehrwertsteuer|Die Versandkosten|Ein Rabatt beim Kauf|Kaufst du ein Spiel, kannst du mit dem Geld nicht mehr ins Kino.
Wozu hilft ein Haushaltsbuch?|Einnahmen und Ausgaben im Blick zu behalten|Rezepte aufzuschreiben|Hausaufgaben zu erledigen|Die Wohnung zu putzen|So siehst du, wofür dein Taschengeld wirklich draufgeht.
#Werbung und Konsumverhalten
Wofür steht die AIDA-Formel in der Werbung?|Attention, Interest, Desire, Action|Angebot, Inhalt, Datum, Adresse|Art, Idee, Design, Aktion|Anfang, Inhalt, Dauer, Abschluss|Werbung will auffallen, Interesse und Wunsch wecken und zum Kauf führen.
Was ist das Hauptziel von Werbung?|Einen Kaufwunsch wecken|Neutral über Produkte informieren|Vom Kauf abraten|Preise senken|Werbung soll dich dazu bringen, ein Produkt zu kaufen.
Was muss bei bezahlter Werbung von Influencern zu sehen sein?|Ein Hinweis wie „Werbung“ oder „Anzeige“|Gar nichts|Nur das Alter des Influencers|Die Telefonnummer der Firma|Werbung muss erkennbar sein, damit niemand getäuscht wird.
Warum kaufen Jugendliche oft Markenprodukte?|Um zu einer Gruppe dazuzugehören|Weil sie immer billiger sind|Weil es Gesetz ist|Weil sie länger leben|Marken stehen für ein Image. Der Einfluss von Freunden spielt eine große Rolle.
Was ist ein Impulskauf?|Ein spontaner Kauf ohne Planung|Ein Kauf nach langer Überlegung|Ein Kauf auf Raten|Ein Tausch unter Freunden|Süßigkeiten an der Kasse sollen genau solche Käufe auslösen.
#Rechtliche Regeln für Jugendliche
Bis zu welchem Alter ist man geschäftsunfähig?|Bis unter 7 Jahren|Bis unter 12 Jahren|Bis unter 14 Jahren|Bis unter 18 Jahren|Kinder unter 7 können keine gültigen Verträge schließen.
Wer ist beschränkt geschäftsfähig?|Kinder und Jugendliche von 7 bis 17 Jahren|Alle unter 7 Jahren|Alle ab 18 Jahren|Nur Rentner|Sie brauchen für viele Verträge die Zustimmung der Eltern.
Ab welchem Alter ist man voll geschäftsfähig?|Ab 18 Jahren|Ab 14 Jahren|Ab 16 Jahren|Ab 21 Jahren|Mit 18 ist man volljährig und darf alle Verträge selbst schließen.
Wo steht der Taschengeldparagraf?|In § 110 BGB|Im Grundgesetz Artikel 1|In der Schulordnung|Im Strafgesetzbuch|Das BGB ist das Bürgerliche Gesetzbuch.
Eine 14-Jährige kauft von ihrem Taschengeld Kopfhörer für 30 €. Ist der Kauf gültig?|Ja, nach dem Taschengeldparagrafen|Nein, nie ohne Eltern|Nur mit Ausweis|Nur wenn der Laden zustimmt|Wer mit eigenem Taschengeld sofort bar bezahlt, schließt meist einen gültigen Vertrag.
Ein 14-Jähriger kauft ohne Zustimmung der Eltern ein Handy auf Raten. Was gilt?|Der Vertrag ist schwebend unwirksam|Der Vertrag ist sofort gültig|Der Jugendliche muss ins Gefängnis|Der Laden muss das Handy schenken|Ratenkäufe deckt der Taschengeldparagraf nicht ab. Die Eltern müssen zustimmen.
Wie entsteht ein Kaufvertrag?|Durch zwei übereinstimmende Willenserklärungen|Nur durch einen schriftlichen Vertrag|Nur beim Notar|Durch das Betreten eines Ladens|Einer bietet an, der andere nimmt an. Das geht auch mündlich.
#Markt und Preisbildung
Die Nachfrage nach einem Produkt steigt, das Angebot bleibt gleich. Was passiert mit dem Preis?|Er steigt|Er sinkt|Er bleibt immer gleich|Er wird null|Viele wollen das knappe Produkt. Darum können Verkäufer mehr verlangen.
Das Angebot steigt stark, die Nachfrage bleibt gleich. Was passiert mit dem Preis?|Er sinkt|Er steigt|Er verdoppelt sich|Er bleibt immer gleich|Gibt es mehr Ware als Käufer, müssen Verkäufer billiger werden.
Was ist der Gleichgewichtspreis?|Der Preis, bei dem Angebot und Nachfrage gleich sind|Der höchste mögliche Preis|Der Preis im Sonderangebot|Der Preis ohne Steuern|Bei diesem Preis wird die angebotene Menge auch gekauft.
Was ist ein Markt im wirtschaftlichen Sinn?|Jeder Ort, an dem Angebot und Nachfrage zusammentreffen|Nur der Wochenmarkt auf dem Platz|Nur ein Supermarkt|Ein Lager für Waren|Auch ein Onlineshop ist ein Markt.
Was geben Haushalte im einfachen Wirtschaftskreislauf an Unternehmen?|Ihre Arbeitskraft|Fertige Waren|Steuern|Maschinen|Haushalte arbeiten in Unternehmen und bekommen dafür Lohn.
Welcher Geldstrom fließt im einfachen Wirtschaftskreislauf von Unternehmen zu Haushalten?|Löhne und Gehälter|Ausgaben für Konsum|Mieten an den Staat|Taschengeld der Eltern|Mit diesem Einkommen kaufen die Haushalte wieder Güter der Unternehmen.
#Nachhaltiger Konsum
Wofür steht das Fairtrade-Siegel?|Faire Preise und Bedingungen für Erzeuger|Besonders billige Waren|Produkte nur aus Deutschland|Waren ohne Verpackung|Bauern in ärmeren Ländern sollen von ihrer Arbeit leben können.
Welche drei Bereiche gehören zur Nachhaltigkeit?|Ökologisch, sozial und wirtschaftlich|Schnell, billig und bunt|Laut, groß und neu|Sportlich, modisch und digital|Gutes Handeln achtet auf Umwelt, Menschen und Wirtschaft zugleich.
Welches Verhalten ist beim Kleiderkauf nachhaltig?|Kleidung lange tragen oder secondhand kaufen|Jede Woche neue Billigkleidung kaufen|Kleidung nach einmal Tragen wegwerfen|Nur online bestellen und zurückschicken|So werden weniger Rohstoffe, Wasser und Energie verbraucht.
Warum gelten regionale Lebensmittel oft als nachhaltiger?|Sie haben kürzere Transportwege|Sie sind immer teurer|Sie schmecken immer süßer|Sie halten ewig|Weniger Transport bedeutet weniger Abgase.
Welche soziale Folge kann sehr billige Kleidung haben?|Schlechte Arbeitsbedingungen in Fabriken|Höhere Löhne für Näherinnen|Weniger Müll weltweit|Sauberere Flüsse|Niedrige Preise werden oft durch niedrige Löhne erreicht.
@9.1 Mathematik
#Quadratische Funktionen
Wo liegt der Scheitelpunkt der Normalparabel y = x²?|bei (0; 0)|bei (1; 1)|bei (0; 1)|bei (1; 0)|Die Normalparabel hat ihren tiefsten Punkt im Ursprung (0; 0).
#Scheitelpunktform
Welchen Scheitelpunkt hat y = (x − 3)² + 2?|(3; 2)|(−3; 2)|(3; −2)|(2; 3)|In y = (x − d)² + e ist S(d; e). Hier ist d = 3 und e = 2.
Welchen Scheitelpunkt hat y = (x + 1)² − 4?|(−1; −4)|(1; −4)|(−1; 4)|(4; −1)|x + 1 bedeutet x − (−1). Also liegt der Scheitel bei (−1; −4).
#Streckung
Wie sieht y = 2x² im Vergleich zur Normalparabel aus?|schmaler, also gestreckt|breiter, also gestaucht|nach unten geöffnet|nach rechts verschoben|Ein Faktor größer als 1 streckt die Parabel. Sie wird schmaler.
Wie sieht y = 0,5x² im Vergleich zur Normalparabel aus?|breiter, also gestaucht|schmaler, also gestreckt|nach unten geöffnet|nach oben verschoben|Ein Faktor zwischen 0 und 1 staucht die Parabel. Sie wird breiter.
#Öffnung
Was bewirkt das Minus in y = −x²?|Die Parabel ist nach unten geöffnet.|Die Parabel ist nach links verschoben.|Die Parabel ist um 1 nach unten verschoben.|Die Parabel wird breiter.|Ein negativer Faktor spiegelt die Parabel an der x-Achse. Sie öffnet sich nach unten.
#Verschiebung
Wie entsteht y = x² + 3 aus der Normalparabel?|Verschiebung um 3 nach oben|Verschiebung um 3 nach rechts|Verschiebung um 3 nach links|Verschiebung um 3 nach unten|Eine Zahl, die man hinten addiert, verschiebt die Parabel nach oben.
Wie entsteht y = (x − 5)² aus der Normalparabel?|Verschiebung um 5 nach rechts|Verschiebung um 5 nach links|Verschiebung um 5 nach oben|Verschiebung um 5 nach unten|Bei (x − 5)² liegt der Scheitel bei x = 5. Die Parabel rückt nach rechts.
#Nullstellen
Welche Nullstellen hat y = x² − 9?|x = 3 und x = −3|x = 9 und x = −9|nur x = 3|x = 0 und x = 9|x² = 9 hat zwei Lösungen: 3 und −3, denn beide ergeben quadriert 9.
#Faktorisierte Form
Welche Nullstellen hat y = (x − 2)(x + 4)?|x = 2 und x = −4|x = −2 und x = 4|x = 2 und x = 4|x = −2 und x = −4|Ein Produkt ist null, wenn ein Faktor null ist: x − 2 = 0 oder x + 4 = 0.
#Formen
Welche Gleichung ist in faktorisierter Form?|y = 2(x − 1)(x − 5)|y = 2(x − 1)² + 5|y = 2x² − 12x + 10|y = 2x + 5|Die faktorisierte Form ist ein Produkt aus Linearfaktoren. Man sieht die Nullstellen direkt.
#Formen umwandeln
Wie lautet y = (x − 1)² + 3 in allgemeiner Form?|y = x² − 2x + 4|y = x² + 2x + 4|y = x² − 2x + 3|y = x² − x + 4|(x − 1)² = x² − 2x + 1. Dazu 3 addieren ergibt x² − 2x + 4.
#Quadratische Ergänzung
Welche Scheitelpunktform hat y = x² + 6x + 5?|y = (x + 3)² − 4|y = (x + 3)² + 5|y = (x + 6)² − 31|y = (x + 3)² − 9|x² + 6x + 9 = (x + 3)². Weil wir 9 statt 5 haben, ziehen wir 4 ab.
#p-q-Formel
Wie lautet die p-q-Formel für x² + px + q = 0?|x = −p/2 ± √((p/2)² − q)|x = p/2 ± √((p/2)² − q)|x = −p/2 ± √((p/2)² + q)|x = −p ± √(p² − q)|Vorne steht −p/2, unter der Wurzel (p/2)² minus q.
#Quadratische Gleichungen
Welche Lösungen hat x² − 5x + 6 = 0?|x = 2 und x = 3|x = −2 und x = −3|x = 1 und x = 6|x = −1 und x = 6|Probe: 2 · 3 = 6 und 2 + 3 = 5. Also (x − 2)(x − 3) = 0.
#Diskriminante
Wie viele Lösungen gibt es, wenn (p/2)² − q negativ ist?|keine Lösung|genau eine Lösung|zwei Lösungen|unendlich viele Lösungen|Aus einer negativen Zahl kann man keine reelle Wurzel ziehen. Die Parabel trifft die x-Achse nicht.
#Quadratische Gleichungen
Welche Lösung hat x² + 4x + 4 = 0?|nur x = −2|nur x = 2|x = 2 und x = −2|keine Lösung|x² + 4x + 4 = (x + 2)². Das ist nur für x = −2 gleich null.
#Lösen am Graphen
Wo liest man die Lösungen von x² + px + q = 0 am Graphen ab?|an den Schnittpunkten mit der x-Achse|am Schnittpunkt mit der y-Achse|am Scheitelpunkt|an der Symmetrieachse|Die Lösungen sind die Nullstellen. Dort ist y = 0, also auf der x-Achse.
#Nullstellen
Eine nach oben geöffnete Normalparabel hat den Scheitel (0; −1). Wie viele Nullstellen hat sie?|zwei|keine|eine|drei|Der Scheitel liegt unter der x-Achse und die Parabel geht nach oben. Sie schneidet die x-Achse zweimal.
#Optimierung
Ein Rechteck hat 20 m Umfang. Welche Maße ergeben die größte Fläche?|5 m mal 5 m|4 m mal 6 m|3 m mal 7 m|2 m mal 8 m|A = x · (10 − x) ist eine Parabel mit Scheitel bei x = 5. Das Quadrat hat 25 m².
#Modellieren
Ein Ball fliegt nach h(x) = −0,1x² + 2x. Bei welchem x ist er am höchsten?|bei x = 10|bei x = 20|bei x = 5|bei x = 2|Die Nullstellen sind 0 und 20. Der Scheitel liegt genau in der Mitte, bei x = 10.
Ein Ball fliegt nach h(x) = −0,1x² + 2x. Bei welchem x landet er wieder?|bei x = 20|bei x = 10|bei x = 2|bei x = 40|x(−0,1x + 2) = 0 ergibt x = 0 und x = 20.
#Ausgleichsparabel
Wozu dient eine Ausgleichsparabel?|Sie passt möglichst gut zu Messpunkten.|Sie geht genau durch zwei Punkte.|Sie ersetzt eine senkrechte Gerade.|Sie hat immer den Scheitel (0; 0).|Echte Messwerte streuen. Die Ausgleichsparabel beschreibt ihren Verlauf so gut wie möglich.
#Parabeln skizzieren
Wie verläuft y = −(x − 2)² + 1?|Scheitel (2; 1), nach unten geöffnet|Scheitel (−2; 1), nach unten geöffnet|Scheitel (2; 1), nach oben geöffnet|Scheitel (2; −1), nach unten geöffnet|Aus der Scheitelpunktform liest man S(2; 1) ab. Das Minus vorne öffnet die Parabel nach unten.
#Allgemeine Form
Wo schneidet y = x² − 4x + 7 die y-Achse?|bei y = 7|bei y = −4|bei y = 4|bei y = 1|Für x = 0 bleibt nur c übrig. Hier ist c = 7.
@9.1 Deutsch
#Erörterung
Was macht man bei einer antithetischen Erörterung?|Pro und Contra gegeneinander abwägen|nur Argumente für eine Seite sammeln|eine Geschichte nacherzählen|den Inhalt eines Textes zusammenfassen|Antithetisch heißt: These und Gegenthese werden beide betrachtet und abgewogen.
Was unterscheidet die lineare von der antithetischen Erörterung?|Die lineare betrachtet nur eine Seite.|Die lineare hat keinen Schluss.|Die lineare braucht keine Argumente.|Die lineare ist immer in Versen.|Bei der linearen Erörterung werden Argumente nur für oder nur gegen etwas gesammelt.
#Argumentieren
Woraus besteht ein vollständiges Argument?|Behauptung, Begründung, Beispiel|Einleitung, Hauptteil, Schluss|Frage, Antwort, Fazit|Titel, Autor, Thema|Eine Behauptung wird begründet und mit einem Beispiel oder Beleg gestützt.
#Erörterung
Wo steht beim Sanduhr-Aufbau das stärkste Argument der eigenen Meinung?|ganz am Ende des Hauptteils|ganz am Anfang des Hauptteils|genau in der Mitte|in der Einleitung|Was man zuletzt liest, bleibt am besten im Kopf. Darum kommt das stärkste eigene Argument zum Schluss.
Wo formulierst du in einer Erörterung dein begründetes Urteil?|im Schluss|in der Überschrift|im ersten Satz der Einleitung|gar nicht|Im Schluss wägst du ab und sagst, welche Seite dich mehr überzeugt und warum.
#Materialgestützte Erörterung
Wie nutzt man Materialien bei einer materialgestützten Erörterung?|Infos auswählen und die Quelle angeben|Materialien komplett abschreiben|die Materialien nicht beachten|nur die Bilder beschreiben|Du wählst passende Informationen aus, baust sie in Argumente ein und nennst die Herkunft.
#Sachtexte
Zu welcher Textsorte gehört ein Kommentar in der Zeitung?|zu den meinungsbildenden Texten|zu den rein informierenden Texten|zu den erzählenden Texten|zu den Anleitungen|Im Kommentar sagt der Autor offen seine Meinung zu einem Thema.
#Information und Meinung
Welcher Satz drückt eine Meinung aus?|Das neue Hallenbad ist Geldverschwendung.|Das neue Hallenbad hat drei Becken.|Das Hallenbad öffnet um 7 Uhr.|Der Eintritt kostet 4 Euro.|Eine Meinung ist eine Bewertung. Die anderen Sätze sind überprüfbare Fakten.
#Sachtexte
Was kennzeichnet eine Nachricht?|Sie informiert sachlich über W-Fragen.|Sie bewertet das Ereignis stark.|Sie erzählt eine erfundene Geschichte.|Sie reimt sich meistens.|Eine Nachricht beantwortet Wer, Was, Wann, Wo, Wie und Warum ohne eigene Meinung.
#Rhetorische Mittel
Welcher Satz enthält eine Metapher?|Er ist ein Fels in der Brandung.|Er ist stark wie ein Bär.|Wer will schon verlieren?|Ich habe es tausendmal gesagt.|Eine Metapher ist ein Bild ohne Vergleichswort wie „wie“. „Stark wie ein Bär“ ist ein Vergleich.
Was ist eine Anapher?|Wiederholung eines Wortes am Satzanfang|Übertreibung einer Aussage|Frage ohne erwartete Antwort|Gegenteil von dem, was man meint|Beispiel: „Wir wollen lernen. Wir wollen wachsen.“ Das macht Aussagen eindringlich.
Was ist eine rhetorische Frage?|eine Frage, die keine Antwort erwartet|eine Frage an ein Publikum mit Abstimmung|eine Frage mit zwei Antworten|eine Frage am Ende jedes Textes|Die Antwort liegt auf der Hand. Die Frage soll den Leser zum Zustimmen bringen.
Was ist Ironie?|das Gegenteil sagen von dem, was man meint|ein Wort am Satzanfang wiederholen|etwas stark übertreiben|Dinge wie Menschen handeln lassen|Beispiel: Es regnet in Strömen und jemand sagt: „Tolles Wetter heute!“
Welches Stilmittel steckt in „Milch macht müde Männer munter“?|Alliteration|Metapher|Ironie|Antithese|Mehrere Wörter beginnen mit dem gleichen Laut. Das ist eine Alliteration.
Welches Stilmittel steckt in „Ich habe dir das schon tausendmal gesagt“?|Hyperbel|Personifikation|Anapher|Vergleich|Eine Hyperbel ist eine starke Übertreibung.
Welches Stilmittel steckt in „Die Sonne lacht“?|Personifikation|Hyperbel|Alliteration|rhetorische Frage|Die Sonne bekommt eine menschliche Eigenschaft: Sie lacht.
#Satzbau
Was ist ein Satzgefüge?|Hauptsatz plus Nebensatz|zwei verbundene Hauptsätze|ein Satz ganz ohne Verb|ein Satz mit nur einem Wort|Zwei Hauptsätze bilden eine Satzreihe. Haupt- und Nebensatz bilden ein Satzgefüge.
Woran erkennt man meist einen Nebensatz?|Das gebeugte Verb steht am Ende.|Das Verb steht an zweiter Stelle.|Er hat kein Subjekt.|Er beginnt immer mit „und“.|Beispiel: „…, weil ich müde bin.“ Das Verb „bin“ steht am Schluss.
#Zeichensetzung
Welcher Satz ist richtig geschrieben?|Ich weiß, dass du kommst.|Ich weiß dass, du kommst.|Ich weiß dass du, kommst.|Ich, weiß dass du kommst.|Der Nebensatz mit „dass“ wird durch ein Komma vom Hauptsatz getrennt.
#Konjunktiv I
Wie lautet der Konjunktiv I von „er ist“?|er sei|er wäre|er war|er ist gewesen|„Sei“ ist Konjunktiv I. „Wäre“ ist Konjunktiv II.
Wie lautet der Konjunktiv I von „sie hat“?|sie habe|sie hätte|sie hatte|sie hat gehabt|Der Konjunktiv I wird vom Wortstamm gebildet: hab + e.
#Indirekte Rede
Wofür benutzt man vor allem den Konjunktiv I?|für die indirekte Rede|für Befehle|für die Vergangenheit|für unerfüllbare Wünsche|Mit dem Konjunktiv I gibt man wieder, was jemand anderes gesagt hat.
„Ich komme morgen“, sagte Tim. Wie lautet das in indirekter Rede?|Tim sagte, er komme am nächsten Tag.|Tim sagte, ich komme morgen.|Tim sagte, er kam gestern.|Tim sagte, er käme vorgestern.|Pronomen und Zeitangabe werden angepasst, das Verb steht im Konjunktiv I.
Wann nimmt man in der indirekten Rede den Konjunktiv II?|wenn Konjunktiv I wie der Indikativ klingt|immer bei Fragen|nur bei Mädchennamen|wenn der Satz kurz ist|„Sie haben“ ist im Konjunktiv I gleich dem Indikativ. Dann sagt man „sie hätten“.
#Rechtschreibung
Was gehört in die Lücke: „Ich hoffe, ___ es klappt.“|dass|das|daß|des|„Dass“ ist hier eine Konjunktion. Man kann es nicht durch „welches“ ersetzen.
Welche Schreibweise ist richtig?|beim Lesen|beim lesen|Beim lesen|bei'm Lesen|„Beim“ macht das Verb zum Nomen. Nominalisierungen schreibt man groß.
@9.1 Englisch
#Passive
Wie lautet „They build cars here.“ im Passiv?|Cars are built here.|Cars built here.|Cars are build here.|Cars were built here.|Passiv im simple present: am/is/are + past participle (built).
Wie lautet „Somebody stole my bike.“ im Passiv?|My bike was stolen.|My bike were stolen.|My bike was stole.|My bike has stolen.|Simple past passive: was/were + past participle. Die 3. Form von steal ist stolen.
Ergänze: „The windows ___ already.“ (present perfect passive)|have been cleaned|have cleaned|has been clean|are been cleaned|Present perfect passive: have/has + been + past participle.
Welcher Satz steht im will-future passive?|The school will be opened next year.|The school will open next year.|The school is opened next year.|The school would opened next year.|Will-future passive: will be + past participle.
Welcher Satz ist richtig?|The homework must be done by Friday.|The homework must done by Friday.|The homework must is done by Friday.|The homework must been done by Friday.|Nach einem Modalverb folgt be + past participle.
Was zeigt „by“ in „The Mona Lisa was painted by Leonardo da Vinci.“?|wer die Handlung ausführt|wann es passiert ist|wo das Bild hängt|wie teuer das Bild ist|Mit „by“ nennt man im Passiv den Handelnden (agent).
Welche Zeit ist „The road is being repaired.“?|present progressive passive|simple present active|present perfect passive|past progressive active|is + being + past participle: Die Straße wird gerade repariert.
Welcher Satz ist richtig?|English is spoken in many countries.|English speaks in many countries.|English is speak in many countries.|English spoken in many countries.|Simple present passive: is + spoken.
#Past perfect
Ergänze: „When we arrived, the film ___ already ___.“|had … started|has … started|was … starting|did … start|Der Film begann vor unserer Ankunft. Für das Frühere nimmt man past perfect.
Wofür benutzt man das past perfect?|für etwas, das vor einem anderen Ereignis in der Vergangenheit geschah|für etwas, das jetzt gerade geschieht|für Pläne in der Zukunft|für regelmäßige Gewohnheiten heute|Das past perfect drückt Vorzeitigkeit in der Vergangenheit aus.
Ergänze: „After she ___ her homework, she went out.“|had finished|has finished|finishes|was finish|Erst die Hausaufgaben, dann rausgehen. Das Frühere steht im past perfect.
#Zeitenfolge
Welcher Satz zeigt richtig, dass eine laufende Handlung von einer neuen unterbrochen wurde?|While I was reading, the phone rang.|While I read, the phone was ring.|While I had read, the phone rings.|While I am reading, the phone rang.|Die laufende Handlung steht im past progressive, die neue im simple past.
#USA
Was ist die Hauptstadt der USA?|Washington, D.C.|New York City|Los Angeles|Chicago|Dort sitzen der Präsident (White House) und der Kongress.
Aus wie vielen Bundesstaaten bestehen die USA?|50|48|52|13|Es sind 50 Staaten. Die 50 Sterne auf der Flagge stehen für sie.
Welche ist die größte Stadt der USA?|New York City|Washington, D.C.|Houston|San Francisco|New York City hat die meisten Einwohner aller Städte in den USA.
In welcher Stadt steht die Freiheitsstatue?|New York City|Boston|Washington, D.C.|Philadelphia|Die Statue of Liberty steht auf einer Insel im Hafen von New York.
#Diverse society
Was beschreibt das Bild der „salad bowl“ für die USA?|Kulturen leben nebeneinander und bleiben erkennbar.|Alle Kulturen verschmelzen zu einer.|Nur eine Kultur ist erlaubt.|Alle Menschen essen viel Salat.|Wie im Salat bleiben die Zutaten erkennbar. Beim „melting pot“ verschmelzen sie.
#USA
Welche ist die größte Minderheit in den USA?|Hispanics bzw. Latinos|Native Americans|Deutschstämmige|Inuit|Menschen mit lateinamerikanischen Wurzeln bilden die größte Minderheitsgruppe.
#School in the USA
Welche Klassen umfasst die High School in den USA meist?|Klasse 9 bis 12|Klasse 1 bis 4|Klasse 5 bis 8|Klasse 11 bis 13|Die High School endet nach Klasse 12 mit dem high school diploma.
Wie nennt man Schüler im ersten Jahr der High School?|freshman|senior|junior|graduate|Die vier Jahre heißen freshman, sophomore, junior und senior.
#Giving opinions
Mit welcher Wendung leitest du deine Meinung ein?|In my opinion, …|For example, …|In addition, …|As a result, …|„In my opinion“ heißt „Meiner Meinung nach“.
Wie widersprichst du höflich?|I see your point, but …|You are totally stupid.|That's the end of it.|Stop talking now.|Erst zeigst du Verständnis, dann bringst du deine eigene Sicht.
#Media
Was bedeutet „to post something“?|etwas online veröffentlichen|etwas per Post verschicken|etwas löschen|etwas ausdrucken|Wer ein Foto online stellt, „posts“ es.
Was bedeutet „cyberbullying“?|Mobbing im Internet|ein Computerspiel|ein Programmierkurs|ein Online-Shop|Jemand wird online beleidigt, bloßgestellt oder bedroht.
Was ist eine „reliable source“?|eine verlässliche Quelle|eine geheime Quelle|eine lustige Quelle|eine alte Quelle|Reliable heißt verlässlich. Bei Infos sollte man die Quelle prüfen.
@9.1 Biologie
#Nervenzelle
Wie heißt eine Nervenzelle in der Fachsprache?|Neuron|Hormon|Enzym|Antikörper|Neuronen leiten Informationen als Signale durch den Körper.
Welcher Teil der Nervenzelle nimmt Signale auf?|die Dendriten|das Axonende|die Myelinscheide|der Zellkern|Die verzweigten Dendriten empfangen Signale von anderen Zellen.
Welche Aufgabe hat das Axon?|Es leitet Signale vom Zellkörper weg.|Es bildet Hormone.|Es speichert Zucker.|Es fängt Licht ein.|Das Axon ist der lange Fortsatz, der Signale weiterleitet.
Wozu dient die Myelinscheide um das Axon?|Sie isoliert und beschleunigt die Leitung.|Sie bildet neue Nervenzellen.|Sie verdaut Nährstoffe.|Sie wehrt Bakterien ab.|Wie die Hülle eines Kabels isoliert sie. Das Signal springt so schneller weiter.
#Synapse
Wie wird ein Signal an einer chemischen Synapse übertragen?|durch Botenstoffe (Neurotransmitter)|durch direkten Blutfluss|durch Lichtstrahlen|durch Schallwellen|Am Spalt zwischen zwei Zellen tragen Botenstoffe das Signal hinüber.
#Nervensignale
In welcher Form läuft ein Signal am Axon entlang?|als elektrisches Signal|als Hormon im Blut|als Wärmewelle|als Luftbläschen|Nervensignale sind elektrische Impulse, sogenannte Aktionspotenziale.
#Reflex
Was ist ein Reflex?|eine schnelle, unbewusste Reaktion|eine lange überlegte Entscheidung|ein erlerntes Gedicht|eine Hormonausschüttung im Schlaf|Beispiel: Du ziehst die Hand von der heißen Herdplatte, bevor du nachdenkst.
Warum laufen viele Reflexe so schnell ab?|Sie werden im Rückenmark verschaltet.|Sie laufen über das Blut.|Sie brauchen das Großhirn.|Sie werden durch Hormone gesteuert.|Der Weg über das Rückenmark ist kurz. Das Gehirn wird erst danach informiert.
#Nervensystem
Was gehört zum Zentralnervensystem?|Gehirn und Rückenmark|Herz und Lunge|Arme und Beine|Augen und Ohren|Gehirn und Rückenmark bilden das ZNS. Die Nerven im Körper gehören zum peripheren System.
#Gehirn
Wofür ist das Kleinhirn besonders wichtig?|Gleichgewicht und Bewegungsabläufe|Verdauung der Nahrung|Bildung von Blutzellen|Sehen von Farben|Das Kleinhirn stimmt Bewegungen fein ab, zum Beispiel beim Radfahren.
Welcher Teil des Gehirns ist für Denken und Gedächtnis zuständig?|das Großhirn|das Kleinhirn|das Rückenmark|der Sehnerv|In der Großhirnrinde liegen Bewusstsein, Denken, Sprache und Gedächtnis.
#Reiz und Reaktion
Welche Reihenfolge ist richtig?|Reiz, Sinneszelle, Nerv, ZNS, Nerv, Muskel|Muskel, Nerv, Reiz, ZNS, Sinneszelle|ZNS, Reiz, Muskel, Sinneszelle, Nerv|Nerv, Muskel, Reiz, Sinneszelle, ZNS|Der Reiz wird aufgenommen, weitergeleitet, verarbeitet und dann führt ein Muskel die Reaktion aus.
#Auge
Wo liegen die Lichtsinneszellen im Auge?|in der Netzhaut|in der Linse|in der Hornhaut|in der Iris|Die Netzhaut enthält Stäbchen und Zapfen, die Licht in Nervensignale umwandeln.
Wofür sind die Zapfen in der Netzhaut zuständig?|für das Farbensehen|für das Hören|für das Sehen im Dunkeln|für das Tränenbilden|Zapfen sehen Farben bei Helligkeit. Stäbchen helfen in der Dämmerung.
Was passiert mit der Pupille bei hellem Licht?|Sie wird enger.|Sie wird weiter.|Sie verändert sich nicht.|Sie wird farbig.|Die Iris verengt die Pupille, damit weniger Licht ins Auge fällt.
Was bedeutet Akkommodation beim Auge?|Die Linse passt ihre Wölbung an die Entfernung an.|Die Pupille wird farbig.|Das Auge erzeugt Tränen.|Die Netzhaut wächst nach.|Für nahe Dinge wird die Linse stärker gewölbt, für ferne flacher.
Wie ist das Bild auf der Netzhaut?|verkleinert und umgekehrt|vergrößert und aufrecht|gleich groß und aufrecht|verkleinert und aufrecht|Die Linse dreht das Bild um. Das Gehirn stellt es wieder richtig.
Warum sieht man am blinden Fleck nichts?|Dort fehlen Lichtsinneszellen.|Dort ist die Linse trüb.|Dort ist die Iris zu dick.|Dort fehlt die Tränenflüssigkeit.|Am blinden Fleck verlässt der Sehnerv das Auge. Dort gibt es keine Sinneszellen.
Welche Brillenlinse hilft bei Kurzsichtigkeit?|eine Zerstreuungslinse|eine Sammellinse|eine farbige Linse|eine Lupe|Bei Kurzsichtigkeit entsteht das Bild vor der Netzhaut. Eine Zerstreuungslinse verschiebt es nach hinten.
#Hormone
Was sind Hormone?|Botenstoffe, die über das Blut wirken|Zellen, die Bakterien fressen|Teile der Nervenzelle|Stoffe, die nur im Magen wirken|Hormone werden in Drüsen gebildet und mit dem Blut zu ihren Zielzellen gebracht.
#Blutzucker
Welches Organ bildet das Hormon Insulin?|die Bauchspeicheldrüse|die Schilddrüse|die Leber|die Niere|Bestimmte Zellen der Bauchspeicheldrüse geben Insulin ins Blut ab.
Was bewirkt Insulin?|Es senkt den Blutzuckerspiegel.|Es erhöht den Blutzuckerspiegel.|Es beschleunigt den Herzschlag.|Es lässt Haare wachsen.|Insulin sorgt dafür, dass Zellen Zucker aus dem Blut aufnehmen. Glukagon wirkt entgegengesetzt.
#Regelkreis
Was ist der Sollwert in einem Regelkreis?|der Wert, der eingehalten werden soll|der höchste mögliche Wert|der gemessene Fehler|der Wert am Morgen|Weicht der Istwert vom Sollwert ab, steuert der Körper dagegen.
#Diabetes
Was ist bei Diabetes Typ 1 die Ursache?|Der Körper bildet kaum Insulin.|Der Körper bildet zu viel Insulin.|Das Herz ist zu schwach.|Die Augen sehen schlecht.|Betroffene müssen Insulin von außen zuführen, zum Beispiel mit einer Pumpe.
#Enzyme
Was tun Enzyme?|Sie beschleunigen Stoffwechselreaktionen.|Sie leiten Nervensignale.|Sie transportieren Sauerstoff.|Sie bilden Knochen.|Enzyme sind Biokatalysatoren. Ohne sie wären viele Reaktionen viel zu langsam.
Was bedeutet das Schlüssel-Schloss-Prinzip bei Enzymen?|Nur ein passender Stoff passt ins aktive Zentrum.|Enzyme verschließen Zellen.|Jedes Enzym passt zu jedem Stoff.|Enzyme brauchen einen Schlüssel aus Metall.|Das Substrat passt genau ins Enzym wie ein Schlüssel ins Schloss.
Was passiert mit Enzymen bei sehr hoher Temperatur?|Sie werden zerstört (denaturiert).|Sie arbeiten unendlich schnell.|Sie verwandeln sich in Zucker.|Sie werden zu Hormonen.|Hitze verändert ihre Form. Dann passt das Substrat nicht mehr.
Welchen Stoff spaltet das Enzym Amylase im Speichel?|Stärke|Fett|Eiweiß|Wasser|Darum schmeckt Brot süßlich, wenn man es lange kaut.
@9.1 Physik
#Höhenenergie
Mit welcher Formel berechnet man die Höhenenergie?|E = m · g · h|E = ½ · m · v²|E = F · t|E = m · v|Masse mal Ortsfaktor mal Höhe ergibt die Höhenenergie.
#Bewegungsenergie
Mit welcher Formel berechnet man die Bewegungsenergie?|E = ½ · m · v²|E = m · g · h|E = m · v|E = ½ · m · v|Die Geschwindigkeit geht im Quadrat ein.
#Einheiten
In welcher Einheit misst man Energie?|Joule (J)|Newton (N)|Watt (W)|Pascal (Pa)|Energie misst man in Joule. Watt ist die Einheit der Leistung.
Was ist 1 Joule?|1 Newton mal 1 Meter|1 Newton pro Meter|1 Watt pro Sekunde|1 Kilogramm mal 1 Meter|1 J = 1 N · m. Das ist die Energie, um mit 1 N einen Meter weit zu ziehen.
#Höhenenergie
Ein 2-kg-Stein liegt 5 m hoch. Wie viel Höhenenergie hat er (g = 10 N/kg)?|100 J|10 J|50 J|1000 J|2 kg · 10 N/kg · 5 m = 100 J.
#Bewegungsenergie
Ein Auto (1000 kg) fährt 10 m/s. Wie groß ist seine Bewegungsenergie?|50 000 J|10 000 J|100 000 J|5000 J|½ · 1000 kg · (10 m/s)² = ½ · 1000 · 100 = 50 000 J.
Die Geschwindigkeit verdoppelt sich. Wie ändert sich die Bewegungsenergie?|Sie wird viermal so groß.|Sie verdoppelt sich.|Sie bleibt gleich.|Sie halbiert sich.|v steht im Quadrat: 2² = 4. Darum ist schnelles Fahren so gefährlich.
Die Masse verdoppelt sich bei gleicher Geschwindigkeit. Wie ändert sich die Bewegungsenergie?|Sie verdoppelt sich.|Sie vervierfacht sich.|Sie bleibt gleich.|Sie halbiert sich.|Die Masse geht einfach ein. Doppelte Masse heißt doppelte Energie.
#Energieumwandlung
Welche Umwandlung passiert, wenn ein Ball fällt?|Höhenenergie wird zu Bewegungsenergie.|Bewegungsenergie wird zu Höhenenergie.|Wärme wird zu Höhenenergie.|Elektrische Energie wird zu Licht.|Je tiefer der Ball kommt, desto schneller wird er.
#Energieerhaltung
Ein Ball fällt ohne Reibung 5 m tief. Wie schnell ist er unten (g = 10 N/kg)?|10 m/s|5 m/s|50 m/s|100 m/s|m · g · h = ½ · m · v². Also v² = 2 · 10 · 5 = 100 und v = 10 m/s.
#Pendel
Wo hat ein schwingendes Pendel die größte Bewegungsenergie?|am tiefsten Punkt|am höchsten Punkt|an den Umkehrpunkten|immer gleich viel|Unten ist die ganze Höhenenergie in Bewegungsenergie umgewandelt.
#Energieumwandlung
Warum springt ein Ball nicht wieder bis zur Ausgangshöhe?|Ein Teil der Energie wird zu innerer Energie.|Energie wird vernichtet.|Die Erdanziehung wird stärker.|Der Ball wird schwerer.|Beim Aufprall und durch Luftreibung erwärmen sich Ball und Umgebung ein wenig.
#Arbeit
Wie berechnet man die mechanische Arbeit?|W = F · s|W = F : s|W = m · v|W = P · s|Arbeit ist Kraft mal Weg, wenn die Kraft in Wegrichtung wirkt.
Eine Kiste wird mit 50 N über 4 m gezogen. Wie groß ist die Arbeit?|200 J|12,5 J|54 J|2000 J|50 N · 4 m = 200 J.
#Hubarbeit
Ein 60-kg-Kind steigt 3 m hoch. Welche Hubarbeit verrichtet es (g = 10 N/kg)?|1800 J|180 J|600 J|20 J|60 kg · 10 N/kg · 3 m = 1800 J.
#Arbeit und Wärme
Was unterscheidet Wärme von mechanischer Arbeit?|Wärme fließt wegen eines Temperaturunterschieds.|Wärme ist keine Form der Energieübertragung.|Wärme misst man in Newton.|Wärme braucht immer eine Kraft.|Arbeit überträgt Energie durch eine Kraft entlang eines Weges, Wärme durch Temperaturunterschiede.
#Leistung
Was gibt die Leistung an?|wie viel Energie pro Zeit umgesetzt wird|wie schwer ein Gerät ist|wie lange ein Gerät hält|wie viel ein Gerät kostet|P = E : t. Eine hohe Leistung heißt: viel Energie in kurzer Zeit.
Was ist 1 Watt?|1 Joule pro Sekunde|1 Joule mal Sekunde|1 Newton pro Meter|1 Volt pro Ampere|1 W = 1 J/s.
Ein Motor setzt in 2 s 600 J um. Wie groß ist seine Leistung?|300 W|1200 W|602 W|30 W|600 J : 2 s = 300 W.
#Kilowattstunde
Wie viel Joule sind 1 kWh?|3 600 000 J|1000 J|3600 J|60 000 J|1000 W · 3600 s = 3 600 000 J.
#Elektrische Geräte
Ein Wasserkocher mit 2000 W läuft 30 Minuten. Wie viel Energie braucht er?|1 kWh|2 kWh|60 kWh|0,5 kWh|2 kW · 0,5 h = 1 kWh.
Eine LED-Lampe mit 10 W leuchtet 10 Stunden. Wie viel Energie braucht sie?|0,1 kWh|1 kWh|100 kWh|0,01 kWh|10 W · 10 h = 100 Wh = 0,1 kWh.
#Energieumwandlung
Was wird beim Bremsen eines Fahrrads aus der Bewegungsenergie?|vor allem innere Energie (Wärme)|Höhenenergie|elektrische Energie|chemische Energie|Die Bremsen werden warm. Die Bewegungsenergie wird in innere Energie umgewandelt.
@9.1 Chemie
#Atombau
Woraus besteht der Atomkern?|aus Protonen und Neutronen|aus Elektronen und Protonen|nur aus Elektronen|aus Neutronen und Elektronen|Die Elektronen befinden sich in der Atomhülle um den Kern.
Welche Ladung hat ein Elektron?|negativ|positiv|neutral|mal positiv, mal negativ|Protonen sind positiv, Elektronen negativ, Neutronen ungeladen.
Was gibt die Ordnungszahl eines Elements an?|die Anzahl der Protonen|die Anzahl der Neutronen|die Masse des Atoms|die Anzahl der Schalen|Die Protonenzahl bestimmt, um welches Element es sich handelt.
Warum ist ein Atom nach außen neutral?|Es hat gleich viele Protonen wie Elektronen.|Es hat keine geladenen Teilchen.|Es hat mehr Neutronen als Protonen.|Die Elektronen sind ungeladen.|Positive und negative Ladungen heben sich genau auf.
#Kern-Hülle-Modell
Was zeigte Rutherfords Streuversuch?|Atome sind fast leer mit winzigem Kern.|Atome sind feste Kugeln ohne Lücken.|Atome bestehen nur aus Elektronen.|Atome sind unteilbar.|Fast alle Teilchen flogen durch die Goldfolie. Nur wenige prallten am Kern ab.
#Atombau
Wo steckt fast die gesamte Masse eines Atoms?|im Atomkern|in der Atomhülle|in den Elektronen|gleichmäßig verteilt|Elektronen sind sehr leicht. Protonen und Neutronen im Kern sind viel schwerer.
Kohlenstoff hat die Ordnungszahl 6. Wie viele Elektronen hat ein Kohlenstoffatom?|6|12|3|8|Im neutralen Atom gilt: Elektronenzahl gleich Protonenzahl gleich Ordnungszahl.
Natrium hat Ordnungszahl 11 und Massenzahl 23. Wie viele Neutronen hat es?|12|11|23|34|Massenzahl minus Protonenzahl: 23 − 11 = 12.
#Isotope
Was sind Isotope?|Atome mit gleicher Protonen-, aber anderer Neutronenzahl|Atome mit unterschiedlicher Protonenzahl|Atome ohne Elektronen|Atome verschiedener Elemente|Isotope gehören zum selben Element, sind aber unterschiedlich schwer.
#Schalenmodell
Wie viele Elektronen passen höchstens auf die erste Schale?|2|8|18|1|Die erste Schale fasst 2 Elektronen, die zweite bis zu 8.
Was sind Valenzelektronen?|die Elektronen auf der äußersten Schale|die Elektronen im Kern|alle Elektronen eines Atoms|die Elektronen auf der ersten Schale|Die Valenzelektronen bestimmen, wie ein Atom reagiert.
#Periodensystem
Was verrät die Hauptgruppennummer?|die Anzahl der Valenzelektronen|die Anzahl der Neutronen|die Anzahl der Schalen|die Atommasse|Elemente der I. Hauptgruppe haben 1 Valenzelektron, die der VII. Hauptgruppe 7.
Was verrät die Periodennummer?|die Anzahl der besetzten Schalen|die Anzahl der Valenzelektronen|die Ordnungszahl|die Zahl der Neutronen|Elemente in der 3. Periode haben 3 Elektronenschalen.
#Schalenmodell
Wie viele Valenzelektronen hat Sauerstoff (Ordnungszahl 8)?|6|8|2|4|2 Elektronen auf der ersten Schale, 6 auf der zweiten.
#Periodensystem
In welcher Hauptgruppe steht Natrium?|in der I. Hauptgruppe|in der II. Hauptgruppe|in der VII. Hauptgruppe|in der VIII. Hauptgruppe|Natrium hat 1 Valenzelektron und gehört zu den Alkalimetallen.
#Alkalimetalle
Warum bewahrt man Natrium unter Petroleum oder Paraffinöl auf?|Es reagiert heftig mit Luft und Wasser.|Es würde sonst schmelzen.|Es riecht sonst stark.|Es ist sonst giftig für Pflanzen.|Alkalimetalle sind sehr reaktionsfreudig. Das Öl schützt vor Luft und Feuchtigkeit.
Wie ändert sich die Reaktionsfreude der Alkalimetalle von oben nach unten?|Sie nimmt zu.|Sie nimmt ab.|Sie bleibt gleich.|Sie ist zufällig.|Das Valenzelektron ist weiter vom Kern entfernt und wird leichter abgegeben.
#Halogene
Welche Elemente gehören zu den Halogenen?|Fluor, Chlor, Brom, Iod|Lithium, Natrium, Kalium|Helium, Neon, Argon|Eisen, Kupfer, Zink|Halogene stehen in der VII. Hauptgruppe und haben 7 Valenzelektronen.
Was bedeutet das Wort „Halogen“?|Salzbildner|Lichtbringer|Wasserfreund|Edelstein|Halogene bilden mit Metallen Salze, zum Beispiel Kochsalz.
Welches Halogen ist bei Raumtemperatur flüssig?|Brom|Chlor|Fluor|Iod|Fluor und Chlor sind Gase, Iod ist fest, Brom ist eine braune Flüssigkeit.
#Edelgase
Warum reagieren Edelgase kaum?|Ihre Außenschale ist voll besetzt.|Sie haben keine Elektronen.|Sie sind zu schwer.|Sie sind immer flüssig.|Eine volle Außenschale ist sehr stabil. Darum gehen Edelgase kaum Verbindungen ein.
Wie viele Valenzelektronen hat Helium?|2|8|1|0|Helium hat nur eine Schale. Mit 2 Elektronen ist sie schon voll.
Welches Edelgas leuchtet in roten Leuchtröhren?|Neon|Chlor|Natrium|Sauerstoff|Neon leuchtet rot-orange, wenn Strom durch das Gas fließt.
#Periodensystem
Wer stellte 1869 ein Periodensystem auf?|Dmitri Mendelejew|Albert Einstein|Isaac Newton|Marie Curie|Mendelejew ordnete die Elemente nach Masse und Eigenschaften. Lothar Meyer hatte eine ähnliche Idee.
#Elementsymbole
Welches Elementsymbol hat Kalium?|K|Ka|Ca|P|K kommt vom lateinischen Namen Kalium. Ca ist Calcium, P ist Phosphor.
@9.1 Erdkunde
#Strukturwandel
Was versteht man unter wirtschaftlichem Strukturwandel?|eine dauerhafte Veränderung der Wirtschaftszweige|den Umbau eines einzelnen Hauses|das Wetter im Wandel der Jahreszeiten|den Bau neuer Straßen|Zum Beispiel arbeiten heute viel weniger Menschen in der Industrie und mehr in Dienstleistungen.
#Wirtschaftssektoren
Welcher Beruf gehört zum tertiären Sektor?|Krankenpflegerin|Landwirt|Bergmann|Fabrikarbeiter|Der tertiäre Sektor umfasst Dienstleistungen wie Pflege, Handel und Bildung.
Was gehört zum primären Sektor?|Landwirtschaft und Rohstoffgewinnung|Autoproduktion|Banken und Versicherungen|Tourismus|Der primäre Sektor gewinnt Rohstoffe und Nahrungsmittel direkt aus der Natur.
Was gehört zum sekundären Sektor?|Industrie und Handwerk|Fischerei|Schulen|Einzelhandel|Im sekundären Sektor werden Rohstoffe zu Produkten verarbeitet.
In welchem Sektor arbeiten in Deutschland heute die meisten Menschen?|im tertiären Sektor|im primären Sektor|im sekundären Sektor|in allen gleich viele|Rund drei Viertel der Erwerbstätigen arbeiten in Dienstleistungen.
#Ruhrgebiet
Wovon war das Ruhrgebiet früher geprägt?|von Kohle und Stahl|von Weinbau|von Tourismus am Meer|von Reisanbau|Steinkohlebergbau und Stahlwerke machten das Ruhrgebiet groß.
Wann schloss in Deutschland die letzte Steinkohlenzeche?|2018|1968|1990|2025|Die Zeche Prosper-Haniel in Bottrop förderte Ende 2018 die letzte Kohle.
Warum wurden viele Zechen im Ruhrgebiet geschlossen?|Importkohle war viel billiger.|Die Kohle war plötzlich giftig.|Es gab zu viele Bergleute.|Der Rhein war ausgetrocknet.|Die Kohle lag tief und war teuer zu fördern. Andere Länder lieferten günstiger.
#Strukturwandel
Welche Folge hatte das Zechensterben zunächst?|hohe Arbeitslosigkeit|sofort mehr Arbeitsplätze|schnelleres Bevölkerungswachstum|weniger Dienstleistungen|Viele Bergleute verloren ihre Arbeit. Neue Jobs mussten erst entstehen.
Was ist heute auf dem Gelände der Zeche Zollverein in Essen?|ein UNESCO-Welterbe mit Kultur und Museum|ein aktives Kohlebergwerk|ein Flughafen|ein Atomkraftwerk|Die alte Zeche ist heute Industriedenkmal, Museum und Veranstaltungsort.
Was bedeutet Tertiärisierung?|der Dienstleistungssektor wächst|die Landwirtschaft wächst|drei Städte verschmelzen|die Industrie wächst stark|Immer mehr Menschen arbeiten in Dienstleistungsberufen.
#Standortfaktoren
Welcher ist ein weicher Standortfaktor?|hoher Freizeitwert einer Stadt|gute Autobahnanbindung|niedrige Grundstückspreise|Nähe zu Rohstoffen|Weiche Faktoren sind schwer messbar, zum Beispiel Image, Kultur und Freizeitangebote.
Welcher ist ein harter Standortfaktor?|gute Verkehrsanbindung|schönes Stadtbild|gutes Image|vielfältiges Kulturangebot|Harte Faktoren lassen sich messen und in Kosten ausdrücken.
#Demografie
Was zeigt eine Bevölkerungspyramide?|den Altersaufbau nach Geschlecht|die Höhe der Gebäude|das Einkommen der Menschen|die Zahl der Städte|Links stehen meist die Männer, rechts die Frauen, unten die Jüngsten.
Welche Form hat die Bevölkerungspyramide bei sehr vielen Geburten?|Pyramide mit breitem Sockel|Urne mit schmalem Sockel|Glocke|umgedrehte Pyramide|Viele Kinder bilden eine breite Basis. Das ist typisch für Länder mit hoher Geburtenrate.
Welche Form hat die Bevölkerungspyramide Deutschlands heute ungefähr?|Urne|Pyramide|Dreieck mit breitem Sockel|Rechteck|Wenige Kinder unten, viele Menschen im mittleren Alter. Das sieht aus wie eine Urne.
Was gibt die Geburtenrate an?|Geburten pro 1000 Einwohner und Jahr|Geburten pro Familie insgesamt|Alter der Mütter bei Geburt|Zahl der Krankenhäuser|So kann man Länder unterschiedlicher Größe vergleichen.
Wie berechnet man das natürliche Bevölkerungswachstum?|Geburten minus Sterbefälle|Zuzüge minus Wegzüge|Geburten plus Zuzüge|Einwohner geteilt durch Fläche|Wanderungen zählen dabei nicht. Es geht nur um Geburten und Todesfälle.
#Demografischer Wandel
Was ist eine Hauptursache für die Alterung in Deutschland?|wenige Geburten und längere Lebenserwartung|sehr viele Geburten|sinkende Lebenserwartung|zu viele Schulen|Es kommen wenig Kinder nach, und die Menschen werden älter.
Welche Folge hat die Alterung der Gesellschaft?|weniger Erwerbstätige pro Rentner|mehr Kinder in den Schulen|sinkender Pflegebedarf|mehr Erwerbstätige pro Rentner|Die Renten müssen von weniger Arbeitenden finanziert werden.
#Demografie
Wie viele Kinder bekommt eine Frau in Deutschland im Durchschnitt ungefähr?|etwa 1,4|etwa 3,0|etwa 2,5|etwa 0,5|Die Geburtenziffer liegt seit Jahren deutlich unter 2.
Wie viele Kinder pro Frau braucht man ungefähr, damit die Bevölkerung ohne Zuwanderung gleich bleibt?|etwa 2,1|etwa 1,0|etwa 1,5|etwa 4,0|Zwei Kinder ersetzen die Eltern. Etwas mehr ist nötig, weil nicht alle Kinder erwachsen werden.
#Demografischer Übergang
Was beschreibt das Modell des demografischen Übergangs?|den Wechsel von hohen zu niedrigen Geburten- und Sterberaten|den Umzug vom Land in die Stadt|den Wechsel der Jahreszeiten|die Grenzöffnung in Europa|Mit der Entwicklung eines Landes sinken erst die Sterbe- und dann die Geburtenraten.
#Migration
Wie kann Zuwanderung die Bevölkerungsentwicklung beeinflussen?|Sie kann einen Rückgang ausgleichen.|Sie senkt immer die Einwohnerzahl.|Sie hat keinerlei Einfluss.|Sie erhöht nur die Sterberate.|Zugewanderte sind oft jung und arbeiten. Das kann der Alterung entgegenwirken.
#Demografie
Wie viele Menschen leben ungefähr in Deutschland?|etwa 84 Millionen|etwa 50 Millionen|etwa 120 Millionen|etwa 8 Millionen|Deutschland ist das bevölkerungsreichste Land der EU.
@9.1 Geschichte
#Russische Revolution
In welchem Jahr fanden die Russischen Revolutionen statt?|1917|1789|1848|1933|Im Februar stürzte der Zar, im Oktober übernahmen die Bolschewiki die Macht.
Welcher Zar dankte 1917 ab?|Nikolaus II.|Peter der Große|Alexander I.|Iwan der Schreckliche|Nach der Februarrevolution musste Nikolaus II. abdanken.
#Oktoberrevolution
Wer führte die Oktoberrevolution an?|Lenin und die Bolschewiki|Stalin und die Monarchisten|der Zar und der Adel|Hitler und die NSDAP|Lenins Bolschewiki stürzten die provisorische Regierung.
#Russische Revolution
Mit welcher Losung warben die Bolschewiki um Unterstützung?|„Frieden, Land, Brot“|„Freiheit, Gleichheit, Brüderlichkeit“|„Einigkeit und Recht und Freiheit“|„Wir sind das Volk“|Die Menschen waren kriegsmüde und hungrig. Das Versprechen fand viele Anhänger.
Was bedeutet das russische Wort „Sowjet“?|Rat|König|Armee|Fabrik|Arbeiter- und Soldatenräte hießen Sowjets. Daher der Name Sowjetunion.
#Sowjetunion
Wann wurde die Sowjetunion (UdSSR) gegründet?|1922|1917|1945|1989|Nach dem Bürgerkrieg wurde 1922 die UdSSR gegründet.
#Sowjetkommunismus
Wer übernahm nach Lenins Tod die Macht in der Sowjetunion?|Josef Stalin|Leo Trotzki|Michail Gorbatschow|Nikita Chruschtschow|Stalin verdrängte seine Gegner und herrschte als Diktator.
#Stalinismus
Was war der Gulag?|ein System von Straf- und Arbeitslagern|ein Parlament der Sowjetunion|eine Bauerngenossenschaft|eine Raumfahrtbehörde|Millionen Menschen wurden dorthin verschleppt. Viele starben.
#Epochenjahr 1917
Warum gilt 1917 als Epochenjahr?|Russische Revolution und Kriegseintritt der USA|Ende des Zweiten Weltkriegs|Gründung der Bundesrepublik|Fall der Berliner Mauer|Beide Ereignisse prägten das 20. Jahrhundert: Kommunismus und Demokratie als Gegenmodelle.
#Weimarer Republik
Wann wurde in Deutschland die Republik ausgerufen?|am 9. November 1918|am 1. September 1939|am 3. Oktober 1990|am 30. Januar 1933|Philipp Scheidemann rief vom Reichstagsgebäude die Republik aus.
Warum heißt sie „Weimarer“ Republik?|Die Nationalversammlung tagte in Weimar.|Der erste Präsident hieß Weimar.|Die Hauptstadt war Weimar.|Sie endete in Weimar.|In Berlin war es 1919 zu unruhig. Darum wurde die Verfassung in Weimar beraten.
Wer war der erste Reichspräsident der Weimarer Republik?|Friedrich Ebert|Paul von Hindenburg|Gustav Stresemann|Otto von Bismarck|Der Sozialdemokrat Friedrich Ebert war von 1919 bis 1925 Reichspräsident.
#Frauenwahlrecht
Seit wann dürfen Frauen in Deutschland wählen?|seit 1918|seit 1871|seit 1949|seit 1968|Es wurde 1918 eingeführt. Im Januar 1919 wählten Frauen zum ersten Mal.
#Versailler Vertrag
Was legte der Versailler Vertrag 1919 unter anderem fest?|Reparationen und Gebietsabtretungen|die Wiedervereinigung|die Gründung der EU|eine größere deutsche Armee|Deutschland musste zahlen, Gebiete abgeben und das Heer auf 100 000 Mann begrenzen.
#Belastungen
Was behauptete die „Dolchstoßlegende“?|Das Heer sei von der Heimat verraten worden.|Der Kaiser habe den Krieg gewonnen.|Frankreich habe den Krieg begonnen.|Die USA hätten Deutschland geholfen.|Diese Lüge schob Demokraten die Schuld an der Niederlage zu und schadete der Republik.
#Verfassung
Was erlaubte Artikel 48 der Weimarer Verfassung?|Notverordnungen durch den Reichspräsidenten|das Frauenwahlrecht|die Abschaffung der Parteien|die Wahl des Kaisers|Der Präsident konnte am Parlament vorbei regieren. Das wurde später missbraucht.
#Krisenjahr 1923
In welchem Jahr erreichte die Hyperinflation ihren Höhepunkt?|1923|1919|1929|1933|Geld verlor so schnell an Wert, dass ein Brot Milliarden Mark kostete.
Welche Länder besetzten 1923 das Ruhrgebiet?|Frankreich und Belgien|Großbritannien und die USA|Polen und Russland|Italien und Österreich|Sie wollten so Reparationen eintreiben, die Deutschland nicht gezahlt hatte.
Wo fand im November 1923 der Hitlerputsch statt?|in München|in Berlin|in Hamburg|in Hannover|Der Putschversuch scheiterte. Hitler kam für kurze Zeit in Haft.
#Putschversuche
Woran scheiterte der Kapp-Putsch 1920?|an einem Generalstreik|an einem Erdbeben|an der Hilfe der USA|an einer Volksabstimmung|Arbeiter und Beamte legten die Arbeit nieder. Die Putschisten gaben auf.
#Goldene Zwanziger
Wann waren ungefähr die „Goldenen Zwanziger“?|von 1924 bis 1929|von 1919 bis 1923|von 1930 bis 1933|von 1914 bis 1918|Nach der Währungsreform gab es einige ruhigere Jahre mit kulturellem Aufschwung.
#Moderne
Was war das Bauhaus?|eine Schule für Kunst, Design und Architektur|ein Kaufhaus in Berlin|ein Parlamentsgebäude|eine Partei der Weimarer Zeit|Das Bauhaus wurde 1919 in Weimar gegründet und prägt modernes Design bis heute.
#Außenpolitik
Wofür steht Gustav Stresemann?|Verständigung mit Frankreich|den Hitlerputsch|die Hyperinflation|die Ruhrbesetzung|Der Außenminister erhielt 1926 den Friedensnobelpreis.
#Weltwirtschaftskrise
Was löste 1929 die Weltwirtschaftskrise aus?|der Börsenkrach in New York|der Versailler Vertrag|die Ruhrbesetzung|die Russische Revolution|Die Aktienkurse brachen ein. Die Krise breitete sich weltweit aus.
Wie viele Arbeitslose gab es in Deutschland Anfang 1932 etwa?|etwa 6 Millionen|etwa 600 000|etwa 1 Million|etwa 20 Millionen|Die Not trieb viele Menschen zu radikalen Parteien.
@9.1 Politik-Wirtschaft
#Bundestagswahl
Wie oft wird der Bundestag normalerweise gewählt?|alle 4 Jahre|alle 2 Jahre|alle 5 Jahre|alle 6 Jahre|Die Wahlperiode des Bundestags dauert vier Jahre.
Ab welchem Alter darf man den Bundestag wählen?|ab 18 Jahren|ab 16 Jahren|ab 14 Jahren|ab 21 Jahren|Bei Kommunalwahlen in Niedersachsen darf man schon ab 16 wählen, beim Bundestag ab 18.
#Wahlsystem
Wen wählt man mit der Erststimme?|eine Person im eigenen Wahlkreis|den Bundeskanzler direkt|den Bundespräsidenten|eine Partei im Ausland|Mit der Erststimme wählt man einen Wahlkreiskandidaten.
Welche Stimme entscheidet über die Sitzverteilung im Bundestag?|die Zweitstimme|die Erststimme|beide gar nicht|die Stimme des Präsidenten|Die Zweitstimme für eine Partei bestimmt, wie viele Sitze sie bekommt.
Was bedeutet die Fünf-Prozent-Hürde?|Parteien brauchen meist 5 % der Zweitstimmen.|Nur 5 % dürfen wählen.|Jede Partei bekommt 5 % der Sitze.|Wahlen sind nur alle 5 Jahre.|Sie soll eine Zersplitterung des Parlaments verhindern. Es gibt wenige Ausnahmen.
#Wahlgrundsätze
Welche sind die Wahlgrundsätze im Grundgesetz?|allgemein, unmittelbar, frei, gleich, geheim|schnell, teuer, öffentlich, laut|digital, freiwillig, offen, kurz|jährlich, einfach, sicher, bunt|Diese fünf Grundsätze stehen in Artikel 38 des Grundgesetzes.
Was bedeutet „geheime Wahl“?|Niemand darf sehen, wen man wählt.|Der Wahltermin ist geheim.|Die Ergebnisse bleiben geheim.|Nur Geheimagenten dürfen wählen.|Darum gibt es Wahlkabinen und gefaltete Stimmzettel.
#Verfassungsorgane
Wer wählt den Bundeskanzler oder die Bundeskanzlerin?|der Bundestag|das Volk direkt|der Bundesrat|das Bundesverfassungsgericht|Der Bundespräsident schlägt vor, der Bundestag wählt.
Wer wählt den Bundespräsidenten?|die Bundesversammlung|das Volk direkt|der Bundesrat allein|die Bundesregierung|Sie besteht aus den Bundestagsabgeordneten und gleich vielen Vertretern der Länder.
Wie lange dauert die Amtszeit des Bundespräsidenten?|5 Jahre|4 Jahre|6 Jahre|10 Jahre|Eine Wiederwahl ist einmal möglich.
Wen vertritt der Bundesrat?|die Bundesländer|die Gemeinden|die Parteien|die Gewerkschaften|Über den Bundesrat wirken die Länder bei der Gesetzgebung mit.
#Bundesrat
Wie viele Stimmen hat Niedersachsen im Bundesrat?|6|3|10|16|Große Länder haben 6, kleine 3 Stimmen. Niedersachsen gehört zu den großen.
#Verfassungsorgane
Wo hat das Bundesverfassungsgericht seinen Sitz?|in Karlsruhe|in Berlin|in Bonn|in Hannover|Es wacht darüber, dass das Grundgesetz eingehalten wird.
Woraus besteht die Bundesregierung?|aus Kanzler oder Kanzlerin und den Ministern|aus allen Abgeordneten|aus den Ministerpräsidenten|aus den Verfassungsrichtern|Die Bundesregierung ist die Exekutive auf Bundesebene.
#Bundestag
Wie viele Sitze hat der Bundestag seit der Wahlrechtsreform?|630|598|736|299|Seit der Wahl 2025 ist die Zahl der Sitze auf 630 begrenzt.
#Gesetzgebung
Wer darf Gesetzentwürfe in den Bundestag einbringen?|Bundesregierung, Bundestag und Bundesrat|nur der Bundespräsident|nur das Verfassungsgericht|jede Gemeinde|Diese drei Organe haben das Recht zur Gesetzesinitiative.
Was ist der letzte Schritt, bevor ein Bundesgesetz gilt?|Unterschrift des Bundespräsidenten und Verkündung|eine Volksabstimmung|Zustimmung der EU|eine Abstimmung im Stadtrat|Der Bundespräsident fertigt das Gesetz aus, danach wird es im Bundesgesetzblatt verkündet.
#Parteien
Welche Aufgabe haben Parteien laut Grundgesetz?|bei der politischen Willensbildung mitwirken|Gerichtsurteile fällen|Steuern einziehen|Gesetze unterschreiben|So steht es in Artikel 21 des Grundgesetzes.
#Verbände
Was tun Interessenverbände?|Sie vertreten die Interessen ihrer Mitglieder.|Sie beschließen Gesetze.|Sie sprechen Urteile.|Sie wählen den Kanzler.|Beispiele sind Umweltverbände oder Wirtschaftsverbände. Man spricht auch von Lobbyarbeit.
#Medien
Warum nennt man Medien oft die „vierte Gewalt“?|Sie kontrollieren und kritisieren die Mächtigen.|Sie machen die Gesetze.|Sie stellen die Polizei.|Sie wählen die Regierung.|Durch Berichte decken Medien Missstände auf und informieren die Bürger.
#Gewaltenteilung
Welche drei Gewalten gibt es in der Demokratie?|Legislative, Exekutive, Judikative|Polizei, Armee, Feuerwehr|Bund, Land, Gemeinde|Parteien, Medien, Verbände|Gesetzgebung, Ausführung und Rechtsprechung sind getrennt, damit niemand zu viel Macht hat.
#Opposition
Welche Hauptaufgabe hat die Opposition?|die Regierung kontrollieren|die Regierung bilden|Gesetze unterschreiben|Urteile sprechen|Die Opposition stellt kritische Fragen und zeigt Alternativen auf.
#Misstrauensvotum
Was bedeutet „konstruktives Misstrauensvotum“?|Ein Kanzler wird nur durch Wahl eines neuen abgesetzt.|Das Volk setzt den Kanzler ab.|Der Kanzler entlässt den Bundestag.|Der Bundesrat wählt den Kanzler.|So soll es nie eine Zeit ohne handlungsfähige Regierung geben.
#Politikzyklus
Womit beginnt der Politikzyklus?|mit einem Problem|mit einer Entscheidung|mit der Bewertung|mit einem Gesetz|Problem, Auseinandersetzung, Entscheidung, Bewertung: dann beginnt es oft neu.
#Föderalismus
Was bedeutet Föderalismus in Deutschland?|Bund und Länder teilen sich die Aufgaben.|Nur Berlin entscheidet alles.|Die Länder sind unabhängige Staaten.|Die EU regiert die Länder direkt.|Zum Beispiel ist Schule Ländersache. Darum gibt es in Niedersachsen eigene Lehrpläne.
@9.2 Mathematik
#Ähnlichkeit
Wann sind zwei Dreiecke ähnlich?|wenn alle Winkel übereinstimmen|wenn ihre Flächen gleich sind|wenn eine Seite gleich lang ist|wenn ihr Umfang gleich ist|Ähnliche Dreiecke haben gleiche Winkel. Ihre Seiten stehen im gleichen Verhältnis.
Ein Dreieck hat die Seiten 3, 4, 5, ein anderes 6, 8, 10. Was stimmt?|Sie sind ähnlich mit Faktor 2.|Sie sind deckungsgleich.|Sie sind nicht ähnlich.|Sie sind ähnlich mit Faktor 3.|Jede Seite wurde verdoppelt. Das Seitenverhältnis bleibt gleich.
Eine Figur wird mit Faktor 3 vergrößert. Wie ändert sich die Fläche?|Sie wird 9-mal so groß.|Sie wird 3-mal so groß.|Sie wird 6-mal so groß.|Sie wird 27-mal so groß.|Länge und Breite werden je verdreifacht. 3 · 3 = 9.
#Streckenlängen
In ähnlichen Dreiecken entspricht 4 cm der Länge 10 cm. Welche Länge entspricht 6 cm?|15 cm|12 cm|16 cm|20 cm|Der Faktor ist 10 : 4 = 2,5. Also 6 cm · 2,5 = 15 cm.
#Satz des Pythagoras
Was gilt im rechtwinkligen Dreieck mit der Hypotenuse c?|a² + b² = c²|a + b = c|a² − b² = c²|a² + c² = b²|Die Quadrate über den Katheten ergeben zusammen das Quadrat über der Hypotenuse.
Die Katheten sind 6 cm und 8 cm lang. Wie lang ist die Hypotenuse?|10 cm|14 cm|12 cm|9 cm|36 + 64 = 100. Die Wurzel aus 100 ist 10.
Die Hypotenuse ist 13 cm, eine Kathete 5 cm. Wie lang ist die andere Kathete?|12 cm|8 cm|10 cm|18 cm|169 − 25 = 144. Die Wurzel aus 144 ist 12.
#Rechtwinklige Dreiecke
Welche Seite ist die Hypotenuse?|die Seite gegenüber dem rechten Winkel|die kürzeste Seite|eine Seite am rechten Winkel|die Höhe des Dreiecks|Die Hypotenuse liegt dem rechten Winkel gegenüber und ist die längste Seite.
#Kathetensatz
Wie lautet der Kathetensatz für die Kathete a, wenn p der Hypotenusenabschnitt unter a ist?|a² = c · p|a² = p · q|a = c · p|a² = c + p|Das Quadrat über a ist so groß wie das Rechteck aus Hypotenuse c und Abschnitt p.
#Höhensatz
Wie lautet der Höhensatz?|h² = p · q|h² = c · p|h = p + q|h² = p² + q²|Das Quadrat der Höhe ist gleich dem Produkt der beiden Hypotenusenabschnitte.
Die Hypotenusenabschnitte sind p = 4 cm und q = 9 cm. Wie lang ist die Höhe?|6 cm|13 cm|36 cm|5 cm|h² = 4 · 9 = 36. Also ist h = 6 cm.
#Umkehrung des Pythagoras
Ist ein Dreieck mit den Seiten 7, 24 und 25 rechtwinklig?|Ja, denn 7² + 24² = 25².|Nein, denn 7 + 24 ist nicht 25.|Nein, das gilt nur für 3, 4, 5.|Ja, weil alle Seiten ganzzahlig sind.|49 + 576 = 625 = 25². Nach der Umkehrung ist das Dreieck rechtwinklig.
#Streckenberechnung
Wie lang ist die Diagonale eines Quadrats mit 1 m Seitenlänge?|√2 m|2 m|1,5 m|√3 m|d² = 1² + 1² = 2. Also d = √2 m, etwa 1,41 m.
#Quadratwurzeln
Was ist √1,44?|1,2|0,12|12|1,02|1,2 · 1,2 = 1,44.
Warum gibt es √(−4) bei den reellen Zahlen nicht?|Kein Quadrat einer reellen Zahl ist negativ.|Weil das Ergebnis −2 wäre.|Weil 4 keine Quadratzahl ist.|Weil Wurzeln immer ganz sind.|2 · 2 und (−2) · (−2) ergeben beide +4. Eine Zahl mal sich selbst ist nie negativ.
#Wurzelgesetze
Was ergibt √2 · √8?|4|√10|16|8|√2 · √8 = √16 = 4.
Wie kann man √50 vereinfachen?|5√2|25√2|2√5|10√5|√50 = √(25 · 2) = √25 · √2 = 5√2.
#Quadratwurzeln
Zwischen welchen ganzen Zahlen liegt √30?|zwischen 5 und 6|zwischen 4 und 5|zwischen 6 und 7|zwischen 15 und 16|5² = 25 und 6² = 36. 30 liegt dazwischen.
#Irrationale Zahlen
Was stimmt über √2?|Sie ist irrational.|Sie ist genau 1,41.|Sie ist genau 7/5.|Sie ist eine periodische Zahl.|√2 hat unendlich viele Nachkommastellen ohne Periode. Sie ist kein Bruch.
#Pythagoras im Alltag
Eine 5 m lange Leiter steht 3 m von der Wand entfernt. Wie hoch reicht sie?|4 m|2 m|8 m|3,5 m|25 − 9 = 16. Die Wurzel aus 16 ist 4.
#Vierfeldertafel
Was stellt eine Vierfeldertafel dar?|zwei Merkmale mit je zwei Ausprägungen|ein Merkmal mit vier Ausprägungen|drei Merkmale gleichzeitig|vier Merkmale mit je einer Ausprägung|Zum Beispiel Junge oder Mädchen und Brille oder keine Brille. Das ergibt vier Felder.
Von 30 Kindern tragen 10 eine Brille, 4 davon sind Jungen. Wie viele Mädchen tragen eine Brille?|6|4|14|26|10 Kinder mit Brille minus 4 Jungen ergibt 6 Mädchen.
#Baumdiagramme
Was macht man mit den Wahrscheinlichkeiten entlang eines Pfades?|multiplizieren|addieren|subtrahieren|dividieren|Das ist die Pfadmultiplikationsregel.
Was macht man mit mehreren Pfaden, die zum gleichen Ereignis gehören?|ihre Wahrscheinlichkeiten addieren|ihre Wahrscheinlichkeiten multiplizieren|den größten Pfad nehmen|sie voneinander abziehen|Das ist die Pfadadditionsregel (Summenregel).
#Zweistufige Zufallsversuche
Eine Münze wird zweimal geworfen. Wie groß ist P(zweimal Kopf)?|1/4|1/2|1/3|1/8|1/2 · 1/2 = 1/4.
In einer Urne sind 3 rote und 2 blaue Kugeln. Man zieht zweimal mit Zurücklegen. P(rot, rot)?|9/25|6/25|3/5|6/20|Mit Zurücklegen: 3/5 · 3/5 = 9/25. 6/20 wäre ohne Zurücklegen.
#Baumdiagramme
Welche Summe haben die Wahrscheinlichkeiten aller Äste, die von einem Punkt ausgehen?|1|0|100|Das ist verschieden.|Irgendein Ergebnis tritt sicher ein. Zusammen ergibt das immer 1.
#Vierfeldertafel
Es gilt P(A) = 0,4 und P(A und B) = 0,1. Wie groß ist P(A und nicht B)?|0,3|0,5|0,04|0,6|In der Zeile von A stehen 0,1 und der Rest. 0,4 − 0,1 = 0,3.
@9.2 Deutsch
#Novelle
Was ist typisch für eine Novelle?|ein besonderes Ereignis mit Wendepunkt|viele Strophen mit Reimen|ein Text nur aus Dialogen|eine sachliche Anleitung|Eine Novelle erzählt eine ungewöhnliche Begebenheit. Oft gibt es einen klaren Wendepunkt.
Was ist ein Dingsymbol in einer Novelle?|ein wichtiger Gegenstand, der immer wiederkehrt|eine Zeichnung im Buch|der Titel der Geschichte|eine Figur ohne Namen|Ein Gegenstand taucht mehrfach auf und steht für etwas Wichtiges in der Handlung.
#Parabel
Was ist eine Parabel in der Literatur?|eine gleichnishafte Erzählung mit tieferem Sinn|eine gebogene Linie in Mathe|ein lustiges Gedicht mit Reimen|ein Zeitungsbericht|Die Geschichte erzählt ein Bild. Der Leser soll es auf eine allgemeine Wahrheit übertragen.
Was ist bei einer Parabel die Sachebene?|die eigentlich gemeinte Bedeutung|die erzählte Bildgeschichte|der Ort der Handlung|die Anzahl der Figuren|Die Bildebene ist die Geschichte. Die Sachebene ist das, was damit gemeint ist.
Wer schrieb die Parabel „Vor dem Gesetz“?|Franz Kafka|Johann Wolfgang von Goethe|Bertolt Brecht|Gotthold Ephraim Lessing|„Vor dem Gesetz“ ist eine bekannte Parabel von Franz Kafka.
Aus welchem Werk stammt die berühmte Ringparabel?|„Nathan der Weise“ von Lessing|„Faust“ von Goethe|„Die Räuber“ von Schiller|„Der Prozess“ von Kafka|In Lessings Drama erzählt Nathan die Ringparabel über die drei Religionen.
#Charakterisierung
Was ist eine indirekte Charakterisierung?|Eigenschaften zeigen sich im Handeln der Figur.|Der Erzähler nennt Eigenschaften direkt.|Die Figur wird gezeichnet.|Die Figur stellt sich selbst vor.|Der Leser erschließt die Eigenschaften selbst aus Verhalten und Reden der Figur.
Welcher Satz ist eine direkte Charakterisierung?|„Sie war sehr geizig.“|„Sie zählte jede Münze dreimal.“|„Sie gab nie Trinkgeld.“|„Sie versteckte ihr Geld im Keller.“|Hier wird die Eigenschaft direkt genannt. In den anderen Sätzen zeigt sie sich nur im Verhalten.
Was gehört in die Einleitung einer Charakterisierung?|Titel, Autor und die Figur|die eigene Lieblingsszene|das Ende der Geschichte|eine Liste aller Kapitel|Die Einleitung nennt Werk, Autor und stellt die Figur kurz vor.
#Interpretation
In welcher Zeitform schreibt man eine Interpretation?|im Präsens|im Präteritum|im Futur|im Plusquamperfekt|Interpretationen und Inhaltsangaben schreibt man in der Gegenwart.
#Erzählperspektive
Was kennzeichnet einen Ich-Erzähler?|Er ist selbst eine Figur der Handlung.|Er weiß alles über alle Figuren.|Er erzählt immer in der Er-Form.|Er kommt im Text nie vor.|Der Ich-Erzähler erlebt die Geschichte mit und erzählt aus seiner Sicht.
Was kann ein auktorialer Erzähler?|Er kennt die Gedanken aller Figuren.|Er sieht nur durch eine Figur.|Er spricht nur in Dialogen.|Er weiß weniger als die Figuren.|Der auktoriale Erzähler ist allwissend und kommentiert oft das Geschehen.
Was kennzeichnet einen personalen Erzähler?|Er erzählt in Er- oder Sie-Form aus Sicht einer Figur.|Er erzählt in Ich-Form.|Er weiß alles über alle Figuren.|Er spricht den Leser ständig an.|Der Leser erlebt alles durch die Augen einer Figur, aber in der dritten Person.
#Fachbegriffe
Was ist ein Leitmotiv?|ein Bild oder Satz, der im Text wiederkehrt|die Überschrift eines Kapitels|der Hauptgrund für eine Tat|die erste Zeile eines Gedichts|Ein Leitmotiv taucht immer wieder auf und verbindet so wichtige Stellen.
#Metrum
Was ist das Metrum eines Gedichts?|die regelmäßige Folge betonter Silben|die Anzahl der Strophen|das Muster der Reime|die Länge des Titels|Das Metrum ist das Versmaß: betonte und unbetonte Silben wechseln regelmäßig.
Wie ist ein Jambus aufgebaut?|unbetont, betont|betont, unbetont|betont, unbetont, unbetont|betont, betont|Beispiel: ge-SANG. Erst unbetont, dann betont.
Wie ist ein Trochäus aufgebaut?|betont, unbetont|unbetont, betont|unbetont, unbetont, betont|betont, betont|Beispiel: SON-ne. Erst betont, dann unbetont.
#Reimschema
Welches Reimschema ist ein Kreuzreim?|abab|aabb|abba|aaaa|Beim Kreuzreim reimen sich Zeile 1 und 3 sowie 2 und 4.
Welches Reimschema ist ein umarmender Reim?|abba|abab|aabb|abcd|Die äußeren Zeilen umschließen das innere Reimpaar wie eine Umarmung.
#Gedichtformen
Wie ist ein klassisches Sonett aufgebaut?|zwei Vierzeiler und zwei Dreizeiler|drei Vierzeiler und ein Zweizeiler|vier Vierzeiler|eine Strophe mit zehn Versen|Das Sonett hat 14 Verse: zwei Quartette und zwei Terzette.
#Epochen
Welches Thema ist typisch für Gedichte des Barock?|Vergänglichkeit (Vanitas)|Großstadt und Maschinen|Urlaub am Meer|Fußball und Sport|Im und nach dem Dreißigjährigen Krieg schrieben Dichter oft über Tod und Vergänglichkeit.
Welche Motive sind typisch für die Romantik?|Sehnsucht, Nacht und Natur|Fabriken und Großstadtlärm|Kriegstechnik und Panzer|Computer und Technik|Die Romantiker sehnten sich nach Ferne und Gefühl. Die blaue Blume ist ihr Symbol.
Welches Thema ist typisch für den Expressionismus um 1910?|Großstadt und Weltuntergang|Ritter und Burgen|Schäfer und Idylle|Mondnacht und Sehnsucht|Expressionisten beschrieben die laute, bedrohliche Großstadt und Angst vor dem Untergang.
Zu welcher Epoche gehört Joseph von Eichendorff?|Romantik|Barock|Expressionismus|Aufklärung|Eichendorff ist einer der bekanntesten Dichter der Romantik.
Zu welcher Epoche gehört Andreas Gryphius?|Barock|Romantik|Expressionismus|Sturm und Drang|Gryphius lebte im 17. Jahrhundert und schrieb über Krieg und Vergänglichkeit.
#Fachbegriffe
Was ist ein Enjambement?|Der Satz geht über das Versende hinaus.|Zwei Verse reimen sich.|Ein Wort wird wiederholt.|Eine Strophe endet mit einer Frage.|Der Satz springt in die nächste Zeile. Man nennt das auch Zeilensprung.
Wer ist das lyrische Ich?|der Sprecher im Gedicht|immer der Dichter selbst|der Leser des Gedichts|der Verlag des Buches|Das lyrische Ich spricht im Gedicht. Es ist nicht automatisch der Autor.
@9.2 Englisch
#If-clauses
Welcher Satz ist ein richtiger if-Satz Typ I?|If it rains, we will stay at home.|If it will rain, we stay at home.|If it rained, we will stay at home.|If it rains, we would stayed home.|Typ I: if + simple present, Hauptsatz mit will.
Welcher Satz ist ein richtiger if-Satz Typ II?|If I had more money, I would buy a bike.|If I have more money, I would buy a bike.|If I would have money, I buy a bike.|If I had more money, I will buy a bike.|Typ II: if + simple past, Hauptsatz mit would.
Welcher Satz ist ein richtiger if-Satz Typ III?|If you had studied, you would have passed.|If you studied, you would have pass.|If you have studied, you will pass.|If you had study, you would passed.|Typ III: if + past perfect, Hauptsatz mit would have + past participle.
Welcher if-Satz-Typ beschreibt etwas Verpasstes in der Vergangenheit?|Typ III|Typ I|Typ II|Typ 0|Typ III spricht über die Vergangenheit, die man nicht mehr ändern kann.
Wofür benutzt man den if-Satz Typ II?|für Unwahrscheinliches oder Unwirkliches in der Gegenwart|für sichere Pläne morgen|für vergangene Fakten|für Befehle|Typ II: Etwas ist jetzt nicht so oder eher unwahrscheinlich.
Ergänze: „If I ___ you, I would apologize.“|were|am|will be|have been|In „If I were you“ steht were. Das ist eine feste Wendung für Ratschläge.
Ergänze: „If she ___, we will play cards.“|comes|will come|came|would come|Im if-Teil von Typ I steht simple present, also comes.
#Reported speech
She said, „I am tired.“ Wie lautet das in indirekter Rede?|She said that she was tired.|She said that I am tired.|She said that she is tire.|She said that she has been tire.|Nach said wird die Zeit zurückverschoben: am wird zu was.
He said, „I have finished.“ Wie lautet das in indirekter Rede?|He said that he had finished.|He said that he has finish.|He said that I had finished.|He said that he finishes.|Present perfect wird zu past perfect: have finished wird zu had finished.
She said, „I will help you.“ Wie lautet das in indirekter Rede?|She said that she would help me.|She said that she will helps me.|She said that I would help you.|She said that she helped me.|Will wird zu would. Die Pronomen werden angepasst.
Was wird in der indirekten Rede meist aus „tomorrow“?|the next day|yesterday|the day before|today|Aus tomorrow wird the next day oder the following day.
Was wird in der indirekten Rede meist aus „now“?|then|soon|before|ago|Auch Orts- und Zeitangaben ändern sich: now wird zu then, here zu there.
#Reported questions
„Where do you live?“ Wie lautet die indirekte Frage?|He asked me where I lived.|He asked me where did I live.|He asked me where do I live.|He asked me where lived I.|In indirekten Fragen gibt es kein do/did und die Wortstellung ist wie im Aussagesatz.
„Are you hungry?“ Wie lautet die indirekte Frage?|She asked if I was hungry.|She asked was I hungry if.|She asked that I am hungry.|She asked are you hungry.|Ja/Nein-Fragen werden mit if oder whether eingeleitet.
#Reported commands
„Close the door!“ Wie lautet das in indirekter Rede?|He told me to close the door.|He told me close the door.|He told me that close the door.|He told me closing the door.|Aufforderungen gibt man mit tell + Person + to + Infinitiv wieder.
„Don't shout!“ Wie lautet das in indirekter Rede?|She told us not to shout.|She told us don't shout.|She told us to not shouting.|She told us that not shout.|Verneinte Aufforderung: told + Person + not to + Infinitiv.
#Canada
Was ist die Hauptstadt von Kanada?|Ottawa|Toronto|Vancouver|Montreal|Toronto ist größer, aber die Hauptstadt ist Ottawa.
Welche Amtssprachen hat Kanada?|Englisch und Französisch|Englisch und Spanisch|nur Englisch|Englisch und Deutsch|Besonders in Québec wird viel Französisch gesprochen.
Wie nennt man Ureinwohner-Gruppen in Kanada?|First Nations, Inuit und Métis|Aborigines und Maori|Celts und Saxons|Pilgrims und Settlers|Das sind die drei anerkannten indigenen Gruppen Kanadas.
#Ireland
Was ist die Hauptstadt von Irland?|Dublin|Belfast|Cork|Edinburgh|Belfast ist die Hauptstadt von Nordirland, das zum Vereinigten Königreich gehört.
#Scotland
Was ist die Hauptstadt von Schottland?|Edinburgh|Glasgow|Aberdeen|Dublin|Glasgow ist die größte Stadt, aber Hauptstadt ist Edinburgh.
#Environment
Was bedeutet „renewable energy“?|erneuerbare Energie|teure Energie|alte Energie|Atomenergie|Wind, Sonne und Wasser sind erneuerbare Energiequellen.
Was bedeutet „to reduce waste“?|Müll verringern|Müll sammeln|Müll verkaufen|Müll verbrennen|To reduce heißt verringern, waste heißt Abfall.
#Youth culture
Was bedeutet „peer pressure“?|Gruppendruck unter Gleichaltrigen|Druck durch Lehrkräfte|hoher Luftdruck|Prüfungsangst|Peers sind Gleichaltrige. Man fühlt sich gedrängt, mitzumachen.
#Opinion essay
Welches Wort leitet ein Gegenargument ein?|However, …|Furthermore, …|Firstly, …|For instance, …|However heißt jedoch. Furthermore fügt etwas hinzu, for instance bringt ein Beispiel.
Wie ist ein opinion essay aufgebaut?|introduction, main part, conclusion|title, picture, signature|question, answer, question|beginning, middle, beginning|Einleitung mit Thema, Hauptteil mit Argumenten, Schluss mit deiner Meinung.
@9.2 Biologie
#Sexualhormone
Welches ist das wichtigste männliche Sexualhormon?|Testosteron|Östrogen|Insulin|Adrenalin|Testosteron wird vor allem in den Hoden gebildet.
Welche Hormone steuern vor allem den weiblichen Zyklus?|Östrogen und Progesteron|Insulin und Glukagon|Testosteron und Adrenalin|Thyroxin und Melatonin|Sie werden in den Eierstöcken gebildet und steuern Eisprung und Schleimhaut.
#Zyklus
Wann findet bei einem 28-Tage-Zyklus etwa der Eisprung statt?|etwa um den 14. Tag|am 1. Tag|am 28. Tag|jeden Tag|Der Eisprung liegt etwa in der Mitte. Der Zyklus kann aber schwanken.
#Schwangerschaft
Wo findet normalerweise die Befruchtung statt?|im Eileiter|in der Scheide|im Eierstock|in der Plazenta|Ei- und Spermienzelle treffen sich im Eileiter.
Wo nistet sich der Keim nach der Befruchtung ein?|in der Gebärmutterschleimhaut|im Eileiter|im Eierstock|in der Harnblase|Die gut durchblutete Schleimhaut versorgt den Keim.
Welche Aufgabe hat die Plazenta?|Sie versorgt das Kind mit Nährstoffen und Sauerstoff.|Sie bildet die Knochen des Kindes.|Sie produziert Muttermilch.|Sie atmet für die Mutter.|Über die Plazenta tauschen Mutter und Kind Stoffe aus, ohne dass sich das Blut mischt.
#Verhütung
Welches Verhütungsmittel schützt auch vor sexuell übertragbaren Infektionen?|das Kondom|die Pille|die Spirale|der Hormonring|Nur das Kondom bildet eine Barriere gegen Erreger wie HIV.
Wie wirkt die Antibabypille hauptsächlich?|Hormone verhindern den Eisprung.|Sie tötet Viren ab.|Sie verschließt den Eileiter.|Sie senkt den Blutzucker.|Die Hormone in der Pille unterdrücken den Eisprung.
#Sexuelle Vielfalt
Was bedeutet „homosexuell“?|sich zum gleichen Geschlecht hingezogen fühlen|sich zu niemandem hingezogen fühlen|sich nur zum anderen Geschlecht hingezogen fühlen|zwei Geschlechtsorgane haben|Menschen lieben unterschiedlich. Jede Person verdient Respekt.
Was bedeutet „trans“ bei einer Person?|Ihr Geschlecht passt nicht zum bei Geburt zugewiesenen.|Sie wechselt oft den Wohnort.|Sie liebt nur Menschen aus dem Ausland.|Sie hat eine ansteckende Krankheit.|Geschlechtsidentität ist das innere Wissen, welches Geschlecht man hat.
#Krankheitserreger
Was unterscheidet Viren von Bakterien?|Viren brauchen Wirtszellen zur Vermehrung.|Viren sind größer als Bakterien.|Viren haben einen eigenen Stoffwechsel.|Viren kann man mit Antibiotika töten.|Viren vermehren sich nur in fremden Zellen. Bakterien sind eigene Lebewesen.
Gegen welche Erreger helfen Antibiotika?|gegen Bakterien|gegen Viren|gegen alle Erreger|gegen Allergien|Bei einer Grippe durch Viren helfen Antibiotika nicht.
#Immunsystem
Was ist ein Antigen?|ein Merkmal, das das Immunsystem als fremd erkennt|ein Medikament gegen Fieber|eine Blutgruppe|ein Teil der Nervenzelle|Antigene sitzen zum Beispiel auf der Oberfläche von Erregern.
Welche Zellen bilden Antikörper?|Plasmazellen aus B-Lymphozyten|rote Blutkörperchen|Nervenzellen|Hautzellen|Aktivierte B-Zellen werden zu Plasmazellen und geben Antikörper ab.
#Antigen-Antikörper-Reaktion
Was passiert bei der Antigen-Antikörper-Reaktion?|Antikörper binden passgenau und verklumpen Erreger.|Antikörper verwandeln Erreger in Zucker.|Antigene bilden neue Blutzellen.|Erreger werden größer und stärker.|Wie Schlüssel und Schloss binden sie. Fresszellen beseitigen dann die Klumpen.
#Immunsystem
Welche Aufgabe haben Fresszellen (Makrophagen)?|Sie nehmen Erreger auf und verdauen sie.|Sie bilden Hormone.|Sie leiten Nervensignale.|Sie transportieren Sauerstoff.|Fresszellen gehören zur ersten Abwehr und zeigen Erregerteile anderen Abwehrzellen.
Warum wird man bei manchen Krankheiten nur einmal krank?|Gedächtniszellen erkennen den Erreger wieder.|Der Erreger stirbt weltweit aus.|Das Blut wird dicker.|Die Haut wird undurchlässig.|Bei der zweiten Infektion reagiert das Immunsystem so schnell, dass man oft nichts merkt.
#Impfen
Wie funktioniert eine aktive Impfung?|Der Körper bildet selbst Antikörper und Gedächtniszellen.|Man bekommt fertige Antikörper gespritzt.|Man bekommt Antibiotika.|Man bekommt rote Blutkörperchen.|Abgeschwächte Erreger oder Erregerteile trainieren das Immunsystem. Der Schutz hält lange.
Was bekommt man bei einer passiven Impfung?|fertige Antikörper|abgeschwächte Erreger|Gedächtniszellen|Antibiotika|Der Schutz wirkt sofort, hält aber nur einige Wochen bis wenige Monate.
#HIV
Welche Zellen greift HIV besonders an?|T-Helferzellen des Immunsystems|rote Blutkörperchen|Hautzellen|Knochenzellen|Ohne T-Helferzellen wird die Abwehr schwach. Andere Erreger haben dann leichtes Spiel.
Was ist AIDS?|das Krankheitsstadium einer unbehandelten HIV-Infektion|ein Impfstoff gegen HIV|eine Bakterienart|ein Antibiotikum|Mit heutigen Medikamenten kommt es bei HIV meist nicht mehr zu AIDS.
Wodurch wird HIV NICHT übertragen?|durch Umarmen oder Händeschütteln|durch ungeschützten Sex|durch gemeinsame Spritzen|durch infiziertes Blut|Im Alltag besteht keine Ansteckungsgefahr. Schutz bieten Kondome und saubere Spritzen.
#Rauchen
Welcher Stoff im Tabakrauch macht abhängig?|Nikotin|Sauerstoff|Koffein|Vitamin C|Nikotin wirkt auf das Gehirn und macht schnell süchtig.
Was bewirkt Kohlenmonoxid aus dem Zigarettenrauch?|Es behindert den Sauerstofftransport im Blut.|Es stärkt die Lunge.|Es senkt den Blutzucker.|Es verbessert die Ausdauer.|Kohlenmonoxid besetzt den roten Blutfarbstoff. Weniger Sauerstoff kommt im Körper an.
#Drogen
Wie wirkt Alkohol auf das Nervensystem?|Er verlangsamt die Reaktionen.|Er macht schneller und klarer.|Er stärkt das Gedächtnis.|Er hat gar keine Wirkung.|Alkohol stört die Signalübertragung im Gehirn. Darum ist er im Straßenverkehr gefährlich.
@9.2 Physik
#Temperatur
Was ist die Temperatur im Teilchenmodell?|ein Maß für die mittlere Teilchenbewegung|die Anzahl der Teilchen|die Größe der Teilchen|die Farbe der Teilchen|Je schneller sich die Teilchen bewegen, desto höher ist die Temperatur.
#Innere Energie
Was ist die innere Energie eines Körpers?|die gesamte Energie seiner Teilchen|nur seine Höhenenergie|seine Masse in Kilogramm|seine Geschwindigkeit|Dazu gehören die Bewegung der Teilchen und die Energie in ihren Bindungen.
#Phasenübergänge
Was passiert mit der Temperatur von Eis, während es schmilzt?|Sie bleibt gleich bei 0 °C.|Sie steigt schnell an.|Sie sinkt unter 0 °C.|Sie schwankt stark.|Die zugeführte Energie löst die Bindungen zwischen den Teilchen und erhöht nicht die Temperatur.
Bei welcher Temperatur siedet Wasser bei normalem Luftdruck?|bei 100 °C|bei 0 °C|bei 50 °C|bei 212 °C|Auf hohen Bergen ist der Luftdruck kleiner. Dort siedet Wasser schon früher.
Was passiert energetisch, wenn Wasser gefriert?|Es gibt Energie an die Umgebung ab.|Es nimmt Energie auf.|Es braucht elektrische Energie.|Es passiert energetisch nichts.|Beim Erstarren wird die Energie wieder frei, die beim Schmelzen nötig war.
#Wärmekapazität
Was gibt die spezifische Wärmekapazität an?|die Energie, um 1 kg um 1 K zu erwärmen|die Temperatur beim Sieden|die Masse eines Liters|die Leistung einer Heizung|Jeder Stoff braucht unterschiedlich viel Energie zum Erwärmen.
Wie groß ist die spezifische Wärmekapazität von Wasser ungefähr?|4,19 kJ/(kg·K)|0,45 kJ/(kg·K)|1,00 kJ/(kg·K)|41,9 kJ/(kg·K)|Wasser hat eine sehr große Wärmekapazität im Vergleich zu Metallen.
Mit welcher Formel berechnet man die nötige Energie zum Erwärmen?|Q = c · m · ΔT|Q = m · g · h|Q = F · s|Q = c : m · ΔT|Wärmekapazität mal Masse mal Temperaturänderung.
Wie viel Energie braucht man etwa, um 2 kg Wasser um 10 K zu erwärmen?|etwa 84 kJ|etwa 8,4 kJ|etwa 42 kJ|etwa 840 kJ|4,19 kJ/(kg·K) · 2 kg · 10 K = 83,8 kJ.
#Wasser
Warum gleicht das Meer das Klima an der Küste aus?|Wasser speichert viel Wärme.|Wasser ist immer 20 °C warm.|Wasser erzeugt eigene Energie.|Wasser leitet keinen Wind.|Wegen der großen Wärmekapazität erwärmt und kühlt Wasser nur langsam.
#Wärmeübertragung
In welche Richtung fließt Wärme von selbst?|vom wärmeren zum kälteren Körper|vom kälteren zum wärmeren Körper|immer nach oben|gar nicht ohne Strom|Deshalb wird heißer Tee im Zimmer von selbst kalt, nie umgekehrt.
#Energieentwertung
Was bedeutet Energieentwertung?|Energie wird zu weniger nutzbarer Wärme.|Energie verschwindet komplett.|Energie wird billiger.|Energie wird neu erzeugt.|Die Energie bleibt erhalten, verteilt sich aber als Wärme und ist kaum noch nutzbar.
#Energiesparen
Wie lüftet man im Winter am energiesparendsten?|kurz und weit öffnen (Stoßlüften)|das Fenster stundenlang kippen|gar nie lüften|bei voller Heizung offen lassen|Beim Stoßlüften tauscht sich die Luft schnell, Wände und Möbel kühlen kaum aus.
#Druck
Wie berechnet man den Druck?|p = F : A|p = F · A|p = m · g|p = A : F|Druck ist Kraft pro Fläche. Die Einheit ist Pascal (N/m²).
Wie viel Pascal sind 1 bar?|100 000 Pa|1000 Pa|10 Pa|1 000 000 Pa|1 bar = 100 000 Pa. Das ist etwa der Luftdruck auf Meereshöhe.
#Gasdruck
Wie entsteht Gasdruck im Teilchenmodell?|Teilchen stoßen gegen die Wände.|Teilchen kleben an den Wänden.|Teilchen stehen still.|Teilchen werden immer größer.|Viele schnelle Stöße auf die Wand ergeben zusammen eine Kraft, also Druck.
#Gasgesetze
Ein Gas wird in einer festen Flasche erwärmt. Was passiert mit dem Druck?|Er steigt.|Er sinkt.|Er bleibt gleich.|Er wird null.|Die Teilchen werden schneller und stoßen häufiger und stärker gegen die Wände.
Das Volumen eines Gases wird bei gleicher Temperatur halbiert. Was passiert mit dem Druck?|Er verdoppelt sich.|Er halbiert sich.|Er bleibt gleich.|Er vervierfacht sich.|Bei gleicher Temperatur gilt p · V = konstant (Gesetz von Boyle-Mariotte).
#Kreisprozesse
Was braucht ein Stirlingmotor, um zu laufen?|einen Temperaturunterschied|Benzin im Tank|eine Batterie|starken Wind|Er nutzt eine warme und eine kalte Seite und wandelt Wärme in Bewegung um.
#Wirkungsgrad
Was gibt der Wirkungsgrad an?|Anteil der nutzbaren an der zugeführten Energie|die Geschwindigkeit einer Maschine|das Gewicht eines Motors|die Laufzeit einer Maschine|η = nutzbare Energie : zugeführte Energie.
Ein Motor bekommt 100 J und gibt 30 J nutzbare Energie ab. Wie groß ist der Wirkungsgrad?|30 %|70 %|130 %|3 %|30 J : 100 J = 0,3 = 30 %. Der Rest wird zu Wärme.
Warum kann der Wirkungsgrad nie über 100 % liegen?|Man kann keine Energie aus dem Nichts gewinnen.|Weil Prozent nur bis 50 geht.|Weil Motoren zu klein sind.|Weil Strom zu teuer ist.|Nach dem Energieerhaltungssatz kommt nie mehr heraus, als hineingesteckt wird.
#Kraftwerke
Was bedeutet Kraft-Wärme-Kopplung?|Die Abwärme eines Kraftwerks wird zum Heizen genutzt.|Ein Kraftwerk läuft nur im Winter.|Wind und Sonne werden gekoppelt.|Ein Motor treibt zwei Autos an.|So wird mehr von der Energie genutzt. Der Gesamtwirkungsgrad steigt.
#Temperatur
Wo liegt der absolute Nullpunkt?|bei −273,15 °C|bei 0 °C|bei −100 °C|bei −373 °C|Kälter geht es nicht. Das entspricht 0 Kelvin.
Wie viel Kelvin sind etwa 20 °C?|293 K|20 K|253 K|373 K|Man addiert 273: 20 + 273 = 293 K.
@9.2 Chemie
#Ionen
Was ist ein Ion?|ein elektrisch geladenes Teilchen|ein ungeladenes Atom|ein Teil des Atomkerns|ein besonderes Molekül aus Wasser|Ionen entstehen, wenn Atome Elektronen abgeben oder aufnehmen.
Wie wird aus einem Natriumatom ein Natrium-Ion?|Es gibt ein Elektron ab.|Es nimmt ein Elektron auf.|Es gibt ein Proton ab.|Es nimmt ein Neutron auf.|Durch die Abgabe eines Elektrons entsteht das positiv geladene Na⁺.
Wie wird aus einem Chloratom ein Chlorid-Ion?|Es nimmt ein Elektron auf.|Es gibt ein Elektron ab.|Es gibt zwei Protonen ab.|Es verliert ein Neutron.|Mit einem zusätzlichen Elektron entsteht das negativ geladene Cl⁻.
#Edelgaskonfiguration
Was bedeutet Edelgaskonfiguration?|eine voll besetzte Außenschale wie bei Edelgasen|ein Atom wird zu einem Gas|ein Atom verliert alle Elektronen|ein Atom hat keinen Kern|Atome erreichen durch Abgabe oder Aufnahme von Elektronen diesen stabilen Zustand.
Welchem Edelgas gleicht das Natrium-Ion Na⁺ in der Elektronenhülle?|Neon|Argon|Helium|Krypton|Na⁺ hat 10 Elektronen, genau wie Neon.
#Ionen
Wie nennt man ein positiv geladenes Ion?|Kation|Anion|Isotop|Molekül|Kationen sind positiv, Anionen negativ geladen.
#Ionenbindung
Was hält eine Ionenbindung zusammen?|die Anziehung entgegengesetzt geladener Ionen|gemeinsame Neutronen|Klebstoff zwischen den Atomen|die Schwerkraft|Plus und Minus ziehen sich an. Das ergibt starke Bindungen im Salz.
#Salze
Wie heißt Kochsalz chemisch?|Natriumchlorid|Natriumoxid|Kaliumchlorid|Calciumcarbonat|Kochsalz besteht aus Natrium- und Chlorid-Ionen, Formel NaCl.
#Ionengitter
Wie sind die Ionen in einem Salzkristall angeordnet?|regelmäßig in einem Ionengitter|völlig ungeordnet|in langen Ketten|als einzelne Moleküle|Positive und negative Ionen wechseln sich in allen Richtungen regelmäßig ab.
#Eigenschaften von Salzen
Warum haben Salze eine hohe Schmelztemperatur?|Die Ionen ziehen sich sehr stark an.|Salze enthalten viel Wasser.|Salze sind sehr leicht.|Salze bestehen aus Edelgasen.|Man braucht viel Energie, um das Gitter aufzubrechen. Kochsalz schmilzt erst bei 801 °C.
Wann leitet ein Salz elektrischen Strom?|als Schmelze oder gelöst in Wasser|nur als fester Kristall|niemals|nur bei Kälte|Dann sind die Ionen beweglich und können Ladung transportieren.
#Leitfähigkeit
Welche Flüssigkeit leitet Strom am besten?|Kochsalzlösung|destilliertes Wasser|Zuckerlösung|reines Öl|In Salzlösung gibt es frei bewegliche Ionen. Zucker bildet keine Ionen.
#Eigenschaften von Salzen
Was passiert, wenn man mit dem Hammer auf einen Salzkristall schlägt?|Er zerspringt, weil er spröde ist.|Er verbiegt sich wie Metall.|Er wird weich wie Knete.|Er bleibt völlig unverändert.|Verschieben sich die Gitterschichten, stehen gleiche Ladungen nebeneinander und stoßen sich ab.
#Ionen
Welche Ladung hat ein Magnesium-Ion?|Mg²⁺|Mg⁺|Mg²⁻|Mg³⁺|Magnesium steht in der II. Hauptgruppe und gibt 2 Elektronen ab.
Welche Ladung hat ein Oxid-Ion?|O²⁻|O⁺|O⁻|O²⁺|Sauerstoff hat 6 Valenzelektronen und nimmt 2 auf.
#Formeln
Welche Formel hat Magnesiumchlorid?|MgCl₂|MgCl|Mg₂Cl|Mg₂Cl₃|Ein Mg²⁺ braucht zwei Cl⁻, damit die Ladungen ausgeglichen sind.
Welche Formel hat Calciumoxid?|CaO|CaO₂|Ca₂O|Ca₂O₃|Ca²⁺ und O²⁻ gleichen sich im Verhältnis 1 : 1 aus.
Welche Formel hat Aluminiumoxid?|Al₂O₃|AlO|AlO₂|Al₃O₂|Zwei Al³⁺ (6 plus) und drei O²⁻ (6 minus) gleichen sich aus.
#Reaktionen
Was entsteht, wenn Natrium mit Chlor reagiert?|Natriumchlorid|Natronlauge|Wasserstoff|Chlorwasser|Die Reaktion ist stark exotherm. Es entsteht Kochsalz.
Was entsteht, wenn Natrium mit Wasser reagiert?|Natronlauge und Wasserstoff|Kochsalz und Sauerstoff|Natriumoxid und Chlor|Zucker und Kohlenstoffdioxid|Natrium flitzt zischend über das Wasser. Dabei entsteht brennbarer Wasserstoff.
#Nachweise
Wie weist man Wasserstoff nach?|mit der Knallgasprobe|mit Kalkwasser|mit der Glimmspanprobe|mit Iodlösung|Wasserstoff verbrennt mit einem typischen Knall oder Pfeifen.
#Reaktionen
Wie ist die Lösung, nachdem Natrium mit Wasser reagiert hat?|alkalisch|sauer|neutral|ölig|Es entsteht Natronlauge. Ein Indikator zeigt das an.
Welches Alkalimetall reagiert heftiger mit Wasser?|Kalium|Lithium|Natrium|alle gleich stark|Kalium steht weiter unten in der Gruppe und gibt sein Valenzelektron leichter ab.
#Halogenide
Was sind Halogenide?|Salze mit Halogenid-Ionen|Edelgasverbindungen|Metalllegierungen|Säuren aus Kohlenstoff|Beispiele sind Natriumchlorid oder Kaliumbromid.
#Formeln
Welche Formel hat Kaliumiodid?|KI|KI₂|K₂I|KaI|K⁺ und I⁻ verbinden sich im Verhältnis 1 : 1.
@9.2 Erdkunde
#Europäische Union
Wie viele Mitgliedstaaten hat die EU?|27|28|15|50|Seit dem Austritt Großbritanniens 2020 sind es 27 Staaten.
Welche vier Freiheiten gelten im EU-Binnenmarkt?|Waren, Dienstleistungen, Kapital, Personen|Waffen, Wahlen, Wetter, Wasser|Rede, Presse, Religion, Kunst|Zoll, Steuern, Gebühren, Mieten|Diese dürfen sich innerhalb der EU frei bewegen.
Was regelt das Schengener Abkommen?|den Wegfall von Grenzkontrollen|eine gemeinsame Armee|gleiche Schulferien|eine gemeinsame Sprache|Zwischen den Schengen-Staaten kann man meist ohne Passkontrolle reisen.
Wo hat das Europäische Parlament seinen offiziellen Sitz?|in Straßburg|in Berlin|in Paris|in Rom|Die Plenarsitzungen finden in Straßburg statt, viele Ausschüsse tagen in Brüssel.
Mit welchem Vertrag wurde 1957 die EWG gegründet?|mit den Römischen Verträgen|mit dem Versailler Vertrag|mit dem Vertrag von Paris 1990|mit dem Zwei-plus-Vier-Vertrag|Die Europäische Wirtschaftsgemeinschaft ist eine Vorläuferin der heutigen EU.
#Handel
Was ist ein Export?|die Ausfuhr von Waren ins Ausland|die Einfuhr von Waren|der Verkauf im eigenen Ort|eine Steuer auf Waren|Import ist die Einfuhr, Export die Ausfuhr.
Welche Güter exportiert Deutschland am meisten?|Autos und Fahrzeugteile|Bananen und Kaffee|Erdöl und Erdgas|Reis und Weizen|Kraftfahrzeuge sind seit Jahren das wichtigste Exportgut Deutschlands.
Was ist ein Zoll?|eine Abgabe auf eingeführte Waren|ein Grenzfluss|eine Maßeinheit für Gewicht|eine Bank in Brüssel|Zölle machen ausländische Waren teurer. Freihandel baut sie ab.
#Globalisierung
Was versteht man unter Globalisierung?|die weltweite Verflechtung von Wirtschaft und Gesellschaft|den Bau eines Globus|die Abschottung eines Landes|die Erwärmung der Erde|Waren, Informationen und Menschen bewegen sich heute weltweit sehr schnell.
#Disparitäten
Was sind räumliche Disparitäten?|Unterschiede im Entwicklungsstand von Räumen|Höhenunterschiede im Gebirge|Zeitzonen der Erde|Grenzen zwischen Ländern|Zum Beispiel unterscheiden sich Länder stark in Einkommen, Bildung und Gesundheit.
#Entwicklungsindikatoren
Was misst das Bruttoinlandsprodukt (BIP)?|den Wert aller Waren und Dienstleistungen eines Landes|die Zahl der Einwohner|die Fläche eines Landes|die Höhe der Berge|Das BIP zeigt die Wirtschaftsleistung eines Landes in einem Jahr.
Wie berechnet man das BIP pro Kopf?|BIP geteilt durch Einwohnerzahl|BIP mal Einwohnerzahl|BIP geteilt durch Fläche|BIP minus Exporte|So kann man große und kleine Länder besser vergleichen.
#HDI
Welche drei Bereiche fließen in den HDI ein?|Lebenserwartung, Bildung, Einkommen|Fläche, Klima, Einwohner|Exporte, Importe, Zölle|Militär, Sport, Kultur|Der Human Development Index misst mehr als nur Geld.
Zwischen welchen Werten liegt der HDI?|zwischen 0 und 1|zwischen 0 und 100|zwischen 1 und 10|zwischen −1 und 1|Je näher an 1, desto höher ist der Entwicklungsstand.
Welches Land hat einen sehr hohen HDI?|Norwegen|Niger|Tschad|Südsudan|Norwegen liegt im HDI seit Jahren ganz vorn.
#Entwicklungsindikatoren
Welcher Wert zeigt besonders gut die Gesundheitsversorgung?|die Kindersterblichkeit|die Zahl der Autos|die Höhe der Gebäude|die Anzahl der Flughäfen|Wo viele Kinder früh sterben, fehlt es oft an Ärzten, sauberem Wasser und Nahrung.
Was gibt die Alphabetisierungsrate an?|den Anteil der Menschen, die lesen und schreiben können|die Zahl der Bücher im Land|die Zahl der Sprachen|die Zahl der Schulen|Sie ist ein wichtiger Bildungs-Indikator.
#Entwicklungsstand
Was ist ein Schwellenland?|ein Land im Übergang zum Industrieland|ein Land ohne Grenzen|ein Land an einer Küste|ein besonders kleines Land|Brasilien ist ein Beispiel. Die Wirtschaft wächst, aber es gibt noch große Ungleichheiten.
#Disparitäten
Was meint man mit dem Nord-Süd-Gefälle?|reichere Länder eher im Norden, ärmere eher im Süden|es ist im Norden immer kälter|der Süden hat mehr Berge|Flüsse fließen nach Süden|Das ist eine grobe Vereinfachung. Es gibt auch reiche Länder im Süden wie Australien.
#Entwicklung
Warum ist es riskant, wenn ein Land fast nur einen Rohstoff exportiert?|Fällt der Preis, bricht das Einkommen ein.|Der Rohstoff wird sonst giftig.|Es darf dann keine Steuern erheben.|Es muss dann die EU verlassen.|Bei Preisschwankungen auf dem Weltmarkt fehlt plötzlich viel Geld.
Welche ist eine häufige Ursache für geringe Entwicklung?|Kriege und Konflikte|zu viele Schulen|zu gute Straßen|zu viele Ärzte|Kriege zerstören Infrastruktur und verhindern Investitionen. Auch die koloniale Vergangenheit spielt eine Rolle.
#Fairer Handel
Was ist das Ziel von fairem Handel?|faire Preise für die Erzeuger|möglichst billige Waren|mehr Zölle für arme Länder|weniger Lohn für Bauern|Erzeuger bekommen einen Mindestpreis und bessere Arbeitsbedingungen.
#Entwicklungszusammenarbeit
Was bedeutet „Hilfe zur Selbsthilfe“?|Menschen werden befähigt, sich selbst zu versorgen|nur Geld ohne Plan schicken|alle Probleme von außen lösen|Hilfe nur für reiche Länder|Zum Beispiel durch Ausbildung oder den Bau eines Brunnens, den die Menschen selbst pflegen.
#Disparitäten
Welches Beispiel zeigt Disparitäten innerhalb eines Landes?|Stadt-Land-Gefälle|Zeitverschiebung|Ebbe und Flut|Tag und Nacht|In Städten gibt es oft mehr Arbeit, Ärzte und Schulen als auf dem Land.
@9.2 Geschichte
#Machtübernahme
Wann wurde Hitler zum Reichskanzler ernannt?|am 30. Januar 1933|am 9. November 1918|am 1. September 1939|am 8. Mai 1945|Reichspräsident Hindenburg ernannte ihn zum Kanzler.
#Zerstörung der Demokratie
Was folgte auf den Reichstagsbrand im Februar 1933?|Grundrechte wurden außer Kraft gesetzt.|Hitler trat zurück.|Es gab freie Neuwahlen ohne Druck.|Die Monarchie kehrte zurück.|Mit der Reichstagsbrandverordnung konnten Gegner ohne Gericht verhaftet werden.
#Ermächtigungsgesetz
Was erlaubte das Ermächtigungsgesetz vom März 1933?|Gesetze ohne den Reichstag zu erlassen|Frauen das Wahlrecht zu geben|freie Presse zu schützen|den Kaiser zurückzuholen|Damit hatte die Regierung Hitler fast unbegrenzte Macht.
Welche Partei stimmte im Reichstag als einzige gegen das Ermächtigungsgesetz?|die SPD|die NSDAP|das Zentrum|die DNVP|Die KPD-Abgeordneten waren schon verhaftet oder geflohen. Die SPD stimmte mutig mit Nein.
#Gleichschaltung
Was bedeutet „Gleichschaltung“?|alle Bereiche wurden auf NS-Linie gebracht|alle Menschen bekamen gleichen Lohn|alle Uhren wurden gestellt|alle Parteien wurden gleich stark|Länder, Vereine, Presse und Gewerkschaften wurden unter NS-Kontrolle gestellt.
Was geschah im Mai 1933 mit den Gewerkschaften?|Sie wurden zerschlagen.|Sie wurden gestärkt.|Sie bekamen mehr Mitglieder.|Sie regierten mit.|Am 2. Mai 1933 wurden Gewerkschaftshäuser besetzt. An ihre Stelle trat die Deutsche Arbeitsfront.
#Konzentrationslager
Welches KZ wurde schon im März 1933 errichtet?|Dachau|Auschwitz|Treblinka|Sobibor|Dachau bei München war eines der ersten Konzentrationslager.
Wen sperrten die Nationalsozialisten zuerst in Konzentrationslager?|politische Gegner|Soldaten anderer Länder|nur Touristen|Mitglieder der NSDAP|Zuerst traf es Kommunisten, Sozialdemokraten und Gewerkschafter, später viele weitere Gruppen.
#Erinnerung in Niedersachsen
Welche KZ-Gedenkstätte liegt in Niedersachsen?|Bergen-Belsen|Buchenwald|Dachau|Sachsenhausen|In Bergen-Belsen starb unter vielen anderen auch Anne Frank.
#NS-Staat
Was war die Gestapo?|die Geheime Staatspolizei|eine Jugendorganisation|eine Zeitung|ein Sportverein|Die Gestapo verfolgte Gegner, oft mit Folter und ohne Gericht.
#NS-Ideologie
Was meinten die Nationalsozialisten mit „Volksgemeinschaft“?|eine Gemeinschaft, die viele Menschen ausschloss|eine offene Gesellschaft für alle|eine Gemeinschaft aller Völker|einen Sportverein|Wer nicht ins Weltbild passte, wurde ausgegrenzt und verfolgt.
Was stimmt über die NS-Rassenideologie?|Sie war wissenschaftlich falsch und menschenverachtend.|Sie war wissenschaftlich bewiesen.|Sie betraf niemanden.|Sie galt nur für Tiere.|Die Einteilung in „wertvolle“ und „minderwertige“ Menschen war falsch und führte zu Völkermord.
#Antisemitismus
Was bedeutet Antisemitismus?|Feindschaft gegenüber Jüdinnen und Juden|Liebe zur Geschichte|Angst vor Spinnen|Kritik an Autos|Antisemitismus war ein Kern der NS-Ideologie und führte zum Holocaust.
#Verfolgung
Was geschah am 1. April 1933?|Boykott jüdischer Geschäfte|Beginn des Zweiten Weltkriegs|Gründung der Bundesrepublik|Hitlers Tod|SA-Männer stellten sich vor jüdische Geschäfte und hinderten Kunden am Einkaufen.
Was regelten die Nürnberger Gesetze von 1935?|die Entrechtung der Juden|das Wahlrecht für Frauen|den Bau von Autobahnen|die Abschaffung der Steuern|Juden verloren Bürgerrechte. Ehen mit Nichtjuden wurden verboten.
#Novemberpogrome
Was geschah in der Nacht vom 9. auf den 10. November 1938?|Synagogen wurden angezündet.|Die Mauer fiel.|Der Krieg endete.|Hitler wurde Kanzler.|Bei den Novemberpogromen wurden Juden angegriffen, Geschäfte zerstört und Tausende verhaftet.
#Führermythos
Was bedeutet „Führermythos“?|Hitler wurde als unfehlbar verehrt.|Hitler lehnte jede Verehrung ab.|Hitler war ein Märchenerzähler.|Jeder durfte Führer sein.|Propaganda stellte Hitler als Retter dar, der nie irrt.
#Propaganda
Wer war Propagandaminister im NS-Staat?|Joseph Goebbels|Hermann Göring|Heinrich Himmler|Rudolf Heß|Goebbels kontrollierte Presse, Radio und Film.
#Gleichschaltung
Was geschah am 10. Mai 1933 in vielen Universitätsstädten?|Bücherverbrennungen|freie Wahlen|Friedensfeiern|Olympische Spiele|Bücher unerwünschter Autoren wurden öffentlich verbrannt.
#Jugend im NS
Wie hieß die NS-Organisation für Mädchen?|Bund Deutscher Mädel (BDM)|Weiße Rose|Deutsche Arbeitsfront|Kraft durch Freude|Jungen kamen in die Hitlerjugend, Mädchen in den BDM.
#Leben im NS
Was war „Kraft durch Freude“?|eine NS-Organisation für Freizeit und Urlaub|eine Widerstandsgruppe|ein Sportabzeichen|ein Gesetz gegen Juden|Günstige Reisen sollten die Menschen an das Regime binden.
#Machtsicherung
Was geschah beim sogenannten Röhm-Putsch 1934?|Die SA-Führung wurde ermordet.|Hitler wurde verhaftet.|Die SA übernahm die Macht.|Die Weimarer Verfassung kehrte zurück.|Hitler ließ Ernst Röhm und andere Rivalen töten, um seine Macht zu sichern.
#Widerstand
Zu welcher Widerstandsgruppe gehörten Sophie und Hans Scholl?|zur Weißen Rose|zur Roten Kapelle|zum Kreisauer Kreis|zur Hitlerjugend|Die Münchner Studenten verteilten Flugblätter und wurden 1943 hingerichtet.
Wer verübte am 20. Juli 1944 ein Attentat auf Hitler?|Claus Schenk Graf von Stauffenberg|Georg Elser|Joseph Goebbels|Paul von Hindenburg|Die Bombe explodierte, Hitler überlebte. Stauffenberg wurde hingerichtet.
Wer versuchte 1939 als Einzelner, Hitler mit einer Bombe zu töten?|Georg Elser|Claus von Stauffenberg|Sophie Scholl|Hermann Göring|Der Schreiner baute eine Bombe im Münchner Bürgerbräukeller. Hitler ging kurz vorher.
#Leben im NS
Wie nennt man Menschen, die im NS mitmachten, ohne Hauptakteure zu sein?|Mitläufer|Widerstandskämpfer|Emigranten|Verfolgte|Viele passten sich an. Ohne sie hätte das Regime nicht funktioniert.
@9.2 Politik-Wirtschaft
#Bedeutung von Arbeit
Welche Bedeutung hat Arbeit neben dem Einkommen?|soziale Kontakte und Selbstbestätigung|gar keine weitere|nur Langeweile|nur körperliche Erschöpfung|Arbeit gibt Anerkennung, Struktur und Kontakte zu anderen Menschen.
#Berufswahl
Was ist ein Anforderungsprofil?|die Fähigkeiten, die ein Beruf verlangt|die Bewertung im Zeugnis|der Lohn eines Berufs|die Adresse einer Firma|Man vergleicht es mit dem eigenen Fähigkeitsprofil, um einen passenden Beruf zu finden.
Wo findet die Ausbildung im dualen System statt?|im Betrieb und in der Berufsschule|nur an der Universität|nur im Betrieb|nur zu Hause|Praxis im Betrieb und Theorie in der Berufsschule ergänzen sich.
Wozu dient ein Betriebspraktikum in der Schule?|um die Arbeitswelt kennenzulernen|um Geld zu verdienen|um Ferien zu verlängern|um eine Note in Sport zu bekommen|Man testet, ob ein Beruf zu einem passt.
#Betriebliche Grundfunktionen
Welche sind die betrieblichen Grundfunktionen?|Beschaffung, Produktion, Absatz|Wahl, Gesetz, Urteil|Schule, Studium, Rente|Import, Zoll, Export|Material einkaufen, Produkte herstellen, Produkte verkaufen.
#Unternehmensziele
Was ist ein ökonomisches Unternehmensziel?|Gewinn erzielen|Bäume pflanzen|Betriebsfeste feiern|Mitarbeiter loben|Ökonomische Ziele betreffen Geld: Gewinn, Umsatz, Marktanteil.
Was ist ein soziales Unternehmensziel?|sichere Arbeitsplätze|möglichst hoher Gewinn|weniger Abfall|neue Märkte|Soziale Ziele betreffen die Beschäftigten und ihre Arbeitsbedingungen.
Was ist ein ökologisches Unternehmensziel?|weniger Energie verbrauchen|höhere Preise|mehr Werbung|mehr Filialen|Ökologische Ziele schützen Umwelt und Ressourcen.
#Zielkonflikte
Welches Beispiel zeigt einen Zielkonflikt?|Ein Umweltfilter kostet Geld und senkt den Gewinn.|Mehr Umsatz bringt mehr Gewinn.|Zufriedene Kunden kaufen mehr.|Weniger Abfall spart Kosten.|Hier stehen ein ökologisches und ein ökonomisches Ziel gegeneinander.
#Unternehmensleitbild
Was ist ein Unternehmensleitbild?|schriftliche Grundsätze zu Zielen und Werten|das Firmenlogo|die Bilanz des Jahres|der Arbeitsvertrag|Es beschreibt, wofür ein Unternehmen steht und wie es handeln will.
#Unternehmen
Wie berechnet man den Gewinn?|Umsatz minus Kosten|Umsatz plus Kosten|Kosten minus Steuern|Lohn mal Arbeitszeit|Was nach Abzug aller Kosten übrig bleibt, ist der Gewinn.
#Tarifrecht
Zwischen wem wird ein Tarifvertrag geschlossen?|Gewerkschaft und Arbeitgeberverband|Bundestag und Bundesrat|Kunde und Verkäufer|Mieter und Vermieter|Er regelt Löhne und Arbeitsbedingungen für viele Beschäftigte.
Was bedeutet Tarifautonomie?|Tarifpartner verhandeln ohne den Staat.|Der Staat legt alle Löhne fest.|Jeder bestimmt seinen Lohn allein.|Löhne werden ausgelost.|Gewerkschaften und Arbeitgeber handeln Löhne selbst aus. Das schützt das Grundgesetz.
#Tarifkonflikt
Was ist ein Streik?|gemeinsame Arbeitsniederlegung der Beschäftigten|Entlassung durch den Chef|ein Betriebsausflug|eine Lohnerhöhung|Streiks werden von Gewerkschaften organisiert, um Forderungen durchzusetzen.
Was ist eine Aussperrung?|Arbeitgeber lassen Beschäftigte nicht arbeiten.|Beschäftigte legen die Arbeit nieder.|Die Polizei sperrt eine Straße.|Der Staat schließt eine Firma.|Die Aussperrung ist das Gegenmittel der Arbeitgeber im Arbeitskampf.
Was ist eine Urabstimmung?|Gewerkschaftsmitglieder stimmen über einen Streik ab.|Alle Bürger wählen den Kanzler.|Der Chef stimmt über Löhne ab.|Eine Abstimmung in der Schule.|Meist muss eine große Mehrheit zustimmen, damit gestreikt wird.
Was passiert bei einer Schlichtung?|Ein neutraler Vermittler sucht einen Kompromiss.|Ein Gericht verhängt Strafen.|Die Firma wird geschlossen.|Die Regierung legt den Lohn fest.|Der Schlichter macht einen Vorschlag, dem beide Seiten zustimmen können.
#Tarifrecht
Was bedeutet Friedenspflicht?|Während der Vertragslaufzeit wird nicht gestreikt.|Firmen dürfen keine Waffen bauen.|Niemand darf kündigen.|Es darf nie gestreikt werden.|Solange ein Tarifvertrag gilt, sind Streiks zu den geregelten Themen verboten.
#Mitbestimmung
Was ist ein Betriebsrat?|die gewählte Vertretung der Beschäftigten im Betrieb|der Chef der Firma|ein Berater der Regierung|ein Gericht für Arbeitsfragen|Er redet zum Beispiel bei Arbeitszeiten und Kündigungen mit.
In welchem Gremium bestimmen Beschäftigte großer Kapitalgesellschaften mit?|im Aufsichtsrat|im Bundestag|im Gemeinderat|im Elternrat|Arbeitnehmervertreter kontrollieren dort zusammen mit Anteilseignern die Unternehmensleitung.
Wer vertritt Auszubildende und junge Beschäftigte im Betrieb?|die Jugend- und Auszubildendenvertretung|die Schülervertretung|der Bundesrat|die Industrie- und Handelskammer|Sie arbeitet eng mit dem Betriebsrat zusammen.
#Arbeitsrecht
Was ist der gesetzliche Mindestlohn?|der niedrigste erlaubte Stundenlohn|der Lohn für Minister|der Durchschnittslohn|der Lohn für Ferienjobs|Kein Arbeitgeber darf weniger zahlen. Es gibt nur wenige Ausnahmen, etwa für Minderjährige ohne Berufsabschluss.
Welches Gesetz schützt Jugendliche unter 18 bei der Arbeit?|das Jugendarbeitsschutzgesetz|das Bürgerliche Gesetzbuch|das Straßenverkehrsgesetz|das Ermächtigungsgesetz|Es begrenzt zum Beispiel die Arbeitszeit auf meist 8 Stunden am Tag.
Was wird in einem Arbeitsvertrag geregelt?|Lohn, Arbeitszeit und Urlaub|Wahlrecht und Steuern|Schulnoten und Ferien|Miete und Nebenkosten|Er hält die Rechte und Pflichten von Arbeitgeber und Arbeitnehmer fest.
#Gewerkschaften
Welche ist eine bekannte Gewerkschaft in Deutschland?|IG Metall|ADAC|DFB|TÜV|Auch ver.di ist eine große Gewerkschaft, etwa für Dienstleistungsberufe.
#Arbeitsbeziehungen
Was tut ein Arbeitgeberverband?|Er vertritt die Interessen der Unternehmen.|Er vertritt die Beschäftigten.|Er stellt Personalausweise aus.|Er organisiert Streiks.|Er verhandelt mit den Gewerkschaften über Tarifverträge.
@10.1 Mathematik
#Trigonometrie
Wie ist der Sinus eines Winkels α im rechtwinkligen Dreieck festgelegt?|Gegenkathete durch Hypotenuse|Ankathete durch Hypotenuse|Gegenkathete durch Ankathete|Hypotenuse durch Gegenkathete|sin(α) = Gegenkathete : Hypotenuse. Merksatz: GAGA HühnerHof AG.
Wie ist der Kosinus eines Winkels α im rechtwinkligen Dreieck festgelegt?|Ankathete durch Hypotenuse|Gegenkathete durch Hypotenuse|Ankathete durch Gegenkathete|Hypotenuse durch Ankathete|cos(α) = Ankathete : Hypotenuse.
Wie ist der Tangens eines Winkels α im rechtwinkligen Dreieck festgelegt?|Gegenkathete durch Ankathete|Ankathete durch Gegenkathete|Gegenkathete durch Hypotenuse|Hypotenuse durch Ankathete|tan(α) = Gegenkathete : Ankathete.
Welchen Wert hat sin(30°)?|0,5|0,866|1|0,707|sin(30°) = 1/2 = 0,5. Das solltest du auswendig wissen.
Welchen Wert hat tan(45°)?|1|0,5|0,707|1,732|Bei 45° sind Gegenkathete und Ankathete gleich lang, also ist der Tangens 1.
Ein rechtwinkliges Dreieck hat die Hypotenuse 10 cm und den Winkel α = 30°. Wie lang ist die Gegenkathete von α?|5 cm|8,66 cm|10 cm|2,5 cm|Gegenkathete = Hypotenuse · sin(30°) = 10 cm · 0,5 = 5 cm.
#Tangens als Steigungsmaß
Welchem Steigungswinkel entspricht eine Steigung von 100 %?|45°|90°|100°|60°|100 % heißt: 1 m hoch auf 1 m waagerecht. tan(α) = 1, also α = 45°.
Ein Straßenschild zeigt 12 % Steigung. Was bedeutet das?|Auf 100 m waagerecht geht es 12 m hoch|Die Straße ist 12° steil|Auf 12 m waagerecht geht es 100 m hoch|Die Straße ist 12 km lang|Prozent-Steigung = Höhenunterschied : waagerechte Strecke · 100 %.
Wie hängen die Steigung m einer Geraden und ihr Steigungswinkel α zusammen?|tan(α) = m|sin(α) = m|cos(α) = m|α = m · 90°|Die Steigung ist Höhe durch Breite, also genau der Tangens des Steigungswinkels.
Welchen Steigungswinkel hat eine Gerade mit der Steigung m = 0?|0°|45°|90°|30°|m = 0 heißt waagerecht. tan(0°) = 0.
#Sinussatz und Kosinussatz
Wie lautet der Sinussatz für ein beliebiges Dreieck?|a : sin(α) = b : sin(β)|a · sin(α) = b · sin(β)|a : sin(β) = b : sin(α)|a² = b² + sin(α)|Im Sinussatz ist das Verhältnis aus Seite und Sinus des gegenüberliegenden Winkels immer gleich.
Wie lautet der Kosinussatz für die Seite c?|c² = a² + b² − 2ab · cos(γ)|c² = a² + b² + 2ab · cos(γ)|c = a + b − cos(γ)|c² = a² − b² − 2ab · cos(γ)|Der Kosinussatz erweitert den Pythagoras um den Term −2ab · cos(γ).
Was wird aus dem Kosinussatz, wenn γ = 90° ist?|Der Satz des Pythagoras|Der Sinussatz|Der Satz des Thales|Die Winkelsumme|cos(90°) = 0, also bleibt c² = a² + b² übrig.
Von einem Dreieck kennst du alle drei Seiten. Womit berechnest du einen Winkel?|Mit dem Kosinussatz|Mit dem Sinussatz|Mit der Kreiszahl π|Mit dem Strahlensatz|Der Kosinussatz verbindet drei Seiten mit einem Winkel. Den kann man nach cos(γ) umstellen.
In einem Dreieck sind α = 40° und β = 60°. Wie groß ist γ?|80°|100°|90°|70°|Die Winkelsumme im Dreieck ist 180°: 180° − 40° − 60° = 80°.
#Kreis
Ein Kreis hat den Radius 5 cm. Wie groß ist ungefähr sein Umfang?|31,4 cm|15,7 cm|78,5 cm|25 cm|U = 2 · π · r = 2 · 3,14 · 5 cm ≈ 31,4 cm.
Ein Kreis hat den Radius 10 cm. Wie groß ist ungefähr sein Flächeninhalt?|314 cm²|62,8 cm²|100 cm²|31,4 cm²|A = π · r² = 3,14 · 100 cm² ≈ 314 cm².
Welcher Wert ist die beste Näherung für die Kreiszahl π?|3,14159|3,41592|2,71828|3,16228|π ≈ 3,14159. Die Zahl 2,71828 ist die Eulersche Zahl e.
Wie viel sind 180° im Bogenmaß?|π|2π|π/2|180|Ein voller Kreis hat 360° = 2π. Die Hälfte davon ist π.
Ein Kreis hat 40 cm² Fläche. Wie groß ist ein Kreisausschnitt mit 90°?|10 cm²|20 cm²|4 cm²|9 cm²|90° ist ein Viertel von 360°. Ein Viertel von 40 cm² sind 10 cm².
Wie lang ist der Kreisbogen bei r = 6 cm und Mittelpunktswinkel 60°?|etwa 6,28 cm|etwa 3,14 cm|etwa 37,7 cm|etwa 18,8 cm|b = 60/360 · 2π · 6 cm = 2π cm ≈ 6,28 cm.
#Körperberechnungen
Mit welcher Formel berechnet man das Volumen eines Zylinders?|V = π · r² · h|V = 2 · π · r · h|V = 1/3 · π · r² · h|V = π · r · h²|Grundfläche (Kreis π · r²) mal Höhe h.
Mit welcher Formel berechnet man das Volumen eines Kegels?|V = 1/3 · π · r² · h|V = π · r² · h|V = 4/3 · π · r³|V = 1/2 · π · r² · h|Ein Kegel hat ein Drittel des Volumens eines Zylinders mit gleicher Grundfläche und Höhe.
Mit welcher Formel berechnet man das Volumen einer Kugel?|V = 4/3 · π · r³|V = 4 · π · r²|V = π · r³|V = 1/3 · π · r³|Das Kugelvolumen ist 4/3 · π · r³. Die Formel 4 · π · r² ist die Oberfläche.
Wie groß ist die Oberfläche einer Kugel mit Radius r?|O = 4 · π · r²|O = 2 · π · r²|O = π · r²|O = 4/3 · π · r³|Die Kugeloberfläche ist genau viermal so groß wie die Fläche eines Großkreises.
Eine Pyramide hat 30 cm² Grundfläche und ist 10 cm hoch. Wie groß ist ihr Volumen?|100 cm³|300 cm³|150 cm³|30 cm³|V = 1/3 · G · h = 1/3 · 30 cm² · 10 cm = 100 cm³.
Ein Kegel und ein Zylinder haben gleiche Grundfläche und Höhe. Wie viel Volumen hat der Kegel?|Ein Drittel vom Zylinder|Die Hälfte vom Zylinder|Genauso viel wie der Zylinder|Zwei Drittel vom Zylinder|Du kannst den Kegel dreimal mit Wasser füllen und in den Zylinder gießen, dann ist er voll.
@10.1 Deutsch
#Drama
Wie viele Akte hat ein klassisches Drama der geschlossenen Form meist?|Fünf|Drei|Vier|Sieben|Das klassische Drama ist in fünf Akte gegliedert (nach Gustav Freytag).
Wie heißt der erste Teil eines Dramas, der Figuren und Konflikt vorstellt?|Exposition|Katastrophe|Peripetie|Retardation|In der Exposition lernt man Figuren, Ort und Ausgangslage kennen.
In welchem Akt liegt im klassischen Drama meist der Höhepunkt?|Im dritten Akt|Im ersten Akt|Im fünften Akt|Im zweiten Akt|Der dritte Akt steht in der Mitte. Hier spitzt sich der Konflikt zu und wendet sich.
Wie nennt man das Ende einer Tragödie, oft mit dem Untergang des Helden?|Katastrophe|Exposition|Prolog|Pointe|Die Katastrophe im fünften Akt löst den Konflikt auf, meist tragisch.
Was ist ein Monolog im Drama?|Eine Figur spricht allein ihre Gedanken aus|Zwei Figuren streiten sich|Der Erzähler beschreibt die Bühne|Der Chor singt ein Lied|Im Monolog erfährt das Publikum, was eine Figur denkt und fühlt.
Was ist eine Replik im Drama?|Die Antwort einer Figur auf eine andere|Eine Anweisung zum Bühnenbild|Der letzte Akt des Stücks|Die Zusammenfassung des Inhalts|Rede und Replik wechseln sich im Dialog ab, wie Zug und Gegenzug.
Wozu dienen Regieanweisungen im Dramentext?|Sie geben Hinweise zu Bühne, Handlung und Sprechweise|Sie werden laut vom Schauspieler gesprochen|Sie fassen das Stück am Ende zusammen|Sie nennen den Preis der Eintrittskarten|Regieanweisungen stehen meist kursiv oder in Klammern und werden nicht gesprochen.
Welche Einheiten gelten im Drama der geschlossenen Form?|Einheit von Ort, Zeit und Handlung|Einheit von Reim, Strophe und Vers|Einheit von Autor, Leser und Erzähler|Einheit von Bild, Ton und Schnitt|Die Handlung spielt an wenigen Orten, in kurzer Zeit und hat einen klaren Strang.
Was ist das retardierende Moment im vierten Akt?|Eine Verzögerung, die noch Hoffnung auf Rettung weckt|Der allererste Auftritt des Helden|Die Vorstellung aller Figuren|Das glückliche Ende des Stücks|Kurz vor der Katastrophe scheint noch eine Wende möglich. Das steigert die Spannung.
Welches dieser Werke ist ein Drama?|Kabale und Liebe (Schiller)|Der Erlkönig (Goethe)|Effi Briest (Fontane)|Der Schimmelreiter (Storm)|Der Erlkönig ist eine Ballade, Effi Briest ein Roman, der Schimmelreiter eine Novelle.
Wodurch unterscheidet sich eine Tragödie meist von einer Komödie?|Sie endet mit dem Scheitern oder Tod des Helden|Sie ist immer in Reimen geschrieben|Sie hat nie mehr als zwei Figuren|Sie endet immer mit einer Hochzeit|Die Komödie endet meist heiter, die Tragödie traurig.
Was ist ein Dialog im Drama?|Ein Gespräch zwischen mehreren Figuren|Ein Selbstgespräch einer Figur|Eine Beschreibung des Bühnenbilds|Ein Vorwort des Autors|Im Dialog treiben die Figuren durch ihr Sprechen die Handlung voran.
#Roman
Was gilt für den Erzähler in einem Roman?|Er ist eine erfundene Stimme, nicht der Autor|Er ist immer der Autor selbst|Er ist immer eine Tierfigur|Er kommt nur im Drama vor|Autor und Erzähler muss man trennen. Der Autor erfindet den Erzähler.
Wie erkennt man einen Ich-Erzähler?|Eine Figur erzählt selbst in der Ich-Form|Der Erzähler weiß alles über alle|Es gibt gar keinen Erzähler|Der Erzähler spricht die Leser mit Sie an|Der Ich-Erzähler ist Teil der Handlung und weiß nur, was er selbst erlebt.
Was kennzeichnet einen auktorialen Erzähler?|Er weiß alles und kommentiert das Geschehen|Er ist eine Figur in der Ich-Form|Er kennt nur die Sicht einer Figur|Er beschreibt nur, was man sieht|Der auktoriale Erzähler steht über der Handlung, kennt Gedanken aller Figuren und bewertet.
Was kennzeichnet einen personalen Erzähler?|Er erzählt in der Er/Sie-Form aus Sicht einer Figur|Er kommentiert alles von außen|Er erzählt nur in der Ich-Form|Er spricht nur in Reimen|Man erlebt alles durch die Augen einer Figur, ohne Kommentare des Erzählers.
Was ist ein Leitmotiv?|Ein wiederkehrendes Bild oder Wort mit Bedeutung|Der Titel des Romans|Die Lieblingsfigur des Autors|Das erste Kapitel eines Buches|Leitmotive tauchen immer wieder auf und verbinden Textstellen miteinander.
Was ist mit Zeitraffung gemeint?|Die Erzählzeit ist kürzer als die erzählte Zeit|Die Erzählzeit ist länger als die erzählte Zeit|Die Geschichte wird rückwärts erzählt|Die Uhrzeit wird genau angegeben|Zum Beispiel: In einem Satz vergehen drei Jahre.
Was ist eine Rückblende?|Ein Einschub über Ereignisse aus der Vergangenheit|Ein Blick in die Zukunft|Das Ende des Romans|Eine Beschreibung der Landschaft|Die Handlung springt zurück, um Vorgeschichte zu erklären.
#Gestaltende Interpretation
Was ist ein innerer Monolog?|Unausgesprochene Gedanken einer Figur in der Ich-Form|Ein lautes Gespräch zwischen zwei Figuren|Eine sachliche Inhaltsangabe|Ein Brief an den Autor|Der innere Monolog zeigt direkt, was in einer Figur vorgeht.
In welcher Zeitform schreibt man einen inneren Monolog meist?|Im Präsens|Im Plusquamperfekt|Im Futur II|Im Präteritum|Die Gedanken laufen gerade jetzt ab, deshalb Präsens.
Worauf musst du beim Brief einer Figur besonders achten?|Er passt zu Charakter und Wissensstand der Figur|Er verrät das Ende der Geschichte|Er ist möglichst kurz und sachlich|Er enthält deine eigene Meinung zum Buch|Die Figur kann nur wissen, was sie an dieser Textstelle weiß.
#Interpretation
Was ist eine Deutungshypothese?|Eine Vermutung zur Bedeutung, die am Text geprüft wird|Eine Inhaltsangabe des ersten Kapitels|Ein Zitat ohne Erklärung|Die Biografie des Autors|Am Anfang steht eine Vermutung. Im Hauptteil prüfst du sie mit Textbelegen.
Wie belegst du eine Aussage in einer Interpretation richtig?|Mit Zitat und Zeilenangabe|Mit einem Link zu einer Website|Mit deiner Lieblingsstelle ohne Angabe|Mit einer Zusammenfassung des Buches|Zum Beispiel: „…“ (Z. 12). So kann jeder die Stelle finden.
Was gehört in die Einleitung einer Interpretation?|Autor, Titel, Textsorte, Erscheinungsjahr und Thema|Nur deine persönliche Meinung|Eine genaue Analyse jedes Satzes|Ein Fazit mit Bewertung|Die Einleitung informiert kurz über die Basisdaten des Textes.
@10.1 Englisch
#Participles
Welche Form ist „Having finished“ in: „Having finished his homework, he went out.“?|Perfect participle|Present progressive|Past perfect|Gerund als Subjekt|Das perfect participle zeigt: Erst wurde die Hausaufgabe beendet, dann ging er raus.
Welcher Satz verkürzt „The girl who is sitting next to me is my sister.“ richtig?|The girl sitting next to me is my sister.|The girl sat next to me is my sister.|The girl to sit next to me is my sister.|The girl sits next to me is my sister.|Ein Relativsatz im Aktiv kann durch das present participle (-ing) ersetzt werden.
Welcher Satz verwendet das past participle richtig?|The book written by her is famous.|The book writing by her is famous.|The book wrote by her is famous.|The book to written by her is famous.|Das past participle (written) ersetzt einen Relativsatz im Passiv: which was written.
#Gerund and infinitive
Welche Form ist nach „enjoy“ richtig?|I enjoy reading.|I enjoy to read.|I enjoy read.|I enjoy to reading.|Nach enjoy steht immer das gerund (-ing).
Welche Form ist nach „want“ richtig?|I want to go home.|I want going home.|I want go home.|I want gone home.|Nach want steht der Infinitiv mit to.
Was bedeutet „He stopped smoking.“?|Er hörte mit dem Rauchen auf.|Er blieb stehen, um zu rauchen.|Er raucht gerade.|Er hat nie geraucht.|stop + gerund = mit etwas aufhören. stop + to = anhalten, um etwas zu tun.
Was bedeutet „Remember to lock the door.“?|Denk daran, die Tür abzuschließen.|Erinnerst du dich, dass du abgeschlossen hast?|Die Tür ist schon abgeschlossen.|Schließ die Tür nie ab.|remember + to = an etwas denken, das noch zu tun ist.
Welche Form folgt auf eine Präposition wie in „interested in …“?|Das gerund: learning|Der Infinitiv: to learn|Die Grundform: learn|Das past participle: learnt|Nach Präpositionen steht im Englischen das gerund.
Wie endet ein Bewerbungsbrief oft richtig?|I look forward to hearing from you.|I look forward to hear from you.|I look forward hear from you.|I look forward heard from you.|Hier ist to eine Präposition, deshalb folgt das gerund.
In welchem Satz ist das gerund das Subjekt?|Swimming is healthy.|I am swimming now.|She went swimming.|They were swimming.|Swimming steht hier wie ein Nomen am Satzanfang: Das Schwimmen ist gesund.
#Relative clauses
In welchem Satz wurde das Relativpronomen richtig weggelassen?|The film I saw was great.|The man lives next door is nice.|The girl won the race is here.|The dog bit me ran away.|Weglassen darf man es nur, wenn es Objekt ist (contact clause).
Welches Relativpronomen verwendet man für Dinge?|which|who|whom|he|who für Personen, which für Dinge und Tiere. that geht oft für beide.
Welches Wort ergänzt: „That's the boy … father is a pilot.“?|whose|who|which|whom|whose zeigt Besitz: dessen Vater.
Was gilt für einen non-defining relative clause?|Er steht in Kommas und nie mit that|Er hat nie Kommas|Er beginnt immer mit that|Er darf kein Relativpronomen haben|Beispiel: London, which is huge, is the capital. Die Info ist zusätzlich.
#World of work
Wie heißt der Lebenslauf im britischen Englisch?|CV|Life story|Biography sheet|Run|CV steht für curriculum vitae. In den USA sagt man oft résumé.
Was heißt „Praktikum“ auf Englisch?|internship|practice|workshop|apprentice|internship ist das übliche Wort. An apprentice ist ein Auszubildender.
Was heißt „sich um eine Stelle bewerben“?|to apply for a job|to advertise a job|to supply a job|to request at a job|apply for = sich bewerben um. Die Bewerbung heißt application.
Dein Brief beginnt mit „Dear Mr Smith“. Wie endest du im britischen Englisch?|Yours sincerely|Yours faithfully|Lots of love|See you soon|Kennt man den Namen: Yours sincerely. Bei Dear Sir or Madam: Yours faithfully.
Was ist ein „employee“?|Ein Arbeitnehmer|Ein Arbeitgeber|Ein Arbeitsloser|Ein Kunde|employer = Arbeitgeber, employee = Arbeitnehmer.
Was ist mit „salary“ gemeint?|Das Gehalt|Der Urlaub|Die Kantine|Die Kündigung|salary ist das feste Gehalt, meist pro Monat oder Jahr.
Was fragt man mit „What are your strengths?“ im Vorstellungsgespräch?|Was sind deine Stärken?|Wie stark bist du körperlich?|Was ist dein Lieblingssport?|Wann kannst du anfangen?|strengths = Stärken, weaknesses = Schwächen.
Was ist ein „part-time job“?|Ein Teilzeitjob|Ein Vollzeitjob|Ein Ferienpraktikum|Eine Ausbildung|part-time = Teilzeit, full-time = Vollzeit.
#Mediation
Was ist bei einer Mediation wichtig?|Das Wichtigste sinngemäß übertragen|Jedes Wort genau übersetzen|Eigene Meinung ausführlich ergänzen|Den Text möglichst verlängern|Bei der Mediation geht es um den Sinn, nicht um eine Wort-für-Wort-Übersetzung.
Worauf musst du bei einer Mediation außerdem achten?|Auf den Adressaten und die Situation|Auf möglichst schwierige Wörter|Auf die Seitenzahl des Textes|Auf die Schriftart|Ein Tourist braucht andere Infos als eine Lehrerin. Wähle passend aus.
#World of work
Was heißt „application“ im Zusammenhang mit Jobs?|Bewerbung|Anwendung auf dem Handy|Einstellung|Beförderung|application kann auch App bedeuten, bei Jobs ist es die Bewerbung.
@10.1 Biologie
#Zellteilung
Was entsteht bei der Mitose?|Zwei genetisch gleiche Tochterzellen|Vier Keimzellen mit halbem Chromosomensatz|Eine Zelle mit doppelt so vielen Chromosomen|Zwei Zellen mit unterschiedlichem Erbgut|Die Mitose dient Wachstum und Erneuerung. Die Tochterzellen sind identisch.
Was entsteht bei der Meiose?|Vier Zellen mit halbem Chromosomensatz|Zwei identische Körperzellen|Eine Zelle mit doppeltem Chromosomensatz|Vier Zellen mit vollständigem Chromosomensatz|Die Meiose bildet Keimzellen. Bei der Befruchtung entsteht wieder der volle Satz.
Wie viele Chromosomen hat eine menschliche Körperzelle normalerweise?|46|23|48|44|23 Chromosomenpaare, also 46 Chromosomen.
Wie viele Chromosomen hat eine menschliche Eizelle oder Spermienzelle?|23|46|92|12|Keimzellen haben einen einfachen Chromosomensatz.
In welcher Reihenfolge laufen die Phasen der Mitose ab?|Prophase, Metaphase, Anaphase, Telophase|Metaphase, Prophase, Telophase, Anaphase|Anaphase, Prophase, Metaphase, Telophase|Telophase, Anaphase, Metaphase, Prophase|Merkhilfe: PMAT – Pro, Meta, Ana, Telo.
Was passiert in der Metaphase?|Die Chromosomen ordnen sich in der Zellmitte an|Die Zelle schnürt sich durch|Die Chromosomen entspiralisieren sich|Die DNA wird verdoppelt|In der Metaphase liegen die Chromosomen in der Äquatorialebene.
#DNA
Welche Form hat das DNA-Molekül?|Doppelhelix|Einzelner gerader Strang|Kugel|Ringförmiges Blatt|Die DNA sieht aus wie eine verdrehte Strickleiter.
Welche vier Basen kommen in der DNA vor?|Adenin, Thymin, Guanin, Cytosin|Adenin, Uracil, Guanin, Cytosin|Alanin, Thymin, Glycin, Cystein|Adenin, Thymin, Glukose, Cytosin|Uracil kommt statt Thymin in der RNA vor.
Welche Basen paaren sich in der DNA?|Adenin mit Thymin, Guanin mit Cytosin|Adenin mit Guanin, Thymin mit Cytosin|Adenin mit Cytosin, Guanin mit Thymin|Jede Base mit jeder anderen|Die Paarung ist komplementär: A–T und G–C.
Wer veröffentlichte 1953 das Doppelhelix-Modell der DNA?|Watson und Crick|Darwin und Wallace|Mendel und Hooke|Curie und Einstein|Wichtige Röntgenbilder dafür stammten von Rosalind Franklin.
#Replikation
Wie läuft die identische Verdopplung der DNA ab?|Jede neue DNA hat einen alten und einen neuen Strang|Beide alten Stränge bleiben zusammen|Die DNA wird komplett neu gebaut|Nur ein einziger Strang wird kopiert|Man nennt das semikonservativ: Ein Strang bleibt erhalten.
#Proteinbiosynthese
Aus welchen zwei Schritten besteht die Proteinbiosynthese?|Transkription und Translation|Mitose und Meiose|Replikation und Mutation|Fotosynthese und Atmung|Erst wird die DNA abgeschrieben, dann wird die mRNA in ein Protein übersetzt.
Wo findet die Transkription statt?|Im Zellkern|An den Ribosomen|In der Zellwand|In der Vakuole|Im Zellkern wird ein Gen in mRNA umgeschrieben.
Wo findet die Translation statt?|An den Ribosomen|Im Zellkern|In den Chloroplasten|In der Zellmembran|An den Ribosomen wird die mRNA in eine Aminosäurekette übersetzt.
Wie viele Basen codieren eine Aminosäure?|Drei|Eine|Zwei|Vier|Drei Basen bilden ein Codon (Basentriplett).
Welche Base hat die mRNA anstelle von Thymin?|Uracil|Adenin|Guanin|Cytosin|In der RNA ersetzt Uracil das Thymin.
#Genotyp und Phänotyp
Was ist der Phänotyp?|Das äußere Erscheinungsbild eines Lebewesens|Die Gesamtheit der Gene|Die Zahl der Chromosomen|Ein bestimmtes Enzym|Genotyp = Erbanlagen, Phänotyp = sichtbare Merkmale wie Augenfarbe.
#Mutationen
Was ist eine Punktmutation?|Die Veränderung einer einzelnen Base|Der Verlust eines ganzen Chromosoms|Eine Veränderung durch die Umwelt|Die Verdopplung aller Chromosomen|Schon eine falsche Base kann eine andere Aminosäure ergeben.
Was liegt beim Down-Syndrom vor?|Das Chromosom 21 ist dreimal vorhanden|Eine einzige Base ist vertauscht|Das Y-Chromosom fehlt|Alle Chromosomen sind verdoppelt|Man nennt es auch Trisomie 21.
#Modifikation
Was ist eine Modifikation?|Eine umweltbedingte, nicht vererbbare Veränderung|Eine vererbbare Veränderung der DNA|Eine neue Art|Eine Teilung der Zelle|Beispiel: Löwenzahn im Gebirge bleibt kleiner, seine Gene sind aber gleich.
#Stammbaumanalyse
Welches Zeichen steht im Stammbaum für einen Mann?|Ein Quadrat|Ein Kreis|Ein Dreieck|Ein Stern|Quadrat = männlich, Kreis = weiblich. Ausgefüllt heißt: Merkmal tritt auf.
Zwei gesunde Eltern bekommen ein Kind mit einer Erbkrankheit. Welcher Erbgang liegt vor?|Ein rezessiver Erbgang|Ein dominanter Erbgang|Eine Modifikation|Gar keine Vererbung|Beide Eltern sind gesunde Träger. Das Kind hat zwei kranke Allele bekommen.
Ein Gen liegt auf einem Körperchromosom. Wann zeigt sich ein rezessives Merkmal?|Nur wenn beide Allele es tragen|Schon bei einem Allel|Nur bei Männern|Nur bei Kindern|Ein dominantes Allel überdeckt das rezessive.
#Gentechnik
Wofür nutzt man gentechnisch veränderte Bakterien zum Beispiel?|Zur Herstellung von Insulin|Zum Färben von Haaren|Zum Erzeugen von Strom|Zum Bau von Häusern|Menschen mit Diabetes bekommen so Insulin in großen Mengen.
Welches Risiko wird bei gentechnisch veränderten Pflanzen diskutiert?|Veränderte Gene könnten sich in der Natur ausbreiten|Sie können nicht mehr wachsen|Sie leuchten im Dunkeln|Sie verwandeln sich in Tiere|Deshalb gibt es strenge Regeln für den Anbau.
Was ist CRISPR/Cas?|Eine Genschere zum gezielten Verändern von DNA|Eine neue Pflanzenart|Ein Impfstoff gegen Grippe|Ein Mikroskop|Für die Entwicklung gab es 2020 den Chemie-Nobelpreis.
@10.1 Physik
#Leiter und Halbleiter
Warum leitet Kupfer den Strom so gut?|Es hat sehr viele frei bewegliche Elektronen|Es hat gar keine Elektronen|Es ist besonders schwer|Es enthält viel Wasser|In Metallen bewegen sich Elektronen frei zwischen den Atomrümpfen.
Welcher Stoff ist ein typischer Halbleiter?|Silizium|Kupfer|Gummi|Glas|Silizium ist das wichtigste Material für Computerchips und Solarzellen.
Wie ändert sich die Leitfähigkeit eines Halbleiters bei Erwärmung?|Sie steigt|Sie sinkt|Sie bleibt gleich|Sie wird null|Wärme löst Elektronen aus den Bindungen. Dann gibt es mehr Ladungsträger.
Wie ändert sich der Widerstand eines Metalldrahts bei Erwärmung?|Er steigt|Er sinkt|Er bleibt immer gleich|Er wird sofort null|Die Atomrümpfe schwingen stärker und behindern die Elektronen.
#NTC und LDR
Was passiert mit dem Widerstand eines NTC, wenn er wärmer wird?|Er wird kleiner|Er wird größer|Er bleibt gleich|Er schwankt zufällig|NTC heißt Negative Temperature Coefficient: wärmer = kleinerer Widerstand.
Was passiert mit dem Widerstand eines LDR, wenn mehr Licht darauf fällt?|Er wird kleiner|Er wird größer|Er bleibt gleich|Er leuchtet|LDR heißt Light Dependent Resistor. Licht erzeugt mehr freie Ladungsträger.
Wofür eignet sich ein LDR besonders?|Für einen Dämmerungsschalter|Für einen Temperaturfühler|Für einen Lautsprecher|Für einen Akku|Wird es dunkel, steigt der Widerstand und die Straßenlampe schaltet sich ein.
Wofür nutzt man einen NTC?|Als Temperaturfühler|Als Lichtsensor|Als Stromquelle|Als Magnet|Zum Beispiel in Fieberthermometern oder Heizungen.
#pn-Übergang
Was bedeutet Dotieren bei Halbleitern?|Gezielt wenige Fremdatome einbauen|Den Halbleiter stark erhitzen|Den Halbleiter in Wasser legen|Den Halbleiter magnetisieren|Schon wenige Fremdatome verändern die Leitfähigkeit stark.
Was kennzeichnet einen n-dotierten Halbleiter?|Er hat zusätzliche freie Elektronen|Er hat zusätzliche Löcher|Er hat gar keine Ladungsträger|Er ist positiv geladen|n steht für negativ: Die Fremdatome bringen ein Elektron mehr mit.
Was kennzeichnet einen p-dotierten Halbleiter?|Er hat zusätzliche Löcher (Elektronenfehlstellen)|Er hat zusätzliche freie Elektronen|Er ist ein Metall|Er leitet überhaupt nicht|Die Fremdatome haben ein Elektron weniger. So entstehen Löcher.
Was entsteht an der Grenze zwischen p- und n-Schicht?|Eine Sperrschicht mit wenigen freien Ladungsträgern|Ein Magnetfeld|Ein Kurzschluss|Ein neues Element|Elektronen und Löcher vereinigen sich an der Grenze. Zurück bleibt eine Sperrschicht.
#Diode
Was macht eine Diode im Stromkreis?|Sie lässt Strom nur in eine Richtung durch|Sie verstärkt den Strom|Sie speichert Strom|Sie wandelt Strom in Wärme um|Eine Diode ist wie ein Ventil für elektrischen Strom.
Wie wird eine Diode in Durchlassrichtung angeschlossen?|Plus an die p-Seite, Minus an die n-Seite|Plus an die n-Seite, Minus an die p-Seite|Beide Seiten an Plus|Beide Seiten an Minus|Dann wird die Sperrschicht abgebaut und Strom kann fließen.
Ab etwa welcher Spannung leitet eine Siliziumdiode in Durchlassrichtung?|0,7 V|7 V|0,07 V|230 V|Diese Schwellenspannung braucht man, um die Sperrschicht zu überwinden.
#LED
Was ist eine LED?|Eine Diode, die in Durchlassrichtung leuchtet|Eine Glühlampe mit Draht|Ein Widerstand für Licht|Eine kleine Batterie|LED heißt Light Emitting Diode, also Leuchtdiode.
Warum sind LEDs sparsamer als Glühlampen?|Sie wandeln mehr Energie in Licht statt in Wärme um|Sie brauchen gar keinen Strom|Sie leuchten nur kurz|Sie sind immer kleiner|LEDs haben einen viel höheren Wirkungsgrad.
Warum braucht eine LED meist einen Vorwiderstand?|Damit der Strom nicht zu groß wird|Damit sie heller leuchtet|Damit sie die Farbe ändert|Damit sie Wärme speichert|Ohne Vorwiderstand kann die LED durch zu viel Strom kaputtgehen.
#Solarzelle
Was macht eine Solarzelle?|Sie wandelt Licht direkt in elektrische Energie um|Sie erzeugt Wärme für Warmwasser|Sie speichert Strom über Nacht|Sie wandelt Wind in Strom um|Licht setzt im pn-Übergang Ladungsträger frei. So entsteht eine Spannung.
Wie ist eine Solarzelle im Kern aufgebaut?|Als großflächiger pn-Übergang|Als Spule mit Magnet|Als Glühdraht|Als Wassertank|Eine Solarzelle ist im Prinzip eine große, flache Diode.
Was passiert, wenn man Solarzellen in Reihe schaltet?|Die Spannungen addieren sich|Die Stromstärken addieren sich|Die Spannung wird kleiner|Es fließt kein Strom mehr|In Reihe: Spannungen addieren. Parallel: Stromstärken addieren.
Welcher Wirkungsgrad ist für heutige Silizium-Solarmodule typisch?|Etwa 20 %|Etwa 2 %|Etwa 90 %|Genau 100 %|Etwa ein Fünftel der Lichtenergie wird zu elektrischer Energie.
#Energieversorgung
Wozu braucht eine Photovoltaikanlage einen Wechselrichter?|Er wandelt Gleichstrom in Wechselstrom um|Er wandelt Wechselstrom in Licht um|Er kühlt die Module|Er misst die Temperatur|Solarzellen liefern Gleichstrom, das Hausnetz braucht Wechselstrom.
Ein Gerät hat bei 12 V eine Stromstärke von 0,5 A. Wie groß ist sein Widerstand?|24 Ω|6 Ω|12,5 Ω|0,04 Ω|R = U : I = 12 V : 0,5 A = 24 Ω.
Ein Gerät läuft an 230 V mit 2 A. Wie groß ist seine Leistung?|460 W|115 W|232 W|4600 W|P = U · I = 230 V · 2 A = 460 W.
Eine 100-W-Lampe leuchtet 10 Stunden. Wie viel Energie braucht sie?|1 kWh|10 kWh|0,1 kWh|100 kWh|E = P · t = 100 W · 10 h = 1000 Wh = 1 kWh.
@10.1 Chemie
#Elektronenpaarbindung
Was ist eine Elektronenpaarbindung?|Atome teilen sich gemeinsame Elektronenpaare|Ein Atom gibt Elektronen ganz ab|Metallatome teilen ein Elektronengas|Ionen ziehen sich an|Sie kommt vor allem zwischen Nichtmetallatomen vor, zum Beispiel in H₂O.
Was besagt die Oktettregel?|Atome streben acht Außenelektronen an|Atome haben immer acht Protonen|Moleküle bestehen aus acht Atomen|Jedes Atom hat acht Schalen|So erreichen sie die stabile Edelgaskonfiguration. Wasserstoff braucht nur zwei.
Wie viele gemeinsame Elektronenpaare hat ein Wasserstoffmolekül H₂?|Eins|Zwei|Drei|Keins|Jedes H-Atom gibt ein Elektron in das gemeinsame Paar.
Welche Bindung liegt im Stickstoffmolekül N₂ vor?|Eine Dreifachbindung|Eine Einfachbindung|Eine Doppelbindung|Eine Ionenbindung|Jedes N-Atom hat fünf Außenelektronen und braucht drei weitere.
Welche Bindung liegt im Sauerstoffmolekül O₂ vor?|Eine Doppelbindung|Eine Einfachbindung|Eine Dreifachbindung|Eine Metallbindung|Jedes O-Atom hat sechs Außenelektronen und teilt zwei Paare.
#Räumlicher Bau
Welche räumliche Form hat ein Methanmolekül CH₄?|Tetraeder|Gerade Linie|Flaches Quadrat|Würfel|Die vier Bindungen stoßen sich ab und liegen im Winkel von etwa 109,5°.
Welche Form hat ein Wassermolekül?|Gewinkelt|Linear|Tetraedrisch mit vier H-Atomen|Ringförmig|Die zwei freien Elektronenpaare am O drücken die H-Atome zusammen (etwa 104,5°).
Welche Form hat ein Kohlenstoffdioxidmolekül CO₂?|Linear|Gewinkelt|Tetraedrisch|Pyramidenförmig|Die beiden Doppelbindungen liegen sich genau gegenüber.
Worauf beruht das Elektronenpaarabstoßungsmodell?|Elektronenpaare stoßen sich ab und gehen auf Abstand|Elektronenpaare ziehen sich an|Atome drehen sich ständig|Protonen wandern durchs Molekül|So kann man die Form von Molekülen vorhersagen.
#Elektronegativität
Was beschreibt die Elektronegativität?|Wie stark ein Atom Bindungselektronen anzieht|Wie viele Neutronen ein Atom hat|Wie schwer ein Atom ist|Wie heiß ein Stoff wird|Je höher der Wert, desto stärker zieht das Atom die Elektronen zu sich.
Welches Element hat die höchste Elektronegativität?|Fluor|Natrium|Wasserstoff|Eisen|Fluor hat den Wert 4,0 und zieht Elektronen am stärksten an.
#Polare Bindung
Wann ist eine Elektronenpaarbindung polar?|Wenn die Atome unterschiedlich elektronegativ sind|Wenn beide Atome gleich sind|Wenn das Molekül sehr groß ist|Wenn es kalt ist|Die Elektronen sind dann zum stärker ziehenden Atom verschoben.
#Dipol
Warum ist das Wassermolekül ein Dipol?|Es hat polare Bindungen und ist gewinkelt|Es ist linear gebaut|Es enthält Metallatome|Es hat keine Elektronen|Die Ladungsschwerpunkte fallen nicht zusammen. Der O-Teil ist negativer.
Warum ist CO₂ kein Dipol, obwohl die Bindungen polar sind?|Das Molekül ist linear und symmetrisch|Kohlenstoff hat keine Elektronen|Die Bindungen sind unpolar|Es ist ein Metall|Die Polaritäten heben sich gegenseitig auf.
#Elektronegativität
Welche Bindung liegt bei einer sehr großen Elektronegativitätsdifferenz meist vor?|Ionenbindung|Unpolare Elektronenpaarbindung|Metallbindung|Wasserstoffbrücke|Als Faustregel gilt: Ab etwa 1,7 überwiegt die Ionenbindung, z. B. bei NaCl.
#Wasserstoffbrücken
Was ist eine Wasserstoffbrücke?|Anziehung zwischen einem H an O, N oder F und einem freien Elektronenpaar|Eine Bindung zwischen zwei Metallen|Eine Brücke aus Wasserstoffgas|Eine Ionenbindung im Salz|Wasserstoffbrücken wirken zwischen Molekülen und sind recht stark.
#Eigenschaften des Wassers
Warum hat Wasser eine so hohe Siedetemperatur für ein kleines Molekül?|Wegen der Wasserstoffbrücken|Weil es so schwer ist|Weil es Metall enthält|Weil es linear gebaut ist|Um Wasser zu verdampfen, muss man viele Wasserstoffbrücken lösen.
Bei welcher Temperatur hat Wasser seine größte Dichte?|Bei 4 °C|Bei 0 °C|Bei 100 °C|Bei 20 °C|Das nennt man Dichteanomalie. Darum frieren Seen von oben zu.
Warum schwimmt Eis auf Wasser?|Eis hat eine geringere Dichte als flüssiges Wasser|Eis enthält Luftblasen aus Kohlenstoff|Eis ist schwerer als Wasser|Wasser drückt alles nach oben|Im Eis ordnen sich die Moleküle mit großen Lücken an.
Warum kann ein Wasserläufer über das Wasser laufen?|Wegen der hohen Oberflächenspannung|Weil Wasser magnetisch ist|Weil er heiße Füße hat|Weil Wasser keine Dichte hat|Die Wasserstoffbrücken halten die Oberfläche wie eine Haut zusammen.
#Lösevorgänge
Warum löst sich Kochsalz gut in Wasser, aber nicht in Öl?|Polares löst sich gut in Polarem|Salz ist leichter als Öl|Öl ist zu heiß|Wasser ist unpolar|Regel: Ähnliches löst sich in Ähnlichem. Salz und Wasser sind polar, Öl ist unpolar.
Was passiert mit Ionen, wenn sich Salz in Wasser löst?|Sie werden von Wassermolekülen umhüllt|Sie verschwinden komplett|Sie werden zu Metall|Sie verdampfen sofort|Diese Umhüllung heißt Hydratation.
#Stoffmenge
In welcher Einheit misst man die Stoffmenge?|Mol|Gramm|Liter|Kelvin|Das Mol zählt Teilchen, so wie ein Dutzend zwölf Stück zählt.
Wie viele Teilchen sind in einem Mol?|Etwa 6,022 · 10²³|Genau 1000|Etwa 6,022 · 10³|Etwa 1 Million|Diese Zahl heißt Avogadro-Konstante.
Wie groß ist die molare Masse von Wasser (H₂O)?|18 g/mol|10 g/mol|16 g/mol|20 g/mol|2 · 1 g/mol (H) + 16 g/mol (O) = 18 g/mol.
Wie viel Stoffmenge sind 36 g Wasser?|2 mol|1 mol|3 mol|18 mol|n = m : M = 36 g : 18 g/mol = 2 mol.
Wie groß ist die molare Masse von CO₂?|44 g/mol|28 g/mol|32 g/mol|40 g/mol|12 g/mol (C) + 2 · 16 g/mol (O) = 44 g/mol.
@10.1 Erdkunde
#Raumanalyse
Was ist ein Kulturerdteil?|Ein großer Raum mit ähnlicher Kultur, Religion und Geschichte|Ein Kontinent mit gleichem Klima|Ein einzelnes Land|Eine Insel im Meer|Die Einteilung richtet sich nach menschlichen Merkmalen, nicht nur nach Kontinenten.
Welcher Faktor ist ein naturgeografischer Faktor?|Klima|Religion|Sprache|Wirtschaft|Naturgeografisch: Klima, Relief, Boden, Gewässer. Kulturgeografisch: was der Mensch prägt.
Welcher Faktor ist ein kulturgeografischer Faktor?|Bevölkerungsdichte|Gebirge|Niederschlag|Bodenart|Kulturgeografische Faktoren sind vom Menschen geprägt.
Womit beginnt eine Raumanalyse sinnvollerweise?|Mit einer klaren Leitfrage|Mit dem Fazit|Mit einer Urlaubsplanung|Mit dem Zeichnen eines Fantasiebildes|Die Leitfrage bestimmt, welche Karten und Daten man auswertet.
#Kulturerdteile
Welcher Kulturerdteil ist stark vom Islam geprägt?|Orient (Nordafrika und Vorderasien)|Angloamerika|Australien|Ostasien|Im Orient prägen Islam, arabische Sprache und Trockenklima den Raum.
#Klimawandel
Wie warm wäre es auf der Erde ohne natürlichen Treibhauseffekt im Durchschnitt?|Etwa −18 °C|Etwa +15 °C|Etwa +40 °C|Etwa −100 °C|Der natürliche Treibhauseffekt macht die Erde mit etwa +15 °C bewohnbar.
Welches Treibhausgas trägt am meisten zum menschengemachten Klimawandel bei?|Kohlenstoffdioxid (CO₂)|Sauerstoff|Stickstoff|Helium|CO₂ entsteht vor allem beim Verbrennen von Kohle, Öl und Gas.
Woher stammt viel Methan aus menschlicher Tätigkeit?|Aus Rinderhaltung und Reisanbau|Aus Windkraftanlagen|Aus Solaranlagen|Aus Fahrradfahren|Rinder bilden bei der Verdauung Methan. Nassreisfelder geben es ebenfalls ab.
Wie wirken Treibhausgase in der Atmosphäre?|Sie halten Wärmestrahlung der Erde zurück|Sie blockieren das ganze Sonnenlicht|Sie kühlen die Erde ab|Sie erzeugen Wind|Sonnenlicht kommt durch, die Wärmeabstrahlung der Erde wird teilweise zurückgehalten.
Welche Folge des Klimawandels bedroht besonders Küsten wie in Niedersachsen?|Der Anstieg des Meeresspiegels|Mehr Schnee im Sommer|Weniger Sturmfluten durch Hitze|Das Austrocknen der Nordsee|Schmelzendes Eis und wärmeres Wasser lassen den Meeresspiegel steigen.
Was wurde 2015 im Pariser Klimaabkommen vereinbart?|Die Erwärmung deutlich unter 2 °C halten, möglichst 1,5 °C|Alle Autos sofort verbieten|Die Erwärmung auf 5 °C begrenzen|Nur Europa muss CO₂ sparen|Fast alle Staaten der Welt haben das Abkommen unterzeichnet.
Was verursachte frühere natürliche Eiszeiten unter anderem?|Veränderungen der Erdbahn um die Sonne|Autoabgase|Kohlekraftwerke|Flugzeuge|Natürliche Klimaschwankungen gibt es, sie laufen aber meist sehr langsam ab.
Was ist der Weltklimarat (IPCC)?|Ein Gremium, das Forschung zum Klima zusammenfasst|Eine Wetter-App|Ein Umweltverein aus Hannover|Ein Gericht für Klimafragen|Der IPCC sammelt den Wissensstand von Tausenden Forschenden.
Welche Maßnahme ist eine Anpassung an den Klimawandel?|Deiche erhöhen|Weniger Auto fahren|Kohlekraftwerke abschalten|Solaranlagen bauen|Anpassung schützt vor den Folgen. Klimaschutz verringert die Ursachen.
Warum ist tauender Permafrost gefährlich für das Klima?|Er setzt Treibhausgase wie Methan frei|Er macht die Luft sauberer|Er kühlt die Erde stark ab|Er erzeugt neue Gletscher|Das verstärkt die Erwärmung weiter. Man spricht von einem Kipppunkt.
Warum beschleunigt schmelzendes Eis die Erwärmung?|Dunkle Flächen schlucken mehr Sonnenlicht als Eis|Eis gibt beim Schmelzen Hitze ab|Wasser leuchtet in der Sonne|Schmelzwasser enthält CO₂|Eis hat eine hohe Albedo, es wirft viel Licht zurück. Darunter liegen dunkleres Meer oder Boden.
#Ressourcen
Was ist virtuelles Wasser?|Das Wasser, das zur Herstellung eines Produkts nötig war|Wasser in einem Computerspiel|Wasser aus der Wolke|Gefrorenes Wasser|Für ein Kilo Rindfleisch braucht man zum Beispiel sehr viele Liter Wasser.
Welcher See ist durch übermäßige Wasserentnahme stark geschrumpft?|Der Aralsee|Das Steinhuder Meer|Der Bodensee|Der Baikalsee|Für Baumwollfelder wurde den Zuflüssen zu viel Wasser entnommen.
Welche Energieträger sind fossil?|Kohle, Erdöl und Erdgas|Wind, Sonne und Wasser|Holz, Biogas und Stroh|Erdwärme und Gezeiten|Fossile Energieträger sind vor Millionen Jahren entstanden und begrenzt.
Was zählt zu den erneuerbaren Energien?|Windkraft|Braunkohle|Erdgas|Erdöl|Wind, Sonne und Wasser stehen immer wieder neu zur Verfügung.
Welches Land fördert die meisten Seltenen Erden?|China|Deutschland|Frankreich|Kanada|Seltene Erden braucht man für Handys, Windräder und E-Autos.
Warum ist Recycling von alten Handys sinnvoll?|Wertvolle Rohstoffe können wiederverwendet werden|Handys werden dadurch schneller|Es erzeugt neue Erdöllager|Es ist gesetzlich verboten|In Altgeräten stecken Gold, Kupfer und Seltene Erden.
Was misst der ökologische Fußabdruck?|Wie viel Fläche der Erde ein Lebensstil braucht|Die Schuhgröße eines Menschen|Die Länge von Wanderwegen|Die Zahl der Bäume in einer Stadt|Er zeigt, wie viel Natur wir für Essen, Energie und Konsum verbrauchen.
Was bedeutet der Erdüberlastungstag?|Ab diesem Tag ist das Jahresbudget an Ressourcen verbraucht|Der heißeste Tag des Jahres|Der Tag mit den meisten Erdbeben|Der Tag des Frühlingsanfangs|Danach leben wir auf Kosten künftiger Generationen.
@10.1 Geschichte
#Zweiter Weltkrieg
Mit welchem Ereignis begann am 1. September 1939 der Zweite Weltkrieg?|Mit dem deutschen Überfall auf Polen|Mit dem Angriff auf Pearl Harbor|Mit dem Überfall auf die Sowjetunion|Mit der Landung in der Normandie|Großbritannien und Frankreich erklärten Deutschland daraufhin den Krieg.
Was vereinbarten Hitler und Stalin im August 1939?|Einen Nichtangriffspakt mit geheimer Aufteilung Osteuropas|Ein Bündnis gegen die Sowjetunion|Den Frieden mit Polen|Die Gründung der UNO|Im geheimen Zusatzprotokoll teilten sie Polen und das Baltikum auf.
#Vernichtungskrieg
Wann überfiel Deutschland die Sowjetunion?|Am 22. Juni 1941|Am 1. September 1939|Am 8. Mai 1945|Am 6. Juni 1944|Der Angriff hieß „Unternehmen Barbarossa“.
Warum spricht man im Osten von einem Vernichtungskrieg?|Ziel war auch die Ermordung und Versklavung der Zivilbevölkerung|Es wurden nur Gebäude zerstört|Es kämpften nur Flugzeuge|Der Krieg dauerte nur wenige Tage|Millionen Zivilisten und Kriegsgefangene wurden gezielt getötet oder ausgehungert.
#Zweiter Weltkrieg
Welche Schlacht gilt 1942/43 als Wendepunkt im Osten?|Stalingrad|Verdun|Waterloo|Tannenberg|Die 6. Armee kapitulierte im Februar 1943.
Welches Ereignis führte im Dezember 1941 zum Kriegseintritt der USA?|Der japanische Angriff auf Pearl Harbor|Der Überfall auf Polen|Die Schlacht um Stalingrad|Der Bau der Berliner Mauer|Kurz danach erklärte auch Deutschland den USA den Krieg.
Was geschah am 6. Juni 1944 (D-Day)?|Alliierte Truppen landeten in der Normandie|Deutschland kapitulierte|Die Atombombe fiel auf Hiroshima|Die Sowjetunion wurde überfallen|Damit öffneten die Westalliierten eine zweite Front in Frankreich.
#Holocaust
Wie viele europäische Juden wurden im Holocaust ermordet?|Etwa sechs Millionen|Etwa sechzigtausend|Etwa sechshunderttausend|Etwa sechzig Millionen|Der Holocaust (hebräisch Shoah) war ein planmäßiger Völkermord.
Was wurde auf der Wannseekonferenz im Januar 1942 besprochen?|Die Organisation des Mordes an den europäischen Juden|Ein Friedensvertrag mit Großbritannien|Die Gründung der Bundesrepublik|Die Olympischen Spiele|Hohe NS-Beamte stimmten die Durchführung der „Endlösung“ ab.
Warum ist der 27. Januar ein Gedenktag?|An diesem Tag 1945 wurde Auschwitz befreit|An diesem Tag endete der Krieg|An diesem Tag fiel die Mauer|An diesem Tag wurde das Grundgesetz beschlossen|Es ist der Tag des Gedenkens an die Opfer des Nationalsozialismus.
Welche Gruppe wurde neben den Juden ebenfalls Opfer eines Völkermords der Nationalsozialisten?|Sinti und Roma|Britische Soldaten|Amerikanische Touristen|Schweizer Bankiers|Hunderttausende Sinti und Roma wurden ermordet.
Wo in Niedersachsen lag ein Konzentrationslager, in dem Anne Frank starb?|Bergen-Belsen|Dachau|Buchenwald|Sachsenhausen|Heute ist dort eine Gedenkstätte in der Lüneburger Heide.
#Widerstand
Wer versuchte am 20. Juli 1944, Hitler mit einer Bombe zu töten?|Claus Schenk Graf von Stauffenberg|Sophie Scholl|Konrad Adenauer|Willy Brandt|Das Attentat scheiterte, viele Beteiligte wurden hingerichtet.
Was war die Weiße Rose?|Eine Widerstandsgruppe von Studenten in München|Eine Partei der Nationalsozialisten|Ein Orden für Soldaten|Eine Zeitung der Alliierten|Sophie und Hans Scholl verteilten Flugblätter gegen das NS-Regime.
#Kriegsende
Wann endete der Zweite Weltkrieg in Europa?|Am 8. Mai 1945|Am 1. September 1945|Am 9. November 1945|Am 3. Oktober 1945|Die Wehrmacht kapitulierte bedingungslos.
Was geschah am 6. August 1945?|Die USA warfen eine Atombombe auf Hiroshima|Deutschland kapitulierte|Die UNO wurde aufgelöst|Die Mauer wurde gebaut|Drei Tage später folgte Nagasaki, danach kapitulierte Japan.
#Flucht und Vertreibung
Wie viele Deutsche flohen etwa am Kriegsende oder wurden aus dem Osten vertrieben?|Etwa 12 bis 14 Millionen|Etwa 12.000|Etwa 1 Million|Etwa 50 Millionen|Viele Flüchtlinge kamen auch nach Niedersachsen.
#Nachkriegszeit
In wie viele Besatzungszonen wurde Deutschland 1945 geteilt?|Vier|Zwei|Drei|Sechs|USA, Großbritannien, Frankreich und die Sowjetunion.
Zu welcher Besatzungszone gehörte Hannover?|Zur britischen Zone|Zur amerikanischen Zone|Zur französischen Zone|Zur sowjetischen Zone|1946 gründeten die Briten das Land Niedersachsen mit Hannover als Hauptstadt.
Was wurde auf der Potsdamer Konferenz 1945 unter anderem festgelegt?|Die Oder-Neiße-Linie als vorläufige Westgrenze Polens|Die Gründung der DDR|Der Bau der Berliner Mauer|Die Einführung des Euro|Die Siegermächte beschlossen auch Entnazifizierung und Entmilitarisierung. Endgültig anerkannt wurde die Grenze erst 1990.
Was waren die Nürnberger Prozesse?|Gerichtsverfahren gegen Hauptkriegsverbrecher|Wahlen zum ersten Bundestag|Verhandlungen über die Einheit|Sportwettkämpfe der Alliierten|Führende Nationalsozialisten wurden 1945/46 angeklagt und verurteilt.
#Kalter Krieg
Was versteht man unter dem Kalten Krieg?|Den Konflikt zwischen USA und Sowjetunion ohne direkten Krieg|Einen Krieg im Winter|Einen Krieg in der Arktis|Den Ersten Weltkrieg|Beide Seiten rüsteten auf, kämpften aber nicht direkt gegeneinander.
#Kriegsende
Welche Organisation wurde 1945 gegründet, um den Frieden zu sichern?|Die Vereinten Nationen (UNO)|Die Europäische Union|Der Völkerbund|Die NATO|Der Völkerbund war schon 1920 gegründet worden, die NATO erst 1949.
#Zweiter Weltkrieg
Welches Land besetzte Deutschland 1940 in nur wenigen Wochen?|Frankreich|Großbritannien|Die Sowjetunion|Die USA|Großbritannien konnte nicht erobert werden.
@10.1 Politik-Wirtschaft
#Verfassungsprinzipien
In welchem Artikel des Grundgesetzes stehen die Verfassungsprinzipien wie Demokratie und Sozialstaat?|Artikel 20|Artikel 1|Artikel 5|Artikel 116|Art. 20 nennt Demokratie, Rechtsstaat, Sozialstaat, Bundesstaat und Republik.
Was bedeutet das Demokratieprinzip?|Alle Staatsgewalt geht vom Volke aus|Ein König bestimmt alles|Nur Reiche dürfen wählen|Der Staat sorgt für alle Kranken|Das Volk wählt seine Vertreter und kann sie wieder abwählen.
Was gehört zum Rechtsstaatsprinzip?|Unabhängige Gerichte und Gewaltenteilung|Eine Partei bestimmt die Urteile|Der Kanzler kann Gesetze ignorieren|Die Polizei macht Gesetze|Auch der Staat muss sich an Recht und Gesetz halten.
Was bedeutet das Sozialstaatsprinzip?|Der Staat sorgt für soziale Sicherheit und Gerechtigkeit|Jeder muss allein für sich sorgen|Alle bekommen gleich viel Lohn|Nur Firmen werden unterstützt|Zum Beispiel durch Rente, Krankenversicherung und Grundsicherung.
Was bedeutet das Bundesstaatsprinzip?|Deutschland besteht aus Bund und 16 Ländern|Deutschland hat nur eine Regierung|Die Länder sind eigene Staaten ohne Bund|Deutschland gehört zu den USA|Niedersachsen ist eines der 16 Länder und regelt zum Beispiel die Schulen.
Was bedeutet, dass Deutschland eine Republik ist?|Das Staatsoberhaupt wird gewählt und ist kein Monarch|Es gibt keinen Präsidenten|Der Kanzler regiert auf Lebenszeit|Die Länder wählen einen König|Der Bundespräsident wird von der Bundesversammlung gewählt.
#Grundrechte
Wie lautet der erste Satz von Artikel 1 des Grundgesetzes sinngemäß?|Die Würde des Menschen ist unantastbar|Alle Deutschen sind Wähler|Deutschland ist ein Bundesstaat|Jeder darf seine Meinung sagen|Die Menschenwürde ist der wichtigste Grundsatz des Grundgesetzes.
In welchen Artikeln des Grundgesetzes stehen die Grundrechte?|In den Artikeln 1 bis 19|In den Artikeln 20 bis 30|Nur in Artikel 100|In den Artikeln 50 bis 80|Dazu gehören zum Beispiel Meinungsfreiheit und Gleichberechtigung.
#Verfassungsprinzipien
Was regelt die sogenannte Ewigkeitsklausel des Grundgesetzes?|Menschenwürde und Verfassungsprinzipien dürfen nicht abgeschafft werden|Der Bundeskanzler bleibt für immer im Amt|Gesetze gelten nur für ewig Junge|Das Grundgesetz darf nie geändert werden|Art. 79 Abs. 3 schützt den Kern unserer Verfassung.
#Gewaltenteilung
In welche drei Gewalten wird die Staatsgewalt geteilt?|Gesetzgebung, ausführende Gewalt, Rechtsprechung|Bund, Länder, Gemeinden|Polizei, Armee, Feuerwehr|Kanzler, Präsident, Minister|Legislative, Exekutive und Judikative kontrollieren sich gegenseitig.
Wo hat das Bundesverfassungsgericht seinen Sitz?|In Karlsruhe|In Berlin|In Hannover|In Bonn|Es prüft, ob Gesetze und staatliches Handeln mit dem Grundgesetz vereinbar sind.
#Gefährdung der Demokratie
Wer darf in Deutschland eine Partei verbieten?|Nur das Bundesverfassungsgericht|Der Bundeskanzler|Die Polizei|Jeder Landtag|So soll verhindert werden, dass die Regierung unliebsame Parteien verbietet.
Was kennzeichnet politischen Extremismus?|Er lehnt die freiheitliche demokratische Grundordnung ab|Er setzt sich besonders für Grundrechte ein|Er ist eine normale Meinungsverschiedenheit|Er bedeutet sehr häufiges Wählen|Extremisten wollen Demokratie und Grundrechte abschaffen.
Was bedeutet wehrhafte (streitbare) Demokratie?|Die Demokratie kann sich gegen ihre Feinde schützen|Die Demokratie hat eine große Armee|Alle Bürger müssen Waffen tragen|Es gibt keine Meinungsfreiheit|Zum Beispiel durch Parteiverbote oder den Verfassungsschutz.
Welche Aufgabe hat der Verfassungsschutz?|Er beobachtet verfassungsfeindliche Bestrebungen|Er schreibt das Grundgesetz neu|Er spricht Urteile vor Gericht|Er wählt den Bundeskanzler|Er sammelt Informationen über Extremisten und informiert die Regierung.
#Soziale Marktwirtschaft
Welcher Politiker setzte die Soziale Marktwirtschaft in Westdeutschland durch?|Ludwig Erhard|Karl Marx|Erich Honecker|Otto von Bismarck|Das Konzept entwickelte unter anderem Alfred Müller-Armack.
Was soll das Wettbewerbsprinzip sichern?|Dass viele Anbieter fair miteinander konkurrieren|Dass nur eine Firma alles verkauft|Dass der Staat alle Preise festlegt|Dass es keine Werbung gibt|Das Bundeskartellamt achtet darauf, dass Wettbewerb funktioniert.
Was ist ein Kartell?|Eine verbotene Absprache von Firmen, z. B. über Preise|Ein Spiel mit Karten|Ein staatliches Unternehmen|Eine Gewerkschaft|Kartelle schaden Kunden, weil Preise künstlich hoch bleiben.
Was ist mit dem Sozialprinzip der Sozialen Marktwirtschaft gemeint?|Schwächere werden durch soziale Sicherung geschützt|Der Markt regelt alles allein|Alle verdienen genau gleich viel|Steuern werden abgeschafft|Zum Beispiel durch Sozialversicherungen und Kündigungsschutz.
Was bedeutet das Prinzip der Marktkonformität?|Staatliche Eingriffe sollen den Markt möglichst wenig stören|Der Staat bestimmt jede Produktion|Alle Firmen müssen gleich aussehen|Märkte dürfen nur samstags öffnen|Der Staat greift ein, aber möglichst so, dass Angebot und Nachfrage weiter wirken.
Welche fünf Zweige hat die gesetzliche Sozialversicherung?|Kranken-, Renten-, Arbeitslosen-, Pflege- und Unfallversicherung|Kranken-, Auto-, Haus-, Reise- und Handyversicherung|Renten-, Lebens-, Feuer-, Haftpflicht- und Rechtsschutzversicherung|Pflege-, Hunde-, Fahrrad-, Glas- und Unfallversicherung|Diese fünf sind gesetzlich vorgeschrieben.
#Wirtschaftskreislauf
Welche Sektoren kommen im erweiterten Wirtschaftskreislauf zu Haushalten und Unternehmen hinzu?|Staat, Banken und Ausland|Schulen, Vereine und Kirchen|Nur die Polizei|Bauern, Handwerker und Händler|Der einfache Kreislauf kennt nur Haushalte und Unternehmen.
Wie nimmt der Staat im Wirtschaftskreislauf vor allem Geld ein?|Durch Steuern und Abgaben|Durch den Verkauf von Autos|Durch Spenden von Schulen|Durch Lotteriegewinne|Mit diesem Geld bezahlt er zum Beispiel Straßen, Schulen und Sozialleistungen.
Welche Rolle spielen Banken im erweiterten Wirtschaftskreislauf?|Sie sammeln Ersparnisse und vergeben Kredite|Sie erheben Steuern|Sie machen Gesetze|Sie produzieren Waren|Gespartes Geld wird so für Investitionen genutzt.
#Aufgaben des Staates
Welches Beispiel zeigt einen Eingriff des Staates in die Wirtschaft?|Ein gesetzlicher Mindestlohn|Ein Sonderangebot im Supermarkt|Eine Firmenfeier|Ein Kunde wählt eine Marke|Mit dem Mindestlohn legt der Staat eine Lohnuntergrenze fest.
@10.2 Mathematik
#Exponentielles Wachstum
1000 € werden 2 Jahre lang mit 5 % Zinseszins angelegt. Wie viel Geld ist es dann?|1102,50 €|1100,00 €|1105,00 €|1050,00 €|1000 € · 1,05 · 1,05 = 1102,50 €. Im zweiten Jahr gibt es auch Zinsen auf die Zinsen.
Woran erkennt man exponentielles Wachstum?|Pro Schritt wird mit demselben Faktor multipliziert|Pro Schritt kommt immer dieselbe Zahl dazu|Die Werte bleiben immer gleich|Pro Schritt wird immer dieselbe Zahl abgezogen|Linear: immer gleich viel dazu. Exponentiell: immer mal den gleichen Faktor.
100 Bakterien verdoppeln sich jede Stunde. Wie viele sind es nach 3 Stunden?|800|600|300|400|100 → 200 → 400 → 800. Das ist 100 · 2³.
Ein Bestand nimmt jedes Jahr um 20 % ab. Wie groß ist der Wachstumsfaktor?|0,8|1,2|0,2|−0,2|Es bleiben 100 % − 20 % = 80 % übrig, also Faktor 0,8.
Ein Bestand wächst jedes Jahr um 3 %. Wie groß ist der Wachstumsfaktor?|1,03|1,3|0,03|3|100 % + 3 % = 103 % = 1,03.
#Exponentielle Abnahme
Ein Stoff hat eine Halbwertszeit von 5 Tagen. Von 80 g – wie viel ist nach 15 Tagen übrig?|10 g|20 g|40 g|5 g|15 Tage sind 3 Halbwertszeiten: 80 g → 40 g → 20 g → 10 g.
#Begrenztes Wachstum
Was gilt beim begrenzten Wachstum mit der Grenze G?|Die Zunahme wird kleiner, je näher man an G kommt|Die Zunahme wird immer größer|Der Bestand überschreitet G schnell|Die Zunahme bleibt immer gleich groß|Beim begrenzten Wachstum ist die Zunahme proportional zum Abstand bis zur Grenze G.
Welcher Vorgang ist ein Beispiel für begrenztes Wachstum?|Ein kaltes Getränk erwärmt sich auf Zimmertemperatur|Ein Auto fährt mit gleicher Geschwindigkeit|Geld wächst mit Zinseszins ohne Ende|Bakterien verdoppeln sich ohne Grenze|Das Getränk wird nie wärmer als der Raum. Die Raumtemperatur ist die Grenze G.
#Exponentialfunktionen
Wo schneidet der Graph von f(x) = a · bˣ die y-Achse?|Bei y = a|Bei y = b|Bei y = 0|Bei y = 1|Setzt man x = 0 ein, gilt b⁰ = 1, also f(0) = a.
Wie verläuft der Graph von f(x) = 2 · 0,5ˣ?|Er fällt, weil die Basis kleiner als 1 ist|Er steigt, weil a = 2 ist|Er ist eine Gerade|Er hat eine Nullstelle bei x = 2|Bei 0 < b < 1 beschreibt die Funktion eine Abnahme.
Eine Exponentialfunktion geht durch P(0; 3) und Q(1; 6). Wie lautet sie?|f(x) = 3 · 2ˣ|f(x) = 2 · 3ˣ|f(x) = 3x + 3|f(x) = 6 · 0,5ˣ|Aus P folgt a = 3. Von x = 0 zu x = 1 verdoppelt sich der Wert, also b = 2.
Welcher Linie nähert sich der Graph von f(x) = 2ˣ für sehr kleine x immer mehr an?|Der x-Achse|Der y-Achse|Der Geraden y = 1|Der Geraden y = x|2ˣ wird für sehr negative x immer kleiner, bleibt aber positiv. Die x-Achse ist die Asymptote.
#Potenzgesetze
Welches Potenzgesetz ist richtig?|aᵐ · aⁿ = aᵐ⁺ⁿ|aᵐ · aⁿ = aᵐ·ⁿ|aᵐ · aⁿ = (2a)ᵐ⁺ⁿ|aᵐ · aⁿ = aᵐ⁻ⁿ|Gleiche Basis multiplizieren: Exponenten addieren.
Was ergibt (a³)⁴?|a¹²|a⁷|a⁶⁴|a⁸¹|Potenz potenzieren: Exponenten multiplizieren, 3 · 4 = 12.
Was ergibt 2⁻³?|1/8|−8|−6|1/6|Ein negativer Exponent bedeutet Kehrwert: 2⁻³ = 1 : 2³ = 1/8.
#Potenzgleichungen
Löse die Gleichung x³ = 27.|x = 3|x = 9|x = 9,5|x = 24|3 · 3 · 3 = 27. Man zieht die dritte Wurzel.
Löse die Gleichung 2ˣ = 32.|x = 5|x = 16|x = 4|x = 6|2 · 2 · 2 · 2 · 2 = 32, also x = 5.
#Periodische Zusammenhänge
Welchen Wert hat sin(90°)?|1|0|0,5|−1|Am Einheitskreis liegt der Punkt bei 90° ganz oben, seine y-Koordinate ist 1.
Welche Periode hat die Funktion f(x) = sin(x) im Bogenmaß?|2π|π|π/2|4π|Nach einer vollen Umdrehung am Einheitskreis (2π) wiederholt sich alles.
Welche Amplitude hat f(x) = 3 · sin(x)?|3|1|6|1/3|Der Faktor vor dem Sinus streckt den Graphen in y-Richtung. Er schwankt zwischen −3 und 3.
Welche Periode hat f(x) = sin(2x)?|π|2π|4π|π/4|Periode = 2π : b = 2π : 2 = π. Der Graph wird gestaucht.
Was ist cos(α) am Einheitskreis?|Die x-Koordinate des Punktes|Die y-Koordinate des Punktes|Der Radius des Kreises|Die Länge des Bogens|Am Einheitskreis gilt: Punkt = (cos α; sin α).
#Grenzprozesse
Wofür benutzt man das Heron-Verfahren?|Um Quadratwurzeln näherungsweise zu berechnen|Um Winkel im Dreieck zu messen|Um Gleichungen dritten Grades zu lösen|Um Brüche zu kürzen|Beim Heron-Verfahren nähert man sich Schritt für Schritt der Wurzel an.
Welcher Zahl ist 0,999… (mit unendlich vielen Neunen) gleich?|1|0,9|Etwas weniger als 1|0,99|1/3 = 0,333…, mal 3 ergibt 0,999… = 1. Es gibt keine Zahl dazwischen.
#Reelle Zahlen
Was bedeutet es, dass √2 irrational ist?|Sie lässt sich nicht als Bruch ganzer Zahlen schreiben|Sie ist negativ|Sie ist eine ganze Zahl|Sie hat genau zwei Nachkommastellen|Irrationale Zahlen haben unendlich viele Nachkommastellen ohne Periode.
Welche Zahl ist irrational?|π|0,75|1/3|√9|√9 = 3 und 1/3 = 0,333… sind rational. π hat keine Periode.
Woraus bestehen die reellen Zahlen?|Aus den rationalen und den irrationalen Zahlen|Nur aus den natürlichen Zahlen|Nur aus den Brüchen|Nur aus den ganzen Zahlen|Die reellen Zahlen füllen die Zahlengerade lückenlos aus.
@10.2 Deutsch
#Argumentieren
Was tust du beim materialgestützten Verfassen eines argumentierenden Textes?|Materialien auswerten und eine eigene Position begründen|Die Materialien Wort für Wort abschreiben|Eine Geschichte frei erfinden|Nur die Überschriften der Materialien nennen|Du nutzt Informationen aus den Materialien als Argumente für deine Meinung.
Wie ist ein vollständiges Argument aufgebaut?|Behauptung, Begründung und Beispiel|Einleitung, Hauptteil und Schluss|Frage, Antwort und Frage|Überschrift, Bild und Text|Die These wird begründet und durch ein Beispiel oder einen Beleg gestützt.
Was musst du tun, wenn du Informationen aus einem Material verwendest?|Das Material als Quelle angeben|Es als eigene Idee ausgeben|Die Zahlen leicht verändern|Das Material gar nicht erwähnen|Zum Beispiel: (vgl. M2). So bleibt dein Text nachvollziehbar und ehrlich.
Was ist eine dialektische Erörterung?|Man wägt Pro- und Contra-Argumente ab|Man sammelt nur Argumente dafür|Man schreibt im Dialekt|Man erzählt eine erfundene Geschichte|Dialektisch heißt: beide Seiten betrachten und dann entscheiden.
Was gehört in den Schluss eines argumentierenden Textes?|Ein begründetes eigenes Fazit|Ein ganz neues Hauptargument|Eine Liste aller Materialien|Eine Inhaltsangabe von M1|Im Schluss fasst du zusammen und nimmst klar Stellung.
#Pragmatische Texte
Was ist ein Kommentar in der Zeitung?|Ein meinungsbetonter Text zu einem aktuellen Thema|Eine rein sachliche Meldung|Eine Anzeige für ein Produkt|Ein Wetterbericht|Im Kommentar sagt ein Journalist offen seine Meinung.
Wodurch unterscheidet sich eine Nachricht von einem Kommentar?|Sie informiert sachlich ohne Meinung|Sie ist immer länger|Sie enthält immer Reime|Sie bewertet das Geschehen stark|Nachrichten beantworten die W-Fragen sachlich. Meinung gehört in den Kommentar.
#Rhetorische Mittel
Was ist eine rhetorische Frage?|Eine Frage, auf die keine Antwort erwartet wird|Eine Frage mit drei Antworten|Eine Frage an das Publikum zum Abstimmen|Eine Frage am Ende eines Tests|Beispiel: „Wer will schon in einer schmutzigen Stadt leben?“ Die Antwort ist klar.
Was ist eine Anapher?|Die Wiederholung von Wörtern am Satzanfang|Ein Vergleich mit wie|Eine Übertreibung|Eine Frage ohne Antwort|Beispiel: „Wir wollen Frieden. Wir wollen Freiheit.“ Das wirkt eindringlich.
Was ist eine Klimax als Stilmittel?|Eine Steigerung von schwach zu stark|Ein Wort mit Nebenbedeutung|Gleiche Anfangslaute|Ein Widerspruch in sich|Beispiel: „Ich kam, ich sah, ich siegte.“
Was ist eine Alliteration?|Mehrere Wörter mit gleichem Anfangslaut|Ein Reim am Versende|Eine Steigerung|Eine Wiederholung am Satzende|Beispiel: „Milch macht müde Männer munter.“ Das bleibt im Ohr.
#Politische Rede
Was ist die wichtigste Absicht einer politischen Rede?|Zuhörer überzeugen und Zustimmung gewinnen|Zuhörer zum Lachen bringen|Nur Fakten aufzählen|Eine Geschichte erfinden|Deshalb nutzen Redner gezielt rhetorische Mittel.
#Werbung
Wofür steht das AIDA-Modell in der Werbung?|Attention, Interest, Desire, Action|Angebot, Idee, Daten, Abschluss|Anzeige, Internet, Druck, Ausgabe|Aufmerksamkeit, Inhalt, Dauer, Abo|Werbung will Aufmerksamkeit wecken, Interesse, Wunsch und schließlich den Kauf auslösen.
#Medien
Wie erkennst du am besten eine Falschmeldung im Internet?|Quelle prüfen und mit anderen Medien vergleichen|Auf die Zahl der Likes achten|Nur die Überschrift lesen|Alles glauben, was oft geteilt wird|Seriöse Nachrichten haben nachprüfbare Quellen.
Was ist eine Filterblase?|Man sieht online vor allem Inhalte, die zur eigenen Meinung passen|Ein Schutzprogramm gegen Viren|Eine Zeitung nur für Kinder|Ein Spiel in sozialen Netzwerken|Algorithmen zeigen uns oft Ähnliches. Andere Meinungen sieht man dann seltener.
#Bewerbung
Wie ist ein Lebenslauf für eine Bewerbung heute meist gestaltet?|Tabellarisch und lückenlos|Als lange Geschichte in Ich-Form|Handschriftlich auf buntem Papier|Nur mit Hobbys|Ein tabellarischer Lebenslauf ist übersichtlich und schnell zu lesen.
Was gehört unbedingt in ein Bewerbungsschreiben?|Warum du dich für genau diese Stelle eignest|Wie viel Taschengeld du bekommst|Deine Lieblingsfilme|Eine Kritik am Unternehmen|Zeige deine Motivation und was du mitbringst.
Wie bereitest du dich gut auf ein Vorstellungsgespräch vor?|Informationen über die Firma sammeln|Möglichst spät ankommen|Keine Fragen stellen|Freizeitkleidung vom Sport tragen|Wer die Firma kennt, kann gezielt Fragen beantworten und stellen.
#Sprachreflexion
Was ist die Denotation eines Wortes?|Seine sachliche Grundbedeutung|Sein Gefühlswert|Seine Herkunft aus dem Englischen|Seine Schreibweise|Die Denotation steht im Wörterbuch, zum Beispiel: Hund = Haustier, das bellt.
Was ist die Konnotation eines Wortes?|Seine mitschwingende Nebenbedeutung|Seine Silbenzahl|Seine Grundbedeutung im Lexikon|Seine Übersetzung|Konnotationen lösen Gefühle oder Wertungen aus.
Welches Wort für Hund hat eine abwertende Konnotation?|Köter|Vierbeiner|Haustier|Rüde|Alle meinen einen Hund, aber Köter klingt verächtlich.
#Sprachwandel
Was ist ein Beispiel für Sprachwandel?|Ein Wort ändert über die Zeit seine Bedeutung|Ein Wort wird falsch geschrieben|Ein Satz wird laut vorgelesen|Ein Text wird übersetzt|Sprache verändert sich ständig, zum Beispiel durch neue Wörter oder neue Bedeutungen.
Welches Wort ist ein Anglizismus?|Meeting|Sitzung|Treffen|Besprechung|Anglizismen sind Wörter aus dem Englischen, die ins Deutsche übernommen wurden.
#Sprachreflexion
Was ist ein Euphemismus?|Eine beschönigende Bezeichnung|Eine starke Übertreibung|Ein Wort aus einer alten Sprache|Ein besonders langes Wort|Beispiel: „freigesetzt“ statt „entlassen“.
@10.2 Englisch
#English-speaking world
Who were the first inhabitants of Australia?|Aboriginal peoples and Torres Strait Islanders|The Maori|British settlers|Native Americans|Sie leben seit mehr als 50.000 Jahren in Australien. Die Maori leben in Neuseeland.
Which language is, besides Hindi, an official language of India's government?|English|French|Portuguese|German|Durch die britische Kolonialzeit ist Englisch in Indien weit verbreitet.
When did India become independent from Britain?|1947|1918|1960|1989|Am 15. August 1947 wurde Indien unabhängig.
What is Mahatma Gandhi famous for?|Non-violent resistance|Leading an army|Inventing cricket|Becoming king of India|Gandhi kämpfte gewaltfrei für die Unabhängigkeit Indiens.
What was apartheid in South Africa?|A system of racial segregation|A popular sport|A type of government election|A national holiday|Apartheid trennte Menschen nach Hautfarbe und benachteiligte Schwarze. Sie endete Anfang der 1990er.
Who became South Africa's first black president in 1994?|Nelson Mandela|Martin Luther King|Desmond Tutu|Barack Obama|Mandela war 27 Jahre im Gefängnis und wurde danach Präsident.
What nickname describes South Africa's many cultures?|Rainbow Nation|Land Down Under|Big Apple|Emerald Isle|Down Under ist Australien, Big Apple ist New York, Emerald Isle ist Irland.
#Global issues
What does „to immigrate“ mean?|einwandern|auswandern|umziehen in derselben Stadt|verreisen|immigrate = in ein Land einwandern, emigrate = aus einem Land auswandern.
When was the Universal Declaration of Human Rights adopted?|1948|1918|1989|2001|Die Vereinten Nationen beschlossen sie 1948 nach dem Zweiten Weltkrieg.
What is CO₂ an example of?|a greenhouse gas|a renewable energy|a natural disaster|a weather forecast|Treibhausgase wie CO₂ halten Wärme fest und verstärken die Erderwärmung (global warming).
#Analysing texts
What does „setting“ mean in a story?|The time and place of the action|The main character|The ending of the story|The title of the book|setting = Ort und Zeit der Handlung.
What is a „first-person narrator“?|A narrator who tells the story using „I“|A narrator who knows everything|The author of the book|The first character who appears|Der Ich-Erzähler ist selbst Teil der Geschichte.
What is the „protagonist“?|The main character|The villain only|The narrator's teacher|The place of the story|protagonist = Hauptfigur, antagonist = Gegenspieler.
What is the „climax“ of a story?|The moment of highest tension|The first sentence|The list of characters|The quiet ending|Am Höhepunkt ist die Spannung am größten, danach folgt die Auflösung.
Which feature is typical of a short story?|An open ending|Hundreds of characters|Many chapters|A long introduction|Kurzgeschichten beginnen oft direkt (in medias res) und enden offen.
What does „atmosphere“ describe in a text?|The mood or feeling it creates|The weather report|The number of pages|The publishing year|atmosphere oder mood = Stimmung, zum Beispiel unheimlich oder fröhlich.
#Film terms
What is a „close-up“ in a film?|A shot showing a face or detail very large|A shot showing a whole landscape|The end credits|A very fast cut|Close-ups zeigen Gefühle besonders deutlich.
What does a „long shot“ show?|A person together with much of the surroundings|Only the eyes of a person|Only the soundtrack|A single word on screen|Der long shot zeigt den Ort und die Figur darin.
What is a „flashback“?|A scene showing earlier events|A scene showing the future|A very bright light effect|The last scene of a film|flashback = Rückblende.
#Tenses
Which sentence is correct?|I have lived here since 2015.|I live here since 2015.|I am living here since 2015.|I lived here since 2015.|Mit since und einer Handlung bis jetzt nimmt man das present perfect.
#Conditionals
Which sentence is a correct conditional type III?|If I had known, I would have come.|If I knew, I would have come.|If I had known, I will come.|If I know, I would have come.|Typ III: if + past perfect, would have + past participle. Es geht um die Vergangenheit.
Which sentence is a correct conditional type II?|If I were rich, I would travel.|If I am rich, I would travel.|If I were rich, I will travel.|If I would be rich, I travel.|Typ II: if + simple past, would + infinitive. Es geht um etwas Unwahrscheinliches.
#Tenses
Which sentence uses the past perfect correctly?|When I arrived, the train had already left.|When I arrived, the train has already left.|When I had arrived, the train leaves.|When I arrive, the train had already left.|Das past perfect zeigt, was noch früher in der Vergangenheit passierte.
#Reported speech
She said, „I am tired.“ Wie lautet das in reported speech?|She said that she was tired.|She said that I am tired.|She said that she is being tired.|She said that she will be tired.|Nach said rückt die Zeit eine Stufe zurück: am wird zu was.
#Passive
Which sentence is in the passive voice?|The house was built in 1900.|They built the house in 1900.|The house is old.|He builds houses.|Passiv: Form von be + past participle. Wichtig ist, was passiert, nicht wer es tut.
@10.2 Biologie
#Evolution
Wer entwickelte die Theorie der natürlichen Selektion?|Charles Darwin|Gregor Mendel|Isaac Newton|Robert Koch|Darwin veröffentlichte 1859 sein Buch über die Entstehung der Arten.
Was bedeutet Variation in der Evolution?|Lebewesen einer Art unterscheiden sich|Alle Lebewesen sind gleich|Lebewesen ändern absichtlich ihre Gene|Arten sterben immer sofort aus|Ohne Unterschiede gäbe es nichts, was ausgelesen werden könnte.
Was bedeutet natürliche Selektion?|Besser Angepasste haben mehr Nachkommen|Die Stärksten töten alle anderen|Lebewesen wählen ihre Gene selbst|Menschen züchten Tiere|Wer besser angepasst ist, überlebt eher und gibt seine Gene weiter.
Welche Vorstellung von Lamarck gilt heute als widerlegt?|Erworbene Eigenschaften werden vererbt|Lebewesen verändern sich über lange Zeit|Arten sind miteinander verwandt|Es gibt Fossilien|Wer viel trainiert, vererbt keine Muskeln. Nur Gene werden vererbt.
#Angepasstheit
Welche Angepasstheit hat ein Eisbär an die Kälte?|Eine dicke Fettschicht und dichtes Fell|Große Ohren zum Abkühlen|Kiemen zum Atmen unter Wasser|Ein besonders dünnes Fell|Fett und Fell isolieren gegen Kälte.
#Selektion
Warum wurden dunkle Birkenspanner in Industriegebieten häufiger?|Sie waren auf rußigen Stämmen schlechter zu sehen|Sie färbten sich absichtlich dunkel|Der Ruß färbte die Flügel|Vögel mochten dunkle Falter nicht|Helle Falter wurden öfter gefressen. Das ist Selektion durch Fressfeinde.
#Art
Wann gehören Lebewesen nach der biologischen Definition zur selben Art?|Wenn sie zusammen fruchtbare Nachkommen haben können|Wenn sie gleich aussehen|Wenn sie im selben Land leben|Wenn sie gleich groß sind|Die Art ist eine Fortpflanzungsgemeinschaft.
Warum sind Pferd und Esel verschiedene Arten?|Ihre Nachkommen, die Maultiere, sind unfruchtbar|Sie haben unterschiedliche Farben|Sie fressen anderes Futter|Sie können gar keine Nachkommen haben|Maultiere können sich nicht fortpflanzen. Also keine gemeinsame Art.
#Artbildung
Wie kann eine neue Art häufig entstehen?|Durch geografische Trennung von Populationen|Durch Training einzelner Tiere|Durch Wunsch der Tiere|Über Nacht durch Kälte|Getrennte Gruppen entwickeln sich auseinander, bis sie sich nicht mehr kreuzen können.
Was zeigen die Darwinfinken auf den Galápagos-Inseln?|Schnabelformen passen zur jeweiligen Nahrung|Alle Finken haben gleiche Schnäbel|Finken können nicht fliegen|Finken stammen von Pinguinen ab|Aus einer Ursprungsart entstanden viele Arten mit verschiedenen Schnäbeln.
#Genetik und Evolution
Woher kommen ganz neue Merkmale in einer Population?|Durch Mutationen|Durch Modifikation|Durch Training|Durch Ernährung|Mutationen verändern Gene. Die Selektion entscheidet, ob sie sich durchsetzen.
Warum erhöht sexuelle Fortpflanzung die Vielfalt?|Gene der Eltern werden neu kombiniert|Alle Kinder sind Klone|Es entstehen keine Mutationen|Nur ein Elternteil gibt Gene weiter|Diese Neukombination heißt Rekombination.
#Selektion
Wie entstehen antibiotikaresistente Bakterien?|Resistente Bakterien überleben und vermehren sich|Bakterien lernen absichtlich Widerstand|Antibiotika machen Bakterien größer|Menschen übertragen Resistenz durch Gene|Das Antibiotikum wirkt als Selektionsfaktor. Darum Antibiotika nur nach Plan nehmen.
#Belege der Evolution
Was ist ein Fossil?|Ein versteinerter Rest oder eine Spur früherer Lebewesen|Ein lebendes Urzeittier|Ein besonders alter Baum|Ein Edelstein|Fossilien zeigen, wie Lebewesen früher aussahen.
Warum ist der Archaeopteryx bekannt?|Er hat Merkmale von Reptilien und Vögeln|Er ist der größte Dinosaurier|Er lebt heute noch|Er war ein Säugetier|Er hatte Federn, aber auch Zähne und einen langen Schwanz – ein Brückentier.
Was sind homologe Organe?|Organe mit gleichem Grundbauplan, z. B. Arm und Walflosse|Organe mit gleicher Funktion, aber anderem Bau|Organe, die nur Pflanzen haben|Organe aus Metall|Gleicher Bauplan zeigt gemeinsame Abstammung.
Welches Beispiel zeigt analoge Organe?|Flügel von Insekt und Vogel|Arm des Menschen und Flügel der Fledermaus|Vorderbein von Pferd und Hund|Hand von Mensch und Schimpanse|Analoge Organe haben gleiche Funktion, aber unterschiedliche Herkunft.
#Evolution des Menschen
Wie sind Mensch und Schimpanse verwandt?|Sie haben gemeinsame Vorfahren|Der Mensch stammt vom heutigen Schimpansen ab|Sie sind gar nicht verwandt|Der Schimpanse stammt vom Menschen ab|Beide entwickelten sich aus einer gemeinsamen Vorfahrenart vor einigen Millionen Jahren.
Auf welchem Kontinent entstand der moderne Mensch (Homo sapiens)?|Afrika|Europa|Asien|Australien|Von Afrika aus verbreitete sich der Mensch über die Welt.
Was ist „Lucy“?|Ein etwa 3 Millionen Jahre altes Vormenschen-Skelett|Ein Neandertaler aus Deutschland|Ein heute lebender Affe|Ein Dinosaurier|Lucy gehört zu Australopithecus afarensis und ging schon aufrecht.
Was weiß man über die Neandertaler?|Sie waren eine ausgestorbene Menschenform|Sie leben heute in Wäldern|Sie waren Affen ohne Werkzeuge|Sie lebten vor den Dinosauriern|Sie starben vor etwa 40.000 Jahren aus. Viele Menschen tragen noch etwas Neandertaler-DNA.
#Biodiversität
Was bedeutet biologische Vielfalt?|Vielfalt der Arten, Gene und Lebensräume|Die Zahl der Zoos|Nur die Zahl der Vogelarten|Die Größe eines Waldes|Biodiversität umfasst drei Ebenen: Gene, Arten und Ökosysteme.
Was ist eine der größten Gefahren für die biologische Vielfalt?|Die Zerstörung von Lebensräumen|Zu viele Naturschutzgebiete|Das Pflanzen von Blumen|Die Arbeit von Biologen|Wenn Wälder, Moore oder Wiesen verschwinden, verlieren Arten ihr Zuhause.
Was ist die Rote Liste?|Ein Verzeichnis gefährdeter Arten|Eine Liste giftiger Pflanzen|Ein Speiseplan für Zootiere|Eine Liste roter Blumen|Sie zeigt, welche Arten besonders geschützt werden müssen.
@10.2 Physik
#Atommodell
Woraus besteht ein Atomkern?|Aus Protonen und Neutronen|Aus Elektronen und Protonen|Nur aus Elektronen|Aus Molekülen|Die Elektronen befinden sich in der Atomhülle.
Welche Ladung hat ein Neutron?|Keine Ladung|Positive Ladung|Negative Ladung|Doppelte Ladung|Neutron kommt von neutral. Protonen sind positiv, Elektronen negativ.
Was zeigte Rutherfords Streuversuch mit Goldfolie?|Das Atom ist fast leer mit winzigem Kern|Atome sind massive Kugeln|Atome haben keinen Kern|Elektronen sind schwerer als Protonen|Fast alle Alphateilchen flogen durch, nur wenige prallten am Kern ab.
Was gibt die Ordnungszahl eines Elements an?|Die Zahl der Protonen im Kern|Die Zahl der Neutronen|Die Masse des Atoms in Gramm|Die Zahl der Moleküle|Die Protonenzahl bestimmt, um welches Element es sich handelt.
#Isotope
Was sind Isotope?|Atome mit gleicher Protonenzahl, aber anderer Neutronenzahl|Atome mit anderer Protonenzahl|Atome ohne Elektronen|Moleküle aus zwei Atomen|Beispiel: C-12 und C-14 sind beide Kohlenstoff.
Kohlenstoff-14 hat 6 Protonen. Wie viele Neutronen hat es?|8|6|14|20|Massenzahl 14 minus 6 Protonen = 8 Neutronen.
#Atommodell
Was hält die Protonen im Kern zusammen, obwohl sie sich abstoßen?|Die starke Kernkraft|Die Schwerkraft|Die Reibung|Der Magnetismus|Die Kernkraft wirkt nur auf sehr kurze Entfernung, ist dort aber sehr stark.
#Strahlung
Woraus besteht Alphastrahlung?|Aus Heliumkernen|Aus Elektronen|Aus Licht|Aus Neutronen|Ein Alphateilchen hat 2 Protonen und 2 Neutronen.
Woraus besteht Beta-minus-Strahlung?|Aus schnellen Elektronen|Aus Heliumkernen|Aus Protonen|Aus Schallwellen|Im Kern wandelt sich ein Neutron in ein Proton und ein Elektron um.
Was ist Gammastrahlung?|Sehr energiereiche elektromagnetische Strahlung|Ein Strom aus Heliumkernen|Ein Strom aus Elektronen|Eine Schallwelle|Gammastrahlung ist wie Licht, aber viel energiereicher.
Womit kann man Alphastrahlung schon abschirmen?|Mit einem Blatt Papier|Nur mit dickem Blei|Gar nicht|Nur mit Beton|Alphastrahlung hat in Luft nur wenige Zentimeter Reichweite.
Womit schirmt man Gammastrahlung am besten ab?|Mit dicken Schichten aus Blei oder Beton|Mit einem Blatt Papier|Mit dünner Plastikfolie|Mit Stoff|Gammastrahlung durchdringt Materie sehr gut.
Mit welchem Gerät misst man ionisierende Strahlung?|Geiger-Müller-Zählrohr|Thermometer|Voltmeter|Barometer|Es knackt bei jedem Teilchen, das es registriert.
#Natürliche Radioaktivität
Welche Quelle trägt in Deutschland viel zur natürlichen Strahlenbelastung bei?|Das radioaktive Gas Radon aus dem Boden|Das Licht von Glühlampen|Handyladekabel|Kühlschränke|Radon kann sich in Kellern sammeln. Lüften hilft.
#Halbwertszeit
Was ist die Halbwertszeit?|Die Zeit, in der die Hälfte der Kerne zerfallen ist|Die Zeit, bis alle Kerne zerfallen sind|Die halbe Lebensdauer eines Menschen|Die Zeit für einen einzigen Zerfall|Nach jeder Halbwertszeit halbiert sich die Zahl der unzerfallenen Kerne.
Iod-131 hat etwa 8 Tage Halbwertszeit. Welcher Anteil ist nach 24 Tagen noch übrig?|Ein Achtel|Ein Drittel|Ein Viertel|Nichts mehr|24 Tage = 3 Halbwertszeiten: 1/2 · 1/2 · 1/2 = 1/8.
Wofür nutzt man Kohlenstoff-14?|Zur Altersbestimmung von Fundstücken|Als Brennstoff im Kraftwerk|Zum Färben von Glas|Zum Messen der Temperatur|C-14 hat etwa 5730 Jahre Halbwertszeit. Daraus kann man das Alter berechnen.
#Radioaktiver Zerfall
Wie ändert sich ein Kern beim Alpha-Zerfall?|Massenzahl minus 4, Ordnungszahl minus 2|Massenzahl plus 4, Ordnungszahl plus 2|Massenzahl gleich, Ordnungszahl plus 1|Gar nicht|Der Kern verliert 2 Protonen und 2 Neutronen.
Wie ändert sich ein Kern beim Beta-minus-Zerfall?|Ordnungszahl plus 1, Massenzahl gleich|Ordnungszahl minus 2, Massenzahl minus 4|Ordnungszahl gleich, Massenzahl plus 1|Ordnungszahl minus 1, Massenzahl minus 1|Ein Neutron wird zum Proton. Die Gesamtzahl der Kernteilchen bleibt gleich.
#Strahlenschutz
In welcher Einheit gibt man die Strahlendosis an, die auf den Menschen wirkt?|Sievert|Becquerel|Watt|Volt|Becquerel misst die Aktivität, also Zerfälle pro Sekunde.
Was gibt die Einheit Becquerel an?|Die Zahl der Zerfälle pro Sekunde|Die Strahlendosis im Körper|Die Temperatur einer Quelle|Die Masse eines Atoms|1 Becquerel = 1 Zerfall pro Sekunde.
Warum ist Abstand ein guter Strahlenschutz?|Die Strahlung nimmt mit der Entfernung stark ab|Strahlung kann nicht durch Luft|Strahlung wird durch Abstand stärker|Abstand verändert die Strahlung gar nicht|Doppelter Abstand bedeutet bei einer punktförmigen Quelle nur noch ein Viertel.
#Kernspaltung
Was passiert bei der Kernspaltung von Uran-235?|Ein Neutron spaltet den Kern in zwei kleinere Kerne|Zwei Kerne verschmelzen zu einem|Der Kern sendet nur Licht aus|Ein Elektron spaltet den Kern|Dabei werden Energie und weitere Neutronen frei.
Was ist eine Kettenreaktion bei der Kernspaltung?|Freie Neutronen spalten immer weitere Kerne|Kerne verbinden sich zu Ketten|Strom fließt durch eine Kette|Eine Reaktion, die sofort stoppt|Im Kraftwerk wird sie kontrolliert, in einer Atombombe nicht.
#Kernkraftwerk
Wozu dienen Steuerstäbe im Kernkraftwerk?|Sie fangen Neutronen ein und regeln die Reaktion|Sie erzeugen den Strom direkt|Sie kühlen das Gebäude|Sie beschleunigen die Neutronen|Fährt man die Stäbe tiefer ein, werden weniger Kerne gespalten.
Wann gingen die letzten Kernkraftwerke in Deutschland vom Netz?|Im April 2023|Im Jahr 2000|Im Jahr 2011|Im Jahr 2030|Am 15. April 2023 wurden die letzten drei Anlagen abgeschaltet, darunter Emsland in Niedersachsen.
#Kernspaltung
Wer entdeckte 1938 die Kernspaltung?|Otto Hahn und Fritz Straßmann|Albert Einstein und Max Planck|Marie und Pierre Curie|Isaac Newton und Robert Hooke|Lise Meitner und Otto Frisch erklärten das Ergebnis physikalisch.
@10.2 Chemie
#Säuren und Basen
Was ist eine Säure nach Brønsted?|Ein Protonendonator|Ein Protonenakzeptor|Ein Elektronenspender|Ein Neutronenfänger|Säuren geben H⁺-Ionen (Protonen) ab.
Was ist eine Base nach Brønsted?|Ein Protonenakzeptor|Ein Protonendonator|Ein Elektronenakzeptor|Ein Metall|Basen nehmen Protonen auf.
Welches Teilchen macht eine wässrige Lösung sauer?|Das Oxonium-Ion H₃O⁺|Das Hydroxid-Ion OH⁻|Das Natrium-Ion Na⁺|Das Chlorid-Ion Cl⁻|Säuren geben Protonen an Wasser ab. So entstehen Oxonium-Ionen.
Welches Teilchen ist typisch für alkalische Lösungen (Laugen)?|Das Hydroxid-Ion OH⁻|Das Oxonium-Ion H₃O⁺|Das Sulfat-Ion SO₄²⁻|Das Proton H⁺|Je mehr OH⁻-Ionen, desto alkalischer die Lösung.
#pH-Wert
Welchen pH-Wert hat eine neutrale Lösung bei 25 °C?|7|0|14|1|Unter 7 ist sauer, über 7 ist alkalisch.
Eine Lösung hat pH 3. Wie ist sie?|Sauer|Neutral|Alkalisch|Salzig neutral|Alle Werte unter 7 sind sauer.
Wie unterscheiden sich Lösungen mit pH 2 und pH 3?|Bei pH 2 gibt es zehnmal mehr Oxonium-Ionen|Bei pH 2 gibt es doppelt so viele Oxonium-Ionen|Bei pH 3 gibt es mehr Oxonium-Ionen|Es gibt keinen Unterschied|Eine pH-Stufe bedeutet den Faktor 10.
#Indikatoren
Welche Farbe zeigt Universalindikator in einer stark alkalischen Lösung?|Blau bis violett|Rot|Gelb|Grün|Rot heißt sauer, Grün neutral, Blau bis Violett alkalisch.
Wie färbt sich Phenolphthalein in einer Lauge?|Pink bis rotviolett|Gelb|Blau|Es bleibt immer farblos|In sauren und neutralen Lösungen ist Phenolphthalein farblos.
#Säuren und Basen
Was ist Salzsäure?|Eine Lösung von Chlorwasserstoff in Wasser|Eine Lösung von Kochsalz in Wasser|Eine Lösung von Natriumhydroxid|Reines Meerwasser|HCl gibt in Wasser Protonen ab: Es entstehen H₃O⁺ und Cl⁻.
#Neutralisation
Was entsteht bei einer Neutralisation?|Ein Salz und Wasser|Nur Sauerstoff|Eine stärkere Säure|Ein Metall|Säure + Lauge → Salz + Wasser.
Was entsteht aus Salzsäure und Natronlauge?|Kochsalzlösung (NaCl) und Wasser|Natriumsulfat und Wasserstoff|Kohlenstoffdioxid und Wasser|Chlorgas und Natrium|HCl + NaOH → NaCl + H₂O.
Welche Teilchen reagieren bei jeder Neutralisation zu Wasser?|Oxonium-Ionen und Hydroxid-Ionen|Natrium-Ionen und Chlorid-Ionen|Elektronen und Neutronen|Sauerstoff und Stickstoff|H₃O⁺ + OH⁻ → 2 H₂O.
Was merkt man, wenn eine Säure und eine Lauge reagieren?|Die Lösung wird wärmer|Die Lösung wird eiskalt|Die Lösung leuchtet|Es passiert gar nichts|Die Neutralisation ist eine exotherme Reaktion.
#Säuren im Alltag
Welche Säure ist im Magensaft enthalten?|Salzsäure|Essigsäure|Schwefelsäure|Zitronensäure|Sie hilft bei der Verdauung und tötet Keime ab.
#Säuren und Basen
Was passiert, wenn Ammoniak (NH₃) als Base reagiert?|Es nimmt ein Proton auf und wird zu NH₄⁺|Es gibt ein Proton ab|Es wird zu Stickstoffgas|Es nimmt ein Elektron auf|Das Ammonium-Ion NH₄⁺ entsteht.
Warum nennt man Wasser einen Ampholyten?|Es kann Protonen abgeben und aufnehmen|Es leitet Strom sehr gut|Es besteht aus Ionen|Es ist immer sauer|Wasser kann als Säure (OH⁻ entsteht) oder als Base (H₃O⁺ entsteht) reagieren.
#Säuren im Alltag
Welche Gase verursachen sauren Regen?|Schwefeldioxid und Stickoxide|Sauerstoff und Helium|Wasserdampf und Argon|Methan und Neon|Sie reagieren mit Wasser in der Luft zu Säuren.
#Redoxreaktionen
Was ist eine Oxidation?|Eine Abgabe von Elektronen|Eine Aufnahme von Elektronen|Eine Aufnahme von Protonen|Eine Abgabe von Neutronen|Merksatz: Oxidation ist Elektronenabgabe.
Was ist eine Reduktion?|Eine Aufnahme von Elektronen|Eine Abgabe von Elektronen|Eine Abgabe von Protonen|Ein Verdampfen|Reduktion ist Elektronenaufnahme.
Warum heißt es Redoxreaktion?|Oxidation und Reduktion laufen gleichzeitig ab|Es entsteht immer etwas Rotes|Es wird immer Sauerstoff frei|Es reagieren nur Metalle|Elektronen, die einer abgibt, nimmt ein anderer auf.
Natrium reagiert mit Chlor zu Natriumchlorid. Was passiert mit dem Natrium?|Es wird oxidiert und gibt ein Elektron ab|Es wird reduziert und nimmt ein Elektron auf|Es nimmt ein Proton auf|Es bleibt unverändert|Na gibt ein Elektron an Cl ab und wird zum Na⁺-Ion.
Was macht ein Oxidationsmittel?|Es nimmt Elektronen auf|Es gibt Elektronen ab|Es gibt Protonen ab|Es verhindert jede Reaktion|Das Oxidationsmittel oxidiert den Partner und wird selbst reduziert.
Ein Eisennagel liegt in Kupfersulfatlösung. Was beobachtet man?|Auf dem Nagel scheidet sich Kupfer ab|Der Nagel wird zu Gold|Es passiert nichts|Die Lösung wird zu Eis|Eisen ist unedler, gibt Elektronen an Kupfer-Ionen ab. Kupfer wird reduziert.
Welcher Vorgang im Alltag ist eine Redoxreaktion?|Das Rosten von Eisen|Das Schmelzen von Eis|Das Lösen von Zucker in Tee|Das Verdunsten von Wasser|Eisen gibt Elektronen an Sauerstoff ab. Schmelzen und Lösen sind keine Redoxreaktionen.
@10.2 Erdkunde
#Globalisierung
Was versteht man unter Globalisierung?|Die weltweite Verflechtung von Wirtschaft, Politik und Kultur|Das Herstellen von Globen|Die Abschottung von Ländern|Das Reisen nur innerhalb Europas|Waren, Geld, Informationen und Menschen bewegen sich weltweit.
Was ist ein Global Player?|Ein Unternehmen, das weltweit tätig ist|Ein Spieler bei der Fußball-WM|Ein kleiner Familienbetrieb|Ein Computerspiel|Beispiele sind große Auto- oder Technikkonzerne.
Warum hat der Container die Globalisierung beschleunigt?|Er machte den Warentransport schnell und billig|Er ersetzte das Internet|Er verbot den Handel|Er machte Schiffe langsamer|Genormte Container lassen sich leicht zwischen Schiff, Zug und Lkw umladen.
Was ist internationale Arbeitsteilung?|Verschiedene Schritte eines Produkts finden in verschiedenen Ländern statt|Alle Arbeit wird in einem Land erledigt|Nur Maschinen arbeiten|Jeder arbeitet nur zu Hause|Ein T-Shirt: Baumwolle aus Indien, genäht in Bangladesch, verkauft in Deutschland.
Warum verlagern Firmen oft Produktion in andere Länder?|Wegen niedrigerer Lohnkosten|Weil es dort kälter ist|Weil sie weniger verkaufen wollen|Weil Transport verboten ist|Niedrige Löhne senken die Kosten, oft aber zulasten der Arbeiter.
Was ist das Ziel des fairen Handels?|Gerechte Preise und Arbeitsbedingungen für Produzenten|Möglichst billige Waren|Höhere Zölle für alle|Weniger Bio-Produkte|Faire Produkte erkennt man an Siegeln, z. B. dem Fairtrade-Siegel.
#Ökonomie und Ökologie
Welche ökologische Folge hat der weltweite Warentransport?|Viele Treibhausgasemissionen|Mehr Regenwald|Saubere Meere|Weniger Energieverbrauch|Schiffe, Flugzeuge und Lkw verbrennen große Mengen Treibstoff.
#Migration
Was ist ein Push-Faktor bei der Migration?|Krieg im Heimatland|Gute Jobs im Zielland|Sicherheit im Zielland|Gute Schulen im Zielland|Push-Faktoren drücken Menschen weg, Pull-Faktoren ziehen sie an.
Was ist ein Pull-Faktor bei der Migration?|Arbeitsplätze im Zielland|Dürre im Heimatland|Verfolgung im Heimatland|Armut im Heimatland|Pull-Faktoren machen ein Zielland anziehend.
Was ist Binnenmigration?|Wanderung innerhalb eines Landes|Wanderung über Kontinente|Urlaub im Ausland|Umzug innerhalb eines Hauses|Zum Beispiel ziehen viele Menschen vom Land in große Städte.
Was bedeutet Landflucht?|Menschen ziehen vom Land in die Städte|Menschen ziehen aus Städten aufs Land|Bauern kaufen mehr Land|Ein Land löst sich auf|Gründe sind oft Arbeit, Bildung und bessere Versorgung in Städten.
Wer gilt nach der Genfer Flüchtlingskonvention als Flüchtling?|Wer wegen Verfolgung aus seinem Land flieht|Wer im Ausland Urlaub macht|Wer für ein Studium umzieht|Wer innerhalb einer Stadt umzieht|Verfolgt etwa wegen Religion, Herkunft oder politischer Meinung.
Was ist mit Brain Drain gemeint?|Gut ausgebildete Menschen wandern aus|Man vergisst in den Ferien viel|Eine Krankheit des Gehirns|Das Austrocknen von Flüssen|Dem Herkunftsland fehlen dann Fachkräfte wie Ärztinnen und Ingenieure.
Was sind Rücküberweisungen von Migranten?|Geld, das sie an Familien im Herkunftsland schicken|Geld, das der Staat zurückfordert|Pfand für Flaschen|Steuern im Zielland|Für viele Länder sind diese Überweisungen eine wichtige Einnahmequelle.
Warum kamen ab den 1950er-Jahren Gastarbeiter nach Westdeutschland?|Wegen des großen Bedarfs an Arbeitskräften|Weil es dort Krieg gab|Für einen Sprachkurs|Wegen eines Sportfestes|Im Wirtschaftswunder fehlten Arbeitskräfte, etwa im VW-Werk Wolfsburg.
#Nachhaltigkeit
Welche drei Dimensionen hat Nachhaltigkeit?|Ökologie, Ökonomie und Soziales|Wasser, Luft und Erde|Bund, Land und Gemeinde|Vergangenheit, Gegenwart und Zukunft|Umwelt, Wirtschaft und Gesellschaft sollen im Gleichgewicht sein.
Aus welchem Bereich stammt der Begriff Nachhaltigkeit ursprünglich?|Aus der Forstwirtschaft|Aus der Raumfahrt|Aus dem Fußball|Aus der Musik|Man sollte nur so viel Holz schlagen, wie nachwächst (Carlowitz, 1713).
Wie viele Nachhaltigkeitsziele hat die Agenda 2030 der Vereinten Nationen?|17|5|10|30|Die 17 Ziele reichen von „keine Armut“ bis „Klimaschutz“.
Was ist nachhaltige Entwicklung laut Brundtland-Bericht von 1987?|Heute leben, ohne künftigen Generationen zu schaden|So viel verbrauchen wie möglich|Nur an die Wirtschaft denken|Alle Fabriken schließen|Unsere Bedürfnisse sollen erfüllt werden, ohne die der Zukunft zu gefährden.
#Verstädterung
Ab wie vielen Einwohnern spricht man meist von einer Megastadt?|Ab 10 Millionen|Ab 100.000|Ab 1 Million|Ab 100 Millionen|Beispiele sind Tokio, Delhi oder Lagos.
Was sind Marginalsiedlungen?|Ärmliche, oft ungeplante Siedlungen am Stadtrand|Luxusviertel in der Innenstadt|Kleine Dörfer in den Alpen|Neue Gewerbegebiete|Sie entstehen, wenn Städte sehr schnell wachsen.
#Globalisierung
Was bedeutet Freihandel?|Handel ohne oder mit wenigen Zöllen|Waren werden verschenkt|Handel nur am Wochenende|Handel nur innerhalb eines Landes|Freihandel soll den Austausch von Waren erleichtern.
Welches Land gilt als Schwellenland?|Brasilien|Deutschland|Norwegen|Japan|Schwellenländer sind auf dem Weg zum Industrieland.
Wofür steht die Abkürzung WTO?|Welthandelsorganisation|Weltgesundheitsorganisation|Welttourismusorganisation|Weltwetterorganisation|Die WTO legt Regeln für den internationalen Handel fest.
@10.2 Geschichte
#Kalter Krieg
Was war der Marshallplan?|Ein Wirtschaftshilfe-Programm der USA für Europa|Ein Militärbündnis der Sowjetunion|Ein Plan zur Teilung Berlins|Ein Fünfjahresplan der DDR|Er half beim Wiederaufbau Westeuropas ab 1948.
#Teilung Deutschlands
Welche Währung wurde 1948 in den Westzonen eingeführt?|Die D-Mark|Der Euro|Die Reichsmark|Der Dollar|Die Währungsreform war ein wichtiger Schritt zum Wirtschaftsaufschwung.
Wie wurde West-Berlin während der Blockade 1948/49 versorgt?|Über eine Luftbrücke|Über einen Tunnel|Mit Schiffen über die Spree|Gar nicht|Flugzeuge der Westalliierten brachten Lebensmittel und Kohle, die „Rosinenbomber“.
Wann wurde die Bundesrepublik Deutschland gegründet?|1949|1945|1961|1990|Am 23. Mai 1949 trat das Grundgesetz in Kraft.
Wann wurde die DDR gegründet?|Am 7. Oktober 1949|Am 8. Mai 1945|Am 13. August 1961|Am 3. Oktober 1990|Wenige Monate nach der Bundesrepublik.
#Bundesrepublik
Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer|Willy Brandt|Helmut Kohl|Ludwig Erhard|Adenauer regierte von 1949 bis 1963.
#DDR
Welche Partei hatte in der DDR die Macht?|Die SED|Die CDU|Die SPD|Die FDP|Die SED (Sozialistische Einheitspartei Deutschlands) bestimmte alles Wichtige.
Was war die Stasi?|Die Geheimpolizei der DDR|Eine Sportmannschaft|Eine Automarke|Ein Radiosender|Das Ministerium für Staatssicherheit überwachte die Bevölkerung.
Was geschah am 17. Juni 1953 in der DDR?|Ein Volksaufstand, der niedergeschlagen wurde|Die Mauer fiel|Die DDR wurde gegründet|Die erste freie Wahl fand statt|Sowjetische Panzer beendeten den Aufstand.
#Teilung Deutschlands
Wann begann der Bau der Berliner Mauer?|Am 13. August 1961|Am 9. November 1989|Am 17. Juni 1953|Am 7. Oktober 1949|Die DDR wollte damit die Flucht in den Westen stoppen.
#Bundesrepublik und DDR
Welche Wirtschaftsordnung hatte die DDR?|Zentrale Planwirtschaft|Soziale Marktwirtschaft|Freie Marktwirtschaft ohne Staat|Tauschhandel|Der Staat legte fest, was produziert wurde und was es kostete.
#Wirtschaftswunder
Wer gilt als Vater des westdeutschen Wirtschaftswunders?|Ludwig Erhard|Erich Honecker|Walter Ulbricht|Helmut Schmidt|Als Wirtschaftsminister setzte er die Soziale Marktwirtschaft durch.
#Kalter Krieg
Welchem Militärbündnis trat die Bundesrepublik 1955 bei?|Der NATO|Dem Warschauer Pakt|Der UNO-Armee|Keinem Bündnis|Die DDR wurde Mitglied im Warschauer Pakt.
Welche Krise brachte die Welt 1962 an den Rand eines Atomkriegs?|Die Kubakrise|Die Ölkrise|Die Berlinkrise 1989|Die Finanzkrise|Die Sowjetunion hatte Raketen auf Kuba stationiert.
#Leben in beiden Staaten
Wofür steht „1968“ in der Bundesrepublik?|Für Proteste der Studentenbewegung|Für den Mauerfall|Für die Gründung der DDR|Für die Fußball-WM im eigenen Land|Junge Menschen protestierten gegen den Vietnamkrieg und für mehr Mitbestimmung.
Was trifft auf Frauen in der DDR zu?|Sehr viele Frauen waren berufstätig|Frauen durften nicht arbeiten|Frauen durften nicht studieren|Frauen durften nicht wählen|Die DDR förderte die Berufstätigkeit, zum Beispiel mit vielen Krippenplätzen.
Welches Auto war typisch für die DDR?|Der Trabant|Der VW Käfer|Der Porsche 911|Der Mercedes-Benz SL|Auf einen Trabi musste man oft über zehn Jahre warten. Der Käfer kam aus Wolfsburg.
#Ostpolitik
Wofür ist der Kniefall von Willy Brandt 1970 in Warschau bekannt?|Als Zeichen der Bitte um Vergebung für NS-Verbrechen|Als Zeichen für den Mauerbau|Als Feier eines Sieges|Als Protest gegen die USA|Er kniete vor dem Denkmal für den Aufstand im Warschauer Ghetto.
#Ende der zweigeteilten Welt
Wofür standen Gorbatschows Begriffe Glasnost und Perestroika?|Offenheit und Umbau|Aufrüstung und Abschottung|Krieg und Frieden|Freiheit und Mauerbau|Seine Reformen ermöglichten Veränderungen im ganzen Ostblock.
Welcher Ruf wurde bei den Montagsdemonstrationen in Leipzig bekannt?|Wir sind das Volk!|Wir wollen Krieg!|Lang lebe die SED!|Baut die Mauer höher!|Die friedlichen Proteste 1989 trugen zum Ende der DDR bei.
Wann fiel die Berliner Mauer?|Am 9. November 1989|Am 3. Oktober 1990|Am 13. August 1961|Am 17. Juni 1953|Nach einer missverständlichen Pressekonferenz öffneten sich die Grenzen.
Wann wurde Deutschland wiedervereinigt?|Am 3. Oktober 1990|Am 9. November 1989|Am 1. Januar 1991|Am 23. Mai 1949|Der 3. Oktober ist seitdem der Tag der Deutschen Einheit.
Welcher Vertrag regelte 1990 die äußeren Fragen der Einheit?|Der Zwei-plus-Vier-Vertrag|Der Versailler Vertrag|Der Marshallplan|Der Vertrag von Maastricht|Die beiden deutschen Staaten und die vier Siegermächte unterzeichneten ihn.
In welchem Jahr löste sich die Sowjetunion auf?|1991|1985|1989|2000|Aus ihr entstanden 15 unabhängige Staaten, darunter Russland und die Ukraine.
@10.2 Politik-Wirtschaft
#EU-Institutionen
Wie oft wird das Europäische Parlament gewählt?|Alle fünf Jahre|Jedes Jahr|Alle vier Jahre|Alle zehn Jahre|Die Bürgerinnen und Bürger der EU wählen es direkt.
In welcher Stadt finden die meisten Plenarsitzungen des Europäischen Parlaments statt?|Straßburg|Paris|Berlin|Rom|Einige Sitzungen und Ausschüsse gibt es auch in Brüssel.
Welche EU-Institution schlägt neue Gesetze vor?|Die Europäische Kommission|Das Europäische Parlament allein|Der Europäische Gerichtshof|Die Europäische Zentralbank|Die Kommission hat das Initiativrecht und gilt als Hüterin der Verträge.
Wer sitzt im Rat der Europäischen Union (Ministerrat)?|Fachminister der Mitgliedstaaten|Gewählte Europaabgeordnete|Die Staatsoberhäupter aller Kontinente|Richter aus allen Ländern|Je nach Thema treffen sich zum Beispiel die Agrar- oder Umweltminister.
Was ist der Europäische Rat?|Das Treffen der Staats- und Regierungschefs|Das Parlament in Straßburg|Das oberste EU-Gericht|Die europäische Bank|Er legt die großen politischen Leitlinien der EU fest.
#Entscheidungsprozess
Wer beschließt im ordentlichen Gesetzgebungsverfahren der EU die Gesetze?|Europäisches Parlament und Rat gemeinsam|Die Kommission allein|Der Europäische Gerichtshof|Nur der deutsche Bundestag|Beide müssen zustimmen, damit ein EU-Gesetz zustande kommt.
#EU-Institutionen
Wo hat der Europäische Gerichtshof seinen Sitz?|In Luxemburg|In Den Haag|In Karlsruhe|In Genf|Er sorgt dafür, dass EU-Recht überall gleich angewendet wird.
Wo hat die Europäische Zentralbank ihren Sitz?|In Frankfurt am Main|In Brüssel|In Paris|In Hannover|Die EZB ist für den Euro und die Preisstabilität zuständig.
#Europäische Union
Wie viele Mitgliedstaaten hat die EU seit dem Brexit?|27|25|28|30|Großbritannien trat am 31. Januar 2020 aus der EU aus.
#Europäische Integration
Was war das wichtigste Motiv für die europäische Einigung nach 1945?|Dauerhafter Frieden in Europa|Gemeinsame Fußballmannschaft|Eine gemeinsame Sprache|Die Abschaffung aller Länder|Nach zwei Weltkriegen sollten frühere Gegner eng zusammenarbeiten.
Womit begann 1951 die europäische Zusammenarbeit?|Mit der Montanunion für Kohle und Stahl|Mit der Einführung des Euro|Mit dem Schengener Abkommen|Mit dem Brexit|Kohle und Stahl waren wichtig für Rüstung. Gemeinsame Kontrolle sollte Kriege verhindern.
Welcher Vertrag gründete 1957 die Europäische Wirtschaftsgemeinschaft (EWG)?|Die Römischen Verträge|Der Vertrag von Maastricht|Der Vertrag von Lissabon|Der Versailler Vertrag|Sechs Staaten, darunter die Bundesrepublik, unterzeichneten sie in Rom.
Mit welchem Vertrag wurde 1992 die Europäische Union gegründet?|Mit dem Vertrag von Maastricht|Mit den Römischen Verträgen|Mit dem Zwei-plus-Vier-Vertrag|Mit dem Élysée-Vertrag|Er trat 1993 in Kraft und bereitete auch den Euro vor.
#Binnenmarkt
Welche vier Freiheiten gelten im EU-Binnenmarkt?|Waren, Personen, Dienstleistungen und Kapital|Rede, Presse, Religion und Kunst|Wasser, Luft, Boden und Energie|Schule, Arbeit, Urlaub und Rente|Sie können sich frei zwischen den Mitgliedstaaten bewegen.
#Euro
Seit wann gibt es den Euro als Bargeld?|Seit 2002|Seit 1990|Seit 1999 als Münzen und Scheine|Seit 2010|1999 wurde er als Buchgeld eingeführt, ab dem 1. Januar 2002 gab es Scheine und Münzen.
#Binnenmarkt
Was ermöglicht das Schengener Abkommen?|Reisen ohne regelmäßige Grenzkontrollen|Eine gemeinsame Armee|Gleiche Steuern in allen Ländern|Eine gemeinsame Sprache|An den Binnengrenzen des Schengenraums gibt es normalerweise keine Kontrollen.
#Entscheidungsprozess
Was besagt das Subsidiaritätsprinzip in der EU?|Die EU handelt nur, wenn Aufgaben auf unterer Ebene nicht gut lösbar sind|Die EU entscheidet immer alles allein|Die Länder dürfen gar nichts mehr regeln|Nur große Staaten haben Stimmrecht|Was Gemeinden oder Länder gut selbst regeln können, sollen sie selbst regeln.
Womit beginnt der Politikzyklus?|Mit einem Problem, das gelöst werden soll|Mit der Bewertung eines Gesetzes|Mit der Wahl des Präsidenten|Mit dem Urteil eines Gerichts|Dann folgen Auseinandersetzung, Entscheidung und Bewertung.
#Europäische Union
Ab welchem Alter durfte man in Deutschland bei der Europawahl 2024 wählen?|Ab 16 Jahren|Ab 14 Jahren|Ab 18 Jahren|Ab 21 Jahren|Für die Europawahl wurde das Wahlalter in Deutschland auf 16 gesenkt.
#Zukunft der EU
Wie heißen die Bedingungen für einen EU-Beitritt?|Kopenhagener Kriterien|Römische Regeln|Pariser Punkte|Berliner Bedingungen|Gefordert sind Demokratie, Rechtsstaat, Marktwirtschaft und Übernahme des EU-Rechts.
Welche war die größte Erweiterung der EU?|2004 mit zehn neuen Staaten|1957 mit sechs Staaten|2020 mit dem Brexit|1990 mit der DDR allein|Unter anderem traten Polen, Tschechien und die baltischen Staaten bei.
#EU in der Welt
Wie reagierte die EU auf den russischen Angriff auf die Ukraine 2022?|Mit Sanktionen gegen Russland|Mit dem Austritt aus der UNO|Mit der Auflösung der EU|Mit dem Verbot aller Reisen innerhalb der EU|Die EU beschloss viele Sanktionspakete und unterstützt die Ukraine.
Welchen Preis bekam die EU im Jahr 2012?|Den Friedensnobelpreis|Den Oscar|Den Grammy|Den Nobelpreis für Physik|Gewürdigt wurde ihr Beitrag zu Frieden und Versöhnung in Europa.
#Entscheidungsprozess
Wie viele Unterschriften braucht eine Europäische Bürgerinitiative?|Eine Million|Tausend|Hunderttausend|Zehn Millionen|Dann muss sich die Kommission mit dem Anliegen befassen.
#EU in der Welt
Wer vertritt die EU in der Außen- und Sicherheitspolitik nach außen?|Der oder die Hohe Vertreter/in für Außen- und Sicherheitspolitik|Der deutsche Außenminister|Der Präsident des EuGH|Die Präsidentin der EZB|Dieses Amt koordiniert die gemeinsame Außenpolitik der Mitgliedstaaten.
`;
