/* 3D background for the portfolio. The camera follows one wire through six
   stations, one per page section, as the page scrolls.
   Build: npx esbuild scene.src.js --bundle --minify --format=esm --outfile=scene.js */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Group, Mesh, Points, LineSegments, InstancedMesh,
  BufferGeometry, BufferAttribute, PlaneGeometry, BoxGeometry, TorusGeometry, TubeGeometry, IcosahedronGeometry,
  EdgesGeometry, RingGeometry, CatmullRomCurve3, Vector3, Object3D, ShaderMaterial, MeshStandardMaterial, MeshBasicMaterial,
  LineBasicMaterial, HemisphereLight, DirectionalLight, PointLight, AdditiveBlending, DoubleSide
} from "three";

const GAP = 46, IDS = ["top", "work", "experience", "stack", "journey", "contact"];
/* sky top, sky horizon, accent light: one set per section */
const LOOK = [
  ["#0d0b24", "#3a2458", "#ffb067"],
  ["#061a22", "#11505a", "#7fe3d2"],
  ["#1c0d20", "#64284a", "#ff9db0"],
  ["#081c18", "#22604a", "#c9e88a"],
  ["#1a1030", "#8a3d44", "#ffc27a"],
  ["#1b0c14", "#9a4a2a", "#ffd9a0"]
].map(a => a.map(c => new Color(c)));

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = x => x * x * (3 - 2 * x);
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export function start({ canvas, scrim, animate }) {
  const small = Math.min(innerWidth, innerHeight) < 620 || innerWidth < 760;
  const renderer = new WebGLRenderer({ canvas, antialias: !small, powerPreference: "high-performance" });
  let ratio = Math.min(devicePixelRatio || 1, small ? 1.4 : 1.6);
  const scene = new Scene();
  const camera = new PerspectiveCamera(50, 1, 0.1, 190);
  scene.fog = new Fog(0x000000, 14, 95);
  const top = LOOK[0][0].clone(), low = LOOK[0][1].clone(), accent = LOOK[0][2].clone();
  const U = { time: { value: 0 }, accent: { value: accent }, low: { value: low }, top: { value: top }, aspect: { value: 1 }, near: { value: 14 }, far: { value: 95 } };

  /* ---------- sky ---------- */
  const sky = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: "varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,1.,1.);}",
    fragmentShader: `varying vec2 p;uniform vec3 top,low,accent;uniform float time,aspect;
      float h(vec2 v){return fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453);}
      void main(){
        vec2 q=vec2(p.x*aspect,p.y);
        float w=sin(q.x*1.3+time*.13)*.16+sin(q.x*2.7-time*.09+q.y*2.)*.08;
        float k=smoothstep(1.05,-.12,p.y+w);
        vec3 c=mix(top,low,k*k);
        vec2 g=q-vec2(.55*aspect*sin(time*.07),.02);
        c+=accent*.13*exp(-dot(g,g)*1.6);
        c*=mix(1.,.5,smoothstep(-.1,-1.,p.y));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(h(gl_FragCoord.xy)-.5)/200.;
      }`
  }));
  sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);

  scene.add(new HemisphereLight(0xffffff, 0x20142c, 1.1));
  const key = new DirectionalLight(0xffffff, 2.2); key.position.set(-6, 10, 8); scene.add(key);
  const glow = new PointLight(accent, 160, 40, 1.8); scene.add(glow);

  const body = (c, rough = .42) => new MeshStandardMaterial({ color: c, roughness: rough, metalness: .35 });
  const edgeMat = new LineBasicMaterial({ color: accent, transparent: true, opacity: .75 });
  const edged = (geo, mat) => { const g = new Group(); g.add(new Mesh(geo, mat), new LineSegments(new EdgesGeometry(geo, 25), edgeMat)); return g; };

  /* a pulse of light that runs along a strip or tube; `d` is distance along it */
  const pulseMat = (base, len, speed, power) => new ShaderMaterial({
    uniforms: { ...U, base: { value: base }, len: { value: len }, speed: { value: speed }, power: { value: power } },
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: "attribute float d;attribute float o;varying float v,s,z;void main(){v=d;s=o;vec4 m=modelViewMatrix*vec4(position,1.);z=-m.z;gl_Position=projectionMatrix*m;}",
    fragmentShader: `varying float v,s,z;uniform float time,base,len,speed,power,near,far;uniform vec3 accent;
      void main(){float f=fract(v/len+s+time*speed*(.6+s*.8));float a=base+power*pow(f,14.);
      a*=1.-smoothstep(near,far,z);a*=smoothstep(.5,4.,z);gl_FragColor=vec4(mix(accent,vec3(1.),.35*pow(f,30.)),a);
      #include <colorspace_fragment>
      }`
  });

  /* ---------- circuit board floor ---------- */
  {
    const pos = [], dist = [], off = [], idx = [];
    const quad = (x1, z1, x2, z2, w, d1, d2, o) => {
      const L = Math.hypot(x2 - x1, z2 - z1), nx = -(z2 - z1) / L * w, nz = (x2 - x1) / L * w, b = pos.length / 3;
      pos.push(x1 + nx, 0, z1 + nz, x1 - nx, 0, z1 - nz, x2 + nx, 0, z2 + nz, x2 - nx, 0, z2 - nz);
      dist.push(d1, d1, d2, d2); off.push(o, o, o, o); idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
    };
    const count = small ? 60 : 130, end = -GAP * 6.6;
    for (let i = 0; i < count; i++) {
      let x = Math.round((i / count - .5) * 104) + (rnd() - .5) * .4, z = 26 - rnd() * 30, d = 0;
      const o = rnd(), w = rnd() < .18 ? .085 : .035;
      while (z > end) {
        const run = 6 + rnd() * 22; quad(x, z, x, z - run, w, d, d + run, o); z -= run; d += run;
        const s = (rnd() < .5 ? -1 : 1) * (1 + Math.floor(rnd() * 3)), l = Math.abs(s);
        quad(x, z, x + s, z - l, w, d, d + l * 1.41, o); x += s; z -= l; d += l * 1.41;
        if (rnd() < .12) { quad(x - .26, z, x + .26, z, .26, d, d, o); z -= 5 + rnd() * 8; }
      }
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute("d", new BufferAttribute(new Float32Array(dist), 1));
    g.setAttribute("o", new BufferAttribute(new Float32Array(off), 1));
    g.setIndex(idx);
    const m = new Mesh(g, pulseMat(.13, 34, .16, .95)); m.position.y = -4.6; m.frustumCulled = false; scene.add(m);
  }

  /* ---------- the main wire that joins every station ---------- */
  const side = small ? .3 : 6.2;
  const st = i => new Vector3(i === 0 ? (small ? 0 : 4.6) : side, 0, -GAP * i);
  {
    const pts = [new Vector3(-3, -3.8, 30)];
    IDS.forEach((_, i) => { const p = st(i); pts.push(new Vector3(p.x, i ? -3.5 : 0, p.z)); if (i < 5) pts.push(new Vector3(i % 2 ? -7 : -4, -3.6, p.z - GAP / 2)); });
    const g = new TubeGeometry(new CatmullRomCurve3(pts), 420, .07, 6);
    const n = g.attributes.uv.count, d = new Float32Array(n), o = new Float32Array(n).fill(.4);
    for (let i = 0; i < n; i++) d[i] = g.attributes.uv.getX(i) * 300;
    g.setAttribute("d", new BufferAttribute(d, 1)); g.setAttribute("o", new BufferAttribute(o, 1));
    const m = new Mesh(g, pulseMat(.3, 22, .3, 1.3)); m.frustumCulled = false; scene.add(m);
  }

  /* ---------- floating dust ---------- */
  {
    const n = small ? 260 : 700, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) a.set([(rnd() - .5) * 60, rnd() * 24 - 4.5, 22 - rnd() * GAP * 6.2], i * 3);
    const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(a, 3));
    const m = new Points(g, new ShaderMaterial({
      uniforms: { ...U, px: { value: ratio } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: "uniform float time,px;varying float a;void main(){vec3 p=position;p.y+=sin(time*.4+p.x*3.)*.7;p.x+=cos(time*.3+p.z)*.5;vec4 m=modelViewMatrix*vec4(p,1.);a=(.35+.65*abs(sin(time*.8+p.z*5.)))*(1.-smoothstep(20.,70.,-m.z));gl_PointSize=clamp(px*46./-m.z,1.,7.*px);gl_Position=projectionMatrix*m;}",
      fragmentShader: "uniform vec3 accent;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(accent,a*.7*smoothstep(.5,.1,r));\n#include <colorspace_fragment>\n}"
    })); m.frustumCulled = false; scene.add(m);
  }

  /* ---------- stations ---------- */
  const tick = [], groups = IDS.map((_, i) => { const hold = new Group(), g = new Group(); hold.position.copy(st(i)); if (small && i) hold.scale.setScalar(.6); hold.add(g); scene.add(hold); return g; });
  /* where each object rests: below the heading on phones, clear of the email on desktop */
  const rest = i => small ? (i === 0 ? 0 : i === 4 ? -1.6 : -2.1) : (i === 5 ? 2.6 : 0);

  { /* 0 hero: checkpoint rings that every request passes through */
    const G = groups[0], rings = [];
    [[7.6, .16], [6.3, .3], [5, .12]].forEach(([r, t], i) => {
      const ring = new Group(); ring.position.z = -i * 3.2;
      ring.add(new Mesh(new TorusGeometry(r, t, 10, 96), body(i === 1 ? "#b8683c" : "#4a3f78", .3)));
      const teeth = 12 + i * 6, inst = new InstancedMesh(new BoxGeometry(.34, .8, .5), body(i === 1 ? "#f0a066" : "#6a5cab"), teeth), o = new Object3D();
      for (let k = 0; k < teeth; k++) { const a = k / teeth * Math.PI * 2; o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); o.rotation.z = a - Math.PI / 2; o.updateMatrix(); inst.setMatrixAt(k, o.matrix); }
      ring.add(inst); G.add(ring); rings.push(ring);
    });
    tick.push([0, t => rings.forEach((r, i) => { r.rotation.z = t * (i % 2 ? -.16 : .1) * (1 + i * .4); r.rotation.x = Math.sin(t * .35 + i) * .1; r.rotation.y = Math.cos(t * .3 + i) * .12; })]);
  }
  { /* 1 projects: six chips in orbit */
    const G = groups[1], chips = [];
    ["#2f7d85", "#d98a4e", "#5b6fc4", "#c25b74", "#4f9a6b", "#8a62b8"].forEach(c => {
      const chip = edged(new BoxGeometry(2, .42, 2), body(c));
      const die = new Mesh(new BoxGeometry(1, .12, 1), body("#10242b", .2)); die.position.y = .26; chip.add(die);
      const pins = new InstancedMesh(new BoxGeometry(.1, .1, 2.6), body("#e9d3b4", .25), 5), o = new Object3D();
      for (let k = 0; k < 5; k++) { o.position.set(-.8 + k * .4, -.12, 0); o.updateMatrix(); pins.setMatrixAt(k, o.matrix); }
      chip.add(pins); G.add(chip); chips.push(chip);
    });
    const core = edged(new IcosahedronGeometry(1.05, 0), body("#0f4650", .2)); G.add(core);
    tick.push([1, t => {
      chips.forEach((c, i) => { const a = i / 6 * Math.PI * 2 + t * .22; c.position.set(Math.cos(a) * 3.9, Math.sin(a) * 2.7 + .4, Math.sin(a) * 2.4); c.rotation.set(.75 + Math.sin(t * .6 + i) * .3, a + t * .2, .25); });
      core.rotation.set(t * .3, t * .45, 0); core.position.y = .4;
    }]);
  }
  { /* 2 experience: a distribution board whose breakers flip in a wave */
    const G = groups[2], C = 5, R = 4, panel = new Group(); G.add(panel);
    const plate = edged(new BoxGeometry(6.6, 7, .5), body("#4b2440", .55)); panel.add(plate);
    const seat = new InstancedMesh(new BoxGeometry(.92, 1.3, .3), body("#1f0f1f", .6), C * R);
    const lever = new InstancedMesh(new BoxGeometry(.44, .72, .5), body("#ffb3a0", .3), C * R), o = new Object3D();
    const lamp = new InstancedMesh(new BoxGeometry(.2, .1, .06), new MeshBasicMaterial(), C * R), col = new Color(), on = new Color("#ffe0b0"), offc = new Color("#5a2a40");
    const at = k => [(k % C - (C - 1) / 2) * 1.2, ((R - 1) / 2 - Math.floor(k / C)) * 1.6];
    for (let k = 0; k < C * R; k++) { const [x, y] = at(k); o.rotation.set(0, 0, 0); o.position.set(x, y, .35); o.updateMatrix(); seat.setMatrixAt(k, o.matrix); o.position.set(x, y + .52, .53); o.updateMatrix(); lamp.setMatrixAt(k, o.matrix); lamp.setColorAt(k, offc); }
    panel.add(seat, lever, lamp);
    tick.push([2, t => {
      for (let k = 0; k < C * R; k++) {
        const [x, y] = at(k), s = clamp(Math.sin(t * .9 - (k % C) * .5 - Math.floor(k / C) * .7) * 3, -1, 1);
        o.position.set(x, y - .08 + s * .14, .62); o.rotation.set(-s * .5, 0, 0); o.updateMatrix(); lever.setMatrixAt(k, o.matrix);
        lamp.setColorAt(k, col.lerpColors(offc, on, s * .5 + .5));
      }
      lever.instanceMatrix.needsUpdate = true; lamp.instanceColor.needsUpdate = true;
      panel.rotation.set(.06 + Math.sin(t * .3) * .05, -.5 + Math.sin(t * .25) * .22, 0); panel.position.y = .7 + Math.sin(t * .5) * .2;
    }]);
  }
  { /* 3 stack: six layers that spread apart as you scroll */
    const G = groups[3], layers = ["#e2b45c", "#8cbf6a", "#4fa07e", "#3f8a9a", "#d98a5a", "#9a7fc0"].map((c, i) => {
      const l = edged(new BoxGeometry(4.6, .34, 4.6), body(c, .35));
      for (let k = 0; k < 4; k++) { const b = new Mesh(new BoxGeometry(.5 + rnd() * .8, .22, .5 + rnd() * .8), body("#12332a", .3)); b.position.set((k % 2 - .5) * 2.1, .27, (k > 1 ? .5 : -.5) * 2.1); l.add(b); }
      G.add(l); return l;
    });
    tick.push([3, (t, near) => { const s = .5 + .75 * near + Math.sin(t * .7) * .06; layers.forEach((l, i) => { l.position.y = (i - 2.5) * s + .5; l.rotation.y = t * .18 + i * .13 * Math.sin(t * .3); }); G.rotation.x = .3; }]);
  }
  { /* 4 journey: power line walking into the distance */
    const G = groups[4], v = [], arms = [[3.6, 1.9], [5, 1.4]], P = 5;
    const seg = (a, b) => v.push(...a, ...b);
    const base = k => [k * 1.6 - 1.5, -4.6, 5 - k * 8.5];
    for (let k = 0; k < P; k++) {
      const [x, y, z] = base(k), H = 11.4, half = h => 1.15 * (1 - h / H) + .1;
      for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) seg([x + sx * half(0), y, z + sz * half(0)], [x + sx * half(H), y + H, z + sz * half(H)]);
      for (let j = 0; j < 7; j++) { const h = j * 1.6, a = half(h), b = half(h + 1.6);
        for (const s of [1, -1]) { seg([x - a, y + h, z + s * a], [x + b, y + h + 1.6, z + s * b]); seg([x + a, y + h, z + s * a], [x - b, y + h + 1.6, z + s * b]); seg([x + s * a, y + h, z - a], [x + s * b, y + h + 1.6, z + b]); } }
      for (const [h, w] of arms) for (const s of [1, -1]) { const yy = y + h + 4.6; seg([x, yy, z], [x + s * w, yy, z]); seg([x, yy + .7, z], [x + s * w, yy, z]); seg([x + s * w, yy, z], [x + s * w, yy - .45, z]); }
    }
    const lg = new BufferGeometry(); lg.setAttribute("position", new BufferAttribute(new Float32Array(v), 3));
    G.add(new LineSegments(lg, new LineBasicMaterial({ color: "#ffe2c0", transparent: true, opacity: .85 })));
    const wire = pulseMat(.35, 9, .35, 1.2);
    for (const [h, w] of arms) for (const s of [1, -1]) {
      const pts = [];
      for (let k = 0; k < P - 1; k++) { const a = base(k), b = base(k + 1); for (let j = 0; j < 8; j++) { const f = j / 8; pts.push(new Vector3(a[0] + (b[0] - a[0]) * f + s * w, h - .45 - Math.sin(f * Math.PI) * .9, a[2] + (b[2] - a[2]) * f)); } }
      const g = new TubeGeometry(new CatmullRomCurve3(pts), 90, .035, 4), n = g.attributes.uv.count, d = new Float32Array(n), o = new Float32Array(n).fill(rnd());
      for (let i = 0; i < n; i++) d[i] = g.attributes.uv.getX(i) * 36;
      g.setAttribute("d", new BufferAttribute(d, 1)); g.setAttribute("o", new BufferAttribute(o, 1)); G.add(new Mesh(g, wire));
    }
    G.rotation.y = .12;
  }
  { /* 5 contact: a beacon sending rings outward */
    const G = groups[5], ball = edged(new IcosahedronGeometry(1.7, 1), body("#a8502c", .25)); G.add(ball);
    const waves = [0, 1, 2, 3].map(() => { const m = new Mesh(new RingGeometry(.975, 1, 96), new MeshBasicMaterial({ color: accent, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending })); G.add(m); return m; });
    tick.push([5, t => { ball.rotation.set(t * .2, t * .3, 0); ball.scale.setScalar(1 + Math.sin(t * 1.6) * .04); waves.forEach((w, i) => { const f = (t * .16 + i / 4) % 1; w.scale.setScalar(1.8 + f * 9); w.material.opacity = (1 - f) * .75; w.rotation.set(-.35, -.25, 0); }); }]);
  }

  /* ---------- page scroll to station number ---------- */
  let marks = [];
  const measure = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    marks = IDS.map((id, i) => i ? Math.min(max - (5 - i) * 2, document.getElementById(id).getBoundingClientRect().top + scrollY - innerHeight * .08) : 0);
  };
  const station = () => {
    const y = scrollY; let i = 0; while (i < 4 && y >= marks[i + 1]) i++;
    return i + clamp((y - marks[i]) / Math.max(1, marks[i + 1] - marks[i]), 0, 1);
  };
  let W = 0, H = 0;
  const size = () => {
    /* phones change innerHeight when the address bar hides; ignore that */
    if (innerWidth === W && small && Math.abs(innerHeight - H) < 140) { measure(); return; }
    W = innerWidth; H = innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(W, small ? H + 90 : H, false);
    camera.aspect = W / (small ? H + 90 : H); camera.fov = camera.aspect < 1 ? 66 : 50; camera.updateProjectionMatrix(); U.aspect.value = camera.aspect; measure();
  };

  const look = new Vector3(); let pos = 0, time = 4, px = 0, py = 0, mx = 0, my = 0;
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; } }, { passive: true });

  function draw(dt) {
    const still = !animate.on, target = station();
    pos = still ? Math.round(target) : pos + (target - pos) * (1 - Math.exp(-dt * 5));
    if (Math.abs(target - pos) < 1e-4) pos = target;
    px += (mx - px) * Math.min(1, dt * 3); py += (my - py) * Math.min(1, dt * 3);
    const i = Math.min(4, Math.floor(pos)), f = pos - i, s = smooth(f);
    top.lerpColors(LOOK[i][0], LOOK[i + 1][0], s); low.lerpColors(LOOK[i][1], LOOK[i + 1][1], s); accent.lerpColors(LOOK[i][2], LOOK[i + 1][2], s);
    scene.fog.color.copy(top).lerp(low, .45); edgeMat.color.copy(accent); glow.color.copy(accent);

    /* ease out of a station, travel, ease into the next */
    const e = f * .35 + s * .65, z = -(i + e) * GAP, bend = Math.sin(f * Math.PI);
    camera.position.set((i % 2 ? 1 : -1) * bend * 2.4 + px * 2.2, 1.3 + bend * 1.6 - py * 1.4, z + 15);
    look.set((i % 2 ? -1 : 1) * bend * 1.5 + px * -1, .5 - bend * .8, z - 6); camera.lookAt(look);
    camera.rotation.z += bend * (i % 2 ? .05 : -.05);
    const n = Math.round(pos); glow.position.set(st(n).x - 3, 4, -GAP * n + 6);
    /* once its heading has gone by, each object lifts away so text has a clear field */
    groups.forEach((g, k) => {
      g.visible = pos > k - 1.6 && pos < k + .6;
      const go = k === 0 || k === 5 ? 0 : smooth(clamp((scrollY - marks[k]) / innerHeight * 2 - .5, 0, 1));
      g.parent.position.y = rest(k) + go * 17; g.parent.position.x = st(k).x + go * 5; g.parent.rotation.z = go * -.5;
    });
    tick.forEach(([k, fn]) => { if (groups[k].visible) fn(time, 1 - clamp(Math.abs(pos - k) * 1.6, 0, 1)); });

    /* calm the scene while text is being read */
    const mid = 1 - Math.abs(f - .5) * 2, base = small ? .3 : .06;
    scrim.style.opacity = (base + (small ? .34 : .5) * smooth(clamp(mid * 3.4, 0, 1))).toFixed(3);
    renderer.render(scene, camera);
  }

  /* ---------- loop, with quality drop for slow devices ---------- */
  let last = 0, raf = 0, slow = 0, frames = 0;
  const loop = now => {
    raf = 0; const gap = now - last, dt = Math.min(.05, gap / 1000); last = now;
    if (animate.on) time += dt;
    draw(dt);
    if (gap < 400 && ++frames > 20) { slow += gap > 30 ? 1 : -.5; slow = Math.max(0, slow); if (slow > 45 && ratio > .7) { ratio = Math.max(.7, ratio * .75); renderer.setPixelRatio(ratio); renderer.setSize(W, small ? H + 90 : H, false); slow = 0; frames = 0; } }
    if (animate.on && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const wake = () => { if (!raf && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  addEventListener("resize", () => { size(); wake(); });
  addEventListener("scroll", wake, { passive: true });
  document.addEventListener("visibilitychange", wake);
  new ResizeObserver(() => { measure(); wake(); }).observe(document.body);
  size(); wake();
  return { wake };
}
