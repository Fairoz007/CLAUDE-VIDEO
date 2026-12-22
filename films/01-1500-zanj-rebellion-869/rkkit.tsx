// Ras al-Khaimah 1819: this story's own sets, drawn in the kit's manner (dark outline, flat fill, one darker side, one
// light edge). The walled coastal town with round towers and its fort, dhows hauled on the beach (they can burn), the
// hill fort of Dhayah among palms, a mortar and its shell arc, the big ship's gun on a sledge with ropes, the red-white
// treaty flag, the British flag on a pole, books (the gazetteer, the 1986 book, shown closed), an archive box of
// letters, water jars, and the local map (Ras al-Khaimah, Rams, Dhayah, Jazirat al-Hamra).
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Glow } from '../engine/stage';
import { Fire, LN } from './gulfkit';
import { MudHouse } from './bbkit';

const sh = (c: string, k = 0.25) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.35) => mix(c, '#fff8ea', k);

/** a round watchtower (burj) with a tapering body and crenels */
export const Tower: React.FC<{ x: number; y: number; s?: number; c?: string; hit?: number; seed?: number }> = ({ x, y, s = 1, c = '#CFA676', hit = 0, seed = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-110,0 L-90,-520 L90,-520 L110,0 Z" fill={c} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
    <path d="M40,0 L40,-520 L90,-520 L110,0 Z" fill={sh(c)} />
    <path d="M-88,-520 L-104,0" stroke={lt(c)} strokeWidth={8} opacity={0.7} />
    {[-80, -32, 16, 64].map((cx, i) => <path key={i} d={`M${cx},-520 l8,-40 l16,0 l8,40 Z`} fill={c} stroke={LN} strokeWidth={3} />)}
    <rect x={-100} y={-540} width={200} height={22} fill={c} stroke={LN} strokeWidth={4} />
    {[-300, -170].map((yy, i) => <rect key={i} x={-14 + i * 10} y={yy} width={22} height={44} rx={9} fill="#3A2A1A" />)}
    {hit > 0.01 && hit < 1 && <g opacity={1 - hit}>{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-60 + rnd(seed + i) * 120} cy={-420 - hit * 160 - i * 25} r={50 + hit * 110} fill="#E9DCC4" opacity={0.55} />)}</g>}
  </g>
);

/** the town of Ras al-Khaimah from the sea: a wall with round towers, houses and the fort behind, palms behind that.
 *  hit 0..1 puffs dust on the towers, smoke 0..1 drifts dark smoke up, fire 0..1 shows fires, flag 0..1 raises the British
 *  flag on the fort, breach 0..1 opens a gap in the wall, dark 0..1 for night */
