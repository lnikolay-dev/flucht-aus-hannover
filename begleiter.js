// Persönliche tierische Begleiter: Johanna hat einen kleinen Löwen, Paulina einen kleinen Feuerdrachen.
// Öffentlich: Begleiter.figur, name, bildHtml, oeffne, nachUebung, moment, imHaus. Daten je Spielerin in Herz.daten('begleiter').
// Grundregel: Die Begleiter werden nie traurig wegen Pausen. Nichts geht verloren, alles ist freiwillig.
const Begleiter = (() => {
  const T = THREE, { M, sp, cp, to, put } = K, PI = Math.PI, V = (x, y, z) => new T.Vector3(x, y, z);
  const art = wer => wer === 'paulina' ? 'drache' : 'loewe';
  const D = () => Herz.daten('begleiter');
  const eig = wer => !!window.S && wer === S.wer;
  const tag = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const NAME0 = { loewe: 'Kleiner Löwe', drache: 'Kleiner Drache' };
  const NAMEN = { loewe: ['Leo', 'Fussel', 'Honig', 'Sunny', 'Bruno', 'Lumi'], drache: ['Funki', 'Glut', 'Pepper', 'Flämmchen', 'Rubin', 'Zisch'] };

  // ---------- Entwicklung: Stufen nach schönen Erinnerungen, nie zurück ----------
  const STUFE_AB = [0, 3, 8, 15, 25];
  const STUFEN = {
    loewe: [['Kleines Herz', 'traut sich noch wenig zu'], ['Erster Mut', 'hat zum ersten Mal Nein gesagt'], ['Mutige Pfote', 'meldet sich schon manchmal'], ['Starkes Herz', 'sagt seine Meinung'], ['Löwenmut', 'steht aufrecht und strahlt']],
    drache: [['Kleiner Funke', 'sprüht noch wild herum'], ['Warmer Funke', 'merkt, wenn die Wut kommt'], ['Ruhige Glut', 'kann tief durchatmen'], ['Sanftes Feuer', 'pustet lieber Seifenblasen'], ['Weiser Drache', 'kennt seine Gefühle gut']],
  };
  function stufe() { if (!window.S || !S.wer) return 0; const d = D(), n = Herz.anzahl(), s = Math.max(d.stufe || 0, STUFE_AB.filter(a => n >= a).length - 1); d.stufe = s; return s; }

  // ---------- Kunststücke und Fähigkeiten ----------
  const KUNST = [['winken', 'Winken', 0], ['jubel', 'Jubeln', 0], ['tanzen', 'Tanzen', 2], ['huepfen', 'Hüpfen', 5], ['drehen', 'Pirouette', 9], ['verbeugen', 'Verbeugen', 14], ['purzelbaum', 'Purzelbaum', 20], ['stolz', 'Stolz-Pose', 28]];
  const FAEHIG = {
    loewe: [['bruellen', 'Mut-Brüller', 1, 'ROOOAR! … Huch. War das ich? Das war ja richtig mutig!'], ['mutsprung', 'Mutsprung', 2, 'Hopp! Früher hätte ich mich das nie getraut.'], ['hilfe', 'Um Hilfe fragen', 3, 'Kannst du mir bitte helfen? … Siehst du, ich trau mich jetzt.'], ['leuchten', 'Goldmähne', 4, 'Wenn ich mich stark fühle, leuchtet meine Mähne. Schau!']],
    drache: [['blasen', 'Seifenblasen-Puste', 1, 'Ffffff … ganz langsam. Seifenblasen statt Feuer!'], ['atmen', 'Drachenatem', 2, 'Ein … und aus. Mein Bauch wird ganz warm und ruhig.'], ['fliegen', 'Kleine Flugrunde', 3, 'Mit Schwung, aber ganz gelassen. Wuuusch!'], ['kuschelfeuer', 'Kuschelfeuer', 4, 'Ein kleines, gemütliches Feuer. Zum Hände wärmen.']],
  };

  // ---------- Farben ----------
  const FARBE = {
    loewe: { fell: '#e59a3a', hell: '#fbdcaa', dunkel: '#a85a22', maehne: '#9c4418', maehne2: '#c4642a', nase: '#7b3a33', iris: '#b8741f', backe: '#ff8f9f', mund: '#5a2228', pfote: '#f2b866' },
    drache: { fell: '#e8502a', hell: '#ffcf5c', dunkel: '#a8321a', fluegel: '#ff9f2e', horn: '#fff0cf', stachel: '#ffb21e', iris: '#2f9c6a', backe: '#ff8fa0', mund: '#5a1e22', pfote: '#ef6438' },
  };
  const GE = {}, kegel = (r, h, n = 16) => GE['k' + r + ',' + h + ',' + n] ||= new T.ConeGeometry(r, h, n), kugel = (r, w = 16, h = 12) => GE['s' + r + ',' + w] ||= new T.SphereGeometry(r, w, h);
  const form2 = (k, pts, depth = .012) => GE[k] ||= (() => { const s = new T.Shape(); pts.forEach((a, i) => i ? s.lineTo(...a) : s.moveTo(...a)); s.closePath(); const e = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: .004, bevelThickness: .004, bevelSegments: 2 }); e.translate(0, 0, -depth / 2); return e; })();
  const stern = (r = .05) => form2('stern' + r, Array.from({ length: 10 }, (_, i) => { const w = PI / 2 + i * PI / 5, q = i % 2 ? r * .45 : r; return [Math.cos(w) * q, Math.sin(w) * q]; }), r * .35);
  const zett = () => form2('zett', [[-.04, .045], [.04, .045], [.04, .028], [-.012, -.028], [.04, -.028], [.04, -.045], [-.04, -.045], [-.04, -.028], [.012, .028], [-.04, .028]], .012);

  // ---------- Weiche Formen wie aus Knete (einmal je Tier) ----------
  const FORM = {};
  function formen(a) {
    if (FORM[a]) return FORM[a];
    const { feld, netz, farbe, tief, stufe: st } = Form, F = FARBE[a], L = a === 'loewe', c = h => K.col(h), tmp = new T.Color(), FE = c(F.fell), HE = c(F.hell), NA = c('#3a1d18');
    const KOPF = L ? [['e', [0, 0, 0], [.25, .215, .215], .1], ['e', [.068, -.075, .14], [.095, .075, .085], .07], ['e', [0, -.12, .12], [.06, .045, .055], .05], ['e', [0, -.02, .16], [.05, .05, .06], .06]]
      : [['e', [0, .02, 0], [.235, .21, .205], .1], ['e', [0, -.085, .12], [.15, .095, .135], .09], ['e', [.05, -.06, .2], [.055, .05, .06], .05], ['-e', [.045, -.055, .262], [.016, .012, .02], .012]];
    const RUMPF = [['e', [0, .3, 0], [.185, .2, .165], .1], ['e', [0, .25, .03], [.165, .16, .15], .08], ['e', [0, .45, -.01], [.12, .08, .11], .07], ['e', [0, .14, -.01], [.15, .08, .13], .06]];
    const fK = feld(KOPF, 'x'), fR = feld(RUMPF, 'x');
    const kopf = farbe(netz(fK, [-.34, -.3, -.3], [.34, .3, .34], .0085), (x, y, z, nx, ny, nz) => {
      const col = tmp.copy(FE);
      if (L) { col.lerp(HE, st(.07, .15, z) * st(.03, -.05, y) * .95); col.lerp(HE, st(.08, .14, z) * st(-.08, -.12, y)); }
      else { col.lerp(HE, st(-.09, -.15, y) * st(.04, .16, z) * .9); col.lerp(NA, st(.026, .01, Math.hypot(Math.abs(x) - .045, y + .055, z - .258))); }
      return col.multiplyScalar(.78 + .22 * tief(fK, x, y, z, nx, ny, nz, .04));
    });
    const rumpf = farbe(netz(fR, [-.26, -.02, -.26], [.26, .6, .26], .0095), (x, y, z, nx, ny, nz) => { const col = tmp.copy(FE); col.lerp(HE, st(.06, .13, z) * st(.12, .05, Math.abs(x)) * st(.42, .34, y) * st(.07, .14, y) * .95); return col.multiplyScalar(.78 + .22 * tief(fR, x, y, z, nx, ny, nz, .04)); });
    return FORM[a] = { kopf, rumpf, mat: Form.stoff(L ? 'kurzfell' : 'haut', L ? .82 : .5) };
  }
  // Flügel: kleine Fledermausform mit drei Bögen
  const fluegelGeo = () => form2('fluegel', [[0, 0], [.06, .07], [.14, .15], [.24, .2], [.3, .17], [.27, .1], [.22, .07], [.2, .02], [.15, .04], [.12, -.01], [.07, .02], [.03, -.03]], .01);

  // ---------- Kleidung und Accessoires ----------
  const ZEUG = {
    halstuch: { n: 'Halstuch', slot: 'hals', ab: 0 }, schleife: { n: 'Schleife', slot: 'kopf', ab: 0 }, blume: { n: 'Blume', slot: 'kopf', ab: 2 }, brille: { n: 'Brille', slot: 'augen', ab: 4 },
    fliege: { n: 'Fliege', slot: 'hals', preis: 25 }, sonnenbrille: { n: 'Sonnenbrille', slot: 'augen', preis: 30 }, muetze: { n: 'Pudelmütze', slot: 'kopf', preis: 35 }, umhang: { n: 'Sternenumhang', slot: 'ruecken', preis: 60 },
    krone: { n: 'Krone', slot: 'kopf', ab: 12 }, medaille: { n: 'Mutmedaille', nd: 'Ruhestein', slot: 'hals', ab: 20 },
  };
  const zname = (id, a) => a === 'drache' && ZEUG[id].nd || ZEUG[id].n;
  const ZBAU = {
    halstuch(a) { const q = new T.Group(), m = M(a === 'loewe' ? '#e8483f' : '#2f8fe0', { roughness: .85, art: 'stoff' }); to(q, m, [.15, .034], [0, 0, 0], [PI / 2, 0, 0], [1, 1, .85]); put(q, kegel(.085, .14, 3), m, [0, -.075, .135], [PI, 0, 0], [1, 1, .32]); for (const [x, y] of [[-.03, -.045], [.03, -.045], [0, -.09], [0, -.03]]) sp(q, M('#ffffff', { roughness: .8 }), .011, [x, y, .152]); return q; },
    schleife(a) { const q = new T.Group(), m = M(a === 'loewe' ? '#ff5fa2' : '#9b6cff', { roughness: .5 }); put(q, kegel(.045, .085, 14), m, [-.042, 0, 0], [0, 0, -PI / 2], [1, 1, .5]); put(q, kegel(.045, .085, 14), m, [.042, 0, 0], [0, 0, PI / 2], [1, 1, .5]); sp(q, m, .024, [0, 0, .005]); return q; },
    blume() { const q = new T.Group(); for (let i = 0; i < 6; i++) { const w = i / 6 * PI * 2; sp(q, M(i % 2 ? '#ffffff' : '#ffd0e4', { roughness: .6 }), .026, [Math.cos(w) * .032, Math.sin(w) * .032, 0], [1, 1, .45]); } sp(q, M('#ffc928', { roughness: .5 }), .02, [0, 0, .01]); return q; },
    brille(a, dunkel) { const q = new T.Group(), m = M(dunkel ? '#1f2433' : a === 'loewe' ? '#e2475a' : '#3b4cc0', { roughness: .3, metalness: .2 }); for (const s of [-1, 1]) { to(q, m, [.052, .008], [s * .095, 0, s * -.012], [0, s * .32, 0]); if (dunkel) K.cy(q, M('#1a2030', { roughness: .1, metalness: .5 }), [.05, .05, .006, 24], [s * .095, 0, s * -.012], [PI / 2, 0, s * .32]); } cp(q, m, [.007, .03], [0, .01, .008], [0, 0, PI / 2]); return q; },
    sonnenbrille(a) { return ZBAU.brille(a, 1); },
    fliege() { const q = ZBAU.schleife('drache'); q.traverse(m => { if (m.isMesh) m.material = M('#3a63d8', { roughness: .45 }); }); q.scale.setScalar(.85); return q; },
    muetze(a) { const q = new T.Group(), m = M(a === 'loewe' ? '#4b8fe2' : '#8a5be0', { roughness: .9, art: 'stoff' }), w = M('#ffffff', { roughness: .95, art: 'fell' }); put(q, GE.mue ||= new T.SphereGeometry(.165, 28, 14, 0, PI * 2, 0, PI / 2), m, [0, 0, 0], [0, 0, 0], [1.08, .95, 1.05]); to(q, w, [.172, .034], [0, .01, 0], [PI / 2, 0, 0]); sp(q, w, .055, [0, .17, 0]); return q; },
    umhang() { const q = new T.Group(), tx = GE.umtx ||= K.tex(256, 256, (c, w, h) => { c.fillStyle = '#5b3fc4'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd95a'; for (let i = 0; i < 26; i++) { const x = (i * 97) % w, y = (i * 61) % h, r = 5 + (i % 3) * 3; c.beginPath(); for (let k = 0; k < 10; k++) { const ww = -PI / 2 + k * PI / 5, rr = k % 2 ? r * .45 : r; c.lineTo(x + Math.cos(ww) * rr, y + Math.sin(ww) * rr); } c.fill(); } }); const m = new T.MeshStandardMaterial({ map: tx, roughness: .8, side: T.DoubleSide }); const u = new T.Mesh(GE.umg ||= new T.CylinderGeometry(.165, .26, .4, 28, 1, true, PI - 1.4, 2.8), m); u.castShadow = true; q.add(u); for (const s of [-1, 1]) sp(q, K.GOLD, .022, [s * .1, .19, .1]); return q; },
    krone() { const q = new T.Group(); K.cy(q, K.GOLD, [.085, .078, .055, 24], [0, 0, 0]); for (let i = 0; i < 6; i++) { const w = i / 6 * PI * 2; put(q, kegel(.022, .05, 8), K.GOLD, [Math.sin(w) * .075, .05, Math.cos(w) * .075]); sp(q, K.GOLD, .011, [Math.sin(w) * .075, .078, Math.cos(w) * .075]); } sp(q, M('#e8304a', { roughness: .1, metalness: .3 }), .018, [0, 0, .082], [1, 1, .6]); sp(q, M('#2f7fe8', { roughness: .1, metalness: .3 }), .013, [.055, 0, .062], [1, 1, .6]); sp(q, M('#2f7fe8', { roughness: .1, metalness: .3 }), .013, [-.055, 0, .062], [1, 1, .6]); return q; },
    medaille(a) { const q = new T.Group(), b = M(a === 'loewe' ? '#e8483f' : '#2f8fe0', { roughness: .7 }); for (const s of [-1, 1]) cp(q, b, [.012, .09], [s * .045, .06, -.02], [.3, 0, s * .55]); if (a === 'loewe') { K.cy(q, K.GOLD, [.045, .045, .012, 26], [0, 0, 0], [PI / 2, 0, 0]); put(q, stern(.03), M('#ffe07a', { roughness: .3, metalness: .6 }), [0, 0, .01]); } else sp(q, M('#38c7b8', { roughness: .08, metalness: .2 }), .04, [0, 0, 0], [1, 1.2, .7]); return q; },
  };
  const ZWO = { halstuch: () => ['leib', [0, .435, 0], [.12, 0, 0]], schleife: a => a === 'loewe' ? ['kopf', [.15, .21, .07], [0, 0, -.45]] : ['kopf', [-.13, .18, .1], [0, 0, .4]], blume: a => ['kopf', [-.17, .15, .1], [0, -.5, .2]], brille: a => ['kopf', [0, a === 'loewe' ? .025 : .055, .222], [0, 0, 0]], sonnenbrille: a => ['kopf', [0, a === 'loewe' ? .025 : .055, .222], [0, 0, 0]], fliege: () => ['leib', [0, .45, .145], [0, 0, 0]], muetze: a => ['kopf', [0, a === 'loewe' ? .14 : .13, -.01], [-.2, 0, .12]], umhang: () => ['leib', [0, .29, 0], [0, 0, 0]], krone: a => ['kopf', a === 'loewe' ? [0, .275, -.02] : [0, .215, -.01], [-.15, 0, 0]], medaille: () => ['leib', [0, .36, .16], [-.15, 0, 0]] };
  const ZC = {}; const zeugTeil = (id, a) => (ZC[id + a] ||= (() => { const q = ZBAU[id](a), b = K.bake(q); return b; })()).clone();

  // ---------- Die Figur ----------
  const SCA = { loewe: .9, drache: .96 };
  function figur(wer, o = {}) {
    wer = wer || window.S?.wer || 'johanna'; const a = art(wer), L = a === 'loewe', F = FARBE[a], G = formen(a), mein = eig(wer);
    const st = o.stufe ?? (mein ? stufe() : 2), zeug = o.zeug ?? (mein ? (D().zeug || {}) : {});
    const SC = SCA[a], f = new T.Group(), inn = new T.Group(), mitte = new T.Group(), leib = new T.Group(); f.add(inn); inn.add(mitte); mitte.position.y = .32; mitte.add(leib); leib.position.y = -.32; inn.scale.setScalar(SC * (o.groesse || 1));
    const FELL = M(F.fell, { roughness: L ? .82 : .5, art: L ? 'kurzfell' : 'haut' }), PF = M(F.pfote, { roughness: L ? .85 : .5, art: L ? 'kurzfell' : 'haut' });
    const netzM = (geo, mat, ziel) => { const m = new T.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; ziel.add(m); return m; };
    const rumpfM = netzM(G.rumpf, G.mat, leib), KY = .64, kopf = new T.Group(); kopf.position.set(0, KY, .01); leib.add(kopf); netzM(G.kopf, G.mat, kopf);
    const AY = L ? .025 : .055, AZ = L ? .18 : .172;
    // Augen: groß, glänzend, mit zwei Lichtpunkten
    const augen = [-1, 1].map(s => { const e = new T.Group(); e.position.set(s * .095, AY, AZ); e.rotation.y = s * .32; kopf.add(e); sp(e, M('#241612', { roughness: .15 }), .062, [0, 0, 0], [1, 1.12, .55]); sp(e, M(F.iris, { roughness: .12 }), .05, [0, -.012, .013], [1, 1.05, .5]); sp(e, M('#120a08', { roughness: .1 }), .033, [0, -.01, .023], [1, 1.1, .5]); sp(e, M('#ffffff', { e: '#ffffff' }), .017, [-.016 * s - .004, .026, .037]); sp(e, M('#ffffff', { e: '#ffffff' }), .008, [.016, -.024, .035]); return e; });
    const bogen = (unten) => [-1, 1].map(s => { const b = to(kopf, M('#2a1712', { roughness: .4 }), [.036, .008, PI], [s * .095, AY - (unten ? .005 : -.005), AZ + .03], [0, s * .32, unten ? PI : 0]); b.visible = false; return b; });
    const froh = bogen(false), zu = bogen(true);
    const brauen = [-1, 1].map(s => cp(kopf, M(F.dunkel, { roughness: .7 }), [.011, .042], [s * .1, AY + .085, L ? .172 : .158], [-.45, 0, PI / 2]));
    // Mund: Lächeln, offen, schmollen, staunen
    const mund = new T.Group(); mund.position.set(0, L ? -.1 : -.128, L ? .222 : .232); mund.rotation.x = L ? .25 : .5; kopf.add(mund); const MM = M(F.mund, { roughness: .5 });
    const lach = to(mund, MM, [.03, .0075, PI], [0, .008, 0], [0, 0, PI]), schmoll = to(mund, MM, [.024, .0075, PI], [0, -.012, 0]), oh = to(mund, MM, [.014, .007], [0, -.004, 0]);
    const offen = new T.Group(); mund.add(offen); sp(offen, MM, .038, [0, -.008, -.01], [1.1, .85, .45]); sp(offen, M('#ff8c9a', { roughness: .4 }), .024, [0, -.026, .002], [1.2, .55, .5]);
    if (L) { sp(kopf, M(F.nase, { roughness: .35 }), .034, [0, -.042, .226], [1.35, .82, .8]); cp(kopf, MM, [.0055, .022], [0, -.075, .226], [.3, 0, 0]); }
    const BACKE = new T.MeshStandardMaterial({ color: K.col(F.backe), transparent: true, opacity: .45, roughness: .8, depthWrite: false });
    const backen = [-1, 1].map(s => { const b = new T.Mesh(kugel(.04), BACKE); b.position.set(s * .152, L ? -.032 : -.01, L ? .158 : .146); b.scale.set(1, .62, .4); b.rotation.y = s * .6; kopf.add(b); return b; });
    // Ohren, Mähne, Hörner
    let ohren = [], maehne = null, MA, MB, hoerner = [];
    if (L) {
      ohren = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * .175, .19, .045); g.rotation.z = -s * .35; kopf.add(g); sp(g, FELL, .068, [0, 0, 0], [1, .95, .5]); sp(g, M('#f3b0a0', { roughness: .8 }), .044, [0, -.004, .02], [1, .9, .35]); return g; });
      MA = Optik.fein(new T.MeshStandardMaterial({ color: K.col(F.maehne), roughness: .9 }), 'fell'); MB = Optik.fein(new T.MeshStandardMaterial({ color: K.col(F.maehne2), roughness: .9 }), 'fell');
      maehne = new T.Group(); kopf.add(maehne);
      for (let i = 0; i < 24; i++) { const w = i / 24 * PI * 2 + .13, r = .285 + (i % 2) * .03; sp(maehne, i % 2 ? MA : MB, .108 - (i % 2) * .016, [Math.cos(w) * r * 1.04, Math.sin(w) * r * .96 - .02, -.035 - (i % 2) * .04], [1, 1, .72]); }
      for (let i = 0; i < 16; i++) { const w = i / 16 * PI * 2, r = .35; sp(maehne, MA, .09, [Math.cos(w) * r, Math.sin(w) * r * .94 - .02, -.11], [1, 1, .7]); }
      sp(maehne, MA, .27, [0, -.01, -.12], [1.2, 1.12, .7]);
      for (const [x, y, z, r] of [[0, .238, .045, .058], [-.055, .222, .09, .042], [.055, .226, .085, .042], [0, .2, .12, .035]]) sp(maehne, MB, r, [x, y, z]);
      maehne.scale.setScalar(.9 + st * .05); if (st >= 3) sp(maehne, M('#ffd35a', { roughness: .6, art: 'fell' }), .03, [.02, .275, .03]);
    } else {
      hoerner = [-1, 1].map(s => put(kopf, kegel(.032, .11, 12), M(F.horn, { roughness: .4 }), [s * .1, .21, -.04], [-.45, 0, -s * .3], [1, 1 + st * .1, 1]));
      for (const s of [-1, 1]) put(kopf, kegel(.05, .11, 10), M(F.fluegel, { roughness: .55 }), [s * .215, .05, -.03], [0, 0, -s * 1.25], [1, 1, .35]);
    }
    // Arme und Beine
    const arme = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * .165, .41, .02); leib.add(g); cp(g, FELL, [.045, .1], [s * .018, -.08, 0], [0, 0, s * .15]); sp(g, PF, .056, [s * .032, -.165, .01]); if (!L) for (let k = -1; k <= 1; k++) put(g, kegel(.01, .025, 6), M(F.horn, { roughness: .4 }), [s * .032 + k * .022, -.2, .04], [.9, 0, 0]); return g; });
    const beine = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * .095, .14, 0); leib.add(g); cp(g, FELL, [.066, .05], [0, -.045, 0]); sp(g, PF, .074, [0, -.1, .035], [1, .62, 1.3]); sp(g, M(L ? '#f0a8a0' : F.hell, { roughness: .7 }), .03, [0, -.143, .06], [1.2, .3, 1]); if (!L) for (let k = -1; k <= 1; k++) put(g, kegel(.012, .03, 6), M(F.horn, { roughness: .4 }), [k * .03, -.11, .12], [1.4, 0, 0]); return g; });
    // Schwanz aus Gliedern
    const schwanz = new T.Group(); schwanz.position.set(0, L ? .16 : .13, -.14); leib.add(schwanz); const glieder = [], basis = [];
    { let p = schwanz; const n = L ? 5 : 6; for (let i = 0; i < n; i++) { const q = new T.Group(); q.position.y = i ? (L ? .065 : .07) : 0; p.add(q); const r = L ? .024 : .055 - i * .0075; cp(q, FELL, [r, L ? .05 : .045], [0, L ? .032 : .035, 0]); glieder.push(q); basis.push(i ? (L ? .32 : .22) : (L ? -1.25 : -1.85)); p = q; }
      if (L) sp(p, MA, .05, [0, .085, 0], [1, 1.25, 1]); else put(p, GE.spitz ||= new T.OctahedronGeometry(.055, 0), M(F.stachel, { roughness: .5 }), [0, .1, 0], [0, 0, 0], [1, 1.3, .45]); }
    // Drache: Flügel, Rückenstacheln, Bauchschuppen
    let fluegel = [], stacheln = null, sta = [], BAUCH = null, feuerchen = null;
    if (!L) {
      const FM = M(F.fluegel, { roughness: .55, side: T.DoubleSide });
      fluegel = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * .07, .42, -.13); leib.add(g); const w = new T.Mesh(fluegelGeo(), FM); w.scale.x = s; w.castShadow = true; g.add(w); cp(g, FELL, [.012, .2], [s * .12, .12, 0], [0, 0, -s * 1.0]); if (st >= 3) for (const [x, y] of [[.12, .1], [.19, .15], [.22, .09]]) sp(g, M('#fff6c0', { e: '#ffe27a' }), .009, [s * x, y, .008]); g.scale.setScalar(.75 + st * .09); return g; });
      stacheln = new T.Group(); leib.add(stacheln);
      for (const [y, z] of [[.5, -.115], [.4, -.16], [.3, -.172], [.2, -.165]]) { const g = new T.Group(); g.position.set(0, y, z); stacheln.add(g); sta.push(g); put(g, kegel(.04, .1, 10), M(F.stachel, { roughness: .5 }), [0, .04, 0]); }
      for (const [y, z, k] of [[.2, -.1, 1], [.15, -.17, .9], [.06, -.215, .8]]) { const g = new T.Group(); g.position.set(0, y, z); g.userData.rx = -.85; g.userData.s0 = k; kopf.add(g); sta.push(g); put(g, kegel(.03, .07, 8), M(F.stachel, { roughness: .5 }), [0, .03, 0]); }
      BAUCH = new T.MeshStandardMaterial({ color: K.col(F.hell), roughness: st >= 2 ? .3 : .5, metalness: st >= 2 ? .15 : 0 });
      for (let i = 0; i < 5; i++) { const y = .13 + i * .07, z = .03 + .15 * Math.sqrt(Math.max(0, 1 - ((y - .25) / .17) ** 2)) - .012, b = new T.Mesh(kugel(.1, 22, 12), BAUCH); b.position.set(0, y, z); b.scale.set(1.08 - Math.abs(i - 2) * .13, .3, .36); b.rotation.x = -(y - .25) * 3; b.castShadow = true; leib.add(b); }
      feuerchen = new T.Group(); feuerchen.position.set(0, .22, .3); leib.add(feuerchen); feuerchen.visible = false;
      sp(feuerchen, M('#ffe7a0', { e: '#ffb347' }), .035); for (let i = 0; i < 3; i++) put(feuerchen, kegel(.03 - i * .006, .09 - i * .015, 10), M(['#ffb030', '#ff7a1a', '#ffe070'][i], { e: ['#ff8a00', '#ff4a00', '#ffc000'][i] }), [(i - 1) * .015, .04, 0]);
    }
    // Teilchen: Rauch, Flammen, Seifenblasen, Brüll-Ringe, Zzz, Sterne
    const teile = new T.Group(); f.add(teile); const POOL = {}, acc = { r: 0, f: 0, b: 0, z: 0, s: 0, ring: 0 };
    const pool = (k, n, mk) => POOL[k] ||= Array.from({ length: n }, () => { const m = mk(); m.visible = false; m.userData.l = 0; m.raycast = () => {}; teile.add(m); return m; });
    const tm = (c, o2 = {}) => new T.MeshStandardMaterial({ color: K.col(c), transparent: true, depthWrite: false, roughness: 1, ...o2 });
    const MK = {
      rauch: () => new T.Mesh(kugel(.045, 12, 8), tm('#8e929e', { opacity: .55 })),
      flamme: () => new T.Mesh(kegel(.034, .12, 10), tm('#ffd24a', { emissive: K.col('#ff5a10'), emissiveIntensity: 2, opacity: .95, roughness: .5 })),
      blase: () => new T.Mesh(kugel(.04, 18, 12), tm('#cfeaff', { opacity: .32, roughness: .02, metalness: .2, emissive: K.col('#6f9fff'), emissiveIntensity: .15 })),
      ring: () => new T.Mesh(GE.ring ||= new T.TorusGeometry(.06, .007, 6, 28), tm('#fff3c4', { emissive: K.col('#ffd060'), emissiveIntensity: .8, opacity: .8 })),
      zz: () => new T.Mesh(zett(), tm('#8fb6ff', { emissive: K.col('#4f7fe0'), emissiveIntensity: .5, opacity: .9 })),
      stern: () => new T.Mesh(stern(.03), tm('#ffe07a', { emissive: K.col('#ffb800'), emissiveIntensity: .9, opacity: 1 })),
    };
    function los(k, n, p, v, l, s0 = 1) { const m = pool(k, n, MK[k]).find(q => !q.visible); if (!m) return null; m.visible = true; m.position.copy(p); m.userData.v = v; m.userData.l = m.userData.L = l; m.userData.s0 = s0; m.userData.k = k; m.scale.setScalar(s0); m.rotation.set(0, 0, 0); return m; }
    function teileSchritt(dt, t) {
      for (const k in POOL) for (const m of POOL[k]) {
        if (!m.visible) continue; const u = m.userData; u.l -= dt; if (u.l <= 0) { m.visible = false; continue; } m.position.addScaledVector(u.v, dt); const q = 1 - u.l / u.L;
        if (k === 'rauch') { m.scale.setScalar(u.s0 * (.5 + q * 1.5)); m.material.opacity = .7 * (1 - q) * Math.min(1, q * 6); u.v.multiplyScalar(1 - dt * .8); u.v.y += dt * .12; }
        else if (k === 'flamme') { m.scale.setScalar(u.s0 * (1 - q * .7)); m.material.opacity = 1 - q * .6; }
        else if (k === 'blase') { m.scale.set(u.s0 * (1 + Math.sin(t * 9 + u.L * 7) * .06), u.s0 * (1 - Math.sin(t * 9 + u.L * 7) * .06), u.s0); m.material.opacity = .34 * Math.min(1, u.l * 2); u.v.x += Math.sin(t * 2 + u.L * 9) * dt * .05; }
        else if (k === 'ring') { m.scale.setScalar(1 + q * 3.5); m.material.opacity = .8 * (1 - q); }
        else if (k === 'zz') { m.material.opacity = .9 * Math.min(1, u.l); m.rotation.z = Math.sin(t * 2 + u.L) * .3; m.scale.setScalar(u.s0 * (.6 + q * .6)); }
        else if (k === 'stern') { m.rotation.z += dt * 3; m.scale.setScalar(u.s0 * Math.sin(q * PI) * 1.2); }
      }
    }
    const w1 = V(0, 0, 0), w2 = V(0, 0, 0); const lok = (obj, p, out) => { out.set(...p); obj.localToWorld(out); return f.worldToLocal(out); };
    // Kleidung
    const zk = new T.Group(), zl = new T.Group(); kopf.add(zk); leib.add(zl);
    const U = f.userData = { begleiter: a, kopf, inn, mitte, leib, arme, beine, w: 0, st, kopfY: KY * SC * (o.groesse || 1) };
    U.anziehen = z => { for (const g of [zk, zl]) while (g.children.length) g.remove(g.children[0]); for (const slot in z || {}) { const id = z[slot]; if (!ZBAU[id]) continue; const [t, p, r] = ZWO[id](a), m = zeugTeil(id, a); m.position.set(...p); m.rotation.set(...r); (t === 'kopf' ? zk : zl).add(m); } };
    U.anziehen(zeug);
    U.wut = x => { U.w = klemm(+x || 0, 0, 1); };
    U.ohneTeilchen = () => { f.remove(teile); };
    const haltung = L ? (2 - st) * .035 : 0, BH = K.col(F.hell), BROT = K.col('#ff3a1e'), GLUT = K.col('#ff9a3c');
    U.pose = (n = '', t = 0) => {
      const dt = U.lt === undefined || t < U.lt || t - U.lt > .5 ? .016 : t - U.lt; U.lt = t;
      const P = { hop: 0, rx: 0, ry: 0, rz: 0, kx: 0, ky: 0, kz: 0, a: [[0, 0, .1], [0, 0, .1]], b: [[0, 0, 0], [0, 0, 0]], sitz: 0, auge: 'auf', braue: 0, bhoch: 0, mund: 'lach', ms: 1, backe: .4, ohr: 0, atm: .014, af: 2.2, blx: 0, bly: 0, fl: .08, ff: 2, sw: 1, sch: 0, glow: 0, mae: 1 };
      const s1 = Math.sin(t * 1.1), A = P.a, B = P.b;
      P.kz = Math.sin(t * .7) * .05; A[0][2] = A[1][2] = .1 + Math.sin(t * 2.2) * .02;
      switch (n) {
        case 'laufen': { const w = t * 9; P.hop = Math.abs(Math.sin(w)) * .035; P.rz = Math.sin(w) * .07; B[0][0] = Math.sin(w) * .55; B[1][0] = -Math.sin(w) * .55; A[0][0] = -Math.sin(w) * .5; A[1][0] = Math.sin(w) * .5; P.kz = Math.sin(w) * .05; P.fl = .2; P.ff = 6; break; }
        case 'jubel': { const w = t * 7; P.hop = Math.abs(Math.sin(w)) * .14; A[0][2] = A[1][2] = 2.15 + Math.sin(w * 2) * .2; A[0][0] = A[1][0] = -.45; P.mund = 'gross'; P.auge = 'froh'; P.ohr = -.3; P.fl = .45; P.ff = 14; P.backe = .6; P.sw = 2.5; break; }
        case 'winken': A[1][2] = 2.3 + Math.sin(t * 9) * .35; A[1][0] = -.2; P.kz = .15; P.auge = 'froh'; P.ry = .1; break;
        case 'schlafen': P.sitz = 1; P.kx = .45; P.kz = .22; P.auge = 'zu'; P.mund = 'klein'; P.atm = .03; P.af = 1.4; A[0][0] = A[1][0] = -.55; A[0][2] = A[1][2] = -.25; P.fl = .02; P.ff = .8; P.sw = .3; P.sch = .6; P.backe = .55; acc.z += dt / 1.5; break;
        case 'nachdenken': A[1][0] = -2.3; A[1][2] = -.42; A[0][0] = -.3; A[0][2] = -.4; P.kz = .2; P.kx = -.12; P.bly = -.12; P.blx = .1; P.mund = 'oh'; P.braue = -.2; P.bhoch = .4; P.ry = Math.sin(t * .8) * .08; break;
        case 'mutig': P.rx = -.06; A[0][2] = A[1][2] = .6; A[0][0] = A[1][0] = .25; P.kx = -.14; P.braue = .45; B[0][2] = B[1][2] = .1; P.mae = 1.06; P.ohr = -.2; P.sw = 1.6; break;
        case 'schuechtern': P.kx = .25; P.kz = .2; P.ky = .25; A[0][0] = A[1][0] = -.6; A[0][2] = A[1][2] = -.5; P.backe = .95; P.braue = -.6; P.mund = 'klein'; P.ry = Math.sin(t * 1.2) * .12; P.ohr = .35; P.blx = .2; B[1][1] = .3; P.sch = .3; P.sw = .5; break;
        case 'wuetend': { const w = t * 10; P.braue = .95; P.mund = 'schmoll'; B[0][0] = Math.max(0, Math.sin(w)) * .25; B[1][0] = Math.max(0, -Math.sin(w)) * .25; P.hop = Math.abs(Math.sin(w)) * .02; A[0][2] = A[1][2] = .35; A[0][0] = A[1][0] = .1 + Math.sin(t * 30) * .04; P.kx = .1; P.ohr = -.3; P.sw = 3; P.fl = .2; P.ff = 9; break; }
        case 'traurig': P.kx = .35; P.braue = -.85; P.mund = 'schmoll'; A[0][2] = A[1][2] = .04; P.ohr = .8; P.sch = .8; P.sw = .3; P.ry = Math.sin(t * .6) * .05; P.bly = .1; break;
        case 'ruhig': P.auge = 'zu'; P.mund = 'lach'; P.atm = .035; P.af = 1.1; A[0][0] = A[1][0] = -.45; A[0][2] = A[1][2] = -.3; P.sw = .4; P.glow = .25 + Math.sin(t * 1.1) * .15; break;
        case 'tanzen': P.rz = Math.sin(t * 5) * .15; P.ry = Math.sin(t * 2.5) * .4; P.hop = Math.abs(Math.sin(t * 5)) * .05; A[0][2] = 1.3 + Math.sin(t * 5) * .6; A[1][2] = 1.3 - Math.sin(t * 5) * .6; P.kz = Math.sin(t * 5) * .15; P.auge = 'froh'; P.fl = .3; P.ff = 10; P.sw = 2.5; break;
        case 'huepfen': { const h = Math.max(0, Math.sin(t * 6)); P.hop = h * .24; A[0][2] = A[1][2] = .4 + h * 1.6; B[0][0] = B[1][0] = h * .3; P.mund = h > .3 ? 'gross' : 'lach'; P.fl = .4; P.ff = 12; break; }
        case 'drehen': P.ry = t * 6; A[0][2] = A[1][2] = 1.4; P.auge = 'froh'; P.hop = .02; break;
        case 'verbeugen': { const b = (Math.sin(t * 2) + 1) / 2; P.rx = b * .55; A[1][0] = -.8; A[1][2] = -.6; A[0][2] = .9; P.auge = b > .6 ? 'zu' : 'froh'; break; }
        case 'purzelbaum': { const p = (t % 1.6) / 1.6; P.hop = Math.sin(p * PI) * .32; P.rx = p * PI * 2; B[0][0] = B[1][0] = -Math.sin(p * PI) * 1.2; A[0][0] = A[1][0] = -Math.sin(p * PI) * 1.4; P.mund = 'gross'; P.auge = 'froh'; break; }
        case 'stolz': P.rx = -.08; A[0][2] = A[1][2] = .65; A[0][0] = A[1][0] = .3; P.kx = -.18; P.auge = 'froh'; P.mae = 1.08; acc.s += dt * 3; P.glow = .3; P.sw = 2; break;
        case 'bruellen': { const p = (t % 2.2) / 2.2, r = p > .2 && p < .75; P.kx = r ? -.28 : .1; P.mund = r ? 'gross' : 'lach'; P.ms = r ? 1.45 : 1; A[0][2] = A[1][2] = r ? .9 : .2; A[0][0] = A[1][0] = r ? -.5 : 0; P.ohr = r ? -.5 : 0; P.mae = r ? 1.12 : 1; P.braue = r ? .3 : 0; P.hop = r ? .02 : 0; if (r) acc.ring += dt * 4; break; }
        case 'mutsprung': { const p = (t % 1.8) / 1.8, h = p < .55 ? Math.sin(p / .55 * PI) : 0; P.hop = h * .42; A[0][0] = A[1][0] = -h * 2.4; B[0][0] = B[1][0] = -h * .9; P.mund = h > .1 ? 'gross' : 'lach'; P.auge = h > .1 ? 'auf' : 'froh'; P.braue = .3; P.mae = 1 + h * .1; if (p > .55) { A[0][2] = A[1][2] = .6; P.rx = -.06; } break; }
        case 'hilfe': A[1][0] = -2.9; A[1][2] = .15 + Math.sin(t * 3) * .05; P.kz = .14; P.bhoch = .5; P.mund = 'lach'; P.backe = .7; break;
        case 'leuchten': P.rx = -.06; A[0][2] = A[1][2] = .6; A[0][0] = A[1][0] = .25; P.kx = -.12; P.auge = 'froh'; P.mae = 1.1; P.glow = .5 + Math.sin(t * 3) * .3; acc.s += dt * 2; break;
        case 'blasen': P.mund = 'oh'; P.kx = -.12; A[0][0] = A[1][0] = -.3; P.backe = .7; acc.b += dt * 3.2; P.auge = 'froh'; break;
        case 'atmen': { const b = Math.sin(t * 1.2); P.auge = 'zu'; P.mund = b > 0 ? 'lach' : 'oh'; P.atm = .045; P.af = 1.2; A[0][0] = A[1][0] = -.45; A[0][2] = A[1][2] = -.3; P.glow = .35 + b * .3; P.fl = .15; P.ff = 1.2; break; }
        case 'fliegen': P.hop = .26 + Math.sin(t * 2.4) * .05; P.fl = .6; P.ff = 15; B[0][0] = B[1][0] = .35; A[0][2] = A[1][2] = .7; P.auge = 'froh'; P.rx = .1; P.rz = Math.sin(t * 1.2) * .1; break;
        case 'kuschelfeuer': P.sitz = 1; A[0][0] = A[1][0] = -1.05; A[0][2] = A[1][2] = -.38; P.kx = .18; P.auge = 'froh'; P.glow = .3; break;
        default: break;
      }
      // Drache: Wut sichtbar machen. Bei 0 ruhig und zufrieden.
      if (!L) {
        const w = Math.max(U.w, n === 'wuetend' ? .6 : 0);
        if (w > .45 && !n) { P.braue = Math.max(P.braue, (w - .3) * 1.3); if (w > .6) P.mund = 'schmoll'; }
        sta.forEach((g, i) => { g.rotation.x = (g.userData.rx ?? -1.05) + w * .75 + (w > .6 ? Math.sin(t * 40 + i * 2) * .06 * w : 0); g.scale.setScalar((g.userData.s0 || 1) * (1 + w * .9)); });
        BAUCH.color.copy(BH).lerp(BROT, w * .9); BAUCH.emissive.copy(w > .05 ? BROT : GLUT).multiplyScalar(w * .45 + P.glow * .45);
        inn.position.x = w > .7 ? Math.sin(t * 50) * .006 * w : 0;
        if (w > .06) acc.r += dt * (1.5 + w * 11); if (w > .4) acc.f += dt * (w - .4) * 16;
      } else if (MA) { const g = P.glow > .4 ? P.glow : 0; MA.emissive.setRGB(g * .6, g * .38, 0); MB.emissive.setRGB(g * .7, g * .45, .02); }
      // Körper
      const s0 = Math.sin(t * P.af);
      inn.position.y = P.hop - P.sitz * .095; inn.rotation.set(0, P.ry, 0); mitte.rotation.set(P.rx + haltung, 0, P.rz);
      rumpfM.scale.set(1 + s0 * P.atm * .6, 1 + s0 * P.atm, 1 + s0 * P.atm * .6);
      kopf.position.y = KY + s0 * P.atm * .3; kopf.rotation.set(P.kx + haltung * 1.2, P.ky, P.kz);
      arme.forEach((g, i) => { const s = i ? 1 : -1, q = A[i]; g.rotation.set(q[0], q[1] * s, q[2] * s); });
      beine.forEach((g, i) => { const s = i ? 1 : -1, q = B[i]; g.rotation.set(q[0] - P.sitz * 1.45, q[1] * s, q[2] * s); });
      // Gesicht
      const blink = (t % 3.9) < .12 || ((t + 1.7) % 7.3) < .1, auf = P.auge === 'auf';
      augen.forEach((e, i) => { e.visible = auf; e.scale.y = blink ? .12 : 1; e.rotation.set(P.bly, (i ? 1 : -1) * .32 + P.blx, 0); });
      froh.forEach(b => b.visible = P.auge === 'froh'); zu.forEach(b => b.visible = P.auge === 'zu');
      brauen.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = PI / 2 + s * P.braue * .45; b.position.y = AY + .085 + P.bhoch * .02 + (P.braue < 0 ? -P.braue * .008 : -P.braue * .01); });
      lach.visible = P.mund === 'lach' || P.mund === 'klein'; lach.scale.setScalar(P.mund === 'klein' ? .65 : 1); offen.visible = P.mund === 'gross'; offen.scale.setScalar(P.ms); schmoll.visible = P.mund === 'schmoll'; oh.visible = P.mund === 'oh'; oh.scale.setScalar(n === 'blasen' ? 1.4 : 1);
      BACKE.opacity = P.backe; backen.forEach(b => b.scale.set(n === 'blasen' ? 1.3 : 1, .62, .4));
      ohren.forEach((g, i) => { const s = i ? 1 : -1; g.rotation.set(P.ohr * .5, 0, -s * (.35 + P.ohr * .45) + (t % 5.3 < .15 && i ? .2 : 0)); });
      if (maehne) maehne.scale.setScalar((.9 + st * .05) * P.mae);
      glieder.forEach((q, i) => { q.rotation.z = Math.sin(t * 2.1 * Math.max(.3, P.sw) - i * .6) * .16 * Math.min(1.6, P.sw); q.rotation.x = basis[i] + P.sch * (i ? .12 : .5); });
      fluegel.forEach((g, i) => { const s = i ? 1 : -1; g.rotation.set(0, s * (.55 + Math.sin(t * P.ff) * P.fl), s * .1); });
      if (feuerchen) { feuerchen.visible = n === 'kuschelfeuer'; if (feuerchen.visible) feuerchen.children.forEach((c, i) => c.scale.set(1, 1 + Math.sin(t * 12 + i * 2) * .2, 1)); }
      // Teilchen
      if (!teile.parent) return; f.updateMatrixWorld(true);
      if (acc.r >= 1 || acc.f >= 1) { const vor = lok(kopf, [0, -.06, .5], w2); for (const s of [-1, 1]) { const p = lok(kopf, [s * .045, -.055, .275], V(0, 0, 0)), d = vor.clone().sub(lok(kopf, [0, -.06, .275], w1)).normalize(); if (acc.r >= 1) { const m = los('rauch', 20, p, d.clone().multiplyScalar(.2).add(V((Math.random() - .5) * .06, .16 + Math.random() * .08, 0)), .9 + Math.random() * .5, .55 + U.w * .55); if (m) m.material.color.setRGB(.62 - U.w * .25, .63 - U.w * .26, .67 - U.w * .26); } if (acc.f >= 1) { const m = los('flamme', 12, p.clone().addScaledVector(d, .02), d.clone().multiplyScalar(.6).add(V((Math.random() - .5) * .1, .08, 0)), .42, .8 + Math.random() * .5); if (m) m.quaternion.setFromUnitVectors(V(0, 1, 0), d); } } if (acc.r >= 1) acc.r -= 1; if (acc.f >= 1) acc.f -= 1; }
      if (acc.b >= 1) { acc.b -= 1; const p = lok(kopf, [0, L ? -.12 : -.13, .27], V(0, 0, 0)), d = lok(kopf, [0, -.1, .6], w2).sub(lok(kopf, [0, -.12, .27], w1)).normalize(); los('blase', 12, p, d.multiplyScalar(.3).add(V((Math.random() - .5) * .15, .12, 0)), 2.6, .6 + Math.random() * .8); }
      if (acc.ring >= 1) { acc.ring -= 1; const p = lok(kopf, [0, -.12, .25], V(0, 0, 0)), d = lok(kopf, [0, -.1, .6], w2).sub(lok(kopf, [0, -.12, .25], w1)).normalize(); const m = los('ring', 4, p, d.clone().multiplyScalar(.5), .9); if (m) m.quaternion.setFromUnitVectors(V(0, 0, 1), d); }
      if (acc.z >= 1) { acc.z -= 1; los('zz', 3, lok(kopf, [.16, .22, .05], V(0, 0, 0)), V(.05, .17, 0), 2.2, .8); }
      if (acc.s >= 1) { acc.s -= 1; const w = Math.random() * PI * 2; los('stern', 10, V(Math.cos(w) * .38, .2 + Math.random() * .65, Math.sin(w) * .25 + .05), V(0, .12, 0), 1.2, .8 + Math.random() * .5); }
      teileSchritt(dt, t);
    };
    U.pose('', 0); return f;
  }

  // ---------- Bilder ----------
  const zkey = wer => { if (!eig(wer)) return 'x'; const z = D().zeug || {}; return Object.keys(z).sort().map(k => z[k]).join('.') + stufe(); };
  function portrait(wer, pose = '', px = 260) {
    wer = wer || S.wer; return World.foto(`bg-${wer}-${pose}-${zkey(wer)}`, () => { const f = figur(wer); if (pose === 'wut') { f.userData.wut(.6); for (let i = 0; i < 26; i++) f.userData.pose('', 1 + i * .03); } else f.userData.pose(pose, 1.3); return f; }, { kopf: .64 * SCA[art(wer)] + (art(wer) === 'loewe' ? .0 : .02), r: .42, dx: .1, dy: .04, px });
  }
  const ganz = (wer, pose = 'winken') => World.foto(`bg-ganz-${wer}-${pose}-${zkey(wer)}`, () => { const f = figur(wer); f.rotation.y = -.25; f.userData.pose(pose, 1.15); return f; }, { px: 320, dx: .1, dy: .1 });
  const gen = n => /[sßxz]$/i.test(n) ? n + '’' : n + 's';
  const name = wer => { wer = wer || window.S?.wer; return eig(wer) && D().name || NAME0[art(wer)]; };
  const bildHtml = (wer, pose = '') => `<img class="pf bg-port bg-${art(wer || S.wer)}" alt="" src="${portrait(wer || S.wer, pose)}">`;

  // ---------- Inhalte ----------
  const GESPR = {
    loewe: [
      { s: 'Ich hab heute beim Malen über den Rand gemalt. Entschuldigung … ich weiß gar nicht, bei wem ich mich entschuldige.', p: 'schuechtern', a: [['Du musst dich nicht entschuldigen. Fehler sind okay.', 'Wirklich? Dann male ich einfach weiter. Und du darfst auch über den Rand malen.', 'jubel'], ['Zeig mal! Vielleicht wird daraus etwas Neues.', 'Aus dem Strich wird … ein Regenbogen! Das hätte ich allein nicht gesehen.', 'jubel'], ['Mir passiert das auch manchmal.', 'Echt? Dann sind wir zwei. Das macht es viel leichter.', 'ruhig']] },
      { s: 'Die anderen wollten Fangen spielen. Ich wollte lieber Verstecken. Ich hab nichts gesagt.', p: 'schuechtern', a: [['Du darfst sagen, was du möchtest.', 'Ich darf das sagen? Okay. Morgen sag ich: Ich möchte Verstecken spielen!', 'mutig'], ['Vielleicht könnt ihr euch abwechseln.', 'Erst Fangen, dann Verstecken. Das ist fair. Und ich muss nicht immer nachgeben.', 'jubel'], ['Was hättest du gern gesagt?', 'Ich hätte gern gesagt: Ich spiele lieber Verstecken. Hui, das war gar nicht so schwer.', 'mutig']] },
      { s: 'Ich trau mich nicht, über den Bach zu springen. Was, wenn ich reinfalle?', p: 'schuechtern', a: [['Dann wirst du nass, und wir lachen zusammen.', 'Haha, nasse Pfoten sind gar nicht so schlimm. Ich versuch es!', 'huepfen'], ['Wir suchen eine schmale Stelle.', 'Gute Idee! Ich muss ja nicht gleich den größten Sprung machen.', 'mutig'], ['Du musst nicht springen, wenn du nicht willst.', 'Danke. Heute schaue ich nur. Vielleicht morgen. Das darf ich selbst entscheiden.', 'ruhig']] },
      { s: 'In der Schule weiß ich die Antwort oft. Aber ich melde mich nicht. Was, wenn sie falsch ist?', p: 'nachdenken', a: [['Falsche Antworten gehören zum Lernen.', 'Dann ist eine falsche Antwort ja auch ein Stück Lernen. Ich melde mich mal!', 'mutig'], ['Du kannst sie erst mal leise mir sagen.', 'Okay: Die Antwort ist sieben! … Stimmt! Siehst du, ich weiß ganz viel.', 'jubel'], ['Deine Meinung ist wichtig.', 'Meine Meinung ist wichtig? Das sag ich mir jetzt jeden Morgen.', 'mutig']] },
      { s: 'Mein Turm ist umgefallen. Ich bräuchte Hilfe, aber ich will niemanden stören.', p: 'traurig', a: [['Fragen stört nicht. Ich helfe dir gern!', 'Du hilfst mir? Einfach so? Danke! Zusammen geht es viel schneller.', 'jubel'], ['Um Hilfe bitten ist mutig.', 'Dann bin ich jetzt mutig: Kannst du mir bitte helfen? … Ich hab es gesagt!', 'hilfe'], ['Wen könntest du fragen?', 'Dich. Und meine Mama. Und die Eule von nebenan. Ich habe ja ganz viele!', 'ruhig']] },
      { s: 'Alle sollen mich mögen. Deshalb sag ich immer Ja. Auch wenn ich Nein meine.', p: 'schuechtern', a: [['Man kann freundlich Nein sagen.', 'Nein, danke. … Ich hab es geübt! Und du magst mich trotzdem? Wie schön.', 'mutig'], ['Echte Freunde mögen dich auch mit Nein.', 'Dann muss ich nicht immer Ja sagen, damit mich jemand lieb hat. Puh, das ist leichter.', 'ruhig'], ['Was möchtest du denn wirklich?', 'Ich möchte manchmal einfach in meinem Körbchen lesen. Das darf ich auch.', 'ruhig']] },
      { s: 'Ich habe meinen Keks fallen lassen. Tut mir leid, tut mir leid, tut mir leid!', p: 'traurig', a: [['Einmal reicht. Und eigentlich musst du gar nicht.', 'Oh. Ein Keks ist runtergefallen, mehr nicht. Ich hebe ihn auf. Fertig!', 'jubel'], ['Das war ein Versehen. Alles gut.', 'Ein Versehen ist kein Weltuntergang. Das merke ich mir.', 'ruhig'], ['Wir teilen meinen Keks.', 'Du teilst mit mir? Du bist eine richtig gute Freundin.', 'jubel']] },
      { s: 'Heute hab ich etwas gut gemacht. Darf man das laut sagen?', p: 'nachdenken', a: [['Ja! Sag es ganz laut!', 'ICH HABE HEUTE ALLEIN DEN TISCH GEDECKT! … Das fühlt sich toll an.', 'bruellen'], ['Ich bin stolz auf dich.', 'Und ich bin auch ein bisschen stolz auf mich. Und auf dich!', 'stolz'], ['Erzähl mir alles!', 'Ich hab den Tisch gedeckt. Mit Blumen! Danke, dass du zuhörst.', 'jubel']] },
      { s: 'Lumi hat schlechte Laune. Bestimmt bin ich schuld.', p: 'traurig', a: [['Nicht jede schlechte Laune hat mit dir zu tun.', 'Vielleicht ist Lumi einfach müde. Ich muss das nicht reparieren.', 'ruhig'], ['Du kannst sie fragen, ob alles okay ist.', 'Ich frag einfach. Und wenn sie Ruhe will, ist das auch okay.', 'mutig'], ['Du darfst trotzdem gute Laune haben.', 'Ich darf fröhlich sein, auch wenn jemand anders grummelig ist? Wie schön.', 'jubel']] },
      { s: 'Ich möchte beim Theater mitspielen. Aber nur als Baum. Da muss ich nichts sagen.', p: 'schuechtern', a: [['Du kannst auch einen Löwen spielen!', 'Einen Löwen? Rooar! … Huch, das war laut. Und gut!', 'bruellen'], ['Ein Baum ist auch wichtig. Du entscheidest.', 'Danke. Vielleicht bin ich dieses Jahr Baum und nächstes Jahr König.', 'ruhig'], ['Probier mal einen kleinen Satz.', 'Ein Satz ist nicht viel. Den schaffe ich!', 'mutig']] },
      { s: 'Darf ich dich etwas fragen? Ach nein, ist nicht so wichtig.', p: 'schuechtern', a: [['Deine Fragen sind wichtig. Frag ruhig!', 'Okay … Hast du Lust, mit mir zu kuscheln? … Ja? Juhu!', 'jubel'], ['Ich hör dir zu.', 'Ich wollte wissen, was dein Lieblingsessen ist. Meins ist Honigbrot.', 'ruhig'], ['Du störst mich nie.', 'Das ist das Schönste, was ich heute gehört habe.', 'jubel']] },
      { s: 'Ich hab mich heute etwas getraut. Ganz klein nur.', p: 'nachdenken', a: [['Kleine Mutschritte zählen auch!', 'Dann hab ich heute einen ganzen Schritt gemacht. Ich hab die Bäckerin nach dem Weg gefragt.', 'stolz'], ['Was denn? Erzähl!', 'Ich hab gesagt, dass ich lieber Blau als Rot mag. Einfach so. Und keiner war böse.', 'jubel'], ['Das ist gar nicht klein.', 'Stimmt. Für mich war es riesig. Danke, dass du das siehst.', 'mutig']] },
    ],
    drache: [
      { s: 'GRRR! Mein Turm ist schon wieder umgefallen! Ich kann das einfach NICHT!', p: 'wuetend', w: .85, a: [['Komm, wir atmen erst einmal tief.', 'Ein … und aus. … Der Rauch wird weniger. Jetzt kann ich wieder denken.', 'atmen'], ['Du darfst wütend sein. Das ist okay.', 'Echt? Ich bin nicht böse, nur weil ich wütend bin? … Dann wird es gleich leichter.', 'ruhig'], ['Willst du eine kleine Pause machen?', 'Ja. Ich setze mich kurz in meine Höhle. Dann baue ich weiter.', 'ruhig']] },
      { s: 'Warten ist sooo langweilig! Wann gibt es endlich Abendessen?', p: 'wuetend', w: .45, a: [['Wir zählen zusammen bis zehn.', 'Eins, zwei, drei … zehn! Hey, das hat die Zeit schneller gemacht.', 'ruhig'], ['Lass uns solange etwas spielen.', 'Ich spiele Drachen-Pantomime. Rate mal: Was bin ich? Ein Vulkan!', 'tanzen'], ['Ich warte auch. Zusammen ist es leichter.', 'Zusammen warten ist fast gemütlich. Fast!', 'jubel']] },
      { s: 'Ich hab meine Lieblingstasse kaputt gemacht. Ich bin so ein Dummi!', p: 'traurig', w: .4, a: [['Du bist kein Dummi. Das war ein Fehler.', 'Ein Fehler. Nicht ich bin der Fehler. Das ist ein großer Unterschied!', 'ruhig'], ['Wir kleben sie zusammen.', 'Mit Goldkleber! Dann ist es eine Glitzertasse. Noch schöner!', 'jubel'], ['Ich hab dich trotzdem lieb.', 'Auch wenn ich was kaputt mache? … Danke. Das wärmt mehr als mein Feuer.', 'ruhig']] },
      { s: 'In mir drin brodelt es. Aber ich weiß nicht, wie das heißt.', p: 'nachdenken', w: .35, a: [['Ist es Wut? Traurigkeit? Oder Aufregung?', 'Ich glaube … beides. Ein bisschen wütend und ein bisschen traurig. Gut, dass es Wörter dafür gibt.', 'nachdenken'], ['Du kannst es malen.', 'Ich male einen roten Wirbel. Jetzt ist er auf dem Papier statt in meinem Bauch.', 'ruhig'], ['Zeig mir, wo du es im Körper spürst.', 'Hier im Bauch. Es kribbelt heiß. Wenn ich die Pfote drauflege, wird es ruhiger.', 'ruhig']] },
      { s: 'Ich hab beim Spielen verloren. Ich will NIE WIEDER spielen!', p: 'wuetend', w: .75, a: [['Verlieren ist doof. Das darf sich doof anfühlen.', 'Ja! Total doof! … Puh. Wenn das jemand versteht, ist es gleich halb so doof.', 'ruhig'], ['Was hat dir trotzdem Spaß gemacht?', 'Der Moment, als ich fast gewonnen hätte! Da hab ich so gelacht.', 'jubel'], ['Morgen gibt es eine neue Runde.', 'Stimmt. Jedes Spiel ist neu. Ich bin dabei!', 'mutig']] },
      { s: 'Ich hab meinen Freund angeschrien. Jetzt ist er traurig. Und ich auch.', p: 'traurig', a: [['Du kannst dich entschuldigen, wenn du bereit bist.', 'Wenn ich ruhig bin, sage ich: Tut mir leid, ich war wütend. Das ist mutig, oder?', 'mutig'], ['Was hättest du gebraucht?', 'Ich hätte eine Pause gebraucht. Das sag ich nächstes Mal vorher.', 'nachdenken'], ['Du bist trotzdem ein guter Drache.', 'Ich bin ein guter Drache, der einen Fehler gemacht hat. Und ich kann es wiedergutmachen.', 'ruhig']] },
      { s: 'Ein Puzzle mit hundert Teilen! Das dauert ja ewig!', p: 'wuetend', w: .4, a: [['Wir fangen mit dem Rand an.', 'Erst der Rand, dann der Rest. Stück für Stück. Das geht ja!', 'nachdenken'], ['Wir machen heute nur zehn Teile.', 'Zehn Teile schaffe ich locker. Und morgen wieder zehn!', 'jubel'], ['Geduld ist wie ein Muskel. Der wächst.', 'Dann trainiere ich gerade meinen Geduldsmuskel. Hmm, fühlt sich stark an.', 'stolz']] },
      { s: 'Alle reden durcheinander. Mir wird das alles zu viel!', p: 'wuetend', w: .6, a: [['Komm, wir gehen an einen ruhigen Ort.', 'In meiner Höhle ist es still. Ah. Jetzt höre ich wieder meine eigenen Gedanken.', 'ruhig'], ['Sag laut: Ich brauche eine Pause.', 'Ich brauche eine Pause! … Alle haben genickt. Das darf man einfach sagen.', 'mutig'], ['Halt dir kurz die Ohren zu und atme.', 'Mmmh. Gedämpft und ruhig. Wie unter Wasser. Besser.', 'atmen']] },
      { s: 'Ich hab heute niemanden angefaucht! Obwohl ich ganz kurz davor war.', p: 'jubel', a: [['Wow, wie hast du das gemacht?', 'Ich hab gemerkt, dass die Wutwolke kommt. Dann hab ich gepustet. Ganz langsam.', 'stolz'], ['Ich bin stolz auf dich!', 'Ich bin auch stolz auf mich. Das darf ich doch, oder?', 'stolz'], ['Und wenn es mal nicht klappt, ist es auch okay.', 'Stimmt. Ich übe ja noch. Aber heute hat es geklappt!', 'jubel']] },
      { s: 'Wenn ich wütend bin, kommt Rauch aus meiner Nase. Ist das schlimm?', p: 'nachdenken', w: .3, a: [['Nein. Wut gehört zu dir dazu.', 'Dann ist mein Rauch einfach ein Teil von mir. Wie meine Flügel.', 'ruhig'], ['Der Rauch zeigt dir: Achtung, Pause!', 'Wie ein Warnlicht! Dann weiß ich immer rechtzeitig Bescheid.', 'nachdenken'], ['Jeder hat seine eigene Art, Wut zu zeigen.', 'Andere werden rot oder stampfen. Ich mache Rauch. Das ist meine Art.', 'jubel']] },
      { s: 'Kannst du mir zeigen, wie man langsam pustet? Ich puste immer gleich Feuer.', p: 'nachdenken', a: [['Wie bei Seifenblasen: ganz sanft.', 'Fffff … Oh! Eine Seifenblase statt Feuer!', 'blasen'], ['Stell dir vor, du pustest eine Kerze nur ganz leicht an.', 'Die Flamme wackelt, aber geht nicht aus. So langsam kann ich das!', 'atmen'], ['Wir üben es zusammen.', 'Zusammen üben macht Spaß. Du pustest, ich puste. Ffffff!', 'blasen']] },
      { s: 'Ein anderer Drache hat gelacht, weil ich nur glutenfreies Essen esse.', p: 'traurig', w: .3, a: [['Du weißt, was dir guttut. Das ist schlau.', 'Stimmt. Ich kenne mich richtig gut aus. Das ist wie eine Superkraft.', 'stolz'], ['Du kannst es ihm erklären.', 'Ich sage: Mein Bauch verträgt kein Gluten. Fertig. Und dann esse ich meine Ofenkartoffeln.', 'mutig'], ['Vielleicht wusste er es nicht besser.', 'Dann erklär ich es ihm. Vielleicht probiert er dann mal meinen glutenfreien Kuchen.', 'ruhig']] },
    ],
  };
  const ECHO = { loewe: ['Und weißt du was, {k}? Das gilt auch für dich.', 'Du hast mir so gut geholfen. Du bist richtig klug.', 'Wenn du so lieb zu mir bist, darfst du auch so lieb zu dir sein.', 'Mit dir fühle ich mich ein bisschen größer.'], drache: ['Das hilft dir bestimmt auch manchmal, oder?', 'Du bist eine super Gefühle-Helferin, {k}.', 'Danke, {k}. Mit dir ist mein Feuer ganz warm.', 'Auch wenn du mal wütend bist, hab ich dich lieb.'] };
  const FRAGEN = {
    loewe: ['Was kannst du besonders gut?', 'Worauf bist du heute stolz?', 'Wann warst du zuletzt mutig?', 'Was wünschst du dir gerade?', 'Was möchtest du gern einmal ausprobieren?', 'Was magst du an dir besonders?', 'Was macht dich glücklich?', 'Was würdest du mir raten, wenn ich mich nicht traue?', 'Welches Spiel würdest du heute gern bestimmen?', 'Was hast du heute geschafft?', 'Was machst du am liebsten, nur für dich?', 'Was macht dich zu einer tollen Schwester?', 'Was hast du heute Neues gelernt?', 'Welche drei Dinge magst du an dir?', 'Was würdest du deiner besten Freundin sagen, wenn sie traurig wäre?'],
    drache: ['Welches Gefühl war heute das größte?', 'Was hilft dir, wenn du wütend bist?', 'Was hat dir heute Freude gemacht?', 'Wo ist dein Lieblingsort zum Ausruhen?', 'Was ist dein glutenfreies Lieblingsessen?', 'Was hast du heute geschafft, obwohl es schwer war?', 'Welche Musik macht dich ruhig?', 'Was würdest du einem wütenden Drachen sagen?', 'Was brauchst du, wenn dir alles zu viel ist?', 'Wofür bist du heute dankbar?', 'Was machst du am liebsten mit deiner Familie?', 'Worauf freust du dich gerade?', 'Was magst du an dir, auch wenn du wütend bist?', 'Wie fühlt sich Freude in deinem Bauch an?'],
  };
  /* Freie Texte der Kinder: nur auf diesem Gerät (Herz.privat), nie im Spielstand. Im Spielstand nur neutrale Sätze. */
  const PRIV = 'begleiter-texte', NEUTRAL = { frage: 'Du hast mir etwas über dich erzählt.', abend: 'Wir haben über deinen Tag geredet.', mom: 'Wir haben miteinander geredet.' };
  const privat = () => { const l = Herz.privat.lies(PRIV, []); return Array.isArray(l) ? l : []; };
  function privatMerk(f, x, t = Date.now()) { const l = privat(); l.push({ t, f: String(f || '').slice(0, 200), x: String(x || '').slice(0, 150) }); while (l.length > 200) l.shift(); Herz.privat.schreib(PRIV, l); }
  /* Einmal je Spielerin: alte freie Antworten aus den Erinnerungen ins Private verschieben */
  function umziehen() {
    try {
      if (!window.S || !S.wer) return; const d = D(); if (d.privUm) return; const E = Herz.daten('_').erinnerungen || [];
      for (const e of E) { if (e.id !== 'begleiter' || typeof e.text !== 'string') continue; const i = e.text.indexOf(' – '); if (i < 0) continue; const f = e.text.slice(0, i), x = e.text.slice(i + 3); privatMerk(f, x, e.t); e.text = /^Bevor du schl/.test(f) ? NEUTRAL.abend : Object.values(FRAGEN).some(l => l.includes(f)) ? NEUTRAL.frage : NEUTRAL.mom; }
      d.privUm = 1; speichern();
    } catch (e) {}
  }
  const DANKE = { loewe: ['Danke, dass du mir das erzählt hast. Das merke ich mir.', 'Wow. Ich finde dich toll, {k}.', 'Das ist schön. Ich hab dich lieb.'], drache: ['Danke! Das wärmt mein Drachenherz.', 'Das hab ich mir gemerkt. Ganz sicher. Mit Glitzer.', 'Du bist echt toll, {k}.'] };
  const GESCH = {
    loewe: [
      { titel: 'Das leise Fellknäuel', ab: 0, s: [['Ich bin in der Savanne geboren, unter einem großen Baum. Meine Geschwister haben schon am ersten Tag gebrüllt. Ich? Ich hab nur gepiept.', 'schuechtern'], ['Immer wenn mich jemand angeschaut hat, hab ich Entschuldigung gesagt. Sogar zu einem Stein. Der hat nichts gesagt.', 'traurig'], ['Dann hab ich dich getroffen, {k}. Du hast nicht gelacht. Du hast gesagt: Leise ist auch schön. Da hab ich zum ersten Mal gelächelt.', 'jubel']] },
      { titel: 'Der Apfel ganz oben', ab: 2, s: [['Einmal hatte ich riesigen Hunger. Ganz oben im Baum hing ein roter Apfel. Ich kam nicht ran.', 'nachdenken'], ['Unter dem Baum stand Greta, die Giraffe. Ich dachte: Die hat bestimmt Wichtigeres zu tun. Ich will nicht stören.', 'schuechtern'], ['Mein Bauch hat so laut geknurrt, dass Greta sich umgedreht hat. Ich hab ganz leise gefragt: Kannst du mir bitte helfen?', 'hilfe'], ['Greta hat gestrahlt: Endlich fragt mich mal jemand! Wir haben den Apfel geteilt. Fragen ist gar nicht so schlimm.', 'jubel']] },
      { titel: 'Siebzehn Mal Entschuldigung', ab: 5, s: [['Die Eule Olga hat einmal gezählt, wie oft ich Entschuldigung sage. An einem einzigen Tag. Siebzehn Mal!', 'schuechtern'], ['Entschuldigung, dass ich da bin. Entschuldigung, dass ich Hunger habe. Entschuldigung, dass es regnet. Olga hat den Kopf geschüttelt.', 'nachdenken'], ['Sie hat gesagt: Für den Regen kannst du nichts. Und dass du da bist, ist ein Geschenk. Sag doch lieber mal Danke.', 'ruhig'], ['Am nächsten Tag hab ich nur zweimal Entschuldigung gesagt. Und fünfmal Danke. Olga hat mit den Flügeln geklatscht.', 'jubel']] },
      { titel: 'Mein eigener Wunsch', ab: 9, s: [['An meinem Geburtstag haben alle gefragt: Was wünschst du dir? Ich hab gesagt: Egal. Hauptsache, ihr freut euch.', 'schuechtern'], ['Aber es war gar nicht egal. Ich wollte so gern einen Drachen. So einen zum Steigenlassen, mit langem Schwanz.', 'nachdenken'], ['Ich hab tief Luft geholt und gesagt: Ich wünsche mir einen Drachen! Alle haben gejubelt. Sie wollten es wirklich wissen.', 'mutig'], ['Seitdem weiß ich: Meine Wünsche sind wichtig. Deine übrigens auch, {k}.', 'jubel']] },
      { titel: 'Der Vulkan-Kuchen', ab: 14, s: [['Ich wollte einen Kuchen backen. Für alle. Er sollte perfekt werden.', 'mutig'], ['Aber er ist in der Mitte eingesackt. Ich wollte mich schon verstecken.', 'traurig'], ['Dann hat mein kleiner Bruder gerufen: Ein Vulkan! Mit Schokolava! Wir haben Puderzucker als Schnee draufgemacht.', 'jubel'], ['Es war der lustigste Kuchen der Welt. Nicht perfekt. Aber richtig gut.', 'stolz']] },
      { titel: 'Das erste echte Brüllen', ab: 20, s: [['Eines Abends kam ein Sturm. Die kleinen Erdmännchen haben ihren Weg nach Hause nicht mehr gefunden.', 'nachdenken'], ['Ich hatte Angst. Aber ich wusste: Sie brauchen ein Zeichen. Ich hab meinen ganzen Mut zusammengenommen.', 'mutig'], ['Und dann hab ich gebrüllt. ROOOAR! Nicht besonders laut. Aber laut genug. Alle sind meinem Brüllen nach Hause gefolgt.', 'bruellen'], ['Weißt du was? Das Brüllen war immer schon in mir drin. Ich musste mich nur trauen. So wie du.', 'stolz']] },
    ],
    drache: [
      { titel: 'Ein Funke schlüpft', ab: 0, s: [['Als ich aus dem Ei geschlüpft bin, hatte ich Schluckauf. Hicks! Und bei jedem Hicks kam ein Funke raus.', 'huepfen'], ['Ich hab aus Versehen meine Kuscheldecke angekokelt. Ich war soo wütend auf mich!', 'wuetend', .8], ['Aber Mama Drache hat mich in den Arm genommen. Sie hat gesagt: Du bist neu hier. Alles darf erst geübt werden.', 'ruhig'], ['Die Decke hat jetzt ein Loch in Herzform. Sie ist meine Lieblingsdecke.', 'jubel']] },
      { titel: 'Der geschmolzene Turm', ab: 2, s: [['Ich hab einen Turm aus Steinen gebaut. Ganz hoch! Dann ist er umgefallen.', 'traurig'], ['Ich hab mich so geärgert, dass ich Feuer gepustet hab. Fffuuuh! Da waren die Steine plötzlich ganz heiß und schwarz.', 'wuetend', .9], ['Oma Drache hat gesagt: Wut ist wie ein Feuer. Man kann sie nicht wegzaubern. Aber man kann lernen, sie klein zu machen.', 'nachdenken'], ['Sie hat mir gezeigt, wie man ganz langsam ausatmet. Wie bei einer Kerze, die nicht ausgehen soll. Das übe ich jetzt jeden Tag.', 'atmen']] },
      { titel: 'Die Wutwolke', ab: 5, s: [['Wenn ich wütend werde, kommt eine graue Wolke aus meiner Nase. Früher fand ich sie ganz schrecklich.', 'wuetend', .6], ['Dann hab ich gemerkt: Die Wolke kommt immer zuerst. Bevor ich Feuer pusten will. Sie ist wie ein Warnlicht!', 'nachdenken', .3], ['Jetzt sage ich: Danke, Wolke. Ich hab dich gesehen. Ich mach kurz Pause. Und meistens fliegt sie dann davon.', 'ruhig']] },
      { titel: 'Die lange Schlange', ab: 9, s: [['Am Eisstand war eine riesige Schlange. Ich musste soo lange warten. Meine Pfoten haben gezappelt.', 'wuetend', .5], ['Ich wollte schon schimpfen. Aber dann hab ich angefangen, meine Schuppen zu zählen. Eins, zwei, drei …', 'nachdenken'], ['Bei Schuppe Nummer hundertzwölf war ich dran. Ich hab Erdbeereis genommen. Im Becher, ohne Waffel, denn die Waffel hat Gluten.', 'jubel']] },
      { titel: 'Entschuldigung, Dachs', ab: 14, s: [['Einmal war ich so wütend, dass ich den Dachs Dario angefaucht hab. Dabei hatte er gar nichts gemacht.', 'wuetend', .8], ['Danach war mir ganz komisch im Bauch. Ich hab gedacht: Ich bin ein schlechter Drache.', 'traurig'], ['Aber dann hab ich mich beruhigt und bin zu Dario gegangen. Ich hab gesagt: Es tut mir leid. Ich war wütend, aber nicht auf dich.', 'mutig'], ['Dario hat gesagt: Danke, dass du kommst. Und ich hab gemerkt: Ich bin kein schlechter Drache. Ich bin ein Drache, der etwas wiedergutmachen kann.', 'jubel']] },
      { titel: 'Das Seifenblasen-Feuer', ab: 20, s: [['Beim Sommerfest hat es angefangen zu regnen. Alle waren enttäuscht. Die kleinen Hasen haben geweint.', 'nachdenken'], ['Ich hab überlegt, was ich tun kann. Feuer? Nein, das macht Angst. Dann hatte ich eine Idee.', 'mutig'], ['Ich hab ganz, ganz langsam gepustet. Und aus meinem Maul kamen Seifenblasen! Hunderte! Sie haben im Regen geglitzert.', 'blasen'], ['Alle haben gelacht. Ich hab gelernt: Mein Feuer kann auch sanft sein. Und meine Gefühle sind meine Superkraft.', 'stolz']] },
    ],
  };
  const ABENT = {
    loewe: [
      { titel: 'Der Ball im Nachbargarten', ab: 0, k: {
        start: ['Oh nein! Mein Ball ist über den Zaun in den Nachbargarten geflogen. Da wohnt der alte Bär Bruno. Was soll ich machen?', 'schuechtern', [['Bei Bruno klingeln und fragen', 'klingeln'], ['Einen anderen Ball nehmen', 'anderer'], ['Wir gehen zusammen hin', 'zusammen']]],
        klingeln: ['Ich klingele. Mein Herz klopft ganz laut. Bruno öffnet die Tür. Er ist riesig! Was sage ich?', 'schuechtern', [['„Entschuldigung, Entschuldigung …“', 'sorry'], ['„Hallo! Darf ich bitte meinen Ball holen?“', 'frag']]],
        sorry: ['Bruno lacht freundlich: Wofür entschuldigst du dich denn? Du hast doch nichts Schlimmes gemacht. Ich hole Luft und frage nach meinem Ball.', 'nachdenken', [['Weiter', 'frag']]],
        frag: ['Bruno sagt: Na klar! Und ich hab noch Honigkekse. Möchtest du welche? Ich sage einfach: Ja, gern! Juhu!', 'jubel'],
        anderer: ['Ich nehme den alten Ball. Aber eigentlich war der rote mein Lieblingsball. Hmm. Ich muss nicht gleich aufgeben, oder?', 'nachdenken', [['Doch noch fragen gehen', 'klingeln'], ['Morgen fragen, wenn du so weit bist', 'morgen']]],
        morgen: ['Morgen frage ich. Heute spiele ich mit dem alten Ball. Und das ist okay. Ich entscheide, wann ich so weit bin.', 'ruhig'],
        zusammen: ['Du kommst mit? Dann trau ich mich! Wir klingeln zusammen. Bruno freut sich über Besuch und wirft uns den Ball zurück. Zusammen ist Mut doppelt so groß.', 'jubel'] } },
      { titel: 'Das Theaterstück', ab: 4, k: {
        start: ['In der Schule wird Theater gespielt. Die Lehrerin fragt: Wer möchte den König spielen? Ich möchte so gern. Aber …', 'schuechtern', [['Pfote heben!', 'pfote'], ['Erst mal zuschauen', 'schauen'], ['Es der Lehrerin leise sagen', 'leise']]],
        pfote: ['Ich hebe die Pfote. Ganz hoch! Die Lehrerin sagt: Super, dann probieren wir es! Mein erster Satz ist: Ich bin der König!', 'hilfe', [['Laut sagen', 'laut'], ['Leise sagen, das ist auch okay', 'leiseSatz']]],
        laut: ['ICH BIN DER KÖNIG! Huch. Alle klatschen. Mir zittern die Knie, aber ich grinse von einem Ohr zum anderen.', 'stolz'],
        leiseSatz: ['Ich sage es leise. Die Lehrerin sagt: Schön! Beim nächsten Mal ein kleines bisschen lauter? Ich nicke. Üben darf man.', 'ruhig'],
        schauen: ['Ich schaue zu. Ein Hase spielt den König. Er verspricht sich und lacht einfach. Da denke ich: Man muss gar nicht perfekt sein.', 'nachdenken', [['Doch noch mitmachen', 'pfote'], ['Nächstes Mal mitmachen', 'naechstes']]],
        naechstes: ['Ich nehme mir vor: Beim nächsten Stück melde ich mich. Und ich sage es dir, damit du mich daran erinnerst.', 'ruhig'],
        leise: ['Nach der Stunde gehe ich zur Lehrerin und flüstere: Ich würde gern mitspielen. Sie lächelt: Wie schön, dass du es mir sagst. Du bekommst eine Rolle!', 'jubel'] } },
      { titel: 'Die Höhle im Wald', ab: 10, k: {
        start: ['Wir finden eine Höhle im Wald. Drinnen ist es dunkel. Ich hab ein bisschen Angst. Aber ich bin auch neugierig.', 'nachdenken', [['Eine Taschenlampe holen', 'lampe'], ['Hineinrufen', 'rufen'], ['Lieber draußen bleiben', 'draussen']]],
        lampe: ['Mit der Taschenlampe sieht alles anders aus. An der Wand glitzern Kristalle! Und hinten schläft eine Fledermaus.', 'jubel', [['Ganz leise sein', 'fledermaus'], ['Hallo sagen', 'hallo']]],
        fledermaus: ['Wir schleichen auf Zehenspitzen. Die Fledermaus lächelt im Schlaf. Was für eine wunderschöne Höhle!', 'ruhig'],
        hallo: ['Hallo, Fledermaus! Sie wacht auf und sagt: Endlich Besuch! Sie zeigt uns den geheimen Glitzergang.', 'jubel'],
        rufen: ['HALLO? … hallo … hallo … Das ist ja nur mein Echo! Ich klinge ganz schön mutig.', 'bruellen', [['Jetzt hineingehen', 'lampe']]],
        draussen: ['Wir bleiben draußen und machen ein Picknick vor der Höhle. Das ist auch eine gute Entscheidung. Ich muss nicht immer alles mutig machen.', 'ruhig'] } },
    ],
    drache: [
      { titel: 'Das große Drachenrennen', ab: 0, k: {
        start: ['Beim Drachenrennen bin ich Letzter geworden! LETZTER! In mir brodelt es!', 'wuetend', [['Tief durchatmen', 'atmen'], ['Laut schimpfen', 'schimpfen'], ['Kurz weggehen', 'weg']], .85],
        atmen: ['Ein … und aus. Ein … und aus. Der Rauch wird dünner. Jetzt sehe ich: Mein Flügel hatte sich verheddert. Darum war ich so langsam!', 'atmen', [['Der Gewinnerin gratulieren', 'gratulieren'], ['Fürs nächste Mal üben', 'ueben']], .15],
        schimpfen: ['GRRR! Das ist UNFAIR! … Puh. Das tat kurz gut. Aber jetzt schauen mich alle an. Was jetzt?', 'wuetend', [['Sagen: Ich war gerade sehr wütend', 'sagen'], ['Erst mal atmen', 'atmen']], .75],
        sagen: ['Ich sage: Entschuldigt, ich war gerade sehr wütend. Ich wollte so gern gewinnen. Die anderen nicken. Das kennen sie auch!', 'mutig', [['Weiter', 'gratulieren']], .1],
        weg: ['Ich fliege kurz auf meinen Lieblingsfelsen. Dort ist es still. Der Wind kühlt meine heißen Ohren.', 'fliegen', [['Zurückfliegen', 'atmen']], .3],
        gratulieren: ['Ich gehe zu Flinka, der Siegerin: Glückwunsch! Du warst echt schnell. Flinka strahlt: Willst du mit mir trainieren? Ja!', 'jubel', null, 0],
        ueben: ['Ich übe jeden Tag ein bisschen. Und weißt du was? Das Üben ist selbst ein Abenteuer. Nächstes Jahr fliege ich wieder mit. Egal, welcher Platz.', 'stolz', null, 0] } },
      { titel: 'Ein Kuchen für Oma', ab: 4, k: {
        start: ['Ich backe Oma einen Kuchen! Sie hat Zöliakie, so wie ich. Der Kuchen muss also glutenfrei sein. Welches Mehl nehme ich?', 'nachdenken', [['Das normale Weizenmehl', 'weizen'], ['Das Mehl mit der durchgestrichenen Ähre', 'richtig']]],
        weizen: ['Halt! Weizenmehl hat Gluten. Davon bekommt Oma Bauchweh. Gut, dass wir nachgeschaut haben! Wir nehmen das Mehl mit dem Glutenfrei-Zeichen. Und saubere Schüsseln, ohne Weizenkrümel.', 'nachdenken', [['Weiter', 'richtig']]],
        richtig: ['Genau! Die durchgestrichene Ähre heißt: glutenfrei. Jetzt rühren. Und dann muss der Kuchen vierzig Minuten in den Ofen. VIERZIG?!', 'wuetend', [['Zusammen warten und spielen', 'spielen'], ['Den Ofen heißer pusten', 'pusten']], .55],
        pusten: ['Ich puste Feuer in den Ofen. Fffuuh! Oh nein, jetzt ist der Kuchen außen schwarz. Ich ärgere mich so!', 'wuetend', [['Du darfst dich ärgern. Wir retten ihn.', 'retten']], .8],
        retten: ['Wir schneiden den schwarzen Rand ab und machen ganz viel Sahne drauf. Ein bisschen schief. Aber mit ganz viel Liebe.', 'ruhig', [['Zu Oma bringen', 'oma']], .1],
        spielen: ['Wir spielen Memory, während der Kuchen backt. Ich verliere zweimal. Und das ist okay. Ding! Der Kuchen ist fertig und duftet herrlich.', 'jubel', [['Zu Oma bringen', 'oma']], 0],
        oma: ['Oma strahlt: Ein glutenfreier Kuchen, nur für mich! Du kennst dich richtig gut aus. Mir wird ganz warm im Bauch.', 'stolz', null, 0] } },
      { titel: 'Die Sandburg am See', ab: 10, k: {
        start: ['Ich habe am See die schönste Sandburg der Welt gebaut. Da kommt eine Welle und … platsch! Alles kaputt.', 'wuetend', [['In den Sand stampfen', 'stampfen'], ['Sagen, wie du dich fühlst', 'sagen'], ['Eine Pause am Wasser', 'pause']], .75],
        stampfen: ['Ich stampfe zehnmal in den Sand. Stampf, stampf, stampf! Mit jedem Stampfen wird es leichter. Und niemandem tut es weh.', 'wuetend', [['Und jetzt?', 'neu']], .4],
        sagen: ['Ich sage: Ich bin traurig UND wütend. Ich hab mir so viel Mühe gegeben! Es tut gut, das laut zu sagen.', 'nachdenken', [['Weiter', 'neu']], .3],
        pause: ['Ich setze mich ans Wasser und schaue den Wellen zu. Hin und her. Hin und her. Mein Bauch wird ganz ruhig.', 'ruhig', [['Weiter', 'neu']], .1],
        neu: ['Jetzt hab ich eine Idee: Wir bauen die Burg weiter weg vom Wasser. Mit einem Graben, der die Wellen auffängt!', 'mutig', [['Zusammen bauen', 'bauen']], 0],
        bauen: ['Die neue Burg ist noch schöner. Mit Muscheln und einer Fahne. Die Welle von vorhin hat uns etwas beigebracht.', 'stolz', null, 0] } },
    ],
  };
  const STECK = {
    loewe: [['Lieblingsessen', 'Honigbrot und Erdbeeren'], ['Mag', 'Kuscheln, Sonnenflecken und Geschichten'], ['Mag nicht so', 'Gewitter und lautes Schimpfen'], ['Kann gut', 'Zuhören, trösten und schnurren'], ['Übt gerade', 'Seine Meinung sagen und um Hilfe fragen'], ['Geheimnis', 'In ihm steckt ein riesiges Brüllen. Er weiß es nur noch nicht.']],
    drache: [['Lieblingsessen', 'Ofenkartoffeln, natürlich glutenfrei'], ['Mag', 'Fliegen, Wind und laute Musik'], ['Mag nicht so', 'Warten und Knoten in Schnürsenkeln'], ['Kann gut', 'Ideen haben, wärmen und Mut machen'], ['Übt gerade', 'Erst atmen, dann pusten'], ['Geheimnis', 'Wenn er sich freut, glitzern seine Schuppen.']],
  };
  const HALLO = { loewe: ['Hallo, {k}! Ich hab mich so auf dich gefreut.', 'Da bist du ja! Schön, dass du da bist.', 'Hallo! Ich hab heute etwas Mutiges vor. Vielleicht. Mal sehen.', 'Oh, hallo! Ich hab gerade an dich gedacht.'], drache: ['Hallo, {k}! Ich hab so viel Energie heute!', 'Da bist du ja! Juhu! Ich hab extra nicht gefaucht.', 'Hallo! Wollen wir zusammen etwas erleben?', 'Schön, dass du kommst! Mein Bauch kribbelt vor Freude.'] };
  const MOM = {
    loewe: {
      einkauf: [{ t: 'Oh, hallo {k}! Ich bin dir nachgelaufen. Darf ich ein Stück mitgehen? … Ich will aber nicht stören.', p: 'schuechtern', a: [['Klar! Du störst nie.', 'Wirklich? Dann laufe ich ganz dicht neben dir. Ganz vorsichtig.'], ['Komm mit, ich freu mich!', 'Ich freu mich auch! Das sag ich jetzt einfach mal laut.']] }, { t: 'Da vorne an der Ecke ist ein großer Hund. Ich trau mich nicht vorbei.', p: 'schuechtern', a: [['Wir gehen zusammen vorbei.', 'Mit dir neben mir geht es. Schau, er wedelt sogar!'], ['Wir können auch auf der anderen Seite gehen.', 'Gute Idee. Man muss nicht immer mitten durch die Angst.']] }],
      nachMission: [{ t: 'Das hast du toll gemacht! Darf ich dich etwas fragen? Worauf bist du gerade stolz?', frei: 1 }, { t: 'Was hat dir dabei am meisten Spaß gemacht?', frei: 1 }, { t: 'Was hast du eben richtig gut gemacht, {k}?', frei: 1 }, { t: 'Hast du dich eben etwas getraut? Was war es?', frei: 1 }],
      laden: [{ t: 'Wir suchen etwas für das Baby. Ich finde es nicht. Soll ich die Verkäuferin fragen? Ich trau mich nicht.', p: 'schuechtern', a: [['Wir fragen zusammen.', 'Entschuldigung … nein, ich meine: Hallo! Wo finde ich das? … Gang drei! Ich hab gefragt!'], ['Du schaffst das. Ich steh neben dir.', 'Ich hab gefragt, und sie war total nett. Mein Herz klopft noch, aber vor Freude.']] }, { t: 'Wir dürfen ein Eis aussuchen. Ich nehme lieber das gleiche wie du. Dann mach ich nichts falsch.', p: 'schuechtern', a: [['Welches magst DU denn?', 'Ich mag … Mango! Das ist meine eigene Wahl. Fühlt sich gut an.'], ['Bei Eis gibt es kein Falsch.', 'Stimmt! Dann nehme ich Zitrone. Einfach so, weil ich es mag.']] }],
      abend: [{ t: 'Bevor du schlafen gehst: Magst du mir erzählen, was heute schön war?', p: 'ruhig', frei: 1, a: [['Etwas Schönes', 'Das ist so schön. Das nehme ich mit in meinen Traum.'], ['Heute war etwas schwer', 'Danke, dass du es mir erzählst. Schwere Tage gehören auch dazu. Wenn dich etwas sehr bedrückt, erzähl es Mama, Papa oder einem Erwachsenen, dem du vertraust.']] }, { t: 'Ich denke jeden Abend an eine Sache, die ich gut gemacht habe. Machst du mit?', p: 'ruhig', frei: 1, a: [['Ich mach mit', 'Und ich hab heute jemandem die Tür aufgehalten. Wir sind ein gutes Team. Gute Nacht!'], ['Heute nur zuhören', 'Das ist auch schön. Gute Nacht, {k}. Du bist gut, so wie du bist.']] }],
      fehler: [{ t: 'Oh nein, ich hab beim Basteln den Kleber umgekippt! Ich bin so ungeschickt. Tut mir leid, tut mir leid!', p: 'traurig', a: [['Fehler passieren. Wir wischen es auf.', 'Okay. Aufwischen statt Entschuldigen. Schon erledigt!'], ['Vielleicht wird daraus ein Kunstwerk.', 'Der Fleck sieht aus wie ein Herz! Ich lass ihn da.']] }, { t: 'Ich hab beim Rechnen einen Fehler gemacht. Jetzt denken alle, ich bin dumm.', p: 'traurig', a: [['Fehler zeigen, dass du lernst.', 'Dann hab ich heute was gelernt. Ich bin nicht dumm, ich bin am Üben.'], ['Mir passiert das auch.', 'Echt? Du bist so schlau, und dir passiert das auch? Dann ist es ja ganz normal.']] }],
      familie: [{ t: 'Mama fragt, ob wir beim Aufräumen helfen. Ich bin aber gerade so müde. Muss ich trotzdem?', p: 'schuechtern', a: [['Sag ehrlich, dass du kurz Pause brauchst.', 'Ich hab gesagt: Gleich, Mama, ich brauch kurz Pause. Sie hat gelächelt und gesagt: Klar!'], ['Wir helfen zusammen, dann geht es schneller.', 'Zu zweit macht Aufräumen fast Spaß. Fast!']] }, { t: 'Papa hat gefragt, was wir heute essen wollen. Ich sag immer: Mir egal.', p: 'schuechtern', a: [['Sag, was du dir wünschst!', 'Ich wünsche mir … Pfannkuchen! Und Papa hat Ja gesagt!'], ['Deine Meinung zählt auch.', 'Meine Meinung zählt. Das klingt schön. Ich sag: Nudeln!']] }],
    },
    drache: {
      einkauf: [{ t: 'Ich komm mit! Schnell, schnell, schnell, los!', p: 'huepfen', a: [['Langsam, wir haben Zeit.', 'Stimmt. Langsam ist auch schön. Dann sehe ich die Wolken.'], ['Zeig mir, wie man Glutenfreies erkennt.', 'Ich bin ein Glutenfrei-Detektiv! Ich suche auf jeder Packung die durchgestrichene Ähre.']] }, { t: 'Grr, es regnet und meine Flügel werden nass! Ich hab keine Lust mehr!', p: 'wuetend', w: .55, a: [['Wir hüpfen einfach in die Pfützen!', 'PLATSCH! Okay, das macht Spaß. Wut weggehüpft!'], ['Komm unter meinen Schirm.', 'Unter dem Schirm ist es gemütlich. Mein Rauch hört auf.']] }],
      nachMission: [{ t: 'Welches Gefühl hattest du eben dabei?', frei: 1 }, { t: 'Was war eben schwer, und was hast du trotzdem geschafft?', frei: 1 }, { t: 'Wie geht es deinem Bauch gerade: ruhig, kribbelig oder heiß?', frei: 1 }, { t: 'Was hat dir eben Freude gemacht?', frei: 1 }],
      laden: [{ t: 'Die Schlange an der Kasse ist sooo lang! Ich will nicht mehr warten! Grrr!', p: 'wuetend', w: .65, a: [['Wir spielen Ich sehe was, was du nicht siehst.', 'Ich sehe was … Gelbes! Die Bananen! Oh, wir sind ja schon dran!'], ['Wir atmen zusammen tief ein und aus.', 'Ein … und aus. Der Rauch ist weg. Warten geht leichter, wenn man nicht allein ist.']] }, { t: 'Sind diese Kekse glutenfrei? Auf der Packung steht so viel Text.', p: 'nachdenken', a: [['Wir suchen das Zeichen mit der durchgestrichenen Ähre.', 'Da ist es! Die Kekse gehen. Ich bin richtig gut im Packungen-Lesen.'], ['Wenn wir unsicher sind, nehmen wir sie lieber nicht.', 'Gute Regel! Lieber sicher. Dann nehmen wir die Reiswaffeln mit dem Zeichen.']] }],
      abend: [{ t: 'Bevor du schläfst: Welches Gefühl war heute das größte?', p: 'ruhig', frei: 1, a: [['Ein schönes', 'Wie schön! Das darf heute Nacht ganz warm in dir leuchten.'], ['Ein schweres', 'Danke, dass du es mir sagst. Alle Gefühle dürfen da sein. Wenn dich etwas sehr bedrückt, erzähl es Mama, Papa oder einem Erwachsenen, dem du vertraust.']] }, { t: 'Ich puste jeden Abend meine Wut-Reste weg. Ganz langsam. Machst du mit?', p: 'ruhig', a: [['Ich puste mit', 'Ffffff … Wie bei einer Kerze, die nicht ausgehen soll. Gute Nacht, {k}!'], ['Ich kuschel mich lieber ein', 'Das ist auch eine gute Idee. Schlaf gut. Du bist lieb, genau so wie du bist.']] }],
      fehler: [{ t: 'Ich hab beim Kochen die Soße anbrennen lassen. Ich könnte platzen vor Wut! Ich kann gar nichts!', p: 'wuetend', w: .8, a: [['Erst atmen, dann retten wir, was geht.', 'Puh … okay. Die Nudeln sind noch gut! Nur die Soße ist hin. Halb so schlimm.'], ['Du kannst ganz viel. Das war nur ein Fehler.', 'Ein Fehler. Nicht ich bin der Fehler. Das sag ich mir jetzt.']] }, { t: 'Ich hab mein Bild zerknüllt, weil der Himmel nicht blau genug war.', p: 'traurig', a: [['Wir glätten es. Vielleicht ist es doch schön.', 'Zerknittert sieht der Himmel aus wie Wellen. Ich mag es jetzt sogar.'], ['Du darfst ein neues malen.', 'Ein neues Bild, ein neuer Versuch. Diesmal mit ganz viel Lila.']] }],
      familie: [{ t: 'Ich will beim Tischdecken helfen, aber alle machen es anders als ich! Grr!', p: 'wuetend', w: .5, a: [['Sag freundlich, wie du es gern machen würdest.', 'Ich hab gefragt: Darf ich die Servietten falten? Ja! Jetzt hab ich meine eigene Aufgabe.'], ['Teilt euch die Aufgaben.', 'Du die Teller, ich die Gläser. Das klappt super!']] }, { t: 'Mama braucht Hilfe, aber ich bin gerade total aufgedreht. Ich glaub, ich brauche erst Ruhe.', p: 'nachdenken', a: [['Sag Mama, dass du kurz eine Auszeit brauchst.', 'Mama hat gesagt: Gut, dass du das merkst. Komm, wenn du so weit bist. Das war gar nicht schwer.'], ['Erst zehnmal hüpfen, dann helfen.', 'Hüpf, hüpf, hüpf … Jetzt bin ich bereit. Helfen macht mit Energie richtig Spaß!']] }],
    },
  };
  const MOMTITEL = { einkauf: 'Unterwegs', nachMission: 'Kurz gefragt', laden: 'Im Geschäft', abend: 'Vor dem Schlafen', fehler: 'Hoppla!', familie: 'Zuhause' };
  const MOMH = { einkauf: 6, nachMission: 3, laden: 6, abend: 10, fehler: 5, familie: 5 };

  // ---------- Schlaf- und Rückzugsort ----------
  const KISSEN = ['#f28aa0', '#7cc4f2', '#ffd36b', '#9be0a8'], WAND = [['#f7dcb4', 'punkte'], ['#d6e6f7', 'wellen'], ['#f6d3e0', 'blumen'], ['#dcefd6', 'streifen']];
  const BETT = { korb: ['Körbchen', 'Nest'], hoehle: ['Kuschelhöhle', 'Kuschelhöhle'], zelt: ['Zelt', 'Zelt'] }, BETTY = { korb: .07, hoehle: .045, zelt: .045 };
  const DEKO = [['teppich', 'Teppich', 0], ['pflanze', 'Pflanze', 0], ['buecher', 'Bücher', 0], ['kuschel', 'Kuscheltier', 0], ['bilder', 'Bilder', 0], ['nachtlicht', 'Nachtlicht', 3], ['mobile', 'Sternenmobile', 6], ['lichter', 'Lichterkette', 10]];
  const BX = -.78, BZ = -.42;
  const ortDaten = () => { const d = D(); return d.ort ||= { bett: 'korb', kissen: S.wer === 'paulina' ? 1 : 0, wand: S.wer === 'paulina' ? 1 : 0, deko: { teppich: 1, pflanze: 1 } }; };
  function bett(typ, kis, a) {
    const q = new T.Group(), KM = M(kis, { roughness: .95, art: 'stoff' });
    if (typ === 'hoehle') { const m = M(a === 'loewe' ? '#e7b878' : '#9a87c9', { roughness: .95, art: 'stoff', side: T.DoubleSide }); put(q, GE.hoe ||= new T.SphereGeometry(.56, 40, 20, PI / 2 + .62, PI * 2 - 1.24, 0, PI / 2), m, [0, 0, 0], [0, 0, 0], [1, 1.12, 1]); sp(q, KM, .36, [0, .05, 0], [1, .2, 1]); for (const [x, y, z] of [[-.3, .45, -.38], [.12, .62, -.42], [.38, .3, -.35], [-.42, .2, .2], [.44, .5, .05]]) put(q, stern(.04), M('#ffe07a', { roughness: .5 }), [x, y, z]); }
    else if (typ === 'zelt') { const tx = GE['zt' + kis] ||= K.tex(128, 128, (c, w, h) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); c.fillStyle = kis; for (let i = 0; i < 8; i += 2) c.fillRect(i * w / 8, 0, w / 8, h); }), m = new T.MeshStandardMaterial({ map: tx, roughness: .9, side: T.DoubleSide }); const z = new T.Mesh(GE.zel ||= new T.ConeGeometry(.55, 1.15, 28, 1, true, .7, PI * 2 - 1.4), m); z.position.y = .575; z.castShadow = true; q.add(z); for (let i = 0; i < 3; i++) { const w = i / 3 * PI * 2 + 1; K.cy(q, '#a8743f', [.012, .012, .3, 6], [Math.sin(w) * .05, 1.2, Math.cos(w) * .05], [Math.cos(w) * .35, 0, -Math.sin(w) * .35]); } sp(q, KM, .34, [0, .05, 0], [1, .2, 1]); K.cy(q, '#a8743f', [.006, .006, .16, 6], [0, 1.25, 0]); put(q, kegel(.05, .1, 3), M(kis, { roughness: .7 }), [.05, 1.3, 0], [0, 0, -PI / 2], [1, 1, .2]); }
    else { K.la(q, M(a === 'loewe' ? '#c98a4a' : '#d9a35c', { roughness: .9, art: 'holz' }), [[.001, .01], [.38, .01], [.45, .09], [.47, .2], [.43, .22], [.4, .12], [.34, .06], [.001, .06]]); to(q, M(a === 'loewe' ? '#b07a45' : '#c98a4a', { roughness: .9, art: 'holz' }), [.45, .035], [0, .2, 0], [PI / 2, 0, 0]); sp(q, KM, .38, [0, .09, 0], [1, .2, 1]); K.bx(q, M('#ffffff', { roughness: .95, art: 'stoff' }), [.4, .03, .3], [.1, .13, .14], [0, .4, .05], .015); }
    return q;
  }
  function baueOrt(g) {
    for (const c of [...g.ort.children]) { g.ort.remove(c); K.trash(c); }
    const o = ortDaten(), dk = o.deko || {}, n = Herz.anzahl(), q = new T.Group(), [wf, wa] = WAND[o.wand] || WAND[0], kis = KISSEN[o.kissen] || KISSEN[0];
    const fl = (m, w, h, p, r) => { const x = new T.Mesh(new T.PlaneGeometry(w, h), m); x.geometry.userData.own = true; x.position.set(...p); x.rotation.set(...r); x.receiveShadow = true; g.ort.add(x); };
    fl(Tx.dielen('#c99b5f')(3, 3), 8, 7, [0, 0, 1.6], [-PI / 2, 0, 0]); fl(Tx.tapete(wf, wa)(4.5, 2), 8, 3.4, [0, 1.7, -1.3], [0, 0, 0]); fl(Tx.tapete(wf, wa)(4, 2), 7, 3.4, [-2.05, 1.7, 2], [0, PI / 2, 0]);
    K.bx(q, M('#fbf7ee', { roughness: .5 }), [8, .12, .04], [0, .06, -1.28], undefined, .015);
    try { Haus.deko.fenster(q, [.8, 1.05, -1.28], .42, a2(g.a, '#f1c453', '#9fd3f5')); } catch (e) {}
    q.add(bett(o.bett, kis, g.a)); q.children[q.children.length - 1].position.set(BX, 0, BZ);
    if (dk.teppich) { K.cy(q, M(kis, { roughness: 1, art: 'stoff' }), [.78, .78, .012, 48], [.15, .006, .28]); K.cy(q, M('#fff6e6', { roughness: 1, art: 'stoff' }), [.66, .66, .014, 48], [.15, .008, .28]); }
    if (dk.pflanze) { K.cy(q, M('#e07a4f', { roughness: .7 }), [.11, .08, .2, 20], [1.25, .1, -.95]); for (let i = 0; i < 9; i++) { const w = i * 2.4; sp(q, M(i % 2 ? '#4fa046' : '#6cc15a', { roughness: .7, art: 'laub' }), .09, [1.25 + Math.cos(w) * .08, .3 + (i % 3) * .08, -.95 + Math.sin(w) * .08], [1, 1.5, .6], [0, w, .4]); } }
    if (dk.buecher) for (let i = 0; i < 4; i++) K.bx(q, M(['#e8483f', '#2f8fe0', '#ffc928', '#23a566'][i], { roughness: .6 }), [.26 - i * .02, .055, .19], [1.02, .028 + i * .057, -.5], [0, i * .25 - .3, 0], .012);
    if (dk.kuschel) { const t2 = new T.Group(), b = M('#a8743f', { roughness: .95, art: 'fell' }); sp(t2, b, .085, [0, .09, 0], [1, 1.1, .9]); sp(t2, b, .07, [0, .21, 0]); for (const s of [-1, 1]) { sp(t2, b, .028, [s * .055, .27, 0]); sp(t2, b, .035, [s * .07, .03, .04]); } sp(t2, M('#f3d9b8', { roughness: .9 }), .03, [0, .19, .06], [1, .8, .6]); sp(t2, M('#2a1712'), .01, [-.025, .225, .062]); sp(t2, M('#2a1712'), .01, [.025, .225, .062]); t2.position.set(BX + .5, 0, BZ + .32); t2.rotation.y = -.5; q.add(t2); }
    if (dk.bilder && !(n < 0)) { const nm = name(S.wer), tx = K.tex(128, 160, (c, w, h) => { c.fillStyle = '#fffdf5'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffc928'; c.beginPath(); c.arc(30, 32, 18, 0, 7); c.fill(); c.strokeStyle = '#23a566'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 140); c.quadraticCurveTo(64, 110, 128, 140); c.stroke(); c.fillStyle = '#f0524f'; c.beginPath(); c.moveTo(80, 70); c.bezierCurveTo(80, 52, 106, 52, 106, 70); c.bezierCurveTo(106, 86, 80, 98, 80, 104); c.bezierCurveTo(80, 98, 54, 86, 54, 70); c.bezierCurveTo(54, 52, 80, 52, 80, 70); c.fill(); c.fillStyle = '#1d2b53'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.fillText(String(nm).slice(0, 9), 64, 128); });
      K.bx(q, M('#a8743f', { roughness: .6, art: 'holz' }), [.36, .44, .03], [-.15, 1.0, -1.28], undefined, .01); const p = new T.Mesh(new T.PlaneGeometry(.3, .38), new T.MeshStandardMaterial({ map: tx, roughness: .8 })); p.geometry.userData.own = true; p.position.set(-.15, 1.0, -1.26); q.add(p); K.bx(q, M('#ffffff', { roughness: .6 }), [.26, .26, .03], [.25, 1.12, -1.28], undefined, .01); put(q, stern(.07), M(a2(g.a, '#ff9a3c', '#ff6a3c'), { roughness: .5 }), [.25, 1.12, -1.26]); }
    if (dk.nachtlicht) { K.cy(q, M('#ffffff', { roughness: .6 }), [.03, .04, .1, 12], [-1.35, .05, -.2]); put(q, GE.pilz ||= new T.SphereGeometry(.1, 20, 10, 0, PI * 2, 0, PI / 2), M('#ffe7a0', { e: '#ffcf60' }), [-1.35, .1, -.2]); }
    if (dk.lichter && n >= 10) { for (let i = 0; i <= 18; i++) { const u = i / 18, x = -1.9 + u * 3.8, y = 1.55 - Math.sin(u * PI * 3) ** 2 * .12; sp(q, M(['#ffd94a', '#ff7aa8', '#7cd6ff', '#9bff9b'][i % 4], { e: ['#ffb800', '#ff3f7f', '#30b0ff', '#30e060'][i % 4] }), .025, [x, y, -1.25]); } }
    g.ort.add(K.bake(q)); g.mobile = null;
    if (dk.mobile && n >= 6) { const m = new T.Group(); m.position.set(BX, 1.25, BZ); for (let i = 0; i < 5; i++) { const w = i / 5 * PI * 2, x = Math.cos(w) * .2, z = Math.sin(w) * .2, l = .15 + (i % 2) * .1; K.cy(m, M('#ffffff'), [.003, .003, l, 4], [x, -l / 2, z]); put(m, stern(.05), M(['#ffd94a', '#ffffff', '#ff9ac0'][i % 3], { roughness: .4, e: '#3a3010' }), [x, -l - .03, z]); } to(m, M('#a8743f'), [.2, .008], [0, 0, 0], [PI / 2, 0, 0]); K.cy(m, M('#ffffff'), [.003, .003, .6, 4], [0, .3, 0]); g.ort.add(m); g.mobile = m; }
  }
  const a2 = (a, l, d) => a === 'loewe' ? l : d;

  // ---------- GUI-Bausteine ----------
  const IK = {
    rede: '<path d="M4 5h16v10H10l-5 4v-4H4z"/>', gesch: '<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>', abent: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>', kunst: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5l-5.3 2.9 1.2-6L3.4 9.3l6-.7z"/>',
    zieh: '<path d="M8 4L3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z"/>', ort: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', album: '<path d="M12 20s-7-4.4-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.6 12 20 12 20z"/>', brief: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 16.5c1-1.8 6-1.8 7 0M14.5 10h4M14.5 14h3"/>',
  };
  const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${IK[k]}</svg>`;
  const SCHLOSS = '<svg class="bg-zu" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const fmt = (s, n) => String(s).replace(/\{n\}/g, n || '').replace(/\{k\}/g, esc(S.name || ''));
  const kn = (x, t, k = 'hell') => `<button class="knopf ${k}" data-g="${x}">${t}</button>`;
  function pult(g, h) { Spiel.gui.innerHTML = `<div class="pult bg-pult bg-${g.a}">${h}</div>`; const p = Spiel.gui.firstChild; if (p) p.scrollTop = 0; }
  const sagt = (g, t) => `<div class="bg-sagt"><b>${esc(g.name)}</b><p>${t}</p></div>`;
  const zurueckK = (x = 'menu') => `<button class="knopf hell breit" data-g="${x}">Zurück</button>`;
  function setPose(g, p, dauer = 0) { if (g.schlaeft && p !== 'schlafen') { g.schlaeft = false; g.weg = { x: g.heim[0], z: g.heim[1], ry: -.25, dann: p }; g.poseBis = dauer ? g.t + dauer + 2.5 : 0; return; } g.pose = p || ''; g.poseBis = dauer ? g.t + dauer : 0; }
  const ZAEHLT = ['rede', 'frage', 'gesch', 'abent'];
  function zusammen(g) { const W = { rede: 'geredet', frage: 'über dich gesprochen', gesch: 'eine Geschichte gelesen', abent: 'ein Abenteuer erlebt', zieh: 'schöne Sachen anprobiert', ort: 'meinen Schlafplatz schön gemacht', kunst: 'Kunststücke geübt' }, l = [...new Set(g.erlebt)].map(k => W[k]).filter(Boolean).slice(0, 3); const t = l.length > 1 ? l.slice(0, -1).join(', ') + ' und ' + l[l.length - 1] : l[0]; return `Heute haben wir ${t}. Danke, dass du da warst!`; }

  function menue(g, text) {
    g.view = 'menu'; const d = D(), neu = d.gt !== tag();
    const L = [['rede', 'Reden', '#ffd46b'], ['gesch', 'Geschichten', '#ffb38a'], ['abent', 'Abenteuer', '#9fd6a0'], ['kunst', 'Kunststücke', '#c7b3ff'], ['zieh', 'Anziehen', '#ff9fc0'], ['ort', 'Schlafplatz', '#9cc9ff'], ['album', 'Erinnerungen', '#ffc0a8'], ['brief', 'Steckbrief', '#a7e3df']];
    pult(g, `${sagt(g, text)}<div class="bg-menue">${L.map(([x, t, c]) => `<button class="bg-kachel${x === 'rede' && neu ? ' bg-neu' : ''}" data-g="${x}" style="--bg:${c}">${ico(x)}<span>${t}</span></button>`).join('')}</div><button class="knopf hell breit bg-tschuess" data-g="tschuess">Tschüss, bis bald!</button>`);
  }
  function hallo(g, alt) {
    const h = new Date().getHours(), L = g.a === 'loewe';
    let t = alt && Date.now() - alt > 2 * 864e5 ? 'Schön, dass du da bist! Ich hab gerade an dich gedacht.' : h >= 19 ? (L ? 'Guten Abend, {k}! Ich bin schon ein bisschen müde. Aber für dich bin ich wach.' : 'Guten Abend, {k}! Mein Feuer ist schon ganz gemütlich.') : h < 10 ? 'Guten Morgen, {k}! Hast du gut geschlafen?' : eins(HALLO[g.a]);
    setPose(g, 'winken', 2.5); menue(g, fmt(t));
  }
  function nameView(g, neu) {
    g.view = 'name'; const L = g.a === 'loewe'; setPose(g, L ? 'schuechtern' : 'huepfen'); if (!L) g.wutZiel = 0;
    pult(g, `${sagt(g, L ? 'Hallo … Entschuldigung, dass ich störe. Ich habe noch gar keinen Namen. Magst du mir einen geben?' : 'Hallo! Hallo! Ich bin ein kleiner Feuerdrache und hab noch keinen Namen! Schnell … nein, warte. Erst atmen. Wie soll ich heißen?')}<div class="bg-chips">${NAMEN[g.a].map(v => `<button class="bg-chip" data-g="nv:${v}">${v}</button>`).join('')}</div><div class="bg-eingabe"><input id="bg-name" maxlength="14" autocomplete="off" enterkeyhint="done" placeholder="Oder selbst ausdenken" aria-label="Name" value="${esc(D().name || '')}"><button class="knopf gelb" data-g="nameok">Fertig</button></div>${neu ? kn('namespaet', 'Später', 'hell breit') : zurueckK('brief')}`);
  }
  function rede(g) {
    const L = GESPR[g.a], q = Merk.frisch(L.map(x => 'bgr|' + x.s), 1)[0], it = L.find(x => 'bgr|' + x.s === q) || L[0]; g.gs = it; g.view = 'rede';
    setPose(g, it.p); if (g.a === 'drache') g.wutZiel = it.w || 0;
    pult(g, `${sagt(g, fmt(it.s))}<div class="bg-wahl">${it.a.map((x, i) => `<button class="bg-ant" data-g="ant:${i}">${esc(x[0])}</button>`).join('')}</div>${zurueckK()}`);
  }
  function antwort(g, i) {
    const it = g.gs, x = it?.a[i]; if (!x) return menue(g, 'Hmm?'); const d = D(); Merk.merke('bgr|' + it.s); g.erlebt.push('rede'); d.gt = tag(); d.gespr = (d.gespr || 0) + 1; speichern();
    g.wutZiel = 0; setPose(g, x[2] || 'jubel', 5); Snd.gut(1);
    pult(g, `<div class="bg-du">${esc(x[0])}</div>${sagt(g, fmt(x[1]) + `<small>${fmt(eins(ECHO[g.a]))}</small>`)}<div class="bg-reihe">${kn('frage', 'Noch eine Frage?', 'gelb')}${kn('menu', 'Zurück')}</div>`);
  }
  function frage(g) {
    const L = FRAGEN[g.a], q = Merk.frisch(L.map(x => 'bgf|' + x), 1)[0]; g.fr = q; g.view = 'frage'; setPose(g, 'nachdenken', 4);
    pult(g, `${sagt(g, esc(q.slice(4)))}<textarea id="bg-ant" class="bg-text" maxlength="150" rows="2" placeholder="Wenn du magst, schreib es hier hin."></textarea><div class="bg-reihe">${kn('fa:sag', 'Erzählen', 'gelb')}${kn('fa:denk', 'Nur denken')}</div><div class="bg-reihe">${kn('fa:neu', 'Andere Frage')}${kn('menu', 'Zurück')}</div><p class="bg-leise">Deine Antwort bleibt bei dir. Wenn dich etwas sehr bedrückt, erzähl es Mama, Papa oder einem Erwachsenen, dem du vertraust.</p>`);
  }
  function frageAntwort(g, art2) {
    if (art2 === 'neu') { Merk.merke(g.fr); return frage(g); }
    const t = ($('bg-ant')?.value || '').trim(); Merk.merke(g.fr); g.erlebt.push('frage');
    if (art2 === 'sag' && t) { privatMerk(g.fr.slice(4), t); Herz.erinnere('begleiter', NEUTRAL.frage); }
    setPose(g, 'jubel', 3); Snd.gut(1);
    pult(g, `${t && art2 === 'sag' ? `<div class="bg-du">${esc(t)}</div>` : ''}${sagt(g, art2 === 'sag' && t ? fmt(eins(DANKE[g.a])) : 'Das ist auch schön. Gedanken dürfen auch nur bei dir bleiben.')}<div class="bg-reihe">${kn('frage', 'Noch eine', 'gelb')}${kn('menu', 'Zurück')}</div>`);
  }
  function geschListe(g, text) {
    g.view = 'gesch'; const n = Herz.anzahl(), gl = D().kap || {};
    pult(g, `${sagt(g, text || 'Soll ich dir etwas von mir erzählen?')}<div class="bg-liste">${GESCH[g.a].map((k, i) => n >= k.ab ? `<button class="bg-zeile" data-g="kap:${i}"><i>${i + 1}</i><span><b>${k.titel}</b><small>${gl[i] ? 'Schon gelesen' : 'Neu für dich'}</small></span></button>` : `<div class="bg-zeile zu"><i>${SCHLOSS}</i><span><b>Noch geheim</b><small>Kommt nach ${k.ab} schönen Erinnerungen</small></span></div>`).join('')}</div>${zurueckK()}`);
  }
  function seite(g) {
    const k = GESCH[g.a][g.kap], [t, p, w] = k.s[g.seite], letzte = g.seite === k.s.length - 1; setPose(g, p); if (g.a === 'drache') g.wutZiel = w || 0;
    pult(g, `<div class="bg-buch"><small>Kapitel ${g.kap + 1}</small><h3>${k.titel}</h3><p>${fmt(t)}</p><div class="bg-punkte">${k.s.map((_, i) => `<i class="${i === g.seite ? 'an' : ''}"></i>`).join('')}</div></div><div class="bg-reihe">${kn('gesch', 'Zurück')}${kn(letzte ? 'kapende' : 'seite', letzte ? 'Ende' : 'Weiter', 'gelb')}</div>`);
  }
  function abentListe(g, text) {
    g.view = 'abent'; const n = Herz.anzahl(), fertig = D().abent || {}; g.wutZiel = 0;
    pult(g, `${sagt(g, text || 'Wollen wir zusammen etwas erleben? Du entscheidest, was passiert!')}<div class="bg-liste">${ABENT[g.a].map((x, i) => n >= x.ab ? `<button class="bg-zeile ab" data-g="ab:${i}"><i>${ico('abent')}</i><span><b>${x.titel}</b><small>${fertig[i] ? 'Schon erlebt. Nochmal anders?' : 'Neues Abenteuer'}</small></span></button>` : `<div class="bg-zeile zu"><i>${SCHLOSS}</i><span><b>Noch geheim</b><small>Kommt nach ${x.ab} schönen Erinnerungen</small></span></div>`).join('')}</div>${zurueckK()}`);
  }
  function knoten(g, id) {
    const A = ABENT[g.a][g.ab], N = A.k[id]; if (!N) return abentListe(g); const [t, p, w, wut] = N; setPose(g, p); if (g.a === 'drache') g.wutZiel = wut ?? (p === 'wuetend' ? .7 : 0);
    if (!w) { const d = D(); (d.abent ||= {})[g.ab] = 1; speichern(); g.erlebt.push('abent'); Snd.gut(2); }
    pult(g, `<div class="bg-buch ab"><small>Abenteuer</small><h3>${A.titel}</h3><p>${fmt(t)}</p></div>${w ? `<div class="bg-wahl">${w.map(([x, z]) => `<button class="bg-ant" data-g="abw:${z}">${esc(x)}</button>`).join('')}</div>` : `<p class="bg-ende">Ende. Schön, dass du dabei warst!</p><div class="bg-reihe">${kn('ab:' + g.ab, 'Nochmal')}${kn('abent', 'Weiter', 'gelb')}</div>`}`);
  }
  function kunst(g, text) {
    g.view = 'kunst'; const n = Herz.anzahl(), s = stufe(), sn = STUFEN[g.a];
    const kachel = (x, t, frei, hint) => frei ? `<button class="bg-trick" data-g="sp:${x}"><b>${t}</b></button>` : `<div class="bg-trick zu">${SCHLOSS}<b>${t}</b><small>${hint}</small></div>`;
    pult(g, `${sagt(g, text || 'Was soll ich dir zeigen?')}<h4 class="bg-h">Kunststücke</h4><div class="bg-gitter">${KUNST.map(([x, t, ab]) => kachel(x, t, n >= ab, `ab ${ab} Erinnerungen`)).join('')}</div><h4 class="bg-h">Neue Fähigkeiten</h4><div class="bg-gitter">${FAEHIG[g.a].map(([x, t, ab]) => kachel(x, t, s >= ab, `ab „${sn[ab][0]}“`)).join('')}</div>${zurueckK()}`);
  }
  function zieh(g, text) {
    g.view = 'zieh'; const d = D(), z = d.zeug ||= {}, hab = d.hab ||= {}, n = Herz.anzahl();
    pult(g, `${sagt(g, text || 'Was soll ich anziehen? Ich bin schon ganz gespannt!')}<p class="bg-geld">${MUENZE}${eur(S.geld)}</p><div class="bg-gitter waren">${Object.keys(ZEUG).map(id => { const Z = ZEUG[id], an = z[Z.slot] === id, frei = Z.preis ? hab[id] : n >= Z.ab; const img = World.foto(`bg-z-${id}-${g.a}`, () => { const q = zeugTeil(id, g.a); q.rotation.y = -.35; return q; }, { px: 160, dx: .15, dy: .3 }); return `<button class="bg-ware${an ? ' an' : ''}${frei ? '' : ' zu'}${Z.preis ? ' kauf' : ''}" data-g="z:${id}"><img alt="" src="${img}"><b>${zname(id, g.a)}</b><small>${an ? 'Trägt er gerade' : frei ? 'Anziehen' : Z.preis ? `${MUENZE}${eur(Z.preis)}` : `ab ${Z.ab} Erinnerungen`}</small></button>`; }).join('')}</div>${zurueckK()}`);
  }
  function ziehTipp(g, id) {
    const d = D(), Z = ZEUG[id], z = d.zeug ||= {}, hab = d.hab ||= {}; if (!Z) return;
    const frei = Z.preis ? hab[id] : Herz.anzahl() >= Z.ab;
    if (!frei && !Z.preis) return toast(`Das kommt nach ${Z.ab} schönen Erinnerungen.`);
    if (!frei) return pult(g, `${sagt(g, `${zname(id, g.a)}? Oh, die ist schön! Sie kostet ${eur(Z.preis)}. Du hast ${eur(S.geld)}.`)}<div class="bg-reihe">${kn('menu:zieh', 'Lieber nicht')}${kn('kauf:' + id, S.geld >= Z.preis ? 'Kaufen' : 'Zu wenig Geld', S.geld >= Z.preis ? 'gruen' : 'hell')}</div>`);
    if (z[Z.slot] === id) delete z[Z.slot]; else z[Z.slot] = id; speichern(); g.fig.userData.anziehen(z); g.erlebt.push('zieh'); setPose(g, z[Z.slot] === id ? 'drehen' : '', 1.6); Snd.klack();
    zieh(g, z[Z.slot] === id ? eins(['Steht mir das? Ich finde schon!', 'Oh, wie schön! Danke!', 'Ich fühle mich ganz besonders.']) : 'Wieder ausgezogen. Auch gut!');
  }
  function kaufen(g, id) {
    const d = D(), Z = ZEUG[id]; if (!Z?.preis) return; if (S.geld < Z.preis) return toast('Dafür reicht dein Geld noch nicht. Spiel etwas, dann klappt es bestimmt.');
    S.geld -= Z.preis; (d.hab ||= {})[id] = 1; (d.zeug ||= {})[Z.slot] = id; speichern(); Snd.kauf(); g.fig.userData.anziehen(d.zeug); setPose(g, 'jubel', 2.5); g.erlebt.push('zieh'); zieh(g, 'Danke! Die passt perfekt. Ich trag sie ganz stolz.');
  }
  function ortView(g, text) {
    g.view = 'ort'; const o = ortDaten(), n = Herz.anzahl();
    pult(g, `${sagt(g, text || 'Das ist mein Schlafplatz. Hier ruhe ich mich aus, wenn mir alles zu viel ist. Hilfst du mir beim Einrichten?')}<h4 class="bg-h">Bett</h4><div class="bg-chips">${Object.keys(BETT).map(k => `<button class="bg-chip${o.bett === k ? ' an' : ''}" data-g="bett:${k}">${BETT[k][g.a === 'loewe' ? 0 : 1]}</button>`).join('')}</div><h4 class="bg-h">Kissen</h4><div class="bg-farben">${KISSEN.map((c, i) => `<button class="bg-farbe${o.kissen === i ? ' an' : ''}" data-g="kis:${i}" style="--f:${c}" aria-label="Kissenfarbe ${i + 1}"></button>`).join('')}</div><h4 class="bg-h">Wand</h4><div class="bg-farben">${WAND.map(([c], i) => `<button class="bg-farbe wand${o.wand === i ? ' an' : ''}" data-g="wand:${i}" style="--f:${c}" aria-label="Wandfarbe ${i + 1}"></button>`).join('')}</div><h4 class="bg-h">Deko</h4><div class="bg-chips">${DEKO.map(([k, t, ab]) => n >= ab ? `<button class="bg-chip${o.deko?.[k] ? ' an' : ''}" data-g="deko:${k}">${t}</button>` : `<span class="bg-chip zu">${SCHLOSS}${t} <small>ab ${ab}</small></span>`).join('')}</div>${kn('schlaf', g.schlaeft ? 'Aufwecken' : `${esc(g.name)} schlafen legen`, 'gelb breit')}${zurueckK()}`);
  }
  function ortTipp(g, k, v) {
    const o = ortDaten(); if (k === 'bett') o.bett = v; else if (k === 'kis') o.kissen = +v; else if (k === 'wand') o.wand = +v; else if (k === 'deko') { o.deko ||= {}; o.deko[v] = o.deko[v] ? 0 : 1; }
    speichern(); baueOrt(g); g.erlebt.push('ort'); Snd.klack(); if (g.schlaeft) g.fig.position.y = BETTY[o.bett] || .05; else setPose(g, 'jubel', 1.2);
    ortView(g, eins(['Oh, wie gemütlich!', 'So schön! Danke!', 'Das gefällt mir richtig gut.', 'Hier fühle ich mich wohl.']));
  }
  function schlaf(g) {
    if (g.schlaeft) { setPose(g, 'jubel', 2); return ortView(g, 'Hmm? Oh, hallo! Ich hab von dir geträumt.'); }
    const o = ortDaten(); g.schlaeft = true; g.weg = { x: BX, z: BZ + .02, y: BETTY[o.bett] || .05, ry: .15, dann: 'schlafen' }; g.wutZiel = 0; ortView(g, 'Ich kuschel mich ein bisschen ein. Weck mich, wann du willst.');
  }
  function album(g) {
    umziehen(); g.view = 'album'; const P = privat(), E = (Herz.daten('_').erinnerungen || []).slice().reverse(), still = e => e.id === 'begleiter' && Object.values(NEUTRAL).includes(e.text) ? P.find(p => Math.abs(p.t - e.t) < 3000) : null, z = g.albumN || 12, FA = ['#fff2c2', '#ffe0ea', '#dff0ff', '#e2f7e0', '#efe4ff'];
    const datum = t => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }), was = id => id === 'begleiter' ? 'Mit ' + g.name : (HERZ.find(h => h.id === id)?.name || 'Schöner Moment');
    pult(g, `${sagt(g, E.length ? `Das sind unsere gemeinsamen Erinnerungen. Ich mag jede einzelne.` : 'Hier sammeln wir unsere schönen Momente. Jedes Mal, wenn du im Herz-Bereich etwas ausprobierst, kommt eine Erinnerung dazu.')}${E.length ? `<div class="bg-album">${E.slice(0, z).map((e, i) => `<div class="bg-karte" style="--f:${FA[i % 5]};--r:${((i * 7) % 5 - 2) * .8}deg"><small>${datum(e.t)}</small><p>${esc(e.text || '')}</p>${(p => p ? `<q class="bg-priv">${esc(p.x)}</q>` : '')(still(e))}<em>${esc(was(e.id))}</em></div>`).join('')}</div>${E.length > z ? kn('mehr', 'Mehr anzeigen', 'hell breit') : ''}` : ''}${zurueckK()}`);
  }
  function brief(g) {
    g.view = 'brief'; const s = stufe(), SN = STUFEN[g.a];
    pult(g, `<div class="bg-brief"><img alt="" src="${ganz(S.wer, 'mutig')}"><div><small>${g.a === 'loewe' ? 'Kleiner Löwe' : 'Kleiner Feuerdrache'}</small><h3>${esc(g.name)}</h3><p>Freund von ${esc(S.name || '')}</p></div></div><dl class="bg-dl">${STECK[g.a].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><h4 class="bg-h">So wächst ${esc(g.name)}</h4><div class="bg-stufen">${SN.map(([t], i) => `<span class="${i <= s ? 'an' : ''}${i === s ? ' bg-jetzt' : ''}"><i></i>${t}</span>`).join('')}</div><p class="bg-leise">${esc(g.name)} ${SN[s][1]}. Mit jeder schönen Erinnerung wächst er weiter. Er wird nie wieder kleiner.</p><div class="bg-reihe">${kn('umbenennen', 'Namen ändern')}${kn('menu', 'Zurück', 'gelb')}</div>`);
  }

  // ---------- Das Begleiter-Zuhause als Herz-Spiel ----------
  Herz.neu({ id: 'begleiter', name: 'Mein Begleiter', kurz: 'Dein kleiner Freund wartet auf dich.', fuer: 'beide', feld: 'gemeinsam', bild: () => ganz(S.wer) });
  Spiel.neu('begleiter', {
    schatten: 3, tipp: () => '',
    blick: g => { const b = Spiel.host.clientWidth, h = Spiel.host.clientHeight; return h < 560 && b > h ? { von: [0, .2, 1], auf: [.75, .5, 0], w: 3.6, h: 1.35, oben: .2, unten: .04 } : { von: [0, .17, 1], auf: [-.2, .48, 0], w: 2.2, h: 1.32, oben: .13, unten: .5 }; },
    start(g) {
      umziehen(); const d = D(), alt = d.besuch; g.a = art(S.wer); g.erlebt = []; g.pose = ''; g.poseBis = 0; g.wut = g.wutZiel = 0; g.heim = [.28, .3]; g.name = name(S.wer);
      g.ort = new T.Group(); g.root.add(g.ort); baueOrt(g);
      g.fig = figur(S.wer); g.fig.position.set(g.heim[0], 0, g.heim[1]); g.fig.rotation.y = -.25; g.root.add(g.fig);
      $('gname').textContent = d.name ? `${gen(d.name)} Zuhause` : 'Mein Begleiter'; d.besuch = Date.now(); stufe(); speichern();
      if (!d.name) nameView(g, true); else hallo(g, alt);
    },
    step(g, dt) {
      const f = g.fig, u = f.userData;
      if (g.weg) { const w = g.weg, dx = w.x - f.position.x, dz = w.z - f.position.z, l = Math.hypot(dx, dz); if (l < .025) { f.position.set(w.x, w.y || 0, w.z); f.rotation.y = w.ry ?? -.25; g.weg = null; g.pose = w.dann || ''; } else { const v = Math.min(l, dt * .6); f.position.x += dx / l * v; f.position.z += dz / l * v; f.position.y = 0; let d2 = Math.atan2(dx, dz) - f.rotation.y; d2 = Math.atan2(Math.sin(d2), Math.cos(d2)); f.rotation.y += d2 * Math.min(1, dt * 8); } }
      if (g.poseBis && g.t > g.poseBis && !g.weg) { g.pose = g.schlaeft ? 'schlafen' : ''; g.poseBis = 0; }
      g.wut += (g.wutZiel - g.wut) * Math.min(1, dt * 1.6); u.wut(g.wut);
      u.pose(g.weg ? 'laufen' : g.pose, g.t); if (g.mobile) g.mobile.rotation.y += dt * .35;
    },
    down(g, p) {
      if (!Spiel.triff(p, [g.fig])) return; const pos = g.fig.position.clone().add(Spiel.v3(0, 1.02, 0));
      if (g.schlaeft) { setPose(g, 'jubel', 2); Spiel.wort('Hmm? Hallo!', pos); return; }
      if (g.weg) return; setPose(g, eins(['jubel', 'winken', 'huepfen', 'tanzen']), 2); Snd.klack(); Spiel.wort(eins(['Hihi!', 'Das kitzelt!', 'Hallo!', g.a === 'loewe' ? 'Schnurr …' : 'Kicher!']), pos);
    },
    knopf(g, x) {
      const i = x.indexOf(':'), c = i < 0 ? x : x.slice(0, i), v = i < 0 ? '' : x.slice(i + 1);
      if (c === 'menu') { g.wutZiel = 0; if (v === 'zieh') return zieh(g); return menue(g, eins(['Was machen wir jetzt?', 'Ich bin bereit!', 'Schön, dass du noch da bist.'])); }
      if (c === 'nv') { const e = $('bg-name'); if (e) e.value = v; return; }
      if (c === 'nameok') { const t = ($('bg-name')?.value || '').trim().replace(/\s+/g, ' ').slice(0, 14); if (!t) return toast('Tipp einen Namen an oder schreib einen hin.'); const neu = !D().name; D().name = t; g.name = t; speichern(); $('gname').textContent = `${gen(t)} Zuhause`; setPose(g, 'jubel', 3.5); Snd.fanfare(); if (neu) konfetti(30); return menue(g, g.a === 'loewe' ? `${esc(t)}! Das ist ein wunderschöner Name. Danke! Ich … ich mag ihn sehr.` : `${esc(t)}! JA! Der beste Name der Welt! Ich puste vor Freude … Seifenblasen!`); }
      if (c === 'namespaet') return menue(g, 'Okay! Dann bin ich erst mal der ' + esc(g.name) + '. Du kannst mir später einen Namen geben.');
      if (c === 'umbenennen') return nameView(g, false);
      if (c === 'rede') return rede(g);
      if (c === 'ant') return antwort(g, +v);
      if (c === 'frage') return frage(g);
      if (c === 'fa') return frageAntwort(g, v);
      if (c === 'gesch') { g.wutZiel = 0; return geschListe(g); }
      if (c === 'kap') { g.kap = +v; g.seite = 0; return seite(g); }
      if (c === 'seite') { g.seite++; return seite(g); }
      if (c === 'kapende') { const d = D(); (d.kap ||= {})[g.kap] = 1; speichern(); g.erlebt.push('gesch'); g.wutZiel = 0; setPose(g, 'verbeugen', 2.5); return geschListe(g, 'Das war meine Geschichte. Danke fürs Zuhören!'); }
      if (c === 'abent') return abentListe(g);
      if (c === 'ab') { g.ab = +v; return knoten(g, 'start'); }
      if (c === 'abw') return knoten(g, v);
      if (c === 'kunst') return kunst(g);
      if (c === 'sp') { const f = FAEHIG[g.a].find(q => q[0] === v); g.erlebt.push('kunst'); setPose(g, v, v === 'purzelbaum' ? 3.2 : 4.5); if (g.a === 'drache') g.wutZiel = 0; return kunst(g, f ? f[3] : eins(['Tadaa!', 'Schau mal!', 'Hihi, das kann ich!'])); }
      if (c === 'zieh') return zieh(g);
      if (c === 'z') return ziehTipp(g, v);
      if (c === 'kauf') return kaufen(g, v);
      if (c === 'ort') return ortView(g);
      if (c === 'bett' || c === 'kis' || c === 'wand' || c === 'deko') return ortTipp(g, c, v);
      if (c === 'schlaf') return schlaf(g);
      if (c === 'album') { g.albumN = 12; return album(g); }
      if (c === 'mehr') { g.albumN = (g.albumN || 12) + 12; return album(g); }
      if (c === 'brief') return brief(g);
      if (c === 'tschuess') { if (g.erlebt.some(k => ZAEHLT.includes(k))) { g.fakt = zusammen(g); setPose(g, 'winken', 3); Spiel.ende(1, 'Bis bald!'); } else { Spiel.aus(); zurueck(); toast(`${g.name} winkt dir nach.`); } }
    },
    ende(g) { if (!g.aus && g.erlebt?.some(k => ZAEHLT.includes(k))) { Herz.erinnere('begleiter', zusammen(g)); nachUebung('begleiter'); } },
  });

  // ---------- Neuigkeiten erst zeigen, wenn die Karte zu ist ----------
  function nachZu(fn) {
    const m = $('modal'); if (!m || m.hidden) return void setTimeout(fn, 350);
    const ob = new MutationObserver(() => { if (!m.hidden) return; ob.disconnect(); setTimeout(fn, 350); }); ob.observe(m, { attributes: true, attributeFilter: ['hidden'] });
  }

  // ---------- Nach jeder Herz-Übung: still mitwachsen, Neues kurz zeigen ----------
  function nachUebung() {
    try {
      if (!window.S || !S.wer) return; umziehen(); const d = D(), n = Herz.anzahl(), a = art(S.wer), vorher = d.gesehen ?? n - 1, alt = d.sz ?? STUFE_AB.filter(q => vorher >= q).length - 1, s = stufe(); d.gesehen = n; d.sz = s; d.uebungen = (d.uebungen || 0) + 1; speichern();
      const nm = name(S.wer); let t = '';
      if (s > alt) t = `${nm} ist gewachsen: ${STUFEN[a][s][0]}!`;
      else { const k = KUNST.find(q => q[2] > vorher && q[2] <= n) || GESCH[a].find(q => q.ab > vorher && q.ab <= n) && ['', 'eine neue Geschichte'] || ABENT[a].find(q => q.ab > vorher && q.ab <= n) && ['', 'ein neues Abenteuer'] || Object.keys(ZEUG).find(id => ZEUG[id].ab > vorher && ZEUG[id].ab <= n) && ['', 'etwas Neues zum Anziehen']; if (k) t = k[0] ? `${nm} kann jetzt: ${k[1]}` : `${nm} hat ${k[1]} für dich.`; }
      if (t) setTimeout(() => toast(t), 900);
    } catch (e) {}
  }

  // ---------- Kleine Momente in der Spielwelt: sparsam, freiwillig, mit „Jetzt nicht“ ----------
  let MO = null;
  function moment(anlass) {
    try {
      if (!window.S || !S.wer || Spiel.g || !MOMTITEL[anlass]) return null; umziehen(); const a = art(S.wer), L = MOM[a][anlass]; if (!L?.length) return null;
      const d = D(), m = d.mom ||= {}, jetzt = Date.now(), h = 36e5;
      if (jetzt - (d.momT || 0) < .75 * h || jetzt - (m[anlass] || 0) < (MOMH[anlass] || 4) * h || Math.random() > (d.name ? .5 : .8)) return null;
      m[anlass] = d.momT = jetzt; speichern();
      const q = Merk.frisch(L.map(x => 'bgm|' + x.t), 1)[0], it = L.find(x => 'bgm|' + x.t === q) || L[0]; Merk.merke('bgm|' + it.t); MO = { anlass, it, a };
      momZeige(); return true;
    } catch (e) { return null; }
  }
  function momZeige() {
    const { anlass, it } = MO, nm = name(S.wer), fr = it.frei, an = it.a || [['Erzählen', ''], ['Nur denken', '']];
    const pose = it.w ? 'wut' : it.p || 'nachdenken';
    blatt(`<div class="bg-mom"><div class="bg-mom-kopf">${bildHtml(S.wer, pose === 'wut' ? 'wut' : pose)}<div><small>${MOMTITEL[anlass]}</small><b>${esc(nm)}</b></div></div><p class="bg-mom-text">„${fmt(it.t)}“</p>${fr ? '<textarea id="bg-mtext" class="bg-text" maxlength="150" rows="2" placeholder="Wenn du magst, schreib es hier hin. Das bleibt bei dir."></textarea>' : ''}<div class="bg-wahl">${an.map((x, i) => `<button class="bg-ant" data-bgm="${i}">${esc(x[0])}</button>`).join('')}</div><button class="knopf hell breit" data-bgm="nicht">Jetzt nicht</button></div>`, 'bg-blatt');
  }
  function momAntwort(v) {
    if (!MO) return zu(); const { it } = MO, nm = name(S.wer), kennt = !!D().name;
    if (v === 'nicht') { MO = null; zu(); return; }
    if (v === 'kennen') { MO = null; zu(); return oeffne(); }
    const x = (it.a || [['Erzählen', ''], ['Nur denken', '']])[+v], t = ($('bg-mtext')?.value || '').trim();
    const rep = x?.[1] || (t && +v === 0 ? eins(DANKE[MO.a]) : 'Das ist auch schön. Gedanken dürfen auch nur bei dir bleiben.');
    /* Freie Texte nur auf diesem Handy (Herz.privat), in der Erinnerung nur ein neutraler Satz */
    if (t) privatMerk(fmt(it.t).replace(/<[^>]+>/g, ''), t);
    Herz.erinnere('begleiter', t ? (MO.anlass === 'abend' ? NEUTRAL.abend : NEUTRAL.mom) : `${nm}: ${rep}`.slice(0, 160)); nachZu(() => nachUebung('begleiter')); Snd.gut(1);
    blatt(`<div class="bg-mom"><div class="bg-mom-kopf">${bildHtml(S.wer, 'jubel')}<div><small>${MOMTITEL[MO.anlass]}</small><b>${esc(nm)}</b></div></div>${x && it.a ? `<div class="bg-du">${esc(x[0])}</div>` : t ? `<div class="bg-du">${esc(t)}</div>` : ''}<p class="bg-mom-text">„${fmt(rep)}“</p>${kennt ? '' : '<button class="knopf gelb breit" data-bgm="kennen">Kennenlernen</button>'}<button class="knopf ${kennt ? 'gruen' : 'hell'} breit" data-a="zu">Weiter</button></div>`, 'bg-blatt');
    MO = kennt ? null : MO;
  }
  $('blatt').addEventListener('click', e => { const b = e.target.closest('[data-bgm]'); if (!b) return; e.preventDefault(); momAntwort(b.dataset.bgm); });

  function oeffne() { zu(); Spiel.start('begleiter'); }
  // Kleine Version fürs 3D-Haus: schläft auf dem eigenen Schlafplatz. Steht bei (0,0,0), etwa 0,9 hoch.
  function imHaus(gruppe, wer) {
    wer = wer || S.wer; const q = new T.Group(), mein = eig(wer), o = mein ? ortDaten() : { bett: 'korb', kissen: 0 }, a = art(wer);
    q.add(bett(o.bett, KISSEN[o.kissen] || KISSEN[0], a)); const f = figur(wer); f.userData.ohneTeilchen(); f.userData.pose('schlafen', 1.3); f.position.y = BETTY[o.bett] || .05; f.rotation.y = .2; q.add(f);
    f.updateMatrixWorld(true); const weg = []; f.traverse(m => { if (!m.visible && m !== f) weg.push(m); }); weg.forEach(m => m.parent?.remove(m));
    const b = K.bake(q); if (gruppe) gruppe.add(b); return b;
  }
  return { figur, name, bildHtml, oeffne, nachUebung, moment, imHaus, portrait, ZEUG };
})();
