// The Tantal (Jahra road, old Kuwait): this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// The Tantal itself (a dark, very tall figure with long hanging arms, a big head and slit glowing eyes, that grows), the old grey donkey with
// its bell and stitched date sack, the long iron sack needle, the mud town wall with the Jahra Gate, a well with a wooden frame, salt flat,
// three lonely palms, marsh reeds with a canoe and a buried chest, a wolf on a dune, the prank costume, and today's highway and car.
import React from 'react';
import { clamp, frac, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { Palm } from '../engine/nature';
import { LN } from './gulfkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);

// ---------- cast ----------
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
export const TC: Record<string, Look> = {
  mubarak: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', mustache: true, eye: '#3A2414', seed: 5 },
  hessa: { skin: '#A8704C', hair: 'long', hairColor: '#C8C4BC', outfit: 'dress', top: '#2A2430', bottom: '#1E1A26', hat: 'scarf', hatColor: '#15121C', eye: '#3A2414', seed: 18 },
  badr: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#D9CBA8', trim: '#B8A880', bottom: '#E2D6BC', hat: 'ghutra', hatColor: '#E9E2D2', eye: '#3A2414', seed: 23 },
  nasser: { skin: '#9A6446', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#6A4A2E', trim: '#4A3020', bottom: '#E9E2D2', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, eye: '#3A2414', seed: 14 },
  oldmub: { skin: '#B87D55', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, glasses: true, seed: 26 },
  grandson: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#3A6AB0', trim: '#2A4A80', bottom: '#2A3040', hat: 'none', child: true, seed: 34 },
  walker: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#C9B48A', trim: '#A8946A', bottom: '#E9E2D2', hat: 'ghutra', hatColor: '#E9E2D2', beard: true, mustache: true, seed: 41 },
  woman: { skin: '#B87D55', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#1A141C', bottom: '#141018', hat: 'scarf', hatColor: '#100C14', seed: 47 },
};
/** men of the oasis and the town, in ghutra */
export const man = (i: number): Look => ({ skin: SKIN[i % SKIN.length], hair: 'short', hairColor: i % 2 ? '#D8D4CC' : '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#E2D6BC', '#E9E2D2'][i % 3], trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: ['#F4F0E6', '#EDEAE2', '#E9E2D2'][i % 3], beard: rnd(i * 3.1) > 0.35, mustache: true, seed: 60 + i });
/** children */
export const kid = (i: number): Look => (i % 2
  ? { skin: SKIN[i % SKIN.length], hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: ['#2E8A7A', '#C9603A', '#6A4AA0'][i % 3], bottom: '#D9A441', hat: 'scarf', hatColor: '#1E3A3A', child: true, seed: 90 + i }
  : { skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#E9E2D2', '#E2D6BC'][i % 3], trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 90 + i });

export const SALT = { night: '#9C98B8', nightLip: '#D8D6F0', dawn: '#E6C2B0', day: '#EEDCB8', dusk: '#C9A08A' };

// ---------- the Tantal ----------
/** the tall night figure. h = height in man-heights (1 = a man, ~2.6 = above the palms); bend 0..1 lowers the big head toward dir;
 *  walk strides its long legs; eyes 0..1 the slit eyes glow; o opacity; sil: plain silhouette (no rim, for far or storybook) */
export const Tantal: React.FC<{ x: number; y: number; f: number; h?: number; s?: number; bend?: number; walk?: boolean; eyes?: number; o?: number; dir?: 1 | -1; arms?: number }> = ({ x, y, f, h = 1, s = 1, bend = 0, walk, eyes = 1, o = 1, dir = -1, arms = 0 }) => {
  const H = 520 * h, w = 70 + 26 * Math.min(h, 2.4);
  const legL = H * 0.5, torso = H * 0.3, hr = Math.max(60, H * 0.085) * 1.25;
  const ph = (f / 30) * 0.7 * Math.PI * 2;
  const lA = walk ? Math.sin(ph) * 0.22 : Math.sin(f / 40) * 0.02, rA = walk ? -Math.sin(ph) * 0.22 : -Math.sin(f / 40) * 0.02;
  const body = '#120A1A', rim = '#5A4A8A';
  const sway = Math.sin(f / 26) * 3 + (walk ? Math.sin(ph * 2) * 2 : 0);
  const leg = (a: number, sx: number) => { const fx = sx + Math.sin(a) * legL, fy = -Math.cos(a) * legL * 0 ; return <path d={`M${sx},${-legL} Q${sx + Math.sin(a) * legL * 0.5 - 6},${-legL * 0.5} ${fx},${fy}`} stroke={body} strokeWidth={w * 0.28} strokeLinecap="round" fill="none" />; };
  const handY = -legL * 0.42; // hands hang down near the knees
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={6} rx={w * 1.2} ry={18} fill="#0A0610" opacity={0.35} />
      {leg(lA, -w * 0.22)}{leg(rA, w * 0.22)}
      <g transform={`rotate(${dir * bend * 62 + sway * 0.4} 0 ${-legL})`}>
        {/* ragged robe */}
        <path d={`M${-w * 0.62},${-legL - torso} C${-w * 0.8},${-legL - torso * 0.4} ${-w * 0.9},${-legL + 30} ${-w * 0.7},${-legL + 90 + Math.sin(f / 9) * 14} L${-w * 0.4},${-legL + 60} L${-w * 0.1},${-legL + 110 + Math.sin(f / 7) * 12} L${w * 0.25},${-legL + 70} L${w * 0.55},${-legL + 100 + Math.sin(f / 8) * 12} C${w * 0.9},${-legL + 30} ${w * 0.8},${-legL - torso * 0.4} ${w * 0.62},${-legL - torso} Z`} fill={body} stroke={rim} strokeWidth={4} strokeOpacity={0.5} />
        {/* arms, hanging to the knees (arms 0..1 reaches forward toward dir) */}
        {[-1, 1].map((sd) => { const sx = sd * w * 0.6, sy = -legL - torso * 0.95; const hx = sd * w * 0.9 + dir * arms * H * 0.32 + Math.sin(f / 20 + sd) * 8, hy = handY - arms * H * 0.18; return <g key={sd}><path d={`M${sx},${sy} Q${sd * w * 1.0},${(sy + hy) / 2} ${hx},${hy}`} stroke={body} strokeWidth={w * 0.2} strokeLinecap="round" fill="none" />
          {[-1, 0, 1].map((k) => <path key={k} d={`M${hx},${hy} l${k * 14 + dir * arms * 20},${46}`} stroke={body} strokeWidth={9} strokeLinecap="round" />)}</g>; })}
        {/* the big head */}
        <g transform={`translate(0,${-legL - torso - hr * 0.85})`}>
          <ellipse cx={0} cy={0} rx={hr * 0.95} ry={hr} fill={body} stroke={rim} strokeWidth={5} strokeOpacity={0.55} />
          {[-1, 1].map((sd) => <g key={sd} opacity={eyes * (0.75 + Math.sin(f / 11) * 0.2)}><ellipse cx={sd * hr * 0.36 + dir * hr * 0.08} cy={-hr * 0.05} rx={hr * 0.2} ry={hr * 0.11} fill="#FFB43A" /><ellipse cx={sd * hr * 0.36 + dir * hr * 0.08} cy={-hr * 0.05} rx={hr * 0.035} ry={hr * 0.1} fill="#1A0A0A" /></g>)}
          {eyes > 0 && <Glow x={0} y={0} r={hr * 1.4} color="#FF9A3A" o={0.12 * eyes} />}
        </g>
      </g>
    </g>
  );
};
/** the Tantal's long shadow lying across the ground toward dir: len (units), o darkness */
export const LongShadow: React.FC<{ x: number; y: number; len: number; dir?: 1 | -1; o?: number; f: number }> = ({ x, y, len, dir = 1, o = 0.5, f }) => (
  <g opacity={o}><path d={`M${x - 40},${y + 4} L${x + dir * len},${y + 34 + Math.sin(f / 30) * 4} L${x + dir * (len + 60)},${y + 58} L${x + dir * (len - 40)},${y + 70} L${x + 40},${y + 20} Z`} fill="#0A0612" />
    <ellipse cx={x + dir * (len + 20)} cy={y + 52} rx={80} ry={30} fill="#0A0612" /></g>
);

// ---------- the donkey ----------
/** the old grey donkey, side view facing dir. walk: legs move; stop: braced, trembling; ears 0..1 pricked up; load: stitched date sack; bell */
export const Donkey: React.FC<{ x: number; y: number; f: number; s?: number; dir?: 1 | -1; walk?: boolean; stop?: number; ears?: number; load?: boolean; drink?: number; needle?: boolean }> = ({ x, y, f, s = 1, dir = 1, walk, stop = 0, ears = 0, load = true, drink = 0, needle }) => {
  const c = '#8A8494', cd = dk(c, 0.3), cl = lt(c, 0.25);
  const ph = (f / 30) * 1.1 * Math.PI * 2;
  const tr = stop ? Math.sin(f * 1.7) * 3 * stop : 0;
  const lg = (i: number, lx: number) => { const a = walk ? Math.sin(ph + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)) * 0.35 : stop ? (i < 2 ? -0.18 : 0.18) * stop : 0; return <path key={i} d={`M${lx},-150 L${lx + Math.sin(a) * 150},0`} stroke={i % 2 ? cd : c} strokeWidth={26} strokeLinecap="round" />; };
  const bob = walk ? Math.abs(Math.sin(ph)) * 6 : 0;
  const ear = -40 - ears * 40;
  const headDown = drink ? 110 * drink : 0;
  return (
    <g transform={`translate(${x + tr},${y}) scale(${s * dir},${s})`}>
      <ellipse cx={0} cy={6} rx={170} ry={16} fill="#1A1020" opacity={0.25} />
      {lg(1, -95)}{lg(3, 85)}
      <g transform={`translate(0,${-bob})`}>
        <path d={`M-150,-${210 + Math.sin(f / 9) * 6} q-50,30 -40,90`} stroke={cd} strokeWidth={10} fill="none" strokeLinecap="round" />
        <ellipse cx={0} cy={-200} rx={165} ry={78} fill={c} stroke={LN} strokeWidth={5} />
        <ellipse cx={-10} cy={-178} rx={130} ry={40} fill={cl} opacity={0.4} />
        <g transform={`rotate(${headDown * 0.35} 130 -240)`}>
          <path d="M120,-250 L190,-330 Q215,-345 230,-320 L280,-250 Q290,-225 262,-215 L220,-212 L150,-180 Z" fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
          <ellipse cx={268} cy={-226} rx={24} ry={18} fill="#C9C2CC" stroke={LN} strokeWidth={4} />
          <circle cx={232} cy={-290} r={7} fill={LN} />
          {[0, 1].map((k) => <path key={k} d={`M${198 + k * 18},-332 Q${190 + k * 22 - ears * 10},${-332 + ear} ${205 + k * 14},${-336 + ear * 1.6 + Math.sin(f / 13 + k) * 4}`} stroke={k ? cd : c} strokeWidth={22} strokeLinecap="round" fill="none" />)}
          <path d="M180,-330 Q130,-300 120,-250" stroke="#4A4250" strokeWidth={16} fill="none" />
          <path d={`M150,-205 q10,30 0,50`} stroke="#6A4A2A" strokeWidth={5} fill="none" />
          <g transform={`translate(150,${-150}) rotate(${Math.sin(f / (walk ? 4 : 14)) * (walk ? 22 : 6)} 0 -6)`}><path d="M-14,0 Q-14,-26 0,-26 Q14,-26 14,0 Z" fill="#C9A441" stroke={LN} strokeWidth={4} /><circle cx={0} cy={4} r={5} fill={LN} /></g>
        </g>
        {load && <g><path d="M-120,-300 Q-130,-380 -40,-390 L60,-390 Q140,-380 120,-300 Q0,-270 -120,-300 Z" fill="#B88E5A" stroke={LN} strokeWidth={5} />
          <path d="M-90,-372 L90,-372" stroke="#6A4A2A" strokeWidth={4} strokeDasharray="10 10" />
          {needle && <g><path d="M20,-378 L96,-366" stroke="#C9CED8" strokeWidth={5} strokeLinecap="round" /><circle cx={98} cy={-366} r={10 + Math.sin(f / 5) * 3} fill="#FFFFFF" opacity={0.5} /></g>}
          <path d="M-60,-296 L-70,-180 M60,-296 L70,-180" stroke="#5A3A22" strokeWidth={6} /></g>}
      </g>
      {lg(0, -110)}{lg(2, 100)}
    </g>
  );
};

// ---------- props ----------
/** the long iron sack needle; glint 0..1 */
export const Needle: React.FC<{ x: number; y: number; s?: number; rot?: number; glint?: number; f?: number }> = ({ x, y, s = 1, rot = 0, glint = 0.6, f = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-160,-6 L150,-2 L176,0 L150,2 L-160,6 Q-178,0 -160,-6 Z" fill="#B9C0CC" stroke={LN} strokeWidth={4} />
    <ellipse cx={-140} cy={0} rx={12} ry={3} fill="#2a1420" />
    <path d="M-150,-3 L150,-1" stroke="#FFFFFF" strokeWidth={2} opacity={0.8} />
    {glint > 0 && <g opacity={glint * (0.6 + Math.sin(f / 4) * 0.4)}><path d="M120,-40 L130,0 L120,40 L110,0 Z M80,0 L130,-8 L180,0 L130,8 Z" fill="#FFFFFF" /><Glow x={130} y={0} r={70} color="#E6F0FF" o={0.6} /></g>}
  </g>
);
/** the Kuwait mud wall with towers and the arched Jahra Gate; open 0..1 swings the doors */
export const KWall: React.FC<{ y: number; f: number; open?: number; color?: string; lit?: number; gx?: number }> = ({ y, f, open = 0, color = '#C9A27A', lit = 0, gx = 0 }) => (
  <g>
    <rect x={-3200} y={y - 380} width={6400} height={380} fill={color} stroke={LN} strokeWidth={5} />
    <rect x={-3200} y={y - 380} width={6400} height={40} fill={dk(color, 0.15)} />
    {Array.from({ length: 64 }, (_, i) => <path key={i} d={`M${-3200 + i * 100},${y - 380} l10,-34 l60,0 l10,34 Z`} fill={color} stroke={LN} strokeWidth={3} />)}
    {[-2200, -1100, 1100, 2200].map((tx) => <g key={tx}><path d={`M${tx - 120},${y} L${tx - 100},${y - 520} L${tx + 100},${y - 520} L${tx + 120},${y} Z`} fill={dk(color, 0.08)} stroke={LN} strokeWidth={5} /><rect x={tx - 14} y={y - 420} width={28} height={60} rx={12} fill="#3A2416" /></g>)}
    <g transform={`translate(${gx},0)`}>
      <path d={`M-260,${y} L-260,${y - 560} L260,${y - 560} L260,${y} Z`} fill={lt(color, 0.08)} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-250 + i * 90},${y - 560} l10,-40 l50,0 l10,40 Z`} fill={lt(color, 0.08)} stroke={LN} strokeWidth={3} />)}
      <path d={`M-150,${y} L-150,${y - 300} Q0,${y - 430} 150,${y - 300} L150,${y} Z`} fill={open > 0 ? (lit ? '#F2C49A' : '#2A1C24') : '#1A1218'} />
      {open > 0 && <Glow x={0} y={y - 200} r={260} color="#FFD9A0" o={0.35 * open} />}
      {[-1, 1].map((sd) => { const w = 150 * (1 - open * 0.85), x0 = sd < 0 ? -150 : 150 - w; return <g key={sd}><rect x={x0} y={y - 300} width={w} height={300} fill="#7A4A2E" stroke={LN} strokeWidth={5} />{[0, 1, 2].map((k) => <circle key={k} cx={x0 + w / 2} cy={y - 240 + k * 90} r={8} fill="#3A2416" />)}</g>; })}
    </g>
  </g>
);
/** a well: stone ring, wooden frame, rope and bucket */
export const Well: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-170,0 L-160,-150 Q0,-180 160,-150 L170,0 Z" fill="#B8A08A" stroke={LN} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-150 + i * 60},-150 l0,150`} stroke="#8A7462" strokeWidth={4} />)}
    <ellipse cx={0} cy={-150} rx={160} ry={30} fill="#2A2030" stroke={LN} strokeWidth={5} />
    <path d="M-140,-150 L-120,-420 M140,-150 L120,-420 M-150,-420 L150,-420" stroke="#6A4A2E" strokeWidth={18} strokeLinecap="round" />
    <path d={`M0,-420 L${Math.sin(f / 30) * 6},-260`} stroke="#C9B48A" strokeWidth={5} />
    <path d={`M${-30 + Math.sin(f / 30) * 6},-260 L${30 + Math.sin(f / 30) * 6},-260 L${22 + Math.sin(f / 30) * 6},-210 L${-22 + Math.sin(f / 30) * 6},-210 Z`} fill="#7A5A3A" stroke={LN} strokeWidth={4} />
  </g>
);
/** a mud-and-palm house of the oasis with a lit doorway */
export const MudHouse: React.FC<{ x: number; y: number; s?: number; lit?: number; color?: string; seed?: number; door?: boolean }> = ({ x, y, s = 1, lit = 0, color = '#C9A27A', seed = 1, door = true }) => {
  const w = 380 + rnd(seed) * 120, h = 240 + rnd(seed + 2) * 60;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={color} stroke={LN} strokeWidth={5} />
    <rect x={w / 2 - 50} y={-h} width={50} height={h} fill={dk(color, 0.12)} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-w / 2 + 20 + i * (w - 40) / 6} y={-h + 14} width={16} height={22} rx={6} fill="#6A4A32" />)}
    {door && <><rect x={-50} y={-160} width={100} height={160} fill={lit ? '#F2B66A' : '#3A2416'} stroke={LN} strokeWidth={4} />{lit > 0 && <Glow x={0} y={-80} r={200} color="#FFB04A" o={0.35 * lit} />}</>}
    <rect x={-w / 2 + 50} y={-h + 80} width={44} height={50} fill={lit ? '#E9A24A' : '#3A2A22'} stroke={LN} strokeWidth={3} />
  </g>;
};
/** three lonely palms; s their size */
export const ThreePalms: React.FC<{ x: number; y: number; s?: number; dark?: string; wind?: number }> = ({ x, y, s = 1.6, dark, wind = 0.2 }) => (
  <g>{[[-260, 0, 1], [40, 30, 1.12], [300, 10, 0.94]].map(([dx, dy, k], i) => <Palm key={i} x={x + dx * s / 1.6} y={y + dy * 0.2} s={s * k} seed={i + 4} wind={wind} dark={dark} />)}</g>
);
/** the salt flat (sabkha): pale crust with crack lines */
export const SaltFlat: React.FC<{ y: number; k?: 'night' | 'dawn' | 'day' | 'dusk'; f: number }> = ({ y, k = 'night', f }) => (
  <g>
    <rect x={-3200} y={y} width={6400} height={1800} fill={SALT[k]} />
    <rect x={-3200} y={y} width={6400} height={10} fill={k === 'night' ? SALT.nightLip : '#FFF4E0'} />
    {Array.from({ length: 70 }, (_, i) => { const cx = (rnd(i) - 0.5) * 5600, cy = y + 40 + rnd(i + 3) * 700; return <path key={i} d={`M${cx},${cy} l${40 + rnd(i + 1) * 90},${10 - rnd(i + 2) * 20} l${30 + rnd(i + 4) * 60},${20 - rnd(i + 5) * 40}`} stroke={k === 'night' ? '#7A7698' : '#B89A7A'} strokeWidth={3} fill="none" opacity={0.6} />; })}
    {k === 'night' && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(rnd(i + 40) - 0.5) * 5000} cy={y + 30 + rnd(i + 41) * 500} r={3} fill="#FFFFFF" opacity={0.3 + Math.sin(f / 9 + i) * 0.3} />)}
  </g>
);
/** the road: a pale worn track across the flat */
export const Track: React.FC<{ y: number; k?: string }> = ({ y, k = 'night' }) => (
  <path d={`M-3200,${y + 60} Q0,${y + 40} 3200,${y + 70} L3200,${y + 240} Q0,${y + 210} -3200,${y + 250} Z`} fill={k === 'night' ? '#B4B0CE' : '#E9D4AE'} opacity={0.55} />
);
/** a wolf on a far dune, head up howling at h 0..1 */
export const Wolf: React.FC<{ x: number; y: number; s?: number; howl?: number }> = ({ x, y, s = 1, howl = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill="#1A1424">
    <ellipse cx={0} cy={-80} rx={90} ry={34} /><path d="M-80,-70 l-10,70 M-50,-70 l0,70 M50,-70 l0,70 M80,-70 l10,70" stroke="#1A1424" strokeWidth={14} />
    <path d="M-90,-90 q-50,0 -70,40" stroke="#1A1424" strokeWidth={16} fill="none" />
    <g transform={`rotate(${-howl * 40} 80 -100)`}><path d="M70,-110 L140,-130 L170,-118 L140,-100 L90,-80 Z" /><path d="M95,-120 l6,-30 l12,26 Z" /></g>
  </g>
);
/** marsh reeds in rows over dark water */
export const Reeds: React.FC<{ y: number; f: number; n?: number; seed?: number; color?: string }> = ({ y, f, n = 40, seed = 3, color = '#2E4A3A' }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = (rnd(i + seed) - 0.5) * 5000, h = 300 + rnd(i * 2 + seed) * 300, sw = Math.sin(f / 25 + i) * 20; return <g key={i}><path d={`M${x},${y} Q${x + sw * 0.5},${y - h * 0.5} ${x + sw},${y - h}`} stroke={color} strokeWidth={10} fill="none" /><ellipse cx={x + sw} cy={y - h - 20} rx={12} ry={40} fill="#6A4A2A" /></g>; })}</g>
);
/** a reed canoe (mashoof) */
export const Canoe: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 14) * 6}) scale(${s})`}><path d="M-300,-40 Q0,30 300,-40 L270,0 Q0,40 -270,0 Z" fill="#4A3020" stroke={LN} strokeWidth={5} /><path d="M120,-40 L230,-260" stroke="#6A4A2A" strokeWidth={10} /></g>
);
/** a buried chest, half in the mud, glinting */
export const Chest: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-160,0 L-160,-120 Q0,-190 160,-120 L160,0 Z" fill="#6A4A2A" stroke={LN} strokeWidth={5} />
    <path d="M-160,-120 Q0,-190 160,-120" stroke="#C9A441" strokeWidth={14} fill="none" /><rect x={-20} y={-110} width={40} height={50} fill="#C9A441" stroke={LN} strokeWidth={3} />
    {[-90, 60].map((cx, i) => <circle key={i} cx={cx} cy={-150} r={8 + Math.sin(f / 6 + i) * 4} fill="#FFE6A0" opacity={0.8} />)}
    <Glow x={0} y={-140} r={260} color="#FFD06A" o={0.25 + Math.sin(f / 10) * 0.08} />
  </g>
);
/** the prank costume on the sand: palm fronds, a basket, a black robe */
export const Costume: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-300,0 Q-100,-40 200,-10 Q260,10 200,30 Q-100,50 -300,20 Z" fill="#141018" stroke={LN} strokeWidth={4} />
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 220},-10) rotate(${d * 20})`}><path d="M0,0 L0,-260" stroke="#6A5A2A" strokeWidth={8} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0,${-30 - i * 25} l${-50 + i * 2},-30 M0,${-30 - i * 25} l${50 - i * 2},-30`} stroke="#4A7A3A" strokeWidth={8} />)}</g>)}
    <g transform="translate(-60,-40)"><path d="M-80,0 L-60,-110 L60,-110 L80,0 Z" fill="#C9A46A" stroke={LN} strokeWidth={4} />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M-70,${-20 - i * 20} L70,${-20 - i * 20}`} stroke="#8A6A3A" strokeWidth={4} />)}</g>
  </g>
);
/** a street lamp of today's highway */
export const HLamp: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M0,0 L0,-900 Q0,-960 80,-960 L160,-960" stroke="#5A5A6A" strokeWidth={18} fill="none" /><rect x={130} y={-975} width={80} height={24} rx={8} fill="#FFE6A0" opacity={on} />{on > 0 && <Glow x={170} y={-900} r={320} color="#FFD98A" o={0.3 * on} />}</g>
);
/** a modern car seen from the side, headlights on */
export const Car: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1 }> = ({ x, y, s = 1, f, dir = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
    <path d="M-330,-40 L-320,-130 L-180,-150 L-100,-230 L150,-230 L240,-140 L330,-120 L340,-40 Z" fill="#2E3A5A" stroke={LN} strokeWidth={5} />
    <path d="M-80,-215 L140,-215 L210,-145 L-150,-145 Z" fill="#8AA0C8" stroke={LN} strokeWidth={4} opacity={0.8} />
    {[-200, 210].map((cx) => <g key={cx}><circle cx={cx} cy={-30} r={60} fill="#1A1A22" stroke={LN} strokeWidth={5} /><circle cx={cx} cy={-30} r={24} fill="#8A8A9A" transform={`rotate(${f * 12} ${cx} -30)`} /></g>)}
    <path d="M330,-110 L1300,-170 L1300,40 L330,-60 Z" fill="#FFF0C0" opacity={0.18} />
    <ellipse cx={330} cy={-90} rx={18} ry={14} fill="#FFF6D0" />
  </g>
);
