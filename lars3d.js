// Onkel Lars als echte 3D-Figur (in Blender nach Fotos gebaut, Datei lars.glb).
// Die Datei lädt im Hintergrund. Bis sie da ist – und bei Posen, die die 3D-Figur nicht kann (Sitzen, Telefon …) –
// zeigt das Spiel wie bisher die alte Figur. Szenen müssen nichts ändern: Fig.mensch('lars') liefert dieselbe Gruppe
// mit denselben userData (pose, mimik, mund, kopf, inn, arm …); die 3D-Figur hängt nur zusätzlich darin.
const Lars3D = (() => {
  const T = THREE;
  // Pose der alten Figur -> Bewegung der 3D-Figur. Fehlt eine Pose hier, springt die alte Figur ein.
  const POSE = { '': 'Stehen', plaudern: 'Stehen', gehen: 'Gehen', winken: 'Winken', jubel: 'Tanzen' };
  let hoehe3d = 1.88;     // Scheitel der 3D-Figur (ohne Kappe), wird beim Laden gemessen
  let vorlage = null, clips = [], status = 'aus';

  function vorbereiten(szene) {
    szene.traverse(o => {
      if (!o.isMesh) return;
      // Schatten werfen nur Körper, Kleidung und Schuhe – das spart auf dem Handy viel Arbeit
      o.castShadow = /body|suit|shoes/i.test(o.name); o.receiveShadow = true; o.raycast = () => {};
      // feste, großzügige Hülle: die Figur bewegt sich, darf aber trotzdem außerhalb des Bildes übersprungen werden
      o.geometry.boundingSphere = new T.Sphere(new T.Vector3(0, .95, 0), 1.3);
      if (/body/i.test(o.name)) { o.geometry.computeBoundingBox(); hoehe3d = o.geometry.boundingBox.max.y - .01; }
      // Haarkarten, Zähne, Zunge nicht in die Schatten-Ecken-Berechnung (sonst dunkle Rechtecke um den Bart)
      if (/bart|eyebrow|eyelash|teeth|tongue|glas/i.test(o.name)) o.userData.keinAO = true;
      const m = o.material;
      if (/body/i.test(o.name)) { m.vertexColors = false; m.needsUpdate = true; }
      if (/^LarsBart$/.test(o.name)) o.visible = false;   // alte Einzelbüschel (falls noch in der Datei): wirken wie Krümel
      if (/bartschale/i.test(o.name)) { weicherRand(o.geometry); o.material = haar(m, { mip: true }); }
      if (/eyebrow/i.test(o.name)) o.material = haar(m, { nurAlpha: true, farbe: new T.Color(.16, .12, .085) });
      if (/eyelash/i.test(o.name)) o.material = haar(m, { nurAlpha: true, farbe: new T.Color(.05, .04, .03) });
      if (/kappe/i.test(o.name)) o.visible = false;   // Standard: Glatze
    });
  }

  // Haar-Material: wie die Haut beleuchtet (auch vom Umgebungslicht), aber ohne Glanz – die Spiegelung des Himmels
  // machte den Bart silbrig. Vorder- und Rückseite der Haarflächen gleich hell (sonst Salz-und-Pfeffer-Muster),
  // harte Kante statt Halbtransparenz und immer voll deckend ins Bild schreiben – sonst scheint durch das
  // durchsichtige Spielbild der Seitenhintergrund durch (das machte den Bart grau und weiß gesäumt).
  function haar(alt, o = {}) {
    const m = new T.MeshStandardMaterial({ map: alt.map, color: o.farbe || 0xffffff, vertexColors: alt.vertexColors, skinning: true,
      morphTargets: alt.morphTargets, alphaTest: .3, side: T.DoubleSide, roughness: 1, metalness: 0 });
    if (m.map) { m.map.generateMipmaps = !!o.mip; m.map.minFilter = o.mip ? T.LinearMipmapLinearFilter : T.LinearFilter; m.map.anisotropy = 4; m.map.needsUpdate = true; }
    m.onBeforeCompile = s => {
      let f = s.fragmentShader
        .replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;', 'float faceDirection = 1.0;'))
        .replace('+ reflectedLight.directSpecular + reflectedLight.indirectSpecular', '')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n\tgl_FragColor.a = 1.0;');
      // Bartstriche etwas schärfer abtasten (Struktur bleibt auch etwas weiter weg sichtbar)
      f = f.replace('#include <map_fragment>', o.nurAlpha ? 'diffuseColor.a *= texture2D( map, vUv ).a;'
        : 'vec4 texelColor = texture2D( map, vUv, -0.5 ); texelColor = mapTexelToLinear( texelColor ); diffuseColor *= texelColor;');
      s.fragmentShader = f;
    };
    m.customProgramCacheKey = () => 'haar' + (o.nurAlpha ? 1 : 0);
    return m;
  }
  // Weicher Bartrand: bringt die Datei keine Durchsichtigkeit je Punkt mit, wird sie zum Außenrand der Bartfläche hin
  // ausgeblendet (Mundöffnung und kleine Löcher ausgenommen, sonst verschwände der Schnurrbart).
  function weicherRand(ge, breite = .02) {
    const C = ge.attributes.color; if (!C || C.itemSize === 4) return;
    const P = ge.attributes.position, I = ge.index.array, n = P.count, id = new Int32Array(n), lage = new Map(), erster = [];
    for (let i = 0; i < n; i++) { const k = Math.round(P.getX(i) * 1e5) + ',' + Math.round(P.getY(i) * 1e5) + ',' + Math.round(P.getZ(i) * 1e5); if (!lage.has(k)) { lage.set(k, lage.size); erster.push(i); } id[i] = lage.get(k); }
    const kant = new Map();
    for (let f = 0; f < I.length; f += 3) for (let e = 0; e < 3; e++) { let a = id[I[f + e]], b = id[I[f + (e + 1) % 3]]; if (a > b) [a, b] = [b, a]; const k = a * 1e7 + b; kant.set(k, (kant.get(k) || 0) + 1); }
    const nb = new Map(), add = (a, b) => (nb.get(a) || nb.set(a, []).get(a)).push(b);
    for (const [k, c] of kant) if (c === 1) { const a = Math.floor(k / 1e7), b = k % 1e7; add(a, b); add(b, a); }
    const teil = new Map(), groesse = [];
    for (const v of nb.keys()) { if (teil.has(v)) continue; const st = [v]; teil.set(v, groesse.length); let z = 0; while (st.length) { const x = st.pop(); z++; for (const y of nb.get(x)) if (!teil.has(y)) { teil.set(y, groesse.length); st.push(y); } } groesse.push(z); }
    const aussen = groesse.indexOf(Math.max(...groesse)), rp = [];
    for (const [v, t] of teil) if (t === aussen) { const i = erster[v]; rp.push(P.getX(i), P.getY(i), P.getZ(i)); }
    const neu = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i); let d = 1e9;
      for (let j = 0; j < rp.length; j += 3) { const q = (rp[j] - x) ** 2 + (rp[j + 1] - y) ** 2 + (rp[j + 2] - z) ** 2; if (q < d) d = q; }
      const a = Math.min(1, Math.sqrt(d) / breite);
      neu[i * 4] = C.getX(i); neu[i * 4 + 1] = C.getY(i); neu[i * 4 + 2] = C.getZ(i); neu[i * 4 + 3] = a * a * (3 - 2 * a);
    }
    ge.setAttribute('color', new T.BufferAttribute(neu, 4));
  }

  function laden() {
    if (status !== 'aus' || !T.GLTFLoader || !T.SkeletonUtils) return;
    status = 'pruefe';
    // Die Bilder in lars.glb sind WebP. Kann das Gerät das nicht (sehr alte iPhones), bleibt die alte Figur – ohne 4 MB umsonst zu laden.
    const bild = new Image();
    bild.onload = () => bild.width ? holen() : (status = 'fehler');
    bild.onerror = () => { status = 'fehler'; };
    bild.src = 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA';
  }
  function holen() {
    status = 'laedt';
    // lars.glb liegt neben dem Spiel (GitHub Pages); auf der Claude-Seite als Anhang unter /_blob/
    const quellen = ['lars.glb?v=2', '/_blob/6ed4e7e915db1e65a9436ef397a0645e'];
    // Laden darf immer (läuft neben dem Spiel her). Auspacken und Vorbereiten kosten aber viel Rechenzeit am Stück: das wartet, solange ein Spiel läuft.
    const frei = f => { const q = () => typeof Spiel !== 'undefined' && Spiel.g ? setTimeout(q, 600) : f(); q(); };
    const versuch = i => { const weiter = () => { if (i + 1 < quellen.length) versuch(i + 1); else status = 'fehler'; }, fl = new T.FileLoader(); fl.setResponseType('arraybuffer');
      fl.load(quellen[i], buf => frei(() => { try { new T.GLTFLoader().parse(buf, T.LoaderUtils.extractUrlBase(quellen[i]), g => frei(() => { vorbereiten(g.scene); vorlage = g.scene; clips = g.animations; status = 'fertig'; }), weiter); } catch (e) { weiter(); } }), undefined, weiter); };
    versuch(0);
  }

  const q1 = new T.Quaternion(), q2 = new T.Quaternion(), q3 = new T.Quaternion(), eul = new T.Euler();

  function anbauen(f) {
    if (!vorlage) return f;
    const u = f.userData, alt = [];
    f.traverse(x => { if (x.isMesh) alt.push(x); });
    // Größe der alten Figur übernehmen, damit Szenen (Abstände, Kamera) gleich bleiben
    const hAlt = u.hoehe - .035;   // Scheitel der alten Figur (ohne Kappe)
    const halter = new T.Group(), m = T.SkeletonUtils.clone(vorlage);
    halter.scale.setScalar(hAlt / hoehe3d); halter.add(m); f.add(halter);
    // alle Teile hängen am selben Skelett: einmal rechnen statt neunzehnmal
    let sk = null; m.traverse(o => { if (o.isSkinnedMesh) { if (sk) o.bind(sk, o.bindMatrix); else sk = o.skeleton; } });
    const mixer = new T.AnimationMixer(m), akt = {};
    clips.forEach(c => akt[c.name] = mixer.clipAction(c));
    const formen = []; let kopf = null;
    m.traverse(o => { if (o.morphTargetDictionary) formen.push(o); if (o.isBone && o.name === 'head') kopf = o; });
    const kopfBasis = new T.Quaternion(), armMerk = new Float32Array(4);
    let jetzt = null, zeigt3d = null, letzt = performance.now(), armDa = false;
    const zeige = an => { if (zeigt3d === an) return false; zeigt3d = an; halter.visible = an; alt.forEach(x => x.visible = !an); return true; };
    const spiele = (name, hart, t) => {
      const a = akt[name]; if (!a || a === jetzt) return;
      if (hart) { if (jetzt) jetzt.stop(); a.reset().play(); if (t != null) a.time = t % a.getClip().duration; }   // Standbild oder frisch umgeschaltet: sofort richtig
      else { if (jetzt) jetzt.fadeOut(.25); a.reset().fadeIn(.25).play(); }
      jetzt = a;
    };
    const ziel = { Grinsen: 0, Schmunzeln: .6, Sprechen: 0 };
    const gesicht = (dt, mu) => { ziel.Grinsen = mu === 2 ? 1 : 0; ziel.Sprechen = mu === 3 ? 1 : 0; ziel.Schmunzeln = mu === 2 || mu === 3 ? 0 : .6;
      const k = Math.min(1, dt * 16);
      formen.forEach(o => { for (const n in ziel) { const i = o.morphTargetDictionary[n]; if (i !== undefined) o.morphTargetInfluences[i] += (ziel[n] - o.morphTargetInfluences[i]) * k; } });
    };
    const poseAlt = u.pose;
    u.pose = (art, t) => {
      // Dreht die Szene selbst an den Armen (z. B. Tanzen auf Malle)? Dann tanzt die 3D-Figur.
      const A = u.arm;
      const handArm = armDa && Math.abs(A[0].rotation.x - armMerk[0]) + Math.abs(A[0].rotation.z - armMerk[1]) + Math.abs(A[1].rotation.x - armMerk[2]) + Math.abs(A[1].rotation.z - armMerk[3]) > 1e-4;
      poseAlt(art, t);
      armMerk[0] = A[0].rotation.x; armMerk[1] = A[0].rotation.z; armMerk[2] = A[1].rotation.x; armMerk[3] = A[1].rotation.z; armDa = true;
      const name = handArm ? 'Tanzen' : POSE[art || ''];
      if (!name || !akt[name]) { zeige(false); return; }
      const n = performance.now(), dt = Math.min(.1, (n - letzt) / 1000); letzt = n;
      const neu = zeige(true); spiele(name, neu || dt < 1 / 60, t);
      mixer.update(dt);
      if (kopf) kopfBasis.copy(kopf.quaternion);
      gesicht(neu ? 1 : dt, u.mund ?? (art === 'jubel' ? 2 : 0));
    };
    // Hüpfen und Kopfbewegungen setzen die Szenen erst NACH pose() (z. B. Lachen am Telefon, Tanzen auf Malle).
    // Darum erst kurz vor dem Zeichnen übernehmen – der Renderer ruft dafür updateMatrixWorld auf.
    const umw = halter.updateMatrixWorld;
    halter.updateMatrixWorld = function (force) {
      if (zeigt3d) {
        halter.position.y = u.inn.position.y;
        if (kopf) {
          kopf.quaternion.copy(kopfBasis);
          const r = u.kopf.rotation;
          if (Math.abs(r.x) + Math.abs(r.y) + Math.abs(r.z) > 1e-4) {
            kopf.parent.getWorldQuaternion(q1); f.getWorldQuaternion(q2);
            q3.setFromEuler(eul.set(r.x, r.y, r.z)).premultiply(q2).multiply(q2.invert());   // Drehung im Figurenraum -> Weltraum
            kopf.quaternion.premultiply(q1).premultiply(q3).premultiply(q1.invert());       // … -> Raum des Kopfknochens
          }
        }
      }
      return umw.call(this, force);
    };
    // gleich in Grundhaltung bringen (auch für Standbilder)
    zeige(true); spiele('Stehen', true); mixer.update(0); if (kopf) kopfBasis.copy(kopf.quaternion); gesicht(1, 0);
    u.lars3d = { halter, kappe: v => m.traverse(o => { if (/kappe/i.test(o.name)) o.visible = !!v; }) };
    return f;
  }

  // Einhängen: nur die echte Lars-Figur (nicht z. B. den Nachbarn, der Lars' Körper mit anderer Form nutzt)
  const mensch = Fig.mensch;
  Fig.mensch = (wer, zusatz = {}) => { if (wer === 'lars' && !zusatz.form) laden(); const f = mensch(wer, zusatz); return wer === 'lars' && !zusatz.form ? anbauen(f) : f; };
  // lars.glb (3 MB) erst laden, wenn Onkel Lars vorkommt: sein Bild zeigt sich (Anruf klingelt, Telefon, Tipps) oder seine Figur wird gebaut.
  // Sonst nach 20 s Ruhe im Hintergrund, aber nicht mitten in einem Spiel. Bis dahin springt die alte Figur ein.
  const bild0 = Fig.bild;
  Fig.bild = (wer, kl) => { if (wer === 'lars') laden(); return bild0(wer, kl); };
  const ruhe = () => setTimeout(() => { if (status !== 'aus') return; if (Spiel.g || document.hidden) return ruhe(); laden(); }, 20000);
  if (document.readyState === 'complete') ruhe(); else addEventListener('load', ruhe);
  // Laden anstoßen und höchstens ms warten, bis die Figur da ist (oder es nicht klappt)
  const bereit = (ms = 1200) => { laden(); const t0 = Date.now(); return new Promise(ok => { const q = () => status === 'fertig' || status === 'fehler' || status === 'aus' || Date.now() - t0 > ms ? ok(status) : setTimeout(q, 50); q(); }); };
  return { laden, bereit, get status() { return status; }, anbauen };
})();
