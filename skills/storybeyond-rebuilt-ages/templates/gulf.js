// Friendly cartoon 3D Gulf/Arab characters, built in code (no download needed).
// Big head and eyes, dishdasha + ghutra/shemagh + agal, abaya + shayla, or an olive officer's uniform with cap.
// f.anim(t, walkW, dist) animates idle breathing, blinks, walk (feet from distance travelled: no slide), arm swing, gestures.
import * as THREE from "three";

const M = (color, rough = 0.85, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
function checkTex(base, line) {
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
  g.fillStyle = base; g.fillRect(0, 0, 128, 128); g.fillStyle = line;
  for (let i = 0; i < 128; i += 16) { g.fillRect(i, 0, 5, 128); g.fillRect(0, i, 128, 5); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const SKIN = [0xc68e5e, 0xb27a4c, 0xd29d6e, 0x9c6a42];
const shadowy = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };

export function makeGulf(opts = {}) {
  let { kind = "man", robe = 0xf3efe6, ghutra = "white", beard = true, skin = 0, scale = 1, beardColor = 0x3b2a1f } = opts;
  // roles from the shot planner map onto these looks
  if (kind === "elder") { kind = "man"; beardColor = 0xdcdcd8; robe = 0xeeeae0; }
  if (kind === "kid") { kind = "man"; beard = false; scale *= 0.68; }
  const uniform = { officer: 0x56603a, soldier: 0x6b6a3e, diplomat: 0x2b3146, worker: 0xd06a2a, nurse: 0xf2f2ee }[kind];
  const o = new THREE.Group(); const body = new THREE.Group(); o.add(body);
  const skinM = M(SKIN[skin % SKIN.length], 0.7);
  const isOfficer = uniform !== undefined, isWoman = kind === "woman";
  const clothM = isWoman ? M(0x16161a, 0.75) : isOfficer ? M(uniform, 0.8) : M(robe, 0.9);
  // robe / tunic (lathe), hem to the ground for robes
  const prof = isOfficer
    ? [[0, 0.62], [0.2, 0.62], [0.24, 0.8], [0.25, 1.05], [0.22, 1.22], [0.12, 1.3], [0, 1.31]]
    : [[0, 0.03], [0.31, 0.03], [0.3, 0.3], [0.26, 0.7], [0.24, 1.05], [0.22, 1.22], [0.12, 1.3], [0, 1.31]];
  const robeMesh = new THREE.Mesh(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 32), clothM); body.add(robeMesh);
  if (!isWoman && !isOfficer) { // collar line + buttons of a dishdasha
    const placket = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 0.01), M(0xd8d2c6)); placket.position.set(0, 1.12, 0.235); body.add(placket);
  }
  if (kind === "officer") { // belt, epaulettes, medal ribbons
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.025, 8, 32), M(0x2a1d12, 0.5)); belt.rotation.x = Math.PI / 2; belt.position.y = 0.86; body.add(belt);
    for (const s of [-1, 1]) { const ep = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 0.09), M(0xc8a43c, 0.35, { metalness: 0.7 })); ep.position.set(s * 0.2, 1.27, 0); body.add(ep); }
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.01), M(0x8a1f2b)); rib.position.set(-0.1, 1.12, 0.235); body.add(rib);
  }
  // legs + feet
  const legs = [];
  for (const s of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(s * 0.1, isOfficer ? 0.64 : 0.1, 0);
    if (isOfficer) { const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.42, 4, 12), clothM); thigh.position.y = -0.3; leg.add(thigh); }
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), M(isOfficer ? 0x111111 : 0x5a3b22, 0.5)); foot.scale.set(1, 0.55, 1.7);
    foot.position.set(0, isOfficer ? -0.6 : -0.06, 0.04); leg.add(foot); body.add(leg); legs.push(leg);
  }
  // arms: shoulder pivot -> upper -> elbow pivot -> forearm -> hand
  const arms = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(s * 0.25, 1.22, 0);
    const up = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.24, 4, 12), clothM); up.position.y = -0.15; sh.add(up);
    const el = new THREE.Group(); el.position.y = -0.3; sh.add(el);
    const fo = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.2, 4, 12), clothM); fo.position.y = -0.13; el.add(fo);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.062, 16, 12), skinM); hand.scale.set(0.9, 1.1, 0.75); hand.position.y = -0.28; el.add(hand);
    body.add(sh); arms.push({ sh, el, s });
  }
  // head
  const head = new THREE.Group(); head.position.y = 1.56; body.add(head);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.12, 12), skinM); neck.position.y = -0.2; head.add(neck);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.25, 32, 24), skinM); skull.scale.set(1, 1.05, 0.95); head.add(skull);
  const eyes = [];
  for (const s of [-1, 1]) {
    const eye = new THREE.Group(); eye.position.set(s * 0.09, 0.03, 0.205);
    const white = new THREE.Mesh(new THREE.SphereGeometry(0.058, 20, 16), M(0xffffff, 0.3)); white.scale.set(1, 1.15, 0.6); eye.add(white);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.032, 16, 12), M(0x1b120c, 0.2)); pupil.position.z = 0.03; pupil.scale.set(1, 1.15, 0.6); eye.add(pupil);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); glint.position.set(0.012, 0.018, 0.05); eye.add(glint);
    const lid = new THREE.Mesh(new THREE.SphereGeometry(0.061, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2), skinM); lid.scale.set(1.02, 1.17, 0.66); lid.rotation.x = -Math.PI / 2; eye.add(lid);
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.06, 4, 8), M(0x20150e)); brow.rotation.z = Math.PI / 2 + s * 0.12; brow.position.set(0, 0.085, 0.02); eye.add(brow);
    head.add(eye); eyes.push({ eye, lid, pupil });
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 10), skinM); nose.position.set(0, -0.03, 0.245); nose.scale.set(0.9, 1, 1.1); head.add(nose);
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.011, 8, 16, Math.PI), M(0x5a2a1c, 0.5)); mouth.rotation.z = Math.PI; mouth.position.set(0, -0.11, 0.232); head.add(mouth);
  if (!beard && isOfficer) { const m2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.08, 4, 8), M(0x1c140f)); m2.rotation.z = Math.PI / 2; m2.position.set(0, -0.065, 0.24); head.add(m2); }
  if (beard && !isWoman) {
    // short jaw-line beard: lower jaw only, so nose, mouth and cheeks stay visible (a full-face beard read as a black face)
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.252, 24, 16, Math.PI * 0.22, Math.PI * 0.56, Math.PI * 0.72, Math.PI * 0.2), M(beardColor, 0.9));
    b.rotation.y = Math.PI * 0.5 - Math.PI * 0.5; b.scale.set(1.02, 1.08, 1.0); head.add(b);
    const mous = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.06, 4, 8), M(beardColor)); mous.rotation.z = Math.PI / 2; mous.position.set(0, -0.068, 0.243); head.add(mous);
  }
  // headwear
  if (kind === "soldier") {
    const hel = new THREE.Mesh(new THREE.SphereGeometry(0.29, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), M(0x5a5a34, 0.7)); hel.position.y = 0.04; head.add(hel);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.02, 8, 32), M(0x4a4a2c)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.04; head.add(rim);
  } else if (kind === "diplomat" || kind === "worker" || kind === "nurse") {
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.262, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.42), M(kind === "nurse" ? 0xf4f4f2 : 0x22180f, 0.8)); hair.position.y = 0.02; head.add(hair);
    if (kind === "diplomat") { const tie = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.25, 0.01), M(0x8a1f2b)); tie.position.set(0, 1.1, 0.236); body.add(tie); }
  } else if (isOfficer) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.23, 0.12, 24), clothM); cap.position.y = 0.2; head.add(cap);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.25, 0.05, 24), clothM); top.position.y = 0.28; head.add(top);
    const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.015, 24, 1, false, -Math.PI / 2.4, Math.PI / 1.2), M(0x111111, 0.3)); visor.position.set(0, 0.15, 0.08); head.add(visor);
    const badge = new THREE.Mesh(new THREE.CircleGeometry(0.035, 16), M(0xc8a43c, 0.3, { metalness: 0.8 })); badge.position.set(0, 0.21, 0.245); head.add(badge);
  } else if (isWoman) {
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.29, 28, 20, Math.PI / 2 + 0.95, Math.PI * 2 - 1.9, 0, Math.PI * 0.62), clothM); /* open at the front so the face shows (a closed sphere read as a black ball) */ sh.material = clothM.clone(); sh.material.side = THREE.DoubleSide;
    const brow = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.03, 8, 24, Math.PI * 0.62), clothM); brow.rotation.set(-0.35, 0, Math.PI * 0.19); brow.position.set(0, 0.07, 0.04); head.add(brow); sh.position.y = 0.02; head.add(sh);
    const back = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.38, 24, 1, true, Math.PI * 0.35, Math.PI * 1.3), clothM); back.position.y = -0.2; head.add(back);
    // face frame
    skull.scale.set(0.95, 1.0, 0.92);
  } else {
    const gm = ghutra === "red" ? new THREE.MeshStandardMaterial({ map: checkTex("#f1ece4", "#b3202d"), roughness: 0.9 }) : M(0xfbfaf6, 0.9);
    const capT = new THREE.Mesh(new THREE.SphereGeometry(0.275, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.55), gm); capT.position.y = 0.03; head.add(capT);
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.36, 0.5, 28, 1, true, Math.PI * 0.32, Math.PI * 1.36), gm); drape.position.y = -0.14; head.add(drape);
    const agal = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.024, 10, 32), M(0x0e0e10, 0.5)); agal.rotation.x = Math.PI / 2 - 0.12; agal.position.y = 0.17; head.add(agal);
    const agal2 = agal.clone(); agal2.position.y = 0.205; agal2.scale.setScalar(0.96); head.add(agal2);
  }
  o.scale.setScalar(scale); shadowy(o);
  const seed = (opts.seed ?? 1) * 1.37;
  const f = { o, body, head, arms, legs, eyes, mouth, gesture: null, talk: 0 };
  f.anim = (t, walkW, dist) => {
    // walk: one step = 0.55 m; feet planted (phase from distance, so no slide)
    const ph = (dist / 0.55) * Math.PI;
    legs.forEach((leg, i) => { const s = i ? 1 : -1; const sw = Math.sin(ph + (i ? Math.PI : 0));
      leg.position.z = walkW * sw * 0.16; leg.children[leg.children.length - 1].position.y = (isOfficer ? -0.6 : -0.06) + walkW * Math.max(0, Math.cos(ph + (i ? Math.PI : 0))) * 0.05;
      if (isOfficer) leg.rotation.x = -walkW * sw * 0.35; });
    const bob = walkW * Math.abs(Math.cos(ph)) * 0.035 + (1 - walkW) * Math.sin(t * 1.9 + seed) * 0.006;
    body.position.y = bob; body.rotation.z = walkW * Math.sin(ph) * 0.03; robeMesh.rotation.y = walkW * Math.sin(ph) * 0.06;
    body.scale.set(1, 1 + Math.sin(t * 1.9 + seed) * 0.008, 1); // breathing
    arms.forEach(({ sh, el, s }, i) => {
      const sw = Math.sin(ph + (i ? 0 : Math.PI)); sh.rotation.x = walkW * sw * 0.45 + (1 - walkW) * Math.sin(t * 0.9 + seed + i) * 0.04;
      sh.rotation.z = s * (0.12 + Math.sin(t * 1.3 + seed) * 0.01); el.rotation.x = -0.25 - walkW * 0.2;
    });
    // poses stay alive (owner: "characters need to be in full motion"): every pose keeps moving, also while walking
    if (f.pose === "cheer") { arms.forEach(({ sh, el, s }, i) => { sh.rotation.x = -2.6 - Math.sin(t * 6 + seed + i * 1.3) * 0.25; sh.rotation.z = s * (0.4 + Math.sin(t * 4 + seed + i) * 0.12); el.rotation.x = -0.2; }); body.position.y += Math.abs(Math.sin(t * 4.2 + seed)) * 0.05; }
    if (f.pose === "worried") arms.forEach(({ sh, el, s }, i) => { sh.rotation.x = -1.2 + Math.sin(t * 1.7 + seed + i) * 0.18; sh.rotation.z = -s * (0.25 + Math.sin(t * 1.1 + seed) * 0.06); el.rotation.x = -1.9 + Math.sin(t * 2.1 + seed + i * 2) * 0.15; });
    if (f.pose === "talk") { const a = arms[1], b = arms[0]; a.sh.rotation.x = -0.7 + Math.sin(t * 2.2 + seed) * 0.35; a.sh.rotation.z = a.s * (0.15 + Math.sin(t * 1.4 + seed) * 0.1); a.el.rotation.x = -0.9 + Math.sin(t * 2.9 + seed) * 0.25;
      b.sh.rotation.x = Math.min(b.sh.rotation.x, -0.25 + Math.sin(t * 1.6 + seed + 1) * 0.25); b.el.rotation.x = -0.6; f.talk = 1; } else if (f.pose) f.talk = 0;
    if (f.pose === "point") { const a = arms[1]; a.sh.rotation.x = -1.45 + Math.sin(t * 0.8 + seed) * 0.2; a.sh.rotation.z = a.s * (0.25 + Math.sin(t * 0.6 + seed) * 0.25); a.el.rotation.x = -0.05; }
    const g = f.gesture; // raise right hand (greeting / authority), eased in and out
    if (g && t > g.t0 && t < g.t1) { const k = Math.min(1, (t - g.t0) / 0.6, (g.t1 - t) / 0.6); const k2 = k * k * (3 - 2 * k);
      const a = arms[1]; a.sh.rotation.x = -2.3 * k2; a.sh.rotation.z = a.s * (0.12 + 0.35 * k2); a.el.rotation.x = -0.25 - 0.5 * k2; }
    head.rotation.y = Math.sin(t * 0.55 + seed) * 0.3 + Math.sin(t * 1.3 + seed * 2) * 0.06; head.rotation.x = Math.sin(t * 0.7 + seed) * 0.07; // looks around
    // blinks: shut 2 frames, hold 1, open 3, every ~3.5 s
    const bt = ((t + seed) % 3.7) * 30; const shut = bt < 2 ? bt / 2 : bt < 3 ? 1 : bt < 6 ? 1 - (bt - 3) / 3 : 0;
    eyes.forEach(({ lid, pupil }) => { lid.rotation.x = -Math.PI / 2 + shut * 1.35; pupil.position.x = Math.sin(Math.floor((t + seed) / 1.1) * 7.3) * 0.008; });
    mouth.scale.y = 1 + f.talk * Math.abs(Math.sin(t * 11)) * 0.8;
  };
  return f;
}
