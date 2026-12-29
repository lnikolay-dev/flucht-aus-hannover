// Klangwerkstatt: rechnet alle kurzen Spieltöne vor (Glöckchen, Tasten, Wasser, Bellen …).
// Reine Rechnung ohne Tongerät: Darum geht es schon vor dem ersten Antippen, und man kann jeden Ton auch in Node prüfen.
// Alle Melodietöne stehen in C-Dur-Pentatonik (C D E G A). So passt jeder Ton zu jedem anderen und zur Hintergrundmusik.
// Gespielt wird in welt3d.js (Snd). Einen Ton neu gestalten: hier im REZEPT.
// Lautstärken: Die Sprache liegt bei etwa -17 LUFS. Erfolg -26, großer Sieg -22, Tippen -39, Hintergrundmusik -30 (jeweils die lautesten 0,4 Sekunden).
const Klang = (() => {
  const SR = 32000, TAU = Math.PI * 2, LEITER = [67, 69, 72, 74, 76, 79, 81, 84, 86, 88, 91]; // G4 A4 C5 D5 E5 G5 A5 C6 D6 E6 G6
  const hz = m => 440 * Math.pow(2, (m - 69) / 12), leer = d => new Float32Array(Math.ceil(d * SR));
  let saat = 1; const zuf = () => { saat = (saat * 16807) % 2147483647; return saat / 2147483647; }, zw = (a, b) => a + zuf() * (b - a); // eigener Zufall: klingt jedes Mal gleich gut
  // ---------- Bausteine ----------
  // Angeschlagener Stab: jeder Teilton [Vielfaches, Stärke, Ausklingzeit]
  const GLOCKE = [[1, 1, .17], [1.003, .35, .22], [2, .3, .1], [3.01, .1, .055], [4.17, .09, .03], [6.8, .035, .012]];
  const HOLZ = [[1, 1, .075], [2, .12, .04], [3.9, .22, .022], [9.2, .05, .006]];
  const MUENZE = [[1, 1, .13], [1.004, .5, .17], [2.76, .42, .09], [5.4, .2, .045], [8.9, .07, .02]];
  const FUNKE = [[1, 1, .1], [2, .16, .05], [3.01, .07, .025]];
  const WARM = [[1, 1, .55], [1.004, .6, .6], [2, .34, .4], [3, .15, .28], [4, .06, .18]];
  function stab(x, t, f, v, teile = GLOCKE, an = .003) {
    const i0 = Math.round(t * SR), na = Math.max(1, Math.round(an * SR));
    for (const [k, a, d] of teile) { const w = TAU * f * k / SR; if (w > 2.7) continue; const c = 2 * Math.cos(w), r = Math.exp(-1 / (d * SR)), n = Math.min(x.length, i0 + Math.ceil(d * SR * 7)); let y1 = 0, y2 = -Math.sin(w), e = a * v; for (let i = i0; i < n; i++) { const j = i - i0, h = j < na ? .5 - .5 * Math.cos(Math.PI * j / na) : 1; x[i] += y1 * e * h; e *= r; const y = c * y1 - y2; y2 = y1; y1 = y; } }
  }
  // Sinus mit frei laufender Tonhöhe f(p) und Lautstärke h(p), p = 0 bis 1
  function lauf(x, t, d, f, h, form = Math.sin) { const i0 = Math.round(t * SR), n = Math.round(d * SR); let ph = 0; for (let j = 0; j < n && i0 + j < x.length; j++) { const p = j / n; ph += TAU * f(p) / SR; x[i0 + j] += form(ph) * h(p); } }
  // Rauschen durch ein bewegliches Filter. art 0 = tief, 1 = Band, 2 = hoch
  function luft(x, t, d, f, q, h, art = 1) { const i0 = Math.round(t * SR), n = Math.round(d * SR), k = 1 / q; let s1 = 0, s2 = 0; for (let j = 0; j < n && i0 + j < x.length; j++) { const p = j / n, g = Math.tan(Math.PI * Math.min(f(p), SR * .42) / SR), o = (zuf() * 2 - 1 - (k + g) * s1 - s2) / (1 + g * (g + k)), b = g * o + s1, l = g * b + s2; s1 = g * o + b; s2 = g * b + l; x[i0 + j] += (art === 1 ? b * Math.sqrt(k) : art ? o : l) * h(p); } }
  // Klangraum eines Mauls oder Bauchs: feste Resonanz
  function formant(x, f, q, v, y) { let l = 0, b = 0; const g = 2 * Math.sin(Math.PI * f / SR); for (let i = 0; i < x.length; i++) { l += g * b; b += g * (x[i] - l - b / q); y[i] += b * v; } }
  const huegel = (a, s = 1) => p => p < a ? Math.pow(Math.sin(Math.PI / 2 * p / a), 2) : Math.pow(Math.cos(Math.PI / 2 * (p - a) / (1 - a)), 2 * s), weg = (a, k) => p => (p < a ? p / a : 1) * Math.exp(-k * p) * (1 - p);
  const gleit = (a, b) => p => a * Math.pow(b / a, p);
  const blase = (x, t, f, v, d = .06) => lauf(x, t, d, gleit(f, f * 1.9), p => v * Math.min(1, p / .08) * Math.exp(-3.4 * p) * (1 - p));
  // Kleiner gemeinsamer Raum in Stereo: vier Echos mit gedämpften Höhen, zwei Verwischer
  function raum(x, v, lang = .72) {
    const aus = [0, 1].map(c => { const y = new Float32Array(x.length), z = c * 13; for (const D of [809, 877, 937, 1009]) { const p = new Float32Array(D + z); let i = 0, t = 0; for (let k = 0; k < x.length; k++) { const o = p[i]; t = o * .62 + t * .38; p[i] = x[k] + t * lang; y[k] += o * .25; if (++i >= p.length) i = 0; } } for (const D of [347, 113]) { const p = new Float32Array(D + z); let i = 0; for (let k = 0; k < x.length; k++) { const o = p[i], e = y[k] + o * .5; p[i] = e; y[k] = o - e * .5; if (++i >= p.length) i = 0; } } return y; });
    for (const y of aus) for (let k = 0; k < x.length; k++) y[k] = x[k] + y[k] * v; return aus;
  }
  // ---------- Die Töne: [Länge, Lautstärke (Spitze), Hall, Bauplan(x, Nummer), Anzahl Varianten] ----------
  const REZEPT = {
    // Erfolg: zwei Glöckchen aufwärts und ein Funkeln darüber. Nummer = Stufe der Leiter, bei Serien klettert es
    gut: [1, .17, .3, (x, n) => { const a = hz(LEITER[n]), b = hz(LEITER[n + 2]), s = 1 - n * .035; stab(x, 0, a, .62 * s); stab(x, .075, b, s); stab(x, .075, a, .22 * s); if (n < 6) stab(x, .15, b * 2, .2, FUNKE); luft(x, 0, .012, () => 2600, 1, weg(.1, 5), 1); }, 9],
    // Großer Sieg: Lauf nach oben, dann ein satter C-Dur-Akkord mit Glitzern
    fanfare: [2.1, .29, .34, x => {
      [67, 72, 76].forEach((m, i) => { const t = i * .085; stab(x, t, hz(m), .7 + i * .06); stab(x, t, hz(m - 12), .3, HOLZ); });
      const t = .3; luft(x, .1, .22, gleit(900, 5200), 1.2, p => .16 * p * p * (1 - Math.pow(p, 12)));
      for (const [m, v] of [[48, .5], [55, .3], [60, .4], [64, .28], [67, .3], [72, .3]]) stab(x, t, hz(m), v * .62, WARM, .012);
      stab(x, t, hz(79), .95); stab(x, t, hz(72), .5); stab(x, t + .012, hz(76), .45); stab(x, t + .13, hz(84), .8);
      lauf(x, t, .16, gleit(150, 62), p => .55 * Math.exp(-5 * p) * (1 - p));
      [84, 88, 91, 93, 96, 91, 96, 100].forEach((m, i) => stab(x, t + .24 + i * .062 + zw(0, .012), hz(m), .17 - i * .011, FUNKE));
    }],
    // Kleine Krönung, wenn kurz nach dem Sieg noch etwas Schönes kommt
    glitzer: [1, .1, .4, x => [72, 76, 79, 84, 88, 91, 96].forEach((m, i) => stab(x, i * .05, hz(m), .7 - i * .06, FUNKE))],
    // Münzen: helles Klingeln, drei Münzen fallen in die Dose
    kauf: [.9, .145, .24, x => { stab(x, 0, hz(79), .7, MUENZE); stab(x, .06, hz(84), .85, MUENZE); stab(x, .125, hz(88), 1, MUENZE); stab(x, .235, hz(91), .34, MUENZE); luft(x, 0, .02, () => 6000, 1, weg(.1, 5), 1); luft(x, .125, .02, () => 7000, 1, weg(.1, 5), 1); }],
    // Klappt noch nicht: zwei weiche, leise Holztöne, der zweite geht fragend nach oben („na?“). Die Oktave darüber macht sie auch auf dem Handy hörbar
    schlecht: [.5, .135, .16, x => { stab(x, 0, hz(62), 1, HOLZ, .005); stab(x, 0, hz(74), .3, HOLZ, .005); lauf(x, .125, .2, p => hz(62 + 2 * Math.min(1, p * 2.4)), p => .8 * Math.min(1, p / .05) * Math.exp(-3.2 * p) * (1 - p)); stab(x, .125, hz(76), .42, HOLZ, .005); }],
    // Taste: ganz kurz, weich, leise
    klack: [.11, .115, .05, (x, n) => { lauf(x, 0, .05, gleit([620, 680, 575, 640][n], 430), p => Math.min(1, p / .04) * Math.exp(-5 * p) * (1 - p)); luft(x, 0, .014, () => 2100, .9, p => .5 * Math.sin(Math.PI * p), 1); }, 4],
    wusch: [.5, .055, .16, (x, n) => { const h = huegel(.42 + n * .06); luft(x, 0, .36, p => 420 + 1900 * Math.pow(Math.sin(Math.PI * Math.min(1, p * 1.05)), 1.5), 1.5, h); luft(x, .03, .3, p => 2600 + 1800 * p, .8, p => .22 * h(p)); }, 3],
    wisch: [.2, .032, .08, (x, n) => { const k = 27 + n * 6; luft(x, 0, .15, gleit(2300 + n * 250, 3300 + n * 200), 1.1, p => huegel(.35)(p) * (.72 + .28 * Math.sin(k * p + n))); }, 4],
    wasser: [.6, .068, .2, (x, n) => { luft(x, 0, .3, gleit(3600, 1200), .8, p => .55 * Math.min(1, p / .03) * Math.exp(-5 * p) * (1 - p)); for (let i = 0; i < 9; i++) blase(x, .015 + Math.pow(zuf(), 1.4) * .3, zw(480, 1500) * (1 + n * .05), zw(.2, .6) * (1 - i * .06), zw(.03, .07)); }, 4],
    blub: [.24, .08, .12, (x, n) => { blase(x, 0, [392, 440, 523, 587][n], 1, .085); blase(x, .06, [587, 659, 784, 880][n], .4, .055); }, 4],
    spray: [.26, .036, .06, (x, n) => { luft(x, 0, .2, p => 5200 - 900 * p + n * 200, .7, p => Math.min(1, p / .05) * (1 - p) * (.85 + .15 * Math.sin(p * 60)), 1); luft(x, 0, .05, () => 1700, 1.4, weg(.1, 4), 1); }, 3],
    matsch: [.36, .13, .06, (x, n) => { const k = 34 + n * 5; luft(x, 0, .22, p => 330 + 850 * Math.sin(Math.PI * Math.min(1, p * 1.4)) * (1 - p * .5), 3.4, p => Math.min(1, p / .06) * Math.exp(-2.6 * p) * (1 - p) * (.55 + .45 * Math.sin(k * p * p + 1))); lauf(x, 0, .09, gleit(210, 105), weg(.08, 3)); blase(x, .1, 330 + n * 40, .5, .07); blase(x, .16, 480 + n * 50, .3, .05); }, 3],
    // Brummen: warmes Surren mit hörbaren Obertönen (das Handy kann tiefe Töne nicht)
    brumm: [.26, .075, .04, (x, n) => { lauf(x, 0, .24, () => 110 + n * 1.5, p => huegel(.35)(p) * (.8 + .2 * Math.sin(p * 38)), a => Math.sin(a) + .6 * Math.sin(2 * a + .4) + .5 * Math.sin(3 * a) + .6 * Math.sin(4 * a + 1) + .55 * Math.sin(5 * a + 2) + .45 * Math.sin(6 * a) + .25 * Math.sin(8 * a + 1)); }, 3],
    // Trommelwitz: ba-dumm … tss
    tusch: [1.5, .24, .2, x => {
      const tom = (t, f, v) => { lauf(x, t, .22, p => f * (1 + .7 * Math.exp(-p * 14)), p => v * Math.exp(-4.5 * p) * (1 - p)); luft(x, t, .05, () => f * 9, 1, p => .3 * v * Math.exp(-6 * p) * (1 - p)); };
      tom(0, 175, .8); tom(.16, 118, 1); const t = .4; lauf(x, t, .16, gleit(130, 58), p => .8 * Math.exp(-5 * p) * (1 - p)); luft(x, t, .95, gleit(7600, 5600), .8, p => .42 * Math.exp(-4.6 * p) * (1 - p)); for (const f of [3170, 4210, 5330, 6470, 7390]) stab(x, t, f, .05, [[1, 1, .22]], .001);
    }],
    // Klingelton: eine kleine, federnde Melodie aus Holz und Glocke, zweimal
    ring: [2.4, .125, .28, x => { for (const t0 of [0, 1.08]) [[0, 72], [1, 79], [2, 76], [3, 84], [4.5, 79], [6, 88]].forEach(([s, m], i) => { const t = t0 + s * .105; stab(x, t, hz(m), .8, GLOCKE); stab(x, t, hz(m - 12), .5, HOLZ); if (i === 3) stab(x, t, hz(60), .25, WARM, .01); }); }],
    // Tyson bellt: kleiner Hund, zweimal. Stimme aus Stimmlippen-Stößen und Atem, dann durch Maul-Resonanzen
    wuff: [.62, .17, .12, (x, n) => {
      const q = new Float32Array(x.length), ton = [1, 1.07, .94][n];
      for (const [t, v, d] of [[0, 1, .125], [.21, .86, .115]]) {
        const h = p => v * Math.min(1, p / .07) * (p < .45 ? 1 : Math.pow(1 - (p - .45) / .55, 1.6)); let rau = 0;
        lauf(q, t, d, p => { rau = rau * .9 + (zuf() - .5) * .1; return ton * (430 + 330 * Math.sin(Math.PI * Math.min(1, .16 + p * .95)) ) * (1 + rau * .5); }, h, a => { let s = 0; for (let k = 1; k < 13; k++) s += Math.sin(k * a) / Math.pow(k, .85); return s * .55 * (1 + .3 * Math.sin(a / 2)); });
        luft(q, t, d, () => 1900, .7, p => .8 * h(p), 1); luft(q, t, .016, () => 900, 1, p => v * (1 - p), 1);
      }
      formant(q, 780 * ton, 3, 1, x); formant(q, 1650 * ton, 4.5, .7, x); formant(q, 3100, 5, .32, x);
    }, 3],
    // Pups: flatternde Stöße, die Tonhöhe eiert und hüpft am Ende frech hoch
    furz: [.72, .17, .08, (x, n) => {
      const q = new Float32Array(x.length), D = [.5, .42, .58][n]; let ph = 0, a = 1, wo = 0; const m = Math.round(D * SR);
      for (let j = 0; j < m; j++) { const p = j / m; wo = wo * .9995 + (zuf() - .5) * .03; const f = (92 + 26 * Math.sin(p * 9 + n * 2) + (p > .74 ? (p - .74) * 330 : 0)) * (1 + wo * .3); ph += f / SR; if (ph >= 1) { ph -= 1; a = zw(.5, 1); } const o = ph < .42 ? Math.sin(Math.PI * ph / .42) : 0; q[j] = (o * o * a + o * (zuf() - .5) * .5) * Math.min(1, p / .03) * (p > .9 ? (1 - p) * 10 : 1) * (.75 + .25 * Math.sin(p * 21)); }
      formant(q, 260, 2.2, 1, x); formant(q, 620, 3, 1.3, x); formant(q, 1350, 3, .8, x);
    }, 3],
    // Rülps nach dem Trinken: tief und rund, der Mund geht dabei auf („uö-ärp“)
    ruelps: [.62, .17, .1, (x, n) => {
      const q = new Float32Array(x.length), z = new Float32Array(x.length), D = [.42, .36, .47][n]; let ph = 0, a = 1; const m = Math.round(D * SR);
      for (let j = 0; j < m; j++) { const p = j / m; ph += (118 - 34 * p + 7 * Math.sin(p * 23 + n)) / SR; if (ph >= 1) { ph -= 1; a = zw(.6, 1); } const o = ph < .5 ? Math.sin(TAU * ph) : 0; q[j] = (o * o * a + (zuf() - .5) * .12) * Math.min(1, p / .08) * Math.min(1, (1 - p) / .25); }
      formant(q, 430, 4, 1, x); formant(q, 900, 5, .8, x); formant(q, 700, 4, 1, z); formant(q, 1250, 5, .9, z); formant(q, 2500, 5, .25, z);
      for (let i = 0; i < x.length; i++) { const p = Math.min(1, i / m), u = p * p * (3 - 2 * p); x[i] = x[i] * (1 - u) + z[i] * u; }
    }, 3],
    // Pling: Backofen oder Mikrowelle ist fertig
    pling: [1.3, .13, .34, x => { stab(x, 0, hz(84), 1); stab(x, 0, hz(91), .3, FUNKE); stab(x, .13, hz(88), .5); }],
    // Fahrradklingel: „kling-kling“
    klingel: [1, .105, .2, x => { for (const t of [0, .3]) for (let i = 0; i < 5; i++) stab(x, t + i * .034, hz(i % 2 ? 88 : 91), i ? .4 : .7, MUENZE); }],
    // Autohupe: zwei kurze, runde Töne (G und C, passt zur Musik)
    hupe: [.55, .12, .1, x => { for (const t of [0, .2]) for (const m of [67, 72]) lauf(x, t, .15, () => hz(m), p => .5 * Math.min(1, p / .12) * Math.min(1, (1 - p) / .2), a => Math.sin(a) + .55 * Math.sin(2 * a) + .4 * Math.sin(3 * a) + .2 * Math.sin(4 * a) + .12 * Math.sin(5 * a)); }],
  };
  // Einen Ton ausrechnen: [links, rechts], ohne Gleichanteil, Anfang und Ende sauber auf null
  function rechne(name, n = 0) {
    const [d, spitze, hall, bau] = REZEPT[name]; saat = 7919 + n * 104729 + name.length * 1301; let x = leer(d); bau(x, n);
    let g = 0, v = 0; for (let i = 0; i < x.length; i++) { const e = x[i]; v = e - g + .9925 * v; g = e; x[i] = v; }
    const y = raum(x, hall), L = x.length, aus = Math.round(Math.min(.3, d * .25) * SR); let m = 0; for (const c of y) for (let i = 0; i < L; i++) { if (i < 24) c[i] *= i / 24; if (i > L - aus) c[i] *= (L - 1 - i) / aus; const e = Math.abs(c[i]); if (e > m) m = e; }
    for (const c of y) for (let i = 0; i < L; i++) c[i] *= spitze / (m || 1); return y;
  }
  return { SR, LEITER, hz, REZEPT, rechne, anzahl: name => REZEPT[name][4] || 1 };
})();
if (typeof module !== 'undefined') module.exports = Klang;
