// Story Beyond 3D (approved v2 look): plays a shot plan (the repo's plan.json from tools/plan.py) as painted 3D scenes
// with friendly cartoon Gulf characters, eased camera moves, gold cards, English captions and the channel watermark.
// Page contract for scripts/render.py: window.TIMELINE, window.READY, window.renderAt(t) -> base64 JPEG. Deterministic.
// URL: /src/story.html?v=<stem>  reads /videos/<stem>/plan.json and /videos/<stem>/captions.json
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { makeGulf } from "./gulf.js";

const W = 1920, H = 1080, FPS = 30;
const stem = new URLSearchParams(location.search).get("v");
const PLAN = (await (await fetch(`/videos/${stem}/plan.json`)).json()).plan;
const CAPS = await (await fetch(`/videos/${stem}/captions.json`)).json(); // [{s,e,text}] English
window.TIMELINE = { fps: FPS, duration: PLAN.duration };

/* ---------- deterministic helpers ---------- */
function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const hash = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const vnoise = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i) * (1 - u) + hash(i + 1) * u; };
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------- renderer, lights, sky ---------- */
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.75;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 3000);
const hdr = await new RGBELoader().loadAsync("/assets/hdri/dikhololo_night.hdr"); hdr.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = hdr; scene.environmentIntensity = 0.3;
scene.fog = new THREE.FogExp2(0x3a3048, 0.012);
const SKY = { day: [[.62, .42, .30], [.16, .30, .62]], golden: [[.72, .40, .22], [.18, .2, .42]], dawn: [[.66, .44, .40], [.14, .18, .40]], night: [[.10, .09, .14], [.01, .02, .06]], smoke: [[.42, .30, .26], [.16, .14, .18]] };
const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { uLo: { value: new THREE.Color() }, uHi: { value: new THREE.Color() }, uStars: { value: 0 }, uMoon: { value: V(-0.55, 0.32, -0.77).normalize() } },
  vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
  fragmentShader: `varying vec3 vD; uniform vec3 uLo,uHi,uMoon; uniform float uStars;
    float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
    void main(){ float y=max(vD.y,0.); vec3 c=mix(uLo,uHi,pow(y,.42)); c+=uLo*.4*exp(-y*7.);
      vec3 g=floor(vD*900.); c+=vec3(.75,.8,1.)*step(.9985,h(g))*smoothstep(.05,.35,y)*uStars;
      float md=dot(vD,uMoon); c+=vec3(.9,.92,1.)*smoothstep(.9994,.99965,md)*uStars; gl_FragColor=vec4(c,1.); }` });
