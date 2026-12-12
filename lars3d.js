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
      const m = o.material, n = (m.name || '').toLowerCase();
      if (/body/i.test(o.name)) { m.vertexColors = false; m.needsUpdate = true; }
      if (/barthaar|eyebrow|eyelash|bartschale/.test(n)) {
        // Haarbilder: harte Kante statt Halbtransparenz, Tiefe schreiben, kein Verwischen beim Verkleinern
        m.alphaTest = .3; m.transparent = false; m.depthWrite = true; m.side = T.DoubleSide;
        if (m.map) { m.map.generateMipmaps = false; m.map.minFilter = T.LinearFilter; m.map.needsUpdate = true; }
      }
      if (/bart/i.test(o.name)) {
        // Barthaare wie Haut schattieren: Normalen vom Kopfinneren nach außen
        const ge = o.geometry, p = ge.attributes.position, nr = ge.attributes.normal; ge.computeBoundingBox();
        const bb = ge.boundingBox, c = bb.getCenter(new T.Vector3()), v = new T.Vector3();
        c.z -= (bb.max.z - bb.min.z) * .6; c.y += (bb.max.y - bb.min.y) * .25;
        for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).sub(c).normalize(); nr.setXYZ(i, v.x, v.y, v.z); }
        nr.needsUpdate = true; m.roughness = 1; m.envMapIntensity = .3; m.needsUpdate = true;
      }
      if (/kappe/i.test(o.name)) o.visible = false;   // Standard: Glatze
    });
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
    const quellen = ['lars.glb', '/_blob/52290cc17dac71a18e6c6440dc417706'];
    const versuch = i => new T.GLTFLoader().load(quellen[i], g => { vorbereiten(g.scene); vorlage = g.scene; clips = g.animations; status = 'fertig'; },
      undefined, () => { if (i + 1 < quellen.length) versuch(i + 1); else status = 'fehler'; });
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
  Fig.mensch = (wer, zusatz = {}) => { const f = mensch(wer, zusatz); return wer === 'lars' && !zusatz.form ? anbauen(f) : f; };
  // im Hintergrund laden, wenn die Seite steht
  const los = () => setTimeout(laden, 1500);
  if (document.readyState === 'complete') los(); else addEventListener('load', los);
  return { laden, get status() { return status; }, anbauen };
})();
