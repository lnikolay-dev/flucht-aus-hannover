// Flug nach Malle: Das Kind fliegt den Lars-Air-Flieger selbst von Hannover nach Palma.
// Gas geben und abheben, Sterne und Ringe sammeln, Gewitter, Vögeln und anderen Fliegern ausweichen, sanft landen.
// malle.js ruft Flug.an(g, weiter) auf. Der Flug läuft im selben Spiel wie der Malle-Trip, danach geht es im Limokönig weiter.
// Was Onkel Lars sagt, steht in lars.js unter Anruf.TEXT.flug (dort findet es das Sprech-Studio).
const Flug = typeof THREE === 'undefined' ? null : (() => {
  const T = THREE, { M, bx, cy, sp, to, la, ex } = K, v3 = (x, y, z) => new T.Vector3(x, y, z);
  // Strecke: s ist der Weg nach vorn (Flugrichtung -z), x seitlich, y die Höhe der Räder über dem Boden
  const ALT = 14, BX = 7, BY = 4, BAHN = 95, VROT = 22, VMAX = 34, REISE = 30, SA = 1500, R0 = 1900, TD = 1912, KUESTE = 820, H0 = .67, GRUEN = [17, 23.5];
  const mod = (a, n) => ((a % n) + n) % n, bodenY = s => s > KUESTE ? .41 : .08;
  const glide = s => Math.max(0, ALT * (TD - s) / (TD - SA));
  const F0 = { weiss: '#fbfbf7', navy: '#1d2b53', gelb: '#ffc928', pink: '#ff7fb0', tuerkis: '#3fd6c8' };
  // Pilotenstufe: wächst mit den Sternen aus allen Flügen. Jede Stufe hilft sichtbar.
  const STUFE = [[0, ''], [3, 'Stern-Magnet'], [8, 'Landehilfe'], [15, 'Goldener Autopilot']];
  const KANN = ['', 'Zieht Sterne und Ringe zu dir heran.', 'Größere Ringe, Landelichter und weniger Seitenwind.', 'Goldener Flieger: hilft beim sanften Aufsetzen.'];
  const stufe = n => STUFE.reduce((a, [m], i) => n >= m ? i : a, 0);
  const TX = () => (typeof Anruf !== 'undefined' && Anruf.TEXT?.flug) || {};
  const fein = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
  const own = m => { m.userData.own = 1; return m; };
  const STERN = '<svg viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.2L12 18l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z"/></svg>';
  // Flieger-Werkstatt: Teile zum Kaufen, je 3 Stufen. Gespeichert in S.flug.up (pro Kind, fehlt bei alten Ständen = alles 0).
  // Die Pilotenstufe oben (Stern-Magnet, Landehilfe, Autopilot) bleibt verdient und ist nicht zu kaufen.
  // Wirkung je Stufe n: Turbo Reisetempo +10 % je Stufe, Zeit-Bonus +25 Punkte und +2 €; Super-Magnet zieht Sterne aus 2,9 + 0,45·n heran (statt 2,9), aber erst ab 10 vor dem Flieger;
  // Sternen-Lack 10 + 5·n Punkte und n·10 Cent je Stern; Schutzschild verzeiht n Zusammenstöße pro Flug.
  const UPREIS = [40, 90, 180];
  const UP = [
    { id: 'turbo', n: 'Turbo-Motor', was: 'Schneller auf Malle', kann: ['Du fliegst schneller nach Malle. Zeit-Bonus: +2 € und +25 Punkte.', 'Noch schneller! Zeit-Bonus: +4 € und +50 Punkte.', 'Blitzschnell mit blauer Flamme! Zeit-Bonus: +6 € und +75 Punkte.'] },
    { id: 'magnet', n: 'Super-Magnet', was: 'Zieht Sterne von weiter weg an', ab: 1, kann: ['Der Magnet wird größer und zieht Sterne von weiter weg heran.', 'Noch stärker: Sterne sausen von ganz weit zu dir.', 'Riesen-Magnet: Der größte Magnet fängt noch mehr Sterne.'] },
    { id: 'lack', n: 'Sternen-Lack', was: 'Mehr Punkte für jeden Stern', kann: ['Glitzer-Sterne auf dem Flieger. Jeder Stern: 15 Punkte und 10 Cent extra.', 'Mehr Glitzer! Jeder Stern: 20 Punkte und 20 Cent extra.', 'Voller Glitzer! Jeder Stern: 25 Punkte und 30 Cent extra.'] },
    { id: 'schild', n: 'Schutzschild', was: 'Ein Zusammenstoß zählt nicht', kann: ['Eine Schild-Kugel: Ein Zusammenstoß pro Flug zählt nicht.', 'Zwei Schild-Kugeln: zwei Zusammenstöße zählen nicht.', 'Drei Schild-Kugeln: drei Zusammenstöße zählen nicht.'] },
  ];
  const upStand = () => { const u = (typeof S !== 'undefined' && S.flug?.up) || {}; return Object.fromEntries(UP.map(x => [x.id, Math.max(0, Math.min(3, Math.floor(+u[x.id] || 0)))])); };
  const MAGF = ['#ffd84a', '#ffb84a', '#3fd6c8', '#ff7fb0'], MAGE = ['#c98a00', '#c96a00', '#13a497', '#e8467c'];

  // ---------- Aussehen (eigenes CSS, damit style.css unberührt bleibt) ----------
  function css() {
    if ($('flug-css')) return; const s = document.createElement('style'); s.id = 'flug-css';
    s.textContent = `.fl-hud{position:absolute;inset:0;pointer-events:none;-webkit-user-select:none;user-select:none}
.fl-bla{position:absolute;left:12px;right:12px;top:calc(82px + var(--st,0px));margin:auto;max-width:470px;width:fit-content;display:flex;align-items:center;gap:10px;background:#14224bee;color:#fff;border-radius:22px;padding:6px 16px 6px 6px;font-weight:800;font-size:16.5px;line-height:1.25;box-shadow:0 6px 18px #0c2a5a40;transition:opacity .25s,transform .25s}
.fl-bla.weg{opacity:0;transform:translateY(-8px)}.fl-bla .pf{width:46px;height:46px;flex:none;border-radius:50%;background:linear-gradient(#8fd0ff,#d5efff);border:2px solid #fff}
.fl-unten{position:absolute;left:max(12px,env(safe-area-inset-left,0px));right:max(12px,env(safe-area-inset-right,0px));bottom:calc(14px + var(--sb,0px));max-width:640px;margin:auto;display:grid;gap:10px;justify-items:center}
.fl-knoepfe{display:flex;gap:12px;width:100%;justify-content:space-between}.fl-knoepfe:empty{display:none}
.fl-knoepfe button{pointer-events:auto;flex:1;max-width:240px;min-height:78px;border-radius:26px;font:400 23px/1.05 var(--titel);color:#1d2b53;touch-action:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;transition:transform .12s,filter .12s}
.fl-knoepfe button small{font:800 12px/1 system-ui,sans-serif;opacity:.92}.fl-knoepfe button.an{transform:scale(.95);filter:brightness(1.08)}
.fl-gas{background:linear-gradient(#ffe36b,#ffc928);box-shadow:inset 0 -5px 0 #e89a00,0 6px 16px #0c2a5a40}.fl-brems{background:linear-gradient(#bfe6ff,#7fc4f5);box-shadow:inset 0 -5px 0 #4a96d0,0 6px 16px #0c2a5a40}
.fl-hoch{background:linear-gradient(#ffffff,#e4eaf7);box-shadow:inset 0 -5px 0 #b9c6e0,0 6px 16px #0c2a5a40;color:#56638a!important}.fl-hoch.bereit{background:linear-gradient(#ff6aa8,#ff2e88);box-shadow:inset 0 -5px 0 #c2125f,0 0 0 4px #fff,0 6px 22px #ff2e8880;color:#fff!important;animation:flpuls .8s infinite alternate}
.fl-klein{pointer-events:auto;min-height:48px!important;flex:0 0 auto!important;max-width:none!important;padding:0 18px;font-size:17px!important;border-radius:18px!important;background:#14224bd9!important;color:#fff!important;box-shadow:none!important}.fl-klein.an{background:#ff2e88!important;transform:none}
@keyframes flpuls{to{transform:scale(1.05)}}
.fl-instr{display:flex;gap:6px;background:#14224be0;color:#fff;border-radius:18px;padding:6px;font-weight:800;font-size:14px;box-shadow:0 4px 12px #0c2a5a40}.fl-instr:empty{display:none}
.fl-instr>span{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:78px;padding:4px 8px;border-radius:13px;background:#ffffff14}.fl-instr i{font-style:normal;font-size:12px;opacity:.8}
.fl-instr b{font:400 16px/1 var(--titel)}.fl-instr .ok{background:#23a566}.fl-instr .warn{background:#e89a00}.fl-instr .rot{background:#f0524f;box-shadow:none}
.fl-tempo{position:relative;width:min(62vw,260px);height:16px;border-radius:9px;background:#ffffff30;overflow:hidden;margin-top:3px}.fl-tempo u{position:absolute;top:0;bottom:0;background:#23a56699;border-left:2px solid #fff;border-right:2px solid #fff}.fl-tempo s{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#ffe36b,#ffc928);border-radius:9px}
.fl-karte{position:absolute;left:50%;top:calc(76px + var(--st,0px));transform:translateX(-50%);width:min(calc(100% - 24px),430px);max-height:calc(100% - 90px - var(--st,0px) - var(--sb,0px));overflow-y:auto;overscroll-behavior:contain;background:#fff;color:#1d2b53;border-radius:28px;padding:14px 16px 14px;display:grid;gap:8px;text-align:center;pointer-events:auto;box-shadow:0 14px 40px #0c2a5a59;animation:flda .35s cubic-bezier(.23,1,.32,1)}
@keyframes flda{from{opacity:0;transform:translate(-50%,14px)}}
.fl-karte h2{font:400 25px/1.1 var(--titel);margin:0}.fl-fuss{position:sticky;bottom:-14px;margin:0 -16px -14px;padding:8px 16px 14px;background:linear-gradient(#ffffff00,#fff 10px)}.fl-karte .sagt{text-align:left;font-size:15.5px;gap:10px}.fl-karte .sagt .pf{width:50px;height:50px;border-radius:50%;background:linear-gradient(#8fd0ff,#d5efff)}.fl-karte .sagt p{padding:10px 13px}
.fl-schritte{display:grid;gap:7px;text-align:left;margin:0;padding:0;list-style:none}.fl-schritte li{display:flex;gap:10px;align-items:center;background:#f3f6fd;border-radius:16px;padding:8px 12px;font-weight:800;font-size:15.5px;line-height:1.25}.fl-schritte em{flex:none;width:30px;height:30px;border-radius:50%;background:#ff2e88;color:#fff;font:400 18px/30px var(--titel);text-align:center;font-style:normal}
.fl-schritte small{display:block;font-weight:700;color:#56638a;font-size:13px}
.fl-sterne{display:flex;justify-content:center;gap:6px}.fl-sterne svg{width:40px;height:40px;fill:#dfe6f5}.fl-sterne svg.an{fill:#ffc928;filter:drop-shadow(0 2px 0 #e89a00)}
.fl-werte{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.fl-werte span{background:#f3f6fd;border-radius:12px;padding:4px 9px;font-weight:800;font-size:13.5px}
.fl-gewinn{display:flex;gap:10px;justify-content:center;align-items:center;font:400 22px/1 var(--titel)}.fl-gewinn .muenze{width:28px;height:28px;vertical-align:-6px}.fl-gewinn small{display:block;font:700 12px/1.2 system-ui,sans-serif;color:#56638a}
.fl-neu{background:linear-gradient(100deg,#fff1b8,#ffd3e6);border-radius:16px;padding:8px 12px;font-weight:800;font-size:15px}.fl-neu b{font-family:var(--titel);font-weight:400;font-size:18px}
.fl-blitz{position:absolute;inset:0;background:#e3f3ff;opacity:0;pointer-events:none;transition:opacity .35s}.fl-blitz.an{opacity:.92}
@media(max-height:580px){.fl-schritte li{padding:6px 10px;font-size:14.5px}.fl-karte .sagt{font-size:14.5px}.fl-karte .sagt p{padding:8px 11px}.fl-karte h2{font-size:23px}}
@media(max-height:520px){.fl-karte{top:calc(68px + var(--st,0px));max-height:calc(100% - 76px - var(--st,0px));gap:6px;padding:10px 14px}.fl-karte .sagt .pf{width:40px;height:40px}.fl-schritte{gap:5px}.fl-schritte li{padding:5px 10px;font-size:14px}.fl-schritte small{font-size:12px}.fl-schritte em{width:26px;height:26px;line-height:26px;font-size:16px}.fl-karte h2{font-size:21px}.fl-sterne svg{width:34px;height:34px}.fl-fuss{bottom:-10px;margin:0 -14px -10px;padding:6px 14px 10px}}
@media(max-height:460px){.fl-schritte small{display:none}.fl-schritte{grid-template-columns:repeat(3,1fr)}.fl-schritte li{flex-direction:column;text-align:center;gap:4px}.fl-unten{display:flex;align-items:flex-end;justify-content:space-between}.fl-knoepfe{display:contents}.fl-knoepfe>:first-child{order:1}.fl-instr{order:2}.fl-knoepfe>:last-child{order:3}.fl-knoepfe button{flex:0 1 190px}.fl-bla{top:calc(70px + var(--st,0px));font-size:14px;padding:4px 12px 4px 4px;max-width:min(470px,58%)}.fl-bla .pf{width:34px;height:34px}.fl-knoepfe button{min-height:58px;font-size:19px;max-width:190px}.fl-unten{gap:6px;bottom:calc(8px + var(--sb,0px))}.fl-instr>span{min-width:64px;padding:2px 6px}.fl-karte{top:calc(70px + var(--st,0px));max-height:calc(100% - 78px - var(--st,0px));grid-template-columns:1fr 1fr;align-items:center;width:min(calc(100% - 24px),620px);padding:12px}.fl-karte>*{grid-column:1/-1}.fl-karte .fl-halb{grid-column:auto}}
@media(max-height:460px) and (orientation:landscape){.fl-unten{left:auto;right:max(12px,env(safe-area-inset-right,0px));max-width:none;width:calc(100% - 24px)}}
/* Flug-Upgrades: Flieger-Werkstatt */
.fl-fuss.zwei{display:grid;grid-template-columns:1fr 1.25fr;gap:8px;align-items:stretch}.fl-fuss.zwei .knopf{padding-inline:8px}
.fl-wk-auf{flex-direction:column;gap:1px;color:#1d2b53}.fl-wk-auf small{font:800 12px/1.1 system-ui,sans-serif;color:#c2125f}
.fl-wk-kopf{display:grid;gap:4px}.fl-wk-geld{margin:0;font-weight:800;font-size:15px;color:#56638a;display:flex;align-items:center;justify-content:center;gap:6px}.fl-wk-geld .muenze{width:24px;height:24px}.fl-wk-geld b{font:400 21px/1 var(--titel);color:#1d2b53}
.fl-wk-liste{display:grid;gap:8px;text-align:left}
.fl-wk-teil{display:grid;grid-template-columns:60px 1fr auto;gap:10px;align-items:center;background:#f3f6fd;border-radius:18px;padding:8px 10px}.fl-wk-teil.voll{background:linear-gradient(100deg,#fff1b8,#ffd3e6)}
.fl-wk-teil img,.fl-wk-gross{width:60px;height:60px;border-radius:14px;background:linear-gradient(#bfe3ff,#f2f9ff);object-fit:contain}
.fl-wk-gross{width:120px;height:120px;border-radius:22px;justify-self:center;margin:auto}
.fl-wk-teil b{display:block;font:400 18px/1.1 var(--titel)}.fl-wk-stufe{display:flex;align-items:center;gap:6px;font-weight:800;font-size:12.5px;color:#56638a;margin:2px 0}
.fl-wk-punkte{display:inline-flex;gap:4px}.fl-wk-punkte i{width:11px;height:11px;border-radius:50%;background:#dfe6f5;box-shadow:inset 0 0 0 1.5px #c9d3ea}.fl-wk-punkte i.an{background:#ff2e88;box-shadow:none}
.fl-wk-teil small{display:block;font-weight:700;font-size:13px;line-height:1.25;color:#56638a}.fl-wk-teil small em{font-style:normal;color:#1d2b53}.fl-wk-teil .fl-wk-fehlt{color:#c2125f;margin-top:2px}
.fl-wk-teil .knopf{min-height:50px;min-width:88px;padding:4px 10px 7px;font-size:17px;gap:4px}.fl-wk-teil .knopf .muenze{width:20px;height:20px}
.fl-wk-fertig{font:400 16px/1.1 var(--titel);color:#c2125f;padding:0 6px;text-align:center}
.fl-wk-frage{margin:0;font-weight:700;font-size:15.5px;line-height:1.3}
@media(max-width:360px){.fl-wk-teil{grid-template-columns:48px 1fr;padding:8px}.fl-wk-teil img{width:48px;height:48px}.fl-wk-teil>:last-child{grid-column:1/-1;justify-self:stretch}.fl-wk-teil .knopf{width:100%}.fl-wk-fertig{justify-self:end}}
@media(max-height:520px){.fl-wk-gross{width:84px;height:84px}.fl-wk-frage{font-size:14.5px}}
@media(max-height:460px){.fl-wk-kopf{display:flex;justify-content:center;align-items:center;gap:16px;flex-wrap:wrap}.fl-wk .fl-fuss .knopf{min-height:46px;font-size:18px}.fl-wk-liste{grid-template-columns:1fr 1fr}.fl-wk-teil{grid-template-columns:48px 1fr auto;gap:8px;padding:6px 8px}.fl-wk-teil img{width:48px;height:48px}.fl-wk-teil .knopf{min-width:78px;min-height:46px;font-size:16px}.fl-wk-gross{width:72px;height:72px;grid-column:1/-1}}`;
    document.head.append(s);
  }

  // ---------- Modelle ----------
  const schild = (text, w, h, f = '#1d2b53', b = '#ffffff') => { const t = K.tex(512, Math.round(512 * h / w), (c, W, H) => { c.fillStyle = b; c.fillRect(0, 0, W, H); c.font = `400 ${Math.round(H * .62)}px "Lilita One", "Trebuchet MS", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = f; c.fillText(text, W / 2, H * .54); }); const m = new T.Mesh(new T.PlaneGeometry(w, h), own(new T.MeshBasicMaterial({ map: t, toneMapped: false }))); m.geometry.userData.own = true; m.userData.tex = t; return m; };
  // Der Flieger von Lars Air: weiß, dunkelblauer Bauch, gelber Streifen, Leitwerk in Pink und Türkis (Johanna und Paulina)
  function flieger(o = {}) {
    const q = new T.Group(), w = M(o.rumpf || F0.weiss, { roughness: .3 }), nv = M(o.bauch || F0.navy, { roughness: .38 }), ge = o.gold ? K.GOLD : M(o.streif || F0.gelb, { roughness: .35 }), fl = M('#e3e8ef', { roughness: .4, metalness: .2 });
    const P = [[.001, -2.3], [.17, -2.12], [.34, -1.55], [.45, -.6], [.47, .6], [.45, 1.3], [.35, 1.85], [.18, 2.15], [.001, 2.27]], P2 = P.slice(1, -1).map(([r, y]) => [r * 1.018, y]);
    la(q, w, P, [0, 0, 0], [-Math.PI / 2, 0, 0]); la(q, nv, P2, [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], Math.PI / 2 + .12, Math.PI - .24);
    for (const a of [Math.PI / 2 - .2, Math.PI * 1.5 - .02]) la(q, ge, P2.map(([r, y]) => [r * 1.006, y]), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], a, .22);
    for (let i = 0; i < 10; i++) for (const s of [-1, 1]) sp(q, '#22305e', .05, [s * .455, .17, -1.15 + i * .27], [.45, 1.15, 1]);
    sp(q, '#22305e', .22, [0, .2, -1.86], [1.25, .55, 1.1]);
    const wing = (sx, z0, z1, zt0, zt1, y, d) => ex(q, fl, [[-sx, zt0], [-sx, zt1], [-.3, z1], [.3, z1], [sx, zt1], [sx, zt0], [.3, z0], [-.3, z0]], d, .02, [0, y, 0], [Math.PI / 2, 0, 0]);
    wing(2.35, -.62, .55, .28, .64, -.16, .07); wing(.95, 1.62, 2.18, 2.02, 2.26, .18, .05);
    for (const s of [-1, 1]) { bx(q, M(s < 0 ? F0.pink : F0.tuerkis, { roughness: .35 }), [.05, .42, .3], [s * 2.35, .02, .5], [0, 0, s * .2], .02); const e = cy(q, nv, [.19, .16, .78, 18], [s * 1.05, -.42, -.12], [Math.PI / 2, 0, 0]); e.castShadow = true; to(q, ge, [.18, .035], [s * 1.05, -.42, -.52]); cy(q, '#3a4566', [.15, .15, .02, 18], [s * 1.05, -.42, -.5], [Math.PI / 2, 0, 0]); bx(q, nv, [.06, .22, .4], [s * 1.05, -.24, -.05], undefined, .02); }
    ex(q, M(F0.navy, { roughness: .4 }), [[-1.3, .28], [-2.05, 1.38], [-2.44, 1.38], [-2.3, .28]], .08, .015, [0, 0, 0], [0, Math.PI / 2, 0]);
    ex(q, M(F0.pink, { roughness: .35 }), [[-1.5, .55], [-2.0, 1.27], [-2.13, 1.27], [-1.68, .55]], .1, 0, [0, 0, 0], [0, Math.PI / 2, 0]);
    ex(q, M(F0.tuerkis, { roughness: .35 }), [[-1.78, .55], [-2.22, 1.17], [-2.33, 1.17], [-1.92, .55]], .1, 0, [0, 0, 0], [0, Math.PI / 2, 0]);
    const b = K.bake(q); b.traverse(m => { m.castShadow = true; });
    const r = new T.Group(); r.add(b);
    if (!o.ohneText) for (const s of [-1, 1]) { const t = schild('Lars Air', .95, .22, F0.navy, '#00000000'); t.material.transparent = true; t.material.toneMapped = true; t.position.set(s * .468, .02, -.15); t.rotation.y = s * Math.PI / 2; t.castShadow = false; r.add(t); }
    // Fahrwerk: wird nach dem Start eingeklappt
    const rad = new T.Group(); for (const [x, z] of [[0, -1.5], [-.55, .2], [.55, .2]]) { cy(rad, '#c9d2da', [.035, .035, .4, 8], [x, -.42, z]); cy(rad, '#22242e', [.11, .11, .1, 14], [x, -.56, z], [0, 0, Math.PI / 2]); }
    if (o.licht) for (const s of [-1, 1]) { const l = new T.Mesh(new T.SphereGeometry(.09, 10, 8), own(new T.MeshBasicMaterial({ color: '#fff6c4', toneMapped: false }))); l.geometry.userData.own = true; l.position.set(s * .6, -.16, -.62); r.add(l); }
    r.add(rad); r.userData.rad = rad; return r;
  }
  // Stern-Magnet: goldener Ring vor der Nase
  // Super-Magnet aus der Werkstatt (n = 1..3): größer, mehr Knöpfe, andere Farbe, ab Stufe 2 ein zweiter Ring
  function magnet(q, n = 0) { const mg = new T.Group(), R = .62 * (1 + .15 * n), f = MAGF[n], e = MAGE[n]; to(mg, M(f, { e, roughness: .3, metalness: .5 }), [R, .05 + .01 * n], [0, 0, 0]); for (let i = 0, k = 6 + 2 * n; i < k; i++) { const a = i / k * Math.PI * 2; sp(mg, M(f, { e }), .07, [Math.cos(a) * R, Math.sin(a) * R, 0]); } if (n >= 2) to(mg, M('#ffffff', { e: f, roughness: .3 }), [R * .72, .025], [0, 0, 0]); mg.position.set(0, 0, -2.05); mg.userData.n = n; q.add(mg); return mg; }
  // Sichtbare Werkstatt-Teile am Flieger: Turbo-Flammen (und Kondensstreifen), Glitzer-Sterne im Lack, Schild-Kugeln mit Schutzblase
  function ausbau(q, u, foto) {
    const g = new T.Group(), mat = (c, o = {}) => own(new T.MeshBasicMaterial({ color: c, toneMapped: false, ...o })), mesh = (geo, m, p, r, s) => { geo.userData.own = true; const x = new T.Mesh(geo, m); x.position.set(...p); if (r) x.rotation.set(...r); if (s) x.scale.set(...s); x.castShadow = false; g.add(x); return x; };
    g.userData = { flamme: [], streif: [], glitzer: [], kugel: [] };
    if (u.turbo) {
      const n = u.turbo, L = .45 + .3 * n, au = n >= 3 ? '#4fc3ff' : '#ff8a2a', in_ = n >= 3 ? '#e8fbff' : n >= 2 ? '#fff3a0' : '#ffd25a';
      for (const s of [-1, 1]) { const f = new T.Group(); f.position.set(s * 1.05, -.42, .3); const a = mesh(new T.ConeGeometry(.15, 1, 14, 1, true), mat(au, { transparent: true, opacity: .85, depthWrite: false, blending: foto ? T.NormalBlending : T.AdditiveBlending, side: T.DoubleSide }), [0, 0, .5], [Math.PI / 2, 0, 0]); f.add(a); const b = mesh(new T.ConeGeometry(.08, .6, 10, 1, true), mat(in_, { transparent: true, opacity: .95, depthWrite: false, blending: foto ? T.NormalBlending : T.AdditiveBlending, side: T.DoubleSide }), [0, 0, .3], [Math.PI / 2, 0, 0]); f.add(b); f.scale.set(1, 1, L); g.add(f); g.userData.flamme.push(f); const gl = mesh(new T.CircleGeometry(.13 + .03 * n, 20), mat(au, { transparent: true, opacity: .5, depthWrite: false, blending: foto ? T.NormalBlending : T.AdditiveBlending }), [s * 1.05, -.42, .3]); const gi = mesh(new T.CircleGeometry(.11 + .02 * n, 16), mat(in_, { transparent: true, opacity: .95, depthWrite: false, blending: foto ? T.NormalBlending : T.AdditiveBlending }), [s * 1.05, -.42, .31]); g.userData.glut = (g.userData.glut || []).concat(gl, gi); }
      if (n >= 2 && !foto) for (const s of [-1, 1]) { const t = mesh(new T.BoxGeometry(.05, .05, 1), mat('#ffffff', { transparent: true, opacity: .55, depthWrite: false }), [s * 2.35, -.12, .64 + 1.4 * (n - 1)], null, [1, 1, 2.8 * (n - 1)]); g.userData.streif.push(t); }
    }
    if (u.lack) {
      const n = u.lack, sh = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .045 : .11, a = i / 10 * Math.PI * 2; i ? sh.lineTo(Math.sin(a) * r, Math.cos(a) * r) : sh.moveTo(Math.sin(a) * r, Math.cos(a) * r); }
      const geo = new T.ShapeGeometry(sh), ms = [mat('#ffd23a', { side: T.DoubleSide }), mat('#ffffff', { side: T.DoubleSide }), mat('#ff7fb0', { side: T.DoubleSide })];
      // Rumpfradius an der Stelle z (Nase bei z = -2,3), damit die Sterne genau auf dem Lack sitzen
      const rz = z => { const P = [[-2.27, .001], [-2.15, .18], [-1.85, .35], [-1.3, .45], [-.6, .47], [.6, .45], [1.55, .34], [2.12, .17]]; for (let i = 1; i < P.length; i++) if (z <= P[i][0]) { const [a, ra] = P[i - 1], [b, rb] = P[i]; return ra + (rb - ra) * (z - a) / (b - a); } return .1; };
      const auf = (x, p, nrm) => { x.position.set(...p); x.lookAt(p[0] + nrm[0], p[1] + nrm[1], p[2] + nrm[2]); };
      const orte = [-.4, .3, -1.0, .95, -1.55, 1.4].slice(0, 2 * n), y = -.24;
      for (const s of [-1, 1]) orte.forEach((z, i) => { const r = rz(z), x = Math.sqrt(Math.max(.01, r * r - y * y)) + .012, m = mesh(geo, ms[i % (n >= 2 ? 3 : 2)], [0, 0, 0]); auf(m, [s * x, y, z], [s * x, y, 0]); g.userData.glitzer.push(m); });
      if (n >= 2) for (const s of [-1, 1]) for (const [k, z] of [[1.0, .13], [1.7, .3], [2.15, .42]].slice(0, n)) { const m = mesh(geo, ms[(k * 10 | 0) % 3], [s * k, -.12, z], [-Math.PI / 2, 0, 0], [1.3, 1.3, 1.3]); g.userData.glitzer.push(m); }
      if (n >= 3) for (const [x, ry] of [[.13, Math.PI / 2], [-.04, -Math.PI / 2]]) g.userData.glitzer.push(mesh(geo, ms[0], [x, .95, 2.05], [0, ry, 0], [1.6, 1.6, 1.6]));
      g.userData.gm = ms;
    }
    if (u.schild) {
      const km = mat('#1fa8f0'), rm = mat('#5fd0ff', { transparent: true, opacity: .3, depthWrite: false }); for (let i = 0; i < u.schild; i++) { const k = mesh(new T.SphereGeometry(.14, 14, 10), km, [0, 0, 1]); k.add(new T.Mesh(new T.SphereGeometry(.21, 12, 8), rm)); k.children[0].geometry.userData.own = true; g.userData.kugel.push(k); }
      g.userData.blase = mesh(new T.SphereGeometry(1, 28, 18), mat('#8fe3ff', { transparent: true, opacity: foto ? .22 : 0, depthWrite: false, side: T.DoubleSide }), [0, .25, .1], null, [2.75, 1.35, 2.85]);
      if (foto) g.userData.kugel.forEach((k, i) => { const a = i / u.schild * Math.PI * 2 + .6; k.position.set(Math.cos(a) * .85, Math.sin(a) * .85, 1); });
    }
    q.add(g); return g;
  }
  // Bewegung der Werkstatt-Teile (jedes Bild). luft = Flieger fliegt, gas = Gas am Boden
  function ausbauStep(F, dt) {
    const U = F.upg?.userData; if (!U) return; const t = F.t, luft = F.ph === 'steigen' || F.ph === 'reise' || F.ph === 'anflug' || F.ph === 'runde', tz = F.up.turbo;
    U.flamme.forEach((f, i) => { const z = luft ? (F.ph === 'anflug' ? .55 : 1) : F.ph === 'rollen' && F.gas ? .5 : 0; f.visible = z > 0; if (z) f.scale.set(1 + Math.sin(t * 37 + i) * .08, 1 + Math.sin(t * 41 + i * 2) * .08, (.45 + .3 * tz) * z * (1 + Math.sin(t * 29 + i * 3) * .12)); });
    if (U.glut) U.glut.forEach((m, i) => { const z = U.flamme[0]?.visible; m.visible = !!z; if (z) m.scale.setScalar(1 + Math.sin(t * 33 + i) * .12); });
    U.streif.forEach(s => { s.visible = F.ph === 'reise' || F.ph === 'steigen'; s.material.opacity = .4 + Math.sin(t * 5) * .12; });
    // Sternen-Lack: Glitzer-Spur hinter den Flügelspitzen (je Stufe mehr)
    if (F.up.lack && luft && Math.random() < dt * 5 * F.up.lack) { const w = (F.hb ||= { v: v3(0, 0, 0) }).v; F.fl.localToWorld(w.set((Math.random() < .5 ? -1 : 1) * 2.3, -.1, .8)); Spiel.fx.funken(w.clone(), 1, ['#ffd23a', '#ffffff', '#ff7fb0'][Math.floor(Math.random() * 3)], .2); }
    if (U.gm) U.gm.forEach((m, i) => { const k = .75 + .25 * Math.sin(t * 6 + i * 2.1); m.color.setRGB(...(i === 1 ? [k + .25, k + .25, k + .25] : i === 2 ? [1, .5 * k + .1, .69 * k] : [1, .82 * k + .1, .23 * k])); });
    U.kugel.forEach((k, i) => { const n = U.kugel.length, a = t * 2.2 + i / n * Math.PI * 2; k.visible = i < F.schildN; k.position.set(Math.cos(a) * .85, Math.sin(a) * .85, 1); });
    if (U.blase) { F.blaseT = Math.max(0, (F.blaseT || 0) - dt); U.blase.material.opacity = F.blaseT * .55; U.blase.visible = F.blaseT > 0; }
  }
  function ausbauWeg(q) { if (!q) return; q.parent?.remove(q); q.traverse(o => { if (o.geometry?.userData.own) o.geometry.dispose(); if (o.material?.userData.own) o.material.dispose(); }); }
  // Kleiner Werbeflieger mit Banner
  function werbeflieger(text) {
    const q = new T.Group(); cp2(q); const b = K.bake(q), r = new T.Group(); r.add(b);
    const fahne = schild(text, 5.2, 1, '#e8467c', '#fffaf0'); fahne.material.side = T.DoubleSide; fahne.position.set(0, 0, 4.4); fahne.rotation.y = Math.PI / 2; r.add(fahne);
    const pr = new T.Group(); bx(pr, '#2a2a2a', [1.1, .1, .03], [0, 0, 0], undefined, .02); pr.position.set(0, 0, -1.05); r.add(pr); r.userData.pr = pr; return r;
  }
  function cp2(q) { const g = M('#ffd23a', { roughness: .35 }); la(q, g, [[.001, -1.1], [.22, -.9], [.26, 0], [.18, .7], [.06, 1.1], [.001, 1.12]], [0, 0, 0], [-Math.PI / 2, 0, 0]); bx(q, '#ef5d60', [3.2, .06, .5], [0, .18, -.2], undefined, .03); bx(q, '#ef5d60', [1.1, .05, .3], [0, .05, .95], undefined, .02); bx(q, '#ef5d60', [.05, .45, .32], [0, .28, .95], undefined, .02); sp(q, '#22305e', .14, [0, .22, -.35], [1, .7, 1.4]); sp(q, '#ef5d60', .09, [0, 0, -1.08]); }
  // Wolken: einmal bauen, dann nur Kopien
  let WOLKE = null, GEWITTER = null;
  function wolkenform(farbe, dunkel) { const q = new T.Group(), m = M(farbe, { roughness: 1 }); for (const [a, b, c, r] of [[0, 0, 0, 1.6], [1.5, -.3, .3, 1.2], [-1.5, -.35, -.2, 1.15], [.5, .7, -.3, 1.1], [-.6, .6, .4, 1], [2.5, -.6, 0, .8], [-2.5, -.6, .2, .8], [0, -.5, 1, 1]]) { const s = sp(q, m, 1, [a, b, c]); s.scale.setScalar(r); s.castShadow = false; } if (dunkel) { const u = sp(q, M('#3b4152', { roughness: 1 }), 1, [0, -.9, 0]); u.scale.set(3, .5, 1.4); } const b = K.bake(q); b.traverse(m => { m.castShadow = false; m.receiveShadow = false; }); return b; }
  function wolke(farbe) { if (!WOLKE) { WOLKE = wolkenform('#ffffff'); GEWITTER = wolkenform('#6a7184', 1); } return (farbe ? GEWITTER : WOLKE).clone(); }
  function vogel() { const q = new T.Group(), m = M('#2f3540', { roughness: .8 }); sp(q, m, .14, [0, 0, 0], [1, .8, 2]); const f = []; for (const s of [-1, 1]) { const w = new T.Group(); bx(w, m, [.7, .03, .22], [s * .35, 0, 0], undefined, .01); q.add(w); f.push(w); } q.userData.f = f; return q; }
  let STERNFORM = null; // eine Form für alle Sterne (bleibt für den nächsten Flug liegen)
  function stern() { if (!STERNFORM) { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? .3 : .7, a = i / 10 * Math.PI * 2; p.push([Math.sin(a) * r, Math.cos(a) * r]); } STERNFORM = new T.Group(); ex(STERNFORM, M('#ffd23a', { roughness: .25, metalness: .4, e: '#c98a00' }), p, .22, .06, [0, 0, 0]); } return STERNFORM.clone(); }
  function ring(r) { const q = new T.Group(); to(q, M(Spiel.ZF, { roughness: .3, e: '#a0124e' }), [r, .16], [0, 0, 0]); to(q, M('#14224b', { roughness: .5 }), [r + .19, .05], [0, 0, 0]); to(q, M('#14224b', { roughness: .5 }), [r - .19, .05], [0, 0, 0]); return q; }
  function palme(q, x, z, s = 1) { for (let i = 0; i < 6; i++) cy(q, '#9a6a3c', [.09 * s, .12 * s, .5 * s, 7], [x + Math.sin(i * .5) * .1 * i / 6 * s, (.25 + i * .48) * s, z]); for (let i = 0; i < 6; i++) { const b = bx(q, M('#3fa34d', { roughness: .7 }), [1.4 * s, .05, .32 * s], [0, 0, 0], [0, 0, 0], .02); b.position.set(x, 2.95 * s, z); b.rotation.set(0, i / 6 * Math.PI * 2, -.42); b.translateX(.62 * s); } }
  function haus(q, x, z, w, d, h, dach = '#c4553a', wand = '#f4ead8') { bx(q, wand, [w, h, d], [x, h / 2, z], undefined, .05); const r = K.put(q, new T.ConeGeometry(Math.max(w, d) * .75, h * .5, 4), M(dach, { roughness: .7 }), [x, h + h * .25, z], [0, .785, 0], [w / Math.max(w, d), 1, d / Math.max(w, d)]); r.castShadow = true; }
  const feldtex = (farben, n = 7) => { const t = K.tex(512, 512, (c, W, H) => { c.fillStyle = farben[0]; c.fillRect(0, 0, W, H); const st = W / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { c.fillStyle = farben[(i * 7 + j * 3 + (i * j) % 5) % farben.length]; const a = (i * 31 + j * 17) % 9; c.fillRect(i * st + 2, j * st + 2, st - 4 + (a > 6 ? st * .5 : 0), st - 4); if (a % 3 === 0) { c.strokeStyle = '#00000014'; c.lineWidth = 2; for (let k = 6; k < st; k += 9) { c.beginPath(); c.moveTo(i * st + 2, j * st + k); c.lineTo(i * st + st - 2, j * st + k); c.stroke(); } } } }); t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
  function boden(g, w, d, cz, farben, rep, y = 0) { const t = feldtex(farben); t.repeat.set(rep[0], rep[1]); const m = new T.Mesh(new T.PlaneGeometry(w, d), own(new T.MeshStandardMaterial({ map: t, roughness: 1 }))); m.geometry.userData.own = true; m.rotation.x = -Math.PI / 2; m.position.set(0, y, cz); m.receiveShadow = true; m.userData.tex = t; g.add(m); return m; }
  // Landebahn mit Mittellinie, Schwellen und Randlichtern
  function bahn(q, s0, len) {
    const zm = -(s0 + len / 2); bx(q, M('#4a5160', { roughness: .9 }), [7.4, .08, len], [0, .04, zm], undefined, .02); const wm = M('#ffffff', { roughness: .6 });
    for (let s = s0 + 12; s < s0 + len - 10; s += 6) bx(q, wm, [.2, .02, 2.6], [0, .09, -s], undefined, .005);
    for (const e of [s0 + 2.5, s0 + len - 2.5]) for (let i = 0; i < 6; i++) for (const k of [-1, 1]) bx(q, wm, [.36, .02, 3.2], [k * (1.1 + i * .45), .09, -e], undefined, .005);
    for (const k of [-1, 1]) bx(q, wm, [.12, .02, len - 2], [k * 3.4, .09, zm], undefined, .005);
    const lm = M('#ffffff', { e: '#fff6d8' }); for (let s = s0; s <= s0 + len; s += 9) for (const k of [-1, 1]) sp(q, lm, .1, [k * 3.9, .14, -s]);
    for (const k of [-1, 1]) for (let i = 0; i < 4; i++) sp(q, M('#3fdc7a', { e: '#2fd86a' }), .12, [k * (1 + i * .7), .14, -(s0 - .6)]);
    bx(q, M('#8a909c', { roughness: .9 }), [4, .06, len * .8], [13, .03, zm], undefined, .02); for (const z of [s0 + 15, s0 + len - 15]) bx(q, M('#8a909c', { roughness: .9 }), [9, .06, 3.5], [7.5, .03, -z], undefined, .02);
  }
  function terminal(q, x, s, name, dach = '#e8eef5') {
    bx(q, M('#8a909c', { roughness: .9 }), [28, .06, 42], [x + 8, .03, -s], undefined, .02);
    bx(q, K.GLASS || M('#6f9fce', { roughness: .1, metalness: .7 }), [7, 3.4, 30], [x + 18, 1.7, -s], undefined, .08); bx(q, dach, [8, .5, 31], [x + 18, 3.6, -s], undefined, .1);
    cy(q, '#e8eef5', [.7, .9, 9, 14], [x + 22, 4.5, -(s - 20)]); cy(q, M('#6f9fce', { roughness: .1, metalness: .7 }), [1.6, 1.3, 1.6, 14], [x + 22, 9.6, -(s - 20)]); cy(q, '#1d2b53', [1.8, 1.8, .3, 14], [x + 22, 10.5, -(s - 20)]);
  }

  // ---------- Kulissen ----------
  function welt(g, F) {
    const W = new T.Group(), q = new T.Group(); g.root.add(W); F.W = W;
    // Meer überall darunter (folgt dem Flieger), Land von Hannover bis zur Küste
    F.meer = new T.Mesh(new T.PlaneGeometry(900, 900), M('#1673c9', { roughness: .4, metalness: 0 })); F.meer.geometry.userData.own = true; F.meer.rotation.x = -Math.PI / 2; F.meer.position.y = -.35; F.meer.receiveShadow = true; W.add(F.meer);
    F.texe = [boden(W, 800, KUESTE + 200, -(KUESTE - 200) / 2, ['#7fb954', '#94c25e', '#c9c56a', '#6fa84a', '#a8c76a', '#e0cf7a', '#5f9a44'], [14, 18])];
    bx(q, '#f1d9a0', [800, .1, 10], [0, .02, -KUESTE - 3], undefined, .02);
    // Flughafen Hannover
    bahn(q, 0, BAHN); terminal(q, 4, 45, 'HANNOVER');
    for (let i = 0; i < 26; i++) { const s = -30 + i * 9 + (i * 37 % 7), x = (i % 2 ? -1 : 1) * (13 + (i * 13 % 9)); if (x > 0 && s > 10 && s < 90) continue; K.tree(q, x, -s, 1.2 + (i % 3) * .2); }
    for (let i = 0; i < 18; i++) K.tree(q, -18 - (i % 4) * 4, -(10 + i * 7), 1.3 + (i % 3) * .2);
    // Neues Rathaus Hannover mit grüner Kuppel
    { const x = -40, z = -150; bx(q, '#d8c7a2', [22, 7, 7], [x, 3.5, z], undefined, .08); bx(q, '#cbb890', [6, 12, 6], [x, 6, z], undefined, .08); cy(q, '#cbb890', [2.6, 2.8, 3, 16], [x, 13.5, z]); const d = sp(q, M('#5fae8e', { roughness: .5 }), 2.8, [x, 15, z]); d.scale.set(1, 1.2, 1); cy(q, '#5fae8e', [.4, .5, 2.5, 10], [x, 19, z]); sp(q, '#f0b93a', .35, [x, 20.5, z]); for (const k of [-1, 1]) bx(q, '#c4553a', [8, 1.2, 7.4], [x + k * 7, 7.4, z], undefined, .3); }
    for (let i = 0; i < 46; i++) { const s = 120 + i * 15 + (i * 53 % 11), x = (i % 2 ? -1 : 1) * (18 + (i * 29 % 60)); haus(q, x, -s, 2.4 + (i % 3), 2.2, 1.8 + (i % 2), i % 4 ? '#c4553a' : '#6b4a3a'); if (i % 3 === 0) K.tree(q, x + 4, -s - 2, 1.4); }
    const ww = new T.Group(); for (let i = 0; i < 5; i++) { const x = 30 + i * 9, z = -(260 + i * 22); cy(ww, '#f4f4f1', [.18, .3, 12, 8], [x, 6, z]); for (let k = 0; k < 3; k++) { const b = bx(ww, '#f4f4f1', [.3, 5, .12], [0, 0, 0], undefined, .04); b.position.set(x, 12, z + .4); b.rotation.z = k * 2.094; b.translateY(2.5); } } q.add(ww);
    // Mallorca: Küste, Hügel, Berge, Palma mit Kathedrale, Flughafen
    const iz = -(R0 + 10), ins = new T.Group();
    for (const [x, z, rx, rz, c, y] of [[0, iz, 260, 210, '#f1d9a0', .1], [0, iz, 250, 200, '#9fbf62', .3], [-150, iz + 60, 120, 140, '#f1d9a0', .1], [-150, iz + 60, 112, 132, '#9fbf62', .3]]) { const m = cy(ins, M(c, { roughness: 1 }), [1, 1, .5, 56], [x, y - .25, z]); m.scale.set(rx, 1, rz); m.receiveShadow = true; m.castShadow = false; }
    F.texe.push(boden(W, 420, 330, iz - 15, ['#c9b26a', '#a9b05e', '#d8b77a', '#c48b5a', '#9aa457', '#e0c98a', '#b7a35c'], [8, 7], .32));
    for (let i = 0; i < 14; i++) { const x = -70 - (i % 5) * 18 - (i * 7 % 9), z = iz + 140 - i * 16, h = 10 + (i * 13 % 9); const m = cy(ins, M(i % 2 ? '#7d8a55' : '#8f9663', { roughness: .9, flatShading: true }), [.001, 14 + (i % 3) * 4, h, 7], [x, h / 2, z]); m.castShadow = false; }
    for (let i = 0; i < 10; i++) { const x = 40 + (i % 4) * 22, z = iz + 120 - i * 25, b = sp(ins, M('#86a456', { roughness: 1 }), 1, [x, 0, z]); b.scale.set(14, 3.5, 11); b.castShadow = false; }
    const ob = new T.Group(); ob.position.y = .33; ins.add(ob);
    bahn(ob, R0, 95); terminal(ob, 4, R0 + 50, 'PALMA', '#fff1d6');
    for (let i = 0; i < 9; i++) palme(ob, 9 + (i % 3) * 3.2, -(R0 + 30 + i * 4.5), 1.1);
    for (let i = 0; i < 24; i++) { const x = -26 - (i % 6) * 6, z = -(R0 + 60 + Math.floor(i / 6) * 9); bx(ob, i % 3 ? '#fbf7ee' : '#f4e3c3', [4.5, 3 + (i * 7 % 5), 5], [x, 1.5 + (i * 7 % 5) / 2, z], undefined, .1); }
    { const x = -14, z = -(R0 + 112), ins = ob; bx(ins, '#d9b98a', [14, 7, 5], [x, 3.5, z], undefined, .1); for (const k of [-6, -2, 2, 6]) { bx(ins, '#cfae7e', [1, 10, 1], [x + k, 5, z + 2.6], undefined, .1); K.put(ins, new T.ConeGeometry(.7, 2, 4), M('#cfae7e'), [x + k, 11, z + 2.6], [0, .785, 0]); } bx(ins, '#d9b98a', [3, 12, 3], [x - 8, 6, z], undefined, .1); cy(ins, '#7a5230', [1.2, 1.2, .1, 20], [x, 5, z + 2.55], [Math.PI / 2, 0, 0]); }
    for (let i = 0; i < 6; i++) { const x = 40 + i * 14, z = -(R0 - 60 + i * 30); cy(ins, '#d9c9a8', [1.1, 1.4, 4, 10], [x, 2, z]); K.put(ins, new T.ConeGeometry(1.4, 1.4, 10), M('#8e5c31'), [x, 4.6, z]); for (let k = 0; k < 4; k++) { const b = bx(ins, '#fbf7ee', [.25, 2.6, .05], [0, 0, 0], undefined, .02); b.position.set(x, 4, z + 1.3); b.rotation.z = k * 1.571 + .3; b.translateY(1.3); } }
    for (let i = 0; i < 12; i++) palme(ins, (i % 2 ? -1 : 1) * (12 + (i * 11 % 30)), -(R0 - 150 + i * 12), 1.3);
    for (let i = 0; i < 7; i++) { const x = (i % 2 ? -1 : 1) * (25 + i * 9), z = iz + 230 + i * 6; bx(ins, '#ffffff', [1.6, .5, .6], [x, -.25, z], undefined, .2); ex(ins, M('#ffffff'), [[0, 0], [0, 1.8], [1, 0]], .05, 0, [x, 0, z]); }
    q.add(ins); const b = K.bake(q); b.traverse(m => { m.castShadow = false; }); W.add(b);
    // Schilder und Landehilfe-Lichter
    for (const [s, n] of [[45, 'HANNOVER'], [R0 + 50, 'PALMA']]) { const t = schild(n, 12, 1.6); t.position.set(4 + 14.4, 4.6 + (s > KUESTE ? .33 : 0), -s); t.rotation.y = -Math.PI / 2; W.add(t); }
    F.papi = []; if (F.lv >= 2) { const pm = []; for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.SphereGeometry(.28, 10, 8), own(new T.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }))); m.geometry.userData.own = true; m.position.set(-5.2 - i * .8, .75, -(R0 + 12)); W.add(m); pm.push(m); } F.papi = pm;
      F.anfl = []; for (let i = 0; i < 12; i++) { const m = new T.Mesh(new T.SphereGeometry(.3, 10, 8), own(new T.MeshBasicMaterial({ color: '#fff3c4', toneMapped: false }))); m.geometry.userData.own = true; m.position.set(0, .5, -(R0 - 8 - i * 9)); W.add(m); F.anfl.push(m); } }
    // Deko-Wolken neben und unter der Flugbahn
    for (let i = 0; i < 38; i++) { const c = wolke(); const s = 250 + i * 42, li = i % 3 === 0 && s < 1300 ? 0 : i % 2 ? -1 : 1; c.position.set(li ? li * (17 + (i * 23 % 22)) : (i * 7 % 10) - 5, li ? 6 + (i * 11 % 16) : 4 + (i % 2), -s); c.scale.setScalar(2 + (i % 4) * .7); W.add(c); }
    // Gischt auf dem Meer
    F.gi = new T.InstancedMesh(new T.CircleGeometry(.5, 8), own(new T.MeshBasicMaterial({ color: '#e9f6ff', transparent: true, opacity: .55, depthWrite: false })), 90); F.gi.geometry.userData.own = true; F.gi.frustumCulled = false; F.gb = Array.from({ length: 90 }, (_, i) => [(i * 73.13) % 300, (i * 41.7) % 300, .6 + (i % 4) * .4]); W.add(F.gi);
    // Luftschlieren für Turbulenzen
    F.luft = new T.InstancedMesh(new T.BoxGeometry(.04, .04, 3.2), own(new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .5, depthWrite: false })), 40); F.luft.geometry.userData.own = true; F.luft.frustumCulled = false; F.luft.visible = false; F.lb = Array.from({ length: 40 }, (_, i) => [((i * 37) % 26) - 13, ((i * 19) % 14) - 7, (i * 23) % 60]); W.add(F.luft);
  }
  // Was auf der Strecke liegt: Sterne, Ringe, Vögel, Gewitter, Flieger, Turbulenzen
  function plan(F) {
    const L = [], X = [-4.5, 0, 4.5], Y = [ALT - 2.5, ALT, ALT + 2.5], z = a => a[Math.floor(Math.random() * a.length)], add = (art, s, x, y, o = {}) => L.push({ art, s, x, y, x0: x, y0: y, ...o });
    const bogen = (s, x0, x1, y0, y1, n = 6) => { for (let i = 0; i < n; i++) { const k = i / (n - 1); add('stern', s + i * 11, x0 + (x1 - x0) * k, y0 + (y1 - y0) * Math.sin(k * Math.PI)); } };
    bogen(250, -4, 4, ALT, ALT + 2); add('ring', 340, 0, ALT + 1); bogen(380, 4, -4, ALT, ALT - 2.5); add('ring', 460, z(X), z(Y));
    add('voegel', 520, z(X), ALT); bogen(560, -4.5, -4.5, ALT - 2, ALT + 2, 5); add('voegel', 640, z(X), ALT + 1.5); add('ring', 700, z(X), z(Y)); bogen(730, 4, 0, ALT + 1, ALT + 1, 4);
    { let g = z([0, 1, 2]); for (const s of [830, 900, 970]) { for (let i = 0; i < 3; i++) if (i !== g) add('gewitter', s, X[i] * 1.1, ALT + (i - 1) * .8); add('stern', s, X[g], ALT); add('stern', s - 12, X[g], ALT); g = (g + z([1, 2])) % 3; } }
    add('ring', 1030, z(X), z(Y)); add('turb', 1070, 0, 0, { bis: 1220 }); for (let i = 0; i < 9; i++) add('stern', 1085 + i * 15, Math.sin(i * .9) * 4, ALT + Math.cos(i * .7) * 2); add('ring', 1200, 0, ALT);
    add('flieger', 1280, 0, ALT); bogen(1310, -4, 4, ALT - 2, ALT - 2, 5); add('werbung', 1390, z([-4.5, 4.5]), ALT + 1.2); bogen(1420, 0, 0, ALT + 2, ALT - 2, 4);
    // Landeanflug: Ringe auf dem Gleitpfad
    for (let s = SA + 40; s < TD - 40; s += 46) add('ring', s, 0, glide(s) + H0 * .2, { anflug: 1 });
    return L;
  }
  function deko(F, it) {
    const W = F.W, rr = F.lv >= 2 ? 2.1 : 1.65; let m;
    if (it.art === 'stern') { m = stern(); it.r = 1.25; }
    else if (it.art === 'ring') { m = ring(it.anflug ? rr * 1.15 : rr); it.r = (it.anflug ? rr * 1.15 : rr) - .1; }
    else if (it.art === 'gewitter') { m = new T.Group(); const c = wolke(1); c.scale.setScalar(1.5); m.add(c); const bl = new T.Group(), bm = own(new T.MeshBasicMaterial({ color: '#fff36b', toneMapped: false })); let y = -1.2, x = 0; for (let i = 0; i < 4; i++) { const n = new T.Mesh(new T.BoxGeometry(.14, 1, .14), bm); n.geometry.userData.own = true; const nx = x + (i % 2 ? .45 : -.45); n.position.set((x + nx) / 2, y - .5, .6); n.rotation.z = Math.atan2(nx - x, 1); bl.add(n); x = nx; y -= 1; } bl.visible = false; m.add(bl); m.userData.bl = bl; it.r = 2.7 * (F.lv >= 3 ? .85 : 1); }
    else if (it.art === 'voegel') { m = new T.Group(); m.userData.v = []; for (let i = 0; i < 7; i++) { const v = vogel(); const k = Math.ceil(i / 2) * (i % 2 ? 1 : -1); v.position.set(k * .9, -Math.abs(k) * .25, Math.abs(k) * .7); v.rotation.y = Math.PI; m.add(v); m.userData.v.push(v); } it.r = 2.1 * (F.lv >= 3 ? .85 : 1); }
    else if (it.art === 'flieger') { m = flieger({ rumpf: '#eef2f7', bauch: '#c0392b', streif: '#ffffff', ohneText: 1 }); m.userData.rad.visible = false; m.rotation.y = Math.PI; m.scale.setScalar(1.1); it.r = 2.3 * (F.lv >= 3 ? .85 : 1); it.wart = 1; }
    else if (it.art === 'werbung') { m = werbeflieger(`Hallo ${S.name || 'Pilotin'}!`); it.r = 1.9 * (F.lv >= 3 ? .85 : 1); }
    else return;
    m.position.set(it.x, it.y + H0, -it.s); W.add(m); it.m = m;
  }

  // ---------- Onkel Lars im Cockpit: höchstens eine Sprechblase auf einmal ----------
  function sag(F, k, prio = 1) {
    const L = TX()[k]; if (!L) return; const t = Array.isArray(L) ? eins(L) : L;
    if (prio < 3 && F.bb > F.t && (F.bp > prio || F.t - F.ba < 1.6)) { if (prio >= 2 && (!F.next || F.next[1] <= prio)) F.next = [k, prio]; return; }
    F.ba = F.t; F.bb = F.t + 2.6 + t.length * .055; F.bp = prio; const e = F.ui.bla; e.querySelector('p').textContent = t; e.classList.remove('weg'); Snd.blub?.();
    const d = typeof LARS_TON !== 'undefined' && LARS_TON[t]; try { if (S.ton && (d || S.vor)) Stimme.sag(t, null, false, d || undefined); } catch {}
  }
  function blase(F) { if (F.bb && F.t > F.bb) { F.bb = 0; F.ui.bla.classList.add('weg'); } if (!F.bb && F.next && F.t > F.ba + 1.8) { const n = F.next; F.next = null; sag(F, ...n); } }
  const pkt = (F, n, wo, wort) => { F.pk = Math.max(0, F.pk + n); if (wort) Spiel.wort(wort, wo, n > 0 ? 'gold' : 'rot'); };

  // ---------- Ton: leises Triebwerksrauschen ----------
  function motor(F) {
    const ac = Snd.ac(); if (!ac) return; try { const n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = l * .96 + (Math.random() * 2 - 1) * .04; d[i] = l * 6; } n.buffer = b; n.loop = true; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 200; const gn = ac.createGain(); gn.gain.value = 0; n.connect(f).connect(gn).connect(ac.destination); n.start(); F.ton = { n, f, gn, ac }; } catch {}
  }
  function tonStep(F) { const o = F.ton; if (!o) return; const k = klemm(F.v / VMAX, 0, 1), boden = F.ph === 'rollen' || F.ph === 'rollaus'; o.f.frequency.setTargetAtTime(160 + k * 520 + (F.gas ? 200 : 0), o.ac.currentTime, .2); o.gn.gain.setTargetAtTime(!S.ton || document.hidden ? 0 : F.ph === 'intro' || F.ph === 'fertig' ? .03 : (boden ? .05 + k * .1 : .07), o.ac.currentTime, .3); }

  // ---------- Oberfläche ----------
  function hud(g, F) {
    css(); const gui = Spiel.gui; gui.innerHTML = `<div class="fl-hud"><div class="fl-blitz"></div><div class="fl-bla weg">${Fig.bild('lars')}<p></p></div><div class="fl-unten"><div class="fl-instr"></div><div class="fl-knoepfe"></div></div></div>`;
    F.ui = { bla: gui.querySelector('.fl-bla'), instr: gui.querySelector('.fl-instr'), kn: gui.querySelector('.fl-knoepfe'), blitz: gui.querySelector('.fl-blitz') };
    $('gname').textContent = 'Flug nach Malle';
    // Pilotenstufe als Bild oben im Kopf, wie die Ausrüstung in den anderen Spielen
    F.kopfbild = () => { const e = $('gaus'); if (F.lv) { e.src = World.foto('flugstufe' + F.lv, () => { const q = flieger({ gold: F.lv >= 3, ohneText: 1, licht: F.lv >= 2 }); q.userData.rad.visible = false; if (F.lv >= 1) magnet(q); q.rotation.set(.25, -.75, 0); return q; }); e.alt = STUFE[F.lv][1]; e.title = `Pilotenstufe ${F.lv}: ${STUFE[F.lv][1]}`; e.hidden = false; } else e.hidden = true; };
  }
  // Knöpfe zum Festhalten (Gas, Langsamer) und zum Antippen (Abheben, Neigen, Überspringen)
  function knoepfe(F, art) {
    if (F.kart === art) return; F.kart = art; F.gas = F.brems = false; const e = F.ui.kn, kb = fein();
    const k = (cls, t, h) => `<button type="button" class="${cls}" data-k="${cls.split(' ')[0]}">${t}${kb && h ? `<small>${h}</small>` : ''}</button>`;
    e.innerHTML = art === 'rollen' ? k('fl-gas', 'Gas geben', 'Leertaste halten') + k('fl-hoch', 'Abheben!', 'Pfeil hoch')
      : art === 'anflug' ? k('fl-brems', 'Langsamer', 'Umschalttaste') + k('fl-gas', 'Gas', 'Leertaste')
      : art === 'reise' ? (F.neigGeht ? k(`fl-neig fl-klein ${F.neig ? 'an' : ''}`, F.neig ? 'Neigen: an' : 'Neigen') : '<span></span>') + (S.flug?.n ? k('fl-skip fl-klein', 'Überspringen') : '') : '';
    for (const b of e.querySelectorAll('button')) {
      const w = b.dataset.k, an = v => { b.classList.toggle('an', v && (w === 'fl-gas' || w === 'fl-brems')); if (w === 'fl-gas') F.gas = v; if (w === 'fl-brems') F.brems = v; };
      // Neigen und Überspringen erst beim Loslassen (click): nur dann darf das iPhone nach dem Lagesensor fragen
      if (w === 'fl-neig' || w === 'fl-skip') { b.addEventListener('click', () => { if (w === 'fl-neig') return neigen(F); if (b.dataset.sicher) F.skip = 1; else { b.dataset.sicher = 1; b.textContent = 'Wirklich überspringen?'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sicher; b.textContent = 'Überspringen'; } }, 3000); } }); b.addEventListener('contextmenu', ev => ev.preventDefault()); continue; }
      b.addEventListener('pointerdown', ev => { ev.preventDefault(); try { b.setPointerCapture(ev.pointerId); } catch {} an(true); if (w === 'fl-hoch') F.zieh = 1; });
      for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, () => an(false));
      b.addEventListener('contextmenu', ev => ev.preventDefault());
    }
  }
  const lampe = (n, t, c) => `<span class="${c}"><i>${n}</i><b>${t}</b></span>`;
  function instr(F) {
    let h = '';
    if (F.ph === 'rollen') { const k = klemm(F.v / VMAX, 0, 1); h = `<span style="min-width:0;background:none"><i>Tempo ${Math.round(F.v * 12)} km/h</i><div class="fl-tempo"><u style="left:${VROT / VMAX * 100}%;right:0"></u><s style="width:${k * 100}%"></s></div></span>`; }
    else if (F.ph === 'anflug') { const v = F.v, sk = -F.vy, near = F.y < 5; h = lampe('Tempo', v > GRUEN[1] ? 'zu schnell' : v < GRUEN[0] ? 'zu langsam' : 'gut', v > GRUEN[1] + 3 || v < GRUEN[0] - 1 ? 'rot' : v > GRUEN[1] || v < GRUEN[0] ? 'warn' : 'ok') + lampe('Sinken', !near ? (F.y - glide(F.s) > 1.6 ? 'zu hoch' : F.y - glide(F.s) < -1.6 ? 'zu tief' : 'gut') : sk > 1.9 ? 'zu schnell!' : sk > 1.2 ? 'etwas schnell' : 'sanft', !near ? (Math.abs(F.y - glide(F.s)) > 1.6 ? 'warn' : 'ok') : sk > 1.9 ? 'rot' : sk > 1.2 ? 'warn' : 'ok') + lampe('Mitte', F.x > .7 ? '← links' : F.x < -.7 ? 'rechts →' : 'gut', Math.abs(F.x) > 2 ? 'rot' : Math.abs(F.x) > .7 ? 'warn' : 'ok'); }
    if (h !== F.ih) { F.ih = h; F.ui.instr.innerHTML = h; }
  }
  // Neigen zum Lenken (iPhone fragt einmal um Erlaubnis)
  function neigen(F) {
    if (F.neig) { F.neig = 0; F.kart = ''; knoepfe(F, 'reise'); return; }
    const los = () => { F.neig = 1; F.n0 = null; addEventListener('deviceorientation', F.ori); F.kart = ''; knoepfe(F, 'reise'); sag(F, 'neigen', 2); };
    const nein = () => sag(F, 'neigenNein', 3), D = window.DeviceOrientationEvent;
    if (D && typeof D.requestPermission === 'function') D.requestPermission().then(r => { if (r === 'granted') los(); else nein(); }).catch(nein); else if (D) los(); else nein();
  }
  function ori(F, e) {
    if (e.gamma == null || e.beta == null) return; const a = (screen.orientation && screen.orientation.angle) ?? window.orientation ?? 0; let lr = e.gamma, fb = e.beta;
    if (a === 90) { lr = e.beta; fb = -e.gamma; } else if (a === -90 || a === 270) { lr = -e.beta; fb = e.gamma; }
    if (F.n0 == null) F.n0 = fb; F.tilt = [klemm(lr / 22, -1, 1), klemm(-(fb - F.n0) / 18, -1, 1)];
  }
  function karte(F, html) { const d = document.createElement('div'); d.className = 'fl-karte'; d.setAttribute('role', 'dialog'); d.setAttribute('data-mehr', ''); /* Scrollpfeil, wenn quer nicht alles hineinpasst */ d.innerHTML = html; Spiel.gui.querySelector('.fl-hud').append(d); return d; }

  // ---------- Ablauf ----------
  function an(g, weiter) {
    const alt = g.d, m = S.flug || {}, F = g.F = { t: 0, ph: 'intro', s: 6, x: 0, y: 0, v: 0, vx: 0, vy: 0, ox: 0, oy: 0, pk: 0, n: { stern: 0, ring: 0 }, hits: 0, ziehF: 0, versuch: 0, lv: stufe(m.sterne || 0), erst: !m.n, weiter, alt, gesagt: {}, wobble: 0, schutz: 0, keys: {}, up: upStand(), extra: 0, geschuetzt: 0 };
    F.schildN = F.up.schild;
    F.neigGeht = 'DeviceOrientationEvent' in window && matchMedia('(pointer: coarse)').matches;
    const sun = []; Spiel.sc.traverse(o => { if (o.isDirectionalLight && o.castShadow) sun.push(o); }); F.sun = sun[0]; if (F.sun) F.sun0 = [F.sun.position.clone(), F.sun.target.position.clone()];
    F.fog = [Spiel.sc.fog.near, Spiel.sc.fog.far, Spiel.sc.fog.color.clone()]; Spiel.sc.fog.near = 90; Spiel.sc.fog.far = 250; Spiel.sc.fog.color.set('#cfe6f7'); Optik.him = ['#3f8fdb', '#cfeaff'];
    welt(g, F); F.L = plan(F); F.L.forEach(it => deko(F, it)); F.maxPk = 100 + 60 + 250 + F.L.reduce((a, it) => a + (it.art === 'stern' ? 10 : it.art === 'ring' ? 25 : 0), 0);
    F.fl = flieger({ gold: F.lv >= 3, licht: F.lv >= 2 }); F.W.add(F.fl);
    if (F.lv >= 1) F.mag = magnet(F.fl, F.up.magnet);
    F.magRing = [[0, 0, -2.05], [0, 0, -2.05], .68 * (1 + .15 * (F.mag ? F.up.magnet : 0))]; F.upg = ausbau(F.fl, F.up);
    F.c = { von: v3(-.95, .3, .55).normalize(), auf: v3(0, 1.4, -2), w: 11, h: 6.5, ob: .14, un: .27 };
    hud(g, F); motor(F);
    F.ori = e => ori(F, e); F.kd = e => { if (F.ph === 'fertig') return; const k = e.key.toLowerCase(); if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift', 'w', 'a', 's', 'd'].includes(k)) { e.preventDefault(); F.keys[k] = 1; if (k === ' ') F.gas = true; if (k === 'shift') F.brems = true; if ((k === 'arrowup' || k === 'w') && F.ph === 'rollen' && !e.repeat) F.zieh = 1; } };
    F.ku = e => { const k = e.key.toLowerCase(); F.keys[k] = 0; if (k === ' ') F.gas = false; if (k === 'shift') F.brems = false; };
    // Fenster verliert den Fokus: keine hängenden Tasten. Tab versteckt: Triebwerk sofort leise (die Bildschleife pausiert dann)
    F.blur = () => { F.keys = {}; F.gas = F.brems = false; F.ui?.kn.querySelectorAll('.an').forEach(b => b.classList.remove('an')); };
    F.vis = () => { if (document.hidden && F.ton) try { F.ton.gn.gain.setTargetAtTime(0, F.ton.ac.currentTime, .05); } catch {} };
    addEventListener('keydown', F.kd); addEventListener('keyup', F.ku); addEventListener('blur', F.blur); document.addEventListener('visibilitychange', F.vis);
    g.d = Object.assign(Object.create(alt), {
      tipp: () => '', blick: g => blick(g.F), step: (g, dt) => step(g, g.F, dt), taste() {},
      down: (g, p) => { F.drag = { p, ox: F.ox, oy: F.oy }; }, move: (g, p) => drag(F, p), up: () => { F.drag = null; },
      knopf: (g, x) => { if (x === 'los') { Snd.klack(); F.karte?.remove(); F.karte = null; F.ph = 'rollen'; knoepfe(F, 'rollen'); sag(F, 'gas', 3); } if (x === 'weiter') { Snd.klack(); fertig(g, F); }
        if (F.ph === 'fertig' && F.ergHtml) { if (/^(werk|wk)/.test(x) && performance.now() < (F.wkSperre || 0)) return; if (x === 'werk') { Snd.klack(); werkstatt(F); } else if (x === 'wkraus') { Snd.klack(); zeigKarte(F, F.ergHtml.replace(/<button[^>]*data-g="werk"[^]*?<\/button>/, werkKnopf())); } else if (x.startsWith('wk:')) { Snd.klack(); werkFrage(F, x.slice(3)); } else if (x.startsWith('wkja:')) werkKauf(F, x.slice(5)); } },
      ende: g => { aufraeumen(g, F); alt.ende.call(alt, g); },
    });
    if (F.erst) { F.karte = karte(F, `<h2>Du bist die Pilotin!</h2><div class="sagt">${Fig.bild('lars')}<p>${TX().hallo || ''}</p></div><ol class="fl-schritte"><li><em>1</em><span>Gas geben und abheben<small>${fein() ? 'Leertaste halten, dann Pfeil hoch' : 'Gas-Knopf halten, dann Abheben drücken'}</small></span></li><li><em>2</em><span>Lenken, Sterne sammeln, ausweichen<small>${fein() ? 'Pfeiltasten oder mit der Maus ziehen' : 'Mit dem Finger ziehen'}</small></span></li><li><em>3</em><span>Langsam und sanft landen<small>Durch die pinken Ringe auf die Bahn</small></span></li></ol><div class="fl-fuss"><button class="knopf gelb breit" data-g="los">Los geht’s!</button></div>`); const t = TX().hallo; const d = t && typeof LARS_TON !== 'undefined' && LARS_TON[t]; try { if (t && S.ton && (d || S.vor)) Stimme.sag(t, null, false, d || undefined); } catch {} }
    else { F.ph = 'rollen'; knoepfe(F, 'rollen'); sag(F, 'start', 3); }
    Snd.wusch?.();
  }
  function drag(F, p) {
    if (!F.drag) return; const h = Spiel.host, kx = 2 * BX / (h.clientWidth * .7), ky = 2 * BY / (h.clientHeight * .45);
    if (F.ph === 'rollen' && F.drag.p.y - p.y > 40) { F.zieh = 1; F.drag.p = p; return; }
    F.ox = klemm(F.drag.ox + (p.x - F.drag.p.x) * kx, -BX, BX); F.oy = klemm(F.drag.oy - (p.y - F.drag.p.y) * ky, -BY, BY);
  }
  function blick(F) { const c = F.c; return { von: [c.von.x, c.von.y, c.von.z], auf: [c.auf.x, c.auf.y, c.auf.z], w: c.w, h: c.h, oben: c.ob, unten: c.un }; }
  function abheben(F, wie) {
    F.ph = 'steigen'; F.zieh = 0; F.tAb = F.t; knoepfe(F, ''); F.v = Math.max(F.v, VROT);
    const n = wie === 'gut' ? Math.max(40, 100 - F.ziehF * 15) : 40; pkt(F, n, v3(F.x, F.y + 2, -F.s - 3), `+${n}`); F.start = wie;
    if (wie === 'gut') { Snd.gut(4); sag(F, 'abheben', 3); } else sag(F, 'knapp', 3);
  }
  function step(g, F, dt) {
    F.t += dt; const P = F.fl, ph = F.ph, kk = F.keys; if (F.kopfbild) { F.kopfbild(); F.kopfbild = null; }
    if (F.skip) { F.skip = 0; return weg(g, F); }
    // Lenken: Ziehen, Pfeiltasten oder Neigen verschieben das Ziel (ox, oy)
    const kx = (kk.arrowright || kk.d ? 1 : 0) - (kk.arrowleft || kk.a ? 1 : 0), ky = (kk.arrowup || kk.w ? 1 : 0) - (kk.arrowdown || kk.s ? 1 : 0);
    if (ph !== 'rollen') { if (kx) F.ox = klemm(F.ox + kx * 8 * dt, -BX, BX); if (ky) F.oy = klemm(F.oy + ky * 5.5 * dt, -BY, BY); if (F.neig && F.tilt && !F.drag) { F.ox = F.tilt[0] * BX; F.oy = F.tilt[1] * BY; } } F.hochTief = !!(ky || F.drag);
    if (ph === 'intro') { /* wartet auf den Knopf */ }
    else if (ph === 'rollen') {
      if (F.gas) F.v = Math.min(VMAX, F.v + 7.5 * dt); else F.v = Math.max(0, F.v - 2.5 * dt);
      if (F.v > 1 && !F.gesagt.roll) F.gesagt.roll = 1; if (F.v >= VROT && !F.gesagt.hoch) { F.gesagt.hoch = 1; sag(F, 'hoch', 3); F.ui.kn.querySelector('.fl-hoch')?.classList.add('bereit'); Snd.gut(2); }
      if (F.zieh) { F.zieh = 0; if (F.v >= VROT) abheben(F, 'gut'); else { F.ziehF++; F.bob = .5; sag(F, 'zufrueh', 3); Snd.schlecht(); } }
      if (ph === 'rollen' && F.ph === 'rollen') { F.s += F.v * dt; if (F.s > BAHN - 9) { if (F.v >= VROT * .8) abheben(F, 'knapp'); else { F.s = BAHN - 9; F.v = Math.max(F.v, VROT * .8); } } }
      if (F.v < .5 && F.t - (F.ruh || 0) > 7) { F.ruh = F.t; sag(F, 'gas', 2); }
      F.bob = Math.max(0, (F.bob || 0) - dt);
    } else if (ph === 'steigen' || ph === 'reise') {
      const tb = F.up.turbo, vz = F.s > SA - 150 ? REISE : REISE * (1 + .1 * tb); F.v = F.v <= vz ? Math.min(vz, F.v + (3 + .5 * tb) * dt) : Math.max(vz, F.v - 4 * dt); F.s += F.v * dt;
      if (ph === 'steigen') { F.vy = Math.min(4.5, (ALT - F.y) * .7 + .8); F.vx = klemm((F.ox - F.x) * 1.8, -6, 6); if (F.t - F.tAb > 1.6) P.userData.rad.visible = false; if (F.y >= ALT - .6) { F.ph = 'reise'; knoepfe(F, 'reise'); if (F.erst || !F.gesagt.lenk) { F.gesagt.lenk = 1; sag(F, 'lenken', 2); } } }
      else { const ty = ALT + F.oy; F.vx = klemm((F.ox - F.x) * 2.4, -7, 7); F.vy = klemm((ty - F.y) * 2.4, -5, 5); }
      if (F.turb) { F.vx += Math.sin(F.t * 7.3) * 2.6 + Math.sin(F.t * 13.1) * 1.4; F.vy += Math.sin(F.t * 9.7 + 1) * 2.2 * (F.lv >= 3 ? .5 : 1); }
      F.x += F.vx * dt; F.y += F.vy * dt;
      if (F.s > KUESTE && !F.gesagt.meer) { F.gesagt.meer = 1; sag(F, 'meer', 1); }
      if (F.s > SA - 130 && !F.gesagt.insel) { F.gesagt.insel = 1; sag(F, 'insel', 3); }
      if (F.s >= SA) { F.ph = 'anflug'; F.tAn = F.t; knoepfe(F, 'anflug'); F.ruhig = Math.max(0, 60 - F.hits * 20); F.extra += F.ruhig - Math.max(0, 60 - (F.hits + F.geschuetzt) * 20); pkt(F, F.ruhig, v3(F.x, F.y + 2.5, -F.s - 4), F.ruhig ? `+${F.ruhig}` : ''); if (F.up.turbo) { const b = 25 * F.up.turbo; F.extra += b; pkt(F, b, v3(F.x + 2.5, F.y + .5, -F.s - 4), `Turbo +${b}`); } sag(F, 'anflug', 3); F.oy = klemm(F.y - glide(F.s), -BY, BY); if (F.neig) { F.neig = 0; removeEventListener('deviceorientation', F.ori); sag(F, 'finger', 2); } }
    } else if (ph === 'anflug') anflug(g, F, dt);
    else if (ph === 'runde') { F.rt += dt; F.v = Math.min(27, F.v + 3 * dt); F.s += F.v * dt; F.vy = Math.min(3.5, F.vy + 6 * dt); F.y += F.vy * dt; F.vx = -F.x * .8; F.x += F.vx * dt; if (F.rt > 1.4 && !F.blitz) { F.blitz = 1; F.ui.blitz.classList.add('an'); } if (F.rt > 1.9) neuAnflug(F); }
    else if (ph === 'rollaus') { const rest = Math.max(1, R0 + 86 - F.s); F.v = Math.max(0, F.v - Math.max(7, F.v * F.v / (2 * rest)) * dt); F.s += F.v * dt; F.y = 0; F.vy = 0; F.vx = -F.x * .6; F.x += F.vx * dt; if (F.v <= 0) { F.ph = 'fertig'; F.ft = F.t; knoepfe(F, ''); } }
    else if (ph === 'fertig') { if (!F.karte && F.t - F.ft > 1.3) ergebnis(g, F); }
    if (F.blitz && F.ph !== 'runde' && F.t - F.blitzT > .3) { F.blitz = 0; F.ui.blitz.classList.remove('an'); }
    welt3(F, dt); ausbauStep(F, dt); dinge(F, dt); kamera(F, dt); blase(F); instr(F); tonStep(F);
    Spiel.stand(klemm(F.s / (R0 + 40), 0, 1), `${F.pk} Punkte`);
  }
  function anflug(g, F, dt) {
    const hilfe = F.versuch >= 2, wind = F.versuch >= 2 ? 0 : (F.lv >= 2 ? .45 : .9) * (.7 + .5 * Math.sin(F.t * .45));
    if (hilfe) { F.v += klemm(20 - F.v, -4, 4) * dt; if (F.versuch >= 3) { F.ox = -F.x * .3; F.oy = 0; } else { F.ox += (-F.ox) * dt; F.oy += (0 - F.oy) * dt * .8; } }
    else { if (F.brems) F.v -= 5 * dt; if (F.gas) F.v += 5 * dt; if (!F.hochTief) F.oy -= F.oy * Math.min(1, dt * .7); }
    F.v = klemm(F.v, 15, 32); F.s += F.v * dt;
    const gl = glide(F.s), ty = gl + (F.y < 2.5 ? Math.min(F.oy, .25) : F.oy); F.vx = klemm((F.ox - F.x) * 1.4 + wind, -6, 6); F.vy = klemm(-F.v * ALT / (TD - SA) + (ty - F.y) * 1.5, -4.5, 3);
    if ((F.lv >= 3 || hilfe) && F.y < 1.3) F.vy = Math.max(F.vy, -.55);
    F.x += F.vx * dt; F.y += F.vy * dt;
    // Vor der Bahn nicht aufsetzen: die Sperre liegt immer unter dem Gleitpfad, wer richtig fliegt, merkt sie nie
    const sperre = F.s < R0 - 4 ? Math.max(.15, Math.min(.9, gl - .5)) : 0;
    if (sperre && F.y < sperre) { F.y = sperre; F.vy = Math.max(0, F.vy); if (!F.gesagt.zutief && gl > 1) { F.gesagt.zutief = 1; sag(F, 'zutief', 3); } }
    if (!F.gesagt.lang && F.t > 0 && F.v > GRUEN[1] && F.s > SA + 30) { F.gesagt.lang = 1; sag(F, 'langsam', 2); }
    if (F.v < GRUEN[0] && !F.gesagt.zul) { F.gesagt.zul = 1; sag(F, 'zulangsam', 2); }
    if (Math.abs(F.x) > 1.4 && F.s > SA + 150 && !F.gesagt.mitte) { F.gesagt.mitte = 1; sag(F, 'mitte', 2); }
    if (F.y < 3.2 && F.s > R0 - 70 && !F.gesagt.abf) { F.gesagt.abf = 1; if (F.erst || F.versuch) sag(F, 'abfangen', 3); }
    if (hilfe && !F.gesagt.hilfe) { F.gesagt.hilfe = 1; sag(F, 'hilfe', 3); }
    if (F.y < 2.5 && F.s > R0 - 30 && Math.abs(F.x) > 3.6) return durchstarten(F, 'daneben');
    if (F.s > R0 + 62 && F.y > .4 || F.s > R0 + 92) return durchstarten(F, 'zuhoch');
    if (F.y <= 0) { // Aufsetzen
      const sink = -F.vy, schnell = F.v > 26.5; F.y = 0;
      if (sink > 1.9 || schnell) { F.aufs = { sink, v: F.v }; Snd.schlecht(); Snd.buzz(80); F.wobble = 1.2; return durchstarten(F, 'huepfer'); }
      const art = sink < .55 ? 'sanft' : sink < 1.25 ? 'gut' : 'rumms', ax = Math.abs(F.x), gv = F.v >= GRUEN[0] - .5 && F.v <= GRUEN[1] + .5;
      const n = Math.round(((art === 'sanft' ? 150 : art === 'gut' ? 100 : 50) + (ax < .6 ? 50 : ax < 1.5 ? 30 : 10) + (gv ? 50 : 20)) * (1 - .25 * Math.min(2, F.versuch)));
      F.landung = { art, sink, x: F.x, v: F.v }; pkt(F, n, v3(F.x, 2.5, -F.s - 4), `+${n}`);
      F.ph = 'rollaus'; knoepfe(F, ''); F.ui.instr.innerHTML = ''; F.ih = ''; Snd.wusch(); Snd.buzz(art === 'sanft' ? 20 : 60); if (art !== 'sanft') F.wobble = .5; sag(F, art, 3); if (art === 'sanft') { Snd.fanfare(); Spiel.fx.funken(v3(F.x, .5, -F.s), 14, ['#ffffff', '#ffe066'], .6); }
      F.fl.userData.rad.visible = true;
    }
  }
  function durchstarten(F, warum) { F.ph = 'runde'; F.rt = 0; F.vy = warum === 'huepfer' ? 3.2 : 1.5; F.y = Math.max(F.y, .05); knoepfe(F, ''); F.ui.instr.innerHTML = ''; F.ih = ''; sag(F, warum, 3); }
  function neuAnflug(F) {
    F.versuch++; F.ph = 'anflug'; F.s = TD - 330; F.y = glide(F.s); F.x = 0; F.ox = 0; F.oy = 0; F.v = 27; F.vy = 0; F.blitzT = F.t; F.gesagt.abf = 0; F.gesagt.lang = 0; F.gesagt.zutief = 0; knoepfe(F, 'anflug');
    for (const it of F.L) if (it.art === 'ring' && it.anflug && it.m) { it.weg = 0; it.durch = 0; it.x = it.x0; it.y = it.y0; it.m.position.set(it.x, it.y + H0, -it.s); it.m.visible = true; }
  }
  function welt3(F, dt) {
    const P = F.fl; P.position.set(F.x, F.y + H0 + bodenY(F.s), -F.s);
    const boden = F.ph === 'rollen' || F.ph === 'rollaus' || F.ph === 'fertig' || F.ph === 'intro'; F.wobble = Math.max(0, F.wobble - dt);
    const roll = boden ? 0 : -F.vx * .09 + Math.sin(F.wobble * 14) * F.wobble * .35, nick = boden ? (F.bob ? Math.sin(F.bob * 6) * .06 : 0) : klemm(F.vy * .06, -.25, .3) + (F.ph === 'steigen' ? .12 : 0);
    P.rotation.set(P.rotation.x + (nick - P.rotation.x) * Math.min(1, dt * 6), 0, P.rotation.z + (roll - P.rotation.z) * Math.min(1, dt * 6));
    if (boden && F.v > 1) P.position.y += Math.sin(F.t * 40) * .008 * F.v / VMAX;
    if (F.mag) { F.mag.rotation.z += dt * 3; F.mag.scale.setScalar(1 + Math.sin(F.t * 6) * .06 + (F.magZ > F.t ? .25 : 0)); }
    if (F.sun) { F.sun.position.set(F.x - 9, F.y + 20, -F.s + 16); F.sun.target.position.set(F.x, F.y, -F.s); F.sun.target.updateMatrixWorld(); }
    F.meer.position.set(F.x, -.35, -F.s);
    const H = F.hilf ||= { m4: new T.Matrix4(), q: new T.Quaternion().setFromEuler(new T.Euler(-Math.PI / 2, 0, 0)), qi: new T.Quaternion(), sc: v3(1, 1, 1), po: v3(0, 0, 0) }, gi = F.gi, { m4, q, qi, sc, po } = H; // Hilfsobjekte einmal pro Flug, nicht jedes Bild neu
    if (F.s > KUESTE - 250) { gi.visible = true; F.gb.forEach(([bx0, bz0, s], i) => { const x = F.x - 150 + mod(bx0 - (F.x - 150), 300), Z = -F.s, z = Z - 260 + mod(-bz0 - (Z - 260), 300); po.set(x, -.3, z); sc.set(s * 2.4, s * .5 + Math.sin(F.t * 2 + i) * .1, 1); m4.compose(po, q, sc); gi.setMatrixAt(i, m4); }); gi.instanceMatrix.needsUpdate = true; } else gi.visible = false;
    F.luft.visible = !!F.turb; if (F.turb) { F.lb.forEach(([x, y, z], i) => { po.set(F.x + x, F.y + H0 + y, -F.s - 60 + ((z + F.t * 70) % 60)); sc.set(1, 1, 1); m4.compose(po, qi, sc); F.luft.setMatrixAt(i, m4); }); F.luft.instanceMatrix.needsUpdate = true; }
    if (F.papi.length) { const d = F.y - glide(F.s); F.papi.forEach((m, i) => m.material.color.set(d > (i - 1.5) * .9 ? '#ffffff' : '#ff3b3b')); F.anfl.forEach((m, i) => { m.material.color.set(Math.floor(F.t * 8) % 12 === 11 - i ? '#ffffff' : '#a08a40'); }); }
  }
  // Stern berührt den Flieger? Geprüft wird, was man auf dem Bildschirm sieht: Der Umriss des Fliegers (Rumpf, Triebwerke, Flügel,
  // Leitwerk) und Umrisspunkte des sich drehenden Sterns werden aus Sicht der Kamera auf die Tiefe des Fliegers geschoben
  // (weiter vorn wirkt alles kleiner und höher, Kurvenlage und Nase hoch/runter zählen mit). Berühren sie sich dort bis auf NAH
  // (etwas großzügig, Kinder!), ist der Stern gesammelt. d0..d1 ist die ganze Strecke seit dem letzten Bild, so rutscht nichts durch.
  const tn17 = Math.tan(17 * Math.PI / 180), NAH = .25;
  // Umriss im Flieger: [Punkte (x, y, z; Nase bei z = -2,3), Dicke]. 2 Punkte = Stange, mehr = Fläche
  const UMRISS = [[[0, 0, -1.55], [0, 0, 1.3], .46], [[0, 0, -2.1], [0, 0, -1.55], .26], [[0, 0, 1.3], [0, 0, 2.1], .3], [[1.05, -.42, -.5], [1.05, -.42, .27], .19], [[-1.05, -.42, -.5], [-1.05, -.42, .27], .19],
    [[.3, -.16, -.62], [2.35, -.16, .28], [2.35, -.16, .64], [.3, -.16, .55], .03], [[-.3, -.16, -.62], [-2.35, -.16, .28], [-2.35, -.16, .64], [-.3, -.16, .55], .03], [[2.35, -.19, .5], [2.35, .23, .5], .05], [[-2.35, -.19, .5], [-2.35, .23, .5], .05],
    [[0, .18, 1.62], [.95, .18, 2.02], [.95, .18, 2.26], [0, .18, 2.18], [-.95, .18, 2.26], [-.95, .18, 2.02], .03], [[0, .28, 1.3], [0, 1.38, 2.05], [0, 1.38, 2.44], [0, .28, 2.3], .05]], MAGRING = [[0, 0, -2.05], [0, 0, -2.05], .68]; // Stern-Magnet vor der Nase
  const SPKT = [[0, 0]]; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, b = (i + 1) / 10 * Math.PI * 2, r = i % 2 ? .3 : .7, q = i % 2 ? .7 : .3; SPKT.push([Math.sin(a) * r, Math.cos(a) * r], [(Math.sin(a) * r + Math.sin(b) * q) / 2, (Math.cos(a) * r + Math.cos(b) * q) / 2]); }
  const strecke = (px, py, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = klemm(((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(px - a[0] - dx * t, py - a[1] - dy * t); };
  function beruehrt(F, m, d0, d1) {
    // Weiter vorn (2,8 bis 4,9) liegt ein tiefer Stern wegen des Kamerablicks schon im Bild auf dem Flieger: dort nur, wenn er ihn deutlich überdeckt
    if (Math.max(d0, d1) < -2.6 || Math.min(d0, d1) > 4.9) return false; const weit = Math.min(d0, d1) > 2.8, tol = weit ? 0 : NAH, braucht = weit ? 3 : 1; let treffer = 0;
    const c = F.c, h = Spiel.host, asp = h.clientWidth / Math.max(1, h.clientHeight), frei = Math.max(.2, 1 - c.ob - c.un), dist = Math.max(c.h / 2 / tn17 / frei, c.w / 2 / (tn17 * asp));
    const P = F.fl, cx = c.auf.x + c.von.x * dist, cy = c.auf.y + c.von.y * dist, cz = c.auf.z + c.von.z * dist, pz = P.position.z, H = F.hb ||= { v: v3(0, 0, 0) }, w = H.v;
    // Punkt (Welt) -> Bildschirm, gemessen in Metern auf der Tiefe des Fliegers; dazu der Maßstab k
    const bild = (x, y, z) => { if (z >= cz - .5) return null; const k = (pz - cz) / (z - cz); return [cx + (x - cx) * k, cy + (y - cy) * k, k]; };
    P.updateMatrix(); const ums = (F.mag ? [...UMRISS, F.magRing || MAGRING] : UMRISS).map(f => { const n = f.length - 1, pk = []; for (let i = 0; i < n; i++) { w.set(f[i][0], f[i][1], f[i][2]).applyMatrix4(P.matrix); pk.push(bild(w.x, w.y, w.z)); } return pk.includes(null) ? null : [pk, f[n]]; }).filter(Boolean);
    const S = m.position, wc = Math.cos(m.rotation.y), ws = Math.sin(m.rotation.y);
    for (const [x, y] of SPKT) {
      const q = bild(S.x + x * wc, S.y + y, S.z - x * ws); if (!q) continue;
      for (const [pk, r] of ums) {
        if (pk.length === 2) { if (strecke(q[0], q[1], pk[0], pk[1]) < r * (pk[0][2] + pk[1][2]) / 2 + tol) { if (++treffer >= braucht) return true; break; } continue; }
        let drin = false, best = 9; for (let i = 0, j = pk.length - 1; i < pk.length; j = i++) { const A = pk[i], B = pk[j]; if ((A[1] > q[1]) !== (B[1] > q[1]) && q[0] < (B[0] - A[0]) * (q[1] - A[1]) / (B[1] - A[1]) + A[0]) drin = !drin; best = Math.min(best, strecke(q[0], q[1], A, B)); }
        if (drin || best < r + tol) { if (++treffer >= braucht) return true; break; }
      }
    }
    return false;
  }
  function dinge(F, dt) {
    const px = F.x, py = F.y + H0, s = F.s, inAir = F.ph === 'reise' || F.ph === 'steigen' || F.ph === 'anflug';
    F.turb = 0; F.schutz = Math.max(0, F.schutz - dt);
    for (const it of F.L) {
      if (it.art === 'turb') { if (s > it.s && s < it.bis && F.ph === 'reise') { F.turb = 1; if (!F.gesagt.turb) { F.gesagt.turb = 1; sag(F, 'turbulenz', 3); } } continue; }
      if (it.weg || !it.m) continue; const m = it.m, d = it.s - s;
      if (d > 240 || d < -40) { m.visible = false; continue; } m.visible = true;
      if (it.art === 'stern') { m.rotation.y += dt * 3; m.position.y = it.y + H0 + Math.sin(F.t * 3 + it.s) * .15; }
      if (it.art === 'gewitter') { const bl = m.userData.bl; bl.visible = (Math.sin(F.t * 9 + it.s) > .93); }
      if (it.art === 'voegel') { m.userData.v.forEach((v, i) => v.userData.f.forEach((w, k) => { w.rotation.z = (k ? -1 : 1) * Math.sin(F.t * 12 + i) * .6; })); it.x = it.x0 + Math.sin(F.t * .5 + it.s) * 1.5; m.position.x = it.x; }
      if (it.art === 'werbung') { it.s += dt * 12; m.position.z = -it.s; m.userData.pr.rotation.z += dt * 40; }
      if (it.art === 'flieger') { if (it.wart && d < 170) { it.wart = 0; it.x = klemm(F.x, -BX, BX); it.y = klemm(F.y, ALT - BY, ALT + BY); m.position.x = it.x; m.position.y = it.y + H0; if (!F.gesagt.flieger) { F.gesagt.flieger = 1; sag(F, 'flieger', 3); } } if (!it.wart) { it.s -= dt * 26; m.position.z = -it.s; } else { m.visible = false; continue; } }
      if (d < 60 && d > 0 && !F.gesagt[it.art] && (it.art === 'gewitter' || it.art === 'voegel')) { F.gesagt[it.art] = 1; sag(F, it.art, 3); }
      if (!inAir) continue;
      // Magnet zieht Sterne und Ringe heran
      if (F.lv >= 1 && (it.art === 'stern' || it.art === 'ring') && d > 0 && d < 28) { const su = it.art === 'stern' && d < 10 ? F.up.magnet : 0, dx = px - it.x, dy = (F.y) - it.y, dd = Math.hypot(dx, dy); if (dd < 2.9 + .45 * su && dd > .05) { if (su && dd >= 2.9 && !it.o) it.o = [it.x, it.y]; const k = Math.min(1, dt * (3.2 + .6 * su)); it.x += dx * k; it.y += dy * k; m.position.x = it.x; if (it.art === 'ring') m.position.y = it.y + H0; F.magZ = F.t + .2; if (su && dd > 1.2 && Math.random() < dt * 10) Spiel.fx.funken(v3(m.position.x, m.position.y, m.position.z), 1, [MAGF[su], '#ffffff'], .25); } }
      // Vorbeiflug: nah genug?
      const nah = Math.hypot(px - it.x, F.y - it.y);
      if (it.art === 'stern') { const d0 = it.dv ?? d; it.dv = d; if (beruehrt(F, m, d0, d)) { it.weg = 1; m.visible = false; F.n.stern++; F.kette = F.t - (F.kz || 0) < 1.5 ? (F.kette || 0) + 1 : 0; F.kz = F.t; const sp = 10 + 5 * F.up.lack; F.extra += it.o && Math.hypot(F.x - it.o[0], F.y - it.o[1]) >= 2.9 ? sp : sp - 10; pkt(F, sp, v3(m.position.x, m.position.y + 1, m.position.z - 2), '+' + sp); Snd.gut(Math.min(8, F.kette)); Spiel.fx.funken(v3(m.position.x, m.position.y, m.position.z - 3), 12, ['#ffe066', '#fff3b0', '#ffffff'], .6); continue; } }
      if (it.art === 'ring' && !it.durch && d < 0) { it.durch = 1; if (nah < it.r) { it.weg = 1; if (!it.gez) { it.gez = 1; F.n.ring++; pkt(F, 25, v3(it.x, it.y + H0 + 1.6, -it.s), '+25'); } Snd.gut(6); Snd.buzz(15); Spiel.fx.funken(v3(it.x, it.y + H0, -it.s), 12, [Spiel.ZF, '#ffffff'], .6); m.visible = false; if (!F.gesagt.ring1) { F.gesagt.ring1 = 1; sag(F, 'ring', 1); } } continue; }
      if ((it.art === 'gewitter' || it.art === 'voegel' || it.art === 'flieger' || it.art === 'werbung') && !it.tr && Math.abs(it.s - s) < (it.art === 'flieger' ? 3 : 2.2) && nah < it.r && !F.schutz) {
        if (F.schildN > 0) { it.tr = 1; F.schildN--; F.geschuetzt++; F.extra += 20; F.schutz = 1.4; F.wobble = .35; F.blaseT = 1; Spiel.wort('Schild!', v3(px, py + 1.8, -s - 3), 'gold'); Snd.gut(3); Snd.buzz(30); Spiel.fx.funken(v3(px, py, -s - 1), 12, ['#8fe3ff', '#ffffff'], .6); continue; }
        it.tr = 1; F.hits++; F.schutz = 1.4; F.wobble = 1; pkt(F, -20, v3(px, py + 1.8, -s - 3), '−20'); Snd.schlecht(); Snd.buzz(70); if (it.art === 'voegel') Spiel.fx.funken(v3(px, py, -s - 1), 10, ['#ffffff', '#cfd6e0'], .5); sag(F, 'treffer', 2);
      }
      if (d < -6 && (it.art === 'gewitter' || it.art === 'flieger')) m.visible = false;
      if (d < -30 && (it.art === 'werbung' || it.art === 'flieger')) { it.weg = 1; m.visible = false; }
    }
  }
  function kamera(F, dt) {
    const c = F.c, p = F.fl.position, ph = F.ph, H = Spiel.host.clientHeight, quer = Spiel.host.clientWidth > H * 1.2, kn = F.kart === 'rollen' || F.kart === 'anflug'; let von, auf, w, h, ob = 78 / H, un = (kn ? (quer ? 74 : 150) : 24) / H;
    if (ph === 'intro' || ph === 'rollen') { von = [-.95, .3, .55]; auf = [p.x, p.y + .6, p.z - 1.5]; w = 11; h = quer ? 8 : 6.5; }
    else if (ph === 'fertig') { von = [-1, .2, -.3]; auf = [p.x, p.y + 1.5, p.z]; w = 11; h = quer ? 8 : 7; }
    else if (ph === 'rollaus') { von = [-.5, .3, 1]; auf = [p.x, p.y + .5, p.z - 2]; w = 11; h = 6.5; }
    else { von = [0, ph === 'steigen' ? .2 : .13, 1]; auf = [p.x * .7, p.y + .5, p.z - 4]; w = 10.5; h = quer ? (H > 500 ? 7.2 : 6) : 6; ob = quer ? .3 : .34; }
    const k = Math.min(1, dt * (ph === 'steigen' ? 1.6 : 2.6)), vz = v3(...von).normalize();
    c.von.lerp(vz, k).normalize(); c.auf.lerp(v3(...auf), Math.min(1, dt * 8)); c.auf.z = auf[2]; c.w += (w - c.w) * k; c.h += (h - c.h) * k; c.ob += (klemm(ob, .1, .4) - c.ob) * k; c.un += (klemm(un, .03, .32) - c.un) * k;
    if (F.turb || F.wobble > .3) { c.auf.x += Math.sin(F.t * 31) * .04; c.auf.y += Math.sin(F.t * 27) * .04; }
  }

  // ---------- Flieger-Werkstatt (nach der Landung, auf der Ergebniskarte) ----------
  const zeigKarte = (F, html, kl) => { F.karte?.remove(); F.karte = karte(F, html); if (kl) F.karte.classList.add(kl); };
  const upFrei = x => !x.ab || stufe(S.flug?.sterne || 0) >= x.ab;
  // Bildchen nah am Teil: [Punkt im Flieger, Bildradius]; der Flieger wird so verschoben, dass der Punkt in der Bildmitte liegt
  const UPNAH = { turbo: [[1.05, -.42, .7], 1.05], magnet: [[0, 0, -1.9], 1.05], lack: [[0, -.25, .25], 1, -2.1, -.45], schild: [[0, 0, 1], 1.25] }; // Werte 3 und 4: Drehung, damit die Glitzer-Sterne unter dem Flügel zur Kamera zeigen
  const upBild = (id, n) => World.fotoSpaeter('flugup7-' + id + n, () => { const q = flieger({ ohneText: 1 }), u = { turbo: 0, magnet: 0, lack: 0, schild: 0 }; u[id] = n; q.userData.rad.visible = false; if (id === 'magnet') magnet(q, n); ausbau(q, u, 1); q.rotation.set(UPNAH[id][3] ?? .25, UPNAH[id][2] ?? -.75, 0); q.updateMatrixWorld(true); q.position.sub(v3(...UPNAH[id][0]).applyMatrix4(q.matrixWorld)); return q; }, { px: 200, kopf: .001, r: UPNAH[id][1] });
  const upImg = (id, n, kl = '') => `<img alt="" class="${kl}" data-foto="flugup7-${id}${n}" src="${upBild(id, n)}">`;
  const punkte3 = n => `<span class="fl-wk-punkte" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${i <= n ? 'an' : ''}"></i>`).join('')}</span>`;
  function werkKnopf() { const u = upStand(), k = UP.filter(x => u[x.id] < 3 && upFrei(x) && S.geld >= UPREIS[u[x.id]]).length; return `<button class="knopf hell fl-wk-auf" data-g="werk">Flieger-Werkstatt<small>${k ? `${k} ${k > 1 ? 'Teile' : 'Teil'} bezahlbar` : 'Turbo, Magnet und mehr'}</small></button>`; }
  function werkstatt(F, neu) {
    const u = upStand();
    zeigKarte(F, `<div class="fl-wk-kopf"><h2>Flieger-Werkstatt</h2><p class="fl-wk-geld">Du hast ${MUENZE}<b>${eur(S.geld)}</b></p></div>${neu ? `<div class="fl-neu"><b>Eingebaut: ${neu}</b><br>Beim nächsten Flug siehst du es am Flieger.</div>` : ''}<div class="fl-wk-liste">${UP.map(x => {
      const n = u[x.id], voll = n >= 3, zu = !upFrei(x), p = UPREIS[Math.min(2, n)], fehlt = Math.max(0, p - S.geld);
      const rechts = voll ? '<span class="fl-wk-fertig">Fertig!</span>' : zu ? '<span class="fl-wk-fertig">Bald</span>' : `<button class="knopf ${fehlt ? 'grau' : 'gruen'}" data-g="wk:${x.id}" aria-label="${x.n} Stufe ${n + 1} für ${eur(p)}">${MUENZE}${eur(p)}</button>`;
      const txt = voll ? `Ganz ausgebaut. ${x.kann[2]}` : zu ? 'Kommt nach dem Stern-Magnet: Sammle in deinen Flügen zuerst 3 Sterne.' : `<em>Stufe ${n + 1}:</em> ${x.kann[n]}`;
      return `<div class="fl-wk-teil${voll ? ' voll' : ''}">${upImg(x.id, voll ? 3 : n + 1)}<div><b>${x.n}</b><span class="fl-wk-stufe">Stufe ${n}/3 ${punkte3(n)}</span><small>${txt}</small>${!voll && !zu && fehlt ? `<small class="fl-wk-fehlt">Noch ${eur(fehlt)} sparen</small>` : ''}</div>${rechts}</div>`;
    }).join('')}</div><div class="fl-fuss"><button class="knopf gelb breit" data-g="wkraus">Zurück</button></div>`, 'fl-wk');
  }
  function werkFrage(F, id) {
    const x = UP.find(x => x.id === id), n = upStand()[id]; if (!x || n >= 3 || !upFrei(x)) return werkstatt(F);
    const p = UPREIS[n], fehlt = p - S.geld;
    if (fehlt > 0) return zeigKarte(F, `<h2>${x.n}</h2>${upImg(id, n + 1, 'fl-wk-gross')}<p class="fl-wk-frage">Stufe ${n + 1} kostet ${eur(p)}. Du hast ${eur(S.geld)}.</p><div class="fl-neu">Zu wenig Geld – noch ${eur(fehlt)} fehlen. Flieg noch mal nach Malle oder spiel etwas anderes, dann klappt es bestimmt!</div><div class="fl-fuss"><button class="knopf gelb breit" data-g="werk">Okay</button></div>`, 'fl-wk');
    zeigKarte(F, `<h2>${x.n} kaufen?</h2>${upImg(id, n + 1, 'fl-wk-gross')}<p class="fl-wk-frage"><b>Stufe ${n + 1} von 3:</b> ${x.kann[n]}</p><p class="fl-wk-frage">Das kostet ${eur(p)}. Du hast ${eur(S.geld)}, danach noch ${eur(S.geld - p)}.</p><div class="fl-fuss zwei"><button class="knopf hell" data-g="werk">Lieber nicht</button><button class="knopf gruen" data-g="wkja:${id}">Ja, kaufen!</button></div>`, 'fl-wk');
  }
  function werkKauf(F, id) {
    const x = UP.find(x => x.id === id), n = upStand()[id]; if (!x || n >= 3 || !upFrei(x) || S.geld < UPREIS[n]) return werkstatt(F);
    S.geld -= UPREIS[n]; const m = S.flug ||= {}; (m.up ||= {})[id] = n + 1; speichern(); Snd.kauf(); Snd.buzz(25); if (typeof konfetti === 'function') konfetti(20);
    // Der gelandete Flieger bekommt das Teil gleich dran
    F.up = upStand(); F.schildN = F.up.schild; ausbauWeg(F.upg); F.upg = ausbau(F.fl, F.up); if (F.mag) { F.fl.remove(F.mag); F.mag = magnet(F.fl, F.up.magnet); F.magRing[2] = .68 * (1 + .15 * F.up.magnet); }
    F.wkSperre = performance.now() + 400; werkstatt(F, `${x.n}, Stufe ${n + 1}`);
  }
  function ergebnis(g, F) {
    // Sterne zählen seit dem genauen Berühren öfter (vorher rutschten viele sichtbar berührte durch): darum Schwellen .85 und .6 statt .8 und .5
    // Werkstatt-Punkte (F.extra) zählen für Rekord und Anzeige, aber nicht für die Sterne (dazu: vom Schild verhinderte −20 samt Ruhe-Bonus). Der Flieger-Bonus kommt als eigenes Geld dazu.
    const q = klemm((F.pk - F.extra) / F.maxPk, 0, 1), st = q >= .85 ? 3 : q >= .6 ? 2 : q >= .2 ? 1 : 0, bonus = Math.round(.1 * F.up.lack * F.n.stern + 2 * F.up.turbo), geld = Math.round(10 + q * 25) + bonus, m = S.flug ||= {}, lv0 = stufe(m.sterne || 0);
    const rek = F.pk > (m.best || 0); m.n = (m.n || 0) + 1; m.best = Math.max(m.best || 0, F.pk); m.sterne = (m.sterne || 0) + st; const lv1 = stufe(m.sterne);
    S.geld += geld; S.st += st; speichern(); F.lohn = { st, geld, q, bonus };
    const titel = q >= .85 ? 'Flugkapitänin!' : q >= .6 ? 'Super-Pilotin!' : q >= .2 ? 'Gut gelandet!' : 'Angekommen auf Malle!';
    const satz = eins((TX().lob || [[''], [''], ['']])[st > 2 ? 0 : st > 1 ? 1 : 2]), la = F.landung?.art, ns = F.L.filter(i => i.art === 'stern').length, nr = F.L.filter(i => i.art === 'ring').length;
    F.ui.bla.classList.add('weg'); F.bb = 0; F.next = null;
    F.karte = karte(F, `<h2>${titel}</h2><div class="fl-sterne fl-halb" role="img" aria-label="${st} von 3 Sternen">${[1, 2, 3].map(i => STERN.replace('<svg', `<svg class="${i <= st ? 'an' : ''}"`)).join('')}</div><div class="fl-gewinn fl-halb"><span>${MUENZE}+${geld} €<small>${bonus ? `mit Flieger-Bonus +${bonus} €` : 'Lohn für die Pilotin'}</small></span><span>${F.pk}<small>${rek ? 'Punkte · Rekord!' : 'Punkte'}</small></span></div>${lv1 > lv0 ? `<div class="fl-neu"><b>Neu: ${STUFE[lv1][1]}</b><br>${KANN[lv1]}</div>` : ''}<div class="sagt">${Fig.bild('lars')}<p>„${satz}“</p></div><div class="fl-werte"><span>Start: ${F.start === 'gut' ? 'sanft' : 'knapp'}</span><span>★ ${F.n.stern} von ${ns}</span><span>Ringe ${F.n.ring} von ${nr}</span><span>${F.hits ? `${F.hits}× gewackelt` : 'Ruhig geflogen'}</span>${F.geschuetzt ? `<span>Schild hat ${F.geschuetzt}× geschützt</span>` : ''}${F.tAn && F.tAb ? `<span>Flugzeit ${Math.round(F.tAn - F.tAb)} s</span>` : ''}<span>Landung: ${la === 'sanft' ? 'butterweich' : la === 'gut' ? 'gut' : 'mit Rumms'}${F.versuch ? ` (${F.versuch + 1}. Versuch)` : ''}</span></div><div class="fl-fuss zwei">${werkKnopf()}<button class="knopf gelb breit" data-g="weiter">Weiter zum Limokönig</button></div>`);
    F.ergHtml = F.karte.innerHTML;
    try { const d = satz && typeof LARS_TON !== 'undefined' && LARS_TON[satz]; if (satz && S.ton && (d || S.vor)) Stimme.sag(satz, null, false, d || undefined); } catch {}
    if (st > 1) Snd.fanfare(); if (st > 2 && typeof konfetti === 'function') konfetti(30);
  }
  function aufraeumen(g, F) {
    if (F.weg) return; F.weg = 1; removeEventListener('keydown', F.kd); removeEventListener('keyup', F.ku); removeEventListener('deviceorientation', F.ori); removeEventListener('blur', F.blur); document.removeEventListener('visibilitychange', F.vis);
    try { F.ton?.gn.gain.setTargetAtTime(0, F.ton.ac.currentTime, .1); const n = F.ton?.n; setTimeout(() => { try { n?.stop(); } catch {} }, 400); } catch {} try { Stimme.still(); } catch {}
    if (F.sun) { F.sun.position.copy(F.sun0[0]); F.sun.target.position.copy(F.sun0[1]); F.sun.target.updateMatrixWorld(); }
    $('gaus').hidden = true; Spiel.sc.fog.near = F.fog[0]; Spiel.sc.fog.far = F.fog[1]; Spiel.sc.fog.color.copy(F.fog[2]);
    if (F.W) { const mats = new Set(); F.W.traverse(o => { o.userData.tex?.dispose(); if (o.material?.userData.own) mats.add(o.material); }); g.root.remove(F.W); K.trash(F.W); mats.forEach(m => m.dispose()); }
    WOLKE = GEWITTER = null;
  }
  // Fertig oder übersprungen: zurück an malle.js, dort geht es mit dem Club weiter
  function fertig(g, F) { aufraeumen(g, F); g.d = F.alt; g.F = null; F.weiter(); }
  function weg(g, F) { Snd.klack(); fertig(g, F); }
  const flugDaten = { ALT, SA, R0, TD, VROT, GRUEN, glide };
  return { an, flieger, STUFE, stufe, D: flugDaten, UP, UPREIS, upStand };
})();
