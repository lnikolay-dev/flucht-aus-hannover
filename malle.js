// Malle-Trip: Onkel Lars ruft an, alle fliegen nach Mallorca und singen im „Limokönig“ Schlager wie bei einer Karaoke-Show.
// Alle Lieder sind eigene Texte und Melodien. Im Spiel laufen die echten Aufnahmen aus lieder-echt.js (Band als MP3, Notenbahn gemessen).
// Die kurzen Fassungen hier sind nur noch Ersatz, falls lieder-echt.js fehlt (und für Tests in Node). Aufbau wie bei Fanny (lieder.js).
const MLIEDER = typeof ECHTE_LIEDER !== 'undefined' ? ECHTE_LIEDER.malle : [
  { id: 'malle', name: 'Ab nach Malle!', bpm: 124, was: 'Onkel Lars ruft an, Tysons Koffer platzt, im Flieger schnarcht der Onkel', art: 'disco', z: [
    ['Das Han-dy klin-gelt laut,', 'g4 c5 c5 h4 c5 a4.3', 'C F', 1], ['da ist der On-kel dran!', 'a4 a4 g4 f4 a4 g4.3', 'F G', 1],
    ['Er ruft: Packt eu-re Kof-fer ein,', 'g4 c5 c5 h4 c5 d5.0.5 e5.0.5 c5.2', 'C Am', 1], ['jetzt geht die Rei-se an!', 'a4 a4 g4 f4 e4 d4.3', 'Dm G', 1],
    ['Ab nach Mal-le, ab nach Mal-le,', 'c5 c5 a4 a4 c5 c5 a4 a4', 'F C', 0, 1], ['Son-ne, Strand und Meer!', 'g4 a4 h4 d5 c5.4', 'G C', 0, 1],
    ['Ab nach Mal-le, ab nach Mal-le,', 'c5 c5 a4 a4 c5 c5 a4 a4', 'F C', 0, 1], ['da freu-en wir uns sehr!', 'a4 a4 g4 g4 d5 c5.2', 'G C', 0, 1],
    ['Im Flie-ger gibt es Saft,', 'g4 c5 c5 h4 c5 a4.3', 'C F', 1], ['die Wol-ken sind ganz weiß,', 'a4 a4 g4 f4 a4 g4.3', 'F G', 1],
    ['und un-ten glit-zert blau das Meer,', 'g4 c5 c5 h4 c5 d5.0.5 e5.0.5 c5.2', 'C Am', 1], ['auf Mal-le ist es heiß!', 'a4 a4 g4 f4 e4 d4.3', 'Dm G', 1],
    ['Ab nach Mal-le, ab nach Mal-le,', 'c5 c5 a4 a4 c5 c5 a4 a4', 'F C', 0, 1], ['Son-ne, Strand und Meer!', 'g4 a4 h4 d5 c5.4', 'G C', 0, 1],
    ['Ab nach Mal-le, ab nach Mal-le,', 'c5 c5 a4 a4 c5 c5 a4 a4', 'F C', 0, 1], ['da freu-en wir uns sehr!', 'a4 a4 g4 g4 d5 c5.3', 'G C', 0, 1]] },
  { id: 'tyson', name: 'Tyson tanzt im Sand', bpm: 116, was: 'Mit Windel, Sonnenhut und Onkel Lars\' Brille', art: 'disco', z: [
    ['Wer rennt da durch den Sand?', 'e4 g4 g4 a4 g4 e4.3', 'C Am', 1], ['Mit Win-del und mit Hut?', 'd4 f4 f4 a4 g4 d4.3', 'Dm G', 1],
    ['Das ist der klei-ne Ty-son,', 'e4 g4 g4 a4 g4 c5 a4.2', 'C Am', 1], ['der kann das wirk-lich gut!', 'f4 f4 e4 d4 e4 d4.3', 'Dm G', 1],
    ['Ty-son tanzt, Ty-son tanzt,', 'c5 a4 c5.2 c5 a4 c5.2', 'F C', 0, 1], ['mit dem Po im Takt!', 'g4 a4 h4 c5 d5.4', 'G C', 0, 1],
    ['Ty-son tanzt, Ty-son tanzt,', 'c5 a4 c5.2 c5 a4 c5.2', 'F C', 0, 1], ['bis die Win-del knackt!', 'd5 c5 h4 g4 c5.3', 'G C', 0, 1],
    ['Er bellt die Mö-wen an,', 'e4 g4 g4 a4 g4 e4.3', 'C Am', 1], ['er bud-delt wie ein Bär,', 'd4 f4 f4 a4 g4 d4.3', 'Dm G', 1],
    ['dann springt er in die Wel-len rein', 'e4 g4 g4 a4 g4 c5.0.5 h4.0.5 a4.2', 'C Am', 1], ['und plantscht im gan-zen Meer!', 'f4 f4 e4 d4 e4 d4.3', 'Dm G', 1],
    ['Ty-son tanzt, Ty-son tanzt,', 'c5 a4 c5.2 c5 a4 c5.2', 'F C', 0, 1], ['mit dem Po im Takt!', 'g4 a4 h4 c5 d5.4', 'G C', 0, 1],
    ['Ty-son tanzt, Ty-son tanzt,', 'c5 a4 c5.2 c5 a4 c5.2', 'F C', 0, 1], ['bis die Win-del knackt!', 'd5 c5 h4 g4 c5.4', 'G C', 0, 1]] },
  { id: 'lars', name: 'Onkel Lars, der Schlagerstar', bpm: 128, was: 'Mit Pilotenbrille, Hufeisenkette und den flachsten Witzen', art: 'disco', z: [
    ['Er trägt die Kap-pe schief,', 'c5 c5 a4 a4 g4 e4.3', 'C Am', 1], ['die Bril-le blitzt im Licht,', 'f4 f4 a4 a4 g4 d4.3', 'Dm G', 1],
    ['und wenn er auf die Büh-ne geht,', 'c5 c5 a4 a4 g4 a4.0.5 h4.0.5 c5.2', 'C Am', 1], ['dann glaubst du’s ein-fach nicht!', 'f4 f4 e4 d4 e4 c4.3', 'Dm G', 1],
    ['On-kel Lars, der Schla-ger-star,', 'c5 c5 a4 g4 c5 c5 d5.2', 'C F', 0, 1], ['singt so laut er kann!', 'a4 a4 g4 f4 g4.4', 'G C', 0, 1],
    ['On-kel Lars, der Schla-ger-star,', 'c5 c5 a4 g4 c5 c5 d5.2', 'C F', 0, 1], ['Lars ist un-ser Mann!', 'a4 g4 e4 d4 c4.2', 'G C', 0, 1],
    ['Er tanzt wie ein Pin-guin,', 'c5 c5 a4 a4 g4 e4.3', 'C Am', 1], ['er wa-ckelt mit dem Po,', 'f4 f4 a4 a4 g4 d4.3', 'Dm G', 1],
    ['und wenn er dann noch Schla-ger singt,', 'c5 c5 a4 a4 g4 a4.0.5 h4.0.5 c5.2', 'C Am', 1], ['dann sind wir al-le froh!', 'f4 f4 e4 d4 e4 c4.3', 'Dm G', 1],
    ['On-kel Lars, der Schla-ger-star,', 'c5 c5 a4 g4 c5 c5 d5.2', 'C F', 0, 1], ['singt so laut er kann!', 'a4 a4 g4 f4 g4.4', 'G C', 0, 1],
    ['On-kel Lars, der Schla-ger-star,', 'c5 c5 a4 g4 c5 c5 d5.2', 'C F', 0, 1], ['Lars ist un-ser Mann!', 'a4 g4 e4 d4 c4.4', 'G C', 0, 1]] },
  { id: 'limo', name: 'Limokönig', bpm: 120, was: 'Tyson ist Türsteher, Onkel Lars mixt Gurken-Limo', art: 'disco', z: [
    ['Die Lich-ter ge-hen an,', 'e4 e4 g4 g4 a4 g4.3', 'C F', 1], ['die Dis-co-ku-gel dreht,', 'f4 f4 a4 a4 g4 e4.3', 'F C', 1],
    ['und je-der, der hier rein-kommt, tanzt,', 'e4 e4 g4 g4 a4 c5 a4 g4', 'Am F', 1], ['weil das von selbst so geht!', 'f4 f4 e4 d4 f4 g4.3', 'Dm G', 1],
    ['Li-mo, Li-mo, Li-mo-kö-nig,', 'c5 a4 c5 a4 c5.0.5 c5.0.5 d5 c5.2', 'F C', 0, 1], ['hier singt je-des Kind!', 'g4 a4 h4 c5 d5.4', 'G C', 0, 1],
    ['Li-mo, Li-mo, Li-mo-kö-nig,', 'c5 a4 c5 a4 c5.0.5 c5.0.5 d5 c5.2', 'F C', 0, 1], ['lau-ter als der Wind!', 'e5 d5 c5 h4 c5.2', 'G C', 0, 1],
    ['Wir trin-ken Li-mo-na-de', 'e4 e4 g4 g4 a4 c5 g4.2', 'C F', 1], ['mit Stroh-halm und mit Eis,', 'f4 f4 a4 a4 g4 e4.3', 'F C', 1],
    ['und wer am lau-tes-ten mit-singt,', 'e4 e4 g4 g4 a4 c5 a4 g4', 'Am F', 1], ['be-kommt den gro-ßen Preis!', 'f4 f4 e4 d4 f4 g4.3', 'Dm G', 1],
    ['Li-mo, Li-mo, Li-mo-kö-nig,', 'c5 a4 c5 a4 c5.0.5 c5.0.5 d5 c5.2', 'F C', 0, 1], ['hier singt je-des Kind!', 'g4 a4 h4 c5 d5.4', 'G C', 0, 1],
    ['Li-mo, Li-mo, Li-mo-kö-nig,', 'c5 a4 c5 a4 c5.0.5 c5.0.5 d5 c5.2', 'F C', 0, 1], ['lau-ter als der Wind!', 'e5 d5 c5 h4 c5.4', 'G C', 0, 1]] },
];
// Was Onkel Lars beim Malle-Trip sagt (auch für das Sprech-Studio, test/sprecher)
const MTEXT = {
  ein: [['Hey Mädels, wie sieht’s aus? Kommt, wir fliegen nach Malle!', [['Jaaa!', 'Wusste ich es doch! Dann ab in den Flieger.', 1], ['Was ist Malle?', 'Mallorca! Eine Insel in Spanien, mitten im Meer. Da scheint fast immer die Sonne.', 1], ['Und Tyson?', 'Tyson kommt natürlich mit. Mit Sonnenhut und frischer Windel!', 1]]],
    ['Und abends gehen wir in den Club. Der heißt Limokönig, weil es dort die beste Limo der ganzen Insel gibt. Da singen wir Schlager-Hits!', [['Ich singe am lautesten!', 'Das will ich hören! Ich bringe Ohrstöpsel mit.', 2], ['Ich kann aber nicht singen …', 'Quatsch! Beim Schlager zählt nur: laut und mit Spaß.', 1], ['Singst du auch?', 'Na klar! Ich bin doch der Schlagerstar. Wirst schon sehen.', 2]]]],
  los: ['Pass auf: Die Töne laufen als Balken durchs Bild. Triff sie mit deiner Stimme oder mit dem Finger. Je genauer, desto mehr Punkte!', 'Koffer gepackt? Dann los, der Flieger wartet!'],
  nochmal: ['Malle? Immer! Der Flieger steht schon bereit.', 'Ich hab die Sonnenbrille schon auf. Los geht’s!', 'Der Limokönig hat schon nach dir gefragt!'],
  lob: [['Gänsehaut! Der ganze Limokönig singt deinen Namen.', 'Wahnsinn! Ich glaube, du bist jetzt berühmt auf Malle.', 'Da kann ich als Schlagerstar einpacken!'],
    ['Stark! Die Leute tanzen schon auf den Tischen. Na gut, auf den Stühlen.', 'Super gesungen! Tyson hat sogar mitgebellt.', 'Das war richtig gut. Noch eins?'],
    ['Hauptsache laut und mit Spaß! Noch ein Lied?', 'Schon gut! Beim nächsten Lied triffst du noch mehr Töne.', 'Die Leute klatschen trotzdem. Weil du dich getraut hast!']],
};
if (typeof module !== 'undefined') module.exports = { MLIEDER, MTEXT };

