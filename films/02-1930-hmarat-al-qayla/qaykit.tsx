// Hmarat al-Qayla: this story's cast and sets, drawn in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// The noon village on the Qatar coast, the old dry well, the wooden door with its bar and bright crack, heat haze,
// the creature (the black figure of duwkit's Duwais with hooves, no blade), child and hoof prints, the modern villa.
import React from 'react';
import { clamp, mix } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN } from './gulfkit';
import { Duwais } from './duwkit';

// ---------- cast ----------
const SKIN = ['#C98A62', '#B87D55', '#A8704C', '#D49A70', '#8E5B40'];
export const QC: Record<string, Look> = {
  maryam: { skin: '#C98A62', hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: '#2E8A7A', bottom: '#D9A441', hat: 'scarf', hatColor: '#1E3A3A', child: true, eye: '#3A2414', seed: 5 },
  jassim: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, eye: '#3A2414', seed: 9 },
  sheikha: { skin: '#A8704C', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#5A2E4A', bottom: '#2A1E2E', hat: 'scarf', hatColor: '#15121C', eye: '#3A2414', seed: 14 },
  ummsalem: { skin: '#9A6446', hair: 'long', hairColor: '#C9C4BA', outfit: 'dress', top: '#2E4A5E', bottom: '#1E1A26', hat: 'scarf', hatColor: '#1A2430', seed: 18 },
  father: { skin: '#8E5B40', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E2D6BC', trim: '#CDBF9F', bottom: '#E2D6BC', hat: 'massar', hatColor: '#D9C7A0', beard: true, mustache: true, seed: 22 },
  oldmaryam: { skin: '#A8704C', hair: 'long', hairColor: '#C9C4BA', outfit: 'dress', top: '#2E6B5A', bottom: '#1E2A26', hat: 'scarf', hatColor: '#15121C', glasses: true, seed: 26 },
  oldjassim: { skin: '#A8704C', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#EDEAE2', beard: true, mustache: true, seed: 30 },
  kid1: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#3A6AB0', trim: '#2A4A80', bottom: '#2A3040', hat: 'none', child: true, seed: 34 },
  kid2: { skin: '#D49A70', hair: 'bob', hairColor: '#1A1210', outfit: 'girl', top: '#E0607A', bottom: '#F4E0E6', hat: 'none', child: true, seed: 38 },
  scholar: { skin: '#B87D55', hair: 'short', hairColor: '#3A2A22', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#EDEAE2', glasses: true, mustache: true, seed: 42 },
  oldman: { skin: '#9A6446', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#E9E2D2', trim: '#D9CFB8', bottom: '#E9E2D2', hat: 'massar', hatColor: '#E2DCCD', beard: true, mustache: true, seed: 46 },
};
/** village women (mothers) */
export const mom = (i: number): Look => ({ skin: SKIN[(i + 2) % SKIN.length], hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: ['#2A2430', '#5A2E4A', '#2E4A5E', '#3A2A3A'][i % 4], bottom: '#1E1A26', hat: 'scarf', hatColor: ['#15121C', '#2A1E2E', '#1A2430'][i % 3], seed: 80 + i });
/** village children */
export const kid = (i: number): Look => (i % 2
  ? { skin: SKIN[i % SKIN.length], hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: ['#2E8A7A', '#C9603A', '#6A4AA0'][i % 3], bottom: '#D9A441', hat: 'none', child: true, seed: 90 + i }
  : { skin: SKIN[i % SKIN.length], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 90 + i });

// ---------- the creature ----------
const VY = -424; // top of the face veil, in the figure's own units
/** Hmarat al-Qayla: the tall black figure with hooves under the hem (duwkit's Duwais drawn with hooves, no blade).
 *  haze 0..1 makes her waver and fade like a mirage; stomp 0..1 lifts and drops one hoof (dust at the drop). */
export const Hmara: React.FC<{ x: number; y: number; f: number; s?: number; hooves?: number; haze?: number; o?: number; dir?: 1 | -1; stomp?: number }> = ({ x, y, f, s = 1, hooves = 1, haze = 0, o = 1, dir = -1, stomp = 0 }) => {
  const wob = haze * Math.sin(f / 5) * 0.06, op = o * (1 - haze * (0.35 + Math.sin(f / 7) * 0.12));
  const lift = stomp > 0 && stomp < 0.5 ? Math.sin(stomp * 2 * Math.PI) * 30 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${1 + wob},${1 - wob * 0.5}) translate(${haze * Math.sin(f / 9) * 18},${-lift})`}>
      <Duwais x={0} y={0} f={f} s={s} hooves={hooves} o={op} dir={dir} />
      {/* face veil: only the eyes show */}
      <g transform={`scale(${s * dir},${s}) translate(0,${Math.sin(f / 36) * 3})`} opacity={op}>
        <path d={`M-60,${VY} Q0,${VY + 14} 60,${VY} C62,${VY + 34} 36,${VY + 58} 0,${VY + 64} C-36,${VY + 58} -62,${VY + 34} -60,${VY} Z`} fill="#0B0910" stroke={LN} strokeWidth={3} />
      </g>
      {stomp > 0.5 && <g opacity={1 - (stomp - 0.5) * 2}>{Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI, r = 60 + (stomp - 0.5) * 2 * 220; return <circle key={i} cx={Math.cos(a) * r * s} cy={lift - Math.sin(a) * r * 0.35 * s} r={18 * s} fill="#D9B77E" opacity={0.7} />; })}</g>}
    </g>
  );
};

// ---------- noon village ----------
/** heat haze: thin bright wavy bands rising over hot ground */
export const Haze: React.FC<{ f: number; y?: number; w?: number; n?: number; o?: number }> = ({ f, y = 0, w = 3000, n = 9, o = 0.5 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => {
    const yy = y - ((i * 90 + f * 1.6) % (n * 90));
    const pts = Array.from({ length: 31 }, (_, j) => { const xx = -w + (j * 2 * w) / 30; return `${xx},${yy + Math.sin(j * 0.9 + f / 8 + i) * 10}`; }).join(' ');
    return <polyline key={i} points={pts} fill="none" stroke="#FFF6DA" strokeWidth={10} opacity={0.25 * (1 - ((i * 90 + f * 1.6) % (n * 90)) / (n * 90))} />;
  })}</g>
);
/** a big white noon sun with rays */
export const Sun: React.FC<{ x: number; y: number; r?: number; f: number }> = ({ x, y, r = 140, f }) => (
  <g transform={`translate(${x},${y})`}>
    <Glow x={0} y={0} r={r * 6} color="#FFF2C0" o={0.5} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0,${-r * 1.25} L${r * 0.12},${-r * 1.6 - Math.sin(f / 6 + i) * 20} L${-r * 0.12},${-r * 1.6 - Math.sin(f / 6 + i) * 20} Z`} fill="#FFE07A" transform={`rotate(${i * 30 + f * 0.2})`} />)}
    <circle r={r} fill="#FFF8DC" stroke="#FFD24A" strokeWidth={10} />
  </g>
);
/** a coral-stone wall with a wooden door; open 0..1 swings it; bar on it */
export const StreetDoor: React.FC<{ x: number; y: number; s?: number; open?: number; knock?: number; color?: string }> = ({ x, y, s = 1, open = 0, knock = 0, color = '#E2C9A0' }) => (
  <g transform={`translate(${x + knock * 4},${y}) scale(${s})`}>
    <rect x={-300} y={-420} width={600} height={420} fill={color} stroke={LN} strokeWidth={5} />
    <rect x={240} y={-420} width={60} height={420} fill={mix(color, '#1a0f2e', 0.16)} />
    <rect x={-110} y={-300} width={220} height={300} fill="#1A1210" />
    <g transform={`translate(-110,0) scale(${1 - open * 0.8},1)`}><rect x={0} y={-300} width={220} height={300} fill="#7A4A2A" stroke={LN} strokeWidth={5} />{[1, 2, 3].map((i) => <path key={i} d={`M${i * 55},-300 L${i * 55},0`} stroke="#5A3420" strokeWidth={4} />)}<circle cx={190} cy={-150} r={10} fill="#C9A46A" /></g>
  </g>
);

