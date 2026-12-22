// Fort Jesus 1696-1698: this story's own sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// The coral fort with its corner bastions (front view, built up on cue, gate that opens, flag), the rampart walk, the Swahili
// coral house, the Indian Ocean map (Muscat, the Swahili coast, Goa), the fort plan from above, a ladder, blanket, grain,
// a tally of days, carved ship drawings.
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { LN, Flag } from './gulfkit';

const CORAL = '#D9A866';

/** Fort Jesus, front view. Base on y. build 0..1 raises the walls (scaffold while < 1); gate 0..1 opens; flag pt/om/none;
 *  flagUp 0..1; dark 0..1 (night); empty hides the gun muzzles. Wall top: -380*s (curtain), -450*s (bastions). */
export const FortJ: React.FC<{ x: number; y: number; s?: number; f?: number; build?: number; gate?: number; flag?: 'pt' | 'om' | 'none'; flagUp?: number; dark?: number; empty?: boolean; hit?: number }> = ({ x, y, s = 1, f = 0, build = 1, gate = 0, flag = 'pt', flagUp = 1, dark = 0, empty, hit = 0 }) => {
  const c = mix(CORAL, '#1a0f2e', dark), sd = mix(c, '#3a1a2e', 0.32), lt = mix(c, '#fff8ea', 0.35);
  const rock = mix('#B08A62', '#1a0f2e', dark), rockD = mix('#8A6A4A', '#1a0f2e', dark);
  const bastion = (bx: number, side: 1 | -1) => (
    <g key={bx} transform={`translate(${bx},0)`}>
      <path d={`M${-190},0 L${-190},-450 L${190},-450 L${190},0 Z`} fill={c} stroke={LN} strokeWidth={5} />
      <path d={`M${side * 190},0 L${side * 190},-450 L${side * 290},-410 L${side * 290},0 Z`} fill={sd} stroke={LN} strokeWidth={5} />
      <rect x={-180} y={-450} width={20} height={450} fill={lt} opacity={0.6} />
      <path d="M-200,-450 L200,-450 L200,-480 L-200,-480 Z" fill={lt} stroke={LN} strokeWidth={4} />
      {[-90, 90].map((gx) => <g key={gx}><path d={`M${gx - 34},-470 L${gx - 34},-420 Q${gx},-400 ${gx + 34},-420 L${gx + 34},-470 Z`} fill="#3A1C2A" />{!empty && <rect x={gx - 14} y={-452} width={28} height={30} rx={8} fill="#2A2A30" stroke={LN} strokeWidth={3} />}</g>)}
      <path d="M-120,-200 L-120,-160 M120,-260 L120,-220" stroke="#3A1C2A" strokeWidth={10} strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* coral ridge */}
      <path d="M-1100,0 C-1000,-60 -800,-90 -600,-70 C-300,-100 300,-100 600,-70 C800,-90 1000,-60 1100,0 L1160,500 L-1160,500 Z" fill={rock} stroke={LN} strokeWidth={5} />
      <path d="M600,-70 C800,-90 1000,-60 1100,0 L1160,500 L700,500 Z" fill={rockD} />
      {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={-900 + i * 230} cy={120 + (i % 3) * 90} rx={34} ry={14} fill={rockD} opacity={0.7} />)}
      <g transform={`translate(0,-70) scale(1,${Math.max(0.04, build)})`}>
        {/* curtain wall */}
        <rect x={-560} y={-380} width={1120} height={380} fill={c} stroke={LN} strokeWidth={5} />
        <rect x={-560} y={-400} width={1120} height={26} fill={lt} stroke={LN} strokeWidth={4} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-560,${-320 + i * 55} L560,${-320 + i * 55}`} stroke={sd} strokeWidth={3} opacity={0.35} />)}
        {/* gate */}
        <path d="M-90,0 L-90,-190 Q0,-280 90,-190 L90,0 Z" fill="#2A1420" stroke={LN} strokeWidth={5} />
        <g><rect x={-86} y={-200} width={86 * (1 - gate)} height={200} fill="#6A3A22" stroke={LN} strokeWidth={4} /><rect x={86 - 86 * (1 - gate)} y={-200} width={86 * (1 - gate)} height={200} fill="#5A3020" stroke={LN} strokeWidth={4} /></g>
        <path d="M-120,-210 Q0,-320 120,-210" stroke={lt} strokeWidth={14} fill="none" />
        {bastion(-760, -1)}{bastion(760, 1)}
      </g>
      {build < 1 && [-900, -500, -100, 300, 700].map((sx, i) => <g key={i}><rect x={sx} y={-70 - 520 * build - 80} width={14} height={520 * build + 80} fill="#8A5A2A" stroke={LN} strokeWidth={3} /><rect x={sx - 60} y={-70 - 520 * build - 20} width={200} height={14} fill="#8A5A2A" stroke={LN} strokeWidth={3} /></g>)}
      {hit > 0.01 && hit < 1 && [0, 1, 2].map((i) => <circle key={i} cx={-300 + i * 300} cy={-300 - i * 40} r={60 + hit * 140} fill="#EDE3D0" opacity={(1 - hit) * 0.7} />)}
      {flag !== 'none' && build >= 1 && <Flag x={760} y={-570} h={300} f={f} kind={flag} up={flagUp} />}
    </g>
  );
};

/** the rampart walk seen from inside: a parapet with embrasures across the frame, top at y-230. guns: cannon breeches */
export const Parapet: React.FC<{ y: number; dark?: number; guns?: boolean; f?: number }> = ({ y, dark = 0, guns = true }) => {
  const c = mix(CORAL, '#1a0f2e', dark), sd = mix(c, '#3a1a2e', 0.3), lt = mix(c, '#fff8ea', 0.3);
  return (
    <g>
      <rect x={-2600} y={y - 230} width={5200} height={240} fill={c} stroke={LN} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => { const ex = -2400 + i * 440; return <g key={i}><rect x={ex} y={y - 232} width={170} height={110} fill={mix('#9FD0E8', '#1a0f2e', dark * 0.8)} stroke={LN} strokeWidth={4} />{guns && i % 2 === 0 && <g transform={`translate(${ex + 85},${y - 150})`}><rect x={-40} y={-30} width={80} height={60} rx={20} fill="#2A2A30" stroke={LN} strokeWidth={4} /><circle cx={0} cy={0} r={14} fill="#4A4A52" /><rect x={-70} y={30} width={140} height={40} fill="#6A3A22" stroke={LN} strokeWidth={4} /></g>}</g>; })}
      <rect x={-2600} y={y - 250} width={5200} height={24} fill={lt} stroke={LN} strokeWidth={4} />
      <rect x={-2600} y={y - 60} width={5200} height={70} fill={sd} />
    </g>
  );
};

/** a Swahili coral-stone house: white, flat roof, carved door */
export const CoralHouse: React.FC<{ x: number; y: number; s?: number; seed?: number; dark?: number; burn?: number }> = ({ x, y, s = 1, seed = 1, dark = 0, burn = 0 }) => {
  const w = 300 + rnd(seed) * 160, h = 220 + rnd(seed * 3) * 160;
  const c = mix(mix('#F2E8D4', '#5A4A4A', burn * 0.6), '#1a0f2e', dark), sd = mix(c, '#3a1a2e', 0.25);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={c} stroke={LN} strokeWidth={5} />
      <rect x={w / 2 - 60} y={-h} width={60} height={h} fill={sd} />
      <rect x={-w / 2 - 10} y={-h - 18} width={w + 20} height={22} fill={mix('#D8C8A6', '#1a0f2e', dark)} stroke={LN} strokeWidth={4} />
      <rect x={-40} y={-140} width={80} height={140} rx={6} fill="#6A3A22" stroke={LN} strokeWidth={4} />
      <path d="M-40,-110 h80 M-40,-70 h80" stroke="#E8B84A" strokeWidth={4} />
      {[-w / 2 + 50, w / 2 - 110].map((wx, i) => <rect key={i} x={wx} y={-h + 60} width={40} height={50} rx={4} fill="#3A1C2A" />)}
    </g>
  );
};

// ---------- the Indian Ocean map ----------
const PINS: Record<string, [number, number]> = {
  muscat: [470, -540], mombasa: [-505, 700], malindi: [-450, 600], faza: [-370, 500], pemba: [-450, 790], zanzibar: [-490, 905],
  kilwa: [-660, 1080], goa: [1430, 100], cape: [-1050, 2300], dar: [-590, 975], seychelles: [420, 1000], india2: [1500, 300],
};
const NAME: Record<string, string> = { muscat: 'Muscat', mombasa: 'Mombasa', malindi: 'Malindi', faza: 'Faza', pemba: 'Pemba', zanzibar: 'Zanzibar', kilwa: 'Kilwa', goa: 'Goa', cape: 'from Lisbon', dar: 'Dar es Salaam', seychelles: 'Seychelles', india2: 'India' };
const ROUTES: Record<string, string> = {
  gama: 'M-1060,2400 C-900,1700 -700,1150 -470,700',
  muscat: 'M470,-540 C520,-120 100,320 -470,690',
  goa: 'M1430,100 C900,300 300,560 -470,700',
  coast: 'M-470,700 C-420,760 -430,800 -450,790 C-470,850 -480,880 -490,905 C-560,980 -620,1030 -650,1080',
  back: 'M-470,700 C200,450 800,250 1430,100',
  said: 'M470,-540 C560,-100 200,520 -470,890',
  dar: 'M-480,915 C-520,940 -560,960 -585,970',
  exile: 'M-585,975 C-200,1120 150,1080 420,1000',
  trade: 'M-470,895 C200,600 900,300 1430,100',
  split: 'M-1300,250 C-500,300 400,220 1300,150',
};
/** o: routes {key: 0..1}, pins {key: 0..1}, monsoon 0..1 (seasonal wind arrows), om {key: 0..1} turns a pin green */
export const IndianMap: React.FC<{ f: number; routes?: Record<string, number>; pins?: Record<string, number>; monsoon?: number; om?: Record<string, number> }> = ({ f, routes = {}, pins = {}, monsoon = 0, om = {} }) => {
  const land = '#E6C48A', edge = '#B98A55';
  return (
    <g>
      <rect x={-4600} y={-3000} width={9200} height={6000} fill="#2FA3B5" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-600 + (i % 4) * 600 + Math.sin(f / 30 + i) * 20},${-300 + Math.floor(i / 4) * 560} q30,-12 60,0 t60,0`} stroke="#7ED6DE" strokeWidth={6} fill="none" />)}
      {/* Arabia */}
      <path d="M-1010,-3000 L1000,-3000 L1000,-1000 C800,-900 650,-700 520,-560 C470,-480 380,-430 250,-400 C50,-350 -150,-320 -380,-280 Z" fill={land} stroke={edge} strokeWidth={8} />
      {/* Africa */}
      <path d="M-4600,-3000 L-1150,-3000 L-480,-250 C-300,-230 -50,-200 80,-180 C20,0 -150,250 -300,420 C-400,550 -480,650 -540,760 C-600,880 -650,1000 -700,1150 C-760,1400 -820,1700 -900,2400 L-900,3000 L-4600,3000 Z" fill={land} stroke={edge} strokeWidth={8} />
      <ellipse cx={-430} cy={790} rx={26} ry={60} fill={land} stroke={edge} strokeWidth={5} />
      <ellipse cx={-470} cy={905} rx={30} ry={70} fill={land} stroke={edge} strokeWidth={5} />
      {/* India */}
      <path d="M1150,-3000 L4600,-3000 L4600,3000 L1900,3000 C1800,1500 1700,1000 1650,850 C1550,600 1480,300 1420,0 C1380,-200 1300,-350 1200,-450 C1150,-500 1100,-600 1100,-800 Z" fill={land} stroke={edge} strokeWidth={8} />
      {monsoon > 0.01 && [0, 1, 2].map((i) => { const ph = ((f / 60 + i / 3) % 1); return <g key={i} opacity={monsoon * (1 - Math.abs(ph - 0.5) * 1.6)}><path d={`M${700 - i * 120},${-100 + i * 260} C${300 - i * 120},${100 + i * 260} ${0 - i * 100},${300 + i * 200} ${-250 - i * 60},${520 + i * 160}`} stroke="#FFFFFF" strokeWidth={10} fill="none" strokeDasharray="30 22" strokeDashoffset={-f * 3} /><path d={`M${-250 - i * 60},${520 + i * 160} l40,-60 M${-250 - i * 60},${520 + i * 160} l70,10`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" /></g>; })}
      {Object.entries(routes).map(([k, v]) => v > 0.01 && ROUTES[k] ? <path key={k} d={ROUTES[k]} fill="none" stroke={k === 'muscat' || k === 'coast' || k === 'said' ? '#C8102E' : k === 'split' ? '#2a1420' : '#FFF4DC'} strokeWidth={14} strokeLinecap="round" pathLength={1000} strokeDasharray={`${v * 1000} 1000`} /> : null)}
      {Object.entries(pins).map(([k, v]) => v > 0.01 && PINS[k] ? <g key={k} transform={`translate(${PINS[k][0]},${PINS[k][1]}) scale(${v * 1.3})`}><path d="M0,0 C-40,-60 -40,-110 0,-110 C40,-110 40,-60 0,0 Z" fill={mix('#C8102E', '#2E6B55', om[k] ?? 0)} stroke={LN} strokeWidth={5} /><circle cx={0} cy={-76} r={14} fill="#FFF4DC" /><text x={k === 'goa' || k === 'muscat' || k === 'seychelles' || k === 'india2' ? 50 : -50} y={-60} textAnchor={k === 'goa' || k === 'muscat' || k === 'seychelles' || k === 'india2' ? 'start' : 'end'} fontFamily="Fraunces" fontWeight={800} fontSize={58} fill="#2a1420" stroke="#FFF4DC" strokeWidth={10} paintOrder="stroke">{NAME[k]}</text></g> : null)}
      <text x={-300} y={-900} fontFamily="Fraunces" fontWeight={900} fontSize={110} fill="#B98A55" opacity={0.75} letterSpacing={14}>ARABIA</text>
      <text x={1700} y={-500} fontFamily="Fraunces" fontWeight={900} fontSize={100} fill="#B98A55" opacity={0.75} letterSpacing={10}>INDIA</text>
      <text x={-1900} y={500} fontFamily="Fraunces" fontWeight={900} fontSize={110} fill="#B98A55" opacity={0.75} letterSpacing={14}>AFRICA</text>
      <text x={250} y={650} fontFamily="Fraunces" fontWeight={600} fontStyle="italic" fontSize={80} fill="#EFFFF9">Indian Ocean</text>
    </g>
  );
};
export const MAPF: Record<string, [number, number]> = { all: [150, 350], coast: [-500, 780], north: [200, -200], india: [700, 250], south: [-700, 1500] };

/** Fort Jesus from above, as a plan on paper (four arrow-head bastions). draw 0..1 inks it in; man 0..1 shows the figure outline */
export const Plan: React.FC<{ x: number; y: number; s?: number; draw?: number; man?: number }> = ({ x, y, s = 1, draw = 1, man = 0 }) => {
  const b = (cx: number, cy: number, r: number) => { const dx = Math.sign(cx) * 50, dy = Math.sign(cy) * 50; return `M${cx + dx},${cy + dy - 120} L${cx + dx + 120},${cy + dy} L${cx + dx},${cy + dy + 120} L${cx + dx - 120},${cy + dy} Z`; };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-520} y={-420} width={1040} height={840} rx={10} fill="#F2E6C8" stroke={LN} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-500,${-380 + i * 95} L500,${-380 + i * 95}`} stroke="#D8C8A0" strokeWidth={3} />)}
      <g stroke="#2B3A67" strokeWidth={10} fill="#C9D6E6" fillOpacity={0.4} strokeLinejoin="round" pathLength={1000} style={{ strokeDasharray: `${draw * 1000} 1000` } as any}>
        <rect x={-220} y={-220} width={440} height={440} />
        <path d={b(-220, -220, 1)} /><path d={b(220, -220, 1)} /><path d={b(-220, 220, 1)} /><path d={b(220, 220, 1)} />
      </g>
      {man > 0.01 && <g opacity={man} stroke="#C8102E" strokeWidth={6} fill="none" strokeDasharray="18 12"><circle cx={0} cy={-300} r={60} /><path d="M-300,-240 L300,-240 M0,-240 L0,200 M0,200 L-200,360 M0,200 L200,360" /></g>}
      <text x={0} y={390} textAnchor="middle" fontFamily="Fraunces" fontWeight={800} fontSize={44} fill="#2B3A67">FORTE DE JESUS · MOMBAÇA</text>
    </g>
  );
};

export const Ladder: React.FC<{ x: number; y: number; h?: number; rot?: number }> = ({ x, y, h = 520, rot = -14 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-60} y={-h} width={16} height={h} fill="#8A5A2A" stroke={LN} strokeWidth={3} />
    <rect x={44} y={-h} width={16} height={h} fill="#8A5A2A" stroke={LN} strokeWidth={3} />
    {Array.from({ length: Math.floor(h / 70) }, (_, i) => <rect key={i} x={-50} y={-40 - i * 70} width={100} height={12} fill="#A87A4A" stroke={LN} strokeWidth={2} />)}
  </g>
);

/** a striped blanket over a seated figure's lap (the sick, never shown lying) */
export const Blanket: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 1 }) => {
  const c = ['#8E3A2E', '#2E5E7E', '#6A55A8', '#9A6B1F'][seed % 4];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-120,-150 C-60,-190 60,-190 120,-150 L150,30 L-150,30 Z" fill={c} stroke={LN} strokeWidth={4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-130 + i * 6},${-100 + i * 45} L${130 - i * 6},${-100 + i * 45}`} stroke="#F2E6CC" strokeWidth={8} opacity={0.6} />)}
    </g>
  );
};

