// Alter und Klassenstufe aus dem Geburtstag. Neues Schuljahr ab August. Einschulung mit 6 (Stichtag 30. September).
const Klasse = {
  jahr: (d = new Date()) => d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1,
  alter(geb, d = new Date()) { const [y, m, t] = geb.split('-').map(Number); let a = d.getFullYear() - y; if (d.getMonth() + 1 < m || d.getMonth() + 1 === m && d.getDate() < t) a--; return a; },
  stufe(d = new Date()) { if (S.kl) return klemm(S.kl.k + Klasse.jahr(d) - S.kl.sj, 1, 13); if (S.geb) { const [y, m, t] = S.geb.split('-').map(Number); return klemm(Klasse.jahr(d) - (y + 6 + (m > 9 || m === 9 && t > 30 ? 1 : 0)) + 1, 1, 13); } return S.alter ? klemm(S.alter - 5, 1, 13) : 3; },
  geburtstag(d = new Date()) { if (!S.geb) return false; const [, m, t] = S.geb.split('-').map(Number); return d.getMonth() + 1 === m && d.getDate() === t; },
  // 1. Halbjahr: August bis Januar, 2. Halbjahr: Februar bis Juli (Halbjahreszeugnis Ende Januar)
  halbjahr: (d = new Date()) => d.getMonth() >= 7 || d.getMonth() === 0 ? 1 : 2,
  // Wie weit ist das Halbjahr schon? 0 = gerade angefangen, 1 = vorbei. ANNAHME: Unterricht etwa ab Mitte August bzw. ab 1. Februar, Schluss Mitte Juli
  fortschritt(d = new Date()) { const y = d.getFullYear(), m = d.getMonth(), [a, b] = Klasse.halbjahr(d) === 1 ? [new Date(m ? y : y - 1, 7, 15), new Date(m ? y + 1 : y, 0, 31)] : [new Date(y, 1, 1), new Date(y, 6, 10)]; return klemm((d - a) / (b - a), 0, 1); },
  // Lehrplan-Stand: Klasse 1–10, Halbjahr, Fortschritt im Halbjahr, Schulart. Ab Klasse 11 gilt der ganze Stoff bis Klasse 10.
  // Klasse 1–4 ist immer Grundschul-Stoff, ab Klasse 5 Gymnasial-Stoff (so hat Lars es sich gewünscht).
  // ANNAHME: Realschule, Oberschule, Gesamtschule (IGS/KGS) und andere Schulen bekommen den Gymnasial-Stoff ihrer Klasse,
  // aber bevorzugt die leichteren Fragen und etwas mehr Wiederholung. Ist noch „Grundschule" eingetragen, die Spielerin aber
  // inzwischen in Klasse 5 oder höher, wissen wir die neue Schule nicht und nehmen den normalen Gymnasial-Stoff.
  // Ohne eingetragene Schule wird die Klasse wie bisher aus dem Geburtstag geschätzt.
  stand(d = new Date()) { const ks = Klasse.stufe(d), k = Math.min(ks, 10), h = ks > 10 ? 2 : Klasse.halbjahr(d), art = S.kl?.art || ''; return { ks, k, h, p: ks > 10 ? 1 : Klasse.fortschritt(d), art, leicht: k >= 5 && !!art && art !== 'Gymnasium' && art !== 'Grundschule' }; },
};
// Großer Fragenvorrat und das Gedächtnis dazu: Jede Spielerin sieht erst alles andere, bevor eine Frage wiederkommt.
// Format je Zeile: Frage|richtig|falsch|falsch|falsch|Erklärung
const FRAGEN = {
  klein: `Wie heißt die Mehrzahl von „Baum"?|Bäume|Baume|Bäumer|Baums|Aus au wird äu: der Baum, die Bäume.
Wie heißt die Mehrzahl von „Kind"?|Kinder|Kinds|Kinde|Kindern|Ein Kind, viele Kinder.
Wie heißt die Mehrzahl von „Buch"?|Bücher|Buchs|Buche|Büchern|Aus u wird ü: das Buch, die Bücher.
Wie heißt die Einzahl von „Füße"?|Fuß|Füß|Fuss|Füßer|Ein Fuß, zwei Füße.
Welches Wort ist ein Nomen, also ein Namenwort?|Schule|laufen|schön|schnell|Nomen schreibt man groß: die Schule.
Welches Wort ist ein Verb, also ein Tunwort?|singen|Lied|laut|Stimme|Singen kann man tun.
Welches Wort ist ein Adjektiv, also ein Wiewort?|mutig|Mut|springen|Löwe|Wie ist der Löwe? Mutig.
Was ist das Gegenteil von „laut"?|leise|schnell|hell|groß|Laut und leise sind Gegensätze.
Was ist das Gegenteil von „mutig"?|ängstlich|stark|müde|lustig|Wer mutig ist, traut sich etwas.
Was ist das Gegenteil von „leer"?|voll|leicht|offen|rund|Nach dem Füttern ist der Napf leer, vorher war er voll.
Was reimt sich auf „Katze"?|Tatze|Kater|Maus|Kasten|Katze und Tatze klingen hinten gleich.
Was reimt sich auf „Berg"?|Zwerg|Burg|Tal|Birke|Berg und Zwerg klingen hinten gleich.
Was reimt sich auf „Nase"?|Hase|Nuss|Mund|Nadel|Nase und Hase klingen hinten gleich.
Welches Wort ist richtig geschrieben?|Geburtstag|Geburztag|Geburtstak|Gebuhrtstag|Geburt, dann s, dann Tag.
Welches Wort ist richtig geschrieben: das Tier mit langem Hals?|Giraffe|Girafe|Giraffee|Schiraffe|Giraffe mit einem r und zwei f.
Welches Wort ist richtig geschrieben: das Gegenteil von Nacht?|Tag|Tahg|Taag|Tak|Bei „Tage" hörst du das g deutlich.
Welches Wort ist richtig geschrieben: etwas zum Lesen?|Bibliothek|Bibliotek|Biblioteck|Biebliothek|Bibliothek schreibt man mit th und einfachem i.
Welches Wort ist richtig geschrieben: Du isst es morgens?|Frühstück|Frühstük|Früstück|Früchstück|Früh mit h, Stück mit ck.
Welcher Satz endet mit einem Fragezeichen?|Wo ist Tyson|Tyson schläft|Komm her, Tyson|Tyson ist lieb|Nach einer Frage steht immer ein Fragezeichen.
Wie viele Silben hat das Wort „Schokolade"?|4|3|5|2|Scho-ko-la-de: vier Mal klatschen.
Wie viele Silben hat das Wort „Banane"?|3|2|4|5|Ba-na-ne: drei Mal klatschen.
Welcher Artikel passt: „... Mädchen"?|das|die|der|den|Wörter mit „chen" am Ende haben immer „das".
Wie heißt die Vergangenheit von „ich gehe"?|ich ging|ich gehte|ich gang|ich geh|Heute gehe ich, gestern ging ich.
Wie heißt die Vergangenheit von „ich schwimme"?|ich schwamm|ich schwimmte|ich schwomm|ich schwumm|Heute schwimme ich, gestern schwamm ich.
Wie steigert man „gut"?|gut, besser, am besten|gut, guter, am gutesten|gut, mehr gut, am gutsten|gut, besser, am bessersten|„Gut" ist eine Ausnahme.
Welche Wörter stehen in der Reihenfolge des ABC?|Apfel, Birne, Citrone|Birne, Apfel, Dattel|Dattel, Citrone, Apfel|Citrone, Birne, Apfel|A, B, C: Schau auf den ersten Buchstaben.
Welcher Buchstabe kommt im ABC nach M?|N|L|O|P|L, M, N, O, P.
Wie viele Buchstaben hat das ABC ohne ä, ö, ü und ß?|26|24|28|30|Von A bis Z sind es 26.
Wie heißt das Junge von einem Pferd?|Fohlen|Kalb|Lamm|Küken|Beim Pferd heißt es Fohlen, bei der Kuh Kalb.
Wie heißt das Junge von einem Schaf?|Lamm|Fohlen|Ferkel|Welpe|Das Lamm gehört zum Schaf.
Wie heißt das Junge von einem Hund?|Welpe|Kitz|Kalb|Ferkel|Auch Tyson war mal ein Welpe.
Wie heißt das Junge von einem Reh?|Kitz|Frischling|Lamm|Fohlen|Das Rehkitz hat weiße Punkte auf dem Fell.
Welches Tier ist ein Säugetier?|Delfin|Hai|Forelle|Frosch|Delfine atmen Luft und säugen ihre Jungen.
Welches Tier legt Eier?|Huhn|Katze|Kuh|Pferd|Vögel legen Eier.
Wie viele Beine hat ein Käfer?|6|4|8|10|Käfer sind Insekten. Die haben immer sechs Beine.
Was wird aus einer Raupe?|ein Schmetterling|eine Spinne|eine Schnecke|ein Regenwurm|Die Raupe verpuppt sich, dann schlüpft der Schmetterling.
Was wird aus einer Kaulquappe?|ein Frosch|ein Fisch|eine Ente|eine Schlange|Erst wachsen die Beine, dann verschwindet der Schwanz.
Welches Tier baut Dämme im Fluss?|Biber|Otter|Ente|Dachs|Der Biber fällt mit seinen Zähnen sogar Bäume.
Was machen Bienen aus Nektar?|Honig|Milch|Marmelade|Wachsmalstifte|Für ein Glas Honig fliegen Bienen viele tausend Blüten an.
Welcher Vogel kann nicht fliegen?|Pinguin|Amsel|Storch|Möwe|Dafür schwimmt der Pinguin richtig gut.
Welches ist das größte Tier der Erde?|Blauwal|Elefant|Giraffe|Nashorn|Ein Blauwal kann rund 30 Meter lang werden.
Welches Tier ist das schnellste an Land?|Gepard|Pferd|Hase|Löwe|Auf kurzen Strecken schafft er rund 100 km/h.
Womit atmen Fische?|mit Kiemen|mit der Lunge|mit den Flossen|mit den Schuppen|Die Kiemen holen den Sauerstoff aus dem Wasser.
Welcher Baum hat Nadeln?|Fichte|Eiche|Buche|Ahorn|Eiche, Buche und Ahorn haben Blätter.
Welcher Baum verliert im Winter seine Nadeln?|Lärche|Tanne|Fichte|Kiefer|Die Lärche wird im Herbst goldgelb.
Von welchem Baum kommt die Eichel?|Eiche|Buche|Kastanie|Birke|Eichelhäher und Wildschweine mögen Eicheln.
Was brauchen Pflanzen zum Wachsen?|Licht, Wasser und Luft|Milch und Zucker|nur Dunkelheit|nur Sand|Ohne Licht und Wasser wächst nichts.
Welcher Teil der Pflanze saugt das Wasser auf?|die Wurzel|die Blüte|das Blatt|der Samen|Die Wurzel hält die Pflanze auch fest.
Was ist ein Pfifferling?|ein Pilz|ein Vogel|eine Flöte|ein Fisch|Er ist gelb. Essen nur, wenn Erwachsene ihn genau geprüft haben.
Wie viele Tage hat eine Woche?|7|5|6|10|Montag bis Sonntag.
Wie viele Monate hat ein Jahr?|12|10|11|24|Januar bis Dezember.
Wie viele Tage hat ein normales Jahr?|365|360|356|300|Ein Schaltjahr hat 366 Tage.
Welcher Monat hat am wenigsten Tage?|Februar|Januar|April|November|28 Tage, im Schaltjahr 29.
Welcher Monat kommt nach Juli?|August|Juni|September|Oktober|Juni, Juli, August.
Wie viele Stunden hat ein Tag?|24|12|20|60|24 Stunden, von Mitternacht bis Mitternacht.
Wie viele Sekunden hat eine Minute?|60|100|30|24|60 Sekunden sind eine Minute.
Wo geht die Sonne auf?|im Osten|im Westen|im Norden|im Süden|Im Osten geht sie auf, im Westen geht sie unter.
Was kreist um die Erde?|der Mond|die Sonne|der Mars|die Venus|Einmal herum braucht er rund 27 Tage.
Welcher Himmelskörper ist ein Stern?|die Sonne|der Mond|die Erde|der Mars|Die Sonne ist der Stern, der uns am nächsten ist.
Wie viele Planeten kreisen um unsere Sonne?|8|7|9|12|Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun.
Bei wie viel Grad gefriert Wasser?|0 Grad|10 Grad|100 Grad|37 Grad|Bei 0 Grad wird aus Wasser Eis.
Bei wie viel Grad kocht Wasser?|100 Grad|50 Grad|75 Grad|200 Grad|Auf hohen Bergen kocht es schon etwas früher.
Was passiert mit Wasser, wenn es kocht?|Es wird zu Dampf.|Es wird zu Eis.|Es wird zu Öl.|Es wird schwerer.|Der Dampf steigt nach oben.
Was entsteht, wenn bei Regen die Sonne scheint?|ein Regenbogen|ein Gewitter|Nebel|Schnee|Die Regentropfen zerlegen das Licht in Farben.
Welche Farbe entsteht aus Blau und Gelb?|Grün|Lila|Orange|Braun|Probier es mit dem Malkasten aus.
Welche Farbe entsteht aus Rot und Gelb?|Orange|Grün|Lila|Braun|So wie eine Apfelsine.
Welche Farbe entsteht aus Rot und Blau?|Lila|Grün|Orange|Gelb|Lila nennt man auch Violett.
Welche Form hat drei Ecken?|Dreieck|Quadrat|Kreis|Rechteck|Drei Ecken, drei Seiten.
Wie viele Ecken hat ein Würfel?|8|6|4|12|Acht Ecken, sechs Flächen, zwölf Kanten.
Wie viele Flächen hat ein Würfel?|6|8|4|12|Auf jeder Fläche stehen beim Spielwürfel Punkte von 1 bis 6.
Welcher Körper rollt in alle Richtungen?|Kugel|Würfel|Pyramide|Quader|Eine Kugel hat keine Ecken und keine Kanten.
Welches Sinnesorgan brauchst du zum Riechen?|Nase|Ohr|Auge|Haut|Tysons Nase riecht viel besser als deine.
Welches Organ pumpt das Blut durch den Körper?|das Herz|der Magen|die Lunge|das Gehirn|Beim Rennen schlägt es schneller.
Womit denkst du?|mit dem Gehirn|mit dem Herz|mit dem Bauch|mit den Ohren|Das Gehirn steuert den ganzen Körper.
Wie oft am Tag soll man mindestens Zähne putzen?|2 Mal|1 Mal|gar nicht|10 Mal|Nach dem Frühstück und vor dem Schlafen.
Welche Farbe muss die Ampel haben, damit du gehen darfst?|Grün|Rot|Gelb|Blau|Trotzdem immer nach links und rechts schauen.
Welche Nummer hat die Feuerwehr?|112|110|115|911|112 gilt für Feuerwehr und Rettungsdienst, in ganz Europa.
Welche Nummer hat die Polizei in Deutschland?|110|112|118|911|110 ist die Polizei, 112 die Feuerwehr.
Was gehört auf den Kopf, wenn du Fahrrad fährst?|ein Helm|eine Mütze|ein Hut|Kopfhörer|Der Helm schützt dich bei einem Sturz.
In welche Tonne gehört eine Bananenschale?|Biotonne|Altpapier|Altglas|Gelber Sack|Daraus wird wieder Erde.
In welche Tonne gehört eine alte Zeitung?|Altpapier|Biotonne|Altglas|Restmüll|Aus Altpapier wird neues Papier.
Wie heißt der Fluss in Hannover?|Leine|Isar|Elbe|Rhein|An der Leine liegt auch das Leineschloss.
Wie heißt der große See mitten in Hannover?|Maschsee|Chiemsee|Bodensee|Müritz|Auf dem Maschsee kann man Boot fahren.
Welches Tier ist auf dem Wappen von Niedersachsen?|ein weißes Pferd|ein Löwe|ein Bär|ein Adler|Es heißt Sachsenross.
Welche Farben hat die Flagge von Bayern?|Weiß und Blau|Rot und Weiß|Schwarz und Gelb|Grün und Weiß|Weiß und blau wie der Himmel mit Wolken.
Welche Farben hat die deutsche Flagge?|Schwarz, Rot, Gold|Blau, Weiß, Rot|Schwarz, Weiß, Rot|Grün, Weiß, Rot|Von oben nach unten: Schwarz, Rot, Gold.
Wie heißt die Hauptstadt von Deutschland?|Berlin|München|Hamburg|Bonn|In Berlin steht der Reichstag.
Welches Gebirge liegt ganz im Süden von Deutschland?|die Alpen|der Harz|der Taunus|das Erzgebirge|Durch die Alpen kommt man nach Österreich.
Welches Gebirge liegt in der Nähe von Hannover?|der Harz|die Alpen|der Schwarzwald|die Rhön|Der höchste Berg im Harz ist der Brocken.
Welches Meer liegt im Norden von Niedersachsen?|die Nordsee|die Ostsee|das Mittelmeer|das Schwarze Meer|Dort gibt es Ebbe und Flut.
Wie viele Kontinente gibt es nach der üblichen Zählung?|7|5|10|3|Europa, Asien, Afrika, Nordamerika, Südamerika, Australien, Antarktis.
Auf welchem Kontinent liegt Deutschland?|Europa|Asien|Afrika|Amerika|Deutschland liegt mitten in Europa.
Wo leben Eisbären?|am Nordpol|am Südpol|in Afrika|in den Alpen|Am Südpol leben die Pinguine.
Welches Instrument hat Saiten, die man zupft?|Harfe|Trompete|Flöte|Trommel|Paulinas Harfe hat rote und dunkle Saiten.
Welches Instrument hat schwarze und weiße Tasten?|Klavier|Gitarre|Geige|Triangel|Ein Klavier hat meistens 88 Tasten.
Wie viele Spielerinnen stehen beim Feldhockey pro Team auf dem Platz?|11|7|9|5|Zehn Feldspielerinnen und eine Torhüterin.
Wie viele Meter hat ein Kilometer?|1000|100|10|500|Kilo heißt tausend.
Wie viele Zentimeter hat ein Meter?|100|10|1000|60|Centi heißt ein Hundertstel.
Wie viel Gramm hat ein Kilogramm?|1000|100|500|10|Kilo heißt tausend.
Wie viele Cent sind ein Euro?|100|10|50|1000|Zwei 50-Cent-Münzen sind auch ein Euro.
Was bekommt Tyson zum Trinken?|Wasser|Kakao|Limo|Kaffee|Ein Hund braucht immer frisches Wasser.
Was bedeutet es meistens, wenn ein Hund locker mit dem Schwanz wedelt?|Er freut sich.|Er schläft.|Er hat Hunger.|Er friert.|Schau immer auch auf den Rest vom Hund.
Was machst du, bevor du einen fremden Hund streichelst?|den Besitzer fragen|laut schreien|wegrennen|ihn füttern|Und den Hund erst an der Hand schnuppern lassen.`,
  gross: `Welches Wort ist richtig geschrieben?|Rhythmus|Rythmus|Rhytmus|Rhythmuss|Zwei Mal h: Rhythmus.|5
Welches Wort ist richtig geschrieben: auf jeden Fall so?|standardmäßig|standartmäßig|standardmässig|standartmässig|Der Standard endet mit d.
Welcher Satz ist richtig?|Seit gestern regnet es.|Seid gestern regnet es.|Seit ihr bereit?|Ihr seit zu spät.|„Seit" meint die Zeit, „seid" kommt von „sein".|5
Welcher Satz hat das Komma an der richtigen Stelle?|Ich bleibe, weil es regnet.|Ich bleibe weil, es regnet.|Ich, bleibe weil es regnet.|Ich bleibe weil es, regnet.|Vor „weil" steht ein Komma.|5
Wie viele Fälle hat die deutsche Sprache?|4|3|5|6|Nominativ, Genitiv, Dativ, Akkusativ.|5
In welchem Fall steht „dem Hund" in „Ich helfe dem Hund"?|Dativ|Akkusativ|Genitiv|Nominativ|Wem helfe ich? Das ist der Dativ.|5
In welchem Fall steht „den Ball" in „Sie wirft den Ball"?|Akkusativ|Dativ|Genitiv|Nominativ|Wen oder was wirft sie? Das ist der Akkusativ.|5
Welche Wortart ist „unter"?|Präposition|Adjektiv|Konjunktion|Artikel|Sie sagt, wo etwas ist: unter dem Tisch.
Welche Wortart ist „weil"?|Konjunktion|Präposition|Pronomen|Adverb|Sie verbindet Haupt- und Nebensatz.
Welche Zeitform ist „ich war gelaufen"?|Plusquamperfekt|Perfekt|Präteritum|Futur I|Die Vorvergangenheit: „war" oder „hatte" mit Partizip.|9
Welche Zeitform ist „ich werde laufen"?|Futur I|Präsens|Perfekt|Präteritum|„Werden" mit Infinitiv bildet die Zukunft.
Wie heißt der Konjunktiv II von „ich habe"?|ich hätte|ich habe|ich hatte|ich würde|Ich hätte gern ein Haus in Bayern.|9
Welches Stilmittel ist „Milch macht müde Männer munter"?|Alliteration|Metapher|Ironie|Vergleich|Die Wörter beginnen mit dem gleichen Laut.|9
Welches Stilmittel ist „Das Auto seufzt"?|Personifikation|Vergleich|Alliteration|Reim|Ein Ding tut etwas Menschliches.|9
Welches Stilmittel ist „ein Meer von Blumen"?|Metapher|Vergleich|Alliteration|Frage|Ein Bild ohne das Wort „wie".|9
Was ist ein Synonym?|ein Wort mit gleicher Bedeutung|ein Wort mit Gegenteil|ein Fremdwort|ein Satzzeichen|Zum Beispiel „beginnen" und „anfangen".|5
Wer schrieb „Faust"?|Goethe|Schiller|Kafka|Lessing|Johann Wolfgang von Goethe.|9
Wer schrieb „Wilhelm Tell"?|Schiller|Goethe|Brecht|Heine|Friedrich Schiller, im Jahr 1804.|9
Wer sammelte „Hänsel und Gretel"?|die Brüder Grimm|Wilhelm Busch|Erich Kästner|Astrid Lindgren|Jacob und Wilhelm Grimm. Sie lebten lange in Kassel.|5
Was ist ein Protagonist?|die Hauptfigur|der Erzähler|der Verlag|das Ende|Der Gegenspieler heißt Antagonist.|5
Welches Wort passt: „She ... to school every day."|goes|go|going|gone|Bei he, she, it kommt ein s dazu.|5
Welches Wort passt: „They ... playing hockey now."|are|is|am|be|Present progressive: are und Verb mit ing.|5
Welches Wort passt: „I have lived here ... 2015."|since|for|from|by|„Since" steht bei einem Zeitpunkt, „for" bei einer Dauer.
Welches Wort passt: „We have known Tyson ... three years."|for|since|from|at|„For" steht bei einer Dauer.
Wie steigert man „good"?|good, better, best|good, gooder, goodest|good, more good, most good|good, well, best|Unregelmäßig, genau wie im Deutschen.|5
Was heißt „chef" auf Deutsch?|Koch|Chef|Kellner|Besitzer|Falscher Freund. Der Chef heißt „boss".|5
Was heißt „brave" auf Deutsch?|mutig|brav|böse|müde|Falscher Freund. Brav heißt „well-behaved".|5
Was heißt „gift" auf Deutsch?|Geschenk|Gift|Griff|Gabel|Falscher Freund. Gift heißt „poison".|5
Was heißt „actually" auf Deutsch?|eigentlich|aktuell|aktiv|endlich|Falscher Freund. Aktuell heißt „current".
Welche Form ist richtig: zwei Kinder?|two children|two childs|two childrens|two child|Child, children ist unregelmäßig.|5
Welches Gas macht den größten Teil der Luft aus?|Stickstoff|Sauerstoff|Kohlendioxid|Argon|Rund 78 Prozent. Sauerstoff sind rund 21 Prozent.|9
Welches chemische Zeichen hat Eisen?|Fe|Ei|Es|Ir|Von lateinisch „ferrum".|9
Welches chemische Zeichen hat Gold?|Au|Go|Gd|Ag|Von lateinisch „aurum". Ag ist Silber.|9
Welches chemische Zeichen hat Natrium?|Na|N|Nt|K|N ist Stickstoff, K ist Kalium.|9
Welche Formel hat Kochsalz?|NaCl|H₂O|CO₂|HCl|Natrium und Chlor. HCl ist Salzsäure.|9
Welcher pH-Wert ist neutral?|7|0|1|14|Unter 7 ist sauer, über 7 basisch.|9
Welche Teilchen sitzen im Atomkern?|Protonen und Neutronen|nur Elektronen|Elektronen und Protonen|Moleküle|Die Elektronen sind in der Hülle.|9
Welche Ladung hat ein Elektron?|negativ|positiv|neutral|mal so, mal so|Protonen sind positiv, Neutronen neutral.|9
Wie heißt der Übergang von fest zu flüssig?|Schmelzen|Verdampfen|Erstarren|Kondensieren|Beim Eis passiert das bei 0 Grad.
Wie heißt der Übergang von gasförmig zu flüssig?|Kondensieren|Verdampfen|Schmelzen|Sublimieren|Darum beschlägt ein kaltes Glas.
Welche Einheit hat die Kraft?|Newton|Joule|Watt|Pascal|Ein Kilogramm wiegt auf der Erde rund 10 Newton.|9
Welche Einheit hat die Energie?|Joule|Newton|Volt|Ampere|Auch Kilowattstunden sind ein Maß für Energie.|9
Welche Einheit hat der elektrische Widerstand?|Ohm|Volt|Watt|Ampere|Spannung durch Strom ergibt den Widerstand.|9
Wie rechnet man die elektrische Leistung aus?|Spannung mal Strom|Spannung durch Strom|Strom durch Zeit|Widerstand mal Zeit|Volt mal Ampere ergibt Watt.|9
Was macht ein Wechselrichter bei einer Solaranlage?|aus Gleichstrom Wechselstrom|aus Wind Strom|aus Wasser Dampf|aus Wärme Licht|Im Haus braucht man Wechselstrom. Onkel Lars baut so etwas ein.|9
Was ist schneller?|Licht|Schall|ein Flugzeug|eine Rakete|Darum siehst du den Blitz vor dem Donner.|5
Wie schnell ist Schall in der Luft ungefähr?|340 m pro Sekunde|34 m pro Sekunde|3400 m pro Sekunde|300 000 km pro Sekunde|Drei Sekunden nach dem Blitz: rund ein Kilometer.|9
Warum schwimmt Eis auf Wasser?|Es hat eine kleinere Dichte.|Es ist kälter.|Es ist schwerer.|Es enthält Salz.|Wasser dehnt sich beim Gefrieren aus.|9
Welcher Teil der Pflanzenzelle betreibt Fotosynthese?|Chloroplasten|Zellkern|Vakuole|Zellwand|Darin steckt das grüne Chlorophyll.|9
Welcher Teil der Zelle liefert die Energie?|Mitochondrien|Zellwand|Zellkern|Vakuole|Man nennt sie auch Kraftwerke der Zelle.|9
Was haben Pflanzenzellen, aber Tierzellen nicht?|eine Zellwand|einen Zellkern|eine Zellmembran|Zellplasma|Und außerdem Chloroplasten.|9
Wie viele Herzkammern und Vorhöfe hat das Herz zusammen?|4|2|3|6|Zwei Vorhöfe und zwei Kammern.|5
Welche Blutzellen transportieren den Sauerstoff?|rote Blutkörperchen|weiße Blutkörperchen|Blutplättchen|Nervenzellen|Das Hämoglobin darin bindet den Sauerstoff.|5
Welche Blutzellen bekämpfen Krankheitserreger?|weiße Blutkörperchen|rote Blutkörperchen|Blutplättchen|Muskelzellen|Sie gehören zum Immunsystem.
Wo gelangt Sauerstoff ins Blut?|in den Lungenbläschen|im Magen|in der Leber|im Herz|Davon hast du mehrere hundert Millionen.
Welches Organ stellt Insulin her?|Bauchspeicheldrüse|Leber|Niere|Milz|Insulin senkt den Blutzucker.
Wie viele Chromosomen hat eine normale menschliche Körperzelle?|46|23|48|44|23 Paare, je eine Hälfte von Mutter und Vater.|9
Welches Vitamin bildet die Haut mit Sonnenlicht?|Vitamin D|Vitamin C|Vitamin A|Vitamin K|Es ist wichtig für die Knochen.|5
Was passiert bei Zöliakie?|Gluten schadet dem Dünndarm.|Milch schadet der Lunge.|Zucker schadet der Haut.|Salz schadet dem Magen.|Da hilft nur, Gluten ganz wegzulassen.|5
Wozu gehört der Pilz?|zu einem eigenen Reich|zu den Pflanzen|zu den Tieren|zu den Bakterien|Pilze haben kein Chlorophyll und sind näher mit Tieren verwandt als mit Pflanzen.
Was ist ein Pilz über der Erde eigentlich?|der Fruchtkörper|die Wurzel|das Blatt|der Samen|Das Geflecht im Boden heißt Myzel.
Wann begann der Erste Weltkrieg?|1914|1918|1939|1871|Er dauerte bis 1918.|9
Wann endete der Zweite Weltkrieg in Europa?|1945|1939|1918|1949|Am 8. Mai 1945.|9
Wann wurde die Bundesrepublik Deutschland gegründet?|1949|1945|1961|1990|Am 23. Mai 1949 wurde das Grundgesetz verkündet.|9
Wann wurde die Berliner Mauer gebaut?|1961|1949|1989|1953|Sie stand 28 Jahre lang.|9
Wann ist der Tag der Deutschen Einheit?|3. Oktober|9. November|1. Mai|23. Mai|Seit 1990.|5
In welchem Jahr begann die Französische Revolution?|1789|1689|1815|1848|Am 14. Juli 1789 wurde die Bastille gestürmt.|9
Wer erfand in Europa den Buchdruck mit beweglichen Lettern?|Johannes Gutenberg|Martin Luther|Leonardo da Vinci|Albrecht Dürer|Um 1450 in Mainz.|9
Wann schlug Luther der Überlieferung nach seine Thesen an?|1517|1492|1618|1648|Am 31. Oktober 1517 in Wittenberg.|9
In welchem Jahr kam Kolumbus nach Amerika?|1492|1517|1400|1776|Er suchte eigentlich den Seeweg nach Indien.|9
Welcher Krieg dauerte von 1618 bis 1648?|der Dreißigjährige Krieg|der Siebenjährige Krieg|der Erste Weltkrieg|der Hundertjährige Krieg|Er endete mit dem Westfälischen Frieden.|9
Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer|Willy Brandt|Helmut Kohl|Ludwig Erhard|Von 1949 bis 1963.|9
Wie heißt das Parlament von Deutschland?|Bundestag|Bundesrat|Landtag|Bundesamt|Im Bundesrat sitzen die Vertreter der Länder.|5
Wer wählt den Bundeskanzler oder die Bundeskanzlerin?|der Bundestag|das Volk direkt|der Bundesrat|das Bundesverfassungsgericht|Das Volk wählt den Bundestag, der wählt den Kanzler.|9
Ab welchem Alter darf man den Bundestag wählen?|18|16|21|14|Bei manchen Landtagswahlen geht es schon ab 16.
Was sind die drei Staatsgewalten?|Legislative, Exekutive, Judikative|Bund, Land, Stadt|Polizei, Militär, Presse|Kanzler, König, Kirche|Sie machen Gesetze, führen sie aus und sprechen Recht.|9
Wo steht: „Die Würde des Menschen ist unantastbar"?|im Grundgesetz|in der Bibel|im Schulgesetz|im Strafgesetzbuch|Das ist Artikel 1.|9
Wie heißt der längste Fluss, der durch Hannover fließt?|Leine|Weser|Elbe|Aller|Die Leine fließt in die Aller, die Aller in die Weser.|5
Wie heißt das Bundesland mit den meisten Einwohnern?|Nordrhein-Westfalen|Bayern|Niedersachsen|Hessen|Rund 18 Millionen. Bayern folgt auf Platz zwei.
Welches Bundesland hat die größte Fläche?|Bayern|Niedersachsen|Nordrhein-Westfalen|Brandenburg|Niedersachsen liegt auf Platz zwei.|5
An welchem Fluss liegt München?|Isar|Donau|Main|Inn|Beim Englischen Garten surfen sie sogar auf dem Eisbach.|5
An welchem Fluss liegt Würzburg?|Main|Donau|Isar|Neckar|Der Main fließt in den Rhein.
In welcher Stadt fließen Donau, Inn und Ilz zusammen?|Passau|Regensburg|Ingolstadt|Ulm|Darum heißt Passau auch Dreiflüssestadt.|9
Wie heißt der höchste Berg der Alpen?|Mont Blanc|Zugspitze|Matterhorn|Großglockner|Rund 4800 Meter hoch, zwischen Frankreich und Italien.|5
Wie heißt der höchste Berg der Erde?|Mount Everest|K2|Mont Blanc|Kilimandscharo|Rund 8849 Meter, im Himalaya.|5
Welcher Ozean ist der größte?|Pazifik|Atlantik|Indischer Ozean|Arktischer Ozean|Er bedeckt rund ein Drittel der Erde.|5
Welcher Breitengrad heißt Äquator?|0 Grad|90 Grad|23,5 Grad|180 Grad|Er teilt die Erde in Nord und Süd.|9
Wodurch entstehen die Jahreszeiten?|durch die schräge Erdachse|durch den Mond|durch den Abstand zur Sonne|durch die Wolken|Im Sommer ist unsere Seite der Sonne zugeneigt.|9
Wodurch entstehen Ebbe und Flut hauptsächlich?|durch den Mond|durch den Wind|durch Fische|durch Vulkane|Seine Anziehung bewegt das Wasser.|9
Was misst die Richterskala?|Erdbeben|Wind|Temperatur|Regen|Jede Stufe bedeutet viel stärkere Bodenbewegung.|9
Welcher Planet ist der größte im Sonnensystem?|Jupiter|Saturn|Erde|Neptun|Alle anderen Planeten würden zusammen hineinpassen.|5
Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Erde|Am heißesten ist aber die Venus.|5
In welcher Einheit misst man, wie hoch ein Ton ist?|Hertz|Dezibel|Watt|Lux|Das Kammerton-a hat meist 440 Hertz. Dezibel misst die Lautstärke.|9
Wie viele Halbtöne hat eine Oktave?|12|8|7|10|Alle weißen und schwarzen Tasten von c bis h.|9
Was bedeutet „forte" in der Musik?|laut|leise|schnell|langsam|„Piano" heißt leise.|5
Was bedeutet „allegro" in der Musik?|schnell und munter|sehr langsam|leise|traurig|„Adagio" heißt langsam.
Wer komponierte „Für Elise"?|Beethoven|Mozart|Bach|Haydn|Ludwig van Beethoven, geboren in Bonn.|5
Wer malte die „Mona Lisa"?|Leonardo da Vinci|Michelangelo|Picasso|Vincent van Gogh|Sie hängt im Louvre in Paris.|5
Wie viele Bit hat ein Byte?|8|10|2|16|Damit kann man 256 verschiedene Werte speichern.|5
Was ist ein sicheres Passwort?|ein langes mit verschiedenen Zeichen|dein Geburtsdatum|„123456"|der Name vom Hund|Und für jeden Dienst ein eigenes.|5
Was ist eine Quelle, der du eher vertrauen kannst?|eine mit Autor und Belegen|eine mit vielen Likes|ein Kettenbrief|ein Gerücht|Prüfe immer, wer es geschrieben hat und woher er es weiß.|5
Wie viele Spieler stehen beim Eishockey pro Team normalerweise auf dem Eis?|6|11|5|7|Fünf Feldspieler und ein Torwart.|5`,
  bayern: `Was ist ein „Madl"?|ein Mädchen|eine Medaille|eine Nadel|eine Maus|Der Bua und das Madl.
Was heißt „Servus"?|Hallo oder Tschüss|nur Danke|nur Bitte|Achtung|Man sagt es beim Kommen und beim Gehen.
Was heißt „Vergelt's Gott"?|Danke|Guten Morgen|Tschüss|Verzeihung|Wörtlich: Gott soll es dir belohnen.
Was ist ein „Radi"?|ein Rettich|ein Radio|ein Fahrrad|ein Rad vom Auto|Er wird in dünne Spiralen geschnitten und gesalzen.
Was ist eine „Brezn"?|eine Breze|ein Besen|eine Brille|eine Brücke|In Hannover sagt man eher Brezel.
Was sind „Schwammerl"?|Pilze|Schwämme zum Putzen|Enten|Wolken|Oma würde Schwammerl sammeln gehen.
Was ist ein „Haferl"?|eine große Tasse|ein Haferkeks|ein kleiner Hafen|ein Pferd|Da passt viel Kakao rein.
Was ist ein „Dackerl"?|ein kleiner Dackel|ein Dach|ein Teppich|ein Deckel|Das „erl" am Ende macht alles klein.
Was heißt „gschmackig"?|lecker|hässlich|geschmeidig|glatt|Das sagt man über gutes Essen.
Was heißt „narrisch"?|verrückt|müde|leise|hungrig|Jemand kann sich auch narrisch freuen.
Was heißt „fesch"?|hübsch|frech|frisch|fest|Ein fesches Dirndl ist ein schönes Kleid.
Was ist ein „Maßkrug"?|ein Krug für einen Liter|ein Zollstock|ein Messbecher für Mehl|ein Kochbuch|Eine Maß ist genau ein Liter.
Was ist ein „Stadl"?|eine Scheune|eine Stadt|ein Stuhl|ein Stab|Dort liegt das Heu.
Was ist eine „Alm"?|eine Bergweide|ein Arm|eine Ampel|eine Allee|Im Sommer sind dort die Kühe.
Was ist ein „Almabtrieb"?|die Kühe kommen im Herbst ins Tal|ein Skirennen|ein Gewitter|eine Wanderkarte|Die Kühe werden dafür oft bunt geschmückt.
Was ist ein „Gipfelkreuz"?|ein Kreuz oben auf dem Berg|eine Straßenkreuzung|ein Kreuzworträtsel|ein Verband|Dort macht man ein Foto und Brotzeit.
Was ist ein „Maibaum"?|ein geschmückter Stamm im Dorf|ein Obstbaum|ein Weihnachtsbaum|eine Kletterpflanze|Er wird am 1. Mai aufgestellt. Andere Dörfer versuchen ihn zu klauen.
Was trägt man zur „Tracht"?|Dirndl oder Lederhose|Badeanzug|Skianzug|Schlafanzug|Auf Festen sieht man sie besonders oft.
Was ist ein „Gamsbart"?|ein Schmuck am Hut|ein Spitzbart|ein Pinsel|ein Moos|Er besteht aus Haaren von der Gams.
Was ist eine „Gams"?|eine Gämse|eine Gans|ein Gast|eine Gasse|Sie klettert sicher über steile Felsen.
Was ist ein „Knödel"?|eine Kugel aus Kartoffeln oder Semmeln|ein Knoten im Haar|ein Kissen|ein Knopf|Kartoffelknödel gibt es auch glutenfrei.
Was ist „Obazda"?|eine Creme aus Käse|ein Obstsalat|ein Tanz|ein Opa|Mit Camembert, Butter und Paprika.
Was ist ein „Kaiserschmarrn"?|ein zerrupfter Pfannkuchen|eine Krone|ein Witz vom Kaiser|eine Suppe|Dazu gibt es Apfelmus oder Zwetschgen.
Was heißt „Schmarrn" noch?|Unsinn|Butter|Schmalz|Schnee|„So ein Schmarrn!" heißt: So ein Quatsch!
Was heißt „I mog di"?|Ich mag dich|Ich melde mich|Ich muss dich holen|Ich male dich|Das hört jeder gern.
Was heißt „Wos is los?"|Was ist los?|Wer ist blond?|Wo ist das Los?|Was kostet das?|Aus a wird im Bayerischen oft o.
Was heißt „dahoam"?|zu Hause|im Himmel|im Wald|morgen|Bald seid ihr in Bayern dahoam.
Was heißt „Geh weida!" meistens?|Komm schon!|Bleib stehen!|Gute Nacht!|Guten Appetit!|Es kann auch heißen: Das glaube ich nicht!
Was heißt „heuer"?|dieses Jahr|heute|teuer|gestern|Heuer ziehen wir um!
Was ist ein „Spezi"?|ein guter Freund oder Cola mit Orange|ein Gewürz|ein Spaten|ein Werkzeug|Mit einem Spezi trinkt man ein Spezi.`,
  // Englisch: Gruppe je Zeile, falsche Antworten kommen aus derselben Gruppe
  woerter: {
    klein: `cat Katze,horse Pferd,bird Vogel,fish Fisch,cow Kuh,pig Schwein,sheep Schaf,duck Ente,rabbit Kaninchen,bear Bär,frog Frosch,bee Biene
red rot,blue blau,green grün,black schwarz,white weiß,brown braun,pink rosa,grey grau
apple Apfel,bread Brot,milk Milch,water Wasser,cheese Käse,egg Ei,cake Kuchen,potato Kartoffel,carrot Möhre,strawberry Erdbeere
school Schule,book Buch,pencil Bleistift,teacher Lehrerin,chair Stuhl,window Fenster,door Tür,bag Tasche,ruler Lineal,scissors Schere
head Kopf,hand Hand,foot Fuß,nose Nase,eye Auge,ear Ohr,mouth Mund,hair Haare,arm Arm,tooth Zahn
sun Sonne,rain Regen,snow Schnee,wind Wind,cloud Wolke,moon Mond,star Stern,tree Baum,flower Blume,river Fluss
mother Mutter,father Vater,sister Schwester,brother Bruder,uncle Onkel,aunt Tante,grandma Oma,grandpa Opa,friend Freund
Monday Montag,Tuesday Dienstag,Wednesday Mittwoch,Thursday Donnerstag,Friday Freitag,Saturday Samstag,Sunday Sonntag
run rennen,swim schwimmen,jump springen,sing singen,sleep schlafen,eat essen,drink trinken,read lesen,write schreiben,play spielen,laugh lachen,cook kochen
big groß,small klein,fast schnell,slow langsam,happy glücklich,sad traurig,tired müde,hungry hungrig,cold kalt,hot heiß,old alt,new neu
one eins,two zwei,three drei,four vier,five fünf,seven sieben,eight acht,eleven elf,twelve zwölf,twenty zwanzig`,
    gross: `environment Umwelt,pollution Verschmutzung,energy Energie,climate Klima,forest Wald,weather Wetter,earthquake Erdbeben,drought Dürre
journey Reise,luggage Gepäck,departure Abfahrt,arrival Ankunft,ticket Fahrkarte,border Grenze,neighbour Nachbar,village Dorf
science Wissenschaft,experiment Versuch,knowledge Wissen,result Ergebnis,question Frage,solution Lösung,research Forschung,discovery Entdeckung
patient geduldig,honest ehrlich,lazy faul,proud stolz,jealous eifersüchtig,shy schüchtern,polite höflich,curious neugierig,reliable zuverlässig
to improve verbessern,to decide entscheiden,to explain erklären,to remember sich erinnern,to forget vergessen,to avoid vermeiden,to compare vergleichen,to suggest vorschlagen,to borrow ausleihen
although obwohl,because weil,however jedoch,therefore deshalb,instead stattdessen,until bis,during während,without ohne
government Regierung,law Gesetz,election Wahl,freedom Freiheit,society Gesellschaft,citizen Bürger,war Krieg,peace Frieden
stomach Magen,knee Knie,shoulder Schulter,skin Haut,bone Knochen,blood Blut,brain Gehirn,throat Hals,heart Herz
goal Tor,opponent Gegner,team Mannschaft,competition Wettbewerb,winner Sieger,referee Schiedsrichter,draw Unentschieden
always immer,never nie,sometimes manchmal,often oft,rarely selten,already schon,soon bald,again wieder`,
  },
  verben: 'go went gone gehen,write wrote written schreiben,see saw seen sehen,eat ate eaten essen,take took taken nehmen,give gave given geben,speak spoke spoken sprechen,break broke broken zerbrechen,drive drove driven fahren,know knew known wissen,swim swam swum schwimmen,sing sang sung singen,begin began begun beginnen,drink drank drunk trinken,fly flew flown fliegen,buy bought bought kaufen,bring brought brought bringen,think thought thought denken,teach taught taught unterrichten,catch caught caught fangen,find found found finden,tell told told erzählen,make made made machen,leave left left verlassen,sleep slept slept schlafen,feel felt felt fühlen,meet met met treffen,win won won gewinnen,run ran run rennen,come came come kommen,forget forgot forgotten vergessen,choose chose chosen wählen,steal stole stolen stehlen,throw threw thrown werfen,wear wore worn tragen',
  laender: 'Niedersachsen Hannover,Bayern München,Hessen Wiesbaden,Sachsen Dresden,Thüringen Erfurt,Brandenburg Potsdam,Sachsen-Anhalt Magdeburg,Saarland Saarbrücken,Schleswig-Holstein Kiel,Mecklenburg-Vorpommern Schwerin,Rheinland-Pfalz Mainz,Baden-Württemberg Stuttgart,Nordrhein-Westfalen Düsseldorf',
  europa: 'Frankreich Paris,Italien Rom,Spanien Madrid,Portugal Lissabon,Österreich Wien,Polen Warschau,Tschechien Prag,Dänemark Kopenhagen,Schweden Stockholm,Norwegen Oslo,Finnland Helsinki,Griechenland Athen,Ungarn Budapest,Irland Dublin,Belgien Brüssel,Kroatien Zagreb,Großbritannien London,Rumänien Bukarest,Bulgarien Sofia,Slowakei Bratislava,Slowenien Ljubljana,Estland Tallinn,Lettland Riga,Litauen Vilnius,Island Reykjavik',
};
// ---------- Gedächtnis ----------
const Merk = (() => {
  const kurz = t => { let h = 5381; for (const c of String(t)) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); }, MAX = 1500;
  const liste = () => { if (S.gesehen.some(t => /[^0-9a-z]/.test(t))) S.gesehen = S.gesehen.map(t => /[^0-9a-z]/.test(t) ? kurz(t) : t); return S.gesehen; };
  const key = q => Array.isArray(q) ? kurz(q[0] + '|' + q[1]) : kurz(q);
  // Platz im Gedächtnis: -1 = noch nie gesehen, sonst je kleiner, desto länger her. Alte Spielstände kennen nur den Fragetext.
  const orte = () => { const m = new Map(liste().map((k, i) => [k, i])); return q => m.get(key(q)) ?? (Array.isArray(q) ? m.get(kurz(q[0])) : undefined) ?? -1; };
  const kennt = q => orte()(q) >= 0, merke = q => { const k = key(q); S.gesehen = liste().filter(x => x !== k).slice(1 - MAX); S.gesehen.push(k); speichern(); };
  // n Einträge: erst alles Ungesehene gemischt, danach das, was am längsten her ist. Nie zweimal derselbe Fragetext.
  const frisch = (l, n) => { const ort = orte(), al = l.map(x => [ort(x), x]), neu = misch(al.filter(a => a[0] < 0)), alt = al.filter(a => a[0] >= 0).sort((a, b) => a[0] - b[0]), da = new Set(), r = []; for (const [, x] of [...neu, ...alt]) { const t = Array.isArray(x) ? x[0] : x; if (r.length >= n) break; if (da.has(t)) continue; da.add(t); r.push(x); } return r; };
  // Nur was noch nie dran war oder mehr als min Einträge her ist. So kommt keine Frage nach wenigen Runden schon wieder.
  const genug = (l, min) => { const ort = orte(), n = liste().length; return l.filter(q => { const o = ort(q); return o < 0 || n - o > min; }); };
  return { kennt, merke, frisch, genug };
})();
// ---------- Vorrat aufbauen ----------
{
  const teile = (t, vor = '') => t.trim().split('\n').map(z => { const a = z.split('|'); if (a.length > 6) a.min = +a.splice(6)[0]; a[0] = vor + a[0]; return a; });
  for (const k of ['klein', 'gross']) WISSEN[k].push(...teile(FRAGEN[k])); WISSEN.bayern.push(...teile(FRAGEN.bayern, 'Bayerisch-Kurs: '));
  // Lehrplan aus lehrplan.js: jede Frage weiß Klasse (k), Halbjahr (h), Fach, Thema, ihre Stelle im Halbjahr (r: 0 = Anfang, 1 = Ende)
  // und ob sie zu den leichteren ihres Fachs gehört (die kürzere Hälfte plus ein bisschen: kurze Frage, kurze Antworten).
  WISSEN.lehrplan = [];
  // lehrplan.js wird erst nach dem Menü nachgeladen (siehe lehrplanLaden). Bis dahin ist die Liste leer, dann kommen die normalen Fragen.
  WISSEN.lehrplanLesen = () => { if (WISSEN.lehrplan.length || typeof LEHRPLAN === 'undefined') return;
    let k, h, fach, thema, b = []; const zu = () => { const n = b.length, lang = q => q.slice(0, 5).join('').length, rang = [...b].sort((x, y) => lang(x) - lang(y)); b.forEach((q, i) => { q.r = n > 1 ? i / (n - 1) : 0; }); rang.forEach((q, i) => { q.leicht = i < Math.ceil(n * .6); }); b = []; };
    for (const z of LEHRPLAN.trim().split('\n')) {
      if (z[0] === '@') { zu(); const m = /^@(\d+)\.(\d) (.+)$/.exec(z); k = +m[1]; h = +m[2]; fach = m[3]; thema = ''; }
      else if (z[0] === '#') thema = z.slice(1);
      else { const a = z.split('|'); Object.assign(a, { k, h, fach, thema }); b.push(a); WISSEN.lehrplan.push(a); }
    }
    zu();
  };
  WISSEN.lehrplanLesen();
  // Nachladen (gleicher Ordner, relativer Pfad). Klappt es nicht (z. B. ohne Netz), bleibt es bei den normalen Fragen; ein späterer Aufruf versucht es neu.
  let lpLaedt = null;
  WISSEN.lehrplanLaden = () => lpLaedt ||= new Promise(ok => { if (typeof LEHRPLAN !== 'undefined') { WISSEN.lehrplanLesen(); return ok(true); } const e = document.createElement('script'); e.src = 'lehrplan.js'; e.onload = () => { WISSEN.lehrplanLesen(); ok(true); }; e.onerror = () => { e.remove(); lpLaedt = null; ok(false); }; document.head.append(e); });
  // Vorrat kann sich auf drei falsche Antworten aus derselben Gruppe verlassen
  const aus = (l, x) => misch(l.filter(y => y !== x)).slice(0, 3), paar = t => t.split(',').map(p => { const i = p.lastIndexOf(' '), to = p.startsWith('to ') ? p.indexOf(' ', 3) : p.indexOf(' '); return [p.slice(0, to), p.slice(to + 1), i]; });
  WISSEN.englisch = gross => { const l = []; for (const z of FRAGEN.woerter[gross ? 'gross' : 'klein'].split('\n')) { const P = paar(z.trim()), E = P.map(p => p[0]), D = P.map(p => p[1]); for (const [e, d] of P) l.push([`Was heißt „${e}" auf Deutsch?`, d, ...aus(D, d), `${e} heißt ${d}.`], [`Was heißt „${d}" auf Englisch?`, e, ...aus(E, e), `${d} heißt ${e}.`]); }
    if (gross) { const V = FRAGEN.verben.split(',').map(v => v.split(' ')); for (const [i, p, pp, d] of V) { const reg = i + (i.endsWith('e') ? 'd' : 'ed'); l.push([`Wie heißt das „simple past" von „to ${i}" (${d})?`, p, ...[...new Set([pp, reg, i, i + 's'])].filter(x => x !== p).slice(0, 3), `${i}, ${p}, ${pp}.`]); if (pp !== p && pp !== i) l.push([`Wie heißt die dritte Form (past participle) von „to ${i}" (${d})?`, pp, ...[p, reg, i], `${i}, ${p}, ${pp}.`]); } } return l; };
  WISSEN.erdkunde = gross => { const l = [], L = FRAGEN.laender.split(',').map(x => x.split(' ')), E = FRAGEN.europa.split(',').map(x => x.split(' ')); for (const [a, b] of L) if (b !== 'Hannover' && b !== 'München') l.push([`Wie heißt die Landeshauptstadt ${a === 'Saarland' ? 'vom' : 'von'} ${a}?`, b, ...aus(L.map(x => x[1]), b), `${b} liegt ${a === 'Saarland' ? 'im' : 'in'} ${a}.`], [`In welchem Bundesland liegt ${b}?`, a, ...aus(L.map(x => x[0]), a), `${b} ist dort die Landeshauptstadt.`]); for (const [a, b] of gross ? E : E.slice(0, 12)) { const der = a === 'Slowakei'; l.push([`Wie heißt die Hauptstadt von ${der ? 'der ' : ''}${a}?`, b, ...aus(E.map(x => x[1]), b), `${b} ist die Hauptstadt von ${der ? 'der ' : ''}${a}.`]); if (gross) l.push([`Zu welchem Land gehört die Hauptstadt ${b}?`, a, ...aus(E.map(x => x[0]), a), `${b} ist die Hauptstadt von ${der ? 'der ' : ''}${a}.`]); } return l; };
  // ---------- Rechnen: viele Aufgabenarten, jede mit eigenen Zahlen ----------
  const z = (a, b) => Math.floor(zuf(a, b + 1)), de = x => String(Math.round(x * 100) / 100).replace('.', ',').replace('-', '−'), hoch = n => [...String(n)].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
  const f = (q, r, w, e, ein = '') => { const s = new Set(); for (const x of [...w, r + 1, r + 2, r + 10, r + 3]) if (de(x) !== de(r) && (x > 0 || r <= 0)) s.add(de(x)); return [q, de(r) + ein, ...[...s].slice(0, 3).map(x => x + ein), e]; }, uhr = m => `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')} Uhr`, ggt = (a, b) => b ? ggt(b, a % b) : a, br = (a, b) => { const g = ggt(a, b); return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; };
  const KL = [
    () => { const a = z(3, 9), b = z(3, 10); return f(`Wie viel ist ${a * b} : ${b}?`, a, [a + 1, a - 1, a + 2], `Denn ${a} · ${b} = ${a * b}.`); },
    () => { const a = z(3, 9), b = z(3, 9); return f(`Welche Zahl fehlt: ${a} · ? = ${a * b}`, b, [b + 1, b - 1, b + 2], `${a} · ${b} = ${a * b}.`); },
    () => { const s = z(2, 40), d = z(3, 12); return f(`Wie geht die Reihe weiter: ${s}, ${s + d}, ${s + 2 * d}, ${s + 3 * d}, ?`, s + 4 * d, [s + 4 * d + 1, s + 5 * d, s + 4 * d - 2], `Es kommen immer ${d} dazu.`); },
    () => { const s = z(60, 99), d = z(3, 11); return f(`Wie geht die Reihe weiter: ${s}, ${s - d}, ${s - 2 * d}, ${s - 3 * d}, ?`, s - 4 * d, [s - 4 * d + 1, s - 5 * d, s - 4 * d - 1], `Es werden immer ${d} weniger.`); },
    () => { const m = z(8, 18) * 60 + z(0, 11) * 5, d = z(2, 11) * 5; return [`Es ist ${uhr(m)}. Wie spät ist es in ${d} Minuten?`, uhr(m + d), uhr(m + d + 10), uhr(m + d - 5), uhr(m + d + 60), `${uhr(m)} plus ${d} Minuten sind ${uhr(m + d)}.`]; },
    () => { const p = z(3, 18), g = p < 10 ? eins([10, 20]) : 20, w = eins(['Ein Ball', 'Ein Buch', 'Ein Hundespielzeug', 'Eine Schwimmbrille', 'Ein Pilzkorb', 'Ein Kuchen']); return f(`${w} kostet ${p} €. Du zahlst mit ${g} €. Wie viel bekommst du zurück?`, g - p, [g - p + 1, g - p + 2, g - p - 1], `${g} − ${p} = ${g - p}.`, ' €'); },
    () => { const m = z(2, 9); return f(`Wie viele Zentimeter sind ${m} Meter?`, m * 100, [m * 10, m * 1000, m * 100 + 10], `Ein Meter hat 100 Zentimeter.`, ' cm'); },
    () => { const m = z(2, 9), k = eins([0, 500]); return f(`Wie viel Gramm sind ${k ? m + ',5' : m} Kilogramm?`, m * 1000 + k, [m * 100 + k, m * 1000 + k + 100, m * 1000 + k - 500], `Ein Kilogramm hat 1000 Gramm.`, ' g'); },
    () => { const a = z(12, 49); return f(`Wie viel ist das Doppelte von ${a}?`, 2 * a, [2 * a + 2, 2 * a - 2, 2 * a + 10], `${a} + ${a} = ${2 * a}.`); },
    () => { const a = z(12, 49); return f(`Wie viel ist die Hälfte von ${2 * a}?`, a, [a + 1, a - 1, a + 5], `${a} + ${a} = ${2 * a}.`); },
    () => { const x = z(11, 98); if (x % 10 === 0) return KL[10](); const r = Math.round(x / 10) * 10; return f(`Runde ${x} auf den nächsten Zehner.`, r, [r + 10, r - 10, r + 5], `Bis 4 rundet man ab, ab 5 rundet man auf.`); },
    () => { const k = z(3, 8), n = z(4, 9), [a, b, c] = eins([['Tüten', 'Leckerlis', 'in jeder'], ['Kisten', 'Bälle', 'in jeder'], ['Körbe', 'Pilze', 'in jedem'], ['Schachteln', 'Stifte', 'in jeder'], ['Regale', 'Bücher', 'in jedem']]); return f(`${k} ${a}, ${c} sind ${n} ${b}. Wie viele ${b} sind das zusammen?`, k * n, [k * n + n, k + n, k * n - k], `${k} · ${n} = ${k * n}.`); },
    () => { const n = eins([2, 3, 4, 5, 6]), j = z(3, 9), [a] = [eins(['Kekse', 'Murmeln', 'Erdbeeren', 'Sticker', 'Nüsse'])]; return f(`${n} Kinder teilen sich ${n * j} ${a} gerecht. Wie viele bekommt jedes Kind?`, j, [j + 1, j - 1, j + n], `${n * j} : ${n} = ${j}.`); },
    () => { const a = z(3, 12), b = z(2, 9); return f(`Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie lang ist der ganze Rand?`, 2 * (a + b), [a + b, a * b, 2 * (a + b) + 2], `${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}.`, ' cm'); },
    () => { const a = z(120, 480), b = z(110, 480); return f(`Wie viel ist ${a} + ${b}?`, a + b, [a + b + 10, a + b - 10, a + b + 100], `Erst die Hunderter, dann die Zehner, dann die Einer.`); },
    () => { const a = z(400, 900), b = z(110, 380); return f(`Wie viel ist ${a} − ${b}?`, a - b, [a - b + 10, a - b - 10, a - b + 100], `Probe: ${a - b} + ${b} = ${a}.`); },
    () => { const g = 2 * z(6, 49); return [`Welche Zahl ist gerade: ${g - 1}, ${g}, ${g + 3} oder ${g + 5}?`, String(g), String(g - 1), String(g + 3), String(g + 5), 'Gerade Zahlen enden auf 0, 2, 4, 6 oder 8.']; },
    () => { const a = z(6, 16), d = z(2, 6); return f(`${eins(['Mia', 'Leni', 'Emma', 'Clara', 'Lotte'])} ist ${a} Jahre alt. Wie alt war sie vor ${d} Jahren?`, a - d, [a + d, a - d + 1, a - d - 1], `${a} − ${d} = ${a - d}.`); },
  ];
  const GR = [
    () => { const b = z(2, 5), e = z(2, b === 2 ? 8 : b === 3 ? 4 : 3), r = b ** e; return f(`Wie viel ist ${b}${hoch(e)}?`, r, [b * e, r + b, b ** (e - 1)], `${Array(e).fill(b).join(' · ')} = ${r}.`); },
    () => { const a = z(4, 20); return f(`Wie groß ist die Wurzel aus ${a * a}?`, a, [a + 1, a - 1, a * a / 2], `${a} · ${a} = ${a * a}.`); },
    () => { const g = eins([20, 40, 50, 60, 80, 120, 150, 200, 250]), p = eins([10, 20, 25, 30, 40, 50]); return f(`Eine Jacke kostet ${g} €. Es gibt ${p} % Rabatt. Was kostet sie dann?`, g * (100 - p) / 100, [g * p / 100, g - p, g * (100 - p) / 100 + 5], `${p} % von ${g} € sind ${de(g * p / 100)} €. Die zieht man ab.`, ' €'); },
    () => { const a = z(25, 90), b = z(25, 80); return f(`Ein Dreieck hat die Winkel ${a}° und ${b}°. Wie groß ist der dritte?`, 180 - a - b, [a + b, 190 - a - b, 170 - a - b], `Alle drei Winkel sind zusammen 180°.`, '°'); },
    () => { const a = z(2, 12) * 2, h = z(3, 11); return f(`Ein Dreieck hat die Grundseite ${a} cm und die Höhe ${h} cm. Wie groß ist die Fläche?`, a * h / 2, [a * h, a + h, a * h / 2 + h], `Grundseite mal Höhe durch 2: ${de(a * h / 2)} cm².`, ' cm²'); },
    () => { const v = eins([40, 50, 60, 80, 90, 100, 120]), t = eins([1.5, 2, 2.5, 3, 4]); return f(`Der Umzugswagen fährt ${de(t)} Stunden mit ${v} km/h. Wie weit kommt er?`, v * t, [v * t + 20, v + t * 10, v * t - v / 2], `Weg ist Geschwindigkeit mal Zeit: ${v} · ${de(t)}.`, ' km'); },
    () => { const b = eins([2, 3, 4, 5, 6]), d = eins([3, 4, 5, 6, 8, 10].filter(x => x !== b)), r = br(b + d, b * d), w = [...new Set([br(2, b + d), br(1, b * d), br(1, b + d), br(b + d + 1, b * d)])].filter(x => x !== r).slice(0, 3); return [`Wie viel ist 1/${b} + 1/${d}?`, r, ...w, `Erst auf den gleichen Nenner bringen, dann die Zähler addieren.`]; },
    () => { const a = z(2, 9), b = z(2, 9), m = z(5, 11), c = 3 * m - a - b; return c < 1 ? GR[7]() : f(`Wie groß ist der Durchschnitt von ${a}, ${b} und ${c}?`, m, [m + 1, m - 1, 3 * m], `Alles zusammen ist ${3 * m}, geteilt durch 3.`); },
    () => { const a = z(3, 15), b = a + z(2, 14); return f(`Wie viel ist ${a} − ${b}?`, a - b, [b - a, a - b - 1, a - b + 1], `Unter null wird es negativ.`); },
    () => { const a = z(3, 9), b = z(3, 9); return f(`Wie viel ist (−${a}) · (−${b})?`, a * b, [-a * b, a + b, a * b + a], `Minus mal minus ergibt plus.`); },
    () => { const a = z(2, 8), b = z(1, 9), x = z(2, 9); return f(`Welchen Wert hat ${a} · (x + ${b}) für x = ${x}?`, a * (x + b), [a * x + b, a + x + b, a * (x + b) + a], `Erst die Klammer: ${x + b}. Dann mal ${a}.`); },
    () => { const n = eins([10, 20, 25, 50]), r = z(1, n - 1), p = r / n * 100; return f(`In einem Beutel sind ${n} Kugeln, ${r} davon rot. Wie wahrscheinlich ziehst du Rot?`, p, [r, 100 - p, p + 5], `${r} von ${n} sind ${de(p)} %.`, ' %'); },
    () => { const a = z(2, 9), b = z(2, 8), c = z(2, 6); return f(`Ein Karton ist ${a} dm lang, ${b} dm breit und ${c} dm hoch. Wie viel Liter passen hinein?`, a * b * c, [a + b + c, a * b, a * b * c + b], `Länge mal Breite mal Höhe. Ein dm³ ist ein Liter.`, ' Liter'); },
    () => { const [a, b, c] = eins([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25]]); return f(`Ein rechtwinkliges Dreieck hat die kurzen Seiten ${a} cm und ${b} cm. Wie lang ist die längste?`, c, [a + b, c + 1, c - 1], `Satz des Pythagoras: ${a}² + ${b}² = ${c * c}.`, ' cm'); },
    () => { const k = eins([100, 200, 400, 500, 800, 1000]), p = eins([2, 3, 4, 5]); return f(`Du legst ${k} € für ein Jahr zu ${p} % Zinsen an. Wie viel Zinsen bekommst du?`, k * p / 100, [k * p / 10, k * p / 100 + 5, k + p], `${p} % von ${k} € sind ${de(k * p / 100)} €.`, ' €'); },
    () => { const a = z(3, 9), b = z(2, 8), x = z(2, 9), c = a * x - b; return f(`Löse: ${a}x − ${b} = ${c}. Wie groß ist x?`, x, [x + 1, x - 1, x + 2], `Erst ${b} addieren, dann durch ${a} teilen.`); },
    () => { const a = eins([1.5, 2.5, 3.5, 4.5, 0.5]), b = z(4, 16); return f(`Wie viel ist ${de(a)} · ${b}?`, a * b, [a * b + 1, a * b - .5, a * b * 10], `${de(a)} · ${b} = ${de(a * b)}.`); },
    () => { const n = z(2, 8), p = eins([1.2, 1.5, 2.4, 2.5, 3.2]), m = n + z(1, 4); return f(`${n} Brezen kosten ${de(n * p)} €. Was kosten ${m} Brezen?`, m * p, [m * p + p, n * p + m - n, m * p - .5], `Eine Breze kostet ${de(p)} €. Mal ${m} sind das ${de(m * p)} €.`, ' €'); },
  ];
  const arten = gross => [...(gross ? GR : KL), () => WISSEN.mathe(gross), () => WISSEN.mathe(gross)];
  WISSEN.rechnen = gross => eins(arten(gross))();
  // ---------- Lehrstoff passend zur echten Schule ----------
  // VORLAUF: So weit dürfen Fragen im laufenden Halbjahr dem Kalender vorauslaufen (Lehrer sind verschieden schnell).
  // ANNAHME: Die Themen stehen in lehrplan.js in Unterrichtsreihenfolge. Im August ist also erst das erste Drittel dran, ab etwa April bzw. November alles.
  // WIEDER: Geplante Fragen sollen mindestens so viele Fragen her sein (50 Stunden). Ist der aktuelle Stoff durch, kommt solange mehr Wiederholung dran.
  // ABSTAND: Nur wenn gar nichts anderes mehr geht, darf eine Frage früher wiederkommen, aber nie vor 48 Fragen (6 Stunden).
  WISSEN.VORLAUF = .3; WISSEN.WIEDER = 400; WISSEN.ABSTAND = 48;
  const platz = q => (q.k - 1) * 2 + q.h - 1;
  WISSEN.lehrstoff = (d = new Date()) => {
    const st = Klasse.stand(d), hier = (st.k - 1) * 2 + st.h - 1, jetzt = [], nah = [], fern = [];
    for (const q of WISSEN.lehrplan) { const i = platz(q); if (i > hier) continue; if (i < hier) (i >= hier - 2 ? nah : fern).push(q); else if (q.r <= st.p + WISSEN.VORLAUF) jetzt.push(q); }
    return { st, jetzt, nah, fern };
  };
  // Allgemeinwissen aus dem alten Vorrat. Englisch, Erdkunde und Rechenaufgaben erst ab Klasse 3 (Englisch beginnt in Niedersachsen in Klasse 3).
  const allgemein = ks => { const gross = ks >= 5, W = gross ? [...WISSEN.gross.filter(q => (q.min || 7) <= ks), ...(ks < 7 ? WISSEN.klein : [])] : WISSEN.klein; return [...W, ...WISSEN.bayern, ...(ks >= 3 ? [...WISSEN.englisch(ks >= 6), ...WISSEN.erdkunde(gross)] : [])]; };
  // Eine ganze Schulstunde: acht Fragen. Überwiegend Stoff aus dem aktuellen Halbjahr, dazu Wiederholung aus früheren Halbjahren
  // und Klassen und ein bisschen Allgemeinwissen. Nie Stoff, der in der Schule erst noch kommt.
  // Der erste Wert wird nicht gebraucht (alte Aufrufe übergeben dort „gross"), der zweite ist das Datum (für Tests).
  WISSEN.stunde = (_, d = new Date()) => {
    const { st, jetzt, nah, fern } = WISSEN.lehrstoff(d), ks = Klasse.stufe(d), l = [], WI = WISSEN.WIEDER;
    const frei = (p, a) => Merk.genug(p.filter(q => !l.some(x => x[0] === q[0])), a), dazu = (p, n, a = WI) => { if (n > 0) l.push(...Merk.frisch(frei(p, a), n)); };
    // 1. aktueller Stoff: 5 Fragen, bei leichterer Schulart 4 (zuerst die leichteren)
    const nJ = st.leicht ? 4 : 5; if (st.leicht) dazu(jetzt.filter(q => q.leicht), nJ); dazu(jetzt, nJ - l.length);
    // 2. Wiederholung: 1–2 Fragen, bei leichterer Schulart 2–3. Meist aus dem letzten Schuljahr, manchmal von ganz früher
    const nW = (st.leicht ? 2 : 1) + (Math.random() < .5); for (let i = 0; i < nW; i++) { const a = Math.random() < .65 ? [nah, fern] : [fern, nah], n = l.length; if (st.leicht) dazu(a[0].filter(q => q.leicht), 1); if (l.length === n) dazu(a[0], 1); if (l.length === n) dazu(a[1], 1); }
    // 3. Allgemeinwissen (mindestens eine Frage), manchmal eine frisch ausgedachte Rechenaufgabe (ab Klasse 3)
    const allg = allgemein(ks), nA = 8 - nJ - nW, n0 = l.length;
    if (ks >= 3 && Math.random() < .35) for (let v = 0; v < 80; v++) { const q = WISSEN.rechnen(ks >= 7); if (!l.some(x => x[0] === q[0]) && !Merk.kennt(q)) { l.push(q); break; } }
    dazu(allg, nA - (l.length - n0));
    // Rest auffüllen (wenn der aktuelle Stoff schon durch ist): erst lange nicht Gesehenes, dann mit Mindestabstand, zuletzt das, was am längsten her ist
    for (const a of [WI, WISSEN.ABSTAND]) { dazu([...nah, ...fern], 8 - l.length, a); dazu(jetzt, 8 - l.length, a); dazu(allg, 8 - l.length, a); }
    if (l.length < 8) l.push(...Merk.frisch([...jetzt, ...nah, ...fern, ...allg].filter(q => !l.some(x => x[0] === q[0])), 8 - l.length));
    return misch(l);
  };
  // Futterwaage: nie zweimal hintereinander dieselbe Art, Aufgaben merken
  WISSEN.futterneu = (gross, arten) => { let a; for (let v = 0; v < 200; v++) { a = WISSEN.futter(gross); const k = a[0].replace(/[\d,]+/g, '#'); if (v < 160 && (arten.includes(k) || (v < 120 && Merk.kennt(a[0])))) continue; arten.push(k); if (arten.length > 3) arten.shift(); break; } Merk.merke(a[0]); return a; };
}
