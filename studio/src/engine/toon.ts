// Canvas2D cartoon people: bean heads, stick limbs, plum ink. Design canvas 600x1000, soles at y=975.
import * as THREE from 'three';
import type {Act, Face, Role} from './types';

export const INK = '#241726';
const W = 600, H = 1000, SCALE = 0.5;
const SKIN = ['#d6a27a', '#c98f66', '#e0b08a', '#b9805a'];

type Pose = {act: Act; frame: number; blink: boolean; mouth: boolean; face: Face; skin: number};

const cache = new Map<string, THREE.CanvasTexture>();

export function personTexture(role: Role, p: Pose): THREE.CanvasTexture {
  const k = `${role}|${p.act}|${p.frame}|${p.blink}|${p.mouth}|${p.face}|${p.skin}`;
  let t = cache.get(k);
  if (t) return t;
  const c = document.createElement('canvas');
  c.width = W * SCALE; c.height = H * SCALE;
  const g = c.getContext('2d')!;
  g.scale(SCALE, SCALE);
  drawPerson(g, role, p);
  t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  cache.set(k, t);
  return t;
}

function line(g: CanvasRenderingContext2D, pts: number[][], w: number, col = INK) {
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (const q of pts.slice(1)) g.lineTo(q[0], q[1]);
  g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
}
function fillInk(g: CanvasRenderingContext2D, fill: string, w = 9) {
  g.fillStyle = fill; g.fill(); g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; g.stroke();
}
function dot(g: CanvasRenderingContext2D, x: number, y: number, r: number, col = INK) {
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = col; g.fill();
}

// Bean head: pointier crown, narrower chin. h/w ~0.94
function beanPath(g: CanvasRenderingContext2D, cx: number, top: number, w: number, h: number) {
  const l = cx - w / 2, r = cx + w / 2, b = top + h;
  g.beginPath();
  g.moveTo(cx + w * 0.05, top);
  g.bezierCurveTo(r - w * 0.05, top + h * 0.02, r + w * 0.02, top + h * 0.45, r - w * 0.06, top + h * 0.72);
  g.bezierCurveTo(r - w * 0.16, b, l + w * 0.2, b + h * 0.02, l + w * 0.08, top + h * 0.75);
  g.bezierCurveTo(l - w * 0.04, top + h * 0.45, l + w * 0.12, top + h * 0.01, cx + w * 0.05, top);
  g.closePath();
}

