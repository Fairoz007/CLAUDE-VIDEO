// Bahla (Oman's jinn legends, part 1): this story's cast and sets, in the kit's manner
// (dark outline, flat fill, one darker side, one light edge).
import React from 'react';
import { clamp, mix, noise, rnd, frac } from '../engine/core';
import { Look } from '../engine/Puppet';
import { LN, omani } from './gulfkit';

export { LN };
export const MUD = '#C9965E', MUD_D = '#9C6B40', MUD_L = '#E6BE86';
const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.35) => mix(c, '#fff8ea', k);

// ---------- cast ----------
export const BC: Record<string, Look> = {
  elder: { ...omani(1), hairColor: '#E8E3DA', beard: true, mustache: true, hatColor: '#7C2E6B', seed: 71 },
  teller: { ...omani(3), skin: '#B87D55', beard: true, hatColor: '#B5473C', top: '#F4F0E6', seed: 72 },
  potter: { ...omani(4), outfit: 'vest', top: '#EDE3CF', vest: '#8A5A36', bottom: '#EDE3CF', hatColor: '#2F6B55', beard: false, seed: 73 },
  guard: { ...omani(2), outfit: 'coat', top: '#D9CBB0', trim: '#8A5A36', hatColor: '#2E5E7E', beard: true, seed: 74 },
  scholar: { ...omani(0), top: '#F4F0E6', trim: '#C9A55A', hatColor: '#F4F0E6', beard: true, glasses: false, seed: 75 },
  trader: { ...omani(5), outfit: 'coat', top: '#E8D7B5', trim: '#9A6B1F', hatColor: '#9A6B1F', beard: true, seed: 76 },
  woman: { skin: '#BE8560', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#1E1A26', bottom: '#1E1A26', hat: 'scarf', hatColor: '#1E1A26', seed: 77 },
  girl: { skin: '#C98A62', hair: 'long', hairColor: '#1A1210', outfit: 'girl', top: '#C2506B', bottom: '#8F3355', hat: 'scarf', hatColor: '#E9A93A', child: true, seed: 78 },
  boy: { ...omani(2), child: true, beard: false, mustache: false, hatColor: '#6A55A8', seed: 79 },
  tourist: { skin: '#F2C6A0', hair: 'short', hairColor: '#C9A06A', outfit: 'vest', top: '#3F7FA8', vest: '#F2E6CC', bottom: '#5A6A7A', hat: 'boater', hatColor: '#E8D7B5', seed: 80 },
  tourist2: { skin: '#E6B48C', hair: 'bob', hairColor: '#3A2116', outfit: 'dress', top: '#2F8F7F', bottom: '#2F6B6F', hat: 'scarf', hatColor: '#E8D7B5', seed: 81 },
};
export const villager = (i: number): Look => omani(i + 7);

// ---------- terrain ----------
/** rolling hills: ground height at x (world units, up is negative) */
export const hillY = (x: number, seed = 1, amp = 90) => -amp * (0.55 * Math.sin(x / 520 + seed) + 0.3 * Math.sin(x / 230 + seed * 2.3) + 0.15 * Math.sin(x / 110 + seed * 4.1));
export const Hills: React.FC<{ y: number; seed?: number; amp?: number; color?: string; x0?: number; x1?: number }> = ({ y, seed = 1, amp = 90, color = '#B88A5A', x0 = -3200, x1 = 3200 }) => {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 40) pts.push(`${x},${y + hillY(x, seed, amp)}`);
  return (
    <g>
      <path d={`M${x0},${y + 1600} L${pts.join(' L')} L${x1},${y + 1600} Z`} fill={color} stroke={LN} strokeWidth={4} />
      <path d={`M${x0},${y + 1600} L${pts.join(' L')} L${x1},${y + 1600} Z`} fill={dk(color, 0.18)} opacity={0.5} transform={`translate(0,${70})`} />
    </g>
  );
};

/** Bahla's wall: a long mud wall with crenellations and round towers, riding the hills. rise 0..1 builds it from the ground;
 *  layers shows the courses of mud laid by different generations. */
