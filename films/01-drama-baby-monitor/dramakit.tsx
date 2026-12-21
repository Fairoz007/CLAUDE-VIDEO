// The Baby Monitor (long cheating drama): cast, sets and props, drawn in the kit's manner
// (dark outline, flat fill, one darker side, one light edge). Living room, café, street and car come from kit21.tsx.
import React from 'react';
import { clamp, mix, noise, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN } from './kit21';

const sd = (c: string) => mix(c, '#24093f', 0.3), lt = (c: string) => mix(c, '#fff8ea', 0.35);
const DISP = "'Alfa Slab One'", CAP = "'Baloo 2'";

// ---- cast (invented people)
export const K: Record<string, Look> = {
  noura: { skin: '#D7A07A', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#2C2436', bottom: '#2C2436', hat: 'scarf', hatColor: '#3E6E8E', eye: '#4A2F22', seed: 11 },
  fahad: { skin: '#C48A60', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#7A2E3A', beard: true, mustache: true, eye: '#3A2414', seed: 42 },
  hessa: { skin: '#E2B08A', hair: 'long', hairColor: '#2A1A14', outfit: 'dress', top: '#1E1A22', bottom: '#1E1A22', hat: 'scarf', hatColor: '#141016', eye: '#3C2A20', seed: 27 },
  mother: { skin: '#C9926C', hair: 'long', hairColor: '#3A3030', outfit: 'dress', top: '#5A2E4A', bottom: '#3A2232', hat: 'scarf', hatColor: '#222028', glasses: true, eye: '#3A2414', seed: 7 },
  ummfahad: { skin: '#BE8660', hair: 'long', hairColor: '#4A4040', outfit: 'dress', top: '#2F4A3A', bottom: '#22362A', hat: 'scarf', hatColor: '#1A1A1E', eye: '#3A2414', seed: 19 },
  abuhessa: { skin: '#B07A52', hair: 'short', hairColor: '#8A8480', outfit: 'coat', top: '#F2EEE4', trim: '#C9962F', bottom: '#F2EEE4', hat: 'massar', hatColor: '#E8E2D4', beard: true, mustache: true, glasses: true, eye: '#3A2414', seed: 53 },
  abufahad: { skin: '#B98258', hair: 'short', hairColor: '#9A948E', outfit: 'coat', top: '#E9E4D8', trim: '#8A7A5A', bottom: '#E9E4D8', hat: 'massar', hatColor: '#3A5A7A', beard: true, mustache: true, eye: '#3A2414', seed: 61 },
  clerk: { skin: '#D0A07C', hair: 'side', hairColor: '#2A1A14', outfit: 'suit', top: '#3E4A66', vest: '#2E3850', tie: '#8E2638', bottom: '#2E3850', eye: '#3A2414', seed: 71 },
};

// ---- the baby, swaddled (held or in the crib)
export const Baby: React.FC<{ x: number; y: number; s?: number; f: number; rot?: number; awake?: number }> = ({ x, y, s = 1, f, rot = 0, awake = 0 }) => {
  const br = Math.sin(f / 18) * 3;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={120} ry={62 + br * 0.4} fill="#F2E6F6" stroke={LN} strokeWidth={5} />
      <path d="M-100,10 Q0,50 100,10" stroke="#D6C2E6" strokeWidth={8} fill="none" />
      <circle cx={-80} cy={-6} r={50} fill="#E3B08A" stroke={LN} strokeWidth={5} />
      <path d="M-128,-20 Q-80,-70 -34,-24" fill="#9CC8E8" stroke={LN} strokeWidth={4} />
      {awake > 0.5 ? <><circle cx={-96} cy={-4} r={5} fill={LN} /><circle cx={-70} cy={-4} r={5} fill={LN} /></> : <><path d="M-102,-2 q6,5 12,0 M-76,-2 q6,5 12,0" stroke={LN} strokeWidth={4} fill="none" /></>}
      <ellipse cx={-82} cy={16} rx={7} ry={4 + Math.max(0, br) * 0.6} fill="#B5605A" />
    </g>
  );
};

export const Crib: React.FC<{ x: number; y: number; s?: number; f: number; baby?: boolean; mobile?: boolean }> = ({ x, y, s = 1, f, baby = true, mobile = true }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-360} y={-420} width={720} height={40} rx={14} fill="#E8D7B8" stroke={LN} strokeWidth={5} />
    {baby && <Baby x={40} y={-410} s={0.9} f={f} />}
    {Array.from({ length: 13 }, (_, i) => <rect key={i} x={-340 + i * 55} y={-520} width={16} height={460} fill="#F4EAD6" stroke={LN} strokeWidth={3} />)}
    <rect x={-380} y={-560} width={760} height={46} rx={16} fill="#F4EAD6" stroke={LN} strokeWidth={5} />
    <path d="M-370,-546 H370" stroke="#FFFFFF" strokeWidth={5} opacity={0.6} />
    <rect x={-380} y={-100} width={760} height={50} rx={12} fill="#DCC8A6" stroke={LN} strokeWidth={5} />
    <rect x={-380} y={-60} width={30} height={60} fill={LN} /><rect x={350} y={-60} width={30} height={60} fill={LN} />
    {mobile && <g transform={`translate(-150,-900) rotate(${Math.sin(f / 40) * 8})`}><path d="M0,0 V120" stroke={LN} strokeWidth={4} /><path d="M-130,120 H130" stroke={LN} strokeWidth={5} />
      {[-120, -40, 40, 120].map((mx, i) => <g key={i} transform={`translate(${mx},${170 + Math.sin(f / 20 + i) * 8})`}><path d={`M0,-50 V-10`} stroke={LN} strokeWidth={3} /><circle r={22} fill={['#E8B84A', '#9CC8E8', '#E88AA6', '#8ACB9A'][i]} stroke={LN} strokeWidth={3} /></g>)}</g>}
  </g>
);

