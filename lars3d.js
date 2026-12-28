// Onkel Lars aus der Nähe: Glatze, dunkle Pilotenbrille mit Goldrand, kurzer leicht grauer Bart, weißes T-Shirt, Kette mit Hufeisen.
// Die Figur kommt aus Blender (lars.glb, verpackt in lars-daten.js, 4 MB) und lädt im Hintergrund, angestoßen von figur3d.js. Für Haus und als Reserve gibt es
// dieselbe Figur klein gebacken in figuren-klein.js. Fig.mensch('lars') liefert die üblichen userData (arm, ell, bein, knie, kopf, inn, mund …).
// Bekannte Haltungen (stehen, plaudern, gehen, winken, jubeln) spielt sie mit ihren eigenen Bewegungen aus Blender.
// Alles andere (sitzen, telefonieren, Arme von Hand gestellt) übernimmt sie genau von den Gelenken der Szene.
const Lars3D = (() => {
  const T = THREE;
  const POSE = { '': 'Stehen', plaudern: 'Stehen', gehen: 'Gehen', winken: 'Winken', jubel: 'Tanzen' };
  // Maße wie bei der kleinen Fassung (figuren-klein.js), damit Szenen, Abstände und Kamera gleich bleiben
  const MASS = { p: [[0, 0, 0], [-.23355, 1.62337, .02121], [.23355, 1.62337, .02121], [0, -.29673, 0], [0, -.29673, 0], [-.12533, 1.09044, -.00346], [.12533, 1.09044, -.00346], [0, -.51098, 0], [0, -.51098, 0], [0, 1.7395, .01544]], W: .78, hoehe: 2.05322, augen: 1.8624, KE: .07001 };
  let vorlage = null, clips = [], lauf = null, S0 = 1.05, ruhe = null;

  // ---------- Brille: undurchsichtig dunkel, darin spiegeln sich Himmel, Berge und Sonne ----------
  function glaeser(m) {
    m.color.setRGB(.006, .007, .009); m.roughness = .16; m.metalness = 0; m.transparent = false; m.opacity = 1; m.depthWrite = true; m.side = T.DoubleSide; m.envMapIntensity = .25;
    m.customProgramCacheKey = () => 'lars-brille';
    m.onBeforeCompile = s => {
      // Jedes Glas ist für sich leicht gewölbt
      s.vertexShader = 'varying vec2 glasOrt;\n' + s.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        glasOrt = position.xy - vec2(sign(position.x) * .038, 1.755);
        objectNormal = normalize(vec3(glasOrt * 8.6 + vec2(sign(position.x) * .105, -.036), 1.));`);
      s.fragmentShader = 'varying vec2 glasOrt;\n' + s.fragmentShader
        .replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'))
        .replace('#include <tonemapping_fragment>', `
        vec3 blickG = normalize(vViewPosition), strahl = inverseTransformDirection(reflect(-blickG, normal), viewMatrix);
        float az = atan(strahl.x, strahl.z), kamm = .046 * sin(az * 8.) + .023 * sin(az * 19.) + .008 * cos(az * 36.), hoch = strahl.y - kamm + .02;
        float weich = max(.012, fwidth(hoch)), himmel = smoothstep(-weich, weich, hoch), rand = pow(1. - clamp(dot(blickG, normal), 0., 1.), 3.);
        vec3 licht = mix(vec3(.050, .072, .092), vec3(.010, .026, .060), smoothstep(0., .5, hoch));
        float sonne = max(0., dot(strahl, normalize(vec3(-.32, .34, 1.))));
        gl_FragColor.rgb += licht * himmel + vec3(.004, .009, .006) * (1. - himmel) + vec3(.10, .14, .18) * rand + vec3(1., .91, .73) * (.7 * pow(sonne, 700.) + .05 * pow(sonne, 30.));
        // Verlauf wie bei echten Gläsern: unten einen Hauch heller
        gl_FragColor.rgb += vec3(.012, .010, .008) * smoothstep(.01, -.035, glasOrt.y);
        #include <tonemapping_fragment>`);
    };
  }
  function stoff(m){
    m.customProgramCacheKey=()=>'lars-shirt';
    m.onBeforeCompile=s=>{
      s.vertexShader='varying vec3 fadenOrt;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfadenOrt=position;');
      s.fragmentShader='varying vec3 fadenOrt;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        vec2 stoffUV=vec2(fadenOrt.x+fadenOrt.z*.56,fadenOrt.y-fadenOrt.z*.75);
        vec2 masche=stoffUV*2050.;
        float sichtbar=1.-smoothstep(.5,1.5,max(fwidth(masche.x),fwidth(masche.y)));
        float rippe=sin(masche.x+.8*sin(masche.y))*cos(masche.y);
        float garn=sin(stoffUV.y*510.)*sin(stoffUV.x*114.);
        diffuseColor.rgb*=1.+.18*sichtbar*rippe+.027*garn;
      `)
      {
        // Falten bleiben im unverformten Stoff verankert und folgen der Haut beim Bewegen.
        s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
          float xSt=fadenOrt.x, ySt=fadenOrt.y;
          float saum=smoothstep(.988,1.05,ySt)*(1.-smoothstep(1.43,1.58,ySt));
          float zug=abs(xSt+.023)*(.74+.17*sin(ySt*19.));
          float zuglinie=ySt+.046*sin(xSt*13.+ySt*3.)+.15*zug;
          float falten=sin(zuglinie*76.)+.36*sin(zuglinie*121.+xSt*7.);
          float druck=.21+.63*smoothstep(.045,.175,abs(xSt))+.33*(1.-smoothstep(1.1,1.34,ySt));
          float falte=saum*druck*falten;
          vec3 dxSt=dFdx(-vViewPosition),dySt=dFdy(-vViewPosition);
          vec3 wa=cross(dySt,normal),wb=cross(normal,dxSt);
          float detSt=dot(dxSt,wa);
          vec3 gradientSt=(wa*dFdx(falte)+wb*dFdy(falte))*sign(detSt)/max(abs(detSt),1.e-9);
          normal=normalize(normal-.0022*gradientSt);
          diffuseColor.rgb*=1.+.05*falte-.05*saum*druck;
        `)
      }
    }
  }
  // UV-Nähte trennen die Eckpunkte eines Zahns. Vor dem Zuordnen
  // wieder über ihre gemeinsame Position verbinden.
  function zahnreihen(g){
    const p=g.attributes.position,idx=g.index.array;
    const wurzel=Array.from({length:p.count},(_,i)=>i),orte=new Map();
    function gruppe(i){
      while(i!==wurzel[i]){wurzel[i]=wurzel[wurzel[i]];i=wurzel[i]}
      return i
    }
    for(let i=0;i<p.count;i++){
      const ort=p.getX(i)+','+p.getY(i)+','+p.getZ(i);
      if(orte.has(ort))wurzel[i]=orte.get(ort);
      else orte.set(ort,i)
    }
    for(let i=0;i<idx.length;i+=3){
      const a=gruppe(idx[i]);
      wurzel[gruppe(idx[i+1])]=a;wurzel[gruppe(idx[i+2])]=a
    }
    const teile=new Map();
    for(let i=0;i<p.count;i++){
      const k=gruppe(i);
      if(!teile.has(k))teile.set(k,[]);
      teile.get(k).push(i)
    }
    return [...teile.values()]
  }
  function sprechform(o){
    const g=o.geometry,p=g.attributes.position,zahn=/teeth/i.test(o.name);
    const innen=zahn||/tongue/i.test(o.name),name=innen?'Sprechen':'Runden';
    if(o.morphTargetDictionary?.[name]!==undefined)return;
    const d=new T.BufferAttribute(new Float32Array(p.count*3),3);d.name=name;
    const weich=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
    if(innen){
      const gewicht=new Float32Array(p.count);
      for(let i=0;i<p.count;i++){
        const y=p.getY(i),z=p.getZ(i);
        gewicht[i]=zahn?weich((1.705+.12*(.15-z)-y)/.009):.76*weich((z-.071)/.064)
      }
      // Ganze Zähne mitnehmen. Am Zahnfleisch weich zum Gaumen überblenden.
      if(zahn)for(const reihe of zahnreihen(g)){
        if(reihe.length>p.count*.1)continue;
        const h=reihe.reduce((s,i)=>s+p.getY(i)-.12*(.15-p.getZ(i)),0)/reihe.length;
        for(const i of reihe)gewicht[i]=h<1.701?1:0
      }
      const winkel=zahn?.199:.175,c=Math.cos(winkel)-1,s=Math.sin(winkel);
      for(let i=0;i<p.count;i++){
        const y=p.getY(i)-1.751,z=p.getZ(i)-.075,k=gewicht[i];
        d.setXYZ(i,0,k*(y*c-z*s),k*(y*s+z*c))
      }
    }else{
      // Beide Bartlagen folgen derselben Lippenrundung wie die Haut.
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i)-1.698,z=p.getZ(i);
        if(z<.145||Math.abs(x)>.048||Math.abs(y)>.023)continue;
        const k=weich((z-.145)/.015)*weich(1-(x/.048)**2-(y/.023)**2);
        d.setXYZ(i,-.21*x*k,-.05*y*k,.0043*k)
      }
    }
    const namen={...o.morphTargetDictionary};
    g.morphTargetsRelative=true;(g.morphAttributes.position??=[]).push(d);
    o.updateMorphTargets();o.morphTargetDictionary={...namen,[name]:g.morphAttributes.position.length-1};
    o.material.morphTargets=true;o.material.needsUpdate=true
  }
  function sprechziel(mu,hub){
    if((mu===3||mu===4)&&Number.isFinite(hub)){
      const a=Math.max(0,Math.min(1,hub)),rund=mu===4;
      return {Grinsen:0,Sprechen:rund?.07+.49*a:.115+.885*a,
        Schmunzeln:(1-a)*(rund?.06:.27),Runden:rund?.31+.69*a:0}
    }
    return {Grinsen:mu===2?.62:0,Sprechen:mu===3?1:mu===4?.56:mu===2?.14:0,Schmunzeln:mu>=2?0:.6,Runden:mu===4?1:0}
  }
  // Im importierten Modell beeinflusst die Wade sogar die Unterseite
  // der Sohle. Unten folgt sie dem Fuß, am Schaft bleibt der Stoff weich.
  function sohlen(o){
    const {position,skinWeight:w,skinIndex:id}=o.geometry.attributes;
    if(!w||!id||o.geometry.userData.sohlen)return;
    const knochen=o.skeleton.bones;
    for(const s of ['l','r']){
      const fuss=knochen.findIndex(b=>b.name==='foot_'+s);
      const wade=knochen.findIndex(b=>b.name==='calf_'+s);
      if(fuss<0||wade<0)continue;
      for(let i=0;i<position.count;i++){
        const t=Math.min(1,Math.max(0,(.135-position.getY(i))/.09));
        if(!t)continue;
        let von=-1,nach=-1,leer=-1;
        for(let j=4*i;j<4*i+4;j++){
          if(!w.array[j])leer=j;
          else if(id.array[j]===wade)von=j;
          else if(id.array[j]===fuss)nach=j
        }
        if(von<0)continue;
        if(nach<0)nach=leer;
        if(nach<0){if(t===1)id.array[von]=fuss;continue}
        const anteil=w.array[von]*t*t*(3-2*t);
        id.array[nach]=fuss;w.array[nach]+=anteil;w.array[von]-=anteil
      }
    }
    id.needsUpdate=w.needsUpdate=true;o.geometry.userData.sohlen=true
  }
  // Haarwurzeln auf der äußeren Bartschale. Alle fünf Punkte jedes Haars
  // teilen sich den interpolierten Versatz der Wurzel für alle Mundformen.
  function bartFasern(o){
    const g=o.geometry,A=g.attributes,I=g.index.array,V=T.Vector3;
    const dreiecke=[],pos=[],normalen=[],farben=[],gelenke=[],gewichte=[],formen=g.morphAttributes.position.map(()=>[]);
    let seed=8127;
    const zuf=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const a=new V(),b=new V(),c=new V(),n=new V(),p=new V(),d=new V(),quer=new V(),temp=new V();
    for(let i=0;i<I.length;i+=3){
      const u=I[i],v=I[i+1],w=I[i+2];
      a.fromBufferAttribute(A.position,u);
      b.fromBufferAttribute(A.position,v).sub(a);
      c.fromBufferAttribute(A.position,w).sub(a);
      // Der Schnurrbart bekommt mehr Haare, damit er dicht wirkt
      const oben=A.position.getY(u)>1.704&&Math.abs(A.position.getX(u))<.042;
      const anzahl=Math.floor(temp.crossVectors(b,c).length()*(oben?230000:112000)+zuf());
      for(let j=0;j<anzahl;j++){
        const s=Math.sqrt(zuf()),t=s*zuf(),r=s-t;
        p.copy(a).addScaledVector(b,r).addScaledVector(c,t);
        const x=Math.abs(p.x),y=p.y;
        if(y>1.683&&y<1.7045&&x<.039||y>1.728&&x<.071)continue;
        function wert(f,k){return f.array[u*3+k]*(1-s)+f.array[v*3+k]*r+f.array[w*3+k]*t}
        n.set(wert(A.normal,0),wert(A.normal,1),wert(A.normal,2)).normalize();
        if(n.z<-.35)continue;
        const rand=A.bartDichte;
        const innen=rand?rand.getX(u)*(1-s)+rand.getX(v)*r+rand.getX(w)*t:1;
        const laenge=(.0018+.0034*zuf())*(y>1.686?.75:1)*(.49+.51*innen);   // kurz gestutzt
        const wirbel=Math.sin(128*p.x+63*p.z+28*y)*.14;
        d.set(-p.x*3.2+wirbel+(zuf()-.5)*.34,-1,(zuf()-.5)*.28-.14*x/.08).addScaledVector(n,.29).normalize();
        quer.crossVectors(d,n).normalize().multiplyScalar((.00011+zuf()*.00022)*(.56+.44*innen));
        // Leicht grau meliert: am Kinn und unter der Lippe mehr helle Haare als an den Wangen
        const kinn=Math.exp(-((x/.034)**2))*Math.min(1,Math.max(0,(1.692-y)/.022)),grau=zuf()<.20+.42*kinn;
        const hell=grau?.15+zuf()*.24:.034+.05*kinn+zuf()**2*.075;
        const start=pos.length/3,schwung=Math.sin(p.x*437+y*284+p.z*89);
        dreiecke.push(start,start+1,start+2,start+2,start+1,start+3,start+2,start+3,start+4);
        for(let l=0;l<5;l++){
          const mitte=l===2||l===3,t=l===4?1:mitte?.53:0;
          const breite=l===4?0:(l%2?1:-1)*(mitte?.56:.88);
          temp.copy(p).addScaledVector(n,.00009+(mitte?.069*laenge:0))
            .addScaledVector(d,laenge*t).addScaledVector(quer,breite+(mitte?1.18*schwung:0));
          pos.push(temp.x,temp.y,temp.z);normalen.push(n.x,n.y,n.z);
          const f=hell*(.69+.76*t);
          farben.push(f,f*(grau?.95:.80),f*(grau?.89:.64));
          for(let k=0;k<4;k++){
            gelenke.push(A.skinIndex.array[u*4+k]);gewichte.push(A.skinWeight.array[u*4+k])
          }
          g.morphAttributes.position.forEach((f,h)=>formen[h].push(wert(f,0),wert(f,1),wert(f,2)))
        }
      }
    }
    const geo=new T.BufferGeometry();
    for(const [name,werte] of [['position',pos],['normal',normalen],['color',farben],['skinWeight',gewichte]])
      geo.setAttribute(name,new T.Float32BufferAttribute(werte,name==='skinWeight'?4:3));
    geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(gelenke,4));
    geo.morphTargetsRelative=true;
    geo.morphAttributes.position=formen.map(f=>new T.Float32BufferAttribute(f,3));
    geo.setIndex(dreiecke);
    geo.boundingSphere=g.boundingSphere.clone();
    const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,skinning:true,morphTargets:true});
    const haar=new T.SkinnedMesh(geo,m);
    haar.bind(o.skeleton,o.bindMatrix);haar.name='Kinnhaare';
    haar.morphTargetDictionary={...o.morphTargetDictionary};
    haar.userData.keinAO=true;haar.raycast=()=>{};
    o.add(haar)
  }
  // Modellkoordinaten vor Haut und Skelett, damit die Poren beim Sprechen haften.
  // Abstand zur Bartoberfläche an den Hautpunkten einmalig bestimmen.
  // Das Attribut folgt später den Bewegungen von Kinn und Mundwinkeln.
  function bartansatz(haut,bart){
    const p=haut.attributes.position,q=bart.attributes.position;
    const werte=new Uint8Array(p.count),felder=new Map(),weite=.021;
    const code=(x,y,z)=>x+128*y+16384*z;
    const zelle=x=>Math.floor(x/weite);
    for(let i=0;i<q.count;i++){
      const k=code(zelle(q.getX(i)),zelle(q.getY(i)),zelle(q.getZ(i)));
      if(!felder.has(k))felder.set(k,[]);
      felder.get(k).push(i)
    }
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      if(y<1.60||y>1.764||z<.035||Math.abs(x)>.095)continue;
      const k=code(zelle(x),zelle(y),zelle(z));
      let d=weite*weite;
      for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){
        const liste=felder.get(k+code(a,b,c));
        if(liste)for(const j of liste)d=Math.min(d,(x-q.getX(j))**2+(y-q.getY(j))**2+(z-q.getZ(j))**2)
      }
      const t=1-Math.sqrt(d)/weite;
      werte[i]=Math.round(255*t*t*(3-2*t))
    }
    haut.setAttribute('bartNahe',new T.BufferAttribute(werte,1,true))
  }
  function teint(m){
    m.customProgramCacheKey=()=>'lars-haut';
    m.onBeforeCompile=s=>{
      s.vertexShader='attribute float bartNahe; varying float ansatz; varying vec3 hautOrt;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        hautOrt=position;ansatz=bartNahe;`);
      s.fragmentShader=`varying float ansatz; varying vec3 hautOrt;
        float hautZelle(vec2 p){
          vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
          a+=dot(a,a.yzx+33.33);
          return fract((a.x+a.y)*a.z)-.5;
        }
        float hautTon(vec2 p){
          vec2 b=floor(p),u=fract(p);u*=u*(3.-2.*u);
          return mix(mix(hautZelle(b),hautZelle(b+vec2(1.,0.)),u.x),
            mix(hautZelle(b+vec2(0.,1.)),hautZelle(b+1.),u.x),u.y);
        }
        float hautFeld(vec2 a){return exp(-dot(a,a));}
      `+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
        vec2 ort=vec2(abs(hautOrt.x),hautOrt.y-1.773);
        float vorne=smoothstep(.066,.14,hautOrt.z)*smoothstep(1.59,1.66,hautOrt.y);
        float wange=hautFeld((ort-vec2(.047,-.034))*vec2(42.,54.));
        float nase=hautFeld((ort-vec2(0.,-.042))*vec2(73.,59.));
        vec2 uvHaut=hautOrt.xy+vec2(.31,-.42)*hautOrt.z;
        float sicht=1.-smoothstep(.0012,.004,max(fwidth(uvHaut.x),fwidth(uvHaut.y)));
        float farbe=hautTon(uvHaut*103.)+.54*hautTon(uvHaut*217.);
        float fein=hautTon(uvHaut*618.)*sicht;
        vec3 basis=diffuseColor.rgb;
        diffuseColor.rgb=mix(basis,vec3(dot(basis,vec3(.29,.57,.14))),.05);
        diffuseColor.rgb*=vec3(.98,1.,1.03);
        diffuseColor.rgb*=1.+vorne*(vec3(.073,-.073,-.044)*(wange+.61*nase)
          +vec3(.067,.119,.099)*farbe+vec3(.13)*fein);
        // Auslaufende Stoppeln zwischen Wangenhaut und längeren Haaren.
        // Die Mitte der Lippen bleibt frei. In der Ferne nur die Tönung.
        if(ansatz>.005){
          vec2 uvBart=vec2(atan(ort.x,hautOrt.z-.05)*.095,ort.y);
          uvBart.x-=.23*ort.y;
          float wurzel=hautTon(uvBart*vec2(866.,452.));
          float frei=smoothstep(.021,.036,ort.x);
          float dichte=ansatz*mix(.17,.86,frei);
          float schatten=clamp(.65+.45*farbe+.78*wurzel*sicht,.14,.95);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.070,.055,.043),dichte*schatten);
        }
      `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.69-.19*nase-.078*wange+.12*fein,vorne);`);
    }
  }
  function brauenbogen(o){
    // Dieselbe Verschiebung für die Haut und das dünne Haarnetz.
    // Am unteren Rand bleibt das bewegliche Oberlid frei.
    const g=o.geometry,p=g.attributes.position;
    const d=new T.BufferAttribute(new Float32Array(p.count*3),3);
    const weich=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
    d.name='Brauenbogen';
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.abs(x);
      if(z<.109||y<1.777||y>1.82||a>.078)continue;
      const mitte=1.784+.002*Math.cos((a-.035)*68);
      const feld=weich((z-.109)/.025)*weich((y-1.777)/.006)*weich((.078-a)/.024);
      const zug=feld*Math.exp(-(((y-mitte)/.016)**2))*(.5+.5*weich(a/.02))*(x>0?.89:1);
      d.setXYZ(i,0,.0048*zug,-.00052*zug)
    }
    const namen={...o.morphTargetDictionary};
    g.morphTargetsRelative=true;(g.morphAttributes.position??=[]).push(d);
    o.updateMorphTargets();
    o.morphTargetDictionary={...namen,Brauenbogen:g.morphAttributes.position.length-1};
    o.material.morphTargets=true;o.material.needsUpdate=true
  }
  function wangenheben(o){
    const g=o.geometry,p=g.attributes.position;
    const d=new T.BufferAttribute(new Float32Array(p.count*3),3);
    d.name='Wangenheben';
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      if(z<.08||y<1.687||y>1.769)continue;
      const a=Math.abs(x),weich=t=>Math.max(0,Math.min(1,t));
      const feld=Math.exp(-(((a-.044)/.025)**2+((y-1.733)/.024)**2));
      const k=feld*weich((z-.08)/.051)*weich((1.765-y)/.014)*weich((a-.012)/.021)*weich((y-1.691)/.019);
      d.setXYZ(i,Math.sign(x)*.0011*k,.0048*k,.0027*k)
    }
    const namen={...o.morphTargetDictionary};
    g.morphAttributes.position.push(d);o.updateMorphTargets();
    o.morphTargetDictionary={...namen,Wangenheben:g.morphAttributes.position.length-1}
  }
  function kragen(shirt){
    // Offene Kante des Ausschnitts finden. An der UV-Naht liegen
    // doppelte Punkte mit gleichen Ortskoordinaten.
    const g=shirt.geometry,a=g.attributes,p=a.position,I=g.index.array;
    // Am äußeren Schulterblatt liegt der Stoff beim Heben der Arme
    // im Körper. Die Schulterkappe sanft anheben, den Ausschnitt behalten.
    for(let i=0;i<p.count;i++){
      const x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i);
      if(y<1.53||x<.105)continue;
      const rand=Math.min(1,(x-.105)/.032);
      const feld=Math.exp(-(((x-.147)/.054)**2+((y-1.6)/.041)**2+((z+.027)/.061)**2));
      p.setY(i,y+.0052*rand*feld)
    }
    p.needsUpdate=true;
    const offen=new Map(),key=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(x=>Math.round(x*1e5)).join(',');
    for(let i=0;i<I.length;i++){
      const v=I[i],w=I[i-i%3+(i+1)%3];
      if(p.getY(v)<1.50||p.getY(w)<1.50)continue;
      if(!offen.delete(key(w)+'|'+key(v)))offen.set(key(v)+'|'+key(w),[v,w])
    }
    const folge=new Map([...offen.values()].map(([v,w])=>[key(v),[v,key(w)]]));
    const ring=[];
    let nr=folge.keys().next().value;
    while(folge.has(nr)){
      const [v,ziel]=folge.get(nr);folge.delete(nr);ring.push(v);nr=ziel
    }
    if(ring.length<20||folge.size||nr!==key(ring[0]))return;
    // Zwischen je zwei Punkten einen dritten auf der Rundung: der Ausschnitt wird rund statt eckig
    const orte=ring.map(v=>[p.getX(v),p.getY(v),p.getZ(v)]),L=ring.length;
    const rund=ring.flatMap((v,j)=>{const [a,b,c,d]=[-1,0,1,2].map(k=>orte[(j+k+L)%L]);return [[v,...b],[v,...b.map((x,e)=>(9*(x+c[e])-a[e]-d[e])/16)]]});
    // Weicher Umschlag und zwei schmale Nähte am äußeren Rand.
    const profil=[[-2,-1,.49],[-2,1,.75],[-1,2.4,.93],[1,2.7,.98],[3,2.3,.96],
      [7,1.9,.94],[8,1.65,.72],[8.6,2.1,1],[9.2,1.7,.81],[10,1.7,.91],
      [10.6,2,1],[11.3,1.4,.7],[12,.6,.81],[12,-1.7,.49]];
    const P=[],C=[],SI=[],SW=[],index=[],n=profil.length;
    for(let j=0;j<rund.length;j++){
      const [v,x,y,z]=rund[j];
      const weg=new T.Vector3(x+.005,0,z-.021).normalize();
      const senke=Math.max(0,weg.z)*.51-.18-.042*Math.max(0,-weg.x);
      const normal=new T.Vector3(weg.x*senke,1,weg.z*senke).normalize();
      weg.y=-senke;weg.normalize();
      profil.forEach(([breite,h,ton],k)=>{
        const q=new T.Vector3(x,y,z).addScaledVector(weg,breite*.001).addScaledVector(normal,h*.001);
        P.push(q.x,q.y,q.z);C.push(.84*ton,.812*ton,.776*ton);
        for(let l=0;l<4;l++){
          SI.push(a.skinIndex.array[v*4+l]);SW.push(a.skinWeight.array[v*4+l])
        }
        const u=j*n+k,w=(j+1)%rund.length*n+k;
        if(k)index.push(u-1,w-1,u,u,w-1,w)
      })
    }
    const band=new T.BufferGeometry();
    band.setAttribute('position',new T.Float32BufferAttribute(P,3));
    band.setAttribute('color',new T.Float32BufferAttribute(C,3));
    band.setAttribute('skinIndex',new T.Uint16BufferAttribute(SI,4));
    band.setAttribute('skinWeight',new T.Float32BufferAttribute(SW,4));
    band.setIndex(index);band.computeVertexNormals();
    const bund=new T.SkinnedMesh(band,new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide,skinning:true}));
    bund.name='Shirtkragen';bund.bind(shirt.skeleton,shirt.bindMatrix);
    bund.receiveShadow=true;bund.raycast=()=>{};shirt.add(bund)
  }
  // Der Brillenbügel verschwand vor dem Ohr in der Schläfe. Jetzt liegt er außen am Kopf, läuft über das Ohr und biegt sich dahinter nach unten.
  function buegel(g) {
    const A = g.attributes, P = A.position, I = g.index.array, J = [], hinten = v => P.getZ(v) < .1666, n0 = P.count; let vor = 0; for (let i = 0; i < n0; i++) if (P.getZ(i) < .05) vor = i;
    for (let i = 0; i < I.length; i += 3) if (!hinten(I[i]) && !hinten(I[i + 1]) && !hinten(I[i + 2])) J.push(I[i], I[i + 1], I[i + 2]);
    const neu = {}; for (const k in A) neu[k] = []; let z = n0;
    for (const s of [-1, 1]) {
      const r = new T.TubeGeometry(new T.CatmullRomCurve3([[.0695, 1.775, .1695], [.0765, 1.7762, .156], [.0808, 1.7778, .115], [.0846, 1.781, .08], [.0858, 1.7842, .054], [.0862, 1.780, .036], [.0852, 1.768, .026], [.0838, 1.754, .022]].map(p => new T.Vector3(s * p[0], p[1], p[2]))), 40, .0011, 7), n = r.attributes.position.count;
      for (const k in A) { const q = r.attributes[k]; if (q && k !== 'uv') neu[k].push(...q.array); else for (let i = 0; i < n; i++) for (let e = 0; e < A[k].itemSize; e++) neu[k].push(A[k].array[vor * A[k].itemSize + e]); }
      for (const i of r.index.array) J.push(i + z); z += n; r.dispose();
    }
    for (const k in A) { const a = A[k], o = new a.array.constructor(z * a.itemSize); o.set(a.array); o.set(neu[k], n0 * a.itemSize); g.setAttribute(k, new T.BufferAttribute(o, a.itemSize, a.normalized)); }
    g.setIndex(J);
  }
  function ketteAnlegen(o){
    const g=o.geometry;
    if(g.userData.angelegt)return;
    const p=g.attributes.position;
    if(/Anhaenger/.test(o.name)){
      // Der Anhänger ist starr. Um die Befestigung an der Öse drehen,
      // damit die Unterkante der Schräge des Brustkorbs folgt.
      g.translate(.0029,-1.5483,-.1226);
      g.rotateX(-.785);
      g.translate(-.0029,1.5483,.1268)
    }else if(/Oese/.test(o.name)){
      g.translate(0,0,.0042)
    }else{
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=p.getZ(i);
        const t=Math.max(0,Math.min(1,(z-.025)/.056));
        const schulter=Math.exp(-(((z-.044)/.043)**2))*Math.min(1,(x/.084)**4);
        p.setY(i,p.getY(i)+.010*schulter+.0056*Math.max(0,Math.min(1,(.035-z)/.064)))
        p.setZ(i,z+t*t*(3-2*t)*(.0042+.0018*Math.exp(-(((Math.abs(x)-.078)/.02)**2))))
      }
      p.needsUpdate=true
    }
    g.userData.angelegt=true
  }
  // Haar-Material: wie die Haut beleuchtet (auch vom Umgebungslicht), aber ohne Glanz – die Spiegelung des Himmels
  // machte den Bart silbrig. Vorder- und Rückseite der Haarflächen gleich hell (sonst Salz-und-Pfeffer-Muster),
  // harte Kante statt Halbtransparenz und immer voll deckend ins Bild schreiben – sonst scheint durch das
  // durchsichtige Spielbild der Seitenhintergrund durch (das machte den Bart grau und weiß gesäumt).
  function haar(alt, o = {}) {
    const m = new T.MeshStandardMaterial({ map: alt.map, color: o.farbe || 0xffffff, vertexColors: alt.vertexColors, skinning: true,
      morphTargets: alt.morphTargets, alphaTest: o.nurAlpha ? .14 : .3, side: T.DoubleSide, roughness: 1, metalness: 0 });
    if (m.map) { m.map.generateMipmaps = !!o.mip; m.map.minFilter = o.mip ? T.LinearMipmapLinearFilter : T.LinearFilter; m.map.anisotropy = 4; m.map.needsUpdate = true; }
    m.onBeforeCompile = s => {
      let f = s.fragmentShader
        .replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;', 'float faceDirection = 1.0;'))
        .replace('+ reflectedLight.directSpecular + reflectedLight.indirectSpecular', '')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n\tgl_FragColor.a = 1.0;');
      // Bartstriche etwas schärfer abtasten (Struktur bleibt auch etwas weiter weg sichtbar)
      f = f.replace('#include <map_fragment>', o.nurAlpha ? 'diffuseColor.a *= texture2D( map, vUv ).a;'
        : 'vec4 texelColor = texture2D( map, vUv, -0.5 ); texelColor = mapTexelToLinear( texelColor ); texelColor.rgb /= 1. + .9 * texelColor.rgb; diffuseColor *= texelColor;');
      if(o.mip){
        // Der Verlauf folgt der Wange. Die Haarstruktur liegt in den
        // Modellkoordinaten, damit sie bei Mimik und Kopfbewegung mitgeht.
        s.vertexShader='attribute float bartDichte; varying float dichte; varying vec3 bartOrt;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nbartOrt=position; dichte=bartDichte;');
        f=`varying float dichte; varying vec3 bartOrt;
          float bartWert(vec2 v){
            vec3 q=fract(vec3(v.xyx)*vec3(.1031,.103,.0973));
            q+=dot(q,q.yzx+33.33);
            return fract((q.x+q.y)*q.z);
          }
          float bartRauschen(vec2 v){
            vec2 i=floor(v),k=fract(v);k=k*k*(3.-2.*k);
            return mix(mix(bartWert(i),bartWert(i+vec2(1.,0.)),k.x),
                       mix(bartWert(i+vec2(0.,1.)),bartWert(i+vec2(1.)),k.x),k.y)*2.-1.;
          }
        `+f.replace('#include <alphatest_fragment>',`
          float quer=atan(abs(bartOrt.x),bartOrt.z-.05)*.095;   // einmal rund um den Kopf, ohne Wirbel
          float yBart=bartOrt.y;
          float wurzel=quer+.16*yBart+.0009*sin(yBart*198.+quer*66.);
          float faden=wurzel*2590.;
          float aufloesung=1.-smoothstep(1.6,5.8,fwidth(faden));
          float strich=sin(faden)*.55+.45*sin(faden*1.73+2.7*sin(yBart*344.));
          float streu=bartRauschen(vec2(wurzel*590.,yBart*260.));
          float bueschel=bartRauschen(vec2(wurzel*184.,yBart*81.));
          float haarwert=strich*aufloesung*.34+.30*streu+.26*bueschel;
          float rand=clamp(.34+.22*haarwert+.13*streu,.09,.72);
          float saum=smoothstep(.02,.84,dichte-.27*haarwert);
          diffuseColor.a*=.39+.61*saum;
          // Schnurrbart: gleichmäßig dicht bis kurz unter die Nase, oben mit feinem Haarrand
          float schnurr=smoothstep(1.699,1.703,yBart)*(1.-smoothstep(.040,.054,abs(bartOrt.x)));
          diffuseColor.a=mix(diffuseColor.a,smoothstep(.06,.34,dichte-.16*haarwert),schnurr);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.082,.066,.052)*(1.+.4*haarwert),.7*schnurr);
          if(diffuseColor.a<rand)discard;
          // Unterlippe und Zähne bleiben frei, über dem Schnurrbart keine einzelnen Fetzen
          vec2 lippe=vec2(bartOrt.x/.0272,(yBart-1.6965)/(yBart>1.6965?.0012:.0096));
          if(dot(lippe,lippe)<1.+.22*haarwert)discard;
          float kinn=exp(-pow(bartOrt.x/.036,2.))*smoothstep(1.692,1.668,yBart);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),.45);
          diffuseColor.rgb*=vec3(1.24,1.19,1.13)*(1.+.35*kinn)*(1.+.32*haarwert+.22*streu+.21*bueschel);
          diffuseColor.rgb+=vec3(.092,.048,.029)*pow(max(0.,1.-saum),1.65)*smoothstep(1.64,1.68,yBart);
        `);
      }
      s.fragmentShader = f;
    };
    m.customProgramCacheKey = () => 'haar2-' + (o.nurAlpha ? 1 : 0);
    return m;
  }
  // Nur die Außenkante wird ausgedünnt, damit der Schnurrbart erhalten bleibt.
  function weicherRand(ge, breite = .02) {
    const C = ge.attributes.color; if (!C) return;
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
    // Die beiden gelieferten Bartflächen besitzen bereits Alpha. Den
    // Abstand zum äußeren Saum getrennt speichern, ohne die Farben oder
    // das Loch für den Mund zu verändern.
    if(!rp.length)return;
    const rand=new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i); let d = 1e9;
      for (let j = 0; j < rp.length; j += 3) { const q = (rp[j] - x) ** 2 + (rp[j + 1] - y) ** 2 + (rp[j + 2] - z) ** 2; if (q < d) d = q; }
      const a = Math.min(1, Math.sqrt(d) / breite);
      rand[i]=a*a*(3-2*a);
    }
    ge.setAttribute('bartDichte',new T.BufferAttribute(rand,1));
  }
  function mund(o, m) {
    // Im Mund erreichen die hinteren Zähne und die Zunge weniger Licht.
    const zunge = /tongue/i.test(o.name); m.roughness = zunge ? .56 : .36; m.envMapIntensity = .2;
    m.customProgramCacheKey = () => zunge ? 'lars-zunge' : 'lars-zahn';
    m.onBeforeCompile = s => {
      s.vertexShader = 'varying float mundLicht;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        mundLicht = smoothstep(.119, .155, position.z) * (1. - .8 * smoothstep(.013, .027, abs(position.x)));`);
      s.fragmentShader = 'varying float mundLicht;\n' + s.fragmentShader.replace('#include <tonemapping_fragment>', `
        ${zunge ? '' : '// Zahnfleisch und Gaumen dunkel, sonst leuchtet der offene Mund rot\n        gl_FragColor.rgb *= mix(1., .16, smoothstep(.12, .4, (diffuseColor.r - diffuseColor.g) / max(diffuseColor.r, .001)));'}
        ${zunge ? 'gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.3, .75, .7) * dot(gl_FragColor.rgb, vec3(.33)), .6);' : ''}
        gl_FragColor.rgb *= mix(vec3(.05, .02, .017), ${zunge ? 'vec3(.13, .12, .12)' : 'vec3(1.5, 1.43, 1.31)'}, mundLicht);
        #include <tonemapping_fragment>`);
    };
  }
  // Aus nächster Nähe sah man am Schädel die Ecken des Netzes. Darum dort jedes Dreieck vierteln und die neuen Punkte
  // der Wölbung nach (über die Normalen) nach außen setzen. Am Rand des Bereichs bleiben sie gerade, so reißt nichts auf.
  function schaedelRunden(g) {
    const A = g.attributes, I = g.index.array, P = A.position, N = A.normal, n0 = P.count, MF = g.morphAttributes.position || [], alle = [...Object.values(A), ...MF], neu = alle.map(() => []), mitte = new Map(), J = [];
    const oben = v => P.getY(v) > 1.80 || P.getZ(v) < .085 && P.getY(v) > 1.66, ort = v => [P.getX(v), P.getY(v), P.getZ(v)].map(x => Math.round(x * 1e5)).join(), drin = i => oben(I[i]) && oben(I[i + 1]) && oben(I[i + 2]), kante = (a, b) => { const x = ort(a), y = ort(b); return x < y ? x + '|' + y : y + '|' + x; }, zahl = new Map();
    for (let i = 0; i < I.length; i += 3) if (drin(i)) for (let e = 0; e < 3; e++) { const k = kante(I[i + e], I[i + (e + 1) % 3]); zahl.set(k, (zahl.get(k) || 0) + 1); }
    let z = n0; const lies = (a, v, e) => a.array[v * a.itemSize + e];
    const punkt = (a, b) => {
      const k = a < b ? a + '_' + b : b + '_' + a; if (mitte.has(k)) return mitte.get(k); mitte.set(k, z);
      alle.forEach((x, q) => { for (let e = 0; e < x.itemSize; e++) neu[q].push(x === A.skinIndex ? lies(x, a, e) : x === A.skinWeight && lies(A.skinIndex, a, 0) !== lies(A.skinIndex, b, 0) ? lies(x, a, e) : (lies(x, a, e) + lies(x, b, e)) / 2); });
      if (zahl.get(kante(a, b)) > 1) { const q = alle.indexOf(P), o = neu[q].length - 3, m = [0, 1, 2].map(e => neu[q][o + e]), v = [0, 0, 0]; for (const c of [a, b]) { let d = 0; for (let e = 0; e < 3; e++) d += (m[e] - lies(P, c, e)) * N.array[c * 3 + e]; for (let e = 0; e < 3; e++) v[e] -= d * N.array[c * 3 + e] / 2; } for (let e = 0; e < 3; e++) neu[q][o + e] += v[e] * .8; }
      return z++;
    };
    for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i], I[i + 1], I[i + 2]]; if (!drin(i)) { J.push(a, b, c); continue; } const x = punkt(a, b), y = punkt(b, c), w = punkt(c, a); J.push(a, x, w, x, b, y, w, y, c, x, y, w); }
    alle.forEach((x, q) => { const a = new x.array.constructor(x.array.length + neu[q].length); a.set(x.array); a.set(neu[q], x.array.length); x.array = a; x.count = a.length / x.itemSize; }); g.setIndex(J);
  }
  // Die Bartflächen reichten bis in den Mund hinein und lagen dort als graue Fetzen über den Zähnen: diese Dreiecke weglassen.
  function bartImMund(g) {
    const p = g.attributes.position, I = g.index.array, J = [], innen = v => { const x = Math.abs(p.getX(v)), y = p.getY(v); return x < .036 && y > 1.683 && y < 1.713 && p.getZ(v) < .163 - .0165 * (x / .03) ** 1.6; };
    for (let i = 0; i < I.length; i += 3) if (!innen(I[i]) && !innen(I[i + 1]) && !innen(I[i + 2])) J.push(I[i], I[i + 1], I[i + 2]); g.setIndex(J);
  }
  // Kräftigere Augenbrauen: das dünne Haarband dreimal knapp untereinander
  function brauenDichter(g) {
    const n = g.attributes.position.count, I = g.index.array, J = []; for (let k = 0; k < 3; k++) for (const i of I) J.push(i + k * n);
    for (const x of Object.values(g.attributes)) { const a = new x.array.constructor(x.array.length * 3); for (let k = 0; k < 3; k++) { a.set(x.array, k * x.array.length); if (x === g.attributes.position) for (let i = 0; i < n; i++) { a[(k * n + i) * 3 + 1] -= k * .001; a[(k * n + i) * 3 + 2] += k * .0004; } } x.array = a; x.count = n * 3; } g.setIndex(J);
  }
  function vorbereiten(szene) {
    let schale, gesicht, shirt; const weg = [];
    szene.traverse(o => {
      if (!o.isMesh) return;
      if (/kappe/i.test(o.name) || /^LarsBart$/.test(o.name)) { weg.push(o); return; }
      if (/shoes/i.test(o.name)) sohlen(o);
      if (/casualsuit/i.test(o.name)) shirt = o;
      if (/Anhaenger|Oese|Kette/.test(o.name)) ketteAnlegen(o);
      const m = o.material;
      if (/body/i.test(o.name)) schaedelRunden(o.geometry);
      if (/teeth|tongue|body|bartschale/i.test(o.name)) sprechform(o);
      if (/teeth|tongue/i.test(o.name)) mund(o, m);
      if (m.name === 'Brillenglas') glaeser(m);
      if (m.name === 'Gold' && /brille/i.test(o.name + o.parent?.name)) buegel(o.geometry);
      if (m.name === 'high-poly') { m.roughness = .25; m.color.setRGB(.16, .15, .145); }   // hinter der dunklen Brille, nur von der Seite zu sehen
      if (m.name === 'Kleidung') { stoff(m); if (/suit/i.test(o.name)) m.color.setRGB(.86, .855, .84); }
      if (/body/i.test(o.name)) { gesicht = o; teint(m); m.vertexColors = false; }
      if (/bartschale/i.test(o.name)) { if (/schale1/i.test(o.name)) schale = o; bartImMund(o.geometry); weicherRand(o.geometry); o.material = haar(m, { mip: true }); }
      if (/eyebrow/i.test(o.name)) brauenDichter(o.geometry);
      if (/eyebrow/i.test(o.name)) o.material = haar(m, { nurAlpha: true, farbe: new T.Color(.16, .12, .085) });
      if (/eyelash/i.test(o.name)) o.material = haar(m, { nurAlpha: true, farbe: new T.Color(.05, .04, .03) });
      if (/body|bartschale/i.test(o.name)) wangenheben(o);
      if (/body|eyebrow/i.test(o.name)) brauenbogen(o);
    });
    for (const o of weg) { o.parent.remove(o); o.geometry.dispose(); }
    if (schale && gesicht) bartansatz(gesicht.geometry, schale.geometry);
    if (schale) bartFasern(schale);
    if (shirt) kragen(shirt);
    const huelle = new T.Sphere(new T.Vector3(0, .95, 0), 1.6);
    szene.traverse(o => {
      if (!o.isMesh) return;
      // Schatten werfen nur Körper, Kleidung und Schuhe: das spart auf dem Handy viel Arbeit
      o.castShadow = /body|suit|shoes/i.test(o.name) && o.name !== 'Shirtkragen'; o.receiveShadow = true; o.raycast = () => {}; o.frustumCulled = false; o.geometry.boundingSphere = huelle;
      // Haare, Zähne und Brille nicht in die Schatten-Ecken-Berechnung (sonst dunkle Rechtecke um den Bart)
      if (/bart|kinnhaare|eyebrow|eyelash|teeth|tongue|glas/i.test(o.name)) o.userData.keinAO = true;
      o.geometry.userData.fest = o.material.userData.fest = 1;
    });
  }

  // ---------- Laden ----------
  const skript = n => new Promise((ok, nein) => { const s = document.createElement('script'); s.src = n; s.async = true; s.onload = ok; s.onerror = () => { s.remove(); nein(new Error(n)); }; document.head.append(s); });
  let roh = null; async function holen() {
    await Promise.all([T.GLTFLoader || skript('GLTFLoader.js'), T.SkeletonUtils || skript('SkeletonUtils.js')]);
    if (!roh && !window.LARS_DATEN) await skript('lars-daten.js?v=2');
    if (!roh) { roh = window.LARS_DATEN; window.LARS_DATEN = null; }
    // Auspacken kostet Rechenzeit am Stück: nicht mitten in einem Spiel, in dem Lars gar nicht vorkommt
    const frei = async () => { while (typeof Spiel !== 'undefined' && Spiel.g) await new Promise(r => setTimeout(r, 300)); };
    await frei(); const z = atob(roh), buf = new Uint8Array(z.length); for (let i = 0; i < z.length; i++) buf[i] = z.charCodeAt(i);
    const g = await new Promise((ok, nein) => new T.GLTFLoader().parse(buf.buffer, '', ok, nein));
    await frei(); vorbereiten(g.scene); clips = g.animations; grundhaltung(g.scene); vorlage = g.scene; roh = null; return true;
  }
  // Drei Versuche, dann meldet laden() false und das Spiel nimmt die kleine Fassung. Der nächste Versuch kommt frühestens eine Minute später, damit nicht jeder Anruf neu wartet.
  let pause = 0; const laden = () => !lauf && Date.now() < pause ? Promise.resolve(false) : lauf ||= (async () => { for (let i = 0; i < 3; i++) { try { return await holen(); } catch (e) { console.warn('Lars', e); await new Promise(r => setTimeout(r, 600 * (i + 1))); } } lauf = null; pause = Date.now() + 6e4; return false; })();

  // ---------- Gelenke der Szene -> Knochen der Figur ----------
  // Für jeden Knochen: wie er in der Grundhaltung steht (im Raum der Figur) und welche Drehung ihn in die Ausgangslage der Gelenke bringt.
  function grundhaltung(sz) {
    let sk = null; sz.traverse(o => { if (o.isSkinnedMesh && !sk) sk = o.skeleton; });
    const B = sk.bones, nr = n => B.findIndex(b => b.name === n), M = sk.boneInverses.map(m => m.clone().invert()), ort = i => new T.Vector3().setFromMatrixPosition(M[i]), dreh = M.map(m => new T.Quaternion().setFromRotationMatrix(new T.Matrix4().extractRotation(m)));
    const el = B.map(b => B.indexOf(b.parent)), q = B.map((b, i) => el[i] < 0 ? b.quaternion.clone() : dreh[el[i]].clone().invert().multiply(dreh[i])), p = B.map((b, i) => el[i] < 0 ? b.position.clone() : ort(i).applyMatrix4(sk.boneInverses[el[i]]));
    // Größe: Die Schulter der Figur liegt auf der Schulter aus MASS
    S0 = MASS.p[2][1] / ort(nr('upperarm_l')).y;
    const seite = ort(nr('upperarm_l')).x < 0 ? ['l', 'r'] : ['r', 'l'], W = MASS.W, V = T.Vector3, glied = [];
    for (const i of [0, 1]) {
      const s = seite[i], x = i ? 1 : -1, k = n => nr(n + '_' + s), nach = (a, b, z) => new T.Quaternion().setFromUnitVectors(ort(b).sub(ort(a)).normalize(), z), arm = new V(x * Math.sin(W), -Math.cos(W), 0), rueck = new T.Quaternion().setFromAxisAngle(new V(0, 0, 1), -x * W), ab = new V(0, -1, 0);
      const r2 = nach(k('lowerarm'), k('hand'), arm), setz = (n, g, aus) => glied.push({ i: k(n), g, k: i, basis: aus.multiply(dreh[k(n)]) });
      setz('upperarm', 'arm', rueck.clone().multiply(nach(k('upperarm'), k('lowerarm'), arm))); setz('lowerarm', 'ell', rueck.clone().multiply(r2));
      setz('thigh', 'bein', nach(k('thigh'), k('calf'), ab)); setz('calf', 'knie', nach(k('calf'), k('foot'), ab)); setz('foot', 'fuss', new T.Quaternion());
    }
    // Finger locker wie beim Stehen, nicht gespreizt
    const st = clips.find(c => c.name === 'Stehen'); if (st) for (const t of st.tracks) { const m = /^(.*)\.quaternion$/.exec(t.name), i = m ? B.findIndex(b => b.name === m[1] || b.uuid === m[1]) : -1; if (i >= 0 && /thumb|index|middle|ring|pinky|hand/.test(B[i].name)) q[i].fromArray(t.values, 0); }
    ruhe = { el, q, p, dreh, glied, kopf: nr('head'), hals: nr('neck_01') };
  }

  const q1 = new T.Quaternion(), q2 = new T.Quaternion(), q3 = new T.Quaternion();
  // Figur bauen: gleiche Gelenke wie alle anderen (figur3d.js), darin hängt die Figur aus Blender
  function bauen(o) {
    if (!vorlage) return null;
    const f = new T.Group(), inn = new T.Group(), P = MASS.p, gr = (p, ziel) => { const g = new T.Group(); g.position.fromArray(p); ziel.add(g); return g; }; f.add(inn);
    const arm = [gr(P[1], inn), gr(P[2], inn)], ell = [gr(P[3], arm[0]), gr(P[4], arm[1])], bein = [gr(P[5], inn), gr(P[6], inn)], knie = [gr(P[7], bein[0]), gr(P[8], bein[1])], kb = gr(P[9], inn);
    const skal = o.groesse || 1.15, halter = new T.Group(), m = T.SkeletonUtils.clone(vorlage); inn.scale.setScalar(skal); halter.scale.setScalar(S0); halter.add(m); inn.add(halter);
    // alle Teile hängen am selben Skelett: einmal rechnen statt neunzehnmal
    let sk = null; const formen = []; m.traverse(x => { if (x.isSkinnedMesh) { if (sk) x.bind(sk, x.bindMatrix); else sk = x.skeleton; } if (x.morphTargetDictionary) formen.push(x); });
    const B = sk.bones, n = B.length, cq = B.map(b => b.quaternion.clone()), cp = B.map(b => b.position.clone()), welt = B.map(() => new T.Quaternion());
    const mixer = new T.AnimationMixer(m), akt = {}; for (const c of clips) akt[c.name] = mixer.clipAction(c);
    // Punkt zwischen den Augen und Mitte des Mundes, bewegen sich mit dem Kopf (z. B. für die Kamera beim Anruf)
    const punkt = (x, y, z) => { const g = new T.Group(); g.position.set(x, y, z).applyMatrix4(sk.boneInverses[ruhe.kopf]); g.quaternion.copy(ruhe.dreh[ruhe.kopf]).invert(); B[ruhe.kopf].add(g); return g; };
    const u = f.userData = { arm, bein, ell, knie, kopf: kb, hoehe: MASS.hoehe * skal, t0: zuf(0, 9), inn, augen: MASS.augen, groesse: skal, figur3d: 'nah', fein3d: 1, kopfMitte: new T.Vector3(0, MASS.augen, .064).sub(kb.position), kopfMass: MASS.KE * 1.45, augenmitte: punkt(0, 1.7731, .1541), mundmitte: punkt(0, 1.698, .169) };

    // ---------- Gesicht: 0 ruhig, 2 lacht, 3 spricht, 4 spricht mit runden Lippen. u.mundHub (0 bis 1) öffnet den Mund wahlweise stufenlos ----------
    const laute = [0, 1, 2, 3, 4].map(k => sprechziel(k)); let lachen = 0, merk = 0, gewohnt = 0, zuletzt = 0;
    function gesicht(dt, mu) {
      const hub = u.mundHub, laut = Number.isFinite(hub) ? sprechziel(mu, hub) : laute[mu] || laute[0], weich = r => 1 - Math.exp(-dt * r), froh = mu === 2 ? 1 : 0;
      lachen += (froh - lachen) * weich(froh > lachen ? 8 : 4.7); const reiz = Math.min(1, froh + .43 * (mu > 2)); merk += (reiz - merk) * weich(12); gewohnt += (reiz - gewohnt) * weich(1.95);
      const z = { ...laut, Wangenheben: lachen, Brauenbogen: Math.min(1, .17 * lachen + 1.48 * Math.max(0, merk - gewohnt)), Grinsen: Math.max(laut.Grinsen, .55 * lachen * (1 - .86 * laut.Runden) * (1 - .56 * laut.Sprechen)), Schmunzeln: laut.Schmunzeln * (1 - .64 * lachen) }, k = weich(26);
      for (const x of formen) for (const a in z) { const i = x.morphTargetDictionary[a]; if (i !== undefined) x.morphTargetInfluences[i] += (z[a] - x.morphTargetInfluences[i]) * k; }
    }
    u.mimik = k => gesicht(9, k); u.auf = () => gesicht(9, 0); u.gesicht = k => { const t = performance.now(); gesicht(Math.min(.1, (t - zuletzt) / 1000), k); zuletzt = t; };

    // ---------- Bewegung ----------
    const GEL = [...arm, ...ell, ...bein, ...knie], stand = new Float32Array(GEL.length * 3); let jetzt = null, clip = 'Stehen', letzt = performance.now(), misch = 0, frisch = true, zeitM = letzt, spricht = 0, zeitG = 0;
    const spiele = (name, hart, t) => { const a = akt[name]; if (!a || a === jetzt) return; if (hart) { jetzt?.stop(); a.reset().play(); if (t != null) a.time = t % a.getClip().duration; } else { jetzt?.fadeOut(.25); a.reset().fadeIn(.25).play(); } jetzt = a; };
    // Beim Plaudern reden die Hände mit
    const GES = ['upperarm', 'lowerarm', 'hand'].flatMap(a => ['l', 'r'].map(s => B.findIndex(b => b.name === a + '_' + s)));
    const eul = new T.Euler(), drehen = (j, x, y, z) => { const b = B[GES[j]]; if (!b) return; b.parent.getWorldQuaternion(q1); f.getWorldQuaternion(q2); q1.invert().multiply(q2); q3.setFromEuler(eul.set(x, y, z)).premultiply(q1).multiply(q1.invert()); b.quaternion.premultiply(q3); };
    function haende(dt, redet) {
      spricht += ((redet ? 1 : 0) - spricht) * (1 - Math.exp(-dt * (redet ? 5 : 7))); zeitG += dt; if (spricht < .002) return;
      for (let i = 0; i < 2; i++) { const s = i ? -1 : 1, t = zeitG, ak = .5 + .5 * Math.sin(3.2 * t + .45 * Math.sin(5.1 * t) + i * 2), k = spricht * (.14 + (.5 + .5 * s * Math.cos(t * 1.52)) * (.47 + .39 * ak)); drehen(i, -.56 * k, 0, -s * .054 * k); drehen(i + 2, -1.19 * k, -s * .59 * k, -s * .38 * k); drehen(i + 4, -.17 * k, s * .62 * k, s * .12 * ak * k); }
    }
    // Wird von figuren.js nach jeder Haltung gerufen
    u.nachPose = (art, t) => {
      GEL.forEach((g, i) => { stand[i * 3] = g.rotation.x; stand[i * 3 + 1] = g.rotation.y; stand[i * 3 + 2] = g.rotation.z; });
      clip = POSE[art || ''] || null; const z = performance.now(), dt = Math.min(.1, (z - letzt) / 1000); letzt = z; if (clip) spiele(clip, frisch || dt < 1 / 90, t);
      for (let i = 0; i < n; i++) { B[i].quaternion.copy(cq[i]); B[i].position.copy(cp[i]); } mixer.update(dt); haende(dt, art === 'plaudern' && (u.mund || 0) > 2);
      for (let i = 0; i < n; i++) { cq[i].copy(B[i].quaternion); cp[i].copy(B[i].position); }
    };
    // Hüpfen, Kopf und von Hand gestellte Arme setzen die Szenen erst NACH der Haltung. Darum erst kurz vor dem Zeichnen übernehmen.
    function stellen() {
      const z = performance.now(), dt = Math.min(.1, (z - zeitM) / 1000); zeitM = z;
      const hand = !clip || GEL.some((g, i) => Math.abs(g.rotation.x - stand[i * 3]) + Math.abs(g.rotation.y - stand[i * 3 + 1]) + Math.abs(g.rotation.z - stand[i * 3 + 2]) > 1e-4);
      misch = frisch ? +hand : klemm(misch + (hand ? dt : -dt) * 5, 0, 1); frisch = false; const k = misch * misch * (3 - 2 * misch), R = ruhe;
      if (k < 1) for (let i = 0; i < n; i++) { B[i].quaternion.copy(cq[i]); B[i].position.copy(cp[i]); }
      if (k > 0) {
        for (let i = 0; i < n; i++) if (k === 1) { B[i].quaternion.copy(R.q[i]); B[i].position.copy(R.p[i]); } else { B[i].quaternion.slerp(R.q[i], k); B[i].position.lerp(R.p[i], k); }
        // Arme und Beine: gewünschte Richtung im Raum der Figur, geteilt durch die des Knochens darüber
        for (const g of R.glied) { const w = welt[g.i], i = g.k; if (g.g === 'arm') w.copy(arm[i].quaternion); else if (g.g === 'ell') w.copy(arm[i].quaternion).multiply(ell[i].quaternion); else if (g.g === 'bein') w.copy(bein[i].quaternion); else w.copy(bein[i].quaternion).multiply(knie[i].quaternion);
          w.multiply(g.basis); const e = R.el[g.i]; q1.copy(g.g === 'arm' || g.g === 'bein' ? R.dreh[e] : welt[e]).invert().multiply(w); const b = B[g.i]; if (k === 1) b.quaternion.copy(q1); else b.quaternion.copy(cq[g.i]).slerp(q1, k); }
      }
      // Kopf: Drehung der Szene obendrauf
      const kn = B[R.kopf]; if (Math.abs(kb.rotation.x) + Math.abs(kb.rotation.y) + Math.abs(kb.rotation.z) > 1e-4) { q1.identity(); for (let b = kn.parent; b && b !== halter; b = b.parent) q1.premultiply(b.quaternion); q3.copy(q1).invert().multiply(kb.quaternion).multiply(q1); kn.quaternion.premultiply(q3); }
    }
    const umw = halter.updateMatrixWorld; halter.updateMatrixWorld = function (x) { stellen(); return umw.call(this, x); };
    // Wer die Augenmitte vor dem Zeichnen abfragt (Kamera), bekommt schon die neue Haltung
    for (const g of [u.augenmitte, u.mundmitte]) { const alt = g.updateWorldMatrix; g.updateWorldMatrix = function (eltern, kinder) { if (eltern) stellen(); return alt.call(this, eltern, kinder); }; }
    spiele('Stehen', true); mixer.update(0); for (let i = 0; i < n; i++) { cq[i].copy(B[i].quaternion); cp[i].copy(B[i].position); } u.mimik(0); return f;
  }
  // Grafikspeicher freigeben, wenn das Spiel zu Ende ist. three.js lädt beim nächsten Mal von selbst wieder hoch.
  const leeren = () => vorlage?.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.map?.dispose(); } });
  // Für den Anruf (lars.js): kurz warten, bis die Figur da ist. Danach zeigt motor.js den Ladebalken.
  const bereit = (ms = 1200) => Promise.race([laden(), new Promise(r => setTimeout(r, ms))]);
  return { laden, bauen, leeren, bereit, get status() { return vorlage ? 'fertig' : !lauf && Date.now() < pause ? 'fehler' : 'laedt'; }, get da() { return !!vorlage; } };
})();
