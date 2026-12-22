// Copied from the Dara film (MV Dara, 1961), with a Ras Al Khaimah pin added: its cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
import React from 'react';
import { clamp, frac, mix, noise, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { LN } from './gulfkit';

// ---------- cast ----------
const SK = ['#B87D55', '#A8704C', '#C98A62', '#8E5B40', '#D49A70', '#9A6446'];
const CLOTH = ['#F2E6CC', '#D9C7A0', '#E9E2D2', '#C7D3C8', '#E2CFA8', '#BFC9D9'];
const PAG = ['#E39A2B', '#F2E6CC', '#2E6B55', '#B5473C', '#E9E2D2'];
const MASS = ['#2E5E7E', '#7C2E6B', '#2F6B55', '#B5473C', '#6A55A8'];
/** deck passengers: Indian, Pakistani and Gulf workers, women in headscarves, children */
export const pax = (i: number): Look => {
  const r = (k: number) => rnd(i * 7.3 + k);
  const kind = i % 5;
  if (kind === 3) return { skin: SK[i % SK.length], hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: ['#C2506B', '#2C8C99', '#6A55A8', '#D9892F'][i % 4], bottom: '#5A3A4A', hat: 'scarf', hatColor: ['#E9A93A', '#F2E6CC', '#2E6B55', '#B8473E'][i % 4], seed: 80 + i };
  if (kind === 4) return { skin: SK[(i + 2) % SK.length], hair: 'short', hairColor: '#1A1210', outfit: 'girl', top: ['#2C8C99', '#D9892F', '#E0607E'][i % 3], child: true, hat: r(1) > 0.5 ? 'scarf' : 'none', hatColor: '#F2E6CC', seed: 90 + i };
  if (kind === 2) return { skin: SK[i % SK.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: MASS[i % MASS.length], beard: r(2) > 0.4, mustache: true, seed: 60 + i };
  return { skin: SK[(i + 1) % SK.length], hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: CLOTH[i % CLOTH.length], vest: ['#2E6B55', '#7A4B2A', '#3B466E', '#8C3B3B'][i % 4], bottom: CLOTH[(i + 2) % CLOTH.length], hat: r(3) > 0.45 ? 'pagri' : 'none', hatColor: PAG[i % PAG.length], mustache: r(4) > 0.3, seed: 70 + i };
};
export const DC: Record<string, Look> = {
  captain: { skin: '#EDBD96', hair: 'side', hairColor: '#6E6A66', outfit: 'coat', top: '#1E2A44', trim: '#E8B84A', bottom: '#1E2A44', mustache: true, eye: '#2F5C74', seed: 5 },
  officer: { skin: '#F2C6A0', hair: 'slick', hairColor: '#4A2A18', outfit: 'coat', top: '#F4F0E6', trim: '#E8B84A', bottom: '#F4F0E6', seed: 7 },
  purser: { skin: '#B87D55', hair: 'side', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#2B3A67', bottom: '#2B3A67', seed: 12 },
  lawyer: { skin: '#F2C6A0', hair: 'slick', hairColor: '#6E6A66', outfit: 'suit', top: '#2B2438', vest: '#2B2438', tie: '#F4F0E6', bottom: '#2B2438', glasses: true, seed: 22 },
  judge: { skin: '#EDBD96', hair: 'curly', hairColor: '#ECE6DA', outfit: 'coat', top: '#7A1E2E', trim: '#F4F0E6', bottom: '#2B2438', seed: 23 },
  clerk: { skin: '#E6B48C', hair: 'short', hairColor: '#3A2116', outfit: 'suit', top: '#3B466E', vest: '#3B466E', tie: '#8E2638', bottom: '#2B3149', seed: 24 },
  father: { skin: '#B87D55', hair: 'short', hairColor: '#2A1A14', outfit: 'vest', top: '#E9E2D2', vest: '#3B466E', bottom: '#E9E2D2', mustache: true, seed: 31 },
  sheikhman: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#C9A24A', bottom: '#F4F0E6', hat: 'massar', hatColor: '#8E2638', beard: true, mustache: true, seed: 33 },
  fisher: { skin: '#9A6446', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E2CFA8', trim: '#C7B48A', bottom: '#E2CFA8', hat: 'massar', hatColor: '#2E5E7E', beard: true, mustache: true, seed: 35 },
  nurse: { skin: '#C98A62', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#F4F0E6', bottom: '#BFC9D9', hat: 'scarf', hatColor: '#F4F0E6', seed: 37 },
  diver: { skin: '#E6B48C', hair: 'short', hairColor: '#3A2116', outfit: 'coat', top: '#2B3A2E', trim: '#C9A24A', bottom: '#2B3A2E', seed: 41 },
};

// ---------- the ship ----------
/** MV Dara: black hull, white superstructure, black funnel with two white bands. fire 0..1, list deg, lit 0..1 windows */
export const Liner: React.FC<{ x: number; y: number; s?: number; f: number; fire?: number; list?: number; lit?: number; dir?: 1 | -1; smoke?: number; burnt?: number }> = ({ x, y, s = 1, f, fire = 0, list = 0, lit = 0.6, dir = 1, smoke = 0, burnt = 0 }) => {
  const bob = Math.sin(f / 22) * 7, rock = Math.sin(f / 31) * 1.2 + list;
  const hull = mix('#22202A', '#141016', burnt), white = mix('#F1ECE0', '#4A3A36', burnt), win = mix('#3A4A5A', '#FFD98A', lit);
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rock}) scale(${s * dir},${s})`}>
      {/* smoke from the funnel */}
      {[0, 1, 2, 3].map((i) => { const ph = frac(f / 60 + i / 4); return <circle key={'fs' + i} cx={-60 - ph * 260} cy={-470 - ph * 200} r={30 + ph * 70} fill="#5A5560" opacity={(0.35 + smoke * 0.3) * (1 - ph)} />; })}
      {/* hull */}
      <path d="M-620,-120 L640,-120 L700,-210 L720,-200 Q690,40 560,70 L-560,70 Q-640,40 -660,-150 Z" fill={hull} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-640,30 L680,30 Q650,60 560,70 L-560,70 Q-620,55 -640,30 Z" fill="#8C2A2A" />
      <path d="M-640,-112 L660,-112" stroke={mix('#6A6470', hull, burnt)} strokeWidth={6} />
      {Array.from({ length: 22 }, (_, i) => <circle key={'ph' + i} cx={-560 + i * 54} cy={-70} r={9} fill={win} stroke={LN} strokeWidth={2} opacity={rnd(i * 3) > 0.25 ? 1 : 0.4} />)}
      {/* superstructure */}
      <rect x={-380} y={-230} width={640} height={112} fill={white} stroke={LN} strokeWidth={5} />
      <rect x={-300} y={-320} width={480} height={92} fill={white} stroke={LN} strokeWidth={5} />
      <rect x={60} y={-390} width={150} height={72} fill={white} stroke={LN} strokeWidth={5} />
      <rect x={-380} y={-230} width={640} height={14} fill={mix(white, '#1a0f2e', 0.18)} />
      {Array.from({ length: 12 }, (_, i) => <rect key={'w1' + i} x={-360 + i * 52} y={-200} width={30} height={26} rx={4} fill={win} stroke={LN} strokeWidth={2} />)}
      {Array.from({ length: 8 }, (_, i) => <rect key={'w2' + i} x={-280 + i * 56} y={-292} width={32} height={26} rx={4} fill={win} stroke={LN} strokeWidth={2} />)}
      {[0, 1, 2].map((i) => <rect key={'b' + i} x={80 + i * 42} y={-372} width={28} height={24} fill={mix('#9FC8D8', '#FFD98A', lit)} stroke={LN} strokeWidth={2} />)}
      {/* lifeboats on davits */}
      {[-320, -160, 0].map((bx, i) => <path key={'lb' + i} d={`M${bx},-250 L${bx + 110},-250 Q${bx + 100},-226 ${bx + 55},-224 Q${bx + 10},-226 ${bx},-250 Z`} fill="#E8B84A" stroke={LN} strokeWidth={3} />)}
      {/* funnel */}
      <path d="M-120,-320 L-40,-320 L-30,-470 L-130,-470 Z" fill="#1A1418" stroke={LN} strokeWidth={5} />
      <rect x={-128} y={-430} width={96} height={14} fill="#F1ECE0" /><rect x={-126} y={-405} width={92} height={14} fill="#F1ECE0" />
      {/* masts */}
      <path d="M-520,-120 L-510,-520 M520,-120 L510,-520" stroke="#3A2A22" strokeWidth={10} />
      <path d="M-510,-500 L-60,-470 M510,-500 L200,-400" stroke="#3A2A22" strokeWidth={3} />
      {/* fire on the port side amidships */}
      {fire > 0.01 && <g transform={`translate(-80,-140) scale(${0.4 + fire * 1.1})`}>
        {[0, 1, 2, 3, 4, 5].map((i) => { const ph = frac(f / 34 + rnd(i + 3)); return <circle key={'sm' + i} cx={Math.sin(ph * 5 + i) * 60 - ph * 220} cy={-200 - ph * 640} r={80 + ph * 170} fill="#2E2630" opacity={0.6 * (1 - ph)} />; })}
        {[-180, 0, 180].map((ox, j) => [0, 1, 2].map((i) => { const h = 260 + noise(f / 5, j * 5 + i) * 70 - i * 50, w = 120 - i * 28; return <path key={`fl${j}${i}`} d={`M${ox - w},0 C${ox - w},${-h * 0.5} ${ox - w * 0.2},${-h * 0.6} ${ox + noise(f / 4, j + i * 3) * 30},${-h} C${ox + w * 0.2},${-h * 0.6} ${ox + w},${-h * 0.5} ${ox + w},0 Z`} fill={['#E0401E', '#FF9A2E', '#FFE07A'][i]} stroke={i ? 'none' : LN} strokeWidth={3} />; }))}
      </g>}
    </g>
  );
};

/** a small wooden boat or lifeboat with people (heads) */
export const Boat: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; n?: number; color?: string; tip?: number; oars?: boolean }> = ({ x, y, s = 1, f, seed = 1, n = 3, color = '#9C6B45', tip = 0, oars = true }) => {
  const bob = Math.sin(f / 13 + seed) * 8, rock = Math.sin(f / 17 + seed) * 4 + tip * 70;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rock}) scale(${s})`}>
      {Array.from({ length: n }, (_, i) => { const hx = -110 + (i * 220) / Math.max(1, n - 1); return <g key={i} transform={`translate(${hx},${-40 + Math.sin(f / 8 + i + seed) * 4})`}><path d="M-26,0 Q0,-30 26,0 L22,26 L-22,26 Z" fill={CLOTH[(i + seed) % CLOTH.length]} stroke={LN} strokeWidth={3} /><circle cx={0} cy={-34} r={20} fill={SK[(i + seed) % SK.length]} stroke={LN} strokeWidth={3} />{(i + seed) % 3 === 0 && <path d="M-22,-42 Q0,-70 22,-42 Z" fill={MASS[(i + seed) % MASS.length]} stroke={LN} strokeWidth={3} />}</g>; })}
      {oars && [-1, 1].map((k) => <path key={k} d={`M${k * 60},-10 L${k * 60 + k * 120},${70 + Math.sin(f / 7 + seed) * 22}`} stroke="#6A4630" strokeWidth={9} strokeLinecap="round" />)}
      <path d="M-180,-10 L180,-10 Q170,46 100,56 L-100,56 Q-170,46 -180,-10 Z" fill={color} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-170,0 L170,0" stroke={mix(color, '#fff8ea', 0.4)} strokeWidth={6} />
    </g>
  );
};

/** floating things in the water (no bodies): crates, rings, a shoe, rising bubbles */
export const Flotsam: React.FC<{ f: number; n?: number; y?: number; w?: number; seed?: number }> = ({ f, n = 7, y = 0, w = 2400, seed = 3 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const xx = -w / 2 + rnd(seed + i) * w + Math.sin(f / 40 + i) * 20, yy = y + rnd(seed * 3 + i) * 160 + Math.sin(f / 14 + i) * 8; const k = i % 3; return <g key={i} transform={`translate(${xx},${yy}) rotate(${Math.sin(f / 20 + i) * 10})`}>{k === 0 ? <rect x={-40} y={-26} width={80} height={52} fill="#9C6B45" stroke={LN} strokeWidth={3} /> : k === 1 ? <circle r={34} fill="none" stroke="#F05A3A" strokeWidth={16} /> : <path d="M-40,0 Q-36,-26 0,-24 L40,-10 L40,8 L-40,8 Z" fill="#E8B84A" stroke={LN} strokeWidth={3} />}</g>; })}</g>
);

