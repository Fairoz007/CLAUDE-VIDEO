// Reel 028 "The Brother Who Knew" (kit grown from reels 021-027): this story's modern Gulf cast, sets and props,
// drawn in the kit's manner (dark outline, flat fill, one darker side, one light edge).
import React from 'react';
import { clamp, mix, noise, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { Cam } from '../engine/stage';
import { PARTS } from '../engine/time';

export const LN = '#2a1420';
const sd = (c: string) => mix(c, '#24093f', 0.3), lt = (c: string) => mix(c, '#fff8ea', 0.35);

// time helpers: a point k (0..1) through sentence n, robust to a re-voiced timeline
export const pt = (n: number, k = 0) => { const p = PARTS.find((x) => x.n === n)!; return p.start + p.dur * k; };
/** portrait camera box (9:16) */
export const B = (x: number, y: number, w: number, r = 0): Cam => ({ x, y, w, h: w * 1.78, r });

// ---- cast
export const C: Record<string, Look> = {
  sultan: { skin: '#A8744C', hair: 'short', hairColor: '#141010', outfit: 'coat', top: '#F4F0E6', trim: '#E2D8C2', bottom: '#F4F0E6', hat: 'massar', hatColor: '#F2EEE4', beard: true, mustache: true, eye: '#2A1A10', seed: 71 },
  asma: { skin: '#D8A47C', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#2E3A5E', bottom: '#2E3A5E', hat: 'scarf', hatColor: '#D9C49A', eye: '#3A2414', seed: 44 },
  hamad: { skin: '#BC8A5E', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#EDE6D6', trim: '#D8CDB4', bottom: '#EDE6D6', hat: 'massar', hatColor: '#8A5A3A', mustache: true, goatee: true, eye: '#3A2414', seed: 29 },
  other: { skin: '#E0B08A', hair: 'long', hairColor: '#241812', outfit: 'dress', top: '#2A2A30', bottom: '#2A2A30', hat: 'scarf', hatColor: '#3E8A6A', eye: '#3A2414', seed: 52 },
}

// ---- living room (modern Gulf flat): wall, window with city, sofa, lamp, plant
export const Room: React.FC<{ f: number; night?: number; wall?: string }> = ({ f, night = 1, wall = '#C98F7A' }) => {
  const w = mix(wall, '#2B2347', night * 0.45);
  return (
    <g>
      <rect x={-1800} y={-2400} width={3600} height={2400} fill={w} />
      {Array.from({ length: 18 }, (_, i) => <rect key={i} x={-1800 + i * 210} y={-2400} width={8} height={2400} fill={sd(w)} opacity={0.35} />)}
      <rect x={-1800} y={-120} width={3600} height={120} fill={sd(w)} />
      <rect x={-1800} y={-128} width={3600} height={12} fill={lt(w)} />
      <CityWindow x={-430} y={-720} w={520} h={640} f={f} night={night} />
      <Frame2 x={330} y={-860} w={260} h={190} />
    </g>
  );
};
export const CityWindow: React.FC<{ x: number; y: number; w: number; h: number; f: number; night?: number }> = ({ x, y, w, h, f, night = 1 }) => {
  const sky = mix('#7FC4E0', '#1A1E4A', night), bld = mix('#B89A8A', '#2A2550', night);
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={sky} stroke={LN} strokeWidth={6} />
      {night > 0.5 && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-w / 2 + rnd(i) * w} cy={-h / 2 + rnd(i + 9) * h * 0.4} r={3} fill="#FFF4DC" opacity={0.5 + noise(f / 20, i) * 0.4} />)}
      {Array.from({ length: 6 }, (_, i) => { const bw = w / 6, bh = h * (0.3 + rnd(i * 3) * 0.4); return <g key={i}><rect x={-w / 2 + i * bw} y={h / 2 - bh} width={bw - 6} height={bh} fill={bld} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={-w / 2 + i * bw + 10 + (j % 2) * 28} y={h / 2 - bh + 16 + Math.floor(j / 2) * 40} width={16} height={20} fill={night > 0.5 && rnd(i * 10 + j) > 0.35 ? '#FFD27A' : mix(bld, '#000', 0.2)} />)}</g>; })}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke="#F2E6D0" strokeWidth={18} />
      <path d={`M0,${-h / 2} V${h / 2}`} stroke="#F2E6D0" strokeWidth={10} />
      {[-1, 1].map((s) => <path key={s} d={`M${s * (w / 2 + 50)},${-h / 2 - 30} Q${s * (w / 2 - 30) + Math.sin(f / 22 + s) * 8},${0} ${s * (w / 2 + 10)},${h / 2 + 40} L${s * (w / 2 + 80)},${h / 2 + 40} Z`} fill="#E9DCC4" stroke={LN} strokeWidth={4} />)}
    </g>
  );
};
export const Frame2: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g transform={`translate(${x},${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#C9962F" stroke={LN} strokeWidth={4} /><rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} fill="#F3E3BE" /><path d={`M${-w / 2 + 30},${h / 2 - 30} L${-20},${-10} L${20},${20} L${w / 2 - 30},${-h / 2 + 40}`} stroke="#6E9A8A" strokeWidth={8} fill="none" /></g>
);
export const Sofa: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = '#6B4E8A' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-420} y={-330} width={840} height={190} rx={50} fill={sd(color)} stroke={LN} strokeWidth={5} />
    <rect x={-440} y={-170} width={880} height={130} rx={30} fill={color} stroke={LN} strokeWidth={5} />
    <rect x={-470} y={-250} width={90} height={220} rx={36} fill={color} stroke={LN} strokeWidth={5} />
    <rect x={380} y={-250} width={90} height={220} rx={36} fill={color} stroke={LN} strokeWidth={5} />
    <path d="M-420,-160 H420" stroke={lt(color)} strokeWidth={6} />
    <rect x={-410} y={-40} width={24} height={40} fill={LN} /><rect x={386} y={-40} width={24} height={40} fill={LN} />
  </g>
);
export const Lamp: React.FC<{ x: number; y: number; on?: number; s?: number }> = ({ x, y, on = 1, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {on > 0 && <Glow x={0} y={-600} r={420} color="#FFC46A" o={0.5 * on} />}
    <rect x={-8} y={-560} width={16} height={560} fill="#3A2A2A" /><ellipse cx={0} cy={0} rx={70} ry={14} fill="#3A2A2A" />
    <path d="M-90,-540 L90,-540 L60,-680 L-60,-680 Z" fill={on ? '#FFE3A6' : '#D9C49A'} stroke={LN} strokeWidth={4} />
  </g>
);
export const Plant: React.FC<{ x: number; y: number; f: number; s?: number }> = ({ x, y, f, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: 7 }, (_, i) => { const a = -150 + i * 50 + Math.sin(f / 25 + i) * 4; return <path key={i} d={`M0,-120 Q${Math.cos((a * Math.PI) / 180) * 100},${-200} ${Math.cos((a * Math.PI) / 180) * 160},${-120 + Math.sin((a * Math.PI) / 180) * 220}`} stroke="#2F6B4A" strokeWidth={34} strokeLinecap="round" fill="none" />; })}
    <path d="M-70,-130 L70,-130 L50,0 L-50,0 Z" fill="#C26B4A" stroke={LN} strokeWidth={4} /><path d="M-70,-130 L70,-130" stroke={lt('#C26B4A')} strokeWidth={6} />
  </g>
);
export const Table: React.FC<{ x: number; y: number; w?: number; top?: number; color?: string; round?: boolean }> = ({ x, y, w = 520, top = 200, color = '#7A4A32', round }) => (
  <g transform={`translate(${x},${y})`}>
    {round ? <><rect x={-14} y={-top} width={28} height={top} fill={sd(color)} /><ellipse cx={0} cy={0} rx={110} ry={16} fill={sd(color)} /></> : <><rect x={-w / 2 + 20} y={-top} width={22} height={top} fill={sd(color)} /><rect x={w / 2 - 42} y={-top} width={22} height={top} fill={sd(color)} /></>}
    <rect x={-w / 2} y={-top - 26} width={w} height={30} rx={10} fill={color} stroke={LN} strokeWidth={4} />
    <path d={`M${-w / 2 + 10},${-top - 22} H${w / 2 - 10}`} stroke={lt(color)} strokeWidth={5} />
  </g>
);

// ---- café: warm tiled wall, big window on the street, pendant lights, counter with a coffee machine
export const Cafe: React.FC<{ f: number; dusk?: number }> = ({ f, dusk = 0 }) => {
  const wall = mix('#E7C9A0', '#C9906A', dusk);
  return (
    <g>
      <rect x={-1800} y={-2400} width={3600} height={2400} fill={wall} />
      {Array.from({ length: 40 }, (_, i) => Array.from({ length: 6 }, (_, j) => <rect key={i + '-' + j} x={-1800 + i * 90} y={-420 + j * 70} width={86} height={66} fill={(i + j) % 2 ? '#2F7A7A' : '#E9DCC4'} opacity={0.85} />))}
      <rect x={-1800} y={-430} width={3600} height={16} fill={sd(wall)} />
      <g transform="translate(-520,-900)"><rect x={-330} y={-330} width={660} height={560} fill={mix('#F7D7A0', '#F08A5A', dusk)} stroke={LN} strokeWidth={6} />
        {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-320 + i * 170} y={20 - rnd(i) * 160} width={150} height={220 + rnd(i) * 160} fill={mix('#D9A88A', '#9A5A6A', dusk)} />)}
        <path d="M-330,-60 H330 M0,-330 V230" stroke="#3A2A2A" strokeWidth={14} /><rect x={-330} y={-330} width={660} height={560} fill="none" stroke="#3A2A2A" strokeWidth={22} /></g>
      <text x={-520} y={-1300} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={86} fill="#8E2638" stroke={LN} strokeWidth={3}>CAFE</text>
      {[-300, 250, 750].map((x, i) => { const sw = Math.sin(f / 30 + i) * 6; return <g key={i} transform={`translate(${x + sw},-1150)`}><path d={`M0,-900 V-40`} stroke="#3A2A2A" strokeWidth={6} /><path d="M-70,0 L70,0 L40,-70 L-40,-70 Z" fill="#E8B84A" stroke={LN} strokeWidth={4} /><Glow x={0} y={60} r={260} color="#FFC46A" o={0.45} /></g>; })}
      <g transform="translate(620,0)"><rect x={-360} y={-360} width={720} height={360} fill="#6B3A2A" stroke={LN} strokeWidth={5} /><rect x={-380} y={-380} width={760} height={30} rx={8} fill="#3A2A2A" /><rect x={-260} y={-560} width={220} height={180} rx={18} fill="#B8BEC8" stroke={LN} strokeWidth={4} /><rect x={-230} y={-530} width={160} height={40} fill="#5A616E" /><circle cx={-150} cy={-440} r={14} fill="#D7263D" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${-170 + i * 20},${-600 - ((f * 1.5 + i * 30) % 90)} q12,-20 0,-40`} stroke="#FFF" strokeWidth={6} fill="none" opacity={0.5 - ((f * 1.5 + i * 30) % 90) / 200} />)}
        {[60, 160, 260].map((x, i) => <rect key={i} x={x - 30} y={-450} width={60} height={70} rx={10} fill={['#E8B84A', '#C2506B', '#2F7A7A'][i]} stroke={LN} strokeWidth={3} />)}</g>
    </g>
  );
};
export const CafeChair: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} fill="#3A2A2A" stroke={LN} strokeWidth={3}><rect x={-60} y={-230} width={16} height={230} /><rect x={-60} y={-130} width={130} height={20} rx={6} /><rect x={50} y={-110} width={14} height={110} /><path d="M-60,-230 Q-30,-260 -20,-130" fill="none" strokeWidth={10} /></g>
);

