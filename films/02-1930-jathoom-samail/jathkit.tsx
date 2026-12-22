// Al-Jathoom (Samail, 1958 and forty years later): this story's sets and props, in the kit's manner
// (dark outline, flat fill, one darker side, one light edge). Cast looks are added to MC in mughkit.tsx.
// Sets: the upper room (Room + doorway, grandfather's cane, wooden chest, electric fan for 1998), the sitter (a hunched black
// shape with two pale eyes, never a face, never gore), a sack of dates, padlocks, the half-dream head, a rough world map,
// our own picture frame (a sleeper with a small dark creature; not the 1781 painting), an iron key, a closed book on a
// wooden stand (no text), the oil-company hospital by its tanks, people icons, a small timer, a foot, a sand drawing.
import React from 'react';
import { clamp, mix, noise } from '../engine/core';
import { Glow } from '../engine/stage';
import { LN } from './gulfkit';
import { Room } from './mughkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);
const night = (c: string, d: number) => mix(c, '#1a0f2e', d);

/** the upper room: Room + a dark doorway, the cane on its nail (swing = degrees), the wooden chest, an optional fan */
export const UpperRoom: React.FC<{ f: number; k?: string; winx?: number; lamp?: number; lampx?: number; doorx?: number; canex?: number; swing?: number; chestx?: number; fan?: boolean; doorShade?: number }> = ({ f, k = 'night', winx = 700, lamp = 1, lampx = -650, doorx = -1500, canex = 1350, swing = 0, chestx = 1250, fan = false, doorShade = 0 }) => {
  const d = k === 'night' ? 0.55 : k === 'dawn' ? 0.35 : 0;
  const wood = night('#7A4A2A', d), woodD = dk(wood, 0.3);
  const a = swing * Math.sin(f / 9) * Math.exp(-0) ;
  return (
    <g>
      <Room f={f} k={k} winx={winx} lamp={lamp} lampx={lampx} />
      {/* doorway */}
      <g transform={`translate(${doorx},60)`}>
        <path d="M-230,0 L-230,-760 Q0,-900 230,-760 L230,0 Z" fill={night('#6A4A30', d)} stroke={LN} strokeWidth={6} />
        <path d="M-180,0 L-180,-720 Q0,-840 180,-720 L180,0 Z" fill="#08050C" />
        {doorShade > 0 && <path d="M-180,0 L-180,-720 Q0,-840 180,-720 L180,0 Z" fill="#000" opacity={doorShade * 0.6} />}
      </g>
      {/* cane on its nail */}
      <g transform={`translate(${canex},-760) rotate(${a})`}>
        <circle cx={0} cy={0} r={10} fill="#3A2A22" />
        <path d="M0,0 Q-60,-10 -60,40 Q-60,70 -30,70" stroke={wood} strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d="M0,0 L10,620" stroke={wood} strokeWidth={22} strokeLinecap="round" />
        <path d="M6,40 L14,600" stroke={lt(wood, 0.25)} strokeWidth={5} strokeLinecap="round" />
      </g>
      {/* wooden chest */}
      <g transform={`translate(${chestx},70)`}>
        <rect x={-210} y={-260} width={420} height={260} fill={wood} stroke={LN} strokeWidth={6} />
        <rect x={-210} y={-260} width={420} height={70} fill={woodD} stroke={LN} strokeWidth={6} />
        {[-140, 0, 140].map((x) => <rect key={x} x={x - 14} y={-260} width={28} height={260} fill={night('#C9A04A', d)} stroke={LN} strokeWidth={3} />)}
        <circle cx={0} cy={-150} r={18} fill={night('#E2C060', d)} stroke={LN} strokeWidth={3} />
      </g>
      {fan && <g transform="translate(-1050,60)">
        <path d="M0,0 L0,-520" stroke="#C8CCD4" strokeWidth={18} /><ellipse cx={0} cy={0} rx={110} ry={26} fill="#9AA0AA" stroke={LN} strokeWidth={4} />
        <circle cx={0} cy={-620} r={130} fill="none" stroke="#C8CCD4" strokeWidth={8} />
        {[0, 1, 2].map((j) => <ellipse key={j} cx={0} cy={-620} rx={110} ry={30} fill="#E6EAF0" opacity={0.6} transform={`rotate(${f * 23 + j * 120} 0 -620)`} />)}
        <circle cx={0} cy={-620} r={24} fill="#6A707A" stroke={LN} strokeWidth={4} />
      </g>}
    </g>
  );
};

