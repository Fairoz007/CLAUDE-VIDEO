// The Battle of Diu 1509: this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// Cast: Francisco de Almeida (the viceroy, in black), his son Lourenço, Albuquerque (from ibkit), Sultan Qansuh al-Ghawri,
// Amir Husayn al-Kurdi, Malik Ayyaz (young and governor), Venetian envoy, shipwright and gunner, Mamluk soldiers (mm0..),
// Gujarati fighters (gj0..), Ethiopian / Turkish / Nubian archers (ar0..), Cochin fighters (nr0..), Portuguese soldiers (ps0..),
// Diu townspeople (dt0..). Sets: the oared war galley with its green banner, the Diu fortress on its headland, a skipping
// cannon ball, a chick-and-rooster card, a locket, the scale of a trader, ropes lashing ships together, a floating hat.
// Map: extra pins (Diu, Chaul, Dabul, Cochin, Cannanore, Suez, Alexandria, Jeddah, Goa) and routes (the Red Sea spice road,
// the fleet from Suez to Diu, Almeida's road north from Cochin, the spice road round Africa).
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN, portu } from './gulfkit';
import { GKC, GFlag, SPINS, ROUTES, pman } from './gskit';

const dk = (c: string, k = 0.25) => mix(c, '#1a0f2e', k);
const IND = ['#A8704C', '#9A6646', '#B87D55', '#8E5B40', '#C48E66'];
const AF = ['#5E3C28', '#4E3222', '#6A432C'];