// ---- night street with a parked car
export const Street: React.FC<{ f: number; lit?: number; scroll?: number }> = ({ f, lit = 1, scroll = 0 }) => (
  <g>
    {Array.from({ length: 12 }, (_, i) => { const bw = 300 + rnd(i) * 160, bh = 700 + rnd(i * 5) * 700, x = -1900 + i * 340 - (scroll % 340); const c = ['#3A3466', '#463B6E', '#2F3A5E'][i % 3]; return <g key={i}><rect x={x} y={-bh} width={bw} height={bh} fill={c} stroke={LN} strokeWidth={4} />{Array.from({ length: 18 }, (_, j) => <rect key={j} x={x + 30 + (j % 3) * 85} y={-bh + 50 + Math.floor(j / 3) * 110} width={46} height={60} fill={rnd(i * 31 + j) > 0.45 ? '#FFD27A' : '#262046'} opacity={lit} />)}</g>; })}
  </g>
);
export const Car: React.FC<{ x: number; y: number; s?: number; color?: string; f?: number; lights?: number; dir?: 1 | -1; driver?: React.ReactNode }> = ({ x, y, s = 1, color = '#3E6FB0', f = 0, lights = 0, dir = 1, driver }) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
    {lights > 0 && <Glow x={520} y={-110} r={300} color="#FFE9A6" o={0.5 * lights} />}
    <path d="M-440,-60 L-430,-170 Q-420,-200 -360,-205 L-210,-215 L-110,-330 Q-90,-350 -50,-350 L180,-350 Q220,-350 250,-320 L350,-215 L440,-200 Q480,-195 480,-150 L470,-60 Z" fill={color} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-180,-220 L-95,-318 L60,-318 L60,-220 Z" fill="#9FD0E6" stroke={LN} strokeWidth={4} />
    <path d="M90,-220 L90,-318 L200,-318 L300,-220 Z" fill="#9FD0E6" stroke={LN} strokeWidth={4} />
    {driver && <g>{driver}</g>}
    <path d="M-430,-150 H470" stroke={lt(color)} strokeWidth={6} /><rect x={440} y={-160} width={36} height={26} rx={6} fill="#FFF4C0" /><rect x={-440} y={-150} width={24} height={26} rx={6} fill="#D7263D" />
    {[-260, 290].map((wx, i) => <g key={i} transform={`translate(${wx},-50) rotate(${f * 6})`}><circle r={74} fill="#22202A" stroke={LN} strokeWidth={5} /><circle r={34} fill="#B8BEC8" /><path d="M-30,0 H30 M0,-30 V30" stroke="#5A616E" strokeWidth={6} /></g>)}
  </g>
);

