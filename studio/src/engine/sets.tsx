// Reusable sets. Each is generic (Gulf city, desert, room, council, sea, palace) and driven by Shot fields.
import React, {useContext, useMemo} from 'react';
import * as THREE from 'three';
import {CamCtx, Person, blocked} from './cast';
import {flagTexture, textTexture} from './toon';
import {LOOK, T, geo, rng, toon} from './world';
import type {Shot} from './types';

const BOX = geo('box');
const has = (s: Shot, k: string) => (s.fx ?? []).includes(k) || (s.props ?? []).includes(k);

// ---------- props
export const Palm: React.FC<{p: [number, number, number]; h?: number; seed?: number}> = ({p, h = 7, seed = 1}) => {
  const r = rng(seed); const lean = (r() - 0.5) * 0.25;
  const segs = 5;
  return (
    <group position={p} rotation={[0, r() * 6.28, lean]}>
      {Array.from({length: segs}, (_, i) => (
        <T key={i} g={geo('cyl', 0.16, 0.2, 8)} c="#8a6a48" p={[Math.sin(i * 0.3) * 0.1 * i, (i + 0.5) * (h / segs), 0]} s={[1, h / segs + 0.05, 1]} ink={0.03} />
      ))}
      {Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <T key={'f' + i} g={geo('cone', 1, 1, 4)} c={i % 2 ? '#4f8a3a' : '#5e9c44'} p={[Math.cos(a) * 1.3, h - 0.2, Math.sin(a) * 1.3]} s={[0.35, 2.8, 0.12]} r={[Math.sin(a) * 1.9, 0, -Math.cos(a) * 1.9]} ink={0.03} />;
      })}
      <T g={geo('sph', 1, 1, 8)} c="#6b4f33" p={[0, h - 0.1, 0]} s={[0.45, 0.35, 0.45]} ink={0.03} />
    </group>
  );
};

const Building: React.FC<{p: [number, number, number]; w: number; d: number; h: number; c: string; seed: number; night: boolean}> = ({p, w, d, h, c, seed, night}) => {
  const r = rng(seed);
  const floors = Math.max(1, Math.round(h / 3.2));
  const win = night ? '#ffd98a' : '#3b4a5c';
  return (
    <group position={p}>
      <T g={BOX} c={c} p={[0, h / 2, 0]} s={[w, h, d]} ink={0.05} />
      <T g={BOX} c={c} p={[0, h + 0.35, 0]} s={[w + 0.3, 0.7, d + 0.3]} ink={0.05} />
      {Array.from({length: floors}, (_, f) => (
        <mesh key={f} geometry={BOX} material={toon(win, night ? '#ffcf70' : undefined, night && r() < 0.75 ? 0.9 : 0)} position={[0, 1.6 + f * 3.2, d / 2 + 0.03]} scale={[w * 0.8, 1.2, 0.06]} />
      ))}
      {Array.from({length: floors}, (_, f) => (
        <mesh key={'b' + f} geometry={BOX} material={toon(win)} position={[0, 1.6 + f * 3.2, -d / 2 - 0.03]} scale={[w * 0.8, 1.2, 0.06]} />
      ))}
      {r() < 0.7 && <T g={geo('cyl', 1, 1, 12)} c={r() < 0.5 ? '#eef2f4' : '#7aa6c8'} p={[w * 0.25, h + 1.3, -d * 0.2]} s={[0.8, 1.4, 0.8]} ink={0.04} />}
      {r() < 0.6 && <T g={BOX} c="#d8d8d2" p={[-w * 0.25, h + 0.95, d * 0.15]} s={[1.1, 0.7, 0.8]} ink={0.04} />}
      <T g={BOX} c="#8f7a62" p={[0, 1.1, d / 2 + 0.05]} s={[1.4, 2.2, 0.1]} ink={0.04} />
    </group>
  );
};

const Mosque: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p}>
    <T g={BOX} c="#efe6d2" p={[0, 3, 0]} s={[12, 6, 12]} />
    <T g={geo('hemi', 1, 1, 20)} c="#5aa0a6" p={[0, 6, 0]} s={[4.5, 4.5, 4.5]} />
    <T g={geo('cyl', 1, 1, 12)} c="#efe6d2" p={[7.5, 9, 0]} s={[1.1, 18, 1.1]} />
    <T g={geo('cyl', 1, 1, 12)} c="#e3d7bd" p={[7.5, 15, 0]} s={[1.7, 0.6, 1.7]} />
    <T g={geo('cone', 1, 1, 12)} c="#5aa0a6" p={[7.5, 19.2, 0]} s={[1.0, 2.4, 1.0]} />
  </group>
);