export const WalledTown: React.FC<{ y: number; f: number; s?: number; hit?: number; smoke?: number; fire?: number; flag?: number; breach?: number; dark?: number; faces?: boolean }> = ({ y, f, s = 1, hit = 0, smoke = 0, fire = 0, flag = 0, breach = 0, dark = 0, faces }) => {
  const c = mix('#CFA676', '#1a0f2e', dark);
  return (
    <g transform={`translate(0,${y}) scale(${s})`}>
      {[-1500, -1050, -600, 400, 850, 1300].map((x, i) => <MudHouse key={i} x={x} y={-170} s={0.75} seed={i + 2} dark={dark} lit={dark > 0.3 ? 0.8 : 0} />)}
      {/* the fort in the middle, standing taller */}
      <g transform="translate(-100,-170)">
        <rect x={-300} y={-560} width={600} height={560} fill={c} stroke={LN} strokeWidth={6} />
        <rect x={180} y={-560} width={120} height={560} fill={sh(c)} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-290 + i * 50},-560 l8,-34 l18,0 l8,34 Z`} fill={c} stroke={LN} strokeWidth={3} />)}
        <Tower x={-300} y={0} s={1.35} c={c} hit={hit} seed={3} />
        <rect x={-40} y={-300} width={24} height={50} fill="#3A2A1A" /><rect x={90} y={-300} width={24} height={50} fill="#3A2A1A" />
        {flag > 0.01 && <g transform={`translate(-300,${-760 + (1 - flag) * 300})`}><UKFlag x={0} y={0} f={f} /></g>}
      </g>
      {/* the sea wall */}
      <path d={`M-2600,0 L-2600,-230 L${-220 - breach * 160},-230 L${-160 - breach * 80},${-230 + breach * 150} L${-60 + breach * 80},${-230 + breach * 150} L${0 + breach * 160},-230 L2600,-230 L2600,0 Z`} fill={c} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-2600,-230 L2600,-230" stroke={lt(c)} strokeWidth={8} opacity={0.6} />
      {Array.from({ length: 50 }, (_, i) => { const cx = -2580 + i * 104; return Math.abs(cx + 110) < 220 * (0.4 + breach) && breach > 0 ? null : <path key={i} d={`M${cx},-230 l8,-30 l18,0 l8,30 Z`} fill={c} stroke={LN} strokeWidth={3} />; })}
      {[-1900, -1000, 750, 1700].map((x, i) => <Tower key={i} x={x} y={0} s={0.85} c={c} hit={hit * (i % 2 ? 1 : 0.6)} seed={i} />)}
      <path d="M-80,0 L-80,-140 Q0,-200 80,-140 L80,0 Z" fill="#4A3020" stroke={LN} strokeWidth={5} transform="translate(1250,0)" />
      {faces && [-1600, -1400, -700, -500, 300, 500, 1100].map((x, i) => <g key={i} transform={`translate(${x},${-258 + Math.sin(f / 20 + i) * 4})`}><circle cx={0} cy={-26} r={24} fill={['#C98A62', '#A8704C', '#B87D55'][i % 3]} stroke={LN} strokeWidth={3} /><path d="M-30,-20 C-36,-74 36,-74 30,-20 L34,16 Q20,-24 0,-30 Q-20,-24 -34,16 Z" fill={i % 3 === 1 ? '#D84A4A' : '#F4F0E6'} stroke={LN} strokeWidth={3} /><circle cx={7} cy={-26} r={3} fill={LN} /></g>)}
      {fire > 0.01 && [-1450, -700, 450, 1050].map((x, i) => <g key={'fi' + i}><g transform={`translate(${x},-300) scale(${fire}) translate(${-x},300)`}><Fire x={x} y={-300} s={1.1} f={f + i * 9} seed={i + 2} /></g><Glow x={x} y={-380} r={420} color="#FF7A3A" o={0.25 * fire} /></g>)}
      {smoke > 0.01 && Array.from({ length: 9 }, (_, i) => { const ph = ((f / 90 + rnd(i * 3.3)) % 1); return <circle key={'sm' + i} cx={-1500 + i * 360 + ph * 160} cy={-500 - ph * 700} r={110 + ph * 220} fill={dark > 0.3 ? '#3A3048' : '#6A5A5A'} opacity={0.42 * smoke * (1 - ph)} />; })}
    </g>
  );
};

/** dhows hauled up on the sand, tilted on their sides; burn 0..1 sets them on fire one after another */
export const BeachedDhows: React.FC<{ x0: number; y: number; n?: number; gap?: number; s?: number; f: number; burn?: number; dark?: number }> = ({ x0, y, n = 4, gap = 620, s = 1, f, burn = 0, dark = 0 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const b = clamp(burn * n - i), hull = mix(mix('#9C6B45', '#2a1a1a', b * 0.6), '#1a0f2e', dark);
      return (
        <g key={i} transform={`translate(${x0 + i * gap},${y}) scale(${s * (i % 2 ? -1 : 1)},${s}) rotate(${-6 + (i % 3) * 3})`}>
          <path d="M-300,-60 L260,-50 L330,-170 L310,-50 Q150,70 -230,40 Z" fill={hull} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-280,-44 L270,-36" stroke={mix('#F2E6CC', '#3a2a2a', b)} strokeWidth={8} />
          <path d="M-40,-60 L-10,-420" stroke="#5A3A2A" strokeWidth={14} strokeLinecap="round" opacity={1 - b * 0.7} />
          <path d="M-210,-40 L-260,40 M200,-40 L250,40" stroke="#6A4A30" strokeWidth={12} />
          {b > 0.02 && <><g transform={`scale(${b})`}><Fire x={0} y={-60} s={1.3} f={f + i * 7} seed={i + 4} /></g><Glow x={0} y={-160} r={380} color="#FF7A3A" o={0.3 * b} /></>}
        </g>
      );
    })}
  </g>
);

/** the hill fort of Dhayah: a rocky hill with a small square fort and a round tower on top.
 *  breach 0..1 opens a gap, white 0..1 raises a white cloth, blown 0..1 replaces it with a dust cloud, dark for night */
export const HillFort: React.FC<{ x: number; y: number; s?: number; f: number; breach?: number; white?: number; blown?: number; dark?: number; hit?: number }> = ({ x, y, s = 1, f, breach = 0, white = 0, blown = 0, dark = 0, hit = 0 }) => {
  const rock = mix('#9A6A48', '#1a0f2e', dark), c = mix('#D2AE80', '#1a0f2e', dark);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-900,0 C-760,-80 -620,-240 -470,-330 C-380,-420 -260,-470 -140,-480 C0,-500 120,-470 220,-420 C380,-330 560,-180 760,-60 L900,0 Z" fill={rock} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d="M220,-420 C380,-330 560,-180 760,-60 L900,0 L300,0 Z" fill={sh(rock, 0.3)} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-700 + i * 160},${-60 - rnd(i) * 200} l60,-40 l50,30`} stroke={sh(rock, 0.45)} strokeWidth={6} fill="none" />)}
      {/* the zigzag path up */}
      <path d="M-520,0 L-300,-150 L-420,-260 L-200,-380 L-120,-470" stroke={lt(rock, 0.3)} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="30 18" />
      {blown < 0.6 && <g transform="translate(-60,-470)" opacity={clamp(1 - blown * 1.6)}>
        <path d={`M-220,0 L-220,-230 L${-30 - breach * 40},-230 L${-10},${-230 + breach * 120} L${30 + breach * 40},-230 L180,-230 L180,0 Z`} fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
        <rect x={100} y={-230} width={80} height={230} fill={sh(c)} />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-214 + i * 50},-230 l6,-26 l16,0 l6,26 Z`} fill={c} stroke={LN} strokeWidth={3} />)}
        <g transform="translate(180,0)"><rect x={-70} y={-380} width={140} height={380} rx={40} fill={c} stroke={LN} strokeWidth={5} /><rect x={20} y={-380} width={50} height={380} fill={sh(c)} />{[-56, -20, 16].map((cx, i) => <path key={i} d={`M${cx},-380 l6,-26 l16,0 l6,26 Z`} fill={c} stroke={LN} strokeWidth={3} />)}<rect x={-10} y={-300} width={20} height={40} fill="#3A2A1A" /></g>
        <path d="M-150,0 L-150,-110 Q-110,-150 -70,-110 L-70,0 Z" fill="#4A3020" stroke={LN} strokeWidth={4} />
        {white > 0.01 && <g transform={`translate(-150,${-230 - white * 150})`}><rect x={-4} y={-20} width={8} height={200} fill="#5A3A2A" /><path d={`M0,-20 Q50,${-30 + Math.sin(f / 5) * 10} 110,${-14 + Math.sin(f / 6) * 8} L110,${50 + Math.sin(f / 6) * 8} Q50,${40 + Math.sin(f / 5) * 10} 0,50 Z`} fill="#F7F4EC" stroke={LN} strokeWidth={3} /></g>}
        {hit > 0.01 && hit < 1 && <g opacity={1 - hit}>{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-100 + rnd(i + 7) * 280} cy={-200 - hit * 140 - i * 20} r={40 + hit * 90} fill="#E9DCC4" opacity={0.6} />)}</g>}
      </g>}
      {blown > 0.01 && Array.from({ length: 10 }, (_, i) => <circle key={'b' + i} cx={-60 + (rnd(i * 2.1) - 0.5) * 500 * blown} cy={-560 - rnd(i * 1.3) * 500 * blown} r={80 + blown * 200 * rnd(i + 3)} fill={i % 3 ? '#D8C4A4' : '#8A7A70'} opacity={0.7 * clamp(1.6 - blown)} />)}
    </g>
  );
};

/** the British flag on a pole (red field, union in the corner) */
export const UKFlag: React.FC<{ x: number; y: number; h?: number; f: number }> = ({ x, y, h = 200, f }) => {
  const w = 160, fh = 96, wv = (i: number) => Math.sin(f / 5 + i) * 9;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-6} y={-h} width={12} height={h + 200} fill="#5A3A2A" stroke={LN} strokeWidth={3} />
      <path d={`M0,${-h} Q${w / 2},${-h + wv(1)} ${w},${-h + wv(2)} L${w},${-h + fh + wv(2)} Q${w / 2},${-h + fh + wv(1)} 0,${-h + fh} Z`} fill="#C8102E" stroke={LN} strokeWidth={3} />
      <rect x={0} y={-h} width={70} height={46} fill="#2B3A67" stroke={LN} strokeWidth={2} />
      <path d={`M0,${-h} L70,${-h + 46} M70,${-h} L0,${-h + 46}`} stroke="#F4F0E6" strokeWidth={7} />
      <path d={`M35,${-h} v46 M0,${-h + 23} h70`} stroke="#F4F0E6" strokeWidth={11} />
      <path d={`M35,${-h} v46 M0,${-h + 23} h70`} stroke="#C8102E" strokeWidth={6} />
    </g>
  );
};

/** the treaty flag of 1820: a red rectangle inside a white border; up 0..1 raises it */
export const TreatyFlag: React.FC<{ x: number; y: number; h?: number; f: number; s?: number; up?: number }> = ({ x, y, h = 300, f, s = 1, up = 1 }) => {
  const w = 220, fh = 140, top = -h + (1 - up) * (h - fh - 10), wv = (i: number) => Math.sin(f / 6 + i * 0.9) * 12;
  const d = (inset: number) => `M${inset},${top + inset + wv(0) * 0.2} Q${w / 2},${top + inset + wv(1)} ${w - inset},${top + inset + wv(2)} L${w - inset},${top + fh - inset + wv(2)} Q${w / 2},${top + fh - inset + wv(1)} ${inset},${top + fh - inset + wv(0) * 0.2} Z`;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-7} y={-h - 10} width={14} height={h + 10} fill="#5A3A2A" stroke={LN} strokeWidth={3} />
      <circle cx={0} cy={-h - 14} r={11} fill="#E8B84A" stroke={LN} strokeWidth={3} />
      <path d={d(0)} fill="#F7F4EC" stroke={LN} strokeWidth={4} />
      <path d={d(26)} fill="#C8102E" />
    </g>
  );
};

/** a mortar on its bed; fire 0..1 flashes */
export const Mortar: React.FC<{ x: number; y: number; s?: number; fire?: number }> = ({ x, y, s = 1, fire = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-110} y={-50} width={220} height={60} fill="#6A4A30" stroke={LN} strokeWidth={5} />
    <path d="M-60,-40 L-80,-170 L40,-200 L60,-40 Z" fill="#2E2A30" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
    <ellipse cx={-20} cy={-188} rx={64} ry={20} fill="#141018" stroke={LN} strokeWidth={4} transform="rotate(-12 -20 -188)" />
    {fire > 0.01 && fire < 1 && <><circle cx={-20} cy={-230} r={60 + fire * 140} fill="#FFF0C0" opacity={(1 - fire) * 0.9} /><circle cx={-20} cy={-300 - fire * 200} r={90 + fire * 200} fill="#E9E2DA" opacity={(1 - fire) * 0.6} /></>}
  </g>
);

/** a shell flying in an arc from (x0,y0) to (x1,y1); t 0..1; bursts at the end */
export const ShellArc: React.FC<{ x0: number; y0: number; x1: number; y1: number; t: number; h?: number }> = ({ x0, y0, x1, y1, t, h = 700 }) => {
  if (t <= 0) return null;
  const p = Math.min(t, 1), x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * h;
  const b = clamp((t - 1) / 0.4);
  return (
    <g>
      {t < 1 && <><path d={`M${x0},${y0} Q${(x0 + x) / 2},${Math.min(y0, y) - h * 0.6 * p} ${x},${y}`} stroke="#FFF4DC" strokeWidth={5} strokeDasharray="14 18" fill="none" opacity={0.5} /><circle cx={x} cy={y} r={18} fill="#1A1216" stroke="#FFD98A" strokeWidth={4} /></>}
      {b > 0 && b < 1 && <><circle cx={x1} cy={y1} r={60 + b * 220} fill="#FFE6A8" opacity={(1 - b) * 0.85} /><circle cx={x1} cy={y1 - 80} r={80 + b * 260} fill="#C8B8A8" opacity={(1 - b) * 0.6} /></>}
    </g>
  );
};

/** a 24-pounder ship's gun on a wooden sledge, ropes forward; roll moves the rollers */
export const BigGun: React.FC<{ x: number; y: number; s?: number; roll?: number; ropes?: boolean }> = ({ x, y, s = 1, roll = 0, ropes = true }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-200, 0, 200].map((rx, i) => <g key={i} transform={`translate(${rx},10) rotate(${roll * 57})`}><circle r={34} fill="#7A5A3A" stroke={LN} strokeWidth={4} /><path d="M-30,0 L30,0" stroke={LN} strokeWidth={4} /></g>)}
    <rect x={-300} y={-60} width={600} height={50} fill="#8A5A36" stroke={LN} strokeWidth={5} />
    <path d="M-260,-80 L300,-110 Q330,-112 330,-90 Q330,-68 300,-70 L-260,-30 Q-320,-40 -320,-55 Q-320,-72 -260,-80 Z" fill="#2E2A30" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-240,-74 L290,-100" stroke="#6A6470" strokeWidth={6} opacity={0.7} />
    {[-160, 40, 200].map((bx, i) => <rect key={i} x={bx} y={-96 + i * -4} width={14} height={60} fill="#1A161C" />)}
    {ropes && [0, 1].map((i) => <path key={i} d={`M300,${-40 + i * 20} Q520,${-10 + i * 30} 760,${-140 + i * 40}`} stroke="#B8955A" strokeWidth={9} fill="none" />)}
  </g>
);

/** a clay water jar; empty shows a dry rim */
export const Jar: React.FC<{ x: number; y: number; s?: number; tip?: number }> = ({ x, y, s = 1, tip = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${tip})`}>
    <path d="M-60,0 C-110,-60 -100,-170 -40,-200 L-34,-240 L34,-240 L40,-200 C100,-170 110,-60 60,0 Z" fill="#B8724A" stroke={LN} strokeWidth={5} />
    <path d="M30,-196 C80,-160 86,-60 50,-6" stroke="#8A4E30" strokeWidth={16} fill="none" />
    <ellipse cx={0} cy={-240} rx={36} ry={10} fill="#3A2016" stroke={LN} strokeWidth={3} />
  </g>
);