// ---------- maps and diagrams ----------
const PINS: Record<string, [number, number]> = { bombay: [1250, 650], basra: [-520, -760], kuwait: [-470, -620], jahra: [-640, -640], bahrain: [-190, -260], doha: [-60, -170], dubai: [330, -110], sharjah: [370, -150], ajman: [390, -170], uaq: [420, -200], rak: [470, -250], muscat: [760, 80], karachi: [1080, -80] };
export const pinXY = (k: string) => PINS[k];
/** the Gulf from Basra to Bombay. route 0..1 draws the Bombay-Gulf line; pins: names to show; oman: shade inner Oman */
export const GulfMap: React.FC<{ f: number; route?: number; pins?: Record<string, number>; oman?: number; uk?: number; blasts?: number }> = ({ f, route = 0, pins = {}, oman = 0, uk = 0, blasts = 0 }) => {
  const land = '#E6C48A', edge = '#B98A55';
  const r = `M${PINS.bombay[0]},${PINS.bombay[1]} C900,500 820,200 ${PINS.muscat[0]},${PINS.muscat[1]} S480,-40 ${PINS.dubai[0]},${PINS.dubai[1]} S0,-200 ${PINS.bahrain[0]},${PINS.bahrain[1]} S-420,-560 ${PINS.basra[0]},${PINS.basra[1]}`;
  return (
    <g>
      <rect x={-2600} y={-2000} width={5200} height={4000} fill="#2FA3B5" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-1500 + (i % 5) * 700 + Math.sin(f / 30 + i) * 20},${-900 + Math.floor(i / 5) * 620} q30,-12 60,0 t60,0`} stroke="#7ED6DE" strokeWidth={6} fill="none" />)}
      {/* Iran and the north shore */}
      <path d="M-2600,-2000 L1800,-2000 L1800,-260 C1500,-240 1200,-250 900,-200 C700,-260 560,-420 420,-470 C200,-520 0,-560 -200,-640 C-380,-720 -480,-840 -560,-900 L-2600,-900 Z" fill={land} stroke={edge} strokeWidth={8} />
      {/* Arabia with Qatar, the emirates' coast and Oman */}
      <path d="M-2600,-760 L-560,-760 C-500,-640 -400,-500 -300,-380 C-220,-300 -140,-300 -90,-320 C-70,-260 -40,-180 -20,-120 C60,-100 200,-80 300,-90 C360,-140 420,-190 470,-260 C520,-160 560,-60 640,20 C720,80 800,120 860,200 C820,380 700,560 560,700 L-2600,1800 Z" fill={land} stroke={edge} strokeWidth={8} />
      {oman > 0.01 && <path d="M470,-260 C520,-160 560,-60 640,20 C720,80 800,120 860,200 C820,380 700,560 560,700 L300,560 C260,300 320,60 430,-120 Z" fill="#B85A3A" opacity={0.45 * oman} />}
      {/* India */}
      <path d="M1100,-2000 L2600,-2000 L2600,1800 L1500,1800 C1400,1300 1320,900 1250,650 C1180,420 1120,240 1060,-80 C1040,-140 1000,-200 900,-200 C1000,-400 1100,-800 1100,-2000 Z" fill={land} stroke={edge} strokeWidth={8} />
      <path d={r} fill="none" stroke="#FFF4DC" strokeWidth={14} strokeDasharray="34 24" strokeDashoffset={-f * 2} opacity={route > 0.01 ? 1 : 0} />
      <path d={r} fill="none" stroke="#2FA3B5" strokeWidth={22} pathLength={1000} strokeDasharray="1000 1000" strokeDashoffset={-route * 1000} opacity={route > 0.01 && route < 0.999 ? 1 : 0} />
      {Object.entries(pins).map(([k, v]) => v > 0.01 && PINS[k] ? <g key={k} transform={`translate(${PINS[k][0]},${PINS[k][1]}) scale(${v})`}><path d="M0,0 C-40,-60 -40,-110 0,-110 C40,-110 40,-60 0,0 Z" fill={k === 'dubai' ? '#C8102E' : '#2E6B55'} stroke={LN} strokeWidth={5} /><circle cx={0} cy={-76} r={14} fill="#FFF4DC" /></g> : null)}
      {blasts > 0.01 && ['bahrain', 'dubai', 'karachi', 'muscat'].map((k, i) => { const p = clamp(blasts * 4 - i); return p > 0 ? <g key={'bl' + k} transform={`translate(${PINS[k][0] + 60},${PINS[k][1] + 40}) scale(${p * (1 + Math.sin(f / 6 + i) * 0.06)})`}><path d="M0,-70 L18,-22 L68,-30 L30,6 L54,52 L4,28 L-30,64 L-26,16 L-70,0 L-24,-18 Z" fill="#FF9A2E" stroke={LN} strokeWidth={4} /></g> : null; })}
      {uk > 0.01 && [[-60, -40], [300, -10], [-180, -180]].map(([ux, uy], i) => <g key={'uk' + i} transform={`translate(${ux},${uy}) scale(${clamp(uk * 3 - i)})`}><rect x={-4} y={-90} width={8} height={90} fill="#5A3A2A" /><rect x={0} y={-90} width={70} height={44} fill="#2B3A67" stroke={LN} strokeWidth={3} /><path d="M0,-90 L70,-46 M70,-90 L0,-46" stroke="#F4F0E6" strokeWidth={8} /><path d="M35,-90 L35,-46 M0,-68 L70,-68" stroke="#C8102E" strokeWidth={8} /></g>)}
      <text x={-1500} y={-100} fontFamily="Fraunces" fontWeight={900} fontSize={110} fill="#B98A55" opacity={0.75} letterSpacing={14}>ARABIA</text>
      <text x={1500} y={-500} fontFamily="Fraunces" fontWeight={900} fontSize={90} fill="#B98A55" opacity={0.75} letterSpacing={10}>INDIA</text>
      <text x={-300} y={-1100} fontFamily="Fraunces" fontWeight={900} fontSize={90} fill="#B98A55" opacity={0.75} letterSpacing={10}>PERSIA</text>
      <text x={500} y={420} fontFamily="Fraunces" fontWeight={900} fontSize={80} fill="#9A6A40" opacity={0.75} letterSpacing={8}>OMAN</text>
      <text x={-260} y={-470} fontFamily="Fraunces" fontWeight={600} fontStyle="italic" fontSize={64} fill="#EFFFF9">The Gulf</text>
      <text x={1000} y={900} fontFamily="Fraunces" fontWeight={600} fontStyle="italic" fontSize={70} fill="#EFFFF9">Arabian Sea</text>
    </g>
  );
};

/** cross-section of the ship on blueprint paper. blast 0..1, fire 0..1 (climbs two decks), lights 0..1 */
export const HullCut: React.FC<{ f: number; blast?: number; fire?: number; lights?: number }> = ({ f, blast = 0, fire = 0, lights = 1 }) => {
  const bp = '#1F3E66', ln = '#CFE3F7';
  return (
    <g>
      <rect x={-2600} y={-1800} width={5200} height={3600} fill={bp} />
      {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${-2600 + i * 140},-1800 L${-2600 + i * 140},1800`} stroke="#2A4C78" strokeWidth={3} />)}
      {Array.from({ length: 26 }, (_, i) => <path key={'h' + i} d={`M-2600,${-1800 + i * 140} L2600,${-1800 + i * 140}`} stroke="#2A4C78" strokeWidth={3} />)}
      <g fill="none" stroke={ln} strokeWidth={8} strokeLinejoin="round">
        <path d="M-1300,-200 L1300,-200 L1420,-380 Q1380,300 1100,380 L-1100,380 Q-1320,300 -1360,-280 Z" />
        <path d="M-760,-200 L-760,-460 L520,-460 L520,-200 M-600,-460 L-600,-660 L360,-660 L360,-460 M-260,-660 L-260,-900 L-120,-900 L-120,-660" />
        <path d="M-1240,60 L1240,60 M-1100,-60 L1100,-60" strokeDasharray="30 20" />
        <rect x={-360} y={-60} width={560} height={420} />
      </g>
      <text x={-320} y={260} fontFamily="Fraunces" fontSize={56} fill={ln} opacity={0.8}>ENGINE ROOM</text>
      <text x={-560} y={-300} fontFamily="Fraunces" fontSize={48} fill={ln} opacity={0.8}>MAIN LOUNGE</text>
      {Array.from({ length: 10 }, (_, i) => <rect key={'l' + i} x={-720 + i * 120} y={-420} width={40} height={30} fill={mix('#2A4C78', '#FFD98A', lights)} />)}
      {fire > 0.01 && <g>{[0, 1, 2].map((i) => { const h = (280 + noise(f / 5, i) * 60) * clamp(fire * 3 - i), w = 90; return <path key={i} d={`M${-420 + i * 130 - w},${-40 - i * 200} C${-420 + i * 130 - w},${-40 - i * 200 - h * 0.6} ${-420 + i * 130},${-40 - i * 200 - h * 0.7} ${-420 + i * 130 + noise(f / 4, i) * 20},${-40 - i * 200 - h} C${-420 + i * 130 + 20},${-40 - i * 200 - h * 0.7} ${-420 + i * 130 + w},${-40 - i * 200 - h * 0.6} ${-420 + i * 130 + w},${-40 - i * 200} Z`} fill={['#FF9A2E', '#E0401E', '#FFE07A'][i]} opacity={0.9} />; })}</g>}
      {blast > 0.01 && <g transform={`translate(-380,-40) scale(${0.4 + blast})`}>
        <path d="M0,-150 L40,-50 L150,-70 L70,10 L130,120 L10,60 L-70,150 L-60,30 L-160,0 L-60,-40 Z" fill="#FFE07A" stroke="#FF9A2E" strokeWidth={10} opacity={1 - clamp((blast - 0.7) / 0.3) * 0.6} />
        <ellipse cx={0} cy={0} rx={60} ry={44} fill="#0B1424" stroke="#FFF4DC" strokeWidth={6} strokeDasharray="14 10" />
      </g>}
    </g>
  );
};

