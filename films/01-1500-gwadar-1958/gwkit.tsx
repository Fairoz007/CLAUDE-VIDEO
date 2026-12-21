// Gwadar 1958: this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// Cast: the Omani prince Sultan bin Ahmad and his brother Saif, Imam Ahmad bin Said, Mir Nasir Khan of Kalat (and a later
// khan), Baloch fishermen, women and children, the Omani wali, young Said bin Sultan, Sultan Taimur bin Faisal, Sultan Said
// bin Taimur, a British officer and telegraph clerk, the American surveyor Worth Condrick, Prime Minister Feroz Khan Noon and
// Viqar-un-Nisa Noon, a British diplomat, Karachi officials, radio listeners, the new wali, a Baloch soldier of Oman.
// Sets: the Gwadar fort (the kit's Fort with the red flag of Muscat that lowers, and the green flag with the white crescent
// that rises on the same pole), the hammerhead headland, beached fishing boats, a net, telegraph poles and wire, a steamer,
// a valve radio, a 1950s microphone and ON AIR lamp, a surveyor's level and staff, port cranes and a container ship, the
// regional map (Oman, Makran, Kalat, Karachi) with routes, the telegraph line, Pakistan filling green and the Gwadar dot.
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { Flag, Fort, LN, omani } from './gulfkit';
import { SC } from './sukit';

const dk = (c: string, k = 0.25) => mix(c, '#1a0f2e', k);