// A generic seaside tower trio (spires with spheres) as a city landmark.
const Towers: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p}>
    {[[0, 0, 60, 9], [9, 3, 45, 6], [-6, 4, 30, 0]].map(([x, z, h, sr], i) => (
      <group key={i} position={[x, 0, z]}>
        <T g={geo('cone', 1, 1, 16)} c="#e9eef0" p={[0, h / 2, 0]} s={[1.4, h, 1.4]} />
        {sr > 0 && <T g={geo('sph', 1, 1, 20)} c="#3f7f8e" p={[0, h * 0.62, 0]} s={[sr, sr, sr]} />}
        {i === 0 && <T g={geo('sph', 1, 1, 16)} c="#3f7f8e" p={[0, h * 0.86, 0]} s={[3.2, 3.2, 3.2]} />}
      </group>
    ))}
  </group>
);

const Ground: React.FC<{c: string; size?: number}> = ({c, size = 900}) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} material={toon(c)}><planeGeometry args={[size, size]} /></mesh>
);
const Road: React.FC<{len?: number; w?: number; z?: number; x?: number; rotY?: number}> = ({len = 400, w = 10, z = 0, x = 0, rotY = 0}) => (
  <group position={[x, 0.03, z]} rotation={[0, rotY, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#4a4a52')}><planeGeometry args={[len, w]} /></mesh>
    {Array.from({length: Math.floor(len / 8)}, (_, i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-len / 2 + i * 8, 0.03, 0]} material={toon('#f2efe0')}><planeGeometry args={[3, 0.25]} /></mesh>
    ))}
  </group>
);

// ---------- vehicles & fx
export const Tank: React.FC<{p: [number, number, number]; rotY?: number; c?: string}> = ({p, rotY = 0, c = '#6e6a45'}) => (
  <group position={p} rotation={[0, rotY, 0]}>
    <T g={BOX} c="#3a372a" p={[0, 0.5, 1.45]} s={[6.6, 1.0, 0.7]} ink={0.04} />
    <T g={BOX} c="#3a372a" p={[0, 0.5, -1.45]} s={[6.6, 1.0, 0.7]} ink={0.04} />
    <T g={BOX} c={c} p={[0, 1.3, 0]} s={[6.2, 1.0, 3.0]} ink={0.05} />
    <T g={geo('cyl', 1, 1, 12)} c={c} p={[-0.3, 2.1, 0]} s={[1.4, 0.8, 1.4]} ink={0.05} />
    <T g={geo('cyl', 1, 1, 8)} c={c} p={[2.2, 2.15, 0]} s={[0.14, 4.0, 0.14]} r={[0, 0, Math.PI / 2]} ink={0.03} />
  </group>
);
export const Truck: React.FC<{p: [number, number, number]; rotY?: number; c?: string}> = ({p, rotY = 0, c = '#7a7550'}) => (
  <group position={p} rotation={[0, rotY, 0]}>
    <T g={BOX} c={c} p={[1.9, 1.3, 0]} s={[1.8, 1.8, 2.3]} ink={0.04} />
    <T g={BOX} c="#5e5a3c" p={[-0.9, 1.5, 0]} s={[3.8, 2.2, 2.4]} ink={0.04} />
    {[-2, 0, 2].map((x) => [-1.15, 1.15].map((z) => <T key={`${x}${z}`} g={geo('cyl', 1, 1, 10)} c="#1e1c1c" p={[x, 0.5, z]} s={[0.5, 0.35, 0.5]} r={[Math.PI / 2, 0, 0]} ink={0.03} />))}
  </group>
);
export const Heli: React.FC<{p: [number, number, number]; t: number; rotY?: number}> = ({p, t, rotY = 0}) => (
  <group position={p} rotation={[0, rotY, 0.05]}>
    <T g={geo('sph', 1, 1, 12)} c="#5d6046" s={[2.4, 1.1, 1.1]} />
    <T g={geo('cyl', 1, 1, 8)} c="#5d6046" p={[-3, 0.2, 0]} s={[0.25, 3.6, 0.25]} r={[0, 0, Math.PI / 2]} ink={0.03} />
    <group position={[0, 1.2, 0]} rotation={[0, t * 40, 0]}>
      <mesh geometry={BOX} material={toon('#222')} scale={[9, 0.06, 0.3]} />
      <mesh geometry={BOX} material={toon('#222')} scale={[0.3, 0.06, 9]} />
    </group>
  </group>
);
export const Jet: React.FC<{p: [number, number, number]; rotY?: number}> = ({p, rotY = 0}) => (
  <group position={p} rotation={[0, rotY, 0]}>
    <T g={geo('cyl', 1, 1, 10)} c="#8f969c" s={[0.5, 8, 0.5]} r={[0, 0, Math.PI / 2]} />
    <T g={BOX} c="#80878d" p={[0.5, 0, 0]} s={[2.4, 0.12, 7]} ink={0.03} />
    <T g={BOX} c="#80878d" p={[-3.4, 0.9, 0]} s={[1.2, 1.6, 0.12]} ink={0.03} />
  </group>
);
const Ship: React.FC<{p: [number, number, number]; rotY?: number; c?: string}> = ({p, rotY = 0, c = '#9b3b33'}) => (
  <group position={p} rotation={[0, rotY, 0]}>
    <T g={BOX} c={c} p={[0, 1.6, 0]} s={[34, 3.2, 7]} />
    <T g={BOX} c="#3c3c44" p={[0, 3.4, 0]} s={[30, 0.4, 6.4]} ink={0.04} />
    <T g={BOX} c="#f1eee6" p={[-12, 6, 0]} s={[5, 5.5, 6]} />
    <T g={geo('cyl', 1, 1, 10)} c="#2b2b33" p={[-13, 10, 0]} s={[0.9, 3, 0.9]} />
  </group>
);