/** the sitter: a hunched black shape with two pale eyes; o = how present (0..1), beard = a faint grey shape under the head */
export const Sitter: React.FC<{ x: number; y: number; s?: number; f: number; o?: number; beard?: number; eyes?: number }> = ({ x, y, s = 1, f, o = 1, beard = 0, eyes = 1 }) => {
  const br = Math.sin(f / 14) * 8;
  const blink = (f % 140) > 134 ? 0.15 : 1;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={10} rx={260} ry={40} fill="#000" opacity={0.25} />
      <path d={`M-220,0 C-260,-160 -200,${-330 - br} -40,${-360 - br} C140,${-370 - br} 230,-200 220,0 Z`} fill="#0A0710" stroke="#030206" strokeWidth={5} />
      <path d={`M-200,-40 C-300,-20 -330,40 -320,80`} stroke="#0A0710" strokeWidth={38} strokeLinecap="round" fill="none" />
      <path d={`M190,-40 C300,-10 320,50 300,90`} stroke="#0A0710" strokeWidth={38} strokeLinecap="round" fill="none" />
      <ellipse cx={-30} cy={-400 - br} rx={120} ry={110} fill="#0A0710" stroke="#030206" strokeWidth={5} />
      {beard > 0 && <path d={`M-90,${-350 - br} Q-30,${-220 - br} 30,${-350 - br}`} fill="#6A6672" opacity={beard * 0.5} />}
      {eyes > 0 && <g opacity={eyes}>
        {[-70, 20].map((ex) => <ellipse key={ex} cx={ex} cy={-410 - br} rx={20} ry={14 * blink} fill="#DCE6EA" />)}
        <Glow x={-25} y={-410 - br} r={220} color="#BFD8E8" o={0.25} />
      </g>}
    </g>
  );
};

/** a sack of dates, tied at the top */
export const Sack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-200,0 C-260,-200 -170,-380 -60,-420 L60,-420 C170,-380 260,-200 200,0 Z" fill="#B8925A" stroke={LN} strokeWidth={7} />
    <path d="M60,-420 C170,-380 260,-200 200,0 L120,0 C170,-200 120,-350 40,-410 Z" fill="#9A7442" />
    <path d="M-70,-420 Q0,-470 70,-420" stroke="#6A4A2A" strokeWidth={16} fill="none" />
    <path d="M-60,-470 Q0,-560 60,-470" fill="#B8925A" stroke={LN} strokeWidth={6} />
    {[-90, 0, 80].map((dx, i) => <ellipse key={i} cx={dx} cy={-200 + i * 40} rx={34} ry={20} fill="#6A2E1A" opacity={0.35} />)}
  </g>
);

