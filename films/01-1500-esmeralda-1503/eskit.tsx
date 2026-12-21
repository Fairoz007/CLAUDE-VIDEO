// Esmeralda 1503: this story's cast and sets, drawn in the kit's manner (dark outline, flat fill, one darker side, one light edge).
import React from 'react';
import { clamp, frac, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { LN, MC, omani, portu } from './gulfkit';

// ---------- cast ----------
export const EC: Record<string, Look> = {
  vicente: { skin: '#E8B48E', hair: 'short', hairColor: '#5A3A22', outfit: 'coat', top: '#1F5E3A', trim: '#E8B84A', bottom: '#2B2438', hat: 'helmet', hatColor: '#C9CED6', beard: true, mustache: true, eye: '#3E5A38', seed: 71 },
  bras: { skin: '#EDBD96', hair: 'short', hairColor: '#3A2116', outfit: 'coat', top: '#6A2238', trim: '#E8B84A', bottom: '#2B2438', hat: 'helmet', hatColor: '#B8BEC8', mustache: true, goatee: true, eye: '#2F5C74', seed: 72 },
  gama: { skin: '#E6B48C', hair: 'short', hairColor: '#2A1A12', outfit: 'coat', top: '#1E2340', trim: '#E8B84A', bottom: '#1E1A2A', hat: 'none', beard: true, mustache: true, eye: '#3A2414', seed: 73 },
  king: { skin: '#F0C6A0', hair: 'short', hairColor: '#6A4A2A', outfit: 'coat', top: '#7A1E2E', trim: '#F2D06A', bottom: '#3A1E2A', hat: 'none', beard: true, mustache: true, eye: '#3E5A38', seed: 74 },
  ataide: { ...MC.albuq, top: '#2B3A67', seed: 75 },
  ally: { ...MC.narottam, seed: 76 },
  zamorin: { ...MC.narottam, vest: '#8E2638', hatColor: '#F2D06A', beard: true, seed: 77 },
  fisher: { ...omani(1), hat: 'massar', hatColor: '#2E5E7E', beard: true, seed: 78 },
  fisher2: { ...omani(4), hat: 'massar', hatColor: '#B5473C', seed: 79 },
  fisher3: { ...omani(2), hat: 'massar', hatColor: '#2F6B55', beard: true, seed: 80 },
  merchant: { ...omani(3), top: '#E9DDC4', hatColor: '#6A55A8', seed: 81 },
};
export const sailor = (i: number): Look => portu(i + 2);
export const look = (k: string | number): Look => (typeof k === 'number' ? sailor(k) : EC[k] ?? MC[k] ?? sailor(1));

// ---------- props ----------
export const Crown: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-56,0 L-60,-58 L-30,-26 L0,-70 L30,-26 L60,-58 L56,0 Z" fill="#F2C14E" stroke={LN} strokeWidth={5} strokeLinejoin="round" />
    {[-30, 0, 30].map((cx, i) => <circle key={i} cx={cx} cy={-12} r={7} fill={['#C8102E', '#2E6B55', '#2B3A67'][i]} />)}
  </g>
);

/** a high-backed throne with gold */
export const Throne: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-170,0 L-170,-760 Q0,-860 170,-760 L170,0 Z" fill="#7A1E2E" stroke={LN} strokeWidth={6} />
    <path d="M-130,-60 L-130,-720 Q0,-800 130,-720 L130,-60 Z" fill="#9A2A3A" />
    <path d="M-200,-260 L200,-260 L200,-200 L-200,-200 Z" fill="#C9A24A" stroke={LN} strokeWidth={5} />
    <circle cx={0} cy={-790} r={34} fill="#F2C14E" stroke={LN} strokeWidth={5} />
  </g>
);

/** a sack of spice, open at the top */
export const Sack: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#B5473C' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-90,0 Q-120,-120 -70,-180 L70,-180 Q120,-120 90,0 Z" fill="#C9A87A" stroke={LN} strokeWidth={5} />
    <ellipse cx={0} cy={-180} rx={72} ry={20} fill={c} stroke={LN} strokeWidth={4} />
    <path d="M-60,-120 Q0,-110 60,-120" stroke="#A8865A" strokeWidth={5} fill="none" />
  </g>
);

