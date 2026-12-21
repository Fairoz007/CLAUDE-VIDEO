// Bu Darya: this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// The creature is never shown whole or with a face: hands, a shadow, two pearl eyes in fog.
import React from 'react';
import { clamp, frac, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { LN } from './gulfkit';

// ---------- cast ----------
const SKIN = ['#B87D55', '#A8704C', '#C98A62', '#8E5B40', '#9A6446', '#D49A70'];
const MASS = ['#2E5E7E', '#7C2E6B', '#2F6B55', '#B5473C', '#6A55A8', '#9A6B1F'];
export const BC: Record<string, Look> = {
  salim: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: '#E9E2D2', vest: '#3B466E', bottom: '#E9E2D2', seed: 41 },
  hamad: { skin: '#9A6446', hair: 'short', hairColor: '#DCD6CA', outfit: 'coat', top: '#E2CFA8', trim: '#C7B48A', bottom: '#E2CFA8', hat: 'massar', hatColor: '#2E5E7E', beard: true, mustache: true, seed: 42 },
  rashid: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#5A3A22', trim: '#E8B84A', bottom: '#F4F0E6', hat: 'massar', hatColor: '#8E2638', beard: true, mustache: true, seed: 43 },
  jumaa: { skin: '#8E5B40', hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: '#F2E6CC', vest: '#7C2E6B', bottom: '#F2E6CC', hat: 'massar', hatColor: '#E39A2B', mustache: true, seed: 44 },
  father: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: '#F2E6CC', vest: '#2E6B55', bottom: '#F2E6CC', hat: 'massar', hatColor: '#2F6B55', mustache: true, beard: true, seed: 45 },
  mother: { skin: '#BE8560', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#2A2430', bottom: '#1E1A26', hat: 'scarf', hatColor: '#15121C', seed: 46 },
  widow: { skin: '#A8704C', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#3A2A3A', bottom: '#241A26', hat: 'scarf', hatColor: '#1A1420', seed: 47 },
  obaid: { skin: '#8E5B40', hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: '#E9E2D2', vest: '#8C3B3B', bottom: '#E9E2D2', seed: 48 },
  old: { skin: '#A8704C', hair: 'short', hairColor: '#ECE6DA', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#6A55A8', beard: true, mustache: true, seed: 49 },
  grandson: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', child: true, hat: 'massar', hatColor: '#2E5E7E', seed: 50 },
  boy: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: '#E9E2D2', vest: '#3B466E', bottom: '#E9E2D2', child: true, seed: 51 },
};
/** divers and sailors of the dhow */
export const crew = (i: number): Look => ({ skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: i % 3 === 0 ? 'coat' : 'vest', top: ['#F2E6CC', '#E2CFA8', '#E9E2D2'][i % 3], trim: '#D9C7A0', vest: ['#2E6B55', '#7A4B2A', '#3B466E', '#8C3B3B'][i % 4], bottom: '#E9E2D2', hat: i % 2 ? 'massar' : 'none', hatColor: MASS[i % MASS.length], mustache: rnd(i * 3) > 0.35, beard: rnd(i * 5) > 0.7, seed: 60 + i });
/** women of Sur on the shore */
export const woman = (i: number): Look => ({ skin: SKIN[(i + 2) % SKIN.length], hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: ['#2A2430', '#7C2E6B', '#2E5E7E', '#3A2A3A'][i % 4], bottom: '#1E1A26', hat: 'scarf', hatColor: ['#15121C', '#E9A93A', '#2E6B55', '#B5473C'][i % 4], seed: 70 + i });

// ---------- the pearling dhow (big, side view) ----------
/** sail: 'full' | 'dead' | 'furled'; lit 0..1 lantern; tilt deg */
export const Sambuq: React.FC<{ x: number; y: number; s?: number; f: number; sail?: string; lit?: number; tilt?: number; dir?: 1 | -1; seed?: number; crew?: number }> = ({ x, y, s = 1, f, sail = 'full', lit = 0, tilt = 0, dir = 1, seed = 1, crew: n = 5 }) => {
  const bob = Math.sin(f / 17 + seed) * 8, rock = Math.sin(f / 21 + seed) * 2 + tilt;
  const belly = sail === 'full' ? 70 + Math.sin(f / 13) * 12 : 4 + Math.sin(f / 30) * 3;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rock}) scale(${s * dir},${s})`}>
      <path d="M-560,-120 L520,-110 L660,-300 L620,-110 Q360,110 -420,90 Q-540,40 -560,-120 Z" fill="#8C5A38" stroke={LN} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-540,-100 L560,-92" stroke="#D9B98A" strokeWidth={14} />
      <path d="M-500,-40 Q0,0 480,-40" stroke="#6E4428" strokeWidth={8} fill="none" />
      <path d="M-440,40 Q0,70 380,10" stroke="#6E4428" strokeWidth={6} fill="none" />
      {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${-380 + i * 150},${-122 + Math.sin(f / 9 + i) * 3})`}><circle cx={0} cy={-40} r={26} fill={SKIN[(i + seed) % SKIN.length]} stroke={LN} strokeWidth={4} />{i % 2 === 0 && <path d="M-28,-52 Q0,-88 28,-52 Z" fill={MASS[(i + seed) % MASS.length]} stroke={LN} strokeWidth={4} />}<path d="M-28,-14 Q0,-24 28,-14 L24,4 L-24,4 Z" fill="#F4F0E6" stroke={LN} strokeWidth={4} /></g>)}
      <rect x={-12} y={-980} width={24} height={880} fill="#5A3A2A" stroke={LN} strokeWidth={4} transform="rotate(6 0 -110)" />
      {sail === 'furled' ? <path d="M-460,-200 L240,-940" stroke="#E9DCC0" strokeWidth={34} strokeLinecap="round" /> :
        <path d={`M-460,-200 L240,-940 Q${120 + belly},-520 60,-150 Z`} fill={sail === 'dead' ? '#D8CDB4' : '#F6EBD2'} stroke={LN} strokeWidth={7} strokeLinejoin="round" />}
      <path d="M-460,-200 L240,-940" stroke="#5A3A2A" strokeWidth={14} />
      {lit > 0 && <g transform={`translate(420,${-190 + Math.sin(f / 12) * 4})`}><circle r={120} fill="#FFC870" opacity={0.25 * lit} /><rect x={-16} y={-26} width={32} height={44} rx={6} fill="#FFD98A" stroke={LN} strokeWidth={4} opacity={0.4 + 0.6 * lit} /></g>}
    </g>
  );
};

