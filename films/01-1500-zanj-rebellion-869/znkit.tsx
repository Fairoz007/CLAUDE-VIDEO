// The Zanj Rebellion 869-883: this film's own cast, sets and shot templates (T(options) -> Shot). Every shot moves the camera
// and every figure acts; events land on a cue word (o.w, or `at` in Video.tsx). Respect: no blows, no bodies; the massacre
// and the deaths are told, never shown (an empty square with dropped baskets, an empty hall with a fallen banner).
//   Salt     the salt flats south of Basra: workers scrape and carry, mounds grow; the speaker on a mound, the banner, hoes drop
//   Marsh    reeds and canals: night raids with torches, small boats, a stuck ship, a sinking horse, Abbasid columns, galleys
//   Mukhtara the walled town in the marshes across a canal: rises, siege tents, al-Muwaffaqiyya, supply ships, the amnesty boat
//   Port     a port on the Shatt (al-Ubulla, Basra, Baghdad's river front): dhows, fire, the mosque, crowds, the crier, a parade
//   Hall     an Abbasid hall: arches, a throne (seated or empty), officers, lamps
//   ZMap     southern Iraq and the head of the Gulf: pins, routes drawn on cue, rings, the marsh area, pins turned black
//   ZProp    close objects: bowl, names, tree, stars, ledger, scale, book, masudi, robes, hoe, banner, moon, chest, poem
import React from 'react';
import { E, clamp, rnd } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Motes, Palm, Sky, Grass } from '../engine/nature';
import { Ground, OilLamp, Lantern } from '../engine/sets';
import { Puppet, Look } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { Dhow, Fire, LN, omani } from './gulfkit';
import { MudHouse, Sheet, Shield, Sword, Tent } from './bbkit';
import { Grove, Mosque, Smoke } from './duwkit';
import { Book } from './rkkit';
import { Horse, Chest } from './qkit';
import { City, qlook as qlook0 } from './qmkit';
import { O, SK, act, dark, move, tw, words } from './shots';

