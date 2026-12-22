// Salama and her Daughters (Musandam, 1913): this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// A big trading boom with a lateen sail that can hang limp, the island Salama (a dark mountain with three small rocks; face 0..1 lets a seated woman
// show in its outline), the whirlpool, the palm-frond date bag (khiris) and falling dates, a brass compass, a printed chart, the ship's log,
// the Didamar lighthouse, a modern tanker, a small motor boat, a palm-frond hut, rice sacks and teak logs, a storybook frame and a current diagram.
import React from 'react';
import { clamp, mix, rnd, lerp } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN } from './gulfkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);

// ---------- cast ----------
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
const MASS = ['#2E5E7E', '#7C2E6B', '#2F6B55', '#B5473C', '#6A55A8', '#9A6B1F'];
export const SL: Record<string, Look> = {
  hilal: { skin: '#C08058', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#EDE4D0', trim: '#D9CBA8', bottom: '#EDE4D0', hat: 'massar', hatColor: '#2E6B8A', child: true, eye: '#3A2414', seed: 11 },
  granny: { skin: '#A8704C', hair: 'long', hairColor: '#D8D4CC', outfit: 'dress', top: '#3A2A4A', bottom: '#2A1E36', hat: 'scarf', hatColor: '#1A1420', seed: 12 },
  saif: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#C9A441', bottom: '#F4F0E6', hat: 'massar', hatColor: '#8E2638', mustache: true, goatee: true, eye: '#3A2414', seed: 13 },
  bunasser: { skin: '#8E5B40', hair: 'short', hairColor: '#E8E3DA', outfit: 'coat', top: '#E2D6BC', trim: '#C9B890', bottom: '#E2D6BC', hat: 'massar', hatColor: '#E9E2D2', beard: true, mustache: true, eye: '#3A2414', seed: 14 },
  oldhilal: { skin: '#B87D55', hair: 'short', hairColor: '#E8E3DA', outfit: 'coat', top: '#F4F0E6', trim: '#D9CBA8', bottom: '#F4F0E6', hat: 'massar', hatColor: '#2E6B8A', beard: true, mustache: true, eye: '#3A2414', seed: 15 },
  hilalm: { skin: '#C08058', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#D9CBA8', bottom: '#F4F0E6', hat: 'massar', hatColor: '#2E6B8A', beard: true, mustache: true, eye: '#3A2414', seed: 16 },
  salim: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 17 },
  fisher: { skin: '#8E5B40', hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: '#C9B890', vest: '#5A3A2A', bottom: '#8A6A4A', hat: 'massar', hatColor: '#4A3A2A', beard: true, mustache: true, eye: '#2A1410', seed: 18 },
  salama: { skin: '#B87D55', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#2E5E6E', bottom: '#1E3A4A', hat: 'scarf', hatColor: '#1A2A34', seed: 19 },
};
export const sailor = (i: number): Look => ({ skin: SKIN[i % 5], hair: 'short', hairColor: '#1A1210', outfit: i % 3 === 2 ? 'vest' : 'coat', top: ['#E9E2D2', '#D9C7A0', '#F4F0E6'][i % 3], vest: '#6A4A3A', trim: '#C9B890', bottom: ['#E9E2D2', '#8A6A4A', '#D9C7A0'][i % 3], hat: 'massar', hatColor: MASS[i % 6], beard: rnd(i * 2.3) > 0.4, mustache: true, seed: 120 + i });
export const girl = (i: number): Look => ({ skin: SKIN[(i + 1) % 5], hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: ['#C9603A', '#2E8A7A', '#6A4AA0'][i % 3], bottom: '#D9A441', hat: 'scarf', hatColor: ['#7A2A3A', '#1E3A3A', '#3A2A5A'][i % 3], child: true, seed: 140 + i });
export const porter = (i: number): Look => ({ skin: ['#8E5B40', '#7A4A30', '#A8704C'][i % 3], hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: '#F2E6CC', vest: ['#2E6B55', '#B5473C', '#E39A2B'][i % 3], bottom: '#F2E6CC', hat: 'pagri', hatColor: ['#E39A2B', '#F4F0E6', '#C8102E'][i % 3], mustache: true, seed: 160 + i });
export const townman = (i: number): Look => ({ skin: SKIN[(i + 3) % 5], hair: 'short', hairColor: i % 2 ? '#D8D4CC' : '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#E2D6BC'][i % 2], trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 180 + i });
export const lookOf = (c: string | number): Look => (typeof c === 'number' ? sailor(c) : /^s\d+$/.test(c) ? sailor(+c.slice(1)) : /^g\d+$/.test(c) ? girl(+c.slice(1)) : /^p\d+$/.test(c) ? porter(+c.slice(1)) : /^t\d+$/.test(c) ? townman(+c.slice(1)) : SL[c] ?? sailor(1));

// ---------- the boom (a big Gulf trading dhow) ----------
/** origin = waterline middle; hull ~2400 long at s 1; deck top at y -230. sail 0 limp .. 1 full; low 0..1 sits deeper (loaded);
 *  bags: date bags by the mast; cargo: rice sacks and teak on deck; lamp: lit lantern at the mast; dark 0..1 night tint; rock extra roll (deg) */
export const DECK_Y = -230;
export const Boom: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; sail?: number; low?: number; bags?: number; cargo?: boolean; lamp?: number; dark?: number; rock?: number; seed?: number; flag?: boolean; noMast?: boolean }> = ({ x, y, s = 1, f, dir = 1, sail = 1, low = 0, bags = 0, cargo, lamp = 0, dark = 0, rock = 0, seed = 1, flag = true, noMast }) => {
  const bob = Math.sin(f / 17 + seed) * 10, roll = Math.sin(f / 21 + seed) * 1.6 + rock;
  const hull = mix('#9C6B45', '#2a1a3a', dark * 0.55), hullD = dk(hull, 0.35), plank = mix('#C9965E', '#3a2a4a', dark * 0.5);
  const sl = mix('#F6EBD2', '#5a5470', dark * 0.5);
  const belly = lerp(-10, 120 + Math.sin(f / 11 + seed) * 16, sail);
  const yardTip: [number, number] = [lerp(860, 520, 1 - sail * 0.2), lerp(-1650, -1500, 1 - sail)];
  return (
    <g transform={`translate(${x},${y + bob + low * 40}) rotate(${roll}) scale(${s * dir},${s})`}>
      {/* hull */}
      <path d="M-1300,-260 L-1180,-250 L1050,-240 L1320,-470 L1340,-430 L1180,-120 Q900,90 300,110 L-700,100 Q-1150,60 -1260,-120 Z" fill={hull} stroke={LN} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-1260,-120 Q-1150,60 -700,100 L300,110 Q900,90 1180,-120 L1160,-60 Q880,120 300,140 L-700,130 Q-1160,90 -1260,-120 Z" fill={hullD} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-1240 + i * 20},${-200 + i * 70} Q0,${-160 + i * 80} ${1200 - i * 40},${-260 + i * 70}`} stroke={dk(hull, 0.18)} strokeWidth={5} fill="none" />)}
      <path d="M-1280,-245 L1060,-232" stroke={lt(hull, 0.5)} strokeWidth={14} />
      {/* raised poop at the stern (left) with rail */}
      <path d="M-1300,-260 L-1310,-420 L-760,-400 L-740,-250 Z" fill={hull} stroke={LN} strokeWidth={7} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-1290 + i * 70} y={-470} width={12} height={60} fill={plank} stroke={LN} strokeWidth={3} />)}
      <rect x={-1320} y={-490} width={600} height={24} fill={plank} stroke={LN} strokeWidth={4} />
      {/* rudder */}
      <path d="M-1270,-160 L-1390,-140 L-1380,80 L-1250,40 Z" fill={hullD} stroke={LN} strokeWidth={5} />
      {/* bow carving */}
      <path d="M1320,-470 L1400,-520 L1360,-450 Z" fill={hullD} stroke={LN} strokeWidth={5} />
      {/* deck rail line */}
      <rect x={-740} y={DECK_Y - 30} width={1800} height={18} fill={plank} stroke={LN} strokeWidth={4} />
      {cargo && <g>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${280 + i * 130},${DECK_Y - 20 - (i % 2) * 40})`}><path d="M-70,0 Q-80,-80 -50,-110 L50,-110 Q80,-80 70,0 Z" fill="#E9DDC4" stroke={LN} strokeWidth={4} /><path d="M-50,-60 L50,-60" stroke="#B5473C" strokeWidth={6} /></g>)}{[0, 1].map((i) => <rect key={'t' + i} x={-560} y={DECK_Y - 70 - i * 46} width={520} height={44} rx={20} fill="#8A5A2E" stroke={LN} strokeWidth={4} />)}</g>}
      {bags > 0 && <g>{Array.from({ length: bags }, (_, i) => <Khiris key={i} x={-60 - i * 110} y={DECK_Y - 18} s={0.5} f={f} seed={i} />)}</g>}
      {!noMast && <g>
        {/* mast leaning forward */}
        <path d={`M120,${DECK_Y} L330,-1560`} stroke={mix('#6A4630', '#2a1a3a', dark * 0.5)} strokeWidth={34} strokeLinecap="round" />
        <path d={`M120,${DECK_Y} L330,-1560`} stroke={LN} strokeWidth={4} fill="none" opacity={0.4} />
        {/* stays */}
        <path d={`M330,-1560 L1300,-460 M330,-1560 L-720,-420`} stroke={LN} strokeWidth={4} opacity={0.7} />
        {/* yard */}
        <path d={`M-560,${lerp(-500, -380, 1 - sail)} L${yardTip[0]},${yardTip[1]}`} stroke={mix('#5A3A2A', '#2a1a3a', dark * 0.5)} strokeWidth={22} strokeLinecap="round" />
        {/* sail */}
        {sail > 0.15
          ? <path d={`M-540,${lerp(-500, -380, 1 - sail) + 10} L${yardTip[0] - 20},${yardTip[1] + 20} Q${560 + belly},-900 ${180 + belly * 0.5},${DECK_Y - 60} Z`} fill={sl} stroke={LN} strokeWidth={7} strokeLinejoin="round" />
          : <path d={`M-540,-390 L${yardTip[0] - 20},${yardTip[1] + 20} Q${300 + Math.sin(f / 30) * 10},-800 ${200 + Math.sin(f / 25) * 8},-520 Q0,-480 -300,-440 Q-420,-420 -540,-390 Z`} fill={sl} stroke={LN} strokeWidth={7} strokeLinejoin="round" />}
        {sail > 0.15 && Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${-400 + i * 260},${lerp(-560, -1500, i / 4)} Q${80 + i * 160 + belly * 0.6},${-700 - i * 120} ${120 + i * 40},${DECK_Y - 70}`} stroke={dk(sl, 0.15)} strokeWidth={4} fill="none" />)}
        {flag && <g transform={`translate(${yardTip[0]},${yardTip[1]})`}><rect x={-4} y={-110} width={8} height={110} fill="#5A3A2A" /><path d={sail > 0.3 ? `M0,-110 L110,${-96 + Math.sin(f / 5) * 8} L0,-60 Z` : `M0,-110 Q14,-70 4,-30 L0,-60 Z`} fill="#C8102E" stroke={LN} strokeWidth={3} /></g>}
        {lamp > 0 && <g transform={`translate(210,${-620 + Math.sin(f / 9) * 6})`}><path d="M0,-60 L0,-20" stroke={LN} strokeWidth={4} /><rect x={-26} y={-24} width={52} height={70} rx={8} fill="#FFD27A" stroke={LN} strokeWidth={5} /><path d="M-30,-24 L30,-24 L0,-50 Z" fill="#5A3A2A" stroke={LN} strokeWidth={4} /><Glow x={0} y={10} r={260} color="#FFC86A" o={0.4 * lamp * (0.9 + Math.sin(f / 4) * 0.08)} /></g>}
      </g>}
    </g>
  );
};