// ---------- deck pieces ----------
/** wooden gunwale seen from the deck: a thick plank on posts */
export const Rail: React.FC<{ y: number; x0?: number; x1?: number; h?: number; color?: string }> = ({ y, x0 = -2400, x1 = 2400, h = 150, color = '#7A4B2E' }) => (
  <g>
    {Array.from({ length: Math.round((x1 - x0) / 260) + 1 }, (_, i) => <rect key={i} x={x0 + i * 260} y={y} width={30} height={h} fill={mix(color, '#1a0f2e', 0.25)} stroke={LN} strokeWidth={4} />)}
    <rect x={x0} y={y - 26} width={x1 - x0} height={40} fill={color} stroke={LN} strokeWidth={6} />
    <path d={`M${x0},${y - 20} L${x1},${y - 20}`} stroke={mix(color, '#FFE6B0', 0.35)} strokeWidth={6} />
  </g>
);
export const Planks: React.FC<{ y: number; color?: string; tilt?: number }> = ({ y, color = '#9C6B45', tilt = 0 }) => (
  <g transform={`rotate(${tilt})`}>
    <rect x={-2600} y={y} width={5200} height={1600} fill={color} />
    {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M-2600,${y + 30 + i * i * 6} L2600,${y + 30 + i * i * 6}`} stroke={mix(color, '#1a0f2e', 0.25)} strokeWidth={4} />)}
  </g>
);
/** the main mast close by, with its (dead or full) sail and ropes */
export const MastNear: React.FC<{ x: number; y: number; f: number; sail?: string; ropes?: number }> = ({ x, y, f, sail = 'full', ropes = 0 }) => {
  const belly = sail === 'full' ? 120 + Math.sin(f / 14) * 20 : 10 + Math.sin(f / 40) * 4;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-30} y={-1500} width={60} height={1500} fill="#5A3A2A" stroke={LN} strokeWidth={6} />
      <rect x={-22} y={-1500} width={14} height={1500} fill="#7A5038" />
      {sail !== 'none' && <path d={`M-40,-1400 L700,-1150 Q${520 + belly},-700 620,-300 L40,-360 Z`} fill={sail === 'dead' ? '#CFC4AA' : '#F6EBD2'} stroke={LN} strokeWidth={7} opacity={0.95} />}
      {Array.from({ length: ropes }, (_, i) => <path key={i} d={`M${(i - (ropes - 1) / 2) * 120},-${300 + (i % 2) * 40} Q${(i - (ropes - 1) / 2) * 240},-${150 - Math.sin(f / 10 + i) * 10} ${(i - (ropes - 1) / 2) * 340},-20`} stroke="#C9A46A" strokeWidth={10} fill="none" />)}
    </g>
  );
};
/** drifting fog, o 0..1 */
export const Fog: React.FC<{ f: number; o?: number; y?: number; n?: number; seed?: number }> = ({ f, o = 1, y = -300, n = 12, seed = 1 }) => (
  <g opacity={o} style={{ mixBlendMode: 'screen' as any }}>
    {Array.from({ length: n }, (_, i) => { const xx = frac(f / (900 + i * 37) + rnd(i * 3 + seed)) * 5200 - 2600; return <ellipse key={i} cx={xx} cy={y + (rnd(i + seed) - 0.5) * 900} rx={600 + rnd(i * 7) * 500} ry={160 + rnd(i * 2) * 120} fill="#C9D3DC" opacity={0.28} />; })}
  </g>
);
/** rings spreading on still water: the call */
export const Rings: React.FC<{ x: number; y: number; f: number; t0?: number; n?: number; s?: number; color?: string }> = ({ x, y, f, t0 = 0, n = 4, s = 1, color = '#BFE0E6' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => { const ph = frac((f - t0) / 60 + i / n); return f < t0 ? null : <ellipse key={i} cx={0} cy={0} rx={60 + ph * 700} ry={14 + ph * 150} fill="none" stroke={color} strokeWidth={6 * (1 - ph)} opacity={0.8 * (1 - ph)} />; })}
  </g>
);
/** the creature at the rail: hands (0..1) grip at y, head rises (0..1), two pearl eyes */
export const Creature: React.FC<{ x: number; y: number; f: number; hands?: number; rise?: number; s?: number }> = ({ x, y, f, hands = 0, rise = 0, s = 1 }) => {
  const hand = (k: number, d: number) => {
    const up = clamp(hands * 2 - d);
    return (
      <g transform={`translate(${k * 330},${(1 - up) * 260}) scale(${k},1)`} opacity={up > 0 ? 1 : 0}>
        <path d="M-60,240 Q-70,60 -40,0 L40,0 Q70,60 60,240 Z" fill="#1A2A30" stroke={LN} strokeWidth={5} />
        {[-36, -12, 12, 36].map((fx, i) => <path key={i} d={`M${fx},4 Q${fx * 1.4},-70 ${fx * 1.7 + Math.sin(f / 9 + i) * 4},-40`} stroke="#1A2A30" strokeWidth={20} strokeLinecap="round" fill="none" />)}
        <path d="M-40,0 Q-50,-55 -62,-40 L-20,-46 Q-14,-55 0,-48 Q14,-55 20,-46 L62,-40 Q50,-55 40,0 Z" fill="#2C4A50" opacity={0.85} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`translate(0,${(1 - rise) * 520 + Math.sin(f / 20) * 8})`} opacity={rise > 0 ? 1 : 0}>
        <path d="M-200,300 Q-220,-120 0,-180 Q220,-120 200,300 Z" fill="#14222A" />
        {[-150, -80, 0, 70, 140].map((sx, i) => <path key={i} d={`M${sx},-150 Q${sx + Math.sin(f / 15 + i) * 20},40 ${sx - 10},220`} stroke="#2E5A48" strokeWidth={14} fill="none" opacity={0.8} />)}
        {[-60, 60].map((ex, i) => <g key={i}><circle cx={ex} cy={-40} r={46} fill="#EAF6F2" opacity={0.25} /><circle cx={ex} cy={-40} r={22 * (0.85 + Math.sin(f / 7) * 0.08)} fill="#F4FBF6" /><circle cx={ex + 4} cy={-44} r={7} fill="#FFFFFF" /></g>)}
      </g>
      {hand(-1, 0)}{hand(1, 0.6)}
    </g>
  );
};
/** legend picture of the whole creature in the sea: hunched, finned, seaweed hair, no face */
export const LegendBeast: React.FC<{ x: number; y: number; f: number; s?: number; o?: number }> = ({ x, y, f, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 25) * 14}) scale(${s})`} opacity={o}>
    <path d="M-420,200 Q-460,-360 -120,-560 Q0,-620 120,-560 Q460,-360 420,200 Z" fill="#17303A" stroke={LN} strokeWidth={8} />
    <path d="M-120,-560 Q0,-760 120,-560" fill="#17303A" stroke={LN} strokeWidth={8} />
    {[-1, 1].map((k) => <g key={k} transform={`scale(${k},1)`}><path d={`M380,-200 Q620,${-320 + Math.sin(f / 18) * 30} 700,${-120 + Math.sin(f / 18) * 30}`} stroke="#17303A" strokeWidth={70} strokeLinecap="round" fill="none" /><path d={`M640,${-200 + Math.sin(f / 18) * 30} l120,-120 l-20,150 l130,-40 l-110,110 Z`} fill="#2C4A50" stroke={LN} strokeWidth={5} /></g>)}
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-200 + i * 50},-600 Q${-220 + i * 50 + Math.sin(f / 14 + i) * 30},-300 ${-210 + i * 52},-120`} stroke="#2E6B55" strokeWidth={16} fill="none" />)}
    {[-70, 70].map((ex, i) => <circle key={i} cx={ex} cy={-430} r={26 * (0.9 + Math.sin(f / 8) * 0.1)} fill="#F4FBF6" />)}
    {[0, 1, 2, 3].map((i) => <path key={'sc' + i} d={`M${-300 + i * 160},${-100 + (i % 2) * 120} q40,-40 80,0`} stroke="#2C4A50" strokeWidth={10} fill="none" />)}
  </g>
);

// ---------- under water ----------
/** a pearl diver (ghais): loincloth, nose clip, basket at the neck, stone at the foot, the rope up to the boat */
export const Ghais: React.FC<{ x: number; y: number; f: number; s?: number; tug?: number; stone?: boolean; reach?: number; look?: number }> = ({ x, y, f, s = 1, tug = 0, stone = true, reach = 0, look = 0 }) => {
  const kick = Math.sin(f / 6) * 16;
  return (
    <g transform={`translate(${x + Math.sin(f / 28) * 12},${y + Math.sin(f / 20) * 10}) scale(${s})`}>
      <path d={`M0,-210 Q${30 + tug * Math.sin(f / 2) * 50},-900 ${tug * Math.sin(f / 3) * 40},-1800`} stroke="#D9B98A" strokeWidth={10} fill="none" />
      <path d={`M-30,120 L-46,${300 + kick} M30,120 L${50},${300 - kick}`} stroke="#A8704C" strokeWidth={40} strokeLinecap="round" />
      <path d="M-56,40 L56,40 L50,140 L-50,140 Z" fill="#2B3A2E" stroke={LN} strokeWidth={5} />
      <path d="M-58,-150 Q0,-180 58,-150 L56,50 L-56,50 Z" fill="#A8704C" stroke={LN} strokeWidth={5} />
      <path d={`M-50,-130 Q${-130 - reach * 40},${-40 - reach * 160} ${-120 - reach * 90},${40 - reach * 280}`} stroke="#A8704C" strokeWidth={34} strokeLinecap="round" fill="none" />
      <path d={`M50,-130 Q${140 + reach * 60},${-60 - reach * 120} ${150 + reach * 80},${30 - reach * 260}`} stroke="#A8704C" strokeWidth={34} strokeLinecap="round" fill="none" />
      <g transform={`translate(0,-215) rotate(${look * 20})`}>
        <circle r={70} fill="#A8704C" stroke={LN} strokeWidth={5} /><path d="M-70,-10 Q-60,-80 0,-80 Q60,-80 70,-10 Q40,-50 0,-48 Q-40,-50 -70,-10 Z" fill="#1A1210" />
        <circle cx={-24} cy={6} r={9} fill="#1A1210" /><circle cx={24} cy={6} r={9} fill="#1A1210" />
        <path d="M-12,24 L12,24 L8,40 L-8,40 Z" fill="#E9DCC0" stroke={LN} strokeWidth={3} />
      </g>
      <g transform="translate(40,-40)"><path d="M-40,-20 L40,-20 L30,60 L-30,60 Z" fill="#C9A46A" stroke={LN} strokeWidth={4} /><path d="M-36,0 L36,0 M-34,20 L34,20 M-32,40 L32,40" stroke="#8C6A3A" strokeWidth={4} /></g>
      {stone && <g transform={`translate(-46,${330 + kick})`}><ellipse rx={56} ry={40} fill="#6A6A72" stroke={LN} strokeWidth={5} /><path d="M-30,-14 Q0,-30 30,-14" stroke="#8A8A92" strokeWidth={6} fill="none" /></g>}
      {Array.from({ length: 4 }, (_, i) => { const ph = frac(f / 40 + i / 4); return <circle key={i} cx={20 + Math.sin(f / 6 + i) * 10} cy={-260 - ph * 500} r={8 + i * 3} fill="none" stroke="#CFF7F2" strokeWidth={3} opacity={1 - ph} />; })}
    </g>
  );
};
/** the oyster bed: rocks, weed and shells on the sand */
export const Oysters: React.FC<{ y: number; f: number; dark?: number }> = ({ y, f, dark = 0 }) => (
  <g>
    <path d={`M-2600,${y} Q-1300,${y - 80} 0,${y - 20} T2600,${y - 40} L2600,${y + 1400} L-2600,${y + 1400} Z`} fill={mix('#C9B48A', '#2A3A40', 0.4 + dark * 0.5)} />
    {Array.from({ length: 12 }, (_, i) => <ellipse key={'r' + i} cx={-2200 + i * 400 + rnd(i) * 100} cy={y + 10} rx={110 + rnd(i * 3) * 90} ry={70 + rnd(i * 5) * 40} fill={mix('#6A6A72', '#1A2228', dark)} stroke={LN} strokeWidth={5} />)}
    {Array.from({ length: 22 }, (_, i) => <g key={'o' + i} transform={`translate(${-2100 + i * 200 + rnd(i * 9) * 80},${y + 40 + rnd(i * 4) * 80}) rotate(${rnd(i) * 40 - 20})`}><path d="M-40,0 Q-30,-34 0,-36 Q30,-34 40,0 Q0,22 -40,0 Z" fill={mix('#8A7E70', '#2A2A30', dark)} stroke={LN} strokeWidth={4} /><path d="M-28,-6 Q0,-24 28,-6" stroke={mix('#B0A492', '#3A3A40', dark)} strokeWidth={4} fill="none" /></g>)}
    {Array.from({ length: 14 }, (_, i) => <path key={'w' + i} d={`M${-2300 + i * 340},${y} Q${-2320 + i * 340 + Math.sin(f / 20 + i) * 40},${y - 160} ${-2300 + i * 340 + Math.sin(f / 16 + i) * 60},${y - 300}`} stroke={mix('#2E6B55', '#14262A', dark)} strokeWidth={14} fill="none" />)}
  </g>
);
/** a huge shadow moving among the rocks */
export const DeepShadow: React.FC<{ x: number; y: number; f: number; o?: number; s?: number }> = ({ x, y, f, o = 1, s = 1 }) => (
  <g transform={`translate(${x + Math.sin(f / 60) * 80},${y}) scale(${s})`} opacity={o}>
    <path d="M-900,0 Q-500,-260 0,-240 Q500,-220 900,-40 Q500,160 0,140 Q-500,150 -900,0 Z" fill="#06121A" opacity={0.85} />
    <circle cx={520} cy={-90} r={16 * (0.8 + Math.sin(f / 9) * 0.2)} fill="#F4FBF6" opacity={0.9} /><circle cx={600} cy={-80} r={14 * (0.8 + Math.sin(f / 9) * 0.2)} fill="#F4FBF6" opacity={0.9} />
  </g>
);
/** a long webbed hand reaching (0..1) */
export const WebHand: React.FC<{ x: number; y: number; f: number; reach?: number; s?: number; rot?: number }> = ({ x, y, f, reach = 1, s = 1, rot = 0 }) => (
  <g transform={`translate(${x - (1 - reach) * 600},${y}) rotate(${rot}) scale(${s})`} opacity={clamp(reach * 3)}>
    <path d="M-900,40 Q-400,20 -60,10 L-60,-30 Q-400,-40 -900,-30 Z" fill="#2A4A52" stroke="#8FD8DC" strokeWidth={6} />
    <path d="M-60,-40 L80,-110 L60,-40 L170,-60 L70,-10 L180,20 L70,20 L120,90 L-60,30 Z" fill="#2C4A50" opacity={0.8} />
    {[[80, -110], [170, -60], [180, 20], [120, 90]].map(([fx, fy], i) => <path key={i} d={`M-50,0 Q${fx * 0.5},${fy * 0.6} ${fx + Math.sin(f / 8 + i) * 6},${fy}`} stroke="#2A4A52" strokeWidth={22} strokeLinecap="round" fill="none" />)}
    <path d="M-60,-40 L80,-110 L60,-40 L170,-60 L70,-10 L180,20 L70,20 L120,90 L-60,30" fill="none" stroke="#8FD8DC" strokeWidth={4} opacity={0.7} />
  </g>
);

// ---------- props ----------
export const NoseClip: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-120,-30 Q-140,90 -40,120 L-20,100 Q-100,70 -86,-20 Z M120,-30 Q140,90 40,120 L20,100 Q100,70 86,-20 Z" fill="#E9DCC0" stroke={LN} strokeWidth={6} /><path d="M-120,-30 Q0,-110 120,-30 L86,-20 Q0,-80 -86,-20 Z" fill="#D8C8A6" stroke={LN} strokeWidth={6} /></g>
);
export const Pearl: React.FC<{ x: number; y: number; r?: number; f?: number }> = ({ x, y, r = 30, f = 0 }) => (
  <g><circle cx={x} cy={y} r={r * 1.6} fill="#FFF4DC" opacity={0.15 + Math.sin(f / 10) * 0.05} /><circle cx={x} cy={y} r={r} fill="#F4F0EA" stroke={LN} strokeWidth={3} /><circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.25} fill="#FFFFFF" /></g>
);
export const Shell: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M-40,10 Q-40,-40 0,-44 Q40,-40 40,10 Q0,26 -40,10 Z" fill="#E9DCC0" stroke={LN} strokeWidth={4} />{[-20, 0, 20].map((k) => <path key={k} d={`M0,14 L${k},-38`} stroke="#B9A47E" strokeWidth={3} />)}</g>
);
export const Footprint: React.FC<{ x: number; y: number; s?: number; o?: number; flip?: boolean }> = ({ x, y, s = 1, o = 1, flip }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}><ellipse rx={34} ry={60} fill="#4A3A30" opacity={0.6} />{[-26, -12, 2, 16, 28].map((tx, i) => <ellipse key={i} cx={tx} cy={-74 - (i === 2 ? 6 : 0)} rx={9} ry={14} fill="#4A3A30" opacity={0.6} />)}<path d="M-30,-60 Q-60,-120 -50,-150" stroke="#4A3A30" strokeWidth={6} opacity={0.4} fill="none" /></g>
);
export const DebtPaper: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-220} y={-280} width={440} height={560} fill="#EBDDB8" stroke={LN} strokeWidth={6} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-170,${-200 + i * 50} L${150 - (i % 3) * 40},${-200 + i * 50}`} stroke="#6A4A3A" strokeWidth={6} />)}<circle cx={120} cy={200} r={44} fill="#8E2638" opacity={0.8} /><text x={-170} y={230} fontFamily="Alfa Slab One" fontSize={60} fill="#8E2638">DEBT</text></g>
);