/** a closed book standing at an angle, with a title on its cover */
export const Book: React.FC<{ x: number; y: number; s?: number; title: string; sub?: string; cover?: string; ink?: string; old?: boolean; rot?: number }> = ({ x, y, s = 1, title, sub, cover = '#1E3A5A', ink = '#F2D06A', old, rot = -4 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    <rect x={-300} y={-440} width={600} height={440} rx={12} fill={sh(cover, 0.35)} stroke={LN} strokeWidth={6} transform="translate(26,18)" />
    <rect x={-300} y={-440} width={600} height={440} rx={12} fill={cover} stroke={LN} strokeWidth={6} />
    <rect x={-300} y={-440} width={44} height={440} fill={sh(cover, 0.3)} />
    <rect x={-240} y={-410} width={510} height={380} rx={6} fill="none" stroke={ink} strokeWidth={old ? 6 : 3} opacity={0.8} />
    {title.split('|').map((ln, i, a) => <text key={i} x={15} y={-260 + i * 64 - (a.length - 1) * 20} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={50} fill={ink}>{ln}</text>)}
    {sub && <text x={15} y={-80} textAnchor="middle" fontFamily="Fraunces" fontWeight={600} fontStyle="italic" fontSize={34} fill={ink} opacity={0.85}>{sub}</text>}
    {old && Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-200 + rnd(i) * 420} cy={-400 + rnd(i + 9) * 360} r={8 + rnd(i + 3) * 14} fill="#000" opacity={0.12} />)}
  </g>
);