/** a treasure chest; open 0..1 shows the gold */
export const Chest: React.FC<{ x: number; y: number; s?: number; open?: number; f?: number }> = ({ x, y, s = 1, open = 1, f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {open > 0.05 && Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-90 + (i % 5) * 45} cy={-120 - Math.floor(i / 5) * 20 - open * 10} r={22} fill="#F2C14E" stroke={LN} strokeWidth={3} opacity={open} />)}
    <rect x={-150} y={-130} width={300} height={130} rx={10} fill="#8A5636" stroke={LN} strokeWidth={5} />
    <rect x={-150} y={-90} width={300} height={18} fill="#C9A24A" />
    <g transform={`translate(0,-130) rotate(${-open * 70} -150 0)`}><path d="M-150,0 Q0,-90 150,0 Z" fill="#6E4028" stroke={LN} strokeWidth={5} /></g>
    {open > 0.5 && <circle cx={Math.sin(f / 7) * 60} cy={-160} r={8} fill="#FFF4C8" opacity={0.8} />}
  </g>
);

/** an iron anchor */
export const Anchor: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} fill="none" strokeLinecap="round">
    <path d="M0,-260 L0,40" stroke="#6E7480" strokeWidth={34} /><path d="M-120,-200 L120,-200" stroke="#6E7480" strokeWidth={26} />
    <path d="M-150,-30 Q-120,70 0,70 Q120,70 150,-30" stroke="#6E7480" strokeWidth={30} />
    <circle cx={0} cy={-290} r={30} stroke="#6E7480" strokeWidth={16} />
  </g>
);

