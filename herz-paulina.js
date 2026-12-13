// Paulinas Herz-Spiele: Der kleine Wutdrache (wutdrache), Das Gefühlswetter (gefuehlswetter), Die zweite Chance (zweitechance).
// Keine Punkte, keine Strafen, alles freiwillig. Spielstände liegen in Herz.daten(<id>); was Paulina beim Gefühlswetter erzählt, liegt nur auf diesem Gerät in Herz.privat.
const HerzPaulina = (() => {
  const { T, M, bx, cy, sp, cp, to } = K, PI = Math.PI, v3 = (x, y, z) => new T.Vector3(x, y, z);
  const kn = (x, t, k = 'hell') => `<button class="knopf ${k}" data-g="${x}">${t}</button>`;
  const nm = () => esc(S.name || 'du');
  const zeig = h => { Spiel.gui.innerHTML = h; return Spiel.gui.firstElementChild; };
  const eigenM = (c, o = {}) => new T.MeshStandardMaterial({ color: K.col(c), roughness: .55, ...o });
  const quer = () => Spiel.host.clientWidth > Spiel.host.clientHeight * 1.15;
  const sagt = (bild, text) => `<div class="sagt hp-sagt"><img class="pf" alt="" src="${bild}"><p>${text}</p></div>`;
  // Kamera: Hochformat lässt unten Platz für das Pult (gemessen), Querformat rechts
  const sicht = (g, auf, w, h, von = [0, .3, 1]) => quer() ? { von, auf: [auf[0] + w * .52, auf[1], auf[2]], w: w * 2.15, h, oben: .15, unten: .03 } : { von, auf, w, h, oben: .13, unten: g.ut ?? .4 };
  function pultMass(g, dt) { const p = Spiel.gui.querySelector('.hp-pult'), H = Spiel.host.clientHeight || 1, z = quer() ? .03 : klemm(p ? (p.offsetHeight + 26) / H : .06, .06, .66); g.ut = g.ut === undefined ? z : g.ut + (z - g.ut) * Math.min(1, dt * 5); }
  // Kleiner Zeitplan für Abläufe
  const spaeter = (g, s, f) => (g.plan ||= []).push([g.t + s, f]);
  function planen(g) { if (!g.plan || !g.plan.length) return; const f = g.plan.filter(p => p[0] <= g.t); g.plan = g.plan.filter(p => p[0] > g.t); for (const p of f) if (Spiel.g === g && !g.aus) p[1](); }
  // Vielfalt: erst kommt alles Ungesehene gemischt dran, dann beginnt eine neue Runde. Die zuletzt gezeigten kommen
  // am Anfang der neuen Runde nicht gleich wieder (Abstand bis 3). Gemerkt je Spielerin in Herz.daten(id)[schl].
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
  const zieh = (id, schl, liste) => { const [i] = reihum(id, liste, 1, schl); gesehen(id, i, schl); return liste[i]; };
  const zuehe = (id, schl, liste, n) => { const l = reihum(id, liste, n, schl); for (const i of l) gesehen(id, i, schl); return l; };
  // Sprechblasen, die an einer Figur hängen
  function blase(g, obj, text, dauer = 3, h = 1.5) { (g.blasen ||= []).filter(b => b.obj === obj).forEach(b => { b.e.remove(); b.weg = 1; }); const e = document.createElement('div'); e.className = 'hp-blase'; e.textContent = text; $('gworte').append(e); g.blasen.push({ e, obj, bis: g.t + dauer, h }); blasenStep(g); }
  function blasenStep(g) { const W = Spiel.host.clientWidth; for (const b of g.blasen || []) { if (g.t > b.bis) { b.e.remove(); b.weg = 1; continue; } const v = b.obj.getWorldPosition(v3(0, 0, 0)); v.y += b.h; const [x, y] = Spiel.ort(v), w = b.e.offsetWidth / 2 + 8; b.e.style.left = klemm(x, w, W - w) + 'px'; b.e.style.top = Math.max(b.e.offsetHeight + 70, y) + 'px'; } g.blasen = (g.blasen || []).filter(b => !b.weg); }
  const blasenWeg = g => { for (const b of g.blasen || []) b.e.remove(); g.blasen = []; };
  // Weicher runder Fleck: Farbe überall weiß, nur Alpha verläuft (Safari liefert sonst bunte Pixel am Rand)
  let _weich; const weich = () => { if (_weich) return _weich; const N = 64, D = new Uint8Array(N * N * 4); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const d = Math.hypot(x - N / 2 + .5, y - N / 2 + .5) / (N / 2), a = d >= 1 ? 0 : d < .4 ? 1 - d * 1 : .6 * Math.pow((1 - d) / .6, 1.6), i = (y * N + x) * 4; D[i] = D[i + 1] = D[i + 2] = 255; D[i + 3] = Math.round(klemm(a, 0, 1) * 255); } const t = new T.DataTexture(D, N, N, T.RGBAFormat); t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return _weich = t; };
  // Bildschirmnähe: was liegt dem Finger am nächsten?
  function naechstes(p, liste, pos = o => o.getWorldPosition(v3(0, 0, 0)), max = 1e9) { let best = null, bd = max; for (const o of liste) { const [x, y] = Spiel.ort(pos(o)), d = Math.hypot(x - p.x, y - p.y); if (d < bd) { bd = d; best = o; } } return best; }
  function bodenNormal(f, hoehe) { const b = new T.Box3().setFromObject(f), h = b.max.y - b.min.y; if (h > .05) f.scale.multiplyScalar(hoehe / h); return f; }

  // ================= Der kleine Feuerdrache: eigene Spielfigur für „Der kleine Wutdrache“ (der Begleiter ist Tyson, der gehört nicht in dieses Spiel) =================
  function ersatzDrache() {
    const f = new T.Group(), inn = new T.Group(), RUHIG = K.col('#ff9450'), WUT = K.col('#d8312b'); f.add(inn);
    const haut = eigenM('#ff9450', { roughness: .45 }), fl = eigenM('#ffc25c', { roughness: .6, side: T.DoubleSide }), bauch = M('#ffe4b0', { roughness: .65 }), hell = M('#fff3d8', { roughness: .35 }), sta = M('#ffcf6e', { roughness: .4 }), dk = M('#2a1712', { roughness: .12 }), rosa = M('#ff8fa8', { roughness: .85 }), weiss = M('#ffffff', { roughness: .18 }), glanz = M('#ffffff', { e: '#ffffff' });
    const P = (g, x, y, z) => { const q = new T.Group(); q.position.set(x, y, z); g.add(q); return q; };
    sp(inn, haut, .42, [0, .56, 0], [1, 1.08, .95]); sp(inn, bauch, .34, [0, .52, .16], [.86, 1, .78]);
    for (const [y, z, r] of [[.8, -.36, -1.05], [.57, -.43, -1.6], [.33, -.37, -2.15]]) cy(inn, sta, [.001, .075, .2, 10], [0, y, z], [r, 0, 0]);
    const kopf = P(inn, 0, 1.08, .04);
    sp(kopf, haut, .36, [0, 0, 0], [1.08, .95, 1]); sp(kopf, haut, .21, [0, -.1, .27], [1.18, .8, 1]); sp(kopf, bauch, .15, [0, -.19, .31], [1.1, .45, .9]);
    for (const s of [-1, 1]) { sp(kopf, dk, .024, [s * .065, -.06, .475]); cy(kopf, hell, [.001, .065, .22, 10], [s * .17, .31, -.07], [-.35, 0, -s * .38]); sp(kopf, rosa, .06, [s * .26, -.08, .25], [1, .6, .4]); sp(kopf, haut, .09, [s * .35, .04, -.06], [.45, 1, .9], [0, 0, s * -.5]); }
    for (const [y, z, r] of [[.22, -.3, -.8], [.0, -.38, -1.45]]) cy(kopf, sta, [.001, .06, .16, 10], [0, y, z], [r, 0, 0]);
    const augen = [-1, 1].map(s => { const a = P(kopf, s * .15, .07, .3); a.rotation.y = s * .25; sp(a, weiss, .1, [0, 0, 0], [1, 1.12, .72]); const pu = P(a, 0, -.005, .05); sp(pu, dk, .064, [0, 0, 0], [1, 1.12, .7]); sp(pu, glanz, .02, [.022, .035, .045]); a.userData.pu = pu; return a; });
    const brauen = [-1, 1].map(s => { const b = P(kopf, s * .15, .21, .3); bx(b, M('#9b3518'), [.12, .032, .04], [0, 0, 0], undefined, .014); return b; });
    const mund = P(kopf, 0, -.2, .455), lach = new T.Group(); to(lach, dk, [.06, .014, PI], [0, 0, 0], [0, 0, PI]); mund.add(lach); const auf = sp(mund, M('#8a2630'), .05, [0, -.02, -.012], [1.2, .8, .5]); auf.visible = false;
    const fluegel = [-1, 1].map(s => { const w = P(inn, s * .2, .84, -.28); const m = K.ex(w, fl, [[0, 0], [.32, .26], [.5, .2], [.46, .06], [.58, -.04], [.42, -.08], [.4, -.2], [.18, -.12]], .025, .01, [0, 0, 0]); m.scale.x = s; return w; });
    const arme = [-1, 1].map(s => { const a = P(inn, s * .33, .7, .12); cp(a, haut, [.07, .14], [0, -.1, 0]); sp(a, bauch, .07, [0, -.2, .01]); return a; });
    const beine = [-1, 1].map(s => { const b = P(inn, s * .19, .2, .05); cp(b, haut, [.1, .06], [0, -.04, 0]); sp(b, haut, .11, [0, -.12, .07], [1, .55, 1.3]); for (const k of [-1, 0, 1]) sp(b, hell, .028, [k * .05, -.12, .2]); return b; });
    const schw = []; let pa = P(inn, 0, .3, -.34); for (let i = 0; i < 6; i++) { sp(pa, haut, .12 - i * .016, [0, 0, 0]); schw.push(pa); pa = P(pa, 0, .025 + i * .012, -.13 + i * .008); } cy(pa, sta, [.001, .1, .18, 4], [0, .05, 0], [0, 0, 0]);
    const flamme = P(kopf, 0, -.07, .5), fm = new T.MeshBasicMaterial({ color: K.col('#ff6a1a'), transparent: true, opacity: .9, toneMapped: false, depthWrite: false, blending: T.AdditiveBlending }), fm2 = fm.clone(); fm2.color = K.col('#ffe066');
    for (const s of [-1, 1]) { const q = new T.Mesh(new T.ConeGeometry(.045, .26, 10), fm); q.rotation.x = PI / 2; q.position.set(s * .065, 0, .12); flamme.add(q); const r = new T.Mesh(new T.ConeGeometry(.025, .16, 8), fm2); r.rotation.x = PI / 2; r.position.set(s * .065, 0, .09); flamme.add(r); }
    const rauch = [...Array(18)].map(() => { const m = new T.Mesh(new T.SphereGeometry(.07, 10, 8), new T.MeshStandardMaterial({ color: K.col('#8e8a96'), roughness: 1, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; m.castShadow = false; f.add(m); return { m, a: 0, v: v3(0, 0, 0) }; });
    let w = 0, tA = 0, nx = 0, ri = 0; const hv = v3(0, 0, 0);
    f.userData.wut = k => { w = klemm(k, 0, 1); haut.color.copy(RUHIG).lerp(WUT, w); };
    f.userData.pose = (art, t) => {
      const jetzt = performance.now() / 1000, dt = tA ? Math.min(.1, jetzt - tA) : .016; tA = jetzt;
      let sprung = 0, kx = 0, kz = 0, ax = [0, 0], az = [.3, .3], flap = Math.sin(t * 3) * .1, augY = 1, br = w > .6 ? 1 : 0, frown = w > .55 ? 1 : 0, sw = Math.sin(t * 1.7) * .25, liegen = 0, atem = 1 + Math.sin(t * 2.2) * .015, puY = 0, offen = 0, lauf = 0;
      if (art === 'wuetend') { sprung = Math.abs(Math.sin(t * 7)) * .045; ax = [-.5 + Math.sin(t * 15) * .18, -.5 - Math.sin(t * 15) * .18]; az = [.95, .95]; br = 1; frown = 1; sw = Math.sin(t * 7) * .55; kz = Math.sin(t * 10) * .05; flap = Math.sin(t * 10) * .3; }
      else if (art === 'traurig') { kx = .3; az = [.1, .1]; ax = [.12, .12]; br = -1; frown = 1; flap = -.35; sw = Math.sin(t * .8) * .08; puY = -.025; }
      else if (art === 'ruhig') { atem = 1 + Math.sin(t * 1.2) * .045; augY = .22; az = [.22, .22]; ax = [-.6, -.6]; sw = Math.sin(t * .9) * .12; flap = Math.sin(t * .9) * .05; kx = .06; frown = 0; br = 0; }
      else if (art === 'jubel') { sprung = Math.abs(Math.sin(t * 5.5)) * .2; az = [2.55 + Math.sin(t * 11) * .2, 2.55 - Math.sin(t * 11) * .2]; offen = 1; frown = 0; br = 0; flap = Math.sin(t * 14) * .5; sw = Math.sin(t * 8) * .45; }
      else if (art === 'schlafen') { liegen = 1; augY = .07; atem = 1 + Math.sin(t * .9) * .045; sw = 0; flap = -.3; frown = 0; br = 0; az = [.15, .15]; }
      else if (art === 'nachdenken') { kz = .17; ax = [0, -2.1]; az = [.3, -.35]; puY = .03; sw = Math.sin(t * .8) * .1; }
      else if (art === 'laufen') { sprung = Math.abs(Math.sin(t * 9)) * .06; ax = [Math.sin(t * 9) * .7, -Math.sin(t * 9) * .7]; lauf = Math.sin(t * 9) * .55; }
      const blink = (t + .3) % 3.9 < .12 ? .1 : 1;
      inn.position.set(liegen * .52, liegen * .3 + sprung, 0); inn.rotation.set(0, 0, liegen * 1.35); inn.scale.set(1, atem, 1);
      kopf.rotation.set(kx, Math.sin(t * .5) * .1, kz);
      augen.forEach(a => { a.scale.y = Math.min(augY, blink); a.userData.pu.position.y = -.005 + puY; });
      brauen.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = br > 0 ? s * .5 : br < 0 ? -s * .4 : 0; b.position.y = br > 0 ? .19 : br < 0 ? .23 : .21; });
      lach.rotation.z = frown ? PI : 0; lach.position.y = frown ? -.035 : 0; auf.visible = !!offen; lach.visible = !offen;
      arme.forEach((a, i) => a.rotation.set(ax[i], 0, (i ? 1 : -1) * az[i]));
      beine.forEach((b, i) => { b.rotation.x = (i ? 1 : -1) * lauf; });
      fluegel.forEach((q, i) => { const s = i ? 1 : -1; q.rotation.set(0, s * (.55 + flap), s * .1); });
      schw.forEach((q, i) => q.rotation.set(-.12 + (i ? .08 : 0), sw * (i ? .35 : .5), 0));
      const fz = w > .55 ? (w - .55) / .45 : 0; flamme.scale.set(fz, fz, fz * (.8 + Math.sin(jetzt * 31) * .25)); flamme.visible = fz > .02;
      nx -= dt; if (w > .12 && nx <= 0) { nx = .55 - w * .42; const r = rauch[ri = (ri + 1) % rauch.length]; kopf.updateMatrixWorld(); const sx = ri % 2 ? 1 : -1; hv.set(sx * .1, -.04, .52); kopf.localToWorld(hv); f.worldToLocal(hv); r.m.position.copy(hv); r.v.set(sx * (.45 + Math.random() * .25), .3 + w * .35, .25); r.a = 1; r.m.visible = true; r.m.scale.setScalar(.45 + w * .5); }
      for (const r of rauch) if (r.a > 0) { r.a -= dt * .75; r.m.position.addScaledVector(r.v, dt); r.m.scale.multiplyScalar(1 + dt * .9); r.m.material.opacity = Math.max(0, r.a) * (.35 + w * .45); r.m.visible = r.a > 0; }
    };
    f.userData.wut(0); f.userData.pose('', 0); return f;
  }
  // Immer der eigene Drache dieses Spiels (nicht der Begleiter Tyson). Gleiche Größe und gleiche Schnittstelle wie bisher.
  function drache() {
    const d = ersatzDrache(), u = d.userData, h = new T.Group(); h.add(bodenNormal(d, 1.45));
    h.userData = { pose: (a, t) => u.pose(a, t), wut: k => u.wut ? u.wut(k) : 0 }; return h;
  }
  const drachenBild = () => World.foto('hp-drache-kopf2', () => { const d = drache(); d.rotation.y = -.35; d.userData.pose('', 1); return d; }, { px: 220 });

  // ================= 04.1 Der kleine Wutdrache =================
  const ANLASS = [
    { id: 'turm', pose: 'wuetend', w: .9, deko: 'turm', t: 'Mein Turm ist umgefallen! Ich habe sooo lange gebaut!', ich: 'Ich bin wütend!', grund: 'Ich habe ganz lange an meinem Turm gebaut. Er sollte bis zum Himmel gehen. Und dann ist er einfach umgefallen.' },
    { id: 'warten', pose: 'wuetend', w: .75, t: 'Ich muss schon wieder warten! Immer muss ich warten!', ich: 'Ich bin ungeduldig und wütend!', grund: 'Alle anderen durften schon. Nur ich muss noch warten. Das dauert eine Ewigkeit!' },
    { id: 'verloren', pose: 'wuetend', w: .85, deko: 'spiel', t: 'Ich habe verloren! Schon wieder!', ich: 'Ich bin so wütend!', grund: 'Ich wollte so gern gewinnen. Ich habe mir solche Mühe gegeben. Und dann hat der Igel gewonnen.' },
    { id: 'allein', pose: 'traurig', w: .55, t: 'Die anderen spielen ohne mich.', ich: 'Ich bin traurig. Und ein bisschen wütend.', grund: 'Ich wollte mitspielen. Aber keiner hat mich gefragt. Da war ich ganz allein.' },
    { id: 'zuviel', pose: 'traurig', w: .7, t: 'Aufräumen, Hausaufgaben, Zähne putzen … alles auf einmal!', ich: 'Mir ist alles zu viel!', grund: 'Alle wollen etwas von mir. Alles gleichzeitig. Mein Kopf ist so voll, dass er raucht.' },
    { id: 'bild', pose: 'wuetend', w: .7, t: 'Mein Bild sieht gar nicht so aus, wie ich wollte!', ich: 'Ich bin frustriert!', grund: 'Ich wollte einen Drachen malen. Aber er sieht aus wie eine Kartoffel mit Flügeln.' },
    { id: 'ausgelacht', pose: 'wuetend', w: .8, t: 'Die haben mich ausgelacht!', ich: 'Ich bin wütend und traurig zugleich.', grund: 'Ich bin gestolpert. Und dann haben ein paar Kinder gelacht. Das hat sich ganz doof angefühlt.' },
    { id: 'becher', pose: 'traurig', w: .5, t: 'Mein Lieblingsbecher ist kaputt.', ich: 'Ich bin traurig.', grund: 'Der Becher war von Oma. Ich habe ihn so gemocht. Jetzt ist er in viele Stücke zerbrochen.' },
    // Vielfalt: weitere Anlässe (Ungerechtigkeit, Eifersucht, Enttäuschung, Müdigkeit, Überforderung …)
    { id: 'ungerecht', pose: 'wuetend', w: .8, t: 'Das ist so ungerecht! Der Igel darf länger aufbleiben als ich!', ich: 'Ich bin wütend, weil es sich ungerecht anfühlt!', grund: 'Wir sind fast gleich alt. Aber er darf länger aufbleiben und ich nicht. Das fühlt sich total unfair an.' },
    { id: 'eifersucht', pose: 'traurig', w: .65, t: 'Alle kümmern sich nur noch um das Drachenbaby.', ich: 'Ich bin eifersüchtig. Und ein bisschen traurig.', grund: 'Seit das Drachenbaby da ist, haben alle so wenig Zeit für mich. Manchmal habe ich Angst, dass sie mich nicht mehr so lieb haben.' },
    { id: 'roller', pose: 'wuetend', w: .75, t: 'Mein Roller hat einen Platten!', ich: 'Ich bin wütend und enttäuscht!', grund: 'Ich wollte heute so gern Roller fahren. Und jetzt ist der Reifen platt. Mein ganzer Plan ist kaputt.' },
    { id: 'regen', pose: 'wuetend', w: .7, t: 'Ich darf nicht auf den Spielplatz! Es regnet!', ich: 'Ich bin enttäuscht und wütend!', grund: 'Ich wollte so gern auf den Spielplatz. Aber es regnet in Strömen. Gegen Regen kann man nichts machen. Das macht mich noch wütender.' },
    { id: 'muede', pose: 'traurig', w: .6, t: 'Ich bin sooo müde. Und alles nervt!', ich: 'Ich bin müde und gereizt.', grund: 'Ich habe heute Nacht schlecht geschlafen. Wenn ich müde bin, ärgert mich alles doppelt so schnell.' },
    { id: 'aufhoeren', pose: 'wuetend', w: .8, t: 'Ich musste mitten im Spiel aufhören! Gerade als es spannend war!', ich: 'Ich bin wütend!', grund: 'Ich war gerade beim besten Teil. Und dann hieß es: Sofort Schluss, das Essen ist fertig. Das kam so plötzlich.' },
    { id: 'geheimnis', pose: 'traurig', w: .65, t: 'Mein bester Freund hat mein Geheimnis weitererzählt.', ich: 'Ich bin enttäuscht und wütend.', grund: 'Ich habe ihm etwas ganz Geheimes erzählt. Und jetzt wissen es alle. Ich fühle mich verraten.' },
    { id: 'schwer', pose: 'wuetend', w: .7, t: 'Diese Aufgabe ist viel zu schwer! Ich kann das nicht!', ich: 'Ich bin frustriert!', grund: 'Ich probiere es schon ewig, und es klappt einfach nicht. Es fühlt sich an, als könnten es alle außer mir.' },
    { id: 'weggenommen', pose: 'wuetend', w: .85, t: 'Meine Schwester hat einfach mein Lieblingsspielzeug genommen!', ich: 'Ich bin richtig wütend!', grund: 'Sie hat nicht mal gefragt. Sie hat es sich einfach geschnappt. Das ist doch meins!' },
    { id: 'umzug', pose: 'traurig', w: .55, t: 'Meine beste Freundin zieht weg.', ich: 'Ich bin traurig. Und wütend, dass das passiert.', grund: 'Sie zieht in eine andere Stadt. Dann sehen wir uns nicht mehr jeden Tag. Ich will nicht, dass sie geht.' },
    { id: 'laut', pose: 'traurig', w: .7, t: 'Hier ist alles so laut! Ich halte das nicht aus!', ich: 'Mir ist alles zu viel!', grund: 'Alle reden durcheinander, die Musik ist laut, und jemand ruft. In meinem Kopf brummt es wie in einem Bienenstock.' },
    { id: 'zuhoeren', pose: 'wuetend', w: .75, t: 'Keiner hört mir zu!', ich: 'Ich bin wütend und fühle mich übersehen!', grund: 'Ich wollte etwas Wichtiges erzählen. Aber alle haben weitergeredet. Als wäre ich gar nicht da.' },
  ];
  // Kleine Bilder und Hinweise je Beruhigungsweg: bei jedem Mal eine andere Fassung
  const WEGBILD = {
    atmen: ['Stell dir vor, du riechst an einer Blume und pustest dann eine Kerze aus.', 'Stell dir vor, dein Bauch ist ein Luftballon. Einatmen: Er wird groß. Ausatmen: Er wird klein.', 'Atme wie eine Meereswelle: langsam hoch und langsam wieder runter.', 'Leg in Gedanken einen Teddy auf deinen Bauch und lass ihn beim Atmen schaukeln.'],
    zaehlen: ['Zähl ganz langsam, so langsam wie eine Schnecke.', 'Bei jeder Zahl wird die Wut ein kleines bisschen kleiner.', 'Du kannst auch flüstern beim Zählen. Leise ist erlaubt.', 'Stell dir vor, jede Laterne macht ein kleines Licht in deinem Bauch an.'],
    bewegen: ['Wut hat viel Kraft. Beim Hüpfen darf sie raus.', 'Du kannst auch zu Hause die Hände ausschütteln wie ein nasser Hund.', 'Stampfen wie ein Elefant hilft auch. Aber nur auf den Boden!', 'Danach ist man oft müde und ruhiger. Probier es aus!'],
    auszeit: ['Eine Pause ist kein Weglaufen. Du kommst danach wieder.', 'In der Pause musst du gar nichts tun. Nur da sein.', 'Manchmal hilft es, kurz aus dem Fenster zu schauen.', 'Wer eine Pause macht, passt gut auf sich auf.'],
    sprechen: ['Gefühle haben Namen. Wenn man sie sagt, werden sie oft leiser.', 'Man kann auch zwei Gefühle auf einmal haben.', 'Es gibt keine falschen Gefühle. Nur passende Wörter.', 'Sag es so, wie es sich anfühlt. Ganz einfach.'],
    hilfe: ['Um Hilfe bitten ist stark, nicht schwach.', 'Wer kann dir helfen, wenn du richtig wütend bist? Überleg mal.', 'Zusammen sind große Gefühle leichter.', 'Auch Erwachsene bitten um Hilfe. Das ist ganz normal.'],
    musik: ['Langsame Lieder machen ruhig, schnelle lassen Kraft raus.', 'Summen geht immer, sogar unter der Bettdecke.', 'Welches Lied magst du, wenn du traurig bist?', 'Probier mal: hohe Töne für Freude, tiefe Töne für Brummigkeit.'],
    ort: ['Jeder braucht einen Ort, an dem er sich sicher fühlt.', 'Dein Ruheort kann auch eine Decke über dem Kopf sein.', 'Kuscheltiere sind gute Ruheort-Wächter.', 'An einem ruhigen Ort darf man einfach mal nichts tun.'],
    malen: ['Kritzeln ist erlaubt! Je wilder, desto besser.', 'Welche Farbe hat deine Wut? Rot? Lila? Schwarz?', 'Du darfst das Bild danach auch zerknüllen. Nur das Papier!', 'Wenn das Gefühl auf dem Papier ist, ist es nicht mehr so voll in dir.'],
    erklaeren: ['Erzählen ist wie Luft aus einem Ballon lassen.', 'Wenn jemand versteht, was los ist, kann er besser helfen.', 'Fang einfach an mit: Ich bin wütend, weil …', 'Zuhören ist ein Geschenk. Erklären auch.'],
  };
  // Was der Drache sagt: viele Fassungen, die reihum kommen. $ = Gefühlswort, # = Name
  const WD = {
    start: ['Was probieren wir zuerst?', 'Womit fangen wir an?', 'Such du aus. Ich mache mit!', 'Welche Idee magst du heute?', 'Ich bin bereit. Was machen wir?', 'Hilfst du mir beim Aussuchen?'],
    gut: ['Oh, das hilft mir heute richtig gut!', 'Das tut mir gerade richtig gut.', 'Wow, das war genau richtig für mich.', 'Puh, viel besser! Das merke ich mir.', 'Das war super. Mein Bauch wird ganz weich.', 'Das hat geholfen! Danke!', 'Genau das habe ich gebraucht.'],
    etwas: ['Das hilft mir heute ein bisschen.', 'Ein bisschen besser ist es schon.', 'Hm, schon etwas leichter.', 'Ein kleines Stück ruhiger bin ich jetzt.', 'Das hat ein bisschen geholfen. Schön.', 'Ein bisschen weniger Feuer in mir. Gut.', 'Ein kleiner Schritt. Kleine Schritte zählen auch.'],
    wenig: ['Heute hilft mir das nur ganz wenig. Das ist nicht schlimm.', 'Hm, heute hilft das nicht so sehr. An einem anderen Tag vielleicht schon.', 'Das hat heute nicht so gut gepasst. Macht nichts, wir probieren weiter.', 'Nicht jede Idee passt an jedem Tag. Das ist okay.', 'Heute nicht so. Aber gut, dass wir es probiert haben.', 'Hm, das war heute nicht meins. Probieren war trotzdem richtig.', 'Kaum anders. Das ist in Ordnung. Wir haben ja noch mehr Ideen.'],
    gef: ['Ja! Ich bin $. Danke, #. Es tut gut, das auszusprechen.', 'Stimmt, ich bin $. Jetzt, wo es einen Namen hat, ist es ein bisschen leiser.', '$ … ja, genau so fühlt es sich an. Danke, dass du mir hilfst.', 'Ich bin $. Das darf ich sein. Puh, das zu sagen hilft.', 'Oh, $! Das Wort passt. Mein Bauch wird schon ruhiger.', 'Ja, $. Gefühle mit Namen sind nicht mehr so riesig.'],
    erk: ['Danke, dass du mir zuhörst. Wenn ich erklären kann, was los ist, wird es in mir ein bisschen leiser.', 'Es tut so gut, dass jemand zuhört. Jetzt fühle ich mich nicht mehr so allein damit.', 'Danke! Erzählen ist wie Luft rauslassen. Pffff.', 'Du hast mich verstanden. Das macht mein Herz ganz warm.', 'Jetzt, wo ich es gesagt habe, ist der Knoten in mir lockerer.'],
    erkWahl: [['Das verstehe ich.', 'Das war echt doof.'], ['Das kenne ich auch.', 'Das klingt schwer.'], ['Ich höre dir zu.', 'Das hätte mich auch geärgert.'], ['Danke, dass du es erzählst.', 'Das tut mir leid für dich.']],
    malWut: ['Wow, da ist meine Wut jetzt auf dem Bild! Und nicht mehr so viel in mir.', 'Schau mal, wie wild! So hat sich meine Wut angefühlt. Jetzt ist sie draußen.', 'Das Bild darf so wütend sein. Ich bin jetzt schon ruhiger.', 'Krickel, krakel, fertig! Meine Wut wohnt jetzt auf dem Papier.'],
    malTrau: ['Wow, da ist mein Gefühl jetzt auf dem Bild! Und nicht mehr so schwer in mir.', 'So sieht mein Gefühl aus. Gut, dass es jetzt draußen ist.', 'Das Bild hilft mir. Das Schwere ist ein bisschen leichter geworden.', 'Danke, dass wir das zusammen gemalt haben. Es tut gut.'],
    malKlein: ['Ein kleines Bild. Das ist auch schön.', 'Klein, aber fein. Danke!', 'Ein paar Striche reichen manchmal schon.', 'Auch ein kleines Bild zählt.'],
    hilfMama: ['Komm her, kleiner Drache. Ich bin für dich da.', 'Ich nehme dich in den Arm. Wir atmen zusammen.', 'Gut, dass du zu mir kommst. Erzähl mal.', 'Ich hab dich lieb, auch wenn du wütend bist.'],
    hilfKind: ['Ich bin bei dir. Wir schaffen das zusammen.', 'Ich setze mich zu dir. Du bist nicht allein.', 'Komm, wir machen zusammen eine Pause.', 'Ich höre dir zu, so lange du willst.'],
    hilfTyson: ['Wuff! Ich bleibe bei dir, bis es dir besser geht.', 'Wuff! Ich kuschle mich ganz nah an dich.', 'Wuff, wuff! Ich bin da. Großes Hundeehrenwort.', 'Wuff! Komm, wir atmen zusammen. Ich schnaufe mit.'],
    ruhig: ['Danke, #! Jetzt ist es in mir wieder ruhiger. Meine Gefühle durften da sein. Sie haben mir gezeigt, dass mir etwas wichtig war.', 'Puh, #! Mein Bauch ist wieder ganz weich. Danke, dass du bei mir warst.', 'Das Gewitter in mir ist weitergezogen. Danke, #! Große Gefühle gehen vorbei.', 'Ich bin wieder ruhig. Und weißt du was? Ich mag mich auch, wenn ich wütend bin. Danke, #!', 'Danke, #! Jetzt kann ich wieder klar denken. Mit dir zusammen war es leichter.', 'Mein Feuer ist wieder ein kleines, warmes Flämmchen. Danke, #!'],
    faktRuhig: ['Wut ist kein schlechtes Gefühl. Sie zeigt, dass dir etwas wichtig ist. Und du kennst jetzt Wege, gut damit umzugehen.', 'Große Gefühle gehen vorbei. Atmen, bewegen oder reden hilft dabei.', 'Jeder Mensch wird mal wütend. Wichtig ist nur, dass dabei niemand verletzt wird.', 'Was heute geholfen hat, kann morgen etwas anderes sein. Darum ist es gut, viele Ideen zu kennen.', 'Ein Gefühl mit Namen wird oft leiser.', 'Um Hilfe bitten ist stark. Auch Erwachsene machen das.'],
    faktNoch: ['Der kleine Drache darf auch noch ein bisschen wütend sein. Große Gefühle brauchen manchmal Zeit.', 'Manchmal braucht ein Gefühl länger. Das ist okay. Der Drache weiß, dass du für ihn da warst.', 'Nicht jedes Gefühl ist sofort weg. Das ist ganz normal.', 'Du hast dem Drachen geholfen. Den Rest schafft er mit der Zeit.'],
  };
  const IC = {
    atmen: '<path d="M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3"/>', zaehlen: '<path d="M5 7l3-2v14M13 9a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z"/>', bewegen: '<path d="M3 19c3-8 6-8 9 0c3-8 6-8 9 0M12 3v6M9 6l3-3 3 3"/>',
    auszeit: '<path d="M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9"/>', sprechen: '<path d="M4 5h16v11H10l-4 4v-4H4z"/><path d="M8 10h8"/>', hilfe: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    musik: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>', ort: '<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>', malen: '<path d="M14 4l6 6-8 8H6v-6zM4 21h4"/>', erklaeren: '<path d="M4 5h16v11H10l-4 4v-4H4z"/><path d="M12 8v3M12 13.5v.2"/>',
  };
  const svg = (p, k = '') => `<svg class="${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const WEGE = [
    ['atmen', 'Langsam atmen', 'Durch die Nase einatmen, als ob du an einer Blume riechst. Langsam auspusten, als ob du eine Kerze auspustest.', '#5fb7e8'],
    ['zaehlen', 'Bis zehn zählen', 'Zähl langsam bis zehn, bevor du etwas tust. So hat die Wut Zeit, ein bisschen kleiner zu werden.', '#f5a623'],
    ['bewegen', 'Sich bewegen', 'Hüpfen, rennen, tanzen oder die Hände ausschütteln. So kommt die Wut-Kraft raus, ohne dass jemand verletzt wird.', '#e8636b'],
    ['auszeit', 'Kurze Auszeit', 'Kurz weggehen und Pause machen ist erlaubt. Danach kannst du wiederkommen.', '#9b7ad6'],
    ['sprechen', 'Über Gefühle sprechen', 'Sag, was du fühlst: „Ich bin wütend“ oder „Ich bin traurig“. Ein Gefühl mit Namen wird oft leiser.', '#3fb27f'],
    ['hilfe', 'Um Hilfe bitten', 'Frag Mama, Papa oder jemanden, dem du vertraust. Um Hilfe bitten ist stark.', '#ef7aa0'],
    ['musik', 'Musik hören', 'Ein Lieblingslied hören oder selbst summen. Musik kann Gefühle weicher machen.', '#2b8de6'],
    ['ort', 'Ruhiger Ort', 'Such dir einen gemütlichen Platz: eine Kuschelecke, dein Bett oder unter einer Decke.', '#7b8fd6'],
    ['malen', 'Malen', 'Mal deine Wut auf ein Blatt. Kritzeln ist erlaubt! Dann ist sie draußen auf dem Papier.', '#f08a3c'],
    ['erklaeren', 'Erklären, was los ist', 'Erzähl jemandem, was dich wütend gemacht hat. Wenn jemand zuhört, wird es leichter.', '#20a3a0'],
  ];
  const WEG = Object.fromEntries(WEGE.map(w => [w[0], w]));
  const TOENE = [261.6, 293.7, 329.6, 392, 440, 523.3], TONF = ['#ef5d60', '#f5a623', '#ffd84a', '#5cc06a', '#4f9be8', '#9b7ad6'];
  const RG_WUT = K.col('#ff4a2e'), RG_RUH = K.col('#6fe0cf');

  function wdBuehne(g) {
    Spiel.garten(g.root); const q = new T.Group(), st = c => M(c, { roughness: .95, art: 'stoff' });
    to(q, st('#9b7ad6'), [.42, .17], [-1.15, .15, -.55], [PI / 2, 0, 0]); cy(q, st('#c8b4f0'), [.43, .43, .12, 28], [-1.15, .08, -.55]); sp(q, st('#ffd27a'), .16, [-1.31, .26, -.72], [1.3, .6, .9]); bx(q, st('#ff9ab8'), [.5, .04, .36], [-1.03, .16, -.42], [0, .4, .1], .02);
    if (g.A.deko === 'turm') { const F = ['#ef5d60', '#ffd84a', '#4f9be8', '#5cc06a', '#9b7ad6', '#f5a623']; for (let i = 0; i < 9; i++) bx(q, M(F[i % 6], { roughness: .5 }), [.18, .18, .18], [1.05 + Math.cos(i * 2.3) * .42, .09, -.25 + Math.sin(i * 1.7) * .3], [0, i * .7, 0], .025); bx(q, M('#ffd84a'), [.18, .18, .18], [1.25, .27, -.3], [0, .3, 0], .025); }
    if (g.A.deko === 'spiel') { bx(q, '#c99b5f', [.62, .03, .62], [1.1, .02, -.2], [0, .3, .12], .02); for (let i = 0; i < 6; i++) cy(q, M(['#ef5d60', '#4f9be8', '#ffd84a'][i % 3]), [.035, .05, .12, 12], [1.1 + Math.cos(i * 1.9) * .55, .06, -.2 + Math.sin(i * 1.3) * .45], [PI / 2, 0, i]); }
    g.root.add(K.bake(q)); g.nest = v3(-1.15, 0, -.55);
    const rm = new T.MeshBasicMaterial({ map: weich(), transparent: true, depthWrite: false, toneMapped: false, opacity: .6 }); g.ring = new T.Mesh(new T.PlaneGeometry(2.4, 2.4), rm); g.ring.rotation.x = -PI / 2; g.ring.position.y = .02; g.ring.renderOrder = 2; g.root.add(g.ring);
    // Laternen zum Zählen
    g.lat = []; for (let i = 0; i < 10; i++) { const a = -1.25 + i / 9 * 2.5, l = new T.Group(), m = new T.MeshStandardMaterial({ color: K.col('#f1e8d6'), emissive: K.col('#ff9a2a'), emissiveIntensity: 0, roughness: .6 }), gl = new T.Sprite(new T.SpriteMaterial({ map: weich(), color: K.col('#ffb14a'), transparent: true, depthWrite: false, opacity: 0, blending: T.AdditiveBlending, toneMapped: false })); cy(l, '#5b4636', [.006, .006, .25, 6], [0, .12, 0]); cy(l, m, [.075, .075, .17, 14], [0, .33, 0]); cy(l, '#c2453c', [.09, .06, .04, 14], [0, .43, 0]); cy(l, '#c2453c', [.06, .09, .04, 14], [0, .23, 0]); gl.position.y = .33; gl.scale.setScalar(.7); l.add(gl); l.position.set(Math.sin(a) * 1.35, 0, .3 - Math.cos(a) * .95); l.userData = { m, gl, an: 0 }; l.visible = false; g.root.add(l); g.lat.push(l); }
    // Staffelei fürs Malen
    g.staff = new T.Group(); for (const [x, r] of [[-.2, .12], [.2, -.12]]) bx(g.staff, '#a8743f', [.04, 1, .04], [x, .5, 0], [0, 0, r], .01); bx(g.staff, '#a8743f', [.04, .9, .04], [0, .45, -.22], [.3, 0, 0], .01); bx(g.staff, '#8e5c31', [.56, .04, .08], [0, .42, .04], undefined, .01);
    g.leinw = new T.Mesh(new T.PlaneGeometry(.5, .4), new T.MeshStandardMaterial({ color: K.col('#ffffff'), roughness: .9 })); g.leinw.position.set(0, .66, .05); g.leinw.rotation.x = -.08; g.staff.add(g.leinw); g.staff.position.set(1.25, 0, -.35); g.staff.rotation.y = -.4; g.staff.visible = false; g.root.add(g.staff);
    g.dr = drache(); g.dr.position.set(0, 0, .3); g.root.add(g.dr);
  }
  const wdDaten = () => { const d = Herz.daten('wutdrache'); d.karten ||= {}; d.gut ||= {}; return d; };
  function wdStart(g) {
    const d = wdDaten(), ai = reihum('wutdrache', ANLASS)[0]; gesehen('wutdrache', ai); g.A = ANLASS[ai] || ANLASS[0];
    wdBuehne(g); g.w = g.wz = g.A.w; /* Ein trauriger Drache bekommt keinen Wut-Rauch und keine rote Haut */ g.dr.userData.wut(g.A.pose === 'traurig' ? 0 : g.w); g.heute = {}; const E = misch([.42, .36, .3, .26, .22, .19, .16, .13, .1, .08]); g.eff = Object.fromEntries(WEGE.map((w, i) => [w[0], E[i]])); g.ut = .5; g.vy = 0;
    d.runden = (d.runden || 0) + 1; speichern(); wdAnlass(g);
  }
  function wdAnlass(g) {
    g.ph = 'anlass'; g.akt = null; const A = g.A, trau = A.pose === 'traurig';
    zeig(`<div class="hp-pult">${sagt(drachenBild(), `${esc(A.t)}<br><b>${esc(A.ich)}</b>`)}<p class="hp-leise">${trau ? 'Alle Gefühle sind erlaubt. Auch traurig sein und wütend sein.' : 'Wut ist kein schlechtes Gefühl. Der kleine Drache darf wütend sein.'} Hilfst du ihm, gut damit umzugehen?</p><div class="reihe">${kn('karten', 'Drachen-Karten')}${kn('los', 'Ich helfe dir!', 'gelb')}</div></div>`);
  }
  function wdWahl(g, rede) {
    g.ph = 'wahl'; g.akt = null; g.pose = null; g.rede = rede; const d = wdDaten();
    const karten = WEGE.map(([id, n, , f]) => `<button class="hp-weg ${g.heute[id] ? 'heute' : ''}" data-g="w:${id}" style="--f:${f}"><i>${svg(IC[id])}</i><span>${n}</span></button>`).join('');
    zeig(`<div class="hp-pult hp-hoch">${sagt(drachenBild(), esc(rede))}<div class="hp-wege">${karten}</div><div class="reihe">${kn('karten', `Karten <small>${Object.keys(d.karten).length}/10</small>`)}${kn('genug', 'Genug für heute')}</div></div>`);
  }
  // Erster Satz: oft ein Vorschlag für einen Weg, der noch nie ausprobiert wurde (nur ein Angebot, alles bleibt frei wählbar)
  function wdVorschlag(g) { const d = wdDaten(), neu = WEGE.filter(w => !d.karten[w[0]]), s = zieh('wutdrache', 'start', WD.start); return neu.length && Math.random() < .6 ? `${s} Magst du mal „${eins(neu)[1]}“ ausprobieren? Das kennen wir noch nicht.` : s; }
  function wdSammlung(g) {
    const d = wdDaten(), zur = g.ph; g.vorher = zur; g.ph = 'karten';
    const k = WEGE.map(([id, n, tip, f]) => d.karten[id] ? `<div class="hp-kk an" style="--f:${f}"><i>${svg(IC[id])}</i><b>${n}</b><small>${tip}</small>${d.gut[id] ? `<em>Hat dem Drachen schon ${d.gut[id] === 1 ? 'einmal' : d.gut[id] + '-mal'} richtig gut geholfen</em>` : ''}</div>` : `<div class="hp-kk"><i>?</i><b>${n}</b><small>Noch nicht ausprobiert.</small></div>`).join('');
    zeig(`<div class="hp-pult hp-ganz"><h2>Drachen-Karten</h2><p class="hp-leise">Ideen für große Gefühle. Jede Idee, die du mit dem Drachen ausprobierst, bleibt hier gesammelt.</p><div class="hp-karten">${k}</div>${kn('zurueck', 'Zurück', 'gelb breit')}</div>`);
  }
  function wdAktion(g, id) {
    g.ph = 'akt'; g.akt = id; g.az = 0; g.n = 0; g.pose = null; g.heute[id] = 1; const W = WEG[id];
    const bild = WEGBILD[id] ? `<p class="hp-klein">${esc(zieh('wutdrache', 'bild-' + id, WEGBILD[id]))}</p>` : '', kopf = h => `<div class="hp-pult"><h3 class="hp-titel" style="--f:${W[3]}"><i>${svg(IC[id])}</i>${W[1]}</h3>${bild}${h}</div>`;
    if (id === 'atmen') { g.halt = 0; g.runde = 0; const p = zeig(kopf('<div class="hp-atem"><i></i><b>Einatmen</b></div><p class="hp-leise">Halt den Finger auf den Kreis, solange er wächst. Lass los, wenn er kleiner wird.</p><p class="hp-klein" id="hp-rd">Atemzug 1 von 3</p>')), a = p.querySelector('.hp-atem'); a.addEventListener('pointerdown', e => { e.preventDefault(); try { a.setPointerCapture(e.pointerId); } catch (x) {} g.halt = 1; }); for (const x of ['pointerup', 'pointercancel']) a.addEventListener(x, () => { g.halt = 0; }); a.addEventListener('contextmenu', e => e.preventDefault()); return; }
    if (id === 'zaehlen') { g.lat.forEach(l => { l.visible = true; l.userData.an = 0; }); zeig(kopf('<p class="hp-leise">Tipp die Laternen an und zählt zusammen bis zehn.</p><b class="hp-zahl">0</b>')); return; }
    if (id === 'bewegen') { zeig(kopf('<p class="hp-leise">Wisch nach oben oder tipp ins Bild. Dann hüpft der Drache! Die Wut-Kraft darf raus.</p><b class="hp-zahl">6</b><p class="hp-klein">Sprünge</p>')); return; }
    if (id === 'auszeit') { g.sand = -1; zeig(kopf('<p class="hp-leise">Dreh die Sanduhr um. Dann macht der Drache eine kleine Pause. Du darfst einfach zuschauen.</p><button class="hp-sand" data-g="sand" aria-label="Sanduhr umdrehen"><i></i><u></u></button>')); return; }
    if (id === 'sprechen') { const G = ['wütend', 'traurig', 'enttäuscht', 'ungeduldig', 'überfordert', 'eifersüchtig', 'müde', 'ganz durcheinander']; zeig(kopf(`${sagt(drachenBild(), 'In mir ist so viel los. Hilfst du mir, ein Wort dafür zu finden?')}<div class="hp-chips">${G.map(x => `<button class="hp-chip" data-g="gef:${x}">${x}</button>`).join('')}</div>`)); return; }
    if (id === 'hilfe') { zeig(kopf(`<p class="hp-leise">Wen soll der kleine Drache um Hilfe bitten?</p><div class="reihe">${kn('hilf:mareike', 'Mama')}${kn('hilf:kind', nm())}${kn('hilf:tyson', 'Tyson')}</div>`)); return; }
    if (id === 'musik') { zeig(kopf(`<p class="hp-leise">Spiel dem Drachen ein Lied! Tipp die Töne an.</p><div class="hp-toene">${TONF.map((f, i) => `<button data-g="ton:${i}" style="--f:${f};--h:${70 - i * 6}px" aria-label="Ton ${i + 1}"></button>`).join('')}</div>`)); return; }
    if (id === 'ort') { zeig(kopf('<p class="hp-leise">Tipp auf das lila Kuschelnest. Dort ist es ruhig und gemütlich.</p>')); return; }
    if (id === 'malen') { const p = zeig(kopf(`<canvas class="hp-mal" width="320" height="220"></canvas><div class="hp-farben">${['#e8473f', '#f5a623', '#3d8fe0', '#2f9a5a', '#7a4fd0', '#1d2b53'].map((f, i) => `<button data-g="farbe:${f}" class="${i ? '' : 'an'}" style="--f:${f}" aria-label="Farbe"></button>`).join('')}${kn('malfertig', 'Fertig', 'gelb')}</div>`)), c = p.querySelector('canvas'), x = c.getContext('2d'); x.fillStyle = '#fffdf7'; x.fillRect(0, 0, 320, 220); g.farbe = '#e8473f'; g.mal = c; g.striche = 0; let alt = null; const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 320, (e.clientY - r.top) / r.height * 220]; };
      c.addEventListener('pointerdown', e => { e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch (q) {} alt = pos(e); }); c.addEventListener('pointermove', e => { if (!alt) return; const n = pos(e); x.strokeStyle = g.farbe; x.lineWidth = 9; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(...alt); x.lineTo(...n); x.stroke(); g.striche += Math.hypot(n[0] - alt[0], n[1] - alt[1]); alt = n; }); for (const q of ['pointerup', 'pointercancel']) c.addEventListener(q, () => { alt = null; }); return; }
    if (id === 'erklaeren') { zeig(kopf(`${sagt(drachenBild(), 'Willst du wissen, was mich so aufgeregt hat?')}${kn('erk:1', 'Erzähl es mir', 'gelb breit')}`)); return; }
  }
  function wdKnopf(g, x) {
    Snd.klack(); const [a, b] = x.split(':');
    if (x === 'los') return wdWahl(g, wdVorschlag(g));
    if (x === 'karten') return wdSammlung(g);
    if (x === 'zurueck') return g.vorher === 'anlass' ? wdAnlass(g) : g.vorher === 'ruhig' ? wdRuhig(g, 1) : wdWahl(g, g.rede || 'Was probieren wir?');
    if (x === 'genug') return wdEnde(g, false);
    if (x === 'fertig') return wdEnde(g, true);
    if (a === 'w') return wdAktion(g, b);
    if (a === 'gef') { g.pose = 'nachdenken'; zeig(`<div class="hp-pult">${sagt(drachenBild(), zieh('wutdrache', 'gef', WD.gef).replace('$', esc(b)).replace('#', nm()))}</div>`); return spaeter(g, 2.4, () => wdGeschafft(g)); }
    if (a === 'hilf') return wdHelfer(g, b);
    if (a === 'ton') { Snd.zupf(TOENE[+b], .5, 1); Snd.zupf(TOENE[+b] * 2, .12, 1); g.n++; g.pose = 'ruhig'; Spiel.wort(+b % 2 ? '♪' : '♫', v3(-.4 + Math.random() * .8, 1.7 + Math.random() * .3, .3)); if (g.n >= 8 && !g.fertig1) { g.fertig1 = 1; spaeter(g, 1, () => { g.fertig1 = 0; wdGeschafft(g); }); } return; }
    if (x === 'sand' && g.sand < 0) { g.sand = 0; g.pose = 'ruhig'; Spiel.gui.querySelector('.hp-sand')?.classList.add('laeuft'); return; }
    if (a === 'farbe') { g.farbe = b; Spiel.gui.querySelectorAll('.hp-farben button').forEach(e => e.classList.toggle('an', e.dataset.g === x)); return; }
    if (x === 'malfertig') { const t = new T.CanvasTexture(g.mal); t.encoding = T.sRGBEncoding; g.leinw.material.map = t; g.leinw.material.needsUpdate = true; g.staff.visible = true; Spiel.fx.funken(v3(1.25, .8, -.3), 16, ['#ffd84a', '#ffffff', '#ff8fb4'], .5); g.pose = 'jubel'; zeig(`<div class="hp-pult">${sagt(drachenBild(), esc(g.striche > 300 ? (g.A.pose === 'traurig' ? zieh('wutdrache', 'malTrau', WD.malTrau) : zieh('wutdrache', 'malWut', WD.malWut)) : zieh('wutdrache', 'malKlein', WD.malKlein)))}</div>`); return spaeter(g, 2.4, () => wdGeschafft(g)); }
    if (x === 'erk:1') { g.pose = 'nachdenken'; zeig(`<div class="hp-pult">${sagt(drachenBild(), esc(g.A.grund))}<div class="reihe hp-zwei">${(ew => kn('erk:2', esc(ew[0])) + kn('erk:3', esc(ew[1])))(zieh('wutdrache', 'erkWahl', WD.erkWahl))}</div></div>`); return; }
    if (a === 'erk') { g.pose = 'ruhig'; zeig(`<div class="hp-pult">${sagt(drachenBild(), esc(zieh('wutdrache', 'erk', WD.erk)))}</div>`); return spaeter(g, 2.8, () => wdGeschafft(g)); }
  }
  function wdHelfer(g, wer) {
    if (g.helfer) { g.root.remove(g.helfer); g.helfer = null; }
    const f = wer === 'tyson' ? Fig.tyson() : Fig.mensch(wer === 'kind' ? S.wer : wer, { fein: 1 }); bodenNormal(f, wer === 'tyson' ? .75 : 1.85); f.position.set(-2.6, 0, .55); f.rotation.y = PI / 2; g.root.add(f); g.helfer = f; g.hw = wer; g.hz = 0; g.pose = 'traurig';
    const satz = { mareike: ['Mama, kannst du mir helfen?', zieh('wutdrache', 'hilfMama', WD.hilfMama)], kind: [`${S.name}, hilfst du mir?`, zieh('wutdrache', 'hilfKind', WD.hilfKind)], tyson: ['Tyson, bleibst du bei mir?', zieh('wutdrache', 'hilfTyson', WD.hilfTyson)] }[wer];
    zeig(`<div class="hp-pult">${sagt(drachenBild(), esc(satz[0]))}</div>`); blase(g, g.dr, satz[0], 2.4, 1.75);
    spaeter(g, 2.4, () => { blase(g, g.helfer, satz[1], 2.8, wer === 'tyson' ? 1.1 : 2.15); if (wer === 'tyson') Snd.wuff(); g.pose = 'ruhig'; });
    spaeter(g, 5.4, () => { g.pose = 'jubel'; Spiel.fx.funken(v3(-.5, 1.2, .4), 14, ['#ff8fb4', '#ffffff'], .5); });
    spaeter(g, 6.6, () => wdGeschafft(g));
  }
  function wdGeschafft(g) {
    const id = g.akt, e = g.eff[id] * (.9 + Math.random() * .2), d = wdDaten(); d.karten[id] = (d.karten[id] || 0) + 1; if (e >= .3) d.gut[id] = (d.gut[id] || 0) + 1; speichern();
    g.wz = Math.max(0, g.wz - e); g.besteE ??= 0; if (e > g.besteE) { g.besteE = e; g.beste = id; } g.lat.forEach(l => { l.visible = false; }); g.akt = null; g.pose = null;
    if (g.helfer) { const h = g.helfer; spaeter(g, 1.5, () => { if (g.helfer === h) { g.root.remove(h); g.helfer = null; } }); }
    if (g.wz <= .14) return wdRuhig(g);
    const ehrlich = e >= .3 ? zieh('wutdrache', 'gut', WD.gut) : e >= .17 ? zieh('wutdrache', 'etwas', WD.etwas) : zieh('wutdrache', 'wenig', WD.wenig);
    Snd.gut(4); wdWahl(g, ehrlich + ' Was probieren wir noch?');
  }
  function wdRuhig(g, wieder) {
    g.ph = 'ruhig'; g.ruhig = 1; if (!wieder) { g.pose = 'jubel'; Snd.fanfare(); Spiel.fx.funken(v3(0, 1.4, .4), 30, ['#ffd84a', '#ffffff', '#6fe0cf'], .8); spaeter(g, 2.6, () => { g.pose = 'ruhig'; }); }
    const b = WEG[g.beste]?.[1] || 'Zusammen sein';
    zeig(`<div class="hp-pult">${sagt(drachenBild(), (g.ruhSatz ||= esc(zieh('wutdrache', 'ruhig', WD.ruhig)).replace('#', nm())))}<p class="hp-leise">Heute hat dem Drachen <b>${b}</b> am meisten geholfen.</p><div class="reihe">${kn('karten', 'Drachen-Karten')}${kn('fertig', 'Fertig', 'gelb')}</div></div>`);
  }
  function wdEnde(g, ruhig) {
    g.fakt = ruhig || g.wz <= .14 ? zieh('wutdrache', 'faktRuhig', WD.faktRuhig) : zieh('wutdrache', 'faktNoch', WD.faktNoch);
    Spiel.ende(1, ruhig || g.wz <= .14 ? `Danke, ${S.name}! Der Drache ist wieder ruhig.` : 'Danke fürs Helfen!');
  }
  function wdDown(g, p) {
    if (g.ph !== 'akt') return; const id = g.akt;
    if (id === 'zaehlen') { const l = naechstes(p, g.lat.filter(l => !l.userData.an), o => o.getWorldPosition(v3(0, 0, 0)).add(v3(0, .33, 0)), 95); if (!l) return; l.userData.an = 1; g.n++; Snd.gut(g.n); Snd.buzz(15); const v = l.getWorldPosition(v3(0, 0, 0)); v.y += .6; Spiel.wort(String(g.n), v); const z = Spiel.gui.querySelector('.hp-zahl'); if (z) z.textContent = g.n; blase(g, g.dr, g.n < 10 ? `${g.n} …` : 'Zehn! Puh.', 1.2, 1.75); if (g.n >= 10) spaeter(g, 1.2, () => wdGeschafft(g)); return; }
    if (id === 'bewegen') { g.wisch = p.y; if (g.dr.position.y < .01) wdSprung(g); return; }
    if (id === 'ort' && !g.zumNest) { const [x, y] = Spiel.ort(g.nest.clone().add(v3(0, .15, 0))); if (Math.hypot(x - p.x, y - p.y) < 120) { g.zumNest = 1; g.nz = 0; Snd.klack(); } else Spiel.tipp('Das Kuschelnest ist das lila Kissen links.', 2600); }
  }
  function wdSprung(g) { if (g.n >= 6) return; g.vy = 3.3; g.n++; Snd.wusch(); Snd.buzz(20); const z = Spiel.gui.querySelector('.hp-zahl'); if (z) z.textContent = 6 - g.n; g.pose = 'jubel'; }
  function wdStep(g, dt) {
    planen(g); pultMass(g, dt); blasenStep(g); g.az = (g.az || 0) + dt; const id = g.ph === 'akt' ? g.akt : null, dr = g.dr;
    // Atmen: 3 Atemzüge, Kreis wächst 3 s, schrumpft 3,5 s
    if (id === 'atmen') { const T0 = 6.5, k = g.az % T0, ein = k < 3, s = ein ? k / 3 : 1 - (k - 3) / 3.5, e = Spiel.gui.querySelector('.hp-atem'); if (e) { e.querySelector('i').style.transform = `scale(${.45 + s * .55})`; e.querySelector('b').textContent = ein ? 'Einatmen …' : 'Ausatmen …'; e.classList.toggle('mit', ein ? !!g.halt : !g.halt); } dr.scale.set(1 + s * .06, 1 + s * .04, 1 + s * .06); const r = Math.floor(g.az / T0); if (r > g.runde) { g.runde = r; g.wz = Math.max(.1, g.wz - g.eff.atmen * .2); Spiel.fx.staub(v3(0, 1.1, .8), 6, '#ffffff', .6); const q = document.getElementById('hp-rd'); if (q && r < 3) q.textContent = `Atemzug ${r + 1} von 3`; if (r >= 3) { dr.scale.set(1, 1, 1); wdGeschafft(g); } } g.pose = 'ruhig'; }
    if (id === 'bewegen' || g.vy || dr.position.y > 0) { g.vy -= 9.8 * dt; dr.position.y = Math.max(0, dr.position.y + g.vy * dt); if (dr.position.y === 0 && g.vy < 0) { if (g.vy < -1) { Spiel.fx.staub(v3(0, .05, .4), 8); Snd.buzz(15); } g.vy = 0; if (id === 'bewegen' && g.n >= 6 && !g.fertig1) { g.fertig1 = 1; spaeter(g, .7, () => { g.fertig1 = 0; wdGeschafft(g); }); } } }
    if (id === 'auszeit' && g.sand >= 0) { g.sand += dt; const k = Math.min(1, g.sand / 7), e = Spiel.gui.querySelector('.hp-sand'); if (e) { e.querySelector('i').style.height = (1 - k) * 100 + '%'; e.querySelector('u').style.height = k * 100 + '%'; } if (Math.random() < dt * 3) Spiel.fx.staub(v3((Math.random() - .5) * 2, 1.4, .3), 1, '#fff6c8', .3); if (k >= 1 && !g.fertig1) { g.fertig1 = 1; g.sand = -2; spaeter(g, .4, () => { g.fertig1 = 0; wdGeschafft(g); }); } }
    // Zum Kuschelnest laufen, kurz ausruhen, zurück
    if (id === 'ort' && g.zumNest) { g.nz += dt; const ziel = g.nz < 6.5 ? g.nest : v3(0, 0, .3), d = ziel.clone().sub(dr.position); d.y = 0; const l = d.length(); if (l > .05) { dr.position.addScaledVector(d.normalize(), Math.min(l, dt * 1.3)); dr.rotation.y = Math.atan2(d.x, d.z); g.pose = 'laufen'; } else { dr.rotation.y *= .9; g.pose = g.nz < 6.5 ? 'schlafen' : null; if (g.nz > 6.5 && !g.fertig1) { g.fertig1 = 1; g.zumNest = 0; spaeter(g, .3, () => { g.fertig1 = 0; wdGeschafft(g); }); } } if (g.nz > 2 && g.nz < 6.5) g.wz = Math.max(.1, g.wz - dt * .01); }
    if (g.helfer) { const h = g.helfer, zx = g.hw === 'tyson' ? -.8 : -1.05; g.hz += dt; if (h.position.x < zx) { h.position.x = Math.min(zx, h.position.x + dt * 1.6); h.userData.pose?.(g.hw === 'tyson' ? 'gehen' : 'gehen', g.t * 3); } else { h.rotation.y += (.5 - h.rotation.y) * Math.min(1, dt * 4); h.userData.pose?.(g.hw === 'tyson' ? 'sitzen' : 'winken', g.t); } }
    g.lat.forEach(l => { const m = l.userData.m; m.emissiveIntensity += ((l.userData.an ? 1.6 : 0) - m.emissiveIntensity) * Math.min(1, dt * 6); l.userData.gl.material.opacity = m.emissiveIntensity * .45; });
    g.w += (g.wz - g.w) * Math.min(1, dt * 1.2); dr.userData.wut(g.A.pose === 'traurig' ? 0 : g.w);
    if (!(id === 'ort' && g.zumNest)) dr.rotation.y += (0 - dr.rotation.y) * Math.min(1, dt * 4);
    const pose = g.pose || ((g.A.pose === 'traurig' ? g.w > .22 : g.w > .5) ? g.A.pose : g.w > .22 ? '' : 'ruhig'); dr.userData.pose(pose, g.t);
    g.ring.material.color.copy(RG_WUT).lerp(RG_RUH, klemm(1 - g.w * 1.2, 0, 1)); g.ring.scale.setScalar(1 + Math.sin(g.t * (2 + g.w * 4)) * .04); g.ring.position.x = dr.position.x; g.ring.position.z = dr.position.z;
  }

  // ================= 04.2 Das Gefühlswetter =================
  const WOLKE = (f, y = 0) => `<path transform="translate(0 ${y})" d="M11 27h18a6 6 0 0 0 .8-11.9A8.5 8.5 0 0 0 13.5 14 6.5 6.5 0 0 0 11 27z" fill="${f}"/>`;
  const WIC = {
    sonne: `<g stroke="#f7a400" stroke-width="3" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="20" y1="3.5" x2="20" y2="8" transform="rotate(${a} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="8.5" fill="#ffc928"/>`,
    gewitter: WOLKE('#7b7f99', -4) + '<path d="M21.5 24l-5.5 8h4.2l-2.2 6.5 7.5-9.5h-4.2l2.2-5z" fill="#ffd23f"/>',
    regen: WOLKE('#8fa3bd', -4) + '<g stroke="#4f9be8" stroke-width="2.6" stroke-linecap="round"><line x1="14" y1="28" x2="12" y2="33"/><line x1="21" y1="28" x2="19" y2="33"/><line x1="28" y1="28" x2="26" y2="33"/></g>',
    nebel: '<g stroke="#9aa8b8" stroke-width="3" stroke-linecap="round"><line x1="7" y1="13" x2="27" y2="13"/><line x1="12" y1="19.5" x2="33" y2="19.5"/><line x1="7" y1="26" x2="29" y2="26"/><line x1="14" y1="32.5" x2="31" y2="32.5"/></g>',
    sturm: '<g fill="none" stroke="#3f7f9c" stroke-width="3" stroke-linecap="round"><path d="M5 15h20a4 4 0 1 0-4-4"/><path d="M5 22h27a4 4 0 1 1-4 4"/><path d="M8 29h12"/></g>',
    bogen: `<g fill="none" stroke-width="3">${['#ef5d60', '#ffb03a', '#ffd84a', '#5cc06a', '#4f9be8', '#8a6ad8'].map((c, i) => `<path d="M${5 + i * 2.6} 30a${15 - i * 2.6} ${15 - i * 2.6} 0 0 1 ${30 - i * 5.2} 0" stroke="${c}"/>`).join('')}</g>`,
    sterne: '<path d="M25 7a12 12 0 1 0 9 19A10 10 0 0 1 25 7z" fill="#ffd95a"/><path d="M11 6l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="#ffe98f"/><circle cx="32" cy="9" r="1.4" fill="#ffe98f"/>',
    schnee: `<g stroke="#6fb3e8" stroke-width="2.6" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<g transform="rotate(${a} 20 20)"><line x1="20" y1="6" x2="20" y2="34"/><path d="M16.5 9l3.5 3 3.5-3M16.5 31l3.5-3 3.5 3"/></g>`).join('')}</g>`,
  };
  const wsvg = id => `<svg viewBox="0 0 40 40" aria-hidden="true">${WIC[id]}</svg>`;
  const BASIS = { top: '#3f8fdb', bot: '#cfe8fa', fog: '#cfe6f7', sunC: '#fff0d4', sunI: 1.5, hemi: .5, near: 40, far: 170, regen: 0, schnee: 0, sterne: 0, bogen: 0, wind: .12, nebel: 0, sonne: 0, mond: 0, wolken: .5, dunkel: 0, decke: 0, fenster: 0, funkeln: 0, blitz: 0, blaetter: 0, wasser: '#3f8fd0' };
  const WETTER = {
    sonne: { n: 'Sonnenschein', g: 'Freude', bg: '#fff1c2', top: '#2f86e0', bot: '#d6efff', sunI: 1.75, sunC: '#fff2d2', hemi: .55, sonne: 1, wolken: .35, t: 'Die Sonne scheint in deiner Welt. Schön, dass du dich freust!' },
    gewitter: { n: 'Gewitter', g: 'Wut', bg: '#e6e0fa', top: '#1c2136', bot: '#585471', fog: '#46465c', sunI: .35, sunC: '#c8c8ff', hemi: .28, near: 18, far: 85, regen: 1, blitz: 1, wolken: 1, dunkel: .9, wind: .55, wasser: '#2b3a52', t: 'In deiner Welt blitzt und donnert es. Wut darf da sein. Ein Gewitter gehört auch zur Welt, und es zieht wieder weiter.' },
    regen: { n: 'Regen', g: 'Traurigkeit', bg: '#dbe8f7', top: '#56687f', bot: '#a7b6c5', fog: '#98a6b5', sunI: .55, sunC: '#dfe8f5', hemi: .45, near: 18, far: 90, regen: .65, wolken: 1, dunkel: .55, wind: .2, wasser: '#4d6f8f', t: 'Es regnet in deiner Welt. Traurig sein ist in Ordnung. Regen hilft auch, dass Neues wachsen kann.' },
    nebel: { n: 'Nebel', g: 'Unsicherheit', bg: '#e8ecf0', top: '#b4bec9', bot: '#e3e7eb', fog: '#dde2e7', sunI: .7, sunC: '#f2f2f2', hemi: .6, near: 4, far: 24, nebel: 1, wolken: 0, dunkel: .15, wind: .05, wasser: '#8fa7b8', t: 'Nebel liegt über deiner Welt. Manchmal weiß man nicht genau, was kommt. Das ist okay. Schritt für Schritt wird es klarer.' },
    sturm: { n: 'Sturm', g: 'Überforderung', bg: '#d6eef0', top: '#2c4859', bot: '#879ea6', fog: '#7a8e96', sunI: .6, sunC: '#d8e6ec', hemi: .42, near: 16, far: 80, regen: .3, wind: 1, wolken: 1, dunkel: .65, blaetter: 1, wasser: '#3e6476', t: 'Ein Sturm weht durch deine Welt. Wenn alles zu viel ist, darfst du eine Pause machen und dir Hilfe holen.' },
    bogen: { n: 'Regenbogen', g: 'Hoffnung', bg: '#fde3ec', top: '#3b8de0', bot: '#ffe8c6', fog: '#e9ecef', sunI: 1.55, sunC: '#ffe0ae', hemi: .55, bogen: 1, wolken: .55, sonne: .55, funkeln: 1, wind: .1, t: 'Ein Regenbogen leuchtet über deiner Welt. Schön, dass du Hoffnung spürst.' },
    sterne: { n: 'Sternenhimmel', g: 'Geborgenheit', bg: '#dfe3fb', top: '#070c28', bot: '#1f2a5e', fog: '#1a2350', sunI: .3, sunC: '#9fb4ff', hemi: .22, near: 30, far: 140, sterne: 1, mond: 1, fenster: 1, funkeln: 1, wolken: 0, dunkel: .8, wind: .04, wasser: '#1d2d5c', t: 'Sterne funkeln über deiner Welt. Du fühlst dich geborgen. Wie schön.' },
    schnee: { n: 'Schneefall', g: 'Ruhe', bg: '#eaf4fb', top: '#8aa3c0', bot: '#e3ecf5', fog: '#dce5ee', sunI: .85, sunC: '#eef4ff', hemi: .62, near: 14, far: 80, schnee: 1, decke: 1, wolken: .85, dunkel: .2, wind: .06, wasser: '#bfd8ea', t: 'Leise fällt Schnee in deiner Welt. Alles wird still und ruhig.' },
    neutral: { wolken: .6, sonne: .4 },
  };
  const WIDS = ['sonne', 'gewitter', 'regen', 'nebel', 'sturm', 'bogen', 'sterne', 'schnee'];
  // Vielfalt: weitere Sätze je Wetter (der erste ist immer W.t) und kleine Ideen, die reihum kommen. Kein Wetter ist besser als ein anderes.
  const WTEXT = {
    sonne: ['Sonnenschein! Wie schön, dass es dir gut geht. Genieß es richtig.', 'Die Sonne kitzelt deine Nase. Freude darf man ruhig zeigen.', 'Was für ein heller Tag in dir. Vielleicht magst du die Freude mit jemandem teilen?', 'Heute strahlst du. Merk dir, wie sich das anfühlt.', 'Sonne in dir wärmt auch die anderen ein bisschen mit.'],
    gewitter: ['Es donnert in dir. Wut ist ein starkes Gefühl. Sie zeigt, dass dir etwas wichtig ist.', 'Blitz und Donner! Das darf sein. Niemand soll dabei verletzt werden, du auch nicht.', 'Gewitter sind laut, aber sie ziehen weiter. Auch dieses.', 'Wut ist erlaubt. Du darfst stampfen, atmen oder erzählen, was los ist.', 'Hinter jedem Gewitter kommt irgendwann wieder Licht.'],
    regen: ['Es regnet in dir. Tränen sind okay. Sie spülen ein bisschen Schweres weg.', 'Traurig sein ist kein Fehler. Es zeigt, dass dir etwas am Herzen liegt.', 'Regentage sind gute Kuscheltage.', 'Du musst nicht sofort wieder fröhlich sein. Regen darf eine Weile dauern.', 'Nach dem Regen riecht die Welt oft besonders frisch.'],
    nebel: ['Im Nebel sieht man nicht weit. Das ist okay. Ein Schritt nach dem anderen reicht.', 'Unsicher sein kennt jeder. Auch Erwachsene.', 'Wenn du nicht genau weißt, was du fühlst, darfst du einfach abwarten.', 'Nebel lichtet sich. Meistens schneller, als man denkt.', 'Fragen ist wie eine Taschenlampe im Nebel.'],
    sturm: ['Es stürmt in dir. Wenn alles zu viel ist, darfst du Stopp sagen.', 'Bei Sturm sucht man sich einen sicheren Platz. Das darfst du auch.', 'Zu viel auf einmal? Dann reicht es, nur das Nächste zu machen.', 'Stürme sind anstrengend. Sei heute besonders lieb zu dir.', 'Du musst nicht alles allein schaffen. Hilfe holen ist schlau.'],
    bogen: ['Ein Regenbogen! Nach dem Regen kommen die Farben zurück.', 'Hoffnung ist wie ein kleines Licht. Schön, dass du es spürst.', 'Bunt und hell: Das fühlt sich gut an, oder?', 'Du freust dich auf etwas? Das ist ein schönes Gefühl.', 'Ein Regenbogen braucht Sonne und Regen. Alles gehört dazu.'],
    sterne: ['Unter dem Sternenhimmel ist es ruhig und sicher. Wie schön, dass du dich so fühlst.', 'Geborgen sein ist wie eine warme Decke für das Herz.', 'Die Sterne passen auf dich auf. Und deine Familie auch.', 'Merk dir dieses Gefühl. Du kannst es dir immer wieder vorstellen.', 'Sicher und gemütlich. Genau so darf es sein.'],
    schnee: ['Schnee macht alles leise. Ruhe tut gut.', 'Ganz still und weich ist es in dir. Schön.', 'Ruhige Momente sind wie Schneeflocken: Jeder ist besonders.', 'Atme die Ruhe ein und lass sie in dir wohnen.', 'Heute darfst du es dir einfach gemütlich machen.'],
  };
  const WIDEE = {
    sonne: ['Erzähl heute jemandem, worüber du dich freust.', 'Mal ein kleines Sonnenbild für jemanden, den du magst.', 'Tanz zu einem Lieblingslied.', 'Sag dir: Das habe ich heute gut gemacht.'],
    gewitter: ['Stampf zehnmal fest auf den Boden.', 'Riech an einer Blume, puste eine Kerze aus. Dreimal, ganz langsam.', 'Drück ein Kissen ganz fest und lass dann los.', 'Sag laut: Ich bin wütend, weil …'],
    regen: ['Kuschel dich in eine Decke.', 'Erzähl jemandem, was dich traurig macht.', 'Leg eine Hand auf dein Herz und atme langsam.', 'Hör ein Lied, das dich tröstet.'],
    nebel: ['Frag jemanden, dem du vertraust, was er denkt.', 'Mach einen ganz kleinen nächsten Schritt.', 'Schreib oder mal auf, was dich unsicher macht.', 'Sag dir: Ich muss nicht alles sofort wissen.'],
    sturm: ['Mach eine Pause von fünf Atemzügen.', 'Schreib auf, was alles zu viel ist, und streich eine Sache durch.', 'Such dir einen ruhigen Platz.', 'Bitte einen Erwachsenen, dir bei einer Sache zu helfen.'],
    bogen: ['Denk an etwas, worauf du dich freust.', 'Mal einen Regenbogen mit allen Farben.', 'Schenk jemandem ein Lächeln.', 'Sag Danke für etwas Schönes von heute.'],
    sterne: ['Kuschel mit deinem Lieblingskuscheltier.', 'Denk an drei Menschen, die dich lieb haben.', 'Schau heute Abend aus dem Fenster in den Himmel.', 'Erzähl jemandem, wo du dich besonders wohlfühlst.'],
    schnee: ['Atme fünfmal ganz langsam.', 'Trink etwas Warmes und genieß es.', 'Lies ein paar Seiten in einem Buch.', 'Mach einen Moment gar nichts. Einfach nur sein.'],
  };
  const ZAHLEN = ['sunI', 'hemi', 'near', 'far', 'regen', 'schnee', 'sterne', 'bogen', 'wind', 'nebel', 'sonne', 'mond', 'wolken', 'dunkel', 'decke', 'fenster', 'funkeln', 'blitz', 'blaetter'], FARBEN = ['top', 'bot', 'fog', 'sunC', 'wasser'];
  const wetterZiel = id => { const w = { ...BASIS, ...WETTER[id] }, z = {}; for (const k of ZAHLEN) z[k] = w[k]; for (const k of FARBEN) z[k] = K.col(w[k]); z.topS = new T.Color(w.top); z.botS = new T.Color(w.bot); return z; };
  const WARUM = ['Schule', 'Freunde', 'Familie', 'Meine Schwester', 'Spielen', 'Essen', 'Müde', 'Etwas Schönes', 'Etwas Doofes', 'Weiß nicht'];
  const HILFT = ['Kuscheln', 'Reden', 'Eine Pause', 'Bewegung', 'Musik', 'Allein sein', 'Draußen sein', 'Etwas Leckeres', 'Spielen', 'Schlafen', 'Malen', 'Alles gut so'];
  const heuteStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const gwDaten = () => { const d = Herz.daten('gefuehlswetter'); d.tage ||= []; return d; };
  /* Was Paulina erzählt (Warum, Was hilft, eigene Sätze) liegt nur auf diesem Handy, je Eintrag über seine Zeit t. Im Spielstand steht nur das Wetter. */
  const GW_P = 'gefuehlswetter', GW_F = ['warum', 'txt', 'hilft', 'htxt'];
  const gwPriv = () => { const p = Herz.privat.lies(GW_P, {}); return p && typeof p === 'object' && !Array.isArray(p) ? p : {}; };
  const gwAntw = e => (e && gwPriv()[e.t]) || {};
  function gwPrivSchreib(p) { const ts = new Set(gwDaten().tage.map(e => String(e.t))); for (const k of Object.keys(p)) if (!ts.has(k)) delete p[k]; Herz.privat.schreib(GW_P, p); }
  /* Einmalig: alte Antworten aus dem Spielstand auf das Handy holen und dann aus dem Spielstand löschen. Nur löschen, wenn das Handy sie wirklich behalten hat. */
  function gwUmzug() {
    const d = gwDaten(), alt = d.tage.filter(e => GW_F.some(k => k in e)); if (!alt.length) return;
    const p = gwPriv(); for (const e of alt) { const r = p[e.t] ||= {}; for (const k of GW_F) if (k in e && r[k] === undefined) r[k] = e[k]; }
    gwPrivSchreib(p); const da = gwPriv();
    for (const e of alt) { const r = da[e.t]; if (r && GW_F.every(k => !(k in e) || r[k] !== undefined)) for (const k of GW_F) delete e[k]; }
    speichern();
  }

  function insel() {
    const q = new T.Group(), o = { g: q };
    K.la(q, M('#8f7a63', { roughness: 1, flatShading: true }), [[.01, -2.7], [.9, -2.35], [2.2, -1.5], [3.3, -.72], [3.95, -.2], [4.05, 0]], [0, 0, 0]);
    o.gras = eigenM('#6fae45', { roughness: .95 }); cy(q, o.gras, [4.05, 4.02, .18, 48], [0, 0, 0]);
    for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2 + .2; sp(q, M('#9b8f80', { roughness: 1, flatShading: true }), .16 + (i % 3) * .05, [Math.cos(a) * 3.9, .02, Math.sin(a) * 3.9], [1.3, .6, 1]); }
    for (let i = 0; i < 6; i++) cy(q, M('#d8cdb8', { roughness: .9 }), [.17, .19, .04, 14], [-1.1 + i * .3, .09, -.2 + i * .23], [0, i, 0]);
    // Häuschen
    const h = new T.Group(); h.position.set(-1.75, .09, -1.15); h.rotation.y = .38; q.add(h);
    bx(h, M('#fbf1dc', { roughness: .9, art: 'putz' }), [1.5, 1.1, 1.2], [0, .55, 0], undefined, .04); o.dach = eigenM('#d9534f', { roughness: .7 }); K.ex(h, o.dach, [[-.98, 0], [.98, 0], [0, .78]], 1.42, .03, [0, 1.08, 0]); bx(h, '#fbf1dc', [.18, .45, .18], [.45, 1.6, -.2], undefined, .03);
    bx(h, '#8e5c31', [.34, .62, .06], [0, .31, .6], undefined, .03); sp(h, M('#f0b93a', { metalness: .7, roughness: .3 }), .025, [.1, .32, .64]);
    o.fenster = new T.MeshStandardMaterial({ color: K.col('#cfe6ff'), emissive: K.col('#ffc76a'), emissiveIntensity: 0, roughness: .2 }); for (const x of [-.46, .46]) { bx(h, '#ffffff', [.36, .36, .05], [x, .66, .6], undefined, .02); bx(h, o.fenster, [.28, .28, .06], [x, .66, .61], undefined, .01); bx(h, '#ffffff', [.03, .28, .07], [x, .66, .62], undefined, .005); }
    o.licht = new T.PointLight(K.col('#ffb85c'), 0, 4, 2); o.licht.position.set(0, .7, 1); h.add(o.licht);
    // Baum (wiegt sich im Wind)
    o.baum = new T.Group(); o.baum.position.set(1.95, .09, -1.35); q.add(o.baum); cy(o.baum, '#7a5230', [.1, .17, 1.2, 10], [0, .6, 0]); o.laub = eigenM('#4f9c40', { roughness: .9 }); for (const [r, x, y, z] of [[.72, 0, 1.55, 0], [.52, .45, 1.32, .2], [.5, -.45, 1.36, .15], [.44, 0, 2.05, .05], [.4, .1, 1.4, .5]]) sp(o.baum, o.laub, r, [x, y, z]);
    // Teich
    o.wasser = new T.MeshStandardMaterial({ color: K.col('#3f8fd0'), roughness: .08, metalness: .25 }); const t = new T.Mesh(new T.CircleGeometry(.85, 40), o.wasser); t.rotation.x = -PI / 2; t.position.set(1.25, .095, 1.15); t.receiveShadow = true; q.add(t); o.teich = t.position;
    for (let i = 0; i < 13; i++) { const a = i / 13 * PI * 2; sp(q, M('#a39c92', { roughness: 1 }), .09 + (i % 2) * .03, [1.25 + Math.cos(a) * .92, .1, 1.15 + Math.sin(a) * .92], [1.2, .6, 1]); }
    o.blumen = new T.Group(); q.add(o.blumen); for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 2.2 + (i % 4) * .35, x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.hypot(x + 1.75, z + 1.15) < 1.2 || Math.hypot(x - 1.25, z - 1.15) < 1.1) continue; cy(o.blumen, '#4f9c40', [.012, .012, .22, 5], [x, .2, z]); sp(o.blumen, ['#ff7aa8', '#ffd84a', '#ffffff', '#9b7ad6'][i % 4], .055, [x, .32, z], [1, .6, 1]); }
    return o;
  }
  // Durchsichtiges lässt den Alphakanal in Ruhe: dann legt sich der Himmel des Motors sauber dahinter und alles leuchtet darauf
  function deckend(m, add) { m.blending = T.CustomBlending; m.blendEquation = T.AddEquation; m.blendSrc = T.SrcAlphaFactor; m.blendDst = add ? T.OneFactor : T.OneMinusSrcAlphaFactor; m.blendSrcAlpha = T.ZeroFactor; m.blendDstAlpha = T.OneFactor; return m; }
  function gwBuehne(g) {
    const o = g.o = insel(); g.root.add(o.g);
    o.wiese = Optik.wiese((x, z) => x * x + z * z < 13.5 && Math.hypot(x + 1.75, z + 1.15) > 1.1 && Math.hypot(x - 1.25, z - 1.15) > 1.05 && Math.hypot(x - 1.95, z + 1.35) > .3, K.col('#82c255'), 1700, [-3.8, 3.8, -3.8, 3.8]); o.wiese.position.y = .09; g.root.add(o.wiese); g.halmC = o.wiese.material.color.clone();
    // Kind mit Schirm
    o.kind = Fig.mensch(S.wer, { fein: 1 }); bodenNormal(o.kind, 1.05); o.kind.position.set(-.15, .09, 1.05); o.kind.rotation.y = .15; g.root.add(o.kind);
    o.schirm = new T.Group(); K.la(o.schirm, M('#ef5d60', { roughness: .6, side: T.DoubleSide }), [[.001, .3], [.25, .26], [.45, .14], [.55, 0]], [0, 0, 0]); cy(o.schirm, '#3a2a20', [.012, .012, .7, 6], [0, -.2, 0]); o.schirm.position.set(-.08, 1.1, 1.08); o.schirm.rotation.z = -.15; g.root.add(o.schirm);
    const spr = (c, s, p) => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), deckend(new T.MeshBasicMaterial({ map: weich(), color: K.col(c), transparent: true, depthWrite: false, fog: false, toneMapped: false }), 1)); m.userData.keinAO = 1; m.renderOrder = -4; m.scale.setScalar(s); m.position.set(...p); g.root.add(m); return m; };
    g.sonne = spr('#fff2b0', 9, [-6.5, 8.6, -26]); g.sonnK = spr('#ffffff', 2.6, [-6.5, 8.6, -25.8]); g.mond = spr('#f4f1dc', 4.2, [6, 8.4, -26]); g.mondK = spr('#ffffff', 1.7, [6, 8.4, -25.8]);
    // Sterne
    const SP = new Float32Array(420 * 3); g.sternNdc = [...Array(420)].map(() => [Math.random() * 2.2 - 1.1, Math.random()]);
    g.sterne = [0, 1].map(k => { const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(SP.slice(k * 630, k * 630 + 630), 3)); ge.userData.k = k; const p = new T.Points(ge, deckend(new T.PointsMaterial({ size: k ? 3.2 : 2.2, sizeAttenuation: false, map: weich(), transparent: true, depthWrite: false, fog: false, color: K.col('#fffbe6'), opacity: 0 }))); p.frustumCulled = false; g.root.add(p); return p; });
    // Regenbogen
    g.bogen = new T.Group(); ['#ef5d60', '#ff9f3a', '#ffd84a', '#5cc06a', '#4f9be8', '#6f5ed8', '#a56ad8'].forEach((c, i) => { const m = new T.Mesh(new T.TorusGeometry(13 - i * .42, .22, 6, 80, PI), deckend(new T.MeshBasicMaterial({ color: K.col(c), transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false }))); g.bogen.add(m); });  g.root.add(g.bogen);
    // Wolken
    g.wolkM = new T.MeshStandardMaterial({ color: K.col('#ffffff'), roughness: 1, emissive: K.col('#b9d3e8'), emissiveIntensity: .45 }); g.wolken = [[-12, 8.5, -28, 2.6], [8, 10, -32, 3], [17, 7.5, -24, 2.4], [-21, 9, -22, 2.6], [1, 11.5, -38, 3.2], [-6, 7, -15, 1.5], [6.5, 7.6, -17, 1.7], [-2, 9.2, -22, 2]].map(([x, y, z, s], i) => { const w = new T.Group(); for (const [r, a, b] of [[1, 0, 0], [.75, 1.1, -.15], [.7, -1.1, -.2], [.62, .5, .45], [.45, 1.8, -.3], [.42, -1.8, -.35]]) { const m = new T.Mesh(K.ico(r), g.wolkM); m.userData.keinAO = 1; m.position.set(a, b, 0); m.scale.set(1, .8, .8); w.add(m); } w.userData = { s: 1.9 + (i % 3) * .55, nx: (i / 8) * 2.6 - 1.3, ny: [.5, .25, .72, .38, .88, .58, .2, .8][i], d: 62 + (i % 3) * 10 }; g.root.add(w); return w; });
    // Regen, Schnee, Funkeln, Blätter, Nebel, Blitz
    g.N = 520; g.rg = new T.InstancedMesh(new T.BoxGeometry(.014, .34, .014), deckend(new T.MeshBasicMaterial({ color: K.col('#d6e6f7'), transparent: true, opacity: .55, depthWrite: false })), g.N); g.rg.frustumCulled = false; g.rg.count = 0; g.root.add(g.rg); g.rp = [...Array(g.N)].map(() => [Math.random() * 14 - 7, Math.random() * 9, Math.random() * 12 - 5.5]);
    const pkt = (n, f) => { const P = new Float32Array(n * 3); for (let i = 0; i < n; i++) P.set(f(i), i * 3); const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(P, 3)); return ge; };
    g.sn = new T.Points(pkt(650, () => [Math.random() * 14 - 7, Math.random() * 9, Math.random() * 12 - 5.5]), deckend(new T.PointsMaterial({ size: .1, map: weich(), transparent: true, depthWrite: false, color: K.col('#ffffff') }))); g.sn.frustumCulled = false; g.sn.geometry.setDrawRange(0, 0); g.root.add(g.sn);
    g.fu = new T.Points(pkt(60, () => [Math.random() * 7 - 3.5, .3 + Math.random() * 2, Math.random() * 7 - 3.5]), deckend(new T.PointsMaterial({ size: .11, map: weich(), transparent: true, depthWrite: false, color: K.col('#fff0a0'), opacity: 0, toneMapped: false }), 1)); g.fu.frustumCulled = false; g.root.add(g.fu);
    g.bl = [...Array(26)].map((_, i) => { const m = new T.Mesh(new T.PlaneGeometry(.13, .08), M(['#5cab49', '#8ab53c', '#d9822b'][i % 3], { side: T.DoubleSide })); m.position.set(Math.random() * 14 - 7, .3 + Math.random() * 3, Math.random() * 8 - 4); m.visible = false; g.root.add(m); return m; });
    g.nb = [...Array(12)].map((_, i) => { const m = new T.Sprite(deckend(new T.SpriteMaterial({ map: weich(), color: K.col('#eef2f5'), transparent: true, depthWrite: false, opacity: 0 }))); const a = i / 12 * PI * 2; m.position.set(Math.cos(a) * (2 + i % 3 * 1.4), .5 + (i % 4) * .4, Math.sin(a) * (2 + i % 3 * 1.4)); m.scale.setScalar(4 + i % 3); m.userData.a = a; g.root.add(m); return m; });
    g.blitzG = new T.Group(); g.blitzT = [...Array(10)].map(() => { const m = new T.Mesh(new T.BoxGeometry(.2, 1, .2), new T.MeshBasicMaterial({ color: K.col('#f4f0ff'), toneMapped: false, fog: false })); g.blitzG.add(m); return m; }); g.blitzG.visible = false; g.root.add(g.blitzG);
  }
  function donner() { const a = Snd.ac(); if (!a) return; const n = Math.floor(a.sampleRate * 1.8), b = a.createBuffer(1, n, a.sampleRate), x = b.getChannelData(0); let m = 0; for (let i = 0; i < n; i++) { m = m * .985 + (Math.random() * 2 - 1) * .015; x[i] = m * 9 * Math.pow(1 - i / n, 1.6); } const s = a.createBufferSource(), gn = a.createGain(), lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380; s.buffer = b; gn.gain.value = .7; s.connect(lp).connect(gn).connect(a.destination); s.start(a.currentTime + .3); }
  function blitz(g) {
    const x0 = (Math.random() - .5) * 1.4, a = amHimmel(x0, .95, 70, v3(0, 0, 0)), b = amHimmel(x0 + (Math.random() - .5) * .4, g.hor - .03, 70, v3(0, 0, 0)), re = v3(1, 0, 0).applyQuaternion(Spiel.cam.quaternion), L = []; for (let i = 0; i <= 10; i++) L.push(a.clone().lerp(b, i / 10).addScaledVector(re, i && i < 10 ? (Math.random() - .5) * 3.2 : 0));
    g.blitzT.forEach((m, i) => { const a = L[i], b = L[i + 1], d = b.clone().sub(a); m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); });
    g.blitzG.visible = true; g.flash = 1; Snd.buzz(30); donner();
  }
  function licht(g) { g.li = []; Spiel.sc.traverse(o => { if (o.isLight && !g.root.getObjectById(o.id)) g.li.push({ o, i: o.intensity, c: o.color.clone(), gc: o.groundColor?.clone() }); }); const f = Spiel.sc.fog; g.nbAlt = { c: f.color.clone(), n: f.near, f: f.far }; }
  function lichtZurueck(g) { for (const l of g.li || []) { l.o.intensity = l.i; l.o.color.copy(l.c); if (l.gc) l.o.groundColor.copy(l.gc); } const f = Spiel.sc.fog; if (g.nbAlt) { f.color.copy(g.nbAlt.c); f.near = g.nbAlt.n; f.far = g.nbAlt.f; } }
  function gwStart(g) {
    gwUmzug(); licht(g); g.belicht = World.r.toneMappingExposure; gwBuehne(g); const d = gwDaten(), letzt = d.tage[d.tage.length - 1]; g.wid = letzt && WETTER[letzt.w] ? letzt.w : 'neutral'; g.cur = wetterZiel(g.wid); g.ziel = wetterZiel(g.wid); g.flash = 0; g.nb2 = 2; g.him = [new T.Color(), new T.Color()]; g.ut = .45; gwWahl(g);
  }
  function gwWahl(g) {
    g.ph = 'wahl';
    // Wetternamen nur an Wortfugen trennen (Sternen-himmel statt Sternenhim-mel)
    const wtrenn = t => t.replace(/^(Sonnen|Sternen|Regen(?=bogen)|Schnee|Über|Un(?=sicher)|Geborgen|Traurig)/, '$1\u00AD');
    zeig(`<div class="hp-pult hp-hoch"><h2>Wie ist dein Gefühlswetter?</h2><p class="hp-leise">Such dir das Wetter aus, das gerade zu dir passt. Es gibt kein falsches Wetter.</p><div class="hp-wetter">${WIDS.map(id => `<button data-g="w:${id}" style="--bg:${WETTER[id].bg}" class="${g.wid === id ? 'an' : ''}">${wsvg(id)}<b>${wtrenn(WETTER[id].n)}</b><small>${wtrenn(WETTER[id].g)}</small></button>`).join('')}</div>${kn('kal', 'Mein Wetterkalender', 'hell breit')}</div>`);
  }
  function gwDa(g) {
    g.ph = 'da'; const W = WETTER[g.wid], e = gwAntw(g.eintrag), hart = g.wid === 'sturm' || g.wid === 'gewitter';
    zeig(`<div class="hp-pult"><div class="hp-wkopf" style="--bg:${W.bg}">${wsvg(g.wid)}<span><b>${W.n}</b><small>${W.g}</small></span></div><p>${g.wt ? esc(g.wt) : W.t}</p>${g.idee ? `<p class="hp-leise"><b>Kleine Idee:</b> ${esc(g.idee)}</p>` : ''}${hart ? '<p class="hp-hinweis">Wenn dich etwas sehr beschäftigt: Du kannst immer mit Mama, Papa oder einem anderen Erwachsenen reden, dem du vertraust.</p>' : ''}<p class="hp-klein">Wenn du magst, kannst du noch etwas erzählen. Du musst aber nicht.</p><div class="reihe hp-zwei">${kn('warum', e.warum?.length || e.txt ? 'Warum (erzählt)' : 'Erzählen, warum')}${kn('hilft', e.hilft?.length || e.htxt ? 'Was hilft (erzählt)' : 'Was würde helfen?')}</div><div class="reihe hp-zwei">${kn('wahl', 'Anderes Wetter')}${kn('fertig', 'Fertig', 'gelb')}</div></div>`);
  }
  function gwFrage(g, art) {
    g.ph = art; const e = gwAntw(g.eintrag), L = art === 'warum' ? WARUM : HILFT, hab = new Set(e[art] || []), txt = art === 'warum' ? e.txt : e.htxt;
    zeig(`<div class="hp-pult hp-hoch"><h3>${art === 'warum' ? 'Warum fühlst du dich so?' : 'Was würde dir gerade helfen?'}</h3><p class="hp-klein">Tipp an, was passt. Oder schreib etwas. Das bleibt nur hier auf diesem Handy.</p><div class="hp-chips">${L.map(x => `<button class="hp-chip ${hab.has(x) ? 'an' : ''}" data-g="chip:${x}">${x}</button>`).join('')}</div><textarea class="hp-text" maxlength="300" rows="2" placeholder="Wenn du magst …">${esc(txt || '')}</textarea><div class="reihe hp-zwei">${kn('weg', 'Überspringen')}${kn('merk:' + art, 'Fertig', 'gelb')}</div></div>`);
  }
  function gwKal(g, tag) {
    g.ph = 'kal'; const d = gwDaten(), heute = new Date(); heute.setHours(12, 0, 0, 0); const start = new Date(heute); start.setDate(start.getDate() - 27 - ((start.getDay() + 6) % 7 === 6 ? 0 : 6 - (start.getDay() + 6) % 7)); const pro = {};
    const P = gwPriv(); for (const e of d.tage) (pro[e.d] ||= []).push({ ...(P[e.t] || {}), d: e.d, t: e.t, w: e.w });
    let zellen = ''; for (let i = 0; i < 35; i++) { const t = new Date(start); t.setDate(start.getDate() + i); const k = heuteStr(t); if (t > heute && i % 7 === 0) break; const l = pro[k], w = l && l[l.length - 1].w, zukunft = t > heute; zellen += `<button class="hp-tag ${k === heuteStr() ? 'heute' : ''} ${k === tag ? 'an' : ''}" ${zukunft || !l ? 'disabled' : ''} data-g="tag:${k}" style="${w ? `--bg:${WETTER[w].bg}` : ''}"><small>${t.getDate()}</small>${w ? wsvg(w) : ''}</button>`; }
    let mehr = ''; if (tag && pro[tag]) mehr = `<div class="hp-tagdetail">${pro[tag].map(e => `<div><span class="hp-mini" style="--bg:${WETTER[e.w].bg}">${wsvg(e.w)}</span><p><b>${WETTER[e.w].n}</b>${e.warum?.length ? `<br>Warum: ${esc(e.warum.join(', '))}` : ''}${e.txt ? `<br>„${esc(e.txt)}“` : ''}${e.hilft?.length ? `<br>Hilft: ${esc(e.hilft.join(', '))}` : ''}${e.htxt ? `<br>„${esc(e.htxt)}“` : ''}</p></div>`).join('')}</div>`;
    zeig(`<div class="hp-pult hp-ganz"><h2>Mein Wetterkalender</h2><p class="hp-klein">Nur für dich. Jedes Wetter ist gleich schön. Was du dazu erzählt hast, bleibt nur hier auf diesem Handy.</p><div class="hp-kal">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(x => `<i>${x}</i>`).join('')}${zellen}</div>${mehr || '<p class="hp-klein mitte">Tipp auf einen Tag mit Wetter, dann siehst du mehr.</p>'}${kn('zurueck', 'Zurück', 'gelb breit')}</div>`);
  }
  function gwKnopf(g, x, el) {
    const [a, b] = x.split(':');
    if (a === 'chip') { el.classList.toggle('an'); Snd.klack(); return; }
    Snd.klack();
    if (a === 'w') { g.wid = b; g.ziel = wetterZiel(b); g.wt = WTEXT[b] ? zieh('gefuehlswetter', 't-' + b, [WETTER[b].t, ...WTEXT[b]]) : ''; g.idee = WIDEE[b] ? zieh('gefuehlswetter', 'i-' + b, WIDEE[b]) : ''; const d = gwDaten(); if (!g.eintrag) { g.eintrag = { d: heuteStr(), t: Date.now(), w: b }; d.tage.push(g.eintrag); if (d.tage.length > 400) d.tage.shift(); } else g.eintrag.w = b; speichern(); Snd.gut(3); if (b === 'gewitter') g.nb2 = .8; return gwDa(g); }
    if (x === 'warum' || x === 'hilft') return gwFrage(g, x);
    if (a === 'merk') { const p = gwPriv(), e = p[g.eintrag.t] ||= {}, ch = [...Spiel.gui.querySelectorAll('.hp-chip.an')].map(c => c.textContent), t = (Spiel.gui.querySelector('.hp-text')?.value || '').trim().slice(0, 300); if (b === 'warum') { e.warum = ch; e.txt = t; } else { e.hilft = ch; e.htxt = t; } gwPrivSchreib(p); if (b === 'hilft' && (ch.length || t)) toast('Vielleicht magst du das jemandem sagen, dem du vertraust.'); return gwDa(g); }
    if (x === 'weg') return gwDa(g);
    if (x === 'wahl') return gwWahl(g);
    if (x === 'kal') { g.vorher = g.ph; return gwKal(g); }
    if (a === 'tag') return gwKal(g, b);
    if (x === 'zurueck') return g.vorher === 'da' ? gwDa(g) : gwWahl(g);
    if (x === 'fertig') { g.fakt = 'Es gibt kein falsches Wetter und kein falsches Gefühl. Jedes Wetter gehört zu deiner Welt.'; return Spiel.ende(1, 'Danke, dass du dein Wetter gezeigt hast.'); }
  }
  const _c = new T.Color(), _d = new T.Object3D(), _q = new T.Quaternion().setFromEuler(new T.Euler(-PI / 2, 0, 0)), _v = v3(0, 0, 0);
  // Punkt am Himmel: Bildschirm-Koordinaten (-1..1) in eine Entfernung vor der Kamera. So passt der Himmel auf jedes Handy.
  function amHimmel(nx, ny, d, out) { const c = Spiel.cam; return out.set(nx, ny, .5).unproject(c).sub(c.position).normalize().multiplyScalar(d).add(c.position); }
  function himmelStep(g, dt, c) {
    const cam = Spiel.cam, it = _v.set(0, 2.3, -1.3).project(cam).y; g.hor = it; const mitte = (it + .86) / 2;
    amHimmel(-.5, mitte + .04, 100, g.sonne.position); g.sonnK.position.copy(g.sonne.position); for (const m of [g.sonne, g.sonnK, g.mond, g.mondK]) m.quaternion.copy(cam.quaternion); g.sonne.scale.setScalar(36); g.sonnK.scale.setScalar(11);
    amHimmel(.52, mitte + .02, 100, g.mond.position); g.mondK.position.copy(g.mond.position); g.mond.scale.setScalar(19); g.mondK.scale.setScalar(7.5);
    if (c.bogen > .01) { amHimmel(.06, it - .3, 110, g.bogen.position); const R = g.bogen.position.distanceTo(amHimmel(.06, .84, 110, _v)); g.bogen.scale.setScalar(R / 13); g.bogen.quaternion.copy(cam.quaternion); }
    for (const w of g.wolken) { const u = w.userData; u.nx += (.006 + c.wind * .06) * dt; if (u.nx > 1.5) u.nx = -1.5; amHimmel(u.nx, it + (.86 - it) * u.ny, u.d, w.position); }
    if (c.sterne > .01) for (const s of g.sterne) { const P = s.geometry.attributes.position, k = s.geometry.userData.k; for (let i = 0; i < 210; i++) { const n = g.sternNdc[k * 210 + i]; amHimmel(n[0], it - .15 + (1 - it + .15) * n[1], 130, _v); P.setXYZ(i, _v.x, _v.y, _v.z); } P.needsUpdate = true; }
  }
  function gwStep(g, dt) {
    planen(g); pultMass(g, dt); const c = g.cur, z = g.ziel, k = Math.min(1, dt * 1.1), t = g.t, o = g.o;
    for (const n of ZAHLEN) c[n] += (z[n] - c[n]) * k; for (const n of FARBEN) c[n].lerp(z[n], k); c.topS.lerp(z.topS, k); c.botS.lerp(z.botS, k);
    // Blitz und Donner
    g.flash = Math.max(0, (g.flash || 0) - dt * 4); if (g.flash < .6) g.blitzG.visible = false; if (c.blitz > .5) { g.nb2 -= dt; if (g.nb2 < 0) { g.nb2 = 2.5 + Math.random() * 3.5; blitz(g); } }
    if (g.hor === undefined) himmelStep(g, 0, c); const fl = g.flash * c.blitz;
    g.him[0].copy(c.topS).lerp(_c.set('#dcd8ff'), fl * .55); g.him[1].copy(c.botS).lerp(_c.set('#f2f0ff'), fl * .45); Optik.him = g.him;
    const f = Spiel.sc.fog; f.color.copy(c.fog); f.near = c.near; f.far = c.far;
    for (const l of g.li) { if (l.o.isHemisphereLight) { l.o.intensity = c.hemi + fl * .6; l.o.color.copy(l.c).lerp(c.top, .25); } else if (l.o.castShadow) { l.o.intensity = c.sunI + fl * 2.5; l.o.color.copy(c.sunC); } else l.o.intensity = l.i * (c.sunI / 1.5); }
    g.sonne.material.opacity = c.sonne * .85; g.sonnK.material.opacity = c.sonne; g.mond.material.opacity = c.mond * .5; g.mondK.material.opacity = c.mond;
    g.sterne.forEach((s, i) => { s.material.opacity = c.sterne * (.65 + Math.sin(t * (1.3 + i) + i * 2) * .35); s.visible = c.sterne > .01; });
    g.bogen.children.forEach(m => { m.material.opacity = c.bogen * .5; }); g.bogen.visible = c.bogen > .01;
    // Wolken: dunkler bei Regen und Gewitter, ziehen mit dem Wind
    g.wolkM.color.copy(K.col('#ffffff')).lerp(_c.set(K.col('#4a5063')), c.dunkel); g.wolkM.emissiveIntensity = .45 * (1 - c.dunkel) + fl * .8;
    for (const w of g.wolken) { const s = w.userData.s * c.wolken; w.scale.setScalar(Math.max(.001, s)); w.visible = s > .05; } himmelStep(g, dt, c); World.r.toneMappingExposure = g.belicht * (1 - c.dunkel * .42);
    // Regen
    const nr = Math.floor(g.N * c.regen), ws = c.wind; g.rg.count = nr; _d.rotation.set(0, 0, -ws * .45);
    for (let i = 0; i < nr; i++) { const p = g.rp[i]; p[1] -= (9 + ws * 3) * dt; p[0] += ws * 4.5 * dt; if (p[1] < .1) { p[1] = 8 + Math.random() * 2; p[0] = Math.random() * 14 - 7 - ws * 3; p[2] = Math.random() * 12 - 5.5; } _d.position.set(p[0], p[1], p[2]); _d.updateMatrix(); g.rg.setMatrixAt(i, _d.matrix); } g.rg.instanceMatrix.needsUpdate = true;
    if (c.regen > .3 && Math.random() < dt * 6 * c.regen) { const a = Math.random() * PI * 2, r = Math.random() * .7; Spiel.fx.welle(v3(o.teich.x + Math.cos(a) * r, .11, o.teich.z + Math.sin(a) * r), _q, '#ffffff', .3); }
    // Schnee
    const ns = Math.floor(650 * c.schnee), sp2 = g.sn.geometry.attributes.position, A = sp2.array; g.sn.geometry.setDrawRange(0, ns);
    for (let i = 0; i < ns; i++) { A[i * 3 + 1] -= .6 * dt; A[i * 3] += (Math.sin(t * .8 + i) * .25 + c.wind * .8) * dt; if (A[i * 3 + 1] < .1) { A[i * 3 + 1] = 8 + Math.random(); A[i * 3] = Math.random() * 14 - 7; } } sp2.needsUpdate = true;
    // Glühwürmchen oder Glitzer
    g.fu.material.opacity = c.funkeln * (.6 + Math.sin(t * 3) * .3); g.fu.visible = c.funkeln > .02; if (g.fu.visible) { const F = g.fu.geometry.attributes.position; for (let i = 0; i < 60; i++) { F.array[i * 3] += Math.sin(t * .7 + i * 1.3) * dt * .25; F.array[i * 3 + 1] += Math.cos(t * .9 + i) * dt * .15; } F.needsUpdate = true; }
    // Blätter im Sturm
    g.bl.forEach((m, i) => { m.visible = c.blaetter > .05; if (!m.visible) return; m.position.x += (3 + (i % 5)) * dt * c.blaetter; m.position.y += Math.sin(t * 3 + i) * dt * 1.2; m.rotation.set(t * (2 + i % 3), t * 3 + i, t * 1.7); if (m.position.x > 8) { m.position.x = -8; m.position.y = .3 + Math.random() * 3; } });
    // Nebelschwaden
    g.nb.forEach((m, i) => { m.material.opacity = c.nebel * .5; m.visible = c.nebel > .02; m.userData.a += dt * .04 * (i % 2 ? 1 : -1); const r = 2 + i % 3 * 1.4; m.position.x = Math.cos(m.userData.a) * r; m.position.z = Math.sin(m.userData.a) * r; });
    // Baum im Wind, Schnee auf Gras, Dach und Baum, Licht im Fenster
    o.baum.rotation.z = Math.sin(t * (1.2 + c.wind * 3.5)) * (.015 + c.wind * .1) - c.wind * .1; o.baum.rotation.x = Math.sin(t * 1.7) * c.wind * .04; Optik.wind.value += dt * c.wind * 4;
    o.gras.color.copy(K.col('#6fae45')).lerp(_c.set(K.col('#f4f8fc')), c.decke); o.laub.color.copy(K.col('#4f9c40')).lerp(_c.set(K.col('#e8f0f5')), c.decke * .75); o.dach.color.copy(K.col('#d9534f')).lerp(_c.set(K.col('#f4f8fc')), c.decke * .85);
    o.wiese.visible = c.decke < .5; if (g.halmC) o.wiese.material.color.copy(g.halmC).lerp(_c.set(K.col('#4d5a78')), c.dunkel * .75); o.gras.color.lerp(_c.set(K.col('#2f4a3a')), c.dunkel * .55); o.blumen.visible = c.decke < .6; o.wasser.color.copy(c.wasser);
    o.fenster.emissiveIntensity = c.fenster * 1.4; o.licht.intensity = c.fenster * 1.6;
    o.schirm.visible = c.regen > .25; o.kind.userData.pose?.('', t);
  }

  // ================= 04.4 Die zweite Chance =================
  const IGEL = {
    pieks: { n: 'Pieks', fell: '#5b3d26', spitze: '#a07a52', haut: '#e8c29a', schal: '#3d8fe0' },
    mila: { n: 'Mila', fell: '#6f6a66', spitze: '#bdb3a8', haut: '#f0d6bb', schleife: '#ffc928' },
    puenktchen: { n: 'Pünktchen', fell: '#8a5a3a', spitze: '#d6ad80', haut: '#f3d3b0', schleife: '#ff7aa8', gr: .78 },
    papa: { n: 'Papa', fell: '#4a3322', spitze: '#8a6a4c', haut: '#dcb48c', schal: '#2f9a5a', brille: 1, gr: 1.2 },
    mama: { n: 'Mama', fell: '#6a4630', spitze: '#b08a62', haut: '#efcba5', blume: '#ff8fb4', gr: 1.14 },
  };
  function igel(o) {
    const f = new T.Group(), inn = new T.Group(); f.add(inn); const haut = M(o.haut, { roughness: .75 }), fell = M(o.fell, { roughness: .9 }), dk = M('#1d1310', { roughness: .12 }), glanz = M('#ffffff', { e: '#ffffff' });
    const P = (g, x, y, z) => { const q = new T.Group(); q.position.set(x, y, z); g.add(q); return q; };
    sp(inn, haut, .42, [0, .45, .05], [1, .95, 1]); sp(inn, fell, .45, [0, .5, -.07], [1.03, .98, 1]);
    const kopf = P(inn, 0, 0, 0);
    cy(kopf, haut, [.025, .13, .26, 16], [0, .47, .54], [PI / 2, 0, 0]); sp(kopf, dk, .05, [0, .47, .68]);
    const augen = [-1, 1].map(s => { const a = P(kopf, s * .16, .61, .4); sp(a, dk, .055, [0, 0, 0], [1, 1.2, .7]); sp(a, glanz, .017, [.018, .025, .035]); return a; });
    const brauen = [-1, 1].map(s => { const b = P(kopf, s * .16, .71, .4); bx(b, dk, [.1, .025, .03], [0, 0, 0], undefined, .01); return b; });
    for (const s of [-1, 1]) { sp(kopf, M('#ff9fb0', { roughness: .9 }), .055, [s * .25, .47, .37], [1, .6, .4]); sp(kopf, haut, .075, [s * .27, .8, .16], [1, 1, .5]); }
    const mund = P(kopf, 0, .36, .47), lach = new T.Group(); to(lach, dk, [.045, .012, PI], [0, 0, 0], [0, 0, PI]); mund.add(lach); const offen = sp(mund, M('#8a2630'), .04, [0, -.01, 0], [1.2, .9, .5]); offen.visible = false;
    if (o.schal) { to(inn, M(o.schal, { roughness: .95, art: 'stoff' }), [.36, .065], [0, .24, .03], [PI / 2, 0, 0]); bx(inn, M(o.schal, { roughness: .95, art: 'stoff' }), [.12, .24, .05], [.18, .12, .34], [.1, 0, .25], .03); }
    if (o.schleife) { for (const s of [-1, 1]) sp(kopf, M(o.schleife, { roughness: .6 }), .085, [s * .1, .98, .02], [1.2, .75, .45], [0, 0, s * .4]); sp(kopf, M(o.schleife, { roughness: .6 }), .045, [0, .98, .04]); }
    if (o.brille) for (const s of [-1, 1]) to(kopf, M('#2a2a2a', { metalness: .5, roughness: .3 }), [.075, .012], [s * .16, .61, .45]);
    if (o.blume) { for (let i = 0; i < 5; i++) sp(kopf, M(o.blume), .045, [.2 + Math.cos(i * 1.257) * .055, .9, .15 + Math.sin(i * 1.257) * .055]); sp(kopf, M('#ffd84a'), .035, [.2, .92, .15]); }
    const arme = [-1, 1].map(s => { const a = P(inn, s * .36, .4, .17); cp(a, haut, [.055, .12], [0, -.08, 0]); return a; });
    const fuesse = [-1, 1].map(s => { const b = P(inn, s * .17, .06, .14); sp(b, haut, .085, [0, 0, 0], [1, .55, 1.4]); return b; });
    const sta = [], stG = new T.ConeGeometry(.045, .2, 6), C = v3(0, .5, -.07), up = v3(0, 1, 0), stM = [M(o.fell, { roughness: .85 }), M(o.spitze, { roughness: .85 })];
    for (let i = 0; i < 90; i++) { const yy = 1 - (i + .5) / 90 * 2, r = Math.sqrt(1 - yy * yy), th = i * 2.39996, n = v3(Math.cos(th) * r, yy, Math.sin(th) * r); if (n.z > .28 || n.y < -.3 || (n.z > .05 && n.y < .35)) continue; const m = new T.Mesh(stG, stM[i % 3 ? 0 : 1]); m.quaternion.setFromUnitVectors(up, n); m.userData.n = n; m.castShadow = true; inn.add(m); sta.push(m); }
    let st = 0; f.userData.stacheln = k => { st = klemm(k, 0, 1); };
    f.userData.pose = (art, t) => {
      let hop = 0, kx = 0, kz = 0, ax = [0, 0], az = [.25, .25], br = 0, frown = 0, augY = 1, auf = 0, fx = [0, 0], lean = 0;
      if (art === 'wuetend') { hop = Math.abs(Math.sin(t * 9)) * .035; kz = Math.sin(t * 18) * .03; ax = [-.4, -.4]; az = [1.2 + Math.sin(t * 16) * .2, 1.2 - Math.sin(t * 16) * .2]; br = 1; frown = 1; fx = [Math.max(0, Math.sin(t * 9)) * .5, Math.max(0, -Math.sin(t * 9)) * .5]; }
      else if (art === 'schubsen') { lean = .32; ax = [-1.45, -1.45]; az = [.1, .1]; br = 1; frown = 1; auf = 1; }
      else if (art === 'traurig') { kx = .22; br = -1; frown = 1; az = [.1, .1]; augY = .7; }
      else if (art === 'schaemen') { kx = .25; ax = [-2.1, -2.1]; az = [-.5, -.5]; br = -1; frown = 1; }
      else if (art === 'ruhig') { augY = .18; ax = [-.5, -.5]; az = [.1, .1]; inn.scale.y = 1 + Math.sin(t * 1.2) * .035; }
      else if (art === 'jubel') { hop = Math.abs(Math.sin(t * 6)) * .16; az = [2.5, 2.5]; auf = 1; }
      else if (art === 'reden') { ax = [-.5 - Math.sin(t * 5) * .3, -.3]; az = [.5, .3]; auf = Math.sin(t * 13) > 0 ? 1 : 0; }
      else if (art === 'helfen') { lean = .25; ax = [-1.2 + Math.sin(t * 6) * .2, -1.2 - Math.sin(t * 6) * .2]; hop = Math.abs(Math.sin(t * 6)) * .02; }
      else if (art === 'laufen') { hop = Math.abs(Math.sin(t * 11)) * .05; kz = Math.sin(t * 11) * .06; fx = [Math.sin(t * 11) * .6, -Math.sin(t * 11) * .6]; ax = [Math.sin(t * 11) * .5, -Math.sin(t * 11) * .5]; }
      else if (art === 'sitzen') { lean = -.35; hop = -.05; br = -1; frown = 1; az = [.6, .6]; }
      if (art !== 'ruhig') inn.scale.y = 1 + Math.sin(t * 2) * .012;
      const blink = (t + 1.1) % 4.1 < .13 ? .1 : 1; inn.position.y = hop; inn.rotation.set(lean, 0, kz); kopf.rotation.x = kx;
      augen.forEach(a => { a.scale.y = Math.min(augY, blink); }); brauen.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = br > 0 ? s * .5 : br < 0 ? -s * .4 : 0; b.position.y = br > 0 ? .69 : br < 0 ? .73 : .71; });
      lach.rotation.z = frown ? PI : 0; lach.position.y = frown ? -.03 : 0; offen.visible = !!auf; lach.visible = !auf;
      arme.forEach((a, i) => a.rotation.set(ax[i], 0, (i ? 1 : -1) * az[i])); fuesse.forEach((b, i) => { b.rotation.x = -fx[i]; b.position.y = .06 + Math.max(0, fx[i]) * .08; });
      const zit = st > .55 ? (st - .55) * .2 : 0; sta.forEach((m, i) => { const s = .75 + st * .8 + (zit ? Math.sin(t * 40 + i) * zit : 0); m.scale.set(1, s, 1); m.position.copy(C).addScaledVector(m.userData.n, .41 + .1 * s); });
    };
    f.userData.pose('', 0); f.scale.setScalar(o.gr || 1); return f;
  }
  const igelBild = id => World.foto('hp-igel-' + id, () => { const q = igel(IGEL[id]); q.rotation.y = -.3; return q; }, { px: 220 });
  const LAGEN = [
    { id: 'brett', mit: 'mila', deko: 'brett', bild: ['Pieks und Mila spielen ein Brettspiel.', 'Mila gewinnt. Pieks hat verloren.'], tat: 'Pieks wirft das ganze Spiel um.', ruf: 'Doofes Spiel!', nicht: ['Das Spiel umwerfen', '„Doofes Spiel!“ rufen'], fuehl: ['Wut', 'Enttäuschung', 'Traurigkeit', 'Ärger über sich selbst', 'Scham'],
      brauch: [['Trost beim Verlieren', 'Ja. Ich hätte gebraucht, dass jemand sagt: Verlieren ist doof, aber nicht schlimm.'], ['Eine kurze Pause', 'Stimmt. Eine kleine Pause, bevor ich etwas mache.'], ['Dass ich auch mal gewinne', 'Ja, ich wollte so gern gewinnen. Das darf ich mir wünschen.']],
      loes: [['Sagen, dass er enttäuscht ist', 'Oh nein, verloren. Ich bin enttäuscht!', 'Das kenne ich. Willst du noch eine Runde?'], ['Mila gratulieren', 'Grrr, das ärgert mich. Aber: Glückwunsch, Mila!', 'Danke, Pieks! Das war echt fair.'], ['Durchatmen und noch eine Runde fragen', 'Puh. Erst mal tief atmen. Spielen wir noch eine Runde?', 'Ja, gern! Du darfst anfangen.']],
      sorry: 'Mila, es tut mir leid, dass ich das Spiel umgeworfen habe.', antw: 'Danke, Pieks. Ich bin nicht mehr sauer.', heil: 'Tipp das Brett und die Spielfiguren an. Dann kommt alles an seinen Platz zurück.', kaputt: 'tat' },
    { id: 'turm', mit: 'puenktchen', deko: 'turm', bild: ['Pieks hat einen riesigen Turm gebaut.', 'Pünktchen rennt vorbei. Rums! Der Turm fällt um.'], tat: 'Pieks schubst Pünktchen.', ruf: 'Du machst alles kaputt!', nicht: ['Pünktchen schubsen', '„Du machst alles kaputt!“ rufen'], fuehl: ['Wut', 'Enttäuschung', 'Traurigkeit', 'Schreck', 'Ärger über sich selbst'],
      brauch: [['Einen sicheren Bauplatz', 'Ja! Ich hätte gern einen Platz gehabt, wo keiner drüberrennt.'], ['Dass Pünktchen aufpasst', 'Stimmt. Aber Pünktchen hat es ja nicht extra gemacht.'], ['Kurz Zeit zum Wütendsein', 'Ja. Erst mal stampfen statt schubsen.']],
      loes: [['Laut STOPP sagen', 'Stopp! Ich bin gerade richtig wütend!', 'Oh! Entschuldigung, Pieks. Das war aus Versehen.'], ['Sagen, was los ist', 'Mein Turm war mir so wichtig. Ich bin wütend!', 'Das tut mir leid. Bauen wir ihn zusammen wieder auf?'], ['Zusammen neu bauen', 'Grrr! … Puh. Hilfst du mir, ihn wieder aufzubauen?', 'Ja! Ich gebe dir die Steine.']],
      sorry: 'Pünktchen, es tut mir leid, dass ich dich geschubst habe.', antw: 'Schon gut. Und mir tut es leid mit deinem Turm.', heil: 'Helft zusammen: Tipp die Bausteine an. Dann steht der Turm wieder.', kaputt: 'vorher', schubs: 1 },
    { id: 'heft', mit: 'papa', deko: 'heft', bild: ['Pieks hat lange für die Schule geübt.', 'Papa sagt: „Du hast ja gar nicht richtig geübt!“ Das ist ungerecht.'], tat: 'Pieks schreit Papa an und wirft sein Heft auf den Boden.', ruf: 'Du glaubst mir nie!', nicht: ['Papa anschreien', 'Das Heft runterwerfen'], fuehl: ['Wut', 'Ungerecht behandelt', 'Traurigkeit', 'Enttäuschung'],
      brauch: [['Dass Papa ihm glaubt', 'Ja. Ich hätte gebraucht, dass Papa mich erst fragt.'], ['Dass jemand zuhört', 'Genau. Ich wollte erklären, wie viel ich geübt habe.'], ['Einen Moment Ruhe', 'Stimmt. Kurz durchatmen, bevor ich antworte.']],
      loes: [['Sagen: Das fühlt sich ungerecht an', 'Papa, das fühlt sich gerade ungerecht an. Ich habe wirklich geübt.', 'Oh. Danke, dass du es mir sagst. Zeig mal!'], ['Ruhig erklären', 'Ich habe eine ganze Stunde geübt. Ich kann es dir zeigen.', 'Das wusste ich nicht. Entschuldige, Pieks.'], ['Kurz rausgehen und dann reden', 'Ich bin gerade sehr wütend. Ich gehe kurz raus und komme gleich wieder.', 'In Ordnung. Ich warte auf dich.']],
      sorry: 'Papa, es tut mir leid, dass ich dich angeschrien habe.', antw: 'Danke, Pieks. Und mir tut leid, dass ich dir nicht geglaubt habe.', heil: 'Tipp das Heft und die Stifte an. Dann liegen sie wieder auf dem Tisch.', kaputt: 'tat' },
    { id: 'ball', mit: 'mila', deko: 'ball', bild: ['Pieks und Mila spielen Fußball.', 'Mila schießt ein Tor nach dem anderen. Pieks trifft gar nicht.'], tat: 'Pieks schießt den Ball ganz weit weg.', ruf: 'Du schummelst ja!', nicht: ['Den Ball wegschießen', '„Du schummelst!“ rufen'], fuehl: ['Wut', 'Enttäuschung', 'Neid', 'Traurigkeit', 'Ärger über sich selbst'],
      brauch: [['In Ruhe üben dürfen', 'Ja. Ich hätte gern einfach mal ohne Druck geübt.'], ['Dass ihn jemand aufmuntert', 'Stimmt. Ein „Du schaffst das“ hätte mir gutgetan.'], ['Eine Pause', 'Ja. Kurz verschnaufen, dann geht es besser.']],
      loes: [['Sagen, wie er sich fühlt', 'Ich bin enttäuscht. Ich treffe heute gar nicht.', 'Komm, ich zeig dir meinen Trick!'], ['Eine Pause vorschlagen', 'Puh, ich brauche eine kurze Pause. Dann spielen wir weiter?', 'Klar! Trinken wir erst mal was.'], ['Mila loben', 'Grrr … Aber das war echt ein tolles Tor, Mila.', 'Danke! Jetzt bist du dran.']],
      sorry: 'Mila, tut mir leid, dass ich gesagt habe, du schummelst.', antw: 'Danke. Das hat mich traurig gemacht. Jetzt ist es wieder gut.', heil: 'Tipp den Ball an. Dann holt Pieks ihn zurück.', kaputt: 'tat' },
    { id: 'bild', mit: 'puenktchen', deko: 'bild', bild: ['Pieks malt ein schönes Bild.', 'Pünktchen stößt aus Versehen an. Ein großer Klecks!'], tat: 'Pieks wirft das Bild und die Farben um.', ruf: 'Wegen dir ist alles kaputt!', nicht: ['Alles umwerfen', '„Wegen dir!“ rufen'], fuehl: ['Wut', 'Traurigkeit', 'Enttäuschung', 'Schreck'],
      brauch: [['Dass sein Bild sicher ist', 'Ja. Mein Bild war mir so wichtig.'], ['Dass jemand hilft', 'Stimmt. Vielleicht kann man den Klecks noch retten.'], ['Zeit zum Traurigsein', 'Ja. Erst traurig sein dürfen, dann weitermachen.']],
      loes: [['Sagen, dass er traurig ist', 'Oh nein, mein Bild! Ich bin traurig und wütend.', 'Das tut mir leid. Das war wirklich aus Versehen.'], ['Aus dem Klecks etwas Neues malen', 'Hm … der Klecks sieht aus wie ein kleiner Igel! Ich male ihn einfach weiter.', 'Wow, das ist ja noch schöner!'], ['Um Hilfe bitten', 'Kannst du mir helfen? Mein Bild hat einen Klecks.', 'Klar! Wir retten es zusammen.']],
      sorry: 'Pünktchen, es tut mir leid, dass ich so geschimpft habe.', antw: 'Ist schon gut. Malen wir zusammen?', heil: 'Tipp das Bild und die Farbtöpfe an. Dann steht alles wieder.', kaputt: 'tat' },
    { id: 'kuchen', mit: 'mama', deko: 'kuchen', bild: ['Mama hat einen glutenfreien Kuchen gebacken.', 'Mama sagt: „Er muss noch zehn Minuten abkühlen.“'], tat: 'Pieks haut auf den Tisch. Becher und Teller fallen runter.', ruf: 'Ich will aber JETZT!', nicht: ['Auf den Tisch hauen', 'Mama anschreien'], fuehl: ['Ungeduld', 'Wut', 'Hunger', 'Ärger über sich selbst'],
      brauch: [['Etwas zum Zeitvertreib', 'Ja! Warten ist leichter, wenn man etwas zu tun hat.'], ['Einen kleinen Snack', 'Stimmt. Mit Hunger ist Warten doppelt schwer.'], ['Wissen, wie lange es dauert', 'Ja. Zehn Minuten, das ist ja gar nicht so lang.']],
      loes: [['Bis zehn zählen', 'Eins, zwei, drei … Warten ist schwer! … zehn. Geht schon besser.', 'Gut gemacht. Gleich ist er so weit.'], ['Sagen: Warten fällt mir schwer', 'Mama, Warten fällt mir gerade richtig schwer.', 'Das verstehe ich. Wollen wir solange den Tisch decken?'], ['Etwas anderes machen', 'Ich male solange ein Bild für dich.', 'Oh, wie schön! Dann vergeht die Zeit ganz schnell.']],
      sorry: 'Mama, es tut mir leid, dass ich so laut war.', antw: 'Danke, mein Schatz. Warten ist manchmal wirklich schwer.', heil: 'Tipp den Becher, den Teller und den Löffel an. Dann steht alles wieder auf dem Tisch.', kaputt: 'tat' },
    { id: 'sand', mit: 'mila', deko: 'sand', bild: ['Mila baut eine Sandburg.', 'Pieks möchte mitspielen. Aber keiner fragt ihn.'], tat: 'Pieks tritt die Sandburg kaputt.', ruf: 'Deine Burg ist sowieso doof!', nicht: ['Die Burg kaputt treten', '„Deine Burg ist doof!“ rufen'], fuehl: ['Traurigkeit', 'Wut', 'Eifersucht', 'Einsamkeit'],
      brauch: [['Mitspielen dürfen', 'Ja. Ich wollte so gern dabei sein.'], ['Dass ihn jemand fragt', 'Stimmt. Ich hätte mich gefreut, wenn Mila mich fragt.'], ['Mut zum Fragen', 'Ja. Ich hätte auch selbst fragen können.']],
      loes: [['Fragen: Darf ich mitbauen?', 'Darf ich mitbauen? Ich kann gut Türme machen.', 'Klar! Du machst die Türme.'], ['Sagen, wie er sich fühlt', 'Ich fühle mich allein. Ich möchte auch mitspielen.', 'Oh, das wusste ich nicht. Komm her!'], ['Etwas Eigenes anfangen', 'Ich buddle hier einen Graben. Vielleicht wird das ein Burggraben.', 'Ein Burggraben? Den brauchen wir! Bau mit!']],
      sorry: 'Mila, es tut mir leid, dass ich deine Burg kaputt gemacht habe.', antw: 'Danke. Hilfst du mir, sie wieder aufzubauen?', heil: 'Tipp die Teile der Sandburg an. Dann baut ihr sie zusammen wieder auf.', kaputt: 'tat' },
    // Vielfalt: weitere Lagen (nutzen die vorhandenen Kulissen und Igel)
    { id: 'brett2', mit: 'puenktchen', deko: 'brett', bild: ['Pieks und Pünktchen spielen „Igel, ärgere dich nicht“.', 'Pünktchen wirft Pieks kurz vor dem Ziel raus.'], tat: 'Pieks fegt alle Figuren vom Brett.', ruf: 'Ich spiel nie wieder mit dir!', nicht: ['Die Figuren wegfegen', '„Ich spiel nie wieder mit dir!“ rufen'], fuehl: ['Wut', 'Enttäuschung', 'Ärger', 'Traurigkeit', 'Ungeduld'],
      brauch: [['Wissen, dass Rauswerfen zum Spiel gehört', 'Ja. Rauswerfen ist doof, aber es gehört zum Spiel. Das hätte ich mir vorher sagen können.'], ['Einen Moment zum Schnaufen', 'Stimmt. Erst mal schnaufen, dann weiterspielen.'], ['Jemanden, der mitfühlt', 'Ja. Ein „Oh nein, so kurz vor dem Ziel!“ hätte mir gutgetan.']],
      loes: [['Sagen, dass es ihn ärgert', 'Grrr, so kurz vor dem Ziel! Das ärgert mich gerade.', 'Oh ja, das ist echt ärgerlich. Du holst bestimmt auf!'], ['Tief atmen und weiterwürfeln', 'Puh. Tief atmen. Okay, ich würfle weiter.', 'Super! Jetzt bist du dran.'], ['Eine Pause vorschlagen', 'Ich brauche kurz eine Pause. Spielen wir gleich weiter?', 'Klar, ich warte auf dich.']],
      sorry: 'Pünktchen, es tut mir leid, dass ich die Figuren weggefegt habe.', antw: 'Danke, Pieks. Stellen wir sie zusammen wieder auf?', heil: 'Tipp das Brett und die Figuren an. Dann ist alles wieder an seinem Platz.', kaputt: 'tat' },
    { id: 'turm2', mit: 'papa', deko: 'turm', bild: ['Pieks baut einen tollen Turm.', 'Papa sagt: „Aufräumen! Gleich gibt es Abendessen.“'], tat: 'Pieks wirft die Bausteine durchs Zimmer.', ruf: 'Nie darf ich zu Ende bauen!', nicht: ['Die Bausteine werfen', '„Nie darf ich!“ rufen'], fuehl: ['Wut', 'Enttäuschung', 'Ungeduld', 'Traurigkeit'],
      brauch: [['Eine kleine Vorwarnung', 'Ja! Wenn Papa fünf Minuten vorher Bescheid gesagt hätte, wäre es leichter gewesen.'], ['Den Turm stehen lassen dürfen', 'Stimmt. Ich hätte ihn gern bis morgen stehen lassen.'], ['Dass Papa sieht, wie toll der Turm ist', 'Ja. Ich wollte ihn Papa so gern zeigen.']],
      loes: [['Fragen, ob der Turm stehen bleiben darf', 'Papa, darf mein Turm bis morgen stehen bleiben?', 'Na klar! Wir stellen ihn ins Regal.'], ['Sagen, dass es schwerfällt', 'Papa, aufhören fällt mir gerade richtig schwer.', 'Das verstehe ich. Noch zwei Steine, dann essen wir?'], ['Ein Foto vom Turm machen', 'Machst du ein Foto von meinem Turm? Dann kann ich aufräumen.', 'Gute Idee! Bitte lächeln, Turm!']],
      sorry: 'Papa, es tut mir leid, dass ich die Steine geworfen habe.', antw: 'Danke, Pieks. Aufhören ist manchmal echt schwer.', heil: 'Tipp die Bausteine an. Dann steht der Turm wieder.', kaputt: 'tat' },
    { id: 'heft2', mit: 'mama', deko: 'heft', bild: ['Pieks macht Hausaufgaben.', 'Mama sagt: „Die Aufgabe stimmt leider noch nicht. Magst du sie nochmal machen?“'], tat: 'Pieks zerknüllt das Blatt und wirft die Stifte weg.', ruf: 'Ich bin einfach zu blöd!', nicht: ['Die Stifte wegwerfen', '„Ich bin zu blöd!“ rufen'], fuehl: ['Frust', 'Wut', 'Traurigkeit', 'Ärger über sich selbst', 'Müdigkeit'],
      brauch: [['Eine kleine Pause', 'Ja. Mein Kopf war schon ganz voll.'], ['Hilfe bei der Aufgabe', 'Stimmt. Allein kam ich nicht weiter.'], ['Einen lieben Satz', 'Ja. „Fehler sind zum Lernen da“ hätte mir gutgetan.']],
      loes: [['Um Hilfe bitten', 'Mama, ich verstehe die Aufgabe nicht. Hilfst du mir?', 'Klar. Wir schauen sie uns zusammen an.'], ['Sagen, dass es frustriert', 'Ich bin frustriert. Ich habe mir so viel Mühe gegeben.', 'Das sehe ich. Das ist auch frustrierend.'], ['Kurz Pause machen', 'Ich mache fünf Minuten Pause und probiere es dann nochmal.', 'Gute Idee. Magst du ein Glas Wasser?']],
      sorry: 'Mama, es tut mir leid, dass ich die Stifte weggeworfen habe.', antw: 'Danke, Pieks. Und du bist überhaupt nicht blöd.', heil: 'Tipp das Heft und die Stifte an. Dann liegen sie wieder auf dem Tisch.', kaputt: 'tat' },
    { id: 'ball2', mit: 'puenktchen', deko: 'ball', bild: ['Pieks und Pünktchen spielen Ball.', 'Pünktchen will den Ball gar nicht mehr hergeben.'], tat: 'Pieks reißt Pünktchen den Ball weg und kickt ihn ins Gebüsch.', ruf: 'Gib her, du Ballklauer!', nicht: ['Den Ball wegreißen', '„Ballklauer!“ rufen'], fuehl: ['Wut', 'Ungeduld', 'Ungerecht behandelt', 'Enttäuschung'],
      brauch: [['Eine faire Regel', 'Ja! Zum Beispiel: Jeder darf fünfmal, dann wird gewechselt.'], ['Dass Pünktchen ihm zuhört', 'Stimmt. Ich hätte es ihr in Ruhe sagen können.'], ['Hilfe von einem Großen', 'Ja. Mama hätte uns beim Abwechseln helfen können.']],
      loes: [['Eine Regel vorschlagen', 'Wollen wir abwechseln? Jeder darf fünfmal.', 'Okay! Du fängst an.'], ['Sagen, was ihn stört', 'Ich möchte auch mal den Ball haben. Das ist mir wichtig.', 'Oh, Entschuldigung. Hier, fang!'], ['Um Hilfe bitten', 'Mama, hilfst du uns beim Abwechseln?', 'Gern. Ich zähle mit.']],
      sorry: 'Pünktchen, es tut mir leid, dass ich dir den Ball weggerissen habe.', antw: 'Schon gut. Ich gebe ihn dir jetzt öfter.', heil: 'Tipp den Ball an. Dann holt Pieks ihn aus dem Gebüsch zurück.', kaputt: 'tat' },
    { id: 'bild2', mit: 'mila', deko: 'bild', bild: ['Pieks zeigt Mila sein neues Bild.', 'Mila sagt: „Das sieht aber komisch aus.“'], tat: 'Pieks wirft die Staffelei und die Farben um.', ruf: 'Du findest sowieso alles doof!', nicht: ['Alles umwerfen', '„Du findest alles doof!“ rufen'], fuehl: ['Gekränkt', 'Wut', 'Traurigkeit', 'Scham', 'Enttäuschung'],
      brauch: [['Dass Mila freundlicher fragt', 'Ja. Sie hätte fragen können: „Was ist das?“'], ['Selbst stolz sein dürfen', 'Stimmt. Ich mag mein Bild. Das darf ich auch.'], ['Einen Moment zum Durchatmen', 'Ja. Das hat wehgetan. Erst atmen hätte geholfen.']],
      loes: [['Sagen, dass es wehtut', 'Das hat mich gekränkt. Ich habe mir viel Mühe gegeben.', 'Oh, das wollte ich nicht. Erzähl mir, was du gemalt hast.'], ['Erklären, was es ist', 'Das ist ein fliegender Igel im Mondlicht!', 'Ach so! Jetzt sehe ich es. Das ist ja toll!'], ['Sich selbst Mut machen', 'Mir gefällt mein Bild. Und das reicht.', 'Du hast recht. Es ist ja dein Bild.']],
      sorry: 'Mila, es tut mir leid, dass ich so geschimpft habe.', antw: 'Und mir tut es leid, dass ich „komisch“ gesagt habe.', heil: 'Tipp das Bild und die Farbtöpfe an. Dann steht alles wieder.', kaputt: 'tat' },
    { id: 'kakao', mit: 'papa', deko: 'kuchen', bild: ['Papa und Pieks frühstücken zusammen.', 'Papa sagt: „Der Kakao ist leider alle.“'], tat: 'Pieks schiebt Becher und Teller vom Tisch.', ruf: 'Nie gibt es, was ich will!', nicht: ['Das Geschirr runterschieben', '„Nie gibt es, was ich will!“ rufen'], fuehl: ['Enttäuschung', 'Wut', 'Müdigkeit', 'Hunger'],
      brauch: [['Etwas anderes Leckeres', 'Ja. Vielleicht hätte mir auch warme Milch mit Honig geschmeckt.'], ['Erst mal richtig wach werden', 'Stimmt. Morgens bin ich schnell brummig.'], ['Dass Papa versteht, wie sehr er sich gefreut hat', 'Ja. Ich hatte mich so auf den Kakao gefreut.']],
      loes: [['Sagen, dass er enttäuscht ist', 'Oh nein. Ich bin enttäuscht. Ich hatte mich so gefreut.', 'Das verstehe ich. Wir schreiben Kakao auf den Einkaufszettel.'], ['Nach etwas anderem fragen', 'Gibt es vielleicht warme Milch mit Honig?', 'Na klar, kommt sofort!'], ['Bis zehn zählen', 'Eins, zwei, drei … zehn. Okay. Morgen gibt es wieder Kakao.', 'Genau. Gut gemacht, Pieks.']],
      sorry: 'Papa, es tut mir leid, dass ich das Geschirr runtergeschoben habe.', antw: 'Danke, Pieks. Enttäuscht sein ist okay. Komm, wir räumen zusammen auf.', heil: 'Tipp den Becher, den Teller und den Löffel an. Dann steht alles wieder auf dem Tisch.', kaputt: 'tat' },
    { id: 'sand2', mit: 'puenktchen', deko: 'sand', bild: ['Pieks baut eine große Sandburg.', 'Pünktchen will mitbauen und setzt einfach einen Turm darauf.'], tat: 'Pieks haut die ganze Burg kaputt.', ruf: 'Das ist MEINE Burg!', nicht: ['Die Burg kaputt hauen', 'Pünktchen anschreien'], fuehl: ['Wut', 'Ärger', 'Enttäuschung', 'Ganz durcheinander'],
      brauch: [['Gefragt werden', 'Ja. Ich hätte gern gehabt, dass Pünktchen erst fragt.'], ['Ein eigenes Stück Burg', 'Stimmt. Ich hätte einen Teil nur für mich gebraucht.'], ['Kurz Zeit zum Überlegen', 'Ja. Vielleicht wäre ihr Turm sogar schön gewesen.']],
      loes: [['Sagen, was er sich wünscht', 'Frag mich bitte vorher, bevor du an meiner Burg baust.', 'Okay. Darf ich mitbauen?'], ['Aufteilen', 'Du baust links, ich baue rechts. Dann wird es eine Doppelburg!', 'Eine Doppelburg! Super Idee!'], ['Erst atmen, dann reden', 'Puh … erst mal atmen. Okay. Was wolltest du bauen?', 'Einen Turm für die Igel-Prinzessin!']],
      sorry: 'Pünktchen, es tut mir leid, dass ich die Burg kaputt gehauen habe.', antw: 'Danke. Bauen wir zusammen eine neue?', heil: 'Tipp die Teile der Sandburg an. Dann baut ihr sie zusammen wieder auf.', kaputt: 'tat' },
  ];
  // Vielfalt: Fassungen für Merksätze und Pieks' Sätze je Schritt, reihum ohne Wiederholung. $ = Einsetzung, # = Name
  const MERKV = {
    1: ['Deine Gefühle sind erlaubt.', 'Alle Gefühle dürfen da sein.', 'Gefühle sind wie Wetter: Sie kommen und gehen.'],
    2: ['Du darfst wütend sein.', 'Wut ist ein ganz normales Gefühl.', 'Wut darf da sein. Wie man damit umgeht, kann man üben.'],
    3: ['Du bist kein schlechter Mensch, weil du wütend geworden bist.', 'Ein Wutmoment macht dich nicht zu einem schlechten Menschen.', 'Du bist viel mehr als dein schwierigster Moment.'],
    4: ['Du kannst lernen, mit deinen Gefühlen umzugehen.', 'Mit Gefühlen umgehen kann man üben, wie Fahrradfahren.', 'Wer weiß, was er braucht, kann besser für sich sorgen.'],
    6: ['Du darfst Fehler machen.', 'Fehler gehören zum Leben dazu.', 'Jeder macht Fehler. Wirklich jeder.'],
    7: ['Ein Fehler verändert nicht deinen Wert.', 'Etwas wiedergutmachen fühlt sich gut an.', 'Du bist wertvoll, auch nach einem Fehler.'],
    8: ['Auch wenn du wütend bist, bist du liebenswert.', 'Du darfst lieb zu dir selbst sein.', 'Sich selbst verzeihen ist mutig.'],
    9: ['Du kannst es beim nächsten Mal anders versuchen.', 'Jeder neue Versuch ist eine neue Chance.', 'Beim nächsten Mal weißt du schon mehr.'],
  };
  const ZC = {
    p1: ['In mir ist alles durcheinander. Was fühle ich da eigentlich?', 'Mein Bauch grummelt ganz komisch. Welches Gefühl ist das?', 'Ich weiß gar nicht genau, wie ich mich fühle. Hilfst du mir?'],
    p2: ['Meine Stacheln stehen immer noch hoch. Hilfst du mir, ruhig zu werden?', 'Ich bin noch ganz aufgeplustert. Wollen wir zusammen ruhig werden?', 'Puh, mein Herz klopft noch so schnell. Hilfst du mir runterzukommen?'],
    p3: ['Was ist da eigentlich passiert?', 'Lass uns mal zurückspulen. Was war da los?', 'Ich will verstehen, was passiert ist.'],
    p4: ['Was hätte ich in dem Moment gebraucht?', 'Was hätte mir da geholfen?', 'Was hätte ich mir in dem Moment gewünscht?'],
    p5: ['Was könnte ich beim nächsten Mal machen, wenn die Wut kommt?', 'Wenn das wieder passiert: Was mache ich dann?', 'Welche Idee probiere ich beim nächsten Mal?'],
    p8: ['Ich ärgere mich immer noch über mich selbst. Ich war so gemein.', 'Ich schäme mich ein bisschen. Bin ich jetzt ein schlechter Igel?', 'Ich denke immer noch daran, was ich gemacht habe. Das fühlt sich schwer an.'],
    g1: ['Ja … $. Danke, #. Man kann viele Gefühle auf einmal haben.', '$ … stimmt. Jetzt, wo ich es weiß, ist es weniger durcheinander.', 'Ja, genau: $. Gefühle mit Namen machen weniger Angst. Danke, #.'],
    g2: ['Puh. Meine Stacheln liegen wieder. Wütend sein war okay. Jetzt bin ich ruhiger.', 'Aaah, schon besser. Meine Stacheln sind wieder weich.', 'Danke! Mein Herz klopft wieder langsam. Jetzt kann ich nachdenken.'],
    g3wut: ['Wütend sein ist in Ordnung! Nicht okay war nur, was ich dann gemacht habe.', 'Stimmt, wütend sein darf ich. Das Gefühl ist nicht das Problem.', 'Genau! Die Wut war okay. Nur wie ich mit ihr umgehe, muss ich noch üben.'],
    g3: ['Stimmt. Das war nicht fair. Aber wütend sein durfte ich trotzdem.', 'Ja, das war nicht okay. Gut, dass ich es jetzt weiß.', 'Stimmt. Das mache ich nächstes Mal anders. Das Gefühl selbst war aber erlaubt.'],
    g5: ['Gute Idee! Das probiere ich: $.', 'Oh ja! $. Das merke ich mir.', 'Das klingt gut: $. Das mache ich beim nächsten Mal.'],
    g8: ['Danke, #. Ich verzeihe mir. Ich bin okay, auch mit meinen Fehlern.', 'Danke, #. Das wärmt mich von innen. Ich bin ein guter Igel, auch wenn ich mal wütend werde.', 'Oh, #. Das tut so gut. Ich darf mir verzeihen.'],
    neu: ['Ich habe es anders gemacht! Wütend war ich trotzdem. Das darf ich ja. Danke, dass du mir geholfen hast, #.', 'Es hat geklappt! Die Wut war da, und ich bin trotzdem lieb geblieben. Danke, #!', 'Juhu! Mit deiner Idee war es viel leichter. Danke, #!'],
    fakt: ['Fehler gehören dazu. Man darf wütend sein und kann es beim nächsten Mal anders versuchen.', 'Wut ist erlaubt. Was man dann tut, kann man üben.', 'Nach einem Fehler kann man etwas wiedergutmachen und sich selbst verzeihen.', 'Ein neuer Versuch ist immer möglich.'],
  };
  const MERK = ['', 'Deine Gefühle sind erlaubt.', 'Du darfst wütend sein.', 'Du bist kein schlechter Mensch, weil du wütend geworden bist.', 'Du kannst lernen, mit deinen Gefühlen umzugehen.', '', 'Du darfst Fehler machen.', 'Ein Fehler verändert nicht deinen Wert.', 'Auch wenn du wütend bist, bist du liebenswert.', 'Du kannst es beim nächsten Mal anders versuchen.'];
  const STITEL = ['', 'Gefühle verstehen', 'Sich beruhigen', 'Nachdenken', 'Was hätte geholfen?', 'Eine Lösung finden', 'Sich entschuldigen?', 'Wiedergutmachen', 'Sich selbst verzeihen', 'Neuer Versuch'];
  // Kulissen-Teile, die herumfliegen und wieder an ihren Platz kommen
  function teil(d, p, bau, boden = .05, r = [0, 0, 0]) { const q = new T.Group(); q.position.set(...p); q.rotation.set(...r); bau(q); d.add(q); q.userData = { home: q.position.clone(), hq: q.quaternion.clone(), boden, v: v3(0, 0, 0), w: v3(0, 0, 0), fl: 0, heim: 0 }; d.userData.teile.push(q); return q; }
  function deko(art) {
    const d = new T.Group(), F = ['#ef5d60', '#ffd84a', '#4f9be8', '#5cc06a', '#9b7ad6', '#f5a623']; d.userData.teile = [];
    const tisch = (h = .42) => { bx(d, '#c98a4a', [1, .05, .6], [0, h, 0], undefined, .02); for (const [x, z] of [[-.42, -.24], [.42, -.24], [-.42, .24], [.42, .24]]) bx(d, '#a8743f', [.05, h, .05], [x, h / 2, z], undefined, .015); return h + .025; };
    if (art === 'brett') { const tx = K.tex(256, 256, (c, w) => { c.fillStyle = '#fff6e0'; c.fillRect(0, 0, w, w); F.slice(0, 4).forEach((f, i) => { c.fillStyle = f; c.fillRect(i % 2 * 160 + 8, (i > 1) * 160 + 8, 88, 88); }); c.fillStyle = '#c9b48a'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(128, 30 + i * 25, 7, 0, 7); c.fill(); c.beginPath(); c.arc(30 + i * 25, 128, 7, 0, 7); c.fill(); } }); teil(d, [0, .03, 0], q => { bx(q, '#a8743f', [.8, .04, .8], [0, 0, 0], undefined, .01); const m = new T.Mesh(new T.PlaneGeometry(.76, .76), new T.MeshStandardMaterial({ map: tx, roughness: .8 })); m.rotation.x = -PI / 2; m.position.y = .021; q.add(m); }, .02); for (let i = 0; i < 7; i++) teil(d, [Math.cos(i * .9) * .25, .1, Math.sin(i * .9) * .25], q => { cy(q, F[i % 4], [.02, .045, .1, 12], [0, 0, 0]); sp(q, F[i % 4], .035, [0, .065, 0]); }, .05); teil(d, [.12, .09, .14], q => { bx(q, '#ffffff', [.08, .08, .08], [0, 0, 0], undefined, .015); }, .04); }
    if (art === 'turm') { for (let i = 0; i < 7; i++) teil(d, [Math.sin(i * 2) * .02, .11 + i * .21, 0], q => bx(q, F[i % 6], [.22, .21, .22], [0, 0, 0], undefined, .025), .105, [0, i * .4, 0]); teil(d, [0, 1.6, 0], q => cy(q, '#ef5d60', [.001, .17, .24, 4], [0, 0, 0], [0, PI / 4, 0]), .1); }
    if (art === 'heft') { const y = tisch(); teil(d, [-.1, y + .02, 0], q => { bx(q, '#3d8fe0', [.36, .03, .26], [0, 0, 0], undefined, .01); bx(q, '#ffffff', [.33, .025, .24], [0, .018, 0], undefined, .005); }, .03, [0, .3, 0]); for (let i = 0; i < 3; i++) teil(d, [.22 + i * .05, y + .015, .05 - i * .06], q => cy(q, F[i * 2], [.012, .012, .22, 8], [0, 0, 0], [0, 0, PI / 2]), .015, [0, .5 + i * .3, 0]); }
    if (art === 'ball') { const tx = K.tex(128, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1d2b53'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc((i * 37) % w, (i * 23) % h, 9, 0, 7); c.fill(); } }); teil(d, [0, .14, .1], q => { const m = new T.Mesh(new T.SphereGeometry(.14, 20, 14), new T.MeshStandardMaterial({ map: tx, roughness: .5 })); m.castShadow = true; q.add(m); }, .14); for (const z of [-.5, .3]) { cy(d, '#ff8a2a', [.02, .07, .3, 10], [1.7, .15, z]); } bx(d, '#ffffff', [.04, .04, .8], [1.7, .32, -.1], undefined, .01); }
    if (art === 'bild') { for (const [x, r] of [[-.2, .12], [.2, -.12]]) bx(d, '#a8743f', [.04, 1, .04], [x, .5, 0], [0, 0, r], .01); bx(d, '#a8743f', [.04, .9, .04], [0, .45, -.22], [.3, 0, 0], .01); bx(d, '#8e5c31', [.56, .04, .08], [0, .42, .04], undefined, .01);
      const tx = K.tex(200, 160, (c, w, h) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h); c.fillStyle = '#7cc8f0'; c.fillRect(0, 0, w, 90); c.fillStyle = '#6fbf4f'; c.fillRect(0, 110, w, 50); c.fillStyle = '#ffd84a'; c.beginPath(); c.arc(160, 34, 20, 0, 7); c.fill(); c.strokeStyle = '#3f8a34'; c.lineWidth = 5; c.beginPath(); c.moveTo(70, 140); c.lineTo(70, 90); c.stroke(); c.fillStyle = '#ef5d60'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(70 + Math.cos(i) * 14, 80 + Math.sin(i) * 14, 10, 0, 7); c.fill(); } c.fillStyle = '#5b3d26'; c.beginPath(); c.ellipse(120, 120, 26, 16, .3, 0, 7); c.fill(); c.beginPath(); c.arc(140, 104, 9, 0, 7); c.fill(); });
      teil(d, [0, .66, .05], q => { const m = new T.Mesh(new T.PlaneGeometry(.5, .4), new T.MeshStandardMaterial({ map: tx, roughness: .9, side: T.DoubleSide })); m.castShadow = true; q.add(m); }, .02, [-.08, 0, 0]); for (let i = 0; i < 3; i++) teil(d, [-.42 + i * .14, .06, .25], q => { cy(q, '#ffffff', [.05, .05, .12, 14], [0, 0, 0]); cy(q, F[i * 2], [.045, .045, .02, 14], [0, .055, 0]); }, .06); }
    if (art === 'kuchen') { const y = tisch(); cy(d, '#d9a35c', [.17, .17, .1, 24], [-.15, y + .07, 0]); cy(d, '#fff4e2', [.17, .17, .025, 24], [-.15, y + .13, 0]); for (let i = 0; i < 6; i++) sp(d, '#e8473f', .025, [-.15 + Math.cos(i) * .11, y + .15, Math.sin(i) * .11]); cy(d, '#ffffff', [.22, .2, .02, 24], [-.15, y + .01, 0]);
      teil(d, [.25, y + .06, .05], q => { cy(q, '#3d8fe0', [.05, .045, .12, 16], [0, 0, 0]); to(q, '#3d8fe0', [.035, .01], [.055, 0, 0]); }, .05); teil(d, [.32, y + .01, -.15], q => cy(q, '#ffffff', [.09, .08, .015, 20], [0, 0, 0]), .01); teil(d, [.18, y + .01, -.2], q => bx(q, K.STEEL, [.14, .01, .02], [0, 0, 0], undefined, .004), .01, [0, .5, 0]); }
    if (art === 'sand') { const s = c => M(c, { roughness: 1 }); cy(d, s('#e8cf96'), [.7, .8, .06, 24], [0, .03, 0]); teil(d, [0, .16, 0], q => cy(q, s('#dcbf80'), [.2, .24, .22, 16], [0, 0, 0]), .11); for (let i = 0; i < 3; i++) teil(d, [Math.cos(i * 2.1) * .2, .34, Math.sin(i * 2.1) * .2], q => { cy(q, s('#d9bb7a'), [.07, .08, .18, 12], [0, 0, 0]); cy(q, s('#d1b06e'), [.001, .08, .1, 12], [0, .13, 0]); }, .09); teil(d, [.45, .12, .3], q => { cy(q, '#ef5d60', [.1, .08, .18, 16], [0, 0, 0]); to(q, '#ef5d60', [.09, .008, PI], [0, .06, 0]); }, .09); teil(d, [-.45, .03, .3], q => { bx(q, '#ffd84a', [.08, .02, .12], [0, 0, 0], undefined, .01); cy(q, '#4f9be8', [.012, .012, .25, 6], [0, 0, .17], [PI / 2, 0, 0]); }, .02); }
    return d;
  }
  /* Die Teile fliegen so, dass sie vorne zwischen den Igeln landen: dort verdeckt sie niemand und man kann sie gut antippen */
  function kaputt(d, richt) { const L = d.userData.teile, n = L.length; L.forEach((q, i) => { const u = q.userData; u.fl = 1; u.heim = 0; const vy = 1.6 + Math.random() * 2.2, t = (vy + Math.sqrt(vy * vy + 2 * 9.8 * Math.max(0, q.position.y - u.boden))) / 9.8, k = n > 1 ? i / (n - 1) : .5, tx = (richt > 0 ? k : 1 - k) * .95 - .45 + (Math.random() - .5) * .1 - d.position.x, tz = .55 + Math.random() * .35 - d.position.z; u.v.set((tx - q.position.x) / t, vy, (tz - q.position.z) / t); u.w.set(Math.random() * 8 - 4, 0, Math.random() * 8 - 4); }); }
  function teileStep(d, dt) {
    for (const q of d.userData.teile) {
      const u = q.userData; if (u.heim) { const k = Math.min(1, dt * 5); q.position.lerp(u.home, k); q.quaternion.slerp(u.hq, k); if (q.position.distanceTo(u.home) < .004) { q.position.copy(u.home); q.quaternion.copy(u.hq); u.heim = 0; } continue; }
      if (!u.fl) continue; u.v.y -= 9.8 * dt; q.position.addScaledVector(u.v, dt); q.rotation.x += u.w.x * dt; q.rotation.z += u.w.z * dt; if (Math.hypot(q.position.x, q.position.z) > 2.6) { q.position.x *= .99; q.position.z *= .99; u.v.x *= -.3; u.v.z *= -.3; }
      if (q.position.y < u.boden) { q.position.y = u.boden; u.v.multiplyScalar(.4); u.v.y = Math.abs(u.v.y) * .3; u.w.multiplyScalar(.5); if (u.v.length() < .3) u.fl = 0; }
    }
  }
  const weg = q => q.position.distanceTo(q.userData.home) > .05 || q.quaternion.angleTo(q.userData.hq) > .1;
  function zcBuehne(g) {
    const q = new T.Group(); Spiel.rasen(g.root);
    for (const [x, z, s] of [[-4.6, -4, 1.3], [4.8, -4.6, 1.4], [-1.6, -6.6, 1.5], [2.2, -7.2, 1.6], [-7.2, -2.6, 1.5], [7.6, -2.2, 1.4]]) K.tree(q, x, z, s);
    for (const [x, z, s, c] of [[-2.9, -2.7, .7, '#ef7a9a'], [3.2, -2.9, .8, '#ffd84a'], [-4.3, -1.2, .8, '#ffffff'], [4.6, -1, .7, '#9b7ad6']]) K.busch(q, x, z, s, c);
    for (const [x, z] of [[-2.1, -1.7], [2.5, -1.9], [-2.8, .3]]) { cy(q, '#f6ecd8', [.05, .06, .16, 10], [x, .08, z]); sp(q, '#e8473f', .13, [x, .18, z], [1, .6, 1]); for (let i = 0; i < 3; i++) sp(q, '#ffffff', .022, [x + Math.cos(i * 2) * .07, .245, z + Math.sin(i * 2) * .07]); }
    cy(q, '#8e5c31', [.2, .2, 1.6, 14], [-1.9, .2, -1.6], [0, .5, PI / 2]);
    g.root.add(K.bake(q)); g.root.add(Optik.wiese((x, z) => x * x + z * z > 5 || z < -1.6, K.col('#8cc04f'), 2200, [-6, 6, -6, 3]));
    g.dk = deko(g.L.deko); g.dk.position.set(.05, 0, g.L.deko === 'ball' ? 0 : -.28); g.root.add(g.dk);
    g.pi = igel(IGEL.pieks); g.pi.position.set(-.8, 0, .3); g.pi.rotation.y = .7; g.an = igel(IGEL[g.L.mit]); g.an.position.set(.9, 0, .2); g.an.rotation.y = -.7; g.root.add(g.pi, g.an);
    g.piHome = g.pi.position.clone(); g.anHome = g.an.position.clone();
  }
  function zcStart(g) {
    const d = Herz.daten('zweitechance'), li = reihum('zweitechance', LAGEN)[0]; gesehen('zweitechance', li); g.L = LAGEN[li] || LAGEN[0];
    d.runden = (d.runden || 0) + 1; (d.lagen ||= {})[g.L.id] = (d.lagen[g.L.id] || 0) + 1; speichern();
    zcBuehne(g); g.ut = .35; g.st = 0; g.stz = 0; g.pp = ''; g.ap = ''; zcFilm(g);
  }
  const erz = (g, text, knopf = '') => zeig(`<div class="hp-pult hp-erz"><p>${text}</p>${knopf}</div>`);
  function zcFilm(g) {
    g.ph = 'film'; const L = g.L, A = IGEL[L.mit].n; Spiel.stand(0, ''); erz(g, esc(L.bild[0])); g.pp = ''; g.ap = 'reden';
    spaeter(g, 2.6, () => { erz(g, esc(L.bild[1])); if (L.mit === 'mama' && typeof Familie !== 'undefined' && S.ton) Familie.lies('mareike', L.bild[1], { wo: 'zitat-paulina' }); g.ap = L.kaputt === 'vorher' ? 'laufen' : 'jubel'; if (L.kaputt === 'vorher') { g.lauf = 1; spaeter(g, .6, () => { kaputt(g.dk, -1); Snd.klack(); Snd.buzz(30); g.lauf = 0; g.ap = 'traurig'; }); } g.stz = .5; });
    spaeter(g, 4, () => { g.pp = 'wuetend'; g.stz = 1; Snd.brumm(); });
    spaeter(g, 5.4, () => { g.pp = 'schubsen'; blase(g, g.pi, L.ruf, 2.4, 1.15); erz(g, esc(L.tat)); Snd.klack(); Snd.buzz(40); if (L.kaputt === 'tat') kaputt(g.dk, 1); if (L.schubs) g.sitzt = 1; g.ap = L.schubs ? 'sitzen' : 'traurig'; });
    spaeter(g, 7.6, () => { g.pp = 'schaemen'; g.stz = .6; blase(g, g.pi, 'Oh nein … Was habe ich gemacht?', 3, 1.15); erz(g, `Danach ärgert sich Pieks über sich selbst. ${nm()}, hilfst du ihm?`, kn('s:1', 'Ich helfe Pieks', 'gelb breit')); });
  }
  function zcSchritt(g, n, antwort) {
    g.ph = 'schritt'; g.n = n; Spiel.stand(n / 9, `Schritt ${n} von 9`); const L = g.L, A = IGEL[L.mit].n, pb = igelBild('pieks');
    const kopf = `<p class="hp-schritt"><b>${n}</b>${STITEL[n]}</p>`, merk = () => MERKV[n] ? `<p class="hp-merk">${esc(zieh('zweitechance', 'merk' + n, MERKV[n]))}</p>` : '', z = k => zieh('zweitechance', k, ZC[k]), weiter = kn('s:' + (n + 1), 'Weiter', 'gelb breit');
    if (antwort) return zeig(`<div class="hp-pult">${kopf}${sagt(pb, antwort)}${merk()}${n === 3 ? '<p class="hp-klein mitte">Und auch kein schlechter Igel.</p>' : ''}${n < 9 ? weiter : ''}</div>`);
    if (n === 1) { g.pp = 'traurig'; return zeig(`<div class="hp-pult">${kopf}${sagt(pb, esc(z('p1')))}<p class="hp-klein">Tipp alles an, was passen könnte.</p><div class="hp-chips">${L.fuehl.map(x => `<button class="hp-chip" data-g="chip:${x}">${x}</button>`).join('')}</div>${kn('g1', 'Weiter', 'gelb breit')}</div>`); }
    if (n === 2) { g.ph = 'ruhe'; g.taps = 0; g.stz = .9; g.pp = 'wuetend'; return zeig(`<div class="hp-pult">${kopf}${sagt(pb, esc(z('p2')))}<p class="hp-leise">Tipp Pieks fünfmal sanft an. Bei jedem Tippen atmet er langsam aus.</p><div class="hp-punkte">${'<i></i>'.repeat(5)}</div></div>`); }
    if (n === 3) { g.pp = 'nachdenken'; return zeig(`<div class="hp-pult">${kopf}${sagt(pb, esc(z('p3')))}<p class="hp-leise">${esc(L.bild[1])} ${esc(L.tat)}</p><p><b>Was davon war nicht in Ordnung?</b></p><div class="hp-liste">${misch([...L.nicht.map((x, i) => [x, 'n' + i]), ['Wütend sein', 'wut']]).map(([x, k]) => kn('g3:' + k, esc(x))).join('')}</div></div>`); }
    if (n === 4) return zeig(`<div class="hp-pult">${kopf}${sagt(pb, esc(z('p4')))}<div class="hp-liste">${L.brauch.map((b, i) => kn('g4:' + i, esc(b[0]))).join('')}</div></div>`);
    if (n === 5) return zeig(`<div class="hp-pult">${kopf}${sagt(pb, esc(z('p5')))}<div class="hp-liste">${L.loes.map((b, i) => kn('g5:' + i, esc(b[0]))).join('')}</div></div>`);
    if (n === 6) { g.pp = 'traurig'; return zeig(`<div class="hp-pult">${kopf}<p class="hp-leise">Möchte Pieks sich bei ${esc(A)} entschuldigen? Das darf er selbst entscheiden.</p><div class="hp-liste">${kn('g6:ja', 'Ja, wenn er mag', 'gelb')}${kn('g6:spaeter', 'Er braucht noch etwas Zeit')}</div></div>`); }
    if (n === 7) { g.ph = 'heil'; g.pp = 'helfen'; if (!g.dk.userData.teile.some(weg)) return zcSchritt(g, 7, 'Hier ist zum Glück nichts kaputtgegangen.'); return zeig(`<div class="hp-pult">${kopf}<p class="hp-leise">${esc(L.heil)}</p></div>`); }
    if (n === 8) { g.pp = 'traurig'; return zeig(`<div class="hp-pult">${kopf}${sagt(pb, esc(z('p8')))}<p><b>Was möchtest du Pieks sagen?</b></p><div class="hp-liste">${zuehe('zweitechance', 'sag8', SAG8, 4).map(i => kn('g8:' + i, esc(SAG8[i]))).join('')}</div></div>`); }
    if (n === 9) { g.pp = ''; return zeig(`<div class="hp-pult">${kopf}${sagt(pb, `Darf ich es noch einmal versuchen? Diesmal mit deiner Idee: <b>${esc(g.lsg[0])}</b>.`)}${merk()}${kn('neu', 'Neuer Versuch!', 'gelb breit')}</div>`); }
  }
  const SAG8 = ['Jeder macht mal Fehler.', 'Du bist trotzdem lieb.', 'Ich mag dich, auch wenn du wütend bist.', 'Du hast es ja wieder gutgemacht.', 'Ich hab dich lieb, so wie du bist.', 'Fehler machen heißt lernen.', 'Morgen ist ein neuer Tag.', 'Auch große Igel werden mal wütend.', 'Du bist mein Freund, egal was passiert.', 'Du darfst dir selbst verzeihen.', 'Nächstes Mal klappt es bestimmt besser.', 'Ich finde dich toll, auch mit Stacheln.'];
  function zcKnopf(g, x, el) {
    const [a, b] = x.split(':'), L = g.L;
    if (a === 'chip') { el.classList.toggle('an'); Snd.klack(); return; }
    Snd.klack();
    if (a === 's') return zcSchritt(g, +b);
    if (x === 'g1') { const ch = [...Spiel.gui.querySelectorAll('.hp-chip.an')].map(c => c.textContent); if (!ch.length) return Spiel.tipp('Tipp ein Gefühl an, das passen könnte.', 2400); g.pp = 'nachdenken'; return zcSchritt(g, 1, esc(zieh('zweitechance', 'g1', ZC.g1)).replace('$', esc(ch.join(', '))).replace('#', nm())); }
    if (a === 'g3') { g.pp = ''; return zcSchritt(g, 3, esc(b === 'wut' ? zieh('zweitechance', 'g3wut', ZC.g3wut) : zieh('zweitechance', 'g3', ZC.g3))); }
    if (a === 'g4') { g.pp = 'nachdenken'; return zcSchritt(g, 4, esc(L.brauch[+b][1])); }
    if (a === 'g5') { g.lsg = L.loes[+b]; g.pp = 'jubel'; spaeter(g, 1.6, () => { g.pp = ''; }); return zcSchritt(g, 5, esc(zieh('zweitechance', 'g5', ZC.g5)).replace('$', esc(g.lsg[0]))); }
    if (x === 'g6:ja') { g.ph = 'sorry'; zeig('<div class="hp-pult hp-erz"><p>Pieks geht zu ' + esc(IGEL[L.mit].n) + '.</p></div>'); g.ziel = v3(g.anHome.x - .75, 0, g.anHome.z + .05); g.pp = 'laufen'; g.sitzt = 0;
      spaeter(g, 1.6, () => { g.pp = 'reden'; blase(g, g.pi, L.sorry, 3.2, 1.15); }); spaeter(g, 4.6, () => { g.ap = 'reden'; g.pp = ''; blase(g, g.an, L.antw, 3.2, 1.15 * (IGEL[L.mit].gr || 1)); }); spaeter(g, 7.6, () => { g.ap = 'jubel'; g.pp = 'jubel'; g.ziel = g.piHome.clone(); spaeter(g, 1.4, () => { g.ap = ''; g.pp = ''; }); zcSchritt(g, 6, 'Das hat gutgetan. Eine Entschuldigung ist am schönsten, wenn man sie wirklich meint.'); }); return; }
    if (x === 'g6:spaeter') { g.pp = 'ruhig'; return zcSchritt(g, 6, 'Ich brauche noch einen Moment. Ich sage es später, wenn ich es wirklich meine. Niemand muss sich auf Kommando entschuldigen.'); }
    if (a === 'g8') { blase(g, g.pi, '♥', 1.5, 1.2); Spiel.fx.funken(g.pi.position.clone().add(v3(0, 1, .2)), 22, ['#ff7aa8', '#ffffff', '#ffd84a'], .6); Snd.gut(6); g.pp = 'jubel'; g.stz = 0; spaeter(g, 1.8, () => { g.pp = 'ruhig'; }); return zcSchritt(g, 8, `„${esc(SAG8[+b])}“ ${esc(zieh('zweitechance', 'g8', ZC.g8)).replace('#', nm())}`); }
    if (x === 'neu') return zcNeu(g);
    if (x === 'fertig') { g.fakt = zieh('zweitechance', 'fakt', ZC.fakt); return Spiel.ende(1, 'Pieks hat seine zweite Chance genutzt.'); }
  }
  function zcNeu(g) {
    g.ph = 'neu'; const L = g.L, A = IGEL[L.mit]; blasenWeg(g); for (const q of g.dk.userData.teile) { q.position.copy(q.userData.home); q.quaternion.copy(q.userData.hq); q.userData.fl = q.userData.heim = 0; } g.pi.position.copy(g.piHome); g.an.position.copy(g.anHome); g.sitzt = 0; g.stz = 0; g.st = 0; g.pp = ''; g.ap = 'reden'; Spiel.stand(1, 'Neuer Versuch');
    erz(g, `<b>Neuer Versuch!</b> ${esc(L.bild[0])}`);
    spaeter(g, 2.4, () => { erz(g, esc(L.bild[1])); if (L.mit === 'mama' && typeof Familie !== 'undefined' && S.ton) Familie.lies('mareike', L.bild[1], { wo: 'zitat-paulina' }); if (L.kaputt === 'vorher') { g.ap = 'laufen'; g.lauf = 1; spaeter(g, .6, () => { kaputt(g.dk, -1); Snd.klack(); g.lauf = 0; g.ap = 'traurig'; }); } else g.ap = 'jubel'; });
    spaeter(g, 4, () => { g.pp = 'wuetend'; g.stz = .75; blase(g, g.pi, 'Grrr! Ich merke, wie die Wut kommt.', 2.4, 1.15); });
    spaeter(g, 6.4, () => { g.pp = 'ruhig'; g.stz = .15; blase(g, g.pi, 'Erst mal tief atmen …', 2.2, 1.15); Spiel.fx.staub(g.pi.position.clone().add(v3(.15, .5, .3)), 8, '#ffffff', .6); });
    spaeter(g, 8.6, () => { g.pp = 'reden'; g.ap = ''; blase(g, g.pi, g.lsg[1], 3.6, 1.15); erz(g, `Pieks probiert deine Idee: <b>${esc(g.lsg[0])}</b>`); });
    spaeter(g, 12.2, () => { g.pp = ''; g.ap = 'reden'; blase(g, g.an, g.lsg[2], 3.4, 1.15 * (A.gr || 1)); if (L.kaputt === 'vorher') g.dk.userData.teile.forEach((q, i) => spaeter(g, .3 + i * .25, () => { q.userData.heim = 1; q.userData.fl = 0; Snd.gut(i); })); });
    spaeter(g, 15.6, () => { g.pp = 'jubel'; g.ap = 'jubel'; Snd.fanfare(); Spiel.fx.funken(v3(.05, 1.2, .3), 34, ['#ffd84a', '#ffffff', '#ff7aa8', '#5cc06a'], .9);
      zeig(`<div class="hp-pult"><p class="hp-schritt"><b>✓</b>Geschafft</p>${sagt(igelBild('pieks'), esc(zieh('zweitechance', 'neu', ZC.neu)).replace('#', nm()))}<p class="hp-merk">${esc(zieh('zweitechance', 'merk9', MERKV[9]))}</p>${kn('fertig', 'Fertig', 'gelb breit')}</div>`); });
  }
  function zcDown(g, p) {
    if (g.ph === 'ruhe') { const [x, y] = Spiel.ort(g.pi.position.clone().add(v3(0, .5, 0))); if (Math.hypot(x - p.x, y - p.y) > 150) return Spiel.tipp('Tipp direkt auf Pieks.', 2000); g.taps++; g.stz = Math.max(0, .9 - g.taps * .18); g.pp = 'ruhig'; Snd.gut(g.taps); Snd.buzz(15); Spiel.fx.staub(g.pi.position.clone().add(v3(.15, .55, .35)), 6, '#ffffff', .5); Spiel.gui.querySelectorAll('.hp-punkte i').forEach((e, i) => e.classList.toggle('an', i < g.taps)); if (g.taps >= 5) { g.ph = 'x'; spaeter(g, .9, () => zcSchritt(g, 2, esc(zieh('zweitechance', 'g2', ZC.g2)))); } return; }
    if (g.ph === 'heil') { const l = g.dk.userData.teile.filter(q => weg(q) && !q.userData.heim); const q = naechstes(p, l, undefined, 110); if (!q) return Spiel.tipp('Tipp direkt auf ein Teil, das herumliegt.', 2000); q.userData.heim = 1; q.userData.fl = 0; g.n7 = (g.n7 || 0) + 1; Snd.gut(Math.min(9, g.n7)); Snd.buzz(12); Spiel.fx.funken(q.getWorldPosition(v3(0, 0, 0)), 8, ['#ffd84a', '#ffffff'], .4); if (l.length <= 1) { g.ph = 'x'; g.sitzt = 0; spaeter(g, 1, () => { g.pp = 'jubel'; g.ap = 'jubel'; spaeter(g, 1.5, () => { g.pp = ''; g.ap = ''; }); zcSchritt(g, 7, 'Alles wieder heil! Danke fürs Helfen. Das fühlt sich gut an.'); }); } }
  }
  function zcStep(g, dt) {
    planen(g); pultMass(g, dt); blasenStep(g); teileStep(g.dk, dt);
    /* Beim Heilmachen leuchtet unter jedem herumliegenden Teil ein sanfter Schein, damit man es im Gras findet */
    g.glanz ||= g.dk.userData.teile.map(() => { const m = new T.Sprite(deckend(new T.SpriteMaterial({ map: weich(), color: K.col('#ffe27a'), transparent: true, depthWrite: false, depthTest: false, opacity: 0, toneMapped: false }), 1)); m.scale.setScalar(.34); m.renderOrder = 6; g.root.add(m); return m; });
    g.dk.userData.teile.forEach((q, i) => { const m = g.glanz[i], frei = g.ph === 'heil' && weg(q) && !q.userData.heim; m.material.opacity += ((frei ? .6 + Math.sin(g.t * 4 + i) * .25 : 0) - m.material.opacity) * Math.min(1, dt * 6); m.visible = m.material.opacity > .01; if (m.visible) m.position.copy(g.root.worldToLocal(q.getWorldPosition(v3(0, 0, 0)))); });
    g.st += (g.stz - g.st) * Math.min(1, dt * 2.5); g.pi.userData.stacheln(g.st); g.an.userData.stacheln(g.ap === 'traurig' || g.ap === 'sitzen' ? .2 : .05);
    if (g.ziel) { const d = g.ziel.clone().sub(g.pi.position); d.y = 0; const l = d.length(); if (l > .03) { g.pi.position.addScaledVector(d.normalize(), Math.min(l, dt * 1.1)); g.pi.userData.pose('laufen', g.t); g.pi.rotation.y = Math.atan2(d.x, d.z); } else { g.ziel = null; g.pi.rotation.y = .7; } }
    if (!g.ziel) { g.pi.rotation.y += (.7 - g.pi.rotation.y) * Math.min(1, dt * 4); g.pi.userData.pose(g.pp, g.t); }
    if (g.lauf) { g.an.position.x += (g.dk.position.x + .25 - g.an.position.x) * Math.min(1, dt * 3); g.an.userData.pose('laufen', g.t); } else { g.an.position.x += (g.anHome.x - g.an.position.x) * Math.min(1, dt * 2); g.an.userData.pose(g.sitzt ? 'sitzen' : g.ap, g.t + 1.3); }
    g.an.rotation.x += ((g.sitzt ? -.25 : 0) - g.an.rotation.x) * Math.min(1, dt * 6);
  }

  // ================= Anmelden =================
  Herz.neu({ id: 'wutdrache', name: 'Der kleine Wutdrache', kurz: 'Hilf dem kleinen Drachen mit seinen großen Gefühlen.', fuer: 'paulina', feld: 'gefuehl', bild: () => World.foto('hp-wutdrache', () => { const d = drache(); d.rotation.y = -.4; d.userData.wut(.7); d.userData.pose('wuetend', 1.3); return d; }, { px: 320 }) });
  Herz.neu({ id: 'gefuehlswetter', name: 'Das Gefühlswetter', kurz: 'Deine eigene kleine Welt zeigt das Wetter in dir.', fuer: 'paulina', feld: 'gefuehl', bild: () => World.foto('hp-gefuehlswetter', () => { const o = insel(); o.g.rotation.y = .3; return o.g; }, { px: 320 }) });
  Herz.neu({ id: 'zweitechance', name: 'Die zweite Chance', kurz: 'Hilf Pieks, nach einem Wutmoment neu anzufangen.', fuer: 'paulina', feld: 'gefuehl', bild: () => World.foto('hp-zweitechance', () => { const q = new T.Group(), a = igel(IGEL.pieks), b = igel(IGEL.mila); a.position.x = -.55; a.rotation.y = .5; b.position.x = .55; b.rotation.y = -.5; a.userData.pose('jubel', .3); q.add(a, b); return q; }, { px: 320 }) });

  Spiel.neu('wutdrache', { tipp: () => '', schatten: 5, blick: g => sicht(g, [0, .78, .2], 3.1, 2.15, [0, .32, 1]), start: wdStart, step: wdStep, down: wdDown, up(g, p) { if (g.akt === 'bewegen' && g.wisch !== undefined && g.wisch - p.y > 40 && g.dr.position.y < .05) wdSprung(g); g.wisch = undefined; }, knopf: wdKnopf, ende(g) { blasenWeg(g); } });
  Spiel.neu('gefuehlswetter', { tipp: () => '', schatten: 6, blick: g => sicht(g, [0, 1.35, 0], 8.8, 6.6, [0, .2, 1]), start: gwStart, step: gwStep, knopf: gwKnopf, ende(g) { lichtZurueck(g); if (g.belicht) World.r.toneMappingExposure = g.belicht; if (g.halmC) g.o.wiese.material.color.copy(g.halmC); } });
  Spiel.neu('zweitechance', { tipp: () => '', schatten: 4, blick: g => sicht(g, [.05, .62, .05], 3.4, 2.1, [0, .28, 1]), start: zcStart, step: zcStep, down: zcDown, knopf: zcKnopf, ende(g) { blasenWeg(g); } });

  // Eine kleine freiwillige Aufgabe fürs echte Leben, zum Beispiel für Anrufe
  const MISSION = ['Benenne heute einmal ein Gefühl, das du gerade hast.', 'Probier heute eine Beruhigungsidee aus. Zum Beispiel fünfmal ganz langsam atmen.', 'Entdecke heute etwas, das dir Freude macht.', 'Wenn dir heute ein Fehler passiert, sag dir selbst etwas Liebes.', 'Erklär heute jemandem, was du gerade brauchst.', 'Mal ein Bild darüber, wie du dich heute fühlst.', 'Entdecke ein neues glutenfreies Lieblingsgericht.', 'Wenn dir heute alles zu viel wird, nimm dir eine kleine Auszeit.', 'Erzähl heute jemandem von einem schönen Erlebnis.', 'Such dir heute einen gemütlichen Ruheplatz, nur für dich.'];
  // vielfalt: nur zum Nachzählen und für test/vielfalt.js (liest nichts, ändert nichts)
  return { mission: () => eins(MISSION), drache, MISSION, vielfalt: { reihum, gesehen, zieh, ANLASS, WEGBILD, WD, WETTER, WTEXT, WIDEE, LAGEN, MERKV, ZC, SAG8, IGEL } };
})();
