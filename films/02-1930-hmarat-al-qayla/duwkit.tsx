// Umm al-Duwais: this story's cast and sets, drawn in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// The palm grove at night, the falaj, the woman in the black abaya (beauty, hooves, sickle, crone), smoke of incense,
// hoof prints, the incense burner, wedding drums and coffee, the small mosque with its lamp.
import React from 'react';
import { clamp, mix, noise, rnd } from '../engine/core';
import { Look, Puppet } from '../engine/Puppet';
import { EMO, G } from '../engine/acting';
import { Glow } from '../engine/stage';
import { Palm } from '../engine/nature';
import { LN } from './gulfkit';

// ---------- cast ----------
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
const HEAD = ['#EDEAE2', '#F4F0E6', '#E2DCCD', '#D9C7A0'];
export const UC: Record<string, Look> = {
  rashid: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#EDEAE2', mustache: false, eye: '#3A2414', seed: 3 },
  khalfan: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E2D6BC', trim: '#CDBF9F', bottom: '#E2D6BC', hat: 'massar', hatColor: '#D9C7A0', mustache: true, eye: '#3A2414', seed: 8 },
  moza: { skin: '#A8704C', hair: 'long', hairColor: '#B8B2A8', outfit: 'dress', top: '#2A2430', bottom: '#1E1A26', hat: 'scarf', hatColor: '#15121C', eye: '#3A2414', seed: 12 },
  oldrashid: { skin: '#A8704C', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#EDEAE2', beard: true, mustache: true, eye: '#3A2414', seed: 23 },
  grandson: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 31 },
  duwais: { skin: '#E2B48E', hair: 'long', hairColor: '#0E0A12', outfit: 'coat', top: '#0E0C14', trim: '#0E0C14', tie: '#0E0C14', vest: '#0E0C14', bottom: '#0E0C14', hat: 'scarf', hatColor: '#0B0910', eye: '#2A1208', seed: 44 },
  crone: { skin: '#7E8A7A', hair: 'long', hairColor: '#C9C4BA', outfit: 'coat', top: '#0E0C14', trim: '#1A1622', bottom: '#0E0C14', hat: 'scarf', hatColor: '#0B0910', eye: '#E0321E', seed: 45 },
  oldwoman: { skin: '#9A6446', hair: 'long', hairColor: '#C9C4BA', outfit: 'dress', top: '#3A2A3A', bottom: '#2A2030', hat: 'scarf', hatColor: '#15121C', seed: 50 },
};
/** village men */
export const man = (i: number): Look => ({ skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#E2D6BC', '#E9E2D2'][i % 3], trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: HEAD[i % HEAD.length], beard: rnd(i * 3.1) > 0.45, mustache: rnd(i * 1.7) > 0.3, seed: 60 + i });
/** village women and grandmothers */
export const wom = (i: number): Look => ({ skin: SKIN[(i + 2) % SKIN.length], hair: 'long', hairColor: i % 2 ? '#C9C4BA' : '#1A1210', outfit: 'dress', top: ['#2A2430', '#5A2E4A', '#2E4A5E', '#3A2A3A'][i % 4], bottom: '#1E1A26', hat: 'scarf', hatColor: ['#15121C', '#2A1E2E', '#1A2430'][i % 3], seed: 70 + i });

// ---------- the grove ----------
/** a row of palms: n trunks across [x0,x1] at ground y; dark = silhouette colour at night */
export const Grove: React.FC<{ y: number; x0?: number; x1?: number; n?: number; s?: number; dark?: string; seed?: number; wind?: number }> = ({ y, x0 = -2600, x1 = 2600, n = 9, s = 1.6, dark, seed = 1, wind = 0.05 }) => (
  <g>{Array.from({ length: n }, (_, i) => <Palm key={i} x={x0 + ((x1 - x0) * (i + 0.5)) / n + (rnd(seed + i) - 0.5) * 160} y={y} s={s * (0.85 + rnd(seed * 3 + i) * 0.3)} wind={wind} dir={rnd(seed + i * 7) > 0.5 ? 1 : -1} seed={seed + i} dark={dark} />)}</g>
);
/** the falaj: a narrow stone channel with running water, along y from x0 to x1 */
export const Falaj: React.FC<{ y: number; f: number; x0?: number; x1?: number; night?: boolean; h?: number }> = ({ y, f, x0 = -2600, x1 = 2600, night, h = 46 }) => {
  const wat = night ? '#2E4A6A' : '#5AB0C8', st = night ? '#5A5060' : '#C9A878';
  return (
    <g>
      <rect x={x0} y={y - 14} width={x1 - x0} height={h + 28} fill={st} stroke={LN} strokeWidth={4} />
      <rect x={x0} y={y} width={x1 - x0} height={h} fill={wat} />
      {Array.from({ length: 22 }, (_, i) => { const xx = x0 + ((i * 260 + f * 6) % (x1 - x0)); return <path key={i} d={`M${xx},${y + 14 + (i % 3) * 9} q40,-8 80,0`} stroke={night ? '#9CC4FF' : '#E6FAFF'} strokeWidth={4} fill="none" opacity={0.6} />; })}
      <path d={`M${x0},${y - 14} L${x1},${y - 14}`} stroke={mix(st, '#fff8ea', 0.4)} strokeWidth={5} />
    </g>
  );
};
/** a thin ribbon of incense smoke drifting from (x,y) toward dir; t 0..1 how far it has come */
export const Smoke: React.FC<{ x: number; y: number; f: number; len?: number; dir?: 1 | -1; o?: number; color?: string; t?: number; w?: number }> = ({ x, y, f, len = 1600, dir = 1, o = 0.7, color = '#E9E2F2', t = 1, w = 26 }) => {
  const N = 26, L = len * clamp(t);
  const pts = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [x + dir * u * L, y + Math.sin(u * 7 + f / 14) * 46 * u + noise(u * 3 + f / 40, 3) * 30 - u * 60]; });
  const d = 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' L');
  return (
    <g opacity={o}>
      <path d={d} stroke={color} strokeWidth={w * 2.2} fill="none" strokeLinecap="round" opacity={0.18} />
      <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" opacity={0.45} />
      <path d={d} stroke="#FFFFFF" strokeWidth={w * 0.3} fill="none" strokeLinecap="round" opacity={0.35} />
    </g>
  );
};
/** small mosque with a lit lamp and minaret */
export const Mosque: React.FC<{ x: number; y: number; s?: number; lit?: number; color?: string }> = ({ x, y, s = 1, lit = 1, color = '#E2C9A0' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-220} y={-200} width={440} height={200} fill={color} stroke={LN} strokeWidth={5} />
    <path d="M-120,-200 Q0,-330 120,-200 Z" fill={mix(color, '#fff8ea', 0.2)} stroke={LN} strokeWidth={5} />
    <rect x={150} y={-520} width={70} height={320} fill={color} stroke={LN} strokeWidth={5} />
    <path d="M140,-520 L185,-600 L230,-520 Z" fill={mix(color, '#1a0f2e', 0.2)} stroke={LN} strokeWidth={4} />
    <rect x={168} y={-480} width={34} height={46} fill={mix('#5A3A2A', '#FFD98A', lit)} stroke={LN} strokeWidth={3} />
    <rect x={-40} y={-120} width={80} height={120} rx={38} fill={mix('#5A3A2A', '#FFB04A', lit * 0.8)} stroke={LN} strokeWidth={4} />
    {lit > 0 && <><Glow x={185} y={-460} r={260} color="#FFB04A" o={0.5 * lit} /><Glow x={0} y={-60} r={240} color="#FFB04A" o={0.35 * lit} /></>}
  </g>
);
/** a mud and palm-frond hut (arish) */
export const Arish: React.FC<{ x: number; y: number; s?: number; lit?: number; seed?: number; door?: boolean }> = ({ x, y, s = 1, lit = 0, seed = 1, door = true }) => {
  const w = 360 + rnd(seed) * 120, h = 230 + rnd(seed + 1) * 50;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill="#B98A5E" stroke={LN} strokeWidth={5} />
      {Array.from({ length: Math.floor(w / 22) }, (_, i) => <path key={i} d={`M${-w / 2 + 11 + i * 22},${-h + 6} L${-w / 2 + 11 + i * 22},-6`} stroke="#9A6E46" strokeWidth={5} />)}
      <path d={`M${-w / 2 - 30},${-h} L${w / 2 + 30},${-h} L${w / 2},${-h - 60} L${-w / 2},${-h - 60} Z`} fill="#8A6A3A" stroke={LN} strokeWidth={5} />
      {Array.from({ length: 10 }, (_, i) => <path key={'r' + i} d={`M${-w / 2 + i * (w / 9)},${-h - 60} l-14,62`} stroke="#6A4A26" strokeWidth={4} />)}
      {door && <rect x={-46} y={-140} width={92} height={140} fill={mix('#4A3020', '#FFB04A', lit * 0.7)} stroke={LN} strokeWidth={4} />}
      {lit > 0 && <Glow x={0} y={-70} r={260} color="#FFB04A" o={0.35 * lit} />}
    </g>
  );
};

