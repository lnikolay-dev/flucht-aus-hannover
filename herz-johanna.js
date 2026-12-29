// Johannas Herz-Spiele (Auftrag 03): Zauberspiegel, Wann entschuldige ich mich?, Schloss des Mutes, Rucksack der Sorgen, Fehlerwerkstatt.
// Keine Punkte, keine Strafen, kein Vergleich, alles freiwillig. Texte nutzen S.name, damit auch Paulina mitspielen kann.
// Freie Antworten (Spiegel, Mutbuch) liegen nur in einem eigenen Speicher auf diesem Gerät, nicht im Spielstand S,
// weil der Spielstand als Sicherung ins Netz geht. In Herz.daten stehen nur Zähler und Fortschritt.
const HerzJohanna = (() => {
  const T = THREE, { M, bx, cy, sp, to, cp, la } = K, v3 = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI;
  const kn = (x, t, k = 'hell', z = '') => `<button class="knopf ${k} ${z}" data-g="${x}">${t}</button>`;
  // Pult zeigen und die Kamera so verschieben, dass die Szene über dem Pult frei bleibt
  const zeig = (h, g) => { Spiel.gui.innerHTML = h; if (g) messe(g, Spiel.gui.querySelector('.pult')); };
  // Hochformat: Pult unten, Kamera rückt nach oben. Querformat: Pult rechts, die Szene rückt nach links.
  const messe = (g, p) => { if (!p) return; const W = Spiel.host.clientWidth || 1, H = Spiel.host.clientHeight || 1; g.quer = p.offsetWidth < W * .7; g.uZ = g.quer ? .05 : klemm(p.offsetHeight / H + .025, .12, .62); };
  const fenster = (g, o) => { if (!g.quer) return { ...o, oben: .12, unten: g.u }; const asp = (Spiel.host.clientWidth || 1) / (Spiel.host.clientHeight || 1), breit = Math.max(o.w, o.h / .83 * asp); return { ...o, auf: [o.auf[0] + breit * .24, o.auf[1], o.auf[2]], oben: .2, unten: .05 }; };
  const datum = t => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
  const schwester = () => S.wer === 'paulina' ? 'Johanna' : 'Paulina';
  const sanft = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  const federn = x => { x = klemm(x, 0, 1); return 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2); };
  // Der Begleiter ist bei beiden Mädchen Tyson (begleiter.js). Variablenname g.loewe stammt noch aus der Zeit mit dem Löwen.
  const begleiter = () => { try { return typeof Begleiter !== 'undefined' && Begleiter.figur ? Begleiter.figur(S.wer) : null; } catch { return null; } };
  const posiere = (f, art, t) => { try { f?.userData?.pose?.(art, t); } catch {} };

  // ---------- Privater Speicher nur auf diesem Gerät ----------
  const PK = k => `${SPK}hj-${S.wer}-${k}`;
  const privat = {
    lies(k) { try { return JSON.parse(localStorage.getItem(PK(k)) || '[]'); } catch { return []; } },
    dazu(k, e) { const l = privat.lies(k); l.push(e); while (l.length > 500) l.shift(); try { localStorage.setItem(PK(k), JSON.stringify(l)); } catch {} },
  };
  // Reihum (Vielfalt): erst kommt alles Ungesehene gemischt dran, dann beginnt eine neue Runde. Die zuletzt gezeigten
  // kommen am Anfang der neuen Runde nicht gleich wieder (Abstand bis 3). Gemerkt je Spielerin in Herz.daten(id)[schl].
  // nur: erlaubte Nummern (z. B. nur die großen Sorgen). Nummern bleiben gültig, solange Listen nur hinten wachsen.
  function reihum(id, liste, n = 1, schl = 'weg', nur) {
    const d = Herz.daten(id), alle = nur || liste.map((_, i) => i), ab = Math.min(3, Math.floor(alle.length / 2)), w = Array.isArray(d[schl]) ? d[schl] : (d[schl] = []);
    const frei = misch(alle.filter(i => !w.includes(i)));
    if (frei.length >= n) { const alt = (d[schl + 'Alt'] || []).filter(i => alle.includes(i)), neu = w.filter(i => alle.includes(i)).length, lieber = frei.filter(i => !alt.includes(i)); return (neu < (d[schl + 'Bis'] || ab) ? [...lieber, ...frei.filter(i => alt.includes(i))] : frei).slice(0, n); }
    // Neue Runde: Reste der alten Runde zuerst, die zuletzt gezeigten bleiben noch eine Weile hinten
    const alt = [...w.filter(i => alle.includes(i)).slice(-ab), ...frei]; d[schl] = w.filter(i => !alle.includes(i)); d[schl + 'Alt'] = alt; d[schl + 'Bis'] = n + ab;
    const ort = new Map(w.map((x, k) => [x, k])), rest = misch(alle.filter(i => !alt.includes(i))); if (frei.length) rest.sort((a, b) => (ort.get(a) ?? -1) - (ort.get(b) ?? -1)); /* Reste auffüllen mit dem, was am längsten her ist */
    return [...frei, ...rest, ...misch(alt.filter(i => !frei.includes(i)))].slice(0, n);
  }
  const gesehen = (id, i, schl = 'weg') => { const d = Herz.daten(id); (Array.isArray(d[schl]) ? d[schl] : (d[schl] = [])).push(i); if (d[schl].length > 300) d[schl].shift(); speichern(); };
  // Ein Satz aus einer Liste, ohne Wiederholung bis alle einmal dran waren
  const zieh = (id, schl, liste) => { const [i] = reihum(id, liste, 1, schl); gesehen(id, i, schl); return liste[i]; };

  // ---------- Licht, Glanz und Schilder ----------
  function licht(g, f, farbe) { g.licht = []; const c = farbe && new T.Color(farbe); Spiel.sc.traverse(o => { if (o.isLight) { g.licht.push([o, o.intensity, o.color.clone()]); o.intensity *= f; if (c) o.color.lerp(c, .45); } }); }
  const lichtZurueck = g => { for (const [o, i, c] of g.licht || []) { o.intensity = i; o.color.copy(c); } g.licht = null; };
  let HALO; const halo = () => HALO ||= K.tex(64, 64, c => { const r = c.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.22, 'rgba(255,244,210,.6)'); r.addColorStop(1, 'rgba(255,225,160,0)'); c.fillStyle = r; c.fillRect(0, 0, 64, 64); });
  const schein = (farbe = '#fff1b8', s = .5, o = 1) => { const m = new T.Sprite(new T.SpriteMaterial({ map: halo(), color: farbe, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: o, fog: false })); m.scale.set(s, s, 1); return m; };
  let SG; const sternGeo = () => SG ||= (() => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .45 : 1, a = PI / 2 + i * PI / 5; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); const e = new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: true, bevelSize: .14, bevelThickness: .14, bevelSegments: 2 }); e.center(); return e; })();
  const herzForm = (s = 1) => { const h = new T.Shape(); h.moveTo(0, -.9 * s); h.bezierCurveTo(-.2 * s, -.65 * s, -1 * s, -.2 * s, -1 * s, .3 * s); h.bezierCurveTo(-1 * s, .85 * s, -.3 * s, 1 * s, 0, .55 * s); h.bezierCurveTo(.3 * s, 1 * s, 1 * s, .85 * s, 1 * s, .3 * s); h.bezierCurveTo(1 * s, -.2 * s, .2 * s, -.65 * s, 0, -.9 * s); return h; };
  const herz3d = (g, farbe, s, p, r = [0, 0, 0], e = .5) => { const ge = new T.ExtrudeGeometry(herzForm(1), { depth: .35, bevelEnabled: true, bevelSize: .15, bevelThickness: .15, bevelSegments: 3 }); ge.center(); ge.userData.own = true; const m = K.put(g, ge, M(farbe, { e: farbe, emissiveIntensity: e, roughness: .3 }), p, r); m.scale.setScalar(s); return m; };
  function schild(zeilen, o = {}) {
    const w = o.w || 512, h = o.h || 256;
    return K.tex(w, h, c => {
      c.fillStyle = o.bg || '#7a4c28'; const r = 26; c.beginPath(); c.moveTo(r, 0); c.arcTo(w, 0, w, h, r); c.arcTo(w, h, 0, h, r); c.arcTo(0, h, 0, 0, r); c.arcTo(0, 0, w, 0, r); c.fill();
      if (!o.bg) { c.strokeStyle = '#5a3418'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(0, 20 + i * h / 9); c.bezierCurveTo(w * .3, 26 + i * h / 9, w * .6, 14 + i * h / 9, w, 22 + i * h / 9); c.stroke(); } c.strokeStyle = '#f0c46a'; c.lineWidth = 8; c.strokeRect(14, 14, w - 28, h - 28); }
      c.fillStyle = o.fg || '#fff6dc'; c.textAlign = 'center'; c.textBaseline = 'middle'; const fs = o.fs || 46; c.font = `${fs}px "Lilita One","Trebuchet MS",sans-serif`;
      zeilen.forEach((z, i) => c.fillText(z, w / 2, h / 2 + (i - (zeilen.length - 1) / 2) * fs * 1.15));
    });
  }
  const tafel = (g, zeilen, b, h, p, o = {}) => { const m = new T.Mesh(new T.PlaneGeometry(b, h), new T.MeshStandardMaterial({ map: schild(zeilen, o), roughness: .7 })); m.geometry.userData.own = true; m.position.set(...p); if (o.r) m.rotation.set(...o.r); g.add(m); return m; };

  // Mutaufgaben fürs echte Leben (03.3): erst die zehn aus dem Auftrag, dann eigene
  const MUT = ['Sage heute einmal deine eigene Meinung.', 'Entscheide selbst, welches Spiel du spielen möchtest.', 'Sage freundlich Nein, wenn du etwas nicht möchtest.', 'Erzähle jemandem, was du besonders gut kannst.', 'Bitte jemanden um Hilfe.', 'Probiere etwas Neues aus.', 'Sage laut einen eigenen Wunsch.', 'Triff selbst eine Entscheidung.', 'Erzähle jemandem, worauf du stolz bist.', 'Sage jemandem, wenn dich etwas stört.',
    'Sage jemandem, was du an dir magst.', 'Melde dich einmal im Unterricht, auch wenn du dir nicht ganz sicher bist.', 'Sage „Danke“ statt „Entschuldigung“, wenn dir jemand hilft.', 'Frage selbst im Laden oder beim Bäcker nach etwas.', 'Nimm dir Zeit für etwas, das nur dir Spaß macht.', 'Sage, was du dir zum Abendessen wünschst.', 'Lass einen kleinen Fehler einfach stehen und sage dir: Das ist okay.', 'Nimm ein Lob an und sage nur „Danke!“', 'Frag jemanden etwas, das du schon lange wissen wolltest.', 'Sage „Ich brauche eine Pause“, wenn du eine brauchst.', 'Schlage deiner Familie einen Ausflug vor, der dir gefällt.', 'Erzähle beim Essen von etwas, das dir heute gut gelungen ist.',
    // Vielfalt: weitere Mutaufgaben (klein bis mittel)
    'Frag im Unterricht nach, wenn du etwas nicht verstanden hast.', 'Sag einer Freundin, was du dir zum Spielen wünschst.', 'Ruf selbst bei Oma oder Opa an und erzähl etwas.', 'Bestell dein Eis oder dein Getränk heute selbst.', 'Zeig jemandem ein Bild oder etwas, das du gemacht hast.', 'Sag „Stopp“, wenn dir ein Spiel zu wild wird.', 'Probier ein Essen, das du noch nicht kennst. Ein kleiner Bissen reicht.', 'Sprich ein Kind an, mit dem du noch nie gespielt hast.', 'Sag deine Meinung, auch wenn die anderen etwas anderes denken.', 'Sag jemandem, dass du ihn magst.', 'Bitte um eine Pause, wenn dir etwas zu viel wird.',
    'Frag eine Erwachsene nach der Uhrzeit oder nach dem Weg.', 'Mach heute etwas zum ersten Mal, auch wenn es nur etwas Kleines ist.', 'Sag „Das möchte ich nicht“, wenn dich jemand drängelt.', 'Erzähl von etwas, das nicht so gut lief, und was du dann gemacht hast.', 'Lies jemandem etwas laut vor.', 'Sag „Das weiß ich nicht“, wenn du etwas nicht weißt. Das ist mutig.', 'Lade jemanden zum Mitspielen ein.', 'Sag einem Erwachsenen, wenn dich etwas beschäftigt.', 'Such dir heute ganz allein aus, was du anziehst, und bleib dabei.', 'Mach jemandem ein ehrliches Kompliment.', 'Sag Tyson laut fünf Dinge, die du an dir magst.'];

  // ========== 03.1 Der magische Spiegel ==========
  const FRAGEN = `Was findest du heute toll an dir?|Mein Lachen|Dass ich lieb war|Meine Ideen
Was kannst du besonders gut?|Schwimmen|Malen|Zuhören
Worauf bist du heute stolz?|Dass ich mich getraut habe|Auf etwas in der Schule|Dass ich geholfen habe
Was macht dich zu einer tollen Schwester?|Ich teile gern|Ich tröste|Wir lachen zusammen
Wann warst du zuletzt mutig?|Heute|In der Schule|Beim Schwimmen
Was magst du besonders an dir?|Meine Fantasie|Mein Herz|Meine Ideen
Was hast du geschafft, obwohl es schwierig war?|Eine schwere Aufgabe|Etwas ganz Neues|Ich habe nicht aufgegeben
Was macht dich einzigartig?|Meine Ideen|Mein Lachen|Wie ich die Welt sehe
Was hast du heute Neues gelernt?|Etwas in der Schule|Etwas über Tiere|Etwas über mich
Was macht dich glücklich?|Meine Familie|Tyson|Musik
Was würdest du deiner besten Freundin sagen, wenn sie traurig wäre?|Ich bin für dich da|Du bist toll|Komm, wir machen was Schönes
Welchen Wunsch hast du heute?|Zeit zum Spielen|Einen Ausflug|Etwas Leckeres
Was möchtest du gerne einmal ausprobieren?|Reiten|Klettern|Ein neues Instrument
Was hast du heute gut gemacht?|Ich war hilfsbereit|Ich war konzentriert|Ich habe etwas geschafft
Welche drei Eigenschaften magst du an dir?|Mutig, lustig, klug|Lieb, kreativ, stark|Ehrlich, fröhlich, neugierig
Wofür möchtest du dir heute selbst Danke sagen?|Dass ich durchgehalten habe|Dass ich nett zu mir war|Für eine Pause
Was hat dich heute zum Lachen gebracht?|Ein Witz|Tyson|Meine Schwester
Wobei vergisst du die Zeit?|Beim Malen|Beim Lesen|Beim Spielen
Was würdest du gern einmal ganz allein entscheiden?|Das Abendessen|Den Ausflug|Den Film am Abend
Was tut dir gut, wenn du müde bist?|Kuscheln|Musik hören|Ein Buch
Welches Lob hat dich zuletzt gefreut?|Von Mama|Aus der Schule|Von einer Freundin
Was kannst du heute besser als letztes Jahr?|Lesen|Schwimmen|Rechnen
Was ist dein Lieblingsort?|Mein Zimmer|Draußen in der Natur|Das Schwimmbad
Was möchtest du einmal werden?|Tierärztin|Künstlerin|Forscherin
Wem hast du heute eine Freude gemacht?|Mama|Meiner Schwester|Einer Freundin
Was ist deine Superkraft?|Zuhören|Ideen haben|Trösten
Was magst du an deinem Lachen?|Dass es ansteckt|Dass es laut ist|Dass es zu mir gehört
Was wünschst du dir von anderen?|Dass sie zuhören|Mehr Zeit mit mir|Dass sie ehrlich sind
Wann hast du zuletzt Nein gesagt, obwohl es schwer war?|Heute|Vor ein paar Tagen|Noch nie, aber bald
Was brauchst du gerade?|Eine Umarmung|Ruhe|Bewegung
Was würdest du einem kleinen Hund sagen, der sich nichts zutraut?|Du schaffst das|Probier es einfach|Ich glaube an dich
Welche Idee von dir war richtig gut?|Ein Spiel|Ein Geschenk|Eine Lösung
Was macht dir Mut?|Meine Familie|Ein Lieblingslied|Tief durchatmen
Was kann dein Körper Tolles?|Schnell schwimmen|Weit springen|Fest umarmen
Was hast du aus einem Fehler gelernt?|Langsamer machen|Nachfragen hilft|Fehler sind okay
Worauf freust du dich?|Auf die Ferien|Aufs Wochenende|Auf das Baby
Was ist deine Meinung zu deinem Lieblingsbuch?|Es ist spannend|Es ist lustig|Ich mag die Heldin
Was hast du heute nur für dich gemacht?|Gespielt|Gemalt|Ausgeruht
Wenn du ein Tier wärst, welches wärst du?|Ein Löwe|Ein Delfin|Ein Vogel
Was sagst du dir, wenn etwas nicht klappt?|Ich versuche es nochmal|Das ist okay|Fehler gehören dazu
Wer ist für dich da, wenn es dir nicht gut geht?|Mama|Meine Familie|Eine Freundin
Was ist das Netteste, was du heute zu dir sagen kannst?|Ich bin gut so|Ich mag mich|Ich bin stark
Welche Farbe hat deine Laune heute?|Sonnengelb|Himmelblau|Ein bisschen grau
Was hast du dich heute getraut zu sagen?|Meine Meinung|Einen Wunsch|Nein
Was macht einen richtig schönen Tag für dich aus?|Zeit mit Freunden|Draußen sein|Nichts müssen
Wofür hat dich heute jemand gebraucht?|Zum Helfen|Zum Zuhören|Zum Lachen
Was würdest du einer Freundin sagen, die einen Fehler gemacht hat?|Das passiert jedem|Ich mag dich trotzdem|Wir schaffen das zusammen
Was würdest du einer Freundin sagen, die sich nicht traut?|Du kannst das|Ich komme mit|Fang ganz klein an
Ich bin stolz auf mich, weil …|ich etwas geübt habe|ich ehrlich war|ich nett zu jemandem war
Ich mag an mir, dass …|ich gut zuhöre|ich lustig bin|ich nicht aufgebe
Ich habe mich schon einmal getraut, …|etwas zu fragen|Nein zu sagen|etwas Neues zu essen
Wenn du eine Heldin wärst, welche Kraft hättest du?|Fliegen|Mit Tieren reden|Gute Laune zaubern
Wenn du eine Farbe wärst, welche wärst du?|Sonnengelb|Meerblau|Erdbeerrot
Wenn du ein Wetter wärst, welches wärst du?|Sonnenschein|Ein Regenbogen|Ein warmer Sommerregen
Was kannst du, das Tyson nicht kann?|Lesen|Fahrrad fahren|Hüpfekästchen spielen
Was machst du gern langsam und gründlich?|Malen|Basteln|Aufgaben lösen
Bei wem fühlst du dich ganz wie du selbst?|Bei Mama|Bei meiner Schwester|Bei meiner Freundin
Was ist ein kleiner Wunsch für morgen?|Ausschlafen|Draußen spielen|Mein Lieblingsessen
Welcher Moment heute war ruhig und schön?|Am Morgen|Nach der Schule|Gerade jetzt
Was würdest du gern können, einfach weil es Spaß macht?|Tanzen|Zeichnen|Singen
Was hilft dir, wenn du aufgeregt bist?|Tief atmen|Jemandem davon erzählen|An etwas Schönes denken
Was machst du, wenn jemand traurig ist?|Ich frage, was los ist|Ich bleibe da|Ich bringe ihn zum Lachen
Welche Frage würdest du gern einmal stellen?|Wie funktionieren Sterne?|Wie war Mama als Kind?|Warum schnarcht Tyson?
Was war heute leichter als gedacht?|Eine Aufgabe|Ein Gespräch|Das Aufstehen
Was ist dein liebstes Geräusch?|Regen am Fenster|Lachen|Tyson beim Schnarchen
Was hast du dir heute selbst erlaubt?|Eine Pause|Einen Fehler|Nein zu sagen
Worin bist du eine richtig gute Freundin?|Ich halte zu anderen|Ich verrate keine Geheimnisse|Ich habe gute Ideen
Was machst du, wenn etwas beim ersten Mal schiefgeht?|Nochmal probieren|Um Hilfe bitten|Kurz Pause machen
Welche Entscheidung hast du heute selbst getroffen?|Was ich anziehe|Was ich spiele|Was ich esse
Was würdest du deinem jüngeren Ich sagen?|Du bist gut, wie du bist|Hab keine Angst|Es wird alles gut
Welche schöne Eigenschaft hast du von deiner Familie?|Das Lachen|Die Neugier|Die Hilfsbereitschaft
Wo kannst du am besten nachdenken?|In meinem Bett|Am Fenster|Draußen auf einer Bank
Wofür bist du heute dankbar?|Für meine Familie|Für etwas Leckeres|Für einen schönen Moment
Was würdest du tun, wenn du einen Tag lang die Chefin wärst?|Ein Fest feiern|Allen frei geben|Eis für alle
Was machst du richtig gern mit deiner Schwester?|Quatsch machen|Spielen|Kuscheln
Welche Idee hattest du zuletzt ganz allein?|Ein neues Spiel|Einen Bastelplan|Eine Geschichte
Welches Kompliment machst du dir heute selbst?|Du bist mutig|Du bist klug|Du bist freundlich
Wann hast du zuletzt deine Meinung gesagt?|Heute|In der Schule|Zu Hause
Was möchtest du nächste Woche ausprobieren?|Ein neues Rezept|Ein neues Spiel|Etwas Sportliches
Was macht dich stark?|Mein Herz|Meine Ideen|Meine Familie
Welcher Satz macht dir Mut?|Ich schaffe das|Ich darf üben|Fehler sind erlaubt
Wenn dein Mut ein Tier wäre, welches wäre er?|Ein Löwe|Ein kleiner Igel|Ein Adler
Was kannst du richtig gut erklären?|Ein Spiel|Wie man etwas bastelt|Etwas über Tiere
Wem würdest du gern einmal Danke sagen?|Mama|Meiner Lehrerin|Einer Freundin
Was machst du, wenn du dir etwas wünschst?|Ich sage es laut|Ich schreibe es auf|Ich frage nach
Was war dein mutigster Moment bisher?|Beim Schwimmen|Vor vielen Leuten|Am ersten Schultag
Welche kleine Sache macht deinen Tag besser?|Ein Lächeln|Ein Lied|Eine Umarmung
Wie klingt dein Lachen?|Laut|Ansteckend|Kichernd
Worauf kannst du dich bei dir verlassen?|Ich bin ehrlich|Ich gebe nicht auf|Ich bin für andere da
Was möchtest du heute Abend noch Schönes machen?|Lesen|Kuscheln|Mit der Familie spielen`.split('\n').map(z => z.split('|'));
  const WARM = ['Wie schön, dass du das mit mir teilst.', 'Das klingt ganz nach dir. Ich mag das.', 'Das ist ein kostbarer Gedanke. Ich hebe ihn gut auf.', 'Danke. Du bist wertvoll, genau so, wie du bist.', 'Da leuchtet etwas in dir. Merkst du es?', 'Das darfst du ruhig öfter über dich denken.', 'Ich sehe jemanden, der viel mehr kann, als er manchmal glaubt.', 'Schön. Davon wird dein Himmel heller.', 'Was für eine gute Antwort. Es gibt hier keine falschen.', 'Ich spiegele dir zurück: Du bist toll.',
    'Das merke ich mir. Es passt so gut zu dir.', 'Was für ein schöner Gedanke. Mein Glas glitzert gerade richtig.', 'Danke. Jede Antwort von dir macht den Himmel ein Stück heller.', 'Das hast du schön gesagt. Ich glaube dir.', 'Hör mal, wie gut das klingt. Das bist du.', 'Ich sehe da ein ganz besonderes Mädchen. Ja, genau dich.', 'Das ist ehrlich und klug. Beides steht dir gut.', 'Daran darfst du denken, wenn ein Tag mal grau ist.', 'Weißt du was? Genau das macht dich einzigartig.', 'Mein Rahmen wackelt vor Freude. Spiegel können sich nämlich auch freuen.',
    'So eine Antwort gibt es nur einmal. Schön, dass es dich gibt.', 'Das klingt nach einem großen Herzen.', 'Ein guter Gedanke ist wie ein Stern: Er leuchtet weiter.', 'Wie schön. Davon darf es ruhig mehr geben.', 'Das ist ein Schatz. Den nimmt dir keiner weg.', 'Danke fürs Erzählen. Ich hebe es ganz vorsichtig auf.', 'Das zeigt, wie viel in dir steckt.', 'Siehst du? Du weißt schon ganz viel über dich.', 'Hm, das gefällt mir. Tyson wedelt auch gerade mit dem Po.', 'Das klingt richtig nach dir. Bleib genau so.'];
  const GEDACHT = ['Du musst es mir nicht sagen. Der Gedanke gehört dir. Und der Stern leuchtet trotzdem.', 'Ein Gedanke, nur für dich. Das ist schön so.', 'Manche Antworten sind am schönsten im eigenen Herzen. Dein Stern leuchtet.',
    'Gedanken dürfen auch geheim bleiben. Dein Stern leuchtet trotzdem.', 'Ich muss es nicht wissen. Hauptsache, du weißt es.', 'Ein stiller Gedanke ist genauso viel wert wie ein laut gesagter.', 'Psst … ich verrate es keinem. Ich weiß ja nicht einmal, was es ist.', 'Du hast nachgedacht. Das ist schon schön.', 'Manche Antworten wohnen lieber im Herzen. Das ist ein guter Ort.', 'Dein Gedanke gehört ganz dir. Der Stern freut sich trotzdem.'];
  const NICHT = ['Das ist völlig in Ordnung. Ich freue mich einfach, dass du da bist.', 'Manche Tage sind zum Ausruhen. Ich bin auch morgen noch da.', 'Kein Problem. Du entscheidest, wann du reden magst.',
    '„Heute nicht“ ist eine gute Antwort. Ich bin trotzdem froh, dich zu sehen.', 'Du musst gar nichts. Wir können auch einfach still zusammen sein.', 'Alles gut. Fragen laufen nicht weg.', 'Ausruhen ist auch wichtig. Ich warte gern.', 'Du darfst Nein sagen, auch zu einem Zauberspiegel.', 'Danke, dass du ehrlich bist. Das ist ganz in Ordnung.', 'Dann leuchte ich heute einfach nur für dich.'];
  // Sternbilder: [Name, Punkte, Linien]. Neue Sterne füllen sie der Reihe nach, danach wird der Himmel frei weiter voller.
  const ring = n => Array.from({ length: n }, (_, i) => [i, (i + 1) % n]), kette = n => Array.from({ length: n - 1 }, (_, i) => [i, i + 1]);
  const BILDER = [
    ['das Herz', [[0, -.9], [-.75, -.1], [-.75, .55], [-.35, .85], [0, .5], [.35, .85], [.75, .55], [.75, -.1]], ring(8)],
    ['die Krone', [[-.9, -.6], [.9, -.6], [.95, .55], [.45, 0], [0, .8], [-.45, 0], [-.95, .55]], ring(7)],
    ['der kleine Löwe', [[-.95, -.35], [-.4, -.1], [.1, -.35], [.5, -.05], [.45, .5], [.85, .8], [1, .25]], [...kette(7), [3, 6]]],
    ['die Blume', [[0, 0], [0, .85], [.8, .25], [.5, -.7], [-.5, -.7], [-.8, .25]], [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [2, 3], [3, 4], [4, 5], [5, 1]]],
    ['der Drachen', [[0, .95], [.55, .2], [0, -.45], [-.55, .2], [.2, -.75], [-.1, -1]], [...ring(4), [0, 2], [1, 3], [2, 4], [4, 5]]],
    ['der Schmetterling', [[0, .4], [0, -.4], [-.9, .8], [-.75, -.6], [.9, .8], [.75, -.6]], [[0, 1], [0, 2], [2, 3], [3, 1], [0, 4], [4, 5], [5, 1]]],
    ['der Mond', [[.35, .95], [-.25, .8], [-.7, .25], [-.62, -.4], [-.2, -.85], [.4, -.85]], kette(6)],
  ];
  const ORTE = [[-2.1, 1.3], [2.1, 1.3], [-2.15, 2.85], [2.15, 2.85], [-1.5, 4.4], [1.5, 4.4], [0, 4.95]], BS = .5;
  const PLAETZE = []; BILDER.forEach(([, P], k) => P.forEach(([x, y], j) => PLAETZE.push({ k, j, p: [ORTE[k][0] + x * BS, ORTE[k][1] + y * BS] })));
  const hash = i => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
  function sternOrt(i) {
    if (i < PLAETZE.length) return PLAETZE[i].p;
    for (let k = 0; k < 40; k++) { const s = i * 41 + k, x = -2.9 + hash(s) * 5.8, y = .7 + hash(s + 7) * 4.9; if (Math.abs(x) < 1.45 && y < 4.05) continue; if (ORTE.some(([a, b]) => Math.hypot(x - a, y - b) < .62)) continue; return [x, y]; }
    return [-2.9 + hash(i) * 5.8, 4.5 + hash(i + 3) * .9];
  }
  const fertigeBilder = n => BILDER.filter((_, k) => PLAETZE.filter(p => p.k === k).every(p => PLAETZE.indexOf(p) < n)).map(b => b[0]);
  const SMAT = () => new T.MeshStandardMaterial({ color: K.col('#fff0b0'), emissive: K.col('#ffcf4d'), emissiveIntensity: 1.25, roughness: .35, metalness: .1 });
  function sternMesh(m, s = .075) { const q = new T.Group(), st = new T.Mesh(sternGeo(), m); st.scale.setScalar(s); q.add(st); const h = schein('#ffe9a6', s * 6.5, .85); q.add(h); q.userData = { st, h, s }; return q; }
  function linieZwischen(g, a, b, m) { const A = v3(a[0], a[1], -.2), B = v3(b[0], b[1], -.2), l = A.distanceTo(B), z = new T.Mesh(new T.CylinderGeometry(.012, .012, l, 6), m); z.geometry.userData.own = true; z.position.copy(A).add(B).multiplyScalar(.5); z.quaternion.setFromUnitVectors(v3(0, 1, 0), B.clone().sub(A).normalize()); g.add(z); return z; }
  function himmelBauen(n, m, lm) {
    const q = new T.Group(), sterne = [];
    for (let i = 0; i < n; i++) { const [x, y] = sternOrt(i), s = sternMesh(m, i < PLAETZE.length ? .075 : .05); s.position.set(x, y, -.2); s.rotation.z = hash(i) * .6 - .3; q.add(s); sterne.push(s); }
    BILDER.forEach(([, P, L], k) => { const idx = PLAETZE.map((p, i) => p.k === k ? i : -1).filter(i => i >= 0); if (idx.every(i => i < n)) for (const [a, b] of L) linieZwischen(q, PLAETZE[idx[a]].p, PLAETZE[idx[b]].p, lm); });
    return { q, sterne };
  }
  // Der Spiegel selbst: Rahmen mit ovalem Fenster, dahinter die Spiegelwelt mit der Spielerin
  function spiegelModell(wer) {
    const q = new T.Group(), RX = .8, RY = 1.1, CY = 1.78, gold = K.GOLD, perl = M('#fbf3fb', { roughness: .25 }), lila = M('#c7a9e6', { roughness: .32 });
    const s = new T.Shape(); s.moveTo(-1.18, .5); s.lineTo(1.18, .5); s.lineTo(1.18, 2.5); s.bezierCurveTo(1.18, 3.2, .6, 3.3, 0, 3.62); s.bezierCurveTo(-.6, 3.3, -1.18, 3.2, -1.18, 2.5); s.closePath();
    const lo = new T.Path(); lo.absellipse(0, CY, RX, RY, 0, PI * 2, true); s.holes.push(lo);
    const ge = new T.ExtrudeGeometry(s, { depth: .14, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 3, curveSegments: 48 }); ge.translate(0, 0, -.07); ge.userData.own = true; K.put(q, ge, lila);
    { const P = s.getPoints(40).map(p => v3(p.x, p.y, .1)); const G = new T.TubeGeometry(new T.CatmullRomCurve3(P, true), 160, .045, 8, true); G.userData.own = true; K.put(q, G, gold); }
    const oval = (rx, ry, r, m, z, n = 72) => { const P = []; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; P.push(v3(Math.cos(a) * rx, CY + Math.sin(a) * ry, z)); } const G = new T.TubeGeometry(new T.CatmullRomCurve3(P, true), 144, r, 10, true); G.userData.own = true; return K.put(q, G, m); };
    oval(RX + .02, RY + .02, .065, gold, .12); oval(RX + .3, RY + .3, .025, gold, .13);
    for (let i = 0; i < 36; i++) { const a = i / 36 * PI * 2; sp(q, i % 3 ? perl : gold, i % 3 ? .036 : .05, [Math.cos(a) * (RX + .16), CY + Math.sin(a) * (RY + .16), .12]); }
    // Krone mit Edelsteinen
    cy(q, gold, [.27, .24, .1, 28], [0, 3.66, 0]); for (let i = 0; i < 5; i++) { const x = (i - 2) * .12, hh = i === 2 ? .26 : i % 2 ? .17 : .2, c = new T.ConeGeometry(.05, hh, 12); c.userData.own = true; K.put(q, c, gold, [x, 3.71 + hh / 2, 0]); sp(q, gold, .03, [x, 3.72 + hh, 0]); }
    sp(q, M('#ff6fa8', { e: '#ff3f8a', emissiveIntensity: .6, roughness: .15 }), .055, [0, 3.67, .1]); for (const x of [-.17, .17]) sp(q, M('#5fe0d2', { e: '#2fc4b4', emissiveIntensity: .5, roughness: .15 }), .04, [x, 3.67, .09]);
    herz3d(q, '#ff5c93', .13, [0, 3.15, .14], [0, 0, 0], .55);
    // Schnörkel und Edelsteine an den Seiten
    for (const x of [-1, 1]) { to(q, gold, [.2, .03, PI * 1.25], [x * 1.18, 2.55, .06], [0, 0, x > 0 ? -.6 : PI - 2.5]); to(q, gold, [.13, .026, PI * 1.3], [x * 1.12, 1.05, .06], [0, 0, x > 0 ? 2 : -.5]); sp(q, M('#8f7bff', { e: '#6a52ff', emissiveIntensity: .5, roughness: .15 }), .06, [x * 1.02, 1.78, .14]); }
    // Fuß
    const holz = M('#6b4223'); bx(q, holz, [2.3, .14, .8], [0, .07, 0], undefined, .05); bx(q, holz, [2.0, .08, .65], [0, .18, 0], undefined, .03);
    for (const x of [-.75, .75]) { cy(q, gold, [.06, .09, .34, 16], [x, .38, 0]); sp(q, gold, .08, [x, .25, 0]); }
    // Spiegelwelt dahinter
    const hint = new T.Mesh(new T.CircleGeometry(1, 48), new T.MeshBasicMaterial({ map: K.tex(256, 256, (c, w, h) => { const r = c.createRadialGradient(w / 2, h * .42, 10, w / 2, h / 2, w * .7); r.addColorStop(0, '#fbe9ff'); r.addColorStop(.45, '#b9a2f0'); r.addColorStop(1, '#3d2c84'); c.fillStyle = r; c.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(255,255,255,${.25 + Math.random() * .6})`; c.beginPath(); c.arc(Math.random() * w, Math.random() * h, Math.random() * 1.6 + .3, 0, 7); c.fill(); } }) }));
    hint.geometry.userData.own = true; hint.scale.set(1.02, 1.32, 1); hint.position.set(0, CY, -.62); q.add(hint);
    const fig = Fig.mensch(wer || S.wer); fig.scale.setScalar(1.22); fig.position.set(0, .28, -.34); q.add(fig);
    // Glas: leichter Schimmer und ein wandernder Lichtstreif
    const og = new T.ShapeGeometry(new T.Shape().absellipse(0, 0, RX, RY, 0, PI * 2, false), 48); og.userData.own = true;
    const tint = new T.Mesh(og, new T.MeshBasicMaterial({ color: '#d7e2ff', transparent: true, opacity: .13, depthWrite: false })); tint.position.set(0, CY, .02); q.add(tint);
    const st = K.tex(256, 64, (c, w, h) => { const l = c.createLinearGradient(0, 0, w, 0); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(.42, 'rgba(255,255,255,0)'); l.addColorStop(.5, 'rgba(255,255,255,.85)'); l.addColorStop(.56, 'rgba(255,255,255,.1)'); l.addColorStop(.62, 'rgba(255,255,255,.45)'); l.addColorStop(.66, 'rgba(255,255,255,0)'); l.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = l; c.fillRect(0, 0, w, h); });
    st.wrapS = T.RepeatWrapping; st.repeat.set(.42, 1); st.rotation = .5;
    const glanz = new T.Mesh(og, new T.MeshBasicMaterial({ map: st, transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending })); glanz.position.set(0, CY, .03); q.add(glanz);
    q.userData.fig = fig; q.userData.glanz = st; q.userData.auf = () => fig.userData.auf?.();
    return q;
  }
  function spiegelBild() {
    const n = Herz.daten('spiegel').sterne || 0;
    return World.foto(`hj-spiegel-${S.wer}-${Math.min(n, 60)}`, () => { const q = new T.Group(); q.add(spiegelModell()); const h = himmelBauen(n, SMAT(), new T.MeshBasicMaterial({ color: '#bcd4ff' })); q.add(h.q); return q; }, { px: 320 });
  }
  Herz.neu({ id: 'spiegel', name: 'Der magische Spiegel', kurz: 'Der Spiegel stellt dir eine Frage. Für jede Antwort leuchtet ein Stern.', fuer: 'johanna', feld: 'staerke', bild: spiegelBild });
  {
    function frage(g) {
      const [i] = reihum('spiegel', FRAGEN); gesehen('spiegel', i); g.f = FRAGEN[i]; g.phase = 'frage';
      zeig(`<div class="pult hj-pult hj-spiegel"><p class="hj-klein">Der Spiegel fragt dich:</p><h2 class="hj-frage">${esc(g.f[0])}</h2><div class="hj-chips">${misch(g.f.slice(1).map((v, k) => [v, k])).map(([v, k]) => `<button class="hj-chip" data-g="v${k}">${esc(v)}</button>`).join('')}</div><div class="hj-frei"><input id="hj-ein" type="text" maxlength="140" autocomplete="off" enterkeyhint="send" placeholder="Oder schreib es selbst …" aria-label="Deine Antwort"><button class="knopf gelb" data-g="senden">Sagen</button></div><div class="reihe">${kn('gedacht', 'Nur gedacht')}${kn('nicht', 'Heute nicht')}</div><button class="hj-link" data-g="andere">Andere Frage, bitte</button></div>`, g);
    }
    function nachher(g, satz, stern) {
      g.phase = 'antwort';
      zeig(`<div class="pult hj-pult hj-spiegel"><div class="hj-sagt"><i class="hj-mini" aria-hidden="true"></i><p>„${esc(satz)}“</p></div>${stern ? '<p class="hj-klein">Ein neuer Stern leuchtet über deinem Spiegel.</p>' : ''}<div class="reihe">${kn('noch', stern ? 'Noch eine Frage' : 'Doch eine Frage', 'gelb')}${kn('buch', 'Mein Tagebuch')}</div>${kn('fertig', 'Fertig für heute', 'gruen', 'breit')}</div>`, g);
    }
    function antworte(g, text) {
      privat.dazu('spiegel', { f: g.f[0], a: text, t: Date.now() });
      const d = Herz.daten('spiegel'), n = d.sterne = (d.sterne || 0) + 1; speichern(); Herz.erinnere('spiegel', 'Eine Frage vom Zauberspiegel beantwortet'); g.antw++;
      const s = sternMesh(g.smat, n - 1 < PLAETZE.length ? .075 : .05); s.position.set(0, 1.8, .4); s.scale.setScalar(.01); g.himmel.add(s); g.flug = { s, i: n - 1, t: 0, ziel: sternOrt(n - 1) }; g.jubel = 2.4; Snd.wusch?.();
      nachher(g, text ? zieh('spiegel', 'warm', WARM) : zieh('spiegel', 'gedacht', GEDACHT), 1);
    }
    function gelandet(g) {
      const { s, i } = g.flug; g.flug = null; g.sterne.push(s); Snd.gut(i); Snd.buzz(20);
      const P = PLAETZE[i]; if (!P) return; const idx = PLAETZE.map((p, k) => p.k === P.k ? k : -1).filter(k => k >= 0);
      if (idx[idx.length - 1] === i) { for (const [a, b] of BILDER[P.k][2]) linieZwischen(g.himmel, PLAETZE[idx[a]].p, PLAETZE[idx[b]].p, g.lmat); Snd.fanfare(); Spiel.wort(`Sternbild: ${BILDER[P.k][0]}!`, v3(ORTE[P.k][0] * .6, ORTE[P.k][1], 0), 'lang'); }
    }
    function buch(g) {
      g.zurueck = g.phase; g.phase = 'buch'; const l = privat.lies('spiegel').slice().reverse(), b = fertigeBilder(Herz.daten('spiegel').sterne || 0);
      zeig(`<div class="pult hj-pult hj-buch"><h2>Mein Spiegel-Tagebuch</h2><p class="hj-klein">Nur auf diesem Handy gespeichert. Niemand sonst liest mit.</p>${b.length ? `<p class="hj-bilder">Deine Sternbilder: ${b.map(esc).join(', ')}</p>` : ''}<div class="hj-seiten">${l.length ? l.map(e => `<article><small>${datum(e.t)}</small><b>${esc(e.f)}</b><p>${e.a ? esc(e.a) : '<i>nur gedacht</i>'}</p></article>`).join('') : '<p class="hj-leer">Hier stehen bald deine Antworten. Nur du kannst sie lesen.</p>'}</div>${kn('zurueck', 'Zurück zum Spiegel', 'gelb', 'breit')}</div>`, g);
    }
    Spiel.neu('spiegel', {
      tipp: () => 'Antworten ist freiwillig. Es gibt keine falschen Antworten.',
      blick: g => fenster(g, { von: [0, .1, 1], auf: [0, 2.6, 0], w: 6.4, h: 5.5 }),
      start(g) {
        Optik.him = ['#0a0b2c', '#2a215f']; licht(g, .42, '#a99bff'); g.u = g.uZ = .44; g.antw = 0; g.jubel = 0;
        const r = g.root; cy(r, M('#2b2760', { roughness: .95 }), [4.2, 4.4, .3, 48], [0, -.15, 0]); to(r, M('#9d8cff', { e: '#7b68ff', emissiveIntensity: .8 }), [3.2, .03], [0, .01, 0], [PI / 2, 0, 0]);
        for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2 + .2, rr = 2.4 + hash(i) * 1.4, x = Math.cos(a) * rr, z = Math.sin(a) * rr * .7 - .3; if (z > 1.6 || Math.abs(x) < 1.3 && z > -.6) continue; const f = ['#ffd6f5', '#bfe9ff', '#fff1a8'][i % 3]; cy(r, M('#3f8f6a', { roughness: .8 }), [.015, .02, .3, 5], [x, .15, z]); sp(r, M(f, { e: f, emissiveIntensity: .9 }), .06, [x, .32, z]); const h = schein(f, .5, .6); h.position.set(x, .32, z); r.add(h); }
        g.sp = spiegelModell(); r.add(g.sp); g.fig = g.sp.userData.fig;
        const pl = new T.PointLight(K.col('#ffe2c0'), 1.1, 9); pl.position.set(0, 2.6, 2.4); r.add(pl); const pl2 = new T.PointLight(K.col('#e0c8ff'), .8, 4); pl2.position.set(0, 2.2, .2); g.sp.add(pl2);
        // feiner Hintergrund-Sternenstaub (nur Stimmung, kein verdienter Stern)
        const P = []; for (let i = 0; i < 160; i++) P.push(-5 + hash(i + 500) * 10, .6 + hash(i + 900) * 6.4, -2.5 - hash(i + 1300) * 2); const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); pg.userData.own = true;
        r.add(new T.Points(pg, new T.PointsMaterial({ size: .045, color: '#cfd8ff', transparent: true, opacity: .55, depthWrite: false })));
        g.smat = SMAT(); g.lmat = new T.MeshBasicMaterial({ color: '#bcd4ff', transparent: true, opacity: .55, depthWrite: false });
        const h = himmelBauen(Herz.daten('spiegel').sterne || 0, g.smat, g.lmat); g.himmel = h.q; g.sterne = h.sterne; r.add(g.himmel);
        const l = begleiter(); if (l) { l.position.set(1.75, 0, .9); l.rotation.y = -.5; l.scale.multiplyScalar(.85); r.add(l); g.loewe = l; }
        frage(g);
      },
      step(g, dt) {
        g.u += (g.uZ - g.u) * Math.min(1, dt * 5); g.sp.userData.glanz.offset.x = (g.t * .09) % 1; g.jubel = Math.max(0, g.jubel - dt);
        posiere(g.fig, g.jubel > 0 ? 'jubel' : '', g.t); posiere(g.loewe, g.jubel > 0 ? 'jubel' : 'sitzen', g.t);
        g.sterne.forEach((s, i) => { const u = s.userData; u.h.material.opacity = .65 + Math.sin(g.t * 2.2 + i * 1.7) * .25; s.rotation.y = Math.sin(g.t * .8 + i) * .35; });
        if (g.flug) { const f = g.flug; f.t += dt / 1.35; const k = sanft(f.t), [x, y] = f.ziel; f.s.position.set(x * k, 1.8 + (y - 1.8) * k + Math.sin(PI * f.t) * .9, .4 - .6 * k); f.s.scale.setScalar(.2 + federn(Math.min(1, f.t * 1.6)) * .8 + Math.sin(PI * f.t) * .9); f.s.rotation.z = f.t * 6; if (f.t >= 1) { f.s.scale.setScalar(1); f.s.rotation.z = 0; gelandet(g); } }
      },
      taste(g, k) { if (k === 'Enter' && g.phase === 'frage') this.knopf(g, 'senden'); },
      knopf(g, w) {
        if (w[0] === 'v') return antworte(g, g.f[1 + +w.slice(1)]);
        if (w === 'senden') { const e = $('hj-ein'), t = (e?.value || '').trim(); if (!t) { e?.focus(); return toast('Schreib etwas hinein, oder tipp auf einen Vorschlag.'); } e.blur(); return antworte(g, t.slice(0, 140)); }
        if (w === 'gedacht') return antworte(g, '');
        if (w === 'nicht') return nachher(g, zieh('spiegel', 'nicht', NICHT), 0);
        if (w === 'andere' || w === 'noch') { if (g.flug) return; return frage(g); }
        if (w === 'buch') return buch(g);
        if (w === 'zurueck') return g.zurueck === 'frage' ? frage(g) : nachher(g, 'Schön, dass du hier bist.', 0);
        if (w === 'fertig') { g.fakt = g.antw ? 'Dein Sternenhimmel ist wieder ein bisschen heller geworden.' : 'Der Spiegel freut sich, dass du da warst.'; Spiel.ende(1, 'Bis bald, sagt der Spiegel.'); }
      },
      ende(g) { lichtZurueck(g); },
    });
  }

  // ---------- Leute aus Johannas Alltag (eigene Kleidung, damit sie nicht wie die Familie aussehen) ----------
  // Haare kommen je Grundfigur (wer), Gesicht über form: so entstehen neue Kinder, die nicht wie die Familie aussehen
  const KIND = (wer, z) => () => Fig.mensch(wer, { ...FAMILIE.paulina, form: 'paulina', bauch: 0, trikot: 0, shirt: 1, halstuch: 0, ohrring: 0, kette: 0, gipfel: 0, sprossen: 0, ...z });
  const LEUTE = {
    mia: KIND('mareike', { figur: 'mia', oben: '#f08a3c', aermel: '#f6b26b', haut: '#e8b08a', augen: '#6b4a32', brauen: '#3b2618', unten: '#3a4f8a', groesse: .86 }),
    ben: KIND('fanny', { figur: 'ben', haare: '#6b4a2e', form: 'johanna', ...{ kind: .45 }, oben: '#5aa06a', jacke: '#5aa06a', aermel: '#5aa06a', langarm: 1, unten: '#34466b', haut: '#f0c3a0', augen: '#4a6a4a', brauen: '#503d30', groesse: .9, kurz: 0, schuhe: '#e0453f' }),
    emma: KIND('mareike', { figur: 'mia', haare: '#2e2018', schuhe: '#f4f1ea', form: 'johanna', kind: .45, oben: '#b58cff', aermel: '#8a63e0', haut: '#b9805a', augen: '#3a2a20', brauen: '#2a1c14', unten: '#1f2a44', groesse: .88 }),
    lio: KIND('fanny', { figur: 'ben', haare: '#b98a4a', schuhe: '#34466b', oben: '#e0453f', aermel: '#e0453f', haut: '#f3c7a8', unten: '#2f3d5c', groesse: .84, sprossen: 1 }),
    lehrerin: () => Fig.mensch('mareike', { figur: 'fanny', haare: '#7a3f28', form: 'fanny', bauch: 0, oben: '#4f7fbf', unten: '#3a3f4a', haut: '#ecbb98' }),
    verkaeuferin: () => Fig.mensch('mareike', { figur: 'dagmar', haare: '#6b5240', rucksack: 0, tasche: 0, form: 'dagmar', bauch: 0, oben: '#f4f1ea', unten: '#6b4a32' }),
    nachbar: () => Fig.mensch('lars', { figur: 'ulrich', form: 'ulrich', bartvoll: 0, pilot: 0, kette: 0, haare: '#8a8a8a', oben: '#c0504d', unten: '#3a3f4a', kurz: 0 }),
    mama: () => Fig.mensch('mareike'), lars: () => Fig.mensch('lars'), oma: () => Fig.mensch('dagmar'), opa: () => Fig.mensch('ulrich'),
    schwester: () => Fig.mensch(S.wer === 'paulina' ? 'johanna' : 'paulina'), tyson: () => Fig.tyson(),
  };
  const person = k => { const f = LEUTE[k](); f.userData.wer = k; return f; };

  // ========== 03.2 Wann muss ich mich entschuldigen? ==========
  // § wird durch den Namen der Schwester ersetzt. Jede Antwort: [Text, passt besonders gut (1) oder geht auch (0), liebe Erklärung]
  const SIT = [
    { o: 'draussen', wer: 'mia', p: 'ball', a: 'stoss', t: 'Mia rennt über den Schulhof und stößt aus Versehen gegen dich.', k: 'Wenn jemand anderes aus Versehen gegen dich stößt, musst du dich nicht entschuldigen.', w: [
      ['„Oh, Entschuldigung, dass ich im Weg stand!“', 0, 'Das ist lieb gemeint. Aber du hast nichts falsch gemacht, du standest einfach da. Noch leichter wird es, wenn du fragst: „Alles okay bei dir?“'],
      ['„Hoppla! Alles okay bei dir?“', 1, 'Schön! Du bist freundlich und musst dich nicht entschuldigen. Es war ja Mias Versehen.'],
      ['„Hey, pass doch auf!“', 0, 'Du darfst dich erschrecken und das auch sagen. Noch freundlicher klingt: „Hey, vorsichtig!“ Dann weiß Mia Bescheid, und alles ist gut.'],
      ['Nichts sagen und weitergehen.', 0, 'Das geht auch. Wenn dir etwas wehtut, darfst du es aber ruhig sagen.']] },
    { o: 'draussen', wer: 'ben', p: 'wolke', a: 'laune', t: 'Ben hat heute richtig schlechte Laune. Er brummelt und will mit niemandem reden.', k: 'Du bist nicht für die Laune von anderen verantwortlich.', w: [
      ['„Tut mir leid! Hab ich was falsch gemacht?“', 0, 'Das zeigt dein großes Herz. Aber Bens Laune ist nicht deine Schuld. Noch leichter wird es mit: „Wenn du reden willst, bin ich da.“'],
      ['„Wenn du reden möchtest, bin ich da.“', 1, 'Wunderbar. Du bietest Hilfe an, ohne dass du seine Laune reparieren musst.'],
      ['Ihn in Ruhe lassen und mit jemand anderem spielen.', 1, 'Das ist völlig in Ordnung. Manchmal braucht man einfach Ruhe. Ben darf schlechte Laune haben, und du darfst trotzdem einen schönen Tag haben.']] },
    { o: 'draussen', wer: 'mia', p: '', a: 'meinung', t: 'Du findest den neuen Kinofilm super. Mia findet ihn total langweilig.', k: 'Zwei Menschen dürfen verschiedene Meinungen haben. Dafür muss sich keiner entschuldigen.', w: [
      ['„Entschuldigung, dass ich ihn mag.“', 0, 'Für deine Meinung musst du dich nicht entschuldigen. Noch leichter wird es mit: „Ich mag ihn trotzdem gern.“'],
      ['„Ich fand ihn toll. Was hat dir nicht gefallen?“', 1, 'Super! Du sagst deine Meinung und bist neugierig auf ihre. So geht ein gutes Gespräch.'],
      ['„Stimmt, eigentlich war er doof.“', 0, 'Das sagt man schnell, damit es keinen Streit gibt. Aber deine Meinung ist genauso wichtig wie Mias. Du darfst bei ihr bleiben.']] },
    { o: 'drinnen', wer: 'ben', p: 'becher', a: 'fehler', t: 'Ben stößt seinen Becher um. Der Saft läuft über den Tisch.', k: 'Wenn andere einen Fehler machen, ist das nicht deine Schuld. Helfen darfst du trotzdem, wenn du magst.', w: [
      ['„Oh nein, tut mir leid!“', 0, 'Du fühlst mit, das ist schön. Aber es war Bens Missgeschick, nicht deins. Noch leichter: „Kein Problem, ich hol ein Tuch.“'],
      ['„Passiert jedem. Soll ich ein Tuch holen?“', 1, 'Toll! Du bist hilfsbereit und freundlich. Fehler passieren jedem, auch Ben.'],
      ['Lachen und rufen: „Du Tollpatsch!“', 0, 'Lachen kann lustig sein. Aber Ben ist das vielleicht gerade peinlich. Noch schöner ist ein lieber Satz wie: „Passiert jedem.“']] },
    { o: 'draussen', wer: 'mia', p: 'seil', a: 'wunsch', t: 'Mia möchte Seilspringen. Du hast aber viel mehr Lust auf Ballspielen.', k: 'Deine Wünsche sind genauso wichtig wie die Wünsche der anderen.', w: [
      ['„Okay, dann machen wir eben, was du willst.“', 0, 'Das ist nett von dir. Aber dein Wunsch zählt auch! Noch leichter: „Ich hätte Lust auf Ball. Wollen wir abwechseln?“'],
      ['„Erst Seilspringen und dann Ball, okay?“', 1, 'Klasse! Du sagst deinen Wunsch und findest eine Lösung für euch beide.'],
      ['„Entschuldigung, aber ich würde lieber Ball spielen.“', 0, 'Gut, dass du deinen Wunsch sagst! Das „Entschuldigung“ kannst du weglassen. Ein Wunsch ist nichts Schlimmes.']] },
    { o: 'drinnen', wer: 'lars', p: 'kiste', a: 'hilfe', t: 'Du willst eine schwere Kiste in dein Zimmer tragen. Allein schaffst du es nicht. Onkel Lars ist gerade da.', k: 'Um Hilfe bitten ist erlaubt. Danach sagt man „Danke“, nicht „Entschuldigung“.', w: [
      ['„Entschuldigung, dass ich störe, tut mir leid, aber könntest du vielleicht …“', 0, 'Du darfst ruhig direkt fragen. Um Hilfe bitten ist keine Last. Noch leichter: „Hilfst du mir bitte?“'],
      ['„Onkel Lars, hilfst du mir bitte mit der Kiste?“', 1, 'Perfekt! Kurz, klar und freundlich. Und hinterher ein „Danke!“'],
      ['Es weiter allein versuchen, bis es irgendwie klappt.', 0, 'Du willst es selbst schaffen, das ist stark. Aber zu zweit geht es leichter. Fragen ist auch eine Stärke.']] },
    { o: 'draussen', wer: 'mia', p: 'baum', a: 'nein', t: 'Mia will, dass du auf den hohen Baum kletterst. Du möchtest das heute nicht.', k: 'Du darfst Nein sagen. Ein freundliches Nein braucht keine Entschuldigung.', w: [
      ['„Nein, ich möchte heute nicht klettern.“', 1, 'Stark! Ein freundliches Nein ist völlig in Ordnung. Du musst es nicht lange erklären.'],
      ['„Okay … dann klettere ich halt.“', 0, 'Manchmal macht man mit, damit die anderen zufrieden sind. Aber du darfst Nein sagen, wenn du etwas nicht willst.'],
      ['„Tut mir so leid, ich bin so ein Angsthase!“', 0, 'Du bist kein Angsthase! Nein sagen braucht sogar Mut. Noch leichter: „Nein, heute nicht.“'],
      ['„Nein. Aber wir können zusammen schaukeln.“', 1, 'Super! Du sagst Nein und machst einen eigenen Vorschlag.']] },
    { o: 'drinnen', wer: 'schwester', p: 'turm', a: 'selbst', t: 'Du stößt aus Versehen den Bausteinturm von § um.', k: 'Für deinen eigenen Fehler entschuldigst du dich kurz. Dann ist es gut, und du bist trotzdem ein toller Mensch.', w: [
      ['„Oh, Entschuldigung! Das war keine Absicht. Bauen wir ihn zusammen neu?“', 1, 'Genau so! Eine kurze Entschuldigung, und dann hilfst du. Danach ist es gut. Du musst dich nicht zehnmal entschuldigen.'],
      ['„Es tut mir so leid, ich mache immer alles kaputt!“', 0, 'Du machst nicht immer alles kaputt. Es war ein kleines Versehen. Noch leichter: einmal „Entschuldigung“ sagen und gemeinsam neu bauen.'],
      ['Schnell weggehen und nichts sagen.', 0, 'Manchmal erschrickt man und weiß nicht, was man sagen soll. Ein kurzes „Entschuldigung“ hilft hier richtig gut. Dann ist es schnell wieder gut.']] },
    { o: 'drinnen', wer: 'lehrerin', p: 'tafel', a: 'frage', t: 'Im Unterricht hast du etwas nicht verstanden. Du möchtest nachfragen.', k: 'Fragen ist kein Fehler. Du darfst nachfragen, so oft du es brauchst.', w: [
      ['„Entschuldigung, ich bin so dumm, ich hab’s nicht verstanden.“', 0, 'Du bist nicht dumm! Nachfragen ist schlau. Noch leichter: „Können Sie das bitte noch einmal erklären?“'],
      ['„Können Sie das bitte noch einmal erklären?“', 1, 'Prima! So lernst du. Lehrerinnen freuen sich über gute Fragen.'],
      ['Lieber nichts sagen und hoffen, dass es nicht drankommt.', 0, 'Das kennt jeder, der unsicher ist. Aber deine Frage ist wichtig. Bestimmt haben andere die gleiche Frage.']] },
    { o: 'drinnen', wer: 'mama', p: '', a: 'muede', t: 'Mama kommt müde nach Hause und ist ein bisschen gereizt.', k: 'Wenn Erwachsene müde oder schlecht gelaunt sind, bist du nicht schuld. Lieb sein darfst du trotzdem.', w: [
      ['„Tut mir leid, Mama! Ist das wegen mir?“', 0, 'Wie lieb, dass du an Mama denkst. Aber Mamas Müdigkeit ist nicht deine Schuld. Erwachsene kümmern sich selbst um ihre Laune.'],
      ['„Hallo Mama. Magst du dich kurz ausruhen?“', 1, 'Schön! Du bist freundlich. Ob Mama sich besser fühlt, liegt nicht bei dir. Das darf sie selbst regeln.'],
      ['Ganz leise sein und alles allein aufräumen, damit sie wieder froh ist.', 0, 'Das ist sehr lieb. Aber du musst Mamas Laune nicht reparieren. Du darfst ganz normal Kind sein.']] },
    { o: 'drinnen', wer: 'ben', p: 'brett', a: 'gewinn', t: 'Du gewinnst fair beim Brettspiel. Ben ist enttäuscht.', k: 'Du darfst dich über Erfolge freuen. Dafür musst du dich nicht entschuldigen.', w: [
      ['„Entschuldigung, dass ich gewonnen habe.“', 0, 'Fair gewinnen ist kein Fehler. Noch leichter: „Gutes Spiel! Noch eine Runde?“'],
      ['„Gutes Spiel! Wollen wir noch eine Runde?“', 1, 'Super! Du freust dich und bist trotzdem freundlich zu Ben.'],
      ['„Ätsch, ich bin besser!“', 0, 'Freuen ist erlaubt! Aber Ben ist gerade traurig. Mit „Gutes Spiel!“ wird es für euch beide schöner.']] },
    { o: 'drinnen', wer: 'schwester', p: 'buch', a: 'pause', t: 'Du möchtest in Ruhe dein Buch lesen. § will unbedingt jetzt mit dir spielen.', k: 'Du darfst auf dich achten. Pause machen ist erlaubt.', w: [
      ['„Tut mir leid, tut mir leid, ich bin so gemein!“', 0, 'Du bist nicht gemein, nur weil du Ruhe brauchst. Noch leichter: „Ich lese noch ein bisschen. Danach spielen wir.“'],
      ['„Ich brauche gerade Ruhe. In einer halben Stunde spiele ich mit dir.“', 1, 'Toll! Du achtest auf dich und denkst trotzdem an deine Schwester.'],
      ['Das Buch weglegen und mitspielen, obwohl du keine Lust hast.', 0, 'Das ist großzügig. Aber deine Bedürfnisse sind auch wichtig. Du darfst dir deine Ruhe nehmen.']] },
    { o: 'drinnen', wer: 'lehrerin', p: 'bild', a: 'lob', t: 'Deine Lehrerin sagt: „Dein Bild ist wunderschön geworden!“', k: 'Wenn dich jemand lobt, darfst du „Danke“ sagen und dich freuen.', w: [
      ['„Ach, das ist gar nicht so gut.“', 0, 'Vielleicht bist du bescheiden. Aber du darfst ein Lob annehmen. Noch leichter: einfach „Danke!“ sagen.'],
      ['„Danke! Ich habe mir viel Mühe gegeben.“', 1, 'Wunderbar! Du darfst stolz auf dich sein.'],
      ['„Entschuldigung, die Ecke ist schief geworden.“', 0, 'Für dein Bild musst du dich nicht entschuldigen. Kleine schiefe Ecken gehören dazu. Ein „Danke“ reicht völlig.']] },
    { o: 'draussen', wer: 'mia', p: 'buch', a: 'vergessen', t: 'Du hast vergessen, Mia ihr Buch zurückzubringen.', k: 'Eine Entschuldigung reicht. Danach ist es gut.', w: [
      ['„Oh, ich habe dein Buch vergessen. Entschuldigung! Ich bringe es morgen mit.“', 1, 'Genau richtig. Kurz entschuldigen, eine Lösung anbieten. Fertig!'],
      ['Den ganzen Tag immer wieder sagen: „Es tut mir so leid!“', 0, 'Du nimmst das ernst, das ist schön. Aber einmal reicht. Danach darfst du dich wieder gut fühlen.'],
      ['Hoffen, dass Mia es nicht merkt.', 0, 'Das kennt jeder. Aber Mia freut sich, wenn du es ehrlich sagst. Ein kurzer Satz, und es ist gut.']] },
    { o: 'draussen', wer: 'ben', p: 'eis', a: 'vordraengeln', t: 'An der Eisdiele drängelt sich Ben vor, obwohl du dran bist.', k: 'Du darfst freundlich sagen, was dir zusteht.', w: [
      ['„Ähm, Entschuldigung … ist schon okay.“', 0, 'Du bist sehr geduldig. Aber du darfst für dich einstehen. Noch leichter: „Ich war zuerst dran.“'],
      ['„Ich war zuerst dran. Du bist nach mir.“', 1, 'Stark! Freundlich und klar. Du nimmst dich wichtig.'],
      ['Ganz laut schimpfen.', 0, 'Ärgern ist verständlich. Mit ruhiger, klarer Stimme klappt es meistens noch besser.']] },
    { o: 'drinnen', wer: 'verkaeuferin', p: 'theke', a: 'baecker', t: 'Beim Bäcker möchtest du fragen, ob es auch Brötchen ohne Körner gibt.', k: 'Ein „Entschuldigung“ zum Ansprechen ist höflich. Schuldig fühlen musst du dich dabei nicht.', w: [
      ['„Entschuldigung, haben Sie auch Brötchen ohne Körner?“', 1, 'Prima! Hier ist „Entschuldigung“ einfach eine höfliche Art, jemanden anzusprechen. Das passt.'],
      ['„Es tut mir so leid, dass ich störe, aber …“', 0, 'Du störst nicht, du bist Kundin! Noch leichter: „Hallo, haben Sie auch …?“'],
      ['Lieber nichts fragen und irgendwas nehmen.', 0, 'Fragen ist manchmal aufregend. Aber deine Wünsche zählen. Probier es aus, du schaffst das!']] },
    // Vielfalt: weitere Szenen (nutzen nur vorhandene Leute und Requisiten). „Danke statt Entschuldigung“, Nein sagen, Lob annehmen, für sich einstehen
    { o: 'drinnen', wer: 'schwester', p: '', a: 'warten', t: '§ wartet schon eine Weile, weil du noch deine Schuhe zubindest.', k: 'Statt „Entschuldigung, dass du warten musstest“ kannst du „Danke fürs Warten“ sagen. Das klingt froh statt schuldig.', w: [
      ['„Entschuldigung, Entschuldigung, ich bin so langsam!“', 0, 'Du bist nicht zu langsam. Schuhe binden dauert eben. Noch leichter: „Danke fürs Warten!“'],
      ['„Danke, dass du auf mich wartest!“', 1, 'Wunderbar! Aus einer Entschuldigung ist ein Danke geworden. Darüber freut ihr euch beide.'],
      ['Ganz schnell und schlampig binden, damit es schneller geht.', 0, 'Dann stolperst du vielleicht. Du darfst dir die Zeit nehmen, die du brauchst.']] },
    { o: 'drinnen', wer: 'lehrerin', p: 'tafel', a: 'frage', t: 'Deine Lösung ist anders als die der anderen. Die Lehrerin fragt, wie du darauf gekommen bist.', k: 'Eine andere Idee ist kein Fehler. Du darfst sie erklären.', w: [
      ['„Sorry, ich hab es bestimmt falsch gemacht.“', 0, 'Vielleicht ist deine Idee sogar richtig gut! Erst mal erklären, dann seht ihr weiter.'],
      ['„Ich habe es so gerechnet: …“', 1, 'Prima! Du erklärst deinen Weg. So lernen alle etwas dazu.'],
      ['Schnell die Lösung der anderen abschreiben.', 0, 'Das kennt man. Aber dein eigener Weg ist wertvoll. Du darfst dazu stehen.']] },
    { o: 'drinnen', wer: 'oma', p: 'becher', a: 'satt', t: 'Oma fragt: „Möchtest du noch ein Stück Kuchen?“ Du bist aber schon richtig satt.', k: 'Ein freundliches „Nein, danke“ ist höflich. Dafür musst du dich nicht entschuldigen.', w: [
      ['„Nein, danke! Ich bin satt. Er war lecker!“', 1, 'Toll! Ehrlich, freundlich und mit einem Lob für Oma.'],
      ['„Entschuldigung, Oma, tut mir so leid, aber …“', 0, 'Du musst dich nicht entschuldigen, wenn du satt bist. „Nein, danke“ reicht völlig.'],
      ['Das Stück trotzdem essen, obwohl dir schon fast schlecht ist.', 0, 'Das ist lieb gemeint. Aber dein Bauch darf mitentscheiden. Oma freut sich auch über ein ehrliches Nein.']] },
    { o: 'drinnen', wer: 'opa', p: 'buch', a: 'fleck', t: 'Opa hat dein Lieblingsbuch ausgeliehen. Jetzt ist ein Kaffeefleck darauf.', k: 'Wenn jemand anderes etwas kaputt macht, musst du dich nicht entschuldigen. Du darfst sagen, dass es dich ärgert.', w: [
      ['„Ach, egal. Entschuldigung, dass ich so ein altes Buch habe.“', 0, 'Dein Buch ist wichtig, und der Fleck ist nicht deine Schuld. Du darfst sagen, dass es dich ärgert.'],
      ['„Oh, das ärgert mich. Das ist mein Lieblingsbuch.“', 1, 'Stark! Du sagst ehrlich, wie es dir geht. Opa versteht das bestimmt.'],
      ['„Schade, Opa. Können wir den Fleck zusammen trocken tupfen?“', 1, 'Schön! Du bleibst freundlich und findest eine Lösung. Ärgern darfst du dich trotzdem.']] },
    { o: 'draussen', wer: 'nachbar', p: '', a: 'katze', t: 'Herr Wendt von nebenan fragt, ob du seine Katze füttern kannst. Du hast aber ein bisschen Angst vor Katzen.', k: 'Du darfst Nein sagen, auch zu Erwachsenen. Ein ehrlicher Grund reicht.', w: [
      ['„Nein, das möchte ich lieber nicht. Ich habe ein bisschen Angst vor Katzen.“', 1, 'Mutig und ehrlich! Herr Wendt findet dann jemand anderen.'],
      ['„Ja … okay“, obwohl du gar nicht willst.', 0, 'Manchmal sagt man schnell Ja. Du darfst aber Nein sagen, wenn dir etwas Angst macht.'],
      ['„Entschuldigung, ich bin so ein Feigling.“', 0, 'Du bist kein Feigling. Angst ist ein Gefühl, und Nein sagen braucht sogar Mut.']] },
    { o: 'draussen', wer: 'mia', p: 'ball', a: 'zurueck', t: 'Mia hat sich deinen Ball ausgeliehen. Seit zwei Wochen hat sie ihn nicht zurückgebracht.', k: 'Du darfst nach deinen Sachen fragen. Das ist nicht unhöflich.', w: [
      ['„Entschuldigung, dass ich frage … aber hast du vielleicht …?“', 0, 'Du darfst ruhig direkt fragen. Es ist dein Ball. Noch leichter: „Bringst du mir morgen meinen Ball mit?“'],
      ['„Bringst du mir bitte morgen meinen Ball mit?“', 1, 'Klar und freundlich. Genau so!'],
      ['Nichts sagen und hoffen, dass sie von allein daran denkt.', 0, 'Das kennt jeder. Aber Mia freut sich bestimmt über eine kurze Erinnerung.']] },
    { o: 'draussen', wer: 'emma', p: '', a: 'nein2', t: 'Emma möchte, dass du ihrer Mama sagst, sie war bei dir. Dabei stimmt das gar nicht.', k: 'Du darfst Nein sagen, wenn sich etwas nicht richtig anfühlt. Auch bei Freundinnen.', w: [
      ['„Das möchte ich nicht. Aber ich helfe dir gern anders.“', 1, 'Stark! Du bleibst ehrlich und bist trotzdem für Emma da.'],
      ['„Na gut, wenn du unbedingt willst …“', 0, 'Manchmal will man einer Freundin nichts abschlagen. Aber du darfst Nein sagen, wenn es sich falsch anfühlt.'],
      ['„Entschuldigung, ich bin so eine schlechte Freundin.“', 0, 'Du bist eine gute Freundin, auch wenn du Nein sagst. Gute Freundinnen sind ehrlich.']] },
    { o: 'drinnen', wer: 'lio', p: 'becher', a: 'fehler', t: 'Lio wackelt am Tisch. Dein Becher kippt um.', k: 'Wenn jemand anderes etwas umwirft, ist es nicht deine Schuld. Ihr könnt zusammen aufwischen.', w: [
      ['„Oh, Entschuldigung, ich hätte den Becher woanders hinstellen sollen!“', 0, 'Du hast nichts falsch gemacht. Becher stehen nun mal auf Tischen. Noch leichter: „Hoppla! Hilfst du mir wischen?“'],
      ['„Hoppla! Hilfst du mir beim Aufwischen?“', 1, 'Super! Freundlich und mit einer Lösung.'],
      ['„Mann, Lio! Immer du!“', 0, 'Ärgern darfst du dich. Aber „immer“ stimmt meistens nicht. „Hoppla, pass auf!“ klingt freundlicher.']] },
    { o: 'drinnen', wer: 'mama', p: 'becher', a: 'essen', t: 'Mama hat etwas Neues gekocht. Es schmeckt dir gar nicht.', k: 'Du darfst ehrlich sein. Freundlich und ehrlich ist am schönsten.', w: [
      ['„Entschuldigung, Mama, ich bin so schwierig.“', 0, 'Du bist nicht schwierig! Jeder mag etwas anderes. Noch leichter: „Das schmeckt mir nicht so, aber danke fürs Kochen.“'],
      ['„Danke fürs Kochen! Das schmeckt mir nicht so. Darf ich etwas Brot dazu?“', 1, 'Wunderbar! Ehrlich, freundlich und mit einem Danke.'],
      ['Alles aufessen und nichts sagen.', 0, 'Das ist lieb gemeint. Aber Mama möchte bestimmt wissen, was dir schmeckt.'],
      ['„Igitt!“', 0, 'Ehrlich ist gut. Mit freundlichen Worten tut es Mama aber nicht weh.']] },
    { o: 'drinnen', wer: 'lars', p: 'kiste', a: 'spaeter', t: 'Onkel Lars fragt, ob du ihm beim Kistentragen hilfst. Du bist gerade mitten in deinem Lieblingsspiel.', k: 'Helfen ist schön. Du darfst aber sagen, wann es dir gut passt.', w: [
      ['„Klar! Ich spiele noch fertig und komme in zehn Minuten.“', 1, 'Toll! Du hilfst gern und achtest trotzdem auf dich.'],
      ['„Tut mir leid, tut mir leid, ich bin so faul!“', 0, 'Du bist nicht faul, nur weil du gerade etwas anderes machst. Du darfst sagen, wann es passt.'],
      ['Sofort alles liegen lassen, obwohl du gerade so schön spielst.', 0, 'Das ist sehr hilfsbereit. Du darfst aber auch fragen: „Geht es in zehn Minuten?“']] },
    { o: 'draussen', wer: 'ben', p: '', a: 'frisur', t: 'Ben lacht über deine neue Frisur.', k: 'Wenn jemand über dich lacht, musst du dich nicht entschuldigen. Du darfst sagen, dass es dich stört.', w: [
      ['„Entschuldigung, ich weiß, sie sieht doof aus.“', 0, 'Deine Frisur ist deine Sache, und dafür entschuldigt man sich nicht. Noch leichter: „Mir gefällt sie.“'],
      ['„Mir gefällt sie. Hör bitte auf zu lachen.“', 1, 'Stark! Klar und ruhig. Du stehst zu dir.'],
      ['Ganz still werden und den Rest des Tages eine Mütze tragen.', 0, 'Das kennt jeder, der sich schämt. Aber du darfst so aussehen, wie du magst. Wenn es nicht aufhört, sag es einer Erwachsenen.']] },
    { o: 'drinnen', wer: 'verkaeuferin', p: 'theke', a: 'falsch', t: 'Beim Bäcker bekommst du ein Brötchen mit Körnern. Du hattest aber eins ohne Körner bestellt.', k: 'Du darfst freundlich sagen, wenn etwas nicht stimmt. Das ist kein Meckern.', w: [
      ['„Entschuldigung, dass ich so kompliziert bin …“', 0, 'Du bist nicht kompliziert. Du hast etwas bestellt, und das darfst du auch bekommen.'],
      ['„Ich hatte eins ohne Körner bestellt. Können Sie es bitte tauschen?“', 1, 'Prima! Freundlich und klar. Die Verkäuferin tauscht es bestimmt gern.'],
      ['Es einfach nehmen und die Körner zu Hause herauspulen.', 0, 'Das geht auch, ist aber viel Arbeit. Fragen ist erlaubt. Du schaffst das!']] },
    { o: 'drinnen', wer: 'schwester', p: 'bild', a: 'gemalt', t: '§ hat ohne zu fragen in deinem Bild weitergemalt.', k: 'Du darfst sagen, wenn dir etwas nicht gefällt. Auch zu deiner Schwester.', w: [
      ['„Hey, das ist mein Bild. Frag mich bitte vorher.“', 1, 'Genau! Freundlich und klar. So weiß § Bescheid.'],
      ['„Ach, egal. Entschuldigung, dass ich mich ärgere.“', 0, 'Für Ärger musst du dich nicht entschuldigen. Gefühle sind erlaubt.'],
      ['„Hm, das sieht eigentlich witzig aus. Malen wir zusammen weiter?“', 1, 'Schön! Wenn es dir wirklich gefällt, ist das eine tolle Idee. Wenn nicht, darfst du das auch sagen.']] },
    { o: 'draussen', wer: 'mia', p: '', a: 'plakat', t: 'Mia sagt: „Du malst so toll. Mach du doch das ganze Plakat allein!“', k: 'Ein Lob ist schön. Trotzdem musst du nicht alles allein machen.', w: [
      ['„Danke! Aber wir machen es zusammen. Malst du die Sonne?“', 1, 'Super! Du nimmst das Lob an und teilst die Arbeit fair.'],
      ['„Okay … dann mache ich eben alles.“', 0, 'Das ist großzügig. Aber du darfst sagen, dass ihr euch die Arbeit teilt.'],
      ['„Entschuldigung, aber ich habe keine Lust.“', 0, 'Gut, dass du ehrlich bist! Das „Entschuldigung“ brauchst du nicht. Noch leichter: „Lass es uns zusammen machen.“']] },
    { o: 'drinnen', wer: 'lehrerin', p: 'tafel', a: 'vorlesen', t: 'Beim Vorlesen verhaspelst du dich. Ein paar Kinder kichern.', k: 'Verhaspeln passiert allen. Du darfst einfach weiterlesen.', w: [
      ['„Entschuldigung, ich kann das einfach nicht.“', 0, 'Doch, du kannst das! Ein kleiner Stolperer gehört dazu. Lies den Satz einfach noch einmal.'],
      ['Kurz lächeln, den Satz noch einmal lesen und weitermachen.', 1, 'Klasse! So machen es auch Erwachsene. Ein Stolperer ist schnell vergessen.'],
      ['Das Buch zuklappen und nicht mehr weiterlesen.', 0, 'Das ist verständlich, wenn es peinlich ist. Aber du bist mutig genug für den nächsten Satz. Probier es!']] },
    { o: 'draussen', wer: 'schwester', p: '', a: 'pfuetze', t: 'Ihr geht mit Tyson spazieren. Er zieht dich mitten durch eine Pfütze. Deine Hose ist nass!', k: 'Wenn etwas aus Versehen passiert, muss sich niemand lange entschuldigen. Ein Lachen hilft oft.', w: [
      ['„Tut mir leid, ich hab nicht aufgepasst, ich bin so ungeschickt!“', 0, 'Du bist nicht ungeschickt. Tyson hat gezogen! Ein „Hoppla!“ reicht.'],
      ['„Hoppla! Tyson, du kleiner Matschmonster-Hund!“', 1, 'Herrlich! Mit Humor ist es gleich halb so schlimm. Zu Hause gibt es eine trockene Hose.'],
      ['„Blöder Hund!“', 0, 'Ärgern ist okay. Aber Tyson wollte nur in die Pfütze, nicht dich ärgern. Ein liebes „Hoppla“ ist netter.']] },
    { o: 'drinnen', wer: 'opa', p: 'kiste', a: 'lob', t: 'Opa sagt: „Du hast mir heute richtig toll geholfen!“', k: 'Ein Lob darfst du einfach annehmen und dich darüber freuen.', w: [
      ['„Ach, das war doch gar nichts.“', 0, 'Doch, das war etwas! Du darfst dich über das Lob freuen. Ein „Danke“ reicht.'],
      ['„Danke, Opa! Das hat mir Spaß gemacht.“', 1, 'Wunderbar. So nimmt man ein Lob an.'],
      ['„Entschuldigung, dass ich so lange gebraucht habe.“', 0, 'Du musst dich nicht entschuldigen. Opa freut sich über deine Hilfe, egal wie lange es gedauert hat.']] },
    { o: 'drinnen', wer: 'mama', p: '', a: 'absagen', t: 'Du bist mit Emma verabredet. Aber du hast Fieber und musst absagen. Mama hilft dir beim Schreiben.', k: 'Krank sein ist keine Schuld. Eine kurze, ehrliche Nachricht reicht.', w: [
      ['„Ich bin krank und kann leider nicht kommen. Treffen wir uns nächste Woche?“', 1, 'Perfekt. Kurz, ehrlich und mit einem neuen Vorschlag.'],
      ['„Es tut mir so, so leid, ich mache immer alles kaputt!“', 0, 'Du machst nichts kaputt. Krank werden passiert einfach. Ein „leider“ reicht.'],
      ['Gar nichts schreiben und einfach nicht hingehen.', 0, 'Dann wartet Emma vielleicht. Eine kurze Nachricht hilft euch beiden.']] },
    { o: 'draussen', wer: 'ben', p: '', a: 'brot', t: 'Ben will unbedingt dein Pausenbrot haben. Du möchtest es aber selbst essen.', k: 'Deine Sachen gehören dir. Du darfst Nein sagen.', w: [
      ['„Nein, das esse ich selbst. Aber magst du einen Apfelschnitz?“', 1, 'Super! Ein klares Nein und trotzdem nett.'],
      ['„Nein, das möchte ich selbst essen.“', 1, 'Klar und freundlich. Mehr musst du gar nicht sagen.'],
      ['„Tut mir leid, tut mir leid … na gut, nimm es.“', 0, 'Du darfst Nein sagen. Dein Pausenbrot ist für deinen Bauch da.']] },
    { o: 'draussen', wer: 'lio', p: 'ball', a: 'schummeln', t: 'Beim Spielen ruft Lio: „Du hast geschummelt!“ Dabei hast du dich genau an die Regeln gehalten.', k: 'Du darfst sagen, wie es wirklich war. Ruhig und klar.', w: [
      ['„Entschuldigung, vielleicht habe ich mich ja geirrt.“', 0, 'Wenn du dir sicher bist, darfst du dazu stehen. Noch leichter: „Ich habe nicht geschummelt.“'],
      ['„Ich habe nicht geschummelt. Wollen wir die Regel noch einmal zusammen anschauen?“', 1, 'Stark! Du bleibst ruhig und findest eine Lösung.'],
      ['„Du Lügner!“', 0, 'Ärgern ist verständlich. Mit ruhiger Stimme hört Lio dir aber eher zu.']] },
  ];
  const ENDE_ENT = ['Für eigene Fehler reicht eine kurze Entschuldigung. Für die Laune von anderen musst du dich nicht entschuldigen.', 'Deine Wünsche und dein Nein sind erlaubt.', 'Um Hilfe bitten ist keine Last. Ein „Danke“ passt da am besten.', 'Deine Meinung zählt genauso wie die von anderen.',
    'Ein „Danke“ statt „Entschuldigung“ macht beide froh.', 'Für Gefühle musst du dich nicht entschuldigen.', 'Ein freundliches Nein ist auch höflich.', 'Ein Lob darfst du einfach annehmen.', 'Du darfst nach deinen Sachen fragen und sagen, was du bestellt hast.', 'Wenn andere einen Fehler machen, ist das nicht deine Schuld.', 'Hast du wirklich etwas falsch gemacht, reicht eine Entschuldigung. Einmal genügt.', 'Krank sein, langsam sein, anders denken: Das sind keine Fehler.'];
  Herz.neu({ id: 'entschuldigen', name: 'Wann entschuldige ich mich?', kurz: 'Kleine Alltagsszenen: Was möchtest du sagen?', fuer: 'johanna', feld: 'mut', bild: () => World.foto(`hj-ent-${S.wer}`, () => { const q = new T.Group(), a = Fig.mensch(S.wer), b = person('mia'); a.position.set(-.45, 0, 0); a.rotation.y = .5; b.position.set(.45, 0, 0); b.rotation.y = -.5; posiere(b, 'plaudern', 1); q.add(a, b); const w = new T.Group(); for (const [x, y, r] of [[0, 0, .22], [.2, .05, .17], [-.2, .03, .16]]) sp(w, M('#ffffff', { roughness: .9 }), r, [x, y, 0]); w.position.set(0, 2.0, 0); q.add(w); return q; }, { px: 320 }) });
  {
    const holz = M('#b98a55'), A = (s, x) => s.replace(/§/g, x);
    function requisit(g, s) {
      const q = new T.Group(), p = s.p; g.req = q; g.root.add(q); g.teile = [];
      const tisch = () => { bx(q, holz, [.9, .05, .5], [0, .56, .35], undefined, .02); for (const x of [-.4, .4]) for (const z of [.15, .55]) cy(q, holz, [.025, .025, .55, 6], [x, .28, z]); };
      if (p === 'ball') sp(q, M('#ef5d60', { roughness: .5 }), .13, [-.15, .13, .55]);
      if (p === 'wolke') { const w = new T.Group(); for (const [x, y, r] of [[0, 0, .17], [.16, .03, .13], [-.16, .02, .12], [.06, .1, .12]]) sp(w, M('#8d96a8', { roughness: .9 }), r, [x, y, 0]); g.wy = new T.Box3().setFromObject(g.anderer).max.y + .22; w.position.set(.62, g.wy, .1); q.add(w); g.wolke = w; g.tropfen = [0, 1, 2, 3].map(i => cp(w, M('#7fc3ff', { roughness: .2 }), [.018, .03], [-.12 + i * .08, -.15, 0])); }
      if (p === 'becher') { tisch(); g.becher = cy(q, M('#ff8f4a', { roughness: .4 }), [.05, .04, .13, 14], [.15, .65, .35]); g.pfuetze = cy(q, M('#ffa23a', { roughness: .15 }), [.2, .2, .01, 20], [.05, .59, .35]); g.pfuetze.scale.set(.01, 1, .01); }
      if (p === 'seil') { to(q, M('#ff7aa8', { roughness: .6 }), [.3, .012, PI], [.62, .55, .35], [0, 0, PI]); for (const x of [.32, .92]) cp(q, M('#3f6fd1'), [.025, .08], [x, .58, .35]); sp(q, M('#ef5d60', { roughness: .5 }), .12, [-.45, .12, .5]); }
      if (p === 'kiste') { const k = bx(q, M('#c9965a', { roughness: .9 }), [.5, .38, .38], [-.05, .19, .5], undefined, .02); bx(q, M('#a8743f'), [.52, .04, .1], [-.05, .38, .5]); g.kiste = k; }
      if (p === 'baum') K.tree(q, 1.5, -1.1, 1.2);
      if (p === 'turm') { g.turm = []; ['#ef5d60', '#ffd84a', '#4fb0ff', '#6fd36a', '#b58cff', '#ff9f4a'].forEach((c, i) => { const b = bx(q, M(c, { roughness: .5 }), [.18, .14, .18], [.05, .07 + i * .14, .45], undefined, .02); b.userData.a = b.position.clone(); g.turm.push(b); }); }
      if (p === 'tafel') { bx(q, holz, [1.5, 1.0, .06], [0, 1.55, -1.3], undefined, .02); tafel(q, ['3 · 7 = ?', '21 : 3 = ?'], 1.4, .9, [0, 1.55, -1.26], { bg: '#2f5e4a', fs: 70 }); }
      if (p === 'brett') { tisch(); bx(q, M('#f4ead2'), [.4, .02, .4], [0, .6, .35]); ['#ef5d60', '#4fb0ff', '#ffd84a', '#6fd36a'].forEach((c, i) => cp(q, M(c), [.025, .04], [-.12 + i * .08, .65, .3 + (i % 2) * .1])); }
      if (p === 'buch') { const b = new T.Group(); bx(b, M('#3f6fd1'), [.2, .03, .26], [0, 0, 0], undefined, .01); bx(b, M('#fbf7ee'), [.18, .032, .24], [.005, .002, 0], undefined, .005); b.position.set(-.42, .9, .38); b.rotation.x = -.9; q.add(b); }
      if (p === 'bild') { bx(q, holz, [.04, 1.2, .04], [-1.15, .6, -.2], [-.12, 0, 0]); tafel(q, [''], .6, .45, [-1.15, 1.05, -.12], { bg: '#ffffff' }); const t = K.tex(128, 96, c => { c.fillStyle = '#bfe4ff'; c.fillRect(0, 0, 128, 96); c.fillStyle = '#ffd84a'; c.beginPath(); c.arc(100, 22, 14, 0, 7); c.fill(); c.fillStyle = '#6fbf4a'; c.fillRect(0, 70, 128, 26); c.fillStyle = '#ef5d60'; c.fillRect(30, 44, 36, 28); c.fillStyle = '#b8325a'; c.beginPath(); c.moveTo(24, 46); c.lineTo(48, 26); c.lineTo(72, 46); c.fill(); }); const m = new T.Mesh(new T.PlaneGeometry(.52, .38), new T.MeshStandardMaterial({ map: t })); m.geometry.userData.own = true; m.position.set(-1.15, 1.05, -.11); q.add(m); }
      if (p === 'eis') { bx(q, M('#f4f1ea'), [.9, .7, .5], [1.35, .35, -.5], undefined, .04); bx(q, M('#ff8fb0'), [.95, .1, .55], [1.35, .74, -.5], undefined, .03); cy(q, M('#ddd'), [.02, .02, 1.1, 6], [1.35, 1.2, -.5]); kegel(q, M('#ffd84a', { roughness: .6 }), .7, .3, [1.35, 1.8, -.5], 12); for (let i = 0; i < 3; i++) sp(q, M(['#ff8fb0', '#fff1c9', '#8a5a32'][i]), .07, [1.1 + i * .25, .82, -.4]); }
      if (p === 'theke') { bx(q, M('#c98a4a'), [1.3, .85, .5], [.62, .43, -.05], undefined, .04); bx(q, M('#f4ead2'), [1.35, .05, .55], [.62, .87, -.05], undefined, .02); for (let i = 0; i < 5; i++) sp(q, M('#d9a35c', { roughness: .8 }), .07, [.2 + i * .2, .93, -.05], [1.2, .7, 1]); }
    }
    function szene(g, s) {
      if (g.req) { g.root.remove(g.req); K.trash(g.req); } g.wolke = g.becher = g.pfuetze = g.kiste = g.turm = null;
      g.draussen.visible = s.o === 'draussen'; g.drinnen.visible = !g.draussen.visible;
      if (g.du2) { g.du2.visible = false; } if (g.anderer) g.anderer.visible = false;
      const f = g.leute[s.wer] ||= person(s.wer); g.root.add(f); f.visible = true; g.anderer = f;
      const hinter = s.p === 'theke'; f.position.set(.62, 0, hinter ? -.45 : .1); f.rotation.y = hinter ? -.2 : -.55; g.du.position.set(-.62, 0, .1); g.du.rotation.set(0, .55, 0);
      requisit(g, s); g.ts = 0; g.s = s;
    }
    function karte(g) {
      const s = g.s, nam = schwester(), n = g.runde.length;
      g.phase = 'wahl'; g.ordnung = misch(s.w.map((_, i) => i)).slice(0, Klasse.stufe() <= 2 ? 3 : 4);
      zeig(`<div class="pult hj-pult hj-ent"><div class="hj-punkte" aria-hidden="true">${g.runde.map((_, i) => `<i class="${i < g.nr ? 'da' : i === g.nr ? 'jetzt' : ''}"></i>`).join('')}</div><p class="hj-sit">${esc(A(s.t, nam))}</p><h2>Was möchtest du tun?</h2><div class="hj-wahl">${g.ordnung.map(i => `<button class="hj-antw" data-g="a${i}">${esc(A(s.w[i][0], nam))}</button>`).join('')}</div></div>`, g);
      if ((s.wer === 'oma' || s.wer === 'opa') && typeof Familie !== 'undefined' && S.ton) Familie.lies(s.wer, s.t, { el: Spiel.gui.querySelector('.hj-sit'), wo: 'zitat-johanna' }); // Oma/Opa sprechen ihren Satz („…“) selbst
      void n;
    }
    function rueck(g, i) {
      const s = g.s, a = s.w[i], nam = schwester(), letzte = g.nr >= g.runde.length - 1; g.phase = 'rueck'; g.gut = a[1] ? 2.5 : 0; g.antwortet = a[1] ? 'jubel' : 'plaudern'; Snd.gut(a[1] ? 5 : 2);
      zeig(`<div class="pult hj-pult hj-ent hj-rueck ${a[1] ? 'gut' : 'auch'}"><div class="hj-kopf"><i aria-hidden="true"></i><b>${a[1] ? 'Das passt richtig gut!' : 'Das kannst du machen.'}</b></div><p class="hj-zitat">${esc(A(a[0], nam))}</p><p class="hj-erkl">${esc(A(a[2], nam))}</p><p class="hj-kern">${esc(A(s.k, nam))}</p><div class="reihe">${kn('andere', 'Andere Antwort')}${kn('weiter', letzte ? 'Fertig' : 'Weiter', 'gelb')}</div></div>`, g);
    }
    Spiel.neu('entschuldigen', {
      tipp: () => 'Hier gibt es kein Richtig oder Falsch. Probier ruhig mehrere Antworten aus.',
      blick: g => fenster(g, { von: [0, .2, 1], auf: [0, 1.3, 0], w: 3.4, h: 3.15 }),
      start(g) {
        g.u = g.uZ = .45; g.draussen = new T.Group(); Spiel.garten(g.draussen); g.root.add(g.draussen); g.drinnen = new T.Group(); Spiel.zimmer(g.drinnen, { wand: '#f2d9b8', boden: '#c99b5f', w: 9, d: 6 }); g.root.add(g.drinnen);
        g.du = Fig.mensch(S.wer); g.root.add(g.du); g.leute = {}; g.runde = reihum('entschuldigen', SIT, Klasse.stufe() <= 2 ? 3 : 4); g.nr = 0;
        gesehen('entschuldigen', g.runde[0]); szene(g, SIT[g.runde[0]]); karte(g);
      },
      step(g, dt) {
        g.u += (g.uZ - g.u) * Math.min(1, dt * 5); g.ts += dt; const s = g.s, t = g.ts, o = g.anderer, du = g.du; g.gut = Math.max(0, (g.gut || 0) - dt);
        let pd = g.phase === 'rueck' ? (g.gut > 0 ? 'jubel' : 'plaudern') : '', po = 'plaudern';
        if (s.a === 'stoss') { const k = sanft(Math.min(1, t / 1.1)); if (t < 1.4) { o.position.x = 2.4 - 1.78 * k; po = t < 1.1 ? 'gehen' : ''; } if (t > 1.05 && t < 1.6) du.rotation.z = Math.sin((t - 1.05) * 20) * .08 * (1.6 - t); else du.rotation.z = 0; if (t > 1.05 && !g.rums) { g.rums = 1; Snd.klack(); Spiel.wort('Rums!', v3(0, 1.4, .1)); } }
        if (s.a === 'laune') { po = 'stemmen'; if (g.wolke) { g.wolke.position.y = g.wy + Math.sin(t * 2) * .04; g.tropfen.forEach((d, i) => { d.position.y = -.15 - ((t * .8 + i * .27) % 1) * .4; }); } }
        if (s.a === 'fehler' && g.becher) { const k = sanft((t - .8) / .35); g.becher.rotation.z = k * 1.45; g.becher.position.set(.15 - k * .05, .65 - k * .03, .35); g.pfuetze.scale.set(Math.max(.01, sanft((t - 1) / .8)), 1, Math.max(.01, sanft((t - 1) / .8))); if (t > .85 && !g.rums) { g.rums = 1; Snd.matsch?.(); } }
        if (s.a === 'selbst' && g.turm) { if (t > .9 && !g.rums) { g.rums = 1; Snd.klack(); Spiel.wort('Hoppla!', v3(0, 1.3, .3)); } const k = sanft((t - .9) / .6); g.turm.forEach((b, i) => { const a = b.userData.a; b.position.set(a.x + k * (.12 + i * .09) * (i % 2 ? 1 : .6), .07 + (a.y - .07) * (1 - k), a.z + k * (i % 3 - 1) * .12); b.rotation.set(0, k * i * .4, k * (i % 2 ? -1 : 1) * 1.2 * Math.min(1, i / 3)); }); pd = pd || (t > .7 && t < 1.2 ? 'gehen' : ''); }
        if (s.a === 'hilfe') { pd = pd || 'stemmen'; if (g.kiste) g.kiste.rotation.z = Math.sin(t * 5) * .03; }
        if (s.a === 'muede') po = 'bauch';
        if (s.a === 'gewinn') { pd = pd || 'jubel'; po = ''; }
        if (s.a === 'pause') { pd = pd || 'spielen'; po = 'winken'; }
        if (s.a === 'lob' || s.a === 'frage') po = 'plaudern';
        if (s.a === 'meinung' && t > .4 && !g.rums) { g.rums = 1; Spiel.wort('Super Film!', v3(-.6, 1.85, .1)); setTimeout(() => Spiel.g === g && Spiel.wort('Langweilig!', v3(.6, 1.85, .1)), 1100); }
        if (s.a === 'vordraengeln') { const k = sanft(Math.min(1, t / 1)); o.position.set(1.6 - .8 * k, 0, -.2 + .1 * k); po = t < 1 ? 'gehen' : ''; }
        posiere(du, pd, g.t); posiere(o, po, g.t + 1.3);
      },
      knopf(g, w) {
        if (w === 'andere') return karte(g);
        if (/^a\d+$/.test(w)) return rueck(g, +w.slice(1));
        if (w === 'weiter') {
          g.nr++; if (g.nr >= g.runde.length) { g.fakt = zieh('entschuldigen', 'ende', ENDE_ENT); return Spiel.ende(1, 'Gut nachgedacht!'); }
          gesehen('entschuldigen', g.runde[g.nr]); g.rums = 0; szene(g, SIT[g.runde[g.nr]]); karte(g);
        }
      },
    });
  }

  // ========== 03.4 Der Rucksack der Sorgen ==========
  // Sorgen sind Steine. Ziehen: in den eigenen Rucksack, bei der Figur lassen oder zu Oma (Erwachsene helfen). Jede Wahl ist erlaubt.
  const BOT = ['Ich darf anderen helfen.', 'Ich muss nicht alle Probleme lösen.', 'Ich bin nicht für jede schlechte Laune verantwortlich.', 'Ich darf auch auf mich selbst achten.', 'Ich darf meine eigenen Bedürfnisse wichtig nehmen.', 'Ich kann mir Unterstützung von Erwachsenen holen.'];
  // Stein: [Aufschrift, Gewicht 1 bis 3, wo er am leichtesten hingehört, Botschaft]
  const GAESTE = [
    { k: 'mia', n: 'Mia', s: [['Ist aufgeregt wegen dem Mathetest', 1, 'tragen', 0], ['Ist sauer, weil sie verloren hat', 2, 'bleiben', 2], ['Hat ihre Trinkflasche vergessen', 1, 'tragen', 0], ['Ist neidisch auf deine neuen Schuhe', 2, 'bleiben', 2], ['Will, dass du nur noch mit ihr spielst', 2, 'bleiben', 4]] },
    { k: 'ben', n: 'Ben', s: [['Hat richtig schlechte Laune', 2, 'bleiben', 2], ['Will, dass du seine Hausaufgaben machst', 3, 'bleiben', 4], ['Kriegt seinen Ranzen nicht zu', 1, 'tragen', 0], ['Hat Angst vor dem Vorlesen morgen', 2, 'bleiben', 1], ['Ist beleidigt, weil er nicht gewonnen hat', 2, 'bleiben', 2]] },
    { k: 'nachbar', n: 'Herr Wendt', s: [['Findet seine Brille nicht', 1, 'tragen', 0], ['Ärgert sich über das Wetter', 2, 'bleiben', 2], ['Seine Einkaufstüte ist so schwer', 1, 'tragen', 0], ['Schimpft, weil die Mülltonne voll ist', 2, 'bleiben', 2], ['Möchte, dass du jeden Tag sein Auto wäschst', 3, 'bleiben', 4]] },
    { k: 'tyson', n: 'Tyson', s: [['Sein Ball liegt unter dem Busch', 1, 'tragen', 0], ['Will schon wieder Futter, obwohl er gefressen hat', 2, 'bleiben', 1], ['Seine Windel ist verrutscht, und er braucht Hilfe', 1, 'tragen', 0], ['Ist beleidigt, weil die Katze ihn angefaucht hat', 1, 'bleiben', 2], ['Will auf dein Bett, obwohl er nicht darf', 2, 'bleiben', 3]] },
    { k: 'wolki', n: 'Wolki', s: [['Ist traurig, weil sie heute regnen muss', 2, 'bleiben', 1], ['Hat ein bisschen Angst vor dem Donner', 1, 'tragen', 0], ['Findet ihre Schäfchenwolken-Freunde nicht', 1, 'tragen', 0], ['Ist sauer, weil der Wind sie dauernd schubst', 2, 'bleiben', 2], ['Möchte, dass du den ganzen Tag mit ihr fliegst', 2, 'bleiben', 3]] },
    { k: 'schwester', n: '§', s: [['Ist wütend, weil ihr Turm umgefallen ist', 2, 'bleiben', 2], ['Will sofort spielen, obwohl du müde bist', 2, 'bleiben', 3], ['Braucht Hilfe beim Schuhe-Zubinden', 1, 'tragen', 0], ['Ist traurig, weil ihre Freundin keine Zeit hat', 2, 'bleiben', 1], ['Will, dass du für sie aufräumst', 2, 'bleiben', 4]] },
    { k: 'emma', n: 'Emma', s: [['Zu Hause streiten alle ganz laut, sie kann nicht schlafen', 3, 'erwachsen', 5], ['Braucht einen Stift', 1, 'tragen', 0], ['Ein großes Kind nimmt ihr jeden Tag das Pausengeld weg', 3, 'erwachsen', 5], ['Ihr Opa ist sehr krank, sie macht sich große Sorgen', 3, 'erwachsen', 5], ['Hat ihr Lieblingshaargummi verloren', 1, 'tragen', 0], ['Ist enttäuscht, weil das Eis alle ist', 1, 'bleiben', 2]] },
    { k: 'lio', n: 'Lio', s: [['Wird in der Pause immer wieder geärgert', 3, 'erwachsen', 5], ['Ist müde und quengelig', 1, 'bleiben', 2], ['Jemand schreibt ihm gemeine Nachrichten aufs Handy', 3, 'erwachsen', 5], ['Hat sich verlaufen und findet nicht nach Hause', 3, 'erwachsen', 5], ['Sein Schnürsenkel ist offen', 1, 'tragen', 0], ['Ärgert sich, weil sein Stift leer ist', 1, 'bleiben', 2]] },
    // Vielfalt: weitere Gäste (nur Leute, die es schon als Figur gibt)
    { k: 'lehrerin', n: 'Frau Sommer', s: [['Hat ihre Kreide fallen lassen', 1, 'tragen', 0], ['Ist genervt, weil die Klasse so laut ist', 2, 'bleiben', 2], ['Hat einen riesigen Stapel Hefte zum Korrigieren', 2, 'bleiben', 1], ['Sucht jemanden, der die Blumen gießt', 1, 'tragen', 0]] },
    { k: 'verkaeuferin', n: 'Frau Becker', s: [['Ihr ist eine Tüte Brötchen heruntergefallen', 1, 'tragen', 0], ['Ist gestresst, weil die Schlange so lang ist', 2, 'bleiben', 2], ['Ärgert sich, weil der Ofen streikt', 2, 'bleiben', 1]] },
    { k: 'lars', n: 'Onkel Lars', s: [['Findet seinen Autoschlüssel nicht', 1, 'tragen', 0], ['Hat die Würstchen anbrennen lassen', 2, 'bleiben', 1], ['Hat einen Termin vergessen und ist brummig', 2, 'bleiben', 2], ['Will, dass du ganz allein den Garten umgräbst', 3, 'bleiben', 4]] },
    { k: 'opa', n: 'Opa', s: [['Kann die kleine Schrift in der Zeitung nicht lesen', 1, 'tragen', 0], ['Ist traurig, weil sein Fußballverein verloren hat', 2, 'bleiben', 2], ['Ärgert sich über sein neues Handy', 2, 'bleiben', 1]] },
    { k: 'mama', n: 'Mama', s: [['Braucht Hilfe beim Tischdecken', 1, 'tragen', 0], ['Ist müde nach einem langen Arbeitstag', 2, 'bleiben', 2], ['Überlegt, wie sie alles schaffen soll', 2, 'bleiben', 1]] },
  ];
  // Große Sorgen (zu Oma) haben eigene Gäste. Je Besuch zwei Steine, ohne Wiederholung je Gast; bei großen Sorgen ist genau ein großer Stein dabei.
  const istGross = gast => gast.s.some(t => t[2] === 'erwachsen'), GROSS = GAESTE.map((x, i) => istGross(x) ? i : -1).filter(i => i >= 0), KLEIN = GAESTE.map((_, i) => i).filter(i => !GROSS.includes(i));
  function steineFuer(i) {
    const s = GAESTE[i].s, gr = s.map((t, k) => t[2] === 'erwachsen' ? k : -1).filter(k => k >= 0), kl = s.map((_, k) => k).filter(k => !gr.includes(k)), sg = 'g' + i + 'gross', sk = 'g' + i;
    const w = gr.length ? [...reihum('rucksack', s, 1, sg, gr), ...reihum('rucksack', s, 1, sk, kl)] : reihum('rucksack', s, 2, sk, kl);
    for (const k of w) gesehen('rucksack', k, gr.includes(k) ? sg : sk);
    return misch(w).map(k => s[k]);
  }
  // Rückmeldungen je Steinart und Ort, mehrere Fassungen, die reihum kommen
  const RE = {
    tragen: {
      rucksack: ['Das kannst du gut tragen. Helfen fühlt sich schön an.', 'Ein kleiner Stein, ganz leicht für dich. Schön, dass du hilfst.', 'Das schaffst du locker. Kleine Hilfe, große Freude.', 'Helfen darfst du, wenn es leicht ist. Und das hier ist leicht.'],
      bleiben: ['Das darf auch bei $ bleiben. Du hättest hier leicht helfen können, aber du musst nicht.', 'Auch okay. $ schafft das bestimmt. Helfen wäre hier aber ganz leicht gewesen.', 'Du musst nicht. Wenn du magst, könntest du hier aber ganz leicht helfen.'],
      oma: ['Oma hilft gern. Das hier könntest du sogar selbst schaffen, wenn du magst.', 'Oma nimmt ihn gern. Kleine Steine schaffst du aber auch allein.', 'Fragen ist nie falsch. Das hier ist aber so leicht, das kannst du auch selbst.'] },
    bleiben: {
      rucksack: ['Das ist lieb von dir. Aber dieser Stein darf bei $ bleiben. Helfen kannst du trotzdem: einfach zuhören.', 'Du hast ein großes Herz. Aber das musst du nicht für $ tragen. Zuhören reicht.', 'Lieb gemeint! Dieser Stein gehört aber zu $. Du darfst ihn wieder herausnehmen.', 'Das musst du nicht für $ lösen. Du darfst den Stein zurücklegen.'],
      bleiben: ['Genau. Der darf bei $ bleiben. Zuhören kannst du trotzdem.', 'Richtig gut. Das kann $ selbst tragen. Freundlich sein kannst du trotzdem.', 'Ja. Nicht jeder Stein ist deine Aufgabe. Nett sein darfst du trotzdem.', 'Prima. $ darf auch mal schlechte Laune haben, und du darfst trotzdem fröhlich sein.'],
      oma: ['Oma hört auch gern zu. Aber dieser Stein darf ruhig bei $ bleiben.', 'Oma ist lieb. Für diesen Stein braucht es sie aber gar nicht. Der darf bei $ bleiben.', 'Das geht. Aber dieser Stein ist gar nicht so schwer. $ schafft das selbst.'] },
    erwachsen: {
      rucksack: ['Du hast ein großes Herz. Aber dieser Stein ist zu schwer für ein Kind. Gib ihn lieber Oma, sie kann wirklich helfen.', 'Puh, der ist zu schwer für dich. Große Sorgen gehören zu Erwachsenen. Bring ihn lieber zu Oma.', 'So lieb von dir! Aber so eine große Sorge musst du nicht allein tragen. Oma kann helfen.'],
      bleiben: ['Das ist eine große Sorge. Da ist es gut, wenn ein Erwachsener Bescheid weiß. Sag zu $: Komm, wir fragen Oma.', 'Das ist zu schwer für $ allein. Gut wäre: zusammen zu einem Erwachsenen gehen.', 'Bei so einer großen Sorge sollte ein Erwachsener Bescheid wissen. Ihr könnt zusammen zu Oma gehen.'],
      oma: ['Genau richtig. Große Sorgen gehören zu Erwachsenen. Die können wirklich helfen.', 'Super! Oma weiß jetzt Bescheid und kann helfen. Das ist kein Petzen, das ist Hilfe holen.', 'Richtig! Hilfe holen ist stark. Oma kümmert sich darum.'] },
  };
  const TSCHUESS = ['Danke, dass du da warst!', 'Bis bald!', 'Schön, dass du zugehört hast!', 'Das hat gutgetan. Tschüss!', 'Mit dir ist es immer schön.', 'Bis zum nächsten Mal!', 'Danke für deine Zeit!', 'Du bist eine gute Zuhörerin!'];
  const HOER = ['Danke, dass du mir zuhörst. Das hilft mir schon.', 'Schön, dass du da bist. Jetzt fühlt es sich leichter an.', 'Es tut gut, das mal zu erzählen.', 'Danke fürs Zuhören. Du musst gar nichts lösen.', 'Puh, jetzt ist mir schon wohler.', 'Wie lieb, dass du dir Zeit für mich nimmst.'];
  function wolkeFigur() {
    const q = new T.Group(), k = new T.Group(), w = M('#ffffff', { roughness: .85, e: '#dfe9ff', emissiveIntensity: .25 }); q.add(k); k.position.y = 1.05;
    for (const [x, y, z, r] of [[0, 0, 0, .32], [.28, -.05, 0, .24], [-.28, -.04, 0, .25], [.13, .18, -.04, .22], [-.15, .16, -.03, .2], [0, -.12, .08, .24]]) sp(k, w, r, [x, y, z]);
    for (const s of [-1, 1]) { sp(k, M('#1d2340', { roughness: .3 }), .045, [s * .1, .03, .3]); sp(k, M('#ffffff'), .014, [s * .1 + .015, .05, .34]); sp(k, M('#ff9fb6', { roughness: .8 }), .045, [s * .19, -.05, .26], [1, .6, .4]); }
    to(k, M('#1d2340'), [.05, .012, PI], [0, -.06, .31], [0, 0, 0]);
    const tr = [0, 1, 2, 3, 4].map(i => cp(q, M('#7fc3ff', { roughness: .2 }), [.02, .035], [-.2 + i * .1, .7, .05]));
    q.userData.pose = (a, t) => { k.position.y = 1.05 + Math.sin(t * 2) * .05; k.rotation.z = Math.sin(t * 1.3) * .05; tr.forEach((d, i) => { d.position.y = .75 - ((t * .7 + i * .21) % 1) * .65; }); };
    return q;
  }
  function rucksackModell() {
    const q = new T.Group(), st = M('#e86a5a', { roughness: .85, art: 'stoff' }), d = M('#c44c40', { roughness: .85, art: 'stoff' }), ri = M('#3b2f45', { roughness: 1 });
    bx(q, st, [.62, .62, .42], [0, .31, 0], undefined, .14); bx(q, d, [.44, .26, .08], [0, .22, .23], undefined, .05); bx(q, M('#ffd84a'), [.2, .03, .02], [0, .33, .275]);
    cy(q, ri, [.26, .26, .02, 24], [0, .625, 0], undefined).scale.set(1, 1, .7);
    const k = bx(q, d, [.6, .06, .36], [0, .66, -.3], [-1.1, 0, 0], .03); void k;
    for (const s of [-1, 1]) bx(q, M('#3f6fd1', { roughness: .8, art: 'stoff' }), [.07, .5, .03], [s * .18, .32, -.22], undefined, .02);
    herz3d(q, '#ff8fb0', .06, [.15, .45, .23], [0, 0, 0], .2);
    return q;
  }
  function steinMesh(w) { const r = [.15, .19, .23][w - 1], g = new T.IcosahedronGeometry(r, 1); g.userData.own = true; const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * (1 + Math.sin(i * 3.1) * .08), p.getY(i) * .75, p.getZ(i) * (1 + Math.cos(i * 2.3) * .08)); g.computeVertexNormals(); const c = ['#9aa3b5', '#8a93a8', '#7b8399'][w - 1]; const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: K.col(c), roughness: .8, flatShading: true })); m.castShadow = true; m.userData.r = r * .75; return m; }
  Herz.neu({ id: 'rucksack', name: 'Der Rucksack der Sorgen', kurz: 'Welche Sorgen trägst du, welche dürfen bleiben?', fuer: 'johanna', feld: 'staerke', bild: () => World.foto(`hj-ruck-${S.wer}`, () => { const q = new T.Group(), f = Fig.mensch(S.wer), r = rucksackModell(); f.position.set(-.35, 0, 0); f.rotation.y = .4; r.position.set(.45, 0, .25); r.rotation.y = -.4; q.add(f, r); for (let i = 0; i < 3; i++) { const s = steinMesh(i + 1); s.position.set(.35 + i * .13, .72 + i * .06, .25); q.add(s); } return q; }, { px: 320 }) });
  {
    const Z = { rucksack: [-1.0, 1.55], bleiben: [1.0, 1.55], oma: [0, -.3] }, RZ = .62;
    const name = gast => gast.n.replace('§', schwester());
    function zoneBei(x, z) { let b = null, bd = 1e9; for (const k in Z) { const d = Math.hypot(x - Z[k][0], z - Z[k][1]); if (d < RZ && d < bd) { b = k; bd = d; } } return b; }
    function platz(g, k, s) { const l = g.steine.filter(t => t.zone === k && t !== s), i = l.length, [x, z] = Z[k]; if (k === 'rucksack') return v3(x + (i % 3 - 1) * .15, .7 + Math.floor(i / 3) * .13, z + (i % 2) * .06); if (k === 'oma') return v3(x + (i % 3 - 1) * .16, .42 + Math.floor(i / 3) * .12, z); return v3(x + (i % 3 - 1) * .2 - .1, s.m.userData.r, z + Math.floor(i / 3) * .18); }
    const gewicht = g => g.steine.filter(s => s.zone === 'rucksack').reduce((a, s) => a + s.w, 0);
    /* Schilder bleiben ganz im Bild */
    let rechts = 0;
    const randX = (x, el) => { const h = el.offsetWidth / 2, b = rechts || Spiel.gui.clientWidth || innerWidth; return h ? Math.max(h + 4, Math.min(b - h - 4, x)) : x; };
    /* Im Querformat steht das Pult rechts: Schilder enden davor */
    function messeRand(g) { const gr = Spiel.gui.getBoundingClientRect(), pr = g.pult?.getBoundingClientRect(); rechts = pr && pr.width && pr.left - gr.left > gr.width * .4 ? pr.left - gr.left : gr.width; }
    function label(s) { const d = document.createElement('div'); d.className = 'hj-sl w' + s.w; d.textContent = s.text; Spiel.gui.append(d); return d; }
    function zonenSchilder(g) { for (const k in Z) { const d = document.createElement('div'); d.className = 'hj-zl ' + k; Spiel.gui.append(d); g.zl[k] = d; } g.zl.oma.textContent = 'Zu Oma: Erwachsene helfen'; g.zl.rucksack.textContent = 'Mein Rucksack'; }
    function pult(g, h) { g.pult?.remove(); const d = document.createElement('div'); d.className = 'pult hj-pult hj-ruck'; d.innerHTML = h; Spiel.gui.append(d); g.pult = d; messe(g, d); }
    function besuch(g) {
      const gast = GAESTE[g.runde[g.nr]]; g.gast = gast; g.zl.bleiben.textContent = `Darf bei ${name(gast)} bleiben`; gesehen('rucksack', g.runde[g.nr], istGross(gast) ? 'gross' : 'weg'); g.gs = steineFuer(g.runde[g.nr]);
      const f = gast.k === 'wolki' ? wolkeFigur() : person(gast.k); f.position.set(3.2, 0, .45); f.rotation.y = -1.2; if (gast.k === 'tyson') f.scale.setScalar(.62); g.root.add(f); g.fig = f; g.ankunft = 0; g.gehoert = 0; g.phase = 'kommt';
      pult(g, `<p class="hj-ruck-text"><b>${esc(name(gast))}</b> kommt vorbei …</p>`);
    }
    function steineAus(g) {
      const gast = g.gast; g.gs.forEach(([text, w, soll, b], i) => { const m = steinMesh(w); m.position.set(1.2, 1.1, .2); g.root.add(m); const s = { m, w, text, soll, b, gast, i, zone: null, art: 'flug', von: m.position.clone(), nach: v3(-.8 + i * 1.55, m.userData.r, .9), t: -i * .35, v: v3(0, 0, 0), dreh: v3(0, 0, 0) }; s.el = label(s); g.steine.push(s); });
      g.phase = 'sortieren'; Snd.blub?.();
      pult(g, `<p class="hj-ruck-text"><b>${esc(name(gast))}</b> hat ${g.gs.length === 1 ? 'einen Sorgenstein' : 'Sorgensteine'} dabei. Zieh jeden Stein dorthin, wo er für dich passt.</p>${kn('hoeren', 'Erst mal zuhören', 'hell', 'breit')}`);
    }
    function gelandet(g, s) {
      Snd.klack(); Snd.buzz(15); if (s.zone === 'rucksack') g.quetsch = .25;
      if (g.phase === 'ende') return schluss(g); // Schlussseite: der Knopf zum Fertigwerden bleibt immer da
      if (g.phase !== 'sortieren' || !g.fig) return; // der Gast geht oder kommt gerade: jetzt gibt es nichts zu verabschieden
      const gast = s.gast, re = zieh('rucksack', 're-' + s.soll + '-' + s.zone, RE[s.soll][s.zone]).replace(/\$/g, name(gast)), passt = (s.soll === 'tragen' && s.zone === 'rucksack') || (s.soll === 'bleiben' && s.zone === 'bleiben') || (s.soll === 'erwachsen' && s.zone === 'oma');
      g.gezeigt.add(s.b); if (s.zone === 'oma') g.gezeigt.add(5); const offen = g.steine.filter(t => t.gast === gast && !t.zone).length, schwer = gewicht(g) >= 5;
      let h = `<div class="hj-rueck ${passt ? 'gut' : 'auch'}"><p class="hj-erkl">${esc(re)}</p><p class="hj-kern">${esc(BOT[s.b])}</p>`;
      if (schwer && !g.schwerGesagt) { g.schwerGesagt = 1; g.gezeigt.add(3); h += `<p class="hj-kern">Puh, dein Rucksack wird schwer! ${s.b === 3 ? '' : esc(BOT[3]) + ' '}Du darfst Steine wieder herausnehmen.</p>`; }
      const gross = g.steine.find(t => t !== s && t.soll === 'erwachsen' && t.zone === 'rucksack' && t.art === 'ruht');
      if (gross) { g.gezeigt.add(5); h += `<p class="hj-kern hj-oma-hin">Der große Stein von ${esc(name(gross.gast))} liegt noch in deinem Rucksack. Er ist zu schwer für ein Kind. Gib ihn lieber Oma, sie kann wirklich helfen.</p>`; }
      h += '</div>' + (offen ? '' : `<div class="reihe">${g.gehoert ? '' : kn('hoeren', 'Zuhören')}${kn('weiter', 'Tschüss sagen', 'gelb')}</div>`);
      pult(g, h);
    }
    function abschied(g) {
      if (!g.fig || g.phase !== 'sortieren') return; // schon verabschiedet
      const gast = g.gast, f = g.fig, mit = g.steine.filter(s => s.gast === gast && (s.zone === 'bleiben' || !s.zone));
      g.geht = { f, t: 0, mit }; for (const s of mit) { s.art = 'mit'; s.el.remove(); }
      for (const s of g.steine.filter(t => t.zone === 'oma' && !t.weg)) { s.weg = 1; s.art = 'oma'; s.t = 0; s.el.remove(); }
      g.steine = g.steine.filter(s => !mit.includes(s)); g.fig = null; g.nr++; g.weiterIn = 1.6; pult(g, `<p class="hj-ruck-text">${esc(name(gast))} winkt dir zu. ${zieh('rucksack', 'tschuess', TSCHUESS)}</p>`);
    }
    function schluss(g) {
      g.phase = 'ende'; for (let i = 0; i < 6; i++) g.gezeigt.add(i); const w = gewicht(g);
      pult(g, `<h2>Was dein Rucksack weiß</h2><ul class="hj-bot">${BOT.map(b => `<li>${esc(b)}</li>`).join('')}</ul><p class="hj-klein">${w ? 'Du darfst deinen Rucksack jetzt ausleeren. Du musst nichts mitnehmen.' : 'Dein Rucksack ist ganz leicht. Schön!'}</p>${kn('leeren', w ? 'Rucksack ausleeren und fertig' : 'Fertig', 'gelb', 'breit')}`);
    }
    Spiel.neu('rucksack', {
      tipp: () => 'Zieh die Sorgensteine mit dem Finger. Jede Wahl ist erlaubt.',
      blick: g => fenster(g, { von: [0, .78, 1], auf: [0, .55, .55], w: 3.9, h: 3.7 }),
      start(g) {
        g.u = g.uZ = .25; g.steine = []; g.zl = {}; g.gezeigt = new Set(); g.quetsch = 0; Spiel.garten(g.root);
        g.du = Fig.mensch(S.wer); g.du.position.set(-1.2, 0, .55); g.du.rotation.y = .45; g.root.add(g.du);
        g.ruck = rucksackModell(); g.ruck.position.set(Z.rucksack[0], 0, Z.rucksack[1]); g.ruck.rotation.y = .3; g.root.add(g.ruck);
        g.oma = person('oma'); g.oma.position.set(0, 0, -.95); g.root.add(g.oma);
        const korb = new T.Group(); cy(korb, M('#c9965a', { roughness: .95 }), [.34, .26, .34, 20], [0, .17, 0]); to(korb, M('#a8743f'), [.34, .035], [0, .34, 0], [PI / 2, 0, 0]); to(korb, M('#a8743f'), [.3, .025, PI], [0, .34, 0]); korb.position.set(Z.oma[0], 0, Z.oma[1]); g.root.add(korb);
        g.ringe = {}; for (const [k, c] of [['rucksack', '#ff8fb0'], ['bleiben', '#7fc3ff'], ['oma', '#8fe07a']]) { const r = new T.Mesh(new T.RingGeometry(RZ * .82, RZ, 48), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .9, depthWrite: false, toneMapped: false })); r.geometry.userData.own = true; r.rotation.x = -PI / 2; r.position.set(Z[k][0], .02, Z[k][1]); for (const [i, j] of [[.77, .82], [1, 1.05]]) { const h = new T.Mesh(new T.RingGeometry(RZ * i, RZ * j, 48), new T.MeshBasicMaterial({ color: 0x14224b, transparent: true, opacity: .8, depthWrite: false })); h.geometry.userData.own = true; r.add(h); } g.root.add(r); g.ringe[k] = r; }
        zonenSchilder(g); const erw = reihum('rucksack', GAESTE, 1, 'gross', GROSS)[0], rest = reihum('rucksack', GAESTE, 3, 'weg', KLEIN); g.runde = [rest[0], rest[1], erw, rest[2]]; g.nr = 0; besuch(g);
        const l = begleiter(); if (l) { l.position.set(-.75, 0, -.55); l.rotation.y = .3; l.scale.multiplyScalar(.8); g.root.add(l); g.loewe = l; }
      },
      step(g, dt) {
        g.u += (g.uZ - g.u) * Math.min(1, dt * 5); const w = gewicht(g), t = g.t;
        // Rucksack wird sichtbar schwer und quetscht sich beim Landen
        g.quetsch = Math.max(0, g.quetsch - dt); const q = Math.sin(g.quetsch * 25) * g.quetsch * .4; g.ruck.scale.set(1 + w * .05 + q, 1 + w * .04 - q, 1 + w * .05 + q); g.ruck.position.y = -Math.min(.08, w * .012);
        posiere(g.du, w >= 5 ? 'schwindel' : g.gehoert > 0 ? 'plaudern' : '', t); g.du.rotation.z = w >= 5 ? Math.sin(t * 2.4) * .05 : 0;
        posiere(g.oma, g.steine.some(s => s.art === 'oma') ? 'winken' : '', t + 2); posiere(g.loewe, '', t); if (g.loewe) g.loewe.visible = g.gast?.k !== 'tyson'; // Tyson kommt selbst zu Besuch: dann kein zweiter Tyson
        if (g.fig) { const f = g.fig; if (g.phase === 'kommt') { g.ankunft += dt / 1.6; const k = sanft(Math.min(1, g.ankunft)); f.position.x = 3.2 - 2.05 * k; f.rotation.y = -1.2 + .7 * k; posiere(f, g.ankunft < 1 ? 'gehen' : '', t); if (g.ankunft >= 1.15) steineAus(g); } else posiere(f, g.gehoert > 0 ? 'jubel' : 'plaudern', t); }
        if (g.herz) { g.herz.t += dt; const h = g.herz; h.m.position.y += dt * .5; h.m.rotation.y += dt * 2; h.m.material.opacity = Math.max(0, 1 - h.t / 1.8); if (h.t > 1.8) { g.root.remove(h.m); g.herz = null; } }
        g.gehoert = Math.max(0, g.gehoert - dt * .25);
        if (g.geht) { const G = g.geht; G.t += dt / 1.6; const k = sanft(G.t); G.f.position.x = 1.15 + k * 2.2; G.f.rotation.y = .4 + k * .8; posiere(G.f, 'gehen', t); for (const s of G.mit) s.m.position.lerp(v3(G.f.position.x, .2, G.f.position.z + .4), Math.min(1, dt * 6)); if (G.t >= 1) { g.root.remove(G.f); for (const s of G.mit) { g.root.remove(s.m); s.m.geometry.dispose(); } g.geht = null; } }
        if (g.weiterIn > 0 && (g.weiterIn -= dt) <= 0) { if (g.nr < g.runde.length) besuch(g); else schluss(g); }
        messeRand(g);
        const zp = {}; for (const k in g.ringe) { const an = g.halt && zoneBei(g.halt.m.position.x, g.halt.m.position.z) === k; g.ringe[k].material.opacity = an ? .8 + Math.sin(t * 10) * .2 : .9; const [x, z] = Z[k], [sx, sy] = Spiel.ort(k === 'oma' ? v3(x, .66, z) : v3(x, 0, z + RZ * .9)); zp[k] = [randX(sx, g.zl[k]), sy]; g.zl[k].classList.toggle('an', !!an); }
        // Die zwei Schilder unten dürfen sich nicht überdecken (quer liegen die Ringe eng): auseinanderschieben, sonst das rechte eine Zeile tiefer
        { const a = g.zl.rucksack, b = g.zl.bleiben, pa = zp.rucksack, pb = zp.bleiben, ab = (a.offsetWidth + b.offsetWidth) / 2 + 8; if (pb[0] - pa[0] < ab && Math.abs(pa[1] - pb[1]) < 30) { pa[0] = randX((pa[0] + pb[0]) / 2 - ab / 2, a); pb[0] = randX(pa[0] + ab, b); if (pb[0] - pa[0] < ab - 1) { const [x, z] = Z.bleiben, [sx, sy] = Spiel.ort(v3(x, 0, z - RZ * 1.05)); zp.bleiben = [randX(sx, b), sy, 1]; } } }
        // Passt es trotzdem nicht nebeneinander, steht das rechte Schild über seinem Ring
        for (const k in zp) g.zl[k].style.transform = `translate(${zp[k][0]}px,${zp[k][1]}px) translate(-50%,${k === 'oma' || zp[k][2] ? '-100%' : '0'})`;
        for (const s of g.steine) {
          const m = s.m;
          if (s.art === 'flug') { s.t += dt / .55; const k = klemm(s.t, 0, 1); if (s.t > 0) { m.position.lerpVectors(s.von, s.nach, k); m.position.y += Math.sin(PI * k) * .6; m.rotation.x += dt * 6; } if (s.t >= 1) { m.position.copy(s.nach); s.art = 'ruht'; if (s.zone) gelandet(g, s); } }
          else if (s.art === 'halten') { const z = s.ziel, ax = m.position.x, az = m.position.z; m.position.lerp(z, Math.min(1, dt * 14)); s.v.set((m.position.x - ax) / Math.max(dt, .001), 0, (m.position.z - az) / Math.max(dt, .001)); m.rotation.z = klemm(-s.v.x * .08, -.6, .6); m.rotation.x = klemm(s.v.z * .08, -.6, .6); }
          else if (s.art === 'fall') { s.v.y -= 9.8 * dt; m.position.addScaledVector(s.v, dt); m.rotation.x += s.dreh.x * dt; m.rotation.z += s.dreh.z * dt; const r = m.userData.r; if (m.position.y < r) { m.position.y = r; if (Math.abs(s.v.y) > .8) { Snd.klack(); s.v.y *= -.35; s.v.x *= .6; s.v.z *= .6; s.dreh.multiplyScalar(.5); } else { s.art = 'ruht'; s.v.set(0, 0, 0); } } m.position.x = klemm(m.position.x, -2.2, 2.2); m.position.z = klemm(m.position.z, -1.2, 1.8); }
          else if (s.art === 'oma') { s.t += dt; m.position.lerp(v3(Z.oma[0], .5, Z.oma[1]), Math.min(1, dt * 3)); m.scale.setScalar(Math.max(.01, 1 - s.t / 1.2)); if (s.t > 1.2) { s.art = 'fort'; g.root.remove(m); } }
          if (s.el && s.art !== 'fort') { const un = s.i % 2 === 1 && s.art !== 'halten', [x, y] = Spiel.ort(v3(m.position.x, m.position.y + (un ? -m.userData.r - .04 : m.userData.r + .06), m.position.z)); s.el.style.transform = `translate(${randX(x, s.el)}px,${y}px) translate(-50%,${un ? '0' : '-100%'})`; s.el.classList.toggle('hj-u', un); s.el.classList.toggle('halt', s.art === 'halten'); s.el.classList.toggle('drin', !!s.zone && s.art === 'ruht'); }
        }
        g.steine = g.steine.filter(s => s.art !== 'fort');
      },
      down(g, p) {
        if (g.phase !== 'sortieren' && g.phase !== 'ende') return; let best = null, bd = 60;
        const hit = Spiel.triff(p, g.steine.filter(s => s.art === 'ruht' || s.art === 'fall').map(s => s.m)); if (hit) { let o = hit.object; best = g.steine.find(s => s.m === o); }
        if (!best) for (const s of g.steine) { if (s.art !== 'ruht' && s.art !== 'fall') continue; const [x, y] = Spiel.ort(s.m.position), d = Math.hypot(x - p.x, y - p.y); if (d < bd) { bd = d; best = s; } }
        if (!best) return; best.art = 'halten'; best.vorher = best.zone; best.zone = null; best.ziel = best.m.position.clone(); g.halt = best; Snd.wisch?.(); this.move(g, p);
      },
      move(g, p) { const s = g.halt; if (!s) return; const e = Spiel.ebene(p, .55); if (!e) return; s.ziel.set(klemm(e.x, -2.2, 2.2), .55, klemm(e.z, -1.2, 1.8)); },
      up(g) {
        const s = g.halt; if (!s) return; g.halt = null; const k = zoneBei(s.m.position.x, s.m.position.z);
        if (k) { s.zone = k; s.art = 'flug'; s.t = 0; s.von = s.m.position.clone(); s.nach = platz(g, k, s); s.weg = 0; }
        else { s.art = 'fall'; s.v.y = .5; s.dreh.set(s.v.z * 2, 0, -s.v.x * 2); if (g.phase === 'ende') schluss(g); else if (s.vorher && g.phase === 'sortieren' && g.fig) pult(g, `<p class="hj-ruck-text">Der Stein liegt jetzt neben dir. Zieh ihn dorthin, wo er für dich passt.</p>`); }
      },
      knopf(g, w) {
        if (w === 'hoeren') { g.gehoert = 1; const m = herz3d(g.root, '#ff6f9a', .12, [g.fig ? g.fig.position.x : 1.3, 1.9, .2], [0, 0, 0], .6); m.material = m.material.clone(); m.material.transparent = true; g.herz = { m, t: 0 }; Snd.gut(4); g.gezeigt.add(0); Spiel.wort('Zuhören hilft!', v3(1.2, 2.1, .2)); const b = Spiel.gui.querySelector('[data-g="hoeren"]'); b?.remove(); if (g.pult && !g.pult.querySelector('.hj-dank')) { const p = document.createElement('p'); p.className = 'hj-kern hj-dank'; p.textContent = `${name(g.gast)}: „${zieh('rucksack', 'dank', HOER)}“`; g.pult.prepend(p); messe(g, g.pult); } return; }
        if (w === 'weiter') { if (g.steine.some(s => s.gast === g.gast && !s.zone)) return toast('Ein Stein liegt noch. Zieh ihn dorthin, wo er für dich passt.'); return abschied(g); }
        if (w === 'leeren') { for (const s of g.steine.filter(t => t.zone === 'rucksack')) { s.zone = null; s.art = 'fall'; s.v.set(zuf(-1.5, .5), 3.5, zuf(-.5, 1)); s.dreh.set(zuf(-6, 6), 0, zuf(-6, 6)); s.el?.remove(); s.el = null; } Snd.wusch?.(); g.fakt = 'Du darfst helfen. Aber du musst nicht alles tragen.'; return Spiel.ende(1, 'Federleicht!'); }
      },
      ende(g) { for (const s of g.steine) s.el?.remove(); },
    });
  }

  // ========== 03.3 Das Schloss des Mutes ==========
  // Jede erledigte (oder versuchte) Mutaufgabe aus dem echten Leben setzt einen neuen Teil ans Schloss. Nichts geht je verloren.
  const kegel = (q, m, r, h, p, n = 24, rot = 0) => { const c = new T.ConeGeometry(r, h, n); c.userData.own = true; return K.put(q, c, m, p, [0, rot, 0]); };
  const SCH = (() => {
    const stein = M('#efe3cc', { roughness: .85, art: 'putz' }), stein2 = M('#d8c6a6', { roughness: .9, art: 'putz' }), dach = [M('#e0567a', { roughness: .5 }), M('#5b7fd6', { roughness: .5 })], holz = M('#8a5a32'), gold = K.GOLD;
    const hell = M('#ffd98a', { e: '#ffb43a', emissiveIntensity: 1.2 }), wasser = M('#5fb8e8', { roughness: .08, metalness: .25 });
    const TU = [[-1.6, 1.4, 1.7], [1.6, 1.4, 1.7], [-1.6, -1.4, 2.05], [1.6, -1.4, 2.05]];
    const wand = (q, b, p, r = 0) => { bx(q, stein, [b, .9, .26], p, [0, r, 0], .04); bx(q, stein2, [b + .04, .08, .32], [p[0], .9, p[2]], [0, r, 0], .02); };
    const turm = (q, [x, z, h]) => { cy(q, stein, [.36, .42, h, 28], [x, h / 2, z]); cy(q, stein2, [.44, .4, .14, 28], [x, h, z]); cy(q, stein2, [.45, .45, .1, 28], [x, .05, z]); };
    const fahne = (L, x, y, z, farbe, motiv) => { const f = new T.Group(); f.position.set(x, y, z); cy(f, gold, [.015, .015, .62, 6], [0, .31, 0]); sp(f, gold, .03, [0, .63, 0]); const tex = K.tex(128, 80, (c, w, h) => { c.fillStyle = farbe; c.fillRect(0, 0, w, h); c.fillStyle = '#fff6dc'; if (motiv === 'herz') { c.beginPath(); c.moveTo(64, 62); c.bezierCurveTo(30, 40, 36, 14, 64, 28); c.bezierCurveTo(92, 14, 98, 40, 64, 62); c.fill(); } else { c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 11 : 26, a = -PI / 2 + i * PI / 5; c.lineTo(64 + Math.cos(a) * r, 40 + Math.sin(a) * r); } c.fill(); } }); const pl = new T.Mesh(new T.PlaneGeometry(.42, .26, 8, 1), new T.MeshStandardMaterial({ map: tex, side: T.DoubleSide, roughness: .8 })); pl.geometry.userData.own = true; pl.geometry.translate(.21, 0, 0); pl.position.set(.015, .48, 0); pl.castShadow = true; f.add(pl); f.userData.wehe = pl; L.add(f); (L.userData.fahnen ||= []).push(pl); };
    const laterne = (q, L, x, z) => { cy(q, M('#3b3f4a', { metalness: .5, roughness: .4 }), [.03, .04, .7, 8], [x, .35, z]); bx(q, hell, [.13, .16, .13], [x, .78, z], undefined, .02); kegel(q, M('#3b3f4a', { metalness: .5, roughness: .4 }), .12, .1, [x, .91, z], 4, PI / 4); const h = schein('#ffcf7a', .7, .8); h.position.set(x, .78, z); L.add(h); };
    const blume = (q, x, z, c) => { cy(q, '#4f9c40', [.012, .012, .2, 5], [x, .1, z]); for (let k = 0; k < 5; k++) sp(q, c, .035, [x + Math.cos(k * 1.257) * .035, .21, z + Math.sin(k * 1.257) * .035], [1, .5, 1]); sp(q, '#f4b63a', .025, [x, .22, z]); };
    const TEILE = [
      ['die vordere Mauer', q => { wand(q, 1.15, [-1.03, .45, 1.4]); wand(q, 1.15, [1.03, .45, 1.4]); }],
      ['die linke Mauer', q => wand(q, 2.8, [-1.6, .45, 0], PI / 2)],
      ['die rechte Mauer', q => wand(q, 2.8, [1.6, .45, 0], PI / 2)],
      ['die hintere Mauer', q => wand(q, 3.2, [0, .45, -1.4])],
      ['das große Tor', q => { bx(q, stein2, [1.1, 1.3, .46], [0, .65, 1.42], undefined, .05); bx(q, holz, [.56, .62, .06], [0, .31, 1.66], undefined, .02); cy(q, holz, [.28, .28, .06, 20, ], [0, .62, 1.66], [PI / 2, 0, 0]); for (const y of [.2, .45]) bx(q, M('#3b3f4a', { metalness: .6, roughness: .35 }), [.58, .04, .02], [0, y, 1.7]); sp(q, gold, .035, [.15, .4, 1.71]); for (let i = 0; i < 5; i++) bx(q, stein2, [.16, .14, .5], [-.44 + i * .22, 1.37, 1.42], undefined, .02); }],
      ['der Turm vorne links', q => turm(q, TU[0])],
      ['der Turm vorne rechts', q => turm(q, TU[1])],
      ['der Turm hinten links', q => turm(q, TU[2])],
      ['der Turm hinten rechts', q => turm(q, TU[3])],
      ['bunte Turmdächer', q => TU.forEach((t, i) => { kegel(q, dach[i % 2], .5, .85, [t[0], t[2] + .5, t[1]]); sp(q, gold, .05, [t[0], t[2] + .95, t[1]]); })],
      ['Zinnen auf den Mauern', q => { for (let i = 0; i < 5; i++) { for (const z of [1.4]) for (const s of [-1, 1]) bx(q, stein2, [.15, .16, .3], [s * (.62 + i * .22), 1.02, z], undefined, .02); } for (let i = 0; i < 11; i++) { for (const x of [-1.6, 1.6]) bx(q, stein2, [.3, .16, .15], [x, 1.02, -1.1 + i * .22], undefined, .02); bx(q, stein2, [.15, .16, .3], [-1.2 + i * .24, 1.02, -1.4], undefined, .02); } }],
      ['der große Hauptturm', q => { bx(q, stein, [1.3, 2.6, 1.1], [0, 1.3, -.6], undefined, .05); bx(q, stein2, [1.42, .12, 1.22], [0, 2.6, -.6], undefined, .03); bx(q, stein2, [1.4, .1, 1.2], [0, .05, -.6], undefined, .03); }],
      ['das Dach vom Hauptturm', q => { kegel(q, dach[0], 1.0, 1.15, [0, 3.22, -.6], 4, PI / 4); cy(q, gold, [.02, .02, .45, 6], [0, 3.95, -.6]); sp(q, gold, .07, [0, 4.15, -.6]); }],
      ['Fenster mit warmem Licht', q => { for (const [x, z, h] of TU) { const f = z > 0 ? 1 : 1; bx(q, hell, [.13, .22, .05], [x, h * .62, z + .4 * f], undefined, .02); sp(q, hell, .065, [x, h * .62 + .11, z + .395], [1, 1, .35]); } for (const x of [-.32, .32]) { bx(q, hell, [.2, .34, .05], [x, 1.75, -.03], undefined, .02); sp(q, hell, .1, [x, 1.92, -.04], [1, 1, .3]); } bx(q, hell, [.24, .4, .05], [0, 1.1, -.03], undefined, .02); }],
      ['wehende Fahnen', (q, L) => { TU.forEach((t, i) => fahne(L, t[0], t[2] + .95, t[1], i % 2 ? '#3f6fd1' : '#e0456f', i % 2 ? 'stern' : 'herz')); }],
      ['ein Wassergraben', q => { const r = new T.Mesh(new T.RingGeometry(2.35, 2.85, 64), wasser); r.geometry.userData.own = true; r.rotation.x = -PI / 2; r.position.y = .03; r.receiveShadow = true; q.add(r); }],
      ['die Zugbrücke', q => { bx(q, holz, [.8, .07, 1.15], [0, .1, 2.45], undefined, .02); for (let i = 0; i < 6; i++) bx(q, M('#6b4223'), [.8, .02, .04], [0, .145, 1.95 + i * .2]); for (const x of [-.36, .36]) { cy(q, M('#3b3f4a', { metalness: .6 }), [.012, .012, 1.3, 5], [x, .75, 2.05], [-.75, 0, 0]); } }],
      ['ein Blumengarten', q => { for (let i = 0; i < 26; i++) { const a = i / 26 * PI * 2, r = 2.0 + hash(i) * .15, x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 1.6 && Math.abs(x) < .7) continue; blume(q, x, z, ['#ff7aa8', '#ffd84a', '#ffffff', '#b58cff'][i % 4]); } for (let i = 0; i < 8; i++) blume(q, -1.2 + (i % 4) * .2, .6 + (i > 3 ? .2 : 0), ['#ff7aa8', '#ffd84a'][i % 2]); }],
      ['Laternen am Weg', (q, L) => { for (const x of [-.6, .6]) for (const z of [2.0, 3.05]) laterne(q, L, x, z); }],
      ['ein Wappen über dem Tor', q => { const s = new T.Shape(); s.moveTo(-.24, .2); s.lineTo(.24, .2); s.lineTo(.24, -.02); s.quadraticCurveTo(.2, -.22, 0, -.3); s.quadraticCurveTo(-.2, -.22, -.24, -.02); s.closePath(); const e = new T.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2 }); e.userData.own = true; K.put(q, e, M('#3f6fd1', { roughness: .4 }), [0, 1.0, 1.65]); herz3d(q, '#ffd84a', .09, [0, .97, 1.73], [0, 0, 0], .3); }],
      ['ein Balkon', q => { bx(q, stein2, [.8, .08, .36], [0, 1.45, .1], undefined, .02); for (let i = 0; i < 7; i++) cy(q, stein2, [.025, .025, .22, 6], [-.36 + i * .12, 1.6, .26]); bx(q, stein2, [.82, .05, .05], [0, 1.72, .26], undefined, .02); }],
      ['ein Brunnen im Hof', q => { cy(q, stein2, [.3, .32, .3, 24], [.85, .15, .55]); cy(q, wasser, [.25, .25, .04, 24], [.85, .29, .55]); for (const x of [-.24, .24]) cy(q, holz, [.025, .025, .55, 6], [.85 + x, .55, .55]); kegel(q, dach[1], .38, .25, [.85, .92, .55], 4, PI / 4); }],
      ['Rosenbüsche', q => { K.busch(q, -2.3, 1.4, .55, '#ff7aa8'); K.busch(q, 2.35, 1.2, .5, '#ffffff'); K.busch(q, 2.1, -2.2, .6, '#ff5c7a'); }],
      ['eine Lichterkette', (q, L) => { const P = [[-1.6, 1.62, 1.4], [0, 1.9, 1.42], [1.6, 1.62, 1.4]]; for (let s = 0; s < 2; s++) for (let i = 0; i <= 8; i++) { const u = i / 8, a = P[s], b = P[s + 1], x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u - Math.sin(u * PI) * .22, c = ['#ffd84a', '#ff7aa8', '#7fd3ff', '#b6ff8a'][i % 4]; sp(q, M(c, { e: c, emissiveIntensity: 1 }), .03, [x, y, 1.5]); const h = schein(c, .2, .7); h.position.set(x, y, 1.52); L.add(h); } }],
      ['eine goldene Krone', (q, L) => { cy(q, gold, [.2, .18, .1, 24], [0, 4.32, -.6]); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; kegel(q, gold, .04, .16, [Math.cos(a) * .17, 4.45, -.6 + Math.sin(a) * .17], 8); } sp(q, M('#ff6fa8', { e: '#ff3f8a', emissiveIntensity: .7 }), .06, [0, 4.4, -.6]); const h = schein('#ffe28a', 1.2, .8); h.position.set(0, 4.4, -.6); L.add(h); }],
      ['ein Regenbogen', q => { ['#ff5c5c', '#ffa94a', '#ffe14a', '#6fd36a', '#4fb0ff', '#9a7bff'].forEach((c, i) => to(q, M(c, { e: c, emissiveIntensity: .35, roughness: .6 }), [3.6 - i * .14, .07, PI], [0, 0, -2.6], [0, 0, 0])); }],
    ];
    // Nach dem letzten Teil wächst der Garten einfach weiter: Blumen, Laternen, kleine Fahnen
    const extra = (q, L, k) => { const a = hash(k * 3 + 1) * PI * 2, r = 2.95 + hash(k * 5) * .45, x = Math.cos(a) * r, z = Math.sin(a) * r; if (k % 3 === 2) laterne(q, L, x, z); else for (let j = 0; j < 3; j++) blume(q, x + (j - 1) * .09, z + (j % 2) * .07, ['#ff7aa8', '#ffd84a', '#ffffff', '#b58cff'][(k + j) % 4]); };
    const name = i => i < TEILE.length ? TEILE[i][0] : eins(['neue Blumen', 'ein Lichterglanz', 'neue Blumen und Lichter']);
    function basis(q, wer) {
      cy(q, M('#7cc05a', { roughness: 1, art: 'gras' }), [3.5, 3.45, .2, 56], [0, -.1, 0]); cy(q, M('#a98a66', { roughness: 1, art: 'putz' }), [3.45, 3.3, .5, 56], [0, -.42, 0]);
      for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2 + .3; sp(q, M('#9aa1a8', { roughness: .9 }), .18 + hash(i) * .12, [Math.cos(a) * 3.25, -.45 - hash(i + 4) * .5, Math.sin(a) * 3.25], [1.3, .8, 1]); }
      for (let i = 0; i < 5; i++) bx(q, M('#e9dcc2', { roughness: .9 }), [.7, .05, .36], [0, .01, 1.8 + i * .38], [0, (i % 2 - .5) * .1, 0], .03);
      bx(q, stein2, [.5, .22, .5], [0, .11, 0], undefined, .05); herz3d(q, '#ff6f9a', .12, [0, .3, 0], [-PI / 2, 0, 0], .4);
      for (let i = 0; i < 24; i++) { const u = i / 24, x = u < .25 ? -1.6 + u * 4 * 3.2 : u < .5 ? 1.6 : u < .75 ? 1.6 - (u - .5) * 4 * 3.2 : -1.6, z = u < .25 ? 1.4 : u < .5 ? 1.4 - (u - .25) * 4 * 2.8 : u < .75 ? -1.4 : -1.4 + (u - .75) * 4 * 2.8; bx(q, stein2, [.16, .06, .16], [x, .03, z], undefined, .02); }
      cy(q, holz, [.04, .05, .8, 8], [1.15, .4, 2.75]); tafel(q, [`Schloss von`, wer], .8, .4, [1.15, .82, 2.8], { r: [0, -.25, 0], fs: 50 });
    }
    function bau(n, wer = S.name) {
      const roh = new T.Group(), L = new T.Group(); basis(roh, wer); for (let i = 0; i < n; i++) { if (i < TEILE.length) TEILE[i][1](roh, L); else extra(roh, L, i - TEILE.length); }
      const q = new T.Group(); q.add(K.bake(roh), L); q.userData.fahnen = L.userData.fahnen || []; return q;
    }
    function teil(i) { const roh = new T.Group(), L = new T.Group(); if (i < TEILE.length) TEILE[i][1](roh, L); else extra(roh, L, i - TEILE.length); const q = new T.Group(); q.add(roh, L); q.userData.fahnen = L.userData.fahnen || []; return q; }
    return { bau, teil, name, TEILE };
  })();
  const schlossBild = () => { const n = Herz.daten('schloss').steine || 0; return World.foto(`hj-schloss-${S.wer}-${n}`, () => SCH.bau(n), { px: 320, dy: .3 }); };
  Herz.neu({ id: 'schloss', name: 'Das Schloss des Mutes', kurz: 'Mutaufgaben im echten Leben lassen dein Schloss wachsen.', fuer: 'johanna', feld: 'mut', bild: schlossBild });
  {
    const LOB = ['Mut heißt nicht, keine Angst zu haben. Mut heißt, es trotzdem zu probieren. Genau das hast du gemacht.', 'Es zählt, dass du dich getraut hast. Wie es ausgegangen ist, ist gar nicht so wichtig.', 'Dein Schloss wächst mit jedem mutigen Schritt. Und du wächst mit.', 'Du darfst richtig stolz auf dich sein.', 'Das war ein echter Schritt. Ich freu mich mit dir.',
      'Wow! Ein neuer Baustein, weil du dich getraut hast.', 'Mutig sein kann man üben. Und du übst richtig gut.', 'Das war ein großer Schritt, auch wenn er sich klein angefühlt hat.', 'Dein Herz hat bestimmt ein bisschen geklopft. Und du hast es trotzdem gemacht.', 'Tyson macht vor Freude einen Hüpfer. Wuff!', 'Jeder mutige Schritt macht den nächsten leichter.', 'Du hast auf deine eigene Stimme gehört. Toll!', 'Das merkt sich dein Schloss für immer.', 'Siehst du? Du kannst mehr, als du manchmal denkst.', 'Mutig sein heißt auch: sich selbst wichtig nehmen. Genau das hast du gemacht.', 'Ich bin so stolz auf dich. Und du darfst es auch sein.'];
    const VERSUCHT = ['Versuchen ist schon mutig! Dafür gibt es genauso einen neuen Baustein.', 'Du hast es probiert. Das ist der mutigste Teil.', 'Nicht jedes Mal klappt alles. Mutig warst du trotzdem.',
      'Probieren ist der Anfang von allem. Gut gemacht!', 'Es hat noch nicht ganz geklappt? Egal. Du warst mutig.', 'Auch halbe Schritte bringen dich weiter.', 'Du hast dich getraut anzufangen. Das ist das Schwerste.', 'Nächstes Mal geht es vielleicht schon leichter. Heute warst du mutig.', 'Versuchen zählt genauso. Dein Schloss wächst trotzdem.'];
    const D = () => { const d = Herz.daten('schloss'); d.steine ||= 0; d.liste ||= []; if (d.aktiv === undefined) d.aktiv = -1; return d; };
    function wahl(g) {
      g.phase = 'wahl'; g.zeigt = reihum('schloss', MUT, 3, 'zeig'); for (const i of g.zeigt) gesehen('schloss', i, 'zeig'); /* Gezeigtes merken: „Andere zeigen“ bringt wirklich andere */
      zeig(`<div class="pult hj-pult hj-mut"><h2>Welche Mutaufgabe möchtest du ausprobieren?</h2><p class="hj-klein">Du machst sie im echten Leben. Ohne Zeitdruck.</p><div class="hj-karten">${g.zeigt.map(i => `<button class="hj-karte" data-g="w${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.4l-6.1 3.4 1.4-6.8-5.1-4.7 6.9-.8z"/></svg><span>${esc(MUT[i])}</span></button>`).join('')}</div><div class="reihe">${kn('mehr', 'Andere zeigen')}${kn('spaeter', 'Später')}</div>${D().liste.length ? '<button class="hj-link" data-g="buch">Mein Mutbuch</button>' : ''}</div>`, g);
    }
    function aktiv(g) {
      g.phase = 'aktiv'; const d = D();
      zeig(`<div class="pult hj-pult hj-mut"><p class="hj-klein">Deine Mutaufgabe</p><h2 class="hj-aufgabe">${esc(MUT[d.aktiv] || '')}</h2><p class="hj-klein">Wenn du sie gemacht hast, tipp hier. Auch Versuchen zählt.</p><div class="reihe">${kn('geschafft', 'Hab ich geschafft!', 'gelb')}${kn('versucht', 'Hab’s versucht', 'gruen')}</div><div class="reihe">${kn('wechsel', 'Andere Aufgabe')}${kn('spaeter', 'Später')}</div>${d.liste.length ? '<button class="hj-link" data-g="buch">Mein Mutbuch</button>' : ''}</div>`, g);
    }
    function erzaehl(g, art) {
      g.phase = 'erzaehl'; g.art = art;
      zeig(`<div class="pult hj-pult hj-mut"><h2>${art === 'versucht' ? 'Super, dass du es probiert hast!' : 'Wie toll!'} Wie war es?</h2><p class="hj-klein">Wenn du magst, erzähl kurz davon. Das bleibt nur auf diesem Handy.</p><div class="hj-frei"><input id="hj-ein" type="text" maxlength="160" autocomplete="off" enterkeyhint="done" placeholder="Zum Beispiel: Ich habe …" aria-label="Kurz erzählen"><button class="knopf gelb" data-g="erz">Fertig</button></div>${kn('ohne', 'Lieber nicht erzählen', 'hell', 'breit')}</div>`, g);
    }
    function bauen(g, notiz) {
      const d = D(), i = d.aktiv; privat.dazu('schloss', { m: MUT[i] || '', a: g.art, n: notiz, t: Date.now() }); d.liste.push({ i, t: Date.now(), a: g.art }); if (d.liste.length > 400) d.liste.shift(); gesehen('schloss', i);
      const n = d.steine; d.steine++; d.aktiv = -1; speichern(); Herz.erinnere('schloss', 'Mutaufgabe: ' + (MUT[i] || ''));
      const p = SCH.teil(n); g.schloss.add(p); g.neu = { p, t: 0, n }; g.fahnen.push(...p.userData.fahnen); Snd.wusch?.();
      g.phase = 'lob';
      zeig(`<div class="pult hj-pult hj-mut hj-lob"><div class="hj-band">${g.art === 'versucht' ? 'Du hast dich getraut!' : 'Das war mutig!'}</div><p>${esc(g.art === 'versucht' ? zieh('schloss', 'versucht', VERSUCHT) : zieh('schloss', 'lob', LOB))}</p><p class="hj-neu">Neu in deinem Schloss: <b>${esc(SCH.name(n))}</b></p><div class="reihe">${kn('wahl', 'Neue Mutaufgabe', 'gelb')}${kn('buch', 'Mein Mutbuch')}</div>${kn('fertig', 'Fertig für heute', 'gruen', 'breit')}</div>`, g);
    }
    function buch(g) {
      g.zurueck = g.phase; g.phase = 'buch'; const l = privat.lies('schloss').slice().reverse();
      zeig(`<div class="pult hj-pult hj-buch"><h2>Mein Mutbuch</h2><p class="hj-klein">Hier steht, wo du schon mutig warst. Nur auf diesem Handy.</p><div class="hj-seiten">${l.length ? l.map(e => `<article><small>${datum(e.t)} · ${e.a === 'versucht' ? 'versucht' : 'geschafft'}</small><b>${esc(e.m)}</b>${e.n ? `<p>${esc(e.n)}</p>` : ''}</article>`).join('') : '<p class="hj-leer">Noch leer. Jede Mutaufgabe kommt hier hinein.</p>'}</div>${kn('zurueck', 'Zurück zum Schloss', 'gelb', 'breit')}</div>`, g);
    }
    const weiter = g => D().aktiv >= 0 ? aktiv(g) : wahl(g);
    Spiel.neu('schloss', {
      tipp: () => 'Wähle eine Mutaufgabe. Du machst sie im echten Leben.',
      blick: g => fenster(g, { von: [.42, .42, 1], auf: [0, 1.35, 0], w: 7.4, h: 5.2 }),
      start(g) {
        Optik.him = ['#58a8ea', '#fbe3c4']; g.u = g.uZ = .4; g.fahnen = []; g.dreh = 0; g.zug = 0;
        { const u = new T.Group(); u.position.y = -.55; Spiel.rasen(u, '#86c35f'); g.root.add(u); } for (const [x, z, s] of [[-6, -6, 1.6], [6.5, -7, 1.8], [-9, -3, 1.4], [9, -2, 1.5], [-3, -9, 1.9], [3.5, -10, 2]]) K.tree(g.root, x, z, s);
        for (const [x, y, z, s] of [[-5, 6.5, -8, 1], [5, 7.5, -10, 1.3], [0, 8.5, -14, 1.1]]) { const c = K.cloud(s); c.position.set(x, y, z); g.root.add(c); }
        g.schloss = SCH.bau(D().steine); g.root.add(g.schloss); g.fahnen.push(...g.schloss.userData.fahnen);
        const l = begleiter(); if (l) { l.position.set(-1.0, 0, 2.7); l.rotation.y = .4; g.root.add(l); g.loewe = l; }
        weiter(g);
      },
      step(g, dt) {
        g.u += (g.uZ - g.u) * Math.min(1, dt * 5); g.schloss.rotation.y = Math.sin(g.t * .18) * .32 + g.dreh; g.dreh *= Math.pow(.4, dt);
        for (const [i, f] of g.fahnen.entries()) f.rotation.y = Math.sin(g.t * 3 + i) * .35;
        posiere(g.loewe, g.neu ? 'jubel' : '', g.t);
        if (g.neu) {
          const N = g.neu; N.t += dt / 1.3; const k = Math.min(1, N.t); N.p.position.y = (1 - sanft(Math.min(1, k * 1.5))) * 3.5; N.p.scale.setScalar(Math.max(.01, federn(k))); N.p.rotation.y = (1 - k) * 1.2;
          if (N.t >= 1 && !N.da) { N.da = 1; Snd.klack(); Snd.fanfare(); Snd.buzz(40); konfetti(36); Spiel.wort('Neu!', v3(0, 2.4, 0)); }
          if (N.t >= 1.5) { g.neu = null; const alt = g.schloss, rot = alt.rotation.y; g.schloss = SCH.bau(D().steine); g.schloss.rotation.y = rot; g.root.remove(alt); K.trash(alt); g.root.add(g.schloss); g.fahnen = [...g.schloss.userData.fahnen]; }
        }
      },
      move(g, p, a) { g.dreh += (p.x - a.x) * .01; },
      taste(g, k) { if (k === 'Enter' && g.phase === 'erzaehl') this.knopf(g, 'erz'); },
      knopf(g, w) {
        const d = D();
        if (w[0] === 'w' && w !== 'wahl' && w !== 'wechsel') { d.aktiv = +w.slice(1); speichern(); Snd.gut(3); toast('Viel Mut! Du schaffst das.'); return aktiv(g); }
        if (w === 'mehr') return wahl(g);
        if (w === 'wechsel' || w === 'wahl') { if (g.neu) return; d.aktiv = -1; speichern(); return wahl(g); }
        if (w === 'geschafft' || w === 'versucht') return erzaehl(g, w);
        if (w === 'erz') { const e = $('hj-ein'), t = (e?.value || '').trim().slice(0, 160); e?.blur(); return bauen(g, t); }
        if (w === 'ohne') return bauen(g, '');
        if (w === 'buch') return buch(g);
        if (w === 'zurueck') return g.zurueck === 'lob' || g.zurueck === 'buch' ? weiter(g) : g.zurueck === 'aktiv' ? aktiv(g) : wahl(g);
        if (w === 'spaeter') { g.fakt = d.aktiv >= 0 ? 'Deine Mutaufgabe wartet, so lange du willst. Ganz ohne Stress.' : 'Dein Schloss wartet auf dich. Es läuft nicht weg.'; return Spiel.ende(1, 'Bis bald im Schloss!'); }
        if (w === 'fertig') { g.fakt = 'Dein Schloss ist wieder gewachsen. Weil du mutig warst.'; return Spiel.ende(1, 'Was für ein Schloss!'); }
      },
    });
  }

  // ========== 03.5 Die Fehlerwerkstatt ==========
  // Fips, ein tollpatschiger Erfinder-Kobold, macht Missgeschicke. Mit Malen, Tippen und Ziehen wird daraus etwas Neues.
  const PERFEKT = 'Ich muss nicht perfekt sein, um wertvoll zu sein.';
  // Merksätze zum Schluss jeder Station, reihum ohne Wiederholung
  const MERKS = [PERFEKT, 'Fehler sind Türen zu neuen Ideen.', 'Aus Versehen entstehen manchmal die schönsten Dinge.', 'Ich darf Fehler machen und trotzdem stolz auf mich sein.', 'Schief ist auch schön.', 'Wer etwas ausprobiert, macht auch mal Fehler. Das gehört dazu.', 'Ein Fehler sagt nichts darüber, wie toll ich bin.', 'Ich darf es nochmal versuchen. So oft ich will.', 'Fertig ist besser als perfekt.', 'Auch Erfinder und Künstlerinnen machen ständig Fehler.'];
  // Schildtext auf höchstens zwei Zeilen: an Leerzeichen oder Bindestrich nahe der Mitte trennen
  const zeilen = t => { if (t.length <= 13) return [t]; const m = t.length / 2; let b = -1; for (let i = 0; i < t.length; i++) if ((t[i] === ' ' || t[i] === '-') && (b < 0 || Math.abs(i - m) < Math.abs(b - m))) b = i; return b < 0 ? [t] : [t.slice(0, b + (t[b] === '-' ? 1 : 0)), t.slice(b + 1)]; };
  function kobold() {
    const f = new T.Group(), k = new T.Group(); f.add(k);
    const haut = M('#8fd36f', { roughness: .6 }), hose = M('#3f7fc4', { roughness: .85, art: 'stoff' }), schuh = M('#8a5a32'), dunkel = M('#1d2340', { roughness: .3 }), messing = M('#d9a441', { roughness: .3, metalness: .7 });
    const beine = [-1, 1].map(s => { const b = new T.Group(); b.position.set(s * .1, .34, 0); cp(b, hose, [.065, .14], [0, -.12, 0]); sp(b, schuh, .08, [0, -.28, .04], [1, .7, 1.4]); k.add(b); return b; });
    cp(k, hose, [.21, .16], [0, .52, 0]); bx(k, hose, [.22, .16, .05], [0, .62, .17], undefined, .02); for (const s of [-1, 1]) { bx(k, hose, [.05, .2, .04], [s * .09, .74, .15], [-.25, 0, 0], .015); sp(k, messing, .022, [s * .09, .67, .2]); }
    to(k, M('#6b4223'), [.215, .03], [0, .42, 0], [PI / 2, 0, 0]); bx(k, K.STEEL, [.03, .14, .02], [.17, .38, .12], [0, 0, .3], .01); sp(k, M('#ffd84a'), .03, [-.16, .4, .14]);
    const arme = [-1, 1].map(s => { const a = new T.Group(); a.position.set(s * .23, .66, 0); cp(a, haut, [.052, .16], [0, -.12, 0]); sp(a, haut, .065, [0, -.27, 0]); k.add(a); return a; });
    const kopf = new T.Group(); kopf.position.y = 1.0; k.add(kopf);
    sp(kopf, haut, .3, [0, 0, 0], [1.08, .95, 1]);
    for (const s of [-1, 1]) { const o = new T.Group(); o.position.set(s * .3, .06, -.02); o.rotation.z = s * -(PI / 2 - .35); kegel(o, haut, .09, .34, [0, .15, 0], 14); kegel(o, M('#ff9fb6', { roughness: .7 }), .05, .24, [0, .14, .03], 10); kopf.add(o); }
    for (const s of [-1, 1]) { sp(kopf, M('#ffffff', { roughness: .2 }), .085, [s * .11, .02, .245]); sp(kopf, dunkel, .048, [s * .11, .02, .315]); sp(kopf, M('#ffffff'), .016, [s * .11 + .02, .045, .355]); sp(kopf, M('#ff9fb6', { roughness: .8 }), .05, [s * .19, -.09, .22], [1, .6, .4]); }
    sp(kopf, M('#6fb553', { roughness: .5 }), .05, [0, -.05, .3]); to(kopf, dunkel, [.075, .014, PI], [0, -.13, .265], [0, 0, PI]);
    to(kopf, M('#5a3a22', { roughness: .8 }), [.305, .022], [0, .13, 0], [PI / 2 - .12, 0, 0]);
    for (const s of [-1, 1]) { const b = new T.Group(); b.position.set(s * .1, .2, .25); b.rotation.x = -.5; to(b, messing, [.065, .02], [0, 0, 0]); cy(b, M('#9fd8ff', { roughness: .05, metalness: .3, e: '#6fb6ff', emissiveIntensity: .25 }), [.058, .058, .02, 18], [0, 0, 0], [PI / 2, 0, 0]); kopf.add(b); }
    for (let i = 0; i < 4; i++) kegel(kopf, M('#ff9a3c', { roughness: .7 }), .05, .2, [-.06 + i * .04, .32, -.04 + (i % 2) * .05], 8).rotation.z = (i - 1.5) * .35;
    f.userData.pose = (art, t) => {
      k.position.y = art === 'jubel' ? Math.abs(Math.sin(t * 6)) * .16 : Math.abs(Math.sin(t * 2)) * .015; k.rotation.z = art === 'hoppla' ? Math.sin(t * 13) * .22 : 0; kopf.rotation.z = Math.sin(t * 1.3) * .08; kopf.rotation.x = art === 'staunen' ? -.15 : 0;
      arme.forEach((a, i) => { const s = i ? 1 : -1; if (art === 'jubel') a.rotation.set(0, 0, s * (2.5 + Math.sin(t * 6 + i) * .3)); else if (art === 'hoppla') a.rotation.set(-.4, 0, s * (1.6 + Math.sin(t * 15 + i) * .4)); else if (art === 'arbeiten' && i) a.rotation.set(-1.2 + Math.sin(t * 8) * .5, 0, .2); else if (art === 'staunen') a.rotation.set(-.3, 0, s * .9); else a.rotation.set(Math.sin(t * 2 + i * 3) * .1, 0, s * .15); });
      beine.forEach((b, i) => { b.rotation.x = art === 'jubel' ? Math.sin(t * 6 + i * PI) * .3 : 0; });
    };
    return f;
  }
  const fipsBild = () => World.foto('hj-fips-kopf', () => kobold(), { kopf: 1.0, r: .5 });
  Herz.neu({ id: 'fehlerwerkstatt', name: 'Die Fehlerwerkstatt', kurz: 'Fips macht Fehler. Du machst daraus etwas Neues.', fuer: 'johanna', feld: 'staerke', bild: () => World.foto('hj-werk', () => { const q = new T.Group(), f = kobold(); f.position.x = -.5; f.rotation.y = .3; f.userData.pose('jubel', .3); q.add(f); const h = new T.Group(); bx(h, M('#ffd0a8'), [.5, .45, .45], [0, .23, 0], [0, 0, .12], .03); kegel(h, M('#e0567a'), .42, .4, [.08, .66, 0], 4, PI / 4).rotation.z = -.25; cy(h, M('#ffd0a8'), [.1, .1, .5, 12], [-.22, .65, .05], [0, 0, .2]); kegel(h, M('#5b7fd6'), .14, .25, [-.27, 1.0, .05], 12); h.position.set(.45, 0, 0); q.add(h); return q; }, { px: 320 }) });
  {
    const holz = M('#b98a55'), TOPP = { sahne: ['Sahne', '#ffffff'], erdbeere: ['Erdbeere', '#e8394f'], streusel: ['Streusel', '#ff9fd0'], schoko: ['Schoko', '#6b3a1e'], kerze: ['Kerze', '#ffd84a'], blaubeere: ['Blaubeeren', '#4f5fd1'] };
    const FARBEN = ['#e8394f', '#ff9a3c', '#ffd84a', '#4fbf5a', '#3f8fe0', '#9a63e0', '#ffffff'];
    const ST = {
      bild: { n: 'Das schiefe Bild', a: ['Ich wollte ein Pferd malen. Jetzt sieht es aus wie eine Kartoffel mit Beinen!', 'Hilfe! Mein Pferd sieht aus wie eine Kartoffel auf Stelzen!', 'Ich wollte ein Pony malen. Rausgekommen ist … ich weiß auch nicht genau.'], h: 'Mal mit dem Finger einfach dazu, was dir einfällt!', z: ['Wow! Daraus ist ein echtes Kunstwerk geworden!', 'Das hänge ich in mein Museum!', '„$“! So etwas Schönes hätte ich allein nie hinbekommen.', 'Aus meinem Fehler ist dein Kunstwerk geworden. Danke!', 'Ich gucke es mir jeden Tag an. Versprochen!', 'Ein Pferd? Eine Kartoffel? Egal, es ist wunderschön!'], t: ['Das Kartoffelpferd', 'Das Galoppel-Pferd', 'Pferd mit Fantasie', 'Das Knollen-Pony'] },
      haus: { n: 'Das schiefe Haus', a: ['Mein Haus ist ganz schief geworden. Gleich kippt es um!', 'Ich habe ein Haus gebaut. Leider ist es ein bisschen … schräg.', 'Oh je, mein Haus lehnt sich zur Seite, als wäre es müde!'], h: 'Tipp auf die Funkelsterne!', z: ['Ein Zauberschloss! Schief ist ja viel magischer!', '$, wie wunderschön!', 'Da wohnen bestimmt Feen, die gern schräg tanzen.', 'Gerade Häuser gibt es viele. So eins gibt es nur einmal!', 'Wenn es wackelt, ist es eben ein Schaukelschloss!', 'Da ziehe ich sofort ein. Mit Tyson als Wachhund!'], t: ['Schloss Schiefenstein', 'Burg Wackelzahn', 'Turm Kippelig', 'Palast Schräghausen'] },
      farbe: { n: 'Die verschüttete Farbe', a: ['Hoppla! Ich bin gestolpert. Jetzt ist überall Farbe!', 'Uiii! Ich bin über meine eigenen Füße gestolpert. Alles voller Farbe!', 'Oh nein, die Farbeimer sind umgekippt! Überall Kleckse!'], h: 'Zieh mit dem Finger durch die Farbe!', z: ['Was für ein buntes Muster! Das hängen wir auf!', 'Aus Klecksen ist ein Kunstwerk geworden!', 'Ich hab gekleckert, und du hast gezaubert!', 'So schöne Farben! Ein Glück, dass ich gestolpert bin.', 'Das sieht aus wie ein Regenbogen, der Purzelbäume schlägt.', 'Das nenne ich mal einen gelungenen Unfall!'] },
      spielzeug: { n: 'Das verdrehte Spielzeug', a: ['Ich habe mein Auto falsch zusammengebaut. Die Räder sind oben!', 'Ups! Ich habe die Räder oben angeschraubt statt unten!', 'Mein Auto steht auf dem Kopf. Irgendwas habe ich falsch gebaut.'], h: 'Zieh die leuchtenden Teile zum Auto. Tippen geht auch.', z: ['Es fliegt! Eine ganz neue Erfindung!', '$! So etwas gab es noch nie!', 'Räder oben? Dann fliegt es eben. Genial!', 'Erfinder machen ständig Fehler. Daraus werden die besten Ideen.', 'Damit fliegen wir zum Mond. Na gut, bis zum Gartenzaun.', 'Ich wollte ein Auto. Jetzt habe ich etwas viel Besseres!'], t: ['Der Wolkenflitzer', 'Der Himmelsrutscher', 'Das Flug-Mobil', 'Der Sausewind'] },
      kuchen: { n: 'Der platte Kuchen', a: ['Mein Kuchen ist zusammengefallen. Ganz platt!', 'Mein Kuchen sollte hoch werden. Jetzt ist er platt wie ein Pfannkuchen!', 'Pfffft! Da ist die ganze Luft aus meinem Kuchen raus.'], h: 'Wähle etwas Leckeres und tipp auf den Kuchen.', z: ['$! Sieht das lecker aus!', 'Mmmh! Der beste platte Kuchen der Welt!', 'Platt ist das neue Hoch!', 'Mir läuft schon das Wasser im Mund zusammen.', 'Sieht anders aus als geplant. Schmeckt bestimmt noch besser!', 'Den backe ich jetzt immer extra platt!'], t: ['Das Kuddelmuddel-Dessert', 'Plattkuchen deluxe', 'Die Krümelkrone', 'Der Schlemmerfladen'] },
    };
    const IDS = Object.keys(ST);
    const BLICK = { bild: { von: [0, .28, 1], auf: [-.05, 1.2, .2], w: 3.3, h: 2.75 }, haus: { von: [0, .35, 1], auf: [-.05, 1.15, .2], w: 3.3, h: 2.7 }, farbe: { von: [0, .75, 1], auf: [0, .85, .2], w: 3.3, h: 2.9 }, spielzeug: { von: [0, .5, 1], auf: [0, 1.0, .3], w: 3.1, h: 2.5 }, kuchen: { von: [0, .75, 1], auf: [0, .9, .2], w: 3.0, h: 2.4 } };
    function leinwand(b, h, W, H, f, m = {}) { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); f(x, W, H); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; const me = new T.Mesh(new T.PlaneGeometry(b, h), new T.MeshStandardMaterial({ map: t, roughness: m.r ?? .8 })); me.geometry.userData.own = true; me.receiveShadow = true; return { mesh: me, ctx: x, tex: t, W, H }; }
    const tisch = q => { bx(q, holz, [1.5, .07, .9], [.2, .62, .15], undefined, .03); for (const x of [-.45, .85]) for (const z of [-.2, .5]) cy(q, holz, [.035, .035, .6, 8], [x, .3, z]); };
    const glitzer = (g, p, n = 10, farbe = '#fff1b8') => { for (let i = 0; i < n; i++) { const s = schein(farbe, .25, 1); s.position.copy(p); g.st.add(s); g.funken.push({ s, v: v3(zuf(-1.2, 1.2), zuf(.6, 2), zuf(-.4, .8)), t: 0 }); } };
    function bauBild(g, q) {
      bx(q, holz, [.06, 1.9, .06], [-.3, .95, -.15], [-.12, 0, .12]); bx(q, holz, [.06, 1.9, .06], [.8, .95, -.15], [-.12, 0, -.12]); bx(q, holz, [.06, 1.6, .06], [.25, .8, -.5], [.4, 0, 0]); bx(q, holz, [1.25, .06, .12], [.25, .5, -.02], undefined, .02);
      g.lw = leinwand(1.2, .95, 480, 380, (c, W, H) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, W, H); }); g.lw.mesh.position.set(.25, 1.05, .02); g.lw.mesh.rotation.x = -.12; q.add(g.lw.mesh);
      bx(q, M('#f3ead8'), [1.26, 1.01, .03], [.25, 1.05, -.005], [-.12, 0, 0], .01);
      g.farbe = FARBEN[0]; g.mal = 0;
    }
    function bildFehler(g) { const c = g.lw.ctx; c.lineCap = c.lineJoin = 'round'; c.fillStyle = '#9a6a3a'; c.beginPath(); c.ellipse(230, 190, 120, 70, .15, 0, 7); c.fill(); c.strokeStyle = '#9a6a3a'; c.lineWidth = 12; for (const [x, a] of [[150, .3], [200, -.2], [270, .25], [320, -.35]]) { c.beginPath(); c.moveTo(x, 230); c.lineTo(x + a * 80, 330); c.stroke(); } c.beginPath(); c.arc(355, 140, 42, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(370, 130, 10, 0, 7); c.fill(); c.fillStyle = '#1d2340'; c.beginPath(); c.arc(373, 131, 5, 0, 7); c.fill(); c.strokeStyle = '#3f8fe0'; c.lineWidth = 7; c.beginPath(); c.moveTo(60, 90); c.bezierCurveTo(90, 40, 130, 140, 160, 80); c.stroke(); c.fillStyle = '#9a6a3a'; c.beginPath(); c.ellipse(120, 300, 16, 26, .4, 0, 7); c.fill(); g.lw.tex.needsUpdate = true; }
    function bauHaus(g, q) {
      tisch(q); const h = new T.Group(); h.position.set(.2, .66, .15); h.scale.setScalar(1.2); q.add(h); g.haus = h; const w = M('#ffd0a8', { roughness: .8 }), w2 = M('#ffe3c4', { roughness: .8 });
      const a = new T.Group(); h.add(a); bx(a, w, [.6, .45, .5], [0, .225, 0], undefined, .03); bx(a, M('#8a5a32'), [.14, .24, .02], [-.12, .12, .26], undefined, .01); bx(a, M('#9fd8ff'), [.14, .12, .02], [.14, .26, .26], undefined, .01);
      const b = new T.Group(); b.position.set(.03, .45, 0); a.add(b); bx(b, w2, [.5, .36, .44], [0, .18, 0], undefined, .03); bx(b, M('#9fd8ff'), [.12, .12, .02], [-.1, .2, .23], undefined, .01);
      const d = new T.Group(); d.position.set(0, .36, 0); b.add(d); kegel(d, M('#e0567a'), .45, .38, [0, .19, 0], 4, PI / 4); cy(d, M('#a8743f'), [.05, .05, .2, 8], [.16, .25, -.05]);
      g.hteile = [a, b, d]; g.funkel = [[-.05, 1.45, .15], [-.48, .65, .2], [.33, .92, .45], [.8, .7, .2], [.25, .7, .75]].map(p => { const s = schein('#fff1a8', .45, 1); s.position.set(...p); q.add(s); return { s, an: 0 }; });
      g.funkel.forEach(f => f.s.visible = false); g.zauber = 0;
    }
    const zauberTeil = [
      (g, q) => { const t = new T.Group(); t.position.set(-.05, 1.33, .15); cy(t, M('#ffe3c4'), [.1, .12, .4, 14], [0, .2, 0]); kegel(t, M('#b58cff'), .16, .32, [0, .55, 0], 14); cy(t, K.GOLD, [.01, .01, .25, 6], [0, .8, 0]); const fl = new T.Mesh(new T.PlaneGeometry(.18, .11), new T.MeshStandardMaterial({ color: K.col('#ff6f9a'), side: T.DoubleSide })); fl.geometry.userData.own = true; fl.position.set(.09, .86, 0); t.add(fl); q.add(t); return t; },
      (g, q) => { const t = new T.Group(); t.position.set(-.42, .66, .15); cy(t, M('#ffe3c4'), [.11, .13, .75, 14], [0, .37, 0]); kegel(t, M('#5b7fd6'), .17, .35, [0, .92, 0], 14); sp(t, K.GOLD, .03, [0, 1.11, 0]); t.rotation.z = .12; q.add(t); return t; },
      (g, q) => { const t = new T.Group(); t.position.set(.34, .93, .42); cy(t, M('#ffe28a', { e: '#ffb43a', emissiveIntensity: 1.2 }), [.09, .09, .03, 20], [0, 0, 0], [PI / 2, 0, 0]); to(t, K.GOLD, [.095, .018], [0, 0, .015]); herz3d(t, '#ff6f9a', .035, [0, 0, .04], [0, 0, 0], .5); const h = schein('#ffd27a', .5, .8); t.add(h); q.add(t); return t; },
      (g, q) => { const t = new T.Group(); t.position.set(.62, .66, .3); for (let i = 0; i < 9; i++) { const c = ['#ff7aa8', '#ffd84a', '#b58cff', '#ffffff'][i % 4]; sp(t, M('#4f9c40'), .035, [Math.sin(i * 1.3) * .04, i * .09, 0]); sp(t, M(c, { e: c, emissiveIntensity: .2 }), .045, [Math.sin(i * 1.3) * .04 + .05, i * .09 + .03, .03]); } q.add(t); return t; },
      (g, q) => { const t = new T.Group(); t.position.set(.2, .66, .55); for (let i = 0; i < 3; i++) bx(t, M('#ffd84a', { e: '#ffb43a', emissiveIntensity: .3 }), [.3 - i * .06, .04, .1], [0, .02 + i * .04, .1 - i * .08], undefined, .01); for (let i = 0; i < 6; i++) { const s = schein(['#fff1a8', '#ffd0f0', '#bfe9ff'][i % 3], .3, 1); s.userData.um = i; t.add(s); } g.kreisel = t; q.add(t); return t; },
    ];
    function bauFarbe(g, q) {
      g.lw = leinwand(2.1, 1.3, 520, 320, (c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = '#fbf6ea'; c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, x = u < .25 ? u * 4 * W : u < .5 ? W : u < .75 ? (1 - (u - .5) * 4) * W : 0, y = u < .25 ? 0 : u < .5 ? (u - .25) * 4 * H : u < .75 ? H : (1 - (u - .75) * 4) * H; c.lineTo(klemm(x + Math.sin(i * 3.3) * 6, 4, W - 4), klemm(y + Math.cos(i * 2.1) * 6, 4, H - 4)); } c.fill(); c.strokeStyle = '#e6dcc6'; c.lineWidth = 2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, i * H / 4); c.lineTo(W, i * H / 4 + 6); c.stroke(); } }, { r: .25 }); g.lw.mesh.material.transparent = true; g.lw.mesh.rotation.x = -PI / 2; g.lw.mesh.position.set(.25, .012, .55); g.lw.mesh.scale.setScalar(.01); q.add(g.lw.mesh);
      g.eimer = ['#e8394f', '#3f8fe0', '#ffd84a'].map((c, i) => { const e = new T.Group(); cy(e, M('#d9dde3', { metalness: .4, roughness: .4 }), [.13, .11, .26, 16], [0, .13, 0]); cy(e, M(c), [.12, .12, .01, 16], [0, .255, 0]); e.position.set(-.45 + i * .35, 0, -.1 + (i % 2) * .15); q.add(e); return e; });
      g.mal = 0; g.hue = 0;
    }
    function farbeFehler(g) { const c = g.lw.ctx, W = g.lw.W, H = g.lw.H; for (const [x, y, r, f] of [[150, 150, 90, '#e8394f'], [270, 120, 80, '#3f8fe0'], [360, 200, 85, '#ffd84a'], [230, 220, 60, '#9a63e0']]) { c.fillStyle = f; c.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * PI * 2, rr = r * (.75 + Math.sin(i * 2.7 + x) * .18); c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .8); } c.fill(); for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(x + zuf(-r, r) * 1.3, y + zuf(-r, r), zuf(5, 14), 0, 7); c.fill(); } } void W; void H; g.lw.tex.needsUpdate = true; }
    function bauSpielzeug(g, q) {
      tisch(q); const a = new T.Group(); a.position.set(.2, .78, .15); a.scale.setScalar(1.5); q.add(a); g.auto = a; const rot = M('#e8394f', { roughness: .4 });
      bx(a, rot, [.6, .18, .34], [0, 0, 0], undefined, .07); bx(a, M('#9fd8ff', { roughness: .1 }), [.28, .12, .3], [-.05, -.13, 0], [PI, 0, 0], .04);
      g.raeder = []; for (const x of [-.2, .2]) for (const z of [-.17, .17]) { const r = cy(a, M('#1d2340', { roughness: .6 }), [.08, .08, .06, 16], [x, .13, z], [0, 0, 0]); g.raeder.push(r); }
      const fe = new T.Group(); fe.position.set(.33, 0, 0); a.add(fe); for (let i = 0; i < 5; i++) to(fe, K.STEEL, [.04, .008], [i * .03, 0, 0], [0, PI / 2, 0]);
      g.teile = [['propeller', '#3f8fe0', [-.5, .78, .75]], ['ballon', '#ff6f9a', [.2, .78, .85]], ['fluegel', '#ffd84a', [.9, .78, .75]]].map(([k, c, p]) => { const t = new T.Group(); t.position.set(...p); if (k === 'propeller') { cy(t, M('#555'), [.02, .02, .06, 8], [0, 0, 0]); for (const r of [0, PI]) bx(t, M(c), [.3, .015, .06], [0, .03, 0], [0, r, 0], .01); } if (k === 'ballon') { sp(t, M(c, { roughness: .3 }), .13, [0, .1, 0], [1, 1.15, 1]); cy(t, M('#ffffff'), [.004, .004, .2, 4], [0, -.06, 0]); } if (k === 'fluegel') { for (const s of [-1, 1]) bx(t, M(c), [.2, .02, .12], [s * .13, 0, 0], [0, 0, s * .2], .02); } const h = schein(c, .5, .55); t.add(h); t.scale.setScalar(1.5); q.add(t); return { k, t, heim: t.position.clone(), dran: 0 }; });
      g.fliegt = 0;
    }
    function spielzeugDran(g, T0) {
      const a = g.auto; T0.dran = 1; T0.t.children.filter(c => c.isSprite).forEach(c => c.visible = false); g.root.updateMatrixWorld(true);
      if (T0.k === 'propeller') { T0.t.position.set(0, .2, 0); T0.t.scale.setScalar(1); a.add(T0.t); g.prop = T0.t; }
      if (T0.k === 'ballon') { T0.t.position.set(0, .45, 0); T0.t.scale.setScalar(1); a.add(T0.t); g.ballon = T0.t; }
      if (T0.k === 'fluegel') { T0.t.position.set(0, 0, 0); T0.t.rotation.y = PI / 2; T0.t.scale.setScalar(1.2); a.add(T0.t); }
      T0.t.userData.pop = 0; Snd.klack(); Snd.gut(4); glitzer(g, a.position.clone().add(v3(0, .2, 0)), 8);
    }
    function bauKuchen(g, q) {
      tisch(q); cy(q, M('#ffffff', { roughness: .3 }), [.6, .55, .04, 32], [.2, .68, .15]);
      const k = new T.Group(); k.position.set(.2, .7, .15); q.add(k); g.kuchen = k; const P = [[0, .02], [.3, .05], [.45, .09], [.5, .1], [.52, .05], [.5, 0], [0, 0]].map(([x, y]) => [x, y]);
      la(k, M('#d9a35c', { roughness: .8 }), P.map(([x, y]) => [x, y]).reverse(), [0, 0, 0]); to(k, M('#8a5a32', { roughness: .9 }), [.5, .035], [0, .07, 0], [PI / 2, 0, 0]); cy(k, M('#c08440', { roughness: .9 }), [.2, .24, .012, 24], [.04, .07, -.03]); for (let i = 0; i < 5; i++) bx(k, M('#7a4c28', { roughness: 1 }), [.12, .01, .015], [Math.cos(i * 1.3) * .3, .09, Math.sin(i * 1.3) * .3], [0, i * .9, 0], .004);
      g.belag = []; g.wahl = 'sahne';
    }
    function topping(g, p) {
      const k = g.kuchen, q = new T.Group(), x = p.x - k.position.x, z = p.z - k.position.z, y = .06 + Math.hypot(x, z) * .06; q.position.set(x, y, z); const w = g.wahl;
      if (w === 'sahne') { sp(q, M('#fffdf6', { roughness: .5 }), .08, [0, .03, 0], [1, .6, 1]); kegel(q, M('#fffdf6', { roughness: .5 }), .06, .12, [0, .1, 0], 10); }
      if (w === 'erdbeere') { sp(q, M('#e8394f', { roughness: .35 }), .065, [0, .06, 0], [1, 1.25, 1]); kegel(q, M('#3f9f4a'), .045, .04, [0, .14, 0], 6); }
      if (w === 'streusel') for (let i = 0; i < 9; i++) cp(q, M(['#ff9fd0', '#7fd3ff', '#ffd84a', '#8fe07a'][i % 4]), [.008, .02], [zuf(-.08, .08), .01, zuf(-.08, .08)], [PI / 2, zuf(0, 3), 0]);
      if (w === 'schoko') { cy(q, M('#6b3a1e', { roughness: .3 }), [.1, .11, .015, 16], [0, .005, 0]); for (let i = 0; i < 3; i++) sp(q, M('#6b3a1e', { roughness: .3 }), .025, [Math.cos(i * 2) * .1, -.01, Math.sin(i * 2) * .1], [1, 1.6, 1]); }
      if (w === 'kerze') { cy(q, M('#ffd84a'), [.018, .018, .18, 10], [0, .09, 0]); for (let i = 0; i < 3; i++) to(q, M('#e8394f'), [.019, .006], [0, .04 + i * .05, 0], [PI / 2, 0, 0]); sp(q, M('#ffb43a', { e: '#ff9a3c', emissiveIntensity: 1.5 }), .022, [0, .2, 0], [1, 1.6, 1]); const h = schein('#ffcf7a', .25, .9); h.position.y = .21; q.add(h); }
      if (w === 'blaubeere') for (let i = 0; i < 3; i++) sp(q, M('#4f5fd1', { roughness: .4 }), .035, [Math.cos(i * 2.1) * .04, .03, Math.sin(i * 2.1) * .04]);
      q.scale.setScalar(.01); k.add(q); g.belag.push({ q, t: 0 }); Snd.blub?.(); Snd.buzz(10);
    }
    function station(g) {
      if (g.st) { g.root.remove(g.st); K.trash(g.st); } g.st = new T.Group(); g.root.add(g.st); g.funken = []; g.lw = null; g.halt = null; g.fertigT = 0;
      const id = g.reihe[g.nr], d = ST[id]; g.id2 = id; g.phase = 'hoppla'; g.ts = 0; gesehen('fehlerwerkstatt', IDS.indexOf(id));
      ({ bild: bauBild, haus: bauHaus, farbe: bauFarbe, spielzeug: bauSpielzeug, kuchen: bauKuchen })[id](g, g.st);
      g.fips.position.set(-1.2, 0, .5); g.fips.rotation.y = .5;
      pult(g, `<div class="hj-fsagt"><img alt="" src="${fipsBild()}"><p><b>Fips:</b> „${esc(zieh('fehlerwerkstatt', 'a-' + id, d.a))}“</p></div>`);
    }
    function pult(g, h) { zeig(`<div class="pult hj-pult hj-werk">${h}</div>`, g); }
    function steuer(g) {
      const id = g.id2, d = ST[id]; g.phase = 'machen'; let k = '';
      if (id === 'bild') k = `<div class="hj-farben">${FARBEN.map(c => `<button class="hj-farbe ${c === g.farbe ? 'an' : ''}" data-g="f${c}" style="--f:${c}" aria-label="Farbe"></button>`).join('')}<button class="hj-farbe stern ${g.farbe === 'stern' ? 'an' : ''}" data-g="fstern" aria-label="Sterne stempeln"></button></div>`;
      if (id === 'kuchen') k = `<div class="hj-chips">${Object.entries(TOPP).map(([x, [n]]) => `<button class="hj-chip ${g.wahl === x ? 'an' : ''}" data-g="t${x}">${n}</button>`).join('')}</div>`;
      const fertigKnopf = id === 'bild' || id === 'farbe' || id === 'kuchen' ? kn('fertig', 'Fertig!', 'gelb', 'breit') : '';
      pult(g, `<p class="hj-anl">${esc(d.h)}</p>${k}${fertigKnopf}`);
    }
    function geschafft(g) {
      if (g.phase === 'wow') return; const id = g.id2, d = ST[id]; g.phase = 'wow'; g.fertigT = 0; g.titel = d.t ? zieh('fehlerwerkstatt', 't-' + id, d.t) : ''; Snd.fanfare(); Snd.buzz(40); konfetti(40); Herz.erinnere('fehlerwerkstatt', d.n + ' verwandelt');
      if (id === 'bild') { const r = new T.Group(); const gm = K.GOLD; for (const [b, h, x, y] of [[1.36, .08, 0, .515], [1.36, .08, 0, -.515], [.08, 1.1, .64, 0], [.08, 1.1, -.64, 0]]) bx(r, gm, [b, h, .06], [x, y, 0], undefined, .02); r.position.copy(g.lw.mesh.position); r.position.z += .02; r.rotation.x = -.12; g.st.add(r); g.rahmen = r; r.scale.setScalar(.01); tafel(g.st, ['Kunstwerk:', g.titel], .9, .28, [.25, .38, .1], { fs: 54, w: 512, h: 160 }); }
      if (id === 'farbe') { g.hebe = 0; const r = new T.Group(), gm = K.GOLD; for (const [b, h, x, y] of [[2.2, .1, 0, .68], [2.2, .1, 0, -.68], [.1, 1.46, 1.08, 0], [.1, 1.46, -1.08, 0]]) bx(r, gm, [b, h, .06], [x, y, 0], undefined, .02); g.lw.mesh.add(r); r.position.z = .02; g.rahmen = r; r.scale.setScalar(.01); }
      if (id === 'kuchen') tafel(g.st, zeilen(g.titel), .9, .3, [.2, .42, .62], { fs: 50, w: 512, h: 170 });
      if (id === 'haus') tafel(g.st, zeilen(g.titel), .9, .3, [.2, .42, .62], { fs: 54, w: 512, h: 170 });
      if (id === 'spielzeug') { g.fliegt = .001; tafel(g.st, zeilen(g.titel), .9, .3, [.2, .42, .62], { fs: 54, w: 512, h: 170 }); }
      const mehr = g.nr < g.reihe.length - 1;
      pult(g, `<div class="hj-fsagt"><img alt="" src="${fipsBild()}"><p><b>Fips:</b> „${esc(zieh('fehlerwerkstatt', 'z-' + id, d.z).replace('$', g.titel))}“</p></div><p class="hj-perfekt">${esc(g.merk = zieh('fehlerwerkstatt', 'merk', MERKS))}</p><div class="reihe">${mehr ? kn('weiter', 'Nächstes Missgeschick', 'gelb') : ''}${kn('ende', 'Fertig für heute', mehr ? 'hell' : 'gruen')}</div>`);
    }
    function malen(g, p, neu) {
      const h = Spiel.triff(p, [g.lw.mesh]); if (!h || !h.uv) { g.letzt = null; return; } const c = g.lw.ctx, W = g.lw.W, H = g.lw.H, x = h.uv.x * W, y = (1 - h.uv.y) * H, l = g.letzt;
      c.lineCap = c.lineJoin = 'round';
      if (g.id2 === 'bild') {
        if (g.farbe === 'stern') { if (!l || Math.hypot(x - l[0], y - l[1]) > 26) { c.fillStyle = eins(['#ffd84a', '#ff9fd0', '#7fd3ff']); c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 14, a = -PI / 2 + i * PI / 5; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); g.letzt = [x, y]; g.mal += 30; } }
        else { c.strokeStyle = g.farbe; c.lineWidth = 14; c.beginPath(); c.moveTo(...(l && !neu ? l : [x - .1, y])); c.lineTo(x, y); c.stroke(); g.mal += l ? Math.hypot(x - l[0], y - l[1]) : 5; g.letzt = [x, y]; }
      } else {
        g.hue = (g.hue + 4) % 360; c.fillStyle = `hsl(${g.hue},85%,60%)`; c.strokeStyle = `hsl(${(g.hue + 40) % 360},90%,70%)`; c.lineWidth = 5;
        for (const [sx, sy] of [[x, y], [W - x, y], [x, H - y], [W - x, H - y]]) { c.beginPath(); c.arc(sx, sy, 9, 0, 7); c.fill(); }
        if (l) for (const [a, b, e, f] of [[l[0], l[1], x, y], [W - l[0], l[1], W - x, y], [l[0], H - l[1], x, H - y], [W - l[0], H - l[1], W - x, H - y]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(e, f); c.stroke(); }
        g.mal += l ? Math.hypot(x - l[0], y - l[1]) : 5; g.letzt = [x, y];
      }
      g.lw.tex.needsUpdate = true;
    }
    Spiel.neu('fehlerwerkstatt', {
      tipp: () => 'Fips braucht deine Hilfe. Fehler dürfen sein!',
      blick: g => fenster(g, BLICK[g.id2 === 'farbe' && g.phase === 'wow' ? 'haus' : g.id2] || BLICK.bild),
      start(g) {
        g.u = g.uZ = .3; Spiel.zimmer(g.root, { wand: '#f6d39c', boden: '#c99b5f', w: 8, d: 5 });
        tafel(g.root, ['Ich muss nicht perfekt sein,', 'um wertvoll zu sein.'], 2.7, .62, [0, 2.45, -2.38], { fs: 64, w: 1024, h: 240 });
        bx(g.root, M('#a8743f'), [1.2, .06, .3], [-1.9, 1.7, -2.3], undefined, .02); for (let i = 0; i < 4; i++) { const c = ['#e8394f', '#3f8fe0', '#ffd84a', '#4fbf5a'][i]; cy(g.root, M(c, { roughness: .4 }), [.08, .08, .2, 12], [-2.3 + i * .27, 1.83, -2.3]); }
        bx(g.root, M('#d9b98a'), [1.1, .8, .03], [1.9, 1.55, -2.36], undefined, .02); for (let i = 0; i < 5; i++) bx(g.root, K.STEEL, [.04, .35, .03], [1.5 + i * .2, 1.55, -2.32], [0, 0, (i - 2) * .1], .01);
        g.fips = kobold(); g.fips.scale.setScalar(.95); g.root.add(g.fips);
        g.du = Fig.mensch(S.wer); g.du.position.set(1.2, 0, -.75); g.du.rotation.y = -.4; g.du.scale.setScalar(.85); g.root.add(g.du);
        g.reihe = reihum('fehlerwerkstatt', IDS, 3).map(i => IDS[i]); /* je Besuch drei, beim nächsten Mal zuerst die anderen */ g.nr = 0; station(g);
      },
      step(g, dt) {
        g.u += (g.uZ - g.u) * Math.min(1, dt * 5); g.ts += dt; const t = g.ts, id = g.id2;
        posiere(g.fips, g.phase === 'hoppla' ? (t > .7 && t < 1.7 ? 'hoppla' : 'arbeiten') : g.phase === 'wow' ? 'jubel' : 'staunen', g.t);
        posiere(g.du, g.phase === 'wow' ? 'jubel' : '', g.t + 1);
        if (g.phase === 'hoppla') {
          if (t > .8 && !g.krach) { g.krach = 1; Snd.klack(); Snd.buzz(30); Spiel.wort('Hoppla!', v3(-1.1, 1.7, .5));
            if (id === 'bild') bildFehler(g); if (id === 'farbe') { farbeFehler(g); } }
          if (id === 'haus') { const k = sanft((t - .7) / .5); g.hteile[0].rotation.z = k * .14; g.hteile[1].rotation.z = -k * .3 + Math.sin(t * 9) * .03 * k; g.hteile[1].position.x = .03 + k * .1; g.hteile[2].rotation.z = k * .35; g.hteile[2].position.x = k * .08; }
          if (id === 'farbe') { const k = sanft((t - .75) / .4); g.eimer.forEach((e, i) => { e.rotation.x = k * (1.45 + i * .1); e.rotation.z = k * (i - 1) * .5; e.position.y = k * .12; }); g.lw.mesh.scale.setScalar(Math.max(.01, sanft((t - .9) / .5))); }
          if (id === 'spielzeug') { const k = sanft((t - .3) / .6); g.auto.position.y = .78 + (1 - k) * 1.2; g.auto.rotation.z = (1 - k) * 2; }
          if (id === 'kuchen') { const k = sanft((t - .8) / .3); g.kuchen.scale.set(1, 3.2 - 2.2 * k, 1); }
          if (t > 1.9) { g.krach = 0; steuer(g); }
        }
        if (id === 'haus' && g.funkel) g.funkel.forEach((f, i) => { f.s.visible = g.phase === 'machen' && !f.an; f.s.scale.setScalar(.38 + Math.sin(g.t * 5 + i) * .08); });
        if (g.kreisel) g.kreisel.children.forEach(c => { if (c.isSprite) { const a = g.t * 1.5 + c.userData.um; c.position.set(Math.cos(a) * .55, .45 + Math.sin(a * 2) * .2, Math.sin(a) * .35 - .4); } });
        if (g.neuTeil) { g.neuTeil.t += dt * 2.5; g.neuTeil.q.scale.setScalar(Math.max(.01, federn(g.neuTeil.t))); if (g.neuTeil.t >= 1) g.neuTeil = null; }
        if (g.belag) for (const b of g.belag) if (b.t < 1) { b.t = Math.min(1, b.t + dt * 3); b.q.scale.setScalar(Math.max(.01, federn(b.t) * 1.6)); }
        if (id === 'spielzeug' && g.teile) {
          if (g.prop) g.prop.rotation.y += dt * 18; if (g.raeder && g.teile.some(x => x.dran)) g.raeder.forEach(r => r.rotation.y += dt * 10);
          for (const x of g.teile) { if (x.dran) { if (x.t.userData.pop < 1) { x.t.userData.pop = Math.min(1, x.t.userData.pop + dt * 3); } continue; } if (g.halt === x) continue; x.t.position.lerp(x.heim, Math.min(1, dt * 6)); x.t.position.y = x.heim.y + Math.sin(g.t * 3 + x.heim.x) * .04; }
          if (g.fliegt) { g.fliegt += dt; const f = g.fliegt, a = f * 1.4; g.auto.position.set(.2 + Math.sin(a) * .6, .78 + Math.min(1, f) * .55 + Math.sin(f * 3) * .05, .15 + Math.cos(a) * .3 - .3 * Math.min(1, f)); g.auto.rotation.set(Math.sin(f * 2) * .1, -a + PI / 2, Math.sin(a) * .15); }
        }
        if (g.phase === 'wow') { g.fertigT += dt; if (g.rahmen) g.rahmen.scale.setScalar(Math.max(.01, federn(Math.min(1, g.fertigT * 2)))); if (id === 'farbe' && g.hebe !== undefined) { const k = sanft(g.fertigT / 1.2), m = g.lw.mesh; m.rotation.x = -PI / 2 * (1 - k); m.position.set(.25, .012 + k * 1.25, .55 - k * 1.1); m.scale.setScalar(1 - k * .25); } }
        for (const f of g.funken) { f.t += dt; f.v.y -= 3 * dt; f.s.position.addScaledVector(f.v, dt); f.s.material.opacity = Math.max(0, 1 - f.t / 1.1); }
        g.funken = g.funken.filter(f => { if (f.t > 1.1) { g.st.remove(f.s); return false; } return true; });
      },
      down(g, p) {
        if (g.phase !== 'machen') return; const id = g.id2;
        if (id === 'bild' || id === 'farbe') { g.letzt = null; malen(g, p, 1); return; }
        if (id === 'haus') { let b = null, bd = 55; for (const f of g.funkel) { if (f.an) continue; const wp = f.s.getWorldPosition(v3(0, 0, 0)), [x, y] = Spiel.ort(wp), d = Math.hypot(x - p.x, y - p.y); if (d < bd) { bd = d; b = f; } } if (!b) return; b.an = 1; const i = g.zauber++; const q = zauberTeil[i](g, g.st); q.scale.setScalar(.01); g.neuTeil = { q, t: 0 }; Snd.gut(i + 2); glitzer(g, b.s.position.clone(), 10); if (g.zauber >= 5) setTimeout(() => Spiel.g === g && geschafft(g), 700); return; }
        if (id === 'spielzeug') { let b = null, bd = 60; for (const x of g.teile) { if (x.dran) continue; const [sx, sy] = Spiel.ort(x.t.position), d = Math.hypot(sx - p.x, sy - p.y); if (d < bd) { bd = d; b = x; } } if (b) { g.halt = b; g.weg = 0; g.start = p; } return; }
        if (id === 'kuchen') { const e = Spiel.ebene(p, g.kuchen.position.y + .08); if (!e) return; if (Math.hypot(e.x - g.kuchen.position.x, e.z - g.kuchen.position.z) > .5) return toast('Tipp direkt auf den Kuchen.'); topping(g, e); }
      },
      move(g, p) {
        if (g.phase !== 'machen') return; const id = g.id2;
        if ((id === 'bild' || id === 'farbe') && g.letzt !== undefined) return malen(g, p, 0);
        if (id === 'spielzeug' && g.halt) { const e = Spiel.ebene(p, .9); if (e) { g.halt.t.position.lerp(v3(klemm(e.x, -1, 1.4), .9, klemm(e.z, -.4, 1)), .6); } g.weg += 1; }
      },
      up(g, p) {
        const id = g.id2; g.letzt = undefined;
        if (id === 'spielzeug' && g.halt) { const x = g.halt; g.halt = null; const nah = x.t.position.distanceTo(g.auto.position) < .55, tipp = Math.hypot(p.x - g.start.x, p.y - g.start.y) < 12; if (nah || tipp) { spielzeugDran(g, x); if (g.teile.every(y => y.dran)) setTimeout(() => Spiel.g === g && geschafft(g), 500); } }
      },
      knopf(g, w) {
        if (w[0] === 'f' && w !== 'fertig') { g.farbe = w.slice(1); return steuer(g); }
        if (w[0] === 't' && TOPP[w.slice(1)]) { g.wahl = w.slice(1); return steuer(g); }
        if (w === 'fertig') { if (g.id2 === 'kuchen' && g.belag.length < 4) return toast('Noch ein bisschen mehr Leckeres!'); if (g.id2 !== 'kuchen' && g.mal < 120) return toast('Mal noch ein bisschen weiter!'); return geschafft(g); }
        if (w === 'weiter') { g.nr++; g.rahmen = null; g.kreisel = null; g.belag = null; g.fliegt = 0; g.prop = null; g.teile = null; g.hebe = undefined; station(g); return; }
        if (w === 'ende') { g.fakt = g.merk || PERFEKT; Spiel.ende(1, 'Was für eine Werkstatt!'); }
      },
    });
  }

  // Für Anrufe und die tägliche Mission: eine zufällige Mutaufgabe
  // vielfalt: nur zum Nachzählen und für test/vielfalt.js (liest nichts, ändert nichts)
  return { mission: () => eins(MUT), person, vielfalt: { reihum, gesehen, zieh, FRAGEN, WARM, GEDACHT, NICHT, SIT, ENDE_ENT, GAESTE, RE, TSCHUESS, HOER, MUT, LEUTE, MERKS } };
})();