// ---------- the island Salama and her daughters ----------
/** origin = waterline at the mountain's middle; mountain ~1500 wide, 900 tall at s 1. face 0..1 brings a seated woman's outline into the rock;
 *  rocks (default 3) small daughters to the right; foam: white foam at the foot; dark night tint; light (x): Didamar lighthouse on a rock (flash 0..1) */
export const Isle: React.FC<{ x: number; y: number; s?: number; f: number; face?: number; foam?: number; dark?: number; light?: boolean; flash?: number; rocks?: number; gold?: number }> = ({ x, y, s = 1, f, face = 0, foam = 0.5, dark = 0, light, flash = 0, rocks = 3, gold = 0 }) => {
  const rock = mix(mix('#6A5446', '#E0A060', gold * 0.35), '#1a1426', dark * 0.6), rockD = dk(rock, 0.4), rockL = lt(rock, 0.25);
  const R = [[980, 0.34], [1330, 0.26], [1620, 0.2]].slice(0, rocks);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-820,20 L-700,-260 L-560,-420 L-420,-600 L-300,-700 L-180,-860 L-60,-910 L60,-840 L170,-720 L300,-640 L420,-470 L560,-330 L700,-160 L820,20 Z" fill={rock} stroke={LN} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-60,-910 L60,-840 L170,-720 L300,-640 L420,-470 L560,-330 L700,-160 L820,20 L200,20 L120,-400 Z" fill={rockD} opacity={0.8} />
      <path d="M-700,-260 L-560,-420 L-420,-600 L-300,-700 L-180,-860" stroke={rockL} strokeWidth={10} fill="none" />
      {[[-400, -300], [-150, -500], [250, -300], [500, -150], [-600, -80]].map(([a, b], i) => <path key={i} d={`M${a},${b} l60,-40 l50,30`} stroke={rockD} strokeWidth={6} fill="none" />)}
      {/* the seated woman: head, shoulders, knees, a lighter outline in the rock */}
      {face > 0.01 && <g opacity={face}><path d="M-160,-860 Q-60,-960 40,-860 Q60,-760 -10,-720 Q140,-640 200,-420 Q420,-380 560,-260 Q700,-160 760,0 M-10,-720 Q-120,-660 -200,-420 Q-260,-240 -300,0" stroke="#F2D9B0" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} /><Glow x={-60} y={-800} r={260} color="#FFE0B0" o={0.25} /></g>}
      {R.map(([rx, rs], i) => <g key={i} transform={`translate(${rx},10) scale(${rs * 2.2})`}><path d="M-200,10 L-140,-160 L-40,-260 L60,-230 L150,-120 L210,10 Z" fill={rock} stroke={LN} strokeWidth={8 / (rs * 2.2)} strokeLinejoin="round" /><path d="M-40,-260 L60,-230 L150,-120 L210,10 L40,10 Z" fill={rockD} opacity={0.8} />
        {face > 0.01 && <path d="M-60,-240 Q0,-300 60,-240 M0,-235 Q-80,-140 -150,10 M0,-235 Q90,-140 160,10" stroke="#F2D9B0" strokeWidth={10} fill="none" opacity={face * 0.8} strokeLinecap="round" />}</g>)}
      {light && <g transform={`translate(${R.length > 1 ? R[1][0] : 1300},${-520 * (R.length > 1 ? R[1][1] : 0.26) * 2.2 / 2 - 80})`}>
        <path d="M-40,40 L-22,-320 L22,-320 L40,40 Z" fill="#F4F0E6" stroke={LN} strokeWidth={5} />{[-220, -120, -20].map((yy) => <path key={yy} d={`M-34,${yy} L34,${yy}`} stroke="#B8B0A0" strokeWidth={5} />)}
        <rect x={-36} y={-380} width={72} height={60} fill="#FFE9A0" stroke={LN} strokeWidth={5} /><path d="M-44,-380 L44,-380 L0,-430 Z" fill="#C8102E" stroke={LN} strokeWidth={5} />
        {flash > 0.01 && <g><Glow x={0} y={-350} r={380} color="#FFF2B0" o={0.7 * flash} /><path d={`M0,-350 L${2600 * Math.cos(f / 10)},${-350 - 300} L${2600 * Math.cos(f / 10)},${-350 + 300} Z`} fill="#FFF6C8" opacity={0.18 * flash} /></g>}
      </g>}
      {foam > 0.01 && <g opacity={foam}>{Array.from({ length: 14 }, (_, i) => { const xx = -880 + i * 190; return <ellipse key={i} cx={xx + Math.sin(f / 9 + i) * 20} cy={22 + Math.sin(f / 7 + i * 2) * 6} rx={80 + Math.sin(f / 6 + i) * 20} ry={18} fill="#FFFFFF" opacity={0.75} />; })}</g>}
    </g>
  );
};

