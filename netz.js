// Online-Speicher: Der Spielstand hängt am Konto, die Rangliste teilen sich beide Spielerinnen.
// Ohne Verbindung läuft alles auf dem Gerät weiter.
const Netz = (() => {
  let db = null, uid = null, rangDoc = {}, gelesen = false, uhr = 0, laeuft = false, offen = false, zuletzt = '';
  const N = { an: false, darf: true, chef: false, konto: {}, rang: {}, post: [], gelesen: {}, los, merk, frisch, schluss, sende, lies: gelesenMelden };
  // Nachrichten der Schwestern: im privaten Speicher des Kontos, eine Nachricht je Dokument
  const PP = () => `data/users/${uid}/lists/post`;
  const zahl = (x, a, b) => klemm(Number(x) || 0, a, b), sauber = e => ({ p: zahl(e.p, 0, 100), teile: zahl(e.teile, 0, TEILE.length), km: zahl(e.km, 0, 100), st: Math.floor(zahl(e.st, 0, 1e6)), ty: zahl(e.ty, 0, 100), t: zahl(e.t, 0, 9e15), pro: !!e.pro });
  const pfad = w => `data/users/${uid}/${w}`;
  const lies = async w => { const s = await db.doc(pfad(w)).get(); if (!s.exists) { if (s.metadata.fromCache) throw { code: 'unavailable' }; return null; } try { return JSON.parse(s.data().s); } catch { return null; } };
  async function los() {
    if (!window.claude || !claude.use) return; let user; try { [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); N.chef = (await user?.isOwner()) ?? false; uid = await user?.id(); } catch {} if (!db || !uid) { db = null; return vomNetz(); }
    for (let i = 0; i < 4 && !gelesen; i++) try { for (const w of ['johanna', 'paulina']) { const s = await lies(w); if (s) N.konto[w] = s; } gelesen = true; } catch (e) { if (e?.code === 'invalid_argument') break; await new Promise(r => setTimeout(r, 1500 + Math.random() * 1500 * (i + 1))); }
    if (!gelesen) return vomNetz(); N.an = true; vomNetz();
    db.collection(PP()).onSnapshot(q => { if (q.metadata?.fromCache && !q.docs.length) return; const ge = {}, l = []; for (const d of q.docs) { const x = d.data() || {}; if (x.von !== 'johanna' && x.von !== 'paulina') continue; if (d.id.startsWith('_gelesen-')) { ge[x.von] = Number(x.t) || 0; continue; } if (x.txt) l.push({ id: d.id, von: x.von, txt: String(x.txt).slice(0, 200), t: Number(x.t) || 0, unterwegs: !!d.metadata?.hasPendingWrites }); } N.gelesen = ge; N.post = l.sort((a, b) => a.t - b.t); window.postNeu?.(); }, () => {});
    db.collection('rang').onSnapshot(q => { const neu = {}; for (const d of q.docs) { const x = d.data() || {}; if (d.id === uid) rangDoc = { ...x }; for (const w of ['johanna', 'paulina']) if (x[w] && typeof x[w] === 'object') { const e = sauber(x[w]), a = neu[w]; if (!a || a.pro && !e.pro || a.pro === e.pro && e.t > a.t) neu[w] = e; } } N.rang = neu; rangNeu(); }, () => {});
  }
  // Höchstens alle paar Sekunden schreiben, nie zwei Mal gleichzeitig
  function merk() { offen = true; if (!N.an || !N.darf) return; clearTimeout(uhr); uhr = setTimeout(schreib, 2500); }
  function schluss() { if (offen && N.an && N.darf) { clearTimeout(uhr); schreib(); } }
  async function schreib() {
    if (laeuft || !offen || !N.an || !N.darf) return; laeuft = true; offen = false; const w = S.wer, s = JSON.stringify(S);
    try { if (s !== zuletzt) { await db.doc(pfad(w)).set({ s, t: S.t || 0 }); zuletzt = s; const e = { p: Math.round(punkte(S) * 10) / 10, teile: schrottAnz(S), km: Math.round(S.auto.km), st: S.st, ty: Math.round(tysonP(S)), t: S.t || 0, pro: N.chef }; rangDoc = { ...rangDoc, [w]: e }; await db.doc('rang/' + uid).set(rangDoc); } }
    catch (e) { if (e?.code === 'invalid_argument') { N.darf = false; zeige(); } else offen = true; } laeuft = false; if (offen && N.darf) { clearTimeout(uhr); uhr = setTimeout(schreib, 6000); }
  }
  // Nach einer Pause nachsehen, ob auf einem anderen Gerät weitergespielt wurde
  async function frisch() { if (!N.an || laeuft) return; try { const s = await lies(S.wer); if (s) { N.konto[S.wer] = s; vomNetz(); } } catch {} }
  // Lesebestätigung: höchstens alle paar Sekunden schreiben
  let zuletztGelesen = 0; async function gelesenMelden() { if (!N.an) return; const t = Date.now(); if (t - zuletztGelesen < 4000) return; zuletztGelesen = t; try { await db.doc(PP() + '/_gelesen-' + S.wer).set({ von: S.wer, t }); } catch {} }
  async function sende(txt) {
    if (!N.an) return false; const t = Date.now(), id = t + '-' + Math.random().toString(36).slice(2, 7);
    try { await db.doc(PP() + '/' + id).set({ von: S.wer, txt: String(txt).slice(0, 200), t }); for (const a of N.post.slice(0, Math.max(0, N.post.length - 80))) db.doc(PP() + '/' + a.id).delete().catch(() => {}); return true; } catch { return false; }
  }
  return N;
})();
// ==== Schatztruhe und gemeinsame Missionen (Herz-Ecke 05.2 und 05.3): nur ergänzt, gleiches Muster wie der Kanal post ====
// Eigene Kanäle im privaten Speicher des Kontos, eine Nachricht je Dokument. Hier wird nie etwas gelöscht oder gekürzt.
(() => {
  const N = Netz, WER = ['johanna', 'paulina', 'mareike', 'papa', 'dagmar', 'ulrich', 'lars', 'fanny'], ALIAS = { mama: 'mareike', oma: 'dagmar', opa: 'ulrich', onkel: 'lars', 'onkel lars': 'lars', tante: 'fanny', 'tante fanny': 'fanny' };
  const wer = w => { w = String(w || '').toLowerCase().trim(); w = ALIAS[w] || w; return WER.includes(w) ? w : ''; };
  const TP = () => `data/users/${uid}/lists/truhe`, MP = () => `data/users/${uid}/lists/mission`;
  let db = null, uid = null, lauf = null;
  N.truhe = []; N.mission = [];
  async function start() {
    if (!N.an || !window.claude || !claude.use) return false;
    try { const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]); db = d; uid = await u?.id(); } catch {}
    if (!db || !uid) { db = null; return false; }
    db.collection(TP()).onSnapshot(q => {
      if (q.metadata?.fromCache && !q.docs.length) return; const l = [];
      for (const d of q.docs) { const x = d.data() || {}, von = wer(x.von), an = x.an === 'beide' ? 'beide' : wer(x.an); if (!von || !an || !x.txt) continue; l.push({ id: d.id, von, an, txt: String(x.txt).slice(0, 200), t: Number(x.t) || 0, unterwegs: !!d.metadata?.hasPendingWrites }); }
      N.truhe = l.sort((a, b) => a.t - b.t); window.truheNeu?.();
    }, () => {});
    db.collection(MP()).onSnapshot(q => {
      if (q.metadata?.fromCache && !q.docs.length) return; const l = [];
      for (const d of q.docs) { const x = d.data() || {}; if (x.von !== 'johanna' && x.von !== 'paulina') continue; if (!/^[a-z]\d{1,2}$/.test(String(x.mid))) continue; l.push({ id: d.id, von: x.von, mid: String(x.mid), txt: String(x.txt || '').slice(0, 160), art: x.art === 'fertig' ? 'fertig' : 'an', tag: Number(x.tag) || 0, t: Number(x.t) || 0 }); }
      N.mission = l.sort((a, b) => a.t - b.t); window.missionNeu?.();
    }, () => {});
    return true;
  }
  const an = () => lauf ||= start().then(ok => { if (!ok) lauf = null; return ok; });
  // Nach dem normalen Anmelden die beiden Kanäle mit abonnieren. Zur Sicherheit auch später noch einmal nachsehen.
  const alt = N.los; N.los = async (...a) => { const r = await alt(...a); an(); return r; };
  setInterval(() => { if (N.an && !db) an(); }, 5000);
  N.truheAn = an;
  // Liebe Nachricht in die Truhe legen. an: 'johanna' | 'paulina' | 'beide'. von: auch 'lars', 'mama', 'papa', 'oma', 'opa', 'fanny'.
  N.truheSende = async (txt, an_, von = window.S?.wer, id) => {
    if (!N.an) return false; if (!db) await an(); if (!db) return false;
    von = wer(von); an_ = an_ === 'beide' ? 'beide' : wer(an_); txt = String(txt || '').trim().slice(0, 200); if (!von || !an_ || !txt) return false;
    const t = Date.now(); id = String(id || t + '-' + Math.random().toString(36).slice(2, 7)).replace(/[^0-9a-zA-Z_-]/g, '').slice(0, 40);
    try { await db.doc(TP() + '/' + id).set({ von, an: an_, txt, t }); return id; } catch { return false; }
  };
  // Gemeinsame Mission: der Schwester zeigen, dass man mitmacht oder dass sie geschafft ist
  N.missionSende = async (mid, txt, art, tag) => {
    if (!N.an) return false; if (!db) await an(); if (!db) return false; const t = Date.now(), von = window.S?.wer;
    if (von !== 'johanna' && von !== 'paulina') return false;
    try { await db.doc(MP() + '/' + t + '-' + von).set({ von, mid: String(mid), txt: String(txt || '').slice(0, 160), art: art === 'fertig' ? 'fertig' : 'an', tag: Number(tag) || 0, t }); return true; } catch { return false; }
  };
})();