// ---- props
export const VelvetBox: React.FC<{ x: number; y: number; s?: number; open?: number; inner?: 'cert' | 'empty'; glow?: number }> = ({ x, y, s = 1, open = 0, inner = 'empty', glow = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 && <Glow x={0} y={-90} r={360} color="#FFD27A" o={glow} />}
    <rect x={-120} y={-110} width={240} height={110} rx={14} fill="#7A1E3A" stroke={LN} strokeWidth={5} />
    <path d="M-110,-100 H110" stroke="#B8476A" strokeWidth={6} />
    {open > 0.3 && inner === 'cert' && <g transform={`translate(0,${-100 - open * 40})`}><rect x={-90} y={-70} width={180} height={110} fill="#FFF4DC" stroke="#C9962F" strokeWidth={6} /><circle cx={50} cy={10} r={20} fill="#E8B84A" stroke={LN} strokeWidth={3} /><path d="M-60,-40 H50 M-60,-15 H30" stroke="#7A3550" strokeWidth={6} /></g>}
    <g transform={`translate(0,-110) rotate(${-open * 105} -120 0)`}><rect x={-124} y={-50} width={248} height={54} rx={14} fill="#8E2A48" stroke={LN} strokeWidth={5} /><path d="M-30,-50 V4 M30,-50 V4" stroke="#E8B84A" strokeWidth={10} /><path d="M-110,-40 H110" stroke="#C25478" strokeWidth={5} /></g>
  </g>
);
export const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: number; down?: boolean; f?: number }> = ({ x, y, s = 1, rot = 0, glow = 1, down, f = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {!down && glow > 0 && <Glow x={0} y={0} r={160} color="#8FD8FF" o={0.45 * glow} />}
    <rect x={-44} y={-84} width={88} height={168} rx={16} fill={down ? '#2A2A34' : '#1E2230'} stroke={LN} strokeWidth={4} />
    {!down && <><rect x={-36} y={-72} width={72} height={144} rx={8} fill={mix('#2A3A5A', '#8FD8FF', glow)} />{[0, 1, 2].map((i) => <rect key={i} x={i % 2 ? -26 : -8} y={-58 + i * 36} width={34} height={22} rx={8} fill={i % 2 ? '#FFF4DC' : '#4CC38A'} opacity={clamp((f - i * 8) / 6)} />)}</>}
  </g>
);
export const Envelope: React.FC<{ x: number; y: number; s?: number; rot?: number; label?: string; open?: number }> = ({ x, y, s = 1, rot = 0, label, open = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-170} y={-110} width={340} height={220} rx={8} fill="#D9B27A" stroke={LN} strokeWidth={5} />
    <path d={`M-170,-110 L0,${-110 + 120 * (1 - open * 2)} L170,-110`} fill={sd('#D9B27A')} stroke={LN} strokeWidth={4} />
    {label && <text x={0} y={70} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={44} fill="#8E2638">{label}</text>}
  </g>
);
export const Cash: React.FC<{ x: number; y: number; s?: number; rot?: number; n?: number }> = ({ x, y, s = 1, rot = 0, n = 4 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${i * 8},${-i * 10}) rotate(${(i - 1) * 4})`}><rect x={-110} y={-50} width={220} height={100} rx={8} fill="#7CC08A" stroke={LN} strokeWidth={4} /><circle r={30} fill="#5AA06A" /><rect x={-96} y={-38} width={192} height={76} rx={6} fill="none" stroke="#3E7A4E" strokeWidth={4} /></g>)}</g>
);
/** a photograph (polaroid) with its own little picture */
export const Photo: React.FC<{ x: number; y: number; s?: number; rot?: number; children?: React.ReactNode; bg?: string; id: string }> = ({ x, y, s = 1, rot = 0, children, bg = '#E8C9A0', id }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <defs><clipPath id={id}><rect x={-160} y={-190} width={320} height={300} /></clipPath></defs>
    <rect x={-190} y={-220} width={380} height={420} rx={6} fill="#FBF6EC" stroke={LN} strokeWidth={5} />
    <rect x={-160} y={-190} width={320} height={300} fill={bg} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x={-160} y={-190} width={320} height={300} fill="none" stroke={LN} strokeWidth={3} />
  </g>
);
export const Clock: React.FC<{ x: number; y: number; r?: number; h: number; m: number }> = ({ x, y, r = 90, h, m }) => (
  <g transform={`translate(${x},${y})`}><circle r={r + 12} fill="#3A2A2A" stroke={LN} strokeWidth={4} /><circle r={r} fill="#FFF4DC" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0,${-r + 8} v14`} stroke={LN} strokeWidth={5} transform={`rotate(${i * 30})`} />)}<path d={`M0,0 L0,${-r * 0.5}`} stroke={LN} strokeWidth={10} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} /><path d={`M0,0 L0,${-r * 0.78}`} stroke="#B5303A" strokeWidth={6} strokeLinecap="round" transform={`rotate(${m * 6})`} /><circle r={8} fill={LN} /></g>
);
export const Certificate: React.FC<{ x: number; y: number; s?: number; rot?: number; name?: string; title?: string; shine?: number }> = ({ x, y, s = 1, rot = 0, name = 'SARA', title = 'CERTIFICATE OF HONOUR', shine = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {shine > 0 && <Glow x={0} y={0} r={520} color="#FFD27A" o={0.6 * shine} />}
    <rect x={-300} y={-210} width={600} height={420} fill="#FFF4DC" stroke="#C9962F" strokeWidth={14} />
    <rect x={-270} y={-180} width={540} height={360} fill="none" stroke="#E8B84A" strokeWidth={4} />
    <text x={0} y={-110} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={34} fill="#7A3550">{title}</text>
    <text x={0} y={-20} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={86} fill={LN}>{name}</text>
    <path d="M-200,30 H200" stroke="#C9962F" strokeWidth={4} />
    <text x={0} y={80} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={30} fill="#7A3550">PASTRY SCHOLARSHIP</text>
    <g transform="translate(200,130)"><circle r={54} fill="#E8B84A" stroke={LN} strokeWidth={4} /><path d="M-30,40 L-44,110 L-10,90 L0,120 L14,60" fill="#B5303A" stroke={LN} strokeWidth={3} /><circle r={34} fill="none" stroke="#FFF4DC" strokeWidth={4} /></g>
  </g>
);
export const Folder: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: number; label?: string }> = ({ x, y, s = 1, rot = 0, open = 0, label = 'CASE 021' }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-200,-140 L-80,-140 L-50,-170 L200,-170 L200,140 L-200,140 Z" fill="#C99A4A" stroke={LN} strokeWidth={5} />
    {open > 0 && <rect x={-180} y={-150} width={360} height={260} fill="#FFF4DC" stroke={LN} strokeWidth={3} transform={`translate(0,${-open * 60})`} />}
    <g transform={`skewY(${-open * 20})`}><rect x={-200} y={-140 + open * 40} width={400} height={280 - open * 40} fill="#E0B460" stroke={LN} strokeWidth={5} /><text x={0} y={20} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={44} fill="#8E2638">{label}</text></g>
  </g>
);
export const Lens: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-60} y={-50} width={120} height={100} rx={14} fill="#2A2A34" stroke={LN} strokeWidth={4} /><rect x={50} y={-34} width={140} height={68} rx={10} fill="#3A3A46" stroke={LN} strokeWidth={4} /><circle cx={190} cy={0} r={30} fill="#5A9AC8" stroke={LN} strokeWidth={4} /><circle cx={182} cy={-8} r={8} fill="#FFF" opacity={0.7} /></g>
);
/** a thought bubble with a drawn bakery shop front */
export const Bakery: React.FC<{ x: number; y: number; s?: number; f: number; ribbon?: number }> = ({ x, y, s = 1, f, ribbon = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-320} y={-420} width={640} height={420} fill="#F7E3C8" stroke={LN} strokeWidth={6} />
    <path d="M-350,-420 L350,-420 L320,-520 L-320,-520 Z" fill="#C2506B" stroke={LN} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-320 + i * 80},-420 q40,50 80,0`} fill={i % 2 ? '#FFF4DC' : '#C2506B'} stroke={LN} strokeWidth={3} />)}
    <rect x={-230} y={-600} width={460} height={80} rx={14} fill="#3A2A2A" /><text x={0} y={-545} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={46} fill="#FFD27A">SARA'S BAKERY</text>
    <rect x={-280} y={-330} width={300} height={240} fill="#9FD0E6" stroke={LN} strokeWidth={5} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={-220 + i * 90} cy={-120} rx={34} ry={20} fill={['#E8B84A', '#C2506B', '#B87D55'][i]} stroke={LN} strokeWidth={3} />)}
    <rect x={70} y={-300} width={190} height={300} fill="#6B3A2A" stroke={LN} strokeWidth={5} /><circle cx={230} cy={-150} r={10} fill="#E8B84A" />
    {ribbon > 0 && <g><path d={`M-360,-330 L${-360 + 720 * Math.min(1, ribbon)},-330`} stroke="#D7263D" strokeWidth={22} /><path d="M-20,-330 l-50,-40 v80 Z M20,-330 l50,-40 v80 Z" fill="#D7263D" stroke={LN} strokeWidth={3} /></g>}
    <Glow x={0} y={-250} r={500} color="#FFD27A" o={0.25 + Math.sin(f / 15) * 0.05} />
  </g>
);

// ======== reel 022 additions
/** a big phone filling the frame, with a lock screen and a message bubble that pops in at k (0..1) */
export const BigPhone: React.FC<{ x: number; y: number; s?: number; rot?: number; k?: number; from?: string; text?: string[]; time?: string; buzz?: number; f?: number; calling?: number }> = ({ x, y, s = 1, rot = 0, k = 1, from = 'UNKNOWN NUMBER', text = ['See you tomorrow.', 'Same place.'], time = '12:00', buzz = 0, f = 0, calling = 0 }) => {
  const jx = buzz > 0 ? Math.sin(f * 0.9) * 7 * buzz : 0;
  return (
    <g transform={`translate(${x + jx},${y}) rotate(${rot}) scale(${s})`}>
      <Glow x={0} y={0} r={620} color="#8FD8FF" o={0.35} />
      <rect x={-250} y={-500} width={500} height={1000} rx={70} fill="#15161E" stroke={LN} strokeWidth={8} />
      <rect x={-224} y={-470} width={448} height={940} rx={50} fill="#1E2A4A" />
      <rect x={-60} y={-458} width={120} height={22} rx={11} fill="#15161E" />
      <text x={0} y={-300} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={130} fill="#E8F2FF">{time}</text>
      <text x={0} y={-235} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={600} fontSize={34} fill="#A8B8D8">{calling > 0 ? 'CALLING...' : 'TUESDAY'}</text>
      {calling > 0 ? <g>{[0, 1, 2].map((i) => { const r = 90 + ((f * 3 + i * 40) % 120); return <circle key={i} cx={0} cy={40} r={r} fill="none" stroke="#4CC38A" strokeWidth={8} opacity={1 - r / 210} />; })}<circle cx={0} cy={40} r={80} fill="#4CC38A" stroke={LN} strokeWidth={5} /><path d="M-30,10 q-10,40 20,70 l20,-14 -20,-26 -14,8 q-12,-14 -10,-30 l16,-6 -6,-30 Z" fill="#FFF" transform="translate(6,-10)" /><text x={0} y={240} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={40} fill="#E8F2FF">{from}</text></g>
        : <g transform={`translate(0,${-40 + (1 - k) * 40})`} opacity={clamp(k * 1.4)}>
        <rect x={-200} y={-90} width={400} height={86 + text.length * 56} rx={28} fill="#F4F6FA" stroke={LN} strokeWidth={4} />
        <circle cx={-152} cy={-46} r={24} fill="#8E2638" /><text x={-152} y={-36} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={28} fill="#FFF">?</text>
        <text x={-116} y={-36} fontFamily="'Baloo 2'" fontWeight={800} fontSize={28} fill="#5A6070">{from}</text>
        {text.map((t, i) => <text key={i} x={-176} y={30 + i * 54} fontFamily="'Baloo 2'" fontWeight={800} fontSize={44} fill="#1A1E2A">{t}</text>)}
      </g>}
      <rect x={-80} y={430} width={160} height={10} rx={5} fill="#A8B8D8" />
    </g>
  );
};
/** bedroom at night: dark wall, curtain window with moon light, headboard */
export const Bedroom: React.FC<{ f: number; dawn?: number }> = ({ f, dawn = 0 }) => {
  const w = mix('#2A2850', '#8A7AA0', dawn);
  return (
    <g>
      <rect x={-1800} y={-2400} width={3600} height={2400} fill={w} />
      {Array.from({ length: 18 }, (_, i) => <rect key={i} x={-1800 + i * 210} y={-2400} width={8} height={2400} fill={sd(w)} opacity={0.35} />)}
      <g transform="translate(520,-900)"><rect x={-230} y={-300} width={460} height={520} fill={mix('#141838', '#F2B07A', dawn)} stroke={LN} strokeWidth={6} /><circle cx={60} cy={-120} r={60} fill="#FFF4DC" opacity={1 - dawn} /><Glow x={0} y={0} r={500} color={dawn > 0.5 ? '#FFC46A' : '#9FB8FF'} o={0.25} />
        {[-1, 1].map((s) => <path key={s} d={`M${s * 260},-340 Q${s * 200 + Math.sin(f / 26 + s) * 10},0 ${s * 250},260 L${s * 320},260 L${s * 320},-340 Z`} fill="#5A4A7A" stroke={LN} strokeWidth={4} />)}</g>
      <rect x={-1800} y={-120} width={3600} height={120} fill={sd(w)} />
    </g>
  );
};
/** a bed seen from the side (head at left); a sleeper puppet can lie in front of it */
export const Bed: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-620} y={-560} width={90} height={560} rx={20} fill="#6B3A2A" stroke={LN} strokeWidth={5} />
    <rect x={-560} y={-260} width={1180} height={150} rx={30} fill="#E9DCC4" stroke={LN} strokeWidth={5} />
    <rect x={-560} y={-120} width={1180} height={70} fill="#6B3A2A" stroke={LN} strokeWidth={5} />
    <rect x={-540} y={-50} width={30} height={50} fill={LN} /><rect x={580} y={-50} width={30} height={50} fill={LN} />
  </g>
);
export const Blanket: React.FC<{ x: number; y: number; s?: number; f: number; color?: string }> = ({ x, y, s = 1, f, color = '#3E5A8A' }) => {
  const b = Math.sin(f / 22) * 8;
  return <g transform={`translate(${x},${y}) scale(${s})`}><path d={`M-380,-250 Q-200,${-330 - b} 100,-310 Q400,-300 620,-250 L620,-110 L-380,-110 Z`} fill={color} stroke={LN} strokeWidth={5} /><path d={`M-380,-250 Q-200,${-330 - b} 100,-310`} stroke={lt(color)} strokeWidth={8} fill="none" /></g>;
};
export const Nightstand: React.FC<{ x: number; y: number; s?: number; lamp?: number }> = ({ x, y, s = 1, lamp = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {lamp > 0 && <Glow x={0} y={-420} r={340} color="#FFC46A" o={0.5 * lamp} />}
    <rect x={-120} y={-240} width={240} height={240} fill="#7A4A32" stroke={LN} strokeWidth={5} /><path d="M-120,-120 H120" stroke={sd('#7A4A32')} strokeWidth={6} /><circle cx={0} cy={-180} r={9} fill="#E8B84A" /><circle cx={0} cy={-60} r={9} fill="#E8B84A" />
    <rect x={-8} y={-380} width={16} height={140} fill="#3A2A2A" /><path d="M-70,-370 L70,-370 L50,-460 L-50,-460 Z" fill={lamp ? '#FFE3A6' : '#B8A27A'} stroke={LN} strokeWidth={4} />
  </g>
);
/** a hanging jacket (Majid's), shaking when the phone in its pocket rings */
export const Jacket: React.FC<{ x: number; y: number; s?: number; f: number; ring?: number; color?: string }> = ({ x, y, s = 1, f, ring = 0, color = '#4A4E5A' }) => {
  const j = ring > 0 ? Math.sin(f * 0.42) * 2 * ring : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${j})`}>
      <path d="M0,-40 q-30,-60 0,-80 q30,20 0,80" fill="none" stroke="#3A2A2A" strokeWidth={8} />
      {[-1, 1].map((d) => <path key={d} d={`M${d * 170},40 L${d * 250},90 L${d * 270},470 L${d * 190},470 Z`} fill={sd(color)} stroke={LN} strokeWidth={5} strokeLinejoin="round" />)}<path d="M-170,40 L-60,-40 L60,-40 L170,40 L185,540 L-185,540 Z" fill={color} stroke={LN} strokeWidth={6} strokeLinejoin="round" />{[120, 230, 340].map((y) => <circle key={y} cx={-22} cy={y} r={10} fill="#C9C2AE" stroke={LN} strokeWidth={2} />)}
      <path d="M-60,-40 L0,160 L60,-40" fill={sd(color)} stroke={LN} strokeWidth={4} /><path d="M-230,40 L-210,60" stroke={lt(color)} strokeWidth={6} />
      <g transform="translate(95,330)"><rect x={-70} y={-40} width={140} height={110} rx={8} fill={sd(color)} stroke={LN} strokeWidth={4} />
        {ring > 0 && <><Glow x={0} y={-50} r={200} color="#8FD8FF" o={0.7 * ring} /><rect x={-30} y={-110} width={60} height={110} rx={10} fill="#1E2230" stroke={LN} strokeWidth={4} /><rect x={-22} y={-102} width={44} height={70} rx={6} fill="#8FD8FF" /></>}</g>
      {ring > 0 && [0, 1].map((i) => <path key={i} d={`M${200 + i * 50},${200 - i * 10} q30,60 0,120`} stroke="#8FD8FF" strokeWidth={10} fill="none" opacity={0.55 + Math.sin(f / 7 + i) * 0.3} />)}
    </g>
  );
};
/** a coat stand / chair back for the jacket */
export const Stand: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}><rect x={-12} y={-1000} width={24} height={1000} fill="#3A2A2A" /><path d="M-120,0 L0,-60 L120,0" stroke="#3A2A2A" strokeWidth={18} fill="none" /><circle cx={0} cy={-1010} r={20} fill="#3A2A2A" /></g>
);
/** an office: grey-blue wall, blinds, a door with a nameplate */
export const Office: React.FC<{ f: number; plate?: string; dusk?: number }> = ({ f, plate = 'BRANCH MANAGER', dusk = 0 }) => {
  const wall = mix('#8FA6B8', '#3A4466', dusk);
  return (
    <g>
      <rect x={-1800} y={-2400} width={3600} height={2400} fill={wall} />
      <g transform="translate(-560,-950)"><rect x={-280} y={-300} width={560} height={520} fill={mix('#CFE6F2', '#F08A5A', dusk)} stroke={LN} strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-280} y={-300 + i * 44} width={560} height={22 + Math.sin(f / 40) * 2} fill="#E9E4D8" opacity={0.85} />)}</g>
      <g transform="translate(420,0)"><rect x={-200} y={-900} width={400} height={900} fill="#6B4A3A" stroke={LN} strokeWidth={6} /><rect x={-170} y={-860} width={340} height={380} fill="none" stroke={sd('#6B4A3A')} strokeWidth={6} /><circle cx={150} cy={-440} r={14} fill="#E8B84A" />
        {plate && <><rect x={-170} y={-1010} width={340} height={80} rx={8} fill="#E8B84A" stroke={LN} strokeWidth={4} /><text x={0} y={-956} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={36} fill={LN}>{plate}</text></>}</g>
      <rect x={-1800} y={-110} width={3600} height={110} fill={mix(wall, '#000', 0.25)} />
    </g>
  );
};
export const Desk: React.FC<{ x: number; y: number; w?: number; color?: string; plate?: string }> = ({ x, y, w = 760, color = '#5A4A3A', plate }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-w / 2} y={-250} width={w} height={250} fill={sd(color)} stroke={LN} strokeWidth={5} />
    <rect x={-w / 2 - 20} y={-276} width={w + 40} height={34} rx={8} fill={color} stroke={LN} strokeWidth={5} /><path d={`M${-w / 2},-266 H${w / 2}`} stroke={lt(color)} strokeWidth={5} />
    {plate && <g transform="translate(0,-300)"><path d="M-150,24 L-130,-30 L130,-30 L150,24 Z" fill="#E8B84A" stroke={LN} strokeWidth={4} /><text x={0} y={10} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={28} fill={LN}>{plate}</text></g>}
  </g>
);
/** a tree whose roots tear out of the ground as k goes 0..1 */
export const Tree: React.FC<{ x: number; y: number; s?: number; f: number; k?: number }> = ({ x, y, s = 1, f, k = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${k * 14})`}>
    {[-1, -0.4, 0.3, 1].map((d, i) => <path key={i} d={`M0,0 Q${d * 120},${60 - k * 160} ${d * 260},${130 - k * 260}`} stroke="#6B3A2A" strokeWidth={30 - i * 3} fill="none" strokeLinecap="round" opacity={0.4 + k * 0.6} />)}
    <path d="M-50,0 L-36,-520 L36,-520 L50,0 Z" fill="#7A4A32" stroke={LN} strokeWidth={6} /><path d="M20,-500 L34,0" stroke={lt('#7A4A32')} strokeWidth={6} />
    {[[-200, -620, 230], [180, -640, 230], [0, -820, 280], [-80, -560, 180], [110, -560, 170]].map(([cx, cy, r], i) => <circle key={i} cx={cx + Math.sin(f / 30 + i) * 6} cy={cy} r={r} fill={mix('#3E8A4A', '#A88A3A', k)} stroke={LN} strokeWidth={6} />)}
    {k > 0.2 && Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-300 + rnd(i) * 600} cy={-400 + ((f * 6 + i * 90) % 500)} rx={22} ry={12} fill="#A88A3A" stroke={LN} strokeWidth={3} />)}
  </g>
);

// ======== reel 023 additions
const GOLD = '#E8B84A', GOLDD = '#B8862A';
/** a gold bangle seen at an angle, with an engraving that is written in as k goes 0..1 */
export const Bracelet: React.FC<{ x: number; y: number; s?: number; rot?: number; f?: number; k?: number; text?: string; shine?: number }> = ({ x, y, s = 1, rot = 0, f = 0, k = 1, text = 'NOURA', shine = 0.6 }) => {
  const n = Math.round(text.length * clamp(k));
  const sx = ((f * 6) % 900) - 450;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      {shine > 0 && <Glow x={0} y={0} r={520} color="#FFD27A" o={0.45 * shine} />}
      <ellipse cx={0} cy={30} rx={330} ry={150} fill={GOLDD} stroke={LN} strokeWidth={8} />
      <ellipse cx={0} cy={0} rx={330} ry={150} fill={GOLD} stroke={LN} strokeWidth={8} />
      <ellipse cx={0} cy={-24} rx={258} ry={78} fill="#3A2420" stroke={LN} strokeWidth={6} />
      <path d="M-300,-40 Q0,-170 300,-40" stroke="#FFF2C0" strokeWidth={10} fill="none" opacity={0.7} />
      <text x={0} y={118} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={text.length > 8 ? 44 : 56} letterSpacing={4} fill="#4A2A06">{text.slice(0, n)}</text>
      <g opacity={0.5}><path d={`M${sx},-160 l60,0 l-120,330 l-60,0 Z`} fill="#FFF8DC" /></g>
    </g>
  );
};
/** an old cream home phone with a curly cord; the receiver lifts as up goes 0..1, shakes while ringing */
export const Landline: React.FC<{ x: number; y: number; s?: number; f?: number; ring?: number; up?: number }> = ({ x, y, s = 1, f = 0, ring = 0, up = 0 }) => {
  const j = ring > 0 ? Math.sin(f * 0.7) * 5 * ring : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-150,0 L-120,-120 L120,-120 L150,0 Z" fill="#E9DCC4" stroke={LN} strokeWidth={6} />
      <rect x={-60} y={-100} width={120} height={70} rx={10} fill="#D2C4AA" stroke={LN} strokeWidth={3} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-30 + (i % 3) * 30} cy={-86 + Math.floor(i / 3) * 22} r={7} fill="#7A6A58" />)}
      <path d={`M-140,-60 C-220,-20 -200,40 -160,${60 - up * 80}`} stroke="#E9DCC4" strokeWidth={8} fill="none" strokeDasharray="10 6" />
      <g transform={`translate(${j},${-150 - up * 260}) rotate(${j - up * 30})`}><path d="M-170,0 Q0,-40 170,0 L150,40 Q0,10 -150,40 Z" fill="#F2E8D2" stroke={LN} strokeWidth={6} /><ellipse cx={-150} cy={28} rx={40} ry={26} fill="#E9DCC4" stroke={LN} strokeWidth={5} /><ellipse cx={150} cy={28} rx={40} ry={26} fill="#E9DCC4" stroke={LN} strokeWidth={5} /></g>
      {ring > 0 && [0, 1].map((i) => <path key={i} d={`M${200 + i * 50},-260 q30,60 0,120`} stroke="#FFD27A" strokeWidth={10} fill="none" opacity={0.5 + Math.sin(f / 5 + i) * 0.4} />)}
      {ring > 0 && [0, 1].map((i) => <path key={'l' + i} d={`M${-200 - i * 50},-260 q-30,60 0,120`} stroke="#FFD27A" strokeWidth={10} fill="none" opacity={0.5 + Math.cos(f / 5 + i) * 0.4} />)}
    </g>
  );
};
/** gold shop: warm wall with glass cases of bangles, a sign, hanging chains */
export const GoldShop: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-1800} y={-2400} width={3600} height={2400} fill="#7A2E2E" />
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={-1800 + i * 210} y={-2400} width={10} height={2400} fill="#5E2222" opacity={0.6} />)}
    <rect x={-700} y={-1560} width={1400} height={140} rx={16} fill="#2A1A14" stroke={GOLD} strokeWidth={6} />
    <text x={0} y={-1468} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={74} fill={GOLD}>AL NOOR GOLD</text>
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 560},-1000)`}><rect x={-300} y={-300} width={600} height={560} fill="#3A1E1A" stroke={LN} strokeWidth={6} /><rect x={-280} y={-280} width={560} height={520} fill="#F2D8A0" opacity={0.18} />
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 4 }, (_, c) => <ellipse key={r + '-' + c} cx={-200 + c * 135} cy={-170 + r * 160} rx={50} ry={24} fill="none" stroke={GOLD} strokeWidth={12} />))}
      <Glow x={0} y={0} r={420} color="#FFD27A" o={0.22 + Math.sin(f / 18 + d) * 0.05} /></g>)}
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-600 + i * 200},-1420 q${Math.sin(f / 25 + i) * 10},120 0,${200 + (i % 3) * 60}`} stroke={GOLD} strokeWidth={6} strokeDasharray="8 6" fill="none" />)}
    <rect x={-1800} y={-120} width={3600} height={120} fill="#3A1A14" />
  </g>
);
/** a glass-topped counter */
export const Counter: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 1000 }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-w / 2} y={-300} width={w} height={300} fill="#4A2A1E" stroke={LN} strokeWidth={6} />
    <rect x={-w / 2 + 30} y={-270} width={w - 60} height={160} fill="#F2D8A0" opacity={0.25} stroke={LN} strokeWidth={3} />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-w / 2 + 110 + i * ((w - 220) / 5)} cy={-180} rx={40} ry={18} fill="none" stroke={GOLD} strokeWidth={10} />)}
    <rect x={-w / 2 - 20} y={-330} width={w + 40} height={36} rx={8} fill="#9FD0E6" opacity={0.6} stroke={LN} strokeWidth={4} />
  </g>
);
/** a small paper receipt */
export const Receipt: React.FC<{ x: number; y: number; s?: number; rot?: number; paid?: string }> = ({ x, y, s = 1, rot = 0, paid = '50% PAID' }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-120,-170 H120 V150 l-20,20 -20,-20 -20,20 -20,-20 -20,20 -20,-20 -20,20 -20,-20 -20,20 -20,-20 -20,20 V-170 Z" fill="#FFFDF4" stroke={LN} strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-90,${-120 + i * 40} H${60 - (i % 2) * 40}`} stroke="#9A9080" strokeWidth={8} />)}
    <text x={0} y={90} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={38} fill="#B5303A">{paid}</text>
  </g>
);
/** a gold wedding ring lying on the table */
export const Ring: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><Glow x={0} y={-10} r={160} color="#FFD27A" o={0.4 + Math.sin(f / 10) * 0.1} /><ellipse cx={0} cy={0} rx={70} ry={30} fill="none" stroke={GOLDD} strokeWidth={22} /><ellipse cx={0} cy={-6} rx={70} ry={30} fill="none" stroke={GOLD} strokeWidth={16} /><circle cx={0} cy={-38} r={14} fill="#E8F6FF" stroke={LN} strokeWidth={3} /></g>
);
/** a woman's handbag */
export const Handbag: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M-60,-120 Q0,-220 60,-120" stroke="#3A2A2A" strokeWidth={14} fill="none" /><path d="M-120,-120 H120 L100,40 H-100 Z" fill="#8E2638" stroke={LN} strokeWidth={5} /><path d="M-110,-80 H110" stroke={lt('#8E2638')} strokeWidth={6} /><rect x={-20} y={-90} width={40} height={30} rx={6} fill={GOLD} stroke={LN} strokeWidth={3} /></g>
);
/** a small cake with one candle, for the forgotten anniversary */
export const Cake: React.FC<{ x: number; y: number; s?: number; f?: number; lit?: number; num?: string }> = ({ x, y, s = 1, f = 0, lit = 1, num = '12' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {lit > 0 && <Glow x={0} y={-230} r={220} color="#FFC46A" o={0.5 * lit} />}
    <ellipse cx={0} cy={0} rx={190} ry={34} fill="#E9DCC4" stroke={LN} strokeWidth={4} />
    <rect x={-150} y={-150} width={300} height={140} fill="#F4D6E0" stroke={LN} strokeWidth={5} /><path d="M-150,-120 q37,30 75,0 q37,30 75,0 q37,30 75,0 q37,30 75,0" stroke="#C2506B" strokeWidth={10} fill="none" />
    <rect x={-8} y={-230} width={16} height={80} fill="#9FD0E6" stroke={LN} strokeWidth={3} />
    {lit > 0 && <path d={`M0,-235 q${-16 + Math.sin(f / 4) * 4},-30 0,-60 q${16 + Math.sin(f / 5) * 4},30 0,60`} fill="#FFB43A" stroke={LN} strokeWidth={2} />}
    <text x={0} y={-60} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={44} fill="#8E2638">{num}</text>
  </g>
);

// ======== reel 024: the car, the passenger seat and its clues ========
const PINK = '#E25C8E', INK = '#2A4A9A';
/** inside the car, seen from the driver's side: roof lining, side window (sky + passing street), door panel, floor */
export const Cabin: React.FC<{ f: number; night?: number; drive?: number }> = ({ f, night = 0, drive = 0 }) => {
  const sky = mix('#BFE2F2', '#1A2248', night), sc = f * drive * 14;
  return (
    <g>
      <rect x={-1800} y={-2600} width={3600} height={2800} fill={mix('#6A6470', '#2A2636', night)} />
      <g><defs><clipPath id="cabwin"><path d="M-1500,-1500 Q-1400,-1760 -1100,-1780 L1050,-1780 Q1300,-1760 1380,-1500 L1380,-1000 L-1500,-1000 Z" /></clipPath></defs>
        <g clipPath="url(#cabwin)"><rect x={-1600} y={-1900} width={3200} height={1000} fill={sky} />
          {Array.from({ length: 14 }, (_, i) => { const x = ((i * 320 - sc) % 4480 + 4480) % 4480 - 2240, h = 260 + rnd(i * 7) * 420; return <rect key={i} x={x} y={-1000 - h} width={250} height={h} fill={mix(['#D9B48A', '#C9A27A', '#E0C49A'][i % 3], '#2F3A5E', night)} stroke={LN} strokeWidth={4} />; })}
          {Array.from({ length: 10 }, (_, i) => { const x = ((i * 460 - sc * 1.8) % 4600 + 4600) % 4600 - 2300; return <g key={'p' + i} transform={`translate(${x},-1000)`}><path d="M0,0 L0,-380" stroke="#5A3A2A" strokeWidth={22} /><path d="M0,-380 q-120,-20 -180,60 M0,-380 q120,-20 180,60 M0,-380 q-60,-90 -150,-110 M0,-380 q60,-90 150,-110" stroke={mix('#3E8A4A', '#1E3A2A', night)} strokeWidth={26} fill="none" strokeLinecap="round" /></g>; })}
          {night > 0.5 && Array.from({ length: 6 }, (_, i) => <Glow key={'l' + i} x={((i * 700 - sc) % 4200 + 4200) % 4200 - 2100} y={-1400} r={160} color="#FFD27A" o={0.5} />)}</g>
        <path d="M-1500,-1500 Q-1400,-1760 -1100,-1780 L1050,-1780 Q1300,-1760 1380,-1500 L1380,-1000 L-1500,-1000 Z" fill="none" stroke="#2A2632" strokeWidth={40} /></g>
      <rect x={-1800} y={-1000} width={3600} height={60} fill={mix('#4A4452', '#1E1A28', night)} />
      <rect x={-1800} y={-940} width={3600} height={1200} fill={mix('#8A8290', '#3A3446', night)} />
      <path d="M-1800,-700 H1800" stroke={mix('#A49CAA', '#4A4458', night)} strokeWidth={10} />
      <rect x={-1800} y={0} width={3600} height={300} fill={mix('#3A3440', '#16121E', night)} />
    </g>
  );
};
/** the dashboard and windscreen at the front (right) of the cabin */
export const Dash: React.FC<{ x: number; y: number; night?: number }> = ({ x, y, night = 0 }) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M0,-1000 L360,-1700 L700,-1700 L700,-700 Z" fill={mix('#BFE2F2', '#1A2248', night)} stroke="#2A2632" strokeWidth={30} />
    <path d="M-60,-620 Q20,-760 200,-790 L700,-800 L700,0 L80,0 Q-40,-260 -60,-620 Z" fill={mix('#4A4452', '#221E2C', night)} stroke={LN} strokeWidth={6} />
    <rect x={90} y={-520} width={300} height={140} rx={16} fill={mix('#3A3440', '#1A1622', night)} stroke={LN} strokeWidth={4} /><circle cx={340} cy={-450} r={14} fill="#B8BEC8" />
    <path d="M-40,-640 Q60,-720 220,-740" stroke={lt('#4A4452')} strokeWidth={6} fill="none" opacity={0.6} />
  </g>
);
/** the passenger seat, side view facing right, on its rails; pos 0 = all the way back, 1 = all the way forward */
export const Seat: React.FC<{ x: number; y: number; s?: number; pos?: number; f?: number; belt?: boolean; note?: React.ReactNode; onSeat?: React.ReactNode; color?: string }> = ({ x, y, s = 1, pos = 0.4, f = 0, belt = true, note, onSeat, color = '#5A3A2E' }) => {
  const dx = (pos - 0.5) * 440;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-30, 0].map((o, i) => <g key={i}><rect x={-420} y={-52 + o} width={840} height={22} rx={8} fill={i ? '#8A8E98' : '#5A5E68'} stroke={LN} strokeWidth={4} />{Array.from({ length: 14 }, (_, j) => <rect key={j} x={-400 + j * 58} y={-48 + o} width={14} height={14} fill="#3A3E48" />)}</g>)}
      <g transform={`translate(${dx},0)`}>
        <path d="M-200,-60 L-200,-140 M160,-60 L160,-140" stroke="#3A3E48" strokeWidth={26} />
        <rect x={-290} y={-260} width={520} height={130} rx={50} fill={color} stroke={LN} strokeWidth={6} /><path d="M-260,-250 H190" stroke={lt(color)} strokeWidth={8} opacity={0.6} />
        <g transform="translate(-250,-210) rotate(-14)"><rect x={-90} y={-640} width={170} height={660} rx={60} fill={color} stroke={LN} strokeWidth={6} /><rect x={-60} y={-610} width={30} height={600} rx={14} fill={sd(color)} />
          <rect x={-70} y={-820} width={130} height={150} rx={40} fill={color} stroke={LN} strokeWidth={6} /><path d="M-30,-670 V-640 M30,-670 V-640" stroke="#8A8E98" strokeWidth={12} /></g>
        {onSeat}
        {belt && <g><path d="M-420,-940 L60,-280" stroke="#22222A" strokeWidth={30} strokeLinecap="round" /><rect x={40} y={-300} width={70} height={46} rx={10} fill="#B8BEC8" stroke={LN} strokeWidth={4} transform="rotate(-36 75 -277)" />{note && <g transform="translate(-200,-620) rotate(-52)">{note}</g>}</g>}
      </g>
    </g>
  );
};
/** the sun visor with its little vanity mirror: open 0..1, lip = lipstick mark on the mirror */
export const Visor: React.FC<{ x: number; y: number; s?: number; open?: number; lip?: number; f?: number }> = ({ x, y, s = 1, open = 1, lip = 0, f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-300} y={-30} width={600} height={40} rx={18} fill="#3A3440" stroke={LN} strokeWidth={5} />
    <g transform={`scale(1,${0.15 + open * 0.85})`}>
      <rect x={-280} y={0} width={560} height={260} rx={30} fill="#CFC6BA" stroke={LN} strokeWidth={6} />
      <rect x={-200} y={50} width={400} height={170} rx={12} fill="#9FC8DA" stroke={LN} strokeWidth={5} />
      <path d={`M${-160 + Math.sin(f / 20) * 20},70 l70,0 l-110,140 l-70,0 Z`} fill="#FFFFFF" opacity={0.35} />
      {lip > 0 && <g transform="translate(40,140)" opacity={lip}><path d="M-60,0 Q-30,-34 0,-12 Q30,-34 60,0 Q30,10 0,4 Q-30,10 -60,0 Z" fill="#C2183A" /><path d="M-56,6 Q0,52 56,6 Q0,22 -56,6 Z" fill="#A8102E" /></g>}
    </g>
  </g>
);
/** a small pink hairpin with a bead; glint 0..1 */
export const Hairpin: React.FC<{ x: number; y: number; s?: number; rot?: number; glint?: number }> = ({ x, y, s = 1, rot = 0, glint = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {glint > 0 && <Glow x={60} y={0} r={160} color="#FFC0D8" o={0.6 * glint} />}
    <path d="M-120,-14 L130,-14 Q150,-14 150,0 Q150,14 130,14 L-120,14" fill="none" stroke={PINK} strokeWidth={14} strokeLinecap="round" />
    <path d="M-120,-14 Q-70,-30 -20,-14 Q30,2 80,-14" fill="none" stroke={PINK} strokeWidth={10} />
    <circle cx={-110} cy={-20} r={30} fill="#F7A8C8" stroke={LN} strokeWidth={4} /><circle cx={-120} cy={-30} r={9} fill="#FFFFFF" opacity={0.8} />
    {glint > 0 && <path d="M60,-80 V-40 M60,40 V80 M20,0 H-10 M100,0 H130" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={glint} />}
  </g>
);
/** a hand-written note: front (Huda, blue ink), back (Lamya's reply, pink ink), last (both hands); k reveals the lines */
export const Note: React.FC<{ x: number; y: number; s?: number; rot?: number; side?: 'front' | 'back' | 'last' | 'blank'; k?: number }> = ({ x, y, s = 1, rot = 0, side = 'front', k = 1 }) => {
  const L1: [string, string, number][] = side === 'front' ? [['THIS SEAT', INK, 70], ['IS MINE.', INK, 70], ['- HUDA', INK, 54]]
    : side === 'back' ? [['HE TOLD ME', PINK, 54], ['YOU LEFT HIM', PINK, 54], ['2 YEARS AGO.', PINK, 54], ['- LAMYA', PINK, 46], ['+968 •••• ••••', PINK, 40]]
    : side === 'last' ? [["DON'T", INK, 78], ['CALL US.', PINK, 78], ['H.     L.', '#3A2A2A', 50]] : [];
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-230} y={-200} width={460} height={400} rx={6} fill="#FFF8E6" stroke={LN} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-200,${-140 + i * 60} H200`} stroke="#C8D8EA" strokeWidth={3} />)}
      {L1.map(([t, c, fs], i) => { const o = clamp(k * L1.length - i); return <text key={i} x={side === 'last' && i === 2 ? 0 : -200} y={-120 + i * (side === 'back' ? 68 : 100) + (side === 'last' ? 20 : 0)} textAnchor={side === 'last' && i === 2 ? 'middle' : 'start'} fontFamily="'Baloo 2'" fontWeight={800} fontSize={fs} fill={c} opacity={o} transform={`rotate(${(rnd(i + 3) - 0.5) * 4})`}>{t}</text>; })}
    </g>
  );
};
export const HouseKey: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <circle cx={-110} cy={0} r={70} fill="#E8B84A" stroke={LN} strokeWidth={5} /><circle cx={-110} cy={0} r={26} fill="#5A3A2E" />
    <path d="M-40,-18 H160 V18 H140 V48 H112 V18 H92 V40 H66 V18 H-40 Z" fill="#E8B84A" stroke={LN} strokeWidth={5} /><path d="M-30,-6 H150" stroke={lt('#E8B84A')} strokeWidth={6} />
    <circle cx={-170} cy={-60} r={30} fill="none" stroke="#8A8E98" strokeWidth={8} />
  </g>
);
/** the house front with the driveway (ground y = 0) */
export const Driveway: React.FC<{ f: number; night?: number; lit?: number }> = ({ f, night = 0, lit = 1 }) => {
  const sky = mix('#F7D9A8', '#141A3A', night), wall = mix('#E9D2AE', '#4A4466', night);
  return (
    <g>
      <rect x={-2000} y={-2800} width={4000} height={2800} fill={sky} />
      {night < 0.5 && <circle cx={900} cy={-1900} r={140} fill="#FFE8B0" opacity={0.9} />}
      <rect x={-1500} y={-1500} width={3000} height={1500} fill={wall} stroke={LN} strokeWidth={6} />
      <rect x={-1560} y={-1560} width={3120} height={70} fill={sd(wall)} stroke={LN} strokeWidth={5} />
      {[-1100, 700].map((wx, i) => <g key={i}><rect x={wx} y={-1260} width={360} height={300} fill={night > 0.5 ? (lit ? '#FFD27A' : '#1E1A34') : '#9FC8DA'} stroke={LN} strokeWidth={6} /><path d={`M${wx + 180},-1260 V-960`} stroke={LN} strokeWidth={8} /></g>)}
      <g transform="translate(-200,0)"><rect x={-170} y={-760} width={340} height={760} rx={10} fill="#7A4A2E" stroke={LN} strokeWidth={6} /><path d="M-170,-760 Q0,-880 170,-760" fill={sd(wall)} stroke={LN} strokeWidth={6} /><circle cx={110} cy={-380} r={14} fill="#E8B84A" /></g>
      {night > 0.5 && lit > 0 && <Glow x={-200} y={-860} r={260} color="#FFD27A" o={0.5} />}
      <g transform={`translate(1350,0)`}><path d={`M0,0 Q${20 + Math.sin(f / 30) * 6},-500 0,-1050`} stroke="#6A4A2E" strokeWidth={46} fill="none" />
        {[-150, -60, 30, 120, 200].map((a, i) => <path key={i} d={`M0,-1050 q${Math.cos(a / 57) * 300},${Math.sin(a / 57) * 200 + Math.sin(f / 22 + i) * 14} ${Math.cos(a / 57) * 420},${Math.sin(a / 57) * 300 + 120}`} stroke={mix('#3E8A4A', '#1E3A2A', night)} strokeWidth={40} fill="none" strokeLinecap="round" />)}</g>
      <rect x={-2000} y={-20} width={4000} height={40} fill={sd(wall)} />
    </g>
  );
};

// ======== reel 025: the repair shop, the restored chat, the gift ========
const SHOP = '#2E5A6E', TEAL = '#4CC3B0';
/** the phone repair shop: teal wall, lit sign, shelves of phones and screens, a bench lamp */
export const RepairShop: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-1800} y={-2400} width={3600} height={2400} fill={SHOP} />
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={-1800 + i * 210} y={-2400} width={10} height={2400} fill={sd(SHOP)} opacity={0.5} />)}
    <rect x={-720} y={-1600} width={1440} height={150} rx={18} fill="#14202A" stroke={TEAL} strokeWidth={6} />
    <Glow x={0} y={-1525} r={760} ry={180} color={TEAL} o={0.22 + Math.sin(f / 9) * 0.04} />
    <text x={0} y={-1500} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={78} fill={TEAL}>FIX FAST PHONES</text>
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 560},-1020)`}>
      {[0, 1, 2].map((r) => <g key={r}><rect x={-320} y={-300 + r * 210} width={640} height={22} fill="#7A5A44" stroke={LN} strokeWidth={4} />
        {Array.from({ length: 5 }, (_, c) => { const on = rnd(d * 9 + r * 5 + c) > 0.45; return <g key={c} transform={`translate(${-250 + c * 125},${-300 + r * 210})`}><rect x={-34} y={-150} width={68} height={140} rx={12} fill="#1E2230" stroke={LN} strokeWidth={4} /><rect x={-27} y={-140} width={54} height={118} rx={6} fill={on ? mix('#2A3A5A', '#8FD8FF', 0.6 + Math.sin(f / 13 + c + r) * 0.2) : '#2A2A34'} /></g>; })}</g>)}
    </g>)}
    <rect x={-1800} y={-120} width={3600} height={120} fill={sd(SHOP)} />
  </g>
);
/** the repair bench: a counter with tools, a cable and a little lamp */
export const Bench: React.FC<{ x: number; y: number; w?: number; lamp?: number }> = ({ x, y, w = 1000, lamp = 1 }) => (
  <g transform={`translate(${x},${y})`}>
    {lamp > 0 && <Glow x={-w / 2 + 160} y={-430} r={360} color="#FFE3A6" o={0.45 * lamp} />}
    <rect x={-w / 2} y={-300} width={w} height={300} fill="#3A4A52" stroke={LN} strokeWidth={6} />
    <rect x={-w / 2 - 20} y={-330} width={w + 40} height={40} rx={8} fill="#8A9AA2" stroke={LN} strokeWidth={4} />
    <path d={`M${-w / 2 + 160},-330 L${-w / 2 + 120},-500 L${-w / 2 + 230},-560`} stroke="#22262E" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d={`M${-w / 2 + 200},-590 l80,-10 l-10,70 Z`} fill="#E8B84A" stroke={LN} strokeWidth={4} />
    <path d={`M${w / 2 - 260},-334 l90,-14 M${w / 2 - 140},-334 l40,-26`} stroke="#C8CED8" strokeWidth={10} strokeLinecap="round" />
    <path d={`M${-60},-332 q80,-40 160,0 t160,0`} stroke="#F4F0E6" strokeWidth={8} fill="none" />
  </g>
);
export type Row = { t: string; me?: boolean; time?: string; from?: string; mine?: boolean };
/** a big phone screen. mode restore: progress bar (k = 0..1); gallery: birthday photos; chat: rows appear by k */
export const ChatPhone: React.FC<{ x: number; y: number; s?: number; rot?: number; f?: number; mode?: 'restore' | 'gallery' | 'chat' | 'off'; k?: number; title?: string; rows?: Row[]; buzz?: number; glow?: number }> = ({ x, y, s = 1, rot = 0, f = 0, mode = 'chat', k = 1, title = 'SALMA (WORK)', rows = [], buzz = 0, glow = 1 }) => {
  const jx = buzz > 0 ? Math.sin(f * 0.9) * 7 * buzz : 0, n = rows.length;
  return (
    <g transform={`translate(${x + jx},${y}) rotate(${rot}) scale(${s})`}>
      {mode !== 'off' && <Glow x={0} y={0} r={620} color="#8FD8FF" o={0.32 * glow} />}
      <rect x={-250} y={-500} width={500} height={1000} rx={70} fill="#15161E" stroke={LN} strokeWidth={8} />
      <rect x={-224} y={-470} width={448} height={940} rx={50} fill={mode === 'off' ? '#101218' : mode === 'chat' ? '#ECE5DA' : '#1E2A4A'} />
      <rect x={-60} y={-458} width={120} height={22} rx={11} fill="#15161E" />
      {mode === 'restore' && <g>
        <text x={0} y={-250} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={44} fill="#A8B8D8">RESTORING</text>
        <text x={0} y={-195} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={44} fill="#A8B8D8">DELETED CHATS</text>
        <circle cx={0} cy={0} r={130} fill="none" stroke="#2E3A5A" strokeWidth={26} />
        <circle cx={0} cy={0} r={130} fill="none" stroke={TEAL} strokeWidth={26} strokeDasharray={`${817 * k} 900`} transform="rotate(-90)" strokeLinecap="round" />
        <text x={0} y={22} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={72} fill="#E8F2FF">{Math.round(k * 100)}%</text>
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-180} y={200 + i * 40} width={(i % 2 ? 260 : 330) * clamp(k * 6 - i)} height={22} rx={11} fill={i % 2 ? '#4CC38A' : '#E8F2FF'} opacity={0.7} />)}
      </g>}
      {mode === 'gallery' && <g>
        <text x={-190} y={-370} fontFamily="'Baloo 2'" fontWeight={800} fontSize={40} fill="#E8F2FF">PHOTOS</text>
        {Array.from({ length: 6 }, (_, i) => { const cx = -105 + (i % 2) * 210, cy = -230 + Math.floor(i / 2) * 220, o = clamp(k * 6 - i); return <g key={i} opacity={o} transform={`translate(${cx},${cy})`}><rect x={-95} y={-95} width={190} height={190} rx={10} fill={['#F4D6E0', '#FFE2B8', '#D8E8F4'][i % 3]} stroke={LN} strokeWidth={3} />
          <circle cx={0} cy={-6} r={36} fill="#E0AE86" stroke={LN} strokeWidth={3} /><path d="M-50,90 q50,-80 100,0" fill="#E890B0" stroke={LN} strokeWidth={3} />{i % 2 === 0 && <rect x={36} y={30} width={10} height={36} fill="#9FD0E6" />}</g>; })}
        <text x={0} y={440} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={34} fill={TEAL}>1ST BIRTHDAY</text>
      </g>}
      {mode === 'chat' && <g>
        <rect x={-224} y={-430} width={448} height={110} fill="#1E5A5A" />
        <circle cx={-160} cy={-376} r={32} fill="#8E2638" /><text x={-160} y={-364} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={34} fill="#FFF">S</text>
        <text x={-112} y={-364} fontFamily="'Baloo 2'" fontWeight={800} fontSize={36} fill="#FFF">{title}</text>
        {rows.map((r, i) => { const o = clamp(k * n - i), w = 30 + r.t.length * 21 + (r.time ? 70 : 0), y0 = -270 + i * 112, xr = r.me ? 200 - w : -200;
          const fill = r.mine ? '#FFE07A' : r.me ? '#CDEFC4' : '#FFFFFF';
          return <g key={i} opacity={o} transform={`translate(0,${(1 - o) * 30})`}><rect x={xr} y={y0} width={w} height={86} rx={24} fill={fill} stroke={LN} strokeWidth={3} />
            <text x={xr + 22} y={y0 + 56} fontFamily="'Baloo 2'" fontWeight={800} fontSize={38} fill="#1A1E2A">{r.t}</text>
            {r.time && <text x={xr + w - 16} y={y0 + 74} textAnchor="end" fontFamily="'Baloo 2'" fontWeight={600} fontSize={22} fill="#6A7080">{r.time}</text>}</g>; })}
      </g>}
      <rect x={-80} y={430} width={160} height={10} rx={5} fill="#A8B8D8" />
    </g>
  );
};
/** a glass of water with a phone sinking in it and bubbles rising; sink = 0..1 */
export const WaterGlass: React.FC<{ x: number; y: number; s?: number; f?: number; sink?: number }> = ({ x, y, s = 1, f = 0, sink = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs><clipPath id="wg25"><path d="M-170,-560 L170,-560 L140,0 L-140,0 Z" /></clipPath></defs>
    <g clipPath="url(#wg25)"><rect x={-200} y={-430} width={400} height={440} fill="#7FC8E8" opacity={0.75} />
      <g transform={`translate(0,${-640 + sink * 420}) rotate(${-14 + sink * 22})`}><rect x={-60} y={-110} width={120} height={220} rx={18} fill="#1E2230" stroke={LN} strokeWidth={4} /><rect x={-50} y={-96} width={100} height={190} rx={10} fill={mix('#8FD8FF', '#2A2A34', sink)} /></g>
      {Array.from({ length: 9 }, (_, i) => { const yy = -40 - (((f * (3 + (i % 3)) + i * 47) % 380)); return <circle key={i} cx={-100 + (i * 27) % 200} cy={yy} r={6 + (i % 3) * 4} fill="none" stroke="#E8F8FF" strokeWidth={3} opacity={sink > 0.3 ? 0.9 : 0} />; })}
      <rect x={-200} y={-436} width={400} height={10} fill="#E8F8FF" opacity={0.7} /></g>
    <path d="M-170,-560 L-140,0 L140,0 L170,-560" fill="none" stroke={LN} strokeWidth={6} /><path d="M-130,-520 L-108,-60" stroke="#FFF" strokeWidth={10} opacity={0.5} />
  </g>
);
/** a gift box with ribbon; open = 0..1 lifts and tips the lid */
export const GiftBox: React.FC<{ x: number; y: number; s?: number; open?: number; f?: number }> = ({ x, y, s = 1, open = 0, f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {open > 0.3 && <Glow x={0} y={-260} r={360} color="#8FD8FF" o={0.5 * open} />}
    <rect x={-200} y={-300} width={400} height={300} fill="#B5303A" stroke={LN} strokeWidth={6} /><rect x={-200} y={-300} width={60} height={300} fill={sd('#B5303A')} opacity={0.5} />
    <rect x={-26} y={-300} width={52} height={300} fill="#F2C94A" stroke={LN} strokeWidth={4} />
    <g transform={`translate(${open * 260},${-open * 260}) rotate(${open * 28})`}>
      <rect x={-224} y={-370} width={448} height={80} fill="#C8404A" stroke={LN} strokeWidth={6} /><rect x={-26} y={-370} width={52} height={80} fill="#F2C94A" stroke={LN} strokeWidth={4} />
      {[-1, 1].map((d) => <path key={d} d={`M0,-370 q${d * 110},${-130 + Math.sin(f / 15) * 6} ${d * 150},-40 q${-d * 60},40 ${-d * 150},40`} fill="#F2C94A" stroke={LN} strokeWidth={4} />)}
    </g>
  </g>
);
/** a swaddled baby (their daughter), held in someone's arms */
export const Baby: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 20) * 3})`}>
    <ellipse cx={0} cy={0} rx={120} ry={70} fill="#F4D6E0" stroke={LN} strokeWidth={5} /><path d="M-100,10 q100,40 200,-10" stroke={lt('#F4D6E0')} strokeWidth={8} fill="none" />
    <circle cx={-92} cy={-30} r={52} fill="#E0AE86" stroke={LN} strokeWidth={5} /><path d="M-130,-60 q38,-40 76,0" fill="#E890B0" stroke={LN} strokeWidth={4} />
    <path d="M-108,-30 q6,4 12,0 M-84,-30 q6,4 12,0" stroke={LN} strokeWidth={4} fill="none" /><path d="M-100,-10 q8,6 16,0" stroke={LN} strokeWidth={3} fill="none" />
  </g>
);
/** a suitcase */
export const Suitcase: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-150} y={-300} width={300} height={300} rx={26} fill="#5A6A8A" stroke={LN} strokeWidth={6} /><path d="M-60,-300 v-50 h120 v50" fill="none" stroke={LN} strokeWidth={14} /><path d="M-150,-200 H150 M-150,-100 H150" stroke={sd('#5A6A8A')} strokeWidth={8} /></g>
);

// ======== reel 026: the court letter, the papers, the open bag, the court ========
const RED = '#B5303A', PAPER = '#FFF8EA', DINK = '#5A3A4A';
const lines = (x: number, y: number, n: number, w: number, gap = 34, c = '#B8A898') => Array.from({ length: n }, (_, i) => <path key={i} d={`M${x},${y + i * gap} H${x + w * (0.6 + rnd(i * 7 + n) * 0.4)}`} stroke={c} strokeWidth={8} strokeLinecap="round" />);
/** a court seal (red wax circle with a balance) */
export const Seal: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 54 }) => (
  <g transform={`translate(${x},${y})`}><circle r={r} fill={RED} stroke={LN} strokeWidth={4} /><circle r={r * 0.72} fill="none" stroke="#E87A80" strokeWidth={4} />
    <g transform={`scale(${r / 54})`}><path d="M0,-28 V24 M-22,-16 H22 M-30,24 H30" stroke="#FFE3C0" strokeWidth={5} strokeLinecap="round" /><path d="M-30,-14 l-10,20 h20 Z M30,-14 l-10,20 h20 Z" fill="#FFE3C0" /></g></g>
);
/** the registered letter from the court: red band, seal, name; open lifts the paper out */
export const CourtLetter: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: number; f?: number }> = ({ x, y, s = 1, rot = 0, open = 0, f = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {open > 0 && <g transform={`translate(0,${-open * 230})`}><rect x={-230} y={-200} width={460} height={300} fill={PAPER} stroke={LN} strokeWidth={5} />{lines(-190, -150, 6, 360)}</g>}
    <rect x={-290} y={-180} width={580} height={360} rx={10} fill="#E9D7B6" stroke={LN} strokeWidth={6} />
    <path d={`M-290,-180 L0,${-180 + 190 * (1 - open * 1.8)} L290,-180`} fill={sd('#E9D7B6')} stroke={LN} strokeWidth={5} />
    <rect x={-290} y={60} width={580} height={64} fill={RED} /><text x={0} y={106} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={44} fill="#FFF4DC">REGISTERED</text>
    <text x={-250} y={30} fontFamily="'Baloo 2'" fontWeight={800} fontSize={40} fill={DINK}>TO: ABDULLAH</text>
    <Seal x={200} y={-30} r={56 + Math.sin(f / 8) * 2} />
  </g>
);
/** a formal paper: a title band, body lines, a name line, optional seal */
export const Paper: React.FC<{ x: number; y: number; s?: number; rot?: number; title: string; name?: string; sub?: string; color?: string; seal?: boolean; shine?: number }> = ({ x, y, s = 1, rot = 0, title, name, sub, color = '#2E5A6E', seal, shine = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {shine > 0 && <Glow x={0} y={0} r={560} color="#FFD27A" o={0.55 * shine} />}
    <rect x={-260} y={-340} width={520} height={680} fill={PAPER} stroke={LN} strokeWidth={6} />
    <rect x={-260} y={-340} width={520} height={110} fill={color} /><text x={0} y={-268} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={title.length > 15 ? 38 : 46} fill="#FFF4DC">{title}</text>
    {lines(-210, -170, 5, 420)}
    {name && <><text x={0} y={90} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={72} fill={LN}>{name}</text><path d="M-200,112 H200" stroke={color} strokeWidth={5} /></>}
    {sub && <text x={0} y={180} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={38} fill={RED}>{sub}</text>}
    {lines(-210, 230, 2, 260)}
    {seal && <Seal x={170} y={250} r={60} />}
  </g>
);
/** a bank transfer slip */
export const Slip: React.FC<{ x: number; y: number; s?: number; rot?: number; month?: string }> = ({ x, y, s = 1, rot = 0, month = 'JAN' }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-220} y={-120} width={440} height={240} rx={10} fill="#EAF4EE" stroke={LN} strokeWidth={5} /><rect x={-220} y={-120} width={440} height={56} rx={10} fill="#3E8A6A" />
    <text x={-196} y={-80} fontFamily="'Alfa Slab One'" fontSize={30} fill="#FFF4DC">TRANSFER · {month}</text>
    <text x={-196} y={0} fontFamily="'Baloo 2'" fontWeight={800} fontSize={44} fill={LN}>TO: REEM</text>
    {lines(-196, 50, 2, 300, 30, '#9AB8A8')}
  </g>
);
/** an open suitcase seen from the front-top: lid up, folded clothes, papers laid on top (k 0..3 = how many) */
export const OpenBag: React.FC<{ x: number; y: number; s?: number; k?: number; lid?: number }> = ({ x, y, s = 1, k = 0, lid = 1 }) => {
  const c = '#5A6A8A';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`translate(0,-300) scale(1,${0.15 + lid * 0.85})`}><rect x={-330} y={-420} width={660} height={420} rx={30} fill={sd(c)} stroke={LN} strokeWidth={6} /><rect x={-290} y={-380} width={580} height={340} rx={20} fill="#3A4466" /></g>
      <rect x={-340} y={-300} width={680} height={300} rx={30} fill={c} stroke={LN} strokeWidth={6} /><path d="M-340,-200 H340" stroke={sd(c)} strokeWidth={8} />
      {['#F4F0E6', '#E2D8C2', '#F4F0E6'].map((cl, i) => <rect key={i} x={-280 + i * 190} y={-330} width={180} height={70} rx={14} fill={cl} stroke={LN} strokeWidth={4} />)}
      {k > 0 && <g transform={`translate(-170,${-370 - (1 - clamp(k)) * 200}) rotate(-8) scale(0.36)`} opacity={clamp(k * 2)}><Paper x={0} y={0} title="MARRIAGE CONTRACT" name="ABDULLAH" color={RED} seal /></g>}
      {k > 1 && <g transform={`translate(20,${-380 - (1 - clamp(k - 1)) * 200}) rotate(4) scale(0.36)`} opacity={clamp((k - 1) * 2)}><Paper x={0} y={0} title="FLAT LEASE" name="ABDULLAH" /></g>}
      {k > 2 && <g transform={`translate(210,${-350 - (1 - clamp(k - 2)) * 200}) rotate(10) scale(0.5)`} opacity={clamp((k - 2) * 2)}><Slip x={0} y={0} /></g>}
    </g>
  );
};
/** the court building: pale stone, columns, steps, a sign */
export const Court: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-2000} y={-2800} width={4000} height={2800} fill="#F2D9A8" /><circle cx={-900} cy={-2000} r={150} fill="#FFF0C0" opacity={0.9} />
    <g transform="translate(0,0)"><path d="M-1100,-1700 L0,-2150 L1100,-1700 Z" fill="#E8DCC4" stroke={LN} strokeWidth={6} /><Seal x={0} y={-1860} r={90} />
      <rect x={-1050} y={-1700} width={2100} height={110} fill="#D8CAB0" stroke={LN} strokeWidth={5} /><text x={0} y={-1625} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={78} fill={DINK}>FAMILY COURT</text>
      {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={-950 + i * 360} y={-1590} width={110} height={1300} fill="#EFE5D2" stroke={LN} strokeWidth={5} /><rect x={-930 + i * 360} y={-1590} width={26} height={1300} fill="#FFFFFF" opacity={0.5} /></g>)}
      <rect x={-1050} y={-290} width={2100} height={80} fill="#D8CAB0" stroke={LN} strokeWidth={5} />{[0, 1, 2].map((i) => <rect key={i} x={-1150 - i * 60} y={-210 + i * 70} width={2300 + i * 120} height={70} fill={i % 2 ? '#CFC0A4' : '#DCCDB2'} stroke={LN} strokeWidth={4} />)}
      <rect x={-170} y={-1100} width={340} height={810} fill="#6B4A3A" stroke={LN} strokeWidth={6} /><Glow x={0} y={-700} r={300} color="#FFE3A6" o={0.25 + Math.sin(f / 30) * 0.05} /></g>
  </g>
);
/** a wall calendar page */
export const CalPage: React.FC<{ x: number; y: number; s?: number; day?: string; rot?: number }> = ({ x, y, s = 1, day = 'THU', rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-120} y={-150} width={240} height={300} rx={10} fill={PAPER} stroke={LN} strokeWidth={5} /><rect x={-120} y={-150} width={240} height={80} rx={10} fill={RED} /><text x={0} y={-94} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={44} fill="#FFF4DC">{day}</text><circle cx={-60} cy={-160} r={12} fill={LN} /><circle cx={60} cy={-160} r={12} fill={LN} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-96 + (i % 4) * 52} y={-40 + Math.floor(i / 4) * 60} width={36} height={36} fill={i === 9 ? RED : '#E2D8C2'} />)}</g>
);
/** a desk with its drawer pulled out (open 0..1) */
export const DrawerDesk: React.FC<{ x: number; y: number; open?: number; w?: number }> = ({ x, y, open = 0, w = 860 }) => {
  const c = '#6B4A32';
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-w / 2} y={-300} width={w} height={300} fill={sd(c)} stroke={LN} strokeWidth={5} />
      <rect x={-w / 2 - 20} y={-326} width={w + 40} height={34} rx={8} fill={c} stroke={LN} strokeWidth={5} /><path d={`M${-w / 2},-316 H${w / 2}`} stroke={lt(c)} strokeWidth={5} />
      <g transform={`translate(${-open * 40},${open * 70}) scale(${1 + open * 0.12})`}><rect x={-260} y={-270} width={520} height={130} fill={c} stroke={LN} strokeWidth={5} /><rect x={-40} y={-220} width={80} height={20} rx={8} fill="#E8B84A" stroke={LN} strokeWidth={3} />
        {open > 0.3 && <g opacity={clamp((open - 0.3) * 3)}><rect x={-220} y={-300} width={160} height={40} fill={PAPER} stroke={LN} strokeWidth={3} transform="rotate(-6 -140 -280)" /><rect x={-20} y={-304} width={170} height={44} fill="#EAF4EE" stroke={LN} strokeWidth={3} transform="rotate(5 60 -282)" /><rect x={120} y={-298} width={120} height={36} fill={PAPER} stroke={LN} strokeWidth={3} /></g>}</g>
    </g>
  );
};

// ---- reel 028: hotel lobby, account statement, laptop, house door
/** a luxury hotel lobby: marble wall, columns, chandelier, reception desk with a brass bell */
export const Lobby: React.FC<{ f: number; dusk?: number }> = ({ f, dusk = 0.4 }) => {
  const wall = mix('#E8D8BC', '#5A4A5E', dusk * 0.6);
  return (
    <g>
      <rect x={-1800} y={-2400} width={3600} height={2400} fill={wall} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-1700 + i * 420},-2400 q60,900 -40,2400`} stroke={sd(wall)} strokeWidth={4} fill="none" opacity={0.25} />)}
      {[-980, 980].map((x) => <g key={x} transform={`translate(${x},0)`}><rect x={-90} y={-2000} width={180} height={2000} fill={lt(wall)} stroke={LN} strokeWidth={6} /><rect x={-60} y={-2000} width={30} height={2000} fill={sd(wall)} opacity={0.3} /><rect x={-120} y={-120} width={240} height={120} fill={GOLD} stroke={LN} strokeWidth={5} /><rect x={-120} y={-2040} width={240} height={60} fill={GOLD} stroke={LN} strokeWidth={5} /></g>)}
      <g transform="translate(0,-1250)">
        <path d="M0,-600 V-120" stroke={GOLDD} strokeWidth={8} />
        {Array.from({ length: 7 }, (_, i) => { const a = (i - 3) * 70; return <g key={i}><path d={`M0,-120 Q${a},-60 ${a * 1.4},0`} stroke={GOLD} strokeWidth={6} fill="none" /><circle cx={a * 1.4} cy={14} r={16} fill="#FFF4DC" opacity={0.7 + noise(f / 7, i) * 0.3} /></g>; })}
      </g>
      <Glow x={0} y={-1230} r={700} color="#FFE2A8" o={0.35} />
      <g transform="translate(-420,-120)"><rect x={-300} y={-260} width={600} height={260} fill="#3A2A2A" stroke={LN} strokeWidth={6} /><rect x={-320} y={-290} width={640} height={40} rx={8} fill="#F2E6D0" stroke={LN} strokeWidth={5} /><text x={0} y={-150} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={52} fill={GOLD}>RECEPTION</text><path d="M180,-290 a30,30 0 0 1 60,0 Z" fill={GOLD} stroke={LN} strokeWidth={4} /></g>
      <rect x={-1800} y={-120} width={3600} height={120} fill={sd(wall)} />
    </g>
  );
};
/** a lobby armchair (two-seat) */
export const Armchair: React.FC<{ x: number; y: number; s?: number; color?: string; flip?: boolean }> = ({ x, y, s = 1, color = '#7A2E3A', flip }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <rect x={-200} y={-380} width={400} height={240} rx={40} fill={sd(color)} stroke={LN} strokeWidth={5} />
    <rect x={-220} y={-170} width={440} height={110} rx={26} fill={color} stroke={LN} strokeWidth={5} />
    <rect x={-250} y={-260} width={70} height={200} rx={30} fill={color} stroke={LN} strokeWidth={5} />
    <rect x={180} y={-260} width={70} height={200} rx={30} fill={color} stroke={LN} strokeWidth={5} />
    <path d="M-190,-60 v60 M190,-60 v60" stroke={GOLDD} strokeWidth={14} />
  </g>
);
/** a hotel key card */
export const KeyCard: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-80} y={-50} width={160} height={100} rx={12} fill="#1E2A44" stroke={LN} strokeWidth={4} /><rect x={-60} y={-30} width={50} height={36} rx={6} fill={GOLD} /><text x={40} y={30} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={28} fill="#F2E6D0">512</text></g>
);
/** a company card statement: rows, with the hotel rows marked as they light (hl 0..1) */
export const STATEMENT = [['THU', 'GRAND HOTEL', 'CLIENT MEETING'], ['MON', 'OFFICE SUPPLIES', ''], ['THU', 'GRAND HOTEL', 'CLIENT MEETING'], ['TUE', 'FUEL', ''], ['THU', 'GRAND HOTEL', 'CLIENT MEETING'], ['WED', 'PRINTING', ''], ['THU', 'GRAND HOTEL', 'CLIENT MEETING']];
export const Statement: React.FC<{ x: number; y: number; s?: number; rot?: number; hl?: number; rows?: number }> = ({ x, y, s = 1, rot = 0, hl = 0, rows = 7 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-300} y={-400} width={600} height={800} rx={8} fill={PAPER} stroke={LN} strokeWidth={5} />
    <rect x={-300} y={-400} width={600} height={90} rx={8} fill="#2E3A5E" /><text x={0} y={-342} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={38} fill="#F2E6D0">COMPANY CARD</text>
    {STATEMENT.slice(0, rows).map(([d, w, n], i) => { const hot = w === 'GRAND HOTEL'; const k = hot ? clamp(hl * 4 - Math.floor(i / 2)) : 0; return <g key={i} transform={`translate(0,${-260 + i * 92})`}>
      {k > 0 && <rect x={-280} y={-34} width={560 * k} height={64} rx={6} fill="#FFD84A" opacity={0.75} />}
      <text x={-270} y={10} fontFamily="'Alfa Slab One'" fontSize={26} fill={DINK}>{d}</text>
      <text x={-180} y={10} fontFamily="'Alfa Slab One'" fontSize={26} fill={hot ? RED : DINK}>{w}</text>
      {n && <text x={270} y={10} textAnchor="end" fontFamily="'Alfa Slab One'" fontSize={20} fill={DINK}>{n}</text>}
    </g>; })}
  </g>
);
/** a laptop on a desk, screen glow; children draw on the screen (screen box 440x280 centred at 0,-200) */
export const Laptop: React.FC<{ x: number; y: number; s?: number; glow?: number; children?: React.ReactNode }> = ({ x, y, s = 1, glow = 1, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-250} y={-360} width={500} height={320} rx={16} fill="#2A2E3A" stroke={LN} strokeWidth={5} />
    <rect x={-220} y={-340} width={440} height={280} fill={mix('#1A2238', '#9FD8FF', glow * 0.25)} />
    <g>{children}</g>
    <path d="M-290,-40 H290 L320,0 H-320 Z" fill="#8A8E9A" stroke={LN} strokeWidth={5} />
  </g>
);
/** a front door of a house, opening (open 0..1) */
export const HouseDoor: React.FC<{ x: number; y: number; open?: number; color?: string }> = ({ x, y, open = 0, color = '#7A4A2E' }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-200} y={-820} width={400} height={820} fill="#2A1A14" stroke={LN} strokeWidth={6} />
    <g transform={`translate(-200,0) scale(${1 - open * 0.8},1)`}><rect x={0} y={-820} width={400} height={820} fill={color} stroke={LN} strokeWidth={6} /><rect x={40} y={-760} width={320} height={300} fill="none" stroke={sd(color)} strokeWidth={6} /><rect x={40} y={-400} width={320} height={330} fill="none" stroke={sd(color)} strokeWidth={6} /><circle cx={350} cy={-410} r={16} fill={GOLD} stroke={LN} strokeWidth={3} /></g>
  </g>
);
