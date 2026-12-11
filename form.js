// Formen wie aus Knete: weich verschmolzene Grundkörper werden zu einem glatten Netz.
const Form = (() => {
  const T = THREE, { abs, max, min, sqrt, floor, sin } = Math;
  const weich = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
  const ei = (x, y, z, c, r) => { const X = (x - c[0]) / r[0], Y = (y - c[1]) / r[1], Z = (z - c[2]) / r[2], a = sqrt(X * X + Y * Y + Z * Z), b = sqrt((X / r[0]) ** 2 + (Y / r[1]) ** 2 + (Z / r[2]) ** 2); return b < 1e-9 ? -min(r[0], r[1], r[2]) : a * (a - 1) / b; };
  const stab = (x, y, z, a, b, r, s) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = max(0, min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz))); return sqrt((px - bx * t) ** 2 + (py - by * t) ** 2 + (pz - bz * t) ** 2) - r - (s - r) * t; };
  // Liste: ['e', Mitte, Radien, k] oder ['s', von, bis, r1, r2, k]; ein '-' davor nimmt weg. achse = gespiegelte Achse
  const feld = (L, achse) => { L = L.map(l => { const weg = l[0][0] === '-', e = l[0].slice(-1) === 'e', k = l[l.length - 1]; return { weg, e, k, a: l[1], b: l[2], r: l[3], s: l[4] }; }); return (x, y, z) => { if (achse === 'z') z = abs(z); else if (achse === 'x') x = abs(x); let d = 9; for (const q of L) { const v = q.e ? ei(x, y, z, q.a, q.b) : stab(x, y, z, q.a, q.b, q.r, q.s); d = q.weg ? -weich(-d, v, q.k) : d > 8 ? v : weich(d, v, q.k); } return d; }; };
  // Oberfläche aus dem Feld ziehen (Surface Nets), Normalen direkt aus dem Feld
  function netz(f, lo, hi, h, eps = h * .5) {
    const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h) + 1), [nx, ny, nz] = n, D = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
    // grob vorfühlen, damit weit entfernte Punkte nicht einzeln berechnet werden
    const B = 4; for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) { const c = (B - 1) / 2, d = f(lo[0] + (i + c) * h, lo[1] + (j + c) * h, lo[2] + (k + c) * h), fern = abs(d) > h * B * 2.2; for (let c3 = k; c3 < min(k + B, nz); c3++) for (let c2 = j; c2 < min(j + B, ny); c2++) for (let c1 = i; c1 < min(i + B, nx); c1++) D[id(c1, c2, c3)] = fern ? d : f(lo[0] + c1 * h, lo[1] + c2 * h, lo[2] + c3 * h); }
    const V = new Int32Array(D.length).fill(-1), P = [], I = [];
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      let m = 0, sx = 0, sy = 0, sz = 0, c = 0; const g = []; for (let q = 0; q < 8; q++) { const v = D[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; g.push(v); if (v < 0) m |= 1 << q; } if (!m || m === 255) continue;
      for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) { const e = a | b, u = g[a], v = g[e]; if (u < 0 === v < 0) continue; const t = u / (u - v); sx += (a & 1) + (b === 1 ? t : 0); sy += (a >> 1 & 1) + (b === 2 ? t : 0); sz += (a >> 2) + (b === 4 ? t : 0); c++; }
      V[id(i, j, k)] = P.length / 3; P.push(lo[0] + (i + sx / c) * h, lo[1] + (j + sy / c) * h, lo[2] + (k + sz / c) * h);
    }
    const vier = (a, b, c, d, r) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; r ? I.push(a, b, c, a, c, d) : I.push(a, c, b, a, d, c); };
    for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = D[id(i, j, k)] < 0; if (a !== D[id(i + 1, j, k)] < 0) vier(V[id(i, j - 1, k - 1)], V[id(i, j, k - 1)], V[id(i, j, k)], V[id(i, j - 1, k)], a); if (a !== D[id(i, j + 1, k)] < 0) vier(V[id(i - 1, j, k - 1)], V[id(i - 1, j, k)], V[id(i, j, k)], V[id(i, j, k - 1)], a); if (a !== D[id(i, j, k + 1)] < 0) vier(V[id(i - 1, j - 1, k)], V[id(i, j - 1, k)], V[id(i, j, k)], V[id(i - 1, j, k)], a); }
    const N = new Float32Array(P.length); for (let i = 0; i < P.length; i += 3) { let [x, y, z] = [P[i], P[i + 1], P[i + 2]], gx, gy, gz; for (let s = 0; s < 2; s++) { gx = f(x + eps, y, z) - f(x - eps, y, z); gy = f(x, y + eps, z) - f(x, y - eps, z); gz = f(x, y, z + eps) - f(x, y, z - eps); const l = sqrt(gx * gx + gy * gy + gz * gz) || 1; gx /= l; gy /= l; gz /= l; if (!s) { const d = max(-h * .5, min(h * .5, f(x, y, z))); x -= gx * d; y -= gy * d; z -= gz * d; } } P[i] = x; P[i + 1] = y; P[i + 2] = z; N[i] = gx; N[i + 1] = gy; N[i + 2] = gz; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setIndex(I); return g;
  }
  const hs = (x, y, z) => { const s = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - floor(s); }, mi = (a, b, t) => a + (b - a) * t;
  const rausch = (x, y, z) => { const i = floor(x), j = floor(y), k = floor(z); let u = x - i, v = y - j, w = z - k; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w); return mi(mi(mi(hs(i, j, k), hs(i + 1, j, k), u), mi(hs(i, j + 1, k), hs(i + 1, j + 1, k), u), v), mi(mi(hs(i, j, k + 1), hs(i + 1, j, k + 1), u), mi(hs(i, j + 1, k + 1), hs(i + 1, j + 1, k + 1), u), v), w); };
  const stufe = (a, b, x) => { const t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // Farbe je Punkt: fn(x, y, z, nx, ny, nz) gibt eine THREE.Color
  const farbe = (g, fn) => { const p = g.attributes.position, n = g.attributes.normal, C = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const c = fn(p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i)); C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b; } g.setAttribute('color', new T.BufferAttribute(C, 3)); return g; };
  // Verdeckung: in Falten liegt die Oberfläche eng beieinander, dort wird es dunkel
  const tief = (f, x, y, z, nx, ny, nz, d = .06) => max(0, min(1, f(x + nx * d, y + ny * d, z + nz * d) / d));
  // Härchen: n dünne Dreiecke auf dem Netz, richtung(x, y, z) gibt die Strichrichtung. Übernimmt Farbe und Knochen vom Netz.
  function haerchen(g, n, lang, breit, richtung, hell = .35, heben = .32) {
    const P = g.attributes.position, N = g.attributes.normal, C = g.attributes.color, SI = g.attributes.skinIndex, SG = g.attributes.skinWeight, I = g.index.array, F = []; let sum = 0; const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), nn = new T.Vector3(), d = new T.Vector3(), q = new T.Vector3(), p = new T.Vector3();
    for (let i = 0; i < I.length; i += 3) { a.fromBufferAttribute(P, I[i]); b.fromBufferAttribute(P, I[i + 1]).sub(a); c.fromBufferAttribute(P, I[i + 2]).sub(a); sum += b.cross(c).length(); F.push(sum); }
    let z = 7; const R = () => (z = z * 16807 % 2147483647) / 2147483647, op = [], on = [], oc = [], oi = [], og = []; let t = 0;
    for (let k = 0; k < n; k++) { const w = (k + R()) / n * sum; while (t < F.length - 1 && F[t] < w) t++; const i = I[t * 3], j = I[t * 3 + 1], l = I[t * 3 + 2]; let u = R(), v = R(); if (u + v > 1) { u = 1 - u; v = 1 - v; } p.fromBufferAttribute(P, i).multiplyScalar(1 - u - v).add(a.fromBufferAttribute(P, j).multiplyScalar(u)).add(b.fromBufferAttribute(P, l).multiplyScalar(v)); nn.fromBufferAttribute(N, i); const r = richtung(p.x, p.y, p.z, nn); if (!r) continue; d.set(r[0] + (R() - .5) * .5, r[1] + (R() - .5) * .5, r[2] + (R() - .5) * .5); d.addScaledVector(nn, -d.dot(nn)).normalize(); q.crossVectors(d, nn).normalize(); const L = lang * (r[3] || 1) * (.6 + R() * .8), f = 1 + (R() - .42) * hell * 2; d.addScaledVector(nn, heben * (.6 + R() * .8)).normalize();
      for (const [x, y] of [[-breit, 0], [breit, 0], [0, L]]) { op.push(p.x + q.x * x + d.x * y - nn.x * .002, p.y + q.y * x + d.y * y - nn.y * .002, p.z + q.z * x + d.z * y - nn.z * .002); on.push(nn.x * .8 + d.x * .3, nn.y * .8 + d.y * .3, nn.z * .8 + d.z * .3); const e = y ? f * 1.12 : f * .8; oc.push(C.getX(i) * e, C.getY(i) * e, C.getZ(i) * e); if (SI) { oi.push(SI.getX(i), SI.getY(i), SI.getZ(i), 0); og.push(SG.getX(i), SG.getY(i), SG.getZ(i), 0); } } }
    const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(op, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(on, 3)); o.setAttribute('color', new T.Float32BufferAttribute(oc, 3)); if (SI) { o.setAttribute('skinIndex', new T.Uint16BufferAttribute(oi, 4)); o.setAttribute('skinWeight', new T.Float32BufferAttribute(og, 4)); } return o;
  }
  const mats = {}, stoff = (art, r = .9) => mats[art + r] ||= Optik.fein(new T.MeshStandardMaterial({ vertexColors: true, roughness: r }), art);
  return { weich, feld, netz, rausch, stufe, farbe, tief, haerchen, stoff };
})();
