// Das Wutlabor (Paulina, 04.3): zwölf kleine Orte zum Auspowern und Ruhigwerden.
// Ohne Zeit, ohne Punkte, ohne Wertung. „Fertig“ geht immer. Danach eine freiwillige Frage: Hat dir das gutgetan?
// Daten in Herz.daten('wutlabor'): lieb = { id: 1 } (Lieblinge), a = { id: { gut, etwas, nicht } } (eigene Antworten), sterne (Leuchtsterne am Himmel)
const Wutlabor = (() => {
  const { T, M, bx, cy, sp, cp, to, la } = K, { v3 } = Spiel, PI = Math.PI, PI2 = PI * 2;
  const WL = [
    ['schnee', 'Schneeballwurf', 'Schneebälle auf Zielscheiben', 'kraft'],
    ['box', 'Boxsack', 'Hauen und wischen, alles raus', 'kraft'],
    ['steine', 'Steine flitschen', 'Flach übers Wasser wischen', 'kraft'],
    ['blasen', 'Seifenblasen', 'Lange drücken, langsam pusten', 'ruhig'],
    ['ballon', 'Luftballon', 'Ganz gleichmäßig aufblasen', 'ruhig'],
    ['garten', 'Blütengarten', 'Sanft streichen, alles blüht', 'ruhig'],
    ['feuer', 'Lagerfeuer', 'Langsame Kreise beruhigen es', 'ruhig'],
    ['see', 'Stiller See', 'Wellen glatt streichen', 'ruhig'],
    ['mandala', 'Mandala', 'Farbe wählen, Felder antippen', 'ruhig'],
    ['musik', 'Klangstäbe', 'Sanfte Töne zum Antippen', 'ruhig'],
    ['stern', 'Leuchtstern', 'Langsam bewegen, er leuchtet', 'ruhig'],
    ['wolken', 'Wolkenhimmel', 'Wolken über den Himmel schieben', 'ruhig'],
  ];
  const INFO = Object.fromEntries(WL.map(([id, name, kurz, art]) => [id, { id, name, kurz, art }]));
  const daten = () => { const d = Herz.daten('wutlabor'); d.lieb ||= {}; d.a ||= {}; return d; };
  // Der Motor kennt Spiele nur über GAMES (steht in app.js). Darum hier nachtragen, sobald es GAMES gibt.
  function eintragen() { if (typeof GAMES === 'undefined') return; for (const [id, name, kurz] of WL) GAMES['wl-' + id] ||= { name, gr: 'herz', kurz, herz: 1, ber: 'wl-' + id }; }
  addEventListener('load', eintragen);

  // ---------- kleine Helfer ----------
  let glT; const glTex = () => glT ||= K.tex(128, 128, (c, w, h) => { const r = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); r.addColorStop(0, '#ffffff'); r.addColorStop(.22, '#ffffffb0'); r.addColorStop(.55, '#ffffff30'); r.addColorStop(1, '#ffffff00'); c.fillStyle = r; c.fillRect(0, 0, w, h); });
  const glow = (farbe, s, o = 1) => { const m = new T.Sprite(new T.SpriteMaterial({ map: glTex(), color: K.col(farbe), transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); m.scale.set(s, s, 1); return m; };
  const hell = (farbe, o = 1, add = false) => new T.MeshBasicMaterial({ color: K.col(farbe), transparent: o < 1 || add, opacity: o, blending: add ? T.AdditiveBlending : T.NormalBlending, depthWrite: !add && o >= 1, toneMapped: false });
  function linie(q, c, r, a, b) { const A = v3(...a), B2 = v3(...b), d = B2.clone().sub(A), m = cy(q, c, [r, r, d.length(), 6], A.clone().add(B2).multiplyScalar(.5).toArray()); m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return m; }
  const weich = (a, b, k) => a + (b - a) * Math.min(1, k);
  const himmel = (oben, unten, nebel) => { Optik.him = [oben, unten]; Spiel.sc.fog.color.set(nebel || unten); };
  function licht(f) { for (const l of Spiel.sc.children) if (l.isLight) { l.userData.i0 ??= l.intensity; l.intensity = l.userData.i0 * f; } }
  const bake = q => K.bake(q);
  // Seifenblasenhaut: Regenbogen am Rand, innen fast durchsichtig
  let blasM; const blasMat = () => blasM ||= new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 } },
    vertexShader: 'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
    fragmentShader: 'uniform float t;varying vec3 n;varying vec3 v;void main(){float f=1.-abs(dot(n,v));vec3 rb=.55+.45*cos(6.2832*(f*1.4+t*.06+vec3(0.,.33,.67)));float h=pow(max(dot(n,normalize(vec3(-.45,.55,.7))),0.),50.);float a=pow(f,2.)*.75+.06+h;gl_FragColor=vec4(mix(vec3(1.),rb,.8)+h,min(a,1.));}' });

  // ---------- Modelle (für Szenen und Vorschaubilder) ----------
  const B = {
    station() { const q = new T.Group(); la(q, M('#5fb0e8', { roughness: .35 }), [[.001, 0], [.42, 0], [.48, .5], [.5, .52], [.001, .52]]); cy(q, M('#c9ecff', { roughness: .05, metalness: .2 }), [.44, .44, .03, 28], [0, .47, 0]); cy(q, '#ff6f9f', [.05, .05, 2.2, 12], [0, 1.4, 0]); to(q, M('#ff4f8b', { roughness: .3 }), [.48, .06], [0, 2.95, 0]); sp(q, '#ffd84a', .08, [0, 2.47, 0]); return q; },
    ziel(r, hoch) { const q = new T.Group(); for (const s of [-1, 1]) cy(q, '#8e5c31', [.07, .09, hoch, 8], [s * r * .55, -hoch / 2, -.14], [0, 0, s * .06]); cy(q, '#b98a55', [r + .07, r + .07, .14, 40], [0, 0, -.08], [PI / 2, 0, 0]); const m = new T.Mesh(new T.CircleGeometry(r, 48), new T.MeshStandardMaterial({ map: zielTex(), roughness: .8 })); m.receiveShadow = true; q.add(m); return q; },
    sack() { const q = new T.Group(), r = M('#d43d3a', { roughness: .4 }); cp(q, r, [.56, 1.45], [0, -2.5, 0]); for (const y of [-1.85, -3.15]) cy(q, '#1d2333', [.575, .575, .13, 30], [0, y, 0]); cy(q, '#1d2333', [.22, .5, .14, 22], [0, -1.24, 0]); sp(q, '#f4f4f4', .12, [0, -2.5, .56], [1.6, 1, .3]); for (const a of [0, 2.09, 4.19]) linie(q, K.STEEL, .025, [0, 0, 0], [Math.cos(a) * .34, -1.2, Math.sin(a) * .34]); to(q, K.STEEL, [.08, .025], [0, .02, 0]); return q; },
    ballon(c) { const q = new T.Group(), m = M(c, { roughness: .18, metalness: .05 }); la(q, m, [[.001, -.62], [.12, -.57], [.36, -.34], [.5, -.02], [.49, .26], [.38, .5], [.2, .63], [.001, .67]]); cy(q, m, [.03, .065, .09, 10], [0, -.66, 0]); return q; },
    stein() { const q = new T.Group(); sp(q, M('#8f8a84', { roughness: .65 }), .3, [0, 0, 0], [1, .3, .78]); return q; },
    blume(c, k = 1) { const q = new T.Group(); cy(q, '#4f9c40', [.028, .035, .62, 6], [0, .31, 0]); for (const s of [-1, 1]) sp(q, '#5aa847', .1, [s * .1, .22 + s * .05, 0], [1.2, .3, .6], [0, 0, s * .5]); const h = new T.Group(); for (let i = 0; i < 6; i++) { const a = i / 6 * PI2; sp(h, c, .12, [Math.cos(a) * .13, 0, Math.sin(a) * .13], [1.1, .32, .62], [0, -a, 0]); } sp(h, '#ffcc3a', .075, [0, .03, 0], [1, .6, 1]); h.position.y = .64; h.rotation.x = .5; q.add(h); q.userData.kopf = h; return q; },
    feuerholz(q) { for (let i = 0; i < 10; i++) { const a = i / 10 * PI2; K.put(q, K.ico(.2, 1), M(i % 2 ? '#9a9590' : '#7f7a75', { roughness: .95, flatShading: true }), [Math.cos(a) * .95, .1, Math.sin(a) * .95], [a, i, 0], [1.2, .75, 1]); } for (let i = 0; i < 4; i++) { const a = i / 4 * PI2 + .4; linie(q, M('#6b4526', { roughness: .9, art: 'holz' }), .1, [Math.cos(a) * .75, .08, Math.sin(a) * .75], [Math.cos(a) * .12, .7, Math.sin(a) * .12]); } sp(q, M('#2b1a12', { e: '#ff5a1a', emissiveIntensity: .9 }), .4, [0, .08, 0], [1.3, .25, 1.3]); },
    flamme(c, o) { const q = new T.Group(); la(q, hell(c, o, true), [[.001, 0], [.2, .1], [.25, .28], [.18, .58], [.08, .84], [.001, 1]]); return q; },
    feuer() { const q = new T.Group(); B.feuerholz(q); const f = new T.Group(); f.position.y = .2; for (let i = 0; i < 5; i++) { const m = B.flamme(i % 2 ? '#ffb02e' : '#ff6a1c', .9); m.position.set(Math.cos(i * 1.3) * .18, 0, Math.sin(i * 1.3) * .18); m.scale.set(1.1, 1.2 + (i % 3) * .3, 1.1); f.add(m); } q.add(f); return q; },
    windspiel(rohre) { const q = new T.Group(), holz = M('#8e5c31', { roughness: .75, art: 'holz' }); bx(q, holz, [5.4, .22, .3], [0, 4.2, 0], undefined, .08); for (const s of [-1, 1]) { bx(q, holz, [.24, 4.4, .24], [s * 2.85, 2.2, 0], undefined, .06); bx(q, holz, [.7, .14, .7], [s * 2.85, .07, 0], undefined, .05); } TONE.forEach(([, c], i) => { const x = -2.27 + i * .65, l = 2.3 - i * .19, r = new T.Group(); r.position.set(x, 4.08, 0); linie(r, '#e9e2d4', .012, [0, 0, 0], [0, -.32, 0]); const m = cy(r, M(c, { roughness: .22, metalness: .65 }), [.11, .11, l, 18], [0, -.32 - l / 2, 0]); cy(r, '#f6f1e6', [.115, .115, .05, 18], [0, -.34, 0]); q.add(r); rohre?.push({ g: r, m, x, l, w: 0, wv: 0, glanz: 0 }); }); return q; },
    stern() { const q = new T.Group(), m = new T.Mesh(sternGeo(), new T.MeshStandardMaterial({ color: K.col('#ffd23a'), emissive: K.col('#ff9a00'), emissiveIntensity: .9, roughness: .35, metalness: .1 })); m.castShadow = false; q.add(m); return q; },
    wolke(s) { return K.cloud(s); },
  };
  const zielTex = () => K.tex(256, 256, (c, w) => { ['#e8463f', '#ffffff', '#e8463f', '#ffffff', '#ffcf3a'].forEach((f, i) => { c.fillStyle = f; c.beginPath(); c.arc(w / 2, w / 2, w / 2 * (1 - i * .19), 0, PI2); c.fill(); }); });
  function sternGeo(R = .95, r = .44) { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, k = i % 2 ? r : R; if (i) s.lineTo(Math.cos(a) * k, Math.sin(a) * k); else s.moveTo(Math.cos(a) * k, Math.sin(a) * k); } s.closePath(); const e = new T.ExtrudeGeometry(s, { depth: .2, bevelEnabled: true, bevelSize: .08, bevelThickness: .09, bevelSegments: 3 }); e.translate(0, 0, -.1); return e; }
  // C-Dur-Pentatonik: jeder Ton passt zu jedem anderen
  const TONE = [[261.6, '#f28b82'], [293.7, '#f6ae6b'], [329.6, '#f7d36b'], [392, '#a8d672'], [440, '#6fcfb5'], [523.3, '#7cb8f0'], [587.3, '#a596ef'], [659.3, '#e39be0']];
  const BLUMEN = ['#ff7aa8', '#ffd447', '#b58cff', '#ff8a5c', '#ffffff', '#6ec6ff', '#ff5f6d'];
  const MFARBEN = ['#ff6f91', '#ffb347', '#ffe066', '#7bd389', '#4fc3f7', '#9d8cf0', '#ffffff'];

  // ---------- Klang für die Klangstäbe ----------
  let hall, hallCtx;
  function glocke(f, v = .22) {
    const a = Snd.ac(); if (!a) return; const t = a.currentTime;
    if (hallCtx !== a) { hallCtx = a; const d = a.createDelay(1), fb = a.createGain(), lp = a.createBiquadFilter(), out = a.createGain(); d.delayTime.value = .31; fb.gain.value = .38; lp.type = 'lowpass'; lp.frequency.value = 1900; out.gain.value = .55; d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(out); out.connect(Snd.aus()); hall = d; }
    for (const [k, A, D] of [[1, 1, 3.4], [1.0025, .3, 3], [2, .22, 2.2], [3.01, .08, 1.2], [4.17, .07, .5]]) { const o = a.createOscillator(), gn = a.createGain(); o.type = 'sine'; o.frequency.value = f * k; gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(v * A, t + .008); gn.gain.exponentialRampToValueAtTime(.0004, t + D); o.connect(gn); gn.connect(Snd.aus()); gn.connect(hall); o.start(t); o.stop(t + D + .05); }
  }

  // ---------- gemeinsamer Rahmen: Fertig-Knopf, Frage, Speichern ----------
  const SVG = {
    gut: '<svg viewBox="0 0 32 32" width="26" height="26"><circle cx="16" cy="16" r="7" fill="#ff9d00"/><g stroke="#ff9d00" stroke-width="2.6" stroke-linecap="round"><path d="M16 2.5v4M16 25.5v4M2.5 16h4M25.5 16h4M6.5 6.5l2.8 2.8M22.7 22.7l2.8 2.8M6.5 25.5l2.8-2.8M22.7 9.3l2.8-2.8"/></g></svg>',
    etwas: '<svg viewBox="0 0 32 32" width="26" height="26"><circle cx="12" cy="12" r="6" fill="#ffb31f"/><g stroke="#ffb31f" stroke-width="2.4" stroke-linecap="round"><path d="M12 1.5v3M1.5 12h3M4.6 4.6l2 2M19.4 4.6l-2 2"/></g><path d="M10 27h14a5 5 0 0 0 0-10 7 7 0 0 0-13 2 4 4 0 0 0-1 8z" fill="#9fb6d8"/></svg>',
    nicht: '<svg viewBox="0 0 32 32" width="26" height="26"><path d="M8 25h16a6 6 0 0 0 0-12 8 8 0 0 0-15 2.5A4.8 4.8 0 0 0 8 25z" fill="#8fa3c6"/></svg>',
    herz: '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.2 0 3.7 1.3 5.4 3.2 1.7-1.9 3.2-3.2 5.4-3.2 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  };
  const FERTIG = '<button class="wl-fertig" data-g="fertig">Fertig</button>';
  const ANTW = [['gut', 'Ja, gut', 'gelb'], ['etwas', 'Ein bisschen', 'hell'], ['nicht', 'Heute nicht', 'hell']];
  // Abwechslung: Tyson fragt jedes Mal ein bisschen anders. Die drei Antworten bleiben gut/etwas/nicht (für „Was dir guttut“), nur die Worte wechseln.
  const TYP = {
    gut: ['Ja, gut', 'Ein bisschen', 'Heute nicht'], wetter: ['Sonnig', 'Ein paar Wolken', 'Noch grau'], bauch: ['Ganz locker', 'Etwas lockerer', 'Noch fest'],
    koerper: ['Ganz entspannt', 'Etwas entspannter', 'Noch angespannt'], wieder: ['Ja, bestimmt', 'Vielleicht', 'Lieber was anderes'], laune: ['Besser', 'Etwas besser', 'Wie vorher'],
    thermo: ['Ganz kühl', 'Lauwarm', 'Noch heiß'], kraft: ['Ja, ganz viel', 'Ein bisschen', 'Kaum'], wut: ['Viel kleiner', 'Etwas kleiner', 'Noch gleich groß'],
    leicht: ['Ja, viel leichter', 'Etwas leichter', 'Noch schwer'], ruhe: ['Ja, viel ruhiger', 'Ein bisschen', 'Noch nicht'], atem: ['Ja, ganz ruhig', 'Etwas langsamer', 'Noch schnell'],
  };
  // [Frage, Antwort-Art, für: '' = alle, 'kraft'/'ruhig' oder eine Aktivität]
  const FRAGEN = [
    ['Hat dir das gutgetan?', 'gut', ''], ['Wie ist dein Gefühlswetter jetzt?', 'wetter', ''], ['Wie fühlt sich dein Bauch jetzt an?', 'bauch', ''],
    ['Spür mal in deine Schultern. Wie fühlen sie sich jetzt an?', 'koerper', ''], ['Würdest du das wieder machen, wenn du dich ärgerst?', 'wieder', ''],
    ['Wie ist deine Laune jetzt, verglichen mit vorher?', 'laune', ''], ['Stell dir ein Wut-Thermometer vor. Wie warm ist es jetzt?', 'thermo', ''],
    ['Spür mal in deine Hände. Wie fühlen sie sich jetzt an?', 'koerper', ''], ['Ich schnuppere an dir: Riecht da jemand nach guter Laune? Hat es dir gutgetan?', 'gut', ''],
    ['Wenn dein Gefühl jetzt ein Wetter wäre, welches wäre es?', 'wetter', ''], ['Wie fühlt sich dein Körper jetzt an, nach dem Spielen?', 'koerper', ''],
    ['Passt das zu dir, wenn du mal wieder wütend bist?', 'wieder', ''],
    ['Ist ein bisschen Wut rausgeflogen?', 'kraft', 'kraft'], ['Hast du deine Kraft gut rauslassen können?', 'kraft', 'kraft'], ['Wie heiß ist deine Wut jetzt noch?', 'thermo', 'kraft'],
    ['Ist deine Wut jetzt kleiner geworden?', 'wut', 'kraft'], ['Fühlt sich dein Körper jetzt leichter an?', 'leicht', 'kraft'],
    ['Bist du jetzt ein bisschen ruhiger?', 'ruhe', 'ruhig'], ['Ist dein Atem jetzt langsamer geworden?', 'atem', 'ruhig'], ['Ist es in deinem Kopf jetzt etwas stiller?', 'ruhe', 'ruhig'],
    ['Wie weich fühlt sich dein Körper jetzt an?', 'koerper', 'ruhig'], ['Leg eine Hand aufs Herz. Klopft es jetzt ruhiger?', 'ruhe', 'ruhig'],
    ['Haben die Schneebälle ein bisschen Wut mitgenommen?', 'kraft', 'schnee'], ['Hat der Boxsack deine Wut gut aufgefangen?', 'kraft', 'box'], ['Ist mit den Steinen ein bisschen Ärger weggehüpft?', 'kraft', 'steine'],
    ['Hat das langsame Pusten dich ruhiger gemacht?', 'ruhe', 'blasen'], ['Wie ist dein Atem nach dem Ballon-Aufblasen?', 'atem', 'ballon'], ['Hat das sanfte Streichen im Garten gutgetan?', 'gut', 'garten'],
    ['Ist das Feuer in dir jetzt auch gemütlicher geworden?', 'thermo', 'feuer'], ['Ist es in dir jetzt so still wie auf dem See?', 'ruhe', 'see'], ['Hat das Ausmalen deinen Kopf ein bisschen sortiert?', 'gut', 'mandala'],
    ['Haben dich die Töne ein bisschen sanfter gemacht?', 'ruhe', 'musik'], ['Leuchtet es in dir jetzt auch ein bisschen?', 'gut', 'stern'], ['Sind ein paar graue Wolken in dir weitergezogen?', 'wetter', 'wolken'],
  ];
  const DANKE = {
    gut: ['Schön! Ich merke mir: {x} tut dir gut.', 'Wie schön, dass dir {x} gutgetan hat. Das kannst du dir merken.', 'Toll, dass du das für dich entdeckt hast.', 'Juhu! Jetzt weißt du etwas Wichtiges über dich: {x} hilft dir.', 'Mein Schwanzstummel wackelt vor Freude. Schön, dass es dir hilft!', 'Super! {x} kommt auf deine Liste mit Sachen, die dir guttun.', 'Wie gut, dass du so genau in dich hineinspürst.', 'Das freut mich. Beim nächsten großen Gefühl weißt du schon, was du machen kannst.'],
    etwas: ['Ein bisschen ist auch schön. Jedes Ausprobieren hilft dir, dich besser kennenzulernen.', 'Danke, dass du es ehrlich sagst. Manchmal hilft etwas ein bisschen, und das zählt auch.', 'Ein bisschen ist schon richtig viel. Jeder kleine Schritt zählt.', 'Gut gespürt! Manchmal braucht es zwei Sachen hintereinander.', 'Danke, dass du so genau hinspürst. Vielleicht probierst du noch etwas anderes dazu.', 'Ein bisschen besser ist auch besser. Ich bin bei dir.', 'Wie eine Welle, die kleiner wird. Das hast du gut gemacht.', 'Prima, dass du das merkst. So lernst du dich immer besser kennen.'],
    nicht: ['Danke, dass du ehrlich bist. Heute passt vielleicht etwas anderes besser. Das ist völlig in Ordnung.', 'Gut, dass du das spürst. Nicht alles hilft jeden Tag. Du darfst einfach etwas anderes probieren.', 'Danke, dass du es mir sagst. Große Gefühle brauchen manchmal etwas mehr Zeit.', 'Alles gut. Heute war vielleicht nicht der richtige Tag dafür. Das ist ganz normal.', 'Gut, dass du ehrlich bist. Du kannst gern noch etwas anderes ausprobieren oder einfach eine Pause machen.', 'Danke für deine ehrliche Antwort. Jeder Mensch ist anders, und das ist gut so.', 'Okay! Dann ist {x} eben nicht dein Ding. Gut zu wissen. Ich hab dich lieb.', 'Danke! Wenn dich etwas sehr lange ärgert, darfst du immer mit Mama, Papa oder einem anderen Erwachsenen reden.'],
  };
  // Kleine Wut-Tipps und Wissenshäppchen von Tyson: kommen nach jeder Antwort, ohne Wiederholung, bis alle einmal dran waren
  const TIPPS = [
    'Wut ist wie eine Welle: Sie wird groß, und dann geht sie wieder vorbei.', 'Alle Gefühle sind erlaubt. Nur wehtun darf man niemandem, auch nicht sich selbst.',
    'Wut zeigt oft: Hier ist dir etwas wichtig. Das ist eigentlich eine gute Nachricht.', 'Wenn du wütend bist, wird dein Atem schnell. Langsames Ausatmen ist wie eine Bremse für die Wut.',
    'Zähl langsam bis zehn, bevor du etwas sagst. So hat dein Kopf Zeit zum Nachdenken.', 'Wut spürt man im Körper: heißes Gesicht, feste Fäuste, schnelles Herz. Wer das merkt, kann früh etwas tun.',
    'Hinter Wut versteckt sich manchmal ein anderes Gefühl, zum Beispiel Traurigkeit oder Enttäuschung.', 'Mit Worten sagen hilft: „Ich bin wütend, weil …“ So verstehen dich andere besser.',
    'Bewegung hilft gegen Wut: rennen, hüpfen, tanzen oder sich kräftig ausschütteln.', 'Kaltes Wasser über die Hände oder ins Gesicht kann helfen, wieder ruhig zu werden.',
    'Ein Ruheort hilft: eine Kuschelecke, dein Bett oder ein Platz draußen, nur für dich.', 'Auch Erwachsene werden wütend. Das ist ganz normal.',
    'Nach einem Streit darf man sich wieder vertragen. Das macht beide stark.', 'Wenn jemand anders wütend ist, helfen oft ein bisschen Abstand und Zeit.',
    'Hunde schütteln sich nach Aufregung einmal kräftig. Probier das auch: Ausschütteln von Kopf bis Fuß!', 'Ein Wut-Plan hilft: Überleg dir vorher, was du tun kannst, wenn die Wut kommt.',
    'Hunger und Müdigkeit machen Wut größer. Ein Snack oder eine Pause können viel helfen.', 'Mal deine Wut auf ein Papier. Danach darfst du es zerknüllen.',
    'Mach die Fäuste ganz fest, zähl bis fünf und lass dann locker. So lässt dein Körper Spannung los.', 'Du bist nicht deine Wut. Du hast gerade ein Gefühl, und es geht wieder vorbei.',
    'Musik kann Gefühle verändern. Ein Lieblingslied ist wie eine kleine Pause für den Kopf.', 'Sag „Stopp!“, wenn dir etwas zu viel wird. Das ist erlaubt und klug.',
    'Kuscheln kann helfen. Auch ein Kuscheltier zählt. Oder ein Hund mit Windel.', 'Wenn du wütend bist, musst du nicht sofort etwas entscheiden. Erst ruhig werden, dann reden.',
    'Gefühle haben Namen: sauer, genervt, enttäuscht, eifersüchtig. Je genauer du es weißt, desto leichter wird es.', 'Lachen und Wut passen schlecht zusammen. Manchmal hilft eine Grimasse im Spiegel.',
    'Viereck-Atmen: vier Sekunden einatmen, vier halten, vier ausatmen, vier warten. Wie ein Quadrat in die Luft malen.', 'Draußen sein hilft vielen: frische Luft, in den Himmel schauen, Vögel hören.',
    'Wenn dir etwas Gemeines rausgerutscht ist: Eine Entschuldigung kann vieles wieder heil machen.', 'Such fünf Dinge, die du siehst, vier, die du hörst, und drei, die du fühlst. Das bringt den Kopf zur Ruhe.',
    'Wenn dich etwas immer wieder sehr wütend oder traurig macht, erzähl es Mama, Papa oder einem anderen Erwachsenen, dem du vertraust.', 'Mein Trick: einmal richtig gähnen! Das lockert das Gesicht. Hunde gähnen auch, wenn sie sich beruhigen.',
    'Wut ist Kraft. Du kannst sie in etwas Gutes stecken: Sport, Bauen oder Malen.', 'Es ist okay, wenn etwas nicht beim ersten Mal hilft. Manchmal muss man verschiedene Sachen ausprobieren.',
    'Stell dir vor, deine Wut ist eine Pusteblume. Puste sie ganz langsam weg.', 'Eine Hand aufs Herz, eine auf den Bauch, langsam atmen. Spürst du, wie sich dein Bauch hebt?',
  ];
  // Tysons Vorschlag oben im Labor. {x} = Name, {k} = kurze Beschreibung.
  const KOPF = {
    alle: ['Ich hab eine Idee: Wie wäre es mit {x}?', 'Mein Hundenäschen sagt: {x} könnte heute schön sein.', 'Wenn du magst, probier mal {x}. Nur, wenn du Lust hast.', 'Ich glaube, heute passt {x} richtig gut. Oder was meinst du?', 'Wuff! {x} mag ich hier besonders gern.', 'Schau mal, {x}: {k}. Klingt gut, oder?', 'Ich würde ja {x} machen, aber meine Pfoten sind zu klein. Machst du es für mich?', 'Du entscheidest. Ich schlage nur vor: {x}.', 'Alles hier ist erlaubt. Mein Tipp für heute: {x}.', 'Kraft rauslassen oder ruhig werden? Ich denke gerade an {x}.', 'Ohne Plan hier? Such dir einfach was aus. Oder nimm {x}.', 'Ich setz mich daneben und schau zu. Wie wär’s mit {x}?'],
    kraft: ['Viel Wut im Bauch? Bei {x} darf alles raus.', 'Lust auf Kraft? {x} wartet schon auf dich.', 'Manchmal muss Wut einfach raus. {x} ist dafür super.'],
    ruhig: ['Lust auf Ruhe? {x} ist schön gemütlich.', 'Ganz leise und sanft: {x}. Ich kuschel mich daneben.', 'Wenn alles zu viel ist, hilft vielleicht {x}.'],
    neu: ['{x} hast du noch gar nicht ausprobiert. Neugierig?', 'Hier gibt es noch etwas Neues für dich: {x}.', 'Wollen wir zusammen etwas entdecken? {x} kennst du noch nicht.'],
  };
  // Ziehen ohne Wiederholung: erst kommt alles einmal dran (gemischt), dann geht es von vorn los, nie direkt dasselbe wie zuletzt.
  const kenn = t => { let h = 5381; for (const c of String(t)) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  // ohne: Kennungen, die gerade erst dran waren und lieber noch warten sollen (wenn es noch anderes gibt)
  function ziehe(topf, liste, ohne = []) {
    const d = daten(), zg = d.zg ||= {}, l = zg[topf] ||= [], ks = liste.map(kenn); let frei = liste.filter((x, i) => !l.includes(ks[i]));
    if (!frei.length) { const letzt = l.filter(k => ks.includes(k)).pop(); zg[topf] = l.filter(k => !ks.includes(k)); frei = liste.filter((x, i) => ks[i] !== letzt); if (!frei.length) frei = liste; }
    const ruhig = frei.filter(x => !ohne.includes(kenn(x))), sonst = liste.filter(x => !ohne.includes(kenn(x))); if (ruhig.length) frei = ruhig; else if (ohne.length && sonst.length) frei = sonst;
    const x = frei[Math.floor(Math.random() * frei.length)]; zg[topf].push(kenn(x)); if (zg[topf].length > 300) zg[topf].splice(0, zg[topf].length - 300); speichern(); return x;
  }
  // Die letzten vier Fragen (egal bei welcher Aktivität) und die letzte dieser Aktivität warten, damit auch beim Wechseln nichts gleich wiederkommt
  const frageWahl = id => { const d = daten(), z = d.fz ||= [], fl = d.fl ||= {}, f = ziehe('frage', FRAGEN.filter(q => !q[2] || q[2] === id || q[2] === INFO[id]?.art).map(q => q[0]), [...z, fl[id]]); z.push(fl[id] = kenn(f)); if (z.length > 4) z.shift(); return FRAGEN.find(q => q[0] === f); };
  const dankeWahl = (a, id) => ziehe('danke-' + a, DANKE[a] || DANKE.etwas).replace('{x}', INFO[id]?.name || 'das');
  const tippWahl = () => ziehe('tipp', TIPPS);
  // Vorschlag: am liebsten etwas, das noch nie ausprobiert wurde, sonst das, was am längsten her ist. Nie zweimal hintereinander dasselbe.
  function kopfWahl() {
    const d = daten(), alle = WL.map(([id]) => INFO[id]).filter(w => w.id !== d.vorschlag), nie = alle.filter(w => !d.a[w.id]);
    const w = nie.length ? nie[Math.floor(Math.random() * nie.length)] : alle.sort((a, b) => (d.a[a.id].t || 0) - (d.a[b.id].t || 0))[Math.floor(Math.random() * Math.min(3, alle.length))];
    d.vorschlag = w.id; const t = ziehe('kopf', [...KOPF.alle, ...KOPF[w.art], ...(nie.length ? KOPF.neu : [])]);
    return { id: w.id, art: w.art, text: t.replace('{x}', w.name).replace('{k}', w.kurz) };
  }
  const figurHtml = () => typeof Begleiter !== 'undefined' && Begleiter.bildHtml ? Begleiter.bildHtml(S.wer) : Fig.bild(S.wer);
  // Tyson spricht im Gesprächs-Stil (Gesicht mit Pose und Sprechblase), sonst wie früher
  const tysonSagt = (t, p) => typeof Begleiter !== 'undefined' && Begleiter.gespraech ? Begleiter.gespraech({ zeilen: [{ t, p }] }) : `<div class="sagt">${figurHtml()}<p>${t}</p></div>`;
  function frage(g) {
    g.frage = 1; Spiel.tipp(''); Spiel.gui.querySelector('.wl-fertig')?.remove();
    const q = frageWahl(g.wl), L = TYP[q[1]] || TYP.gut;
    Spiel.gui.insertAdjacentHTML('beforeend', `<div class="pult wl-frage">${tysonSagt(esc(q[0]), 'nachdenken')}<div class="wl-antw">${ANTW.map(([k, t, f], i) => `<button class="knopf ${f}" data-g="a-${k}">${SVG[k]}${L[i] || t}</button>`).join('')}</div><p class="klein">Jede Antwort ist richtig. Sie bleibt bei dir.</p><button class="wl-noch" data-g="weiter">Noch ein bisschen weitermachen</button></div>`);
  }
  function weiter(g) { g.frage = 0; Spiel.gui.querySelector('.wl-frage')?.remove(); Spiel.gui.insertAdjacentHTML('afterbegin', FERTIG); }
  function antwort(g, a) {
    const d = daten(), e = d.a[g.wl] ||= { gut: 0, etwas: 0, nicht: 0 }; e[a] = (e[a] || 0) + 1; e.t = Date.now(); d.zuletzt = g.wl; speichern();
    g.fertig = 1; g.fakt = `${dankeWahl(a, g.wl)} Übrigens: ${tippWahl()}`; Spiel.ende(1, a === 'nicht' ? 'Danke, dass du ehrlich bist.' : 'Danke fürs Ausprobieren!');
  }
  // Jede Aktivität bekommt denselben Rahmen. g.v ist das Fingertempo in Pixeln pro Sekunde.
  function wl(id, d) {
    Spiel.neu('wl-' + id, {
      schatten: d.schatten || 9, tipp: d.tipp, blick: d.blick,
      start(g) { eintragen(); g.wl = id; g.frage = 0; g.v = 0; g.lt = performance.now(); d.start(g); Spiel.gui.innerHTML = FERTIG + (d.gui ? d.gui(g) : ''); Spiel.stand(0, ''); },
      step(g, dt) { if (g.unten && performance.now() - g.lt > 90) g.v *= Math.pow(.004, dt); if (blasM) blasM.uniforms.t.value += dt; for (const f of g.figs) f.userData.pose?.(g.froh > g.t ? 'jubel' : '', g.t * (g.froh > g.t ? 6 : 2)); d.step(g, dt); },
      down(g, p) { if (g.frage) return; g.lt = performance.now(); g.v = 0; g.unten = 1; g.fp = p; d.down?.(g, p); },
      move(g, p, alt) { if (g.frage) return; const n = performance.now(), s = Math.max(.008, (n - g.lt) / 1000), v = Math.hypot(p.x - alt.x, p.y - alt.y) / s; g.lt = n; g.v = g.v * .6 + v * .4; g.fp = p; d.move?.(g, p, alt); },
      up(g, p) { g.unten = 0; if (g.frage) return; d.up?.(g, p); },
      knopf(g, x, el) { if (x === 'fertig') return frage(g); if (x === 'weiter') return weiter(g); if (x.startsWith('a-')) return antwort(g, x.slice(2)); d.knopf?.(g, x, el); },
      ende(g) { d.ende?.(g); licht(1); const f = Spiel.sc.fog; f.color.set(0xbfe2f7); f.near = 60; f.far = 220; if (g.fertig) setTimeout(rueckKnopf, 0); },
    });
  }
  function rueckKnopf() { const b = $('blatt'); if ($('modal').hidden || b.querySelector('[data-wl]')) return; b.insertAdjacentHTML('beforeend', '<button class="knopf hell breit" data-wl="labor">Zurück ins Wutlabor</button>'); }
  const tippEinmal = (g, k, t, ms = 3200) => { g.hinw ||= {}; if (g.hinw[k] && g.t - g.hinw[k] < 9) return; g.hinw[k] = g.t; Spiel.tipp(t, ms); };

  // =====================================================================
  // 1. Seifenblasen: Finger lange halten = langsam pusten. Ruhig halten macht die Blase größer.
  wl('blasen', {
    tipp: () => 'Halte den Finger lange drauf und puste ganz langsam aus. Je ruhiger, desto größer die Blase.',
    blick: () => ({ von: [0, .16, 1], auf: [0, 2.7, 0], w: 5, h: 6.4, oben: .16, unten: .12 }),
    start(g) {
      Spiel.garten(g.root); const s = B.station(); s.position.set(0, 0, 1); g.root.add(bake(s)); g.ring = v3(0, 2.95, 1);
      const p = Fig.mensch('paulina'); p.position.set(-1.7, 0, .4); p.rotation.y = .55; g.root.add(p); g.figs.push(p); g.bl = []; g.cur = null;
    },
    down(g) { const m = new T.Mesh(new T.SphereGeometry(1, 32, 24), blasMat()); m.scale.setScalar(.05); m.position.copy(g.ring); g.root.add(m); g.cur = { m, r: .05, ph: zuf(0, 6) }; Spiel.tipp('Ganz langsam ausatmen …', 0); },
    up(g) {
      const c = g.cur; if (!c) return; g.cur = null; Spiel.tipp('Und wieder einatmen.', 2200);
      if (c.r < .3) { g.root.remove(c.m); for (let i = 0; i < 6; i++) this.neu(g, g.ring.clone().add(v3(zuf(-.3, .3), zuf(-.2, .3), 0)), zuf(.08, .2)); Snd.blub(); return; }
      c.v = v3(zuf(-.25, .25), .35 + .3 / c.r, zuf(-.15, .1)); c.a = 0; Spiel.stand(0, ''); g.bl.push(c); Snd.blub(); if (c.r > 1.15) { Spiel.wort('Riesenblase!', c.m.position); g.froh = g.t + 1.5; } else if (c.r > .75) Spiel.wort('Schön groß!', c.m.position);
      if (g.bl.length > 14) g.bl.shift().weg = 1;
    },
    neu(g, pos, r) { const m = new T.Mesh(new T.SphereGeometry(1, 20, 14), blasMat()); m.scale.setScalar(r); m.position.copy(pos); g.root.add(m); g.bl.push({ m, r, ph: zuf(0, 6), a: 0, v: v3(zuf(-.6, .6), zuf(.4, 1), zuf(-.3, .2)) }); },
    step(g, dt) {
      const c = g.cur; if (c && g.unten) { const ruhig = 1 - klemm((g.v - 60) / 450, 0, 1); c.r = Math.min(1.45, c.r + dt * .2 * ruhig); if (ruhig < .3) tippEinmal(g, 'ruhig', 'Ganz ruhig halten. Dann wird sie größer.'); const w = 1 + Math.sin(g.t * 5 + c.ph) * .03; c.m.scale.set(c.r * w, c.r / w, c.r); c.m.position.copy(g.ring).add(v3(0, c.r * .45, -c.r * .75)); Spiel.stand(c.r / 1.45, ''); }
      for (let i = g.bl.length - 1; i >= 0; i--) { const b = g.bl[i]; b.a += dt; b.v.x += Math.sin(g.t * .9 + b.ph) * .12 * dt; b.m.position.addScaledVector(b.v, dt); const w = 1 + Math.sin(g.t * 3 + b.ph) * .04; if (b.weg || b.a > 16 || b.m.position.y > 12) { b.pop = (b.pop || 0) + dt * 5; b.m.scale.setScalar(b.r * (1 + b.pop * .3)); b.m.visible = b.pop < 1; if (b.pop >= 1) { g.root.remove(b.m); b.m.geometry.dispose(); g.bl.splice(i, 1); } } else b.m.scale.set(b.r * w, b.r / w, b.r); }
    },
  });

  // =====================================================================
  // 2. Schneeballwurf: nach oben wischen, der Ball fliegt in Wischrichtung
  const ZIELE = [[-2.3, 1.6, -6, .72], [0, 2.7, -7, .8], [2.4, 1.4, -5.6, .66]];
  wl('schnee', {
    tipp: () => 'Wisch nach oben zur Zielscheibe. Wirf so fest, wie du magst!',
    blick: () => ({ von: [0, .22, 1], auf: [0, 1.9, -3.4], w: 6.6, h: 6.6, oben: .14, unten: .06 }),
    start(g) {
      himmel('#8fb6dc', '#e8f1fa', 0xdfeaf5); const q = new T.Group(), sn = M('#f4f8fc', { roughness: .95 }); cy(q, sn, [60, 60, 1, 48], [0, -.5, 0]);
      for (const [x, z, s] of [[-5, -10, 1.6], [4.5, -11, 1.9], [-8, -14, 2], [8, -15, 2.2], [0, -16, 2], [-12, -9, 1.8], [12, -10, 1.8]]) { K.fir(q, x, z, s); for (let k = 0; k < 3; k++) K.put(q, new T.ConeGeometry(.9 * s * (1 - k * .25), .35 * s, 9), sn, [x, (1.1 + k * .75) * s, z]); }
      for (const [x, z, r] of [[-3.5, 1.5, .9], [3.6, 1.2, 1], [-6, -3, 1.3], [6.5, -4, 1.2]]) sp(q, sn, r, [x, -.2, z], [1.4, .55, 1.1]);
      sp(q, sn, .6, [0, -.1, 2.6], [1.8, .5, 1.1]); for (let i = 0; i < 5; i++) sp(q, '#ffffff', .17, [-.5 + i * .25, .2, 2.4 + (i % 2) * .15]); g.root.add(bake(q));
      g.ziele = ZIELE.map(([x, y, z, r]) => { const z2 = B.ziel(r, y); z2.position.set(x, y, z); g.root.add(z2); return { g: z2, x, y, z, r, w: 0, wv: 0 }; });
      g.baelle = []; g.krumen = []; g.flocken = new T.Points(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(Array.from({ length: 900 }, (_, i) => i % 3 === 1 ? zuf(0, 9) : zuf(-9, 9)), 3)), new T.PointsMaterial({ color: 0xffffff, size: .07, transparent: true, opacity: .85 })); g.root.add(g.flocken);
    },
    down(g, p) { g.von = { ...p, t: performance.now() }; },
    up(g, p) {
      const a = g.von; if (!a) return; g.von = null; const dy = a.y - p.y, dx = p.x - a.x, ms = Math.max(40, performance.now() - a.t); if (dy < 25) return tippEinmal(g, 'hoch', 'Wisch nach oben, dann fliegt der Schneeball.');
      const dir = Math.atan2(dy, dx); let best = g.ziele[0], bd = 9, bw = 0, bs = null; for (const z of g.ziele) { const s2 = Spiel.ort(v3(z.x, z.y, z.z)), w = Math.atan2(a.y - s2[1], s2[0] - a.x); if (Math.abs(w - dir) < bd) { bd = Math.abs(w - dir); best = z; bw = w; bs = s2; } }
      let ziel; if (bd < .22) { const f = bd / .22 * best.r * .7, u = zuf(0, PI2); ziel = v3(best.x + Math.cos(u) * f, best.y + Math.sin(u) * f, best.z); } else { const h = (a.y - bs[1]) / Math.max(.2, Math.sin(dir)); ziel = Spiel.wand({ x: a.x + Math.cos(dir) * h, y: bs[1] }, best.z) || v3(0, 2, best.z); ziel.z = best.z; }
      const start = v3(dx * .004, .9, 3.2), tempo = klemm(Math.hypot(dx, dy) / ms * 9, 9, 20), tt = start.distanceTo(ziel) / tempo, v = ziel.clone().sub(start).divideScalar(tt); v.y += .5 * 9.8 * tt;
      const m = sp(g.root, M('#ffffff', { roughness: .9 }), .2, start.toArray()); g.baelle.push({ m, v, zv: 0 }); Snd.wusch();
    },
    step(g, dt) {
      const P = g.flocken.geometry.attributes.position; for (let i = 0; i < P.count; i++) { let y = P.getY(i) - dt * .6; if (y < 0) y = 9; P.setY(i, y); P.setX(i, P.getX(i) + Math.sin(g.t + i) * dt * .1); } P.needsUpdate = true;
      for (let i = g.baelle.length - 1; i >= 0; i--) { const b = g.baelle[i], p = b.m.position, alt = p.z; b.v.y -= 9.8 * dt; p.addScaledVector(b.v, dt); b.m.rotation.x += dt * 8; let weg = p.y < .1;
        for (const z of g.ziele) if (alt > z.z && p.z <= z.z) { const dx = p.x - z.x, dy = p.y - z.y; if (Math.hypot(dx, dy) < z.r) { const f = sp(z.g, M('#f2f8ff', { roughness: 1 }), .27, [dx, dy, .05], [1.3, 1.1, .3]); f.rotation.z = zuf(0, 6); z.wv -= 3.5; weg = true; Snd.matsch(); Snd.buzz(25); Spiel.wort(eins(['Platsch!', 'Treffer!', 'Bumm!', 'Klatsch!']), p); if (z.g.children.length > 14) z.g.remove(z.g.children[4]); } }
        if (weg) { for (let k = 0; k < 7; k++) { const c = sp(g.root, '#ffffff', .06, p.toArray()); g.krumen.push({ m: c, v: v3(zuf(-1.5, 1.5), zuf(.5, 2.5), zuf(-.5, 1.5)), a: 0 }); } g.root.remove(b.m); g.baelle.splice(i, 1); } }
      for (const z of g.ziele) { z.wv += (-z.w * 60 - z.wv * 5) * dt; z.w += z.wv * dt; z.g.rotation.x = z.w * .12; }
      for (let i = g.krumen.length - 1; i >= 0; i--) { const k = g.krumen[i]; k.a += dt; k.v.y -= 9.8 * dt; k.m.position.addScaledVector(k.v, dt); if (k.a > .8 || k.m.position.y < 0) { g.root.remove(k.m); g.krumen.splice(i, 1); } }
    },
  });

  // =====================================================================
  // 3. Boxsack: antippen = hauen, wischen = seitlich schubsen. Der Sack pendelt echt.
  wl('box', {
    tipp: () => 'Hau drauf! Tippen ist ein Schlag, Wischen ein Schubs. Hier darfst du alles rauslassen.',
    blick: () => ({ von: [0, .1, 1], auf: [0, 2.25, 0], w: 4.4, h: 5.2, oben: .16, unten: .06 }),
    start(g) {
      Spiel.zimmer(g.root, { wand: '#f2b98f', boden: '#c99b5f', w: 10, d: 8, h: 4.8, art: 'streifen' }); const q = new T.Group();
      bx(q, M('#2f6fb6', { roughness: .8, art: 'stoff' }), [4.2, .08, 3.2], [0, .04, .2], undefined, .03); bx(q, M('#6b4526', { art: 'holz' }), [6, .3, .3], [0, 5.3, -.2], undefined, .05);
      for (const [x, c] of [[-2.9, '#e53935'], [2.9, '#1e88e5']]) { sp(q, M(c, { roughness: .35 }), .3, [x, 2.4, -3.75], [1, 1.15, .8]); cp(q, M(c, { roughness: .35 }), [.13, .2], [x + .2, 2.5, -3.7], [0, 0, -.6]); cy(q, '#f5f5f5', [.2, .2, .16, 16], [x, 2.02, -3.75]); linie(q, '#f5f5f5', .015, [x, 2.15, -3.75], [x, 2.9, -3.85]); }
      Haus.deko.bild(q, [0, 3.4, -3.9], 2.2, (a, w, h) => { a.fillStyle = '#ffcf3a'; a.fillRect(0, 0, w, h); a.fillStyle = '#d43d3a'; a.font = `400 ${h * .34}px "Lilita One",sans-serif`; a.textAlign = 'center'; a.fillText('POWER!', w / 2, h * .62); }); g.root.add(bake(q));
      g.pivot = new T.Group(); g.pivot.position.set(0, 5.15, 0); g.sack = B.sack(); g.pivot.add(g.sack); g.root.add(g.pivot); g.ax = 0; g.az = 0; g.wx = 0; g.wz = 0; g.kraft = 0; g.quetsch = 0;
    },
    hau(g, p, stark = 1) {
      const c = Spiel.ort(v3(0, 2.6, 0)), dx = klemm((p.x - c[0]) / 90, -1, 1); g.wx += 2.6 * stark; g.wz -= dx * 1.6 * stark; g.quetsch = 1; g.kraft = Math.min(1, g.kraft + .12);
      Snd.klack(); Snd.matsch(); Snd.buzz(30); Spiel.wort(eins(['Bumm!', 'Wumms!', 'Zack!', 'Peng!', 'Puff!']), [p.x + zuf(-50, 50), p.y - zuf(30, 90)]);
    },
    down(g, p) { g.von = { ...p, t: performance.now() }; },
    move(g, p, alt) { const dx = p.x - alt.x; if (g.v > 500) { g.wz += dx * .006; g.kraft = Math.min(1, g.kraft + Math.abs(dx) * .0006); g.gewischt = 1; } },
    up(g, p) { const a = g.von; g.von = null; if (!a) return; if (g.gewischt && Math.hypot(p.x - a.x, p.y - a.y) > 40) { g.gewischt = 0; Snd.wusch(); return; } g.gewischt = 0; this.hau(g, p); },
    step(g, dt) {
      const k = 9.8 / 2.5; g.wx += (-k * Math.sin(g.ax) - .5 * g.wx) * dt; g.wz += (-k * Math.sin(g.az) - .5 * g.wz) * dt; g.ax = klemm(g.ax + g.wx * dt, -1, 1); g.az = klemm(g.az + g.wz * dt, -1, 1);
      g.pivot.rotation.set(g.ax, 0, g.az); g.quetsch = Math.max(0, g.quetsch - dt * 4); const q = Math.sin(g.quetsch * PI) * .12; g.sack.scale.set(1 + q, 1 - q * .5, 1 - q); g.kraft = Math.max(0, g.kraft - dt * .05); Spiel.stand(g.kraft, '');
    },
  });

  // =====================================================================
  // 4. Luftballon: gleichmäßig halten = aufblasen. Hektik bläst nur nicht weiter. Er platzt nie.
  const BALLON = ['#ff5f7e', '#ffb02e', '#4fc3f7', '#8bd46e', '#b48cff', '#ff7ac8'];
  wl('ballon', {
    tipp: () => 'Halte den Finger ruhig auf dem Bildschirm, wie langsames Ausatmen. Dann wird der Ballon größer.',
    blick: () => ({ von: [0, .1, 1], auf: [0, 2.8, 0], w: 4.4, h: 6.2, oben: .16, unten: .08 }),
    start(g) {
      Spiel.garten(g.root); const q = new T.Group(); bx(q, M('#b98a55', { art: 'holz' }), [1.6, .12, 1], [0, .9, 0], undefined, .04); for (const x of [-.65, .65]) for (const z of [-.35, .35]) cy(q, '#8e5c31', [.05, .05, .9, 8], [x, .45, z]); bx(q, '#ef5d60', [.5, .32, .4], [0, 1.12, .1], [0, .3, 0], .04); bx(q, '#ffd84a', [.08, .33, .42], [0, 1.12, .1], [0, .3, 0], .01); g.root.add(bake(q));
      g.oben = []; g.nr = 0; this.neu(g);
    },
    neu(g) { const c = BALLON[g.nr++ % BALLON.length], b = B.ballon(c); b.position.set(0, 2.9, 0); b.scale.setScalar(.35); g.root.add(b); const s = new T.Mesh(new T.CylinderGeometry(.008, .008, 1, 5), M('#f6f1e6')); g.root.add(s); g.b = { m: b, s, k: .35, ph: 0 }; },
    down(g) { g.halt = 0; },
    step(g, dt) {
      const b = g.b;
      if (b && !b.los) { if (g.unten) { g.halt += dt; if (g.halt > .3 && g.v < 520) { b.k = Math.min(1, b.k + dt * .055); if (g.halt > 5.5) tippEinmal(g, 'atem', 'Lass kurz los und atme ein. Dann geht es weiter.'); else if (g.halt < 1) Spiel.tipp('Langsam ausatmen …', 1500); } else if (g.v >= 520) tippEinmal(g, 'ruhig', 'Ganz ruhig halten. Dann wächst er wieder.'); } Spiel.stand((b.k - .35) / .65, '');
        const w = 1 + Math.sin(g.t * 4) * .015 * (g.unten ? 1 : 0); b.m.scale.set(b.k * w, b.k / w, b.k * w); b.m.position.set(0, 2.2 + b.k * .9, 0); this.faden(b, v3(0, 1.28, .1));
        if (b.k >= 1) { b.los = 1; b.vy = 0; Snd.gut(4); Spiel.wort(eins(['Fertig aufgeblasen!', 'Wunderschön!', 'So groß!']), b.m.position); g.oben.push(b); g.b = null; setTimeout(() => { if (Spiel.g === g) { this.neu(g); Spiel.stand(0, ''); } }, 1400); } }
      g.oben.forEach((o, i) => { o.vy = weich(o.vy, .7, dt); o.ph += dt; const zy = 4.9 + (i % 3) * .35; o.m.position.y = Math.min(zy, o.m.position.y + o.vy * dt); o.m.position.x = weich(o.m.position.x, [-1.5, 1.5, -.7, .7, -2, 2, 0, -1.1][i % 8], dt * .5) + Math.sin(o.ph * 1.3 + i) * .002; o.m.rotation.z = Math.sin(o.ph + i) * .08; this.faden(o, o.m.position.clone().add(v3(Math.sin(o.ph + i) * .2, -1.3, 0))); });
      if (g.oben.length > 8) { const o = g.oben.shift(); g.root.remove(o.m, o.s); }
    },
    faden(b, unten) { const oben = b.m.position.clone().add(v3(0, -.7 * b.m.scale.y, 0)), d = oben.clone().sub(unten); b.s.position.copy(unten).add(oben).multiplyScalar(.5); b.s.scale.set(1, d.length(), 1); b.s.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); },
  });

  // =====================================================================
  // 5. Steine flitschen: flach nach rechts wischen. Je flacher, desto öfter hüpft der Stein.
  wl('steine', {
    tipp: () => 'Wisch flach nach rechts, fast waagerecht. Dann hüpft der Stein übers Wasser.',
    blick: g => ({ von: [0, .42, 1], auf: [g.kx ?? .2, .6, -1.5], w: 12, h: 7.5, oben: .15, unten: .05 }),
    start(g) {
      const q = new T.Group(); g.kx = .2; himmel('#4f9fe0', '#d9eefb');
      const wa = new T.Mesh(new T.PlaneGeometry(70, 60, 84, 50), new T.MeshStandardMaterial({ color: K.col('#2c7db8'), roughness: .22, metalness: .35 })); wa.rotation.x = -PI / 2; wa.position.set(28, 0, 0); wa.receiveShadow = true; g.root.add(wa); g.wa = wa; g.p0 = wa.geometry.attributes.position.array.slice();
      bx(q, M('#8cc04f', { roughness: 1, art: 'gras' }), [30, .5, 60], [-18.8, 0, 0], undefined, .2); for (let i = 0; i < 16; i++) K.put(q, K.ico(.35, 1), M('#9a948c', { roughness: .95, flatShading: true }), [-3.75 + zuf(-.3, .3), .1, 4 - i * .9], [i, i * 2, 0], [1.2, .6, 1]);
      bx(q, M('#6fa848', { roughness: 1, art: 'gras' }), [90, .6, 8], [25, 0, -24], undefined, .3); for (let i = 0; i < 26; i++) K.tree(q, -8 + i * 2.6 + zuf(-.6, .6), -22 + zuf(-1.5, 1.5), zuf(1.4, 2.1)); for (let i = 0; i < 9; i++) K.fir(q, -6.5 - (i % 3) * 2.2 + zuf(-.4, .4), -5 - Math.floor(i / 3) * 3 + zuf(-.5, .5), zuf(1.2, 1.7));
      for (let i = 0; i < 14; i++) { const x = -3.3 + zuf(0, .5), z = 3 - i * .55; for (let k = 0; k < 3; k++) cy(q, '#5d8a3a', [.02, .03, zuf(.6, 1.1), 5], [x + k * .08, .4, z], [zuf(-.2, .2), 0, zuf(-.2, .2)]); }
      g.root.add(bake(q)); const p = Fig.mensch('paulina'); p.position.set(-4.5, .25, -.6); p.rotation.y = PI / 2 - .4; g.root.add(p); g.figs.push(p);
      g.st = []; g.ringe = []; g.ruh = 0;
    },
    down(g, p) { g.von = { ...p, t: performance.now() }; },
    up(g, p) {
      const a = g.von; g.von = null; if (!a) return; const dx = p.x - a.x, dy = a.y - p.y, ms = Math.max(40, performance.now() - a.t); if (dx < 30) return tippEinmal(g, 'rechts', 'Wisch nach rechts über den Bildschirm.');
      const w = Math.atan2(dy, dx), phi = klemm(w, -.2, 1.2) * .75 + .04, v = klemm(Math.hypot(dx, dy) / ms * 9, 6, 13);
      const m = B.stein(); m.position.set(-4, 1.3, .6); g.root.add(m); g.st.push({ m, v: v3(v * Math.cos(phi), v * Math.sin(phi), -v * .02), n: 0 }); Snd.wusch(); g.ruh = 0;
    },
    ring(g, x, z, gross) { const m = new T.Mesh(new T.TorusGeometry(.4, gross ? .05 : .035, 6, 40), hell('#ffffff', .8)); m.rotation.x = -PI / 2; m.position.set(x, .03, z); g.root.add(m); g.ringe.push({ m, a: 0, s: gross ? 1.6 : 1 }); },
    step(g, dt) {
      { const pos = g.wa.geometry.attributes.position, a = pos.array, p0 = g.p0; for (let i = 0; i < a.length; i += 3) a[i + 2] = Math.sin(p0[i] * 1.1 + g.t * 1.7) * .05 + Math.sin(p0[i + 1] * 1.6 - g.t * 1.3) * .04; pos.needsUpdate = true; g.wa.geometry.computeVertexNormals(); }
      let ziel = .2; for (let i = g.st.length - 1; i >= 0; i--) { const s = g.st[i], p = s.m.position; s.m.rotation.y += dt * 14;
        if (s.sinkt) { s.sinkt += dt; p.y -= dt * .8; if (s.sinkt > 1.2) { g.root.remove(s.m); g.st.splice(i, 1); g.ruh = .01; } continue; }
        s.v.y -= 9.8 * dt; p.addScaledVector(s.v, dt); ziel = Math.max(ziel, Math.min(p.x + 2, 22));
        if (p.y <= .05 && s.v.y < 0) { const r = -s.v.y / s.v.x; if (r < .55 && s.v.x > 3) { s.v.y = -s.v.y * .62 + .3; s.v.x *= .84; s.n++; p.y = .05; this.ring(g, p.x, p.z); Snd.blub(); } else { s.sinkt = .01; this.ring(g, p.x, p.z, 1); Snd.wasser(); if (s.n > 2) g.froh = g.t + 1.5; Spiel.wort(s.n ? `${s.n}-mal gehüpft!` : eins(['Plumps!', 'Blubb!']), p); } } }
      if (g.ruh) { g.ruh += dt; if (g.ruh < 1.4) ziel = g.kx; }
      g.kx = weich(g.kx, g.st.length ? ziel : (g.ruh && g.ruh < 1.4 ? g.kx : .2), dt * 1.6);
      for (let i = g.ringe.length - 1; i >= 0; i--) { const r = g.ringe[i]; r.a += dt; r.m.scale.setScalar(1 + r.a * 3 * r.s); r.m.material.opacity = Math.max(0, .8 - r.a * .55); if (r.a > 1.5) { g.root.remove(r.m); r.m.geometry.dispose(); g.ringe.splice(i, 1); } }
    },
  });

  // =====================================================================
  // 6. Blütengarten: langsam übers Beet streichen lässt Blumen wachsen. Hektisch wächst nichts.
  wl('garten', {
    tipp: () => 'Streich ganz langsam übers Beet. Sanfte Bewegungen lassen die Blumen wachsen.',
    blick: () => ({ von: [0, 1.15, .8], auf: [0, 0, -.1], w: 5.8, h: 7.2, oben: .15, unten: .05 }),
    start(g) {
      Spiel.garten(g.root); const q = new T.Group(); bx(q, M('#7a4c28', { art: 'holz' }), [5.6, .4, 7.4], [0, .18, 0], undefined, .08); bx(q, M('#5a3a22', { roughness: 1 }), [5.2, .1, 7], [0, .36, 0], undefined, .04); for (let i = 0; i < 40; i++) sp(q, '#4a2f1c', zuf(.05, .1), [zuf(-2.4, 2.4), .4, zuf(-3.2, 3.2)], [1, .4, 1]);
      g.root.add(bake(q)); g.bl = []; let n = 0;
      for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) { const f = B.blume(BLUMEN[n++ % BLUMEN.length]); f.position.set(-2 + c + (r % 2) * .2 + zuf(-.12, .12), .4, -2.75 + r * 1.1 + zuf(-.1, .1)); f.rotation.y = zuf(-.4, .4); const k = sp(g.root, '#6dbb4f', .07, [f.position.x, .45, f.position.z], [1, 1.3, 1]); g.root.add(f); f.scale.setScalar(.001); g.bl.push({ f, knospe: k, k: 0, ph: zuf(0, 6) }); }
      g.funk = []; g.falter = []; g.alle = 0;
    },
    step(g, dt) {
      if (g.unten && g.fp) { const P = Spiel.ebene(g.fp, .4); if (P) { if (g.v < 420) { for (const b of g.bl) { const d = Math.hypot(b.f.position.x - P.x, b.f.position.z - P.z); if (d < 1.15 && b.k < 1) { b.k = Math.min(1, b.k + dt * 1.2 * (1.15 - d)); if (Math.random() < dt * 6) this.funke(g, b.f.position); } } } else tippEinmal(g, 'schnell', 'Langsamer. Ganz sanft, dann wachsen sie.'); } }
      let sum = 0; for (const b of g.bl) { sum += b.k; const e = b.k * b.k * (3 - 2 * b.k); b.f.scale.set(Math.max(.001, .4 + e * .6), Math.max(.001, e), Math.max(.001, .4 + e * .6)); b.f.userData.kopf.scale.setScalar(Math.max(.001, klemm((b.k - .45) / .55, 0, 1))); b.knospe.visible = b.k < .3; b.f.rotation.z = Math.sin(g.t * 1.3 + b.ph) * .05; }
      const anteil = sum / g.bl.length; Spiel.stand(anteil, ''); if (anteil > .99 && !g.alle) { g.alle = 1; Snd.gut(6); Spiel.wort('Alles blüht!', v3(0, 1.5, 0), 'lang'); }
      if (anteil > .25 * (g.falter.length + 1) && g.falter.length < 3) { const f = new T.Group(), c = ['#ffb02e', '#6ec6ff', '#ff7aa8'][g.falter.length]; for (const s of [-1, 1]) { const w = new T.Mesh(new T.CircleGeometry(.2, 14), new T.MeshStandardMaterial({ color: K.col(c), side: T.DoubleSide, roughness: .6 })); w.rotation.x = -PI / 2; w.position.x = s * .19; w.scale.y = .8; const h = new T.Group(); h.add(w); h.userData.s = s; f.add(h); } cp(f, '#3a2a20', [.025, .16], [0, 0, 0], [PI / 2, 0, 0]); g.root.add(f); g.falter.push({ f, ph: zuf(0, 6) }); }
      for (const b of g.falter) { b.ph += dt; const t = b.ph * .35; b.f.position.set(Math.sin(t * 1.7) * 2.2, 1.1 + Math.sin(t * 3.1) * .3, Math.sin(t * 1.1 + 1) * 2.8); b.f.rotation.y = -t * 1.3; b.f.children.forEach(h => { if (h.userData.s) h.rotation.z = h.userData.s * (.3 + Math.sin(b.ph * 16) * .7); }); }
      for (let i = g.funk.length - 1; i >= 0; i--) { const f = g.funk[i]; f.a += dt; f.m.position.y += dt * .7; f.m.material.opacity = Math.max(0, 1 - f.a); if (f.a > 1) { g.root.remove(f.m); g.funk.splice(i, 1); } }
    },
    funke(g, p) { const m = glow('#fff3a0', .35); m.position.set(p.x + zuf(-.2, .2), .9, p.z + zuf(-.2, .2)); g.root.add(m); g.funk.push({ m, a: 0 }); },
  });

  // =====================================================================
  // 7. Lagerfeuer: langsame Kreise ums Feuer machen es gemütlich. Schnelle Kreise ändern nichts.
  wl('feuer', {
    tipp: () => 'Mal mit dem Finger langsame Kreise um das Feuer. So wird es ein gemütliches Lagerfeuer.',
    blick: () => ({ von: [0, .3, 1], auf: [0, 1.25, 0], w: 4.8, h: 5.4, oben: .15, unten: .06 }),
    start(g) {
      himmel('#1f2a60', '#e89a6a', 0x4a3a52); licht(.38); Spiel.sc.fog.near = 10; Spiel.sc.fog.far = 60; const q = new T.Group(); Spiel.rasen(q, '#3f6a30'); B.feuerholz(q);
      for (const s of [-1, 1]) { linie(q, M('#7a4c28', { art: 'holz' }), .22, [s * 2.3, .25, -1.2], [s * 2.3, .25, 1.2]); }
      for (const [x, z, s] of [[-4.5, -6, 1.6], [3.8, -7, 1.9], [-1, -9.5, 2], [6.5, -5, 1.6], [-7, -4, 1.7], [1.5, -12, 2.1], [-5, -11, 2]]) K.fir(q, x, z, s * .75); bx(q, M('#e9dcc0', { roughness: .9, art: 'stoff' }), [.1, 1.4, 1.6], [3.6, .6, -3.6], [0, -.5, .6], .03); bx(q, M('#e07a3a', { roughness: .9, art: 'stoff' }), [.1, 1.4, 1.6], [4.6, .6, -3.1], [0, -.5, -.6], .03); g.root.add(bake(q));
      g.f = new T.Group(); g.f.position.y = .15; g.fl = []; for (let i = 0; i < 9; i++) { const innen = i > 5, m = B.flamme(innen ? '#ffd66b' : i % 2 ? '#ff8a1c' : '#ff4a12', innen ? .7 : .8); const a = i * 2.4, r = innen ? .08 : .22; m.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); g.f.add(m); g.fl.push({ m, ph: zuf(0, 6), innen, h: innen ? .8 : zuf(1, 1.4) }); } g.root.add(g.f);
      g.schein = glow('#ff8a2a', 4.5, .8); g.schein.position.set(0, 1, 0); g.root.add(g.schein); g.pl = new T.PointLight(K.col('#ff9a40'), 2.5, 12, 1.6); g.pl.position.set(0, 1.4, 0); g.root.add(g.pl);
      g.kreis = new T.Mesh(new T.TorusGeometry(1.9, .03, 6, 80), hell('#ffe7a8', .6)); g.kreis.rotation.x = -PI / 2; g.kreis.position.y = .05; g.root.add(g.kreis);
      g.fu = []; g.ruhe = 0; g.wa = null; g.gem = 0;
    },
    down(g) { g.wa = null; },
    move(g, p) { const c = Spiel.ort(v3(0, .8, 0)), dx = p.x - c[0], dy = p.y - c[1], w = Math.atan2(dy, dx); if (g.wa !== null && Math.hypot(dx, dy) > 25) { let d = w - g.wa; if (d > PI) d -= PI2; if (d < -PI) d += PI2; if (g.v < 650) g.ruhe = Math.min(1, g.ruhe + Math.abs(d) / PI2 * .17); else tippEinmal(g, 'schnell', 'Noch langsamer kreisen. Ganz gemütlich.'); } g.wa = w; },
    step(g, dt) {
      const w = 1 - g.ruhe, t = g.t; Spiel.stand(g.ruhe, '');
      for (const f of g.fl) { const fl = Math.sin(t * (4 + w * 9) + f.ph) * (.08 + w * .25) + Math.sin(t * (7 + w * 13) + f.ph * 2) * (.05 + w * .12); f.m.scale.set(.85 + w * .5, f.h * (.9 + w * 1.5) * (1 + fl), .85 + w * .5); f.m.rotation.z = Math.sin(t * 3 + f.ph) * (.05 + w * .2); f.m.children[0].material.color.lerpColors(K.col(f.innen ? '#ffb43a' : '#ff8424'), K.col(f.innen ? '#ffc04a' : '#ff3a12'), w); }
      g.pl.intensity = (1.6 + w * 1.6) * (1 + Math.sin(t * 13) * .08 * (1 + w * 2)); g.schein.scale.setScalar(3.2 + w * 2.5 + Math.sin(t * 9) * .2); g.kreis.material.opacity = .15 + w * .4 + Math.sin(t * 2) * .08;
      if (Math.random() < dt * (3 + w * 30)) { const m = glow(w > .4 ? '#ff7a2a' : '#ffcf6a', .18); m.position.set(zuf(-.3, .3), .8, zuf(-.3, .3)); g.root.add(m); g.fu.push({ m, v: v3(zuf(-.4, .4) * (1 + w * 2), zuf(1, 2) * (1 + w), zuf(-.4, .4)), a: 0 }); }
      for (let i = g.fu.length - 1; i >= 0; i--) { const f = g.fu[i]; f.a += dt; f.m.position.addScaledVector(f.v, dt); f.m.material.opacity = Math.max(0, 1 - f.a / 1.6); if (f.a > 1.6) { g.root.remove(f.m); g.fu.splice(i, 1); } }
      if (g.ruhe >= 1 && !g.gem) { g.gem = 1; Snd.gut(3); Spiel.wort('Gemütlich!', v3(0, 2.4, 0), 'lang'); Spiel.tipp('Jetzt knistert es gemütlich. Du kannst einfach zuschauen.', 5000); const q = new T.Group(); for (const s of [-1, 1]) { linie(q, '#c99b5f', .02, [s * 1.6, .55, 1.1], [s * .55, 1.05, .35]); cy(q, '#fff4e2', [.09, .09, .14, 12], [s * .5, 1.08, .32], [0, 0, PI / 2]); } g.root.add(q); }
    },
  });

  // =====================================================================
  // 8. Stiller See: langsam übers Wasser streichen macht die Wellen glatt. Dann erscheint die Spiegelung.
  function seeHinten(q, s = 1) { const um = (x, z) => { const u = new T.Group(); u.position.set(x, 0, z); if (s < 0) u.rotation.z = PI; q.add(u); return u; }; for (const [x, h, c] of [[-7, 5, '#7d8fb0'], [-2, 7, '#6f84a8'], [4, 6, '#8496b8'], [9, 4.5, '#7d8fb0']]) { const u = um(x, -18); K.put(u, new T.ConeGeometry(h * .9, h, 7), M(c, { roughness: .9, flatShading: true }), [0, h / 2, 0]); K.put(u, new T.ConeGeometry(h * .27, h * .3, 7), M('#f6f8fc', { roughness: .8, flatShading: true }), [0, h * .85, .05]); } bx(q, M('#6fa848', { roughness: 1, art: 'gras' }), [50, .4, 4], [0, .1 * s, -14.5], undefined, .2); const z2 = (i, k) => Math.sin(i * 12.9898 + k * 78.233) * .5 + .5; for (let i = 0; i < 18; i++) K.fir(um(-12 + i * 1.4 + z2(i, 1) * .8 - .4, -14 + z2(i, 2) * 1.8 - 1), 0, 0, 1 + z2(i, 3) * .6); }
  wl('see', {
    tipp: () => 'Streich ganz langsam über das Wasser. Mit jeder ruhigen Bewegung wird der See stiller.',
    blick: () => ({ von: [0, .3, 1], auf: [0, 1.4, -6], w: 8.6, h: 7.6, oben: .14, unten: .04 }),
    start(g) {
      himmel('#5aa4e6', '#f2e6d0', 0xd6e2ee); const q = new T.Group(); seeHinten(q); g.root.add(bake(q)); const sonne = sp(g.root, hell('#fff1c0'), 1.1, [3, 6.5, -20]); const sg = glow('#ffe3a0', 5, .7); sg.position.copy(sonne.position); g.root.add(sg);
      const sp2 = new T.Group(); seeHinten(sp2, -1); g.root.add(bake(sp2)); const sm = sp(g.root, hell('#fff1c0'), 1.1, [3, -6.5, -20]);
      const vorn = new T.Group(); bx(vorn, M('#8cc04f', { roughness: 1, art: 'gras' }), [30, .5, 4], [0, 0, 3.6], undefined, .2); for (let i = 0; i < 20; i++) { const x = -5 + i * .5 + zuf(-.2, .2); for (let k = 0; k < 3; k++) cy(vorn, '#5d8a3a', [.02, .03, zuf(.5, 1), 5], [x + k * .07, .5, 1.75 + zuf(0, .3)], [zuf(-.25, .25), 0, zuf(-.25, .25)]); } g.root.add(bake(vorn));
      const geo = new T.PlaneGeometry(40, 15.4, 70, 32); g.wm = new T.MeshStandardMaterial({ color: K.col('#2f7fb8'), roughness: .35, metalness: .3, transparent: true, opacity: .96 }); g.wa = new T.Mesh(geo, g.wm); g.wa.rotation.x = -PI / 2; g.wa.position.set(0, 0, -6.4); g.root.add(g.wa); g.p0 = geo.attributes.position.array.slice();
      g.ruhe = 0; g.glanz = []; g.ente = null; g.sonne = sm;
    },
    move(g, p, alt) { if (g.v < 700) { g.ruhe = Math.min(1, g.ruhe + Math.hypot(p.x - alt.x, p.y - alt.y) * .00042); const P = Spiel.ebene(p, 0); if (P && Math.random() < .5) { const m = glow('#ffffff', .5, .8); m.position.copy(P).add(v3(0, .05, 0)); g.root.add(m); g.glanz.push({ m, a: 0 }); } } else tippEinmal(g, 'schnell', 'Langsamer streichen. Ganz sanft, wie eine Feder.'); },
    step(g, dt) {
      const A = .04 + (1 - g.ruhe) * .38, t = g.t, pos = g.wa.geometry.attributes.position, a = pos.array, p0 = g.p0; Spiel.stand(g.ruhe, '');
      for (let i = 0; i < a.length; i += 3) { const x = p0[i], y = p0[i + 1]; a[i + 2] = A * (Math.sin(x * 1.3 + t * 2.1) * .5 + Math.sin(y * 1.7 - t * 1.6) * .35 + Math.sin((x + y) * 2.6 + t * 3.1) * .2 * (1 - g.ruhe)); } pos.needsUpdate = true; g.wa.geometry.computeVertexNormals();
      g.wm.opacity = .96 - g.ruhe * .5; g.wm.roughness = .35 - g.ruhe * .3; g.wm.color.lerpColors(K.col('#2a6d9e'), K.col('#4a8fc0'), g.ruhe);
      for (let i = g.glanz.length - 1; i >= 0; i--) { const s = g.glanz[i]; s.a += dt; s.m.material.opacity = Math.max(0, .8 - s.a); if (s.a > .8) { g.root.remove(s.m); g.glanz.splice(i, 1); } }
      if (g.ruhe > .9 && !g.ente) { const e = new T.Group(); sp(e, '#ffffff', .4, [0, .2, 0], [1.4, .7, .9]); sp(e, '#ffffff', .2, [.45, .55, 0]); cp(e, '#ffffff', [.08, .35], [.38, .35, 0], [0, 0, -.3]); cy(e, '#ff9a2e', [.02, .07, .2, 8], [.7, .55, 0], [0, 0, -PI / 2]); for (const z of [-.07, .07]) sp(e, '#1a1210', .03, [.55, .6, z]); g.root.add(e); g.ente = e; e.position.set(-8, 0, -6); g.eph = 0; Spiel.wort('Spiegelglatt!', v3(0, 2, -5), 'lang'); Snd.gut(4); }
      if (g.ente) { g.eph += dt; g.ente.position.x = -8 + g.eph * .5; g.ente.position.y = Math.sin(g.eph * 2) * .02; if (g.ente.position.x > 9) g.eph = 0; }
    },
  });

  // =====================================================================
  // 9. Mandala: Farbe wählen, Feld antippen. Alle gleichen Felder im Kreis färben sich mit (symmetrisch).
  function mandala(farbe) {
    const q = new T.Group(), felder = [], mat = c => new T.MeshStandardMaterial({ color: K.col(c), roughness: .85 });
    const papier = new T.Mesh(new T.CircleGeometry(2.62, 96), mat('#2c3357')); papier.rotation.x = -PI / 2; q.add(papier);
    const feld = (geo, gr, y) => { const m = new T.Mesh(geo, mat(farbe ? farbe(gr) : '#fbfaf6')); m.rotation.x = -PI / 2; m.position.y = y; m.userData.gr = gr; q.add(m); felder.push(m); return m; };
    const kreisfeld = (r0, r1, n, key, off = 0) => { const sp2 = .022; for (let i = 0; i < n; i++) { const a0 = i / n * PI2 + off; feld(new T.RingGeometry(r0 + sp2, r1 - sp2, Math.max(6, Math.round(48 / n)), 1, a0 + sp2 / r1 * 1.4, PI2 / n - sp2 / r1 * 2.8), key + (n > 1 ? i % 2 : 0), .012); } };
    const tinte = mat('#2c3357'), rand = (geo, y) => { const m = new T.Mesh(geo, tinte); m.rotation.x = -PI / 2; m.position.y = y; q.add(m); return m; };
    const form = (r0, r1, w, a) => { const s = new T.Shape(); s.moveTo(r0, 0); s.quadraticCurveTo((r0 + r1) / 2, w, r1, 0); s.quadraticCurveTo((r0 + r1) / 2, -w, r0, 0); const g = new T.ShapeGeometry(s, 10); g.rotateZ(a); return g; };
    const blatt = (r0, r1, w, n, key, off = 0) => { for (let i = 0; i < n; i++) { const a = i / n * PI2 + off; rand(form(r0 - .035, r1 + .035, w + .05, a), .03); feld(form(r0, r1, w, a), key + (i % 2), .05); } };
    feld(new T.CircleGeometry(.34, 40), 'm', .012); kreisfeld(.36, 1.2, 8, 'a', PI / 8); blatt(.42, 1.16, .34, 8, 'b'); kreisfeld(1.22, 1.9, 16, 'c'); blatt(1.25, 1.87, .17, 16, 'd', PI / 16); kreisfeld(1.92, 2.58, 12, 'e', PI / 12);
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI2 + PI / 12; const c = feld(new T.CircleGeometry(.15, 24), 'f' + (i % 2), .05); c.position.set(Math.cos(a) * 2.25, .05, -Math.sin(a) * 2.25); rand(new T.CircleGeometry(.185, 24), .03).position.set(c.position.x, .03, c.position.z); }
    q.userData.felder = felder; return q;
  }
  wl('mandala', {
    schatten: 4, tipp: () => 'Wähl unten eine Farbe und tipp ein Feld an. Alle gleichen Felder im Kreis färben sich mit.',
    blick: () => ({ von: [0, 1, .2], auf: [0, 0, 0], w: 5.6, h: 5.6, oben: .17, unten: .2 }),
    gui: () => `<div class="wl-farben">${MFARBEN.map((c, i) => `<button class="${i ? '' : 'an'}" style="--f:${c}" data-g="f${i}" aria-label="Farbe ${i + 1}"></button>`).join('')}</div><button class="wl-neu" data-g="leer">Neues Bild</button>`,
    start(g) {
      const q = new T.Group(); bx(q, M('#b98a55', { roughness: .7, art: 'holz' }), [9, .4, 9], [0, -.21, 0], undefined, .1); cy(q, M('#fbfaf6', { roughness: .9 }), [2.75, 2.75, .02, 96], [0, -.03, 0]); for (const [x, z, c] of [[-2.9, 2.6, '#ff6f91'], [-2.6, 2.95, '#4fc3f7'], [2.8, 2.7, '#ffe066']]) { cy(q, c, [.06, .06, 1.4, 6], [x, .06, z], [PI / 2, 0, .9]); } g.root.add(bake(q));
      g.m = mandala(); g.root.add(g.m); g.farbe = MFARBEN[0]; g.pop = [];
    },
    knopf(g, x, el) { if (x === 'leer') { for (const m of g.m.userData.felder) m.material.color.copy(K.col('#fbfaf6')); Snd.wisch(); return; } g.farbe = MFARBEN[+x.slice(1)]; Spiel.gui.querySelectorAll('.wl-farben button').forEach(b => b.classList.toggle('an', b === el)); Snd.klack(); },
    down(g, p) { const h = Spiel.triff(p, g.m.userData.felder); if (!h) return; const gr = h.object.userData.gr; let n = 0; for (const m of g.m.userData.felder) if (m.userData.gr === gr) { m.material.color.copy(K.col(g.farbe)); g.pop.push({ m, a: 0 }); n++; } glocke(TONE[(gr.charCodeAt(0) + n) % TONE.length][0] * 2, .08); },
    step(g, dt) { for (let i = g.pop.length - 1; i >= 0; i--) { const p = g.pop[i]; p.a += dt * 3; p.m.position.y = (p.m.userData.y0 ??= p.m.position.y) + Math.sin(Math.min(1, p.a) * PI) * .05; if (p.a >= 1) g.pop.splice(i, 1); } },
  });

  // =====================================================================
  // 10. Klangstäbe: antippen oder drüberwischen. Pentatonik, jeder Ton passt.
  wl('musik', {
    tipp: () => 'Tipp die Klangstäbe an oder wisch sanft darüber. Alle Töne passen zusammen.',
    blick: () => ({ von: [0, .1, 1], auf: [0, 2.6, 0], w: 6.2, h: 5.4, oben: .16, unten: .14 }),
    gui: () => '<button class="wl-wind" data-g="wind">Wind an</button>',
    start(g) {
      himmel('#4d5fa8', '#f6c9a0', 0xc0a8b8); licht(.8); Spiel.garten(g.root); g.rohre = []; const w = B.windspiel(g.rohre); g.root.add(w); g.noten = []; g.wind = 0; g.wt = 0; g.zl = null;
      for (let i = 0; i < 14; i++) { const m = glow(['#fff3a0', '#bfe8ff', '#ffd0f0'][i % 3], .25, .9); m.position.set(zuf(-6, 6), zuf(1, 6), zuf(-6, -2)); m.userData.ph = zuf(0, 6); g.root.add(m); g.noten.push({ m, a: -1 }); }
    },
    spiel(g, i, v = .22) { const r = g.rohre[i]; if (!r) return; glocke(TONE[i][0], v); r.wv += .9; r.glanz = 1; const m = glow(TONE[i][1], .5); m.position.set(r.x, 4.08 - .32 - r.l, .2); g.root.add(m); g.noten.push({ m, a: 0, v: v3(zuf(-.2, .2), .8, .1) }); },
    treffer(g, p) { const h = Spiel.triff(p, g.rohre.map(r => r.m)); return h ? g.rohre.findIndex(r => r.m === h.object) : -1; },
    down(g, p) { const i = this.treffer(g, p); g.zl = i; if (i >= 0) this.spiel(g, i); },
    move(g, p) { const i = this.treffer(g, p); if (i >= 0 && i !== g.zl) this.spiel(g, i, .16); g.zl = i; },
    knopf(g, x, el) { if (x === 'wind') { g.wind = !g.wind; el.textContent = g.wind ? 'Wind aus' : 'Wind an'; el.classList.toggle('an', g.wind); } },
    step(g, dt) {
      if (g.wind) { g.wt -= dt; if (g.wt < 0) { g.wt = zuf(.6, 1.6); this.spiel(g, Math.floor(Math.random() * 8), .12); } }
      for (const r of g.rohre) { r.wv += (-r.w * 6 - r.wv * .9) * dt; r.w += r.wv * dt; r.g.rotation.z = r.w * .12 + (g.wind ? Math.sin(g.t * 1.5 + r.x) * .03 : 0); r.glanz = Math.max(0, r.glanz - dt * .8); r.m.material.emissive ||= new T.Color(); r.m.material.emissive.copy(K.col(TONE[g.rohre.indexOf(r)][1])).multiplyScalar(r.glanz * .5); }
      for (let i = g.noten.length - 1; i >= 0; i--) { const n = g.noten[i]; if (n.a < 0) { n.m.position.y += Math.sin(g.t + n.m.userData.ph) * .003; n.m.material.opacity = .5 + Math.sin(g.t * 2 + n.m.userData.ph) * .4; continue; } n.a += dt; n.m.position.addScaledVector(n.v, dt); n.m.material.opacity = Math.max(0, 1 - n.a / 2.2); if (n.a > 2.2) { g.root.remove(n.m); g.noten.splice(i, 1); } }
    },
  });

  // =====================================================================
  // 11. Leuchtstern: langsame Bewegungen laden ihn auf. Volle Sterne wandern an den Himmel und bleiben dort.
  wl('stern', {
    tipp: () => 'Beweg den Finger ganz langsam über den Bildschirm. Dann fängt dein Stern an zu leuchten.',
    blick: () => ({ von: [0, .08, 1], auf: [0, 3, 0], w: 5.4, h: 6.6, oben: .16, unten: .06 }),
    start(g) {
      himmel('#070d2e', '#2c3a7a', 0x141c44); licht(.25); Spiel.sc.fog.near = 8; Spiel.sc.fog.far = 34; const q = new T.Group(); for (const [x, z, r, c] of [[-6, -8, 7, '#1d2a4a'], [5, -10, 8, '#18233f'], [0, 2, 6, '#22325a']]) sp(q, M(c, { roughness: 1 }), r, [x, -r * .82, z], [1.4, 1, 1]); for (let i = 0; i < 8; i++) K.fir(q, -5 + i * 1.5 + zuf(-.4, .4), -3 - zuf(0, 2), zuf(.8, 1.3)); g.root.add(bake(q));
      const n = 600, a = []; for (let i = 0; i < n; i++) { const t = zuf(0, PI2), h = zuf(.05, 1); a.push(Math.cos(t) * 40 * (1 - h * .5), 4 + h * 30, -30 + Math.sin(t) * 8); } g.himmelS = new T.Points(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(a, 3)), new T.PointsMaterial({ color: 0xffffff, size: .18, transparent: true, opacity: .35, fog: false })); g.root.add(g.himmelS);
      g.alt = []; const d = daten(), m0 = Math.min(d.sterne || 0, 24); for (let i = 0; i < m0; i++) g.alt.push(this.himmelStern(g, i, true));
      this.neu(g); g.funk = [];
    },
    platz(i) { const a = i * 2.39996, r = 1.4 + (i % 6) * .55; return v3(Math.cos(a) * r * 1.2, 5.9 + Math.sin(a) * r * .35 + (i % 3) * .25, -3); },
    himmelStern(g, i, fest) { const s = B.stern(); s.scale.setScalar(.2); s.position.copy(this.platz(i)); const gl2 = glow('#ffe9a0', 1.4, .7); s.add(gl2); s.children[0].material.emissiveIntensity = 2.2; if (fest) g.root.add(s); return s; },
    neu(g) { const s = B.stern(); s.position.set(0, 2.8, 0); s.scale.setScalar(.01); g.root.add(s); g.s = s; g.mat = s.children[0].material; g.halo = glow('#ffc93a', 3, 0); s.add(g.halo); g.strahl = []; for (let i = 0; i < 6; i++) { const m = glow('#fff0b0', 1, 0); m.material.rotation = i * PI / 6; s.add(m); g.strahl.push(m); } g.k = 0; g.auf = 0; g.ein = 0; if (!g.pl) { g.pl = new T.PointLight(K.col('#ffd27a'), 0, 14, 1.5); g.pl.position.set(0, 3, 2); g.root.add(g.pl); } },
    move(g, p, alt) { if (g.auf) return; if (g.v < 380) { g.k = Math.min(1, g.k + Math.min(40, Math.hypot(p.x - alt.x, p.y - alt.y)) * .0008); const P = Spiel.wand(p, .5); if (P && Math.random() < .35) { const m = glow('#fff1b0', .3); m.position.copy(P); g.root.add(m); g.funk.push({ m, a: 0, v: v3(zuf(-.2, .2), zuf(.1, .4), 0) }); } } else tippEinmal(g, 'schnell', 'Langsamer. Sterne mögen es ruhig.'); },
    step(g, dt) {
      const k = g.k; g.ein = Math.min(1, g.ein + dt * 1.5); Spiel.stand(k, '');
      if (!g.auf) { const s = g.ein * (.75 + k * .35) * (1 + Math.sin(g.t * 2) * .02 * k); g.s.scale.setScalar(Math.max(.01, s)); g.s.rotation.y = Math.sin(g.t * .6) * .35; g.mat.emissiveIntensity = .1 + k * 1.5; g.mat.color.lerpColors(K.col('#7d84ad'), K.col('#ffd23a'), k); g.halo.material.opacity = k * .9; g.halo.scale.setScalar(2 + k * 3 + Math.sin(g.t * 3) * .2 * k); g.himmelS.material.opacity = .3 + k * .5; g.pl.intensity = k * 2.2; g.strahl.forEach((m, i) => { m.material.opacity = k * k * .7; m.scale.set(.28, (2.2 + k * 2.6) * (1 + Math.sin(g.t * 2 + i) * .12), 1); m.material.rotation = i * PI / 6 + g.t * .15; });
        if (k >= 1) { g.auf = 1; g.von = g.s.position.clone(); g.nach = this.platz(g.alt.length); g.at = 0; const d = daten(); d.sterne = (d.sterne || 0) + 1; speichern(); Snd.gut(7); Spiel.wort(eins(['Dein Stern leuchtet!', 'Wunderschön hell!', 'Er strahlt!']), g.s.position, 'lang'); } }
      else { g.at += dt * .5; const e = Math.min(1, g.at), f = e * e * (3 - 2 * e); g.s.position.lerpVectors(g.von, g.nach, f); g.s.scale.setScalar(1.1 * (1 - f) + .2 * f); g.halo.scale.setScalar(5 * (1 - f) + 1.4 * f); g.mat.emissiveIntensity = 1.6; g.strahl.forEach(m => { m.material.opacity *= 1 - dt * 2; }); g.pl.intensity = 2.2 * (1 - f); if (e >= 1) { g.strahl.forEach(m => g.s.remove(m)); g.alt.push(g.s); this.neu(g); } }
      for (let i = g.funk.length - 1; i >= 0; i--) { const f = g.funk[i]; f.a += dt; f.m.position.addScaledVector(f.v, dt); f.m.material.opacity = Math.max(0, 1 - f.a); if (f.a > 1) { g.root.remove(f.m); g.funk.splice(i, 1); } }
      g.alt.forEach((s, i) => { s.rotation.y = Math.sin(g.t * .5 + i) * .4; });
    },
  });

  // =====================================================================
  // 12. Wolkenhimmel: Wolken greifen und schieben. Wischen in den leeren Himmel macht Wind.
  wl('wolken', {
    tipp: () => 'Schieb die Wolken mit dem Finger über den Himmel. Ganz wie du magst.',
    blick: () => ({ von: [0, .06, 1], auf: [0, 3.6, 0], w: 9, h: 9.6, oben: .14, unten: .03 }),
    start(g) {
      himmel('#3f8fdb', '#cfeaff'); const q = new T.Group(); Spiel.rasen(q); for (const [x, z, r] of [[-7, -16, 7], [6, -18, 9], [0, -24, 10], [-14, -22, 9], [14, -20, 8]]) sp(q, M('#7cb84a', { roughness: 1, art: 'gras' }), r, [x, -r * .75, z], [1.6, 1, 1]); for (let i = 0; i < 10; i++) K.tree(q, -10 + i * 2.2 + zuf(-.5, .5), -6 - zuf(0, 4), zuf(1.1, 1.6)); K.busch(q, -3, -2, 1, '#ffd84a'); K.busch(q, 3.4, -2.5, 1.1, '#ef7a9a'); g.root.add(bake(q));
      const so = sp(g.root, hell('#fff4c4'), .8, [2.4, 7.2, -6]); g.sg = glow('#ffe7a0', 5, .8); g.sg.position.copy(so.position); g.root.add(g.sg); g.sonne = so;
      g.wo = []; for (const [x, y, s] of [[-3, 6.6, .85], [2.6, 7.4, 1.05], [-.4, 4.9, .75], [3.6, 3.6, .65], [-3.6, 3.1, .7], [.6, 2.4, .55]]) { const w = B.wolke(s); w.position.set(x, y, -1); w.traverse(m => { if (m.isMesh) m.userData.w = w; }); g.root.add(w); g.wo.push({ w, v: v3(0, 0, 0), s }); }
      g.gr = null;
    },
    down(g, p) { const h = Spiel.triff(p, g.wo.map(o => o.w)); g.gr = null; if (h) { let o = h.object; while (o && !g.wo.some(x => x.w === o)) o = o.parent; const w = g.wo.find(x => x.w === o); if (w) { const P = Spiel.wand(p, -1); g.gr = { w, d: w.w.position.clone().sub(P) }; w.v.set(0, 0, 0); Snd.wisch(); } } },
    move(g, p, alt) { if (g.gr) { const P = Spiel.wand(p, -1), n = P.add(g.gr.d); const o = g.gr.w; o.v.copy(n).sub(o.w.position).divideScalar(1 / 60); o.v.clampLength(0, 12); o.w.position.set(n.x, klemm(n.y, 1.8, 9), -1); } else if (g.v > 300) { const dx = (p.x - alt.x) * .02; for (const o of g.wo) o.v.x += dx * .5; } },
    up(g) { g.gr = null; },
    step(g, dt) {
      let deckt = 0; for (const o of g.wo) { if (!g.gr || g.gr.w !== o) { o.v.multiplyScalar(Math.pow(.35, dt)); o.w.position.x += (o.v.x + .12) * dt; o.w.position.y = klemm(o.w.position.y + o.v.y * dt, 1.8, 9); } if (o.w.position.x > 9) o.w.position.x = -9; if (o.w.position.x < -9) o.w.position.x = 9; o.w.position.z = -1 + Math.sin(g.t * .3 + o.s * 9) * .05; const d = Math.hypot(o.w.position.x - g.sonne.position.x, o.w.position.y - g.sonne.position.y); if (d < 1.8 * o.s + .5) deckt = 1; }
      g.sg.material.opacity = weich(g.sg.material.opacity, deckt ? .35 : .95, dt * 2); g.sg.scale.setScalar(4 + g.sg.material.opacity * 2.5 + Math.sin(g.t) * .2);
    },
  });

  // ---------- Vorschaubilder ----------
  const BILD = {
    blasen: () => { const q = new T.Group(); const s = B.station(); s.scale.setScalar(.7); q.add(s); for (const [x, y, r] of [[.9, 2.6, .45], [-.7, 2.9, .3], [.3, 3.3, .25]]) { const m = new T.Mesh(new T.SphereGeometry(r, 24, 18), blasMat()); m.position.set(x, y, .2); q.add(m); } return q; },
    schnee: () => { const q = B.ziel(.8, 1.3); q.rotation.y = -.4; for (const [x, y] of [[.2, .1], [-.3, -.25]]) sp(q, '#ffffff', .2, [x, y, .08], [1.2, 1.2, .3]); sp(q, M('#ffffff', { roughness: .9 }), .24, [-.9, -1.1, .8]); return q; },
    box: () => { const q = new T.Group(), s = B.sack(); s.position.y = 1.6; s.rotation.z = .12; q.add(s); return q; },
    ballon: () => { const q = new T.Group(); [['#ff5f7e', -.35, 0], ['#4fc3f7', .4, .25], ['#ffb02e', 0, .7]].forEach(([c, x, y]) => { const b = B.ballon(c); b.position.set(x, y + .9, 0); q.add(b); linie(q, '#e9e2d4', .012, [x, y + .25, 0], [0, -.4, .2]); }); return q; },
    steine: () => { const q = new T.Group(); cy(q, M('#3d8fc8', { roughness: .15, metalness: .2 }), [1.3, 1.3, .06, 40], [0, 0, 0]); for (const [r, x] of [[.25, -.5], [.4, .1], [.55, .8]]) to(q, hell('#ffffff', .85), [r * .7, .025], [x * .9, .05, 0], [PI / 2, 0, 0], [1, 1, 1]); const s = B.stein(); s.position.set(.9, .45, 0); s.rotation.z = .2; q.add(s); return q; },
    garten: () => { const q = new T.Group(); bx(q, M('#7a4c28', { art: 'holz' }), [1.9, .25, 1.1], [0, .12, 0], undefined, .05); BLUMEN.slice(0, 5).forEach((c, i) => { const f = B.blume(c); f.position.set(-.7 + i * .35, .25, (i % 2) * .25 - .1); q.add(f); }); return q; },
    feuer: () => B.feuer(),
    see: () => { const q = new T.Group(); cy(q, M('#3d8fc8', { roughness: .1, metalness: .3 }), [1.4, 1.4, .06, 48], [0, 0, 0]); cy(q, M('#8cc04f', { art: 'gras' }), [1.6, 1.6, .05, 48], [0, -.03, 0]); K.put(q, new T.ConeGeometry(.6, 1, 7), M('#7d8fb0', { flatShading: true }), [-.3, .5, -1.2]); K.put(q, new T.ConeGeometry(.2, .3, 7), M('#ffffff', { flatShading: true }), [-.3, .86, -1.19]); K.put(q, new T.ConeGeometry(.5, .8, 7), M('#6f84a8', { flatShading: true }), [.5, .4, -1.3]); return q; },
    mandala: () => { const m = mandala(gr => ({ m: '#ffe066', a0: '#4fc3f7', a1: '#7e8cf0', b0: '#ff6f91', b1: '#ffb347', c0: '#7bd389', c1: '#ffe066', d0: '#c792ea', d1: '#ff6f91', e0: '#4fc3f7', e1: '#ffffff', f0: '#ffb347', f1: '#ff6f91' })[gr] || '#ffffff'); m.rotation.x = .9; return m; },
    musik: () => { const q = B.windspiel(); q.scale.setScalar(.5); return q; },
    stern: () => { const q = B.stern(); q.children[0].material.emissiveIntensity = 1.6; return q; },
    wolken: () => { const q = new T.Group(); sp(q, hell('#ffd84a'), .55, [.6, .5, -.5]); const w = B.wolke(.6); w.position.set(-.2, 0, 0); q.add(w); const w2 = B.wolke(.35); w2.position.set(.9, -.6, .3); q.add(w2); return q; },
  };
  const bild = id => World.foto('wl-b-' + id, BILD[id], { px: 320 });
  const hauptbild = () => World.foto('wl-haupt', () => { const q = new T.Group(); const f = B.feuer(); f.scale.setScalar(.8); q.add(f); const b = B.ballon('#ff5f7e'); b.position.set(-1.1, 1.5, -.3); q.add(b); const s = B.stern(); s.scale.setScalar(.5); s.position.set(1, 1.8, -.3); q.add(s); return q; }, { px: 320 });

  // ---------- Das Labor: Auswahl, Lieblinge und „Was dir guttut“ ----------
  function karte(w, d) {
    const an = !!d.lieb[w.id];
    return `<div class="wl-karte ${w.art}"><button class="wl-los" data-wl="los" data-x="${w.id}"><img alt="" src="${bild(w.id)}"><b>${w.name}</b><small>${w.kurz}</small></button><button class="wl-herz ${an ? 'an' : ''}" data-wl="lieb" data-x="${w.id}" aria-pressed="${an}" aria-label="${w.name} als Liebling merken">${SVG.herz}</button></div>`;
  }
  function labor(ansicht = 'alle') {
    eintragen(); const schonDa = !$('modal').hidden && $('blatt').classList.contains('wl-blatt'), d = daten(), alle = WL.map(([id]) => INFO[id]), lieb = alle.filter(w => d.lieb[w.id]), rest = alle.filter(w => !d.lieb[w.id]);
    let h = `<div class="kopf wl-kopf"><h2>Das Wutlabor</h2><button class="x" data-a="zu1" aria-label="Schließen">${SVG.x}</button></div>
      <div class="wl-held"><img alt="" src="${hauptbild()}"><p><b>Wut ist in Ordnung.</b> Hier probierst du aus, was dir guttut: richtig Kraft rauslassen oder ganz ruhig werden. Alles ist erlaubt.</p></div>
      <div class="wahl wl-wahl"><button class="${ansicht === 'alle' ? 'an' : ''}" data-wl="tab" data-x="alle">Alle 12</button><button class="${ansicht === 'gut' ? 'an' : ''}" data-wl="tab" data-x="gut">Was dir guttut</button></div>`;
    if (ansicht === 'alle') {
      if (!schonDa || !kopfJetzt) kopfJetzt = kopfWahl();
      h += tysonSagt(esc(kopfJetzt.text), kopfJetzt.art === 'kraft' ? 'mutig' : 'ruhig');
      if (lieb.length) h += `<h3 class="wl-h">Deine Lieblinge</h3><div class="wl-gitter">${lieb.map(w => karte(w, d)).join('')}</div>`;
      const kr = rest.filter(w => w.art === 'kraft'), ru = rest.filter(w => w.art === 'ruhig');
      if (kr.length) h += `<h3 class="wl-h">Kraft rauslassen</h3><div class="wl-gitter">${kr.map(w => karte(w, d)).join('')}</div>`;
      if (ru.length) h += `<h3 class="wl-h">Ruhig werden</h3><div class="wl-gitter">${ru.map(w => karte(w, d)).join('')}</div>`;
      h += '<p class="leise mitte wl-fuss">Tipp auf das Herz, dann steht eine Aktivität ganz oben.</p>';
    } else {
      const l = alle.map(w => ({ w, e: d.a[w.id] || {} })).filter(x => x.e.gut || x.e.etwas).sort((a, b) => (b.e.gut * 2 + (b.e.etwas || 0)) - (a.e.gut * 2 + (a.e.etwas || 0)) || (b.e.t || 0) - (a.e.t || 0));
      if (!l.length) h += tysonSagt('Probier einfach etwas aus. Danach fragt dich das Labor, ob es dir gutgetan hat. Hier entsteht dann deine eigene Liste.', 'ruhig');
      else h += `<p class="wl-satz">Das hat dir bisher gutgetan. Nur du siehst diese Liste, und sie darf sich jederzeit ändern.</p><div class="wl-liste">${l.map(({ w, e }) => `<button class="wl-zeile" data-wl="los" data-x="${w.id}"><img alt="" src="${bild(w.id)}"><span><b>${w.name}${d.lieb[w.id] ? ' <i class="wl-mini">' + SVG.herz + '</i>' : ''}</b><small>${[e.gut ? `${e.gut}-mal gut` : '', e.etwas ? `${e.etwas}-mal ein bisschen` : ''].filter(Boolean).join(' · ')}</small></span><em>${SVG.play}</em></button>`).join('')}</div>`;
      h += '<p class="leise mitte wl-fuss">Wenn dich etwas sehr lange ärgert oder traurig macht, erzähl es einem Erwachsenen, dem du vertraust.</p>';
    }
    const b = $('blatt'), y = !$('modal').hidden && b.classList.contains('wl-blatt') ? b.scrollTop : 0; blatt(h, 'voll wl-blatt'); b.scrollTop = y; ansichtJetzt = ansicht;
  }
  /* Ansicht nur hier merken, nie als data-wl am #blatt selbst: sonst hielte der Klick-Listener andere Fenster für das Labor. */
  let ansichtJetzt = 'alle', kopfJetzt = null;
  const WL_AKTION = { los: 1, tab: 1, labor: 1, lieb: 1 };
  $('blatt').addEventListener('click', e => {
    /* Nur eigene Knöpfe im Fenster (nie #blatt selbst) und nur bekannte Aktionen; alles andere bleibt unberührt. */
    const bl = e.currentTarget, k = e.target.closest('button[data-wl]'); if (!k || k === bl || !bl.contains(k) || !WL_AKTION[k.dataset.wl]) return;
    if (k.dataset.wl !== 'labor' && !bl.classList.contains('wl-blatt')) return;
    e.preventDefault(); const x = k.dataset.x, w = k.dataset.wl;
    if (w === 'los') { eintragen(); zu(); Spiel.start('wl-' + x); }
    else if (w === 'tab') labor(x);
    else if (w === 'labor') labor();
    else if (w === 'lieb') { const d = daten(); if (d.lieb[x]) delete d.lieb[x]; else { d.lieb[x] = 1; Snd.gut(2); toast(`${INFO[x].name} ist jetzt ein Liebling.`); } speichern(); labor(ansichtJetzt); }
  });

  Herz.neu({ id: 'wutlabor', name: 'Das Wutlabor', kurz: 'Kraft rauslassen oder ruhig werden', fuer: 'paulina', feld: 'gefuehl', dom: true, oeffne() { labor(); }, bild: hauptbild });
  // _vielfalt: nur zum Prüfen (test/vielfalt.js), ändert nichts am Spiel
  return { oeffne: labor, liste: () => WL.map(([id]) => 'wl-' + id), bild, _vielfalt: { FRAGEN, TYP, DANKE, TIPPS, KOPF, ids: WL.map(([id]) => id), frageWahl, dankeWahl, tippWahl, kopfWahl } };
})();