/** the bronze ship's bell; crust 0..1 hides the date, scan 0..1 shows "498" */
export const Bell: React.FC<{ x: number; y: number; s?: number; crust?: number; scan?: number; f?: number; swing?: number }> = ({ x, y, s = 1, crust = 0, scan = 0, f = 0, swing = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${Math.sin(f / 14) * swing}) scale(${s})`}>
    <path d="M-30,-300 Q0,-340 30,-300" stroke={LN} strokeWidth={14} fill="none" />
    <path d="M-110,-40 Q-120,-180 -70,-260 Q0,-310 70,-260 Q120,-180 110,-40 L150,0 L-150,0 Z" fill={mix('#C98A3A', '#5A6A50', crust)} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-80,-250 Q-100,-160 -96,-50" stroke="#F2C77A" strokeWidth={10} fill="none" opacity={0.7 * (1 - crust)} />
    <path d="M-150,0 L150,0" stroke={LN} strokeWidth={8} />
    {crust > 0.05 && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-90 + rnd(i * 3) * 180} cy={-40 - rnd(i * 7) * 220} r={10 + rnd(i) * 22} fill="#6E7A5A" opacity={crust * 0.9} />)}
    {scan > 0.01 && <g opacity={scan}><rect x={-90} y={-150} width={180} height={70} rx={8} fill="#0E2A30" opacity={0.7} /><text x={0} y={-100} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={52} fill="#7FFFE8">M 498</text></g>}
    <circle cx={0} cy={10} r={26} fill="#7A4A2A" stroke={LN} strokeWidth={5} />
  </g>
);

/** silver Indio coin, turning */
export const Coin: React.FC<{ x: number; y: number; s?: number; f?: number; gold?: boolean }> = ({ x, y, s = 1, f = 0, gold }) => {
  const sx = Math.max(0.15, Math.abs(Math.cos(f / 26)));
  const c = gold ? '#F2C14E' : '#D8DDE4', d = gold ? '#C9963A' : '#9AA3B0';
  return (
    <g transform={`translate(${x},${y}) scale(${s * sx},${s})`}>
      <circle r={120} fill={d} stroke={LN} strokeWidth={6} /><circle r={100} fill={c} stroke={LN} strokeWidth={3} />
      <path d="M0,-70 L0,70 M-60,0 L60,0" stroke={d} strokeWidth={14} />
      <circle r={30} fill="none" stroke={d} strokeWidth={8} />
      {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={Math.cos(i / 24 * 6.283) * 86} cy={Math.sin(i / 24 * 6.283) * 86} r={4} fill={d} />)}
    </g>
  );
};

/** stone cannonball, optionally carved V S */
export const Ball: React.FC<{ x: number; y: number; s?: number; vs?: number }> = ({ x, y, s = 1, vs = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={100} fill="#9A9488" stroke={LN} strokeWidth={6} /><path d="M-70,-50 Q-40,-80 0,-86" stroke="#C9C3B6" strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d="M60,40 Q30,80 -20,86" stroke="#6E685E" strokeWidth={12} fill="none" strokeLinecap="round" />
    {vs > 0.01 && <text x={0} y={22} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={84} fill="#4A443C" opacity={vs}>VS</text>}
  </g>
);

/** the copper disc: royal arms on top, armillary sphere below; marks 0..1 lights the 18 rim lines */
export const Disc: React.FC<{ x: number; y: number; s?: number; marks?: number; f?: number; rot?: number }> = ({ x, y, s = 1, marks = 0, f = 0, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <circle r={200} fill="#B8743A" stroke={LN} strokeWidth={7} /><circle r={176} fill="#C98A4A" />
    <circle cx={0} cy={-226} r={24} fill="none" stroke="#B8743A" strokeWidth={14} />
    {/* arms: shield */}
    <path d="M-50,-140 L50,-140 L50,-80 Q50,-40 0,-20 Q-50,-40 -50,-80 Z" fill="#9A5A2A" stroke={LN} strokeWidth={4} />
    {[[-20, -110], [20, -110], [0, -80]].map(([a, b], i) => <rect key={i} x={a - 8} y={b - 8} width={16} height={16} fill="#E8B87A" />)}
    {/* armillary sphere */}
    <g transform="translate(0,80)"><circle r={60} fill="none" stroke="#7A4A22" strokeWidth={8} /><ellipse rx={60} ry={20} fill="none" stroke="#7A4A22" strokeWidth={6} transform="rotate(-25)" /><ellipse rx={20} ry={60} fill="none" stroke="#7A4A22" strokeWidth={6} /></g>
    <circle r={14} fill="#5A3418" />
    {Array.from({ length: 18 }, (_, i) => { const a = (-90 + i * 5) * Math.PI / 180; const k = clamp(marks * 18 - i); return <path key={i} d={`M${Math.cos(a) * 150},${Math.sin(a) * 150} L${Math.cos(a) * 196},${Math.sin(a) * 196}`} stroke={k > 0 ? '#7FFFE8' : '#A8683A'} strokeWidth={k > 0 ? 6 : 3} opacity={0.4 + k * 0.6} />; })}
  </g>
);

/** old archive page with lines and a red seal */
export const Page: React.FC<{ x: number; y: number; s?: number; rot?: number; seed?: number; seal?: boolean }> = ({ x, y, s = 1, rot = 0, seed = 1, seal = true }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-200} y={-260} width={400} height={520} fill="#EADBB6" stroke={LN} strokeWidth={5} />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M-160,${-210 + i * 34} L${100 + rnd(seed * 9 + i) * 60},${-210 + i * 34}`} stroke="#6A4A2A" strokeWidth={5} opacity={0.6} strokeDasharray={`${30 + rnd(i + seed) * 40} 12`} />)}
    {seal && <circle cx={120} cy={200} r={34} fill="#B5262E" stroke={LN} strokeWidth={4} />}
  </g>
);

