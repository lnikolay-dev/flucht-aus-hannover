// Die überarbeiteten Figuren der Familie. Formen und Bilder sind fertig gebacken und liegen in figuren-klein.js (Haus)
// und figur-<name>.js (Spiele), Onkel Lars für die Spiele in lars.glb und lars3d.js. Gesichter, Augen und Zähne beruhen auf MakeHuman/MPFB (makehumancommunity.org), Lizenz CC0.
// Figur.mensch() baut daraus dieselbe Gruppe wie früher: userData mit arm, ell, bein, knie, kopf, inn, mimik …, damit alle Szenen gleich bleiben.
const Figur = (() => {
  const T = THREE, D = { nah: {}, klein: {} }, NAMEN = ['johanna', 'paulina', 'mareike', 'lars', 'fanny', 'dagmar', 'ulrich', 'johanna-bad', 'paulina-bad', 'mia', 'ben'], TYP = [Int16Array, Uint16Array, Int8Array, Uint8Array];
  // ---------- Daten auspacken ----------
  function bytes(s) { const b = atob(s), n = b.length, u = new Uint8Array(n); for (let i = 0; i < n; i++) u[i] = b.charCodeAt(i); return u; }
  function spalte(B, [ty, off, n]) { const A = TYP[ty], a = new A(n); let v = 0; if (ty < 2) for (let i = 0; i < n; i++) { const q = B[off + i] | B[off + n + i] << 8; v += (q >>> 1) ^ -(q & 1); a[i] = v; } else for (let i = 0; i < n; i++) { const q = B[off + i]; v += (q >>> 1) ^ -(q & 1); a[i] = v; } return a; }
  function mischen(a, d, A = a.constructor, f = 1) { const n = a.length / d, o = new A(a.length); for (let e = 0; e < d; e++) for (let i = 0; i < n; i++) o[i * d + e] = a[e * n + i] * f; return o; }
  const att = (a, d, no) => new T.BufferAttribute(a, d, no);
  // Kopf und Haare liegen im Bild links (u bis .5), gleich daneben beginnt die Kleidung. Am Hinterkopf reichten ein paar Dreiecke
  // über diese Kante und zeigten einen hellen Streifen. Darum hier: Punkte an der Kante ein Stück nach innen holen.
  function naht(g) {
    const u = g.attributes.uv.array, r = g.attributes.fx.array, I = g.index.array, H = 32767 / 2, R = H * .984; let p;
    for (let i = 0; i < I.length; i += 3) { const a = I[i] * 2, b = I[i + 1] * 2, c = I[i + 2] * 2, lo = Math.min(u[a], u[b], u[c]); if (lo > H - 3 || Math.max(u[a], u[b], u[c]) <= R || Math.min(u[a + 1], u[b + 1], u[c + 1]) > 24500) continue; (p ||= []).push(a, b, c); }
    // Haare und Haut (3, 4) ganz am Rand gehören ebenfalls zum Kopf
    for (let v = 0; v < u.length; v += 2) if (u[v] > R && u[v + 1] < 24500 && (r[v / 2 * 3 + 2] === 4 || u[v] < H * 1.001 && r[v / 2 * 3 + 2] === 3)) u[v] = R;
    if (p) for (const v of p) if (u[v] > R) u[v] = R;
    // Pferdeschwanz: Er liegt ganz im schmalen Haarstreifen an der Kante, daneben ist Haut. Links ist derselbe Streifen sauber, also dorthin spiegeln.
    const e = new Int32Array(u.length / 2).map((_, i) => i), w = v => { while (e[v] !== v) v = e[v] = e[e[v]]; return v; }, G = H * .976, aus = new Set(), haar = v => r[v * 3 + 2] === 4 && u[v * 2] < H + 2 && u[v * 2 + 1] < 24500;
    for (let i = 0; i < I.length; i += 3) if (haar(I[i])) { const a = w(I[i]); e[w(I[i + 1])] = a; e[w(I[i + 2])] = a; }
    for (let v = 0; v < e.length; v++) if (haar(v) && u[v * 2] < G) aus.add(w(v));
    for (let v = 0; v < e.length; v++) if (haar(v) && !aus.has(w(v))) u[v * 2] = H - u[v * 2] < H - R + 1 ? 0 : H - u[v * 2] - (H - R);
  }
  function netz(B, N) {
    const g = new T.BufferGeometry(), S = k => spalte(B, N[k]); g.setAttribute('position', att(mischen(S('p'), 3, Float32Array, 1 / 12000), 3)); g.setAttribute('normal', att(mischen(S('nn'), 3), 3, true)); g.setAttribute('uv', att(mischen(S('uv'), 2), 2, true)); g.setAttribute('color', att(mischen(S('c'), 3), 3, true));
    g.setAttribute('skinIndex', att(mischen(S('si'), 4), 4)); g.setAttribute('skinWeight', att(mischen(S('sw'), 4), 4, true)); g.setAttribute('fx', att(mischen(S('x'), 3), 3, true)); g.setIndex(att(S('i'), 1));
    naht(g);
    if (N.mo) { const m = S('mo'), n = N.n, L = []; for (let k = 0; k < 4; k++) L.push(att(mischen(m.subarray(k * 3 * n, (k + 1) * 3 * n), 3, Float32Array, N.ms / 127), 3)); g.morphAttributes.position = L; g.morphTargetsRelative = true; }
    return g;
  }
  // Haare: jede Strähne ist ein schmales Band
  function haar(B, H, KO, KE) {
    const { n, rs, hs } = H, p = spalte(B, H.p), h = spalte(B, H.h), c = spalte(B, H.c), M = n * rs, P = new Float32Array(M * 6), N = new Int8Array(M * 6), U = new Int16Array(M * 4), C = new Uint8Array(M * 6), I = new Uint16Array(n * (rs - 1) * 6), SI = new Uint8Array(M * 8), SW = new Uint8Array(M * 8), X = new Uint8Array(M * 6); let z = 0;
    // Lichtrichtung: vom Kopf weg, quer zur Strähne. So glänzt das Haar rund wie eine Frisur und nicht wie lose Bänder.
    const nn = new Int8Array(M * 3), a = new T.Vector3(), b = new T.Vector3(), q3 = (v, j) => v.set(p[j], p[M + j], p[2 * M + j]).multiplyScalar(1 / 12000);
    for (let i = 0; i < n; i++) for (let r = 0; r < rs; r++) { const j = i * rs + r; q3(a, i * rs + Math.min(rs - 1, r + 1)).sub(q3(b, i * rs + Math.max(0, r - 1))).normalize(); q3(b, j); b.x -= KO[0]; b.y -= KO[1] + .3 * KE; b.z -= KO[2] - .1 * KE; b.addScaledVector(a, -a.dot(b)).normalize(); nn[j] = b.x * 127; nn[M + j] = b.y * 127; nn[2 * M + j] = b.z * 127; }
    for (let i = 0; i < n; i++) for (let r = 0; r < rs; r++) for (let s = 0; s < 2; s++) { const q = i * rs + r, v = q * 2 + s, t = r / (rs - 1); for (let e = 0; e < 3; e++) { P[v * 3 + e] = p[e * M + q] / 12000 + (s ? 1 : -1) * h[e * M + q] / 127 * hs; N[v * 3 + e] = nn[e * M + q]; C[v * 3 + e] = c[e * n + i] * (1 - t) + c[(3 + e) * n + i] * t; }
      U[v * 2] = (544 + 448 * ((i % 4 + .06 + s * .88) / 4)) / 2048 * 32767; U[v * 2 + 1] = (779 + t * 233) / 1024 * 32767; SI[v * 4] = 9; SW[v * 4] = 255; X[v * 3] = 215; X[v * 3 + 2] = 4; if (!s && r < rs - 1) { const a = v; I[z++] = a; I[z++] = a + 1; I[z++] = a + 2; I[z++] = a + 2; I[z++] = a + 1; I[z++] = a + 3; } }
    const g = new T.BufferGeometry(); g.setAttribute('position', att(P, 3)); g.setAttribute('normal', att(N, 3, true)); g.setAttribute('uv', att(U, 2, true)); g.setAttribute('color', att(C, 3, true)); g.setAttribute('skinIndex', att(SI, 4)); g.setAttribute('skinWeight', att(SW, 4, true)); g.setAttribute('fx', att(X, 3, true)); g.setIndex(att(I, 1)); return g;
  }
  // Mehrere Netze zu einem (ohne Mund-Formen): spart Zeichenaufrufe
  function eins_(L) {
    if (L.length === 1) return L[0]; const g = new T.BufferGeometry(), n = L.reduce((a, x) => a + x.attributes.position.count, 0); for (const k of Object.keys(L[0].attributes)) { const a = L[0].attributes[k], o = new a.array.constructor(n * a.itemSize); let z = 0; for (const x of L) { o.set(x.attributes[k].array, z); z += x.attributes[k].array.length; } g.setAttribute(k, att(o, a.itemSize, a.normalized)); }
    const I = new (n > 65535 ? Uint32Array : Uint16Array)(L.reduce((a, x) => a + x.index.count, 0)); let z = 0, b = 0; for (const x of L) { const q = x.index.array; for (let i = 0; i < q.length; i++) I[z++] = q[i] + b; b += x.attributes.position.count; } g.setIndex(att(I, 1)); return g;
  }
  // ---------- Feinschliff für Nahaufnahmen (Videoanruf) ----------
  // Rohr entlang einer Linie an ein fertiges Netz anhängen. Farbe, Knochen usw. kommen von einem vorhandenen Punkt (vor).
  function rohrAn(g, punkte, dick, vor) {
    const r = new T.TubeGeometry(new T.CatmullRomCurve3(punkte.map(p => new T.Vector3(...p))), 20, dick, 7), n0 = g.attributes.position.count, n = r.attributes.position.count;
    for (const k in g.attributes) { const a = g.attributes[k], s = a.itemSize, o = new a.array.constructor((n0 + n) * s), q = k === 'position' || k === 'normal' ? r.attributes[k].array : null, f = q && a.normalized ? 127 : 1; o.set(a.array); for (let i = 0; i < n * s; i++) o[n0 * s + i] = q ? q[i] * f : a.array[vor * s + i % s]; g.setAttribute(k, att(o, s, a.normalized)); }
    const I = g.index.array, R = r.index.array, z = new I.constructor(I.length + R.length); z.set(I); for (let i = 0; i < R.length; i++) z[I.length + i] = R[i] + n0; g.setIndex(att(z, 1)); r.dispose();
  }
  function feiner(e) {
    const g = e.geo.kopf, A = g.attributes, P = A.position, I = g.index.array, r = A.fx.array, uv = A.uv.array, c = A.color.array, w = new Map(), von = i => { let k = P.getX(i) + ',' + P.getY(i) + ',' + P.getZ(i); while (w.has(k) && w.get(k) !== k) k = w.get(k); w.set(k, k); return k; };
    // Untere Wimpern weglassen: aus der Nähe waren das nur lose schwarze Stücke
    const wimper = i => r[i * 3 + 2] === 7; for (let i = 0; i < I.length; i += 3) if (wimper(I[i])) { const a = von(I[i]), b = von(I[i + 1]); w.set(b, a); const d = von(I[i + 2]); w.set(d, von(I[i])); }
    const hoch = new Map(); for (let i = 0; i < P.count; i++) if (wimper(i)) { const k = von(i), h = hoch.get(k) || [0, 0]; h[0] += P.getY(i); h[1]++; hoch.set(k, h); }
    for (let i = 0; i < I.length; i += 3) if (wimper(I[i])) { const h = hoch.get(von(I[i])); if (h[0] / h[1] < e.J.augen - .003) I[i + 1] = I[i + 2] = I[i]; }
    // Rachen, Gaumen und Zahnfleisch dunkelrot statt schwarz
    for (let i = 0; i < P.count; i++) if (r[i * 3 + 2] === 0 && Math.abs(uv[i * 2] / 32767 - .197) < .002 && c[i * 3] < 170 && c[i * 3 + 1] < c[i * 3] * .6) { const t = c[i * 3] < 80 ? 0 : 1; c[i * 3] = t ? 176 : 138; c[i * 3 + 1] = t ? 84 : 52; c[i * 3 + 2] = t ? 82 : 54; }
    // Omas Goldkette endete offen auf den Schultern: beide Enden laufen jetzt um den Hals
    if (e.id === 'dagmar') { const l = e.geo.leib, q = l.attributes.position; let v = -1; for (let i = 0; i < q.count && v < 0; i++) if (Math.abs(q.getX(i) - .104) < .002 && Math.abs(q.getY(i) - 1.66) < .002 && Math.abs(q.getZ(i) - .064) < .002) v = i; if (v >= 0) for (const s of [-1, 1]) rohrAn(l, [[s * .11, 1.652, .078], [s * .111, 1.667, .05], [s * .108, 1.674, .015], [s * .096, 1.684, -.04], [s * .06, 1.692, -.095]], .0056, v); }
  }
  const HUELLE = new T.Sphere(new T.Vector3(0, 1, 0), 1.6);
  function daten(id, stufe, J, bin, bild) {
    const e = D[stufe][id] = { J, stufe, id, bin, fertig: 0 }, i = e.img = new Image(); e.warte = new Promise(ok => { const da = () => { e.fertig = i.naturalWidth ? 1 : -1; if (e.fertig < 0) delete D[stufe][id]; ok(); }; i.onload = () => i.decode ? i.decode().then(da, da) : da(); i.onerror = () => { e.fertig = -1; delete D[stufe][id]; ok(); }; }); i.src = 'data:image/webp;base64,' + bild;
  }
  function auspacken(e) {
    if (e.geo) return e; const B = bytes(e.bin), N = e.J.netze; e.bin = 0; const G = e.geo = {}; e.grund = {};
    if (e.stufe === 'klein') { const l = [netz(B, N.n)]; if (N.haar) l.push(haar(B, N.haar, e.J.KO, e.J.KE)); G.leib = eins_(l); if (N.n.grund < N.n.i[2]) e.grund.leib = [N.n.grund, N.n.i[2]]; }
    else { const l = [netz(B, N.leib)]; if (N.haar) l.push(haar(B, N.haar, e.J.KO, e.J.KE)); G.leib = eins_(l); if (N.leib.grund < N.leib.i[2]) e.grund.leib = [N.leib.grund, N.leib.i[2]]; G.kopf = netz(B, N.kopf); if (N.kopf.grund < N.kopf.i[2]) e.grund.kopf = [N.kopf.grund, N.kopf.i[2]]; if (N.glas) { G.glas = netz(B, N.glas); if (N.glas.grund < N.glas.i[2]) e.grund.glas = [N.glas.grund, N.glas.i[2]]; } }
    if (e.stufe === 'nah' && NAHBILD.includes(e.id)) feiner(e);
    for (const k in G) { G[k].boundingSphere = HUELLE; G[k].userData.fest = 1; }
    const t = e.tex = new T.Texture(e.img); t.flipY = false; t.encoding = T.sRGBEncoding; t.anisotropy = 4; t.needsUpdate = true; return e;
  }
  // Ohne die Teile, die man an- und ablegen kann (Rucksack und Tasche, Schwimmbrille)
  function ohne(e, k) { const c = '_' + k; if (e[c]) return e[c]; const g = e.geo[k], b = e.grund[k]; if (!b) return e[c] = g; const [a, z] = b, I = g.index.array, n = new I.constructor(I.length - (z - a)); n.set(I.subarray(0, a)); n.set(I.subarray(z), a); const o = new T.BufferGeometry(); for (const q in g.attributes) o.setAttribute(q, g.attributes[q]); o.morphAttributes = g.morphAttributes; o.morphTargetsRelative = g.morphTargetsRelative; o.boundingSphere = HUELLE; o.setIndex(att(n, 1)); return e[c] = o; }
  // ---------- Material ----------
  function material(e, farben, morph) {
    const m = new T.MeshStandardMaterial({ map: e.tex, vertexColors: true, skinning: true, morphTargets: !!morph, alphaTest: .42, side: T.DoubleSide, roughness: 1, metalness: 1 }), F = []; for (let i = 0; i < 8; i++) F.push(new T.Vector4(1, 1, 1, 0)); for (const k in farben) F[k].copy(farben[k]);
    m.onBeforeCompile = s => {
      s.uniforms.fF = { value: F };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 fx;uniform vec4 fF[8];varying vec4 fT;varying vec3 fX;varying float oUp;').replace('#include <color_vertex>', 'vColor=pow(color,vec3(2.2));{int r=int(fx.z*255.+.5);fT=fF[r];fX=vec3(fx.xy,float(r));}').replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\noUp=(modelMatrix*vec4(objectNormal,0.)).y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 fT;varying vec3 fX;varying float oUp;')
        .replace('#include <color_fragment>', '#include <color_fragment>\nif(fT.w>1.5)diffuseColor.rgb=fT.rgb*dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));else if(fT.w>.5)diffuseColor.rgb*=fT.rgb;')
        .replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\ndiffuseColor.a=1.;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=fX.x;if(abs(fX.z-4.)<.5)roughnessFactor=max(roughnessFactor,.82);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=fX.y;if(fX.z>6.5)diffuseColor.rgb*=.35;')
        .replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '(gl_FrontFacing||abs(fX.z-4.)<.5) ? 1.0 : - 1.0'))
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);totalEmissiveRadiance+=(fX.z>6.5?vec3(0.):abs(fX.z-4.)<.5?vec3(.2,.17,.13):abs(fX.z-3.)<.5?vec3(1.,.5,.36):vec3(.5,.68,1.))*fr*(.35+.65*clamp(oUp*.5+.5,0.,1.))*.13*(.3+diffuseColor.rgb);}');
    };
    m.customProgramCacheKey = () => 'figur' + (morph ? 1 : 0); m.userData.fest = 1; return m;
  }
  const mats = {}, REG = { oben: 1, unten: 2, haut: 3, haare: 4, schuhe: 5, brille: 6 }, lin = h => new T.Color(h).convertSRGBToLinear(), hell = c => Math.max(.012, c.r * .2126 + c.g * .7152 + c.b * .0722);
  function stoffe(e, o, basis) {
    const L = []; for (const k in REG) if (o[k] && basis[k] && typeof o[k] === 'string' && o[k] !== basis[k]) L.push([k, o[k]]); const key = e.stufe + e.id + JSON.stringify(L); if (mats[key]) return mats[key]; const F = {};
    for (const [k, v] of L) { const z = lin(v), b = lin(basis[k]); F[REG[k]] = k === 'haut' ? new T.Vector4(z.r / b.r, z.g / b.g, z.b / b.b, 1) : new T.Vector4(z.r / hell(b), z.g / hell(b), z.b / hell(b), 2); }
    const r = mats[key] = { leib: material(e, F, 0) }; if (e.geo.kopf) r.kopf = material(e, F, 1);
    if (e.geo.glas) { const g = e.J.netze.glas; r.glas = new T.MeshStandardMaterial({ color: new T.Color(g.farbe[0] / 255, g.farbe[1] / 255, g.farbe[2] / 255).convertSRGBToLinear(), roughness: g.rau, metalness: g.met, transparent: true, opacity: g.opa, skinning: true, depthWrite: false, side: T.DoubleSide }); r.glas.userData.fest = 1; }
    return r;
  }
  // ---------- Welche Figur? ----------
  // Leute aus dem Alltag (Mia, Ben …) stehen als eigene Figuren bereit; hier nur, was von der gebackenen Fassung abweicht.
  const EIGEN = { mia: { haut: '#e8b08a', haare: '#4a3222', oben: '#f08a3c', unten: '#3a4f8a', schuhe: '#a24a68' }, ben: { haut: '#f0c3a0', haare: '#6b4a2e', oben: '#5aa06a', unten: '#34466b', schuhe: '#e0453f' } };
  const BAD = { johanna: { oben: '#22305e', unten: '#22305e' }, paulina: { oben: '#22a39f', unten: '#22a39f' } };
  const kennung = (wer, z) => z.figur || (BAD[wer] && z.langarm && z.schuhe && z.schuhe === FAMILIE[wer].haut ? wer + '-bad' : wer);
  const da = (id, st) => { const e = D[st][id]; return e && e.fertig > 0 ? e : null; };
  const W0 = new T.Matrix4(), RUHE = [0, .16, 0, 0], FORM = [RUHE, [0, .16, 1, 0], [.16, .6, .08, 0], [.6, 0, 0, .1]],
    // Diese vier sieht man im Videoanruf ganz nah. Oma: Mund in Ruhe zu, Augen etwas weiter offen, beim Lachen und Reden der Mund nicht so weit auf
    NAHBILD = ['dagmar', 'ulrich', 'johanna', 'paulina'], EIGENFORM = { dagmar: [[-.12, .04, -.24, 0], [-.1, .06, 1, 0], [.1, .4, -.14, 0], [.36, .06, -.22, .1]] };
  function mensch(wer, z = {}) {
    // Onkel Lars aus der Nähe steht in lars3d.js, für das Haus gibt es ihn klein gebacken wie alle anderen
    if (wer === 'lars' && !z.figur && !z.klein && Lars3D.da) return Lars3D.bauen({ ...FAMILIE.lars, ...z });
    const id = kennung(wer, z), e = (z.klein ? da(id, 'klein') || da(id, 'nah') : da(id, 'nah') || da(id, 'klein')) || (z.figur ? null : da(wer, 'nah') || da(wer, 'klein')); if (!e) return null; auspacken(e);
    const o = { ...FAMILIE[wer], ...z }, J = e.J, bad = /-bad$/.test(e.id), basis = EIGEN[e.id] || (bad ? { haut: FAMILIE[wer].haut, ...BAD[wer], brille: '#22a39f' } : FAMILIE[e.id] || FAMILIE[wer]), M = stoffe(e, bad ? { haut: z.haut, brille: z.brille } : z, basis);
    const f = new T.Group(), inn = new T.Group(), gr = (p, ziel) => { const q = new T.Group(); q.position.fromArray(p); ziel.add(q); return q; }, P = J.p; f.add(inn);
    const arm = [gr(P[1], inn), gr(P[2], inn)], ell = [gr(P[3], arm[0]), gr(P[4], arm[1])], bein = [gr(P[5], inn), gr(P[6], inn)], knie = [gr(P[7], bein[0]), gr(P[8], bein[1])], kb = gr(P[9], inn);
    const KN = [inn, ...arm, ...ell, ...bein, ...knie, kb]; if (!e.inv) { arm.forEach((a, i) => a.rotation.z = i ? J.W : -J.W); f.updateMatrixWorld(true); e.inv = KN.map(k => k.matrixWorld.clone().invert()); }
    const sk = new T.Skeleton(KN, e.inv), G = e.geo, voll = bad ? !!z.brille : !(z.rucksack === 0 || z.tasche === 0), nimm = k => voll ? G[k] : ohne(e, k), form = [0, 0, 0, 0]; let kopfN = null;
    for (const k in G) { const g = nimm(k); if (!g.index.count) continue; const x = new T.SkinnedMesh(g, M[k]); x.name = 'figur-' + k; x.castShadow = k !== 'glas'; x.receiveShadow = k !== 'glas'; x.frustumCulled = false; x.raycast = () => {}; if (k === 'glas') x.userData.keinAO = true; x.bind(sk, W0); f.add(x); if (k === 'kopf') { x.morphTargetInfluences = form; kopfN = x; } }
    // Müdes Gesicht (Mama auf dem Sofa): Lider halb zu
    const L = EIGENFORM[e.id] || FORM, matt = z.form === 'mareikematt' ? .42 : 0, stell = (k, w) => { const F = L[k] || L[0]; for (let i = 0; i < 4; i++) { let q = F[i]; if (matt) q = i === 2 ? Math.max(matt, q) : i === 1 ? -.25 : q; form[i] += (q - form[i]) * w; } };
    const skal = o.groesse || J.groesse, u = f.userData = { arm, bein, ell, knie, kopf: kb, hoehe: J.hoehe * skal, t0: zuf(0, 9), inn, augen: J.augen, groesse: skal, figur3d: e.stufe, kopfMitte: new T.Vector3(...J.KO).sub(kb.position), kopfMass: J.KE * (e.id === 'lars' ? 1.45 : 1) };
    inn.scale.setScalar(skal); u.mimik = k => stell(k, 1); u.auf = () => stell(0, 1); let zuletzt = 0;
    u.gesicht = k => { const n = performance.now(), dt = Math.min(.2, (n - zuletzt) / 1000); zuletzt = n; stell(k, k === 1 ? .7 : Math.min(1, dt * 16)); };
    // Punkt zwischen den Augen, bewegt sich mit dem Kopf (z. B. für die Kamera beim Anruf)
    u.augenmitte = gr([0, J.augen - P[9][1], J.KO[2] - P[9][2] + J.KE * 1.15], kb);
    stell(0, 1); u.fein3d = 1; return f;
  }
  // ---------- Laden ----------
  const datei = n => new Promise(ok => { const s = document.createElement('script'); s.src = n; s.async = true; s.onload = () => ok(true); s.onerror = () => { s.remove(); ok(false); }; document.head.append(s); });
  const lade = {}; const hole = (n, st, ids) => lade[n] ||= (async () => { for (let i = 0; i < 3; i++) { if (await datei(n + (i ? '?' + i : ''))) { await Promise.all(ids.map(k => D[st][k]?.warte)); return true; } await new Promise(r => setTimeout(r, 600 * (i + 1))); } delete lade[n]; return false; })();
  const klein = () => hole('figuren-klein.js', 'klein', NAMEN), nah = id => id === 'lars' ? Lars3D.laden() : hole('figur-' + id + '.js', 'nah', [id]);
  let lauf = null, fertig = 0; const alle = () => lauf ||= (async () => { const w = window.S?.wer, L = [...NAMEN].sort((a, b) => (b === w) - (a === w)); for (const n of L) { await nah(n); fertig++; } })();
  // Grafikspeicher freigeben: Die großen Bilder braucht nur ein Spiel, nicht das Haus. Beim nächsten Spiel lädt three.js sie von selbst wieder hoch.
  function leeren() { Lars3D.leeren(); for (const k in D.nah) { const e = D.nah[k]; if (!e.geo) continue; e.tex.dispose(); for (const g in e.geo) e.geo[g].dispose(); for (const g of ['_leib', '_kopf', '_glas']) e[g]?.dispose(); } }
  return { daten, mensch, klein, nah, alle, leeren, da: (id, st = 'nah') => id === 'lars' && st === 'nah' ? Lars3D.da : !!da(id, st), get anteil() { return fertig / NAMEN.length; }, get bereit() { return fertig >= NAMEN.length; }, NAMEN };
})();
