// Ghoul Alley (old Doha): this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// Coral-stone walls with mangrove-pole rafter ends and stepped parapets, studded wooden doors that close, the tall long-armed
// shadow on the wall, the voice ripple that calls a name, the burlap sack, the little sandal, drag marks, the majlis coffee pot,
// a roof parapet, an old market's shop fronts with lights, and today's towers. Lanterns, pot and map come from dukit / darakit.
import React from 'react';
import { clamp, frac, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN } from './gulfkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);

// ---------- cast ----------
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
export const GC: Record<string, Look> = {
  saad: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, eye: '#3A2414', seed: 5 },
  fahad: { skin: '#D49A70', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E9E2D2', trim: '#D9CFB8', bottom: '#E9E2D2', hat: 'none', child: true, eye: '#3A2414', seed: 7 },
  granny: { skin: '#A8704C', hair: 'long', hairColor: '#C8C4BC', outfit: 'dress', top: '#2A2430', bottom: '#1E1A26', hat: 'scarf', hatColor: '#15121C', eye: '#3A2414', seed: 18 },
  mother: { skin: '#B87D55', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#3A2A4A', bottom: '#241A30', hat: 'scarf', hatColor: '#1A1424', eye: '#3A2414', seed: 19 },
  khalid: { skin: '#9A6446', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#8A6A44', trim: '#5A4028', bottom: '#E9E2D2', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, eye: '#3A2414', seed: 14 },
  stranger: { skin: '#8E5B40', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#1A141C', trim: '#2A2230', bottom: '#241E28', hat: 'ghutra', hatColor: '#2E2630', beard: true, mustache: true, eye: '#2A1A10', seed: 31 },
  eldest: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E2D6BC', trim: '#CFC2A6', bottom: '#E2D6BC', hat: 'none', child: true, eye: '#3A2414', seed: 23 },
  oldsaad: { skin: '#B87D55', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, glasses: true, seed: 26 },
  grandson: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#3A6AB0', trim: '#2A4A80', bottom: '#2A3040', hat: 'none', child: true, seed: 34 },
  traveller: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#C9B48A', trim: '#A8946A', bottom: '#E9E2D2', hat: 'ghutra', hatColor: '#E9E2D2', beard: true, mustache: true, seed: 41 },
};
/** neighbourhood men (elders, watchmen) in ghutra */
export const man = (i: number): Look => ({ skin: SKIN[i % SKIN.length], hair: 'short', hairColor: i % 2 ? '#D8D4CC' : '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#E2D6BC', '#E9E2D2'][i % 3], trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: ['#F4F0E6', '#EDEAE2', '#E9E2D2'][i % 3], beard: rnd(i * 3.1) > 0.35, mustache: true, seed: 60 + i });
/** children of the neighbourhood */
export const kid = (i: number): Look => (i % 2
  ? { skin: SKIN[i % SKIN.length], hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: ['#2E8A7A', '#C9603A', '#6A4AA0'][i % 3], bottom: '#D9A441', hat: 'scarf', hatColor: '#1E3A3A', child: true, seed: 90 + i }
  : { skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#E9E2D2', '#E2D6BC'][i % 3], trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 90 + i });

export const STONE = { day: '#E2C9A0', dusk: '#C99A7A', night: '#6A5E7E', nightLit: '#8A7462' };

// ---------- the lane ----------
/** a studded wooden door; open 0..1 swings it (shows dark/lit inside), broken hangs it crooked */
export const Door: React.FC<{ x: number; y: number; s?: number; open?: number; broken?: boolean; inside?: string; color?: string }> = ({ x, y, s = 1, open = 0, broken, inside = '#140E18', color = '#7A4A2E' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-95,0 L-95,-250 Q0,-330 95,-250 L95,0 Z" fill={dk('#C9A07A', 0.2)} stroke={LN} strokeWidth={5} />
    <path d="M-75,0 L-75,-240 Q0,-300 75,-240 L75,0 Z" fill={inside} />
    <g transform={broken ? 'translate(-75,0) rotate(-14) translate(75,0)' : `translate(-75,0) scale(${1 - open * 0.8},1) translate(75,0)`}>
      <path d="M-75,0 L-75,-240 Q0,-300 75,-240 L75,0 Z" fill={color} stroke={LN} strokeWidth={5} />
      <path d="M0,-284 L0,0" stroke={dk(color, 0.4)} strokeWidth={5} />
      {[-200, -130, -60].map((yy) => [-50, -20, 20, 50].map((xx) => <circle key={yy + '_' + xx} cx={xx} cy={yy} r={6} fill="#D9A441" stroke={LN} strokeWidth={2} />))}
      <rect x={-66} y={-150} width={132} height={12} fill={dk(color, 0.3)} />
      <circle cx={20} cy={-120} r={10} fill="#3A2A22" stroke="#D9A441" strokeWidth={3} />
      {broken && <path d="M-40,-60 L10,-110 L-10,-150" stroke={LN} strokeWidth={5} fill="none" />}
    </g>
  </g>
);

/** a coral-stone house front from x0 to x1: stone texture, a stepped parapet, rafter-pole ends, doors (shut 0..1 closes each), small vents */
export const CoralWall: React.FC<{ x0: number; x1: number; y: number; h?: number; color?: string; seed?: number; doors?: number[]; shut?: number; lit?: number; vents?: boolean; rafters?: boolean }> = ({ x0, x1, y, h = 620, color = STONE.day, seed = 1, doors = [], shut = 1, lit = 0, vents = true, rafters = true }) => {
  const w = x1 - x0;
  return (
    <g>
      <rect x={x0} y={y - h} width={w} height={h + 40} fill={color} stroke={LN} strokeWidth={5} />
      {Array.from({ length: Math.floor(w * h / 26000) }, (_, i) => { const sx = x0 + rnd(seed * 13 + i) * w, sy = y - rnd(seed * 7 + i * 3) * (h - 40) - 20; return <rect key={i} x={sx} y={sy} width={40 + rnd(i + seed) * 50} height={18 + rnd(i * 2 + seed) * 16} rx={9} fill={dk(color, 0.12 + rnd(i) * 0.08)} opacity={0.55} />; })}
      <rect x={x0} y={y - 90} width={w} height={90} fill={dk(color, 0.14)} opacity={0.5} />
      <path d={`M${x0},${y - h} L${x1},${y - h}`} stroke={lt(color, 0.45)} strokeWidth={7} />
      {Array.from({ length: Math.floor(w / 70) }, (_, i) => <path key={'p' + i} d={`M${x0 + 10 + i * 70},${y - h} l0,-34 l18,-14 l18,14 l0,34 Z`} fill={color} stroke={LN} strokeWidth={3} />)}
      {rafters && Array.from({ length: Math.floor(w / 110) }, (_, i) => <g key={'r' + i}><rect x={x0 + 40 + i * 110} y={y - h + 70} width={16} height={46} rx={7} fill="#6A4A32" stroke={LN} strokeWidth={3} /></g>)}
      {vents && Array.from({ length: Math.floor(w / 260) }, (_, i) => <path key={'v' + i} d={`M${x0 + 130 + i * 260},${y - h + 230} l22,-40 l22,40 Z`} fill={mix('#2A1E2A', '#FFD98A', lit * (rnd(i + seed) > 0.4 ? 1 : 0))} stroke={LN} strokeWidth={3} />)}
      {doors.map((dx, i) => <Door key={'d' + i} x={dx} y={y} open={1 - clamp(shut * 1.4 - i * 0.12)} inside={lit ? '#3A2A1A' : '#140E18'} />)}
    </g>
  );
};

/** the dark slabs of near walls at both edges (makes the lane feel narrow) */
export const NearWalls: React.FC<{ w?: number; color?: string; gap?: number }> = ({ w = 900, color = '#2A2236', gap = 1300 }) => (
  <g>{[-1, 1].map((s) => <g key={s}><path d={`M${s * gap},-2400 L${s * (gap + w)},-2400 L${s * (gap + w)},1400 L${s * gap},1400 Z`} fill={color} stroke={LN} strokeWidth={6} />
    <path d={`M${s * gap},-2400 L${s * gap},1400`} stroke={lt(color, 0.25)} strokeWidth={10} />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={s > 0 ? gap + 60 : -gap - 160} y={-1600 + i * 320} width={100} height={30} rx={14} fill={dk(color, 0.3)} />)}</g>)}</g>
);

/** the tall shadow with long arms, on a wall; grow 0..1 raises it, reach makes the arms creep forward, o its darkness */
export const Shadow: React.FC<{ x: number; y: number; s?: number; f: number; grow?: number; reach?: number; o?: number; man?: boolean }> = ({ x, y, s = 1, f, grow = 1, reach = 0, o = 0.75, man }) => {
  const sw = Math.sin(f / 24) * 10, ar = (man ? 0.5 : 1) * (1 + reach * 0.5);
  const hh = (man ? 720 : 1050) * (0.25 + grow * 0.75);
  return (
    <g transform={`translate(${x},${y}) scale(${s},${s})`} opacity={o * clamp(grow * 2)}>
      <path d={`M-90,0 C-110,${-hh * 0.4} -120,${-hh * 0.75} -70,${-hh * 0.86} C-60,${-hh} 60,${-hh} 70,${-hh * 0.86} C120,${-hh * 0.75} 110,${-hh * 0.4} 90,0 Z`} fill="#140A1C" />
      <ellipse cx={0} cy={-hh * 0.93} rx={70} ry={86} fill="#140A1C" />
      {[-1, 1].map((d) => <path key={d} d={`M${d * 70},${-hh * 0.78} C${d * (200 + sw)},${-hh * 0.7} ${d * (300 * ar)},${-hh * 0.45 + sw * d} ${d * (360 * ar + sw)},${-hh * 0.25} l${d * 40},${30} l${-d * 10},${-40} l${d * 30},${-10} l${-d * 40},-20`} stroke="#140A1C" strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
      {!man && [-28, 28].map((ex) => <circle key={ex} cx={ex} cy={-hh * 0.94} r={9} fill="#FF7A4A" opacity={0.5 + Math.sin(f / 9) * 0.3} />)}
    </g>
  );
};

/** a voice calling: arcs spreading from (x, y); t 0..1 drives it, text is shown faint on the ring */
export const Ripple: React.FC<{ x: number; y: number; f: number; o?: number; text?: string; color?: string; s?: number }> = ({ x, y, f, o = 1, text, color = '#BFD0FF', s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {[0, 1, 2].map((i) => { const r = frac(f / 45 + i / 3); return <path key={i} d={`M${-200 - r * 500},${-r * 120} Q0,${-260 - r * 520} ${200 + r * 500},${-r * 120}`} stroke={color} strokeWidth={14 * (1 - r)} fill="none" opacity={(1 - r) * 0.9} strokeLinecap="round" />; })}
    <Glow x={0} y={-60} r={260} color={color} o={0.25 + Math.sin(f / 10) * 0.08} />
    {text && <text x={0} y={-80 + Math.sin(f / 14) * 8} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={92} fill={color} opacity={0.75 + Math.sin(f / 12) * 0.2} letterSpacing={14} stroke="#140A1C" strokeWidth={6} paintOrder="stroke">{text}</text>}
  </g>
);

/** a burlap sack tied at the neck; move wriggles it, open 0..1 opens the neck */
export const Sack: React.FC<{ x: number; y: number; s?: number; f: number; move?: number; open?: number }> = ({ x, y, s = 1, f, move = 1, open = 0 }) => {
  const wg = Math.sin(f / 5) * 10 * move * (Math.sin(f / 23) > -0.2 ? 1 : 0.2);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M-150,0 C-190,-80 -150,-220 ${-60 + wg},-260 L${60 + wg},-260 C150,-220 ${190 + wg * 0.5},-80 150,0 Z`} fill="#B08A5A" stroke={LN} strokeWidth={6} />
      <path d={`M60,-250 C120,-200 ${150 + wg * 0.5},-90 120,0 L150,0 C${190 + wg * 0.5},-80 150,-220 60,-260 Z`} fill="#8A6A42" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-120 + i * 34},-20 l10,-200`} stroke="#9A7A4A" strokeWidth={3} opacity={0.6} />)}
      {open < 0.5 ? <g><path d={`M${-50 + wg},-262 Q${wg},-290 ${50 + wg},-262`} stroke="#6A4A2A" strokeWidth={16} fill="none" strokeLinecap="round" /><path d={`M${wg},-280 q-40,-60 -10,-90 M${wg},-280 q40,-50 20,-90`} stroke="#B08A5A" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
        : <path d={`M-110,-250 Q0,${-330 - open * 60} 110,-250`} stroke="#8A6A42" strokeWidth={18} fill="#2A1E14" />}
    </g>
  );
};

/** one small sandal (na'al) */
export const Sandal: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-90,0 C-110,-30 -60,-50 0,-46 C70,-44 110,-30 96,-6 C86,10 -70,14 -90,0 Z" fill="#7A4A2E" stroke={LN} strokeWidth={5} />
    <path d="M-30,-44 Q0,-90 40,-44" stroke="#C46A3A" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M-80,-6 C-40,-2 40,-2 88,-12" stroke="#A86A42" strokeWidth={5} fill="none" />
  </g>
);

/** drag marks in the sand; t 0..1 draws them along from x0 */
export const Drag: React.FC<{ x0: number; y: number; len?: number; t?: number; color?: string }> = ({ x0, y, len = 1200, t = 1, color = '#3A3050' }) => (
  <g>{[-14, 14].map((o, i) => <path key={i} d={`M${x0},${y + o} q${len * 0.25},${-10 + i * 8} ${len * 0.5},0 t${len * 0.5},0`} stroke={color} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={`${len * 1.1 * t} 9999`} opacity={0.7} />)}</g>
);

/** the coffee pot (dallah) */
export const Dallah: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-70,0 Q-90,-70 -50,-110 L-30,-150 Q0,-170 30,-150 L50,-110 Q90,-70 70,0 Z" fill="#D9A441" stroke={LN} strokeWidth={5} />
    <path d="M40,-100 Q90,-120 140,-200 L150,-190 Q110,-110 60,-70" fill="#D9A441" stroke={LN} strokeWidth={5} />
    <path d="M-30,-150 Q0,-200 30,-150" fill="#C98A2A" stroke={LN} strokeWidth={4} /><circle cx={0} cy={-196} r={10} fill="#C98A2A" stroke={LN} strokeWidth={3} />
    <path d="M30,-100 Q70,-60 50,0 L70,0 Q90,-70 50,-110 Z" fill="#B07A2A" />
  </g>
);