/** fishing net drying on poles */
export const Net: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-220,0 L-220,-300 M220,0 L220,-300" stroke="#6A4630" strokeWidth={14} />
    <path d={`M-220,-290 Q0,${-200 + Math.sin(f / 20) * 14} 220,-290 L220,-120 Q0,${-40 + Math.sin(f / 20) * 14} -220,-120 Z`} fill="#C9B48A" opacity={0.35} stroke="#8A7656" strokeWidth={3} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-220 + i * 55},-290 L${-220 + i * 55},-120`} stroke="#8A7656" strokeWidth={2} />)}
  </g>
);

/** a small fishing boat (shasha style) pulled up or afloat */
export const Skiff: React.FC<{ x: number; y: number; s?: number; f?: number; seed?: number }> = ({ x, y, s = 1, f = 0, seed = 1 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 16 + seed) * 5}) rotate(${Math.sin(f / 20 + seed) * 2}) scale(${s})`}>
    <path d="M-200,-50 L200,-60 Q160,30 -160,30 Z" fill={['#9C6B45', '#7A5A3A', '#B07A4A'][seed % 3]} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-180,-40 L190,-48" stroke="#F2E6CC" strokeWidth={7} />
  </g>
);

/** the island: a steep rocky mass on one side with a narrow beach */
export const Isle: React.FC<{ x?: number; y: number; s?: number; dark?: number; dir?: 1 | -1 }> = ({ x = 0, y, s = 1, dark = 0, dir = 1 }) => {
  const a = mix('#9A6A4A', '#2A2234', dark), b = mix('#7A4E36', '#1C1626', dark), c = mix('#E7C48A', '#4A4050', dark);
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      <path d="M-900,0 Q-700,-20 -560,-60 L-420,-380 L-300,-300 L-160,-620 L20,-480 L160,-700 L320,-420 L460,-520 L620,-200 L820,-80 Q1000,-20 1200,0 Z" fill={a} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d="M160,-700 L320,-420 L460,-520 L620,-200 L820,-80 Q1000,-20 1200,0 L700,0 L420,-260 L300,-200 Z" fill={b} opacity={0.8} />
      <path d="M-160,-620 L-120,-540 M160,-700 L190,-630" stroke="#C9946A" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      <path d="M-1000,0 Q0,-40 1300,0 L1300,40 L-1000,40 Z" fill={c} stroke={LN} strokeWidth={4} />
    </g>
  );
};

/** sea-floor timbers of the wreck, half buried: bury 0..1 */
export const Timbers: React.FC<{ bury?: number; f?: number }> = ({ bury = 0, f = 0 }) => (
  <g>
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-900 + i * 200} y={240 - rnd(i) * 80 + bury * 120} width={34} height={260 + rnd(i * 2) * 160} rx={10} fill="#4A3426" stroke={LN} strokeWidth={4} transform={`rotate(${-30 + rnd(i * 5) * 60} ${-883 + i * 200} 380)`} opacity={1 - bury * 0.6} />)}
    <rect x={-2600} y={380 - bury * 40} width={5200} height={1200} fill="#C9B48A" />
    {Array.from({ length: 22 }, (_, i) => <ellipse key={'r' + i} cx={-2000 + rnd(i * 4) * 4000} cy={420 + rnd(i * 6) * 300} rx={30 + rnd(i) * 60} ry={14 + rnd(i * 2) * 20} fill="#B09A70" />)}
    {Array.from({ length: 6 }, (_, i) => <path key={'w' + i} d={`M${-1200 + i * 460},380 q20,-${60 + rnd(i) * 60} ${Math.sin(f / 20 + i) * 30},-${120 + rnd(i) * 80}`} stroke="#3F8A5A" strokeWidth={10} fill="none" strokeLinecap="round" />)}
  </g>
);