// ---------- places ----------
/** a Dubai coral-stone house with a wind tower (barjeel) */
export const Barjeel: React.FC<{ x: number; y: number; s?: number; tower?: boolean; lit?: number; color?: string; seed?: number }> = ({ x, y, s = 1, tower = true, lit = 0, color = '#E2C9A0', seed = 1 }) => {
  const w = 300 + rnd(seed) * 160, h = 200 + rnd(seed + 2) * 80;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={color} stroke={LN} strokeWidth={5} />
      <rect x={w / 2 - 50} y={-h} width={50} height={h} fill={mix(color, '#1a0f2e', 0.18)} />
      <path d={`M${-w / 2},${-h} L${w / 2},${-h}`} stroke={mix(color, '#fff8ea', 0.45)} strokeWidth={6} />
      {Array.from({ length: Math.floor(w / 26) }, (_, i) => <rect key={i} x={-w / 2 + 6 + i * 26} y={-h - 18} width={14} height={18} fill={color} stroke={LN} strokeWidth={2} />)}
      <rect x={-40} y={-110} width={80} height={110} rx={36} fill="#6A4630" stroke={LN} strokeWidth={4} />
      {[-w / 2 + 50, w / 2 - 110].map((wx, i) => <rect key={i} x={wx} y={-h + 50} width={44} height={60} fill={mix('#5A3A2A', '#FFD98A', lit)} stroke={LN} strokeWidth={3} />)}
      {tower && <g transform={`translate(${-w / 4},${-h})`}><rect x={-50} y={-190} width={100} height={190} fill={color} stroke={LN} strokeWidth={5} />{[0, 1, 2].map((i) => <rect key={i} x={-38 + i * 28} y={-170} width={18} height={110} fill="#5A3A2A" />)}<rect x={-60} y={-206} width={120} height={22} fill={mix(color, '#fff8ea', 0.3)} stroke={LN} strokeWidth={4} /></g>}
    </g>
  );
};