// ---------- cast ----------
Object.assign(GKC, {
  almeida: { skin: '#E6B48C', hair: 'short', hairColor: '#8A8A8A', outfit: 'coat', top: '#1E1A24', trim: '#C9A24A', bottom: '#1E1A24', shoe: '#1A1210', hat: 'flatcap', hatColor: '#141018', beard: true, mustache: true, eye: '#3A2A1A', seed: 3101 },
  almeidaA: { skin: '#E6B48C', hair: 'short', hairColor: '#8A8A8A', outfit: 'coat', top: '#5A5A66', trim: '#C9A24A', bottom: '#1E1A24', shoe: '#1A1210', hat: 'helmet', hatColor: '#6A6A76', beard: true, mustache: true, eye: '#3A2A1A', seed: 3102 },
  lour: { skin: '#F2C6A0', hair: 'short', hairColor: '#5A3A22', outfit: 'coat', top: '#8A8A96', trim: '#C9A24A', bottom: '#2B2438', shoe: '#1A1210', hat: 'helmet', hatColor: '#9A9AA6', mustache: false, eye: '#3A2A1A', seed: 3103 },
  ghawri: { skin: '#C98A62', hair: 'short', hairColor: '#E8E3DA', outfit: 'coat', top: '#E8B84A', trim: '#7A2A2A', bottom: '#F4F0E6', shoe: '#C9A24A', hat: 'pagri', hatColor: '#F4F0E6', beard: true, mustache: true, eye: '#3A2414', seed: 3104 },
  husayn: { skin: '#C48E66', hair: 'short', hairColor: '#2A1A10', outfit: 'coat', top: '#8E2638', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'pagri', hatColor: '#F4F0E6', beard: true, mustache: true, eye: '#3A2414', seed: 3105 },
  ayyaz: { skin: '#E2B08A', hair: 'short', hairColor: '#B8864A', outfit: 'coat', top: '#2F6B55', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#C9A24A', hat: 'pagri', hatColor: '#E39A2B', beard: true, mustache: true, eye: '#2F5C74', seed: 3106 },
  ayyazO: { skin: '#E2B08A', hair: 'short', hairColor: '#E8E3DA', outfit: 'coat', top: '#2F6B55', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#C9A24A', hat: 'pagri', hatColor: '#F4F0E6', beard: true, mustache: true, eye: '#2F5C74', seed: 3107 },
  ayyazY: { skin: '#E8B894', hair: 'short', hairColor: '#B8864A', outfit: 'coat', top: '#B8A88A', trim: '#8A7A5A', bottom: '#8A7A5A', shoe: '#5A3A2A', hat: 'none', eye: '#2F5C74', seed: 3108 },
  ven: { skin: '#F0C6A0', hair: 'long', hairColor: '#3A2116', outfit: 'coat', top: '#8E1E2E', trim: '#E8B84A', bottom: '#2B2438', shoe: '#1A1210', hat: 'flatcap', hatColor: '#8E1E2E', mustache: true, seed: 3109 },
  venS: { skin: '#EDBD96', hair: 'curly', hairColor: '#5A3A22', outfit: 'vest', top: '#E9DDC4', vest: '#5A3A22', bottom: '#3A3A4A', shoe: '#3A2A22', hat: 'flatcap', hatColor: '#2E4A3A', beard: true, mustache: true, seed: 3110 },
  venG: { skin: '#F0C6A0', hair: 'short', hairColor: '#8A5A2A', outfit: 'vest', top: '#F2E6CC', vest: '#8E1E2E', bottom: '#2B2438', shoe: '#1A1210', hat: 'flatcap', hatColor: '#8E1E2E', mustache: true, seed: 3111 },
  envoy: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#B5473C', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'pagri', hatColor: '#B5473C', beard: true, mustache: true, seed: 3112 },
  rui: { skin: '#E6B48C', hair: 'short', hairColor: '#2A1A10', outfit: 'coat', top: '#7A7A86', trim: '#C9A24A', bottom: '#2B2438', shoe: '#1A1210', hat: 'helmet', hatColor: '#8A8A96', beard: true, mustache: true, seed: 3113 },
  sailor: { skin: '#E2A882', hair: 'short', hairColor: '#3A2116', outfit: 'vest', top: '#E9DDC4', vest: '#7A2A2A', bottom: '#3A3A4A', shoe: '#3A2A22', hat: 'scarf', hatColor: '#7A2A2A', mustache: true, seed: 3114 },
});
const MAMTOP = ['#8E2638', '#E8B84A', '#B5473C', '#E39A2B', '#7A2A2A'];
for (let i = 0; i < 14; i++) {
  (GKC as any)['mm' + i] = { skin: IND[(i + 2) % 5], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: MAMTOP[i % 5], trim: '#F4F0E6', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: i % 3 === 0 ? 'helmet' : 'pagri', hatColor: i % 3 === 0 ? '#B8B0A0' : '#F4F0E6', beard: i % 2 === 0, mustache: true, seed: 3200 + i };
  (GKC as any)['gj' + i] = { ...pman(i + 3), top: ['#F4F0E6', '#E9DDC4', '#C9D8C8'][i % 3], trim: '#B5473C', hatColor: ['#E39A2B', '#B5473C', '#F4F0E6', '#2F6B55'][i % 4], seed: 3220 + i };
  (GKC as any)['ar' + i] = { skin: i % 3 === 1 ? IND[i % 5] : AF[i % 3], hair: 'short', hairColor: '#120C0A', outfit: 'coat', top: i % 3 === 1 ? '#8E2638' : '#F4F0E6', trim: '#E8B84A', bottom: '#E9DDC4', shoe: '#5A3A2A', hat: i % 3 === 1 ? 'pagri' : 'none', hatColor: '#F4F0E6', beard: i % 2 === 0, mustache: true, seed: 3240 + i };
  (GKC as any)['nr' + i] = { skin: AF[(i + 1) % 3], hair: 'short', hairColor: '#120C0A', outfit: 'coat', top: '#F4F0E6', trim: '#C8102E', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'none', mustache: true, seed: 3260 + i };
  (GKC as any)['ps' + i] = { ...portu(i), hat: 'helmet', hatColor: ['#9A9AA6', '#8A8A96', '#A8A8B4'][i % 3], seed: 3280 + i };
  (GKC as any)['dt' + i] = { ...pman(i + 7), seed: 3300 + i };
}

// ---------- sets ----------
/** an oared war galley: long low hull, a row of oars that sweep (or hang still when tangled), a lateen sail, a green banner */
export const Galley: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; dir?: 1 | -1; dark?: number; still?: boolean; sail?: boolean; sink?: number }> = ({ x, y, s = 1, f, seed = 1, dir = 1, dark = 0, still, sail = true, sink = 0 }) => {
  const bob = Math.sin(f / 17 + seed) * 7, rock = Math.sin(f / 21 + seed) * 1.6 + sink * 16;
  const hull = dk('#7A4A2A', dark), hull2 = dk('#5A3420', dark), top = dk('#C9A24A', dark * 0.8), cloth = dk('#F6EBD2', dark * 0.6);
  const oars = Array.from({ length: 11 }, (_, i) => {
    const ox = -420 + i * 80; const a = still ? 0.5 + (i % 3) * 0.3 : Math.sin(f / 6 + seed) * 0.5;
    return <path key={i} d={`M${ox},-40 L${ox - 90 + a * 90},${90 + Math.abs(a) * 10}`} stroke={dk('#5A3A22', dark)} strokeWidth={9} strokeLinecap="round" />;
  });
  return (
    <g transform={`translate(${x},${y + bob + sink * 260}) scale(${s * dir},${s}) rotate(${rock})`} opacity={1 - sink * 0.35}>
      {oars}
      <path d="M-620,-70 L560,-70 Q640,-80 700,-140 L660,-40 Q560,10 -520,10 Q-600,0 -620,-70 Z" fill={hull} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-560,-20 Q0,0 600,-30 L620,0 Q0,24 -540,6 Z" fill={hull2} />
      <path d="M-600,-70 L560,-70" stroke={top} strokeWidth={10} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-500 + i * 90} y={-96} width={40} height={28} rx={8} fill={dk('#B5473C', dark)} stroke={LN} strokeWidth={3} />)}
      <path d="M-640,-70 L-720,-150" stroke={hull} strokeWidth={14} strokeLinecap="round" />
      <path d="M700,-140 L820,-150" stroke={hull} strokeWidth={12} strokeLinecap="round" />
      <rect x={-16} y={-620} width={32} height={560} fill={hull2} stroke={LN} strokeWidth={4} />
      {sail && <><path d="M-380,-260 L320,-660" stroke={hull2} strokeWidth={14} /><path d={`M-380,-260 L320,-660 Q${150 + Math.sin(f / 13 + seed) * 18},-380 60,-110 Z`} fill={cloth} stroke={LN} strokeWidth={5} strokeLinejoin="round" /></>}
      <GFlag x={-560} y={-70} h={260} w={150} f={f + seed * 7} kind="mg" />
    </g>
  );
};

