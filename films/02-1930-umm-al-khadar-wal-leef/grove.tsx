// Umm al-Khadar wal-Leef (Bahrain palm gardens, 1948): this story's cast, sets and shot templates, in the kit's manner
// (dark outline, flat fill, one darker side, one light edge). Shared helpers come from shots.tsx (Al-Qutrub kit).
// New: the palm grove with rows of palms and the spring channel, the palm-frond hut (arish), the old dry well (open / covered),
// the tall woman of the palms (only a dark outline with green frond hair and a fibre body, never a face), the white goat Zafrana,
// a water jar, the braid of fibre and green leaf, a small wooden box, a pearling dhow with divers, the modern yard with one palm.
import React from 'react';
import { E, clamp, lerp, mix, rnd } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, Wash } from '../engine/stage';
import { Motes, Palm, Sea, Sky } from '../engine/nature';
import { Ground } from '../engine/sets';
import { Look } from '../engine/Puppet';
import { ARAB } from '../engine/text';
import { Dhow, LN } from './gulfkit';
import { Falaj, Lantern, MudHouse, Paper, UM, woman } from './qkit';
import { O, People, fromCue, grade, move, skyK, tw, val, words } from './shots';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);

// ---------- cast (added to the kit's table so People and Prop faces find them) ----------
const ADD: Record<string, Look> = {
  yousef: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, eye: '#3A2414', seed: 71 },
  latifa: { skin: '#C98A62', hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: '#E04A6A', bottom: '#F2B33A', hat: 'none', child: true, eye: '#3A2414', seed: 72 },
  sharifa: { skin: '#A8704C', hair: 'long', hairColor: '#E8E3DA', outfit: 'dress', top: '#2A2440', bottom: '#1A1630', hat: 'scarf', hatColor: '#1A1420', eye: '#2A1410', seed: 73 },
  mother: { skin: '#B87D55', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#2E6B55', bottom: '#1E4A3E', hat: 'scarf', hatColor: '#121018', eye: '#3A2414', seed: 74 },
  oldyousef: { skin: '#B87D55', hair: 'short', hairColor: '#EDE8E0', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F4F0', beard: true, mustache: true, glasses: true, eye: '#3A2414', seed: 75 },
  grand: { skin: '#C98A62', hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: '#3A8AD0', bottom: '#F2DD6A', hat: 'none', child: true, seed: 76 },
  b1: { skin: '#A8704C', hair: 'short', hairColor: '#E8E3DA', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F4F0', beard: true, mustache: true, eye: '#2A1410', seed: 77 },
  b2: { skin: '#8E5B40', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#E2D6BC', trim: '#C9B894', bottom: '#E2D6BC', hat: 'ghutra', hatColor: '#E8DCC0', beard: true, mustache: true, eye: '#2A1410', seed: 78 },
  b3: { skin: '#B87D55', hair: 'short', hairColor: '#B8B4AC', outfit: 'coat', top: '#EDE4D0', trim: '#E6DCC6', bottom: '#EDE4D0', hat: 'ghutra', hatColor: '#F4F4F0', mustache: true, goatee: true, eye: '#2A1410', seed: 79 },
  diver: { skin: '#8E5B40', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E8DCC0', trim: '#C9B894', bottom: '#2A2440', hat: 'none', mustache: true, seed: 80 },
  neigh: woman(3),
};
Object.assign(UM, ADD);

// ---------- the tall woman of the palms ----------
/** only a dark outline: a tall tapering body of brown fibre, long green frond hair that moves by itself, thin dry arms.
 *  o opacity, arm 0..1 raises the right arm to point (dir sets the side), open 0..1 opens both arms wide, dark 0..1 toward silhouette, still: no sway */
export const Khadar: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; arm?: number; open?: number; dark?: number; dir?: number; walk?: boolean }> = ({ x, y, s = 1, o = 1, f, arm = 0, open = 0, dark = 0.6, dir = 1, walk = false }) => {
  if (o < 0.01) return null;
  const body = mix('#6A4A2E', '#120E1C', dark), fib = mix('#9A7448', '#2A2236', dark), hair = mix('#2FA06A', '#14382E', dark * 0.7), hair2 = mix('#1F7A5C', '#0E2A22', dark * 0.7);
  const bob = walk ? Math.sin(f / 7) * 10 : 0;
  const ra = lerp(0, -105, E.inOut(arm)) - open * 55, la = open * 55;
  const strand = (i: number, back: boolean) => { const a = (i - 4.5) / 4.5; const sw = Math.sin(f / 16 + i * 0.9) * 22 + Math.sin(f / 7 + i) * 7; const wd = back ? 175 : 95; return `M${a * 50},-950 C${a * wd * 0.9 + sw * 0.4},-900 ${a * wd * 1.15 + sw},-780 ${a * wd * 1.05 + sw * 1.4},${back ? -560 : -700}`; };
  const hairG = (back: boolean) => Array.from({ length: back ? 10 : 4 }, (_, j) => { const i = back ? j : [0, 1, 8, 9][j]; return <g key={(back ? 'b' : 'f') + j}><path d={strand(i, back)} stroke={i % 2 ? hair : hair2} strokeWidth={back ? 30 : 20} fill="none" strokeLinecap="round" />
    {[0.4, 0.6, 0.8].map((t, q) => { const a = (i - 4.5) / 4.5; const sw = Math.sin(f / 16 + i * 0.9) * 22; const wd = back ? 175 : 95; const px = lerp(a * 50, a * wd * 1.05 + sw * 1.4, t), py = lerp(-950, back ? -560 : -700, t); return <path key={q} d={`M${px},${py} l${a < 0 ? -40 : 40},26`} stroke={i % 2 ? hair : hair2} strokeWidth={9} strokeLinecap="round" />; })}</g>; });
  const rim = mix('#8A9AD0', '#C8A878', 1 - dark);
  const armP = (sx: number) => { const d = `M${sx * 100},-760 Q${sx * 250},-600 ${sx * 280},-350`; return <g><path d={d} stroke={LN} strokeWidth={38} fill="none" strokeLinecap="round" /><path d={d} stroke={body} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={d} stroke={rim} strokeWidth={5} fill="none" opacity={0.6} transform={`translate(${sx * -8},-6)`} /><path d={`M${sx * 280},-350 l${sx * 10},70 M${sx * 280},-350 l${sx * 38},54 M${sx * 280},-350 l${sx * -18},62`} stroke={body} strokeWidth={11} strokeLinecap="round" /></g>; };
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s * dir},${s})`} opacity={o}>
      <ellipse cx={0} cy={6} rx={190} ry={28} fill="#000" opacity={0.25} />
      {hairG(true)}
      {/* fibre body: shoulders, then a long tapering gown wrapped like a palm trunk */}
      <path d="M-105,-770 Q-60,-800 0,-800 Q60,-800 105,-770 Q120,-400 180,0 L-180,0 Q-120,-400 -105,-770 Z" fill={body} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 13 }, (_, i) => { const yy = -730 + i * 56; const w = lerp(100, 175, (yy + 770) / 770); return <path key={i} d={`M${-w},${yy} L${w * 0.2},${yy + 32} M${w},${yy + 10} L${-w * 0.2},${yy + 42}`} stroke={fib} strokeWidth={8} opacity={0.8} />; })}
      <path d="M-105,-770 Q-120,-400 -180,0 M105,-770 Q120,-400 180,0" stroke={rim} strokeWidth={6} fill="none" opacity={0.55} />
      <g transform={`rotate(${la} -95 -760)`}>{armP(-1)}</g>
      <g transform={`rotate(${ra} 95 -760)`}>{armP(1)}</g>
      {/* head: a dark oval, no face */}
      <ellipse cx={0} cy={-880} rx={74} ry={90} fill={mix(body, '#05040A', 0.4)} stroke={LN} strokeWidth={6} />
      <path d="M-80,-930 Q0,-1010 80,-930" stroke={hair2} strokeWidth={30} fill="none" strokeLinecap="round" />
      {hairG(false)}
    </g>
  );
};

// ---------- the white goat ----------
export const Goat: React.FC<{ x: number; y: number; s?: number; f: number; run?: boolean; dir?: number; rope?: number; braid?: number; sit?: boolean }> = ({ x, y, s = 1, f, run = false, dir = 1, rope = 0, braid = 0, sit = false }) => {
  const st = run ? Math.sin(f / 2.6) : Math.sin(f / 18) * 0.15;
  const hb = run ? Math.sin(f / 2.6) * 8 : Math.sin(f / 20) * 6;
  const leg = (lx: number, ph: number) => sit ? <path d={`M${lx},-90 L${lx + 30},-40`} stroke="#3A2A2A" strokeWidth={16} strokeLinecap="round" /> : <path d={`M${lx},-90 L${lx + st * ph * 30},0`} stroke="#E8E0D0" strokeWidth={18} strokeLinecap="round" />;
  return (
    <g transform={`translate(${x},${y + (run ? -Math.abs(st) * 14 : 0)}) scale(${s * dir},${s})`}>
      <ellipse cx={0} cy={4} rx={110} ry={14} fill="#000" opacity={0.2} />
      {leg(-70, 1)}{leg(-40, -1)}{leg(50, -1)}{leg(80, 1)}
      <ellipse cx={0} cy={sit ? -70 : -120} rx={120} ry={60} fill="#F4F0E6" stroke={LN} strokeWidth={6} />
      <path d={`M-110,${sit ? -80 : -130} q-40,-20 -30,-50`} stroke="#F4F0E6" strokeWidth={14} strokeLinecap="round" fill="none" />
      <g transform={`translate(110,${(sit ? -110 : -160) + hb})`}>
        <path d="M-20,20 L20,-60 Q60,-70 80,-30 L70,10 Q30,30 -20,20 Z" fill="#F4F0E6" stroke={LN} strokeWidth={6} />
        <path d="M30,-62 Q20,-110 -10,-120 M50,-62 Q50,-110 30,-126" stroke="#B8A88A" strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M20,-40 Q-10,-30 -10,-10" stroke="#E8E0D0" strokeWidth={14} strokeLinecap="round" fill="none" />
        <circle cx={52} cy={-36} r={7} fill={LN} /><path d="M70,10 l6,26" stroke="#E8E0D0" strokeWidth={8} strokeLinecap="round" />
        {rope > 0.01 && <path d={`M-10,10 Q${-80 - st * 30},60 ${-140},${100}`} stroke="#9A7448" strokeWidth={8} fill="none" opacity={rope} />}
        {braid > 0.01 && <g opacity={braid}><path d="M-14,0 Q20,24 60,10" stroke="#7A5634" strokeWidth={14} fill="none" /><path d="M-14,0 Q20,24 60,10" stroke="#5AB06A" strokeWidth={6} strokeDasharray="12 12" fill="none" /></g>}
      </g>
    </g>
  );
};

// ---------- small sets ----------
/** palm-frond hut (arish) with a mud base; lit 0..1 door glow */
export const Arish: React.FC<{ x: number; y: number; s?: number; lit?: number; dark?: number }> = ({ x, y, s = 1, lit = 0, dark = 0 }) => {
  const c = mix('#B89A62', '#3A3450', dark * 0.7), c2 = mix('#8A6A3E', '#2A2440', dark * 0.7);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-420} y={-160} width={840} height={160} fill={mix('#A87A58', '#3A3450', dark * 0.7)} stroke={LN} strokeWidth={6} />
      <path d="M-460,-160 L-460,-520 L0,-700 L460,-520 L460,-160 Z" fill={c} stroke={LN} strokeWidth={7} />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-440 + i * 40},-160 L${-440 + i * 40},${-520 - (i < 11 ? i : 21 - i) * 16}`} stroke={c2} strokeWidth={6} />)}
      <path d="M-460,-520 L0,-700 L460,-520" stroke={dk(c, 0.4)} strokeWidth={14} fill="none" />
      <path d="M-90,0 L-90,-330 Q0,-380 90,-330 L90,0 Z" fill={lit > 0.02 ? mix('#3A2410', '#FFB04A', lit * 0.8) : '#2A1A10'} stroke={LN} strokeWidth={6} />
    </g>
  );
};
/** the old dry well: a ring of stones; open 0..1 shows the black mouth with rotten trunks fallen in; covered 0..1 stones + low mud wall */
export const Well: React.FC<{ x: number; y: number; s?: number; dark?: number; open?: number; covered?: number; f?: number }> = ({ x, y, s = 1, dark = 0, open = 1, covered = 0, f = 0 }) => {
  const st = mix('#9A8A70', '#3A3450', dark * 0.7), tr = mix('#7A5634', '#2A2236', dark * 0.6);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={300} ry={90} fill="#05040A" />
      {/* trunks: whole when open=0, rotten and fallen as open -> 1 */}
      {[-140, 0, 140].map((dx, i) => { const fall = clamp(open * 1.6 - i * 0.3); return <g key={i} transform={`translate(${dx},${-10 + fall * 30}) rotate(${(i - 1) * 6 + fall * (i === 1 ? 30 : -18)})`} opacity={1 - fall * 0.7}><rect x={-60} y={-40} width={120} height={80} rx={18} fill={tr} stroke={LN} strokeWidth={5} transform="scale(1,1)" />{[0, 1, 2].map((q) => <path key={q} d={`M-50,${-24 + q * 20} l100,0`} stroke={dk(tr, 0.3)} strokeWidth={5} />)}</g>; })}
      {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return <rect key={i} x={Math.cos(a) * 320 - 55} y={Math.sin(a) * 100 - 40} width={110} height={70} rx={20} fill={i % 2 ? st : dk(st, 0.12)} stroke={LN} strokeWidth={5} />; })}
      {covered > 0.01 && <g opacity={covered}><ellipse cx={0} cy={0} rx={300} ry={90} fill={st} stroke={LN} strokeWidth={6} />{Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={-220 + i * 55} cy={-10 + (i % 3) * 16} rx={46} ry={26} fill={dk(st, (i % 3) * 0.1)} stroke={LN} strokeWidth={4} />)}
        <path d={`M-420,0 L-420,${-200 * covered} L420,${-200 * covered} L420,0`} fill={mix('#A87A58', '#3A3450', dark * 0.7)} stroke={LN} strokeWidth={6} opacity={clamp(covered * 2 - 1)} /></g>}
    </g>
  );
};
/** clay water jar; fill 0..1 water level glint */
export const WJar: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    <path d="M-70,-260 L70,-260 L60,-220 Q170,-160 150,-60 Q120,10 0,14 Q-120,10 -150,-60 Q-170,-160 -60,-220 Z" fill="#B5643A" stroke={LN} strokeWidth={7} />
    <path d="M-120,-140 Q-130,-60 -90,-20" stroke="#D88A5A" strokeWidth={14} fill="none" opacity={0.6} />
    <path d="M-150,-120 Q0,-90 150,-120" stroke="#8A3E22" strokeWidth={8} fill="none" />
  </g>
);
/** the braid of brown fibre and green leaf; old 1 shows the snapped old rope beside it */
export const Braid: React.FC<{ x: number; y: number; s?: number; green?: number; t?: number; old?: number }> = ({ x, y, s = 1, green = 1, t = 1, old = 0 }) => {
  const n = Math.max(0, Math.floor(14 * t));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${-420 + i * 60},${Math.sin(i * 0.6) * 20})`}>
        <ellipse cx={0} cy={-14} rx={40} ry={20} fill="#7A5634" stroke={LN} strokeWidth={4} transform="rotate(-30)" />
        <ellipse cx={8} cy={14} rx={40} ry={18} fill={mix('#8A7A4A', '#3FB06A', green)} stroke={LN} strokeWidth={4} transform="rotate(30)" />
      </g>)}
      {old > 0.01 && <g opacity={old} transform="translate(0,260)"><path d="M-460,0 Q-200,-30 -40,10" stroke="#9A8A70" strokeWidth={22} fill="none" /><path d="M40,-10 Q200,20 460,-10" stroke="#9A8A70" strokeWidth={22} fill="none" /><path d="M-40,10 l-20,-30 M-40,10 l-30,10 M40,-10 l20,-30 M40,-10 l30,14" stroke="#9A8A70" strokeWidth={8} /></g>}
    </g>
  );
};
/** a small wooden box; lid 0..1 opens */
export const Box: React.FC<{ x: number; y: number; s?: number; lid?: number; inner?: React.ReactNode }> = ({ x, y, s = 1, lid = 0, inner }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-300} y={-200} width={600} height={200} rx={14} fill="#7A4A2A" stroke={LN} strokeWidth={8} />
    <rect x={-280} y={-190} width={560} height={30} fill="#3A2010" opacity={lid} />
    {lid > 0.05 && <g>{inner}</g>}
    <g transform={`translate(0,-200) rotate(${-lid * 100} -300 0)`}><rect x={-310} y={-60} width={620} height={60} rx={14} fill="#8A5A34" stroke={LN} strokeWidth={8} /><rect x={-30} y={-20} width={60} height={30} fill="#C8963A" stroke={LN} strokeWidth={4} /></g>
    <path d="M-300,-100 L300,-100" stroke="#5A3418" strokeWidth={6} />
  </g>
);

// ---------- the palm grove ----------
const ROWS: [number, number, number][] = [[-2500, 0, 2.3], [-1500, 0, 2.5], [-600, 0, 2.2], [900, 0, 2.4], [1900, 0, 2.3], [2700, 0, 2.1]];
const BACK: [number, number][] = Array.from({ length: 16 }, (_, i) => [-3400 + i * 440 + rnd(i) * 120, 0.9 + rnd(i * 3) * 0.5]);
/** o: k (day|noon|dusk|night|dawn), wind (0..1), palms false (no near palms), channel (y | false), well {x, open, covered}, hut {x, lit}, houses (village huts behind),
 *  khadar {x | [from,to,cue,frames], o val, arm val, open val, dir, s, walk}, goat {x | [..], run, dir, rope, braid, sit, s}, lanterns [{x, y, b}], jar (x),
 *  rowtag (row number tags), shadows (moving palm shadows), modern (houses + street + one palm), cars, who, cx, cy, cw, v */
export const Grove = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'day';
  const night = k === 'night';
  const dkk = night ? 1 : k === 'dusk' ? 0.45 : k === 'dawn' ? 0.3 : 0;
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2600;
  const wind = o.wind ?? (night ? 0.35 : 0.15);
  const pdark = night ? '#14122A' : undefined;
  const kh = o.khadar;
  const lans: any[] = o.lanterns ?? [];
  const lsum = lans.reduce((a, l) => a + val(o, l.b, f, at, 1), 0);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -300, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.75 : 0.45}>
      <Sky k={skyK(k === 'noon' ? 'day' : k)} horizon={-180} stars={night} moon={night ? (o.moon ?? [1100, -900]) : null} sun={k === 'noon' ? [0, -1000, 120] : k === 'day' ? [-1100, -900, 80] : k === 'dusk' ? [1500, -260, 130] : null} />
      {o.modern && <L p={0.45}>{Array.from({ length: 14 }, (_, i) => <g key={i}><rect x={-3000 + i * 440} y={-180 - (i % 3) * 120} width={380} height={180 + (i % 3) * 120} fill={night ? '#2A2A48' : '#E8DCC4'} stroke={LN} strokeWidth={5} />{[0, 1, 2].map((q) => <rect key={q} x={-2950 + i * 440 + q * 110} y={-140 - (i % 3) * 80} width={60} height={60} fill={night ? '#FFD27A' : '#8AB0C8'} opacity={night ? 0.6 + 0.3 * Math.sin(f / 20 + i + q) : 1} />)}</g>)}</L>}
      {!o.modern && <L p={0.45}>{BACK.map(([x, sc], i) => <Palm key={i} x={x} y={-150} s={sc} wind={wind} seed={i + 2} dark={night ? '#1C1A38' : k === 'dusk' ? '#4A3A50' : '#2E6A4E'} />)}</L>}
      {o.houses && <L p={0.6}>{[-1800, -900, 1300, 2200].map((x, i) => <Arish key={i} x={x} y={-40} s={0.5} dark={dkk} lit={night ? 0.7 : 0} />)}</L>}
      <L p={0.7}>{!o.modern && o.palms !== false && [-2900, -2000, -1100, -200, 700, 1600, 2500, 3300].map((x, i) => <Palm key={i} x={x} y={-60} s={1.6} wind={wind} seed={i + 30} dark={night ? '#1A1834' : k === 'dusk' ? '#3A2E44' : undefined} />)}</L>
      <L>
        <Ground y={60} color={o.modern ? (night ? '#3A3850' : '#B8A890') : mix('#C9A270', '#3A3656', dkk * 0.75)} lip={night ? '#6A6488' : '#E8C898'} />
        {o.modern && <g><rect x={-3000} y={200} width={6000} height={260} fill="#2E2E3A" /><path d="M-3000,330 L3000,330" stroke="#E8D070" strokeWidth={10} strokeDasharray="80 60" />
          {(o.cars ?? true) && [0, 1].map((i) => { const cx = ((f * 18 * (i ? -1 : 1) + i * 2400) % 6000 + 6000) % 6000 - 3000; return <g key={i} transform={`translate(${cx},${i ? 260 : 400})`}><rect x={-160} y={-70} width={320} height={80} rx={24} fill={i ? '#B5473C' : '#2E6B8A'} stroke={LN} strokeWidth={5} /><rect x={-90} y={-120} width={170} height={60} rx={16} fill={i ? '#B5473C' : '#2E6B8A'} stroke={LN} strokeWidth={5} /><circle cx={-90} cy={12} r={30} fill="#141018" /><circle cx={90} cy={12} r={30} fill="#141018" />{night && <Glow x={i ? -180 : 180} y={-30} r={260} color="#FFF2B0" o={0.5} />}</g>; })}
          <rect x={-3000} y={150} width={6000} height={50} fill="#A89A80" /></g>}
        {o.channel !== false && !o.modern && <Falaj x0={-3200} x1={3200} y={o.channel ?? 170} f={f} dark={dkk} />}
        {o.hut && <Arish x={o.hut.x ?? -1400} y={60} s={o.hut.s ?? 1} dark={dkk} lit={o.hut.lit ?? (night || k === 'dusk' ? 0.8 : 0)} />}
        {o.well && <Well x={o.well.x ?? 600} y={o.well.y ?? 240} s={o.well.s ?? 1} dark={dkk} open={val(o, o.well.open, f, at, 1)} covered={val(o, o.well.covered, f, at, 0)} f={f} />}
        {o.jar !== undefined && <WJar x={o.jar} y={240} s={0.6} />}
        {o.shadows && <g opacity={0.35}>{[-1200, 0, 1200].map((x, i) => <g key={i} transform={`translate(${x},380) skewX(${-50 + Math.sin(f / 20 + i) * 10}) scale(1,0.35)`}><Palm x={0} y={0} s={1.6} wind={wind} seed={i + 50} dark="#05040A" /></g>)}</g>}
        {kh && <Khadar x={val(o, kh.x, f, at, 900)} y={kh.y ?? 120} s={kh.s ?? 1} o={val(o, kh.o, f, at, 1)} f={f} arm={val(o, kh.arm, f, at, 0)} open={val(o, kh.open, f, at, 0)} dir={kh.dir ?? 1} dark={night ? 0.85 : 0.5} walk={kh.walk} />}
        {o.goat && <Goat x={val(o, o.goat.x, f, at, 300)} y={o.goat.y ?? 250} s={o.goat.s ?? 0.7} f={f} run={o.goat.run} dir={o.goat.dir ?? 1} rope={o.goat.rope ?? 0} braid={val(o, o.goat.braid, f, at, 0)} sit={o.goat.sit} />}
        <People who={o.who ?? []} f={f} tE={tE} />
        {lans.map((l, i) => <g key={i}><Lantern x={l.x} y={l.y ?? -150} s={l.s ?? 0.55} b={val(o, l.b, f, at, 1)} f={f + i * 13} swing={l.swing ?? 6} /></g>)}
        {o.modern && <Palm x={o.palmx ?? 600} y={140} s={1.9} wind={wind} seed={61} dark={pdark} />}
        {o.near && !o.modern && [o.near].flat().map((x: number, i: number) => <Palm key={i} x={x} y={420} s={3.2} wind={wind} seed={i + 90} dark={night ? '#0C0A1C' : undefined} />)}
        {o.rowtag !== undefined && [o.rowtag].flat().map((r: number, i: number) => <g key={i} transform={`translate(${-900 + i * 900},${-540})`} opacity={clamp((f - i * 12) / 10)}><circle r={70} fill="#FFF4DC" stroke={LN} strokeWidth={6} /><text y={26} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={80} fill="#2a1420">{r}</text></g>)}
        {o.voice && <g>{[0, 1, 2, 3].map((q) => { const r = ((f * 4 + q * 60) % 240); return <circle key={q} cx={o.voice.x ?? 700} cy={o.voice.y ?? -900} r={60 + r * 2} stroke="#DCE6FF" strokeWidth={8} fill="none" opacity={(1 - r / 240) * 0.6 * fromCue(o, o.voice.w, f, at, 20)} />; })}</g>}
        {o.cry && <g>{[0, 1, 2].map((q) => { const r = ((f * 5 + q * 50) % 150); return <path key={q} d={`M${(o.cry.x ?? -1500) + r},${-200 - q * 30} q30,-30 0,-60`} stroke="#FFE3A6" strokeWidth={8} fill="none" opacity={(1 - r / 150) * 0.8} />; })}</g>}
        {o.wind2 && <g opacity={0.4}>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${((i * 397 + f * 30) % 6000) - 3000},${-700 + (i % 7) * 110} q80,-20 160,0`} stroke={night ? '#8A84A8' : '#F4E8C8'} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>}
      </L>
      {lsum > 0.02 && lans.map((l, i) => <Glow key={'g' + i} x={l.x} y={(l.y ?? -150) - 40} r={700} color="#FFB04A" o={0.42 * val(o, l.b, f, at, 1) * (0.92 + Math.sin(f / 4 + i) * 0.06)} />)}
      {night && <Wash color="#0A0820" o={Math.max(0.12, 0.34 - lsum * 0.1)} />}
      {k === 'noon' && <Wash color="#FFF2C0" o={0.12} mode="screen" />}
      {grade(night ? 'none' : k === 'noon' ? 'day' : k)}
      {words(o, at)}
    </Scene>
  );
};

