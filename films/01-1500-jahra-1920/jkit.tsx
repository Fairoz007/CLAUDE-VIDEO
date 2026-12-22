// The Battle of Jahra 1920: this story's own cast and sets, in the kit's manner (dark outline, flat fill, one darker side,
// one light edge). Cast (registered into bbkit's BC so look('salim') works in every template): Mubarak, Jaber, Salim,
// Ahmad Al-Jaber, Faisal al-Duwaish, Duaij, Dhari bin Tawalah, Mubarak bin Dri'e, the envoy, the scholar, the secretary,
// a British officer, divers, merchants, boys; kw0.. Kuwaiti men (ghutra), ik0.. Ikhwan fighters (white turban, no agal).
// Sets: the Red Fort of Jahra (square mud walls, four round corner towers, a gate, gun slits that flash), the third
// wall of Kuwait town (towers, a gate, rising course by course), a plain green banner, a biplane, falling leaflets,
// a wall clock face, a mud pit, baskets, and the Kuwait-Najd map overlay (pins, routes, the 1913 and 1922 areas).
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN } from './gulfkit';
import { BC } from './bbkit';

const dk = (c: string, k = 0.28) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.32) => mix(c, '#fff8ea', k);
const SKIN = ['#C98A62', '#B87D55', '#D49A70', '#A8714C', '#E2A882', '#9A6440'];
const ROBE = ['#F4F0E6', '#EDE6D6', '#E2D6BC', '#F7F3EA', '#D9CDB4'];