/** a wooden box of old letters; open 0..1 lifts the lid and fans the letters */
export const Archive: React.FC<{ x: number; y: number; s?: number; open?: number; f: number }> = ({ x, y, s = 1, open = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-360} y={-260} width={720} height={260} fill="#7A4E32" stroke={LN} strokeWidth={6} />
    <rect x={160} y={-260} width={200} height={260} fill="#5E3A24" />
    {Array.from({ length: 7 }, (_, i) => { const a = (i - 3) * 9 * open; return <g key={i} transform={`translate(${-240 + i * 80},${-250 - open * 60}) rotate(${a + Math.sin(f / 30 + i) * 1.5})`}><rect x={-60} y={-220} width={120} height={230} fill={i % 2 ? '#F2E6CC' : '#EADCBC'} stroke={LN} strokeWidth={3} />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M-44,${-190 + j * 34} h${60 + rnd(i + j) * 28}`} stroke="#6A5A4A" strokeWidth={4} />)}<circle cx={30} cy={-30} r={12} fill="#A8202E" /></g>; })}
    <g transform={`translate(-360,-260) rotate(${-open * 70})`}><rect x={0} y={-30} width={720} height={40} fill="#8A5A3A" stroke={LN} strokeWidth={5} /></g>
    <rect x={-40} y={-200} width={80} height={50} rx={8} fill="#C9A24A" stroke={LN} strokeWidth={4} />
  </g>
);

// ---------- the local map ----------
const LPINS: Record<string, [number, number, string]> = {
  rak: [0, 0, 'Ras al-Khaimah'], rams: [330, -560, 'Rams'], dhayah: [620, -470, 'Dhayah'], hamra: [-520, 520, 'Jazirat al-Hamra'], land: [-220, 230, 'Landing'],
};
const LROUTES: Record<string, string> = {
  land: 'M-900,420 C-600,380 -350,300 -220,230',
  march: 'M330,-560 C430,-560 540,-520 620,-470',
  inland: 'M0,0 C200,-200 400,-380 620,-470',
};
/** coast from Jazirat al-Hamra to Rams with the creek, palm gardens and the mountains */
export const LocalMap: React.FC<{ f: number; pins?: Record<string, number>; routes?: Record<string, number>; ships?: number }> = ({ f, pins = {}, routes = {}, ships = 0 }) => (
  <g>
    <rect x={-3000} y={-2000} width={6000} height={4000} fill="#2FA3B5" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-1900 + (i % 4) * 420 + Math.sin(f / 30 + i) * 20},${-600 + Math.floor(i / 4) * 420} q30,-12 60,0 t60,0`} stroke="#7ED6DE" strokeWidth={6} fill="none" />)}
    <path d="M-900,2000 L-900,900 C-760,600 -520,420 -300,280 C-160,180 -60,60 30,-40 C140,-180 240,-380 340,-600 C400,-760 440,-900 480,-2000 L3000,-2000 L3000,2000 Z" fill="#E6C48A" stroke="#B98A55" strokeWidth={8} />
    <path d="M-60,40 C-140,10 -200,-40 -240,-120 C-180,-60 -100,-20 -20,0 Z" fill="#2FA3B5" stroke="#B98A55" strokeWidth={5} />
    {Array.from({ length: 22 }, (_, i) => <circle key={'p' + i} cx={120 + (i % 6) * 120 + rnd(i) * 60} cy={-200 + Math.floor(i / 6) * 160 + rnd(i + 3) * 60} r={36} fill="#5E8A4A" stroke="#3E6A34" strokeWidth={4} />)}
    <path d="M900,2000 L1000,600 L1200,300 L1300,-200 L1450,-600 L1500,-2000 L3000,-2000 L3000,2000 Z" fill="#B88A60" stroke="#8A5A3A" strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <path key={'m' + i} d={`M${1050 + i * 70},${500 - i * 260} l120,-160 l120,160`} fill="none" stroke="#8A5A3A" strokeWidth={8} />)}
    <text x={1300} y={900} fontFamily="Fraunces" fontWeight={900} fontSize={70} fill="#8A5A3A" opacity={0.8} letterSpacing={8} transform="rotate(-70 1300 900)">HAJAR MOUNTAINS</text>
    <text x={-1500} y={-200} fontFamily="Fraunces" fontWeight={600} fontStyle="italic" fontSize={70} fill="#EFFFF9">The Gulf</text>
    {Array.from({ length: ships }, (_, i) => <g key={'s' + i} transform={`translate(${-700 - (i % 4) * 230 + Math.sin(f / 20 + i) * 8},${-120 + Math.floor(i / 4) * 200 + (i % 2) * 60})`}><path d="M-50,0 L50,0 L36,22 L-36,22 Z" fill="#2A2226" stroke={LN} strokeWidth={3} /><path d="M0,0 L0,-80 M-30,-60 L30,-60 M-26,-30 L26,-30" stroke="#F6EBD2" strokeWidth={8} /></g>)}
    {Object.entries(routes).map(([k, v]) => v > 0.01 && LROUTES[k] ? <path key={k} d={LROUTES[k]} fill="none" stroke={k === 'land' ? '#FFF4DC' : '#C8102E'} strokeWidth={14} strokeLinecap="round" pathLength={1000} style={{ strokeDasharray: `${v * 1000} 1000` } as any} /> : null)}
    {Object.entries(pins).map(([k, v]) => v > 0.01 && LPINS[k] ? <g key={k} transform={`translate(${LPINS[k][0]},${LPINS[k][1]}) scale(${v})`}><path d="M0,0 C-40,-60 -40,-110 0,-110 C40,-110 40,-60 0,0 Z" fill={k === 'dhayah' ? '#C8102E' : '#2E6B55'} stroke={LN} strokeWidth={5} /><circle cx={0} cy={-76} r={14} fill="#FFF4DC" /><text x={k === 'hamra' ? 60 : 60} y={-60} fontFamily="Fraunces" fontWeight={900} fontSize={66} fill="#2a1420" stroke="#FFF4DC" strokeWidth={10} paintOrder="stroke">{LPINS[k][2]}</text></g> : null)}
  </g>
);
