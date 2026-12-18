// Story Beyond: Rebuilt-Ages-style 3D page for the Gaddafi hook sample (0-29.9 s).
// Page contract: window.TIMELINE, window.READY, window.renderAt(t) -> base64 JPEG. Deterministic: no clock, no Math.random.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { makeGulf } from "./gulf.js";

const W = 1920, H = 1080;
const TL = await (await fetch("/videos/gaddafi-hook/timeline.json")).json();
window.TIMELINE = { fps: TL.fps, duration: TL.duration };

/* ---------- deterministic noise ---------- */
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const hash = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const vnoise = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i) * (1 - u) + hash(i + 1) * u; };
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------- renderer ---------- */
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); // AA comes from the 4x MSAA composer target
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.75;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, W / H, 0.1, 600);

/* ---------- loaders ---------- */
const tl = new THREE.TextureLoader();
function tex(name, rx, ry, color = false) {
  const t = tl.load(`/assets/tex/${name}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  t.anisotropy = 8; if (color) t.colorSpace = THREE.SRGBColorSpace; return t;
}
function pbr(name, rx, ry, tint = 0xffffff) {
  return new THREE.MeshStandardMaterial({ map: tex(name + "_Diffuse", rx, ry, true), normalMap: tex(name + "_nor_gl", rx, ry),
    roughnessMap: tex(name + "_Rough", rx, ry), color: tint });
}
const gltf = new GLTFLoader();
const loadG = (p) => new Promise((res, rej) => gltf.load(p, res, undefined, rej));
const [hdr, soldierG, lanternG, barrierG, barrelG, carG, stoveG, lampG, crateG] = await Promise.all([
  new RGBELoader().loadAsync("/assets/hdri/dikhololo_night.hdr"),
  loadG("/assets/models/Soldier.glb"),
  loadG("/assets/models/Lantern_01/Lantern_01.gltf"),
  loadG("/assets/models/concrete_road_barrier/concrete_road_barrier.gltf"),
  loadG("/assets/models/Barrel_01/Barrel_01.gltf"),
  loadG("/assets/models/covered_car/covered_car.gltf"),
  loadG("/assets/models/barrel_stove/barrel_stove.gltf"),
  loadG("/assets/models/street_lamp_01/street_lamp_01.gltf"),
  loadG("/assets/models/wooden_crate_01/wooden_crate_01.gltf"),
]);
hdr.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = hdr; scene.environmentIntensity = 0.25;
const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { uMoon: { value: new THREE.Vector3(-0.55, 0.32, -0.77).normalize() } },
  vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
  fragmentShader: `varying vec3 vD; uniform vec3 uMoon;
    float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
    void main(){ float y=max(vD.y,0.); vec3 c=mix(vec3(.55,.30,.22),vec3(.06,.07,.2),pow(y,.38));
      c+=vec3(.35,.16,.08)*exp(-y*7.); // warm dusk horizon
      vec3 g=floor(vD*900.); float st=step(.9985,h(g))*smoothstep(.05,.35,y); c+=vec3(.75,.8,1.)*st*(.5+.5*h(g+1.));
      float md=dot(vD,uMoon); c+=vec3(.9,.92,1.)*smoothstep(.9994,.99965,md)+vec3(.18,.2,.3)*pow(max(md,0.),300.);
      gl_FragColor=vec4(c,1.); }` }));
scene.add(sky);
scene.fog = new THREE.FogExp2(0x3a3048, 0.014);
const prop = (g, s = 1) => { const o = g.scene.clone(true); o.scale.setScalar(s); o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };

/* ---------- moon + fills ---------- */
const moon = new THREE.DirectionalLight(0x9db4ff, 1.1); moon.position.set(-40, 22, -60); moon.castShadow = true;
moon.shadow.mapSize.set(2048, 2048); Object.assign(moon.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 200 });
moon.shadow.bias = -0.0005; moon.shadow.normalBias = 0.03; scene.add(moon, moon.target);
const hemi = new THREE.HemisphereLight(0x8a7fb0, 0x4a3020, 0.75); scene.add(hemi);
const faceFill = new THREE.PointLight(0xffc89a, 0, 12, 2); scene.add(faceFill); // soft warm fill from camera side

/* ================= ZONE A: Sirte street (x ~ 0) ================= */
const street = new THREE.Group(); scene.add(street);
const road = new THREE.Mesh(new THREE.PlaneGeometry(14, 120), pbr("road_damaged", 3, 26, 0x8a8478));
road.rotation.x = -Math.PI / 2; road.receiveShadow = true; street.add(road);
const walkMat = pbr("damaged_plaster", 2, 30, 0x9b8f7e);
for (const sx of [-1, 1]) {
  const w = new THREE.Mesh(new THREE.BoxGeometry(4, 0.18, 120), walkMat); w.position.set(sx * 9, 0.09, 0); w.receiveShadow = true; street.add(w);
}
const r0 = rng(7);
const winDark = new THREE.MeshStandardMaterial({ color: 0x0b0c10, roughness: 0.4 });
function building(x, z, w, h, d, side) {
  const g = new THREE.Group();
  const mat = pbr(r0() < 0.5 ? "white_stucco_02" : "damaged_plaster", w / 3, h / 3, new THREE.Color().setHSL(0.09, 0.25, 0.55 + r0() * 0.15));
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); body.position.y = h / 2; body.castShadow = body.receiveShadow = true; g.add(body);
  const par = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.5, d + 0.2), mat); par.position.y = h + 0.25; g.add(par);
  const floors = Math.floor(h / 3.2), cols = Math.max(2, Math.floor(w / 2.6));
  const face = side * (d / 2 + 0.01);
  for (let f = 0; f < floors; f++) for (let c = 0; c < cols; c++) {
    const lit = r0() < 0.22, wx = -w / 2 + (c + 0.5) * (w / cols), wy = 1.9 + f * 3.2;
    const m = lit ? new THREE.MeshStandardMaterial({ color: 0x1a120a, emissive: 0xffa95a, emissiveIntensity: 0.9 + r0() * 0.8 }) : winDark;
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.6, 0.25), m); win.position.set(wx, wy, face - side * 0.08); g.add(win);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.12, 0.3), mat); sill.position.set(wx, wy - 0.86, face); g.add(sill);
    if (r0() < 0.25) { const ac = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.5, 0.45), new THREE.MeshStandardMaterial({ color: 0xbdb8ad, roughness: 0.6 })); ac.position.set(wx + 0.9, wy - 0.5, face + side * 0.22); ac.castShadow = true; g.add(ac); }
    if (f > 0 && r0() < 0.18) { const bal = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.15, 0.9), mat); bal.position.set(wx, wy - 0.95, face + side * 0.45); bal.castShadow = true; g.add(bal);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.9, 0.05), new THREE.MeshStandardMaterial({ color: 0x23201c, metalness: 0.6, roughness: 0.5 })); rail.position.set(wx, wy - 0.5, face + side * 0.88); g.add(rail); }
  }
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.3, 0.3), new THREE.MeshStandardMaterial({ color: 0x2b1d12, roughness: 0.8 })); door.position.set(r0() * 2 - 1, 1.15, face - side * 0.1); g.add(door);
  g.position.set(x, 0, z); g.rotation.y = 0; return g;
}
for (const sx of [-1, 1]) {
  let z = -55;
  while (z < 50) { const L = 7 + r0() * 6, h = 7 + r0() * 9; const g = building(0, 0, L, h, 8, 1);
    g.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2; g.position.set(sx * 15, 0, z + L / 2); street.add(g); z += L + 0.6; }
}
const lights = [];
for (let i = 0; i < 6; i++) {
  const z = -40 + i * 16, sx = i % 2 ? 1 : -1;
  const l = prop(lampG, 1.0); l.position.set(sx * 7.3, 0.18, z); l.rotation.y = sx > 0 ? Math.PI : 0; street.add(l);
  const pl = new THREE.PointLight(0xffa860, 30, 26, 2); pl.position.set(sx * 6.3, 6.2, z); street.add(pl); lights.push(pl);
}
for (let i = 0; i < 4; i++) { const c = prop(carG, 1.0); c.position.set((i % 2 ? 1 : -1) * 5.6, 0, -30 + i * 14); c.rotation.y = (i % 2 ? 0.05 : Math.PI - 0.07); street.add(c); }
for (let i = 0; i < 8; i++) { const b = prop(i % 3 ? barrelG : crateG, 1.0); b.position.set((i % 2 ? 1 : -1) * (7.6 + hash(i) * 0.8), 0.18, -26 + i * 6.5); b.rotation.y = hash(i + 3) * 6; street.add(b); }

/* war dressing (shot D only) */
const ruin = new THREE.Group(); scene.add(ruin);
for (let i = 0; i < 7; i++) { const b = prop(barrierG, 1.0); b.position.set(-4.5 + i * 1.5 + hash(i) * 0.4, 0, -10 - hash(i + 9) * 1.5); b.rotation.y = (hash(i + 2) - 0.5) * 0.6; ruin.add(b); }
const fires = [];
const fireMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { uT: { value: 0 }, uPow: { value: 1 } },
  vertexShader: "varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
  fragmentShader: `varying vec2 vUv; uniform float uT; uniform float uPow;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
    void main(){vec2 uv=vUv; float f=fbm(vec2(uv.x*3.,uv.y*2.-uT*2.6));
      float shape=smoothstep(.5,.0,abs(uv.x-.5)*(1.3+uv.y*1.6))*smoothstep(1.,.15,uv.y);
      float k=clamp(shape*(f*1.7)-uv.y*.45,0.,1.);
      vec3 c=mix(vec3(.75,.12,.02),vec3(1.,.62,.18),k); c=mix(c,vec3(1.,.9,.6),smoothstep(.75,1.,k));
      gl_FragColor=vec4(c*uPow,k);}`,
});
function fire(x, z, s) {
  const g = new THREE.Group(); const st = prop(stoveG, 1.0); g.add(st);
  for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.9 * s, 1.6 * s), fireMat); p.position.y = 0.95 + 0.8 * s * 0.5; p.rotation.y = (i * Math.PI) / 3; g.add(p); }
  const pl = new THREE.PointLight(0xff8a3a, 40, 14, 2); pl.position.y = 1.6; g.add(pl);
  pl.castShadow = true; pl.shadow.mapSize.set(1024, 1024); pl.shadow.bias = -0.002; pl.shadow.normalBias = 0.03; pl.shadow.radius = 6;
  g.position.set(x, 0, z); ruin.add(g); fires.push(pl); return g;
}
fire(-3.2, -6, 1.7); fire(4.1, -13, 2.0);
// smoke: soft dark cards drifting (deterministic)
const smokeMat = new THREE.MeshBasicMaterial({ color: 0x15161b, transparent: true, opacity: 0.32, depthWrite: false, fog: true });
const smoke = []; for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(3 + hash(i) * 3, 24), smokeMat); ruin.add(m); smoke.push(m); }

/* ================= ZONE B: desert tent (x ~ 300) ================= */
const desert = new THREE.Group(); desert.position.x = 300; scene.add(desert);
const sandGeo = new THREE.PlaneGeometry(200, 200, 160, 160);
{ const p = sandGeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const d = Math.hypot(x, y);
  p.setZ(i, (Math.sin(x * 0.07 + y * 0.03) * 1.6 + Math.sin(x * 0.021 - y * 0.05) * 2.4 + vnoise(x * 0.2) * 0.4) * Math.min(1, Math.max(0, (d - 14) / 30))); } sandGeo.computeVertexNormals(); }
const sand = new THREE.Mesh(sandGeo, pbr("aerial_sand", 40, 40, 0xc9a77a)); sand.rotation.x = -Math.PI / 2; sand.receiveShadow = true; desert.add(sand);
// Bedouin tent: woven dark goat-hair cloth on poles (procedural weave texture)
const cv = document.createElement("canvas"); cv.width = cv.height = 512; const cx = cv.getContext("2d");
const tr = rng(3); for (let y = 0; y < 512; y += 4) { const base = 34 + tr() * 22; cx.fillStyle = `rgb(${base + 26},${base + 14},${base + 2})`; cx.fillRect(0, y, 512, 4); }
for (let y = 0; y < 512; y += 64) { cx.fillStyle = "rgba(150,110,60,0.55)"; cx.fillRect(0, y, 512, 6); }
const weave = new THREE.CanvasTexture(cv); weave.wrapS = weave.wrapT = THREE.RepeatWrapping; weave.repeat.set(4, 2); weave.colorSpace = THREE.SRGBColorSpace;
const clothMat = new THREE.MeshStandardMaterial({ map: weave, roughness: 0.95, side: THREE.DoubleSide });
const tentGeo = new THREE.PlaneGeometry(16, 9, 48, 24);
{ const p = tentGeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i);
  const ridge = Math.abs(Math.sin(((x + 8) / 16) * Math.PI * 3)); // 3 peaks at x=-5.33,0,5.33
  const sag = y > 0 ? (y / 4.5) ** 1.3 * 1.3 : (-y / 4.5) ** 1.3 * 0.3; p.setZ(i, 2.0 + Math.pow(ridge, 4.0) * 0.7 - sag + Math.sin(x * 2.1) * 0.02); } tentGeo.computeVertexNormals(); }
const tent = new THREE.Mesh(tentGeo, clothMat); tent.rotation.x = -Math.PI / 2; tent.position.set(0, 0, -6); tent.castShadow = true; tent.receiveShadow = true; desert.add(tent);
const backWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 0.75), clothMat); backWall.position.set(0, 0.36, -10.45); desert.add(backWall);
const poleMat = new THREE.MeshStandardMaterial({ color: 0x5a3e22, roughness: 0.8 });
for (const [px, pz, h] of [[-8,-1.5,1.7],[-2.67,-1.5,1.7],[2.67,-1.5,1.7],[8,-1.5,1.7],[-5.33,-6,2.7],[0,-6,2.7],[5.33,-6,2.7],[-8,-10.5,0.7],[0,-10.5,0.7],[8,-10.5,0.7]]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, h, 8), poleMat); pole.position.set(px, h / 2, pz); pole.castShadow = true; desert.add(pole); }
// rugs + cushions inside
const rc = document.createElement("canvas"); rc.width = rc.height = 256; const rx = rc.getContext("2d");
rx.fillStyle = "#7a1622"; rx.fillRect(0, 0, 256, 256); rx.strokeStyle = "#c79a3a"; rx.lineWidth = 10; rx.strokeRect(14, 14, 228, 228);
rx.fillStyle = "#1f2a5a"; for (let i = 0; i < 6; i++) { rx.beginPath(); rx.moveTo(128, 40 + i * 30); rx.lineTo(160, 55 + i * 30); rx.lineTo(128, 70 + i * 30); rx.lineTo(96, 55 + i * 30); rx.fill(); }
const rugTex = new THREE.CanvasTexture(rc); rugTex.colorSpace = THREE.SRGBColorSpace;
for (const [x, z] of [[-3.5, -6], [0, -7], [3.5, -6]]) { const rug = new THREE.Mesh(new THREE.PlaneGeometry(3, 4.2), new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(x, 0.02, z); rug.receiveShadow = true; desert.add(rug); }
const cushMat = new THREE.MeshStandardMaterial({ color: 0x8c2a1c, roughness: 0.9 });
for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.9, 4, 12), cushMat); c.rotation.z = Math.PI / 2; c.position.set(-6 + i * 1.5, 0.25, -9.8); c.castShadow = true; desert.add(c); }
const tentLights = [];
for (const [x, z] of [[-4, -4.6], [0, -8.5], [4, -4.6]]) {
  const l = prop(lanternG, 1.6); l.position.set(x, 0.02, z); desert.add(l);
  const pl = new THREE.PointLight(0xffa04a, 18, 10, 2); pl.position.set(x, 0.55, z); desert.add(pl); tentLights.push(pl);
  const bounce = new THREE.PointLight(0xff9a50, 3, 6, 2); bounce.position.set(x, 1.6, z - 1.4); desert.add(bounce);
}
// coffee pot (dallah) on the rug: lathe profile
const dallah = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.16, 0], [0.18, 0.12], [0.12, 0.26], [0.08, 0.32], [0.1, 0.38], [0.06, 0.5], [0.0, 0.55]].map(([a, b]) => new THREE.Vector2(a, b)), 24),
  new THREE.MeshStandardMaterial({ color: 0xc79a42, metalness: 0.9, roughness: 0.25 })); dallah.position.set(0.6, 0.02, -6.4); dallah.castShadow = true; desert.add(dallah);

/* ================= figures (Mixamo soldier, Idle/Walk) ================= */
const clips = Object.fromEntries(soldierG.animations.map((a) => [a.name, a]));
function figure() {
  const o = SkeletonUtils.clone(soldierG.scene); o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; } });
  const mixer = new THREE.AnimationMixer(o); const idle = mixer.clipAction(clips.Idle), walk = mixer.clipAction(clips.Walk);
  idle.play(); walk.play(); const bones = {}; o.traverse((b) => { if (b.isBone) bones[b.name.replace("mixamorig", "")] = b; });
  return { o, mixer, idle, walk, bones };
}
// measure walk speed from the planted foot (no foot slide)
let WALK_V = 1.4, FWD = 1;
{ const f = figure(); const foot = f.bones.LeftFoot; const p = new THREE.Vector3(); const ys = [], zs = [];
  for (let i = 0; i <= 120; i++) { f.walk.setEffectiveWeight(1); f.idle.setEffectiveWeight(0); f.walk.time = (i / 120) * clips.Walk.duration; f.mixer.update(0); f.o.updateMatrixWorld(true); foot.getWorldPosition(p); ys.push(p.y); zs.push(p.z); }
  const ymin = Math.min(...ys); const vs = [];
  for (let i = 1; i <= 120; i++) if (ys[i] < ymin + 0.03) vs.push((zs[i] - zs[i - 1]) / (clips.Walk.duration / 120));
  vs.sort((a, b) => a - b); const med = vs[Math.floor(vs.length / 2)] || -1.4; WALK_V = Math.abs(med); FWD = med < 0 ? 1 : -1; // planted foot moves backward
  console.log("walk speed", WALK_V.toFixed(3), "fwd", FWD); }
function pose(f, t, { path, t0 = 0, idleOff = 0 }) {
  // path: list of points [x,z]; walk from t0 at WALK_V; afterwards idle (0.5 s blend)
  let dist = Math.max(0, (t - t0) * WALK_V); let total = 0; const seg = [];
  for (let i = 1; i < path.length; i++) { const L = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); seg.push(L); total += L; }
  const moving = path.length > 1 && dist < total; const d = Math.min(dist, total);
  let acc = 0, x = path[0][0], z = path[0][1], hd = 0;
  for (let i = 0; i < seg.length; i++) { const a = path[i], b = path[i + 1]; hd = Math.atan2(b[0] - a[0], b[1] - a[1]);
    if (d <= acc + seg[i] || i === seg.length - 1) { const k = seg[i] ? Math.min(1, (d - acc) / seg[i]) : 0; x = lerp(a[0], b[0], k); z = lerp(a[1], b[1], k); break; } acc += seg[i]; }
  const tStop = t0 + total / WALK_V; const wWalk = path.length > 1 ? (t < t0 ? 0 : moving ? 1 : 1 - ease((t - tStop) / 0.5)) : 0;
  f.walk.setEffectiveWeight(wWalk); f.idle.setEffectiveWeight(1 - wWalk);
  f.walk.time = Math.max(0, t - t0) % clips.Walk.duration; f.idle.time = (t + idleOff) % clips.Idle.duration;
  f.mixer.update(0); f.o.position.set(x, 0, z); f.o.rotation.y = hd + (FWD > 0 ? 0 : Math.PI);
}
const GV = 1.15;
function poseG(f, t, { path, t0 = 0 }) {
  let total = 0; const seg = []; for (let i = 1; i < path.length; i++) { const L = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); seg.push(L); total += L; }
  const dist = Math.min(total, Math.max(0, (t - t0) * GV)); let acc = 0, x = path[0][0], z = path[0][1], hd = f.o.rotation.y;
  for (let i = 0; i < seg.length; i++) { const a = path[i], b = path[i + 1]; hd = Math.atan2(b[0] - a[0], b[1] - a[1]);
    if (dist <= acc + seg[i] || i === seg.length - 1) { const k = seg[i] ? Math.min(1, (dist - acc) / seg[i]) : 0; x = lerp(a[0], b[0], k); z = lerp(a[1], b[1], k); break; } acc += seg[i]; }
  const tStop = t0 + total / GV; const w = path.length > 1 ? (t < t0 ? 0 : t < tStop ? Math.min(1, (t - t0) / 0.4) : 1 - ease((t - tStop) / 0.5)) : 0;
  f.o.position.set(x, 0, z); if (path.length > 1) f.o.rotation.y = hd; f.anim(t, w, dist);
}
// phone held up to film (right arm): pose override after the clip, eased in
const phoneMat = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0x9fc4ff, emissiveIntensity: 2.2 });
function holdPhone(f, k) {
  const B = f.bones; if (!B.RightArm) return;
  B.RightArm.rotation.x += -0.9 * k; B.RightArm.rotation.z += 0.25 * k; B.RightForeArm.rotation.x += -1.15 * k; B.RightHand.rotation.x += 0.35 * k;
  if (!f.phone) { f.phone = new THREE.Mesh(new THREE.BoxGeometry(7, 14, 0.8), phoneMat); f.phone.position.set(0, 9, 3); B.RightHand.add(f.phone); }
  f.phone.visible = k > 0.2;
}
const CROWD = [{ ghutra: "red", skin: 0 }, { kind: "woman", skin: 2 }, { ghutra: "white", beard: false, skin: 1 }, { ghutra: "red", robe: 0xe9e1cf, skin: 3 },
  { ghutra: "white", robe: 0xdedad2, skin: 2 }, { kind: "woman", skin: 0 }, { ghutra: "red", robe: 0x8a6a4a, skin: 1 }];
const crowd = CROWD.map((c, i) => { const f = makeGulf({ ...c, seed: i + 1 }); street.add(f.o); return f; });
const crowdSpots = [[-2.2, -3], [1.4, -4.2], [-0.4, -6.5], [3.2, -7.5], [-3.6, -8.8], [2.0, -10.5], [-1.5, -12]];
const leader = makeGulf({ kind: "officer", skin: 1, beard: false, seed: 9 }); scene.add(leader.o); leader.gesture = { t0: 8.9, t1: 11.6 };
const guests = [makeGulf({ ghutra: "white", seed: 11 }), makeGulf({ ghutra: "red", robe: 0xe8e0cc, skin: 2, seed: 12 })]; guests.forEach((g) => desert.add(g.o));

/* ================= shots ================= */
// camera keys: [t, pos, look]; eased between keys
function camAt(keys, t) { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1]; const k = ease((t - a[0]) / (b[0] - a[0]));
  return [new THREE.Vector3(...a[1]).lerp(new THREE.Vector3(...b[1]), k), new THREE.Vector3(...a[2]).lerp(new THREE.Vector3(...b[2]), k), lerp(a[3] ?? 32, b[3] ?? 32, k)]; }
const SHOTS = [
  { from: 0, to: 7.77, zone: "street", fog: 0.02, cam: [[0, [0.6, 1.6, 9], [0, 1.6, -8], 34], [7.77, [0.2, 1.7, 3.2], [0, 1.5, -8], 30]] },
  { from: 7.77, to: 12.49, zone: "street", fog: 0.022, aim: "leader", aimY: 0.25, cam: [[7.77, [1.6, 0.6, 3.6], [0, 1.9, -1], 30], [12.49, [0.9, 0.8, 2.6], [0, 2.0, -1], 27]] },
  { from: 12.49, to: 22.72, zone: "desert", fog: 0.012, cam: [[12.49, [296.5, 2.6, 11], [299.5, 1.0, -2], 34], [18.6, [302.5, 2.4, 8.5], [300, 1.0, -4], 32], [22.72, [304, 2.3, 5.2], [300.5, 0.9, -5.5], 30]] },
  { from: 22.72, to: 29.9, zone: "ruin", aim: "leader", aimK: 0.6, aimY: -0.3, fog: 0.026, cam: [[22.72, [0.8, 1.7, 1.5], [0, 1.5, -6], 30], [26.5, [1.2, 4.5, 4.5], [0, 0.8, -4], 32], [29.9, [2.0, 9.5, 9], [0, 0.6, -5], 34]] },
];

/* ================= post: fog glow -> bloom -> paint -> output ================= */
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }));
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.35, 0.6, 0.85); composer.addPass(bloom);
composer.addPass(new OutputPass());
const paint = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(W, H) }, uSeed: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}",
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uSeed; varying vec2 vUv;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){ vec2 px=1./uRes; vec3 m[4]; vec3 s[4];
    for(int k=0;k<4;k++){m[k]=vec3(0.);s[k]=vec3(0.);}
    const int R=3;
    for(int j=-R;j<=0;j++)for(int i=-R;i<=0;i++){ vec3 c;
      c=texture2D(tDiffuse,vUv+vec2(i,j)*px*1.8).rgb; m[0]+=c; s[0]+=c*c;
      c=texture2D(tDiffuse,vUv+vec2(-i,j)*px*1.8).rgb; m[1]+=c; s[1]+=c*c;
      c=texture2D(tDiffuse,vUv+vec2(i,-j)*px*1.8).rgb; m[2]+=c; s[2]+=c*c;
      c=texture2D(tDiffuse,vUv+vec2(-i,-j)*px*1.8).rgb; m[3]+=c; s[3]+=c*c; }
    float n=float((R+1)*(R+1)); float best=1e9; vec3 col=vec3(0.);
    for(int k=0;k<4;k++){ vec3 mu=m[k]/n; vec3 v=abs(s[k]/n-mu*mu); float sv=v.r+v.g+v.b; if(sv<best){best=sv;col=mu;} }
    vec3 orig=texture2D(tDiffuse,vUv).rgb;
    float l=dot(orig,vec3(.299,.587,.114));
    float gx=dot(texture2D(tDiffuse,vUv+vec2(px.x,0)).rgb-texture2D(tDiffuse,vUv-vec2(px.x,0)).rgb,vec3(.33));
    float gy=dot(texture2D(tDiffuse,vUv+vec2(0,px.y)).rgb-texture2D(tDiffuse,vUv-vec2(0,px.y)).rgb,vec3(.33));
    float edge=clamp(length(vec2(gx,gy))*3.2,0.,1.);
    col=mix(col,orig,edge*.45);              // keep 45% sharp on strong edges
    col*=1.-edge*.35;                         // dark ink on colour edges
    float lum=dot(col,vec3(.299,.587,.114));
    col=mix(col*vec3(.86,.92,1.08),col*vec3(1.06,1.0,.9),smoothstep(.15,.6,lum)); // cool shadows, warm lights
    col=mix(vec3(lum),col,.9);                // matte colour
    float g=h(vUv*uRes)*.06-.03; col+=g*smoothstep(.02,.2,lum); // paper grain, fixed to the frame
    vec2 q=vUv-.5; col*=1.-dot(q,q)*.9;       // vignette
    if(l<.03) col=orig;                       // keep near-black where rendered
    gl_FragColor=vec4(col,1.);}`,
}); composer.addPass(paint);