const Malle = typeof THREE === 'undefined' ? null : (() => {
  const T = THREE, { M, bx, cy, sp, bake } = K, v3 = (x, y, z) => new T.Vector3(x, y, z), midi = h => 69 + 12 * Math.log2(h / 440), knopf = (x, t, k = 'hell') => `<button class="knopf ${k}" data-g="${x}">${t}</button>`;
  const FARBE = { johanna: '#ff7fb0', paulina: '#3fd6c8' }, TITEL = [[.85, 'Königin vom Limokönig'], [.7, 'Schlager-Star'], [.5, 'Mallorca-Sternchen'], [.25, 'Strand-Sängerin'], [0, 'Party-Küken']];
  const titel = q => TITEL.find(x => q >= x[0])[1];
  let direkt = 0, letzt = null;

  // ---------- Onkel Lars lädt ein ----------
  function anruf() {
    (S.malle ||= {}).ein = 1; speichern();
    Anruf.los({ w: 'lars', an: 1, z: MTEXT.ein, schluss: () => ({ l: MTEXT.los, k: 'Ab zum Flughafen!', froh: 1, tu: () => { direkt = 0; Spiel.start('malle'); } }) });
  }
  // Im normalen Gespräch mit Onkel Lars: noch mal nach Malle
  function frag(g) {
    if (!S.malle?.ein) { Spiel.aus(); return anruf(); }
    Anruf.sag(g, [eins(MTEXT.nochmal)], [{ t: 'Ab nach Malle!', kl: 'gruen gross', f: () => { Spiel.aus(); direkt = 0; Spiel.start('malle'); } }, { t: 'Lieber später', kl: 'hell halb', f: Anruf.menue }], 'lach');
  }
  // Einmal klingelt Onkel Lars von selbst, wenn gerade nichts los ist
  let ruhig = 0, klang = 0;
  function klingel() {
    klang = 1; Snd.ring(); Snd.buzz([200, 100, 200]);
    blatt(`<div class="klingelt"><p>Videoanruf aus Bayern</p><h2>Onkel Lars</h2>${Fig.bild('lars')}</div><div class="annehm"><button class="nein" data-a="zu1"><i>${IHOERER}</i>Später</button><button class="ja" id="malleja"><i>${IHOERER}</i>Annehmen</button></div>`, 'handy');
    $('malleja').addEventListener('click', anruf);
  }
  // Kein eigener Zeitgeber mehr: Die Einladung kommt über app.js (malleRuf), nach einer Runde und mit Ruhe zu anderen Lars-Anrufen.

  // ---------- Kulissen ----------
  function schild(text, w, h, f1 = '#ffe36b', f2 = '#ff5fa8') {
    const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w); const a = c.getContext('2d'); a.fillStyle = '#1a0b2e'; a.fillRect(0, 0, c.width, c.height);
    a.font = `900 ${Math.round(c.height * .52)}px "Lilita One", "Trebuchet MS", sans-serif`; a.textAlign = 'center'; a.textBaseline = 'middle'; a.shadowColor = f2; a.shadowBlur = 40; a.lineWidth = 14; a.strokeStyle = f2; a.strokeText(text, c.width / 2, c.height * .56); a.shadowBlur = 18; a.fillStyle = f1; a.fillText(text, c.width / 2, c.height * .56);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, toneMapped: false })); return m;
  }
  function palme(q, x, z, s = 1) { const p = new T.Group(); for (let i = 0; i < 6; i++) cy(p, '#9a6a3c', [.09 - i * .008, .11 - i * .008, .5, 10], [Math.sin(i * .5) * .12 * i / 6, .25 + i * .48, 0], [0, 0, -.06 * i]); const kr = v3(.36, 2.95, 0); for (let i = 0; i < 7; i++) { const b = bx(p, M('#3fa34d', { roughness: .7 }), [1.5, .05, .34], [0, 0, 0], [0, 0, 0], .02); b.position.copy(kr); b.rotation.set(0, i / 7 * Math.PI * 2, -.42); b.translateX(.66); } sp(p, '#7a4c28', .11, [.36, 2.85, .1]); sp(p, '#7a4c28', .1, [.25, 2.82, -.08]); p.position.set(x, 0, z); p.scale.setScalar(s); q.add(p); return p; }
  // Der Flieger: weiß mit Sonnenstreifen, Onkel Lars hat ihn „Lars Air“ getauft
  function flieger() {
    const q = new T.Group(), w = M('#fbfbf7', { roughness: .35 }), o = M('#ff9a1f', { roughness: .4 }), bl = M('#2b8de6', { roughness: .4 });
    cy(q, w, [.36, .36, 3.4, 24], [0, 0, 0], [0, 0, Math.PI / 2]); sp(q, w, .36, [1.7, 0, 0], [1.25, 1, 1]); const h = sp(q, w, .36, [-1.7, .06, 0], [1.6, .85, .9]); h.scale.set(1.6, .85, .9);
    bx(q, o, [3.1, .09, .745], [0, -.06, 0], undefined, .03);
    bx(q, w, [.9, .06, 4.2], [.1, -.12, 0], [0, 0, 0], .03); for (const s of [-1, 1]) { cy(q, '#c9d2da', [.14, .14, .5, 16], [.25, -.3, s * 1.1], [0, 0, Math.PI / 2]); bx(q, bl, [.12, .08, .3], [-.12, -.12, s * 2.05], [0, 0, 0], .03); }
    bx(q, bl, [.7, .9, .07], [-2.05, .5, 0], [0, 0, -.35], .03); bx(q, w, [.5, .05, 1.4], [-2.15, .12, 0], [0, 0, 0], .02);
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) sp(q, '#1d2b53', .055, [1.15 - i * .3, .12, s * .33]); sp(q, '#2a3b6b', .16, [1.85, .12, 0], [1, .7, 1.6]);
    return q;
  }
  function wolke(q, x, y, z, s) { const c = new T.Group(), m = M('#ffffff', { roughness: 1 }); for (const [a, b, r] of [[0, 0, .9], [.8, -.1, .7], [-.8, -.15, .65], [.3, .35, .6], [-.35, .3, .55]]) sp(c, m, r, [a, b, 0]); c.position.set(x, y, z); c.scale.setScalar(s); c.traverse(m => { m.castShadow = false; }); q.add(c); return c; }
  function flugszene(g) {
    const q = new T.Group(), see = new T.Mesh(new T.PlaneGeometry(400, 400), M('#1f86d6', { roughness: .28, metalness: .15 })); see.rotation.x = -Math.PI / 2; see.receiveShadow = true; q.add(see);
    const ins = new T.Group(); cy(ins, '#f3d9a0', [9, 10, .6, 40], [0, .1, 0]); cy(ins, '#5bab4f', [7.5, 8.6, .6, 40], [0, .5, 0]); for (const [x, z, s] of [[-2, -1, 2.6], [2.5, .5, 2], [0, -3, 3]]) { const b = sp(ins, '#4d9844', 1.6, [x, .7, z]); b.scale.set(s, s * .45, s); } for (const [x, z] of [[-6, 4], [5, 5], [-3, 6.5], [7, 1]]) palme(ins, x, z, 1.1); bx(ins, '#fbf7ee', [2.2, 1.2, 1.4], [3.5, 1.3, 3.8], undefined, .05); bx(ins, '#fbf7ee', [1.4, 1.8, 1.2], [-1, 1.6, 4.5], undefined, .05);
    ins.position.set(0, 0, -150); q.add(ins); g.ins = ins; g.wolken = []; for (let i = 0; i < 14; i++) g.wolken.push(wolke(q, (i % 2 ? -1 : 1) * (4 + (i * 37 % 9)), 4 + (i * 13 % 5), -10 - i * 9, 1.4 + (i % 3) * .5));
    g.fl = flieger(); g.fl.rotation.y = Math.PI / 2; g.fl.position.set(0, 7, 0); q.add(g.fl); return q;
  }
  function club(g) {
    const q = new T.Group(), dunkel = M('#1d1233', { roughness: .8 }), wand = M('#2a1748', { roughness: .9 });
    bx(q, dunkel, [18, .2, 14], [0, -.1, 0], undefined, .02); bx(q, wand, [18, 9, .3], [0, 4.5, -4.6], undefined, .02); for (const s of [-1, 1]) bx(q, wand, [.3, 9, 14], [s * 9, 4.5, 0], undefined, .02);
    // Tanzfläche: Fliesen leuchten im Takt
    g.fl4 = ['#ff3f8e', '#3fd6ff', '#ffd23a', '#7dff6b'].map(c => new T.MeshStandardMaterial({ color: '#221338', emissive: new T.Color(c), emissiveIntensity: .2, roughness: .4 }));
    for (let x = 0; x < 8; x++) for (let z = 0; z < 4; z++) { const m = new T.Mesh(new T.BoxGeometry(.98, .06, .98), g.fl4[(x + z * 3) % 4]); m.position.set(x - 3.5, .03, z + .1); m.receiveShadow = true; q.add(m); }
    // Bühne mit Lichtkante
    bx(q, M('#3b2266', { roughness: .5 }), [9, .55, 3.6], [0, .27, -2.7], undefined, .04); g.kante = new T.MeshBasicMaterial({ color: '#ff5fa8', toneMapped: false }); const k = new T.Mesh(new T.BoxGeometry(9, .06, .05), g.kante); k.position.set(0, .5, -.9); const lose = [k];
    const sch = schild('LIMOKÖNIG', 6.2, 1.5); sch.position.set(0, 4.3, -4.42); const kr = schild('♛', 1.4, 1.1, '#ffd23a', '#ff9a1f'); kr.position.set(0, 5.6, -4.42); lose.push(sch, kr); g.schild = sch;
    const wi = schild('Willkommen auf Malle!', 4.4, .7, '#7fe3ff', '#2b8de6'); wi.position.set(-8.8, 3.3, -.5); wi.rotation.y = Math.PI / 2; lose.push(wi);
    for (const x of [-5.3, 5.3]) { bx(q, '#151020', [.9, 1.5, .8], [x, .95, -2.6], undefined, .06); for (const y of [.55, 1.25]) cy(q, '#3a3348', [.28, .28, .06, 20], [x, y, -2.19], [Math.PI / 2, 0, 0]); }
    palme(q, -7.4, -3.4, 1.3); palme(q, 7.4, -3.4, 1.3); palme(q, -8, 2.5, 1.1); palme(q, 8, 2.5, 1.1);
    // Mikrofone auf der Bühne
    for (const x of [-1.25, 0, 1.25]) { cy(q, '#2a3040', [.18, .22, .04, 20], [x, .57, -1.5]); cy(q, K.STEEL, [.013, .013, 1.25, 8], [x, 1.18, -1.5]); cy(q, '#1b2033', [.03, .02, .16, 14], [x, 1.83, -1.47], [.5, 0, 0]); sp(q, K.STEEL, .05, [x, 1.92, -1.43]); }
    const fest = bake(q); fest.traverse(m => { if (m.isMesh) m.castShadow = false; }); g.club = new T.Group(); g.club.add(fest, ...lose);
    // Discokugel und Lichtkegel
    const ku = new T.Mesh(new T.IcosahedronGeometry(.55, 2), new T.MeshStandardMaterial({ color: '#e8eef5', metalness: 1, roughness: .12, flatShading: true, emissive: new T.Color('#6a6a8a'), emissiveIntensity: .35 })); ku.position.set(0, 6.2, -1); g.club.add(ku); g.kugel = ku; cy(g.club, '#888', [.01, .01, 2, 6], [0, 7.4, -1]);
    g.kegel = ['#ff3f8e', '#3fd6ff', '#ffd23a', '#9d6bff'].map((c, i) => { const p = new T.Group(), m = new T.Mesh(new T.CylinderGeometry(.04, 1.1, 7, 20, 1, true), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .16, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); m.position.y = -3.5; p.add(m); p.position.set(-4.5 + i * 3, 7.6, -3.6); g.club.add(p); return p; });
    g.lampen = ['#ff3f8e', '#3fd6ff', '#ffd23a'].map((c, i) => { const l = new T.PointLight(c, 5, 11, 1.6); l.position.set(-3 + i * 3, 3.2, -.2); g.club.add(l); return l; });
    const front = new T.SpotLight('#fff1d6', 2.5, 16, .5, .6, 1.2); front.position.set(0, 6, 5); front.target.position.set(0, 1, -2.4); g.club.add(front, front.target);
    // Leute vor der Bühne, von hinten
    g.leute = []; const farben = ['#ff7f7f', '#7fb6ff', '#ffd27f', '#a98bff', '#7fe3a9', '#ff9fd1', '#86d0ff', '#ffb36b', '#c3f07a', '#ff8f6b'];
    for (let i = 0; i < 10; i++) { const p = new T.Group(), m = M(farben[i], { roughness: .8 }); cy(p, m, [.2, .26, .9, 14], [0, .75, 0]); sp(p, M(['#3b2a1f', '#d9a35c', '#1d1d1d', '#8a5a32'][i % 4], { roughness: .9 }), .2, [0, 1.38, 0]); const ar = [-1, 1].map(s => { const a = new T.Group(); a.position.set(s * .25, 1.1, 0); bx(a, m, [.09, .55, .09], [0, .25, 0], undefined, .04); p.add(a); return a; }); p.userData.ar = ar; p.position.set(-3.6 + (i % 5) * 1.8 + (i > 4 ? .9 : 0), 0, 3.4 + (i > 4 ? 1.1 : 0)); p.scale.setScalar(.85); p.userData.ph = i * 1.37; p.traverse(x => { x.castShadow = false; }); g.club.add(p); g.leute.push(p); }
    // Auf der Bühne: du, Onkel Lars, die Schwester und Tyson
    const ich = S.wer, sw = ich === 'johanna' ? 'paulina' : 'johanna'; g.ich = Fig.mensch(ich, { fein: 1, rucksack: 0, tasche: 0 }); g.lars = Fig.mensch('lars', { fein: 1, rucksack: 0, tasche: 0 }); g.sw = Fig.mensch(sw, { fein: 1, rucksack: 0, tasche: 0 });
    g.ich.position.set(0, .55, -2); g.lars.position.set(-1.25, .55, -2.2); g.sw.position.set(1.25, .55, -2.2); g.lars.rotation.y = .12; g.sw.rotation.y = -.12; g.ty = Fig.tyson(); g.ty.scale.setScalar(.36); g.ty.position.set(-2.15, .55, -1.7); g.ty.rotation.y = .5; g.club.add(g.ich, g.lars, g.sw, g.ty);
    return g.club;
  }

  // ---------- Wertung nach der Musikzeit ----------
  // Die Uhr des Tonmotors läuft unabhängig von der Bildrate. So gibt es auf langsamen und schnellen Handys gleich viele Punkte.
  // Wechselt der Ton zwischen zwei Messungen, bekommt jede die Hälfte der Zeit dazwischen.
  const rand = n => Math.min(.07, n.d * .45);
  function werte(g, jetzt, m, tol) {
    const alt = g.messung; g.messung = { t: jetzt, m }; if (!alt || jetzt <= alt.t || jetzt - alt.t > .18) return false;
    const mitte = (alt.t + jetzt) / 2, N = g.plan.n; let gut = false; while (g.nr < N.length && N[g.nr].t + N[g.nr].d <= alt.t) g.nr++;
    for (let i = g.nr; i < N.length && N[i].t < jetzt; i++) {
      const n = N[i], q = rand(n), a = Math.max(alt.t, n.t + q * 4 / 7), b = Math.min(jetzt, n.t + n.d - q * 3 / 7); if (b <= a) continue; g.zeit[i] += b - a;
      for (const [ton, von, bis] of [[alt.m, a, Math.min(mitte, b)], [m, Math.max(mitte, a), b]]) {
        if (ton == null || bis <= von) continue; let c = ton - g.nm[i]; if (g.art === 'mikro') c -= 12 * Math.round(c / 12); if (!(Math.abs(c) <= tol)) continue;
        gut = true; g.treff[i] += bis - von; const h = g.hit[i], l = h[h.length - 1]; if (l && von - l[1] < .06) l[1] = bis; else h.push([von, bis]);
      }
    }
    return gut;
  }
  const anteil = (g, i) => klemm(g.treff[i] * 1.15 / (g.plan.n[i].d - rand(g.plan.n[i])), 0, 1);

  // ---------- Pause und Weitersingen (auch beim App-Wechsel oder einem Anruf) ----------
  const pknopf = (t, gross) => { const b = Spiel.gui.querySelector('.liedpause'); if (b) { b.textContent = t; b.classList.toggle('gross', !!gross); } };
  function pause(g) {
    if (g?.id !== 'malle') return; if (g.ph === 'lade') { g.lauf = null; return g.d.wahl(g); }
    if (g.ph === 'weiter') { g.lauf = null; g.anfrage?.abort(); g.anfrage = null; g.ph = 'pause'; return pknopf('Weitersingen', 1); }
    if (g.ph !== 'sing' || !g.sp) return; g.pauseT = Math.max(g.einsatz ?? -Infinity, g.ac.currentTime - g.sp.t0);
    g.sp.aus(); g.sp = null; g.mi?.zu(); g.mi = null; g.fy = null; g.messung = null; g.ph = 'pause'; pknopf('Weitersingen', 1);
  }
  async function weiter(g) {
    if (g.ph !== 'pause' || document.hidden) return; const id = g.lauf = {}, weg = () => Spiel.g !== g || g.lauf !== id; g.ph = 'weiter'; pknopf('Einen Moment …', 1);
    try {
      await Promise.race([g.ac.resume(), new Promise(ok => setTimeout(ok, 1500))]); if (weg()) return;
      if (g.art === 'mikro') { let mi; try { g.anfrage = new AbortController(); mi = await Studio.mikro(g.ac, false, 0, g.anfrage.signal); } catch (e) { if (weg()) return; g.art = 'finger'; Spiel.gui.querySelector('.mart').textContent = FINGER; g.spuren = spuren(g); toast('Das Mikrofon ist aus. Du kannst mit dem Finger weiterspielen.'); }
        if (weg()) return mi?.zu(); if (mi) { g.mi = mi; mi.an = true; g.ms = undefined; } }
      if (document.hidden) { g.mi?.zu(); g.mi = null; g.ph = 'pause'; return pknopf('Weitersingen', 1); }
      // Kurz Luft holen (0,9 Sekunden), dann geht es genau an derselben Stelle weiter
      const ab = Math.max(0, g.pauseT); g.sp = Studio.spiel(g.ac, g.spuren, .9 + ab - g.pauseT, ab); g.einsatz = g.pauseT; g.ph = 'sing'; pknopf('Pause'); masse(g);
    } catch (e) { console.warn(e); if (weg()) return; g.mi?.zu(); g.mi = null; g.ph = 'pause'; pknopf('Weitersingen', 1); toast('Der Ton ist noch nicht bereit. Versuch es noch einmal.'); }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(Spiel.g); });
  const xName = t => $('gweg').setAttribute('aria-label', t);
  const FINGER = 'Finger hoch und runter: triff die Töne!';
  // Band und Gesang mit angeglichener Lautstärke: jedes Lied klingt gleich laut. Beim Singen ins Mikrofon leiser, damit es dich gut hört.
  const spuren = g => { const m = g.art === 'mikro', v = Studio.laut(g.li); return [[g.band, (m ? .6 : .95) * v], ...(g.stimme ? [[g.stimme, (m ? .32 : .8) * v]] : [])]; };

  // ---------- Notenbahn ----------
  function bahn(g) {
    g.messung = null; g.nr = 0; g.ms = undefined; g.tick = 0;
    const P = g.plan; let m = P.n.map(n => midi(n.h));
    // Echte Lieder: einzelne Ausreißer (gemessen) um eine Oktave in den Hauptbereich holen, damit die Bahn nicht zu hoch wird
    if (P.echt && m.length > 20) { const o = [...m].sort((a, b) => a - b), u = o[Math.floor(o.length * .05)], h = o[Math.floor(o.length * .95)]; m = m.map(x => { if (x > h + 1) x -= 12 * Math.ceil((x - h - 1) / 12); if (x < u - 1) x += 12 * Math.ceil((u - 1 - x) / 12); return Math.min(h + 1, Math.max(u - 1, x)); }); }
    g.lo = Math.min(...m) - 2.5; g.hi = Math.max(...m) + 2.5; g.nm = m; g.gold = P.n.map(n => n.ref && n.d >= (P.echt ? Math.max(.5, P.s * 1.1) : P.s * 1.9));
    g.hit = P.n.map(() => []); g.zeit = P.n.map(() => 0); g.treff = P.n.map(() => 0); g.spur = []; g.zw = -1;
    Spiel.gui.innerHTML = `<div class="malle-sing"><canvas class="mbahn" aria-hidden="true"></canvas><div class="mtext"><p class="zjetzt" aria-live="off"></p><p class="zdann"></p></div><small class="mart">${g.art === 'mikro' ? 'Sing ins Mikrofon!' : FINGER}</small></div><button class="knopf hell liedandere" data-g="andere">Anderes Lied</button><button class="knopf hell liedpause" data-g="liedpause">Pause</button>`;
    g.cv = Spiel.gui.querySelector('canvas'); g.cx = g.cv.getContext('2d'); g.zi = -2; masse(g);
  }
  function masse(g) { const c = g.cv; if (!c) return; const r = c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); g.cr = r; g.dp = d; const h = Spiel.host.getBoundingClientRect(); g.ua = klemm((h.bottom - r.top) / h.height + .02, .3, .75); }
  const yVon = (g, m, H) => { const pad = 8; return pad + (g.hi - m) / (g.hi - g.lo) * (H - pad * 2); };
  function male(g, T0) {
    const c = g.cx, W = g.cv.width, H = g.cv.height, d = g.dp, P = g.plan, x0 = W * .2, pps = W / 4.4, gold = '#ffd23a', fb = FARBE[S.wer] || '#ff7fb0'; c.clearRect(0, 0, W, H);
    c.fillStyle = '#ffffff14'; for (let i = 1; i < 5; i++) c.fillRect(0, Math.round(H * i / 5), W, d);
    const rh = Math.max(9 * d, (H - 16) / (g.hi - g.lo) * .9);
    P.n.forEach((n, i) => {
      const x = x0 + (n.t - T0) * pps, w = Math.max(4 * d, n.d * pps - 4 * d); if (x > W || x + w < 0) return; const y = yVon(g, g.nm[i], H) - rh / 2, r = rh / 2, gl = g.gold[i];
      c.fillStyle = gl ? '#ffd23a33' : '#ffffff2a'; c.strokeStyle = gl ? gold : '#ffffffcc'; c.lineWidth = 2 * d; rund(c, x, y, w, rh, r); c.fill(); c.stroke();
      c.save(); rund(c, x, y, w, rh, r); c.clip(); c.fillStyle = gl ? gold : fb; for (const [a, b] of g.hit[i]) c.fillRect(x0 + (a - T0) * pps, y, (b - a) * pps + 1, rh); c.restore();
    });
    c.fillStyle = '#ffffffaa'; c.fillRect(x0 - d, 0, 2 * d, H);
    // Deine Stimme: Spur und Punkt
    c.strokeStyle = fb; c.lineWidth = 3 * d; c.lineCap = 'round'; c.beginPath(); let an = false; for (const [t, m] of g.spur) { if (t < T0 - 1.6) continue; if (m == null) { an = false; continue; } const x = x0 + (t - T0) * pps, y = yVon(g, m, H); an ? c.lineTo(x, y) : c.moveTo(x, y); an = true; } c.stroke();
    const l = g.spur[g.spur.length - 1]; if (l && l[1] != null && T0 - l[0] < .2) { const y = yVon(g, l[1], H); c.fillStyle = '#fff'; c.shadowColor = fb; c.shadowBlur = 14 * d; c.beginPath(); c.arc(x0, y, 7 * d, 0, 7); c.fill(); c.shadowBlur = 0; }
  }
  function rund(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

  // Tonhöhe aus dem Mikrofon (YIN, halbe Abtastrate reicht für Stimmen)
  function tonhoehe(g) {
    const mi = g.mi; if (!mi || mi.pegel < .015) return null; const L = mi.l, want = 2048; let n = 0, i0 = L.length; while (i0 > 0 && n < want) n += L[--i0].length; if (n < want) return null;
    const roh = new Float32Array(n); let o = 0; for (let i = i0; i < L.length; i++) { roh.set(L[i], o); o += L[i].length; } if (L.length > 400) L.splice(0, L.length - 200);
    const x = new Float32Array(want / 2), a0 = n - want; for (let i = 0; i < x.length; i++) x[i] = (roh[a0 + i * 2] + roh[a0 + i * 2 + 1]) / 2;
    const sr = mi.sr / 2, W = 512, mx = Math.min(x.length - W - 1, Math.floor(sr / 80)), mn = Math.floor(sr / 900), dd = new Float32Array(mx + 2); let sum = 0, best = 0;
    for (let l = 1; l <= mx + 1; l++) { let s = 0; for (let i = 0; i < W; i++) { const q = x[i] - x[i + l]; s += q * q; } sum += s; dd[l] = s * l / (sum || 1); }
    for (let l = mn; l < mx; l++) if (dd[l] < .18) { while (l + 1 < mx && dd[l + 1] < dd[l]) l++; best = l; break; } if (!best) return null;
    const a = dd[best - 1], b = dd[best], cc = dd[best + 1], z = best + (a - cc) / (2 * (a - 2 * b + cc) || 1); return midi(sr / z);
  }

  // ---------- Das Spiel ----------
  const tanz = (f, t, art, takt, stark = 1) => { const u = f.userData; u.pose(art, t); if (art) return; const b = Math.sin(takt * Math.PI), w = Math.sin(takt * Math.PI / 2); u.inn.position.y = Math.abs(b) * .05 * stark; u.arm.forEach((a, i) => { const x = i ? 1 : -1; a.rotation.set(-.3 + w * x * .35 * stark, 0, x * (.35 + Math.abs(b) * .5 * stark)); }); u.ell.forEach((e, i) => e.rotation.set(-.9 - Math.abs(w) * .4, 0, 0)); u.kopf.rotation.z = w * .08; };
  Spiel.neu('malle', {
    schatten: 7, tipp: () => '',
    blick(g) { if (g.ph === 'flug') return { von: [.42, .16, 1], auf: [0, 6.9, 0], w: 5.6, h: 3, oben: .32, unten: .06 }; const s = !!g.spuren; const q = Spiel.host.clientWidth > Spiel.host.clientHeight; return { von: [0, .28, 1], auf: [0, s ? 1.55 : 1.4, -2], w: s ? 5.2 : 7.2, h: s ? (q ? 2.1 : 2.6) : 3.6, oben: q ? .26 : s ? .17 : .1, unten: s ? g.ua || .52 : q ? .1 : .4 }; },
    start(g) {
      if (typeof Lars3D !== 'undefined') Lars3D.laden();
      g.alt = { near: Spiel.sc.fog.near, fog: Spiel.sc.fog.color.clone(), far: Spiel.sc.fog.far, l: [] }; Spiel.sc.traverse(o => { if (o.isLight && !g.root.getObjectById(o.id)) g.alt.l.push([o, o.intensity]); });
      g.flug = flugszene(g); g.root.add(g.flug); club(g); g.club.visible = false; g.root.add(g.club); g.ph = 'flug'; g.f0 = 0; Optik.him = ['#3f8fdb', '#cfeaff'];
      Spiel.gui.innerHTML = `<div class="malle-flug"><div class="mroute"><b>Hannover</b><span><i></i><em>✈</em></span><b>Palma</b></div><p class="mbla"></p>${knopf('skip', 'Überspringen')}</div>`; g.bla = -1;
      if (direkt) { direkt = 0; this.landen(g); } else if (typeof Flug !== 'undefined' && Flug) { g.flug.visible = false; Flug.an(g, () => this.landen(g)); } else { Snd.wusch?.(); }
    },
    landen(g) {
      g.flug.visible = false; g.club.visible = true; g.ph = 'wahl'; Optik.him = ['#120822', '#2a0f45']; Spiel.sc.fog.color.set('#160a28'); Spiel.sc.fog.near = 14; Spiel.sc.fog.far = 40; Spiel.sc.userData = { sky: 0, ao: .5 };
      for (const [l, i] of g.alt.l) l.intensity = i * .3; this.wahl(g); Spiel.tipp('Willkommen im Limokönig!', 2600);
    },
    wahl(g) {
      g.ph = 'wahl'; g.lauf = null; g.wahlT = performance.now(); xName('Heimfliegen'); this.stopp(g); Spiel.stand(0, ''); $('gname').textContent = 'Limokönig'; const B = S.malle?.best || {}, frei = !Studio.gesperrt(), art = g.art || S.malle?.art || (frei ? 'mikro' : 'finger');
      Spiel.gui.innerHTML = `<div class="pult kara malle-wahl"><h2>Welcher Hit?</h2>${MLIEDER.map(L => `<button class="knopf hell lz" data-g="l:${L.id}"><span>${L.name}<small>${L.was}${B[L.id] ? ` · ${'★'.repeat(B[L.id] >= .85 ? 3 : B[L.id] >= .55 ? 2 : 1)}` : ''}</small></span></button>`).join('')}
        <div class="mwie">${frei ? `${knopf('a:mikro', '🎤 Singen', art === 'mikro' ? 'gelb' : 'hell')}${knopf('a:finger', '☝️ Finger', art === 'finger' ? 'gelb' : 'hell')}` : `<p class="klein">Hier geht nur der Finger: Das Mikrofon ist auf dieser Seite gesperrt. Mit Stimme singen kannst du unter <a href="${Studio.ADRESSE}" target="_blank" rel="noopener">${Studio.ADRESSE.replace('https://', '')}</a></p>`}</div>${S.ton ? '' : knopf('tonan', 'Ton anmachen', 'gelb')}${knopf('heim', 'Heimfliegen', 'hell')}</div>`;
      g.art = frei ? art : 'finger';
    },
    async los(g, L) {
      const ac = Snd.ac(); if (!ac) return toast('Der Ton ist aus. Schalte ihn in den Einstellungen an, dann spielt die Band!'); const id = g.lauf = {}; g.ac = ac; g.li = L; g.plan = liedplan(L); g.ph = 'lade'; xName('Anderes Lied'); $('gname').textContent = L.name;
      Spiel.gui.innerHTML = `<div class="pult kara"><h2>Die Band stimmt die Gitarren …</h2>${knopf('andere', 'Anderes Lied')}</div>`;
      // Bleibt die Frage nach dem Mikrofon offen, geht es auch mit dem Finger weiter
      if (g.art === 'mikro') setTimeout(() => { if (Spiel.g === g && g.lauf === id && g.ph === 'lade' && !g.mi) Spiel.gui.querySelector('.pult')?.insertAdjacentHTML('beforeend', `<p class="klein">Das dauert lange. Kommt eine Frage zum Mikrofon? Dann tippe auf „Erlauben“.</p>${knopf('fingerlos', 'Mit dem Finger spielen', 'gelb')}`); }, 8000);
      if (g.art === 'mikro') { try { g.anfrage = new AbortController(); const mi = await Studio.mikro(ac, false, 0, g.anfrage.signal); if (Spiel.g !== g || g.lauf !== id) return mi.zu(); g.mi = mi; mi.an = true; } catch (e) { if (Spiel.g !== g || g.lauf !== id) return; console.warn(e); g.mi = null; g.art = 'finger'; toast('Das Mikrofon geht gerade nicht. Du spielst mit dem Finger.'); } }
      let B, F; try { [B, F] = await Promise.all([Studio.band(L, g.art === 'mikro' ? .12 : .45), L.mp3 ? Studio.fanny(ac, L).catch(() => null) : null]); } catch (e) { console.error(e); } if (Spiel.g !== g || g.lauf !== id) return;
      if (!B) { this.stopp(g); toast('Die Musik lädt gerade nicht. Versuch es gleich noch mal.'); return this.wahl(g); }
      g.ph = 'sing'; bahn(g); g.band = B; g.stimme = F; g.einsatz = null; g.spuren = spuren(g); g.sp = Studio.spiel(ac, g.spuren, Studio.vorlauf(g.plan)); g.fy = null; g.pk = 0; g.max = g.plan.n.reduce((a, n, i) => a + n.d / g.plan.s * (g.gold[i] ? 2 : 1), 0); if (document.hidden) pause(g);
    },
    stopp(g) { g.anfrage?.abort(); g.anfrage = null; g.spuren = g.band = g.stimme = null; g.einsatz = null; g.sp?.aus(); g.sp = null; g.mi?.zu?.(); g.mi = null; },
    step(g, dt) {
      const t = g.t;
      if (g.ph === 'flug') {
        const f = g.f0 += dt, k = klemm(f / 8, 0, 1); g.fl.position.y = 7 - Math.max(0, f - 5.5) * .9 + Math.sin(t * 1.3) * .12; g.fl.rotation.x = Math.sin(t * .7) * .06; g.fl.rotation.z = -Math.max(0, f - 5.5) * .05;
        for (const w of g.wolken) { w.position.z += dt * 22; if (w.position.z > 12) w.position.z -= 130; } g.ins.position.z = -150 + k * 142;
        const e = Spiel.gui.querySelector('.mroute span'); if (e) e.style.setProperty('--k', k); const b = [[0, 'Onkel Lars: Anschnallen, Mädels!'], [2.6, 'Tyson schnarcht schon wieder …'], [5.2, 'Onkel Lars: Da unten! Mallorca!']].filter(x => f >= x[0]).length - 1;
        if (b !== g.bla) { g.bla = b; const p = Spiel.gui.querySelector('.mbla'); if (p) p.textContent = [[0, 'Onkel Lars: Anschnallen, Mädels!'], [2.6, 'Tyson schnarcht schon wieder …'], [5.2, 'Onkel Lars: Da unten! Mallorca!']][b]?.[1] || ''; }
        if (f > 8.4) this.landen(g); return;
      }
      // Steht die Tonuhr (nach einem Anruf oder Siri), liefe das Lied nie weiter: dann von selbst in die Pause, „Weitersingen“ weckt den Ton
      if (g.ph === 'sing' && g.sp) { const u = g.ac.currentTime; if (u !== g.tonU) { g.tonU = u; g.tonS = 0; } else if ((g.tonS = (g.tonS || 0) + dt) > 3) { g.tonS = 0; pause(g); } }
      if (g.ph === 'pause' || g.ph === 'weiter') return; // Pause: alle halten kurz still
      if (g.einsatz != null && g.sp) { if (g.ac.currentTime - g.sp.t0 < g.einsatz) return; g.einsatz = null; }
      // Im Club: alles tanzt im Takt
      const s = g.plan?.s || .5, T0 = g.sp && g.ac ? g.ac.currentTime - g.sp.t0 : t, takt = (T0 - (g.sp ? g.plan?.b0 || 0 : 0)) / s, schlag = takt - Math.floor(takt);
      g.kugel.rotation.y += dt * .6; g.kegel.forEach((k, i) => { k.rotation.z = Math.sin(t * .9 + i * 1.7) * .55; k.rotation.x = Math.sin(t * .6 + i) * .3; });
      g.lampen.forEach((l, i) => { l.intensity = 1.2 + 2.6 * Math.pow(1 - schlag, 3) * (Math.floor(takt) % 3 === i ? 1.4 : .5); l.position.x = -3 + i * 3 + Math.sin(t * .8 + i * 2) * 1.2; });
      g.fl4.forEach((m, i) => { m.emissiveIntensity = .12 + (Math.floor(takt) % 4 === i ? .9 * (1 - schlag) : 0); }); g.kante.color.setHSL((t * .1) % 1, .9, .6);
      let treffer = false, singt = false;
      if (g.ph === 'sing' && g.sp) {
        const P = g.plan, lag = g.art === 'mikro' ? (g.ac.outputLatency || .04) + .07 : 0, Te = T0 - lag, tol = S.klasse === 'gross' ? .75 : 1.05; let m = null;
        if (g.art === 'mikro') { if ((g.tick = (g.tick || 0) + 1) % 2 === 0 || g.ms === undefined) g.ms = tonhoehe(g); m = g.ms; } else if (g.fy != null && g.cr) { const h = g.cr.height, y = klemm(g.fy - (g.cr.top - Spiel.host.getBoundingClientRect().top), 8, h - 8); m = g.hi - (y - 8) / (h - 16) * (g.hi - g.lo); }
        singt = m != null; const i = P.n.findIndex(n => Te >= n.t && Te < n.t + n.d); let zeig = m;
        treffer = werte(g, Te, m, tol);
        if (i >= 0) { if (m != null && g.art === 'mikro') zeig = m - 12 * Math.round((m - g.nm[i]) / 12); if (treffer && g.gold[i] && Math.random() < dt * 6) Spiel.fx.funken(v3(0, 2.2, -1.8), 2, ['#ffd84a', '#fff3b0'], .35); }
        else if (m != null && g.art === 'mikro') { const n = P.n.find(n => n.t > Te) || P.n[P.n.length - 1], z = midi(n.h); let c = m - z; c -= 12 * Math.round(c / 12); zeig = z + c; }
        g.spur.push([T0, zeig]); if (g.spur.length > 400) g.spur.splice(0, 100);
        // Punkte: jeder Ton zählt nach Länge, goldene doppelt
        let pk = 0; P.n.forEach((n, k) => { if (n.t + n.d <= Te) pk += n.d / P.s * (g.gold[k] ? 2 : 1) * anteil(g, k); }); g.pk = pk; const pts = Math.round(pk / g.max * 1000);
        Spiel.stand(klemm(T0 / P.dauer, 0, 1), `${pts} Punkte`);
        // Nach jeder Zeile ein Urteil
        const z = Studio.zeile(P, Te);
        if (z !== g.zw) { if (g.zw >= 0) { const nn = P.n.map((n, k) => [n, k]).filter(([n]) => n.z === g.zw), mx = nn.reduce((a, [n]) => a + n.d, 0), q = nn.reduce((a, [n, k]) => a + n.d * anteil(g, k), 0) / (mx || 1); Spiel.wort(q > .85 ? 'Wahnsinn!' : q > .6 ? 'Super!' : q > .35 ? 'Gut!' : q > .1 ? 'Weiter so!' : g.art === 'mikro' ? 'Lauter!' : 'Finger drauf!', [Spiel.host.clientWidth / 2, Spiel.host.clientHeight * (1 - (g.ua || .5)) - 34], q > .6 ? 'gold lang' : 'lang'); if (q > .6) Snd.gut(3); } g.zw = z; }
        const J = Spiel.gui.querySelector('.zjetzt'), D = Spiel.gui.querySelector('.zdann');
        const zi = Studio.zeile(P, T0); if (J && (zi !== g.zi || zi === P.zeilen.length && J.textContent === '♪ ♫ ♪')) { g.zi = zi; J.innerHTML = zi < P.zeilen.length ? P.n.filter(n => n.z === zi).map(n => `<span data-t="${n.t}">${n.x}${n.we ? ' ' : ''}</span>`).join('') : g.stimme && T0 < Studio.gesangBis(g.stimme) - 1.5 ? '♪ ♫ ♪' : 'Bravo!'; D.textContent = P.zeilen[zi + 1]?.txt || ''; }
        if (J) { J.querySelectorAll('span').forEach(e => e.classList.toggle('an', T0 >= +e.dataset.t - .03)); const von = P.zeilen[0].von, c = Math.ceil((von - T0) / s); if (T0 < von && c <= 4 && c > 0) { J.textContent = c + ' …'; g.zi = -2; } } // danach kommt die erste Zeile wieder
        male(g, T0); if (T0 >= P.dauer - .02 && Te >= P.n[P.n.length - 1].t + P.n[P.n.length - 1].d) this.fertig(g);
      }
      // Figuren
      // Der Mund folgt den Silben und der echten Gesangsspur: In Pausen und beim Atmen ist er zu
      const sing = g.ph === 'sing' && !!g.sp, silbe = sing ? Studio.lippen(g.plan, T0) : 0, laut = g.stimme ? Studio.mund(g.stimme, T0, sing ? silbe || 3 : 0) : silbe, m1 = (f, m) => { f.userData.mund = g.aus ? 2 : sing ? Studio.form(f, m) : null; };
      m1(g.ich, singt ? silbe : g.art === 'mikro' ? 0 : laut); tanz(g.ich, t * 2, g.aus ? 'jubel' : '', takt, sing ? .6 : 1);
      const ref = sing && g.plan.zeilen.some(z => z.ref && T0 > z.von && T0 < z.bis); m1(g.lars, ref ? laut : 0); tanz(g.lars, t * 2, g.aus ? 'jubel' : '', takt + .5, 1.1); m1(g.sw, ref ? laut : 0); tanz(g.sw, t * 2, g.aus ? 'jubel' : '', takt, .9);
      g.ty.userData.gl = 1; g.ty.userData.pose(g.aus || treffer ? 'jubel' : 'sitzen', t);
      g.leute.forEach((p, i) => { const h = treffer || g.aus ? 1 : .45; p.position.y = Math.abs(Math.sin((takt + p.userData.ph) * Math.PI)) * .14 * h; p.userData.ar.forEach((a, k) => { a.rotation.z = (k ? -1 : 1) * (treffer || g.aus ? 2.6 + Math.sin(t * 6 + i) * .3 : .3 + Math.sin(takt * Math.PI + i) * .2); }); });
    },
    fertig(g) {
      if (g.ph !== 'sing') return; g.ph = 'aus'; const q = klemm(g.pk / g.max, 0, 1); letzt = { L: g.li, q, pts: Math.round(q * 1000) }; this.stopp(g); Spiel.ende(q, titel(q) + '!');
    },
    // Das X führt beim Laden und Singen zurück zur Liedauswahl, nicht nach Hause. Erst dort heißt es Heimfliegen.
    xweg(g) {
      if (g.aus) { g.warte = 0; return true; } // Lied ist gerade fertig: gleich zum Ergebnis, die Gage geht nicht verloren
      if (g.ph === 'wahl') return performance.now() - g.wahlT < 700; // schneller Doppeltipp auf das X fliegt nicht aus Versehen heim
      if (!['lade', 'sing', 'pause', 'weiter'].includes(g.ph)) return false;
      Snd.klack(); this.wahl(g); return true;
    },
    down(g, p) { if (g.ph === 'flug') return; if (g.ph === 'sing' && g.art === 'finger') g.fy = p.y; },
    move(g, p) { if (g.ph === 'sing' && g.art === 'finger' && g.fy != null) g.fy = p.y; },
    up(g) { g.fy = null; },
    knopf(g, x) {
      if (x === 'liedpause') return g.ph === 'sing' ? pause(g) : weiter(g);
      Snd.klack(); if (x === 'skip') return this.landen(g); if (x === 'andere') return this.wahl(g); if (x === 'heim') { Spiel.aus(); return zurueck(); } if (x === 'fingerlos') { const L = g.li; g.art = 'finger'; this.wahl(g); g.art = 'finger'; return this.los(g, L); }
      if (x === 'tonan') { S.ton = 1; speichern(); return this.wahl(g); }
      if (x.startsWith('a:')) { g.art = x.slice(2); (S.malle ||= {}).art = g.art; speichern(); return this.wahl(g); }
      if (x.startsWith('l:')) { const L = MLIEDER.find(l => l.id === x.slice(2)); if (L) this.los(g, L); }
    },
    ende(g) {
      this.stopp(g); g.lauf = null; xName('Spiel abbrechen'); Spiel.sc.fog.color.copy(g.alt.fog); Spiel.sc.fog.near = g.alt.near; Spiel.sc.fog.far = g.alt.far; for (const [l, i] of g.alt.l) l.intensity = i;
    },
  });
  addEventListener('resize', () => { const g = Spiel.g; if (g?.id === 'malle' && g.ph === 'sing') setTimeout(() => masse(g), 50); });

  // ---------- Danach: Urteil, Gage und noch ein Lied ----------
  function danach(q) {
    const l = letzt || { q, pts: Math.round(q * 1000), L: MLIEDER[0] }, st = q >= .85 ? 3 : q >= .55 ? 2 : q >= .25 ? 1 : 0, geld = Math.round(20 + q * 45), m = S.malle ||= {}; m.best ||= {}; const rek = q > (m.best[l.L.id] || 0) + .001; if (rek) m.best[l.L.id] = q; m.n = (m.n || 0) + 1;
    S.geld += geld; S.st += st; S.zuletzt = 'malle'; speichern(); World.mount($('szene')); zeige();
    const satz = eins(MTEXT.lob[q >= .7 ? 0 : q >= .35 ? 1 : 2]);
    blatt(`<div class="band">${titel(q)}</div><div class="sterne" role="img" aria-label="${st} von 3 Sternen">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= st ? 'an' : ''}" style="--i:${i}"><path d="M12 1.800l3.100 6.600 7.100.9-5.200 5 1.300 7.200L12 18l-6.300 3.500L7 14.300l-5.200-5 7.100-.9z"/></svg>`).join('')}<svg width="0" height="0" style="position:absolute;width:0"><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe98a"/><stop offset="1" stop-color="#ffb400"/></linearGradient></svg></div><div class="roll"><div class="sagt">${Fig.bild('lars')}<p>„${satz}"</p></div><div class="gewinn"><div><b>${MUENZE}<span id="zg">+0 €</span></b><small>Gage vom Limokönig</small></div><div><b>${l.pts}</b><small>${rek ? 'Punkte · Rekord!' : 'Punkte'}</small></div></div></div><button class="knopf gelb breit" id="mnoch">Noch ein Lied</button><button class="knopf hell breit" data-a="zu">Heimfliegen</button>`, 'ergebnis');
    try { const d = typeof LARS_TON !== 'undefined' && LARS_TON[satz]; if (S.ton && (d || S.vor)) Stimme.sag(satz, null, false, d || undefined); } catch {}
    zaehle($('zg'), geld, x => '+' + eur(x)); if (st > 1) konfetti(40); $('mnoch').addEventListener('click', () => { zu(); direkt = 1; Spiel.start('malle'); });
  }
  const bild = () => { const q = new T.Group(); const k = new T.Mesh(new T.IcosahedronGeometry(.8, 2), new T.MeshStandardMaterial({ color: '#e8eef5', metalness: 1, roughness: .15, flatShading: true })); k.position.y = 1.2; q.add(k); palme(q, 1.1, -.3, .55); return q; };
  return { anruf, frag, danach, bild, LIEDER: MLIEDER };
})();
