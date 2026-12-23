/* 3D background: a walk through an AI data centre that ends in orbit.
   One station per page section. The camera moves with the scroll bar.
   Build: npx esbuild scene.src.js --bundle --minify --format=esm --outfile=scene.js */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Group, Mesh, Points, InstancedMesh, InstancedBufferAttribute, BufferGeometry, BufferAttribute,
  PlaneGeometry, BoxGeometry, CylinderGeometry, SphereGeometry, TorusGeometry, TubeGeometry, CircleGeometry, RingGeometry, CatmullRomCurve3, Vector2, Vector3, Object3D, Quaternion,
  ShaderMaterial, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, DirectionalLight, AdditiveBlending, DoubleSide, Matrix4,
  ACESFilmicToneMapping, PCFShadowMap, PMREMGenerator, EquirectangularReflectionMapping, TextureLoader, SRGBColorSpace, HalfFloatType, WebGLRenderTarget, DataTexture
} from "three";
import { EXRLoader } from "three/addons/loaders/EXRLoader.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { Reflector } from "three/addons/objects/Reflector.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { pcb, die, etched, rackFront, mesh, brushed, rnd } from "./textures.src.js";

const GAP = 46, FLOOR = -4.6, IDS = ["top", "work", "experience", "stack", "journey", "contact"], HALL_END = -GAP * 4.45;
/* haze colour, light colour: the data hall changes its lighting for each section */
const LOOK = [["#1a1238", "#a98bff"], ["#06232b", "#4fe0d8"], ["#2a0f26", "#ff7fb0"], ["#08261c", "#7df0a8"], ["#160d06", "#ffb866"], ["#02030a", "#7fb4ff"]].map(a => a.map(c => new Color(c)));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), smooth = x => x * x * (3 - 2 * x), mix = (a, b, f) => a + (b - a) * f;

