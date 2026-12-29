// Paulinas Zauberküche (Auftrag 04.5): eigene glutenfreie Küche in 3D.
// Bereiche: Kochen und Backen, Laden, Restaurant, Lexikon, Rezeptbuch, Erfinden, Küche ausbauen, Gluten-Detektiv.
// Daten nur in Herz.daten('zauberkueche'). CSS-Präfix .zk-. Zöliakie ist hier eine Fähigkeit: Wissen macht zur Meisterköchin.
// Fachliche Grundlage: Deutsche Zöliakie-Gesellschaft (DZG). Im Zweifel gilt: nur mit Glutenfrei-Siegel.
const Zauberkueche = (() => {
  const { T, M, bx, cy, sp, cp, to, la, ex } = K, PI = Math.PI, ID = 'zauberkueche', v3 = (x, y, z) => new T.Vector3(x, y, z);
  const geldT = x => Math.round(x).toLocaleString('de-DE') + ' €', zufall = l => l[Math.floor(Math.random() * l.length)];
  const mische = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const X = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const MZ = () => (typeof MUENZE !== 'undefined' ? MUENZE : '');

  // ---------- Siegel: die durchgestrichene Ähre ----------
  const aehreSvg = (durch, kl = 'zk-siegel') => { let k = ''; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) k += `<ellipse cx="${24 + s * 4}" cy="${15 + i * 5.4}" rx="2.6" ry="4.6" transform="rotate(${s * 28} ${24 + s * 4} ${15 + i * 5.4})"/>`; return `<svg class="${kl}" viewBox="0 0 48 48" role="img" aria-label="${durch ? 'Glutenfrei-Siegel: durchgestrichene Ähre' : 'Getreide-Ähre'}"><circle cx="24" cy="24" r="21" fill="#fff" stroke="#1d2b53" stroke-width="3"/><path d="M24 40V12" stroke="#b07a1a" stroke-width="2.2" stroke-linecap="round"/><g fill="#e8a92a">${k}<ellipse cx="24" cy="10.5" rx="2.4" ry="4"/></g>${durch ? '<path d="M11 37L37 11" stroke="#d62f3a" stroke-width="4.2" stroke-linecap="round"/>' : ''}</svg>`; };
  const SIEGEL = aehreSvg(1), AEHRE = aehreSvg(0, 'zk-siegel zk-aehre');
  function aehreC(c, x, y, r, durch) {
    c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = r * .1; c.strokeStyle = '#1d2b53'; c.stroke();
    c.strokeStyle = '#b07a1a'; c.lineWidth = r * .08; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, r * .72); c.lineTo(0, -r * .55); c.stroke(); c.fillStyle = '#e8a92a';
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { c.save(); c.translate(s * r * .17, -r * .4 + i * r * .25); c.rotate(s * .5); c.beginPath(); c.ellipse(0, 0, r * .11, r * .19, 0, 0, 7); c.fill(); c.restore(); }
    c.beginPath(); c.ellipse(0, -r * .62, r * .1, r * .17, 0, 0, 7); c.fill();
    if (durch) { c.strokeStyle = '#d62f3a'; c.lineWidth = r * .17; c.beginPath(); c.moveTo(-r * .6, r * .6); c.lineTo(r * .6, -r * .6); c.stroke(); }
    c.restore();
  }

  // ---------- Zutaten: [Name, Einstufung, Regal, Preis, Farbe, Erklärung, Zutatenliste, besserer Tausch] ----------
  // Einstufung: frei = von Natur aus glutenfrei, siegel = nur mit Glutenfrei-Siegel sicher, gluten = enthält Gluten.
  // In der Zutatenliste stehen glutenhaltige Getreide zwischen * und * (wie fett gedruckt auf echten Packungen).
  const Z = {
    apfel: ['Äpfel', 'frei', 'obst', 1, '#e5383b', 'Obst ist von Natur aus glutenfrei.'],
    banane: ['Bananen', 'frei', 'obst', 1, '#ffd84a', 'Obst ist von Natur aus glutenfrei.'],
    beeren: ['Beeren', 'frei', 'obst', 2, '#c2185b', 'Frische Beeren sind von Natur aus glutenfrei.'],
    orange: ['Orangen', 'frei', 'obst', 1, '#f7931e', 'Obst ist von Natur aus glutenfrei.'],
    tomate: ['Tomaten', 'frei', 'obst', 1, '#e53935', 'Frisches Gemüse ist von Natur aus glutenfrei.'],
    kartoffel: ['Kartoffeln', 'frei', 'obst', 2, '#d9a95b', 'Kartoffeln sind kein Getreide. Sie sind von Natur aus glutenfrei.'],
    moehre: ['Möhren', 'frei', 'obst', 1, '#f08a2c', 'Frisches Gemüse ist von Natur aus glutenfrei.'],
    zwiebel: ['Zwiebeln', 'frei', 'obst', 1, '#e2b47a', 'Frisches Gemüse ist von Natur aus glutenfrei.'],
    paprika: ['Paprika', 'frei', 'obst', 1, '#e8432f', 'Frisches Gemüse ist von Natur aus glutenfrei.'],
    avocado: ['Avocado', 'frei', 'obst', 2, '#4f7d2b', 'Frisches Obst und Gemüse ist von Natur aus glutenfrei.'],
    kraeuter: ['Frische Kräuter', 'frei', 'obst', 1, '#43a047', 'Frische Kräuter sind glutenfrei. Bei fertigen Gewürzmischungen liest du die Zutatenliste.'],
    erbsen: ['Erbsen, tiefgekühlt', 'frei', 'obst', 2, '#6dbb3c', 'Pure Erbsen sind glutenfrei. Bei Gemüse mit Soße liest du die Zutatenliste.', 'Erbsen'],
    eier: ['Eier', 'frei', 'kuehl', 2, '#f6e3cb', 'Eier sind von Natur aus glutenfrei.'],
    milch: ['Milch', 'frei', 'kuehl', 1, '#ffffff', 'Milch ist von Natur aus glutenfrei.', 'Vollmilch'],
    butter: ['Butter', 'frei', 'kuehl', 2, '#ffe08a', 'Butter ist glutenfrei. Zu Hause gibt es eine eigene, ohne Brotkrümel.', 'Süßrahmbutter'],
    joghurt: ['Naturjoghurt', 'frei', 'kuehl', 1, '#fbfbf5', 'Naturjoghurt ist glutenfrei. Bei Joghurt mit Müsli oder Keksen liest du nach.', 'Joghurt mild'],
    quark: ['Quark natur', 'frei', 'kuehl', 1, '#fffdf2', 'Naturquark ist glutenfrei.', 'Speisequark'],
    kaese: ['Käse', 'frei', 'kuehl', 3, '#ffd04a', 'Käse ist glutenfrei.', 'Milch, Salz, Lab'],
    hack: ['Hackfleisch, frisch', 'frei', 'kuehl', 4, '#c4544f', 'Pures, frisches Fleisch ist glutenfrei. Fertig gewürztes Hack kann Brösel enthalten.', 'Rindfleisch'],
    haehnchen: ['Hähnchenbrust', 'frei', 'kuehl', 4, '#f2c6a8', 'Pures Fleisch ist glutenfrei. Erst eine Panade bringt Gluten.', 'Hähnchenbrustfilet'],
    knusperjoghurt: ['Knusper-Joghurt', 'gluten', 'kuehl', 2, '#9575cd', 'Im Knuspermüsli stecken Weizen und normaler Hafer.', 'Joghurt, Zucker, *Weizen*flocken, *Hafer*flocken, Honig', 'joghurt'],
    schnitzel: ['Paniertes Schnitzel', 'gluten', 'kuehl', 4, '#c98a3c', 'Die Panade ist aus Weizenmehl und Paniermehl.', 'Schweinefleisch, Paniermehl (*Weizen*mehl, Hefe, Salz), Ei, *Weizen*mehl', 'haehnchen'],
    reis: ['Reis', 'frei', 'korn', 2, '#ffffff', 'Reis ist von Natur aus glutenfrei.', 'Langkornreis'],
    milchreis: ['Milchreis', 'frei', 'korn', 2, '#fffaf0', 'Milchreis ist Reis. Pur ist er glutenfrei.', 'Rundkornreis'],
    risottoreis: ['Risottoreis', 'frei', 'korn', 2, '#fff8ea', 'Risottoreis ist Reis. Pur ist er glutenfrei.', 'Risottoreis'],
    gfmehl: ['Glutenfreie Mehlmischung', 'siegel', 'korn', 3, '#fff4e2', 'Mit Siegel ist sie sicher. Meist aus Reis-, Mais- und Kartoffelmehl.', 'Reismehl, Maisstärke, Kartoffelstärke, Johannisbrotkernmehl'],
    reismehl: ['Reismehl', 'siegel', 'korn', 2, '#fffaf2', 'Reis ist glutenfrei. Mit Siegel ist auch in der Mühle nichts hineingeraten.', 'Reismehl'],
    buchweizenmehl: ['Buchweizenmehl', 'siegel', 'korn', 3, '#cdb08e', 'Buchweizen ist gar kein Weizen. Er ist mit dem Rhabarber verwandt. Mehl am besten mit Siegel.', 'Buchweizenmehl'],
    hirse: ['Hirse', 'siegel', 'korn', 2, '#f0c93a', 'Hirse ist glutenfrei. Mit Siegel sind keine fremden Körner dabei.', 'Goldhirse, geschält'],
    polenta: ['Polenta (Maisgrieß)', 'siegel', 'korn', 2, '#f5cf45', 'Polenta ist aus Mais, und Mais ist glutenfrei. Mit Siegel ist auch die Mühle sicher.', 'Maisgrieß'],
    quinoa: ['Quinoa', 'siegel', 'korn', 3, '#efe3c2', 'Quinoa ist glutenfrei. Kauf sie mit Siegel.', 'Quinoa'],
    gfhafer: ['Glutenfreie Haferflocken', 'siegel', 'korn', 3, '#e9d3a2', 'Hafer nur mit Glutenfrei-Siegel! Normaler Hafer kommt oft mit Weizen in Berührung.', 'Haferflocken aus glutenfreiem Hafer'],
    gfnudeln: ['Glutenfreie Nudeln', 'siegel', 'korn', 2, '#f6d77a', 'Diese Nudeln sind aus Mais und Reis.', 'Maismehl, Reismehl'],
    gfbrot: ['Glutenfreies Brot', 'siegel', 'korn', 3, '#d9a35c', 'Glutenfreies Brot aus Reis- und Maismehl, mit Siegel.', 'Wasser, Reismehl, Maisstärke, Sonnenblumenkerne, Hefe, Salz'],
    gfcornflakes: ['Glutenfreie Cornflakes', 'siegel', 'korn', 3, '#f4a640', 'Ohne Gerstenmalz und mit Siegel.', 'Mais, Zucker, Salz'],
    weizenmehl: ['Weizenmehl', 'gluten', 'korn', 1, '#f3efe6', 'Weizen enthält Gluten.', '*Weizen*mehl Type 405', 'gfmehl'],
    dinkelmehl: ['Dinkelmehl', 'gluten', 'korn', 2, '#ead9b8', 'Dinkel ist ein Verwandter vom Weizen und enthält Gluten.', '*Dinkel*mehl', 'gfmehl'],
    hafer: ['Haferflocken', 'gluten', 'korn', 1, '#e0c48a', 'Ohne Siegel nicht sicher: Normaler Hafer kommt oft mit Weizen in Berührung.', '*Hafer*flocken. Kann Spuren von *Weizen* enthalten.', 'gfhafer'],
    nudeln: ['Spaghetti', 'gluten', 'korn', 1, '#f2cf7a', 'Normale Nudeln sind aus Hartweizen.', '*Hartweizen*grieß', 'gfnudeln'],
    couscous: ['Couscous', 'gluten', 'korn', 2, '#e2b565', 'Couscous sieht aus wie Reis, ist aber aus Weizen.', '*Hartweizen*grieß', 'quinoa'],
    bulgur: ['Bulgur', 'gluten', 'korn', 2, '#c98a4a', 'Bulgur ist aus Hartweizen.', '*Hartweizen*, vorgegart', 'hirse'],
    paniermehl: ['Paniermehl', 'gluten', 'korn', 1, '#f2b84a', 'Normales Paniermehl ist aus Weizenbrot.', '*Weizen*mehl, Hefe, Salz', 'gfcornflakes'],
    cornflakes: ['Cornflakes', 'gluten', 'korn', 2, '#e53935', 'Mais ist glutenfrei, aber hier steckt Gerstenmalz drin.', 'Mais, Zucker, *Gersten*malzextrakt, Salz', 'gfcornflakes'],
    roggenbrot: ['Roggenbrot', 'gluten', 'korn', 2, '#7a4c28', 'Roggen enthält Gluten.', '*Roggen*mehl, Wasser, Sauerteig, Salz', 'gfbrot'],
    backpulver: ['Backpulver', 'siegel', 'vorrat', 1, '#e53935', 'Backpulver kann Weizenstärke enthalten. Mit Siegel ist es sicher.', 'Natron, Säuerungsmittel, Maisstärke'],
    kakao: ['Backkakao', 'frei', 'vorrat', 2, '#5d3a1a', 'Reiner Kakao ist glutenfrei. Bei Kakao zum Trinken liest du nach, manchmal ist Malz drin.', 'Kakaopulver, stark entölt'],
    schoko: ['Schokotropfen', 'siegel', 'vorrat', 2, '#6d4c41', 'Schokolade kann Keksstücke oder Malz enthalten. Mit Siegel ist sie sicher.', 'Zucker, Kakaomasse, Kakaobutter'],
    hefe: ['Trockenhefe', 'frei', 'vorrat', 1, '#ffd84a', 'Backhefe ist glutenfrei. Am sichersten mit Siegel.', 'Trockenbackhefe, Emulgator'],
    bruehe: ['Gemüsebrühe', 'siegel', 'vorrat', 2, '#5aa83c', 'Viele Brühen sind mit Weizen gemacht. Diese hat das Siegel.', 'Salz, Maisstärke, Gemüse (Karotte, Sellerie, Zwiebel), Sonnenblumenöl'],
    passata: ['Passierte Tomaten', 'frei', 'vorrat', 1, '#d63b2f', 'Pure Tomaten sind glutenfrei.', 'Tomaten'],
    tamari: ['Tamari-Sojasauce', 'siegel', 'vorrat', 3, '#3a1f14', 'Tamari mit Siegel wird ohne Weizen gebraut.', 'Wasser, Sojabohnen, Salz'],
    honig: ['Honig', 'frei', 'vorrat', 2, '#f4b400', 'Honig ist glutenfrei.', 'Blütenhonig'],
    sojasauce: ['Sojasauce', 'gluten', 'vorrat', 2, '#3a1f14', 'In normaler Sojasauce steckt oft Weizen.', 'Wasser, Sojabohnen, *Weizen*, Salz', 'tamari'],
    bruehe2: ['Klare Brühe', 'gluten', 'vorrat', 1, '#8d6e63', 'Hier macht Weizenmehl die Brühe dick.', 'Salz, *Weizen*mehl, Gemüse, Hefeextrakt', 'bruehe'],
    sossenbinder: ['Soßenbinder', 'gluten', 'vorrat', 1, '#8d6e63', 'Viele Soßenbinder sind aus Weizenmehl.', '*Weizen*mehl, Maltodextrin, Palmfett', 'gfmehl'],
    kekse: ['Butterkekse', 'gluten', 'vorrat', 2, '#f2c14e', 'Normale Kekse sind aus Weizenmehl.', '*Weizen*mehl, Zucker, Butter, Ei'],
    muesliriegel: ['Müsliriegel', 'gluten', 'vorrat', 2, '#8a5fb0', 'Gerstenmalz enthält Gluten.', '*Hafer*flocken, Honig, *Gersten*malz, Nüsse'],
  };
  const REGALE = [['obst', 'Obst und Gemüse'], ['kuehl', 'Kühlregal'], ['korn', 'Reis, Mehl und Nudeln'], ['vorrat', 'Backen und Vorrat']];
  const KAT = { frei: ['Von Natur aus glutenfrei', 'zk-gr'], siegel: ['Nur mit Siegel', 'zk-ge'], gluten: ['Enthält Gluten', 'zk-ro'] };
  const zn = z => Z[z] ? Z[z][0] : z, zl = t => esc(t).replace(/\*([^*]+)\*/g, '<strong>$1</strong>');
  // Was immer da ist, ohne Einkauf
  const BASIS = 'Salz, Pfeffer, Zucker, Öl, Wasser, Zimt, Zitronensaft';
  const START = { apfel: 3, banane: 2, orange: 1, beeren: 1, reismehl: 1, eier: 3, milch: 2, kartoffel: 1, zwiebel: 1, milchreis: 1, butter: 1 };

  // ---------- Lexikon: nur hier, nicht im Laden ----------
  const LEX = {
    mais: ['Mais', 'frei', 'Mais ist ein Getreide ohne Gluten. Als Mehl oder Grieß am besten mit Siegel.'],
    fisch: ['Fisch, pur', 'frei', 'Purer Fisch ist glutenfrei. Paniert nicht mehr.'],
    fleisch: ['Fleisch, pur', 'frei', 'Pures Fleisch ist glutenfrei. Bei Paniertem, Frikadellen und Wurst aufpassen.'],
    nuesse: ['Nüsse, pur', 'frei', 'Pure Nüsse sind glutenfrei. Bei Knabbermischungen liest du nach.'],
    basis: ['Salz, Zucker, Öl', 'frei', 'Salz, Zucker, Öl und reine einzelne Gewürze sind glutenfrei.'],
    buchweizen: ['Buchweizen', 'siegel', 'Von Natur aus glutenfrei und kein Weizen. Körner und Mehl am besten mit Siegel.'],
    amaranth: ['Amaranth', 'siegel', 'Von Natur aus glutenfrei. Mit Siegel kaufen, damit keine fremden Körner dabei sind.'],
    wurst: ['Wurst', 'siegel', 'Manche Wurst enthält Weizen. Zutatenliste lesen oder Siegel suchen.'],
    gewuerz: ['Gewürzmischungen', 'siegel', 'Mischungen können Weizenmehl enthalten. Einzelne reine Gewürze sind glutenfrei.'],
    chips: ['Chips mit Geschmack', 'siegel', 'Gewürzpulver kann Weizen enthalten. Zutatenliste lesen.'],
    eis: ['Eis', 'siegel', 'Eis kann Kekse enthalten. Und die normale Waffel hat Gluten. Lieber im Becher.'],
    pommesimbiss: ['Pommes vom Imbiss', 'siegel', 'Oft im gleichen Öl wie Paniertes frittiert. Nur wenn es eigenes Öl gibt.'],
    fertig: ['Fertiggerichte', 'siegel', 'Da steckt oft Mehl drin. Nur mit Siegel oder genau gelesener Zutatenliste.'],
    weizen: ['Weizen', 'gluten', 'Das bekannteste Getreide mit Gluten. Steckt in Brot, Nudeln, Kuchen.'],
    dinkel: ['Dinkel', 'gluten', 'Ein Verwandter vom Weizen. Enthält Gluten, auch wenn er gesund klingt.'],
    roggen: ['Roggen', 'gluten', 'Roggen enthält Gluten. Daraus ist dunkles Brot.'],
    gerste: ['Gerste', 'gluten', 'Gerste enthält Gluten. Auch als Gerstenmalz in Cornflakes, Malzbier und Riegeln.'],
    gruenkern: ['Grünkern', 'gluten', 'Grünkern ist unreif geernteter Dinkel. Enthält Gluten.'],
    emmer: ['Emmer', 'gluten', 'Ein Urgetreide, verwandt mit Weizen. Enthält Gluten.'],
    einkorn: ['Einkorn', 'gluten', 'Ein Urgetreide, verwandt mit Weizen. Enthält Gluten.'],
    kamut: ['Kamut', 'gluten', 'Kamut ist eine alte Weizensorte (Khorasan-Weizen). Enthält Gluten.'],
    triticale: ['Triticale', 'gluten', 'Eine Kreuzung aus Weizen und Roggen. Enthält Gluten.'],
    seitan: ['Seitan', 'gluten', 'Seitan ist fast reines Weizengluten. Sieht aus wie Fleisch.'],
    gerstenmalz: ['Gerstenmalz', 'gluten', 'Malz aus Gerste enthält Gluten. Steht oft klein in der Zutatenliste.'],
    malzbier: ['Malzbier', 'gluten', 'Malzbier wird aus Gerstenmalz gemacht.'],
    brot: ['Normales Brot und Brötchen', 'gluten', 'Aus Weizen, Roggen oder Dinkel. Es gibt sie aber auch glutenfrei mit Siegel.'],
    sossen: ['Viele Soßen', 'gluten', 'Viele Soßen werden mit Mehl angedickt. Mit Siegel gibt es sie glutenfrei.'],
    pizza: ['Normale Pizza', 'gluten', 'Der Teig ist aus Weizenmehl.'],
    breze: ['Normale Breze', 'gluten', 'Aus Weizenmehl. In Bayern gibt es sie auch glutenfrei.'],
  };
  const lexListe = () => { const o = []; for (const k in Z) o.push(['z:' + k, Z[k][0], Z[k][1], Z[k][5]]); for (const k in LEX) o.push(['l:' + k, ...LEX[k]]); return o; };

  // ---------- Rezepte: echt und einfach ----------
  // s: Mitmach-Schritte in der 3D-Küche. b: Aussehen. f: Fakt. m: Mengen. w: Anleitung.
  const R = {
    obstsalat: { n: 'Bunter Obstsalat', a: 'suess', z: ['apfel', 'banane', 'orange', 'beeren'], min: 10, s: [['schneiden', 'apfel'], ['schneiden', 'banane'], ['ruehren', '#f7c86a']], b: ['bunt', ['#e5383b', '#ffe680', '#f7931e', '#c2185b', '#fff3c4']], f: 'Obst ist von Natur aus glutenfrei. Ein Obstsalat geht immer!', m: ['1 Apfel', '1 Banane', '1 Orange', '1 Handvoll Beeren', '1 Spritzer Zitronensaft'], w: ['Wasch das Obst gründlich.', 'Schneide Apfel, Banane und Orange in kleine Stücke. Auf deinem eigenen Brett.', 'Gib die Beeren dazu und träufle etwas Zitronensaft darüber.', 'Vorsichtig mischen. Fertig!'] },
    pfannkuchen: { n: 'Pfannkuchen aus Reismehl', a: 'suess', z: ['reismehl', 'eier', 'milch'], min: 25, s: [['ruehren', '#f3e3b5'], ['pfanne', '#f3e3b5', 2]], b: ['stapel', '#e8b25a', '#c2185b'], f: 'Reismehl ist von Natur aus glutenfrei. Mit Siegel ist auch in der Mühle nichts hineingeraten.', m: ['150 g Reismehl (mit Siegel)', '2 Eier', '250 ml Milch', '1 Prise Salz', 'Öl für die Pfanne'], w: ['Verrühre Mehl, Eier, Milch und Salz zu einem glatten Teig.', 'Lass den Teig 10 Minuten ruhen.', 'Erhitze etwas Öl in der Pfanne. Am Herd hilft dir ein Erwachsener.', 'Gib eine Kelle Teig hinein. Ist der Rand goldbraun, wird gewendet.'] },
    puffer: { n: 'Kartoffelpuffer mit Apfelmus', a: 'herzhaft', z: ['kartoffel', 'zwiebel', 'eier', 'apfel'], min: 40, s: [['schneiden', 'zwiebel'], ['schneiden', 'kartoffel'], ['ruehren', '#e8d29a'], ['pfanne', '#e8d29a', 2]], b: ['puffer', '#d9a046', '#f3e2a0'], f: 'Kartoffeln sind kein Getreide und von Natur aus glutenfrei. Statt Mehl hält hier das Ei den Teig zusammen.', m: ['500 g Kartoffeln', '1 Zwiebel', '2 Eier', '1 Prise Salz', 'Öl zum Braten', 'Für das Apfelmus: 2 Äpfel und 1 Schluck Wasser'], w: ['Schäle die Kartoffeln und reibe sie fein. Schneide die Zwiebel klein.', 'Drück die Kartoffeln in einem sauberen Tuch aus.', 'Verrühre alles mit Eiern und Salz.', 'Brate kleine, flache Puffer in frischem Öl von beiden Seiten goldbraun.', 'Apfelmus: Äpfel klein schneiden, mit wenig Wasser weich kochen und zerdrücken.'] },
    milchreis: { n: 'Milchreis mit Zimt', a: 'suess', z: ['milchreis', 'milch'], min: 35, s: [['topf', '#fbf3de']], b: ['brei', '#fbf3de', ['#8a5a32', '#c2185b']], f: 'Reis ist von Natur aus glutenfrei. Milchreis mit Zimt ist ein Klassiker.', m: ['125 g Milchreis', '500 ml Milch', '1 EL Zucker', 'Zimt und Zucker zum Bestreuen'], w: ['Bring die Milch mit dem Zucker zum Kochen.', 'Rühr den Reis ein.', 'Lass ihn bei kleiner Hitze etwa 30 Minuten quellen. Oft umrühren!', 'Mit Zimt und Zucker bestreuen.'] },
    risotto: { n: 'Erbsen-Risotto', a: 'herzhaft', z: ['risottoreis', 'zwiebel', 'bruehe', 'erbsen', 'butter', 'kaese'], min: 30, s: [['schneiden', 'zwiebel'], ['topf', '#f2e6b8']], b: ['brei', '#efe1a8', ['#6dbb3c', '#ffffff']], f: 'Viele Gemüsebrühen sind mit Weizen gemacht. Nimm eine mit Glutenfrei-Siegel.', m: ['200 g Risottoreis', '1 Zwiebel', '750 ml heiße Gemüsebrühe (mit Siegel)', '150 g Erbsen', '30 g Butter', '40 g Parmesan'], w: ['Schneide die Zwiebel fein und dünste sie in Butter glasig.', 'Gib den Reis dazu und rühr kurz um.', 'Gieß nach und nach Brühe dazu und rühr oft um. Etwa 20 Minuten.', 'Erbsen dazu. Zum Schluss den Parmesan unterrühren.'] },
    ofenkartoffeln: { n: 'Ofenkartoffeln mit Kräuterquark', a: 'herzhaft', z: ['kartoffel', 'quark', 'milch', 'kraeuter'], min: 45, s: [['schneiden', 'kartoffel'], ['ruehren', '#fbfbf2'], ['ofen', 35]], b: ['kartoffeln', '#e0b25a', '#fbfbf2'], f: 'Naturquark ist glutenfrei. Bei Quark mit Zusätzen liest du die Zutatenliste.', m: ['600 g kleine Kartoffeln', '2 EL Öl', 'Salz', '250 g Quark', '2 EL Milch', '1 Bund Kräuter'], w: ['Heiz den Ofen auf 200 Grad vor.', 'Wasch die Kartoffeln und halbiere sie. Mit Öl und Salz aufs Blech.', 'Etwa 35 Minuten backen, bis sie goldbraun sind.', 'Verrühr Quark, Milch, gehackte Kräuter und etwas Salz.'] },
    muffins: { n: 'Schoko-Muffins', a: 'backen', z: ['gfmehl', 'kakao', 'backpulver', 'eier', 'butter', 'milch', 'schoko'], min: 35, s: [['ruehren', '#6b3f22'], ['ofen', 20]], b: ['muffins', '#6b3f22', '#f28db2'], f: 'Für Kuchen nimmst du eine glutenfreie Mehlmischung mit Siegel. Sie ist oft aus Reis-, Mais- und Kartoffelmehl.', m: ['200 g glutenfreie Mehlmischung', '2 EL Backkakao', '2 TL Backpulver (mit Siegel)', '100 g Zucker', '2 Eier', '100 g weiche Butter', '150 ml Milch', '50 g Schokotropfen (mit Siegel)'], w: ['Heiz den Ofen auf 180 Grad vor. Stell 12 Papierförmchen in ein Muffinblech.', 'Verrühre Butter, Zucker und Eier schaumig.', 'Misch Mehl, Kakao und Backpulver und rühr alles mit der Milch unter.', 'Schokotropfen unterheben und den Teig in die Förmchen füllen.', 'Etwa 20 Minuten backen.'] },
    hirsebrei: { n: 'Hirsebrei mit Apfel', a: 'suess', z: ['hirse', 'milch', 'apfel', 'honig'], min: 25, s: [['schneiden', 'apfel'], ['topf', '#f3dc8a']], b: ['brei', '#f3dc8a', ['#e5383b', '#8a5a32']], f: 'Hirse ist ein uraltes Getreide ohne Gluten. Mit Siegel sind keine fremden Körner dabei.', m: ['100 g Hirse (mit Siegel)', '300 ml Milch', '1 Apfel', '1 TL Honig', 'Zimt'], w: ['Spül die Hirse in einem Sieb mit heißem Wasser ab.', 'Koch sie mit der Milch auf und lass sie bei kleiner Hitze 15 bis 20 Minuten quellen.', 'Schneide den Apfel klein und rühr ihn unter.', 'Mit Zimt und Honig verfeinern.'] },
    reispfanne: { n: 'Bunte Reispfanne', a: 'herzhaft', z: ['reis', 'paprika', 'moehre', 'erbsen', 'eier', 'tamari'], min: 30, s: [['schneiden', 'paprika'], ['schneiden', 'moehre'], ['braten', '#f4f0e0']], b: ['pfanne', '#f4f0e0', ['#e8432f', '#f08a2c', '#6dbb3c', '#ffd84a']], f: 'Normale Sojasauce enthält oft Weizen. Tamari mit Glutenfrei-Siegel ist ohne Weizen.', m: ['200 g Reis (am besten vom Vortag)', '1 Paprika', '1 Möhre', '100 g Erbsen', '2 Eier', '2 EL Tamari-Sojasauce (mit Siegel)', 'Öl'], w: ['Koch den Reis nach Packung und lass ihn abkühlen.', 'Schneide Paprika und Möhre klein.', 'Brate das Gemüse in Öl an, dann den Reis dazu.', 'Schlag die Eier hinein und rühr, bis sie fest sind.', 'Mit Tamari würzen.'] },
    kaiserschmarrn: { n: 'Kaiserschmarrn', a: 'suess', z: ['gfmehl', 'eier', 'milch', 'butter'], min: 30, s: [['ruehren', '#f4dc96'], ['pfanne', '#f4dc96', 1], ['braten', '#e3b25a']], b: ['schmarrn', '#e3b25a', '#ffffff'], f: 'Ein bayerischer Klassiker! Mit glutenfreier Mehlmischung wird er genauso fluffig.', m: ['150 g glutenfreie Mehlmischung', '4 Eier', '250 ml Milch', '1 EL Zucker', '1 Prise Salz', '2 EL Butter', 'Puderzucker, nach Wunsch Rosinen'], w: ['Trenn die Eier. Schlag das Eiweiß steif.', 'Verrühr Eigelb, Milch, Mehl, Zucker und Salz. Den Eischnee vorsichtig unterheben.', 'Gib den Teig in die heiße Butter und back ihn, bis die Unterseite goldbraun ist.', 'Wenden und mit zwei Pfannenwendern in Stücke zupfen.', 'Mit Puderzucker bestäuben.'] },
    bolognese: { n: 'Spaghetti Bolognese', a: 'herzhaft', z: ['gfnudeln', 'hack', 'zwiebel', 'moehre', 'passata'], min: 35, s: [['schneiden', 'zwiebel'], ['schneiden', 'moehre'], ['topf', '#b5483a']], b: ['nudeln', '#f2d27a', '#b5483a'], f: 'Koch glutenfreie Nudeln immer in frischem Wasser. Nie im Wasser von normalen Nudeln.', m: ['250 g glutenfreie Spaghetti (mit Siegel)', '250 g frisches Hackfleisch', '1 Zwiebel', '1 Möhre', '1 Packung passierte Tomaten', 'Salz und Pfeffer'], w: ['Schneide Zwiebel und Möhre ganz klein.', 'Brate das Hackfleisch krümelig an und gib das Gemüse dazu.', 'Tomaten dazu und 15 Minuten köcheln lassen. Würzen.', 'Koch die Nudeln in frischem Salzwasser nach Packung.', 'Mit einem sauberen Löffel anrichten.'] },
    bananenbrot: { n: 'Bananenbrot mit Haferflocken', a: 'backen', z: ['banane', 'eier', 'butter', 'gfmehl', 'gfhafer', 'backpulver'], min: 70, s: [['schneiden', 'banane'], ['ruehren', '#e8c47a'], ['ofen', 50]], b: ['kasten', '#b5773a', '#ffe680'], f: 'Hafer nur mit Glutenfrei-Siegel! Normaler Hafer wird oft zusammen mit Weizen geerntet und gemahlen.', m: ['3 reife Bananen', '2 Eier', '80 g geschmolzene Butter', '60 g Zucker oder Honig', '150 g glutenfreie Mehlmischung', '80 g glutenfreie Haferflocken (mit Siegel)', '2 TL Backpulver (mit Siegel)'], w: ['Heiz den Ofen auf 175 Grad vor und leg eine Kastenform mit Backpapier aus.', 'Zerdrück die Bananen mit einer Gabel.', 'Verrühre sie mit Eiern, Butter und Zucker.', 'Misch Mehl, Haferflocken und Backpulver unter.', 'Etwa 50 Minuten backen. Stäbchenprobe machen!'] },
    polenta: { n: 'Polenta mit Tomatensoße', a: 'herzhaft', z: ['polenta', 'bruehe', 'passata', 'zwiebel', 'kaese'], min: 25, s: [['schneiden', 'zwiebel'], ['topf', '#f5cf45']], b: ['brei', '#f5cf45', ['#d63b2f', '#fff3c4']], f: 'Polenta ist aus Mais. Mais ist glutenfrei. Mit Siegel ist auch die Mühle sicher.', m: ['200 g Polenta (mit Siegel)', '800 ml Gemüsebrühe (mit Siegel)', '1 Zwiebel', '1 Packung passierte Tomaten', 'Etwas Käse zum Bestreuen'], w: ['Bring die Brühe zum Kochen und rühr die Polenta ein.', 'Lass sie unter Rühren quellen, bis sie dick ist. Schau auf die Packung.', 'Für die Soße: Zwiebel klein schneiden, andünsten, Tomaten dazu, 10 Minuten köcheln.', 'Polenta mit Soße und Käse servieren.'] },
    kartoffelsuppe: { n: 'Kartoffelsuppe', a: 'herzhaft', z: ['kartoffel', 'moehre', 'zwiebel', 'bruehe', 'kraeuter'], min: 35, s: [['schneiden', 'kartoffel'], ['schneiden', 'moehre'], ['topf', '#f0d27a']], b: ['brei', '#f0c05a', ['#43a047', '#f08a2c']], f: 'Suppen werden oft mit Mehl angedickt. Bei dir macht das die Kartoffel ganz von allein.', m: ['500 g Kartoffeln', '2 Möhren', '1 Zwiebel', '800 ml Gemüsebrühe (mit Siegel)', 'Frische Kräuter'], w: ['Schäl Kartoffeln und Möhren und schneide alles in Würfel.', 'Dünste die Zwiebel an, gib Gemüse und Brühe dazu.', 'Etwa 20 Minuten köcheln lassen.', 'Mit dem Kartoffelstampfer zerdrücken und Kräuter darüberstreuen.'] },
    galette: { n: 'Buchweizen-Pfannkuchen mit Käse', a: 'herzhaft', z: ['buchweizenmehl', 'eier', 'milch', 'kaese'], min: 30, s: [['ruehren', '#9a7656'], ['pfanne', '#9a7656', 1]], b: ['galette', '#8a6440', '#ffd04a'], f: 'Buchweizen ist gar kein Weizen. Er ist mit dem Rhabarber verwandt und glutenfrei.', m: ['150 g Buchweizenmehl (mit Siegel)', '2 Eier', '300 ml Milch', '1 Prise Salz', 'Geriebener Käse', 'Öl für die Pfanne'], w: ['Verrühr Mehl, Eier, Milch und Salz.', 'Lass den Teig 20 Minuten ruhen.', 'Back dünne Pfannkuchen in wenig Öl.', 'Streu Käse darauf und klapp sie zusammen.'] },
    crumble: { n: 'Apfel-Crumble', a: 'backen', z: ['apfel', 'gfhafer', 'gfmehl', 'butter'], min: 45, s: [['schneiden', 'apfel'], ['ruehren', '#e8cf96'], ['ofen', 30]], b: ['auflauf', '#e3b25a', '#e5383b'], f: 'Streusel aus glutenfreien Haferflocken werden schön knusprig. Hafer aber nur mit Siegel!', m: ['4 Äpfel', '1 TL Zimt', '80 g glutenfreie Haferflocken (mit Siegel)', '60 g glutenfreie Mehlmischung', '60 g kalte Butter', '50 g Zucker'], w: ['Heiz den Ofen auf 180 Grad vor.', 'Schneide die Äpfel klein und leg sie mit Zimt in eine Auflaufform.', 'Verknete Haferflocken, Mehl, Butter und Zucker zu Streuseln.', 'Streu sie über die Äpfel und back alles etwa 30 Minuten.'] },
    quinoasalat: { n: 'Quinoa-Salat', a: 'herzhaft', z: ['quinoa', 'tomate', 'paprika', 'kraeuter'], min: 25, s: [['topf', '#efe3c2'], ['schneiden', 'tomate'], ['ruehren', '#e8d8b0']], b: ['brei', '#efe3c2', ['#e53935', '#f4b400', '#43a047']], f: 'Quinoa kommt aus Südamerika und ist von Natur aus glutenfrei. Am besten mit Siegel kaufen.', m: ['150 g Quinoa (mit Siegel)', '300 ml Wasser', '1 Tomate', '1 Paprika', 'Kräuter', '2 EL Öl, Saft einer halben Zitrone, Salz'], w: ['Wasch die Quinoa in einem Sieb gründlich.', 'Koch sie im Wasser etwa 15 Minuten und lass sie abkühlen.', 'Schneide Tomate, Paprika und Kräuter klein.', 'Misch alles mit Öl, Zitronensaft und Salz.'] },
    haehnchen: { n: 'Knusper-Hähnchen', a: 'herzhaft', z: ['haehnchen', 'eier', 'gfcornflakes'], min: 35, s: [['schneiden', 'haehnchen'], ['ruehren', '#f2c14e'], ['ofen', 20]], b: ['nuggets', '#e3a43a'], f: 'Normale Cornflakes haben oft Gerstenmalz. Für die Panade nimmst du welche mit Glutenfrei-Siegel.', m: ['400 g Hähnchenbrust', '2 Eier', '80 g glutenfreie Cornflakes (mit Siegel)', 'Salz, Paprikapulver', 'Etwas Öl'], w: ['Heiz den Ofen auf 200 Grad vor.', 'Schneide das Fleisch in Streifen. Danach Brett und Hände gut waschen.', 'Zerbrösle die Cornflakes. Verquirl die Eier mit Salz und Paprika.', 'Fleisch erst ins Ei, dann in die Cornflakes. Aufs Blech legen.', 'Etwa 20 Minuten backen, bis es innen ganz durch ist.'] },
    pommes: { n: 'Ofen-Pommes', a: 'herzhaft', z: ['kartoffel'], min: 45, s: [['schneiden', 'kartoffel'], ['ofen', 30]], b: ['pommes', '#f2c14e'], f: 'Im Imbiss kommen Pommes oft ins gleiche Öl wie panierte Sachen. Aus deinem Ofen sind sie sicher.', m: ['800 g festkochende Kartoffeln', '2 EL Öl', 'Salz, Paprikapulver'], w: ['Heiz den Ofen auf 220 Grad vor.', 'Schneide die Kartoffeln in Stifte und tupf sie trocken.', 'Misch sie mit Öl und Gewürzen und verteil sie auf dem Blech.', 'Etwa 30 Minuten backen, zwischendurch wenden.'] },
    waffeln: { n: 'Waffeln', a: 'backen', ger: 'waffeleisen', z: ['gfmehl', 'backpulver', 'eier', 'milch', 'butter'], min: 30, s: [['ruehren', '#f3dc9a'], ['geraet', 'waffeleisen']], b: ['waffel', '#e6b25a', '#c2185b'], f: 'In einem Waffeleisen für normale Waffeln sitzt Gluten in den Ritzen. Darum gibt es ein eigenes.', m: ['200 g glutenfreie Mehlmischung', '1 TL Backpulver (mit Siegel)', '2 Eier', '250 ml Milch', '80 g geschmolzene Butter', '50 g Zucker'], w: ['Verrühr alle Zutaten zu einem glatten Teig.', 'Lass ihn 10 Minuten quellen.', 'Heiz dein eigenes Waffeleisen vor und fette es leicht ein.', 'Back die Waffeln goldbraun.'] },
    pizza: { n: 'Pizza Margherita', a: 'herzhaft', ger: 'pizzaofen', z: ['gfmehl', 'hefe', 'passata', 'kaese', 'kraeuter'], min: 60, s: [['ruehren', '#f3e6c4'], ['geraet', 'pizzaofen']], b: ['pizza'], f: 'In einem Ofen für normale Pizza liegt überall Weizenmehl. Darum ist ein eigener Pizzaofen so gut.', m: ['300 g glutenfreie Mehlmischung für Brot und Pizza', '1 Päckchen Trockenhefe', '250 ml lauwarmes Wasser', '1 EL Öl und 1 TL Salz', 'Passierte Tomaten, Mozzarella, Basilikum'], w: ['Verknete Mehl, Hefe, Wasser, Öl und Salz zu einem Teig.', 'Lass ihn zugedeckt 30 Minuten gehen.', 'Roll ihn auf Backpapier aus und bestreich ihn mit Tomaten.', 'Mit Käse belegen und im heißen Ofen etwa 12 Minuten backen.', 'Zum Schluss frisches Basilikum darauf.'] },
    smoothie: { n: 'Beeren-Bananen-Smoothie', a: 'trinken', ger: 'mixer', z: ['banane', 'beeren', 'joghurt', 'milch'], min: 5, s: [['schneiden', 'banane'], ['geraet', 'mixer']], b: ['glas', '#e86a9a'], f: 'Naturjoghurt ist glutenfrei. Bei Joghurt mit Müsli oder Keksen liest du genau nach.', m: ['1 Banane', '1 Handvoll Beeren', '150 g Naturjoghurt', '150 ml Milch'], w: ['Schneide die Banane in Stücke.', 'Gib alles in den Mixer.', 'Mix, bis es schön cremig ist.', 'In ein Glas füllen und gleich trinken.'] },
    toast: { n: 'Avocado-Toast', a: 'herzhaft', ger: 'toaster', z: ['gfbrot', 'avocado', 'tomate'], min: 10, s: [['schneiden', 'avocado'], ['geraet', 'toaster']], b: ['toast', '#e3b25a', '#8fbf4a'], f: 'Ein eigener Toaster ist wichtig: In einem normalen Toaster liegen Krümel mit Gluten.', m: ['2 Scheiben glutenfreies Brot', '1 reife Avocado', '1 Tomate', 'Salz und etwas Zitronensaft'], w: ['Toaste das Brot in deinem eigenen Toaster.', 'Zerdrück die Avocado mit Salz und Zitronensaft.', 'Streich sie aufs Brot.', 'Belege es mit Tomatenscheiben.'] },
    brot: { n: 'Glutenfreies Brot', a: 'backen', ger: 'brotback', z: ['gfmehl', 'hefe'], min: 180, s: [['ruehren', '#efe0c0'], ['geraet', 'brotback']], b: ['kasten', '#c98a4a', '#f4e6c8'], f: 'Mit deinem eigenen Brotbackautomaten backst du glutenfreies Brot ganz ohne fremde Krümel.', m: ['500 g glutenfreie Mehlmischung für Brot', '1 Päckchen Trockenhefe', '450 ml lauwarmes Wasser', '2 EL Öl', '1 TL Salz'], w: ['Gib zuerst Wasser und Öl in die Form, dann Mehl, Salz und Hefe.', 'Wähl das Programm für glutenfreies Brot.', 'Start drücken und warten. Das dauert etwa drei Stunden.', 'Lass das Brot vor dem Schneiden abkühlen.'] },
  };
  for (const k in R) R[k].id = k;
  const STARTREZ = ['obstsalat', 'pfannkuchen', 'puffer', 'milchreis'];
  const REIHE = ['risotto', 'ofenkartoffeln', 'muffins', 'hirsebrei', 'reispfanne', 'kaiserschmarrn', 'bolognese', 'bananenbrot', 'polenta', 'kartoffelsuppe', 'galette', 'crumble', 'quinoasalat', 'haehnchen', 'pommes'];
  const ARTEN = [['herzhaft', 'Herzhaft'], ['suess', 'Süß'], ['backen', 'Kuchen und Brot'], ['trinken', 'Zum Trinken']];

  // ---------- Küchengeräte und Ausbau ----------
  const GERAETE = {
    toaster: ['Eigener Toaster', 15, 'Nur für glutenfreies Brot. Keine fremden Krümel.', 'toast'],
    mixer: ['Standmixer', 20, 'Für Smoothies und cremige Sachen.', 'smoothie'],
    waffeleisen: ['Waffeleisen', 25, 'Ein eigenes, ohne Gluten in den Ritzen.', 'waffeln'],
    brotback: ['Brotbackautomat', 35, 'Backt glutenfreies Brot ganz von allein.', 'brot'],
    pizzaofen: ['Pizzaofen', 45, 'Dein eigener Steinofen, in dem nie Weizenmehl war.', 'pizza'],
    bretter: ['Bunte eigene Bretter', 8, 'Holzbretter haben Ritzen. Deine bunten Bretter sind nur für glutenfreies Essen.'],
    kraeuter: ['Kräutergarten', 10, 'Frische Kräuter am Fenster. Ab jetzt hast du immer Kräuter.'],
    lichter: ['Lichterkette', 8, 'Macht deine Küche gemütlich.'],
    schild: ['Leuchtschild', 12, 'Der Name deines Restaurants leuchtet an der Wand.'],
    tisch2: ['Zweiter Tisch', 30, 'Mehr Platz im Restaurant: zwei Gäste mehr pro Abend.'],
  };

  // ---------- Kreuzkontamination: Fragen von Gästen mit Zöliakie ----------
  const FRAGEN = [
    ['Kochst du meine Nudeln im gleichen Wasser wie normale Nudeln?', 'Nein, in frischem Wasser.', 'Ja, das spart Wasser.', 'Im Nudelwasser von normalen Nudeln schwimmt Gluten. Glutenfreie Nudeln kommen in frisches Wasser.'],
    ['Toastest du mein Brot im normalen Toaster?', 'Nein, im eigenen Toaster.', 'Ja, Krümel sind doch klein.', 'Schon Krümel sind zu viel. Darum gibt es einen eigenen Toaster.'],
    ['Nimmst du für meine Soße den Löffel aus dem Nudeltopf?', 'Nein, einen sauberen Löffel.', 'Ja, kurz abgewischt reicht.', 'Abwischen reicht nicht. Für glutenfreies Essen nimmt man saubere Löffel.'],
    ['Kommen meine Pommes in das Öl, in dem Schnitzel waren?', 'Nein, frisches Öl oder Ofen.', 'Ja, das Öl ist ja heiß.', 'Die Panade gibt Gluten ins Öl. Hitze ändert daran nichts.'],
    ['Schneidest du mein Essen auf dem Brett vom Weizenbrot?', 'Nein, auf meinem eigenen Brett.', 'Ja, ich klopfe es kurz ab.', 'In den Ritzen bleiben Krümel. Ein eigenes Brett ist sicher.'],
    ['Ist ein bisschen Mehl in meinem Essen schlimm?', 'Ja, auch wenig Gluten schadet.', 'Nein, ein bisschen geht.', 'Bei Zöliakie zählt schon eine kleine Menge. Darum ist Genauigkeit so wichtig.'],
    ['Darf ich Haferflocken essen?', 'Nur mit Glutenfrei-Siegel.', 'Ja, alle Haferflocken.', 'Normaler Hafer kommt oft mit Weizen in Berührung. Nur Hafer mit Siegel ist geeignet.'],
    ['Ist Dinkel glutenfrei?', 'Nein, Dinkel hat Gluten.', 'Ja, Dinkel ist gesund.', 'Dinkel ist ein Verwandter vom Weizen und enthält Gluten.'],
  ];
  const FAKTEN = ['Bei Zöliakie zählt schon eine kleine Menge Gluten. Darum sind eigene Bretter, Toaster und saubere Löffel so wichtig.', 'Die durchgestrichene Ähre auf der Packung heißt: glutenfrei.', 'In der Zutatenliste steht glutenhaltiges Getreide hervorgehoben, oft fett gedruckt.', 'Mehlstaub fliegt durch die Luft und landet überall. Darum bleibt Weizenmehl lieber zu.'];
  const MISSIONEN = ['Entdecke ein neues glutenfreies Lieblingsgericht.', 'Koch mit einem Erwachsenen ein Rezept aus deinem Rezeptbuch.', 'Such beim Einkaufen die durchgestrichene Ähre auf einer Packung.', 'Lies mit jemandem zusammen eine Zutatenliste. Findet ihr Gluten?', 'Erklär jemandem, warum ein eigenes Brett und ein eigener Toaster wichtig sind.', 'Denk dir ein glutenfreies Gericht aus und gib ihm einen Namen.'];

  // ---------- Mehr Abwechslung (Fragen, Fakten, Missionen, Lob): alles ohne Wiederholung, bis alles einmal dran war ----------
  // [Frage, richtige Antwort, falsche Antwort, Erklärung, zweite falsche Antwort (optional)]
  FRAGEN.push(
    ['Nimmst du für meine Nudeln das gleiche Sieb wie für normale Nudeln?', 'Nein, ein eigenes oder frisch gespültes Sieb.', 'Ja, kurz ausklopfen reicht.', 'Im Sieb bleiben kleine Nudelreste hängen. Ein eigenes oder gut gespültes Sieb ist sicher.'],
    ['Schneidest du mein Brot mit dem Messer vom Weizenbrot?', 'Nein, mit einem sauberen Messer.', 'Ja, das sieht doch sauber aus.', 'Am Messer kleben Krümel, auch wenn man sie kaum sieht.'],
    ['Holst du meine Butter aus der gleichen Dose wie für alle?', 'Nein, aus meiner eigenen Butterdose.', 'Ja, ein paar Krümel sind egal.', 'In gemeinsamer Butter landen Brotkrümel. Eine eigene Dose ist sicher.'],
    ['Machst du mein Essen zuerst oder zuletzt?', 'Zuerst, dann ist alles noch sauber.', 'Zuletzt, wenn alles andere fertig ist.', 'Wer glutenfrei zuerst kocht, hat saubere Töpfe, Bretter und Hände. Danach kommt der Rest.', 'Das ist ganz egal.'],
    ['Wäschst du dir die Hände, nachdem du normales Brot geschnitten hast?', 'Ja, bevor ich dein Essen anfasse.', 'Nein, die sind doch sauber.', 'An den Händen hängen Mehl und Krümel. Händewaschen schützt.'],
    ['Legst du Backpapier aufs Blech, wenn ich glutenfreie Pizza bekomme?', 'Ja, dann ist das Blech sicher.', 'Nein, das Blech ist ja heiß.', 'Auf Blechen können Reste von normalem Teig kleben. Backpapier schützt.'],
    ['Was heißt die durchgestrichene Ähre auf der Packung?', 'Das ist glutenfrei.', 'Das ist ein Bio-Siegel.', 'Die durchgestrichene Ähre ist das Glutenfrei-Siegel.', 'Da ist besonders viel Getreide drin.'],
    ['Wie erkennst du Gluten in der Zutatenliste?', 'Es ist hervorgehoben, zum Beispiel fett.', 'Gar nicht, das steht nie drauf.', 'Glutenhaltiges Getreide muss in der Zutatenliste hervorgehoben sein, oft fett gedruckt.', 'Es steht immer ganz unten.'],
    ['Ist Buchweizen eine Art Weizen?', 'Nein, er ist gar kein Weizen.', 'Ja, darum hat er Gluten.', 'Buchweizen heißt nur so. Er ist mit dem Rhabarber verwandt und von Natur aus glutenfrei.'],
    ['Ist Malzbier für mich okay?', 'Nein, darin ist Gerstenmalz.', 'Ja, Malz ist kein Getreide.', 'Malzbier wird aus Gerstenmalz gemacht, und Gerste enthält Gluten.'],
    ['Darf ich Popcorn essen?', 'Ja, pur ist es glutenfrei.', 'Nein, Popcorn ist aus Weizen.', 'Popcorn ist aus Mais. Bei fertigem Popcorn mit Geschmack liest man die Zutatenliste.'],
    ['Panierst du mein Schnitzel mit normalem Paniermehl?', 'Nein, mit glutenfreiem Paniermehl.', 'Ja, das ist ja nur außen.', 'Normales Paniermehl ist aus Weizenbrot. Es gibt glutenfreies, zum Beispiel aus Mais.'],
    ['Kann ich mein Eis in einer normalen Waffel essen?', 'Nein, lieber im Becher oder in einer glutenfreien Waffel.', 'Ja, Waffeln sind glutenfrei.', 'Normale Waffeln sind aus Weizenmehl. Im Becher oder mit glutenfreier Waffel ist es sicher.'],
    ['Ist Dinkelbrot besser für mich als Weizenbrot?', 'Nein, beide haben Gluten.', 'Ja, Dinkel ist glutenfrei.', 'Dinkel ist ein Verwandter vom Weizen und enthält genauso Gluten.'],
    ['Rührst du meine Soße mit Weizenmehl an?', 'Nein, mit Mais- oder Kartoffelstärke.', 'Ja, ein Löffel Mehl geht schon.', 'Soßen kann man mit Maisstärke oder Kartoffelstärke andicken. Die sind glutenfrei.'],
    ['Ist Sojasoße für mich sicher?', 'Nur glutenfreie, zum Beispiel Tamari mit Siegel.', 'Ja, Soja ist doch eine Bohne.', 'In normaler Sojasoße steckt oft Weizen. Tamari mit Siegel wird ohne Weizen gebraut.'],
    ['Mein Brot ist in Weizenkrümel gefallen. Und jetzt?', 'Lieber ein neues Stück nehmen.', 'Abpusten, dann ist es sicher.', 'Weizenkrümel kann man nicht wegpusten. Ein neues Stück ist sicher.'],
    ['Darf mein glutenfreies Brot mit in den Brotkorb zu den Brötchen?', 'Nein, es bekommt einen eigenen Teller.', 'Ja, Hauptsache, es liegt oben.', 'Brötchen krümeln. Auf einem eigenen Teller bleibt dein Brot sicher.'],
    ['Ist normales Geschirr aus der Spülmaschine für mich okay?', 'Ja, gespült ist es sauber.', 'Nein, ich brauche immer eigene Teller.', 'Was in der Spülmaschine oder gründlich mit Spüli gewaschen wurde, ist sauber genug.'],
    ['Backst du mein Brot gleich nach dem Weizenkuchen?', 'Erst putze ich und lüfte gut.', 'Ja, Mehlstaub ist schnell weg.', 'Mehlstaub schwebt eine Weile in der Luft und legt sich überall ab. Erst putzen, dann glutenfrei backen.'],
    ['Ist Kartoffelbrei glutenfrei?', 'Selbst gemacht aus Kartoffeln: ja.', 'Nein, Kartoffeln haben Gluten.', 'Kartoffeln sind glutenfrei. Bei Pulver aus der Tüte liest man die Zutatenliste.'],
    ['Brätst du meine Pfannkuchen in der Pfanne von den normalen?', 'Nur, wenn sie vorher gründlich gespült wurde.', 'Ja, ich wische sie kurz aus.', 'Auswischen reicht nicht. Gründlich spülen oder die glutenfreien Pfannkuchen zuerst braten.'],
    ['Ist Schokolade glutenfrei?', 'Pur meistens, mit Keks oder Waffel nicht.', 'Ja, jede Schokolade.', 'Reine Schokolade ist meist glutenfrei. Mit Keksstücken, Waffel oder Malz kann Gluten drin sein. Siegel oder Zutatenliste hilft.', 'Nein, nie.'],
    ['Ich möchte Pommes. Was fragst du in der Küche?', 'Ob es eigenes Öl ohne Paniertes gibt.', 'Nichts, Pommes sind immer sicher.', 'Pommes sind aus Kartoffeln. Aber im gleichen Öl wie Schnitzel werden sie unsicher.'],
    ['Ist Hirsebrei für mich okay?', 'Ja, Hirse ist glutenfrei.', 'Nein, Hirse ist wie Weizen.', 'Hirse ist von Natur aus glutenfrei. Mit Siegel sind keine fremden Körner dabei.'],
    ['Was bedeutet „glutenfrei“ auf einer Packung?', 'Es ist fast gar kein Gluten drin.', 'Es ist nur etwas weniger Gluten drin.', '„Glutenfrei“ darf nur draufstehen, wenn höchstens 20 Milligramm Gluten in einem Kilo sind. Das ist winzig wenig.'],
    ['Darf ich Haferkekse essen?', 'Nur mit Glutenfrei-Siegel.', 'Ja, Hafer ist immer okay.', 'Normale Haferkekse haben oft Weizenmehl, und normaler Hafer kommt mit Weizen in Berührung. Mit Siegel ist es sicher.'],
    ['Darf mein Würstchen auf den Grill neben die Brötchen?', 'Lieber in eine eigene Grillschale.', 'Ja, Hitze macht Gluten kaputt.', 'Hitze macht Gluten nicht kaputt. Eine eigene Grillschale schützt vor Krümeln.'],
    ['Kann ich Grießbrei essen?', 'Nur mit Maisgrieß, Hirse oder Reis.', 'Ja, Grieß ist kein Getreide.', 'Normaler Grieß ist aus Weizen. Mit Maisgrieß, Hirse oder Milchreis geht es glutenfrei.'],
    ['Darf ich ein Stück vom Geburtstagskuchen essen?', 'Nur, wenn er glutenfrei gebacken wurde.', 'Ja, ein kleines Stück geht.', 'Normaler Kuchen ist aus Weizenmehl. Ein glutenfreier Kuchen oder ein eigenes Stück von zu Hause ist sicher.'],
    ['Bekomme ich einen eigenen Löffel für die Marmelade?', 'Ja, sauber und nur für dich.', 'Nein, das Brotmesser geht auch.', 'Mit dem Brotmesser kommen Krümel ins Glas. Ein sauberer Löffel hält die Marmelade sicher.'],
    ['Darf ich Quinoa essen?', 'Ja, Quinoa ist glutenfrei.', 'Nein, Quinoa ist eine Weizensorte.', 'Quinoa ist ein Korn ohne Gluten. Am besten mit Siegel kaufen.'],
    ['Ist Couscous wie Reis?', 'Nein, Couscous ist aus Weizen.', 'Ja, das ist auch glutenfrei.', 'Couscous sieht aus wie kleine Körnchen, ist aber aus Hartweizen. Quinoa oder Hirse sind ein guter Tausch.'],
  );
  FAKTEN.push(
    'Gluten ist ein Eiweiß. Es steckt in Weizen, Roggen, Gerste und Dinkel.', 'Grünkern, Emmer, Einkorn und Kamut sind Verwandte vom Weizen. Sie enthalten auch Gluten.',
    'Reis, Mais, Kartoffeln, Hirse, Buchweizen, Quinoa und Amaranth sind von Natur aus glutenfrei.', 'Buchweizen heißt nur so. Er ist gar kein Weizen, sondern mit dem Rhabarber verwandt.',
    'Malz wird meistens aus Gerste gemacht. Darum sind Malzbier und Gerstenmalz nicht glutenfrei.', 'Normales Paniermehl ist aus Weizenbrot. Zerbröselte glutenfreie Cornflakes sind eine knusprige Panade.',
    'In normaler Sojasoße steckt oft Weizen. Tamari mit Siegel ist ein guter Tausch.', 'In Brühen, Würzmischungen und Fertigsoßen kann Weizenmehl versteckt sein. Zutatenliste lesen!',
    '„Glutenfrei“ darf nur auf Lebensmitteln stehen, in denen höchstens 20 Milligramm Gluten pro Kilo sind. Das ist winzig wenig.', 'Auch im Restaurant und beim Bäcker darf man immer fragen, was in einem Essen steckt.',
    'Gluten nennt man auch Klebereiweiß. Es macht Teig dehnbar. Darum backt man glutenfrei mit anderen Tricks.', 'Glutenfreies Brot schmeckt aufgetoastet oft besonders lecker.',
    'Glutenfreies Brot kann man prima einfrieren und Scheibe für Scheibe auftauen.', 'Ein eigenes Sieb für glutenfreie Nudeln ist eine gute Idee. In Sieben bleiben gern Reste hängen.',
    'Holzbretter und Holzlöffel haben Ritzen. Für glutenfreies Essen nimmt man am besten eigene.', 'Erst glutenfrei kochen, dann den Rest: So ist alles noch sauber.',
    'Backpapier auf dem Blech schützt glutenfreies Gebäck vor alten Teigresten.', 'Mehlstaub schwebt eine Weile in der Luft und legt sich überall ab. Darum bleibt Weizenmehl lieber zu.',
    'Eine eigene Butter, eigene Marmelade und ein eigener Aufstrich: So kommen keine Brotkrümel hinein.', 'Toast-Taschen helfen, wenn es keinen eigenen Toaster gibt. Das Brot bleibt darin geschützt.',
    'Hafer ist nur mit Glutenfrei-Siegel sicher. Normaler Hafer bekommt auf dem Feld oder in der Mühle Weizen ab.', 'Obst, Gemüse, Eier, Milch, Käse, pures Fleisch und purer Fisch sind von Natur aus glutenfrei.',
    'Reine Schokolade ist meist glutenfrei. Mit Keks, Waffel oder Crispies kann Gluten drin sein.', 'Bei Chips mit Geschmack lohnt ein Blick auf die Zutatenliste. Im Gewürz kann Weizen stecken.',
    'Popcorn ist aus Mais und pur glutenfrei.', 'Couscous und Bulgur sind aus Weizen. Quinoa und Hirse sind tolle glutenfreie Tauschpartner.',
    'Seitan sieht aus wie Fleisch, ist aber fast reines Weizengluten.', 'Polenta ist Maisgrieß. Damit gelingt ein glutenfreier Brei oder knusprige Schnitten.',
    'Aus Reismehl, Maismehl, Buchweizenmehl oder Kichererbsenmehl kann man glutenfrei backen.', 'Hitze macht Gluten nicht kaputt. Auch beim Backen und Braten bleibt es Gluten.',
    'Gespültes Geschirr aus der Spülmaschine ist sauber genug, auch für glutenfreies Essen.', 'Wer Brot geschnitten hat, wäscht sich vor dem glutenfreien Kochen die Hände.',
    'Ein eigener glutenfreier Snack in der Tasche ist bei Ausflügen und Geburtstagen eine gute Idee.', 'Pizza aus dem Pizzaofen: Auf dem Stein liegt oft Mehl. Glutenfreie Pizza braucht ein eigenes Blech.',
    'Einzelne reine Gewürze sind glutenfrei. Bei Gewürzmischungen liest man nach.', 'Die meiste Wurst ist glutenfrei, aber manche enthält Weizen. Zutatenliste lesen!',
    'Eis im Becher ist sicherer als in der normalen Waffel. Bei Eissorten mit Keks aufpassen.', 'Naturjoghurt ist glutenfrei. Bei Joghurt mit Müsli oder Keksen liest man nach.',
    'Die Deutsche Zöliakie-Gesellschaft hilft mit vielen Tipps rund ums glutenfreie Essen.', 'Glutenfrei kochen ist eine echte Fähigkeit. Je mehr du weißt, desto mehr leckere Sachen kannst du zaubern.',
  );
  MISSIONEN.push(
    'Schau im Supermarkt, wie viele Packungen mit durchgestrichener Ähre du findest.', 'Probier ein Getreide, das du noch nicht kennst: Hirse, Quinoa oder Buchweizen.',
    'Mach mit jemandem zusammen einen glutenfreien Snack für einen Ausflug.', 'Erklär jemandem, warum Buchweizen gar kein Weizen ist.',
    'Back etwas Glutenfreies und verschenke ein Stück.', 'Sortiere mit einem Erwachsenen deine glutenfreien Vorräte. Was ist noch da?',
    'Zeig jemandem, wo in der Zutatenliste das Gluten hervorgehoben ist.', 'Erfinde einen Namen für dein Lieblings-Frühstück.',
    'Frag in einem Café oder Restaurant mit einem Erwachsenen nach etwas Glutenfreiem.', 'Mal ein Bild von deinem Traum-Restaurant.',
    'Koch ein Rezept nach und verändere eine Zutat nach deinem Geschmack.', 'Lies mit jemandem zusammen ein Etikett von einer Packung, die du noch nicht kennst.',
    'Denk dir einen Zaubertrank aus Obst aus und gib ihm einen lustigen Namen.', 'Erzähl jemandem drei Lebensmittel, die von Natur aus glutenfrei sind.',
    'Deck den Tisch so, dass dein glutenfreies Brot einen eigenen Teller hat.', 'Probier ein Gemüse, das du lange nicht gegessen hast.',
  );
  // Fragen aus Laden und Lexikon dazu: Was darf ich? Was steht auf der Packung? Was nehme ich stattdessen?
  let FALLE = null;
  function alleFragen() {
    if (FALLE) return FALLE; const l = FRAGEN.slice(), stern = t => String(t).replace(/\*/g, ''), sorte = { Gersten: 'Gerste', Hartweizen: 'Hartweizen' };
    const KANN = ['{n}: Kann ich das essen?', '„{n}“: Ist das glutenfrei?', '{n}: Geht das für mich?'];
    lexListe().forEach(([k, n, kat, t], i) => {
      const f = KANN[i % KANN.length].replace('{n}', n);
      if (kat === 'frei') l.push([f, 'Ja, von Natur aus glutenfrei.', 'Nein, da ist Gluten drin.', t]);
      else if (kat === 'gluten') l.push([f, 'Nein, da steckt Gluten drin.', 'Ja, das ist glutenfrei.', t]);
      else l.push([f, 'Kommt drauf an: erst genau nachschauen.', 'Ja, immer, ohne nachzuschauen.', t, 'Nein, niemals.']);
    });
    const gl = Object.keys(Z).filter(k => Z[k][1] === 'gluten');
    for (const k in Z) {
      const [n, kat, , , , t, liste, tausch] = Z[k];
      if (liste && (liste.includes(',') || liste.includes('*')) && !l.some(f => f[0].includes(`„${stern(liste)}“`))) {
        const w = [...new Set((liste.match(/\*[^*]+\*/g) || []).map(x => { const y = x.slice(1, -1); return sorte[y] || y; }))];
        l.push([`Auf der Packung steht: „${stern(liste)}“. Ist da Gluten drin?`, w.length ? 'Ja, da ist Gluten drin.' : 'Nein, ich finde kein Gluten.', w.length ? 'Nein, alles sicher.' : 'Ja, da ist Gluten drin.', (w.length ? `Auf echten Packungen ist es hervorgehoben: ${w.join(', ')}. ` : '') + t]);
      }
      if (tausch && Z[tausch]) l.push([`${n}: Das darf ich nicht. Was nimmst du stattdessen?`, zn(tausch), '', `Statt ${n} passt ${zn(tausch)}. ${Z[tausch][5]}`, '', k]);
    }
    // Bei Tausch-Fragen kommen die falschen Antworten erst beim Fragen dazu: zwei andere Waren mit Gluten
    FALLE = l; FALLE.gl = gl; return l;
  }
  // Ziehen ohne Wiederholung: erst kommt alles einmal dran (gemischt), dann von vorn, nie direkt dasselbe wie zuletzt.
  const kenn = t => { let h = 5381; for (const c of String(t)) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  // ohne: Kennungen, die lieber noch warten sollen (wenn es noch anderes gibt)
  function ziehe(topf, liste, schl = x => x, ohne = []) {
    const d = D(), zg = d.zg ||= {}, l = zg[topf] ||= [], ks = liste.map(x => kenn(schl(x))); let frei = liste.filter((x, i) => !l.includes(ks[i]));
    if (!frei.length) { const letzt = l.filter(k => ks.includes(k)).pop(); zg[topf] = l.filter(k => !ks.includes(k)); frei = liste.filter((x, i) => ks[i] !== letzt); if (!frei.length) frei = liste; }
    const warte = frei.filter(x => !ohne.includes(kenn(schl(x)))), sonst = liste.filter(x => !ohne.includes(kenn(schl(x)))); if (warte.length) frei = warte; else if (ohne.length && sonst.length) frei = sonst;
    const x = frei[Math.floor(Math.random() * frei.length)]; zg[topf].push(kenn(schl(x))); if (zg[topf].length > 400) zg[topf].splice(0, zg[topf].length - 400); speichern(); return x;
  }
  // Restaurant-Frage: falsch Beantwortetes kommt nach ein paar anderen Fragen noch einmal, sonst immer etwas Neues
  function frageWahl() {
    const d = D(), alle = alleFragen(); d.fqz = (d.fqz || 0) + 1; d.fqn ||= [];
    const i = d.fqn.findIndex(([k, ab]) => ab <= d.fqz), nochmal = i >= 0 ? alle.find(f => kenn(f[0]) === d.fqn[i][0]) : null; if (i >= 0) d.fqn.splice(i, 1);
    const f = nochmal || ziehe('frage', alle, x => x[0], d.fqn.map(x => x[0]));
    if (f[5]) { const w = mische(alle.gl.filter(k => k !== f[5] && zn(k) !== f[1])).slice(0, 2).map(zn); return [f[0], f[1], w[0], f[3], w[1]]; }
    return f;
  }
  function frageErgebnis(f, ok) { const d = D(); d.fqn ||= []; if (!ok && !d.fqn.some(x => x[0] === kenn(f[0]))) d.fqn.push([kenn(f[0]), (d.fqz || 0) + 6]); if (d.fqn.length > 20) d.fqn.shift(); }
  // Schluss-Fakt: der Rezept-Fakt beim ersten Mal, danach wechselnde Küchen-Fakten
  function faktWahl(r) { const d = D(); d.rf ||= []; if (r?.f && !d.rf.includes(r.id)) { d.rf.push(r.id); return r.f; } return ziehe('fakt', FAKTEN); }
  // Mission: jeden Tag eine, die noch nicht dran war
  function missionWahl() { const d = D(), h = Math.floor(Date.now() / 864e5); if (d.mt !== h || !MISSIONEN.includes(d.mh)) { d.mt = h; d.mh = ziehe('mission', MISSIONEN); } return d.mh; }
  const LOBK = ['Selbst gemacht und glutenfrei. Meisterköchin!', 'Das duftet bis nach Bayern!', 'Du hast jede Zutat geprüft. Echte Gluten-Detektivin!', 'Wie im Restaurant. Nur besser.', 'Mmh! Tyson schnuppert schon ganz aufgeregt.', 'Sieht aus wie im Kochbuch!', 'Gekocht mit Wissen und ganz viel Herz.', 'Lecker, sicher und von dir gemacht.', 'Da läuft einem ja das Wasser im Mund zusammen!', 'Zauberhaft! Und kein Krümel Gluten drin.', 'Du wirst immer besser in der Küche.', 'Das hast du richtig schön angerichtet.'];
  const GASTLOB = ['Köstlich! Hier komme ich wieder her.', 'Das ist ja zauberhaft lecker!', 'Mmh! Mein Kompliment an die Köchin.', 'So gut! Und ich kann alles essen.', 'Das schmeckt wie bei meiner Oma, nur glutenfrei!', 'Ich esse bis zum letzten Bissen.', 'Ich erzähle allen von deinem Restaurant!', 'Wunderbar! Hier fühle ich mich wohl.', 'Was für ein Genuss!', 'Sogar der Teller sieht glücklich aus.', 'Hmm, darf ich das Rezept haben?', 'Das war das Beste heute.'];
  const GASTOK = ['Wie schön! Bei dir fühle ich mich sicher.', 'Genau so! Du kennst dich richtig gut aus.', 'Super, dann kann ich ganz entspannt essen.', 'Toll! Du denkst an alles.', 'Danke! Das ist mir so wichtig.'];
  const GASTNEIN = ['Gut, dass wir darüber reden.', 'Kein Problem, jetzt weißt du es.', 'Schön, dass wir das zusammen klären.', 'Danke fürs Nachfragen. So lernen wir beide.', 'Alles gut! Fragen ist immer richtig.'];

  // ---------- Spielstand ----------
  function D() { const d = Herz.daten(ID); if (!d.v) Object.assign(d, { v: { ...START }, fr: [...STARTREZ], gk: {}, ge: [], er: [], rs: { n: 0, geld: 0 }, det: 0, lx: [] }); return d; }
  const hat = (d, z) => (z === 'kraeuter' && d.ge.includes('kraeuter')) || (d.v[z] || 0) > 0;
  const fehlt = (d, r) => r.z.filter(z => !hat(d, z));
  const rezept = id => { if (id && id[0] === '~') { const e = D().er[+id.slice(1)]; return e && erfRezept(e, id); } return R[id]; };
  const gekocht = d => Object.keys(d.gk).filter(k => d.gk[k] > 0 && rezept(k));
  function entdecke(d) { const n = REIHE.find(id => !d.fr.includes(id)); if (n) d.fr.push(n); return n; }
  const ich = () => S.wer === 'paulina' ? 'du' : 'Paulina';

  // ---------- 3D: kleine Modelle ----------
  const koernig = (q, c, n = 90) => { la(q, '#f7f2e8', [[.02, .02], [.4, .03], [.7, .36], [.65, .38], [.4, .12], [.02, .12]], [0, 0, 0]); for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt(i / n) * .58; sp(q, c, .07, [Math.cos(a) * r, .36 + (1 - r * r * 2.4) * .16, Math.sin(a) * r], [1, .7, 1.2]); } };
  const ESSEN = k => (window.essen && window.essen[k]) || (q => sp(q, '#cccccc', .4, [0, .4, 0]));
  function zeilen(c, t, b) { const w = String(t).split(' '), o = []; let z = ''; for (const s of w) { const p = z ? z + ' ' + s : s; if (c.measureText(p).width > b && z) { o.push(z); z = s; } else z = p; } o.push(z); return o; }
  function rund(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  const GETREIDE = new Set(['weizenmehl', 'dinkelmehl', 'hafer', 'nudeln', 'couscous', 'bulgur', 'paniermehl', 'cornflakes', 'roggenbrot', 'kekse', 'muesliriegel']);
  const ETI = {};
  function etikett(id) {
    return ETI[id] ||= (() => {
      const [n, kat, , , f] = Z[id]; const t = K.tex(256, 320, (c, w, h) => {
        c.fillStyle = f; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; rund(c, 14, 62, w - 28, 136, 18); c.fill(); c.fillStyle = '#1d2b53'; c.textAlign = 'center'; c.font = '900 29px Nunito, sans-serif';
        const zl = zeilen(c, n, w - 46); zl.forEach((s, i) => c.fillText(s, w / 2, 140 - (zl.length - 1) * 15 + i * 30));
        if (kat === 'siegel') aehreC(c, w / 2, 255, 46, 1); else if (GETREIDE.has(id)) aehreC(c, w / 2, 255, 40, 0); else { c.fillStyle = '#ffffff55'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(40 + i * 44, 262, 12, 0, 7); c.fill(); } }
      }); return new T.MeshStandardMaterial({ map: t, roughness: .55 });
    })();
  }
  const PACK = { gfmehl: 'tuete', reismehl: 'tuete', buchweizenmehl: 'tuete', hirse: 'karton', polenta: 'karton', quinoa: 'karton', gfhafer: 'karton', gfnudeln: 'karton', gfbrot: 'tuete', gfcornflakes: 'karton', reis: 'karton', milchreis: 'karton', risottoreis: 'karton', weizenmehl: 'tuete', dinkelmehl: 'tuete', hafer: 'karton', nudeln: 'karton', couscous: 'karton', bulgur: 'karton', paniermehl: 'tuete', cornflakes: 'karton', roggenbrot: 'tuete', backpulver: 'klein', kakao: 'dose', schoko: 'tuete', hefe: 'klein', bruehe: 'glas', passata: 'flasche', tamari: 'flasche', honig: 'glas', sojasauce: 'flasche', bruehe2: 'glas', sossenbinder: 'dose', kekse: 'karton', muesliriegel: 'karton', joghurt: 'becher', quark: 'becher', knusperjoghurt: 'becher', milch: 'tetra', erbsen: 'tuete' };
  function packung(q, id) {
    const art = PACK[id], f = Z[id][4], lab = (w, h, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), etikett(id)); m.position.set(0, y, z); m.geometry.userData.own = true; q.add(m); };
    if (art === 'tuete') { bx(q, f, [.72, 1.02, .34], [0, .51, 0], undefined, .05); bx(q, K.shade ? K.shade(f, -.08) : f, [.74, .14, .2], [0, 1.06, 0], undefined, .03); lab(.64, .8, .5, .175); }
    else if (art === 'karton') { bx(q, f, [.76, 1.04, .3], [0, .52, 0], undefined, .03); lab(.68, .85, .52, .155); }
    else if (art === 'klein') { bx(q, f, [.6, .7, .14], [0, .35, 0], undefined, .03); lab(.52, .62, .35, .075); }
    else if (art === 'dose') { cy(q, f, [.32, .32, .78, 28], [0, .39, 0]); cy(q, K.STEEL, [.33, .33, .06, 28], [0, .8, 0]); lab(.42, .52, .4, .33); }
    else if (art === 'glas') { cy(q, M('#e8f4f2', { roughness: .1 }), [.3, .3, .62, 28], [0, .31, 0]); cy(q, f, [.27, .27, .5, 24], [0, .3, 0]); cy(q, f === '#f4b400' ? '#e0a10a' : '#3d7f3a', [.32, .32, .14, 28], [0, .68, 0]); lab(.4, .42, .32, .31); }
    else if (art === 'flasche') { cy(q, f, [.22, .24, .8, 24], [0, .4, 0]); cy(q, f, [.08, .2, .2, 20], [0, .9, 0]); cy(q, '#c62828', [.09, .09, .12, 16], [0, 1.05, 0]); lab(.3, .44, .42, .245); }
    else if (art === 'becher') { la(q, '#ffffff', [[.001, 0], [.26, 0], [.33, .5], [.35, .52], [.001, .52]], [0, 0, 0]); cy(q, f === '#ffffff' ? '#7fb3d5' : f, [.36, .36, .03, 28], [0, .53, 0]); lab(.36, .3, .27, .31); }
    else if (art === 'tetra') { bx(q, '#ffffff', [.5, .9, .5], [0, .45, 0], undefined, .02); ex(q, '#ffffff', [[-.25, 0], [.25, 0], [0, .22]], .5, 0, [0, .9, 0]); bx(q, '#ffffff', [.5, .08, .04], [0, 1.15, 0]); lab(.46, .62, .45, .255); }
    return q;
  }
  function aehren(q, c, grannen) { for (let k = 0; k < 3; k++) { const g = new T.Group(); cy(g, '#c9a24a', [.018, .022, 1.2, 6], [0, .6, 0]); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { sp(g, c, .07, [s * .055, 1.05 + i * .085, 0], [.7, 1.2, .7], [0, 0, s * .4]); if (grannen) cy(g, c, [.006, .006, .38, 4], [s * .12, 1.24 + i * .085, 0], [0, 0, s * .35]); } sp(g, c, .06, [0, 1.66, 0], [.7, 1.3, .7]); g.rotation.z = (k - 1) * .28; g.position.x = (k - 1) * .12; q.add(g); } }
  const BILD = {
    apfel: q => { ESSEN('apfel')(q); const b = new T.Group(); ESSEN('apfel')(b); b.position.set(.62, 0, .1); b.scale.setScalar(.85); q.add(b); },
    banane: q => { for (let i = 0; i < 3; i++) { to(q, '#ffd84a', [.5, .11, 1.7], [-.05 + i * .06, .62 + i * .03, i * .14 - .14], [0, 0, 2.3 + i * .08]); } sp(q, '#6b4a1e', .07, [.24, 1.02, 0]); },
    beeren: q => { bx(q, '#8fc3e8', [1, .26, .7], [0, .13, 0], undefined, .04); for (let i = 0; i < 26; i++) sp(q, i % 3 ? '#c2185b' : '#3949ab', .11, [-.4 + (i % 7) * .135, .3 + (i % 2) * .05, -.24 + Math.floor(i / 7) * .16]); },
    orange: q => { for (const [x, s] of [[-.3, 1], [.35, .85]]) { sp(q, M('#f7931e', { roughness: .7 }), .4 * s, [x, .4 * s, 0]); sp(q, '#4f8a2b', .07, [x, .8 * s, 0]); } },
    tomate: q => { for (const [x, s] of [[-.3, 1], [.36, .82]]) { sp(q, M('#e53935', { roughness: .3 }), .38 * s, [x, .34 * s, 0], [1, .85, 1]); for (let i = 0; i < 5; i++) cp(q, '#3f8a34', [.025, .12], [x + Math.cos(i * 1.26) * .07, .64 * s, Math.sin(i * 1.26) * .07], [Math.sin(i * 1.26) * 1.3, 0, -Math.cos(i * 1.26) * 1.3]); } },
    kartoffel: q => ESSEN('kartoffel')(q), moehre: q => ESSEN('moehre')(q), kaese: q => ESSEN('kaese')(q), schnitzel: q => ESSEN('schnitzel')(q),
    zwiebel: q => { for (const [x, s] of [[-.3, 1], [.35, .85]]) { la(q, M('#d9a066', { roughness: .6 }), [[.001, 0], [.2, .03], [.38, .25], [.36, .5], [.15, .72], [.04, .85], [.001, .86]].map(([a, b]) => [a * s, b * s]), [x, 0, 0]); cy(q, '#7aa84a', [.02, .03, .25, 6], [x, .95 * s, 0]); } },
    paprika: q => { for (let i = 0; i < 4; i++) sp(q, M('#e8432f', { roughness: .25 }), .26, [Math.cos(i * 1.57) * .13, .36, Math.sin(i * 1.57) * .13], [1, 1.35, 1]); cy(q, '#3f8a34', [.04, .05, .22, 8], [0, .78, 0]); },
    avocado: q => { sp(q, M('#3d5a1e', { roughness: .8 }), .32, [-.25, .38, 0], [1, 1.3, .9]); sp(q, '#c5d96a', .3, [.35, .3, 0], [1, 1.25, .35]); sp(q, '#7a4c28', .13, [.35, .26, .08]); },
    kraeuter: q => { la(q, '#c96a3c', [[.001, 0], [.3, 0], [.38, .45], [.001, .45]], [0, 0, 0]); for (let i = 0; i < 30; i++) { const a = i * 2.4, r = .08 + (i % 5) * .05; sp(q, i % 2 ? '#43a047' : '#66bb6a', .1, [Math.cos(a) * r, .55 + (i % 4) * .12, Math.sin(a) * r], [1, .5, 1.4], [a, 0, .5]); } },
    eier: q => { bx(q, '#d9c7a6', [1, .22, .66], [0, .11, 0], undefined, .04); for (let i = 0; i < 6; i++) sp(q, i % 2 ? '#f6e3cb' : '#ffffff', .15, [-.32 + (i % 3) * .32, .32, i < 3 ? -.15 : .15], [1, 1.25, 1]); },
    butter: q => { bx(q, '#ffe08a', [.85, .36, .46], [0, .18, 0], undefined, .05); bx(q, '#f4f1e6', [.5, .38, .48], [.2, .19, 0], undefined, .05); bx(q, '#2e7d32', [.3, .2, .02], [.2, .2, .25], undefined, .01); },
    hack: q => { bx(q, '#f4f4f0', [1, .1, .7], [0, .05, 0], undefined, .03); sp(q, M('#c4544f', { roughness: .9, art: 'fels' }), .4, [0, .14, 0], [1.1, .3, .75]); },
    haehnchen: q => { bx(q, '#f4f4f0', [1, .1, .7], [0, .05, 0], undefined, .03); for (const x of [-.2, .22]) sp(q, '#f2c6a8', .26, [x, .15, 0], [1.4, .35, .8], [0, x, 0]); },
    reis: q => koernig(q, '#ffffff'), milchreis: q => koernig(q, '#fffaf0'), risottoreis: q => koernig(q, '#fff3dc'),
  };
  const LEXB = {
    mais: q => ESSEN('mais')(q), fisch: q => ESSEN('fisch')(q), pizza: q => ESSEN('pizza')(q), breze: q => ESSEN('breze')(q), brot: q => ESSEN('brot')(q),
    fleisch: q => { sp(q, M('#b5483a', { roughness: .8 }), .45, [0, .14, 0], [1.3, .3, .9]); sp(q, '#f4e6d4', .12, [.35, .2, .1], [1.5, .4, .6]); },
    nuesse: q => { la(q, '#c99b5f', [[.001, 0], [.4, 0], [.6, .3], [.001, .14]], [0, 0, 0]); for (let i = 0; i < 18; i++) sp(q, i % 2 ? '#a8743f' : '#d9a35c', .1, [Math.cos(i * 2.4) * Math.sqrt(i / 18) * .4, .3, Math.sin(i * 2.4) * Math.sqrt(i / 18) * .4], [1.3, .8, 1]); },
    basis: q => { cy(q, '#ffffff', [.16, .18, .5, 20], [-.3, .25, 0]); cy(q, K.STEEL, [.16, .16, .1, 20], [-.3, .55, 0]); cy(q, M('#d9b53a', { roughness: .1 }), [.2, .2, .7, 20], [.25, .35, 0]); cy(q, '#d9b53a', [.07, .14, .2, 12], [.25, .8, 0]); },
    buchweizen: q => koernig(q, '#8a6a4a'), amaranth: q => koernig(q, '#f2dca8', 140),
    wurst: q => { cp(q, M('#c0675a', { roughness: .4 }), [.18, .9], [0, .2, 0], [0, 0, 1.57]); for (let i = 0; i < 3; i++) cy(q, '#e8a59a', [.17, .17, .03, 20], [.6 + i * .08, .2, .3], [0, 0, 1.57]); },
    gewuerz: q => { for (let i = 0; i < 3; i++) { cy(q, M('#e8f4f2', { roughness: .1 }), [.16, .16, .5, 18], [-.38 + i * .38, .25, 0]); cy(q, ['#c0392b', '#e8a92a', '#5d4037'][i], [.14, .14, .4, 18], [-.38 + i * .38, .22, 0]); cy(q, '#2e3440', [.17, .17, .1, 18], [-.38 + i * .38, .55, 0]); } },
    chips: q => { bx(q, '#e53935', [.8, 1, .25], [0, .5, 0], undefined, .1); for (let i = 0; i < 6; i++) sp(q, '#f2c14e', .12, [Math.cos(i) * .3, 1.05 + (i % 2) * .05, .05], [1.2, .2, 1]); },
    eis: q => { const k = new T.Group(); cy(k, M('#d9a35c', { roughness: .7, art: 'fels' }), [.25, .02, .8, 18], [0, .4, 0]); sp(k, '#f8bbd0', .26, [0, .86, 0]); sp(k, '#fff3c4', .22, [0, 1.15, 0]); q.add(k); },
    pommesimbiss: q => { bx(q, '#e53935', [.5, .5, .32], [0, .25, 0], undefined, .04); for (let i = 0; i < 14; i++) bx(q, '#f2c14e', [.06, .55, .06], [-.18 + (i % 7) * .06, .62, -.07 + Math.floor(i / 7) * .12], [0, 0, (i % 3 - 1) * .15], .015); },
    fertig: q => { bx(q, '#3949ab', [1, .25, .7], [0, .125, 0], undefined, .04); bx(q, '#ffffff', [.6, .02, .4], [0, .26, 0], undefined, .01); sp(q, '#e8a92a', .2, [0, .3, 0], [1.4, .3, 1]); },
    weizen: q => aehren(q, '#e3b350'), dinkel: q => aehren(q, '#c99a55'), roggen: q => aehren(q, '#a8865a', 1), gerste: q => aehren(q, '#e7c46a', 1), gruenkern: q => aehren(q, '#9bb35a'), emmer: q => aehren(q, '#b98a55', 1), einkorn: q => aehren(q, '#d8b06a', 1), kamut: q => aehren(q, '#e9c37a'), triticale: q => aehren(q, '#c4a060', 1),
    seitan: q => { bx(q, '#f4f4f0', [1, .08, .7], [0, .04, 0], undefined, .03); bx(q, M('#a8743f', { roughness: .9, art: 'fels' }), [.7, .3, .45], [0, .23, 0], undefined, .12); },
    gerstenmalz: q => { koernig(q, '#c98a3c', 60); }, malzbier: q => { cy(q, M('#3a1f14', { roughness: .1 }), [.2, .22, .9, 20], [0, .45, 0]); cy(q, '#3a1f14', [.07, .18, .25, 16], [0, 1.02, 0]); bx(q, '#f2c14e', [.34, .3, .02], [0, .45, .21], undefined, .01); },
    sossen: q => { la(q, '#ffffff', [[.001, 0], [.3, 0], [.4, .3], [.001, .3]], [0, 0, 0]); cy(q, '#8d5a3b', [.37, .37, .02, 24], [0, .27, 0]); cp(q, '#ffffff', [.05, .3], [.45, .25, 0], [0, 0, 1.2]); },
  };
  function ding(id) { const q = new T.Group(); if (BILD[id]) BILD[id](q); else if (PACK[id]) packung(q, id); else ESSEN(id)(q); return q; }
  function lexModell(k) { const q = new T.Group(); if (k.startsWith('z:')) return ding(k.slice(2)); (LEXB[k.slice(2)] || ESSEN(k.slice(2)))(q); return q; }

  // ---------- Gerichte in 3D ----------
  const teller = (q, r = .7) => { la(q, '#fbfbf7', [[.001, .0], [r * .62, 0], [r * .66, .03], [r, .08], [r * 1.02, .1], [r * .98, .1], [r * .64, .055], [.001, .055]], [0, 0, 0]); to(q, '#e88aa8', [r * .97, .012], [0, .1, 0], [PI / 2, 0, 0]); };
  const schale = (q, fill) => { la(q, '#fbfbf7', [[.001, 0], [.26, 0], [.28, .02], [.44, .2], [.5, .38], [.48, .39], [.42, .22], [.26, .09], [.001, .09]], [0, 0, 0]); to(q, '#e88aa8', [.49, .015], [0, .385, 0], [PI / 2, 0, 0]); if (fill) cy(q, fill, [.45, .38, .1, 28], [0, .31, 0]); };
  const GF = {
    bunt: (q, [c]) => { schale(q, '#fff3c4'); for (let i = 0; i < 30; i++) { const a = i * 2.4, r = Math.sqrt(i / 30) * .36; bx(q, c[i % c.length], [.1, .08, .1], [Math.cos(a) * r, .37 + (1 - r) * .04, Math.sin(a) * r], [a, a * 2, 0], .025); } },
    stapel: (q, [c1, c2]) => { teller(q); for (let i = 0; i < 4; i++) cy(q, M(c1, { roughness: .7 }), [.42, .42, .06, 30], [0, .1 + i * .065, 0], [0, 0, (i % 2 - .5) * .04]); sp(q, '#c98a3c', .3, [0, .36, 0], [1, .12, 1]); for (let i = 0; i < 6; i++) sp(q, c2, .06, [Math.cos(i) * .18, .4, Math.sin(i) * .18]); },
    puffer: (q, [c1, c2]) => { teller(q); for (const [x, z] of [[-.25, .12], [.2, .2], [0, -.22]]) cy(q, M(c1, { roughness: .9, art: 'fels' }), [.24, .24, .07, 20], [x, .12, z], [.06, 0, .05]); sp(q, c2, .18, [.36, .12, -.28], [1, .45, 1]); },
    brei: (q, [c1, tops]) => { schale(q, c1); for (let i = 0; i < 24; i++) { const a = i * 2.4, r = Math.sqrt(i / 24) * .36; sp(q, i % 3 ? K.shade(c1, -.03) : c1, .07, [Math.cos(a) * r, .36, Math.sin(a) * r], [1, .4, 1]); } (tops || []).forEach((t, k) => { for (let i = 0; i < 6; i++) sp(q, t, .045, [Math.cos(i * 1.05 + k) * (.12 + k * .08), .39, Math.sin(i * 1.05 + k) * (.12 + k * .08)]); }); },
    muffins: (q, [c1, c2]) => { teller(q); for (const [x, z] of [[-.25, .14], [.25, .14], [0, -.22]]) { la(q, c2, [[.001, 0], [.13, 0], [.18, .2], [.17, .21], [.001, .21]], [x, .06, z]); sp(q, M(c1, { roughness: .9 }), .19, [x, .28, z], [1, .72, 1]); for (let i = 0; i < 4; i++) sp(q, '#2b160a', .025, [x + Math.cos(i * 1.6) * .1, .36, z + Math.sin(i * 1.6) * .1]); } },
    kasten: (q, [c1, c2]) => { bx(q, M('#c99b5f', { art: 'holz' }), [1.3, .06, .62], [0, .03, 0], undefined, .02); bx(q, M(c1, { roughness: .8 }), [.8, .38, .42], [-.15, .25, 0], undefined, .14); for (let i = 0; i < 2; i++) { bx(q, c1, [.07, .34, .4], [.38 + i * .14, .23, 0], [0, 0, -.12 - i * .1], .03); bx(q, c2, [.072, .28, .34], [.38 + i * .14, .23, 0], [0, 0, -.12 - i * .1], .02); } },
    nudeln: (q, [c1, c2]) => { teller(q); for (let i = 0; i < 16; i++) to(q, c1, [.14 + (i % 4) * .05, .022], [Math.sin(i) * .12, .12 + i * .006, Math.cos(i * 2) * .12], [1.57 + Math.sin(i * 3) * .4, Math.cos(i) * .3, 0]); sp(q, c2, .22, [0, .22, 0], [1, .38, 1]); for (let i = 0; i < 5; i++) sp(q, '#fff3c4', .04, [Math.cos(i * 1.3) * .1, .28, Math.sin(i * 1.3) * .1]); sp(q, '#43a047', .05, [.05, .3, 0], [1.4, .3, .8]); },
    kartoffeln: (q, [c1, c2]) => { teller(q); for (let i = 0; i < 6; i++) sp(q, M(c1, { roughness: .8 }), .14, [Math.cos(i * 1.05) * .36, .11, Math.sin(i * 1.05) * .36], [1, .65, 1]); sp(q, c2, .2, [0, .12, 0], [1, .45, 1]); for (let i = 0; i < 7; i++) sp(q, '#43a047', .025, [Math.cos(i) * .1, .2, Math.sin(i) * .1]); },
    pfanne: (q, [c1, cs]) => { teller(q); sp(q, c1, .42, [0, .06, 0], [1, .34, 1]); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(i / 26) * .34; bx(q, cs[i % cs.length], [.07, .06, .07], [Math.cos(a) * r, .2 - r * .18, Math.sin(a) * r], [a, a, 0], .02); } },
    schmarrn: (q, [c1, c2]) => { teller(q); for (let i = 0; i < 14; i++) { const a = i * 2.4, r = Math.sqrt(i / 14) * .34; bx(q, M(c1, { roughness: .9 }), [.16, .09, .12], [Math.cos(a) * r, .13 + (i % 3) * .04, Math.sin(a) * r], [a, a * 1.3, a * .7], .04); } for (let i = 0; i < 20; i++) sp(q, c2, .02, [Math.cos(i * 2.1) * .3 * Math.random(), .26, Math.sin(i * 2.1) * .3]); },
    waffel: (q, [c1, c2]) => { teller(q); for (const [x, r] of [[-.17, .2], [.2, -.3]]) { const w = new T.Group(); cy(w, M(c1, { roughness: .7 }), [.3, .3, .07, 28], [0, 0, 0]); for (let i = -2; i <= 2; i++) { bx(w, K.shade(c1, .06), [.5, .03, .03], [0, .045, i * .1], undefined, .01); bx(w, K.shade(c1, .06), [.03, .03, .5], [i * .1, .045, 0], undefined, .01); } w.position.set(x, .12 + (x > 0) * .05, 0); w.rotation.set(x > 0 ? .1 : 0, r, 0); q.add(w); } for (let i = 0; i < 5; i++) sp(q, c2, .05, [.2 + Math.cos(i) * .1, .25, Math.sin(i) * .1]); },
    pizza: q => ESSEN('pizza')(q),
    glas: (q, [c1]) => { cy(q, c1, [.2, .17, .6, 24], [0, .31, 0]); cy(q, M('#e8f4f2', { roughness: .05, transparent: true, opacity: .35 }), [.23, .2, .7, 24], [0, .35, 0]); cy(q, '#ef5d60', [.022, .022, .8, 8], [.06, .7, 0], [0, 0, -.25]); sp(q, '#c2185b', .07, [-.15, .72, .1]); bx(q, '#ffd84a', [.22, .04, .1], [.18, .7, 0], [0, 0, .5], .02); },
    toast: (q, [c1, c2]) => { teller(q); for (const [x, r] of [[-.2, .2], [.22, -.25]]) { bx(q, M(c1, { roughness: .9 }), [.38, .06, .38], [x, .12, 0], [0, r, 0], .06); bx(q, c2, [.3, .03, .3], [x, .16, 0], [0, r, 0], .05); for (let i = 0; i < 2; i++) cy(q, '#e53935', [.07, .07, .02, 14], [x + (i - .5) * .12, .19, (i - .5) * .1]); } },
    auflauf: (q, [c1, c2]) => { bx(q, '#f4f1ea', [1.1, .26, .78], [0, .13, 0], undefined, .07); bx(q, c2, [.96, .06, .64], [0, .22, 0], undefined, .02); for (let i = 0; i < 40; i++) sp(q, M(c1, { roughness: .95 }), .06, [-.42 + (i % 8) * .12, .27 + (i % 3) * .015, -.25 + Math.floor(i / 8) * .12], [1, .7, 1]); },
    nuggets: (q, [c1]) => { teller(q); for (let i = 0; i < 6; i++) cp(q, M(c1, { roughness: .95, art: 'fels' }), [.08, .16], [Math.cos(i * 1.05) * .3, .12, Math.sin(i * 1.05) * .3], [PI / 2, 0, i]); la(q, '#ffffff', [[.001, .05], [.1, .05], [.13, .14], [.001, .1]], [0, 0, 0]); cy(q, '#e53935', [.11, .11, .02, 16], [0, .13, 0]); },
    pommes: (q, [c1]) => { teller(q); for (let i = 0; i < 24; i++) bx(q, c1, [.05, .05, .32], [Math.cos(i * 2.4) * .25 * Math.sqrt(i / 24), .1 + (i % 3) * .04, Math.sin(i * 2.4) * .25 * Math.sqrt(i / 24)], [0, i * .7, (i % 2) * .2], .012); sp(q, '#e53935', .12, [.38, .08, .2], [1, .4, 1]); },
    galette: (q, [c1, c2]) => { teller(q); bx(q, M(c1, { roughness: .8 }), [.62, .04, .62], [0, .1, 0], [0, PI / 4, 0], .04); bx(q, c2, [.3, .03, .3], [0, .13, 0], [0, PI / 4, 0], .04); sp(q, '#f6e3cb', .1, [0, .15, 0], [1, .4, 1]); sp(q, '#ffb300', .06, [0, .18, 0], [1, .5, 1]); },
  };
  function gericht(r) { const q = new T.Group(); const [t, ...a] = r.b; (GF[t] || GF.bunt)(q, a); return q; }

  // ---------- Küchengeräte als Modelle ----------
  const BEERE = '#b4457a';
  function toaster(q, farbe, gf) { bx(q, M(farbe, { roughness: .25, metalness: gf ? .1 : .7 }), [.8, .52, .44], [0, .26, 0], undefined, .14); for (const z of [-.08, .08]) bx(q, '#22252e', [.52, .03, .07], [0, .52, z], undefined, .02); bx(q, '#22252e', [.06, .14, .06], [.43, .34, 0], undefined, .02); if (gf) { const m = new T.Mesh(new T.PlaneGeometry(.26, .26), siegelMat()); m.geometry.userData.own = true; m.position.set(0, .28, .225); q.add(m); } }
  let SM; const siegelMat = () => SM ||= new T.MeshStandardMaterial({ map: K.tex(128, 128, (c, w) => aehreC(c, w / 2, w / 2, w * .46, 1)), roughness: .5 });
  const GM = {
    toaster: q => toaster(q, BEERE, 1),
    mixer: q => { cy(q, BEERE, [.24, .28, .34, 24], [0, .17, 0]); cy(q, '#22252e', [.06, .06, .02, 12], [0, .25, .26], [PI / 2, 0, 0]); cy(q, M('#e8f4f2', { roughness: .05, transparent: true, opacity: .4 }), [.2, .15, .62, 24], [0, .65, 0]); cy(q, '#f8bbd0', [.17, .14, .36, 20], [0, .53, 0]); cy(q, '#22252e', [.21, .21, .07, 24], [0, .98, 0]); bx(q, '#22252e', [.06, .3, .1], [.22, .7, 0], undefined, .03); },
    waffeleisen: q => { bx(q, '#3a3f4a', [.8, .14, .62], [0, .07, 0], undefined, .06); bx(q, BEERE, [.8, .12, .62], [0, .26, -.08], [-.35, 0, 0], .06); cy(q, '#22252e', [.04, .04, .3, 8], [0, .38, .38], [0, 0, PI / 2]); cy(q, '#e6b25a', [.28, .28, .04, 24], [0, .15, 0]); },
    brotback: q => { bx(q, '#f4f4f0', [.66, .72, .54], [0, .36, 0], undefined, .1); bx(q, '#22252e', [.4, .2, .02], [0, .55, .27], undefined, .02); bx(q, '#7ec8e3', [.22, .08, .02], [0, .25, .275], undefined, .02); bx(q, BEERE, [.5, .05, .4], [0, .74, 0], undefined, .02); },
    pizzaofen: q => { bx(q, M('#b9ad98', { art: 'putz' }), [1.2, .8, 1.1], [0, .4, 0], undefined, .05); la(q, M('#c96a3c', { roughness: .9 }), [[.001, 0], [.55, 0], [.55, .1], [.45, .45], [.25, .62], [.001, .66]], [0, .8, 0]); bx(q, '#1d1612', [.45, .3, .2], [0, .98, .46], undefined, .1); cy(q, M('#ff9f45', { e: '#ff7a1a' }), [.12, .12, .06, 12], [0, .9, .4]); cy(q, '#8a8f99', [.08, .08, .5, 12], [.2, 1.55, -.15]); },
    bretter: q => { cy(q, K.STEEL, [.02, .02, 1.3, 8], [0, .6, 0], [0, 0, PI / 2]); ['#ef5d60', '#ffc928', '#2b8de6'].forEach((c, i) => { bx(q, M(c, { roughness: .4 }), [.34, .5, .04], [-.4 + i * .4, .3, .03], undefined, .05); cy(q, '#ffffff', [.04, .04, .05, 10], [-.4 + i * .4, .48, .05], [PI / 2, 0, 0]); }); },
    kraeuter: q => { for (let k = 0; k < 3; k++) { const p = new T.Group(); BILD.kraeuter(p); p.scale.setScalar(.5); p.position.x = -.4 + k * .4; q.add(p); } },
    lichter: q => lichterkette(q, 2.2),
    schild: q => { bx(q, '#1d2b53', [1.9, .62, .08], [0, 0, 0], undefined, .08); const m = new T.Mesh(new T.PlaneGeometry(1.8, .52), schildMat()); m.geometry.userData.own = true; m.position.z = .05; q.add(m); },
    tisch2: q => { tisch(q, .7); },
  };
  function lichterkette(q, b) { const n = Math.round(b / .25), bogen = Math.max(1, Math.round(b / 2.6)); for (let i = 0; i <= n; i++) { const x = -b / 2 + i * b / n, y = -Math.abs(Math.sin(i / n * PI * bogen)) * .22; if (i < n) cy(q, '#2e3440', [.008, .008, b / n + .01, 4], [x + b / n / 2, y, 0], [0, 0, PI / 2]); sp(q, M(['#ffd84a', '#ff8fb4', '#7ec8e3'][i % 3], { e: ['#ffb300', '#ff4f8b', '#3aa0e0'][i % 3] }), .06, [x, y - .06, 0], [1, 1.3, 1]); } }
  let SCH = {}; function schildMat() { const n = (D().rs.name || `${S.name}s Zauberküche`); if (SCH[n]) return SCH[n]; SCH[n] = new T.MeshStandardMaterial({ map: K.tex(512, 148, (c, w, h) => { c.fillStyle = '#1d2b53'; c.fillRect(0, 0, w, h); c.shadowColor = '#ff6fa8'; c.shadowBlur = 18; c.fillStyle = '#ffe0ef'; c.textAlign = 'center'; c.font = '400 54px "Lilita One", sans-serif'; let s = 54; while (c.measureText(n).width > w - 40 && s > 24) { s -= 3; c.font = `400 ${s}px "Lilita One", sans-serif`; } c.fillText(n, w / 2, h / 2 + s * .35); }), emissive: new T.Color('#ffffff'), emissiveIntensity: .35, roughness: .4 }); SCH[n].emissiveMap = SCH[n].map; return SCH[n]; }
  function geraetModell(id) { const q = new T.Group(); GM[id](q); return q; }
  function tisch(q, r = 1.05) { const H = M('#c99b5f', { art: 'holz', roughness: .5 }); cy(q, '#fbf7ee', [r, r, .07, 40], [0, .8, 0]); cy(q, M('#f6c3d1', { roughness: .9 }), [r + .04, r + .1, .16, 40], [0, .72, 0]); cy(q, H, [.09, .11, .72, 12], [0, .36, 0]); cy(q, H, [.42, .48, .05, 24], [0, .03, 0]); }
  function stuhl(q, p, rot) { const s = new T.Group(), H = M('#c99b5f', { art: 'holz', roughness: .5 }); bx(s, M('#b4457a', { roughness: .8 }), [.5, .08, .5], [0, .5, 0], undefined, .04); for (const [x, z] of [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]]) cy(s, H, [.03, .03, .48, 6], [x, .24, z]); bx(s, H, [.5, .62, .06], [0, .84, -.24], undefined, .03); s.position.copy(p); s.rotation.y = rot; q.add(s); }

  // ---------- Kleine Bilder für Knöpfe und Fenster ----------
  const IKON = {
    kochen: q => { cy(q, BEERE, [.5, .46, .55, 28], [0, .28, 0]); to(q, '#ffffff', [.5, .04], [0, .55, 0], [PI / 2, 0, 0]); cy(q, '#f3dc8a', [.46, .46, .02, 28], [0, .5, 0]); for (const s of [-1, 1]) to(q, '#3a3f4a', [.1, .035], [s * .58, .42, 0]); for (let i = 0; i < 3; i++) sp(q, '#ffffff', .12 - i * .02, [Math.sin(i * 2) * .15, .75 + i * .22, 0]); },
    laden: q => { la(q, M('#c98a4a', { roughness: .8 }), [[.001, 0], [.5, 0], [.62, .5], [.58, .5], [.001, .06]], [0, 0, 0]); to(q, '#a8743f', [.55, .04, PI], [0, .5, 0]); ESSEN('apfel')(q); const b = new T.Group(); packung(b, 'gfmehl'); b.scale.setScalar(.55); b.position.set(.2, .3, -.1); q.add(b); },
    restaurant: q => { teller(q, .7); la(q, M('#dfe6ee', { roughness: .15, metalness: .8 }), [[.001, .66], [.3, .6], [.5, .4], [.6, .12], [.62, .08]], [0, 0, 0]); sp(q, '#ffc928', .08, [0, .72, 0]); },
    lexikon: q => { bx(q, '#23a566', [.9, .16, 1.1], [0, .08, 0], undefined, .04); bx(q, '#fbf7ee', [.84, .12, 1.04], [.03, .08, 0], undefined, .02); const m = new T.Mesh(new T.PlaneGeometry(.6, .6), siegelMat()); m.geometry.userData.own = true; m.rotation.x = -PI / 2; m.position.y = .17; q.add(m); },
    buch: q => { bx(q, BEERE, [1, .2, 1.2], [0, .1, 0], undefined, .05); bx(q, '#fbf7ee', [.92, .16, 1.14], [.04, .1, 0], undefined, .02); ex(q, '#ffc928', [[0, -.18], [.2, .02], [.12, .16], [0, .08], [-.12, .16], [-.2, .02]], .04, .01, [0, .22, 0]).rotation.x = -PI / 2; },
    erfinden: q => { cy(q, '#1d2b53', [.04, .05, 1.2, 10], [0, .5, 0], [0, 0, -.5]); const st = []; for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2 + PI / 2, r = i % 2 ? .13 : .3; st.push([Math.cos(a) * r, Math.sin(a) * r]); } ex(q, M('#ffc928', { e: '#c98a00' }), st, .08, .02, [.3, 1.05, 0]); for (let i = 0; i < 5; i++) sp(q, '#ffe08a', .04, [.1 + Math.cos(i) * .45, .9 + Math.sin(i * 2) * .3, 0]); },
    ausbau: q => { GM.mixer(q); const t = new T.Group(); toaster(t, '#7ec8e3', 0); t.position.set(.55, 0, .1); t.scale.setScalar(.7); q.add(t); },
    detektiv: q => { to(q, '#1d2b53', [.32, .06], [0, .65, 0]); cy(q, M('#bfe6ff', { roughness: .05, transparent: true, opacity: .45 }), [.3, .3, .03, 28], [0, .65, 0], [PI / 2, 0, 0]); cy(q, '#b4457a', [.06, .07, .55, 12], [.33, .2, 0], [0, 0, .7]); },
  };
  const BEREICHE = [['kochen', 'Kochen'], ['laden', 'Laden'], ['restaurant', 'Restaurant'], ['lexikon', 'Lexikon'], ['buch', 'Rezeptbuch'], ['erfinden', 'Erfinden'], ['ausbau', 'Ausbauen'], ['detektiv', 'Detektiv']];

  // Bilder nach und nach fotografieren, damit nichts ruckelt
  const BQ = []; let bqan = 0;
  function bildUrl(k) {
    const a = k[0], b = k.slice(2);
    if (a === 'z') return World.foto('zk-z-' + b, () => ding(b), { px: 200 });
    if (a === 'l') return World.foto('zk-l-' + b, () => lexModell(k), { px: 200 });
    if (a === 'r') return World.foto('zk-r-' + (b[0] === '~' ? S.wer + b : b), () => gericht(rezept(b)), { px: 260 });
    if (a === 'g') return World.foto('zk-g-' + b + (b === 'schild' ? (D().rs.name || '') : ''), () => geraetModell(b), { px: 220 });
    if (a === 'h') return World.foto('zk-h-' + b, () => { const q = new T.Group(); IKON[b](q); return q; }, { px: 180 });
  }
  function bilder(root) { root.querySelectorAll('img[data-zkb]:not([src])').forEach(i => BQ.push(i)); if (!bqan && BQ.length) { bqan = 1; requestAnimationFrame(bildlauf); } }
  function bildlauf() { const t0 = performance.now(); while (BQ.length && performance.now() - t0 < 22) { const i = BQ.shift(); if (!i.isConnected || i.getAttribute('src')) continue; try { i.src = bildUrl(i.dataset.zkb); } catch (e) { console.warn('zk bild', i.dataset.zkb, e); } } if (BQ.length) requestAnimationFrame(bildlauf); else bqan = 0; }
  const img = (k, kl = '') => `<img alt="" class="${kl}" data-zkb="${k}">`;

  // ---------- Die Küche in 3D ----------
  const TC = v3(3.9, 0, -.8), BRETT = v3(-.95, 1.0, -.55), MITTE = v3(0, 1.0, -.62), HERD = v3(.9, 1.0, -.6), OFEN = v3(.9, .5, .1);
  const SITZE = [180, 228, 270, 312, 0].map(a => { const r = a * PI / 180; return v3(TC.x + Math.cos(r) * 1.32, 0, TC.z + Math.sin(r) * 1.32); });
  const T2 = v3(3.0, 0, 1.5), SITZE2 = [180, 0].map(a => v3(T2.x + Math.cos(a * PI / 180) * .95, 0, T2.z));
  const GPOS = { mixer: [-4.6, 1, -3.4], waffeleisen: [-3.65, 1, -3.35], brotback: [-1.2, 1, -3.45], toaster: [.95, 1, -3.35], pizzaofen: [-4.6, 0, -1.9], bretter: [-2.35, 1.55, -3.84], kraeuter: [-.15, 1.56, -3.62], lichter: [0, 3.75, -3.8], schild: [3.1, 2.75, -3.82], tisch2: [T2.x, 0, T2.z] };
  const HUB = { von: [0, .42, 1], auf: [-.45, 1.45, -1.3], w: 9.9, h: 4.6, oben: .13, unten: .37 }, KOCH = { von: [0, .95, 1], auf: [0, 1.02, -.5], w: 3.3, h: 1.85, oben: .25, unten: .3 }, TISCH = { von: [-.15, 1.15, 1], auf: [4.1, .95, -.75], w: 4.3, h: 3.1, oben: .22, unten: .2 }, REST = { von: [-.5, .55, 1], auf: [4.1, 1, .2], w: 5.4, h: 3.6, oben: .2, unten: .3 }, DET = { von: [0, .62, 1], auf: [-1.9, 1.05, -1.9], w: 7.2, h: 3.4, oben: .16, unten: .3 };
  /* Querformat: die Kacheln liegen als flache Leiste unten. Die Kamera zeigt die ganze Kueche mit beiden Tischen darueber. */
  const HUBQ = { von: [0, .5, 1], auf: [.6, 1.45, -.9], w: 13.2, h: 5.0, oben: .24, unten: .28 }, quer = () => Spiel.host && Spiel.host.clientWidth > Spiel.host.clientHeight, hubBlick = () => quer() ? HUBQ : HUB;
  /* Querformat am Familientisch: Tisch tiefer ins Bild, damit die Sprechblase oben Platz hat und niemanden verdeckt. */
  const TISCHQ = { ...TISCH, h: 2.7, oben: .44, unten: .1 };
  function kueche(g) {
    Spiel.zimmer(g.root, { wand: '#fbd3dc', boden: '#e9e2d4', w: 13, d: 8, art: 'punkte' });
    const q = new T.Group(), F = M('#a8406c', { roughness: .4 }), F2 = M('#bd5a85', { roughness: .35 }), PL = M('#f6f1ea', { roughness: .22 }), HO = M('#c99b5f', { art: 'holz', roughness: .5 }), DK = '#262a35';
    bx(q, F, [6.6, .9, .9], [-1.8, .45, -3.45], undefined, .04); bx(q, PL, [6.72, .1, 1], [-1.8, .95, -3.42], undefined, .03);
    for (let i = 0; i < 6; i++) { const x = -4.55 + i * 1.1; if (i === 2) { bx(q, '#1d2030', [1.02, .52, .04], [x, .5, -2.98], undefined, .03); cy(q, K.STEEL, [.025, .025, .8, 8], [x, .82, -2.92], [0, 0, PI / 2]); continue; } bx(q, F2, [1.02, .74, .04], [x, .44, -2.98], undefined, .03); cp(q, K.GOLD, [.022, .28], [x, .74, -2.94], [0, 0, PI / 2]); }
    bx(q, DK, [1.1, .02, .72], [-2.35, 1.01, -3.42], undefined, .01); for (const [x, z] of [[-2.6, -3.25], [-2.1, -3.25], [-2.6, -3.6], [-2.1, -3.6]]) to(q, '#4a4f5c', [.15, .012], [x, 1.025, z], [PI / 2, 0, 0]);
    bx(q, K.STEEL, [.85, .03, .58], [-.15, 1.0, -3.42], undefined, .02); bx(q, '#c9d2da', [.7, .02, .44], [-.15, 1.02, -3.42], undefined, .02); cy(q, K.STEEL, [.035, .04, .5, 10], [-.15, 1.25, -3.75]); to(q, K.STEEL, [.18, .03, PI], [-.15, 1.5, -3.57], [0, PI / 2, 0]);
    bx(q, '#eef2f6', [1.15, 2.3, .9], [-5.85, 1.15, -3.45], undefined, .1); bx(q, '#d6dde5', [1.16, .03, .91], [-5.85, 1.5, -3.45]); for (const y of [1.0, 1.9]) cy(q, K.STEEL, [.03, .03, .5, 8], [-5.4, y, -2.96]);
    for (const y of [2.05, 2.7]) { bx(q, HO, [2.6, .07, .36], [-3.7, y, -3.68], undefined, .02); for (let i = 0; i < 5; i++) { const x = -4.75 + i * .52, c = ['#f0c93a', '#ffffff', '#c98a4a', '#e5383b', '#6dbb3c'][(i + (y > 2.5 ? 2 : 0)) % 5]; cy(q, M('#e8f4f2', { roughness: .1 }), [.13, .13, .34, 16], [x, y + .21, -3.66]); cy(q, c, [.115, .115, .24, 16], [x, y + .17, -3.66]); cy(q, BEERE, [.14, .14, .07, 16], [x, y + .41, -3.66]); } }
    cy(q, K.STEEL, [.02, .02, 1.5, 8], [-2.35, 2.25, -3.75], [0, 0, PI / 2]); for (let i = 0; i < 4; i++) { const x = -2.9 + i * .37; cp(q, K.STEEL, [.02, .3], [x, 2.05, -3.75]); i % 2 ? cy(q, K.STEEL, [.1, .1, .03, 16], [x, 1.85, -3.73], [PI / 2, 0, 0]) : sp(q, K.STEEL, .08, [x, 1.86, -3.73], [1, .5, 1]); }
    Haus.deko.fenster(q, [-.15, 2.3, -3.86], 1.45, '#f7a8c0');
    bx(q, F, [3.0, .9, 1.2], [0, .45, -.6], undefined, .04); bx(q, PL, [3.18, .1, 1.36], [0, .95, -.6], undefined, .03);
    for (const x of [-1.1, -.37]) { bx(q, F2, [.68, .74, .04], [x, .44, .02], undefined, .03); cp(q, K.GOLD, [.022, .22], [x, .72, .06], [0, 0, PI / 2]); }
    bx(q, '#1d2030', [1.1, .62, .04], [.88, .45, .02], undefined, .03); cy(q, K.STEEL, [.025, .025, .8, 8], [.88, .83, .08], [0, 0, PI / 2]);
    bx(q, DK, [.9, .02, .76], [HERD.x, 1.01, HERD.z], undefined, .01); bx(q, M('#f28db2', { roughness: .4 }), [.78, .04, .55], [BRETT.x, 1.02, BRETT.z], undefined, .03); cy(q, '#ffffff', [.05, .05, .045, 12], [BRETT.x - .3, 1.025, BRETT.z - .18]);
    { const t = new T.Group(); tisch(t); t.position.copy(TC); q.add(t); } SITZE.forEach(p => stuhl(q, p, Math.atan2(TC.x - p.x, TC.z - p.z))); cy(q, M('#f6c3d1', { roughness: 1 }), [2, 2, .02, 40], [TC.x, .01, TC.z]);
    Haus.deko.topf(q, [6.0, 0, -3.3], 2.3, '#f5f0e4'); Haus.deko.topf(q, [-6.0, 0, .2], 1.8, '#f7a8c0');
    g.root.add(K.bake(q));
    // Leuchtende Teile bleiben einzeln, damit sie glühen können
    g.herdM = new T.MeshStandardMaterial({ color: K.col('#4a4f5c'), emissive: K.col('#ff5a1f'), emissiveIntensity: 0, roughness: .4 }); g.herdL = new T.Mesh(new T.TorusGeometry(.2, .018, 8, 32), g.herdM); g.herdL.geometry.userData.own = true; g.herdL.rotation.x = PI / 2; g.herdL.position.set(HERD.x, 1.03, HERD.z); g.root.add(g.herdL);
    g.ofenM = new T.MeshStandardMaterial({ color: K.col('#2a2d38'), emissive: K.col('#ff8a2a'), emissiveIntensity: 0, roughness: .2 }); g.ofenL = new T.Mesh(new T.PlaneGeometry(.8, .34), g.ofenM); g.ofenL.geometry.userData.own = true; g.ofenL.position.set(.88, .45, .045); g.root.add(g.ofenL);
    const schild = new T.Mesh(new T.PlaneGeometry(2.7, .78), new T.MeshStandardMaterial({ map: K.tex(512, 148, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#b4457a'); gr.addColorStop(1, '#7a3fa0'); c.fillStyle = gr; rund(c, 4, 4, w - 8, h - 8, 34); c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '400 64px "Lilita One", sans-serif'; c.fillText('Zauberküche', w / 2 + 18, h / 2 + 22); aehreC(c, 58, h / 2, 40, 1); c.fillStyle = '#ffe08a'; for (const [x, y, r] of [[470, 30, 7], [440, 118, 5], [130, 22, 5]]) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2 - PI / 2, rr = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.fill(); } }), roughness: .5, emissive: K.col('#ffffff'), emissiveIntensity: .12 }));
    schild.geometry.userData.own = true; schild.position.set(-2.45, 3.3, -3.88); g.root.add(schild);
    g.ger = new T.Group(); g.root.add(g.ger); geraeteAufbauen(g);
    g.koch = Fig.mensch(S.wer); g.koch.position.set(0, 0, -1.5); g.root.add(g.koch); muetze(g.koch);
  }
  function geraeteAufbauen(g) {
    for (const c of [...g.ger.children]) { g.ger.remove(c); K.trash(c); }
    for (const id of D().ge) { if (!GM[id]) continue; const m = id === 'lichter' ? (() => { const q = new T.Group(); lichterkette(q, 11.6); return q; })() : geraetModell(id), p = GPOS[id]; m.position.set(...p); if (id === 'pizzaofen') m.rotation.y = .9; if (id === 'tisch2') { SITZE2.forEach(s => stuhl(m, v3(s.x - T2.x, 0, s.z - T2.z), Math.atan2(T2.x - s.x, T2.z - s.z))); m.rotation.y = 0; } m.userData.id = id; g.ger.add(m); }
  }
  function muetze(f) {
    const k = f.userData.kopf; if (!k) return; f.updateMatrixWorld(true); const q = new T.Group(); cy(q, '#ffffff', [.2, .19, .17, 24], [0, .08, 0]); for (let i = 0; i < 6; i++) sp(q, '#ffffff', .12, [Math.cos(i * 1.05) * .11, .24, Math.sin(i * 1.05) * .11]); sp(q, '#ffffff', .14, [0, .29, 0]); cy(q, BEERE, [.205, .205, .045, 24], [0, .02, 0]);
    const m = K.bake(q), b = new T.Box3().setFromObject(k), ws = k.getWorldScale(v3(0, 0, 0)), s = (b.max.x - b.min.x) / .5; m.scale.setScalar(s / ws.x); m.position.copy(k.worldToLocal(v3((b.min.x + b.max.x) / 2, b.max.y - .1 * s, (b.min.z + b.max.z) / 2 - .02))); k.add(m);
  }
  // Modell auf Größe s bringen, Boden auf y = 0
  function norm(m, s) { m.updateMatrixWorld(true); const b = new T.Box3().setFromObject(m), z = b.getSize(v3(0, 0, 0)), c = b.getCenter(v3(0, 0, 0)), f = s / Math.max(z.x, z.y, z.z, .001), w = new T.Group(); m.position.set(-c.x * f, -b.min.y * f, -c.z * f); m.scale.setScalar(f); w.add(m); return w; }
  function naechst(p, liste, max = 72) { let best = null, bd = max; for (const o of liste) { if (!o.visible) continue; const w = o.getWorldPosition(v3(0, 0, 0)); w.y += o.userData.dy || .12; const [x, y] = Spiel.ort(w), d = Math.hypot(x - p.x, y - p.y); if (d < bd) { bd = d; best = o; } } return best; }
  const lerpBl = (a, b, k) => { for (const key of ['w', 'h', 'oben', 'unten']) a[key] += (b[key] - a[key]) * k; for (const key of ['von', 'auf']) for (let i = 0; i < 3; i++) a[key][i] += (b[key][i] - a[key][i]) * k; };
  const kopie = o => ({ ...o, von: [...o.von], auf: [...o.auf] });

  // ---------- Fenster (DOM) ----------
  let G = null; const offenesG = () => Spiel.g && Spiel.g.id === ID ? Spiel.g : null;
  const kopf = (t, extra = '') => `<div class="kopf zk-kopf"><h2>${t}</h2>${extra}<button class="x" data-zk="zu" aria-label="Schließen">${X}</button></div>`;
  const geldchip = () => `<span class="geldst zk-geld">${MZ()}${geldT(S.geld)}</span>`;
  function fenster(h, kl) { blatt(h, 'voll zk ' + kl); bilder($('blatt')); }
  const offenAls = kl => !$('modal').hidden && $('blatt').classList.contains(kl);
  function neu(h) { const b = $('blatt'); b.innerHTML = h; b.scrollTop = 0; bilder(b); }

  // Kochen: Rezepte entdecken und auswählen
  function kochenFenster() {
    const d = D(); let h = kopf('Kochen und Backen') + `<p class="zk-intro">Such dir ein Rezept aus. Alle sind glutenfrei. Immer da: ${BASIS}.</p>`;
    for (const [a, t] of ARTEN) {
      const l = Object.values(R).filter(r => r.a === a); h += `<h3 class="zk-h3">${t}</h3><div class="zk-karten">`;
      for (const r of l) {
        const frei = d.fr.includes(r.id) && (!r.ger || d.ge.includes(r.ger));
        if (!frei) { const g = r.ger ? GERAETE[r.ger][0] : ''; h += `<div class="zk-rk zu"><div class="zk-rk-bild zk-geheim">?</div><b>${r.ger ? r.n : 'Geheimes Rezept'}</b><small>${r.ger ? `Braucht: ${g}` : 'Wird beim Kochen entdeckt'}</small></div>`; continue; }
        const f = fehlt(d, r), n = d.gk[r.id] || 0;
        h += `<button class="zk-rk" data-zk="rz:${r.id}"><span class="zk-rk-bild">${img('r:' + r.id)}${n ? '' : '<em class="zk-neu-badge">Neu</em>'}</span><b>${r.n}</b><small>${r.min < 60 ? r.min + ' Min.' : Math.round(r.min / 60) + ' Std.'}${n ? ` · ${n}× gekocht` : ''}</small>${f.length ? `<i class="zk-fehlt">Fehlt: ${f.map(zn).join(', ')}</i>` : '<i class="zk-bereit">Alles da</i>'}</button>`;
      }
      h += '</div>';
    }
    if (d.er.length) { h += '<h3 class="zk-h3">Deine Erfindungen</h3><div class="zk-karten">'; d.er.forEach((e, i) => { const r = rezept('~' + i), f = fehlt(d, r); h += `<button class="zk-rk" data-zk="rz:~${i}"><span class="zk-rk-bild">${img('r:~' + i)}</span><b>${esc(e.n)}</b><small>Erfunden</small>${f.length ? `<i class="zk-fehlt">Fehlt: ${f.map(zn).join(', ')}</i>` : '<i class="zk-bereit">Alles da</i>'}</button>`; }); h += '</div>'; }
    offenAls('zk-kochen') ? neu(h) : fenster(h, 'zk-kochen');
  }
  function rezeptFenster(id) {
    const d = D(), r = rezept(id), f = fehlt(d, r);
    neu(`${kopf(esc(r.n))}<div class="zk-buehne">${img('r:' + id, 'zk-gross')}</div><div class="zk-zut">${r.z.map(z => `<span class="zk-z ${hat(d, z) ? 'da' : 'weg'}">${img('z:' + z)}<b>${zn(z)}</b>${Z[z][1] === 'siegel' ? SIEGEL : ''}<small>${hat(d, z) ? (z === 'kraeuter' && d.ge.includes('kraeuter') ? 'aus dem Garten' : `${d.v[z]}× da`) : 'fehlt'}</small></span>`).join('')}</div><p class="zk-basis">Immer da: ${BASIS}</p>${f.length ? `<p class="zk-hinweis">Für dieses Rezept fehlt noch: <b>${f.map(zn).join(', ')}</b>.</p><button class="knopf gelb breit" data-zk="laden:${id}">Im Laden einkaufen</button>` : `<button class="knopf gruen breit" data-zk="los:${id}">Los geht’s!</button>`}<button class="knopf hell breit" data-zk="kochen">Zurück</button>`);
  }
  // Laden: Regale, Siegel, Zutatenliste
  let LISTE = [];
  function ladenFenster(fuer) {
    const d = D(); if (fuer && rezept(fuer)) LISTE = fehlt(d, rezept(fuer));
    let h = kopf('Zauberladen', geldchip()) + `<div class="zk-siegelinfo">${SIEGEL}<p><b>Das Siegel: die durchgestrichene Ähre.</b> Es heißt: glutenfrei. Ohne Siegel liest du die Zutatenliste.</p></div>`;
    if (LISTE.length) h += `<div class="zk-zettel"><b>Einkaufszettel</b>${LISTE.map(z => `<span class="${hat(d, z) ? 'ab' : ''}">${zn(z)}</span>`).join('')}</div>`;
    for (const [rg, t] of REGALE) h += `<h3 class="zk-h3">${t}</h3><div class="zk-regal">${Object.keys(Z).filter(z => Z[z][2] === rg).map(z => `<button class="zk-ware ${LISTE.includes(z) && !hat(d, z) ? 'gesucht' : ''}" data-zk="ware:${z}"><span class="zk-ware-bild">${img('z:' + z)}${Z[z][1] === 'siegel' ? SIEGEL : ''}</span><b>${Z[z][0]}</b><span class="zk-preis">${geldT(Z[z][3])}</span>${d.v[z] ? `<em>${d.v[z]}× daheim</em>` : ''}</button>`).join('')}</div>`;
    h += '<p class="zk-hinweis klein">Im Restaurant verdienst du Geld und Trinkgeld.</p>';
    offenAls('zk-laden') ? neu(h) : fenster(h, 'zk-laden');
  }
  function wareFenster(z, antwort = '') {
    const [n, kat, rg, p, , t, liste] = Z[z], frisch = !liste;
    neu(`${kopf('Genau hinschauen', geldchip())}<div class="zk-ware-gross"><span class="zk-ware-bild gross">${img('z:' + z)}</span><div><h2>${n}</h2>${kat === 'siegel' ? `<p class="zk-mit">${SIEGEL}<b>Mit Glutenfrei-Siegel</b></p>` : frisch ? '<p class="zk-mit frisch"><b>Frisch, ohne Packung</b></p>' : '<p class="zk-mit ohne"><b>Kein Siegel</b></p>'}<p class="zk-preis gross">${geldT(p)}</p></div></div>${frisch ? '<p class="zk-zl">Frisches Obst, Gemüse, Eier und pures Fleisch brauchen keine Zutatenliste.</p>' : `<p class="zk-zl"><b>Zutaten:</b> ${zl(liste)}</p><p class="zk-klein">Glutenhaltiges Getreide steht in der Zutatenliste hervorgehoben, oft fett gedruckt.</p>`}<div id="zk-antwort">${antwort}</div>${antwort ? '' : `<div class="zk-zwei"><button class="knopf gruen" data-zk="kauf:${z}">In den Korb</button><button class="knopf hell" data-zk="nein:${z}">Lieber nicht</button></div>`}<button class="knopf hell breit" data-zk="regal">Zurück zum Regal</button>`);
    D().lx.includes('z:' + z) || D().lx.push('z:' + z);
  }
  function kaufen(z) {
    const d = D(), [n, kat, , p, , t, , tausch] = Z[z];
    if (kat === 'gluten') { Snd.schlecht(); return wareFenster(z, `<div class="zk-antwort zk-ro"><b>Stopp, Gluten-Detektivin!</b><p>${t}</p>${tausch ? `<button class="knopf gelb breit" data-zk="ware:${tausch}">Nimm lieber: ${zn(tausch)}</button>` : '<p>Das bleibt im Regal.</p>'}</div>`); }
    if (S.geld < p) { Snd.klack(); return wareFenster(z, `<div class="zk-antwort"><b>Dir fehlen noch ${geldT(p - S.geld)}.</b><p>Im Restaurant verdienst du Geld und Trinkgeld. Dann kommst du wieder.</p></div>`); }
    S.geld -= p; d.v[z] = (d.v[z] || 0) + 1; speichern(); Snd.kauf(); Snd.buzz(20);
    wareFenster(z, `<div class="zk-antwort zk-gr"><b>Im Korb!</b><p>${t} Jetzt hast du ${d.v[z]}× ${n} daheim.</p></div>`);
  }
  function lieberNicht(z) { const [, kat, , , , t] = Z[z]; if (kat === 'gluten') { Snd.gut(4); wareFenster(z, `<div class="zk-antwort zk-gr"><b>Richtig erkannt!</b><p>${t}</p></div>`); } else wareFenster(z, `<div class="zk-antwort"><b>Das wäre sicher gewesen.</b><p>${t} Genau hinschauen ist aber immer richtig.</p></div>`); }

  // Lexikon
  function lexFenster(tab = 'frei') {
    const l = lexListe().filter(e => e[2] === tab);
    const h = `${kopf('Lebensmittel-Lexikon')}<div class="zk-lexintro"><p><b>Gluten</b> ist ein Eiweiß in manchen Getreiden: Weizen, Dinkel, Roggen, Gerste und ihren Verwandten. Bei Zöliakie verträgt der Körper es nicht, auch nicht in Krümeln. Wer sich auskennt, kann trotzdem richtig lecker essen. Dieses Wissen ist eine echte Fähigkeit.</p></div><div class="zk-tabs" role="tablist">${Object.keys(KAT).map(k => `<button role="tab" aria-selected="${k === tab}" class="zk-tab ${KAT[k][1]} ${k === tab ? 'an' : ''}" data-zk="lex:${k}">${k === 'siegel' ? SIEGEL : k === 'gluten' ? AEHRE : '<i class="zk-blatt"></i>'}${KAT[k][0]}</button>`).join('')}</div>${tab === 'siegel' ? '<p class="zk-hinweis">Diese Sachen sind nur sicher, wenn die durchgestrichene Ähre drauf ist oder die Zutatenliste ganz sicher passt. Im Zweifel: lieber nicht.</p>' : tab === 'gluten' ? '<p class="zk-hinweis">Hier ist Gluten drin. Für viele gibt es eine glutenfreie Version mit Siegel.</p>' : '<p class="zk-hinweis">Pur und frisch ist das von Natur aus glutenfrei.</p>'}<div class="zk-lex">${l.map(e => `<div class="zk-lk ${KAT[tab][1]}">${img(e[0])}<b>${e[1]}</b><small>${e[3]}</small></div>`).join('')}</div>`;
    offenAls('zk-lexikon') ? neu(h) : fenster(h, 'zk-lexikon');
  }
  // Rezeptbuch
  function buchSeiten() { const d = D(); return [...gekocht(d).filter(k => k[0] !== '~'), ...d.er.map((e, i) => '~' + i)]; }
  function buchFenster(n = -1) {
    const d = D(), l = buchSeiten(); let h = kopf('Mein Rezeptbuch');
    if (n < 0) {
      h += `<div class="zk-buch zk-deckel"><div class="zk-deckel-in"><small>Das Rezeptbuch von</small><h2>${esc(S.name)}</h2><p>Meisterköchin der Zauberküche</p><div class="zk-deckel-zahl"><b>${l.length}</b><span>${l.length === 1 ? 'Rezept' : 'Rezepte'}</span></div></div></div>`;
      h += l.length ? `<div class="zk-inhalt">${l.map((id, i) => { const r = rezept(id); return `<button class="zk-ik" data-zk="seite:${i}">${img('r:' + id)}<span><b>${esc(r.n)}</b><small>${id[0] === '~' ? 'Erfunden' : `${d.gk[id]}× gekocht`}</small></span></button>`; }).join('')}</div>` : '<p class="zk-hinweis">Noch leer. Jedes Rezept, das du kochst oder erfindest, kommt hier hinein.</p>';
    } else {
      const id = l[n], r = rezept(id), e = id[0] === '~' ? d.er[+id.slice(1)] : null;
      h += `<div class="zk-buch"><article class="zk-seite"><div class="zk-seite-bild">${img('r:' + id)}</div><h2>${esc(r.n)}</h2><p class="zk-meta">${e ? `Erfunden von ${esc(S.name)}` : `${d.gk[id]}× gekocht · ${r.min < 60 ? r.min + ' Minuten' : Math.round(r.min / 60) + ' Stunden'}`}</p><h3>Das brauchst du</h3><ul>${r.m.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h3>So geht’s</h3><ol>${r.w.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="zk-tipp"><b>Detektivinnen-Tipp:</b> ${esc(r.f)}</p><p class="zk-klein">Am heißen Herd und Ofen hilft immer ein Erwachsener.</p></article></div><div class="zk-blaettern"><button class="knopf hell" data-zk="seite:${n - 1}">Zurück</button><span>${n + 1} von ${l.length}</span><button class="knopf hell" data-zk="seite:${n + 1 < l.length ? n + 1 : -1}">${n + 1 < l.length ? 'Weiter' : 'Zum Anfang'}</button></div>`;
    }
    offenAls('zk-buchf') ? neu(h) : fenster(h, 'zk-buchf');
  }
  // Ausbau: Geräte kaufen
  function ausbauFenster() {
    const d = D(), h = kopf('Küche ausbauen', geldchip()) + `<p class="zk-intro">Neue Geräte schalten neue Rezepte frei. Alles steht danach in deiner 3D-Küche.</p><div class="zk-geraete">${Object.keys(GERAETE).map(id => { const [n, p, t, rz] = GERAETE[id], da = d.ge.includes(id); return `<div class="zk-gk ${da ? 'da' : ''}"><span class="zk-gk-bild">${img('g:' + id)}</span><b>${n}</b><small>${t}${rz ? ` Neues Rezept: ${R[rz].n}.` : ''}</small>${da ? '<span class="zk-hab">Steht in deiner Küche</span>' : `<button class="knopf ${S.geld >= p ? 'gruen' : 'grau'}" data-zk="gkauf:${id}">${MZ()}${geldT(p)}</button>`}</div>`; }).join('')}</div>`;
    offenAls('zk-ausbau') ? neu(h) : fenster(h, 'zk-ausbau');
  }
  function geraetKaufen(id) {
    const d = D(), [n, p, , rz] = GERAETE[id]; if (d.ge.includes(id)) return;
    if (S.geld < p) { Snd.klack(); return toast(`Dir fehlen noch ${geldT(p - S.geld)}. Im Restaurant verdienst du Geld.`); }
    S.geld -= p; d.ge.push(id); if (rz && !d.fr.includes(rz)) d.fr.push(rz); speichern(); Snd.kauf(); konfetti(30); zu();
    const g = offenesG(); if (g) { geraeteAufbauen(g); if (g.ph === 'hub') hub(g); const q = GPOS[id]; g.fokus = { p: v3(q[0], q[1] + .4, q[2]), t: 2.6 }; Spiel.fx.funken(v3(q[0], q[1] + .5, q[2]), 26, ['#ffd84a', '#ff8fb4', '#ffffff'], .8); }
    toast(rz ? `${n} steht in deiner Küche. Neues Rezept: ${R[rz].n}!` : `${n} steht jetzt in deiner Küche.`);
  }
  // Erfinden: Zutaten frei kombinieren, das Spiel prüft
  const ERF = { z: new Set(), art: '' };
  const ARTEN_ERF = () => [['schuessel', 'Schüssel'], ['pfanne', 'Pfanne'], ['topf', 'Topf'], ['ofen', 'Ofen'], ...(D().ge.includes('mixer') ? [['mixer', 'Mixer']] : []), ...(D().ge.includes('waffeleisen') ? [['waffeleisen', 'Waffeleisen']] : [])];
  function erfindenFenster() {
    ERF.z.clear(); ERF.art = '';
    let h = kopf('Erfinden') + `<p class="zk-intro">Kombinier Zutaten, wie du magst. Gib deinem Gericht einen Namen. Die Gluten-Detektivin prüft, ob alles glutenfrei ist.</p><div class="zk-erf-zahl" id="zk-erf-n">Noch keine Zutat gewählt</div>`;
    for (const [rg, t] of REGALE) h += `<h3 class="zk-h3">${t}</h3><div class="zk-chips">${mische(Object.keys(Z).filter(z => Z[z][2] === rg)).map(z => `<button class="zk-chip" data-zk="ez:${z}" aria-pressed="false">${img('z:' + z)}<span>${Z[z][0]}</span></button>`).join('')}</div>`;
    h += `<h3 class="zk-h3">Wie wird es zubereitet?</h3><div class="zk-arten">${ARTEN_ERF().map(([k, t]) => `<button class="zk-art" data-zk="ea:${k}" aria-pressed="false">${t}</button>`).join('')}</div><label class="zk-name"><span>Wie heißt dein Gericht?</span><input id="zk-erf-name" maxlength="28" autocomplete="off" placeholder="z. B. Zauberpfanne"></label><button class="knopf gelb breit" data-zk="epruef">Prüfen</button><div id="zk-erf-erg" aria-live="polite"></div>`;
    fenster(h, 'zk-erfinden');
  }
  function erfZahl() { const e = $('zk-erf-n'); if (e) e.textContent = ERF.z.size ? `${ERF.z.size} Zutaten: ${[...ERF.z].map(zn).join(', ')}` : 'Noch keine Zutat gewählt'; }
  function erfPruefen() {
    const out = $('zk-erf-erg'), name = ($('zk-erf-name')?.value || '').trim().slice(0, 28), z = [...ERF.z];
    if (z.length < 2) return out.innerHTML = '<div class="zk-antwort">Nimm mindestens zwei Zutaten.</div>';
    if (z.length > 7) return out.innerHTML = '<div class="zk-antwort">Höchstens sieben Zutaten, sonst wird der Topf zu voll.</div>';
    if (!ERF.art) return out.innerHTML = '<div class="zk-antwort">Wähl noch aus, wie es zubereitet wird.</div>';
    if (!name) { out.innerHTML = '<div class="zk-antwort">Gib deinem Gericht noch einen Namen.</div>'; return $('zk-erf-name').focus(); }
    const schlecht = z.filter(x => Z[x][1] === 'gluten');
    if (schlecht.length) { Snd.schlecht(); return out.innerHTML = `<div class="zk-antwort zk-ro"><b>Die Gluten-Detektivin hat etwas gefunden!</b>${schlecht.map(x => `<p><b>${zn(x)}:</b> ${Z[x][5]}</p>${Z[x][7] ? `<button class="knopf gelb breit" data-zk="et:${x}:${Z[x][7]}">Tauschen gegen ${zn(Z[x][7])}</button>` : `<button class="knopf hell breit" data-zk="et:${x}:">Weglassen</button>`}`).join('')}</div>`; }
    const d = D(); d.er.push({ n: name, z, art: ERF.art, t: Date.now() }); speichern(); Herz.erinnere(ID, `Erfunden: ${name}`); Snd.fanfare(); konfetti(36);
    const i = d.er.length - 1, r = rezept('~' + i), f = fehlt(d, r);
    out.innerHTML = `<div class="zk-antwort zk-gr zk-erfunden"><b>Alles glutenfrei! Detektivinnen-geprüft.</b><span class="zk-erf-bild">${img('r:~' + i)}</span><h3>${esc(name)}</h3><p>Steht jetzt in deinem Rezeptbuch.</p>${f.length ? `<p>Zum Kochen fehlt noch: ${f.map(zn).join(', ')}</p><button class="knopf gelb breit" data-zk="laden:~${i}">Einkaufen</button>` : `<button class="knopf gruen breit" data-zk="los:~${i}">Jetzt kochen</button>`}<button class="knopf hell breit" data-zk="buch">Zum Rezeptbuch</button></div>`;
    bilder(out); out.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
  }
  function erfRezept(e, id) {
    const farben = e.z.map(x => Z[x][4]), obst = e.z.find(x => Z[x][2] === 'obst'), s = [];
    if (obst) s.push(['schneiden', obst]); const misch = farben[0];
    const b = { schuessel: ['bunt', farben], pfanne: ['pfanne', '#f4e6c8', farben], topf: ['brei', farben[0], farben.slice(1)], ofen: ['auflauf', '#e3b25a', farben[0]], mixer: ['glas', farben[0]], waffeleisen: ['waffel', '#e6b25a', farben[0]] }[e.art];
    if (e.art === 'schuessel') s.push(['ruehren', misch]); if (e.art === 'pfanne') s.push(['braten', misch]); if (e.art === 'topf') s.push(['topf', misch]); if (e.art === 'ofen') s.push(['ruehren', misch], ['ofen', 25]); if (e.art === 'mixer') s.push(['geraet', 'mixer']); if (e.art === 'waffeleisen') s.push(['ruehren', misch], ['geraet', 'waffeleisen']);
    const wie = { schuessel: 'Misch alles in einer Schüssel.', pfanne: 'Brate alles in der Pfanne mit frischem Öl.', topf: 'Koch alles im Topf und rühr mit einem sauberen Löffel.', ofen: 'Gib alles in eine Form und back es im Ofen, bis es goldbraun ist.', mixer: 'Gib alles in den Mixer und mix es cremig.', waffeleisen: 'Rühr einen Teig und back ihn im eigenen Waffeleisen.' }[e.art];
    return { id, n: e.n, a: 'erfunden', z: e.z, min: 20, s, b, f: 'Alle Zutaten geprüft: glutenfrei!', m: e.z.map(zn), w: [obst ? `Schneide ${zn(obst)} auf deinem eigenen Brett.` : 'Leg alle Zutaten bereit.', wie, 'Abschmecken und schön anrichten.'], er: 1 };
  }

  // ---------- Klicks in den Fenstern ----------
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-zk]'); if (!b) return; e.preventDefault(); const [a, x, y] = b.dataset.zk.split(':'); Snd.klack();
    if (a === 'zu') return zu();
    if (a === 'kochen') return kochenFenster(); if (a === 'rz') return rezeptFenster(x); if (a === 'los') { const g = offenesG(); if (g) { zu(); return kochStart(g, rezept(x), 'normal'); } return oeffne('kochen', x); }
    if (a === 'laden') { LISTE = []; return ladenFenster(x); } if (a === 'ware') return wareFenster(x); if (a === 'kauf') return kaufen(x); if (a === 'nein') return lieberNicht(x); if (a === 'regal') return ladenFenster();
    if (a === 'lex') return lexFenster(x); if (a === 'seite') return buchFenster(+x); if (a === 'buch') { $('blatt').classList.remove('zk-buchf'); return buchFenster(-1); }
    if (a === 'gkauf') return geraetKaufen(x);
    if (a === 'ez') { ERF.z.has(x) ? ERF.z.delete(x) : ERF.z.add(x); b.setAttribute('aria-pressed', ERF.z.has(x)); $('zk-erf-erg').innerHTML = ''; return erfZahl(); }
    if (a === 'ea') { ERF.art = x; document.querySelectorAll('.zk-art').forEach(k => k.setAttribute('aria-pressed', k === b)); return; }
    if (a === 'epruef') return erfPruefen();
    if (a === 'et') { ERF.z.delete(x); if (y) ERF.z.add(y); document.querySelectorAll('.zk-chip').forEach(k => k.setAttribute('aria-pressed', ERF.z.has(k.dataset.zk.slice(3)))); erfZahl(); return erfPruefen(); }
  });

  // ---------- Kochen in 3D: Mitmach-Schritte ----------
  const farbe = c => new T.Color(c).convertSRGBToLinear();
  function behaelter(art) {
    const q = new T.Group(), mat = new T.MeshStandardMaterial({ color: farbe('#fff8ea'), roughness: .6 }); let f;
    if (art === 'schuessel') { la(q, '#fbfbf7', [[.001, 0], [.18, 0], [.2, .02], [.33, .14], [.37, .26], [.35, .27], [.31, .15], [.18, .06], [.001, .06]], [0, 0, 0]); to(q, BEERE, [.36, .014], [0, .265, 0], [PI / 2, 0, 0]); f = new T.Mesh(new T.CylinderGeometry(.31, .22, .03, 28), mat); f.position.y = .2; }
    if (art === 'topf') { cy(q, M(BEERE, { roughness: .35 }), [.3, .28, .34, 28], [0, .17, 0]); to(q, '#ffffff', [.3, .025], [0, .34, 0], [PI / 2, 0, 0]); for (const s of [-1, 1]) to(q, '#3a3f4a', [.07, .025], [s * .36, .28, 0]); f = new T.Mesh(new T.CylinderGeometry(.27, .27, .03, 28), mat); f.position.y = .28; }
    if (art === 'pfanne') { cy(q, '#2a2d38', [.32, .28, .07, 28], [0, .035, 0]); cy(q, '#3a3f4a', [.035, .035, .5, 8], [.55, .06, 0], [0, 0, PI / 2 - .12]); f = new T.Mesh(new T.CylinderGeometry(.26, .26, .025, 28), mat); f.position.y = .07; }
    f.geometry.userData.own = true; q.add(f); q.userData.f = f; return q;
  }
  function kochGui(g, titel, text, kn = '') {
    const k = g.k, n = k.schritte.length; Spiel.gui.innerHTML = `<div class="zk-schritt"><span class="zk-nr">${k.schnell ? 'Bestellung' : `Schritt ${k.i + 1} von ${n}`}</span><b>${titel}</b><small>${text}</small></div><div class="zk-unten zk-koch">${kn}</div>`; Spiel.stand(k.i / n, k.r.n);
  }
  function flieg(g, m, nach, t = .45, dann) { g.k.flug.push({ m, a: m.position.clone(), b: nach.clone(), t: 0, d: t, dann }); }
  function kochStart(g, r, modus, gast) {
    if (!r) return; aufraeumen(g); const d = D();
    if (modus === 'normal') { for (const z of r.z) if (!(z === 'kraeuter' && d.ge.includes('kraeuter'))) d.v[z] = Math.max(0, (d.v[z] || 0) - 1); speichern(); }
    const k = g.k = { r, modus, gast, i: -1, grp: new T.Group(), teile: [], flug: [], schritte: [], zt: 0 }; g.root.add(k.grp); g.ph = 'koch'; g.ziel = KOCH; g.koch.position.set(0, 0, -1.5); g.koch.rotation.y = 0;
    if (modus === 'rest') { const h = r.s.find(s => ['pfanne', 'ofen', 'geraet', 'topf', 'braten'].includes(s[0])) || r.s[r.s.length - 1] || ['ruehren', '#f3e3b5']; k.schritte = [h[0] === 'pfanne' ? ['pfanne', h[1], 1] : h]; k.schnell = 1; }
    else k.schritte = [['zutaten'], ...r.s];
    const zs = r.z, ab = Math.min(.46, 2.7 / zs.length);
    zs.forEach((z, i) => { const m = norm(K.bake(ding(z)), .3); m.position.set((i - (zs.length - 1) / 2) * ab, 1.0, -.08); m.userData.z = z; m.userData.dy = .15; k.grp.add(m); k.teile.push(m); if (modus === 'rest') m.visible = false; });
    k.schale = behaelter('schuessel'); k.schale.position.copy(MITTE); k.grp.add(k.schale);
    weiter(g);
  }
  function aufraeumen(g) { if (g.k) { g.root.remove(g.k.grp); K.trash(g.k.grp); } g.k = null; g.herdM.emissiveIntensity = 0; g.ofenM.emissiveIntensity = 0; }
  function weiter(g) { const k = g.k; if (k.loe) { k.grp.remove(k.loe); K.trash(k.loe); k.loe = null; } if (k.st === 'zutaten') (k.ringe || []).forEach(r => { r.visible = false; }); k.i++; k.zt = 0; k.fort = 0; k.danach = 0; if (k.i >= k.schritte.length) return anrichten(g); const s = k.schritte[k.i]; k.st = s[0]; ST[s[0]].an(g, k, s); }
  // Kreisbewegung mit dem Finger um einen Punkt
  function kreis(g, p, mitte) { const k = g.k, [cx, cy2] = Spiel.ort(mitte), a = Math.atan2(p.y - cy2, p.x - cx); if (Math.hypot(p.x - cx, p.y - cy2) < 12) return 0; if (k.wa === undefined) { k.wa = a; return 0; } let da = a - k.wa; if (da > PI) da -= 2 * PI; if (da < -PI) da += 2 * PI; k.wa = a; k.winkel = a; return Math.abs(da); }
  function loeffel(k, art) { const q = new T.Group(); if (art === 'schneebesen') { cy(q, '#3a3f4a', [.025, .025, .3, 8], [0, .45, 0]); for (let i = 0; i < 4; i++) to(q, K.STEEL, [.07, .008, PI], [0, .22, 0], [0, i * .8, PI]); } else { cy(q, M('#c99b5f', { art: 'holz' }), [.022, .022, .55, 8], [0, .38, 0]); sp(q, '#c99b5f', .06, [0, .1, 0], [1, .4, 1.4]); } q.rotation.z = -.35; k.grp.add(q); return q; }
  function anFuellen(g, k, ziel, art) { const rest = k.teile.filter(m => m.visible && !m.userData.drin); rest.forEach((m, i) => { m.userData.drin = 1; setTimeout(() => { if (g.k !== k) return; flieg(g, m, ziel.clone().add(v3(0, .25, 0)), .4, () => { m.visible = false; Snd.blub(); }); }, i * 140); }); return rest.length * 140 + 400; }
  const ST = {
    zutaten: {
      an(g, k) { k.offen = k.teile.slice(); kochGui(g, 'Zutaten-Check', 'Tipp jede Zutat an. Die Gluten-Detektivin prüft sie.', '<button class="knopf hell" data-g="alle">Alle prüfen</button>'); },
      pruef(g, k, m) { k.offen.splice(k.offen.indexOf(m), 1); m.userData.hop = 0; const kat = Z[m.userData.z][1]; Spiel.wort(kat === 'siegel' ? 'Siegel: glutenfrei!' : 'Glutenfrei!', m.position.clone().add(v3(0, .45, 0))); const r = new T.Mesh(new T.TorusGeometry(.17, .014, 6, 28), M('#23a566', { e: '#0f6640' })); r.geometry.userData.own = true; r.rotation.x = PI / 2; r.position.copy(m.position).add(v3(0, .01, 0)); k.grp.add(r); (k.ringe ||= []).push(r); Snd.gut(k.teile.length - k.offen.length); if (!k.offen.length) k.danach = .9; },
      down(g, k, p) { const m = naechst(p, k.offen); if (m) this.pruef(g, k, m); },
      knopf(g, k, w) { if (w === 'alle') k.auto = .01; },
      step(g, k, dt) { if (k.auto && k.offen.length && (k.auto -= dt) <= 0) { k.auto = .22; this.pruef(g, k, k.offen[0]); } for (const m of k.teile) if (m.userData.hop !== undefined && m.userData.hop < 1) { m.userData.hop = Math.min(1, m.userData.hop + dt * 3); m.position.y = 1 + Math.sin(m.userData.hop * PI) * .22; } },
    },
    schneiden: {
      an(g, k, [, z]) { let m = k.teile.find(t => t.userData.z === z && t.visible && !t.userData.drin); if (!m) { m = norm(K.bake(ding(z)), .3); m.userData.z = z; k.grp.add(m); } k.ding = m; m.userData.drin = 1; flieg(g, m, BRETT.clone().add(v3(-.05, .03, 0)), .45); k.n = 0; k.hieb = 0; k.stuecke = [];
        const q = new T.Group(); bx(q, K.STEEL, [.04, .16, .42], [0, .14, -.06], undefined, .01); bx(q, '#3a3f4a', [.05, .06, .22], [0, .2, .26], undefined, .02); q.position.copy(BRETT).add(v3(.22, .25, 0)); k.messer = q; k.grp.add(q);
        kochGui(g, 'Schneiden', `Schneide ${zn(z)} auf deinem eigenen Brett. Tipp fünfmal.`, '<button class="knopf gelb" data-g="schnitt">Schneiden</button>'); },
      schnitt(g, k) { if (k.hieb > 0 || k.n >= 5 || k.flug.length) return; k.n++; k.hieb = 1; Snd.klack(); Snd.buzz(15); const c = Z[k.ding.userData.z][4], s = new T.Group(); bx(s, c, [.05, .09, .12], [0, .045, 0], undefined, .02); s.position.copy(BRETT).add(v3(.12 + k.n * .055, .03, (k.n % 2 - .5) * .1)); k.grp.add(s); k.stuecke.push(s); k.ding.scale.x *= .85; k.ding.position.x -= .01; Spiel.stand((k.i + k.n / 5) / k.schritte.length, k.r.n);
        if (k.n >= 5) { Spiel.wort('Fein geschnitten!', BRETT.clone().add(v3(0, .5, 0))); setTimeout(() => { if (g.k !== k) return; [k.ding, ...k.stuecke].forEach((m, i) => setTimeout(() => g.k === k && flieg(g, m, MITTE.clone().add(v3(0, .22, 0)), .35, () => { m.visible = false; }), i * 70)); k.danach = 1.1; }, 350); } },
      down(g, k) { this.schnitt(g, k); }, knopf(g, k, w) { if (w === 'schnitt') this.schnitt(g, k); },
      step(g, k, dt) { if (k.hieb > 0) k.hieb = Math.max(0, k.hieb - dt * 5); k.messer.position.y = BRETT.y + .05 + .2 * (1 - Math.sin(k.hieb * PI)); k.messer.position.x = BRETT.x + .12 + k.n * .05; },
    },
    ruehren: {
      an(g, k, [, c], ort = MITTE, schale = k.schale) { k.ziel = (k.schnell ? 1.5 : 3) * 2 * PI; k.wa = undefined; k.c0 = new T.Color(schale.userData.f.material.color); k.c1 = farbe(c); k.ort = ort; k.wart = anFuellen(g, k, ort) / 1000; k.loe = loeffel(k, k.st === 'ruehren' ? 'schneebesen' : 'loeffel'); k.loe.position.copy(ort).add(v3(0, .05, 0)); kochGui(g, k.st === 'braten' ? 'Anbraten' : k.st === 'topf' ? 'Kochen und umrühren' : 'Rühren', k.st === 'braten' ? 'Rühr in der Pfanne im Kreis. Mit frischem Öl!' : k.st === 'topf' ? `Rühr im Kreis, bis es fertig ist. Mit einem sauberen Löffel.` : 'Rühr mit dem Finger im Kreis, bis alles glatt ist.', '<p class="zk-kreis" aria-hidden="true"></p>'); },
      move(g, k, p) { if (k.wart > 0 || k.danach) return; k.fort = Math.min(k.ziel, k.fort + kreis(g, p, k.ort)); const t = k.fort / k.ziel; (k.topf || k.schale).userData.f.material.color.copy(k.c0).lerp(k.c1, t); Spiel.stand((k.i + t) / k.schritte.length, k.r.n); if (t >= 1) { k.danach = .7; Spiel.wort(k.st === 'topf' ? 'Fertig gekocht!' : k.st === 'braten' ? 'Schön angebraten!' : 'Schön glatt!', k.ort.clone().add(v3(0, .5, 0))); Snd.gut(6); } if (Math.random() < .08) k.st === 'braten' ? Snd.wisch?.() : Snd.blub(); },
      step(g, k, dt) { if (k.wart > 0) k.wart -= dt; const a = k.winkel ?? g.t * 2, r = .14; k.loe.position.set(k.ort.x + Math.cos(a) * r, k.ort.y + .08, k.ort.z + Math.sin(a) * r); k.loe.rotation.y = -a; },
    },
    braten: { an(g, k, s) { k.topf = behaelter('pfanne'); k.topf.position.copy(HERD); k.grp.add(k.topf); g.herdM.emissiveIntensity = 1.4; k.topf.userData.f.material.color.copy(farbe('#f4ead0')); ST.ruehren.an(g, k, s, HERD, k.topf); for (let i = 0; i < 14; i++) { const c = k.r.z[i % k.r.z.length], b = new T.Mesh(new T.BoxGeometry(.06, .05, .06), M(Z[c] ? Z[c][4] : '#f4b400')); b.geometry.userData.own = true; b.position.set(Math.cos(i * 2.4) * .18 * Math.sqrt(i / 14), .1, Math.sin(i * 2.4) * .18 * Math.sqrt(i / 14)); k.topf.add(b); } }, move(g, k, p) { ST.ruehren.move(g, k, p); }, step(g, k, dt) { ST.ruehren.step(g, k, dt); k.topf.children.forEach((c, i) => { if (i > 2) c.position.y = .09 + Math.abs(Math.sin(g.t * 9 + i)) * .03; }); if (Math.random() < dt * 6) Spiel.fx.staub(HERD.clone().add(v3(0, .2, 0)), 1, '#ffffff', .3); } },
    topf: { an(g, k, s) { k.topf = behaelter('topf'); k.topf.position.copy(HERD); k.grp.add(k.topf); g.herdM.emissiveIntensity = 1.4; k.topf.userData.f.material.color.copy(farbe('#f2f0e6')); ST.ruehren.an(g, k, s, HERD, k.topf); k.min = k.r.min; }, move(g, k, p) { ST.ruehren.move(g, k, p); const e = Spiel.gui.querySelector('.zk-schritt small'); if (e && !k.danach) e.textContent = `Rühr im Kreis. Noch ${Math.max(1, Math.ceil(k.min * (1 - k.fort / k.ziel)))} Minuten.`; }, step(g, k, dt) { ST.ruehren.step(g, k, dt); k.loe.position.y += .15; if (Math.random() < dt * 5) Spiel.fx.staub(HERD.clone().add(v3((Math.random() - .5) * .3, .45, 0)), 1, '#ffffff', .4); } },
    pfanne: {
      an(g, k, [, c, n]) { k.n = n; k.flips = 0; k.braun = 0; k.flip = -1; k.wart = anFuellen(g, k, MITTE) / 1000; k.topf = behaelter('pfanne'); k.topf.position.copy(HERD); k.grp.add(k.topf); g.herdM.emissiveIntensity = 1.4; k.teig = k.topf.userData.f; k.roh = farbe(c); k.teig.material.color.copy(k.roh); k.teig.scale.set(.85, 1, .85); kochGui(g, 'In der Pfanne', 'Warte, bis es goldbraun ist. Dann tipp auf Wenden!', '<div class="zk-braun" aria-hidden="true"><i></i></div><button class="knopf gelb" data-g="wenden">Wenden!</button>'); },
      wenden(g, k) { if (k.flip >= 0 || k.wart > 0 || k.flips >= k.n) return; if (k.braun < .38) { Spiel.wort('Noch ein bisschen warten', HERD.clone().add(v3(0, .55, 0)), 'lang'); return Snd.klack(); } k.flip = 0; k.flips++; Spiel.wort(k.braun < .82 ? 'Goldbraun!' : 'Schön knusprig!', HERD.clone().add(v3(0, .6, 0))); Snd.wusch?.(); },
      down(g, k) { this.wenden(g, k); }, knopf(g, k, w) { if (w === 'wenden') this.wenden(g, k); },
      step(g, k, dt) {
        if (k.wart > 0) { k.wart -= dt; return; } const gold = farbe('#e0a040'), dunkel = farbe('#9a5a20');
        if (k.flip >= 0) { k.flip += dt * 2.6; const t = Math.min(1, k.flip); k.teig.position.y = .07 + Math.sin(t * PI) * .35; k.teig.rotation.x = t * PI; if (t >= 1) { k.flip = -1; k.teig.rotation.x = 0; k.teig.position.y = .07; k.braun = 0; Snd.klack(); if (k.flips >= k.n) { k.teig.material.color.copy(gold); k.danach = .6; Snd.gut(6); } } return; }
        if (k.flips >= k.n) return; k.braun += dt * .26; const b = k.braun; k.teig.material.color.copy(k.roh).lerp(gold, Math.min(1, b / .6)); if (b > .6) k.teig.material.color.lerp(dunkel, Math.min(1, (b - .6) / .7)); const i = Spiel.gui.querySelector('.zk-braun i'); if (i) i.style.left = Math.min(100, b / 1.15 * 100) + '%'; if (Math.random() < dt * 4) Spiel.fx.staub(HERD.clone().add(v3(0, .15, 0)), 1, '#ffffff', .25); if (b > 1.15) { this.wenden(g, k); Spiel.wort('Knusprig! Schmeckt trotzdem.', HERD.clone().add(v3(0, .8, 0)), 'lang'); }
      },
    },
    ofen: {
      an(g, k, [, min]) { k.min = min; k.wart = anFuellen(g, k, MITTE) / 1000; k.blech = new T.Group(); bx(k.blech, '#5d6470', [.8, .03, .6], [0, .015, 0], undefined, .01); const d = norm(gericht(k.r), .6); d.position.y = .03; k.blech.add(d); k.blech.position.copy(MITTE); k.blech.scale.setScalar(.001); k.grp.add(k.blech); k.ph = 'bereit'; k.schale.visible = false; kochGui(g, 'Ab in den Ofen', `${min} Minuten backen. Ein Erwachsener hilft mit den Topflappen.`, '<button class="knopf gelb" data-g="ofen">In den Ofen</button>'); },
      knopf(g, k, w) { if (w === 'ofen' && k.ph === 'bereit' && k.wart <= 0) { k.ph = 'rein'; flieg(g, k.blech, OFEN, .6, () => { k.blech.visible = false; g.ofenM.emissiveIntensity = 1.3; k.uhr = k.schnell ? 3 : 5; k.ph = 'backt'; kochGui(g, 'Es backt …', 'Gleich fertig. Riechst du das?', `<div class="zk-uhr"><b>${k.min}</b><small>Minuten</small></div>`); }); Snd.wusch?.(); } if (w === 'auf' && k.ph === 'fertig') { k.ph = 'raus'; g.ofenM.emissiveIntensity = 0; k.blech.visible = true; flieg(g, k.blech, MITTE, .6, () => { k.danach = .5; }); Spiel.fx.staub(OFEN.clone().add(v3(0, .3, .2)), 6, '#ffffff', .5); } },
      down(g, k) { this.knopf(g, k, k.ph === 'bereit' ? 'ofen' : 'auf'); },
      step(g, k, dt) { if (k.wart > 0) { k.wart -= dt; return; } if (k.ph === 'bereit') k.blech.scale.setScalar(Math.min(1, k.blech.scale.x + dt * 3)); if (k.ph === 'backt') { const alt = Math.ceil(k.uhr * 2); k.uhr -= dt; const e = Spiel.gui.querySelector('.zk-uhr b'); if (e) e.textContent = Math.max(0, Math.ceil(k.min * k.uhr / (k.schnell ? 3 : 5))); if (Math.ceil(k.uhr * 2) !== alt) Snd.klack(); g.ofenM.emissiveIntensity = 1.1 + Math.sin(g.t * 6) * .25; if (k.uhr <= 0) { k.ph = 'fertig'; Snd.pling(); kochGui(g, 'Pling! Fertig gebacken.', 'Topflappen an und raus damit!', '<button class="knopf gelb" data-g="auf">Ofen auf</button>'); } } },
    },
    geraet: {
      an(g, k, [, id]) { k.gid = id; k.wart = anFuellen(g, k, MITTE) / 1000; k.schale.visible = false; k.ger = norm(geraetModell(id), id === 'pizzaofen' ? .9 : .6); k.ger.position.copy(MITTE); if (id === 'pizzaofen') k.ger.position.y = .95; k.grp.add(k.ger); k.ph = 'bereit';
        const t = { mixer: ['Mixen', 'Halt den Knopf gedrückt, bis alles cremig ist.'], waffeleisen: ['Waffeleisen', 'Teig hinein, Deckel zu. Dein eigenes Waffeleisen hat keine fremden Krümel.'], toaster: ['Toasten', 'Brot hinein. Dein eigener Toaster ist nur für glutenfreies Brot.'], pizzaofen: ['Pizzaofen', 'Pizza hinein. In deinem Pizzaofen war nie Weizenmehl.'], brotback: ['Brotbackautomat', 'Programm „glutenfrei“ und Start! Die drei Stunden spulen wir vor.'] }[id];
        kochGui(g, t[0], t[1], id === 'mixer' ? '<div class="zk-braun voll" aria-hidden="true"><i></i></div><button class="knopf gelb zk-halten" data-g="halt">Gedrückt halten</button>' : '<button class="knopf gelb" data-g="an">Einschalten</button>');
        if (id === 'mixer') { const b = Spiel.gui.querySelector('.zk-halten'); const an = e => { e.preventDefault(); k.halt = 1; }, aus = () => { k.halt = 0; }; b.addEventListener('pointerdown', an); for (const x of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(x, aus); b.addEventListener('contextmenu', e => e.preventDefault()); } },
      down(g, k) { if (k.gid === 'mixer') k.halt = 1; else this.knopf(g, k, k.ph === 'bereit' ? 'an' : 'raus'); }, up(g, k) { k.halt = 0; },
      knopf(g, k, w) { if (w === 'an' && k.ph === 'bereit' && k.wart <= 0) { k.ph = 'laeuft'; k.uhr = k.schnell ? 2.5 : 4; Snd.klack(); kochGui(g, 'Läuft …', k.gid === 'brotback' ? 'Das Brot geht auf und backt.' : 'Gleich fertig!', '<div class="zk-uhr klein"><b>…</b></div>'); } if (w === 'raus' && k.ph === 'fertig') { k.ph = 'raus'; k.danach = .3; } },
      step(g, k, dt) {
        if (k.wart > 0) { k.wart -= dt; return; }
        if (k.gid === 'mixer') { if (k.halt && !k.danach) { k.fort = Math.min(1, k.fort + dt * .45); k.ger.rotation.y = Math.sin(g.t * 40) * .03; if (Math.random() < dt * 8) Snd.brumm(); } const i = Spiel.gui.querySelector('.zk-braun i'); if (i) i.style.width = k.fort * 100 + '%'; Spiel.stand((k.i + k.fort) / k.schritte.length, k.r.n); if (k.fort >= 1 && !k.danach) { k.danach = .7; Spiel.wort('Schön cremig!', MITTE.clone().add(v3(0, .9, 0))); Snd.gut(6); } return; }
        if (k.ph === 'laeuft') { k.uhr -= dt; k.ger.position.y = MITTE.y + (k.gid === 'pizzaofen' ? -.05 : 0) + Math.abs(Math.sin(g.t * 30)) * .005; if (Math.random() < dt * 4) Spiel.fx.staub(MITTE.clone().add(v3(0, .6, 0)), 1, '#ffffff', .35); if (k.uhr <= 0) { k.ph = 'fertig'; Snd.pling(); kochGui(g, 'Fertig!', 'Vorsichtig herausnehmen, es ist heiß.', '<button class="knopf gelb" data-g="raus">Herausnehmen</button>'); } }
      },
    },
  };
  function anrichten(g) {
    const k = g.k, r = k.r, d = D(); g.ph = 'fertig'; for (const c of [...k.grp.children]) c.visible = false; g.herdM.emissiveIntensity = 0; g.ofenM.emissiveIntensity = 0;
    const m = norm(gericht(r), .85); m.position.copy(MITTE); m.scale.multiplyScalar(.01); k.grp.add(m); k.gericht = m; k.auf = 0; Spiel.fx.funken(MITTE.clone().add(v3(0, .4, 0)), 30, ['#ffd84a', '#ff8fb4', '#ffffff'], .7); Snd.fanfare(); g.froh = g.t + 2.5; Spiel.stand(1, r.n);
    if (k.modus === 'rest') return servieren(g);
    const erstes = !d.gk[r.id]; d.gk[r.id] = (d.gk[r.id] || 0) + 1; const neuR = erstes && !r.er ? entdecke(d) : null; speichern();
    const lob = ziehe('lob', LOBK);
    Spiel.gui.innerHTML = `<div class="zk-unten zk-fertig"><div class="zk-karte"><em>Fertig!</em><h2>${esc(r.n)}</h2><p>${lob}</p>${neuR ? `<div class="zk-neu">${img('r:' + neuR)}<span><b>Neues Rezept entdeckt!</b><small>${R[neuR].n}</small></span></div>` : ''}<div class="zk-zwei"><button class="knopf gelb" data-g="familie">Familie einladen</button><button class="knopf hell" data-g="geniessen">Selbst genießen</button></div></div></div>`; bilder(Spiel.gui);
  }

  // ---------- Familie bekochen ----------
  const LOB = {
    mareike: ['Danke, mein Schatz. Das Baby strampelt vor Freude.', 'Das schmeckt wunderbar. Kochst du das bald wieder?', 'Mmh, das hast du so liebevoll gemacht.', 'Ich bin so stolz auf meine Köchin.', 'Das ist richtig lecker geworden!', 'Danke, dass du für uns alle gekocht hast.'],
    dagmar: ['So lecker! Das Rezept schreibe ich mir auf.', 'Da kann ich noch was von dir lernen.', 'Kind, das schmeckt ja herrlich!', 'So fein gewürzt, wunderbar.', 'Davon nehme ich gern noch etwas.', 'Wie schön, dass du so gut kochen kannst.'],
    ulrich: ['Hervorragend! Ich nehme noch einen Nachschlag.', 'Und das ist alles glutenfrei? Respekt, Frau Köchin.', 'Einmal mit Sternchen, bitte!', 'Das schmeckt wie im besten Restaurant.', 'Da lasse ich keinen Krümel übrig.', 'Prima gemacht, das hat geschmeckt!'],
    lars: ['Besser als in jedem Wirtshaus in Bayern!', 'Das ist so gut, da sage ich sogar mal nichts Lustiges.', 'Hmm! Darf ich das Rezept für meine Küche haben?', 'Wow, schmeckt fantastisch!', 'Ich gebe dir fünf von fünf Kochmützen!', 'Das muss ich unbedingt nochmal essen.'],
    johanna: ['Das ist das beste Essen der Welt!', 'Zeigst du mir, wie das geht?', 'Lecker! Kochst du morgen wieder?', 'Mmmh, ich will mehr!', 'Du bist echt eine tolle Köchin.', 'Das schmeckt nach Ferien!'],
    paulina: ['Und ich musste gar nicht fragen, ob es glutenfrei ist!', 'Lecker! Du hast an alles gedacht.', 'Super! Das will ich auch mal kochen.', 'Hmm, so gut!', 'Danke, dass du an meine Glutenfrei-Regeln denkst.', 'Das ist richtig lecker geworden!'],
  };
  function familie(g) {
    g.ph = 'tisch'; g.ziel = quer() ? TISCHQ : TISCH; Spiel.gui.innerHTML = ''; const r = g.k.r, wer = ['mareike', 'dagmar', 'ulrich', 'lars', S.wer === 'paulina' ? 'johanna' : 'paulina'];
    g.gaeste = wer.map((w, i) => { const f = Fig.mensch(w), p = SITZE[[2, 1, 3, 0, 4][i]]; f.position.set(p.x, .06, p.z); f.rotation.y = Math.atan2(TC.x - p.x, TC.z - p.z); f.userData.wer = w; f.userData.p = p; g.root.add(f); const t = norm(gericht(r), .5), z = v3(p.x + (TC.x - p.x) * .45, .84, p.z + (TC.z - p.z) * .45); t.position.copy(z); g.root.add(t); f.userData.tel = t; return f; });
    g.koch.position.set(TC.x + 1.6, 0, TC.z + .9); g.koch.rotation.y = Math.atan2(TC.x - g.koch.position.x, TC.z - g.koch.position.z) + .6; g.k.grp.visible = false; g.rede = 0; g.redeT = 1.2; g.fertigT = 0;
  }
  function familieStep(g, dt) {
    g.gaeste.forEach((f, i) => { const red = g.rede - 1 === i && g.redeT > -2.2; f.userData.mund = red ? (Math.sin(g.t * 18 + i) > 0 ? 3 : 0) : null; f.userData.pose(g.redeT < 0 && g.rede - 1 === i || g.aus ? 'jubel' : 'sitzen', g.t * 2 + i); });
    if (g.rede < g.gaeste.length + 1) { g.redeT -= dt; if (g.redeT <= 0 && g.rede < g.gaeste.length) { const f = g.gaeste[g.rede], w = f.userData.wer; g.rede++; g.redeT = 2.1; Snd.blub(); const lt = ziehe('fam-' + w, LOB[w]); Spiel.gui.innerHTML = `<div class="zk-blase" id="zk-blase"><b>${FAMILIE[w].name}</b>${esc(lt)}</div><div class="zk-unten"><button class="knopf hell" data-g="weiterreden">Weiter</button></div>`; g.blase = f; if (typeof Familie !== 'undefined' && S.ton) Familie.lies(w, lt, { el: $('zk-blase'), wo: 'kochlob', an: d => { if (Spiel.g === g) g.redeT = Math.max(g.redeT, d + .4); } }); /* echte Stimme; die nächste Person wartet, bis der Satz zu Ende ist */ } else if (g.redeT <= 0 && g.rede === g.gaeste.length) { g.rede++; g.blase = null; Spiel.gui.innerHTML = `<div class="zk-unten zk-fertig"><div class="zk-karte"><em>Guten Appetit!</em><h2>Alle sind satt und glücklich</h2><p>Du hast für deine Familie gekocht. Das ist ein echtes Geschenk.</p><button class="knopf gelb breit" data-g="ende">Fertig</button></div></div>`; konfetti(30); Snd.gut(5); } }
    /* Sprechblase immer ueber allen Koepfen, damit sie niemanden verdeckt. Der Zipfel zeigt zur Person, die spricht. */
    if (g.blase) { const e = $('zk-blase'); if (e) { const kopf = f => { const w = f.getWorldPosition(v3(0, 0, 0)); w.y += 2.05; return Spiel.ort(w); }, x = kopf(g.blase)[0], y = Math.min(...g.gaeste.map(f => kopf(f)[1])) - 6, lx = klemm(x, 135, Spiel.host.clientWidth - 135), r = Math.max(0, e.offsetWidth / 2 - 24); e.style.left = lx + 'px'; e.style.top = klemm(y, 120, Spiel.host.clientHeight - 220) + 'px'; e.style.setProperty('--zk-zipfel', klemm(x - lx, -r, r) + 'px'); } }
  }

  // ---------- Restaurant ----------
  const GAESTE = [['Frau Huber', { fem: 1, f: '#2b8de6', hair: '#6b4223', skin: '#f0be98' }], ['Herr Maier', { f: '#ffffff', hose: '#6b4223', hut: '#3f6b3a', bart: 1, skin: '#e8b48f' }], ['Leni', { fem: 1, f: '#ef5d60', hair: '#e0b25a', skin: '#f5c8aa' }], ['Herr Okafor', { f: '#ffc928', hose: '#34466b', glatz: 1, hair: '#2a1d14', skin: '#8d5a3b' }], ['Frau Yilmaz', { fem: 1, f: '#7a3fa0', hair: '#2a1d14', skin: '#d9a07a' }], ['Toni', { f: '#7ec8e3', hose: '#5f391d', hut: '#b4457a', skin: '#f0be98' }], ['Frau Nguyen', { fem: 1, f: '#23a566', hair: '#1d1612', skin: '#e8c39e' }], ['Sepp', { f: '#ffffff', hose: '#3a2516', weste: '#c0392b', voll: 1, bart: 1, hair: '#8a8a8a', skin: '#e8b48f' }]];
  function restaurant(g) {
    const d = D(), menu = [...gekocht(d)].filter(id => { const r = rezept(id); return r && (!r.ger || d.ge.includes(r.ger)); });
    if (menu.length < 2) { Spiel.gui.innerHTML = `<div class="zk-unten zk-fertig"><div class="zk-karte"><em>Bald!</em><h2>Dein Restaurant</h2><p>Koch erst zwei verschiedene Rezepte. Dann hast du eine Speisekarte und kannst eröffnen.</p><div class="zk-zwei"><button class="knopf gelb" data-g="kochen">Kochen</button><button class="knopf hell" data-g="hub">Zurück</button></div></div></div>`; return; }
    g.ph = 'rest'; g.ziel = REST; g.menu = menu; g.koch.position.set(TC.x + 1.6, 0, TC.z + 1.2); g.koch.rotation.y = Math.atan2(-1.6, -1.2);
    if (!d.rs.name) { Spiel.gui.innerHTML = `<div class="zk-unten zk-fertig"><div class="zk-karte"><em>Eröffnung!</em><h2>Wie soll dein Restaurant heißen?</h2><input class="zk-eingabe" id="zk-rname" maxlength="24" autocomplete="off" value="${esc(S.name)}s Zauberküche"><button class="knopf gelb breit" data-g="eroeffnen">Restaurant eröffnen</button></div></div>`; return; }
    schicht(g);
  }
  function schicht(g) {
    const d = D(); g.gz = mische(GAESTE).slice(0, d.ge.includes('tisch2') ? 6 : 4).map((x, i) => ({ name: x[0], o: x[1], zoe: i === 1 || Math.random() < .25, sitz: i < 4 ? SITZE[[1, 2, 3, 0][i]] : SITZE2[i - 4], wunsch: Math.random() < .25 ? '' : zufall(g.menu) }));
    g.gi = -1; g.verdient = 0; g.figs = []; naechsterGast(g);
  }
  function gastFigur(o) { const f = K.figur({ mood: 5, kranz: 0, ...o }); f.scale.setScalar(.78); return f; }
  function naechsterGast(g) {
    g.gi++; if (g.gi >= g.gz.length) return feierabend(g); const x = g.gz[g.gi], f = gastFigur(x.o); f.position.set(6, 0, 1.6); g.root.add(f); x.f = f; x.t = 0; x.ph = 'kommt'; g.ph = 'rest'; g.ziel = REST; g.blase = null;
    Spiel.gui.innerHTML = ''; Spiel.stand(g.gi / g.gz.length, `Gast ${g.gi + 1} von ${g.gz.length}`);
  }
  function gastSetzt(g, x) {
    x.ph = 'sitzt'; Snd.blub(); const r = x.wunsch && rezept(x.wunsch), zoe = x.zoe ? `<span class="zk-zoe">Hat Zöliakie, wie ${ich()}</span>` : '';
    if (r) Spiel.gui.innerHTML = `<div class="zk-blase gast" id="zk-blase"><b>${x.name}</b>${zoe}Ich hätte gern: ${esc(r.n)}!</div><div class="zk-unten zk-bestell"><div class="zk-bk">${img('r:' + x.wunsch)}<span><b>${esc(r.n)}</b><small>Bestellung von ${x.name}</small></span></div><button class="knopf gelb breit" data-g="annehmen">Bestellung annehmen</button></div>`;
    else { const w = mische(g.menu).slice(0, 3); Spiel.gui.innerHTML = `<div class="zk-blase gast" id="zk-blase"><b>${x.name}</b>${zoe}Überrasch mich! Was empfiehlst du?</div><div class="zk-unten zk-bestell"><p class="zk-wahl-t">Was empfiehlst du?</p><div class="zk-wahl">${w.map(id => `<button class="zk-wk" data-g="wahl:${id}">${img('r:' + id)}<b>${esc(rezept(id).n)}</b></button>`).join('')}</div></div>`; }
    bilder(Spiel.gui); g.blase = x.f;
  }
  function frage(g, x) { const f = frageWahl(), an = mische([[f[1], 1], [f[2], 0], ...(f[4] ? [[f[4], 0]] : [])]); x.frage = f; Spiel.gui.innerHTML = `<div class="zk-blase gast" id="zk-blase"><b>${x.name}</b>${esc(f[0])}</div><div class="zk-unten zk-bestell"><p class="zk-wahl-t">Was sagst du?</p>${an.map(([t, ok]) => `<button class="knopf hell breit" data-g="antw:${ok}">${esc(t)}</button>`).join('')}</div>`; }
  function antwort(g, x, ok) { frageErgebnis(x.frage, ok); Spiel.gui.innerHTML = `<div class="zk-blase gast" id="zk-blase"><b>${x.name}</b>${esc(ok ? ziehe('gastok', GASTOK) : ziehe('gastnein', GASTNEIN))}</div><div class="zk-unten zk-bestell"><div class="zk-antwort ${ok ? 'zk-gr' : ''}"><b>${ok ? 'Genau richtig!' : 'So ist es sicher:'}</b><p>${ok ? '' : esc(x.frage[1]) + ' '}${esc(x.frage[3])}</p></div><button class="knopf gelb breit" data-g="kochen1">Jetzt kochen</button></div>`; if (ok) Snd.gut(5); }
  function servieren(g) {
    const x = g.gz[g.gi]; setTimeout(() => { if (Spiel.g !== g || g.aus) return; g.ph = 'rest'; g.ziel = REST; g.k.grp.visible = false; const s = x.sitz, c = s === SITZE2[0] || s === SITZE2[1] ? T2 : TC, t = norm(gericht(g.k.r), .48); t.position.set(s.x + (c.x - s.x) * .42, .84, s.z + (c.z - s.z) * .42); g.root.add(t); g.koch.position.set(TC.x + 1.6, 0, TC.z + 1.2); g.koch.rotation.y = Math.atan2(-1.6, -1.2); x.froh = 2.5; Spiel.fx.funken(t.position.clone().add(v3(0, .3, 0)), 20, ['#ffd84a', '#ffffff'], .6);
      const preis = 4 + Math.floor(Math.random() * 4), tip = 1 + Math.floor(Math.random() * 3); S.geld += preis + tip; g.verdient += preis + tip; speichern(); Snd.kauf();
      setTimeout(() => Spiel.g === g && Spiel.wort('+' + geldT(preis + tip), x.f.position.clone().add(v3(0, 1.8, 0)), 'lang'), 400);
      Spiel.gui.innerHTML = `<div class="zk-blase gast" id="zk-blase"><b>${x.name}</b>${esc(ziehe('gastlob', GASTLOB))}</div><div class="zk-unten zk-bestell"><div class="zk-kasse">${MZ()}<span><b>${geldT(preis)} + ${geldT(tip)} Trinkgeld</b><small>Heute schon ${geldT(g.verdient)}</small></span></div><button class="knopf gelb breit" data-g="naechster">${g.gi + 1 < g.gz.length ? 'Nächster Gast' : 'Feierabend'}</button></div>`; g.blase = x.f;
    }, 1300);
  }
  function feierabend(g) { const d = D(); d.rs.n++; d.rs.geld += g.verdient; speichern(); g.blase = null; Spiel.gui.innerHTML = `<div class="zk-unten zk-fertig"><div class="zk-karte"><em>Feierabend!</em><h2>${esc(d.rs.name)}</h2><p>${g.gz.length} glückliche Gäste. Du hast heute ${geldT(g.verdient)} verdient.</p><button class="knopf gelb breit" data-g="restende">Fertig</button></div></div>`; konfetti(40); Snd.fanfare(); }
  function restStep(g, dt) {
    (g.gz || []).forEach((x, i) => { if (!x.f) return; const f = x.f, s = x.sitz, c = s === SITZE2[0] || s === SITZE2[1] ? T2 : TC; if (x.ph === 'kommt') { x.t += dt / 1.6; const t = Math.min(1, x.t); f.position.set(6 + (s.x - 6) * t, 0, 1.6 + (s.z - 1.6) * t); f.rotation.y = Math.atan2(s.x - 6, s.z - 1.6); f.userData.pose('gehen', g.t * 6); if (t >= 1) gastSetzt(g, x); return; }
      f.position.set(s.x, .18, s.z); f.rotation.y = Math.atan2(c.x - s.x, c.z - s.z); if (x.froh > 0) x.froh -= dt; f.userData.pose(x.froh > 0 || g.aus ? 'jubel' : '', g.t * 2 + i); const ch = f.children; if (!(x.froh > 0)) for (const b of [ch[3], ch[4]]) if (b) b.rotation.x = -1.45; });
    if (g.blase) { const e = $('zk-blase'), w = g.blase.getWorldPosition(v3(0, 0, 0)); w.y += g.blase.userData.wer ? 2.05 : 1.55; if (e) { const [x, y] = Spiel.ort(w); e.style.left = klemm(x, 135, Spiel.host.clientWidth - 135) + 'px'; e.style.top = klemm(y, 120, Spiel.host.clientHeight - 260) + 'px'; } }
  }

  // ---------- Gluten-Detektiv: Finde die Gefahren in der Küche ----------
  const GEFAHR = [
    ['toaster', [-4.55, 1, -3.3], 1, 'Toaster mit Brotkrümeln', 'In einem normalen Toaster liegen Krümel mit Gluten. Glutenfreies Brot kommt in einen eigenen Toaster.'],
    ['brett', [-1.25, 1, -3.3], 1, 'Holzbrett vom Weizenbrot', 'In den Ritzen von Holzbrettern bleiben Krümel hängen. Glutenfreies Essen kommt auf ein eigenes Brett.'],
    ['loeffel', [-2.35, 1, -3.4], 1, 'Löffel aus dem Nudeltopf', 'Der Löffel war in normalen Nudeln. Für die glutenfreie Soße nimmt man einen sauberen Löffel.'],
    ['mehl', [.9, 1, -3.3], 1, 'Offenes Weizenmehl', 'Mehlstaub fliegt durch die Luft und landet überall, auch auf glutenfreiem Essen.'],
    ['butter', [-1.2, 1, -.3], 1, 'Butter mit Krümeln', 'Wer Brot mit Gluten schmiert, bringt Krümel in die Butter. Glutenfreie Esser bekommen eigene Butter.'],
    ['marmelade', [.2, 1, -.25], 1, 'Marmelade mit Krümeln', 'Das Messer war vorher auf dem Weizenbrot. Jetzt sind Krümel im Glas. Besser: eigene Gläser.'],
    ['fritteuse', [.9, 1, -.62], 1, 'Frittieröl vom Schnitzel', 'In diesem Öl waren panierte Schnitzel. Pommes daraus sind nicht mehr glutenfrei. Frisches Öl oder der Ofen sind sicher.'],
    ['obst', [3.9, .84, -.8], 0, 'Obstschale', 'Frisches Obst ist von Natur aus glutenfrei. Alles sicher!'],
    ['gftoaster', [-.3, 1, -.95], 0, 'Der eigene Toaster', 'Dieser Toaster ist nur für glutenfreies Brot. Sicher!'],
    ['gfmehl', [-3.65, 1, -3.3], 0, 'Mehl mit Siegel', 'Die durchgestrichene Ähre heißt: glutenfrei. Dieses Mehl ist sicher.'],
    ['pbrett', [BRETT.x, 1, BRETT.z], 0, 'Das bunte eigene Brett', 'Das bunte Brett wird nur für glutenfreies Essen benutzt. Sicher!'],
  ];
  function gefahrModell(id) {
    const q = new T.Group(), krumen = (n, r, y = .02, c = '#a0612c') => { for (let i = 0; i < n; i++) sp(q, c, .022, [Math.cos(i * 2.4) * r * Math.sqrt((i + 1) / n), y, Math.sin(i * 2.4) * r * Math.sqrt((i + 1) / n)]); };
    if (id === 'toaster') { toaster(q, '#c9d2da', 0); bx(q, '#e3b25a', [.36, .3, .04], [0, .62, -.08], undefined, .04); krumen(14, .5); }
    if (id === 'brett') { bx(q, M('#b07a45', { art: 'holz' }), [.9, .05, .55], [0, .025, 0], undefined, .02); const b = new T.Group(); ESSEN('brot')(b); b.scale.setScalar(.45); b.position.set(-.1, .05, 0); q.add(b); bx(q, K.STEEL, [.4, .015, .05], [.25, .07, .18], [0, .4, 0], .005); krumen(16, .35, .07); }
    if (id === 'loeffel') { cy(q, K.STEEL, [.25, .23, .3, 24], [-.22, .15, 0]); for (let i = 0; i < 8; i++) to(q, '#f2cf7a', [.1 + (i % 3) * .04, .018], [-.22 + Math.sin(i) * .06, .3, Math.cos(i) * .06], [1.5, i, 0]); cy(q, '#2a2d38', [.2, .18, .06, 24], [.3, .03, .05]); cy(q, '#c0392b', [.17, .17, .02, 24], [.3, .065, .05]); cp(q, K.STEEL, [.018, .55], [.05, .32, .02], [0, 0, 1.2]); sp(q, '#f2cf7a', .03, [.2, .2, .03]); }
    if (id === 'mehl') { const p = norm(ding('weizenmehl'), .5); p.rotation.z = -.25; q.add(p); cy(q, '#fbfaf6', [.3, .34, .02, 20], [.25, .01, .1]); for (let i = 0; i < 9; i++) sp(q, M('#ffffff', { transparent: true, opacity: .45 }), .09 + (i % 3) * .04, [.05 + Math.cos(i * 2) * .2, .55 + i * .07, Math.sin(i * 3) * .12]); }
    if (id === 'butter') { bx(q, '#fbfbf7', [.55, .05, .36], [0, .025, 0], undefined, .02); bx(q, '#ffe08a', [.38, .15, .22], [0, .12, 0], undefined, .04); krumen(12, .14, .2); bx(q, K.STEEL, [.3, .015, .04], [.18, .21, .12], [0, .6, .2], .005); }
    if (id === 'marmelade') { cy(q, M('#e8f4f2', { roughness: .1 }), [.13, .13, .28, 20], [0, .14, 0]); cy(q, '#b71c1c', [.115, .115, .22, 20], [0, .13, 0]); bx(q, K.STEEL, [.04, .36, .015], [.03, .38, 0], [0, 0, -.25], .005); bx(q, '#3a3f4a', [.05, .16, .03], [.09, .6, 0], [0, 0, -.25], .01); krumen(10, .09, .27); krumen(6, .2, .01); }
    if (id === 'fritteuse') { bx(q, '#c9d2da', [.62, .36, .48], [0, .18, 0], undefined, .05); bx(q, '#d9a52a', [.5, .02, .36], [0, .35, 0], undefined, .01); for (let i = 0; i < 4; i++) sp(q, M('#c98a3c', { roughness: 1, art: 'fels' }), .1, [-.14 + i * .1, .38, (i % 2 - .5) * .1], [1.3, .4, .8]); cy(q, '#22252e', [.02, .02, .4, 6], [0, .45, .34], [1.2, 0, 0]); }
    if (id === 'obst') { la(q, '#f6c3d1', [[.001, 0], [.3, 0], [.45, .18], [.001, .1]], [0, 0, 0]); sp(q, '#e5383b', .12, [-.1, .2, 0]); sp(q, '#f7931e', .12, [.12, .2, .05]); to(q, '#ffd84a', [.16, .04, 1.6], [0, .28, -.08], [0, 0, 2.4]); }
    if (id === 'gftoaster') toaster(q, BEERE, 1);
    if (id === 'gfmehl') q.add(norm(ding('gfmehl'), .5));
    return q;
  }
  // Abwechslung beim Detektiv: jedes Mal eine andere Auswahl, andere Plätze und andere Erklärungen
  const DETALT = {
    toaster: 'Im Krümelfach vom normalen Toaster sammelt sich Weizen. Für glutenfreies Brot gibt es einen eigenen Toaster oder Toast-Taschen.',
    brett: 'Auf diesem Brett wurde Weizenbrot geschnitten. Die Krümel sitzen tief in den Rillen. Ein eigenes Brett ist sicher.',
    loeffel: 'Abwischen reicht nicht: Am Löffel klebt Nudelwasser mit Gluten. Ein sauberer Löffel ist sicher.',
    mehl: 'Offenes Weizenmehl staubt. Der Staub schwebt eine Weile und landet dann auf allem. Deckel drauf!',
    butter: 'In dieser Butter stecken Brotkrümel. Eine eigene Butterdose schützt glutenfreies Brot.',
    marmelade: 'Mit dem Brotmesser sind Krümel ins Glas gekommen. Ein sauberer Löffel und ein eigenes Glas sind sicher.',
    fritteuse: 'Hier wurde Paniertes frittiert. Das Gluten bleibt im Öl, auch wenn es heiß ist.',
    obst: 'Obst ist von Natur aus glutenfrei. Einfach waschen und genießen!',
    gftoaster: 'Ein Toaster nur für glutenfreies Brot: Hier kommt kein Weizenkrümel hinein.',
    gfmehl: 'Die durchgestrichene Ähre auf der Packung heißt: glutenfrei. Damit kannst du sicher backen.',
    pbrett: 'Dieses bunte Brett gehört nur dem glutenfreien Essen. So erkennt es jeder sofort.',
  };
  const DETINTRO = ['Wo könnte Gluten auf glutenfreies Essen kommen? Tipp darauf.', 'Gleich kommt Besuch mit Zöliakie. Wo lauert Gluten? Tipp darauf.', 'Oh je, hier wurde gerade normales Brot gemacht. Wo sind Krümel versteckt?', 'Bevor wir glutenfrei kochen: Was ist hier nicht sicher? Tipp darauf.', 'Detektivinnen-Blick an! Was könnte glutenfreies Essen gefährden?', 'Tyson hat schon geschnüffelt. Findest du die Gefahren auch?', 'Heute gibt es ein Fest. Schau genau: Wo könnte Gluten hinkommen?', 'Lupe raus! Welche Dinge sind für glutenfreies Essen gefährlich?'];
  const DETLOB = ['Alle gefunden! Du bist eine echte Gluten-Detektivin.', 'Alle gefunden! Dir entgeht kein Krümel.', 'Super! Diese Küche ist jetzt sicher.', 'Geschafft! Mit dir kann man sicher kochen.', 'Alle entdeckt! Tyson wedelt vor Begeisterung.', 'Klasse! Echter Detektivinnen-Blick.'];
  // Plätze tauschen nur innerhalb einer Gruppe, damit alles gut auf die Arbeitsfläche passt
  const DETGRUPPE = [['toaster', 'gftoaster'], ['brett', 'loeffel', 'mehl', 'gfmehl'], ['butter', 'marmelade']];
  function detAuswahl() {
    const gef = GEFAHR.filter(x => x[2]), sich = GEFAHR.filter(x => !x[2]);
    const wahl = (topf, l, k) => { const r = []; while (r.length < Math.min(k, l.length)) r.push(ziehe(topf, l.filter(y => !r.includes(y)), y => y[0])); return r; };
    const l = [...wahl('det', gef, 5 + Math.floor(Math.random() * 3)), ...wahl('detok', sich, 3 + Math.floor(Math.random() * 2))], ort = {};
    for (const gr of DETGRUPPE) { const p = mische(gr.map(id => GEFAHR.find(x => x[0] === id)[1])); gr.forEach((id, i) => { ort[id] = p[i]; }); }
    return l.map(([id, p, gef, t, e]) => [id, ort[id] || p, gef, t, Math.random() < .5 && DETALT[id] ? DETALT[id] : e]);
  }
  function detektiv(g) {
    g.ph = 'det'; g.ziel = DET; g.ger.visible = false; Spiel.gui.innerHTML = ''; g.det = new T.Group(); g.root.add(g.det); g.gef = []; g.gefunden = 0; g.koch.position.set(0, 0, -1.5);
    const auswahl = detAuswahl(); for (const [id, p, gef, t, e] of auswahl) { const o = new T.Group(); if (id !== 'pbrett') { const m = K.bake(gefahrModell(id)); if (id === 'toaster' || id === 'gftoaster') m.scale.setScalar(.75); o.add(m); } o.position.set(...p); o.userData = { id, gef, t, e, dy: .3 }; g.det.add(o); g.gef.push(o); }
    g.detN = auswahl.filter(x => x[2]).length; g.detLob = ziehe('detlob', DETLOB); detGui(g, `<b>Finde die ${g.detN} Gefahren!</b><p>${esc(ziehe('detintro', DETINTRO))}</p>`);
  }
  function detGui(g, inhalt, fertig) { Spiel.stand(g.gefunden / g.detN, `${g.gefunden} von ${g.detN} Gefahren`); Spiel.gui.innerHTML = `<div class="zk-unten zk-det"><div class="zk-karte klein">${inhalt}${fertig ? '<button class="knopf gelb breit" data-g="detende">Fertig</button>' : '<button class="knopf hell" data-g="dettipp">Tipp</button>'}</div></div>`; }
  function detTipp(g, p) {
    const o = naechst(p, g.gef, 80); if (!o) return; const u = o.userData;
    if (u.gef && !u.da) { u.da = 1; g.gefunden++; const r = new T.Mesh(new T.TorusGeometry(.42, .03, 8, 40), M('#23a566', { e: '#1a8a56' })); r.geometry.userData.own = true; r.rotation.x = PI / 2; r.position.copy(o.position).add(v3(0, .03, 0)); g.det.add(r); Spiel.wort('Gefunden!', o.position.clone().add(v3(0, .8, 0))); Spiel.fx.funken(o.position.clone().add(v3(0, .5, 0)), 16, ['#23a566', '#ffffff'], .6); Snd.gut(g.gefunden); }
    else if (!u.gef) Snd.klack();
    const fertig = g.gefunden >= g.detN; detGui(g, `<b class="${u.gef ? 'zk-ro' : 'zk-gr'}">${u.gef ? 'Gefahr: ' : 'Sicher: '}${u.t}</b><p>${u.e}</p>${fertig ? `<p class="zk-stolz"><b>${esc(g.detLob || DETLOB[0])}</b></p>` : ''}`, fertig);
    if (fertig) { Snd.fanfare(); konfetti(36); }
  }

  // ---------- Startseite der Küche ----------
  function hub(g) {
    g.ph = 'hub'; g.ziel = hubBlick(); g.blase = null; if (g.k) { aufraeumen(g); } if (g.det) { g.root.remove(g.det); K.trash(g.det); g.det = null; } g.ger.visible = true; g.koch.position.set(0, 0, -1.5); g.koch.rotation.y = 0;
    const d = D(), n = Object.keys(R).filter(id => d.fr.includes(id) && (!R[id].ger || d.ge.includes(R[id].ger))).length; Spiel.stand(n / Object.keys(R).length, `${n} von ${Object.keys(R).length} Rezepten entdeckt`);
    Spiel.gui.innerHTML = `<div class="zk-unten zk-hub"><div class="zk-hubkopf"><b>${S.wer === 'paulina' ? 'Meisterköchin Paulina' : `Paulinas Zauberküche`}</b>${geldchip()}</div><div class="zk-kacheln">${BEREICHE.map(([k, t]) => `<button class="zk-kachel" data-g="${k}">${img('h:' + k)}<b>${t}</b></button>`).join('')}</div></div>`; bilder(Spiel.gui);
  }
  function bereich(g, k) {
    if (k === 'kochen') return kochenFenster(); if (k === 'laden') { LISTE = []; return ladenFenster(); } if (k === 'lexikon') return lexFenster('frei'); if (k === 'buch') return buchFenster(-1); if (k === 'erfinden') return erfindenFenster(); if (k === 'ausbau') return ausbauFenster();
    if (k === 'restaurant') return restaurant(g); if (k === 'detektiv') return detektiv(g);
  }

  Spiel.neu(ID, {
    schatten: 8,
    tipp: () => 'Willkommen in deiner Zauberküche!',
    blick: g => g.bl,
    start(g) { D(); kueche(g); g.bl = kopie(HUB); g.ziel = HUB; g.froh = 0; hub(g); if (G) { const x = G; G = null; setTimeout(() => { if (Spiel.g !== g) return; if (x[1] && x[0] === 'kochen') { const r = rezept(x[1]); if (r && !fehlt(D(), r).length) return kochStart(g, r, 'normal'); } bereich(g, x[0]); }, 400); } },
    step(g, dt) {
      lerpBl(g.bl, g.fokus ? { ...g.ziel, auf: g.fokus.p.toArray(), w: 3.2, h: 2.4 } : g.ziel, Math.min(1, dt * 3)); if (g.fokus && (g.fokus.t -= dt) < 0) g.fokus = null;
      const k = g.k; if (k && g.ph === 'koch') { for (const f of [...k.flug]) { f.t += dt / f.d; const t = Math.min(1, f.t); f.m.position.lerpVectors(f.a, f.b, t); f.m.position.y += Math.sin(t * PI) * .35; if (t >= 1) { k.flug.splice(k.flug.indexOf(f), 1); f.dann?.(); } } ST[k.st]?.step?.(g, k, dt); if (k.danach > 0 && (k.danach -= dt) <= 0) weiter(g); }
      if (k && k.gericht) { k.auf = Math.min(1, (k.auf || 0) + dt * 3); k.gericht.scale.setScalar(Math.max(.01, k.auf)); k.gericht.rotation.y += dt * .6; }
      if (g.ph === 'tisch') familieStep(g, dt); if (g.ph === 'rest') restStep(g, dt);
      const kf = g.koch.userData; kf.pose(g.aus || g.froh > g.t ? 'jubel' : g.ph === 'koch' ? 'spielen' : '', g.t * (g.froh > g.t ? 6 : 2));
      if (g.ph === 'det') g.det.children.forEach(o => { if (o.userData.gef && !o.userData.da && o.userData.id === 'mehl' && Math.random() < dt * 3) Spiel.fx.staub(o.position.clone().add(v3(.1, .6, 0)), 1, '#ffffff', .3); });
      if (Math.random() < dt * .8) Spiel.fx.funken(v3(-2.45 + (Math.random() - .5) * 2.4, 3.3 + (Math.random() - .5) * .6, -3.75), 2, ['#ffe08a', '#ff8fb4'], .3);
    },
    down(g, p) { const k = g.k; if (g.ph === 'koch' && k) return ST[k.st]?.down?.(g, k, p); if (g.ph === 'det') return detTipp(g, p); },
    move(g, p, alt) { const k = g.k; if (g.ph === 'koch' && k) ST[k.st]?.move?.(g, k, p, alt); },
    up(g, p) { const k = g.k; if (g.ph === 'koch' && k) ST[k.st]?.up?.(g, k, p); },
    knopf(g, w) {
      Snd.klack(); const k = g.k;
      if (BEREICHE.some(b => b[0] === w) && (g.ph === 'hub' || w === 'kochen')) { if (g.ph !== 'hub') hub(g); return bereich(g, w); }
      if (w === 'hub') return hub(g);
      if (g.ph === 'koch' && k && ST[k.st]?.knopf) return ST[k.st].knopf(g, k, w);
      if (w === 'familie') return familie(g);
      if (w === 'geniessen' || w === 'ende') { g.fakt = faktWahl(g.k?.r); return Spiel.ende(1, w === 'ende' ? 'Alle sind satt und glücklich!' : `${g.k.r.n}: mmh, lecker!`); }
      if (w === 'weiterreden') { g.redeT = .01; return; }
      if (w === 'eroeffnen') { const n = ($('zk-rname')?.value || '').trim().slice(0, 24) || `${S.name}s Zauberküche`; D().rs.name = n; speichern(); SCH = {}; geraeteAufbauen(g); Snd.fanfare(); konfetti(50); Spiel.wort('Eröffnet!', v3(TC.x, 2.4, TC.z)); Herz.erinnere(ID, `Restaurant eröffnet: ${n}`); return schicht(g); }
      const x = g.gz && g.gz[g.gi];
      if (w === 'annehmen' && x) return x.zoe ? frage(g, x) : kochStart(g, rezept(x.wunsch), 'rest', x);
      if (w.startsWith('wahl:') && x) { x.wunsch = w.slice(5); return x.zoe ? frage(g, x) : kochStart(g, rezept(x.wunsch), 'rest', x); }
      if (w.startsWith('antw:') && x) return antwort(g, x, w.endsWith('1'));
      if (w === 'kochen1' && x) return kochStart(g, rezept(x.wunsch), 'rest', x);
      if (w === 'naechster') return naechsterGast(g);
      if (w === 'restende') { g.fakt = faktWahl(); return Spiel.ende(1, `Feierabend! Du hast ${geldT(g.verdient)} verdient.`); }
      if (w === 'dettipp') { const o = g.gef.find(o => o.userData.gef && !o.userData.da); if (o) { Spiel.fx.funken(o.position.clone().add(v3(0, .5, 0)), 24, ['#ffd84a', '#ffffff'], .7); g.fokus = { p: o.position.clone(), t: 1.6 }; } return; }
      if (w === 'detende') { const d = D(); d.det++; const n = entdecke(d); speichern(); g.fakt = faktWahl() + (n ? ` Neues Rezept entdeckt: ${R[n].n}.` : ''); return Spiel.ende(1, 'Gluten-Detektivin: alle Gefahren gefunden!'); }
    },
    jubel(g) { g.froh = g.t + 3; },
    ende(g) { G = null; },
  });

  // Öffnen von außen, auch direkt in einen Bereich
  function oeffne(bereich, x) { G = [bereich, x]; zu(); Spiel.start(ID); }
  Herz.neu({ id: ID, name: 'Paulinas Zauberküche', kurz: 'Zauberküche', fuer: 'paulina', feld: 'kueche', bild: () => World.foto('zk-herz', () => { const q = new T.Group(); IKON.kochen(q); const m = new T.Group(); GF.muffins(m, ['#6b3f22', '#f28db2']); m.position.set(.9, 0, .3); m.scale.setScalar(.8); q.add(m); const h = new T.Group(); cy(h, '#ffffff', [.25, .24, .2, 24], [0, 0, 0]); for (let i = 0; i < 6; i++) sp(h, '#ffffff', .15, [Math.cos(i * 1.05) * .14, .2, Math.sin(i * 1.05) * .14]); h.position.set(-.85, .1, .2); q.add(h); return q; }, { px: 320 }) });

  return {
    mission: () => missionWahl(),
    // _vielfalt: nur zum Prüfen (test/vielfalt.js), ändert nichts am Spiel
    _vielfalt: { FRAGEN, FAKTEN, MISSIONEN, LOBK, GASTLOB, LOB, GEFAHR, alleFragen, frageWahl, frageErgebnis, faktWahl, missionWahl, detAuswahl, ziehe, kenn },
    oeffne, daten: D,
    // Für den Hauptbauer zum Prüfen: alle Lebensmittel mit Einstufung
    liste: () => lexListe().map(([k, n, kat, t]) => ({ k, name: n, einstufung: KAT[kat][0], text: t })),
    rezepte: () => Object.values(R).map(r => ({ id: r.id, name: r.n, zutaten: r.z.map(zn), geraet: r.ger || '' })),
  };
})();