/** a hand-sized heap of grain in an open palm */
export const Grain: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-200,0 C-200,-60 -120,-90 0,-90 C120,-90 200,-60 200,0 C120,40 -120,40 -200,0 Z" fill="#B87D55" stroke={LN} strokeWidth={5} />
    {Array.from({ length: Math.round(18 * n) }, (_, i) => <ellipse key={i} cx={-110 + rnd(i * 3.1) * 220} cy={-60 - rnd(i * 7.7) * 50} rx={14} ry={8} fill="#E8C870" stroke={LN} strokeWidth={2} />)}
  </g>
);

/** chalk tally marks on a wall: count shown by 0..1 */
export const Tally: React.FC<{ x: number; y: number; s?: number; t: number; total?: number }> = ({ x, y, s = 1, t, total = 33 }) => {
  const n = Math.round(t * total);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({ length: n }, (_, i) => { const g = Math.floor(i / 5), j = i % 5, gx = (g % 4) * 200, gy = Math.floor(g / 4) * 170; return j < 4 ? <path key={i} d={`M${gx + j * 34},${gy} l6,120`} stroke="#F4F0E6" strokeWidth={10} strokeLinecap="round" /> : <path key={i} d={`M${gx - 16},${gy + 90} L${gx + 140},${gy + 20}`} stroke="#F4F0E6" strokeWidth={10} strokeLinecap="round" />; })}
    </g>
  );
};