/** the Diu headland: rocks, a round-bastioned fortress, the town's white houses behind it */
export const DiuFort: React.FC<{ x: number; y: number; s?: number; f: number; dark?: number; fire?: number }> = ({ x, y, s = 1, f, dark = 0, fire = 0 }) => {
  const st = dk('#D8BC8A', dark), st2 = dk('#B89A6A', dark), lt = mix(st, '#FFF8EA', 0.3), rk = dk('#8A6A4A', dark);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-1300,0 L-1200,-160 L-900,-240 L-400,-260 L100,-220 L500,-140 L700,0 Z" fill={rk} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      {[-1100, -820, -560].map((hx, i) => <g key={i}><rect x={hx} y={-430 - (i % 2) * 40} width={200} height={190} fill={dk('#F4ECDC', dark)} stroke={LN} strokeWidth={4} /><rect x={hx + 70} y={-380 - (i % 2) * 40} width={50} height={70} rx={20} fill={dk('#3A2A22', dark)} /></g>)}
      <rect x={-480} y={-560} width={760} height={320} fill={st} stroke={LN} strokeWidth={6} />
      <rect x={-480} y={-560} width={60} height={320} fill={st2} />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-472 + i * 47} y={-600} width={30} height={42} fill={st} stroke={LN} strokeWidth={3} />)}
      {[-560, 280].map((bx, i) => <g key={'b' + i}><path d={`M${bx},-240 L${bx},-620 Q${bx + 100},-680 ${bx + 200},-620 L${bx + 200},-240 Z`} fill={st} stroke={LN} strokeWidth={6} /><path d={`M${bx + 20},-610 Q${bx + 100},-660 ${bx + 180},-610`} stroke={lt} strokeWidth={8} fill="none" />{[0, 1].map((j) => <rect key={j} x={bx + 60 + j * 60} y={-480} width={30} height={60} rx={12} fill={dk('#2A1E1A', dark)} />)}</g>)}
      <rect x={-60} y={-420} width={120} height={180} rx={50} fill={dk('#3A2A22', dark)} stroke={LN} strokeWidth={4} />
      {[-300, 0, 300].map((gx, i) => <rect key={'g' + i} x={gx - 40} y={-500} width={80} height={26} rx={10} fill="#3A3A44" stroke={LN} strokeWidth={3} />)}
      <GFlag x={380} y={-680} h={260} w={140} f={f} kind="mg" />
      {fire > 0 && <Glow x={0} y={-500} r={500} color="#FF9040" o={0.2 * fire} />}
    </g>
  );
};