const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 48, 24), skyMat); scene.add(sky);
const sun = new THREE.DirectionalLight(0xffd2a0, 1.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 220 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(0x8a7fb0, 0x4a3020, 0.75); scene.add(hemi);
const faceFill = new THREE.PointLight(0xffc89a, 2, 14, 2); scene.add(faceFill);
const LIGHT = { day: { sun: 0xfff0d8, si: 2.2, hemi: 0.9, exp: 1.6, stars: 0, fog: 0x9a8f9a }, golden: { sun: 0xffb070, si: 1.9, hemi: 0.75, exp: 1.75, stars: 0, fog: 0x6a4a48 },
  dawn: { sun: 0xffc0a0, si: 1.5, hemi: 0.7, exp: 1.75, stars: 0.3, fog: 0x5a4a58 }, night: { sun: 0x9db4ff, si: 0.9, hemi: 0.45, exp: 1.6, stars: 1, fog: 0x1a1d2b },
  smoke: { sun: 0xffa070, si: 1.2, hemi: 0.6, exp: 1.6, stars: 0, fog: 0x4a3a36 } };

/* ---------- materials and assets ---------- */
const tl = new THREE.TextureLoader();
const texCache = {};
function tex(name, rx, ry, color) { const t = tl.load(`/assets/tex/${name}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; if (color) t.colorSpace = THREE.SRGBColorSpace; return t; }
function pbr(name, rx, ry, tint = 0xffffff) { return new THREE.MeshStandardMaterial({ map: tex(name + "_Diffuse", rx, ry, true), normalMap: tex(name + "_nor_gl", rx, ry), roughnessMap: tex(name + "_Rough", rx, ry), color: tint }); }
const M = (c, r = 0.85, x = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...x });
const gltf = new GLTFLoader(); const loadG = (p) => new Promise((res, rej) => gltf.load(p, res, undefined, rej));
const [lanternG, barrierG, barrelG, carG, stoveG, lampG, crateG] = await Promise.all(["Lantern_01", "concrete_road_barrier", "Barrel_01", "covered_car", "barrel_stove", "street_lamp_01", "wooden_crate_01"].map((n) => loadG(`/assets/models/${n}/${n}.gltf`)));
const prop = (g, s = 1) => { const o = g.scene.clone(true); o.scale.setScalar(s); o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
const box = (w, h, d, m, x, y, z, parent) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; parent.add(b); return b; };
function canvasTex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

/* ---------- fire, smoke, flags (shared fx) ---------- */
const fireMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uT: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
  fragmentShader: `varying vec2 vUv; uniform float uT; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
    void main(){vec2 uv=vUv; float f=fbm(vec2(uv.x*3.,uv.y*2.-uT*2.6)); float s=smoothstep(.5,.0,abs(uv.x-.5)*(1.3+uv.y*1.6))*smoothstep(1.,.15,uv.y);
      float k=clamp(s*(f*1.7)-uv.y*.45,0.,1.); vec3 c=mix(vec3(.75,.12,.02),vec3(1.,.62,.18),k); c=mix(c,vec3(1.,.9,.6),smoothstep(.75,1.,k)); gl_FragColor=vec4(c,k);}` });
function fireAt(parent, x, z, s, withStove = true) {
  const g = new THREE.Group(); if (withStove) g.add(prop(stoveG));
  for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.9 * s, 1.6 * s), fireMat); p.position.y = (withStove ? 0.95 : 0) + 0.8 * s * 0.5; p.rotation.y = (i * Math.PI) / 3; g.add(p); }
  const pl = new THREE.PointLight(0xff8a3a, 30 * s, 14 * s, 2); pl.position.y = 1.6; g.add(pl); g.userData.light = pl;
  g.position.set(x, 0, z); parent.add(g); return g;
}
const smokeMat = new THREE.MeshBasicMaterial({ color: 0x2a2a30, transparent: true, opacity: 0.35, depthWrite: false });
const FLAGS = { kuwait: ["#007a3d", "#fff", "#ce1126"], oman: ["#fff", "#db161b", "#008000"], saudi: ["#006c35", "#006c35", "#006c35"], uae: ["#00732f", "#fff", "#000"], qatar: ["#8a1538", "#8a1538", "#fff"], bahrain: ["#ce1126", "#ce1126", "#fff"], plain: ["#e8e2d0", "#e8e2d0", "#e8e2d0"] };
const flagTex = (k) => canvasTex(120, 72, (g) => { const c = FLAGS[k] ?? FLAGS.plain; for (let i = 0; i < 3; i++) { g.fillStyle = c[i]; g.fillRect(0, i * 24, 120, 24); } });

/* ================= sets (built once; zones far apart) ================= */
const ZONES = {};
// CITY (x=0): street along z, buildings both sides, lamps, cars, palms, mosque, towers
{ const g = new THREE.Group(); scene.add(g); ZONES.city = g; const r0 = rng(7);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(14, 160), pbr("road_damaged", 3, 34, 0x8a8478)); road.rotation.x = -Math.PI / 2; road.receiveShadow = true; g.add(road);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), pbr("aerial_sand", 60, 60, 0xb8986a)); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; ground.receiveShadow = true; g.add(ground);
  const walkMat = pbr("damaged_plaster", 2, 40, 0x9b8f7e); for (const sx of [-1, 1]) box(4, 0.18, 160, walkMat, sx * 9, 0.09, 0, g);
  const winDark = M(0x0b0c10, 0.4);
  const building = (L, h) => { const b = new THREE.Group(); const mat = pbr(r0() < 0.5 ? "white_stucco_02" : "damaged_plaster", L / 3, h / 3, new THREE.Color().setHSL(0.09, 0.3, 0.6 + r0() * 0.15));
    box(L, h, 8, mat, 0, h / 2, 0, b); box(L + 0.2, 0.5, 8.2, mat, 0, h + 0.25, 0, b);
    const floors = Math.floor(h / 3.2), cols = Math.max(2, Math.floor(L / 2.6));
    for (let f = 0; f < floors; f++) for (let c = 0; c < cols; c++) { const lit = r0() < 0.22, wx = -L / 2 + (c + 0.5) * (L / cols), wy = 1.9 + f * 3.2;
      box(1.1, 1.6, 0.25, lit ? M(0x1a120a, 0.5, { emissive: 0xffa95a, emissiveIntensity: 0.9 + r0() * 0.8 }) : winDark, wx, wy, 3.94, b); box(1.35, 0.12, 0.3, mat, wx, wy - 0.86, 4.0, b);
      if (r0() < 0.22) box(0.8, 0.5, 0.45, M(0xbdb8ad, 0.6), wx + 0.9, wy - 0.5, 4.2, b); }
    box(1.4, 2.3, 0.3, M(0x2b1d12, 0.8), r0() * 2 - 1, 1.15, 3.95, b); return b; };
  for (const sx of [-1, 1]) { let z = -75; while (z < 75) { const L = 7 + r0() * 6, h = 7 + r0() * 9; const b = building(L, h); b.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2; b.position.set(sx * 15, 0, z + L / 2); g.add(b); z += L + 0.6; } }
  for (let i = 0; i < 8; i++) { const z = -56 + i * 16, sx = i % 2 ? 1 : -1; const l = prop(lampG); l.position.set(sx * 7.3, 0.18, z); l.rotation.y = sx > 0 ? Math.PI : 0; g.add(l); }
  for (let i = 0; i < 5; i++) { const c = prop(carG); c.position.set((i % 2 ? 1 : -1) * 5.6, 0, -40 + i * 18); c.rotation.y = i % 2 ? 0.05 : Math.PI - 0.07; g.add(c); }
  for (let i = 0; i < 8; i++) { const b = prop(i % 3 ? barrelG : crateG); b.position.set((i % 2 ? 1 : -1) * (7.6 + hash(i) * 0.8), 0.18, -26 + i * 6.5); b.rotation.y = hash(i + 3) * 6; g.add(b); }
  const lamps = []; for (let i = 0; i < 4; i++) { const pl = new THREE.PointLight(0xffa860, 25, 26, 2); pl.position.set((i % 2 ? 1 : -1) * 6.3, 6.2, -24 + i * 16); g.add(pl); lamps.push(pl); } g.userData.lamps = lamps;
  // palms (leaf-by-leaf), mosque, far towers
  const palm = (x, z, h) => { const p = new THREE.Group(); const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, h, 8, 6), M(0x6b4a2a, 0.9)); trunk.position.y = h / 2; p.add(trunk);
    for (let i = 0; i < 18; i++) { const a = i * 2.39996, droop = 0.25 + (i / 18) * 0.9; const f = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2.6, 4, 1), M(0x3f7a2c, 0.8)); f.scale.z = 0.12; f.position.set(Math.cos(a) * 0.9, h - 0.2 - droop * 0.4, Math.sin(a) * 0.9); f.rotation.set(Math.sin(a) * (1.2 + droop), -a, -Math.cos(a) * (1.2 + droop)); p.add(f); }
    p.position.set(x, 0, z); return p; };
  const palms = new THREE.Group(); g.add(palms); g.userData.palms = palms; for (let i = 0; i < 10; i++) palms.add(palm((i % 2 ? 1 : -1) * 10.6, -60 + i * 13, 6 + (i % 3)));
  const mosque = new THREE.Group(); g.add(mosque); g.userData.mosque = mosque; const mm = pbr("white_stucco_02", 3, 3, 0xefe6d2);
  box(14, 7, 14, mm, 0, 3.5, 0, mosque); const dome = new THREE.Mesh(new THREE.SphereGeometry(5.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M(0x3fb8b0, 0.5)); dome.position.y = 7; mosque.add(dome);
  const min = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 22, 16), mm); min.position.set(8.5, 11, 0); mosque.add(min); mosque.position.set(-30, 0, -70);
  const towers = new THREE.Group(); g.add(towers); g.userData.towers = towers; for (let i = 0; i < 7; i++) box(8, 25 + hash(i) * 45, 8, M(0x9fb0c4, 0.3, { metalness: 0.4 }), -60 + i * 18, 0, -160 - hash(i + 4) * 30, towers).position.y = (25 + hash(i) * 45) / 2;
  // war dressing
  const war = new THREE.Group(); g.add(war); g.userData.war = war;
  for (let i = 0; i < 7; i++) { const b = prop(barrierG); b.position.set(-4.5 + i * 1.5, 0, -12 - hash(i + 9) * 1.5); b.rotation.y = (hash(i + 2) - 0.5) * 0.6; war.add(b); }
  const fires = [fireAt(war, -3.2, -7, 1.6), fireAt(war, 4.1, -15, 1.9)]; g.userData.fires = fires;
}
// DESERT (x=400): dunes, Bedouin tent, oil wells, border sign
{ const g = new THREE.Group(); g.position.x = 400; scene.add(g); ZONES.desert = g;
  const sg = new THREE.PlaneGeometry(400, 400, 160, 160); const p = sg.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), d = Math.hypot(x, y); p.setZ(i, (Math.sin(x * 0.07 + y * 0.03) * 1.6 + Math.sin(x * 0.021 - y * 0.05) * 2.4) * Math.min(1, Math.max(0, (d - 16) / 30))); }
  sg.computeVertexNormals(); const sand = new THREE.Mesh(sg, pbr("aerial_sand", 60, 60, 0xd2ae7e)); sand.rotation.x = -Math.PI / 2; sand.receiveShadow = true; g.add(sand);
  const track = new THREE.Mesh(new THREE.PlaneGeometry(6, 300), pbr("road_damaged", 1.5, 60, 0xb8986c)); track.rotation.x = -Math.PI / 2; track.position.set(0, 0.02, 0); track.rotation.z = Math.PI / 2; g.add(track); g.userData.road = track;
  // rocks and dry shrubs scattered over the dunes: landmarks, so camera moves read as motion (plain night sand looked still)
  { const hgt = (x, z) => { const y = -z, d = Math.hypot(x, y); return (Math.sin(x * 0.07 + y * 0.03) * 1.6 + Math.sin(x * 0.021 - y * 0.05) * 2.4) * Math.min(1, Math.max(0, (d - 16) / 30)); };
    const rr = rng(4242), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const rocks = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), M(0x7d6450, 0.95), 700), bush = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), M(0x5a5230, 1), 260);
    for (const [im, N, s0, s1] of [[rocks, 700, 0.15, 0.9], [bush, 260, 0.25, 0.6]]) for (let i = 0; i < N; i++) { let x, z;
      do { x = (rr() - 0.5) * 300; z = (rr() - 0.5) * 300; } while (Math.abs(z) < 4 || (Math.abs(x) < 5.5 && Math.abs(z) < 40) || (Math.abs(x) < 11 && z > -20 && z < -4));
      const sc = s0 + rr() * (s1 - s0); e.set(rr() * 3, rr() * 6, rr() * 3); q.setFromEuler(e);
      m4.compose(V(x, hgt(x, z) + sc * 0.25, z), q, V(sc * (0.8 + rr() * 0.6), sc * (im === bush ? 0.7 : 0.45), sc * (0.8 + rr() * 0.6))); im.setMatrixAt(i, m4); }
    rocks.receiveShadow = bush.receiveShadow = true; g.add(rocks, bush); }
  // tent (only with props tent / majlis) at z=-10
  const tent = new THREE.Group(); g.add(tent); g.userData.tent = tent; tent.position.set(0, 0, -12);
  const weave = canvasTex(512, 512, (c) => { const r = rng(3); for (let y = 0; y < 512; y += 4) { const b = 34 + r() * 22; c.fillStyle = `rgb(${b + 26},${b + 14},${b + 2})`; c.fillRect(0, y, 512, 4); } for (let y = 0; y < 512; y += 64) { c.fillStyle = "rgba(150,110,60,.55)"; c.fillRect(0, y, 512, 6); } });
  weave.wrapS = weave.wrapT = THREE.RepeatWrapping; weave.repeat.set(4, 2); const cloth = M(0xffffff, 0.95, { map: weave, side: THREE.DoubleSide });
  const tg = new THREE.PlaneGeometry(16, 9, 48, 24); const tp = tg.attributes.position;
  for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), y = tp.getY(i); const ridge = Math.abs(Math.sin(((x + 8) / 16) * Math.PI * 3)); const sag = y > 0 ? (y / 4.5) ** 1.3 * 1.3 : (-y / 4.5) ** 1.3 * 0.3; tp.setZ(i, 2.0 + Math.pow(ridge, 4) * 0.7 - sag); }
  tg.computeVertexNormals(); const roof = new THREE.Mesh(tg, cloth); roof.rotation.x = -Math.PI / 2; roof.castShadow = true; tent.add(roof);
  for (const [px, pz, h] of [[-8, 4.5, 1.7], [-2.67, 4.5, 1.7], [2.67, 4.5, 1.7], [8, 4.5, 1.7], [-5.33, 0, 2.7], [0, 0, 2.7], [5.33, 0, 2.7]]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, h, 8), M(0x5a3e22)); pole.position.set(px, h / 2, pz); tent.add(pole); }
  const rugTex = canvasTex(256, 256, (c) => { c.fillStyle = "#7a1622"; c.fillRect(0, 0, 256, 256); c.strokeStyle = "#c79a3a"; c.lineWidth = 10; c.strokeRect(14, 14, 228, 228); c.fillStyle = "#1f2a5a"; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(128, 40 + i * 30); c.lineTo(160, 55 + i * 30); c.lineTo(128, 70 + i * 30); c.lineTo(96, 55 + i * 30); c.fill(); } });
  for (const x of [-3.5, 0, 3.5]) { const rug = new THREE.Mesh(new THREE.PlaneGeometry(3, 4.2), M(0xffffff, 1, { map: rugTex })); rug.rotation.x = -Math.PI / 2; rug.position.set(x, 0.02, 0.5); tent.add(rug); }
  for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.9, 4, 12), M(0x8c2a1c, 0.9)); c.rotation.z = Math.PI / 2; c.position.set(-6 + i * 1.5, 0.25, -4); tent.add(c); }
  for (const x of [-4, 0, 4]) { const l = prop(lanternG, 1.6); l.position.set(x, 0.02, 1.2); tent.add(l); const pl = new THREE.PointLight(0xffa04a, 14, 9, 2); pl.position.set(x, 0.6, 1.2); tent.add(pl); }
  // oil wells (derrick lattice + flame), border sign
  const wells = new THREE.Group(); g.add(wells); g.userData.wells = wells; const steel = M(0x3a3632, 0.6, { metalness: 0.6 });
  for (let i = 0; i < 3; i++) { const d = new THREE.Group(); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 12, 6), steel); leg.position.set(a * 0.9, 6, b * 0.9); leg.rotation.set(-b * 0.07, 0, a * 0.07); d.add(leg); }
    for (let k = 1; k < 6; k++) box(1.9 - k * 0.22, 0.08, 0.08, steel, 0, k * 2, 0.9 - k * 0.07, d); d.position.set(-24 + i * 22, 0, -40 - i * 8); wells.add(d); fireAt(d, 0, 0, 3.5, false).position.y = 12; }
  const sign = new THREE.Group(); g.add(sign); g.userData.sign = sign; box(0.12, 2.8, 0.12, steel, -1.2, 1.4, 0, sign); box(0.12, 2.8, 0.12, steel, 1.2, 1.4, 0, sign); box(3, 1.1, 0.08, M(0xe8e2d0, 0.6), 0, 2.4, 0, sign); sign.position.set(7, 0, -4);
}
// INTERIOR (x=800): majlis/office (room), council hall, palace
{ const g = new THREE.Group(); g.position.x = 800; scene.add(g); ZONES.interior = g;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), pbr("damaged_plaster", 6, 5, 0xb89a72)); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; g.add(floor);
  const wall = pbr("white_stucco_02", 8, 2, 0xe8d9bc); box(40, 9, 0.4, wall, 0, 4.5, -10, g); box(0.4, 9, 30, wall, -20, 4.5, 5, g); box(0.4, 9, 30, wall, 20, 4.5, 5, g);
  for (let i = -3; i <= 3; i++) { const arch = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.18, 8, 24, Math.PI), M(0xc79a5a, 0.6)); arch.position.set(i * 5, 4.6, -9.75); g.add(arch); box(0.4, 4.6, 0.4, M(0xc79a5a, 0.6), i * 5 - 1.6, 2.3, -9.75, g); box(0.4, 4.6, 0.4, M(0xc79a5a, 0.6), i * 5 + 1.6, 2.3, -9.75, g);
    box(2.6, 3.8, 0.05, M(0x2a3a5a, 0.5), i * 5, 2.5, -9.78, g); }
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), M(0x8a1f2b, 0.95)); rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.02, -2); g.add(rug);
  const border = new THREE.Mesh(new THREE.RingGeometry(0, 0.01, 4), M(0)); g.add(border);
  const table = new THREE.Group(); g.add(table); g.userData.table = table; box(9, 0.15, 2.4, M(0x5a3a22, 0.5), 0, 1.0, -3, table); for (const [a, b] of [[-4.2, -1], [4.2, -1], [-4.2, 1], [4.2, 1]]) box(0.15, 1, 0.15, M(0x4a2e1a), a, 0.5, -3 + b, table);
  for (let i = 0; i < 6; i++) box(0.5, 0.02, 0.7, M(0xf4f0e6, 0.8), -3 + i * 1.2, 1.09, -3 + (i % 2 ? 0.3 : -0.3), table); // documents
  const chairs = new THREE.Group(); g.add(chairs); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const c = new THREE.Group(); box(0.6, 0.08, 0.6, M(0x6a3a2a), 0, 0.55, 0, c); box(0.6, 0.9, 0.08, M(0x6a3a2a), 0, 1.0, -s * 0.3, c); c.position.set(-3.6 + i * 1.2, 0, -3 + s * 1.7); chairs.add(c); } g.userData.chairs = chairs;
  for (let i = 0; i < 10; i++) { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.0, 4, 12), M(0x2c5a4a, 0.9)); c.rotation.z = Math.PI / 2; c.position.set(-13 + i * 2.9, 0.28, -9.3); g.add(c); }
  const mapWall = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.4), M(0xe8d9b0, 0.8)); mapWall.position.set(0, 4.2, -9.7); g.add(mapWall); g.userData.mapWall = mapWall;
  const throne = new THREE.Group(); g.add(throne); g.userData.throne = throne; box(1.6, 0.6, 1.2, M(0x8a1f2b), 0, 0.3, -7.5, throne); box(1.6, 2.4, 0.25, M(0xc8a43c, 0.3, { metalness: 0.8 }), 0, 1.4, -8.1, throne);
  const flags = new THREE.Group(); g.add(flags); g.userData.flags = flags;
  const ll = []; for (const x of [-12, -4, 4, 12]) { const l = prop(lanternG, 1.4); l.position.set(x, 0, -8.8); g.add(l); const pl = new THREE.PointLight(0xffb060, 18, 16, 2); pl.position.set(x, 3.2, -6); g.add(pl); ll.push(pl); }
  const win = new THREE.RectAreaLight(0xffd8a0, 2, 4, 6); g.add(win);
}
// SEA (x=1200): water, dhows, warships
{ const g = new THREE.Group(); g.position.x = 1200; scene.add(g); ZONES.sea = g;
  const wm = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uC: { value: new THREE.Color(0x1f6f8b) }, uL: { value: 1 } }, fog: false,
    vertexShader: "uniform float uT; varying vec3 vP; void main(){ vec3 p=position; p.z+=sin(p.x*.3+uT*1.2)*.25+cos(p.y*.25+uT)*.25; vP=p; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",
    fragmentShader: "uniform vec3 uC; uniform float uT; uniform float uL; varying vec3 vP; void main(){ float s=.5+.5*sin(vP.x*1.7+vP.y*1.3+uT*2.); vec3 c=uC*(.75+.35*s); c+=vec3(.9,.8,.6)*pow(s,24.)*.4; c*=uL; gl_FragColor=vec4(c,1.); }" });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(800, 800, 200, 200), wm); water.rotation.x = -Math.PI / 2; water.position.y = -0.6; g.add(water); g.userData.water = wm;
  // wooden jetty where the cast stands (without it they walked on the water); water sits 0.6 m lower so waves never break through
  { const wood = M(0x8a5a32, 0.85), dark = M(0x5a3a1e, 0.9); box(20, 0.3, 16, wood, 0, -0.15, 2, g);
    for (let i = -10; i <= 10; i += 1.25) box(0.08, 0.02, 16, dark, i, 0.005, 2, g); // plank lines
    for (const x of [-9.8, -4.9, 0, 4.9, 9.8]) for (const z of [-5.8, 9.8]) box(0.35, 2.2, 0.35, dark, x, -1, z, g); // piles
    for (const x of [-9.8, 0, 9.8]) box(0.15, 1, 0.15, dark, x, 0.5, -5.8, g); box(19.6, 0.12, 0.12, dark, 0, 1, -5.8, g); } // low rail on the sea side
  const dhow = () => { const d = new THREE.Group(); const hull = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 0.6, 9, 12, 1, false, 0, Math.PI), M(0x7a4a26, 0.8)); hull.rotation.set(0, 0, Math.PI / 2); hull.rotation.x = Math.PI; hull.position.y = 0.9; d.add(hull);
    box(8.6, 0.12, 2.4, M(0x9a6a3a), 0, 0.95, 0, d); const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 9, 8), M(0x5a3e22)); mast.position.y = 5.4; d.add(mast);
    const sail = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([V(-4, 3, 0), V(3.5, 9, 0), V(2.6, 1.6, 0)]), M(0xf2e6cc, 0.9, { side: THREE.DoubleSide })); sail.geometry.computeVertexNormals(); d.add(sail); return d; };
  const dhows = []; for (let i = 0; i < 4; i++) { const d = dhow(); d.position.set(-14 + i * 10, 0, -6 - i * 7); d.rotation.y = 0.3 * i; g.add(d); dhows.push(d); } g.userData.dhows = dhows;
  const ships = new THREE.Group(); ships.position.y = -0.6; g.add(ships); g.userData.ships = ships; for (let i = 0; i < 2; i++) { const s = new THREE.Group(); box(22, 3, 4, M(0x6a7078, 0.5), 0, 1.4, 0, s); box(6, 4, 3, M(0x7a8088, 0.5), -2, 4.5, 0, s); s.position.set(-30 + i * 40, 0, -60 - i * 20); ships.add(s); }
}
// MAP (x=-4000): Natural Earth countries, Arabic labels, arrows, pins
// CAVE (x=1600): rock dome, stalactites, still underground pool, skylight beams (great-cori, horror line)
{ const g = new THREE.Group(); g.position.x = 1600; scene.add(g); ZONES.cave = g; const r = rng(91);
  const rockM = M(0x5a4a3c, 0.95, { flatShading: true }); const darkRock = M(0x3a2f27, 0.95, { flatShading: true });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80, 60, 60), pbr("damaged_plaster", 8, 8, 0x6a5848)); const fp = floor.geometry.attributes.position;
  for (let i = 0; i < fp.count; i++) { const x = fp.getX(i), y = fp.getY(i), d = Math.hypot(x, y + 8); fp.setZ(i, (vnoise(x * 0.3 + 3) * 0.5 + vnoise(y * 0.27 + 9) * 0.5) * 0.6 * Math.min(1, d / 6)); }
  floor.geometry.computeVertexNormals(); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; g.add(floor);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(30, 72, 36, 0, Math.PI * 2, 0, Math.PI * 0.52), rockM); const dp = dome.geometry.attributes.position;
  for (let i = 0; i < dp.count; i++) { const v = V(dp.getX(i), dp.getY(i), dp.getZ(i)); const n = 1 + (vnoise(v.x * 0.21 + v.y * 0.13) - 0.5) * 0.22 + (vnoise(v.z * 0.37 - v.y * 0.29 + 40) - 0.5) * 0.12; v.multiplyScalar(n); v.y *= 0.62; dp.setXYZ(i, v.x, v.y, v.z); }
  dome.geometry.computeVertexNormals(); dome.material.side = THREE.BackSide; dome.receiveShadow = true; g.add(dome);
  for (let i = 0; i < 90; i++) { const a = r() * Math.PI * 2, rad = 3 + r() * 22, h = 0.8 + r() * 3.6; const st = new THREE.Mesh(new THREE.ConeGeometry(0.15 + r() * 0.35, h, 7), i % 3 ? rockM : darkRock);
    st.position.set(Math.cos(a) * rad, 18.4 * Math.sqrt(Math.max(0.05, 1 - (rad / 30) ** 2)) - h / 2 + 0.3, Math.sin(a) * rad - 4); st.rotation.x = Math.PI; g.add(st); }
  for (let i = 0; i < 40; i++) { const a = r() * Math.PI * 2, rad = 12 + r() * 14, h = 0.5 + r() * 2.4; const sm = new THREE.Mesh(new THREE.ConeGeometry(0.2 + r() * 0.45, h, 7), rockM);
    sm.position.set(Math.cos(a) * rad, h / 2, Math.sin(a) * rad - 4); sm.castShadow = sm.receiveShadow = true; g.add(sm); }
  for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6 + r() * 1.6, 0), darkRock); b.position.set((r() - 0.5) * 36, 0.3, -6 - r() * 18); b.rotation.set(r() * 3, r() * 3, r() * 3); b.castShadow = b.receiveShadow = true; g.add(b); }
  const pool = new THREE.Mesh(new THREE.CircleGeometry(7, 48), M(0x0b2530, 0.08, { metalness: 0.6 })); pool.rotation.x = -Math.PI / 2; pool.scale.set(1.6, 1, 1); pool.position.set(-3, 0.06, -11); g.add(pool); g.userData.pool = pool;
  const beamM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: "varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader: "varying vec2 vUv; void main(){ float a=0.07*smoothstep(0.0,0.55,vUv.y)*(0.55+0.45*sin(vUv.x*6.2832*3.0)*0.5+0.5*0.45); gl_FragColor=vec4(0.72,0.82,1.0,a); }" });
  const beams = new THREE.Group(); g.add(beams); g.userData.beams = beams;
  for (const [x, z] of [[-6, -6], [4, -9], [9, -2]]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.7, 19, 24, 1, true), beamM); b.position.set(x, 9.3, z); b.rotation.z = 0.08; beams.add(b);
    const sp = new THREE.SpotLight(0xbfd4ff, 60, 40, 0.28, 0.6, 1.6); sp.position.set(x, 19, z); sp.target.position.set(x + 1.2, 0, z); beams.add(sp, sp.target); }
  const warm = []; for (const [x, z] of [[-2.5, 2], [2.5, 1]]) { const pl = new THREE.PointLight(0xffa860, 10, 14, 2); pl.position.set(x, 1.4, z); g.add(pl); warm.push(pl); } g.userData.warm = warm;
}
// desert pit (props "pit"): a dark sinkhole opening with a rocky rim, for cave-mouth shots
{ const pit = new THREE.Group(); ZONES.desert.add(pit); ZONES.desert.userData.pit = pit; pit.position.set(0, 0, -7); const r = rng(5);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(3.2, 40), new THREE.MeshBasicMaterial({ color: 0x050403 })); hole.rotation.x = -Math.PI / 2; hole.position.y = 0.05; hole.scale.set(1.3, 1, 1); pit.add(hole);
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.35 + r() * 0.55, 0), M(0x7a6650, 0.95, { flatShading: true })); b.position.set(Math.cos(a) * 4.3, 0.15, Math.sin(a) * 3.3); b.rotation.set(r() * 3, r() * 3, 0); b.castShadow = b.receiveShadow = true; pit.add(b); }
}
const MAPZ = new THREE.Group(); MAPZ.position.set(-4000, 0, 0); scene.add(MAPZ); ZONES.map = MAPZ;
const geoJ = await (await fetch("/assets/geo/countries.json")).json(); const UNIT = 4, LAT0 = 25, CL = Math.cos((LAT0 * Math.PI) / 180);
const P = (ll) => [ll[0] * CL * UNIT, -ll[1] * UNIT];
const countryMats = {}; const labels = [];
{ const sea = new THREE.Mesh(new THREE.PlaneGeometry(4000, 3000), M(0x4f86a8, 0.9)); sea.rotation.x = -Math.PI / 2; sea.position.y = -0.05; MAPZ.add(sea);
  for (const f of geoJ.features) { const iso = f.properties.iso; const mat = M(0xe4d2a4, 0.95); countryMats[iso] = mat; const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    for (const poly of polys) { const sh = new THREE.Shape(poly[0].map((c) => { const [x, z] = P(c); return new THREE.Vector2(x, -z); }));
      for (const hole of poly.slice(1)) sh.holes.push(new THREE.Path(hole.map((c) => { const [x, z] = P(c); return new THREE.Vector2(x, -z); })));
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.25, bevelEnabled: false }), mat); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; MAPZ.add(m);
      const edge = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 30), new THREE.LineBasicMaterial({ color: 0x3a2a20 })); edge.rotation.x = -Math.PI / 2; edge.position.y = 0.01; MAPZ.add(edge); }
    if (f.properties.ar) labels.push(f); }
}
const labelSprite = (txt, scale = 1, col = "#2a1d14") => { const t = canvasTex(512, 128, (g) => { g.font = "800 64px Cairo"; g.textAlign = "center"; g.direction = "rtl"; g.lineWidth = 10; g.strokeStyle = "rgba(255,248,230,.9)"; g.strokeText(txt, 256, 84); g.fillStyle = col; g.fillText(txt, 256, 84); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.scale.set(6 * scale, 1.5 * scale, 1); s.renderOrder = 10; return s; };
const mapLabels = new THREE.Group(); MAPZ.add(mapLabels);

/* ================= characters (pools per role) ================= */
const ROLE = { man: { kind: "man", ghutra: "white" }, man_red: { kind: "man", ghutra: "red" }, woman: { kind: "woman" }, kid: { kind: "kid" }, elder: { kind: "elder" },
  soldier: { kind: "soldier", beard: false }, officer: { kind: "officer", beard: false }, diplomat: { kind: "diplomat", beard: false }, worker: { kind: "worker", beard: false }, nurse: { kind: "nurse", beard: false } };
const pools = {}; const used = new Set();
function person(role, idx) { const key = role + idx; if (!pools[key]) { const f = makeGulf({ ...(ROLE[role] ?? ROLE.man), skin: idx % 4, seed: idx * 3 + role.length, robe: [0xf3efe6, 0xe9e1cf, 0xdedad2, 0xf6f2ea][idx % 4] }); scene.add(f.o); pools[key] = f; } used.add(key); return pools[key]; }

/* ================= shots ================= */
const SHOTS = PLAN.shots;
const zoneOf = (s) => (s.set === "map" ? "map" : s.set === "cave" ? "cave" : ["room", "council", "palace"].includes(s.set) ? "interior" : s.set === "sea" ? "sea" : s.set === "desert" || s.set === "title" ? "desert" : "city");
const WALK = 1.15;
// Continuous motion (owner's request 2026-12-18): walkers walk for the WHOLE shot (never stop and stand mid-shot), the camera
// follows them, and every camera move keeps a non-zero speed from the first frame to the last (no ease-to-zero holds).
const glide = (x) => { const k = Math.max(0, Math.min(1, x)); return 0.85 * k + 0.15 * ease(k); }; // speed never below 85% of mean
function castLayout(sh, si) {
  // FULL MOTION (owner, 2026-12-18): every character travels for the whole shot; nobody stands in one place.
  // The cast moves as a group (formation kept) at the group pace: run 2.3 m/s if anyone runs, walk 1.15 if anyone walks,
  // otherwise a stroll (0.7 m/s) while they talk/point/look worried. Open sets: along the road toward (70%) or away from
  // the camera; small sets: sideways across, slowed to fit (never below 0.45 m/s).
  // a set with nobody in it reads as a still frame (title/empty shots): a lone figure walks the road instead
  const lone = !sh.cast?.length; const cast = lone ? [{ role: "man", act: "walk", x: 0.6, z: -4 }] : sh.cast; const n = cast.length; const r = rng((sh.seed ?? si) * 13 + 7); const dur = Math.max(0.5, sh.to - sh.from);
  const zone = zoneOf(sh); const along = zone === "city" || zone === "desert"; const toward = r() < 0.7 && !lone; const side = r() < 0.5 ? -1 : 1; // the lone figure walks away into the distance
  const halfW = zone === "interior" ? 16 : zone === "sea" ? 3 : 14; // room to walk sideways in this set
  let v = cast.some((c) => c.act === "run") ? WALK * 2 : cast.some((c) => c.act === "walk") ? WALK : 0.7;
  const pts = cast.map((c, i) => [c.x ?? (i - (n - 1) / 2) * 1.6, c.z ?? 0]);
  if (along) { const L = v * dur, dir = toward ? 1 : -1; // centred on the planned spots at mid-shot
    return cast.map((c, i) => ({ c, i, x0: pts[i][0], z0: pts[i][1] - dir * L / 2, dx: 0, dz: dir, v, walks: true, lone })); }
  v = Math.max(0.45, Math.min(v, (2 * halfW - 3) / dur)); const L = v * dur; const fwd = side > 0;
  return cast.map((c, i) => { const x0 = Math.max(-halfW, Math.min(halfW - L, pts[i][0] - L / 2));
    return { c, i, x0: fwd ? x0 : x0 + L, z0: pts[i][1], dx: fwd ? 1 : -1, dz: 0, v, walks: true, lone }; });
}
const posAt = (l, lt) => [l.x0 + l.dx * l.v * lt, l.z0 + l.dz * l.v * lt];
function camFor(sh, si, t, lay) {
  const dur = sh.to - sh.from, lt = t - sh.from, u = glide(lt / dur), r = rng((sh.seed ?? si) * 17 + 5); const side = r() < 0.5 ? -1 : 1;
  const amt = Math.max(0.8, Math.min(1.6, dur / 8)); // longer shots travel further, so the speed stays visible
  if (sh.set === "map") { const f = sh.map?.focus ?? [47, 29]; const [fx, fz] = P(f); const span = Math.max(8, sh.map?.span ?? 14); const d = span * UNIT * 1.2;
    const c = V(fx - 4000, 0, fz); const mv = sh.cam === "pull" ? 1 - u : u; // map: real push/pull + slide + slow orbit (a flat map needs a big move to read as moving)
    const off = V(side * d * 0.22 * (u - 0.5), d * (1.05 - 0.38 * amt * mv), d * (0.66 - 0.26 * amt * mv)).applyAxisAngle(V(0, 1, 0), side * 0.22 * (u - 0.5));
    return { pos: c.clone().add(off), look: c.clone().add(V(side * d * 0.08 * (u - 0.5), 0, -span * 0.12)), fov: 40 }; }
  const zx = ZONES[zoneOf(sh)].position.x;
  // (approach toward the lens is capped at 2.5 m)
  // framing centre: the cast's mid-shot spot plus part of their travel, so they visibly move THROUGH the frame (approach,
  // recede or cross by up to ~3.5 m) while the camera travels with them; a fully locked follow looks like a still
  const lone = lay[0]?.lone; const n = lone ? 0 : lay.length; let cx = 0, cz = 0;
  if (lay.length) { const L = lay[0].v * dur, k = 1 - Math.min(0.5, (lay[0].dz > 0 ? 2.5 : 3.5) / Math.max(L, 0.01)); const ltF = dur / 2 + k * (lt - dur / 2);
    lay.forEach((l) => { const [x, z] = posAt(l, ltF); cx += x; cz += z; }); cx /= lay.length; cz /= lay.length; }
  const dist = n ? 4.8 + n * 0.9 + r() * 1.6 : 14 + r() * 6; let ang = (r() - 0.5) * 1.0;
  if (lay[0]?.dz) ang *= 0.5; // walking toward/away: camera leads (or follows) down the road
  // lone figure (empty/title set): eye-level follow ~10 m behind, whole figure in the lower third under the centre card
  const tgt = V(zx + cx, lone ? 2.6 : n ? 1.35 : 2.4, cz); const hgt = n ? 1.5 + r() * 0.8 : 3.5 + r() * 2;
  let pos = tgt.clone().add(lone ? V(Math.sin(ang) * 10, 0, Math.cos(ang) * 10) : V(Math.sin(ang) * dist, hgt, Math.cos(ang) * dist)); let look = tgt.clone(); if (lone) look.y -= 0.75; // tilt down: whole figure below the card
  const toT = look.clone().sub(pos);
  let cam = sh.cam ?? ["push", "orbit", "pan", "crane"][Math.floor(r() * 4)]; if (cam === "push" && lay[0]?.dz > 0 && !lone) cam = "pull"; // cast coming toward us: back away, don't push into them
  switch (cam) {
    // push/pull travel at least ~0.4 m/s (a slow push on a plain wall, or a pull matching cast walking in, measured as a hold); never past half the distance
    case "push": pos.addScaledVector(toT, Math.min(0.5, Math.max(0.24 * amt, (0.4 * dur) / Math.max(toT.length(), 0.1))) * u); break;
    case "pull": pos.addScaledVector(toT, Math.min(0.5, Math.max(0.24 * amt, (0.4 * dur) / Math.max(toT.length(), 0.1))) * (1 - u)); break;
    case "orbit": { const off = pos.clone().sub(look).applyAxisAngle(V(0, 1, 0), side * 0.5 * amt * (u - 0.5)); pos = look.clone().add(off); break; }
    case "pan": case "track": { const d = side * (sh.cam === "track" ? 7 : 4) * amt * (u - 0.5); pos.x += d; look.x += d * (n ? 0.3 : 0.8); break; } // with cast: parallax track, subject stays in frame
    case "crane": pos.y += 4.5 * u - 1.2; pos.addScaledVector(toT, 0.08 * u); break;
    case "aerial": { pos.y += 14; pos.addScaledVector(toT, -0.6); const off = pos.clone().sub(look).applyAxisAngle(V(0, 1, 0), side * 0.3 * amt * u); pos = look.clone().add(off); break; }
  }
  // parallax: push/pull/crane also arc gently round the subject so the background slides; the lone figure in an empty/title
  // set gets a slow orbit (a wide shot over plain ground otherwise reads as a still)
  { const cm = sh.cam ?? "", arc = lone ? 0.6 : ["push", "pull", "crane", ""].includes(cm) ? 0.28 * amt : 0; // wider arc: the background must slide even when the cast keeps pace with the camera
    if (arc) { const off = pos.clone().sub(look).applyAxisAngle(V(0, 1, 0), side * arc * (u - 0.5)); pos = look.clone().add(off); } }
  // slow seeded drift (a few cm) so even a gentle move never reads as a locked-off still
  const sd = (sh.seed ?? si) * 7.3; pos.x += (vnoise(t * 0.35 + sd) - 0.5) * 0.12; pos.y += (vnoise(t * 0.3 + sd + 40) - 0.5) * 0.08;
  return { pos, look, fov: lone ? 34 : n === 1 ? 32 : 36 };
}

/* ================= post: bloom -> paint ================= */
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }));
composer.addPass(new RenderPass(scene, camera)); composer.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.3, 0.6, 0.85)); composer.addPass(new OutputPass());
composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(W, H) } },
  vertexShader: "varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}",
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uRes; varying vec2 vUv; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){ vec2 px=1./uRes; vec3 m[4]; vec3 s[4]; for(int k=0;k<4;k++){m[k]=vec3(0.);s[k]=vec3(0.);}
    for(int j=-3;j<=0;j++)for(int i=-3;i<=0;i++){ vec3 c;
      c=texture2D(tDiffuse,vUv+vec2(i,j)*px*1.8).rgb; m[0]+=c; s[0]+=c*c; c=texture2D(tDiffuse,vUv+vec2(-i,j)*px*1.8).rgb; m[1]+=c; s[1]+=c*c;
      c=texture2D(tDiffuse,vUv+vec2(i,-j)*px*1.8).rgb; m[2]+=c; s[2]+=c*c; c=texture2D(tDiffuse,vUv+vec2(-i,-j)*px*1.8).rgb; m[3]+=c; s[3]+=c*c; }
    float best=1e9; vec3 col=vec3(0.); for(int k=0;k<4;k++){ vec3 mu=m[k]/16.; vec3 v=abs(s[k]/16.-mu*mu); float sv=v.r+v.g+v.b; if(sv<best){best=sv;col=mu;} }
    vec3 o=texture2D(tDiffuse,vUv).rgb; float l=dot(o,vec3(.299,.587,.114));
    float gx=dot(texture2D(tDiffuse,vUv+vec2(px.x,0)).rgb-texture2D(tDiffuse,vUv-vec2(px.x,0)).rgb,vec3(.33)); float gy=dot(texture2D(tDiffuse,vUv+vec2(0,px.y)).rgb-texture2D(tDiffuse,vUv-vec2(0,px.y)).rgb,vec3(.33));
    float e=clamp(length(vec2(gx,gy))*3.2,0.,1.); col=mix(col,o,e*.45); col*=1.-e*.35; float lum=dot(col,vec3(.299,.587,.114));
    col=mix(col*vec3(.86,.92,1.08),col*vec3(1.06,1.,.9),smoothstep(.15,.6,lum)); col=mix(vec3(lum),col,.9); col+=(h(vUv*uRes)*.06-.03)*smoothstep(.02,.2,lum);
    vec2 q=vUv-.5; col*=1.-dot(q,q)*.9; if(l<.03) col=o; gl_FragColor=vec4(col,1.);}` }));

