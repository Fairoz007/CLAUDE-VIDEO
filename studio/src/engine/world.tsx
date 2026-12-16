// Shared look: toon materials, ink hulls, sky, light presets.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Light} from './types';

export const OUTLINE = '#0b0a0c';

export const LOOK: Record<Light, {top: string; horizon: string; sun: [number, number]; sunCol: string; sunI: number; amb: string; ambI: number; fog: [number, number]; card: string; ground: string}> = {
  day:    {top: '#3e7fd2', horizon: '#b8d0ec', sun: [75, 48], sunCol: '#fff4e2', sunI: 2.3, amb: '#9fb3d6', ambI: 1.15, fog: [60, 420], card: '#ffffff', ground: '#e2c99a'},
  golden: {top: '#f0a868', horizon: '#ffd08a', sun: [20, 9], sunCol: '#ffb36b', sunI: 2.4, amb: '#6d63a8', ambI: 1.0, fog: [50, 360], card: '#ffe2c2', ground: '#e0b47e'},
  dawn:   {top: '#5b6fa8', horizon: '#f3b38a', sun: [100, 6], sunCol: '#ffc49a', sunI: 1.7, amb: '#6f78ad', ambI: 1.05, fog: [40, 320], card: '#f4dcd0', ground: '#c9ae8c'},
  night:  {top: '#0b1430', horizon: '#2a3560', sun: [220, 40], sunCol: '#9fb4ff', sunI: 0.9, amb: '#3a4a8a', ambI: 0.75, fog: [30, 260], card: '#9aa6d6', ground: '#4b4a5c'},
  smoke:  {top: '#262022', horizon: '#7a5a46', sun: [60, 20], sunCol: '#ff9a5a', sunI: 1.4, amb: '#6a5a5a', ambI: 0.9, fog: [20, 200], card: '#d9b9a6', ground: '#8b7358'},
};

let gradTex: THREE.DataTexture | null = null;
function grad() {
  if (!gradTex) {
    gradTex = new THREE.DataTexture(new Uint8Array([105, 105, 105, 255, 185, 185, 185, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat);
    gradTex.minFilter = gradTex.magFilter = THREE.NearestFilter; gradTex.needsUpdate = true;
  }
  return gradTex;
}
const matCache = new Map<string, THREE.Material>();
export function toon(color: string, emissive?: string, ei = 0): THREE.Material {
  const k = `${color}|${emissive}|${ei}`;
  let m = matCache.get(k);
  if (!m) {
    m = new THREE.MeshToonMaterial({color, gradientMap: grad(), emissive: emissive ?? '#000000', emissiveIntensity: ei});
    matCache.set(k, m);
  }
  return m;
}
const inkMat = new THREE.MeshBasicMaterial({color: OUTLINE, side: THREE.BackSide});

const geoCache = new Map<string, THREE.BufferGeometry>();
export function geo(kind: 'box' | 'cyl' | 'sph' | 'cone' | 'hemi', a = 1, b = 1, seg = 12): THREE.BufferGeometry {
  const k = `${kind}|${a}|${b}|${seg}`;
  let g = geoCache.get(k);
  if (!g) {
    g = kind === 'box' ? new THREE.BoxGeometry(1, 1, 1)
      : kind === 'cyl' ? new THREE.CylinderGeometry(a, b, 1, seg)
      : kind === 'cone' ? new THREE.ConeGeometry(1, 1, seg)
      : kind === 'hemi' ? new THREE.SphereGeometry(1, seg, Math.ceil(seg / 2), 0, Math.PI * 2, 0, Math.PI / 2)
      : new THREE.SphereGeometry(1, seg, Math.ceil(seg * 0.75));
    geoCache.set(k, g);
  }
  return g;
}

type V3 = [number, number, number];
// A toon mesh with an ink hull (back faces, scaled out by a constant world thickness).
export const T: React.FC<{g: THREE.BufferGeometry; c: string; p?: V3; s?: V3; r?: V3; ink?: number; e?: string; ei?: number; noInk?: boolean}> =
  ({g, c, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0], ink = 0.06, e, ei, noInk}) => {
    const hull: V3 = [s[0] + 2 * ink, s[1] + 2 * ink, s[2] + 2 * ink];
    return (
      <group position={p} rotation={r}>
        <mesh geometry={g} material={toon(c, e, ei)} scale={s} />
        {!noInk && <mesh geometry={g} material={inkMat} scale={hull} />}
      </group>
    );
  };

export const Sky: React.FC<{light: Light}> = ({light}) => {
  const L = LOOK[light];
  const mat = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {top: {value: new THREE.Color(L.top)}, hor: {value: new THREE.Color(L.horizon)}},
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; varying vec3 vP; void main(){ float h = clamp(vP.y,0.0,1.0); vec3 c = mix(hor, top, pow(h,0.55)); if(vP.y<0.0) c = hor; gl_FragColor = vec4(c,1.0);}',
  }), [L.top, L.horizon]);
  return <mesh material={mat} scale={900} geometry={geo('sph', 1, 1, 24)} />;
};

export const Lights: React.FC<{light: Light}> = ({light}) => {
  const L = LOOK[light];
  const az = (L.sun[0] * Math.PI) / 180, el = (L.sun[1] * Math.PI) / 180;
  const pos: V3 = [Math.cos(el) * Math.sin(az) * 100, Math.sin(el) * 100, Math.cos(el) * Math.cos(az) * 100];
  return (
    <>
      <hemisphereLight args={[L.amb, L.ground, L.ambI]} />
      <directionalLight position={pos} intensity={L.sunI} color={L.sunCol} />
      <fog attach="fog" args={[L.horizon, L.fog[0], L.fog[1]]} />
      <color attach="background" args={[L.horizon]} />
    </>
  );
};

// Deterministic random
export function rng(seed: number) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
export const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * t * (t * (t * 6 - 15) + 10); };
