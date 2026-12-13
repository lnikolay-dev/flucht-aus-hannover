// Tyson: streicheln, füttern, Ball spielen
{
  const { T, M, bx, cy, sp, cp, to, la } = K, { v3 } = Spiel;
  const BF = ['#f3c6a5', '#ef5d60', '#22a39f', '#8a5fb0', '#34507e', '#f0b93a'];
  // Bürste je Stufe: von der Hand bis zur goldenen Wellness-Bürste
  window.buerste = lv => { const q = new T.Group(), c = lv > 4 ? K.GOLD : BF[lv]; if (!lv) { sp(q, c, .2, [0, .1, 0], [1, .5, 1.1]); for (let i = 0; i < 4; i++) cp(q, c, [.055, .18], [-.15 + i * .1, .08, .26], [1.4, 0, 0]); cp(q, c, [.055, .12], [.22, .08, .06], [1.1, 0, -.7]); } else { const w = .3 + lv * .05; bx(q, c, [w * 2, .13, .4 + lv * .03], [0, .22, 0], undefined, .06); cp(q, c, [.07, .42], [0, .3, -.45], [1.2, 0, 0]); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) cy(q, '#fff4e2', [.022, .022, .17, 6], [(i - 2) * w * .38, .1, (j - 1.5) * .09]); if (lv > 2) for (const x of [-1, 1]) sp(q, '#ffffff', .05, [x * w * .6, .3, 0]); } return q; };
  const STELLEN = [['Kopf', .98, 2.04, .12], ['Ohr', .74, 2.14, .34], ['Rücken', 0, 1.4, .12], ['Po', -.5, 1.28, .22], ['Bauch', .02, .76, .3], ['Brust', .82, .98, .28], ['Schulter', .48, 1.15, .4], ['Kinn', 1.24, 1.26, .34]];
  const KRAFT = [1, 2, 2.3, 2.4, 2.5, 2.8], FELLF = ['#5b4636', '#3a2c22', '#8a7258'];
  Spiel.neu('streicheln', {
    dauer: 40, tipp: g => g.lv > 4 ? 'Die goldene Bürste bürstet allein. Hilf mit, dann geht es noch schneller!' : g.lv > 2 ? 'Leg die Bürste auf den pinken Kreis. Sie brummt von selbst.' : g.lv > 1 ? 'Streichle Tyson im pinken Kreis. Jetzt darfst du auch schnell!' : 'Streichle Tyson mit dem Finger genau im pinken Kreis. Ganz sanft!',
    blick: () => ({ von: [.12, .22, 1], auf: [.15, 1.12, 0], w: 3.1, h: 3.2, unten: .08 }),
    start(g) {
      Spiel.garten(g.root); g.ty = Fig.tyson(); g.ty.userData.gl = .3; g.ty.userData.blick = -.6; g.root.add(g.ty); const bu = () => { const b = K.bake(window.buerste(g.lv === 4 ? 3 : g.lv)); b.position.set(0, -9, 0); g.root.add(b); return b; }; g.b = bu(); g.b2 = g.lv === 4 ? bu() : null;
      g.paar = [0, 1].slice(0, g.lv === 4 ? 2 : 1).map(() => { const a = Spiel.ziel(g.root, .2, .28), b = new T.Mesh(new T.CircleGeometry(.2, 40), new T.MeshBasicMaterial({ color: K.col(Spiel.ZF), transparent: true, opacity: .5, depthTest: false })); b.renderOrder = 7; g.root.add(b); return { a, b, p: v3(0, 0, 0) }; }); g.ring = g.paar[0].a; g.n = 0; g.ziel = 9; g.letzt = []; this.naechste(g);
    },
    naechste(g) { const l = misch([...STELLEN.keys()].filter(i => !g.letzt.includes(i))).slice(0, g.paar.length); g.letzt = l; g.f = 0; l.forEach((i, k) => { const s = STELLEN[i]; g.paar[k].name = s[0]; g.paar[k].p.set(s[1], s[2], s[3] + .25); }); g.ring.position.copy(g.paar[0].p); },
    buerst(g, n, o) { g.f += n; const q = g.paar[0].p; if (Math.random() < n * 14) { const p = o || q; Spiel.fx.staub(p, g.lv ? 2 : 1, FELLF[Math.floor(Math.random() * 3)], .45); Snd.wisch(); } if (g.f < 1) return;
      g.n = Math.min(g.ziel, g.n + g.paar.length); for (const r of g.paar) { Spiel.fx.funken(r.p, 12, ['#ff8fa3', '#ffd84a', '#ffffff'], .6); } Spiel.wort(eins(['Mmmh!', g.paar[0].name + ' ist super!', 'Weiter so!', 'Wedel wedel!']), q); Snd.gut(g.n); Snd.buzz(12); Spiel.stand(g.n / g.ziel, `${g.n} von ${g.ziel}`); if (g.n === 4) Snd.wuff(); if (g.n >= g.ziel) return Spiel.ende(1, `Nur ${Math.ceil(g.t)} Sekunden! Tyson ist im siebten Himmel.`); this.naechste(g); },
    step(g, dt) {
      for (const r of g.paar) { const k = 1 + Math.sin(g.t * 5) * .08; r.a.position.copy(r.p); r.a.lookAt(Spiel.cam.position); r.a.scale.setScalar(k * 1.15); r.b.position.copy(r.p); r.b.quaternion.copy(r.a.quaternion); r.b.scale.setScalar(Math.max(.01, Math.min(1, g.f)) * 1.15); r.a.visible = r.b.visible = !g.aus; }
      const z = g.paar[0].p, brumm = g.lv > 2 && !g.aus; if (brumm) { const w = Math.sin(g.t * 55) * .018; if (g.lv > 4 && !g.drueck) { g.b.position.lerp(v3(z.x + Math.sin(g.t * 7) * .16, z.y + .05, z.z + .12), Math.min(1, dt * 9)); g.b.rotation.set(1, 0, Math.sin(g.t * 7) * .3); if (g.b.position.distanceTo(z) < .5) this.buerst(g, dt * 1.05, g.b.position); if (Math.random() < dt * 20) Spiel.fx.blitz(g.b.position, '#ffd84a', .4); } else if (g.drueck && g.nah) { this.buerst(g, dt * 1.25, g.b.position); g.b.position.x += w; if (Math.random() < dt * 8) Snd.brumm(); } }
      if (g.aus) g.b.position.y = -9; if (g.b2) { if (g.drueck && g.nah && !g.aus) { const q = g.paar[1].p; g.b2.position.set(q.x + Math.sin(g.t * 9) * .1, q.y + .02, q.z + .1); g.b2.rotation.set(1, 0, Math.sin(g.t * 9) * .2); if (Math.random() < dt * 9) Spiel.fx.staub(q, 1, FELLF[0], .45); } else g.b2.position.y = -9; }
      g.ty.userData.gl = klemm(.25 + g.n / g.ziel * .9, 0, 1.2); g.ty.userData.pose(g.aus && g.q > .3 ? 'jubel' : '', g.t); if (g.drueck) g.ty.userData.inn.rotation.z += Math.sin(g.t * 9) * .012; g.wild = Math.max(0, (g.wild || 0) - dt);
    },
    down(g, p) { g.drueck = 1; this.setz(g, p); }, up(g) { g.drueck = 0; g.nah = 0; if (g.lv < 5) g.b.position.y = -9; },
    // Die Bürste liegt etwas über dem Finger, damit man sie auch sieht
    setz(g, p) { const q = { x: p.x, y: p.y - 26 }, h = Spiel.triff(q, [g.ty]); const [x, y] = Spiel.ort(g.paar[0].p), R = 52 + g.lv * 10; g.nah = Math.hypot(p.x - x, p.y - y) < R || Math.hypot(q.x - x, q.y - y) < R || g.paar[1] && (([a, b]) => Math.hypot(q.x - a, q.y - b) < R)(Spiel.ort(g.paar[1].p)); g.b.position.copy(h ? h.point : Spiel.wand(q, .5)).add(v3(0, .02, .12)); g.b.rotation.set(1, 0, Math.sin(p.x * .05) * .15); },
    move(g, p, a) {
      this.setz(g, p); const weg = Math.hypot(p.x - a.x, p.y - a.y); if (!g.nah || weg < .5) return;
      if (weg > 60 && g.lv < 2) { if (!g.wild) { g.wild = 1.2; Spiel.wort('Sanfter!', g.paar[0].p, 'rot'); } return; } this.buerst(g, Math.min(weg, 26) / 430 * KRAFT[g.lv], g.b.position);
    },
    zeit: g => (g.n + g.f * .5) / g.ziel, jubel: g => { g.b.position.y = -9; Snd.wuff(); },
  });

  // ---------- Füttern: wiegen und rechnen ----------
  const NAPF = ['#8d99a6', '#ef5d60', '#22a39f', '#8a5fb0', '#34507e', '#f0b93a'], BROCKEN = ['#8a5a32', '#b5523a', '#c98a4a', '#a3343a', '#6b8f3a', '#f0b93a'];
  Spiel.neu('fuettern', {
    tipp: g => g.lv ? 'Wie viel bekommt Tyson? Gib genau so viel Futter in den Napf.' : 'Rechne im Kopf mit: Die alte Waage zeigt noch nichts an.',
    blick: () => { const q = Spiel.host.clientHeight < 560 && Spiel.host.clientWidth > Spiel.host.clientHeight; return { von: [0, .42, 1], auf: [q ? 1.5 : 0, .95, 0], w: 3.5, h: 3.1, oben: q ? .5 : .3, unten: q ? .04 : .34 }; },
    start(g) { Spiel.zimmer(g.root, { wand: '#ffd98a', boden: '#b98a55', w: 12, d: 9 }); g.ty = Fig.tyson(); g.ty.position.set(-.25, 0, -1.1); g.ty.rotation.y = -1.15; g.root.add(g.ty); const q = new T.Group(); Haus.deko.fenster(q, [1.5, 3.5, -4.36], 2, '#ef7a6a'); Haus.deko.topf(q, [-2.5, 0, -3.4], 3, '#f5f0e4'); Haus.deko.bild(q, [-1.5, 3.8, -4.36], 2, (a, w, h) => { a.fillStyle = '#fff3d6'; a.fillRect(0, 0, w, h); a.fillStyle = '#c98a4a'; a.beginPath(); a.ellipse(w / 2, h * .64, w * .15, h * .17, 0, 0, 7); a.fill(); for (const [x, y] of [[.3, .42], [.43, .26], [.57, .26], [.7, .42]]) { a.beginPath(); a.ellipse(w * x, h * y, w * .06, h * .1, 0, 0, 7); a.fill(); } }); bx(q, '#ffffff', [1.6, .16, 1.1], [0, .1, .6], undefined, .06); bx(q, '#2b2b33', [.6, .03, .18], [0, .19, 1.03], undefined, .01); la(q, g.lv > 4 ? K.GOLD : NAPF[g.lv], [[.02, .2], [.5, .2], [.62, .24], [.55, .55], [.49, .55], [.45, .3], [.02, .28]], [0, 0, .5]); g.root.add(K.bake(q)); g.futter = new T.Group(); g.root.add(g.futter); g.n = 0; g.fehl = 0; g.max = 5; g.tips = g.lv > 2 ? 2 : 0; g.frei = g.lv > 3 ? 1 : 0; g.auto = g.lv > 4 ? 2 : 0; this.runde(g); },
    runde(g) { const a = WISSEN.futterneu(g.gross, g.arten ||= []); g.text = a[0]; g.soll = a[1]; g.ist = 0; g.liste = []; g.iss = 0; g.futter.clear(); Spiel.stand(g.n / g.max, `${g.n} von ${g.max}`); this.zeig(g); },
    zeig(g) { const l = g.gross ? [5, 10, 25, 50, 100] : [5, 10, 20, 50]; Spiel.gui.innerHTML = `<div class="tafel">${g.text}</div><div class="unten"><div class="waage ${g.lv > 1 && g.liste.length ? g.ist === g.soll ? 'gut' : g.ist > g.soll ? 'viel' : 'wenig' : ''}">${g.lv ? `<b>${g.ist} g</b>` : `<b>${g.liste.length ? g.liste.map(x => x).join(' + ') : '0'}</b>`}</div><div class="reihe">${l.map(x => `<button class="knopf hell" data-g="${x}">+${x}</button>`).join('')}</div><div class="reihe"><button class="knopf hell" data-g="weg" ${g.liste.length ? '' : 'disabled'}>Zurück</button><button class="knopf gruen" data-g="ok" ${g.liste.length ? '' : 'disabled'}>Füttern</button></div>${g.tips || g.auto ? `<div class="reihe">${g.tips ? `<button class="knopf gelb" data-g="tipp">Tipp (${g.tips})</button>` : ''}${g.auto ? `<button class="knopf gelb" data-g="auto">Automat (${g.auto})</button>` : ''}</div>` : ''}</div>`; },
    knopf(g, k) {
      if (g.iss) return; if (k === 'tipp') { g.tips--; const u = Math.max(0, Math.floor((g.soll - 1) / 50) * 50); Snd.kauf(); this.zeig(g); return Spiel.tipp(`Es sind mehr als ${u} g, aber höchstens ${u + 50} g.`); } if (k === 'auto') { g.auto--; const l = g.gross ? [100, 50, 25, 10, 5] : [50, 20, 10, 5]; g.liste = []; g.ist = 0; g.futter.clear(); let r = g.soll; for (const x of l) while (r >= x) { r -= x; this.knopf(g, x); } return; } if (k === 'weg') { g.ist -= g.liste.pop(); const n = this.menge(g); while (g.futter.children.length > n) g.futter.remove(g.futter.children[g.futter.children.length - 1]); Snd.klack(); return this.zeig(g); }
      if (k !== 'ok') { if (g.ist + +k > 900) return; g.liste.push(+k); g.ist += +k; const n = this.menge(g); while (g.futter.children.length < n) { const a = zuf(0, 6.3), r = Math.sqrt(Math.random()) * .36; const m = sp(g.futter, BROCKEN[g.lv], .085, [Math.cos(a) * r, 2 + Math.random(), .5 + Math.sin(a) * r], [1, .8, 1]); m.userData.y = .36 + g.futter.children.length / 48 * .24 * (1.2 - r); } Snd.klack(); return this.zeig(g); }
      if (g.ist === g.soll) { g.iss = 2; g.n++; Snd.gut(g.n + 2); Spiel.gui.innerHTML = `<div class="tafel">Genau richtig: ${g.soll} g. Mahlzeit!</div>`; Spiel.fx.funken(v3(0, 1, .6), 16, ['#ffd84a', '#ffffff']); Spiel.stand(g.n / g.max, `${g.n} von ${g.max}`); }
      else { if (g.frei) { g.frei = 0; Spiel.wort('Reservenapf! Zählt nicht.', v3(0, 1.6, .6)); } else g.fehl++; Snd.schlecht(); const d = document.querySelector('#gui .tafel'); d.classList.remove('wackel'); void d.offsetWidth; d.classList.add('wackel'); Spiel.tipp(g.fehl > 1 && g.rest !== g.n ? `Tipp: Es müssen ${g.soll} Gramm werden.` : g.ist > g.soll ? 'Das ist zu viel. Nimm etwas raus.' : 'Das ist zu wenig. Da fehlt noch was.'); if (g.fehl > 1) g.rest = g.n; }
    },
    menge: g => Math.min(44, Math.ceil(g.ist / 8)),
    step(g, dt) { for (const m of g.futter.children) if (m.position.y > m.userData.y) m.position.y = Math.max(m.userData.y, m.position.y - dt * 5); if (g.iss && !g.aus) { g.iss -= dt; if (Math.random() < dt * 24 && g.futter.children.length) g.futter.remove(g.futter.children[0]); if (g.iss <= 0) { if (g.n >= g.max) Spiel.ende(1 - g.fehl * .13, 'Tyson ist satt und glücklich.'); else this.runde(g); } } g.ty.userData.gl = .4 + g.n * .12; g.ty.userData.pose(g.aus ? 'jubel' : g.iss ? 'fressen' : '', g.t); },
  });

  // ---------- Ball werfen ----------
  window.wurfding = lv => { const q = new T.Group(); [() => { cp(q, '#8a5a32', [.06, .6], [0, 0, 0], [0, 0, 1.57]); cp(q, '#8a5a32', [.04, .14], [.12, .1, 0], [0, 0, -.6]); }, () => { sp(q, '#d8ec3a', .17, [0, 0, 0]); to(q, '#ffffff', [.15, .018], [0, 0, .05]); }, () => { sp(q, '#ef5d60', .2, [0, 0, 0]); for (let i = 0; i < 8; i++) { const a = i * .785; sp(q, '#ef5d60', .06, [Math.cos(a) * .2, Math.sin(a) * .2, 0]); } }, () => { la(q, '#22a39f', [[.01, .05], [.24, .05], [.3, .02], [.32, -.04], [.28, -.03], [.01, .02]], [0, 0, 0]); la(q, '#ffd84a', [[.1, .058], [.16, .058]], [0, 0, 0]); }, () => { sp(q, '#8a5fb0', .18, [0, 0, 0]); to(q, '#ffd84a', [.18, .03], [0, 0, 0]); }, () => { sp(q, K.GOLD, .2, [0, 0, 0]); to(q, '#ef5d60', [.2, .035], [0, 0, 0], [1.2, 0, 0]); }][lv](); return q; };
  // Jede Runde ist anders: wechselnde Ziele, Hindernisse, Wind und kleine Sonderrunden. Tyson hat dabei seine eigenen Ideen.
  const RUNDE = {
    ring: { ab: 0, t: 'Triff den Ring! Die Mitte gibt die meisten Punkte.' },
    drei: { ab: 0, t: 'Drei Ringe! Je weiter weg, desto mehr Punkte.' },
    becken: { ab: 0, t: 'Das Planschbecken! Wirf den Ball ins Wasser.' },
    wandert: { ab: 0, t: 'Der Ring wandert hin und her. Wirf im richtigen Moment!' },
    zwerg: { ab: 0, t: 'Der Gartenzwerg steht im Weg. Wirf an ihm vorbei!' },
    hecke: { ab: .12, t: 'Der Ring liegt hinter der Hecke. Wirf hoch drüber!' },
    eimer: { ab: .2, t: 'Der Eimer! Er ist klein. Wer trifft, ist ein Profi.' },
    insel: { ab: .2, t: 'Der Ring liegt auf der Teich-Insel. Daneben macht es platsch!' },
    wind: { ab: .3, t: 'Wind! Die Fahne zeigt, wohin er pustet. Wirf ein Stück dagegen.' },
    fang: { ab: 0, sonder: 1, t: 'Sonderrunde Fangen! Tyson flitzt hin und her. Wirf so, dass er schnappen kann.' },
    weit: { ab: 0, sonder: 1, t: 'Sonderrunde Weitwurf! So weit du kannst, aber bleib auf der Bahn.' },
    laub: { ab: 0, sonder: 1, t: 'Sonderrunde Verstecken! Wirf den Ball in den Laubhaufen mit dem Kreis.' },
  };
  const HOM = [0, 0, 0, .75, 1.15, 2.6], TEMPO = [7, 7, 14, 14, 15, 24], PUNKTE = [6, 15, 15, 16, 22, 22];
  const HEIM = v3(-1.5, 0, 1.2), MUND = v3(1.17, .94, 0), LAUB = ['#d9772b', '#c2462e', '#e8b33a', '#a8632a', '#f0a03a'];
  // Einmal bauen und für jedes Spiel wiederverwenden: einfache Farben, Formen und Schilder
  const MB = {}, mb = (c, op = 1) => MB[c + op] ||= new T.MeshBasicMaterial({ color: K.col(c), transparent: op < 1, opacity: op, side: T.DoubleSide });
  const GE = {}, ge = (k, f) => GE[k] ||= f();
  const an = (m, x, y, z) => { m.position.set(x, y, z); return m; };
  const flach = (geo, mat, y = .03) => { const m = new T.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.position.y = y; return m; };
  const ringe = (l, op = .85) => { const q = new T.Group(); for (const [a, b, c] of l) q.add(flach(ge('r' + a + b, () => a ? new T.RingGeometry(a, b, 48) : new T.CircleGeometry(b, 48)), mb(c, op))); return q; };
  const SCH = {}, schild = t => { const m = SCH[t] ||= (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const a = c.getContext('2d'); a.font = '400 84px "Lilita One","Trebuchet MS",sans-serif'; a.textAlign = 'center'; a.textBaseline = 'middle'; a.lineJoin = 'round'; a.lineWidth = 18; a.strokeStyle = '#14224b'; a.strokeText(t, 128, 68); a.fillStyle = '#ffffff'; a.fillText(t, 128, 68); return new T.SpriteMaterial({ map: new T.CanvasTexture(c), depthTest: false }); })(); const s = new T.Sprite(m); s.scale.set(1.3, .65, 1); s.renderOrder = 5; return s; };
  // Requisiten
  const bau = {
    becken(q) { to(q, '#3aa0e0', [1.12, .17], [0, .17, 0], [Math.PI / 2, 0, 0]); to(q, '#ffffff', [1.12, .06], [0, .33, 0], [Math.PI / 2, 0, 0]); cy(q, '#3aa0e0', [1.1, 1.1, .06], [0, .03, 0]); const w = new T.Mesh(ge('wasser', () => new T.CircleGeometry(1, 40)), M('#7fd3f5', { roughness: .08, metalness: .2, e: '#2f8fc8', emissiveIntensity: .25 })); w.rotation.x = -Math.PI / 2; w.position.y = .24; q.add(w); const e = new T.Group(); sp(e, '#ffd84a', .13, [0, .3, 0], [1.2, .8, 1]); sp(e, '#ffd84a', .08, [.1, .42, 0]); cp(e, '#f08a2a', [.025, .06], [.19, .41, 0], [0, 0, 1.57]); sp(e, '#1d2b53', .015, [.15, .45, .05]); sp(e, '#1d2b53', .015, [.15, .45, -.05]); e.position.set(-.45, .0, .3); q.add(e); },
    eimer(q) { la(q, '#ef5d60', [[0, .03], [.3, .03], [.42, .62], [.39, .62], [.28, .07], [0, .07]], [0, 0, 0]); to(q, '#ffd84a', [.41, .025], [0, .62, 0], [Math.PI / 2, 0, 0]); to(q, '#8d99a6', [.4, .015, Math.PI], [0, .62, 0], [0, 0, 0]); },
    hecke(q) { for (let i = 0; i < 9; i++) { const x = -1.8 + i * .45; K.put(q, K.ico(.42, 1), M('#3f8a3a', { roughness: .9, art: 'laub' }), [x, .55 + (i % 2) * .12, 0], [i, i * 2, 0], [1, 1.5, .8]); K.put(q, K.ico(.3, 1), M('#4f9c40', { roughness: .9, art: 'laub' }), [x + .2, 1.15, (i % 3 - 1) * .08], [i, 0, i]); if (i % 2) sp(q, i % 4 === 1 ? '#ffffff' : '#ef7a9a', .06, [x, 1.1 + (i % 3) * .12, .38]); } },
    zwerg(q) { cy(q, '#2f6fd0', [.2, .28, .5, 16], [0, .25, 0]); bx(q, '#3a2a1e', [.5, .06, .5], [0, .32, 0], undefined, .03); sp(q, '#f3c6a5', .16, [0, .66, 0]); sp(q, '#ef8a7a', .05, [0, .64, .15]); for (const s of [-1, 1]) sp(q, '#1d2b53', .022, [s * .06, .71, .13]); K.put(q, new T.ConeGeometry(.17, .34, 14), M('#ffffff'), [0, .5, .07], [-.35, 0, 0]); K.put(q, new T.ConeGeometry(.19, .46, 16), M('#e5383b'), [0, .97, -.02], [-.2, 0, 0]); for (const s of [-1, 1]) cy(q, '#3a2a1e', [.07, .08, .1, 10], [s * .1, .05, .06]); },
    teich(q) { q.add(flach(ge('sandrand', () => new T.RingGeometry(2.55, 2.95, 48)), M('#e9d6a6', { roughness: 1 }), .02)); const w = new T.Mesh(ge('teich', () => new T.CircleGeometry(2.6, 48)), M('#4aa8db', { roughness: .1, metalness: .25, e: '#2a6fb0', emissiveIntensity: .2 })); w.rotation.x = -Math.PI / 2; w.position.y = .03; q.add(w); cy(q, M('#7cc04f', { roughness: 1, art: 'gras' }), [1, 1.08, .2, 32], [0, .06, 0]); cy(q, '#e9d6a6', [1.08, 1.12, .12, 32], [0, .02, 0]); for (const [x, z] of [[-1.7, .9], [1.9, -.6], [.4, 1.9]]) { K.put(q, K.ico(.18, 1), M('#4f9c40', { art: 'laub' }), [x, .08, z], [0, 0, 0], [1.6, .3, 1.6]); sp(q, '#ffffff', .05, [x + .1, .14, z]); } },
    laub(q) { for (let i = 0; i < 22; i++) { const a = i * 2.4, r = Math.sqrt(i / 22) * .62; K.put(q, K.ico(.16, 0), M(LAUB[i % 5], { roughness: .9 }), [Math.cos(a) * r, .32 - r * .38 + (i % 3) * .04, Math.sin(a) * r], [i, i * 1.7, i * .5], [1.4, .45, 1]); } },
    fahne(q) { cy(q, '#c9d2da', [.035, .035, 2.2, 8], [0, 1.1, 0]); sp(q, '#ffd84a', .06, [0, 2.22, 0]); },
    schuh(q) { bx(q, '#ef5d60', [.34, .14, .16], [0, .07, 0], undefined, .05); bx(q, '#ef5d60', [.14, .2, .15], [-.1, .14, 0], undefined, .05); bx(q, '#ffffff', [.36, .04, .17], [0, .01, 0], undefined, .02); for (let i = 0; i < 3; i++) bx(q, '#ffffff', [.02, .02, .12], [.02 + i * .05, .15, 0], undefined, .005); },
    hoernchen(q) { sp(q, '#b5652e', .14, [0, .17, 0], [1.3, .9, .9]); sp(q, '#b5652e', .09, [.17, .28, 0]); sp(q, '#f3d3b0', .06, [.06, .14, 0], [1, .8, .8]); for (const s of [-1, 1]) { cp(q, '#b5652e', [.025, .05], [.16, .38, s * .05]); sp(q, '#1d2b53', .02, [.23, .31, s * .05]); } K.put(q, K.ico(.13, 1), M('#c97a3a', { roughness: 1 }), [-.2, .38, 0], [0, 0, .4], [.8, 1.7, .8]); },
  };
  Spiel.neu('ball', {
    tipp: g => (g.n ? '' : 'Zieh nach unten und lass los. ') + RUNDE[g.r].t,
    blick: () => ({ von: [0, .5, 1], auf: [0, .4, -5.2], w: 6.4, h: 8.6, oben: .12, unten: Spiel.host.clientWidth > Spiel.host.clientHeight ? .13 : .08 }), // Kind und Tyson nicht am unteren Rand abschneiden
    start(g) {
      g.ort = eins(['garten', 'park']); const q = new T.Group(); Spiel.rasen(q);
      for (let i = 0; i < 9; i++) K.tree(q, -16 + i * 4, -19 - (i % 3) * 2, 1.6); for (const [x, z] of [[-7, -9], [7.4, -11], [-8, -3], [8, -2]]) K.tree(q, x, z, 1.3);
      for (let i = 0; i < 40; i++) K.put(q, K.ico(.07, 1), ['#eef3e2', '#e3d79a'][i % 2], [Math.sin(i * 5.3) * 7, .05, -8 + Math.cos(i * 2.7) * 9]);
      if (g.ort === 'garten') { const W = M('#fbf7ee', { roughness: .6 }); for (let i = -14; i < 15; i++) { K.bx(q, W, [.46, 1.05, .08], [i * .62, .52, -12], undefined, .035); K.put(q, new T.ConeGeometry(.23, .17, 4), W, [i * .62, 1.12, -12], [0, .785, 0], [1.32, 1, .24]); } K.bx(q, W, [18, .1, .06], [0, .55, -12.08], undefined, .02); for (const [x, c] of [[-4.6, '#ef7a9a'], [4.8, '#ffd84a'], [-1.4, '#ffffff'], [2.2, '#ef5d60']]) K.busch(q, x, -11.2, 1, c); }
      else { const P = M('#e2cf9c', { roughness: 1 }); K.put(q, new T.PlaneGeometry(1.3, 30), P, [-4.1, .02, -6], [-Math.PI / 2, 0, 0]); for (const z of [-3, -8.5]) { K.bx(q, '#a8743f', [.5, .08, 1.6], [-5.1, .5, z], undefined, .03); K.bx(q, '#a8743f', [.08, .5, 1.6], [-5.35, .78, z], undefined, .03); for (const s of [-1, 1]) K.bx(q, '#3a3f4a', [.4, .5, .06], [-5.1, .25, z + s * .7], undefined, .02); } K.cy(q, '#3a3f4a', [.05, .07, 2.6, 8], [-3.3, 1.3, -6]); K.sp(q, '#fff4c2', .2, [-3.3, 2.7, -6]); for (const [x, z] of [[4.2, -10], [-5.5, -12.5], [5.6, -6.5]]) K.tree(q, x, z, 1.1); }
      g.root.add(K.bake(q));
      g.ty = Fig.tyson(); g.ty.scale.setScalar(.78); g.ty.rotation.order = 'YXZ'; g.ty.position.copy(HEIM); g.root.add(g.ty);
      g.wer = Fig.mensch(S.wer); g.wer.position.set(1.35, 0, 2); g.wer.rotation.y = Math.PI - .25; g.root.add(g.wer);
      g.ball = K.bake(window.wurfding(g.lv)); g.root.add(g.ball);
      const teil = (f, s = 1) => { const x = new T.Group(); f(x); const b = K.bake(x); b.userData.s = s; b.visible = false; g.root.add(b); g.props.push(b); return b; }; g.props = [];
      g.ring = ringe([[0, .42, '#e5383b'], [.42, .85, '#ffffff'], [.85, 1.25, '#22a39f']]); g.root.add(g.ring); g.props.push(g.ring);
      g.drei = [['#d98b3a', 1, .5], ['#c9d2da', 2, .75], ['#f0b93a', 3, 1]].map(([c, n, w]) => { const r = ringe([[0, .5, '#ffffff'], [.5, .72, c]]); for (let i = 0; i < n; i++) K.sp(r, K.GOLD, .1, [(i - (n - 1) / 2) * .26, .12, -.95]); r.userData.w = w; r.userData.s = 1; r.visible = false; g.root.add(r); g.props.push(r); return r; });
      g.becken = teil(bau.becken); g.eimer = teil(bau.eimer); g.hecke = teil(bau.hecke); g.zwerg = teil(bau.zwerg, 1.6); g.teich = teil(bau.teich);
      g.haufen = [0, 1, 2].map(() => teil(bau.laub, 1.3)); g.mark = Spiel.ziel(g.root, .82, .96); g.mark.rotation.x = -1.571; g.mark.visible = false;
      g.fahne = teil(bau.fahne); g.tuch = new T.Mesh(ge('tuch', () => new T.PlaneGeometry(.9, .5).translate(.45, 0, 0)), mb('#ef5d60')); g.tuch.position.set(0, 1.92, 0); g.fahne.add(g.tuch);
      g.blatt = [...Array(9)].map((_, i) => { const m = new T.Mesh(ge('blatt', () => new T.PlaneGeometry(.3, .19)), mb(LAUB[i % 5])); m.visible = false; g.root.add(m); return m; });
      g.bahn = new T.Group(); for (const x of [-1.5, 1.5]) g.bahn.add(an(flach(ge('bl', () => new T.PlaneGeometry(.08, 12.5)), mb('#ffffff', .9)), x, .03, -4.6)); for (const m of [4, 6, 8, 10, 12]) { const l = flach(ge('bq', () => new T.PlaneGeometry(3, .07)), mb('#ffffff', .9)); l.position.set(0, .03, 1.6 - m); g.bahn.add(l); const s = schild(m + ' m'); s.position.set(2.3, .4, 1.6 - m); g.bahn.add(s); } g.bahn.userData.s = 1; g.bahn.visible = false; g.root.add(g.bahn); g.props.push(g.bahn);
      g.rek = new T.Group(); K.cy(g.rek, '#c9d2da', [.03, .03, 1.3, 8], [0, .65, 0]); g.rek.add(an(new T.Mesh(ge('rt', () => new T.PlaneGeometry(.5, .3).translate(.25, 0, 0)), mb('#f0b93a')), 0, 1.15, 0)); g.rek.userData.s = 1; g.rek.visible = false; g.root.add(g.rek); g.props.push(g.rek);
      g.falter = new T.Group(); for (const s of [-1, 1]) { const f = new T.Mesh(ge('flg', () => new T.CircleGeometry(.13, 12).translate(.12, 0, 0).scale(1, .75, 1)), mb(s > 0 ? '#ff8fd0' : '#ffb84a')); f.rotation.x = -Math.PI / 2; const p = new T.Group(); p.add(f); p.scale.x = s; g.falter.add(p); } g.falter.scale.setScalar(2.4); g.falter.visible = false; g.root.add(g.falter);
      g.hoernchen = teil(bau.hoernchen, 2); g.schuh = teil(bau.schuh); g.stock = K.bake(window.wurfding(0)); g.stock.visible = false; g.root.add(g.stock);
      g.pkt = [...Array(22)].map(() => { const m = Spiel.zielpunkt(g.root, .085); m.visible = false; return m; });
      g.land = Spiel.ziel(g.root, .2, .32); g.land.rotation.x = -1.571; g.land.visible = false; g.root.add(g.land);
      g.zp = v3(0, 0, 0); g.tz = v3(0, 0, 0); g.sp = v3(0, 0, 0); g.sv = v3(0, 0, 0); g.v = v3(0, 0, 0); g.tmp = v3(0, 0, 0);
      if (S.ballRek > 14) S.ballRek = 12; // Rekorde aus der alten, zu langen Wurfbahn sind nicht mehr erreichbar
      g.n = 0; g.max = 6; g.sum = 0; g.bonus = 0; g.serie = 0; g.gr = 1 + g.lv * .06; g.plan = this.plan(g); this.neu(g);
      // Vorwärmen: in den ersten Bildern liegen alle Requisiten unsichtbar unter dem Rasen, damit später nichts ruckelt
      g.warm = [...g.props, g.falter, g.stock, ...g.blatt].filter(o => !o.visible); for (const o of g.warm) { o.visible = true; o.position.set(0, -3, -4); o.scale.setScalar(1); } g.warmN = 3;
    },
    // Reihenfolge der Runden: Aufwärmen, eine Sonderrunde in der Mitte (bei Profis zwei), schwierigere Ziele mit mehr Fortschritt
    plan(g) {
      const s = g.schwer, frei = Object.keys(RUNDE).filter(k => RUNDE[k].ab <= s), son = misch(frei.filter(k => RUNDE[k].sonder)).slice(0, s > .55 ? 2 : 1), nor = frei.filter(k => !RUNDE[k].sonder && k !== 'ring');
      // Anfänger dürfen ab und zu schon in eine schwierigere Runde hineinschnuppern (mit leichten Werten)
      if (s < .3 && Math.random() < .6) nor.push(eins(Object.keys(RUNDE).filter(k => !RUNDE[k].sonder && RUNDE[k].ab > s && RUNDE[k].ab <= s + .25)));
      // Zufällig ziehen statt fest sortieren: schwierigere Ziele kommen mit Fortschritt öfter, leichte Lieblinge bleiben möglich
      const warm = s < .45, n = g.max - son.length - (warm ? 1 : 0), k = [], gew = x => 1 + RUNDE[x].ab * s * 6;
      while (k.length < n && nor.length) { let r = Math.random() * nor.reduce((a, x) => a + gew(x), 0), i = 0; while (i < nor.length - 1 && (r -= gew(nor[i])) > 0) i++; k.push(nor.splice(i, 1)[0]); }
      while (k.length < n) k.push('ring');
      const erst = warm ? 'ring' : k.shift(), l = misch(k); l.splice(1, 0, son[0]); if (son[1]) l.splice(3, 0, son[1]); return [erst, ...l];
    },
    neu(g) {
      const art = g.plan[g.n], d = klemm(g.schwer * .7 + g.n / g.max * .3, 0, 1), sx = Math.random() < .5 ? -1 : 1; g.r = art; g.ph = 'ziel'; g.zug = null; g.vx = 0; g.wind = 0; g.mom = null; g.ab = 0; g.roll = 0; g.hecke0 = g.bonk = g.wasser = g.imLaub = 0; g.fang = 0; g.wack = 0; g.f = 0;
      for (const o of g.props) o.visible = false; g.mark.visible = false; for (const m of g.blatt) m.visible = false; g.falter.visible = false; g.stock.visible = false;
      g.trag = g.ball; g.ball.visible = true; g.ball.position.set(0, .9, 1.6); g.ball.rotation.set(0, 0, 0); g.ty.position.y = 0; g.ty.rotation.x = 0; g.zeig = [];
      const zeig = (o, x, z) => { o.position.set(x, 0, z); o.visible = true; g.zeig.push(o); return o; }, ring = (x, z, k = 1) => { zeig(g.ring, x, z); g.ring.userData.s = g.gr * k; g.zp.set(x, 0, z); };
      if (art === 'ring') ring(zuf(-2, 2), zuf(-3.6, -5 - d * 3.5), 1.08 - d * .25);
      else if (art === 'wandert') { ring(zuf(-1.5, 1.5), zuf(-4, -5.5 - d * 2.5), 1 - d * .15); g.vx = (.8 + d * 1.6) * sx; }
      else if (art === 'wind') { ring(zuf(-1.6, 1.6), zuf(-4.2, -6.5 - d * 1.5)); g.wind = (1.4 + d * 2.2) * sx; zeig(g.fahne, -2.5 * sx, -3.2); g.fahne.rotation.y = sx > 0 ? 0 : Math.PI; g.blatt.forEach((m, i) => { m.visible = true; m.position.set(zuf(-4, 4), .5 + (i % 4) * .35, -.5 - i * .9); }); }
      else if (art === 'zwerg') { const x = zuf(-1.2, 1.2), z = zuf(-5.5, -7.5); ring(x, z); zeig(g.zwerg, x + zuf(-.35, .35), z + 2.5); g.zwerg.rotation.y = zuf(-.4, .4); }
      else if (art === 'hecke') { const hz = zuf(-3, -3.8 - d * .6), hx = zuf(-.7, .7); zeig(g.hecke, hx, hz); g.hz = hz; g.hx = hx; ring(hx + zuf(-.9, .9), hz - zuf(2.8, 3.4 + d)); zeig(g.fahne, g.zp.x, g.zp.z); g.fahne.rotation.y = 0; }
      else if (art === 'insel') { const x = zuf(-.9, .9), z = zuf(-5.6, -6.8); zeig(g.teich, x, z); ring(x, z, .62); g.ring.position.y = .17; }
      else if (art === 'drei') { const xs = misch([-2.1, 0, 2.1]); g.drei.forEach((r, i) => zeig(r, xs[i] + zuf(-.3, .3), [-3.6, -5.6, -7.6 - d * .8][i])); g.zp.copy(g.drei[1].position); }
      else if (art === 'becken') { g.zp.set(zuf(-1.8, 1.8), 0, zuf(-4, -6 - d * 2)); zeig(g.becken, g.zp.x, g.zp.z); }
      else if (art === 'eimer') { g.zp.set(zuf(-1.8, 1.8), 0, zuf(-4, -6.5 - d)); zeig(g.eimer, g.zp.x, g.zp.z); }
      else if (art === 'fang') { g.fz = zuf(-4.2, -5.8 - d); g.fs = 1.7 + d * 1.8; g.fp = -2.4 * sx; g.fd = sx; g.zp.set(0, 0, g.fz); }
      else if (art === 'weit') { zeig(g.bahn, 0, 0); g.zp.set(0, 0, -7); if (S.ballRek) zeig(g.rek, 1.55, 1.6 - Math.min(S.ballRek, 13)); }
      else if (art === 'laub') { const z = zuf(-4.6, -6.6), k = Math.floor(Math.random() * 3); g.haufen.forEach((h, i) => zeig(h, (i - 1) * 2.1 + zuf(-.2, .2), z + zuf(-.8, .8))); g.zh = g.haufen[k]; g.mark.position.set(g.zh.position.x, .05, g.zh.position.z); g.mark.visible = true; g.zp.copy(g.zh.position); }
      if (!g.ring.visible) g.ring.position.copy(g.zp); // auch der Test-Spieler zielt auf g.ring
      if (art !== 'insel') g.ring.position.y = 0; g.pop = 0; for (const o of g.zeig) o.scale.setScalar(.01);
      Spiel.stand(g.n / g.max, `Wurf ${g.n + 1} von ${g.max}`); if (g.n) { this.sag(''); Spiel.tipp(RUNDE[art].t, 5000); }
    },
    // Immer nur eine schwebende Meldung zur Zeit
    sag(t, p, kl = '') { const w = document.getElementById('gworte'); if (w) w.textContent = ''; if (t) Spiel.wort(t, p, kl); },
    down(g, p) { if (g.ph === 'ziel') { g.zug = p; Spiel.tipp(''); } }, move(g, p) { if (g.zug) this.kraft(g, p); },
    // Wohin der Ball von selbst fliegt (Magnet-Frisbee und besser)
    zielvon(g, p, v, tr) {
      if (g.r === 'weit') return null; if (g.r === 'fang') return g.tz.set(klemm(g.ty.position.x + g.fd * g.fs * tr, -2.6, 2.6), 0, g.fz);
      if (g.r === 'drei') { const lx = p.x + v.x * tr, lz = p.z + v.z * tr; let b = g.drei[0], bd = 99; for (const r of g.drei) { const dd = Math.hypot(r.position.x - lx, r.position.z - lz); if (dd < bd) { bd = dd; b = r; } } return b.position; }
      return g.r === 'ring' || g.r === 'wandert' || g.r === 'wind' || g.r === 'hecke' || g.r === 'zwerg' || g.r === 'insel' ? g.ring.position : g.zp;
    },
    fliege(g, p, v, dt) {
      if (g.lv > 2) { const tr = Math.max(.12, (v.y + Math.sqrt(v.y * v.y + 19.6 * Math.max(.01, p.y - .18))) / 9.8), z = this.zielvon(g, p, v, tr); if (z) { const k = Math.min(1, dt * HOM[g.lv]); v.x += ((z.x - p.x) / tr - v.x) * k; v.z += ((z.z - p.z) / tr - v.z) * k; } }
      if (g.wind) v.x += g.wind * dt; v.y -= 9.8 * dt; p.addScaledVector(v, dt);
    },
    kraft(g, p) {
      const dx = g.zug.x - p.x, dy = p.y - g.zug.y, H = Spiel.host.clientHeight, f = klemm(dy / (H * .26), 0, 1.15), b = g.ball.position; g.f = f; const w = (3.2 + f * 8.2) * (g.r === 'weit' ? .7 + Math.max(0, g.lv - 2) * .03 : 1); // Weitwurf: voller Zug landet am Bahnende, gute Ausrüstung fliegt etwas weiter
      g.v.set(dx / H * 22 * (.5 + f * .7), 3.6 + f * 2.7, -w * .92); const n = PUNKTE[g.lv], an = f > .06;
      if (g.lv > 3) { g.sp.copy(b); g.sv.copy(g.v); for (let i = 0; i < 160 && g.sp.y > .18; i++) this.fliege(g, g.sp, g.sv, .025); g.land.visible = an; g.land.position.set(g.sp.x, .05, g.sp.z); }
      g.pkt.forEach((m, i) => { const t = (i + 1) * .075; m.visible = an && i < n; m.position.set(b.x + g.v.x * t, b.y + g.v.y * t - 4.9 * t * t, b.z + g.v.z * t); if (m.position.y < 0) m.visible = false; });
    },
    up(g) { if (!g.zug) return; g.zug = null; g.land.visible = false; g.pkt.forEach(m => m.visible = false); if (g.f < .06) return; g.ph = 'flug'; g.wurf = g.t; Snd.wusch(); },
    // Der Ball ist unten: Punkte zählen, Tyson rennt los
    lande(g, wo) {
      const b = g.ball.position, art = g.r, ab = q => Math.hypot(b.x - q.x, b.z - q.z); let pk = 0, w = 'Daneben';
      if (g.hecke0) w = 'In der Hecke!';
      else if (art === 'ring' || art === 'wandert' || art === 'wind' || art === 'hecke' || art === 'zwerg') { const d = ab(g.ring.position) / g.ring.scale.x; pk = d < .42 ? 1 : d < .85 ? .75 : d < 1.35 ? .5 : 0; if (pk) w = pk === 1 ? 'Volltreffer!' : 'Getroffen!'; else if (g.bonk) w = 'Bonk! Der Zwerg!'; }
      else if (art === 'insel') { const d = ab(g.ring.position) / g.ring.scale.x, di = ab(g.teich.position); if (wo === 'wasser') w = 'Platsch!'; else if (d < .42) { pk = 1; w = 'Volltreffer!'; } else if (d < 1.25) { pk = .75; w = 'Getroffen!'; } else if (di < 1.1) { pk = .5; w = 'Auf der Insel!'; } }
      else if (art === 'drei') { const r = g.drei.find(r => ab(r.position) < .78); if (r) { pk = r.userData.w; w = pk === 1 ? 'Gold-Ring!' : pk > .5 ? 'Silber-Ring!' : 'Bronze-Ring!'; } }
      else if (art === 'becken') { const d = ab(g.becken.position); if (d < 1.05) { pk = 1; w = 'Platsch! Volltreffer!'; } else if (d < 1.6) { pk = .5; w = 'Knapp am Rand!'; } }
      else if (art === 'eimer') { const d = ab(g.eimer.position); if (wo === 'eimer') { pk = 1; w = 'Mitten im Eimer!'; } else if (d < 1.1) { pk = .5; w = 'Ganz knapp!'; } }
      else if (art === 'fang') { if (wo === 'fang') { pk = 1; w = 'Geschnappt!'; } else if (ab(g.ty.position) < 2.2) { pk = .5; w = 'Fast erwischt!'; } }
      else if (art === 'weit') { const m = Math.max(0, Math.round(1.6 - b.z)); if (Math.abs(b.x) > 1.6) { pk = .25; w = 'Neben der Bahn'; } else { pk = klemm((m - 3) / 9, .3, 1); w = m + ' Meter!'; if (m > (S.ballRek || 0)) { if (S.ballRek) w = 'Rekord! ' + m + ' Meter!'; S.ballRek = m; g.neuRek = m; } } }
      else if (art === 'laub') { const h = g.haufen.find(h => ab(h.position) < 1.05); if (h) { g.imLaub = h; pk = h === g.zh ? 1 : .6; w = h === g.zh ? 'Gut versteckt!' : 'Im Laub!'; g.ball.visible = false; for (let i = 0; i < 3; i++) Spiel.fx.staub(h.position.clone().setY(.4), 5, LAUB[i], 1.4); } }
      g.sum += pk; g.n++; g.serie = pk >= .75 ? g.serie + 1 : 0; if (g.serie === 3 || g.serie === 5) { g.bonus += .3; w += g.serie === 3 ? ' Dreier-Serie!' : ' Fünfer-Serie!'; }
      Spiel.stand(g.n / g.max, `Wurf ${Math.min(g.n + 1, g.max)} von ${g.max}`); this.sag(w, b.clone().setY(.6), pk ? '' : 'rot'); g.pk = pk; g.jub = pk >= .75 ? 1.4 : 0;
      if (pk) { Snd.gut(pk * 5 + g.serie); Spiel.fx.funken(b, Math.round(pk * 22), ['#ffd84a', '#ffffff', '#22a39f']); } else Snd.klack();
      if (wo === 'wasser' || art === 'becken' && pk === 1) { Spiel.fx.staub(b, 10, '#bfe8ff', 1.2); Snd.wasser?.(); } else if (!g.imLaub) Spiel.fx.staub(b, 6, '#a8cf7a');
      // Höchstens ein Tyson-Moment pro Wurf
      const z = Math.random(); if (art === 'laub') g.mom = z < .3 ? 'anderes' : null; else if (art === 'fang') g.mom = wo === 'fang' && z < .4 ? 'waelzen' : null; else g.mom = z < .1 ? 'falter' : z < .2 ? 'hoernchen' : z < .3 ? 'anderes' : pk === 1 && z < .5 ? 'waelzen' : null;
      if (g.mom && g.mom === g.momAlt) g.mom = null; g.momAlt = g.mom || g.momAlt;
      if (wo !== 'fang') { g.ph = 'lauf'; g.weg0 = Math.hypot(b.x - g.ty.position.x, b.z - g.ty.position.z); Snd.wuff(); } else { g.ph = 'bring'; this.nimm(g); }
    },
    // Tyson hat den Ball – oder bringt etwas ganz anderes
    nimm(g) { if (g.lv === 2) Snd.blub(); if (g.mom === 'anderes') { g.mom = null; g.ball.visible = false; g.trag = g.lv === 0 || Math.random() < .6 ? g.schuh : g.stock; g.trag.visible = true; g.trag.scale.setScalar(1); this.sag(g.trag === g.schuh ? 'Ein Schuh?! Tyson!' : 'Ein Stock?! Auch gut!', g.ty.position.clone().setY(1.2)); } else { g.ball.visible = true; g.trag = g.ball; } },
    step(g, dt) {
      const b = g.ball.position, ty = g.ty, art = g.r;
      if (g.warmN && !--g.warmN) { for (const o of g.warm) if (!g.zeig.includes(o)) o.visible = false; g.warm = null; }
      if (g.pop < 1) { g.pop = Math.min(1, g.pop + dt * 3.2); const k = 1 + 2.2 * Math.pow(g.pop - 1, 3) + 1.2 * Math.pow(g.pop - 1, 2); for (const o of g.zeig) o.scale.setScalar(Math.max(.01, k * (o.userData.s || 1))); }
      if (g.vx && (g.ph === 'ziel' || g.ph === 'flug')) { g.ring.position.x += g.vx * dt; if (Math.abs(g.ring.position.x) > 2.4) g.vx = -Math.abs(g.vx) * Math.sign(g.ring.position.x); }
      if (g.wind) { g.tuch.rotation.y = Math.sin(g.t * 9) * .25; g.tuch.scale.y = 1 + Math.sin(g.t * 13) * .06; for (const m of g.blatt) { m.position.x += g.wind * dt * 1.4; m.position.y += Math.sin(g.t * 3 + m.position.z) * dt * .3; m.rotation.set(g.t * 3 + m.position.z, g.t * 2, 0); if (Math.abs(m.position.x) > 4.2) m.position.x = -4.2 * Math.sign(g.wind); } }
      if (g.wack > 0) { g.wack = Math.max(0, g.wack - dt * .8); g.zwerg.rotation.z = Math.sin(g.t * 22) * g.wack; }
      // Flug
      if (g.ph === 'flug') {
        const z0 = b.z; this.fliege(g, b, g.v, dt); g.ball.rotation.x -= dt * 9; if (g.lv > 2 && Math.random() < dt * 40) Spiel.fx.blitz(b, g.lv > 4 ? '#ffd84a' : '#8ff0e6', .5);
        if (art === 'hecke' && !g.hecke0 && z0 > g.hz + .35 && b.z <= g.hz + .35 && Math.abs(b.x - g.hx) < 2 && b.y < 1.5) { g.hecke0 = 1; b.z = g.hz + .4; g.v.set(0, -1, 0); for (let i = 0; i < 2; i++) Spiel.fx.staub(b, 6, '#4f9c40', 1); Snd.wisch(); }
        if (art === 'zwerg' && !g.bonk && b.y < 1.75 && Math.hypot(b.x - g.zwerg.position.x, b.z - g.zwerg.position.z) < .45) { g.bonk = 1; g.wack = .5; g.v.set((b.x - g.zwerg.position.x) * 4, 2.2, Math.abs(g.v.z) * .2); Snd.klack(); Spiel.fx.funken(b, 8, ['#ffffff', '#e5383b']); }
        if (art === 'eimer' && g.v.y < 0 && b.y < .62 && b.y > .2 && Math.hypot(b.x - g.eimer.position.x, b.z - g.eimer.position.z) < .38) { b.y = .32; b.x = g.eimer.position.x; b.z = g.eimer.position.z; g.wack = 0; this.lande(g, 'eimer'); }
        else if (art === 'fang' && b.y < 1.7 && g.v.y < 0 && Math.hypot(b.x - ty.position.x - Math.cos(ty.rotation.y) * .7, b.z - ty.position.z + Math.sin(ty.rotation.y) * .7) < 1.15) { g.fang = .5; this.lande(g, 'fang'); }
        else { const bo = this.boden(g, b); if (b.y <= bo) { b.y = bo; if (bo < .15) g.wasser = 1; this.lande(g, bo < .15 ? 'wasser' : 'boden'); } }
      }
      if (g.wasser && g.ph === 'lauf') b.y = .1 + Math.sin(g.t * 4) * .03;
      // Tyson
      let pose = '';
      if (art === 'fang' && (g.ph === 'ziel' || g.ph === 'flug')) { g.fp += g.fd * g.fs * dt; if (Math.abs(g.fp) > 2.6) { g.fd = -Math.sign(g.fp); g.fp = 2.6 * -g.fd; } const dx = g.fp - ty.position.x, dz = g.fz - ty.position.z, d = Math.hypot(dx, dz), w = Math.min(d, dt * Math.max(g.fs * 1.4, 9)); if (d > .01) { ty.position.x += dx / d * w; ty.position.z += dz / d * w; } ty.rotation.y = d > .3 ? Math.atan2(-dz, dx) : g.fd > 0 ? 0 : Math.PI; pose = 'rennen'; }
      else if (g.ph === 'lauf' || g.ph === 'bring') {
        const zl = g.ph === 'lauf' ? g.imLaub ? g.imLaub.position : b : HEIM, dx = zl.x - ty.position.x, dz = zl.z - ty.position.z, d = Math.hypot(dx, dz); pose = 'rennen';
        if (g.ph === 'lauf' && (g.mom === 'falter' || g.mom === 'hoernchen') && d < g.weg0 * .55) { g.ab = 1.7; g.mom += '!'; this.sag(g.mom === 'falter!' ? 'Ein Schmetterling!' : 'Ein Eichhörnchen!', ty.position.clone().setY(1.4)); if (g.mom === 'hoernchen!') { g.hoernchen.visible = true; g.hoernchen.scale.setScalar(2); g.hx0 = ty.position.x - 3; } else g.falter.visible = true; Snd.wuff(); }
        if (g.ph === 'bring' && g.mom === 'waelzen' && d < 2.6) { g.mom = null; g.roll = 1.3; this.sag('Tyson wälzt sich vor Freude!', ty.position.clone().setY(1.3)); }
        if (g.ab > 0) { g.ab -= dt; pose = 'jubel'; if (g.mom === 'falter!') { const a = g.t * 3.4; g.falter.position.set(ty.position.x + Math.cos(a) * .9, 1.3 + Math.sin(g.t * 5) * .2, ty.position.z + Math.sin(a) * .9); ty.rotation.y = Math.atan2(-(g.falter.position.z - ty.position.z), g.falter.position.x - ty.position.x); } else { const h = g.hoernchen; h.position.set(g.hx0 + (1.7 - g.ab) / 1.7 * 6, Math.abs(Math.sin(g.t * 14)) * .25, ty.position.z + .9); h.rotation.y = 0; ty.rotation.y = Math.atan2(-(h.position.z - ty.position.z), h.position.x - ty.position.x); pose = ''; } if (g.ab <= 0) { g.mom = null; g.hoernchen.visible = false; g.weg = 1.2; } }
        else if (g.roll > 0) { g.roll -= dt; const a = (1 - g.roll / 1.3) * Math.PI * 2; ty.rotation.x = a; ty.position.y = Math.abs(Math.sin(a / 2)) * .3; pose = ''; if (Math.random() < dt * 10) Spiel.fx.staub(ty.position, 2, '#a8cf7a'); if (g.roll <= 0) { ty.rotation.x = 0; ty.position.y = 0; } }
        else if (d < (g.ph === 'lauf' ? (g.imLaub ? .95 : 1.1) : .2)) { if (g.ph === 'lauf') { if (g.imLaub) { g.ph = 'such'; g.such = 1.3; } else { g.ph = 'bring'; this.nimm(g); } } else { ty.rotation.y = 0; ty.position.y = 0; g.trag.visible = g.trag === g.ball; if (g.n >= g.max) return this.schluss(g); this.neu(g); } }
        else { const w = Math.min(d, dt * TEMPO[g.lv] * (this.tiefe(g) < 0 ? .55 : 1)); ty.position.x += dx / d * w; ty.position.z += dz / d * w; ty.rotation.y = Math.atan2(-dz, dx); }
      } else if (g.ph === 'such') { g.such -= dt; pose = 'hocke'; const h = g.imLaub; h.scale.set(1 + Math.sin(g.t * 30) * .06, 1 - Math.abs(Math.sin(g.t * 15)) * .12, 1); if (Math.random() < dt * 14) Spiel.fx.staub(g.tmp.copy(h.position).setY(.5), 2, LAUB[Math.floor(Math.random() * 5)], 1.3); if (g.such <= 0) { h.scale.setScalar(1); g.ph = 'bring'; this.nimm(g); g.imLaub = 0; } }
      else if (g.ph === 'ziel' && !g.aus) ty.rotation.y = Math.atan2(-(g.zp.z - ty.position.z), g.zp.x - ty.position.x);
      // Schwimmen im Teich, Planschen im Becken, Luftsprung beim Schnappen
      if (!g.roll) { const n = this.tiefe(g); ty.position.y += (n - ty.position.y) * Math.min(1, dt * 8); if (n < 0 && Math.random() < dt * 8) Spiel.fx.staub(g.tmp.copy(ty.position).setY(.2), 2, '#bfe8ff'); }
      if (g.fang > 0) { g.fang -= dt; ty.position.y = Math.sin((1 - g.fang / .5) * Math.PI) * .7; }
      if (g.falter.visible && g.ab <= 0) { g.weg -= dt; g.falter.position.y += dt * 2; g.falter.position.x += dt * 1.5; if (g.weg <= 0) g.falter.visible = false; }
      if (g.falter.visible) { const s = Math.sin(g.t * 26) * .9; g.falter.children[0].rotation.z = s; g.falter.children[1].rotation.z = -s; }
      if (g.ph === 'bring') g.trag.position.copy(MUND).applyEuler(ty.rotation).add(ty.position);
      g.jub = Math.max(0, (g.jub || 0) - dt);
      ty.userData.gl = .8; ty.userData.pose(g.aus ? 'jubel' : pose, g.t); g.wer.userData.pose(g.aus || g.jub ? 'jubel' : g.zug ? 'spielen' : '', g.t * 3);
    },
    boden(g, b) { if (g.r === 'insel') { const d = Math.hypot(b.x - g.teich.position.x, b.z - g.teich.position.z); if (d < 1.05) return .34; if (d < 2.6) return .1; } if (g.r === 'becken' && Math.hypot(b.x - g.becken.position.x, b.z - g.becken.position.z) < 1.05) return .3; return .18; },
    // Höhe unter Tysons Pfoten: im Wasser taucht er ein, auf der Insel steht er etwas höher
    tiefe(g) { const p = g.ty.position; if (g.r === 'insel') { const d = Math.hypot(p.x - g.teich.position.x, p.z - g.teich.position.z); return d < 1.1 ? .14 : d < 2.5 ? -.4 : 0; } if (g.r === 'becken' && Math.hypot(p.x - g.becken.position.x, p.z - g.becken.position.z) < 1) return -.3; return 0; },
    schluss(g) { const q = Math.min(1, (g.sum + g.bonus) / g.max); Spiel.ende(q, g.neuRek ? `Neuer Weitwurf-Rekord: ${g.neuRek} Meter! Tyson hechelt glücklich.` : q > .8 ? 'Tyson wedelt wie verrückt. Was für ein Ballspiel!' : q > .5 ? 'Tyson hechelt glücklich.' : 'Tyson hat Spaß gehabt. Morgen wieder?'); },
  });
}
