// Gemeinsame Herz-Spiele für Johanna und Paulina (Auftrag 05):
// 05.1 Garten der Stärken, 05.2 Schwestern-Schatztruhe, 05.3 Mission des Tages im echten Leben.
// Grundregeln: nichts verwelkt, keine Zahl zum Vergleichen, alles freiwillig, Erzähltes bleibt auf dem Gerät.
const { StaerkenGarten, Truhe, Mission } = (() => {
  const { T, M } = K, v3 = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI;
  const tagNr = (t = Date.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 6e4) / 864e5);
  const datum = t => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
  /* Papa hat (noch) keine eigene Figur: Name und Porträt kommen dann von hier */
  const NAMEN = { papa: 'Papa', beide: 'euch beide' };
  const name = w => FAMILIE[w]?.name || NAMEN[w] || 'Jemand';
  const pbild = w => FAMILIE[w] ? Fig.bild(w) : `<span class="pf hg-pfx" aria-hidden="true">${esc(name(w)[0])}</span>`;
  const schwester = () => S.wer === 'johanna' ? 'paulina' : 'johanna';
  const zz = (i, k = 1) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const gui = h => { Spiel.gui.innerHTML = h; };
  const raus = () => { Spiel.aus(); zurueck(); };
  const IX = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';

  // ---------- kleine 3D-Helfer ----------
  // Blatt: länglich, wächst vom Punkt s in Richtung yaw (um y) und pitch (positiv = nach unten)
  function ast(q, c, L, W, s, yaw, pitch = 0) { const d = v3(Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)), m = K.sp(q, c, .1, [s[0] + d.x * L / 2, s[1] + d.y * L / 2, s[2] + d.z * L / 2], [W * 5, .15, L * 5]); m.rotation.order = 'YXZ'; m.rotation.set(pitch, yaw, 0); return m; }
  function herzForm(q, c, s, p, r = [0, 0, 0], tiefe = .04) { const pts = []; for (let i = 0; i < 28; i++) { const t = i / 28 * PI * 2; pts.push([16 * Math.sin(t) ** 3 / 17 * s, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17 * s]); } return K.ex(q, c, pts, tiefe, tiefe * .3, p, r); }
  function textTafel(w, h, zeichne) { const map = K.tex(w, h, zeichne); return new T.MeshStandardMaterial({ map, roughness: .85 }); }
  function zeilen(c, text, maxW) { const l = []; let z = ''; for (const x of String(text).split(' ')) { const t = z ? z + ' ' + x : x; if (c.measureText(t).width > maxW && z) { l.push(z); z = x; } else z = t; } if (z) l.push(z); return l; }
  const GR = '#4f9c40', GR2 = '#3f8a35', GRH = '#7cc35a', ERDE = '#6b4526', HOLZ = '#8e5c31', HOLZD = '#6b4223';

  // =====================================================================
  // 05.1 GARTEN DER STÄRKEN
  // =====================================================================
  const STAERKEN = [
    { k: 'sv', art: 'sonnenblume', p: 'Sonnenblume', s: 'Selbstvertrauen', x: 2.2, z: -3.2, w: 2.3, d: 1.5, satz: 'Die Sonnenblume steht für Selbstvertrauen: Du darfst dir selbst etwas zutrauen.', waechst: 'Sie wächst, wenn du Schönes an dir entdeckst, zum Beispiel vor dem Zauberspiegel.' },
    { k: 'fr', art: 'tulpe', p: 'Tulpe', s: 'Freundlichkeit', x: 2.2, z: -.55, w: 2.1, d: 1.4, satz: 'Die Tulpe steht für Freundlichkeit: zu anderen und auch zu dir selbst.', waechst: 'Sie wächst bei vielen kleinen Übungen hier in deiner Ecke.' },
    { k: 'ge', art: 'baum', p: 'Baum', s: 'Geduld', x: -2.2, z: -3.2, w: 2.5, d: 1.7, satz: 'Der Baum steht für Geduld: Er wächst langsam und wird dabei ganz stark.', waechst: 'Er wächst, wenn du mit großen Gefühlen übst, zum Beispiel beim Wutdrachen oder im Wutlabor.' },
    { k: 'mut', art: 'rose', p: 'Rose', s: 'Mut', x: -2.2, z: -.55, w: 2.1, d: 1.4, satz: 'Die Rose steht für Mut: etwas wagen, auch wenn das Herz ein bisschen klopft.', waechst: 'Sie wächst bei mutigen Sachen, zum Beispiel im Schloss der Mutproben.' },
    { k: 'sf', art: 'kraeuter', p: 'Kräuter', s: 'Selbstfürsorge', x: -2.3, z: 1.95, w: 2, d: 1, satz: 'Die Kräuter stehen für Selbstfürsorge: gut auf dich achtgeben, wie auf etwas Kostbares.', waechst: 'Sie wachsen, wenn du auf deine Gefühle hörst, zum Beispiel beim Gefühlswetter.' },
    { k: 'zh', art: 'klee', p: 'Kleeblatt', s: 'Zusammenhalt', x: 0, z: 2.05, w: 1.7, d: 1.3, satz: 'Das Kleeblatt steht für Zusammenhalt: Zusammen ist vieles leichter und schöner.', waechst: 'Es wächst, wenn ihr euch liebe Briefchen schreibt oder eine gemeinsame Mission macht.' },
    { k: 'kr', art: 'gaensebluemchen', p: 'Gänseblümchen', s: 'Kreativität', x: 2.3, z: 1.95, w: 1.9, d: 1.3, satz: 'Die Gänseblümchen stehen für Kreativität: eigene Ideen haben und ausprobieren.', waechst: 'Sie wachsen beim Ausprobieren, zum Beispiel in der Zauberküche oder in der Fehlerwerkstatt.' },
  ];
  const SK = Object.fromEntries(STAERKEN.map(s => [s.k, s]));
  // Wechselnde kleine Impulse von Tyson je Stärke (nicht direkt wiederholt, Stapel je Stärke in Herz.daten('garten').zg)
  const IMPULS = {
    sv: ['Sag mal laut: „Das kann ich gut!“ Und dann nenn eine Sache.', 'Selbstvertrauen heißt nicht, alles zu können. Es heißt: „Ich probier es.“', 'Denk an etwas, das du früher nicht konntest und jetzt schon. Siehst du? Du wächst!', 'Wenn dich jemand lobt, darfst du einfach „Danke“ sagen.', 'Du darfst stolz auf dich sein, auch für kleine Sachen.', 'Ich finde dich toll. Und das Beste: Du darfst das auch selbst finden.', 'Ein Satz zum Nachsprechen: „Ich bin gut, so wie ich bin.“'],
    fr: ['Ein Lächeln kostet nichts und macht gleich zwei froh.', 'Freundlich zu dir sein heißt: so mit dir reden wie mit einer guten Freundin.', 'Heute schon jemandem etwas Liebes gesagt? Ein „Danke“ zählt auch.', 'Wenn ich mich freue, wackelt mein ganzer Po. Freundlichkeit sieht man auch.', 'Zuhören ist auch Freundlichkeit. Manchmal sogar die größte.', 'Ein Satz zum Nachsprechen: „Ich darf auch lieb zu mir sein.“', 'Freundlich sein heißt nicht, immer Ja zu sagen. Ein freundliches Nein ist auch okay.'],
    ge: ['Geduld ist wie ein Baum: Man sieht ihn nicht wachsen, aber er wird jeden Tag größer.', 'Warten ist schwer. Ein Trick: langsam bis zehn zählen und dabei atmen.', 'Wenn etwas nicht gleich klappt, ist das kein Fehler. Es braucht nur noch etwas Zeit.', 'Ich warte auch oft geduldig. Auf Leckerlis zum Beispiel. Sehr geduldig. Fast.', 'Große Gefühle gehen vorbei. Geduld mit dir selbst hilft dabei.', 'Ein Satz zum Nachsprechen: „Ich darf mir Zeit lassen.“', 'Geduld heißt auch: noch einmal probieren, wenn es beim ersten Mal nicht geklappt hat.'],
    mut: ['Mutig sein heißt nicht, keine Angst zu haben. Es heißt, trotzdem einen kleinen Schritt zu machen.', 'Auch kleine Mutproben zählen: eine Frage stellen, etwas Neues probieren, Nein sagen.', 'Wenn dein Herz klopft, ist das okay. Einmal tief atmen, dann los.', 'Ich belle, wenn ich mich was traue. Du darfst auch laut sagen, was du möchtest.', 'Um Hilfe bitten ist auch mutig. Sehr mutig sogar.', 'Ein Satz zum Nachsprechen: „Ich trau mich, Schritt für Schritt.“', 'Deine Meinung ist wichtig. Sie zu sagen, ist Mut.'],
    sf: ['Gut auf dich aufpassen heißt: genug schlafen, trinken und Pausen machen.', 'Was tut dir gut, wenn du müde bist? Das darfst du dir gönnen.', 'Wenn dir alles zu viel wird, darfst du eine Pause machen. Das ist klug.', 'Ich kuschel mich gern in meine Decke. Was ist dein gemütlicher Ort?', 'Gefühle ernst nehmen ist auch Selbstfürsorge. Alle Gefühle dürfen da sein.', 'Ein Satz zum Nachsprechen: „Ich achte gut auf mich.“', 'Ein Glas Wasser, frische Luft, ein Lieblingslied: Kleine Dinge helfen oft viel.'],
    zh: ['Zusammen lachen ist doppelt schön.', 'Wenn eine traurig ist, kann die andere einfach da sein. Das hilft schon viel.', 'Ihr zwei seid ein Team. Und ich bin euer Maskottchen.', 'Zusammenhalt heißt auch: sich nach einem Streit wieder vertragen.', 'Etwas zusammen schaffen macht stark. Und oft auch lustiger.', 'Ein Satz zum Nachsprechen: „Gemeinsam schaffen wir das.“', 'Ein liebes Briefchen in der Schatztruhe kann den ganzen Tag schöner machen.'],
    kr: ['Kreativ sein heißt: Es gibt kein Falsch. Nur deine Ideen.', 'Aus Missgeschicken werden manchmal die besten Erfindungen.', 'Was wäre, wenn Hunde fliegen könnten? Siehst du, schon bist du kreativ!', 'Malen, bauen, kochen, singen: Kreativität hat viele Farben.', 'Eine verrückte Idee ist oft der Anfang von etwas Tollem.', 'Ein Satz zum Nachsprechen: „Meine Ideen sind wertvoll.“', 'Langeweile ist manchmal der Anfang einer guten Idee.'],
  };
  const IPOSE = { sv: 'jubel', fr: 'jubel', ge: 'ruhig', mut: 'mutig', sf: 'ruhig', zh: 'jubel', kr: 'nachdenken' };
  // Ziehen ohne Wiederholung: erst kommt alles einmal dran (gemischt), dann von vorn, nie direkt dasselbe wie zuletzt.
  const kenn = t => { let h = 5381; for (const c of String(t)) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  function ziehe(d, topf, liste) {
    const zg = d.zg ||= {}, l = zg[topf] ||= [], ks = liste.map(kenn); let frei = liste.filter((x, i) => !l.includes(ks[i]));
    if (!frei.length) { const letzt = l.filter(k => ks.includes(k)).pop(); zg[topf] = l.filter(k => !ks.includes(k)); frei = liste.filter((x, i) => ks[i] !== letzt); if (!frei.length) frei = liste; }
    const x = frei[Math.floor(Math.random() * frei.length)]; zg[topf].push(kenn(x)); if (zg[topf].length > 200) zg[topf].splice(0, zg[topf].length - 200); speichern(); return x;
  }
  // Tyson spricht im Gesprächs-Stil, sonst ein schlichter Satz
  const tysonSagt = (t, p, ersatz) => typeof Begleiter !== 'undefined' && Begleiter.gespraech ? Begleiter.gespraech({ zeilen: [{ t: esc(t), p }] }) : (ersatz ? ersatz(esc(t)) : `<p class="hg-stufe">${esc(t)}</p>`);
  const impuls = k => ziehe(Herz.daten('garten'), 'imp-' + k, IMPULS[k]);
  // Welche Übung welche Pflanze gießt. Unbekanntes lässt die Tulpe (Freundlichkeit) wachsen.
  const ZU = { spiegel: 'sv', schloss: 'mut', entschuldigen: 'sf', rucksack: 'sf', fehlerwerkstatt: 'kr', wutdrache: 'ge', zweitechance: 'ge', gefuehlswetter: 'sf', wutlabor: 'ge', zauberkueche: 'kr', truhe: 'zh', stolz: 'sv', mutprobe: 'mut', nein: 'mut', wunsch: 'sv', meinung: 'mut', ruhe: 'ge', atmen: 'ge', kompliment: 'fr', danke: 'fr', malen: 'kr' };
  const FELD = { mut: 'mut', gefuehl: 'sf', kueche: 'kr', gemeinsam: 'zh', staerke: 'sv' };
  function staerkeVon(e) {
    const id = String(e.id || ''); if (id === 'garten') return null;
    if (id === 'mission' || id.startsWith('mission')) return missionStaerke(e.text) || 'zh';
    if (ZU[id]) return ZU[id]; if (id.startsWith('wl-')) return 'ge';
    const h = typeof HERZ !== 'undefined' ? HERZ.find(x => x.id === id) : null; return FELD[h?.feld] || 'fr';
  }
  // Wachstum nur nach oben: eigene Zähler, damit nichts schrumpft, wenn alte Erinnerungen herausfallen
  function gd() {
    const d = Herz.daten('garten'); d.z ||= {}; d.mem ||= {}; d.bis ||= 0; d.kennt ||= []; d.stand ||= {};
    const E = Herz.daten('_').erinnerungen || []; let max = d.bis;
    for (const e of E) { if (!(e.t > d.bis)) continue; max = Math.max(max, e.t); const k = staerkeVon(e); if (!k) continue; d.z[k] = (d.z[k] || 0) + 1; const l = d.mem[k] ||= []; l.push({ x: String(e.text || '').slice(0, 120), t: e.t }); if (l.length > 12) l.shift(); }
    if (max !== d.bis) { d.bis = max; speichern(); } return d;
  }
  const summe = d => STAERKEN.reduce((a, s) => a + (d.z[s.k] || 0), 0);
  // Mehrere Exemplare je Pflanze, jedes mit Stufen 0 (Samen) bis 7 (strahlend prächtig)
  const MAXN = { ge: 3, zh: 6 };
  function exemplare(k, c) { const mx = MAXN[k] || 5, n = Math.min(mx, 1 + Math.floor(c / 3)), r = []; for (let i = 0; i < n; i++) r.push(Math.min(6, Math.max(0, c - 3 * i))); if (c >= 3 * (mx - 1) + 9) r[0] = 7; return r; }
  const STUFE = ['Hier ruht ein Samen. Er hat alle Zeit der Welt.', 'Ein winziger Keimling schaut aus der Erde.', 'Ein junges Pflänzchen streckt sich zur Sonne.', 'Hier wächst es schon kräftig und grün.', 'Die ersten Knospen sind zu sehen.', 'Hier blüht es schon!', 'Hier blüht es prächtig.', 'Hier strahlt alles vor Leben. Wunderschön!'];
  const DEKO = [
    { k: 'bank', n: 3, name: 'Gartenbank', satz: 'Eine gemütliche Bank zum Ausruhen und Träumen.' },
    { k: 'vogelhaus', n: 6, name: 'Vogelhaus', satz: 'Ein kleiner Vogel ist eingezogen. Er singt für dich.' },
    { k: 'schmetterlinge', n: 9, name: 'Schmetterlinge', satz: 'Bunte Schmetterlinge besuchen deine Blumen.' },
    { k: 'lavendel', n: 12, name: 'Lavendel am Zaun', satz: 'Neue Blumen: Lavendel duftet am Zaun entlang.' },
    { k: 'lichter', n: 15, name: 'Lichterkette', satz: 'Eine Lichterkette leuchtet über deinem Garten.' },
    { k: 'flaeche1', n: 18, name: 'Neuer Bereich: Blumenwiese', satz: 'Dein Garten ist größer geworden! Vorne blüht jetzt eine Wiese mit Mohn und Kornblumen.' },
    { k: 'teich', n: 22, name: 'Teich', satz: 'Ein kleiner Teich mit Seerosen. Ein Frosch wohnt auch darin.' },
    { k: 'brunnen', n: 27, name: 'Brunnen', satz: 'In der Mitte plätschert jetzt ein Brunnen.' },
    { k: 'flaeche2', n: 32, name: 'Neuer Bereich: Obstwiese', satz: 'Hinten ist ein neuer Bereich dazugekommen: eine Obstwiese.' },
    { k: 'apfel', n: 37, name: 'Apfelbaum', satz: 'Ein neuer Baum: ein Apfelbaum mit roten Äpfeln.' },
    { k: 'rosenbogen', n: 43, name: 'Rosenbogen', satz: 'Ein Bogen aus Rosen führt zur Obstwiese.' },
    { k: 'kirsch', n: 50, name: 'Kirschbaum', satz: 'Ein neuer Baum: ein Kirschbaum in rosa Blüte.' },
    { k: 'windrad', n: 58, name: 'Windrad', satz: 'Ein buntes Windrad dreht sich im Wind.' },
    { k: 'gluehwuermchen', n: 66, name: 'Glühwürmchen', satz: 'Kleine Glühwürmchen tanzen über deinem Garten.' },
  ];

  // ---------- Pflanzen ----------
  function huegel(q, r) { K.sp(q, M(ERDE, { roughness: 1 }), .1, [0, 0, 0], [r * 10, .45, r * 10]); }
  function keim(q, s = 1) { K.cy(q, M('#6fb04a'), [.007, .01, .07 * s, 5], [0, .035 * s, 0]); for (const a of [-1, 1]) ast(q, GRH, .06 * s, .04 * s, [0, .07 * s, 0], a * PI / 2, -.35); }
  const PFL = {
    sonnenblume(q, st, i) {
      const H = [0, .16, .36, .66, 1, 1.3, 1.55, 1.7][st] * (.9 + zz(i) * .2), r = .012 + st * .005; K.cy(q, M('#5f9a3c'), [r * .7, r, H, 6], [0, H / 2, 0]);
      const nb = Math.min(6, st + 1); for (let k = 0; k < nb; k++) ast(q, k % 2 ? GR : GR2, .12 + st * .025, .09 + st * .015, [0, H * (.15 + .6 * k / nb), 0], k * 2.4 + i, .35 - .25 * k / nb);
      if (st < 3) { for (const a of [0, PI]) ast(q, GRH, .07 + st * .02, .05 + st * .01, [0, H, 0], a + i, -.3); return; }
      const kg = new T.Group(); kg.position.set(0, H, .02); kg.rotation.set(-.25 - zz(i, 2) * .25, (zz(i, 3) - .5) * .7, 0); q.add(kg);
      if (st === 3) { K.sp(kg, GR2, .07, [0, 0, 0], [1, 1.1, 1]); return; }
      const R = [0, 0, 0, 0, .08, .14, .18, .2][st], np = st === 4 ? 10 : 18, gelb = ['#ffcf1f', '#ffd84a', '#f7b500'][i % 3];
      K.cy(kg, M('#3f8a35'), [R * .95, R * .5, .06, 14], [0, 0, -.035], [PI / 2, 0, 0]);
      for (let k = 0; k < np; k++) { const a = k / np * PI * 2, L = st === 4 ? R * .7 : R * 1.15; K.sp(kg, k % 2 ? gelb : '#ffc21a', .1, [Math.cos(a) * (R + L * .42), Math.sin(a) * (R + L * .42), k % 2 ? 0 : .01], [L * 5, R * 2, .2], [0, 0, a]); }
      K.cy(kg, M('#6b3f1d', { roughness: 1 }), [R, R * .95, .05, 20], [0, 0, .02], [PI / 2, 0, 0]); K.sp(kg, M('#4a2a12', { roughness: 1 }), .1, [0, 0, .045], [R * 8.5, R * 8.5, .3]);
    },
    tulpe(q, st, i) {
      const H = [0, .07, .14, .22, .3, .36, .4, .42][st] * (.9 + zz(i) * .2), c = ['#ef4f6b', '#ffd23f', '#f78a3c', '#c56fd8', '#ff8fb1'][i % 5]; K.cy(q, M('#5aa040'), [.009, .012, H, 6], [0, H / 2, 0]);
      for (const s of [0, 1]) ast(q, s ? GR : GRH, .1 + st * .03, .05 + st * .008, [0, .01, 0], i * 1.3 + s * PI, -1 - s * .15);
      if (st < 3) return; if (st < 5) { const f = st === 3 ? .7 : 1; K.sp(q, st === 3 ? '#8fcf5a' : c, .1, [0, H + .04 * f, 0], [.38 * f, .6 * f, .38 * f]); return; }
      const auf = st === 5 ? .16 : st === 6 ? .3 : .42; for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2 + (k % 2) * .3, m = K.sp(q, c, .1, [Math.sin(a) * .024, H + .055, Math.cos(a) * .024], [.32, .64, .14]); m.rotation.order = 'YXZ'; m.rotation.set(auf + (k % 2) * .08, a, 0); }
      K.sp(q, '#3b2a1a', .02, [0, H + .035, 0]);
    },
    baum(q, st, i, o = {}) {
      const H = [0, .1, .22, .45, .7, .95, 1.15, 1.25][st] * (o.gross || 1), r = (.012 + st * .02) * (o.gross || 1); K.cy(q, M('#7a5230'), [r * .6, r, H, 8], [0, H / 2, 0]);
      if (st < 3) { const n = st * 2 + 1; for (let k = 0; k < n; k++) ast(q, GRH, .07 + st * .02, .05 + st * .012, [0, H * (.55 + .45 * k / n), 0], k * 2.1 + i, -.2); return; }
      const R = [0, 0, 0, .3, .45, .6, .72, .8][st] * (o.gross || 1), y = H + R * .45, gr = o.laub || ['#4f9c40', '#5aa844', '#3f8a35', '#64b04c'];
      if (st > 3) for (const s of [-1, 1]) K.cy(q, M('#7a5230'), [r * .25, r * .45, R * .9, 6], [s * R * .25, H - R * .05, 0], [0, 0, -s * .7]);
      const bl = [[0, 0, 0, 1], [-.55, -.2, .1, .7], [.55, -.15, -.05, .72], [0, .38, .05, .75], [-.3, .05, .45, .62], [.32, .1, .42, .64], [0, -.1, -.5, .66], [-.4, .3, -.3, .55], [.42, .28, -.25, .55]];
      bl.forEach(([x, yy, z, s], k) => K.sp(q, gr[(k + i) % gr.length], .25, [x * R, y + yy * R, z * R], [R * s * 4, R * s * 3.6, R * s * 4]));
      const deko = o.frucht || (st >= 6 ? (st === 7 ? '#ff6f7a' : ['#ffffff', '#ffd1de'][i % 2]) : null), n = o.frucht ? 14 : st === 7 ? 18 : 12;
      if (deko) for (let k = 0; k < n; k++) { const a = zz(k + i * 7, 4) * PI * 2, b = zz(k + i * 7, 5) * 1.1 - .2, R2 = R * 1.02; K.sp(q, o.frucht ? M(deko, { roughness: .35 }) : deko, o.frucht ? .065 : .045, [Math.cos(a) * Math.cos(b) * R2, y + Math.sin(b) * R2 * .9, Math.sin(a) * Math.cos(b) * R2 + .05]); }
    },
    rose(q, st, i) {
      const s = [0, .06, .1, .14, .18, .22, .25, .27][st], c = ['#d6243c', '#f05d84', '#f7a1b5', '#e8384f', '#fff1e4'][i % 5], n = 3 + Math.min(4, st);
      for (let k = 0; k < n; k++) { const a = k / n * PI * 2 + i; K.sp(q, k % 2 ? '#2f6b34' : '#3b7d3c', .25, [Math.cos(a) * s * .5, s * (.75 + zz(k + i, 2) * .4), Math.sin(a) * s * .5], [s * 3, s * 2.8, s * 3]); }
      K.sp(q, '#2f6b34', .25, [0, s * 1.15, 0], [s * 3.4, s * 3, s * 3.4]);
      const kn = st >= 4 ? [0, 0, 0, 0, 2, 3, 4, 5][st] : 0, of = [0, 0, 0, 0, 0, 2, 4, 6][st];
      for (let k = 0; k < kn + of; k++) { const a = zz(k + i * 5, 6) * PI * 2 * .5 - PI * .1 + (k % 2) * PI * .6, b = .15 + zz(k + i * 5, 7) * .95, p = [Math.cos(a) * Math.cos(b) * s * .9, s * 1.15 + Math.sin(b) * s * .8, Math.sin(a) * Math.cos(b) * s * .9]; if (k < of) rosenkopf(q, c, p, .045 + st * .004); else K.sp(q, '#b5203a', .1, p, [.25, .4, .25]); }
    },
    kraeuter(q, st, i) {
      const art = i % 4, h = .05 + st * .035;
      if (art === 0 || art === 3) { const n = [0, 2, 4, 7, 10, 14, 18, 22][st], c = art ? '#3f9c55' : '#7cc35a'; K.cy(q, M('#5aa040'), [.008, .01, h, 5], [0, h / 2, 0]); for (let k = 0; k < n; k++) ast(q, k % 3 ? c : '#6ab84f', .06 + zz(k + i) * .03, art ? .03 : .045, [0, .02 + h * k / n, 0], k * 2.4, .1 - .6 * zz(k, 3)); }
      else if (art === 1) { for (let k = 0; k < st * 2; k++) { const a = k * 2.3 + i, l = .1 + st * .03; K.cy(q, M('#56775a'), [.012, .016, l, 5], [Math.sin(a) * .04, l / 2, Math.cos(a) * .04], [Math.cos(a) * .3, 0, -Math.sin(a) * .3]); if (st >= 6 && k % 2) K.sp(q, '#9cb6f2', .018, [Math.sin(a) * (.04 + l * .3), l * .95, Math.cos(a) * (.04 + l * .3)]); } }
      else { for (let k = 0; k < st * 3; k++) { const a = k * 2.1 + i, l = .08 + st * .04 + zz(k) * .04; K.cy(q, M('#4f9c40'), [.005, .007, l, 4], [Math.sin(a) * .03, l / 2, Math.cos(a) * .03], [Math.cos(a) * .15, 0, -Math.sin(a) * .15]); if (st >= 5 && k % 3 === 0) K.sp(q, '#b77fd6', .025, [Math.sin(a) * (.03 + l * .15), l, Math.cos(a) * (.03 + l * .15)]); } }
    },
    gaensebluemchen(q, st, i) {
      for (let k = 0; k < 3 + st; k++) ast(q, k % 2 ? GR : GRH, .06 + st * .008, .035, [0, .015, 0], k * 2.4 + i, 1.15);
      const F = [0, 0, 0, 1, 2, 4, 6, 8][st];
      for (let f = 0; f < F; f++) { const a = f * 2.4 + i, r = f ? .04 + zz(f + i) * .09 : 0, x = Math.sin(a) * r, z = Math.cos(a) * r, h = .06 + zz(f + i, 2) * .07; K.cy(q, M('#6fb04a'), [.004, .005, h, 4], [x, h / 2, z]);
        if (st === 3) { K.sp(q, '#fbe9ef', .02, [x, h, z]); continue; } for (let k = 0; k < 9; k++) { const b = k / 9 * PI * 2; K.sp(q, (i + f) % 3 ? '#ffffff' : '#ffe6ef', .1, [x + Math.cos(b) * .026, h + .004, z + Math.sin(b) * .026], [.24, .05, .08], [0, -b, 0]); } K.sp(q, '#ffcf1f', .1, [x, h + .012, z], [.15, .08, .15]); }
    },
    klee(q, st, i) {
      const n = [0, 2, 4, 6, 9, 12, 15, 18][st];
      for (let f = 0; f < n; f++) { const a = f * 2.4 + i, r = f ? .03 + zz(f + i) * (.1 + st * .012) : 0, x = Math.sin(a) * r, z = Math.cos(a) * r, h = .03 + zz(f, 3) * .04; K.cy(q, M('#5aa040'), [.004, .004, h, 4], [x, h / 2, z]); for (let k = 0; k < 3; k++) { const b = a + k * 2.094; K.sp(q, k % 2 ? '#4fae4a' : '#46a243', .1, [x + Math.cos(b) * .022, h, z + Math.sin(b) * .022], [.27, .05, .23], [0, -b, 0]); } }
      for (let f = 0; f < Math.max(0, st - 4) * 2; f++) { const a = f * 1.7 + i, x = Math.sin(a) * .09, z = Math.cos(a) * .09; K.cy(q, M('#6fb04a'), [.004, .004, .1, 4], [x, .05, z]); K.sp(q, f % 2 ? '#fbf4f0' : '#f7d6e4', .028, [x, .11, z], [1, 1.15, 1]); }
      if (st >= 6 && i === 0) { for (let k = 0; k < 4; k++) { const b = k * PI / 2 + .4; K.sp(q, '#38c25a', .1, [.12 + Math.cos(b) * .035, .09, .06 + Math.sin(b) * .035], [.42, .06, .36], [0, -b, 0]); } K.cy(q, M('#5aa040'), [.004, .004, .09, 4], [.12, .045, .06]);
        const mk = new T.Group(); mk.position.set(-.08, .05, .12); q.add(mk); K.sp(mk, M('#e8262b', { roughness: .3 }), .035, [0, 0, 0], [1, .6, 1.2]); K.sp(mk, '#1a1a1a', .018, [0, .005, .04]); for (const [x, z] of [[.015, -.01], [-.015, -.01], [.012, -.03], [-.012, -.03]]) K.sp(mk, '#1a1a1a', .007, [x, .02, z]); }
    },
  };
  function rosenkopf(q, c, p, r) { const g = new T.Group(); g.position.set(...p); q.add(g); const dunkel = '#' + new T.Color(c).multiplyScalar(.72).getHexString(); K.sp(g, dunkel, .1, [0, r * .3, 0], [r * 5, r * 5, r * 5]); for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2, m = K.sp(g, c, .1, [Math.sin(a) * r * .5, 0, Math.cos(a) * r * .5], [r * 6, r * 7, r * 3]); m.rotation.order = 'YXZ'; m.rotation.set(.55, a, 0); } K.to(g, c, [r * .3, r * .22], [0, r * .55, 0], [PI / 2, 0, 0]); }
  const GROSS = { tulpe: 1.7, gaensebluemchen: 2.1, klee: 2.1, kraeuter: 1.7, rose: 1.35 };
  function pflanze(art, st, i = 0) { const q = new T.Group(); huegel(q, art === 'baum' ? .2 : .13); if (st === 0) keim(q, .55); else PFL[art](q, st, i); return q; }
  const pflanzBild = art => World.foto('hg-pf-' + art, () => pflanze(art, 6, art === 'kraeuter' ? 0 : 1), { px: 200 });

  // ---------- Beete, Zaun, Dekoration ----------
  function schildMat(oben, unten) {
    return textTafel(256, 112, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#b07a45'); g.addColorStop(1, '#8a5a32'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = '#6b4223'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8);
      c.textAlign = 'center'; c.fillStyle = '#fff6e0'; let f = 46; do { c.font = `400 ${f}px "Lilita One", sans-serif`; f -= 2; } while (c.measureText(oben).width > w - 26 && f > 20); c.fillText(oben, w / 2, 58); c.font = '800 24px Nunito, sans-serif'; c.fillStyle = '#ffe8b8'; c.fillText(unten, w / 2, 92);
    });
  }
  function beet(q, P) {
    const { x, z, w, d } = P;
    if (P.art === 'kraeuter') { K.bx(q, M(HOLZ), [w, .3, d], [x, .15, z], undefined, .04); K.bx(q, M('#5a3a22', { roughness: 1 }), [w - .16, .04, d - .16], [x, .3, z], undefined, .02); for (const s of [-1, 1]) K.bx(q, M(HOLZD), [w + .04, .06, .08], [x, .3, z + s * (d / 2)], undefined, .02); }
    else if (P.art === 'klee') K.sp(q, M('#5f9e3e', { roughness: 1 }), .5, [x, -.02, z], [w, .08, d]);
    else { K.sp(q, M(P.art === 'baum' ? '#7a5a3a' : ERDE, { roughness: 1 }), .5, [x, -.015, z], [w, .1, d]); const n = Math.round((w + d) * 6); for (let k = 0; k < n; k++) { const a = k / n * PI * 2; K.sp(q, ['#b9b4aa', '#cfc8ba', '#a9a49a'][k % 3], .25, [x + Math.cos(a) * w * .52, .03, z + Math.sin(a) * d * .52], [.36 + zz(k) * .1, .22, .3]); } }
    const sx = x + (x > 0 ? 1 : -1) * (w / 2 - .1) * (P.art === 'klee' ? 0 : 1), sz = z + d / 2 + .12; K.cy(q, M(HOLZD), [.03, .035, .5, 6], [sx, .25, sz]); K.bx(q, M(HOLZD), [.98, .44, .05], [sx, .56, sz], [-.75, 0, 0], .03);
    const tf = new T.Mesh(new T.PlaneGeometry(.92, .4), schildMat(P.s, P.p)); tf.position.set(sx, .56 + .03 * Math.sin(.75), sz + .03 * Math.cos(.75)); tf.rotation.x = -.75; q.add(tf);
  }
  const SLOT = [[0, 0], [-.62, .22], [.62, .18], [-.3, -.36], [.34, -.34], [0, .42]], SLOTB = [[0, -.05], [-.72, .12], [.72, .1]];
  function zaun(q, x0, z0, z1) {
    const W = M('#fbf7ee', { roughness: .6 }), latte = (x, z, ry) => { K.bx(q, W, [.16, .62, .05], [x, .31, z], [0, ry, 0], .025); K.put(q, new T.ConeGeometry(.08, .1, 4), W, [x, .66, z], [0, ry + .785, 0], [1.4, 1, .4]); };
    for (let x = -x0; x <= x0 + .01; x += .32) { latte(x, z0, 0); if (Math.abs(x) > .7) latte(x, z1, 0); }
    for (let z = z0 + .32; z < z1; z += .32) { latte(-x0, z, PI / 2); latte(x0, z, PI / 2); }
    for (const y of [.2, .48]) { K.bx(q, W, [x0 * 2, .06, .04], [0, y, z0 - .03], undefined, .015); for (const s of [-1, 1]) { K.bx(q, W, [x0 - .7, .06, .04], [s * (x0 + .7) / 2, y, z1 - .03], undefined, .015); K.bx(q, W, [.04, .06, z1 - z0], [s * (x0 + .03), y, (z0 + z1) / 2], undefined, .015); } }
    for (const s of [-1, 1]) { K.bx(q, W, [.12, .95, .12], [s * .72, .47, z1], undefined, .03); K.sp(q, W, .08, [s * .72, .98, z1]); }
  }
  const DK = {
    bank(q) { const H = M(HOLZ), E = M('#3c3f46', { roughness: .4, metalness: .6 }); for (let k = 0; k < 3; k++) K.bx(q, H, [1.5, .05, .13], [0, .42, -.15 + k * .15], undefined, .02); for (let k = 0; k < 3; k++) K.bx(q, H, [1.5, .11, .04], [0, .58 + k * .14, -.3], [-.12, 0, 0], .02); for (const x of [-.65, .65]) { K.bx(q, E, [.06, .42, .4], [x, .21, -.05], undefined, .01); K.bx(q, E, [.06, .5, .05], [x, .65, -.32], [-.12, 0, 0], .01); } },
    vogelhaus(q) { K.cy(q, M(HOLZD), [.04, .05, 1.4, 8], [0, .7, 0]); K.bx(q, M('#f2c27a'), [.36, .34, .32], [0, 1.55, 0], undefined, .03); for (const s of [-1, 1]) K.bx(q, M('#c2573b'), [.26, .03, .44], [s * .11, 1.79, 0], [0, 0, s * -.72], .01); K.cy(q, M('#3a2a1a'), [.065, .065, .03, 14], [0, 1.58, .16], [PI / 2, 0, 0]); K.cy(q, M(HOLZD), [.012, .012, .12, 5], [0, 1.47, .2], [PI / 2, 0, 0]); },
    vogel() { const b = new T.Group(); K.sp(b, '#4f8fd9', .07, [0, 0, 0], [1, .9, 1.3]); K.sp(b, '#f2e6d2', .05, [0, -.01, .04]); K.sp(b, '#4f8fd9', .05, [0, .07, .06]); K.put(b, new T.ConeGeometry(.018, .05, 6), M('#f4a41c'), [0, .07, .12], [PI / 2, 0, 0]); for (const s of [-1, 1]) K.sp(b, '#111', .01, [s * .028, .085, .1]); K.sp(b, '#3a6fb0', .1, [0, .01, -.1], [.3, .12, .5], [-.4, 0, 0]); return b; },
    lavendel(q, x0, z0, z1) { for (const s of [-1, 1]) for (let z = z0 + .5; z < z1 - .3; z += .42) { if (s > 0 && Math.abs(z + 1.9) < .5) continue; const x = s * (x0 - .32); for (let k = 0; k < 6; k++) { const a = k * 1.05, xx = x + Math.cos(a) * .07, zz2 = z + Math.sin(a) * .07, h = .3 + zz(k + z * 9) * .12; K.cy(q, M('#7a9a6a'), [.006, .008, h, 4], [xx, h / 2, zz2], [Math.cos(a) * .2, 0, -Math.sin(a) * .2]); K.cp(q, M(k % 2 ? '#9b7ad6' : '#8a68c9', { roughness: .9 }), [.025, .1], [xx + Math.cos(a) * h * .2, h + .02, zz2 + Math.sin(a) * h * .2], [Math.cos(a) * .2, 0, -Math.sin(a) * .2]); } } },
    lichter(q, x0, z) { const posts = [-x0 + .2, 0, x0 - .2], F = ['#ffd84a', '#ff7aa8', '#7ad3ff', '#9cf08a', '#ffb347']; for (const x of posts) K.cy(q, M(HOLZD), [.04, .05, 1.9, 8], [x, .95, z]); for (let s = 0; s < 2; s++) { const a = posts[s], b = posts[s + 1]; for (let k = 0; k <= 16; k++) { const t = k / 16, x = a + (b - a) * t, y = 1.85 - Math.sin(t * PI) * .38; K.sp(q, '#2b2c31', .012, [x, y, z]); if (k % 2) K.sp(q, M(F[(k + s) % 5], { e: F[(k + s) % 5], emissiveIntensity: 1.4 }), .045, [x, y - .05, z], [1, 1.25, 1]); } } },
    wiese(q, x0, z0, z1) { const F = ['#e8343f', '#e8343f', '#4f7de0', '#ffffff', '#ffd84a', '#c56fd8']; for (let k = 0; k < 110; k++) { const x = (zz(k, 8) * 2 - 1) * (x0 - .3), z = z0 + zz(k, 9) * (z1 - z0); if (Math.abs(x) < .8 || (x < -1 && Math.hypot((x + 2) / 1.3, (z - 4.6) / .8) < 1.1)) continue; const h = .18 + zz(k, 10) * .2, c = F[k % F.length]; K.cy(q, M('#5f9a3c'), [.005, .006, h, 4], [x, h / 2, z]); if (c === '#e8343f') { for (let j = 0; j < 4; j++) K.sp(q, c, .1, [x + Math.cos(j * 1.57) * .03, h, z + Math.sin(j * 1.57) * .03], [.4, .12, .4]); K.sp(q, '#1d1d1d', .015, [x, h + .015, z]); } else for (let j = 0; j < 5; j++) K.sp(q, c, .022, [x + Math.cos(j * 1.257) * .025, h, z + Math.sin(j * 1.257) * .025]); } },
    teich(q) { K.sp(q, M('#8a7a64', { roughness: 1 }), .5, [0, -.02, 0], [2.6, .1, 1.6]); K.cy(q, M('#3d8fd0', { roughness: .08, metalness: .3 }), [1, 1, .04, 40], [0, .03, 0], undefined).scale.set(1.15, 1, .66); for (let k = 0; k < 22; k++) { const a = k / 22 * PI * 2; K.sp(q, ['#b9b4aa', '#9d978c', '#cfc8ba'][k % 3], .25, [Math.cos(a) * 1.22, .06, Math.sin(a) * .74], [.5, .32, .42]); } for (const [x, z, f] of [[-.4, .1, 1], [.35, -.2, 0], [.1, .3, 0], [-.1, -.3, 1]]) { K.cy(q, M('#3f9c4a'), [.16, .16, .012, 16], [x, .06, z]); if (f) { for (let j = 0; j < 6; j++) { const a = j / 6 * PI * 2, m = K.sp(q, '#ffc6da', .1, [x + Math.sin(a) * .04, .1, z + Math.cos(a) * .04], [.3, .5, .15]); m.rotation.order = 'YXZ'; m.rotation.set(.8, a, 0); } K.sp(q, '#ffd84a', .025, [x, .1, z]); } } for (let k = 0; k < 7; k++) { const h = .45 + zz(k, 4) * .3; K.cy(q, M('#5f8a3a'), [.012, .015, h, 4], [1.05 + zz(k) * .25, h / 2, -.3 + k * .07]); if (k % 2) K.cp(q, M('#6b4223'), [.025, .09], [1.05 + zz(k) * .25, h, -.3 + k * .07]); } const fr = new T.Group(); fr.position.set(.35, .08, -.2); q.add(fr); K.sp(fr, '#5fae3a', .08, [0, 0, 0], [1.1, .7, 1]); for (const s of [-1, 1]) { K.sp(fr, '#5fae3a', .035, [s * .045, .05, .04]); K.sp(fr, '#111', .015, [s * .045, .065, .065]); } },
    brunnen(q) { const St = M('#d9d2c4', { roughness: .8 }); K.la(q, St, [[0, 0], [.95, 0], [1, .1], [.98, .38], [.86, .4], [.84, .14], [0, .14]], [0, 0, 0]); K.cy(q, M('#5aa9e0', { roughness: .05, metalness: .3 }), [.85, .85, .03, 32], [0, .33, 0]); K.cy(q, St, [.1, .14, .9, 12], [0, .6, 0]); K.la(q, St, [[0, 0], [.42, .02], [.45, .14], [.38, .14], [0, .06]], [0, 1.02, 0]); K.cy(q, M('#5aa9e0', { roughness: .05, metalness: .3 }), [.37, .37, .02, 24], [0, 1.14, 0]); K.sp(q, St, .09, [0, 1.22, 0]); },
    rosenbogen(q) { K.to(q, M('#3d7a3c'), [.85, .07, PI], [0, 1.25, 0], [0, 0, 0]); for (const s of [-1, 1]) K.cy(q, M('#3d7a3c'), [.07, .07, 1.25, 8], [s * .85, .62, 0]); for (let k = 0; k < 16; k++) { const a = k / 15 * PI, x = Math.cos(a) * .85, y = 1.25 + Math.sin(a) * .85; rosenkopf(q, ['#e8384f', '#f05d84', '#fff1e4'][k % 3], [x, y, .06], .07); } for (let k = 0; k < 8; k++) for (const s of [-1, 1]) rosenkopf(q, '#f05d84', [s * .85 + (k % 2 ? .05 : -.05), .2 + k * .14, .07], .055); },
    windrad(q) { K.cy(q, M('#f4f4f1'), [.03, .035, 1.4, 8], [0, .7, 0]); K.sp(q, K.GOLD, .05, [0, 1.42, .06]); },
    rad() { const r = new T.Group(); ['#ef5d60', '#ffd84a', '#35c97f', '#2b8de6', '#b06ad0', '#ff9a3c'].forEach((c, k) => { const b = new T.Group(); b.rotation.z = k * PI / 3; r.add(b); K.bx(b, M(c, { roughness: .5 }), [.12, .34, .01], [.04, .19, 0], [0, .5, 0], .01); }); return r; },
  };
  function gartenModell(g, d) {
    const N = summe(d), frei = new Set(DEKO.filter(x => N >= x.n).map(x => x.k)), x0 = 3.8, z0 = frei.has('flaeche2') ? -7.8 : -4.9, z1 = frei.has('flaeche1') ? 5.9 : 3.3, q = new T.Group();
    g.z0 = z0; g.z1 = z1; g.frei = frei;
    for (const P of STAERKEN) beet(q, P);
    for (let k = 0; k < 9; k++) { const a = k / 9 * PI * 2; K.cy(q, M(['#d8d0c0', '#cdc4b2', '#e2dbcc'][k % 3], { roughness: .9 }), [.22, .24, .05, 10], [Math.cos(a) * .7, .02, -1.8 + Math.sin(a) * .55]); }
    for (let z = -3.9; z < -2.5; z += .42) K.cy(q, M('#d8d0c0', { roughness: .9 }), [.2, .22, .05, 10], [(z * 7 % 2) * .08, .02, z]);
    zaun(q, x0, z0, z1);
    for (const [x, z, s] of [[-6.2, -6, 1.6], [6.4, -6.6, 1.8], [-7.5, 0, 1.7], [7.6, .8, 1.8], [-6.6, 5, 1.5], [6.8, 6, 1.6], [0, z0 - 3, 2]]) K.tree(q, x, z, s);
    for (const [x, z, s, c] of [[-4.8, -3, .7, '#ef7a9a'], [4.9, -2, .8, '#ffd84a'], [-4.9, 2.5, .7, '#ffffff'], [4.8, 3.6, .6, '#ef5d60']]) K.busch(q, x, z, s, c);
    const setz = (k, x, z, ry = 0, s = 1) => { if (!frei.has(k)) return; const t = new T.Group(); DK[k](t); t.position.set(x, 0, z); t.rotation.y = ry; t.scale.setScalar(s); t.userData.deko = k; q.add(t); };
    setz('bank', 0, -4.35); setz('vogelhaus', 3.35, -1.9, -.6); if (frei.has('lavendel')) DK.lavendel(q, x0, z0 < -5 ? -4.9 : z0, z1 > 4 ? 3.3 : z1); if (frei.has('lichter')) DK.lichter(q, x0, -4.75);
    if (frei.has('flaeche1')) DK.wiese(q, x0, 3.4, z1 - .3); setz('teich', -2, 4.6); setz('brunnen', 0, -1.8, 0, .85); setz('rosenbogen', 0, -5.05); setz('windrad', 2.7, 4.7);
    const st = new T.Group(); for (const [k, x, z, gr, fr, laub] of [['apfel', -2.2, -6.4, 1.25, '#e2343c'], ['kirsch', 2.3, -6.5, 1.2, null, ['#f6b4c8', '#f9c9d8', '#ef9fb8', '#fbd7e2']]]) if (frei.has(k)) { const b = new T.Group(); PFL.baum(b, 6, 1, { gross: gr, frucht: fr, laub }); huegel(b, .3); b.position.set(x, 0, z); st.add(b); } q.add(st);
    if (frei.has('flaeche2')) for (let k = 0; k < 40; k++) { const x = (zz(k, 11) * 2 - 1) * 3.4, z = -5.3 - zz(k, 12) * 2.2; if (Math.abs(x) < .9) continue; K.sp(q, ['#ffffff', '#ffd84a', '#f7a1b5'][k % 3], .03, [x, .12, z]); K.cy(q, M('#5f9a3c'), [.005, .005, .12, 4], [x, .06, z]); }
    const b = K.bake(q); g.root.add(b);
    g.root.add(Optik.wiese((x, z) => { if (Math.abs(x) > x0 - .1 || z < z0 + .1 || z > z1 - .1) return true; for (const P of STAERKEN) if (Math.hypot((x - P.x) / (P.w * .62), (z - P.z) / (P.d * .62)) < 1) return false; if (Math.hypot(x / 1.1, (z + 1.8) / .9) < 1 || (Math.abs(x) < .35 && z < -2.4)) return false; if (frei.has('teich') && Math.hypot((x + 2) / 1.5, (z - 4.6) / .95) < 1) return false; return true; }, K.col('#8cc04f'), 2400, [-x0 - 3, x0 + 3, z0 - 1, z1 + 1.5]));
  }
  // Animierte Teile, die nicht gebacken werden
  function lebendiges(g) {
    const f = g.frei, r = g.root; g.flieger = []; g.tropfen = []; g.gluehen = [];
    if (f.has('vogelhaus')) { const v = DK.vogel(); v.position.set(3.35 - .1, 1.5, -1.9 + .32); v.userData.basis = v.position.clone(); r.add(v); g.vogel = v; }
    if (f.has('schmetterlinge')) for (let k = 0; k < 4; k++) { const s = new T.Group(), c = ['#ff8fb1', '#ffd84a', '#7ad3ff', '#b88cf0'][k]; K.cp(s, '#2b2c31', [.012, .06], [0, 0, 0], [PI / 2, 0, 0]); const fl = []; for (const sd of [-1, 1]) { const w = new T.Group(); s.add(w); K.sp(w, c, .1, [sd * .06, 0, .015], [.6, .06, .5]); K.sp(w, c, .1, [sd * .05, 0, -.04], [.42, .06, .36]); fl.push([w, sd]); } s.userData = { fl, k, ziel: STAERKEN[k * 2 % 7] }; r.add(s); g.flieger.push(s); }
    if (f.has('windrad')) { const w = DK.rad(); w.position.set(2.7, 1.42, 4.76); r.add(w); g.rad = w; }
    if (f.has('brunnen')) for (let k = 0; k < 14; k++) { const m = K.sp(r, M('#bfe6ff', { transparent: true, opacity: .75, roughness: .1 }), .028, [0, 1.3, -1.8]); m.userData.t = k / 14; g.tropfen.push(m); }
    if (f.has('gluehwuermchen')) for (let k = 0; k < 22; k++) { const m = K.sp(r, M('#fff6a0', { e: '#ffe14a', emissiveIntensity: 2.2 }), .025, [0, 0, 0]); m.userData.k = k; g.gluehen.push(m); }
  }
  const DPOS = [['bank', 0, -4.35], ['vogelhaus', 3.35, -1.9], ['brunnen', 0, -1.8], ['teich', -2, 4.6], ['windrad', 2.7, 4.7], ['rosenbogen', 0, -5.05], ['apfel', -2.2, -6.4], ['kirsch', 2.3, -6.5]];
  function kanneModell() { const q = new T.Group(), c = M('#3fa7d6', { roughness: .35, metalness: .35 }); K.la(q, c, [[0, 0], [.2, 0], [.22, .05], [.2, .32], [.13, .36], [0, .36]], [0, 0, 0]); K.cy(q, c, [.025, .04, .5, 10], [.27, .26, 0], [0, 0, -.95]); K.cy(q, c, [.07, .035, .06, 12], [.48, .42, 0], [0, 0, -.95]); K.to(q, c, [.15, .025, PI * 1.1], [-.13, .3, 0], [0, 0, .5]); K.sp(q, '#ffd84a', .04, [0, .37, 0]); return q; }

  function gartenStart(g) {
    const d = gd(); g.d0 = d; g.rasen = Spiel.rasen(g.root); Spiel.sc.userData = { sky: 1, ao: .55 };
    gartenModell(g, d); lebendiges(g);
    g.pf = []; g.wack = {};
    for (const P of STAERKEN) {
      const ex = exemplare(P.k, d.z[P.k] || 0), slots = P.art === 'baum' ? SLOTB : SLOT, y = P.art === 'kraeuter' ? .31 : 0;
      ex.forEach((st, i) => { const [sx, sz] = slots[i] || [0, 0], w = new T.Group(), m = K.bake(pflanze(P.art, st, i)); m.scale.setScalar((GROSS[P.art] || 1) * (st === 0 ? 1.6 : 1)); w.add(m); w.position.set(P.x + sx * P.w * (P.art === 'baum' ? .55 : .72), y, P.z + sz * P.d * .8); w.rotation.y = (zz(i, 9) - .5) * .5; w.userData = { P, i, st, ph: zz(i + P.x, 3) * 6 }; g.root.add(w); g.pf.push(w);
        if (st >= 6) { const gl = new T.Group(); for (let k = 0; k < (st === 7 ? 6 : 3); k++) K.sp(gl, M('#fff3a8', { e: '#ffd84a', emissiveIntensity: 1.6 }), .02, [Math.cos(k * 2.1) * .25, .25 + k * .07, Math.sin(k * 2.1) * .25]); gl.position.copy(w.position); gl.userData.h = P.art === 'baum' ? .9 : P.art === 'sonnenblume' ? 1.1 : .2; g.root.add(gl); (g.glanz ||= []).push(gl); } });
    }
    g.kanne = kanneModell(); g.kanne.position.set(g.frei.has('brunnen') ? 1.15 : .55, 0, g.frei.has('brunnen') ? -1.05 : -1.5); g.kanne.rotation.y = -.6; g.root.add(g.kanne); g.kannePlatz = g.kanne.position.clone();
    g.wasser = []; for (let k = 0; k < 26; k++) { const m = K.sp(g.root, M('#9fd8ff', { transparent: true, opacity: .85, roughness: .1 }), .05, [0, -5, 0], [.7, 1.5, .7]); m.visible = false; g.wasser.push(m); }
    // Neues seit dem letzten Besuch: wachsende Beete und frisch Freigeschaltetes
    const neuDeko = DEKO.filter(x => g.frei.has(x.k) && !d.kennt.includes(x.k)), gewachsen = STAERKEN.filter(P => (d.z[P.k] || 0) > (d.stand[P.k] || 0));
    for (const P of STAERKEN) d.stand[P.k] = d.z[P.k] || 0; for (const x of neuDeko) d.kennt.push(x.k); speichern();
    g.gewachsen = gewachsen; g.neuDeko = neuDeko; g.modus = ''; leiste(g);
    if (neuDeko.length) setTimeout(() => { if (Spiel.g === g) neuKarte(g, neuDeko); }, 900);
    else if (gewachsen.length) setTimeout(() => { if (Spiel.g !== g) return; for (const P of gewachsen) Spiel.wort('Gewachsen!', v3(P.x, 1, P.z), 'lang'); Snd.gut?.(3); }, 1100);
  }
  function leiste(g, extra = '') { if (extra) Spiel.tipp('', 0); gui(`${extra}<div class="hg-unten hg-p"><button class="knopf ${g.modus === 'giessen' ? 'gelb' : 'hell'}" data-g="kanne" aria-pressed="${g.modus === 'giessen'}">${KANNE}${g.modus === 'giessen' ? 'Kanne abstellen' : 'Gießkanne'}</button><button class="knopf hell" data-g="info">${BLATT}Mein Garten</button></div>`); }
  const KANNE = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9h9v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM13 11l6-5 1.5 1.5-5.5 7M6 9a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  const BLATT = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zm0 0 7-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function pflanzKarte(g, P) {
    const d = gd(), ex = exemplare(P.k, d.z[P.k] || 0), top = Math.max(...ex), mem = (d.mem[P.k] || []).slice(-4).reverse();
    leiste(g, `<div class="hg-karte hg-p" role="dialog" aria-label="${P.p}: ${P.s}"><button class="hg-zu" data-g="zu" aria-label="Schließen">${IX}</button><div class="hg-kk"><img alt="" src="${pflanzBild(P.art)}"><span><small>${P.p}</small><b>${P.s}</b></span></div><p>${P.satz}</p>${tysonSagt(impuls(P.k), IPOSE[P.k])}<p class="hg-stufe">${STUFE[top]}${ex.length > 1 ? ' Daneben wachsen schon weitere.' : ''}</p>${mem.length ? `<h4>Gewachsen durch diese schönen Erinnerungen</h4><ul class="hg-erin">${mem.map(m => `<li>${esc(m.x || 'Eine schöne Übung')}<small>${datum(m.t)}</small></li>`).join('')}</ul>` : `<p class="hg-leise">${P.waechst} Ganz ohne Eile.</p>`}</div>`);
    Snd.klack?.();
  }
  function infoKarte(g) {
    const frei = DEKO.filter(x => g.frei.has(x.k));
    leiste(g, `<div class="hg-karte hg-p" role="dialog" aria-label="Mein Garten"><button class="hg-zu" data-g="zu" aria-label="Schließen">${IX}</button><h3>Dein Garten der Stärken</h3><p>Jede Pflanze steht für eine Stärke, die schon in dir steckt. Sie wachsen, wenn du freiwillig etwas in deiner Herz-Ecke machst. <b>Nichts verwelkt, nie.</b> Dein Garten wartet geduldig, auch nach einer langen Pause.</p><div class="hg-pflanzen">${STAERKEN.map(P => `<button class="hg-pf" data-g="pf" data-x="${P.k}"><img alt="" src="${pflanzBild(P.art)}"><b>${P.s}</b><small>${P.p}</small></button>`).join('')}</div>${frei.length ? `<h4>Schon in deinem Garten</h4><p class="hg-deko">${frei.map(x => `<span>${x.name.replace('Neuer Bereich: ', '')}</span>`).join('')}</p>` : ''}<p class="hg-leise">${frei.length < DEKO.length ? 'Es gibt noch viel zu entdecken: Bäume, Blumen und neue Gartenbereiche.' : 'Dein Garten ist ein richtiges Paradies geworden.'} Die Gießkanne ist nur zum Spaß.</p></div>`);
  }
  function neuKarte(g, l) { Snd.fanfare?.(); konfetti?.(30); const zeig = l.slice(0, 3), rest = l.length - zeig.length; leiste(g, `<div class="hg-karte hg-p hg-neu" role="dialog" aria-label="Neu in deinem Garten"><button class="hg-zu" data-g="zu" aria-label="Schließen">${IX}</button><em class="hg-band">Neu in deinem Garten</em>${zeig.map(x => `<div class="hg-neuz"><b>${x.name}</b><p>${x.satz}</p></div>`).join('')}${rest > 0 ? `<p class="hg-neumehr">und noch ${rest === 1 ? 'eine Überraschung' : rest + ' Überraschungen'} mehr. Schau dich um!</p>` : ''}<div class="hg-neufuss"><button class="knopf gelb breit" data-g="zu">Anschauen</button></div></div>`); }
  function wasserAn(g, p) { const e = Spiel.ebene(p, 0); if (!e) return; e.x = klemm(e.x, -3.6, 3.6); e.z = klemm(e.z, g.z0 + .3, g.z1 - .3); g.ziel = e; }
  function pflanzeBei(g, p) { const h = Spiel.triff(p, g.pf); if (h) { let o = h.object; while (o && !g.pf.includes(o)) o = o.parent; if (o) return o.userData.P; } const e = Spiel.ebene(p, 0); if (!e) return null; let best = null, bd = 1; for (const P of STAERKEN) { const dd = Math.hypot((e.x - P.x) / (P.w * .6), (e.z - P.z) / (P.d * .7)); if (dd < bd) { bd = dd; best = P; } } return best; }

  Spiel.neu('garten', {
    tipp: () => 'Tippe auf eine Pflanze. Sie zeigt dir eine Stärke, die in dir steckt.',
    blick: g => { const zc = (g.z0 + g.z1) / 2, tief = g.z1 - g.z0; return { von: [0, 1.05, .95], auf: [0, .35, zc + .2], w: 8.2, h: tief * .74 + 1.2, oben: .13, unten: .15 }; },
    start: gartenStart,
    step(g, dt) {
      const t = g.t;
      for (const w of g.pf) { const u = w.userData, a = g.wack[w.id] || 0; w.rotation.z = Math.sin(t * 1.4 + u.ph) * (.025 + a * .12); w.rotation.x = Math.cos(t * 1.1 + u.ph) * (.015 + a * .06); if (a) g.wack[w.id] = Math.max(0, a - dt * .9); }
      for (const gl of g.glanz || []) { gl.rotation.y += dt * .8; gl.position.y = Math.sin(t * 2 + gl.position.x) * .04 + gl.userData.h * .6; }
      for (const s of g.flieger) { const u = s.userData, P = u.ziel, a = t * .5 + u.k * 1.7, x = P.x + Math.cos(a) * 1.2, z = P.z + Math.sin(a * 1.3) * .8, y = 1 + Math.sin(t * 1.7 + u.k) * .3; s.position.set(x, y, z); s.rotation.set(0, Math.atan2(-Math.sin(a) * 1.2, Math.cos(a * 1.3) * 1.04), 0); for (const [w, sd] of u.fl) w.rotation.z = sd * Math.sin(t * 18 + u.k) * .9; if (Math.sin(t * .13 + u.k) > .995) u.ziel = STAERKEN[(STAERKEN.indexOf(P) + 3) % 7]; }
      if (g.vogel) { const b = g.vogel.userData.basis, h = Math.max(0, Math.sin(t * 5)) * (Math.sin(t * .7) > .6 ? .06 : 0); g.vogel.position.set(b.x, b.y + h, b.z); g.vogel.rotation.y = Math.sin(t * .9) * .6; }
      if (g.rad) g.rad.rotation.z -= dt * (2.5 + Math.sin(t * .4) * 1.5);
      for (const m of g.tropfen) { const u = m.userData; u.t = (u.t + dt * .7) % 1; const a = (m.id % 7) / 7 * PI * 2, r = u.t * .55; m.position.set(Math.cos(a) * r * .85, (1.18 + u.t * .5 - u.t * u.t * 1.35) * .85, -1.8 + Math.sin(a) * r * .85); }
      for (const m of g.gluehen) { const k = m.userData.k; m.position.set(Math.sin(t * .3 + k * 2.1) * 3.2, .5 + Math.sin(t * .8 + k) * .35 + (k % 3) * .25, (g.z0 + g.z1) / 2 + Math.cos(t * .23 + k * 1.3) * (g.z1 - g.z0) * .42); m.material.emissiveIntensity = 1.2 + Math.sin(t * 3 + k) * 1; }
      // Gießkanne: folgt dem Finger, kippt beim Gießen, Tropfen fallen
      const kn = g.kanne, giesst = g.modus === 'giessen' && g.druck && g.ziel;
      if (g.modus === 'giessen' && g.ziel) { kn.position.lerp(v3(g.ziel.x - .75, 1.25, g.ziel.z + .1), Math.min(1, dt * 10)); kn.rotation.set(0, 0, giesst ? -.55 : -.1); kn.scale.setScalar(Math.min(1.7, kn.scale.x + dt * 3)); }
      else if (g.modus !== 'giessen') { kn.position.lerp(g.kannePlatz, Math.min(1, dt * 6)); kn.rotation.set(0, -.6, 0); kn.scale.setScalar(Math.max(1, kn.scale.x - dt * 3)); }
      kn.updateMatrixWorld(); const spitze = v3(.5, .43, 0).applyMatrix4(kn.matrixWorld);
      for (const m of g.wasser) { const u = m.userData; if (!m.visible) { if (giesst && Math.random() < dt * 30) { m.visible = true; m.position.copy(spitze); u.v = v3(.6 + Math.random() * .5, .3, (Math.random() - .5) * .5); } continue; } u.v.y -= dt * 7; m.position.addScaledVector(u.v, dt); if (m.position.y < .02) m.visible = false; }
      if (giesst) { for (const w of g.pf) if (Math.hypot(w.position.x - g.ziel.x, w.position.z - g.ziel.z) < .75) g.wack[w.id] = Math.min(1, (g.wack[w.id] || 0) + dt * 3); g.plaetsch = (g.plaetsch || 0) - dt; if (g.plaetsch < 0) { g.plaetsch = 1.6; Snd.wasser?.(); const nah = STAERKEN.some(P => Math.hypot(P.x - g.ziel.x, P.z - g.ziel.z) < 1.3); if (nah && Math.random() < .6) Spiel.wort(eins(['Ahh, frisch!', 'Danke!', 'Wie schön!', 'Plitsch!', 'Mmh!']), v3(g.ziel.x, 1.2, g.ziel.z)); } }
    },
    down(g, p) { if (g.modus === 'giessen') { g.druck = true; wasserAn(g, p); return; } g.tap = { x: p.x, y: p.y }; },
    move(g, p) { if (g.modus === 'giessen') wasserAn(g, p); },
    up(g, p) { if (g.modus === 'giessen') { g.druck = false; return; } if (!g.tap || Math.hypot(p.x - g.tap.x, p.y - g.tap.y) > 14) return; g.tap = null; const h = Spiel.triff(p, g.pf); if (!h) { const e = Spiel.ebene(p, 0); if (e) for (const [k, x, z] of DPOS) if (g.frei.has(k) && Math.hypot(e.x - x, e.z - z) < 1) { const x2 = DEKO.find(y => y.k === k); Snd.klack?.(); return leiste(g, `<div class="hg-karte hg-p" role="dialog" aria-label="${x2.name}"><button class="hg-zu" data-g="zu" aria-label="Schließen">${IX}</button><h3>${x2.name}</h3><p>${x2.satz}</p></div>`); } } const P = pflanzeBei(g, p); if (P) pflanzKarte(g, P); },
    knopf(g, w, el) {
      if (w === 'kanne') { g.modus = g.modus === 'giessen' ? '' : 'giessen'; g.ziel = null; g.druck = false; leiste(g); Spiel.tipp(g.modus ? 'Zieh mit dem Finger über die Pflanzen. Gießen ist nur zum Spaß, wachsen tun sie durch deine Übungen.' : 'Tippe auf eine Pflanze.', 5200); Snd.klack?.(); }
      else if (w === 'info') infoKarte(g); else if (w === 'zu') leiste(g); else if (w === 'pf') pflanzKarte(g, SK[el.dataset.x]);
    },
  });
  function gartenBild() { return World.foto('hg-garten-vorschau', () => { const q = new T.Group(); K.sp(q, M('#7fbf4f', { roughness: 1 }), .5, [0, -.04, 0], [3.2, .12, 2.2]); [['baum', -.75, -.35, 6], ['sonnenblume', .55, -.4, 6], ['rose', -.55, .45, 6], ['tulpe', .25, .35, 6], ['tulpe', .5, .55, 5], ['gaensebluemchen', .05, .7, 6], ['klee', .95, .2, 6]].forEach(([a, x, z, s], i) => { const p = pflanze(a, s, i); p.position.set(x, 0, z); q.add(p); }); return q; }, { px: 320 }); }

  // =====================================================================
  // 05.2 SCHWESTERN-SCHATZTRUHE
  // =====================================================================
  const ANFAENGE = ['Das finde ich toll an dir:', 'Danke möchte ich dir sagen für', 'Ein schöner Moment heute mit dir war,', 'Das kannst du besonders gut:', 'Ich bin stolz auf dich, weil', 'Das mache ich besonders gerne mit dir:', 'Ich wünsche dir', 'Du bist eine tolle Schwester, weil', 'Meine schönste Erinnerung mit dir ist',
    'Ich musste lachen, als du', 'Du hast mir geholfen, als', 'Mit dir zusammen macht es Spaß,', 'Ich hab dich lieb, weil', 'Heute denke ich an dich, weil', 'Ich mag, wie du', 'Du bist mutig, weil', 'Das möchte ich bald mit dir machen:', 'Ich bewundere an dir,', 'Weißt du noch, als', 'Du machst mich froh, wenn', 'Ein Witz für dich:', 'Ich bin froh, dass du meine Schwester bist, weil'];
  // Jedes Mal 6 Anfänge zeigen: die am längsten nicht benutzten zuerst (gemerkt in Herz.daten('truhe').anfL)
  function anfWahl() { const L = td().anfL || [], r = ANFAENGE.map((a, i) => [L.lastIndexOf(i), Math.random(), i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); return r.slice(0, 6).map(x => x[2]); }
  // Vorbereitete Grußkarten der Familie: kommen nach und nach in die Truhe (etwa alle drei Tage eine). {name} = die Spielerin.
  // Bewusst allgemein und lieb formuliert, als Gruß erkennbar, ohne erfundene Erlebnisse, Pläne oder Aussagen über echte Personen.
  // Reihenfolge nicht ändern: die Nummer ist die Kennung (fam-<nr>) schon gesammelter Grüße.
  const FAM = [
    ['mareike', 'beide', 'Liebe Grüße zum Start in deine Schatztruhe, {name}! Hier sammeln sich liebe Worte. Hab dich lieb!'],
    ['lars', 'beide', 'Ein lieber Gruß für dich, {name}: Schön, dass es dich gibt, genau so, wie du bist.'],
    ['dagmar', 'beide', 'Ein dicker Drücker und ganz liebe Grüße für dich, {name}!'],
    ['mareike', 'johanna', 'Liebe Grüße, Johanna! Deine Wünsche sind wichtig. Du darfst sie immer sagen.'],
    ['mareike', 'paulina', 'Liebe Grüße, Paulina! Alle Gefühle dürfen da sein. Du bist lieb gehabt, auch an wilden Tagen.'],
    ['fanny', 'beide', 'Sonnige Grüße für dich, {name}! Bleib so bunt, wie du bist.'],
    ['ulrich', 'beide', 'Ein fröhlicher Gruß für dich, {name}! Ich wünsche dir heute viel zum Lachen.'],
    ['lars', 'johanna', 'Ein Gruß für dich, Johanna: Nein sagen ist erlaubt. Das ist ganz schön mutig.'],
    ['lars', 'paulina', 'Ein Gruß für dich, Paulina: Gefühle sind wie Wetter. Sie kommen und gehen, und alle dürfen da sein.'],
    ['mareike', 'beide', 'Liebe Grüße, {name}! Du musst nicht perfekt sein. Du bist gut so, wie du bist.'],
    ['dagmar', 'johanna', 'Liebe Grüße, Johanna! Du bist oft für andere da. Denk daran: Du bist auch wichtig.'],
    ['fanny', 'paulina', 'Liebe Grüße, Paulina! In dir steckt viel Kraft und ganz viel Herz.'],
    ['ulrich', 'beide', 'Ein lieber Gruß, {name}: Um Hilfe bitten ist klug und mutig zugleich.'],
    ['dagmar', 'beide', 'Liebe Grüße, {name}! Fehler gehören zum Lernen dazu. Das geht allen Menschen so.'],
    ['ulrich', 'paulina', 'Liebe Grüße, Paulina! Ich wünsche dir einen Tag mit deinem glutenfreien Lieblingsessen.'],
    ['ulrich', 'johanna', 'Liebe Grüße, Johanna! Du darfst stolz auf dich sein.'],
    ['lars', 'beide', 'Ein Gruß für dich, {name}: Deine Meinung ist wichtig. Du darfst sie sagen.'],
    ['mareike', 'beide', 'Liebe Grüße, {name}! Ich wünsche dir einen Tag voller kleiner Freuden.'],
    ['fanny', 'beide', 'Liebe Grüße, {name}! Eine Pause ist manchmal genau das Richtige.'],
    ['dagmar', 'beide', 'Liebe Grüße, {name}! Wenn dich etwas bedrückt, darfst du es immer einem Erwachsenen erzählen, dem du vertraust.'],
    ['lars', 'beide', 'Ein dicker Gruß für dich, {name}! Hab einen schönen Tag.'],
    ['mareike', 'beide', 'Liebe Grüße, {name}! Danke, dass es dich gibt.'],
    ['fanny', 'beide', 'Fröhliche Grüße, {name}! Wenn du Lust hast, sing heute mal dein Lieblingslied.'],
    ['ulrich', 'beide', 'Liebe Grüße, {name}! Ich wünsche dir einen schönen Tag.'],
    ['lars', 'beide', 'Ein Gruß für dich, {name}: Du darfst Fehler machen. Daraus lernt man am meisten.'],
    ['mareike', 'johanna', 'Liebe Grüße, Johanna! Du darfst auch mal zuerst an dich denken.'],
    ['mareike', 'paulina', 'Liebe Grüße, Paulina! Auch wenn du wütend bist, hab ich dich genauso lieb.'],
    ['ulrich', 'beide', 'Ein lieber Gruß, {name}! Neugierig sein ist eine tolle Eigenschaft.'],
    ['fanny', 'beide', 'Bunte Grüße, {name}! Tanz heute mal, wenn keiner guckt. Oder wenn alle gucken.'],
    ['dagmar', 'beide', 'Liebe Grüße, {name}! Du bist ein ganz besonderer Mensch.'],
    ['lars', 'paulina', 'Ein Gruß für dich, Paulina: Durchatmen ist wie ein kleiner Urlaub für den Kopf.'],
    ['lars', 'johanna', 'Ein Gruß für dich, Johanna: Deine Ideen sind wichtig. Sag sie ruhig laut.'],
    ['mareike', 'beide', 'Liebe Grüße, {name}! Ich bin stolz auf dich, einfach so.'],
    ['ulrich', 'beide', 'Liebe Grüße, {name}! Auch kleine Schritte bringen dich ans Ziel.'],
    ['fanny', 'johanna', 'Liebe Grüße, Johanna! Du hast ein großes Herz. Das darfst du auch für dich benutzen.'],
    ['dagmar', 'paulina', 'Liebe Grüße, Paulina! Gefühle zeigen ist stark.'],
    ['lars', 'beide', 'Ein Gruß für dich, {name}: Heute ist ein guter Tag, um ein bisschen albern zu sein.'],
    ['mareike', 'beide', 'Liebe Grüße, {name}! Wenn dich etwas beschäftigt, darfst du immer damit zu mir kommen.'],
    ['fanny', 'beide', 'Liebe Grüße, {name}! Du bist wie ein Regenbogen: viele Farben, alle schön.'],
    ['ulrich', 'beide', 'Liebe Grüße, {name}! Ein bisschen frische Luft macht den Kopf oft wieder frei.'],
    ['dagmar', 'beide', 'Liebe Grüße, {name}! Ich drück dich ganz fest.'],
  ];
  const PAPIER = { johanna: '#e6f0ff', paulina: '#ffe9f1', mareike: '#fff3d6', papa: '#eaf1e0', dagmar: '#efe6ff', ulrich: '#e4f5e6', lars: '#e6f6ff', fanny: '#ffe6f6' };
  const POSTKEY = SPK + 'truhe';
  const lokalPost = () => { try { return JSON.parse(localStorage.getItem(POSTKEY) || '[]'); } catch { return []; } };
  const lokalLege = m => { try { const l = lokalPost(); if (!l.some(x => x.id === m.id)) l.push(m); localStorage.setItem(POSTKEY, JSON.stringify(l.slice(-400))); } catch {} };
  const online = () => typeof Netz !== 'undefined' && Netz.an && !!Netz.truheSende;
  function td() { const d = Herz.daten('truhe'); d.briefe ||= []; d.raus ||= []; d.fam ||= {}; return d; }
  // Familienbriefe: der erste sofort, danach etwa alle drei Tage einer
  function familie(d) {
    const f = d.fam, h = tagNr(); f.ab ??= h; f.n ||= 0; const l = FAM.map((x, i) => [x, i]).filter(([x]) => x[1] === 'beide' || x[1] === S.wer), soll = Math.min(l.length, 1 + Math.floor((h - f.ab) / 3)); let neu = 0;
    while (f.n < soll) { const [[von, , txt], i] = l[f.n++]; const id = 'fam-' + i; if (!d.briefe.some(b => b.id === id)) { d.briefe.push({ id, von, txt: txt.replace('{name}', S.name || name(S.wer)), t: Date.now() + neu, neu: 1 }); neu++; } }
    return neu;
  }
  // Alles einsammeln, was für mich da ist: aus dem Netz, vom selben Gerät und von der Familie. Gesehenes bleibt für immer.
  function abholen() {
    if (!window.S || !S.wer) return 0; const d = td(), da = new Set([...d.briefe.map(b => b.id), ...d.raus.map(b => b.id)]); let neu = 0, geaendert = false;
    const netz = typeof Netz !== 'undefined' ? Netz.truhe || [] : [];
    for (const m of [...netz, ...lokalPost()]) {
      const r = d.raus.find(b => b.id === m.id); if (r) { if (netz.includes(m) && !m.unterwegs && r.wartet) { delete r.wartet; geaendert = true; } if (netz.includes(m) && !m.unterwegs && !r.da) { r.da = 1; geaendert = true; } continue; }
      if (da.has(m.id)) continue; da.add(m.id);
      if (m.von === S.wer) { d.raus.push({ id: m.id, an: m.an, txt: String(m.txt).slice(0, 200), t: m.t, da: 1 }); geaendert = true; continue; }
      if (m.an !== S.wer && m.an !== 'beide') continue;
      d.briefe.push({ id: m.id, von: m.von, txt: String(m.txt).slice(0, 200), t: m.t || Date.now(), neu: 1 }); neu++;
    }
    for (const b of d.briefe) { const i = /^fam-(\d+)$/.exec(b.id)?.[1], f = i != null && FAM[+i]; if (!f) continue; const txt = f[2].replace('{name}', S.name || name(S.wer)); if (b.txt !== txt || b.von !== f[0]) { b.txt = txt; b.von = f[0]; geaendert = true; } }
    neu += familie(d); d.briefe.sort((a, b) => a.t - b.t); if (neu || geaendert) speichern(); return neu;
  }
  // Wartende Briefchen losschicken, sobald Internet da ist
  async function nachsenden() { if (!online() || !window.S) return; const d = td(); let ok = false; for (const r of d.raus) if (r.wartet) { const id = await Netz.truheSende(r.txt, r.an, S.wer, r.id); if (id) { delete r.wartet; ok = true; } } if (ok) speichern(); const fw = famWarte(); if (fw.length) { const rest = []; for (const m of fw) if (!(await Netz.truheSende(m.txt, m.an, m.von, m.id))) rest.push(m); famWarteSetze(rest); } }
  const ungelesen = () => window.S?.wer ? td().briefe.filter(b => b.neu).length : 0;
  // Während der Einführung und bis nach dem nächsten Spiel meldet sich niemand. Das Briefchen bleibt liegen und wird danach gemeldet.
  const still = () => typeof Einf !== 'undefined' && Einf.ruhig();
  window.truheNeu = () => { if (still() && Spiel.g?.id !== 'truhe') return; const n = abholen(); const g = Spiel.g; if (g?.id === 'truhe') { zettelNeu(g); if (g.ansicht === 'alle') alleBriefe(g); } if (n) { Snd.gut?.(5); Snd.buzz?.(30); toast(n > 1 ? 'Neue Briefchen in deiner Schatztruhe!' : 'Ein neues Briefchen in deiner Schatztruhe!'); } };
  // Familienbriefe und Briefchen vom selben Gerät auch ohne Netz bemerken, ganz leise im Hintergrund
  setInterval(() => { if (window.S?.wer && $('modal')?.hidden && !Spiel.g && !still()) { const n = abholen(); if (n) toast('Ein neues Briefchen liegt in deiner Schatztruhe.'); nachsenden(); } }, 45000);

  function truheModell() {
    const q = new T.Group(), H = M(HOLZ), D = M(HOLZD), Gd = K.GOLD;
    K.bx(q, H, [2, .9, 1.25], [0, .55, 0], undefined, .05); K.bx(q, D, [2.08, .12, 1.33], [0, .1, 0], undefined, .03); K.bx(q, D, [2.06, .07, 1.31], [0, .98, 0], undefined, .02);
    for (const x of [-.68, .68]) K.bx(q, Gd, [.12, .94, 1.29], [x, .55, 0], undefined, .02); for (const x of [-.95, .95]) for (const z of [-.6, .6]) K.sp(q, Gd, .07, [x, .07, z]);
    K.bx(q, Gd, [.36, .38, .05], [0, .76, .64], undefined, .03); herzForm(q, M('#e0394f', { roughness: .3 }), .13, [0, .78, .675]);
    K.bx(q, M('#a3243b', { roughness: 1 }), [1.86, .02, 1.1], [0, 1.02, 0], undefined, .01);
    const lid = new T.Group(); lid.position.set(0, 1.02, -.625); q.add(lid); const geo = new T.CylinderGeometry(.625, .625, 2, 28, 1, false, 0, PI); geo.rotateZ(PI / 2);
    const dk = new T.Mesh(geo, H); dk.scale.set(1, .6, 1); dk.position.set(0, 0, .625); dk.castShadow = true; lid.add(dk);
    for (const x of [-.68, .68]) { const b = new T.Mesh(new T.CylinderGeometry(.645, .645, .12, 28, 1, false, 0, PI).rotateZ(PI / 2), Gd); b.scale.set(1, .6, 1); b.position.set(x, 0, .63); lid.add(b); }
    const innen = new T.Mesh(new T.PlaneGeometry(1.95, 1.2), M('#c23a54', { roughness: 1 })); innen.rotation.x = PI / 2; innen.position.set(0, -.005, .625); lid.add(innen);
    const glanz = new T.Mesh(new T.PlaneGeometry(1.8, 1.05), new T.MeshBasicMaterial({ color: K.col('#ffe7a0'), transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending })); glanz.rotation.x = -PI / 2; glanz.position.set(0, 1.05, 0); q.add(glanz);
    q.userData = { lid, glanz }; return q;
  }
  function zettelModell(b) {
    const q = new T.Group(), c = PAPIER[b.von] || '#fff3d6', dunkel = '#' + new T.Color(c).multiplyScalar(.86).getHexString();
    K.bx(q, M(c, { roughness: .9 }), [.5, .34, .025], [0, 0, 0], undefined, .01); K.ex(q, M(dunkel, { roughness: .9 }), [[-.24, .165], [.24, .165], [0, -.03]], .006, 0, [0, 0, .016]);
    herzForm(q, M(b.von === 'johanna' || b.von === 'paulina' ? '#e0394f' : '#f0a020', { roughness: .35 }), .06, [0, -.02, .03], [0, 0, 0], .02);
    if (b.neu) { const s = K.sp(q, M('#fff3a8', { e: '#ffd84a', emissiveIntensity: 1.8 }), .03, [.22, .15, .03]); q.userData.stern = s; }
    q.userData.b = b; return q;
  }
  function zettelNeu(g) {
    for (const z of g.zettel || []) { g.root.remove(z); K.trash(z); } const l = td().briefe.slice(-8).reverse(); g.zettel = l.map((b, i) => { const z = zettelModell(b), reihe = i < 4 ? 0 : 1, n = reihe ? l.length - 4 : Math.min(4, l.length), k = reihe ? i - 4 : i; z.userData.ziel = v3((k - (n - 1) / 2) * .64, 1.8 + reihe * .52 - Math.abs(k - (n - 1) / 2) * .06, .6 - reihe * .15); z.userData.rz = (k - (n - 1) / 2) * -.08; z.userData.verz = i * .12; z.position.set(0, .9, 0); z.scale.setScalar(.01); g.root.add(z); return z; });
  }
  function truheLeiste(g, extra = '') { if (extra) Spiel.tipp('', 0); const n = ungelesen(); gui(`${extra}<div class="hg-unten hg-p"><button class="knopf gelb" data-g="schreib">${STIFT}Briefchen schreiben</button><button class="knopf hell" data-g="alle">${BRIEF}Alle${n ? `<i class="hg-punkt" aria-label="neue Briefchen"></i>` : ''}</button></div>`); }
  const STIFT = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  const BRIEF = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 6h18v12H3zM3 6l9 7 9-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  function briefZeigen(g, b) {
    g.ansicht = 'brief'; g.briefNr = (g.briefNr || 0) + 1; const war = b.neu; if (b.neu) { delete b.neu; speichern(); } const vonIhr = b.von === S.wer;
    truheLeiste(g, `<div class="hg-brief hg-p" role="dialog" aria-label="Briefchen von ${esc(name(b.von))}" style="--papier:${PAPIER[b.von] || '#fff3d6'}"><button class="hg-zu" data-g="zurueck" aria-label="Zurück">${IX}</button><div class="hg-von">${pbild(b.von)}<span><small>${vonIhr ? 'Von dir an ' + esc(name(b.an)) : (istGruss(b) ? 'Ein Gruß von ' : 'Von ') + esc(name(b.von))}</small><b>${datum(b.t)}</b></span></div><p class="hg-text">${esc(b.txt)}</p><button class="knopf gruen breit" data-g="zurueck">${war ? 'Wie schön!' : 'Zurück in die Truhe'}</button></div>`);
    if (war) { Snd.gut?.(4); for (const z of g.zettel) if (z.userData.b === b && z.userData.stern) { z.remove(z.userData.stern); z.userData.stern = null; } }
    if (!vonIhr && /^fam-/.test(b.id) && typeof Familie !== 'undefined' && S.ton) { const nr = g.briefNr; setTimeout(() => { const e = document.querySelector('.hg-brief .hg-text'); if (e && Spiel.g === g && g.ansicht === 'brief' && g.briefNr === nr && e.textContent === b.txt) Familie.lies(b.von, b.txt, { el: e, wo: 'briefchen' }); }, war ? 450 : 150); } // Familiengruß mit echter Stimme, nur wenn noch genau dieser Brief offen ist
  }
  function alleBriefe(g) {
    g.ansicht = 'alle'; const d = td(), fuer = d.briefe.slice().reverse(), von = d.raus.slice().reverse(), st = r => r.wartet ? 'wartet auf Internet' : r.da ? 'angekommen' : 'unterwegs';
    const karte = (b, i, mein) => `<button class="hg-zettel ${b.neu ? 'neu' : ''}" data-g="${mein ? 'meinbrief' : 'brief'}" data-x="${b.id}" style="--papier:${PAPIER[mein ? S.wer : b.von] || '#fff3d6'};--dreh:${(zz(i, 2) - .5) * 3}deg">${pbild(mein ? b.an === 'beide' ? schwester() : b.an : b.von)}<span><small>${mein ? 'An ' + esc(name(b.an)) + ' · ' + st(b) : (istGruss(b) ? 'Gruß von ' : 'Von ') + esc(name(b.von))} · ${datum(b.t)}</small>${esc(b.txt)}</span></button>`;
    truheLeiste(g, `<div class="hg-karte hg-p hg-alle" role="dialog" aria-label="Alle Briefchen"><button class="hg-zu" data-g="zurueck" aria-label="Schließen">${IX}</button><h3>Deine Schatztruhe</h3>${fuer.length ? `<div class="hg-stapel">${fuer.map((b, i) => karte(b, i, 0)).join('')}</div>` : '<p class="hg-leise">Noch leer. Bald kommt das erste Briefchen.</p>'}${von.length ? `<h4>Von dir verschickt</h4><div class="hg-stapel">${von.map((b, i) => karte(b, i + 3, 1)).join('')}</div>` : ''}<button class="hg-eltern" data-g="eltern">${SCHLOSS}<span>Für Eltern und Familie<small>Ein liebes Briefchen in die Truhe legen</small></span></button></div>`);
  }
  function schreiben(g, anf = g.anf ?? (g.anfZeig ||= anfWahl())[0]) {
    const zeig = g.anfZeig ||= anfWahl(); if (anf >= 0 && !zeig.includes(anf)) zeig[0] = anf;
    g.ansicht = 'schreib'; g.anf = anf; const o = schwester(), A = anf >= 0 ? ANFAENGE[anf] : '', alt = $('hg-text')?.value || '', max = 200 - (A ? A.length + 1 : 0);
    truheLeiste(g, `<div class="hg-karte hg-p hg-schreib" role="dialog" aria-label="Briefchen an ${name(o)}"><button class="hg-zu" data-g="zurueck" aria-label="Schließen">${IX}</button><div class="hg-von">${Fig.bild(o)}<span><small>Ein liebes Briefchen</small><b>an ${name(o)}</b></span></div>
      ${online() ? `<p class="hg-live"><i></i>Kommt gleich in ${name(o)}s Truhe an.</p>` : `<p class="hg-offline">Gerade ohne Internet: Dein Briefchen wartet sicher hier. Auf diesem Gerät findet ${name(o)} es gleich in ihrer Truhe, sonst fliegt es los, sobald ihr wieder über den Claude-Link spielt.</p>`}
      <p class="hg-klein">Wähle einen Anfang:</p><div class="hg-anf">${zeig.map(i => [ANFAENGE[i], i]).map(([a, i]) => `<button class="hg-chip ${i === anf ? 'an' : ''}" data-g="anf" data-x="${i}" aria-pressed="${i === anf}">${a.replace(/[:,]$/, ' …')}</button>`).join('')}<button class="hg-chip ${anf < 0 ? 'an' : ''}" data-g="anf" data-x="-1" aria-pressed="${anf < 0}">Eigener Anfang</button></div>
      <label class="hg-feld" style="--papier:${PAPIER[S.wer]}">${A ? `<b>${A}</b>` : ''}<textarea id="hg-text" maxlength="${max}" rows="3" placeholder="${A ? '… schreib hier weiter' : 'Schreib hier dein Briefchen'}" aria-label="Dein Briefchen">${esc(alt.slice(0, max))}</textarea><small id="hg-rest"></small></label>
      <div class="hg-zeile"><button class="knopf hell" data-g="zurueck">Abbrechen</button><button class="knopf gruen" data-g="senden">In die Truhe legen</button></div></div>`);
    const t = $('hg-text'), rest = () => { $('hg-rest').textContent = `noch ${max - t.value.length} Zeichen`; }; t.addEventListener('input', rest); rest();
  }
  async function senden(g) {
    const t = $('hg-text'), A = g.anf >= 0 ? ANFAENGE[g.anf] : '', rein = (t?.value || '').replace(/\s+/g, ' ').trim(); if (rein.length < 2) { Snd.klack?.(); t?.focus(); return toast(A ? 'Schreib noch, wie es weitergeht.' : 'Schreib noch ein paar liebe Worte.'); }
    if (g.sendet) return; g.sendet = true; const txt = ((A ? A + ' ' : '') + rein).slice(0, 200), an = schwester(), id = Date.now() + '-' + Math.random().toString(36).slice(2, 7), r = { id, an, txt, t: Date.now() };
    const d = td(); d.raus.push(r); lokalLege({ id, von: S.wer, an, txt, t: r.t }); let ok = false;
    if (online()) ok = !!(await Netz.truheSende(txt, an, S.wer, id)); if (!ok) r.wartet = 1; else r.da = 1;
    Herz.erinnere('truhe', 'Liebes Briefchen an ' + name(an)); if (A) { const L = d.anfL ||= []; L.push(g.anf); if (L.length > 40) L.shift(); } g.sendet = false; g.anf = undefined; g.anfZeig = null; g.ansicht = '';
    // Briefchen fliegt sichtbar in die Truhe
    const z = zettelModell({ von: S.wer }); z.position.set(0, 2.6, 1.6); z.userData.flug = 0; g.root.add(z); g.flug = z; offen(g, true);
    Snd.gut?.(5); Snd.buzz?.(25); truheLeiste(g); toast(ok ? `Dein Briefchen ist auf dem Weg zu ${name(an)}!` : `Dein Briefchen liegt sicher bereit für ${name(an)}.`);
  }
  // ---------- Familie schreibt: Mama, Papa, Oma, Opa, Onkel Lars und Tante Fanny legen ein liebes Briefchen in die Truhe ----------
  // Versteckt hinter einer kleinen Rechenfrage für Erwachsene, damit die Kinder es nicht aus Versehen benutzen.
  const ERW = ['mareike', 'papa', 'dagmar', 'ulrich', 'lars', 'fanny'], FWARTE = SPK + 'truhe-fam-warte';
  const SCHLOSS = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';
  const istGruss = b => /^fam-\d+$/.test(String(b.id));
  function famWarte() { try { return JSON.parse(localStorage.getItem(FWARTE) || '[]'); } catch { return []; } }
  function famWarteSetze(l) { try { localStorage.setItem(FWARTE, JSON.stringify(l.slice(-50))); } catch {} }
  function elternFrage(g, falsch) {
    g.ansicht = 'eltern'; if (!g.frage || falsch) g.frage = [12 + Math.floor(Math.random() * 8), 6 + Math.floor(Math.random() * 4)]; const [a, b] = g.frage;
    truheLeiste(g, `<div class="hg-karte hg-p hg-schreib" role="dialog" aria-label="Für Eltern und Familie"><button class="hg-zu" data-g="zurueck" aria-label="Schließen">${IX}</button><h3>Für Eltern und Familie</h3><p>Hier legen Mama, Papa, Oma, Opa, Onkel Lars und Tante Fanny ein liebes Briefchen in die Truhe. Zuerst eine kleine Frage für Erwachsene:</p>
      <label class="hg-frage"><span>Was ist ${a} × ${b}?</span><input id="hg-antwort" type="text" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Antwort auf die Rechenfrage"></label>${falsch ? '<p class="hg-hinweis" role="status">Das passt noch nicht. Hier ist eine neue Frage.</p>' : ''}
      <div class="hg-zeile"><button class="knopf hell" data-g="zurueck">Zurück</button><button class="knopf gruen" data-g="eltern-ok">Weiter</button></div></div>`);
    $('hg-antwort')?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); elternPruefe(g); } });
  }
  function elternPruefe(g) {
    const roh = ($('hg-antwort')?.value || '').replace(/\D/g, ''), [a, b] = g.frage || [0, 0]; if (!roh) { $('hg-antwort')?.focus(); return; }
    if (+roh === a * b) { g.frage = null; Snd.gut?.(3); familieSchreiben(g); } else { Snd.klack?.(); elternFrage(g, true); }
  }
  function familieSchreiben(g) {
    const alt = g.ansicht === 'familie' ? $('hg-text')?.value || '' : ''; g.ansicht = 'familie'; g.fvon ||= 'mareike'; g.fan ||= 'beide';
    const chip = (art, w, txt) => `<button class="hg-chip ${g[art] === w ? 'an' : ''}" data-g="${art}" data-x="${w}" aria-pressed="${g[art] === w}">${txt}</button>`;
    truheLeiste(g, `<div class="hg-karte hg-p hg-schreib hg-fam" role="dialog" aria-label="Familie schreibt"><button class="hg-zu" data-g="zurueck" aria-label="Schließen">${IX}</button><h3>Familie schreibt</h3>
      <p class="hg-klein">Wer schreibt?</p><div class="hg-anf">${ERW.map(w => chip('fvon', w, name(w))).join('')}</div>
      <p class="hg-klein">An wen?</p><div class="hg-anf">${chip('fan', 'johanna', 'Johanna')}${chip('fan', 'paulina', 'Paulina')}${chip('fan', 'beide', 'Beide')}</div>
      <label class="hg-feld" style="--papier:${PAPIER[g.fvon] || '#fff3d6'}"><textarea id="hg-text" maxlength="200" rows="2" placeholder="Zum Beispiel: Ich hab dich lieb!" aria-label="Liebes Briefchen der Familie">${esc(alt.slice(0, 200))}</textarea><small id="hg-rest"></small></label>
      ${online() ? '<p class="hg-live"><i></i>Kommt gleich in der Truhe an.</p>' : '<p class="hg-offline">Keine Verbindung: Hier liegt es sofort in der Truhe, aufs andere Handy fliegt es später.</p>'}
      <div class="hg-zeile"><button class="knopf hell" data-g="zurueck">Abbrechen</button><button class="knopf gruen" data-g="fsenden">In die Truhe legen</button></div></div>`);
    const t = $('hg-text'), rest = () => { $('hg-rest').textContent = `noch ${200 - t.value.length} Zeichen`; }; t.addEventListener('input', rest); rest();
  }
  async function famSenden(g) {
    const t = $('hg-text'), txt = (t?.value || '').replace(/\s+/g, ' ').trim().slice(0, 200); if (txt.length < 2) { Snd.klack?.(); t?.focus(); return toast('Schreib noch ein paar liebe Worte.'); }
    if (g.sendet) return; g.sendet = true; const von = g.fvon, an = g.fan, m = { id: 'f' + Date.now() + '-' + Math.random().toString(36).slice(2, 7), von, an, txt, t: Date.now() };
    lokalLege(m); let ok = false; if (online()) ok = !!(await Netz.truheSende(txt, an, von, m.id)); if (!ok) famWarteSetze([...famWarte(), m]);
    g.sendet = false; g.ansicht = ''; g.zurueckAlle = 0; abholen(); zettelNeu(g);
    const z = zettelModell({ von }); z.position.set(0, 2.6, 1.6); z.userData.flug = 0; g.root.add(z); g.flug = z; offen(g, true);
    Snd.gut?.(5); truheLeiste(g); toast(`Das Briefchen von ${name(von)} an ${an === 'beide' ? 'Johanna und Paulina' : name(an)} liegt in der Truhe.`);
  }
  function offen(g, an) { if (g.auf === an) return; g.auf = an; g.offenT = 0; if (an) { Snd.wusch?.(); setTimeout(() => Snd.gut?.(3), 250); } }

  Spiel.neu('truhe', {
    tipp: g => ungelesen() ? 'Die Truhe leuchtet! Tippe darauf, da ist etwas Neues drin.' : 'Tippe auf die Truhe, um sie zu öffnen.',
    blick: () => ({ von: [0, .42, 1], auf: [0, 1.35, .1], w: 2.9, h: 3.1, oben: .15, unten: .2 }),
    start(g) {
      Spiel.zimmer(g.root, { wand: '#f4d9dd', art: 'punkte', boden: '#c99b5f', w: 9, d: 7 }); Spiel.sc.userData = { sky: 0, ao: .5 };
      const deko = new T.Group(); K.cy(deko, M('#f7c6cf', { roughness: 1 }), [1.9, 1.9, .03, 40], [0, .015, .3]); K.to(deko, M('#e98aa0', { roughness: 1 }), [1.75, .05], [0, .03, .3], [PI / 2, 0, 0]);
      for (let k = 0; k < 11; k++) { const x = -3 + k * .6, y = 3.4 - Math.sin(k / 10 * PI) * .4; herzForm(deko, M(['#ef5d7a', '#ffd84a', '#7ad3ff', '#9cf08a'][k % 4], { roughness: .6 }), .17, [x, y, -3.35], [0, 0, 0], .02); } for (const s of [-1, 1]) { K.la(deko, M('#e98d78'), [[0, 0], [.22, 0], [.27, .4], [0, .4]], [s * 2.2, 0, -1.3]); K.sp(deko, '#4f9c40', .3, [s * 2.2, .62, -1.3]); }
      g.root.add(K.bake(deko)); g.truhe = truheModell(); g.root.add(g.truhe);
      g.funken = []; for (let k = 0; k < 16; k++) { const m = K.sp(g.root, M('#fff3a8', { e: '#ffd84a', emissiveIntensity: 2 }), .022, [0, 0, 0]); m.userData.k = k; g.funken.push(m); }
      abholen(); nachsenden(); zettelNeu(g); g.auf = false; g.winkel = 0; g.ansicht = ''; truheLeiste(g);
    },
    step(g, dt) {
      const t = g.t, n = ungelesen(), u = g.truhe.userData; g.offenT = (g.offenT || 0) + dt;
      const ziel = g.auf ? -1.95 : 0; g.winkel += (ziel - g.winkel) * Math.min(1, dt * (g.auf ? 4.5 : 6)); u.lid.rotation.x = g.winkel + (!g.auf && n ? Math.max(0, Math.sin(t * 3)) * -.05 : 0);
      u.glanz.material.opacity = g.auf ? Math.min(.75, g.offenT * 1.2) * (.8 + Math.sin(t * 2.4) * .2) : n ? .15 + Math.sin(t * 4) * .1 : 0;
      for (const m of g.funken) { const k = m.userData.k, p = (t * .35 + k / 16) % 1; m.visible = g.auf || n > 0; m.position.set(Math.sin(k * 2.3 + t * .6) * .8 * (1 - p * .4), 1.05 + p * (g.auf ? 2 : .6), Math.cos(k * 1.7) * .4); m.scale.setScalar(1 - p); }
      for (const z of g.zettel || []) { const v = z.userData; if (g.auf) { const a = klemm((g.offenT - .35 - v.verz) * 1.6, 0, 1), e = 1 - (1 - a) ** 3; z.position.lerpVectors(v3(0, .9, 0), v.ziel, e); z.position.y += Math.sin(t * 1.6 + v.verz * 9) * .03 * e; z.scale.setScalar(Math.max(.01, e * 1.2)); z.rotation.set(-.12, Math.sin(t * .8 + v.verz * 5) * .12, v.rz); if (v.stern) v.stern.scale.setScalar(1 + Math.sin(t * 6) * .4); } else { z.position.lerp(v3(0, .9, 0), Math.min(1, dt * 8)); z.scale.setScalar(Math.max(.01, z.scale.x - dt * 3)); } }
      if (g.flug) { const z = g.flug, v = z.userData; v.flug += dt; const a = Math.min(1, v.flug / 1.1); z.position.set(0, 2.6 - a * 1.7 + Math.sin(a * PI) * .5, 1.6 * (1 - a)); z.rotation.set(-a * 1.4, a * 4, 0); z.scale.setScalar(1 - a * .6); if (a >= 1) { g.root.remove(z); K.trash(z); g.flug = null; } }
    },
    up(g, p) {
      if (g.ansicht && g.ansicht !== '') return; const h = Spiel.triff(p, [g.truhe, ...(g.zettel || [])]); if (!h) return; let o = h.object; while (o && !o.userData.b && o !== g.truhe) o = o.parent;
      if (o?.userData.b && g.auf) return briefZeigen(g, o.userData.b);
      if (!g.auf) { offen(g, true); if (!td().briefe.length) setTimeout(() => Spiel.g === g && Spiel.tipp('Noch leer. Bald kommt das erste Briefchen.', 4000), 900); else Spiel.tipp(ungelesen() ? 'Tippe auf ein leuchtendes Briefchen.' : 'Tippe auf ein Briefchen, um es zu lesen.', 4200); }
      else { offen(g, false); Snd.klack?.(); }
    },
    knopf(g, w, el) {
      const x = el.dataset.x;
      if (w === 'schreib') schreiben(g); else if (w === 'anf') schreiben(g, +x); else if (w === 'senden') senden(g);
      else if (w === 'eltern') { g.frage = null; elternFrage(g); g.zurueckAlle = 1; } else if (w === 'eltern-ok') elternPruefe(g);
      else if (w === 'fvon' || w === 'fan') { if (w === 'fvon' ? ERW.includes(x) : ['johanna', 'paulina', 'beide'].includes(x)) g[w] = x; familieSchreiben(g); } else if (w === 'fsenden') famSenden(g);
      else if (w === 'alle') { offen(g, true); alleBriefe(g); } else if (w === 'zurueck') { if (g.ansicht !== 'alle' && g.zurueckAlle) { g.zurueckAlle = 0; return alleBriefe(g); } g.ansicht = ''; g.zurueckAlle = 0; truheLeiste(g); }
      else if (w === 'brief') { const b = td().briefe.find(b => b.id === x); if (b) { briefZeigen(g, b); g.zurueckAlle = 1; } }
      else if (w === 'meinbrief') { const b = td().raus.find(b => b.id === x); if (b) { briefZeigen(g, { ...b, von: S.wer }); g.zurueckAlle = 1; } }
    },
  });
  function truheBild() { return World.foto('hg-truhe-vorschau', () => { const q = truheModell(); q.userData.lid.rotation.x = -1.6; q.userData.glanz.material.opacity = .6; [['johanna', -.45, 0], ['mareike', 0, .1], ['paulina', .45, 0]].forEach(([w, x, r]) => { const z = zettelModell({ von: w }); z.position.set(x, 1.55, .2); z.rotation.set(-.2, 0, -x * .3 + r); q.add(z); }); q.userData.auf = undefined; return q; }, { px: 320, dy: .35 }); }

  // =====================================================================
  // 05.3 DIE TÄGLICHE MISSION IM ECHTEN LEBEN
  // =====================================================================
  // [Text, Stärke im Garten, kleine Idee dazu]
  const MJ = [['Äußere einen eigenen Wunsch.', 'sv', 'Was hättest du gern? Ein Essen, ein Spiel, ein Ausflug: Sag es einfach.'], ['Erzähle etwas Positives über dich.', 'sv', 'Zum Beispiel: „Ich kann gut zuhören.“ Oder: „Ich bin lustig.“'], ['Triff selbstständig eine Entscheidung.', 'mut', 'Was ziehst du an? Was spielst du? Du entscheidest.'], ['Sage freundlich Nein.', 'mut', 'Wenn du etwas nicht möchtest, darfst du das freundlich sagen.'], ['Erzähle, worauf du stolz bist.', 'sv', 'Groß oder klein: Alles, worauf du stolz bist, zählt.'], ['Bitte jemanden um Hilfe.', 'mut', 'Um Hilfe bitten ist schlau und mutig.'], ['Probiere etwas Neues aus.', 'mut', 'Ein neues Spiel, ein neues Lied, ein neuer Weg nach Hause.'], ['Sage jemandem deine eigene Meinung.', 'mut', 'Deine Meinung ist wichtig. Du darfst sie sagen.'], ['Nimm dir Zeit für etwas, das dir Spaß macht.', 'sf', 'Nur für dich. Einfach, weil es dir guttut.']];
  const MP = [['Benenne ein Gefühl.', 'sf', 'Wie fühlst du dich gerade? Froh, müde, wütend, aufgeregt? Alle Gefühle sind erlaubt.'], ['Probiere eine Beruhigungstechnik aus.', 'ge', 'Zum Beispiel: Atme ganz langsam ein, als ob du an einer Blume riechst, und aus, als ob du eine Kerze auspustest.'], ['Entdecke etwas, das dir Freude macht.', 'sf', 'Was bringt dich heute zum Lächeln?'], ['Sei nach einem Fehler freundlich zu dir.', 'sv', 'Sag dir: „Das kann passieren. Ich bin trotzdem toll.“'], ['Erkläre jemandem, was du gerade brauchst.', 'sf', 'Eine Umarmung, Ruhe, Hilfe oder einen Snack? Sag es ruhig.'], ['Male ein Bild über deine Gefühle.', 'kr', 'Welche Farbe hat dein Gefühl heute?'], ['Entdecke ein neues glutenfreies Lieblingsgericht.', 'sf', 'Reis, Kartoffeln, Mais, Hirse und glutenfreie Nudeln sind von Natur aus oder extra ohne Gluten. Was schmeckt dir?', 'paulina'], ['Nimm dir bei Überforderung eine kleine Auszeit.', 'ge', 'Wenn alles zu viel wird: kurz an einen ruhigen Ort, durchatmen, dann weiter.'], ['Erzähle von einem schönen Erlebnis.', 'fr', 'Was war in letzter Zeit richtig schön?']];
  const MG = [['Helft gemeinsam eurer Mama.', 'zh', 'Nur wenn ihr Lust habt. Zum Beispiel zusammen den Tisch decken.'], ['Spielt zusammen ein Spiel.', 'zh', 'Drinnen oder draußen, ganz egal.'], ['Macht euch gegenseitig ein Kompliment.', 'fr', 'Was magst du an deiner Schwester?'], ['Malt gemeinsam ein Bild.', 'kr', 'Ein Bild, zwei Künstlerinnen.'], ['Bereitet gemeinsam eine kleine Überraschung vor.', 'kr', 'Für Mama, für Oma oder für jemand ganz anderen.'], ['Helft euch bei einer Aufgabe.', 'zh', 'Zusammen geht vieles leichter.'], ['Erzählt euch gegenseitig, was heute schön war.', 'fr', 'Erst die eine, dann die andere.']];
  // Mehr Missionen. Nur hinten anhängen: die Nummer ist die Kennung (j0, p6, g3 …). Viertes Feld = nur für diese Spielerin.
  MJ.push(
    ['Sag heute einmal laut, was du möchtest.', 'mut', 'Klein: beim Essen. Mittel: beim Spielen. Groß: in der Schule. Du wählst.'],
    ['Melde dich einmal im Unterricht.', 'mut', 'Auch wenn du nicht ganz sicher bist. Mitdenken ist schon toll.'],
    ['Nimm ein Lob an, ohne es kleinzureden.', 'sv', 'Sag einfach: „Danke, das freut mich!“ Mehr braucht es nicht.'],
    ['Frag jemanden etwas, das du wissen willst.', 'mut', 'Im Laden, in der Schule oder zu Hause. Fragen ist klug.'],
    ['Finde drei Dinge, die du an dir magst.', 'sv', 'Schreib sie auf oder sag sie leise zu dir selbst. Drei sind genug.'],
    ['Sag einmal: „Ich brauche kurz Zeit.“', 'sf', 'Du musst nicht sofort antworten. Nachdenken ist erlaubt.'],
    ['Probier eine kleine Mutprobe.', 'mut', 'Klein: jemanden grüßen. Mittel: etwas bestellen. Groß: etwas vorführen. Du wählst.'],
    ['Sag ruhig, was dich stört.', 'mut', 'Zum Beispiel: „Ich mag es nicht, wenn …“ Das darfst du sagen.'],
    ['Mach heute etwas nur für dich.', 'sf', 'Lesen, malen, tanzen: nur, weil du es magst.'],
    ['Erzähl von einem Fehler und was du daraus gelernt hast.', 'sv', 'Fehler machen alle. Darüber reden ist stark.'],
    ['Such dir deine Kleidung ganz allein aus.', 'mut', 'Was gefällt dir? Du darfst so aussehen, wie du magst.'],
    ['Sag einer Freundin, was du an ihr magst.', 'fr', 'Ein ehrliches Kompliment macht euch beide froh.'],
    ['Bitte um etwas, ohne dich zu entschuldigen.', 'mut', 'Statt „Tut mir leid, darf ich …“ einfach: „Darf ich bitte …?“'],
    ['Mach vor dem Spiegel eine Heldinnen-Pose.', 'sv', 'Hände in die Hüften, Kinn hoch, bis zehn zählen. Wie fühlt sich das an?'],
    ['Erzähl jemandem von einem großen Traum.', 'sv', 'Was möchtest du später mal machen? Große Träume sind erlaubt.'],
    ['Sag deine Meinung bei einer Familien-Entscheidung.', 'mut', 'Wohin geht der Ausflug? Was gibt es zu essen? Deine Stimme zählt.'],
    ['Lob dich heute Abend selbst.', 'sv', 'Was hast du heute gut gemacht? Sag es dir selbst.'],
    ['Probier etwas, das du noch nicht gut kannst.', 'mut', 'Anfängerin sein ist mutig. Alle haben mal angefangen.'],
    ['Sag freundlich „Ich bin dran“, wenn du an der Reihe bist.', 'mut', 'Du darfst deinen Platz einnehmen. Freundlich und deutlich.'],
    ['Mal ein Bild von dir als Superheldin.', 'kr', 'Welche Superkraft hast du? Vielleicht eine, die du schon hast.'],
    ['Erzähl jemandem, was dich heute glücklich gemacht hat.', 'fr', 'Schönes teilen macht es doppelt schön.'],
    ['Sag einmal „Das möchte ich nicht“, ohne es zu erklären.', 'mut', 'Du musst nicht immer einen Grund nennen. Ein freundliches Nein reicht.'],
  );
  MP.push(
    ['Such dir dein Gefühlswetter für heute aus.', 'sf', 'Sonne, Wolken, Regen oder Gewitter? Alle Wetter sind okay.'],
    ['Atme mit Tyson: Blume riechen, Kerze auspusten.', 'ge', 'Dreimal ganz langsam. Tyson macht mit. Er schnauft dabei ein bisschen.'],
    ['Zähl bis drei, bevor du antwortest, wenn du sauer bist.', 'ge', 'So hat dein Kopf Zeit, die richtigen Worte zu finden.'],
    ['Erzähl jemandem, was dich heute geärgert hat.', 'sf', 'Wut wird kleiner, wenn man sie in Worte packt.'],
    ['Schüttel dich einmal kräftig aus.', 'ge', 'Wie ein nasser Hund: Arme, Beine, Kopf. Das löst Spannung.'],
    ['Finde deinen Ruheort zu Hause.', 'sf', 'Eine Ecke, ein Kissen, ein Platz am Fenster. Nur für ruhige Momente.'],
    ['Sag einmal: „Ich bin gerade wütend, weil …“', 'sf', 'Gefühle benennen ist eine Superkraft.'],
    ['Gratuliere nach einem Spiel der Gewinnerin.', 'ge', 'Verlieren ist schwer. Gratulieren ist richtig stark.'],
    ['Mach etwas Langsames: malen, puzzeln oder kneten.', 'ge', 'Langsame Dinge machen den Kopf ruhig.'],
    ['Entschuldige dich bei jemandem, wenn es passt.', 'fr', 'Nur, wenn es sich für dich richtig anfühlt. Das kann viel heil machen.'],
    ['Sag dir etwas Liebes, wenn etwas schiefgeht.', 'sv', 'Zum Beispiel: „Das ist ärgerlich, aber ich schaffe das.“'],
    ['Erzähl jemandem, worauf du dich freust.', 'fr', 'Vorfreude ist die schönste Freude.'],
    ['Übe die Wut-Bremse: Hände aufs Herz, dreimal atmen.', 'ge', 'Probier es, wenn du ruhig bist. Dann klappt es auch, wenn die Wut kommt.'],
    ['Hör ein Lied, das dich ruhig macht.', 'sf', 'Welches Lied ist dein Ruhe-Lied? Augen zu und zuhören.'],
    ['Back mit jemandem etwas Glutenfreies.', 'kr', 'Such dir ein Rezept aus deiner Zauberküche aus.', 'paulina'],
    ['Erklär jemandem, warum du glutenfrei isst.', 'sv', 'Du weißt schon richtig viel. Teile dein Wissen, wenn du magst.', 'paulina'],
    ['Sag, wenn dir etwas zu laut oder zu viel ist.', 'sf', 'Zum Beispiel: „Mir ist das gerade zu viel. Ich brauche eine Pause.“'],
    ['Geh spazieren und zähl fünf schöne Dinge.', 'sf', 'Eine Blume, eine Wolke, ein Hund. Was siehst du?'],
    ['Kuschel mit einem Kuscheltier oder einem lieben Menschen.', 'sf', 'Kuscheln tut gut. Einfach so.'],
    ['Mal deine Wut und zerknüll das Bild dann.', 'kr', 'Danach fühlt sich der Bauch oft leichter an.'],
    ['Sag jemandem „Danke“ für etwas Kleines.', 'fr', 'Danke sagen macht beide froh.'],
    ['Warte einmal geduldig, bis du dran bist.', 'ge', 'Beim Spielen, beim Erzählen, beim Essen. Geduld ist eine Stärke.'],
  );
  MG.push(
    ['Baut zusammen eine Kissenburg.', 'zh', 'Mit Decken, Kissen und ganz viel Gelächter.'],
    ['Erfindet zusammen eine Geschichte.', 'kr', 'Eine fängt an, die andere macht weiter. Satz für Satz.'],
    ['Macht zusammen eine Atem-Übung.', 'ge', 'Setzt euch Rücken an Rücken und atmet ganz langsam, beide gleichzeitig.'],
    ['Sagt euch, was ihr aneinander bewundert.', 'fr', 'Jede eine Sache. Ehrlich und lieb.'],
    ['Tanzt zusammen zu eurem Lieblingslied.', 'zh', 'Ganz egal, wie es aussieht. Hauptsache, es macht Spaß.'],
    ['Kocht oder backt zusammen etwas Glutenfreies.', 'zh', 'Dann können alle mitessen.'],
    ['Spielt ein Spiel, bei dem ihr ein Team seid.', 'zh', 'Zusammen gegen ein Puzzle, ein Rätsel oder die Uhr.'],
    ['Malt zusammen ein Bild von euch beiden.', 'kr', 'Mit lustigen Grimassen oder ganz schick.'],
    ['Erzählt euch einen Witz.', 'zh', 'Wer bringt die andere zuerst zum Lachen?'],
    ['Geht zusammen raus und sucht etwas Schönes.', 'zh', 'Einen besonderen Stein, ein Blatt, eine Feder.'],
    ['Fragt euch gegenseitig: Wie geht es dir heute?', 'fr', 'Und dann einfach zuhören.'],
    ['Räumt zusammen ein Zimmer auf, mit Musik.', 'zh', 'Mit Musik geht es doppelt so schnell. Fast.'],
    ['Plant zusammen eine Überraschung für Tyson.', 'kr', 'Ein Bild, ein Lied oder ein Tanz. Er wird wedeln.'],
    ['Erzählt euch euren schönsten gemeinsamen Moment.', 'zh', 'Was war das? Und warum war es so schön?'],
    ['Spielt zusammen Stopptanz.', 'zh', 'Musik an, tanzen, und einfrieren, wenn die Musik stoppt. Wer wackelt, lacht.'],
    ['Macht euch gegenseitig Mut für etwas Schweres.', 'mut', 'Was steht bei euch an? Sagt euch: „Du schaffst das!“'],
  );
  // Tyson nach der Mission und bei „Heute nicht“: jedes Mal etwas anders, nie traurig
  const GESCHAFFT = ['Du hast deine Mission geschafft: „{m}“ Ich bin stolz auf dich.', 'Mission „{m}“ geschafft! Mein Schwanzstummel wedelt wie verrückt.', 'Juhu! „{m}“ Das hast du richtig gut gemacht.', 'Geschafft! „{m}“ Das war stark von dir.', 'Du hast es einfach gemacht: „{m}“ Wie toll!', '„{m}“ Erledigt! Ich mache einen Freudensprung für dich.', 'Ich hab es gewusst: Du schaffst das. „{m}“ Super!', 'Hurra! „{m}“ Du kannst richtig stolz auf dich sein.', 'Toll gemacht! „{m}“ Das wird eine schöne Erinnerung.', 'Pfote hoch! „{m}“ Geschafft!'];
  const NEIN = ['Alles gut! Heute einfach mal nicht. Das ist völlig in Ordnung. Morgen wartet eine neue Mission, ganz ohne Druck.', 'Kein Problem! Pausen sind auch wichtig. Ich kuschel mich solange in mein Körbchen.', 'Okay! Du entscheidest. Morgen gibt es eine neue Mission, wenn du magst.', 'Völlig in Ordnung. Nicht jeder Tag ist ein Missions-Tag.', 'Gut, dass du auf dich hörst. Das ist auch eine Stärke.', 'Alles klar! Ich hab dich lieb, mit und ohne Mission.', 'Heute nicht? Dann eben ein anderes Mal. Ich bin gern bei dir.', 'Na klar. Manchmal braucht man einfach einen gemütlichen Tag.'];
  const MALLE = { j: MJ, p: MP, g: MG }, mText = k => MALLE[k?.[0]]?.[+k.slice(1)];
  function missionStaerke(text) { text = String(text || ''); for (const k in MALLE) for (const m of MALLE[k]) if (text.includes(m[0])) return m[1]; return null; }
  // Erzähltes bleibt auf dem Gerät (Herz.privat), im Spielstand steht nur, welche Mission wann geschafft wurde
  const ERZ = 'mission-erz';
  function md() {
    const d = Herz.daten('mission'); d.gesehen ||= []; d.log ||= [];
    if (d.log.some(e => e && 'erz' in e)) { const p = Herz.privat.lies(ERZ, []) || []; for (const e of d.log) if (e && 'erz' in e) { if (e.erz) p.push({ id: e.id, t: e.t, erz: String(e.erz).slice(0, 200) }); delete e.erz; } Herz.privat.schreib(ERZ, p.slice(-200)); speichern(); }
    return d;
  }
  // nicht = Stärke der bisherigen Mission: „Andere Mission“ bringt dann möglichst etwas von einer anderen Art
  function waehle(d, art, nicht) {
    const alle = MALLE[art].map((_, i) => art + i).filter(k => !mText(k)[3] || mText(k)[3] === S.wer); let frei = alle.filter(k => !d.gesehen.includes(k) && k !== d.id);
    if (!frei.length) { d.gesehen = d.gesehen.filter(k => !alle.includes(k)); frei = alle.filter(k => k !== d.id); }
    const anders = nicht ? frei.filter(k => mText(k)[1] !== nicht) : frei, k = eins(anders.length ? anders : frei); d.gesehen.push(k); return k;
  }
  const eigen = () => S.wer === 'johanna' ? 'j' : 'p';
  function heuteDaten() { const d = md(), h = tagNr(); if (d.tag !== h) { d.tag = h; d.nr = (d.nr || 0) + 1; d.id = waehle(d, d.nr % 3 === 0 ? 'g' : eigen()); d.zustand = 'neu'; d.offen = 0; speichern(); } return d; }
  const schwesterMission = () => { if (typeof Netz === 'undefined' || !window.S) return null; const h = tagNr(), l = (Netz.mission || []).filter(m => m.von === schwester() && m.tag === h); return l.at(-1) || null; };
  window.missionNeu = () => { const m = schwesterMission(); if (!m) return; const d = md(); if (d.schwesterT === m.t) return; d.schwesterT = m.t; speichern(); const g = Spiel.g; if (g?.id === 'mission' && !Spiel.gui?.querySelector('.hg-schreib')) missionGui(g);
    /* Macht sie schon bei genau dieser Mission mit, braucht es keinen Hinweis mehr (der würde nur das Eingabefeld verdecken). */
    if (d.tag === tagNr() && d.id === m.mid && (d.zustand === 'an' || d.zustand === 'fertig')) return;
    toast(m.art === 'fertig' ? `${name(m.von)} hat eure gemeinsame Mission geschafft!` : `${name(m.von)} macht heute eine gemeinsame Mission. Magst du mitmachen?`); };

  function papierMat(g) {
    const d = md(), m = mText(d.id), gem = d.id[0] === 'g';
    const map = K.tex(560, 800, (c, w, h) => {
      const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fbf0d6'); gr.addColorStop(1, '#f1ddb2'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(150,110,60,${Math.random() * .05})`; c.beginPath(); c.arc(Math.random() * w, Math.random() * h, Math.random() * 14, 0, 7); c.fill(); }
      c.strokeStyle = '#c99b5f'; c.lineWidth = 5; c.setLineDash([16, 10]); c.strokeRect(26, 26, w - 52, h - 52); c.setLineDash([]);
      c.textAlign = 'center'; c.fillStyle = gem ? '#2f7d4f' : '#b0476d'; c.font = '400 40px "Lilita One", sans-serif'; c.fillText(gem ? 'Gemeinsame Mission' : 'Deine Mission', w / 2, 96); c.font = '800 25px Nunito, sans-serif'; c.fillStyle = '#8a6a48'; c.fillText(gem ? 'für dich und ' + name(schwester()) : 'für heute', w / 2, 132);
      c.fillStyle = '#1d2b53'; let f = 56, l; do { c.font = `400 ${f}px "Lilita One", sans-serif`; l = zeilen(c, m[0], w - 90); f -= 3; } while (l.length * f * 1.2 > 300 && f > 30); const y0 = 310 - (l.length - 1) * f * .6; l.forEach((z, i) => c.fillText(z, w / 2, y0 + i * f * 1.2));
      c.font = '700 31px Nunito, sans-serif'; c.fillStyle = '#5b4a3a'; const t = zeilen(c, m[2], w - 90); t.slice(0, 5).forEach((z, i) => c.fillText(z, w / 2, 490 + i * 40));
      c.font = 'italic 800 24px Nunito, sans-serif'; c.fillStyle = '#9a7a58'; c.fillText('Ganz freiwillig. Nur, wenn du magst.', w / 2, h - 56);
      if (d.zustand === 'an' || d.zustand === 'fertig') { c.save(); c.translate(w - 130, h - 160); c.rotate(-.25); const fertig = d.zustand === 'fertig', fa = fertig ? '#d99a00' : '#2f9e5e'; c.globalAlpha = .88; c.strokeStyle = fa; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 82, 0, 7); c.stroke(); c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 68, 0, 7); c.stroke(); c.fillStyle = fa; c.font = '400 36px "Lilita One", sans-serif'; c.fillText(fertig ? 'Geschafft!' : 'Mach ich!', 0, 12); c.restore(); }
    });
    return map;
  }
  function rolle(q, y) { const g = new T.Group(); g.position.y = y; q.add(g); K.cy(g, M(HOLZ), [.075, .075, 1.95, 16], [0, 0, 0], [0, 0, PI / 2]); for (const s of [-1, 1]) { K.sp(g, K.GOLD, .1, [s * 1.03, 0, 0]); K.cy(g, K.GOLD, [.085, .085, .05, 16], [s * .94, 0, 0], [0, 0, PI / 2]); } return g; }
  function rolleModell(g) {
    const q = new T.Group(); q.position.set(0, 3.05, 0); const oben = rolle(q, 0), unten = rolle(q, -.15);
    const geo = new T.PlaneGeometry(1.75, 2.5); geo.translate(0, -1.25, 0); const map = papierMat(g), pm = new T.MeshStandardMaterial({ map, roughness: .9, side: T.DoubleSide }); const papier = new T.Mesh(geo, pm); papier.position.set(0, -.04, .02); papier.castShadow = true; q.add(papier);
    for (const s of [-1, 1]) K.cy(q, M('#b5203a'), [.012, .012, .7, 5], [s * .5, .33, -.02], [0, 0, s * .62]); K.sp(q, K.GOLD, .05, [0, .62, -.02]);
    const band = new T.Group(); q.add(band); K.to(band, M('#c8283f', { roughness: .5 }), [.17, .025], [0, -.08, 0], [0, PI / 2, 0]);
    const siegel = new T.Group(); siegel.position.set(0, -.08, .2); q.add(siegel); const sm = new T.MeshStandardMaterial({ color: K.col('#b51f36'), roughness: .35, transparent: true }); K.cy(siegel, sm, [.16, .17, .05, 20], [0, 0, 0], [PI / 2, 0, 0]); herzForm(siegel, sm, .09, [0, 0, .03], [0, 0, 0], .025);
    q.userData = { oben, unten, papier, band, siegel, sm, map }; return q;
  }
  function papierNeu(g) { const u = g.rolle.userData, alt = u.map; u.map = papierMat(g); u.papier.material.map = u.map; u.papier.material.needsUpdate = true; alt.dispose(); }
  function missionGui(g) {
    const d = md(), m = mText(d.id), sm = schwesterMission(), gem = d.id[0] === 'g';
    const sb = sm && sm.mid !== d.id ? `<div class="hg-schwester hg-p">${Fig.bild(sm.von)}<span>${sm.art === 'fertig' ? `${name(sm.von)} hat geschafft:` : `${name(sm.von)} macht heute mit bei:`}<b>${esc(sm.txt || mText(sm.mid)?.[0] || '')}</b></span>${sm.art === 'an' && d.zustand !== 'fertig' ? `<button class="knopf gruen" data-g="mit">Mitmachen</button>` : ''}</div>` : sm && sm.mid === d.id ? `<div class="hg-schwester hg-p">${Fig.bild(sm.von)}<span>${sm.art === 'fertig' ? `${name(sm.von)} hat es auch geschafft!` : `${name(sm.von)} macht auch mit!`}</span></div>` : '';
    const kn = !g.offen ? '' : d.zustand === 'neu' ? `<button class="knopf gelb breit" data-g="ja">Mach ich!</button><div class="hg-zeile"><button class="knopf hell" data-g="andere">Andere Mission</button><button class="knopf hell" data-g="nein">Heute nicht</button></div>`
      : d.zustand === 'an' ? `<button class="knopf gruen breit" data-g="geschafft">Geschafft!</button><div class="hg-zeile"><button class="knopf hell" data-g="spaeter">Später</button><button class="knopf hell" data-g="andere">Andere Mission</button></div>`
      : d.zustand === 'nein' ? `<p class="hg-ok">Ist völlig in Ordnung. Morgen wartet eine neue Mission, wenn du magst.</p><div class="hg-zeile"><button class="knopf hell" data-g="ja">Doch machen</button><button class="knopf hell" data-g="andere">Andere Mission</button></div>`
      : `<p class="hg-ok">Geschafft! Morgen gibt es eine neue Mission.</p><div class="hg-zeile"><button class="knopf hell" data-g="noch">Noch eine Mission</button><button class="knopf gelb" data-g="spaeter">Fertig</button></div>`;
    gui(`${sb}<p class="hg-sr" aria-live="polite">${gem ? 'Gemeinsame Mission' : 'Deine Mission'}: ${m[0]} ${m[2]}</p>${kn ? `<div class="hg-unten hg-p hg-spalte">${kn}</div>` : ''}`);
  }
  function erzaehlen(g) {
    const m = mText(md().id);
    gui(`<div class="hg-karte hg-p hg-schreib hg-solo" role="dialog" aria-label="Erzählen">${typeof Begleiter !== 'undefined' && Begleiter.gespraech ? Begleiter.gespraech({ zeilen: [{ t: 'Super gemacht! Magst du erzählen, wie es war?', p: 'jubel' }] }) : `<div class="hg-von">${Fig.bild(S.wer)}<span><small>Super gemacht!</small><b>Magst du erzählen, wie es war?</b></span></div>`}<p class="hg-klein">„${m[0]}“ Das bleibt nur hier bei dir auf dem Gerät. Du musst nichts schreiben.</p><label class="hg-feld" style="--papier:#fbf0d6"><textarea id="hg-text" maxlength="200" rows="3" placeholder="So war es …" aria-label="Wie es war"></textarea></label><div class="hg-zeile"><button class="knopf hell" data-g="ohne">Ohne Erzählen</button><button class="knopf gruen" data-g="fertig">Fertig</button></div></div>`);
  }
  function geschafft(g, erz) {
    const d = md(), m = mText(d.id); d.zustand = 'fertig'; const t = Date.now(), e = String(erz || '').replace(/\s+/g, ' ').trim().slice(0, 200); d.log.push({ id: d.id, t }); if (d.log.length > 200) d.log.shift(); if (e) Herz.privat.schreib(ERZ, [...(Herz.privat.lies(ERZ, []) || []), { id: d.id, t, erz: e }].slice(-200)); speichern(); papierNeu(g);
    if (d.id[0] === 'g' && Netz?.missionSende) Netz.missionSende(d.id, m[0], 'fertig', tagNr());
    konfetti?.(50); g.fakt = ziehe(d, 'geschafft', GESCHAFFT).replace('{m}', m[0]); Spiel.ende(1, 'Geschafft!');
  }
  Spiel.neu('mission', {
    tipp: g => g.offen ? '' : 'Tippe auf das Siegel. Deine Mission für heute wartet.',
    blick: () => ({ von: [0, .12, 1], auf: [.1, 1.8, 0], w: 3.2, h: 3.15, oben: .13, unten: .3 }),
    start(g) {
      const d = heuteDaten(); { const sm = schwesterMission(); if (sm && d.schwesterT !== sm.t) { d.schwesterT = sm.t; speichern(); } } Spiel.zimmer(g.root, { wand: '#f6e6c8', art: 'streifen', boden: '#c99b5f', w: 9, d: 7 }); Spiel.sc.userData = { sky: 0, ao: .5 };
      const deko = new T.Group(); for (let k = 0; k < 18; k++) { const a = k / 18 * PI * 2; K.sp(deko, ['#ffd84a', '#ff8fb1', '#7ad3ff'][k % 3], .05, [Math.cos(a) * 1.9, 1.75 + Math.sin(a) * 1.75, -.6]); } g.root.add(K.bake(deko));
      g.rolle = rolleModell(g); g.root.add(g.rolle); g.offen = d.offen === d.tag; g.oeffnen = g.offen ? 1 : 0; g.ziehT = g.offen ? 9 : 0;
      const f = Fig.mensch(S.wer); f.position.set(1.22, 0, 1); f.rotation.y = -.45; f.scale.setScalar(.72); g.root.add(f); g.figur = f;
      missionGui(g);
    },
    step(g, dt) {
      const u = g.rolle.userData, t = g.t; if (g.offen) g.ziehT += dt; const a = g.offen ? Math.min(1, g.ziehT / .9) : 0, e = 1 - (1 - a) ** 3;
      u.papier.scale.y = Math.max(.001, e); u.map.repeat.set(1, Math.max(.001, e)); u.map.offset.set(0, 1 - Math.max(.001, e)); u.unten.position.y = -.15 - e * 2.4; u.band.visible = !g.offen;
      g.rolle.position.y = 2.1 + e * 1 + Math.sin(t * 1.3) * .03; g.rolle.rotation.z = Math.sin(t * .9) * .015;
      const s = u.siegel; if (g.offen) { const b = Math.min(1, g.ziehT * 2); s.position.set(b * .5, -.08 - b * 1.2 + Math.sin(b * PI) * .4, .2 + b * .6); s.rotation.set(b * 3, b * 2, 0); u.sm.opacity = 1 - b; s.visible = b < 1; } else { const p = 1 + Math.sin(t * 4) * .06; s.scale.setScalar(p); }
      g.figur.userData.pose(g.winkt ? 'jubel' : 'winken', t);
    },
    up(g, p) { if (g.offen) return; const h = Spiel.triff(p, [g.rolle]); if (!h) return; const d = md(); g.offen = true; g.ziehT = 0; d.offen = d.tag; speichern(); Snd.wusch?.(); setTimeout(() => Snd.gut?.(4), 300); setTimeout(() => Spiel.g === g && missionGui(g), 700); Spiel.tipp('', 0); },
    knopf(g, w) {
      const d = md();
      if (w === 'ja') { d.zustand = 'an'; speichern(); papierNeu(g); Snd.gut?.(5); g.winkt = 1; setTimeout(() => { g.winkt = 0; }, 1600); if (d.id[0] === 'g' && Netz?.missionSende) Netz.missionSende(d.id, mText(d.id)[0], 'an', tagNr()); Spiel.wort('Super!', v3(1.1, 1.5, 1), 'lang'); missionGui(g); }
      else if (w === 'andere' || w === 'noch') { const r = Math.random(), art = r < .3 ? 'g' : r < .42 ? (eigen() === 'j' ? 'p' : 'j') : eigen(); d.id = waehle(d, art, mText(d.id)?.[1]); d.zustand = 'neu'; speichern(); g.ziehT = 0; papierNeu(g); Snd.wusch?.(); missionGui(g); }
      else if (w === 'nein') { d.zustand = 'nein'; speichern(); papierNeu(g); Snd.klack?.(); gui(`<div class="hg-karte hg-p hg-mitte" role="status">${tysonSagt(ziehe(d, 'nein', NEIN), 'ruhig', t => `<h3>Alles gut!</h3><p>${t}</p>`)}<button class="knopf gelb breit" data-g="spaeter">Okay</button></div>`); }
      else if (w === 'spaeter') raus();
      else if (w === 'geschafft') erzaehlen(g);
      else if (w === 'ohne') geschafft(g, ''); else if (w === 'fertig') geschafft(g, $('hg-text')?.value || '');
      else if (w === 'mit') { const sm = schwesterMission(); if (sm && mText(sm.mid)) { d.id = sm.mid; d.zustand = 'an'; d.schwesterT = sm.t; speichern(); g.ziehT = 0; papierNeu(g); Netz?.missionSende?.(d.id, mText(d.id)[0], 'an', tagNr()); Snd.gut?.(5); missionGui(g); } }
    },
  });
  function missionBild() { return World.foto('hg-mission-vorschau', () => { const g = {}; const q = rolleModell(g); q.position.set(0, 0, 0); return q; }, { px: 320 }); }

  // ---------- Anmelden in der Herz-Ecke ----------
  Herz.neu({ id: 'garten', name: 'Garten der Stärken', kurz: 'Garten', fuer: 'beide', feld: 'staerke', bild: gartenBild });
  Herz.neu({ id: 'truhe', name: 'Schwestern-Schatztruhe', kurz: 'Truhe', fuer: 'beide', feld: 'gemeinsam', bild: truheBild });
  Herz.neu({ id: 'mission', name: 'Mission des Tages', kurz: 'Mission', fuer: 'beide', feld: 'gemeinsam', bild: missionBild });

  return {
    StaerkenGarten: { oeffne: () => Herz.oeffne('garten') },
    Truhe: { oeffne: () => Herz.oeffne('truhe'), ungelesen: () => { abholen(); return ungelesen(); }, pruefe: abholen },
    // Mission._vielfalt: nur zum Prüfen (test/vielfalt.js), ändert nichts am Spiel
    Mission: { _vielfalt: { MJ, MP, MG, IMPULS, ANFAENGE, FAM, GESCHAFFT, NEIN, waehle, impuls, anfWahl, md, mText, ziehe }, heute() { if (!window.S?.wer) return null; const d = heuteDaten(); return d.zustand === 'neu' || d.zustand === 'an' ? mText(d.id)[0] : null; }, oeffne: () => Herz.oeffne('mission'), zustand: () => window.S?.wer ? heuteDaten().zustand : null },
  };
})();
