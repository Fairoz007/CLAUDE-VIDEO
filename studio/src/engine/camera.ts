// Camera: per-set vantage points (varied by seed) + one move per shot. Every hold creeps.
import * as THREE from 'three';
import {UNIT} from './map';
import {rng, smooth} from './world';
import type {CastMember, Shot} from './types';

export const WALK = 1.25;
// Where a cast member stands at shot-local time t (walk paths at WALK m/s). Returns x, z, distance walked, moving, heading sign.
export function castPos(c: CastMember, i: number, n: number, t: number) {
  const base: [number, number] = [c.x ?? (i - (n - 1) / 2) * 1.6, c.z ?? 0];
  const path = c.path && c.path.length ? c.path : [base];
  let total = 0; const seg: number[] = [];
  for (let k = 1; k < path.length; k++) { const L = Math.hypot(path[k][0] - path[k - 1][0], path[k][1] - path[k - 1][1]); seg.push(L); total += L; }
  const dist = Math.min(total, Math.max(0, (t - (c.t0 ?? 0)) * WALK));
  let acc = 0, x = path[0][0], z = path[0][1], dir = 1;
  for (let k = 0; k < seg.length; k++) { const a = path[k], b = path[k + 1]; dir = b[0] >= a[0] ? 1 : -1;
    if (dist <= acc + seg[k] || k === seg.length - 1) { const u = seg[k] ? Math.min(1, (dist - acc) / seg[k]) : 0; x = a[0] + (b[0] - a[0]) * u; z = a[1] + (b[1] - a[1]) * u; break; } acc += seg[k]; }
  return {x, z, dist, moving: path.length > 1 && t >= (c.t0 ?? 0) && dist < total, dir};
}

type V = [number, number, number];
const VANTAGE: Record<string, {pos: V; look: V}[]> = {
  city: [{pos: [-4, 3.2, 15], look: [4, 2.6, 0]}, {pos: [-18, 1.7, 2.5], look: [10, 2.2, -1]}, {pos: [0, 16, 34], look: [0, 3, -4]}, {pos: [6, 2.4, 9], look: [-3, 2.0, -2]}],
  desert: [{pos: [12, 3.2, 17], look: [0, 1.8, -2]}, {pos: [-22, 1.8, 4], look: [6, 1.6, -2]}, {pos: [0, 22, 40], look: [0, 0, -10]}, {pos: [4, 2.2, 8], look: [-2, 1.6, -2]}],
  room: [{pos: [0, 2.3, 7.5], look: [0, 1.5, -1.2]}, {pos: [4.5, 2.0, 4.5], look: [-1, 1.5, -1.5]}, {pos: [-4, 2.6, 5], look: [1, 1.4, -1.5]}],
  council: [{pos: [0, 7, 16], look: [0, 2.5, -8]}, {pos: [9, 3.5, 9], look: [-3, 2.2, -8]}, {pos: [-2, 2.6, 4], look: [0, 2.6, -12]}],
  palace: [{pos: [0, 3, 20], look: [0, 6, -20]}, {pos: [-18, 2, 6], look: [4, 5, -18]}, {pos: [10, 12, 26], look: [-2, 6, -22]}],
  sea: [{pos: [0, 6, 30], look: [0, 2, -30]}, {pos: [-20, 3, 10], look: [10, 2, -40]}, {pos: [0, 30, 50], look: [0, 0, -20]}],
  title: [{pos: [10, 2.0, 14], look: [-4, 4.5, -6]}],
};

