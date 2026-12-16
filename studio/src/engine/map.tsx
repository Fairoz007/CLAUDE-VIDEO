// Animated 3D map from Natural Earth countries (public/geo/countries.json). Arabic labels, pins, growing arrows.
import React, {useContext, useMemo} from 'react';
import * as THREE from 'three';
import {CamCtx} from './cast';
import {textTexture} from './toon';
import {geo, smooth, toon} from './world';
import type {LonLat, MapSpec} from './types';

export type Feature = {properties: {iso: string; en: string; ar: string; lon: number; lat: number}; geometry: {type: string; coordinates: any}};
let FEATURES: Feature[] = [];
export function setFeatures(f: Feature[]) { FEATURES = f; }

export const UNIT = 4; // scene units per degree
export function project(ll: LonLat, focus: LonLat): [number, number] {
  const c = Math.cos((focus[1] * Math.PI) / 180);
  return [(ll[0] - focus[0]) * c * UNIT, -(ll[1] - focus[1]) * UNIT];
}

function polys(f: Feature): number[][][][] {
  return f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
}

function ribbon(rings: [number, number][][], w: number, y: number) {
  const pos: number[] = [];
  for (const ring of rings) for (let i = 0; i < ring.length - 1; i++) {
    const [x1, z1] = ring[i], [x2, z2] = ring[i + 1];
    const dx = x2 - x1, dz = z2 - z1, L = Math.hypot(dx, dz) || 1;
    const nx = (-dz / L) * w / 2, nz = (dx / L) * w / 2;
    pos.push(x1 - nx, y, z1 - nz, x2 - nx, y, z2 - nz, x2 + nx, y, z2 + nz, x1 - nx, y, z1 - nz, x2 + nx, y, z2 + nz, x1 + nx, y, z1 + nz);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  return g;
}

const inkLine = new THREE.MeshBasicMaterial({color: '#1d1620', side: THREE.DoubleSide});

export const MapSet: React.FC<{spec: MapSpec}> = ({spec}) => {
  const {t, dur} = useContext(CamCtx);
  const span = Math.max(9, spec.span ?? 14);
  const focus = spec.focus;
  const built = useMemo(() => {
    const half = span * 1.1, halfLat = span * 0.8;
    const out: {iso: string; ar: string; geom: THREE.BufferGeometry; edge: THREE.BufferGeometry; label?: [number, number]}[] = [];
    for (const f of FEATURES) {
      let inView = false;
      const rings2: [number, number][][] = [];
      const shapes: THREE.Shape[] = [];
      for (const poly of polys(f)) {
        const pr = poly.map((ring) => ring.map((p) => project([p[0], p[1]], focus)));
        const any = poly[0].some((p) => Math.abs(p[0] - focus[0]) < half && Math.abs(p[1] - focus[1]) < halfLat);
        if (!any) continue;
        inView = true;
        const sh = new THREE.Shape(pr[0].map(([x, z]) => new THREE.Vector2(x, -z)));
        for (const hole of pr.slice(1)) sh.holes.push(new THREE.Path(hole.map(([x, z]) => new THREE.Vector2(x, -z))));
        shapes.push(sh);
        rings2.push(...(pr as [number, number][][]));
      }
      if (!inView) continue;
      const g = new THREE.ShapeGeometry(shapes);
      g.rotateX(-Math.PI / 2);
      const lab = f.properties.lon != null ? project([f.properties.lon, f.properties.lat], focus) : undefined;
      out.push({iso: f.properties.iso, ar: f.properties.ar, geom: g, edge: ribbon(rings2, 0.09 * span / 14, 0.02), label: lab});
    }
    return out;
  }, [focus[0], focus[1], span]);
  const hl = new Set(spec.highlight ?? []), red = new Set(spec.red ?? []), dim = new Set(spec.dim ?? []);
  const lift = smooth(t / 1.2);
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} material={toon('#8cc3df')}><planeGeometry args={[2000, 2000]} /></mesh>
      {built.map((c) => {
        const isH = hl.has(c.iso), isR = red.has(c.iso);
        const col = isR ? '#d8574b' : isH ? '#f1b84a' : dim.has(c.iso) ? '#cfc6b3' : '#ece0c2';
        const h = (isH || isR ? 0.35 + 0.9 * lift : 0.35) * span / 14;
        return (
          <group key={c.iso}>
            <mesh geometry={c.geom} material={toon(col)} position={[0, h, 0]} />
            <mesh geometry={c.geom} material={toon(isR ? '#9c3a32' : isH ? '#b9832c' : '#b8ab8c')} position={[0, h * 0.5, 0]} scale={[1, 1, 1]} />
            <mesh geometry={c.edge} material={inkLine} position={[0, h, 0]} />
          </group>
        );
      })}
      {spec.labels !== false && built.filter((c) => c.label && c.ar && !(spec.pins ?? []).some((p) => p.label && Math.hypot(project(p.at, focus)[0] - c.label![0], project(p.at, focus)[1] - c.label![1]) < span * 0.5) && Math.abs(c.label[0]) < span * 2.6 && Math.abs(c.label[1]) < span * 1.9).map((c) => {
        const {tex, aspect} = textTexture(c.ar, hl.has(c.iso) || red.has(c.iso) ? '#2a1d2c' : '#4a3d40', 'none', 70);
        const s = (span / 14) * (hl.has(c.iso) || red.has(c.iso) ? 2.4 : 1.7);
        return (
          <mesh key={'l' + c.iso} position={[c.label![0], 2.2 * span / 14, c.label![1]]} rotation={[-Math.PI / 2.6, 0, 0]}>
            <planeGeometry args={[s * aspect, s]} /><meshBasicMaterial map={tex} transparent depthWrite={false} />
          </mesh>
        );
      })}
      {(spec.pins ?? []).map((p, i) => {
        const [x, z] = project(p.at, focus);
        const k = smooth((t - (p.t0 ?? Math.min(0.7, 0.08 + i * 0.12)) * dur) / 0.5);
        if (k <= 0) return null;
        const s = span / 14;
        const lab = p.label ? textTexture(p.label, '#2a1d2c', 'rgba(255,250,240,0.95)', 64) : null;
        return (
          <group key={'p' + i} position={[x, 0, z]}>
            <mesh geometry={geo('cone', 1, 1, 12)} material={toon(p.color ?? '#c0392b')} position={[0, (2.3 - (1 - k) * 4) * s, 0]} rotation={[Math.PI, 0, 0]} scale={[0.5 * s, 1.6 * s, 0.5 * s]} />
            <mesh geometry={geo('sph', 1, 1, 12)} material={toon(p.color ?? '#c0392b')} position={[0, (3.3 - (1 - k) * 4) * s, 0]} scale={0.6 * s} />
            {lab && <mesh position={[0, 5.2 * s, 0]} rotation={[-Math.PI / 3.2, 0, 0]} scale={k}><planeGeometry args={[1.6 * s * lab.aspect, 1.6 * s]} /><meshBasicMaterial map={lab.tex} transparent depthWrite={false} /></mesh>}
          </group>
        );
      })}
      {(spec.arrows ?? []).map((a, i) => <MapArrow key={'a' + i} a={a} focus={focus} span={span} t={t} i={i} dur={dur} />)}
    </>
  );
};

