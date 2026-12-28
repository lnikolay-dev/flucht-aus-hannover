// Das Videobild beim Telefonieren: Gegenüber bildfüllend, eigenes Bild unten rechts, Untertitel, Gesprächszeit.
// Den Ablauf der Gespräche (Sätze, Knöpfe, Aufträge) macht lars.js. Hier geht es nur ums Aussehen.
// Die Kamera des Geräts bleibt immer aus: Das eigene Bild ist die Spielfigur (Johanna oder Paulina).
// Fotos im Hintergrund (anruf-bilder/): Ausschnitte aus „Alps Field" (Andreas Mischok) und „Lythwood Lounge" (Greg Zaal),
// beide von Poly Haven, Lizenz CC0 (frei nutzbar). Es sind Kulissen, keine echten Orte aus der Familie.
const AnrufBild = (() => {
  const T = THREE, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), weich = x => { x = klemm(x, 0, 1); return x * x * (3 - 2 * x); }, impuls = (s, d) => s <= 0 || s >= d ? 0 : Math.sin(Math.PI * s / d) ** 2;
  // ---------- Fotos ----------
  // Laden erst beim ersten Klingeln oder in Ruhe im Hintergrund. Klappt es nicht, kommt die gemalte Kulisse.
  const DATEI = { lars: 'alpen', dagmar: 'stube-oma', ulrich: 'stube-opa' }, fotos = {}, GRAD = Math.PI / 180;
  function foto(wer) {
    const n = DATEI[wer] || 'stube-oma'; if (fotos[n] && fotos[n].ok >= 0) return fotos[n]; const e = fotos[n] = { ok: 0, img: new Image() };
    e.img.decoding = 'async'; e.img.onload = () => { const f = () => { e.ok = 1; }; e.img.decode ? e.img.decode().then(f, f) : f(); }; e.img.onerror = () => { e.ok = -1; }; e.img.src = `anruf-bilder/${n}.jpg`; return e;
  }
  // Das Foto ist ein Stück Rundblick (96° breit, 25° nach oben, 35° nach unten) und liegt darum auf einem Stück Kugel. So verzieht sich nichts.
  function fern(g) {
    const e = foto(g.wer), t = e.tex ||= new T.Texture(e.img); t.encoding = T.sRGBEncoding; t.generateMipmaps = false; t.minFilter = T.LinearFilter; t.needsUpdate = true;
    const ge = new T.SphereGeometry(60, 40, 24, (270 - 48) * GRAD, 96 * GRAD, 65 * GRAD, 60.1 * GRAD); ge.userData.own = true;
    const m = new T.Mesh(ge, g.fernM = new T.MeshBasicMaterial({ map: t, side: T.DoubleSide, fog: false, toneMapped: false })); m.scale.x = -1; m.frustumCulled = false; m.renderOrder = -5; m.castShadow = m.receiveShadow = false;
    g.root.add(m); g.fern = m; g.fernT = t;
  }
  // Licht wie auf dem Bergfoto: Sonne von schräg oben links, kühler Himmel, grünlicher Widerschein vom Gras. Danach kommt alles zurück wie vorher.
  function sonne(g) {
    const L = Spiel.sc.children.filter(o => o.isLight), h = L.find(o => o.isHemisphereLight), d = L.find(o => o.isDirectionalLight && o.castShadow), k = L.find(o => o.isDirectionalLight && !o.castShadow); if (!h || !d || !k) return;
    const alt = [h, d, k].map(o => [o, o.intensity, o.color.clone(), o.position.clone()]), gr = h.groundColor.clone(), ex = World.r.toneMappingExposure, f = (o, i, c) => { o.intensity = i; o.color.copy(K.col(c)); };
    f(h, .5, '#d5e6ff'); h.groundColor.copy(K.col('#9aa37c')); f(d, 1.7, '#fff2dd'); d.position.set(-18, 22, 11); f(k, .8, '#e8f1ff'); World.r.toneMappingExposure = .85;
    g.lichtZ = () => { for (const [o, i, c, p] of alt) { o.intensity = i; o.color.copy(c); o.position.copy(p); } h.groundColor.copy(gr); World.r.toneMappingExposure = ex; g.lichtZ = null; };
  }
  // ---------- Kopf finden ----------
  // Nur aus den Maßen der Figur, damit jede Figur passt (auch eine neue): Mitte des Kopfs und halbe Kopfhöhe
  function kopf(f) {
    const u = f.userData; f.updateMatrixWorld(true); const p = V(), oben = f.position.y + u.hoehe;
    if (u.augenmitte?.getWorldPosition) u.augenmitte.getWorldPosition(p); else if (u.kopfMitte) u.kopf.localToWorld(p.copy(u.kopfMitte)); else p.set(f.position.x, oben - .2 * u.hoehe / 2.2, 0);
    if (!(p.y < oben - .08 && p.y > oben - .5)) p.y = oben - .2; return { y: p.y, halb: klemm(oben - p.y, .165, .205) };
  }
  // ---------- Ausschnitt ----------
  const quer = (b, h) => b > h && h <= 560, breit = (b, h) => h > 560 && b >= h * 1.2;
  function blick(g) {
    const b = Spiel.host.clientWidth, h = Math.max(1, Spiel.host.clientHeight), K = g.kopfM ||= kopf(g.fig), s = K.halb; let links = 0, oben, unten;
    if (g.nebenan) { const fr = klemm(g.nebenan / b, .3, .8); links = (1 - fr) / 2; oben = quer(b, h) ? Math.max(.15, (g.kopfzeile || 0) / h + (g.wer === 'lars' ? 0 : .045)) : Math.min(.2, 90 / h); unten = Math.max(quer(b, h) ? .2 : .3, g.kb0 ? g.untenW + .02 : 0); return { von: [0, .02, 1], auf: [0, K.y - s * .28, 0], w: s * 3.1 / fr, h: s * 2.75, oben, unten, links }; }
    // Hochkant: Das Gesicht sitzt immer in der freien Fläche zwischen Kopfzeile und Untertitel
    oben = Math.min(.2, (g.kopfzeile || 62) / h + .015); unten = klemm((g.untenW ?? .42) + .07, .39, .72); return { von: [0, .02, 1], auf: [0, K.y - s * .22, 0], w: s * 2.75, h: s * 2.6, oben, unten, links };
  }
  // Wie in der Hand gehalten: kleine, langsame Bewegung. Aus bei „Bewegung reduzieren".
  function wackeln(g) {
    const c = Spiel.cam; if (g.fern) g.fern.position.copy(c.position); if (still) return; const t = g.t, d = Math.max(1, c.position.z), x = .026 * Math.sin(.93 * t) + .01 * Math.sin(2.31 * t), y = .014 * Math.sin(1.34 * t) + .005 * Math.sin(2.65 * t);
    c.position.x += x; c.position.y += y; c.position.z -= .05 * (g.vorne || 0) + .012 * Math.sin(1.7 * t); c.rotateY(.8 * x / d + .003 * Math.sin(t * .61)); c.rotateX(-.8 * y / d); c.rotateZ(.006 * Math.sin(t * .79)); c.updateMatrixWorld();
  }
  // ---------- Eigenes Bild ----------
  let blitM; const osc = new T.Scene(), ocam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.Mesh(new T.PlaneGeometry(2, 2)); quad.frustumCulled = false; osc.add(quad);
  const RTO = { minFilter: T.LinearFilter, magFilter: T.LinearFilter, format: T.RGBAFormat, stencilBuffer: false };
  function rt(w, h, glatt) { const R = glatt && World.r.capabilities.isWebGL2 ? T.WebGLMultisampleRenderTarget : T.WebGLRenderTarget, t = new R(w, h, RTO); t.texture.encoding = T.sRGBEncoding; t.texture.generateMipmaps = false; return t; }
  function zeichne(sz, cam, ziel) { const r = World.r, ex = r.toneMappingExposure, a = r.shadowMap.autoUpdate, n = r.shadowMap.needsUpdate, cc = r.autoClear; r.shadowMap.autoUpdate = r.shadowMap.needsUpdate = false; r.autoClear = true; r.toneMappingExposure = .92; r.setRenderTarget(ziel); r.render(sz, cam); r.toneMappingExposure = ex; r.setRenderTarget(null); r.autoClear = cc; r.shadowMap.autoUpdate = a; r.shadowMap.needsUpdate = n; }
  function lichter(sz, k = 1) { // k: für das Kind etwas weicher und wärmer, sonst wird die Stirn fast weiß
    sz.environment = Spiel.sc.environment; const a = new T.HemisphereLight(0xe8f1ff, 0xd2a88a, .62 * k), b = new T.DirectionalLight(k < 1 ? 0xffe2c4 : 0xfff0de, 1.15 * k), c = new T.DirectionalLight(0xffdbac, .55); b.position.set(-1.6, 2.6, 4); c.position.set(1.8, 2.2, -2.6); sz.add(a, b, c); }
  // Zimmer hinter dem Kind: aus den Möbeln des Spiels gebaut, einmal klein fotografiert. So ist es weich wie bei einer echten Frontkamera und kostet danach fast nichts.
  function zimmerbild(wer, ziel) {
    const s = new T.Scene(), q = new T.Group(), j = wer === 'johanna', c = new T.PerspectiveCamera(40, .75, .1, 40); lichter(s); s.background = new T.Color(j ? '#cfe6ea' : '#f7dccb');
    try { Spiel.zimmer(q, { wand: j ? '#9fcfd2' : '#f3b9a4', boden: '#c99b5f', w: 7, d: 5, h: 2.6, art: j ? 'streifen' : 'punkte' }); const m = new T.Group(); Haus.deko.fenster(m, [j ? 1.05 : -1.1, 2.15, -2.36], 1.15, j ? '#ffffff' : '#ffd84a'); Haus.deko.bild(m, [j ? -1 : 1, 2.35, -2.36], 1.35, (a, w, h) => { a.fillStyle = j ? '#fff3c4' : '#c9ecff'; a.fillRect(0, 0, w, h); a.fillStyle = j ? '#ff8fb8' : '#ff9a3c'; a.beginPath(); a.arc(w * .5, h * .5, h * .27, 0, 7); a.fill(); }); Haus.deko.topf(m, [j ? -1.5 : 1.6, 0, -1.8], 3.4, '#f5f0e4'); q.add(K.bake(m)); } catch (e) { console.warn('Zimmer', e); }
    s.add(q); c.position.set(0, 1.75, 2.4); c.lookAt(0, 1.85, -2.4); zeichne(s, c, ziel); K.trash(q);
  }
  const zimmer = {};
  function selbstStart(g) {
    const s = g.ich = { sz: new T.Scene(), nr: 0 }; lichter(s.sz, .72); s.wand = zimmer[S.wer]; if (!s.wand) zimmerbild(S.wer, s.wand = zimmer[S.wer] = rt(66, 88, 1)); // winzig, bleibt für den nächsten Anruf
    s.fig = Fig.mensch(S.wer, { fein: 1, rucksack: 0, tasche: 0 }); s.fig.traverse(o => { o.castShadow = o.receiveShadow = false; }); for (const a of [2, 3, 1, 0]) s.fig.userData.mimik(a); s.sz.add(s.fig); s.k = kopf(s.fig);
    s.pl = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: s.wand.texture, toneMapped: false, fog: false })); s.pl.geometry.userData.own = true; const y = s.k.y, d = 1.9 * .7; s.pl.position.set(0, y - .04, -1.5); const hh = 2 * Math.tan(16 * GRAD) * (d + 1.5) * 1.12; s.pl.scale.set(hh * .75, hh, 1); s.sz.add(s.pl);
    s.cam = new T.PerspectiveCamera(32, .75, .1, 12); s.d = 1.9;
    // Bildgröße fest für die große Ansicht: beim Vergrößern muss nichts neu angelegt werden
    const px = World.r.getPixelRatio(), w = Math.round(klemm(120 * px, 120, 240)); s.bild = rt(w, Math.round(w / .75), 1);
    blitM ||= new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { t: { value: null }, g: { value: new T.Vector2() }, r: { value: 12 }, a: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: 'varying vec2 u;uniform sampler2D t;uniform vec2 g;uniform float r,a;void main(){vec2 p=abs(u-.5)*g-(g*.5-r);float d=length(max(p,0.))-r;gl_FragColor=vec4(texture2D(t,u).rgb,(1.-smoothstep(-1.,.4,d))*a);}' });
  }
  // Hört zu, blinzelt, nickt, lächelt mit. Beim Antworten bewegt sich kurz der Mund.
  function selbstLeben(g) {
    const s = g.ich, u = s.fig.userData, t = g.t, spricht = t < (g.ichBis || 0), seit = t - (g.satzAb ?? -9), lustig = t - (g.lustig ?? -9) - .35, lacht = impuls(lustig, 2.4), froh = !spricht && (lustig > 0 && lustig < 2.1 || g.ab && t - g.beginn < 1.6 || g.weg);
    u.mund = spricht ? (Math.sin(t * 17) + Math.sin(t * 10.3) * .8 > .05 ? 3 : 0) : froh ? 2 : null; u.pose('', t * .9); const k = u.kopf.rotation, r = still ? 0 : 1, lesen = r * impuls(t - (g.leseAb ?? -9) - .15, 1.3) * (spricht ? 0 : 1);
    // einmal kurz nicken, wenn der andere einen Satz sagt, und beim Lesen der Antworten nach unten schauen
    k.x = .02 + r * (.1 * impuls(seit - .75, .55) + .07 * impuls(seit - 1.45, .5) + .02 * Math.sin(t * 1.3) + (spricht ? .035 * Math.sin((t - g.ichAb) * 7) : 0) - lacht * .06) + .13 * lesen; k.y = -.05 + r * .05 * Math.sin(t * .71); k.z = r * (.03 * Math.sin(t * .53) + lacht * .05 * Math.sin(lustig * 9));
    const c = s.cam, y = s.k.y - s.k.halb * .22, x = r * .012 * Math.sin(t * .83), h = r * .008 * Math.sin(t * 1.17); c.position.set(x, y + .05 + h, s.d * s.k.halb / .185 * .66); c.lookAt(x * .4, y + h * .4, 0); c.rotateZ(r * .008 * Math.sin(t * .67));
  }
  // Nach dem großen Bild: eigenes Bild nur jedes zweite Mal neu zeichnen, auf langsamen Handys jedes dritte (reicht völlig), dann mit runden Ecken an seine Stelle setzen
  function danach(g) {
    const s = g.ich, e = g.selbst; if (!s || !e || g.aus || !g.ab) return; const r = World.r, b = e.getBoundingClientRect(), a = r.domElement.getBoundingClientRect(); if (b.width < 8 || e.classList.contains('weg')) return;
    if (s.nr++ % (Optik.tier > 1 ? 2 : 3) === 0) { selbstLeben(g); zeichne(s.sz, s.cam, s.bild); }
    const px = r.getPixelRatio(), cc = r.autoClear, vp = s.vp ||= new T.Vector4(); r.getViewport(vp); blitM.uniforms.t.value = s.bild.texture; blitM.uniforms.g.value.set(b.width * px, b.height * px); blitM.uniforms.r.value = 14 * px; blitM.uniforms.a.value = weich((g.t - g.beginn) / .4); quad.material = blitM;
    r.autoClear = false; r.setRenderTarget(null); r.setViewport(b.left - a.left, a.bottom - b.bottom, b.width, b.height); r.render(osc, ocam); r.setViewport(vp); r.autoClear = cc;
  }
  // ---------- Bedienung ----------
  const HOERER = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M1 12.300Q12 3 23 12.300V15Q23 16.300 21.800 16L17.300 14.600Q16.300 14.300 16.300 13.200V11.200Q12 9.900 7.700 11.200V13.200Q7.700 14.300 6.700 14.600L2.200 16Q1 16.300 1 15Z"/></svg>';
  const uhrzeit = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  function start(g, an) {
    foto(g.wer); const G = Spiel.gui; g.tel = G.querySelector('.tel');
    const l = document.createElement('div'); l.className = 'vleiste'; l.innerHTML = `<button class="vorl" data-g="ton"></button><button class="vverlauf" data-g="verlauf" aria-expanded="false">Verlauf</button><button class="selbst" data-g="selbst" aria-pressed="false" aria-label="Dein Bild vergrößern"><span>${S.name}</span></button>`; G.append(l); g.leiste = l; g.selbst = l.querySelector('.selbst'); g.vb = l.querySelector('.vorl');
    const v = document.createElement('div'); v.className = 'vverb'; v.setAttribute('role', 'status'); v.innerHTML = `${Fig.bild(g.wer)}<b>${FAMILIE[g.wer].name}</b><span>${an ? 'Video verbindet …' : 'Es klingelt …'}</span>`; if (DATEI[g.wer]) v.style.setProperty('--vb', `url(anruf-bilder/${DATEI[g.wer]}.jpg)`); G.append(v); g.verb = v; g.klingelt = !an;
    const u = document.createElement('span'); u.className = 'rufzeit'; u.textContent = 'Verbinden …'; $('gname').after(u); g.uhr = u; const w = $('gweg'); g.wegAlt = [w.innerHTML, w.getAttribute('aria-label')]; w.innerHTML = HOERER; w.setAttribute('aria-label', 'Auflegen');
    g.kbd = () => { const x = window.visualViewport; if (x) tastatur(g, Math.max(0, innerHeight - x.height - x.offsetTop)); }; for (const e of ['resize', 'scroll']) window.visualViewport?.addEventListener(e, g.kbd);
    messen(g); g.untenW = g.untenZ; selbstStart(g);
  }
  // Bildschirmtastatur (Freitext): Eingabe, Untertitel und Bild rücken darüber
  function tastatur(g, k) { k = k > 90 ? Math.round(k) : 0; if (g.kb0 === k) return; g.kb0 = k; Spiel.gui.style.setProperty('--tast', k + 'px'); $('game').classList.toggle('tastatur', !!k); messen(g, 1); }
  // Verbindungsaufbau: kurz „Video verbindet", dabei lädt das Foto (höchstens 2,5 s, sonst gemalte Kulisse). true = Gespräch kann beginnen
  function verbinden(g) {
    if (g.klingelt) { if (g.t < 2) return false; g.klingelt = 0; g.verbAb = g.t; g.verb.classList.add('dran'); g.verb.querySelector('span').textContent = 'Video verbindet …'; } const s = g.t - (g.verbAb || 0), f = foto(g.wer);
    if (s < .8 || !f.ok && s < 2.5) return false; return true;
  }
  function verbunden(g) { g.beginn = g.t; Spiel.sc.userData.aoTon = g.wer === 'lars' ? [.4, .37, .34] : [.52, .46, .42]; /* von Nahem natürliche statt lila Schatten */ const v = g.verb; v.classList.add('aus'); setTimeout(() => v.remove(), 450); g.leiste.classList.add('an'); g.kopfM = null; }
  const fotoDa = g => foto(g.wer).ok === 1;
  // ---------- Platz ----------
  // Wie hoch wird der Bereich mit Untertitel und Knöpfen? Danach richten sich eigenes Bild und Kamera. Gemessen wird nur, wenn sich etwas ändert.
  // Während einer Antwort (Knöpfe noch nicht da) bleibt der Platz für die kommenden Knöpfe schon frei. So hüpft nichts.
  function vormessen(g, l, html) { if (!l) { g.knH = Math.min(g.menH || 210, Spiel.host.clientHeight * .36); return; } const d = document.createElement('div'); d.className = 'tknopf mess'; d.innerHTML = html(l).replace(/data-g=/g, 'data-m='); g.tel.append(d); g.knH = d.offsetHeight; d.remove(); }
  function messen(g, senken) {
    const b = Spiel.host.clientWidth, h = Spiel.host.clientHeight; if (!b || !h || !g.tel) return; g.mass = b + 'x' + h; const nb = quer(b, h) || breit(b, h), tast = g.kb0 || 0; $('game').classList.toggle('neben', nb);
    const kopfz = $('gweg').parentElement.getBoundingClientRect(), host = Spiel.host.getBoundingClientRect(); g.kopfzeile = kopfz.bottom - host.top; g.nebenan = nb ? g.tel.getBoundingClientRect().left - host.left : 0;
    const cap = g.ch.querySelector('.satz'), kn = g.kb.childElementCount ? g.kb.offsetHeight : g.knH || 0; let need = (cap ? g.ch.scrollHeight : 60) + kn + tast; const max = h - g.kopfzeile - (tast ? 70 : Math.min(190, h * .3)); need = Math.min(need, max);
    if (senken || !(g.hochH >= need)) g.hochH = need; if (senken && g.kb.childElementCount > 3) g.menH = g.kb.offsetHeight; const st = Spiel.gui.style; st.setProperty('--hoch', (nb ? 0 : g.hochH) + 'px'); st.setProperty('--frei', (nb ? h - g.kopfzeile : h - g.hochH - g.kopfzeile) + 'px'); g.untenZ = nb ? tast / h : g.hochH / h + .02;
    g.selbst.classList.toggle('weg', !nb && h - g.hochH - g.kopfzeile < 110 || nb && tast > 0);
  }
  function schritt(g, dt) {
    if (g.mass !== Spiel.host.clientWidth + 'x' + Spiel.host.clientHeight) messen(g, 1); g.untenW += (g.untenZ - g.untenW) * (still ? 1 : 1 - Math.exp(-dt * 6)); g.vorne = (g.vorne || 0) + ((g.t < (g.ichBis || 0) ? 1 : 0) - (g.vorne || 0)) * (1 - Math.exp(-dt * 3.5));
    if (g.ab) { const z = uhrzeit(g.t - g.beginn); if (g.uhr.textContent !== z) { g.uhr.textContent = z; g.uhr.classList.add('an'); } } if (g.grossBis && g.t > g.grossBis) gross(g); /* wird von selbst wieder klein */ wackeln(g);
  }
  function verlauf(g, an) { const v = g.leiste.querySelector('.vverlauf'), o = $('game').classList.toggle('verlauf', an); v.setAttribute('aria-expanded', o); v.textContent = o ? 'Zurück' : 'Verlauf'; if (o) g.ch.scrollTop = 1e6; else { g.ch.scrollTop = 0; messen(g, 1); } }
  function gross(g) { const e = g.selbst, o = e.classList.toggle('nah'); e.setAttribute('aria-pressed', o); e.setAttribute('aria-label', `Dein Bild ${o ? 'verkleinern' : 'vergrößern'}`); g.grossBis = o ? g.t + 8 : 0; }
  const knochen = f => f?.traverse(o => { o.skeleton?.boneTexture?.dispose(); if (o.skeleton) o.skeleton.boneTexture = null; });
  function ende(g) {
    g.lichtZ?.();
    for (const e of ['resize', 'scroll']) window.visualViewport?.removeEventListener(e, g.kbd); $('game').classList.remove('neben', 'verlauf', 'tastatur'); for (const k of ['--hoch', '--frei', '--tast']) Spiel.gui.style.removeProperty(k);
    g.uhr?.remove(); if (g.wegAlt) { const w = $('gweg'); w.innerHTML = g.wegAlt[0]; w.setAttribute('aria-label', g.wegAlt[1]); } g.fernM?.dispose(); g.fernT?.dispose(); delete Spiel.sc.userData.dof; delete Spiel.sc.userData.aoTon;
    const s = g.ich; if (s) { s.bild.dispose(); s.pl.material.dispose(); K.trash(s.sz); knochen(s.fig); knochen(g.fig); blitM.uniforms.t.value = null; g.ich = null; }
  }
  // Im Hintergrund vorladen, wenn eine Weile nichts los ist
  const vor = () => setTimeout(() => { if (document.hidden || Spiel.g) return vor(); foto('lars'); }, 25000); addEventListener('load', vor);
  return { start, verbinden, verbunden, fern, sonne, fotoDa, foto, blick, schritt, danach, messen, vormessen, verlauf, gross, ende, tastatur, kopf, impuls };
})();
