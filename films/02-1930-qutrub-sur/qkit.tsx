// Al-Qutrub (Sur, Oman, 1951): this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// Kept from the Umm al-Subyan kit: the mud room, the arched door, mud houses, the storybook paper, the oil jar, the bed.
// New: the sand-hill graveyard (plain stones, sand mounds with finger-scrape lines, no writing), the hunched night shape (only a dark outline),
// a hurricane lantern, bare footprints, small close-set tracks, a shovel, Jum'a's small boat filling with sand, a dhow hull on its frame,
// a dry twig, the restless little creature of the dictionaries, an old book, a cup and bread, a basin and bandages.
import React from 'react';
import { clamp, lerp, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN } from './gulfkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);

// ---------- cast ----------
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
export const UM: Record<string, Look> = {
  saleh: { skin: '#A8704C', hair: 'short', hairColor: '#E8E3DA', outfit: 'coat', top: '#E2D6BC', trim: '#C9B894', bottom: '#E2D6BC', hat: 'massar', hatColor: '#7A4A2A', beard: true, mustache: true, eye: '#2A1410', seed: 51 },
  khalfan: { skin: '#C08058', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, eye: '#3A2414', seed: 52 },
  juma: { skin: '#B8A07A', hair: 'short', hairColor: '#2A2220', outfit: 'coat', top: '#7A7068', trim: '#5A524A', bottom: '#6A625A', hat: 'none', beard: true, mustache: true, eye: '#1A1410', seed: 53 },
  juma0: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#2E6B8A', mustache: true, goatee: true, eye: '#3A2414', seed: 54 },
  juma1: { skin: '#B09070', hair: 'short', hairColor: '#2A2220', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#2E6B8A', beard: true, mustache: true, eye: '#3A2414', seed: 55 },
  mariam: { skin: '#C08058', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#C2506B', bottom: '#5A2238', hat: 'scarf', hatColor: '#E9A93A', eye: '#3A2414', seed: 56 },
  rashid: { skin: '#8E5B40', hair: 'short', hairColor: '#F2EEE6', outfit: 'coat', top: '#F4F0E6', trim: '#B8862E', bottom: '#F4F0E6', hat: 'massar', hatColor: '#F2EEE6', beard: true, mustache: true, glasses: true, eye: '#2A1410', seed: 57 },
  sister: { skin: '#B87D55', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#2E5E7E', bottom: '#1E3A4A', hat: 'scarf', hatColor: '#1A1420', eye: '#3A2414', seed: 58 },
  oldkhalfan: { skin: '#B87D55', hair: 'short', hairColor: '#EDE8E0', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#2F6B55', beard: true, mustache: true, eye: '#3A2414', seed: 59 },
  grandkid: { skin: '#C98A62', hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: '#2E8A7A', bottom: '#E9A93A', hat: 'none', child: true, seed: 60 },
  student: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E8DCC0', trim: '#C9B894', bottom: '#E8DCC0', hat: 'massar', hatColor: '#6A4AA0', mustache: true, eye: '#3A2414', seed: 61 },
  teacher: { skin: '#D49A70', hair: 'short', hairColor: '#3A2A22', outfit: 'coat', top: '#F2EEE0', trim: '#B8862E', bottom: '#F2EEE0', hat: 'massar', hatColor: '#F2EEE0', beard: true, mustache: true, eye: '#3A2414', seed: 62 },
  granny: { skin: '#A8704C', hair: 'long', hairColor: '#E8E3DA', outfit: 'dress', top: '#6A4AA0', bottom: '#3A2A5A', hat: 'scarf', hatColor: '#E9E2D2', eye: '#2A1410', seed: 41 },
  kid1: { skin: '#C08058', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 63 },
  kid2: { skin: '#B87D55', hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: '#C9603A', bottom: '#2E6B55', hat: 'none', child: true, seed: 64 },
};
export const woman = (i: number): Look => ({ skin: SKIN[i % 5], hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: ['#C9603A', '#2E8A7A', '#6A4AA0', '#B5473C', '#2E5E7E', '#9A6B1F'][i % 6], bottom: ['#8F3355', '#1E4A3E', '#3A2A5A', '#5A2238', '#1E3A4A', '#5A3A1E'][i % 6], hat: 'scarf', hatColor: ['#E9A93A', '#1A1420', '#C2506B', '#2E6B55', '#E6DCC6', '#7A2A3A'][i % 6], seed: 200 + i });
export const midwife = (i: number): Look => ({ skin: SKIN[(i + 2) % 5], hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#F4F4F0', bottom: '#DCE4EA', hat: 'scarf', hatColor: ['#2E5E7E', '#F4F4F0', '#2E6B55'][i % 3], seed: 220 + i });
export const villager = (i: number): Look => ({ skin: SKIN[(i + 3) % 5], hair: 'short', hairColor: i % 3 ? '#1A1210' : '#D8D4CC', outfit: 'coat', top: ['#F4F0E6', '#E2D6BC', '#EDE4D0'][i % 3], trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: ['#2E5E7E', '#7C2E6B', '#2F6B55', '#B5473C'][i % 4], beard: i % 2 === 0, mustache: true, seed: 240 + i });
export const lookOf = (c: string | number): Look =>
  typeof c === 'number' ? woman(c) : /^w\d+$/.test(c) ? woman(+c.slice(1)) : /^m\d+$/.test(c) ? midwife(+c.slice(1)) : /^v\d+$/.test(c) ? villager(+c.slice(1)) : UM[c] ?? woman(1);

// ---------- the baby ----------
/** a baby wrapped in white cloth; face shows; cry 0..1 opens the mouth, sleep closes the eyes; rot */
export const Bundle: React.FC<{ x: number; y: number; s?: number; f?: number; cry?: number; sleep?: number; rot?: number; cloth?: string }> = ({ x, y, s = 1, f = 0, cry = 0, sleep = 1, rot = -10, cloth = '#F6F2EA' }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-120,-10 Q-130,-70 -70,-80 L90,-60 Q140,-40 130,20 Q110,70 40,70 L-90,60 Q-130,40 -120,-10 Z" fill={cloth} stroke={LN} strokeWidth={6} />
    <path d="M-60,60 Q-20,10 60,60" stroke={dk(cloth, 0.15)} strokeWidth={5} fill="none" />
    <path d="M40,-40 Q110,-50 120,10" stroke={dk(cloth, 0.12)} strokeWidth={5} fill="none" />
    <circle cx={-62} cy={-22} r={44} fill="#C98A62" stroke={LN} strokeWidth={5} />
    <path d="M-106,-22 Q-110,-74 -62,-74 Q-14,-74 -18,-22 Q-30,-58 -62,-58 Q-94,-58 -106,-22 Z" fill={cloth} stroke={LN} strokeWidth={5} />
    {sleep > 0.5 ? <g stroke={LN} strokeWidth={4} fill="none"><path d="M-82,-24 q8,6 16,0" /><path d="M-56,-24 q8,6 16,0" /></g>
      : <g fill={LN}><circle cx={-74} cy={-24} r={5} /><circle cx={-48} cy={-24} r={5} /></g>}
    <ellipse cx={-61} cy={-2 + cry * 2} rx={6 + cry * 6} ry={3 + cry * 9 + (cry > 0 ? Math.abs(Math.sin(f / 4)) * 3 : 0)} fill={cry > 0.1 ? '#7A2A3A' : '#9A5A4A'} />
    <circle cx={-90} cy={-6} r={8} fill="#E8A080" opacity={0.6} /><circle cx={-32} cy={-6} r={8} fill="#E8A080" opacity={0.6} />
    {cry > 0.2 && <g stroke={LN} strokeWidth={4} fill="none" opacity={cry}>{[0, 1].map((i) => <path key={i} d={`M-150,${-50 + i * 30} q-20,${-10 + Math.sin(f / 3 + i) * 6} -40,0`} />)}</g>}
  </g>
);

/** a hanging cradle (mahd) from a beam by four ropes; swing in degrees; baby shows a sleeping bundle; empty: a folded blanket */
export const Cradle: React.FC<{ x: number; y: number; s?: number; f?: number; swing?: number; baby?: boolean; cry?: number; beads?: boolean; top?: number; dark?: number }> = ({ x, y, s = 1, f = 0, swing = 4, baby, cry = 0, beads = false, top = -520, dark = 0 }) => {
  const a = Math.sin(f / 22) * swing;
  const wood = mix('#9A6A3E', '#1A1430', dark * 0.5);
  return (
    <g transform={`translate(${x},${y + top}) scale(${s})`}>
      <g transform={`rotate(${a})`}>
        {[-150, -60, 60, 150].map((rx, i) => <path key={i} d={`M0,0 L${rx},${-top - 140}`} stroke={mix('#C9A070', '#1A1430', dark * 0.5)} strokeWidth={6} />)}
        <g transform={`translate(0,${-top - 140})`}>
          <path d="M-230,0 L230,0 L200,120 L-200,120 Z" fill={wood} stroke={LN} strokeWidth={7} />
          <path d="M-230,0 L230,0" stroke={lt(wood, 0.3)} strokeWidth={10} />
          {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-180 + i * 60},14 L${-176 + i * 58},110`} stroke={dk(wood, 0.3)} strokeWidth={6} />)}
          {baby ? <Bundle x={20} y={-20} s={0.9} f={f} cry={cry} sleep={cry > 0.1 ? 0 : 1} rot={0} /> : <path d="M-150,-6 Q0,-40 150,-6 L150,8 L-150,8 Z" fill={mix('#C9B890', '#1A1430', dark * 0.5)} stroke={LN} strokeWidth={5} />}
        </g>
        {beads && <g>{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-60 + i * 15} cy={30 + Math.sin(i / 8 * Math.PI) * 30} r={9} fill="#2F7FD0" stroke={LN} strokeWidth={3} />)}<circle cx={0} cy={68} r={20} fill="#2F7FD0" stroke={LN} strokeWidth={4} /><circle cx={0} cy={68} r={9} fill="#F6F2EA" /><circle cx={0} cy={68} r={4} fill="#1A1430" /></g>}
      </g>
      <circle cx={0} cy={0} r={12} fill="#5A3A22" stroke={LN} strokeWidth={4} />
    </g>
  );
};

/** an iron knife with a wooden handle; glint 0..1 */
export const Knife: React.FC<{ x: number; y: number; s?: number; rot?: number; glint?: number; f?: number; rust?: number }> = ({ x, y, s = 1, rot = 0, glint = 0, f = 0, rust = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-20,-22 L260,-14 Q330,-6 360,6 Q300,24 250,22 L-20,22 Z" fill={mix('#B8C0CC', '#8A5A3A', rust)} stroke={LN} strokeWidth={6} />
    <path d="M-10,-12 L250,-6" stroke="#EEF2F8" strokeWidth={6} opacity={0.7} />
    <rect x={-190} y={-28} width={175} height={56} rx={18} fill="#6A3E22" stroke={LN} strokeWidth={6} />
    {[-150, -100, -50].map((cx) => <circle key={cx} cx={cx} cy={0} r={7} fill="#D9B870" stroke={LN} strokeWidth={2} />)}
    {glint > 0 && <g transform={`translate(${lerp(0, 300, (f % 40) / 40)},-6)`} opacity={glint}><path d="M0,-40 L8,-8 L40,0 L8,8 L0,40 L-8,8 L-40,0 L-8,-8 Z" fill="#FFFFFF" /></g>}
  </g>
);

/** a pillow and a low mattress on the floor; knife 0..1 shows the knife handle sticking out from under the pillow */
export const Bed: React.FC<{ x: number; y: number; s?: number; knife?: number; dark?: number; f?: number }> = ({ x, y, s = 1, knife = 1, dark = 0, f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-520} y={-60} width={1040} height={90} rx={24} fill={mix('#B5473C', '#1A1430', dark * 0.5)} stroke={LN} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-480 + i * 130},-40 l70,0`} stroke={mix('#E8B84A', '#1A1430', dark * 0.5)} strokeWidth={8} />)}
    {knife > 0 && <g opacity={knife}><Knife x={-200} y={-90} s={0.6} rot={-4} glint={dark ? 0.6 : 0} f={f} /></g>}
    <path d="M-470,-60 Q-480,-150 -380,-150 L-150,-140 Q-80,-130 -90,-60 Z" fill={mix('#E6DCC6', '#1A1430', dark * 0.5)} stroke={LN} strokeWidth={6} />
    <path d="M-420,-120 Q-300,-100 -160,-118" stroke={mix('#C9B890', '#1A1430', dark * 0.5)} strokeWidth={5} fill="none" />
  </g>
);

/** a clay oil jar; fill 0..1 shows the oil level line */
export const Jar: React.FC<{ x: number; y: number; s?: number; fill?: number }> = ({ x, y, s = 1, fill = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-70,-300 L70,-300 L60,-250 Q170,-180 150,-60 Q130,0 0,0 Q-130,0 -150,-60 Q-170,-180 -60,-250 Z" fill="#B5643A" stroke={LN} strokeWidth={7} />
    <path d="M-130,-150 Q0,-120 130,-150" stroke="#8A4A2A" strokeWidth={8} fill="none" />
    <path d="M90,-210 Q140,-150 130,-80" stroke="#D9885A" strokeWidth={10} fill="none" opacity={0.8} />
    <rect x={-170} y={-40 - fill * 200} width={30} height={fill * 200} rx={10} fill="#E8B84A" opacity={0.0} />
  </g>
);

/** a clay pot on three stones over a fire; steam 0..1, blade: shows a small blade and white thread in the water */
export const PotFire: React.FC<{ x: number; y: number; s?: number; f: number; steam?: number; blade?: boolean; fire?: number }> = ({ x, y, s = 1, f, steam = 1, blade = false, fire = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-130, 0, 130].map((sx, i) => <ellipse key={i} cx={sx} cy={-20} rx={60} ry={40} fill="#7A6A5A" stroke={LN} strokeWidth={5} />)}
    {fire > 0 && <g opacity={fire}>{[0, 1, 2, 3].map((i) => { const h = 120 + Math.sin(f / 3 + i * 1.7) * 30; return <path key={i} d={`M${-90 + i * 60},-40 Q${-110 + i * 60},${-40 - h * 0.6} ${-80 + i * 60},${-40 - h} Q${-50 + i * 60},${-40 - h * 0.5} ${-60 + i * 60},-40 Z`} fill={i % 2 ? '#FFB04A' : '#FF7A2E'} stroke={LN} strokeWidth={3} />; })}<Glow x={0} y={-100} r={420} color="#FFB04A" o={0.35} /></g>}
    <path d="M-210,-170 Q-230,-330 -150,-370 L150,-370 Q230,-330 210,-170 Q190,-90 0,-90 Q-190,-90 -210,-170 Z" fill="#9A5A36" stroke={LN} strokeWidth={8} />
    <ellipse cx={0} cy={-370} rx={160} ry={34} fill="#5A8AA0" stroke={LN} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-100 + i * 50 + Math.sin(f / 4 + i) * 8} cy={-372 + Math.sin(f / 2 + i * 2) * 6} r={8 + (i % 2) * 4} fill="#CFE8F0" opacity={0.8} />)}
    {blade && <g><path d="M-60,-420 L40,-380" stroke="#C9D0DA" strokeWidth={16} strokeLinecap="round" /><path d="M-60,-420 L40,-380" stroke={LN} strokeWidth={3} /><path d="M60,-430 Q100,-470 80,-380" stroke="#FFFFFF" strokeWidth={6} fill="none" /></g>}
    {steam > 0 && [0, 1, 2].map((i) => { const t = ((f / 30 + i / 3) % 1); return <path key={'s' + i} d={`M${-60 + i * 60},${-410 - t * 380} q30,-40 0,-80 q-30,-40 0,-80`} stroke="#F4F4F8" strokeWidth={14} fill="none" strokeLinecap="round" opacity={steam * (1 - t) * 0.8} />; })}
  </g>
);

/** charcoal tally lines on a mud wall; n lines shown (fraction draws the last one) */
export const Tally: React.FC<{ x: number; y: number; s?: number; n: number }> = ({ x, y, s = 1, n }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: Math.ceil(n) }, (_, i) => { const g = Math.floor(i / 5), k = i % 5; const p = clamp(n - i); const five = k === 4;
      const x0 = g * 200 + (five ? -10 : k * 34), y0 = 0, x1 = g * 200 + (five ? 140 : k * 34 + 6), y1 = five ? -150 : -170;
      return <path key={i} d={`M${x0},${y0} L${lerp(x0, x1, p)},${lerp(y0, y1, p)}`} stroke="#1A1416" strokeWidth={14} strokeLinecap="round" opacity={0.85} />; })}
  </g>
);