/** a flat roof's parapet seen from the roof (front edge with stepped crenels) */
export const Parapet: React.FC<{ y: number; color?: string; x0?: number; x1?: number }> = ({ y, color = STONE.night, x0 = -2400, x1 = 2400 }) => (
  <g>
    <rect x={x0} y={y} width={x1 - x0} height={1400} fill={dk(color, 0.12)} stroke={LN} strokeWidth={5} />
    <rect x={x0} y={y - 120} width={x1 - x0} height={140} fill={color} stroke={LN} strokeWidth={5} />
    {Array.from({ length: Math.floor((x1 - x0) / 90) }, (_, i) => <path key={i} d={`M${x0 + 14 + i * 90},${y - 120} l0,-40 l24,-18 l24,18 l0,40 Z`} fill={color} stroke={LN} strokeWidth={3} />)}
    <path d={`M${x0},${y - 120} L${x1},${y - 120}`} stroke={lt(color, 0.35)} strokeWidth={6} />
  </g>
);

/** an old market's shop fronts with awnings and strings of lights (today) */
export const Shops: React.FC<{ y: number; f: number; gap?: number; seed?: number }> = ({ y, f, gap = 0, seed = 3 }) => (
  <g>{Array.from({ length: 8 }, (_, i) => {
    const x = -2400 + i * 600 + (i >= 4 ? gap : 0), c = ['#D9B47A', '#C9A07A', '#E2C9A0'][i % 3];
    return <g key={i}>
      <rect x={x} y={y - 620} width={600} height={660} fill={c} stroke={LN} strokeWidth={5} />
      <rect x={x + 60} y={y - 380} width={480} height={380} fill={mix('#3A2A1A', '#FFD98A', 0.75)} stroke={LN} strokeWidth={4} />
      {Array.from({ length: 5 }, (_, k) => <rect key={k} x={x + 90 + k * 90} y={y - 300 + (k % 2) * 30} width={60} height={70} rx={8} fill={['#B5473C', '#2E6B55', '#D9A441', '#6A4AA0', '#3A6AB0'][(k + i) % 5]} stroke={LN} strokeWidth={3} />)}
      <path d={`M${x + 30},${y - 400} L${x + 570},${y - 400} L${x + 600},${y - 470} L${x},${y - 470} Z`} fill={['#B5473C', '#2E6B55', '#C9603A'][(i + seed) % 3]} stroke={LN} strokeWidth={4} />
      {Array.from({ length: 6 }, (_, k) => <circle key={'b' + k} cx={x + 50 + k * 100} cy={y - 500 + Math.sin(k) * 10} r={12} fill="#FFE6A0" opacity={0.7 + Math.sin(f / 7 + k + i) * 0.25} />)}
      <Glow x={x + 300} y={y - 200} r={420} color="#FFC86A" o={0.25} />
    </g>;
  })}</g>
);

/** a small dark rowing boat with one or two hunched rowers in black */
export const DarkBoat: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 12) * 8}) rotate(${Math.sin(f / 15) * 3}) scale(${s})`}>
    <path d="M-260,-60 L260,-60 Q220,30 0,40 Q-220,30 -260,-60 Z" fill="#2A2028" stroke={LN} strokeWidth={6} />
    {[-80, 80].map((bx, i) => <g key={i}><ellipse cx={bx} cy={-120} rx={50} ry={70} fill="#140E18" /><circle cx={bx} cy={-200} r={34} fill="#140E18" /><path d={`M${bx},-110 L${bx + 160 * Math.cos(f / 8 + i)},${10}`} stroke="#4A3A30" strokeWidth={10} /></g>)}
  </g>
);