// ---------- the whirlpool ----------
/** a ring of spinning water seen at a low angle; r radius, spin 0..1 strength, o opacity; glow for the night */
export const Whirl: React.FC<{ x: number; y: number; r?: number; f: number; spin?: number; o?: number; flat?: number; night?: boolean }> = ({ x, y, r = 900, f, spin = 1, o = 1, flat = 0.32, night }) => {
  const rot = f * 3.2 * spin;
  return (
    <g transform={`translate(${x},${y}) scale(1,${flat})`} opacity={o * clamp(spin * 1.4)}>
      <ellipse rx={r} ry={r} fill={night ? '#0E1A3A' : '#1E5A7A'} opacity={0.5} />
      {Array.from({ length: 7 }, (_, i) => { const rr = r * (1 - i / 7.5); return <circle key={i} r={rr} fill="none" stroke={night ? '#8AA6E0' : '#CFF2F6'} strokeWidth={14 - i} strokeDasharray={`${rr * 0.9} ${rr * 0.5}`} transform={`rotate(${rot * (1 + i * 0.25) + i * 40})`} opacity={0.55 + i * 0.05} />; })}
      <ellipse rx={r * 0.12} ry={r * 0.12} fill={night ? '#05081A' : '#0A2A3E'} />
    </g>
  );
};