/** the camera on the nursery wall; rec = red light blinking */
export const WallCam: React.FC<{ x: number; y: number; s?: number; f: number; turn?: number; on?: number }> = ({ x, y, s = 1, f, turn = 0, on = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-20} y={-20} width={40} height={90} fill="#D8D8E0" stroke={LN} strokeWidth={4} />
    <g transform={`rotate(${turn})`}><rect x={-80} y={-70} width={160} height={110} rx={40} fill="#F2F2F6" stroke={LN} strokeWidth={5} />
      <circle cx={0} cy={-15} r={36} fill="#22222E" stroke={LN} strokeWidth={4} /><circle cx={-10} cy={-25} r={10} fill="#8FD8FF" opacity={0.8} />
      <circle cx={52} cy={-48} r={9} fill={on && Math.floor(f / 15) % 2 ? '#FF3A4A' : '#5A1A20'} /></g>
    {on > 0 && Math.floor(f / 15) % 2 === 1 && <Glow x={52} y={-48} r={40} color="#FF3A4A" o={0.6} />}
  </g>
);

/** the handheld parent unit: screen shows the nursery, sound bars light up with `level` */
export const Monitor: React.FC<{ x: number; y: number; s?: number; rot?: number; f: number; level?: number; man?: number; night?: boolean }> = ({ x, y, s = 1, rot = 0, f, level = 0, man = 0, night = true }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <Glow x={0} y={-20} r={260} color="#7FD0FF" o={0.35 + level * 0.25} />
    <rect x={-110} y={-170} width={220} height={300} rx={34} fill="#ECEFF4" stroke={LN} strokeWidth={6} />
    <rect x={-86} y={-146} width={172} height={128} rx={10} fill={night ? '#1C3A3A' : '#8FB8C8'} />
    <g opacity={0.9}><rect x={-70} y={-60} width={140} height={20} fill="#2E5A50" />
      {man > 0 && <g transform={`translate(${30 + Math.sin(f / 25) * 4},-62)`} opacity={man}><circle cx={0} cy={-58} r={13} fill="#0E2222" /><rect x={-13} y={-46} width={26} height={46} rx={8} fill="#0E2222" /><circle cx={14} cy={-56} r={6} fill="#BFF6FF" /></g>}
      <rect x={-76} y={-74} width={60} height={10} fill="#3A6A60" /></g>
    <circle cx={60} cy={-128} r={6} fill="#FF4A4A" opacity={Math.floor(f / 12) % 2} />
    {Array.from({ length: 5 }, (_, i) => { const on = level > 0 && noise(f / 3, i) * 0.5 + 0.5 < level + 0.2; return <rect key={i} x={-70 + i * 30} y={10} width={20} height={40} rx={4} fill={on ? ['#4CC38A', '#4CC38A', '#E8B84A', '#E8B84A', '#FF5A4A'][i] : '#B8BEC8'} stroke={LN} strokeWidth={2} />; })}
    <circle cx={0} cy={92} r={20} fill="#C8CDD6" stroke={LN} strokeWidth={3} />
    {level > 0 && [0, 1, 2].map((i) => { const r = 140 + ((f * 3 + i * 40) % 120); return <circle key={i} cx={0} cy={-20} r={r} fill="none" stroke="#9FE0FF" strokeWidth={6} opacity={level * (1 - (r - 140) / 120) * 0.6} />; })}
  </g>
);