export async function start({ canvas, scrim, animate, base = "./" }) {
  const small = innerWidth < 760 || Math.min(innerWidth, innerHeight) < 560;
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", stencil: false });
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.type = PCFShadowMap;
  const url = f => new URL(f, base).href, big = renderer.capabilities.maxTextureSize >= 4096 && !small;
  const img = f => new TextureLoader().loadAsync(url(f)).then(t => { t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; });
  const [hdr] = await Promise.all([new EXRLoader().loadAsync(url("studio.exr")), document.fonts?.load("800 40px Archivo").catch(() => 0), document.fonts?.load("500 20px 'JetBrains Mono'").catch(() => 0)]);
  hdr.mapping = EquirectangularReflectionMapping;
  const pm = new PMREMGenerator(renderer), scene = new Scene();
  scene.environment = pm.fromEquirectangular(hdr).texture; scene.environmentIntensity = .42; hdr.dispose(); pm.dispose();

  const Q = { bloom: !small, reflect: !small, shadow: !small, ratio: Math.min(devicePixelRatio || 1, small ? 1.75 : 1.5) };
  const camera = new PerspectiveCamera(50, 1, .1, 260);
  const haze = LOOK[0][0].clone(), accent = LOOK[0][1].clone();
  scene.fog = new Fog(0, 16, 98); scene.fog.color = haze;
  const U = { time: { value: 0 }, accent: { value: accent }, haze: { value: haze }, near: { value: 16 }, far: { value: 98 }, space: { value: 0 }, aspect: { value: 1 } };
  const END = "\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n";

  /* ---------- background: haze indoors, stars outside ---------- */
  const sky = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    uniforms: { ...U, inv: { value: new Matrix4() } }, depthTest: false, depthWrite: false,
    vertexShader: "varying vec3 dir;varying vec2 p;uniform mat4 inv;void main(){p=position.xy;vec4 a=inv*vec4(position.xy,1.,1.);dir=a.xyz/a.w-cameraPosition;gl_Position=vec4(position.xy,1.,1.);}",
    fragmentShader: `varying vec3 dir;varying vec2 p;uniform vec3 haze,accent;uniform float space,time;
      float h(vec3 v){return fract(sin(dot(v,vec3(12.98,78.23,37.72)))*43758.54);}
      float n(vec3 v){vec3 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
      void main(){vec3 d=normalize(dir);vec3 c=haze;
        if(space>0.){vec3 s=vec3(.0015,.002,.006);float band=exp(-pow(dot(d,normalize(vec3(.35,.9,.25)))*3.2,2.));float neb=n(d*5.)*.6+n(d*13.)*.4;s+=band*neb*neb*vec3(.05,.055,.1);
          for(int k=0;k<2;k++){float sc=k==0?150.:320.;vec3 g=d*sc,i=floor(g);float r=h(i);if(r>(k==0?.9965:.994)-band*.004){vec3 q=fract(g)-.5;float tw=.75+.25*sin(time*2.+r*900.);s+=smoothstep(.45,.0,length(q))*(k==0?1.7:.6)*tw*mix(vec3(1.,.82,.66),vec3(.7,.84,1.),h(i+3.));}}
          c=mix(c,s,space);}
        gl_FragColor=vec4(c,1.);${END}
        gl_FragColor.rgb+=(h(vec3(gl_FragCoord.xy,1.))-.5)/220.;}`
  }));
  sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);

  /* ---------- lights ---------- */
  const key = new DirectionalLight("#fff4e6", 1.5); key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0006; key.shadow.normalBias = .03;
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 44 }); scene.add(key, key.target);
  const rim = new DirectionalLight(accent, 2); scene.add(rim, rim.target);

  /* ---------- materials ---------- */
  const scratch = brushed(), hex = mesh();
  const std = (color, metalness, roughness, extra) => new MeshStandardMaterial({ color, metalness, roughness, ...extra });
  const M = {
    nickel: std("#b9bdc6", 1, .55, { roughnessMap: scratch }), steel: std("#868b96", 1, .62, { roughnessMap: scratch }), alu: std("#c3c8d0", 1, .58, { roughnessMap: scratch }),
    copper: std("#e08a57", 1, .42, { roughnessMap: scratch }), gold: std("#eab54e", 1, .27), black: std("#0b0c10", .15, .46), powder: std("#16181e", .5, .55), epoxy: std("#101116", 0, .38),
    cap: std("#a07a54", .1, .5), tin: std("#dfe2e6", 1, .32), rubber: std("#0a0a0c", 0, .8), blade: std("#1b1d23", .1, .42)
  };
  const lidMat = std("#c4c8d0", .72, .78, { roughnessMap: scratch });
  const green = pcb("#0b2a22", "#15463a"), night = pcb("#0c1020", "#1b2742");
  const boardMat = (t, rep = 1) => { const o = {}; for (const k in t) { o[k] = t[k]; } return new MeshStandardMaterial({ ...o, metalness: 1, roughness: 1, normalScale: new Vector2(.7, .7) }); };
  const greenMat = boardMat(green), nightMat = boardMat(night), dieTex = die();
  const dieMat = new MeshPhysicalMaterial({ map: dieTex, metalness: .92, roughness: .16, iridescence: 1, iridescenceIOR: 1.9, iridescenceThicknessMinimum: 260, iridescenceThicknessMaximum: 420, clearcoat: 1, clearcoatRoughness: .04 });
  const O = new Object3D();
  const inst = (geo, mat, list) => { const m = new InstancedMesh(geo, mat, list.length); list.forEach((p, i) => { O.position.set(p[0], p[1], p[2]); O.rotation.set(p[3] || 0, p[4] || 0, p[5] || 0); O.scale.set(p[6] || 1, p[7] || 1, p[8] || 1); O.updateMatrix(); m.setMatrixAt(i, O.matrix); }); O.rotation.set(0, 0, 0); O.scale.set(1, 1, 1); return m; };
  const box = (w, h, d, mat, x = 0, y = 0, z = 0, r = .04) => { const m = new Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), mat); m.position.set(x, y, z); return m; };
  const flat = (w, d, mat, x, y, z) => { const m = new Mesh(new PlaneGeometry(w, d), mat); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); return m; };
  const label = (lines, w, d, y, opt, x = 0, z = 0) => { const m = flat(w, d, new MeshStandardMaterial({ map: etched(lines, opt), transparent: true, roughness: .75, metalness: .2, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), x, y, z); m.userData.noShadow = true; return m; };
  /* small parts soldered along the edges of a board */
  const caps = (w, d, y, inner, n) => { const a = [], b = []; for (let i = 0; i < n; i++) { let x, z, t = 0; do { x = (rnd() - .5) * (w - .16); z = (rnd() - .5) * (d - .16); } while (Math.abs(x) < inner[0] / 2 + .07 && Math.abs(z) < inner[1] / 2 + .07 && ++t < 40); const r = rnd() < .5 ? 0 : Math.PI / 2, dx = r ? 0 : .042, dz = r ? .042 : 0; a.push([x, y, z, 0, r]); b.push([x - dx, y, z - dz, 0, r], [x + dx, y, z + dz, 0, r]); } const g = new Group(); g.add(inst(new BoxGeometry(.07, .05, .055), M.cap, a), inst(new BoxGeometry(.026, .054, .06), M.tin, b)); return g; };
  const board = (w, h, d, mat) => { const g = new Group(); g.add(box(w, h, d, M.epoxy, 0, 0, 0, .03), flat(w - .02, d - .02, mat, 0, h / 2 + .002, 0)); const u = flat(w - .02, d - .02, mat, 0, -h / 2 - .002, 0); u.rotation.x = Math.PI / 2; g.add(u); return g; };

  /* a cooling fan: hub, curved blades, frame. Returns the part that spins. */
  const bladeGeo = (() => { const p = [], ix = [], N = 7; for (let i = 0; i <= N; i++) { const f = i / N, r = mix(.24, .93, f), sw = f * .62, wd = mix(.5, .72, f), tw = mix(.17, .1, f); for (const s of [-1, 1]) { const a = sw + s * wd / 2; p.push(Math.cos(a) * r, Math.sin(a) * r, s * tw); } } for (let i = 0; i < N; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setIndex(ix); g.computeVertexNormals(); return g; })();
  const bladeMat = M.blade.clone(); bladeMat.side = DoubleSide;
  const fan = (r, frame = true) => {
    const g = new Group(), rot = new Group(); rot.add(inst(bladeGeo, bladeMat, Array.from({ length: 9 }, (_, k) => [0, 0, 0, 0, 0, k / 9 * Math.PI * 2])));
    const hub = new Mesh(new CylinderGeometry(.27, .3, .3, 32), M.black); hub.rotation.x = Math.PI / 2; const cap = new Mesh(new CircleGeometry(.2, 32), M.nickel); cap.position.z = .152; rot.add(hub, cap); g.add(rot);
    if (frame) { const ring = new Mesh(new TorusGeometry(1, .06, 12, 48), M.steel), back = new Mesh(new CircleGeometry(1, 40), M.rubber); back.position.z = -.25; g.add(ring, back); }
    g.scale.setScalar(r); g.userData.rot = rot; return g;
  };

  /* ---------- the hall: racks, ceiling lights, cable trays, polished floor ---------- */
  const hall = new Group(); scene.add(hall);
  {
    const f = rackFront(), W = 4.3, H = 12.9, X = small ? 11 : 16, list = [], n = Math.floor((26 - HALL_END) / W);
    for (let i = 0; i < n; i++) { const z = 24 - i * W; list.push([-X, FLOOR + H / 2, z, 0, Math.PI / 2], [X, FLOOR + H / 2, z, 0, -Math.PI / 2]); }
    const front = new ShaderMaterial({ uniforms: { ...U, map: { value: f.map }, nm: { value: f.normalMap }, em: { value: f.emissiveMap } },
      vertexShader: "varying vec2 vR;varying float vI,z,sd;varying vec3 w;void main(){vI=float(gl_InstanceID);vR=uv;vec4 q=instanceMatrix*vec4(position,1.);w=q.xyz;sd=q.x<0.?1.:-1.;vec4 m=viewMatrix*q;z=-m.z;gl_Position=projectionMatrix*m;}",
      fragmentShader: `varying vec2 vR;varying float vI,z,sd;varying vec3 w;uniform sampler2D map,nm,em;uniform float time,near,far;uniform vec3 accent,haze;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
        void main(){vec3 c=texture2D(map,vR).rgb,t=texture2D(nm,vR).rgb*2.-1.,e=texture2D(em,vR).rgb;
          vec3 N=normalize(vec3(sd*t.z,t.y,-sd*t.x)),V=normalize(cameraPosition-w);
          /* ceiling light row and the glow of the aisle */
          vec3 L=normalize(vec3(sd*9.4,10.9-w.y,(floor(w.z/9.)*9.+4.5-w.z)*.35)),Hh=normalize(L+V);float fall=26./(26.+dot(vec2(9.4,10.9-w.y),vec2(9.4,10.9-w.y))*.5);
          float d=max(dot(N,L),0.),sp=pow(max(dot(N,Hh),0.),26.);vec3 lamp=mix(vec3(1.),accent,.45);
          vec3 o=c*lamp*(d*9.*fall+2.4)+lamp*sp*1.1*fall*(.1+c*5.)+mix(accent,vec3(1.),.35)*(.012+.06*pow(1.-max(dot(N,V),0.),2.))*(.4+fall)*(.35+c*22.);
          float r=hh(floor(vR*vec2(64.,190.))+vI*7.3),bl=step(.32,fract(r*7.+floor(time*(1.5+r*7.))*.37)),bar=step(.8,min(e.r,min(e.g,e.b)));
          o+=2.2*mix(e*mix(.12,1.,bl),e*accent*(.55+.45*sin(time*1.4-vI*.6)),bar);
          gl_FragColor=vec4(mix(o,haze,smoothstep(near,far,z)),1.);${END}}` });
    const fr = inst(new PlaneGeometry(W - .16, H), front, list.map(p => [p[0] + (p[0] < 0 ? .02 : -.02), p[1], p[2], 0, p[4]]));
    const shell = inst(new BoxGeometry(W - .05, H + .12, .5), new MeshBasicMaterial({ color: "#0b0c11" }), list.map(p => [p[0] + (p[0] < 0 ? -.27 : .27), p[1], p[2], 0, p[4]]));
    fr.frustumCulled = shell.frustumCulled = false; hall.add(fr, shell);
    /* light panels */
    const lights = [], frames = []; for (let z = 18; z > HALL_END + 4; z -= 9) for (const x of small ? [-4.5, 4.5] : [-6.6, 6.6]) { lights.push([x, 10.9, z]); frames.push([x, 11.05, z]); }
    const tube = new ShaderMaterial({ uniforms: U, vertexShader: "varying float z;void main(){vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);z=-m.z;gl_Position=projectionMatrix*m;}", fragmentShader: `varying float z;uniform vec3 accent,haze;uniform float near,far;void main(){vec3 c=mix(vec3(1.),accent,.45)*3.2;gl_FragColor=vec4(mix(c,haze,smoothstep(near,far*1.15,z)*.92),1.);${END}}` });
    const L = inst(new BoxGeometry(.5, .06, 6.4), tube, lights), F = inst(new BoxGeometry(.9, .22, 6.8), M.powder, frames); L.frustumCulled = F.frustumCulled = false; hall.add(L, F);
    const len = 26 - HALL_END, mid = (26 + HALL_END) / 2, ceil = new Mesh(new PlaneGeometry(X * 2 + 2, len), new MeshBasicMaterial({ color: "#07080c" })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 12.4, mid); hall.add(ceil);
    const rungs = []; for (let z = 22; z > HALL_END; z -= 1.3) for (const x of [-X + 3.4, X - 3.4]) rungs.push([x, 8.9, z]); const rg = inst(new BoxGeometry(2, .07, .1), M.steel, rungs); rg.frustumCulled = false; hall.add(rg);
    const rails = [], cab = []; for (const x of [-X + 3.4, X - 3.4]) { rails.push([x - 1, 8.98, mid], [x + 1, 8.98, mid]); for (let k = 0; k < 7; k++) cab.push([x - .75 + k * .25, 9.05 + (k % 2) * .05, mid, Math.PI / 2]); }
    const rl = inst(new BoxGeometry(.07, .26, len), M.steel, rails), cb = inst(new CylinderGeometry(.1, .1, len, 8), std("#20242e", .1, .5), cab); rl.frustumCulled = cb.frustumCulled = false; hall.add(rl, cb);
    /* floor with a real mirror image, blurred with distance like polished epoxy */
    const shader = {
      name: "Floor", uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, ...{ time: { value: 0 }, accent: { value: null }, haze: { value: null }, near: { value: 0 }, far: { value: 0 }, amount: { value: 1 } } },
      vertexShader: "uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 w;varying float z;void main(){vUv=textureMatrix*vec4(position,1.);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 m=viewMatrix*q;z=-m.z;gl_Position=projectionMatrix*m;}",
      fragmentShader: `uniform sampler2D tDiffuse;uniform vec3 accent,haze;uniform float near,far,amount;varying vec4 vUv;varying vec3 w;varying float z;
        float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
        void main(){vec2 uv=vUv.xy/vUv.w;vec2 t=w.xz/3.2,g=abs(fract(t)-.5),fw=fwidth(t);float seam=max(smoothstep(.5-.008-fw.x,.5,g.x),smoothstep(.5-.008-fw.y,.5,g.y))*exp(-z*.022);
          float wear=n(w.xz*2.1);vec3 v=normalize(cameraPosition-w);float fr=.1+.9*pow(1.-max(v.y,0.),4.);
          vec3 r=vec3(0.);if(amount>0.){float b=.0026;for(int i=0;i<5;i++){float a=(float(i)-2.)*1.9;r+=min(texture2D(tDiffuse,uv+vec2(b*.45*sin(a*2.4),b*a)).rgb,vec3(3.))/5.;}}
          else r=mix(haze,accent,.25)*(.25+1.6*exp(-pow(abs(abs(w.x)-6.6)*.55,2.)));
          vec3 c=mix(vec3(.013,.014,.019),haze,.22)*(.75+.4*wear)*(1.+.35*(h(floor(t))-.5));c+=r*fr*(.95-.35*wear)*.8;c*=1.-seam*.75;
          gl_FragColor=vec4(mix(c,haze,smoothstep(near,far,z)),1.);${END}}`
    };
    const plane = new PlaneGeometry(X * 2, len), floor = new Reflector(plane, { textureWidth: 768, textureHeight: 400, clipBias: .003, shader, multisample: 0 });
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, FLOOR, mid); Object.assign(floor.material.uniforms, { time: U.time, accent: U.accent, haze: U.haze, near: U.near, far: U.far }); hall.add(floor);
    const orig = floor.onBeforeRender; floor.onBeforeRender = (...a) => { if (Q.reflect && !second) { const m = sky.material.uniforms.inv.value.clone(); orig.apply(floor, a); sky.material.uniforms.inv.value.copy(m); } }; hall.userData.floor = floor;
  }

  /* ---------- data moving through fibre set into the floor ---------- */
  const pulse = (len, speed, power, base = .1) => new ShaderMaterial({
    uniforms: { ...U, len: { value: len }, speed: { value: speed }, power: { value: power }, base: { value: base } }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: "attribute float d;attribute float o;varying float v,s,z;void main(){v=d;s=o;vec4 m=modelViewMatrix*vec4(position,1.);z=-m.z;gl_Position=projectionMatrix*m;}",
    fragmentShader: `varying float v,s,z;uniform float time,len,speed,power,base,near,far;uniform vec3 accent;void main(){float f=fract(v/len+s-time*speed*(.6+s*.8));float p=pow(1.-f,26.)+.35*pow(1.-f,7.);
      float a=(1.-smoothstep(near,far,z))*smoothstep(.5,4.,z);gl_FragColor=vec4((accent*(base+power*p)+vec3(power*.6*pow(1.-f,50.)))*a,1.);${END}}`
  });
  const strip = (pos, d, o, idx) => { const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute("d", new BufferAttribute(new Float32Array(d), 1)); g.setAttribute("o", new BufferAttribute(new Float32Array(o), 1)); g.setIndex(idx); return g; };
  const wire = (pts, r, seg, len, mat, o = rnd()) => { const curve = new CatmullRomCurve3(pts), g = new TubeGeometry(curve, seg, r, 6), n = g.attributes.uv.count, L = curve.getLength(), d = new Float32Array(n); for (let i = 0; i < n; i++) d[i] = g.attributes.uv.getX(i) * L; g.setAttribute("d", new BufferAttribute(d, 1)); g.setAttribute("o", new BufferAttribute(new Float32Array(n).fill(o), 1)); return new Mesh(g, mat); };
  {
    const pos = [], dist = [], off = [], idx = [];
    const quad = (x1, z1, x2, z2, w, d1, d2, o) => { const L = Math.hypot(x2 - x1, z2 - z1), nx = -(z2 - z1) / L * w, nz = (x2 - x1) / L * w, b = pos.length / 3; pos.push(x1 + nx, 0, z1 + nz, x1 - nx, 0, z1 - nz, x2 + nx, 0, z2 + nz, x2 - nx, 0, z2 - nz); dist.push(d1, d1, d2, d2); off.push(o, o, o, o); idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); };
    const lanes = small ? 14 : 26, lim = small ? 8 : 12;
    for (let i = 0; i < lanes; i++) { let x = (i / (lanes - 1) - .5) * 2 * lim, z = 24, d = 0; const o = rnd(), w = rnd() < .25 ? .055 : .026;
      while (z > HALL_END + 8) { const run = 7 + rnd() * 20; quad(x, z, x, z - run, w, d, d + run, o); z -= run; d += run; let s = (rnd() < .5 ? -1 : 1) * (1 + Math.floor(rnd() * 2)) * .92; if (Math.abs(x + s) > lim) s = -s; const l = Math.abs(s); quad(x, z, x + s, z - l, w, d, d + l * 1.41, o); x += s; z -= l; d += l * 1.41; } }
    const m = new Mesh(strip(pos, dist, off, idx), pulse(30, .2, 2.6, .07)); m.position.y = FLOOR + .015; m.frustumCulled = false; hall.add(m);
  }
  const dustN = small ? 140 : 340; { const a = new Float32Array(dustN * 3); for (let i = 0; i < dustN; i++) a.set([(rnd() - .5) * 24, rnd() * 14 - 4, 20 + rnd() * (HALL_END - 20)], i * 3); const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(a, 3));
    const m = new Points(g, new ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: AdditiveBlending, vertexShader: "uniform float time;varying float a;void main(){vec3 p=position;p.y+=sin(time*.25+p.x*3.)*.6;p.x+=cos(time*.2+p.z)*.5;vec4 m=modelViewMatrix*vec4(p,1.);float z=-m.z;a=smoothstep(1.,5.,z)*(1.-smoothstep(16.,42.,z));gl_PointSize=clamp(34./z,1.,4.);gl_Position=projectionMatrix*m;}", fragmentShader: `uniform vec3 accent;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(accent,vec3(1.),.6)*a*.35*smoothstep(.5,.0,r),1.);${END}}` })); m.frustumCulled = false; hall.add(m); }

  /* ---------- stations ---------- */
  const side = small ? .3 : 6.2, st = i => new Vector3(i === 0 ? (small ? 0 : -1.9) : side, 0, -GAP * i), tick = [];
  const groups = IDS.map((_, i) => { const hold = new Group(), g = new Group(); hold.position.copy(st(i)); if (small && i) hold.scale.setScalar(i === 5 ? .72 : .6); if (!small && i === 5) { hold.scale.setScalar(.9); } hold.add(g); scene.add(hold); return g; });
  const restY = i => small ? (i === 0 ? -1 : i === 5 ? -2.6 : -2.1) : (i === 5 ? 1.3 : 0);

  /* chip package: substrate, gold contacts, capacitors, and a lid or bare silicon */
  const balls = (n, step, y, r) => { const l = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) l.push([(i - (n - 1) / 2) * step, y, (j - (n - 1) / 2) * step]); return inst(new SphereGeometry(r, 8, 6), M.tin, l); };
  const chip = (lines, bare) => {
    const g = board(2.6, .13, 2.6, bare ? greenMat : nightMat); g.add(balls(small ? 9 : 13, small ? .26 : .19, -.1, .062));
    if (bare) { g.add(box(1.16, .1, 1.3, M.epoxy, 0, .11, 0, .02), flat(1.12, 1.26, dieMat, 0, .162, 0)); for (const x of [-.93, .93]) for (const z of [-.48, 0, .48]) g.add(box(.42, .13, .42, M.black, x, .13, z, .02)); g.add(box(2.6, .1, .13, M.nickel, 0, .11, 1.235), box(2.6, .1, .13, M.nickel, 0, .11, -1.235), box(.13, .1, 2.6, M.nickel, 1.235, .11, 0), box(.13, .1, 2.6, M.nickel, -1.235, .11, 0), caps(2.3, 2.3, .09, [1.3, 1.9], 34)); }
    else { g.add(box(2.06, .1, 2.06, lidMat, 0, .11, 0, .04), box(1.76, .2, 1.76, lidMat, 0, .17, 0, .07), label(lines, 1.62, 1.62, .272), caps(2.5, 2.5, .09, [2.08, 2.08], 54)); }
    return g;
  };

  { /* 0 home: AI accelerator module standing in the aisle */
    const G = groups[0], g = board(8.4, .22, 5.6, nightMat), core = chip(["", "", ""], true); core.scale.setScalar(1.45); core.position.y = .3; g.add(core);
    const ind = [], sm = []; for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { ind.push([s * 2.85, .29, -2.2 + i * .62]); sm.push([s * 3.4, .2, -2.2 + i * .62], [s * 3.72, .2, -2.2 + i * .62]); }
    g.add(inst(new RoundedBoxGeometry(.5, .36, .5, 2, .05), std("#3b3e46", .55, .5), ind), inst(new BoxGeometry(.24, .1, .3), M.black, sm), caps(8.2, 5.4, .14, [6.6, 4.4], 90));
    for (const x of [-3.9, 3.9]) for (const z of [-2.5, 2.5]) { const s = new Mesh(new CylinderGeometry(.17, .17, .14, 24), M.nickel); s.position.set(x, .18, z); g.add(s); }
    const hold = new Group(); hold.add(g); G.add(hold);
    tick.push([0, t => { hold.rotation.set(1.02 + Math.sin(t * .35) * .05, 0, -.18 + Math.sin(t * .28) * .06); hold.position.set(0, .2 + Math.sin(t * .5) * .12, small ? -12 : -25); }]);
  }
  { /* 1 projects: one etched processor per project, around a bare AI die */
    const G = groups[1], names = [["LLM|GATEWAY", "routing · failover", "HK-01 2026"], ["RETRIEVAL|LAB", "hybrid search", "HK-02 2026"], ["LEDGER|CREW", "multi-agent", "HK-03 2026"], ["AGENT|GUARD", "runtime security", "HK-04 2026"], ["NYNA|AI", "cited research", "HK-05 2026"], ["CONCALL|PULSE", "earnings calls", "HK-06 2026"]];
    const chips = names.map(n => { const c = chip(n); G.add(c); return c; }), core = chip(["", "", ""], true); core.scale.setScalar(1.12); G.add(core);
    tick.push([1, t => { chips.forEach((c, i) => { const a = i / 6 * Math.PI * 2 + t * .11; c.position.set(Math.cos(a) * 4, Math.sin(a) * 3.05 + .4, Math.sin(a * 2 + 1) * .9); c.rotation.set(1.12 + Math.sin(t * .5 + i * 1.7) * .16, Math.sin(t * .37 + i) * .1, Math.sin(t * .43 + i * 2.1) * .13); }); core.position.set(0, .4, 0); core.rotation.set(1 + Math.sin(t * .4) * .12, 0, t * .12); core.rotation.order = "XZY"; }]);
  }
  { /* 2 experience: a GPU server rack with its door open */
    const G = groups[2], rack = new Group(), W = 4.6, H = 8.6, D = 3.2, fans = [], leds = []; G.add(rack);
    for (const x of [-1, 1]) for (const z of [0, -D]) rack.add(box(.2, H, .2, M.powder, x * (W / 2 + .12), 0, z, .03));
    rack.add(box(W + .44, .18, D + .24, M.powder, 0, H / 2, -D / 2), box(W + .44, .18, D + .24, M.powder, 0, -H / 2, -D / 2), box(.05, H, D, M.powder, W / 2 + .2, 0, -D / 2), box(.05, H, D, M.powder, -W / 2 - .2, 0, -D / 2), box(W, H, .05, M.rubber, 0, 0, -D));
    const holes = []; for (let i = 0; i < 40; i++) for (const x of [-1, 1]) holes.push([x * (W / 2 + .12), -H / 2 + .3 + i * .205, .101]); rack.add(inst(new PlaneGeometry(.07, .09), M.rubber, holes));
    const grill = std("#5d626d", 1, .5, { alphaMap: hex.clone(), alphaTest: .5, roughnessMap: scratch }); grill.alphaMap.repeat.set(9, 3.4);
    const handle = (x, y, h) => { rack.add(box(.09, h, .09, M.nickel, x, y, .28, .04), box(.09, .09, .26, M.nickel, x, y + h / 2, .17, .03), box(.09, .09, .26, M.nickel, x, y - h / 2, .17, .03)); };
    let y = H / 2 - .22;
    const face = h => { y -= h; rack.add(box(W, h - .05, 2.6, M.steel, 0, y + h / 2, -1.26, .03)); return y + h / 2; };
    const ports = []; for (let s = 0; s < 2; s++) { const c = face(.46); for (let i = 0; i < 24; i++) { const x = -1.95 + i * .155; ports.push([x, c, .045]); leds.push([x, c + .13, .062, i % 5 ? 0 : 2]); } }
    rack.add(inst(new BoxGeometry(.115, .13, .03), M.rubber, ports));
    const cm = ["#ff9a3c", "#35d6c8", "#ff9a3c", "#5aa2ff"].map(c => std(c, 0, .42)); for (let i = 0; i < 14; i++) { const a = -1.95 + (i * 1.7 % 24) * .155, y0 = H / 2 - .45 - (i % 2) * .46, sx = i % 2 ? 1 : -1; const g = new TubeGeometry(new CatmullRomCurve3([new Vector3(a, y0, .05), new Vector3(a, y0 - .02, .38), new Vector3(mix(a, sx * 2.2, .6), y0 - .28 - rnd() * .2, .5), new Vector3(sx * 2.38, y0 - .9, .34), new Vector3(sx * (2.42 + (i % 3) * .04), -3.7, .2 + (i % 4) * .035)]), 44, .026, 7); rack.add(new Mesh(g, cm[i % 4])); }
    for (let s = 0; s < 2; s++) { const h = 2.02, c = face(h); rack.add(box(W - .7, h - .3, .1, M.black, 0, c, .02)); for (let i = 0; i < 3; i++) { const f = fan(.62); f.position.set((i - 1) * 1.28, c + .08, .06); rack.add(f); fans.push(f.userData.rot); }
      const gr = new Mesh(new PlaneGeometry(W - .74, h - .36), grill); gr.position.set(0, c, .22); rack.add(gr); rack.add(box(W - .6, .06, .24, M.nickel, 0, c + h / 2 - .15, .14, .02), box(W - .6, .06, .24, M.nickel, 0, c - h / 2 + .13, .14, .02)); handle(-2.12, c, 1.1); handle(2.12, c, 1.1);
      const tag = new Mesh(new PlaneGeometry(1.5, .2), new MeshBasicMaterial({ map: plateText("GPU NODE 0" + (s + 1)), transparent: true, toneMapped: false })); tag.position.set(-1.1, c + h / 2 - .29, .268); rack.add(tag); for (let i = 0; i < 6; i++) leds.push([1.1 + i * .13, c + h / 2 - .15, .275, i < 4 ? 0 : 1]); }
    const sled = [], vent = []; for (let s = 0; s < 3; s++) { const c = face(.92); for (let i = 0; i < 8; i++) { const x = -1.93 + i * .552; sled.push([x, c, .06]); for (let k = 0; k < 5; k++) vent.push([x + .02, c - .2 + k * .1, .151]); leds.push([x - .19, c + .3, .156, 1], [x - .1, c + .3, .156, i % 3 ? 0 : 2]); } }
    rack.add(inst(new RoundedBoxGeometry(.5, .78, .18, 2, .03), M.alu, sled), inst(new PlaneGeometry(.34, .05), M.rubber, vent));
    const LM = inst(new BoxGeometry(.055, .03, .02), new MeshBasicMaterial({ toneMapped: true }), leds), tones = ["#36ff9a", "#4db4ff", "#ffb02e"].map(c => new Color(c)), dim = new Color("#0a1410"), cc = new Color(); LM.instanceMatrix.needsUpdate = true; leds.forEach((_, i) => LM.setColorAt(i, dim)); LM.userData.noShadow = true; rack.add(LM);
    function plateText(s) { const c = document.createElement("canvas"); c.width = 512; c.height = 68; const g = c.getContext("2d"); g.fillStyle = "#f2efe6"; g.font = "700 44px 'JetBrains Mono', monospace"; g.textBaseline = "middle"; g.fillText(s, 8, 36); const t = new dieTex.constructor(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; }
    let beat = -1;
    tick.push([2, t => { fans.forEach((f, i) => { f.rotation.z = -t * (9 + i * .35); }); const b = Math.floor(t * 9); if (b !== beat) { beat = b; for (let i = 0; i < leds.length; i++) { const r = Math.sin(i * 91.7 + b * (1 + i % 5) * 1.3) > -.35; LM.setColorAt(i, r ? cc.copy(tones[leds[i][3]]).multiplyScalar(3.4) : dim); } LM.instanceColor.needsUpdate = true; } rack.rotation.y = -.52 + Math.sin(t * .22) * .13; rack.position.set(0, .1, 0); }]);
  }
  { /* 3 stack: an AI accelerator taken apart layer by layer */
    const G = groups[3], L = [], add = o => { G.add(o); L.push(o); return o; };
    const main = add(board(5.2, .16, 4.2, greenMat)); { const fingers = [], coils = [], mos = []; for (let i = 0; i < 34; i++) if (i !== 11) fingers.push([-2.1 + i * .1, .085, 2.2]); main.add(box(3.6, .12, .32, M.epoxy, -.4, 0, 2.2, .02), inst(new BoxGeometry(.065, .012, .28), M.gold, fingers)); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { coils.push([s * 2.05, .25, -1.7 + i * .54]); mos.push([s * 2.42, .13, -1.7 + i * .54]); } main.add(inst(new RoundedBoxGeometry(.42, .32, .42, 2, .05), std("#4b4f58", .5, .5), coils), inst(new BoxGeometry(.24, .08, .3), M.black, mos), caps(5, 4, .11, [4.9, 3.2], 60)); }
    const sub = add(board(3.1, .12, 3.1, nightMat)); sub.add(balls(small ? 11 : 17, small ? .26 : .17, -.1, .055), caps(3, 3, .085, [2.5, 2.5], 60));
    const inter = add(new Group()); inter.add(box(2.6, .06, 2.6, std("#5a6074", .9, .22), 0, 0, 0, .015));
    const gpu = add(new Group()); gpu.add(box(1.26, .12, 1.86, M.epoxy, 0, 0, 0, .02)); for (const z of [-.47, .47]) gpu.add(flat(1.22, .9, dieMat, 0, .063, z)); { const hbm = []; for (const x of [-.96, .96]) for (const z of [-.66, 0, .66]) for (let k = 0; k < 6; k++) hbm.push([x, -.03 + k * .046, z]); gpu.add(inst(new BoxGeometry(.52, .036, .56), std("#23252d", .75, .28), hbm)); }
    const vc = add(new Group()); vc.add(box(3.3, .16, 3.3, M.copper, 0, 0, 0, .06), box(2.5, .1, 2.5, M.copper, 0, -.1, 0, .04)); for (const x of [-1.1, -.55, 0, .55, 1.1]) { const p = new Mesh(new CylinderGeometry(.11, .11, 4.2, 18), M.copper); p.rotation.x = Math.PI / 2; p.position.set(x, .16, 0); vc.add(p); }
    const sink = add(new Group()); { const fins = []; for (let i = 0; i < 46; i++) fins.push([-2.4 + i * 4.8 / 45, .42, 0]); sink.add(box(5, .12, 4, M.alu, 0, 0, 0, .03), inst(new BoxGeometry(.032, .74, 3.9), M.alu, fins)); }
    const shroud = add(new Group()), spin = []; { for (const [w, d, x, z] of [[5.3, .24, 0, 2.05], [5.3, .24, 0, -2.05], [.24, 4.1, 2.55, 0], [.24, 4.1, -2.55, 0], [.3, 4.1, 0, 0]]) shroud.add(box(w, .5, d, M.powder, x, 0, z, .05)); for (const x of [-1.28, 1.28]) { const f = fan(1.12); f.rotation.x = -Math.PI / 2; f.position.set(x, .06, 0); shroud.add(f); spin.push(f.userData.rot); } const glow = new Mesh(new BoxGeometry(3.2, .05, .02), new MeshBasicMaterial({ color: new Color("#9dffc4").multiplyScalar(2.6) })); glow.position.set(0, .08, 2.18); shroud.add(glow); }
    const y0 = [-1.75, -1.45, -1.28, -1.17, -.93, -.75, .25], y1 = [-3.35, -2.35, -1.62, -1, .02, .95, 2.75];
    tick.push([3, (t, near) => { const s = smooth(clamp(near * 1.5 - .12, 0, 1)); L.forEach((l, i) => { l.position.y = mix(y0[i], y1[i], s) * .92 + .55 + Math.sin(t * .8 + i * .7) * .035 * s; }); G.rotation.set(.34, .55 + Math.sin(t * .2) * .42, 0); spin.forEach((f, i) => { f.rotation.z = t * (i ? 7 : -7); }); }]);
  }
  { /* 4 journey: a neural network of polished spheres with signals running through fibre */
    const G = groups[4], dims = [3, 4, 4, 3, 1], nodes = [], links = [], X = [-3.6, -1.8, 0, 1.8, 3.5], at = dims.map((n, l) => { const a = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) a.push(new Vector3(X[l], (i - (n - 1) / 2) * 1.32, (j - (n - 1) / 2) * 1.32)); return a; });
    at.forEach((a, l) => a.forEach(p => nodes.push([p, l]))); for (let l = 0; l < 4; l++) at[l].forEach(a => at[l + 1].forEach(b => { if (l > 2 || a.distanceTo(b) < 2.75) links.push([a, b, l]); }));
    const metal = new MeshPhysicalMaterial({ color: "#8f939e", metalness: 1, roughness: .13, envMapIntensity: .85 }), ball = inst(new SphereGeometry(.25, small ? 20 : 32, small ? 14 : 22), metal, nodes.map(([p]) => [p.x, p.y, p.z, 0, 0, 0, 1, 1, 1]));
    metal.onBeforeCompile = s => { s.uniforms.time = U.time; s.uniforms.accent = U.accent; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float lay;varying float vL;varying vec3 vO;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvL=lay;vO=position;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vL;varying vec3 vO;uniform float time;uniform vec3 accent;").replace("#include <emissivemap_fragment>", "float fire=exp(-pow(fract(time*.32-floor(vL)*.13-fract(vL)*.05)*6.-1.,2.)*3.);float eq=smoothstep(.034,.02,abs(vO.x));totalEmissiveRadiance+=accent*(eq*(.35+3.2*fire)+fire*.05);"); };
    ball.geometry.setAttribute("lay", new InstancedBufferAttribute(new Float32Array(nodes.map(([, l]) => l + rnd() * .9)), 1)); if (small) nodes.length; G.add(ball);
    const up = new Vector3(0, 1, 0), q = new Quaternion(), rod = new InstancedMesh(new CylinderGeometry(.012, .012, 1, 5, 1, true), new ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: AdditiveBlending, vertexShader: "attribute float lay;varying float y,l;void main(){y=position.y+.5;l=lay;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}", fragmentShader: `varying float y,l;uniform float time;uniform vec3 accent;void main(){float f=fract(time*.32-floor(l)*.13-fract(l)*.05)*6.-1.3-y*.8;float p=exp(-f*f*22.);gl_FragColor=vec4(accent*(.16+3.4*p)+vec3(p*.9),1.);${END}}` }), links.length);
    links.forEach(([a, b], i) => { const v = b.clone().sub(a), len = v.length(); q.setFromUnitVectors(up, v.normalize()); O.position.copy(a).add(b).multiplyScalar(.5); O.quaternion.copy(q); O.scale.set(1, len, 1); O.updateMatrix(); rod.setMatrixAt(i, O.matrix); }); O.quaternion.identity(); O.scale.set(1, 1, 1);
    rod.geometry.setAttribute("lay", new InstancedBufferAttribute(new Float32Array(links.map(l => l[2] + rnd() * .9)), 1)); rod.userData.noShadow = true; G.add(rod);
    tick.push([4, t => { G.rotation.set(.16 + Math.sin(t * .25) * .05, -.62 + Math.sin(t * .17) * .4, 0); G.position.y = .7 + Math.sin(t * .4) * .1; }]);
  }
  { /* 5 contact: Earth from orbit, satellites, and links from Tirupati to the world */
    const G = groups[5], globe = new Group(), R = 3.5, tilt = new Group(); tilt.add(globe); G.add(tilt); tilt.rotation.z = .2;
    const blank = new DataTexture(new Uint8Array([6, 14, 34, 255]), 1, 1); blank.needsUpdate = true; const sun = new Vector3(-.72, .42, .55).normalize(), E = { day: { value: blank }, dark: { value: blank }, sun: { value: sun }, time: U.time };
    const earth = new Mesh(new SphereGeometry(R, 96, 64), new ShaderMaterial({ uniforms: E,
      vertexShader: "varying vec2 vUv;varying vec3 n,w,o;void main(){vUv=uv;o=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",
      fragmentShader: `varying vec2 vUv;varying vec3 n,w,o;uniform sampler2D day,dark;uniform vec3 sun;uniform float time;
        float h(vec3 v){return fract(sin(dot(v,vec3(12.98,78.23,37.72)))*43758.54);}float ns(vec3 v){vec3 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
        float cl(vec3 p){vec3 q=p*1.5+vec3(time*.012,0.,time*.006);q+=.55*vec3(ns(q*1.6),ns(q*1.6+7.),ns(q*1.6+13.));float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(q);q=q*2.17+3.1;a*=.5;}return smoothstep(.5,.78,s);}
        void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float d=dot(N,sun);vec3 c=texture2D(day,vUv).rgb;vec3 lin=pow(c,vec3(1.12));float sea=smoothstep(.02,.1,c.b-max(c.r,c.g)*1.02);
          float lit=smoothstep(-.06,.32,d);float clouds=cl(o*.72),shade=cl((o+vec3(.05,-.04,-.04))*.72);
          vec3 col=lin*(1.-.45*shade)*1.75*max(d,0.);vec3 H=normalize(sun+V);col+=sea*pow(max(dot(N,H),0.),70.)*vec3(1.,.86,.66)*1.5*(1.-clouds);
          col=mix(col,vec3(1.)*max(d+.04,0.)*.92,clouds*.86);col+=vec3(1.,.36,.12)*.22*smoothstep(.2,0.,abs(d-.03))*(.4+clouds);
          float nt=texture2D(dark,vUv).r;col+=pow(nt,1.7)*vec3(1.,.66,.3)*2.6*(1.-lit)*(1.-clouds*.7);col+=lin*.012;
          float f=pow(1.-max(dot(N,V),0.),3.2);col+=vec3(.2,.48,1.)*f*1.15*smoothstep(-.25,.5,d);gl_FragColor=vec4(col,1.);${END}}` }));
    earth.userData.noShadow = true; globe.add(earth);
    const air = new Mesh(new SphereGeometry(R * 1.12, 64, 48), new ShaderMaterial({ uniforms: E, transparent: true, depthWrite: false, blending: AdditiveBlending, side: 1, vertexShader: "varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}", fragmentShader: `varying vec3 n,w;uniform vec3 sun;void main(){vec3 V=normalize(cameraPosition-w);float k=max(-dot(normalize(n),V),0.);float a=pow(smoothstep(0.,.46,k),3.4);float d=smoothstep(-.35,.6,dot(normalize(n),sun));gl_FragColor=vec4(mix(vec3(1.,.42,.16),vec3(.22,.5,1.),smoothstep(.0,.45,d))*a*d*1.25,1.);${END}}` })); G.add(air);
    let asked = false; G.userData.load = () => { if (asked) return; asked = true; img(big ? "earth-day.webp" : "earth-day-s.webp").then(t => { E.day.value = t; api.wake(); }); img("earth-night.webp").then(t => { E.dark.value = t; api.wake(); }); };
    const geo = (la, lo, r = R) => { const p = (90 - la) * Math.PI / 180, th = (lo + 180) * Math.PI / 180; return new Vector3(-r * Math.sin(p) * Math.cos(th), r * Math.cos(p), r * Math.sin(p) * Math.sin(th)); };
    const home = geo(13.63, 79.42, R * 1.004), arc = pulse(5.2, .3, 3.2, .22); arc.uniforms.accent = { value: new Color("#ffb45e") }; arc.uniforms.near = { value: 60 }; arc.uniforms.far = { value: 120 };
    [[37.77, -122.4], [51.5, -.1], [1.35, 103.8], [35.7, 139.7], [-33.9, 151.2], [25.2, 55.3], [52.5, 13.4]].forEach(([a, b]) => { const e = geo(a, b, R * 1.004), m = [], ang = home.angleTo(e), ax = home.clone().cross(e).normalize(); for (let i = 0; i <= 24; i++) { const f = i / 24; m.push(home.clone().applyAxisAngle(ax, ang * f).multiplyScalar(1 + Math.sin(f * Math.PI) * ang * .13)); } globe.add(wire(m, .013, 60, 5, arc)); const dot = new Mesh(new SphereGeometry(.035, 10, 8), new MeshBasicMaterial({ color: new Color("#ffd29a").multiplyScalar(2) })); dot.position.copy(e); globe.add(dot); });
    const pin = new Mesh(new SphereGeometry(.055, 16, 12), new MeshBasicMaterial({ color: new Color("#ffcf8a").multiplyScalar(4) })); pin.position.copy(home); const ping = new Mesh(new RingGeometry(.9, 1, 48), new MeshBasicMaterial({ color: new Color("#ffb45e").multiplyScalar(2), transparent: true, side: DoubleSide, depthWrite: false })); ping.position.copy(home).multiplyScalar(1.004); ping.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), home.clone().normalize()); globe.add(pin, ping);
    /* satellites */
    const cell = (() => { const c = document.createElement("canvas"); c.width = 256; c.height = 128; const g = c.getContext("2d"); g.fillStyle = "#c9ccd6"; g.fillRect(0, 0, 256, 128); for (let i = 0; i < 12; i++) for (let j = 0; j < 6; j++) { const v = rnd() * 16; g.fillStyle = `rgb(${14 + v},${24 + v},${74 + v * 2})`; g.fillRect(i * 21.3 + 1.5, j * 21.3 + 1.5, 18.6, 18.6); } const t = new dieTex.constructor(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; })();
    const panel = new MeshPhysicalMaterial({ map: cell, metalness: .6, roughness: .24, clearcoat: 1, clearcoatRoughness: .06, side: DoubleSide }), foil = std("#e8a63c", 1, .34, { normalMap: green.normalMap, normalScale: new Vector2(1.6, 1.6) });
    const sat = () => { const g = new Group(); g.add(box(.3, .34, .42, foil, 0, 0, 0, .02), box(.31, .1, .43, M.nickel, 0, .05, 0, .01)); for (const s of [-1, 1]) { const b = new Mesh(new CylinderGeometry(.014, .014, .3, 8), M.nickel); b.rotation.z = Math.PI / 2; b.position.x = s * .28; g.add(b); for (let k = 0; k < 3; k++) { const p = new Mesh(new BoxGeometry(.4, .012, .38), panel); p.position.x = s * (.6 + k * .42); g.add(p); } } const dish = new Mesh(new SphereGeometry(.2, 28, 12, 0, 7, 0, .95), std("#eceef2", .2, .4, { side: DoubleSide })); dish.rotation.x = -Math.PI / 2; dish.position.set(0, .02, .42 - .2 + .28); g.add(dish); const mast = new Mesh(new CylinderGeometry(.008, .008, .3, 6), M.nickel); mast.rotation.x = Math.PI / 2; mast.position.z = .42; g.add(mast); const lt = new Mesh(new SphereGeometry(.02, 8, 6), new MeshBasicMaterial({ color: new Color("#ff5a4a").multiplyScalar(4) })); lt.position.y = .19; g.add(lt); g.userData.light = lt; return g; };
    const orbits = (small ? [[4.9, .35, .22, .16, 0]] : [[4.75, .42, .3, .15, .4], [5.9, -.28, -.5, -.11, 2.4], [7.1, .22, .16, .085, 4.4], [5.9, -.28, -.5, -.11, 5.5]]).map(([r, a, b, sp, ph], i) => {
      const h = new Group(); h.rotation.set(a, 0, b); G.add(h); if (i !== 3) { const p = [], d = [], o = [], ix = []; for (let k = 0; k <= 200; k++) { const an = k / 200 * Math.PI * 2; for (const w of [-.009, .009]) { p.push(Math.cos(an) * (r + w), 0, Math.sin(an) * (r + w)); d.push(k / 200); o.push(0); } if (k < 200) { const q2 = k * 2; ix.push(q2, q2 + 1, q2 + 2, q2 + 1, q2 + 3, q2 + 2); } }
        const m = new ShaderMaterial({ uniforms: { head: { value: 0 } }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, vertexShader: "attribute float d;varying float v;void main(){v=d;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying float v;uniform float head;void main(){float f=fract((v-head)*${sp > 0 ? "-1." : "1."});gl_FragColor=vec4(vec3(.55,.75,1.)*(.06+.9*pow(1.-f,7.)),1.);${END}}` }); h.add(new Mesh(strip(p, d, o, ix), m)); h.userData.m = m; }
      const s = sat(); s.scale.setScalar(small ? 1.1 : i === 2 ? 1.25 : 1); h.add(s); return { r, sp, ph, s, m: h.userData.m };
    });
    tick.push([5, t => { globe.rotation.y = -2.9 + Math.sin(t * .07) * .5; const f = t * .55 % 1; ping.scale.setScalar(.06 + f * .42); ping.material.opacity = 1 - f; orbits.forEach(o => { const a = o.ph + t * o.sp; o.s.position.set(Math.cos(a) * o.r, 0, Math.sin(a) * o.r); o.s.rotation.set(.5, -a, .2 + Math.sin(t * .3 + o.ph) * .15); o.s.userData.light.visible = (t + o.ph) % 1.6 < .16; if (o.m) o.m.uniforms.head.value = ((a / Math.PI / 2) % 1 + 1) % 1; }); }]);
  }
  groups.forEach((g, i) => g.traverse(o => { if (o.isMesh && i < 5 && !o.userData.noShadow && !o.material.isShaderMaterial && !o.material.isMeshBasicMaterial) o.castShadow = o.receiveShadow = true; }));

  /* ---------- page scroll to station number ---------- */
  let marks = [];
  const measure = () => { const max = Math.max(1, document.documentElement.scrollHeight - innerHeight); marks = IDS.map((id, i) => i ? Math.min(max - (5 - i) * 2, document.getElementById(id).getBoundingClientRect().top + scrollY - innerHeight * .08) : 0); };
  const station = () => { const y = scrollY; let i = 0; while (i < 4 && y >= marks[i + 1]) i++; return i + clamp((y - marks[i]) / Math.max(1, marks[i + 1] - marks[i]), 0, 1); };

  /* ---------- output ---------- */
  let W = 0, H = 0, glowRT = null, bloom = null, veil = null, second = false;
  /* glow: the frame is drawn sharp to the page, then a small copy is blurred and added on top */
  const makeGlow = () => {
    glowRT = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4 }); bloom = new UnrealBloomPass(new Vector2(4, 4), .3, .55, 1.05);
    veil = new FullScreenQuad(new ShaderMaterial({ uniforms: { t: { value: null } }, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: `varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,u).rgb,1.);${END}}` }));
  };
  const addGlow = () => {
    second = true; const au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(glowRT); renderer.clear(); renderer.render(scene, camera);
    bloom.render(renderer, null, glowRT, 0, false); renderer.setRenderTarget(null); second = false; renderer.shadowMap.autoUpdate = au;
    veil.material.uniforms.t.value = bloom.renderTargetsHorizontal[0].texture; const ac = renderer.autoClear; renderer.autoClear = false; veil.render(renderer); renderer.autoClear = ac;
  };
  const apply = () => { const h = small ? H + 90 : H; renderer.shadowMap.enabled = key.castShadow = Q.shadow; hall.userData.floor.material.uniforms.amount.value = Q.reflect ? 1 : 0; renderer.setPixelRatio(Q.ratio); renderer.setSize(W, h, false); if (Q.bloom) { if (!glowRT) makeGlow(); const w = Math.round(W * Q.ratio / 3), g = Math.round(h * Q.ratio / 3); glowRT.setSize(w, g); bloom.setSize(w, g); } };
  const size = () => { if (innerWidth === W && small && Math.abs(innerHeight - H) < 140) { measure(); return; } W = innerWidth; H = innerHeight; const h = small ? H + 90 : H; camera.aspect = W / h; camera.fov = camera.aspect < 1 ? 66 : 50; camera.updateProjectionMatrix(); U.aspect.value = camera.aspect; apply(); measure(); };

  const look = new Vector3(), foc = new Vector3(); let pos = 0, time = 4, px = 0, py = 0, mx = 0, my = 0;
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; } }, { passive: true });

  function draw(dt) {
    const target = station(); pos = animate.on ? pos + (target - pos) * (1 - Math.exp(-dt * 5)) : Math.round(target); if (Math.abs(target - pos) < 1e-4) pos = target;
    U.time.value = time; px += (mx - px) * Math.min(1, dt * 3); py += (my - py) * Math.min(1, dt * 3);
    const i = Math.min(4, Math.floor(pos)), f = pos - i, s = smooth(f);
    haze.lerpColors(LOOK[i][0], LOOK[i + 1][0], s); accent.lerpColors(LOOK[i][1], LOOK[i + 1][1], s); rim.color.copy(accent); U.space.value = smooth(clamp((pos - 3.7) / .8, 0, 1));
    const e = f * .35 + s * .65, z = -(i + e) * GAP, bend = Math.sin(f * Math.PI);
    camera.position.set((i % 2 ? 1 : -1) * bend * 2.2 + px * 1.9, 1.3 + bend * 1.1 - py * 1.2, z + 15); look.set((i % 2 ? -1 : 1) * bend * 1.5 - px, .5 - bend * .6, z - 6); camera.lookAt(look); camera.rotation.z += bend * (i % 2 ? .035 : -.035);
    camera.updateMatrixWorld(); sky.material.uniforms.inv.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
    const n = Math.round(pos); foc.copy(st(n)); key.target.position.copy(foc); key.position.set(foc.x - 9, foc.y + 13, foc.z + 14); rim.target.position.copy(foc); rim.position.set(foc.x + 9, foc.y + 3, foc.z - 9); key.target.updateMatrixWorld(); rim.target.updateMatrixWorld();
    hall.visible = z + 15 > HALL_END - 2; if (pos > 2.4) groups[5].userData.load();
    groups.forEach((g, k) => { const near = k === 5 ? 1 : 1.35; g.parent.visible = pos > k - near && pos < k + .6; const go = k === 5 || k === 0 ? 0 : smooth(clamp((scrollY - marks[k]) / innerHeight * 2 - .5, 0, 1)); g.parent.position.y = restY(k) + go * 17; g.parent.position.x = st(k).x + go * 5 + (k === 5 && !small ? 1.9 : 0); g.parent.rotation.z = go * -.4; });
    tick.forEach(([k, fn]) => { if (groups[k].parent.visible) fn(time, 1 - clamp(Math.abs(pos - k) * 1.6, 0, 1)); });
    const tf = target - Math.min(4, Math.floor(target)), mid = 1 - Math.abs(tf - .5) * 2; scrim.style.opacity = ((small ? .14 : .04) + (small ? .5 : .54) * smooth(clamp(mid * 3.4, 0, 1))).toFixed(3);
    renderer.render(scene, camera); if (Q.bloom) addGlow();
  }

  /* ---------- keep it smooth: drop effects first, sharpness last ---------- */
  const steps = [() => { Q.ratio = Math.min(Q.ratio, 1.15); }, () => { Q.bloom = false; }, () => { Q.reflect = false; }, () => { Q.shadow = false; }, () => { Q.ratio = Math.min(Q.ratio, 1); }];
  let gaps = [], step = 0, before = 0, snap = null, miss = 0, done = false;
  const tune = gap => {
    if (done || gap > 400) return; gaps.push(gap); if (gaps.length < 24) return;
    const med = gaps.slice(6).sort((a, b) => a - b)[9]; gaps = [];
    if (before) { if (med > before * .9) { if (++miss > 2) { Object.assign(Q, snap); apply(); done = true; return; } } else { miss = 0; snap = null; } }
    if (med > 24 && step < steps.length) { snap ||= { ...Q }; before = med; steps[step++](); apply(); } else if (med <= 24) before = 0;
  };
  let last = 0, raf = 0;
  const loop = now => { raf = 0; const gap = now - last, dt = Math.min(.05, gap / 1000); last = now; if (animate.on) time += dt; draw(dt); tune(gap); if (animate.on && !document.hidden) raf = requestAnimationFrame(loop); };
  const wake = () => { if (!raf && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const api = { wake, Q, renderer, step: (t, w) => { time = t; pos = w ?? station(); draw(0); }, set: q => { Object.assign(Q, q); apply(); } };
  size();
  if (renderer.compileAsync) { groups.forEach(g => { g.parent.visible = true; }); await renderer.compileAsync(scene, camera); }
  addEventListener("resize", () => { size(); wake(); }); addEventListener("scroll", wake, { passive: true }); document.addEventListener("visibilitychange", wake); new ResizeObserver(() => { measure(); wake(); }).observe(document.body);
  wake(); return api;
}