// ---------- the palm-frond date bag (khiris) and dates ----------
export const Khiris: React.FC<{ x: number; y: number; s?: number; f?: number; open?: number; seed?: number; rot?: number; empty?: boolean }> = ({ x, y, s = 1, f = 0, open = 0, seed = 0, rot = 0, empty }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M-110,0 Q-140,-120 -100,${-200 - open * 20} L100,${-200 - open * 20} Q140,-120 110,0 Z`} fill="#C9A060" stroke={LN} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-120,${-20 - i * 32} Q0,${-10 - i * 32 + (i % 2) * 10} 120,${-20 - i * 32}`} stroke="#9A7038" strokeWidth={5} fill="none" />)}
    {Array.from({ length: 5 }, (_, i) => <path key={'v' + i} d={`M${-80 + i * 40},-4 L${-70 + i * 36},-196`} stroke="#B08A48" strokeWidth={3} opacity={0.6} />)}
    {open > 0.05 && !empty && <g>{Array.from({ length: 6 }, (_, i) => <DateFruit key={i} x={-60 + i * 24} y={-205 - open * 20 - (i % 2) * 14} s={0.9} rot={i * 30} />)}</g>}
    {open < 0.05 && <path d="M-100,-200 Q0,-240 100,-200" stroke="#9A7038" strokeWidth={8} fill="none" />}
  </g>
);
export const DateFruit: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><ellipse rx={22} ry={13} fill="#6A2E1A" stroke={LN} strokeWidth={3} /><path d="M-12,-5 Q0,-10 12,-5" stroke="#A85A34" strokeWidth={4} fill="none" /></g>
);
/** a handful of dates thrown: t 0..1 along an arc from (x0,y0) to (x1,y1); splash at the end */
export const Throw: React.FC<{ x0: number; y0: number; x1: number; y1: number; t: number; n?: number; seed?: number }> = ({ x0, y0, x1, y1, t, n = 8, seed = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const tt = clamp(t * 1.2 - i * 0.03); if (tt <= 0) return null; const dx = (rnd(seed + i) - 0.5) * 220; const xx = lerp(x0, x1 + dx, tt), yy = lerp(y0, y1, tt) - Math.sin(tt * Math.PI) * 300; return tt < 1 ? <DateFruit key={i} x={xx} y={yy} s={1.3} rot={tt * 400 + i * 40} /> : <ellipse key={i} cx={x1 + dx} cy={y1} rx={40} ry={10} fill="none" stroke="#DFF6FA" strokeWidth={5} opacity={0.8} />; })}</g>
);