// ---------- cast ----------
const ZSKIN = ['#5A3A28', '#4A2E20', '#6A442E', '#3E261A', '#7A5034', '#523224'];
const ASKIN = ['#E0A87C', '#C98A62', '#D8A27C', '#B87D55', '#E8B48E'];
/** a Zanj labourer: plain tunic, bare head */
export const zanj = (i: number): Look => ({ skin: ZSKIN[i % ZSKIN.length], hair: (['short', 'bald', 'short', 'curly'] as any)[i % 4], hairColor: '#120C0A', outfit: 'coat', top: ['#E8DCC4', '#D8C8A6', '#CDBB94', '#E2D2B2'][i % 4], trim: '#BFAE88', bottom: ['#C9B48A', '#B8A27A'][i % 2], shoe: ZSKIN[i % ZSKIN.length], hat: 'none', beard: rnd(i * 2.3) > 0.55, seed: 900 + i });
/** a Zanj fighter later in the war: a coloured headcloth */
export const zfight = (i: number): Look => ({ ...zanj(i + 2), top: ['#7A5A3A', '#5A4636', '#8A3A2E', '#4A4A3A'][i % 4], hat: 'scarf', hatColor: ['#C8102E', '#E8B84A', '#2F6B55', '#D8CCB0'][i % 4], seed: 930 + i });
/** an Abbasid soldier: black tunic, helmet */
export const abb = (i: number): Look => ({ ...omani(i + 2), skin: ASKIN[i % ASKIN.length], top: '#1E1C24', trim: '#8A929C', bottom: '#2A2630', shoe: '#1A1210', hat: 'helmet', hatColor: '#8A929C', beard: true, seed: 950 + i });
/** a Basran townsman */
export const basran = (i: number): Look => ({ ...omani(i + 4), skin: ASKIN[(i + 2) % ASKIN.length], top: ['#E9DDC4', '#C9D8D8', '#E2C9A0', '#D8C8E0'][i % 4], trim: '#C9A24A', hat: 'massar', hatColor: ['#F4F0E6', '#2E5E7E', '#C9B48A', '#5A2E4A'][i % 4], beard: rnd(i * 1.7) > 0.3, seed: 970 + i });
/** a Basran woman */
export const bwom = (i: number): Look => ({ skin: ASKIN[(i + 1) % ASKIN.length], hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: ['#2A2430', '#5A2E4A', '#2E4A5E'][i % 3], bottom: '#1E1A26', hat: 'scarf', hatColor: ['#3A2A3A', '#2A3A4A', '#4A2A2A'][i % 3], seed: 990 + i });
/** a man in new robes after the amnesty: bright colours */
export const robed = (i: number): Look => ({ ...zanj(i + 1), top: ['#F2C14E', '#E8F1FF', '#C8102E', '#2F8F6B'][i % 4], trim: '#FFF2C8', bottom: '#F4F0E6', hat: 'massar', hatColor: ['#FFFFFF', '#F2C14E', '#E8F1FF'][i % 3], seed: 1010 + i });
export const ZN: Record<string, Look> = {
  ali: { ...omani(3), skin: '#C98A62', top: '#2E3A2A', trim: '#C9A24A', bottom: '#4A4A3A', shoe: '#2A1E1A', hat: 'massar', hatColor: '#F4F0E6', beard: true, hairColor: '#1A1210', eye: '#2A1A10', seed: 1100 },
  muwaffaq: { ...omani(1), skin: '#D8A27C', top: '#16141C', trim: '#C9A24A', bottom: '#2A2630', shoe: '#1A1210', hat: 'massar', hatColor: '#0E0C12', beard: true, hairColor: '#3A2A22', seed: 1101 },
  abbas: { ...omani(5), skin: '#E0A87C', top: '#1E1C24', trim: '#E8B84A', bottom: '#2A2630', shoe: '#1A1210', hat: 'helmet', hatColor: '#C9A24A', beard: false, goatee: true, mustache: true, seed: 1102 },
  mutamid: { ...omani(2), skin: '#E0A87C', top: '#0E0C12', trim: '#E8B84A', bottom: '#16141C', hat: 'massar', hatColor: '#0E0C12', beard: true, seed: 1103 },
  turk1: { skin: '#E8B48E', hair: 'short', hairColor: '#3A2116', outfit: 'coat', top: '#6A2E2E', trim: '#E8B84A', bottom: '#2A2630', shoe: '#1A1210', hat: 'pagri', hatColor: '#E9E2D2', beard: false, mustache: true, seed: 1104 },
  turk2: { skin: '#EDBD96', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#2E4A5E', trim: '#E8B84A', bottom: '#2A2630', shoe: '#1A1210', hat: 'pagri', hatColor: '#C9A24A', beard: true, seed: 1105 },
  turk3: { skin: '#F0C6A0', hair: 'short', hairColor: '#5A3A22', outfit: 'coat', top: '#4A2E5A', trim: '#E8B84A', bottom: '#2A2630', shoe: '#1A1210', hat: 'pagri', hatColor: '#F4F0E6', beard: false, mustache: true, seed: 1106 },
  over: { ...omani(6), skin: '#D8A27C', top: '#6A2E2E', trim: '#C9A24A', hat: 'massar', hatColor: '#C9B48A', beard: true, seed: 1107 },
  merchant: { ...omani(0), skin: '#E0A87C', top: '#2E5E7E', trim: '#E8B84A', bottom: '#E9DDC4', hat: 'massar', hatColor: '#F4F0E6', beard: true, seed: 1108 },
  merchant2: { ...omani(4), skin: '#C98A62', top: '#5A2E4A', trim: '#E8B84A', bottom: '#E9DDC4', hat: 'massar', hatColor: '#C9B48A', beard: true, seed: 1109 },
  crier: { ...omani(2), skin: '#C98A62', top: '#8A6A4A', bottom: '#D9C7A0', hat: 'massar', hatColor: '#E9E2D2', beard: true, seed: 1110 },
  poet: { ...omani(3), skin: '#D8A27C', top: '#4A3A5A', trim: '#E9E2D2', hat: 'massar', hatColor: '#F4F0E6', beard: true, hairColor: '#8A8A8A', seed: 1111 },
  durayd: { ...omani(1), skin: '#C98A62', top: '#2F6B55', trim: '#E9E2D2', hat: 'massar', hatColor: '#F4F0E6', beard: true, hairColor: '#3A2A22', seed: 1112 },
  herald: { ...omani(5), skin: '#E0A87C', top: '#16141C', trim: '#E8B84A', bottom: '#2A2630', hat: 'massar', hatColor: '#0E0C12', beard: true, seed: 1113 },
  zcmd: { ...zanj(3), top: '#8A3A2E', trim: '#E8B84A', bottom: '#2A2630', hat: 'massar', hatColor: '#E8B84A', seed: 1114 },
  servant: { ...zanj(5), top: '#E9E2D2', seed: 1115 },
  guard: { ...omani(0), top: '#2A2630', bottom: '#3A3446', hat: 'helmet', hatColor: '#8A929C', beard: true, seed: 814 },
};
/** cast keys: ZN name, z3 labourer, zf2 fighter, a1 Abbasid soldier, b2 Basran, w1 woman, r2 robed; else the Qarmatians cast */
export const zlook = (k: string | number): Look => {
  if (typeof k === 'string') {
    if (ZN[k]) return ZN[k];
    const m = /^(zf|z|a|b|w|r)(\d+)$/.exec(k);
    if (m) return ({ zf: zfight, z: zanj, a: abb, b: basran, w: bwom, r: robed } as any)[m[1]](+m[2]);
  }
  return qlook0(k);
};
const armed = (k: string | number) => typeof k === 'string' && (/^zf\d+$/.test(k) || /^a\d+$/.test(k) || k === 'guard' || k === 'abbas');
const holdsZ = (c: string | number, a: string) => (armed(c) && !['sit', 'talk', 'listen', 'grieve', 'read', 'nod', 'walk', 'cheer', 'flee', 'surrender'].includes(a) ? { holdR: <Sword rot={a === 'raise' || a === 'charge' ? -30 : -8} />, holdL: <Shield s={0.8} c={/^a/.test(String(c)) ? '#2A2630' : '#7A4A2A'} /> } : {});
type Who = [string | number, string, number, number?, number?];
/** a row of figures (o.who); walk/run/charge/flee move them; x is the start */
export const castZ = (o: O, f: number, tE: number, ys = 40, scale = 1) => (o.who ?? []).map(([c, a, x, y, s]: Who, i: number) => {
  const go = a === 'walk' || a === 'run' || a === 'charge' || a === 'flee';
  const dirX = a === 'flee' ? (o.fleeDir ?? -1) : (o.dirX ?? (x < 0 ? 1 : -1));
  const wk = go ? (a === 'walk' ? walk(f + i * 9, { dir: dirX }) : run(f + i * 7, { dir: dirX })) : null;
  const pose = wk ? { ...(a === 'charge' ? { ...EMO.determined, browIn: 8, open: 0.5 } : a === 'flee' ? EMO.scared : EMO.determined), ...wk.pose, ...(a === 'charge' ? { rhx: 70, rhy: -470 } : {}) }
    : a === 'surrender' ? { ...EMO.worried, headTilt: Math.sin(f / 20 + i) * 4, lhx: -80, lhy: -560, rhx: 80, rhy: -560 }
    : a === 'oath' ? { ...EMO.determined, talk: 1, headTilt: Math.sin(f / 22) * 3, ...G.chest, rhx: 60, rhy: -600 }
    : act(f, a, i, tE);
  const speed = a === 'walk' ? 2.2 : a === 'charge' ? 9 : 7;
  const t0 = a === 'charge' || a === 'flee' ? Math.max(0, f - Math.max(0, tE)) : f;
  const dx = go ? dirX * Math.min(t0 * speed, o.maxRun ?? 1e9) : Math.sin(f / 40 + i) * 10;
  return <Puppet key={i} look={zlook(c)} pose={pose} x={x + dx} y={y ?? ys} s={(s ?? 1) * scale} frame={f + i * 5} {...holdsZ(c, a)} />;
});
const box = (c: number, w: number, y: number) => ({ x: c, y, w, h: w * 0.5625 });

// ---------- props ----------
export const Hoe: React.FC<{ rot?: number; s?: number }> = ({ rot = 20, s = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-5,-40 L-5,250 L5,250 L5,-40 Z" fill="#8A5A36" stroke={LN} strokeWidth={3} />
    <path d="M-6,236 L-70,262 L-66,290 L8,264 Z" fill="#7A828C" stroke={LN} strokeWidth={3} strokeLinejoin="round" />
  </g>
);
export const Basket: React.FC<{ x: number; y: number; s?: number; full?: number }> = ({ x, y, s = 1, full = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {full > 0 && <path d={`M-70,-20 Q0,${-20 - 60 * full} 70,-20 Z`} fill="#F7F3EA" stroke={LN} strokeWidth={3} />}
    <path d="M-80,-24 L80,-24 L60,40 L-60,40 Z" fill="#B88A4A" stroke={LN} strokeWidth={4} strokeLinejoin="round" />
    {[-40, 0, 40].map((x2) => <path key={x2} d={`M${x2},-20 L${x2 * 0.75},36`} stroke="#8A6234" strokeWidth={4} />)}
  </g>
);
/** a white salt mound */
export const Mound: React.FC<{ x: number; y: number; s?: number; h?: number }> = ({ x, y, s = 1, h = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s},${s * Math.max(0.05, h)})`}>
    <path d="M-260,0 Q-120,-230 0,-250 Q120,-230 260,0 Z" fill="#F4F1EA" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-60,-220 Q20,-246 90,-200" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.8} />
    <path d="M60,-120 Q140,-90 200,-20 L150,-10 Q110,-70 40,-100 Z" fill="#DAD6CE" opacity={0.7} />
  </g>
);
/** a cracked white crust (the sibakh) as a ground band */
export const Crust: React.FC<{ y: number; o?: number; seed?: number; c?: string }> = ({ y, o = 1, seed = 1, c = '#EDE8DC' }) => (
  <g opacity={o}>
    <rect x={-3200} y={y} width={6400} height={2200} fill={c} />
    {Array.from({ length: 46 }, (_, i) => { const x = -3000 + rnd(seed + i) * 6000, yy = y + 30 + rnd(seed * 3 + i) * 700; const l = 80 + rnd(i * 7) * 160; return <path key={i} d={`M${x},${yy} l${l * 0.5},${l * 0.12} l${l * 0.3},${-l * 0.18} l${l * 0.4},${l * 0.08}`} stroke="#C9C2B2" strokeWidth={5} fill="none" />; })}
  </g>
);
/** reeds: a band of tall marsh reeds */
export const Reeds: React.FC<{ y: number; x0?: number; x1?: number; n?: number; h?: number; f: number; c?: string; seed?: number; gap?: [number, number] }> = ({ y, x0 = -2800, x1 = 2800, n = 60, h = 520, f, c = '#6A8A3A', seed = 1, gap }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const x = x0 + (i + rnd(seed + i) * 0.8) * (x1 - x0) / n; if (gap && x > gap[0] && x < gap[1]) return null;
    const hh = h * (0.7 + rnd(seed * 5 + i) * 0.5), sw = Math.sin(f / 26 + i * 0.7) * 18;
    return <g key={i}><path d={`M${x},${y} Q${x + sw * 0.4},${y - hh * 0.5} ${x + sw},${y - hh}`} stroke={i % 3 ? c : '#4E6A2A'} strokeWidth={10} fill="none" strokeLinecap="round" />
      {i % 2 === 0 && <ellipse cx={x + sw} cy={y - hh - 20} rx={12} ry={40} fill="#8A6A3A" stroke={LN} strokeWidth={2} transform={`rotate(${sw / 3} ${x + sw} ${y - hh - 20})`} />}</g>;
  })}</g>
);
/** canal water band */
export const Water: React.FC<{ y0: number; y1: number; f: number; nt?: boolean; c?: string }> = ({ y0, y1, f, nt, c }) => (
  <g><rect x={-3200} y={y0} width={6400} height={y1 - y0} fill={c ?? (nt ? '#2E3E5A' : '#4A8A8A')} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-2900 + i * 430 + (f * 1.2) % 430},${y0 + 30 + (i % 4) * (y1 - y0 - 50) / 4} q40,-12 80,0`} stroke={nt ? '#6A7A9A' : '#9ACFCF'} strokeWidth={6} fill="none" />)}
  </g>
);
/** a small reed boat / canoe with paddlers */
export const Canoe: React.FC<{ x: number; y: number; s?: number; f: number; looks?: Look[]; dir?: 1 | -1; seed?: number; torch?: boolean; dark?: number }> = ({ x, y, s = 1, f, looks = [], dir = 1, seed = 1, torch, dark: dk = 0 }) => {
  const bob = Math.sin(f / 13 + seed) * 6;
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s * dir},${s})`}>
      {looks.map((lk, i) => <g key={i} transform={`translate(${-110 + i * 110},-10)`}><Puppet look={lk} pose={{ ...EMO.determined, lhx: 40, lhy: -260, rhx: 90 + Math.sin(f / 6 + i) * 30, rhy: -200 }} x={0} y={0} s={0.42} frame={f + i * 7} legs={false} shadow={false} /></g>)}
      {torch && <g transform="translate(150,-160)"><rect x={-5} y={0} width={10} height={140} fill="#5A3A2A" /><Fire x={0} y={0} s={0.35} f={f} seed={seed} /><Glow x={0} y={-40} r={260} color="#FFB860" o={0.35} /></g>}
      <path d="M-230,-30 Q0,10 240,-40 Q200,30 0,36 Q-190,30 -230,-30 Z" fill={dk ? '#4A3626' : '#8A6236'} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-200,-14 Q0,16 210,-22" stroke="#C9A06A" strokeWidth={6} fill="none" />
    </g>
  );
};
/** a light Abbasid galley (shadha): oars and a black banner */
export const Galley: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; seed?: number; stuck?: boolean; crew?: number; banner?: string }> = ({ x, y, s = 1, f, dir = 1, seed = 1, stuck, crew = 4, banner = '#121016' }) => {
  const bob = stuck ? Math.sin(f / 30) * 2 : Math.sin(f / 15 + seed) * 8, rock = stuck ? 4 + Math.sin(f / 25) : Math.sin(f / 19 + seed) * 2;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rock}) scale(${s * dir},${s})`}>
      {Array.from({ length: 6 }, (_, i) => { const a = stuck ? 0 : Math.sin(f / 7 + i * 0.3) * 18; return <path key={i} d={`M${-200 + i * 80},-20 L${-230 + i * 80 + a},90`} stroke="#6A4A2A" strokeWidth={8} strokeLinecap="round" />; })}
      <path d="M-330,-80 L300,-70 L380,-150 L350,-60 Q160,40 -280,30 Z" fill="#5A3A2A" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-300,-62 L320,-54" stroke="#C9A24A" strokeWidth={8} />
      {Array.from({ length: crew }, (_, i) => <g key={i} transform={`translate(${-200 + i * 120},${-80 + Math.sin(f / 9 + i) * 3})`}><circle cx={0} cy={-34} r={22} fill={ASKIN[i % 5]} stroke={LN} strokeWidth={3} /><path d="M-22,-46 C-24,-80 24,-80 22,-46 Z" fill="#8A929C" stroke={LN} strokeWidth={3} /><path d="M-22,-12 Q0,-20 22,-12 L20,6 L-20,6 Z" fill="#1E1C24" stroke={LN} strokeWidth={3} /></g>)}
      <g transform="translate(-280,-90)"><rect x={-4} y={-220} width={8} height={220} fill="#3A2A22" /><path d={`M0,-220 L${110},${-205 + Math.sin(f / 6) * 10} L0,-150 Z`} fill={banner} stroke={LN} strokeWidth={3} /></g>
    </g>
  );
};
/** a mud-brick wall run with towers (al-Mukhtara / al-Muwaffaqiyya), h 0..1 rises */
export const MudWalls: React.FC<{ x: number; y: number; w?: number; s?: number; h?: number; c?: string; dark?: number; banner?: string; f: number; gate?: boolean; palace?: boolean; mosque?: boolean; smoke?: number; ladders?: number }> = ({ x, y, w = 1800, s = 1, h = 1, c = '#C8A070', dark: dk = 0, banner, f, gate = true, palace = true, mosque = true, smoke = 0, ladders = 0 }) => {
  const H = 300 * h; const col = dk ? '#7A6A6A' : c;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {palace && h > 0.6 && <g opacity={clamp((h - 0.6) / 0.4)}><rect x={-260} y={-H - 260} width={420} height={260} fill={dk ? '#8A7A7A' : '#D8B88A'} stroke={LN} strokeWidth={5} /><path d={`M-260,${-H - 260} L-50,${-H - 380} L160,${-H - 260} Z`} fill={dk ? '#6A5A5A' : '#B8906A'} stroke={LN} strokeWidth={5} />{[-180, -60, 60].map((wx) => <path key={wx} d={`M${wx},${-H - 60} L${wx},${-H - 160} Q${wx + 30},${-H - 200} ${wx + 60},${-H - 160} L${wx + 60},${-H - 60} Z`} fill={dk ? '#FFD98A' : '#3A2A2A'} stroke={LN} strokeWidth={3} />)}</g>}
      {mosque && h > 0.6 && <g opacity={clamp((h - 0.6) / 0.4)}><Mosque x={520} y={-H} s={0.55} lit={dk ? 1 : 0} color={dk ? '#9A8A8A' : '#E2C9A0'} /></g>}
      <path d={`M${-w / 2},0 L${-w / 2},${-H} L${w / 2},${-H} L${w / 2},0 Z`} fill={col} stroke={LN} strokeWidth={6} />
      {h > 0.3 && Array.from({ length: Math.floor(w / 90) }, (_, i) => <rect key={i} x={-w / 2 + i * 90 + 10} y={-H - 40} width={50} height={42} fill={col} stroke={LN} strokeWidth={4} />)}
      {[-w / 2, -w / 6, w / 6, w / 2].map((tx, i) => <g key={i}><path d={`M${tx - 80},0 L${tx - 70},${-H - 90} L${tx + 70},${-H - 90} L${tx + 80},0 Z`} fill={dk ? '#6A5A5A' : '#B88A5A'} stroke={LN} strokeWidth={5} />{h > 0.5 && <rect x={tx - 14} y={-H - 40} width={28} height={40} fill="#2A1E24" />}</g>)}
      {Array.from({ length: 5 }, (_, i) => <path key={'b' + i} d={`M${-w / 2 + 40},${-H * (0.2 + i * 0.16)} L${w / 2 - 40},${-H * (0.2 + i * 0.16)}`} stroke="#A88058" strokeWidth={4} opacity={0.6} />)}
      {gate && h > 0.4 && <path d={`M-90,0 L-90,${-H * 0.62} Q0,${-H * 0.8} 90,${-H * 0.62} L90,0 Z`} fill="#3A2A22" stroke={LN} strokeWidth={5} />}
      {banner && h > 0.8 && [-w / 2, w / 2].map((bx, i) => <g key={'f' + i} transform={`translate(${bx},${-H - 90})`}><rect x={-4} y={-180} width={8} height={180} fill="#3A2A22" /><path d={`M0,-180 L${100},${-166 + Math.sin(f / 6 + i) * 10} L0,-110 Z`} fill={banner} stroke={LN} strokeWidth={3} /></g>)}
      {ladders > 0 && [-500, 300].map((lx, i) => <g key={'l' + i} opacity={clamp(ladders * 2 - i * 0.5)} transform={`translate(${lx},0) rotate(-12)`}><path d={`M-30,40 L-30,${-H - 20} M30,40 L30,${-H - 20}`} stroke="#6A4A2A" strokeWidth={10} />{Array.from({ length: 6 }, (_, j) => <path key={j} d={`M-30,${-j * H / 6} L30,${-j * H / 6}`} stroke="#6A4A2A" strokeWidth={7} />)}</g>)}
      {smoke > 0 && <><Smoke x={-200} y={-H - 200} f={f} len={1200} t={smoke} o={0.6} color="#4A3A3A" /><Smoke x={400} y={-H - 100} f={f + 30} len={900} t={smoke} o={0.5} color="#5A4A4A" /></>}
    </g>
  );
};

