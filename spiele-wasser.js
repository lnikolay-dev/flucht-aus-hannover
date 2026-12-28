// Johannas Schwimmtraining: drei Bahnen mit jedes Mal neuen Ring-Mustern, beweglichen Hindernissen (Enten, Wasserbälle, Schwimmnudeln, Schwester), Schwebereifen, Blasenströmen und Rollwenden. Das Becken ist seitlich aufgeschnitten.
{
  const { T, M, bx, cy, sp, cp, to, la } = K, { v3 } = Spiel, L = 46, TIEF = -6.4, RAND = .95, FARBE = ['#ef5d60', '#ffd84a', '#22a39f', '#b06ad0'];
  const REGELN = ['Geh nur schwimmen, wenn jemand weiß, wo du bist.', 'Spring nur ins Wasser, wenn es tief genug und frei ist.', 'Bei Blitz und Donner gehst du sofort aus dem Wasser.', 'Kühl dich ab, bevor du ins Wasser gehst.', 'Ruf nur um Hilfe, wenn du wirklich Hilfe brauchst. Dann aber laut!', 'Der Notruf ist in ganz Europa die 112.', 'Hol vor dem Tauchen ganz normal Luft. Viele schnelle Atemzüge davor sind gefährlich.', 'Wenn dir kalt ist, geh raus und wärm dich auf.', 'In Flüssen gibt es Strömung. Geh dort nur an erlaubten Stellen ins Wasser.'];
  // Was die Ausrüstung je Stufe bringt: Tempo, Luft, Reichweite des Ringmagneten. Der Magnet reicht nie durchs ganze Becken: tiefe Ringe muss man selbst holen
  const TEMPO = [2.5, 2.7, 3.5, 3.7, 3.9, 4.9], LUFT = [4.2, 5.4, 6, 6.8, 7.8, 10], MAGNET = [0, 0, 0, 1.5, 1.8, 2.2];
  window.ABZEICHEN = [[25, 'Seepferdchen', '#f08a3c'], [50, 'Bronze', '#c07a3c'], [75, 'Silber', '#aab6c2'], [100, 'Gold', '#f0b93a']];
  window.flossen = (q, c) => { for (const x of [-.22, .22]) { const f = new T.Group(); cp(f, c, [.13, .16], [0, .14, -.3], [1.3, 0, 0]); la(f, c, [[.001, 0], [.16, .02], [.3, .8], [.28, .86], [.001, .8]], [0, .08, -.12], [1.571, 0, 0], [1, 1, .14]); for (const k of [-.1, .1]) bx(f, K.shade(typeof c === 'string' ? c : '#d09a20', -.15), [.025, .05, .5], [k, .13, .32], [0, k, 0], .01); f.position.x = x; f.rotation.y = x * .8; q.add(f); } };
  window.schwimmzeug = lv => { const q = new T.Group(); if (lv === 0) { const m = M('#e84c97', { roughness: .35 }); la(q, m, [[.5, 0], [.52, .12], [.48, .34], [.33, .52], [.001, .58]], [0, 0, 0]); for (const a of [.25, .42]) to(q, '#ffffff', [.5 - (a - .25) * .3, .016], [0, a - .1, 0], [1.571, 0, 0]); } else if (lv === 3) { const r = M('#ef5d60', { roughness: .3 }), w = M('#e8eef2', { metalness: .7, roughness: .25 }); to(q, r, [.36, .13, Math.PI], [0, .5, 0]); for (const x of [-.36, .36]) { cy(q, r, [.13, .13, .34, 20], [x, .34, 0]); cy(q, w, [.135, .135, .16, 20], [x, .1, 0]); } } else if (lv === 4) { to(q, '#2c7fc0', [.5, .15], [0, .35, 0], [1.35, 0, 0]); for (let i = 0; i < 10; i++) { const a = i * .628; sp(q, '#ffd84a', .085, [Math.cos(a) * .64, .35 + Math.sin(a) * .14, Math.sin(a) * .62]); } } else if (lv === 1) { const c = '#22a39f', gl = M('#8fd3f5', { roughness: .05, metalness: .5 }); for (const x of [-.27, .27]) { to(q, c, [.21, .055], [x, .3, 0], undefined, [1.1, .85, 1]); sp(q, gl, .2, [x, .3, 0], [1.1, .85, .25]); } bx(q, c, [.16, .06, .06], [0, .33, .02], undefined, .02); to(q, '#23262e', [.48, .03, Math.PI], [0, .3, -.03], [-1.571, 0, 0]); if (lv === 3) { cp(q, '#ef5d60', [.045, .7], [.62, .55, -.05]); cp(q, '#ef5d60', [.045, .3], [.5, .13, .02], [0, 0, 1.2]); } } else window.flossen(q, lv > 4 ? K.GOLD : lv === 2 ? '#ef5d60' : '#2c7fc0'); return q; };
  const kachel = (a, b, rx, ry) => { const t = K.tex(128, 128, (c, w, h) => { c.fillStyle = b; c.fillRect(0, 0, w, h); c.fillStyle = a; for (const x of [0, 1]) for (const y of [0, 1]) { c.globalAlpha = (x + y) % 2 ? 1 : .93; c.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); } }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); return new T.MeshStandardMaterial({ map: t, roughness: .45 }); };
  let KA; const ente = () => { const q = new T.Group(), g = M('#ffd23a', { roughness: .3 }); sp(q, g, .5, [0, .12, 0], [1.2, .8, .95]); sp(q, g, .2, [-.55, .32, 0], [1.1, .8, .8], [0, 0, -.6]); sp(q, g, .33, [.36, .68, 0]); sp(q, '#f0802c', .15, [.7, .62, 0], [1.1, .45, .95]); for (const s of [-1, 1]) { sp(q, '#1a1210', .055, [.58, .78, s * .17]); sp(q, g, .24, [-.1, .2, s * .42], [1.3, .75, .4], [0, 0, .2]); } return K.bake(q); };
  function becken(g) {
    const w = g.welt = new T.Group(), q = new T.Group(), weiss = '#f4f1e8', erde = M('#c9b48c', { roughness: 1 }); g.root.add(w);
    // Boden, Ränder und Wiese
    bx(q, erde, [L + 60, 14, 5], [L / 2, TIEF - 7.3, -.7], undefined, .02); for (const s of [0, 1]) { bx(q, erde, [30, 12, 5], [s ? L + 15.2 : -15.2, -5.75, -.7], undefined, .02); bx(q, weiss, [.3, 7, 4.4], [s ? L + .05 : -.05, -3, -.4], undefined, .03); bx(q, weiss, [30, .22, 5.2], [s ? L + 15 : -15, .32, -.7], undefined, .05); bx(q, '#2c7fc0', [.9, .5, .9], [s ? L + .8 : -.8, .68, -.4], undefined, .06); bx(q, '#ffffff', [.95, .06, .95], [s ? L + .8 : -.8, .95, -.4], undefined, .02); }
    bx(q, weiss, [L + 60, .22, 3.2], [L / 2, .32, -4.3], undefined, .05); bx(q, M('#7fb954', { roughness: 1, art: 'gras' }), [L + 90, .3, 40], [L / 2, .12, -25.6], undefined, .02);
    for (let i = 0; i < 22; i++) K.tree(q, -18 + i * 4.1 + Math.sin(i * 3.7), -12 - (i % 3) * 3, 1.5 + (i % 4) * .15);
    for (let i = 0; i < 7; i++) { const x = 1 + i * 7.6, c = FARBE[i % 4]; la(q, c, [[.02, .62], [.5, .5], [1.15, .1], [1.17, .05], [.02, .5]], [x, 2.3, -5.2]); cy(q, '#ffffff', [.04, .04, 2.5, 8], [x, 1.5, -5.2]); bx(q, '#ffffff', [1.7, .1, .6], [x + 1.5, .72, -4.9], undefined, .03); bx(q, c, [1.6, .08, .56], [x + 1.5, .8, -4.9], undefined, .03); bx(q, c, [.7, .08, .56], [x + 2.25, 1.02, -4.9], [0, 0, .8], .03); for (const k of [-.7, .7]) bx(q, '#ffffff', [.07, .3, .5], [x + 1.5 + k, .55, -4.9], undefined, .01); }
    for (let i = 0; i < 58; i++) sp(q, i % 4 < 2 ? '#ef5d60' : '#ffffff', .12, [.6 + i * .78, .05, -1.9], [1.5, 1, 1]); w.add(K.bake(q));
    KA ||= [kachel('#5cc4e6', '#a5e2f2', 34, 5.2), kachel('#48aed6', '#8fd6ec', 34, 3.2)]; const fl = (a, b, p, r) => { const ge = new T.PlaneGeometry(a[0], a[1]); ge.userData.own = true; const m = new T.Mesh(ge, b); m.position.set(...p); m.rotation.x = r; m.receiveShadow = true; w.add(m); }; fl([L, 7], KA[0], [L / 2, TIEF + 3.5, -2.6], 0); fl([L, 4.4], KA[1], [L / 2, TIEF, -.4], -1.571);
    // Wasser: vordere Schnittfläche und Oberfläche folgen den Wellen
    const wm = (c, o) => new T.MeshBasicMaterial({ color: K.col(c), transparent: true, opacity: o, depthWrite: false, side: T.DoubleSide, fog: false }); g.vorn = new T.Mesh(new T.PlaneGeometry(1, 1, 90, 1), wm('#1c86c8', .15)); g.oben = new T.Mesh(new T.PlaneGeometry(1, 1, 90, 1), wm('#9be0f5', .5)); g.kante = new T.Mesh(new T.PlaneGeometry(1, 1, 90, 1), wm('#ffffff', .85)); for (const m of [g.vorn, g.oben, g.kante]) { m.geometry.userData.own = true; m.frustumCulled = false; g.root.add(m); } g.vorn.renderOrder = 3; g.oben.renderOrder = 2; g.kante.renderOrder = 4;
  }
  const welle = (x, t) => Math.sin(x * 1.1 + t * 1.8) * .06 + Math.sin(x * 2.3 - t * 2.6) * .03;
  function wogen(g) { const a = g.vorn.geometry.attributes.position, b = g.oben.geometry.attributes.position, c = g.kante.geometry.attributes.position, n = 91; for (let i = 0; i < n; i++) { const X = klemm(g.px - 18 + i * .4, 0, L), x = X - g.px, y = welle(X, g.t); a.setXYZ(i, x, y, 1.5); a.setXYZ(i + n, x, TIEF, 1.5); b.setXYZ(i, x, y, -2.6); b.setXYZ(i + n, x, y, 1.5); c.setXYZ(i, x, y + .035, 1.52); c.setXYZ(i + n, x, y - .035, 1.52); } a.needsUpdate = b.needsUpdate = c.needsUpdate = true; }
  // Höchstens eine Meldung gleichzeitig: Wichtigeres (pr) verdrängt Unwichtigeres. Steht unten noch der Tipp, schweigt das Spiel; nur Wichtiges (pr 2) räumt den Tipp weg.
  // klein = Bonus-Meldung: kleiner, kurz und höchstens alle 3 Sekunden. Alle Meldungen stehen über dem Wasser, nie auf der Schwimmerin
  const sag = (g, t, p, kl = '', pr = 1, klein) => {
    if (g.aus || (g.msgT > 0 && pr < g.msgP) || (klein && g.t < g.bonT)) return false;
    if (document.getElementById('gtipp')?.classList.contains('weg') === false) { if (pr < 2) return false; Spiel.tipp(''); }
    const w = document.getElementById('gworte'); w?.replaceChildren(); const o = wo(g, p); Spiel.wort(t, o.slice(0, 2), kl); const e = w?.lastChild, f = Math.round((klein ? 19 : 25) * (Spiel.host.clientHeight < 430 ? .85 : 1)); if (e) { e.style.fontSize = f + 'px'; e.style.webkitTextStrokeWidth = Math.round(f / 4.2) + 'px'; if (Spiel.host.clientHeight < 430) seitlich(e, o[0], o[2], g); }
    if (klein) g.bonT = g.t + 3; g.msgT = kl.includes('lang') ? 2.2 : klein ? .8 : 1.1; g.msgP = pr; return true;
  };
  // Bildschirm-Ort einer Meldung: zwischen Luft-Balken und Wasserlinie, quer seitlich neben der Schwimmerin
  const wo = (g, p) => { const H = Spiel.host, hr = H.getBoundingClientRect(), lb = g.bal?.getBoundingClientRect(), oben = lb?.height ? lb.bottom - hr.top : 110, wl = Spiel.ort(v3(0, 0, .5))[1], sx = Spiel.ort(v3(0, 0, .5))[0]; let x = Spiel.ort(p)[0];
    return [x, Math.max(oben + 17, (oben + wl) / 2), sx]; };
  // Quer ist zwischen Balken und Wasser kaum Platz: dann rückt die Meldung seitlich ganz neben die Schwimmerin
  const seitlich = (e, x, sx, g) => { const W = Spiel.host.clientWidth, h = e.offsetWidth / 2, frei = x => Math.abs(x - sx) > h + 45, rein = x => klemm(x, h + 8, W - h - 8); if (frei(x)) return; let s = Math.abs(x - sx) > 1 ? Math.sign(x - sx) : -g.dir, n = rein(sx + s * (h + 55)); if (!frei(n)) n = rein(sx - s * (h + 55)); e.style.left = n + 'px'; };
  const OBEN_WO = (g, x = 0) => v3(x, 1.3, .5), HINTEN = g => OBEN_WO(g, -g.dir * .9);
  const OBEN = -.7, UNTEN = TIEF + .95, ky = y => klemm(y, UNTEN, OBEN);
  // Ring-Muster: jedes Mal neu gewürfelt, d = Schwierigkeit 0–1. Rückgabe: Länge der Strecke
  const MUSTER = {
    bogen(c, s, d) { const D = 1 + d * 2.6, gr = c.grp(); for (let k = 0; k < 6; k++) c.ring(s + k * 1.2, -.85 - D * Math.sin(Math.PI * k / 5), 0, gr); if (d > .3) c.ring(s + 3, -1.75 - D, 1); return 6.4; },
    welle(c, s, d) { const A = .9 + d * 1.5, gr = c.grp(); for (let k = 0; k < 9; k++) c.ring(s + k, -1 - A * (1 - Math.cos(Math.PI * 2 * k / 4.5)) / 2, 0, gr); return 8.4; },
    kette(c, s, d) { const a = d > .3 ? .25 + d * .4 : 0, y = klemm(-1.5 - zuf(0, 1 + d * 2.4), UNTEN + a, OBEN - a), gr = c.grp(), ph = zuf(0, 6); for (let k = 0; k < 6; k++) c.ring(s + k * 1.1, y, 0, gr, a, ph - k * .55); return 6; },
    treppe(c, s, d) { const t = -1.6 - d * 2.8, auf = Math.random() < .5, gr = c.grp(); for (let k = 0; k < 6; k++) { const f = auf ? k / 5 : 1 - k / 5; c.ring(s + k * 1.15, t + (-.9 - t) * f, 0, gr); } return 6.4; },
    zick(c, s, d) { const A = .9 + d * .9, w = 1.1 + A * .45, gr = c.grp(); for (let k = 0; k < 8; k++) c.ring(s + k * w, k % 2 ? -1 - A : -1, 0, gr); return 7 * w + .6; },
    tauch(c, s, d) { const D = 1.6 + d * 2.9, w = .8 + D * .3, gr = c.grp(); for (let k = 0; k < 5; k++) c.ring(s + k * w, -.9 - D * Math.sin(Math.PI * k / 4), k === 2, gr); return 4 * w + .6; },
    // Ringkreis mit Goldring in der Mitte und Weggabel: nicht alles geht, man wählt einen Weg. Mit Magnet zählt alles, was er holen könnte
    kreis(c, s, d) { const v = c.max, R = 1.1, y = -2.1 - d * 1.8, m = s + R; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.ring(m - Math.cos(a) * R, y + Math.sin(a) * R); } c.ring(m, y, 1); if (!c.mag) c.max = v + 5; return 2 * R + .8; },
    gabel(c, s, d) { const v = c.max, y = -3 - d * 1.8; for (let k = 0; k < 4; k++) { c.ring(s + k * 1.2, -1); c.ring(s + k * 1.2, y, k === 3); } if (!c.mag) c.max = v + 6; return 4.4; },
  };
  // Bahn-Themen: Bahn 1 ist zum Einschwimmen, Bahn 2 und 3 werden ausgelost
  const THEMEN = {
    start: { n: 'Einschwimmen', k: 'Einschwimmen', m: ['bogen', 'welle', 'kette', 'treppe', 'zick'], h: d => ['ente', 'reifen', 'blasen', ...(d > .25 ? ['ball'] : [])] },
    nudel: { n: 'Nudelwald!', k: 'Nudelwald', m: ['kette', 'welle', 'zick', 'bogen'], h: d => ['nudel', 'nudel', ...(d > .4 ? ['nudel'] : []), 'ente'] },
    blasen: { n: 'Blasenbahn: Blasen geben Luft!', k: 'Blasenbahn', m: ['tauch', 'gabel', 'bogen', 'treppe'], h: d => ['blasen', 'blasen', 'blasen', 'ente', ...(d > .5 ? ['nudel'] : [])] },
    reifen: { n: 'Schwimm durch die Reifen!', k: 'Reifen', m: ['welle', 'zick', 'kreis', 'kette'], h: d => ['reifen', 'reifen', 'reifen', ...(d > .4 ? ['ball'] : [])] },
    ball: { n: 'Wasserball-Party!', k: 'Wasserbälle', m: ['bogen', 'tauch', 'kette', 'welle', 'zick'], h: d => ['ball', 'ball', 'ball', 'ball', ...(d > .3 ? ['ball'] : []), 'reifen', 'blasen'] },
    freund: { n: '', m: ['kreis', 'welle', 'bogen', 'gabel'], h: d => ['freund', 'nudel', ...(d > .45 ? ['ente'] : [])] },
    gold: { n: 'Goldbahn! Alles glitzert!', k: 'Goldbahn', m: ['bogen', 'welle', 'kette', 'zick', 'tauch', 'treppe'], h: () => ['blasen', 'blasen'], goldig: 1 },
  };
  let LETZT = [], BL, BM; const MX = new T.Matrix4();
  const blasZeug = () => BL ||= [new T.SphereGeometry(.13, 10, 7), new T.MeshBasicMaterial({ color: K.col('#ffffff'), transparent: true, opacity: .75, depthWrite: false })];
  const ballStoff = () => BM ||= new T.MeshStandardMaterial({ roughness: .35, map: K.tex(128, 64, (x, w, h) => ['#ef5d60', '#ffffff', '#2c7fc0', '#ffffff', '#ffd84a', '#ffffff'].forEach((f, i) => { x.fillStyle = f; x.fillRect(i * w / 6, 0, w / 6 + 1, h); })) });
  const reifenBau = () => { const q = new T.Group(); to(q, '#ff8a3c', [.62, .085], [0, 0, 0]); for (let k = 0; k < 4; k++) to(q, '#ffffff', [.625, .09, .5], [0, 0, 0], [0, 0, k * Math.PI / 2 + .3]); return K.bake(q); };
  // Bewegliche Hindernisse und Helfer. Berühren heißt nur: kurz wackeln und langsamer
  const HIN = {
    ente(c, s) { const m = c.v.ente.clone(); m.rotation.y = c.i % 2 ? -.3 : Math.PI + .3; c.q.add(m); c.b.enten.push({ art: 'ente', s, s0: s, m, ph: zuf(0, 6) }); },
    ball(c, s) { const r = zuf(.8, 1.25), m = sp(c.q, ballStoff(), .45, [c.X(s), 0, 0]); m.scale.setScalar(r); m.rotation.y = zuf(0, 6); c.b.enten.push({ art: 'ball', s: s + 3, m, r, ph: zuf(0, 6) }); },
    nudel(c, s, d) { const y0 = -2.5 - d * .6, m = cy(c.q, M(eins(['#ff6fa8', '#7ed957', '#ffd84a', '#ff8a3c']), { roughness: .55 }), [.15, .15, 1.7, 14], [c.X(s), y0, 0], [0, 0, zuf(-.25, .25)]); c.b.hin.push({ art: 'nudel', s, m, y0, amp: 1.1 + d * .7, w: .9 + d * .6 + zuf(0, .3), ph: zuf(0, 6) }); c.ring(s + 1.4, y0, 1); },
    freund(c, s, d) { const n = S.wer === 'johanna' ? 'paulina' : 'johanna', m = new T.Group(), f = Fig.mensch(n, { oben: '#22a39f', unten: '#22a39f', muster: '#ffd84a', trikot: 0, aermel: 0, kurz: 0, jacke: 0, rock: 0, langarm: 1, schuhe: FAMILIE[n].haut, groesse: 1 }); f.scale.setScalar(.8); f.position.y = -1; f.userData.arm.forEach((a, i) => a.rotation.set(-2.6, 0, (i ? -1 : 1) * .12)); m.add(f); m.rotation.z = c.i % 2 ? -1.571 : 1.571; c.q.add(m); c.b.name = FAMILIE[n].name + ' taucht dir entgegen!'; c.b.kurz = 'Mit ' + FAMILIE[n].name; c.b.hin.push({ art: 'freund', s, m, f, y0: -2.2 - d * 1.2, ph: zuf(0, 6) }); },
    reifen(c, s, d) { const m = c.v.reifen.clone(); m.rotation.y = .95; m.position.x = c.X(s); c.q.add(m); c.b.reifen.push({ s, m, y0: -2.3 - d * .7, amp: .9 + d * .7, w: .8 + d * .5, ph: zuf(0, 6) }); c.max += 2; },
    blasen(c, s) { const x = c.X(s), [bg, bm] = blasZeug(), bl = []; cy(c.q, '#8a96a3', [.22, .28, .12, 16], [x, TIEF + .06, 0]); for (let k = 0; k < 12; k++) { const m = new T.Mesh(bg, bm); m.renderOrder = 5; m.scale.setScalar(.6 + (k % 3) * .35); c.q.add(m); bl.push(m); } c.b.blasen.push({ s, x, bl, ph: zuf(0, 1) }); },
  };
  // Was auf einer Bahn liegt: s = Strecke ab der Startwand
  function bahn(g, i, art) {
    const th = THEMEN[art], d = klemm((g.schwer * .62 + i * .1 + g.lv * .045) * (i ? 1 : .6), 0, 1), q = new T.Group(), X = s => i % 2 ? L - s : s, b = { q, art, d, name: th.n, kurz: th.k, ringe: [], enten: [], hin: [], reifen: [], blasen: [] }; q.visible = !i; g.welt.add(q);
    const c = { i, q, b, X, v: g.v, max: 0, gz: 0, goldig: th.goldig, mag: g.mag, grp: () => { c.max += 2; return { n: 0, got: 0 }; },
      ring(s, y, gold, gr, amp = 0, ph = 0) { if (c.dry) return; if (c.goldig && gr && ++c.gz % 3 === 0) gold = 1; y = ky(y); const m = to(q, gold ? M('#ffc93a', { roughness: .25, metalness: .35, e: '#7a4f00' }) : M(FARBE[(b.ringe.length + i) % 4], { roughness: .3 }), gold ? [.36, .1] : [.27, .075], [X(s), y, 0], [0, .5, 0]); if (gr) gr.n++; c.max += gold ? 3 : 1; b.ringe.push({ s, y, y0: y, amp, ph, gold, gr, m }); } };
    const len = n => { c.dry = 1; const v = c.max, l = MUSTER[n](c, 0, d); c.max = v; c.dry = 0; return l; };
    // Erst die Plätze der Hindernisse, dann die Ring-Muster in die Lücken dazwischen: Nudeln und Reifen liegen nie auf einer Ringreihe
    const h = th.h(d).concat(i && art !== 'gold' && g.lv > 2 ? ['nudel'] : [], i && art !== 'gold' && g.lv > 4 ? ['nudel'] : []).sort(() => Math.random() - .5);
    const wo = h.map((a, k) => a === 'freund' ? zuf(31, 35) : 8 + (k + .5) * 29 / h.length + zuf(-1, 1)), sperr = h.map((a, k) => a === 'nudel' ? [wo[k] - 1.2, wo[k] + 2] : a === 'reifen' ? [wo[k] - 1, wo[k] + 1] : 0).filter(Boolean), frei = (s, l) => { for (const [a, e] of sperr) if (s < e && s + l > a) return e; return 0; };
    let s = i ? 4.5 : 5.5, alt = ''; for (;;) { const ok = th.m.filter(n => n !== alt && s + len(n) < 41.5); if (!ok.length) break; const n = eins(ok), e = frei(s, len(n)); if (e) { s = e + .3; continue; } alt = n; s += MUSTER[n](c, s, d) + zuf(2.2, 3) + (1 - d) * .8; }
    // Rest der Bahn bis zur Wand: noch ein Ringbogen, damit am Ende kein leeres Becken bleibt
    if (41.5 - s > 3) { const n = Math.min(8, Math.floor((41.5 - s - .2) / 1.1) + 1), y = -1 - zuf(0, .6 + d * 1.6), A = zuf(.5, 1 + d * 1.5), gr = c.grp(); for (let k = 0; k < n; k++) if (!frei(s + k * 1.1 - .3, .6)) c.ring(s + k * 1.1, y - A * Math.sin(Math.PI * k / Math.max(1, n - 1)), 0, gr); if (!gr.n) c.max -= 2; }
    const weit = { ente: 1.5 }, ps = wo.filter((x, k) => h[k] === 'nudel' || h[k] === 'reifen'), konf = (a, s) => b.ringe.reduce((n, r) => n + (Math.abs(r.s - s) < (weit[a] || 0) && r.y0 + r.amp > -1.6), 0) + ps.reduce((n, p) => n + (Math.abs(p - s) < 1.4), 0);
    h.forEach((a, k) => { if (a === 'freund' || a === 'nudel' || a === 'reifen') return HIN[a](c, wo[k], d); const m = wo[k]; let best = m, bk = 1e9; for (const o of [0, .8, -.8, 1.6, -1.6, 2.4, -2.4, 3.2, -3.2]) { const x = klemm(m + o, 6.5, 40.5), n = konf(a, x) * 10 + Math.abs(o); if (n < bk) { bk = n; best = x; } } ps.push(best); HIN[a](c, best, d); });
    b.alle = b.enten.concat(b.hin); b.voll = c.max; return b;
  }
  Spiel.neu('schwimmen', {
    tipp: () => 'Finger halten: tauchen. Loslassen: auftauchen und Luft holen.',
    blick: g => { const lb = document.querySelector('#gui .luft')?.getBoundingClientRect(), H = Spiel.host.clientHeight || innerHeight; /* Becken unter dem Luft-Balken, damit Ente und Mama nicht dahinter verschwinden */ const quer = Spiel.host.clientWidth > H * 1.3; return { von: [0, .07, 1], auf: [g.sicht, quer ? -2.75 : -1.75, 0], w: 5.9, h: quer ? 7.4 : 9.6, oben: lb?.height ? Math.min(.45, Math.max(.12, (lb.bottom + 8) / H)) : .12, unten: .03 }; },
    start(g) {
      g.px = .35; g.y = 1; g.vy = 2.2; g.kopf = 1; g.dir = 1; g.sicht = 1.3; g.bahn = 0; g.halt = false; g.pk = 0; g.wp = 0; g.stoss = 0; g.schub = 0; g.brems = 0; g.wack = 0; g.kette = 0; g.msgT = 0; g.msgP = 0; g.bonT = 0; g.max = LUFT[g.lv]; g.v0 = TEMPO[g.lv] * (g.gross ? 1.1 : 1); g.tf = Math.pow(g.v0 / 2.7, .9); g.mag = MAGNET[g.lv]; g.luft = g.max; g.not = false; g.fakt = Merk.frisch(REGELN, 1)[0]; Merk.merke(g.fakt); becken(g);
      // Bahn 2 und 3 bekommen zwei verschiedene Themen, möglichst andere als beim letzten Mal; manchmal ist Bahn 3 eine Goldbahn
      const frei = ['nudel', 'blasen', 'reifen', 'ball', 'freund'].sort(() => Math.random() - .5).sort((a, b) => LETZT.includes(a) - LETZT.includes(b)), th = ['start', frei[0], Math.random() < .25 ? 'gold' : frei[1]]; LETZT = th;
      g.v = { ente: ente(), reifen: reifenBau() }; g.bahnen = th.map((a, i) => bahn(g, i, a)); g.voll = g.bahnen.reduce((a, b) => a + b.voll, 0);
      const f = FAMILIE[S.wer], anzug = S.wer === 'johanna' ? ['#22305e', '#e84c97'] : ['#22a39f', '#ffd84a']; g.fig = Fig.mensch(S.wer, { oben: anzug[0], unten: anzug[0], muster: anzug[1], trikot: 0, aermel: 0, kurz: 0, jacke: 0, rock: 0, langarm: 1, schuhe: f.haut, groesse: 1, brille: g.lv > 2 ? '#34507e' : g.lv > 0 ? '#22a39f' : 0 }); g.fig.scale.setScalar(.84); g.fig.position.y = -1.02; g.wer = new T.Group(); g.wer.add(g.fig); g.root.add(g.wer);
      if (g.lv > 1) { const c = g.lv > 4 ? K.GOLD : g.lv > 3 ? '#2c7fc0' : '#ef5d60', l = g.lv > 3 ? .95 : .6; g.fig.userData.bein.forEach(b => { const q = new T.Group(); la(q, c, [[.001, 0], [.13, .02], [.24, l], [.2, l + .06], [.001, l]], [0, -.42, .04], [Math.PI, 0, 0], [1, 1, .2]); b.add(q); }); }
      g.fans = ['mareike', S.wer === 'johanna' ? 'paulina' : 'johanna', 'fanny'].map((n, i) => { const m = Fig.mensch(n); m.scale.setScalar(.8); m.position.set([6, 23, 40][i], .43, -3.4); g.welt.add(m); return m; });
      Spiel.gui.innerHTML = '<div class="luft" aria-label="Luft"><b>Luft</b><span><i></i></span></div>'; g.bal = Spiel.gui.querySelector('.luft'); Spiel.stand(0, 'Bahn 1: Einschwimmen'); g.ziel = new T.Quaternion(); this.lage(g, 1);
      // Trübes Wasser ohne Brille, Magnetfeld und Schutzblase mit der passenden Ausrüstung
      if (!g.lv) { g.vorn.material.opacity = .46; g.vorn.material.color.copy(K.col('#2f86a0')); }
      if (g.mag) { const rg = new T.RingGeometry(.955, 1, 56); rg.userData.own = true; g.feld = [0, 1, 2].map(() => { const m = new T.Mesh(rg, new T.MeshBasicMaterial({ color: K.col(g.lv > 4 ? '#ffd84a' : '#ff8fa3'), transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide })); m.renderOrder = 6; g.root.add(m); return m; }); g.hm = K.bake(window.schwimmzeug(3)); g.hm.scale.setScalar(.62); g.hm.traverse(m => { m.castShadow = false; }); g.root.add(g.hm); }
      if (g.lv > 3) { const bg = new T.SphereGeometry(1.15, 32, 22); bg.userData.own = true; g.blase = new T.Mesh(bg, new T.MeshBasicMaterial({ color: K.col('#bff0ff'), transparent: true, opacity: .12, depthWrite: false })); g.blase.renderOrder = 5; g.root.add(g.blase); g.puls = 0; }
    },
    rest: g => g.dir > 0 ? L - RAND - g.px : g.px - RAND,
    strecke: g => g.dir > 0 ? g.px : L - g.px,
    down(g) { g.fing = 1; if (g.bahn < 2 && !g.kopf && this.rest(g) < 2.3) return this.wende(g, this.rest(g) < 1.15 ? 2 : 1); g.halt = true; }, up(g) { g.fing = 0; g.halt = false; },
    // Tasten wie der Finger: halten = tauchen, loslassen = auftauchen
    taste(g, k) { if (k === ' ' || k === 'ArrowDown') this.down(g); else if (k === 'ArrowUp') this.up(g); }, tasteLos(g, k) { if (g.fing && (!k || k === ' ' || k === 'ArrowDown')) this.up(g); },
    // gut: 2 = perfekt, 1 = gut, 0 = verpasst
    wende(g, gut) {
      const p = v3(0, g.y, .4); g.halt = false; if (g.fing) setTimeout(() => { if (Spiel.g === g && g.fing && !g.aus) g.halt = true; }, 350); /* Finger bleibt unten: nach der Wende weiter tauchen */ g.wp += gut; g.bahnen[g.bahn].q.visible = false; g.bahn++; const b = g.bahnen[g.bahn]; b.q.visible = true; g.fans[1].visible = b.art !== 'freund'; g.dir *= -1; g.schub = gut * .75; g.brems = gut ? 0 : .5; g.luft = Math.min(g.max, g.luft + g.max * .25 * gut); g.roll = .5; Snd.wusch(); sag(g, gut === 2 ? 'Perfekte Wende!' : gut ? 'Gute Wende!' : 'Wand! Das war spät.', OBEN_WO(g, g.dir * .5), gut ? '' : 'rot', 2); g.ansage = 1.2; if (b.art === 'blasen') g.blTipp = 1; /* die Bahn-Ansage erklärt die Blasen schon */ if (gut) { Snd.gut(gut * 3); Spiel.fx.funken(p, 10 * gut, ['#ffffff', '#8fd3f5'], .6); Snd.buzz(20); } else Snd.klack(); Spiel.stand(g.bahn / 3, `Bahn ${g.bahn + 1}: ${b.kurz}`); g.gez = 0;
    },
    lage(g, k) { const n = klemm(g.vy * .16, -.75, .75) + (g.y > -.3 && !g.halt ? .1 : 0), Y = v3(g.dir * Math.cos(n), Math.sin(n), 0), d = v3(g.dir * Math.sin(n), -Math.cos(n), 0), Z = d.multiplyScalar(Math.cos(1.12)).add(v3(0, 0, Math.sin(1.12))), X = Y.clone().cross(Z); g.ziel.setFromRotationMatrix(MX.makeBasis(X, Y, Z)); g.wer.quaternion.slerp(g.ziel, k); },
    // Zusammenstoß: nur kurz wackeln und langsamer, das Ding treibt weg
    treffer(g, o, txt) { const gu = g.lv > 3; o.weg = 1; o.fort = .001; g.brems = gu ? .2 : .45; g.wack = gu ? .5 : 1; g.kette = 0; g.stoss += gu ? .5 : 1; if (gu) g.puls = 1; Snd.klack(); Snd.buzz(40); sag(g, txt, OBEN_WO(g), 'rot'); },
    step(g, dt) {
      const t = g.t, b = g.bahnen[g.bahn], unter = g.y < -.45, v0 = g.v0, X = s => g.dir > 0 ? s : L - s; g.msgT -= dt; if (!g.aus) {
        g.schub = Math.max(0, g.schub - dt); g.brems = Math.max(0, g.brems - dt); g.wack = Math.max(0, g.wack - dt * 1.8); g.px += g.dir * dt * (g.brems ? 1.1 : v0 + Math.min(1, g.schub * 1.5) * 1.7);
        if (g.kopf) { // Kopfsprung vom Startblock: die Badekappe gleitet, das gibt Schwung
          g.vy -= 15 * dt; g.y += g.vy * dt; if (g.y < -.12) { g.kopf = 0; g.schub = 1.2; Snd.wasser(); Spiel.fx.staub(v3(0, 0, .5), 14, '#ffffff', 1.2); Spiel.fx.funken(v3(0, .1, .5), 8, ['#ffffff', '#bff0ff'], .7); sag(g, 'Platsch! Kopfsprung!', OBEN_WO(g, .6), '', 0, 1); }
        } else {
          // Luft: unter Wasser weniger, oben schnell wieder voll
          if (unter) { g.luft -= dt; if (g.luft <= 0 && !g.not) { g.not = true; g.luft = 0; sag(g, 'Luft holen!', OBEN_WO(g, g.dir * .5), 'rot', 2); Snd.schlecht(); } } else { g.luft = Math.min(g.max, g.luft + dt * g.max * .85); if (g.luft > g.max * .45) g.not = false; }
          // Blasenstrom: gibt Luft und drückt sanft nach oben
          for (const o of b.blasen) if (unter && Math.abs(o.x - g.px) < .6) { g.luft = Math.min(g.max, g.luft + dt * g.max * 1.3); g.vy += 10 * dt; if (g.luft > g.max * .45) g.not = false; if (!g.blTipp && sag(g, 'Blasen geben Luft!', OBEN_WO(g, g.dir * .5), '', 0)) { g.blTipp = 1; Snd.blub(); } }
          const mx = 3.4 * g.tf, tauch = g.halt && !g.not; g.vy = klemm(g.vy + (tauch ? -13 : 11) * g.tf * dt, -mx, mx * .95); g.y += g.vy * dt; if (g.y > -.12) { if (g.vy > 2 && unter) Snd.wasser(); g.y = -.12; g.vy = Math.min(0, g.vy); } if (g.y < TIEF + .55) { g.y = TIEF + .55; g.vy = Math.max(0, g.vy); }
        }
        if (unter !== g.war) { g.war = unter; Snd.wasser(); Spiel.fx.staub(v3(g.dir * .4, 0, .5), 5, '#ffffff', .8); }
        const s = this.strecke(g);
        // Ringmagnet: Was in Reichweite kommt, fliegt von selbst her
        if (g.mag) for (const r of b.ringe) { if (r.weg) continue; const p = r.m.position, dx = g.px + g.dir * .35 - p.x, dy = g.y - p.y, d = Math.hypot(dx, dy); if (!r.zieh && d < g.mag) { r.zieh = 1; Snd.wisch(); } if (r.zieh) { const w = Math.min(d, (v0 + 5 + (r.zieh += dt * 3) * 2) * dt); p.x += dx / (d || 1) * w; p.y += dy / (d || 1) * w; r.y = p.y; r.s = g.dir > 0 ? p.x : L - p.x; if (Math.random() < dt * 22) Spiel.fx.blitz(v3(p.x - g.px, p.y, .4), g.lv > 4 ? '#ffd84a' : '#ffb3c0', .4); } }
        // Abstoß-Gürtel: Enten und Bälle prallen ab, bevor sie stören. Nudeln und die Schwester muss man selbst umschwimmen, sie schubsen aber nur kurz
        if (g.lv > 3) for (const o of b.alle) { if (o.weg || (o.art !== 'ente' && o.art !== 'ball')) continue; const ds = o.s - s; if (ds < 2.1 && ds > -.6 && g.y > -1.5) { o.weg = 1; o.fort = .001; g.puls = 1; Snd.blub(); Snd.klack(); Snd.buzz(15); sag(g, 'Boing!', HINTEN(g), '', 0, 1); Spiel.fx.staub(v3(g.dir * 1.2, g.y + .3, .5), 8, '#ffffff', .9); } }
        // Die Wende klappt immer von allein. Wer am Rand selbst tippt, bekommt mehr Schwung; mit goldenen Flossen ist sie immer perfekt
        if (g.bahn < 2 && this.rest(g) < (g.lv > 4 ? .9 : .5)) return this.wende(g, g.lv > 4 ? 2 : 1);
        for (const r of b.ringe) { if (r.weg) continue; if (!r.zieh && r.amp) { r.y = r.y0 + Math.sin(t * 1.8 + r.ph) * r.amp; r.m.position.y = r.y; }
          if (Math.abs(r.s - s - .25) < .62 && Math.abs(r.y - g.y) < .6) { r.weg = 1; g.pk += r.gold ? 3 : 1; g.kette++; const p = v3(r.m.position.x - g.px, r.y, .4); Snd.gut(r.gold ? 9 : g.kette % 9); Spiel.fx.funken(p, r.gold ? 24 : 6, r.gold ? ['#ffd84a', '#ffffff'] : ['#ffffff', '#8fd3f5'], r.gold ? .9 : .45); if (r.gr && ++r.gr.got === r.gr.n) { g.pk += 2; Snd.gut(8); Spiel.fx.funken(p, 16, ['#ffd84a', '#ff8fa3', '#8fd3f5'], .8); sag(g, 'Ganze Kette! +2', HINTEN(g), '', .8, 1); } else if (r.gold) { sag(g, 'Gold! +3', HINTEN(g), '', .8, 1); Snd.buzz(30); } }
          else if (!r.vor && !r.zieh && s > r.s + 1.2) { r.vor = 1; g.kette = 0; } }
        // Schwebereifen: mittendurch gibt 2 Punkte, daneben ist nicht schlimm
        for (const o of b.reifen) if (!o.durch && s + .25 >= o.s) { o.durch = 1; if (Math.abs(o.y - g.y) < .5) { g.pk += 2; g.kette++; Snd.gut(7); Snd.buzz(25); Spiel.fx.funken(v3(o.m.position.x - g.px, o.y, .4), 18, ['#ff8a3c', '#ffffff', '#ffd84a'], .8); sag(g, 'Durch den Reifen! +2', HINTEN(g), '', .8, 1); } }
        for (const o of b.alle) { if (o.weg) continue; const ds = Math.abs(o.s - s - .15);
          if (o.art === 'ente' ? ds < .95 && g.y > -.85 : o.art === 'ball' ? ds < .5 + .4 * o.r && g.y > -.6 - .4 * o.r : o.art === 'nudel' ? ds < .42 && Math.abs(o.y - g.y) < 1 : ds < .85 && Math.abs(o.y - g.y) < .7) this.treffer(g, o, { ente: 'Quak! Drunter durch!', ball: 'Plopp! Unter dem Ball durch!', nudel: 'Huch, eine Nudel!', freund: 'Hoppla! Weich aus!' }[o.art]); }
        if (g.ansage && (g.ansage -= dt) <= 0) { g.ansage = 0; sag(g, b.name, OBEN_WO(g, g.dir * .8), 'lang', 1.5); }
        const re = this.rest(g); if (re < 2.3 && !g.gez && g.bahn < 2 && g.lv < 5) { g.gez = 1; sag(g, 'Tippen gibt Schwung!', OBEN_WO(g, g.dir * .6), 'lang', 2); } if (re <= 0) { if (g.bahn < 2) this.wende(g, 0); else { const q = Math.min(1, g.pk / g.voll) * .86 + g.wp * .035 - Math.min(.12, g.stoss * .03); Snd.klack(); document.getElementById('gworte')?.replaceChildren(); return Spiel.ende(q, `${g.pk} Punkte in ${Math.round(g.t)} Sekunden! ${q > .85 ? 'Wie ein Delfin!' : 'Angeschlagen!'}`); } }
        Spiel.stand((g.bahn + this.strecke(g) / L) / 3);
      } else { g.y += (-.15 - g.y) * Math.min(1, dt * 4); g.vy = 0; }
      // Bewegung von Ringen, Hindernissen, Reifen und Blasen (nur auf der sichtbaren Bahn)
      for (const r of b.ringe) if (r.weg) { r.m.scale.multiplyScalar(Math.max(0, 1 - dt * 9)); if (r.m.scale.x < .05) r.m.visible = false; } else { r.m.rotation.y = .5 + Math.sin(t * 2 + r.s) * .4; if (r.gold && !g.aus && Math.abs(r.m.position.x - g.px) < 6 && Math.random() < dt * 2.5) Spiel.fx.blitz(v3(r.m.position.x - g.px + zuf(-.3, .3), r.y + zuf(-.3, .3), .45), '#fff3b0', .5); }
      for (const o of b.alle) { const m = o.m;
        if (o.fort) { if (!m.visible) continue; o.fort += dt; m.position.x += g.dir * dt * 6; m.position.y = o.art === 'ente' || o.art === 'ball' ? welle(m.position.x, t) + Math.sin(Math.min(1, o.fort / 1.1) * Math.PI) * 2.2 : m.position.y + dt * 1.2; m.position.z -= dt * 1.6; m.rotation.x = -Math.min(6.283, o.fort * 5.7); if (o.fort > 1.5) m.visible = false; continue; }
        if (o.art === 'ente') { o.s = o.s0 + Math.sin(t * .6 + o.ph) * .7; o.y = welle(X(o.s), t) - .05; m.rotation.z = Math.sin(t * 1.7 + o.ph) * .08; }
        else if (o.art === 'ball') { if (!g.aus) o.s -= dt * .5; o.y = welle(X(o.s), t) + .25 * o.r + Math.abs(Math.sin(t * (3.2 - o.r) + o.ph)) * .45; m.rotation.z += dt * g.dir * 2; }
        else if (o.art === 'nudel') o.y = o.y0 + Math.sin(t * o.w + o.ph) * o.amp;
        else { if (!g.aus) o.s -= dt * 1.2; o.y = o.y0 + Math.sin(t * 1.4 + o.ph) * .45; o.f.userData.bein.forEach((l, i) => l.rotation.set(Math.sin(t * 9 + i * Math.PI) * .34, 0, 0)); }
        m.position.x = X(o.s); m.position.y = o.y; }
      for (const o of b.reifen) { o.y = o.y0 + Math.sin(t * o.w + o.ph) * o.amp; o.m.position.y = o.y; o.m.rotation.z = Math.sin(t * 1.3 + o.ph) * .12; }
      for (const o of b.blasen) o.bl.forEach((m, k) => { const f = (t * .45 + k / 12 + o.ph) % 1; m.position.set(o.x + Math.sin(t * 3 + k * 2) * .22, TIEF + .2 + f * (-TIEF - .3), Math.cos(k * 1.7) * .3); });
      g.welt.position.x = -g.px; g.sicht += (g.dir * 1.3 - g.sicht) * Math.min(1, dt * 2.6); g.wer.position.set(0, g.y + (unter || g.kopf ? 0 : welle(g.px, t)), .2); this.lage(g, Math.min(1, dt * 9)); g.fig.rotation.z = Math.sin(t * 38) * .3 * g.wack; wogen(g);
      if (g.feld) g.feld.forEach((m, i) => { const k = (t * .7 + i / 3) % 1; m.position.set(g.dir * .35, g.y, .55); m.scale.setScalar(g.mag * (1 - k * .75)); m.material.opacity = g.aus ? 0 : .6 * Math.sin(k * Math.PI); });
      if (g.hm) { g.hm.position.set(g.dir * 1.25, g.y - .1 + Math.sin(t * 3) * .04, .5); g.hm.rotation.z = g.dir * 1.571; g.hm.visible = !g.aus; } if (g.blase) { g.puls = Math.max(0, g.puls - dt * 2); g.blase.position.set(0, g.y, .2); g.blase.scale.setScalar(1 + Math.sin(t * 4) * .03 + g.puls * .5); g.blase.material.opacity = g.aus ? 0 : .1 + g.puls * .35; }
      if (!g.aus && g.lv > 1 && Math.random() < dt * (g.lv > 4 ? 30 : 12)) g.lv > 4 ? Spiel.fx.blitz(v3(-g.dir * zuf(.8, 1.5), g.y + zuf(-.15, .15), .4), '#ffd84a', .45) : Spiel.fx.staub(v3(-g.dir * 1, g.y, .4), 1, '#e9fbff', .5);
      const u = g.fig.userData, ph = t * (g.schub ? 11 : 5.2 + g.v0 * .95), jub = g.aus && g.q > .3; u.inn.position.y = 0; u.kopf.rotation.set(-.3, unter ? 0 : Math.sin(ph) * .18, 0); u.arm.forEach((a, i) => unter || g.kopf ? a.rotation.set(-2.55 + Math.sin(ph * .7) * .12, 0, (i ? -1 : 1) * .12) : a.rotation.set(-(ph + i * Math.PI) % 6.283, 0, (i ? 1 : -1) * .12)); u.bein.forEach((l, i) => l.rotation.set(Math.sin(ph * 1.6 + (unter ? 0 : i * Math.PI)) * .34, 0, 0));
      if (unter && Math.random() < dt * 7) Spiel.fx.staub(v3(g.dir * .75, g.y + .2, .5), 1, '#e9fbff', .35); else if (!unter && !g.aus && !g.kopf && Math.random() < dt * 9) Spiel.fx.staub(v3(-g.dir * .75, .05, .4), 1, '#ffffff', .6); g.fans.forEach((m, i) => m.userData.pose(jub || g.kette > 4 ? 'jubel' : 'winken', t * (jub ? 6 : 3) + i));
      if (g.bal?.isConnected) { const k = g.luft / g.max; g.bal.querySelector('i').style.width = k * 100 + '%'; g.bal.classList.toggle('knapp', k < .3 || g.not); }
    },
  });
}
