// Fannys eigene Lieder. Je Zeile: [Text mit Silben, Noten (Ton.Schläge), Akkorde je Takt]. Auftakt: erste Note liegt vor dem Takt.
const FLIEDER = [
  { id: 'bayern', name: 'Auf nach Bayern', bpm: 112, was: 'Ein Lied für die große Reise', art: 'polka', z: [
    ['Der Kof-fer ist ge-packt,', 'e4 g4 e4 f4 g4 a4.3', 'C F', 1], ['der Ty-son sitzt be-reit,', 'f4 a4 f4 g4 a4 g4.3', 'F C', 1],
    ['wir fah-ren heu-te los,', 'e4 g4 e4 f4 g4 a4.3', 'C Am', 1], ['der Weg ist lang und weit.', 'g4 a4 f4 e4 f4 g4.3', 'Dm G', 1],
    ['Auf nach Bay-ern, auf nach Bay-ern,', 'c5 c5 g4 g4 a4 a4 g4 g4', 'C C', 0, 1], ['wo die Ber-ge sind!', 'f4 g4 a4 f4 g4.3', 'F G', 0, 1],
    ['Auf nach Bay-ern, auf nach Bay-ern,', 'c5 c5 g4 g4 a4 a4 g4 g4', 'C C', 0, 1], ['schnel-ler als der Wind!', 'a4 g4 f4 d4 c4.3', 'G C', 0, 1]] },
  { id: 'stinker', name: 'Tyson, du bist toll', bpm: 104, was: 'Für den besten Hund mit Windel', art: 'reggae', z: [
    ['Wer liegt da auf dem So-fa?', 'g4 e4 g4 e4 g4 a4.2 g4', 'C Am', 1], ['Wer schnarcht so laut wie zehn?', 'g4 f4 d4 f4 a4 g4.3', 'Dm G', 1],
    ['Wer hat schon wie-der Hun-ger', 'g4 e4 g4 e4 g4 a4.2 g4', 'C Am', 1], ['und will nicht Gas-si gehn?', 'g4 f4 e4 d4 e4 c4.3', 'G C', 1],
    ['Ty-son, Ty-son, du bist toll,', 'c5 a4 c5 a4 g4 g4 e4.2', 'F C', 0, 1], ['nur die Win-del, die ist voll!', 'd4 e4 f4 d4 g4 a4 g4.2', 'Dm G', 0, 1],
    ['Ty-son, Ty-son, komm zu mir,', 'c5 a4 c5 a4 g4 g4 e4.2', 'F C', 0, 1], ['du bist un-ser Lieb-lings-tier!', 'd4 e4 f4 a4 g4 d4 c4.2', 'Dm G/C', 0, 1]] },
  { id: 'gesund', name: 'Mama, ich bin gesund', bpm: 100, was: 'Für Mama, die sich immer Sorgen macht', art: 'polka', z: [
    ['Ich hab doch nur ge-niest,', 'e4 a4 a4 h4 c5 a4.3', 'Am Am', 1], ['da kommt sie schon ge-rannt.', 'a4 g4 g4 a4 f4 g4.3', 'G C', 1],
    ['Sie kocht mir ei-nen Tee', 'e4 a4 a4 h4 c5 a4.3', 'Am Am', 1], ['und fühlt mir gleich die Hand.', 'a4 g4 f4 e4 d4 g4.3', 'G G', 1],
    ['Ma-ma, Ma-ma, ich bin ge-sund,', 'e4 g4 e4 g4 a4.0.5 g4.0.5 f4.0.5 g4.1.5', 'C F/C', 0, 1], ['ge-sund wie un-ser Hund!', 'g4 a4 f4 d4 f4 g4.3', 'Dm G', 1, 1],
    ['Ma-ma, Ma-ma, komm, lach mit mir,', 'e4 g4 e4 g4 a4.0.5 g4.0.5 f4.0.5 g4.1.5', 'C F/C', 0, 1], ['ich bleib doch im-mer hier!', 'g4 a4 f4 d4 h3 c4.3', 'G C', 1, 1]] },
];
// Fannys Lieder im Spiel: die echten Aufnahmen aus lieder-echt.js (Band und Gesang als MP3). Die kurzen Fassungen oben bleiben für test/fanny-singt.js.
const FANNY_LIEDER = typeof ECHTE_LIEDER !== 'undefined' ? ECHTE_LIEDER.fanny : FLIEDER;
// Alles in Sekunden: n = [Silbe, Anfang, Dauer, Tonhöhe in Hertz, Zeile, Wortanfang], ak = Akkorde, dauer = ganze Länge
const VORSPIEL = 8, hertz = t => 440 * Math.pow(2, ({ c: -9, d: -7, e: -5, f: -4, g: -2, a: 0, h: 2 }[t[0]] + (+t[1] - 4) * 12) / 12);
function liedplan(L) {
  if (L.mp3 && typeof liedplanEcht === 'function') return liedplanEcht(L); // echtes Lied: Zeiten und Töne sind gemessen
  const s = 60 / L.bpm, n = [], ak = [], zeilen = []; L.z.forEach(([txt, mel, akk, auf, refrain], i) => {
    const silben = txt.split(' ').flatMap(w => w.split('-').map((x, k, a) => ({ x, wa: !k, we: k === a.length - 1 }))), toene = mel.split(' ').map(t => ({ h: hertz(t), d: +(t.slice(3) || 1) })), b0 = VORSPIEL + i * 8; let b = b0 - auf;
    if (silben.length !== toene.length) throw Error(`${L.id}: Zeile ${i + 1} hat ${silben.length} Silben, aber ${toene.length} Noten`); const von = b * s;
    silben.forEach((q, k) => { n.push({ t: b * s, d: toene[k].d * s, h: toene[k].h, x: q.x, wa: q.wa, we: q.we, z: i, ref: !!refrain }); b += toene[k].d; }); zeilen.push({ txt: txt.replace(/-/g, ''), von, bis: b * s, ref: !!refrain });
    akk.split(' ').forEach((a, k) => { const t = a.split('/'); t.forEach((x, j) => ak.push({ a: x, t: (b0 + k * 4 + j * 4 / t.length) * s, b: 4 / t.length })); });
  });
  return { n, ak, zeilen, s, dauer: (VORSPIEL + L.z.length * 8 + 4) * s };
}
if (typeof module !== 'undefined') module.exports = { FLIEDER, FANNY_LIEDER, liedplan };
