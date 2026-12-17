// Camera-facing cartoon cards (people, crowds, hand flags). They carry their own plum ink.
import React, {createContext, useContext} from 'react';
import * as THREE from 'three';
import {flagTexture, personTexture} from './toon';
import {LOOK, rng} from './world';
import type {Act, CastMember, Face, Light, Role} from './types';
import {castPos} from './camera';

export type Ctx = {pos: THREE.Vector3; t: number; light: Light; frame: number; dur: number; path: {pos: THREE.Vector3; look: THREE.Vector3}[]};
export const CamCtx = createContext<Ctx>({pos: new THREE.Vector3(0, 2, 10), t: 0, light: 'day', frame: 0, dur: 5, path: []});

// True if a prop at p (radius r) would sit in front of the lens anywhere along this shot's camera path.
export function blocked(ctx: Ctx, p: [number, number, number], r = 1.5): boolean {
  const q = new THREE.Vector3(p[0], Math.max(p[1], 1.5), p[2]);
  for (const c of ctx.path) {
    if (c.pos.distanceTo(q) < r + 3) return true;
    const seg = new THREE.Line3(c.pos, c.look);
    const cl = new THREE.Vector3(); seg.closestPointToPoint(q, true, cl);
    const along = cl.distanceTo(c.pos), toLook = c.pos.distanceTo(c.look);
    if (cl.distanceTo(q) < r + 0.8 && along < toLook * 0.85) return true;
  }
  return false;
}

const PH = 1.866, PW = 1.12; // plane size for a 1.75 m adult
const planeGeo = new THREE.PlaneGeometry(PW, PH);
planeGeo.translate(0, PH / 2 - PH * 0.025, 0);
const matCache = new Map<string, THREE.MeshBasicMaterial>();
function cardMat(tex: THREE.Texture, tint: string) {
  const k = tex.uuid + tint;
  let m = matCache.get(k);
  if (!m) { m = new THREE.MeshBasicMaterial({map: tex, transparent: true, alphaTest: 0.45, color: tint, fog: true}); matCache.set(k, m); }
  return m;
}

export const Person: React.FC<{role: Role; act?: Act; face?: Face; x: number; z: number; seed: number; flag?: string; scale?: number; member?: CastMember; idx?: number; n?: number}> = ({role, act: act0 = 'stand', face = 'neutral', x: x0, z: z0, seed, flag, scale = 1, member, idx = 0, n = 1}) => {
  const {pos, t, light, frame} = useContext(CamCtx);
  // walk paths (feet cycle from distance walked: no slide) and timed gestures
  let act: Act = act0, x = x0, z = z0, walkDist = -1, walkDir = 1;
  if (member?.path && member.path.length > 1) { const p = castPos(member, idx, n, t); x = p.x; z = p.z; walkDir = p.dir; if (p.moving) { act = 'walk'; walkDist = p.dist; } else if (act0 === 'walk') act = 'stand'; }
  if (member?.gesture && t >= member.gesture.from && t < member.gesture.to && walkDist < 0) act = member.gesture.act;
  const r = rng(seed)();
  const moving = act === 'walk' || act === 'run';
  const speed = act === 'run' ? 3.2 : 1.25;
  const pathWalk = walkDist >= 0;
  const dir = pathWalk ? walkDir : seed % 2 ? 1 : -1;
  const px = moving && !pathWalk ? x + dir * speed * t : x;
  const blinkPeriod = Math.floor(30 * (0.8 + r * 1.6));
  const blink = (frame + seed * 7) % blinkPeriod < 4;
  const mouth = false; // no lip flapping: the narrator speaks, not the characters (it read as flicker)
  // walk: 6-frame cycle; gestures: 16 smooth phases over a slow 2.4-4 s loop (small steps, no pops)
  const wf = moving ? (pathWalk ? Math.floor(walkDist / 0.16) % 6 : Math.floor(t * (act === 'run' ? 12 : 8)) % 6) : (act === 'cheer' || act === 'wave' || act === 'talk' ? Math.floor(((t + seed * 0.37) / (act === 'cheer' ? 2.4 : 4)) * 16) % 16 : 0);
  const tex = personTexture(role, {act, frame: wf, blink, mouth, face, skin: seed % 4});
  const yaw = Math.atan2(pos.x - px, pos.z - z);
  const flip = moving && dir < 0 ? -1 : 1;
  return (
    <group position={[px, 0, z]} rotation={[0, yaw, 0]} scale={[scale * flip, scale, scale]}>
      <mesh geometry={planeGeo} material={cardMat(tex, LOOK[light].card)} />
      {flag && act === 'cheer' && (
        <group position={[0.62, 1.95, 0.02]} rotation={[0, 0, -0.15 + 0.1 * Math.sin(t * 4 + seed)]}>
          <mesh position={[0, -0.35, 0]}><boxGeometry args={[0.03, 0.9, 0.03]} /><meshBasicMaterial color="#3a2a20" /></mesh>
          <mesh position={[0.3, 0, 0]}><planeGeometry args={[0.6, 0.3]} /><meshBasicMaterial map={flagTexture(flag)} color={LOOK[light].card} side={THREE.DoubleSide} /></mesh>
        </group>
      )}
    </group>
  );
};

export const Cast: React.FC<{cast?: CastMember[]; crowd?: number; seed: number; area?: [number, number, number, number]}> = ({cast = [], crowd = 0, seed, area = [-12, 12, -9, -2]}) => {
  const rnd = rng(seed + 99);
  const cheer = cast.some((c) => c.act === 'cheer');
  const flag = cast.find((c) => c.flag)?.flag;
  const roles: Role[] = ['man', 'man_red', 'woman', 'man', 'kid', 'elder', 'man_red', 'woman'];
  const extras = Array.from({length: crowd}, (_, i) => {
    const role = roles[Math.floor(rnd() * roles.length)];
    return {role, x: area[0] + rnd() * (area[1] - area[0]), z: area[2] + rnd() * (area[3] - area[2]),
      act: (cheer ? (rnd() < 0.7 ? 'cheer' : 'wave') : rnd() < 0.15 ? 'walk' : rnd() < 0.3 ? 'talk' : 'stand') as Act,
      face: (cheer ? 'happy' : 'neutral') as Face, flag: cheer && rnd() < 0.5 ? flag ?? 'kuwait' : undefined, seed: seed * 31 + i};
  }).sort((a, b) => a.z - b.z);
  const n = cast.length;
  return (
    <>
      {extras.map((e, i) => <Person key={'x' + i} {...e} />)}
      {cast.map((c, i) => (
        <Person key={i} role={c.role} act={c.act} face={c.face} flag={c.flag} member={c} idx={i} n={n}
          x={c.x ?? (i - (n - 1) / 2) * 1.6} z={c.z ?? 0} seed={seed * 7 + i * 13 + 1} />
      ))}
    </>
  );
};
