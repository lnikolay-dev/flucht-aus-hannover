// Tyson muss mal: Gassi gehen, Haufen einsammeln, Windel wechseln
{
  const { T, M, bx, cy, sp, cp, to, la, ex } = K, { v3 } = Spiel, GRUEN = '#a9c94f', BRAUN = M('#6a3f1e', { roughness: .38 }), TUETE = ['#7fb069', '#2c7fc0', '#22a39f', '#8a5fb0', '#34507e', '#f0b93a'];
  window.haufen3d = () => { const q = new T.Group(), n = 74; for (let i = 0; i < n; i++) { const t = i / n, a = t * 18.5, r = .34 * Math.pow(1 - t, .8); sp(q, BRAUN, .135 * (1 - t * .72), [Math.cos(a) * r, .1 + t * .5, Math.sin(a) * r], [1, .9, 1]); } sp(q, BRAUN, .04, [.03, .65, 0], [1, 1.5, 1], [0, 0, -.5]); return q; };
  // Offene Tüte (leer) oder zugeknotet (voll)
  const tuete = (lv, voll) => { const q = new T.Group(), m = lv > 4 ? K.GOLD : M(TUETE[lv], { roughness: .3 }); if (voll) { sp(q, m, .27, [0, .25, 0], [1, .95, 1]); cy(q, m, [.05, .12, .14, 14], [0, .53, 0]); for (const s of [-1, 1]) sp(q, m, .11, [s * .12, .64, 0], [1.3, .7, .3], [0, 0, s * .7]); return q; }
    // zerknittertes Plastik mit zwei Henkeln
    const n = 40, h = 16, P = [], I = []; for (let j = 0; j <= h; j++) for (let i = 0; i <= n; i++) { const v = j / h, a = i / n * 6.2832, kn = (Math.sin(a * 5 + v * 4) * .6 + Math.sin(a * 11 - v * 7) * .4) * .035 * (.4 + v), henkel = Math.pow(Math.abs(Math.cos(a)), 10) * .22 * Math.max(0, v - .75) * 4, r = (v < .12 ? v / .12 * .22 : .22 + (v - .12) * .1) + kn * Math.min(1, v * 6); P.push(Math.cos(a) * r * 1.12, v * .5 + henkel + Math.sin(a * 7) * .012 * v, Math.sin(a) * r * .88); if (i < n && j < h) { const k = j * (n + 1) + i, l = k + n + 1; I.push(k, l, k + 1, k + 1, l, l + 1, k, k + 1, l, k + 1, l + 1, l); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I.filter((_, i) => i % 12 < 6)); g.computeVertexNormals(); const inn = g.clone(), ix = inn.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } inn.computeVertexNormals(); for (const x of [g, inn]) { x.userData.own = true; K.put(q, x, m, [0, 0, 0]); } sp(q, '#ffffff', .075, [0, .24, .2], [1, .8, .3]); for (let i = -1; i < 2; i++) sp(q, '#ffffff', .03, [i * .07, .33 - Math.abs(i) * .02, .21], [1, 1, .4]); return q; };
  const zange = () => { const q = new T.Group(); cy(q, K.STEEL, [.03, .03, 1.3, 10], [0, .95, 0]); for (const s of [-1, 1]) ex(q, '#ef5d60', [[0, .34], [s * .26, .16], [s * .2, 0], [s * .12, .02], [s * .16, .16], [0, .26]], .2, .01, [0, 0, 0]); cp(q, '#1b2033', [.06, .25], [0, 1.65, 0]); return q; };
  const robo = () => { const q = new T.Group(); bx(q, K.GOLD, [.62, .34, .5], [0, .34, 0], undefined, .1); bx(q, '#1b2033', [.34, .16, .02], [0, .4, .255], undefined, .04); for (const x of [-.08, .08]) sp(q, M('#7ff0ff', { e: '#39d0ef' }), .035, [x, .4, .27]); for (const x of [-.34, .34]) for (const z of [-.15, .15]) cy(q, '#1b2033', [.12, .12, .1, 20], [x, .13, z], [0, 0, 1.571]); ex(q, K.STEEL, [[-.3, 0], [.3, 0], [.3, .06], [-.3, .06]], .34, .01, [0, .04, .46]); cp(q, '#ef5d60', [.02, .2], [.2, .6, 0]); sp(q, '#ef5d60', .05, [.2, .74, 0]); return q; };
  window.gassizeug = lv => [() => tuete(0), () => { const q = tuete(1), b = tuete(1, 1); b.position.set(.5, 0, .1); q.add(b); return q; }, () => { const q = new T.Group(), m = M('#ef5d60', { roughness: .7 }); for (let i = 0; i < 4; i++) to(q, m, [.34 - i * .03, .045], [0, .08 + i * .07, 0], [1.571, 0, i]); to(q, m, [.13, .04], [.48, .16, .1], [1.3, 0, 0], [1.5, 1, 1]); cp(q, K.STEEL, [.04, .12], [-.4, .3, .1], [0, 0, .8]); return q; }, () => { const q = tuete(3); for (let i = 0; i < 9; i++) { const a = i * .698; ex(q, '#ffffff', [[-.05, 0], [.05, 0], [0, .12]], .02, 0, [Math.cos(a) * .31, .44, Math.sin(a) * .31], [0, -a + 1.571, 0]); } return q; }, zange, robo][lv]();
  const eimer = (c = '#37b673') => { const q = new T.Group(), d = new T.Group(); la(q, M(c, { roughness: .45 }), [[.001, .02], [.34, .02], [.43, .95], [.46, .97], [.46, 1.02], [.41, 1.02], [.32, .08], [.001, .08]], [0, 0, 0]); for (let i = 0; i < 3; i++) to(q, '#ffffff', [.375 + i * .025, .012], [0, .34 + i * .2, 0], [1.571, 0, 0]); const b = K.bake(q), r = new T.Group(); r.add(b); cy(d, M(c, { roughness: .4 }), [.4, .47, .12, 30], [0, .06, .45]); sp(d, '#ffffff', .07, [0, .14, .45]); const k = K.bake(d), h = new T.Group(); h.add(k); h.position.set(0, 1.02, -.45); r.add(h); r.userData = { deckel: h, a: 0 }; return r; };
  const klapp = (e, dt, auf) => { e.userData.a += ((auf ? 1 : 0) - e.userData.a) * Math.min(1, dt * 11); e.userData.deckel.rotation.x = -e.userData.a * 1.5; };
  const fliegen = r => [0, 1, 2].map(i => { const m = new T.Mesh(K.ico(.035, 1), new T.MeshBasicMaterial({ color: 0x16181f })); r.add(m); return { m, p: i * 2.1, s: 5 + i * 1.3 }; });
  // Ring mit dunklem Rand, damit er auf hellem und dunklem Boden zu sehen ist
  const ringel = (r, c = '#ffffff', a = .42, b = .52) => { const m = new T.Mesh(new T.RingGeometry(a, b, 36), new T.MeshBasicMaterial({ color: K.col(c), transparent: true, opacity: .95, depthTest: false })), d = (b - a) * .45, h = new T.Mesh(new T.RingGeometry(a - d, b + d, 36), new T.MeshBasicMaterial({ color: K.col('#14224b'), transparent: true, opacity: .85, depthTest: false })); m.geometry.userData.own = h.geometry.userData.own = true; m.renderOrder = 8; h.renderOrder = 7; m.add(h); r.add(m); return m; };

  // ---------- Haufen-Alarm: einsammeln und ab in die Tonne ----------
  const PASST = [1, 2, 2, 2, 3, 3], DAUERT = [.6, .55, .55, .1, .22, .16];
  Spiel.neu('haufen', {
    dauer: 60, tipp: g => g.lv > 4 ? 'Der Roboter sammelt mit. Hilf ihm!' : `Halt die Tüte auf den Haufen. Dann ab in die Tonne! ${PASST[g.lv] > 1 ? PASST[g.lv] + ' Haufen passen rein.' : ''}`,
    blick: () => ({ von: [0, 1.15, 1], auf: [0, .2, -.1], w: 5.7, h: 7, oben: .13, unten: .05 }),
    start(g) {
      g.haus = S.kot === 'haus'; const q = new T.Group(); if (g.haus) { Spiel.zimmer(g.root, { wand: '#8fd0cb', boden: '#c99b5f', w: 8, d: 9, h: 4.6 }); la(q, M('#ef7a6a', { roughness: .95, art: 'stoff' }), [[.01, .03], [2.1, .03], [2.15, .015]], [0, 0, .5]); la(q, '#fff4e2', [[1.5, .04], [1.75, .04]], [0, 0, .5]); Haus.deko.fenster(q, [0, 3, -4.3], 1.8, '#f7d154'); Haus.deko.topf(q, [-3.1, 0, -3.4], 3, '#f5f0e4'); g.root.add(K.bake(q)); } else Spiel.garten(g.root);
      g.eimer = eimer(g.haus ? '#2b8de6' : '#37b673'); g.eimer.position.set(1.95, 0, -2.5); g.eimer.scale.setScalar(1.05); g.root.add(g.eimer); g.ty = Fig.tyson(); g.ty.scale.setScalar(.8); g.ty.position.set(-1.7, 0, -2.5); g.ty.rotation.y = -.7; g.root.add(g.ty);
      g.vor = K.bake(window.haufen3d()); g.li = []; g.N = g.haus ? 3 : 5; for (let i = 0; i < g.N; i++) this.leg(g); g.fl = []; g.gut = 0; g.last = 0; g.hand = new T.Group(); g.leer = K.bake(g.lv === 4 ? zange() : tuete(Math.min(g.lv, 3))); g.voll = K.bake(tuete(g.lv > 4 ? 5 : g.lv, 1)); g.leer.scale.setScalar(1.45); g.hand.add(g.leer, g.voll); g.hand.position.set(0, .1, 2.2); g.root.add(g.hand); g.uhr = ringel(g.root, '#ffd84a', .5, .62); g.uhr.rotation.x = -1.571; g.flug = [];
      if (g.lv > 4) { g.ro = K.bake(robo()); g.ro.scale.setScalar(1.25); g.ro.position.set(-.9, 0, 2.4); g.root.add(g.ro); g.rl = 0; } if (g.haus) g.N2 = 3; this.zeig(g);
    },
    leg(g, p) { let x, z, v = 0; do { x = zuf(-2, 2); z = zuf(-1.3, 2.3); } while (!p && v++ < 60 && g.li.some(h => Math.hypot(h.x - x, h.z - z) < 1.15)); if (p) { x = p.x; z = p.z; } const m = g.vor.clone(); m.position.set(x, g.haus ? .04 : 0, z); m.rotation.y = zuf(0, 6); m.scale.setScalar(.95); g.root.add(m); const h = { x, z, m, f: 0, weg: 0, fl: fliegen(g.root) }; g.li.push(h); return h; },
    zeig(g) { Spiel.stand(this.zeit(g), g.wisch ? 'Nachwischen' : `${g.gut} von ${g.N}`); },
    down(g, p) { g.fing = p; this.hin(g, p); }, move(g, p, a) { g.fing = p; this.hin(g, p, Math.hypot(p.x - a.x, p.y - a.y)); }, up(g) { g.fing = null; },
    hin(g, p, weg = 0) {
      const b = Spiel.ebene({ x: p.x, y: p.y - 26 }, .2); if (!b) return; g.hand.position.set(klemm(b.x, -2.7, 2.7), .1, klemm(b.z, -2.9, 3.2)); if (!g.wisch || !weg) return;
      for (const f of g.wisch) if (f.a > 0 && Math.hypot(f.x - b.x, f.z - b.z) < .75) { f.a = Math.max(0, f.a - Math.min(26, weg) / (g.lv ? 260 : 420)); f.m.material.opacity = f.a * .85; if (Math.random() < .3) { Spiel.fx.staub(g.hand.position, 1, '#ffffff', .5); Snd.wisch(); } if (!f.a) { f.m.visible = false; Snd.gut(6); Spiel.fx.funken(g.hand.position, 12, ['#ffffff', '#8fd3f5', '#ffd84a'], .5); if (!g.wisch.some(x => x.a > 0)) this.aus(g); } }
    },
    aus(g) { Spiel.ende(klemm(1.2 - g.t / 80, .45, 1), g.haus ? 'Wie neu! Mama hat nichts gemerkt.' : 'Die Wiese ist wieder sauber!'); },
    nimm(g, h, wo) { h.weg = 1; h.fl.forEach(f => f.m.visible = false); g.flug.push({ m: h.m, von: h.m.position.clone(), zu: wo, t: 0 }); Snd.matsch(); Snd.buzz(20); Spiel.wort(eins(['Schwupp!', 'Igitt!', 'Uäh!', 'Hab ich!']), h.m.position); },
    wirf(g, n, von) { g.gut += n; Snd.klack(); Snd.gut(g.gut + 1); Spiel.fx.funken(v3(1.95, 1.3, -2.5), 14, ['#35c97f', '#ffd84a', '#ffffff'], .7); Spiel.wort(n > 1 ? `${n} auf einmal!` : 'Versenkt!', v3(1.7, 1.6, -2.5)); this.zeig(g); if (g.gut < g.N) return; if (!g.haus) return this.aus(g); // Im Haus bleiben Flecken auf dem Teppich
      g.wisch = g.li.map(h => { const m = new T.Mesh(new T.CircleGeometry(.5, 28), new T.MeshBasicMaterial({ color: K.col('#8a5a2c'), transparent: true, opacity: .85, depthWrite: false })); m.rotation.x = -1.571; m.position.set(h.x, .075, h.z); m.scale.set(1, .8, 1); m.renderOrder = 2; g.root.add(m); return { x: h.x, z: h.z, m, a: 1 }; }); g.hand.clear(); const l = new T.Group(); bx(l, '#8fd3f5', [.75, .1, .6], [0, .08, 0], undefined, .04); bx(l, '#ffffff', [.3, .03, .56], [0, .14, 0], undefined, .01); g.hand.add(K.bake(l)); Spiel.tipp('Jetzt noch die Flecken wegwischen!'); this.zeig(g); },
    step(g, dt) {
      const H = g.hand.position, t = g.t; for (const h of g.li) { h.fl.forEach((f, i) => { const a = t * f.s + f.p; f.m.position.set(h.x + Math.cos(a) * .42, .75 + Math.sin(a * 1.7) * .16, h.z + Math.sin(a) * .42); }); if (!h.weg && Math.random() < dt * 1.5) Spiel.fx.staub(v3(h.x, .7, h.z), 1, GRUEN, .35); }
      g.flug = g.flug.filter(f => { f.t = Math.min(1, f.t + dt * 4.5); f.m.position.lerpVectors(f.von, f.zu.position, f.t); f.m.position.y += Math.sin(f.t * Math.PI) * .6; f.m.scale.setScalar(.95 * (1 - f.t * .85)); if (f.t === 1) { g.root.remove(f.m); return false; } return true; });
      const nahT = Math.hypot(H.x - 1.95, H.z + 2.5) < 1.15 && g.last; klapp(g.eimer, dt, nahT || g.auf > t); g.uhr.visible = false;
      if (!g.aus && !g.wisch) {
        if (g.last < PASST[g.lv]) { const R = g.lv > 3 ? 1.15 : .6, h = g.li.filter(h => !h.weg && !h.ro).sort((a, b) => Math.hypot(a.x - H.x, a.z - H.z) - Math.hypot(b.x - H.x, b.z - H.z))[0]; for (const x of g.li) if (x !== h) x.f = 0; if (h && Math.hypot(h.x - H.x, h.z - H.z) < R && g.fing) { h.f += dt / DAUERT[g.lv]; g.uhr.visible = true; g.uhr.position.set(h.x, .8, h.z); g.uhr.scale.setScalar(1.25 - h.f * .6); if (h.f >= 1) { this.nimm(g, h, g.hand); g.last++; if (g.last >= PASST[g.lv]) { Spiel.tipp('Voll! Ab in die Tonne.', 1800); } } } else if (h) h.f = 0; }
        if (nahT) { const n = g.last; g.last = 0; g.auf = t + .5; this.wirf(g, n); }
        if (g.ro && !g.wisch) { const p = g.ro.position, z = g.rl > 1 || !g.li.some(h => !h.weg) ? g.rl ? { x: 1.5, z: -1.9, e: 1 } : null : (g.li.find(h => h.ro && !h.weg) || (h => h && Object.assign(h, { ro: 1 }))(g.li.filter(h => !h.weg).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0])); if (z) { const dx = z.x - p.x, dz = z.z - p.z, d = Math.hypot(dx, dz); g.ro.rotation.y = Math.atan2(dx, dz); if (d > .4) { p.x += dx / d * dt * 2.1; p.z += dz / d * dt * 2.1; if (Math.random() < dt * 14) Spiel.fx.blitz(v3(p.x, .3, p.z), '#ffd84a', .4); } else if (z.e) { const n = g.rl; g.rl = 0; g.auf = t + .5; this.wirf(g, n); } else { this.nimm(g, z, g.ro); g.rl++; } } }
        // Draußen legt Tyson zwischendurch noch einen nach
        if (!g.haus && !g.mehr && g.gut >= 2) { g.mehr = 1; g.ty.position.set(-1.7, 0, -1.9); g.hock = t + 1.3; Spiel.wort('Tyson! Nicht schon wieder!', v3(-.6, 1.7, -1.9), 'rot lang'); Snd.furz(); g.N++; this.leg(g, { x: -1.75, z: -.9 }); this.zeig(g); }
      }
      g.leer && (g.leer.visible = !(g.voll.visible = g.last > 0 && g.lv !== 4)); g.voll.scale.setScalar(1 + g.last * .28); if (!g.fing && !g.wisch) H.y = .1 + Math.sin(t * 3) * .05; g.ty.userData.gl = .6; g.ty.userData.pose(g.aus ? 'jubel' : g.hock > t ? 'hocke' : 'sitzen', t);
    },
    zeit: g => g.wisch ? .75 + g.wisch.reduce((a, f) => a + 1 - f.a, 0) / g.wisch.length * .25 : g.gut / g.N * .75,
  });

  // ---------- Gassi gehen: sechs verschiedene Runden, die sich abwechseln ----------
  // Jede Art hat eigenen Ort, eigenes Licht und eigene Aufgabe. Keine Art kommt zweimal hintereinander, erst wenn alle dran waren, geht es von vorn los.
  // Schwierigkeit D (0 bis 1): wächst mit dem Fortschritt und passt sich an, je nachdem wie gut die letzten Runden dieser Art liefen.
  const REIHE = ['stadt', 'slalom', 'suche', 'nacht', 'regen', 'alarm'], SOLL = [3, 2, 2, 1, 1, 1];
  window.Gassi = { REIHE, nur: '', D: null };
  const waehle = () => { const s = S.gassi ||= {}; s.k ||= {}; s.n ||= {}; if (Gassi.nur) return Gassi.nur; if (!s.l?.length) { const l = misch(REIHE); if (!s.z) l.unshift(...l.splice(l.indexOf('stadt'), 1)); else if (l[0] === s.z) l.push(l.shift()); s.l = l; } return s.z = s.l.shift(); };
  const schwer = g => Gassi.D ?? klemm(g.schwer * .6 + ((S.gassi.k[g.art] ?? .5) - .5) * .6 + Math.min(S.gassi.n[g.art] || 0, 5) * .05, 0, 1);
  const merk = g => { if (g.gemerkt) return; g.gemerkt = 1; const s = S.gassi; s.k[g.art] = klemm((s.k[g.art] ?? .5) + (g.q - .65) * .5, 0, 1); s.n[g.art] = (s.n[g.art] || 0) + 1; };
  // Licht und Himmel je Ort. Wird am Ende zurückgestellt.
  // Umgebungslicht als einfarbige Kugel (gleiche Art Textur wie am Tag, darum kein neues Übersetzen der Shader)
  const UMG = {}, umgebung = c => UMG[c] ||= (() => { const s = new T.Scene(), m = new T.Mesh(new T.SphereGeometry(50, 16, 8), new T.MeshBasicMaterial({ color: K.col(c), side: T.BackSide })); s.add(m); const p = new T.PMREMGenerator(World.r), t = p.fromScene(s, .02).texture; p.dispose(); m.geometry.dispose(); m.material.dispose(); return t; })();
  const stimmung = (g, f, farbe, him, nebel, nah, fern, sky = 1, umg) => { const sc = Spiel.sc, c = farbe && new T.Color(farbe); g.alt = { l: [], fog: [sc.fog.color.clone(), sc.fog.near, sc.fog.far], env: sc.environment }; if (umg && sc.environment) sc.environment = umgebung(umg); sc.traverse(o => { if (o.isLight) { g.alt.l.push([o, o.intensity, o.color.clone()]); o.intensity *= f; if (c) o.color.lerp(c, .45); } }); Optik.him = him; sc.fog.color.set(nebel); sc.fog.near = nah; sc.fog.far = fern; sc.userData.sky = sky; };
  const zurueck = g => { if (!g.alt) return; for (const [o, i, c] of g.alt.l) { o.intensity = i; o.color.copy(c); } Spiel.sc.environment = g.alt.env; const f = Spiel.sc.fog; f.color.copy(g.alt.fog[0]); f.near = g.alt.fog[1]; f.far = g.alt.fog[2]; g.alt = null; };
  // Höchstens eine Meldung: die Tafel oben ersetzt den Hinweis unten
  const sag = (g, t) => { if (t === g.sagt) return; g.sagt = t; Spiel.gui.innerHTML = t ? `<div class="tafel"><b>${t}</b></div>` : ''; if (t) Spiel.tipp(''); };
  const marke = (g, a, b, farbe) => { const m = Spiel.ziel(g.root, a, b, farbe); m.rotation.x = -1.571; return m; };
  // Aufräumen: eigene Materialien und Texturen merken und am Ende freigeben (M() ist geteilt, das bleibt)
  const eig = (g, ...x) => { (g.weg ||= []).push(...x); return x[0]; };
  const markeWeg = (g, m) => { g.root.remove(m); m.traverse(o => o.material?.dispose()); K.trash(m); };
  const plus = (g, t, p) => { g.pk++; if (t) Spiel.wort(t, p); Snd.gut(g.pk + 1); Snd.buzz(15); Spiel.fx.funken(p, 12, ['#ffd84a', '#ffffff', '#35c97f'], .6); };
  const minus = (g, t, p) => { if (g.sagt && innerWidth > innerHeight) sag(g, ''); /* quer: Tafel weg, sonst liegt sie auf dem roten Ausruf */ Spiel.wort(t, p, 'rot lang'); Snd.schlecht(); Snd.buzz(60); };
  // Kind, Tyson (immer mit Windel) und Leine
  const gespann = (g, wx, tx, z = .35) => { g.wer = Fig.mensch(S.wer); g.wer.rotation.y = 1.35; g.wer.position.set(wx, .07, z); g.root.add(g.wer); g.ty = Fig.tyson({ windel: S.wf }); g.ty.scale.setScalar(.78); g.ty.position.set(tx, .07, z); g.root.add(g.ty); g.leine = [...Array(26)].map(() => { const m = new T.Mesh(K.ico(.024, 1), M(g.lv > 1 ? '#ef5d60' : '#8e5c31')); g.root.add(m); return m; }); };
  const leine = (g, hang, i = 0) => { g.wer.updateMatrixWorld(true); g.ty.updateMatrixWorld(true); const a = g.wer.userData.ell[i].localToWorld(v3(0, -.27, .01)), b = g.ty.localToWorld(v3(.62, 1.45, 0)); g.leine.forEach((m, i) => { const k = i / 25; m.position.lerpVectors(a, b, k); m.position.y -= Math.sin(k * Math.PI) * hang; }); };
  const hand = (g, i = 0) => { g.wer.updateMatrixWorld(true); return g.wer.userData.ell[i].localToWorld(v3(0, -.27, .01)); };
  // Werkzeug je Stufe: Tüte, Beutel, Zange oder der goldene Roboter. Ist im Bild, sobald ein Haufen eingepackt wird.
  const werkzeug = g => { g.tut = K.bake(g.lv === 4 ? zange() : g.lv > 4 ? robo() : tuete(Math.min(3, g.lv))); g.tut.visible = false; g.root.add(g.tut); g.hau = K.bake(window.haufen3d()); g.hau.scale.setScalar(.6); g.hau.visible = false; g.root.add(g.hau); g.mk = marke(g, .42, .55); g.mk.visible = false; if (g.lv > 4) { g.ro = K.bake(robo()); g.ro.position.set(-3, .07, .9); g.root.add(g.ro); } };
  const roboHin = (g, x, z, dt) => { if (!g.ro || g.sm) return; const r = g.ro.position, k = Math.min(1, dt * 4); r.x += (x - r.x) * k; r.z += (z - r.z) * k; r.y = .07; };
  // Stufe 4: die Zange greift nach kurzer Zeit von selbst, mit einem Tipp sofort
  const sammeln = (g, p, fertig) => { g.sm = { p: p.clone(), tap: 0, zu: 0, soll: SOLL[g.lv], fertig, auto: g.lv > 4 ? .9 : g.lv === 4 ? 1.4 : 0 }; g.hau.position.copy(p); g.hau.visible = true; sag(g, g.lv > 4 ? 'Der Roboter packt ein!' : g.lv === 4 ? 'Die Zange greift gleich zu. Tipp für schneller!' : SOLL[g.lv] > 1 ? `${SOLL[g.lv]}-mal tippen: Tüte drüber!` : 'Einmal tippen: Schnapp!'); };
  const fertigSammel = g => { const s = g.sm; g.sm = null; g.hau.visible = g.tut.visible = g.mk.visible = false; sag(g, ''); Snd.gut(5); Snd.buzz(15); Spiel.fx.funken(s.p.clone().add(v3(0, .5, 0)), 12, ['#ffd84a', '#ffffff', '#35c97f'], .6); s.fertig(); };
  const tippSammel = g => { const s = g.sm; if (!s || s.auto && g.lv !== 4) return; s.tap++; s.zu = .3; Snd.matsch(); if (s.tap >= s.soll) fertigSammel(g); };
  const schrittSammel = (g, dt) => { const s = g.sm; if (!s) return; g.mk.visible = true; g.mk.position.set(s.p.x, s.p.y + .06, s.p.z); g.mk.scale.setScalar(1 + Math.sin(g.t * 6) * .08); s.zu = Math.max(0, s.zu - dt);
    if (!g.ro) { g.tut.visible = true; g.tut.position.set(s.p.x, s.p.y + .95 - s.tap * .22 - (g.lv === 4 ? (1 - s.auto / 1.4) * .55 : 0) - Math.sin(s.zu / .3 * 3.14) * .25 + Math.sin(g.t * 4) * .04, s.p.z + .15); g.tut.rotation.x = g.lv === 4 ? 0 : Math.PI; }
    else { const r = g.ro.position, k = Math.min(1, dt * 5); r.x += (s.p.x - .6 - r.x) * k; r.z += (s.p.z + .2 - r.z) * k; g.ro.rotation.y = 0; if (Math.random() < dt * 14) Spiel.fx.blitz(v3(r.x, .4, r.z), '#ffd84a', .4); }
    if (s.auto && (s.auto -= dt) <= 0) fertigSammel(g); };
  // Tyson muss: hocken (die Windel bleibt dran), dann einpacken
  const kacken = (g, p, dann, t = 'Kurz warten, Tyson macht sein Geschäft …') => { g.ph = 'kack'; g.kz = 1.3; g.kp = p; g.kdann = dann; sag(g, t); };
  // Tyson muss plötzlich: schnell tippen, sonst geht es in die Windel (dann kommt danach das Wickeln)
  const drang = (g, wo, dann) => { g.ph = 'drang'; g.dz = 2.6 - g.D * 1.1 + (g.lv > 1 ? .7 : 0); g.dwo = wo; g.ddann = dann; Snd.wuff(); sag(g, 'Tyson muss mal! Schnell tippen zum Anhalten!'); };
  const tippDrang = g => { if (g.ph !== 'drang') return false; Snd.klack(); kacken(g, g.dwo(), g.ddann); return true; };
  const schrittDrang = (g, dt) => { if (g.stinkt && Math.random() < dt * 5) Spiel.fx.staub(g.ty.position.clone().add(v3(0, 1, 0)), 1, GRUEN, .5); if (g.ph !== 'drang') return;
    if ((g.dz -= dt) <= 0) { g.ph = 'lauf'; Spiel.unfall = 1; g.stinkt = 1; g.ty.userData.windel(S.wf, 1); Snd.furz(); Snd.buzz([40, 60, 120]); sag(g, ''); minus(g, 'Zu spät! In die Windel!', g.ty.position.clone().add(v3(0, 1.8, 0))); g.ddann?.(1); } };
  const zappel = g => { if (g.ph === 'drang') g.ty.userData.inn.rotation.y = Math.sin(g.t * 14) * .35; };
  const schrittKack = (g, dt) => { if (g.ph !== 'kack') return; g.kz -= dt; if (g.kz < .55 && !g.hau.visible) { g.hau.position.copy(g.kp); g.hau.visible = true; Snd.furz(); } if (g.kz <= 0) { g.ph = 'sammel'; sammeln(g, g.kp, () => { g.ph = 'lauf'; g.kdann?.(); }); } };

  // Kleine Modelle für unterwegs
  const taube = () => { const q = new T.Group(), m = M('#8d94a3', { roughness: .8 }); sp(q, m, .11, [0, .14, 0], [1.4, .9, .9]); sp(q, '#6b7385', .065, [.14, .25, 0]); cy(q, '#e8a33a', [.001, .018, .06, 6], [.22, .24, 0], [0, 0, -1.571]); sp(q, '#3d8a7a', .05, [.09, .2, 0], [1, 1, 1.5]); sp(q, '#1a1210', .014, [.17, .27, .04]); sp(q, '#1a1210', .014, [.17, .27, -.04]); cp(q, '#6b7385', [.04, .12], [-.17, .16, 0], [0, 0, 1.2]); for (const s of [-1, 1]) cy(q, '#e07a6a', [.009, .009, .09, 5], [0, .045, s * .035]); return K.bake(q); };
  const hund3d = (c, f) => { const q = new T.Group(), m = M(c, { roughness: .85 }); cp(q, m, [.2, .55], [0, .45, 0], [0, 0, 1.571]); sp(q, m, .19, [.48, .66, 0]); sp(q, m, .1, [.65, .6, 0], [1.2, .8, .9]); sp(q, '#1a1210', .035, [.76, .62, 0]); for (const s of [-1, 1]) { sp(q, '#1a1210', .025, [.6, .72, s * .1]); sp(q, f, .09, [.42, .74, s * .17], [.6, 1.4, .5], [s * .3, 0, .2]); } for (const x of [-.28, .28]) for (const s of [-1, 1]) cy(q, m, [.05, .045, .4, 8], [x, .2, s * .1]); cp(q, m, [.035, .3], [-.44, .62, 0], [0, 0, .9]); to(q, '#ef5d60', [.13, .025], [.36, .55, 0], [0, 1.571, 0]); return K.bake(q); };
  const radler = () => { const q = new T.Group(), r = M('#1b2033', { roughness: .5 }), f = M('#22a39f', { roughness: .4 }); for (const x of [-.52, .52]) { to(q, r, [.33, .045], [x, .36, 0]); cy(q, K.STEEL, [.02, .02, .1, 6], [x, .36, 0], [1.571, 0, 0]); } cy(q, f, [.03, .03, .9, 8], [0, .62, 0], [0, 0, 1.3]); cy(q, f, [.03, .03, .55, 8], [-.3, .58, 0], [0, 0, -.5]); cy(q, f, [.03, .03, .6, 8], [.42, .62, 0], [0, 0, -.3]); bx(q, '#1b2033', [.24, .05, .12], [-.22, .92, 0], undefined, .02); cy(q, r, [.02, .02, .4, 6], [.5, .95, 0], [1.571, 0, 0]);
    cp(q, M('#ef7a1a', { roughness: .7 }), [.15, .42], [-.12, 1.25, 0], [0, 0, -.45]); sp(q, '#f0be98', .13, [.1, 1.64, 0]); sp(q, '#ffd84a', .15, [.08, 1.7, 0], [1.1, .7, 1]); for (const s of [-1, 1]) { cp(q, '#ef7a1a', [.045, .42], [.22, 1.3, s * .14], [0, 0, -1.15]); cp(q, '#34507e', [.06, .48], [-.12, .78, s * .1], [0, 0, s * .35]); } return K.bake(q); };
  const huetchen = () => { const q = new T.Group(); la(q, M('#ff7a1a', { roughness: .45 }), [[.001, .04], [.26, .04], [.05, .78], [.001, .8]], [0, 0, 0]); to(q, '#ffffff', [.135, .03], [0, .43, 0], [1.571, 0, 0]); bx(q, '#ff7a1a', [.62, .05, .62], [0, .025, 0], undefined, .03); return K.bake(q); };
  const igel = () => { const q = new T.Group(); sp(q, '#6b4a30', .22, [0, .16, 0], [1.3, .8, 1]); for (let i = 0; i < 22; i++) { const a = i * 2.4, b = .3 + (i % 5) * .25; cy(q, '#3a2a1c', [.001, .035, .16, 5], [-.05 + Math.cos(b) * .2 - .05, .16 + Math.sin(b) * .17, Math.sin(a) * .16], [Math.sin(a) * .9, 0, .4 - b * .9]); } sp(q, '#d9b48a', .09, [.26, .12, 0], [1.2, .9, .9]); sp(q, '#1a1210', .03, [.36, .12, 0]); return K.bake(q); };
  const scherben = () => { const q = new T.Group(), m = M('#8fe0b8', { roughness: .05, metalness: .4 }); for (let i = 0; i < 6; i++) ex(q, m, [[0, 0], [.14 + (i % 3) * .04, .02], [.05, .12]], .02, 0, [Math.cos(i * 2.1) * .3, .03, Math.sin(i * 2.1) * .2], [-1.571, 0, i]); cy(q, m, [.06, .07, .2, 10], [.1, .07, .05], [1.571, 0, .4]); return K.bake(q); };
  const laub = i => { const q = new T.Group(), c = ['#d9772b', '#b8452b', '#e8b234', '#8a5a2a']; for (let j = 0; j < 13; j++) { const a = j * 2.4 + i, r = (j % 4) * .13; K.put(q, K.ico(.2 + (j % 3) * .04, 0), M(c[(j + i) % 4], { roughness: .9 }), [Math.cos(a) * r, .12 + (j > 8 ? .18 : 0), Math.sin(a) * r * .8], [a, j, 0], [1, .55, 1]); } return K.bake(q); };
  const schirm = c => { const q = new T.Group(), ge = new T.SphereGeometry(1, 16, 6, 0, 6.283, 0, 1.15); ge.userData.own = true; const d = new T.Mesh(ge, M(c, { roughness: .5, side: T.DoubleSide })); d.scale.set(1, .5, 1); d.castShadow = true; q.add(d); for (let i = 0; i < 8; i++) { const a = i * .785; sp(q, '#ffffff', .03, [Math.cos(a) * .91, .21, Math.sin(a) * .91]); } cy(q, '#1b2033', [.02, .02, .2, 6], [0, .55, 0]); return q; };
  const lampe = () => { const q = new T.Group(); cy(q, '#1b2033', [.05, .055, .32, 12], [0, 0, 0], [0, 0, 1.571]); cy(q, '#ffd84a', [.085, .06, .1, 14], [.2, 0, 0], [0, 0, 1.571]); cy(q, M('#fff6c8', { e: '#ffe9a0' }), [.07, .07, .02, 14], [.255, 0, 0], [0, 0, 1.571]); return K.bake(q); };
  const tuetenSpender = () => { const q = new T.Group(); cy(q, '#3c4a5c', [.05, .05, 1.3, 10], [0, .65, 0]); bx(q, '#37b673', [.5, .6, .26], [0, 1.35, 0], undefined, .06); bx(q, '#ffffff', [.26, .26, .02], [0, 1.4, .135], undefined, .02); sp(q, '#2c7fc0', .08, [0, 1.38, .15], [1, 1.2, .3]); bx(q, '#1b2033', [.3, .04, .1], [0, 1.08, .1], undefined, .01); return K.bake(q); };
  // Straße mit Häusern, Laternen und dem Ziel „Zu Hause“. art: '' (Tag), 'nacht' oder 'regen'
  const FARBE = ['#f2c27a', '#e98d78', '#bfd8e8', '#f5ead2', '#a9cfae', '#f2b5a0', '#d9cdea'];
  const strasse = (g, L, art = '') => {
    const w = g.welt = new T.Group(), q = new T.Group(), nacht = art === 'nacht', nass = art === 'regen', n = Math.ceil((L + 26) / 7.6); g.root.add(w); Spiel.rasen(g.root, nacht ? '#3d5a36' : nass ? '#5f8f45' : '#7cb548', 90);
    bx(q, M(nass ? '#a49d90' : '#cfc8ba', { roughness: nass ? .3 : .95, art: 'putz' }), [L + 40, .1, 2.6], [L / 2, .02, .1], undefined, .02); for (let i = 0; i < (L + 32) / 1.5; i++) bx(q, '#b9b1a2', [.03, .012, 2.6], [-13 + i * 1.5, .072, .1], undefined, .002); bx(q, '#e9e2d4', [L + 40, .16, .16], [L / 2, .05, 1.48], undefined, .03);
    for (let i = 0; i < n; i++) { const c = FARBE[i % 7], x = -9 + i * 7.6, h = 3.4 + (i % 3) * .8, d = ['#a84a38', '#5a6474', '#8a4632'][i % 3]; bx(q, M(c, { roughness: .9, art: 'putz' }), [5.6, h, 3], [x, h / 2, -6.2], undefined, .04); ex(q, M(d, { roughness: .9 }), [[-3.1, 0], [3.1, 0], [2.2, 1.7], [-2.2, 1.7]], 3.5, .03, [x, h - .02, -6.2]);
      for (const k of [-1.7, 1.7]) { K.windowf(q, .95, 1.05, [x + k, 1.5, -4.68]); if (h > 4) K.windowf(q, .95, .95, [x + k, 3.2, -4.68]); if (nacht && (i + (k > 0 ? 1 : 0)) % 3) bx(q, M('#ffd98a', { e: '#ffb347' }), [.8, .9, .02], [x + k, 1.5, -4.6], undefined, .01); }
      bx(q, ['#2f7d4f', '#34507e', '#8e2c2c'][i % 3], [.95, 1.9, .1], [x, .95, -4.66], undefined, .04); sp(q, K.GOLD, .05, [x + .33, .95, -4.58]); K.busch(q, x + 3.8, -3.9, .55, ['#ffd84a', '#ef7a9a', '#ffffff'][i % 3]); if (nass && i % 2) K.put(q, new T.CircleGeometry(.7, 20), M('#6d8fb3', { roughness: .05, metalness: .3 }), [x + 2, .08, 1.0], [-1.571, 0, 0], [1.4, .7, 1]); }
    for (let i = 0; i < n; i++) { const x = -6 + i * 7.6, an = !nacht || i % 3 !== 2; cy(q, '#2a3040', [.04, .06, 2.9, 12], [x, 1.45, -1.9]); sp(q, an ? M('#fff1c9', { e: '#ffd27a' }) : M('#4a5060', { roughness: .4 }), .17, [x, 3, -1.9]); cy(q, '#2a3040', [.2, .04, .08, 18], [x, 3.17, -1.9]);
      if (nacht && an) { const p = new T.Mesh(new T.CircleGeometry(1.5, 28), eig(g, new T.MeshBasicMaterial({ color: K.col('#ffcf7a'), transparent: true, opacity: .2, depthWrite: false, blending: T.AdditiveBlending }))); p.geometry.userData.own = true; p.rotation.x = -1.571; p.position.set(x, .09, -1.1); p.scale.set(1, .75, 1); q.add(p); sp(q, eig(g, new T.MeshBasicMaterial({ color: K.col('#ffd27a'), transparent: true, opacity: .3, depthWrite: false, blending: T.AdditiveBlending })), .45, [x, 3, -1.9]); } }
    w.add(K.bake(q));
    { const z = new T.Group(); for (const s of [-1, 1]) cy(z, '#ffffff', [.05, .05, 1.2, 10], [s * .8, .6, 0]); bx(z, '#f0524f', [2, .6, .1], [0, 1.35, 0], undefined, .05); w.add(z); z.position.set(L, 0, -1.2); const t = K.tex(256, 76, (c, W, H) => { c.fillStyle = '#f0524f'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = '800 46px Nunito,sans-serif'; c.textAlign = 'center'; c.fillText('Zu Hause', W / 2, 54); }), m = new T.Mesh(new T.PlaneGeometry(1.85, .55), eig(g, new T.MeshBasicMaterial({ map: t }), t)); m.geometry.userData.own = true; m.position.set(0, 1.35, .06); z.add(m); }
  };
  const katze = () => { const q = new T.Group(), c = M('#f0913a', { roughness: .8 }), h = '#fff1dc'; sp(q, c, .26, [0, .28, 0], [.9, 1.1, .9]); sp(q, c, .19, [-.08, .66, 0]); for (const s of [-1, 1]) { cy(q, c, [.001, .075, .15, 12], [-.06, .86, s * .1]); sp(q, '#1a1210', .026, [-.25, .69, s * .07]); } sp(q, h, .09, [-.2, .6, 0], [.8, .7, 1.1]); sp(q, '#e8798a', .022, [-.28, .63, 0]); sp(q, h, .15, [-.14, .28, 0], [.8, 1.2, .9]); cp(q, c, [.05, .5], [.26, .4, 0], [0, 0, -.5]); return K.bake(q); };
  const ART = {};

  // ---------- 1. Stadtrunde: halten = laufen, loslassen = stehen bleiben. Viele verschiedene Hindernisse ----------
  ART.stadt = {
    tipp: g => 'Stadtrunde: Finger halten heißt laufen. Loslassen heißt stehen bleiben.' + (g.lv > 4 ? ' Der Roboter packt Haufen ein.' : g.lv > 1 ? ' Die lange Leine gibt dir mehr Zeit.' : ''),
    blick: () => ({ von: [.1, .28, 1], auf: [1.2, 1.25, 0], w: 6, h: 5.6, oben: .2, unten: .1 }),
    // Reihenfolge der Hindernisse: erst leicht, später mehr und schnellere
    plan(D) {
      const n = 7 + Math.round(D * 5), ab = 8.5 - D * 2.5, pool = ['baum', 'katze', 'tauben', 'pfuetze', ...(D > .12 ? ['hund'] : []), ...(D > .28 ? ['rad'] : [])], l = Array(n).fill(''); l[0] = 'baum'; l[1] = 'drang'; l[3] = 'tonne'; if (n > 9) { l[n - 4] = 'drang'; l[n - 2] = 'tonne'; }
      let p = misch(pool), k = 0; for (let i = 0; i < n; i++) if (!l[i]) { let a = p[k++ % p.length]; if (a === l[i - 1]) a = p[k++ % p.length]; l[i] = a; } return l.map((art, i) => ({ art, x: 12 + i * ab + zuf(-.5, .5), z: 0 }));
    },
    start(g) {
      g.li = this.plan(g.D); g.ZIEL = g.li[g.li.length - 1].x + 7; strasse(g, g.ZIEL); const w = g.welt;
      for (const e of g.li) { const o = new T.Group(); e.o = o; o.position.x = e.x; w.add(o);
        if (e.art === 'baum') { const b = new T.Group(); cy(b, '#7a5230', [.15, .22, 1.9, 14], [0, .95, 0]); for (const [a, c, r] of [[0, 2.5, .85], [-.55, 2.1, .6], [.6, 2.2, .62], [.1, 3, .6]]) K.put(b, K.ico(r, 2), M('#5aa043', { roughness: 1 }), [a, c, 0]); bx(b, '#8e5c31', [1.1, .12, 1], [0, .08, 0], undefined, .04); o.add(K.bake(b)); o.position.z = -1.05; }
        else if (e.art === 'tonne') { e.eimer = eimer(); o.add(e.eimer); o.position.z = -.85; }
        else if (e.art === 'katze') { e.k = katze(); e.k.scale.setScalar(1.15); o.add(e.k); o.position.z = -.1; }
        else if (e.art === 'tauben') { const tb = taube(); e.v = [0, 1, 2, 3].slice(0, 3 + (g.D > .4 ? 1 : 0)).map(i => { const m = tb.clone(); m.position.set(i * .5 - .6, .07, .1 + (i % 2) * .5); m.rotation.y = i % 2 ? Math.PI : 0; o.add(m); return m; }); }
        else if (e.art === 'hund') { e.h = hund3d(['#d9b48a', '#2a2420', '#f5f0e4'][Math.floor(zuf(0, 3))], '#5a4030'); e.h.rotation.y = Math.PI; o.add(e.h); o.position.z = .95; e.x += 4; o.position.x = e.x; }
        else if (e.art === 'rad') { e.r = radler(); e.r.rotation.y = Math.PI; o.add(e.r); o.position.z = 1.05; e.x += 8; o.position.x = e.x; }
        else if (e.art === 'pfuetze') { K.put(o, new T.CircleGeometry(.75, 24), M('#6d8fb3', { roughness: .05, metalness: .3 }), [0, .085, .3], [-1.571, 0, 0], [1.5, .75, 1]).geometry.userData.own = true; } }
      gespann(g, -1.15, 1.05); werkzeug(g); g.sack = K.bake(tuete(Math.min(g.lv, 3), 1)); g.sack.scale.setScalar(.75); g.sack.visible = false; g.root.add(g.sack);
      g.ring = marke(g, .62, .78); g.jagd = 0; g.px = 0; g.pk = 0; g.max = g.li.length; g.ph = 'lauf'; g.v = 0; g.geh = false; g.vmax = 3 + g.D * 1.4; Spiel.stand(0, `0 von ${g.max}`); Spiel.unfall = 0;
    },
    down(g) { if (g.sm) return tippSammel(g); g.geh = true; }, up(g) { g.geh = false; }, taste(g, k) { if (k !== ' ' && k !== 'ArrowRight') return; if (g.sm) tippSammel(g); else g.geh = !g.geh; },
    step(g, dt) {
      const t = g.t, ty = g.ty, TX = 1.05, D = g.D, lang = g.lv > 1, ruck = g.jagd > 0, geht = (g.geh || ruck) && g.ph === 'lauf' && !g.aus; g.jagd -= dt; g.v += ((geht ? (ruck ? 4.5 : g.vmax) : 0) - g.v) * Math.min(1, dt * 12); if (g.ph === 'lauf') g.px += g.v * dt; g.welt.position.x = -g.px;
      const steht = !geht && g.ph === 'lauf'; let art = ruck ? 'rennen' : g.v > .6 ? 'gehen' : '', dreh = 0, hinweis = '', halt = false, lauf = false; g.ring.visible = false;
      const ring = (x, z, gruen) => { if (g.ring.visible) return; g.ring.visible = true; g.ring.position.set(x, .12, z); g.ring.userData.ring.material.color.set(gruen ? '#35e07f' : Spiel.ZF); }, sage = h => { hinweis ||= h; };
      for (const e of g.li) {
        const d = e.x - g.px - TX, dw = e.x - g.px + 1.15, P = v3(1, 1.9, .5);
        if (e.art === 'baum' && !e.weg) { if (d < 3 && d > -1.4) { ring(d, .35, e.z); sage('Tyson will schnüffeln. Am Baum loslassen!'); } if (Math.abs(d) < .5) halt = true; const R = lang ? 1.5 : .85; if (Math.abs(d) < R && steht) { e.z += dt; art = 'fressen'; if (Math.random() < dt * 5) Snd.wisch(); if (e.z > .9 + D * .5) { e.weg = 1; plus(g, 'Schnüffel!', P); } } else if (d < -1.5) { e.weg = 1; minus(g, 'Schade, vorbei!', P); } }
        if (e.art === 'drang' && !e.weg) { const ab = (lang ? 5.6 : 4) * (1 - D * .25); if (d < ab && d > -.2) { dreh = 1; sage('Tyson dreht sich im Kreis. Er muss! Loslassen!'); if (!e.ruf) { e.ruf = 1; Snd.wuff(); } if (d < ab - .4) halt = true; if (steht && d < ab - .3) { e.weg = 1; plus(g, 'Guter Platz!', P); kacken(g, v3(.28, .07, .35), () => { g.beutel = 1; }); } } else if (d <= -.2) { e.weg = 1; Spiel.unfall = 1; Snd.furz(); Snd.buzz([40, 60, 120]); ty.userData.windel(S.wf, 1); g.stinkt = 1; minus(g, 'Zu spät! In die Windel!', P); } }
        if (e.art === 'tonne') { klapp(e.eimer, dt, g.beutel && Math.abs(dw) < 2.2 || e.wurf); if (!e.weg && !g.beutel && dw < 2 && g.ph === 'lauf') { e.weg = 1; g.max--; } if (g.beutel && !e.weg) { if (Math.abs(dw) < 3.2) { ring(e.x - g.px, -.4); sage('Vor der Tonne loslassen!'); } if (Math.abs(dw) < .8) halt = true; if (steht && Math.abs(dw) < (lang ? 2.2 : 1.6)) { e.weg = 1; e.wurf = .001; g.beutel = 0; Snd.wusch(); } else if (dw < -2) { e.weg = 1; g.beutel = 0; minus(g, 'Tonne verpasst!', P); } }
          if (e.wurf && e.wurf < 1) { e.wurf = Math.min(1, e.wurf + dt * 1.7); const k = e.wurf, z = v3(e.x - g.px, .8, -.85); g.sack.visible = true; g.sack.position.lerpVectors(v3(-.9, 1, .55), z, k); g.sack.position.y += Math.sin(k * Math.PI) * 1.2; g.sack.rotation.z = k * 7; if (k === 1) { e.wurf = 0; g.sack.visible = false; Snd.klack(); plus(g, 'Versenkt!', z.add(v3(0, .9, .6))); } } }
        if (e.art === 'katze' && !e.weg2) { const k = e.k; if (e.weg) { e.o.position.x += dt * 6.5; e.o.position.z -= dt * 2.2; k.position.y = Math.abs(Math.sin(t * 13)) * .3; k.rotation.y = Math.PI - .3; if ((e.z += dt) > 2) { e.weg2 = 1; e.o.visible = false; } } else if (d < 4.6) { sage('Eine Katze! Loslassen, bis sie weg ist!'); halt = true; const nah = d < 1.3; if (!nah) { e.x -= dt * (3.2 + D * 1.5); e.o.position.x = e.x; } k.position.y = nah ? 0 : Math.abs(Math.sin(t * 11)) * .12; if (steht) { if (nah) e.z += dt; if (e.z > .9) { e.weg = 1; e.z = 0; plus(g, 'Brav, Tyson!', P); } } else if ((e.lauf = (e.lauf || 0) + dt) > (lang ? 2 : 1.4) * (1 - D * .3)) { e.weg = 1; e.z = 0; Snd.wuff(); minus(g, 'Wuff wuff wuff!', P); } } }
        if (e.art === 'tauben') { if (e.flug) { e.flug += dt; e.v.forEach((m, i) => { m.position.y += dt * (2.5 + i * .4); m.position.z -= dt * 2; m.position.x += dt * (i % 2 ? -1.5 : 1.5); m.rotation.z = Math.sin(t * 30) * .3; }); if (e.flug > 1.8) e.o.visible = false; }
          else { e.v.forEach((m, i) => { m.rotation.z = Math.max(0, Math.sin(t * 4 + i * 2)) * -.6; }); if (d < 4.5 && d > -1) { sage('Tauben! Loslassen, bis sie wegfliegen.'); if (d < 3) halt = true; if (steht && d < 3) { e.z += dt; if (e.z > .7 + D * .4) { e.flug = .01; e.weg = 1; Snd.wusch(); plus(g, 'Tschüss, Tauben!', P); } } else if (!steht && d < .8) { e.flug = .01; e.weg = 1; g.jagd = .6; Snd.wuff(); Snd.wusch(); minus(g, 'Tyson jagt die Tauben!', P); } } } }
        if (e.art === 'hund') { if (d < 7.5) { e.x -= dt * (1.1 + D * .9); e.o.position.x = e.x; e.h.position.y = Math.abs(Math.sin(t * 9)) * .05; } if (!e.weg) { if (d < 6 && d > -1.8) sage('Ein anderer Hund kommt. Loslassen und vorbeilassen!'); if (d < 3.2 && d > -1.8) halt = true; if (Math.abs(d) < 1.3 && g.v > .6) { e.weg = 1; g.jagd = .4; Snd.wuff(); minus(g, 'Wuff! Tyson zerrt an der Leine!', P); } else if (d < -1.8) { e.weg = 1; plus(g, 'Brav vorbeigelassen!', P); } } if (d < -9) e.o.visible = false; }
        if (e.art === 'rad') { const warn = lang ? 15 : 12; if (d < warn + 2) { e.x -= dt * (3 + D * 2.5); e.o.position.x = e.x; } if (!e.weg) { if (d < warn) { sage('Kling kling! Ein Fahrrad! Loslassen!'); if (!e.ruf) { e.ruf = 1; Snd.klingel(); } } if (d < 7 && d > -1) halt = true; if (Math.abs(d) < .9) { e.weg = 1; if (g.v > .6) { e.weich = 1; minus(g, 'Vorsicht! Fast zusammengestoßen!', P); } else plus(g, 'Danke!', v3(1.5, 2.2, 1)); } } if (e.weich) e.o.position.z = Math.min(2.2, e.o.position.z + dt * 3); if (d < -12) e.o.visible = false; }
        if (e.art === 'pfuetze' && !e.weg) { if (d < 2.5 && d > -.9) sage('Pfütze! Finger draufhalten, weiterlaufen!'); if (Math.abs(d) < 1) lauf = true; if (Math.abs(d) < .85 && steht) { if ((e.z += dt) > .35) { e.weg = 1; Snd.wasser(); Spiel.fx.staub(v3(1, .3, .5), 14, '#8fc4f0', 1); minus(g, 'Platsch! Tyson springt in die Pfütze!', P); } } else if (d < -1) { e.weg = 1; plus(g, 'Trocken vorbei!', P); } }
      }
      g.halt = halt && !lauf; schrittKack(g, dt); if (g.ph === 'kack') { art = 'hocke'; ty.userData.windel(S.wf, g.stinkt); } schrittSammel(g, dt); roboHin(g, -2.2, .9, dt);
      if (g.ph === 'lauf') sag(g, hinweis);
      ty.rotation.y = dreh ? ty.rotation.y + dt * 6 : ty.rotation.y * Math.max(0, 1 - dt * 8); if (dreh) { ty.rotation.y %= 6.283; art = 'gehen'; } ty.userData.gl = .8; ty.userData.pose(g.aus ? 'jubel' : art, t * (art === 'gehen' ? 1.7 : 1)); g.wer.userData.pose(g.aus ? 'jubel' : g.v > .6 ? 'gehen' : '', t * 7.5);
      if (g.stinkt && Math.random() < dt * 5) Spiel.fx.staub(v3(.4, 1.1, .4), 1, GRUEN, .5); if (g.beutel && !g.sack.visible) { g.sack.visible = true; } if (g.beutel) { g.sack.position.set(-.85, .55 + Math.sin(t * 7) * .03, .75); g.sack.rotation.z = Math.sin(t * 6) * .12; }
      leine(g, g.v > .6 ? .12 : .42);
      Spiel.stand(g.px / g.ZIEL, `${g.pk} von ${g.max}`); if (!g.aus && g.px > g.ZIEL - 1) { sag(g, ''); g.geh = false; Spiel.ende(g.pk / Math.max(1, g.max), g.pk >= g.max ? 'Perfekte Runde! Alles richtig gemacht.' : Spiel.unfall ? 'Puh, jetzt braucht Tyson eine neue Windel.' : 'Das hat Tyson gutgetan!'); }
    },
  };

  // ---------- 2. Hütchen-Slalom im Park: wischen lenkt Tyson durch die pinken Kreise ----------
  ART.slalom = {
    tipp: g => 'Wisch nach links und rechts: Tyson muss durch jeden pinken Kreis.' + (g.lv > 4 ? ' Der Roboter fährt vor.' : g.lv ? ' Deine Ausrüstung macht die Kreise größer.' : ''),
    blick: g => ({ von: [0, .8, 1], auf: [g.x * .35, .4, g.z - 2.6], w: 6.6, h: 7.6, oben: .14, unten: .2 }),
    start(g) {
      stimmung(g, 1.08, '#fff2c8', ['#3f97e6', '#dff2ff'], '#d5ecfa', 30, 120); const D = g.D, n = 8 + Math.round(D * 6), ab = 5.6 - D * 1.6, L = n * ab + 16, q = new T.Group(); g.ZIEL = -(n * ab + 9);
      Spiel.rasen(g.root, null, 70).position.z = -L / 2; bx(q, M('#d8c7a0', { roughness: 1 }), [4.6, .04, L + 14], [0, .02, -L / 2 + 4], undefined, .02);
      for (let z = 6; z > -L - 6; z -= 6.5) { K.tree(q, -5.8 - Math.abs(Math.sin(z)) * 2, z, 1.3); K.tree(q, 5.8 + Math.abs(Math.cos(z)) * 2, z - 3, 1.3); K.busch(q, -3.4, z - 2, .5, ['#ffd84a', '#ef7a9a', '#ffffff'][Math.abs(Math.round(z)) % 3]); K.busch(q, 3.5, z - 5, .45); }
      { const t = new T.Group(); for (const s of [-1, 1]) cy(t, '#ffffff', [.06, .06, 2.4, 10], [s * 2.2, 1.2, 0]); bx(t, '#35c97f', [4.6, .5, .1], [0, 2.3, 0], undefined, .05); t.position.z = g.ZIEL; q.add(t); }
      g.root.add(K.bake(q)); const hu = huetchen(), W = 1 + g.lv * .1;
      g.li = [...Array(n)].map((_, i) => { const s = i % 2 ? 1 : -1, x = D > .3 ? s * zuf(.1, 1) * D * 1.3 : 0, z = -6 - i * ab, m = hu.clone(); /* schwerer: die Hütchen rücken nach außen, der Zickzack wird breiter */ m.position.set(x, 0, z); g.root.add(m); const r = marke(g, .34 * W, .48 * W); r.position.set(x + s * 1.05, .09, z); r.traverse(o => { if (o.material) o.material.depthTest = true; }); return { x, z, s, m, r, R: .48 * W }; });
      g.mussBei = Math.floor(n / 2); g.x = 0; g.tx = 0; g.z = 2; g.pk = 0; g.max = n + 1; g.ph = 'lauf'; g.vz = 0; g.vmax = 2.3 + D * 2.2; g.zerr = 0; g.zw = 4;
      gespann(g, 0, 0); g.wer.rotation.y = Math.PI; g.ty.rotation.y = 1.571; werkzeug(g); if (g.ro) g.pkt = [0, 1, 2].map(() => Spiel.zielpunkt(g.root, .08)); Spiel.stand(0, `0 von ${g.max}`);
    },
    zieh(g, p) { g.tx = klemm((p.x / Spiel.host.clientWidth - .5) * 6.4, -2.6, 2.6); },
    down(g, p) { if (g.sm) return tippSammel(g); if (tippDrang(g)) return; this.zieh(g, p); }, move(g, p) { if (!g.sm) this.zieh(g, p); }, taste(g, k) { if (k === ' ') { if (g.sm) tippSammel(g); else tippDrang(g); } if (k === 'ArrowLeft') g.tx = Math.max(-2.6, g.tx - 1.1); if (k === 'ArrowRight') g.tx = Math.min(2.6, g.tx + 1.1); },
    step(g, dt) {
      const t = g.t, D = g.D, ty = g.ty; let art = '';
      if ((g.ph === 'lauf' || g.ph === 'drang') && !g.aus) { g.vz = Math.min(g.vmax, g.vz + dt * 2.5); g.z -= g.vz * dt; art = 'rennen';
        // Tyson ist frech: ab und zu zieht er zur Seite, weil er ein Eichhörnchen sieht
        if (D > .25 && (g.zw -= dt) < 0) { g.zw = zuf(4, 7) - D * 2; g.zerr = .7; g.zs = Math.random() < .5 ? -1 : 1; Snd.wuff(); Spiel.wort('Eichhörnchen!', v3(g.x + g.zs * 2.2, 2.6, g.z - 1.5)); }
        const vx = (g.tx - g.x) * Math.min(1, dt * (3 + g.lv * .7)) + (g.zerr > 0 ? g.zs * dt * (1.5 + D * 2) : 0); g.zerr -= dt; g.x = klemm(g.x + vx, -2.8, 2.8); ty.rotation.y = 1.571 - klemm(vx / Math.max(.01, g.vz * dt), -1, 1) * .6;
        for (const [i, e] of g.li.entries()) { if (e.weg || g.z > e.z) continue; e.weg = 1; e.r.visible = false; const dx = g.x - e.x, P = v3(g.x, 1.6, g.z - .5);
          if (Math.abs(dx) < .42 - g.lv * .035) { e.um = 1; Snd.klack(); minus(g, 'Umgerannt!', P); } else if (Math.abs(g.x - e.x - e.s * 1.05) < e.R + .06) plus(g, eins(['Super!', 'Genau durch!', 'Klasse!']), P); else minus(g, Math.sign(dx) === e.s ? 'Am Kreis vorbei!' : 'Falsche Seite!', P);
          if (i === g.mussBei) drang(g, () => v3(g.x, .02, g.z + .75), u => { if (!u) plus(g, 'Gut angehalten!', v3(g.x, 1.4, g.z)); }); } }
      if (g.ph === 'kack' || g.ph === 'sammel') { g.vz = 0; art = g.ph === 'kack' ? 'hocke' : ''; }
      for (const e of g.li) if (e.um && e.m.rotation.z > -1.4) { e.m.rotation.z -= dt * 6; e.m.position.y = .2; }
      schrittDrang(g, dt); schrittKack(g, dt); schrittSammel(g, dt); ty.position.set(g.x, .02, g.z);
      if (g.ro) { const nx = g.li.find(e => !e.weg), z = nx ? v3(nx.x + nx.s * 1.05, 0, nx.z) : v3(0, 0, g.ZIEL); roboHin(g, z.x, z.z + .5, dt); g.pkt.forEach((m, i) => { m.visible = !!nx && !g.sm; m.position.lerpVectors(v3(g.x, .3, g.z - .6), v3(z.x, .3, z.z), (i + 1) / 3.5); }); }
      const w = g.wer.position; w.x += (g.x - w.x) * Math.min(1, dt * 3); w.z = g.z + 2.1; w.y = .02; g.wer.userData.pose(g.aus ? 'jubel' : g.vz > .5 ? 'gehen' : '', t * 7.5); ty.userData.gl = .85; ty.userData.pose(g.aus ? 'jubel' : art, t * .8); zappel(g); leine(g, .15);
      Spiel.stand((2 - g.z) / (2 - g.ZIEL), `${g.pk} von ${g.max}`); if (!g.aus && g.z < g.ZIEL) { sag(g, ''); Spiel.ende(g.pk / g.max, g.pk >= g.max ? 'Alle Hütchen perfekt!' : g.pk > g.max * .6 ? 'Toller Slalom!' : 'Puh, das war kurvig!'); }
    },
  };

  // ---------- 3. Schnüffel-Suche: Tyson sucht seinen Ball unter den Laubhaufen. Heiß oder kalt? ----------
  const SPUR = [['Heiß!', '#ff3b3b'], ['Warm', '#ffa23a'], ['Kalt', '#4aa3ff']];
  ART.suche = {
    dauer: g => Math.round(80 - g.D * 22),
    tipp: g => 'Tipp auf einen Laubhaufen: Dort sucht Tyson seinen Ball. Die Nase oben zeigt, wie oft noch.' + (g.lv > 4 ? ' Der Roboter zeigt die Richtung.' : g.lv ? ' Er schnüffelt im pinken Kreis mit.' : ''),
    blick: () => ({ von: [0, 1.15, 1], auf: [0, 0, -.7], w: 8, h: 7.6, oben: .16, unten: .04 }),
    start(g) {
      stimmung(g, .9, '#ffbf85', ['#8fbfe8', '#ffe0bd'], '#f3dcc2', 14, 60); const D = g.D, n = 6 + Math.round(D * 6), q = new T.Group(); Spiel.garten(g.root); for (const [x, z] of [[-4.6, 2.6], [4.7, 2.2], [-4.9, -1.5], [4.9, -2.2]]) K.busch(q, x, z, .8, ['#ffffff', '#ef7a9a'][Math.abs(x) > 4.75 ? 1 : 0]); g.root.add(K.bake(q));
      g.li = []; for (let i = 0, v = 0; i < n && v < 400; v++) { const x = zuf(-3.4, 3.4), z = zuf(-4.3, 1.4); if (g.li.some(s => Math.hypot(s.x - x, s.z - z) < 1.35)) continue; const m = laub(i); m.position.set(x, 0, z); m.rotation.y = zuf(0, 6); m.scale.setScalar(1.25); g.root.add(m); g.li.push({ x, z, m, i: i++ }); }
      g.R = 3 + (D > .5 ? 1 : 0); g.runde = 0; g.pk = 0; g.bonus = 0; g.ph = 'wahl'; gespann(g, 0, .9, 2.9); g.wer.rotation.y = Math.PI; g.ty.position.set(.9, .02, 2.4); g.ty.rotation.y = 1.571; g.leine.forEach(m => m.visible = false); werkzeug(g);
      g.ball = K.bake(window.wurfding(1)); g.ball.visible = false; g.root.add(g.ball); g.kreis = marke(g, 1, 1.12); g.kreis.visible = false; g.spur = []; if (g.ro) { g.pkt = [0, 1, 2].map(() => Spiel.zielpunkt(g.root, .08)); }
      const k = misch(g.li); g.hf = g.li.length > 6 ? k[0] : null; this.runde(g); Spiel.stand(0, `0 von ${g.R}`);
    },
    runde(g) { for (const s of g.spur) markeWeg(g, s); g.spur = []; g.hinw = null; for (const s of g.li) s.zu = 0; const l = g.li.filter(s => s !== g.ball.s && s !== g.hf); g.ball.s = eins(l.length ? l : g.li.filter(s => s !== g.hf)); g.ball.visible = false; g.vers = Math.max(3, 5 + (g.lv > 1 ? 1 : 0) - Math.round(g.D * 2)); g.ph = 'wahl'; },
    down(g, p) { if (g.sm) return tippSammel(g); if (g.ph !== 'wahl' || g.aus) return; let b = null, bd = 85; for (const s of g.li) { if (s.zu) continue; const [x, y] = Spiel.ort(v3(s.x, .3, s.z)), d = Math.hypot(x - p.x, y - p.y); if (d < bd) { bd = d; b = s; } } if (!b) return;
      if (g.D > .45 && Math.random() < .22) { const o = g.li.filter(s => !s.zu && s !== b && s !== g.ball.s); if (o.length) { b = eins(o); Spiel.wort('Tyson will woanders hin!', v3(g.ty.position.x, 1.6, g.ty.position.z), 'lang'); g.frei = 1; } }
      g.ziel = b; g.ph = 'lauf'; Snd.klack(); },
    pruef(g, s) {
      const r = g.lv ? 1.4 + g.lv * .08 : 0, nah = g.li.filter(o => o === s || Math.hypot(o.x - s.x, o.z - s.z) < r), P = v3(s.x, 1.5, s.z);
      if (r) { g.kreis.visible = true; g.kreis.position.set(s.x, .08, s.z); g.kreis.scale.setScalar(Math.max(.4, r)); g.kreis.userData.t = 1.2; }
      if (nah.includes(g.ball.s)) { const b = g.ball.s; b.zu = 1; g.ziel = b; g.ball.visible = true; g.ball.position.set(b.x, .35, b.z); g.ph = b === s ? 'bring' : 'hol'; Snd.gut(g.pk + 3); Snd.wuff(); Spiel.fx.staub(v3(b.x, .4, b.z), 16, '#d9772b', 1); Spiel.fx.funken(P, 14, ['#ffd84a', '#ffffff', '#35c97f'], .6); Spiel.wort(b === s ? 'Gefunden!' : 'Daneben gefunden!', P); return; }
      if (g.hf && nah.includes(g.hf) && !g.hfWeg) { const h = g.hf; h.zu = g.hfWeg = 1; g.ph = 'sammel'; Spiel.wort('Igitt! Ein fremder Haufen.', v3(h.x, 1.5, h.z), 'lang'); g.hau.position.set(h.x, .02, h.z); g.hau.visible = true; sammeln(g, v3(h.x, .02, h.z), () => { g.bonus = 1; g.ph = 'wahl'; Spiel.wort('Danke! Zählt extra.', v3(h.x, 1.5, h.z)); }); for (const o of nah) o.zu = 1; return; }
      for (const o of nah) o.zu = 1; const d = Math.hypot(s.x - g.ball.s.x, s.z - g.ball.s.z), sw = g.D > .8, i = sw ? (d < 2.4 ? 1 : 2) : d < 1.7 ? 0 : d < 3.2 ? 1 : 2, [txt, c] = SPUR[i];
      for (const o of nah) { const m = marke(g, .55, .68, o === s ? c : '#9aa3ad'); m.position.set(o.x, .07, o.z); g.spur.push(m); } g.hinw = { s, i }; Spiel.wort(txt, P); i > 1 ? Snd.klack() : Snd.gut(i ? 1 : 3); if (!g.frei) g.vers--; g.frei = 0; g.ph = 'wahl';
      if (g.vers <= 0) { const b = g.ball.s; g.ball.visible = true; g.ball.position.set(b.x, .35, b.z); b.zu = 1; g.ziel = b; g.ph = 'hol'; g.nix = 1; Spiel.wort('Hier war er! Tyson hat ihn allein gefunden.', v3(b.x, 1.5, b.z), 'rot lang'); }
    },
    step(g, dt) {
      const t = g.t, ty = g.ty, p = ty.position; let art = '';
      const hin = (x, z, v) => { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d < .12) return true; ty.rotation.y = Math.atan2(-dz, dx); const s = Math.min(d, dt * v); p.x += dx / d * s; p.z += dz / d * s; art = v > 3 ? 'rennen' : 'gehen'; return false; };
      if (g.ph === 'lauf' && hin(g.ziel.x + .75, g.ziel.z + .25, 4.5 + g.D * 1.5)) { g.ph = 'schnueff'; g.sz = .75; }
      if (g.ph === 'schnueff') { art = 'fressen'; ty.rotation.y = Math.PI; g.sz -= dt; if (Math.random() < dt * 8) { Snd.wisch(); Spiel.fx.staub(v3(g.ziel.x, .3, g.ziel.z), 1, '#d9772b', .6); } if (g.sz <= 0) this.pruef(g, g.ziel); }
      if (g.ph === 'hol' && hin(g.ziel.x + .75, g.ziel.z + .25, 4.5)) g.ph = 'bring';
      if (g.ph === 'bring' && !g.aus) { g.ball.position.copy(p).add(v3(Math.cos(ty.rotation.y) * .95, .62, -Math.sin(ty.rotation.y) * .95)); if (hin(.9, 2.4, 4.5)) { ty.rotation.y = 1.571; g.ball.visible = false; g.runde++; if (!g.nix) plus(g, '', v3(0, 2.2, 2.6)); g.nix = 0; if (g.runde >= g.R) return Spiel.ende(klemm(g.pk / g.R + g.bonus * .1, 0, 1), g.pk >= g.R ? 'Super Spürnase! Alle Bälle gefunden.' : 'Tyson hat seine Bälle wieder!'); this.runde(g); } }
      if (g.kreis.visible && (g.kreis.userData.t -= dt) < 0) g.kreis.visible = false;
      schrittSammel(g, dt); if (g.ph === 'sammel') art = ''; roboHin(g, -1.4, 2.6, dt);
      if (g.ro && g.ball.s) { const b = g.ball.s, a = Math.atan2(b.z - 2.4 + Math.sin(b.i * 7) * .9, b.x + 1.4 + Math.cos(b.i * 5) * .9); g.ro.rotation.y = -a + 1.571; g.pkt.forEach((m, i) => { m.visible = g.ph === 'wahl'; m.position.set(-1.4 + Math.cos(a) * (i + 1) * .55, .3, 2.6 + Math.sin(a) * (i + 1) * .55); }); }
      for (const s of g.li) s.m.position.y = s.zu ? -.06 : 0; ty.userData.gl = .9; ty.userData.pose(g.aus ? 'jubel' : art, t * (art === 'rennen' ? 1 : 1.7)); g.wer.userData.pose(g.aus ? 'jubel' : g.ph === 'wahl' ? '' : 'winken', t * 3);
      Spiel.stand(g.runde / g.R, `${g.pk}/${g.R} · 👃${g.vers}`);
    },
    zeit: g => g.pk / g.R,
  };

  // ---------- 4. Nachtrunde: mit der Taschenlampe alles finden, bevor Tyson hinkommt ----------
  ART.nacht = {
    tipp: g => 'Nachtrunde: Zeig mit dem Finger, wohin die Lampe leuchtet. Leuchte alles an, bevor Tyson hinkommt!' + (g.lv > 4 ? ' Der Roboter leuchtet mit.' : g.lv ? ' Deine Lampe leuchtet breiter.' : ''),
    blick: () => ({ von: [.1, .3, 1], auf: [1.6, 1.3, 0], w: 6.6, h: 5.4, oben: .2, unten: .06 }),
    start(g) {
      stimmung(g, .17, '#3c5bd6', ['#050a24', '#1a2552'], '#0b1430', 14, 50, 1, '#0b1330'); const D = g.D, n = 6 + Math.round(D * 6), ab = 5.4 - D * 1.4, kinds = misch(['igel', 'augen', 'scherben', 'augen', 'igel', 'scherben']);
      g.li = [...Array(n)].map((_, i) => ({ art: i === 1 || i === n - 2 ? 'haufen' : kinds[i % kinds.length], x: 12 + D * 6 + i * ab + zuf(-.4, .4), z: 0 })); /* das Erste kommt erst, wenn der Hinweis gelesen ist */ g.ZIEL = g.li[n - 1].x + 6; strasse(g, g.ZIEL, 'nacht');
      for (const e of g.li) { const o = new T.Group(); o.position.x = e.x; g.welt.add(o); e.o = o; e.y = .2;
        if (e.art === 'haufen') { e.m = K.bake(window.haufen3d()); e.m.scale.setScalar(.55); e.m.position.z = .4; }
        else if (e.art === 'igel') { e.m = igel(); e.m.rotation.y = Math.PI; e.m.position.z = .35; }
        else if (e.art === 'scherben') { e.m = scherben(); e.m.position.z = .4; }
        else { e.y = zuf(.9, 2.3); const b = new T.Group(); if (e.y > 1.6) { cy(b, '#7a5230', [.12, .18, 1.9, 10], [0, .95, 0]); K.put(b, K.ico(.75, 2), M('#2f6a2a', { roughness: 1 }), [0, 2.2, 0]); } else bx(b, M('#8a8378', { roughness: .95, art: 'putz' }), [1.6, e.y - .1, .5], [0, (e.y - .1) / 2, 0], undefined, .04); o.add(K.bake(b)); o.position.z = -.9; const kz = e.y > 1.6 ? .9 : .1; e.m = katze(); e.m.position.set(0, e.y - .15, kz); e.m.rotation.y = Math.PI / 2;
          e.au = new T.Group(); for (const s of [-1, 1]) { const a = new T.Mesh(K.ico(.042, 1), g.augM ||= eig(g, new T.MeshBasicMaterial({ color: K.col('#d6ff5a'), toneMapped: false }))); a.position.set(s * .075, 0, 0); e.au.add(a); } e.au.position.set(0, e.y + .55, kz + .3); o.add(e.au); }
        e.m.visible = false; o.add(e.m); e.l = 0; }
      gespann(g, -1.15, 1.05); werkzeug(g); g.px = 0; g.pk = 0; g.max = n; g.ph = 'lauf'; g.v = 0; g.vmax = 1.45 + D * 1.15; g.P = v3(3.2, 2.3, .35); g.r = .7 + g.lv * .17; g.zw = 5;
      g.lmp = lampe(); g.root.add(g.lmp); g.spot = new T.SpotLight(0xfff1c2, 3.2, 14, .5, .55, 1.1); g.spot.castShadow = false; g.root.add(g.spot, g.spot.target);
      const cg = new T.ConeGeometry(1, 1, 24, 1, true); cg.translate(0, -.5, 0); cg.userData.own = true; g.kegel = new T.Mesh(cg, eig(g, new T.MeshBasicMaterial({ color: K.col('#fff3c4'), transparent: true, opacity: .14, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }))); g.root.add(g.kegel);
      g.fleck = new T.Mesh(new T.CircleGeometry(1, 32), eig(g, new T.MeshBasicMaterial({ color: K.col('#fff3c4'), transparent: true, opacity: .16, depthWrite: false, blending: T.AdditiveBlending }))); g.fleck.geometry.userData.own = true; g.root.add(g.fleck);
      if (g.ro) { const k = new T.Mesh(new T.CircleGeometry(.6, 24), g.fleck.material); k.geometry.userData.own = true; k.rotation.x = -1.571; k.position.set(2.6, .1, .4); g.ro.userData.k = k; g.root.add(k); }
      Spiel.stand(0, `0 von ${g.max}`);
    },
    zeig(g, p) { if (g.sm) return; const b = Spiel.wand(p, .35); if (b) g.P.set(klemm(b.x, -.3, 6.4), klemm(b.y, .05, 3.2), .35); },
    down(g, p) { g.fing = 1; if (g.sm) return tippSammel(g); this.zeig(g, p); }, move(g, p) { this.zeig(g, p); }, up(g) { g.fing = 0; g.ruh = g.t + .8; }, taste(g, k) { if (g.sm && k === ' ') tippSammel(g); g.ruh = g.t + 2.5; const s = { ArrowLeft: [-.5, 0], ArrowRight: [.5, 0], ArrowUp: [0, .4], ArrowDown: [0, -.4] }[k]; if (s) g.P.set(klemm(g.P.x + s[0], -.3, 6.4), klemm(g.P.y + s[1], .05, 3.2), .35); },
    step(g, dt) {
      const t = g.t, ty = g.ty, D = g.D, laeuft = g.ph === 'lauf' && !g.aus; if (D > .4 && (g.zw -= dt) < 0) { g.zw = zuf(5, 8); g.zieht = 1.1; Spiel.wort('Tyson zieht!', v3(1.4, 2, .5)); } g.zieht = (g.zieht || 0) - dt;
      g.v += ((laeuft ? g.vmax * (g.zieht > 0 ? 1.6 : 1) : 0) - g.v) * Math.min(1, dt * 6); g.px += g.v * dt; g.welt.position.x = -g.px;
      const h = hand(g), P = g.P, dir = P.clone().sub(h), len = dir.length(); dir.normalize(); g.lmp.position.copy(h); g.lmp.rotation.set(0, 0, Math.atan2(dir.y, dir.x)); g.spot.position.copy(h); g.spot.target.position.copy(P); g.spot.angle = klemm(Math.atan(g.r * 1.15 / len), .15, .9);
      g.kegel.position.copy(h); g.kegel.quaternion.setFromUnitVectors(v3(0, -1, 0), dir); g.kegel.scale.set(g.r, len, g.r); g.fleck.position.copy(P); g.fleck.position.y = Math.max(.1, P.y); g.fleck.rotation.x = P.y < .35 ? -1.571 : 0; g.fleck.scale.setScalar(g.r);
      let hinweis = ''; g.n = g.li.filter(e => e.weg || e.ent).length; const tE = .75 + D * .35 - g.lv * .04; if (!g.fing && g.t > (g.ruh || 0)) { const k = Math.min(1, dt * .4); P.x += (3.6 - P.x) * k; P.y += (3.2 - P.y) * k; } // ohne Finger wandert die Lampe hoch in die Bäume
      for (const e of g.li) { const xr = e.x - g.px, d = xr - 1.05, kid = Math.hypot(xr - P.x, e.y - P.y) < g.r, rob = g.ro && e.y < .6 && Math.abs(xr - 2.6) < .65, lit = kid || rob; if (e.au) e.au.visible = !e.ent && !e.weg && Math.sin(t * 2.3 + e.x) > -.85;
        if (!e.weg && !e.ent) { e.m.visible = lit; if (lit) { e.l += dt * ((kid ? 1 : 0) + (rob ? .5 : 0)); if (Math.random() < dt * 10) Spiel.fx.blitz(v3(xr, e.y + .2, .5), '#fff3c4', .35); } else e.l = Math.max(0, e.l - dt * .5);
          if (e.l > tE) { e.ent = 1; e.m.visible = true; const Q = v3(xr, e.y + 1, .6); if (e.art === 'haufen') { Spiel.wort('Ein Haufen! Gleich einpacken.', Q); Snd.gut(2); } else { plus(g, { igel: 'Ein Igel! Drumherum.', scherben: 'Scherben! Vorsicht.', augen: 'Nur eine Katze!' }[e.art], Q); if (e.art === 'igel') e.rollt = 1; } }
          else if (d < (e.art === 'augen' ? .3 : .45)) { e.weg = 1; e.m.visible = true; const Q = v3(1, 2, .6); if (e.art === 'haufen') { Snd.matsch(); minus(g, 'Iiih! Reingetreten!', Q); } else { Snd.wuff(); minus(g, { igel: 'Autsch! Der Igel pikst.', scherben: 'Huch! Scherben!', augen: 'Miau! Tyson erschrickt.' }[e.art], Q); if (e.art === 'augen') e.spring = 1; } } }
        if (e.ent && e.art === 'haufen' && !e.weg && d < .5 && g.ph === 'lauf') { e.weg = 1; g.ph = 'sammel'; e.m.visible = false; sammeln(g, v3(xr, .02, .4), () => { g.ph = 'lauf'; plus(g, 'Eingepackt!', v3(.4, 1.5, .5)); }); }
        if (e.rollt) { e.m.position.z = Math.max(-1.2, e.m.position.z - dt * .8); e.m.rotation.z += dt * 3; } if (e.spring) { e.m.position.y += dt * 2; e.m.position.z -= dt * 3; if (e.m.position.z < -3) e.spring = 0; }
        if (!e.weg && !e.ent && d < 5.5 && d > 0 && !hinweis && g.n < 2) hinweis = e.art === 'augen' ? 'Da leuchten Augen! Zeig mit dem Finger drauf!' : 'Da vorn ist es dunkel. Zeig mit dem Finger hin!'; }
      schrittSammel(g, dt); if (g.ph === 'lauf') sag(g, g.t > 3.5 ? hinweis : ''); roboHin(g, 2.2, .9, dt); if (g.ro) { g.ro.rotation.y = 0; g.ro.userData.k.visible = !g.sm; }
      ty.userData.gl = .6; ty.userData.pose(g.aus ? 'jubel' : g.v > .4 ? 'gehen' : '', t * 1.7); g.wer.userData.pose(g.aus ? 'jubel' : g.v > .4 ? 'gehen' : '', t * 6); if (!g.aus) { g.wer.userData.arm[0].rotation.set(-1.3 - klemm(P.y - 1.2, -1, 1) * .45, 0, -.1); g.wer.userData.ell[0].rotation.set(-.15, 0, 0); } leine(g, .25, 1);
      Spiel.stand(g.px / g.ZIEL, `${g.pk} von ${g.max}`); if (!g.aus && g.px > g.ZIEL - 1) { sag(g, ''); Spiel.ende(g.pk / g.max, g.pk >= g.max ? 'Alles gesehen! Gute Nacht, Tyson.' : 'Gute Nacht, Tyson!'); }
    },
  };

  // ---------- 5. Regen-Gassi: den Schirm über Tyson oder dich halten, bevor der dicke Tropfen fällt ----------
  ART.regen = {
    tipp: g => 'Regen-Gassi: Schieb den Schirm über den pinken Kreis, bevor der dicke Tropfen fällt!' + (g.lv > 4 ? ' Der Roboter hält einen zweiten Schirm.' : g.lv ? ' Dein Schirm ist größer.' : ''),
    blick: () => ({ von: [.1, .25, 1], auf: [0, 1.4, 0], w: 5.2, h: 5.4, oben: .2, unten: .06 }),
    start(g) {
      stimmung(g, .62, '#8fa4c0', ['#5e6b7c', '#b4bec9'], '#9ba7b4', 12, 55, 1, '#4a5563'); const D = g.D; g.nd = 10 + Math.round(D * 8); g.ZIEL = 9999; strasse(g, 120, 'regen');
      gespann(g, -.95, .75); werkzeug(g); g.schirm = schirm('#ef5d60'); g.rs = .62 + g.lv * .05; g.schirm.scale.setScalar(g.rs); g.root.add(g.schirm); g.stock = new T.Mesh(new T.CylinderGeometry(.02, .02, 1, 6), M('#1b2033')); g.stock.geometry.userData.own = true; g.root.add(g.stock);
      if (g.ro) { g.s2 = schirm('#f0b93a'); g.s2.scale.setScalar(.5); g.root.add(g.s2); g.st2 = new T.Mesh(g.stock.geometry, K.STEEL); g.root.add(g.st2); }
      const P = new Float32Array(420 * 6), ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(P, 3)); ge.userData.own = true; const m = new T.LineSegments(ge, eig(g, new T.LineBasicMaterial({ color: K.col('#dbe9f6'), transparent: true, opacity: .5 }))); m.frustumCulled = false; g.root.add(m); g.tr = { P, ge, s: [...Array(420)].map(() => [zuf(-4, 5), zuf(0, 6), zuf(-2, 2.6)]) };
      g.tropf = []; g.dt0 = 4; g.ux = g.uz = -.1; g.px = 0; g.pk = 0; g.fertig = 0; g.max = g.nd + 1; g.ph = 'lauf'; g.v = 0; g.wind = 0; g.mitte = Math.floor(g.nd / 2); g.gezaehlt = 0; Spiel.stand(0, `0 von ${g.max}`);
      g.trM = eig(g, new T.MeshStandardMaterial({ color: K.col('#7fc0f5'), roughness: .05, metalness: .1, transparent: true, opacity: .85 }));
    },
    zieh(g, p) { if (g.sm) return; const b = Spiel.wand(p, .35); if (b) g.uz = klemm(b.x, -1.7, 1.8); },
    down(g, p) { if (g.sm) return tippSammel(g); if (tippDrang(g)) return; g.fing = 1; this.zieh(g, p); }, move(g, p) { this.zieh(g, p); }, up(g) { g.fing = 0; }, taste(g, k) { if (k === ' ') { if (g.sm) tippSammel(g); else tippDrang(g); } if (k === 'ArrowLeft') { g.ux = Math.max(-1.7, g.ux - .5); g.uz = g.ux; g.kt = g.t + .6; } if (k === 'ArrowRight') { g.ux = Math.min(1.8, g.ux + .5); g.uz = g.ux; g.kt = g.t + .6; } },
    step(g, dt) {
      const t = g.t, D = g.D, ty = g.ty, laeuft = (g.ph === 'lauf' || g.ph === 'drang') && !g.aus; g.v += ((laeuft ? 1.3 + D * .9 : 0) - g.v) * Math.min(1, dt * 5); g.px += g.v * dt; g.welt.position.x = -g.px;
      // Windböen schieben den Schirm zur Seite, weg von dir und Tyson. Der Finger hält dagegen. Tyson trippelt hin und her
      g.wind = (g.ux > -.1 ? 1 : -1) * (.5 + D * .9) * (.6 + .4 * Math.abs(Math.sin(t * 1.1)));
      if (!g.sm) { if (g.fing || g.t < (g.kt || 0)) g.ux += (g.uz - g.ux) * Math.min(1, dt * 7); g.ux = klemm(g.ux + g.wind * dt, -2.1, 2.1); } const tx = .75 + (D > .2 ? Math.sin(t * .8) * .35 * D : 0); ty.position.x += (tx - ty.position.x) * Math.min(1, dt * 3);
      { const { P, s, ge } = g.tr, w = 1.2 + g.wind * 2; s.forEach((a, i) => { a[1] -= dt * 9; a[0] += dt * w; if (a[1] < 0) { a[1] += 6; a[0] = zuf(-4, 5); } const k = i * 6; P[k] = a[0]; P[k + 1] = a[1]; P[k + 2] = a[2]; P[k + 3] = a[0] - w * .05; P[k + 4] = a[1] + .32; P[k + 5] = a[2]; }); ge.attributes.position.needsUpdate = true; }
      // Neue dicke Tropfen: erst ein pinker Kreis am Boden, dann fällt er
      if (laeuft && g.ph === 'lauf' && g.fertig + g.tropf.length < g.nd && (g.dt0 -= dt) < 0) { if (!g.erst) { g.erst = 1; sag(g, 'Schirm über den pinken Kreis!'); } const auf = Math.random() < (g.ro ? .85 : .5), x = auf ? ty.position.x + zuf(-.25, .25) : -.95 + zuf(-.15, .15), tw = 1.5 - D * .6; g.dt0 = Math.max(.8, 2.3 - D * 1.3) + zuf(0, .5); const m = new T.Mesh(K.ico(.13, 2), g.trM); m.scale.set(1, 1.5, 1); g.root.add(m); const r = marke(g, .3, .42); r.position.set(x, .1, .4); g.tropf.push({ x, tw, T: tw, m, r, ty: auf }); }
      for (const d of g.tropf) { d.T -= dt; const k = 1 - d.T / d.tw; d.m.position.set(d.x, 6.5 - k * 6.3, .4); d.r.scale.setScalar(1.2 - k * .4); if (d.T <= 0) { d.weg = 1; g.root.remove(d.m); markeWeg(g, d.r); g.fertig++; const deckt = Math.abs(g.ux - d.x) < g.rs * .85, robo = g.ro && !d.ty, Q = v3(d.x, 2.6, .5);
          if (deckt || robo) { g.pk++; Snd.blub(); Spiel.fx.staub(v3(robo && !deckt ? -.95 : g.ux, 2.5, .4), 10, '#bfe2ff', .8); if (g.fertig % 3 === 0 || g.pk < 3) Spiel.wort(robo && !deckt ? 'Danke, Roboter!' : 'Trocken!', Q); Snd.gut(Math.min(9, g.pk)); }
          else { Snd.wasser(); Spiel.fx.staub(v3(d.x, 1.2, .5), 16, '#8fc4f0', 1.2); minus(g, d.ty ? 'Brrr! Tyson ist nass.' : 'Huch, nass!', Q); if (d.ty) g.schuettel = .8; } } }
      g.tropf = g.tropf.filter(d => !d.weg); if (g.fertig >= 2 && g.sagt === 'Schirm über den pinken Kreis!') sag(g, '');
      if (g.fertig >= g.mitte && !g.gezaehlt && !g.tropf.length && g.ph === 'lauf') { g.gezaehlt = 1; drang(g, () => v3(ty.position.x - .75, .02, .35), u => { sag(g, ''); if (!u) plus(g, 'Gut angehalten!', v3(0, 2, .5)); }); }
      schrittDrang(g, dt); schrittKack(g, dt); schrittSammel(g, dt); roboHin(g, -1.6, .9, dt);
      // Schirm: Stock von der Hand schräg zum Schirm
      const h = hand(g), c = v3(g.ux, 2.35, .35), d = c.clone().sub(h); g.schirm.position.copy(c); g.schirm.rotation.z = -klemm(d.x / 3, -.35, .35); g.stock.position.copy(h).addScaledVector(d, .5); g.stock.scale.set(1, d.length(), 1); g.stock.quaternion.setFromUnitVectors(v3(0, 1, 0), d.clone().normalize());
      if (g.s2) { const r = g.ro.position; g.s2.position.set(r.x + .5, 3, .55); g.st2.position.set(r.x + .35, 1.8, .4); g.st2.scale.set(1, 2.5, 1); g.st2.rotation.z = -.12; g.s2.visible = g.st2.visible = !g.sm; }
      g.schuettel = (g.schuettel || 0) - dt; ty.userData.gl = .5; ty.userData.pose(g.aus ? 'jubel' : g.ph === 'kack' ? 'hocke' : g.v > .4 ? 'gehen' : '', t * 1.7); if (g.schuettel > 0) ty.userData.inn.rotation.x = Math.sin(t * 40) * .25; zappel(g);
      g.wer.userData.pose(g.aus ? 'jubel' : g.v > .4 ? 'gehen' : '', t * 6); if (!g.aus) g.wer.userData.arm[0].rotation.set(-1.5 - klemm(d.x, -1, 1) * .25, 0, -.15); leine(g, .3, 1);
      Spiel.stand(g.fertig / g.nd, `${g.pk} von ${g.max}`); if (!g.aus && g.fertig >= g.nd && g.ph === 'lauf' && g.gezaehlt) { sag(g, ''); Spiel.ende(g.pk / g.max, g.pk >= g.max ? 'Kein Tropfen abbekommen!' : 'Zu Hause wird abgetrocknet!'); }
    },
  };

  // ---------- 6. Haufen-Alarm im Park: schnell einpacken, bevor jemand reintritt ----------
  const PASST2 = [1, 2, 2, 2, 3, 3], TAPS = [2, 2, 2, 1, 1, 1];
  ART.alarm = {
    dauer: g => 50,
    tipp: g => `Haufen-Alarm: Tipp schnell auf jeden Haufen! Die volle Tüte ziehst du in den Mülleimer.${PASST2[g.lv] > 1 ? ` In deine Tüte passen ${PASST2[g.lv]}.` : ''}` + (g.lv > 4 ? ' Der Roboter hilft mit.' : g.lv === 4 ? ' Die Zange greift von Weitem.' : ''),
    blick: () => ({ von: [0, 1.05, 1], auf: [0, 0, -.5], w: 8.8, h: 7.6, oben: .16, unten: .04 }),
    start(g) {
      stimmung(g, .95, '#ffb070', ['#f08a5d', '#ffd9a8'], '#ffd2a0', 30, 90); const D = g.D, q = new T.Group(); Spiel.rasen(g.root); const H = M('#a8743f', { roughness: .9 });
      for (let x = -4.4; x <= 4.41; x += .8) { cy(q, H, [.05, .05, .8, 8], [x, .4, -3.9]); } bx(q, H, [9, .08, .06], [0, .6, -3.9], undefined, .02); bx(q, H, [9, .08, .06], [0, .3, -3.9], undefined, .02); for (const x of [-7, -2.5, 3, 7.5]) K.tree(q, x, -7.5, 1.6);
      bx(q, H, [1.6, .08, .5], [-1.6, .5, -3.2], undefined, .03); for (const x of [-2.3, -.9]) bx(q, '#3c4a5c', [.08, .5, .4], [x, .25, -3.2], undefined, .02); K.busch(q, 4.6, 1.5, .7, '#ffffff'); K.busch(q, -4.6, 1, .7, '#ef7a9a');
      { const s = new T.Group(); cy(s, '#3c4a5c', [.04, .04, 1.6, 8], [0, .8, 0]); s.position.set(1.2, 0, -3.7); const tx = K.tex(256, 80, (c, W, Hh) => { c.fillStyle = '#2f7d4f'; c.fillRect(0, 0, W, Hh); c.fillStyle = '#fff'; c.font = '800 40px Nunito,sans-serif'; c.textAlign = 'center'; c.fillText('Hundewiese', W / 2, 54); }), m = new T.Mesh(new T.PlaneGeometry(1.4, .44), eig(g, new T.MeshBasicMaterial({ map: tx }), tx)); m.geometry.userData.own = true; m.position.set(0, 1.55, .05); s.add(m); q.add(s); }
      g.root.add(K.bake(q)); g.sp = tuetenSpender(); g.sp.position.set(-3.4, 0, -2.6); g.root.add(g.sp); g.ei = eimer(); g.ei.position.set(3.4, 0, -2.6); g.root.add(g.ei);
      g.wer = Fig.mensch(S.wer); g.wer.position.set(0, 0, 3.3); g.wer.rotation.y = Math.PI; g.root.add(g.wer); werkzeug(g);
      g.hunde = [{ o: Fig.tyson({ windel: S.wf }), ty: 1 }, ...[['#d9b48a', '#5a4030'], ['#2a2420', '#1a1210'], ['#f5f0e4', '#c9a05c']].slice(0, 1 + (D > .3 ? 1 : 0) + (D > .65 ? 1 : 0)).map(([c, f]) => ({ o: hund3d(c, f) }))];
      g.hunde.forEach((h, i) => { if (h.ty) h.o.scale.setScalar(.62); h.x = -2 + i * 2; h.z = -1 + (i % 2); h.tx = h.x; h.tz = h.z; h.w = 0; g.root.add(h.o); });
      g.hand = new T.Group(); g.leer = K.bake(g.lv === 4 ? zange() : tuete(Math.min(g.lv, 3))); g.voll = K.bake(tuete(g.lv > 4 ? 5 : g.lv, 1)); g.leer.scale.setScalar(1.3); g.hand.add(g.leer, g.voll); g.hand.position.set(.95, .2, 2.5); /* neben dem Kind, nicht dahinter */ g.root.add(g.hand);
      g.li = []; g.gut = 0; g.miss = 0; g.last = 0; g.tueten = 3 + g.lv; g.dt0 = 1.2; g.hT = 10 - D * 4.5; g.iv = Math.max(1.7, 3.5 - D * 1.7); g.zw = 9; g.vor = K.bake(window.haufen3d()); g.pk = 0; this.zeig(g);
    },
    zeig(g) { Spiel.stand(g.t / g.dauer, `${g.gut} weg · 🛍${g.tueten}`); },
    down(g, p) {
      if (g.aus) return; const ab = v => { const [x, y] = Spiel.ort(v); return Math.hypot(x - p.x, y - p.y); }, R = g.lv > 3 ? 110 : 72;
      // Zuerst der nächste Haufen. Eimer oder Spender nur, wenn der Finger näher an ihnen ist.
      const h = g.li.filter(h => !h.weg && !h.ro).map(h => [h, ab(v3(h.x, .2, h.z))]).sort((a, b) => a[1] - b[1])[0], hd = h && h[1] < R ? h[1] : 1e9, ed = Math.min(ab(v3(3.4, .6, -2.6)), ab(v3(3.4, 1.1, -2.6))), sd = ab(v3(-3.4, 1.2, -2.6));
      // Volle Tüte anfassen (wenn kein Haufen näher am Finger ist): mit dem Finger in den Mülleimer ziehen, oder kurz antippen, dann fliegt sie hin
      { const bd = ab(g.hand.position.clone().setY(.45)); if (g.last > 0 && bd < 78 && !(hd < bd)) { g.zieh = { weit: 0 }; g.ziel = null; return; } }
      if (ed < 95 && (ed < hd || g.last >= PASST2[g.lv])) { if (!g.last) return g.t > (g.leerT || 0) && (g.leerT = g.t + 2, Spiel.wort('Die Tüte ist noch leer.', v3(3.4, 1.6, -2.6))); g.ziel = { art: 'eimer', x: 3.4, z: -2.6 }; return; }
      if (sd < 80 && (sd < hd || !g.last && g.tueten <= 0)) { if (g.tueten > 2) return g.t > (g.leerT || 0) && (g.leerT = g.t + 2, Spiel.wort('Du hast noch genug Tüten.', v3(-3.4, 1.9, -2.6))); g.ziel = { art: 'spender', x: -3.4, z: -2.4 }; return; }
      if (hd > 1e8) return; const hh = h[0]; if (g.last >= PASST2[g.lv]) return sag(g, 'Tüte voll! Zieh sie erst in den Mülleimer.'); if (!g.last && g.tueten <= 0) return sag(g, 'Keine Tüte mehr! Hol neue am Spender.');
      if (g.ziel?.h === hh) { hh.tap++; } else { g.ziel = { art: 'haufen', h: hh, x: hh.x, z: hh.z }; hh.tap = 1; } Snd.klack(); },
    move(g, p, a) { const z = g.zieh; if (!z) return; z.weit += Math.hypot(p.x - a.x, p.y - a.y); const b = Spiel.ebene({ x: p.x, y: p.y - 22 }, .2); if (b) g.hand.position.set(klemm(b.x, -4.2, 4.2), .45, klemm(b.z, -3.1, 3.4)); },
    up(g) { const z = g.zieh; if (!z) return; g.zieh = null; const H = g.hand.position; if (z.weit < 14 || Math.hypot(H.x - 3.4, H.z + 2.6) < 1.5) g.ziel = { art: 'eimer', x: 3.4, z: -2.6 }; },
    step(g, dt) {
      const t = g.t, D = g.D; if (g.aus) { g.hunde.forEach(h => h.ty && h.o.userData.pose('jubel', t)); return; }
      // Hunde laufen herum und machen ab und zu einen Haufen
      g.dt0 -= dt; const wer = g.dt0 < 0 ? eins(g.hunde.filter(h => !h.hock)) : null; if (wer) { wer.hock = 1.1; g.dt0 = g.iv + zuf(-.4, .4); }
      for (const h of g.hunde) { const o = h.o; if (h.hock) { h.hock -= dt; if (h.hock <= 0) { h.hock = 0; const x = h.x - Math.cos(o.rotation.y) * .55, z = h.z + Math.sin(o.rotation.y) * .55, m = g.vor.clone(); m.position.set(x, 0, z); m.scale.setScalar(.75); g.root.add(m); const r = marke(g, .45, .58); r.position.set(x, .08, z); g.li.push({ x, z, m, r, T: g.hT, tap: 0 }); Snd.furz(); } if (h.ty) h.o.userData.pose('hocke', t); continue; }
        const dx = h.tx - h.x, dz = h.tz - h.z, d = Math.hypot(dx, dz); if (d < .2) { h.tx = zuf(-3.6, 3.6); h.tz = Math.abs(h.tx) > 2.2 ? zuf(-1.2, 1.6) : zuf(-3, 1.6); } else { const v = (h.ty ? 1.6 : 1.3) + D * .8; h.x += dx / d * dt * v; h.z += dz / d * dt * v; o.rotation.y = Math.atan2(-dz, dx); } o.position.set(h.x, 0, h.z); if (h.ty) { h.o.userData.gl = .8; h.o.userData.pose('gehen', t * 1.7); } else o.position.y = Math.abs(Math.sin(t * 10)) * .05; }
      // Frecher Tyson klaut eine Tüte
      if (D > .5 && (g.zw -= dt) < 0) { g.zw = zuf(10, 14); if (g.tueten > 0) { g.tueten--; Snd.wuff(); Spiel.wort('Tyson klaut eine Tüte!', v3(g.hunde[0].x, 1.5, g.hunde[0].z), 'rot lang'); this.zeig(g); } }
      for (const h of g.li) { if (h.weg) continue; h.T -= dt; const k = klemm(h.T / g.hT, 0, 1); h.r.scale.setScalar(.6 + k * .7); h.r.userData.ring.material.color.set(k < .3 ? '#ff2a2a' : Spiel.ZF); if (h.T <= 0) { h.weg = 1; g.miss++; h.m.scale.set(.9, .25, .9); markeWeg(g, h.r); setTimeout(() => g.root.remove(h.m), 900); Snd.matsch(); minus(g, 'Iiih! Jemand ist reingetreten!', v3(h.x, 1.3, h.z)); } }
      // Hand mit Tüte fliegt zum Ziel
      const z = g.ziel, H = g.hand.position; if (z) { const tx = z.x, tz = z.z + .3, dx = tx - H.x, dz = tz - H.z, d = Math.hypot(dx, dz), v = g.lv > 3 ? 14 : 9; if (d > .15) { H.x += dx / d * Math.min(d, dt * v); H.z += dz / d * Math.min(d, dt * v); H.y = .2 + Math.min(.8, d * .3); }
        else if (z.art === 'eimer') { g.ziel = null; const n = g.last; g.last = 0; g.auf = t + .5; Snd.klack(); Spiel.fx.funken(v3(3.4, 1.3, -2.6), 14, ['#35c97f', '#ffd84a', '#ffffff'], .7); Spiel.wort(n > 1 ? `${n} auf einmal!` : 'Versenkt!', v3(3.2, 1.7, -2.6)); sag(g, ''); }
        else if (z.art === 'spender') { g.ziel = null; g.tueten += 5; Snd.gut(4); Spiel.wort('+5 Tüten', v3(-3.4, 1.8, -2.6)); sag(g, ''); }
        else if (z.h.weg) g.ziel = null; else if (z.h.tap >= TAPS[g.lv]) { const h = z.h; g.ziel = null; h.weg = 1; markeWeg(g, h.r); g.root.remove(h.m); if (!g.last) g.tueten--; g.last++; g.gut++; Snd.matsch(); Snd.gut(Math.min(9, g.gut)); Spiel.fx.funken(v3(h.x, .6, h.z), 10, ['#ffd84a', '#ffffff'], .5); if (g.last >= PASST2[g.lv]) sag(g, 'Tüte voll! Zieh sie in den Mülleimer.'); } else H.y = .2 + Math.sin(t * 9) * .08; }
      else if (!g.zieh) H.y = .25 + Math.sin(t * 3) * .05;
      klapp(g.ei, dt, g.auf > t || (z?.art === 'eimer' || g.zieh) && Math.hypot(H.x - 3.4, H.z + 2.3) < 1.5); g.leer.visible = !(g.voll.visible = g.last > 0 && g.lv !== 4); g.voll.scale.setScalar(1 + g.last * .25);
      // Goldener Roboter: holt Haufen, die schon lange liegen (Ring fast weg), packt ihn ein und bringt ihn zum Mülleimer. Den Rest machst du.
      if (g.ro) { const r = g.ro.position; g.rl ||= 0; if (!g.rz || g.rz.weg) g.rz = g.rl < 1 ? g.li.filter(h => !h.weg && h !== g.ziel?.h && h.T < g.hT * .35).sort((a, b) => Math.hypot(a.x - r.x, a.z - r.z) - Math.hypot(b.x - r.x, b.z - r.z))[0] : null;
        const zx = g.rz ? g.rz.x - .4 : g.rl ? 2.7 : -1.5, zz = g.rz ? g.rz.z + .2 : g.rl ? -2.2 : 2.4, dx = zx - r.x, dz = zz - r.z, d = Math.hypot(dx, dz);
        if (d > .25) { r.x += dx / d * dt * .85; r.z += dz / d * dt * .85; g.ro.rotation.y = Math.atan2(dx, dz); if (Math.random() < dt * 10) Spiel.fx.blitz(v3(r.x, .3, r.z), '#ffd84a', .4); }
        else if (g.rz) { const h = g.rz; h.weg = h.ro = 1; markeWeg(g, h.r); g.root.remove(h.m); g.rl++; g.gut++; g.rz = null; Snd.matsch(); Snd.gut(Math.min(9, g.gut)); Spiel.wort('Roboter!', v3(r.x, 1.2, r.z)); }
        else if (g.rl) { g.rl = 0; g.auf = t + .5; Snd.klack(); } }
      g.wer.userData.pose(g.ziel ? 'winken' : '', t * 3); this.zeig(g);
    },
    zeit: g => klemm((g.gut + .5) / Math.max(1, g.gut + g.miss + g.li.filter(h => !h.weg).length * .5) - .05, 0, 1),
  };

  Spiel.neu('gassi', {
    tipp: g => ART[g.art].tipp(g), blick: g => ART[g.art].blick(g),
    start(g) { g.art = waehle(); g.D = schwer(g); Spiel.unfall = 0; const A = ART[g.art]; if (A.dauer) { g.dauer = A.dauer(g); $('guhr').hidden = false; } A.start(g); },
    down(g, p) { ART[g.art].down?.(g, p); }, move(g, p, a) { ART[g.art].move?.(g, p, a); }, up(g, p) { ART[g.art].up?.(g, p); }, taste(g, k) { ART[g.art].taste?.(g, k); },
    step(g, dt) { ART[g.art].step(g, dt); if (g.aus) merk(g); },
    zeit: g => ART[g.art].zeit?.(g) ?? (g.pk || 0) / (g.max || 1),
    ende: g => { zurueck(g); for (const x of g.weg || []) x.dispose(); g.weg = null; g.root.traverse(o => { if (o.userData.ring) o.traverse(m => m.material?.dispose()); }); },
  });

  // ---------- Windel wechseln ----------
  const FARBEN = ['blau', 'rosa', 'gelb', 'gruen'], WC = { blau: '#3f9bea', rosa: '#f0709f', gelb: '#f7b81c', gruen: '#37b673', gold: '#d99a1c' };
  window.windelding = (fa, voll) => { const q = new T.Group(), c = WC[fa] || WC.blau; if (voll) { sp(q, M('#f6efe2', { roughness: .9 }), .42, [0, .34, 0], [1.1, .8, .95]); for (const r of [-.5, .5]) bx(q, c, [.16, .03, .62], [r * .42, .62, .06], [0, r, r * -.5], .01); sp(q, M('#8a5a2c', { roughness: .6 }), .2, [.27, .28, .25], [1, .8, .7]); sp(q, M('#8a5a2c', { roughness: .6 }), .12, [-.2, .2, .33], [1.2, .7, .5]); return q; } const P = [], n = 40; for (let i = 0; i <= n; i++) { const t = i / n, y = t * 1.1 - .55, w = .3 + .26 * Math.pow(Math.abs(y / .55), 3); P.push([w, y]); } ex(q, M('#ffffff', { roughness: .9 }), [...P, ...P.slice().reverse().map(([x, y]) => [-x, y])], .12, .05, [0, .6, 0]); for (const y of [.1, 1.1]) bx(q, c, [1.1, .1, .25], [0, y, 0], undefined, .04); for (let i = 0; i < 9; i++) sp(q, c, .055, [((i % 3) - 1) * .19, .36 + Math.floor(i / 3) * .25, .115], [1, 1, .4]); return q; };
  window.windelzeug = lv => [() => { const q = new T.Group(); bx(q, M('#8fb4c9', { roughness: 1, art: 'stoff' }), [.9, .16, .6], [0, .1, 0], undefined, .07); bx(q, M('#a9c6d6', { roughness: 1, art: 'stoff' }), [.86, .14, .56], [0, .24, 0], undefined, .06); return q; }, () => { const q = new T.Group(); bx(q, '#8fd3f5', [.95, .36, .62], [0, .18, 0], undefined, .08); bx(q, '#ffffff', [.5, .05, .3], [0, .38, 0], undefined, .02); sp(q, '#ffffff', .2, [0, .46, 0], [1.2, .7, .4]); return q; }, () => { const q = new T.Group(); cy(q, '#f7a8c4', [.24, .27, .75, 28], [0, .38, 0]); cy(q, '#ffffff', [.18, .24, .12, 28], [0, .81, 0]); sp(q, '#ffffff', .12, [0, .42, .24], [1, 1, .3]); for (let i = 0; i < 6; i++) sp(q, '#ffffff', .05, [.3 + Math.sin(i * 2) * .15, .85 + i * .05, Math.cos(i * 3) * .1]); return q; }, () => ente(), () => { const q = window.windelding('gruen'); return q; }, () => { const q = window.windelding('gold'); for (const s of [-1, 1]) sp(q, '#ffffff', .22, [s * .68, .75, -.05], [1.4, .6, .3], [0, 0, s * .5]); return q; }][lv]();
  const ente = () => { const q = new T.Group(), g = M('#ffd23a', { roughness: .3 }); sp(q, g, .42, [0, .34, 0], [1.2, .8, .95]); sp(q, g, .28, [.28, .8, 0]); sp(q, '#f0802c', .13, [.56, .76, 0], [1.1, .45, .95]); for (const s of [-1, 1]) { sp(q, '#1a1210', .045, [.46, .88, s * .14]); sp(q, g, .2, [-.06, .4, s * .36], [1.3, .75, .4]); } sp(q, g, .16, [-.46, .5, 0], [1.1, .8, .8], [0, 0, -.6]); return q; };
  const SCHRITT = ['Klebestreifen aufziehen: Tipp auf die pinken Kreise!', 'Zieh die volle Windel in den Eimer!', 'Wisch den Po sauber!', 'Tipp auf den Po: Puder drauf!', 'Such eine aus und zieh sie an den Po!', 'Klebestreifen zu: Tipp auf die pinken Kreise!'];
  Spiel.neu('windel', {
    dauer: 70, tipp: () => '', blick: () => ({ von: [.05, .3, 1], auf: [0, 1.15, .2], w: 3.25, h: 4.1, oben: .24, unten: .04 }),
    start(g) {
      Spiel.zimmer(g.root, { wand: '#bfe0f2', boden: '#d9a35c', w: 9, d: 7, art: 'punkte' }); const q = new T.Group(); bx(q, M('#fbf7ee', { roughness: .5 }), [3, .5, 2.2], [0, .25, -.5], undefined, .08); bx(q, M('#f7a8c4', { roughness: .95, art: 'stoff' }), [2.8, .12, 2], [0, .54, -.5], undefined, .06); Haus.deko.fenster(q, [-1.7, 3.1, -3.36], 1.5, '#f7d154'); Haus.deko.topf(q, [2.5, 0, -2.6], 3, '#f5f0e4'); g.root.add(K.bake(q));
      g.ty = Fig.tyson({ windel: S.wf }); g.ty.userData.windel(S.wf, 1); g.ty.scale.setScalar(.9); g.ty.position.set(0, .6, -.35); g.ty.rotation.y = 1.571 - .42; g.ty.userData.blick = 1.05; g.root.add(g.ty); g.eimer = eimer('#2b8de6'); g.eimer.scale.setScalar(.66); g.eimer.position.set(1.2, 0, 1.1); g.root.add(g.eimer); g.ph = 0; g.hand = new T.Group(); g.root.add(g.hand);
      g.fleck = []; for (const [y, z] of [[1.22, .05], [1.12, -.2], [1.08, .17], [1, -.04], [.9, -.25], [.92, .24], [.8, -.08], [.78, .13]]) { const m = new T.Mesh(K.ico(.1, 2), M(['#5a3517', '#6d431d', '#4d2d13'][g.fleck.length % 3], { roughness: .5 })), p = Bulldogge.po(y, z); m.position.set(...p); const gr = .5 + Math.abs(Math.sin(y * 91 + z * 37)) * .75; m.userData.gr = gr; m.scale.set(.2, 1.15 * gr, 1.45 * gr); m.visible = false; g.ty.userData.inn.add(m); g.fleck.push({ m, a: 1 }); }
      g.ri = [1, -1].map(s => { const m = Spiel.ziel(g.root, .16, .25); m.userData.s = s; return m; }); g.puder = 0; if (g.lv === 3 || g.lv > 2) { g.ente = K.bake(ente()); g.ente.scale.setScalar(.55); g.ente.position.set(-1.35, .6, -.1); g.root.add(g.ente); } this.phase(g, 0);
    },
    punkt(g, i) { return g.ty.userData.inn.localToWorld(v3(-.5, 1.22, (i ? -1 : 1) * .43)); }, po: g => g.ty.userData.inn.localToWorld(v3(-1, 1.02, 0)),
    phase(g, n) {
      g.ph = n; g.zt = 0; g.griff = 0; g.da = [0, 0]; g.hand.clear(); g.ri.forEach(r => { r.visible = n === 0 || n === 5; }); Spiel.gui.innerHTML = `<div class="tafel"><b>${SCHRITT[n]}</b></div>`; Spiel.stand(n / 6, `Schritt ${n + 1} von 6`); const T0 = g.ty.userData;
      if (n === 1) { T0.windel('', 0); g.fleck.forEach(f => f.m.visible = true); const b = K.bake(window.windelding(S.wf, 1)); b.scale.setScalar(.8); g.hand.add(b); g.hand.position.copy(this.po(g)).add(v3(0, -.25, .25)); Snd.furz(); }
      if (n === 2) { const b = new T.Group(); bx(b, g.lv ? '#bfe9ff' : '#8fb4c9', [g.lv ? .62 : .42, .34, .07], [0, 0, 0], undefined, .03); g.hand.add(K.bake(b)); g.hand.position.set(0, -9, 0); }
      if (n === 3) { const b = K.bake(window.windelzeug(2)); b.scale.setScalar(.7); g.hand.add(b); g.hand.position.set(1, 1.9, .9); g.hand.rotation.z = 2.3; } else g.hand.rotation.z = 0;
      if (n === 4) { const l = g.lv > 4 ? ['gold', ...FARBEN.slice(0, 2)] : misch(FARBEN).slice(0, 3); g.wahl = l.map((f, i) => { const m = K.bake(window.windelding(f)), h = new T.Group(); h.add(m); m.scale.setScalar(.56); h.position.set(-1.05 + i * .72, .08, 1.3); h.userData = { f, x: h.position.clone() }; g.root.add(h); return h; }); }
      if (n === 5) { for (const h of g.wahl) h.visible = false; T0.windel(g.neu, 0); Snd.wusch(); Spiel.fx.funken(this.po(g), 16, [WC[g.neu], '#ffffff'], .6); }
    },
    down(g, p) {
      g.fing = p; const bei = (v, r) => { const [x, y] = Spiel.ort(v); return Math.hypot(x - p.x, y - p.y) < r; };
      if (g.ph === 0 || g.ph === 5) g.ri.forEach((r, i) => { if (!g.da[i] && bei(r.position, 46)) this.kleb(g, i); });
      else if (g.ph === 1) g.griff = bei(g.hand.position.clone().add(v3(0, .25, 0)), 95) ? 1 : 0; else if (g.ph === 3) { if (bei(this.po(g), 110)) this.pud(g); } else if (g.ph === 4 && !g.auto) { const w = g.wahl.find(h => bei(h.position.clone().add(v3(0, .35, 0)), 52)); if (w) { g.neu = w.userData.f; g.mit = w; g.griff = 1; Snd.klack(); if (g.lv > 4) g.auto = .001; } }
    },
    kleb(g, i) { g.da[i] = 1; g.ri[i].visible = false; Snd.wisch(); Snd.gut(2 + i * 2); Snd.buzz(15); Spiel.wort(g.ph ? 'Zu!' : 'Ratsch!', g.ri[i].position); if (g.da[0] && g.da[1]) { if (g.ph) { S.wf = g.neu; Spiel.ende(klemm(1.25 - g.t / 70, .5, 1), `Frisch gewickelt in ${Math.ceil(g.t)} Sekunden!`); } else this.phase(g, 1); } },
    pud(g) { g.puder++; Snd.spray(); Spiel.fx.staub(this.po(g).add(v3(0, .25, .25)), 14, '#ffffff', 1); if (g.puder >= 3) { Snd.gut(5); this.phase(g, 4); } },
    move(g, p, a) {
      g.fing = p; if (g.ph === 2) { const q = { x: p.x, y: p.y - 24 }, b = Spiel.wand(q, .55); g.hand.position.copy(b); const weg = Math.min(28, Math.hypot(p.x - a.x, p.y - a.y)), R = g.lv ? 74 : 42; for (const f of g.fleck) if (f.a > 0) { const [x, y] = Spiel.ort(f.m.getWorldPosition(v3(0, 0, 0))); if (Math.hypot(x - q.x, y - q.y) < R) { f.a = Math.max(0, f.a - weg / (g.lv ? 110 : 150)); f.m.scale.set(.2 * f.a + .001, 1.15 * f.a * f.m.userData.gr + .001, 1.45 * f.a * f.m.userData.gr + .001); if (Math.random() < .25) { Snd.wisch(); Spiel.fx.staub(b, 1, '#ffffff', .4); } if (!f.a) { f.m.visible = false; Snd.gut(3); } } } if (!g.fleck.some(f => f.a > 0)) { Spiel.wort('Sauber!', this.po(g)); if (g.lv > 1) { Spiel.fx.staub(this.po(g).add(v3(0, .2, .3)), 18, '#ffffff', 1.2); Snd.spray(); this.phase(g, 4); } else this.phase(g, 3); } return; }
      if (g.griff && (g.ph === 1 || g.ph === 4) && !g.auto) { const b = Spiel.wand({ x: p.x, y: p.y - 10 }, 1.05), m = g.ph === 1 ? g.hand : g.mit; m.position.set(b.x, Math.max(.1, b.y - .25), 1.05); if (g.ph === 1 && Math.hypot(b.x - 1.2, b.y - .75) < .55) { g.griff = 0; Snd.klack(); Spiel.fx.staub(v3(1.2, .9, 1.2), 5, GRUEN, .6); Spiel.wort('Puh! Weg damit!', v3(1, 1.5, 1.2)); this.phase(g, 2); } else if (g.ph === 4 && m.position.clone().add(v3(0, .3, 0)).distanceTo(this.po(g)) < .85) this.phase(g, 5); }
    },
    up(g) { g.fing = null; g.griff = 0; if (g.ph === 4 && g.mit && !g.auto) g.mit.position.copy(g.mit.userData.x); if (g.ph === 2) g.hand.position.y = -9; },
    step(g, dt) {
      const t = g.t, ruhig = g.lv > 2 || g.aus; g.zt += dt; klapp(g.eimer, dt, g.ph === 1); // Tyson zappelt, bis die Ente ihn ablenkt
      const z = ruhig ? 0 : Math.max(0, Math.sin(t * 1.15)) ** 4; g.ty.position.x = Math.sin(t * 9) * .17 * z; g.ty.userData.gl = ruhig ? .9 : .4 + z * .5; g.ty.userData.pose(g.aus ? 'jubel' : '', t); if (!g.aus) g.ty.userData.inn.rotation.y = Math.sin(t * 8) * .12 * z; g.ty.updateMatrixWorld(true);
      g.ri.forEach((r, i) => { r.position.copy(this.punkt(g, i)); r.scale.setScalar(1 + Math.sin(t * 6) * .1); }); if (g.ente) { g.ente.position.y = .6 + Math.abs(Math.sin(t * 5)) * .16; g.ente.rotation.y = .5 + Math.sin(t * 2.5) * .4; }
      if ((g.ph === 0 || g.ph === 5) && g.lv > 3 && !g.aus) { const i = g.da[0] ? 1 : 0; if (g.zt > .5 + i * .35 && !g.da[i]) this.kleb(g, i); }
      if (g.ph === 1 && !g.griff) g.hand.position.lerp(this.po(g).add(v3(0, -.25, .25)), Math.min(1, dt * 8)); if (g.ph < 3 && g.ph > 0 && Math.random() < dt * 5) Spiel.fx.staub(g.ph === 1 ? g.hand.position : this.po(g), 1, GRUEN, .5);
      if (g.ph === 3) { g.hand.position.set(.75, 2 + Math.sin(t * 5) * .07, .9); } if (g.ph === 4) { g.wahl.forEach((h, i) => { if (h !== g.mit || !g.griff) h.rotation.y = Math.sin(t * 2 + i) * .25; }); if (g.auto) { g.auto = Math.min(1, g.auto + dt * 1.5); g.mit.position.lerpVectors(g.mit.userData.x, this.po(g).add(v3(0, -.3, .1)), g.auto); g.mit.position.y += Math.sin(g.auto * Math.PI) * .9; if (Math.random() < dt * 40) Spiel.fx.blitz(g.mit.position, '#ffd84a', .5); if (g.auto === 1) { g.auto = 0; this.phase(g, 5); } } }
    },
    zeit: g => g.ph / 6 * .8, jubel: () => Snd.wuff(),
  });
}