/** a padlock; open = 0 closed .. 1 open */
export const Lock: React.FC<{ x: number; y: number; s?: number; open?: number; color?: string }> = ({ x, y, s = 1, open = 0, color = '#C9A04A' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M-40,-50 L-40,-100 Q-40,-150 0,-150 Q40,-150 40,-100 L40,${-50 - open * 60}`} transform={`translate(0,${-open * 40})`} stroke="#6A6A72" strokeWidth={18} fill="none" />
    <rect x={-70} y={-60} width={140} height={110} rx={16} fill={color} stroke={LN} strokeWidth={6} />
    <circle cx={0} cy={-10} r={14} fill={LN} /><rect x={-6} y={-6} width={12} height={34} fill={LN} />
  </g>
);

/** a rough world map (flat, simple land shapes) with optional pins */
export const World: React.FC<{ pins?: [number, number, number][] }> = ({ pins = [] }) => (
  <g>
    <rect x={-3000} y={-2000} width={6000} height={4000} fill="#2E5A7A" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-3000,${-1000 + i * 220} L3000,${-1000 + i * 220}`} stroke="#3A6A8A" strokeWidth={3} />)}
    <g fill="#D9C08A" stroke={LN} strokeWidth={6}>
      <path d="M-1500,-900 C-1300,-1000 -950,-980 -880,-820 C-860,-700 -1000,-640 -1080,-520 C-1150,-420 -1250,-460 -1300,-560 C-1420,-640 -1600,-780 -1500,-900 Z" />
      <path d="M-1100,-420 C-1000,-430 -950,-300 -980,-160 C-1010,-20 -1080,60 -1120,0 C-1160,-120 -1200,-300 -1100,-420 Z" />
      <path d="M-300,-900 C-100,-960 300,-980 700,-900 C1000,-860 1250,-760 1200,-620 C1150,-520 950,-520 800,-440 C700,-380 620,-460 520,-480 C420,-470 380,-560 260,-560 C120,-560 20,-640 -120,-620 C-260,-640 -380,-760 -300,-900 Z" />
      <path d="M-260,-560 C-120,-580 60,-520 120,-420 C160,-300 80,-120 -20,-20 C-100,40 -160,-60 -200,-200 C-240,-320 -360,-460 -260,-560 Z" />
      <path d="M180,-470 C260,-480 330,-420 330,-360 C300,-320 240,-330 200,-380 Z" />
      <path d="M900,-160 C1050,-200 1200,-150 1220,-60 C1180,0 1000,10 920,-40 Z" />
      <path d="M1250,-720 C1290,-740 1310,-680 1290,-640 C1270,-620 1240,-660 1250,-720 Z" />
    </g>
    {pins.map(([px, py, k], i) => <g key={i} transform={`translate(${px},${py}) scale(${clamp(k)})`}><path d="M0,0 C-40,-50 -50,-80 -50,-100 A50,50 0 1,1 50,-100 C50,-80 40,-50 0,0 Z" fill="#C8102E" stroke={LN} strokeWidth={5} /><circle cx={0} cy={-100} r={18} fill="#fff" /></g>)}
  </g>
);

/** our own small picture: a sleeper on a couch with a small dark creature on the chest, in a gilt frame */
export const Painting: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-560} y={-400} width={1120} height={800} fill="#B8862E" stroke={LN} strokeWidth={8} />
    <rect x={-500} y={-340} width={1000} height={680} fill="#2A1E26" />
    <path d="M-420,160 L420,160 L420,240 L-420,240 Z" fill="#6A2A2A" />
    <path d="M-400,150 C-300,60 200,60 380,120 L380,160 L-400,160 Z" fill="#E8DCC8" stroke={LN} strokeWidth={4} />
    <circle cx={330} cy={100} r={50} fill="#E8C8A8" stroke={LN} strokeWidth={4} />
    <path d="M300,80 Q340,40 380,80" stroke="#3A2414" strokeWidth={14} fill="none" />
    <g transform={`translate(-20,${50 + Math.sin(f / 16) * 4})`}><path d="M-80,0 C-90,-90 -40,-150 0,-150 C40,-150 90,-90 80,0 Z" fill="#0A0710" /><circle cx={0} cy={-170} r={46} fill="#0A0710" />{[-16, 16].map((ex) => <circle key={ex} cx={ex} cy={-175} r={7} fill="#DCE6EA" />)}</g>
    <Glow x={330} y={100} r={300} color="#FFE0B0" o={0.2} />
  </g>
);

