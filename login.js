// Online-Spielstand (freiwillig): Spielername + PIN, gesichert bei Supabase (supabase/einrichten.sql).
// Solange LOGIN_KONFIG (login-konfig.js) leer ist, passiert hier gar nichts: kein Knopf, kein Netz, alles wie bisher.
// Kein SDK: nur fetch auf <url>/rest/v1/rpc/<funktion>. Das Spiel wartet nie auf das Netz; ohne Netz wird später gesichert.
// Gesichert werden die localStorage-Schlüssel mit SPK ('flucht2-'), AUSSER:
//   flucht2-geraet          Geräte-Kennung von netz.js (zwei Geräte dürfen nie dieselbe haben)
//   flucht2-priv-…, -hj-…   freie Texte der Kinder: bleiben laut herz.js immer nur auf diesem Gerät
//   flucht2-truhe-fam-warte Warteschlange der Schatztruhe auf diesem Gerät
// Eigene Schlüssel ohne SPK (werden also nie mitgesichert): 'flucht-login-v1' (Name, Sitzungs-Token, Version; nie die PIN)
// und 'flucht-sicherung-v1' (die letzten Spielstände dieses Geräts, bevor sie ersetzt wurden).
const Login = (() => {
  const KF = typeof LOGIN_KONFIG === 'object' && LOGIN_KONFIG ? LOGIN_KONFIG : {};
  const URL0 = String(KF.url || '').trim().replace(/\/+$/, ''), KEY = String(KF.key || '').trim();
  const konfig = KEY.length >= 10 && /^(https:\/\/[a-z0-9.-]+(:\d+)?|http:\/\/(127\.0\.0\.1|localhost)(:\d+)?)$/i.test(URL0);
  const host = String(location.hostname || '').toLowerCase();
  // Claude-Artifact-Seiten dürfen nicht zu fremden Adressen funken (CSP): dort nur ein Hinweis auf die GitHub-Seite
  const artifact = !host.endsWith('github.io') && (!!(window.claude && window.claude.use) || /claude|anthropic/.test(host));
  const modus = !konfig ? 'aus' : artifact ? 'artifact' : 'an';
  const GITHUB = 'https://lnikolay-dev.github.io/flucht-aus-hannover/';
  const LK = 'flucht-login-v1', SK = 'flucht-sicherung-v1', NAME_RE = /^[A-Za-zÄÖÜäöüß0-9 -]{3,20}$/, ZEIT = 8000, KEEP_MAX = 60000;
  const imStand = k => k.startsWith(SPK) && k !== SPK + 'geraet' && k !== SPK + 'truhe-fam-warte' && !k.startsWith(SPK + 'priv-') && !k.startsWith(SPK + 'hj-');
  let LSO = null; try { LSO = window.localStorage; } catch {}
  let roh = null, gesperrt = false, L = null, status = '', laeuft = false, stopp = false, uhr = 0, erste = 0, letzte = 0, zuletztVersuch = 0, fehlZahl = 0, zaehler = 0, versteckt = 0, warteBlatt = null, herkunft = null, busy = false;
  const lies = k => { try { return JSON.parse(LSO.getItem(k)); } catch { return null; } };
  const schreib = (k, v) => { try { (roh ? roh.set : Storage.prototype.setItem).call(LSO, k, JSON.stringify(v)); return true; } catch { return false; } };
  const merkeL = () => { if (L) schreib(LK, L); else try { LSO.removeItem(LK); } catch {} };
  const e_ = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nameSauber = s => String(s || '').trim().replace(/\s+/g, ' ');
  const nameOk = n => NAME_RE.test(n) && /[A-Za-zÄÖÜäöüß]/.test(n);

  // ---------- Netz ----------
  // Wie im offiziellen supabase-js ohne Anmeldung: der öffentliche Schlüssel (anon oder publishable) in apikey und Authorization
  const KOPF = { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' };
  async function rpc(fn, args, keepalive) {
    const ac = typeof AbortController === 'function' ? new AbortController() : null, t = setTimeout(() => ac?.abort(), ZEIT);
    try {
      const body = JSON.stringify(args || {});
      const r = await fetch(`${URL0}/rest/v1/rpc/${fn}`, { method: 'POST', headers: KOPF, body, signal: ac?.signal, keepalive: !!keepalive && body.length < KEEP_MAX, cache: 'no-store', credentials: 'omit' });
      if (!r.ok) return { ok: false, grund: 'netz', http: r.status };
      const j = await r.json(); return j && typeof j === 'object' ? j : { ok: false, grund: 'netz' };
    } catch { return { ok: false, grund: 'netz' }; } finally { clearTimeout(t); }
  }

  // ---------- Spielstand einsammeln und ersetzen ----------
  function sammeln() { const d = {}; try { for (let i = 0; i < LSO.length; i++) { const k = LSO.key(i); if (k && imStand(k)) d[k] = LSO.getItem(k); } } catch {} return d; }
  const fortschritt = d => Object.keys(d || {}).some(k => k === SPK + 'johanna' || k === SPK + 'paulina');
  const gleich = (a, b) => { const s = o => JSON.stringify(Object.keys(o).sort().map(k => [k, o[k]])); return s(a) === s(b); };
  // Kurze Zusammenfassung zum Vergleichen (Name, % geschafft, Geld, zuletzt gespielt)
  function meta(d) {
    const sp = []; for (const w of ['johanna', 'paulina']) { const roh_ = d?.[SPK + w]; if (typeof roh_ !== 'string') continue; try { const s = JSON.parse(roh_); let p = 0; try { p = Math.floor(punkte(mitNeuem(w, s))); } catch {} sp.push({ wer: w, name: String(s.name || FAMILIE[w]?.name || w).slice(0, 30), p: Math.max(0, Math.min(100, p || 0)), geld: Math.round(Number(s.geld) || 0), t: Number(s.t) || 0 }); } catch {} }
    return { t: Date.now(), sp };
  }
  function sicherungLegen(daten, grund) {
    const alt = lies(SK), l = Array.isArray(alt?.liste) ? alt.liste : [];
    l.push({ t: Date.now(), grund, daten });
    for (let n = Math.min(3, l.length); n >= 1; n--) if (schreib(SK, { v: 1, liste: l.slice(-n) })) return true;
    return false;
  }
  // Ein Stand aus dem Netz (oder aus einer Sicherung) wird nie ungeprüft übernommen: das Spiel baut manche Felder per innerHTML ein.
  // Darum: nur Strings, Spielerstände müssen JSON-Objekte sein, der Name kommt immer aus FAMILIE, und in allen Texten werden
  // die Zeichen < > " ` durch harmlose ähnliche ersetzt (im echten Spielstand kommen sie nicht vor).
  const ZEI = { '<': '‹', '>': '›', '"': '”', '`': '´' }, ent = t => t.replace(/[<>"`]/g, c => ZEI[c]);
  const tief = x => typeof x === 'string' ? ent(x) : Array.isArray(x) ? x.map(tief) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [ent(k), tief(v)])) : x;
  function sauber(daten) {
    const d = {};
    for (const [k, v] of Object.entries(daten && typeof daten === 'object' ? daten : {})) {
      if (!imStand(k) || typeof v !== 'string' || /[<>"`]/.test(k)) continue;
      const wer = k === SPK + 'johanna' ? 'johanna' : k === SPK + 'paulina' ? 'paulina' : '';
      let j, json = true; try { j = JSON.parse(v); } catch { json = false; }
      if (wer) { if (!json || !j || typeof j !== 'object' || Array.isArray(j)) continue; j = tief(j); j.name = FAMILIE[wer].name; j.wer = wer; d[k] = JSON.stringify(j); continue; }
      if (!json) { d[k] = ent(v); continue; }
      const t = JSON.stringify(tief(j)); d[k] = t === JSON.stringify(j) ? v : t; // unverändert: Text genau so lassen, wie er war
    }
    return d;
  }
  // Zwei Schwestern, ein Name: Liegt online nur die andere Figur, gehört dieser Stand nicht zu diesem Gerät. Gibt deren Kennung zurück, sonst ''.
  const eigene = () => { try { const w = LSO.getItem(SPK + 'fest'); return (w === 'johanna' || w === 'paulina') && LSO.getItem(SPK + w) !== null ? w : ''; } catch { return ''; } };
  const fremd = sp => { const w = eigene(), l = (Array.isArray(sp) ? sp : []).map(s => s?.wer).filter(x => x === 'johanna' || x === 'paulina'); return !w || !l.length || l.includes(w) ? '' : l[0]; };
  // Ersetzt den Spielstand auf diesem Gerät. Vorher wird der alte als Sicherung aufgehoben. Klappt etwas nicht, bleibt alles, wie es war.
  function ersetzen(daten, grund) {
    const alt = sammeln(), ich = grund === 'vor-zurueckholen' ? '' : eigene(), da = sauber(daten); if (ich && da[SPK + ich]) da[SPK + 'fest'] = da[SPK + 'wer'] = ich; // wer hier spielt, bestimmt dieses Gerät
    if (Object.keys(alt).length && !sicherungLegen(alt, grund)) return false;
    gesperrt = true; // bis zum Neuladen schreibt das alte Spiel nichts mehr dazwischen
    try {
      for (const k of Object.keys(alt)) roh.rem.call(LSO, k);
      for (const [k, v] of Object.entries(da)) roh.set.call(LSO, k, v);
      return true;
    } catch {
      try { for (const k of Object.keys(sammeln())) roh.rem.call(LSO, k); for (const [k, v] of Object.entries(alt)) roh.set.call(LSO, k, v); } catch {}
      gesperrt = false; return false;
    }
  }
  function neuLaden(text) { try { sessionStorage.setItem('flucht-login-toast', text || ''); } catch {} setTimeout(() => location.reload(), 60); }

  // ---------- Änderungen bemerken (localStorage.setItem/removeItem einmal umhüllt, nur für den Spielstand) ----------
  function huellen() {
    if (roh || !LSO) return; const P = Storage.prototype, set = P.setItem, rem = P.removeItem; roh = { set, rem };
    P.setItem = function (k, v) { const s = this === LSO && typeof k === 'string' && k.startsWith(SPK); if (s && gesperrt) return; set.call(this, k, v); if (s && imStand(k)) geaendert(); };
    P.removeItem = function (k) { const s = this === LSO && typeof k === 'string' && k.startsWith(SPK); if (s && gesperrt) return; rem.call(this, k); if (s && imStand(k)) geaendert(); };
  }
  function geaendert() { zaehler++; if (!L) return; const t = Date.now(); letzte = t; if (!erste) erste = t; if (!L.dirty) { L.dirty = 1; merkeL(); } if (status === 'gesichert') zeigStatus('warte'); if (!stopp) plane(); }
  // Gebündelt: 8 s nach der letzten Änderung, höchstens alle 30 s, spätestens 45 s nach der ersten. Ohne Netz immer längere Pausen.
  function plane() {
    clearTimeout(uhr); if (!L || stopp || modus !== 'an') return; const t = Date.now(), pause = fehlZahl ? Math.min(300000, 15000 * 2 ** fehlZahl) : 30000;
    let w = Math.max(letzte + 8000, zuletztVersuch + 30000); w = Math.min(w, Math.max((erste || t) + 45000, zuletztVersuch + 30000)); w = Math.max(w, zuletztVersuch + pause);
    uhr = setTimeout(() => sichern(), Math.max(400, w - t));
  }

  // ---------- Sichern und Abgleichen ----------
  async function sichern(o = {}) {
    if (!L || laeuft || stopp || modus !== 'an' || gesperrt) return false; if (!L.dirty && !o.immer) return true;
    laeuft = true; zuletztVersuch = Date.now(); clearTimeout(uhr); const z0 = zaehler, daten = sammeln(), war = status; zeigStatus('sichert');
    const r = await rpc('stand_sichern', { p_name: L.name, p_token: L.token, p_stand: { v: 1, daten, meta: meta(daten) }, p_version_alt: L.version ?? -1 }, o.keepalive);
    laeuft = false; if (!L) return false;
    if (r.ok) { L.version = Number(r.version) || 0; L.ts = Date.now(); if (zaehler === z0) { L.dirty = 0; erste = 0; } merkeL(); fehlZahl = 0; zeigStatus('gesichert', war === 'offline' || o.zeig); if (L.dirty) plane(); return true; }
    return behandle(r, 'sichern', war);
  }
  function behandle(r, wo, war = status) {
    const g = r.grund;
    if (g === 'abgemeldet') { L = null; merkeL(); stopp = false; zeigStatus(''); toast('Du bist abgemeldet. Dein Spiel bleibt auf diesem Gerät. Melde dich einfach neu an.'); return false; }
    if (g === 'konflikt') { stopp = true; zeigStatus('konflikt'); spaeter(() => konfliktBlatt(r)); return false; }
    if (g === 'zu_gross') { stopp = true; zeigStatus('zu_gross'); return false; }
    if (g === 'zu_oft') { zeigStatus('warte'); if (wo === 'sichern') plane(); return false; } // Server-Bremse (eine Sicherung je 5 s): einfach etwas später noch mal
    fehlZahl = Math.min(fehlZahl + 1, 6); zeigStatus('offline', war !== 'offline'); if (wo === 'sichern') plane(); return false;
  }
  // Beim Start und nach längerer Pause: liegt online etwas Neueres von einem anderen Gerät?
  async function abgleich() {
    if (!L || laeuft || stopp || modus !== 'an' || gesperrt) return; laeuft = true; const r = await rpc('stand_info', { p_name: L.name, p_token: L.token }); laeuft = false; if (!L) return;
    if (!r.ok) { behandle(r, 'abgleich'); if (L?.dirty) plane(); return; }
    fehlZahl = 0;
    if (r.version === L.version || r.von_mir || (!r.version && !L.version)) { zeigStatus(L.dirty ? 'warte' : 'gesichert'); if (L.dirty) plane(); return; }
    // Online liegt noch gar kein Spielstand (z. B. Anmelden ohne Netz abgebrochen): einfach diesen hier sichern
    if (!(Array.isArray(r.meta?.sp) && r.meta.sp.length)) { L.version = Number(r.version) || 0; L.dirty = 1; merkeL(); return void sichern({ immer: 1 }); }
    if (L.dirty || fremd(r.meta.sp)) { stopp = true; zeigStatus('konflikt'); return spaeter(() => konfliktBlatt(r)); }
    // Hier wurde seitdem nichts verändert: der Online-Stand ist einfach neuer
    if (aufTitel()) return holen('Dein neuester Spielstand ist jetzt da.');
    stopp = true; spaeter(() => neuerBlatt());
  }
  async function holen(text, grund = 'online-geholt', gewollt = false) {
    const s = await rpc('stand_laden', { p_name: L.name, p_token: L.token });
    if (!s.ok) { stopp = false; return behandle(s, 'laden'); }
    const fw = !gewollt && fremd(meta(s.stand?.daten).sp); if (fw) { stopp = true; zeigStatus('konflikt'); wahl = { version: Number(s.version) || 0 }; spaeter(() => fremdBlatt(fw)); return false; }
    if (!ersetzen(s.stand?.daten || {}, grund)) { stopp = false; toast('Das hat nicht geklappt. Auf diesem Gerät ist zu wenig Platz.'); return false; }
    L.version = Number(s.version) || 0; L.dirty = 0; merkeL(); neuLaden(text); return true;
  }

  // ---------- Oberfläche ----------
  const aufTitel = () => { try { return !an; } catch { return true; } };
  const imSpiel = () => { try { return !!Spiel.g; } catch { return false; } };
  // Fragen nie mitten ins Spielen oder über ein offenes Blatt: warten, bis das Menü frei ist (der Titel zählt als frei)
  function spaeter(f) { warteBlatt = f; probier(); }
  function probier() { if (!warteBlatt) return; const frei = !imSpiel() && ($('modal').hidden || document.body.classList.contains('titel') || $('blatt').classList.contains('login')); if (!frei) return void setTimeout(probier, 2500); const f = warteBlatt; warteBlatt = null; neuHerkunft(); f(); }
  // Wohin es nach dem Login-Blatt zurückgeht: Titel, das vorher offene Blatt (z. B. Einstellungen) oder ins Haus
  const merkHerkunft = () => document.body.classList.contains('titel') || aufTitel() ? 'titel' : (() => { try { return offen && !$('modal').hidden ? offen.slice() : null; } catch { return null; } })();
  const neuHerkunft = () => { if (!$('modal').hidden && $('blatt').classList.contains('login')) return; herkunft = merkHerkunft(); };
  function zeigBlatt(h) { blatt(h, 'login'); if (herkunft === 'titel') document.body.classList.add('titel'); }
  function zurueck() { const h = herkunft; herkunft = null; if (h === 'nachwahl') { const d = danach; danach = null; zu(); try { zeige(); } catch {} return d ? d() : undefined; } if (h === 'titel') return waehle(); if (Array.isArray(h)) return auf(h[0], h[1]); zu(); try { zeige(); } catch {} }
  const kopf = t => `<div class="lkopf"><h2>${t}</h2><button class="x" data-l="zurueck" aria-label="Schließen">${IX}</button></div>`;
  const WOLKE0 = '<svg viewBox="0 0 64 44" aria-hidden="true"><path d="M17 40a13 13 0 0 1-1.500-25.900A17 17 0 0 1 48 11a12.500 12.500 0 0 1-1 29z" fill="#fff" stroke="#1d2b53" stroke-width="3.500" stroke-linejoin="round"/>';
  const WOLKE = WOLKE0 + '<path d="M24 27l6 6 11-12" fill="none" stroke="#23a566" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>'; // mit grünem Haken: gesichert
  const WOLKE_AUF = WOLKE0 + '<path d="M32 33V19m-7 7 7-7 7 7" fill="none" stroke="#2f6fe0" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>'; // mit Pfeil nach oben: noch nicht (oder gerade nicht) gesichert
  const wolke = () => L && statusText() === STATUS.gesichert ? WOLKE : WOLKE_AUF;
  const uhrzeit = t => { if (!t) return 'noch nie'; const d = new Date(t), h = new Date(), hm = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')} Uhr`, tag = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(), dt = Math.round((tag(h) - tag(d)) / 864e5); return dt === 0 ? 'heute, ' + hm : dt === 1 ? 'gestern, ' + hm : `am ${d.getDate()}. ${MON[d.getMonth()]}`; };
  const STATUS = { gesichert: 'Gesichert ✓', sichert: 'Wird gesichert …', warte: 'Wird gleich gesichert', offline: 'Offline – sichere später', konflikt: 'Bitte wählen, welcher Stand bleibt', zu_gross: 'Zu groß zum Sichern. Frag Onkel Lars.' };
  const statusText = () => STATUS[status] || (L?.dirty ? STATUS.warte : STATUS.gesichert);
  function zeigStatus(s, kurz) {
    status = s; const t = document.querySelector('.login-titel'); if (t) t.outerHTML = titelKnopf();
    const z = document.getElementById('login-zeile'); if (z) z.outerHTML = einstZeile();
    const st = document.getElementById('login-st'); if (st && L) st.querySelector('b').textContent = statusText();
    // Kleine Anzeige nur bei Wechseln (offline / wieder gesichert), nur im Menü, nie über Spielen oder Blättern
    if (kurz && L && s && !imSpiel() && $('modal').hidden && !document.body.classList.contains('titel')) { let p = document.getElementById('login-pille'); if (!p) { p = document.createElement('div'); p.id = 'login-pille'; p.setAttribute('role', 'status'); document.body.append(p); } p.className = s === 'offline' ? 'off' : ''; p.textContent = statusText();
      // Mitten auf die Fortschritts-Leiste oben (die ist kein wichtiges Schild): so verdeckt die Pille keine Raum-Schilder im Haus
      const w = document.getElementById('weg')?.getBoundingClientRect(); if (w && w.width > 120 && w.height > 0) { p.style.left = Math.round(w.left + w.width / 2) + 'px'; p.style.top = Math.round(w.top + w.height / 2) + 'px'; p.classList.add('leiste'); } requestAnimationFrame(() => p.classList.add('an')); clearTimeout(p._t); p._t = setTimeout(() => p.classList.remove('an'), 3200); }
  }
  // Knopf auf dem Titelbild (waehle in app.js)
  function titelKnopf() {
    if (modus === 'aus') return '';
    if (modus === 'artifact') return `<button class="login-titel" data-l="github">${WOLKE_AUF}<span>Online-Spielstand<small>geht auf der GitHub-Seite</small></span></button>`;
    return L ? `<button class="login-titel an" data-l="start">${wolke()}<span>${e_(L.name)}<small>${e_(statusText())}</small></span></button>` : `<button class="login-titel" data-l="start">${WOLKE_AUF}<span>Anmelden<small>Spiel auf jedem Gerät</small></span></button>`;
  }
  // Zeile in den Einstellungen (Reisekarte)
  function einstZeile() {
    if (modus === 'aus') return '';
    if (modus === 'artifact') return `<div class="zeile" id="login-zeile"><span><b>Online-Spielstand</b><small>Anmelden geht nur auf der GitHub-Seite.</small></span><button class="knopf hell" data-l="github">Wie?</button></div>`;
    return `<div class="zeile" id="login-zeile"><span><b>Online-Spielstand</b><small>${L ? `Angemeldet als ${e_(L.name)}<br>${e_(statusText())}${L.ts ? `<br>Zuletzt gesichert: ${uhrzeit(L.ts)}` : ''}` : 'Mit Spielername und PIN ist dein Spiel auf jedem Gerät da.'}</small></span><button class="knopf hell" data-l="start">${L ? 'Ansehen' : 'Anmelden'}</button></div>`;
  }
  function startBlatt() {
    if (L) return zeigBlatt(`${kopf('Online-Spielstand')}<div class="login-bild">${wolke()}</div><p class="mitte">Du bist angemeldet als<br><b class="login-name">${e_(L.name)}</b></p><p class="mitte login-stand" id="login-st"><b>${e_(statusText())}</b>${L.ts ? `<small>Zuletzt gesichert: ${uhrzeit(L.ts)}</small>` : ''}</p>${stopp && status !== 'zu_gross' ? '<button class="knopf gelb breit" data-l="pruefen">Spielstände vergleichen</button>' : '<button class="knopf gruen breit" data-l="jetzt">Jetzt sichern</button>'}<button class="knopf hell breit" data-l="ab">Abmelden</button><p class="leise mitte">Beim Abmelden bleibt dein Spiel auf diesem Gerät.</p>`);
    zeigBlatt(`${kopf('Online-Spielstand')}<div class="login-bild">${WOLKE_AUF}</div><p class="mitte">Mit einem <b>Spielernamen</b> und einer <b>PIN</b> ist dein Spiel auf jedem Gerät da: auf dem Handy, dem Tablet oder dem Computer.</p><button class="knopf gruen breit" data-l="an">Ich habe schon einen Namen</button><button class="knopf gelb breit" data-l="neu">Neuen Namen machen</button><p class="leise mitte">Du musst nicht. Ohne Anmelden spielst du ganz normal weiter, nur auf diesem Gerät.</p>`);
  }
  const PINFELD = (id, l, ac) => `<label class="lfeld"><span>${l}</span><input id="${id}" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="${ac}" enterkeyhint="next"></label>`;
  function neuBlatt() {
    zeigBlatt(`${kopf('Neuer Spielername')}<form id="loginneu" class="lform" novalidate><p class="hinweis"><b>Nimm einen Fantasienamen</b>Nicht deinen echten Namen. Zum Beispiel „Sternfuchs 7“ oder „Turbo-Keks“.</p><label class="lfeld"><span>Spielername</span><input id="lname" maxlength="20" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="next" placeholder="3 bis 20 Zeichen"></label>${PINFELD('lpin', 'PIN: 4 Zahlen, die du dir gut merken kannst', 'new-password')}${PINFELD('lpin2', 'PIN noch einmal', 'new-password')}<p class="hinweis gelb"><b>Merk dir deine PIN gut</b>Sag sie Mama oder Onkel Lars. Wenn du sie einmal vergisst, kann Onkel Lars dir helfen.</p><p id="lfehler" role="alert"></p><button class="knopf gruen breit">Fertig</button></form>`);
  }
  function anBlatt() {
    zeigBlatt(`${kopf('Anmelden')}<form id="loginan" class="lform" novalidate><label class="lfeld"><span>Dein Spielername</span><input id="lname" maxlength="20" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="next"></label>${PINFELD('lpin', 'Deine PIN', 'current-password')}<p id="lfehler" role="alert"></p><button class="knopf gruen breit">Anmelden</button><p class="leise mitte">PIN vergessen? Frag Onkel Lars. Er kann sie neu machen.</p></form>`);
  }
  function githubBlatt() { zeigBlatt(`${kopf('Online-Spielstand')}<div class="login-bild">${WOLKE_AUF}</div><p class="mitte">Hier im Claude-Fenster geht das Anmelden leider nicht. Öffne das Spiel auf der GitHub-Seite, dort kannst du dich mit Spielername und PIN anmelden.</p><p class="hinweis"><b>Die GitHub-Seite</b><a href="${GITHUB}" target="_blank" rel="noopener">${GITHUB}</a></p><button class="knopf gruen breit" data-l="zurueck">Alles klar</button>`); }
  function fertigBlatt(t) { zeigBlatt(`<div class="login-bild gross">${WOLKE}</div><h2 class="mitte">${t}</h2><p class="mitte">Du bist angemeldet als <b>${e_(L.name)}</b>. Ab jetzt wird dein Spiel von selbst online gesichert.</p><button class="knopf gruen breit" data-l="zurueck">Super!</button>`); }
  // Zwei Stände nebeneinander: verständlich mit Name, % geschafft, Geld und wann zuletzt gespielt
  const karte = (titel, m, knopf, kl) => `<div class="lkarte ${kl}"><b class="lk-titel">${titel}</b>${m.sp.length ? m.sp.map(s => `<div class="lk-sp">${Fig.bild(s.wer === 'paulina' ? 'paulina' : 'johanna')}<b>${e_(s.name)}</b><small><i>${Number(s.p) || 0} %</i> geschafft</small><small><i>${(Number(s.geld) || 0).toLocaleString('de-DE')} €</i> Geld</small><small>Gespielt ${uhrzeit(Number(s.t) || 0)}</small></div>`).join('') : '<p class="leise">Noch kein Spielstand</p>'}${knopf}</div>`;
  let wahl = null;
  function wahlBlatt(w) {
    wahl = w; zeigBlatt(`<h2 class="mitte">Welcher Spielstand soll bleiben?</h2><p class="mitte">${w.konflikt ? 'Auf einem anderen Gerät wurde inzwischen auch gespielt.' : 'Auf diesem Gerät und online liegt jeweils ein Spielstand.'} Such dir aus, welcher bleiben soll.</p><div class="lkarten">${karte('Auf diesem Gerät', w.lokal, '<button class="knopf hell breit" data-l="nimmlokal">Diesen nehmen</button>', 'lokal')}${karte('Online gespeichert', w.online, '<button class="knopf hell breit" data-l="nimmonline">Diesen nehmen</button>', 'online')}</div><p class="leise mitte">Keine Sorge: Den anderen Stand hebe ich auf diesem Gerät als Sicherung auf.</p><button class="knopf hell breit" data-l="spaeter">Später entscheiden</button>`);
  }
  function konfliktBlatt(r) { const lokal = meta(sammeln()), online = r.meta && Array.isArray(r.meta.sp) ? r.meta : { sp: [] }, w = { konflikt: 1, lokal, online, version: Number(r.version) || 0 }, fw = fremd(online.sp); if (fw) { wahl = w; return fremdBlatt(fw); } wahlBlatt(w); }
  // Unter diesem Namen spielt schon die Schwester: nichts ersetzen, sondern einen eigenen Namen machen
  function fremdBlatt(w) {
    const sie = FAMILIE[w].name, ich = FAMILIE[eigene()]?.name || 'du';
    zeigBlatt(`<div class="login-bild">${Fig.bild(w)}</div><h2 class="mitte">Unter diesem Namen spielt schon ${sie}</h2><p class="mitte">Auf diesem Gerät spielt ${ich}. Mach dir einen <b>eigenen Spielernamen</b>. Dann behaltet ihr beide euer Spiel.</p><button class="knopf gruen breit" data-l="fremdneu">Eigenen Namen machen</button><button class="knopf hell breit" data-l="spaeter">Später</button><button class="knopf hell breit" data-l="fremdholen">Ich bin ${sie}: mein Spiel holen</button><p class="leise mitte">Das Spiel von ${ich} bleibt auf diesem Gerät als Sicherung.</p>`);
  }
  // Wurde das eigene Spiel früher durch das der Schwester ersetzt? Dann liegt es hier noch als Sicherung.
  function altesSpiel() { const w = eigene(); if (!w) return null; const l = lies(SK)?.liste; for (const s of (Array.isArray(l) ? l : []).slice().reverse()) { if (!/^online-(geholt|genommen)$/.test(s?.grund)) continue; const m = meta(s.daten), f = s.daten?.[SPK + 'fest'], sp = m.sp.find(x => x.wer === f) || m.sp[0]; if (sp && sp.wer !== w && !m.sp.some(x => x.wer === w)) return { s, m, sp }; } return null; }
  function altZeile() { if (modus !== 'an') return ''; const a = altesSpiel(); return a ? `<div class="zeile"><span><b>Altes Spiel zurückholen</b><small>Das Spiel von ${e_(a.sp.name)} (${a.sp.p} %) liegt noch auf diesem Gerät.</small></span><button class="knopf hell" data-l="altesspiel">Ansehen</button></div>` : ''; }
  function altBlatt() { const a = altesSpiel(); if (!a) return zurueck(); zeigBlatt(`<h2 class="mitte">Altes Spiel zurückholen?</h2><p class="mitte">Danach spielt hier wieder ${e_(a.sp.name)}.</p><div class="lkarten">${karte('Altes Spiel', a.m, '', 'lokal')}</div><button class="knopf gruen breit" data-l="altja">Ja, zurückholen</button><button class="knopf hell breit" data-l="zurueck">Nein</button><p class="leise mitte">Das Spiel von jetzt wird vorher auch aufgehoben. Danach bist du abgemeldet und machst dir am besten einen eigenen Spielernamen.</p>`); }
  function neuerBlatt() { zeigBlatt(`<div class="login-bild gross">${WOLKE}</div><h2 class="mitte">Neuer Spielstand da!</h2><p class="mitte">Auf einem anderen Gerät hast du weitergespielt. Soll ich den neuesten Stand holen?</p><button class="knopf gruen breit" data-l="holen">Ja, holen</button><button class="knopf hell breit" data-l="spaeter">Später</button>`); }
  // Gleich nach der Figurenwahl: PIN festlegen, damit der Spielstand nie mehr verloren geht. "Später" fragt erst am nächsten Tag wieder.
  const GK = 'flucht-login-gefragt', heute = () => new Date().toDateString();
  function pinBlatt() { zeigBlatt(`<div class="login-bild gross">${WOLKE_AUF}</div><h2 class="mitte">Sichere deinen Spielstand!</h2><p class="mitte">Denk dir einen <b>Spielernamen</b> und eine <b>PIN</b> aus. Dann geht dein Spiel nie mehr verloren. Auch nicht, wenn das Handy kaputtgeht oder du ein neues bekommst.</p><button class="knopf gruen breit" data-l="neu">PIN festlegen</button><button class="knopf hell breit" data-l="an">Ich habe schon einen Namen</button><button class="knopf hell breit" data-l="nichtjetzt">Später</button>`); }
  // Gibt true zurück, wenn gefragt wird. Danach (Später, Fertig oder Schließen) geht es mit weiter() wie gewohnt los (Geburtstag, Einführung …).
  let danach = null;
  function pinFrage(weiter) { if (modus !== 'an' || L || lies(GK) === heute()) return false; herkunft = 'nachwahl'; danach = weiter; pinBlatt(); return true; }
  const fehler = t => { const f = $('lfehler'); if (f) f.textContent = t; };
  const warte = an_ => { busy = an_; for (const b of $('blatt').querySelectorAll('.knopf')) b.disabled = an_; const k = $('blatt').querySelector('form .knopf'); if (k) { if (an_) { k.dataset.t = k.textContent; k.textContent = 'Einen Moment …'; } else if (k.dataset.t) k.textContent = k.dataset.t; } };
  const GRUND = { falsch: r => `Name oder PIN stimmen nicht. Schau noch mal genau hin.${r.rest > 0 && r.rest < 3 ? ` Noch ${r.rest} ${r.rest === 1 ? 'Versuch' : 'Versuche'}, dann ist kurz Pause.` : ''}`, gesperrt: r => `Das war ein paar Mal falsch. Mach ${Number(r.minuten) || 15} Minuten Pause, dann geht es wieder. Oder frag Onkel Lars.`, name_vergeben: () => 'Diesen Namen gibt es schon. Denk dir einen anderen aus, zum Beispiel mit einer Zahl dahinter.', ungueltig: () => 'Da stimmt etwas nicht. Prüf Name und PIN noch einmal.', spaeter: () => 'Gerade kann ich keinen neuen Namen machen. Versuch es später noch einmal, oder frag Onkel Lars.', netz: () => 'Gerade ist kein Internet da. Versuch es gleich noch einmal.' };
  const grundText = r => (GRUND[r.grund] || GRUND.netz)(r);

  async function neuAnlegen() {
    const n = nameSauber($('lname').value), p = $('lpin').value, p2 = $('lpin2').value;
    if (n.length < 3) return fehler('Der Name braucht mindestens 3 Zeichen.'); if (!nameOk(n)) return fehler('Im Namen gehen nur Buchstaben, Zahlen, Leerzeichen und Bindestrich.');
    if (!/^\d{4}$/.test(p)) return fehler('Die PIN braucht genau 4 Zahlen.'); if (p !== p2) return fehler('Die zwei PINs sind nicht gleich. Tipp sie noch einmal.');
    fehler(''); warte(true); const r = await rpc('konto_anlegen', { p_name: n, p_pin: p }); warte(false);
    if (!r.ok || !r.token) return fehler(grundText(r));
    L = { name: String(r.name || n), token: String(r.token), version: Number(r.version) || 0, dirty: 1 }; merkeL(); stopp = false; fehlZahl = 0;
    if (typeof Snd !== 'undefined') Snd.gut?.(4); fertigBlatt('Geschafft!'); sichern({ immer: 1 });
  }
  async function anmelden() {
    const n = nameSauber($('lname').value), p = $('lpin').value;
    if (!nameOk(n) || !/^\d{4}$/.test(p)) return fehler('Tipp deinen Spielernamen und deine 4 PIN-Zahlen ein.');
    fehler(''); warte(true); const r = await rpc('anmelden', { p_name: n, p_pin: p });
    if (!r.ok || !r.token) { warte(false); return fehler(grundText(r)); }
    // Version -1 heißt: noch nicht abgeglichen. Dann kann nie still etwas überschrieben werden (der Server meldet Konflikt).
    L = { name: String(r.name || n), token: String(r.token), version: -1, dirty: 1 }; merkeL(); stopp = false; fehlZahl = 0;
    const lokal = sammeln();
    if (!r.hat_stand) { L.version = Number(r.version) || 0; merkeL(); warte(false); fertigBlatt('Angemeldet!'); sichern({ immer: 1 }); return; }
    const s = await rpc('stand_laden', { p_name: L.name, p_token: L.token }); warte(false);
    if (!s.ok) { stopp = true; return fehler('Angemeldet, aber der Spielstand kam nicht an. Bist du online? Tipp gleich noch einmal auf Anmelden.'); }
    const online = sauber(s.stand?.daten), v = Number(s.version) || 0;
    if (!fortschritt(online)) { L.version = v; merkeL(); fertigBlatt('Angemeldet!'); sichern({ immer: 1 }); return; }
    const gl = gleich(sauber(lokal), online);
    if (!fortschritt(lokal) || gl) {
      if (gl) { L.version = v; L.dirty = 0; merkeL(); zeigStatus('gesichert'); return fertigBlatt('Angemeldet!'); }
      if (!ersetzen(online, 'anmelden')) return fehler('Auf diesem Gerät ist zu wenig Platz. Frag Onkel Lars.');
      L.version = v; L.dirty = 0; merkeL(); return neuLaden(`Willkommen zurück, ${L.name}! Dein Spielstand ist da.`);
    }
    stopp = true; const w = { lokal: meta(lokal), online: meta(online), version: v, daten: online }, fw = fremd(w.online.sp); if (fw) { wahl = w; zeigStatus('konflikt'); return fremdBlatt(fw); } wahlBlatt(w);
  }
  async function nimmLokal() {
    if (!wahl || !L) return; warte(true);
    // Den Online-Stand, der gleich überschrieben wird, vorher hier als Sicherung aufheben
    let d = wahl.daten; if (!d) { const s = await rpc('stand_laden', { p_name: L.name, p_token: L.token }); if (s.ok) { d = s.stand?.daten; wahl.version = Number(s.version) || 0; } else { warte(false); return toast(s.grund === 'abgemeldet' ? 'Du bist abgemeldet. Melde dich neu an.' : 'Gerade ist kein Internet da. Versuch es gleich noch einmal.'); } }
    if (d && fortschritt(d) && !sicherungLegen(d, 'online-vorher')) { warte(false); return toast('Auf diesem Gerät ist zu wenig Platz. Frag Onkel Lars.'); }
    L.version = wahl.version; L.dirty = 1; merkeL(); stopp = false; wahl = null; const ok = await sichern({ immer: 1, zeig: 1 }); warte(false);
    if (ok) { zurueck(); toast('Prima! Dieser Spielstand bleibt und ist jetzt online gesichert.'); } else if (!stopp) { zurueck(); toast('Gerade ist kein Internet da. Ich sichere später.'); }
  }
  async function nimmOnline(gewollt = false) {
    if (!wahl || !L) return; warte(true); let ok = false;
    if (wahl.daten) { ok = ersetzen(wahl.daten, 'online-genommen'); if (ok) { L.version = wahl.version; L.dirty = 0; merkeL(); neuLaden(`Willkommen zurück, ${L.name}! Dein Spielstand ist da.`); } else toast('Auf diesem Gerät ist zu wenig Platz. Frag Onkel Lars.'); }
    else ok = await holen(`Willkommen zurück, ${L.name}! Dein Spielstand ist da.`, 'online-genommen', gewollt === true);
    if (!ok) warte(false); else wahl = null;
  }
  async function abmelden() {
    if (!L) return; warte(true); const ok = L.dirty && !stopp ? await sichern({ immer: 1 }) : !L.dirty; const alt = L; L = null; merkeL(); stopp = false; clearTimeout(uhr); status = '';
    rpc('abmelden', { p_name: alt.name, p_token: alt.token }); warte(false); zurueck(); toast(ok ? 'Abgemeldet. Dein Spiel bleibt auf diesem Gerät.' : 'Abgemeldet. Das Neueste ist nur auf diesem Gerät, online ist der Stand von vorher.');
  }

  // Vom gemeinsamen Namen trennen, ohne etwas zu ändern: weder hier noch online
  function trennen() { const a = L; L = null; merkeL(); stopp = false; wahl = null; status = ''; clearTimeout(uhr); if (a) rpc('abmelden', { p_name: a.name, p_token: a.token }); }
  const TUN_L = {
    fremdneu: () => { trennen(); neuBlatt(); }, fremdholen: () => nimmOnline(true),
    altesspiel: () => { neuHerkunft(); altBlatt(); }, altja: () => { const a = altesSpiel(); if (!a) return zurueck(); trennen(); if (!ersetzen(a.s.daten, 'vor-zurueckholen')) return toast('Auf diesem Gerät ist zu wenig Platz. Frag Onkel Lars.'); neuLaden('Dein altes Spiel ist wieder da.'); },
    start: () => { neuHerkunft(); startBlatt(); }, an: anBlatt, neu: neuBlatt, github: () => { neuHerkunft(); githubBlatt(); }, zurueck,
    jetzt: async () => { warte(true); const ok = await sichern({ immer: 1, zeig: 1 }); warte(false); startBlatt(); if (!ok && !stopp) toast('Gerade ist kein Internet da. Ich sichere später.'); },
    nichtjetzt: () => { schreib(GK, heute()); zurueck(); },
    ab: abmelden, nimmlokal: nimmLokal, nimmonline: () => nimmOnline(),
    holen: async () => { warte(true); if (!(await holen('Dein neuester Spielstand ist jetzt da.'))) { warte(false); zurueck(); } },
    spaeter: () => { zeigStatus('konflikt'); zurueck(); },
    // Nach "Später" oder geschlossenem Auswahl-Blatt: noch einmal nachsehen und fragen
    pruefen: async () => { stopp = false; warte(true); await abgleich(); warte(false); if (document.querySelector('[data-l="pruefen"]')) startBlatt(); }
  };

  if (modus !== 'aus') {
    document.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b || busy) return; e.preventDefault(); TUN_L[b.dataset.l]?.(b); });
  }
  if (modus === 'an') {
    huellen(); L = lies(LK); if (!L || typeof L.name !== 'string' || typeof L.token !== 'string') L = null;
    document.addEventListener('submit', e => { if (e.target.id === 'loginneu') { e.preventDefault(); if (!busy) neuAnlegen(); } else if (e.target.id === 'loginan') { e.preventDefault(); if (!busy) anmelden(); } });
    document.addEventListener('input', e => { if (e.target.id === 'lpin' || e.target.id === 'lpin2') { const v = e.target.value.replace(/\D/g, '').slice(0, 4); if (v !== e.target.value) e.target.value = v; } });
    // Beim Weggehen sofort sichern (fetch mit keepalive, denn sendBeacon kann keine eigenen Header)
    document.addEventListener('visibilitychange', () => { if (document.hidden) { versteckt = Date.now(); if (L?.dirty && !stopp) sichern({ keepalive: true }); } else if (L && versteckt && Date.now() - versteckt > 60000) abgleich(); });
    addEventListener('pagehide', () => { if (L?.dirty && !stopp && !laeuft) sichern({ keepalive: true }); });
    addEventListener('online', () => { if (L) { fehlZahl = 0; if (L.dirty) plane(); } });
    addEventListener('load', () => {
      try { const t = sessionStorage.getItem('flucht-login-toast'); if (t !== null) { sessionStorage.removeItem('flucht-login-toast'); if (t) setTimeout(() => toast(t), 2600); } } catch {}
      if (L) { if (L.dirty) erste = letzte = Date.now(); setTimeout(abgleich, 1500); }
    });
  }
  return {
    modus, titelKnopf, einstZeile, altZeile, pinFrage,
    get angemeldet() { return !!L; }, get name() { return L?.name || ''; }, get status() { return status; },
    // Für Onkel Lars in der Konsole: Login.sicherungen() zeigt die Sicherungen, Login.zurueckholen(0) holt die älteste zurück (der jetzige Stand wird vorher selbst gesichert)
    sicherungen: () => (lies(SK)?.liste || []).map((s, i) => ({ i, wann: new Date(s.t).toLocaleString('de-DE'), grund: s.grund, meta: meta(s.daten) })),
    zurueckholen(i) { const s = lies(SK)?.liste?.[i]; if (!s || modus !== 'an') return false; if (!ersetzen(s.daten, 'vor-zurueckholen')) return false; if (L) { L.dirty = 1; merkeL(); } neuLaden('Die Sicherung ist wieder da.'); return true; },
    _test: { imStand, sammeln, sauber, meta, rpc, get L() { return L; }, blatt: { pin: pinBlatt, start: startBlatt, neu: neuBlatt, an: anBlatt, github: githubBlatt, fertig: fertigBlatt, wahl: wahlBlatt, neuer: neuerBlatt }, herkunft: () => neuHerkunft(), pille: s => zeigStatus(s, true) }
  };
})();