/** a modern research boat, white with an A-frame */
export const Research: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 16) * 6}) rotate(${Math.sin(f / 22) * 1.5}) scale(${s})`}>
    <path d="M-420,-90 L420,-90 L380,30 Q0,60 -380,30 Z" fill="#F4F0E6" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-400,-40 L400,-40" stroke="#2B6CB0" strokeWidth={16} />
    <rect x={-260} y={-260} width={300} height={170} fill="#E9E2D2" stroke={LN} strokeWidth={5} />
    {[0, 1, 2].map((i) => <rect key={i} x={-230 + i * 90} y={-230} width={60} height={50} fill="#3A4A5A" />)}
    <path d="M200,-90 L260,-360 L360,-90" stroke="#E39A2B" strokeWidth={18} fill="none" strokeLinejoin="round" />
    <path d={`M260,-360 L300,${-120 + Math.sin(f / 10) * 10}`} stroke={LN} strokeWidth={4} />
  </g>
);

/** a lab screen frame for scans */
export const Screen: React.FC<{ x: number; y: number; w?: number; h?: number; children?: React.ReactNode }> = ({ x, y, w = 900, h = 600, children }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={18} fill="#2A2E36" stroke={LN} strokeWidth={6} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#0E2A30" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-w / 2},${-h / 2 + i * (h / 8)} L${w / 2},${-h / 2 + i * (h / 8)}`} stroke="#1E4A50" strokeWidth={2} />)}
    {children}
  </g>
);

