// Daw al-Du'ayd'a: this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// The night dunes, the black goat-hair tent, the camp fire with its stones, the Du'ayd'a ember (breathes, no smoke, no shadow),
// camels (one pale young camel, Al-Shaqha, can stand stuck in mud), the kerosene lantern, the copper pot that is struck,
// the sabkha (white salt crust over dark mud, cracks), footprint lines, and today's camp (4x4, dome tent, phone).
import React from 'react';
import { clamp, frac, mix, noise, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { Fire, LN } from './gulfkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);

// ---------- cast ----------
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
export const DC: Record<string, Look> = {
  bader: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, eye: '#3A2414', seed: 5 },
  mubarak: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#ECE4D2', trim: '#D9CFB8', bottom: '#ECE4D2', hat: 'massar', hatColor: '#F4F0E6', mustache: true, eye: '#3A2414', seed: 9 },
  grandpa: { skin: '#9A6446', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#7A5A3A', trim: '#5A4028', bottom: '#E9E2D2', hat: 'massar', hatColor: '#E9E2D2', beard: true, mustache: true, eye: '#3A2414', seed: 14 },
  mother: { skin: '#A8704C', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#2A2430', bottom: '#1E1A26', hat: 'scarf', hatColor: '#15121C', eye: '#3A2414', seed: 18 },
  oldbader: { skin: '#B87D55', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#EDEAE2', beard: true, mustache: true, glasses: true, seed: 26 },
  grandson: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#3A6AB0', trim: '#2A4A80', bottom: '#2A3040', hat: 'none', child: true, seed: 34 },
  granddaughter: { skin: '#D49A70', hair: 'bob', hairColor: '#1A1210', outfit: 'girl', top: '#E0607A', bottom: '#F4E0E6', hat: 'none', child: true, seed: 38 },
  scholar: { skin: '#B87D55', hair: 'short', hairColor: '#3A2A22', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#EDEAE2', glasses: true, mustache: true, seed: 42 },
};
/** camp men */
export const man = (i: number): Look => ({ skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#E2D6BC', '#E9E2D2'][i % 3], trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: ['#EDEAE2', '#F4F0E6', '#C84A4A'][i % 3], beard: rnd(i * 3.1) > 0.45, mustache: true, seed: 60 + i });
/** children of the camp */
export const kid = (i: number): Look => (i % 2
  ? { skin: SKIN[i % SKIN.length], hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: ['#2E8A7A', '#C9603A', '#6A4AA0'][i % 3], bottom: '#D9A441', hat: 'scarf', hatColor: '#1E3A3A', child: true, seed: 90 + i }
  : { skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 90 + i });

// ---------- the desert ----------
/** a band of dune ridges with a light edge on each crest */
export const Dunes: React.FC<{ y: number; color?: string; seed?: number; h?: number; edge?: string }> = ({ y, color = '#E2B878', seed = 1, h = 160, edge }) => {
  const pts = Array.from({ length: 13 }, (_, i) => [-3200 + i * 533, y - h * (0.4 + rnd(seed + i) * 0.6)]);
  const d = `M-3200,${y + 1600} L-3200,${pts[0][1]} ` + pts.slice(1).map(([a, b], i) => `Q${(a + pts[i][0]) / 2},${b - h * 0.5} ${a},${b}`).join(' ') + ` L3200,${y + 1600} Z`;
  return <g><path d={d} fill={color} stroke={dk(color, 0.3)} strokeWidth={4} />{pts.map(([a, b], i) => <path key={i} d={`M${a - 200},${b + 30} Q${a},${b - 40} ${a + 220},${b + 60}`} stroke={edge ?? lt(color, 0.3)} strokeWidth={6} fill="none" />)}</g>;
};
/** one big dune whose crest sits at (x, y); w half width */
export const Dune: React.FC<{ x: number; y: number; w?: number; color?: string }> = ({ x, y, w = 1400, color = '#8A7A9A' }) => (
  <g><path d={`M${x - w},${y + 420} Q${x - w * 0.4},${y - 10} ${x},${y} Q${x + w * 0.5},${y + 20} ${x + w},${y + 420} L${x + w},${y + 1600} L${x - w},${y + 1600} Z`} fill={color} stroke={dk(color, 0.3)} strokeWidth={5} />
    <path d={`M${x - w * 0.5},${y + 90} Q${x - w * 0.2},${y - 4} ${x},${y} Q${x + w * 0.3},${y + 8} ${x + w * 0.55},${y + 110}`} stroke={lt(color, 0.35)} strokeWidth={7} fill="none" /></g>
);
/** desert ground colours by time */
export const SAND = { day: '#E2B878', night: '#5E5672', nightFar: '#463F5E', nightNear: '#6E6684', dawn: '#C9A07A', dawnFar: '#A88066' };

/** the black goat-hair tent (bait al-sha'ar): long and low on poles; lit 0..1 glows inside */
export const BlackTent: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-560,0 L-600,-250 Q-300,-330 0,-300 Q300,-330 600,-250 L560,0 Z" fill="#26202A" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
    {[-400, -200, 0, 200, 400].map((px, i) => <path key={i} d={`M${px},-300 L${px},0`} stroke="#3A3040" strokeWidth={6} />)}
    {[-420, -140, 140, 420].map((px, i) => <path key={'st' + i} d={`M${px - 60},-260 L${px + 60},-260`} stroke="#4A3E52" strokeWidth={4} />)}
    <path d="M-300,0 L-300,-210 L300,-210 L300,0 Z" fill={mix('#1A1418', '#B8702A', lit * 0.6)} stroke={LN} strokeWidth={4} />
    {Array.from({ length: 5 }, (_, i) => <rect key={'rug' + i} x={-280 + i * 112} y={-40} width={100} height={36} fill={['#B5473C', '#E39A2B', '#2E6B55', '#B5473C', '#6A55A8'][i]} opacity={0.4 + lit * 0.5} />)}
    <path d="M-600,-250 L-760,30 M600,-250 L760,30 M-300,-310 L-420,30 M300,-310 L420,30" stroke="#8A7A6A" strokeWidth={4} />
    {lit > 0 && <Glow x={0} y={-110} r={420} color="#FFB04A" o={0.35 * lit} />}
  </g>
);

/** the camp fire on a ring of stones; big 0..1 grows the flames high */
export const Campfire: React.FC<{ x: number; y: number; s?: number; f: number; big?: number; glow?: number }> = ({ x, y, s = 1, f, big = 0, glow = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Glow x={0} y={-100} r={520 + big * 600} color="#FF9A3A" o={(0.45 + big * 0.2) * glow * (0.92 + Math.sin(f / 3) * 0.06)} />
    {[-90, -40, 40, 90].map((sx, i) => <path key={'w' + i} d={`M${sx},-10 L${-sx * 0.3},-60`} stroke="#4A2E1E" strokeWidth={18} strokeLinecap="round" />)}
    <Fire x={0} y={-6} s={0.7 + big * 1.1} f={f} seed={3} />
    {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={-150 + i * 50} cy={0 + Math.abs(i - 3) * -4} rx={30} ry={20} fill={i % 2 ? '#6A5A50' : '#7E6E62'} stroke={LN} strokeWidth={3} />)}
    {big > 0.2 && Array.from({ length: 6 }, (_, i) => { const ph = frac(f / 40 + i / 6); return <circle key={'sp' + i} cx={Math.sin(i * 3 + f / 20) * 80} cy={-200 - ph * 600 * big} r={6} fill="#FFD27A" opacity={1 - ph} />; })}
  </g>
);

/** the Du'ayd'a: a red ember alone on the sand. It breathes (dims, flares); no smoke, nothing around it. o fades it. */
export const Ember: React.FC<{ x: number; y: number; s?: number; f: number; o?: number; seed?: number }> = ({ x, y, s = 1, f, o = 1, seed = 1 }) => {
  const br = 0.55 + 0.45 * Math.sin(f / 13 + seed) * (0.8 + noise(f / 20, seed) * 0.2);
  const b = clamp(br, 0.1, 1);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <Glow x={0} y={-30} r={260 + b * 220} color="#FF3A1A" o={0.28 + b * 0.32} />
      <Glow x={0} y={-30} r={110 + b * 60} color="#FFB04A" o={0.45 + b * 0.4} />
      <ellipse cx={0} cy={6} rx={90} ry={14} fill="#FF6A2A" opacity={0.25 + b * 0.3} />
      <g transform={`translate(0,${-26 + Math.sin(f / 9) * 4})`}>
        <path d="M-34,0 C-34,-30 -10,-48 0,-56 C12,-44 34,-28 34,0 C34,16 -34,16 -34,0 Z" fill={mix('#8A1A10', '#FF5A2A', b)} />
        <path d="M-16,0 C-16,-14 -4,-26 0,-30 C8,-22 16,-12 16,0 C16,8 -16,8 -16,0 Z" fill={mix('#E0401E', '#FFE6A0', b)} />
      </g>
    </g>
  );
};

/** a camel; pale for Al-Shaqha; stuck 0..1 sinks the legs into mud (drawn by the shot over it); sit kneels */
export const Camel: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; seed?: number; pale?: boolean; walk?: boolean; dark?: number; head?: number }> = ({ x, y, s = 1, f, dir = 1, seed = 1, pale, walk = false, dark = 0, head: hd = 0 }) => {
  const c = mix(pale ? '#EAD9B8' : '#C99A62', '#1a0f2e', dark), cd = dk(c, 0.28);
  const ph = walk ? f / 9 + seed : seed;
  const leg = (lx: number, k: number) => { const sw = walk ? Math.sin(ph + k) * 22 : 0; return <path key={lx} d={`M${lx},-210 L${lx + sw},-100 L${lx + sw * 0.6},0`} stroke={k % 2 ? cd : c} strokeWidth={22} strokeLinecap="round" fill="none" />; };
  const head = Math.sin(f / 30 + seed) * 6 + hd;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      {leg(-90, 0)}{leg(-60, Math.PI)}{leg(80, Math.PI)}{leg(110, 0)}
      <path d="M-140,-210 C-150,-300 -60,-330 -20,-380 C20,-330 110,-320 150,-260 C170,-230 160,-200 140,-190 L-120,-190 Z" fill={c} stroke={LN} strokeWidth={4} />
      <path d="M-20,-380 C20,-330 110,-320 150,-260 C120,-300 40,-320 -20,-380 Z" fill={lt(c, 0.25)} />
      <path d={`M140,-250 C190,-280 200,-360 210,-${420 + head} L250,-${430 + head} C270,-${425 + head} 280,-${405 + head} 260,-${395 + head} L230,-${390 + head} C220,-330 210,-260 160,-210 Z`} fill={c} stroke={LN} strokeWidth={4} />
      <circle cx={240} cy={-418 - head} r={6} fill={LN} />
      <path d="M-140,-200 C-170,-180 -175,-140 -165,-110" stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** a kerosene hurricane lantern; on 0..1; swing in degrees */
export const KLamp: React.FC<{ x: number; y: number; s?: number; on?: number; swing?: number; f?: number }> = ({ x, y, s = 1, on = 1, swing = 0, f = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${swing}) scale(${s})`}>
    {on > 0 && <Glow x={0} y={-70} r={300} color="#FFC86A" o={0.5 * on * (0.94 + Math.sin(f / 4) * 0.05)} />}
    <path d="M-40,-150 Q0,-210 40,-150" stroke="#5A4A3A" strokeWidth={6} fill="none" />
    <rect x={-46} y={-150} width={92} height={18} rx={6} fill="#B5473C" stroke={LN} strokeWidth={4} />
    <path d="M-40,-132 Q-56,-80 -40,-30 L40,-30 Q56,-80 40,-132 Z" fill={mix('#3A3A44', '#FFE6A0', on * 0.8)} stroke={LN} strokeWidth={4} opacity={0.95} />
    <path d="M0,-50 C-8,-64 -6,-80 0,-92 C6,-80 8,-64 0,-50 Z" fill="#FF9A2E" opacity={on} />
    <rect x={-50} y={-30} width={100} height={30} rx={6} fill="#B5473C" stroke={LN} strokeWidth={4} />
  </g>
);

/** the copper pot, struck: hit 0..1 per blow shakes it and sends rings */
export const CopperPot: React.FC<{ x: number; y: number; s?: number; f: number; hit?: number }> = ({ x, y, s = 1, f, hit = 0 }) => {
  const k = hit ? frac(f / 18) : 0;
  return (
    <g transform={`translate(${x + (hit ? Math.sin(f * 2.4) * 4 * (1 - k) : 0)},${y}) scale(${s})`}>
      {hit > 0 && [0, 1].map((i) => { const r = frac(k + i * 0.5); return <circle key={i} cx={0} cy={-90} r={120 + r * 420} fill="none" stroke="#FFD27A" strokeWidth={10 * (1 - r)} opacity={(1 - r) * hit} />; })}
      <path d="M-130,-150 Q-150,-40 -90,0 L90,0 Q150,-40 130,-150 Z" fill="#C46A3A" stroke={LN} strokeWidth={5} />
      <path d="M60,-150 Q110,-60 90,0 L60,0 Q80,-60 40,-150 Z" fill="#9A4A2A" />
      <rect x={-150} y={-170} width={300} height={28} rx={12} fill="#D98A4A" stroke={LN} strokeWidth={5} />
      <path d="M-100,-110 Q-110,-70 -80,-40" stroke="#F2B07A" strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** the sabkha: a flat white salt crust with dark wet patches; crack 0..1 opens cracks around (cx, 0) */
export const Sabkha: React.FC<{ y: number; night?: boolean; crack?: number; cx?: number; f: number }> = ({ y, night, crack = 0, cx = 0, f }) => {
  const crust = night ? '#C9CCDA' : '#ECE8DC', mud = night ? '#3A3440' : '#6A5A4A';
  return (
    <g>
      <rect x={-3200} y={y} width={6400} height={1600} fill={crust} />
      <rect x={-3200} y={y} width={6400} height={10} fill={lt(crust, 0.4)} />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-3000 + i * 290},${y + 40 + (i % 4) * 90} l120,${-20 + (i % 3) * 20} l90,40 l140,-30`} stroke={dk(crust, 0.15)} strokeWidth={4} fill="none" />)}
      {Array.from({ length: 9 }, (_, i) => <ellipse key={'m' + i} cx={-2600 + i * 640 + rnd(i) * 200} cy={y + 120 + (i % 3) * 160} rx={160 + rnd(i * 3) * 120} ry={26} fill={mud} opacity={0.35} />)}
      {crack > 0 && <g>{Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2; const r = 40 + crack * 200; return <path key={'c' + i} d={`M${cx},${y + 120} l${Math.cos(a) * r * 0.5},${Math.sin(a) * r * 0.12} l${Math.cos(a + 0.3) * r * 0.5},${Math.sin(a + 0.3) * r * 0.12}`} stroke={mud} strokeWidth={8} fill="none" />; })}
        <ellipse cx={cx} cy={y + 120} rx={30 + crack * 90} ry={8 + crack * 18} fill={mud} /><ellipse cx={cx - 10} cy={y + 116} rx={10 + crack * 30} ry={4} fill="#8A8AA0" opacity={0.6 + Math.sin(f / 8) * 0.2} /></g>}
    </g>
  );
};

