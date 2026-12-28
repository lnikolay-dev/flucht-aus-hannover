// Einführung für den allerersten Start: Onkel Lars zeigt in Ruhe eins nach dem anderen, direkt in der echten Hausansicht.
// Danach wird gleich das erste Spiel gespielt (Tyson streicheln), kurz gelobt, und dann kommt die PIN-Frage als eigener Schritt.
// Spielstand: S.intro = 1 heißt fertig (wie bisher). S.ef (neu, darf fehlen) = { s: Schritt, plus: erstes Geld, pin: 1 = noch fragen, ruhe: 1 = bis nach dem nächsten Spiel meldet sich niemand }.
const Einf = (() => {
  // Gesprochene Sätze. Exakt gleicher Text wie in LARS_TON = echte Stimme, sonst Gerätestimme. Nur einfache Anführungszeichen, kein Apostroph.
  const SATZ = {
    geb: 'Wann hast du Geburtstag? Dann passen die Aufgaben genau zu dir.',
    ziel: 'Servus, hier ist dein Onkel Lars! Euer Ziel: raus aus Hannover und ab zu mir nach Bayern.',
    auto: 'Das ist dein Auto. Leider ist es noch Schrott: Die Räder fehlen, und der Motor auch.',
    geld: 'Für jedes Spiel bekommst du Geld. Damit kaufst du neue Teile für dein Auto.',
    zeit: 'Ganz wichtig: Du hast alle Zeit der Welt. Kaputtgehen kann hier nichts, und Pausen sind immer gut.',
    mama: 'Und wenn du in echt mal ein Problem hast: Sprich mit Mama oder einem Erwachsenen, dem du vertraust.',
    tyson: 'Das ist Tyson, und er braucht dich. Komm, wir streicheln ihn zusammen!',
    lohn: 'Das hast du toll gemacht! Tyson freut sich, und du hast dein erstes Geld verdient.',
    teil: 'Damit reparierst du jetzt dein Auto. Zuerst braucht es Räder.',
  }, R = () => Anruf.TEXT.raum;
  // z: worauf gezeigt wird. ab: Erklärkarte des Ortes, die danach nicht noch einmal nötig ist.
  const SCHRITT = {
    ziel: { t: () => SATZ.ziel, z: () => rand(welt(-2.08, 0, 10.2, -.52, 2.25, 10.25), 6) },
    auto: { t: () => !neu ? SATZ.auto : fahrbereit(S) ? 'Aus der Schrottkiste ist ein richtiges Auto geworden. Jetzt kommt ihr zu mir nach Weyarn!' : schrottAnz(S) ? R().werk : SATZ.auto, z: () => auto(), ab: 'werk' },
    geld: { t: () => SATZ.geld, z: () => el('#geld') },
    haus: { t: () => R().haus, z: () => welt(-4.35, 0, 1.8, 4.35, 7.3, 1.8), ab: 'haus', dazu: () => `<p class="ef-dazu">Dein Zimmer ist oben ${S.wer === 'johanna' ? 'links' : 'rechts'}.</p>` },
    tel: { t: () => R().tel, z: () => el('#d-tel'), ab: 'tel' },
    zeit: { t: () => SATZ.zeit },
    mama: { t: () => SATZ.mama },
    tyson: { t: () => neu ? R().tyson : SATZ.tyson, z: () => welt(.35, 0, 5.3, 2.0, 1.6, 5.5), ab: 'tyson', knopf: () => neu ? 'Fertig' : 'Tyson streicheln' },
    lohn: { t: () => SATZ.lohn, z: () => el('#geld'), dazu: () => S.ef?.plus ? `<p class="ef-geld">${MUENZE}<b>+${eur(S.ef.plus)}</b></p>` : '' },
    teil: { t: () => SATZ.teil, z: () => auto(), knopf: () => 'Alles klar', dazu: () => { const t = TEILE[0], f = t.preis - S.geld; return `<div class="ef-teil"><img alt="" src="${teilbild(t.id)}"><p><b>${t.name}: ${eur(t.preis)}</b>${f > 0 ? `Dir fehlen noch ${eur(f)}. ${f <= 10 ? 'Eine Runde noch, dann reicht es.' : 'Ein paar Runden noch, dann reicht es.'} Tipp dafür unten auf „Spielen“.` : 'Dein Geld reicht schon!'}</p></div>`; } },
  };
  const ERST = ['ziel', 'auto', 'geld', 'haus', 'tel', 'zeit', 'mama', 'tyson', 'lohn', 'teil'], NOCHMAL = ERST.slice(0, 8);
  let da = null, k = '', neu = false, bereit = false, spielt = false, nr = 0, uhr = 0, wacht = 0, tk = 0;
  const liste = () => neu ? NOCHMAL : ERST, ef = () => S.ef ||= {}, ruhig = () => !!da || an && (!S.intro || !!S.ef?.ruhe);

  // ---------- Wo ist die Sache auf dem Bildschirm? ----------
  const rand = (r, p) => r && { l: r.l - p, o: r.o - p, r: r.r + p, u: r.u + p }, plus = (a, b) => a && b ? { l: Math.min(a.l, b.l), o: Math.min(a.o, b.o), r: Math.max(a.r, b.r), u: Math.max(a.u, b.u) } : a || b;
  const el = (q, p = 7) => { const e = document.querySelector(q), r = e?.getBoundingClientRect(); return r?.width ? rand({ l: r.left, o: r.top, r: r.right, u: r.bottom }, p) : null; };
  const welt = (x0, y0, z0, x1, y1, z1) => { const l = []; for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) l.push(Haus.punkt(x, y, z)); return l[0] && { l: Math.min(...l.map(p => p[0])), r: Math.max(...l.map(p => p[0])), o: Math.min(...l.map(p => p[1])), u: Math.max(...l.map(p => p[1])) }; };
  const auto = () => plus(welt(1.35, 0, 3, 4.75, 1.7, 4.8), el('#pin-werk', 1));
  function wo() { const r = SCHRITT[k].z?.(); if (!r) return null; const p = { l: Math.max(5, r.l), o: Math.max(5, r.o), r: Math.min(innerWidth - 5, r.r), u: Math.min(innerHeight - 5, r.u) }; return p.r - p.l > 20 && p.u - p.o > 20 ? p : null; }

  // ---------- Stimme ----------
  const sprich = t => { clearTimeout(tk); Stimme.still?.(); const d = typeof LARS_TON !== 'undefined' && LARS_TON[t]; if (S.ton && (d || S.vor !== 0)) tk = setTimeout(() => { if (!Spiel.g) Stimme.sag(t, null, false, d || undefined); }, 260); };
  const schweig = () => { clearTimeout(tk); Stimme.still?.(); };

  // ---------- Oberfläche: ein dunkler Schleier mit Ausschnitt und eine Sprechkarte ----------
  const LAUT = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>';
  const punkte0 = (i, n) => `<div class="ef-punkte" role="img" aria-label="Schritt ${i + 1} von ${n}">${Array.from({ length: n }, (_, j) => `<i class="${j === i ? 'an' : j < i ? 'da' : ''}"></i>`).join('')}</div>`;
  function bau() {
    da = document.createElement('div'); da.id = 'einf'; da.innerHTML = `<div class="ef-dunkel"><i></i></div><div class="ef-dunkel"><i></i></div><section class="ef-karte" role="dialog" aria-modal="true" aria-labelledby="ef-text" tabindex="-1"><div class="ef-kopf">${Fig.bild('lars')}<b>Onkel Lars</b><button class="ef-laut" data-e="laut" aria-label="Noch mal hören">${LAUT}<span>Noch mal hören</span></button></div><div class="ef-mitte"><p id="ef-text" aria-live="polite"></p><div id="ef-dazu"></div></div><div class="ef-fuss"><div id="ef-pkt"></div><button class="ef-weg" data-e="weg"></button></div><div class="ef-knoepfe"><button class="knopf hell" data-e="zurueck">Zurück</button><button class="knopf gelb" data-e="weiter">Weiter</button></div></section>`;
    document.body.append(da); document.getElementById('app').inert = true; da.addEventListener('click', klick); document.addEventListener('keydown', taste, true); addEventListener('resize', neuMessen); wacht = setInterval(pruefeOrt, 250);
  }
  function ab() { clearTimeout(uhr); clearInterval(wacht); document.removeEventListener('keydown', taste, true); removeEventListener('resize', neuMessen); const d = da; da = null; nr++; document.body.classList.remove('ef-tyson'); document.getElementById('app').inert = false; if (d) { d.classList.add('fort'); setTimeout(() => d.remove(), 220); } }
  const q = s => da.querySelector(s), gleich = (a, b) => a && b ? Math.max(Math.abs(a.l - b.l), Math.abs(a.o - b.o), Math.abs(a.r - b.r), Math.abs(a.u - b.u)) < 1.5 : a === b;
  // Erst zeigen, wenn die Kamera ruhig steht (höchstens gut eine Sekunde warten, beim ersten Mal etwas länger, falls die Kamera noch aus einem Zimmer zurückfährt): So rutscht der Ausschnitt nie hinterher.
  const steht = (n, f, max = 1100) => { let v, i = 0; const t0 = Date.now(); (function mal() { if (n !== nr || !da) return; const r = wo(); if (i++ && gleich(r, v) || Date.now() - t0 > max) return f(r); v = r; setTimeout(mal, 110); })(); };
  // Platz für die Karte: nie über der gezeigten Sache. Hochkant unten oder oben, quer auch daneben.
  let ort = null;
  function setzKarte(r) {
    const c = q('.ef-karte'), W = innerWidth, H = innerHeight, s = getComputedStyle(da), n = x => parseFloat(s.getPropertyValue(x)) || 0, m = H < 621 ? 6 : 12, st = parseFloat(s.paddingTop) || 0, sb = parseFloat(s.paddingBottom) || 0, sl = parseFloat(s.paddingLeft) || 0, sr = parseFloat(s.paddingRight) || 0;
    const w = c.offsetWidth, h = c.offsetHeight, mx = (W - w) / 2, my = Math.max(st + m, (H - h) / 2), un = H - h - sb - m, ob = st + m, li = sl + m, re = W - w - sr - m, quer = W > H;
    const P = quer ? [[re, my], [li, my], [re, un], [li, un], [re, ob], [li, ob], [mx, un], [mx, ob]] : [[mx, un], [mx, ob]];
    const deckt = ([x, y]) => r ? Math.max(0, Math.min(x + w + 8, r.r) - Math.max(x - 8, r.l)) * Math.max(0, Math.min(y + h + 8, r.u) - Math.max(y - 8, r.o)) : 0;
    const b = !r ? (quer ? [mx, my] : ort && ort.y < H / 4 ? P[1] : P[0]) /* nichts zu zeigen: hochkant bleibt die Karte, wo sie ist */ : P.find(p => !deckt(p)) || [...P].sort((a, b) => deckt(a) - deckt(b))[0];
    ort = { x: Math.round(b[0]), y: Math.round(b[1]), w, h }; c.style.left = ort.x + 'px'; c.style.top = ort.y + 'px';
  }
  // Ist die Sache größer als der freie Platz (das ganze Haus), endet der Ausschnitt an der Karte.
  function frei(r) { if (!r || !ort) return r; const o = ort, x = Math.min(r.r, o.x + o.w) - Math.max(r.l, o.x), y = Math.min(r.u, o.y + o.h) - Math.max(r.o, o.y); if (x <= -8 || y <= -8) return r; const s = { ...r }; if (y < x) { if (o.y > (r.o + r.u) / 2) s.u = o.y - 9; else s.o = o.y + o.h + 9; } else if (o.x > (r.l + r.r) / 2) s.r = o.x - 9; else s.l = o.x + o.w + 9; return s; }
  let licht = 0, rJetzt = null;
  function setzLoch(r, e = da.querySelectorAll('.ef-dunkel')[licht]) { const i = e.firstElementChild, a = frei(r); e.classList.toggle('ohne', !a); if (a) { i.style.left = a.l + 'px'; i.style.top = a.o + 'px'; i.style.width = a.r - a.l + 'px'; i.style.height = a.u - a.o + 'px'; } }
  function leuchte(r) { rJetzt = r; const l = da.querySelectorAll('.ef-dunkel'); licht = 1 - licht; setzLoch(r, l[licht]); l[licht].classList.add('an'); l[1 - licht].classList.remove('an'); }
  function pruefeOrt() { if (!da || !q('.ef-karte.an')) return; const r = wo(); if (!gleich(r, rJetzt)) { if (r && ort && Math.min(ort.x + ort.w, r.r) > Math.max(ort.x, r.l) && Math.min(ort.y + ort.h, r.u) > Math.max(ort.y, r.o) || !rJetzt) setzKarte(r); rJetzt = r; setzLoch(r); } }
  function neuMessen() { if (!da) return; clearTimeout(uhrM); uhrM = setTimeout(() => { if (da) steht(nr, r => { setzKarte(r); rJetzt = r; setzLoch(r); }); }, 160); } let uhrM = 0;

  // ---------- Ablauf ----------
  function zeig(s) {
    k = s; document.body.classList.toggle('ef-tyson', s === 'tyson'); const n = ++nr, l = liste(), i = l.indexOf(s), X = SCHRITT[s], erstes = !da; if (!neu) { ef().s = s; speichern(); }
    if (erstes) { ort = null; bau(); void da.offsetWidth; leuchte(null); } const c = q('.ef-karte'); c.classList.remove('an'); bereit = false; clearTimeout(uhr); schweig();
    setTimeout(() => {
      if (n !== nr || !da) return; const t = X.t(), b = document.createElement('div'); b.innerHTML = Fig.bild('lars'); if (b.firstChild.dataset.foto !== q('.ef-kopf img').dataset.foto) q('.ef-kopf img').replaceWith(b.firstChild); q('#ef-text').textContent = t; q('#ef-dazu').innerHTML = X.dazu?.() || ''; q('#ef-pkt').innerHTML = punkte0(neu ? i : i + 1, l.length + (neu ? 0 : 1));
      const w = q('[data-e=weiter]'), z = q('[data-e=zurueck]'), weg = q('.ef-weg'); w.textContent = X.knopf?.() || 'Weiter'; w.setAttribute('aria-disabled', 'true'); z.classList.toggle('leer', neu && !i || s === 'lohn'); weg.textContent = neu ? 'Schließen' : 'Überspringen'; weg.classList.toggle('leer', s === 'lohn' || s === 'teil'); q('.ef-laut').classList.toggle('leer', !S.ton);
      steht(n, r => { setzKarte(r); leuchte(r); c.classList.add('an'); if (!da.contains(document.activeElement) || erstes || document.activeElement.classList.contains('leer')) c.focus({ preventScroll: true }); if (!neu && X.ab) { (S.erst ||= {})[X.ab] = 1; speichern(); } sprich(t); uhr = setTimeout(() => { if (n === nr && da) { bereit = true; q('[data-e=weiter]').removeAttribute('aria-disabled'); } }, 900); }, erstes ? 2600 : undefined);
    }, erstes || still ? 0 : 150);
  }
  const TUE = {
    weiter() { if (!bereit) return; bereit = false; const l = liste(), i = l.indexOf(k); Snd.klick?.(); if (k === 'tyson' && !neu) return spiel(); if (i + 1 >= l.length) return neu ? schluss() : fertig0(); zeig(l[i + 1]); },
    zurueck() { const l = liste(), i = l.indexOf(k); if (k === 'lohn' || neu && !i) return; Snd.klick?.(); if (!i) { schweig(); ab(); return frageAlter(); } zeig(l[i - 1]); },
    laut() { sprich(SCHRITT[k].t()); },
    weg() { if (neu) return schluss(); if (k === 'lohn' || k === 'teil') return; schweig(); ab(); ende(); toast('Alles klar! Willst du die Erklärung später sehen? Tipp oben auf deinen Namen.', 6000); },
  };
  function klick(e) { const b = e.target.closest('[data-e]'); if (b) return TUE[b.dataset.e](); /* Kinder tippen gern auf das, was leuchtet: dann winkt der Weiter-Knopf. Bei Tyson geht es direkt los. */ if (e.target.closest('.ef-karte')) return; const r = rJetzt, drin = r && e.clientX > r.l && e.clientX < r.r && e.clientY > r.o && e.clientY < r.u; if (drin && k === 'tyson' && !neu) return TUE.weiter(); const w = q('[data-e=weiter]'); if (bereit && !still) { w.classList.remove('wink'); void w.offsetWidth; w.classList.add('wink'); } }
  function taste(e) {
    if (!da || e.metaKey || e.ctrlKey || e.altKey) return; const a = document.activeElement, auf = a?.matches?.('#einf button') ? a : null;
    if (e.key === 'ArrowRight' || (e.key === 'Enter' || e.key === ' ') && !auf) { e.preventDefault(); if (!e.repeat) TUE.weiter(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); if (!e.repeat) TUE.zurueck(); } else if (e.key === 'Escape' && neu) { e.preventDefault(); e.stopPropagation(); TUE.weg(); }
    else if (e.key === 'Tab') { const l = [...da.querySelectorAll('button')].filter(b => !b.classList.contains('leer')), i = l.indexOf(a); e.preventDefault(); l[(i + (e.shiftKey ? i < 0 ? 0 : -1 : 1) + l.length) % l.length].focus(); }
  }
  // Das erste gemeinsame Spiel. Ohne Uhr: Gerade eben hieß es „Du hast alle Zeit der Welt“.
  function spiel() { schweig(); ab(); spielt = true; Spiel.start('streicheln', () => { Spiel.g.dauer = 0; document.getElementById('guhr').hidden = true; }); }
  function ende() { S.intro = 1; S.ef = { ruhe: 1, pin: 1 }; (S.erst ||= {}).haus = 1; /* Heute kein Tagesgruß mehr, außer am Geburtstag; auch sonst erst einmal Ruhe */ if (!Klasse.geburtstag()) S.tag = Tag.heute(); (S.tg ||= {}).t = Date.now(); S.seit = 0; neu = false; speichern(); zeige(); Tag.plane(); }
  function fertig0() { schweig(); ab(); ende(); setTimeout(pruefe, 900); }
  function schluss() { schweig(); ab(); neu = false; zeige(); }

  return {
    SATZ, ruhig, get aktiv() { return !!da; }, get schritt() { return k; }, get bereit() { return bereit; },
    // Erster Start oder weiter, wo man aufgehört hat
    start() { neu = false; zu(); zeige(); const s = S.ef?.s; zeig(ERST.includes(s) && (s !== 'lohn' && s !== 'teil' || S.n.streicheln) ? s : 'ziel'); },
    // Aus den Einstellungen: noch einmal ansehen. Speichert nichts.
    nochmal() { zu(); if (Haus.raum) TUN.raus(); neu = true; zeig('ziel'); },
    // Geburtstag als erster Schritt
    gebKopf: () => `<div class="ef-geb"><h2>Hallo ${S.name}!</h2><div class="sagt">${Fig.bild('lars')}<p>${SATZ.geb}</p></div></div>`, gebPunkte: () => punkte0(0, ERST.length + 1), gebSprich: () => sprich(SATZ.geb),
    // Ist gerade das Spiel aus der Einführung dran? Dann meldet sich danach niemand, und statt der Sterne-Karte geht es hier weiter.
    imSpiel: () => spielt && !S.intro, lohn(geld) { spielt = false; ef().plus = geld; ef().s = 'lohn'; speichern(); World.mount($('szene')); zeige(); zeig('lohn'); },
    // Spiel abgebrochen: zurück zu demselben Schritt
    abbruch() { if (!spielt) return false; spielt = false; zeig('tyson'); return true; },
    gespielt() { if (S.ef?.ruhe) S.ef.ruhe = 0; },
    // PIN-Frage: erst nach der Einführung und einem ersten Spiel
    pinWarten: () => !!S.ef?.pin && !spieleZahl(),
    pin() { if (!S.intro || !S.ef?.pin || !spieleZahl()) return false; S.ef.pin = 0; speichern(); return !!(typeof Login !== 'undefined' && Login.pinFrage?.(() => {})); },
  };
})();
