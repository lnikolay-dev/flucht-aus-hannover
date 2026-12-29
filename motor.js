// Ablauf aller Minispiele: Anzeige, Uhr, Finger, Punkte. Jedes Spiel meldet sich mit Spiel.neu(id, {...}) an.
const Spiel = (() => {
  const { T, M } = K, box = $('game'), host = $('ghost'), gui = $('gui'), worte = $('gworte'), SP = {}; let g = null, raf = 0, prev = 0, pau = false, sc, sun, cam, fx, tz;
  const v3 = (x, y, z) => new T.Vector3(x, y, z), ray = new T.Raycaster(), nd = new T.Vector2(), pl = new T.Plane(v3(0, 1, 0), 0);
  function buehne() { if (sc) return; sc = new T.Scene(); cam = new T.PerspectiveCamera(34, .5, .3, 260); sun = World.light(sc, { s: 9 }); fx = Optik.fx(sc); sc.fog = new T.Fog(0xbfe2f7, 60, 220); }
  // Hinweis unten: bleibt je nach Textlänge lange genug stehen, ploppt kurz auf. Tipp auf den Kopfbalken zeigt ihn noch einmal.
  let letzt = '';
  const tipp = (h, ms = 6500) => { const e = $('gtipp'), neu = h && (h !== e.textContent || e.classList.contains('weg')); e.textContent = h; e.classList.toggle('weg', !h); clearTimeout(tz); if (h) letzt = h; if (neu) { e.classList.remove('neu'); void e.offsetWidth; e.classList.add('neu'); } if (h && ms) tz = setTimeout(() => e.classList.add('weg'), Math.max(ms, 2600 + h.length * 70)); };
  // Gut sichtbare Zielmarke: kräftiges Pink mit dunklem Rand, auf hellem und dunklem Grund. Liegt immer vorne.
  const ZF = '#ff2e88', ZR = '#14224b', ZM = {};
  function ziel(r, a = .2, b = .27, farbe = ZF) {
    const q = new T.Group(), d = Math.max(.014, (b - a) * .45), mk = (i, j, c, ro) => { const ge = new T.RingGeometry(i, j, 48); ge.userData.own = true; const m = new T.Mesh(ge, new T.MeshBasicMaterial({ color: K.col(c), transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide, toneMapped: false })); m.renderOrder = ro; q.add(m); return m; };
    mk(Math.max(0, a - d), b + d, ZR, 8); q.userData.ring = mk(a, b, farbe, 9); r.add(q); return q;
  }
  // Punkt für Flugbahnen: kräftiger Kern mit dunkler Hülle
  function zielpunkt(r, s = .09, farbe = ZF) {
    const k = farbe + s; if (!ZM[k]) ZM[k] = [new T.MeshBasicMaterial({ color: K.col(farbe), toneMapped: false }), new T.MeshBasicMaterial({ color: K.col(ZR), side: T.BackSide })];
    const m = new T.Mesh(K.ico(s, 1), ZM[k][0]), h = new T.Mesh(K.ico(s * 1.45, 1), ZM[k][1]); m.renderOrder = h.renderOrder = 6; m.add(h); r.add(m); return m;
  }
  function ort(v) { const p = v.clone().project(cam); return [(p.x + 1) / 2 * host.clientWidth, (1 - p.y) / 2 * host.clientHeight]; }
  function wort(t, v, kl = '') { const [x, y] = v.isVector3 ? ort(v) : v, d = document.createElement('div'); d.className = 'wort ' + kl; d.textContent = t; worte.append(d); const b = d.offsetWidth / 2 + 8; d.style.left = klemm(x, b, host.clientWidth - b) + 'px'; d.style.top = klemm(y, 120, host.clientHeight - 60) + 'px'; setTimeout(() => d.remove(), kl.includes('lang') ? 2800 : 1300); }
  // Kamera: w und h müssen ins Bild passen, egal wie das Handy gehalten wird. oben/unten: Platz für Anzeigen in Anteilen, links: so viel rückt das Bild nach links
  function blick(o) { const asp = host.clientWidth / Math.max(1, host.clientHeight), tn = Math.tan(17 * Math.PI / 180), frei = 1 - (o.oben ?? .14) - (o.unten ?? .04), d = Math.max(o.h / 2 / tn / frei, o.w / 2 / (tn * asp)), r = v3(...o.von).normalize(), z = v3(...o.auf); cam.position.copy(z).addScaledVector(r, d); cam.lookAt(z); const sh = ((o.oben ?? .14) - (o.unten ?? .04)) / 2; cam.setViewOffset(1000, 1000, (o.links || 0) * 1000, -sh * 1000, 1000, 1000); cam.aspect = asp; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
  const strahl = (x, y) => { nd.set(x / host.clientWidth * 2 - 1, 1 - y / host.clientHeight * 2); ray.setFromCamera(nd, cam); return ray; };
  const ebene = (p, y = 0) => { pl.constant = -y; return strahl(p.x, p.y).ray.intersectPlane(pl, v3(0, 0, 0)); };
  const wand = (p, z = 0) => strahl(p.x, p.y).ray.intersectPlane(new T.Plane(v3(0, 0, 1), -z), v3(0, 0, 0));
  const triff = (p, l) => strahl(p.x, p.y).intersectObjects(l, true)[0];
  const stand = (k, t) => { $('gbalk').style.width = klemm(k, 0, 1) * 100 + '%'; if (t !== undefined) $('gzahl').textContent = t; };
  // Ein Spiel beginnt erst, wenn seine Figuren geladen sind. Sonst kommt kurz ein Balken. Nach 15 s geht es auch mit den kleinen Figuren los.
  // Spiele nur mit Tyson und dem Kind selbst (darunter das allererste) warten auch nur auf diese eine Figur.
  const FIGL = { schwimmen: ['johanna-bad', 'paulina-bad', 'fanny'] }, NURKIND = ['streicheln', 'fuettern', 'ball', 'haufen', 'gassi', 'windel']; let wartet = 0, lahm = false; // lahm: schon einmal vergeblich gewartet, danach nur noch kurz
  // danach: läuft, sobald das Spiel wirklich da ist (nach dem Ladebalken), z. B. für das erste Spiel ohne Uhr
  function start(id, danach) {
    const n = [...new Set(id === 'lars' ? [S.wer, Anruf.o?.w || 'lars'] : NURKIND.includes(id) ? [S.wer] : [S.wer, 'johanna', 'paulina', 'mareike', ...(FIGL[id] || ['lars', 'fanny', 'dagmar', 'ulrich', 'mia', 'ben'])])].filter(k => FAMILIE[k] || k.includes('-') || k === 'mia' || k === 'ben'), fehlt = () => n.filter(k => !Figur.da(k)).length;
    const los = () => { wartet = 0; $('figlade')?.remove(); startJetzt(id); danach?.(); }; if (!fehlt()) return los(); if (wartet) return; wartet = 1;
    const e = document.createElement('div'); e.id = 'figlade'; e.setAttribute('role', 'status'); e.innerHTML = '<b>Gleich geht es los!</b><p>Alle ziehen noch schnell ihre Schuhe an.</p><span class="balken"><i></i></span>'; document.body.append(e);
    const t0 = Date.now(), b = e.querySelector('i'); let ab = 0;
    // Dauert es lange (schlechtes Netz), kommt man hier auch wieder heraus
    setTimeout(() => { if (!e.isConnected) return; const z = document.createElement('button'); z.className = 'knopf hell'; z.textContent = 'Zurück'; z.addEventListener('click', () => { ab = 1; wartet = 0; e.remove(); zurueck(); }); e.append(z); }, 4000);
     Promise.all(n.map(k => Figur.nah(k))).then(() => { t = 1; }); let t = 0;
    const q = () => { if (ab) return; const zuLang = Date.now() - t0 > (lahm ? 3000 : 15000); b.style.width = Math.round(100 * (1 - fehlt() / n.length)) + '%'; if (t || !fehlt() || zuLang) { lahm = !!fehlt(); return los(); } setTimeout(q, 120); }; q();
  }
  function startJetzt(id) {
    buehne(); if (g) aus(); an = null; const d = SP[id], li = GAMES[id].lvv || id, lv = S.lv[li] || 0, schwer = klemm((S.p[GAMES[id].ber] ?? S.p[id] ?? 0) / 100, 0, 1);
    g = { id, d, lv, zeugs: li, gross: S.klasse === 'gross', schwer, t: 0, dauer: d.dauer || 0, aus: false, root: new T.Group(), figs: [] }; sc.add(g.root); { const c = sun.shadow.camera, s = d.schatten || 9; c.left = c.bottom = -s; c.right = c.top = s; c.updateProjectionMatrix(); } sc.userData = { sky: 1, ao: .5 }; Optik.him = ['#3f8fdb', '#bfe2f7']; sc.fog.near = 60; sun.position.set(-9, 20, 16); sun.target.position.set(0, 0, 0);
    box.hidden = false; box.className = 'g-' + id; gui.innerHTML = ''; worte.innerHTML = ''; $('gname').textContent = GAMES[id].name; stand(0, ''); $('guhr').hidden = !g.dauer; World.mount(host); letzt = ''; d.start(g); blick(d.blick(g)); zeug(); g.root.updateMatrixWorld(true); tipp(d.tipp(g), 8000); prev = 0; pau = false; cancelAnimationFrame(raf); raf = requestAnimationFrame(bild);
  }
  // Ausrüstung: kleines Bild oben. Nach einem Kauf erklärt eine Karte einmal, was jetzt besser geht.
  function zeug() {
    const G = GAMES[g.zeugs], e = $('gaus'); e.hidden = !G.kann; if (!G.kann) return; e.src = foto(g.zeugs, g.lv); if (!S.frisch?.[g.zeugs] || !g.lv) return; delete S.frisch[g.zeugs]; speichern(); g.wart = 1;
    const k = document.createElement('div'); k.id = 'gneu'; k.innerHTML = `<div role="dialog" aria-label="Neue Ausrüstung"><em>Neu</em><img alt="" src="${foto(g.zeugs, g.lv)}"><h2>${G.st[g.lv]}</h2><p>${G.kann[g.lv]}</p><button class="knopf gelb breit">Ausprobieren</button></div>`; box.append(k); Snd.gut(5); k.querySelector('button').addEventListener('click', () => { k.remove(); if (g) { g.wart = 0; prev = 0; tipp(g.d.tipp(g), 8000); } });
  }
  // Einmal unsichtbar zeichnen, solange der Titel lädt: dann startet das erste Spiel ohne Wartezeit
  function waerme() { buehne(); const q = new T.Group(); garten(q); zimmer(q); q.add(Fig.tyson(), Fig.mensch('paulina')); sc.add(q); sc.userData = { sky: 1, ao: .5 }; cam.position.set(0, 3, 14); cam.lookAt(0, 1, 0); World.draw(sc, cam, .016); sc.remove(q); K.trash(q); }
  function bild(ts) {
    raf = requestAnimationFrame(bild); const dt = Math.min(.25, prev ? (ts - prev) / 1000 : .016); prev = ts; if (!g || pau) return; blick(g.d.blick(g)); if (g.wart) { if (g.wart === 1) { g.wart = 2; g.d.step(g, .001); } World.draw(sc, cam, Math.min(.05, dt)); return; }
    // Ruckelt das Gerät, wird die Zeit in kleinen Schritten nachgeholt: Das Spiel läuft dann im normalen Tempo weiter statt in Zeitlupe
    const wer = g, n = Math.max(1, Math.ceil(dt / .05 - .001)); for (let i = 0; i < n; i++) { schritt(dt / n); if (g !== wer || g.wart || pau) return; }
    fx.step(Math.min(.05, dt), World.r.domElement.height); World.draw(sc, cam, Math.min(.05, dt)); g.d.nachBild?.(g); // nachBild: z. B. das eigene Bild im Videoanruf
  }
  function schritt(dt) {
    g.t += dt; if (!g.aus) { if (g.dauer) { const r = Math.max(0, g.dauer - g.t); $('guhr').textContent = Math.ceil(r); $('guhr').classList.toggle('knapp', r < 10); if (r <= 0) ende(g.d.zeit ? g.d.zeit(g) : g.q || 0); } } else if ((g.warte -= dt) < 0) { const q = g.q, id = g.id; const f = g.fakt; aus(); try { fertig(id, q, f); } catch (e) { merke(e, 'Nach dem Spiel'); zurueck(); } return; }
    g.d.step(g, dt);
  }
  function ende(q, t) { if (!g || g.aus) return; g.aus = true; g.q = klemm(q, 0, 1); g.warte = 1.7; gui.innerHTML = ''; tipp(t || (q > .85 ? 'Wahnsinn!' : q > .6 ? 'Stark gemacht!' : q > .3 ? 'Gut gemacht!' : 'Schön, dass du es probiert hast!'), 0); if (q > .3) Snd.fanfare(); else Snd.gut(2); Snd.buzz(40); g.d.jubel?.(g); }
  const merke = (e, wo) => { if (typeof Notiz !== 'undefined') Notiz.fehler(e, wo); else console.error(e); };
  // Das Spielfenster geht immer zu, auch wenn beim Aufräumen etwas schiefgeht. Sonst hilft nicht einmal das X.
  function aus() {
    cancelAnimationFrame(raf); clearTimeout(tz); $('gneu')?.remove(); if (!g) { box.hidden = true; return; } const w = g;
    try { w.d.ende?.(w); } catch (e) { merke(e, 'Spielende'); } g = null; box.hidden = true; gui.innerHTML = '';
    try { sc.remove(w.root); K.trash(w.root); Figur.leeren(); } catch (e) { merke(e, 'Aufräumen'); }
  }
  const pkt = e => { const r = host.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }; let an = null, anT = 0, anP = null;
  // Ein Finger liegt nur ruhig auf dem Bild (Daumen beim Halten): Dann zählt der neue Finger. In diesen Spielen ist Stillhalten gewollt, dort bleibt es beim ersten. Ebenso, wenn er gerade etwas festhält.
  const HALTEN = ['schwimmen', 'streicheln', 'sorge', 'malle', 'garten', 'haufen', 'auto', 'innen', 'gassi', 'windel', 'aufbau'], ruht = () => performance.now() - anT > 1200 && !g.hold && !(g.zug && g.id !== 'ball') && !g.zieh && !g.k?.halt && !HALTEN.includes(g.id) && !g.id.startsWith('wl-');
  const loslassen = () => { const p = g?.zuletzt; an = null; if (g && !g.aus && p) g.d.up?.(g, p); };
  host.addEventListener('pointerdown', e => { if (!g || g.aus) return; if (an !== null) { if (g.d.multi && !e.isPrimary) { g.d.down(g, pkt(e)); return; } /* erster Finger auf dem Glas: der alte ist sicher weg, sein Loslassen kam nur nie an */ if (e.isPrimary && e.pointerType === 'touch' || !g.d.multi && ruht()) loslassen(); else { if (g.d.multi) g.d.down(g, pkt(e)); return; } } an = e.pointerId; anT = performance.now(); anP = pkt(e); try { host.setPointerCapture(an); } catch {} const p = pkt(e); g.zuletzt = p; g.d.down?.(g, p); e.preventDefault(); });
  host.addEventListener('pointermove', e => { if (!g || g.aus || e.pointerId !== an) return; const p = pkt(e); if (anP && Math.hypot(p.x - anP.x, p.y - anP.y) > 12) { anT = performance.now(); anP = p; } g.d.move?.(g, p, g.zuletzt || p); g.zuletzt = p; });
  const los = e => { if (e.pointerId !== an) return; an = null; if (g && !g.aus) g.d.up?.(g, pkt(e)); }; host.addEventListener('pointerup', los); host.addEventListener('pointercancel', los);
  gui.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b && g && !g.aus) g.d.knopf?.(g, b.dataset.g, b); });
  addEventListener('keydown', e => { if (g && !g.aus && !e.repeat) g.d.taste?.(g, e.key); });
  // Taste losgelassen (oder Fenster gewechselt, dann ''): für Spiele, in denen man hält statt tippt
  addEventListener('keyup', e => { if (g && !g.aus) g.d.tasteLos?.(g, e.key); }); addEventListener('blur', () => { if (g && !g.aus) g.d.tasteLos?.(g, ''); });
  box.querySelector('.gkopf>div').addEventListener('click', () => { if (g && !g.aus && letzt) tipp(letzt); });
  // Das X verlässt das Spiel. Hat ein Spiel eine eigene Zwischenstation (Malle: Liedauswahl), sagt xweg(g) mit true: erst einmal dorthin.
  $('gweg').addEventListener('click', () => { try { if (g?.d.xweg?.(g)) return; } catch (e) { merke(e, 'X im Spiel'); } aus(); zurueck(); }); document.addEventListener('visibilitychange', () => { pau = document.hidden; prev = 0; });
  // Gemeinsame Kulissen
  const eb = (g, m, w, h, p, r = [0, 0, 0]) => { const q = new T.Mesh(new T.PlaneGeometry(w, h), m); q.position.set(...p); q.rotation.set(...r); q.receiveShadow = true; g.add(q); return q; };
  const rasen = (r, farbe, w = 60) => { if (farbe) return K.cy(r, M(farbe, { roughness: 1, art: 'gras' }), [w, w, 1, 48], [0, -.5, 0]); const b = new T.Mesh(new T.CircleGeometry(w, 48), Tx.rasen(w / 3.2, w / 3.2)); b.rotation.x = -Math.PI / 2; b.receiveShadow = true; r.add(b); return b; };
  function garten(r) { const q = new T.Group(); rasen(q); for (const [x, z, s] of [[-7, -7.6, 1.6], [7.5, -8, 1.8], [-12, -12, 2], [13, -13, 2.1], [1, -15, 2], [-3.4, -10, 1.7], [4.2, -11, 1.8], [-18, -9, 2], [19, -10, 2]]) K.tree(q, x, z, s); const W = M('#fbf7ee', { roughness: .6 }); for (let i = -17; i < 18; i++) { K.bx(q, W, [.46, 1.05, .08], [i * .62, .52, -5.6], undefined, .035); K.put(q, new T.ConeGeometry(.23, .17, 4), W, [i * .62, 1.12, -5.6], [0, .785, 0], [1.32, 1, .24]); } for (const y of [.3, .78]) K.bx(q, W, [21.5, .1, .06], [0, y, -5.68], undefined, .02); for (const [x, z, s, c] of [[-6.2, -4.7, .8, '#ef7a9a'], [5.9, -4.8, .9, '#ffd84a'], [-9.5, -3, 1, '#ffffff'], [9.6, -3, 1, '#ef5d60'], [.6, -5, .6, '#ffffff']]) K.busch(q, x, z, s, c); for (let i = 0; i < 34; i++) { const x = Math.sin(i * 7.1) * 7, z = -4.9 + Math.cos(i * 3.3) * .4, c = ['#ffd84a', '#ffffff', '#ef5d60', '#9b7ad6'][i % 4]; K.cy(q, '#4f9c40', [.014, .014, .34, 5], [x, .17, z]); for (let k = 0; k < 5; k++) K.sp(q, c, .055, [x + Math.cos(k * 1.257) * .06, .35, z + Math.sin(k * 1.257) * .06], [1, .5, 1]); K.sp(q, '#f4b63a', .04, [x, .38, z]); } r.add(K.bake(q)); r.add(Optik.wiese((x, z) => z < -3 || Math.abs(x) > 3.4, K.col('#8cc04f'), 2600, [-9, 9, -5.4, 5])); }
  function zimmer(r, o = {}) {
    const q = new T.Group(), W = o.w || 9, H = (o.h || 5) * 2.4, D = o.d || 8, V = 16, wa = o.wand || '#8fd0cb', hl = new T.Color(wa).getHSL({}).l, ma = (a, b) => Tx.tapete(wa, o.art || 'streifen')(a, b), weiss = M('#fbf7ee', { roughness: .5 });
    eb(q, o.boden === '#e9e2d4' ? Tx.tapete('#e9e0cf', 'kacheln', '#fff')(W / 2.4, (D + V) / 2.4) : Tx.dielen(o.boden || '#c99b5f')(W / 3, (D + V) / 3), W, D + V, [0, 0, V / 2], [-Math.PI / 2, 0, 0]); eb(q, ma(W / 2, H / 2), W, H, [0, H / 2, -D / 2 + .1]); for (const s of [-1, 1]) eb(q, ma((D + V) / 2, H / 2), D + V, H, [s * (W / 2 - .05), H / 2, V / 2], [0, -s * Math.PI / 2, 0]);
    K.bx(q, weiss, [W, .3, .1], [0, .15, -D / 2 + .13], undefined, .03); for (const s of [-1, 1]) K.bx(q, weiss, [.1, .3, D + V], [s * (W / 2 - .1), .15, V / 2], undefined, .03); const b = K.bake(q); b.traverse(m => { m.castShadow = false; }); r.add(b);
  }
  return { neu: (id, d) => { SP[id] = d; }, waerme, start, ende, aus, wort, ort, ebene, wand, triff, stand, tipp, ziel, zielpunkt, ZF, garten, zimmer, rasen, v3, gui, get fx() { return fx; }, get sc() { return sc; }, get cam() { return cam; }, get host() { return host; }, get g() { return g; }, dbg: (dt, n = 1) => { for (let i = 0; i < n && g; i++) { g.t += dt; g.d.step(g, dt); } } };
})();