/* ================= 2D overlay: captions, title, marks, watermark ================= */
const ov = document.createElement("canvas"); ov.width = W; ov.height = H; const g2 = ov.getContext("2d");
const cairo = new FontFace("Cairo", "url(/assets/fonts/Cairo.ttf)", { weight: "200 1000" }); document.fonts.add(await cairo.load());
const taj = new FontFace("Tajawal", "url(/assets/fonts/Tajawal-Bold.ttf)"); document.fonts.add(await taj.load());
function overlay(t) {
  g2.clearRect(0, 0, W, H); g2.drawImage(renderer.domElement, 0, 0);
  g2.direction = "rtl";
  // caption (one spoken segment at a time), fade 0.15 s
  const c = TL.captions.find((x) => t >= x.s && t < x.e + 0.05);
  if (c) { const a = Math.min(1, (t - c.s) / 0.15, (c.e + 0.05 - t) / 0.15); g2.globalAlpha = Math.max(0, a);
    g2.font = "800 58px Cairo"; g2.textAlign = "center"; g2.lineJoin = "round"; g2.lineWidth = 10; g2.strokeStyle = "rgba(10,8,12,0.95)"; g2.fillStyle = "#fff4e2";
    g2.strokeText(c.text, W / 2, H * 0.885); g2.fillText(c.text, W / 2, H * 0.885); g2.globalAlpha = 1; }
  // date card at the open, years card on "42", place title at the end
  const card = (txt, sub, t0, t1) => { if (t < t0 || t > t1) return; const a = Math.min(1, (t - t0) / 0.4, (t1 - t) / 0.4);
    g2.globalAlpha = a; g2.textAlign = "center"; g2.font = "900 64px Tajawal"; g2.lineWidth = 9; g2.strokeStyle = "rgba(12,8,6,.9)"; g2.fillStyle = "#f2c27a";
    g2.strokeText(txt, W / 2, H * 0.16); g2.fillText(txt, W / 2, H * 0.16);
    if (sub) { g2.font = "700 36px Cairo"; g2.lineWidth = 7; g2.fillStyle = "#fff4e2"; g2.strokeText(sub, W / 2, H * 0.225); g2.fillText(sub, W / 2, H * 0.225); } g2.globalAlpha = 1; };
  card("20 أكتوبر 2011", "", 0.6, 3.6); card("1969 — 2011", "42 عاماً في الحكم", 9.3, 12.3); card("سرت", "مسقط رأسه", 28.6, 29.9);
  // watermark: corner badge + channel name (alpha <= 0.78) top-left, second straight mark inside the frame
  g2.globalAlpha = 0.74; g2.fillStyle = "rgba(15,10,8,.55)"; g2.beginPath(); g2.roundRect(34, 30, 300, 64, 14); g2.fill();
  g2.fillStyle = "#f2c27a"; g2.font = "800 34px Cairo"; g2.textAlign = "center"; g2.fillText("ما وراء الحكاية", 184, 74);
  g2.globalAlpha = 0.28; g2.font = "700 24px Cairo"; g2.fillStyle = "#ffffff"; g2.fillText("STORY BEYOND · ما وراء الحكاية", W - 260, H * 0.62);
  // illustration mark
  g2.globalAlpha = 0.55; g2.font = "600 22px Cairo"; g2.textAlign = "right"; g2.fillText("رسم توضيحي — إعادة تمثيل", W - 36, 64); g2.globalAlpha = 1;
  return ov.toDataURL("image/jpeg", 0.92).split(",")[1];
}