// ---------- the salt flats ----------
/** o: k, n (workers), mode work|stop|drop|join|empty, mound (0..1, or 'grow' with the shot), over (overseer), speaker (Ali on a mound),
 *  banner ('raise' on cue), palms (field edge), field (green land under the salt, grows on cue), crowd (extra figures), hoe (a hoe lying close), wind, who */
export const Salt = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const mode = o.mode ?? 'work';
  const n = mode === 'empty' ? 0 : (o.nw ?? 7) + (o.crowd ?? 0);
  const mh = o.mound === 'grow' ? 0.45 + 0.55 * clamp(f / Math.max(30, len)) : (o.mound ?? 0.8);
  const spX = o.spX ?? 150;
  const ban = o.banner === 'raise' ? E.back(clamp((f - tE) / 18)) : o.banner ? 1 : 0;
  const field = o.field ? clamp((f - tE) / 40) : 0;
  const workers = Array.from({ length: n }, (_, i) => {
    const row = i % 2, x0 = -1700 + (i * 3400) / Math.max(1, n - 1) + (rnd(i * 4.1) - 0.5) * 140, y = 110 + row * 190 + (i % 3) * 20, s = 0.72 + row * 0.12;
    const carrier = mode === 'work' && i % 3 === 1;
    const dropped = mode === 'drop' && f > tE + (i % 4) * 5;
    const joining = mode === 'join' || (mode === 'drop' && f > tE + 18 + (i % 4) * 6);
    let pose: any; let x = x0; let hold: any = {};
    if (joining) {
      const d = spX > x0 ? 1 : -1; const wk = walk(f + i * 9, { dir: d }); pose = { ...EMO.determined, ...wk.pose };
      const t0 = mode === 'join' ? f : f - tE - 18; x = x0 + d * Math.min(Math.max(0, t0) * 2.6, Math.abs(spX - x0) - 260 - (i % 3) * 90);
    } else if (mode === 'work' && !carrier) {
      const sc = Math.sin(f / 7 + i * 1.3);
      pose = { ...EMO.neutral, lids: 0.35, lean: 16, headTilt: 12, lhx: 30, lhy: -250 + sc * 18, rhx: 90 + sc * 30, rhy: -210 + sc * 20, sweat: 0.4 };
      hold = { holdR: <Hoe rot={28 + sc * 10} s={0.9} /> };
    } else if (carrier) {
      const wk = walk(f + i * 9, { dir: i % 2 ? 1 : -1, cps: 0.7 }); pose = { ...EMO.neutral, lids: 0.3, ...wk.pose, lhx: -50, lhy: -600, rhx: 50, rhy: -600 };
      x = x0 + Math.sin(f / 80 + i) * 160;
    } else {
      pose = { ...EMO.worried, turn: spX > x0 ? 0.4 : -0.4, eyeX: spX > x0 ? 5 : -5, headTilt: Math.sin(f / 20 + i) * 4, ...(mode === 'stop' ? G.behind : G.chest) };
      if (!dropped && mode !== 'join') hold = { holdR: <Hoe rot={4} s={0.9} /> };
    }
    return <g key={i}>
      {carrier && <Basket x={x} y={y - 330 * s - 300 * s} s={s * 1.1} />}
      <Puppet look={zlook('z' + i)} pose={pose} x={x} y={y} s={s} frame={f + i * 5} {...hold} />
      {dropped && !joining && <g transform={`translate(${x + 60},${y - 10}) rotate(85)`}><Hoe rot={0} s={0.5} /></g>}
      {mode === 'drop' && f > tE + 18 && <g transform={`translate(${x0 + 60},${y - 10}) rotate(85)`}><Hoe rot={0} s={0.5} /></g>}
    </g>;
  });
  return (
    <Scene cam={move(f, len, box(o.cx ?? 0, (o.cw ?? 3400) * 0.8, o.cy ?? -330), o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-250} sun={nt ? null : [o.sunX ?? 900, -1000, 110]} moon={nt ? [900, -1100] : null} stars={nt} />
      <Clouds k={k} y={-1250} n={3} speed={4} />
      <L p={0.3}>{(o.palms ?? true) && <Grove y={-240} n={11} s={0.9} seed={14} dark={nt ? '#2A2440' : undefined} />}{o.city && <City x={o.cityX ?? -900} y={-230} s={0.45} f={f} burn={o.burn ? 1 : 0} color="#D8B48A" dome="#4A8A6A" />}</L>
      <L p={0.55}><Crust y={-250} seed={3} c={nt ? '#B8B4C8' : '#EDE8DC'} />
        <rect x={-3200} y={-250} width={6400} height={60} fill="#4A8A8A" opacity={0.7} />
        {field > 0 && <path d={`M-3200,-190 L${-3200 + field * 2600},-190 L${-3200 + field * 2600},40 L-3200,40 Z`} fill="#7AA84A" opacity={0.85} />}
        {[-1300, -500, 900, 1700].map((mx, i) => <Mound key={i} x={mx} y={-120 + (i % 2) * 30} s={0.6 + (i % 3) * 0.12} h={mh * (0.7 + (i % 2) * 0.3)} />)}
      </L>
      <L p={0.85}>
        {o.speaker && <g><Mound x={spX} y={60} s={1.1} h={0.9} /><Puppet look={zlook('ali')} pose={o.oath && f > tE ? { ...EMO.determined, talk: 1, ...G.chest, rhx: 60, rhy: -600 } : { ...EMO.determined, talk: 1, headTilt: Math.sin(f / 18) * 5, ...(Math.floor(f / 40) % 2 ? G.point : G.raise) }} x={spX} y={-150} s={0.72} frame={f} />
          {ban > 0 && <g transform={`translate(${spX - 140},-150) scale(${ban})`}><rect x={-6} y={-620} width={12} height={620} fill="#5A3A2A" stroke={LN} strokeWidth={3} /><path d={`M0,-620 Q${120},${-640 + Math.sin(f / 8) * 20} 240,${-600 + Math.sin(f / 6) * 16} L240,-440 Q120,${-470 + Math.sin(f / 7) * 18} 0,-450 Z`} fill="#2F6B55" stroke={LN} strokeWidth={4} /></g>}</g>}
        {workers}
        {o.over && <Puppet look={zlook('over')} pose={{ ...EMO.proud, ...G.hips, headTilt: Math.sin(f / 25) * 4, ...(Math.floor(f / 50) % 2 ? G.point : {}) }} x={o.overX ?? 1500} y={230} s={0.62} frame={f} holdR={<g transform="rotate(30)"><path d="M0,0 L0,-260" stroke="#6A4A2A" strokeWidth={10} /></g>} />}
        {castZ(o, f, tE, 230, o.scale ?? 0.62)}
        {o.hoe && <g transform="translate(-200,320) rotate(80)"><Hoe rot={0} s={1.3} /></g>}
      </L>
      {o.wind && <L p={1.1}>{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-2400 + ((f * 9 + i * 520) % 4800)},${-200 + (i % 5) * 120} q60,-10 120,0`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.5} />)}</L>}
      {!nt && <Glow x={o.sunX ?? 900} y={-900} r={900} color="#FFF2C8" o={0.2} />}
      {nt && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the marshes ----------
/** o: k, boats n (rebel canoes, dir), torches (night raid), part (a figure parts the reeds close), horse (a horse sinks in mud on cue), big (a big ship stuck),
 *  soldiers n (an Abbasid column walking into the reeds), galleys n (Abbasid light ships), retreat (Basran boats turn back on cue), fire (glow behind), empty, who */
export const Marsh = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const nb = o.boats ?? 0;
  const zf = (i: number) => zlook((o.zf ? 'zf' : 'z') + i);
  return (
    <Scene cam={move(f, len, box(o.cx ?? 0, (o.cw ?? 3000) * 0.8, o.cy ?? -260), o.v ?? 0)} vignette={nt ? 0.65 : 0.4}>
      <Sky k={k} horizon={-260} sun={nt ? null : [-900, -900, 90]} moon={nt ? [900, -1100] : null} stars={nt} />
      <Clouds k={k} y={-1200} n={3} speed={4} />
      <L p={0.3}><Grove y={-250} n={9} s={0.85} seed={4} dark={nt ? '#2A2440' : undefined} />{o.fire && <><Glow x={600} y={-400} r={900} color="#FF7A2E" o={0.45} /><Smoke x={600} y={-500} f={f} len={1400} o={0.5} color="#3A2A3A" /></>}</L>
      <L p={0.45}><Reeds y={-180} f={f} n={50} h={420} c={nt ? '#3A4A3A' : '#7A9A4A'} seed={2} /></L>
      <L p={0.65}><Water y0={-200} y1={200} f={f} nt={nt} />
        {o.big && <Galley x={-300} y={20} s={0.9} f={f} stuck crew={5} />}
        {Array.from({ length: o.galleys ?? 0 }, (_, i) => <Galley key={'g' + i} x={-2200 + i * 900 + clamp(f / Math.max(40, len)) * 900} y={-20 + i * 60} s={0.55} f={f} seed={i} />)}
        {Array.from({ length: nb }, (_, i) => { const d = o.boatDir ?? (i % 2 ? -1 : 1); const ret = o.retreat && f > tE ? -1 : 1; const x = (d > 0 ? -2400 : 2400) + d * ret * ((f + i * 40) * 4.5) % 5200 * 0 + d * (f * 3.2 * ret) + d * i * 700; return <Canoe key={'c' + i} x={o.retreat ? (i % 2 ? 900 : 1500) + (f > tE ? (f - tE) * 5 : 0) : x} y={40 + (i % 2) * 90} s={0.7} f={f} looks={o.retreat ? [zlook('b' + i), zlook('b' + (i + 1))] : [zf(i), zf(i + 1), zf(i + 2)]} dir={o.retreat ? 1 : d} seed={i} torch={o.torches} dark={nt ? 1 : 0} />; })}
        {o.horse && (() => { const sink = clamp((f - tE) / 60); return <g><g transform={`translate(${500},${60 + sink * 150})`}><Horse x={0} y={0} s={0.9} f={f} dir={-1} seed={2} /></g><rect x={-100} y={150} width={1300} height={500} fill="#5A4A32" /><ellipse cx={520} cy={180} rx={420} ry={50} fill="#4A3A26" stroke={LN} strokeWidth={4} /></g>; })()}
      </L>
      <L p={0.85}>
        {Array.from({ length: o.soldiers ?? 0 }, (_, i) => { const wk = walk(f + i * 9, { dir: 1 }); return <Puppet key={'s' + i} look={zlook('a' + i)} pose={{ ...EMO.determined, ...wk.pose }} x={-2200 + i * 260 + f * 2.2} y={300 + (i % 2) * 40} s={0.6} frame={f + i * 5} holdR={<Sword rot={-8} />} holdL={<Shield s={0.8} c="#2A2630" />} />; })}
        {o.torches && Array.from({ length: o.raiders ?? 4 }, (_, i) => { const wk = walk(f + i * 9, { dir: 1 }); return <g key={'t' + i}><Puppet look={zlook('zf' + i)} pose={{ ...EMO.determined, ...wk.pose, rhx: 60, rhy: -520 }} x={-1800 + i * 380 + f * 3} y={330 + (i % 2) * 30} s={0.6} frame={f + i * 5} holdR={<g><rect x={-5} y={-160} width={10} height={170} fill="#5A3A2A" /><Fire x={0} y={-160} s={0.3} f={f} seed={i} /></g>} /><Glow x={-1800 + i * 380 + f * 3 + 30} y={-30} r={300} color="#FFB860" o={0.3} /></g>; })}
        {castZ(o, f, tE, 320, o.scale ?? 0.65)}
      </L>
      <L p={1.2} blur={2}><Reeds y={520} f={f} n={34} h={o.part ? 900 : 640} c={nt ? '#2A3A2A' : '#5A7A30'} seed={9} gap={o.part ? [-300 - clamp((f - tE) / 20) * 300, 300 + clamp((f - tE) / 20) * 300] : undefined} /></L>
      {o.part && <L p={1.15}><Puppet look={zlook('zf2')} pose={{ ...EMO.determined, eyeX: 6, lhx: -260, lhy: -480, rhx: 260, rhy: -480 }} x={0} y={600} s={1.1} frame={f} /></L>}
      {nt && <Wash color="#1a1440" o={0.3} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- al-Mukhtara across the canal ----------
/** o: k, rise ('cue' walls rise on cue, or 0..1), dark, west/east (half under the black banner), siege (Abbasid tents on the near bank), town2 (al-Muwaffaqiyya on
 *  the left: 'rise' on cue, or 1), ships n (supply ships to town2), amnesty (a boat of men in new robes passes on cue; watchers on the walls), smoke (on cue),
 *  ladders (on cue), crossing (men wade across with raised hands), empty (reeds only, today), banner, who */
export const Mukhtara = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'gold'] ?? 'gold';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const rise = o.rise === 'cue' ? E.out(clamp((f - tE + 10) / 50)) : (o.rise ?? 1);
  const t2 = o.town2 === 'rise' ? E.out(clamp((f - tE + 10) / 50)) : (o.town2 ? 1 : 0);
  const sm = o.smoke ? clamp((f - tE) / 30) : 0;
  const lad = o.ladders ? clamp((f - tE) / 30) : 0;
  const ban = o.banner ?? (o.east ? '#121016' : '#2F6B55');
  const am = o.amnesty ? clamp((f - tE + 20) / Math.max(40, len)) : 0;
  return (
    <Scene cam={move(f, len, box(o.cx ?? 200, o.cw ?? 3600, o.cy ?? -520), o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-300} sun={nt ? null : [-1100, -900, 90]} moon={nt ? [1000, -1150] : null} stars={nt} />
      <Clouds k={k} y={-1250} n={4} speed={4} />
      <L p={0.35}><Grove y={-290} n={10} s={0.85} seed={7} dark={nt ? '#2A2440' : undefined} /><Reeds y={-240} f={f} n={40} h={300} c={nt ? '#3A4A3A' : '#7A9A4A'} seed={5} /></L>
      <L p={0.55}>
        <rect x={-3200} y={-260} width={6400} height={120} fill={nt ? '#5A5050' : '#B89A6A'} />
        {!o.empty && <MudWalls x={700} y={-160} w={1700} s={0.75} h={rise} f={f} dark={nt ? 1 : 0} banner={o.west ? undefined : ban} smoke={sm} ladders={lad} />}
        {o.west && <g transform="translate(-50,-460)"><rect x={-4} y={-180} width={8} height={180} fill="#3A2A22" /><path d={`M0,-180 L100,${-166 + Math.sin(f / 6) * 10} L0,-110 Z`} fill="#121016" stroke={LN} strokeWidth={3} /></g>}
        {t2 > 0 && <g><MudWalls x={-1250} y={-160} w={1300} s={0.75 * Math.max(0.05, t2)} h={t2} f={f} c="#D8B890" palace={false} dark={nt ? 1 : 0} banner="#121016" /></g>}
        {o.watchers && [500, 800, 1050].map((wx, i) => <Puppet key={i} look={zlook('zf' + i)} pose={{ ...EMO.worried, turn: -0.5, eyeX: -5, headTilt: Math.sin(f / 20 + i) * 5 }} x={wx} y={-385} s={0.28} frame={f + i * 9} legs={false} shadow={false} />)}
      </L>
      <L p={0.7}><Water y0={-140} y1={110} f={f} nt={nt} />
        {Array.from({ length: o.ships ?? 0 }, (_, i) => <Dhow key={i} x={-2600 + i * 700 + clamp(f / Math.max(40, len)) * 800} y={20 + (i % 2) * 40} s={0.32} f={f} seed={i} dir={1} crew={2} />)}
        {o.galleys && Array.from({ length: o.galleys }, (_, i) => <Galley key={'g' + i} x={-1800 + i * 800 + clamp(f / Math.max(40, len)) * 600} y={40} s={0.4} f={f} seed={i} />)}
        {o.amnesty && <Canoe x={-1800 + am * 3200} y={40} s={0.8} f={f} looks={[zlook('r0'), zlook('r1'), zlook('r2'), zlook('r3')]} dir={1} seed={3} />}
        {o.crossing && Array.from({ length: 4 }, (_, i) => { const p = clamp((f - i * 12) / Math.max(40, len)); return <Puppet key={'x' + i} look={zlook('zf' + i)} pose={{ ...EMO.worried, ...walk(f + i * 9, { dir: -1 }).pose, lhx: -80, lhy: -560, rhx: 80, rhy: -560 }} x={600 - i * 150 - p * 900} y={-40 + p * 200} s={0.42} frame={f + i * 5} shadow={false} />; })}
      </L>
      <L p={0.85}><Ground y={110} color={nt ? '#5A5060' : '#C8A878'} lip={nt ? '#7A7080' : '#E8C898'} />
        {o.siege && [-1900, -1200, 1500, 2100].map((tx, i) => <Tent key={i} x={tx} y={260} s={0.7} seed={i} lit={nt ? 1 : 0} />)}
        {castZ(o, f, tE, 330, o.scale ?? 0.7)}
      </L>
      <L p={1.2} blur={2}><Reeds y={620} f={f} n={30} h={520} c={nt ? '#2A3A2A' : '#5A7A30'} seed={11} /></L>
      {nt && <Wash color="#1a1440" o={0.28} />}
      {k === 'dusk' && <Wash color="#6A3A6A" o={0.1} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- a port on the river ----------
/** o: k, place ubulla|basra|baghdad, dhows n, burn (houses and ships catch fire on cue), mosque, mosqueSmoke (on cue), crowd (n townspeople), thin (hungry, empty baskets),
 *  crier (on cue people gather), empty (a square with dropped baskets), leave (a boat leaves right), parade (boats with banners, crowds on the banks), scholars, who */
export const Port = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'gold'] ?? 'gold';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const burn = o.burn ? clamp((f - tE) / 30) : 0;
  const msm = o.mosqueSmoke ? clamp((f - tE) / 30) : 0;
  const gather = o.crier ? clamp((f - tE) / 50) : 1;
  const nc = o.crowd ?? 0;
  const col = o.place === 'baghdad' ? '#E2CC9E' : '#D8B48A';
  return (
    <Scene cam={move(f, len, box(o.cx ?? 0, (o.cw ?? 3200) * 0.78, o.cy ?? -270), o.v ?? 0)} vignette={nt ? 0.6 : 0.4} shake={burn > 0 && burn < 0.25 ? 2 : 0}>
      <Sky k={k} horizon={-300} sun={nt ? null : [-900, -900, 90]} moon={nt ? [900, -1100] : null} stars={nt} />
      <Clouds k={k} y={-1250} n={4} speed={4} />
      <L p={0.35}><Grove y={-300} n={10} s={0.9} seed={3} dark={nt ? '#2A2440' : undefined} /></L>
      <L p={0.5}>
        {[-2100, -1600, -1100, -600, 600, 1100, 1600, 2100].map((hx, i) => <MudHouse key={i} x={hx} y={-250} s={0.75} seed={i + 1} lit={nt ? 1 : 0} dark={nt ? 0.45 : 0} />)}
        {(o.mosque ?? true) && <Mosque x={0} y={-250} s={1.1} lit={nt ? 1 : 0} color={col} />}
        {burn > 0 && [-1600, -600, 1100].map((fx, i) => <Fire key={i} x={fx} y={-330} s={0.7 * burn} f={f} seed={i} />)}
        {burn > 0 && <Smoke x={-600} y={-500} f={f} len={1800} t={burn} o={0.55} color="#3A2A3A" />}
        {msm > 0 && <><Smoke x={0} y={-700} f={f} len={1600} t={msm} o={0.6} color="#3A2A3A" /><Fire x={-150} y={-420} s={0.6 * msm} f={f} seed={7} /></>}
        {o.parade && Array.from({ length: 16 }, (_, i) => <Puppet key={'pc' + i} look={zlook((i % 3 ? 'b' : 'w') + i)} pose={{ ...EMO.happy, ...(i % 2 ? G.cheer : G.chest), headTilt: Math.sin(f / 8 + i) * 6 }} x={-2400 + i * 300} y={-190} s={0.32} frame={f + i * 5} shadow={false} />)}
      </L>
      <L p={0.62}><rect x={-3200} y={-190} width={6400} height={80} fill={nt ? '#5A5050' : '#B89A6A'} stroke={LN} strokeWidth={4} />
        <Water y0={-110} y1={200} f={f} nt={nt} c={nt ? '#2E3E5A' : '#3F8A9A'} />
        {Array.from({ length: o.dhows ?? 3 }, (_, i) => <g key={i}><Dhow x={-1800 + i * 1300} y={20 + (i % 2) * 50} s={0.45} f={f} seed={i} dir={i % 2 ? -1 : 1} crew={o.burn ? 0 : 2} />{burn > 0 && <Fire x={-1800 + i * 1300} y={-40} s={0.6 * clamp(burn * 1.5 - i * 0.2)} f={f} seed={i + 4} />}</g>)}
        {o.leave && <Galley x={600 + clamp((f - tE) / 60) * 1600} y={60} s={0.5} f={f} crew={5} />}
        {o.parade && Array.from({ length: 3 }, (_, i) => <Galley key={'pg' + i} x={-2000 + i * 900 + f * 2} y={60 + (i % 2) * 40} s={0.5} f={f} seed={i} crew={4} />)}
      </L>
      <L p={0.85}><Ground y={200} color={nt ? '#6A5A6A' : '#D8B88A'} lip={nt ? '#8A7A8A' : '#F2D3A0'} />
        {nc > 0 && Array.from({ length: nc }, (_, i) => {
          const xx = (o.crierX ?? 0) + (i % 2 ? 1 : -1) * (300 + (i >> 1) * 220) * (1.6 - gather * 0.6);
          const pose = o.thin ? { ...EMO.grieving, lean: 6, headTilt: 10, ...G.belly } : o.crier ? { ...EMO.worried, ...G.chest, turn: xx > 0 ? -0.4 : 0.4, headTilt: Math.sin(f / 20 + i) * 4 } : o.scholars ? { ...EMO.neutral, ...(i % 2 ? G.paper : G.chin), talk: i % 3 === 0 ? 1 : 0 } : { ...EMO.warm, talk: i % 2, ...(i % 2 ? G.point : G.chest) };
          return <g key={i}><Puppet look={zlook((i % 3 === 2 ? 'w' : 'b') + i)} pose={pose} x={xx} y={330 + (i % 3) * 30} s={0.78} frame={f + i * 5} />{o.thin && i % 2 === 0 && <Basket x={xx + 120} y={350} s={0.5} full={0} />}</g>;
        })}
        {o.crier && <Puppet look={zlook('crier')} pose={{ ...EMO.determined, talk: 1, open: 0.5, ...G.raise, headTilt: Math.sin(f / 14) * 5 }} x={o.crierX ?? 0} y={300} s={0.88} frame={f} />}
        {o.empty && [[-700, 360, 10], [-200, 400, -30], [350, 370, 40], [800, 410, 5], [-1100, 420, -15]].map(([bx, by, r], i) => <g key={i} transform={`rotate(${r} ${bx} ${by})`}><Basket x={bx} y={by} s={0.55} full={i % 2 ? 0.4 : 0} /></g>)}
        {castZ(o, f, tE, 340, o.scale ?? 0.8)}
      </L>
      {nt && <Wash color="#1a1440" o={0.25} />}
      {burn > 0 && <Wash color="#FF7A2E" o={0.12 * burn} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- an Abbasid hall ----------
/** o: throne 'mutamid' | key | 'empty', who, night, cw/cx, dim (lamps flicker low) */
export const Hall = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const th = o.throne ?? 'mutamid';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -430, w: o.cw ?? 2100, h: (o.cw ?? 2100) * 0.5625 }, o.v ?? 0)} vignette={0.55}>
      <L p={0.45}><rect x={-3000} y={-2000} width={6000} height={2060} fill="#2A2234" />
        {[-1400, -700, 0, 700, 1400].map((x, i) => <g key={i}><path d={`M${x - 220},60 L${x - 220},-720 Q${x},-980 ${x + 220},-720 L${x + 220},60 Z`} fill="#3A3050" stroke={LN} strokeWidth={6} /><path d={`M${x - 200},-700 Q${x},-940 ${x + 200},-700`} stroke="#C9A24A" strokeWidth={10} fill="none" />{i !== 2 && <rect x={x - 120} y={-560} width={240} height={420} fill="#1A1628" />}</g>)}
        <path d="M-2800,-760 L2800,-760" stroke="#C9A24A" strokeWidth={14} opacity={0.6} />
        {[-1050, 1050].map((x, i) => <g key={i}><rect x={x - 70} y={-900} width={140} height={60} fill="#121016" /><path d={`M${x - 120},-840 L${x + 120},-840 L${x + 100},${-300 + Math.sin(f / 30 + i) * 10} L${x - 100},${-300 + Math.sin(f / 31 + i) * 10} Z`} fill="#121016" stroke={LN} strokeWidth={4} /></g>)}
        <Glow x={0} y={-500} r={1000} color="#FFD98A" o={o.dim ? 0.12 + Math.sin(f / 5) * 0.05 : 0.22} />
      </L>
      <L><rect x={-3000} y={60} width={6000} height={1200} fill="#5A2E2E" />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M-3000,${110 + i * 80} L3000,${110 + i * 80}`} stroke={i % 2 ? '#C9A24A' : '#3A1E2E'} strokeWidth={10} />)}
        <rect x={-380} y={-40} width={760} height={110} fill="#6A4A3A" stroke={LN} strokeWidth={6} /><rect x={-260} y={-420} width={520} height={400} rx={30} fill="#7A2E3E" stroke={LN} strokeWidth={6} /><rect x={-210} y={-370} width={420} height={300} rx={20} fill="#9A3E4E" /><path d="M-260,-420 Q0,-520 260,-420" stroke="#E8B84A" strokeWidth={12} fill="none" />
        {th !== 'empty' && <Puppet look={zlook(th)} pose={{ ...EMO.neutral, ...G.clasp, headTilt: Math.sin(f / 30) * 3, talk: o.talk ? 1 : 0 }} x={0} y={-40} s={0.72} frame={f} />}
        {castZ(o, f, tE, 120, o.scale ?? 0.85)}
      </L>
      <L p={1.3}><Lantern x={-950} y={-160} s={1.4} /><Lantern x={960} y={-140} s={1.3} seed={3} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- the map ----------