/** ropes that lash a line of ships together (drawn between hull points, sagging, tightening on t 0..1) */
export const Lashes: React.FC<{ xs: number[]; y: number; t?: number; f: number }> = ({ xs, y, t = 1, f }) => (
  <g opacity={clamp(t * 3)}>{xs.slice(1).map((x1, i) => { const x0 = xs[i]; const sag = 40 * (1 - t) + 14 + Math.sin(f / 20 + i) * 4; return <g key={i}>{[0, 1].map((j) => <path key={j} d={`M${x0 + 120},${y - j * 50} Q${(x0 + x1) / 2},${y - j * 50 + sag} ${x1 - 120},${y - j * 50}`} stroke="#3A2A22" strokeWidth={7} fill="none" />)}</g>; })}</g>
);

/** a cannon ball that skips over the water: from x0 to x1, three bounces, splashes, done on t 0..1 */
export const Skip: React.FC<{ x0: number; x1: number; y: number; t: number }> = ({ x0, x1, y, t }) => {
  if (t <= 0 || t > 1.3) return null;
  const tt = clamp(t); const x = x0 + (x1 - x0) * tt; const seg = (tt * 3) % 1; const hop = Math.sin(seg * Math.PI) * (90 - tt * 50);
  const marks = [1, 2, 3].filter((k) => tt * 3 >= k).map((k) => x0 + (x1 - x0) * (k / 3));
  return (
    <g>
      {marks.map((mx, i) => <g key={i} opacity={clamp(1 - (tt - (i + 1) / 3) * 2)}><ellipse cx={mx} cy={y} rx={70} ry={14} fill="none" stroke="#E6FAFF" strokeWidth={6} /><path d={`M${mx - 30},${y} q-10,-60 -30,-80 M${mx + 30},${y} q10,-60 30,-80 M${mx},${y} l0,-90`} stroke="#E6FAFF" strokeWidth={8} strokeLinecap="round" /></g>)}
      {t <= 1 && <circle cx={x} cy={y - 20 - hop} r={22} fill="#2A2A30" stroke={LN} strokeWidth={4} />}
      {t > 1 && <path d={`M${x1 - 60},${y - 40} L${x1},${y - 140} L${x1 + 50},${y - 30} L${x1 + 110},${y - 110}`} stroke="#F4E2B8" strokeWidth={14} strokeLinecap="round" fill="none" opacity={clamp((1.3 - t) * 4)} />}
    </g>
  );
};

/** a small hat floating on calm water */
export const Hat: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g transform={`translate(${x + Math.sin(f / 30) * 20},${y + Math.sin(f / 14) * 6}) rotate(${Math.sin(f / 22) * 8})`}>
    <ellipse cx={0} cy={0} rx={110} ry={24} fill="#3A3A44" stroke={LN} strokeWidth={4} /><path d="M-60,-6 C-64,-70 64,-70 60,-6 Z" fill="#5A5A66" stroke={LN} strokeWidth={4} />
    <ellipse cx={0} cy={18} rx={180} ry={20} fill="none" stroke="#E6FAFF" strokeWidth={5} opacity={0.6} />
  </g>
);

/** a locket that opens on a boy's silhouette */
export const Locket: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-300 L0,-150" stroke="#C9A24A" strokeWidth={6} />
    <circle cx={0} cy={0} r={150} fill="#E8B84A" stroke={LN} strokeWidth={7} /><circle cx={0} cy={0} r={118} fill="#F4E2B8" stroke="#9A6B1F" strokeWidth={5} />
    <g opacity={open}><circle cx={0} cy={-30} r={40} fill="#3A2A22" /><path d="M-70,80 Q-60,10 0,10 Q60,10 70,80 Z" fill="#3A2A22" /></g>
    <g transform={`translate(-150,0) scale(${1 - open},1)`}><circle cx={150} cy={0} r={150} fill="#D8A83A" stroke={LN} strokeWidth={7} /><path d="M90,-40 Q150,-90 210,-40" stroke="#9A6B1F" strokeWidth={8} fill="none" /></g>
  </g>
);

