// Optik: feine Materialien, weiche Schatten und die Nachbearbeitung (Kontaktschatten, Leuchten, Tiefenschärfe, Farben).
const Optik = (() => {
  const T = THREE;
  // ---------- Materialien: Holz, Putz, Ziegel, Gras, Laub, Asphalt, Blech ----------
  const NOISE = `
  float oH(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float oN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(oH(i),oH(i+vec3(1,0,0)),f.x),mix(oH(i+vec3(0,1,0)),oH(i+vec3(1,1,0)),f.x),f.y),mix(mix(oH(i+vec3(0,0,1)),oH(i+vec3(1,0,1)),f.x),mix(oH(i+vec3(0,1,1)),oH(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float oF(vec3 p){return oN(p)*.55+oN(p*2.1+3.7)*.28+oN(p*4.3+9.1)*.17;}`;
  // h = Höhe fürs Relief, c = Farbfaktor, ro = Rauheit dazu
  const ART = {
    holz: 'float w=oF(q*vec3(.9,9.,9.)),z=oN(q*vec3(2.5,42.,42.));float ri=sin((w*5.+q.y*7.+q.z*5.)*3.)*.5+.5;c=mix(vec3(.74,.68,.62),vec3(1.16,1.12,1.06),w)*(.9+.1*z)*mix(1.,.86+.14*ri,.7);h=(w*.5+z*.3+ri*.2)*.016;ro=.1;',
    putz: 'float w=oF(q*1.3),z=oN(q*26.),y=oN(q*9.);c=vec3(.93+.1*w)*(.97+.05*z);c*=mix(vec3(1.),vec3(1.02,.99,.94),w);h=(z*.6+y*.6)*.011;ro=.1;',
    ziegel: 'float w=oF(q*3.5),z=oN(q*30.),y=oN(q*1.1);c=vec3(.78+.4*w)*(.93+.12*z)*mix(vec3(1.),vec3(.9,.92,.86),smoothstep(.55,.8,y));h=(z*.5+w*.9)*.013;ro=.06*w;',
    gras: 'float w=oF(q*.35),y=oN(q*2.3),z=oN(q*11.);c=mix(vec3(.74,.86,.62),vec3(1.2,1.12,.86),smoothstep(.25,.8,w))*(.86+.22*y)*(.88+.22*z);h=(z*.8+y)*.03;ro=0.;',
    laub: 'float w=oN(q*2.2),z=oN(q*7.5),y=oN(q*17.);c=mix(vec3(.62,.74,.6),vec3(1.3,1.22,.85),z*.6+w*.4)*(.82+.3*y);h=(z*.9+y*.25)*.05;ro=.05;',
    asph: 'float w=oF(q*.8),z=oN(q*34.);c=vec3(.88+.16*w)*(.9+.2*z);h=z*.014;ro=0.;',
    blech: 'float w=oF(q*vec3(.6,3.,3.)),z=oN(q*vec3(3.,60.,60.));c=vec3(.95+.08*w);h=z*.0022;ro=.1*(w-.5);',
    fels: 'float w=oF(q*1.2),z=oF(q*5.);c=vec3(.74+.42*w)*(.85+.3*z);h=(w+z*.5)*.1;ro=0.;',
    stoff: 'float z=oN(q*110.),w=oN(q*7.);c=vec3(.95+.07*w)*(.95+.08*z);h=z*.0009;ro=.06;',
    haar: 'float w=oN(q*vec3(1.3,26.,26.)),z=oN(q*vec3(2.2,64.,64.));c=vec3(.86+.26*w+.12*z);h=(w+z*.5)*.006;ro=-.06*w;',
    fell: 'float w=oF(q*3.),z=oN(q*vec3(16.,34.,34.)),y=oN(q*vec3(30.,70.,70.));c=vec3(.84+.18*w)*(.86+.2*z+.08*y);h=(z+y*.5)*.016;ro=.05;',
    kurzfell: 'float w=oF(q*4.),z=oN(q*vec3(26.,95.,95.)),y=oN(q*vec3(60.,190.,190.));c=vec3(.72+.22*w)*(.72+.42*z+.26*y);h=(z+y*.6)*.0052;ro=.1*(.5-z);',
    // Unregelmäßige Felder des Nasenspiegels. Die Tiefe wird bei
    // kleiner Abbildung ausgeblendet, damit die Glanzpunkte nicht flimmern.
    hundenase: `
      vec2 uv=vec2(q.z,q.y-.48*(q.x-.53))*145.;
      float nah=1.-smoothstep(.24,1.1,length(fwidth(uv)));
      vec2 id=floor(uv),lokal=fract(uv);
      float d1=5.,d2=5.;
      for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
        vec2 e=vec2(float(i),float(j)),k=id+e;
        vec2 v=e+.18+.64*vec2(oH(vec3(k,2.1)),oH(vec3(k,7.3)))-lokal;
        float d=dot(v,v);
        d2=min(d2,max(d,d1));d1=min(d1,d);
      }
      float feld=smoothstep(.018,.28,sqrt(d2)-sqrt(d1));
      float nass=1.-smoothstep(.003,.052,q.y);
      c=vec3(.86+.25*(feld-.56)*nah);
      h=.00034*nah*(feld-.38*d1);
      ro=.04-.085*nass+.085*(.6-feld)*nah;`,
    haut: 'float w=oF(q*4.);c=mix(vec3(1.02,.985,.97),vec3(1.,1.005,1.),w);h=0.;ro=.05*(w-.5);',
    std: 'float w=oF(q*5.);c=vec3(.975+.05*w);h=0.;ro=.07*(w-.5);',
  };
  const FEIN = { value: 1 };
  function fein(m, art = 'std', gebacken = false) {
    if (!ART[art]) art = 'std'; m.userData.art = art;
    m.onBeforeCompile = s => {
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 oQ;varying float oUp;${gebacken ? 'attribute vec3 dp;' : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\noQ=${gebacken ? 'dp' : 'position'};`).replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\noUp=(modelMatrix*vec4(objectNormal,0.)).y;');
      s.uniforms.oAn = FEIN; s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float oAn;varying vec3 oQ;varying float oUp;${NOISE}\nfloat oHo,oRo;`)
        .replace('#include <color_fragment>', `#include <color_fragment>\noHo=0.;oRo=0.;if(oAn>.5){vec3 q=oQ,c=vec3(1.);float h=0.,ro=0.;${ART[art]}float fw=1.-smoothstep(.02,.16,length(fwidth(q)));diffuseColor.rgb*=mix(vec3(1.),c,.35+.65*fw);oHo=h*fw;oRo=ro;}`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+oRo,.04,1.);')
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${art === 'std' ? '' : '{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 oA=cross(sy,normal),oB=cross(normal,sx);float de=dot(sx,oA);vec3 gr=sign(de)*(dFdx(oHo)*oA+dFdy(oHo)*oB);normal=normalize(abs(de)*normal-gr);}'}`)
        // zarter Lichtsaum vom Himmel: macht Kanten und Rundungen edel
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);totalEmissiveRadiance+=${art === 'haut' ? 'vec3(1.,.5,.36)' : 'vec3(.5,.68,1.)'}*fr*(.35+.65*clamp(oUp*.5+.5,0.,1.))*${art === 'gras' || art === 'asph' ? '.02' : art === 'laub' ? '.16' : '.13'}*(.3+diffuseColor.rgb);}`);
    };
    m.customProgramCacheKey = () => 'f' + art + (gebacken ? 1 : 0); return m;
  }
  // ---------- Nachbearbeitung ----------
  const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', ocam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), osc = new T.Scene(), quad = new T.Mesh(new T.PlaneGeometry(2, 2)); quad.frustumCulled = false; osc.add(quad);
  const sh = (f, un) => new T.ShaderMaterial({ uniforms: Object.fromEntries(Object.entries(un).map(([k, v]) => [k, { value: v }])), vertexShader: VS, fragmentShader: f, depthTest: false, depthWrite: false, toneMapped: false, blending: T.NoBlending });
  const SKY = `uniform vec3 s0,s1;uniform float sky,zt;float sH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float sN(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(sH(i),sH(i+vec2(1,0)),f.x),mix(sH(i+vec2(0,1)),sH(i+vec2(1,1)),f.x),f.y);}
  vec3 himmel(vec2 p){vec3 c=mix(s1,s0,smoothstep(.2,1.,p.y));float n=sN(vec2(p.x*2.6+zt,p.y*9.))*.5+sN(vec2(p.x*6.+zt*1.6,p.y*20.))*.3+sN(vec2(p.x*14.+zt*2.,p.y*44.))*.2;float hell=step(.12,s1.b-.3);c=mix(c,vec3(1.),smoothstep(.5,.85,n)*.36*hell*smoothstep(.45,.75,p.y));float g=length((p-vec2(.12,1.02))*vec2(.8,1.));c+=vec3(1.,.87,.6)*(exp(-g*4.5)*.42)*hell;return c;}`;
  let rt, rd, ra, rb, r4, r5, MW = 0, MH = 0, tier = 0;
  const ao = sh(`varying vec2 u;uniform sampler2D tD;uniform mat4 p,pi;uniform vec2 px;uniform float R;
    vec3 P(vec2 v){vec4 c=pi*vec4(vec3(v,texture2D(tD,v).x)*2.-1.,1.);return c.xyz/c.w;}
    void main(){float d=texture2D(tD,u).x;if(d>.99999){gl_FragColor=vec4(1.);return;}vec3 o=P(u);vec3 l=o-P(u-vec2(px.x,0.)),r=P(u+vec2(px.x,0.))-o,b=o-P(u-vec2(0.,px.y)),t=P(u+vec2(0.,px.y))-o;vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
    float ph=mod(floor(gl_FragCoord.x),4.)+4.*mod(floor(gl_FragCoord.y),4.);ph=fract(ph*.618034)*6.2832;float sr=min(.09,R*p[1][1]/-o.z*.5),s=0.;float as=px.x/px.y;
    for(int i=0;i<12;i++){float f=(float(i)+.6)/12.,a=float(i)*2.399963+ph;vec2 of=vec2(cos(a)*as,sin(a))*sqrt(f)*sr;vec3 v=P(u+of)-o;float dd=dot(v,v);s+=max(dot(v,n)-.012+.0006*o.z,0.)/(dd+.02)*step(dd,R*R*2.2);}
    gl_FragColor=vec4(vec3(clamp(1.-s*.135*R,0.,1.)),1.);}`, { tD: null, p: null, pi: null, px: new T.Vector2(), R: .75 });
  const aob = sh(`varying vec2 u;uniform sampler2D tA,tD;uniform vec2 px;uniform float n,f;float Z(vec2 v){float d=texture2D(tD,v).x*2.-1.;return 2.*n*f/(f+n-d*(f-n));}void main(){float z=Z(u),s=0.,w=0.;for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 v=u+(vec2(float(i),float(j))-1.5)*px;float k=max(.001,1.-abs(Z(v)-z)/(.03*z));s+=texture2D(tA,v).x*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`, { tA: null, tD: null, px: new T.Vector2(), n: .5, f: 260 });
  const klein = sh(`${SKY}varying vec2 u;uniform sampler2D tC;uniform vec2 px;void main(){vec4 c=vec4(0.);for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec4 a=texture2D(tC,u+(vec2(float(i),float(j))-.5)*px*2.);c+=a;}c*=.25;if(sky>.5)c=vec4(c.rgb+himmel(u)*(1.-c.a),1.);gl_FragColor=c;}`, { tC: null, px: new T.Vector2(), s0: new T.Color(), s1: new T.Color(), sky: 0, zt: 0 });
  const weich = sh('varying vec2 u;uniform sampler2D tC;uniform vec2 d;void main(){vec4 c=texture2D(tC,u)*.227;c+=(texture2D(tC,u+d*1.385)+texture2D(tC,u-d*1.385))*.3162;c+=(texture2D(tC,u+d*3.231)+texture2D(tC,u-d*3.231))*.0703;gl_FragColor=c;}', { tC: null, d: new T.Vector2() });
  const bild = sh(`${SKY}varying vec2 u;uniform sampler2D tC,tA,tB,tD;uniform vec3 aoT;uniform float n,f,kao,d0,d1;
    void main(){vec4 c=texture2D(tC,u);float dz=texture2D(tD,u).x,z=2.*n*f/(f+n-(dz*2.-1.)*(f-n));
    float a=mix(1.,texture2D(tA,u).x,kao*c.a);c.rgb*=mix(aoT,vec3(1.),a);
    vec3 k=sky>.5?c.rgb+himmel(u)*(1.-c.a):c.rgb;float al=sky>.5?1.:c.a;vec4 b=texture2D(tB,u);
    if(d1>0.)k=mix(k,b.rgb,smoothstep(d0,d1,z)*.42*step(dz,.99999));
    vec3 g=max(b.rgb-.84,0.);k+=g*g*1.6;
    float L=dot(k,vec3(.3,.59,.11));k=mix(vec3(L),k,1.2);k=mix(k,k*k*(3.-2.*k),.28);k+=mix(vec3(.004,.006,.02),vec3(.016,.008,-.012),smoothstep(.1,.8,L));
    vec2 q=u-.5;k*=1.-dot(q,q)*${'.3'}*al;k+=(sH2(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(k,al);}`.replace('void main', 'float sH2(vec2 p){return fract(52.98*fract(dot(p,vec2(.0671,.00583))));}void main'), { tC: null, tA: null, tB: null, tD: null, n: .5, f: 260, kao: .9, aoT: new T.Vector3(.24, .2, .36), d0: 0, d1: 0, s0: new T.Color(), s1: new T.Color(), sky: 0, zt: 0 });
  function groesse(r, w, h) {
    if (MW === w && MH === h) return; MW = w; MH = h; for (const x of [rt, rd, ra, rb, r4, r5]) if (x) { if (x.depthTexture) x.depthTexture.dispose(); x.dispose(); }
    const o = { minFilter: T.LinearFilter, magFilter: T.LinearFilter, format: T.RGBAFormat, stencilBuffer: false }, RT = (a, b, q = {}) => new T.WebGLRenderTarget(Math.max(2, a | 0), Math.max(2, b | 0), { ...o, ...q });
    rt = new T.WebGLMultisampleRenderTarget(w, h, o); rt.texture.encoding = T.sRGBEncoding; rt.texture.generateMipmaps = false;
    rd = RT(w / 2, h / 2, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }); rd.depthTexture = new T.DepthTexture(rd.width, rd.height, T.UnsignedIntType); ra = RT(w / 2, h / 2); rb = RT(w / 2, h / 2); r4 = RT(w / 4, h / 4); r5 = RT(w / 4, h / 4); for (const x of [ra, rb, r4, r5]) x.depthBuffer = false;
  }
  const tief = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide }), tiefG = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide, skinning: true }), weg = [], gel = [];
  function pass(r, m, z) { quad.material = m; r.setRenderTarget(z); r.render(osc, ocam); }
  let HIM = ['#3f8fdb', '#bfe2f7'], zt = 0;
  let szN = 0, szS = null; // Schattenkarte: bei scene.userData.schattenAlle = n nur jedes n-te Bild neu zeichnen
  function male(r, scene, cam, dt, w, h) {
    if (!tier || !r.capabilities.isWebGL2) { r.shadowMap.autoUpdate = true; r.setRenderTarget(null); r.render(scene, cam); return; }
    groesse(r, w, h); zt += dt * .004; const U = scene.userData, sky = U.sky ? 1 : 0; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = !U.schattenAlle || scene !== szS || (++szN % U.schattenAlle) === 0; szS = scene; r.setRenderTarget(rt); r.render(scene, cam);
    const fein2 = tier > 1; if (fein2) {
      weg.length = gel.length = 0; scene.traverseVisible(o => { if (o.isSkinnedMesh && !o.userData.keinAO) gel.push(o); else if ((o.isMesh && (o.material.transparent || o.material.isMeshBasicMaterial || o.userData.keinAO)) || o.isPoints || o.isSprite) weg.push(o); }); for (const o of weg) o.layers.disable(0); for (const o of gel) o.layers.set(1);
      scene.overrideMaterial = tief; r.setRenderTarget(rd); r.render(scene, cam);
      if (gel.length) { const ac = r.autoClear; r.autoClear = false; scene.overrideMaterial = tiefG; cam.layers.set(1); r.render(scene, cam); cam.layers.set(0); r.autoClear = ac; } // Figuren mit Gelenken: Tiefe in ihrer echten Haltung
      scene.overrideMaterial = null; for (const o of weg) o.layers.enable(0); for (const o of gel) o.layers.set(0);
      const a = ao.uniforms; a.tD.value = rd.depthTexture; a.p.value = cam.projectionMatrix; a.pi.value = cam.projectionMatrixInverse; a.px.value.set(1 / rd.width, 1 / rd.height); a.R.value = U.ao || .75; pass(r, ao, ra);
      const b = aob.uniforms; b.tA.value = ra.texture; b.tD.value = rd.depthTexture; b.px.value.set(1 / rd.width, 1 / rd.height); b.n.value = cam.near; b.f.value = cam.far; pass(r, aob, rb);
    }
    for (const m of [klein, bild]) { m.uniforms.s0.value.set(HIM[0]); m.uniforms.s1.value.set(HIM[1]); m.uniforms.sky.value = sky; m.uniforms.zt.value = zt; }
    klein.uniforms.tC.value = rt.texture; klein.uniforms.px.value.set(1 / w, 1 / h); pass(r, klein, r4);
    for (const k of [1, 1.9]) { weich.uniforms.tC.value = r4.texture; weich.uniforms.d.value.set(k / r4.width, 0); pass(r, weich, r5); weich.uniforms.tC.value = r5.texture; weich.uniforms.d.value.set(0, k / r4.height); pass(r, weich, r4); }
    const b = bild.uniforms; b.tC.value = rt.texture; b.tA.value = rb.texture; b.tB.value = r4.texture; b.tD.value = rd.depthTexture; b.n.value = cam.near; b.f.value = cam.far; b.kao.value = fein2 ? .92 : 0; b.aoT.value.set(...(U.aoTon || [.24, .2, .36])); /* Farbe der Kontaktschatten, sonst leicht lila */ const D = fein2 && U.dof || [0, 0]; b.d0.value = D[0]; b.d1.value = D[1]; pass(r, bild, null);
  }
  // ---------- Wiese mit Halmen, die sich im Wind wiegen ----------
  const halmG = (() => { const g = new T.BufferGeometry(), P = [-.03, 0, 0, .03, 0, 0, -.022, .5, .04, .022, .5, .04, 0, 1, .15]; g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array([0, 1, .3, 0, 1, .3, 0, 1, .3, 0, 1, .3, 0, 1, .3]), 3)); g.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4]); return g; })();
  const wind = { value: 0 }, halmM = new T.MeshStandardMaterial({ roughness: .9, side: T.DoubleSide, envMapIntensity: .5 });
  halmM.onBeforeCompile = s => { s.uniforms.wi = wind; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float wi;varying float hY;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{hY=position.y;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);float k=position.y*position.y;transformed.x+=(sin(wi*1.7+o.x*.7+o.z*.4)+.5*sin(wi*3.9+o.x*2.1))*.13*k;}'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float hY;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=mix(vec3(.62,.68,.55),vec3(1.45,1.36,.9),hY);').replace('#include <normal_fragment_begin>', 'float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;'); s.vertexShader = s.vertexShader.replace('#include <defaultnormal_vertex>', 'vec3 transformedNormal=normalize((viewMatrix*vec4(0.,1.,.25,0.)).xyz);'); };
  function wiese(frei, col, n, [x0, x1, z0, z1]) {
    const L = [], d = new T.Object3D(), c = new T.Color(); let s0 = 11; const R = () => (s0 = s0 * 16807 % 2147483647) / 2147483647; for (let i = 0; i < n * 2 && L.length < n; i++) { const x = x0 + R() * (x1 - x0), z = z0 + R() * (z1 - z0); if (frei(x, z)) L.push([x, z]); }
    const m = new T.InstancedMesh(halmG, halmM, Math.max(1, L.length)); m.frustumCulled = false; m.receiveShadow = true; m.userData.keinAO = 1; L.forEach(([x, z], i) => { const k = .13 + R() * .2 + (R() < .06 ? .14 : 0); d.position.set(x, 0, z); d.rotation.set(0, (R() - .5) * 2.4 + (R() < .5 ? Math.PI : 0), (R() - .5) * .5); d.scale.set(.9 + R() * .9, k, k); d.updateMatrix(); m.setMatrixAt(i, d.matrix); c.copy(col).offsetHSL((R() - .5) * .04, 0, (R() - .5) * .05); m.setColorAt(i, c); }); if (!L.length) m.visible = false; return m;
  }
  // Wo steht was? Einmal von oben fotografieren, damit kein Halm durchs Pflaster wächst
  const hoehM = new T.ShaderMaterial({ vertexShader: 'varying float y;void main(){vec4 w=modelMatrix*vec4(position,1.);y=w.y;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'varying float y;void main(){gl_FragColor=vec4(y>.015?1.:0.,0.,0.,1.);}', side: T.DoubleSide, toneMapped: false });
  function karteVon(r, obj, [x0, x1, z0, z1]) {
    const N = 256, t = new T.WebGLRenderTarget(N, N), s = new T.Scene(), c = new T.OrthographicCamera(x0, x1, -z0, -z1, .1, 90), alt = obj.parent; c.position.set(0, 60, 0); c.rotation.x = -Math.PI / 2; c.updateMatrixWorld(); s.add(obj); s.overrideMaterial = hoehM; const au = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setRenderTarget(t); r.clear(); r.render(s, c); const P = new Uint8Array(N * N * 4); r.readRenderTargetPixels(t, 0, 0, N, N, P); r.setRenderTarget(null); r.shadowMap.autoUpdate = au; t.dispose(); s.remove(obj); if (alt) alt.add(obj);
    return (x, z) => { const i = Math.floor((x - x0) / (x1 - x0) * N), j = Math.floor((z1 - z) / (z1 - z0) * N); for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = i + a, w = j + b; if (q >= 0 && w >= 0 && q < N && w < N && P[(w * N + q) * 4] > 100) return false; } return true; };
  }
  // ---------- Funken, Staub und Wellen ----------
  function fx(scene) {
    const N = 260, P = new Float32Array(N * 3), C = new Float32Array(N * 4), Z = new Float32Array(N), L = [], g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('fa', new T.BufferAttribute(C, 4)); g.setAttribute('gr', new T.BufferAttribute(Z, 1));
    const mk = add => new T.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, blending: add ? T.AdditiveBlending : T.NormalBlending, uniforms: { h: { value: 800 } }, vertexShader: 'attribute vec4 fa;attribute float gr;uniform float h;varying vec4 c;void main(){c=fa;vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=max(0.,gr)*h*projectionMatrix[1][1]/-v.z*.5;}', fragmentShader: add ? 'varying vec4 c;void main(){vec2 p=gl_PointCoord-.5;float d=length(p),k=exp(-d*d*38.)+.5*exp(-d*9.)*max(0.,1.-d*2.);if(c.a<.01||d>.5)discard;gl_FragColor=vec4(c.rgb*(.6+k),k*c.a);}' : 'varying vec4 c;void main(){float d=length(gl_PointCoord-.5);if(c.a<.01)discard;gl_FragColor=vec4(c.rgb,smoothstep(.5,.05,d)*c.a);}' });
    const M1 = mk(true), M2 = mk(false), pt = new T.Points(g, M1), g2 = g.clone(), p2 = new T.Points(g2, M2); for (const x of [pt, p2]) { x.frustumCulled = false; x.renderOrder = 20; scene.add(x); } for (let i = 0; i < N * 2; i++) L.push({ a: 0 }); let n = 0, m = 0;
    const ringe = [...Array(6)].map(() => { const r = new T.Mesh(new T.RingGeometry(.82, 1, 48), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, depthTest: false, side: T.DoubleSide, toneMapped: false })); r.visible = false; r.renderOrder = 19; scene.add(r); r.userData.a = 0; return r; }); let rn = 0; const ro = a => (Math.random() - .5) * a, cc = new T.Color();
    return {
      funken(v, k, farbe = '#ffe9a8', f = 1, nah = 0) { /* nah: kleine Funken, die nach hinten fliegen, damit im Videoanruf keiner groß vor der Kamera hängt */ for (let i = 0; i < k; i++) { cc.set(Array.isArray(farbe) ? farbe[i % farbe.length] : farbe); Object.assign(L[n], { p: v.clone(), v: new T.Vector3(ro(7) * f, 1.5 + Math.random() * 4.2 * f, nah ? -.3 - Math.random() : ro(5) * f + 1), a: 1, d: 1.1 + Math.random() * 1.4, z: (.13 + Math.random() * .2) * (nah ? .42 : 1), g: 7, r: cc.r, gg: cc.g, b: cc.b, q: 1 }); n = (n + 1) % N; } },
      staub(v, k, farbe = '#e9dcc4', f = 1) { for (let i = 0; i < k; i++) { cc.set(farbe); Object.assign(L[N + m], { p: v.clone().add(new T.Vector3(ro(.4), ro(.2), .1)), v: new T.Vector3(ro(2.4) * f, .4 + Math.random() * .9, ro(1.6) * f + .5), a: .6, d: .7, z: .3 + Math.random() * .4, g: -.3, r: cc.r, gg: cc.g, b: cc.b, w: 1.1, q: 0 }); m = (m + 1) % N; } },
      welle(v, quat, farbe = '#ffffff', gr = 1.3) { const r = ringe[rn]; rn = (rn + 1) % 6; r.position.copy(v); if (quat) r.quaternion.copy(quat); r.material.color.set(farbe); Object.assign(r.userData, { a: 1, gr }); r.visible = true; },
      blitz(v, farbe = '#fff4d0', gr = 2.4) { cc.set(farbe); Object.assign(L[n], { p: v.clone(), v: new T.Vector3(), a: 1, d: 4.5, z: gr, g: 0, r: cc.r, gg: cc.g, b: cc.b, q: 1 }); n = (n + 1) % N; },
      step(dt, H) { M1.uniforms.h.value = M2.uniforms.h.value = H; const P2 = g2.attributes.position.array, C2 = g2.attributes.fa.array, Z2 = g2.attributes.gr.array; for (let i = 0; i < N * 2; i++) { const x = L[i], o = i % N, h1 = i < N, pp = h1 ? P : P2, ca = h1 ? C : C2, za = h1 ? Z : Z2; /* ohne neue Arrays pro Funke und Bild */ if (x.a > 0) { x.a -= dt * x.d * (x.q ? 1 : .6); x.v.y -= x.g * dt; if (!x.q) x.v.multiplyScalar(1 - Math.min(1, dt * 2.2)); x.p.addScaledVector(x.v, dt); pp[o * 3] = x.p.x; pp[o * 3 + 1] = x.p.y; pp[o * 3 + 2] = x.p.z; ca[o * 4] = x.r; ca[o * 4 + 1] = x.gg; ca[o * 4 + 2] = x.b; ca[o * 4 + 3] = Math.max(0, x.a); za[o] = x.w ? x.z * (1 + (.6 - x.a) * 2) : x.z * Math.max(0, Math.min(1, x.a * 1.6)); } else { za[o] = 0; ca[o * 4 + 3] = 0; } } g.attributes.position.needsUpdate = g.attributes.fa.needsUpdate = g.attributes.gr.needsUpdate = g2.attributes.position.needsUpdate = g2.attributes.fa.needsUpdate = g2.attributes.gr.needsUpdate = true;
        for (const r of ringe) if (r.userData.a > 0) { r.userData.a -= dt * 2.4; const k = 1 - Math.max(0, r.userData.a); r.scale.setScalar(.2 + r.userData.gr * (1 - Math.pow(1 - k, 3))); r.material.opacity = Math.max(0, r.userData.a) * .85; r.visible = r.userData.a > 0; } },
    };
  }
  return { FEIN, fein, fx, male, wiese, karteVon, wind, set him(v) { HIM = v; }, get tier() { return tier; }, set tier(v) { tier = v; } };
})();
