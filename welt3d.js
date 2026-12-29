// Ein Renderer für alles, dazu Licht und Ton.
const $ = id => document.getElementById(id), klemm = (x, a, b) => Math.max(a, Math.min(b, x)), zuf = (a, b) => a + Math.random() * (b - a), eins = a => a[Math.floor(Math.random() * a.length)];
const misch = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const World = (() => {
  const T = THREE, r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = .92; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.setClearColor(0, 0);
  // Gefundene Grafikstufe merken (eigener Schlüssel, nicht bei den Spielständen): beim nächsten Start gleich passend. Nach 3 Tagen wird neu gemessen.
  const TK = 'flucht-tempo-v1'; let gemerkt = null; try { const x = JSON.parse(localStorage.getItem(TK)); if (x && Date.now() - x.t < 3 * 864e5 && x.pr > 0) gemerkt = x; } catch {}
  const MAX = Math.min(devicePixelRatio || 1, 2); let aus = false, pr = gemerkt ? Math.min(MAX, gemerkt.pr) : matchMedia('(pointer:coarse)').matches ? Math.min(MAX, 1.6) : MAX, host = null, W = 0, H = 0, mittel = .016, bilder = 0, sinkt = 0; r.setPixelRatio(pr);
  function mount(el) { if (host !== el) { host = el; el.prepend(r.domElement); W = 0; } }
  function draw(scene, cam, dt) {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    if (sinkt) { sinkt = 0; r.setPixelRatio(pr); W = 0; } if (w !== W || h !== H) { W = w; H = h; r.setSize(w, h, false); }
    if (cam.aspect !== w / h) { cam.aspect = w / h; cam.updateProjectionMatrix(); }
    Optik.wind.value += Math.min(.05, dt); const px = r.getPixelRatio(); Optik.male(r, scene, cam, dt, Math.round(w * px), Math.round(h * px));
    if (dt < .25 && !document.hidden && !aus) { mittel += (Math.min(dt, .034) - mittel) * .05; if (++bilder > 80) { if (!spielt()) { lahmZ = 0; tempo(); } else imLied(dt); } } /* ein einzelner Hänger zählt höchstens wie ein 30-Hz-Bild: nur dauerhaftes Ruckeln senkt die Grafikstufe. Umschalten baut alle Bildpuffer neu (ein Hänger!), darum mitten in einem Lied (ph 'spiel') höchstens einmal und nur, wenn es über 2,5 s am Stück ruckelt */
  }
  // Ruckelt es, wird das Bild gröber, dann einfacher. Bringt das nichts, bremst das Handy selbst (Stromsparen), dann bleibt es scharf.
  let ph = 0, vorher = 0, hoch = Math.min(MAX, gemerkt?.hoch || 1.6), grenze = gemerkt?.grenze || .0195;
  const merkT = () => { try { localStorage.setItem(TK, JSON.stringify({ pr, tier: Optik.tier, grenze, hoch, fein: Optik.FEIN.value, t: Date.now() })); } catch {} };
  const schalt = (p, n) => { pr = p; ph = n; sinkt = 1; bilder = 0; if (n !== 1) merkT(); };
  // Beim Start: gemerkte Stufe und Feinheit setzen. Gibt false zurück, wenn nichts gemerkt ist.
  const tempoStart = () => { if (!gemerkt) return false; Optik.tier = gemerkt.tier; if (gemerkt.fein === 0) Optik.FEIN.value = 0; return true; };
  // Läuft gerade ein Spiel? Dann ruht Hintergrund-Arbeit (Porträts malen), damit nichts hakt.
  // Im Lied: höchstens einmal pro Spiel senken, und nur bei dauerhaftem Ruckeln (Mittel über 2,5 s deutlich zu langsam). Ein einzelner Hänger reicht nie.
  let lahmZ = 0, liedG = null; const imLied = dt => { const g = Spiel.g; if (g === liedG || ph === 1) return; lahmZ = mittel > grenze * 1.1 ? lahmZ + dt : Math.max(0, lahmZ - dt * 2); if (lahmZ > 2.5) { lahmZ = 0; liedG = g; tempo(); } };
  const imSpiel = () => typeof Spiel !== 'undefined' && !!Spiel.g, spielt = () => imSpiel() && Spiel.g.ph === 'spiel' && !Spiel.g.aus;
  function tempo() {
    const lahm = mittel > grenze; if (grenze > .02 && mittel < .0175) { grenze = .0195; merkT(); }
    if (ph === 1) { if (mittel > vorher * .9 && vorher < .04) { grenze = vorher * 1.2; schalt(MAX, 0); } else if (lahm) { Optik.tier = 1; schalt(1.25, 2); } else schalt(hoch, 0); }
    else if (lahm) { vorher = mittel; if (pr <= hoch) hoch = 1.25; if (pr > 1.3) schalt(1.25, 1); else if (Optik.tier > 1) { Optik.tier = 1; schalt(pr, 2); } else if (pr > 1) schalt(1, 2); else { Optik.FEIN.value = 0; merkT(); } }
  }
  // Nimmt das Handy dem Spiel den Grafikspeicher weg, lädt es neu. Der Spielstand ist gespeichert.
  let weg = 0; r.domElement.addEventListener('webglcontextlost', () => { weg = setTimeout(() => { if (typeof Notiz !== 'undefined') Notiz.neu('Grafik war weg, Seite neu geladen'); location.reload(); }, 2500); }); r.domElement.addEventListener('webglcontextrestored', () => clearTimeout(weg));
  function light(scene, o = {}) {
    K.sky(scene, r); scene.add(new T.HemisphereLight(K.col('#dcecff'), K.col('#a89a7c'), .5)); const ri = new T.DirectionalLight(K.col('#9fc8ff'), .45); ri.position.set(14, 12, -18); scene.add(ri);
    const d = new T.DirectionalLight(K.col('#ffe9c6'), o.i || 1.5); d.position.set(...(o.pos || [-9, 20, 16])); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); const s = o.s || 10, c = d.shadow.camera; c.left = c.bottom = -s; c.right = c.top = s; c.far = 90; d.shadow.bias = -.0005; d.shadow.normalBias = .03; scene.add(d, d.target); return d;
  }
  // Kleine Bilder für Karten und Sprechblasen: Modell einmal fotografieren.
  // Fertige Bilder merkt sich das Gerät (IndexedDB), damit es beim nächsten Öffnen nicht jede Figur neu bauen muss.
  // BILD_V hochzählen, sobald sich Aussehen von Figuren, Tieren oder Sachen ändert – dann werden alle Bilder neu gemalt.
  const BILD_V = '2026-12-28d', FERTIG = window.FIGURENBILDER || {}, bilderC = { ...FERTIG }; let fs, fc, db = null;
  const lager = () => db ||= new Promise(ok => { try { const q = indexedDB.open('flucht-bilder', 1); q.onupgradeneeded = () => q.result.createObjectStore('b'); q.onsuccess = () => ok(q.result); q.onerror = q.onblocked = () => ok(null); } catch { ok(null); } });
  async function bilderLaden() {
    const d = await lager(); if (!d) return;
    await new Promise(ok => { try { const tx = d.transaction('b', 'readwrite'), s = tx.objectStore('b'), c = s.openCursor(); let n = 0; c.onsuccess = () => { const z = c.result; if (!z) return; const v = z.value; if (FERTIG[z.key]) z.delete(); else if (v && v.v === BILD_V && typeof v.u === 'string' && ++n <= 400) { if (!bilderC[z.key]) bilderC[z.key] = v.u; } else z.delete(); z.continue(); }; tx.oncomplete = tx.onerror = tx.onabort = () => ok(); } catch { ok(); } });
  }
  const merken = (key, u) => setTimeout(async () => { try { const d = await lager(); if (d) d.transaction('b', 'readwrite').objectStore('b').put({ v: BILD_V, u }, key); } catch {} }, 400);
  function foto(key, bau, o = {}) {
    if (bilderC[key]) return bilderC[key]; if (!fs) { fs = new T.Scene(); light(fs, { s: 5 }); fc = new T.PerspectiveCamera(26, 1, .1, 60); }
    const m = bau(); m.userData.auf?.(); fs.add(m); m.updateMatrixWorld(true); const b = new T.Box3().setFromObject(m), c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3()); let R = Math.max(s.x, s.y, s.z * .7) * .5;
    if (o.kopf) { c.set(0, o.kopf, 0); R = o.r || .72; } const d = R / Math.tan(13 * Math.PI / 180) * 1.12; fc.position.set(c.x + d * (o.dx ?? .22), c.y + d * (o.dy ?? .16), c.z + d * .97); fc.lookAt(c);
    const alt = r.getPixelRatio(); r.setPixelRatio(1); const px = o.px || 300; r.setSize(px, px, false); r.setRenderTarget(null); r.shadowMap.autoUpdate = true; r.shadowMap.needsUpdate = true; r.clear(); const ex = r.toneMappingExposure; r.toneMappingExposure = /^(p|ganz)-(?!tyson)/.test(key) ? .93 : 1.16; r.render(fs, fc); r.toneMappingExposure = ex; const u = r.domElement.toDataURL('image/png'); r.setPixelRatio(alt); W = 0; fs.remove(m);
    merken(key, u); return bilderC[key] = u;
  }
  // Wie foto, aber ohne Hänger: Ist das Bild noch nicht da, kommt erst ein leeres Bild zurück. Gemalt wird danach in kleinen Häppchen
  // (höchstens etwa 12 ms am Stück), dann bekommen alle <img data-foto="key"> ihr fertiges Bild.
  const LEER = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', spaet = new Map(), vorl = {}; let slauf = 0;
  const einsetzen = (key, u) => { for (const i of document.querySelectorAll('img[data-foto]')) if (i.dataset.foto === key && i.getAttribute('src') !== u) i.src = u; };
  const nachziehen = () => { for (const i of document.querySelectorAll('img[data-foto]')) { const u = bilderC[i.dataset.foto] || vorl[i.dataset.foto]; if (u && i.getAttribute('src') === LEER) i.src = u; } };
  // Erst nach dem nächsten gezeigten Bild malen, damit Blatt und Menü vorher schon zu sehen sind
  const planen = () => { if (!slauf) slauf = requestAnimationFrame(() => setTimeout(abarbeiten, 0)); };
  function abarbeiten() {
    slauf = 0; const t0 = performance.now(), sp = imSpiel(); let warte = 0;
    // Während eines Spiels nur Bilder malen, die das Spiel selbst gerade zeigt. Der Rest wartet, bis das Spiel vorbei ist.
    for (const [key, j] of spaet) { if (performance.now() - t0 > 12) break; if (sp && !document.querySelector(`#game img[data-foto="${key}"]`)) { warte++; continue; } spaet.delete(key); let u; try { u = foto(key, j.bau, j.o); } catch (e) { console.warn('foto', key, e); continue; } vorl[key] = u; einsetzen(key, u); }
    if (spaet.size > warte) planen(); else if (spaet.size) { slauf = -1; setTimeout(() => { slauf = 0; planen(); }, 700); } else setTimeout(nachziehen, 300);
  }
  function fotoSpaeter(key, bau, o = {}) {
    if (bilderC[key]) return bilderC[key]; spaet.set(key, { bau, o }); planen(); return vorl[key] || LEER;
  }
  // aussetzen: gedrosseltes Zeichnen (Blatt offen) zählt nicht fürs Tempo; neuZeichnen: Leinwand hat gerade ein Foto statt der Welt (dann gleich neu zeichnen)
  return { r, mount, draw, light, foto, fotoSpaeter, bilderLaden, tempoStart, set aussetzen(v) { aus = !!v; }, get neuZeichnen() { return !W; } };
})();
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const Snd = (() => {
  let ac, bus, geste = -1e9; const an = () => { if (window.S && !S.ton) return null; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); return ac; } catch { return null; } };
  for (const e of ['touchend', 'click']) addEventListener(e, () => { geste = performance.now(); an(); if (ruf && geste - ruf.t > 250) { leise(ruf.g, .15); ruf = null; } }, { capture: true, passive: true }); // Handys geben den Ton erst beim Antippen frei, auch nach einem Anruf oder App-Wechsel. Ein Tipp beendet auch das Klingeln.
  // Letzte Stufe vor dem Lautsprecher für Spieltöne, Sprache und Hintergrundmusik zusammen: Kommen Lars-Satz und Fanfare gleichzeitig, wird nichts verzerrt abgeschnitten.
  // Bis 0,8 (-2 dBFS) bleibt alles unverändert, darüber wird weich gerundet bis höchstens 0,97. Rechnet jeden Wert für sich, kann also nicht pumpen. Lieder und Mikrofon laufen nicht hier durch.
  let letzte; function haupt() {
    const a = an(); if (!a) return null; if (letzte?.context === a) return letzte; const d = a.createWaveShaper(), c = new Float32Array(4097); letzte = a.createGain(); letzte.gain.value = .5; // halb hinein, damit die Kurve bis zum Doppelten reicht
    for (let i = 0; i < c.length; i++) { const x = i / 1024 - 2, b = Math.abs(x); c[i] = Math.sign(x) * (b < .8 ? b : .8 + .17 * Math.tanh((b - .8) / .17)); } d.curve = c; letzte.connect(d).connect(a.destination); return letzte;
  }
  // Gemeinsamer Ausgang aller Spieltöne: ein Regler (hier lässt sich alles auf einmal leiser drehen) und ein weicher Begrenzer mit Decke bei -3 dBFS.
  // Bis -6 dBFS bleibt der Klang unverändert. Kein DynamicsCompressor: Der blendet in Safari nach dem Start erst langsam auf und verschluckt den ersten Ton.
  function aus() {
    const a = an(); if (!a) return null; if (bus?.context === a) return bus; const d = a.createWaveShaper(), c = new Float32Array(2049); bus = a.createGain();
    for (let i = 0; i < c.length; i++) { const x = i / 1024 - 1, b = Math.abs(x); c[i] = Math.sign(x) * (b < .5 ? b : .5 + .205 * Math.tanh((b - .5) / .205)); } d.curve = c; bus.connect(d).connect(haupt()); return bus;
  }
  // Fertig gerechnete Klänge aus klang.js. Gerechnet wird nach dem Laden in kleinen Häppchen, damit das erste Antippen nie wartet
  const daten = {}, puffer = {}, hol = (n, i) => daten[n + i] ||= Klang.rechne(n, i), leise = (g, d) => { try { const t = ac.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, d / 3); } catch {} };
  if (typeof Klang !== 'undefined') { const l = ['klack', 'gut', 'kauf', 'wusch', 'blub', 'schlecht', 'fanfare', ...Object.keys(Klang.REZEPT)].flatMap(n => [...Array(Klang.anzahl(n))].map((_, i) => [n, i])), weiter = () => { let x; while ((x = l.shift()) && daten[x[0] + x[1]]); if (x) { hol(...x); setTimeout(weiter, 40); } }; setTimeout(weiter, 300); }
  // Rang: Kommen mehrere Melodietöne zusammen, gewinnt der wichtigere, der andere verstummt weich. zu = so lange (ms) haben kleinere Töne Pause, hund = so lange wartet Tysons Bellen
  const RANG = { klack: [0, 0, 0], schlecht: [1, 90, 200], gut: [1, 90, 180], glitzer: [2, 200, 400], pling: [2, 200, 300], kauf: [2, 200, 260], fanfare: [3, 950, 1050] }, letzt = {}; let vorn = null, ruf = null;
  const streu = (a, b) => a + Math.random() * (b - a);
  function spiel(n, { i = 0, v = 1, tempo = 1, w = 0 } = {}) {
    const a = an(); if (!a || typeof Klang === 'undefined') return; const jetzt = performance.now(), r = RANG[n]; if (a.state !== 'running' && jetzt - geste > 1200) return; // noch kein Tipp: lieber still, sonst käme später alles auf einmal
    if (jetzt - (letzt[n]?.t ?? -1e9) < 50 && !(n === 'gut' && i > letzt[n].i)) return; // Doppelte im selben Augenblick zählen einmal, bei Erfolg der höchste
    if (r && vorn) { const her = jetzt - vorn.t; if (r[0] < vorn.r && her < vorn.zu) return; if (r[0] > vorn.r && her < 400 || r[0] && r[0] === vorn.r && her < 50) leise(vorn.g, .05); } if (n === 'wuff' && vorn) w = Math.max(w, (vorn.hund - (jetzt - vorn.t)) / 1000);
    let b = puffer[n + i]; if (!b) { const d = hol(n, i); b = puffer[n + i] = a.createBuffer(2, d[0].length, Klang.SR); d.forEach((x, c) => b.getChannelData(c).set(x)); }
    const o = a.createBufferSource(), g = a.createGain(); o.buffer = b; o.playbackRate.value = tempo; g.gain.value = v; o.connect(g).connect(aus()); o.start(a.currentTime + w); letzt[n] = { t: jetzt, i }; if (r?.[0]) vorn = { r: r[0], zu: r[1], hund: r[2], t: jetzt, g }; return g;
  }
  // Geräusche wechseln Variante, Tempo und Lautstärke ein wenig, Melodietöne bleiben sauber gestimmt
  const geraeusch = (n, a = .94, b = 1.07) => spiel(n, { i: Math.floor(Math.random() * Klang.anzahl(n)), tempo: streu(a, b), v: streu(.8, 1.05) }), melodie = (n, i = 0, v = 1) => spiel(n, { i, tempo: streu(.9988, 1.0012), v: v * streu(.9, 1.03) });
  const saiten = {}; let raum;
  return {
    ac: () => an(), aus, haupt,
    gut(n = 0) { n = Math.max(0, Math.round(n) || 0); melodie('gut', n < 9 ? n : n % 2 ? 8 : 7); }, // lange Serien wechseln oben ab, statt schrill zu werden oder wieder tief anzufangen
    fanfare() { if (performance.now() - (letzt.fanfare?.t ?? -1e9) < 2800) return melodie('glitzer'); if (melodie('fanfare') && typeof Mucke !== 'undefined') Mucke.platzMachen(); }, // die Musik wird dafür kurz leiser. Zweiter Jubel gleich danach: nur noch Glitzern
    kauf() { melodie('kauf'); }, schlecht() { melodie('schlecht'); }, pling() { melodie('pling'); }, glitzer() { melodie('glitzer'); }, klingel() { melodie('klingel'); }, hupe() { melodie('hupe'); }, ring() { const g = spiel('ring'); if (g) ruf = { g, t: performance.now() }; },
    klack() { geraeusch('klack', .93, 1.08); }, klick() { geraeusch('klack', 1.05, 1.18); }, wusch() { geraeusch('wusch'); }, wisch() { geraeusch('wisch', .88, 1.14); }, wasser() { geraeusch('wasser', .9, 1.1); }, spray() { geraeusch('spray'); }, matsch() { geraeusch('matsch', .9, 1.1); }, blub() { geraeusch('blub', .97, 1.03); }, brumm() { geraeusch('brumm', .98, 1.02); },
    tusch() { spiel('tusch'); }, wuff() { geraeusch('wuff', .95, 1.06); }, furz() { geraeusch('furz', .88, 1.12); }, ruelps() { geraeusch('ruelps', .94, 1.06); },
    // Gezupfte Saite (Karplus-Strong), klingt nach echter Harfe
    // zupfVor: Saiten-Klänge und Hall schon vorher ausrechnen (z. B. vor einem Lied), dann kostet der erste Ton einer Saite nichts extra
    zupfVor(fs, hall = 1) { const a = an(); if (!a) return; for (const f of fs) Snd.zupf(f, 0, hall, 1); },
    zupf(f, v = .5, hall = 0, nur = 0) { const a = an(); if (!a) return; if (!saiten[f]) { const n = Math.round(a.sampleRate / f), L = Math.round(a.sampleRate * 1.8), b = a.createBuffer(1, L, a.sampleRate), x = b.getChannelData(0); let m = 0; for (let i = 0; i < n; i++) { m = m * .55 + (Math.random() * 2 - 1) * .45; x[i] = m; } for (let i = n; i < L; i++) x[i] = (x[i - n] + (i > n ? x[i - n - 1] : 0)) * .4985; for (let i = 0; i < L; i++) x[i] *= 1 - i / L; saiten[f] = b; } const o = a.createBufferSource(), g = a.createGain(); o.buffer = saiten[f]; g.gain.value = v * 1.6; o.connect(g).connect(aus()); if (hall) { if (!raum) { raum = a.createConvolver(); const n = Math.round(a.sampleRate * 1.7), b = a.createBuffer(2, n, a.sampleRate); for (const c of [0, 1]) { const x = b.getChannelData(c); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); } raum.buffer = b; const l = a.createGain(); l.gain.value = .16; raum.connect(l).connect(aus()); } if (!nur) g.connect(raum); } if (!nur) o.start(); },
    buzz(n) { try { if (window.S?.ton) navigator.vibrate?.(n); } catch {} },
  };
})();
