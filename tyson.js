// Tyson, Französische Bulldogge, nach Fotos: gestromtes Fell, graue Schnauze, weißer Brustfleck, helle Zehen, Kerbe im linken Ohr.
// Er schaut nach +x. Rechts ist +z, links ist -z. Kopf, Beine und Ohren sind beweglich, die Haut geht weich mit.
const Bulldogge = (() => {
  const T = THREE, { M, sp, cp, to, put, bake, GOLD } = K, { feld, netz, rausch, stufe, farbe, tief, haerchen } = Form, V = (x, y, z) => new T.Vector3(x, y, z), C = h => K.col(h), PI = Math.PI;
  const DUNKEL = C('#1d1613'), BRAUN = C('#382a21'), STREIF = C('#6f543b'), GRAU = C('#96908a'), HELL = C('#d9d3c8'), SCHWARZ = C('#100d0d'), ROSA = C('#6a4f48'), NASF = C('#3a3331'), tmp = new T.Color();
  const HK = [.88, 1.47, 0], BV = [.52, .86, .27], BH = [-.48, .84, .25], SW = [-.76, 1.13, 0], KS = 1.2;
  // ---------- Formen ----------
  const RUMPF = [
    ['e', [.36, 1, 0], [.54, .42, .42], .1], ['e', [.64, .95, .05], [.3, .37, .34], .15], ['e', [-.2, 1.03, 0], [.52, .34, .335], .2], ['e', [-.62, 1.02, 0], [.35, .35, .34], .18], ['e', [.1, .86, 0], [.6, .27, .3], .15],
    ['s', [.56, 1.17, 0], [.88, 1.5, 0], .38, .33, .18], ['e', [.82, 1.13, 0], [.14, .24, .2], .15], ['e', [-.97, 1.13, 0], [.06, .055, .06], .05],
    ['e', [.5, .98, .27], [.23, .32, .17], .12], ['s', [.48, .84, .33], [.45, .5, .345], .15, .112, .1], ['s', [.45, .5, .345], [.53, .16, .33], .108, .09, .05], ['e', [.6, .085, .33], [.17, .085, .125], .06], ['-e', [.56, -.1, .33], [.5, .1, .4], .01],
    ['e', [-.62, .84, .25], [.29, .34, .185], .12], ['s', [-.5, .68, .31], [-.49, .56, .32], .17, .14, .08], ['s', [-.5, .56, .315], [-.8, .34, .3], .12, .075, .07], ['s', [-.8, .34, .3], [-.74, .1, .3], .075, .075, .05], ['e', [-.65, .08, .3], [.18, .08, .115], .06],
    ...[0, 1, 2, 3].flatMap(i => { const z = (i - 1.5) * .062, v = -Math.abs(i - 1.5) * .022; return [['e', [.725 + v, .062, .335 + z], [.065, .06, .036], .018], ['e', [-.505 + v, .058, .305 + z * .92], [.062, .056, .034], .018]]; }),
  ];
  for (const l of RUMPF) for (const p of l[0].endsWith('e') ? [l[1]] : [l[1], l[2]]) if (p[0] < -.1) p[0] = -.1 + (p[0] + .1) * .8; // gedrungener Rumpf
  // Kopfmaße nach Fotos: hohe Stirn, Augen auf halber Höhe, Nase knapp darunter, kurze breite Schnauze
  const KOPF = [
    ['e', [.03, .19, 0], [.34, .275, .315], .1], ['e', [-.08, .02, 0], [.29, .29, .3], .12], ['e', [.17, .2, 0], [.2, .21, .27], .1], ['e', [.09, -.04, .17], [.24, .2, .185], .1],
    ['e', [.235, .185, .155], [.115, .055, .125], .07], ['e', [.28, -.06, 0], [.19, .15, .24], .08],
    ['e', [.4, -.225, 0], [.165, .075, .175], .03], ['e', [.415, -.085, .105], [.18, .115, .15], .035], ['e', [.36, -.15, .205], [.155, .12, .115], .05], ['e', [.27, -.205, .255], [.12, .085, .08], .04],
    ['e', [.395, .085, 0], [.085, .034, .125], .03], ['e', [.35, .14, 0], [.07, .03, .1], .03],
    ['e', [.3, .075, .214], [.102, .1, .102], .025], ['-e', [.392, .072, .28], [.08, .054, .07], .014],
  ];
  const NASE = [['e', [.515, .005, 0], [.075, .058, .085], .02], ['e', [.515, -.012, .058], [.072, .05, .052], .018], ['e', [.49, .045, 0], [.06, .03, .07], .02], ['-e', [.598, -.016, .05], [.034, .017, .017], .012], ['-s', [.585, -.024, .068], [.535, -.012, .115], .006, .007, .012], ['-s', [.62, .02, 0], [.58, -.07, 0], .004, .008, .016]];
  for (const l of [...KOPF, ...NASE]) for (const p of l[0].endsWith('e') ? [l[1]] : [l[1], l[2]]) if (p[0] > .31) p[0] = .31 + (p[0] - .31) * .8; // flaches Gesicht
  // Falten und Maul genau auf der Oberfläche entlangziehen: Punkte als [Höhe, Seite]
  const MAUL = [[-.07, 0], [-.125, .01], [-.16, .06], [-.2, .125], [-.232, .19], [-.232, .25], [-.2, .29]];
  const FALTEN = [[MAUL, .007, .016], [[[.055, 0], [.052, .09], [.02, .15], [-.03, .22], [-.1, .285], [-.17, .325]], .013, .03], [[[.112, 0], [.11, .07], [.09, .115]], .007, .022], [[[.17, .03], [.23, .045], [.28, .06]], .007, .03], [[[.0, .29], [-.08, .33], [-.17, .345]], .007, .03]];
  { const f0 = feld(KOPF, 'z'), auf = ([y, z]) => { let x = .7; while (x > -.1 && f0(x, y, z) > 0) x -= .004; return [x, y, z]; }; for (const [l, r, k] of FALTEN) { const p = l.map(auf); for (let i = 1; i < p.length; i++) KOPF.push(['-s', p[i - 1], p[i], r, r, k]); } }
  const anMaul = (y, z) => { let m = 9; for (let i = 1; i < MAUL.length; i++) { const [ay, az] = MAUL[i - 1], [by, bz] = MAUL[i], dy = by - ay, dz = bz - az, q = Math.min(1, Math.max(0, ((y - ay) * dy + (z - az) * dz) / (dy * dy + dz * dz))); m = Math.min(m, Math.hypot(y - ay - dy * q, z - az - dz * q)); } return m; };
  const fR = feld(RUMPF, 'z'), fK = feld(KOPF, 'z'), zu = (f, c, x, y, z, nx, ny, nz, d, m) => c.multiplyScalar(m + (1 - m) * tief(f, x, y, z, nx, ny, nz, d));
  // ---------- Fell: Stromung in unruhigen Streifen, quer zum Körper ----------
  const strom = (x, y, z, sx) => { const w = rausch(x * 4, y * 4, z * 4) * 2.4 + rausch(x * 13, y * 9, z * 13) * 1.5, s = Math.sin(x * sx + w * 3 + Math.abs(z) * 5) * .5 + .5, f = rausch(x * 2.2 + 9, y * 2.2, z * 2.2); return Math.pow(s, 1.6) * stufe(.15, .7, f) * .72 + rausch(x * 46, y * 30, z * 46) * .3; };
  const fellRumpf = (x, y, z, nx, ny, nz) => {
    const a = Math.abs(z), bein = stufe(.72, .35, y); let c = tmp.copy(DUNKEL).lerp(BRAUN, .55 + .45 * stufe(.6, 1.3, y)).lerp(STREIF, strom(x, y, z, 33) * (1 - bein * .62) * (.6 + .4 * stufe(-.3, .5, ny)));
    const fl = Math.hypot((y - 1.1) * 1.1, z * 1.5); if (x > .8) c.lerp(HELL, stufe(.15, .09, fl + (rausch(x * 20, y * 20, z * 20) - .5) * .08) * .85);
    if (x > .35 && x < .9) c.lerp(HELL, stufe(.035, .01, Math.abs(y - .63 - a * .22)) * stufe(.3, .14, a) * .8);
    const ze = x > .2 ? stufe(.62, .76, x) : stufe(-.5, -.36, x); if (y < .16) c.lerp(HELL, ze * (.35 + .5 * rausch(x * 30, y * 30, z * 30)) * stufe(.16, .06, y)); return zu(fR, c, x, y, z, nx, ny, nz, .1, .3);
  };
  const fellKopf = (x, y, z, nx, ny, nz) => {
    const a = Math.abs(z), r = rausch(x * 38, y * 38, z * 38), g = rausch(x * 90, y * 70, z * 90), oben = stufe(.1, .3, y); let c = tmp.copy(DUNKEL).lerp(BRAUN, .45 + .55 * oben).lerp(STREIF, strom(x + .3, y, z, 24) * (.3 + .5 * oben) + oben * .1 + g * .12);
    const aug = Math.hypot(x - .33, (y - .07) * 1.1, a - .25); c.lerp(SCHWARZ, stufe(.155, .09, aug) * .78); c.lerp(SCHWARZ, stufe(.15, .05, Math.hypot(y - .06, a * .6)) * stufe(.22, .32, x) * .85);
    // graue Schnauze: außen an den Lefzen und am Kinn hell, rund um die Nase dunkel
    const sch = stufe(.2, .32, x) * stufe(.01, -.12, y) * stufe(.03, .15, a + Math.max(0, -y - .11) * 1.1); c.lerp(GRAU, sch * (.34 + r * .45 + g * .22)); c.lerp(GRAU, stufe(.16, .2, y) * stufe(.27, .21, y) * stufe(.18, .26, x) * stufe(.08, .15, a) * g * .22);
    if (x > .15) c.lerp(SCHWARZ, stufe(.02, .007, anMaul(y, a)) * .9);
    return zu(fK, c, x, y, z, nx, ny, nz, .05, .22);
  };
  // ---------- Ohr: Fledermausohr, das linke hat oben eine Kerbe und eine geknickte Spitze ----------
  function ohrG(links) {
    const nu = 22, nv = 26, P = [], F = [], I = [], H = .47, n2 = (nu + 1) * (nv + 1);
    for (const seite of [0, 1]) for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const v = j / nv, u = i / nu * 2 - 1, breit = .145 * Math.pow(Math.max(0, 1 - Math.pow(v, 2.7)), .55) * (1.04 + .12 * Math.sin(Math.min(1, v * 1.4) * PI)); let aus = breit, inn = breit;
      if (links) { const k = stufe(.64, .73, v); inn = mi2(breit, breit * .34 + .006 * Math.sin(v * 40), k); aus = mi2(breit, .012 + breit * .78 + .003 * Math.sin(v * 40 + 1), stufe(.62, .85, v)); }
      const q = u < 0 ? u * inn : u * aus, rand = Math.abs(u), hohl = .085 * (1 - u * u) * Math.sin(Math.min(1, v * 1.15 + .12) * PI) + .02, d = .011 * Math.sqrt(Math.max(0, 1 - rand ** 4)) * (seite ? -1 : 1);
      P.push(-hohl + d + v * -.03 + (links ? stufe(.66, 1, v) * .05 : 0), v * H, q + (links ? stufe(.55, 1, v) * .045 : 0) + v * .03);
      const c = new T.Color(); if (seite) c.copy(DUNKEL).lerp(BRAUN, .3 * rausch(q * 30, v * 14, 3)); else { const innen = stufe(1, .62, rand) * stufe(.97, .7, v); c.copy(SCHWARZ).lerp(DUNKEL, .6).lerp(ROSA, innen * (.42 + .4 * rausch(q * 26, v * 12, 7)) * stufe(0, .3, v)); } F.push(c.r, c.g, c.b);
      if (i < nu && j < nv) { const k = seite * n2 + j * (nu + 1) + i, l = k + nu + 1; seite ? I.push(k, k + 1, l, k + 1, l + 1, l) : I.push(k, l, k + 1, k + 1, l, l + 1); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(F, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const mi2 = (a, b, t) => a + (b - a) * t;
  // ---------- einmal bauen, dann für jeden Tyson wiederverwenden ----------
  let FORM; const formen = () => {
    if (FORM) return FORM; const k = farbe(netz(fK, [-.42, -.38, -.45], [.66, .56, .45], .0158), fellKopf), r = farbe(netz(fR, [-1.1, -.04, -.56], [1.24, 1.86, .56], .031), fellRumpf);
    knochen(r, 1);
    const fN = feld(NASE, 'z'), nz = farbe(netz(fN, [.38, -.1, -.16], [.62, .12, .16], .0075), (x, y, z, nx, ny, nz) => zu(fN, tmp.copy(NASF).lerp(SCHWARZ, .5 * rausch(x * 60, y * 60, z * 60)), x, y, z, nx, ny, nz, .03, .12));
    // Strichrichtung: am Körper nach hinten unten, am Kopf vom Gesicht weg
    const hR = haerchen(r, 26000, .04, .0032, (x, y, z) => y < .05 ? null : [-1 + .9 * stufe(.8, .5, y), -.35 - 1.6 * stufe(.8, .5, y), 0, y < .5 ? .7 : 1], .4, .17), hK = haerchen(k, 15000, .026, .0022, (x, y, z) => { const a = Math.abs(z); if (Math.hypot(x - .38, y - .07, a - .265) < .085 || (x > .4 && a < .13 && y > -.08 && y < .08) || (x > .15 && anMaul(y, a) < .012)) return null; return y < .03 && x > .2 ? [-.5, -.8, Math.sign(z) * .8] : [-.9, y > .2 ? .35 : -.3, Math.sign(z) * .5]; }, .4, .2);
    const o = [ohrG(false), ohrG(true)];
    // Kurze Haare an den Ohren
    const flaum=o.map(g=>haerchen(g,1800,.019,.00155,(x,y,z)=>{
      const rand=stufe(.045,.127,Math.abs(z-.06*y));
      return [-.13,1,(z-.06*y)*5,.68+.48*rand]
    },.36,.32));
    return FORM = { k, r, nz, hR, hK, o, flaum };
  };
  // Wie stark folgt jeder Punkt welchem Knochen? 0 Rumpf, 1 Kopf, 2 bis 5 Beine
  function knochen(r, beine) {
    const p = r.attributes.position, SI = new Uint16Array(p.count * 4), SG = new Float32Array(p.count * 4);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.abs(z), vorn = x > 0, s = z > 0 ? 0 : 1, mx = vorn ? .52 : -.5, w = beine ? stufe(.95, .58, y) * stufe(vorn ? .42 : .48, vorn ? .22 : .26, Math.abs(x - mx)) * stufe(.02, .2, a) : 0, h = stufe(1.28, 1.52, y * .8 + x * .42); SI.set([0, 1, (vorn ? 2 : 4) + s, 0], i * 4); SG.set([Math.max(0, 1 - w - h), h, w, 0], i * 4); }
    r.setAttribute('skinIndex', new T.BufferAttribute(SI, 4)); r.setAttribute('skinWeight', new T.BufferAttribute(SG, 4));
  }
  // Auge: Weiß, bernsteinbraune Iris mit dunklem Rand, große Pupille, alles weich ineinander
  let augapfel;
  function hornhaut(){
    const m=new T.MeshStandardMaterial({roughness:.14,envMapIntensity:1.04});
    m.customProgramCacheKey=()=>'tyson-hornhaut';
    m.onBeforeCompile=s=>{
      s.vertexShader='varying vec3 irisOrt;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        irisOrt=position/.0865;
      `);
      s.fragmentShader='varying vec3 irisOrt;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        vec2 ir=irisOrt.zy;
        float ab=length(ir),winkel=atan(ir.y,ir.x+.00001);
        float px=max(.005,fwidth(ab));
        float strahlen=sin(43.*winkel+ab*11.)+.57*sin(77.*winkel-ab*4.)+.4*cos(95.*winkel);
        vec3 bernstein=mix(vec3(.085,.028,.009),vec3(.186,.073,.021),smoothstep(.41,.64,ab));
        bernstein*=1.+.21*strahlen*(1.-smoothstep(.016,.09,px))-.45*ir.y;
        vec3 ton=mix(vec3(.004,.002,.003),bernstein,smoothstep(.46-px,.485+px,ab));
        ton=mix(ton,vec3(.019,.008,.006),smoothstep(.62,.735,ab));
        ton=mix(ton,vec3(.235,.175,.133),smoothstep(.755-px,.81+px,ab));
        diffuseColor.rgb*=mix(vec3(.28,.18,.15),ton,smoothstep(.0,.32,irisOrt.x));
      `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        vec3 spiegel=reflect(-normalize(vViewPosition),normal);
        float fleck=length(spiegel.xy-vec2(-.34,.51));
        float rand=max(.022,fwidth(fleck));
        float glanz=1.-smoothstep(.072,.124+rand,fleck);
        float licht=1.-smoothstep(.035,.06+rand,length(spiegel.xy-vec2(.21,.30)));
        totalEmissiveRadiance+=(vec3(.78,.89,1.)*glanz+.26*licht)*smoothstep(.1,.49,spiegel.z);
      `);
    };
    return m
  }
  // ---------- Windel: liegt genau auf dem Rumpf, geht mit Hüfte und Beinen mit ----------
  const WF = { blau: '#3f9bea', rosa: '#f0709f', gelb: '#f7b81c', gruen: '#37b673', gold: '#d99a1c' }, WGEO = {}, weichmax = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * .25; }, saum = () => .56, loch = (x, y, a) => .3 - Math.hypot(x + .52, (y - .6) * .86) - (1 - stufe(.1, .2, a)) * .5; // Beinausschnitt
  function windelG(fa, voll) {
    const key = fa + (voll ? 1 : 0); if (WGEO[key]) return WGEO[key]; const weiss = C('#ffffff'), ton = C(WF[fa] || WF.blau), braun = C('#8a5a2c'), beutel = (x, y, z) => { const X = (x + .78) / .3, Y = (y - .84) / .27, Z = z / .27; return (Math.sqrt(X * X + Y * Y + Z * Z) - 1) * .26; };
    const f = (x, y, z) => { const a = Math.abs(z); let d = fR(x, y, z) - .062 - .009 * Math.sin(y * 30 + x * 5) * stufe(-.3, -.5, x); if (voll) d = Math.min(d, beutel(x, y, z) + .02); return weichmax(weichmax(weichmax(d, x + .16 - (y - 1) * .1, .06), saum(a) - y, .05), loch(x, y, a), .06); };
    const g = farbe(netz(f, [-1.24, .46, -.54], [-.04, 1.54, .54], .027), (x, y, z, nx, ny, nz) => {
      const a = Math.abs(z), c = tmp.copy(weiss), rand = Math.min(-.16 + (y - 1) * .1 - x, -loch(x, y, a)), seite = Math.abs(nx) > .72 ? [z, y] : [x, Math.abs(ny) > .72 ? z : y], u = seite[0] / .17, v = seite[1] / .17, zeile = Math.floor(v), du = u + (zeile % 2) * .5, p = Math.hypot(du - Math.floor(du) - .5, v - zeile - .5);
      if (rand < .07) c.copy(ton); else c.lerp(ton, stufe(.3, .2, p) * .85); if (voll) c.lerp(braun, stufe(.34, .1, Math.hypot(x + .95, y - .84, z * .8)) * (.5 + .4 * rausch(x * 14, y * 14, z * 14))); return c.multiplyScalar(.55 + .45 * tief(f, x, y, z, nx, ny, nz, .06));
    });
    knochen(g, 1); return WGEO[key] = g;
  }
  let WINDM; const klebe = {}; // zwei Klebestreifen an der Hüfte
  const klebG = fa => klebe[fa] ||= (() => { const g = new T.Group(); for (const s of [1, -1]) { let z = .6; while (z > .1 && fR(-.34, 1.2, z) > .05) z -= .004; K.bx(g, M(WF[fa] || WF.blau, { roughness: .5 }), [.2, .1, .02], [-.28, 1.2, s * (z + .012)], [s * -.25, 0, 0], .01); } return bake(g); })();
  let HAUT, HAARM, HAARS, AUGM, NASM; const unsicht = new T.MeshBasicMaterial({ visible: false });
  function bau(o = {}) {
    const F = formen(), f = new T.Group(), inn = new T.Group(); f.add(inn); HAUT ||= (() => { const m = Optik.fein(new T.MeshStandardMaterial({ vertexColors: true, roughness: .74 }), 'kurzfell'); m.skinning = true; return m; })(); HAARM ||= new T.MeshStandardMaterial({ vertexColors: true, roughness: .6, side: T.DoubleSide }); HAARS ||= (() => { const m = HAARM.clone(); m.skinning = true; return m; })(); const FELL = Form.stoff('kurzfell', .74);
    const gr = (p, ziel = inn) => { const g = new T.Group(); g.position.set(...p); ziel.add(g); return g; }, netzM = (g, m, ziel) => { const x = new T.Mesh(g, m); x.castShadow = x.receiveShadow = true; ziel.add(x); return x; };
    const hk = gr(HK), bein = [[...BV], [BV[0], BV[1], -BV[2]], [...BH], [BH[0], BH[1], -BH[2]]].map(p => gr(p)), sch = gr(SW);
    // Kopf
    netzM(F.k, FELL, hk); netzM(F.hK, HAARM, hk).castShadow = false; netzM(F.nz, NASM ||= Optik.fein(new T.MeshStandardMaterial({ vertexColors: true, roughness: .31 }), 'hundenase'), hk); const d = new T.Group();
    AUGM ||= hornhaut(); augapfel ||= new T.SphereGeometry(.0865, 40, 28); for (const s of [1, -1]) { const q = [.303, .07, s * .214]; const ga = netzM(augapfel, AUGM, hk); ga.position.set(...q); ga.rotation.set(0, s * -.33, .02, 'YXZ'); put(d, new T.SphereGeometry(.0915, 26, 12, 0, 6.2832, 0, PI / 2), M('#241b17', { roughness: .6 }), q, [s * -.22, 0, PI - .56]); }
    cp(d, M('#efe6cf', { roughness: .3 }), [.0085, .018], [.452, -.168, .05], [0, 0, -.2]); 
    // Tasthaare wachsen in versetzten Reihen und werden zur Spitze dünner.
    for(const seite of [-1,1])for(let i=0;i<9;i++){
      const reihe=i%3,oben=Math.floor(i/3),versatz=Math.sin(i*12.7+seite);
      const x=.423-.032*reihe,y=-.082-.031*oben+.007*versatz;
      const wurzel=V(x,y,seite*.17),laenge=.147+.016*reihe+.021*versatz;
      const material=M(i%4===0?'#ab9783':'#4f443c',{roughness:.58});
      let vor=wurzel;
      for(let j=1;j<=6;j++){
        const t=j/6;
        const punkt=V(x+(.052-.041*reihe)*t-.046*t*t,
          y+(.066-.039*oben)*t-.047*t*t,seite*(.17+laenge*t));
        const strecke=punkt.clone().sub(vor);
        const r=.0021-.00187*t;
        const haar=new T.Mesh(new T.CylinderGeometry(r,r+.00187/6,strecke.length()+.00032,5,1,true),material);
        haar.position.lerpVectors(vor,punkt,.5);
        haar.quaternion.setFromUnitVectors(V(0,1,0),strecke.normalize());
        d.add(haar);vor=punkt
      }
    }
    hk.add(bake(d));
    const zunge = gr([.41, -.185, 0], hk), zk = new T.Group(); sp(zk, M('#e78a92', { roughness: .22 }), .075, [.03, -.045, 0], [.5, 1.15, .95], [0, 0, .35]); zunge.add(bake(zk)); zunge.visible = false;
    const lid = [1, -1].map(s => { const g = gr([.303, .07, s * .214], hk); put(g, new T.SphereGeometry(.0935, 26, 12, 0, 6.2832, 0, PI / 2), M('#1a1412', { roughness: .8, art: 'fell' })); g.rotation.x = s * .25; return g; });
    const ohr = [1, -1].map((s, i) => { const g = gr([-.02, .345, s * .2], hk), m = netzM(F.o[i], FELL, g); m.material = OHR(); netzM(F.flaum[i], OHM ||= new T.MeshStandardMaterial({ vertexColors: true, roughness: .72, side: T.DoubleSide }), m).castShadow = false; m.scale.z = s; m.rotation.set(s * .3, s * -.3, 0); return g; });
    // Krallen an den Pfoten
    bein.forEach((b, i) => { const s = i % 2 ? -1 : 1, g = new T.Group(), v = i < 2; for (let k = 0; k < 4; k++) { const z = (k - 1.5) * .062, w = -Math.abs(k - 1.5) * .022; cp(g, M(k % 3 ? '#e9c9b4' : '#8a7064', { roughness: .3 }), [.0125, .035], [(v ? .788 : -.364) + w - b.position.x, .035 - b.position.y, s * ((v ? .335 : .305) + z * (v ? 1 : .92)) - b.position.z], [0, 0, 1.05]); } b.add(bake(g)); });
    // Halsband aus Tau, wie auf den Fotos: gelb-orange mit Grün
    F.hb ||= (() => { const hb = new T.Group(), n = 84, m = V(.7, 1.33, 0), u = V(Math.sin(.8), -Math.cos(.8), 0).negate(); let unten; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, d = u.clone().multiplyScalar(Math.cos(a)).add(V(0, 0, Math.sin(a))); let q = .2; while (q < .8 && fR(m.x + d.x * q, m.y + d.y * q, m.z + d.z * q) < .008) q += .006; const p = m.clone().addScaledVector(d, q); if (i === n / 2) unten = p; const b = sp(hb, i % 4 < 2 ? '#f0a63a' : i % 4 === 2 ? '#4d6b3a' : '#f5c86a', .034, p.toArray(), [1, 1, 1.15]); b.rotation.x = a; } to(hb, M('#c9d2da', { metalness: .9, roughness: .25 }), [.035, .008], [unten.x + .03, unten.y - .045, 0], [0, PI / 2, 0]); K.cy(hb, GOLD, [.066, .066, .014, 20], [unten.x + .045, unten.y - .13, 0], [0, 0, PI / 2 + .2]); return bake(hb).children.map(m => { knochen(m.geometry); m.geometry.userData.own = false; const q = m.material.clone(); q.skinning = true; return [m.geometry, q]; }); })();
    // Haut mit Knochen verbinden
    f.updateMatrixWorld(true); const sk = new T.Skeleton([inn, hk, ...bein]), mitHaut = (g, m, schatten) => { const x = new T.SkinnedMesh(g, m); x.castShadow = schatten; x.receiveShadow = true; x.frustumCulled = false; x.raycast = () => {}; f.add(x); x.bind(sk); }; mitHaut(F.r, HAUT, true); mitHaut(F.hR, HAARS, false); F.hb.forEach(([g, m]) => mitHaut(g, m, false));
    WINDM ||= (() => { const m = Optik.fein(new T.MeshStandardMaterial({ vertexColors: true, roughness: .85 }), 'stoff'); m.skinning = true; return m; })(); let wk = '', wm, wt; const windel = (fa, voll) => { const k = (fa || '') + (voll ? 1 : 0); if (k === wk) return; wk = k; if (wm) wm.visible = false; if (wt) { inn.remove(wt); wt = null; } if (!fa) return; if (!wm) { const x = new T.SkinnedMesh(windelG(fa, voll), WINDM); x.castShadow = x.receiveShadow = true; x.frustumCulled = false; x.raycast = () => {}; f.add(x); x.bind(sk); wm = x; } wm.geometry = windelG(fa, voll); wm.visible = true; wt = klebG(fa).clone(); inn.add(wt); };
    // einfache unsichtbare Form zum Antippen
    const tip = (r, p, s, z) => { const m = new T.Mesh(new T.SphereGeometry(r, 12, 9), unsicht); m.position.set(...p); m.scale.set(...s); z.add(m); }; tip(.44, [-.1, 1.02, 0], [2.1, .95, .95], inn); tip(.3, [.66, 1.25, 0], [1.1, 1.3, 1], inn); bein.forEach(b => tip(.16, [0, -.4, 0], [1.1, 2.6, 1], b));
    hk.scale.setScalar(KS); inn.scale.setScalar(o.groesse || 1); const U = f.userData = { kopf: hk, sch, bein, ohr, inn, lid, zunge, gl: .5, hund: 1, windel }; windel(o.windel === undefined ? window.S?.wf || 'blau' : o.windel, window.S?.wi);
    U.auf = () => lid.forEach(l => l.visible = false);
    U.pose = (art, t) => {
      const gl = U.gl, T0 = performance.now() / 1000, s = Math.sin(t * (6 + gl * 10)); hk.rotation.set(Math.sin(t * .9) * .05, U.blick || 0, Math.sin(t * 1.3) * .03); hk.position.set(...HK); inn.position.set(0, 0, 0); inn.rotation.set(0, gl > .6 && art !== 'rennen' ? s * .035 * gl : 0, 0); inn.scale.y = (o.groesse || 1) * (1 + Math.sin(T0 * 3.4) * .006);
      const zu = art !== 'jubel' && (T0 % 4.3 < .13 || T0 % 7.7 < .1); lid.forEach((l, i) => { l.visible = true; l.rotation.z = zu ? -.6 : .44 - (gl < .35 ? .22 : 0); }); zunge.visible = art === 'jubel' || art === 'rennen' || art === 'fressen' || gl > .75; zunge.scale.y = 1 + Math.sin(T0 * 11) * .12;
      ohr.forEach((e, i) => { e.rotation.set((i ? -1 : 1) * Math.sin(t * 1.7 + i) * .04, 0, T0 % 5.1 < .16 && i ? .22 : 0); });
      bein.forEach((b, i) => { const ph = i === 0 || i === 3 ? 1 : -1; b.rotation.set(0, 0, art === 'rennen' ? Math.sin(t * 16 + (i > 1 ? 1.2 : 0) + (i % 2) * .4) * .7 : art === 'gehen' ? Math.sin(t * 7) * ph * .4 : 0); });
      if (art === 'rennen') { inn.position.y = Math.abs(Math.sin(t * 16)) * .16; inn.rotation.z = Math.sin(t * 16) * .07; ohr.forEach(e => e.rotation.z = .45); }
      else if (art === 'sitzen') { inn.rotation.z = .5; inn.position.set(.12, -.3, 0); bein[0].rotation.z = bein[1].rotation.z = -.5; bein[2].rotation.z = bein[3].rotation.z = .95; bein[2].rotation.x = -.22; bein[3].rotation.x = .22; hk.rotation.z = -.47 + Math.sin(t * 1.3) * .04; }
      else if (art === 'hocke') { inn.rotation.z = .3; inn.position.set(.05, -.2 + Math.sin(t * 30) * .006, 0); bein[0].rotation.z = bein[1].rotation.z = -.3; bein[2].rotation.z = bein[3].rotation.z = .62; hk.rotation.z = -.2; ohr.forEach(e => e.rotation.z = .35); }
      else if (art === 'fressen') { inn.rotation.z = -.1; hk.rotation.z = -.85 + Math.sin(t * 9) * .1; hk.position.set(1.06, 1.12, 0); }
      else if (art === 'jubel') inn.position.y = Math.abs(Math.sin(t * 6)) * .38;
    };
    U.pose('', 0); return f;
  }
  let OM, OHM; const OHR = () => OM ||= (() => { const m = Optik.fein(new T.MeshStandardMaterial({ vertexColors: true, roughness: .78, side: T.DoubleSide }), 'haut'); return m; })();
  // Punkt auf dem Po, von hinten gesehen
  const po = (y, z) => { let x = -1.4; while (x < 0 && fR(x, y, z) > 0) x += .005; return [x, y, z]; };
  return { bau, po, WF };
})();