// ---------- inside the house ----------
/** the house door from inside: planks, the wooden bar (bar 1 in place, 0 on the floor), the bright crack at the edge,
 *  shadow 0..1 (a shadow crosses the crack), shake (pixels), open 0..1 (light floods in) */
export const InDoor: React.FC<{ x: number; y: number; s?: number; f: number; bar?: number; shadow?: number; shake?: number; open?: number; hoof?: number }> = ({ x, y, s = 1, f, bar = 1, shadow = 0, shake = 0, open = 0, hoof = 0 }) => {
  const jx = shake * Math.sin(f * 2.3), jy = shake * 0.4 * Math.cos(f * 3.1);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-260} y={-620} width={520} height={620} fill="#2A1A12" stroke={LN} strokeWidth={6} />
      {open > 0 && <g><rect x={-240} y={-600} width={480} height={600} fill="#FFF6DA" /><Glow x={0} y={-300} r={700} color="#FFF2C0" o={0.6 * open} /></g>}
      <g transform={`translate(${-240 + jx},${jy}) scale(${1 - open * 0.75},1)`}>
        <rect x={0} y={-600} width={460} height={600} fill="#8A5A34" stroke={LN} strokeWidth={6} />
        {[1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 92},-600 L${i * 92},0`} stroke="#6A4226" strokeWidth={6} />)}
        <path d="M6,-596 L6,-4" stroke="#B07A4E" strokeWidth={6} />
        {[-480, -120].map((yy, i) => <rect key={i} x={10} y={yy} width={440} height={26} fill="#6A4226" stroke={LN} strokeWidth={3} />)}
      </g>
      {/* the crack of light */}
      {open < 0.5 && <g><rect x={218 + jx} y={-596} width={14} height={592} fill={mix('#FFF6DA', '#3A2A20', shadow)} /><Glow x={226} y={-300} r={300} ry={700} color="#FFF2C0" o={0.35 * (1 - shadow)} /></g>}
      {hoof > 0 && open < 0.5 && <g opacity={hoof}><rect x={214} y={-60} width={22} height={56} fill="#1A1210" /></g>}
      {/* the bar */}
      <g transform={bar >= 1 ? `translate(${jx},${-300 + jy})` : `translate(${-60 + (1 - bar) * 30},${-20}) rotate(${(1 - bar) * 8})`}>
        <rect x={-300} y={-22} width={600} height={44} fill="#5A3A22" stroke={LN} strokeWidth={5} />
        <path d="M-296,-16 L296,-16" stroke="#8A5A34" strokeWidth={5} />
      </g>
      {bar >= 1 && [-280, 280].map((bx, i) => <rect key={i} x={bx - 20} y={-340} width={40} height={80} fill="#3A2416" stroke={LN} strokeWidth={4} />)}
    </g>
  );
};
/** a palm-frond mat, a pillow and a clay water jar */
export const Mat: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 700 }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-w / 2} y={-14} width={w} height={36} rx={8} fill="#C9A46A" stroke={LN} strokeWidth={4} />
    {Array.from({ length: Math.floor(w / 40) }, (_, i) => <path key={i} d={`M${-w / 2 + 20 + i * 40},-12 L${-w / 2 + 20 + i * 40},20`} stroke="#A8844A" strokeWidth={4} />)}
  </g>
);
export const Jar: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-50,-170 L50,-170 L56,-150 C110,-120 120,-40 70,0 L-70,0 C-120,-40 -110,-120 -56,-150 Z" fill="#B8643A" stroke={LN} strokeWidth={5} />
    <path d="M40,-140 C80,-110 86,-50 50,-10" stroke="#8A4426" strokeWidth={10} fill="none" />
    <ellipse cx={0} cy={-170} rx={50} ry={12} fill="#5A2A16" />
  </g>
);

// ---------- the well ----------
/** the old dry well on its rise: a round stone rim with a wooden frame and pulley; seen from the side */
export const Well: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-230,0 L-230,-170 Q0,-210 230,-170 L230,0 Q0,40 -230,0 Z" fill="#C9AE84" stroke={LN} strokeWidth={6} />
    {[0, 1, 2].map((r) => Array.from({ length: 6 }, (_, i) => <path key={r + '-' + i} d={`M${-230 + i * 80 + (r % 2) * 40},${-170 + r * 56} l0,56`} stroke="#A88A62" strokeWidth={4} />))}
    {[1, 2].map((r) => <path key={r} d={`M-230,${-170 + r * 56} Q0,${-210 + r * 56} 230,${-170 + r * 56}`} stroke="#A88A62" strokeWidth={4} fill="none" />)}
    <ellipse cx={0} cy={-172} rx={230} ry={38} fill="#D9C29A" stroke={LN} strokeWidth={6} />
    <ellipse cx={0} cy={-170} rx={180} ry={26} fill="#120C08" />
    <rect x={-190} y={-480} width={22} height={310} fill="#6A4630" stroke={LN} strokeWidth={4} />
    <rect x={168} y={-480} width={22} height={310} fill="#6A4630" stroke={LN} strokeWidth={4} />
    <rect x={-210} y={-500} width={420} height={26} fill="#7A5236" stroke={LN} strokeWidth={4} />
    <g transform={`translate(0,-470) rotate(${Math.sin(f / 30) * 6})`}><circle r={30} fill="#5A3A22" stroke={LN} strokeWidth={4} /><path d={`M0,0 L${Math.sin(f / 25) * 6},150`} stroke="#B89A6A" strokeWidth={5} /></g>
  </g>
);
/** looking down into the dry well: dark rings, a falling pebble (drop 0..1) */
export const WellMouth: React.FC<{ f: number; drop?: number }> = ({ f, drop = 0 }) => (
  <g>
    <rect x={-1600} y={-1200} width={3200} height={2400} fill="#C9AE84" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-1600 + i * 240},-1200 l60,2400`} stroke="#B8986C" strokeWidth={6} />)}
    {[520, 420, 320, 230, 150, 90].map((r, i) => <ellipse key={i} cx={0} cy={-260} rx={r} ry={r * 0.8} fill={mix('#3A2A1A', '#020102', i / 5)} stroke={i === 0 ? LN : 'none'} strokeWidth={10} />)}
    {drop > 0 && drop < 1 && <circle cx={Math.sin(f / 9) * 10} cy={-260 - 300 * (1 - drop) * (1 - drop) + 300 * drop * 0} r={34 * (1 - drop * 0.85)} fill="#9A8A70" stroke={LN} strokeWidth={4} />}
  </g>
);