// ---- bedroom at night: wall, window with moon, bed with headboard; bed front is drawn over the sleeper (BedFront)
export const Bedroom: React.FC<{ f: number; night?: number; wall?: string }> = ({ f, night = 1, wall = '#8E9AB8' }) => {
  const w = mix(wall, '#1E2240', night * 0.55);
  return (
    <g>
      <rect x={-2200} y={-2400} width={4400} height={2400} fill={w} />
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-2100 + (i % 11) * 400} cy={-1700 + Math.floor(i / 11) * 500} r={18} fill={lt(w)} opacity={0.18} />)}
      <rect x={-2200} y={-110} width={4400} height={110} fill={sd(w)} />
      <g transform="translate(900,-980)"><rect x={-260} y={-320} width={520} height={560} fill={mix('#9FD0E6', '#141836', night)} stroke={LN} strokeWidth={6} />
        {night > 0.5 && <><circle cx={90} cy={-170} r={60} fill="#FFF4DC" /><Glow x={90} y={-170} r={200} color="#FFF4DC" o={0.3} /></>}
        <path d="M0,-320 V240 M-260,-40 H260" stroke="#E9DCC4" strokeWidth={14} /><rect x={-260} y={-320} width={520} height={560} fill="none" stroke="#E9DCC4" strokeWidth={20} />
        {[-1, 1].map((s) => <path key={s} d={`M${s * 300},-360 Q${s * 230 + Math.sin(f / 30 + s) * 6},0 ${s * 280},300 L${s * 360},300 L${s * 360},-360 Z`} fill="#5A4A7A" stroke={LN} strokeWidth={4} />)}</g>
      <g transform="translate(-200,0)"><rect x={-520} y={-760} width={1040} height={420} rx={60} fill="#6A4A6A" stroke={LN} strokeWidth={6} /><rect x={-480} y={-720} width={960} height={340} rx={40} fill={lt('#6A4A6A')} opacity={0.25} />
        <rect x={-560} y={-380} width={1120} height={180} rx={30} fill="#F2EEF6" stroke={LN} strokeWidth={5} />
        <ellipse cx={-300} cy={-400} rx={170} ry={60} fill="#FFFFFF" stroke={LN} strokeWidth={4} /><ellipse cx={120} cy={-400} rx={170} ry={60} fill="#FFFFFF" stroke={LN} strokeWidth={4} /></g>
      <g transform="translate(-980,0)"><rect x={-130} y={-300} width={260} height={300} fill="#7A5A4A" stroke={LN} strokeWidth={5} /><rect x={-150} y={-320} width={300} height={30} rx={8} fill="#8E6A56" stroke={LN} strokeWidth={4} /></g>
    </g>
  );
};
export const BedFront: React.FC<{ x?: number; color?: string }> = ({ x = -200, color = '#7A86B8' }) => (
  <g transform={`translate(${x},0)`}><path d="M-600,-300 Q0,-360 600,-300 L600,-40 L-600,-40 Z" fill={color} stroke={LN} strokeWidth={6} />
    <path d="M-580,-290 Q0,-345 580,-290" stroke={lt(color)} strokeWidth={8} fill="none" /><rect x={-600} y={-60} width={1200} height={60} fill="#4A3A4A" stroke={LN} strokeWidth={5} /></g>
);