/** the tall shape at the door: a dark outline, stooping under the lintel, long hair; o 0..1, tilt degrees. Never a face. */
export const Shade: React.FC<{ x: number; y: number; s?: number; o?: number; tilt?: number; f?: number }> = ({ x, y, s = 1, o = 1, tilt = 0, f = 0 }) => o > 0.01 ? (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d={`M-130,0 Q-150,-300 -110,-520 Q-90,-640 -40,-700 L40,-700 Q90,-640 110,-520 Q150,-300 130,0 Z`} fill="#0A0814" />
    <g transform={`rotate(${tilt + Math.sin(f / 40) * 2} 0 -700)`}>
      <ellipse cx={0} cy={-760} rx={62} ry={76} fill="#0A0814" />
      <path d={`M-60,-780 Q-110,-640 -90,-${420 + Math.sin(f / 20) * 10} M60,-780 Q120,-640 96,-${440 + Math.sin(f / 23) * 10}`} stroke="#0A0814" strokeWidth={34} strokeLinecap="round" fill="none" />
    </g>
    <path d="M-110,-520 Q-200,-380 -170,-240 M110,-520 Q200,-380 170,-240" stroke="#0A0814" strokeWidth={40} strokeLinecap="round" fill="none" />
    <path d={`M-130,0 Q-150,-300 -110,-520`} stroke="#6A7AB0" strokeWidth={5} fill="none" opacity={0.45} />
  </g>
) : null;