// ---------- prints ----------
/** a small bare footprint */
export const FootPrint: React.FC<{ x: number; y: number; s?: number; o?: number; rot?: number; left?: boolean }> = ({ x, y, s = 1, o = 1, rot = 0, left }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${left ? -s : s},${s})`} opacity={o} fill="#A88A5E" stroke="#7E6440" strokeWidth={3}>
    <ellipse cx={0} cy={0} rx={22} ry={40} />
    {[-14, -4, 6, 15].map((tx, i) => <circle key={i} cx={tx} cy={-50 + Math.abs(tx) * 0.4} r={6 - i * 0.6} />)}
  </g>
);
/** child's footprints with hoof prints beside them, from x0 toward +x; t 0..1 how far they show */
export const Tracks: React.FC<{ x0: number; y0: number; n?: number; dx?: number; t?: number; s?: number; hooves?: boolean; feet?: boolean }> = ({ x0, y0, n = 8, dx = 200, t = 1, s = 1, hooves = true, feet = true }) => (
  <g>{Array.from({ length: n }, (_, i) => <g key={i}>
    {feet && <FootPrint x={x0 + i * dx} y={y0 + (i % 2 ? -18 : 18) * s} s={s * 0.8} rot={90} left={i % 2 === 1} o={clamp(t * n - i)} />}
    {hooves && <g transform={`translate(${x0 + i * dx + dx * 0.4},${y0 - 90 * s + (i % 2 ? -14 : 14) * s}) rotate(90) scale(${s})`} opacity={clamp(t * n - i - 0.3)}><path d="M-34,10 C-40,-30 -16,-50 0,-50 C16,-50 40,-30 34,10 C20,4 10,-6 0,-6 C-10,-6 -20,4 -34,10 Z" fill="#8A6A44" stroke="#5E4628" strokeWidth={3} /><path d="M0,-44 L0,-8" stroke="#5E4628" strokeWidth={4} /></g>}
  </g>)}</g>
);

// ---------- legend extras ----------
/** a black dog silhouette trotting */
export const Dog: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 1 }) => {
  const b = Math.sin(f / 4 + seed) * 6, l = Math.sin(f / 4 + seed) * 16;
  return (
    <g transform={`translate(${x},${y + b * 0.3}) scale(${s})`} fill="#0E0C14" stroke={LN} strokeWidth={3}>
      <path d="M-110,-110 C-60,-140 60,-140 100,-120 L140,-170 L150,-130 L170,-120 L150,-95 L110,-90 C90,-60 -80,-60 -110,-80 C-140,-90 -170,-120 -180,-150 C-150,-120 -130,-112 -110,-110 Z" />
      {[[-80, l], [-50, -l], [60, -l], [90, l]].map(([lx, ll], i) => <path key={i} d={`M${lx},-72 L${lx + (ll as number) * 0.6},0`} strokeWidth={14} stroke="#0E0C14" />)}
      <circle cx={140} cy={-140} r={5} fill="#E0321E" stroke="none" />
    </g>
  );
};

// ---------- now ----------
/** a modern villa front: cream walls, glass, an air conditioner, a camera doorbell by the door */
export const Villa: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; open?: number }> = ({ x, y, s = 1, f, seed = 1, open = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-520} y={-560} width={1040} height={560} fill="#F0E6D2" stroke={LN} strokeWidth={6} />
    <rect x={420} y={-560} width={100} height={560} fill="#D9CDB4" />
    <rect x={-540} y={-600} width={1080} height={50} fill="#C9B898" stroke={LN} strokeWidth={5} />
    {[-400, 140].map((wx, i) => <g key={i}><rect x={wx} y={-470} width={240} height={200} fill="#7AB8D0" stroke={LN} strokeWidth={5} /><path d={`M${wx + 30},-460 l60,180`} stroke="#CFEAF4" strokeWidth={10} /></g>)}
    <g transform="translate(330,-260)"><rect x={-70} y={-50} width={140} height={100} fill="#E8E8EC" stroke={LN} strokeWidth={4} /><circle cx={0} cy={0} r={34} fill="#B8BCC4" stroke={LN} strokeWidth={3} /><g transform={`rotate(${f * 12})`}>{[0, 1, 2].map((k) => <path key={k} d="M0,0 L28,-8 L26,8 Z" fill="#8A8E96" transform={`rotate(${k * 120})`} />)}</g></g>
    <rect x={-120} y={-330} width={200} height={330} fill="#1A1210" />
    <g transform={`translate(-120,0) scale(${1 - open * 0.8},1)`}><rect x={0} y={-330} width={200} height={330} fill="#6A3A22" stroke={LN} strokeWidth={5} /><rect x={20} y={-300} width={160} height={120} fill="#5A3020" /><circle cx={175} cy={-160} r={9} fill="#E2C070" /></g>
    <g transform="translate(130,-180)"><rect x={-16} y={-30} width={32} height={60} rx={8} fill="#2A2A30" stroke={LN} strokeWidth={3} /><circle cx={0} cy={-12} r={8} fill="#3A6AB0" /><circle cx={0} cy={14} r={6} fill={`rgba(255,255,255,${0.4 + Math.sin(f / 10 + seed) * 0.3})`} /></g>
  </g>
);
/** the doorbell camera screen: the empty doorstep in a fish-eye frame, a clock reading noon; prints 0..1 on the step */
export const CamScreen: React.FC<{ f: number; prints?: number }> = ({ f, prints = 0 }) => (
  <g>
    <rect x={-560} y={-900} width={1120} height={760} rx={50} fill="#1A1A20" stroke={LN} strokeWidth={10} />
    <rect x={-510} y={-850} width={1020} height={600} rx={20} fill="#C8C0B0" />
    <path d="M-510,-450 Q0,-520 510,-450 L510,-250 L-510,-250 Z" fill="#A8A090" />
    <rect x={-510} y={-850} width={1020} height={600} rx={20} fill="#3A5A7A" opacity={0.18 + Math.sin(f / 3) * 0.02} />
    {prints > 0 && [[-60, -340], [70, -320]].map(([px, py], i) => <g key={i} transform={`translate(${px},${py}) scale(0.7)`} opacity={clamp(prints * 2 - i)}><path d="M-34,10 C-40,-30 -16,-50 0,-50 C16,-50 40,-30 34,10 C20,4 10,-6 0,-6 C-10,-6 -20,4 -34,10 Z" fill="#6A5A48" /></g>)}
    <circle cx={-450} cy={-800} r={14} fill="#E0321E" opacity={0.5 + Math.sin(f / 5) * 0.5} />
    <text x={-420} y={-788} fontFamily="Fraunces" fontWeight={700} fontSize={40} fill="#FFFFFF">LIVE</text>
    <text x={460} y={-788} textAnchor="end" fontFamily="Fraunces" fontWeight={700} fontSize={40} fill="#FFFFFF">12:41 PM</text>
    <text x={0} y={-180} textAnchor="middle" fontFamily="Fraunces" fontWeight={700} fontSize={44} fill="#B8BCC4">FRONT DOOR</text>
  </g>
);