// ---- nursery: pastel wall, star paper, window, shelf; the crib and the wall camera are placed by the shot
export const Nursery: React.FC<{ f: number; night?: number }> = ({ f, night = 1 }) => {
  const w = mix('#BFD8C8', '#1C2A34', night * 0.7);
  return (
    <g>
      <rect x={-2200} y={-2400} width={4400} height={2400} fill={w} />
      {Array.from({ length: 30 }, (_, i) => <path key={i} transform={`translate(${-2100 + (i % 10) * 450 + (Math.floor(i / 10) % 2) * 220},${-1900 + Math.floor(i / 10) * 420})`} d="M0,-24 L7,-7 L24,-7 L10,4 L15,22 L0,11 L-15,22 L-10,4 L-24,-7 L-7,-7 Z" fill={lt(w)} opacity={0.35} />)}
      <rect x={-2200} y={-110} width={4400} height={110} fill={sd(w)} />
      <g transform="translate(-900,-1000)"><rect x={-240} y={-300} width={480} height={520} fill={mix('#9FD0E6', '#10142C', night)} stroke={LN} strokeWidth={6} />
        {night > 0.5 && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-220 + rnd(i) * 440} cy={-280 + rnd(i + 4) * 300} r={4} fill="#FFF4DC" opacity={0.4 + noise(f / 20, i) * 0.5} />)}
        <path d="M0,-300 V220" stroke="#F2E6D0" strokeWidth={12} /><rect x={-240} y={-300} width={480} height={520} fill="none" stroke="#F2E6D0" strokeWidth={18} /></g>
      <g transform="translate(900,-900)"><rect x={-300} y={0} width={600} height={24} fill="#C9A47A" stroke={LN} strokeWidth={4} />
        {[-220, -100, 40, 180].map((bx, i) => <rect key={i} x={bx} y={-[90, 120, 70, 100][i]} width={80} height={[90, 120, 70, 100][i]} rx={10} fill={['#E88AA6', '#9CC8E8', '#E8B84A', '#8ACB9A'][i]} stroke={LN} strokeWidth={3} />)}</g>
    </g>
  );
};