/* ================= overlay: English captions, gold cards, watermark ================= */
const ov = document.createElement("canvas"); ov.width = W; ov.height = H; const g2 = ov.getContext("2d");
for (const [n, f] of [["Cairo", "Cairo.ttf"], ["Tajawal", "Tajawal-Bold.ttf"]]) document.fonts.add(await new FontFace(n, `url(/assets/fonts/${f})`, n === "Cairo" ? { weight: "200 1000" } : {}).load());
function wrap(txt, maxW) { const words = txt.split(" "), lines = [""]; for (const w of words) { const tr = (lines.at(-1) + " " + w).trim(); if (g2.measureText(tr).width > maxW && lines.at(-1)) lines.push(w); else lines[lines.length - 1] = tr; } return lines; }
function overlay(t, sh) {
  g2.clearRect(0, 0, W, H); g2.drawImage(renderer.domElement, 0, 0); g2.lineJoin = "round";
  // one-word "pop" captions: each word of the cue in turn, timed by its length, pops in with a small overshoot
  const c = CAPS.find((x) => t >= x.s && t < x.e);
  if (c) { const ws = c.text.split(/\s+/).filter(Boolean); const tot = ws.reduce((n, w) => n + w.length + 2, 0); let w0 = c.s, wi = ws.length - 1;
    for (let i = 0; i < ws.length; i++) { const d = ((c.e - c.s) * (ws[i].length + 2)) / tot; if (t < w0 + d) { wi = i; break; } w0 += d; }
    const k = Math.min(1, (t - w0) / 0.16); const pop = k < 1 ? 0.6 + 0.55 * Math.sin(k * Math.PI * 0.75) : 1; // 0.6 -> ~1.15 -> 1
    g2.save(); g2.translate(W / 2, H * 0.865); g2.scale(pop, pop); g2.direction = "ltr"; g2.textAlign = "center"; g2.textBaseline = "middle";
    g2.font = "900 84px Cairo"; g2.lineWidth = 14; g2.strokeStyle = "rgba(10,8,12,.95)"; g2.strokeText(ws[wi], 0, 0);
    g2.fillStyle = wi % 3 === 2 ? "#f2c27a" : "#ffffff"; g2.fillText(ws[wi], 0, 0); g2.restore(); }
  const cd = sh.card; if (cd && (cd.date || cd.title)) { const lt = t - sh.from, dur = sh.to - sh.from; const a = Math.max(0, Math.min(1, (lt - 0.3) / 0.4, (dur - 0.2 - lt) / 0.4));
    g2.globalAlpha = a; g2.direction = "rtl"; g2.textAlign = "center"; const big = sh.set === "title"; g2.font = `900 ${big ? 96 : 70}px Tajawal`; g2.lineWidth = 10; g2.strokeStyle = "rgba(12,8,6,.92)"; g2.fillStyle = "#f2c27a";
    const y = big ? H * 0.42 : H * 0.15; const main = cd.date ?? cd.title; g2.strokeText(main, W / 2, y); g2.fillText(main, W / 2, y);
    const sub = cd.date ? cd.title : cd.sub; if (sub) { g2.font = `800 ${big ? 50 : 38}px Cairo`; g2.lineWidth = 8; g2.fillStyle = "#fff4e2"; g2.strokeText(sub, W / 2, y + (big ? 80 : 62)); g2.fillText(sub, W / 2, y + (big ? 80 : 62)); } g2.globalAlpha = 1; }
  g2.direction = "rtl"; g2.globalAlpha = 0.74; g2.fillStyle = "rgba(15,10,8,.55)"; g2.beginPath(); g2.roundRect(34, 30, 300, 64, 14); g2.fill();
  g2.fillStyle = "#f2c27a"; g2.font = "800 34px Cairo"; g2.textAlign = "center"; g2.fillText("ما وراء الحكاية", 184, 74);
  g2.globalAlpha = 0.28; g2.font = "700 24px Cairo"; g2.fillStyle = "#ffffff"; g2.fillText("STORY BEYOND · ما وراء الحكاية", W - 260, H * 0.62);
  g2.globalAlpha = 0.55; g2.font = "600 22px Cairo"; g2.textAlign = "right"; g2.fillText("رسم توضيحي — إعادة تمثيل", W - 36, 64); g2.globalAlpha = 1;
  return ov.toDataURL("image/jpeg", 0.92).split(",")[1];
}