/** an iron key; t = 0..1 slides it under a pillow */
export const IronKey: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={-160} cy={0} r={60} fill="none" stroke="#4A4A54" strokeWidth={26} />
    <path d="M-100,0 L200,0" stroke="#4A4A54" strokeWidth={26} strokeLinecap="round" />
    <path d="M140,0 L140,60 M190,0 L190,50" stroke="#4A4A54" strokeWidth={22} strokeLinecap="round" />
    <path d="M-100,-8 L200,-8" stroke="#8A8A96" strokeWidth={5} />
  </g>
);

/** a closed book on a folding wooden stand (no text) */
export const Stand: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-260,0 L200,-300 M260,0 L-200,-300" stroke="#7A4A2A" strokeWidth={30} strokeLinecap="round" />
    <path d="M-300,-260 L0,-160 L300,-260 L300,-300 L0,-200 L-300,-300 Z" fill="#8A5A32" stroke={LN} strokeWidth={5} />
    <path d="M-260,-300 L0,-210 L260,-300 L260,-480 L0,-390 L-260,-480 Z" fill="#1E5A3A" stroke={LN} strokeWidth={6} />
    <path d="M-230,-310 L0,-230 L230,-310 L230,-460 L0,-380 L-230,-460 Z" fill="none" stroke="#D9B25A" strokeWidth={6} />
    <path d="M0,-210 L0,-390" stroke={LN} strokeWidth={6} />
  </g>
);

/** a two-storey hospital building with oil tanks behind */
export const Hospital: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-900, -600, 700, 1000].map((tx, i) => <g key={i}><rect x={tx - 130} y={-300} width={260} height={300} fill="#C8CCD4" stroke={LN} strokeWidth={5} /><ellipse cx={tx} cy={-300} rx={130} ry={30} fill="#E2E6EC" stroke={LN} strokeWidth={5} /></g>)}
    <path d="M1250,-700 L1250,0" stroke="#6A6A72" strokeWidth={30} />
    <path d={`M1250,-720 q${20 + Math.sin(f / 10) * 10},-80 0,-140`} stroke="#FF9A3A" strokeWidth={26} fill="none" strokeLinecap="round" />
    <rect x={-450} y={-460} width={900} height={460} fill="#F2ECE0" stroke={LN} strokeWidth={6} />
    <rect x={-450} y={-500} width={900} height={50} fill="#D8D0C0" stroke={LN} strokeWidth={5} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-400 + (i % 5) * 170} y={-420 + Math.floor(i / 5) * 190} width={110} height={110} fill="#6AA8C8" stroke={LN} strokeWidth={4} />)}
    <rect x={-60} y={-150} width={120} height={150} fill="#8A5A36" stroke={LN} strokeWidth={4} />
    <g transform="translate(0,-560)"><rect x={-60} y={-20} width={120} height={40} fill="#C8102E" /><rect x={-20} y={-60} width={40} height={120} fill="#C8102E" /></g>
  </g>
);

/** a grid of people icons; lit = how many are highlighted */
export const People100: React.FC<{ x: number; y: number; s?: number; lit: number; n?: number }> = ({ x, y, s = 1, lit, n = 100 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => { const cx = (i % 20) * 70 - 665, cy = Math.floor(i / 20) * 110; const on = i < lit; return <g key={i} transform={`translate(${cx},${cy})`}><circle cx={0} cy={-60} r={18} fill={on ? '#FFC861' : '#4A4258'} /><path d="M-24,0 L-24,-24 Q0,-44 24,-24 L24,0 Z" fill={on ? '#FFC861' : '#4A4258'} /></g>; })}
  </g>
);