// Fire column: flickering toon flame cards with a black smoke plume.
const fireMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, fog: false,
  uniforms: {time: {value: 0}},
  vertexShader: 'varying vec2 vU; void main(){vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader: `uniform float time; varying vec2 vU;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){ vec2 p=vU; float w = 0.5 - abs(p.x-0.5); float k = n(vec2(p.x*5., p.y*3.-time*3.))*0.5 + n(vec2(p.x*11., p.y*7.-time*5.))*0.3;
      float shape = w*2.2*(1.0-p.y) - (1.0-p.y)*0.15 + k*0.55 - 0.45*p.y;
      if(shape<0.25) discard;
      vec3 c = shape>0.62 ? vec3(1.0,0.93,0.55) : shape>0.42 ? vec3(1.0,0.62,0.18) : vec3(0.86,0.28,0.1);
      gl_FragColor=vec4(c*1.15,1.0);}`,
});
export const Fire: React.FC<{p: [number, number, number]; s?: number; seed?: number}> = ({p, s = 1, seed = 0}) => {
  const {pos, t} = useContext(CamCtx);
  fireMat.uniforms.time.value = t;
  const yaw = Math.atan2(pos.x - p[0], pos.z - p[2]);
  const puffs = 7;
  return (
    <group position={p}>
      <group rotation={[0, yaw, 0]}>
        <mesh material={fireMat} position={[0, 4 * s, 0]}><planeGeometry args={[5 * s, 8 * s]} /></mesh>
      </group>
      {Array.from({length: puffs}, (_, i) => {
        const k = ((t * 0.12 + i / puffs + seed * 0.13) % 1);
        const y = 7 * s + k * 45 * s, rr = (2.5 + k * 9) * s;
        return <mesh key={i} geometry={geo('sph', 1, 1, 10)} material={toon(i % 2 ? '#1d1a1c' : '#2a2527')} position={[k * 10 * s + Math.sin(i * 3.1) * 2, y, Math.cos(i * 2.3) * 2]} scale={[rr, rr * 0.8, rr]} />;
      })}
    </group>
  );
};

const PoleFlag: React.FC<{p: [number, number, number]; kind: string; t: number}> = ({p, kind, t}) => (
  <group position={p}>
    <T g={geo('cyl', 1, 1, 8)} c="#cfcfd2" p={[0, 4, 0]} s={[0.08, 8, 0.08]} ink={0.02} />
    <mesh position={[0.95, 7.3, 0]} rotation={[0, 0.25 * Math.sin(t * 2), 0.03 * Math.sin(t * 3)]}>
      <planeGeometry args={[1.9, 0.95]} /><meshBasicMaterial map={flagTexture(kind)} side={THREE.DoubleSide} />
    </mesh>
  </group>
);

const Convoy: React.FC<{t: number; z?: number; kind?: 'tanks' | 'convoy'; dir?: number; x0?: number}> = ({t, z = 0, kind = 'tanks', dir = 1, x0 = -40}) => (
  <>
    {Array.from({length: 6}, (_, i) => {
      const x = x0 * dir + dir * (t * 6 - i * 11);
      return i % 2 && kind === 'convoy' ? <Truck key={i} p={[x, 0, z]} rotY={dir > 0 ? 0 : Math.PI} /> : <Tank key={i} p={[x, 0, z]} rotY={dir > 0 ? 0 : Math.PI} />;
    })}
  </>
);

// ---------- sets
export const CitySet: React.FC<{shot: Shot}> = ({shot}) => {
  const ctx = useContext(CamCtx); const {t} = ctx;
  const night = shot.light === 'night';
  const seed = shot.seed ?? 3;
  const blds = useMemo(() => {
    const r = rng(seed);
    const pal = ['#efe3c8', '#e6d3ae', '#f3efe4', '#d9c39b', '#e9dcc3', '#d7b98f'];
    const out: {p: [number, number, number]; w: number; d: number; h: number; c: string; seed: number}[] = [];
    for (const side of [-1, 1]) for (let x = -70; x < 70; x += 13 + r() * 4) {
      const w = 9 + r() * 4, d = 8 + r() * 5, h = 4 + Math.floor(r() * 3.2) * 3.2;
      out.push({p: [x, 0, side * (11 + d / 2 + r() * 2)], w, d, h, c: pal[Math.floor(r() * pal.length)], seed: Math.floor(r() * 1e6)});
    }
    return out;
  }, [seed]);
  return (
    <>
      <Ground c={night ? '#575566' : '#e4cf9f'} />
      <Road />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 6.2]} material={toon('#cfc6b4')}><planeGeometry args={[400, 2.4]} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, -6.2]} material={toon('#cfc6b4')}><planeGeometry args={[400, 2.4]} /></mesh>
      {blds.filter((b) => !blocked(ctx, b.p, Math.max(b.w, b.d) * 0.6)).map((b, i) => <Building key={i} {...b} night={night} />)}
      {Array.from({length: 10}, (_, i) => [-60 + i * 13, 0, (i % 2 ? 1 : -1) * 7.6] as [number, number, number]).map((p, i) => blocked(ctx, p, 2) ? null : <Palm key={i} p={p} h={6 + (i % 3)} seed={i + seed} />)}
      {has(shot, 'mosque') && <Mosque p={[18, 0, -30]} />}
      {has(shot, 'towers') && <Towers p={[-30, 0, -90]} />}
      {night && Array.from({length: 8}, (_, i) => (
        <group key={'l' + i} position={[-56 + i * 16, 0, 7.4]}>
          <T g={geo('cyl', 1, 1, 6)} c="#4a4a50" p={[0, 3, 0]} s={[0.08, 6, 0.08]} ink={0.02} />
          <mesh position={[0, 6, 0]} geometry={geo('sph', 1, 1, 8)} material={toon('#ffe2a0', '#ffd27a', 2.5)} scale={0.3} />
        </group>
      ))}
      {(has(shot, 'tanks') || has(shot, 'convoy')) && <Convoy t={t} z={-2.2} kind={has(shot, 'convoy') ? 'convoy' : 'tanks'} />}
      {has(shot, 'helis') && <><Heli p={[-30 + t * 7, 22, -18]} t={t} /><Heli p={[-45 + t * 7, 26, -26]} t={t + 0.3} /></>}
      {has(shot, 'flags') && [-12, -4, 4, 12].map((x, i) => <PoleFlag key={i} p={[x, 0, -8.5]} kind={shot.cast?.find((c) => c.flag)?.flag ?? 'kuwait'} t={t + i} />)}
      {has(shot, 'smoke') && <Fire p={[40, 0, -70]} s={1.4} />}
      {has(shot, 'shutters') && blds.slice(0, 12).map((b, i) => <T key={'s' + i} g={BOX} c="#8d8f94" p={[b.p[0], 1.3, b.p[2] - Math.sign(b.p[2]) * (b.d / 2 + 0.08)]} s={[b.w * 0.7, 2.6, 0.08]} ink={0.03} />)}
    </>
  );
};

export const DesertSet: React.FC<{shot: Shot}> = ({shot}) => {
  const ctx = useContext(CamCtx); const {t} = ctx;
  const seed = shot.seed ?? 5;
  const dunes = useMemo(() => {
    const g = new THREE.PlaneGeometry(900, 900, 120, 120);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      const far = Math.min(1, Math.max(0, (Math.abs(y + 0) - 12) / 40));
      const hgt = (Math.sin(x * 0.045 + seed) * 2.2 + Math.sin(x * 0.11 + y * 0.07) * 1.2 + Math.sin(y * 0.05 - x * 0.02) * 2.6) * far;
      pos.setZ(i, Math.max(0, hgt + 1.0 * far));
    }
    g.computeVertexNormals();
    return g;
  }, [seed]);
  const r = rng(seed);
  const smokeSky = shot.light === 'smoke';
  const fires = has(shot, 'fires');
  return (
    <>
      <mesh geometry={dunes} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} material={toon(smokeSky ? '#8e7457' : '#e2c48e')} />
      {!has(shot, 'noroad') && <Road z={0} w={9} />}
      {has(shot, 'sign_border') && !blocked(ctx, [6, 0, 6.5], 2.2) && (
        <group position={[6, 0, 6.5]}>
          <T g={geo('cyl', 1, 1, 6)} c="#5a5a60" p={[-1.2, 1.4, 0]} s={[0.07, 2.8, 0.07]} ink={0.02} />
          <T g={geo('cyl', 1, 1, 6)} c="#5a5a60" p={[1.2, 1.4, 0]} s={[0.07, 2.8, 0.07]} ink={0.02} />
          <mesh position={[0, 2.4, 0.05]}><planeGeometry args={[2.9, 1.1]} /><meshBasicMaterial map={textTexture('الحدود', '#ffffff', '#1f6a3f', 80).tex} /></mesh>
        </group>
      )}
      {(has(shot, 'barbed') || has(shot, 'sign_border')) && Array.from({length: 30}, (_, i) => (
        <T key={'fp' + i} g={geo('cyl', 1, 1, 5)} c="#6b6358" p={[-75 + i * 5, 0.7, 9]} s={[0.06, 1.4, 0.06]} ink={0.02} />
      ))}
      {has(shot, 'wells') && Array.from({length: 4}, (_, i) => (
        <group key={'w' + i} position={[-30 + i * 22, 0, -22 - (i % 2) * 12]}>
          <T g={BOX} c="#7c7468" p={[0, 3, 0]} s={[0.4, 6, 0.4]} r={[0, 0, 0.25]} ink={0.03} />
          <T g={BOX} c="#7c7468" p={[1.4, 3, 0]} s={[0.4, 6, 0.4]} r={[0, 0, -0.25]} ink={0.03} />
          <T g={BOX} c="#c8a24a" p={[0.7, 6.2, 0]} s={[5, 0.5, 0.5]} r={[0, 0, 0.2 * Math.sin(t * 1.5 + i)]} ink={0.03} />
        </group>
      ))}
      {fires && Array.from({length: 9}, (_, i) => <Fire key={'f' + i} p={[-80 + i * 20 + r() * 6, 0, -30 - r() * 70]} s={0.8 + r() * 0.9} seed={i} />)}
      {(has(shot, 'tanks') || has(shot, 'convoy')) && <Convoy t={t} z={-1.8} kind={has(shot, 'convoy') ? 'convoy' : 'tanks'} />}
      {has(shot, 'helis') && <><Heli p={[-40 + t * 9, 18, -14]} t={t} /><Heli p={[-55 + t * 9, 23, -24]} t={t + 0.2} /></>}
      {has(shot, 'jets') && [0, 1, 2].map((i) => <Jet key={i} p={[-120 + ((t * 45 + i * 25) % 260), 38 + i * 4, -30 - i * 10]} />)}
      {has(shot, 'firefighters') && <><Truck p={[-6, 0, -12]} c="#c8462e" /><mesh position={[4, 3, -24]} rotation={[0, 0, -0.6]}><cylinderGeometry args={[0.15, 0.15, 10, 6]} /><meshBasicMaterial color="#cfe4f4" transparent opacity={0.7} /></mesh></>}
      {has(shot, 'palms') && Array.from({length: 6}, (_, i) => [-40 + i * 15, 0, -14 - (i % 2) * 8] as [number, number, number]).map((p, i) => blocked(ctx, p, 2) ? null : <Palm key={'p' + i} p={p} seed={i} />)}
    </>
  );
};

export const RoomSet: React.FC<{shot: Shot}> = ({shot}) => {
  const night = shot.light === 'night';
  const wall = '#e9dcc0';
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#9a6f4e')}><planeGeometry args={[30, 30]} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -0.5]} material={toon('#8e2f34')}><planeGeometry args={[8, 5]} /></mesh>
      <T g={BOX} c={wall} p={[0, 4, -6]} s={[24, 8, 0.3]} ink={0.04} />
      <T g={BOX} c={wall} p={[-10, 4, 0]} s={[0.3, 8, 14]} ink={0.04} />
      <T g={BOX} c={wall} p={[10, 4, 0]} s={[0.3, 8, 14]} ink={0.04} />
      <mesh position={[5.5, 3.8, -5.82]} material={toon(night ? '#1a2350' : '#bfe0f5', night ? '#1a2350' : '#bfe0f5', 0.5)}><planeGeometry args={[3.6, 3]} /></mesh>
      <T g={BOX} c="#6b4a32" p={[5.5, 3.8, -5.8]} s={[3.8, 0.12, 0.12]} ink={0.02} />
      {(has(shot, 'table_map') || has(shot, 'map_wall')) && (
        <mesh position={[-4, 4, -5.8]}><planeGeometry args={[4.2, 2.6]} /><meshBasicMaterial color="#d9c7a0" /></mesh>
      )}
      <T g={BOX} c="#6e4b32" p={[0, 1.0, -1.2]} s={[5.2, 0.15, 1.8]} ink={0.04} />
      {[-2.2, 2.2].map((x) => <T key={x} g={BOX} c="#5a3d28" p={[x, 0.5, -1.2]} s={[0.15, 1.0, 1.4]} ink={0.03} />)}
      {has(shot, 'documents') && [-1, 0.2, 1.2].map((x, i) => <T key={i} g={BOX} c="#f7f3e8" p={[x, 1.1, -1.1 + i * 0.1]} s={[0.6, 0.02, 0.8]} r={[0, i * 0.3, 0]} ink={0.015} />)}
      {has(shot, 'radio') && <T g={BOX} c="#3d3a36" p={[1.8, 1.35, -1.4]} s={[0.9, 0.55, 0.4]} ink={0.03} />}
      <T g={geo('cyl', 1, 1, 10)} c="#6e5038" p={[-8, 0.5, -4.5]} s={[0.6, 1, 0.6]} ink={0.03} />
      <T g={geo('sph', 1, 1, 10)} c="#4f8a3a" p={[-8, 1.7, -4.5]} s={[1.0, 1.3, 1.0]} ink={0.03} />
      {night && <pointLight position={[0, 5, 1]} intensity={25} distance={20} color="#ffd9a0" />}
    </>
  );
};

export const CouncilSet: React.FC<{shot: Shot}> = ({shot}) => (
  <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#4f6a8c')}><planeGeometry args={[80, 80]} /></mesh>
    <T g={BOX} c="#d9cfb8" p={[0, 9, -16]} s={[44, 18, 0.4]} ink={0.04} />
    <T g={BOX} c="#cfc4ab" p={[-20, 9, 2]} s={[0.4, 18, 36]} ink={0.04} />
    <T g={BOX} c="#cfc4ab" p={[20, 9, 2]} s={[0.4, 18, 36]} ink={0.04} />
    <T g={BOX} c="#bfb39a" p={[0, 18, 2]} s={[44, 0.4, 36]} ink={0.04} />
    <T g={BOX} c="#6d4a30" p={[0, 3.2, -15.7]} s={[18, 6.4, 0.2]} ink={0.03} />
    <mesh position={[0, 4.2, -15.55]} material={toon('#e9e2cf')}><circleGeometry args={[1.6, 40]} /></mesh>
    <T g={BOX} c="#7a5236" p={[0, 1.0, -11]} s={[8, 2, 1.4]} ink={0.04} />
    <Person role="diplomat" act="talk" x={0} z={-12.2} seed={77} />
    {Array.from({length: 2}, (_, row) => Array.from({length: 9}, (_, i) => {
      const a = -1.0 + (i / 8) * 2.0, R = 8 + row * 3;
      return <T key={`${row}${i}`} g={BOX} c="#7a5236" p={[Math.sin(a) * R, 0.55 + row * 0.5, -Math.cos(a) * R + 2]} s={[2.2, 1.1, 0.8]} r={[0, -a, 0]} ink={0.03} />;
    }))}
    {Array.from({length: 2}, (_, row) => Array.from({length: 9}, (_, i) => {
      const a = -1.0 + (i / 8) * 2.0, R = 9 + row * 3;
      const roles = ['diplomat', 'man', 'diplomat', 'man_red', 'woman', 'diplomat'] as const;
      return <Person key={`p${row}${i}`} role={roles[(i + row * 2) % roles.length]} act={(i + row) % 5 === 0 ? 'talk' : 'stand'} x={Math.sin(a) * R} z={-Math.cos(a) * R + 2} seed={row * 20 + i + 5} scale={0.92} />;
    }))}
    <pointLight position={[0, 14, 0]} intensity={60} distance={50} color="#fff1d6" />
  </>
);

export const PalaceSet: React.FC<{shot: Shot}> = ({shot}) => {
  const ctx = useContext(CamCtx); const {t} = ctx;
  const c = '#eadfc8';
  return (
    <>
      <Ground c={shot.light === 'night' ? '#4f4d5e' : '#dcc596'} />
      <T g={BOX} c={c} p={[0, 2.5, -14]} s={[60, 5, 1]} ink={0.05} />
      <T g={BOX} c={c} p={[0, 6, -26]} s={[30, 12, 14]} />
      <T g={BOX} c={c} p={[0, 12.5, -26]} s={[31, 1, 15]} />
      {Array.from({length: 7}, (_, i) => <mesh key={i} position={[-12 + i * 4, 4, -18.9]} material={toon('#4a3a3a', shot.light === 'night' ? '#ffcf70' : undefined, shot.light === 'night' ? 0.8 : 0)} scale={[2, 4, 1]}><planeGeometry args={[1, 1]} /></mesh>)}
      <T g={geo('hemi', 1, 1, 20)} c="#c9b27a" p={[0, 13, -26]} s={[5, 5, 5]} />
      <T g={BOX} c="#7a5a3c" p={[0, 2, -13.4]} s={[5, 4, 0.3]} />
      {[-30, -10, 10, 30].map((x, i) => blocked(ctx, [x, 0, -10], 2) ? null : <Palm key={i} p={[x, 0, -10]} seed={i + 4} />)}
      {has(shot, 'flashes') && [0, 1, 2].map((i) => {
        const on = Math.sin(t * 7 + i * 2.1) > 0.85;
        return on ? <mesh key={i} position={[-30 + i * 28, 10 + i * 3, -60]} material={toon('#fff2c0', '#ffd27a', 3)} geometry={geo('sph', 1, 1, 8)} scale={2.5} /> : null;
      })}
      {has(shot, 'flags') && <PoleFlag p={[0, 13.5, -26]} kind="kuwait" t={t} />}
    </>
  );
};

export const SeaSet: React.FC<{shot: Shot}> = ({shot}) => {
  const ctx = useContext(CamCtx); const {t} = ctx;
  const water = shot.light === 'smoke' ? '#3f4e52' : shot.light === 'night' ? '#1c2a4a' : '#3d8db3';
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={toon(water)}><planeGeometry args={[900, 900]} /></mesh>
      {Array.from({length: 40}, (_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[((i * 37) % 160) - 80 + ((t * 1.5) % 8), 0.03, -((i * 53) % 120) + 10]} material={toon('#e8f4f8')}><planeGeometry args={[2.4, 0.15]} /></mesh>
      ))}
      {has(shot, 'ships') && <><Ship p={[-20 + t * 1.5, 0, -40]} /><Ship p={[30 - t, 0, -80]} rotY={Math.PI} c="#2f4f6f" /></>}
      {has(shot, 'oilslick') && Array.from({length: 6}, (_, i) => (
        <mesh key={'o' + i} rotation={[-Math.PI / 2, 0, i]} position={[-20 + i * 9, 0.05, -10 - i * 6]} material={toon('#141218')}><circleGeometry args={[6 + i, 9]} /></mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 30]} material={toon('#e2c99a')}><planeGeometry args={[900, 30]} /></mesh>
      {Array.from({length: 6}, (_, i) => blocked(ctx, [-40 + i * 16, 0, 22], 2) ? null : <Palm key={i} p={[-40 + i * 16, 0, 22]} seed={i} />)}
    </>
  );
};