// ---------- the woman ----------
/** Umm al-Duwais. stage: 0 beauty (hem to the ground), hooves 0..1 (hem lifts, hooves show), blade 0..1 (sickle out of the
 *  right sleeve), old 0..1 (turns into the crone), o opacity, smile. Drawn as a puppet with no legs over a long abaya. */
export const Duwais: React.FC<{ x: number; y: number; f: number; s?: number; hooves?: number; blade?: number; old?: number; o?: number; scream?: number; dir?: 1 | -1 }> = ({ x, y, f, s = 1, hooves = 0, blade = 0, old = 0, o = 1, scream = 0, dir = 1 }) => {
  const look = old > 0.5 ? UC.crone : UC.duwais;
  const pose = old > 0.5
    ? { ...EMO.shocked, open: 0.6 + scream * 0.4 + Math.sin(f / 3) * 0.1 * scream, browIn: 10, tremble: 0.6, ...G.behind, ...(blade > 0 ? { rhx: 160, rhy: -330 } : {}) }
    : { ...EMO.warm, smile: 0.7, lids: 0.28, blink: 0, headTilt: 6 + Math.sin(f / 50) * 3, eyeX: 3 * dir, ...G.clasp, ...(blade > 0 ? { rhx: 70 + blade * 90, rhy: -230 - blade * 100 } : {}) };
  const hem = -hooves * 70; // hem lifts to show what is under it
  const sway = Math.sin(f / 40) * 4;
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 36) * 3}) scale(${s * dir},${s})`} opacity={o}>
      {/* hooves */}
      {hooves > 0 && [-36, 36].map((hx, i) => <g key={i} transform={`translate(${hx},0)`}>
        <path d="M-22,-90 L22,-90 L30,-24 L-30,-24 Z" fill="#5A4A40" stroke={LN} strokeWidth={4} />
        <path d="M-34,-26 L34,-26 L38,0 L-38,0 Z" fill="#2A2020" stroke={LN} strokeWidth={4} />
        <path d="M0,-24 L0,0" stroke="#6A5A50" strokeWidth={4} />
      </g>)}
      {/* the long abaya */}
      <path d={`M-58,-250 C-80,-140 ${-96 + sway},-40 ${-104 + sway},${hem} Q0,${hem + 16} ${104 + sway},${hem} C${96 + sway},-40 80,-140 58,-250 Z`} fill="#0E0C14" stroke={LN} strokeWidth={5} />
      <path d={`M40,-240 C60,-130 ${74 + sway},-40 ${80 + sway},${hem - 4}`} stroke="#2A2638" strokeWidth={10} fill="none" />
      <Puppet look={look} pose={pose} x={0} y={0} s={1} frame={f} legs={false} shadow={false} />
      {/* sickle */}
      {blade > 0 && <g transform={`translate(${old > 0.5 ? 160 : 70 + blade * 90},${old > 0.5 ? -330 : -230 - blade * 100}) rotate(${-30 + blade * 20})`} opacity={blade}>
        <rect x={-10} y={-10} width={20} height={70} fill="#4A3020" stroke={LN} strokeWidth={3} />
        <path d="M0,-6 C-10,-150 120,-230 220,-150 C150,-180 40,-130 22,-6 Z" fill="#C9D2DC" stroke={LN} strokeWidth={4} />
        <path d="M30,-60 C60,-150 150,-180 205,-150" stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.6 + Math.sin(f / 4) * 0.3} />
      </g>}
    </g>
  );
};
/** a hoof print in sand */
export const HoofPrint: React.FC<{ x: number; y: number; s?: number; o?: number; rot?: number; wet?: boolean }> = ({ x, y, s = 1, o = 1, rot = 0, wet }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-34,10 C-40,-30 -16,-50 0,-50 C16,-50 40,-30 34,10 C20,4 10,-6 0,-6 C-10,-6 -20,4 -34,10 Z" fill={wet ? '#6A5A48' : '#A88A5E'} stroke={wet ? '#4A3E30' : '#7E6440'} strokeWidth={3} />
    <path d="M0,-44 L0,-8" stroke={wet ? '#4A3E30' : '#7E6440'} strokeWidth={4} />
  </g>
);
/** a line of hoof prints from (x0,y0), n steps, step dx; t 0..1 how many show */
export const Prints: React.FC<{ x0: number; y0: number; n?: number; dx?: number; dy?: number; t?: number; s?: number; wet?: boolean }> = ({ x0, y0, n = 9, dx = 210, dy = 0, t = 1, s = 1, wet = true }) => (
  <g>{Array.from({ length: n }, (_, i) => <HoofPrint key={i} x={x0 + i * dx} y={y0 + i * dy + (i % 2 ? -26 : 26)} s={s} rot={90} o={clamp(t * n - i)} wet={wet} />)}</g>
);
/** incense burner (mabkhara) with smoke */
export const Burner: React.FC<{ x: number; y: number; s?: number; f: number; lit?: number }> = ({ x, y, s = 1, f, lit = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-70,0 L70,0 L50,-40 L-50,-40 Z" fill="#8A5A2E" stroke={LN} strokeWidth={4} />
    <path d="M-40,-40 L40,-40 L60,-130 L-60,-130 Z" fill="#B8803E" stroke={LN} strokeWidth={4} />
    <path d="M-70,-130 L70,-130 L60,-160 L-60,-160 Z" fill="#D9A050" stroke={LN} strokeWidth={4} />
    {[-30, 0, 30].map((cx, i) => <circle key={i} cx={cx} cy={-150} r={10} fill={mix('#3A2A20', '#FF7A2A', lit * (0.6 + Math.sin(f / 4 + i) * 0.4))} />)}
    {lit > 0 && <><Glow x={0} y={-160} r={140} color="#FF8A3A" o={0.4 * lit} />{[0, 1].map((i) => <path key={i} d={`M${i * 20 - 10},-170 C${-40 + Math.sin(f / 12 + i) * 30},-260 ${40 + Math.sin(f / 15 + i) * 30},-340 ${Math.sin(f / 10 + i) * 50},-460`} stroke="#E9E2F2" strokeWidth={16} fill="none" opacity={0.4 * lit} strokeLinecap="round" />)}</>}
  </g>
);
/** coffee pot (dallah) */
export const Dallah: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-50,0 C-70,-60 -40,-110 -20,-130 L20,-130 C40,-110 70,-60 50,0 Z" fill="#D9A050" stroke={LN} strokeWidth={4} />
    <path d="M-20,-130 L-30,-170 L30,-170 L20,-130 Z" fill="#E8B84A" stroke={LN} strokeWidth={4} />
    <path d="M0,-170 L0,-200" stroke={LN} strokeWidth={6} /><circle cx={0} cy={-204} r={9} fill="#E8B84A" stroke={LN} strokeWidth={3} />
    <path d="M-50,-60 C-110,-80 -120,-150 -150,-170" stroke="#D9A050" strokeWidth={14} fill="none" />
    <path d="M50,-30 C90,-40 90,-100 40,-110" stroke="#B8803E" strokeWidth={10} fill="none" />
  </g>
);
/** a frame drum */
export const Drum: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 1 }) => (
  <g transform={`translate(${x},${y + Math.abs(Math.sin(f / 4 + seed)) * -10}) rotate(${-20 + Math.sin(f / 5 + seed) * 6}) scale(${s})`}>
    <ellipse rx={80} ry={80} fill="#E9D7AE" stroke="#7A4B2E" strokeWidth={12} />
    <ellipse rx={56} ry={56} fill="none" stroke="#D2BC8C" strokeWidth={3} />
  </g>
);
/** the sickle alone, as an object */
export const Sickle: React.FC<{ x: number; y: number; s?: number; rot?: number; f?: number }> = ({ x, y, s = 1, rot = 0, f = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-14} y={-10} width={28} height={140} rx={8} fill="#6A4630" stroke={LN} strokeWidth={4} />
    <path d="M0,-6 C-20,-260 220,-380 380,-240 C250,-300 70,-210 34,-6 Z" fill="#C9D2DC" stroke={LN} strokeWidth={5} />
    <path d="M50,-100 C100,-250 260,-300 360,-245" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.5 + Math.sin(f / 6) * 0.3} />
  </g>
);