// ---- the majlis: plain walls with a carved band, floor cushions along the walls, carpet, coffee pot, incense
export const Majlis: React.FC<{ f: number; night?: number }> = ({ f, night = 0.3 }) => {
  const w = mix('#E9D6B4', '#5A4466', night * 0.5);
  return (
    <g>
      <rect x={-2400} y={-2400} width={4800} height={2400} fill={w} />
      <rect x={-2400} y={-1500} width={4800} height={110} fill={sd(w)} />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-2400 + i * 170},-1500 l85,-70 l85,70`} fill="none" stroke={lt(w)} strokeWidth={8} />)}
      {[-1300, -200, 900].map((ax, i) => <g key={i} transform={`translate(${ax},-1000)`}><path d="M-170,300 V-120 Q0,-330 170,-120 V300 Z" fill={mix('#3A6A8A', '#141836', night)} stroke={LN} strokeWidth={6} /><path d="M-170,300 V-120 Q0,-330 170,-120 V300" fill="none" stroke="#F2E6D0" strokeWidth={14} />
        <path d="M0,-230 V300 M-170,40 H170" stroke="#F2E6D0" strokeWidth={8} /></g>)}
      <rect x={-2400} y={-330} width={4800} height={250} fill="#8E2E3A" stroke={LN} strokeWidth={5} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-2400 + i * 300},-330 v250`} stroke="#6E1E2A" strokeWidth={6} />)}
      <rect x={-2400} y={-340} width={4800} height={24} fill="#C9962F" />
      <rect x={-2400} y={-80} width={4800} height={80} fill="#6E1E2A" />
    </g>
  );
};
export const Carpet: React.FC<{ y?: number }> = ({ y = 0 }) => (
  <g transform={`translate(0,${y})`}><rect x={-2400} y={0} width={4800} height={1600} fill="#A8323E" />
    <rect x={-1500} y={40} width={3000} height={500} fill="#C24A4A" stroke="#E8B84A" strokeWidth={14} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-1300 + i * 330},290 l60,-70 l60,70 l-60,70 Z`} fill="#E8B84A" opacity={0.8} />)}</g>
);
export const Dallah: React.FC<{ x: number; y: number; s?: number; rot?: number; f?: number; steam?: boolean }> = ({ x, y, s = 1, rot = 0, f = 0, steam = true }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-60,0 Q-90,-60 -50,-120 L-30,-170 L30,-170 L50,-120 Q90,-60 60,0 Z" fill="#D9A84A" stroke={LN} strokeWidth={5} />
    <path d="M50,-120 Q130,-160 150,-230 L130,-240 Q110,-180 40,-150" fill="#D9A84A" stroke={LN} strokeWidth={4} />
    <path d="M-30,-170 Q0,-230 30,-170" fill="#C9962F" stroke={LN} strokeWidth={4} /><circle cx={0} cy={-230} r={14} fill="#C9962F" stroke={LN} strokeWidth={3} />
    <path d="M-50,-60 Q0,-40 50,-60" stroke="#F2D48A" strokeWidth={6} fill="none" />
    {steam && [0, 1].map((i) => <path key={i} d={`M${140 + i * 14},${-250 - ((f * 1.4 + i * 40) % 80)} q12,-20 0,-40`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.5 - ((f * 1.4 + i * 40) % 80) / 160} />)}
  </g>
);
export const Finjan: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M-30,-40 L30,-40 L22,0 L-22,0 Z" fill="#FFF8EC" stroke={LN} strokeWidth={4} /><path d="M-26,-30 H26" stroke="#2F7A7A" strokeWidth={5} /></g>
);
export const Incense: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: 5 }, (_, i) => { const k = ((f * 0.8 + i * 30) % 150) / 150; return <path key={i} d={`M0,-120 q${30 * Math.sin(i + f / 20)},-${60 + k * 200} ${-20 + Math.sin(f / 15 + i) * 40},-${140 + k * 340}`} stroke="#F2EEF6" strokeWidth={18 + k * 30} strokeLinecap="round" fill="none" opacity={0.28 * (1 - k)} />; })}
    <path d="M-70,0 L70,0 L50,-60 L-50,-60 Z" fill="#6B3A2A" stroke={LN} strokeWidth={5} /><path d="M-80,-60 H80 L60,-120 H-60 Z" fill="#8E4A32" stroke={LN} strokeWidth={5} />
    <Glow x={0} y={-120} r={90} color="#FF8A3A" o={0.4 + noise(f / 5, 2) * 0.2} /><ellipse cx={0} cy={-122} rx={40} ry={10} fill="#FF7A2E" />
  </g>
);
/** a floor cushion that hides the sitter's legs (draw after the puppet) */
export const Cushion: React.FC<{ x: number; y?: number; w?: number; color?: string }> = ({ x, y = 0, w = 520, color = '#2F5A7A' }) => (
  <g transform={`translate(${x},${y})`}><rect x={-w / 2} y={-170} width={w} height={170} rx={40} fill={color} stroke={LN} strokeWidth={5} /><path d={`M${-w / 2 + 20},-150 H${w / 2 - 20}`} stroke={lt(color)} strokeWidth={6} />
    {Array.from({ length: Math.floor(w / 80) }, (_, i) => <path key={i} d={`M${-w / 2 + 40 + i * 80},-100 l20,-30 l20,30 l-20,30 Z`} fill="#E8B84A" opacity={0.7} />)}</g>
);
export const RingBox: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-60} y={-60} width={120} height={60} rx={10} fill="#2A3A6A" stroke={LN} strokeWidth={4} />
    <g transform={`translate(0,-60) rotate(${-open * 100} -60 0)`}><rect x={-62} y={-40} width={124} height={42} rx={10} fill="#34467A" stroke={LN} strokeWidth={4} /></g>
    {open > 0.3 && <><circle cx={0} cy={-66} r={22} fill="none" stroke="#E8B84A" strokeWidth={9} /><path d="M-8,-92 l8,-12 l8,12 l-8,8 Z" fill="#BFF6FF" stroke={LN} strokeWidth={2} /></>}</g>
);
export const Door: React.FC<{ x: number; y?: number; open?: number; light?: string }> = ({ x, y = 0, open = 0, light = '#FFE9B8' }) => (
  <g transform={`translate(${x},${y})`}><rect x={-240} y={-1150} width={480} height={1150} fill={open > 0 ? light : '#4A2A20'} stroke={LN} strokeWidth={6} />
    {open > 0 && <Glow x={0} y={-500} r={700} color={light} o={0.5 * open} />}
    <g transform={`translate(-240,0) scale(${1 - open * 0.85},1)`}><rect x={0} y={-1150} width={480} height={1150} fill="#7A4A32" stroke={LN} strokeWidth={6} />
      {[0, 1].map((i) => <rect key={i} x={60} y={-1080 + i * 560} width={360} height={480} rx={20} fill="none" stroke="#5A3222" strokeWidth={10} />)}<circle cx={420} cy={-560} r={18} fill="#E8B84A" stroke={LN} strokeWidth={3} /></g></g>
);

// ---- the mirror and the abaya shop
export const Mirror: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={0} cy={-700} rx={330} ry={560} fill="#C9962F" stroke={LN} strokeWidth={6} />
    <defs><clipPath id="mirclip"><ellipse cx={0} cy={-700} rx={290} ry={520} /></clipPath></defs>
    <ellipse cx={0} cy={-700} rx={290} ry={520} fill="#B8D8E6" /><g clipPath="url(#mirclip)">{children}</g>
    <path d="M-200,-1050 L-120,-1130 M-230,-950 L-90,-1090" stroke="#FFFFFF" strokeWidth={14} opacity={0.5} /></g>
);
export const Shop: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-2400} y={-2400} width={4800} height={2400} fill="#F3E3CE" />
    <rect x={-700} y={-1450} width={1400} height={240} rx={30} fill="#2C2436" stroke={LN} strokeWidth={6} />
    <text x={0} y={-1290} textAnchor="middle" fontFamily={DISP} fontSize={150} fill="#E8C46A" stroke={LN} strokeWidth={3}>NOURA</text>
    <text x={0} y={-1235} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={44} fill="#F3E3CE" letterSpacing={12}>ABAYAS</text>
    {[-1750, 850].map((rx, j) => <g key={j} transform={`translate(${rx},-1080)`}><rect x={-20} y={0} width={900} height={18} fill="#C9962F" stroke={LN} strokeWidth={3} />
      {Array.from({ length: 6 }, (_, i) => { const sw = Math.sin(f / 30 + i + j) * 3; return <g key={i} transform={`translate(${60 + i * 140},18) rotate(${sw})`}><path d="M0,0 V30" stroke={LN} strokeWidth={4} /><path d="M-50,30 L50,30 L80,700 L-80,700 Z" fill={['#1E1A22', '#2C2436', '#3E3550', '#1E1A22', '#4A2E3E', '#22303A'][i]} stroke={LN} strokeWidth={4} /><path d={`M-10,40 L-40,690`} stroke={['#C9962F', '#E88AA6', '#9CC8E8', '#E8C46A', '#C9962F', '#8ACB9A'][i]} strokeWidth={8} /></g>; })}</g>)}
    <rect x={-2400} y={-100} width={4800} height={100} fill="#D8C2A6" />
  </g>
);
export const Counter: React.FC<{ x: number; y?: number; w?: number; color?: string; h?: number }> = ({ x, y = 0, w = 900, color = '#E8D7B8', h = 210 }) => (
  <g transform={`translate(${x},${y})`}><rect x={-w / 2} y={-h} width={w} height={h} fill={color} stroke={LN} strokeWidth={5} /><rect x={-w / 2 - 20} y={-h - 20} width={w + 40} height={30} rx={8} fill={sd(color)} stroke={LN} strokeWidth={4} /><path d={`M${-w / 2 + 20},${-h + 30} H${w / 2 - 20}`} stroke={lt(color)} strokeWidth={6} /></g>
);
/** the bank (flashback): glass counter windows, number display */
export const Bank: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-2400} y={-2400} width={4800} height={2400} fill="#D8E0E6" />
    <rect x={-2400} y={-1500} width={4800} height={40} fill="#9AA8B6" />
    <rect x={-300} y={-1750} width={600} height={180} rx={20} fill="#22303A" stroke={LN} strokeWidth={5} /><text x={0} y={-1630} textAnchor="middle" fontFamily={DISP} fontSize={110} fill="#FF6A4A">{String(40 + Math.floor(f / 90) % 20).padStart(3, '0')}</text>
    {[-1100, 0, 1100].map((gx, i) => <rect key={i} x={gx - 400} y={-1300} width={800} height={900} fill="#BFE6F6" opacity={0.45} stroke="#8AA8B8" strokeWidth={8} />)}
  </g>
);

/** big phone UI: the monitor app. mode: log | settings | chat | calls | calendar | warn. k = 0..1 progress of the beat */
export const BigPhone: React.FC<{ x?: number; y?: number; s?: number; rot?: number; f: number; mode: string; k?: number; chat?: { me?: boolean; text: string }[]; who?: string; n?: number }> = ({ x = 0, y = -520, s = 1, rot = 0, f, mode, k = 1, chat = [], who = 'HESSA', n = 40 }) => {
  const SW = 420, SH = 760, row = (i: number, h = 86) => -SH / 2 + 130 + i * h;
  const hand = <path d="M-260,300 Q-300,140 -230,40 L-200,150 Q-150,330 -60,420 L-260,520 Z" fill="#D7A07A" stroke={LN} strokeWidth={5} />;
  let body: React.ReactNode = null;
  if (mode === 'log') body = <g>{Array.from({ length: 8 }, (_, i) => { const yy = row(i) - (k * 300); return yy > -SH / 2 + 90 && yy < SH / 2 - 40 ? <g key={i}><rect x={-SW / 2 + 20} y={yy} width={SW - 40} height={70} rx={14} fill="#203040" /><circle cx={-SW / 2 + 60} cy={yy + 35} r={18} fill="#FF4A5A" /><text x={-SW / 2 + 95} y={yy + 46} fontFamily={CAP} fontWeight={800} fontSize={34} fill="#E6F2FF">{['01:12', '02:40', '03:05', '01:48', '02:16', '00:58', '03:22', '01:30'][i]}</text>{Array.from({ length: 10 }, (_, j) => <rect key={j} x={30 + j * 14} y={yy + 35 - (6 + rnd(i * 10 + j) * 22)} width={8} height={2 * (6 + rnd(i * 10 + j) * 22)} fill="#7FD0FF" />)}</g> : null; })}</g>;
  if (mode === 'settings') { const hi = clamp(k * 2); body = <g>{['Night vision', 'Sound alerts', 'Recording', 'Shared with'].map((t, i) => <g key={i}><rect x={-SW / 2 + 20} y={row(i, 100)} width={SW - 40} height={80} rx={14} fill={i === 3 ? mix('#203040', '#8E2638', hi) : '#203040'} /><text x={-SW / 2 + 40} y={row(i, 100) + 52} fontFamily={CAP} fontWeight={800} fontSize={32} fill="#E6F2FF">{t}</text>{i < 3 && <rect x={SW / 2 - 110} y={row(i, 100) + 22} width={70} height={36} rx={18} fill="#4CC38A" />}</g>)}
    <g opacity={clamp(k * 3 - 0.3)}><rect x={-SW / 2 + 20} y={row(4, 100)} width={SW - 40} height={110} rx={14} fill="#FFF4DC" stroke="#D7263D" strokeWidth={6} /><circle cx={-SW / 2 + 75} cy={row(4, 100) + 55} r={34} fill="#141016" /><text x={-SW / 2 + 125} y={row(4, 100) + 68} fontFamily={DISP} fontSize={44} fill="#8E2638">{who}</text></g></g>; }
  if (mode === 'chat') body = <g>{chat.map((m, i) => { const o = clamp((f - 6 - i * 36) / 8); const w = Math.min(SW - 80, 40 + m.text.length * 17); const yy = row(i, 120); return <g key={i} opacity={o} transform={`translate(0,${(1 - o) * 30})`}><rect x={m.me ? SW / 2 - 30 - w : -SW / 2 + 30} y={yy} width={w} height={90} rx={26} fill={m.me ? '#4CC38A' : '#FFF4DC'} stroke={LN} strokeWidth={3} /><text x={m.me ? SW / 2 - 30 - w / 2 : -SW / 2 + 30 + w / 2} y={yy + 56} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={30} fill={LN}>{m.text}</text></g>; })}</g>;
  if (mode === 'calls') body = <g><circle cx={0} cy={-120} r={110} fill="#8E2638" /><path d="M-50,-150 q50,-60 100,0 l-20,20 q-30,-20 -60,0 Z" fill="#FFF4DC" /><text x={0} y={80} textAnchor="middle" fontFamily={DISP} fontSize={130} fill="#FF6A5A">{Math.round(n * clamp(k * 1.4))}</text><text x={0} y={150} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={38} fill="#E6F2FF">MISSED CALLS</text><text x={0} y={220} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={34} fill="#9AB">FAHAD</text></g>;
  if (mode === 'calendar') body = <g>{Array.from({ length: 28 }, (_, i) => { const cx = -SW / 2 + 50 + (i % 7) * 54, cy = row(Math.floor(i / 7), 110) + 30; const thu = i % 7 === 4; return <g key={i}><text x={cx} y={cy} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={30} fill="#E6F2FF">{i + 1}</text>{thu && k * 4 > Math.floor(i / 7) && <circle cx={cx} cy={cy - 10} r={26} fill="none" stroke="#FF4A5A" strokeWidth={6} />}</g>; })}<text x={0} y={-SH / 2 + 100} textAnchor="middle" fontFamily={DISP} fontSize={44} fill="#E8C46A">THURSDAYS</text></g>;
  if (mode === 'warn') body = <g><rect x={-SW / 2 + 30} y={-140} width={SW - 60} height={260} rx={24} fill="#FFF4DC" stroke="#E8B84A" strokeWidth={6} /><text x={0} y={-60} textAnchor="middle" fontFamily={DISP} fontSize={40} fill="#8E2638">SHARED ACCESS</text><text x={0} y={0} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={34} fill={LN}>ENDS IN 3 DAYS</text><rect x={-90} y={40} width={180} height={56} rx={28} fill="#4CC38A" /><text x={0} y={80} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={32} fill="#FFF">OK</text></g>;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <Glow x={0} y={0} r={600} color="#7FD0FF" o={0.3} />
      <rect x={-SW / 2 - 24} y={-SH / 2 - 24} width={SW + 48} height={SH + 48} rx={56} fill="#1A1C24" stroke={LN} strokeWidth={6} />
      <rect x={-SW / 2} y={-SH / 2} width={SW} height={SH} rx={36} fill="#101A26" />
      <rect x={-SW / 2} y={-SH / 2} width={SW} height={90} rx={36} fill="#1E3A52" />
      <text x={0} y={-SH / 2 + 60} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={34} fill="#9FE0FF">{mode === 'chat' ? 'MESSAGES' : mode === 'calls' ? 'PHONE' : mode === 'calendar' ? 'CALENDAR' : 'BABY CAM'}</text>
      {body}
      {hand}
    </g>
  );
};

/** two-city map card: a dotted road draws from A to B, a car moves along it */
export const RoadMap: React.FC<{ f: number; k: number }> = ({ f, k }) => (
  <g>
    <rect x={-2400} y={-2400} width={4800} height={3200} fill="#E9D7B0" />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-2400 + rnd(i) * 4800},${-2000 + rnd(i + 3) * 2400} q80,-40 160,0`} stroke="#D2B98A" strokeWidth={10} fill="none" />)}
    <path d="M-800,-300 C-300,-900 300,100 800,-500" stroke="#8E2638" strokeWidth={16} strokeDasharray="40 30" fill="none" pathLength={1000} strokeDashoffset={0} opacity={0.25} />
    <path d="M-800,-300 C-300,-900 300,100 800,-500" stroke="#8E2638" strokeWidth={16} fill="none" pathLength={1000} strokeDasharray={`${k * 1000} 1000`} />
    {[[-800, -300, 'HOME'], [800, -500, 'HER CITY']].map(([cx, cy, t], i) => <g key={i}><circle cx={cx as number} cy={cy as number} r={46} fill={i ? '#D7263D' : '#3E6E8E'} stroke={LN} strokeWidth={6} /><text x={cx as number} y={(cy as number) + 120} textAnchor="middle" fontFamily={DISP} fontSize={70} fill={LN}>{t as string}</text></g>)}
    {(() => { const t = clamp(k); const bx = (1 - t) ** 3 * -800 + 3 * (1 - t) ** 2 * t * -300 + 3 * (1 - t) * t * t * 300 + t ** 3 * 800; const by = (1 - t) ** 3 * -300 + 3 * (1 - t) ** 2 * t * -900 + 3 * (1 - t) * t * t * 100 + t ** 3 * -500; return <g transform={`translate(${bx},${by - 40 + Math.sin(f / 4) * 3})`}><rect x={-60} y={-30} width={120} height={50} rx={16} fill="#F4F0E6" stroke={LN} strokeWidth={5} /><circle cx={-35} cy={22} r={14} fill={LN} /><circle cx={35} cy={22} r={14} fill={LN} /></g>; })()}
  </g>
);
