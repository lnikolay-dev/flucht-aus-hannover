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
  const MP3 = new Map(), lade = (ac, u) => { let p = MP3.get(u); if (p) { MP3.delete(u); MP3.set(u, p); return p; }
    p = fetch(u).then(r => { if (!r.ok) throw Error(u + ': ' + r.status); return r.arrayBuffer(); }).then(b => new Promise((ok, nein) => { const q = (ac || new OAC(2, 1, 44100)).decodeAudioData(b, ok, nein); q?.then?.(ok, nein); }));
    p.catch(() => { if (MP3.get(u) === p) MP3.delete(u); }); MP3.set(u, p); while (MP3.size > 3) MP3.delete(MP3.keys().next().value); return p; };
  // Fannys Gesang allein (ohne Band): zum Vorsingen und als zweite Stimme im Refrain
  const fanny = (ac, L) => L.mp3 ? lade(ac, L.mp3.stimme) : Promise.reject(Error('Kein Gesang für ' + L.id));
  // Mehrere Spuren auf einmal abspielen. Gibt Startzeit und Stopp zurück.
  // vor = Sekunden Stille vor dem Lied (Vorlauf zum Einzählen). t0 ist der Liedanfang, liegt also in der Zukunft.
  // Alles, was gerade spielt, merkt sich das Studio: So kann „Noch mal“ sicher alles anhalten, auch wenn ein Stopp-Griff verloren ging.
  const LAEUFT = new Set();
  function spiel(ac, spuren, vor = 0) { try { if (navigator.audioSession) navigator.audioSession.type = ac.mikro ? 'play-and-record' : 'playback'; } catch {} const t0 = ac.currentTime + .12 + vor, l = spuren.map(([b, v]) => { const o = ac.createBufferSource(), g = ac.createGain(); o.buffer = b; g.gain.value = v; o.connect(g).connect(ac.destination); o.start(t0); return [o, g]; });
    const h = { t0, aus() { if (!LAEUFT.delete(h)) return; for (const [o, g] of l) { try { o.stop(); } catch {} try { g.disconnect(); } catch {} } // zusätzlich abklemmen: dann ist es sofort still
      // „Nur abspielen“ wieder lösen, sonst verweigert Safari danach das Mikrofon („AudioSession category is not compatible with audio capture“)
      if (!ac.mikro && !LAEUFT.size) try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch {} } };
    LAEUFT.add(h); return h; }
  const stille = () => { for (const h of [...LAEUFT]) h.aus(); };
  // ---------- Mikrofon ----------
  const MERK = 'class A extends AudioWorkletProcessor{process(e){const x=e[0][0];if(x)this.port.postMessage([currentTime,x.slice(0)]);return true}}registerProcessor("merk",A)';
  async function mikro(ac, kh, sing = 0) {
    // Erst mit Wunsch-Einstellungen fragen, sonst ganz einfach. Manche Geräte kennen die Einstellungen nicht.
    // iPhone: Steht die Tonart auf „nur abspielen“ (beim Vorsingen gesetzt), gibt Safari das Mikrofon nicht her
    try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch {}
    // Mit Kopfhörern: alles aus, dann bleibt die Stimme voll und klar. Ohne Kopfhörer: nur die Echo-Sperre an (sonst singt die Band aus dem Lautsprecher mit),
    // Rauschfilter und automatische Lautstärke aus: die pumpen und machen die Stimme dumpf. Fanny entrauscht später selbst, sanfter.
    // sing = Aufnahme für einen Song (Fanny). Malle (nur Tonhöhe messen) behält die alten Einstellungen.
    // Keine feste Abtastrate verlangen: das Mikrofon soll so laufen wie der Tonmotor, sonst rechnet der Browser um.
    const fil = sing ? false : !kh, wunsch = { echoCancellation: !kh, noiseSuppression: fil, autoGainControl: fil, channelCount: 1 }; let st;
    try { st = await navigator.mediaDevices.getUserMedia({ audio: wunsch }); } catch (e) { if (e?.name === 'NotAllowedError' || e?.name === 'SecurityError') throw e;
      // Notweg: auch hier die Filter wie gewünscht. Ein nacktes „audio: true“ würde alles anschalten (Telefonklang), auch mit Kopfhörern.
      try { st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !kh, noiseSuppression: fil, autoGainControl: fil } }); } catch (e2) { if (e2?.name === 'NotAllowedError' || e2?.name === 'SecurityError') throw e2; st = await navigator.mediaDevices.getUserMedia({ audio: true }); } }
    // AirPods & Co.: Nimmt das iPhone über das Bluetooth-Mikrofon auf, schaltet es auf Telefonqualität (schmal und dumpf). Dann lieber das eingebaute Mikrofon nehmen.
    let bt = 0; if (sing && kh) [st, bt] = await eingebaut(st, wunsch);
    ac.mikro = 1; if (ac.state !== 'running') await Promise.race([ac.resume(), new Promise(r => setTimeout(r, 1500))]);
    const q = ac.createMediaStreamSource(st), M = { l: [], pegel: 0, t0: 0, sr: ac.sampleRate, an: false, bt }, still = ac.createGain(); still.gain.value = 0; let k; const nimm = (t, x) => { let s = 0; for (let i = 0; i < x.length; i += 4) s += x[i] * x[i]; s = Math.sqrt(s / x.length * 4); M.pegel = Math.max(s, M.pegel * .96); if (!M.an) return; if (!M.l.length) M.t0 = t; M.l.push(x); };
    // Für die Fehlersuche am Gerät (Safari-Webinspektor): Was hat der Browser wirklich eingestellt?
    try { const tr = st.getAudioTracks()[0]; M.info = { name: tr?.label || '', ...(tr?.getSettings?.() || {}), tonmotor: ac.sampleRate, bt }; console.info('Mikrofon', M.info); } catch {}
    // Der moderne Weg zuerst. Klappt er nicht (manche Safaris), der alte.
    try { if (!ac.audioWorklet) throw 0; if (!ac.merkDa) { const u = URL.createObjectURL(new Blob([MERK], { type: 'text/javascript' })); try { await ac.audioWorklet.addModule(u); } catch { await ac.audioWorklet.addModule('data:text/javascript,' + encodeURIComponent(MERK)); } URL.revokeObjectURL(u); ac.merkDa = 1; } k = new AudioWorkletNode(ac, 'merk'); k.port.onmessage = e => nimm(...e.data); } catch { k = ac.createScriptProcessor(4096, 1, 1); k.onaudioprocess = e => nimm(e.playbackTime - 4096 / ac.sampleRate, e.inputBuffer.getChannelData(0).slice(0)); }
    q.connect(k).connect(still).connect(ac.destination); M.zu = () => { M.an = false; for (const t of st.getTracks()) t.stop(); try { q.disconnect(); k.disconnect(); still.disconnect(); } catch {} ac.mikro = 0; try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch {} };
    // Zweiter Weg: der eingebaute Rekorder des Browsers. Hilft, wenn das iPhone dem Tonmotor nur Stille liefert.
    try { if (window.MediaRecorder) { const ch = [], r = (() => { try { return new MediaRecorder(st, { audioBitsPerSecond: 192000 }); } catch { return new MediaRecorder(st); } })(); r.ondataavailable = e => e.data?.size && ch.push(e.data); r.onstart = () => { M.rt0 = ac.currentTime - .05; }; M.rt0 = ac.currentTime; r.start(500); M.rec = r;
        M.stopp = () => new Promise(ok => { const fertig = () => ok(ch.length ? new Blob(ch, { type: r.mimeType || ch[0].type }) : null); if (r.state === 'inactive') return fertig(); r.onstop = fertig; try { r.stop(); } catch { fertig(); } setTimeout(fertig, 2500); }); } } catch {}
    M.band = () => { const n = M.l.reduce((a, x) => a + x.length, 0), y = new Float32Array(n); let o = 0; for (const x of M.l) { y.set(x, o); o += x.length; } return y; }; return M;
  }
  const BT = /airpods|bluetooth|beats|buds|\bbt\b/i;
  async function eingebaut(st, wunsch) { let wahl; try { const tr = st.getAudioTracks()[0]; if (!tr || !BT.test(tr.label || '')) return [st, 0];
      wahl = (await navigator.mediaDevices.enumerateDevices()).find(x => x.kind === 'audioinput' && x.deviceId && !BT.test(x.label || '') && /iphone|ipad|eingebaut|built-?in|integriert|intern/i.test(x.label || '')); } catch { return [st, 0]; }
    if (!wahl) return [st, 1]; for (const t of st.getTracks()) t.stop(); // das iPhone nimmt nur ein Mikrofon auf einmal
    try { return [await navigator.mediaDevices.getUserMedia({ audio: { ...wunsch, deviceId: { exact: wahl.deviceId } } }), 2]; } catch { return [await navigator.mediaDevices.getUserMedia({ audio: wunsch }), 1]; } }
  // ---------- Aus der Aufnahme wird ein Song ----------
  const pause = () => new Promise(r => setTimeout(r, 0));
  // Lautsprecher und Mikrofon sind immer ein bisschen zu spät. Wie viel, verrät der Vergleich mit den Silben.
  function verzug(x, sr, P) { const H = .01, N = Math.floor(x.length / sr / H), e = new Float32Array(N); for (let j = 0; j < N; j++) { let s = 0; const o = Math.floor(j * H * sr), n = Math.floor(H * sr); for (let i = 0; i < n; i++) s += (x[o + i] || 0) ** 2; e[j] = Math.log10(1e-5 + s / n); } let best = .1, bw = -1e9; for (let s = 0; s <= .42; s += .01) { let w = 0; for (const n of P.n) { const j = Math.round((n.t + s) / H); for (let k = 1; k < 6; k++) w += (e[j + k] || -5) - (e[j - k - 2] || -5); } w *= 1 - Math.abs(s - .12) * .6; if (w > bw) { bw = w; best = s; } } return best; }
  // Wie laut ist die Stimme? Gezählt werden die lauten gesungenen Stellen (95 % der 20-ms-Stücke sind leiser), nicht einzelne Knackser.
  function pegel(x, sr) { const H = Math.max(1, Math.round(.02 * sr)), l = []; for (let o = 0; o + H <= x.length; o += H) { let s = 0; for (let i = o; i < o + H; i++) s += x[i] * x[i]; if (s > 1e-12) l.push(s); } if (!l.length) return 0; l.sort((a, b) => a - b); return Math.sqrt(l[Math.floor(l.length * .95)] / H); }
  // Rohaufnahme säubern: Gleichanteil weg, Knacks beim Einschalten weg, auf feste Lautstärke bringen, Spitzen weich abrunden.
  // Früher wurde nach der lautesten Spitze geregelt: Ein einziger Knacks machte die ganze Stimme leise und die Band zu laut.
  function saeubere(x, sr) { const y = new Float32Array(x.length); let a = 0, b = 0; for (let i = 0; i < x.length; i++) { const v = x[i]; b = v - a + .995 * b; a = v; y[i] = b; }
    const f = Math.min(y.length, Math.round(.04 * sr)); for (let i = 0; i < f; i++) y[i] *= i / f; const g = Math.min(.2 / (pegel(y, sr) || 1e-4), 300);
    for (let i = 0; i < y.length; i++) { const v = y[i] * g, m = Math.abs(v); y[i] = m > .6 ? Math.sign(v) * (.6 + .38 * Math.tanh((m - .6) / .38)) : v; } return y; }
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
  // bis = vorzeitig „Fertig“ gedrückt (Sekunden im Lied): Der Song endet nach der letzten ganz gesungenen Zeile und wird ausgeblendet
  async function mische(ac, L, x, t0, sr, weiter = () => {}, bis = 0) {
    let P = liedplan(L); if (bis) { const zl = P.zeilen.filter(z => z.bis < bis + .3); P = { ...P, zeilen: zl, n: P.n.filter(q => q.z < zl.length), dauer: Math.min(P.dauer, bis + 1.5) }; } if (!P.zeilen.length) return { leer: 1 };
    let sp = 0; for (const v of x) sp = Math.max(sp, Math.abs(v)); if (sp < .004) return { leer: 1 };
    // x beginnt t0 Sekunden nach dem Liedanfang
    const n = Math.ceil((P.dauer + 1) * sr), v0 = Math.round(t0 * sr); let xs = saeubere(x, sr), roh = new Float32Array(n); for (let i = 0; i < xs.length; i++) if (i + v0 >= 0 && i + v0 < n) roh[i + v0] = xs[i]; xs = null; const vz = Math.round(verzug(roh, sr, P) * sr); let st = new Float32Array(n); for (let i = 0; i < n - vz; i++) st[i] = roh[i + vz]; roh = null; // Speicher sparen (lange Lieder)
    weiter(.05); await pause(); try { st = await entrausche(st, sr, t => !P.zeilen.some(Z => t > Z.von - .35 && t < Z.bis + .35)); } catch (e) { console.warn(e); } weiter(.15); await pause();
    // Wo jede Zeile anfängt und aufhört. Nachbarzeilen überlappen ein wenig und werden dort genau gegeneinander überblendet (früher: kurzer Lautstärke-Buckel).
    const AE = P.zeilen.map((Z, z) => { const vor = z ? P.zeilen[z - 1].bis : Z.von - .4, A = Math.max(Z.von - .25, (vor + Z.von) / 2 - .02), E = z < P.zeilen.length - 1 ? (Z.bis + P.zeilen[z + 1].von) / 2 + .02 : Z.bis + .7; return [A, Math.round(A * sr), Math.min(n, Math.round(E * sr))]; }), r = Math.round(.02 * sr);
    const fein = new Float32Array(n); let da = 0, gut = 0, ges = 0; // Zeile für Zeile auf die Melodie setzen
    for (let z = 0; z < P.zeilen.length; z++) {
      const [, a, e] = AE[z], seg = st.slice(Math.max(0, a), e), no = P.n.filter(q => q.z === z), o = Math.max(0, a); // a kann vor dem Anfang liegen: dann fehlt nur Stille
      const H = Stimmton.hoehe(seg, sr, 90, 800), ab = []; for (const q of no) { ges++; const l = []; for (let j = Math.max(0, Math.round((q.t - o / sr + .05) / H.hop)); j < (q.t - o / sr + q.d * .8) / H.hop; j++) if (H.f[j]) l.push(H.f[j]); if (l.length > 4) { da++; l.sort((a, b) => a - b); let c = 12 * Math.log2(l[l.length >> 1] / q.h); c -= 12 * Math.round(c / 12); if (Math.abs(c) < 1.3) gut++; ab.push(Math.abs(c)); } }
      ab.sort((a, b) => a - b); const schief = ab.length ? ab[ab.length >> 1] : 0; // Echte Stimme klingt am besten: nur deutlich schiefe Zeilen werden sanft gerade gezogen
      // Erst ab gut einem halben Ton daneben: Das Geradeziehen klingt immer etwas blechern (gemessen: Stimme 2–3 dB weniger klar), bei kleinen Abweichungen lohnt es nicht
      const y = schief < .7 ? seg : Stimmton.setze(seg, sr, seg.length / sr, t => t, (t, f) => { const T = t + o / sr; let q = no[0]; for (const m of no) if (T >= m.t - .04) q = m; let c = 12 * Math.log2(q.h / f); c -= 12 * Math.round(c / 12); const w = Math.min(1, Math.max(0, (Math.abs(c) - .2) / .6)) * .6; return f * Math.pow(2, c * w / 12); }, () => 1, 0);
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
    const fertig = await render(oc); weiter(1); return { puffer: fertig, stimme: fein, q: da / ges * .6 + gut / ges * .4, da: da / ges, gut: gut / ges, verzug: vz / sr };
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
  return { gesperrt, warum, band, fanny, spiel, stille, vorlauf, mikro, mische, wav, pegel, saeubere, ablage, ADRESSE: 'https://lnikolay-dev.github.io/flucht-aus-hannover/' };
})();
