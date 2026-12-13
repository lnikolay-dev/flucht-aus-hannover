// Echte Familienstimmen im Spiel: Tante Fanny, Opa Uli, Oma Dagi und Mama Mareike (Aufnahmen aus stimme-familie.js).
// Abgespielt wird über denselben Weg wie bei Onkel Lars (Stimme in lars.js: Web Audio, Pakete nur einmal laden, iPhone-Freischaltung).
// Es spricht immer nur eine Stimme: Stimme.sag hält alles andere an. Gibt es keine Aufnahme, bleibt es wie vorher.
//  - Karten im großen Fenster (#blatt): werden beim Öffnen von selbst vorgelesen, wenn der Satz einer Familienperson eine Aufnahme hat.
//    Nur mit Ton an, nie während eines laufenden Spiels (Harfe, Karaoke, Lieder …). Schließen, Weitertippen oder eine neue Karte: sofort still.
//  - In Spielen rufen die Spiele selbst Familie.lies(wer, text, { el }) bzw. Familie.reihe(wer, [teile]) auf.
const Familie = (() => {
  const da = typeof FAMILIE_TON !== 'undefined', SCHL = t => da ? FAMILIE_SCHLUESSEL(t) : String(t);
  const person = w => !w ? null : w === 'lars' ? 'lars' : da && FAMILIE_TON[w] ? w : da && FAMILIE_WER[w] || null;
  const log = [], merk = x => { log.push(x); if (log.length > 300) log.shift(); };
  // Sucht die Aufnahme: erst der ganze Text, dann das, was in „…“ steht (Zitate in Erzähltexten). wer = Hinweis, sonst alle Personen.
  function finde(wer, text) {
    if (!text) return null; const t = String(text), ks = [t]; for (const m of t.matchAll(/„([^“”"]+)[“”"]/g)) ks.push(m[1]);
    const p0 = person(wer); if (wer && !p0) return null; const ps = p0 ? [p0] : da ? Object.keys(FAMILIE_TON) : []; // Kinder u. a. haben keine Aufnahmen
    for (const k of ks) for (const p of ps) {
      if (p === 'lars') { const d = typeof LARS_TON !== 'undefined' && LARS_TON[k]; if (d) return { p, k, d, e: [d] }; continue; }
      const s = SCHL(k), e = FAMILIE_TON[p]?.[s]; if (e) return { p, k: s, d: `fam:${e[0]}:${e[1]}:${e[2]}`, e };
    }
    return null;
  }
  const datei = (wer, t) => { const f = finde(wer, t); return f && f.k === (f.p === 'lars' ? t : SCHL(t)) ? f.d : null; }; // für Anrufe: nur der ganze Satz
  const frau = p => p !== 'opa' && p !== 'lars';
  // ---------- Abspielen ----------
  let akt = null, uhr = 0;
  const halt = () => { clearInterval(uhr); uhr = 0; };
  function still() { const a = akt; akt = null; halt(); if (a && (a.n < 0 || Stimme.nr() === a.n)) try { Stimme.still(); } catch {} }
  // Wacht über die laufende Stimme: Karte zu, Spiel vorbei, Ton aus, jemand anderes spricht → still bzw. loslassen
  function wache() {
    const a = akt; if (!a) return halt(); const o = a.o;
    if (a.n >= 0 && Stimme.nr() !== a.n) { akt = null; return halt(); } // jemand anderes hat übernommen
    let weg = !window.S?.ton || 'spiel' in o && Spiel.g !== o.spiel || o.modal && document.getElementById('modal').hidden;
    if (!weg && o.el && !o.el.isConnected) { const n = o.root && suche(o.root, a.l[0].k); n ? o.el = n : weg = true; } // neu gezeichnet: gleiche Karte weiter vorlesen
    if (weg) still();
  }
  // l = [{ p, k, d }] nacheinander, dazwischen eine kleine Pause. o: { el, root, modal, spiel, an(dauer), wo }
  function spiel(l, o = {}) {
    if (!l.length || !window.S?.ton || typeof Stimme === 'undefined' || !Snd.ac()) return false;
    still(); if (!('spiel' in o)) o.spiel = Spiel.g; const mein = akt = { l, o, n: -1 }; const n0 = Stimme.nr();
    for (const x of l) merk({ wo: o.wo || '', p: x.p, k: x.k, pack: x.e?.[0], start: x.e?.[1], len: x.e?.[2], t: Date.now() });
    const go = i => {
      if (akt !== mein) return; const x = l[i];
      Stimme.sag(x.k, () => { if (akt !== mein || Stimme.nr() !== mein.n) return; if (i + 1 < l.length) setTimeout(() => go(i + 1), 150); else { akt = null; halt(); } }, frau(x.p), x.d, i ? undefined : o.an);
      mein.n = Stimme.nr(); Familie.jetzt = { p: x.p, k: x.k, i };
    };
    // Alle Teile vorladen (Pakete werden nur einmal geholt), dann ohne Lücke nacheinander. Höchstens 1,5 s warten.
    Promise.race([Promise.all(l.map(x => Stimme.lade(x.d))), new Promise(r => setTimeout(r, 1500))]).then(() => { if (akt === mein && Stimme.nr() === n0) go(0); else if (akt === mein) { akt = null; halt(); } });
    clearInterval(uhr); uhr = setInterval(wache, 200); return true;
  }
  // Ein Satz einer Person. Ohne Aufnahme passiert nichts (false).
  function lies(wer, text, o = {}) { const f = finde(wer, text); if (!f) { merk({ wo: o.wo || '', p: person(wer), k: SCHL(text), fehlt: 1, t: Date.now() }); return false; } return spiel([f], o); }
  // Mehrere Bausteine (Arztspiel): nur wenn ALLE eine Aufnahme haben, sonst false (dann wie bisher die Gerätestimme)
  function reihe(wer, teile, o = {}) { const l = [].concat(teile).map(t => finde(wer, t)); if (!l.length || l.some(x => !x)) { merk({ wo: o.wo || '', p: person(wer), k: [].concat(teile).map(SCHL).join(' | '), fehlt: 1, t: Date.now() }); return false; } return spiel(l, o); }
  // ---------- Karten im großen Fenster ----------
  const wer0 = e => { const i = e?.querySelector?.('img.pf[data-foto^="p-"]'); return i ? i.dataset.foto.slice(2) : null; };
  // Alle Absätze mit einer Familienstimme, in Lesereihenfolge. Wer spricht, verrät das Bild daneben (.sagt) oder im Kopf (.klingelt).
  function treffer(root) {
    const r = [], kopf = wer0(root.querySelector('.klingelt'));
    for (const e of root.querySelectorAll('p')) {
      const t = e.textContent.trim(); if (t.length < 4 || t.length > 260) continue;
      const w = wer0(e.closest('.sagt')) || kopf, f = (w && w !== 'lars' && person(w) && finde(w, t)) || (!w ? finde(null, t) : null);
      if (f && f.p !== 'lars' && !r.some(x => x.k === f.k)) r.push({ ...f, el: e });
    }
    return r.slice(0, 3);
  }
  function suche(root, k) { for (const e of root.querySelectorAll('p')) { const t = e.textContent.trim(); if (SCHL(t) === k || t.includes('„') && finde(null, t)?.k === k) return e; } return null; }
  const blatt = document.getElementById('blatt'), modal = document.getElementById('modal');
  let warte = 0;
  function karte() {
    if (!blatt || modal.hidden || blatt.classList.contains('still')) return; // neu gezeichnet (zeige): nichts neu anfangen, wache() bleibt an der Karte
    const l = treffer(blatt); clearTimeout(warte);
    if (akt?.o.modal) { if (l.length && akt.l[0].k === l[0].k && akt.o.el?.isConnected) return; still(); } // neue Karte: die alte Stimme sofort still
    if (!l.length) return;
    // wie bei Onkel Lars' Karten: kurz nach dem Klingeln
    warte = setTimeout(() => { if (modal.hidden || !l[0].el.isConnected || Spiel.g || !window.S?.ton) return; spiel(l, { el: l[0].el, root: blatt, modal: 1, spiel: null, wo: 'karte' }); }, 450);
  }
  if (blatt && da) new MutationObserver(karte).observe(blatt, { childList: true });
  if (modal) new MutationObserver(() => { if (modal.hidden) { clearTimeout(warte); if (akt?.o.modal) still(); } }).observe(modal, { attributes: true, attributeFilter: ['hidden'] });
  // Bei Leerlauf (kein Spiel, nichts offen) schon mal den nächsten Satz holen, der gleich kommt: wer sich meldet, Mamas Babyzimmer-Wunsch
  setInterval(() => { try {
    if (!da || Spiel.g || document.hidden || !window.S?.ton || !modal.hidden || navigator.userActivation && !navigator.userActivation.hasBeenActive) return; const l = [];
    if (S.ev?.w && S.ev.t) l.push([S.ev.w, S.ev.t]); const w = typeof Babyzimmer !== 'undefined' && Babyzimmer.wunsch?.(); if (w?.mama) l.push(['mareike', w.mama]);
    for (const [p, t] of l) { const f = finde(p, t); if (f) Stimme.lade(f.d); }
  } catch {} }, 5000);
  return { finde, datei, lies, reihe, still, log, treffer, get an() { return !!akt; }, jetzt: null };
})();