/** ship drawings scratched into old plaster (the carvings visitors see today) */
export const Carvings: React.FC<{ x: number; y: number; s?: number; hi?: number }> = ({ x, y, s = 1, hi = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-600} y={-380} width={1200} height={760} fill="#E8DCC0" stroke={LN} strokeWidth={6} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-600 + rnd(i) * 1200},${-380 + rnd(i * 5) * 760} l${40 + rnd(i * 3) * 80},${20 - rnd(i * 2) * 40}`} stroke="#C8B894" strokeWidth={4} />)}
    <g stroke="#6A4A3A" strokeWidth={6} fill="none" opacity={0.3 + hi * 0.7} strokeLinecap="round">
      <path d="M-450,0 Q-300,60 -150,0 L-130,-30 M-430,0 L-450,-30" /><path d="M-300,-10 L-300,-230 M-300,-220 L-200,-120 L-300,-110 M-300,-200 L-400,-110 L-300,-100" />
      <path d="M100,60 Q250,120 400,60 L420,30 M120,60 L100,30" /><path d="M200,50 L200,-200 M300,50 L300,-160 M200,-190 Q260,-120 200,-60 M300,-150 Q350,-100 300,-40" />
      <path d="M-120,200 h240 M-80,240 h160" />
    </g>
  </g>
);
