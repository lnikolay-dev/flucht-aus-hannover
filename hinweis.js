// Scrollpfeil: Passt eine Fläche nicht ganz ins Fenster, zeigt unten ein gelber Pfeil, dass es nach unten weitergeht.
// Am Ende verschwindet er. Ein Tipp darauf scrollt ein Stück weiter. Neue Flächen bekommen ihn mit data-mehr.
(() => {
  const SEL = '#blatt, #zimmer, .pult, .hp-pult, .hg-karte, .hg-brief, .quiz, .roll, .hj-seiten, [data-mehr]', P = new Map(), STR = 30; let raf = 0;
  const SVG = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 9l6.5 6.5L18.5 9"/></svg>';
  // Wo soll der Pfeil hin? null = kein Pfeil.
  // Der Pfeil liegt nie auf dem Inhalt: Solange es weitergeht, bekommt die Fläche unten einen eigenen leeren Streifen
  // (data-pfeil, ein durchsichtiger unterer Rand außerhalb des Scrollbereichs), und der Pfeil sitzt mitten darin.
  function wo(el) {
    if (!el.isConnected || !el.getClientRects().length) return null;
    const c = getComputedStyle(el); if (c.visibility === 'hidden' || !/auto|scroll/.test(c.overflowY)) return null;
    const st = el.hasAttribute('data-pfeil') ? parseFloat(c.borderBottomWidth) || 0 : 0;
    // Nur echter Inhalt zählt, nicht der leere Innenabstand unten
    if (el.scrollHeight - el.scrollTop - el.clientHeight - st - (parseFloat(c.paddingBottom) || 0) < 6) return null;
    const r = el.getBoundingClientRect(); if (r.bottom > innerHeight + 2 || r.bottom - Math.max(0, r.top) < 110) return null;
    const x = (Math.max(r.left, 0) + Math.min(r.right, innerWidth)) / 2, u = r.bottom - (st || STR);
    // Liegt etwas anderes darüber (z. B. ein Fenster über dem Spiel)? Dann kein Pfeil.
    const o = document.elementsFromPoint(x, Math.min(r.bottom - 4, innerHeight - 4)).find(e => !e.closest('.mehrpfeil'));
    if (o && !el.contains(o) && !o.contains(el)) return null;
    return [x, u];
  }
  function lauf() {
    raf = 0; if (document.hidden) return; const da = new Set(document.querySelectorAll(SEL));
    for (const [el, p] of P) if (!da.has(el)) { p.remove(); P.delete(el); el.removeAttribute('data-pfeil'); }
    for (const el of da) {
      const o = wo(el); let p = P.get(el);
      if (!o) { if (el.hasAttribute('data-pfeil')) el.removeAttribute('data-pfeil'); if (p && !p.hidden) p.hidden = true; continue; }
      if (!el.hasAttribute('data-pfeil')) { el.setAttribute('data-pfeil', ''); plan(); continue; }
      if (!p) { p = document.createElement('button'); p.type = 'button'; p.className = 'mehrpfeil'; p.setAttribute('aria-label', 'Weiter nach unten'); p.innerHTML = SVG; p.addEventListener('click', () => el.scrollBy({ top: Math.max(120, el.clientHeight * .7), behavior: 'smooth' })); document.body.append(p); P.set(el, p); }
      const l = Math.round(o[0]) + 'px', t = Math.round(o[1] + 2) + 'px';
      if (p.style.left !== l) p.style.left = l; if (p.style.top !== t) p.style.top = t; if (p.hidden) p.hidden = false;
    }
  }
  const plan = () => { if (!raf) raf = requestAnimationFrame(lauf); };
  addEventListener('scroll', plan, true); addEventListener('resize', plan); addEventListener('animationend', plan, true); addEventListener('transitionend', plan, true);
  const eigen = n => n.nodeType === 1 && n.classList.contains('mehrpfeil');
  // Eigene Pfeile lösen nichts aus, sonst ruft sich der Beobachter selbst immer wieder auf
  new MutationObserver(l => { if (l.some(m => !eigen(m.target) && !(m.type === 'childList' && [...m.addedNodes, ...m.removedNodes].every(eigen)))) plan(); })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] });
  setInterval(plan, 700);
})();