export function cameraAt(shot: Shot, t: number, dur: number): {pos: THREE.Vector3; look: THREE.Vector3; fov: number; roll: number} {
  if (shot.camKeys && shot.camKeys.length > 1) {
    const K = shot.camKeys; let i = 0; while (i < K.length - 2 && t > K[i + 1].t) i++;
    const a = K[i], b = K[i + 1]; const u = smooth(Math.min(1, Math.max(0, (t - a.t) / Math.max(0.01, b.t - a.t))));
    const pos = new THREE.Vector3(...a.pos).lerp(new THREE.Vector3(...b.pos), u);
    let look = new THREE.Vector3(...a.look).lerp(new THREE.Vector3(...b.look), u);
    const cast = shot.cast ?? [];
    if (shot.aim !== undefined && cast[shot.aim]) { const p = castPos(cast[shot.aim], shot.aim, cast.length, t); look = look.lerp(new THREE.Vector3(p.x, look.y, p.z), 0.85); }
    return {pos, look, fov: (a.fov ?? 38) + ((b.fov ?? 38) - (a.fov ?? 38)) * u, roll: 0};
  }
  const r = rng((shot.seed ?? 1) * 17 + 5);
  const u = t / Math.max(0.1, dur);
  const e = smooth(u * 0.85 + 0.15 * u * u); // eased but never fully static
  let pos: THREE.Vector3, look: THREE.Vector3;
  if (shot.set === 'map') {
    const span = Math.max(9, shot.map?.span ?? 14);
    const d = span * UNIT * 1.25;
    pos = new THREE.Vector3(0, d * 0.95, d * 0.62);
    look = new THREE.Vector3(0, 0, -span * 0.15);
  } else {
    const list = VANTAGE[shot.set] ?? VANTAGE.city;
    const v = list[Math.floor(r() * list.length)];
    pos = new THREE.Vector3(...v.pos); look = new THREE.Vector3(...v.look);
    const cast = shot.cast ?? [];
    const outdoor = ['city', 'desert', 'palace', 'sea', 'title'].includes(shot.set);
    if (cast.length && outdoor && r() < 0.8) {
      // character shot: frame the cast at 5-9 m, eye-ish height, from a seeded angle
      const n = cast.length;
      const cx = cast.reduce((s, c, i) => s + (c.x ?? (i - (n - 1) / 2) * 1.6), 0) / n;
      const cz = cast.reduce((s, c) => s + (c.z ?? 0), 0) / n;
      look = new THREE.Vector3(cx, 1.25, cz);
      const ang = (r() - 0.5) * 1.1, dist = 4.5 + n * 1.0 + r() * 2;
      pos = new THREE.Vector3(cx + Math.sin(ang) * dist, 1.6 + r() * 1.2, cz + Math.cos(ang) * dist);
    }
  }
  let move = shot.cam ?? (shot.set === 'map' ? 'push' : (['push', 'orbit', 'pan', 'crane'] as const)[Math.floor(r() * 4)]);
  if (move === 'aerial' && (shot.cast ?? []).length) move = 'crane';
  if (shot.set === 'map' && move !== 'push' && move !== 'pull') move = 'push';
  const toT = new THREE.Vector3().subVectors(look, pos);
  const side = r() < 0.5 ? -1 : 1;
  switch (move) {
    case 'push': pos.addScaledVector(toT, 0.16 * e); break;
    case 'pull': pos.addScaledVector(toT, 0.16 * (1 - e)); break;
    case 'orbit': {
      const a = side * 0.32 * (e - 0.5);
      const off = new THREE.Vector3().subVectors(pos, look).applyAxisAngle(new THREE.Vector3(0, 1, 0), a);
      pos = look.clone().add(off); pos.addScaledVector(toT, 0.05 * e); break;
    }
    case 'pan': { const dx = side * 7 * (e - 0.5); pos.x += dx; look.x += dx; pos.addScaledVector(toT, 0.05 * e); break; }
    case 'crane': pos.y += 5 * e - 1.5; pos.addScaledVector(toT, 0.06 * e); break;
    case 'track': { const dx = 6 * t; pos.x += dx - 20; look.x += dx - 20; break; }
    case 'aerial': {
      const off = new THREE.Vector3().subVectors(pos, look); off.y = Math.max(off.y, 28);
      off.applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.25 * e); pos = look.clone().add(off); break;
    }
  }
  const roll = (shot.set === 'map' ? 0 : side * 0.035) * (0.4 + 0.6 * e);
  return {pos, look, fov: shot.set === 'map' ? 40 : 38, roll};
}