export const kw = (i: number): Look => ({ skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ROBE[i % ROBE.length], trim: ROBE[(i + 2) % ROBE.length], bottom: ROBE[(i + 1) % ROBE.length], hat: 'ghutra', hatColor: ['#F4F0E6', '#C84A4A', '#F4F0E6', '#EDE6D6'][i % 4], beard: rnd(i * 3.1) > 0.35, mustache: true, seed: 600 + i });
export const ik = (i: number): Look => ({ skin: SKIN[(i + 3) % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#EAE2D0', '#DCD2BC'][i % 3], trim: '#C9BFA6', bottom: '#EAE2D0', hat: 'massar', hatColor: '#F7F3EA', beard: true, mustache: true, seed: 640 + i });
export const JC: Record<string, Look> = {
  mubarak: { skin: '#C98A62', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#6A4426', trim: '#E8B84A', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 701 },
  jaber: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#3A2A22', trim: '#E8B84A', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 702 },
  salim: { skin: '#B87D55', hair: 'short', hairColor: '#2A1A12', outfit: 'coat', top: '#2E2620', trim: '#D8A83A', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F7F3EA', beard: true, mustache: true, seed: 703 },
  ahmadj: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#5A4A3A', trim: '#E8B84A', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#C84A4A', mustache: true, goatee: true, seed: 704 },
  duwaish: { skin: '#A8714C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E2D6BC', trim: '#8A6A3A', bottom: '#EAE2D0', hat: 'massar', hatColor: '#F7F3EA', beard: true, mustache: true, seed: 705 },
  duaij: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#4A3A2A', trim: '#C9A24A', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', mustache: true, beard: true, seed: 706 },
  dhari: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#7A5A3A', trim: '#C9A24A', bottom: '#EDE6D6', hat: 'ghutra', hatColor: '#C84A4A', beard: true, mustache: true, seed: 707 },
  dri: { skin: '#9A6440', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#5A4A32', trim: '#C9A24A', bottom: '#EDE6D6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 708 },
  envoy: { skin: '#A8714C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#B8AE96', bottom: '#F4F0E6', hat: 'massar', hatColor: '#F7F3EA', beard: true, mustache: true, seed: 709 },
  scholar: { skin: '#C98A62', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#F7F3EA', trim: '#8A7A5A', bottom: '#F7F3EA', hat: 'massar', hatColor: '#FFFFFF', beard: true, mustache: true, seed: 710 },
  secretary: { skin: '#D49A70', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E9DDC4', trim: '#9A8A6A', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', mustache: true, glasses: true, seed: 711 },
  brit: { skin: '#EDBD96', hair: 'short', hairColor: '#5A3A22', outfit: 'coat', top: '#B89A6A', trim: '#6A4A2A', bottom: '#8A7450', shoe: '#3A2A1A', hat: 'helmet', hatColor: '#D8C8A0', mustache: true, seed: 712 },
  brit2: { skin: '#E8B48E', hair: 'short', hairColor: '#2A1A12', outfit: 'coat', top: '#1E2A4A', trim: '#E8B84A', bottom: '#1E2A4A', shoe: '#1A1210', hat: 'boater', hatColor: '#F4F0E6', mustache: true, seed: 713 },
  diver: { skin: '#9A6440', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#2E4A6E', trim: '#F4F0E6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#E9DDC4', mustache: true, seed: 714 },
  merchant: { skin: '#D49A70', hair: 'short', hairColor: '#3A2A22', outfit: 'coat', top: '#3A4A5A', trim: '#E8B84A', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 715 },
  boy: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E9DDC4', trim: '#C9B07A', bottom: '#E9DDC4', hat: 'massar', hatColor: '#F4F0E6', child: true, seed: 716 },
  boy2: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#D9C7A0', trim: '#A88A5A', bottom: '#D9C7A0', hat: 'none', child: true, seed: 717 },
  sailor: { skin: '#A8714C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#8A3A2E', trim: '#F4F0E6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#C9A24A', mustache: true, beard: true, seed: 718 },
  visitor: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F7F3EA', trim: '#E2D6BC', bottom: '#F7F3EA', hat: 'ghutra', hatColor: '#F7F3EA', mustache: true, seed: 719 },
};
for (let i = 0; i < 24; i++) { JC['kw' + i] = kw(i); JC['ik' + i] = ik(i); }
Object.assign(BC, JC);

/** the Red Fort of Jahra, base on y: a long low front wall of red mud with a gate, round towers at the two front corners
 *  and two smaller towers behind. build 0..1 raises the walls course by course; gate 0 shut .. 1 open; flash 0..1 makes
 *  the gun slits fire in turn; dark 0..1 for night; men n: heads and rifles on the parapet; today: cleaner, paler mud. */
export const RedFort: React.FC<{ x: number; y: number; s?: number; f?: number; build?: number; gate?: number; flash?: number; dark?: number; men?: number; today?: boolean }> = ({ x, y, s = 1, f = 0, build = 1, gate = 0, flash = 0, dark = 0, men = 0, today }) => {
  const c = mix(today ? '#C98A64' : '#B8704E', '#1a0f2e', dark * 0.65), sd = dk(c), li = lt(c, 0.25);
  const H = 380 * build, TH = 560 * build;
  const tower = (tx: number, h: number, w = 130) => <g transform={`translate(${tx},0)`}>
    <path d={`M${-w},0 L${-w + 14},${-h} Q0,${-h - 40} ${w - 14},${-h} L${w},0 Z`} fill={c} stroke={LN} strokeWidth={6} />
    <path d={`M${w * 0.35},0 L${w * 0.4},${-h - 8} Q${w * 0.7},${-h - 20} ${w - 14},${-h} L${w},0 Z`} fill={sd} />
    <path d={`M${-w + 14},${-h} Q0,${-h - 40} ${w - 14},${-h}`} stroke={li} strokeWidth={8} fill="none" />
    {build > 0.8 && [-h * 0.45, -h * 0.75].map((yy, i) => <rect key={i} x={-12} y={yy} width={24} height={50} rx={8} fill="#3A2218" />)}
  </g>;
  const slits = [-480, -330, 330, 480];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {build > 0.05 && <>{tower(-560, TH * 0.8, 100)}{tower(560, TH * 0.78, 100)}</>}
      <rect x={-700} y={-H} width={1400} height={H} fill={c} stroke={LN} strokeWidth={6} />
      <rect x={-700} y={-H} width={1400} height={30 * build} fill={li} opacity={0.5} />
      {Array.from({ length: Math.floor(10 * build) }, (_, i) => <path key={'c' + i} d={`M-700,${-i * 38} L700,${-i * 38}`} stroke={sd} strokeWidth={3} opacity={0.35} />)}
      {build > 0.9 && Array.from({ length: 24 }, (_, i) => <path key={'cr' + i} d={`M${-690 + i * 58},${-H} l12,-30 l22,0 l12,30 Z`} fill={c} stroke={LN} strokeWidth={3} />)}
      {build > 0.9 && slits.map((sx, i) => <g key={'s' + i}><rect x={sx - 8} y={-H + 70} width={16} height={46} fill="#2A1810" />
        {flash > 0 && ((f + i * 13) % 34) < 5 && <><circle cx={sx} cy={-H + 92} r={34} fill="#FFE08A" opacity={0.9} /><Glow x={sx} y={-H + 92} r={140} color="#FFC04A" o={0.5} /></>}</g>)}
      {build > 0.6 && <><path d="M-120,0 L-120,-250 Q0,-320 120,-250 L120,0 Z" fill="#3A2218" stroke={LN} strokeWidth={6} />
        <g transform={`translate(-120,0) scale(${1 - gate * 0.75},1)`}><path d="M0,0 L0,-250 Q60,-292 120,-292 L120,0 Z" fill="#6A3E24" stroke={LN} strokeWidth={4} />{[40, 85].map((bx) => <rect key={bx} x={bx} y={-230} width={10} height={210} fill="#4A2A16" />)}</g>
        <g transform="translate(120,0) scale(-1,1)"><g transform={`scale(${1 - gate * 0.75},1)`}><path d="M0,0 L0,-250 Q60,-292 120,-292 L120,0 Z" fill="#6A3E24" stroke={LN} strokeWidth={4} /></g></g></>}
      {build > 0.05 && <>{tower(-700, TH)}{tower(700, TH * 0.96)}</>}
      {men > 0 && build > 0.9 && Array.from({ length: men }, (_, i) => { const mx = -600 + (i + 0.5) * (1200 / men); const bob = Math.sin(f / 14 + i * 1.7) * 6; return <g key={'m' + i} transform={`translate(${mx},${-H - 34 + bob})`}><circle r={30} fill="#B87D55" stroke={LN} strokeWidth={4} /><path d="M-36,-6 Q0,-50 36,-6 L40,20 L-40,20 Z" fill={i % 3 === 1 ? '#C84A4A' : '#F4F0E6'} stroke={LN} strokeWidth={4} /><path d={`M20,10 L${120 + (i % 2) * 20},${-40 - (i % 3) * 14}`} stroke="#3A2416" strokeWidth={10} strokeLinecap="round" />{flash > 0 && ((f + i * 19) % 40) < 4 && <circle cx={130} cy={-48} r={24} fill="#FFE08A" />}</g>; })}
      {dark > 0.4 && [-300, 300].map((wx, i) => <rect key={'w' + i} x={wx} y={-H + 160} width={26} height={40} fill="#FFD98A" opacity={0.6} />)}
    </g>
  );
};

/** the third wall of Kuwait town, across x0..x1 at base y: mud and stone with round towers every gap; a gate at gx.
 *  build 0..1 raises it (h scales); open 0..1 the gate leaves; dark for night; lit lamps at the gate. */
export const TownWall: React.FC<{ x0?: number; x1?: number; y: number; build?: number; gap?: number; gx?: number | null; open?: number; dark?: number; f?: number; lit?: number }> = ({ x0 = -2600, x1 = 2600, y, build = 1, gap = 900, gx = 0, open = 1, dark = 0, f = 0, lit = 0 }) => {
  const c = mix('#C9A274', '#1a0f2e', dark * 0.65), sd = dk(c), li = lt(c, 0.3);
  const h = 300 * build;
  const towers: number[] = [];
  for (let tx = x0 + gap / 2; tx < x1; tx += gap) if (gx === null || Math.abs(tx - gx) > 320) towers.push(tx);
  return (
    <g transform={`translate(0,${y})`}>
      <rect x={x0} y={-h} width={x1 - x0} height={h} fill={c} stroke={LN} strokeWidth={6} />
      <rect x={x0} y={-h} width={x1 - x0} height={24 * build} fill={li} opacity={0.55} />
      {Array.from({ length: Math.floor(8 * build) }, (_, i) => <path key={i} d={`M${x0},${-i * 36} L${x1},${-i * 36}`} stroke={sd} strokeWidth={3} opacity={0.3} />)}
      {build > 0.4 && Array.from({ length: Math.floor((x1 - x0) / 120) }, (_, i) => <rect key={'h' + i} x={x0 + 40 + i * 120} y={-h * 0.55} width={14} height={28} fill="#3A2A1A" opacity={0.7} />)}
      {towers.map((tx, i) => <g key={'t' + i} transform={`translate(${tx},0)`}><path d={`M-110,0 L-98,${-h - 120 * build} Q0,${-h - 170 * build} 98,${-h - 120 * build} L110,0 Z`} fill={c} stroke={LN} strokeWidth={6} /><path d={`M40,0 L44,${-h - 128 * build} Q80,${-h - 140 * build} 98,${-h - 120 * build} L110,0 Z`} fill={sd} />{build > 0.7 && <rect x={-10} y={-h - 40} width={20} height={40} rx={6} fill="#3A2A1A" />}</g>)}
      {gx !== null && build > 0.5 && <g transform={`translate(${gx},0)`}>
        <rect x={-260} y={-h - 160} width={520} height={h + 160} fill={c} stroke={LN} strokeWidth={6} /><rect x={150} y={-h - 160} width={110} height={h + 160} fill={sd} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-250 + i * 56},${-h - 160} l10,-26 l24,0 l10,26 Z`} fill={c} stroke={LN} strokeWidth={3} />)}
        <path d="M-120,0 L-120,-260 Q0,-330 120,-260 L120,0 Z" fill="#3A2A1A" stroke={LN} strokeWidth={6} />
        <g transform={`translate(-120,0) scale(${1 - open * 0.8},1)`}><path d="M0,0 L0,-260 Q60,-302 120,-302 L120,0 Z" fill="#7A4E2E" stroke={LN} strokeWidth={4} /></g>
        <g transform="translate(120,0) scale(-1,1)"><g transform={`scale(${1 - open * 0.8},1)`}><path d="M0,0 L0,-260 Q60,-302 120,-302 L120,0 Z" fill="#7A4E2E" stroke={LN} strokeWidth={4} /></g></g>
        {lit > 0 && [-190, 190].map((lx, i) => <g key={i}><circle cx={lx} cy={-300} r={16} fill="#FFD98A" /><Glow x={lx} y={-300} r={160 + Math.sin(f / 6 + i) * 10} color="#FFB04A" o={0.45 * lit} /></g>)}
      </g>}
    </g>
  );
};

/** a plain green banner on a pole (no writing), waving; base of the pole at (x, y) */
export const Banner: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; color?: string }> = ({ x, y, s = 1, f, seed = 1, color = '#2F6B3A' }) => {
  const w = (k: number) => Math.sin(f / 6 + seed + k) * 16;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-6} y={-520} width={12} height={520} fill="#6A4A2A" stroke={LN} strokeWidth={3} />
      <path d={`M6,-510 Q90,${-500 + w(0)} 180,${-510 + w(1)} L180,${-370 + w(1)} Q90,${-360 + w(0)} 6,-370 Z`} fill={color} stroke={LN} strokeWidth={4} />
      <path d={`M6,-480 Q90,${-470 + w(0)} 180,${-480 + w(1)}`} stroke={lt(color, 0.35)} strokeWidth={6} fill="none" />
    </g>
  );
};

/** a biplane of 1920, flying right (dir 1); props spin */
export const Biplane: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1 }> = ({ x, y, s = 1, f, dir = 1 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 12) * 10}) scale(${s * dir},${s})`}>
    <rect x={-260} y={-120} width={420} height={26} rx={10} fill="#C9B88A" stroke={LN} strokeWidth={5} />
    <rect x={-260} y={-10} width={420} height={26} rx={10} fill="#B8A678" stroke={LN} strokeWidth={5} />
    {[-200, 100].map((sx) => <path key={sx} d={`M${sx},-94 L${sx},-10`} stroke={LN} strokeWidth={6} />)}
    <path d="M-340,-40 Q-100,-90 230,-60 L260,-30 Q-100,20 -340,-10 Z" fill="#8A9A6A" stroke={LN} strokeWidth={6} />
    <path d="M-340,-40 L-400,-110 L-360,-110 L-300,-40 Z" fill="#7A8A5A" stroke={LN} strokeWidth={5} />
    <circle cx={-20} cy={-44} r={26} fill="#C8102E" stroke={LN} strokeWidth={4} /><circle cx={-20} cy={-44} r={15} fill="#F4F0E6" /><circle cx={-20} cy={-44} r={7} fill="#1E3A8A" />
    <circle cx={40} cy={-78} r={20} fill="#5A3A22" stroke={LN} strokeWidth={4} />
    <ellipse cx={266} cy={-44} rx={10} ry={70 * Math.abs(Math.cos(f * 1.3))} fill="#3A2A1A" opacity={0.7} />
    <path d="M-60,16 L-80,60 M80,16 L100,60" stroke={LN} strokeWidth={6} /><circle cx={-80} cy={64} r={16} fill="#2A1A12" /><circle cx={100} cy={64} r={16} fill="#2A1A12" />
  </g>
);

/** leaflets fluttering down from (x, y0) over t 0..1 */
export const Leaflets: React.FC<{ x: number; y0: number; f: number; t: number; n?: number; spread?: number }> = ({ x, y0, f, t, n = 18, spread = 900 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const tt = clamp(t * 1.4 - i * 0.03); if (tt <= 0) return null; const px = x + (rnd(i * 3.3) - 0.5) * spread * tt + Math.sin(f / 9 + i) * 40; const py = y0 + tt * (900 + rnd(i) * 500); return <g key={i} transform={`translate(${px},${py}) rotate(${Math.sin(f / 7 + i * 2) * 50})`}><rect x={-34} y={-24} width={68} height={48} fill="#F7F1E0" stroke={LN} strokeWidth={3} /><path d="M-22,-8 L22,-8 M-22,6 L14,6" stroke="#8A7A6A" strokeWidth={3} /></g>; })}</g>
);

/** a clock face, hands at h:m */
export const ClockFace: React.FC<{ x: number; y: number; r?: number; h: number; m: number }> = ({ x, y, r = 220, h, m }) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r + 24} fill="#6A4A2A" stroke={LN} strokeWidth={8} /><circle r={r} fill="#F7F1E0" stroke={LN} strokeWidth={6} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0,${-r + 14} L0,${-r + (i % 3 ? 34 : 54)}`} stroke={LN} strokeWidth={i % 3 ? 6 : 12} transform={`rotate(${i * 30})`} />)}
    <path d={`M0,0 L0,${-r * 0.5}`} stroke={LN} strokeWidth={16} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} />
    <path d={`M0,0 L0,${-r * 0.8}`} stroke={LN} strokeWidth={9} strokeLinecap="round" transform={`rotate(${m * 6})`} />
    <circle r={16} fill="#C8102E" stroke={LN} strokeWidth={4} />
  </g>
);

/** a basket of mud or stones, carried at the hand (0,0) */
export const Basket: React.FC<{ s?: number; load?: 'mud' | 'stone' }> = ({ s = 1, load = 'mud' }) => (
  <g transform={`scale(${s})`}>
    <path d="M-60,-10 L-46,60 L46,60 L60,-10 Z" fill="#B8925A" stroke={LN} strokeWidth={4} />
    {[0, 1, 2].map((i) => <path key={i} d={`M-55,${10 + i * 16} L55,${10 + i * 16}`} stroke="#8A6A3A" strokeWidth={3} />)}
    {load === 'mud' ? <ellipse cx={0} cy={-14} rx={58} ry={22} fill="#8A5E3A" stroke={LN} strokeWidth={3} /> : [-30, 4, 34].map((sx, i) => <circle key={i} cx={sx} cy={-16 - (i % 2) * 10} r={20} fill="#C9C0B0" stroke={LN} strokeWidth={3} />)}
  </g>
);

/** a spade held at the hand */
export const Spade: React.FC<{ rot?: number; s?: number }> = ({ rot = -20, s = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}><rect x={-6} y={-40} width={12} height={240} fill="#7A5A3A" stroke={LN} strokeWidth={3} /><path d="M-36,200 L36,200 L28,280 Q0,300 -28,280 Z" fill="#9AA0A8" stroke={LN} strokeWidth={4} /></g>
);

/** a small water bucket on a rope, full 0..1 */
export const Bucket: React.FC<{ x: number; y: number; s?: number; full?: number }> = ({ x, y, s = 1, full = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-400 L0,-110" stroke="#8A6A3A" strokeWidth={8} />
    <path d="M-70,-110 Q0,-150 70,-110" stroke={LN} strokeWidth={6} fill="none" />
    <path d="M-80,-100 L-62,40 L62,40 L80,-100 Z" fill="#7A5A3A" stroke={LN} strokeWidth={6} />
    {full > 0.02 && <ellipse cx={0} cy={-96 + (1 - full) * 120} rx={74 - (1 - full) * 14} ry={14} fill="#5AB4C2" stroke={LN} strokeWidth={3} />}
  </g>
);

// ---------- the Kuwait-Najd map overlay (QMap coordinates: x = (lon - 50) * 400, y = -(lat - 26) * 400) ----------
export const JPINS: Record<string, [number, number, string, number?]> = {
  kuwait: [-808, -1348, 'KUWAIT TOWN'], jahra: [-936, -1336, 'JAHRA', -1], wafra: [-828, -1056, 'WAFRA', -1], subaihiya: [-840, -1172, 'SUBAIHIYA', -1],
  qaryat: [-1612, -620, "QARYAT AL-ULYA", -1], balbul: [-430, -660, 'KHOR BALBUL'], uqair: [80, 140, 'UQAIR'], riyadh: [-1320, 520, 'RIYADH', -1],
  basra: [-880, -1800, 'BASRA'], hamd: [-1150, -1000, 'HAMD', -1], zubair: [-1000, -1740, 'ZUBAIR', -1],
};
export const JROUTES: Record<string, [number, number][]> = {
  north: [[-1500, -500], [-1200, -800], [-900, -1000], [-828, -1056], [-840, -1172], [-900, -1290]],
  out: [[-808, -1348], [-870, -1345], [-936, -1336]],
  bay: [[-790, -1360], [-840, -1385], [-900, -1370], [-930, -1348]],
  south: [[-840, -1172], [-900, -900], [-1100, -500], [-1320, 520]],
  hamd: [[-808, -1348], [-1000, -1180], [-1150, -1000]],
};
// the area of the 1913 convention (rough, to the south as far as about 200 km) and the area left after 1922
const A1913 = 'M-1100,-1500 L-760,-1400 L-808,-1348 L-700,-1250 L-560,-960 L-420,-700 L-620,-640 L-1000,-760 L-1280,-1000 L-1260,-1360 Z';
const A1922 = 'M-1000,-1500 L-760,-1400 L-808,-1348 L-700,-1250 L-640,-1120 L-760,-1100 L-1000,-1130 L-1030,-1300 Z';
const pathOf = (pts: [number, number][]) => 'M' + pts.map((p) => p.join(',')).join(' L');
const lenOf = (pts: [number, number][]) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

export const JOverlay: React.FC<{ f: number; pins?: Record<string, number>; routes?: Record<string, number>; a1913?: number; a1922?: number; cut?: number; najd?: number; ts?: number }> = ({ f, pins = {}, routes = {}, a1913 = 0, a1922 = 0, cut = 0, najd = 0, ts = 1 }) => (
  <g>
    {najd > 0 && <g opacity={najd}><path d="M-3200,-500 L-1300,-900 L-700,-600 L-300,200 L-600,1600 L-3200,1800 Z" fill="#2F6B3A" opacity={0.22 + Math.sin(f / 10) * 0.05} /><text x={-1700} y={200} fontFamily="Alfa Slab One" fontSize={150 * ts} fill="#1E4A28" opacity={0.8}>NAJD</text></g>}
    {a1913 > 0 && <g opacity={a1913}><path d={A1913} fill="#C8102E" opacity={0.18} /><path d={A1913} fill="none" stroke="#C8102E" strokeWidth={12 * ts} strokeDasharray={`${40 * ts} ${26 * ts}`} /></g>}
    {cut > 0 && <path d={A1913} fill="#24093f" opacity={0.35 * cut} />}
    {a1922 > 0 && <g opacity={a1922}><path d={A1922} fill="#2E7A4A" opacity={0.45} stroke="#FFF2C8" strokeWidth={10 * ts} /></g>}
    {Object.entries(routes).map(([k, t]) => { const pts = JROUTES[k]; if (!pts || t <= 0) return null; const L = lenOf(pts); return <path key={k} d={pathOf(pts)} stroke={k === 'bay' ? '#FFF2C8' : '#C8102E'} strokeWidth={16 * ts} fill="none" strokeLinecap="round" strokeDasharray={`${L * t} ${L}`} />; })}
    {Object.entries(pins).map(([k, t]) => { const p = JPINS[k]; if (!p || t <= 0) return null; const side = p[3] ?? 1; return <g key={k} transform={`translate(${p[0]},${p[1]}) scale(${t * ts})`}><circle r={26} fill="#C8102E" stroke="#FFF2C8" strokeWidth={8} /><circle r={60 + Math.sin(f / 6) * 10} fill="none" stroke="#C8102E" strokeWidth={5} opacity={0.5} /><text x={side * 46} y={18} textAnchor={side > 0 ? 'start' : 'end'} fontFamily="Alfa Slab One" fontSize={64} fill="#2a1420" stroke="#FFF2C8" strokeWidth={10} paintOrder="stroke">{p[2]}</text></g>; })}
  </g>
);
