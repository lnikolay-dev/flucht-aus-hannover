// Persönliche Ecke: Spiele für Mut, Gefühle und Stärken. Keine Punkte, kein Geld, kein Vergleich, keine Strafe.
// Jedes Herz-Spiel meldet sich mit Herz.neu({...}) an und mit Spiel.neu(id, {...}) beim Motor.
// Daten je Spielerin liegen in S.herz[<id>] (S gehört immer der Spielerin, die gerade spielt).
const HERZ = [];
const Herz = {
  // def: { id, name, kurz, fuer: 'johanna'|'paulina'|'beide', feld: 'mut'|'gefuehl'|'staerke'|'kueche'|'gemeinsam', bild: () => dataURL|string, dom?: true }
  // dom: true heißt, das Spiel ist kein 3D-Spiel, sondern öffnet sich selbst über def.oeffne()
  neu(def) { if (!HERZ.some(h => h.id === def.id)) HERZ.push(def); },
  daten(id) { S.herz ||= {}; return S.herz[id] ||= {}; },
  // Was Begleiter und Garten wachsen lässt: jede freiwillige Übung wird eine Erinnerung
  erinnere(id, text) { const d = Herz.daten('_'); (d.erinnerungen ||= []).push({ id, text: String(text || '').slice(0, 160), t: Date.now() }); if (d.erinnerungen.length > 300) d.erinnerungen.shift(); d.n = (d.n || 0) + 1; speichern(); },
  anzahl: () => Herz.daten('_').n || 0,
  // Freie Texte der Kinder (Antworten, Gefühle, Erzähltes) nur auf diesem Gerät, nie im Spielstand: der wird online gesichert und auf beiden Handys geladen
  privat: {
    lies(k, leer = null) { try { const v = JSON.parse(localStorage.getItem(`${SPK}priv-${S.wer}-${k}`)); return v ?? leer; } catch { return leer; } },
    schreib(k, v) { try { localStorage.setItem(`${SPK}priv-${S.wer}-${k}`, JSON.stringify(v)); } catch {} },
  },
  // Reihenfolge für die eigene Ecke: Eigenes zuerst, Rest darunter. Nie als Schwäche benennen.
  fuer(wer = S.wer) { const eigen = HERZ.filter(h => h.fuer === wer || h.fuer === 'beide'), rest = HERZ.filter(h => !eigen.includes(h)); return { eigen, rest }; },
  oeffne(id) { const h = HERZ.find(x => x.id === id); if (!h) return; if (h.dom) { zu(); return h.oeffne(); } zu(); Spiel.start(id); },
  // Nach einem Herz-Spiel: liebe Rückmeldung vom Begleiter, keine Sterne und kein Geld
  danach(id, text) {
    const h = HERZ.find(x => x.id === id); Herz.erinnere(id, text || h?.name); World.mount($('szene')); zeige();
    const b = typeof Begleiter !== 'undefined' ? Begleiter : null, wer = b ? b.bildHtml(S.wer) : Fig.bild(S.wer), name = b ? b.name(S.wer) : S.name;
    const lob = b?.lob?.() || eins(['Schön, dass du dir Zeit dafür genommen hast.', 'Ich mag, wie du das gemacht hast.', 'Das war mutig von dir.', 'Danke, dass du das mit mir geteilt hast.', 'Du bist gut, so wie du bist.', 'Ich bin gern bei dir.', 'Ich hab dich lieb, einfach so.', 'Du bist liebenswert, auch an schweren Tagen.']);
    /* Tyson spricht im Gesprächs-Stil (Begleiter.gespraech): Gesicht mit Freude-Pose und Sprechblasen */
    const rede = b?.gespraech ? b.gespraech({ gross: 1, zeilen: [{ t: esc(text || lob), p: 'jubel' }, text ? { t: esc(lob), p: 'jubel', klein: 1 } : null] }) : `<div class="sagt gross">${wer}<p>„${esc(text || lob)}"${text ? `<small>${esc(lob)}</small>` : ''}</p></div>`;
    blatt(`${rede}<button class="knopf gruen breit" data-a="zu">Weiter</button><p class="leise mitte">${esc(name)} sammelt das als schöne Erinnerung.</p>`);
    /* Neuigkeiten vom Begleiter erst nach dem Schließen der Karte, sonst verdecken sie den Text */
    $('blatt').querySelector('[data-a="zu"]')?.addEventListener('click', () => setTimeout(() => b?.nachUebung?.(id), 350), { once: true });
  },
};