function faceFeatures(g: CanvasRenderingContext2D, cx: number, cy: number, hw: number, p: Pose) {
  const ex = hw * 0.13; // eyes .26 W apart
  const ey = cy - 6;
  if (p.blink) {
    line(g, [[cx - ex - 12, ey], [cx - ex + 12, ey]], 7);
    line(g, [[cx + ex - 12, ey], [cx + ex + 12, ey]], 7);
  } else {
    const big = p.face === 'surprised' ? 1.25 : 1;
    for (const s of [-1, 1]) {
      g.beginPath(); g.ellipse(cx + s * ex, ey, 9 * big, 14 * big, 0, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
    }
  }
  // brows
  const by = ey - 32;
  const tilt = p.face === 'worried' || p.face === 'sad' ? -9 : p.face === 'stern' ? 9 : p.face === 'surprised' ? -3 : 0;
  const lift = p.face === 'surprised' ? -10 : 0;
  line(g, [[cx - ex - 18, by + lift - tilt * 0.3], [cx - ex + 16, by + lift + tilt]], 7);
  line(g, [[cx + ex - 16, by + lift + tilt], [cx + ex + 18, by + lift - tilt * 0.3]], 7);
  // mouth
  const my = cy + 52;
  if (p.mouth || p.face === 'surprised') {
    g.beginPath(); g.ellipse(cx, my, 13, p.face === 'surprised' ? 16 : 10, 0, 0, Math.PI * 2);
    g.fillStyle = '#5a1f2a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  } else if (p.face === 'happy') {
    g.beginPath(); g.arc(cx, my - 12, 22, 0.2 * Math.PI, 0.8 * Math.PI); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  } else if (p.face === 'worried' || p.face === 'sad') {
    g.beginPath(); g.arc(cx, my + 14, 18, 1.2 * Math.PI, 1.8 * Math.PI); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  } else {
    line(g, [[cx - 14, my], [cx + 14, my]], 7);
  }
  // small nose
  line(g, [[cx + 4, cy + 8], [cx + 10, cy + 26], [cx + 2, cy + 28]], 5);
}

const ROBE: Record<string, string> = {man: '#f2efe6', man_red: '#f2efe6', elder: '#e8dcc4', kid: '#eef0f2', woman: '#1e1b22', nurse: '#f4f4f2'};

function drawPerson(g: CanvasRenderingContext2D, role: Role, p: Pose) {
  const kid = role === 'kid';
  const s = kid ? 0.72 : 1;
  g.save();
  g.translate(W / 2, 975); g.scale(s, s); g.translate(-W / 2, -975);
  const cx = 300, hh = 268, hw = hh / 0.94, top = 975 - hh * 3.5;
  const headTop = top, headCY = top + hh * 0.52;
  const neckY = top + hh * 0.95;
  const robe = role in ROBE;
  const hipY = neckY + hh * 1.1;
  const sway = p.act === 'walk' || p.act === 'run' ? Math.sin((p.frame / 6) * Math.PI * 2) : 0;
  const bob = p.act === 'walk' || p.act === 'run' ? -Math.abs(Math.cos((p.frame / 6) * Math.PI * 2)) * 14 : 0;
  g.translate(0, bob);
  const lean = p.act === 'run' ? 0.12 : p.act === 'walk' ? 0.04 : 0;
  g.translate(cx, 975); g.rotate(lean); g.translate(-cx, -975);

  // contact shadow
  g.save(); g.translate(0, -bob);
  g.beginPath(); g.ellipse(cx, 978, 120, 18, 0, 0, Math.PI * 2); g.fillStyle = 'rgba(30,20,40,0.28)'; g.fill();
  g.restore();

  const body = bodyColors(role);
  // ---- legs
  const legW = hw * 0.055;
  const stride = 70 * sway * (p.act === 'run' ? 1.5 : 1);
  if (!robe) {
    const lx = cx - 40, rx = cx + 40;
    line(g, [[lx, hipY], [lx - stride, 960]], legW * 2.2, INK);
    line(g, [[lx, hipY], [lx - stride, 960]], legW * 1.5, body.legs);
    line(g, [[rx, hipY], [rx + stride, 960]], legW * 2.2, INK);
    line(g, [[rx, hipY], [rx + stride, 960]], legW * 1.5, body.legs);
    for (const [fx, d] of [[lx - stride, -1], [rx + stride, 1]] as const) {
      g.beginPath(); g.ellipse(fx + d * 10, 965, 34, 16, 0, 0, Math.PI * 2); fillInk(g, body.shoes, 6);
    }
  } else {
    // feet peeking under the hem
    for (const [fx] of [[cx - 50 - stride * 0.5], [cx + 50 + stride * 0.5]]) {
      g.beginPath(); g.ellipse(fx, 963, 36, 15, 0, 0, Math.PI * 2); fillInk(g, role === 'woman' ? '#2a2430' : '#6b4a32', 6);
    }
  }

  // ---- torso / robe
  if (robe) {
    const hem = 945, swing = sway * 14;
    g.beginPath();
    g.moveTo(cx - 70, neckY);
    g.bezierCurveTo(cx - 120, neckY + 120, cx - 140 + swing, hem - 200, cx - 150 + swing, hem);
    g.lineTo(cx + 150 + swing, hem);
    g.bezierCurveTo(cx + 140 + swing, hem - 200, cx + 120, neckY + 120, cx + 70, neckY);
    g.closePath(); fillInk(g, ROBE[role]);
    if (role !== 'woman') line(g, [[cx, neckY + 10], [cx, neckY + 150]], 5, '#b9b4a6'); // placket
    // soft fold shading
    g.save(); g.globalAlpha = 0.12; g.beginPath(); g.moveTo(cx + 30, neckY + 80); g.lineTo(cx + 150 + swing, hem); g.lineTo(cx + 60 + swing, hem); g.closePath(); g.fillStyle = '#20263a'; g.fill(); g.restore();
  } else {
    g.beginPath();
    g.moveTo(cx - 92, neckY + 8); g.lineTo(cx + 92, neckY + 8);
    g.lineTo(cx + 84, hipY + 18); g.lineTo(cx - 84, hipY + 18); g.closePath();
    fillInk(g, body.torso);
    if (role === 'diplomat') {
      g.beginPath(); g.moveTo(cx - 34, neckY + 8); g.lineTo(cx, neckY + 120); g.lineTo(cx + 34, neckY + 8); g.closePath(); fillInk(g, '#f4f2ee', 5);
      g.beginPath(); g.moveTo(cx - 10, neckY + 14); g.lineTo(cx + 10, neckY + 14); g.lineTo(cx + 8, neckY + 100); g.lineTo(cx, neckY + 116); g.lineTo(cx - 8, neckY + 100); g.closePath(); fillInk(g, '#9c2f33', 4);
    }
    if (role === 'soldier' || role === 'officer') {
      line(g, [[cx - 84, hipY - 10], [cx + 84, hipY - 10]], 12, '#3b3a22');
      g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(cx - 60, neckY + 50, 40, 36); g.fillRect(cx + 20, neckY + 50, 40, 36);
    }
    if (role === 'worker') { line(g, [[cx - 84, neckY + 110], [cx + 84, neckY + 110]], 14, '#e8e05a'); }
  }

  // ---- arms
  const sh = neckY + 26;
  const arm = (side: number, ang: number, bend = 0) => {
    const x0 = cx + side * (robe ? 78 : 88), y0 = sh;
    const L1 = 150, L2 = 140;
    const a1 = ang, a2 = ang + bend * side;
    const x1 = x0 + Math.sin(a1) * L1 * side, y1 = y0 + Math.cos(a1) * L1;
    const x2 = x1 + Math.sin(a2) * L2 * side, y2 = y1 + Math.cos(a2) * L2;
    line(g, [[x0, y0], [x1, y1], [x2, y2]], legW * 2.0, INK);
    line(g, [[x0, y0], [x1, y1], [x2, y2]], legW * 1.25, body.sleeve);
    dot(g, x2, y2, 17, INK);
  };
  const ph = (p.frame / 16) * Math.PI * 2; // gesture phase, loops smoothly
  switch (p.act) {
    case 'cheer': arm(-1, Math.PI * (0.85 + 0.035 * Math.sin(ph)), 0.1); arm(1, Math.PI * (0.85 + 0.035 * Math.cos(ph)), 0.1); break;
    case 'wave': arm(-1, 0.15, 0); arm(1, Math.PI * 0.8, 0.35 * Math.sin(ph)); break;
    case 'point': arm(-1, 0.15, 0); arm(1, Math.PI * 0.5, 0); break;
    case 'talk': arm(-1, 0.2, 0); arm(1, 0.6 + 0.08 * Math.sin(ph), 1.0); break;
    case 'worried': arm(-1, 0.5, 1.9); arm(1, 0.5, 1.9); break;
    case 'walk': case 'run': arm(-1, 0.2 + 0.35 * sway, 0.3); arm(1, 0.2 - 0.35 * sway, 0.3); break;
    case 'sit': arm(-1, 0.5, 0.9); arm(1, 0.5, 0.9); break;
    default: arm(-1, 0.18, 0.05); arm(1, 0.18, 0.05);
  }

  // ---- head
  const skin = SKIN[p.skin % SKIN.length];
  if (role === 'man' || role === 'man_red' || role === 'elder') {
    // ghutra drapes over shoulders
    const cloth = role === 'man_red' ? '#f4f1ea' : '#f7f6f1';
    g.beginPath();
    g.moveTo(cx - hw * 0.56, headTop + hh * 0.35);
    g.quadraticCurveTo(cx - hw * 0.62, neckY + 90, cx - hw * 0.5, neckY + 130);
    g.lineTo(cx + hw * 0.5, neckY + 130);
    g.quadraticCurveTo(cx + hw * 0.62, neckY + 90, cx + hw * 0.56, headTop + hh * 0.35);
    g.closePath(); fillInk(g, cloth);
    if (role === 'man_red') checker(g, cx - hw * 0.6, headTop + hh * 0.3, hw * 1.2, neckY + 130 - headTop - hh * 0.3);
  }
  if (role === 'woman') {
    g.beginPath(); g.ellipse(cx, headCY + 10, hw * 0.6, hh * 0.62, 0, 0, Math.PI * 2); fillInk(g, '#1e1b22');
    g.beginPath(); g.moveTo(cx - hw * 0.55, headCY + 40); g.quadraticCurveTo(cx, neckY + 140, cx + hw * 0.55, headCY + 40); g.lineTo(cx + hw * 0.5, neckY + 60); g.lineTo(cx - hw * 0.5, neckY + 60); g.closePath(); fillInk(g, '#1e1b22');
  }
  beanPath(g, cx, headTop + (robe && role !== 'kid' ? 18 : 0), hw * (role === 'woman' || role.startsWith('man') || role === 'elder' ? 0.78 : 1), hh);
  fillInk(g, skin, 10);
  if (role === 'man' || role === 'man_red' || role === 'elder') {
    // ghutra crown + agal
    g.beginPath(); g.moveTo(cx - hw * 0.5, headTop + hh * 0.42);
    g.bezierCurveTo(cx - hw * 0.5, headTop - 30, cx + hw * 0.5, headTop - 30, cx + hw * 0.5, headTop + hh * 0.42);
    g.quadraticCurveTo(cx, headTop + hh * 0.18, cx - hw * 0.5, headTop + hh * 0.42); g.closePath();
    fillInk(g, role === 'man_red' ? '#f4f1ea' : '#f7f6f1');
    if (role === 'man_red') checker(g, cx - hw * 0.5, headTop - 20, hw, hh * 0.45);
    g.beginPath(); g.ellipse(cx, headTop + hh * 0.06, hw * 0.4, 20, 0, 0, Math.PI * 2); g.strokeStyle = '#111'; g.lineWidth = 16; g.stroke();
    if (role === 'elder') { g.beginPath(); g.moveTo(cx - 60, headCY + 50); g.quadraticCurveTo(cx, headCY + 150, cx + 60, headCY + 50); g.closePath(); fillInk(g, '#efefef', 6); }
    else { line(g, [[cx - 22, headCY + 56], [cx + 30, headCY + 56]], 11, '#2b2126'); }
  }
  if (role === 'kid') { g.beginPath(); g.ellipse(cx, headTop + 18, hw * 0.42, 34, 0, Math.PI, 0); fillInk(g, '#fafafa'); }
  if (role === 'soldier') { g.beginPath(); g.ellipse(cx, headTop + 40, hw * 0.58, hh * 0.3, 0, Math.PI, 0); fillInk(g, '#55542f'); line(g, [[cx - hw * 0.6, headTop + 40], [cx + hw * 0.6, headTop + 40]], 14, '#4a4928'); }
  if (role === 'officer') { g.beginPath(); g.ellipse(cx - 20, headTop + 28, hw * 0.52, 44, -0.15, 0, Math.PI * 2); fillInk(g, '#7a2430'); }
  if (role === 'worker') { g.beginPath(); g.ellipse(cx, headTop + 40, hw * 0.55, hh * 0.28, 0, Math.PI, 0); fillInk(g, '#f2f2ee'); line(g, [[cx - hw * 0.62, headTop + 40], [cx + hw * 0.62, headTop + 40]], 14, '#dcdcd6'); }
  if (role === 'diplomat') { g.beginPath(); g.ellipse(cx, headTop + 30, hw * 0.46, 40, 0, Math.PI, 0); fillInk(g, '#3a2b25'); }
  if (role === 'nurse') { g.beginPath(); g.ellipse(cx, headCY, hw * 0.58, hh * 0.6, 0, Math.PI * 1.02, -0.02); fillInk(g, '#e9eef2'); }
  faceFeatures(g, cx + 4, headCY + (robe && role !== 'kid' ? 18 : 0), hw, p);
  g.restore();
}

function checker(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  g.save(); g.clip();
  g.strokeStyle = 'rgba(190,40,48,0.8)'; g.lineWidth = 7;
  for (let i = -h; i < w + h; i += 26) {
    g.beginPath(); g.moveTo(x + i, y); g.lineTo(x + i + h, y + h); g.stroke();
    g.beginPath(); g.moveTo(x + i + h, y); g.lineTo(x + i, y + h); g.stroke();
  }
  g.restore();
}

function bodyColors(role: Role) {
  switch (role) {
    case 'soldier': return {torso: '#6f6c3e', sleeve: '#6f6c3e', legs: '#5f5c34', shoes: '#2a2420'};
    case 'officer': return {torso: '#566142', sleeve: '#566142', legs: '#4b553a', shoes: '#1f1a18'};
    case 'diplomat': return {torso: '#2d3448', sleeve: '#2d3448', legs: '#262c3d', shoes: '#18151a'};
    case 'worker': return {torso: '#cf4b2f', sleeve: '#cf4b2f', legs: '#b8412a', shoes: '#3a2c22'};
    case 'woman': return {torso: '#1e1b22', sleeve: '#1e1b22', legs: '#1e1b22', shoes: '#2a2430'};
    case 'nurse': return {torso: '#f4f4f2', sleeve: '#f4f4f2', legs: '#f4f4f2', shoes: '#ddd'};
    default: return {torso: '#f2efe6', sleeve: '#f2efe6', legs: '#f2efe6', shoes: '#6b4a32'};
  }
}

// Flag texture for hand flags and poles
const flagCache = new Map<string, THREE.CanvasTexture>();
export function flagTexture(kind: string): THREE.CanvasTexture {
  let t = flagCache.get(kind);
  if (t) return t;
  const c = document.createElement('canvas'); c.width = 240; c.height = 120;
  const g = c.getContext('2d')!;
  const band = (cols: string[]) => cols.forEach((col, i) => { g.fillStyle = col; g.fillRect(0, (i * 120) / cols.length, 240, 120 / cols.length + 1); });
  if (kind === 'kuwait') {
    band(['#007a3d', '#ffffff', '#ce1126']);
    g.fillStyle = '#000'; g.beginPath(); g.moveTo(0, 0); g.lineTo(60, 40); g.lineTo(60, 80); g.lineTo(0, 120); g.closePath(); g.fill();
  } else if (kind === 'oman') {
    band(['#ffffff', '#db161b', '#008000']); g.fillStyle = '#db161b'; g.fillRect(0, 0, 70, 120);
  } else if (kind === 'uae') {
    band(['#00732f', '#ffffff', '#000000']); g.fillStyle = '#ff0000'; g.fillRect(0, 0, 64, 120);
  } else if (kind === 'qatar') {
    g.fillStyle = '#8a1538'; g.fillRect(0, 0, 240, 120); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 0); g.lineTo(80, 0);
    for (let i = 0; i < 9; i++) { g.lineTo(100, (i + 0.5) * 120 / 9); g.lineTo(80, (i + 1) * 120 / 9); } g.lineTo(0, 120); g.closePath(); g.fill();
  } else if (kind === 'bahrain') {
    g.fillStyle = '#ce1126'; g.fillRect(0, 0, 240, 120); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 0); g.lineTo(70, 0);
    for (let i = 0; i < 5; i++) { g.lineTo(95, (i + 0.5) * 24); g.lineTo(70, (i + 1) * 24); } g.lineTo(0, 120); g.closePath(); g.fill();
  } else if (kind === 'saudi') {
    g.fillStyle = '#006c35'; g.fillRect(0, 0, 240, 120); g.fillStyle = '#fff'; g.fillRect(70, 78, 110, 6); g.fillRect(70, 40, 110, 22);
  } else {
    g.fillStyle = '#e9e4d4'; g.fillRect(0, 0, 240, 120);
  }
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 234, 114);
  t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  flagCache.set(kind, t);
  return t;
}

// Arabic text sprite (map labels, signs). Chromium shapes Arabic in Canvas2D.
const textCache = new Map<string, {tex: THREE.CanvasTexture; aspect: number}>();
export function textTexture(text: string, color = '#2a1d2c', bg = 'rgba(255,250,240,0.92)', size = 64) {
  const k = `${text}|${color}|${bg}|${size}`;
  let r = textCache.get(k);
  if (r) return r;
  const c = document.createElement('canvas');
  const g = c.getContext('2d')!;
  const font = `800 ${size}px Cairo, Tajawal, sans-serif`;
  g.font = font;
  const w = Math.ceil(g.measureText(text).width + size * 0.9), h = Math.ceil(size * 1.6);
  c.width = w; c.height = h;
  g.font = font; g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (bg !== 'none') {
    g.fillStyle = bg; const r0 = h * 0.35;
    g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, r0); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  }
  g.fillStyle = color; g.fillText(text, w / 2, h / 2 + size * 0.06);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  r = {tex, aspect: w / h};
  textCache.set(k, r);
  return r;
}