/** the arched door of a mud room: moonlight beyond, a curtain that sways (sway 0..1, open 0..1 pulled aside), the shape (shade 0..1) */
export const Door: React.FC<{ x: number; y: number; s?: number; f: number; night?: boolean; sway?: number; open?: number; shade?: number; tilt?: number; dawn?: boolean; light?: string }> = ({ x, y, s = 1, f, night, sway = 0.3, open = 0.7, shade = 0, tilt = 0, dawn, light }) => {
  const sky = light ?? (night ? '#2A3466' : dawn ? '#6A8AD0' : '#F6E2B0');
  const sw = Math.sin(f / 12) * 40 * sway;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-260,0 L-260,-560 Q0,-820 260,-560 L260,0 Z" fill={sky} stroke={LN} strokeWidth={10} />
      {night && <g>{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-200 + rnd(i * 3.1) * 400} cy={-600 + rnd(i * 5.7) * 300} r={4} fill="#FFF6DA" opacity={0.5 + 0.4 * Math.sin(f / 9 + i)} />)}<circle cx={140} cy={-560} r={40} fill="#F2EED8" /></g>}
      <path d="M-260,0 L260,0 L260,-120 Q0,-170 -260,-120 Z" fill={night ? '#3A3660' : '#D9B07A'} opacity={0.8} />
      <Shade x={0} y={0} s={0.86} o={shade} tilt={tilt} f={f} />
      <path d={`M-260,-560 Q${-260 + lerp(240, 60, open) + sw},-300 ${-260 + lerp(250, 40, open) + sw * 1.4},0 L-260,0 Z`} fill={night ? '#3A2A5A' : '#B5473C'} stroke={LN} strokeWidth={6} />
      <path d="M-300,-30 L-300,-580 Q0,-870 300,-580 L300,-30" stroke="#7A5A42" strokeWidth={50} fill="none" />
      <path d="M-300,-30 L-300,-580 Q0,-870 300,-580 L300,-30" stroke={LN} strokeWidth={6} fill="none" />
      {night && <Glow x={0} y={-60} r={420} ry={140} color="#8AA0FF" o={0.25} />}
    </g>
  );
};

