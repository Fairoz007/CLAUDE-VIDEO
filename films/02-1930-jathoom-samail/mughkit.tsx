// Al-Mughayyab (the girl of Nizwa, 1109 AH): this story's cast and sets, in the kit's manner
// (dark outline, flat fill, one darker side, one light edge).
// Cast: Salma (12; grown and tall in the desert; old), Hilal her father, Shamsa her mother, grandmother Mouza, the herbalist,
// the garden watchman, Umm Mubarak (Bedouin), Bu Said (Nizwa trader), grandchildren; villagers from man()/wom()/kid().
// Sets: Nizwa fort's great round tower, mud houses and the quarter, the graveyard (graves with two stones: set, fallen,
// open earth; never a body), the covered bier, the faceless shadow with a lamp, the small moving light, a sheep flock,
// the mud room inside, the open hand with the crescent scar, a woven mat, the oil lamp by the door.
import React from 'react';
import { clamp, frac, mix, noise, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { Palm } from '../engine/nature';
import { LN } from './gulfkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);
const night = (c: string, d: number) => mix(c, '#1a0f2e', d);

// ---------- cast ----------
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
export const MC: Record<string, Look> = {
  khalfan: { skin: '#B07550', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E9E2D2', trim: '#D9CFB8', bottom: '#E9E2D2', hat: 'massar', hatColor: '#2F6B55', mustache: true, eye: '#3A2414', seed: 51 },
  khalfanold: { skin: '#A06848', hair: 'short', hairColor: '#E6E2DA', outfit: 'coat', top: '#E2D6BC', trim: '#C7BCA4', bottom: '#E2D6BC', hat: 'massar', hatColor: '#2F6B55', beard: true, mustache: true, eye: '#3A2414', seed: 52 },
  suleiman: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#D9CBB0', trim: '#8A5A36', bottom: '#D9CBB0', hat: 'massar', hatColor: '#7C2E6B', mustache: true, beard: true, eye: '#3A2414', seed: 53 },
  saeed: { skin: '#B87D55', hair: 'short', hairColor: '#2A1E18', outfit: 'coat', top: '#F4F0E6', trim: '#2E5E7E', bottom: '#F4F0E6', hat: 'massar', hatColor: '#B5473C', mustache: true, beard: true, eye: '#3A2414', seed: 54 },
  hamad: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#6AA8C8', bottom: '#F4F0E6', hat: 'none', child: true, eye: '#3A2414', seed: 55 },
  salma: { skin: '#C98A62', hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: '#2E7A8A', bottom: '#D9A441', hat: 'scarf', hatColor: '#7A2E4A', child: true, eye: '#3A2414', seed: 11 },
  salmag: { skin: '#B87D55', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#5A4A3A', bottom: '#3A2E28', hat: 'scarf', hatColor: '#2A2226', eye: '#3A2414', seed: 12 },
  oldsalma: { skin: '#A8704C', hair: 'long', hairColor: '#D8D4CC', outfit: 'dress', top: '#2E5A5E', bottom: '#223A3E', hat: 'scarf', hatColor: '#E9E2D2', eye: '#3A2414', seed: 13 },
  hilal: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E9E2D2', trim: '#D9CFB8', bottom: '#E9E2D2', hat: 'massar', hatColor: '#2E5E7E', beard: true, mustache: true, eye: '#3A2414', seed: 21 },
  hilalold: { skin: '#A06848', hair: 'short', hairColor: '#8A8480', outfit: 'coat', top: '#D9CFB8', trim: '#C7BCA4', bottom: '#D9CFB8', hat: 'massar', hatColor: '#2E4A5E', beard: true, mustache: true, eye: '#3A2414', seed: 22 },
  shamsa: { skin: '#C08A62', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#2E5A3A', bottom: '#1E3A2A', hat: 'scarf', hatColor: '#1A2A1E', eye: '#3A2414', seed: 24 },
  mouza: { skin: '#9A6446', hair: 'long', hairColor: '#C9C4BA', outfit: 'dress', top: '#2A2430', bottom: '#1E1A26', hat: 'scarf', hatColor: '#15121C', eye: '#3A2414', seed: 26 },
  herb: { skin: '#9A6446', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#7A5A3A', trim: '#5A4028', bottom: '#E9E2D2', hat: 'massar', hatColor: '#E9E2D2', beard: true, mustache: true, eye: '#3A2414', seed: 31 },
  watch: { skin: '#8E5B40', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#D9CBB0', trim: '#8A5A36', bottom: '#D9CBB0', hat: 'massar', hatColor: '#6A3A2A', mustache: true, eye: '#3A2414', seed: 33 },
  ummub: { skin: '#A06848', hair: 'long', hairColor: '#4A4240', outfit: 'dress', top: '#1A1620', bottom: '#120E18', hat: 'scarf', hatColor: '#0E0A12', eye: '#3A2414', seed: 35 },
  busaid: { skin: '#B07550', hair: 'short', hairColor: '#3A2A22', outfit: 'coat', top: '#8A6A3A', trim: '#C9A55A', bottom: '#E8D7B5', hat: 'massar', hatColor: '#9A6B1F', beard: true, mustache: true, eye: '#3A2414', seed: 37 },
  stranger: { skin: '#6A4A3A', hair: 'short', hairColor: '#0E0A10', outfit: 'coat', top: '#2A2226', trim: '#1A1418', bottom: '#2A2226', hat: 'massar', hatColor: '#15121C', beard: true, eye: '#2A1A14', seed: 39 },
  qman: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E2D6BC', trim: '#D9CFB8', bottom: '#E2D6BC', hat: 'massar', hatColor: '#C84A4A', mustache: true, beard: true, eye: '#3A2414', seed: 41 },
  pale: { skin: '#A89A90', hair: 'short', hairColor: '#3A3434', outfit: 'coat', top: '#B8B4AA', trim: '#9A968C', bottom: '#B8B4AA', hat: 'none', mustache: true, eye: '#E6E2DA', seed: 43 },
  gkid1: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 45 },
  gkid2: { skin: '#D49A70', hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: '#C9603A', bottom: '#D9A441', hat: 'scarf', hatColor: '#3A1E2A', child: true, seed: 47 },
};
/** village men */
export const man = (i: number): Look => ({ skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#E2D6BC', '#E9E2D2'][i % 3], trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: ['#EDEAE2', '#7C2E6B', '#C84A4A', '#2F6B55', '#B5473C'][i % 5], beard: rnd(i * 3.1) > 0.45, mustache: true, seed: 60 + i });
/** village women */
export const wom = (i: number): Look => ({ skin: SKIN[(i + 2) % SKIN.length], hair: 'long', hairColor: i % 3 === 2 ? '#C9C4BA' : '#1A1210', outfit: 'dress', top: ['#2A2430', '#5A2E4A', '#2E4A5E', '#3A2A3A', '#4A3A2A'][i % 5], bottom: '#1E1A26', hat: 'scarf', hatColor: ['#15121C', '#2A1E2E', '#1A2430'][i % 3], seed: 70 + i });
/** children */
export const kid = (i: number): Look => (i % 2
  ? { skin: SKIN[i % SKIN.length], hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: ['#2E8A7A', '#C9603A', '#6A4AA0'][i % 3], bottom: '#D9A441', hat: 'scarf', hatColor: '#1E3A3A', child: true, seed: 90 + i }
  : { skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 90 + i });

// ---------- the town ----------
export const MUD = '#C9965E';
/** Nizwa fort: the great round drum tower (wide, slightly tapered, crenellated), with the walled fort beside it */
export const NizwaFort: React.FC<{ x: number; y: number; s?: number; dark?: number; glow?: number; f?: number }> = ({ x, y, s = 1, dark = 0, glow = 0, f = 0 }) => {
  const c = night('#D2A26A', dark), cd = dk(c, 0.3), cl = lt(c, 0.3);
  const cren = (x0: number, x1: number, yy: number) => Array.from({ length: Math.floor((x1 - x0) / 48) }, (_, i) => <rect key={i} x={x0 + i * 48 + 6} y={yy - 32} width={32} height={34} fill={c} stroke={LN} strokeWidth={3} />);
  const win = (wx: number, wy: number, k: number) => <g key={k}><rect x={wx} y={wy} width={22} height={38} rx={10} fill="#3A1C2A" />{glow > 0 && <rect x={wx} y={wy} width={22} height={38} rx={10} fill="#FFC861" opacity={glow * (0.75 + 0.25 * noise(f / 9, k))} />}</g>;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* fort walls behind */}
      <rect x={-760} y={-420} width={560} height={420} fill={c} stroke={LN} strokeWidth={4} />
      <rect x={-300} y={-420} width={100} height={420} fill={cd} />
      {cren(-760, -200, -420)}
      {[-700, -600, -500].map((wx, i) => win(wx, -330, i))}
      <path d="M-560,0 L-560,-150 Q-500,-210 -440,-150 L-440,0 Z" fill="#4A2A1E" stroke={LN} strokeWidth={4} />
      {/* the drum tower */}
      <path d="M-260,0 L-220,-880 Q90,-930 400,-880 L440,0 Z" fill={c} stroke={LN} strokeWidth={5} />
      <path d="M230,0 L250,-890 Q340,-886 400,-880 L440,0 Z" fill={cd} />
      <path d="M-200,-860 L-236,-20" stroke={cl} strokeWidth={14} strokeLinecap="round" opacity={0.6} />
      {[-640, -420, -200].map((yy) => <path key={yy} d={`M${-226 + (yy + 880) * 0.04},${yy} Q90,${yy - 40} ${406 + (yy + 880) * 0.04},${yy}`} stroke={cd} strokeWidth={6} fill="none" opacity={0.5} />)}
      {cren(-226, 406, -880)}
      {[[-80, -760], [80, -760], [-120, -520], [140, -520], [20, -300]].map(([wx, wy], i) => win(wx, wy, i + 5))}
      {/* the round tower's later mosque-like dome cap is not drawn: the plain drum reads best */}
    </g>
  );
};
/** a flat-roofed mud house: parapet, small windows, a wooden door; lit lights the windows; lamp puts an oil lamp by the door */
export const MudHouse: React.FC<{ x: number; y: number; w?: number; h?: number; lit?: number; seed?: number; dark?: number; lamp?: number; f?: number; door?: number }> = ({ x, y, w = 420, h = 360, lit = 0, seed = 1, dark = 0, lamp = 0, f = 0, door = 1 }) => {
  const c = night(mix(MUD, '#E6BE86', rnd(seed) * 0.5), dark), cd = dk(c, 0.28), cl = lt(c, 0.3);
  const two = rnd(seed * 3) > 0.55;
  const hh = two ? h * 1.4 : h;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-w / 2} y={-hh} width={w} height={hh} fill={c} stroke={LN} strokeWidth={4} />
      <rect x={w / 2 - w * 0.2} y={-hh} width={w * 0.2} height={hh} fill={cd} />
      <rect x={-w / 2} y={-hh} width={10} height={hh} fill={cl} opacity={0.7} />
      {Array.from({ length: Math.floor(w / 60) }, (_, i) => <rect key={i} x={-w / 2 + i * 60 + 8} y={-hh - 26} width={36} height={28} fill={c} stroke={LN} strokeWidth={3} />)}
      {[-w * 0.25, w * 0.18].map((wx, i) => <g key={i}><rect x={wx - 18} y={-hh + 70} width={36} height={52} rx={14} fill="#3A1C2A" stroke={LN} strokeWidth={3} />{lit > 0 && <rect x={wx - 18} y={-hh + 70} width={36} height={52} rx={14} fill="#FFC861" opacity={lit * (0.7 + 0.3 * noise(f / 10, seed + i))} />}</g>)}
      {two && <rect x={-20} y={-hh + 190} width={40} height={56} rx={14} fill={lit > 0 ? '#FFC861' : '#3A1C2A'} opacity={lit > 0 ? lit : 1} stroke={LN} strokeWidth={3} />}
      {door > 0 && <g><rect x={-w * 0.12 - 50} y={-180} width={100} height={180} fill="#6A3A22" stroke={LN} strokeWidth={4} />
        {[0, 1, 2].map((i) => <rect key={i} x={-w * 0.12 - 40} y={-170 + i * 58} width={80} height={10} fill="#8A5A36" />)}</g>}
      {lamp > 0 && <g transform={`translate(${-w * 0.12 + 90},-10)`} opacity={lamp}>
        <path d="M-34,0 Q-40,-30 0,-34 Q40,-30 34,0 Z" fill="#B8682E" stroke={LN} strokeWidth={3} />
        <path d={`M28,-30 C38,${-60 - noise(f / 4, seed) * 14} 22,-70 30,-86 C40,-68 46,-50 32,-30 Z`} fill="#FFD15A" />
        <Glow x={30} y={-60} r={220} color="#FFB04A" o={0.45} />
      </g>}
    </g>
  );
};
/** a row of mud houses along y */
export const Quarter: React.FC<{ y: number; x0?: number; x1?: number; s?: number; seed?: number; dark?: number; lit?: number; f?: number; gap?: number }> = ({ y, x0 = -2600, x1 = 2600, s = 1, seed = 1, dark = 0, lit = 0, f = 0, gap = 470 }) => (
  <g>{Array.from({ length: Math.ceil((x1 - x0) / (gap * s)) }, (_, i) => { const xx = x0 + i * gap * s + rnd(seed + i) * 60; return <g key={i} transform={`translate(${xx},${y}) scale(${s})`}><MudHouse x={0} y={0} w={380 + rnd(seed + i * 2) * 120} h={300 + rnd(seed + i * 5) * 100} seed={seed + i} dark={dark} lit={rnd(seed + i * 9) > 0.5 ? lit : 0} f={f} /></g>; })}</g>
);
/** the Hajar mountains: jagged blue-brown ridges with one darker face */
export const Hajar: React.FC<{ y: number; color?: string; seed?: number; h?: number; x0?: number; x1?: number }> = ({ y, color = '#8A6A7A', seed = 1, h = 520, x0 = -3400, x1 = 3400 }) => {
  const pts: [number, number][] = [];
  for (let x = x0; x <= x1; x += 160) pts.push([x, y - h * (0.35 + 0.65 * Math.abs(Math.sin(x / 700 + seed) * 0.7 + Math.sin(x / 260 + seed * 2) * 0.3))]);
  const d = `M${x0},${y + 1400} ` + pts.map(([a, b]) => `L${a},${b}`).join(' ') + ` L${x1},${y + 1400} Z`;
  return (
    <g>
      <path d={d} fill={color} stroke={LN} strokeWidth={4} strokeLinejoin="round" />
      {pts.slice(1).map(([a, b], i) => i % 2 === 0 && <path key={i} d={`M${a},${b} L${a + 80},${y + 60} L${a + 160},${pts[i + 2]?.[1] ?? b}`} fill={dk(color, 0.22)} opacity={0.6} />)}
    </g>
  );
};
/** a palm grove band (palms of the engine) */
export const Palms: React.FC<{ y: number; x0?: number; x1?: number; n?: number; s?: number; dark?: string; seed?: number; wind?: number }> = ({ y, x0 = -2600, x1 = 2600, n = 9, s = 1.4, dark, seed = 1, wind = 0.05 }) => (
  <g>{Array.from({ length: n }, (_, i) => <Palm key={i} x={x0 + ((x1 - x0) * (i + 0.5)) / n + (rnd(seed + i) - 0.5) * 160} y={y} s={s * (0.85 + rnd(seed * 3 + i) * 0.3)} wind={wind} dir={rnd(seed + i * 7) > 0.5 ? 1 : -1} seed={seed + i} dark={dark} />)}</g>
);

// ---------- the graveyard ----------
/** a grave: a low mound with two upright stones (head and feet). state: set | fallen (the head stone lies on the ground,
 *  earth disturbed) | open (an opened grave: a dark rectangle of earth with heaps beside it, nothing inside) | none (bare mound) */
export const Grave: React.FC<{ x: number; y: number; s?: number; state?: string; fresh?: number; dark?: number; t?: number }> = ({ x, y, s = 1, state = 'set', fresh = 0, dark = 0, t = 1 }) => {
  const earth = night(mix('#B8875A', '#8A5A3A', fresh), dark), st = night('#9A9086', dark), stD = dk(st, 0.3);
  const stone = (sx: number, rot = 0, h = 110) => <g transform={`translate(${sx},0) rotate(${rot})`}><path d={`M-24,0 L-20,${-h} Q0,${-h - 20} 20,${-h} L24,0 Z`} fill={st} stroke={LN} strokeWidth={4} /><path d={`M8,0 L10,${-h} Q16,${-h - 8} 20,${-h} L24,0 Z`} fill={stD} /></g>;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {state !== 'open' && <path d="M-260,0 Q-240,-70 0,-76 Q240,-70 260,0 Z" fill={earth} stroke={LN} strokeWidth={4} />}
      {state !== 'open' && <path d="M60,-70 Q240,-60 260,0 L120,0 Z" fill={dk(earth, 0.2)} />}
      {state === 'open' && <g><path d="M-250,0 L-210,-40 L210,-40 L250,0 Z" fill={night('#3A2418', dark)} stroke={LN} strokeWidth={4} />
        <path d="M-340,0 Q-330,-70 -260,-70 Q-220,-50 -230,0 Z" fill={earth} stroke={LN} strokeWidth={4} /><path d="M230,0 Q240,-60 300,-66 Q350,-40 350,0 Z" fill={earth} stroke={LN} strokeWidth={4} />
        <path d="M-200,-30 L200,-30" stroke={night('#5A3A28', dark)} strokeWidth={6} opacity={0.6} /></g>}
      {state === 'set' && <g>{stone(-230)}{stone(230, 0, 80)}</g>}
      {state === 'fallen' && <g>{stone(230, 0, 80)}<g transform={`translate(${-230 - 110 * t},${-4}) rotate(${-88 * t})`}>{stone(0)}</g>
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-200 + i * 60},${-60 + (i % 2) * 14} l30,-12 l20,16`} stroke={dk(earth, 0.35)} strokeWidth={6} fill="none" opacity={t} />)}</g>}
      {state === 'open' && <g>{stone(-330, -70, 110)}{stone(300, 0, 80)}</g>}
    </g>
  );
};
/** an old graveyard: rows of low mounds with stones, some leaning */
export const Graveyard: React.FC<{ y: number; x0?: number; x1?: number; dark?: number; seed?: number; s?: number }> = ({ y, x0 = -2600, x1 = 2600, dark = 0, seed = 3, s = 0.55 }) => (
  <g>{Array.from({ length: Math.floor((x1 - x0) / 360) }, (_, i) => <Grave key={i} x={x0 + i * 360 + rnd(seed + i) * 80} y={y + (i % 2) * 30} s={s * (0.85 + rnd(i * 3 + seed) * 0.3)} dark={dark} state={rnd(seed + i * 5) > 0.85 ? 'none' : 'set'} />)}</g>
);
/** the covered bier carried on shoulders: a frame with a green cloth and two long poles (carriers are drawn by the shot) */
export const Bier: React.FC<{ x: number; y: number; s?: number; dark?: number }> = ({ x, y, s = 1, dark = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-420} y={-10} width={840} height={20} rx={8} fill={night('#6A4A30', dark)} stroke={LN} strokeWidth={4} />
    <path d="M-300,-10 L-300,-90 Q0,-150 300,-90 L300,-10 Z" fill={night('#2E6A4A', dark)} stroke={LN} strokeWidth={4} />
    <path d="M120,-110 Q240,-100 300,-90 L300,-10 L160,-10 Z" fill={night('#1E4A34', dark)} />
    {[-200, 0, 200].map((bx) => <path key={bx} d={`M${bx},-130 L${bx},-12`} stroke={night('#C9A55A', dark)} strokeWidth={6} opacity={0.7} />)}
  </g>
);
/** the faceless shadow: a tall cloaked dark figure, no face, a lamp held out (its flame flickers); walk 0..1 sways it */
export const Shade: React.FC<{ x: number; y: number; s?: number; f: number; o?: number; lamp?: boolean; dir?: 1 | -1; walk?: number }> = ({ x, y, s = 1, f, o = 1, lamp = true, dir = 1, walk = 0 }) => {
  const sw = Math.sin(f / 8) * 14 * walk;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`} opacity={o}>
      <path d={`M-120,0 C-140,-300 -110,-560 -60,-660 C-40,-720 40,-720 60,-660 C110,-560 140,-300 ${120 + sw},0 Z`} fill="#0C0812" stroke="#05030A" strokeWidth={4} />
      <ellipse cx={0} cy={-700} rx={62} ry={74} fill="#0C0812" />
      <path d={`M60,-480 Q150,-440 ${190 + sw},-380`} stroke="#0C0812" strokeWidth={34} strokeLinecap="round" fill="none" />
      {lamp && <g transform={`translate(${200 + sw},-360)`}>
        <path d="M-6,0 L-6,30" stroke="#1A1418" strokeWidth={6} />
        <path d="M-40,30 Q-46,70 0,74 Q46,70 40,30 Z" fill="#5A3A22" stroke="#05030A" strokeWidth={3} />
        <path d={`M30,36 C40,${8 - noise(f / 3, 4) * 16} 24,0 32,-16 C42,2 48,20 34,36 Z`} fill="#FFD15A" />
        <Glow x={30} y={10} r={260} color="#FFB04A" o={0.5} />
      </g>}
    </g>
  );
};
/** a small light moving between the graves: a flame point with a soft glow; it drifts and bobs */
export const Wisp: React.FC<{ x: number; y: number; f: number; o?: number; s?: number }> = ({ x, y, f, o = 1, s = 1 }) => (
  <g opacity={o} transform={`translate(${x + Math.sin(f / 40) * 120},${y + Math.sin(f / 13) * 14}) scale(${s})`}>
    <Glow x={0} y={0} r={260} color="#FFB04A" o={0.35 + Math.sin(f / 6) * 0.08} />
    <circle cx={0} cy={0} r={16} fill="#FFE6A0" /><circle cx={0} cy={0} r={8} fill="#FFFFFF" />
  </g>
);

// ---------- the flock ----------
/** one sheep (round wool, dark legs and face) */
export const Sheep: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; seed?: number; dark?: number; graze?: number }> = ({ x, y, s = 1, f, dir = 1, seed = 1, dark = 0, graze = 0 }) => {
  const wool = night('#F2EAD8', dark), face = night('#3A2A2A', dark * 0.5), b = Math.abs(Math.sin(f / 9 + seed)) * 3;
  const hd = graze ? 30 + Math.sin(f / 20 + seed) * 20 : Math.sin(f / 30 + seed) * 6;
  return (
    <g transform={`translate(${x},${y - b}) scale(${s * dir},${s})`}>
      {[-50, -24, 34, 58].map((lx, i) => <rect key={lx} x={lx - 7} y={-60} width={14} height={60} fill={face} />)}
      {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-60 + i * 20} cy={-100 + Math.sin(i * 1.7 + seed) * 14} r={36} fill={wool} stroke={LN} strokeWidth={4} />)}
      <path d="M-74,-100 C-74,-140 74,-140 84,-100 C84,-66 -74,-66 -74,-100 Z" fill={wool} />
      <g transform={`translate(92,${-114 + hd})`}><ellipse cx={14} cy={8} rx={30} ry={24} fill={face} stroke={LN} strokeWidth={4} /><ellipse cx={-6} cy={-8} rx={16} ry={8} fill={face} /><circle cx={26} cy={2} r={4} fill="#fff" /></g>
    </g>
  );
};
export const Flock: React.FC<{ x: number; y: number; n?: number; s?: number; f: number; dark?: number; spread?: number; dir?: 1 | -1 }> = ({ x, y, n = 6, s = 0.7, f, dark = 0, spread = 220, dir = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => <Sheep key={i} x={x + i * spread + (rnd(i * 3) - 0.5) * 80} y={y + (i % 2) * 40} s={s * (0.9 + rnd(i) * 0.2)} f={f} dir={rnd(i * 7) > 0.4 ? dir : (-dir as 1 | -1)} seed={i} dark={dark} graze={i % 3 === 0 ? 1 : 0} />)}</g>
);