// ---------- instruments and papers ----------
export const Compass: React.FC<{ x: number; y: number; s?: number; f: number; swing?: number }> = ({ x, y, s = 1, f, swing = 0.2 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={230} fill="#B8862E" stroke={LN} strokeWidth={8} /><circle r={196} fill="#F3E6C4" stroke={LN} strokeWidth={5} />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M0,-190 L0,${i % 4 ? -170 : -150}`} stroke="#5A3A2A" strokeWidth={i % 4 ? 4 : 8} transform={`rotate(${i * 22.5})`} />)}
    {['N', 'E', 'S', 'W'].map((t, i) => <text key={t} x={0} y={-118} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={44} fill="#5A2A1A" transform={`rotate(${i * 90})`}>{t}</text>)}
    <g transform={`rotate(${Math.sin(f / 9) * 40 * swing + Math.sin(f / 3.3) * 18 * swing})`}><path d="M0,-150 L22,0 L0,20 L-22,0 Z" fill="#C8102E" stroke={LN} strokeWidth={4} /><path d="M0,150 L22,0 L-22,0 Z" fill="#3A3A48" stroke={LN} strokeWidth={4} /><circle r={14} fill="#B8862E" stroke={LN} strokeWidth={4} /></g>
  </g>
);
export const Chart: React.FC<{ x: number; y: number; s?: number; rot?: number; f?: number }> = ({ x, y, s = 1, rot = -4 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-520} y={-340} width={1040} height={680} fill="#2a0e12" opacity={0.3} transform="translate(16,18)" />
    <rect x={-520} y={-340} width={1040} height={680} fill="#EFE6CC" stroke="#7A6A4A" strokeWidth={6} />
    <path d="M-520,-120 C-300,-160 -120,-60 40,-140 C160,-200 240,-320 300,-340 L-520,-340 Z" fill="#E2CC98" stroke="#8A6A3A" strokeWidth={4} />
    <path d="M-520,260 C-260,200 -80,120 60,40 C140,-10 220,-60 260,-150 C300,-60 380,40 520,80 L520,340 L-520,340 Z" fill="#E2CC98" stroke="#8A6A3A" strokeWidth={4} />
    {[[200, -60], [250, -20], [290, 10]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={10 - i * 2} fill="#8A6A3A" />)}
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-520 + i * 260},-340 L${-520 + i * 260},340`} stroke="#B8A880" strokeWidth={2} />)}
    {Array.from({ length: 4 }, (_, i) => <path key={'h' + i} d={`M-520,${-340 + i * 170} L520,${-340 + i * 170}`} stroke="#B8A880" strokeWidth={2} />)}
    <text x={-480} y={-290} fontFamily="Fraunces" fontWeight={700} fontStyle="italic" fontSize={34} fill="#5A3A2A">Strait of Hormuz</text>
    <g transform="translate(400,220)"><circle r={60} fill="none" stroke="#8A6A3A" strokeWidth={4} /><path d="M0,-70 L12,0 L0,70 L-12,0 Z" fill="#8A6A3A" /></g>
  </g>
);
/** the ship's log open; write 0..1 draws the squiggle lines; line: an English line written at the bottom (shown when write > 0.8) */
export const LogPage: React.FC<{ x: number; y: number; s?: number; write?: number; rot?: number; line?: string; old?: boolean }> = ({ x, y, s = 1, write = 1, rot = -3, line, old }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-560} y={-360} width={1120} height={720} rx={14} fill="#2a0e12" opacity={0.3} transform="translate(16,18)" />
    <rect x={-560} y={-360} width={1120} height={720} rx={14} fill={old ? '#4A3020' : '#5A3A22'} stroke={LN} strokeWidth={6} />
    <rect x={-530} y={-336} width={520} height={672} fill={old ? '#E2D2A8' : '#F1E4C4'} stroke="#8A6A4A" strokeWidth={3} /><rect x={10} y={-336} width={520} height={672} fill={old ? '#E2D2A8' : '#F1E4C4'} stroke="#8A6A4A" strokeWidth={3} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-480,${-270 + i * 62} q30,-12 60,0 t60,-4 t60,6 t60,-2 t60,4 t60,-6`} stroke="#3A2A5A" strokeWidth={5} fill="none" opacity={0.75} />)}
    {Array.from({ length: 5 }, (_, i) => { const k = clamp(write * 6 - i); return <path key={'r' + i} d={`M60,${-270 + i * 62} q30,-12 60,0 t60,-4 t60,6 t60,-2 t60,4 t60,-6`} stroke="#3A2A5A" strokeWidth={5} fill="none" strokeDasharray="400" strokeDashoffset={400 * (1 - k)} opacity={0.75} />; })}
    {line && write > 0.8 && <text x={270} y={120} textAnchor="middle" fontFamily="Fraunces" fontStyle="italic" fontWeight={700} fontSize={30} fill="#7A1A1A" opacity={clamp((write - 0.8) / 0.2)}>{line.split('|').map((t, i) => <tspan key={i} x={270} dy={i ? 44 : 0}>{t}</tspan>)}</text>}
  </g>
);

// ---------- modern ----------
export const Tanker: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; seed?: number }> = ({ x, y, s = 1, f, dir = 1, seed = 1 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 30 + seed) * 4}) scale(${s * dir},${s})`}>
    <path d="M-1400,-120 L1300,-120 L1420,-40 Q1380,60 1240,80 L-1340,80 Q-1420,20 -1400,-120 Z" fill="#8A2A2A" stroke={LN} strokeWidth={8} />
    <path d="M-1400,-120 L1300,-120 L1360,-80 L-1395,-80 Z" fill="#2A2A3A" />
    <path d="M-1340,40 L1300,40" stroke="#1A1A2A" strokeWidth={30} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-800 + i * 280},-120 L${-800 + i * 280},-160`} stroke="#3A3A4A" strokeWidth={10} />)}
    <path d="M-900,-160 L1100,-160" stroke="#3A3A4A" strokeWidth={8} />
    <g transform="translate(-1150,-120)"><rect x={-120} y={-380} width={300} height={380} fill="#F4F0E6" stroke={LN} strokeWidth={6} />{[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={r + '' + c} x={-100 + c * 70} y={-350 + r * 100} width={44} height={36} fill="#3A5A7A" />))}<rect x={60} y={-480} width={80} height={110} fill="#C8102E" stroke={LN} strokeWidth={5} /></g>
  </g>
);
export const MotorBoat: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1 }> = ({ x, y, s = 1, f, dir = 1 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 9) * 8}) rotate(${Math.sin(f / 13) * 2}) scale(${s * dir},${s})`}>
    <path d="M-420,-90 L380,-90 L470,-170 L440,-60 Q300,40 -200,40 Q-380,30 -420,-90 Z" fill="#F4F0E6" stroke={LN} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-410,-60 L420,-60" stroke="#2E6B8A" strokeWidth={16} />
    <g transform="translate(-440,-80)"><rect x={-40} y={-60} width={60} height={110} rx={10} fill="#3A3A48" stroke={LN} strokeWidth={5} /><path d="M-20,50 L-20,120" stroke="#3A3A48" strokeWidth={14} /></g>
    {[0, 1, 2].map((i) => <ellipse key={i} cx={-520 - i * 90} cy={30 + Math.sin(f / 4 + i) * 6} rx={60 - i * 10} ry={14} fill="#FFFFFF" opacity={0.7 - i * 0.2} />)}
  </g>
);