/** a mud house exterior with a flat roof, a wooden door and small windows; lit 0..1 */
export const MudHouse: React.FC<{ x: number; y: number; s?: number; lit?: number; dark?: number; w?: number; h?: number; ruin?: number; seed?: number }> = ({ x, y, s = 1, lit = 0, dark = 0, w = 620, h = 440, ruin = 0, seed = 1 }) => {
  const c = mix('#C99A68', '#2A2440', dark * 0.65);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M${-w / 2},0 L${-w / 2},${-h} L${-w / 2 + 40},${-h - 30} L${w / 2 - 40},${-h - 30} L${w / 2},${-h} L${w / 2},0 Z`} fill={c} stroke={LN} strokeWidth={7} />
      <rect x={w / 2 - 90} y={-h} width={90} height={h} fill={dk(c, 0.18)} />
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-w / 2 + 50 + i * ((w - 100) / 4) - 10} y={-h - 10} width={20} height={44} fill="#6A4A2A" stroke={LN} strokeWidth={3} />)}
      <path d="M-70,0 L-70,-220 Q0,-280 70,-220 L70,0 Z" fill={ruin ? '#1A1416' : '#6A3E22'} stroke={LN} strokeWidth={6} />
      {[-w / 2 + 110, w / 2 - 150].map((wx, i) => <g key={i}><rect x={wx - 40} y={-h + 110} width={80} height={90} fill={lit > 0.05 ? mix('#3A2A22', '#FFC86A', lit) : '#2A1E1A'} stroke={LN} strokeWidth={5} />{lit > 0.05 && <Glow x={wx} y={-h + 155} r={140} color="#FFC86A" o={0.35 * lit} />}</g>)}
      {ruin > 0 && <path d={`M${w / 2 - 160},${-h - 30} L${w / 2 - 60},${-h + 60} L${w / 2},${-h + 20} L${w / 2},${-h - 30} Z`} fill={mix('#8A6A4A', '#2A2440', dark * 0.5)} />}
      <path d={`M${-w / 2},${-h} L${w / 2},${-h}`} stroke={lt(c, 0.3)} strokeWidth={8} />
    </g>
  );
};

/** a falaj: a narrow stone channel with running water */
export const Falaj: React.FC<{ x0: number; x1: number; y: number; f: number; dark?: number }> = ({ x0, x1, y, f, dark = 0 }) => (
  <g>
    <rect x={x0} y={y - 30} width={x1 - x0} height={60} fill={mix('#A89070', '#2A2440', dark * 0.6)} stroke={LN} strokeWidth={6} />
    <rect x={x0} y={y - 16} width={x1 - x0} height={32} fill={mix('#3FA8C0', '#1A2A50', dark * 0.6)} />
    {Array.from({ length: Math.floor((x1 - x0) / 160) }, (_, i) => <path key={i} d={`M${x0 + ((i * 160 + f * 6) % (x1 - x0))},${y} l50,0`} stroke="#CFF0F6" strokeWidth={5} opacity={0.8} />)}
  </g>
);

/** the white health centre of 1975 */
export const Clinic: React.FC<{ x: number; y: number; s?: number; f: number; hospital?: boolean }> = ({ x, y, s = 1, f, hospital }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-560} y={-420} width={1120} height={420} fill="#F4F2EC" stroke={LN} strokeWidth={8} />
    <rect x={380} y={-420} width={180} height={420} fill="#DCDAD4" />
    {hospital && <rect x={-560} y={-640} width={720} height={220} fill="#F4F2EC" stroke={LN} strokeWidth={8} />}
    {hospital && [-480, -300, -120, 40].map((wx) => <rect key={wx} x={wx} y={-600} width={100} height={110} fill="#5A8AA0" stroke={LN} strokeWidth={5} />)}
    {[-460, -260, 240].map((wx) => <rect key={wx} x={wx} y={-330} width={130} height={130} fill="#5A8AA0" stroke={LN} strokeWidth={5} />)}
    <rect x={-60} y={-280} width={160} height={280} fill="#2E6B8A" stroke={LN} strokeWidth={6} />
    <path d="M-120,-420 L180,-420 L160,-470 L-100,-470 Z" fill="#2E6B55" stroke={LN} strokeWidth={6} />
    <g transform="translate(20,-380)"><rect x={-36} y={-12} width={72} height={24} fill="#C8102E" /><rect x={-12} y={-36} width={24} height={72} fill="#C8102E" /></g>
    <path d={`M520,-420 L520,-760`} stroke="#5A5A5A" strokeWidth={10} />
    <path d={`M520,-760 Q${600 + Math.sin(f / 6) * 20},${-740 + Math.sin(f / 5) * 10} 680,-730 L680,-650 Q${600 + Math.sin(f / 6 + 1) * 20},${-660 + Math.sin(f / 5 + 1) * 10} 520,-680 Z`} fill="#2E8A7A" stroke={LN} strokeWidth={4} />
  </g>
);

/** a cool box for vaccines */
export const CoolBox: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-120} y={-150} width={240} height={150} rx={14} fill="#F4F4F0" stroke={LN} strokeWidth={6} />
    <rect x={-120} y={-170} width={240} height={36} rx={10} fill="#2E6B8A" stroke={LN} strokeWidth={6} />
    <rect x={-50} y={-200} width={100} height={30} rx={10} fill="none" stroke={LN} strokeWidth={8} />
    <g transform="translate(0,-80)"><rect x={-24} y={-8} width={48} height={16} fill="#2E6B8A" /><rect x={-8} y={-24} width={16} height={48} fill="#2E6B8A" /></g>
  </g>
);

/** a vaccine vial and a syringe */
export const Vial: React.FC<{ x: number; y: number; s?: number; f?: number; push?: number }> = ({ x, y, s = 1, f = 0, push = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-70} y={-260} width={140} height={240} rx={20} fill="#DCEFF6" stroke={LN} strokeWidth={7} />
    <rect x={-70} y={-160} width={140} height={140} rx={16} fill="#9AD0E2" />
    <rect x={-50} y={-310} width={100} height={60} rx={10} fill="#C8102E" stroke={LN} strokeWidth={6} />
    <rect x={-60} y={-140} width={120} height={60} fill="#F4F4F0" stroke={LN} strokeWidth={3} />
    <text x={0} y={-100} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={30} fill="#2a1420">TT</text>
    <g transform={`translate(260,-150) rotate(-30)`}>
      <rect x={-40} y={-200} width={80} height={300} rx={10} fill="#F4F8FA" stroke={LN} strokeWidth={6} />
      <rect x={-40} y={-200 + push * 120} width={80} height={180} rx={8} fill="#9AD0E2" opacity={0.7} />
      <rect x={-12} y={100} width={24} height={40} fill="#C9D0DA" stroke={LN} strokeWidth={3} />
      <path d="M0,140 L0,240" stroke="#C9D0DA" strokeWidth={6} />
      <rect x={-14} y={-330 + push * 120} width={28} height={140} fill="#C9D0DA" stroke={LN} strokeWidth={4} />
      <rect x={-60} y={-340 + push * 120} width={120} height={20} rx={8} fill="#C9D0DA" stroke={LN} strokeWidth={4} />
    </g>
  </g>
);

/** an old charm page: a grid of squares with abstract marks (no holy text, no real words) */
export const CharmPage: React.FC<{ x: number; y: number; s?: number; rot?: number; ink?: number }> = ({ x, y, s = 1, rot = -3, ink = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-560,-380 L560,-400 L580,380 L-540,400 Z" fill="#E8D6A8" stroke={LN} strokeWidth={8} />
    <path d="M-520,-340 L520,-360 L540,340 L-500,360 Z" fill="none" stroke="#8A2A1A" strokeWidth={8} />
    <g opacity={ink}>
      {Array.from({ length: 16 }, (_, i) => { const cx = -300 + (i % 4) * 200, cy = -240 + Math.floor(i / 4) * 160; return <g key={i}>
        <rect x={cx - 90} y={cy - 70} width={180} height={140} fill="none" stroke="#3A2A1A" strokeWidth={5} />
        <path d={`M${cx - 40},${cy + 20} q${20 + (i % 3) * 10},-50 ${40},0 t${30},${-20 + (i % 2) * 30}`} stroke={i % 5 === 0 ? '#8A2A1A' : '#3A2A1A'} strokeWidth={8} fill="none" />
        <circle cx={cx + 40} cy={cy - 30} r={9} fill="#3A2A1A" />
      </g>; })}
    </g>
  </g>
);

/** a day strip 1..14 with a red band from day `a` to `b` and a peak mark at `pk`; t 0..1 reveals */
export const DayStrip: React.FC<{ x: number; y: number; s?: number; t?: number; band?: number; peak?: number }> = ({ x, y, s = 1, t = 1, band = 1, peak = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: 14 }, (_, i) => { const d = i + 1; const on = clamp(t * 16 - i); const red = d >= 4 && band > 0; return <g key={i} opacity={on}>
      <rect x={-910 + i * 130} y={-120} width={118} height={160} rx={12} fill={red ? mix('#F4EEE0', '#E05050', band * (d === 7 ? 1 : 0.55)) : '#F4EEE0'} stroke={LN} strokeWidth={5} />
      <rect x={-910 + i * 130} y={-120} width={118} height={36} rx={10} fill="#2E5E7E" />
      <text x={-851 + i * 130} y={10} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={60} fill="#2a1420">{d}</text>
    </g>; })}
    <g opacity={peak} transform={`translate(${-851 + 6 * 130},-170)`}><path d="M0,0 L-40,-70 L40,-70 Z" fill="#C8102E" stroke={LN} strokeWidth={5} /></g>
    <text x={-910} y={110} fontFamily="'Baloo 2'" fontWeight={800} fontSize={44} fill="#FFF4DC">DAY</text>
  </g>
);

/** soil specks under a lens: small round cartoon germs; n, wiggle */
export const Specks: React.FC<{ x: number; y: number; s?: number; f: number; n?: number; o?: number }> = ({ x, y, s = 1, f, n = 14, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {Array.from({ length: n }, (_, i) => { const px = (rnd(i * 2.1) - 0.5) * 700 + Math.sin(f / 15 + i) * 12, py = (rnd(i * 3.7) - 0.5) * 360 + Math.cos(f / 17 + i) * 10; return <g key={i} transform={`translate(${px},${py}) rotate(${(f * 2 + i * 40) % 360})`}>
      <rect x={-34} y={-11} width={68} height={22} rx={11} fill="#7AB04A" stroke={LN} strokeWidth={4} />
      <circle cx={34} cy={0} r={12} fill="#9ACD5A" stroke={LN} strokeWidth={4} />
    </g>; })}
  </g>
);

/** a storybook paper frame: warm paper with torn edge and a soft border; children drawn inside (clipped) */
export const Paper: React.FC<{ w?: number; h?: number; cy?: number; children?: React.ReactNode; id?: string; night?: boolean }> = ({ w = 3000, h = 1700, cy = -420, children, id = 'pp', night }) => (
  <g>
    <defs><clipPath id={id}><rect x={-w / 2} y={cy - h / 2} width={w} height={h} rx={30} /></clipPath></defs>
    <rect x={-w / 2 + 24} y={cy - h / 2 + 30} width={w} height={h} rx={30} fill="#1A0E0A" opacity={0.5} />
    <rect x={-w / 2} y={cy - h / 2} width={w} height={h} rx={30} fill={night ? '#26244A' : '#F2DDB0'} stroke={LN} strokeWidth={10} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x={-w / 2 + 40} y={cy - h / 2 + 40} width={w - 80} height={h - 80} rx={20} fill="none" stroke={night ? '#8A84C8' : '#B98A55'} strokeWidth={8} strokeDasharray="40 20" opacity={0.6} />
  </g>
);

/** music notes drifting (a hum heard, singer not seen) */
export const Notes: React.FC<{ x: number; y: number; f: number; o?: number; dx?: number }> = ({ x, y, f, o = 1, dx = 1 }) => (
  <g opacity={o}>{[0, 1, 2, 3].map((i) => { const t = ((f / 60 + i / 4) % 1); return <g key={i} transform={`translate(${x + dx * t * 600 + Math.sin(f / 10 + i) * 30},${y - t * 300}) scale(${0.8 + i * 0.1})`} opacity={Math.sin(t * Math.PI)}>
    <ellipse cx={0} cy={0} rx={26} ry={20} fill="#BFD0FF" transform="rotate(-20)" /><path d="M22,-6 L22,-110 Q50,-90 60,-60" stroke="#BFD0FF" strokeWidth={8} fill="none" />
  </g>; })}</g>
);

/** blue beads on a string, swaying */
export const Beads: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 18) * 6})`}>
    <path d="M0,-300 L0,0" stroke="#C9A070" strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={Math.sin(i) * 6} cy={-260 + i * 30} r={14} fill={i % 3 === 1 ? '#F6F2EA' : '#2F7FD0'} stroke={LN} strokeWidth={4} />)}
    <circle cx={0} cy={40} r={46} fill="#2F7FD0" stroke={LN} strokeWidth={5} /><circle cx={0} cy={40} r={26} fill="#F6F2EA" /><circle cx={0} cy={40} r={13} fill="#5AA8E8" /><circle cx={0} cy={40} r={6} fill="#0A0814" />
  </g>
);