// ---------- inside ----------
/** the mud room inside a Nizwa house: plastered walls, a niche, a small window onto the palms, a palm-wood ceiling; k: day | night | dawn */
export const Room: React.FC<{ f: number; k?: string; winx?: number; lamp?: number; lampx?: number }> = ({ f, k = 'night', winx = 600, lamp = 1, lampx = -500 }) => {
  const d = k === 'night' ? 0.55 : k === 'dawn' ? 0.35 : 0;
  const wall = night('#D8B48A', d), wallD = dk(wall, 0.2), floor = night('#9A6E48', d);
  const out = k === 'night' ? '#141C44' : k === 'dawn' ? '#5A6AA8' : '#9AD0E8';
  return (
    <g>
      <rect x={-3000} y={-2200} width={6000} height={2260} fill={wall} />
      <rect x={-3000} y={-1300} width={6000} height={60} fill={wallD} />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-3000 + i * 380} y={-1330} width={30} height={40} fill={night('#6A4A30', d)} />)}
      <rect x={-3000} y={60} width={6000} height={1400} fill={floor} />
      <path d="M-3000,60 L3000,60" stroke={dk(floor, 0.3)} strokeWidth={8} />
      {/* niche */}
      <path d={`M-1250,-500 L-1250,-760 Q-1150,-860 -1050,-760 L-1050,-500 Z`} fill={wallD} stroke={LN} strokeWidth={4} />
      <g transform="translate(-1150,-500)"><path d="M-40,0 Q-46,-40 0,-50 Q46,-40 40,0 Z" fill="#B8682E" stroke={LN} strokeWidth={3} /></g>
      {/* window */}
      <g transform={`translate(${winx},-700)`}>
        <rect x={-180} y={-200} width={360} height={360} fill={out} stroke={LN} strokeWidth={8} />
        {k !== 'night' && <g><path d="M-180,100 L180,100 L180,160 L-180,160 Z" fill={k === 'dawn' ? '#2E4A6A' : '#5AB0C8'} /><Palm x={-60} y={150} s={0.5} wind={0.08} seed={3} /><Palm x={110} y={160} s={0.4} wind={0.08} seed={5} /></g>}
        {k === 'night' && <g><circle cx={90} cy={-110} r={34} fill="#F4EEDC" opacity={0.9} /><path d="M-180,110 L180,110" stroke="#2E4A6A" strokeWidth={30} /></g>}
        <path d="M0,-200 L0,160 M-180,-20 L180,-20" stroke="#6A3A22" strokeWidth={14} />
        <rect x={-196} y={160} width={392} height={26} fill={wallD} stroke={LN} strokeWidth={4} />
      </g>
      {/* mat */}
      <path d="M-900,90 L900,90 L1000,200 L-1000,200 Z" fill={night('#C9A55A', d)} stroke={LN} strokeWidth={4} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-880 + i * 220},100 L${-980 + i * 245},196`} stroke={night('#A8843A', d)} strokeWidth={6} />)}
      {/* oil lamp on the floor */}
      {lamp > 0 && <g transform={`translate(${lampx},80)`}>
        <path d="M-50,0 Q-58,-40 0,-46 Q58,-40 50,0 Z" fill="#B8682E" stroke={LN} strokeWidth={3} />
        <path d={`M40,-40 C52,${-80 * lamp - noise(f / 4, 2) * 16} 30,${-90 * lamp} 42,${-110 * lamp} C54,${-86 * lamp} 60,-60 44,-40 Z`} fill="#FFD15A" />
      </g>}
    </g>
  );
};
/** the hand, close: the left palm opens (t 0..1); scar shows the small crescent */
export const Hand: React.FC<{ x: number; y: number; s?: number; t: number; scar?: number; skin?: string; cut?: number }> = ({ x, y, s = 1, t, scar = 1, skin = '#B87D55', cut = 0 }) => {
  const sd = dk(skin, 0.25), op = clamp(t);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-170,500 L-150,120 L150,120 L170,500 Z" fill="#5A4A3A" stroke={LN} strokeWidth={6} />
      <path d="M-160,140 C-200,40 -190,-120 -150,-200 L150,-200 C190,-120 200,40 160,140 Z" fill={skin} stroke={LN} strokeWidth={6} />
      {/* fingers: curled (closed) to straight (open) */}
      {[-110, -38, 34, 106].map((fx, i) => { const len = 120 + (i === 1 || i === 2 ? 40 : 0); const curl = (1 - op) * len * 0.9; return <rect key={i} x={fx - 32} y={-200 - len + curl} width={64} height={len - curl + 20} rx={30} fill={skin} stroke={LN} strokeWidth={5} />; })}
      <path d={`M-160,${60 - op * 40} C-260,${-10 - op * 60} -280,${-90 - op * 60} -${230 + op * 30},${-150 - op * 40}`} stroke={skin} strokeWidth={70} strokeLinecap="round" fill="none" />
      <path d="M-110,-40 Q0,-10 110,-60 M-90,40 Q20,70 120,20" stroke={sd} strokeWidth={6} fill="none" opacity={0.6} />
      {scar > 0 && <path d="M-20,-110 A70,70 0 0 0 70,-20 A56,56 0 0 1 -20,-110 Z" fill="#E8B0A0" stroke="#8A4A3A" strokeWidth={5} opacity={op * scar} />}
      {cut > 0 && <path d="M-40,-100 Q20,-40 80,-30" stroke="#B8303A" strokeWidth={14} strokeLinecap="round" fill="none" opacity={cut} />}
    </g>
  );
};
/** the old book (Tuhfat al-A'yan as a manuscript): open pages with ruled lines; open 0..1 */
export const OldBook: React.FC<{ x: number; y: number; s?: number; open?: number; mark?: number; title?: number }> = ({ x, y, s = 1, open = 1, mark = 0, title = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-800,40 Q-400,-10 0,40 Q400,-10 800,40 L800,120 L-800,120 Z" fill="#5A2A1A" stroke={LN} strokeWidth={6} />
    <path d={`M-760,${-560 + (1 - open) * 300} Q-380,${-620 + (1 - open) * 300} 0,-560 L0,60 Q-380,0 -760,60 Z`} fill="#EDE0BE" stroke={LN} strokeWidth={6} />
    <path d="M760,-560 Q380,-620 0,-560 L0,60 Q380,0 760,60 Z" fill="#E4D4AE" stroke={LN} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-680,${-470 + i * 56} L-80,${-470 + i * 56} M80,${-470 + i * 56} L680,${-470 + i * 56}`} stroke="#5A3A2A" strokeWidth={8} strokeDasharray={`${40 + (i % 3) * 22} 16`} opacity={0.7 * open} />)}
    {mark > 0 && <rect x={70} y={-310} width={620} height={130} rx={20} fill="#FFD15A" opacity={0.35 * mark} />}
    {title > 0 && <path d="M-560,-520 q120,-40 240,0 q80,-30 160,0" stroke="#8A2A1A" strokeWidth={12} fill="none" opacity={title} />}
  </g>
);
