// The Si'luwa: this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// Cast: Hamad, Sa'da (black abaya, eyes that catch the fire), Umm Hamad, Bu Saif, Amer and Zaina (small, then grown), old Amer,
// his grandchildren. Sets: the stranger's well, a lightning bolt with its flash, rain, the song (a ripple of strange letters),
// footprints that turn into hoof marks, the big tent doorway with a flap that opens, a camp dog, a modern Gulf room with a window.
import React from 'react';
import { clamp, frac, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN } from './gulfkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);

// ---------- cast ----------
export const SC: Record<string, Look> = {
  hamad: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E9E2D2', trim: '#D9CFB8', bottom: '#E9E2D2', hat: 'massar', hatColor: '#C84A4A', mustache: true, eye: '#3A2414', seed: 11 },
  hamadold: { skin: '#B07550', hair: 'short', hairColor: '#8A8480', outfit: 'coat', top: '#D9CFB8', trim: '#C7BCA4', bottom: '#D9CFB8', hat: 'massar', hatColor: '#8A3A3A', beard: true, mustache: true, eye: '#3A2414', seed: 13 },
  sada: { skin: '#D2A07A', hair: 'long', hairColor: '#0E0A10', outfit: 'dress', top: '#1A1620', bottom: '#120E18', hat: 'scarf', hatColor: '#0E0A12', eye: '#C9A030', seed: 21 },
  umm: { skin: '#A06848', hair: 'long', hairColor: '#4A4240', outfit: 'dress', top: '#2E2A3A', bottom: '#221E2C', hat: 'scarf', hatColor: '#3A2E4A', eye: '#3A2414', seed: 24 },
  busaif: { skin: '#9A6446', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#7A5A3A', trim: '#5A4028', bottom: '#E9E2D2', hat: 'massar', hatColor: '#E9E2D2', beard: true, mustache: true, eye: '#3A2414', seed: 14 },
  amer: { skin: '#C08A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, eye: '#3A2414', seed: 31 },
  zaina: { skin: '#CC9670', hair: 'braids', hairColor: '#0E0A10', outfit: 'girl', top: '#2E6B8A', bottom: '#D9A441', hat: 'scarf', hatColor: '#1A2E3A', child: true, eye: '#B08A30', seed: 33 },
  amerman: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#2E5E7E', mustache: true, seed: 35 },
  zainawoman: { skin: '#CC9670', hair: 'long', hairColor: '#0E0A10', outfit: 'dress', top: '#2A3A4A', bottom: '#1E2A36', hat: 'scarf', hatColor: '#16202A', eye: '#C9A030', seed: 37 },
  oldamer: { skin: '#B07550', hair: 'short', hairColor: '#E2DED6', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#F4F0E6', beard: true, mustache: true, glasses: true, seed: 41 },
  gson: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#3A6AB0', trim: '#2A4A80', bottom: '#2A3040', hat: 'none', child: true, seed: 44 },
  gdaughter: { skin: '#D49A70', hair: 'bob', hairColor: '#1A1210', outfit: 'girl', top: '#E0607A', bottom: '#F4E0E6', hat: 'none', child: true, seed: 46 },
  amr: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#8A6A4A', trim: '#6A4A2A', bottom: '#D9CFB8', hat: 'massar', hatColor: '#5A4A3A', beard: true, mustache: true, seed: 51 },
  scholar: { skin: '#B87D55', hair: 'short', hairColor: '#3A2A22', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'ghutra', hatColor: '#EDEAE2', glasses: true, mustache: true, seed: 42 },
};

// ---------- the well ----------
/** the stranger's well: a low ring of rough stones with a wooden frame and a rope; water glints inside */
export const Well: React.FC<{ x: number; y: number; s?: number; f: number; night?: boolean }> = ({ x, y, s = 1, f, night = true }) => {
  const st = night ? '#6E6684' : '#B89A72';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={-150} rx={260} ry={60} fill="#0E0A16" stroke={LN} strokeWidth={6} />
      <ellipse cx={0} cy={-150} rx={200} ry={36} fill={night ? '#2A3A5A' : '#3A6A8A'} opacity={0.5 + Math.sin(f / 20) * 0.1} />
      <path d="M-260,-150 L-260,0 Q0,40 260,0 L260,-150 Q0,-90 -260,-150 Z" fill={st} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-240 + i * 52},${-110 + (i % 2) * 50} l40,0`} stroke={dk(st, 0.35)} strokeWidth={6} />)}
      <path d="M-260,-150 L-260,0 Q-200,20 -160,26 L-160,-120 Z" fill={dk(st, 0.25)} />
      <path d="M-200,-150 L-200,-520 M200,-150 L200,-520 M-230,-520 L230,-520" stroke="#5A3E2A" strokeWidth={22} strokeLinecap="round" />
      <path d={`M0,-520 L${Math.sin(f / 30) * 6},-250`} stroke="#C9A46A" strokeWidth={6} />
      <path d={`M${Math.sin(f / 30) * 6 - 36},-250 l72,0 l-12,60 l-48,0 Z`} fill="#6A4630" stroke={LN} strokeWidth={4} />
    </g>
  );
};

// ---------- weather ----------
/** a lightning bolt from (x, top) down to y; t 0..1 is time since the strike (bright at 0, gone by 1) */
export const Bolt: React.FC<{ x: number; y: number; top?: number; t: number; seed?: number; s?: number }> = ({ x, y, top = -1500, t, seed = 1, s = 1 }) => {
  if (t <= 0 || t >= 1) return null;
  const o = t < 0.08 ? 1 : t < 0.16 ? 0.35 : t < 0.24 ? 1 : clamp(1 - (t - 0.24) / 0.5);
  const n = 9, pts: string[] = [];
  for (let i = 0; i <= n; i++) pts.push(`${x + (i === 0 || i === n ? 0 : (rnd(seed * 7 + i) - 0.5) * 220 * s)},${top + ((y - top) * i) / n}`);
  const br = `M${x + (rnd(seed + 3) - 0.5) * 100 * s},${top + (y - top) * 0.45} l${160 * s},${180 * s} l${-40 * s},${120 * s} l${110 * s},${160 * s}`;
  return (
    <g opacity={o}>
      <Glow x={x} y={(top + y) / 2} r={900 * s} color="#BFD6FF" o={0.5} />
      <path d={`M${pts.join(' L')}`} stroke="#E6F0FF" strokeWidth={34 * s} fill="none" strokeLinejoin="bevel" opacity={0.45} />
      <path d={`M${pts.join(' L')}`} stroke="#FFFFFF" strokeWidth={12 * s} fill="none" strokeLinejoin="bevel" />
      <path d={br} stroke="#FFFFFF" strokeWidth={7 * s} fill="none" opacity={0.85} />
    </g>
  );
};
/** strike time 0..1 for a bolt that falls every `every` frames starting at frame f0 */
export const strike = (f: number, f0: number, every = 0, len = 26) => {
  if (f < f0) return 0;
  const g = every > 0 ? (f - f0) % every : f - f0;
  return g < len ? g / len : 0;
};
/** the white flash over the whole frame for a strike t */
export const flash = (t: number) => (t <= 0 || t >= 1 ? 0 : t < 0.08 ? 0.55 : t < 0.16 ? 0.15 : t < 0.24 ? 0.5 : clamp(0.5 - (t - 0.24)));
/** slanting rain lines in screen-wide bands; drawn in world space over the area */
export const Rain: React.FC<{ f: number; o?: number; w?: number; top?: number; bottom?: number; n?: number }> = ({ f, o = 0.5, w = 3600, top = -1600, bottom = 600, n = 90 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => {
    const x0 = -w / 2 + rnd(i * 3.3) * w, ph = frac(f / 14 + rnd(i * 1.7)), y0 = top + ph * (bottom - top);
    return <path key={i} d={`M${x0 - ph * 120},${y0} l-26,90`} stroke="#C8D8F0" strokeWidth={5} strokeLinecap="round" />;
  })}</g>
);

// ---------- the song ----------
/** the sad song: rising arcs and strange letters; o fades it */
export const Song: React.FC<{ x: number; y: number; f: number; o?: number; s?: number; color?: string }> = ({ x, y, f, o = 1, s = 1, color = '#C9B8FF' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {[0, 1, 2].map((i) => { const r = frac(f / 50 + i / 3); return <path key={i} d={`M${-180 - r * 380},${-r * 100} Q0,${-220 - r * 420} ${180 + r * 380},${-r * 100}`} stroke={color} strokeWidth={12 * (1 - r)} fill="none" opacity={(1 - r) * 0.85} strokeLinecap="round" />; })}
    {Array.from({ length: 6 }, (_, i) => { const ph = frac(f / 70 + i / 6); const gx = Math.sin(i * 2.1 + f / 40) * 260; return <g key={'g' + i} transform={`translate(${gx},${-80 - ph * 520}) rotate(${Math.sin(f / 20 + i) * 20})`} opacity={(1 - ph) * 0.9}>
      <path d={['M-20,0 q20,-40 40,0 q-20,20 -40,0', 'M-18,-20 l36,0 m-18,0 l0,36', 'M-20,10 q0,-40 20,-30 q20,10 0,40', 'M-16,-16 q32,0 16,16 q-16,16 0,16', 'M-20,0 l20,-24 l20,24', 'M-14,-20 q28,14 0,26 q-20,10 6,18'][i]} stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" /></g>; })}
    <Glow x={0} y={-80} r={240} color={color} o={0.2 + Math.sin(f / 10) * 0.06} />
  </g>
);

// ---------- tracks ----------
/** footprints that change: the first k are a woman's bare feet, then they round into hoof marks, then fade out; t 0..1 how many show */
export const Tracks: React.FC<{ x0: number; y0: number; n?: number; dx?: number; dy?: number; t?: number; s?: number; color?: string; turn?: number; vanish?: boolean }> = ({ x0, y0, n = 12, dx = 170, dy = 0, t = 1, s = 1, color = '#2E2840', turn = 0.4, vanish = true }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const o = clamp(t * n - i); if (o <= 0) return null;
    const m = clamp((i / (n - 1) - turn) / 0.3); // 0 foot -> 1 hoof
    const fade = vanish ? clamp(1 - (i / (n - 1) - 0.82) / 0.18) : 1;
    return <g key={i} transform={`translate(${x0 + i * dx},${y0 + i * dy + (i % 2 ? 24 : -24) * s}) scale(${s})`} opacity={0.6 * o * fade}>
      {m < 1 && <g opacity={1 - m}><ellipse cx={0} cy={0} rx={36} ry={14} fill={color} /><ellipse cx={-30} cy={0} rx={12} ry={10} fill={color} />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={38 + k * 2} cy={-12 + k * 6} r={5} fill={color} />)}</g>}
      {m > 0 && <g opacity={m}><path d="M-26,-22 Q22,-30 26,0 Q22,30 -26,22 Q-10,0 -26,-22 Z" fill={color} /><path d="M-10,-2 L22,0" stroke={lt(color, 0.5)} strokeWidth={5} /></g>}
    </g>;
  })}</g>
);

// ---------- the tent door, close ----------
/** the front of the black tent seen close: two poles and a door flap; open 0..1 pulls the flap aside; outside shows through the gap (children of `out`) */
export const TentDoor: React.FC<{ open: number; f: number; children?: React.ReactNode; lit?: number }> = ({ open, f, children, lit = 0.8 }) => {
  const gx = -360 + open * 0, gw = 720;
  return (
    <g>
      <defs><clipPath id="tdgap"><rect x={gx} y={-1100} width={gw} height={1170} /></clipPath></defs>
      <g clipPath="url(#tdgap)">{children}</g>
      <path d={`M-3000,-1500 L3000,-1500 L3000,1500 L-3000,1500 Z M${gx},-1100 L${gx + gw},-1100 L${gx + gw},70 L${gx},70 Z`} fill="#221C26" fillRule="evenodd" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-2800 + i * 500},-1500 L${-2800 + i * 500},1500`} stroke="#2E2632" strokeWidth={30} />)}
      <rect x={-3000} y={70} width={6000} height={1400} fill="#4A3424" />
      {Array.from({ length: 6 }, (_, i) => <rect key={'r' + i} x={-2400 + i * 800} y={110} width={700} height={140} fill={['#8A2E2A', '#B5473C', '#2E5A4A', '#8A6A2A', '#6A4A8A', '#8A2E2A'][i]} opacity={0.55} />)}
      <path d={`M${gx - 30},-1150 L${gx - 30},80 M${gx + gw + 30},-1150 L${gx + gw + 30},80`} stroke="#5A3E2A" strokeWidth={50} strokeLinecap="round" />
      {/* the flap: hangs over the gap, swings aside to the right with open */}
      <g transform={`translate(${gx + gw},-1100) scale(${1 - open * 0.86},1) translate(${-gx - gw},1100)`}>
        <path d={`M${gx},-1100 L${gx + gw},-1100 L${gx + gw},70 Q${gx + gw / 2},${40 + Math.sin(f / 9) * 14} ${gx},70 Z`} fill="#2A2230" stroke={LN} strokeWidth={6} />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${gx + 60 + i * 140},-1100 L${gx + 60 + i * 140 + Math.sin(f / 12 + i) * 8},60`} stroke="#3A3040" strokeWidth={8} />)}
        <path d={`M${gx + gw - 40},-600 q40,30 0,60`} stroke="#C9A46A" strokeWidth={10} fill="none" />
      </g>
      {lit > 0 && <Glow x={-1200} y={-200} r={1200} color="#FFB04A" o={0.22 * lit} />}
    </g>
  );
};

// ---------- a camp dog ----------
export const Dog: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; bark?: boolean; back?: number; dark?: number }> = ({ x, y, s = 1, f, dir = 1, bark = false, back = 0, dark = 0 }) => {
  const c = mix('#C9A06A', '#1a0f2e', dark), j = bark ? Math.abs(Math.sin(f / 4)) * 14 : 0;
  return (
    <g transform={`translate(${x - back * 120 * dir},${y}) scale(${s * dir},${s})`}>
      {[-70, -40, 60, 90].map((lx, i) => <path key={i} d={`M${lx},-90 L${lx + Math.sin(f / 6 + i) * 6},0`} stroke={i % 2 ? dk(c, 0.25) : c} strokeWidth={16} strokeLinecap="round" />)}
      <path d="M-110,-90 C-120,-150 80,-160 120,-110 L120,-80 L-100,-70 Z" fill={c} stroke={LN} strokeWidth={4} />
      <path d={`M-110,-110 q-50,${-30 + Math.sin(f / 5) * 20} -70,-60`} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" />
      <g transform={`translate(110,-130) rotate(${-j})`}><path d="M0,0 C20,-50 90,-50 110,-10 L120,20 L60,28 Q20,30 0,0 Z" fill={c} stroke={LN} strokeWidth={4} /><path d="M20,-30 L30,-70 L50,-34 Z" fill={dk(c, 0.3)} stroke={LN} strokeWidth={3} /><circle cx={70} cy={-12} r={6} fill={LN} />
        {bark && <path d={`M115,18 L80,${30 + j}`} stroke={LN} strokeWidth={5} />}</g>
      {bark && <g opacity={0.6 + Math.sin(f / 4) * 0.3}><path d="M260,-160 q30,20 0,40 M290,-180 q44,40 0,80" stroke="#FFF6DA" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
    </g>
  );
};

// ---------- the modern room ----------
/** a modern Gulf sitting room at night: majlis cushions, a lamp, a big window on the right onto the dark desert beyond city lights; rain on the glass, a bolt t */
export const ModernRoom: React.FC<{ f: number; bolt?: number; rain?: number; winx?: number }> = ({ f, bolt = 0, rain = 1, winx = 700 }) => (
  <g>
    <rect x={-3000} y={-2000} width={6000} height={2060} fill="#5A4E58" />
    <rect x={-3000} y={-1300} width={6000} height={26} fill="#3E343E" />
    <g>
      <defs><clipPath id="mrwin"><rect x={winx - 450} y={-1050} width={900} height={760} /></clipPath></defs>
      <g clipPath="url(#mrwin)">
        <rect x={winx - 460} y={-1060} width={920} height={780} fill="#0E1430" />
        <path d={`M${winx - 460},-520 Q${winx},-560 ${winx + 460},-500 L${winx + 460},-280 L${winx - 460},-280 Z`} fill="#24203A" />
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={winx - 440 + i * 64} y={-470 - (i % 3) * 20} width={14} height={8} fill="#FFD27A" opacity={0.5 + Math.sin(f / 30 + i) * 0.2} />)}
        <Bolt x={winx + 120} y={-560} top={-1100} t={bolt} s={0.5} seed={4} />
        {bolt > 0 && bolt < 1 && <rect x={winx - 460} y={-1060} width={920} height={780} fill="#DDE8FF" opacity={flash(bolt) * 0.8} />}
        {rain > 0 && Array.from({ length: 22 }, (_, i) => { const ph = frac(f / 40 + rnd(i * 2.3)); return <path key={'d' + i} d={`M${winx - 420 + rnd(i * 5.1) * 840},${-1040 + ph * 760} l-4,40`} stroke="#AFC6E8" strokeWidth={5} opacity={0.6 * rain} strokeLinecap="round" />; })}
      </g>
      <rect x={winx - 470} y={-1070} width={940} height={800} fill="none" stroke="#E9E2D2" strokeWidth={26} />
      <path d={`M${winx},-1060 L${winx},-280`} stroke="#E9E2D2" strokeWidth={14} />
      <path d={`M${winx - 560},-1120 L${winx - 560},-180 L${winx - 470},-200 L${winx - 470},-1100 Z M${winx + 560},-1120 L${winx + 560},-180 L${winx + 470},-200 L${winx + 470},-1100 Z`} fill="#8A3A4A" stroke={LN} strokeWidth={4} />
    </g>
    <rect x={-3000} y={60} width={6000} height={1400} fill="#8A7060" />
    <rect x={-2200} y={-60} width={2000} height={130} rx={24} fill="#9A2E3A" stroke={LN} strokeWidth={5} />
    {[-2000, -1500, -1000, -500].map((x) => <rect key={x} x={x - 180} y={-170} width={360} height={130} rx={30} fill="#B5473C" stroke={LN} strokeWidth={4} />)}
    <g transform="translate(-2500,60)"><path d="M-20,0 L20,0 L10,-400 L-10,-400 Z" fill="#3A2E2A" /><path d="M-100,-400 L100,-400 L60,-560 L-60,-560 Z" fill="#E9D2A0" stroke={LN} strokeWidth={4} /><Glow x={0} y={-460} r={600} color="#FFC86A" o={0.35} /></g>
  </g>
);