// ================= Al-Qutrub sets =================
const SANDN = (dark: number) => mix('#D9B37E', '#4A4466', dark * 0.7);
/** a plain headstone: a flat stone stood upright, rounded top, no writing; dark 0..1 */
export const Stone: React.FC<{ x: number; y: number; s?: number; dark?: number; h?: number; rot?: number; seed?: number }> = ({ x, y, s = 1, dark = 0, h = 200, rot = 0, seed = 1 }) => {
  const c = mix(['#B8A890', '#A89A86', '#C2B49A'][seed % 3], '#3A3656', dark * 0.65);
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
      <path d={`M-48,0 L-52,${-h + 30} Q-40,${-h - 8} 0,${-h - 10} Q40,${-h - 8} 52,${-h + 30} L48,0 Z`} fill={c} stroke={LN} strokeWidth={6} />
      <path d={`M20,0 L24,${-h + 30} Q40,${-h - 4} 52,${-h + 30} L48,0 Z`} fill={dk(c, 0.2)} />
      <path d={`M-40,${-h + 24} Q-30,${-h} 0,${-h - 2}`} stroke={lt(c, 0.4)} strokeWidth={6} fill="none" />
    </g>
  );
};
/** a grave: a long low sand mound with a stone at each end; scrape 0..1 draws long finger lines; smooth 0..1 leaves it neat */
export const Grave: React.FC<{ x: number; y: number; s?: number; dark?: number; scrape?: number; seed?: number; fresh?: boolean }> = ({ x, y, s = 1, dark = 0, scrape = 0, seed = 1, fresh }) => {
  const c = fresh ? mix('#C8A06A', '#4A4466', dark * 0.7) : SANDN(dark);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-300,0 Q-280,-70 -150,-86 L150,-86 Q280,-70 300,0 Z" fill={dk(c, 0.08)} stroke={LN} strokeWidth={6} />
      <path d="M-260,-50 Q0,-96 260,-50" stroke={lt(c, 0.3)} strokeWidth={8} fill="none" opacity={0.7} />
      {scrape > 0.01 && Array.from({ length: 7 }, (_, i) => { const len = 380 * clamp(scrape * 1.4 - i * 0.06); const yy = -18 - i * 9; return <path key={i} d={`M${-190 + rnd(i + seed) * 40},${yy} l${len},${(rnd(i * 3) - 0.5) * 10}`} stroke={dk(c, 0.45)} strokeWidth={9} strokeLinecap="round" opacity={0.9} />; })}
      <Stone x={-300} y={6} s={0.8} dark={dark} h={190} rot={-3} seed={seed} />
      <Stone x={300} y={6} s={0.62} dark={dark} h={150} rot={4} seed={seed + 1} />
    </g>
  );
};
/** the hunched night shape: a thin dark outline bent low, long arms nearly touching the ground. o 0..1; walk (frames) animates the legs; dig 0..1 moves the hands at the ground; head 0..1 lifts the head. Never a face. */
export const Stoop: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; walk?: boolean; dig?: number; head?: number; dir?: number; light?: number }> = ({ x, y, s = 1, o = 1, f, walk = false, dig = 0, head = 0, dir = 1, light = 0 }) => {
  if (o < 0.01) return null;
  const st = walk ? Math.sin(f / 5) : 0;
  const dg = dig * Math.sin(f / 4);
  const col = mix('#0A0814', '#3A3048', light);
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`} opacity={o}>
      <path d={`M-30,-300 L${-60 + st * 50},0 M30,-300 L${40 - st * 50},0`} stroke={col} strokeWidth={36} strokeLinecap="round" />
      <path d="M-70,-280 Q-40,-460 120,-470 Q220,-460 220,-380 Q160,-300 40,-270 Z" fill={col} />
      <path d={`M150,-430 Q${250 + dg * 20},-260 ${230 + dg * 40},${-40 - Math.abs(dg) * 30} M90,-420 Q${190 - dg * 20},-250 ${170 - dg * 30},${-30 - Math.abs(dg) * 20}`} stroke={col} strokeWidth={28} strokeLinecap="round" fill="none" />
      <g transform={`rotate(${-head * 55 + Math.sin(f / 30) * 3} 210 -420)`}><ellipse cx={270} cy={-400} rx={56} ry={62} fill={col} /><path d="M230,-450 Q200,-380 220,-330" stroke={col} strokeWidth={20} fill="none" strokeLinecap="round" /></g>
      <path d="M-70,-280 Q-40,-460 120,-470" stroke="#6A7AB0" strokeWidth={5} fill="none" opacity={0.4} />
    </g>
  );
};
/** a hurricane lantern; b 0..1 flame; swing degrees */
export const Lantern: React.FC<{ x: number; y: number; s?: number; b?: number; f: number; swing?: number }> = ({ x, y, s = 1, b = 1, f, swing = 0 }) => {
  const fl = b * (0.9 + Math.sin(f / 3) * 0.08);
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 14) * swing})`}>
      <path d="M-70,-250 Q0,-330 70,-250" stroke={LN} strokeWidth={8} fill="none" />
      <rect x={-80} y={-250} width={160} height={36} rx={10} fill="#8A3A2A" stroke={LN} strokeWidth={6} />
      <path d="M-60,-214 Q-90,-120 -60,-40 L60,-40 Q90,-120 60,-214 Z" fill={b > 0.05 ? mix('#5A5A6A', '#FFE8A8', fl) : '#4A4A5A'} stroke={LN} strokeWidth={6} opacity={0.95} />
      {fl > 0.03 && <path d={`M0,-70 Q-24,-110 ${Math.sin(f / 4) * 6},-${120 + fl * 40} Q24,-110 0,-70 Z`} fill="#FFB04A" stroke={LN} strokeWidth={3} />}
      <rect x={-90} y={-44} width={180} height={44} rx={12} fill="#8A3A2A" stroke={LN} strokeWidth={6} />
      {fl > 0.03 && <Glow x={0} y={-120} r={700} color="#FFB04A" o={0.45 * fl} />}
    </g>
  );
};
/** a line of bare footprints from (x0,y0) to (x1,y1); t 0..1 how many show; spots 0..1 small dark spots beside them; wipe 0..1 erases from the far end */
export const Prints: React.FC<{ x0: number; y0: number; x1: number; y1: number; t?: number; spots?: number; wipe?: number; dark?: number; s?: number }> = ({ x0, y0, x1, y1, t = 1, spots = 0, wipe = 0, dark = 0, s = 1 }) => {
  const n = 12; const c = mix('#9A7448', '#2A2440', dark * 0.6);
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  return (
    <g>{Array.from({ length: n }, (_, i) => {
      const k = i / (n - 1); if (k > t || k > 1 - wipe) return null;
      const px = lerp(x0, x1, k) + (i % 2 ? 26 : -26) * s, py = lerp(y0, y1, k) + (i % 2 ? 14 : -14) * s;
      return <g key={i} transform={`translate(${px},${py}) rotate(${ang + 90}) scale(${s * (0.7 + k * 0.4)})`}>
        <ellipse cx={0} cy={0} rx={20} ry={40} fill={c} opacity={0.85} />{[0, 1, 2, 3, 4].map((q) => <circle key={q} cx={-18 + q * 9} cy={-50 + Math.abs(q - 2) * 4} r={6} fill={c} opacity={0.85} />)}
        {spots > 0.02 && i % 3 === 1 && <circle cx={34} cy={10} r={9} fill="#5A1A1A" opacity={spots} />}
      </g>;
    })}</g>
  );
};
/** small close-set tracks circling a point (cx,cy), t 0..1 how far round */
export const Tracks: React.FC<{ cx: number; cy: number; r?: number; t?: number; dark?: number; s?: number }> = ({ cx, cy, r = 400, t = 1, dark = 0, s = 1 }) => {
  const c = mix('#8A6440', '#1E1A30', dark * 0.5); const n = 40;
  return <g>{Array.from({ length: n }, (_, i) => { const k = i / n; if (k > t) return null; const a = k * Math.PI * 2 * 0.92; const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.32; return <g key={i} transform={`translate(${px},${py}) rotate(${(a * 180) / Math.PI + 90}) scale(${s})`}>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 10},${(i % 2) * 8})`}><circle r={7} fill={c} /><circle cx={-6} cy={-10} r={3.5} fill={c} /><circle cx={0} cy={-12} r={3.5} fill={c} /><circle cx={6} cy={-10} r={3.5} fill={c} /></g>)}</g>; })}</g>;
};
/** a shovel lying or stood; rot degrees */
export const Shovel: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    <path d="M-10,-420 L10,-420 L12,-120 L-12,-120 Z" fill="#8A5A2E" stroke={LN} strokeWidth={5} />
    <path d="M-60,-130 L60,-130 L50,10 Q0,50 -50,10 Z" fill="#8A8A96" stroke={LN} strokeWidth={6} />
    <path d="M-40,-440 L40,-440" stroke="#6A3E22" strokeWidth={22} strokeLinecap="round" />
  </g>
);
/** a small wooden fishing boat on its side in the sand; sand 0..1 fills the hull; f bob when afloat */
export const Boat: React.FC<{ x: number; y: number; s?: number; sand?: number; f?: number; afloat?: boolean; gull?: boolean }> = ({ x, y, s = 1, sand = 0, f = 0, afloat, gull }) => (
  <g transform={`translate(${x},${y + (afloat ? Math.sin(f / 12) * 8 : 0)}) scale(${s}) rotate(${afloat ? Math.sin(f / 16) * 2 : -3})`}>
    <path d="M-420,-140 L420,-140 Q380,-20 300,0 L-300,0 Q-400,-30 -460,-180 Z" fill="#2E6B8A" stroke={LN} strokeWidth={8} />
    <path d="M-420,-140 L420,-140" stroke="#F4F0E6" strokeWidth={14} />
    <path d="M-300,0 L300,0 Q380,-20 420,-140 L380,-140 Q330,-40 260,-30 Z" fill={dk('#2E6B8A', 0.25)} />
    {sand > 0.02 && <path d={`M-380,-130 Q0,${-130 - sand * 30} 400,-132 L360,-60 L-330,-60 Z`} fill="#D9B37E" stroke={LN} strokeWidth={4} opacity={0.95} />}
    <path d="M-460,-180 L-500,-200 M420,-140 L470,-160" stroke={LN} strokeWidth={10} />
    {gull && <g transform="translate(400,-180)"><ellipse cx={0} cy={-30} rx={44} ry={28} fill="#F4F4F0" stroke={LN} strokeWidth={5} /><circle cx={36} cy={-56} r={18} fill="#F4F4F0" stroke={LN} strokeWidth={5} /><path d="M52,-56 L76,-50 L52,-46 Z" fill="#E9A93A" /><path d="M-40,-36 L-70,-20" stroke={LN} strokeWidth={6} /></g>}
  </g>
);
/** a big dhow hull on wooden props in the yard */
export const Hull: React.FC<{ x: number; y: number; s?: number; dark?: number }> = ({ x, y, s = 1, dark = 0 }) => {
  const c = mix('#B07A45', '#2A2440', dark * 0.6);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-500, -150, 200, 500].map((px) => <path key={px} d={`M${px},0 L${px + 40},-220`} stroke="#6A4A2A" strokeWidth={22} />)}
      <path d="M-760,-480 L700,-480 L860,-700 Q700,-260 420,-200 L-480,-200 Q-700,-260 -760,-480 Z" fill={c} stroke={LN} strokeWidth={9} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-700 + i * 20},${-440 + i * 48} Q0,${-410 + i * 48} ${740 - i * 50},${-460 + i * 50}`} stroke={dk(c, 0.3)} strokeWidth={6} fill="none" />)}
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-560 + i * 140},-480 L${-560 + i * 140},-560`} stroke="#8A6A42" strokeWidth={16} />)}
    </g>
  );
};
/** a dry twig; snap 0..1 bends and breaks it */
export const Twig: React.FC<{ x: number; y: number; s?: number; snap?: number }> = ({ x, y, s = 1, snap = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <g transform={`rotate(${-snap * 28} 0 0)`}><path d="M-420,0 L0,0" stroke="#8A6A42" strokeWidth={26} strokeLinecap="round" /><path d="M-260,0 l-60,-60" stroke="#8A6A42" strokeWidth={14} strokeLinecap="round" /></g>
    <g transform={`rotate(${snap * 28} 0 0)`}><path d="M0,0 L420,0" stroke="#8A6A42" strokeWidth={26} strokeLinecap="round" /><path d="M200,0 l50,-50" stroke="#8A6A42" strokeWidth={14} strokeLinecap="round" /></g>
    {snap > 0.3 && snap < 0.9 && [0, 1, 2, 3].map((i) => <path key={i} d={`M0,-30 l${Math.cos(i * 1.6 - 2.4) * 120},${Math.sin(i * 1.6 - 2.4) * 120}`} stroke="#FFF4DC" strokeWidth={10} strokeLinecap="round" opacity={1 - snap} />)}
  </g>
);
/** the restless little creature of the dictionaries: a small beetle that runs in circles */
export const Bug: React.FC<{ x: number; y: number; s?: number; f: number; r?: number }> = ({ x, y, s = 1, f, r = 260 }) => {
  const a = f / 9; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.45;
  return (
    <g>
      {Array.from({ length: 14 }, (_, i) => { const b = a - i * 0.18; return <circle key={i} cx={x + Math.cos(b) * r} cy={y + Math.sin(b) * r * 0.45} r={5} fill="#8A6440" opacity={0.6 - i * 0.04} />; })}
      <g transform={`translate(${px},${py}) scale(${s}) rotate(${(a * 180) / Math.PI + 180})`}>
        {[-1, 1].map((d) => [0, 1, 2].map((q) => <path key={d + '' + q} d={`M${-20 + q * 20},0 l${Math.sin(f / 2 + q) * 10},${d * 40}`} stroke={LN} strokeWidth={6} />))}
        <ellipse cx={0} cy={0} rx={46} ry={30} fill="#3A2A30" stroke={LN} strokeWidth={5} /><circle cx={46} cy={0} r={18} fill="#2A1E22" stroke={LN} strokeWidth={4} /><path d="M58,-10 l30,-20 M58,10 l30,20" stroke={LN} strokeWidth={4} />
      </g>
    </g>
  );
};
/** an old open book; lines 0..1 draws the text lines (abstract, no readable writing) */
export const Book: React.FC<{ x: number; y: number; s?: number; lines?: number; tint?: string }> = ({ x, y, s = 1, lines = 1, tint = '#E8D6A8' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-920,-440 L0,-400 L920,-440 L920,420 L0,460 L-920,420 Z" fill="#6A3E22" stroke={LN} strokeWidth={8} transform="translate(0,24)" />
    <path d="M-900,-420 L0,-380 L900,-420 L900,400 L0,440 L-900,400 Z" fill={tint} stroke={LN} strokeWidth={8} />
    <path d="M0,-380 L0,440" stroke={LN} strokeWidth={6} />
    {Array.from({ length: 18 }, (_, i) => { const side = i < 9 ? -1 : 1; const r = i % 9; const w = 640 * clamp(lines * 10 - i * 0.5) * (r === 0 ? 0.5 : 1); return <path key={i} d={`M${side < 0 ? -820 : 100},${-300 + r * 80} l${w},0`} stroke="#7A5A3A" strokeWidth={12} strokeLinecap="round" opacity={0.6} strokeDasharray={r % 2 ? '60 18 30 18' : '90 20 40 20'} />; })}
    <path d="M-820,-330 l200,0" stroke="#A8302A" strokeWidth={16} strokeLinecap="round" />
  </g>
);
/** a cup of water and a round piece of bread on a cloth */
export const CupBread: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={300} ry={60} fill="#B5473C" stroke={LN} strokeWidth={5} />
    <path d="M-200,-10 L-190,-150 L-80,-150 L-70,-10 Z" fill="#B5643A" stroke={LN} strokeWidth={6} /><ellipse cx={-135} cy={-150} rx={55} ry={14} fill="#5AA8C8" stroke={LN} strokeWidth={4} />
    <ellipse cx={120} cy={-30} rx={130} ry={44} fill="#D9A050" stroke={LN} strokeWidth={6} /><path d="M40,-40 Q120,-70 200,-40" stroke="#A86A2A" strokeWidth={6} fill="none" />
  </g>
);
/** a brass basin of water and rolled cloth bandages, a bowl of laban and dates */
export const Basin: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-300,-120 L300,-120 Q280,0 0,10 Q-280,0 -300,-120 Z" fill="#C8963A" stroke={LN} strokeWidth={7} /><ellipse cx={0} cy={-120} rx={300} ry={50} fill="#5AA8C8" stroke={LN} strokeWidth={6} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={-120} rx={60 + ((f * 2 + i * 60) % 180)} ry={(60 + ((f * 2 + i * 60) % 180)) * 0.16} fill="none" stroke="#DFF2FA" strokeWidth={4} opacity={1 - ((f * 2 + i * 60) % 180) / 180} />)}
    {[0, 1].map((i) => <g key={i} transform={`translate(${430 + i * 130},-40)`}><ellipse rx={56} ry={56} fill="#F4F0E6" stroke={LN} strokeWidth={5} /><circle r={18} fill="#E2D6BC" /></g>)}
    <g transform="translate(-520,-30)"><path d="M-120,-40 L120,-40 Q100,40 0,44 Q-100,40 -120,-40 Z" fill="#6A8AA0" stroke={LN} strokeWidth={6} /><ellipse cx={0} cy={-40} rx={120} ry={24} fill="#F6F2EA" stroke={LN} strokeWidth={4} /></g>
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={-780 + i * 50} cy={-30 - (i % 2) * 20} rx={30} ry={18} fill="#6A2E1E" stroke={LN} strokeWidth={4} />)}
  </g>
);