// ---------- shore and home ----------
/** a palm-frond (barasti) hut; lit 0..1 */
export const Hut: React.FC<{ x: number; y: number; s?: number; lit?: number; dark?: number }> = ({ x, y, s = 1, lit = 0, dark = 0 }) => {
  const c = mix('#C9A060', '#3a3050', dark * 0.6);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-380,0 L-380,-420 L0,-620 L380,-420 L380,0 Z" fill={c} stroke={LN} strokeWidth={7} strokeLinejoin="round" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-360 + i * 64},0 L${-360 + i * 64},-${420 + Math.max(0, 200 - Math.abs(-360 + i * 64) * 0.55)}`} stroke={dk(c, 0.25)} strokeWidth={5} />)}
      <path d="M-420,-400 L0,-650 L420,-400" stroke={dk(c, 0.4)} strokeWidth={22} fill="none" strokeLinecap="round" />
      <rect x={-90} y={-300} width={180} height={300} fill={lit > 0 ? mix('#2A1A1A', '#FFC86A', lit * 0.8) : '#2A1A1A'} stroke={LN} strokeWidth={5} />
    </g>
  );
};
export const Sacks: React.FC<{ x: number; y: number; s?: number; n?: number; word?: string }> = ({ x, y, s = 1, n = 6, word = 'RICE' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => { const row = i < Math.ceil(n * 0.6) ? 0 : 1; const col = row ? i - Math.ceil(n * 0.6) : i; return <g key={i} transform={`translate(${(col - (row ? 0.5 : 0)) * 190 - 300},${-row * 150})`}><path d="M-90,0 Q-100,-110 -70,-150 L70,-150 Q100,-110 90,0 Z" fill="#E9DDC4" stroke={LN} strokeWidth={5} /><text x={0} y={-60} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={34} fill="#9A3A2A">{word}</text></g>; })}</g>
);
export const Teak: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 5 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => { const r = i < 3 ? 0 : 1; const c = r ? i - 3 : i; return <g key={i} transform={`translate(${(c + r * 0.5) * 130 - 200},${-60 - r * 110})`}><rect x={-60} y={-55} width={900} height={110} rx={54} fill="#8A5A2E" stroke={LN} strokeWidth={5} /><circle r={55} fill="#C98A52" stroke={LN} strokeWidth={5} /><circle r={28} fill="none" stroke="#8A5A2E" strokeWidth={4} /></g>; })}</g>
);

