// Fannys Tonstudio: Band, Aufnahme und fertiger Song. Alles entsteht auf dem Gerät, nichts wird hochgeladen.
const Studio = (() => {
  const AK = { C: [48, 60, 64, 67], F: [41, 60, 65, 69], G: [43, 59, 62, 67], Am: [45, 60, 64, 69], Dm: [50, 57, 62, 65] }, hz = m => 440 * Math.pow(2, (m - 69) / 12), OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext, C = {};
  // Manche Seiten sperren das Mikrofon für eingebettete Spiele. Dann gibt es nur Mitsingen.
  const gesperrt = () => { if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext) return true; try { const p = document.permissionsPolicy || document.featurePolicy; if (p?.allowsFeature && !p.allowsFeature('microphone')) return true; } catch {} return !!window.claude || window !== window.top; };
  const nachhall = (ac, d = 1.4) => { const n = Math.round(ac.sampleRate * d), b = ac.createBuffer(2, n, ac.sampleRate); for (const c of [0, 1]) { const x = b.getChannelData(c); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3) * .5; } const k = ac.createConvolver(); k.buffer = b; return k; };
  // Die Band: Bass, Gitarre, Schlagzeug und auf Wunsch die Harfe mit der Melodie
  async function band(L, harfe = .5) {
    if (L.mp3) return lade(Snd.ac(), L.mp3.karaoke); // echtes Lied: die aufgenommene Band (ohne Gesang)
    const key = L.id + harfe; if (C[key]) return C[key]; const P = liedplan(L), sr = 32000, ac = new OAC(2, Math.ceil((P.dauer + 1.5) * sr), sr), aus = ac.createDynamicsCompressor(), hall = nachhall(ac), hg = ac.createGain(), s = P.s, rg = L.art === 'reggae', di = L.art === 'disco'; aus.threshold.value = -14; aus.ratio.value = 3; aus.connect(ac.destination); hg.gain.value = .5; hall.connect(hg).connect(aus);
    const nz = ac.createBuffer(1, sr, sr), nx = nz.getChannelData(0); for (let i = 0; i < sr; i++) nx[i] = Math.random() * 2 - 1;
    const ton = (t, f, d, v, ty, pan = 0, tief = 0, h = 0) => { const o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(); if (p.pan) p.pan.value = pan; o.type = ty; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + d); let x = o; if (tief) { const l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(tief * 2.4, t); l.frequency.exponentialRampToValueAtTime(tief, t + d * .6); o.connect(l); x = l; } x.connect(g).connect(p).connect(aus); if (h) p.connect(hall); o.start(t); o.stop(t + d + .02); };
    const rausch = (t, d, v, f, art = 'highpass', pan = 0) => { const o = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); o.buffer = nz; l.type = art; l.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(l).connect(g).connect(aus); o.start(t, Math.random() * .5); o.stop(t + d + .02); };
    const kick = (t, v = .55) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(44, t + .11); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .24); o.connect(g).connect(aus); o.start(t); o.stop(t + .26); }, snare = (t, v = .2) => { rausch(t, .15, v, 1500); ton(t, 190, .09, v * .7, 'triangle'); };
    const ak = [...P.ak]; for (let b = 0; b < VORSPIEL; b += 4) ak.unshift({ a: b ? 'C' : 'G', t: (VORSPIEL - 4 - b) * s, b: 4 }); ak.push({ a: 'C', t: (VORSPIEL + L.z.length * 8) * s, b: 4 }); const refr = t => P.zeilen.some(z => z.ref && t > z.von - s && t < z.bis + s);
    for (const { a, t, b } of ak) { const [ba, ...ob] = AK[a], laut = refr(t) ? 1.15 : 1; for (let q = 0; q < b; q++) { const u = t + q * s; // Bass und Gitarre im Wechsel
        if (rg) { if (q % 2 === 0) ton(u, hz(ba), s * .9, .34 * laut, 'triangle', 0, 400); if (q % 2 === 1) ton(u + s * .5, hz(ba + 7), s * .4, .22, 'triangle', 0, 400); ob.forEach((m, i) => ton(u + s * .5, hz(m), .16, .075 * laut, 'sawtooth', (i - 1) * .35, 1500)); if (q % 4 === 2) { kick(u); snare(u, .16); } rausch(u, .04, .05, 7500); rausch(u + s * .5, .05, .07, 7500); }
        else if (di) { kick(u, .5); if (q % 2) snare(u, .15 * laut); ton(u, hz(ba), s * .42, .28 * laut, 'sawtooth', 0, 320); ton(u + s * .5, hz(ba + 12), s * .4, .22 * laut, 'sawtooth', 0, 380); ob.forEach((m, i) => ton(u + s * .5, hz(m), .15, .065 * laut, 'square', (i - 1) * .4, 2200)); rausch(u + s * .5, .09, .075, 7000); rausch(u, .03, .03, 9000); } // Schlager-Disco: Bumm auf jedem Schlag
        else { if (q % 2 === 0) { ton(u, hz(q % 4 ? ba - 5 : ba), s * .85, .34 * laut, 'triangle', 0, 420); kick(u, .5); } else { ob.forEach((m, i) => ton(u, hz(m), .2, .085 * laut, 'sawtooth', (i - 1) * .4, 1700)); snare(u, .13 * laut); } rausch(u, .035, .045, 8000); rausch(u + s * .5, .03, .03, 8000); } }
      ob.forEach((m, i) => ton(t, hz(m + 12), b * s * .98, .02 * laut, 'sine', i - 1, 0, 1)); }
    for (let i = 0; i < 4; i++) rausch((VORSPIEL - 4 + i) * s, .03, .25, 2600, 'bandpass'); kick((VORSPIEL + L.z.length * 8) * s, .7); rausch((VORSPIEL + L.z.length * 8) * s, 1.4, .16, 6000);
    if (harfe) for (const n of P.n) { ton(n.t, n.h, Math.min(1.4, n.d + .5), .17 * harfe * 2, 'triangle', .2, 2600, 1); ton(n.t, n.h * 2, .35, .05 * harfe * 2, 'sine', .2, 0, 1); }
    return C[key] = await render(ac);
  }
  const render = ac => new Promise((ok, nein) => { ac.oncomplete = e => ok(e.renderedBuffer); const p = ac.startRendering(); p?.then?.(ok, nein); });
  // MP3s erst laden, wenn das Lied gespielt wird. Entpackt ist ein Lied rund 70 MB groß, darum bleiben nur die letzten 3 Dateien im Speicher.
  // Kommt 15 Sekunden lang gar nichts mehr an, aufgeben: dann greift die Meldung „lädt gerade nicht“. Langsames Netz darf so lange laden, wie es braucht.
  async function holeDatei(u) {
    const st = typeof AbortController === 'function' ? new AbortController() : null; let h, nein; const halt = new Promise((_, n) => { nein = n; }); halt.catch(() => {});
    const wache = (ms = 15000) => { clearTimeout(h); h = setTimeout(() => { nein(Error(u + ': keine Antwort')); st?.abort(); }, ms); };
    try {
      wache(); const r = await Promise.race([fetch(u, { signal: st?.signal }), halt]); if (!r.ok) throw Error(u + ': ' + r.status);
      if (!r.body?.getReader) { wache(60000); return await Promise.race([r.arrayBuffer(), halt]); }
      const l = [], rd = r.body.getReader(); let n = 0; for (;;) { wache(); const { done, value } = await Promise.race([rd.read(), halt]); if (done) break; l.push(value); n += value.length; }
      const b = new Uint8Array(n); let o = 0; for (const x of l) { b.set(x, o); o += x.length; } return b.buffer;
    } finally { clearTimeout(h); }
  }
  const MP3 = new Map(), lade = (ac, u) => { let p = MP3.get(u); if (p) { MP3.delete(u); MP3.set(u, p); return p; }
    p = holeDatei(u).then(b => new Promise((ok, nein) => { const q = (ac || new OAC(2, 1, 44100)).decodeAudioData(b, ok, nein); q?.then?.(ok, nein); }));
    p.catch(() => { if (MP3.get(u) === p) MP3.delete(u); }); MP3.set(u, p); while (MP3.size > 3) MP3.delete(MP3.keys().next().value); return p; };
  // Fannys Gesang allein (ohne Band): zum Vorsingen und als zweite Stimme im Refrain
  const fanny = (ac, L) => L.mp3 ? lade(ac, L.mp3.stimme) : Promise.reject(Error('Kein Gesang für ' + L.id));
  // Mehrere Spuren auf einmal abspielen. Gibt Startzeit und Stopp zurück.
  // vor = Sekunden Stille vor dem Lied (Vorlauf zum Einzählen). t0 ist der Liedanfang, liegt also in der Zukunft.
  // Alles, was gerade spielt, merkt sich das Studio: So kann „Noch mal“ sicher alles anhalten, auch wenn ein Stopp-Griff verloren ging.
  const LAEUFT = new Set();
  // ab = ab dieser Sekunde im Lied anfangen (Weitersingen nach einer Pause)
  function spiel(ac, spuren, vor = 0, ab = 0) { try { if (navigator.audioSession) navigator.audioSession.type = ac.mikro ? 'play-and-record' : 'playback'; } catch {} const wann = ac.currentTime + .12 + vor, t0 = wann - ab, l = spuren.map(([b, v]) => { const o = ac.createBufferSource(), g = ac.createGain(); o.buffer = b; g.gain.value = v; o.connect(g).connect(ac.destination); o.start(wann, ab); return [o, g]; });
    const h = { t0, aus() { if (!LAEUFT.delete(h)) return; for (const [o, g] of l) { try { o.stop(); } catch {} try { g.disconnect(); } catch {} } // zusätzlich abklemmen: dann ist es sofort still
      // „Nur abspielen“ wieder lösen, sonst verweigert Safari danach das Mikrofon („AudioSession category is not compatible with audio capture“)
      if (!ac.mikro && !LAEUFT.size) try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch {} } };
    LAEUFT.add(h); return h; }
  // Lautstärke angleichen: gemessene Lautheit je Lied in LUFS [Band + Gesang, Band allein]. Die Dateien bleiben, wie sie sind, nur das Abspielen wird angepasst.
  const LAUT = { abzeichen: [-14.8, -15.2], baby: [-14.9, -17.5], 'bald-da': [-15.2, -16.4], bayern: [-14.6, -15.4], gesund: [-15.9, -17.4], harfe: [-14.6, -15.5], pilze: [-15.1, -16.7], schwestern: [-14.7, -16.5], stinker: [-16.8, -17.6],
    eincremen: [-14.6, -15.6], 'fraentastic-tours': [-14.6, -16], hoch: [-14.7, -16.3], kapitaen: [-14.6, -16.8], lars: [-14.6, -16.4], limo: [-14.6, -16.2], malle: [-14.5, -16.2], moewe: [-14.5, -15.7], 'oma-dagi': [-15.3, -16.7], 'opa-uli': [-14.6, -16.3], tyson: [-14.7, -16], virus: [-15, -16.9], walchensee: [-14.5, -15.7] };
  const laut = (L, band = 0) => { const l = L?.mp3 && LAUT[L.id]; return l ? Math.min(band ? 1.16 : 1.09, Math.pow(10, ((band ? -16.4 : -15.2) - l[band ? 1 : 0]) / 20)) : 1; }; // Obergrenze: sonst würden die lautesten Stellen übersteuern
  // Mund nach der echten Gesangsspur: Pegel je 10 ms, einmal je Lied gemessen. 0 = zu (Pause, Atmen), 3 = offen, 4 = rund (nur wenn die Silbe rund ist).
  const SPUR = new WeakMap();
  function pegelspur(b) { let s = SPUR.get(b); if (s) return s; const x = b.getChannelData(0), h = b.sampleRate / 100, n = Math.ceil(x.length / h), e = new Float32Array(n); s = new Uint8Array(n);
    for (let i = 0; i < n; i++) { const von = Math.floor(i * h), bis = Math.min(x.length, Math.floor((i + 1) * h)); let q = 0, c = 0; for (let j = von; j < bis; j += 4) { q += x[j] * x[j]; c++; } e[i] = q / (c || 1); }
    let sp = .035; for (let i = 0; i < n; i++) { const w = Math.sqrt(((e[i - 2] || 0) + (e[i - 1] || 0) + e[i] + (e[i + 1] || 0) + (e[i + 2] || 0)) / 5); sp = Math.max(.035, sp * .991, w); s[i] = w < Math.max(.003, sp * .16) ? 0 : 3; }
    SPUR.set(b, s); return s; }
  const mund = (b, t, silbe = 3) => { if (!b || !silbe) return 0; const v = t >= 0 ? pegelspur(b)[Math.floor(t * 100)] || 0 : 0; return v && silbe === 4 ? 4 : v; };
  // Bis wann in der Aufnahme gesungen wird (manche Lieder klingen nach der letzten Textzeile noch mit Gesang aus)
  const gesangBis = b => { const s = pegelspur(b); if (s.bis == null) { let i = s.length - 1; while (i > 0 && !(s[i] && s[i - 20])) i--; s.bis = i / 100; } return s.bis; };
  // Lippenform je Silbe aus dem Text: runde Laute (o, u, ö, ü), bei au/eu am Ende rund, bei b/m/p am Schluss kurz zu. Haltetöne behalten die Form.
  function lippen(P, t) { if (!P.lippen) { let alt = 3; P.lippen = P.n.map(n => { const v = n.x?.toLowerCase().match(/au|eu|äu|ei|ie|[aeiouäöüy]/)?.[0]; if (v) alt = /^[ouöü]$/.test(v) ? 4 : 3; const form = alt, rund = v === 'au' || v === 'eu' || v === 'äu'; if (rund) alt = 4; return { form, rund, ende: /[bmp][.!?,]*$/i.test(n.x || '') }; }); }
    const i = P.n.findIndex(n => t >= n.t && t < n.t + n.d); if (i < 0) return 0; const n = P.n[i], k = (t - n.t) / n.d, s = P.lippen[i]; return s.ende && k > .88 ? 0 : s.rund && k > .57 ? 4 : s.form; }
  // Welche Zeile ist dran? Eine Zeile bleibt nach dem letzten Ton noch kurz stehen, außer die nächste fängt schon an. Nach dem Lied: Anzahl der Zeilen.
  const zeile = (P, t) => { const i = P.zeilen.findIndex((z, k, l) => t < (l[k + 1] ? Math.min(z.bis + .1, Math.max(z.bis - .02, l[k + 1].von - .04)) : z.bis + .1)); return i < 0 ? P.zeilen.length : i; };
  // Die runde Form (4) können nur die neuen Figuren (die haben handgriff). Bei den alten Köpfen wird daraus der offene Mund.
  const form = (f, m) => m === 4 && !f.userData.handgriff ? 3 : m;
  const stille = () => { for (const h of [...LAEUFT]) h.aus(); };
  // ---------- Mikrofon ----------
  // Das Worklet sammelt 1024 Werte und schickt sie dann auf einmal (früher jeden 128er-Block einzeln: rund 375 Nachrichten pro Sekunde).
  // Liefert das Mikrofon zwei Kanäle (Mac ohne Echo-Sperre), wird nur der erste genommen (Mitteln kann sich bei gegenläufigen Kanälen auslöschen). Kommt in einem Block kein Eingang, zählt er als Stille (128 Werte), damit die Zeitachse stimmt.
  const MERK = 'class A extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(1024);this.n=0;this.t=0}process(e){const c=e[0],m=c.length,b=this.b;if(!this.n)this.t=currentTime;if(m){const x=c[0],L=x.length;b.set(x,this.n);this.n+=L}else{b.fill(0,this.n,this.n+128);this.n+=128}if(this.n>=1024){this.port.postMessage([this.t,b.slice(0,this.n)]);this.n=0}return true}}registerProcessor("merk2",A)';
  // Für Vergleiche am Gerät: In der Fehlersuche lässt sich die Echo-Sperre wieder einschalten (wird gemerkt).
  const echoWunsch = () => { try { return localStorage.getItem('fanny-echo') === '1'; } catch { return false; } };
  // signal: Abbruch-Signal. Wird abgebrochen, während das iPhone noch fragt, geht das Mikrofon danach sofort wieder aus und bleibt nie heimlich an.
  async function mikro(ac, kh, sing = 0, signal) {
    let st, zu = false, aktiv = false; const schliessen = () => { for (const t of st?.getTracks?.() || []) t.stop(); };
    const pruefen = () => { if (signal?.aborted) { const e = new Error('Aufnahme beendet'); e.name = 'AbortError'; throw e; } };
    const oeffnen = async o => { pruefen(); const x = await navigator.mediaDevices.getUserMedia(o); if (signal?.aborted) { for (const t of x.getTracks()) t.stop(); pruefen(); } return x; };
    signal?.addEventListener('abort', schliessen, { once: true });
    try {
    pruefen(); if (typeof Mucke !== 'undefined') Mucke.mikroAn(); // Hintergrundmusik sofort ganz aus, bevor das Mikrofon angeht
    // Erst mit Wunsch-Einstellungen fragen, sonst ganz einfach. Manche Geräte kennen die Einstellungen nicht.
    // iPhone: Steht die Tonart auf „nur abspielen“ (beim Vorsingen gesetzt), gibt Safari das Mikrofon nicht her
    try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch {}
    // Beim Singen (Fanny) ist die Echo-Sperre immer aus, auch ohne Kopfhörer: Safari schaltet mit ihr auf iPhone und Mac die Telefon-Sprachverarbeitung ein.
    // Die zerhackt Gesang über Musik (klingt verwaschen, wie unter Wasser). Die Musik, die das Mikrofon dann mithört, rechnet Fanny später selbst heraus (ohneBand).
    // Rauschfilter und automatische Lautstärke beim Singen auch aus. Malle (nur Tonhöhe messen) behält die alten Einstellungen.
    // Keine feste Abtastrate verlangen: das Mikrofon soll so laufen wie der Tonmotor, sonst rechnet der Browser um.
    const ec = sing ? !kh && echoWunsch() : !kh, fil = sing ? false : !kh, wunsch = { echoCancellation: ec, noiseSuppression: fil, autoGainControl: fil, channelCount: 1 };
    try { st = await oeffnen({ audio: wunsch }); } catch (e) { if (e?.name === 'NotAllowedError' || e?.name === 'SecurityError') throw e;
      // Notweg: auch hier die Filter wie gewünscht. Ein nacktes „audio: true“ würde alles anschalten (Telefonklang), auch mit Kopfhörern.
      try { st = await oeffnen({ audio: { echoCancellation: ec, noiseSuppression: fil, autoGainControl: fil } }); } catch (e2) { if (e2?.name === 'NotAllowedError' || e2?.name === 'SecurityError') throw e2; st = await oeffnen({ audio: true }); } }
    // AirPods & Co.: Nimmt das iPhone über das Bluetooth-Mikrofon auf, schaltet es auf Telefonqualität (schmal und dumpf). Dann lieber das eingebaute Mikrofon nehmen.
    let bt = 0; if (sing && kh) [st, bt] = await eingebaut(st, wunsch, oeffnen);
    // Hat der Browser die Echo-Sperre trotzdem an (Notweg „audio: true“), noch einmal nachdrücklich ausschalten (bekannte Abhilfe für Safari)
    if (sing && !ec) try { const tr = st.getAudioTracks()[0]; if (tr?.getSettings?.().echoCancellation) await tr.applyConstraints({ echoCancellation: false, noiseSuppression: false, autoGainControl: false }); } catch {}
    pruefen(); ac.mikro = (ac.mikro || 0) + 1; aktiv = true; if (ac.state !== 'running') await Promise.race([ac.resume(), new Promise(r => setTimeout(r, 1500))]);
    pruefen(); const q = ac.createMediaStreamSource(st), M = { l: [], pegel: 0, t0: 0, sr: ac.sampleRate, an: false, bt, luecke: { n: 0, s: 0 } }, still = ac.createGain(); still.gain.value = 0; let k, nw = 0;
    // Die Stücke werden aneinandergehängt. Verglichen wird mit der Gesamtzahl der Werte seit dem Start (nicht mit dem vorigen Stück):
    // Liegt die Uhr des Tonmotors mehr als 20 ms vor der gezählten Zeit, hat der Tonmotor wirklich nichts geliefert (gemessen: 1,3 s beim Anlaufen). Genau diese Zeit wird mit Stille gefüllt.
    // Grobe oder wackelnde Zeitstempel erzeugen so keine erfundene Stille mehr (die liegen hinter der gezählten Zeit oder unter 20 ms). Früher reichten 2 ms Abweichung zum vorigen Stück.
    // Gefüllt wird nur mit echten Zeitstempeln des Tonmotors (Worklet: currentTime, alter Weg: playbackTime). Fehlt playbackTime (manche Safaris), kommt die Zeit vom Haupt-Faden: die schwankt, darum dann nie füllen.
    // Nach „Fertig“ (M.ende) werden Stücke, die vor dem Stopp aufgenommen wurden, noch angenommen: Sie stecken oft noch in der Warteschlange.
    const nimm = (t, x) => { const echt = Number.isFinite(t); if (!echt) t = ac.currentTime - x.length / M.sr; let s = 0; for (let i = 0; i < x.length; i += 4) s += x[i] * x[i]; s = Math.sqrt(s / x.length * 4); M.pegel = Math.max(s, M.pegel * .96); if (!M.an && !(M.c1 && M.l.length && t < M.c1)) return;
      if (!M.l.length) { M.t0 = t; M.c0 = ac.currentTime; M.w0 = performance.now() / 1000; nw = 0; } else if (echt) { const fehlt = t - (M.t0 + nw / M.sr); if (fehlt > .02 && fehlt < 10) { const z = Math.round(fehlt * M.sr); M.l.push(new Float32Array(z)); nw += z; M.luecke.n++; M.luecke.s += z / M.sr; } }
      M.l.push(x); nw += x.length; M.tEnde = t + x.length / M.sr; };
    M.ende = () => { if (M.an) { M.an = false; M.c1 = ac.currentTime; M.w1 = performance.now() / 1000; } };
    // Für die Fehlersuche am Gerät (Safari-Webinspektor und Fehlersuche im Spiel): Was hat der Browser wirklich eingestellt?
    try { const tr = st.getAudioTracks()[0]; M.info = { name: tr?.label || '', ...(tr?.getSettings?.() || {}), tonmotor: ac.sampleRate, bt, wunschEcho: ec }; console.info('Mikrofon', M.info); } catch {}
    // Der moderne Weg zuerst. Klappt er nicht (manche Safaris), der alte.
    try { if (!ac.audioWorklet) throw 0; if (!ac.merkDa2) { const u = URL.createObjectURL(new Blob([MERK], { type: 'text/javascript' })); try { await ac.audioWorklet.addModule(u); } catch { await ac.audioWorklet.addModule('data:text/javascript,' + encodeURIComponent(MERK)); } URL.revokeObjectURL(u); ac.merkDa2 = 1; } k = new AudioWorkletNode(ac, 'merk2'); k.port.onmessage = e => nimm(...e.data); M.weg = 'worklet'; } catch { k = ac.createScriptProcessor(4096, 1, 1); k.onaudioprocess = e => nimm(e.playbackTime > 0 ? e.playbackTime - 4096 / ac.sampleRate : NaN, e.inputBuffer.getChannelData(0).slice(0)); M.weg = 'scriptprocessor'; }
    pruefen(); q.connect(k).connect(still).connect(ac.destination); M.zu = () => { if (zu) return; zu = true; signal?.removeEventListener('abort', schliessen); M.ende(); schliessen(); try { q.disconnect(); k.disconnect(); still.disconnect(); } catch {} ac.mikro = Math.max(0, ac.mikro - 1); if (ac.mikro) return; /* erst „nur abspielen“ (volle Qualität, Lautsprecher), kurz danach wieder automatisch, wenn nichts mehr läuft */ try { if (navigator.audioSession) { navigator.audioSession.type = 'playback'; setTimeout(() => { try { if (!ac.mikro && !LAEUFT.size) navigator.audioSession.type = 'auto'; } catch {} }, 400); } } catch {} };
    // Zweiter Weg (nur beim Singen): der eingebaute Rekorder des Browsers. Nur Notnagel, wenn der Tonmotor nichts oder viel zu wenig geliefert hat (siehe quelle). Seine Startzeit ist nie genau.
    if (sing) try { if (window.MediaRecorder) { const ch = [], r = (() => { try { return new MediaRecorder(st, { audioBitsPerSecond: 192000 }); } catch { return new MediaRecorder(st); } })(); r.ondataavailable = e => e.data?.size && ch.push(e.data); r.onstart = () => { M.rt0 = ac.currentTime - .05; }; M.rt0 = ac.currentTime; r.start(500); M.rec = r;
        M.stopp = () => new Promise(ok => { let da = 0; const fertig = () => { if (da++) return; M.rt1 = ac.currentTime; ok(ch.length ? new Blob(ch, { type: r.mimeType || ch[0].type }) : null); }; if (r.state === 'inactive') return fertig(); r.onstop = () => setTimeout(fertig, 0); try { r.stop(); } catch { fertig(); } setTimeout(fertig, 2500); }); } } catch {}
    M.band = () => { const n = M.l.reduce((a, x) => a + x.length, 0), y = new Float32Array(n); let o = 0; for (const x of M.l) { y.set(x, o); o += x.length; } return y; };
    // Aufnahme beenden, Mikrofon aus, aber das Aufgenommene behalten (Fertig oder App-Wechsel)
    M.abschluss = () => { if (zu) return; M.ende(); if (M.stopp) { const datei = M.stopp(); M.stopp = () => datei; } schliessen(); };
    return M;
    } catch (e) { signal?.removeEventListener('abort', schliessen); schliessen(); if (aktiv) ac.mikro = Math.max(0, ac.mikro - 1); throw e; }
  }
  const BT = /airpods|bluetooth|beats|buds|\bbt\b/i;
  async function eingebaut(st, wunsch, oeffnen) { let wahl; try { const tr = st.getAudioTracks()[0]; if (!tr || !BT.test(tr.label || '')) return [st, 0];
      wahl = (await navigator.mediaDevices.enumerateDevices()).find(x => x.kind === 'audioinput' && x.deviceId && !BT.test(x.label || '') && /iphone|ipad|eingebaut|built-?in|integriert|intern/i.test(x.label || '')); } catch { return [st, 0]; }
    if (!wahl) return [st, 1]; for (const t of st.getTracks()) t.stop(); // das iPhone nimmt nur ein Mikrofon auf einmal
    try { return [await oeffnen({ audio: { ...wunsch, deviceId: { exact: wahl.deviceId } } }), 2]; } catch { return [await oeffnen({ audio: wunsch }), 1]; } }
  // ---------- Aus der Aufnahme wird ein Song ----------
  const pause = () => new Promise(r => setTimeout(r, 0));
  // Lautsprecher und Mikrofon sind immer ein bisschen zu spät. Wie viel, verrät der Vergleich mit den Silben.
  function verzug(x, sr, P, von = 0, bis = .42, mitte = .12) { const H = .01, N = Math.floor(x.length / sr / H), e = new Float32Array(N); for (let j = 0; j < N; j++) { let s = 0; const o = Math.floor(j * H * sr), n = Math.floor(H * sr); for (let i = 0; i < n; i++) s += (x[o + i] || 0) ** 2; e[j] = Math.log10(1e-5 + s / n); } let best = .1, bw = -1e9; for (let s = von; s <= bis + 1e-9; s += .01) { let w = 0; for (const n of P.n) { const j = Math.round((n.t + s) / H); for (let k = 1; k < 6; k++) w += (e[j + k] || -5) - (e[j - k - 2] || -5); } w *= 1 - Math.abs(s - mitte) * .6; if (w > bw) { bw = w; best = s; } } return best; }
  // Wie laut ist die Stimme? Gezählt werden die lauten gesungenen Stellen (95 % der 20-ms-Stücke sind leiser), nicht einzelne Knackser.
  function pegel(x, sr) { const H = Math.max(1, Math.round(.02 * sr)), l = []; for (let o = 0; o + H <= x.length; o += H) { let s = 0; for (let i = o; i < o + H; i++) s += x[i] * x[i]; if (s > 1e-12) l.push(s); } if (!l.length) return 0; l.sort((a, b) => a - b); return Math.sqrt(l[Math.floor(l.length * .95)] / H); }
  // Rohaufnahme säubern: Gleichanteil weg, Knacks beim Einschalten weg, auf feste Lautstärke bringen, zu laute Spitzen sanft leiser regeln.
  // Früher wurde nach der lautesten Spitze geregelt: Ein einziger Knacks machte die ganze Stimme leise und die Band zu laut.
  function saeubere(x, sr) { const y = new Float32Array(x.length); let a = 0, b = 0; for (let i = 0; i < x.length; i++) { const v = x[i]; b = v - a + .995 * b; a = v; y[i] = b; }
    const f = Math.min(y.length, Math.round(.04 * sr)); for (let i = 0; i < f; i++) y[i] *= i / f; const g = Math.min(.2 / (pegel(y, sr) || 1e-4), 100); // höchstens 100-fach: sonst werden bei leiser Aufnahme auch Reste und Rauschen riesig
    for (let i = 0; i < y.length; i++) y[i] *= g; return begrenze(y, sr, .9); } // Spitzen mit dem Begrenzer statt Wellen abzurunden: keine Verzerrung
  function fft(re, im) { const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let l = 2; l <= n; l <<= 1) { const h = l >> 1, a = -2 * Math.PI / l, wr = Math.cos(a), wi = Math.sin(a); for (let i = 0; i < n; i += l) { let cr = 1, ci = 0; for (let k = 0; k < h; k++) { const p = i + k, q = p + h, tr = re[q] * cr - im[q] * ci, ti = re[q] * ci + im[q] * cr; re[q] = re[p] - tr; im[q] = im[p] - ti; re[p] += tr; im[p] += ti; const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } } } }
  // Sanft entrauschen: Das Rauschen wird dort gemessen, wo sicher nicht gesungen wird (zwischen den Zeilen), und nur so weit abgesenkt, dass die Stimme natürlich bleibt.
  async function entrausche(x, sr, ruhig) {
    const N = sr > 32000 ? 2048 : 1024, H = N >> 2, K = (N >> 1) + 1, w = new Float64Array(N), re = new Float64Array(N), im = new Float64Array(N), F = Math.floor((x.length - N) / H) + 1; if (F < 40) return x;
    for (let i = 0; i < N; i++) w[i] = Math.sqrt(.5 - .5 * Math.cos(2 * Math.PI * i / N));
    const E = new Float32Array(F), kand = []; for (let f = 0; f < F; f++) { let s = 0; const o = f * H; for (let i = 0; i < N; i += 4) s += x[o + i] * x[o + i]; E[f] = s; if (s > 1e-10 && ruhig((o + N / 2) / sr)) kand.push(f); }
    if (kand.length < 12) return x; kand.sort((a, b) => E[a] - E[b]); const nimm = kand.slice(0, Math.max(8, kand.length >> 1)), st = Math.max(1, Math.floor(nimm.length / 300)), R = new Float64Array(K); let z = 0;
    for (let j = 0; j < nimm.length; j += st) { const o = nimm[j] * H; for (let i = 0; i < N; i++) { re[i] = x[o + i] * w[i]; im[i] = 0; } fft(re, im); for (let k = 0; k < K; k++) R[k] += re[k] * re[k] + im[k] * im[k]; z++; }
    for (let k = 0; k < K; k++) R[k] = R[k] / z * 2; // Rauschen mit Sicherheitsabstand
    const y = new Float32Array(x.length), G = new Float64Array(K).fill(1), g = new Float64Array(K), BODEN = .3;
    for (let f = 0; f < F; f++) { if (E[f] <= 1e-10) { G.fill(1); continue; } const o = f * H; for (let i = 0; i < N; i++) { re[i] = x[o + i] * w[i]; im[i] = 0; } fft(re, im);
      for (let k = 0; k < K; k++) { const p = re[k] * re[k] + im[k] * im[k] + 1e-20; g[k] = Math.max(BODEN, Math.sqrt(Math.max(0, 1 - R[k] / p))); }
      for (let k = 0; k < K; k++) { const v = (g[Math.max(0, k - 1)] + 2 * g[k] + g[Math.min(K - 1, k + 1)]) / 4; G[k] = v > G[k] ? v : G[k] * .6 + v * .4; } // schnell auf, langsam zu: kein Blubbern
      for (let k = 0; k < K; k++) { re[k] *= G[k]; im[k] *= G[k]; if (k && k < K - 1) { re[N - k] = re[k]; im[N - k] = -im[k]; } }
      for (let i = 0; i < N; i++) im[i] = -im[i]; fft(re, im); for (let i = 0; i < N; i++) y[o + i] += re[i] / N * w[i] * .5; if (f % 400 === 399) await pause(); }
    return y; }
  // ---------- Welche Aufnahme ist die gute? ----------
  // Zwei Wege nehmen gleichzeitig auf: der Tonmotor (Worklet) und der Rekorder des Browsers. Genommen wird immer der Tonmotor, wenn er etwas gehört hat:
  // Seine Werte liegen auf derselben Uhr wie die Band, die Zeitachse ist damit sicher. Der Rekorder ist nur der Notnagel (Tonmotor still oder viel zu kurz).
  // Früher wurde schon bei kleinen „Fehlern“ auf den Rekorder gewechselt und dieser mit einer geschätzten Rate angelegt. Das schob den Gesang um ganze Schläge daneben.
  const decode = (ac, ab) => new Promise((ok, nein) => { const p = ac.decodeAudioData(ab, ok, nein); p?.then?.(ok, nein); });
  // Zwei Kanäle zu einem: mitteln. Sind sie sehr verschieden (einer still oder verdreht), den lauteren nehmen, damit sich nichts auslöscht.
  function zuMono(b) { const c = b.numberOfChannels, n = b.length; if (c === 1) return b.getChannelData(0); const X = [...Array(c)].map((_, k) => b.getChannelData(k)); let aa = 0, bb = 0, ab = 0; for (let i = 0; i < n; i += 5) { aa += X[0][i] ** 2; bb += X[1][i] ** 2; ab += X[0][i] * X[1][i]; }
    if (ab < .3 * Math.sqrt(aa * bb)) return X[aa >= bb ? 0 : 1]; const y = new Float32Array(n); for (const x of X) for (let i = 0; i < n; i++) y[i] += x[i] / c; return y; }
  // Umrechnen auf eine andere Abtastrate: im Browser sauber über den Tonmotor, sonst einfach linear
  async function umrechne(x, von, nach) { if (Math.abs(von - nach) < .5) return x; const n = Math.max(1, Math.round(x.length * nach / von));
    try { if (OAC && von >= 3000 && von <= 768000) { const oc = new OAC(1, n, nach), b = oc.createBuffer(1, x.length, von), o = oc.createBufferSource(); b.getChannelData(0).set(x); o.buffer = b; o.connect(oc.destination); o.start(); return (await render(oc)).getChannelData(0); } } catch {}
    const y = new Float32Array(n), f = von / nach; for (let i = 0; i < n; i++) { const p = i * f, j = Math.floor(p), a = p - j; y[i] = (x[j] || 0) * (1 - a) + (x[j + 1] || 0) * a; } return y; }
  // Hüllkurve (Lautstärke alle h Sekunden), ohne Mittelwert
  const huelle = (x, sr, h, von = 0, bis = x.length) => { const H = Math.max(1, Math.round(h * sr)), N = Math.max(0, Math.floor((bis - von) / H)), e = new Float32Array(N); let m = 0; for (let j = 0; j < N; j++) { let s = 0; for (let i = von + j * H; i < von + j * H + H; i++) s += Math.abs(x[i]); e[j] = s / H; m += e[j]; } m /= N || 1; for (let j = 0; j < N; j++) e[j] -= m; return e; };
  // Wie weit liegt b hinter a? (Sekunden, gesucht um „schaetz“ herum, ± weit). Vergleich der Lautstärke-Verläufe; gibt auch an, wie sicher (0…1).
  function versatz(a, sra, b, srb, schaetz, weit = 3) { const h = .005; let o = 0; for (let i = 0; i < a.length; i += 64) if (Math.abs(a[i]) > .01) { o = i; break; } const ea = huelle(a, sra, h, o, Math.min(a.length, o + Math.round(8 * sra))), eb = huelle(b, srb, h); if (ea.length < 200) return null;
    let aa = 0; for (const v of ea) aa += v * v; const o0 = o / sra; let best = null, bw = -1; for (let L = Math.round((schaetz - weit) / h); L <= Math.round((schaetz + weit) / h); L++) { const j0 = Math.round(o0 / h) + L; if (j0 < 0 || j0 + ea.length > eb.length) continue; let s = 0, bb = 0; for (let j = 0; j < ea.length; j++) { const v = eb[j0 + j]; s += ea[j] * v; bb += v * v; } const r = s / Math.sqrt(aa * bb + 1e-20); if (r > bw) { bw = r; best = L * h; } }
    return best == null ? null : { s: best, sicher: bw }; }
  // Gemerkte Eingangs-Verzögerung (Mikrofon bis Tonmotor) dieses Geräts. Gemessen wird sie ohne Kopfhörer über die Musik im Mikrofon (siehe mische).
  const EIN = 'fanny-lat-ein', einGemerkt = () => { try { const v = parseFloat(localStorage.getItem(EIN)); return Number.isFinite(v) && v >= 0 && v <= .15 ? v : null; } catch { return null; } };
  const merkEin = v => { if (!(v >= 0 && v <= .15)) return; try { const a = einGemerkt(); localStorage.setItem(EIN, (a == null ? v : a * .5 + v * .5).toFixed(4)); } catch {} };
  async function quelle(M, sp0, ac) {
    M.ende?.(); // kurz auf die letzten Stücke warten, die vor dem Stopp aufgenommen wurden (höchstens 0,5 s)
    for (let i = 0; i < 20 && M.c1 && M.tEnde < M.c1 - .03; i++) await new Promise(r => setTimeout(r, 25));
    const sr = M.sr, w = M.band(), I = M.info || {}, d = { name: I.name || '', echo: I.echoCancellation, wunschEcho: I.wunschEcho, tonmotor: ac.sampleRate, mikro: I.sampleRate || 0, kanaele: I.channelCount || 0, weg: M.weg || '', luecken: M.luecke?.n || 0, lueckenS: +(M.luecke?.s || 0).toFixed(3) };
    let ws = 0; for (let i = 0; i < w.length; i += 7) ws = Math.max(ws, Math.abs(w[i])); const dauer = M.c1 - M.t0, uhr = M.w1 - M.w0;
    // Länge der Spur gegenüber der Uhr des Tonmotors (Start: Zeitstempel des ersten Stücks, Ende: Stopp). Damit wird nichts gestreckt. Aufgefüllte Lücken zählen mit, die waren ja echt.
    d.dauer = +(dauer || 0).toFixed(2); d.rate = dauer > 2 ? w.length / sr / dauer : 1; d.gemessen = Math.round(d.rate * sr); d.uhr = uhr > 2 ? Math.round(w.length / uhr) : 0;
    // Geschätzte Verzögerung Ausgang + Eingang. Gebraucht nur, wenn die Musik nicht im Mikrofon zu hören ist (Kopfhörer). Sonst misst mische sie genau.
    const ol = Math.max(0, +ac.outputLatency || 0), bl = Math.max(0, +ac.baseLatency || 0), ein = einGemerkt(), lat = Math.min(1.2, ol + bl + (ein ?? (ol ? .015 : .035))); // meldet Safari keine Ausgangs-Verzögerung, steckt trotzdem eine drin: etwa 20 ms dazu (ein gemerkter Eingang enthält sie dann schon)
    d.ausLat = +ol.toFixed(3); d.basisLat = +bl.toFixed(3); d.einLat = ein == null ? 'unbekannt' : +ein.toFixed(3); d.latSchaetz = +lat.toFixed(3);
    const q = { x: w, t0: M.t0 - sp0, sr, d, lat, ol, bl, rek: 0, silben: !!M.bt && !ol }; // Bluetooth ohne bekannte Ausgangs-Verzögerung: dann lieber nach den Silben suchen
    // Viel zu wenig Werte (über 3 %, bei kurzen Aufnahmen mehr Spielraum): Dann fehlen dem Tonmotor ganze Stücke. Nur dann ist der Rekorder besser.
    const kaputt = ws >= .004 && dauer > 5 && d.rate < 1 - Math.max(.03, .3 / dauer);
    if (ws >= .004 && !kaputt) { d.quelle = 'tonmotor'; try { if (M.rec && M.rec.state !== 'inactive') M.rec.stop(); } catch {} }
    else {
      let b = null; try { const blob = M.stopp && await M.stopp(); d.rgroesse = blob?.size || 0; if (blob && blob.size > 500) { const buf = await decode(ac, await blob.arrayBuffer()); b = { x: zuMono(buf), sr: buf.sampleRate, k: buf.numberOfChannels }; } } catch (e) { d.rfehler = String(e?.name || e).slice(0, 40); }
      let bs = 0; if (b) { for (let i = 0; i < b.x.length; i += 7) bs = Math.max(bs, Math.abs(b.x[i])); const soll = (M.rt1 || ac.currentTime) - M.rt0; d.rsr = b.sr; d.rkanaele = b.k; d.rdauer = +(b.x.length / b.sr).toFixed(2); d.rrate = soll > 2 ? +(b.x.length / b.sr / soll).toFixed(3) : 1; }
      // Rekorder: Startzeit nur geschätzt. mische legt ihn über die Musik im Mikrofon genau an (weiter Suchbereich); ohne Musik im Mikrofon bleibt es bei der Schätzung.
      if (b && bs >= .004 && Math.abs(d.rrate - 1) < .1) { d.quelle = kaputt ? 'rekorder (Tonmotor zu kurz)' : 'rekorder (Tonmotor still)'; Object.assign(q, { x: b.x, t0: M.rt0 - sp0, sr: b.sr, rek: 1 }); }
      else d.quelle = ws >= .004 ? 'tonmotor (zu kurz, nichts Besseres)' : 'still';
    }
    q.rate = q.rek ? d.rrate || 1 : d.rate; d.rate = +d.rate.toFixed(4); return q;
  }
  // ---------- Die Band aus der Aufnahme herausrechnen ----------
  // Ohne Kopfhörer hört das Mikrofon die Musik aus dem Lautsprecher mit. Im fertigen Song käme sie dann doppelt und etwas versetzt (klingt hallig, wie unter Wasser).
  // Fanny kennt die Musik genau. Erst wird gesucht, wie spät sie im Mikrofon ankommt, dann wie Lautsprecher und Raum sie verändern (alle 3 Sekunden neu), und genau das wird abgezogen.
  // Bringt das nicht deutlich etwas (mit Kopfhörern ist keine Musik im Mikrofon), bleibt die Aufnahme, wie sie ist.
  async function bandSpur(B, sr, n) { try { if (OAC) { const oc = new OAC(1, n, sr), o = oc.createBufferSource(); o.buffer = B; o.connect(oc.destination); o.start(); return (await render(oc)).getChannelData(0); } } catch {}
    const m = B.numberOfChannels, f = B.sampleRate / sr, X = [...Array(m)].map((_, k) => B.getChannelData(k)), y = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i * f, j = Math.floor(p), a = p - j; if (j + 1 >= B.length) break; let v = 0; for (const x of X) v += x[j] * (1 - a) + x[j + 1] * a; y[i] = v / m; } return y; }
  const hann = N => { const w = new Float64Array(N); for (let i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N); return w; };
  function ifftReal(re, im) { const n = re.length; for (let i = 0; i < n; i++) im[i] = -im[i]; fft(re, im); for (let i = 0; i < n; i++) re[i] /= n; }
  // Wie spät kommt die bekannte Musik im Mikrofon an? Das ist die ganze Strecke: Tonmotor → Lautsprecher → Raum → Mikrofon → Tonmotor.
  // Grob auf etwa 8 kHz, Vergleich der Spektren (gewichtet, damit einzelne laute Töne nicht täuschen). Gesucht von lo bis hi Sekunden, nur im Stück von..bis (Werte).
  // sicher: wie weit die Spitze über dem Durchschnitt liegt. klar: wie weit sie über der zweitbesten Stelle (mehr als 4 ms daneben) liegt. Beides muss passen, sonst gilt die Messung nicht.
  async function bandLage(x, r, sr, lo = -.2, hi = .9, von = 0, bis = x.length) {
    const D = Math.max(1, Math.round(sr / 8000)), fs = sr / D, m = Math.floor((bis - von) / D), xd = new Float32Array(m), rd = new Float32Array(m);
    for (let j = 0; j < m; j++) { let a = 0, b = 0; for (let i = von + j * D; i < von + j * D + D; i++) { a += x[i] || 0; b += r[i] || 0; } xd[j] = a; rd[j] = b; }
    let NF = 8192; while (NF / fs < 2.2 * Math.max(Math.abs(lo), Math.abs(hi)) && NF < 65536) NF *= 2; // Fenster deutlich länger als der Suchbereich, sonst rechnet es im Kreis
    const KF = NF / 2 + 1, w8 = hann(NF), cr = new Float64Array(KF), ci = new Float64Array(KF), pxx = new Float64Array(KF), prr = new Float64Array(KF), ar = new Float64Array(NF), ai = new Float64Array(NF), br = new Float64Array(NF), bi = new Float64Array(NF); let z = 0;
    for (let o = 0; o + NF <= m; o += NF >> 2) { let e = 0, ex = 0; for (let i = 0; i < NF; i++) { ar[i] = xd[o + i] * w8[i]; br[i] = rd[o + i] * w8[i]; ai[i] = bi[i] = 0; e += br[i] * br[i]; ex += ar[i] * ar[i]; } if (e < 1e-8 || ex < 1e-10) continue; fft(ar, ai); fft(br, bi);
      for (let k = 0; k < KF; k++) { cr[k] += ar[k] * br[k] + ai[k] * bi[k]; ci[k] += ai[k] * br[k] - ar[k] * bi[k]; pxx[k] += ar[k] * ar[k] + ai[k] * ai[k]; prr[k] += br[k] * br[k] + bi[k] * bi[k]; } if (++z % 20 === 0) await pause(); }
    if (z < 3) return { lat: 0, sicher: 0, klar: 0, z };
    for (let k = 0; k < NF; k++) { const q = k < KF ? k : NF - k, g = 1 / Math.sqrt(pxx[q] * prr[q] + 1e-30); ar[k] = cr[q] * g; ai[k] = (k < KF ? 1 : -1) * ci[q] * g; } ifftReal(ar, ai);
    const l0 = Math.round(lo * fs), l1 = Math.round(hi * fs), A = l => Math.abs(ar[(l + NF) % NF]); let L = 0, top = 0, sum = 0, cnt = 0; for (let l = l0; l <= l1; l++) { const v = A(l); sum += v; cnt++; if (v > top) { top = v; L = l; } }
    const ab = Math.round(.004 * fs); let zw = 0; for (let l = l0; l <= l1; l++) if (Math.abs(l - L) > ab) zw = Math.max(zw, A(l));
    // fein: Spitze zwischen zwei Rasterpunkten (Parabel), damit es auf etwa 0,1 ms genau wird
    const y0 = A(L - 1), y1 = top, y2 = A(L + 1), dn = y0 - 2 * y1 + y2, fl = dn < 0 ? Math.max(-.5, Math.min(.5, .5 * (y0 - y2) / dn)) : 0;
    return { lat: +((L + fl) / fs).toFixed(4), sicher: +(top / (sum / cnt)).toFixed(1), klar: +(top / (zw || 1e-30)).toFixed(2), z }; }
  async function ohneBand(x, r, sr, ruhig, fort = () => {}, lage = null) {
    const n = x.length, aus = { y: x, ok: 0, db: 0, mit: -99, rest: -99, sicher: 0, lat: 0 }; let z = 0;
    // 1) Wie spät kommt die Musik an? (mische misst das schon vorher und gibt es mit)
    lage ||= await bandLage(x, r, sr); aus.sicher = lage.sicher; aus.lat = +lage.lat.toFixed(3); const L = lage.lat; if (lage.z < 3 || aus.sicher < 10) return aus; // keine Musik im Mikrofon zu finden
    // 2) Wie verändern Lautsprecher und Raum die Musik? Genaue Rechnung (kleinste Fehlerquadrate) je 3-s-Stück, gemittelt mit den Nachbarn (zusammen 15 s), damit es auch klappt, wenn sich etwas langsam verschiebt.
    const Lh = sr > 32000 ? 4096 : 2048, N = 2 * Lh, K = Lh + 1, d0 = Math.round(Math.max(L - .06, Math.min(L, lage.lo ?? L)) * sr) - Math.round(.008 * sr), rs = i => r[i - d0] || 0, SEG = Math.round(3 * sr), S = Math.ceil(n / SEG);
    const Ax = new Float64Array(S * K * 2), Ar = new Float64Array(S * K * 2), Sp = new Float64Array(S * K), xr = new Float64Array(N), xi = new Float64Array(N), qr = new Float64Array(N), qi = new Float64Array(N), pr = new Float64Array(N), pi = new Float64Array(N); z = 0;
    for (let o = 0; o + Lh <= n; o += Lh) { let e = 0, ex = 0; for (let i = 0; i < N; i++) { const v = rs(o - Lh + i); qr[i] = v; qi[i] = xi[i] = pi[i] = 0; xr[i] = i < Lh ? 0 : x[o + i - Lh]; pr[i] = i < Lh ? 0 : v; e += v * v; ex += xr[i] * xr[i]; if (xr[i] > .98 || xr[i] < -.98) ex = -1e9; } if (e < 1e-9 || ex < 1e-12) continue; /* ohne Aufnahme (vor dem Start, nach „Fertig“) nichts schätzen */ fft(xr, xi); fft(qr, qi); fft(pr, pi); const s = Math.min(S - 1, Math.floor((o + Lh / 2) / SEG)), g = ruhig((o + Lh / 2) / sr) ? 1 : .03; // wo nicht gesungen wird, hört man den Raum am besten; übersteuerte Stellen zählen gar nicht
      for (let k = 0; k < K; k++) { const j = (s * K + k) * 2; Ax[j] += g * (xr[k] * qr[k] + xi[k] * qi[k]); Ax[j + 1] += g * (xi[k] * qr[k] - xr[k] * qi[k]); Ar[j] += g * (pr[k] * qr[k] + pi[k] * qi[k]); Ar[j + 1] += g * (pi[k] * qr[k] - pr[k] * qi[k]); Sp[s * K + k] += g * (qr[k] * qr[k] + qi[k] * qi[k]); } if (++z % 80 === 0) { fort(.4 * o / n); await pause(); } }
    const zeit = (A, s0, s1, out) => { for (let k = 0; k < N; k++) { const q = k < K ? k : N - k; let a = 0, b = 0; for (let s = s0; s <= s1; s++) { a += A[(s * K + q) * 2]; b += A[(s * K + q) * 2 + 1]; } xr[k] = a; xi[k] = k < K ? b : -b; } ifftReal(xr, xi); for (let j = 0; j < Lh; j++) out[j] = xr[j]; };
    const bx = new Float64Array(Lh), ph = new Float64Array(Lh), C = new Float64Array(N), Mi = new Float64Array(N), h = new Float64Array(Lh), rv = new Float64Array(Lh), zv = new Float64Array(Lh), pv = new Float64Array(Lh), ap = new Float64Array(Lh);
    const mal = (v, F, out) => { for (let i = 0; i < N; i++) { xr[i] = i < Lh ? v[i] : 0; xi[i] = 0; } fft(xr, xi); for (let k = 0; k < N; k++) { xr[k] *= F[k]; xi[k] *= F[k]; } ifftReal(xr, xi); for (let i = 0; i < Lh; i++) out[i] = xr[i]; };
    const HF = []; for (let s = 0; s < S; s++) { const s0 = Math.max(0, s - 2), s1 = Math.min(S - 1, s + 2); zeit(Ax, s0, s1, bx); zeit(Ar, s0, s1, ph); if (!(ph[0] > 1e-9)) { HF.push(null); continue; }
      const lam = 1e-3 * ph[0]; for (let i = 0; i < N; i++) { xr[i] = i < Lh ? ph[i] : i === Lh ? 0 : ph[N - i]; xi[i] = 0; } fft(xr, xi); for (let k = 0; k < N; k++) C[k] = xr[k]; // Toeplitz-Matrix als Faltung
      let sp = 0; for (let k = 0; k < K; k++) { let a = 0; for (let t = s0; t <= s1; t++) a += Sp[t * K + k]; Mi[k] = a; sp += a; } const f = ph[0] * N / (sp * 2 / K * Lh + 1e-30); for (let k = 0; k < N; k++) Mi[k] = 1 / ((k < K ? Mi[k] : Mi[N - k]) * f / 2 + lam); // Vorkonditionierer aus dem Spektrum
      const A = (v, out) => { mal(v, C, out); for (let i = 0; i < Lh; i++) out[i] += lam * v[i]; }; // Lösen mit vorkonditionierten konjugierten Gradienten, Start mit dem Ergebnis des vorigen Stücks
      A(h, ap); let bb = 0; for (let i = 0; i < Lh; i++) { rv[i] = bx[i] - ap[i]; bb += bx[i] * bx[i]; } mal(rv, Mi, zv); let rz = 0; for (let i = 0; i < Lh; i++) { pv[i] = zv[i]; rz += rv[i] * zv[i]; }
      for (let it = 0; it < 60; it++) { A(pv, ap); let pa = 0; for (let i = 0; i < Lh; i++) pa += pv[i] * ap[i]; const al = rz / (pa || 1e-30); let rr = 0; for (let i = 0; i < Lh; i++) { h[i] += al * pv[i]; rv[i] -= al * ap[i]; rr += rv[i] * rv[i]; } if (rr < 1e-8 * bb) break; mal(rv, Mi, zv); let rz2 = 0; for (let i = 0; i < Lh; i++) rz2 += rv[i] * zv[i]; const be = rz2 / (rz || 1e-30); rz = rz2; for (let i = 0; i < Lh; i++) pv[i] = zv[i] + be * pv[i]; }
      const T = Lh >> 3; for (let i = 0; i < N; i++) { xr[i] = i < Lh ? h[i] * (i < Lh - T ? 1 : .5 + .5 * Math.cos(Math.PI * (i - Lh + T) / T)) : 0; xi[i] = 0; } fft(xr, xi); HF.push([Float64Array.from(xr), Float64Array.from(xi)]); if (s % 3 === 2) { fort(.4 + .4 * s / S); await pause(); } }
    // 3) Abziehen: Musik durch den geschätzten Raum schicken und von der Aufnahme abziehen
    const e = new Float32Array(n); z = 0; for (let o = 0; o < n; o += Lh) { const h = HF[Math.min(S - 1, Math.floor((o + Lh / 2) / SEG))]; if (!h) continue; for (let i = 0; i < N; i++) { xr[i] = i < Lh ? rs(o + i) : 0; xi[i] = 0; } fft(xr, xi);
      for (let k = 0; k < N; k++) { const a = xr[k] * h[0][k] - xi[k] * h[1][k]; xi[k] = xr[k] * h[1][k] + xi[k] * h[0][k]; xr[k] = a; } ifftReal(xr, xi); for (let i = 0; i < N && o + i < n; i++) e[o + i] += xr[i]; if (++z % 60 === 0) await pause(); }
    // 4) Hat es geholfen? Zwischen den Zeilen (dort spielt nur die Band) muss es deutlich leiser geworden sein, beim Singen darf es nicht lauter werden.
    const y = new Float32Array(n), H = Math.round(.01 * sr); let qa = 0, qb = 0, tq = 0, sa = 0, sb = 0, se = 0, ts = 0; for (let o = 0; o < n; o += H) { let a = 0, b = 0, c = 0; for (let i = o; i < Math.min(n, o + H); i++) { const v = x[i] - e[i]; y[i] = v; a += x[i] * x[i]; b += v * v; c += e[i] * e[i]; } if (a < 1e-14) continue; if (ruhig(o / sr)) { qa += a; qb += b; tq++; } else { sa += a; sb += b; se += c; ts++; } }
    const db = tq > 50 ? 10 * Math.log10(qa / Math.max(qb, 1e-20)) : 10 * Math.log10(sa / Math.max(sb, 1e-20)), anteil = (q, s) => tq > 50 && ts > 50 ? Math.min(40, 10 * Math.log10((q / tq) / Math.max(1e-20, s / ts - q / tq))) : -99; // Musik gegenüber Stimme in dB
    aus.db = +db.toFixed(1); aus.mit = +anteil(qa, sa).toFixed(1); aus.rest = +anteil(qb, sb).toFixed(1);
    aus.passt = +(10 * Math.log10(Math.max(1e-20, sa - sb) / Math.max(se, 1e-20))).toFixed(1); // beim Singen muss etwa so viel weg sein, wie Musik abgezogen wurde (sonst wurde Stimme verfälscht)
    if (db >= 3 && sa - sb >= .3 * se) { aus.y = y; aus.ok = 1; } return aus; }
  // Weicher Begrenzer: Kurz vor einer zu lauten Stelle wird leiser geregelt (4 ms Vorschau), danach langsam wieder lauter. Die Welle selbst wird nicht verbogen, also keine Verzerrung.
  function begrenze(y, sr, max = .9) { const n = y.length; let hoch = 0; for (let i = 0; i < n; i++) if (Math.abs(y[i]) > max) { hoch = 1; break; } if (!hoch) return y;
    const V = Math.max(1, Math.round(.004 * sr)), need = new Float32Array(n), mn = new Float32Array(n), q = new Int32Array(n + 1); for (let i = 0; i < n; i++) need[i] = Math.min(1, max / (Math.abs(y[i]) + 1e-12));
    let h = 0, t = 0; for (let i = 0; i < n + V; i++) { if (i < n) { while (t > h && need[q[t - 1]] >= need[i]) t--; q[t++] = i; } const c = i - V; if (c < 0) continue; while (q[h] < c - V) h++; mn[c] = need[q[h]]; } // kleinster Bedarf im Fenster ±V
    const P = new Float64Array(n + 1); for (let i = 0; i < n; i++) P[i + 1] = P[i] + mn[i]; const rel = Math.exp(-1 / (.06 * sr)); let g = 1;
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - V), b = Math.min(n, i + V + 1), s = (P[b] - P[a]) / (b - a); g = Math.min(s, 1 - (1 - g) * rel); y[i] *= g; } return y; }
  // Fertigen Song nie über die Grenze: Sonst kratzt es beim Abspielen im Spiel (die Datei wurde schon immer passend gemacht, das Anhören nicht)
  function leiser(b, max = .95) { let p = 0; for (let c = 0; c < b.numberOfChannels; c++) { const x = b.getChannelData(c); for (let i = 0; i < x.length; i++) { const v = Math.abs(x[i]); if (v > p) p = v; } } if (p > max) for (let c = 0; c < b.numberOfChannels; c++) { const x = b.getChannelData(c), f = max / p; for (let i = 0; i < x.length; i++) x[i] *= f; } return b; }
  // Gerade durch die Messpunkte [Zeit, Verzögerung]: Steigung als Median aller Paare (einzelne Ausreißer stören nicht). Nur wenn die meisten Punkte darauf liegen (±15 ms).
  function gerade(p) { if (p.length < 2) return null; const med = a => { const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; }, tm = p.reduce((a, q) => a + q[0], 0) / p.length;
    if (p.length === 2) return Math.abs(p[0][1] - p[1][1]) < .015 ? { k: 0, tm, lat: (p[0][1] + p[1][1]) / 2, n: 2 } : null;
    const sl = []; for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) sl.push((p[j][1] - p[i][1]) / (p[j][0] - p[i][0])); const k = med(sl), c = med(p.map(([t, l]) => l - k * (t - tm))), n = p.filter(([t, l]) => Math.abs(l - c - k * (t - tm)) < .015).length;
    return n >= Math.max(3, Math.ceil(p.length * .6)) && Math.abs(k) < .05 ? { k, tm, lat: c, n } : null; }
  // Nur gerade ziehen, wenn es wirklich gleichmäßig auseinanderläuft: Fast alle Punkte (höchstens einer daneben) liegen auf ±4 ms an der Geraden,
  // und eine Stufe (vorne alles gleich, hinten alles gleich, dazwischen ein Sprung) passt nicht deutlich besser. Ein einmaliger Sprung ist keine Drift: Dann wird nichts gezogen.
  function glatt(g, p) { if (!g || p.length < 3) return false; const r = p.map(([t, l]) => l - g.lat - g.k * (t - g.tm)); if (r.filter(v => Math.abs(v) <= .004).length < Math.max(3, p.length - 1)) return false;
    const qs = a => { const m = a.reduce((s, v) => s + v, 0) / a.length; return a.reduce((s, v) => s + (v - m) ** 2, 0); }, gl = r.reduce((s, v) => s + v * v, 0), l = p.map(q => q[1]); let st = 1e9; for (let i = 1; i < l.length; i++) st = Math.min(st, qs(l.slice(0, i)) + qs(l.slice(i)));
    return !(st < .5 * gl && Math.sqrt(gl / p.length) > .002); }
  // Aufnahme gerade ziehen: Wert zur Zeit t kommt von t + k·(t − tm). Danach liegt alles, was mit der Steigung k auseinanderlief, gleich.
  function zieh(x, k, tm, sr) { const n = x.length, y = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i + k * (i - tm * sr), j = Math.floor(p), f = p - j; if (j >= 0 && j + 1 < n) y[i] = x[j] * (1 - f) + x[j + 1] * f; } return y; }
  // bis = vorzeitig „Fertig“ gedrückt (Sekunden im Lied): Der Song endet nach der letzten ganz gesungenen Zeile und wird ausgeblendet
  // opt (von quelle): lat = geschätzte Verzögerung (für Kopfhörer), ol/bl = Ausgangs-Verzögerungen des Tonmotors, rek = Rekorder-Spur (Startzeit nur geschätzt), silben = nach den Silben suchen (Bluetooth ohne bekannte Verzögerung)
  async function mische(ac, L, x, t0, sr, weiter = () => {}, bis = 0, opt = {}) {
    let P = liedplan(L); const P0 = P; if (bis) { const zl = P.zeilen.filter(z => z.bis < bis + .3); P = { ...P, zeilen: zl, n: P.n.filter(q => q.z < zl.length), dauer: Math.min(P.dauer, bis + 1.5) }; } if (!P.zeilen.length) return { leer: 1 };
    let sp = 0; for (const v of x) sp = Math.max(sp, Math.abs(v)); if (sp < .004) return { leer: 1 };
    // x beginnt t0 Sekunden nach dem Liedanfang
    const n = Math.ceil((P.dauer + 1) * sr), v0 = Math.round(t0 * sr), F0 = Math.round(.04 * sr), ruhig = t => !P0.zeilen.some(Z => t > Z.von - .35 && t < Z.bis + .35); let roh = new Float32Array(n); // ruhig: nach dem ganzen Lied, auch wenn früher „Fertig“ gedrückt wurde (sonst zählt eine angefangene Zeile als still)
    for (let i = 0; i < x.length; i++) if (i + v0 >= 0 && i + v0 < n) roh[i + v0] = x[i] * (i < F0 ? i / F0 : 1); // Knacks beim Einschalten weg
    // Erst die Musik aus dem Lautsprecher herausrechnen (genau die Band, die beim Aufnehmen lief), dann erst lauter machen und begrenzen
    // Zuerst, solange die Musik noch drin ist: Wie spät kommt sie im Mikrofon an? Das ist genau die Verzögerung, um die auch die Stimme zu spät liegt
    // (das Kind singt zu dem, was es hört; Ausgang, Raum und Eingang stecken alle drin). Ohne Kopfhörer ist die Musik deutlich im Mikrofon, die Messung also sehr sicher.
    // Beim Rekorder ist schon die Startzeit unsicher: dort weiter suchen.
    const lo = opt.rek ? -1.5 : -.1, hi = opt.rek ? 1.5 : Math.max(.45, Math.min(1.2, (opt.ol || 0) + (opt.bl || 0) + .3)), // große gemeldete Ausgangs-Verzögerung (Bluetooth-Box): weiter suchen
      gilt = l => !!l && l.z >= 3 && l.sicher >= 10 && l.klar >= 1.3 && l.lat >= (opt.rek ? lo : -.03) && l.lat <= hi;
    let ob = { ok: 0, sicher: 0 }, lage = null, drift = null, pk = []; try { const R = await bandSpur(await band(L, .5), sr, n); weiter(.03);
      // Stückweise messen (je 8 s): So fällt auch auf, wenn es langsam auseinanderläuft (dem Tonmotor fehlen Werte). Durch die sicheren Stücke wird eine Gerade gelegt.
      const a0 = Math.max(0, v0), a1 = Math.min(n, v0 + x.length), S8 = 8 * sr, tm0 = a0 / sr; // gerade gezogen wird ab dem Anfang der Aufnahme: dort stimmt die Zeit des Tonmotors sicher
      // Messen in Stücken; k = Steigung, mit der das Stück vorher gerade gezogen wird (nur das Stück, das geht schnell). nur = welche Stücke (für die grobe Suche).
      const st8 = []; for (let a = a0; a + S8 * .6 <= a1; a += S8) st8.push([a, Math.min(a1, a + S8)]);
      const messe = async (k = 0, nur = st8) => { const p = []; let ms = 0, mk = 1e9, su = 0; for (const [a, b] of nur) { let xs = roh.subarray(a, b); if (k) { xs = new Float32Array(b - a); for (let i = 0; i < xs.length; i++) { const q = a + i + k * (a + i - tm0 * sr), j = Math.floor(q), f = q - j; if (j >= 0 && j + 1 < n) xs[i] = roh[j] * (1 - f) + roh[j + 1] * f; } }
        const l = await bandLage(xs, R.subarray(a, b), sr, lo, hi); su += l.sicher; if (gilt(l)) { p.push([(a + b) / 2 / sr, l.lat]); ms = Math.max(ms, l.sicher); mk = Math.min(mk, l.klar); } } return { p, ms, mk, su, g: gerade(p), k }; };
      let m = await messe(), kz = 0;
      // Fehlen dem Tonmotor gleichmäßig Werte, verschmiert die Messung und kein Stück ist sicher. Dann Steigungen rund um die gemessene Länge durchprobieren (erst grob an 3 Stücken, dann fein an allen).
      // Genommen wird nur, was mehrere sichere Stücke auf einer Geraden ergibt. Sonst bleibt alles, wie es ist.
      // Beim Rekorder ist die Länge nur grob bekannt: dort immer rund um 1 suchen.
      if (!m.g && opt.rate && (opt.rek || Math.abs(opt.rate - 1) > .0015 && Math.abs(opt.rate - 1) < .04) && st8.length >= 3) { const kc = opt.rek ? 0 : opt.rate - 1, drei = [st8[0], st8[st8.length >> 1], st8[st8.length - 1]], bes = (u, v) => !v || u.p.length > v.p.length || u.p.length === v.p.length && u.su > v.su;
        let gb = null; for (let j = -6; j <= 6; j++) { const r = await messe(kc + j * .001, drei); if (bes(r, gb)) gb = r; } let fb = null; for (let j = -5; j <= 5; j++) { const r = await messe(gb.k + j * .0002); if (r.g && bes(r, fb)) fb = r; }
        if (fb && fb.p.length >= 3) { m = fb; kz = fb.k; roh = zieh(roh, kz, tm0, sr); } }
      pk = m.p; const g = m.g;
      // Läuft es auseinander (mehr als 12 ms über die Aufnahme), wird die Aufnahme gerade gezogen, BEVOR die Musik abgezogen wird: Danach liegt die Musik überall gleich spät.
      const dr = (kz ? !!g : glatt(g, pk)) && Math.abs(g.k) * (pk[pk.length - 1][0] - pk[0][0]) > .012; if (dr) { roh = zieh(roh, g.k, tm0, sr); g.lat += g.k * (tm0 - g.tm); } if (g && (kz || dr)) drift = { k: kz + (dr ? g.k : 0) };
      // lo: früheste gemessene Lage (ohneBand fängt dort an zu suchen, falls es doch ein wenig springt)
      lage = g ? { lat: g.lat, lo: dr || kz ? g.lat : Math.min(g.lat, ...pk.map(q => q[1])), sicher: m.ms, klar: m.mk, z: 9 } : await bandLage(roh, R, sr, lo, hi); // zu kurz für Stücke: einmal über alles
      ob = await ohneBand(roh, R, sr, ruhig, f => weiter(.03 + f * .05), lage); roh = ob.y; } catch (e) { console.warn(e); } weiter(.08); await pause();
    // Um wie viel die Stimme früher gelegt wird: gemessen über die Musik (sicher), sonst die Schätzung aus Ausgang + Eingang (Kopfhörer). Unsichere Messungen verschieben nichts.
    roh = saeubere(roh, sr); let art, vzS; const fehlt = opt.lat == null; // ohne Angaben (alte Aufrufe): wie früher nach den Silben
    if (gilt(lage)) { vzS = lage.lat; art = drift ? 'Musik im Mikro, Drift ausgeglichen' : 'Musik im Mikro'; if (!opt.rek && !drift) merkEin(lage.lat - (opt.ol || 0) - (opt.bl || 0)); }
    else if (opt.rek) { vzS = verzug(roh, sr, P, -.5, .6, opt.lat ?? .05); art = 'Silben (Rekorder, unsicher)'; } // Rekorder ohne Musik im Mikrofon: Startzeit unbekannt, die Silben sind dann das Beste
    else if (opt.silben || fehlt) { vzS = verzug(roh, sr, P); art = 'Silben'; }
    else { vzS = opt.lat; art = 'geschätzt'; }
    const st0 = Math.round(vzS * sr); let st = new Float32Array(n); for (let i = 0; i < n; i++) { const j = i + st0; st[i] = j >= 0 && j < n ? roh[j] : 0; }
    roh = null; // Speicher sparen (lange Lieder)
    weiter(.1); await pause(); try { st = await entrausche(st, sr, ruhig); } catch (e) { console.warn(e); } weiter(.15); await pause();
    // Tonhöhe nur gerade ziehen, wenn die Stimme sauber ist: Steckt noch Musik drin, erkennt Fanny die Töne schlechter, und das Geradeziehen klingt blechern
    const klar = ob.ok ? ob.rest < -15 : ob.sicher < 10; let korr = 0;
    // Wo jede Zeile anfängt und aufhört. Nachbarzeilen überlappen ein wenig und werden dort genau gegeneinander überblendet (früher: kurzer Lautstärke-Buckel).
    const AE = P.zeilen.map((Z, z) => { const vor = z ? P.zeilen[z - 1].bis : Z.von - .4, A = Math.max(Z.von - .25, (vor + Z.von) / 2 - .02), E = z < P.zeilen.length - 1 ? (Z.bis + P.zeilen[z + 1].von) / 2 + .02 : Z.bis + .7; return [A, Math.round(A * sr), Math.min(n, Math.round(E * sr))]; }), r = Math.round(.02 * sr);
    const fein = new Float32Array(n); let da = 0, gut = 0, ges = 0; // Zeile für Zeile auf die Melodie setzen
    for (let z = 0; z < P.zeilen.length; z++) {
      const [, a, e] = AE[z], seg = st.slice(Math.max(0, a), e), no = P.n.filter(q => q.z === z), o = Math.max(0, a); // a kann vor dem Anfang liegen: dann fehlt nur Stille
      const H = Stimmton.hoehe(seg, sr, 90, 800), ab = []; for (const q of no) { ges++; const l = []; for (let j = Math.max(0, Math.round((q.t - o / sr + .05) / H.hop)); j < (q.t - o / sr + q.d * .8) / H.hop; j++) if (H.f[j]) l.push(H.f[j]); if (l.length > 4) { da++; l.sort((a, b) => a - b); let c = 12 * Math.log2(l[l.length >> 1] / q.h); c -= 12 * Math.round(c / 12); if (Math.abs(c) < 1.3) gut++; ab.push(Math.abs(c)); } }
      ab.sort((a, b) => a - b); const schief = ab.length ? ab[ab.length >> 1] : 0; // Echte Stimme klingt am besten: nur deutlich schiefe Zeilen werden sanft gerade gezogen
      // Erst ab gut einem halben Ton daneben: Das Geradeziehen klingt immer etwas blechern (gemessen: Stimme 2–3 dB weniger klar), bei kleinen Abweichungen lohnt es nicht
      const y = !klar || schief < .7 || ab.length < no.length * .6 || !++korr ? seg : Stimmton.setze(seg, sr, seg.length / sr, t => t, (t, f) => { const T = t + o / sr; let q = no[0]; for (const m of no) if (T >= m.t - .04) q = m; let c = 12 * Math.log2(q.h / f); c -= 12 * Math.round(c / 12); const w = Math.min(1, Math.max(0, (Math.abs(c) - .2) / .6)) * .6; return f * Math.pow(2, c * w / 12); }, () => 1, 0);
      const ein = z && AE[z - 1][2] > o ? AE[z - 1][2] - o : r, ab2 = z < P.zeilen.length - 1 && AE[z + 1][1] < e ? e - AE[z + 1][1] : r, m = Math.min(y.length, e - o);
      for (let i = 0; i < m; i++) fein[o + i] += y[i] * Math.min(1, i / ein, (m - i) / ab2); weiter(.15 + (z + 1) / P.zeilen.length * .65); await pause();
    }
    // Gleich im Takt des Tonmotors mischen: Die Aufnahme muss dann nicht umgerechnet werden (das Umrechnen machte die Stimme matter).
    const MR = sr >= 22050 && sr <= 96000 ? sr : 48000, oc = new OAC(2, Math.ceil((P.dauer + 1.2) * MR), MR), B = await band(L, .22), F = await fanny(ac, L).catch(() => null), sb = oc.createBuffer(1, n, sr); sb.getChannelData(0).set(fein);
    const aus = oc.createDynamicsCompressor(), mk = oc.createGain(); aus.threshold.value = -8; aus.ratio.value = 3; aus.attack.value = .01; mk.gain.value = 1; if (bis) { mk.gain.setValueAtTime(1, P.dauer - 1.5); mk.gain.linearRampToValueAtTime(0, P.dauer + 1); } aus.connect(mk).connect(oc.destination); const start = (b, v, t = 0) => { const o = oc.createBufferSource(), g = oc.createGain(); o.buffer = b; g.gain.value = v; o.connect(g); o.start(t); return g; };
    const bv = L.mp3 ? .4 : .5; start(B, bv).connect(aus); // die echte Band ist lauter als die alte
    // Stimme und Band in ein festes Verhältnis bringen: die Stimme etwas lauter als die Band, egal wie laut gesungen wurde
    const pv = pegel(fein, sr), pb = pegel(B.getChannelData(0), B.sampleRate), sv = pv > 1e-5 && pb > 1e-5 ? Math.min(4, Math.max(.05, pb * bv * STIMME / pv)) : 1.35;
    const f1 = oc.createBiquadFilter(), f0 = oc.createBiquadFilter(), f2 = oc.createBiquadFilter(), k = oc.createDynamicsCompressor(), hall = nachhall(oc, 1.5), hg = oc.createGain(), hl = oc.createBiquadFilter(), hv = oc.createDelay(.1);
    f0.type = f1.type = 'highpass'; f0.frequency.value = f1.frequency.value = 85; f2.type = 'peaking'; f2.frequency.value = 3000; f2.gain.value = 2; f2.Q.value = .8; k.threshold.value = -24; k.ratio.value = 2.5; k.attack.value = .008; k.release.value = .2;
    hl.type = 'lowpass'; hl.frequency.value = 5500; hv.delayTime.value = .025; hg.gain.value = .18; hl.connect(hv).connect(hall).connect(hg).connect(aus); // Hall: etwas später und ohne scharfe Höhen, damit S-Laute nicht zischen
    const sg = start(sb, sv); sg.connect(f0).connect(f1).connect(f2).connect(k).connect(aus); k.connect(hl);
    if (F) { const g = start(F, 0); for (const Z of P.zeilen) if (Z.ref) { g.gain.setValueAtTime(0, Z.von - .05); g.gain.linearRampToValueAtTime(.34, Z.von); g.gain.setValueAtTime(.34, Z.bis); g.gain.linearRampToValueAtTime(0, Z.bis + .04); } g.connect(aus); g.connect(hl); }
    const fertig = leiser(await render(oc)); weiter(1); return { puffer: fertig, stimme: fein, q: da / ges * .6 + gut / ges * .4, da: da / ges, gut: gut / ges, verzug: vzS, diag: { bandWeg: ob.ok ? ob.db : 0, bandVorher: ob.mit, bandRest: ob.rest, bandSicher: lage ? lage.sicher : ob.sicher, bandKlar: lage ? lage.klar : 0, bandVerzug: lage ? +lage.lat.toFixed(4) : ob.lat, verzug: +vzS.toFixed(4), verzugArt: art, drift: drift ? Math.round(drift.k * 60000) : pk.length > 2 ? 0 : null, stuecke: pk.length, klar: klar ? 1 : 0, korrigiert: korr } };
  }
  const STIMME = .5; // Stimme gegenüber Band (Faktor auf den Pegel)
  function wav(b) { const n = b.length, c = Math.min(2, b.numberOfChannels), a = new ArrayBuffer(44 + n * c * 2), d = new DataView(a), w = (o, s) => [...s].forEach((x, i) => d.setUint8(o + i, x.charCodeAt(0))); w(0, 'RIFF'); d.setUint32(4, 36 + n * c * 2, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, c, true); d.setUint32(24, b.sampleRate, true); d.setUint32(28, b.sampleRate * c * 2, true); d.setUint16(32, c * 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, n * c * 2, true); const X = [...Array(c)].map((_, i) => b.getChannelData(i)); let o = 44, mx = .01; for (const x of X) for (const v of x) mx = Math.max(mx, Math.abs(v)); const g = .95 / mx; for (let i = 0; i < n; i++) for (const x of X) { d.setInt16(o, Math.max(-32768, Math.min(32767, Math.round(x[i] * g * 32767))), true); o += 2; } return new Blob([a], { type: 'audio/wav' }); }
  // ---------- Meine Songs: bleiben auf dem Gerät, auch nach dem Schließen ----------
  const ablage = (() => { let db; const auf = () => db ||= new Promise((ok, nein) => { const r = indexedDB.open('fanny-songs', 1); r.onupgradeneeded = () => r.result.createObjectStore('songs', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => nein(r.error); });
    const tx = async (art, f) => { const d = await auf(); return new Promise((ok, nein) => { const t = d.transaction('songs', art), q = f(t.objectStore('songs')); t.oncomplete = () => ok(q?.result); t.onerror = () => nein(t.error); }); };
    const alle = async wer => ((await tx('readonly', s => s.getAll())) || []).filter(x => x.wer === wer).sort((a, b) => b.t - a.t);
    // Als reine Daten ablegen: Safari kann Dateien hier nicht überall speichern
    async function leg(x) { x = { ...x, blob: undefined, daten: await x.blob.arrayBuffer(), typ: x.blob.type }; await tx('readwrite', s => s.put(x)); const l = await alle(x.wer); for (const y of l.slice(8)) await tx('readwrite', s => s.delete(y.id)); }
    const blob = x => x && (x.blob = x.daten ? new Blob([x.daten], { type: x.typ || 'audio/wav' }) : x.blob, x);
    return { alle, leg, hol: async id => blob(await tx('readonly', s => s.get(id))) }; })();
  // Warum gesperrt: 'claude' (eingebettet, Mikrofon verboten) oder 'browser' (z. B. Browser in WhatsApp oder einer App)
  const warum = () => !navigator.mediaDevices?.getUserMedia || !window.isSecureContext ? 'browser' : 'claude';
  // Echte Lieder, bei denen der Gesang fast sofort losgeht: 3 s Vorlauf, damit man den Countdown sieht
  const vorlauf = P => P?.echt ? Math.max(0, 3 - (P.n[0]?.t || 0)) : 0;
  return { gesperrt, warum, band, fanny, spiel, stille, laut, mund, gesangBis, lippen, form, zeile, vorlauf, mikro, quelle, mische, wav, pegel, saeubere, leiser, ablage, _t: { ohneBand, bandLage, bandSpur, begrenze, zuMono, versatz, umrechne, entrausche, verzug }, ADRESSE: 'https://lnikolay-dev.github.io/flucht-aus-hannover/' };
})();