const PX = (lon: number, lat: number): [number, number] => [(lon - 47) * 540, -(lat - 30.5) * 620];
const pth = (pts: number[][]) => pts.map(([lo, la], i) => { const [x, y] = PX(lo, la); return `${i ? 'L' : 'M'}${x.toFixed(0)},${y.toFixed(0)}`; }).join(' ');
const GULF = pth([[48.55, 29.95], [48.0, 29.4], [48.4, 28.5], [49.6, 27.1], [50.1, 26.4], [50.8, 25.6], [51.6, 25.3], [51.6, 24.0], [56, 24.0], [56, 26.5], [54, 26.8], [52, 27.6], [51.3, 28.3], [50.8, 29.0], [50.2, 29.9], [49.5, 30.05], [48.9, 30.1]]) + ' Z';
const TIGR = pth([[43.9, 34.2], [44.37, 33.31], [45.0, 32.8], [45.8, 32.3], [46.3, 32.2], [46.9, 31.6], [47.4, 31.0]]);
const EUPH = pth([[43.2, 33.6], [44.3, 32.5], [45.3, 31.9], [46.3, 31.1], [47.0, 31.0], [47.4, 31.0]]);
const SHATT = pth([[47.4, 31.0], [47.8, 30.55], [48.2, 30.2], [48.55, 29.95]]);
const KARUN = pth([[49.2, 32.2], [48.68, 31.32], [48.3, 30.6], [48.2, 30.35]]);
export const ZPINS: Record<string, [number, number, string, number?]> = {
  basra: [47.7, 30.4, 'BASRA', -1], ubulla: [47.85, 30.56, 'AL-UBULLA'], ahwaz: [48.68, 31.32, 'AL-AHWAZ'], wasit: [46.3, 32.2, 'WASIT', -1], baghdad: [44.37, 33.31, 'BAGHDAD', -1],
  samarra: [43.87, 34.2, 'SAMARRA', -1], mukhtara: [48.05, 30.3, 'AL-MUKHTARA'], bahrayn: [49.6, 26.2, 'BAHRAYN', -1], rayy: [51.43, 35.59, 'RAYY', -1],
  mania: [46.7, 31.75, "AL-MANI'A", -1], mansura: [47.1, 31.35, 'AL-MANSURA', -1], qurna: [47.4, 31.0, 'SHATT AL-ARAB'], oman: [51.8, 25.6, 'TO OMAN', -1],
};
const ZROUTES: Record<string, number[][]> = {
  ahwaz: [[47.75, 30.45], [48.2, 30.8], [48.68, 31.32]],
  tigris: [[47.7, 30.4], [47.4, 31.0], [46.9, 31.6], [46.3, 32.2], [45.5, 32.55], [44.9, 32.75]],
  oman: [[47.8, 30.4], [48.6, 29.7], [49.8, 27.6], [51.0, 26.4], [51.8, 25.6]],
  saffar: [[52.6, 31.9], [50.8, 31.7], [49.2, 31.6]],
  rayyR: [[51.43, 35.59], [47.5, 34.3], [43.87, 34.2]],
  bahR: [[47.7, 30.4], [48.4, 28.6], [49.6, 26.2]],
  bahBack: [[49.6, 26.2], [48.4, 28.6], [47.7, 30.4]],
  abbas: [[44.37, 33.31], [45.0, 32.8], [45.8, 32.3], [46.3, 32.2], [46.9, 31.6], [47.4, 31.0], [47.8, 30.5], [48.05, 30.3]],
  home: [[48.05, 30.3], [47.8, 30.5], [47.4, 31.0], [46.9, 31.6], [46.3, 32.2], [45.8, 32.3], [45.0, 32.8], [44.37, 33.31]],
};
const alongZ = (r: number[][], v: number): [number, number] => {
  const P = r.map(([a, b]) => PX(a, b)); const Lc: number[] = [0];
  for (let i = 1; i < P.length; i++) Lc.push(Lc[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const t = clamp(v) * Lc[Lc.length - 1]; let i = 1; while (i < P.length - 1 && Lc[i] < t) i++;
  const q = (t - Lc[i - 1]) / Math.max(1, Lc[i] - Lc[i - 1]);
  return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * q, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * q];
};
const partZ = (r: number[][], v: number) => { const n = 24; let d = ''; for (let i = 0; i <= n; i++) { const [x, y] = alongZ(r, (i / n) * v); d += `${i ? 'L' : 'M'}${x.toFixed(0)},${y.toFixed(0)} `; } return d; };
export const ZMapArt: React.FC<{ f: number; pins?: Record<string, number>; routes?: Record<string, number>; ring?: Record<string, number>; black?: Record<string, number>; marsh?: number; big?: string; bigAt?: [number, number] }> = ({ f, pins = {}, routes = {}, ring = {}, black = {}, marsh = 0 }) => {
  const [mx, my] = PX(46.8, 31.3);
  return (
    <g>
      <rect x={-3600} y={-3800} width={8400} height={8400} fill="#E6C998" />
      {Array.from({ length: 12 }, (_, i) => <path key={'d' + i} d={`M${-2600 + i * 420},${400 + (i % 3) * 400} q60,-30 120,0 q60,30 120,0`} stroke="#D4B07A" strokeWidth={8} fill="none" opacity={0.6} />)}
      <ellipse cx={mx} cy={my} rx={520} ry={330} fill="#7AA84A" opacity={0.35} />
      {marsh > 0 && <ellipse cx={mx - 120 * marsh} cy={my - 260 * marsh} rx={520 + 260 * marsh} ry={330 + 300 * marsh} fill="#2F6B55" opacity={0.22 * marsh} stroke="#2F6B55" strokeWidth={6} strokeDasharray="20 14" />}
      <text x={mx - 260} y={my + 30} fontFamily="Alfa Slab One" fontSize={58} fill="#4A6A2A" opacity={0.8}>MARSHES</text>
      <path d={GULF} fill="#3FA0B0" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      {Array.from({ length: 8 }, (_, i) => <path key={'w' + i} d={`M${1400 + i * 160},${2500 + (i % 3) * 140} q30,-12 60,0`} stroke="#8ACCD6" strokeWidth={6} fill="none" />)}
      {[TIGR, EUPH, SHATT, KARUN].map((d, i) => <path key={i} d={d} stroke="#3FA0B0" strokeWidth={i === 2 ? 20 : 14} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
      <text x={-1500} y={-1100} fontFamily="Alfa Slab One" fontSize={56} fill="#2A6A78" opacity={0.8} transform="rotate(-35 -1500 -1100)">TIGRIS</text>
      <text x={-2300} y={-200} fontFamily="Alfa Slab One" fontSize={56} fill="#2A6A78" opacity={0.8} transform="rotate(-30 -2300 -200)">EUPHRATES</text>
      <text x={1500} y={1700} fontFamily="Alfa Slab One" fontSize={80} fill="#2A6A78" opacity={0.8} transform="rotate(-35 1500 1700)">THE GULF</text>
      <text x={-1700} y={1500} fontFamily="Alfa Slab One" fontSize={110} fill="#B8905A" opacity={0.6}>ARABIA</text>
      <text x={2300} y={-1300} fontFamily="Alfa Slab One" fontSize={110} fill="#B8905A" opacity={0.6}>PERSIA</text>
      {Object.entries(routes).map(([k2, v]) => (ZROUTES[k2] && v > 0 ? <path key={k2} d={partZ(ZROUTES[k2], v)} stroke={k2 === 'abbas' || k2 === 'home' ? '#121016' : '#C8102E'} strokeWidth={18} fill="none" strokeDasharray="46 26" strokeLinecap="round" /> : null))}
      {Object.entries(routes).map(([k2, v]) => { const r = ZROUTES[k2]; if (!r || v <= 0 || v >= 1) return null; const [ex, ey] = alongZ(r, v); return <circle key={'h' + k2} cx={ex} cy={ey} r={30} fill={k2 === 'abbas' ? '#121016' : '#C8102E'} stroke={LN} strokeWidth={5} />; })}
      {Object.entries(ring).map(([k2, v]) => { const p = ZPINS[k2]; if (!p || v <= 0) return null; const [px, py] = PX(p[0], p[1]); return <g key={'r' + k2}><circle cx={px} cy={py} r={110 + 260 * (1 - v)} fill="none" stroke="#C8102E" strokeWidth={14} opacity={0.4 + 0.5 * v} strokeDasharray="30 16" transform={`rotate(${f * 0.6} ${px} ${py})`} /></g>; })}
      {Object.entries(pins).map(([k2, v]) => { const p = ZPINS[k2]; if (!p || v <= 0) return null; const [px, py] = PX(p[0], p[1]); const b = black[k2] ?? 0; return <g key={k2} transform={`translate(${px},${py}) scale(${v})`}>
        <circle r={38} fill={b > 0.5 ? '#121016' : '#C8102E'} stroke={LN} strokeWidth={6} /><circle r={14} fill="#FFF2C8" />
        <text x={(p[3] ?? 1) * 54} y={-30} textAnchor={(p[3] ?? 1) < 0 ? 'end' : 'start'} fontFamily="Alfa Slab One" fontSize={74} fill="#2A1420" stroke="#FFF6E0" strokeWidth={10} paintOrder="stroke">{p[2]}</text>
      </g>; })}
    </g>
  );
};
/** o: pins [], routes {key: 'draw'|n}, ring [] (on cue), black [] (pins turn black on cue), marsh ('grow' on cue | n), focus iraq|south|wide|gulf|north, zoom */
export const ZMap = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const F: Record<string, [number, number, number]> = { iraq: [-300, -900, 3200], south: [250, 20, 2000], wide: [700, -1500, 6600], gulf: [1100, 1500, 5800], north: [-900, -1300, 3000], basra: [400, 0, 1500] };
  const [fx, fy, zoom] = F[o.focus ?? 'iraq'] ?? F.iraq;
  const pins: Record<string, number> = {}; (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - i * 8 + 4) / 12)); });
  const routes: Record<string, number> = {}; Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = v === 'draw' ? clamp((f - tE + 6) / Math.max(20, len * 0.7)) : (v as number); });
  const ring: Record<string, number> = {}; (o.ring ?? []).forEach((p: string) => { ring[p] = E.out(clamp((f - tE) / 30)); });
  const black: Record<string, number> = {}; (o.black ?? []).forEach((p: string, i: number) => { black[p] = clamp((f - tE - i * 10) / 6); }); (o.blackNow ?? []).forEach((p: string) => { black[p] = 1; });
  const marsh = o.marsh === 'grow' ? clamp((f - tE) / Math.max(30, len * 0.7)) : (o.marsh ?? 0);
  const z = o.zoom ?? zoom;
  return (
    <Scene cam={move(f, len, { x: o.mx ?? fx, y: o.my ?? fy, w: z, h: z * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><ZMapArt f={f} pins={pins} routes={routes} ring={ring} black={black} marsh={marsh} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- close objects ----------
/** kind: bowl (flour, sawiq, dates), names (o.names struck one by one), tree (a lineage scroll, a ? on cue), stars (a star chart turning), ledger (tax entries on cue),
 *  scale (o.l / o.r, tilt 'swing'|'l'|'r'), book (o.title, o.sub), masudi (a scroll: the big number struck on cue), robes (a robe and a purse), hoe (a hoe on the salt),
 *  banner (a green banner), moon (an eclipse ramps on cue), chest (empty, lid opens), poem (a poet by a lamp writing) */
export const ZProp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'bowl';
  const T = (x: number, y: number, s: number, t: string, c = '#3A2418', op = 1) => <text x={x} y={y} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={s} fill={c} opacity={op}>{t}</text>;
  const tilt = o.tilt === 'swing' ? Math.sin(f / 18) * 12 : o.tilt === 'l' ? -12 * rev : o.tilt === 'r' ? 12 * rev : 0;
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.6}>
      {kind !== 'moon' && <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1A24'} /><Glow x={0} y={-300} r={800} color={o.glow ?? '#FFD98A'} o={0.3 + Math.sin(f / 20) * 0.04} /></L>}
      {kind === 'moon' && <L p={0.3}><Sky k="night" horizon={200} moon={null} stars /><g transform="translate(0,-420)"><circle r={200} fill="#FFF6E0" /><circle r={200} fill="#7A2A1A" opacity={0.85 * E.inOut(clamp((f - tE + 20) / Math.max(30, len * 0.8)))} /><circle cx={-60} cy={-40} r={26} fill="#E8DCC4" opacity={0.6} /><Glow x={0} y={0} r={420} color="#FFE6C8" o={0.3 * (1 - rev * 0.6)} /></g></L>}
      <L>{kind !== 'moon' && <rect x={-2000} y={60} width={4000} height={1200} fill={o.floor ?? '#5A3428'} />}
        {kind === 'bowl' && <g transform="translate(0,-60)"><ellipse cx={0} cy={60} rx={420} ry={70} fill="#2A1A14" opacity={0.4} /><path d="M-360,-40 Q0,200 360,-40 Z" fill="#8A6236" stroke={LN} strokeWidth={6} /><ellipse cx={0} cy={-40} rx={360} ry={60} fill="#A87A46" stroke={LN} strokeWidth={6} /><ellipse cx={-80} cy={-50} rx={200} ry={36} fill="#F2E6CC" />{[[120, -60], [180, -40], [60, -30], [230, -60]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={34} ry={18} fill="#5A2E1A" stroke={LN} strokeWidth={3} />)}</g>}
        {kind === 'names' && <g><rect x={-620} y={-760} width={1240} height={780} rx={16} fill="#EFE2C2" stroke={LN} strokeWidth={6} />{(o.names ?? []).map((nm: string, i: number) => { const y = -620 + i * 150; const st = clamp((f - tE - i * 14) / 10); return <g key={i}>{T(0, y, 64, nm)}<path d={`M-460,${y - 20} L${-460 + 920 * st},${y - 20}`} stroke="#C8102E" strokeWidth={14} strokeLinecap="round" /></g>; })}</g>}
        {kind === 'tree' && <g><path d="M-520,-760 L520,-760 L500,20 L-500,20 Z" fill="#EFE2C2" stroke={LN} strokeWidth={6} />{T(0, -660, 56, o.top ?? 'ALI IBN ABI TALIB')}<path d="M0,-630 L0,-520 M-300,-520 L300,-520 M-300,-520 L-300,-430 M300,-520 L300,-430" stroke="#7A5A3A" strokeWidth={8} fill="none" />{T(-300, -380, 40, '. . .')}{T(300, -380, 40, '. . .')}<path d="M0,-520 L0,-200" stroke="#7A5A3A" strokeWidth={8} strokeDasharray="20 16" />{T(0, -110, 56, o.bottom ?? 'ALI IBN MUHAMMAD')}<text x={0} y={-260} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={260} fill="#C8102E" opacity={rev} transform={`rotate(${Math.sin(f / 15) * 6} 0 -330)`}>?</text></g>}
        {kind === 'stars' && <g transform={`rotate(${f * 0.15} 0 -330)`}><circle cx={0} cy={-330} r={430} fill="#1E2A4A" stroke="#C9A24A" strokeWidth={10} /><circle cx={0} cy={-330} r={300} fill="none" stroke="#C9A24A" strokeWidth={4} opacity={0.6} />{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <g key={i}><path d={`M${Math.cos(a) * 300},${-330 + Math.sin(a) * 300} L${Math.cos(a) * 430},${-330 + Math.sin(a) * 430}`} stroke="#C9A24A" strokeWidth={4} /><circle cx={Math.cos(a + 0.26) * 370} cy={-330 + Math.sin(a + 0.26) * 370} r={10 + (i % 3) * 4} fill="#FFF6E0" /></g>; })}{Array.from({ length: 9 }, (_, i) => <circle key={'s' + i} cx={Math.cos(i * 2.1) * 180} cy={-330 + Math.sin(i * 2.1) * 180} r={8} fill="#FFE6A8" />)}</g>}
        {kind === 'ledger' && <g transform={`rotate(-3)`}><rect x={-600} y={-760} width={1200} height={780} rx={10} fill="#EFE2C2" stroke={LN} strokeWidth={6} />{T(0, -660, 60, o.head ?? 'KHARAJ · BAHRAYN')}{Array.from({ length: 5 }, (_, i) => <g key={i} opacity={clamp(rev * 5 - i)}><path d={`M-480,${-540 + i * 100} L120,${-540 + i * 100}`} stroke="#8A6A4A" strokeWidth={8} /><circle cx={330} cy={-550 + i * 100} r={22} fill="#C9A24A" stroke={LN} strokeWidth={3} /><circle cx={390} cy={-550 + i * 100} r={22} fill="#C9A24A" stroke={LN} strokeWidth={3} /></g>)}</g>}
        {kind === 'scale' && <g transform="translate(0,-120)"><rect x={-20} y={-560} width={40} height={600} fill="#8A6A3A" stroke={LN} strokeWidth={5} /><path d="M-160,40 L160,40 L120,0 L-120,0 Z" fill="#6A4A2A" stroke={LN} strokeWidth={5} /><g transform={`rotate(${tilt} 0 -540)`}><rect x={-560} y={-556} width={1120} height={30} rx={14} fill="#C9A24A" stroke={LN} strokeWidth={5} />{[-1, 1].map((d) => <g key={d}><path d={`M${d * 520},-530 L${d * 520 - 140},-280 M${d * 520},-530 L${d * 520 + 140},-280`} stroke="#5A4A3A" strokeWidth={5} /><path d={`M${d * 520 - 180},-280 Q${d * 520},-180 ${d * 520 + 180},-280 Z`} fill="#C9A24A" stroke={LN} strokeWidth={5} /><text x={d * 520} y={-330} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={50} fill="#FFF4DC" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" transform={`rotate(${-tilt} ${d * 520} -330)`}>{d < 0 ? o.l : o.r}</text></g>)}</g></g>}
        {kind === 'book' && <Book x={0} y={-160} s={1.15} title={o.title ?? 'TARIKH AL-TABARI'} sub={o.sub ?? 'History of Prophets and Kings · d. 923'} old />}
        {kind === 'masudi' && <g transform="rotate(-2)"><path d="M-600,-760 L600,-760 L580,20 L-580,20 Z" fill="#EFE2C2" stroke={LN} strokeWidth={6} />{T(0, -650, 54, "AL-MAS'UDI · MEADOWS OF GOLD")}{T(0, -380, 170, o.num ?? '300,000', '#3A2418')}<path d={`M-460,-440 L${-460 + 920 * rev},-430`} stroke="#C8102E" strokeWidth={22} strokeLinecap="round" />{T(0, -160, 56, 'DEAD IN BASRA?', '#6A4A3A')}</g>}
        {kind === 'robes' && <g><path d="M-520,-660 L-200,-700 L-120,-560 L-260,0 L-760,0 L-640,-560 Z" fill="#F2C14E" stroke={LN} strokeWidth={6} strokeLinejoin="round" /><path d="M-440,-640 L-300,-200" stroke="#FFF2C8" strokeWidth={10} opacity={0.6} /><g transform={`translate(${380},${-140 - rev * 40})`}><path d="M-160,40 Q-200,-160 -40,-200 L40,-200 Q200,-160 160,40 Z" fill="#8A3A2E" stroke={LN} strokeWidth={6} /><path d="M-60,-200 Q0,-260 60,-200" stroke="#C9A24A" strokeWidth={14} fill="none" />{rev > 0.3 && [0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy={-230 - i * 20} r={26} fill="#E8B84A" stroke={LN} strokeWidth={3} />)}</g></g>}
        {kind === 'hoe' && <g><rect x={-2000} y={-300} width={4000} height={1600} fill="#EDE8DC" /><Crust y={-300} seed={8} /><g transform="translate(0,-60) rotate(78)"><Hoe rot={0} s={2.2} /></g></g>}
        {kind === 'banner' && <g><rect x={-10} y={-800} width={20} height={860} fill="#5A3A2A" stroke={LN} strokeWidth={4} /><path d={`M10,-800 Q300,${-830 + Math.sin(f / 8) * 30} 600,${-780 + Math.sin(f / 6) * 24} L600,-420 Q300,${-460 + Math.sin(f / 7) * 26} 10,-440 Z`} fill="#2F6B55" stroke={LN} strokeWidth={5} /></g>}
        {kind === 'chest' && <g><Chest x={0} y={-60} s={1.5} f={f} n={0} /></g>}
        {kind === 'poem' && <g><OilLamp x={-420} y={-120} s={2} /><Glow x={-420} y={-240} r={600} color="#FFB860" o={0.35} /><Sheet x={180} y={-260} s={0.6} rot={-4} head={o.head ?? 'AN ELEGY FOR BASRA'} /><Puppet look={zlook(o.who0 ?? 'poet')} pose={{ ...EMO.grieving, tear: 0.6, lids: 0.4, headTilt: 12, ...G.paper }} x={-120} y={60} s={0.8} frame={f} /></g>}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};