// ---------- storybook frame ----------
/** a warm paper frame around a storybook picture; children are drawn inside a clip of w x h around (0, cy) */
export const Paper: React.FC<{ w?: number; h?: number; cy?: number; children?: React.ReactNode; id?: string }> = ({ w = 3000, h = 1700, cy = -420, children, id = 'pp' }) => (
  <g>
    <defs><clipPath id={id}><rect x={-w / 2} y={cy - h / 2} width={w} height={h} rx={30} /></clipPath></defs>
    <rect x={-w / 2 - 70} y={cy - h / 2 - 70} width={w + 140} height={h + 140} rx={50} fill="#E9D6AC" stroke="#7A5A3A" strokeWidth={10} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x={-w / 2} y={cy - h / 2} width={w} height={h} rx={30} fill="none" stroke="#7A5A3A" strokeWidth={8} />
  </g>
);

// ---------- current diagram ----------
/** arrows of current from the ocean pushing into the strait; t 0..1 grows them; k: 'flow' */
export const Currents: React.FC<{ f: number; t?: number }> = ({ f, t = 1 }) => (
  <g>{Array.from({ length: 6 }, (_, i) => { const y0 = 400 + i * 60, ph = ((f * 6 + i * 70) % 400); return <g key={i} opacity={clamp(t * 6 - i)}><path d={`M${1700 - ph},${y0} C${1000 - ph * 0.3},${y0 - 80} ${700},${-120 + i * 30} ${520},${-240 + i * 16}`} stroke="#FFF4DC" strokeWidth={14} fill="none" strokeDasharray="60 40" strokeDashoffset={-f * 4} /></g>; })}</g>
);
