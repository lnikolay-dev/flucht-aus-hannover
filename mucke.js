// Hintergrundmusik: läuft leise im Haus, in den Menüs und in den meisten Spielen. Alle Stücke sind eigene, ohne Gesang (Ordner mucke/).
// Grundregel: Musik ist immer das Unwichtigste. Spricht jemand, wird sie leiser. Gibt es andere Musik, einen Anruf oder ein Mikrofon, ist sie ganz aus.
//  - Mucke.pruefe() schaut, was gerade laufen soll, und ändert nur dann etwas, wenn es anders ist. Aufgerufen wird es von Ereignissen
//    (Antippen, Spiel auf/zu, App-Wechsel, Tonmotor läuft wieder), nie in jedem Bild.
//  - Sprache meldet lars.js mit dem Ereignis „sprache“ (true = jemand redet, false = fertig).
const Mucke = (() => {
  // a = Anfang der Schleife, l = Länge (Sekunden). Vor a und nach a + l liegt in der Datei noch ein Stück derselben Schleife.
  // Darum ist die Naht auch dann sauber, wenn ein Browser den Leerlauf der MP3 anders abschneidet.
  const STUECKE = {
    haus: [{ f: 'haus-1', a: 0.25, l: 65.454376 }, { f: 'haus-2', a: 0.25, l: 63.999977 }],
    spiel: [{ f: 'spiel-1', a: 0.25, l: 66.212812 }, { f: 'spiel-2', a: 0.25, l: 63.999977 }, { f: 'spiel-3', a: 0.25, l: 59.999977 }],
    ruhig: [{ f: 'ruhig-1', a: 0.25, l: 66.666009 }, { f: 'ruhig-2', a: 0.25, l: 65.454059 }],
  };
  // Lautstärke: Die Dateien haben alle -18 LUFS, die Sprache kommt mit rund -17 LUFS aus dem Lautsprecher.
  const LAUT = { haus: .25, spiel: .25, ruhig: .2 }, LEISER = .35, JUBEL = .5; // ohne Sprache rund 13 dB darunter, während jemand spricht noch einmal 9 dB
  // Ganz aus: eigene Musik, Videoanruf, Mikrofon, Atem-Übungen (dort zählt der eigene Atem, kein fremder Takt)
  const AUS = new Set(['lied', 'malle', 'harfe', 'lars', 'wl-musik', 'wl-blasen', 'wl-ballon']), ATEM = '.hp-atem,.tg-atem', VIEL = new Set(['lied', 'malle']), LABOR = '#modal:not([hidden]) .wl-blatt'; // offenes Menü vom Wutlabor: ruhiges Stück, wie die Spiele darin
  // Ruhiges Stück: Lernen, Zuhören, Gefühle. Alle Herz-Spiele gehören auch dazu (GAMES[id].herz).
  const RUHIG = new Set(['schule', 'fuettern', 'hilfe', 'sorge']);
  const WECHSEL = 170; // nach so vielen Sekunden kommt das nächste Stück der Gruppe
  let ac = null, frei = false, zu = false, sperre = null, duck = null, akt = null, ziel = '', nr = 0, wt = 0, rt = 0, jt = 0, spricht = false, bereit = false, spielAlt = null, rest = null;
  const nun = { haus: 0, spiel: 0, ruhig: 0 }, stelle = {}, gelaufen = {}, puffer = new Map(), roh = {};

  function gruppe() {
    if (!frei || zu || document.hidden || !window.S?.ton || S.mucke === 0 || ac?.mikro) return '';
    const g = Spiel.g; if (sperre) { if (g === sperre) return ''; sperre = null; } if (!g) return document.querySelector(LABOR) ? 'ruhig' : 'haus'; if (AUS.has(g.id) || document.querySelector(ATEM)) return '';
    return RUHIG.has(g.id) || GAMES[g.id]?.herz ? 'ruhig' : 'spiel';
  }

  // ---------- Laden: höchstens zwei Stücke entpackt im Speicher (je rund 17 MB) ----------
  const hol = s => roh[s.f] ||= fetch(`mucke/${s.f}.mp3`).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(e => { delete roh[s.f]; throw e; });
  // Entpackt wird mit 32 kHz: spart ein Drittel Speicher, bei leiser Musik nicht zu hören
  let kleinAc = null; const klein = () => { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!kleinAc && O) try { kleinAc = new O(2, 1, 32000); } catch {} return kleinAc || ac; };
  function entpackt(s) {
    if (puffer.has(s.f)) return puffer.get(s.f);
    for (const k of [...puffer.keys()]) if (puffer.size > 1 && k !== akt?.s.f) puffer.delete(k);
    const p = hol(s).then(b => new Promise((ok, nein) => { const q = klein().decodeAudioData(b.slice(0), ok, nein); q?.then?.(ok, nein); })); puffer.set(s.f, p); p.catch(() => { if (puffer.get(s.f) === p) puffer.delete(s.f); delete roh[s.f]; }); return p;
  }
  // Das nächste Stück jeder Gruppe schon mal holen (nur die kleine Datei, nicht entpackt), eins nach dem anderen
  async function vorholen() { if (bereit) return; bereit = true; for (const k of ['spiel', 'ruhig']) { await new Promise(r => setTimeout(r, 5000)); try { await hol(STUECKE[k][nun[k]]); } catch {} } }

  // ---------- Abspielen ----------
  function starten(s, k, b) {
    if (!duck) { duck = ac.createGain(); duck.gain.value = spricht ? LEISER : 1; duck.connect(Snd.haupt?.() || ac.destination); }
    // Steht die Tonuhr (Unterbrechung am Handy), klingt das alte Stück noch nicht aus: dann gleich abklemmen, sonst liefen später zwei zusammen
    if (rest && ac.currentTime - rest.t < .2) try { rest.v.disconnect(); } catch {} rest = null;
    const q = ac.createBufferSource(), v = ac.createGain(), t = ac.currentTime + .05, ab = stelle[s.f] || 0; q.buffer = b; q.loop = true; q.loopStart = s.a; q.loopEnd = s.a + s.l;
    v.gain.value = 0; v.gain.setTargetAtTime(LAUT[k], t, .45); q.connect(v).connect(duck); q.start(t, s.a + ab); akt = { s, k, q, v, t0: t - ab, t1: t };
    clearTimeout(wt); if (STUECKE[k].length > 1) wt = setTimeout(weiter, Math.max(20, WECHSEL - (gelaufen[s.f] || 0)) * 1000); vorholen();
  }
  // schnell: sofort still (Mikrofon, App-Wechsel), sonst weich ausblenden
  function anhalten(schnell) {
    clearTimeout(wt); const a = akt; akt = null; if (!a) return; const t = ac.currentTime, lief = Math.max(0, t - a.t1);
    stelle[a.s.f] = Math.max(0, t - a.t0) % a.s.l; gelaufen[a.s.f] = (gelaufen[a.s.f] || 0) + lief; a.q.onended = () => { try { a.v.disconnect(); } catch {} };
    if (schnell) { try { a.q.stop(); } catch {} try { a.v.disconnect(); } catch {} return; }
    rest = { v: a.v, t }; a.v.gain.setTargetAtTime(0, Math.max(t, a.t1), .22); try { a.q.stop(Math.max(t, a.t1) + 1.4); } catch {}
  }
  const naechstes = k => { const l = STUECKE[k]; nun[k] = (nun[k] + 1) % l.length; const s = l[nun[k]]; gelaufen[s.f] = 0; stelle[s.f] = 0; };
  // Lange dasselbe gehört: das nächste Stück der Gruppe laden, erst dann weich wechseln
  function weiter() { const k = akt?.k; if (!k) return; naechstes(k); spielen(k); }
  function spielen(k, versuch = 0) {
    const n = ++nr, s = STUECKE[k][nun[k]]; if (!s) return;
    entpackt(s).then(b => { if (n !== nr || ziel !== k) return; anhalten(); setTimeout(() => { if (n === nr && ziel === k && !akt && ac.state === 'running') starten(s, k, b); else if (n === nr && ziel === k && !akt) ziel = ''; }, 350); },
      () => { // Stück lädt nicht (Funkloch, Datei fehlt): nie das laufende Stück dafür abschalten
        if (n !== nr || ziel !== k) return; const l = STUECKE[k]; naechstes(k);
        if (akt?.k === k && l[nun[k]] === akt.s) { clearTimeout(wt); wt = setTimeout(weiter, 60000); return; } // läuft einfach weiter, neuer Versuch in einer Minute
        if (versuch + 1 < l.length) return spielen(k, versuch + 1); // ein anderes Stück derselben Gruppe
        setTimeout(() => { if (n === nr && ziel === k) { ziel = ''; pruefe(); } }, 20000); // gar nichts da: später noch mal
      });
  }
  function pruefe() {
    knopf(); if (!frei) return; if (window.S?.ton && !document.hidden && !ac) { ac = Snd.ac(); ac?.addEventListener('statechange', () => { if (ac.state === 'running') pruefe(); }); } if (!ac) return;
    const k = gruppe(); if (k === ziel || k && ac.state !== 'running') return; ziel = k; nr++;
    if (!k) { anhalten(document.hidden || zu || !!ac.mikro || !!sperre); if (VIEL.has(Spiel.g?.id)) puffer.clear(); return; } // Lieder brauchen selbst viel Speicher
    // Jedes neue Spiel darf ein anderes Stück haben. Zurück im Haus geht es da weiter, wo die Musik war.
    const lief = gelaufen[STUECKE[k][nun[k]]?.f] || 0; if (Spiel.g && Spiel.g !== spielAlt && lief > 25 || lief > WECHSEL) naechstes(k); spielAlt = Spiel.g;
    if (akt) anhalten(); spielen(k);
  }

  // ---------- Leiser, solange jemand spricht ----------
  function rede(an) {
    clearTimeout(rt); if (an) { if (!spricht) { spricht = true; duck?.gain.setTargetAtTime(LEISER, ac.currentTime, .09); } rt = setTimeout(wache, 2500); return; }
    if (spricht) rt = setTimeout(laut, 650); // kurze Pause zwischen zwei Sätzen: leise bleiben
  }
  const laut = () => { spricht = false; duck?.gain.setTargetAtTime(1, ac.currentTime, .5); };
  // Großer Sieg: Die Musik macht kurz Platz für die Fanfare (rund 6 dB, gut eine Sekunde). Spricht gerade jemand, ist sie schon leiser.
  function platzMachen() { if (!duck) return; clearTimeout(jt); if (!spricht) duck.gain.setTargetAtTime(JUBEL, ac.currentTime, .05); jt = setTimeout(() => { if (!spricht) duck.gain.setTargetAtTime(1, ac.currentTime, .45); }, 1300); }
  // Sicherheitsnetz: Bleibt die Meldung „fertig“ einmal aus (Gerätestimme abgebrochen), wird die Musik trotzdem wieder normal
  function wache() { let da = false; try { da = Stimme.laut() !== null || !!window.speechSynthesis?.speaking; } catch {} if (da) rt = setTimeout(wache, 1000); else laut(); }

  // ---------- Knopf und Einstellung ----------
  const an = () => !!window.S?.ton && S.mucke !== 0;
  function knopf() { const e = document.getElementById('muckeknopf'); if (!e) return; const a = String(an()); if (e.getAttribute('aria-pressed') === a) return; e.setAttribute('aria-pressed', a); e.setAttribute('aria-label', a === 'true' ? 'Musik ausschalten' : 'Musik einschalten'); }
  // x = 1/0 aus den Einstellungen, ohne x: umschalten (kleiner Knopf oben im Haus). Musik an schaltet auch den Ton an, sonst passiert beim Tippen scheinbar nichts.
  function schalten(x) { const a = x === undefined ? !an() : !!+x; S.mucke = a ? 1 : 0; if (a && !S.ton) S.ton = 1; speichern(); zeige(); frei = true; pruefe(); return a; }

  // ---------- Ereignisse ----------
  for (const e of ['click', 'touchend']) addEventListener(e, () => { frei = true; pruefe(); setTimeout(pruefe, 500); }, { passive: true }); // Handys geben den Ton erst beim Antippen frei
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { zu = false; if (window.S?.ton) ac?.resume?.().catch?.(() => {}); } pruefe(); });
  addEventListener('pagehide', () => { zu = true; pruefe(); }); addEventListener('pageshow', () => { zu = false; pruefe(); });
  addEventListener('sprache', e => rede(!!e.detail));
  new MutationObserver(pruefe).observe(document.getElementById('game'), { attributes: true, attributeFilter: ['hidden', 'class'] }); // Spiel auf oder zu
  // Vor dem Mikrofon: sofort still, bis dieses Spiel vorbei ist (studio.js ruft das auf, bevor es nach dem Mikrofon fragt)
  function mikroAn() { if (!ac) return; sperre = Spiel.g || {}; ziel = ''; nr++; anhalten(true); }
  return { pruefe, schalten, mikroAn, platzMachen, an, STUECKE, stand: () => ({ ziel, stueck: akt?.s.f || '', gruppe: akt?.k || '', spricht, duck: duck?.gain.value, v: akt?.v.gain.value, entpackt: [...puffer.keys()], ac: ac?.state, sperre: !!sperre }) };
})();
