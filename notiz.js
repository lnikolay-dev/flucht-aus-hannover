// Fehlerliste für Onkel Lars: kurze Notizen NUR auf diesem Gerät. Nichts davon wird gesendet oder online gesichert
// (der Schlüssel fängt absichtlich nicht mit SPK an, siehe login.js). Höchstens 30 Einträge: Zeit, Spiel, Fehlertext, keine Namen.
// Wird als Erstes geladen, damit auch Fehler beim Laden der anderen Dateien auffallen. Das Spiel läuft auch ohne diese Datei.
const Notiz = (() => {
  const NK = 'flucht-fehler-v1', OK = 'flucht-offen-v1', MAX = 30;
  const holen = () => { try { const l = JSON.parse(localStorage.getItem(NK)); return Array.isArray(l) ? l.filter(e => e && typeof e.x === 'string') : []; } catch { return []; } };
  const legen = l => { try { localStorage.setItem(NK, JSON.stringify(l.slice(-MAX))); } catch {} };
  const spiel = () => { try { return Spiel.g?.id || ''; } catch { return ''; } };
  const sauber = t => String(t || '').replace(/https?:\/\/[^\s)]*\//g, '').replace(/\?[\w=.&-]+/g, '').replace(/johanna|paulina/gi, 'Kind').replace(/\s+/g, ' ').slice(0, 220);
  const zahl = {}; // gleicher Fehler in jedem Bild: nur ein Eintrag mit Anzahl, und nur selten schreiben
  function neu(text, sp = spiel()) {
    const x = sauber(text); if (!x) return; const k = sp + '|' + x, z = zahl[k] ||= { n: 0, t: Date.now() }; z.n++; if (z.n > 1 && !/^(10|100|1000|10000)$/.test(z.n)) return;
    const l = holen(), alt = l.find(e => e.t === z.t && e.x === x && e.s === sp); if (alt) alt.n = z.n; else l.push({ t: z.t, s: sp, x, n: z.n }); legen(l);
  }
  const fehler = (e, wo = '') => { console.error(e); neu((wo ? wo + ': ' : '') + (e?.message || e) + ' ' + (String(e?.stack || '').match(/[\w-]+\.js[^\s)]*:\d+:\d+/)?.[0] || '')); };
  addEventListener('error', e => { const q = e.target; if (q && q !== window && q.tagName) { if (q.tagName === 'SCRIPT') neu('Datei lädt nicht: ' + (q.src || '')); return; } if (e.message) neu(`${e.message} ${e.filename || ''}:${e.lineno || 0}:${e.colno || 0}`); }, true);
  addEventListener('unhandledrejection', e => { const r = e.reason; if (/^(AbortError|NotAllowedError)$/.test(r?.name)) return; neu('Versprechen: ' + (r?.message || r) + ' ' + (String(r?.stack || '').match(/[\w-]+\.js[^\s)]*:\d+/)?.[0] || '')); });
  // Unerwartetes Neuladen: Solange das Spiel zu sehen ist, steht hier eine Marke. Beim normalen Weggehen wird sie gelöscht.
  // Ist sie beim Start noch da, hat das Handy die Seite von sich aus beendet (z. B. zu wenig Speicher).
  const marke = () => { try { document.hidden ? sessionStorage.removeItem(OK) : sessionStorage.setItem(OK, JSON.stringify({ t: Date.now(), s: spiel() })); } catch {} };
  try { const m = JSON.parse(sessionStorage.getItem(OK)); if (m) neu(`Seite wurde unerwartet neu geladen, davor zuletzt aktiv um ${new Date(m.t).toLocaleTimeString('de-DE')}`, m.s || ''); } catch {}
  marke(); setInterval(marke, 4000); document.addEventListener('visibilitychange', marke); addEventListener('pageshow', marke); addEventListener('pagehide', () => { try { sessionStorage.removeItem(OK); } catch {} });
  // Anzeige ganz unten in den Einstellungen, nur wenn etwas drinsteht
  const text = () => holen().map(e => `${new Date(e.t).toLocaleString('de-DE')} | ${e.s || 'Haus'} | ${e.x}${e.n > 1 ? ` (${e.n}-mal)` : ''}`).join('\n');
  const esc_ = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let offen = false;
  const zeile = () => { const n = holen().length; return n ? `<details class="fehlerliste" ${offen ? 'open' : ''}><summary>Für Onkel Lars: Fehlerliste (${n})</summary><pre>${esc_(text())}</pre><button class="knopf hell" data-fl="kopie">Kopieren</button></details>` : ''; };
  document.addEventListener('toggle', e => { if (e.target.classList?.contains('fehlerliste')) offen = e.target.open; }, true);
  document.addEventListener('click', async e => { if (!e.target.closest?.('[data-fl]')) return; try { await navigator.clipboard.writeText(text()); toast('Fehlerliste kopiert.'); } catch { toast('Halte den Finger auf den Text und kopiere ihn.'); } });
  return { neu, fehler, zeile, text };
})();