/* ================= renderAt ================= */
window.renderAt = (t) => {
  const sh = SHOTS.find((s) => t >= s.from && t < s.to) ?? SHOTS[SHOTS.length - 1];
  street.visible = sh.zone !== "desert"; ruin.visible = sh.zone === "ruin"; desert.visible = sh.zone === "desert";
  scene.fog.density = sh.fog;
  crowd.forEach((f) => (f.o.visible = sh.zone === "street" && sh.from === 0));
  leader.o.visible = sh.zone !== "street" || sh.from > 0;
  // street lamps flicker very slightly (seeded)
  lights.forEach((l, i) => (l.intensity = sh.zone === "ruin" ? (i % 2 ? 0 : 12) : 30 * (0.94 + 0.06 * vnoise(t * 3 + i * 9))));
  fires.forEach((l, i) => (l.intensity = 36 + 14 * vnoise(t * 7 + i * 13)));
  fireMat.uniforms.uT.value = t;
  smoke.forEach((m, i) => { m.position.set(-8 + ((hash(i) * 16 + t * 0.35 * (0.6 + hash(i + 4))) % 18), 3 + hash(i + 2) * 6 + t * 0.1, -8 - hash(i + 1) * 12); m.lookAt(camera.position); });
  // figures
  if (sh.from === 0) crowd.forEach((f, i) => {
    const sp = crowdSpots[i], walker = i % 2 === 0;
    poseG(f, t, { path: walker ? [sp, [sp[0] + (hash(i) - 0.5) * 2, sp[1] - 14]] : [sp], t0: 0.4 + i * 0.5 });
    if (!walker) f.o.rotation.y = (i === 3 ? 0.4 : Math.PI + (hash(i) - 0.5) * 0.8); // most watch down the street, one turns to the camera
  });
  if (sh.zone === "street" && sh.from > 0) { poseG(leader, t, { path: [[0, -1]] }); leader.o.rotation.y = 0.15; leader.talk = 0; }
  if (sh.zone === "desert") {
    leader.o.parent !== desert && desert.add(leader.o);
    poseG(leader, t, { path: [[-6, 4], [-1.4, -3.6]], t0: 12.6 });
    poseG(guests[0], t, { path: [[9, 3], [2.6, -3.4]], t0: 18.9 });
    poseG(guests[1], t, { path: [[11, 4.5], [3.8, -4.2]], t0: 19.3 });
    if (t > 12.6 + 9.3 / GV + 0.3) leader.o.rotation.y = Math.atan2(2.6 - -1.4, -3.4 - -3.6);
  } else if (leader.o.parent !== scene) scene.add(leader.o);
  if (sh.zone === "ruin") { poseG(leader, t, { path: [[0.4, -2], [0, -4.2]], t0: 22.8 }); }
  // camera
  const [p, look0, fov] = camAt(sh.cam, t); let look = look0;
  if (sh.aim) { const hp = new THREE.Vector3(); const fig = sh.aim === "leader" ? leader : null; fig.o.updateMatrixWorld(true); fig.head.getWorldPosition(hp); hp.y -= 0.45; hp.y += sh.aimY ?? 0.2; look = look0.clone().lerp(hp, sh.aimK ?? 1); } camera.position.copy(p); camera.lookAt(look); camera.fov = fov; camera.updateProjectionMatrix();
  // warm fill from the camera side, a couple of metres ahead (no black near side at night)
  const dir = look.clone().sub(p).normalize(); faceFill.position.copy(p).addScaledVector(dir, 2.2).add(V(0.6, 0.3, 0)); faceFill.intensity = sh.zone === "street" ? 2.5 : 1.2;
  moon.position.copy(p).add(V(-40, 22, -60)); moon.target.position.copy(p).addScaledVector(dir, 12); moon.target.updateMatrixWorld();
  paint.uniforms.uSeed.value = 0;
  composer.render();
  return overlay(t);
};
window.GEAR_COUNT = 0;
window.READY = true;
