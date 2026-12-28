// Harfe: Perlen fallen an den Saiten herunter. Antippen oder mit dem Finger über die Saiten streichen, auch mit zwei Händen.
// Liednamen: Wörter mit Bindestrich (C-a-f-f-e-e) brechen nicht mitten im Wort um
const hlName = t => t.replace(/\S+-\S+/g, w => `<span style="display:inline;white-space:nowrap">${w}</span>`);
// Nichts spielt von allein: Wer zu spät ist, verpasst den Ton. Das Lied läuft einfach weiter.
// Harfen-Level 1 bis 10 (S.harfeLv, nur nach Können, nicht nach Alter): Sterne aus Liedern ab dem eigenen Level bringen den nächsten Level.
// Je höher der Level, desto länger, schneller und genauer die Lieder, mit mehr Saiten (8, 12, 15) und am Ende mit zwei oder drei Stimmen.
{
  const { T, M, bx, cy, sp, cp } = K, { v3 } = Spiel, TEMPO = 2.35, UNTEN = -.1, OBEN = 4.95, BODEN = -.95;
  // Farben nach Ton: C rot, F dunkelblau wie auf jeder echten Harfe. Die Perlen haben je Ton eine eigene Farbe.
  const KF7 = ['#ff5a4f', '#ffb02e', '#ffe04a', '#4d7dff', '#43d17a', '#b87bf0', '#ff8fc0'], KF = i => KF7[i % 7], HF = i => i % 7 === 0 ? '#e5383b' : i % 7 === 3 ? '#3a4a8a' : '#f7f2e8', hz = i => HZ[i % 7] * 2 ** Math.floor(i / 7), TASTEN = '1234567890qwert';
  // Was jeder Level verlangt: tf = Tempo (1 = Originaltempo), tol = Zeitfenster in Sekunden, max = längster Ausschnitt (0 = ganzes Lied), min = so lange dauert ein Lied mindestens (kurze Lieder kommen öfter)
  const STUFE = [null, { tf: .72, tol: .36, max: 30, min: 16 }, { tf: .76, tol: .34, max: 36, min: 18 }, { tf: .8, tol: .32, max: 45, min: 20 }, { tf: .85, tol: .3, max: 55, min: 24 }, { tf: .9, tol: .28, max: 0, min: 30 },
    { tf: .95, tol: .26, max: 0, min: 36 }, { tf: 1, tol: .245, max: 0, min: 40 }, { tf: 1, tol: .235, max: 0, min: 45 }, { tf: 1.05, tol: .225, max: 0, min: 50 }, { tf: 1.1, tol: .215, max: 0, min: 55 }];
  const NEED = [0, 4, 5, 6, 7, 8, 8, 9, 9, 10], MAXL = 10;
  const winter = [10, 11, 0].includes(new Date().getMonth()), LISTE = LIEDER.filter(l => winter || !l[3]), lkey = l => 'Harfe ' + l[0];
  // Harfen-Level auf diesem Gerät. Alte Spielstände starten je nach bisherigem Harfen-Fortschritt auf Level 1 bis 4.
  const hl = () => S.harfeLv ||= { l: Math.min(4, 1 + Math.floor((S.p.harfe || 0) / 25)), p: 0, b: {} };
  const sterne = q => q >= .85 ? 3 : q >= .55 ? 2 : q >= .2 ? 1 : 0;
  // Noten lesen: c d e f g a h = untere Saiten, C D E F G A H = obere, CC = oberstes c. Zahl dahinter = Länge in Schlägen, | = Zeilenende, p = Pause (z. B. p1).
  const ton = x => { const cc = x.startsWith('CC'), c = x[0], n = cc ? 14 : c === c.toUpperCase() ? 7 + 'CDEFGAH'.indexOf(c) : 'cdefgah'.indexOf(c); return { n, d: +(x.slice(cc ? 2 : 1) || 1) }; };
  const stimme = s => { const l = [], z = []; let t = 0; for (const x of s.split(' ')) { if (!x) continue; if (x === '|') { z.push([l.length, t]); continue; } if (x[0] === 'p') { t += +(x.slice(1) || 1); continue; } const o = ton(x); l.push({ n: o.n, t, d: o.d }); t += o.d; } return { l, z, len: t }; };
  // Spät gezupft zählt bis 1,3 × Zeitfenster, danach ist der Ton verpasst
  const SPAET = 1.3;
  // Daneben gezupft: Saiten ohne fällige Perle. So viele wie Töne im Lied sind frei (Streichen über Nachbarsaiten, Zwei-Ton-Griffe), jeder weitere kostet einen halben Ton.
  const wert = g => { const n = g.no.length, zu = Math.max(0, (g.falsch || 0) - n); return Math.min(1, g.sum / (n + zu * .5)); };
  const saitenFuer = hoch => hoch <= 7 ? 8 : hoch <= 11 ? 12 : 15;
  // Ein Lied für den Level bauen: zweite Stimme (Text) oder Kanon ({ k: Abstand in Schlägen, n: Stimmen, w: wie oft, o: Saiten höher }), Ausschnitt, Wiederholung
  const noten = (li, spb) => {
    const L = LIEDER[li], st = STUFE[L[4]], m = stimme(L[2]), z2 = L[5]; let no = m.l.map(n => ({ ...n, v: 0 })), len = m.len;
    if (typeof z2 === 'string') { const b = stimme(z2); no.push(...b.l.map(n => ({ ...n, v: 1 }))); len = Math.max(len, b.len); }
    else if (z2) { const w = z2.w || 1, k = z2.n || 2; no = []; for (let v = 0; v < k; v++) for (let r = 0; r < w; r++) for (const n of m.l) no.push({ n: n.n + (v ? z2.o || 0 : 0), t: n.t + r * m.len + v * z2.k, d: n.d, v: v ? 1 : 0 }); len = m.len * w + (k - 1) * z2.k; }
    else if (st.max && len * spb > st.max) { let e = 0, et = 0; for (const [i, t] of m.z) if (t * spb <= st.max) { e = i; et = t; } if (e) { no = no.slice(0, e); len = et; } }
    const mal = Math.min(3, Math.max(1, Math.ceil(st.min / (len * spb)))), eins = no.slice(); for (let r = 1; r < mal; r++) no.push(...eins.map(n => ({ ...n, t: n.t + len * r })));
    const da = new Set(); return no.filter(n => { const k = n.n + '@' + n.t; if (da.has(k)) return false; da.add(k); return true; }).sort((a, b) => a.t - b.t || a.n - b.n);
  };
  const info = li => { const L = LIEDER[li], z = L[5], hoch = Math.max(...stimme(L[2]).l.map(n => n.n), typeof z === 'string' ? Math.max(...stimme(z).l.map(n => n.n)) : z ? Math.max(...stimme(L[2]).l.map(n => n.n)) + (z.o || 0) : 0); return { saiten: saitenFuer(hoch), stimmen: typeof z === 'string' ? 2 : z ? z.n || 2 : 1 }; };
  const SCHLOSS = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const schein = K.tex(64, 64, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); });
  const glanz = (c, o) => new T.MeshBasicMaterial({ map: schein, color: K.col(c), transparent: true, opacity: o, depthWrite: false, blending: T.AdditiveBlending, fog: false });
  // Liederbuch: Tonname auf der Perle
  const BUCH = {}, buchstabe = i => BUCH[i % 7] ||= new T.MeshBasicMaterial({ map: K.tex(64, 64, (c, w) => { c.font = '400 50px "Lilita One","Trebuchet MS",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 9; c.strokeStyle = '#1d2b53'; c.strokeText('cdefgah'[i % 7], w / 2, w / 2 + 3); c.fillStyle = '#ffffff'; c.fillText('cdefgah'[i % 7], w / 2, w / 2 + 3); }), transparent: true, depthWrite: false, fog: false });
  let RAND; const rand = () => RAND ||= new T.MeshBasicMaterial({ color: 0xffffff, side: T.BackSide });
  // Perlen teilen sich Materialien und Formen (ein Material je Farbe statt eins je Perle): weniger Arbeit beim Liedstart und keine neuen Materialien mitten im Lied
  const SCHWEIF = {}, schweif = c => SCHWEIF[c] ||= new T.MeshBasicMaterial({ color: K.col(c), transparent: true, opacity: .45 }), FL = {}, flaeche = (w, h) => FL[w + ',' + h] ||= new T.PlaneGeometry(w, h);
  let STEG; const steg = () => STEG ||= new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6, depthWrite: false, fog: false });
  // Vor dem Lied alles einmal vorbereiten (Shader, Texturen, Gesichter beim Blinzeln und Jubeln), damit im Lied nichts nachgeladen werden muss
  // Gesichter: jede Figur blinzelt (1) und jubelt (2) mit einem eigenen Bild (704×1066). Das wird vorab in drei kleinen Schritten vorbereitet: malen, Pixel fertig rechnen, hochladen.
  // Je Aufruf ein Schritt. Am liebsten schon im Haus, wenn nichts läuft (unten), sonst einer pro Bild in der Liederliste.
  const nimm = (m, tx) => { for (const k of ['map', 'emissiveMap', 'bumpMap', 'alphaMap']) if (m && m[k]) tx.add(m[k]); };
  const gesicht = (g, alle) => { if (typeof World === 'undefined' || !World.r) return; while (g.gs && g.gs.length) { const [f, i] = g.gs.shift(), tx = new Set(); f.userData.mimik(i); f.traverse(o => { if (o.material) nimm(o.material, tx); }); f.userData.mimik(0); for (const t of tx) World.r.initTexture(t); if (!alle) return; } };
  const GQ = []; let gqWer = '';
  const gPlan = () => { const s = typeof S !== 'undefined' && S && S.wer === 'johanna' ? 'paulina' : 'johanna'; if (gqWer === s) return; gqWer = s; GQ.length = 0; for (const i of [1, 2]) for (const w of ['mareike', s]) GQ.push({ w, i, s: 0 }); };
  const gSchritt = () => { const q = GQ[0]; if (!q || typeof World === 'undefined' || !World.r || !World.r.initTexture || !Kopf.vor || Figur.da('mareike', 'klein') || typeof FAMILIE === 'undefined') return false; try { if (q.s === 0) q.t = Kopf.vor(FAMILIE[q.w], q.i); else if (q.s === 1) q.t.image.getContext('2d').getImageData(0, 0, 1, 1); else World.r.initTexture(q.t); } catch (e) { GQ.shift(); return true; } if (++q.s > 2) GQ.shift(); return true; };
  const vorwaermen = (g, extra) => { const r = typeof World !== 'undefined' && World.r; if (!r || !r.initTexture) return; const tx = new Set(); while (gSchritt()); gesicht(g, 1); g.root.traverse(o => { if (o.material) [].concat(o.material).forEach(m => nimm(m, tx)); }); for (const t of tx) r.initTexture(t); if (extra) extra(true); try { r.compile(Spiel.sc, Spiel.cam); } catch {} if (extra) extra(false); };
  // Zuhörer werfen wie im Haus nur mit den Teilen mit Gelenken Schatten (Kopf, Haare, Zubehör nicht): spart viel Arbeit für die Grafik
  const ohneSchatten = f => f.traverse(o => { if (o.isMesh && !o.isSkinnedMesh) o.castShadow = false; });
  // Frei zupfen: kein Lied, keine Punkte, nur ausprobieren. Hochkant 8 breite Saiten, quer und am Computer alle 15.
  const freiN = () => Spiel.host.clientWidth >= 600 ? 15 : 8;
  function frei(g, wieder) {
    g.ph = 'frei'; g.falsch = g.ok = g.serie = 0; g.no = []; g.kug = []; g.lz = 0; const N = freiN(); if (g.N !== N) g.d.harfe(g, N);
    Spiel.gui.innerHTML = `<div class="saiten n${N}">${[...Array(N)].map((_, i) => `<i data-s="${i}">${'cdefgah'[i % 7]}</i>`).join('')}</div><button class="knopf hell hl-buch" data-g="liste">Liederbuch</button>`; g.se = null;
    $('gname').textContent = 'Frei zupfen'; Spiel.stand(0, `${N} Saiten`); g.d.leg(g); Snd.zupfVor?.([...Array(N)].map((_, i) => hz(i))); if (!wieder) Spiel.tipp('Zupf, was du magst! Du kannst auch über die Saiten streichen.', 4200);
  }
  const BLICK = { von: [0, 0, 1], auf: [0, 2.6, 0], w: 4.5, h: 6.6, oben: .13, unten: .02 }; // fest, nicht jedes Bild neu
  Spiel.neu('harfe', {
    multi: 1, tipp: () => '', blick: () => BLICK,
    start(g) {
      const pro = g.lv > 4; const raum = g.raum = new T.Group(); raum.position.y = BODEN; g.root.add(raum); Spiel.zimmer(raum, { wand: pro ? '#7c2036' : '#5d4a8c', boden: pro ? '#7a4c28' : '#8e5c31', w: 14, d: 10, h: 9 }); g.br = klemm((innerWidth / innerHeight) * 1.5, 1, 3.1); /* quer: Saiten weiter auseinander, die Harfe nutzt fast die ganze Breite */ g.yz = .8;
      const d = new T.Group(); if (pro) { for (const s of [-1, 1]) for (let i = 0; i < 7; i++) cp(d, M(i % 2 ? '#b52c43' : '#9c2238', { roughness: .85 }), [.24, 10], [s * (2.75 + i * .36), 5, -3.6 + (i % 2) * .12]); bx(d, K.GOLD, [14, .16, .5], [0, .02, -1.1], undefined, .04); } else { Haus.deko.lampe(d, [2.5, 4.5, -3.4], 2, '#ffd98a'); Haus.deko.topf(d, [-2.7, 0, -3.8], 3.2, '#f5f0e4'); } raum.add(K.bake(d));
      // Lichterkette: mit jedem getroffenen Ton geht ein Licht mehr an
      g.lampen = [...Array(14)].map((_, i) => { const a = i / 13, m = new T.Mesh(K.ico(.075, 2), new T.MeshBasicMaterial({ color: K.col('#6b5a52') })), h = new T.Mesh(new T.PlaneGeometry(.95, .95), glanz('#ffc861', 0)); m.position.set(-2.7 + a * 5.4, 6.5 - Math.sin(a * Math.PI * 2) ** 2 * .42, -2.2); h.position.copy(m.position).add(v3(0, 0, .05)); g.root.add(m, h); return { m, h, a: 0 }; });
      // Zuhörer
      g.ty = Fig.tyson(); g.ty.scale.setScalar(.78); g.ty.position.set(1.9, 0, -1.9); g.ty.rotation.y = -2.1; raum.add(g.ty); g.leute = [['mareike', -2.15], [S.wer === 'johanna' ? 'paulina' : 'johanna', -1.5]].map(([w, x], i) => { const m = Fig.mensch(w); m.position.set(x, 0, -2.9 + i * .5); m.rotation.y = .3; raum.add(m); return m; });
      g.no = []; g.kug = []; g.lz = 0; g.ok = g.sum = g.serie = g.max = g.falsch = 0; this.harfe(g, 8); this.wahl(g); ohneSchatten(g.ty); g.leute.forEach(ohneSchatten); g.gs = []; for (const f of [g.ty, ...g.leute]) if (f.userData.mimik) g.gs.push([f, 1], [f, 2]); gPlan();
    },
    // Liederliste: dein Level oben, darunter die leichteren, gesperrte Lieder mit Schloss
    wahl(g) {
      const h = hl(), L = h.l, ganz = L >= MAXL; g.ph = 'wahl'; $('gname').textContent = 'Harfe spielen'; Spiel.stand(ganz ? 1 : h.p / NEED[L], `Level ${L}`);
      const nr = LISTE.map(l => LIEDER.indexOf(l)), knopf = i => { const l = LIEDER[i], f = info(i), b = h.b[l[0]], neu = !Merk.kennt(lkey(l)); const was = [f.saiten > 8 ? `${f.saiten} Saiten` : '', f.stimmen > 1 ? `${f.stimmen} Stimmen` : ''].filter(Boolean).join(' · '); return `<button class="knopf hell breit hl-lied" data-g="${i}"><span>${hlName(l[0])}${was ? `<em>${was}</em>` : ''}</span>${b ? `<b class="hl-st" aria-label="${b} von 3 Sternen">${'★'.repeat(b)}${'☆'.repeat(3 - b)}</b>` : neu ? '<small>Neu</small>' : ''}</button>`; };
      const zu = i => `<button class="knopf hell breit hl-lied zu" disabled><span>${hlName(LIEDER[i][0])}</span><i>${SCHLOSS}ab Level ${LIEDER[i][4]}</i></button>`;
      let html = ''; for (let s = L; s >= 1; s--) { const l = nr.filter(i => LIEDER[i][4] === s); if (l.length) html += `<h3>${s === L ? `Dein Level ${s}` : `Level ${s}`}</h3>${l.map(knopf).join('')}`; }
      const spaeter = nr.filter(i => LIEDER[i][4] > L), bald = spaeter.filter(i => LIEDER[i][4] <= L + 2).sort((a, b) => LIEDER[a][4] - LIEDER[b][4]), rest = spaeter.length - bald.length; if (bald.length) html += `<h3>Kommt noch</h3>${bald.map(zu).join('')}${rest ? `<p class="hl-mehr">Und noch ${rest} Lieder bis Level ${MAXL}.</p>` : ''}`;
      Spiel.gui.innerHTML = `<div class="liedwahl hl-wahl"><div class="hl-kopf"><h2>Harfen-Level ${L}</h2><div class="hl-balken" role="img" aria-label="${ganz ? 'Höchstes Level' : `${h.p} von ${NEED[L]} Sternen`}"><i style="width:${ganz ? 100 : Math.round(h.p / NEED[L] * 100)}%"></i></div><small>${ganz ? 'Höchstes Level! Alle Lieder sind frei.' : `${h.p} von ${NEED[L]} Sternen bis Level ${L + 1}. Es zählen Lieder ab Level ${L}.`}</small></div><div class="hl-liste" data-mehr><button class="knopf hell breit hl-frei" data-g="frei">♪ Frei zupfen</button>${html}</div></div>`;
    },
    los(g, li) {
      const L = LIEDER[li], st = STUFE[L[4]]; g.li = li; g.ph = 'spiel'; const spb = 60 / (L[1] * st.tf); g.spb = spb; g.no = noten(li, spb); g.lz = 0; g.ok = g.sum = g.serie = g.max = g.falsch = 0; g.ende = Math.max(...g.no.map(n => n.t)) * spb + 2.6;
      // Zeitfenster: kleiner mit jedem Level. Neue Saiten und die Konzertharfe machen es größer.
      g.tol = st.tol + (g.lv >= 1 ? .04 : 0) + (g.lv >= 5 ? .03 : 0); const N = saitenFuer(Math.max(...g.no.map(n => n.n))); if (N !== g.N) this.harfe(g, N); const f = g.f, kr = .185 * Math.max(.62, f);
      g.kug = g.no.map(n => { n.z = 2.6 + n.t * spb; n.ph = 0; const q = new T.Group(), mat = M(KF(n.n), { roughness: .15, e: KF(n.n), emissiveIntensity: .45 }); if (n.v) K.put(q, K.ico(kr * 1.3, 2), rand(), [0, 0, -.02]); K.put(q, K.ico(kr, 3), mat, [0, 0, 0]); sp(q, '#ffffff', kr * .27, [-kr * .38, kr * .43, kr * .76]); if (g.lv >= 2) { const b = new T.Mesh(flaeche(kr * 1.5, kr * 1.5), buchstabe(n.n)); b.position.z = kr + .02; q.add(b); } const len = n.d * spb * TEMPO - .5; if (n.d >= 2 && len > .3) cp(q, schweif(KF(n.n)), [.07 * Math.max(.62, f), len], [0, len / 2 + .15, -.03]); q.visible = false; q.position.set(g.x(n.n), 9, .5); g.hg.add(q); return q; });
      // Zwei Töne gleichzeitig: ein heller Steg verbindet die Perlen
      for (let i = 0; i < g.no.length; i++) { const a = g.no[i]; let j = i; while (j + 1 < g.no.length && g.no[j + 1].t === a.t) j++; if (j > i) { const w = g.x(g.no[j].n) - g.x(a.n), s = new T.Mesh(flaeche(w, .05), steg()); s.position.set(w / 2, 0, -.06); g.kug[i].add(s); } i = j; }
      g.hg.updateMatrixWorld(true); vorwaermen(g, an => { for (const q of g.kug) q.visible = an; }); Snd.zupfVor?.([...Array(N)].map((_, i) => hz(i)));
      Spiel.gui.innerHTML = `<div class="saiten n${N}">${[...Array(N)].map((_, i) => `<i data-s="${i}">${'cdefgah'[i % 7]}</i>`).join('')}</div><div class="serie" hidden></div>`; g.se = Spiel.gui.querySelector('.serie'); g.seT = ''; this.leg(g); $('gname').textContent = L[0]; Spiel.stand(0, `Level ${hl().l}`);
      const zwei = g.no.some(n => n.v), hoch = innerHeight > innerWidth * 1.1; Spiel.tipp(zwei && N > 8 && hoch ? 'Zwei Perlen auf einmal! Halt das Handy quer, dann sind die Saiten breiter.' : zwei ? 'Zwei Perlen auf einmal? Zupf beide Saiten zusammen!' : N > 8 && hoch ? `${N} Saiten! Halt das Handy quer, dann sind sie breiter.` : L[4] < 3 ? 'Zupf die Saite, wenn die Perle im Ring ist. Du kannst auch drüberstreichen!' : 'Zupf genau im Takt. Verpasste Töne sind nicht schlimm, spiel einfach weiter.', 5200);
    },
    // Saiten, Bahnen und Harfe für N Saiten (8, 12 oder 15). Wird neu gebaut, wenn ein Lied mehr Saiten braucht.
    harfe(g, N) {
      if (g.hg) { g.root.remove(g.hg); K.trash(g.hg); } const hg = g.hg = new T.Group(); g.root.add(hg); g.N = N; const ab = 3.64 / (N - 1); g.x = i => (i - (N - 1) / 2) * ab * g.br; g.f = ab / .52; const f = g.f, rf = Math.max(.5, f);
      g.sai = [...Array(N)].map((_, i) => { const geo = new T.CylinderGeometry(.022 * Math.max(.7, f), .022 * Math.max(.7, f), OBEN - UNTEN, 7, 26), m = new T.Mesh(geo, new T.MeshStandardMaterial({ color: K.col(HF(i)), roughness: .25, metalness: .2, emissive: K.col(HF(i)), emissiveIntensity: .25 })); geo.userData.own = true; m.position.set(g.x(i), (OBEN + UNTEN) / 2, .4); hg.add(m); const l = new T.Mesh(new T.PlaneGeometry(.62 * rf, OBEN - UNTEN + 1), glanz(KF(i), 0)); l.position.set(g.x(i), (OBEN + UNTEN) / 2, .36); hg.add(l); const r = new T.Mesh(new T.RingGeometry(.19 * rf, .26 * rf, 36), new T.MeshBasicMaterial({ color: K.col(KF(i)), transparent: true, opacity: .95 })); r.position.set(g.x(i), g.yz, .46); r.add(new T.Mesh(new T.RingGeometry(.16 * rf, .29 * rf, 36), new T.MeshBasicMaterial({ color: 0x14224b, transparent: true, opacity: .85 }))); r.children[0].position.z = -.01; hg.add(r); const z = new T.Mesh(new T.RingGeometry(.93 * rf, rf, 40), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); z.position.set(g.x(i), g.yz, .5); hg.add(z); return { m, l, r, z, a: 0, w: 0, v: geo.attributes.position, x0: Float32Array.from(geo.attributes.position.array), b: 0 }; });
      this.bau(g); if (g.ph === 'spiel' || g.ph === 'wahl') this.leg(g);
    },
    // Eigene Harfe: das Spielfeld IST die Harfe. Säule mit Krone, geschwungener Hals mit Edelsteinen, Klangkörper mit Namen.
    bau(g) {
      const N = g.N, f = Math.max(.6, g.f), h = new T.Group(), xL = g.x(0) - .27 * g.br * f - .02, xR = g.x(N - 1) + .3 * g.br * f, W = xR - xL, Z = .4, pro = g.lv > 4, holz = M(pro ? '#3b1d12' : '#6b2f1c', { roughness: .32, art: 'holz' }), gold = K.GOLD, edel = (c, r, p) => K.put(h, K.ico(r, 1), M(c, { roughness: .05, metalness: .3, e: c, emissiveIntensity: .7, flatShading: true }), p);
      // Klangkörper unten mit Goldkante und gemaltem Schild
      bx(h, holz, [W + .2, .62, .55], [(xL + xR) / 2, -.38, Z - .05], undefined, .14); bx(h, gold, [W + .26, .07, .6], [(xL + xR) / 2, -.04, Z - .05], undefined, .03); bx(h, gold, [W + .26, .07, .6], [(xL + xR) / 2, -.7, Z - .05], undefined, .03);
      const name = (S.name || 'Meine') + (/[sxzß]$/i.test(S.name || '') ? '’' : 's') + ' Harfe', schild = K.tex(1024, 128, (c, w, hh) => { const gr = c.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, pro ? '#4a2214' : '#7d3822'); gr.addColorStop(1, pro ? '#2a120a' : '#4e1f12'); c.fillStyle = gr; c.fillRect(0, 0, w, hh); c.strokeStyle = '#f0c24a'; c.lineWidth = 4; for (const s2 of [-1, 1]) { c.beginPath(); for (let x = 0; x < 300; x += 4) { const X = s2 < 0 ? 20 + x : w - 20 - x; c.lineTo(X, hh / 2 + Math.sin(x / 22) * 22); } c.stroke(); for (let x = 30; x < 300; x += 44) { const X = s2 < 0 ? 20 + x : w - 20 - x; c.fillStyle = KF((x / 44 | 0) % 7); c.beginPath(); c.arc(X, hh / 2 + Math.sin(x / 22) * 22, 7, 0, 7); c.fill(); } } c.font = '400 70px "Lilita One","Trebuchet MS",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#2a0f06'; c.fillText(name, w / 2 + 3, hh / 2 + 5); const tg = c.createLinearGradient(0, 20, 0, 110); tg.addColorStop(0, '#fff3b0'); tg.addColorStop(.5, '#f0b93a'); tg.addColorStop(1, '#b97a12'); c.fillStyle = tg; c.fillText(name, w / 2, hh / 2 + 2); });
      K.put(h, new T.PlaneGeometry(W + .1, (W + .1) / 8), new T.MeshBasicMaterial({ map: schild }), [(xL + xR) / 2, -.37, Z + .235]);
      // Säule links: gedrechselt, Goldringe, oben eine Krone mit Stein
      cy(h, holz, [.09, .13, OBEN + .55, 18], [xL, (OBEN - .1) / 2 - .1, Z]); for (const y of [.25, 1.6, 3.2, OBEN - .15]) K.to(h, gold, [.12, .035], [xL, y, Z], [1.571, 0, 0]); K.la(h, gold, [[0, 0], [.17, 0], [.2, .08], [.13, .2], [.16, .32], [0, .34]], [xL, OBEN + .35, Z]); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; cy(h, gold, [.012, .03, .14, 6], [xL + Math.cos(a) * .15, OBEN + .74, Z + Math.sin(a) * .15]); }
      edel(S.wer === 'paulina' ? '#b87bf0' : '#ff5a4f', .11, [xL, OBEN + .78, Z]);
      // Hals: unten gerade (dort enden die Saiten), oben geschwungen wie ein Schwan, rechts eine goldene Schnecke
      const pts = [[xL, OBEN - .1], [xR, OBEN - .1]]; for (let i = 0; i <= 24; i++) { const u = 1 - i / 24; pts.push([xL + u * W, OBEN + .16 + .36 * (1 - u) ** 3 + .2 * u ** 4 + Math.sin(u * 9.4) * .02]); } K.ex(h, holz, pts, .3, .03, [0, 0, Z]); K.ex(h, gold, pts.map(([x, y], i) => i < 2 ? [x, y] : [x, y - .03]).slice(0, 2).concat([[xR, OBEN - .02], [xL, OBEN - .02]]), .34, 0, [0, 0, Z]);
      K.to(h, gold, [.13, .035, 5.2], [xR + .05, OBEN + .27, Z], [0, 0, -1]); sp(h, gold, .05, [xR + .1, OBEN + .3, Z]);
      // Stimmwirbel mit Edelstein in der Saitenfarbe
      for (let i = 0; i < N; i++) { cy(h, gold, [.035 * f, .035 * f, .12, 10], [g.x(i), OBEN + .05, Z + .2], [1.571, 0, 0]); edel(KF(i), .055 * f, [g.x(i), OBEN + .05, Z + .28]); cy(h, gold, [.03 * f, .045 * f, .1, 10], [g.x(i), -.03, Z + .05]); }
      g.hg.add(K.bake(h));
      // Guitar-Hero-Bahnen: eine leuchtende Spur je Saite, eine Trefferleiste und mitlaufende Taktlinien
      const verlauf = K.tex(8, 128, (c, w, hh) => { const gr = c.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.55, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,1)'); c.fillStyle = gr; c.fillRect(0, 0, w, hh); }), sw = g.x(1) - g.x(0), bw = sw * .82, bh = OBEN - g.yz + .25;
      for (let i = 0; i < N; i++) { const m = new T.Mesh(new T.PlaneGeometry(bw, bh), new T.MeshBasicMaterial({ map: verlauf, color: K.col(KF(i)), transparent: true, opacity: .32, depthWrite: false, fog: false })); m.position.set(g.x(i), g.yz - .25 + bh / 2, .3); g.hg.add(m); const r = new T.Mesh(new T.PlaneGeometry(.018, bh), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: i % 7 === 6 ? .3 : .12, depthWrite: false })); r.position.set(g.x(i) + sw / 2, m.position.y, .31); if (i < N - 1) g.hg.add(r); }
      g.bar = new T.Mesh(new T.PlaneGeometry(g.x(N - 1) - g.x(0) + bw, .09), new T.MeshBasicMaterial({ color: K.col('#ffe58a'), transparent: true, opacity: .6, depthWrite: false, blending: T.AdditiveBlending, fog: false })); g.bar.position.set(0, g.yz, .34); g.hg.add(g.bar);
      g.takt = [...Array(8)].map(() => { const l = new T.Mesh(new T.PlaneGeometry(g.x(N - 1) - g.x(0) + bw, .025), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false })); l.position.z = .32; g.hg.add(l); return l; });
    },
    leg(g) { const l = Spiel.gui.querySelectorAll('.saiten i'); Spiel.cam.updateMatrixWorld(); l.forEach((e, i) => { const [x, y] = Spiel.ort(v3(g.x(i), .06, .65)); e.style.left = x + 'px'; e.style.top = y + 'px'; }); g.sx = [...Array(g.N)].map((_, i) => Spiel.ort(v3(g.x(i), g.yz, .4))[0]); },
    knopf(g, k) { if (g.ph === 'frei' && k === 'liste') { Spiel.tipp(''); this.harfe(g, 8); return this.wahl(g); } if (g.ph !== 'wahl') return; if (k === 'frei') return frei(g); Snd.zupf(HZ[0], .5, 1); Snd.zupf(HZ[2], .4, 1); this.los(g, +k); },
    // Eine Saite klingt. Trifft sie eine fällige Perle, zählt der Ton (genau = 1, im Fenster = 0,88, knapp zu spät = 0,5).
    // Sonst klingt sie nur leise und zählt als daneben (siehe wert). Getippt daneben beendet die Serie, ganz ohne Meldung.
    zupf(g, i, wisch) {
      const s = g.sai[i]; s.a = 1; s.w = 0; if (g.ph === 'frei') { Snd.zupf(hz(i), .5, g.lv > 0); s.b = 1; Spiel.fx.funken(v3(g.x(i), g.yz, .6), wisch ? 2 : 5, [KF(i), '#ffffff'], .5); return; }
      let b = null, dd = 9; for (const n of g.no) if (!n.ph && n.n === i) { const r = n.z - g.lz; if (r < g.tol && r > -g.tol * SPAET) { b = n; dd = Math.abs(r); } break; }
      Snd.zupf(hz(i), b ? .55 : .26, g.lv > 0); if (!b) { g.falsch = (g.falsch || 0) + 1; if (!wisch && g.serie) { g.serie = 0; this.serie(g); } return; }
      b.ph = 1; g.kug[g.no.indexOf(b)].visible = false; g.ok++; g.serie++; g.max = Math.max(g.max, g.serie); const perf = dd < g.tol * (g.lv > 4 ? .65 : .5) && !wisch; g.sum += perf ? 1 : dd < g.tol ? .88 : .5; s.b = 1;
      const p = v3(g.x(i), g.yz, .6); Spiel.fx.funken(p, perf ? 10 : 5, [KF(i), '#ffffff', '#ffd84a'], .55); if (perf) Spiel.fx.blitz(p, '#ffffff', .9); if (g.serie === 10 || g.serie === 25 || g.serie === 50 || g.serie === 100) { Spiel.wort(`${g.serie} am Stück!`, v3(0, 3.2, .6), 'lang'); Snd.buzz(30); if (g.serie === 10) Snd.wuff(); }
      Spiel.stand(g.ok / g.no.length); this.serie(g);
    },
    // Anzeige "… am Stück": DOM nur anfassen, wenn sich wirklich etwas ändert
    serie(g) { const e = g.se; if (!e) return; const weg = g.serie < 5; if (e.hidden !== weg) e.hidden = weg; if (!weg) { const t = g.serie + ' am Stück'; if (t !== g.seT) { g.seT = t; e.textContent = t; } } },
    nah(g, x) { let b = 0; for (let i = 1; i < g.N; i++) if (Math.abs(g.sx[i] - x) < Math.abs(g.sx[b] - x)) b = i; return b; },
    // Getroffen wird die nächste Saite. Mit der Pedalharfe zählt auch knapp daneben für eine Perle, die gerade fällig ist.
    // Bei 12 und 15 Saiten gilt das immer: Dort sind die Saiten auf dem Handy schmaler als ein Finger. Gilt genau so lange, wie der Ton auch zählt (siehe zupf).
    down(g, p) { if (g.ph !== 'spiel' && g.ph !== 'frei') return; let i = this.nah(g, p.x); if (g.lv >= 4 || g.N > 8) { const ab = (g.sx[1] - g.sx[0]) * .9, n = g.no.filter(n => !n.ph && n.z - g.lz < g.tol && n.z - g.lz > -g.tol * SPAET && Math.abs(g.sx[n.n] - p.x) < ab).sort((a, b) => Math.abs(g.sx[a.n] - p.x) - Math.abs(g.sx[b.n] - p.x))[0]; if (n) i = n.n; } g.li2 = i; this.zupf(g, i); },
    move(g, p, a) { if (g.ph !== 'spiel' && g.ph !== 'frei') return; const v = Math.min(a.x, p.x), n = Math.max(a.x, p.x), l = [...Array(g.N).keys()].filter(i => g.sx[i] > v && g.sx[i] <= n); if (p.x < a.x) l.reverse(); for (const i of l) if (i !== g.li2) { g.li2 = i; this.zupf(g, i, 1); } },
    taste(g, k) { const i = TASTEN.indexOf(String(k).toLowerCase()); if (i >= 0 && i < g.N && (g.ph === 'spiel' || g.ph === 'frei')) this.zupf(g, i); },
    step(g, dt) {
      if (Spiel.host.clientWidth !== g.wb || Spiel.host.clientHeight !== g.hb) { g.wb = Spiel.host.clientWidth; g.hb = Spiel.host.clientHeight; if (g.ph === 'frei' && g.N !== freiN()) frei(g, 1); else this.leg(g); }
      if (g.ph === 'wahl' && g.t > .05 && gSchritt()) {} // Gesichter: ein kleiner Schritt pro Bild
      else if (g.ph === 'wahl' && g.gs && g.gs.length && g.t > .05) gesicht(g); // danach nur noch zuordnen (schon gemalt und hochgeladen, darum schnell)
      else if (g.ph === 'wahl' && (g.sv || 0) < 15) { Snd.zupfVor?.([hz(g.sv || 0)]); g.sv = (g.sv || 0) + 1; } // Klänge der Saiten nach und nach vorbereiten, solange die Liederliste offen ist
      const nah = g.nahA && g.nahA.length === g.N ? g.nahA.fill(9) : (g.nahA = new Array(g.N).fill(9));
      if (g.ph === 'spiel' && !g.aus) {
        g.lz += dt; // Das Lied läuft immer gleich schnell weiter
        for (let i = 0; i < g.no.length; i++) { const n = g.no[i]; if (n.ph) continue; const m = g.kug[i], r = n.z - g.lz; if (r < nah[n.n]) nah[n.n] = r; m.position.y = g.yz + r * TEMPO; m.visible = m.position.y < OBEN - .02 && m.position.y > .12; if (m.visible) m.scale.setScalar(Math.min(1, (OBEN - m.position.y) / .5 + .35) * (1 + (Math.abs(r) < .12 ? .16 : 0))); if (r < -g.tol * SPAET) { n.ph = 2; m.visible = false; g.serie = 0; this.serie(g); } }
        if (g.lz > g.ende + 1.5 || g.lz > g.ende + .2 && g.no.every(n => n.ph)) this.fertig(g);
      } else if (g.ph === 'fertig' && !g.aus && g.t > g.bis) { const e = g.erg; Spiel.ende(g.q2, e.auf ? `Level ${hl().l} geschafft!` : g.q2 > .8 ? `Applaus! ${g.max} Töne am Stück.` : 'Das Lied sitzt bald!'); }
      if (g.takt) { const b = g.spb || .6, n = g.takt.length; g.takt.forEach((l, k) => { const y = g.yz + (((k * b - g.lz) % (n * b)) + n * b) % (n * b) * TEMPO; l.position.y = y; l.visible = g.ph === 'spiel' && y < OBEN - .05 && y > g.yz - .05; l.material.opacity = .28 * Math.min(1, (OBEN - y) / .8) * (k % 4 ? .55 : 1); }); g.bar.material.opacity = .55 + Math.sin(g.t * 6) * .08 + Math.min(.35, g.serie * .02); }
      // Saiten schwingen, Ringe zeigen den richtigen Moment. Mit den leuchtenden Saiten glüht die nächste Saite schon vorher.
      g.sai.forEach((s, i) => { s.a = Math.max(0, s.a - dt * (g.lv ? .75 : 1.5)); s.b = Math.max(0, s.b - dt * 2.4); s.w += dt; const aus = s.a * s.a * .085 * Math.max(.6, g.f); if (s.a > 0 || s.an) { s.an = s.a > 0; const p = s.v, f = Math.sin(s.w * 78), f2 = Math.sin(s.w * 131); for (let k = 0; k < p.count; k++) { const h = (s.x0[k * 3 + 1] + (OBEN - UNTEN) / 2) / (OBEN - UNTEN); p.array[k * 3] = s.x0[k * 3] + (Math.sin(h * Math.PI) * f + Math.sin(h * Math.PI * 2) * f2 * .4) * aus; } p.needsUpdate = true; }
        const r = g.ph === 'spiel' ? nah[i] : 9, bald = g.lv > 2 && r < 1.3 ? .5 * (1 - Math.max(0, r) / 1.3) : 0; s.l.material.opacity = Math.min(.9, s.a * .4 + s.b * .45 + bald); s.m.material.emissiveIntensity = .25 + s.a * 1.1 + bald; s.r.scale.setScalar(1 + s.b * .45); s.r.material.opacity = .55 + s.b * .45 + (r < .6 ? .4 : 0); s.z.material.opacity = r < .8 ? Math.min(.95, (.8 - r) * 2) : 0; s.z.scale.setScalar(.22 + Math.max(0, r) * .75); });
      const an = g.no.length ? g.ok / g.no.length * 14 : 0; const LF = g.lf ||= [K.col('#6b5a52'), K.col('#ffe9a8')]; g.lampen.forEach((l, i) => { l.a += ((i < an ? 1 : 0) - l.a) * Math.min(1, dt * 4); l.m.material.color.copy(LF[0]).lerp(LF[1], l.a); l.h.material.opacity = l.a * (.55 + Math.sin(g.t * 3 + i) * .08 + Math.min(.3, g.serie * .015)); });
      const fr = g.aus && g.q > .4 || g.ph === 'fertig', takt = g.lz / (g.spb || .6) * Math.PI; g.ty.userData.gl = klemm(.3 + g.serie * .05, 0, 1); g.ty.userData.pose(fr ? 'jubel' : 'sitzen', g.t); g.leute.forEach((m, i) => { m.userData.pose(fr ? 'jubel' : g.serie > 14 ? 'winken' : '', g.t * (fr ? 5 : 2) + i); m.rotation.z = fr ? 0 : Math.sin(takt / 2 + i) * .05; }); if (g.lv > 4 && g.ok && Math.random() < dt * 5) Spiel.fx.blitz(v3(zuf(-2, 2), zuf(2, 6), -.5), '#ffd84a', .5);
    },
    // Lied vorbei: Sterne zählen. Level-Sterne gibt es nur für Lieder ab dem eigenen Level. Bei einem neuen Level kurz feiern.
    fertig(g) {
      g.ph = 'fertig'; const q = g.q2 = wert(g), h = hl(), l = LIEDER[g.li], s = sterne(q), alt = h.l; h.b[l[0]] = Math.max(h.b[l[0]] || 0, s); let plus = 0;
      if (l[4] >= h.l && h.l < MAXL) { plus = s; h.p += s; if (h.p >= NEED[h.l]) { h.p -= NEED[h.l]; h.l++; if (h.l >= MAXL) h.p = 0; } } speichern(); g.erg = { s, plus, auf: h.l > alt, wild: s < sterne(Math.min(1, g.sum / g.no.length)) };
      if (g.erg.auf) { const neu = LISTE.filter(x => x[4] === h.l).map(x => x[0]); Spiel.gui.innerHTML = `<div class="tafel ok hl-auf"><b>Level ${h.l} geschafft!</b><small>${neu.length ? `Neue Lieder: ${neu.slice(0, 3).join(', ')}${neu.length > 3 ? ' und mehr' : ''}` : 'Weiter so!'}</small></div>`; Spiel.tipp(''); Spiel.stand(1, `Level ${h.l}`); Snd.fanfare(); Spiel.fx.funken(v3(0, 3.4, .8), 40, ['#ffd84a', '#ffffff', '#ff5a4f', '#43d17a'], 1.2); g.bis = g.t + 3.2; } else g.bis = g.t + 1;
    },
    jubel(g) {
      Merk.merke(lkey(LIEDER[g.li])); const h = hl(), e = g.erg || { plus: 0 }, rest = NEED[h.l] - h.p;
      g.fakt = h.l >= MAXL ? (e.auf ? 'Du hast das höchste Harfen-Level geschafft! Jetzt sind alle Lieder frei.' : 'Höchstes Harfen-Level! Such dir jedes Lied aus.') : e.auf ? `Harfen-Level ${h.l}! Die neuen Lieder sind länger und schwerer. Noch ${rest} Sterne bis Level ${h.l + 1}.` : e.wild ? `Zupf nur, wenn eine Perle im Ring ist. Wildes Streichen gibt weniger Sterne.` : e.plus ? `${e.plus} Level-${e.plus > 1 ? 'Sterne' : 'Stern'} dazu. Noch ${rest} bis Harfen-Level ${h.l + 1}.` : LIEDER[g.li][4] < h.l ? `Für Harfen-Level ${h.l + 1} zählen nur Lieder ab Level ${h.l}. Noch ${rest} Sterne.` : `Noch ${rest} Sterne bis Harfen-Level ${h.l + 1}. Spiel genau im Takt, dann gibt es mehr.`;
    },
  });
  // Im Haus vorbereiten, sobald alle Figuren stehen und gerade kein Spiel offen ist: ein Schritt, dann eine kurze Pause. So ist beim Öffnen der Harfe meist schon alles fertig.
  const warte = (n, f) => n > 0 ? requestAnimationFrame(() => warte(n - 1, f)) : f(); // n Bilder warten (läuft nicht, solange die Seite versteckt ist)
  const imHaus = () => { if (typeof Spiel === 'undefined' || Spiel.g) return void warte(60, imHaus); gPlan(); if (gSchritt()) warte(5, imHaus); };
  if (typeof addEventListener === 'function') addEventListener('load', () => { if (typeof Haus !== 'undefined' && Haus.bereit) Haus.bereit.then(() => warte(54, imHaus)); });
}