// ---------- cast ----------
const BSK = ['#B87D55', '#A8704C', '#C98A62', '#9A6444', '#B07450'];
/** a Baloch fisherman: long shirt and baggy trousers, a white or dark pagri, a beard */
export const baloch = (i: number): Look => ({ skin: BSK[i % 5], hair: 'short', hairColor: '#120C0A', outfit: 'coat', top: ['#E9DDC4', '#C9B99A', '#F4F0E6', '#B8A88A', '#8A9A9A'][i % 5], trim: '#D8CCB0', bottom: ['#E9DDC4', '#C9B99A', '#F4F0E6'][i % 3], shoe: '#5A3A2A', hat: 'pagri', hatColor: ['#F4F0E6', '#E9DDC4', '#2B2438', '#7A4B2A', '#F4F0E6'][i % 5], beard: i % 4 !== 1, mustache: true, seed: 900 + i });
/** a Baloch woman: embroidered dress and a long scarf */
export const bwoman = (i: number): Look => ({ skin: BSK[(i + 2) % 5], hair: 'long', hairColor: '#120C0A', outfit: 'dress', top: ['#B5473C', '#2F6B55', '#7C2E6B', '#2E5E7E'][i % 4], trim: '#E8B84A', bottom: ['#8A2A2A', '#1E4A3A', '#5A1E4A', '#1E3A5A'][i % 4], hat: 'scarf', hatColor: ['#D8402E', '#E8B84A', '#2E8A6A', '#C2506B'][i % 4], seed: 940 + i });
/** a Baloch child */
export const bkid = (i: number): Look => ({ ...(i % 2 ? bwoman(i) : baloch(i)), child: true, beard: false, mustache: false, hat: i % 2 ? 'scarf' : 'none', hair: i % 2 ? 'long' : 'short', seed: 960 + i });
/** a Pakistani townsman of the 1950s */
const pman = (i: number): Look => ({ skin: BSK[(i + 1) % 5], hair: 'short', hairColor: '#120C0A', outfit: i % 2 ? 'vest' : 'coat', top: ['#F4F0E6', '#E2DCD0', '#C9D8E0'][i % 3], vest: '#4A5A6A', trim: '#D8D0C0', bottom: '#F4F0E6', shoe: '#3A2A22', hat: i % 3 === 2 ? 'none' : 'fez', hatColor: ['#4A4A4A', '#2A2A2A', '#5A4A3A'][i % 3], mustache: true, seed: 980 + i });
export const GC: Record<string, Look> = {
  sultanb: { ...omani(1), skin: '#B87D55', top: '#2E4A6A', trim: '#E8B84A', bottom: '#F4F0E6', hatColor: '#B5473C', beard: true, mustache: true, seed: 1001 },
  saifb: { ...omani(3), skin: '#A8704C', top: '#F4F0E6', trim: '#C9A24A', hatColor: '#9A6B1F', beard: false, mustache: true, seed: 1002 },
  imam: { ...omani(0), skin: '#B07450', hairColor: '#E2DCD0', top: '#F4F0E6', trim: '#E8B84A', hatColor: '#F4F0E6', beard: true, seed: 1003 },
  nasir: { skin: '#C98A62', hair: 'short', hairColor: '#120C0A', outfit: 'coat', top: '#5A2238', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#3A2A22', hat: 'pagri', hatColor: '#E8B84A', beard: true, mustache: true, seed: 1004 },
  khan2: { skin: '#C98A62', hair: 'short', hairColor: '#8A8A8A', outfit: 'coat', top: '#2E3A5A', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#3A2A22', hat: 'pagri', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 1005 },
  kguard: { ...baloch(3), top: '#7A2A2A', hatColor: '#2B2438', seed: 1006 },
  kguard2: { ...baloch(1), top: '#3A4A5A', hatColor: '#7A4B2A', seed: 1007 },
  wali: { ...omani(2), top: '#3A2A22', trim: '#E8B84A', bottom: '#F4F0E6', hatColor: '#7C2E6B', beard: true, seed: 1008 },
  wali58: { ...omani(4), hairColor: '#8A8A8A', top: '#F4F0E6', trim: '#C9A24A', hatColor: '#2E5E7E', beard: true, seed: 1009 },
  newwali: { ...baloch(0), top: '#2B2438', trim: '#C9A24A', hatColor: '#F4F0E6', seed: 1010 },
  saidy: { ...omani(1), child: true, top: '#5A2238', trim: '#E8B84A', hatColor: '#B5473C', beard: false, mustache: false, seed: 1011 },
  taimur: { ...omani(0), skin: '#B87D55', top: '#2B3A67', trim: '#E8B84A', hatColor: '#F2C14E', hairColor: '#1A1210', beard: true, seed: 1012 },
  saidt: { ...omani(2), skin: '#B07450', top: '#3A2A22', trim: '#E8B84A', bottom: '#F4F0E6', hatColor: '#F4F0E6', hairColor: '#3A3A3A', beard: true, mustache: true, glasses: false, seed: 1013 },
  brit: { skin: '#F0C6A0', hair: 'short', hairColor: '#B8864A', outfit: 'coat', top: '#E2D6B8', trim: '#8A6A3A', bottom: '#E2D6B8', shoe: '#3A2A22', hat: 'helmet', hatColor: '#F2E8D0', mustache: true, seed: 1014 },
  clerk: { skin: '#B87D55', hair: 'short', hairColor: '#120C0A', outfit: 'vest', top: '#F4F0E6', vest: '#3A4A5A', bottom: '#F4F0E6', shoe: '#3A2A22', hat: 'pagri', hatColor: '#F4F0E6', mustache: true, seed: 1015 },
  worker: { ...baloch(4), outfit: 'vest', top: '#E9DDC4', vest: '#7A4B2A', seed: 1016 },
  condrick: { skin: '#F0C6A0', hair: 'short', hairColor: '#8A5A2A', outfit: 'vest', top: '#E8DCB8', vest: '#9A8A5A', bottom: '#8A7A5A', shoe: '#5A3A2A', hat: 'boater', hatColor: '#C9B98A', glasses: true, seed: 1017 },
  helper: { ...pman(1), outfit: 'vest', top: '#F4F0E6', vest: '#6A7A5A', hat: 'none', seed: 1018 },
  noon: { skin: '#D49A70', hair: 'short', hairColor: '#8A8A8A', outfit: 'suit', top: '#2B2438', trim: '#F4F0E6', bottom: '#F4F0E6', shoe: '#1A1210', hat: 'fez', hatColor: '#4A4A4A', mustache: true, seed: 1019 },
  viqar: { skin: '#F0C6A0', hair: 'bob', hairColor: '#C9B08A', outfit: 'dress', top: '#3A5A7A', bottom: '#2B3A55', hat: 'none', seed: 1020 },
  dipl: { skin: '#EDBD96', hair: 'side', hairColor: '#5A3A22', outfit: 'suit', top: '#5A5A64', trim: '#F4F0E6', bottom: '#5A5A64', shoe: '#1A1210', hat: 'none', tie: '#7A2A3A', seed: 1021 },
  pk1: { ...pman(0), outfit: 'suit', top: '#3A3A44', bottom: '#3A3A44', seed: 1022 },
  pk2: { ...pman(1), outfit: 'suit', top: '#4A3A2A', bottom: '#4A3A2A', hat: 'none', glasses: true, seed: 1023 },
  pkman: { ...pman(2), seed: 1024 },
  pkman2: { ...pman(4), seed: 1025 },
  pkwoman: { skin: '#C98A62', hair: 'long', hairColor: '#120C0A', outfit: 'dress', top: '#2F6B55', bottom: '#F4F0E6', hat: 'scarf', hatColor: '#F4F0E6', seed: 1026 },
  pkkid: { ...pman(3), child: true, mustache: false, hat: 'none', seed: 1027 },
  omsol: { ...baloch(2), outfit: 'coat', top: '#7A7A4A', trim: '#5A5A3A', bottom: '#7A7A4A', shoe: '#2A2A22', hat: 'massar', hatColor: '#B5473C', beard: false, mustache: true, seed: 1028 },
};
// every shot template in sukit/sushots looks cast keys up in SC: add this story's cast and the Baloch families there
Object.assign(SC, GC);
for (let i = 0; i < 12; i++) { SC['bl' + i] = baloch(i); SC['bw' + i] = bwoman(i); SC['bk' + i] = bkid(i); SC['pm' + i] = pman(i); }

// ---------- flags ----------
/** the flag of Pakistan, on the same geometry as the kit's Flag (pole at x, base y, height h, up 0..1) */
export const PFlag: React.FC<{ x: number; y: number; h?: number; f: number; up?: number; pole?: boolean }> = ({ x, y, h = 240, f, up = 1, pole = true }) => {
  const w = 150, fh = 96, top = -h + (1 - up) * (h - fh - 10);
  const wave = (i: number) => Math.sin(f / 5 + i * 0.9) * 10;
  const d = `M0,${top} ` + [0, 1, 2, 3].map((i) => `Q${(i + 0.5) * w / 4},${top + wave(i) * 1.4} ${(i + 1) * w / 4},${top + wave(i + 1)}`).join(' ') + ` L${w},${top + fh + wave(4)} ` + [3, 2, 1, 0].map((i) => `Q${(i + 0.5) * w / 4},${top + fh + wave(i) * 1.4} ${i * w / 4},${top + fh + wave(i)}`).join(' ') + ' Z';
  const id = `pf${Math.round(x)}${Math.round(y)}${Math.round(h)}`;
  const cy = top + fh / 2 + wave(2.5) * 0.9, cx = w * 0.62;
  return (
    <g transform={`translate(${x},${y})`}>
      {pole && <><rect x={-6} y={-h - 10} width={12} height={h + 10} fill="#5A3A2A" stroke={LN} strokeWidth={3} /><circle cx={0} cy={-h - 14} r={10} fill="#E8B84A" stroke={LN} strokeWidth={3} /></>}
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill="#01411C" stroke={LN} strokeWidth={3} />
      <g clipPath={`url(#${id})`}>
        <rect x={-10} y={top - 30} width={w * 0.25 + 10} height={fh + 60} fill="#F4F0E6" />
        <circle cx={cx} cy={cy} r={fh * 0.3} fill="#F4F0E6" />
        <circle cx={cx + fh * 0.09} cy={cy - fh * 0.06} r={fh * 0.26} fill="#01411C" />
        <path d={`M${cx + fh * 0.2},${cy - fh * 0.2} l5,11 l12,1 l-9,8 l3,12 l-11,-6 l-11,6 l3,-12 l-9,-8 l12,-1 Z`} fill="#F4F0E6" />
      </g>
    </g>
  );
};
/** the Gwadar fort: the kit's Fort; om 0..1 is the red flag's height on the pole, pk 0..1 the green flag's (null = none) */
export const GFort: React.FC<{ x: number; y: number; s?: number; f: number; om?: number | null; pk?: number | null; dark?: number; color?: string }> = ({ x, y, s = 1, f, om = 1, pk = null, dark = 0, color = '#D8B88A' }) => (
  <g>
    <Fort x={x} y={y} s={s} f={f} color={color} flag={om == null || (pk != null && om < 0.03) ? 'none' : 'om'} flagUp={om ?? 0} dark={dark} />
    {pk != null && <g transform={`translate(${x},${y}) scale(${s})`}><PFlag x={320} y={-590} h={240} f={f} up={pk} pole={om == null || om < 0.03} /></g>}
  </g>
);

// ---------- the land ----------
/** the hammerhead headland of Gwadar seen from the shore: a long flat-topped hill with cliffs over a low sand neck */
export const Headland: React.FC<{ x: number; y: number; s?: number; dark?: number; color?: string }> = ({ x, y, s = 1, dark = 0, color = '#B8906A' }) => {
  const c = mix(color, '#2A2238', dark), sd = mix(c, '#24093f', 0.28), lt = mix(c, '#fff8ea', 0.3);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-1500,0 L-1300,-40 L-1100,-50 L-1000,-60 L-960,-300 L-900,-330 L-400,-345 L200,-352 L700,-340 L1000,-325 L1060,-290 L1120,-60 L1300,-30 L1500,0 Z" fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M700,-340 L1000,-325 L1060,-290 L1120,-60 L1300,-30 L1500,0 L700,0 Z" fill={sd} />
      <path d="M-960,-300 L-900,-330 L-400,-345 L200,-352 L700,-340 L690,-322 L-400,-326 L-940,-292 Z" fill={lt} opacity={0.8} />
      {[-800, -500, -150, 250, 600].map((xx, i) => <path key={i} d={`M${xx},${-330 - (i % 2) * 8} L${xx + 30 + rnd(i) * 40},-60`} stroke={sd} strokeWidth={10} opacity={0.6} />)}
      <path d="M-1500,0 L1500,0 L1500,40 L-1500,40 Z" fill={mix('#E2C48E', '#2A2238', dark)} />
    </g>
  );
};
/** a fishing boat pulled up on the sand (or afloat when float) */
export const Boat: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; dir?: 1 | -1; float?: boolean; color?: string }> = ({ x, y, s = 1, f, seed = 1, dir = 1, float, color }) => {
  const col = color ?? ['#2E6B8A', '#B5473C', '#2F6B55', '#C9A24A', '#7C2E6B'][Math.floor(rnd(seed) * 5)];
  const bob = float ? Math.sin(f / 14 + seed) * 8 : 0, rock = float ? Math.sin(f / 18 + seed) * 2.5 : -2;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rock}) scale(${s * dir},${s})`}>
      <path d="M-260,-90 L250,-100 L300,-170 L290,-90 Q170,20 -190,10 Q-250,-20 -260,-90 Z" fill="#9C6B45" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-256,-90 L262,-100 L262,-70 L-246,-62 Z" fill={col} stroke={LN} strokeWidth={3} />
      <path d="M-190,10 Q170,20 290,-90 L280,-50 Q160,30 -170,30 Z" fill={dk('#9C6B45', 0.3)} />
      <circle cx={210} cy={-70} r={12} fill="#F4F0E6" stroke={LN} strokeWidth={3} /><circle cx={210} cy={-70} r={5} fill="#1A1210" />
      <path d="M-60,-95 L-60,-260" stroke="#6A4A2A" strokeWidth={10} />
    </g>
  );
};
/** a fishing net held between two points, sagging, with floats; t 0..1 how full */
export const Net: React.FC<{ x0: number; x1: number; y: number; f: number; t?: number }> = ({ x0, x1, y, f, t = 0.5 }) => {
  const mid = (x0 + x1) / 2, sag = 120 + t * 60 + Math.sin(f / 10) * 10;
  return (
    <g>
      <path d={`M${x0},${y} Q${mid},${y + sag * 2} ${x1},${y}`} fill="#3A4A4A" opacity={0.35} stroke={LN} strokeWidth={3} />
      {Array.from({ length: 9 }, (_, i) => { const u = i / 8, xx = x0 + (x1 - x0) * u; return <path key={i} d={`M${xx},${y} L${mid + (xx - mid) * 0.6},${y + sag * (1 - Math.abs(u - 0.5)) * 1.6}`} stroke="#2A3434" strokeWidth={2} />; })}
      {Array.from({ length: 6 }, (_, i) => <circle key={'f' + i} cx={x0 + (x1 - x0) * (i + 0.5) / 6} cy={y - 4 + Math.sin(f / 7 + i) * 3} r={12} fill="#E8B84A" stroke={LN} strokeWidth={3} />)}
      {Array.from({ length: Math.round(t * 7) }, (_, i) => <path key={'fs' + i} d={`M${mid - 90 + i * 30},${y + sag * 0.9 + Math.sin(f / 4 + i) * 6} q20,-14 40,0 q-20,14 -40,0 l-14,-9 l0,18 Z`} fill="#B8C8D0" stroke={LN} strokeWidth={2} />)}
    </g>
  );
};
/** telegraph poles along the shore with a wire; wire 0..1 draws the wire from the left */
export const Poles: React.FC<{ x0: number; x1: number; y: number; n?: number; h?: number; wire?: number; up?: number; f: number }> = ({ x0, x1, y, n = 5, h = 520, wire = 1, up = 1, f }) => {
  const xs = Array.from({ length: n }, (_, i) => x0 + (x1 - x0) * i / (n - 1));
  return (
    <g>
      {xs.map((x, i) => { const u = clamp(up * n - i); return <g key={i} transform={`translate(${x},${y}) rotate(${(1 - u) * -80})`} opacity={u > 0 ? 1 : 0}>
        <rect x={-10} y={-h} width={20} height={h} fill="#6A4A2A" stroke={LN} strokeWidth={3} />
        <rect x={-70} y={-h + 30} width={140} height={14} fill="#6A4A2A" stroke={LN} strokeWidth={3} />
        {[-56, 56].map((dx) => <circle key={dx} cx={dx} cy={-h + 22} r={9} fill="#9FD0E8" stroke={LN} strokeWidth={2} />)}
      </g>; })}
      {wire > 0 && xs.slice(0, -1).map((x, i) => { const u = clamp(wire * (n - 1) - i); if (u <= 0) return null; const x2 = x + (xs[i + 1] - x) * u; return <path key={'w' + i} d={`M${x + 56},${y - h + 22} Q${(x + x2) / 2 + 28},${y - h + 70 + Math.sin(f / 20 + i) * 4} ${x2 + 56 * (u >= 1 ? 1 : 0)},${y - h + 22 + (u < 1 ? 30 : 0)}`} stroke="#2A2230" strokeWidth={4} fill="none" />; })}
    </g>
  );
};
/** a 19th-century steamer: black hull, a tall funnel with smoke, two masts */
export const Steamer: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; dark?: number }> = ({ x, y, s = 1, f, dir = -1, dark = 0 }) => {
  const bob = Math.sin(f / 16) * 6;
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s * dir},${s})`}>
      {Array.from({ length: 6 }, (_, i) => { const k = ((f * 0.8 + i * 30) % 180) / 180; return <circle key={i} cx={40 - k * 380} cy={-430 - k * 220} r={40 + k * 90} fill={mix('#5A5458', '#2A2228', dark)} opacity={0.55 * (1 - k)} />; })}
      <path d="M-420,-90 L420,-100 L470,-170 L460,-90 Q300,30 -380,20 Q-430,-20 -420,-90 Z" fill={mix('#1E1A22', '#0A0810', dark)} stroke={LN} strokeWidth={5} />
      <rect x={-420} y={-106} width={880} height={18} fill="#B5473C" />
      <rect x={-200} y={-200} width={360} height={100} fill="#F4F0E6" stroke={LN} strokeWidth={4} />
      {[-160, -90, -20, 50, 120].map((wx) => <rect key={wx} x={wx} y={-175} width={34} height={30} fill="#2E5E7E" />)}
      <rect x={10} y={-420} width={70} height={230} fill="#2A2228" stroke={LN} strokeWidth={4} /><rect x={10} y={-420} width={70} height={36} fill="#B5473C" />
      {[-300, 300].map((mx) => <rect key={mx} x={mx - 7} y={-560} width={14} height={470} fill="#5A3A2A" stroke={LN} strokeWidth={3} />)}
      <path d="M-300,-540 L300,-540 L470,-170" stroke="#2A2230" strokeWidth={3} fill="none" />
    </g>
  );
};
/** a valve radio on a table; on 0..1 lights its dial */
export const Radio: React.FC<{ x: number; y: number; s?: number; f: number; on?: number }> = ({ x, y, s = 1, f, on = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-170,0 L-170,-210 Q0,-300 170,-210 L170,0 Z" fill="#7A4B2A" stroke={LN} strokeWidth={5} />
    <path d="M-150,-20 L-150,-190 Q0,-265 150,-190 L150,-20 Z" fill="#E8D8B0" stroke={LN} strokeWidth={3} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-120,${-170 + i * 24} L120,${-170 + i * 24}`} stroke="#8A6A3A" strokeWidth={5} />)}
    <rect x={-110} y={-50} width={220} height={26} rx={6} fill={mix('#3A3020', '#FFD98A', on)} stroke={LN} strokeWidth={3} />
    <rect x={-80 + Math.sin(f / 30) * 6} y={-52} width={6} height={30} fill="#B5473C" />
    {[-120, 120].map((kx) => <circle key={kx} cx={kx} cy={-37} r={16} fill="#3A2A22" stroke={LN} strokeWidth={3} />)}
    {on > 0 && Array.from({ length: 3 }, (_, i) => { const k = ((f + i * 12) % 36) / 36; return <path key={'sw' + i} d={`M${190 + k * 80},${-200 + k * -20} q30,60 0,120`} stroke="#FFF4DC" strokeWidth={6} fill="none" opacity={(1 - k) * on} />; })}
  </g>
);
/** a 1950s microphone on a stand */
export const Mic: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-60} y={-12} width={120} height={14} rx={6} fill="#3A3A44" stroke={LN} strokeWidth={3} />
    <rect x={-6} y={-330} width={12} height={320} fill="#8A8A94" stroke={LN} strokeWidth={3} />
    <rect x={-44} y={-440} width={88} height={120} rx={36} fill="#C9CED6" stroke={LN} strokeWidth={4} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M-36,${-420 + i * 20} L36,${-420 + i * 20}`} stroke="#8A8A94" strokeWidth={4} />)}
    <rect x={-50} y={-340} width={100} height={20} fill="#B5473C" stroke={LN} strokeWidth={3} />
  </g>
);
/** a surveyor's level on a tripod */
export const Level: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-60, 0, 60].map((dx, i) => <path key={i} d={`M0,-300 L${dx * 1.8},0`} stroke="#7A5A3A" strokeWidth={14} strokeLinecap="round" />)}
    <rect x={-80} y={-350} width={160} height={50} rx={10} fill="#C9A24A" stroke={LN} strokeWidth={4} />
    <rect x={60} y={-345} width={40} height={40} fill="#5A5A64" stroke={LN} strokeWidth={3} />
    <circle cx={-70} cy={-325} r={10} fill="#9FD0E8" opacity={0.6 + Math.sin(f / 8) * 0.3} />
  </g>
);
/** port cranes and a container ship (today's Gwadar) */
export const Cranes: React.FC<{ x: number; y: number; s?: number; f: number; ship?: boolean }> = ({ x, y, s = 1, f, ship = true }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {ship && <g transform={`translate(${-200 + Math.sin(f / 40) * 6},0)`}><path d="M-900,-60 L700,-70 L760,-180 L740,-60 Q600,40 -860,30 Z" fill="#2A3A5A" stroke={LN} strokeWidth={5} />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-760 + i * 130} y={-150 - (i % 3) * 40} width={120} height={80 + (i % 3) * 40} fill={['#B5473C', '#2E6B8A', '#C9A24A', '#2F6B55'][i % 4]} stroke={LN} strokeWidth={3} />)}<rect x={480} y={-320} width={160} height={250} fill="#F4F0E6" stroke={LN} strokeWidth={4} /></g>}
    {[-700, 0, 700].map((cx, i) => <g key={i} transform={`translate(${cx},0)`}>
      {[-120, 120].map((lx) => <rect key={lx} x={lx - 14} y={-900} width={28} height={900} fill="#C9A24A" stroke={LN} strokeWidth={3} />)}
      <rect x={-500} y={-920} width={900} height={40} fill="#C9A24A" stroke={LN} strokeWidth={3} />
      <rect x={-300 + Math.sin(f / 50 + i) * 160} y={-880} width={60} height={40} fill="#3A3A44" />
      <path d={`M${-270 + Math.sin(f / 50 + i) * 160},-840 L${-270 + Math.sin(f / 50 + i) * 160},${-500 + Math.sin(f / 30 + i) * 60}`} stroke="#2A2230" strokeWidth={4} />
    </g>)}
  </g>
);