/** a small round timer whose hand sweeps */
export const Timer: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={200} fill="#F2ECE0" stroke={LN} strokeWidth={10} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0,-170 L0,-150" stroke={LN} strokeWidth={8} transform={`rotate(${i * 30})`} />)}
    <path d="M0,0 L0,-150" stroke="#C8102E" strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * 6})`} />
    <circle cx={0} cy={0} r={16} fill={LN} /><rect x={-30} y={-250} width={60} height={40} fill="#9AA0AA" stroke={LN} strokeWidth={5} />
  </g>
);

/** a bare foot seen from the end of the mat; toe = how much the little toe moves (0..1) */
export const Foot: React.FC<{ x: number; y: number; s?: number; f: number; toe?: number; skin?: string }> = ({ x, y, s = 1, f, toe = 0, skin = '#B87D55' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-260,200 C-280,-60 -200,-300 0,-320 C200,-300 280,-60 260,200 Z" fill={skin} stroke={LN} strokeWidth={8} />
    <path d="M120,-300 C230,-250 280,-60 260,200 L200,200 C220,-40 200,-200 100,-290 Z" fill={dk(skin, 0.15)} />
    {[-160, -70, 20, 100].map((tx, i) => <ellipse key={i} cx={tx} cy={-330 + Math.abs(tx) * 0.12} rx={i === 0 ? 56 : 44} ry={i === 0 ? 70 : 56} fill={skin} stroke={LN} strokeWidth={6} />)}
    <g transform={`translate(175,${-290 - toe * 24 - (toe > 0 ? Math.abs(Math.sin(f / 3)) * 10 * toe : 0)}) rotate(${toe * -18})`}><ellipse cx={0} cy={0} rx={36} ry={44} fill={skin} stroke={LN} strokeWidth={6} /></g>
    <path d="M-290,200 L290,200 L290,400 L-290,400 Z" fill="#E8DCC8" stroke={LN} strokeWidth={6} />
  </g>
);

/** a head in profile split down the middle: dream half (stars) and room half (doorway) */
export const SplitHead: React.FC<{ x: number; y: number; s?: number; f: number; t?: number }> = ({ x, y, s = 1, f, t = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs><clipPath id="jhead"><path d="M-300,200 C-340,-100 -260,-420 0,-440 C260,-430 340,-200 320,-40 L380,40 L320,80 L330,200 Z" /></clipPath></defs>
    <path d="M-300,200 C-340,-100 -260,-420 0,-440 C260,-430 340,-200 320,-40 L380,40 L320,80 L330,200 Z" fill="#2A2234" stroke={LN} strokeWidth={10} />
    <g clipPath="url(#jhead)">
      <rect x={-400} y={-500} width={400} height={800} fill="#2A2A6A" opacity={t} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-320 + (i * 97) % 300} cy={-380 + (i * 131) % 520} r={10 + (i % 3) * 5} fill="#FFE3A6" opacity={t * (0.6 + 0.4 * Math.sin(f / 8 + i))} />)}
      <rect x={0} y={-500} width={400} height={800} fill="#8A6A4A" opacity={t} />
      <path d="M80,180 L80,-200 Q170,-280 260,-200 L260,180 Z" fill="#08050C" opacity={t} />
      <g opacity={t * clamp(Math.sin(f / 20) * 0.5 + 0.6)}>{[150, 190].map((ex) => <ellipse key={ex} cx={ex} cy={-120} rx={10} ry={7} fill="#DCE6EA" />)}</g>
    </g>
    <path d="M0,-440 L0,200" stroke="#FFE3A6" strokeWidth={6} strokeDasharray="20 14" opacity={t} />
  </g>
);

/** marks drawn in sand with a stick: head + body outline; p = how much is drawn (0..1) */
export const SandFig: React.FC<{ x: number; y: number; s?: number; p?: number }> = ({ x, y, s = 1, p = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill="none" stroke="#8A6A42" strokeWidth={14} strokeLinecap="round">
    <circle cx={0} cy={-460} r={90} pathLength={1000} style={{ strokeDasharray: `${1000 * clamp(p * 2)} 1000` }} />
    <path d="M0,-370 L0,-80 M-170,-280 L170,-280 M0,-80 L-120,120 M0,-80 L120,120" pathLength={1000} style={{ strokeDasharray: `${1000 * clamp(p * 2 - 1)} 1000` }} />
  </g>
);
export const _jk = { noise };
