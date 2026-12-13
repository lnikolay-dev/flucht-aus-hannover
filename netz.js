// Spielstand: nur auf diesem Gerät (localStorage). Jedes Gerät hat sein eigenes Spiel.
// Neuanfang (Dezember 2026): alle Schlüssel beginnen mit SPK. Alte "flucht-…"-Daten und alte Online-Dokumente bleiben unberührt liegen.
// Online gibt es nur, was zwei Schwestern teilen, die sich mit demselben Familien-Code verbunden haben:
// Zusammen unterwegs (Rangliste), Chat, Schatztruhe und Missionen. Ohne Code wird online nichts gelesen und nichts geschrieben.
const SPK = 'flucht2-';
const Netz = (() => {
  // Familien-Code: WORT-ZAHL, z. B. TIGER-47. Wörter ohne Umlaute, damit man sie leicht tippen kann.
  const WORTE = 'TIGER PANDA KOALA OTTER ZEBRA LAMA PINGUIN DELFIN FUCHS HASE EULE IGEL BIBER ADLER WAL ROBBE MAUS PONY ESEL FROSCH KATZE HUND BIENE HAI LOEWE BAER GIRAFFE KAMEL AFFE SCHAF ENTE GANS RABE SPATZ KROKO NASHORN MOLCH QUALLE HUMMEL KRAKE'.split(' ');
  const codeOk = t => { const m = String(t || '').toUpperCase().replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/ß/g, 'SS').replace(/[^A-Z0-9]/g, '').match(/^([A-Z]+)(\d{2})$/); return m && WORTE.includes(m[1]) && +m[2] >= 10 ? m[1] + '-' + m[2] : ''; };
  const codeNeu = () => WORTE[Math.floor(Math.random() * WORTE.length)] + '-' + (10 + Math.floor(Math.random() * 90));
  // Prüfsumme (cyrb53), läuft ohne crypto.subtle. Aus dem Code werden zwei verschiedene: eine zum Finden, eine für die Kanäle.
  const hash = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
  const merke = (k, v) => { try { v ? localStorage.setItem(SPK + k, v) : localStorage.removeItem(SPK + k); } catch {} }, gemerkt = k => { try { return localStorage.getItem(SPK + k) || ''; } catch { return ''; } };
  // Gerät: zufälliger Name, nur damit zwei Geräte sich beim Schreiben nicht überschreiben
  const standId = () => '/s-' + geraet() + '-' + (spieler() || 'x');
  const geraet = () => { let g = gemerkt('geraet'); if (!/^[a-z0-9]{6,16}$/.test(g)) { g = (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/g, '').slice(0, 10); merke('geraet', g); } return g; };
  const spieler = () => window.S?.wer === 'johanna' || window.S?.wer === 'paulina' ? S.wer : '';
  const WER = ['johanna', 'paulina', 'mareike', 'papa', 'dagmar', 'ulrich', 'lars', 'fanny'], ALIAS = { mama: 'mareike', oma: 'dagmar', opa: 'ulrich', onkel: 'lars', 'onkel lars': 'lars', tante: 'fanny', 'tante fanny': 'fanny' };
  const wer = w => { w = String(w || '').toLowerCase().trim(); w = ALIAS[w] || w; return WER.includes(w) ? w : ''; };
  const zahl = (x, a, b) => klemm(Number(x) || 0, a, b), sauber = e => ({ wer: e.wer, p: zahl(e.p, 0, 100), teile: zahl(e.teile, 0, TEILE.length), km: zahl(e.km, 0, 100), st: Math.floor(zahl(e.st, 0, 1e6)), ty: zahl(e.ty, 0, 100), t: zahl(e.t, 0, 9e15) });
  const verboten = e => /invalid_argument|permission/i.test(String(e?.code || ''));
  let db = null, uid = null, h1 = '', h2 = '', start = null, findAbo = null, gefunden = false, uhr = 0, laeuft = false, offen = false, zuletzt = '', zuletztGelesen = 0;
  const dabei = new Map(); // uid -> was dort in den Familien-Kanälen liegt
  const N = {
    an: false, bereit: false, darf: true, chef: false, fam: '', konto: {}, rang: {}, post: [], gelesen: {}, truhe: [], mission: [],
    // Die Schwester hat sich schon gezeigt (ihr Stand ist da)
    get schwester() { const w = spieler(); return !!(w && this.rang[w === 'johanna' ? 'paulina' : 'johanna']); },
    los, merk, frisch, schluss, sende, lies: gelesenMelden, codeNeu, codeOk, verbinde, trenne, spieler: neuerSpieler, truheAn: () => Promise.resolve(N.an),
    familie: () => ({ code: N.fam, h1, uids: [...dabei.keys()] })
  };
  // Alles einer Familie liegt unter rang/<uid>/f2-<h2>-…: jedes Konto schreibt nur bei sich, liest aber bei allen aus der Familie
  const K = (u, k) => `rang/${u}/f2-${h2}-${k}`;
  function los() {
    if (!window.claude || !claude.use) return Promise.resolve(); // GitHub: nur localStorage
    return start ||= (async () => {
      let user; try { [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); N.chef = (await user?.isOwner()) ?? false; uid = await user?.id(); } catch {}
      if (!db || !uid) { db = null; setTimeout(() => { start = null; }, 0); return vomNetz(); }
      N.bereit = true; const c = gemerkt('fam-' + spieler()); if (c) await verbinde(c); else vomNetz();
    })();
  }
  // Andere Spielerin auf diesem Gerät (nur Onkel Lars zum Testen): jede hat ihre eigene Verbindung
  function neuerSpieler() { if (!N.bereit) return; const c = gemerkt('fam-' + spieler()); if (c === N.fam) return; if (c) verbinde(c); else { aus(); leeren(); } }
  function aus() { try { findAbo?.(); } catch {} findAbo = null; for (const u of [...dabei.keys()]) weg(u); N.an = false; N.fam = ''; clearTimeout(uhr); }
  function leeren() { N.rang = {}; N.post = []; N.gelesen = {}; N.truhe = []; N.mission = []; rangNeu(); window.postNeu?.(); }
  // Ins Kopf-Dokument rang/<uid> kommt nur ein Feld zum Finden. Was schon drin steht, bleibt (update statt set).
  async function finden() {
    if (gefunden) return 'ok'; const r = db.doc('rang/' + uid), f = { ['f2_' + h1]: Date.now() };
    try { const s = await r.get(); if (s.exists) await r.update(f); else { if (s.metadata?.fromCache) throw { code: 'unavailable' }; await r.set(f); } gefunden = true; return 'ok'; } catch (e) { return verboten(e) ? 'verboten' : 'spaeter'; }
  }
  async function verbinde(roh) {
    const c = codeOk(roh), w = spieler(); if (!c) return 'falsch'; if (!w) return 'aus';
    if (!N.bereit) await los(); if (!N.bereit) return 'aus';
    aus(); N.rang = {}; N.post = []; N.gelesen = {}; N.truhe = []; N.mission = [];
    N.fam = c; h1 = hash('such|' + c); h2 = hash('kanal|' + c); gefunden = false; zuletzt = ''; merke('fam-' + w, c);
    // 'spaeter' = gerade kein Internet: der Code ist gemerkt, verbunden wird von selbst, sobald Netz da ist
    const f = await finden(); if (f === 'verboten') { merke('fam-' + w, ''); N.fam = ''; N.darf = false; N.bereit = false; vomNetz(); return 'aus'; }
    N.an = true; abo(uid);
    // Weitere Konten mit demselben Code finden (höchstens drei)
    findAbo = db.collection('rang').where('f2_' + h1, '>', 0).onSnapshot(q => {
      const l = q.docs.map(d => [d.id, Number(d.data()?.['f2_' + h1]) || 0]).filter(([u]) => u !== uid).sort((a, b) => a[1] - b[1]).slice(0, 3).map(x => x[0]);
      for (const u of [...dabei.keys()]) if (u !== uid && !l.includes(u)) weg(u); for (const u of l) if (!dabei.has(u)) abo(u);
    }, () => {});
    offen = true; schreib(); vomNetz(); return f === 'ok' ? 'ok' : 'spaeter';
  }
  async function trenne() {
    const w = spieler(), mein = N.an && db ? db.doc(K(uid, 'stand') + standId()) : null;
    aus(); merke('fam-' + w, ''); leeren(); vomNetz(); try { await mein?.delete(); } catch {}
  }
  function abo(u) {
    const d = { stand: [], post: [], ge: {}, truhe: [], mission: [], aus: [] }; dabei.set(u, d);
    const hoer = (k, f) => { const a = db.collection(K(u, k)).onSnapshot(q => { if (q.metadata?.fromCache && !q.docs.length) return; if (dabei.get(u) === d) f(q.docs); }, () => {}); d.aus.push(a); };
    hoer('stand', l => { d.stand = l.map(x => x.data() || {}).filter(x => x.wer === 'johanna' || x.wer === 'paulina').map(sauber); mischeStand(); });
    hoer('post', l => { const ge = {}, p = []; for (const x of l) { const e = x.data() || {}; if (e.von !== 'johanna' && e.von !== 'paulina') continue; if (x.id.startsWith('_gelesen-')) { ge[e.von] = Number(e.t) || 0; continue; } if (e.txt) p.push({ id: x.id, u, von: e.von, txt: String(e.txt).slice(0, 200), t: Number(e.t) || 0, unterwegs: !!x.metadata?.hasPendingWrites }); } d.post = p; d.ge = ge; mischePost(); });
    hoer('truhe', l => { const t = []; for (const x of l) { const e = x.data() || {}, von = wer(e.von), an = e.an === 'beide' ? 'beide' : wer(e.an); if (!von || !an || !e.txt) continue; t.push({ id: x.id, von, an, txt: String(e.txt).slice(0, 200), t: Number(e.t) || 0, unterwegs: !!x.metadata?.hasPendingWrites }); } d.truhe = t; N.truhe = mische('truhe'); window.truheNeu?.(); });
    hoer('mission', l => { const m = []; for (const x of l) { const e = x.data() || {}; if (e.von !== 'johanna' && e.von !== 'paulina') continue; if (!/^[a-z]\d{1,2}$/.test(String(e.mid))) continue; m.push({ id: x.id, von: e.von, mid: String(e.mid), txt: String(e.txt || '').slice(0, 160), art: e.art === 'fertig' ? 'fertig' : 'an', tag: Number(e.tag) || 0, t: Number(e.t) || 0 }); } d.mission = m; N.mission = mische('mission'); window.missionNeu?.(); });
  }
  function weg(u) { const d = dabei.get(u); if (!d) return; for (const f of d.aus) try { typeof f === 'function' && f(); } catch {} dabei.delete(u); }
  const mische = k => { const ids = new Set(), l = []; for (const d of dabei.values()) for (const m of d[k]) if (!ids.has(m.id)) { ids.add(m.id); l.push(m); } return l.sort((a, b) => a.t - b.t); };
  function mischeStand() { const r = {}; for (const d of dabei.values()) for (const e of d.stand) if (!r[e.wer] || e.t > r[e.wer].t) r[e.wer] = e; N.rang = r; rangNeu(); }
  function mischePost() { const ge = {}; for (const d of dabei.values()) for (const w in d.ge) ge[w] = Math.max(ge[w] || 0, d.ge[w]); N.gelesen = ge; N.post = mische('post'); window.postNeu?.(); }
  // Höchstens alle paar Sekunden schreiben, nie zwei Mal gleichzeitig. Geschrieben wird nur eine kleine Zusammenfassung, nie der ganze Spielstand.
  function merk() { offen = true; if (!N.an || !N.darf) return; clearTimeout(uhr); uhr = setTimeout(schreib, 2500); }
  function schluss() { if (offen && N.an && N.darf) { clearTimeout(uhr); schreib(); } }
  async function schreib() {
    if (laeuft || !offen || !N.an || !N.darf || !spieler()) return; laeuft = true; offen = false; const fam = N.fam;
    const e = { wer: S.wer, p: Math.round(punkte(S) * 10) / 10, teile: schrottAnz(S), km: Math.round(S.auto.km), st: S.st, ty: Math.round(tysonP(S)), t: S.t || Date.now() }, s = JSON.stringify(e);
    try { const f = await finden(); if (f !== 'ok') throw f === 'verboten' ? { code: 'permission' } : {}; if (s !== zuletzt && N.fam === fam) { await db.doc(K(uid, 'stand') + standId()).set(e); zuletzt = s; } }
    catch (x) { if (verboten(x)) { N.darf = false; zeige(); } else offen = true; }
    laeuft = false; if (offen && N.darf && N.an) { clearTimeout(uhr); uhr = setTimeout(schreib, 6000); }
  }
  // Früher wurde hier der Konto-Spielstand nachgeladen. Jetzt hat jedes Gerät sein eigenes Spiel.
  // Kam beim Start keine Datenbank (kein Netz, langsam), wird es hier noch einmal versucht. los() merkt sich das Ergebnis, also billig.
  function frisch() { if (!N.bereit && N.darf) los(); }
  if (typeof addEventListener === 'function') addEventListener('online', frisch);
  // Lesebestätigung: höchstens alle paar Sekunden schreiben
  async function gelesenMelden() { if (!N.an || !spieler()) return; const t = Date.now(); if (t - zuletztGelesen < 4000) return; zuletztGelesen = t; try { await db.doc(K(uid, 'post') + '/_gelesen-' + S.wer).set({ von: S.wer, t }); } catch {} }
  async function sende(txt) {
    if (!N.an || !spieler()) return false; const t = Date.now(), id = t + '-' + Math.random().toString(36).slice(2, 7);
    try { await db.doc(K(uid, 'post') + '/' + id).set({ von: S.wer, txt: String(txt).slice(0, 200), t }); for (const a of N.post.slice(0, Math.max(0, N.post.length - 80))) if (a.u === uid) db.doc(K(uid, 'post') + '/' + a.id).delete().catch(() => {}); return true; } catch { return false; }
  }
  // Liebe Nachricht in die Schatztruhe legen. an: 'johanna' | 'paulina' | 'beide'. von: auch 'lars', 'mama', 'papa', 'oma', 'opa', 'fanny'. Hier wird nie etwas gelöscht.
  N.truheSende = async (txt, an_, von = window.S?.wer, id) => {
    if (!N.an || !db) return false; von = wer(von); an_ = an_ === 'beide' ? 'beide' : wer(an_); txt = String(txt || '').trim().slice(0, 200); if (!von || !an_ || !txt) return false;
    const t = Date.now(); id = String(id || t + '-' + Math.random().toString(36).slice(2, 7)).replace(/[^0-9a-zA-Z_-]/g, '').slice(0, 40);
    try { await db.doc(K(uid, 'truhe') + '/' + id).set({ von, an: an_, txt, t }); return id; } catch { return false; }
  };
  // Gemeinsame Mission: der Schwester zeigen, dass man mitmacht oder dass sie geschafft ist
  N.missionSende = async (mid, txt, art, tag) => {
    const von = spieler(); if (!N.an || !db || !von) return false; const t = Date.now();
    try { await db.doc(K(uid, 'mission') + '/' + t + '-' + von).set({ von, mid: String(mid), txt: String(txt || '').slice(0, 160), art: art === 'fertig' ? 'fertig' : 'an', tag: Number(tag) || 0, t }); return true; } catch { return false; }
  };
  return N;
})();
