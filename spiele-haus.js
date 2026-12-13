// Im Haus: Zimmer aufräumen, glutenfreie Küche, Harfe, Schule
{
  const { T, M, bx, cy, sp, cp, to, la, ex } = K, { v3 } = Spiel;
  // Putzgerät je Stufe: Hände, Handfeger, Besen, Staubsauger, Akku-Sauger, Putzroboter
  window.putzding = (lv, bildl) => { const q = new T.Group(); [() => { for (const x of [-.24, .24]) { sp(q, '#f3c6a5', .2, [x, .12, 0], [1, .5, 1.1]); for (let i = 0; i < 4; i++) cp(q, '#f3c6a5', [.05, .16], [x - .14 + i * .09, .1, -.24], [-1.4, 0, 0]); } }, () => { bx(q, '#ef5d60', [.7, .14, .2], [0, .24, 0], undefined, .06); bx(q, '#ffe6a8', [.66, .2, .16], [0, .1, 0], undefined, .03); cp(q, '#ef5d60', [.055, .4], [0, .28, .3], [1.4, 0, 0]); }, () => { bx(q, '#22a39f', [1, .16, .22], [0, .26, 0], undefined, .06); bx(q, '#ffe6a8', [.96, .22, .18], [0, .11, 0], undefined, .03); cy(q, '#c99b5f', [.045, .045, 2.2, 10], [0, 1.15, .62], [.6, 0, 0]); }, () => { bx(q, '#2a3040', [1.1, .14, .4], [0, .09, 0], undefined, .05); cy(q, K.STEEL, [.045, .045, 1.7, 10], [0, .8, .5], [.6, 0, 0]); sp(q, '#ef5d60', .4, [0, .42, 1.25], [1, .9, 1.25]); sp(q, '#2a3040', .16, [-.3, .16, 1.4], [.5, 1, 1]); sp(q, '#2a3040', .16, [.3, .16, 1.4], [.5, 1, 1]); }, () => { if (bildl) { kiste(q, '#8a5fb0', 0, 0); const r = M('#ef5d60', { roughness: .3 }); to(q, r, [.34, .12, Math.PI], [0, 1.5, 0]); for (const x of [-.34, .34]) { cy(q, r, [.12, .12, .3, 18], [x, 1.36, 0]); cy(q, K.STEEL, [.125, .125, .14, 18], [x, 1.15, 0]); } return; } bx(q, '#8a5fb0', [1.3, .14, .36], [0, .09, 0], undefined, .05); cy(q, '#f7f7fa', [.05, .05, 1.6, 10], [0, .78, .46], [.6, 0, 0]); cy(q, '#8a5fb0', [.14, .14, .5, 16], [0, 1.45, .92], [.6, 0, 0]); cy(q, '#ffd84a', [.145, .145, .06, 16], [0, 1.3, .82], [.6, 0, 0]); }, () => { cy(q, '#f7f7fa', [.62, .62, .2, 36], [0, .15, 0]); cy(q, K.GOLD, [.5, .5, .06, 36], [0, .27, 0]); cy(q, '#2a3040', [.13, .13, .08, 20], [0, .3, -.1]); for (const x of [-.13, .13]) sp(q, M('#7ff0ff', { e: '#39d0ef' }), .05, [x, .24, -.6]); }][lv](); return q; };
  const KISTEN = [['waesche', 'Wäsche', '#ef5d60', -2.6], ['buch', 'Bücher', '#22a39f', 0], ['spiel', 'Spielzeug', '#ffd84a', 2.6]];
  const SACHEN = { waesche: [q => { cp(q, '#ffffff', [.12, .3], [0, .13, .1], [1.57, 0, 0]); cp(q, '#ffffff', [.12, .16], [.14, .13, -.14], [1.57, 0, 1.2]); cy(q, '#ef5d60', [.125, .125, .06, 14], [0, .13, .28], [1.57, 0, 0]); }, q => { bx(q, '#8a5fb0', [.6, .12, .6], [0, .08, 0], undefined, .05); for (const x of [-1, 1]) bx(q, '#8a5fb0', [.3, .12, .26], [x * .38, .08, -.16], [0, x * .5, 0], .05); bx(q, '#ffd84a', [.22, .02, .22], [0, .145, 0], [0, .78, 0], .01); }, q => { for (const x of [-.13, .13]) bx(q, '#34507e', [.22, .12, .75], [x, .08, .1], [0, x, 0], .05); bx(q, '#34507e', [.5, .13, .24], [0, .08, -.28], undefined, .05); }], buch: [q => { bx(q, '#c0392b', [.5, .14, .66], [0, .09, 0], undefined, .02); bx(q, '#fffaf0', [.46, .1, .62], [.03, .09, 0], undefined, .01); bx(q, '#ffd84a', [.3, .02, .1], [0, .165, -.1], undefined, .005); }, q => { bx(q, '#2c6fae', [.5, .12, .66], [0, .08, 0], undefined, .02); bx(q, '#2f7d4f', [.48, .12, .6], [.04, .2, 0], [0, .3, 0], .02); bx(q, '#ffffff', [.26, .02, .1], [.04, .265, 0], [0, .3, 0], .005); }], spiel: [q => { sp(q, '#b9814a', .24, [0, .24, 0]); sp(q, '#b9814a', .18, [0, .55, 0]); for (const x of [-1, 1]) { sp(q, '#b9814a', .075, [x * .14, .7, 0]); sp(q, '#b9814a', .09, [x * .22, .3, .06]); sp(q, '#b9814a', .1, [x * .14, .08, .16]); sp(q, '#1a1210', .025, [x * .06, .58, .16]); } sp(q, '#fff4e2', .08, [0, .5, .14]); }, q => { for (const [c, x, y] of [['#ef5d60', -.16, .15], ['#22a39f', .17, .15], ['#ffd84a', 0, .45]]) bx(q, c, [.3, .3, .3], [x, y, 0], [0, x, 0], .05); }, q => { sp(q, '#ef5d60', .25, [0, .25, 0]); to(q, '#ffffff', [.25, .03], [0, .25, 0], [.4, 0, 0]); }] };
  function kiste(q, c, x, z) { bx(q, c, [1.5, .9, .1], [x, .45, z - .5], undefined, .04); bx(q, c, [1.5, .7, .1], [x, .35, z + .5], undefined, .04); for (const s of [-1, 1]) bx(q, c, [.1, .85, 1], [x + s * .7, .42, z], undefined, .04); bx(q, '#3a2a20', [1.35, .04, .9], [x, .1, z]); }
  Spiel.neu('zimmer', {
    dauer: 50, tipp: g => g.lv > 4 ? 'Der Roboter saugt allein. Schubs die Sachen nur noch Richtung Kisten!' : g.lv > 3 ? 'Zieh die Sachen nur ein Stück: Die Kisten holen sie sich!' : g.lv > 2 ? 'Zieh jede Sache in die richtige Kiste. Der Sauger holt den Staub von Weitem.' : 'Zieh jede Sache in die richtige Kiste. Über den Staub wischst du einfach drüber.',
    blick: () => ({ von: [0, 1.45, 1], auf: [0, 0, -.2], w: 8.6, h: 8.4, oben: .15, unten: .03 }),
    start(g) {
      const j = S.wer === 'johanna'; Spiel.zimmer(g.root, { w: 8.6, d: 9.6, h: 4.4, wand: j ? '#8fd0cb' : '#ffc7ab', boden: '#d9a35c' }); const q = new T.Group(); for (const [k, , c, x] of KISTEN) kiste(q, c, x, -3.7);
      la(q, j ? '#22a39f' : '#ef5d60', [[.01, .03], [2, .03], [2.05, .015]], [0, 0, .6]); la(q, '#fff4e2', [[1.2, .04], [1.5, .04]], [0, 0, .6]); Haus.deko.bett(q, [-2.75, 0, 4.1], 1.9, j ? '#2f5d9b' : '#ef6a6d', j ? '#ffffff' : '#ffe27a'); Haus.deko.fenster(q, [0, 3.3, -4.66], 1.9, j ? '#f6f1e6' : '#f7d154'); Haus.deko.topf(q, [3.7, 0, 4], 2.6, '#f5f0e4'); for (const [x, c, f] of [[-2.95, '#ffd84a', '#ef5d60'], [2.95, '#bfe6ea', '#f0a53a']]) Haus.deko.bild(q, [x, 3.3, -4.66], 2, (a, w, h) => { a.fillStyle = c; a.fillRect(0, 0, w, h); a.fillStyle = f; for (let i = 0; i < 6; i++) { a.beginPath(); a.ellipse(w / 2 + Math.cos(i * 1.047) * h * .22, h / 2 + Math.sin(i * 1.047) * h * .22, h * .16, h * .1, i * 1.047, 0, 7); a.fill(); } a.fillStyle = '#fff'; a.beginPath(); a.arc(w / 2, h / 2, h * .12, 0, 7); a.fill(); }); g.root.add(K.bake(q));
      g.schild = KISTEN.map(([k, n, c, x]) => { const t = K.tex(256, 72, (a, w, h) => { a.fillStyle = '#fff'; a.beginPath(); a.roundRect(2, 2, w - 4, h - 4, 18); a.fill(); a.fillStyle = '#3a2414'; a.font = '700 42px Nunito,sans-serif'; a.textAlign = 'center'; a.fillText(n, w / 2, 51); }); const m = new T.Mesh(new T.PlaneGeometry(1.5, .42), new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.position.set(x, .62, -3.1); m.rotation.x = -.7; g.root.add(m); return m; });
      const N = 150; g.staub = new T.InstancedMesh(K.ico(.12, 1), M('#7d7468', { roughness: 1, flatShading: true }), N); g.sp = []; const d = new T.Object3D(); for (let i = 0; i < N; i++) { const a = [zuf(-3.8, 3.8), zuf(-2.5, 3.2)]; g.sp.push({ x: a[0], z: a[1], a: 1, s: zuf(.6, 1.5) }); } g.d3 = d; g.root.add(g.staub); g.rest = N; g.N = N;
      g.sa = []; const l = []; for (const k of ['waesche', 'buch', 'spiel']) for (const f of SACHEN[k]) l.push([k, f]); misch(l).forEach(([k, f], i) => { const q2 = new T.Group(); f(q2); const b = K.bake(q2); b.position.set(-3 + (i % 4) * 2 + zuf(-.3, .3), 0, -1.6 + Math.floor(i / 4) * 2.3 + zuf(-.4, .4)); b.rotation.y = zuf(0, 6); b.scale.setScalar(1.35); g.root.add(b); g.sa.push({ k, m: b, weg: 0 }); });
      g.pz = K.bake(window.putzding(g.lv)); g.pz.position.set(0, g.lv > 4 ? 0 : -9, 2.5); g.root.add(g.pz); g.roff = [1, .7]; g.gut = 0; this.mal(g);
    },
    mal(g) { g.sp.forEach((p, i) => { g.d3.position.set(p.x, .05, p.z); g.d3.scale.set(p.s * p.a, p.s * p.a * .5, p.s * p.a); g.d3.updateMatrix(); g.staub.setMatrixAt(i, g.d3.matrix); }); g.staub.instanceMatrix.needsUpdate = true; Spiel.stand(this.zeit(g), `${g.gut} von ${g.sa.length}`); },
    down(g, p) { const b = Spiel.ebene(p, .2); g.hold = null; let d0 = .75; if (b) for (const s of g.sa) if (!s.weg) { const d = Math.hypot(s.m.position.x - b.x, s.m.position.z - b.z); if (d < d0) { d0 = d; g.hold = s; } } if (g.hold) { g.hold.alt = g.hold.m.position.clone(); Snd.klack(); } else this.move(g, p); },
    move(g, p) { const b = Spiel.ebene(p, g.hold ? .6 : 0); if (!b) return; if (g.hold) { g.hold.m.position.set(klemm(b.x, -3.9, 3.9), .7, klemm(b.z, -4.2, 4.2)); return; } b.x = klemm(b.x, -3.9, 3.9); b.z = klemm(b.z, -2.7, 4); if (g.lv < 5) g.pz.position.copy(b); this.saug(g, b, [0.36, 0.75, 1.1, 1.25, 1.3, 1.3][g.lv]); },
    saug(g, b, r) { let n = 0; for (const s of g.sp) if (s.a === 1 && (s.x - b.x) ** 2 + (s.z - b.z) ** 2 < r * r) { s.a = .99; s.zu = g.lv > 2 ? b.clone() : 0; n++; g.rest--; } if (n) { Snd.wisch(); Spiel.fx.staub(v3(b.x, .1, b.z), Math.min(3, n), '#b8ab9a', .6); } },
    up(g) { g.pz.position.y = g.lv > 4 ? 0 : -9; const s = g.hold; if (!s) return; g.hold = null; const p = s.m.position; if (g.lv > 3 && s.alt && Math.hypot(p.x - s.alt.x, p.z - s.alt.z) > .3) { const z = KISTEN.find(q => q[0] === s.k); s.weg = 1; g.gut++; s.flug = .001; s.von = p.clone(); s.nach = v3(z[3] + zuf(-.4, .4), .35, -3.7 + zuf(-.15, .15)); Snd.wusch(); Snd.gut(g.gut); Spiel.wort('Flieg!', p); this.mal(g); if (g.gut === g.sa.length && g.rest < 6) Spiel.ende(1, 'Blitzblank!'); return; } const k = p.z < -2.6 && KISTEN.find(q => Math.abs(q[3] - p.x) < 1.3); if (k && k[0] === s.k) { s.weg = 1; g.gut++; p.set(k[3] + zuf(-.4, .4), .35, -3.7 + zuf(-.15, .15)); s.m.scale.setScalar(.95); Snd.gut(g.gut); Spiel.wort('Passt!', p); Spiel.fx.funken(p, 10, ['#ffd84a', '#ffffff'], .7); this.mal(g); } else { if (k) { Spiel.wort('Falsche Kiste', p, 'rot'); Snd.schlecht(); p.copy(s.alt); } p.y = 0; p.z = Math.max(p.z, -2.4); } if (g.gut === g.sa.length && g.rest < 6) Spiel.ende(1, 'Blitzblank!'); },
    step(g, dt) { let neu = 0; for (const s of g.sa) if (s.flug) { const m = s.m.position; s.flug += dt * 2.1; const e = Math.min(1, s.flug); m.lerpVectors(s.von, s.nach, e); m.y += Math.sin(e * Math.PI) * 1.5; if (e === 1) { s.flug = 0; m.copy(s.nach); s.m.scale.setScalar(.95); Spiel.fx.funken(m, 10, ['#ffd84a', '#ffffff'], .7); Snd.klack(); } } for (const s of g.sp) if (s.a < 1 && s.a > 0) { s.a = Math.max(0, s.a - dt * (s.zu ? 3.2 : 5)); if (s.zu) { s.x += (s.zu.x - s.x) * Math.min(1, dt * 9); s.z += (s.zu.z - s.z) * Math.min(1, dt * 9); } neu = 1; } if (g.lv > 4 && !g.aus) { const p = g.pz.position, z = g.sp.filter(s => s.a === 1).sort((a, b) => (a.x - p.x) ** 2 + (a.z - p.z) ** 2 - (b.x - p.x) ** 2 - (b.z - p.z) ** 2)[0]; if (z) { const a = Math.atan2(z.x - p.x, z.z - p.z); p.x += Math.sin(a) * dt * 4.2; p.z += Math.cos(a) * dt * 4.2; g.pz.rotation.y = a + Math.PI; this.saug(g, p, .65); neu = 1; } } if (neu) this.mal(g); if (!g.aus && g.gut === g.sa.length && g.rest < 6 && !g.hold) Spiel.ende(1, 'Blitzblank!'); },
    zeit: g => g.gut / g.sa.length * .55 + (1 - g.rest / g.N) * .45,
  });

  // ---------- Küche: glutenfrei oder nicht? ----------
  const PK = (q, c, c2) => { bx(q, c, [.95, 1.3, .4], [0, .68, 0], undefined, .06); bx(q, '#ffffff', [.75, .5, .03], [0, .75, .2], undefined, .01); sp(q, c2, .16, [0, .78, .21], [1, 1, .2]); bx(q, c2, [.96, .14, .41], [0, 1.18, 0], undefined, .03); };
  const koernig = (q, c, n = 90) => { la(q, '#f7f2e8', [[.02, .02], [.4, .03], [.7, .36], [.65, .38], [.4, .12], [.02, .12]], [0, 0, 0]); for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt(i / n) * .58; sp(q, c, .07, [Math.cos(a) * r, .36 + (1 - r * r * 2.4) * .16, Math.sin(a) * r], [1, .7, 1.2]); } };
  window.essen = {
    reis: q => koernig(q, '#ffffff'), hirse: q => koernig(q, '#f0c93a'), couscous: q => koernig(q, '#e2b565'), buchweizen: q => koernig(q, '#8a6a4a'),
    kartoffel: q => { for (const [x, z, r] of [[-.25, 0, .4], [.3, .1, .36], [0, -.3, .33]]) sp(q, M('#c99a55', { roughness: .9 }), r, [x, r * .75, z], [1.25, .78, .9]); for (let i = 0; i < 7; i++) sp(q, '#8a6230', .025, [-.5 + i * .16, .4 + Math.sin(i * 3) * .14, .34]); },
    mais: q => { cp(q, '#ffce3a', [.2, 1], [0, .28, 0], [0, 0, 1.57]); for (let i = 0; i < 70; i++) { const a = i * 2.4; sp(q, '#ffdb5c', .06, [-.5 + i / 70, .28 + Math.sin(a) * .2, Math.cos(a) * .2]); } for (const s of [-1, 1]) sp(q, '#5c9a3c', .3, [.6, .2, s * .18], [1.5, .35, .5], [0, s * .3, 0]); },
    ei: q => { for (const x of [-.32, .32]) sp(q, x < 0 ? '#f6e3cb' : '#ffffff', .32, [x, .4, 0], [1, 1.25, 1]); }, apfel: q => { sp(q, M('#e5383b', { roughness: .3 }), .45, [0, .42, 0], [1.05, .95, 1.05]); cy(q, '#6b4223', [.025, .03, .22, 8], [.02, .92, 0], [0, 0, -.2]); sp(q, '#5c9a3c', .15, [.16, .95, 0], [1.3, .25, .7], [0, 0, .4]); },
    moehre: q => { for (const [x, r] of [[-.2, .2], [.15, -.12]]) { cy(q, '#f08a2c', [.16, .04, 1.1, 18], [x, .18, 0], [0, r, 1.57]); for (let i = 0; i < 3; i++) cp(q, '#5c9a3c', [.04, .3], [x - .7, .22 + i * .04, (i - 1) * .1 + r], [0, (i - 1) * .4, 1.4]); } }, kaese: q => { ex(q, '#ffd04a', [[-.6, 0], [.6, 0], [.6, .62], [-.6, .25]], .6, .02, [0, .03, -.3]); for (const [x, y] of [[.3, .35], [0, .2], [.45, .15]]) sp(q, '#e0a92c', .08, [x, y, .31], [1, 1, .3]); },
    fisch: q => { sp(q, M('#8fb4c9', { roughness: .25, metalness: .3 }), .4, [0, .3, 0], [1.7, .72, .5]); ex(q, '#7aa2ba', [[0, 0], [.42, .3], [.42, -.3]], .06, .02, [.55, .3, -.03]); sp(q, '#ffffff', .07, [-.45, .38, .15]); sp(q, '#1a1210', .04, [-.47, .38, .2]); sp(q, '#6b93ac', .18, [0, .52, 0], [1.4, .6, .3]); },
    brot: q => { cp(q, M('#b5763a', { roughness: .85 }), [.36, .7], [0, .36, 0], [0, 0, 1.57]).scale.set(1, 1, 1); for (let i = -2; i < 3; i++) bx(q, '#e9c38a', [.07, .05, .5], [i * .24, .7, 0], [0, .4, 0], .02); }, nudeln: q => { koernig(q, '#f2cf7a', 10); for (let i = 0; i < 16; i++) to(q, '#f2cf7a', [.2 + (i % 4) * .07, .035], [Math.sin(i) * .16, .42 + i * .012, Math.cos(i * 2) * .16], [1.57 + Math.sin(i * 3) * .3, Math.cos(i) * .3, 0]); },
    breze: q => { const b = M('#a3602c', { roughness: .45 }); to(q, b, [.36, .09, 4.4], [0, .62, 0], [0, 0, -.63]); cp(q, b, [.085, .62], [.08, .42, .05], [0, 0, .85]); cp(q, b, [.085, .62], [-.08, .42, .05], [0, 0, -.85]); for (let i = 0; i < 9; i++) bx(q, '#ffffff', [.04, .04, .04], [Math.cos(i * .5 - .4) * .36, .62 + Math.sin(i * .5 - .4) * .36, .09], undefined, .01); }, keks: q => { for (let k = 0; k < 2; k++) { bx(q, '#e0ac5c', [.95, .1, .72], [k * .1, .1 + k * .13, 0], [0, k * .3, 0], .03); for (let i = 0; i < 6; i++) sp(q, '#b9803a', .025, [k * .1 - .25 + (i % 3) * .25, .155 + k * .13, -.12 + Math.floor(i / 3) * .25]); } },
    pizza: q => { cy(q, '#d9a052', [.72, .7, .09, 36], [0, .08, 0]); cy(q, '#f7cf62', [.62, .62, .04, 36], [0, .13, 0]); to(q, '#c98a3c', [.67, .07], [0, .13, 0], [1.57, 0, 0]); for (let i = 0; i < 7; i++) cy(q, '#c0392b', [.1, .1, .03, 16], [Math.cos(i * 2.2) * (.2 + i * .04), .16, Math.sin(i * 2.2) * (.2 + i * .04)]); for (let i = 0; i < 5; i++) sp(q, '#3f8a34', .05, [Math.cos(i * 1.4 + 1) * .35, .16, Math.sin(i * 1.4 + 1) * .35], [1.3, .3, .8]); }, schnitzel: q => { sp(q, M('#c98a3c', { roughness: 1, art: 'fels' }), .6, [0, .14, 0], [1.2, .2, .8]); cy(q, '#ffe04a', [.16, .16, .05, 20], [.25, .28, .15], [.1, 0, 0]); }, dinkel: q => { sp(q, M('#b07a45', { roughness: .85 }), .5, [0, .32, 0], [1.1, .72, .9]); bx(q, '#e9c38a', [.6, .05, .07], [0, .67, 0], undefined, .02); for (let i = 0; i < 12; i++) sp(q, '#f2dcb0', .03, [Math.cos(i * 2.4) * .3, .6, Math.sin(i * 2.4) * .25]); },
    p1: q => PK(q, '#f08a3c', '#c0392b'), p2: q => PK(q, '#8a5fb0', '#ffd84a'), p3: q => PK(q, '#ffd84a', '#22a39f'), p5: q => PK(q, '#e5383b', '#ffd84a'), p6: q => PK(q, '#22a39f', '#e9c38a'), p4: q => { cy(q, M('#3a1f14', { roughness: .1 }), [.28, .3, .8, 24], [0, .42, 0]); cy(q, '#3a1f14', [.11, .25, .25, 20], [0, .93, 0]); cy(q, '#c0392b', [.13, .13, .16, 20], [0, 1.1, 0]); bx(q, '#fff4e2', [.4, .36, .02], [0, .42, .3], undefined, .01); },
  };
  // ---------- Küche: mehr Lebensmittel ----------
  // Stufe je Lebensmittel: 1 = klarer Fall, 2 = genau hinschauen, 3 = Falle oder Packung lesen
  const KST = { reis: 1, kartoffel: 1, mais: 1, ei: 1, apfel: 1, moehre: 1, kaese: 1, fisch: 1, buchweizen: 3, hirse: 2, brot: 1, nudeln: 1, breze: 1, keks: 1, pizza: 1, schnitzel: 2, couscous: 3, dinkel: 3, p1: 2, p2: 3, p3: 2, p4: 3, p5: 2, p6: 2 };
  // Packungen: z = Zutaten, g = welche davon Gluten haben, s = Glutenfrei-Siegel (durchgestrichene Ähre), a = Form, f = Farbe
  const KZ = {
    p1: { z: ['Salz', 'Weizenmehl', 'Karotten', 'Gewürze'], g: [1], a: 'tuete', f: '#f08a3c' }, p2: { z: ['Nüsse', 'Honig', 'Gerstenmalz'], g: [2], a: 'karton', f: '#8a5fb0' }, p3: { z: ['Vollkornreis', 'Meersalz'], g: [], s: 1, a: 'tuete', f: '#e9c46a' },
    p4: { z: ['Wasser', 'Sojabohnen', 'Weizen', 'Salz'], g: [2], a: 'flasche', f: '#3a1f14' }, p5: { z: ['Mais', 'Sonnenblumenöl', 'Salz'], g: [], a: 'tuete', f: '#e5383b' }, p6: { z: ['Reismehl', 'Maisstärke', 'Wasser', 'Hefe'], g: [], s: 1, a: 'karton', f: '#22a39f' },
  };
  // Neue Lebensmittel: [Name, Gluten 1/0, Stufe, Erklärung, Packung]
  const NEU = {
    kBanane: ['Banane', 0, 1, 'Obst ist von Natur aus glutenfrei.'],
    kErdbeere: ['Erdbeeren', 0, 1, 'Frisches Obst hat kein Gluten. Lecker und sicher.'],
    kTrauben: ['Weintrauben', 0, 1, 'Obst ist glutenfrei. Nur Tyson darf keine Trauben essen, für Hunde sind sie giftig.'],
    kGurke: ['Gurke', 0, 1, 'Gemüse ist von Natur aus glutenfrei.'],
    kTomate: ['Tomaten', 0, 1, 'Gemüse hat kein Gluten.'],
    kBrokkoli: ['Brokkoli', 0, 1, 'Frisches Gemüse ist glutenfrei.'],
    kMilch: ['Milch', 0, 1, 'Reine Milch ist glutenfrei.'],
    kJoghurt: ['Naturjoghurt', 0, 1, 'Naturjoghurt ist glutenfrei. Bei Joghurt mit Müsli oder Keksen drin: Zutaten lesen!'],
    kButter: ['Butter', 0, 1, 'Butter ist glutenfrei. Aber nur, wenn keine Brotkrümel drin sind!'],
    kHonig: ['Honig', 0, 1, 'Honig ist glutenfrei.'],
    kMarmelade: ['Marmelade', 0, 1, 'Obst und Zucker: glutenfrei. Am besten hat Paulina ein eigenes Glas, dann kommen keine Krümel rein.'],
    kSaft: ['Apfelsaft', 0, 1, 'Saft aus Obst ist glutenfrei.'],
    kHaehnchen: ['Hähnchenkeule', 0, 1, 'Reines Fleisch ist glutenfrei. Gluten kommt nur durch Panade oder fertige Soßen dazu.'],
    kToast: ['Toastbrot', 1, 1, 'Toastbrot ist aus Weizenmehl.'],
    kSemmel: ['Semmel', 1, 1, 'Eine normale Semmel ist aus Weizenmehl. Es gibt auch glutenfreie zum Aufbacken.'],
    kCroissant: ['Croissant', 1, 1, 'Croissants sind aus Weizenmehl und Butter.'],
    kKuchen: ['Marmorkuchen', 1, 1, 'Normaler Kuchen ist aus Weizenmehl. Mit glutenfreiem Mehl kann man aber auch tollen Kuchen backen.'],
    kSalzstangen: ['Salzstangen', 1, 1, 'Salzstangen sind aus Weizenmehl, genau wie Brezeln.'],
    kSpaetzle: ['Spätzle', 1, 1, 'Spätzle sind aus Weizenmehl und Eiern.'],
    kFischstaebchen: ['Fischstäbchen', 1, 1, 'Der Fisch ist glutenfrei, aber die Panade ist aus Weizenmehl. Es gibt auch glutenfreie Fischstäbchen.'],
    kPfannkuchen: ['Pfannkuchen', 1, 1, 'Der Teig ist meist aus Weizenmehl. Mit glutenfreiem Mehl gehen sie auch.'],
    kKnoedel: ['Semmelknödel', 1, 1, 'Semmelknödel sind aus alten Semmeln, also aus Weizen.'],
    kFrikadelle: ['Frikadelle', 1, 2, 'In Frikadellen steckt meist eingeweichtes Brötchen oder Paniermehl.'],
    kGfPizza: ['Pizza aus glutenfreiem Teig', 0, 2, 'Mit glutenfreiem Mehl gebacken darf Paulina mitessen. Wichtig: sauberes Blech, keine Krümel von normaler Pizza.'],
    kPolenta: ['Polenta', 0, 2, 'Polenta ist Maisgrieß. Mais hat kein Gluten. Am sichersten mit Glutenfrei-Siegel, weil in Mühlen auch Weizen gemahlen werden kann.'],
    kGriesbrei: ['Grießbrei', 1, 2, 'Normaler Grieß ist aus Weizen. Polenta aus Mais ist dagegen glutenfrei.'],
    kMuesli: ['Müsli', 1, 1, 'In Müsli stecken meist Hafer-, Weizen- oder Dinkelflocken.'],
    kSchoko: ['Vollmilchschokolade', 0, 2, 'Reine Schokolade ist meist glutenfrei. Vorsicht bei Schokolade mit Keks, Waffel oder Knusperstücken!'],
    kWaffelriegel: ['Schokoriegel mit Waffel', 1, 2, 'Die Waffel innen ist aus Weizenmehl.'],
    kEiswaffel: ['Eis in der Waffel', 1, 2, 'Die Waffel ist aus Weizenmehl. Eis im Becher ist oft glutenfrei, aber auch da die Sorte prüfen.'],
    kPopcorn: ['Popcorn', 0, 2, 'Popcorn ist aus Mais und deshalb glutenfrei. Bei fertigem Popcorn mit Geschmack: Zutaten lesen.'],
    kErdnuss: ['Gesalzene Erdnüsse', 0, 2, 'Erdnüsse pur mit Salz sind glutenfrei. Bei gewürzten Nüssen trotzdem kurz die Zutaten lesen.'],
    kLakritz: ['Lakritz', 1, 3, 'Überraschung: In Lakritz steckt fast immer Weizenmehl!'],
    kErdnussTeig: ['Erdnüsse im Teigmantel', 1, 3, 'Die Nuss ist glutenfrei, aber der knusprige Mantel ist aus Weizenmehl.'],
    kQuinoa: ['Quinoa', 0, 3, 'Quinoa sind kleine Samen und kein Weizen-Verwandter. Glutenfrei, am sichersten mit Siegel.'],
    kBulgur: ['Bulgur', 1, 3, 'Bulgur ist zerkleinerter Weizen.'],
    kCornflakes: ['Cornflakes', 1, 3, 'Mais ist glutenfrei, aber Gerstenmalz nicht! Darum sind viele Cornflakes nichts für Paulina. Es gibt welche mit Siegel.', { a: 'karton', f: '#f2b632', z: ['Mais', 'Zucker', 'Salz', 'Gerstenmalzextrakt'], g: [3] }],
    kKakao: ['Schoko-Trinkpulver', 1, 3, 'Gerstenmalz enthält Gluten. Reines Kakaopulver ohne Malz ist glutenfrei.', { a: 'dose', f: '#6b3a22', z: ['Zucker', 'Kakao', 'Gerstenmalzextrakt', 'Milchpulver'], g: [2] }],
    kSosse: ['Soßenpulver', 1, 2, 'Weizenstärke kommt aus Weizen. Ohne Glutenfrei-Siegel ist sie nichts für Paulina.', { a: 'tuete', f: '#8a5a32', z: ['Weizenstärke', 'Salz', 'Zwiebeln', 'Gewürze'], g: [0] }],
    kBruehe: ['Gemüsebrühe', 0, 2, 'Maisstärke ist glutenfrei. Manche Brühen haben aber Weizen oder Gerste drin, also lesen!', { a: 'glas', f: '#7cb342', z: ['Salz', 'Maisstärke', 'Gemüse', 'Sonnenblumenöl', 'Kräuter'], g: [] }],
    kVeggiewurst: ['Veggie-Würstchen', 1, 3, 'Seitan ist fast reines Weizengluten. Für Paulina tabu.', { a: 'karton', f: '#43a047', z: ['Wasser', 'Seitan', 'Erbsen', 'Gewürze'], g: [1] }],
    kKnaecke: ['Knäckebrot', 1, 2, 'Roggen enthält Gluten. Es gibt aber auch glutenfreies Knäckebrot.', { a: 'karton', f: '#c98a4a', z: ['Roggenmehl', 'Wasser', 'Salz'], g: [0] }],
    kBratling: ['Grünkern-Bratlinge', 1, 3, 'Grünkern ist früh geernteter Dinkel. Und Dinkel enthält Gluten.', { a: 'karton', f: '#9bb35a', z: ['Grünkern', 'Zwiebeln', 'Ei', 'Kräuter'], g: [0] }],
    kUrkorn: ['Urkorn-Nudeln', 1, 3, 'Emmer ist ein uraltes Getreide und ein Verwandter vom Weizen. Er enthält Gluten.', { a: 'tuete', f: '#b98a55', z: ['Emmer', 'Wasser'], g: [0] }],
    kKamut: ['Knusper-Flakes', 1, 3, 'Kamut ist eine alte Weizensorte. Enthält Gluten.', { a: 'karton', f: '#e9a23b', z: ['Kamut', 'Honig', 'Salz'], g: [0] }],
    kPudding: ['Schokopudding-Pulver', 0, 2, 'Maisstärke und Kakao sind glutenfrei.', { a: 'tuete', f: '#5a3220', z: ['Zucker', 'Maisstärke', 'Kakao', 'Salz'], g: [] }],
    kGriespudding: ['Grießpudding', 1, 3, 'Hartweizengrieß ist aus Weizen.', { a: 'becher', f: '#f2d29b', z: ['Milch', 'Hartweizengrieß', 'Zucker', 'Vanille'], g: [1] }],
    kPaniermehl: ['Paniermehl', 1, 2, 'Paniermehl ist gemahlenes Brot aus Weizen.', { a: 'tuete', f: '#e0a64a', z: ['Weizenmehl', 'Hefe', 'Salz'], g: [0] }],
    kGfKekse: ['Kekse mit Siegel', 0, 2, 'Aus Mais- und Reismehl, mit Glutenfrei-Siegel. Die darf Paulina naschen.', { a: 'karton', f: '#22a39f', z: ['Maismehl', 'Reismehl', 'Butter', 'Zucker'], g: [], s: 1 }],
    kPommesOfen: ['Backofen-Pommes', 0, 2, 'Nur Kartoffeln und Öl: glutenfrei. Aber Vorsicht am Imbiss: Schwimmt in der Fritteuse auch Paniertes, sind die Pommes nicht mehr sicher.', { a: 'tuete', f: '#e53935', z: ['Kartoffeln', 'Sonnenblumenöl'], g: [] }],
    kPommesKnusper: ['Knusper-Pommes', 1, 3, 'Manche Pommes haben eine Knusperhülle aus Weizenmehl. Darum immer lesen!', { a: 'tuete', f: '#2c6fae', z: ['Kartoffeln', 'Sonnenblumenöl', 'Weizenmehl', 'Salz'], g: [2] }],
    kWuerstchen: ['Wiener Würstchen', 0, 2, 'Diese Würstchen sind glutenfrei. In manchen anderen steckt Weizen, Zutaten lesen lohnt sich.', { a: 'glas', f: '#e8a59a', z: ['Schweinefleisch', 'Wasser', 'Salz', 'Gewürze'], g: [] }],
    kPuffer: ['Kartoffelpuffer', 1, 3, 'Kartoffeln sind glutenfrei, aber hier hält Weizenmehl den Teig zusammen.', { a: 'karton', f: '#5c8fd6', z: ['Kartoffeln', 'Zwiebeln', 'Ei', 'Weizenmehl'], g: [3] }],
    kGummi: ['Gummibärchen', 0, 2, 'Diese Gummibärchen sind glutenfrei. Bei Süßigkeiten trotzdem immer kurz die Zutaten checken.', { a: 'tuete', f: '#ef5d9a', z: ['Glukosesirup', 'Zucker', 'Gelatine', 'Fruchtsaft'], g: [] }],
    kMaisnudeln: ['Maisnudeln', 0, 2, 'Nudeln aus Mais und Reis sind glutenfrei. Mit Siegel ganz sicher.', { a: 'karton', f: '#ffd84a', z: ['Maismehl', 'Reismehl', 'Wasser'], g: [], s: 1 }],
    kKeksjoghurt: ['Joghurt mit Keksstückchen', 1, 3, 'Der Joghurt ist glutenfrei, aber die Keksstückchen sind aus Weizenmehl.', { a: 'becher', f: '#f8bbd0', z: ['Joghurt', 'Erdbeeren', 'Zucker', 'Kekse aus Weizenmehl'], g: [3] }],
    kPueree: ['Kartoffelpüree-Pulver', 0, 2, 'Kartoffeln, Salz und Milch: glutenfrei.', { a: 'tuete', f: '#f2c94c', z: ['Kartoffeln', 'Salz', 'Milchpulver', 'Muskat'], g: [] }],
    kHafer: ['Haferflocken', 1, 3, 'Hafer zählt zu den glutenhaltigen Getreiden. Normale Haferflocken haben außerdem fast immer Spuren von Weizen, Gerste oder Roggen abbekommen.', { a: 'tuete', f: '#c99b5f', z: ['Haferflocken'], g: [0] }],
    kGfHafer: ['Haferflocken mit Siegel', 0, 3, 'Extra sauber angebaut und geprüft. Die meisten Kinder mit Zöliakie vertragen sie, frag aber vorher den Arzt.', { a: 'tuete', f: '#22a39f', z: ['Hafer mit Glutenfrei-Siegel'], g: [], s: 1 }],
    kKetchup: ['Tomatenketchup', 0, 2, 'Tomaten, Zucker, Essig und Salz: glutenfrei.', { a: 'flasche', f: '#d32f2f', z: ['Tomaten', 'Zucker', 'Essig', 'Salz'], g: [] }],
  };
  for (const k in NEU) { const [n, gl, s, t, p] = NEU[k]; ESSEN[k] = [n, gl, t]; KST[k] = s; if (p) { KZ[k] = p; ESSEN[k].push('Zutaten: ' + p.z.join(', ') + (p.s ? '. Mit durchgestrichener Ähre' : '')); } }
  // Krümel-Alarm: [Lage, 1 = nicht sicher, Erklärung, Modell]
  const KR = [
    ['Paulinas glutenfreies Brot kommt in denselben Toaster wie das Weizentoast.', 1, 'Im Toaster liegen Weizenkrümel. Paulina braucht einen eigenen Toaster oder Toasttaschen.', 'krToaster'],
    ['Papa schneidet erst Weizenbrot und dann mit demselben Messer Paulinas Brot.', 1, 'Am Messer kleben Krümel. Erst abwaschen oder Paulinas eigenes Brett und Messer nehmen.', 'krMesser'],
    ['Das Messer war schon auf dem Weizenbrot. Jetzt geht es zurück in die Butter.', 1, 'Jetzt sind Krümel in der Butter. Paulina hat am besten ihre eigene Butter.', 'krButter'],
    ['Paulinas Maisnudeln kochen in frischem Wasser in einem sauberen Topf.', 0, 'Genau so! Frisches Wasser und sauberer Topf: sicher.', 'krTopf'],
    ['Die Maisnudeln kochen im Wasser, in dem vorher normale Nudeln waren.', 1, 'Im alten Nudelwasser schwimmt Gluten. Immer frisches Wasser nehmen.', 'krTopfAlt'],
    ['Pommes aus der Fritteuse, in der vorher Schnitzel gebacken wurden.', 1, 'Von der Panade bleibt Gluten im Fett. Die Pommes sind dann nicht mehr sicher.', 'krFritteuse'],
    ['Die glutenfreie Pizza wird auf sauberem Backpapier gebacken.', 0, 'Super. Sauberes Blech, frisches Backpapier: sicher.', 'krBlech'],
    ['Paulina bringt zum Kindergeburtstag ihren eigenen glutenfreien Kuchen mit.', 0, 'Gute Idee! So kann sie sicher mitfeiern.', 'krTorte'],
    ['Alle nehmen Marmelade mit dem Messer, das schon auf dem Brötchen war.', 1, 'Dann sind Krümel im Glas. Paulina bekommt ein eigenes Glas, oder alle nehmen einen sauberen Löffel.', 'krMarmelade'],
    ['Ein Krümel Weizenbrot fällt auf Paulinas Brot. Sie pustet ihn einfach weg.', 1, 'Schon winzige Krümel sind zu viel für Paulinas Darm. Lieber ein frisches Brot nehmen.', 'krKruemel'],
    ['Paulinas Pausenbrot liegt in ihrer eigenen Brotdose mit Deckel.', 0, 'Perfekt. So kommen keine fremden Krümel dran.', 'krDose'],
    ['Paulina nimmt glutenfreie Kekse aus einer Packung mit durchgestrichener Ähre.', 0, 'Richtig. Die durchgestrichene Ähre ist das Glutenfrei-Siegel.', 'kGfKekse'],
  ];
  // Etikett mit Name und, falls vorhanden, Glutenfrei-Siegel
  function zeilen(c, t, b) { const w = String(t).split(' '), o = []; let z = ''; for (const s of w) { const p = z ? z + ' ' + s : s; if (c.measureText(p).width > b && z) { o.push(z); z = s; } else z = p; } o.push(z); return o; }
  function aehre(c, x, y, r, durch) {
    c.save(); c.translate(x, y); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = '#1d2b53'; c.lineWidth = r * .1; c.stroke();
    c.strokeStyle = '#c9962a'; c.lineWidth = r * .09; c.beginPath(); c.moveTo(0, r * .72); c.lineTo(0, -r * .62); c.stroke(); c.fillStyle = '#e0a83a';
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * r * .18, -r * .42 + i * r * .27, r * .11, r * .21, s * .5, 0, 7); c.fill(); }
    if (durch) { c.strokeStyle = '#e53935'; c.lineWidth = r * .14; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * .62, r * .62); c.lineTo(r * .62, -r * .62); c.stroke(); }
    c.restore();
  }
  const ETK = {};
  const etikett = k => ETK[k] ||= new T.MeshStandardMaterial({ roughness: .55, map: K.tex(256, 320, (c, w, h) => {
    const p = KZ[k]; c.fillStyle = p.f; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(14, 40, w - 28, 150, 18); c.fill();
    c.fillStyle = '#1d2b53'; c.textAlign = 'center'; let fs = 36, z2; for (; fs > 16; fs -= 2) { c.font = `900 ${fs}px Nunito, sans-serif`; z2 = zeilen(c, ESSEN[k][0], w - 46); if (z2.length * fs * 1.08 < 136 && z2.every(t => c.measureText(t).width <= w - 46)) break; } const lh = fs * 1.08; z2.forEach((s, i) => c.fillText(s, w / 2, 116 + fs * .35 - (z2.length - 1) * lh / 2 + i * lh));
    if (p.s) aehre(c, w / 2, 254, 50, 1); else { c.fillStyle = '#ffffff66'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(40 + i * 44, 256, 13, 0, 7); c.fill(); } }
  }) });
  const SIEGEL = new T.MeshBasicMaterial({ toneMapped: false, transparent: true, map: K.tex(128, 128, (c, w) => aehre(c, w / 2, w / 2, w * .44, 1)) });
  const flaeche = (q, mat, w, h, p, r = [0, 0, 0]) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...r); q.add(m); return m; };
  function packung(q, k) {
    const { a, f } = KZ[k], lab = (w, h, y, z) => flaeche(q, etikett(k), w, h, [0, y, z]);
    if (a === 'tuete') { bx(q, f, [.9, 1.25, .4], [0, .63, 0], undefined, .06); bx(q, K.shade(f, -.08), [.92, .16, .24], [0, 1.3, 0], undefined, .03); lab(.8, 1, .62, .205); }
    else if (a === 'karton') { bx(q, f, [.95, 1.3, .36], [0, .65, 0], undefined, .03); lab(.85, 1.06, .66, .185); }
    else if (a === 'dose') { cy(q, f, [.4, .4, 1, 28], [0, .5, 0]); cy(q, K.STEEL, [.41, .41, .07, 28], [0, 1.02, 0]); lab(.52, .65, .5, .41); }
    else if (a === 'glas') { cy(q, M('#e8f4f2', { roughness: .1 }), [.38, .38, .8, 28], [0, .4, 0]); if (k === 'kWuerstchen') for (let i = 0; i < 7; i++) cp(q, f, [.07, .5], [Math.cos(i * .9) * .2, .42, Math.sin(i * .9) * .2]); else cy(q, f, [.35, .35, .62, 24], [0, .38, 0]); cy(q, '#c9d2da', [.4, .4, .16, 28], [0, .86, 0]); lab(.5, .5, .4, .39); }
    else if (a === 'flasche') { cy(q, f, [.27, .3, 1, 24], [0, .5, 0]); cy(q, f, [.1, .25, .25, 20], [0, 1.12, 0]); cy(q, '#ffffff', [.11, .11, .14, 16], [0, 1.3, 0]); lab(.38, .55, .5, .305); }
    else if (a === 'becher') { la(q, '#ffffff', [[.001, 0], [.32, 0], [.42, .62], [.44, .65], [.001, .65]], [0, 0, 0]); cy(q, f, [.45, .45, .04, 28], [0, .66, 0]); lab(.44, .38, .33, .385); }
    if (k === 'kGummi') for (let i = 0; i < 5; i++) { const x = -.55 + i * .28, c = ['#e53935', '#ffd84a', '#43a047', '#ff9800', '#ffffff'][i]; sp(q, M(c, { roughness: .2 }), .08, [x, .1, .45]); sp(q, M(c, { roughness: .2 }), .06, [x, .22, .45]); }
    if (k === 'p5') for (let i = 0; i < 5; i++) cy(q, M('#f2c14e', { roughness: .6 }), [.12, .12, .02, 14], [-.5 + i * .25, .1 + (i % 2) * .05, .45], [1.2, 0, i * .4]);
    if (k === 'p3') for (let i = 0; i < 2; i++) cy(q, M('#ead7a8', { roughness: .9, art: 'fels' }), [.2, .2, .07, 20], [-.45 + i * .9, .05, .45]);
    if (k === 'kPommesOfen' || k === 'kPommesKnusper') for (let i = 0; i < 6; i++) bx(q, '#f2c14e', [.06, .5, .06], [-.28 + i * .11, 1.35, 0], [0, 0, (i % 3 - 1) * .18], .015);
    return q;
  }
  for (const k in KZ) if (k[0] === 'k') window.essen[k] = q => packung(q, k);
  // Alte Packungen p1–p6 bekommen in der Küche das Packungsmodell mit Aufschrift (window.essen.p1–p6 bleibt für andere Stellen unverändert)
  const KMOD = {}; for (const k in KZ) if (k[0] === 'p') KMOD[k] = q => packung(q, k);
  const teller = (q, r = .7) => { la(q, '#fbfbf7', [[.001, 0], [r * .62, 0], [r * .66, .03], [r, .08], [r * 1.02, .1], [r * .98, .1], [r * .64, .055], [.001, .055]], [0, 0, 0]); to(q, '#e88aa8', [r * .97, .012], [0, .1, 0], [Math.PI / 2, 0, 0]); };
  const schale = (q, fill) => { la(q, '#fbfbf7', [[.001, 0], [.36, 0], [.39, .03], [.62, .28], [.7, .52], [.67, .54], [.58, .3], [.36, .12], [.001, .12]], [0, 0, 0]); to(q, '#e88aa8', [.685, .02], [0, .53, 0], [Math.PI / 2, 0, 0]); if (fill) cy(q, fill, [.62, .52, .12, 28], [0, .43, 0]); };
  const kr = (q, n, c = '#b5763a', x0 = 0, z0 = 0, r = .45, y = .1) => { for (let i = 0; i < n; i++) sp(q, c, .035, [x0 + Math.cos(i * 2.4) * r * Math.sqrt(i / n), y, z0 + Math.sin(i * 2.4) * r * Math.sqrt(i / n)], [1, .6, 1]); };
  const topf = (q, wasser) => { cy(q, K.STEEL, [.55, .5, .62, 30], [0, .31, 0]); to(q, K.STEEL, [.55, .03], [0, .62, 0], [Math.PI / 2, 0, 0]); for (const s of [-1, 1]) to(q, '#2a3040', [.1, .03], [s * .62, .5, 0]); cy(q, wasser, [.52, .52, .02, 30], [0, .58, 0]); };
  Object.assign(window.essen, {
    kBanane: q => { const c = M('#ffd84a', { roughness: .45 }); for (let b = 0; b < 3; b++) { const g = new T.Group(); for (let i = 0; i <= 20; i++) { const t = i / 20 - .5, a = t * 2; sp(g, c, .11, [Math.sin(a) * .6, .6 - Math.cos(a) * .6, 0], [1, 1 - Math.abs(t) * 1.1, 1 - Math.abs(t) * 1.1]); } sp(g, '#6b4a1e', .04, [Math.sin(1) * .6, .6 - Math.cos(1) * .6, 0]); cy(g, '#8a6a2a', [.03, .04, .12, 6], [-Math.sin(1) * .62, .62 - Math.cos(1) * .62, 0], [0, 0, 1]); g.position.set(0, .14, (b - 1) * .2); g.rotation.set(0, (b - 1) * .25, (b - 1) * .12); q.add(g); } },
    kErdbeere: q => { teller(q, .62); for (const [x, z, r] of [[-.25, .12, .2], [.27, .1, 2.9], [0, -.22, .5]]) { const g = new T.Group(); la(g, M('#e0303a', { roughness: .3 }), [[.001, 0], [.07, .06], [.16, .2], [.21, .33], [.17, .42], [.001, .44]], [0, 0, 0]); for (let i = 0; i < 5; i++) cp(g, '#3f8a34', [.03, .14], [Math.cos(i * 1.26) * .08, .46, Math.sin(i * 1.26) * .08], [Math.sin(i * 1.26) * 1.4, 0, -Math.cos(i * 1.26) * 1.4]); for (let i = 0; i < 10; i++) sp(g, '#ffe082', .018, [Math.cos(i * 2.4) * .2, .12 + (i % 4) * .07, Math.sin(i * 2.4) * .2]); g.position.set(x, .3, z); g.rotation.set(0, r, 1.35); q.add(g); } },
    kTrauben: q => { const c = M('#9ccc65', { roughness: .25 }); let n = 0; for (let j = 0; j < 5; j++) for (let i = 0; i < 5 - j; i++) { const a = n++ * 2.4; sp(q, c, .14, [(i - (4 - j) / 2) * .22 + Math.sin(a) * .02, .95 - j * .19, Math.cos(a) * .1]); } cy(q, '#6b4223', [.025, .03, .3, 6], [0, 1.15, 0]); sp(q, '#5c9a3c', .16, [.15, 1.2, 0], [1.4, .25, .8]); },
    kGurke: q => { cp(q, M('#3f8a34', { roughness: .45 }), [.2, 1.1], [-.1, .2, 0], [0, 0, 1.57]); for (let i = 0; i < 10; i++) sp(q, '#6cb04f', .025, [-.7 + i * .13, .2 + Math.sin(i * 2) * .14, .17]); cy(q, '#d7efc0', [.19, .19, .06, 24], [.75, .2, .1], [0, 0, 1.57]); cy(q, '#3f8a34', [.2, .2, .05, 24], [.73, .2, .1], [0, 0, 1.57]); },
    kTomate: q => { for (const [x, s] of [[-.3, 1], [.36, .82]]) { sp(q, M('#e53935', { roughness: .3 }), .38 * s, [x, .34 * s, 0], [1, .85, 1]); for (let i = 0; i < 5; i++) cp(q, '#3f8a34', [.025, .12], [x + Math.cos(i * 1.26) * .07, .64 * s, Math.sin(i * 1.26) * .07], [Math.sin(i * 1.26) * 1.3, 0, -Math.cos(i * 1.26) * 1.3]); } },
    kBrokkoli: q => { cy(q, '#a5c96a', [.1, .15, .55, 12], [0, .27, 0]); for (let i = 0; i < 8; i++) { const a = i * .785; sp(q, M('#2e7d32', { roughness: .95, art: 'fels' }), .22, [Math.cos(a) * .25, .6 + (i % 2) * .08, Math.sin(a) * .25], [1, .85, 1]); } sp(q, M('#2e7d32', { roughness: .95, art: 'fels' }), .26, [0, .78, 0]); },
    kMilch: q => { bx(q, '#ffffff', [.55, .95, .55], [-.15, .48, 0], undefined, .02); ex(q, '#ffffff', [[-.275, 0], [.275, 0], [0, .24]], .55, 0, [-.15, .95, 0]); bx(q, '#ffffff', [.55, .08, .04], [-.15, 1.22, 0]); bx(q, '#2c6fae', [.56, .32, .56], [-.15, .5, 0], undefined, .02); for (const [x, y] of [[-.28, .82], [-.05, .78]]) sp(q, '#1d2b53', .06, [x, y, .28], [1.3, 1, .2]); cy(q, '#ffffff', [.18, .16, .45, 20], [.42, .23, .15]); },
    kJoghurt: q => { la(q, '#ffffff', [[.001, 0], [.3, 0], [.38, .58], [.4, .61], [.001, .61]], [0, 0, 0]); cy(q, '#7fb3d5', [.41, .41, .03, 28], [0, .62, 0]); bx(q, '#7fb3d5', [.42, .2, .02], [0, .3, .34], [-.13, 0, 0], .01); cy(q, '#c9d2da', [.03, .03, .7, 8], [.3, .7, 0], [0, 0, -.4]); },
    kButter: q => { bx(q, '#ffe08a', [.85, .36, .46], [0, .18, 0], undefined, .05); bx(q, '#f4f1e6', [.5, .38, .48], [.2, .19, 0], undefined, .05); bx(q, '#2e7d32', [.3, .2, .02], [.2, .2, .25], undefined, .01); },
    kHonig: q => { cy(q, M('#f0a81a', { roughness: .12 }), [.32, .32, .62, 26], [0, .31, 0]); cy(q, '#c98a2a', [.34, .34, .13, 26], [0, .68, 0]); bx(q, '#fff4e2', [.36, .3, .02], [0, .3, .32], undefined, .01); cy(q, '#a8743f', [.025, .025, .8, 8], [.42, .55, 0], [0, 0, -.35]); for (let i = 0; i < 3; i++) cy(q, '#c98a4a', [.09, .09, .05, 12], [.55 + i * .03, .25 + i * .07, 0], [0, 0, -.35]); },
    kMarmelade: q => { cy(q, M('#ad1457', { roughness: .12 }), [.32, .32, .62, 26], [0, .31, 0]); cy(q, '#ffffff', [.34, .34, .13, 26], [0, .68, 0]); for (let i = 0; i < 8; i++) cy(q, '#e53935', [.05, .05, .02, 10], [Math.cos(i * .785) * .22, .75, Math.sin(i * .785) * .22]); bx(q, '#fff4e2', [.36, .3, .02], [0, .3, .32], undefined, .01); sp(q, '#e53935', .07, [0, .3, .34], [1, 1.2, .3]); },
    kSaft: q => { la(q, M('#f2b632', { roughness: .1 }), [[.001, 0], [.26, 0], [.27, .65], [.13, .9], [.1, 1], [.001, 1]], [0, 0, 0]); cy(q, '#43a047', [.11, .11, .12, 16], [0, 1.05, 0]); bx(q, '#ffffff', [.4, .3, .02], [0, .38, .27], undefined, .01); sp(q, '#e53935', .08, [0, .38, .29], [1, 1, .3]); },
    kHaehnchen: q => { teller(q); sp(q, M('#b8682e', { roughness: .55 }), .3, [-.12, .3, 0], [1.4, .8, .9]); cy(q, '#fbf3e4', [.05, .06, .42, 10], [.38, .3, 0], [0, 0, 1.57]); for (const z of [-.05, .05]) sp(q, '#fbf3e4', .08, [.6, .3 + z, z]); },
    kToast: q => { for (const [y, r] of [[.06, .2], [.17, -.15]]) { bx(q, M('#c98a3c', { roughness: .9 }), [.8, .1, .8], [0, y, 0], [0, r, 0], .08); bx(q, '#f8ecd2', [.68, .02, .68], [0, y + .05, 0], [0, r, 0], .06); } },
    kSemmel: q => { sp(q, M('#c8813e', { roughness: .65 }), .45, [0, .28, 0], [1.15, .62, 1]); for (const r of [0, 1.57]) bx(q, '#f2d29b', [.55, .04, .06], [0, .55, 0], [0, r + .3, 0], .02); },
    kCroissant: q => { const c = M('#d9933f', { roughness: .5 }); for (let i = -5; i <= 5; i++) { const a = i * .24, t = Math.abs(i) / 5; sp(q, c, .3 - t * .2, [Math.sin(a) * .55, .2, .3 - Math.cos(a) * .55], [.9, .8 - t * .2, 1], [0, a, 0]); if (i % 2 === 0 && Math.abs(i) < 5) to(q, '#b8702c', [.25 - t * .17, .02], [Math.sin(a) * .55, .2, .3 - Math.cos(a) * .55], [0, a + 1.57, 0]); } },
    kKuchen: q => { teller(q, .75); la(q, M('#d9a35c', { roughness: .8 }), [[.16, .06], [.62, .06], [.64, .16], [.52, .6], [.32, .66], [.18, .56], [.16, .06]], [0, 0, 0]); to(q, '#fbf7ee', [.42, .07], [0, .62, 0], [Math.PI / 2, 0, 0]); for (let i = 0; i < 10; i++) sp(q, '#6b3a22', .07, [Math.cos(i * .63) * .55, .2 + (i % 3) * .12, Math.sin(i * .63) * .55], [.4, 1.2, .4]); },
    kSalzstangen: q => { cy(q, M('#e8f4f2', { roughness: .1 }), [.28, .24, .5, 20], [0, .25, 0]); for (let i = 0; i < 11; i++) { cy(q, '#a3602c', [.025, .025, 1, 6], [Math.cos(i * 2.4) * .12, .7, Math.sin(i * 2.4) * .12], [Math.sin(i * 2.4) * .2, 0, Math.cos(i * 2.4) * .2]); sp(q, '#ffffff', .02, [Math.cos(i * 2.4) * .2, 1.05, Math.sin(i * 2.4) * .2]); } },
    kSpaetzle: q => { teller(q); for (let i = 0; i < 46; i++) { const a = i * 2.4, r = Math.sqrt(i / 46) * .45; cp(q, '#f2cf5a', [.035, .14], [Math.cos(a) * r, .14 + (1 - r * 2) * .1, Math.sin(a) * r], [a, a * 1.7, a * .6]); } for (let i = 0; i < 6; i++) sp(q, '#43a047', .03, [Math.cos(i) * .15, .3, Math.sin(i) * .15]); },
    kFischstaebchen: q => { teller(q); for (let i = 0; i < 4; i++) bx(q, M('#e39a3e', { roughness: 1, art: 'fels' }), [.6, .12, .16], [-.05, .12 + (i > 2) * .1, -.27 + i * .18 - (i > 2) * .27], [0, (i - 1.5) * .08, 0], .03); sp(q, '#ffe14a', .14, [.45, .14, .3], [1, .6, .6]); },
    kPfannkuchen: q => { teller(q); for (let i = 0; i < 4; i++) cy(q, M('#e8b25a', { roughness: .7 }), [.48, .48, .05, 30], [0, .1 + i * .055, 0], [0, 0, (i % 2 - .5) * .04]); sp(q, '#b5651d', .3, [0, .32, 0], [1, .1, 1]); for (let i = 0; i < 5; i++) sp(q, '#c2185b', .06, [Math.cos(i * 1.26) * .2, .36, Math.sin(i * 1.26) * .2]); },
    kKnoedel: q => { teller(q); sp(q, '#8d5a3b', .45, [0, .08, 0], [1, .12, .8]); for (const x of [-.25, .25]) { sp(q, M('#e8d3a5', { roughness: .9 }), .28, [x, .33, 0]); for (let i = 0; i < 9; i++) sp(q, i % 3 ? '#a8743f' : '#43a047', .035, [x + Math.cos(i * 2.4) * .2, .33 + Math.sin(i * 1.7) * .17, .2]); } },
    kFrikadelle: q => { teller(q); for (const [x, z] of [[-.22, .05], [.25, -.08]]) sp(q, M('#8a4f2a', { roughness: 1, art: 'fels' }), .3, [x, .2, z], [1, .45, 1]); sp(q, '#f2c94c', .08, [.1, .2, .35], [1, .4, 1]); },
    kGfPizza: q => { window.essen.pizza(q); cy(q, '#e9c38a', [.015, .015, .7, 6], [.25, .45, .1]); flaeche(q, SIEGEL, .34, .34, [.25, .7, .11]); flaeche(q, SIEGEL, .34, .34, [.25, .7, .09], [0, Math.PI, 0]); },
    kPolenta: q => { schale(q, '#f2c94c'); for (let i = 0; i < 20; i++) { const a = i * 2.4, r = Math.sqrt(i / 20) * .5; sp(q, i % 3 ? '#f5d264' : '#e8b93a', .08, [Math.cos(a) * r, .5, Math.sin(a) * r], [1, .35, 1]); } },
    kGriesbrei: q => { schale(q, '#f7efd8'); for (let i = 0; i < 16; i++) sp(q, '#9c6b3a', .02, [Math.cos(i * 2.4) * .3 * Math.sqrt(i / 16), .5, Math.sin(i * 2.4) * .3 * Math.sqrt(i / 16)]); for (let i = 0; i < 5; i++) sp(q, '#c62828', .07, [Math.cos(i * 1.26) * .32, .52, Math.sin(i * 1.26) * .32]); },
    kMuesli: q => { schale(q, '#fff8ec'); for (let i = 0; i < 34; i++) { const a = i * 2.4, r = Math.sqrt(i / 34) * .5; if (i % 4 === 0) sp(q, '#4a2a1a', .045, [Math.cos(a) * r, .52, Math.sin(a) * r]); else bx(q, '#d9b27a', [.11, .025, .09], [Math.cos(a) * r, .51 + (i % 3) * .015, Math.sin(a) * r], [a, a, a * .3], .01); } },
    kSchoko: q => { bx(q, M('#5a3220', { roughness: .35 }), [1, .07, .55], [0, .04, 0], undefined, .02); for (let i = 0; i < 8; i++) bx(q, M('#5a3220', { roughness: .35 }), [.22, .05, .23], [-.36 + (i % 4) * .24, .1, -.13 + Math.floor(i / 4) * .26], undefined, .02); bx(q, '#2c6fae', [.42, .14, .6], [.32, .07, 0], undefined, .03); bx(q, K.STEEL, [.08, .13, .59], [.08, .065, 0], undefined, .01); },
    kWaffelriegel: q => { for (const [z, l] of [[-.18, .9], [.2, .55]]) { bx(q, M('#5a3220', { roughness: .4 }), [l, .22, .22], [-(.9 - l) / 2, .12, z], undefined, .05); for (let i = 0; i < 4; i++) bx(q, i % 2 ? '#7a4520' : '#e8c48a', [.03, .045, .18], [.45 - (.9 - l) + .01, .05 + i * .045, z], undefined, .005); } },
    kLakritz: q => { for (const x of [-.32, .32]) for (const r of [.08, .16, .24, .32]) to(q, M('#1a1a1a', { roughness: .3 }), [r, .045], [x, .06, 0], [Math.PI / 2, 0, 0]); sp(q, '#ef5d9a', .05, [-.32, .1, 0]); sp(q, '#ef5d9a', .05, [.32, .1, 0]); },
    kEiswaffel: q => { cy(q, M('#d9a35c', { roughness: .7, art: 'fels' }), [.27, .02, .85, 18], [0, .43, 0]); sp(q, '#f8bbd0', .28, [0, .9, 0]); sp(q, '#fff3c4', .24, [0, 1.2, 0]); sp(q, '#c2185b', .06, [0, 1.45, 0]); },
    kPopcorn: q => { cy(q, '#ffffff', [.42, .3, .75, 24], [0, .38, 0]); for (let i = 0; i < 8; i++) bx(q, '#e53935', [.12, .74, .02], [Math.cos(i * .785) * .36, .38, Math.sin(i * .785) * .36], [0, -i * .785 + 1.57, 0], .01); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(i / 26) * .38; sp(q, M('#fff8e1', { roughness: .9, art: 'fels' }), .1, [Math.cos(a) * r, .8 + (1 - r * 2.2) * .12, Math.sin(a) * r], [1, .8, 1]); } },
    kErdnuss: q => { schale(q); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = Math.sqrt(i / 16) * .45; for (const s of [-1, 1]) sp(q, M('#d9a35c', { roughness: .7 }), .075, [Math.cos(a) * r + Math.cos(a) * s * .055, .45, Math.sin(a) * r + Math.sin(a) * s * .055], [1, .8, 1]); } },
    kErdnussTeig: q => { schale(q); for (let i = 0; i < 18; i++) { const a = i * 2.4, r = Math.sqrt(i / 18) * .45; sp(q, M('#c98a3c', { roughness: 1, art: 'fels' }), .11, [Math.cos(a) * r, .47, Math.sin(a) * r]); } },
    kQuinoa: q => { koernig(q, '#efe2bd', 110); for (let i = 0; i < 14; i++) sp(q, '#9c3d2a', .06, [Math.cos(i * 2.4) * .4 * Math.sqrt(i / 14), .5, Math.sin(i * 2.4) * .4 * Math.sqrt(i / 14)], [1, .7, 1]); },
    kBulgur: q => koernig(q, '#c9a063', 110),
    // Krümel-Alarm
    krToaster: q => { bx(q, K.STEEL, [1, .62, .55], [0, .31, 0], undefined, .16); for (const z of [-.1, .1]) bx(q, '#2a3040', [.62, .02, .08], [0, .625, z]); bx(q, '#e8c48a', [.5, .34, .05], [0, .7, -.1], undefined, .04); bx(q, '#c98a3c', [.5, .34, .05], [0, .7, .1], undefined, .04); bx(q, '#2a3040', [.06, .1, .12], [.53, .35, 0], undefined, .02); kr(q, 14, '#b5763a', 0, .45, .5, .02); },
    krMesser: q => { bx(q, M('#b07a45', { art: 'holz' }), [1.2, .06, .7], [0, .03, 0], undefined, .02); bx(q, '#e8c48a', [.45, .08, .45], [-.25, .1, 0], [0, .2, 0], .05); bx(q, K.STEEL, [.55, .015, .08], [.25, .08, .15], [0, -.4, 0], .005); bx(q, '#2a3040', [.3, .05, .07], [.6, .09, .3], [0, -.4, 0], .02); kr(q, 16, '#b5763a', .2, .1, .3, .08); },
    krButter: q => { window.essen.kButter(q); kr(q, 12, '#a0612c', -.15, 0, .2, .37); bx(q, K.STEEL, [.04, .4, .1], [-.1, .45, 0], [0, 0, .5], .01); },
    krTopf: q => { topf(q, '#9fd3e8'); for (let i = 0; i < 4; i++) sp(q, M('#ffffff', { e: '#ffffff', emissiveIntensity: .3 }), .1, [Math.sin(i * 2) * .2, .8 + i * .15, Math.cos(i * 2) * .1], [1, .6, 1]); },
    krTopfAlt: q => { topf(q, '#e8dfc4'); for (let i = 0; i < 10; i++) to(q, '#f2cf7a', [.07, .02], [Math.cos(i * 2.4) * .3, .6, Math.sin(i * 2.4) * .3], [1.4, i, 0]); },
    krFritteuse: q => { bx(q, K.STEEL, [1, .55, .65], [0, .28, 0], undefined, .06); bx(q, '#e0b040', [.85, .02, .5], [0, .56, 0]); bx(q, '#9aa3ad', [.5, .25, .4], [.05, .62, 0], undefined, .02); cy(q, '#2a3040', [.03, .03, .5, 8], [-.45, .75, 0], [0, 0, 1.2]); for (let i = 0; i < 6; i++) bx(q, '#f2c14e', [.05, .3, .05], [-.1 + i * .06, .8, (i % 2) * .1 - .05], [0, 0, (i % 3 - 1) * .2], .01); sp(q, M('#c98a3c', { roughness: 1, art: 'fels' }), .2, [.35, .7, 0], [1.2, .3, .9]); },
    krBlech: q => { bx(q, '#3a3f4a', [1.3, .05, .9], [0, .025, 0], undefined, .02); bx(q, '#fbf7ee', [1.2, .01, .8], [0, .055, 0], undefined, .005); const b = new T.Group(); window.essen.kGfPizza(b); b.scale.setScalar(.7); b.position.y = .05; q.add(b); },
    krTorte: q => { teller(q, .7); cy(q, '#f8bbd0', [.5, .5, .4, 30], [0, .3, 0]); cy(q, '#ffffff', [.52, .52, .06, 30], [0, .5, 0]); for (let i = 0; i < 5; i++) { const a = i * 1.257; cy(q, ['#2c6fae', '#ffd84a', '#43a047', '#e53935', '#8a5fb0'][i], [.03, .03, .25, 8], [Math.cos(a) * .3, .65, Math.sin(a) * .3]); sp(q, M('#ffd84a', { e: '#ffb300' }), .045, [Math.cos(a) * .3, .82, Math.sin(a) * .3], [1, 1.5, 1]); } flaeche(q, SIEGEL, .3, .3, [0, .32, .52]); },
    krMarmelade: q => { window.essen.kMarmelade(q); bx(q, K.STEEL, [.05, .55, .1], [.05, .8, 0], [0, 0, -.3], .01); kr(q, 8, '#b5763a', .12, 0, .1, .83); },
    krKruemel: q => { teller(q); bx(q, '#e8c48a', [.6, .1, .6], [0, .12, 0], undefined, .05); bx(q, '#f8ecd2', [.5, .02, .5], [0, .17, 0], undefined, .04); for (let i = 0; i < 3; i++) sp(q, '#a0612c', .045, [.08 + i * .06, .2, -.05 + i * .04]); },
    krDose: q => { bx(q, '#22a39f', [1, .38, .65], [0, .19, 0], undefined, .08); bx(q, '#7ad3c9', [1.04, .1, .69], [0, .4, 0], undefined, .05); for (const x of [-.5, .5]) bx(q, '#ffd84a', [.06, .2, .2], [x * 1.04, .33, 0], undefined, .02); },
  });
  const KUECHE = Object.keys(ESSEN);
  // Was in eine Brotdose passt (fürs Pausenbrot)
  const DOSE = new Set(['apfel', 'moehre', 'kaese', 'ei', 'brot', 'breze', 'keks', 'kBanane', 'kErdbeere', 'kTrauben', 'kGurke', 'kTomate', 'kSchoko', 'kPopcorn', 'kErdnuss', 'kToast', 'kSemmel', 'kCroissant', 'kKuchen', 'kSalzstangen', 'kWaffelriegel']);
  // Gesehene Lebensmittel merken: Neue kommen zuerst, dann die am längsten nicht gesehenen
  const GKEY = 'kueche-gesehen', gesehen = () => { try { return JSON.parse(localStorage.getItem(GKEY) || '[]'); } catch { return []; } };
  const merke = k => { try { const l = gesehen().filter(x => x !== k); l.push(k); localStorage.setItem(GKEY, JSON.stringify(l.slice(-160))); } catch {} };
  const reihe = (l, ges) => { const pos = new Map(ges.map((k, i) => [k, i + 1])); return misch(l).sort((a, b) => (pos.get(a) || 0) - (pos.get(b) || 0)); };
  // Modelle nur einmal bauen, danach klonen
  const MOD = {}, roh = k => MOD[k] ||= (() => { const q = new T.Group(); (KMOD[k] || window.essen[k] || (x => sp(x, '#cccccc', .4, [0, .4, 0])))(q); return K.bake(q); })();
  const pkt = g => g.ok === 1 ? '1 Punkt' : `${g.ok} Punkte`, DOSE_POS = [0, 1.11, .32], quer = () => innerWidth > innerHeight * 1.3 && innerHeight < 560;
  Spiel.neu('kueche', {
    dauer: 80, tipp: () => 'Paulina verträgt kein Gluten. Was darf in den Topf? Schnelle Antworten bringen Blitz-Sekunden.',
    // quer: Szene unter Tafel und Tipp, damit Paulina hinter der Arbeitsfläche zu sehen ist
    blick: () => quer() ? { von: [0, .5, 1], auf: [0, 1.55, 0], w: 5, h: 2.2, oben: .42, unten: .2 } : { von: [0, .5, 1], auf: [0, 1.5, 0], w: 5, h: 4.4, oben: .2, unten: .24 },
    start(g) {
      Spiel.zimmer(g.root, { wand: '#a9dccb', boden: '#e9e2d4', w: 12, d: 8, art: 'kacheln' }); const q = new T.Group(), L = g.lv; const SF = M('#3d7f86', { roughness: .4 }), SG = M('#4a939a', { roughness: .35 }); bx(q, SF, [9, .9, 1.9], [0, .45, 0], undefined, .05); for (let i = -3; i < 4; i++) { bx(q, SG, [1.12, .66, .04], [i * 1.26, .5, .96], undefined, .03); cp(q, K.GOLD, [.022, .3], [i * 1.26, .7, 1.01], [0, 0, 1.571]); } bx(q, M('#b07a45', { art: 'holz', roughness: .5 }), [9.2, .14, 2.05], [0, .95, 0], undefined, .04); bx(q, L ? '#22a39f' : '#d9a35c', [1.9, .1, 1.3], [0, 1.06, .1], undefined, .05); cy(q, '#ef5d60', [.62, .55, .75, 36], [1.85, 1.4, .1]); to(q, '#ffffff', [.62, .05], [1.85, 1.78, .1], [1.57, 0, 0]); for (const s of [-1, 1]) to(q, '#2a3040', [.14, .04], [1.85 + s * .7, 1.55, .1]); cy(q, '#7a8794', [.5, .4, .8, 28], [-1.85, 1.42, .1]); cy(q, '#2a3040', [.46, .46, .03, 28], [-1.85, 1.82, .1]); for (const x of [-3, 3]) { bx(q, SF, [2.7, 1.5, .8], [x, 3.9, -3.3], undefined, .05); for (const s of [-1, 1]) { bx(q, SG, [1.18, 1.3, .04], [x + s * .65, 3.9, -2.88], undefined, .03); cp(q, K.GOLD, [.025, .26], [x + s * .16, 3.5, -2.83]); } } Haus.deko.fenster(q, [0, 3.35, -3.86], 1.9, '#f7d154'); if (L > 1) { bx(q, '#ffd84a', [.8, .55, .5], [-.1, 1.3, -.72], undefined, .14); bx(q, '#2a3040', [.5, .04, .08], [-.1, 1.58, -.72]); } if (L > 2) for (let i = 0; i < 4; i++) { cy(q, M('#dff2f2', { roughness: .1 }), [.17, .17, .5, 18], [.85 + i * .4, 1.27, -.75]); cy(q, '#ef5d60', [.18, .18, .1, 18], [.85 + i * .4, 1.55, -.75]); } if (L > 3) { bx(q, '#34507e', [1.5, 1.2, .9], [-3.4, 1.65, -.3], undefined, .08); bx(q, M('#ffb54a', { e: '#c96a10' }), [1, .6, .03], [-3.4, 1.6, .17], undefined, .02); } if (L > 4) { cy(q, K.GOLD, [.03, .03, 3, 8], [0, 3.05, -1.6], [0, 0, 1.57]); for (let i = 0; i < 5; i++) { cy(q, K.GOLD, [.2, .2, .07, 20], [-1.2 + i * .6, 2.6, -1.6], [1.57, 0, 0]); cy(q, K.GOLD, [.02, .02, .36, 6], [-1.2 + i * .6, 2.86, -1.6]); } } g.root.add(K.bake(q)); g.pa = Fig.mensch('paulina'); g.pa.position.set(-1, .15, -1.5); g.pa.scale.setScalar(1.15); g.root.add(g.pa);
      // Brotdose mit Klappdeckel und goldener Ring für Goldteile
      g.dose = new T.Group(); { const b = new T.Group(); bx(b, '#22a39f', [1.05, .34, .68], [0, .17, 0], undefined, .07); bx(b, '#1b7f7b', [.93, .02, .56], [0, .33, 0], undefined, .01); g.dose.add(K.bake(b)); const d = new T.Group(); bx(d, '#7ad3c9', [1.09, .08, .72], [0, .04, .36], undefined, .04); for (const x of [-.3, .3]) bx(d, '#ffd84a', [.14, .05, .05], [x, .02, .73], undefined, .02); g.deckel = K.bake(d); g.deckel.position.set(0, .34, -.36); g.dose.add(g.deckel); } g.dose.position.set(...DOSE_POS); g.dose.visible = false; g.root.add(g.dose);
      { const r = new T.Group(); to(r, K.GOLD, [.75, .06], [0, 0, 0], [Math.PI / 2, 0, 0]); for (let i = 0; i < 8; i++) sp(r, M('#fff3b0', { e: '#ffd84a' }), .06, [Math.cos(i * .785) * .75, .05, Math.sin(i * .785) * .75]); g.gring = K.bake(r); g.gring.visible = false; g.root.add(g.gring); }
      g.mods = []; g.n = 0; g.ok = 0; g.serie = 0; g.best = 0; g.blitz = 0; g.dauer += [0, 15, 15, 15, 15, 30][g.lv]; g.lupe = [0, 0, 2, 2, 4, 7][g.lv]; g.frei = g.lv > 2 ? 1 : 0; g.tasteG = 1;
      // Runde zusammenstellen: am Anfang klare Fälle, mit dem Fortschritt mehr Fallen und Packungen
      const st = g.schwer, maxS = st < .12 ? 1 : st < .35 ? 2 : 3, ges = gesehen(), weg = new Set(), s = k => KST[k] || 2, pk = k => !!KZ[k], gl = k => !!ESSEN[k][1];
      const nimm = (f, n) => { const l = reihe(KUECHE.filter(k => !weg.has(k) && window.essen[k] && f(k)), ges).slice(0, n); l.forEach(k => weg.add(k)); return l; };
      const det = nimm(k => pk(k) && s(k) <= Math.max(2, maxS) && (g.gross || s(k) < 3 || st > .5), 1)[0];
      const nb = g.gross ? 5 : 4, nf = g.gross ? 3 : 2, mb = Math.min(maxS, 2), brot = [...nimm(k => DOSE.has(k) && !gl(k) && s(k) <= mb, nf), ...nimm(k => DOSE.has(k) && gl(k) && s(k) <= mb, nb - nf)];
      const okE = k => s(k) <= maxS && (!pk(k) || g.gross || s(k) < 3), anf = [...nimm(k => s(k) === 1 && !gl(k), 1), ...nimm(k => s(k) === 1 && gl(k), 1), ...nimm(k => s(k) === 1, 1)];
      const rest = [...nimm(k => okE(k) && !gl(k), 2), ...nimm(k => okE(k) && gl(k), 3)].sort((a, b) => s(a) - s(b) || Math.random() - .5);
      const E = [...misch(anf), ...rest].map(k => ({ t: 'e', k })), kz = reihe(KR.map((x, i) => 'kr' + i), ges).map(x => +x.slice(2));
      const SO = misch([brot.some(k => !gl(k)) && brot.some(gl) && { t: 'brot', ks: misch(brot) }, { t: 'krue', i: kz[0] }, det && { t: 'det', k: det }, st >= .35 && { t: 'krue', i: kz[1] }].filter(Boolean));
      g.li = []; E.forEach((e, i) => { g.li.push(e); if (i % 3 === 2 && SO.length) g.li.push(SO.shift()); }); g.li.push(...SO);
      const sp2 = g.li.filter((a, i) => a.t === 'e' && i > g.li.length / 2); if (sp2.length) eins(sp2).gold = 1;
      g.max = g.li.reduce((x, a) => x + (a.t === 'brot' || a.gold ? 2 : 1), 0); // Goldteile zählen auch im Höchstwert doppelt: ein Fehler lässt sich nicht wegzaubern
      for (const a of g.li) for (const k of a.ks || [a.t === 'krue' ? KR[a.i][3] : a.k]) roh(k);
      this.neu(g);
    },
    klon(g, k) { const m = roh(k).clone(); g.mods.push(m); g.root.add(m); return m; },
    neu(g) {
      const a = g.li[g.n]; g.a = a; g.zt = 0; g.lupeAn = 0; if (a.t === 'brot') return this.brot(g);
      const kk = a.t === 'krue' ? KR[a.i][3] : a.k; g.k = kk; g.e = a.t === 'krue' ? KR[a.i].slice(0, 3) : ESSEN[kk]; merke(a.t === 'krue' ? 'kr' + a.i : kk);
      g.m = this.klon(g, kk); g.m.position.set(0, 3.4, .1); g.m.scale.setScalar(.95); g.m.rotation.set(0, 0, 0); g.ph = a.t === 'det' ? 'det' : 'da';
      // Blitz-Zeit: wird mit jedem Teil und mit dem Fortschritt kürzer
      g.bt = klemm((a.t === 'e' ? 6 : 9) - g.n * .18 - g.schwer * 1.5 + (g.gross ? 0 : 1.5), 2.6, 9); this.zeig(g);
    },
    kopf(g) { const a = g.a; return `${g.serie > 1 ? `<span class="k-serie">Serie ${g.serie}</span>` : ''}${a.gold ? '<em class="k-art gold">Goldteil: doppelte Punkte</em>' : a.t === 'krue' ? '<em class="k-art">Krümel-Alarm!</em>' : a.t === 'det' ? '<em class="k-art">Detektiv-Runde</em>' : ''}`; },
    zeig(g) {
      const a = g.a, e = g.e, z = KZ[g.k], L = g.lupe ? `<button class="knopf gelb" data-g="lupe">Lupe benutzen (${g.lupe})</button>` : '', B = a.t === 'det' ? '' : `<i class="k-blitz" style="animation-duration:${g.bt}s"></i>`;
      Spiel.stand(g.n / g.li.length, pkt(g));
      if (a.t === 'det') { Spiel.gui.innerHTML = `<div class="tafel k-det${a.gold ? ' k-gold' : ''}">${this.kopf(g)}<b>${e[0]}</b><small>Wo steckt Gluten? Tippe die Zutat an.</small></div><div class="unten"><div class="k-chips">${z.z.map((n, i) => `<button class="knopf hell" data-g="z${i}">${n}</button>`).join('')}<button class="knopf gruen k-kein" data-g="kein">Kein Gluten drin</button></div>${L}</div>`; return; }
      const kr = a.t === 'krue';
      Spiel.gui.innerHTML = `<div class="tafel${kr ? ' k-satz' : ''}${a.gold ? ' k-gold' : ''}">${this.kopf(g)}<b>${e[0]}</b>${e[3] ? `<small>${e[3]}</small>` : ''}${B}</div><div class="unten"><div class="reihe zwei"><button class="knopf rot" data-g="1">${kr ? 'Nicht sicher' : 'Enthält Gluten'}</button><button class="knopf gruen" data-g="0">${kr ? 'Sicher' : 'Glutenfrei'}</button></div>${L}</div>`;
    },
    knopf(g, w) {
      if (w === 'weiter') { if (g.ph === 'weg' && g.zt > .35) this.weiter(g); return; }
      if (w === 'lupe') return this.lupe(g);
      if (g.ph === 'da') { if (w === '1' || w === '0') this.antwort(g, +w === g.e[1]); return; }
      if (g.ph === 'det') { const z = KZ[g.k], gn = z.g.map(i => z.z[i]).join(', '); let ok, t, i = -1; if (w === 'kein') { ok = !z.g.length; t = ok ? 'Stimmt, hier ist kein Gluten drin. ' : `Doch! Gluten steckt in: ${gn}. `; } else if (w[0] === 'z') { i = +w.slice(1); ok = z.g.includes(i); t = ok ? `Gefunden: ${z.z[i]}! ` : `Kein Gluten in: ${z.z[i]}. ${gn ? `Gluten steckt in: ${gn}. ` : 'Hier ist gar kein Gluten drin. '}`; } else return; this.antwort(g, ok, t + g.e[2], i); }
    },
    lupe(g) {
      if (!g.lupe || g.lupeAn) return; const a = g.a;
      if (a.t === 'brot') { const b = g.bi.find(b => !b.weg && ESSEN[b.k][1]); if (!b) return; g.lupe--; Snd.kauf(); this.flieg(g, b, 0); this.brotTafel(g, `<b>Lupe: ${ESSEN[b.k][0]} hat Gluten.</b><small>${ESSEN[b.k][2]}</small>`); this.lupeKnopf(g); return; }
      if (!['da', 'det'].includes(g.ph)) return; g.lupe--; g.lupeAn = 1; g.dauer += 2; Snd.kauf();
      if (a.t === 'det') { const z = KZ[g.k]; Spiel.gui.querySelectorAll('.k-chips button').forEach(b => { const d = b.dataset.g; if (z.g.length ? d[0] === 'z' && z.g.includes(+d.slice(1)) : d === 'kein') b.classList.add('k-lupe'); }); }
      else Spiel.gui.querySelector('.tafel').innerHTML = `${this.kopf(g)}<b>${g.e[0]}</b><small>${g.e[2]}</small>`;
      Spiel.gui.querySelector('[data-g=lupe]')?.remove();
    },
    lupeKnopf(g) { const b = Spiel.gui.querySelector('[data-g=lupe]'); if (!b) return; if (!g.lupe || !g.bi.some(b => !b.weg && ESSEN[b.k][1])) b.remove(); else b.textContent = `Lupe benutzen (${g.lupe})`; },
    // Eine Meldung zur Zeit
    sag(g, t, v, kl = '') { if (g.t < (g.sagBis || 0)) return; g.sagBis = g.t + (kl.includes('lang') ? 2.9 : 1.4); Spiel.wort(t, v, kl); },
    antwort(g, ok, txt, wahl) {
      const a = g.a, e = g.e; let rett = 0; if (!ok && g.frei) { g.frei = 0; rett = 1; }
      const schnell = ok && g.zt < g.bt && a.t !== 'det';
      if (ok) { g.ok += a.gold ? 2 : 1; g.serie++; g.best = Math.max(g.best, g.serie); } else { if (rett) g.ok += a.gold ? 2 : 1; g.serie = 0; }
      if (schnell) { g.blitz++; g.dauer += 1; }
      if (ok && g.serie % 5 === 0) { const nx = g.li.slice(g.n + 1).find(x => x.t === 'e' && !x.gold); if (nx) { nx.gold = 1; g.max++; } this.sag(g, nx ? `Serie ${g.serie}! Goldteil kommt` : `Serie ${g.serie}!`, v3(0, 2.6, .3), 'lang'); }
      else if (schnell) this.sag(g, 'Blitz! +1 s', v3(0, 2.6, .3));
      g.ph = 'weg'; g.zt = 0; g.ri = e[1] ? -1 : 1; g.gring.visible = false;
      const kopf = ok ? (a.gold ? 'Richtig! Doppelte Punkte!' : 'Richtig!') : rett ? 'Reserveteller! Zählt nicht.' : 'Leider nein.';
      if (a.t === 'det') { const z = KZ[g.k]; Spiel.gui.querySelectorAll('.k-chips button').forEach(b => { const d = b.dataset.g, ist = z.g.length ? d[0] === 'z' && z.g.includes(+d.slice(1)) : d === 'kein'; b.disabled = true; b.classList.add(ist ? 'k-ja' : (d === 'z' + wahl || (d === 'kein' && wahl === -1)) ? 'k-nein' : 'k-blass'); }); Spiel.gui.querySelector('.tafel').outerHTML = `<div class="tafel ${ok ? 'ok' : 'nein'}"><b>${kopf}</b><small>${txt}</small></div>`; Spiel.gui.querySelector('[data-g=lupe]')?.remove(); Spiel.gui.querySelector('.unten').insertAdjacentHTML('beforeend', '<button class="knopf hell k-weiter" data-g="weiter">Weiter</button>'); }
      else Spiel.gui.innerHTML = `<div class="tafel ${ok ? 'ok' : 'nein'}"><b>${kopf}</b><small>${txt || e[2]}</small></div><div class="unten"><button class="knopf hell k-weiter" data-g="weiter">Weiter</button></div>`;
      if (ok) Snd.gut(Math.min(12, g.serie + 1)); else { Snd.schlecht(); g.fakt = e[2]; }
      g.warten = ok ? ((KST[g.k] || 1) >= 3 || a.t !== 'e' ? 2.4 : 1.2) : 4.5; Spiel.stand((g.n + 1) / g.li.length, pkt(g));
    },
    weiter(g) {
      if (g.a.t === 'brot') { for (const b of g.bi) g.root.remove(b.m); g.dose.visible = false; } else g.root.remove(g.m);
      g.n++; if (g.n >= g.li.length) return Spiel.ende(Math.min(1, g.ok / g.max), g.best > 2 ? `Paulinas Essen ist fertig! Beste Serie: ${g.best}` : 'Paulinas Essen ist fertig!'); this.neu(g);
    },
    // ---- Sonderrunde: Pausenbrot packen ----
    brot(g) {
      // hochkant: zwei oben neben der Dose, der Rest vorn vor der Arbeitsfläche. Quer: eine breite Reihe
      const ks = g.a.ks, n = ks.length, P = quer() ? ks.map((k, i) => [(i - (n - 1) / 2) * 1.6, 2.05, .55]) : [[-1.5, 2.15, .55], [1.5, 2.15, .55], ...(n === 5 ? [[-1.5, .3, 1.3], [0, .3, 1.3], [1.5, .3, 1.3]] : [[-.9, .3, 1.3], [.9, .3, 1.3]])];
      g.bi = ks.map((k, i) => { merke(k); const m = this.klon(g, k); m.scale.setScalar(.6); m.position.set(...P[i]); m.rotation.set(.25, 0, 0); return { k, m, i, x: P[i][0], y: P[i][1], z: P[i][2], weg: 0, f: 0 }; });
      g.bn = ks.filter(k => !ESSEN[k][1]).length; g.bf = 0; g.bfehl = 0; g.dose.visible = true; g.deckel.rotation.x = -1.25; g.ph = 'brot'; g.namePos = '';
      Spiel.stand(g.n / g.li.length, pkt(g));
      Spiel.gui.innerHTML = `<div class="tafel k-brot"><em class="k-art">Pausenbrot packen</em><b>Was darf in die Brotdose?</b><small>Tippe alles Glutenfreie an.</small></div><div class="k-namen">${g.bi.map(b => `<span>${ESSEN[b.k][0]}</span>`).join('')}</div>${g.lupe ? `<div class="unten"><button class="knopf gelb" data-g="lupe">Lupe benutzen (${g.lupe})</button></div>` : ''}`;
    },
    brotTafel(g, h, kl = '') { const t = Spiel.gui.querySelector('.tafel'); if (t) { t.className = 'tafel k-brot ' + kl; t.innerHTML = h; } },
    flieg(g, b, rein) { b.weg = 1; b.f = .001; b.von = b.m.position.clone(); b.rein = rein; b.nach = rein ? v3(DOSE_POS[0] - .3 + (g.bf - 1) * .3, DOSE_POS[1] + .3, DOSE_POS[2]) : v3(-1.85, 1.9, .1); const s = Spiel.gui.querySelectorAll('.k-namen span')[b.i]; if (s) s.hidden = true; },
    pack(g, b) {
      const e = ESSEN[b.k];
      if (!e[1]) { g.bf++; this.flieg(g, b, 1); Snd.gut(g.bf * 2); Snd.klack(); this.brotTafel(g, `<b>${e[0]}: rein damit!</b><small>${g.bf} von ${g.bn} eingepackt.</small>`, 'ok'); }
      else { let rett = 0; if (g.frei) { g.frei = 0; rett = 1; } else g.bfehl++; this.flieg(g, b, 0); Snd.schlecht(); g.fakt = e[2]; g.serie = 0; this.brotTafel(g, `<b>${e[0]}: Gluten!</b><small>${e[2]}${rett ? ' Der Reserveteller fängt den Fehler auf.' : ''}</small>`, 'nein'); }
      this.lupeKnopf(g);
      if (g.bf >= g.bn) { for (const x of g.bi) if (!x.weg) this.flieg(g, x, 0); const p = Math.max(0, 2 - g.bfehl); g.ok += p; if (!g.bfehl) { g.serie++; g.best = Math.max(g.best, g.serie); } g.ph = 'weg'; g.zt = 0; g.warten = 3; g.zu = 1; Snd.gut(8);
        Spiel.fx.funken(v3(DOSE_POS[0], DOSE_POS[1] + .5, DOSE_POS[2]), 14, ['#ffd84a', '#ffffff', '#22a39f'], .7);
        Spiel.gui.innerHTML = `<div class="tafel ${g.bfehl ? 'nein' : 'ok'}"><b>${g.bfehl ? 'Brotdose ist zu!' : 'Perfekt gepackt!'}</b><small>${g.bfehl ? `${g.bfehl === 1 ? 'Ein Fehler' : g.bfehl + ' Fehler'}. Nur Glutenfreies darf in die Dose.` : 'Alles glutenfrei. Paulina freut sich auf die Pause.'}</small></div><div class="unten"><button class="knopf hell k-weiter" data-g="weiter">Weiter</button></div>`; Spiel.stand((g.n + 1) / g.li.length, pkt(g)); }
    },
    taste(g, k) { if (g.ph !== 'da') return; if (k === 'ArrowLeft') this.knopf(g, '1'); if (k === 'ArrowRight') this.knopf(g, '0'); },
    down(g, p) {
      g.x0 = p.x; if (g.ph !== 'brot') return; const W = Spiel.host.clientWidth; let best = null, d0 = Math.max(52, W * .14);
      for (const b of g.bi) if (!b.weg) { const [x, y] = Spiel.ort(v3(b.x, b.y + .3, b.z)), d = Math.hypot(x - p.x, y - p.y); if (d < d0) { d0 = d; best = b; } }
      if (best) this.pack(g, best);
    },
    up(g, p) { if (g.ph !== 'da') return; const d = p.x - g.x0; if (Math.abs(d) > 50) this.knopf(g, d < 0 ? '1' : '0'); },
    step(g, dt) {
      g.zt += dt; if (g.ph === 'weg') g.dauer += dt; // Lesezeit zählt nicht
      if (g.a.t === 'brot') {
        for (const b of g.bi) { if (b.f) { b.f += dt * 2.2; const t = Math.min(1, b.f); b.m.position.lerpVectors(b.von, b.nach, t); b.m.position.y += Math.sin(t * Math.PI) * 1; b.m.scale.setScalar(.6 - t * (b.rein ? .36 : .4)); if (t === 1) { b.f = 0; if (!b.rein) { b.m.visible = false; Spiel.fx.staub(b.nach, 4, '#9aa3ad'); } } } else if (!b.weg) { b.m.position.y = b.y + Math.sin(g.t * 2 + b.i) * .05; b.m.rotation.y = Math.sin(g.t * 1.2 + b.i) * .4; } }
        g.deckel.rotation.x += ((g.zu ? 0 : -1.25) - g.deckel.rotation.x) * Math.min(1, dt * (g.zu ? 6 : 10));
        if (g.ph === 'brot') { let s = ''; const sp3 = Spiel.gui.querySelectorAll('.k-namen span'); const pos = g.bi.map(b => Spiel.ort(v3(b.x, b.y - .1, b.z))); s = pos.map(p => (p[0] | 0) + ',' + (p[1] | 0)).join(';'); if (s !== g.namePos) { g.namePos = s; sp3.forEach((e, i) => { e.style.left = pos[i][0] + 'px'; e.style.top = pos[i][1] + 'px'; }); } }
        if (g.ph === 'weg' && g.zt > g.warten && !g.aus) { g.zu = 0; this.weiter(g); }
      } else {
        const p = g.m.position;
        if (g.ph === 'da' || g.ph === 'det') { p.y = Math.max(1.1, p.y - dt * 9); g.m.rotation.y = Math.sin(g.t * 1.3) * .5; }
        else if (g.ph === 'weg') { const t = Math.min(1, g.zt / .5); p.set(g.ri * 1.85 * t, 1.1 + Math.sin(t * Math.PI) * 1.5 + t * .3, .1); g.m.scale.setScalar(.95 * (1 - t * .55)); if (t === 1 && g.m.visible) { g.m.visible = false; Spiel.fx.staub(p, 4, g.ri > 0 ? '#ffffff' : '#9aa3ad'); Snd.klack(); } if (g.zt > g.warten && !g.aus) this.weiter(g); }
        g.gring.visible = !!g.a.gold && g.ph !== 'weg'; if (g.gring.visible) { g.gring.position.set(p.x, p.y + .02, p.z); g.gring.rotation.y = g.t; }
      }
      if (g.ok > 2 && Math.random() < dt * 5) Spiel.fx.staub(v3(1.85, 1.9, .1), 1, '#ffffff', .3); g.pa.userData.pose(g.aus ? 'jubel' : '', g.t * 2);
    },
    // Geklonte Modelle teilen sich die Form: vor dem Aufräumen abhängen, damit sie fürs nächste Mal erhalten bleiben
    ende(g) { for (const m of g.mods || []) m.parent?.remove(m); },
    zeit: g => Math.min(1, g.ok / g.max),
  });

  // ---------- Harfe: Töne im richtigen Moment zupfen ----------
  window.harfe = (lv = 0, n = 12) => { const q = new T.Group(), h = lv > 4 ? K.GOLD : M(['#a8743f', '#8e5c31', '#7a4c28', '#5f391d', '#c98a4a'][lv], { roughness: .35, art: 'holz' }); bx(q, h, [1.2, .22, .9], [.1, .11, 0], undefined, .08); cy(q, h, [.09, .11, 3, 20], [-.75, 1.65, 0]); sp(q, lv > 2 ? K.GOLD : h, .17, [-.75, 3.2, 0]); ex(q, h, [[.35, .2], [.75, .2], [1.25, 2.3], [1.02, 2.4]], .36, .03, [0, 0, -.18]); const P = []; for (let i = 0; i <= 14; i++) { const t = i / 14; P.push([-.75 + t * 1.9, 3.1 - Math.sin(t * Math.PI * .85) * .55 - t * .55 + Math.sin(t * 6.28) * .12]); } P.forEach(([x, y], i) => { if (i) { const [a, b] = P[i - 1]; cp(q, h, [.09, Math.hypot(x - a, y - b)], [(x + a) / 2, (y + b) / 2, 0], [0, 0, Math.atan2(y - b, x - a) - 1.571]); } }); for (let i = 0; i < n; i++) { const t = (i + 1) / (n + 1), x = -.6 + t * 1.55, o = 3.02 - Math.sin(t * Math.PI * .85) * .55 - t * .55, u = .25 + Math.max(0, (x - .45) / .6) * 2; if (o > u) cy(q, M(i % 7 === 0 ? '#e5383b' : i % 7 === 3 ? '#3a4a8a' : '#fffaf0', { roughness: .3 }), [.011, .011, o - u, 5], [x, (o + u) / 2, 0]); } return q; };
  // ---------- Schule: Quiz mit Joker ----------
  Spiel.neu('schule', {
    tipp: () => 'Lies in Ruhe. Es gibt keine Uhr.',
    blick: () => ({ von: [0, .25, 1], auf: [0, 1.25, 0], w: 4.8, h: 3.3, oben: .13, unten: .55 }),
    start(g) { Spiel.zimmer(g.root, { wand: '#f3d9a4', boden: '#c99b5f', w: 13, d: 8 }); const q = new T.Group(); bx(q, '#8e5c31', [6.4, 2.6, .12], [0, 2.5, -3.75], undefined, .05); bx(q, M('#2f6b52', { roughness: .95 }), [6.1, 2.3, .06], [0, 2.5, -3.67], undefined, .02); for (const x of [-1.15, 1.15]) { bx(q, M('#c99b5f', { art: 'holz' }), [1.9, .1, .9], [x, 1.02, .75], undefined, .03); for (const a of [-.8, .8]) cy(q, '#5d6a78', [.04, .04, 1, 8], [x + a, .5, .75]); bx(q, '#ffffff', [.5, .03, .65], [x - .25, 1.08, .75], [0, .1, 0], .01); cp(q, '#ffd84a', [.025, .4], [x + .3, 1.1, .75], [1.57, 0, .5]); } sp(q, '#2c6fae', .32, [2.6, 1.5, -2.6]); g.root.add(K.bake(q)); const a = S.wer, b = a === 'johanna' ? 'paulina' : 'johanna'; g.f = [a, b].map((w, i) => { const m = Fig.mensch(w); m.position.set(i ? 1.15 : -1.15, w === 'paulina' ? .22 : 0, 0); g.root.add(m); return m; }); g.n = 0; g.ok = 0; g.max = 8; g.jok = [0, 1, 1, 2, 2, 3][g.lv]; g.ch = [0, 0, 1, 1, 2, 3][g.lv]; g.fr = WISSEN.stunde(g.gross); this.neu(g); },
    neu(g) { g.q0 = g.fr[g.n]; Merk.merke(g.q0); g.an = misch(g.q0.slice(1, 5)); g.ph = 'frage'; g.streich = []; this.zeig(g); },
    zeig(g, w) { const f = g.q0; Spiel.stand(g.n / g.max, `Frage ${g.n + 1} von ${g.max}`); Spiel.gui.innerHTML = `<div class="quiz"><h2>${f[0]}</h2><div class="antw">${g.an.map((a, i) => `<button class="knopf hell ${w !== undefined ? a === f[1] ? 'richtig' : i === w ? 'falsch' : 'blass' : g.streich.includes(a) ? 'blass' : ''}" data-g="${i}" ${w !== undefined || g.streich.includes(a) ? 'disabled' : ''}>${a}</button>`).join('')}</div>${w !== undefined ? `<p class="erkl"><b>${g.an[w] === f[1] ? 'Richtig!' : 'Nicht ganz.'}</b> ${f[5]}</p><button class="knopf gruen" data-g="weiter">Weiter</button>` : g.jok ? `<button class="knopf gelb" data-g="joker" ${g.streich.length > 1 ? 'disabled' : ''}>Joker benutzen (${g.jok})</button>` : ''}</div>`; if (w !== undefined) { const q = Spiel.gui.querySelector('.quiz'); if (q) { /* Passt nicht alles hin: die zwei unbeteiligten Antworten ausblenden, damit Frage, Erklärung und Weiter zusammen zu sehen sind */ if (q.scrollHeight > q.clientHeight + 2) q.classList.add('knapp'); q.scrollTop = q.scrollHeight; } } },
    knopf(g, k) { if (k === 'weiter') { g.n++; if (g.n >= g.max) return Spiel.ende(g.ok / g.max, `${g.ok} von ${g.max} richtig!`); return this.neu(g); } if (g.ph !== 'frage') return; if (k === 'joker') { if (!g.jok || g.streich.length > 1) return; g.jok--; g.streich = [...new Set([...g.streich, ...misch(g.q0.slice(2, 5).filter(a => !g.streich.includes(a)))])].slice(0, 2); Snd.kauf(); return this.zeig(g); } const ok = g.an[+k] === g.q0[1]; if (!ok && g.ch) { g.ch--; g.streich = [...g.streich, g.an[+k]]; Snd.schlecht(); this.zeig(g); Spiel.wort('Zweite Chance!', [Spiel.host.clientWidth / 2, 150], 'lang'); return; } g.ph = 'antwort'; g.ok += ok; g.froh = ok ? g.t + 1.6 : 0; if (ok) { Snd.gut(g.ok + 1); Spiel.fx.funken(v3(-1.15, 2.2, .3), 16, ['#ffd84a', '#22a39f', '#ef5d60']); } else { Snd.schlecht(); g.fakt = g.q0[5]; } this.zeig(g, +k); },
    step(g) { g.f.forEach((m, i) => m.userData.pose(g.aus && g.q > .4 || g.froh > g.t ? 'jubel' : '', g.t * (g.froh > g.t ? 6 : 2) + i)); },
  });
}