export const MudWall: React.FC<{ y: number; seed?: number; amp?: number; h?: number; x0?: number; x1?: number; rise?: number; layers?: number; dark?: number; towers?: number; gates?: boolean }> =
  ({ y, seed = 1, amp = 90, h = 150, x0 = -3200, x1 = 3200, rise = 1, layers = 0, dark = 0, towers = 520, gates = false }) => {
  const c = mix(MUD, '#1a0f2e', dark), cd = mix(MUD_D, '#1a0f2e', dark), cl = mix(MUD_L, '#1a0f2e', dark);
  const H = h * clamp(rise, 0, 1);
  if (H < 2) return null;
  const top: string[] = [], bot: string[] = [];
  for (let x = x0; x <= x1; x += 30) { const g = y + hillY(x, seed, amp); bot.push(`${x},${g + 8}`); top.push(`${x},${g - H}`); }
  const teeth: React.ReactNode[] = [];
  if (rise > 0.92) for (let x = x0; x < x1; x += 44) { const g = y + hillY(x, seed, amp) - H; teeth.push(<rect key={x} x={x} y={g - 22} width={26} height={24} fill={c} stroke={LN} strokeWidth={3} />); }
  const tw: React.ReactNode[] = [];
  for (let x = x0 + towers / 2; x < x1; x += towers) {
    const g = y + hillY(x, seed, amp), th = (h + 110) * clamp(rise * 1.1, 0, 1);
    if (th < 5) continue;
    tw.push(<g key={'t' + x}>
      <path d={`M${x - 62},${g + 10} L${x - 54},${g - th} L${x + 54},${g - th} L${x + 62},${g + 10} Z`} fill={c} stroke={LN} strokeWidth={4} />
      <path d={`M${x + 18},${g + 10} L${x + 22},${g - th} L${x + 54},${g - th} L${x + 62},${g + 10} Z`} fill={cd} />
      <path d={`M${x - 46},${g - th + 6} L${x - 50},${g}`} stroke={cl} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      {rise > 0.92 && [-44, -14, 16].map((dx) => <rect key={dx} x={x + dx} y={g - th - 26} width={24} height={28} fill={c} stroke={LN} strokeWidth={3} />)}
      {rise > 0.6 && <rect x={x - 8} y={g - th * 0.62} width={16} height={34} rx={7} fill="#3A1C2A" />}
    </g>);
  }
  return (
    <g>
      <path d={`M${bot[0]} L${top.join(' L')} L${bot.slice().reverse().join(' L')} Z`} fill={c} stroke={LN} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${top.map((p) => { const [a, b] = p.split(',').map(Number); return `${a},${b + H * 0.62}`; }).join(' L')}`} stroke={cd} strokeWidth={H * 0.5} fill="none" opacity={0.35} />
      <path d={`M${top.join(' L')}`} stroke={cl} strokeWidth={5} fill="none" opacity={0.6} />
      {layers > 0 && [0.25, 0.45, 0.65, 0.82].map((k, i) => <path key={i} d={`M${top.map((p) => { const [a, b] = p.split(',').map(Number); return `${a},${b + H * k + Math.sin(a / 90 + i) * 4}`; }).join(' L')}`} stroke={[cd, cl, cd, cl][i]} strokeWidth={5} fill="none" opacity={layers * 0.8} />)}
      {teeth}
      {tw}
      {gates && [x0 + towers, x0 + towers * 3].map((gx) => { const g = y + hillY(gx, seed, amp); return <path key={gx} d={`M${gx - 40},${g + 8} L${gx - 40},${g - H * 0.7} Q${gx},${g - H * 0.95} ${gx + 40},${g - H * 0.7} L${gx + 40},${g + 8} Z`} fill="#4A2A1E" stroke={LN} strokeWidth={4} />; })}
    </g>
  );
};

/** Bahla fort on its rock: tall mud keep, a round tower, crenellated walls, small windows. crumble 0..1 breaks the
 *  tops (the in-danger years); scaffold shows the restoration. glow lights the windows at night. */
export const BahlaFort: React.FC<{ x: number; y: number; s?: number; dark?: number; crumble?: number; scaffold?: number; glow?: number; f?: number }> = ({ x, y, s = 1, dark = 0, crumble = 0, scaffold = 0, glow = 0, f = 0 }) => {
  const c = mix('#D7AE78', '#1a0f2e', dark), cd = dk(c, 0.3), cl = lt(c, 0.3), rock = mix('#9B6440', '#1a0f2e', dark);
  const cren = (x0: number, x1: number, yy: number, k = 0) => Array.from({ length: Math.floor((x1 - x0) / 46) }, (_, i) => (crumble > 0 && rnd(i * 7 + k) < crumble * 0.7) ? null : <rect key={i} x={x0 + i * 46 + 6} y={yy - 30} width={30} height={32} fill={c} stroke={LN} strokeWidth={3} />);
  const win = (wx: number, wy: number, k: number) => <g key={`${wx},${wy}`}><rect x={wx} y={wy} width={24} height={40} rx={10} fill="#3A1C2A" />{glow > 0 && <rect x={wx} y={wy} width={24} height={40} rx={10} fill="#FFC861" opacity={glow * (0.75 + 0.25 * noise(f / 9, k))} />}</g>;
  const bite = (bx: number, by: number, k: number) => crumble > 0.1 ? <path d={`M${bx - 70},${by} L${bx - 40},${by + 60 * crumble} L${bx},${by + 25 * crumble} L${bx + 50},${by + 80 * crumble} L${bx + 80},${by} Z`} fill={rock} opacity={0.9} key={k} /> : null;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-640,0 C-600,-140 -470,-190 -330,-175 C-150,-215 150,-215 330,-180 C470,-190 600,-130 660,0 L680,500 L-660,500 Z" fill={rock} stroke={LN} strokeWidth={4} />
      <path d="M280,-180 C470,-190 600,-130 660,0 L680,500 L360,500 Z" fill={dk(rock, 0.25)} />
      {/* outer wall */}
      <rect x={-560} y={-380} width={1120} height={230} fill={c} stroke={LN} strokeWidth={4} />
      <rect x={380} y={-380} width={180} height={230} fill={cd} />
      {cren(-560, 560, -380, 1)}
      <path d="M-50,-150 L-50,-270 Q0,-320 50,-270 L50,-150 Z" fill="#4A2A1E" stroke={LN} strokeWidth={4} />
      {/* keep */}
      <rect x={-260} y={-760} width={380} height={390} fill={c} stroke={LN} strokeWidth={4} />
      <rect x={40} y={-760} width={80} height={390} fill={cd} />
      <rect x={-250} y={-760} width={16} height={390} fill={cl} opacity={0.7} />
      {cren(-260, 120, -760, 2)}
      {[[-200, -690], [-110, -690], [-20, -690], [-200, -560], [-110, -560], [-20, -560]].map(([wx, wy], i) => win(wx, wy, i))}
      {bite(-120, -760, 1)}
      {/* round tower */}
      <path d="M260,-150 L270,-640 Q380,-680 490,-640 L500,-150 Z" fill={c} stroke={LN} strokeWidth={4} />
      <path d="M420,-150 L425,-655 Q470,-648 490,-640 L500,-150 Z" fill={cd} />
      {cren(268, 492, -650, 3)}
      {[[370, -560], [370, -430]].map(([wx, wy], i) => win(wx, wy, i + 9))}
      {bite(380, -650, 2)}
      {/* small tower left */}
      <rect x={-560} y={-560} width={150} height={190} fill={c} stroke={LN} strokeWidth={4} />
      <rect x={-460} y={-560} width={50} height={190} fill={cd} />
      {cren(-560, -410, -560, 4)}
      {win(-500, -500, 12)}
      {scaffold > 0 && <g opacity={scaffold}>
        {[-280, -180, -80, 20, 120].map((sx) => <rect key={sx} x={sx} y={-800} width={10} height={650} fill="#8A6A3A" stroke={LN} strokeWidth={2} />)}
        {[-760, -620, -480, -340].map((sy) => <rect key={sy} x={-290} y={sy} width={420} height={10} fill="#A07A44" stroke={LN} strokeWidth={2} />)}
      </g>}
    </g>
  );
};

/** a dome kiln of mud with a glowing mouth and a column of smoke */
export const Kiln: React.FC<{ x: number; y: number; s?: number; f: number; heat?: number; seed?: number; dark?: number }> = ({ x, y, s = 1, f, heat = 1, seed = 1, dark = 0 }) => {
  const c = mix('#B98058', '#1a0f2e', dark);
  const flick = 0.75 + 0.25 * noise(f / 5, seed);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {heat > 0 && Array.from({ length: 7 }, (_, i) => { const u = frac(f / 90 + i / 7 + rnd(seed + i) * 0.1); return <circle key={i} cx={-10 + Math.sin(u * 6 + i) * 30 + u * 60} cy={-260 - u * 520} r={30 + u * 70} fill="#5A4A5A" opacity={(1 - u) * 0.45 * heat} />; })}
      <path d="M-170,0 C-170,-230 170,-230 170,0 Z" fill={c} stroke={LN} strokeWidth={4} />
      <path d="M60,-150 C130,-120 170,-70 170,0 L70,0 Z" fill={dk(c, 0.28)} />
      <path d="M-130,-110 C-110,-170 -60,-190 -10,-198" stroke={lt(c, 0.35)} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M-60,0 L-60,-60 Q0,-110 60,-60 L60,0 Z" fill="#2A1218" stroke={LN} strokeWidth={4} />
      {heat > 0 && <path d="M-50,0 L-50,-55 Q0,-98 50,-55 L50,0 Z" fill="#FF8A2A" opacity={heat * flick} />}
      {heat > 0 && <path d="M-30,0 L-30,-40 Q0,-70 30,-40 L30,0 Z" fill="#FFD15A" opacity={heat * flick} />}
      <rect x={-20} y={-232} width={40} height={30} fill={dk(c, 0.15)} stroke={LN} strokeWidth={3} />
    </g>
  );
};

/** a clay jar (Bahla pottery): wide belly, short neck, two handles, a painted band */
export const Jar: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string; ring?: number }> = ({ x, y, s = 1, rot = 0, color = '#C9774A', ring = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {ring > 0 && [1, 2, 3].map((i) => <circle key={i} cx={0} cy={-130} r={110 + i * 40 * ring} fill="none" stroke="#FFE3A6" strokeWidth={5} opacity={(1 - ring) * 0.8 / i} />)}
    <path d="M-40,-250 L40,-250 L46,-210 C140,-190 150,-40 70,0 L-70,0 C-150,-40 -140,-190 -46,-210 Z" fill={color} stroke={LN} strokeWidth={4} />
    <path d="M40,-205 C120,-180 130,-50 62,0 L20,0 C70,-60 70,-160 30,-205 Z" fill={dk(color, 0.25)} />
    <path d="M-80,-170 C-100,-120 -96,-70 -70,-40" stroke={lt(color, 0.4)} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M-118,-130 C-92,-122 92,-122 118,-130" stroke="#5A2A1A" strokeWidth={10} fill="none" />
    <path d="M-46,-230 C-100,-230 -110,-170 -90,-160" stroke={LN} strokeWidth={10} fill="none" />
    <path d="M46,-230 C100,-230 110,-170 90,-160" stroke={LN} strokeWidth={10} fill="none" />
  </g>
);

/** a potter's wheel with a jar growing on it */
export const Wheel: React.FC<{ x: number; y: number; s?: number; f: number; grow?: number }> = ({ x, y, s = 1, f, grow = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-20} y={-120} width={40} height={120} fill="#6A4A2A" stroke={LN} strokeWidth={3} />
    <ellipse cx={0} cy={-120} rx={150} ry={26} fill="#8A5A36" stroke={LN} strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => { const a = f / 4 + i * Math.PI / 2; return <line key={i} x1={Math.cos(a) * 140} y1={-120 + Math.sin(a) * 18} x2={Math.cos(a) * 60} y2={-120 + Math.sin(a) * 8} stroke="#5A3A20" strokeWidth={4} />; })}
    <g transform={`translate(0,-128) scale(${0.35 + 0.35 * grow},${0.2 + 0.5 * grow})`}><Jar x={0} y={0} s={1} color="#B9784E" /></g>
  </g>
);

/** a falaj: a stone-lined channel of running water, seen from the side at ground level */
export const Falaj: React.FC<{ x0: number; x1: number; y: number; f: number; flow?: number; w?: number }> = ({ x0, x1, y, f, flow = 1, w = 70 }) => (
  <g>
    <rect x={x0} y={y - 18} width={x1 - x0} height={w + 36} fill="#B8A07A" stroke={LN} strokeWidth={4} />
    <rect x={x0} y={y} width={x1 - x0} height={w} fill="#3E8FA8" stroke={LN} strokeWidth={3} />
    {flow > 0 && Array.from({ length: Math.ceil((x1 - x0) / 120) }, (_, i) => { const xx = x0 + frac(i / ((x1 - x0) / 120) + f / 60 * flow) * (x1 - x0); return <path key={i} d={`M${xx},${y + 18 + (i % 3) * 14} q30,-8 60,0`} stroke="#BFEAF4" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />; })}
    {Array.from({ length: Math.ceil((x1 - x0) / 90) }, (_, i) => <rect key={'s' + i} x={x0 + i * 90} y={y - 18} width={86} height={16} fill={i % 2 ? '#C9B28C' : '#A98E66'} stroke={LN} strokeWidth={2} />)}
  </g>
);

/** a falaj seen in a cut-away of the ground: a tunnel under the hills with access shafts and water running inside */
export const FalajSection: React.FC<{ f: number; flow?: number; dark?: number }> = ({ f, flow = 1, dark = 0 }) => {
  const soil = mix('#A9784C', '#1a0f2e', dark);
  const tun = (x: number) => 80 + x * 0.04;
  return (
    <g>
      <path d="M-2600,-40 C-1800,-260 -1100,-200 -600,-80 C-200,10 300,-20 2600,-10 L2600,1400 L-2600,1400 Z" fill={soil} stroke={LN} strokeWidth={4} />
      {[-1800, -1200, -600, 0, 600].map((sx) => <rect key={sx} x={sx - 22} y={sx < -500 ? -190 : -40} width={44} height={tun(sx) + (sx < -500 ? 190 : 40)} fill="#5A3A28" stroke={LN} strokeWidth={3} />)}
      <path d={`M-2600,${tun(-2600)} L2600,${tun(2600)} L2600,${tun(2600) + 90} L-2600,${tun(-2600) + 90} Z`} fill="#3A2A2A" stroke={LN} strokeWidth={4} />
      <path d={`M-2600,${tun(-2600) + 45} L2600,${tun(2600) + 45} L2600,${tun(2600) + 90} L-2600,${tun(-2600) + 90} Z`} fill="#3E8FA8" />
      {flow > 0 && Array.from({ length: 30 }, (_, i) => { const xx = -2600 + frac(i / 30 + f / 140 * flow) * 5200; return <path key={i} d={`M${xx},${tun(xx) + 62} q30,-8 60,0`} stroke="#BFEAF4" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
    </g>
  );
};

/** the athar: a stick sundial whose shadow marks each farmer's turn of water */
export const Sundial: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const a = -60 + t * 120; // shadow angle in degrees
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={240} ry={40} fill="#D8B98A" stroke={LN} strokeWidth={3} />
      {[-60, -30, 0, 30, 60].map((d) => <circle key={d} cx={Math.sin(d * Math.PI / 180) * 200} cy={Math.cos(d * Math.PI / 180) * 26} r={10} fill="#7A5A3A" />)}
      <path d={`M0,0 L${Math.sin(a * Math.PI / 180) * 210},${Math.cos(a * Math.PI / 180) * 30}`} stroke="#2A1A2A" strokeWidth={14} opacity={0.45} strokeLinecap="round" />
      <rect x={-10} y={-200} width={20} height={200} fill="#6A4A2A" stroke={LN} strokeWidth={3} />
    </g>
  );
};

/** an old sidr tree: wide crown of small leaves, a twisted trunk */
export const Sidr: React.FC<{ x: number; y: number; s?: number; f: number; dark?: number; seed?: number }> = ({ x, y, s = 1, f, dark = 0, seed = 3 }) => {
  const leaf = mix('#5E8A3A', '#0f1a2e', dark), leafD = mix('#3F6A2A', '#0f1a2e', dark), bark = mix('#6A4A30', '#0f1a2e', dark);
  const sway = noise(f / 30, seed) * 8;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-50,0 C-40,-120 -90,-200 -40,-300 C-10,-360 20,-300 30,-260 C60,-200 40,-100 60,0 Z" fill={bark} stroke={LN} strokeWidth={4} />
      <path d="M-30,-260 C-120,-320 -200,-330 -260,-380 M20,-280 C110,-330 200,-340 250,-400" stroke={bark} strokeWidth={26} fill="none" strokeLinecap="round" />
      <g transform={`translate(${sway},0)`}>
        {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI; const r = 260 + rnd(seed + i) * 80; return <circle key={i} cx={Math.cos(a) * r * 1.3} cy={-420 - Math.sin(a) * r * 0.55} r={120 + rnd(i + seed * 3) * 60} fill={i % 3 ? leaf : leafD} stroke={LN} strokeWidth={4} />; })}
        <circle cx={0} cy={-540} r={180} fill={leaf} stroke={LN} strokeWidth={4} />
        {Array.from({ length: 18 }, (_, i) => <circle key={'b' + i} cx={(rnd(i * 5 + seed) - 0.5) * 640} cy={-560 + (rnd(i * 9) - 0.5) * 260} r={8} fill={mix('#E0A23A', '#0f1a2e', dark)} />)}
      </g>
    </g>
  );
};

/** a camel walking: body, hump, long neck; legs swing with the walk phase */
export const Camel: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; seed?: number; load?: boolean; dark?: number }> = ({ x, y, s = 1, f, dir = 1, seed = 1, load = true, dark = 0 }) => {
  const c = mix('#C99A62', '#1a0f2e', dark), cd = dk(c, 0.28);
  const ph = f / 9 + seed;
  const leg = (lx: number, k: number) => { const sw = Math.sin(ph + k) * 22; return <path key={lx} d={`M${lx},-210 L${lx + sw},-100 L${lx + sw * 0.6},0`} stroke={k % 2 ? cd : c} strokeWidth={22} strokeLinecap="round" fill="none" />; };
  const head = Math.sin(ph * 0.5) * 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      {leg(-90, 0)}{leg(-60, Math.PI)}{leg(80, Math.PI)}{leg(110, 0)}
      <path d="M-140,-210 C-150,-300 -60,-330 -20,-380 C20,-330 110,-320 150,-260 C170,-230 160,-200 140,-190 L-120,-190 Z" fill={c} stroke={LN} strokeWidth={4} />
      <path d="M-20,-380 C20,-330 110,-320 150,-260 C120,-300 40,-320 -20,-380 Z" fill={lt(c, 0.25)} />
      <path d={`M140,-250 C190,-280 200,-360 210,-${420 + head} L250,-${430 + head} C270,-${425 + head} 280,-${405 + head} 260,-${395 + head} L230,-${390 + head} C220,-330 210,-260 160,-210 Z`} fill={c} stroke={LN} strokeWidth={4} />
      <circle cx={240} cy={-418 - head} r={6} fill={LN} />
      {load && <g><rect x={-90} y={-400} width={110} height={70} rx={14} fill="#8A3A3A" stroke={LN} strokeWidth={4} /><path d="M-90,-370 h110" stroke="#E8B84A" strokeWidth={6} /></g>}
      <path d="M-140,-200 C-170,-180 -175,-140 -165,-110" stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** a fluffy ram with curled horns; `blink` and a small bob */
export const Ram: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; look?: number }> = ({ x, y, s = 1, f, dir = 1, look = 0 }) => {
  const b = Math.abs(Math.sin(f / 7)) * 4;
  return (
    <g transform={`translate(${x},${y - b}) scale(${s * dir},${s})`}>
      {[-60, -30, 40, 70].map((lx, i) => <rect key={lx} x={lx - 8} y={-70} width={16} height={70 + (i % 2 ? Math.sin(f / 7 + i) * 4 : 0)} fill="#3A2A2A" />)}
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-80 + i * 20} cy={-120 + Math.sin(i * 1.7) * 18} r={44} fill="#F2EAD8" stroke={LN} strokeWidth={4} />)}
      <path d="M-90,-120 C-90,-170 90,-170 100,-120 C100,-80 -90,-80 -90,-120 Z" fill="#F2EAD8" />
      <g transform={`translate(110,${-140 + look * 6})`}>
        <ellipse cx={20} cy={10} rx={42} ry={34} fill="#3A2A2A" stroke={LN} strokeWidth={4} />
        <path d="M-10,-14 C-50,-40 -40,20 -6,6" stroke="#C9A06A" strokeWidth={14} fill="none" strokeLinecap="round" />
        <circle cx={36} cy={0} r={6} fill="#fff" /><circle cx={37 + look * 2} cy={0} r={3} fill={LN} />
      </g>
    </g>
  );
};

/** a market stall: awning, a table with jars or dates */
export const Stall: React.FC<{ x: number; y: number; s?: number; awn?: string; goods?: 'jars' | 'dates'; f?: number }> = ({ x, y, s = 1, awn = '#B5473C', goods = 'jars', f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-220, 220].map((px) => <rect key={px} x={px - 8} y={-420} width={16} height={420} fill="#6A4A2A" stroke={LN} strokeWidth={3} />)}
    <path d={`M-260,-420 L260,-420 L280,-360 ${Array.from({ length: 8 }, (_, i) => `Q${250 - i * 67},${-320 + Math.sin(f / 10 + i) * 4} ${213 - i * 67},-360`).join(' ')} L-280,-360 Z`} fill={awn} stroke={LN} strokeWidth={4} />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-260 + i * 130} y={-420} width={65} height={60} fill="#F4F0E6" opacity={0.5} />)}
    <rect x={-240} y={-150} width={480} height={30} fill="#8A5A36" stroke={LN} strokeWidth={4} />
    <rect x={-220} y={-120} width={20} height={120} fill="#6A4A2A" /><rect x={200} y={-120} width={20} height={120} fill="#6A4A2A" />
    {goods === 'jars' ? [-160, -50, 60, 160].map((jx, i) => <Jar key={jx} x={jx} y={-150} s={0.42 + (i % 2) * 0.1} color={['#C9774A', '#B9684A', '#D08A5A', '#A8603A'][i]} />)
      : [-140, 0, 140].map((jx) => <g key={jx}><ellipse cx={jx} cy={-170} rx={70} ry={26} fill="#7A3A22" stroke={LN} strokeWidth={3} />{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={jx - 40 + i * 16} cy={-180 + (i % 2) * 6} rx={10} ry={7} fill="#5A2410" />)}</g>)}
  </g>
);

/** a majlis carpet with cushions and a coffee pot (dallah) and cups */
export const Carpet: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 1200 }) => (
  <g transform={`translate(${x},${y})`}>
    <path d={`M${-w / 2},0 L${w / 2},0 L${w / 2 + 80},70 L${-w / 2 - 80},70 Z`} fill="#9A2F2F" stroke={LN} strokeWidth={4} />
    <path d={`M${-w / 2 + 30},12 L${w / 2 - 30},12 L${w / 2 + 40},58 L${-w / 2 - 40},58 Z`} fill="none" stroke="#E8B84A" strokeWidth={5} />
    {Array.from({ length: Math.floor(w / 120) }, (_, i) => <path key={i} d={`M${-w / 2 + 60 + i * 120},35 l20,-14 l20,14 l-20,14 Z`} fill="#E8B84A" opacity={0.8} />)}
  </g>
);
export const Dallah: React.FC<{ x: number; y: number; s?: number; steam?: number; f?: number }> = ({ x, y, s = 1, steam = 0, f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {steam > 0 && [0, 1, 2].map((i) => { const u = frac(f / 40 + i / 3); return <path key={i} d={`M${60 + i * 6},${-150 - u * 120} q14,-20 0,-40`} stroke="#FFF2DA" strokeWidth={6} fill="none" opacity={(1 - u) * 0.7 * steam} strokeLinecap="round" />; })}
    <path d="M-40,0 C-60,-50 -50,-90 -20,-110 L-14,-150 L14,-150 L20,-110 C50,-90 60,-50 40,0 Z" fill="#D9A93A" stroke={LN} strokeWidth={4} />
    <path d="M20,-110 C50,-90 60,-50 40,0 L14,0 C30,-50 26,-90 8,-110 Z" fill="#A8782A" />
    <path d="M30,-90 C70,-110 80,-150 100,-160" stroke="#D9A93A" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M-14,-150 Q0,-185 14,-150" fill="#D9A93A" stroke={LN} strokeWidth={3} />
  </g>
);
export const Cup: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <path transform={`translate(${x},${y}) scale(${s})`} d="M-18,-30 L18,-30 L12,0 L-12,0 Z" fill="#F4F0E6" stroke={LN} strokeWidth={3} />;

/** a campfire for the majlis under the stars */
export const Camp: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => {
  const k = 0.8 + 0.2 * noise(f / 4, 2);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-50, -20, 20, 50].map((lx, i) => <rect key={lx} x={lx - 60} y={-14} width={120} height={20} rx={8} fill="#5A3A28" stroke={LN} strokeWidth={3} transform={`rotate(${(i - 1.5) * 18},${lx},0)`} />)}
      <path d={`M-60,0 C-70,-80 -20,-120 0,-${170 * k} C20,-120 70,-80 60,0 Z`} fill="#FF8A2A" />
      <path d={`M-34,0 C-40,-50 -10,-80 0,-${110 * k} C10,-80 40,-50 34,0 Z`} fill="#FFD15A" />
    </g>
  );
};

/** a manuscript book and a scroll on a low reading stand (kursi) */
export const Book: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,0 L0,-60 L120,0 L0,60 Z" fill="#7A4B2A" stroke={LN} strokeWidth={4} />
    <path d={`M-110,-10 L0,${-70 - 20 * open} L0,-60 Z`} fill="#F2E6CC" stroke={LN} strokeWidth={3} />
    <path d={`M110,-10 L0,${-70 - 20 * open} L0,-60 Z`} fill="#E8DABA" stroke={LN} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-90 + i * 8},${-20 - i * 10} L${-20},${-52 - i * 6}`} stroke="#4A3A3A" strokeWidth={3} opacity={0.6} />)}
  </g>
);