// ---------- the pearling dhow at sea ----------
export const Pearl = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -350, w: o.cw ?? 2600, h: (o.cw ?? 2600) * 0.5625 }, o.v ?? 0)} vignette={0.4}>
      <Sky k="morning" horizon={-150} sun={[-1100, -800, 90]} />
      <L p={0.5}><Sea k="morning" y={-150} rows={4} amp={6} speed={0.5} w={5200} />{[-1700, 1900].map((x, i) => <Dhow key={i} x={x} y={-110} s={0.35} f={f} seed={i + 3} dir={i ? -1 : 1} crew={1} />)}</L>
      <L><Sea k="morning" y={60} rows={5} amp={10} speed={0.7} w={5200} /><Dhow x={0} y={120} s={1} f={f} seed={8} crew={3} />
        {[-700, 650].map((x, i) => { const d = (Math.sin(f / 30 + i * 2) + 1) / 2; return <g key={i}><path d={`M${x},40 L${x},${200 + d * 300}`} stroke="#E8DCC0" strokeWidth={6} /><g transform={`translate(${x},${260 + d * 300})`}><circle r={34} fill="#8E5B40" stroke={LN} strokeWidth={5} /><path d="M-30,30 Q0,120 30,30" fill="#8E5B40" stroke={LN} strokeWidth={5} /></g>{[0, 1, 2].map((q) => <circle key={q} cx={x + 20 + q * 10} cy={200 + d * 300 - ((f * 3 + q * 30) % 120)} r={8} fill="#DCF6FF" opacity={0.7} />)}</g>; })}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- close-ups ----------