/** a hospital/customs interior: whitewashed wall, cots, a lamp */
export const Cot: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-200} y={-70} width={400} height={40} fill="#F4F0E6" stroke={LN} strokeWidth={4} />
    <rect x={-200} y={-90} width={90} height={26} rx={12} fill="#E9E2D2" stroke={LN} strokeWidth={3} />
    <path d="M-190,-30 L-190,0 M190,-30 L190,0" stroke="#6A6470" strokeWidth={10} />
  </g>
);

/** shipyard crane */
export const Crane: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 1 }) => {
  const sw = Math.sin(f / 50 + seed) * 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-30,0 L-14,-700 L14,-700 L30,0 Z" fill="#B5473C" stroke={LN} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-26,${-40 - i * 72} L22,${-110 - i * 72}`} stroke="#7A2E28" strokeWidth={6} />)}
      <g transform={`rotate(${sw} 0 -700)`}><rect x={-120} y={-730} width={620} height={30} fill="#B5473C" stroke={LN} strokeWidth={5} /><path d={`M420,-700 L420,${-380 + Math.sin(f / 20) * 20}`} stroke="#2a1420" strokeWidth={4} /><rect x={395} y={-386 + Math.sin(f / 20) * 20} width={50} height={30} fill="#3A2A22" /></g>
    </g>
  );
};

