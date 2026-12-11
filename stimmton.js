// Stimme auf Töne setzen: Tonhöhe messen und die Stimme Schwingung für Schwingung neu zusammensetzen (PSOLA). Der Klang der Stimme bleibt.
const Stimmton = (() => {
  // Tonhöhe alle 5 ms, 0 = kein Ton (s, t, f, Pause)
  function hoehe(x, sr, min = 80, max = 700) {
    const ds = Math.max(1, Math.floor(sr / 11025)), r = sr / ds, y = new Float32Array(Math.floor(x.length / ds)); for (let i = 0; i < y.length; i++) { let s = 0; for (let k = 0; k < ds; k++) s += x[i * ds + k]; y[i] = s / ds; }
    const hop = r * .005, W = Math.round(r * .028), L0 = Math.floor(r / max), L1 = Math.ceil(r / min), N = Math.floor((y.length - W - L1) / hop), f = new Float32Array(Math.max(0, N)), lt = new Float32Array(Math.max(0, N)); let mx = 0;
    const d = new Float32Array(L1 + 2);
    for (let j = 0; j < N; j++) {
      const o = Math.floor(j * hop); let e = 0; for (let i = 0; i < W; i++) e += y[o + i] * y[o + i]; lt[j] = Math.sqrt(e / W); if (lt[j] > mx) mx = lt[j]; if (lt[j] < 1e-4) continue;
      let sum = 0, best = 0; for (let l = 1; l <= L1; l++) { let s = 0; for (let i = 0; i < W; i += 1) { const q = y[o + i] - y[o + i + l]; s += q * q; } sum += s; d[l] = s * l / (sum || 1); }
      for (let l = L0; l < L1; l++) if (d[l] < .22) { while (l + 1 < L1 && d[l + 1] < d[l]) l++; best = l; break; } if (!best) continue;
      const a = d[best - 1], b = d[best], c = d[best + 1], k = best + (a - c) / (2 * (a - 2 * b + c) || 1); f[j] = r / k;
    }
    for (let j = 0; j < N; j++) if (lt[j] < mx * .04) f[j] = 0;
    const g = Float32Array.from(f); for (let j = 2; j < N - 2; j++) { const w = [f[j - 2], f[j - 1], f[j], f[j + 1], f[j + 2]].sort((a, b) => a - b); g[j] = w[2]; } return { f: g, l: lt, hop: .005, mx };
  }
  // Marken auf jede Schwingung
  function marken(x, sr, H) {
    const M = [], at = t => H.f[Math.min(H.f.length - 1, Math.max(0, Math.round(t / H.hop - 2.5)))] || 0; let t = 0; const ende = x.length / sr - .012;
    while (t < ende) {
      const f = at(t); if (!f) { M.push({ i: Math.round(t * sr), p: Math.round(sr * .006), v: 0 }); t += .006; continue; }
      const p = sr / f, l = M[M.length - 1], von = Math.round(l && l.v ? l.i + p * .75 : t * sr), bis = Math.round(l && l.v ? l.i + p * 1.25 : t * sr + p); let b = von, m = -1e9; for (let i = von; i <= bis && i < x.length; i++) if (x[i] > m) { m = x[i]; b = i; } M.push({ i: b, p: Math.round(p), v: 1 }); t = (b + p * .5) / sr; if (M.length > 1 && b <= M[M.length - 2].i) t += p / sr;
    } return M;
  }
  // quelle(t) sagt, welche Stelle der Aufnahme zur Zeit t erklingt. ziel(t, f) sagt die gewünschte Tonhöhe.
  function setze(x, sr, dauer, quelle, ziel, laut = () => 1, streu = 1) {
    const H = hoehe(x, sr), M = marken(x, sr, H), n = Math.ceil(dauer * sr), y = new Float32Array(n), g = new Float32Array(n); if (!M.length) return y; let t = 0, k = 0, wurf = 0;
    while (t < dauer) {
      const q = quelle(t) * sr; if (q < 0 || q >= x.length) { t += .004; continue; } while (k < M.length - 1 && Math.abs(M[k + 1].i - q) <= Math.abs(M[k].i - q)) k++; while (k > 0 && Math.abs(M[k - 1].i - q) < Math.abs(M[k].i - q)) k--;
      const m = M[k], f0 = sr / m.p, f = m.v ? Math.max(60, ziel(t, f0)) : 0, P = m.v ? sr / f : m.p, w = m.v ? Math.min(m.p, P * 1.6) : m.p, c = Math.round(t * sr), v = laut(t) * (m.v ? Math.min(1.25, Math.sqrt(Math.max(.35, P / m.p)) * 1) : 1), s = m.v ? m.i : m.i + Math.round((wurf = (wurf * 16807 + 11) % 2147483647) / 2147483647 * m.p * streu - m.p * streu / 2);
      const W = Math.round(w); for (let i = -W; i < W; i++) { const a = s + i, b = c + i; if (a < 0 || a >= x.length || b < 0 || b >= n) continue; const h = .5 + .5 * Math.cos(Math.PI * i / W); y[b] += x[a] * h * v; g[b] += h; } t += P / sr;
    }
    for (let i = 0; i < n; i++) if (g[i] > 1) y[i] /= Math.sqrt(g[i]); return y;
  }
  return { hoehe, marken, setze };
})();
if (typeof module !== 'undefined') module.exports = Stimmton;