/** a simple newspaper */
export const Paper: React.FC<{ x: number; y: number; s?: number; rot?: number; head?: string }> = ({ x, y, s = 1, rot = 0, head = 'SHIPWRECK FOUND' }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-260} y={-340} width={520} height={680} fill="#F2EEE4" stroke={LN} strokeWidth={5} />
    <text x={0} y={-270} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={40} fill="#2a1420">{head}</text>
    <rect x={-220} y={-230} width={440} height={220} fill="#C9C3B6" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-220,${30 + i * 32} L220,${30 + i * 32}`} stroke="#8A8478" strokeWidth={6} />)}
  </g>
);

/** stone markers are not drawn; deaths are told. Floating wreck timber: */
export const Drift: React.FC<{ f: number; n?: number; y?: number; seed?: number }> = ({ f, n = 7, y = 0, seed = 2 }) => (
  <g>{Array.from({ length: n }, (_, i) => <rect key={i} x={-1200 + rnd(i * 3 + seed) * 2400 + Math.sin(f / 30 + i) * 30} y={y + rnd(i * 7) * 120 + Math.sin(f / 14 + i) * 10} width={120 + rnd(i) * 160} height={24} rx={8} fill="#6E4A32" stroke={LN} strokeWidth={4} transform={`rotate(${-20 + rnd(i * 2) * 40} ${-1200 + rnd(i * 3 + seed) * 2400} ${y})`} />)}</g>
);

// ---------- map ----------
const PINS: Record<string, [number, number]> = {
  lisbon: [-2600, -1000], calicut: [1305, 430], cochin: [1350, 650], cannanore: [1270, 250], aden: [-120, 240],
  hallaniyat: [470, 125], dhofar: [300, 50], muscat: [640, -400], india: [1500, 300],
};
export const pinXY = (k: string) => PINS[k];
/** Europe, Africa, Arabia, India; cape (Lisbon round Africa to India) and aden (India to Aden, then to the islands), each 0..1 */
export const WorldMap: React.FC<{ f: number; cape?: number; aden?: number; islands?: number; pins?: Record<string, number> }> = ({ f, cape = 0, aden = 0, islands = 0, pins = {} }) => {
  const land = '#E6C48A', edge = '#B98A55';
  const capeP = 'M-2600,-1000 C-3300,-600 -3400,200 -3000,500 C-2400,900 -1700,1600 -1400,2300 C-1100,2500 -600,2400 -300,1900 C0,1400 400,1000 800,800 C1000,700 1150,550 1305,430';
  const adenP = 'M1305,430 C900,500 300,450 -120,240 C100,180 300,140 470,125';
  return (
    <g>
      <rect x={-4200} y={-2800} width={8400} height={5800} fill="#2FA3B5" />
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-3600 + (i % 6) * 1300 + Math.sin(f / 30 + i) * 20},${-1400 + Math.floor(i / 6) * 900} q30,-12 60,0 t60,0`} stroke="#7ED6DE" strokeWidth={6} fill="none" />)}
      {/* Europe, Anatolia, Persia */}
      <path d="M-4200,-2800 L4200,-2800 L4200,-1300 L1000,-1300 C900,-900 860,-640 780,-560 C600,-700 300,-950 -100,-1000 C-500,-1050 -900,-1000 -1300,-1050 C-1700,-1000 -2100,-950 -2300,-900 C-2500,-860 -2600,-900 -2650,-1000 L-2700,-1400 L-4200,-1400 Z" fill={land} stroke={edge} strokeWidth={8} />
      {/* Africa */}
      <path d="M-2800,-760 L-450,-700 C-380,-400 -300,0 -200,280 C-50,330 100,370 220,400 C150,650 50,900 -100,1250 C-250,1600 -450,1900 -700,2150 C-900,2250 -1100,2200 -1200,2000 C-1300,1600 -1400,1100 -1600,700 C-1800,450 -2400,400 -2900,200 C-3100,0 -3100,-500 -2800,-760 Z" fill={land} stroke={edge} strokeWidth={8} />
      {/* Arabia with Oman */}
      <path d="M-150,-900 L600,-900 C700,-800 760,-600 800,-480 C700,-500 650,-420 660,-340 C700,-260 640,-120 520,-40 C420,20 340,60 260,60 C120,120 -60,200 -230,240 C-200,0 -180,-400 -150,-900 Z" fill={land} stroke={edge} strokeWidth={8} />
      {/* India */}
      <path d="M1000,-1300 L4200,-1300 L4200,-400 C2600,-300 2100,0 1800,300 C1650,550 1500,800 1420,950 C1350,700 1300,450 1250,200 C1180,-100 1080,-500 1000,-800 Z" fill={land} stroke={edge} strokeWidth={8} />
      {/* the Hallaniyat islands */}
      {[[420, 120], [470, 125], [515, 140], [550, 128]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={i === 1 ? 18 : 10} ry={i === 1 ? 9 : 6} fill={land} stroke={edge} strokeWidth={3} />)}
      {islands > 0.01 && <circle cx={485} cy={128} r={110 + Math.sin(f / 8) * 8} fill="none" stroke="#FFF4DC" strokeWidth={8} opacity={islands} />}
      <path d={capeP} fill="none" stroke="#FFF4DC" strokeWidth={22} strokeLinecap="round" pathLength={1000} style={{ strokeDasharray: `${cape * 1000} 1000` } as any} opacity={cape > 0 ? 1 : 0} />
      <path d={adenP} fill="none" stroke="#FFC93C" strokeWidth={14} strokeLinecap="round" pathLength={1000} style={{ strokeDasharray: `${aden * 1000} 1000` } as any} opacity={aden > 0 ? 1 : 0} />
      {Object.entries(pins).map(([k, v]) => v > 0.01 && PINS[k] ? <g key={k} transform={`translate(${PINS[k][0]},${PINS[k][1]}) scale(${v})`}><path d="M0,0 C-40,-60 -40,-110 0,-110 C40,-110 40,-60 0,0 Z" fill="#C8102E" stroke={LN} strokeWidth={5} /><circle cx={0} cy={-76} r={14} fill="#FFF4DC" /></g> : null)}
      <text x={-2400} y={-1700} fontFamily="Fraunces" fontWeight={900} fontSize={150} fill="#B98A55" opacity={0.75} letterSpacing={14}>EUROPE</text>
      <text x={-1900} y={700} fontFamily="Fraunces" fontWeight={900} fontSize={150} fill="#B98A55" opacity={0.75} letterSpacing={14}>AFRICA</text>
      <text x={0} y={-560} fontFamily="Fraunces" fontWeight={900} fontSize={100} fill="#B98A55" opacity={0.75} letterSpacing={10}>ARABIA</text>
      <text x={2000} y={-600} fontFamily="Fraunces" fontWeight={900} fontSize={130} fill="#B98A55" opacity={0.75} letterSpacing={10}>INDIA</text>
      <text x={500} y={900} fontFamily="Fraunces" fontWeight={600} fontStyle="italic" fontSize={90} fill="#EFFFF9">Arabian Sea</text>
    </g>
  );
};
export { frac };