/** a clock face card for times */
export const Clock: React.FC<{ x: number; y: number; r?: number; h: number; m: number }> = ({ x, y, r = 160, h, m }) => {
  const ma = (m / 60) * 360, ha = ((h % 12) / 12) * 360 + (m / 60) * 30;
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r + 16} fill="#5A3A2A" stroke={LN} strokeWidth={6} /><circle r={r} fill="#FFF4DC" stroke={LN} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0,${-r + 12} L0,${-r + 34}`} stroke={LN} strokeWidth={8} transform={`rotate(${i * 30})`} />)}
      <path d={`M0,0 L0,${-r * 0.5}`} stroke={LN} strokeWidth={16} strokeLinecap="round" transform={`rotate(${ha})`} />
      <path d={`M0,0 L0,${-r * 0.78}`} stroke="#B5202E" strokeWidth={9} strokeLinecap="round" transform={`rotate(${ma})`} />
      <circle r={14} fill={LN} />
    </g>
  );
};

/** a case folder on a desk */
export const CaseFile: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: number }> = ({ x, y, s = 1, rot = 0, open = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-260} y={-180} width={520} height={360} rx={12} fill="#C9A26A" stroke={LN} strokeWidth={6} />
    <rect x={-260} y={-210} width={180} height={50} rx={10} fill="#C9A26A" stroke={LN} strokeWidth={6} />
    <g transform={`translate(0,${-open * 60}) rotate(${-open * 6})`}><rect x={-220} y={-150} width={440} height={300} fill="#F4F0E6" stroke={LN} strokeWidth={4} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-180,${-100 + i * 42} L${120 - (i % 3) * 50},${-100 + i * 42}`} stroke="#6A6470" strokeWidth={8} />)}<text x={-180} y={-118} fontFamily="Fraunces" fontWeight={900} fontSize={34} fill="#2a1420">M.V. DARA · 1961</text></g>
  </g>
);