/* ================= renderAt ================= */
let lastMap = -1;
window.renderAt = (t) => {
  const si = Math.max(0, SHOTS.findIndex((s) => t >= s.from && t < s.to) === -1 ? SHOTS.length - 1 : SHOTS.findIndex((s) => t >= s.from && t < s.to));
  const sh = SHOTS[si], z = zoneOf(sh), L = LIGHT[sh.light ?? (z === "interior" ? "golden" : "golden")] ?? LIGHT.golden, has = (k) => (sh.props ?? []).includes(k) || (sh.fx ?? []).includes(k);
  for (const k in ZONES) ZONES[k].visible = k === z;
  // light and sky
  const sk = SKY[sh.light ?? "golden"] ?? SKY.golden; skyMat.uniforms.uLo.value.setRGB(...sk[0]); skyMat.uniforms.uHi.value.setRGB(...sk[1]); skyMat.uniforms.uStars.value = L.stars;
  sky.visible = z !== "interior" && z !== "map" && z !== "cave"; scene.background = z === "map" ? new THREE.Color(0x4f86a8) : z === "interior" ? new THREE.Color(0x1a120c) : z === "cave" ? new THREE.Color(0x07060a) : null;
  sun.color.set(L.sun); sun.intensity = z === "interior" ? 0.4 : z === "cave" ? 0.05 : L.si; hemi.intensity = z === "map" ? 1.3 : z === "cave" ? 0.35 : L.hemi; renderer.toneMappingExposure = L.exp;
  scene.fog.color.set(L.fog); scene.fog.density = z === "map" ? 0 : z === "interior" ? 0.004 : z === "cave" ? 0.018 : has("smoke") || has("sandstorm") ? 0.03 : 0.012;
  fireMat.uniforms.uT.value = t;
  // set dressing per shot
  if (z === "city") { const c = ZONES.city.userData; c.palms.visible = has("palms") || !has("noroad"); c.mosque.visible = has("mosque"); c.towers.visible = has("towers");
    c.war.visible = has("fires") || has("smoke") || has("barbed") || has("tanks"); c.fires.forEach((f, i) => (f.userData.light.intensity = 40 + 14 * vnoise(t * 7 + i * 13)));
    c.lamps.forEach((l) => (l.intensity = sh.light === "night" ? 25 : 4)); }
  if (z === "desert") { const d = ZONES.desert.userData; d.tent.visible = has("tent") || has("majlis") || (sh.cast ?? []).some((c) => c.act === "sit") || (sh.seed ?? si) % 3 === 0;
    d.pit.visible = has("pit"); d.wells.visible = has("wells"); d.sign.visible = has("sign_border"); d.road.visible = !has("noroad") && (has("convoy") || has("tanks") || has("road")); /* a dark strip across every desert shot read as a black band */ }
  if (z === "cave") { const d = ZONES.cave.userData; d.pool.visible = !has("nolake"); d.beams.visible = sh.light !== "night" || has("skylight"); d.warm.forEach((l, i) => (l.intensity = 9 + 2 * vnoise(t * 5 + i * 7))); scene.fog.color.set(0x14110f); }
  if (z === "interior") { const d = ZONES.interior.userData; d.table.visible = sh.set !== "palace"; d.chairs.visible = sh.set === "council"; d.throne.visible = sh.set === "palace"; d.mapWall.visible = has("map_wall"); }
  if (z === "sea") { ZONES.sea.userData.water.uniforms.uL.value = { night: 0.07, dawn: 0.3, golden: 0.55, smoke: 0.3, day: 1 }[sh.light ?? "golden"] ?? 0.75; /* night water dark */ ZONES.sea.userData.water.uniforms.uT.value = t; ZONES.sea.userData.ships.visible = has("ships"); ZONES.sea.userData.dhows.forEach((d, i) => { d.position.y = -0.6 + Math.sin(t * 1.3 + i) * 0.15; d.rotation.z = Math.sin(t * 0.9 + i * 2) * 0.04; }); }
  if (z === "map" && lastMap !== si) { lastMap = si; const m = sh.map ?? {};
    for (const k in countryMats) countryMats[k].color.set((m.red ?? []).includes(k) ? 0xc0392b : (m.highlight ?? []).includes(k) ? 0xe8b54a : (m.dim ?? []).includes(k) ? 0xa89a86 : 0xe4d2a4);
    mapLabels.clear(); const f = m.focus ?? [47, 29], span = Math.max(8, m.span ?? 14);
    for (const ft of labels) { const p = ft.properties; if (Math.abs(p.lon - f[0]) > span * 0.7 || Math.abs(p.lat - f[1]) > span * 0.45) continue; const [x, zz] = P([p.lon, p.lat]); const s = labelSprite(p.ar, span / 14); s.position.set(x, 1.2, zz); mapLabels.add(s); }
    for (const pn of m.pins ?? []) { const [x, zz] = P(pn.at); const b = new THREE.Mesh(new THREE.SphereGeometry(0.35 * span / 14, 16, 12), M(0xc0392b, 0.4)); b.position.set(x, 0.6, zz); b.userData.pin = pn; mapLabels.add(b); if (pn.label) { const s = labelSprite(pn.label, span / 12, "#8a1f2b"); s.position.set(x, 2.4 * span / 14, zz); mapLabels.add(s); } }
    for (const a of m.arrows ?? []) { const [x0, z0] = P(a.from), [x1, z1] = P(a.to); const cur = new THREE.QuadraticBezierCurve3(V(x0, 0.5, z0), V((x0 + x1) / 2, 2 + Math.hypot(x1 - x0, z1 - z0) * 0.15, (z0 + z1) / 2), V(x1, 0.5, z1));
      const tube = new THREE.Mesh(new THREE.TubeGeometry(cur, 48, 0.18 * span / 14, 8), M(new THREE.Color(a.color ?? "#c0392b"), 0.5)); tube.userData.arrow = a; tube.geometry.setDrawRange(0, 0); mapLabels.add(tube); } }
  if (z === "map") { const u = (t - sh.from) / (sh.to - sh.from); mapLabels.children.forEach((c) => { const a = c.userData.arrow; if (a) { const k = ease((u - (a.t0 ?? 0.15)) / ((a.t1 ?? 0.75) - (a.t0 ?? 0.15))); c.geometry.setDrawRange(0, Math.floor(c.geometry.index.count * k)); } }); }
  // people
  used.clear(); const lay = z === "map" ? [] : castLayout(sh, si); const zx = ZONES[z].position.x; const lt = t - sh.from;
  lay.forEach((l, i) => { const f = person(l.c.role, i); const [x, zz] = posAt(l, lt); const dist = l.walks ? l.v * lt : 0;
    f.o.position.set(zx + x, 0, zz); f.o.rotation.y = l.walks ? Math.atan2(l.dx, l.dz) : Math.atan2(camera.position.x - f.o.position.x, camera.position.z - f.o.position.z) * 0.6;
    f.pose = ["cheer", "worried", "talk", "point"].includes(l.c.act) ? l.c.act : null; f.gesture = l.c.act === "wave" ? { t0: sh.from + 0.4, t1: sh.to } : null;
    f.anim(t, l.walks ? 1 : 0, dist); }); // walkers keep walking until the cut
  const extras = z === "map" ? 0 : Math.min(14, sh.crowd ?? 0); const xr = rng((sh.seed ?? si) * 31 + 2); const xroles = ["man", "man_red", "woman", "man", "elder", "man_red", "kid", "man"];
  const cheering = (sh.cast ?? []).some((c) => c.act === "cheer");
  for (let i = 0; i < extras; i++) { const role = sh.cast?.some((c) => c.role === "soldier") && i % 2 ? "soldier" : xroles[Math.floor(xr() * xroles.length)]; const f = person(role, 6 + i);
    const ex = -9 + xr() * 18, ez = -3.5 - xr() * 5, er = (xr() - 0.5) * 1.2, ew = xr(), edir = xr() < 0.5 ? 1 : -1;
    const lead = lay.find((l) => l.dz);
    if (lead) { // walk-down-the-road shot: the crowd walks with the cast (same pace), a few metres further from the camera
      const [, lz] = posAt(lead, lt), d = lead.v * lt + ew * 0.55; f.o.position.set(zx + Math.max(-6.5, Math.min(6.5, ex)), 0, lz + (ez + 1.5)); f.o.rotation.y = Math.atan2(0, lead.dz); f.pose = cheering ? "cheer" : null; f.gesture = null; f.anim(t, 1, d); continue; }
    // otherwise every extra crosses the background all shot long (none stands still)
    const span = z === "sea" ? 6 : 17, bz = z === "interior" ? -5 - (-3.5 - ez) * 0.6 : z === "sea" ? Math.max(-5.3, ez) : ez; /* at sea stay on the jetty */
    const v = Math.min(WALK * (0.7 + ew * 0.6), span / Math.max(1, sh.to - sh.from)), d = v * lt; f.o.position.set(zx - edir * span / 2 + edir * d, 0, bz); f.o.rotation.y = edir > 0 ? Math.PI / 2 : -Math.PI / 2; f.pose = cheering ? "cheer" : null; f.gesture = null; f.anim(t, 1, d); }
  for (const k in pools) pools[k].o.visible = used.has(k);
  // camera
  const cm = camFor(sh, si, t, lay); camera.position.copy(cm.pos); camera.lookAt(cm.look); camera.fov = cm.fov; camera.updateProjectionMatrix();
  const dir = cm.look.clone().sub(cm.pos).normalize(); faceFill.position.copy(cm.pos).addScaledVector(dir, 2.2).add(V(0.6, 0.3, 0));
  sun.position.copy(cm.look).add(V(-40, 30, 25)); sun.target.position.copy(cm.look); sun.target.updateMatrixWorld();
  // scene fade at scene changes and video ends
  if (window.PROBE) { // scripts/charcheck.py: where every on-screen character is (no drawing), to catch anyone standing still
    camera.updateMatrixWorld(); const out = [];
    for (const k of used) { const o = pools[k].o, p = new THREE.Vector3(); o.getWorldPosition(p); const q = p.clone().setY(1).project(camera);
      if (Math.abs(q.x) < 1 && Math.abs(q.y) < 1 && q.z < 1) out.push({ k, x: p.x, z: p.z, sx: q.x, sy: q.y }); }
    return JSON.stringify({ shot: si, figs: out, cam: camera.position.toArray().map((v) => +v.toFixed(2)), look: cm.look.toArray().map((v) => +v.toFixed(2)) }); }
  composer.render();
  return overlay(t, sh);
};
window.GEAR_COUNT = 0;
window.READY = true;