// ---------- the regional map ----------
type LL = [number, number];
export const K = 200; // px per degree
export const gll = ([lon, lat]: LL): [number, number] => [(lon - 61.5) * K, -(lat - 26) * K];
const poly = (pts: LL[]) => 'M' + pts.map((p) => gll(p).map((v) => v.toFixed(0)).join(',')).join(' L') + ' Z';
const line = (pts: LL[]) => 'M' + pts.map((p) => gll(p).map((v) => v.toFixed(0)).join(',')).join(' L');
const OMAN: LL[] = [[40, 24.2], [52, 24.2], [54.5, 24.3], [55.9, 25.3], [56.1, 26.1], [56.4, 26.4], [56.5, 25.7], [56.7, 24.5], [57.6, 23.9], [58.6, 23.6], [59.3, 23.0], [59.8, 22.5], [59.4, 21.6], [58.6, 20.6], [57.8, 19.6], [52, 16], [40, 16]];
const NORTH: LL[] = [[40, 36], [40, 29.5], [52, 27.6], [54.0, 26.8], [55.5, 26.6], [56.3, 27.2], [57.0, 26.6], [57.3, 25.9], [57.8, 25.65], [58.9, 25.5], [59.7, 25.4], [60.6, 25.3], [61.6, 25.1], [61.9, 25.2], [62.3, 25.12], [62.5, 25.2], [63.5, 25.3], [64.6, 25.2], [65.6, 25.35], [66.5, 25.4], [67.0, 24.8], [67.4, 24.1], [68.2, 23.7], [70, 23.4], [72.5, 21.0], [80, 21.0], [80, 36]];
const PAK: LL[] = [[61.6, 25.1], [61.65, 26.2], [62.8, 27.2], [62.8, 28.3], [61.0, 29.8], [61.0, 36], [72, 36], [72, 23.4], [70, 23.4], [68.2, 23.7], [67.4, 24.1], [67.0, 24.8], [66.5, 25.4], [65.6, 25.35], [64.6, 25.2], [63.5, 25.3], [62.5, 25.2], [62.3, 25.12], [61.9, 25.2]];
const BORDER: LL[] = [[61.6, 25.1], [61.65, 26.2], [62.8, 27.2], [62.8, 28.3], [61.0, 29.8], [61.0, 32]];
export const GPINS: Record<string, [LL, string, number?]> = {
  muscat: [[58.6, 23.6], 'MUSCAT', 1], gwadar: [[62.33, 25.12], 'GWADAR'], kalat: [[66.6, 29.0], 'KALAT'], karachi: [[67.0, 24.86], 'KARACHI'],
  sohar: [[56.7, 24.35], 'SOHAR', 1], jask: [[57.8, 25.65], 'JASK'], bombay: [[69.6, 23.6], 'TO INDIA'],
};
const GROUTES: Record<string, LL[]> = {
  flee: [[58.6, 23.6], [59.6, 23.9], [60.8, 24.5], [62.0, 24.9], [62.33, 25.12]],
  kalat: [[62.33, 25.12], [63.2, 26.0], [64.4, 26.9], [65.6, 28.0], [66.6, 29.0]],
  back: [[62.33, 25.12], [61.2, 24.6], [59.9, 24.0], [58.6, 23.6]],
  tele: [[69.6, 23.6], [67.0, 24.86], [66.0, 25.3], [64.6, 25.2], [63.5, 25.3], [62.33, 25.12], [61.6, 25.1], [60.6, 25.3], [59.0, 25.5], [57.8, 25.65], [57.0, 26.6], [56.3, 27.2], [54.5, 27.2], [52, 27.8]],
  raid: [[62.33, 25.12], [60.6, 24.6], [58.4, 24.1], [57.0, 24.4]],
};
const along = (pts: LL[], t: number): [number, number] => {
  const xy = pts.map(gll); const segs = xy.slice(1).map((p, i) => Math.hypot(p[0] - xy[i][0], p[1] - xy[i][1])); const tot = segs.reduce((a, b) => a + b, 0);
  let d = clamp(t) * tot; for (let i = 0; i < segs.length; i++) { if (d <= segs[i]) { const u = d / segs[i]; return [xy[i][0] + (xy[i + 1][0] - xy[i][0]) * u, xy[i][1] + (xy[i + 1][1] - xy[i][1]) * u]; } d -= segs[i]; }
  return xy[xy.length - 1];
};
const partial = (pts: LL[], t: number) => { if (t <= 0) return ''; const xy = pts.map(gll); const end = along(pts, t); const segs = xy.slice(1).map((p, i) => Math.hypot(p[0] - xy[i][0], p[1] - xy[i][1])); const tot = segs.reduce((a, b) => a + b, 0); let d = clamp(t) * tot; const out = [xy[0]]; for (let i = 0; i < segs.length; i++) { if (d >= segs[i]) { out.push(xy[i + 1]); d -= segs[i]; } else break; } out.push(end); return 'M' + out.map((p) => p.map((v) => v.toFixed(0)).join(',')).join(' L'); };
/** the hammerhead peninsula seen from above, in map coordinates at Gwadar */
const HAMMER = (): string => { const [x, y] = gll([62.33, 25.12]); const p: [number, number][] = [[-10, -6], [-5, -2], [-4, 2], [-26, 5], [-29, 11], [-12, 15], [16, 16], [31, 12], [29, 6], [5, 2], [4, -2], [10, -6]]; return 'M' + p.map(([a, b]) => `${(x + a * 2.2).toFixed(1)},${(y + b * 2.2).toFixed(1)}`).join(' L') + ' Z'; };
/** pins/routes: 0..1 progress; pk 0..1 fills Pakistan green; red 0..1 the Gwadar dot pulses red; hammer shows the headland */
export const GMapArt: React.FC<{ f: number; pins?: Record<string, number>; routes?: Record<string, number>; pk?: number; red?: number; hammer?: number; boat?: [string, number]; labels?: boolean; kalatLand?: number; dimNorth?: number }> = ({ f, pins = {}, routes = {}, pk = 0, red = 0, hammer = 0, boat, labels = true, kalatLand = 0, dimNorth = 0 }) => {
  const sea = '#3A7E9E', land = '#E2C48E', land2 = '#D8B47A';
  const [gx, gy] = gll([62.33, 25.12]);
  return (
    <g>
      <rect x={-6000} y={-4000} width={12000} height={8000} fill={sea} />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M-5000,${-1800 + i * 130 + Math.sin(f / 30 + i) * 6} C-1000,${-1790 + i * 130} 1000,${-1820 + i * 130} 5000,${-1800 + i * 130}`} stroke="#4A8EAE" strokeWidth={6} fill="none" opacity={0.5} />)}
      <path d={poly(OMAN)} fill={land} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d={poly(NORTH)} fill={mix(land2, '#5A5468', dimNorth)} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      {kalatLand > 0 && <path d={poly(PAK)} fill="#C9A06A" opacity={0.6 * kalatLand} />}
      {pk > 0 && <path d={poly(PAK)} fill="#2E8A4A" opacity={0.75 * pk} />}
      {(pk > 0 || kalatLand > 0) && <path d={line(BORDER)} stroke={LN} strokeWidth={5} strokeDasharray="18 12" fill="none" />}
      {/* mountains toward Kalat */}
      {[[64.6, 27.6], [65.4, 28.4], [66.0, 27.4], [63.6, 27.0], [66.9, 28.2], [65.0, 29.3]].map((p, i) => { const [x, y] = gll(p as LL); return <path key={'m' + i} d={`M${x - 70},${y + 30} L${x},${y - 60} L${x + 70},${y + 30} Z`} fill={mix('#A87850', '#5A5468', dimNorth)} stroke={LN} strokeWidth={3} opacity={1 - pk * 0.5} />; })}
      {Object.entries(routes).map(([k, t]) => { const pts = GROUTES[k]; if (!pts || t <= 0) return null; const tele = k === 'tele';
        return <g key={k}><path d={partial(pts, t)} stroke={tele ? '#2A2230' : '#FFF4DC'} strokeWidth={tele ? 8 : 12} strokeDasharray={tele ? undefined : '26 18'} fill="none" strokeLinecap="round" />
          {tele && Array.from({ length: Math.floor(t * 16) }, (_, i) => { const [x, y] = along(pts, (i + 0.5) / 16); return <rect key={i} x={x - 6} y={y - 30} width={12} height={30} fill="#6A4A2A" />; })}
          {tele && t > 0 && t < 1 && (() => { const [x, y] = along(pts, t); return <circle cx={x} cy={y} r={18 + Math.sin(f / 3) * 6} fill="#FFE68A" opacity={0.9} />; })()}
        </g>; })}
      {hammer > 0 && <path d={HAMMER()} fill="#C9A06A" stroke={LN} strokeWidth={1.2} opacity={hammer} />}
      {red > 0 && <g><circle cx={gx} cy={gy} r={(40 + Math.sin(f / 5) * 10) * red} fill="#C8102E" opacity={0.35} /><circle cx={gx} cy={gy} r={20 * red} fill="#C8102E" stroke={LN} strokeWidth={4} /></g>}
      {Object.entries(pins).map(([k, t]) => { const p = GPINS[k]; if (!p || t <= 0) return null; const [x, y] = gll(p[0]); const left = p[2] === 1;
        return <g key={k} transform={`translate(${x},${y}) scale(${t})`}><circle r={16} fill={k === 'gwadar' ? '#C8102E' : '#FFF4DC'} stroke={LN} strokeWidth={5} />
          <text x={left ? -30 : 30} y={k === 'gwadar' ? 60 : 12} textAnchor={left ? 'end' : 'start'} fontFamily="Alfa Slab One" fontSize={56} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke">{p[1]}</text></g>; })}
      {boat && (() => { const pts = GROUTES[boat[0]]; if (!pts) return null; const [x, y] = along(pts, boat[1]); return <g transform={`translate(${x},${y - 20 + Math.sin(f / 8) * 5})`}><path d="M-50,0 L50,0 L36,22 L-36,22 Z" fill="#9C6B45" stroke={LN} strokeWidth={4} /><path d="M0,0 L0,-70 L40,-10 Z" fill="#F6EBD2" stroke={LN} strokeWidth={3} /></g>; })()}
      {labels && <g fontFamily="Alfa Slab One" fill="#5A3A22" opacity={0.75}>
        <text {...lt2([55.6, 21.8])} fontSize={110} textAnchor="middle">OMAN</text>
        <text {...lt2([63.6, 26.0])} fontSize={70} textAnchor="middle" fill={pk > 0.5 ? '#F4F0E6' : '#5A3A22'}>MAKRAN</text>
        <text {...lt2([57.2, 29.5])} fontSize={90} textAnchor="middle">PERSIA</text>
        {pk > 0.3 && <text {...lt2([66.5, 30.6])} fontSize={100} textAnchor="middle" fill="#F4F0E6" opacity={clamp((pk - 0.3) * 2)}>PAKISTAN</text>}
        <text {...lt2([60.4, 24.2])} fontSize={52} textAnchor="middle" fill="#BFE6F2">SEA OF OMAN</text>
        <text {...lt2([64.5, 22.4])} fontSize={70} textAnchor="middle" fill="#BFE6F2">ARABIAN SEA</text>
      </g>}
      <Glow x={gx} y={gy} r={300} color="#FFE6A8" o={0.15 + red * 0.1} />
    </g>
  );
};
const lt2 = (p: LL) => { const [x, y] = gll(p); return { x, y }; };
export { Flag };