/** a paper lantern floating on dark water (memorial) */
export const Floater: React.FC<{ x: number; y: number; f: number; seed?: number; s?: number }> = ({ x, y, f, seed = 1, s = 1 }) => (
  <g transform={`translate(${x + Math.sin(f / 50 + seed) * 20},${y + Math.sin(f / 16 + seed) * 6}) scale(${s})`}>
    <ellipse cx={0} cy={60} rx={70} ry={14} fill="#FFB04A" opacity={0.3} />
    <rect x={-40} y={-40} width={80} height={90} rx={10} fill="#FFD98A" stroke={LN} strokeWidth={4} />
    <circle cx={0} cy={6} r={14 + noise(f / 6, seed) * 3} fill="#FFF4DC" />
  </g>
);

/** underwater: light rays, bubbles, fish */
export const Under: React.FC<{ f: number; dark?: number }> = ({ f, dark = 0 }) => (
  <g>
    <rect x={-2600} y={-2000} width={5200} height={4000} fill={mix('#1B6E7E', '#0A2230', dark)} />
    <rect x={-2600} y={-2000} width={5200} height={1300} fill={mix('#3FA8B0', '#123848', dark)} opacity={0.6} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-900 + i * 480 + Math.sin(f / 60 + i) * 60},-1400 L${-700 + i * 480},900 L${-560 + i * 480},900 L${-800 + i * 480 + Math.sin(f / 60 + i) * 60},-1400 Z`} fill="#BFF3EE" opacity={0.07} />)}
    {Array.from({ length: 16 }, (_, i) => { const ph = frac(f / 90 + rnd(i)); return <circle key={'b' + i} cx={-1400 + rnd(i * 5) * 2800 + Math.sin(f / 10 + i) * 10} cy={800 - ph * 2000} r={6 + rnd(i) * 10} fill="none" stroke="#CFF7F2" strokeWidth={3} opacity={0.6} />; })}
    {Array.from({ length: 6 }, (_, i) => { const xx = frac(f / 400 + rnd(i * 9)) * 3200 - 1600; return <path key={'fi' + i} transform={`translate(${xx},${-300 + rnd(i) * 700})`} d={`M0,0 Q30,-18 60,0 Q30,18 0,0 Z M60,0 L82,${-12 + Math.sin(f / 4 + i) * 6} L82,${12 + Math.sin(f / 4 + i) * 6} Z`} fill="#F2C14E" stroke={LN} strokeWidth={2} />; })}
  </g>
);

/** a helmet diver with a lamp beam */
export const Diver: React.FC<{ x: number; y: number; s?: number; f: number; beam?: number }> = ({ x, y, s = 1, f, beam = 1 }) => (
  <g transform={`translate(${x + Math.sin(f / 30) * 20},${y + Math.sin(f / 22) * 14}) scale(${s}) rotate(${-20 + Math.sin(f / 26) * 6})`}>
    <path d={`M40,-10 L700,${-160} L700,${160} Z`} fill="#FFF4C8" opacity={0.18 * beam} />
    <rect x={-160} y={-36} width={190} height={72} rx={30} fill="#5A6A50" stroke={LN} strokeWidth={5} />
    <path d={`M-160,-10 L-260,${-40 + Math.sin(f / 5) * 20} M-160,14 L-260,${40 - Math.sin(f / 5) * 20}`} stroke="#5A6A50" strokeWidth={22} strokeLinecap="round" />
    <circle cx={60} cy={0} r={52} fill="#C9A24A" stroke={LN} strokeWidth={5} /><circle cx={78} cy={0} r={24} fill="#9FD8DE" stroke={LN} strokeWidth={4} />
    <path d="M-60,-36 Q-40,-120 -10,-220" stroke="#2a1420" strokeWidth={6} fill="none" />
  </g>
);

/** the court bench and wood panelling */
export const CourtRoom: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-2600} y={-2000} width={5200} height={2000} fill="#6E3F32" />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-2400 + i * 300} y={-900} width={240} height={600} rx={10} fill="#5E3328" stroke={LN} strokeWidth={4} />)}
    <rect x={-2600} y={-1400} width={5200} height={60} fill="#8A4B2E" />
    <g transform="translate(0,-980)"><circle r={120} fill="#E8B84A" stroke={LN} strokeWidth={6} /><circle r={80} fill="#B5202E" stroke={LN} strokeWidth={4} /><path d="M-40,0 L40,0 M0,-40 L0,40" stroke="#E8B84A" strokeWidth={14} /></g>
    <rect x={-2600} y={0} width={5200} height={1600} fill="#5A2E24" />
    <rect x={-700} y={-260} width={1400} height={260} fill="#8A4B2E" stroke={LN} strokeWidth={6} />
    <rect x={-700} y={-280} width={1400} height={30} fill="#A8643A" stroke={LN} strokeWidth={5} />
    <rect x={-660} y={-230} width={60} height={200} fill={mix('#8A4B2E', '#1a0f2e', 0.2)} />
    {[0, 1, 2].map((i) => <rect key={'p' + i} x={-560 + i * 380} y={-320 - (i % 2) * 6} width={160} height={40} rx={4} fill="#F4F0E6" stroke={LN} strokeWidth={3} transform={`rotate(${(i - 1) * 4 + Math.sin(f / 40 + i) * 0.5} ${-480 + i * 380} -300)`} />)}
  </g>
);

/** distant city skyline at dusk (for the father far away) */
export const Skyline: React.FC<{ y: number; color?: string; seed?: number; lit?: number }> = ({ y, color = '#5A4A6A', seed = 2, lit = 0.6 }) => (
  <g>{Array.from({ length: 22 }, (_, i) => { const w = 120 + rnd(seed + i) * 140, h = 160 + rnd(seed * 3 + i) * 320, x = -2400 + i * 230; return <g key={i}><rect x={x} y={y - h} width={w} height={h + 600} fill={color} stroke={LN} strokeWidth={3} />{rnd(i + seed) > 0.5 && <path d={`M${x + w / 2 - 30},${y - h} Q${x + w / 2},${y - h - 70} ${x + w / 2 + 30},${y - h} Z`} fill={color} stroke={LN} strokeWidth={3} />}{[0, 1, 2].map((k) => <rect key={k} x={x + 20 + k * 36} y={y - h + 40} width={18} height={24} fill="#FFD98A" opacity={rnd(i * 7 + k) < lit ? 0.85 : 0} />)}</g>; })}</g>
);

/** a line of passengers' names on an old list */
export const PaperList: React.FC<{ x: number; y: number; s?: number; f: number; hi?: number }> = ({ x, y, s = 1, f, hi = -1 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(-3)`}>
    <rect x={-330} y={-460} width={660} height={920} fill="#EFE2C2" stroke="#7A4A32" strokeWidth={6} />
    <text x={-280} y={-390} fontFamily="Fraunces" fontWeight={900} fontSize={42} fill="#2a1420">PASSENGERS · DARA</text>
    {Array.from({ length: 16 }, (_, i) => <g key={i}><rect x={-290} y={-340 + i * 48} width={22} height={22} fill="none" stroke="#6A6470" strokeWidth={3} /><path d={`M-250,${-328 + i * 48} L${150 - rnd(i) * 160},${-328 + i * 48}`} stroke="#4A3A40" strokeWidth={9} strokeLinecap="round" opacity={0.8} />{i === hi && <rect x={-300} y={-352 + i * 48} width={500} height={44} fill="#FFD34E" opacity={0.35 + Math.sin(f / 8) * 0.1} />}</g>)}
  </g>
);