/** o.kind: braid (t val, green val, old val), box (lid val, braid inside, green val), well (looking down into black: depth rings), goat (f run/sit, braid val, rope val),
 *  jar (jar under the channel water), fronds (fronds rubbing with sound lines), rope (old snapped rope), face (who, act), lantern (b val, hand), k night|day|dusk, cx, cw, v */
export const GProp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.kind ?? 'braid';
  const tE = at(tw(o.n, o.w, 0.35));
  const night = (o.k ?? 'night') === 'night';
  const bg = o.bg ?? (night ? '#14102A' : '#5A3E30');
  const cwv = o.cw ?? 1700;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -350, w: cwv, h: cwv * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill={bg} />
      <Glow x={0} y={-350} r={900} color={night ? '#FFB04A' : '#FFD08A'} o={0.2 + Math.sin(f / 10) * 0.04} />
      <L>
        {['braid', 'box', 'rope', 'goat', 'jar'].includes(k) && <g><rect x={-3000} y={-200} width={6000} height={2000} fill={night ? '#3A3456' : '#C9A270'} />{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={-1500 + rnd(i) * 3000} cy={-160 + rnd(i * 2) * 600} r={6 + rnd(i * 3) * 10} fill={night ? '#2A2444' : '#A8845A'} />)}</g>}
        {k === 'braid' && <Braid x={0} y={-300} s={1.5} t={val(o, o.t, f, at, 1)} green={val(o, o.green, f, at, 1)} old={val(o, o.old, f, at, 0)} />}
        {k === 'rope' && <Braid x={0} y={-500} s={1.5} t={0} old={1} />}
        {k === 'box' && <Box x={0} y={0} s={1.7} lid={val(o, o.lid, f, at, 0)} inner={<Braid x={0} y={-130} s={0.55} green={val(o, o.green, f, at, 1)} />} />}
        {k === 'box' && val(o, o.lid, f, at, 0) > 0.5 && <Glow x={0} y={-300} r={600} color="#7AE08A" o={0.25 * val(o, o.glowg, f, at, 0)} />}
        {k === 'goat' && <Goat x={o.gx ?? 0} y={120} s={2.2} f={f} run={o.run} sit={o.sit} braid={val(o, o.braid, f, at, 0)} rope={val(o, o.rope, f, at, 0)} dir={o.dir ?? 1} />}
        {k === 'jar' && <g><Falaj x0={-3000} x1={3000} y={250} f={f} /><WJar x={0} y={160} s={2} rot={Math.sin(f / 20) * 4} /></g>}
        {k === 'well' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#3A3456" />{Array.from({ length: 8 }, (_, i) => { const r = 1400 - i * 170 + ((f * 2) % 170); return <ellipse key={i} cx={0} cy={-350} rx={r} ry={r * 0.7} fill={mix('#6A6088', '#020106', clamp(i / 6))} stroke={LN} strokeWidth={6} />; })}<ellipse cx={0} cy={-350} rx={200} ry={140} fill="#000" /></g>}
        {k === 'fronds' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill={night ? '#1C1838' : '#7A6A9A'} />{Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${-1200 + i * 480},${-600 + (i % 2) * 260}) rotate(${-20 + Math.sin(f / 6 + i) * 14}) scale(3)`}><path d="M0,0 C70,-52 180,-40 250,38 C222,26 214,36 192,26 C186,46 160,26 142,36 C134,56 108,30 88,34 C70,40 40,14 0,10 Z" fill={night ? '#1E3A34' : '#2FA06A'} stroke={LN} strokeWidth={2} /></g>)}
          {Array.from({ length: 5 }, (_, i) => { const r = (f * 5 + i * 50) % 250; return <path key={i} d={`M${-200 + i * 100},${-350 - r} q60,-20 120,0`} stroke="#DCE6FF" strokeWidth={8} fill="none" opacity={(1 - r / 250) * 0.7} />; })}</g>}
        {k === 'face' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill={bg} /><People who={[[o.who ?? 'yousef', o.act ?? 'afraid', 0, /yousef|latifa|grand/.test(o.who ?? 'yousef') ? 130 : 360, 1.8]]} f={f} tE={tE} /></g>}
        {k === 'lantern' && <g><Lantern x={0} y={250} s={2.6} b={val(o, o.b, f, at, 1)} f={f} swing={o.swing ?? 6} /><path d="M-60,-450 Q-30,-700 -400,-1100" stroke="#B87D55" strokeWidth={90} strokeLinecap="round" fill="none" opacity={o.hand ? 1 : 0} /></g>}
      </L>
      {night && <Wash color="#0A0820" o={0.18} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- storybook pictures ----------
/** o.kind: khadar (the tall woman among palms at night; arm/open vals), times (noon sun | dusk moon icons), names (her arm and floating names),
 *  hmara (a small half-donkey outline at noon), name (fronds = KHADAR | fibre = LEEF, they join into one palm), wind (a palm bending with sound lines, its shadow a walking woman),
 *  whisper (a lone palm at night with whisper lines), yard (a courtyard plan: palms move from the middle to the corners), icons (o.g = [[icon, cue]...]: well, channel, sun, ears, tall),
 *  heat (noon sun, dizzy child, wavy mirage), shadow (lantern + long moving shadows), face (a trunk whose knots make a face), swap (voice->wind, woman->shadow, arm->frond),
 *  flash (Latifa's words: goat runs to the well, the woman stands in front with open arms), mother (a mother calls children in at noon) */
export const GStory = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'khadar';
  const p = clamp(f / Math.max(1, len));
  const app = (w: any, d = 24) => (w === undefined ? 1 : fromCue(o, w, f, at, d));
  const night = ['khadar', 'names', 'wind', 'whisper', 'shadow', 'face', 'flash', 'swap'].includes(k);
  const stars = <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#1E1C44" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-1500 + ((i * 397) % 3000)} cy={-1250 + ((i * 211) % 700)} r={4 + (i % 3) * 2} fill="#FFF6DA" opacity={0.5 + 0.4 * Math.sin(f / 10 + i)} />)}<circle cx={1050} cy={-1050} r={90} fill="#F2EED8" /></g>;
  const ground = (c = '#3A3456') => <rect x={-1600} y={-60} width={3200} height={460} fill={c} />;
  return (
    <Scene cam={move(f, len, { x: 0, y: -420, w: 3400, h: 1912 }, o.v ?? 0)} vignette={0.6}>
      <rect x={-4000} y={-3000} width={8000} height={6000} fill="#2A1E1A" />
      <L><Paper id={'gp' + o.n + k + (o.v ?? 0)} night={night}>
        {k === 'khadar' && <g>{stars}{ground()}{[-1300, -700, 700, 1300].map((x, i) => <Palm key={i} x={x} y={0} s={1.9} wind={0.3} seed={i + 4} dark="#141230" />)}<Khadar x={0} y={60} s={1.3} f={f} o={app(o.at2, 30)} arm={o.arm ? app(o.arm, 30) : 0} open={o.open ? app(o.open, 30) : 0} dark={0.55} /></g>}
        {k === 'times' && <g><rect x={-1600} y={-1400} width={1600} height={1500} fill="#F6D27A" /><rect x={0} y={-1400} width={1600} height={1500} fill="#3A2A5A" /><circle cx={-800} cy={-900} r={160} fill="#FFF2B0" stroke={LN} strokeWidth={8} opacity={app(o.w1)} /><circle cx={800} cy={-900} r={120} fill="#F2EED8" opacity={app(o.w2)} />
          <Palm x={-800} y={0} s={1.6} wind={0.1} seed={3} /><Palm x={800} y={0} s={1.6} wind={0.3} seed={5} dark="#1A1630" />{ground('#C9A270')}<rect x={0} y={-60} width={1600} height={460} fill="#2A2444" />
          <text x={-800} y={200} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={90} fill="#2a1420" opacity={app(o.w1)}>NOON</text><text x={800} y={200} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={90} fill="#FFF4DC" opacity={app(o.w2)}>AFTER SUNSET</text></g>}
        {k === 'names' && <g>{stars}{ground()}<Palm x={-1100} y={0} s={1.9} wind={0.3} seed={6} dark="#141230" /><Khadar x={-500} y={20} s={0.95} f={f} arm={0.8} dark={0.55} />
          {['AHMED', 'MARYAM', 'ALI', 'NOURA'].map((nm, i) => { const t = clamp((f - i * 14) / 30); return <text key={i} x={lerp(-300, 300 + i * 260, t)} y={-700 + i * 150 + Math.sin(f / 10 + i) * 20} fontFamily="'Baloo 2'" fontWeight={800} fontSize={90} fill="#DCE6FF" opacity={t * 0.85}>{nm}...</text>; })}
          <People who={[['kid1', 'walk', 900, 60, 1], ['kid2', 'afraid', 1300, 60, 1]]} f={f} tE={tE} /></g>}
        {k === 'mother' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#F6D27A" /><circle cx={-1000} cy={-1000} r={150} fill="#FFF2B0" stroke={LN} strokeWidth={8} />{ground('#D9B37E')}<Arish x={600} y={0} s={1.2} lit={0} /><Palm x={-1300} y={0} s={1.7} seed={2} />
          <People who={[['mother', 'warn', 200, 40, 1.1], ['kid1', 'walk', lerp(-900, -100, p), 40, 1.1], ['kid2', 'walk', lerp(-1200, -400, p), 40, 1.1]]} f={f} tE={tE} /></g>}
        {k === 'hmara' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#F6D27A" />{ground('#D9B37E')}<circle cx={900} cy={-1000} r={150} fill="#FFF2B0" stroke={LN} strokeWidth={8} /><Khadar x={-700} y={20} s={0.9} f={f} dark={0.4} />
          <g transform={`translate(600,${20})`} opacity={app(o.at2, 30)}><path d="M-240,0 L-220,-200 Q-120,-300 60,-280 L160,-300 L120,-420 Q160,-460 200,-420 L220,-300 Q300,-260 280,-200 L180,-170 L150,0 L100,0 L110,-140 L-120,-140 L-150,0 Z" fill="#3A2A2A" /><path d="M60,-280 L60,-520 Q100,-600 160,-520" stroke="#3A2A2A" strokeWidth={60} strokeLinecap="round" fill="none" /></g></g>}
        {k === 'name' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#F2DDB0" />
          {(() => { const j = app(o.join, 40); return <g>
            <g transform={`translate(${lerp(-800, 0, j)},${lerp(-650, -900, j)}) scale(${lerp(2.4, 1.2, j)})`}>{[-150, -110, -70, -30, 10, 150].map((a, i) => <g key={i} transform={`rotate(${a + Math.sin(f / 10 + i) * 5})`}><path d="M0,0 C70,-52 180,-40 250,38 C222,26 214,36 192,26 C186,46 160,26 142,36 C134,56 108,30 88,34 C70,40 40,14 0,10 Z" fill={i % 2 ? '#2FA06A' : '#1F7A5C'} stroke={LN} strokeWidth={3} /></g>)}</g>
            <g transform={`translate(${lerp(800, 0, j)},${lerp(-600, -450, j)})`}><rect x={-110} y={-380} width={220} height={lerp(500, 820, j)} rx={30} fill="#8A5A3A" stroke={LN} strokeWidth={8} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-110,${-340 + i * 60} L110,${-310 + i * 60} M110,${-340 + i * 60} L-110,${-310 + i * 60}`} stroke="#5E3A26" strokeWidth={8} />)}</g>
            <text x={lerp(-800, -600, j)} y={-80} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={110} fill="#1F7A5C" opacity={app(o.w1)}>KHADAR</text>
            <text x={lerp(800, 600, j)} y={-80} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={110} fill="#6A3E22" opacity={app(o.w2)}>LEEF</text></g>; })()}</g>}
        {k === 'wind' && <g>{stars}{ground()}<Palm x={-400} y={0} s={2.2} wind={0.8} seed={9} dark="#141230" />{Array.from({ length: 5 }, (_, i) => { const r = (f * 4 + i * 50) % 250; return <path key={i} d={`M${-250 + r * 2},${-1000 + i * 40} q60,-30 120,0`} stroke="#DCE6FF" strokeWidth={10} fill="none" opacity={(1 - r / 250) * 0.8} />; })}
          <g transform={`translate(${300},300) skewX(${-55 + Math.sin(f / 14) * 12}) scale(1,0.3)`} opacity={0.75}><Khadar x={0} y={0} s={1.2} f={f} dark={1} walk /></g></g>}
        {k === 'whisper' && <g>{stars}{ground()}<Palm x={0} y={0} s={2.4} wind={0.2} seed={11} dark="#141230" /><People who={[['kid1', 'listen', 600, 40, 1]]} f={f} tE={tE} />{Array.from({ length: 4 }, (_, i) => { const r = (f * 3 + i * 40) % 160; return <text key={i} x={120 + r} y={-700 + i * 90} fontFamily="'Baloo 2'" fontWeight={800} fontSize={60} fill="#DCE6FF" opacity={(1 - r / 160) * 0.7}>sss...</text>; })}</g>}
        {k === 'yard' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#E8D0A0" /><rect x={-900} y={-1200} width={1800} height={1050} fill="#D9B37E" stroke={LN} strokeWidth={14} /><rect x={-200} y={-1240} width={400} height={80} fill="#8A5A3A" stroke={LN} strokeWidth={6} />
          {(() => { const m = app(o.move, 40); const cs = [[-780, -1080], [780, -1080], [-780, -280], [780, -280]]; return cs.map(([cx, cy], i) => { const x = lerp(0, cx, m), y = lerp(-680, cy, m); return <g key={i} transform={`translate(${x},${y})`}><circle r={110} fill="#2FA06A" stroke={LN} strokeWidth={6} />{Array.from({ length: 7 }, (_, q) => <path key={q} d={`M0,0 L${Math.cos(q) * 150},${Math.sin(q) * 150}`} stroke="#1F7A5C" strokeWidth={22} strokeLinecap="round" />)}<circle r={30} fill="#6B3F24" /></g>; }); })()}
          <text x={0} y={-30} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={70} fill="#5A3418">THE YARD</text></g>}
        {k === 'icons' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#F2DDB0" />
          {(o.g ?? []).map(([ic, w]: [string, string], i: number) => { const v = E.out(clamp((f - at(tw(o.n, w, 0.2 + i * 0.2)) + 4) / 14)); const n = (o.g ?? []).length; const x = (i - (n - 1) / 2) * 760; return <g key={i} transform={`translate(${x},${-600 + (1 - v) * 80}) scale(${0.6 + v * 0.4})`} opacity={v}>
            <circle r={300} fill="#FFF4DC" stroke="#B98A55" strokeWidth={10} />
            {ic === 'well' && <Well x={0} y={60} s={0.6} open={1} />}
            {ic === 'channel' && <g><rect x={-240} y={-60} width={480} height={120} fill="#A89070" stroke={LN} strokeWidth={6} /><rect x={-240} y={-36} width={480} height={72} fill="#3FA8C0" /><path d="M-200,0 l60,0 M0,0 l60,0" stroke="#CFF0F6" strokeWidth={6} /></g>}
            {ic === 'sun' && <g><circle cx={0} cy={-110} r={80} fill="#F4B63A" stroke={LN} strokeWidth={5} />{Array.from({ length: 8 }, (_, q) => <path key={q} d={`M${Math.cos(q * 0.785) * 110},${-110 + Math.sin(q * 0.785) * 110} l${Math.cos(q * 0.785) * 40},${Math.sin(q * 0.785) * 40}`} stroke="#F4B63A" strokeWidth={12} />)}<People who={[['b2', 'tired', 0, 230, 0.36]]} f={f} tE={0} /></g>}
            {ic === 'ears' && <People who={[['kid1', 'shield', 0, 220, 0.5]]} f={f} tE={0} />}
            {ic === 'tall' && <g><Khadar x={-60} y={240} s={0.45} f={f} dark={0.4} /><People who={[['kid2', 'stare', 140, 230, 0.36]]} f={f} tE={0} /></g>}
          </g>; })}</g>}
        {k === 'heat' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#F6D27A" /><circle cx={0} cy={-1100} r={170} fill="#FFF2B0" stroke={LN} strokeWidth={8} />{ground('#E2B878')}
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-1500,${-200 + i * 30} q200,${-20 + Math.sin(f / 5 + i) * 20} 400,0 t400,0 t400,0 t400,0 t400,0 t400,0 t400,0`} stroke="#FFF4DC" strokeWidth={8} fill="none" opacity={0.5} />)}
          <People who={[['kid1', 'tired', -200 + Math.sin(f / 12) * 60, 40, 1.1]]} f={f} tE={tE} />{[0, 1, 2].map((q) => <circle key={q} cx={-200 + Math.cos(f / 8 + q * 2) * 120} cy={-560 + Math.sin(f / 8 + q * 2) * 40} r={18} fill="#FFF4DC" stroke={LN} strokeWidth={4} />)}
          <g opacity={0.35 + 0.2 * Math.sin(f / 9)}><Palm x={900} y={-120} s={1.2} seed={8} /><rect x={500} y={-120} width={800} height={80} fill="#9AD0E8" /></g></g>}
        {k === 'shadow' && <g>{stars}{ground()}<Lantern x={-900} y={0} s={0.9} b={1} f={f} swing={8} /><Glow x={-900} y={-150} r={800} color="#FFB04A" o={0.35} />{[0, 1, 2].map((i) => <g key={i}><Palm x={-300 + i * 500} y={0} s={1.3} wind={0.4} seed={i + 20} dark="#141230" /><g transform={`translate(${-300 + i * 500},20) skewX(${60 + Math.sin(f / 9 + i) * 14}) scale(1,0.3)`} opacity={0.6}><Palm x={0} y={0} s={2.4} wind={0.4} seed={i + 20} dark="#05040A" /></g></g>)}</g>}
        {k === 'face' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#2A2444" /><rect x={-420} y={-1400} width={840} height={1800} fill="#6A4A2E" stroke={LN} strokeWidth={10} />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M-420,${-1360 + i * 110} L420,${-1300 + i * 110} M420,${-1360 + i * 110} L-420,${-1300 + i * 110}`} stroke="#4A3220" strokeWidth={12} />)}
          {(() => { const v = app(o.at2, 40); return <g opacity={v}><ellipse cx={-150} cy={-720} rx={70} ry={50} fill="#120E1C" /><ellipse cx={150} cy={-720} rx={70} ry={50} fill="#120E1C" /><path d="M-160,-420 Q0,-360 160,-420" stroke="#120E1C" strokeWidth={30} fill="none" strokeLinecap="round" /></g>; })()}</g>}
        {k === 'swap' && <g>{stars}{ground()}{[['voice', 'wind', o.w1], ['woman', 'shadow', o.w2], ['arm', 'frond', o.w3]].map(([a, b, w], i) => { const v = app(w, 24); return <g key={i} transform={`translate(${-1000 + i * 1000},-650)`}><text y={-120} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={90} fill="#DCE6FF" opacity={1 - v * 0.6} textDecoration={v > 0.5 ? 'line-through' : undefined}>{String(a).toUpperCase()}</text><text y={40} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={60} fill="#FFC86A" opacity={v}>↓</text><text y={180} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={100} fill="#9BD07A" opacity={v}>{String(b).toUpperCase()}</text></g>; })}</g>}
        {k === 'flash' && <g>{stars}{ground()}<Palm x={-1200} y={0} s={1.9} wind={0.3} seed={14} dark="#141230" /><Palm x={1300} y={0} s={1.8} wind={0.3} seed={15} dark="#141230" /><Well x={900} y={120} s={0.7} dark={1} open={1} />
          <Goat x={lerp(-300, 520, clamp(f / 50))} y={140} s={0.55} f={f} run={f < 50} />
          <Khadar x={lerp(1400, 650, E.out(app(o.step, 30)))} y={130} s={0.9} f={f} open={app(o.open, 30)} dark={0.55} dir={-1} o={app(o.step, 20)} />
          <People who={[['latifa', o.sit && app(o.sit) > 0.5 ? 'scared' : 'shield', -200, 120, 1]]} f={f} tE={tE} />
          {o.open && Array.from({ length: 4 }, (_, i) => { const r = (f * 4 + i * 50) % 200; return <path key={i} d={`M${600 - r * 2},${-500 + i * 40} q-60,-20 -120,0`} stroke="#DCE6FF" strokeWidth={8} fill="none" opacity={(1 - r / 200) * 0.7 * app(o.open)} />; })}</g>}
      </Paper></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- title over the moonlit palms ----------
export const GTitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -450, w: 2400, h: 1350 }, 0)} vignette={0.7}>
      <Sky k="night" horizon={-200} stars moon={[700, -950]} />
      <L p={0.45}>{BACK.map(([x, sc], i) => <Palm key={i} x={x} y={-150} s={sc} wind={0.35} seed={i + 2} dark="#1C1A38" />)}</L>
      <L><Ground y={60} color="#3A3656" lip="#6A6488" />{[-1300, -700, 700, 1300].map((x, i) => <Palm key={i} x={x} y={80} s={2.1} wind={0.35} seed={i + 40} dark="#100E22" />)}<Khadar x={lerp(120, 40, clamp(f / 120))} y={90} s={0.9} f={f} o={clamp((f - 10) / 30) * 0.9} dark={0.8} /></L>
      <Wash color="#0A0818" o={0.3} />
      <Motes o={0.3} n={14} color="#CFE8D8" />
      <L><text x={0} y={-830} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={170} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'أم الخضر والليف'}</text>
        <text x={0} y={-700} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={64} fill="#9BD07A" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={5}>{o.en ?? 'UMM AL-KHADAR WAL-LEEF'}</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};
