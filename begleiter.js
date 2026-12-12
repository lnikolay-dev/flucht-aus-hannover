// Persönlicher Begleiter: Bei beiden Mädchen ist es Tyson, die Französische Bulldogge der Familie (Modell aus tyson.js, immer mit Windel).
// Johanna: Mut. Tyson ist oft schüchtern und traut sich mit jeder schönen Erinnerung mehr. Paulina: Gefühle. Tyson wird manchmal wild und knurrig und lernt, ruhig zu werden.
// Öffentlich: Begleiter.figur, name, bildHtml, oeffne, nachUebung, moment, imHaus. Daten je Spielerin in Herz.daten('begleiter').
// Grundregel: Tyson wird nie traurig wegen Pausen. Nichts geht verloren, alles ist freiwillig.
const Begleiter = (() => {
  const T = THREE, { M, sp, cp, to, put } = K, PI = Math.PI, V = (x, y, z) => new T.Vector3(x, y, z);
  const art = wer => wer === 'paulina' ? 'wut' : 'mut'; // Thema je Kind
  const D = () => Herz.daten('begleiter');
  const eig = wer => !!window.S && wer === S.wer;
  const tag = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const NAME = 'Tyson'; // immer Tyson. Früher vergebene Namen (D().name) bleiben gespeichert, werden aber nicht mehr benutzt.

  // ---------- Entwicklung: Stufen nach schönen Erinnerungen, nie zurück ----------
  const STUFE_AB = [0, 3, 8, 15, 25];
  const STUFEN = {
    mut: [['Kleines Herz', 'traut sich noch wenig zu'], ['Erster Mut', 'hat zum ersten Mal Nein gesagt'], ['Mutige Pfote', 'meldet sich schon manchmal'], ['Starkes Herz', 'sagt seine Meinung'], ['Mutiger Held', 'steht aufrecht und strahlt']],
    wut: [['Kleiner Wirbelwind', 'tobt noch wild herum'], ['Wache Nase', 'merkt, wenn die Wut kommt'], ['Ruhige Pfote', 'kann tief durchatmen'], ['Sanfter Kuschler', 'schüttelt die Wut lieber ab'], ['Weiser Hund', 'kennt seine Gefühle gut']],
  };
  function stufe() { if (!window.S || !S.wer) return 0; const d = D(), n = Herz.anzahl(), s = Math.max(d.stufe || 0, STUFE_AB.filter(a => n >= a).length - 1); d.stufe = s; return s; }

  // ---------- Kunststücke und Fähigkeiten ----------
  const KUNST = [['winken', 'Pfote heben', 0], ['jubel', 'Freudensprung', 0], ['tanzen', 'Tanzen', 2], ['huepfen', 'Hüpfen', 5], ['drehen', 'Im Kreis drehen', 9], ['verbeugen', 'Verbeugen', 14], ['purzelbaum', 'Rolle', 20], ['stolz', 'Stolz-Pose', 28]];
  const FAEHIG = {
    mut: [['bellen', 'Mut-Bellen', 1, 'WUFF! … Huch. War das ich? Das war ja richtig mutig!'], ['mutsprung', 'Mutsprung', 2, 'Hopp! Früher hätte ich mich das nie getraut.'], ['hilfe', 'Pfote geben', 3, 'Kannst du mir bitte helfen? … Siehst du, ich trau mich jetzt.'], ['maennchen', 'Männchen machen', 4, 'Schau, wie groß ich bin, wenn ich mich stark fühle!']],
    wut: [['schnuppern', 'Blumen-Schnuppern', 1, 'Schnupper, schnupper … ganz langsam. Wie an einer Blume riechen. Und langsam wieder auspusten.'], ['atmen', 'Bauchatmen', 2, 'Ein … und aus. Mein Bauch wird ganz warm und ruhig.'], ['schuetteln', 'Wut abschütteln', 3, 'Schüttel, schüttel! Und die Wut fliegt einfach weg.'], ['kuscheln', 'Kuschelkugel', 4, 'Ich roll mich ganz klein zusammen. So gemütlich.']],
  };

  // ---------- Kleine Formen für Anziehsachen und Teilchen ----------
  const GE = {}, kegel = (r, h, n = 16) => GE['k' + r + ',' + h + ',' + n] ||= new T.ConeGeometry(r, h, n), kugel = (r, w = 16, h = 12) => GE['s' + r + ',' + w] ||= new T.SphereGeometry(r, w, h);
  const form2 = (k, pts, depth = .012) => GE[k] ||= (() => { const s = new T.Shape(); pts.forEach((a, i) => i ? s.lineTo(...a) : s.moveTo(...a)); s.closePath(); const e = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: .004, bevelThickness: .004, bevelSegments: 2 }); e.translate(0, 0, -depth / 2); return e; })();
  const stern = (r = .05) => form2('stern' + r, Array.from({ length: 10 }, (_, i) => { const w = PI / 2 + i * PI / 5, q = i % 2 ? r * .45 : r; return [Math.cos(w) * q, Math.sin(w) * q]; }), r * .35);
  const zett = () => form2('zett', [[-.04, .045], [.04, .045], [.04, .028], [-.012, -.028], [.04, -.028], [.04, -.045], [-.04, -.045], [-.04, -.028], [.012, .028], [-.04, .028]], .012);

  // ---------- Kleidung und Accessoires ----------
  const ZEUG = {
    halstuch: { n: 'Halstuch', slot: 'hals', ab: 0 }, schleife: { n: 'Schleife', slot: 'kopf', ab: 0 }, blume: { n: 'Blume', slot: 'kopf', ab: 2 }, brille: { n: 'Brille', slot: 'augen', ab: 4 },
    fliege: { n: 'Fliege', slot: 'hals', preis: 25 }, sonnenbrille: { n: 'Sonnenbrille', slot: 'augen', preis: 30 }, muetze: { n: 'Pudelmütze', slot: 'kopf', preis: 35 }, umhang: { n: 'Sternenumhang', slot: 'ruecken', preis: 60 },
    krone: { n: 'Krone', slot: 'kopf', ab: 12 }, medaille: { n: 'Mutmedaille', nd: 'Ruhestein', slot: 'hals', ab: 20 },
  };
  const zname = (id, a) => a === 'wut' && ZEUG[id].nd || ZEUG[id].n;
  const ZBAU = {
    // Halstuch in Tysons Maßen: ein Stoffring knapp hinter seinem Halsband (gleiche Neigung), vorn hängt der Zipfel flach auf der Brust
    halstuch(a) { const q = new T.Group(), m = M(a === 'mut' ? '#e8483f' : '#2f8fe0', { roughness: .85, art: 'stoff' }); to(q, m, [.41, .036], [0, 1.255, .69], [-.8, 0, 0], [1, 1, 1.6]); const zp = new T.Group(); zp.position.set(0, 1.0, 1.075); zp.rotation.x = .3; q.add(zp); put(zp, kegel(.17, .3, 3), m, [0, -.15, 0], [PI, 0, 0], [1, 1, .25]); for (const [x, y] of [[-.065, -.045], [.065, -.045], [0, -.11], [0, -.19]]) sp(zp, M('#ffffff', { roughness: .8 }), .015, [x, y, .027], [1, 1, .5]); return q; },
    schleife(a) { const q = new T.Group(), m = M(a === 'mut' ? '#ff5fa2' : '#9b6cff', { roughness: .5 }); put(q, kegel(.045, .085, 14), m, [-.042, 0, 0], [0, 0, -PI / 2], [1, 1, .5]); put(q, kegel(.045, .085, 14), m, [.042, 0, 0], [0, 0, PI / 2], [1, 1, .5]); sp(q, m, .024, [0, 0, .005]); return q; },
    blume() { const q = new T.Group(); for (let i = 0; i < 6; i++) { const w = i / 6 * PI * 2; sp(q, M(i % 2 ? '#ffffff' : '#ffd0e4', { roughness: .6 }), .026, [Math.cos(w) * .032, Math.sin(w) * .032, 0], [1, 1, .45]); } sp(q, M('#ffc928', { roughness: .5 }), .02, [0, 0, .01]); return q; },
    brille(a, dunkel) { const q = new T.Group(), m = M(dunkel ? '#1f2433' : a === 'mut' ? '#e2475a' : '#3b4cc0', { roughness: .3, metalness: .2 }); for (const s of [-1, 1]) { to(q, m, [.052, .008], [s * .095, 0, s * -.012], [0, s * .32, 0]); if (dunkel) K.cy(q, M('#1a2030', { roughness: .1, metalness: .5 }), [.05, .05, .006, 24], [s * .095, 0, s * -.012], [PI / 2, 0, s * .32]); } cp(q, m, [.007, .03], [0, .01, .008], [0, 0, PI / 2]); return q; },
    sonnenbrille(a) { return ZBAU.brille(a, 1); },
    fliege() { const q = ZBAU.schleife('wut'); q.traverse(m => { if (m.isMesh) m.material = M('#3a63d8', { roughness: .45 }); }); q.scale.setScalar(.85); return q; },
    muetze(a) { const q = new T.Group(), m = M(a === 'mut' ? '#4b8fe2' : '#8a5be0', { roughness: .9, art: 'stoff' }), w = M('#ffffff', { roughness: .95, art: 'fell' }); put(q, GE.mue ||= new T.SphereGeometry(.165, 28, 14, 0, PI * 2, 0, PI / 2), m, [0, 0, 0], [0, 0, 0], [1.08, .95, 1.05]); to(q, w, [.172, .034], [0, .01, 0], [PI / 2, 0, 0]); sp(q, w, .055, [0, .17, 0]); return q; },
    // Umhang für einen Hund: liegt wie eine kleine Decke über dem Rücken, in Tysons Maßen (an den Schultern weiter, in der Mitte etwas eingesenkt, hinten über der Windel)
    umhang() { const q = new T.Group(), tx = GE.umtx ||= K.tex(256, 256, (c, w, h) => { c.fillStyle = '#5b3fc4'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd95a'; for (let i = 0; i < 26; i++) { const x = (i * 97) % w, y = (i * 61) % h, r = 5 + (i % 3) * 3; c.beginPath(); for (let k = 0; k < 10; k++) { const ww = -PI / 2 + k * PI / 5, rr = k % 2 ? r * .45 : r; c.lineTo(x + Math.cos(ww) * rr, y + Math.sin(ww) * rr); } c.fill(); } }); const m = new T.MeshStandardMaterial({ map: tx, roughness: .8, side: T.DoubleSide }); const u = new T.Mesh(GE.umd ||= (() => { const g = new T.CylinderGeometry(.5, .55, .8, 32, 8, true, -1.2, 2.4), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 - .12 * Math.sin((p.getY(i) + .4) / .8 * PI); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); return g; })(), m); u.castShadow = true; u.rotation.x = -PI / 2; q.add(u); for (const s of [-1, 1]) sp(q, K.GOLD, .032, [s * .375, .4, .38]); return q; },
    krone() { const q = new T.Group(); K.cy(q, K.GOLD, [.085, .078, .055, 24], [0, 0, 0]); for (let i = 0; i < 6; i++) { const w = i / 6 * PI * 2; put(q, kegel(.022, .05, 8), K.GOLD, [Math.sin(w) * .075, .05, Math.cos(w) * .075]); sp(q, K.GOLD, .011, [Math.sin(w) * .075, .078, Math.cos(w) * .075]); } sp(q, M('#e8304a', { roughness: .1, metalness: .3 }), .018, [0, 0, .082], [1, 1, .6]); sp(q, M('#2f7fe8', { roughness: .1, metalness: .3 }), .013, [.055, 0, .062], [1, 1, .6]); sp(q, M('#2f7fe8', { roughness: .1, metalness: .3 }), .013, [-.055, 0, .062], [1, 1, .6]); return q; },
    medaille(a) { const q = new T.Group(), b = M(a === 'mut' ? '#e8483f' : '#2f8fe0', { roughness: .7 }); for (const s of [-1, 1]) cp(q, b, [.012, .09], [s * .045, .06, -.02], [.3, 0, s * .55]); if (a === 'mut') { K.cy(q, K.GOLD, [.045, .045, .012, 26], [0, 0, 0], [PI / 2, 0, 0]); put(q, stern(.03), M('#ffe07a', { roughness: .3, metalness: .6 }), [0, 0, .01]); } else sp(q, M('#38c7b8', { roughness: .08, metalness: .2 }), .04, [0, 0, 0], [1, 1.2, .7]); return q; },
  };
  // Wo die Sachen an Tyson sitzen: [Knochen, Ort, Drehung, Größe]. Ort in Tysons Maßen, x = seitlich, y = hoch, z = nach vorn.
  // 'kopf' hängt am Kopf (geht mit, wenn er den Kopf dreht), 'leib' am Körper.
  const ZWO = {
    halstuch: () => ['leib', [0, 0, 0], [0, 0, 0], 1], fliege: () => ['leib', [0, 1.0, 1.03], [-.6, 0, 0], 2.9], medaille: () => ['leib', [0, .9, 1.06], [-.35, 0, 0], 2.4],
    umhang: () => ['leib', [0, .98, -.1], [0, 0, 0], 1],
    brille: () => ['kopf', [0, .07, .42], [0, 0, 0], 2.25], sonnenbrille: () => ['kopf', [0, .07, .42], [0, 0, 0], 2.25],
    schleife: a => ['kopf', [.17, .44, .1], [0, 0, -.5], 1.6], blume: () => ['kopf', [-.21, .4, .19], [0, -.45, .25], 2.4],
    muetze: () => ['kopf', [0, .44, .18], [.35, 0, 0], 1], krone: () => ['kopf', [0, .47, .19], [.3, 0, 0], 1.6],
  };
  const ZC = {}; const zeugTeil = (id, a) => (ZC[id + a] ||= K.bake(ZBAU[id](a))).clone();

  // ---------- Die Figur: Tyson aus tyson.js, als Begleiter etwa 0,9 hoch und mit Blick nach +z ----------
  const SC = .36, AUGY = .62; // Tyson ist bis zu den Ohrspitzen etwa 2,5 hoch. AUGY: Augenhöhe der fertigen Figur
  const ALIAS = { bruellen: 'bellen', leuchten: 'maennchen', blasen: 'schnuppern', fliegen: 'laufen', kuschelfeuer: 'kuscheln', gehen: 'laufen', rennen: 'laufen', wut: '' };
  const LIDZ = { auf: .62, gross: .85, halb: .12, froh: -.22, zu: -.6 };
  function figur(wer, o = {}) {
    wer = wer || window.S?.wer || 'johanna'; const a = art(wer), mein = eig(wer), gr = o.groesse || 1;
    const st = o.stufe ?? (mein ? stufe() : 2), zeug = o.zeug ?? (mein ? (D().zeug || {}) : {});
    const f = new T.Group(), dreh = new T.Group(); f.add(dreh); dreh.rotation.y = -PI / 2; dreh.scale.setScalar(SC * gr);
    const wf = window.S?.wf || 'blau', ty = Fig.tyson({ windel: wf }); ty.userData.windel(wf, 0); ty.position.x = -.2; dreh.add(ty);
    const { kopf: hk, inn, bein, ohr, sch, lid, zunge } = ty.userData, HK = hk.position.clone(), LID = lid.map(l => l.rotation.x);
    // Stummelschwanz: guckt aus dem Windelloch und wedelt
    const schw = new T.Group(); schw.position.set(-.16, .02, 0); sch.add(schw); sp(schw, GE.fell ||= M('#2e221b', { roughness: .8, art: 'kurzfell' }), .062, [-.04, 0, 0], [1.25, .85, .85]);
    // Wutwolke über dem Kopf (Paulina): kommt mit der Wut und geht mit der Ruhe wieder weg. Bei großer Wut blitzt es kurz.
    const wolke = new T.Group(); wolke.position.set(-.05, .8, 0); hk.add(wolke); wolke.visible = false; const WM = GE.wolke ||= M('#4a4f5c', { roughness: 1 });
    for (const [x, y, z, r] of [[0, 0, 0, .13], [.06, -.03, .12, .1], [-.05, -.03, -.12, .1], [.02, .06, -.04, .11], [-.02, -.05, .2, .075], [.04, .02, -.2, .08]]) sp(wolke, WM, r, [x, y, z]);
    const blitz = put(wolke, form2('blitz', [[.03, .1], [-.05, -.01], [0, -.01], [-.03, -.11], [.06, .02], [.01, .02]], .02), M('#ffd23a', { e: '#ffb000' }), [.03, -.17, 0], [0, PI / 2, 0]);
    // Teilchen: Wutwölkchen, Staub, Bell-Ringe, Zzz, Sterne
    const teile = new T.Group(); f.add(teile); const POOL = {}, acc = { r: 0, d: 0, z: 0, s: 0, ring: 0, sch: 0 };
    const pool = (k, n, mk) => POOL[k] ||= Array.from({ length: n }, () => { const m = mk(); m.visible = false; m.userData.l = 0; m.raycast = () => {}; teile.add(m); return m; });
    const tm = (c, o2 = {}) => new T.MeshStandardMaterial({ color: K.col(c), transparent: true, depthWrite: false, roughness: 1, ...o2 });
    const MK = {
      rauch: () => new T.Mesh(kugel(.045, 12, 8), tm('#8e929e', { opacity: .55 })),
      ring: () => new T.Mesh(GE.ring ||= new T.TorusGeometry(.06, .007, 6, 28), tm('#fff3c4', { emissive: K.col('#ffd060'), emissiveIntensity: .8, opacity: .8 })),
      zz: () => new T.Mesh(zett(), tm('#8fb6ff', { emissive: K.col('#4f7fe0'), emissiveIntensity: .5, opacity: .9 })),
      stern: () => new T.Mesh(stern(.03), tm('#ffe07a', { emissive: K.col('#ffb800'), emissiveIntensity: .9, opacity: 1 })),
    };
    function los(k, n, p, v, l, s0 = 1) { const m = pool(k, n, MK[k]).find(q => !q.visible); if (!m) return null; m.visible = true; m.position.copy(p); m.userData.v = v; m.userData.l = m.userData.L = l; m.userData.s0 = s0; m.userData.k = k; m.scale.setScalar(s0); m.rotation.set(0, 0, 0); return m; }
    function teileSchritt(dt, t) {
      for (const k in POOL) for (const m of POOL[k]) {
        if (!m.visible) continue; const u = m.userData; u.l -= dt; if (u.l <= 0) { m.visible = false; continue; } m.position.addScaledVector(u.v, dt); const q = 1 - u.l / u.L;
        if (k === 'rauch') { m.scale.setScalar(u.s0 * (.5 + q * 1.5)); m.material.opacity = (u.op || .7) * (1 - q) * Math.min(1, q * 6); u.v.multiplyScalar(1 - dt * .8); u.v.y += dt * (u.sink ? -.05 : .12); }
        else if (k === 'ring') { m.scale.setScalar(1 + q * 3.5); m.material.opacity = .8 * (1 - q); }
        else if (k === 'zz') { m.material.opacity = .9 * Math.min(1, u.l); m.rotation.z = Math.sin(t * 2 + u.L) * .3; m.scale.setScalar(u.s0 * (.6 + q * .6)); }
        else if (k === 'stern') { m.rotation.z += dt * 3; m.scale.setScalar(u.s0 * Math.sin(q * PI) * 1.2); }
      }
    }
    const w1 = V(0, 0, 0), w2 = V(0, 0, 0); const lok = (obj, p, out) => { out.set(...p); obj.localToWorld(out); return f.worldToLocal(out); };
    // Kleidung: zwei Halter, in denen z nach vorn zeigt (Tyson selbst schaut nach +x)
    const zk = new T.Group(), zl = new T.Group(); zk.rotation.y = zl.rotation.y = PI / 2; hk.add(zk); inn.add(zl);
    const U = f.userData = { begleiter: a, tyson: ty, kopf: hk, inn, beine: bein, w: 0, st, kopfY: AUGY * gr };
    U.anziehen = z => { for (const g of [zk, zl]) while (g.children.length) g.remove(g.children[0]); for (const slot in z || {}) { const id = z[slot]; if (!ZBAU[id]) continue; const [t, p, r, s] = ZWO[id](a), m = zeugTeil(id, a); m.position.set(...p); m.rotation.set(...r); if (Array.isArray(s)) m.scale.set(...s); else m.scale.setScalar(s); (t === 'kopf' ? zk : zl).add(m); } };
    U.anziehen(zeug);
    U.wut = x => { U.w = klemm(+x || 0, 0, 1); };
    U.ohneTeilchen = () => { f.remove(teile); };
    const scheu = a === 'mut' ? Math.max(0, 2 - st) * .06 : 0; // ganz am Anfang hält Johannas Tyson den Kopf noch etwas gesenkt
    U.pose = (n = '', t = 0) => {
      n = ALIAS[n] ?? n; const dt = U.lt === undefined || t < U.lt || t - U.lt > .5 ? .016 : t - U.lt; U.lt = t;
      // x/y: Körper verschieben, nick: Nase hoch (+) oder runter (-), roll: seitlich rollen, dreh: um sich selbst
      // b: Beine nach vorn (+) oder hinten (-), Reihenfolge vorn rechts, vorn links, hinten rechts, hinten links. sp: Beine seitlich spreizen
      const P = { x: 0, y: 0, z: 0, nick: 0, roll: 0, dreh: 0, kx: 0, ky: 0, kz: 0, kdx: 0, kdy: 0, b: [0, 0, 0, 0], sp: [0, 0, 0, 0], ohr: 0, spreiz: 0, auge: 'auf', zunge: 0, sw: 1, sh: .2, atm: 1, af: 3.4, boese: 0 };
      const B = P.b, S2 = P.sp;
      const kipp = (w, px, py) => { const c = Math.cos(w), s = Math.sin(w); P.nick += w; P.x += px - (px * c - py * s); P.y += py - (px * s + py * c); };
      const sitzen = () => { P.nick = .5; P.x = .12; P.y = -.3; B[0] = B[1] = -.5; B[2] = B[3] = .95; S2[2] = S2[3] = .22; P.kz -= .47; };
      const liegen = () => { P.y = -.62; B[0] = B[1] = 1.3; B[2] = B[3] = -1.3; S2[2] = S2[3] = .12; P.kz -= .12; P.kdy = -.06; };
      const maennchen = () => { kipp(1.12, -.7, .6); P.y -= .55; B[0] = B[1] = -.62; B[2] = B[3] = .02; S2[2] = S2[3] = .25; P.kz -= 1.0; };
      P.kz = Math.sin(t * .7) * .04 - scheu; P.ky = Math.sin(t * .45) * .14; P.kx = Math.sin(t * .9) * .03; P.ohr = scheu * 2;
      switch (n) {
        case 'laufen': { const w = t * 10, s = Math.sin(w); B[0] = B[3] = s * .45; B[1] = B[2] = -s * .45; P.y = Math.abs(Math.cos(w)) * .05; P.roll = s * .03; P.ky = 0; P.kz = Math.sin(w * 2) * .03; P.sw = 2.5; P.ohr = .3; P.zunge = 1; break; }
        case 'jubel': { const h = Math.abs(Math.sin(t * 6)); P.y = h * .38; P.nick = h * .12; B[0] = B[1] = h * .5; B[2] = B[3] = -h * .4; P.auge = 'froh'; P.zunge = 1; P.sw = 3; P.sh = .5; P.ky = 0; P.kz = .08; break; }
        case 'winken': { sitzen(); B[0] = 1.35 + Math.sin(t * 9) * .3; S2[0] = .1; P.kx = .18; P.kz += .1; P.ky = .1; P.auge = 'froh'; P.sw = 2; break; }
        case 'sitzen': sitzen(); break;
        case 'schlafen': liegen(); P.kz = -.2; P.kdy = -.16; P.kx = .1; P.ky = .15; P.auge = 'zu'; P.atm = 4; P.af = 1.3; P.sw = 0; P.sh = -.1; P.ohr = .35; P.spreiz = .25; acc.z += dt / 1.5; break;
        case 'nachdenken': sitzen(); P.kx = .38; P.ky = .22 + Math.sin(t * .8) * .06; P.kz += .14; P.ohr = -.1; P.spreiz = .1; P.sw = .6; break;
        case 'mutig': kipp(.07, -.48, 0); B[2] = B[3] = -.07; B[0] = B[1] = -.07; S2[0] = S2[1] = .08; P.kz = .16; P.ky = 0; P.ohr = -.15; P.sw = 1.8; P.sh = .55; break;
        case 'schuechtern': kipp(-.08, -.48, 0); P.y -= .1; B[0] = B[1] = .12; B[2] = B[3] = .2; P.kz = -.3; P.ky = .45 + Math.sin(t * 1.2) * .12; P.kx = -.12; P.ohr = .75; P.spreiz = .3; P.auge = 'halb'; P.sw = .3; P.sh = -.4; break;
        case 'wuetend': { kipp(-.14, -.48, 0); const w = t * 10; B[0] = .14 + Math.max(0, Math.sin(w)) * .3; B[1] = .14 + Math.max(0, -Math.sin(w)) * .3; B[2] = B[3] = .14; S2[0] = S2[1] = .12; P.kz = -.08; P.ky = 0; P.kx = 0; P.ohr = .45; P.boese = 1; P.sw = 3; P.sh = .3; break; }
        case 'traurig': liegen(); P.kz = -.32; P.kdy = -.12; P.ky = .1; P.ohr = .7; P.spreiz = .45; P.auge = 'halb'; P.sw = .1; P.sh = -.2; break;
        case 'ruhig': sitzen(); P.auge = 'zu'; P.atm = 3; P.af = 1.1; P.sw = .4; P.ky *= .4; break;
        case 'tanzen': { maennchen(); const s = Math.sin(t * 5); P.dreh = Math.sin(t * 2.5) * .45; P.roll = s * .06; P.y += Math.abs(s) * .06; B[0] = -.62 + s * .45; B[1] = -.62 - s * .45; P.kx = s * .15; P.auge = 'froh'; P.zunge = 1; P.sw = 3; break; }
        case 'huepfen': { const h = Math.max(0, Math.sin(t * 6)); P.y = h * .6; B[0] = B[1] = h * .75; B[2] = B[3] = -h * .6; P.nick = h * .1; P.auge = h > .3 ? 'froh' : 'auf'; P.zunge = h > .3 ? 1 : 0; P.sw = 3; P.ky = 0; break; }
        case 'drehen': { P.dreh = t * 6; const s = Math.sin(t * 14); B[0] = B[3] = s * .35; B[1] = B[2] = -s * .35; P.y = .03; P.auge = 'froh'; P.zunge = 1; P.ky = 0; P.sw = 3; break; }
        case 'verbeugen': { const b = (Math.sin(t * 2) + 1) / 2; kipp(-.42 * b, -.48, 0); B[0] = B[1] = 1.6 * b; B[2] = B[3] = .42 * b; P.kz = .28 * b; P.ky = 0; P.auge = b > .6 ? 'froh' : 'auf'; P.sw = 3.5; P.sh = .6; break; }
        case 'purzelbaum': { const p = (t % 1.6) / 1.6, r = p * PI * 2, py = .62; P.y = -.32 + py - py * Math.cos(r) + Math.sin(p * PI) * .1; P.z = -py * Math.sin(r); P.roll = r; B[0] = B[1] = .8; B[2] = B[3] = -.6; P.auge = 'froh'; P.zunge = 1; P.ky = 0; P.sw = 2; break; }
        case 'stolz': kipp(.1, -.48, 0); B[2] = B[3] = -.1; B[1] = -.1; B[0] = 1.1; P.kz = .22; P.ky = -.15; P.ohr = -.15; P.auge = 'auf'; P.sw = 2; P.sh = .6; acc.s += dt * 3; break;
        case 'bellen': { const p = (t % 1.1) / 1.1, r = (p > .08 && p < .3) || (p > .5 && p < .72); kipp(r ? .06 : 0, -.48, 0); B[2] = B[3] = r ? -.06 : 0; P.kz = r ? .3 : -.05; P.ky = 0; P.zunge = r ? 1 : 0; P.ohr = -.2; P.y += r ? .03 : 0; P.sw = 2.5; P.sh = .5; if (r) acc.ring += dt * 5; break; }
        case 'mutsprung': { const p = (t % 1.8) / 1.8, h = p < .55 ? Math.sin(p / .55 * PI) : 0, q = p < .55 ? Math.cos(p / .55 * PI) : 0; P.y = h * 1.05; P.nick = q * .35 * h; B[0] = B[1] = h * 1.1; B[2] = B[3] = -h * .9; P.ky = 0; P.kz = h * .15; P.auge = h > .1 ? 'gross' : 'froh'; P.ohr = h * .5; P.zunge = h > .1 ? 1 : 0; P.sw = 2.5; if (p > .55) { P.sh = .6; P.kz = .15; } break; }
        case 'hilfe': sitzen(); B[0] = 1.05 + Math.sin(t * 3) * .06; P.kx = .22; P.kz += .12; P.ky = .05; P.auge = 'gross'; P.ohr = .15; P.sw = 1.4; break;
        case 'maennchen': maennchen(); P.roll = Math.sin(t * 2.2) * .04; P.auge = 'froh'; P.ky = 0; P.sw = 2.5; acc.s += dt * 2; break;
        case 'schnuppern': P.kz = -.55; P.kdy = -.08; P.kdx = .04; P.ky = Math.sin(t * 1.3) * .45; B[0] = B[1] = .06; P.auge = 'halb'; P.atm = 2; P.af = 1.6; P.sw = .8; P.ohr = .1; break;
        case 'atmen': { sitzen(); const b = Math.sin(t * 1.2); P.auge = 'zu'; P.atm = 7; P.af = 1.2; P.kz += b * .06; P.kdy = b * .015; P.sw = .3; P.ohr = .15; P.spreiz = .1; break; }
        case 'schuetteln': { const p = (t % 2.2) / 2.2, k = p < .6 ? Math.sin(p / .6 * PI) : 0, s = Math.sin(t * 34); P.roll = s * .22 * k; P.kx = -s * .35 * k; P.spreiz = .2 + s * .5 * k; P.ohr = k * .3; P.auge = k > .2 ? 'zu' : 'froh'; P.ky = 0; P.sw = 3; if (k > .3) acc.sch += dt * 14; break; }
        case 'kuscheln': liegen(); P.kz = -.22; P.kdy = -.16; P.ky = .4; P.kx = .2; P.dreh = .35; P.auge = 'froh'; P.atm = 3; P.af = 1.3; P.sw = .5; P.ohr = .3; P.spreiz = .2; break;
        default: break;
      }
      // Wut sichtbar machen (nur bei Paulina): Wutwölkchen über dem Kopf, Ohren angelegt, Stampfen, Zittern. Bei 0 ruhig und zufrieden.
      const w = Math.max(U.w, n === 'wuetend' ? .6 : 0);
      if (w > .05) { P.boese = Math.max(P.boese, Math.min(1, w * 1.3)); P.ohr = Math.max(P.ohr, w * .5); P.sw = Math.max(P.sw, 1 + w * 2); if (w > .45 && !n) { const s = Math.sin(t * 10); B[0] = Math.max(0, s) * .3 * w; B[1] = Math.max(0, -s) * .3 * w; P.kz -= .08; } }
      if (w > .7) P.z += Math.sin(t * 50) * .01 * w;
      wolke.visible = w > .2; if (wolke.visible) { wolke.scale.setScalar(.45 + w * .75); wolke.position.y = .8 + Math.sin(t * 2.2) * .025; blitz.visible = w > .65 && (t % 1.4) < .45; }
      if (w > .06) acc.r += dt * (.6 + w * 3); if (w > .45) acc.d += dt * (w - .4) * 8;
      // Körper
      inn.position.set(P.x, P.y, P.z); inn.rotation.set(P.roll, P.dreh, P.nick); inn.scale.set(1, 1 + Math.sin(t * P.af) * .006 * P.atm, 1);
      hk.position.set(HK.x + P.kdx, HK.y + P.kdy, HK.z); hk.rotation.set(P.kx, P.ky, P.kz);
      bein.forEach((g, i) => g.rotation.set((i % 2 ? 1 : -1) * S2[i], 0, B[i]));
      ohr.forEach((e, i) => e.rotation.set((i ? -1 : 1) * P.spreiz, 0, P.ohr + (t % 5.3 < .15 && i ? .22 : 0)));
      // Gesicht: Lider zeigen die Augen (offen, froh, halb, zu), schräge Lider sehen grimmig aus
      const blink = P.auge === 'auf' && ((t % 3.9) < .12 || ((t + 1.7) % 7.3) < .1);
      lid.forEach((l, i) => { l.visible = true; l.rotation.set(LID[i] + (i ? -1 : 1) * P.boese * .7, 0, blink ? LIDZ.zu : LIDZ[P.auge] ?? LIDZ.auf); });
      zunge.visible = !!P.zunge; zunge.scale.y = 1 + Math.sin(t * 11) * .12;
      schw.rotation.set(0, Math.sin(t * (3 + P.sw * 4)) * .45 * Math.min(1.4, P.sw), -P.sh);
      // Teilchen
      if (!teile.parent) return; f.updateMatrixWorld(true);
      if (acc.r >= 1) { acc.r -= 1; const p = lok(hk, [(Math.random() - .5) * .2, .86, (Math.random() - .5) * .4], V(0, 0, 0)), m = los('rauch', 20, p, V((Math.random() - .5) * .05, .1 + Math.random() * .06, (Math.random() - .5) * .05), 1 + Math.random() * .5, .55 + U.w * .5); if (m) { m.userData.op = .75; m.userData.sink = 0; m.material.color.setRGB(.36 - U.w * .18, .37 - U.w * .18, .44 - U.w * .18); } }
      if (acc.d >= 1) { acc.d -= 1; const i = Math.random() < .5 ? 0 : 1, p = lok(bein[i], [.05, -.84, 0], V(0, 0, 0)), m = los('rauch', 20, p, V((Math.random() - .5) * .25, .06, (Math.random() - .5) * .25), .6, .35); if (m) { m.userData.op = .5; m.userData.sink = 1; m.material.color.setRGB(.78, .68, .55); } }
      if (acc.sch >= 1) { acc.sch -= 1; const p = lok(inn, [(Math.random() - .5) * .8, 1.3, (Math.random() - .5) * .5], V(0, 0, 0)), s = Math.random() < .5 ? -1 : 1, d = lok(inn, [0, 1.3, s * 3], w2).sub(lok(inn, [0, 1.3, 0], w1)).normalize(), m = los('rauch', 20, p, d.multiplyScalar(.45).add(V(0, .12, 0)), .7, .3); if (m) { m.userData.op = .6; m.userData.sink = 0; m.material.color.setRGB(.6, .62, .68); } }
      if (acc.ring >= 1) { acc.ring -= 1; const p = lok(hk, [.55, -.05, 0], V(0, 0, 0)), d = lok(hk, [1.2, -.05, 0], w2).sub(lok(hk, [.55, -.05, 0], w1)).normalize(); const m = los('ring', 4, p, d.clone().multiplyScalar(.5), .9); if (m) m.quaternion.setFromUnitVectors(V(0, 0, 1), d); }
      if (acc.z >= 1) { acc.z -= 1; los('zz', 3, lok(hk, [.1, .55, 0], V(0, 0, 0)), V(.05, .17, 0), 2.2, .8); }
      if (acc.s >= 1) { acc.s -= 1; const w = Math.random() * PI * 2; los('stern', 10, V(Math.cos(w) * .42, .2 + Math.random() * .7, Math.sin(w) * .3 + .05), V(0, .12, 0), 1.2, .8 + Math.random() * .5); }
      teileSchritt(dt, t);
    };
    U.pose('', 0); return f;
  }

  // ---------- Bilder ----------
  const zkey = wer => { const w = window.S?.wf || 'blau'; if (!eig(wer)) return 'x' + w; const z = D().zeug || {}; return Object.keys(z).sort().map(k => z[k]).join('.') + stufe() + w; };
  function portrait(wer, pose = '', px = 260) {
    wer = wer || S.wer; return World.foto(`bu-${wer}-${pose}-${zkey(wer)}`, () => { const f = figur(wer); if (pose === 'wut') { f.userData.wut(.6); for (let i = 0; i < 26; i++) f.userData.pose('', 1 + i * .03); } else f.userData.pose(pose, 1.3); f.updateMatrixWorld(true); const k = f.userData.kopf.localToWorld(V(.12, .2, 0)); f.position.set(-k.x, PY - k.y, -k.z); return f; }, { kopf: PY, r: .34, dx: .1, dy: .04, px });
  }
  const ganz = (wer, pose = 'winken') => World.foto(`bu-ganz-${wer}-${pose}-${zkey(wer)}`, () => { const f = figur(wer); f.rotation.y = -.45; f.userData.pose(pose, 1.15); return f; }, { px: 320, dx: .1, dy: .1 });
  const PY = .7; // Portrait: Kopf immer in die Bildmitte, egal ob Tyson sitzt, liegt oder hüpft
  const gen = n => /[sßxz]$/i.test(n) ? n + '’' : n + 's';
  const name = () => NAME;
  const bildHtml = (wer, pose = '') => `<img class="pf bg-port bg-${art(wer || S.wer)}" alt="" src="${portrait(wer || S.wer, pose)}">`;

  // ---------- Inhalte ----------
  const GESPR = {
    mut: [
      { s: 'Ich hab heute beim Malen über den Rand gemalt. Mit der Pfote. Entschuldigung … ich weiß gar nicht, bei wem ich mich entschuldige.', p: 'schuechtern', a: [['Du musst dich nicht entschuldigen. Fehler sind okay.', 'Wirklich? Dann male ich einfach weiter. Und du darfst auch über den Rand malen.', 'jubel'], ['Zeig mal! Vielleicht wird daraus etwas Neues.', 'Aus dem Pfotenabdruck wird … ein Regenbogen! Das hätte ich allein nicht gesehen.', 'jubel'], ['Mir passiert das auch manchmal.', 'Echt? Dann sind wir zwei. Das macht es viel leichter.', 'ruhig']] },
      { s: 'Die anderen Hunde wollten Stöckchen holen spielen. Ich wollte lieber Verstecken. Ich hab nichts gesagt.', p: 'schuechtern', a: [['Du darfst sagen, was du möchtest.', 'Ich darf das sagen? Okay. Morgen sag ich: Ich möchte Verstecken spielen!', 'mutig'], ['Vielleicht könnt ihr euch abwechseln.', 'Erst Stöckchen, dann Verstecken. Das ist fair. Und ich muss nicht immer nachgeben.', 'jubel'], ['Was hättest du gern gesagt?', 'Ich hätte gern gesagt: Ich spiele lieber Verstecken. Hui, das war gar nicht so schwer.', 'mutig']] },
      { s: 'Ich trau mich nicht, über den Bach zu springen. Was, wenn ich reinfalle?', p: 'schuechtern', a: [['Dann wirst du nass, und wir lachen zusammen.', 'Haha, nasse Pfoten sind gar nicht so schlimm. Ich versuch es!', 'huepfen'], ['Wir suchen eine schmale Stelle.', 'Gute Idee! Ich muss ja nicht gleich den größten Sprung machen.', 'mutig'], ['Du musst nicht springen, wenn du nicht willst.', 'Danke. Heute schaue ich nur. Vielleicht morgen. Das darf ich selbst entscheiden.', 'ruhig']] },
      { s: 'In der Hundeschule weiß ich die Antwort oft. Aber ich melde mich nicht. Was, wenn sie falsch ist?', p: 'nachdenken', a: [['Falsche Antworten gehören zum Lernen.', 'Dann ist eine falsche Antwort ja auch ein Stück Lernen. Ich heb mal die Pfote!', 'mutig'], ['Du kannst sie erst mal leise mir sagen.', 'Okay: Die Antwort ist sieben! … Stimmt! Siehst du, ich weiß ganz viel.', 'jubel'], ['Deine Meinung ist wichtig.', 'Meine Meinung ist wichtig? Das sag ich mir jetzt jeden Morgen.', 'mutig']] },
      { s: 'Mein Turm ist umgefallen. Ich bräuchte Hilfe, aber ich will niemanden stören.', p: 'traurig', a: [['Fragen stört nicht. Ich helfe dir gern!', 'Du hilfst mir? Einfach so? Danke! Zusammen geht es viel schneller.', 'jubel'], ['Um Hilfe bitten ist mutig.', 'Dann bin ich jetzt mutig: Kannst du mir bitte helfen? … Ich hab es gesagt!', 'hilfe'], ['Wen könntest du fragen?', 'Dich. Und Mama. Und die Eule von nebenan. Ich habe ja ganz viele!', 'ruhig']] },
      { s: 'Alle sollen mich mögen. Deshalb sag ich immer Ja. Auch wenn ich Nein meine.', p: 'schuechtern', a: [['Man kann freundlich Nein sagen.', 'Nein, danke. … Ich hab es geübt! Und du magst mich trotzdem? Wie schön.', 'mutig'], ['Echte Freunde mögen dich auch mit Nein.', 'Dann muss ich nicht immer Ja sagen, damit mich jemand lieb hat. Puh, das ist leichter.', 'ruhig'], ['Was möchtest du denn wirklich?', 'Ich möchte manchmal einfach in meinem Körbchen liegen und schnarchen. Das darf ich auch.', 'ruhig']] },
      { s: 'Ich habe mein Leckerli fallen lassen. Tut mir leid, tut mir leid, tut mir leid!', p: 'traurig', a: [['Einmal reicht. Und eigentlich musst du gar nicht.', 'Oh. Ein Leckerli ist runtergefallen, mehr nicht. Ich heb es auf. Schwupp, gegessen. Fertig!', 'jubel'], ['Das war ein Versehen. Alles gut.', 'Ein Versehen ist kein Weltuntergang. Das merke ich mir.', 'ruhig'], ['Hier, ich hab noch eins für dich.', 'Noch ein Leckerli? Du bist eine richtig gute Freundin.', 'jubel']] },
      { s: 'Heute hab ich etwas gut gemacht. Darf man das laut sagen?', p: 'nachdenken', a: [['Ja! Sag es ganz laut!', 'WUFF! ICH HABE HEUTE GANZ ALLEIN MEIN KÖRBCHEN AUFGERÄUMT! … Das fühlt sich toll an.', 'bellen'], ['Ich bin stolz auf dich.', 'Und ich bin auch ein bisschen stolz auf mich. Und auf dich!', 'stolz'], ['Erzähl mir alles!', 'Ich hab alle Spielsachen in den Korb getragen. Mit dem Maul! Danke, dass du zuhörst.', 'jubel']] },
      { s: 'Die Katze von nebenan hat schlechte Laune. Bestimmt bin ich schuld.', p: 'traurig', a: [['Nicht jede schlechte Laune hat mit dir zu tun.', 'Vielleicht ist sie einfach müde. Ich muss das nicht reparieren.', 'ruhig'], ['Du kannst sie fragen, ob alles okay ist.', 'Ich frag einfach. Und wenn sie Ruhe will, ist das auch okay.', 'mutig'], ['Du darfst trotzdem gute Laune haben.', 'Ich darf fröhlich sein, auch wenn jemand anders grummelig ist? Wie schön.', 'jubel']] },
      { s: 'Ich möchte beim Theater mitspielen. Aber nur als Baum. Da muss ich nichts sagen.', p: 'schuechtern', a: [['Du kannst auch den Wachhund spielen!', 'Den Wachhund? Wuff! … Huch, das war laut. Und gut!', 'bellen'], ['Ein Baum ist auch wichtig. Du entscheidest.', 'Danke. Vielleicht bin ich dieses Jahr Baum und nächstes Jahr König.', 'ruhig'], ['Probier mal einen kleinen Satz.', 'Ein Satz ist nicht viel. Den schaffe ich!', 'mutig']] },
      { s: 'Darf ich dich etwas fragen? Ach nein, ist nicht so wichtig.', p: 'schuechtern', a: [['Deine Fragen sind wichtig. Frag ruhig!', 'Okay … Hast du Lust, mit mir zu kuscheln? … Ja? Juhu!', 'jubel'], ['Ich hör dir zu.', 'Ich wollte wissen, was dein Lieblingsessen ist. Meins ist Leberwurst.', 'ruhig'], ['Du störst mich nie.', 'Das ist das Schönste, was ich heute gehört habe.', 'jubel']] },
      { s: 'Ich hab mich heute etwas getraut. Ganz klein nur.', p: 'nachdenken', a: [['Kleine Mutschritte zählen auch!', 'Dann hab ich heute einen ganzen Schritt gemacht. Ich bin am Staubsauger vorbeigelaufen. Ganz allein!', 'stolz'], ['Was denn? Erzähl!', 'Ich hab gesagt, dass ich lieber den blauen Ball mag. Einfach so. Und keiner war böse.', 'jubel'], ['Das ist gar nicht klein.', 'Stimmt. Für mich war es riesig. Danke, dass du das siehst.', 'mutig']] },
    ],
    wut: [
      { s: 'GRRR! Mein Turm ist schon wieder umgefallen! Ich kann das einfach NICHT!', p: 'wuetend', w: .85, a: [['Komm, wir atmen erst einmal tief.', 'Ein … und aus. … Die Wutwolke wird kleiner. Jetzt kann ich wieder denken.', 'atmen'], ['Du darfst wütend sein. Das ist okay.', 'Echt? Ich bin nicht böse, nur weil ich wütend bin? … Dann wird es gleich leichter.', 'ruhig'], ['Willst du eine kleine Pause machen?', 'Ja. Ich leg mich kurz in mein Körbchen. Dann baue ich weiter.', 'ruhig']] },
      { s: 'Warten ist sooo langweilig! Wann gibt es endlich Abendessen?', p: 'wuetend', w: .45, a: [['Wir zählen zusammen bis zehn.', 'Eins, zwei, drei … zehn! Hey, das hat die Zeit schneller gemacht.', 'ruhig'], ['Lass uns solange etwas spielen.', 'Ich spiele Hunde-Pantomime. Rate mal: Was bin ich? Ein Staubsauger! Brrrrrm!', 'tanzen'], ['Ich warte auch. Zusammen ist es leichter.', 'Zusammen warten ist fast gemütlich. Fast!', 'jubel']] },
      { s: 'Ich hab meinen Lieblingsnapf umgeworfen. Jetzt hat er einen Sprung. Ich bin so ein Dummi!', p: 'traurig', w: .4, a: [['Du bist kein Dummi. Das war ein Fehler.', 'Ein Fehler. Nicht ich bin der Fehler. Das ist ein großer Unterschied!', 'ruhig'], ['Wir kleben ihn zusammen.', 'Mit Goldkleber! Dann ist es ein Glitzernapf. Noch schöner!', 'jubel'], ['Ich hab dich trotzdem lieb.', 'Auch wenn ich was kaputt mache? … Danke. Das wärmt mehr als meine Kuscheldecke.', 'ruhig']] },
      { s: 'In mir drin brodelt es. Aber ich weiß nicht, wie das heißt.', p: 'nachdenken', w: .35, a: [['Ist es Wut? Traurigkeit? Oder Aufregung?', 'Ich glaube … beides. Ein bisschen wütend und ein bisschen traurig. Gut, dass es Wörter dafür gibt.', 'nachdenken'], ['Du kannst es malen.', 'Ich male einen roten Wirbel. Mit der Pfote. Jetzt ist er auf dem Papier statt in meinem Bauch.', 'ruhig'], ['Zeig mir, wo du es im Körper spürst.', 'Hier im Bauch. Es kribbelt heiß. Wenn ich die Pfote drauflege, wird es ruhiger.', 'ruhig']] },
      { s: 'Ich hab beim Spielen verloren. Ich will NIE WIEDER spielen!', p: 'wuetend', w: .75, a: [['Verlieren ist doof. Das darf sich doof anfühlen.', 'Ja! Total doof! … Puh. Wenn das jemand versteht, ist es gleich halb so doof.', 'ruhig'], ['Was hat dir trotzdem Spaß gemacht?', 'Der Moment, als ich fast gewonnen hätte! Da hab ich so gelacht.', 'jubel'], ['Morgen gibt es eine neue Runde.', 'Stimmt. Jedes Spiel ist neu. Ich bin dabei!', 'mutig']] },
      { s: 'Ich hab meinen Freund angebellt. Jetzt ist er traurig. Und ich auch.', p: 'traurig', a: [['Du kannst dich entschuldigen, wenn du bereit bist.', 'Wenn ich ruhig bin, sage ich: Tut mir leid, ich war wütend. Das ist mutig, oder?', 'mutig'], ['Was hättest du gebraucht?', 'Ich hätte eine Pause gebraucht. Das sag ich nächstes Mal vorher.', 'nachdenken'], ['Du bist trotzdem ein guter Hund.', 'Ich bin ein guter Hund, der einen Fehler gemacht hat. Und ich kann es wiedergutmachen.', 'ruhig']] },
      { s: 'Ein Puzzle mit hundert Teilen! Das dauert ja ewig!', p: 'wuetend', w: .4, a: [['Wir fangen mit dem Rand an.', 'Erst der Rand, dann der Rest. Stück für Stück. Das geht ja!', 'nachdenken'], ['Wir machen heute nur zehn Teile.', 'Zehn Teile schaffe ich locker. Und morgen wieder zehn!', 'jubel'], ['Geduld ist wie ein Muskel. Der wächst.', 'Dann trainiere ich gerade meinen Geduldsmuskel. Hmm, fühlt sich stark an.', 'stolz']] },
      { s: 'Alle reden durcheinander. Mir wird das alles zu viel!', p: 'wuetend', w: .6, a: [['Komm, wir gehen an einen ruhigen Ort.', 'In meinem Körbchen ist es still. Ah. Jetzt höre ich wieder meine eigenen Gedanken.', 'ruhig'], ['Sag laut: Ich brauche eine Pause.', 'Ich brauche eine Pause! … Alle haben genickt. Das darf man einfach sagen.', 'mutig'], ['Leg kurz die Ohren an und atme.', 'Mmmh. Gedämpft und ruhig. Wie unter Wasser. Besser.', 'atmen']] },
      { s: 'Ich hab heute niemanden angeknurrt! Obwohl ich ganz kurz davor war.', p: 'jubel', a: [['Wow, wie hast du das gemacht?', 'Ich hab gemerkt, dass die Wutwolke kommt. Dann hab ich mich geschüttelt. Ganz fest.', 'schuetteln'], ['Ich bin stolz auf dich!', 'Ich bin auch stolz auf mich. Das darf ich doch, oder?', 'stolz'], ['Und wenn es mal nicht klappt, ist es auch okay.', 'Stimmt. Ich übe ja noch. Aber heute hat es geklappt!', 'jubel']] },
      { s: 'Wenn ich wütend bin, knurre ich ganz leise. Grrr. Ist das schlimm?', p: 'nachdenken', w: .3, a: [['Nein. Wut gehört zu dir dazu.', 'Dann ist mein Knurren einfach ein Teil von mir. Wie mein Stummelschwanz.', 'ruhig'], ['Das Knurren zeigt dir: Achtung, Pause!', 'Wie ein Warnlicht! Dann weiß ich immer rechtzeitig Bescheid.', 'nachdenken'], ['Jeder hat seine eigene Art, Wut zu zeigen.', 'Andere werden rot oder stampfen. Ich knurre. Das ist meine Art.', 'jubel']] },
      { s: 'Kannst du mir zeigen, wie man langsam atmet? Ich hechel immer so schnell.', p: 'nachdenken', a: [['Wie an einer Blume riechen: ganz langsam.', 'Schnupper … mmh. Und langsam wieder raus. Das geht ja!', 'schnuppern'], ['Stell dir vor, du pustest eine Kerze nur ganz leicht an.', 'Die Flamme wackelt, aber geht nicht aus. So langsam kann ich das!', 'atmen'], ['Wir üben es zusammen.', 'Zusammen üben macht Spaß. Du atmest, ich atme. Ffffff!', 'atmen']] },
      { s: 'Ein anderer Hund hat gelacht, weil ich an jeder Packung schnuppere und nach der durchgestrichenen Ähre suche.', p: 'traurig', w: .3, a: [['Du passt gut auf mich auf. Das ist schlau.', 'Stimmt. Ich bin dein Glutenfrei-Spürhund. Das ist wie eine Superkraft.', 'stolz'], ['Du kannst es ihm erklären.', 'Ich sage: Meine Freundin verträgt kein Gluten, und ich passe mit auf. Fertig. Und dann schnuppere ich weiter.', 'mutig'], ['Vielleicht wusste er es nicht besser.', 'Dann erklär ich es ihm. Vielleicht wird er ja auch ein Spürhund.', 'ruhig']] },
    ],
  };
  const ECHO = { mut: ['Und weißt du was, {k}? Das gilt auch für dich.', 'Du hast mir so gut geholfen. Du bist richtig klug.', 'Wenn du so lieb zu mir bist, darfst du auch so lieb zu dir sein.', 'Mit dir fühle ich mich ein bisschen größer.'], wut: ['Das hilft dir bestimmt auch manchmal, oder?', 'Du bist eine super Gefühle-Helferin, {k}.', 'Danke, {k}. Mit dir wird mein Bauch ganz warm.', 'Auch wenn du mal wütend bist, hab ich dich lieb.'] };
  const FRAGEN = {
    mut: ['Was kannst du besonders gut?', 'Worauf bist du heute stolz?', 'Wann warst du zuletzt mutig?', 'Was wünschst du dir gerade?', 'Was möchtest du gern einmal ausprobieren?', 'Was magst du an dir besonders?', 'Was macht dich glücklich?', 'Was würdest du mir raten, wenn ich mich nicht traue?', 'Welches Spiel würdest du heute gern bestimmen?', 'Was hast du heute geschafft?', 'Was machst du am liebsten, nur für dich?', 'Was macht dich zu einer tollen Schwester?', 'Was hast du heute Neues gelernt?', 'Welche drei Dinge magst du an dir?', 'Was würdest du deiner besten Freundin sagen, wenn sie traurig wäre?'],
    wut: ['Welches Gefühl war heute das größte?', 'Was hilft dir, wenn du wütend bist?', 'Was hat dir heute Freude gemacht?', 'Wo ist dein Lieblingsort zum Ausruhen?', 'Was ist dein glutenfreies Lieblingsessen?', 'Was hast du heute geschafft, obwohl es schwer war?', 'Welche Musik macht dich ruhig?', 'Was würdest du einem wütenden Hund sagen?', 'Was brauchst du, wenn dir alles zu viel ist?', 'Wofür bist du heute dankbar?', 'Was machst du am liebsten mit deiner Familie?', 'Worauf freust du dich gerade?', 'Was magst du an dir, auch wenn du wütend bist?', 'Wie fühlt sich Freude in deinem Bauch an?'],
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
  const DANKE = { mut: ['Danke, dass du mir das erzählt hast. Das merke ich mir.', 'Wow. Ich finde dich toll, {k}.', 'Das ist schön. Ich hab dich lieb.'], wut: ['Danke! Das wärmt mein Hundeherz.', 'Das hab ich mir gemerkt. Ganz sicher. Mit Glitzer.', 'Du bist echt toll, {k}.'] };
  const GESCH = {
    mut: [
      { titel: 'Das leise Fellknäuel', ab: 0, s: [['Ich bin in einem großen Körbchen geboren, mit ganz vielen Geschwistern. Die haben schon am ersten Tag laut gebellt. Ich? Ich hab nur gefiept.', 'schuechtern'], ['Immer wenn mich jemand angeschaut hat, hab ich Entschuldigung gefiept. Sogar zu einem Stein. Der hat nichts gesagt.', 'traurig'], ['Dann hab ich dich getroffen, {k}. Du hast nicht gelacht. Du hast gesagt: Leise ist auch schön. Da hab ich zum ersten Mal mit dem Stummelschwanz gewedelt.', 'jubel']] },
      { titel: 'Der Ball ganz oben', ab: 2, s: [['Einmal ist mein Lieblingsball auf das hohe Regal gekullert. Ganz nach oben. Ich kam nicht ran.', 'nachdenken'], ['Daneben lag Minka, die Katze. Ich dachte: Die hat bestimmt Wichtigeres zu tun. Ich will nicht stören.', 'schuechtern'], ['Ich hab so laut gefiept, dass Minka sich umgedreht hat. Ich hab ganz leise gefragt: Kannst du mir bitte helfen?', 'hilfe'], ['Minka hat gestrahlt: Endlich fragt mich mal jemand! Sie hat mir den Ball runtergeschubst. Fragen ist gar nicht so schlimm.', 'jubel']] },
      { titel: 'Siebzehn Mal Entschuldigung', ab: 5, s: [['Die Eule Olga hat einmal gezählt, wie oft ich Entschuldigung sage. An einem einzigen Tag. Siebzehn Mal!', 'schuechtern'], ['Entschuldigung, dass ich da bin. Entschuldigung, dass ich Hunger habe. Entschuldigung, dass es regnet. Olga hat den Kopf geschüttelt.', 'nachdenken'], ['Sie hat gesagt: Für den Regen kannst du nichts. Und dass du da bist, ist ein Geschenk. Sag doch lieber mal Danke.', 'ruhig'], ['Am nächsten Tag hab ich nur zweimal Entschuldigung gesagt. Und fünfmal Danke. Olga hat mit den Flügeln geklatscht.', 'jubel']] },
      { titel: 'Mein eigener Wunsch', ab: 9, s: [['An meinem Geburtstag haben alle gefragt: Was wünschst du dir? Ich hab gesagt: Egal. Hauptsache, ihr freut euch.', 'schuechtern'], ['Aber es war gar nicht egal. Ich wollte so gern einen roten Quietscheball. So einen, der ganz laut quietscht.', 'nachdenken'], ['Ich hab tief Luft geholt und gesagt: Ich wünsche mir einen Quietscheball! Alle haben gejubelt. Sie wollten es wirklich wissen.', 'mutig'], ['Seitdem weiß ich: Meine Wünsche sind wichtig. Deine übrigens auch, {k}.', 'jubel']] },
      { titel: 'Der Vulkan-Kuchen', ab: 14, s: [['Ich wollte einen Hundekuchen backen. Für alle. Er sollte perfekt werden.', 'mutig'], ['Aber er ist in der Mitte eingesackt. Ich wollte mich schon unter dem Sofa verstecken.', 'traurig'], ['Dann hat mein Hundefreund Bruno gerufen: Ein Vulkan! Mit Leberwurst-Lava! Wir haben Quark als Schnee draufgemacht.', 'jubel'], ['Es war der lustigste Kuchen der Welt. Nicht perfekt. Aber richtig gut.', 'stolz']] },
      { titel: 'Das erste echte Bellen', ab: 20, s: [['Eines Abends kam ein Sturm. Die kleinen Entenküken haben ihren Weg nach Hause nicht mehr gefunden.', 'nachdenken'], ['Ich hatte Angst. Aber ich wusste: Sie brauchen ein Zeichen. Ich hab meinen ganzen Mut zusammengenommen.', 'mutig'], ['Und dann hab ich gebellt. WUFF! WUFF! Nicht besonders laut. Aber laut genug. Alle sind meinem Bellen nach Hause gefolgt.', 'bellen'], ['Weißt du was? Das Bellen war immer schon in mir drin. Ich musste mich nur trauen. So wie du.', 'stolz']] },
    ],
    wut: [
      { titel: 'Ein kleiner Wirbelwind', ab: 0, s: [['Als ich ein ganz kleiner Welpe war, hatte ich Schluckauf. Hicks! Und bei jedem Hicks bin ich in die Luft gehüpft.', 'huepfen'], ['Dabei hab ich aus Versehen meine Kuscheldecke zerrupft. Ich war soo wütend auf mich!', 'wuetend', .8], ['Aber Mama Hund hat mich abgeschleckt. Sie hat gesagt: Du bist neu hier. Alles darf erst geübt werden.', 'ruhig'], ['Die Decke hat jetzt ein Loch in Herzform. Sie ist meine Lieblingsdecke.', 'jubel']] },
      { titel: 'Der umgefallene Turm', ab: 2, s: [['Ich hab einen Turm aus Bauklötzen gebaut. Ganz hoch! Dann ist er umgefallen.', 'traurig'], ['Ich hab mich so geärgert, dass ich die Klötze durchs ganze Zimmer geschubst hab. Bumm, bumm, bumm!', 'wuetend', .9], ['Oma Hund hat gesagt: Wut ist wie ein Gewitter. Man kann sie nicht wegzaubern. Aber man kann lernen, sie kleiner zu machen.', 'nachdenken'], ['Sie hat mir gezeigt, wie man ganz langsam ausatmet. Wie bei einer Kerze, die nicht ausgehen soll. Das übe ich jetzt jeden Tag.', 'atmen']] },
      { titel: 'Die Wutwolke', ab: 5, s: [['Wenn ich wütend werde, schwebt eine kleine graue Wolke über meinem Kopf. Früher fand ich sie ganz schrecklich.', 'wuetend', .6], ['Dann hab ich gemerkt: Die Wolke kommt immer zuerst. Bevor ich knurren will. Sie ist wie ein Warnlicht!', 'nachdenken', .3], ['Jetzt sage ich: Danke, Wolke. Ich hab dich gesehen. Ich mach kurz Pause. Und meistens fliegt sie dann davon.', 'ruhig']] },
      { titel: 'Die lange Schlange', ab: 9, s: [['Am Eisstand war eine riesige Schlange. Ich musste soo lange warten. Meine Pfoten haben gezappelt.', 'wuetend', .5], ['Ich wollte schon bellen. Aber dann hab ich angefangen, die Streifen in meinem Fell zu zählen. Eins, zwei, drei …', 'nachdenken'], ['Bei Streifen Nummer hundertzwölf war ich dran. Ich hab ein Hundeeis bekommen. Im Becher, ganz kalt an der Nase. Brrr, lecker!', 'jubel']] },
      { titel: 'Entschuldigung, Dachs', ab: 14, s: [['Einmal war ich so wütend, dass ich den Dachs Dario angeknurrt hab. Dabei hatte er gar nichts gemacht.', 'wuetend', .8], ['Danach war mir ganz komisch im Bauch. Ich hab gedacht: Ich bin ein schlechter Hund.', 'traurig'], ['Aber dann hab ich mich beruhigt und bin zu Dario gegangen. Ich hab gesagt: Es tut mir leid. Ich war wütend, aber nicht auf dich.', 'mutig'], ['Dario hat gesagt: Danke, dass du kommst. Und ich hab gemerkt: Ich bin kein schlechter Hund. Ich bin ein Hund, der etwas wiedergutmachen kann.', 'jubel']] },
      { titel: 'Die Seifenblasen-Party', ab: 20, s: [['Beim Sommerfest hat es angefangen zu regnen. Alle waren enttäuscht. Die kleinen Hasen haben geweint.', 'nachdenken'], ['Ich hab überlegt, was ich tun kann. Ganz laut bellen? Nein, das macht Angst. Dann hatte ich eine Idee.', 'mutig'], ['Ich hab die Seifenblasen-Dose geholt, und Mama hat ganz langsam gepustet. Hunderte Seifenblasen! Und ich bin ganz sanft hinterhergehüpft.', 'huepfen'], ['Alle haben gelacht. Ich hab gelernt: Ich kann wild sein, aber auch ganz sanft. Und meine Gefühle sind meine Superkraft.', 'stolz']] },
    ],
  };
  const ABENT = {
    mut: [
      { titel: 'Der Ball im Nachbargarten', ab: 0, k: {
        start: ['Oh nein! Mein Ball ist über den Zaun in den Nachbargarten geflogen. Da wohnt der alte Bernhardiner Bertram. Was soll ich machen?', 'schuechtern', [['Bei Bertram klingeln und fragen', 'klingeln'], ['Einen anderen Ball nehmen', 'anderer'], ['Wir gehen zusammen hin', 'zusammen']]],
        klingeln: ['Ich klingele. Mein Herz klopft ganz laut. Bertram öffnet die Tür. Er ist riesig! Was sage ich?', 'schuechtern', [['„Entschuldigung, Entschuldigung …“', 'sorry'], ['„Hallo! Darf ich bitte meinen Ball holen?“', 'frag']]],
        sorry: ['Bertram lacht freundlich: Wofür entschuldigst du dich denn? Du hast doch nichts Schlimmes gemacht. Ich hole Luft und frage nach meinem Ball.', 'nachdenken', [['Weiter', 'frag']]],
        frag: ['Bertram sagt: Na klar! Und ich hab noch Hundekekse. Möchtest du welche? Ich sage einfach: Ja, gern! Juhu!', 'jubel'],
        anderer: ['Ich nehme den alten Ball. Aber eigentlich war der rote mein Lieblingsball. Hmm. Ich muss nicht gleich aufgeben, oder?', 'nachdenken', [['Doch noch fragen gehen', 'klingeln'], ['Morgen fragen, wenn du so weit bist', 'morgen']]],
        morgen: ['Morgen frage ich. Heute spiele ich mit dem alten Ball. Und das ist okay. Ich entscheide, wann ich so weit bin.', 'ruhig'],
        zusammen: ['Du kommst mit? Dann trau ich mich! Wir klingeln zusammen. Bertram freut sich über Besuch und wirft uns den Ball zurück. Zusammen ist Mut doppelt so groß.', 'jubel'] } },
      { titel: 'Das Theaterstück', ab: 4, k: {
        start: ['In der Hundeschule wird Theater gespielt. Die Lehrerin fragt: Wer möchte den König spielen? Ich möchte so gern. Aber …', 'schuechtern', [['Pfote heben!', 'pfote'], ['Erst mal zuschauen', 'schauen'], ['Es der Lehrerin leise sagen', 'leise']]],
        pfote: ['Ich hebe die Pfote. Ganz hoch! Die Lehrerin sagt: Super, dann probieren wir es! Mein erster Satz ist: Ich bin der König!', 'winken', [['Laut sagen', 'laut'], ['Leise sagen, das ist auch okay', 'leiseSatz']]],
        laut: ['ICH BIN DER KÖNIG! Huch. Alle klatschen. Mir zittern die Pfoten, aber ich grinse von einem Ohr zum anderen.', 'stolz'],
        leiseSatz: ['Ich sage es leise. Die Lehrerin sagt: Schön! Beim nächsten Mal ein kleines bisschen lauter? Ich nicke. Üben darf man.', 'ruhig'],
        schauen: ['Ich schaue zu. Ein Dackel spielt den König. Er verspricht sich und lacht einfach. Da denke ich: Man muss gar nicht perfekt sein.', 'nachdenken', [['Doch noch mitmachen', 'pfote'], ['Nächstes Mal mitmachen', 'naechstes']]],
        naechstes: ['Ich nehme mir vor: Beim nächsten Stück melde ich mich. Und ich sage es dir, damit du mich daran erinnerst.', 'ruhig'],
        leise: ['Nach der Stunde gehe ich zur Lehrerin und flüstere: Ich würde gern mitspielen. Sie lächelt: Wie schön, dass du es mir sagst. Du bekommst eine Rolle!', 'jubel'] } },
      { titel: 'Die Höhle im Wald', ab: 10, k: {
        start: ['Wir finden eine Höhle im Wald. Drinnen ist es dunkel. Ich hab ein bisschen Angst. Aber meine Nase ist auch neugierig.', 'nachdenken', [['Eine Taschenlampe holen', 'lampe'], ['Hineinrufen', 'rufen'], ['Lieber draußen bleiben', 'draussen']]],
        lampe: ['Mit der Taschenlampe sieht alles anders aus. An der Wand glitzern Kristalle! Und hinten schläft eine Fledermaus.', 'jubel', [['Ganz leise sein', 'fledermaus'], ['Hallo sagen', 'hallo']]],
        fledermaus: ['Wir schleichen auf Zehenspitzen. Die Fledermaus lächelt im Schlaf. Was für eine wunderschöne Höhle!', 'ruhig'],
        hallo: ['Hallo, Fledermaus! Sie wacht auf und sagt: Endlich Besuch! Sie zeigt uns den geheimen Glitzergang.', 'jubel'],
        rufen: ['WUFF? … wuff … wuff … Das ist ja nur mein Echo! Ich klinge ganz schön mutig.', 'bellen', [['Jetzt hineingehen', 'lampe']]],
        draussen: ['Wir bleiben draußen und machen ein Picknick vor der Höhle. Das ist auch eine gute Entscheidung. Ich muss nicht immer alles mutig machen.', 'ruhig'] } },
    ],
    wut: [
      { titel: 'Das große Hunderennen', ab: 0, k: {
        start: ['Beim Hunderennen bin ich Letzter geworden! LETZTER! In mir brodelt es!', 'wuetend', [['Tief durchatmen', 'atmen'], ['Laut schimpfen', 'schimpfen'], ['Kurz weggehen', 'weg']], .85],
        atmen: ['Ein … und aus. Ein … und aus. Die Wutwolke wird kleiner. Jetzt sehe ich: Meine Leine hatte sich verheddert. Darum war ich so langsam!', 'atmen', [['Der Gewinnerin gratulieren', 'gratulieren'], ['Fürs nächste Mal üben', 'ueben']], .15],
        schimpfen: ['GRRR! Das ist UNFAIR! … Puh. Das tat kurz gut. Aber jetzt schauen mich alle an. Was jetzt?', 'wuetend', [['Sagen: Ich war gerade sehr wütend', 'sagen'], ['Erst mal atmen', 'atmen']], .75],
        sagen: ['Ich sage: Entschuldigt, ich war gerade sehr wütend. Ich wollte so gern gewinnen. Die anderen nicken. Das kennen sie auch!', 'mutig', [['Weiter', 'gratulieren']], .1],
        weg: ['Ich laufe kurz zu meinem Lieblingsbaum. Dort ist es still. Der Wind kühlt meine heißen Ohren.', 'schnuppern', [['Zurücklaufen', 'atmen']], .3],
        gratulieren: ['Ich gehe zu Flinka, der Siegerin: Glückwunsch! Du warst echt schnell. Flinka wedelt: Willst du mit mir trainieren? Ja!', 'jubel', null, 0],
        ueben: ['Ich übe jeden Tag ein bisschen. Und weißt du was? Das Üben ist selbst ein Abenteuer. Nächstes Jahr renne ich wieder mit. Egal, welcher Platz.', 'stolz', null, 0] } },
      { titel: 'Ein Kuchen für Oma', ab: 4, k: {
        start: ['Ich backe Oma einen Kuchen! Sie hat Zöliakie, so wie du. Der Kuchen muss also glutenfrei sein. Welches Mehl nehme ich?', 'nachdenken', [['Das normale Weizenmehl', 'weizen'], ['Das Mehl mit der durchgestrichenen Ähre', 'richtig']]],
        weizen: ['Halt! Weizenmehl hat Gluten. Davon bekommt Oma Bauchweh. Gut, dass wir nachgeschaut haben! Wir nehmen das Mehl mit dem Glutenfrei-Zeichen. Und saubere Schüsseln, ohne Weizenkrümel.', 'nachdenken', [['Weiter', 'richtig']]],
        richtig: ['Genau! Die durchgestrichene Ähre heißt: glutenfrei. Jetzt rühren. Und dann muss der Kuchen vierzig Minuten in den Ofen. VIERZIG?!', 'wuetend', [['Zusammen warten und spielen', 'spielen'], ['Den Ofen ganz heiß drehen', 'pusten']], .55],
        pusten: ['Ich drehe den Ofen ganz heiß. Oh nein, jetzt ist der Kuchen außen schwarz. Ich ärgere mich so!', 'wuetend', [['Du darfst dich ärgern. Wir retten ihn.', 'retten']], .8],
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
    mut: [['Lieblingsessen', 'Leberwurst und Hundekekse'], ['Mag', 'Kuscheln, Sonnenflecken und Geschichten'], ['Mag nicht so', 'Gewitter, Staubsauger und lautes Schimpfen'], ['Kann gut', 'Zuhören, trösten und schnarchen'], ['Übt gerade', 'Seine Meinung sagen und um Hilfe fragen'], ['Trägt immer', 'Seine Windel. Die gehört einfach zu ihm.'], ['Geheimnis', 'In ihm steckt ein riesiges Bellen. Er weiß es nur noch nicht.']],
    wut: [['Lieblingsessen', 'Leberwurst und Hundekekse'], ['Mag', 'Toben, Wind und laute Musik'], ['Mag nicht so', 'Warten und Knoten in der Leine'], ['Kann gut', 'Ideen haben, Glutenfreies erschnuppern und trösten'], ['Übt gerade', 'Erst atmen, dann bellen'], ['Trägt immer', 'Seine Windel. Die gehört einfach zu ihm.'], ['Geheimnis', 'Wenn er sich freut, wackelt sein ganzer Po.']],
  };
  const HALLO = { mut: ['Hallo, {k}! Ich hab mich so auf dich gefreut.', 'Da bist du ja! Schön, dass du da bist.', 'Hallo! Ich hab heute etwas Mutiges vor. Vielleicht. Mal sehen.', 'Oh, hallo! Ich hab gerade an dich gedacht.', 'Wuff! Hallo, {k}! Mein Stummelschwanz wedelt schon.'], wut: ['Hallo, {k}! Ich hab so viel Energie heute!', 'Da bist du ja! Juhu! Ich hab heute extra nicht geknurrt.', 'Hallo! Wollen wir zusammen etwas erleben?', 'Schön, dass du kommst! Mein Bauch kribbelt vor Freude.'] };
  const MOM = {
    mut: {
      einkauf: [{ t: 'Oh, hallo {k}! Ich bin dir nachgelaufen. Darf ich ein Stück mitgehen? … Ich will aber nicht stören.', p: 'schuechtern', a: [['Klar! Du störst nie.', 'Wirklich? Dann laufe ich ganz dicht neben dir. Ganz vorsichtig.'], ['Komm mit, ich freu mich!', 'Ich freu mich auch! Das sag ich jetzt einfach mal laut. Wuff!']] }, { t: 'Da vorne an der Ecke ist ein großer Hund. Ich trau mich nicht vorbei.', p: 'schuechtern', a: [['Wir gehen zusammen vorbei.', 'Mit dir neben mir geht es. Schau, er wedelt sogar!'], ['Wir können auch auf der anderen Seite gehen.', 'Gute Idee. Man muss nicht immer mitten durch die Angst.']] }],
      nachMission: [{ t: 'Das hast du toll gemacht! Darf ich dich etwas fragen? Worauf bist du gerade stolz?', frei: 1 }, { t: 'Was hat dir dabei am meisten Spaß gemacht?', frei: 1 }, { t: 'Was hast du eben richtig gut gemacht, {k}?', frei: 1 }, { t: 'Hast du dich eben etwas getraut? Was war es?', frei: 1 }],
      laden: [{ t: 'Wir suchen etwas für das Baby. Ich finde es nicht. Soll ich die Verkäuferin fragen? Ich trau mich nicht.', p: 'schuechtern', a: [['Wir fragen zusammen.', 'Entschuldigung … nein, ich meine: Hallo! Wo finde ich das? … Gang drei! Ich hab gefragt!'], ['Du schaffst das. Ich steh neben dir.', 'Ich hab gefragt, und sie war total nett. Mein Herz klopft noch, aber vor Freude.']] }, { t: 'Wir dürfen ein Leckerli aussuchen. Ich nehme lieber das gleiche wie du. Dann mach ich nichts falsch.', p: 'schuechtern', a: [['Welches magst DU denn?', 'Ich mag … das mit Käse! Das ist meine eigene Wahl. Fühlt sich gut an.'], ['Bei Leckerli gibt es kein Falsch.', 'Stimmt! Dann nehme ich das Knochenförmige. Einfach so, weil ich es mag.']] }],
      abend: [{ t: 'Bevor du schlafen gehst: Magst du mir erzählen, was heute schön war?', p: 'ruhig', frei: 1, a: [['Etwas Schönes', 'Das ist so schön. Das nehme ich mit in meinen Traum.'], ['Heute war etwas schwer', 'Danke, dass du es mir erzählst. Schwere Tage gehören auch dazu. Wenn dich etwas sehr bedrückt, erzähl es Mama, Papa oder einem Erwachsenen, dem du vertraust.']] }, { t: 'Ich denke jeden Abend an eine Sache, die ich gut gemacht habe. Machst du mit?', p: 'ruhig', frei: 1, a: [['Ich mach mit', 'Und ich hab heute ganz brav auf dich gewartet. Wir sind ein gutes Team. Gute Nacht!'], ['Heute nur zuhören', 'Das ist auch schön. Gute Nacht, {k}. Du bist gut, so wie du bist.']] }],
      fehler: [{ t: 'Oh nein, ich hab beim Toben den Wassernapf umgekippt! Ich bin so ungeschickt. Tut mir leid, tut mir leid!', p: 'traurig', a: [['Fehler passieren. Wir wischen es auf.', 'Okay. Aufwischen statt Entschuldigen. Schon erledigt!'], ['Vielleicht wird daraus ein Kunstwerk.', 'Die Pfütze sieht aus wie ein Herz! Ich lass sie kurz da.']] }, { t: 'Ich hab in der Hundeschule das falsche Kunststück gemacht. Jetzt denken alle, ich bin dumm.', p: 'traurig', a: [['Fehler zeigen, dass du lernst.', 'Dann hab ich heute was gelernt. Ich bin nicht dumm, ich bin am Üben.'], ['Mir passiert das auch.', 'Echt? Du bist so schlau, und dir passiert das auch? Dann ist es ja ganz normal.']] }],
      familie: [{ t: 'Mama fragt, ob wir beim Aufräumen helfen. Ich bin aber gerade so müde. Muss ich trotzdem?', p: 'schuechtern', a: [['Sag ehrlich, dass du kurz Pause brauchst.', 'Ich hab gesagt: Gleich, Mama, ich brauch kurz Pause. Sie hat gelächelt und gesagt: Klar!'], ['Wir helfen zusammen, dann geht es schneller.', 'Zu zweit macht Aufräumen fast Spaß. Fast!']] }, { t: 'Papa hat gefragt, wohin wir heute Gassi gehen. Ich sag immer: Mir egal.', p: 'schuechtern', a: [['Sag, was du dir wünschst!', 'Ich wünsche mir … den Park mit den Enten! Und Papa hat Ja gesagt!'], ['Deine Meinung zählt auch.', 'Meine Meinung zählt. Das klingt schön. Ich sag: zum Bach!']] }],
    },
    wut: {
      einkauf: [{ t: 'Ich komm mit! Schnell, schnell, schnell, los!', p: 'huepfen', a: [['Langsam, wir haben Zeit.', 'Stimmt. Langsam ist auch schön. Dann kann ich an allen Blumen schnuppern.'], ['Zeig mir, wie man Glutenfreies erkennt.', 'Ich bin ein Glutenfrei-Spürhund! Ich suche auf jeder Packung die durchgestrichene Ähre.']] }, { t: 'Grr, es regnet und mein Fell wird nass! Ich hab keine Lust mehr!', p: 'wuetend', w: .55, a: [['Wir hüpfen einfach in die Pfützen!', 'PLATSCH! Okay, das macht Spaß. Wut weggehüpft!'], ['Komm unter meinen Schirm.', 'Unter dem Schirm ist es gemütlich. Mein Knurren hört auf.']] }],
      nachMission: [{ t: 'Welches Gefühl hattest du eben dabei?', frei: 1 }, { t: 'Was war eben schwer, und was hast du trotzdem geschafft?', frei: 1 }, { t: 'Wie geht es deinem Bauch gerade: ruhig, kribbelig oder heiß?', frei: 1 }, { t: 'Was hat dir eben Freude gemacht?', frei: 1 }],
      laden: [{ t: 'Die Schlange an der Kasse ist sooo lang! Ich will nicht mehr warten! Grrr!', p: 'wuetend', w: .65, a: [['Wir spielen Ich sehe was, was du nicht siehst.', 'Ich sehe was … Gelbes! Die Bananen! Oh, wir sind ja schon dran!'], ['Wir atmen zusammen tief ein und aus.', 'Ein … und aus. Die Wutwolke ist weg. Warten geht leichter, wenn man nicht allein ist.']] }, { t: 'Sind diese Kekse glutenfrei? Auf der Packung steht so viel Text.', p: 'nachdenken', a: [['Wir suchen das Zeichen mit der durchgestrichenen Ähre.', 'Da ist es! Die Kekse gehen. Ich bin richtig gut im Packungen-Lesen.'], ['Wenn wir unsicher sind, nehmen wir sie lieber nicht.', 'Gute Regel! Lieber sicher. Dann nehmen wir die Reiswaffeln mit dem Zeichen.']] }],
      abend: [{ t: 'Bevor du schläfst: Welches Gefühl war heute das größte?', p: 'ruhig', frei: 1, a: [['Ein schönes', 'Wie schön! Das darf heute Nacht ganz warm in dir leuchten.'], ['Ein schweres', 'Danke, dass du es mir sagst. Alle Gefühle dürfen da sein. Wenn dich etwas sehr bedrückt, erzähl es Mama, Papa oder einem Erwachsenen, dem du vertraust.']] }, { t: 'Ich schüttel jeden Abend meine Wut-Reste ab. Ganz fest. Machst du mit?', p: 'ruhig', a: [['Ich schüttel mit', 'Schüttel, schüttel … und weg damit! Gute Nacht, {k}!'], ['Ich kuschel mich lieber ein', 'Das ist auch eine gute Idee. Schlaf gut. Du bist lieb, genau so wie du bist.']] }],
      fehler: [{ t: 'Ich hab beim Spielen die Blumenvase umgeworfen. Ich könnte platzen vor Wut! Ich kann gar nichts!', p: 'wuetend', w: .8, a: [['Erst atmen, dann retten wir, was geht.', 'Puh … okay. Die Blumen sind noch gut! Nur das Wasser ist ausgelaufen. Halb so schlimm.'], ['Du kannst ganz viel. Das war nur ein Fehler.', 'Ein Fehler. Nicht ich bin der Fehler. Das sag ich mir jetzt.']] }, { t: 'Ich hab mein Bild zerknüllt, weil der Himmel nicht blau genug war.', p: 'traurig', a: [['Wir glätten es. Vielleicht ist es doch schön.', 'Zerknittert sieht der Himmel aus wie Wellen. Ich mag es jetzt sogar.'], ['Du darfst ein neues malen.', 'Ein neues Bild, ein neuer Versuch. Diesmal mit ganz viel Lila.']] }],
      familie: [{ t: 'Ich will beim Tischdecken helfen, aber alle machen es anders als ich! Grr!', p: 'wuetend', w: .5, a: [['Sag freundlich, wie du es gern machen würdest.', 'Ich hab gefragt: Darf ich die Servietten bringen? Ja! Jetzt hab ich meine eigene Aufgabe.'], ['Teilt euch die Aufgaben.', 'Du die Teller, ich die Servietten. Das klappt super!']] }, { t: 'Mama braucht Hilfe, aber ich bin gerade total aufgedreht. Ich glaub, ich brauche erst Ruhe.', p: 'nachdenken', a: [['Sag Mama, dass du kurz eine Auszeit brauchst.', 'Mama hat gesagt: Gut, dass du das merkst. Komm, wenn du so weit bist. Das war gar nicht schwer.'], ['Erst zehnmal hüpfen, dann helfen.', 'Hüpf, hüpf, hüpf … Jetzt bin ich bereit. Helfen macht mit Energie richtig Spaß!']] }],
    },
  };
  const MOMTITEL = { einkauf: 'Unterwegs', nachMission: 'Kurz gefragt', laden: 'Im Geschäft', abend: 'Vor dem Schlafen', fehler: 'Hoppla!', familie: 'Zuhause' };
  const MOMH = { einkauf: 6, nachMission: 3, laden: 6, abend: 10, fehler: 5, familie: 5 };

  // ---------- Schlaf- und Rückzugsort ----------
  const KISSEN = ['#f28aa0', '#7cc4f2', '#ffd36b', '#9be0a8'], WAND = [['#f7dcb4', 'punkte'], ['#d6e6f7', 'wellen'], ['#f6d3e0', 'blumen'], ['#dcefd6', 'streifen']];
  const BETT = { korb: 'Körbchen', hoehle: 'Kuschelhöhle', zelt: 'Hundezelt' }, BG = 1.35, BETTY = { korb: .12 * BG, hoehle: .05 * BG, zelt: .05 * BG }; // Schlafplätze in Tysons Größe
  const DEKO = [['teppich', 'Teppich', 0], ['pflanze', 'Pflanze', 0], ['buecher', 'Bücher', 0], ['kuschel', 'Kuscheltier', 0], ['bilder', 'Bilder', 0], ['nachtlicht', 'Nachtlicht', 3], ['mobile', 'Sternenmobile', 6], ['lichter', 'Lichterkette', 10]];
  const BX = -.78, BZ = -.42;
  const ortDaten = () => { const d = D(); return d.ort ||= { bett: 'korb', kissen: S.wer === 'paulina' ? 1 : 0, wand: S.wer === 'paulina' ? 1 : 0, deko: { teppich: 1, pflanze: 1 } }; };
  function bett(typ, kis, a, gr = BG) {
    const q = new T.Group(), KM = M(kis, { roughness: .95, art: 'stoff' });
    if (typ === 'hoehle') { const m = M(a === 'mut' ? '#e7b878' : '#9a87c9', { roughness: .95, art: 'stoff', side: T.DoubleSide }); put(q, GE.hoe ||= new T.SphereGeometry(.56, 40, 20, PI / 2 + .62, PI * 2 - 1.24, 0, PI / 2), m, [0, 0, 0], [0, 0, 0], [1, 1.12, 1]); sp(q, KM, .36, [0, .05, 0], [1, .2, 1]); for (const [x, y, z] of [[-.3, .45, -.38], [.12, .62, -.42], [.38, .3, -.35], [-.42, .2, .2], [.44, .5, .05]]) put(q, stern(.04), M('#ffe07a', { roughness: .5 }), [x, y, z]); }
    else if (typ === 'zelt') { const tx = GE['zt' + kis] ||= K.tex(128, 128, (c, w, h) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); c.fillStyle = kis; for (let i = 0; i < 8; i += 2) c.fillRect(i * w / 8, 0, w / 8, h); }), m = new T.MeshStandardMaterial({ map: tx, roughness: .9, side: T.DoubleSide }); const z = new T.Mesh(GE.zel ||= new T.ConeGeometry(.55, 1.15, 28, 1, true, .7, PI * 2 - 1.4), m); z.position.y = .575; z.castShadow = true; q.add(z); for (let i = 0; i < 3; i++) { const w = i / 3 * PI * 2 + 1; K.cy(q, '#a8743f', [.012, .012, .3, 6], [Math.sin(w) * .05, 1.2, Math.cos(w) * .05], [Math.cos(w) * .35, 0, -Math.sin(w) * .35]); } sp(q, KM, .34, [0, .05, 0], [1, .2, 1]); K.cy(q, '#a8743f', [.006, .006, .16, 6], [0, 1.25, 0]); put(q, kegel(.05, .1, 3), M(kis, { roughness: .7 }), [.05, 1.3, 0], [0, 0, -PI / 2], [1, 1, .2]); }
    else { K.la(q, M(a === 'mut' ? '#c98a4a' : '#d9a35c', { roughness: .9, art: 'holz' }), [[.001, .01], [.38, .01], [.45, .09], [.47, .2], [.43, .22], [.4, .12], [.34, .06], [.001, .06]]); to(q, M(a === 'mut' ? '#b07a45' : '#c98a4a', { roughness: .9, art: 'holz' }), [.45, .035], [0, .2, 0], [PI / 2, 0, 0]); sp(q, KM, .38, [0, .09, 0], [1, .2, 1]); K.bx(q, M('#ffffff', { roughness: .95, art: 'stoff' }), [.4, .03, .3], [.1, .13, .14], [0, .4, .05], .015); }
    q.scale.setScalar(gr); return q;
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
    if (dk.kuschel) { const t2 = new T.Group(), b = M('#a8743f', { roughness: .95, art: 'fell' }); sp(t2, b, .085, [0, .09, 0], [1, 1.1, .9]); sp(t2, b, .07, [0, .21, 0]); for (const s of [-1, 1]) { sp(t2, b, .028, [s * .055, .27, 0]); sp(t2, b, .035, [s * .07, .03, .04]); } sp(t2, M('#f3d9b8', { roughness: .9 }), .03, [0, .19, .06], [1, .8, .6]); sp(t2, M('#2a1712'), .01, [-.025, .225, .062]); sp(t2, M('#2a1712'), .01, [.025, .225, .062]); t2.position.set(BX + .74, 0, BZ + .42); t2.rotation.y = -.5; q.add(t2); }
    if (dk.bilder && !(n < 0)) { const nm = name(S.wer), tx = K.tex(128, 160, (c, w, h) => { c.fillStyle = '#fffdf5'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffc928'; c.beginPath(); c.arc(30, 32, 18, 0, 7); c.fill(); c.strokeStyle = '#23a566'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 140); c.quadraticCurveTo(64, 110, 128, 140); c.stroke(); c.fillStyle = '#f0524f'; c.beginPath(); c.moveTo(80, 70); c.bezierCurveTo(80, 52, 106, 52, 106, 70); c.bezierCurveTo(106, 86, 80, 98, 80, 104); c.bezierCurveTo(80, 98, 54, 86, 54, 70); c.bezierCurveTo(54, 52, 80, 52, 80, 70); c.fill(); c.fillStyle = '#1d2b53'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.fillText(String(nm).slice(0, 9), 64, 128); });
      K.bx(q, M('#a8743f', { roughness: .6, art: 'holz' }), [.36, .44, .03], [-.15, 1.0, -1.28], undefined, .01); const p = new T.Mesh(new T.PlaneGeometry(.3, .38), new T.MeshStandardMaterial({ map: tx, roughness: .8 })); p.geometry.userData.own = true; p.position.set(-.15, 1.0, -1.26); q.add(p); K.bx(q, M('#ffffff', { roughness: .6 }), [.26, .26, .03], [.25, 1.12, -1.28], undefined, .01); put(q, stern(.07), M(a2(g.a, '#ff9a3c', '#ff6a3c'), { roughness: .5 }), [.25, 1.12, -1.26]); }
    if (dk.nachtlicht) { K.cy(q, M('#ffffff', { roughness: .6 }), [.03, .04, .1, 12], [-1.35, .05, -.2]); put(q, GE.pilz ||= new T.SphereGeometry(.1, 20, 10, 0, PI * 2, 0, PI / 2), M('#ffe7a0', { e: '#ffcf60' }), [-1.35, .1, -.2]); }
    if (dk.lichter && n >= 10) { for (let i = 0; i <= 18; i++) { const u = i / 18, x = -1.9 + u * 3.8, y = 1.55 - Math.sin(u * PI * 3) ** 2 * .12; sp(q, M(['#ffd94a', '#ff7aa8', '#7cd6ff', '#9bff9b'][i % 4], { e: ['#ffb800', '#ff3f7f', '#30b0ff', '#30e060'][i % 4] }), .025, [x, y, -1.25]); } }
    g.ort.add(K.bake(q)); g.mobile = null;
    if (dk.mobile && n >= 6) { const m = new T.Group(); m.position.set(BX, 1.25, BZ); for (let i = 0; i < 5; i++) { const w = i / 5 * PI * 2, x = Math.cos(w) * .2, z = Math.sin(w) * .2, l = .15 + (i % 2) * .1; K.cy(m, M('#ffffff'), [.003, .003, l, 4], [x, -l / 2, z]); put(m, stern(.05), M(['#ffd94a', '#ffffff', '#ff9ac0'][i % 3], { roughness: .4, e: '#3a3010' }), [x, -l - .03, z]); } to(m, M('#a8743f'), [.2, .008], [0, 0, 0], [PI / 2, 0, 0]); K.cy(m, M('#ffffff'), [.003, .003, .6, 4], [0, .3, 0]); g.ort.add(m); g.mobile = m; }
  }
  const a2 = (a, l, d) => a === 'mut' ? l : d;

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
    const h = new Date().getHours(), L = g.a === 'mut';
    // Ganz neu: Tyson stellt sich als Begleiter vor (früher gab es hier die Namenswahl, Tyson heißt aber immer Tyson)
    if (!alt) { setPose(g, L ? 'schuechtern' : 'huepfen', 3.5); return menue(g, fmt(L ? 'Hallo, {k} … ich bin Tyson. Ich bin manchmal ein bisschen schüchtern. Magst du mit mir zusammen mutiger werden?' : 'Wuff! Hallo, {k}! Ich bin Tyson! Manchmal bin ich ein kleiner Wirbelwind. Hilfst du mir, ruhig zu werden?')); }
    let t = Date.now() - alt > 2 * 864e5 ? 'Schön, dass du da bist! Ich hab gerade an dich gedacht.' : h >= 19 ? (L ? 'Guten Abend, {k}! Ich bin schon ein bisschen müde. Aber für dich bin ich wach.' : 'Guten Abend, {k}! Ich hab mich schon ganz gemütlich eingekuschelt.') : h < 10 ? 'Guten Morgen, {k}! Hast du gut geschlafen? Ich hab geschnarcht.' : eins(HALLO[g.a]);
    setPose(g, 'winken', 2.5); menue(g, fmt(t));
  }
  function rede(g) {
    const L = GESPR[g.a], q = Merk.frisch(L.map(x => 'bgr|' + x.s), 1)[0], it = L.find(x => 'bgr|' + x.s === q) || L[0]; g.gs = it; g.view = 'rede';
    setPose(g, it.p); if (g.a === 'wut') g.wutZiel = it.w || 0;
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
    const k = GESCH[g.a][g.kap], [t, p, w] = k.s[g.seite], letzte = g.seite === k.s.length - 1; setPose(g, p); if (g.a === 'wut') g.wutZiel = w || 0;
    pult(g, `<div class="bg-buch"><small>Kapitel ${g.kap + 1}</small><h3>${k.titel}</h3><p>${fmt(t)}</p><div class="bg-punkte">${k.s.map((_, i) => `<i class="${i === g.seite ? 'an' : ''}"></i>`).join('')}</div></div><div class="bg-reihe">${kn('gesch', 'Zurück')}${kn(letzte ? 'kapende' : 'seite', letzte ? 'Ende' : 'Weiter', 'gelb')}</div>`);
  }
  function abentListe(g, text) {
    g.view = 'abent'; const n = Herz.anzahl(), fertig = D().abent || {}; g.wutZiel = 0;
    pult(g, `${sagt(g, text || 'Wollen wir zusammen etwas erleben? Du entscheidest, was passiert!')}<div class="bg-liste">${ABENT[g.a].map((x, i) => n >= x.ab ? `<button class="bg-zeile ab" data-g="ab:${i}"><i>${ico('abent')}</i><span><b>${x.titel}</b><small>${fertig[i] ? 'Schon erlebt. Nochmal anders?' : 'Neues Abenteuer'}</small></span></button>` : `<div class="bg-zeile zu"><i>${SCHLOSS}</i><span><b>Noch geheim</b><small>Kommt nach ${x.ab} schönen Erinnerungen</small></span></div>`).join('')}</div>${zurueckK()}`);
  }
  function knoten(g, id) {
    const A = ABENT[g.a][g.ab], N = A.k[id]; if (!N) return abentListe(g); const [t, p, w, wut] = N; setPose(g, p); if (g.a === 'wut') g.wutZiel = wut ?? (p === 'wuetend' ? .7 : 0);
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
    pult(g, `${sagt(g, text || 'Was soll ich anziehen? Ich bin schon ganz gespannt!')}<p class="bg-geld">${MUENZE}${eur(S.geld)}</p><div class="bg-gitter waren">${Object.keys(ZEUG).map(id => { const Z = ZEUG[id], an = z[Z.slot] === id, frei = Z.preis ? hab[id] : n >= Z.ab; const img = World.foto(`bu-z-${id}-${g.a}`, () => { const q = zeugTeil(id, g.a); q.rotation.y = -.35; return q; }, { px: 160, dx: .15, dy: .3 }); return `<button class="bg-ware${an ? ' an' : ''}${frei ? '' : ' zu'}${Z.preis ? ' kauf' : ''}" data-g="z:${id}"><img alt="" src="${img}"><b>${zname(id, g.a)}</b><small>${an ? 'Trägt er gerade' : frei ? 'Anziehen' : Z.preis ? `${MUENZE}${eur(Z.preis)}` : `ab ${Z.ab} Erinnerungen`}</small></button>`; }).join('')}</div>${zurueckK()}`);
  }
  function ziehTipp(g, id) {
    const d = D(), Z = ZEUG[id], z = d.zeug ||= {}, hab = d.hab ||= {}; if (!Z) return;
    const frei = Z.preis ? hab[id] : Herz.anzahl() >= Z.ab;
    if (!frei && !Z.preis) return toast(`Das kommt nach ${Z.ab} schönen Erinnerungen.`);
    if (!frei) return pult(g, `${sagt(g, `${zname(id, g.a)}? Oh, wie schön! Das kostet ${eur(Z.preis)}. Du hast ${eur(S.geld)}.`)}<div class="bg-reihe">${kn('menu:zieh', 'Lieber nicht')}${kn('kauf:' + id, S.geld >= Z.preis ? 'Kaufen' : 'Zu wenig Geld', S.geld >= Z.preis ? 'gruen' : 'hell')}</div>`);
    if (z[Z.slot] === id) delete z[Z.slot]; else z[Z.slot] = id; speichern(); g.fig.userData.anziehen(z); g.erlebt.push('zieh'); setPose(g, z[Z.slot] === id ? 'drehen' : '', 1.6); Snd.klack();
    zieh(g, z[Z.slot] === id ? eins(['Steht mir das? Ich finde schon!', 'Oh, wie schön! Danke!', 'Ich fühle mich ganz besonders.']) : 'Wieder ausgezogen. Auch gut!');
  }
  function kaufen(g, id) {
    const d = D(), Z = ZEUG[id]; if (!Z?.preis) return; if (S.geld < Z.preis) return toast('Dafür reicht dein Geld noch nicht. Spiel etwas, dann klappt es bestimmt.');
    S.geld -= Z.preis; (d.hab ||= {})[id] = 1; (d.zeug ||= {})[Z.slot] = id; speichern(); Snd.kauf(); g.fig.userData.anziehen(d.zeug); setPose(g, 'jubel', 2.5); g.erlebt.push('zieh'); zieh(g, 'Danke! Passt perfekt. Ich trag es ganz stolz.');
  }
  function ortView(g, text) {
    g.view = 'ort'; const o = ortDaten(), n = Herz.anzahl();
    pult(g, `${sagt(g, text || 'Das ist mein Schlafplatz. Hier ruhe ich mich aus, wenn mir alles zu viel ist. Hilfst du mir beim Einrichten?')}<h4 class="bg-h">Bett</h4><div class="bg-chips">${Object.keys(BETT).map(k => `<button class="bg-chip${o.bett === k ? ' an' : ''}" data-g="bett:${k}">${BETT[k]}</button>`).join('')}</div><h4 class="bg-h">Kissen</h4><div class="bg-farben">${KISSEN.map((c, i) => `<button class="bg-farbe${o.kissen === i ? ' an' : ''}" data-g="kis:${i}" style="--f:${c}" aria-label="Kissenfarbe ${i + 1}"></button>`).join('')}</div><h4 class="bg-h">Wand</h4><div class="bg-farben">${WAND.map(([c], i) => `<button class="bg-farbe wand${o.wand === i ? ' an' : ''}" data-g="wand:${i}" style="--f:${c}" aria-label="Wandfarbe ${i + 1}"></button>`).join('')}</div><h4 class="bg-h">Deko</h4><div class="bg-chips">${DEKO.map(([k, t, ab]) => n >= ab ? `<button class="bg-chip${o.deko?.[k] ? ' an' : ''}" data-g="deko:${k}">${t}</button>` : `<span class="bg-chip zu">${SCHLOSS}${t} <small>ab ${ab}</small></span>`).join('')}</div>${kn('schlaf', g.schlaeft ? 'Aufwecken' : `${esc(g.name)} schlafen legen`, 'gelb breit')}${zurueckK()}`);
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
    pult(g, `<div class="bg-brief"><img alt="" src="${ganz(S.wer, 'mutig')}"><div><small>Französische Bulldogge</small><h3>${esc(g.name)}</h3><p>Freund von ${esc(S.name || '')}</p></div></div><dl class="bg-dl">${STECK[g.a].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><h4 class="bg-h">So wächst ${esc(g.name)}</h4><div class="bg-stufen">${SN.map(([t], i) => `<span class="${i <= s ? 'an' : ''}${i === s ? ' bg-jetzt' : ''}"><i></i>${t}</span>`).join('')}</div><p class="bg-leise">${esc(g.name)} ${SN[s][1]}. Mit jeder schönen Erinnerung wächst er weiter. Er wird nie wieder kleiner.</p>${kn('menu', 'Zurück', 'gelb breit')}`);
  }

  // ---------- Das Begleiter-Zuhause als Herz-Spiel ----------
  Herz.neu({ id: 'begleiter', name: 'Tyson, mein Begleiter', kurz: 'Tyson wartet schon schwanzwedelnd auf dich.', fuer: 'beide', feld: 'gemeinsam', bild: () => ganz(S.wer) });
  Spiel.neu('begleiter', {
    schatten: 3, tipp: () => '',
    blick: g => { const b = Spiel.host.clientWidth, h = Spiel.host.clientHeight; return h < 560 && b > h ? { von: [0, .2, 1], auf: [.75, .5, 0], w: 3.6, h: 1.35, oben: .2, unten: .04 } : { von: [0, .17, 1], auf: [-.2, .48, 0], w: 2.2, h: 1.32, oben: .13, unten: .5 }; },
    start(g) {
      umziehen(); const d = D(), alt = d.besuch; g.a = art(S.wer); g.erlebt = []; g.pose = ''; g.poseBis = 0; g.wut = g.wutZiel = 0; g.heim = [.28, .3]; g.name = name(S.wer);
      g.ort = new T.Group(); g.root.add(g.ort); baueOrt(g);
      g.fig = figur(S.wer); g.fig.position.set(g.heim[0], 0, g.heim[1]); g.fig.rotation.y = -.25; g.root.add(g.fig);
      $('gname').textContent = `${gen(NAME)} Zuhause`; d.besuch = Date.now(); stufe(); speichern();
      hallo(g, alt);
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
      if (g.weg) return; setPose(g, eins(['jubel', 'winken', 'huepfen', 'tanzen']), 2); Snd.klack(); if (Math.random() < .4) Snd.wuff?.(); Spiel.wort(eins(['Hihi!', 'Das kitzelt!', 'Wuff!', 'Schlabber!', 'Hechel, hechel!']), pos);
    },
    knopf(g, x) {
      const i = x.indexOf(':'), c = i < 0 ? x : x.slice(0, i), v = i < 0 ? '' : x.slice(i + 1);
      if (c === 'menu') { g.wutZiel = 0; if (v === 'zieh') return zieh(g); return menue(g, eins(['Was machen wir jetzt?', 'Ich bin bereit!', 'Schön, dass du noch da bist.'])); }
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
      if (c === 'sp') { const f = FAEHIG[g.a].find(q => q[0] === v); g.erlebt.push('kunst'); setPose(g, v, v === 'purzelbaum' ? 3.2 : 4.5); if (g.a === 'wut') g.wutZiel = 0; return kunst(g, f ? f[3] : eins(['Tadaa!', 'Schau mal!', 'Hihi, das kann ich!'])); }
      if (c === 'zieh') return zieh(g);
      if (c === 'z') return ziehTipp(g, v);
      if (c === 'kauf') return kaufen(g, v);
      if (c === 'ort') return ortView(g);
      if (c === 'bett' || c === 'kis' || c === 'wand' || c === 'deko') return ortTipp(g, c, v);
      if (c === 'schlaf') return schlaf(g);
      if (c === 'album') { g.albumN = 12; return album(g); }
      if (c === 'mehr') { g.albumN = (g.albumN || 12) + 12; return album(g); }
      if (c === 'brief') return brief(g);
      if (c === 'tschuess') { if (g.erlebt.some(k => ZAEHLT.includes(k))) { g.fakt = zusammen(g); setPose(g, 'winken', 3); Spiel.ende(1, 'Bis bald!'); } else { Spiel.aus(); zurueck(); toast(`${g.name} hebt zum Abschied die Pfote.`); } }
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
      if (jetzt - (d.momT || 0) < .75 * h || jetzt - (m[anlass] || 0) < (MOMH[anlass] || 4) * h || Math.random() > (d.besuch ? .5 : .8)) return null;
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
    if (!MO) return zu(); const { it } = MO, nm = name(S.wer), kennt = !!D().besuch;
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
  // Kleine Version fürs 3D-Haus: Tysons Schlafplatz im Kinderzimmer, mit Kissen, Ball und Knochen. Steht bei (0,0,0).
  // Tyson selbst ist im Haus schon unterwegs (haus.js), darum liegt hier kein zweiter Hund. Alles wird verschmolzen, das spart Rechenzeit.
  function imHaus(gruppe, wer) {
    wer = wer || S.wer; const q = new T.Group(), mein = eig(wer), o = mein ? ortDaten() : { bett: 'korb', kissen: 0 }, a = art(wer), y = o.bett === 'hoehle' || o.bett === 'zelt' ? .12 : .165; // Oberkante vom Kissen
    q.add(bett(o.bett, KISSEN[o.kissen] || KISSEN[0], a, 1));
    sp(q, M(a2(a, '#e8483f', '#2f8fe0'), { roughness: .45 }), .075, [.12, y + .065, .08]); to(q, M('#ffffff', { roughness: .5 }), [.075, .008], [.12, y + .065, .08], [.4, 0, .3]);
    const k = new T.Group(), KN = M('#f4ead8', { roughness: .6 }); cp(k, KN, [.022, .16], [0, 0, 0], [0, 0, PI / 2]); for (const s of [-1, 1]) for (const z of [-1, 1]) sp(k, KN, .03, [s * .1, 0, z * .025]); k.position.set(-.14, y + .02, -.05); k.rotation.y = .6; q.add(k);
    const b = K.bake(q); if (gruppe) gruppe.add(b); return b;
  }
  return { figur, name, bildHtml, oeffne, nachUebung, moment, imHaus, portrait, ZEUG };
})();