/** a line of footprints from (x0, y0) going right by dx each; t 0..1 how many show */
export const Prints: React.FC<{ x0: number; y0: number; n?: number; dx?: number; dy?: number; t?: number; s?: number; color?: string }> = ({ x0, y0, n = 10, dx = 180, dy = 0, t = 1, s = 1, color = '#3A3050' }) => (
  <g>{Array.from({ length: n }, (_, i) => { const o = clamp(t * n - i); return o > 0 ? <g key={i} transform={`translate(${x0 + i * dx},${y0 + i * dy + (i % 2 ? 26 : -26) * s}) scale(${s})`} opacity={0.55 * o}><ellipse cx={0} cy={0} rx={34} ry={14} fill={color} /><ellipse cx={30} cy={0} rx={14} ry={10} fill={color} /></g> : null; })}</g>
);

// ---------- today ----------
/** a white 4x4 with its lights; lit 0..1 */
export const SUV: React.FC<{ x: number; y: number; s?: number; lit?: number; dir?: 1 | -1 }> = ({ x, y, s = 1, lit = 0, dir = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
    <path d="M-420,-60 L-420,-200 Q-410,-240 -360,-250 L-220,-260 L-140,-380 L260,-380 Q320,-380 350,-330 L410,-230 Q430,-200 430,-150 L430,-60 Z" fill="#F2F0EA" stroke={LN} strokeWidth={5} />
    <path d="M-120,-360 L-30,-360 L-30,-260 L-200,-260 Z M0,-360 L240,-360 L300,-260 L0,-260 Z" fill="#3A4A5E" />
    <rect x={-440} y={-110} width={880} height={50} rx={14} fill="#5A5A62" stroke={LN} strokeWidth={4} />
    {[-260, 260].map((wx, i) => <g key={i}><circle cx={wx} cy={-50} r={80} fill="#2A2A30" stroke={LN} strokeWidth={5} /><circle cx={wx} cy={-50} r={34} fill="#9A9AA4" /></g>)}
    <rect x={400} y={-210} width={30} height={30} rx={6} fill={mix('#D9D2C4', '#FFF6C0', lit)} />
    {lit > 0 && <Glow x={480} y={-190} r={260} color="#FFF6C0" o={0.35 * lit} />}
  </g>
);
/** a modern dome tent; lit 0..1 */
export const Dome: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-300,0 Q-280,-300 0,-320 Q280,-300 300,0 Z" fill={mix('#2E8A7A', '#FFD98A', lit * 0.35)} stroke={LN} strokeWidth={5} />
    <path d="M-300,0 Q0,-420 300,0 M-200,-230 Q0,-160 200,-230" stroke="#1E5A50" strokeWidth={6} fill="none" />
    <path d="M-80,0 Q0,-180 80,0 Z" fill={mix('#1A3A34', '#FFB04A', lit)} stroke={LN} strokeWidth={4} />
    {lit > 0 && <Glow x={0} y={-100} r={300} color="#FFB04A" o={0.3 * lit} />}
  </g>
);
/** a phone: map on screen; dead 0..1 goes black */
export const Phone: React.FC<{ x: number; y: number; s?: number; f: number; dead?: number }> = ({ x, y, s = 1, f, dead = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-330} width={340} height={660} rx={40} fill="#1A1A20" stroke={LN} strokeWidth={6} />
    <rect x={-150} y={-290} width={300} height={580} rx={18} fill="#E6DCC0" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-150,${-240 + i * 100} Q0,${-260 + i * 100} 150,${-230 + i * 100}`} stroke="#C9B48A" strokeWidth={6} fill="none" />)}
    <path d="M-80,200 Q-20,60 40,-40 T90,-200" stroke="#2E6BB0" strokeWidth={12} fill="none" strokeDasharray="20 14" strokeDashoffset={-f} />
    <circle cx={-80} cy={200} r={20} fill="#2E6BB0" stroke="#fff" strokeWidth={6} />
    <rect x={60} y={-270} width={70} height={30} rx={6} fill="none" stroke="#2A2A30" strokeWidth={4} /><rect x={64} y={-266} width={8} height={22} fill="#C8102E" />
    <rect x={-150} y={-290} width={300} height={580} rx={18} fill="#050507" opacity={dead} />
  </g>
);
