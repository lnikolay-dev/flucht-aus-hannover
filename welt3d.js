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
  let weg = 0; r.domElement.addEventListener('webglcontextlost', () => { weg = setTimeout(() => location.reload(), 2500); }); r.domElement.addEventListener('webglcontextrestored', () => clearTimeout(weg));
  function light(scene, o = {}) {
    K.sky(scene, r); scene.add(new T.HemisphereLight(K.col('#dcecff'), K.col('#a89a7c'), .5)); const ri = new T.DirectionalLight(K.col('#9fc8ff'), .45); ri.position.set(14, 12, -18); scene.add(ri);
    const d = new T.DirectionalLight(K.col('#ffe9c6'), o.i || 1.5); d.position.set(...(o.pos || [-9, 20, 16])); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); const s = o.s || 10, c = d.shadow.camera; c.left = c.bottom = -s; c.right = c.top = s; c.far = 90; d.shadow.bias = -.0005; d.shadow.normalBias = .03; scene.add(d, d.target); return d;
  }
  // Kleine Bilder für Karten und Sprechblasen: Modell einmal fotografieren.
  // Fertige Bilder merkt sich das Gerät (IndexedDB), damit es beim nächsten Öffnen nicht jede Figur neu bauen muss.
  // BILD_V hochzählen, sobald sich Aussehen von Figuren, Tieren oder Sachen ändert – dann werden alle Bilder neu gemalt.
  const BILD_V = '2026-12-13a', bilderC = {}; let fs, fc, db = null;
  const fluechtig = k => /lars/.test(k) && typeof Lars3D !== 'undefined' && Lars3D.status !== 'fertig' && Lars3D.status !== 'fehler';   // 3D-Lars lädt noch: Bild nur vorläufig
  const lager = () => db ||= new Promise(ok => { try { const q = indexedDB.open('flucht-bilder', 1); q.onupgradeneeded = () => q.result.createObjectStore('b'); q.onsuccess = () => ok(q.result); q.onerror = q.onblocked = () => ok(null); } catch { ok(null); } });
  async function bilderLaden() {
    const d = await lager(); if (!d) return;
    await new Promise(ok => { try { const tx = d.transaction('b', 'readwrite'), s = tx.objectStore('b'), c = s.openCursor(); let n = 0; c.onsuccess = () => { const z = c.result; if (!z) return; const v = z.value; if (v && v.v === BILD_V && typeof v.u === 'string' && ++n <= 400) { if (!bilderC[z.key]) bilderC[z.key] = v.u; } else z.delete(); z.continue(); }; tx.oncomplete = tx.onerror = tx.onabort = () => ok(); } catch { ok(); } });
  }
  const merken = (key, u) => setTimeout(async () => { try { const d = await lager(); if (d) d.transaction('b', 'readwrite').objectStore('b').put({ v: BILD_V, u }, key); } catch {} }, 400);
  function foto(key, bau, o = {}) {
    if (bilderC[key]) return bilderC[key]; if (!fs) { fs = new T.Scene(); light(fs, { s: 5 }); fc = new T.PerspectiveCamera(26, 1, .1, 60); }
    const m = bau(); m.userData.auf?.(); fs.add(m); m.updateMatrixWorld(true); const b = new T.Box3().setFromObject(m), c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3()); let R = Math.max(s.x, s.y, s.z * .7) * .5;
    if (o.kopf) { c.set(0, o.kopf, 0); R = o.r || .72; } const d = R / Math.tan(13 * Math.PI / 180) * 1.12; fc.position.set(c.x + d * (o.dx ?? .22), c.y + d * (o.dy ?? .16), c.z + d * .97); fc.lookAt(c);
    const alt = r.getPixelRatio(); r.setPixelRatio(1); const px = o.px || 300; r.setSize(px, px, false); r.setRenderTarget(null); r.shadowMap.autoUpdate = true; r.shadowMap.needsUpdate = true; r.clear(); const ex = r.toneMappingExposure; r.toneMappingExposure = /^(p|ganz)-(?!tyson)/.test(key) ? .93 : 1.16; r.render(fs, fc); r.toneMappingExposure = ex; const u = r.domElement.toDataURL('image/png'); r.setPixelRatio(alt); W = 0; fs.remove(m);
    if (fluechtig(key)) return u; merken(key, u); return bilderC[key] = u;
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
  let ac, rausch; const an = () => { if (window.S && !S.ton) return null; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); return ac; } catch { return null; } };
  for (const e of ['touchend', 'click']) addEventListener(e, an, { capture: true, passive: true }); // Handys geben den Ton erst beim Antippen frei, auch nach einem Anruf oder App-Wechsel
  function ton(f0, f1, d, v, ty = 'sine', w = 0) { const a = an(); if (!a) return; const t = a.currentTime + w, o = a.createOscillator(), g = a.createGain(); o.type = ty; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(a.destination); o.start(t); o.stop(t + d); }
  function luft(f0, f1, d, v, q = 1, w = 0) { const a = an(); if (!a) return; if (!rausch) { rausch = a.createBuffer(1, a.sampleRate * .6, a.sampleRate); const x = rausch.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const t = a.currentTime + w, o = a.createBufferSource(), b = a.createBiquadFilter(), g = a.createGain(); o.buffer = rausch; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(b).connect(g).connect(a.destination); o.start(t); o.stop(t + d); }
  const saiten = {}; let raum;
  return {
    ac: () => an(),
    gut(n = 0) { const f = 440 * Math.pow(1.122, Math.min(n, 10)); ton(f, f, .28, .13, 'triangle'); ton(f * 1.5, f * 1.5, .32, .1, 'triangle', .06); },
    schlecht() { ton(220, 130, .28, .14, 'triangle'); }, klack() { luft(1800, 500, .07, .35); ton(190, 80, .1, .25); }, wusch() { luft(500, 2400, .26, .25); }, wisch() { luft(900, 1500, .12, .09, 1.5); }, wasser() { luft(3200, 2200, .16, .12, .7); },
    fanfare() { [523, 659, 784, 1047].forEach((f, i) => ton(f, f, .3, .14, 'triangle', i * .1)); }, kauf() { ton(988, 988, .1, .12, 'triangle'); ton(1319, 1319, .35, .12, 'triangle', .08); },
    wuff() { ton(330, 150, .13, .2, 'sawtooth'); luft(700, 350, .12, .25, 1.2); ton(300, 140, .12, .18, 'sawtooth', .2); luft(700, 350, .11, .22, 1.2, .2); },
    furz() { ton(150, 72, .34, .22, 'sawtooth'); ton(118, 62, .3, .16, 'square', .16); luft(320, 140, .42, .3, 2); }, matsch() { luft(520, 180, .16, .4, 1.6); ton(150, 80, .12, .16); }, spray() { luft(4200, 3400, .12, .1, .5); }, brumm() { ton(88, 84, .16, .07, 'triangle'); },
    blub() { ton(520, 760, .07, .09); },
    tusch() { luft(260, 150, .12, .5, 1.2); ton(170, 90, .16, .32); luft(330, 190, .12, .5, 1.2, .17); ton(230, 120, .16, .3, 'sine', .17); luft(7200, 5200, .55, .3, .6, .4); ton(120, 60, .2, .3, 'sine', .4); },
    ring() { for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) ton(i % 2 ? 1047 : 880, i % 2 ? 1047 : 880, .09, .07, 'triangle', k * 1.1 + i * .09); },
    // Gezupfte Saite (Karplus-Strong), klingt nach echter Harfe
    // zupfVor: Saiten-Klänge und Hall schon vorher ausrechnen (z. B. vor einem Lied), dann kostet der erste Ton einer Saite nichts extra
    zupfVor(fs, hall = 1) { const a = an(); if (!a) return; for (const f of fs) Snd.zupf(f, 0, hall, 1); },
    zupf(f, v = .5, hall = 0, nur = 0) { const a = an(); if (!a) return; if (!saiten[f]) { const n = Math.round(a.sampleRate / f), L = Math.round(a.sampleRate * 1.8), b = a.createBuffer(1, L, a.sampleRate), x = b.getChannelData(0); let m = 0; for (let i = 0; i < n; i++) { m = m * .55 + (Math.random() * 2 - 1) * .45; x[i] = m; } for (let i = n; i < L; i++) x[i] = (x[i - n] + (i > n ? x[i - n - 1] : 0)) * .4985; for (let i = 0; i < L; i++) x[i] *= 1 - i / L; saiten[f] = b; } const o = a.createBufferSource(), g = a.createGain(); o.buffer = saiten[f]; g.gain.value = v * 1.6; o.connect(g).connect(a.destination); if (hall) { if (!raum) { raum = a.createConvolver(); const n = Math.round(a.sampleRate * 1.7), b = a.createBuffer(2, n, a.sampleRate); for (const c of [0, 1]) { const x = b.getChannelData(c); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); } raum.buffer = b; const l = a.createGain(); l.gain.value = .16; raum.connect(l).connect(a.destination); } if (!nur) g.connect(raum); } if (!nur) o.start(); },
    buzz(n) { try { if (window.S?.ton) navigator.vibrate?.(n); } catch {} },
  };
})();