/** wind passing through a narrow vent: curling lines that flow left to right */
export const WindLines: React.FC<{ x: number; y: number; f: number; n?: number; w?: number; o?: number }> = ({ x, y, f, n = 6, w = 900, o = 0.8 }) => (
  <g transform={`translate(${x},${y})`}>
    {Array.from({ length: n }, (_, i) => { const u = frac(f / 50 + i / n); const xx = -w / 2 + u * w; return <path key={i} d={`M${xx - 120},${(i - n / 2) * 40} C${xx - 60},${(i - n / 2) * 40 - 30} ${xx},${(i - n / 2) * 40 + 30} ${xx + 80},${(i - n / 2) * 40}`} stroke="#EAF4FF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(u * Math.PI) * o} />; })}
  </g>
);

/** Oman and its neighbours, simplified: land, sea, the Gulf; pins in world units (x right, y down) */
export const OMAP = { bahla: [520, 300], nizwa: [600, 280], muscat: [820, 150], uae: [380, 40], bahrain: [-20, -40], kuwait: [-230, -330], najd: [-420, 80], jabrin: [470, 330] } as Record<string, [number, number]>;
export const OmanMap: React.FC<{ f: number; route?: number; routes?: string[]; oman?: number }> = ({ f, route = 0, routes = [], oman = 1 }) => {
  const land = '#E6C99A', om = mix('#E6C99A', '#C8642E', 0.45 * oman), sea = '#5A8FB0';
  const dash = (a: [number, number], b: [number, number], k: number) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - 120; return <path d={`M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`} stroke="#B5473C" strokeWidth={10} strokeDasharray="26 18" fill="none" pathLength={1000} strokeDashoffset={0} opacity={clamp(k * 3)} style={{ strokeDasharray: `${1000 * clamp(k)} 1000` }} />; };
  return (
    <g>
      <rect x={-2400} y={-1600} width={4800} height={3200} fill={sea} />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M-2400,${-1500 + i * 140} q600,${Math.sin(f / 30 + i) * 12} 4800,0`} stroke="#6FA2C2" strokeWidth={6} fill="none" opacity={0.5} />)}
      {/* Arabian Peninsula (east half) */}
      <path d="M-2400,-1600 L-300,-1600 L-260,-420 C-180,-300 -60,-160 40,-120 C120,-90 200,-40 300,20 C360,-20 420,-60 470,-40 C560,0 640,60 760,90 C860,120 900,200 880,300 C840,420 760,540 640,640 C520,740 300,820 0,900 L-2400,1100 Z" fill={land} stroke="#2a1420" strokeWidth={6} />
      {/* Qatar and Bahrain */}
      <path d="M-120,-170 C-90,-260 -40,-280 -20,-200 C-10,-140 -60,-110 -100,-130 Z" fill={land} stroke="#2a1420" strokeWidth={5} />
      <circle cx={-20} cy={-40 - 200} r={0} />
      {/* Oman (shaded) */}
      <path d="M380,40 C430,-20 470,-60 520,-30 C600,20 700,70 800,110 C880,140 900,220 870,320 C830,430 740,560 620,650 C560,690 480,700 420,640 C400,520 380,360 330,240 C330,160 340,90 380,40 Z" fill={om} stroke="#2a1420" strokeWidth={6} />
      {/* Musandam tip */}
      <path d="M440,-150 C470,-230 520,-230 530,-160 C520,-110 470,-100 440,-150 Z" fill={om} stroke="#2a1420" strokeWidth={5} />
      {/* Hajar mountains as little peaks */}
      {Array.from({ length: 12 }, (_, i) => { const px = 470 + i * 34, py = 130 + Math.sin(i) * 30 + (i > 6 ? (i - 6) * 12 : 0); return <path key={i} d={`M${px - 22},${py + 18} L${px},${py - 22} L${px + 22},${py + 18} Z`} fill="#A86B45" stroke="#2a1420" strokeWidth={3} />; })}
      {routes.map((r, i) => dash(OMAP.bahla, OMAP[r], route * (routes.length) - i))}
    </g>
  );
};
export const Pin: React.FC<{ at: [number, number]; k?: number; color?: string }> = ({ at, k = 1, color = '#C8102E' }) => k <= 0 ? null : (
  <g transform={`translate(${at[0]},${at[1]}) scale(${k})`}>
    <circle cx={0} cy={0} r={46} fill={color} opacity={0.25} />
    <path d="M0,0 C-30,-40 -34,-70 -20,-90 C-8,-106 8,-106 20,-90 C34,-70 30,-40 0,0 Z" fill={color} stroke={LN} strokeWidth={4} />
    <circle cx={0} cy={-70} r={12} fill="#fff" />
  </g>
);