/** the chick and the rooster, drawn simply */
export const Birds: React.FC<{ x: number; y: number; s?: number; t?: number; f: number }> = ({ x, y, s = 1, t = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <g opacity={clamp(t * 2)} transform={`translate(-320,${Math.sin(f / 6) * 4})`}><ellipse cx={0} cy={0} rx={70} ry={60} fill="#F2C14E" stroke={LN} strokeWidth={5} /><circle cx={40} cy={-60} r={40} fill="#F2C14E" stroke={LN} strokeWidth={5} /><path d="M76,-60 l30,10 l-30,10 Z" fill="#E39A2B" stroke={LN} strokeWidth={3} /><circle cx={50} cy={-68} r={6} fill="#1A1210" /></g>
    <path d="M-140,0 L60,0 M30,-30 L60,0 L30,30" stroke="#F4E2B8" strokeWidth={12} fill="none" strokeLinecap="round" opacity={clamp(t * 2 - 0.5)} />
    <g opacity={clamp(t * 2 - 1)} transform={`translate(300,${Math.sin(f / 8) * 4})`}><ellipse cx={0} cy={0} rx={130} ry={100} fill="#B5473C" stroke={LN} strokeWidth={6} /><path d="M-120,-20 Q-230,-160 -150,-200 Q-160,-90 -80,-60 Z" fill="#2F6B55" stroke={LN} strokeWidth={5} /><circle cx={90} cy={-120} r={60} fill="#E8D8B8" stroke={LN} strokeWidth={5} /><path d="M70,-180 q20,-40 40,0 q20,-40 40,0" fill="#C8102E" stroke={LN} strokeWidth={4} /><path d="M146,-120 l40,14 l-40,14 Z" fill="#E39A2B" stroke={LN} strokeWidth={3} /><circle cx={110} cy={-128} r={8} fill="#1A1210" /><path d="M-30,96 L-40,170 M40,96 L50,170" stroke="#E39A2B" strokeWidth={10} /></g>
  </g>
);

/** a trader's balance that tips on t (-1..1) */
export const Scale: React.FC<{ x: number; y: number; s?: number; tip?: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ x, y, s = 1, tip = 0, left, right }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,0 L120,0 L60,-40 L-60,-40 Z" fill="#8A5A2A" stroke={LN} strokeWidth={5} />
    <rect x={-14} y={-560} width={28} height={520} fill="#C9A24A" stroke={LN} strokeWidth={4} />
    <g transform={`translate(0,-540) rotate(${tip * 14})`}>
      <rect x={-420} y={-12} width={840} height={24} rx={10} fill="#C9A24A" stroke={LN} strokeWidth={4} />
      {[-400, 400].map((px, i) => <g key={i} transform={`translate(${px},0) rotate(${-tip * 14})`}><path d="M0,0 L-120,240 M0,0 L120,240" stroke="#8A6A2A" strokeWidth={4} /><path d="M-150,240 Q0,320 150,240 Z" fill="#E8B84A" stroke={LN} strokeWidth={5} /><g transform="translate(0,230)">{i ? right : left}</g></g>)}
    </g>
  </g>
);

// ---------- map ----------
Object.assign(SPINS, {
  diu: [[70.98, 20.71], 'DIU'], chaul: [[72.93, 18.55], 'CHAUL'], dabul: [[73.18, 17.58], 'DABUL'], cochin: [[76.26, 9.96], 'COCHIN'],
  cannanore: [[75.37, 11.87], 'CANNANORE'], suez: [[32.55, 29.97], 'SUEZ'], alexandria: [[29.92, 31.2], 'ALEXANDRIA'], jeddah: [[39.17, 21.5], 'JEDDAH'],
  goa: [[73.82, 15.5], 'GOA'], capegh: [[18.47, -34.35], 'CAPE OF GOOD HOPE'],
});
Object.assign(ROUTES, {
  redspice: [[75.78, 11.25], [70, 12], [60, 13], [52, 12.5], [45.03, 12.8], [43.3, 12.6], [41.5, 16], [39.17, 21.5], [36.5, 25.5], [34, 28], [32.55, 29.97]],
  caravan: [[32.55, 29.97], [31.24, 30.04], [29.92, 31.2]],
  suezdiu: [[32.55, 29.97], [34, 28], [36.5, 25.5], [39.17, 21.5], [41.5, 16], [43.3, 12.6], [45.03, 12.8], [52, 13.5], [60, 17], [66, 20], [70.98, 20.71]],
  cochdiu: [[76.26, 9.96], [75.37, 11.87], [74.2, 14.5], [73.82, 15.5], [73.18, 17.58], [72.93, 18.55], [72.2, 20], [70.98, 20.71]],
  capespice: [[75.78, 11.25], [70, 5], [60, -5], [50, -20], [38, -33], [25, -37], [18.5, -36], [8, -25], [-5, -5], [-20, 10], [-18, 28], [-9.14, 38.72]],
});
export { rnd };