const MapArrow: React.FC<{a: NonNullable<MapSpec['arrows']>[number]; focus: LonLat; span: number; t: number; i: number; dur: number}> = ({a, focus, span, t, i, dur}) => {
  const s = span / 14;
  const [x1, z1] = project(a.from, focus), [x2, z2] = project(a.to, focus);
  const t0 = (a.t0 ?? Math.min(0.6, 0.1 + i * 0.2)) * dur, t1 = (a.t1 ?? Math.min(0.95, 0.6 + i * 0.15)) * dur;
  const k = smooth((t - t0) / Math.max(0.5, t1 - t0));
  const curve = useMemo(() => new THREE.QuadraticBezierCurve3(new THREE.Vector3(x1, 1.6 * s, z1), new THREE.Vector3((x1 + x2) / 2, 1.6 * s + Math.hypot(x2 - x1, z2 - z1) * 0.25, (z1 + z2) / 2), new THREE.Vector3(x2, 1.6 * s, z2)), [x1, z1, x2, z2, s]);
  if (k <= 0.01) return null;
  const pts = curve.getPoints(40).slice(0, Math.max(2, Math.ceil(41 * k)));
  const sub = new THREE.CatmullRomCurve3(pts);
  const tip = pts[pts.length - 1], prev = pts[pts.length - 2];
  const dir = new THREE.Vector3().subVectors(tip, prev).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  const col = a.color ?? '#c0392b';
  return (
    <>
      <mesh material={toon(col)}><tubeGeometry args={[sub, 40, 0.32 * s, 8, false]} /></mesh>
      <mesh material={new THREE.MeshBasicMaterial({color: '#1d1620', side: THREE.BackSide})}><tubeGeometry args={[sub, 40, 0.42 * s, 8, false]} /></mesh>
      <mesh geometry={geo('cone', 1, 1, 12)} material={toon(col)} position={tip} quaternion={q} scale={[0.9 * s, 1.8 * s, 0.9 * s]} />
    </>
  );
};
