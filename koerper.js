// Körper aus einem Guss: Kleidung mit Falten, Schultern, Ellenbogen und Knie. Die Netze sind weich mit den Gelenken verbunden.
// Alles wird in einer Haltung mit abgespreizten Armen gebaut (Winkel W) und erst danach bewegt.
const Koerper = (() => {
  const T = THREE, { netz, rausch, stufe, weich, tief } = Form, { sin, cos, abs, max, min, sqrt, hypot, exp, atan2 } = Math, C = h => K.col(h), W = .78, dx = sin(W), dy = cos(W), tmp = new T.Color();
  const ei = (x, y, z, a, b, c, p, q, r) => { const X = (x - a) / p, Y = (y - b) / q, Z = (z - c) / r, k = sqrt(X * X + Y * Y + Z * Z), m = sqrt((X / p) ** 2 + (Y / q) ** 2 + (Z / r) ** 2); return m < 1e-9 ? -min(p, q, r) : k * (k - 1) / m; };
  const stab = (x, y, z, ax, ay, az, bx, by, bz, r, s) => { const ex = bx - ax, ey = by - ay, ez = bz - az, px = x - ax, py = y - ay, pz = z - az, t = max(0, min(1, (px * ex + py * ey + pz * ez) / (ex * ex + ey * ey + ez * ez))); return sqrt((px - ex * t) ** 2 + (py - ey * t) ** 2 + (pz - ez * t) ** 2) - r - (s - r) * t; };
  const grat = n => { const k = 1 - abs(2 * n - 1); return k * k * k; };
  // ---------- Stoffe ----------
  const MAT = {}, mat = (art, rauh) => MAT[art] ||= (() => { const m = Optik.fein(new T.MeshStandardMaterial({ vertexColors: true, roughness: rauh }), art); m.skinning = true; return m; })();
  const fest = {}, matf = (art, rauh) => fest[art] ||= Optik.fein(new T.MeshStandardMaterial({ vertexColors: true, roughness: rauh }), art);
  const SP = {};
  // Maße einer Person: Schulter, Ellenbogen, Hüfte, Knie
  const mass = (o, ru, TZ) => { const kind = o.kind === 1, LB = kind ? .2 : o.kind ? .31 : .36, B = o.breit || 1, lars = o.form === 'lars'; return { kind, LB, B, TZ, ru, lars, SX: (ru(1.17) - .004) * B, SY: 1.185 + LB, EL: .25, HL: .4975, AR: lars ? 1.12 : o.mann ? 1 : kind ? .78 : .8, lx: kind ? .105 : .12, HY: .58 + LB, KY: (.58 + LB) * .5 + .02, LR: o.mann ? .97 : kind ? .84 : .9 }; };
  function formen(wer, o, ru, TZ) {
    const key = JSON.stringify([wer, o.oben, o.unten, o.aermel, o.kurz, o.langarm, o.jacke, o.trikot, o.bauch, o.parka, o.socken, o.breit, o.jeans]); if (SP[key]) return SP[key];
    const m = mass(o, ru, TZ), { LB, B, SX, SY, EL, AR, lx, HY, KY, LR, kind } = m, oben = C(o.oben), unten = C(o.unten), haut = C(o.haut), aermel = o.aermel ? C(o.aermel) : oben, f = {};
    const as = (x, y) => (abs(x) - SX) * dx - (y - SY) * dy, at = (x, y) => (abs(x) - SX) * dy + (y - SY) * dx;
    const zahm = o.parka || o.jacke ? .45 : 1, glatt = o.muster ? .15 : 1;
    // Rumpf: folgt genau dem Umriss, auf dem auch Taschen, Ketten und Kragen sitzen
    const bauch = (x, Y, z) => o.bauch && z > 0 ? .235 * max(0, 1 - ((Y - .895) / (Y < .895 ? .235 : .25)) ** 2) ** .72 * max(0, cos(atan2(x, z))) ** .9 : 0;
    const rumpf = (x, y, z, d = 0) => { const Y = y - LB, bb = bauch(x, Y, z), r = ru(min(1.305, max(.645, Y))) + d, q = hypot(x / (1 + bb * .5) / (r * B), (z - bb) / (r * TZ)); return max((q - 1) * r * .84, Y - 1.276 + z * .22, .646 - .01 * sin(x * 9 + 1) - Y); };
    const falten = (x, y, z) => { const Y = y - LB, s = as(x, y), a = abs(x), n = grat(rausch(x * 4 + 9, y * 15 + a * 15, z * 4)) * .5 + grat(rausch(x * 7 + 3, y * 11 - a * 20, z * 6 + 5)) * .5, r = stufe(.13, .26, a) * .75 + stufe(.95, .7, Y) * .5 + .18; return (n * r * .0135 * (o.bauch && z > 0 && a < .2 ? .35 : 1) + (s > .02 && o.langarm ? exp(-(((s - EL) / .075) ** 2)) * .0075 * sin(s * 92 + rausch(x * 12, y * 12, z * 12) * 5) : 0)) * zahm * glatt; };
    const SL = o.langarm ? .432 : .188, hemd = (x, y, z, d = 0) => {
      const s = as(x, y), t = at(x, y), a = abs(x); let v = rumpf(x, y, z, d);
      let r = o.langarm ? (.09 - .022 * min(1, max(0, s) / .4) + (s > .395 ? .005 : 0)) : m.lars ? .081 + .04 * max(0, s) : .087 + .045 * max(0, s); r = r * AR + (o.parka ? .006 : 0) + d * .3;
      const ss = max(-.04, min(.6, s)), arm = -weich(r - hypot(s - ss, t, z), SL - s, .03);
      v = weich(v, stab(a, y, z, .05, 1.245 + LB, -.01, SX - .035, SY + .012, -.004, .052 + d * .5, .07 * max(.86, AR)), .06); v = weich(v, arm, m.lars ? .095 : .055);
      if (o.parka || o.jacke) v = max(v, y - 1.3 - LB); return v - falten(x, y, z) * stufe(SL + .01, SL - .045, s); };
    const jacke = (x, y, z) => { const v = hemd(x, y, z, .022); return z > 0 ? max(v, sin(.42) * z - cos(.42) * abs(x) / B) : v; };
    const hose = (x, y, z) => {
      const a = abs(x), saum = o.kurz ? HY - (kind ? .3 : .37) : .105, bein = o.kurz ? stab(a, y, z, lx, HY - .04, 0, lx + .006, saum - .1, .004, .124 * LR, .131 * LR) : weich(stab(a, y, z, lx, HY - .06, -.004, lx, KY, .006, .121 * LR, .094 * LR), stab(a, y, z, lx, KY, .006, lx, .06, -.006, .092 * LR, .09 * LR), .03);
      const q = ru(.7) * B; let v = weich(max(bein, saum - y), ei(a, y, z, 0, HY + .05, 0, q - .014, .16, q / B * TZ - .012), .05); v = weich(v, ei(a, y, z, .085, HY + .01, -.07, .115, .115, .115), .06);
      const n = grat(rausch(x * 6, y * 17 + a * 9, z * 6 + 2)), kn = exp(-(((y - KY) / .07) ** 2)) * .55 + stufe(.3, .1, y) * .8 + exp(-(((y - HY + .03) / .07) ** 2)) * .5, kr = o.kurz ? 0 : (exp(-(((y - KY) / .06) ** 2)) * .5 + stufe(.24, .12, y)) * .0062 * sin(y * 105 + rausch(x * 11, y * 8, z * 11) * 6);
      return v - (n * .0125 * (.3 + kn) + kr) * glatt - (y < saum + .022 ? .0035 : 0); };
    const haus = (x, y, z) => {
      const a = abs(x), s = as(x, y), t = at(x, y); let v = weich(ei(x, y, z, 0, (m.lars ? 1.18 : 1.2) + LB, 0, (ru(1.2) - .02) * B, m.lars ? .06 : .085, (ru(1.2) - .02) * TZ), stab(x, y, z, 0, 1.2 + LB, -.012, 0, 1.4 + LB, -.004, o.mann ? .128 : .104, m.lars ? .12 : o.mann ? .104 : kind ? .084 : .086), .07);
      if (!o.langarm) { const u = stab(s, t, z, 0, 0, 0, EL, 0, -.004, .07 * AR, .054 * AR), w = weich(stab(s, t, z, EL, 0, -.004, .31, 0, 0, .052 * AR, .056 * AR), stab(s, t, z, .31, 0, 0, .47, 0, .004, .055 * AR, .036 * AR), .03); v = min(v, weich(u, w, .03)); } else v = min(v, stab(s, t, z, .4, 0, 0, .48, 0, .002, .04 * AR, .037 * AR));
      if (o.kurz) { const u = stab(a, y, z, lx, HY - .12, 0, lx, KY, .006, .098 * LR, .068 * LR), w = weich(stab(a, y, z, lx, KY, .006, lx + .004, KY - .13, -.012, .063 * LR, .071 * LR), stab(a, y, z, lx + .004, KY - .13, -.012, lx, .08, -.012, .07 * LR, .046 * LR), .04); v = min(v, weich(u, w, .03)); } return v; };
    const soh = kind ? .205 : .25, socke = (x, y, z) => { const a = abs(x); return max(weich(stab(a, y, z, lx + .003, soh, -.012, lx, .12, -.012, .072 * LR, .057 * LR), stab(a, y, z, lx, .12, -.012, lx, .07, .02, .057 * LR, .06 * LR), .02), y - soh) - .0025 * sin(y * 130 + rausch(x * 9, y * 9, z * 9) * 5) - (y > soh - .035 ? .004 : 0); };
    // ---------- Gelenke: 0 Rumpf, 1/2 Arme, 3/4 Unterarme, 5/6 Beine, 7/8 Unterschenkel ----------
    const armW = (x, y, z) => { const s = as(x, y), t = at(x, y); return stufe(-.07, .09, s) * stufe(.15 * max(1, AR), .108 * max(1, AR), hypot(t, z)); };
    const binde = (g, unterleib) => { const p = g.attributes.position, I = new Uint16Array(p.count * 4), G = new Float32Array(p.count * 4); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = x > 0 ? 1 : 0; let w, u, b; if (unterleib && y < HY + .12) { w = stufe(HY + .07, HY - .07, y); if (y > HY - .12) w *= stufe(-.012, .05, abs(x)) * .5 + .5; u = stufe(KY + .055, KY - .055, y); b = 5; } else { w = y > SY + .16 || unterleib && y < SY - .62 ? 0 : armW(x, y, z); u = stufe(EL - .055, EL + .055, as(x, y)); b = 1; } I.set([0, b + q, b + 2 + q, 0], i * 4); G.set([1 - w, w * (1 - u), w * u, 0], i * 4); } g.setAttribute('skinIndex', new T.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(G, 4)); return g; };
    const faerbe = (g, fn, farbe, dunkel = .62, weit = .05) => Form.farbe(g, (x, y, z, nx, ny, nz) => { const t = tief(fn, x, y, z, nx, ny, nz, weit); return tmp.copy(farbe(x, y, z)).multiplyScalar(dunkel + (1 - dunkel) * t); });
    const AX = SX + .47, oh = 1.36 + LB, fein = kind ? .015 : .0168;
    const druck = (x, y) => { const Y = y - LB, a = abs(x); return as(x, y) > .03 && at(x, y) > -.2 || Y > 1.03 && a > .075 + (1.29 - Y) * .42 ? aermel : oben; };
    const hj = o.jacke ? jacke : hemd; f.hemd = binde(faerbe(netz(hj, [-AX, .56 + LB, -.34], [AX, oh, o.bauch ? .5 : .34], fein), hj, o.trikot ? druck : o.aermel ? (x, y) => as(x, y) > .05 ? aermel : oben : () => oben));
    if (o.jacke) { const u = (x, y, z) => max(rumpf(x, y, z, .002) - grat(rausch(x * 7, y * 11, 3)) * .007, abs(x) - .165, -.02 - z), // nur vorn, wo die Jacke offen ist
        jc = C(o.jacke); f.unter = faerbe(netz(u, [-.3, .6 + LB, -.25], [.3, oh, .25], .022), u, () => jc); }
    const hell = tmp.clone(); f.hose = binde(faerbe(netz(hose, [-.36, .06, -.28], [.36, HY + .24, .28], fein), hose, (x, y, z) => { const j = (o.jeans || /^#3[45]/.test(o.unten)) && z > 0 ? .13 * (exp(-(((y - HY + .16) / .12) ** 2)) + .6 * exp(-(((y - KY) / .06) ** 2))) * stufe(.1, .0, abs(abs(x) - lx)) : 0; return hell.copy(unten).lerp(WEISS, j + .04 * rausch(x * 60, y * 22, z * 60)); }), true);
    f.haut = binde(faerbe(netz(haus, [-AX - .05, .06, -.2], [AX + .05, 1.5 + LB, .2], .018), haus, () => haut, .8), true);
    if (o.kurz) { const sc = C(o.socken || '#34373d'); f.socke = binde(faerbe(netz(socke, [-.25, .04, -.14], [.25, .29, .14], .014), socke, () => sc, .7), true); }
    if (o.trikot) { // Aufdruck liegt genau auf dem Stoff
      const P = [], U = [], I = [], n = 34; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const u = i / n, v = j / n, x = (u - .5) * .3, y = .83 + LB + v * .36; let z = .3; while (z > 0 && hemd(x, y, z) > .0025) z -= .0025; P.push(x, y, z + .001); U.push(u, v); if (i < n && j < n) { const k = j * (n + 1) + i; I.push(k, k + 1, k + n + 1, k + 1, k + n + 2, k + n + 1); } } const g = f.druck = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); }
    return SP[key] = f;
  }
  const WEISS = C('#ffffff');
  let DRUCK; const druckM = o => DRUCK ||= new T.MeshStandardMaterial({ roughness: .85, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, map: K.tex(512, 614, c => { c.clearRect(0, 0, 512, 614); c.fillStyle = o.aermel; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 58px Rockwell,"Roboto Slab",Georgia,serif'; [...'SAN DIEGO'].forEach((b, i) => { const a = (i - 4) * .125; c.save(); c.translate(256 + sin(a) * 390, 112 + 390 - cos(a) * 390); c.rotate(a); c.fillText(b, 0, 0); c.restore(); }); c.font = '900 265px Rockwell,"Roboto Slab",Georgia,serif'; c.fillText('12', 256, 335); }) });
  // ---------- Hand: Handfläche, vier leicht gekrümmte Finger, Daumen (rechte Hand, links gespiegelt) ----------
  let HG = {}; const handG = farbe => HG[farbe] ||= (() => { const fn = (x, y, z) => { let v = weich(ei(x, y, z, 0, .004, .002, .031, .062, .05), stab(x, y, z, 0, .07, 0, 0, .03, 0, .036, .036), .03); for (let i = 0; i < 4; i++) { const c = .04 - i * .0265, l = [.9, 1, .95, .78][i]; v = weich(v, min(stab(x, y, z, -.002, -.04, c, -.007, -.04 - .046 * l, c * 1.06, .0142, .013), stab(x, y, z, -.007, -.04 - .046 * l, c * 1.06, -.024, -.04 - .083 * l, c * 1.05, .013, .011)), .008); } return weich(v, min(stab(x, y, z, -.004, .012, .036, -.012, -.028, .067, .0185, .0155), stab(x, y, z, -.012, -.028, .067, -.018, -.058, .07, .0152, .012)), .016); }, c = C(farbe); return Form.farbe(netz(fn, [-.06, -.15, -.08], [.06, .12, .1], .0078), (x, y, z, nx, ny, nz) => tmp.copy(c).multiplyScalar(.62 + .38 * tief(fn, x, y, z, nx, ny, nz, .02))); })();
  // ---------- Turnschuh: helle Sohle, weiche Kappe, Knöchelrand ----------
  let SG = {}; const schuhG = (farbe, barfuss) => SG[farbe + barfuss] ||= (() => {
    const sohle = (x, y, z) => { const r = .071 + .013 * stufe(-.06, .12, z), zz = max(-.06, min(.145, z)), d = hypot(x, z - zz) - r, e = abs(y + .555) - .021; return min(max(d, e), 0) + hypot(max(d, 0), max(e, 0)) - .006; };
    const ober = (x, y, z) => { let v = weich(ei(x, y, z, 0, -.515, .135, .078, .058, .09), ei(x, y, z, 0, -.5, -.05, .068, .085, .078), .05); v = weich(v, stab(x, y, z, 0, -.5, .09, 0, -.435, -.005, .062, .066), .05); return max(v, y + .4 - (z < -.04 ? .02 : 0), -.56 - y) - .0045 * exp(-(((y + .425 - z * .1) / .016) ** 2)); };
    const fn = barfuss ? ober : (x, y, z) => min(sohle(x, y, z), ober(x, y, z)), c = C(farbe), dunk = C(K.shade(farbe, -.1)), hell = C('#f4f1ea'); return Form.farbe(netz(fn, [-.12, -.6, -.16], [.12, -.36, .27], .0115), (x, y, z, nx, ny, nz) => tmp.copy(barfuss ? c : y < -.53 ? hell : z > .165 && y < -.49 || z < -.08 && y < -.45 || abs(y + .48 - z * .25) < .012 && z < .06 && abs(x) > .04 ? dunk : c).multiplyScalar(.6 + .4 * tief(fn, x, y, z, nx, ny, nz, .03))); })();
  return { W, mass, formen, mat, matf, druckM, handG, schuhG };
})();
