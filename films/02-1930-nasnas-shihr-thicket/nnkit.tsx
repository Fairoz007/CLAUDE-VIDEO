// The Nasnas: this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// Cast: Salim (14), his mother, uncle Ali, the old guide Bu Khamis (and as a boy), hunters, cameleers, al-Jahiz, a lame shepherd,
// old Salim and his grandson. Sets: the thicket (arak and tamarisk clumps that sway and shake), the nasnas (a dark half figure:
// half a head, one shining eye, one arm, one leg, hopping), one-footed tracks (a line or a ring), sand puffs, a pole torch,
// frankincense trees, sacks and the white piece of frankincense, the white town of al-Shihr with its fort, market stalls,
// ruined pillars, a small wooden box, a frankincense shop, and a map of south Arabia (Dhofar to al-Shihr).
import React from 'react';
import { clamp, frac, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN } from './gulfkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);

// ---------- cast ----------
export const NC: Record<string, Look> = {
  salim: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E9E2D2', trim: '#D9CFB8', bottom: '#E9E2D2', hat: 'massar', hatColor: '#2E6B8A', child: true, eye: '#3A2414', seed: 11 },
  mother: { skin: '#A8704C', hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: '#2E4A6A', bottom: '#22344E', hat: 'scarf', hatColor: '#1E2A3A', eye: '#3A2414', seed: 21 },
  ali: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#D9CFB8', trim: '#C7BCA4', bottom: '#D9CFB8', hat: 'massar', hatColor: '#C84A4A', beard: true, mustache: true, eye: '#3A2414', seed: 13 },
  bukhamis: { skin: '#9A6446', hair: 'short', hairColor: '#E2DED6', outfit: 'coat', top: '#7A5A3A', trim: '#5A4028', bottom: '#E9E2D2', hat: 'massar', hatColor: '#E9E2D2', beard: true, mustache: true, eye: '#3A2414', seed: 14 },
  youngkhamis: { skin: '#9A6446', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E2D6BC', trim: '#C7BCA4', bottom: '#E2D6BC', hat: 'massar', hatColor: '#8A6A2A', child: true, eye: '#3A2414', seed: 15 },
  hunter: { skin: '#8E5B40', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#5A4A3A', trim: '#3A2E22', bottom: '#C7BCA4', hat: 'massar', hatColor: '#3A2E22', beard: true, mustache: true, eye: '#2A1410', seed: 16 },
  hunter2: { skin: '#B07550', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#6A5A44', trim: '#4A3E2E', bottom: '#D9CFB8', hat: 'massar', hatColor: '#7A2E2A', mustache: true, eye: '#2A1410', seed: 17 },
  jahiz: { skin: '#8E5B40', hair: 'short', hairColor: '#3A2A22', outfit: 'coat', top: '#3A4A3A', trim: '#2A3A2A', bottom: '#E9E2D2', hat: 'pagri', hatColor: '#EDEAE2', beard: true, mustache: true, eye: '#2A1410', seed: 18 },
  shepherd: { skin: '#8E5B40', hair: 'short', hairColor: '#B8B4AC', outfit: 'coat', top: '#8A7A5A', trim: '#6A5A3A', bottom: '#8A7A5A', hat: 'massar', hatColor: '#6A5A3A', beard: true, mustache: true, eye: '#2A1410', seed: 19 },
  rich: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#7A2E3A', trim: '#D9A441', bottom: '#F4F0E6', hat: 'pagri', hatColor: '#D9A441', mustache: true, eye: '#2A1410', seed: 20 },
  oldsalim: { skin: '#B07550', hair: 'short', hairColor: '#E2DED6', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#2E6B8A', beard: true, mustache: true, glasses: true, eye: '#3A2414', seed: 41 },
  grandson: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'massar', hatColor: '#6A4AA0', mustache: true, eye: '#3A2414', seed: 44 },
  gkid: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E6DCC6', bottom: '#F4F0E6', hat: 'none', child: true, seed: 46 },
  gkid2: { skin: '#D49A70', hair: 'braids', hairColor: '#1A1210', outfit: 'girl', top: '#C9603A', bottom: '#D9A441', hat: 'scarf', hatColor: '#6A2A1A', child: true, seed: 47 },
  sorcerer: { skin: '#7A4E36', hair: 'short', hairColor: '#0E0A10', outfit: 'coat', top: '#2A1A3A', trim: '#6A3A8A', bottom: '#1A1226', hat: 'pagri', hatColor: '#3A1A4A', beard: true, mustache: true, eye: '#C9A030', seed: 23 },
};

// ---------- the thicket ----------
/** a dense band of arak and tamarisk clumps on twisted trunks; sway in the wind, shake 0..1 rattles the leaves (something inside) */
export const Thicket: React.FC<{ x: number; y: number; w?: number; s?: number; f: number; dark?: number; shake?: number; seed?: number; h?: number }> = ({ x, y, w = 2400, s = 1, f, dark = 0, shake = 0, seed = 1, h = 1 }) => {
  const n = Math.max(3, Math.round(w / 260));
  const leaf = mix('#4E6A3A', '#0e0a1e', dark), leafD = dk(leaf, 0.35), leafL = lt(leaf, 0.18), trunk = mix('#5A3E2A', '#0e0a1e', dark);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({ length: n }, (_, i) => {
        const cx = -w / 2 + (i + 0.5) * (w / n) + (rnd(seed * 7 + i) - 0.5) * 120;
        const hh = (300 + rnd(seed * 3 + i) * 260) * h;
        const sw = Math.sin(f / 34 + i * 1.3) * 10 + (shake ? Math.sin(f / 2.2 + i) * 16 * shake : 0);
        return <g key={i}>
          <path d={`M${cx - 20},0 C${cx - 40},${-hh * 0.3} ${cx + 30},${-hh * 0.45} ${cx + sw * 0.4},${-hh * 0.6} M${cx + 10},0 C${cx + 60},${-hh * 0.25} ${cx + 90},${-hh * 0.4} ${cx + 120 + sw * 0.4},${-hh * 0.55}`} stroke={trunk} strokeWidth={26} fill="none" strokeLinecap="round" />
          <g transform={`translate(${sw},0)`}>
            {[[-90, 0.62, 170], [80, 0.7, 190], [0, 0.88, 200], [-150, 0.45, 140], [170, 0.5, 150]].map(([dx, hy, r], k) => <ellipse key={k} cx={cx + dx} cy={-hh * hy} rx={r} ry={r * 0.72} fill={k % 2 ? leafD : leaf} stroke={LN} strokeWidth={5} />)}
            <ellipse cx={cx - 20} cy={-hh * 0.92} rx={120} ry={50} fill={leafL} opacity={0.5} />
            {Array.from({ length: 6 }, (_, k) => <path key={'l' + k} d={`M${cx - 160 + k * 60},${-hh * (0.5 + (k % 3) * 0.12)} l${12 + Math.sin(f / 8 + k) * 6},-26`} stroke={leafL} strokeWidth={8} strokeLinecap="round" opacity={0.6} />)}
          </g>
        </g>;
      })}
      <rect x={-w / 2} y={-40} width={w} height={60} fill={mix('#3A2E22', '#0e0a1e', dark)} opacity={0.5} />
    </g>
  );
};

// ---------- the nasnas ----------
/** a dark half figure: half a head with one shining eye, one arm, one leg; hop 0..1 bounces it on its single leg; o opacity.
 *  Never drawn whole or close: a shadow with a faint rim and one eye. dir flips it. */
export const Nasnas: React.FC<{ x: number; y: number; s?: number; f: number; hop?: number; o?: number; dir?: 1 | -1; eye?: number }> = ({ x, y, s = 1, f, hop = 0, o = 1, dir = 1, eye = 1 }) => {
  const hy = -Math.abs(Math.sin(f / 5)) * 110 * hop;
  const sq = hop ? 1 + (Math.abs(Math.sin(f / 5)) < 0.15 ? 0.08 : 0) : 1;
  const body = '#0E0A16', rim = '#5A5078';
  return (
    <g transform={`translate(${x},${y + hy}) scale(${s * dir},${s / sq})`} opacity={o}>
      {/* the missing half: a faint dashed ghost of the other side */}
      <path d="M-10,-820 C-80,-840 -130,-790 -130,-725 C-130,-670 -80,-630 -10,-640 M-10,-600 C-80,-610 -130,-560 -138,-470 L-130,-300 C-120,-260 -70,-240 -10,-250 M-14,-250 L-22,-120 L-14,0 L-74,0" stroke="#9A8AC8" strokeWidth={6} strokeDasharray="18 16" fill="none" opacity={0.45} />
      {/* the leg */}
      <path d={`M10,-260 L18,-120 L10,0 L70,0`} stroke={body} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* half a body: the cut side is the straight edge on the left */}
      <path d="M-10,-600 C60,-610 120,-560 128,-470 L120,-300 C110,-260 60,-240 10,-250 Z" fill={body} stroke={rim} strokeWidth={6} />
      {/* the arm */}
      <path d={`M110,-520 C190,-470 ${210 + Math.sin(f / 9) * 30},-380 ${190 + Math.sin(f / 9) * 30},${-300 + Math.cos(f / 9) * 20}`} stroke={body} strokeWidth={36} strokeLinecap="round" fill="none" />
      <circle cx={190 + Math.sin(f / 9) * 30} cy={-300 + Math.cos(f / 9) * 20} r={24} fill={body} />
      {/* half a head */}
      <path d="M-10,-640 L-10,-820 C60,-840 120,-790 120,-725 C120,-670 70,-630 -10,-640 Z" fill={body} stroke={rim} strokeWidth={6} />
      {/* the one eye */}
      <g opacity={eye}><circle cx={50} cy={-740} r={22} fill="#FFD27A" /><circle cx={54} cy={-740} r={9} fill="#2A1400" /><Glow x={50} y={-740} r={120} color="#FFD27A" o={0.35 + Math.sin(f / 6) * 0.1} /></g>
    </g>
  );
};

/** one shining eye between leaves (close), blink at bl */
export const OneEye: React.FC<{ x: number; y: number; s?: number; f: number; o?: number }> = ({ x, y, s = 1, f, o = 1 }) => {
  const lid = frac(f / 90) > 0.94 ? 0.1 : 1;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={0} rx={70} ry={44 * lid} fill="#FFD27A" />
      <ellipse cx={Math.sin(f / 30) * 12} cy={0} rx={22} ry={30 * lid} fill="#1A0E00" />
      <Glow x={0} y={0} r={260} color="#FFC24A" o={0.4} />
    </g>
  );
};

// ---------- one-footed tracks ----------
/** right footprints only, one after another (a hop each); t 0..1 how many show; ring {cx, cy, rx, ry, laps} lays them round a centre */
export const Hops: React.FC<{ x0?: number; y0?: number; n?: number; dx?: number; dy?: number; t?: number; s?: number; color?: string; ring?: { cx: number; cy: number; rx: number; ry: number; laps?: number } }> = ({ x0 = 0, y0 = 0, n = 10, dx = 300, dy = 0, t = 1, s = 1, color = '#3A3050', ring }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const o = clamp(t * n - i); if (o <= 0) return null;
    let px = x0 + i * dx, py = y0 + i * dy, rot = Math.atan2(dy, dx) * 57.3;
    if (ring) { const a = (i / n) * Math.PI * 2 * (ring.laps ?? 1) + (ring.laps && ring.laps > 1 ? (Math.floor((i / n) * (ring.laps ?? 1)) * 0.25) : 0); px = ring.cx + Math.cos(a) * ring.rx * (1 + Math.floor((i / n) * (ring.laps ?? 1)) * 0.12); py = ring.cy + Math.sin(a) * ring.ry * (1 + Math.floor((i / n) * (ring.laps ?? 1)) * 0.12); rot = a * 57.3 + 90; }
    return <g key={i} transform={`translate(${px},${py}) scale(${s}) rotate(${rot})`} opacity={0.65 * o}>
      <ellipse cx={0} cy={0} rx={38} ry={15} fill={color} /><ellipse cx={-32} cy={-2} rx={13} ry={11} fill={color} />
      {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={40 + k * 1.5} cy={-14 + k * 5} r={5} fill={color} />)}
    </g>;
  })}</g>
);

/** a puff of sand thrown up where something lands; f0 the landing frame */
export const Puff: React.FC<{ x: number; y: number; f: number; f0: number; s?: number; color?: string }> = ({ x, y, f, f0, s = 1, color = '#C9B8A0' }) => {
  const p = clamp((f - f0) / 26); if (p <= 0 || p >= 1) return null;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={(1 - p) * 0.8}>{[-1, -0.4, 0.3, 1].map((d, i) => <circle key={i} cx={d * 60 * (0.4 + p)} cy={-30 - p * 60 * (1 - Math.abs(d) * 0.4)} r={30 + p * 40} fill={color} />)}</g>;
};

// ---------- fire on a pole ----------
export const Torch: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,0 L0,-260" stroke="#5A3E2A" strokeWidth={16} strokeLinecap="round" />
    <path d={`M-22,-260 C-40,-320 ${-10 + Math.sin(f / 3 + seed) * 12},-360 ${Math.sin(f / 4 + seed) * 14},${-420 - Math.abs(Math.sin(f / 5 + seed)) * 30} C14,-350 40,-320 22,-260 Z`} fill="#FF9A2E" stroke={LN} strokeWidth={4} />
    <path d={`M-10,-270 C-14,-310 ${Math.sin(f / 3) * 6},-330 0,-350 C8,-320 14,-300 10,-270 Z`} fill="#FFE07A" />
    <Glow x={0} y={-320} r={260} color="#FF9A3A" o={0.35 + Math.sin(f / 4 + seed) * 0.06} />
  </g>
);

// ---------- frankincense ----------
/** a frankincense tree: short twisted trunk, papery bark, small leaf clusters; tear (0..1) shows white resin drops */
export const LubanTree: React.FC<{ x: number; y: number; s?: number; f: number; tear?: number; seed?: number; dark?: number }> = ({ x, y, s = 1, f, tear = 0, seed = 1, dark = 0 }) => {
  const bark = mix('#B8A48A', '#1a0f2e', dark), leaf = mix('#7A9A4A', '#1a0f2e', dark);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-30,0 C-50,-120 20,-180 -10,-300 M10,0 C40,-90 120,-140 150,-260 M-10,-200 C-80,-250 -140,-300 -180,-360" stroke={LN} strokeWidth={44} fill="none" strokeLinecap="round" />
      <path d="M-30,0 C-50,-120 20,-180 -10,-300 M10,0 C40,-90 120,-140 150,-260 M-10,-200 C-80,-250 -140,-300 -180,-360" stroke={bark} strokeWidth={34} fill="none" strokeLinecap="round" />
      {[[-10, -320], [150, -280], [-180, -380], [60, -360], [-90, -330]].map(([lx, ly], i) => <g key={i} transform={`translate(${lx + Math.sin(f / 30 + i + seed) * 6},${ly})`}><ellipse cx={0} cy={0} rx={90} ry={44} fill={leaf} stroke={LN} strokeWidth={4} /><ellipse cx={-20} cy={-12} rx={40} ry={14} fill={lt(leaf, 0.3)} opacity={0.6} /></g>)}
      {tear > 0 && [[-24, -110], [30, -80], [80, -170], [-10, -230]].map(([tx, ty], i) => <g key={'t' + i} opacity={clamp(tear * 4 - i)}><ellipse cx={tx} cy={ty} rx={12} ry={16} fill="#FFF6E0" stroke="#C9B080" strokeWidth={3} /></g>)}
    </g>
  );
};

/** a sack of frankincense; open shows white lumps at the mouth; empty flattens it */
export const Sack: React.FC<{ x: number; y: number; s?: number; open?: boolean; empty?: number; dark?: number }> = ({ x, y, s = 1, open = false, empty = 0, dark = 0 }) => {
  const c = mix('#C9A87A', '#1a0f2e', dark);
  const h = 200 * (1 - empty * 0.75);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M-100,0 C-120,${-h * 0.5} -90,${-h} -50,${-h - 20} L50,${-h - 20} C90,${-h} 120,${-h * 0.5} 100,0 Z`} fill={c} stroke={LN} strokeWidth={5} />
      <path d={`M60,${-h - 10} C90,${-h * 0.6} 100,${-h * 0.3} 90,0 L100,0 C120,${-h * 0.5} 90,${-h} 50,${-h - 20} Z`} fill={dk(c, 0.25)} />
      {!open && empty < 0.5 && <path d={`M-50,${-h - 20} q50,-40 100,0`} stroke={dk(c, 0.4)} strokeWidth={10} fill="none" />}
      {open && [-30, 0, 30, -12, 16].map((lx, i) => <ellipse key={i} cx={lx} cy={-h - 26 - (i > 2 ? 18 : 0)} rx={20} ry={14} fill="#FFF6E0" stroke="#C9B080" strokeWidth={3} />)}
      <path d={`M-70,${-h * 0.4} l140,0`} stroke={dk(c, 0.15)} strokeWidth={6} opacity={0.6} />
    </g>
  );
};

/** the white piece of frankincense, glowing softly */
export const Luban: React.FC<{ x: number; y: number; s?: number; f: number; glow?: number }> = ({ x, y, s = 1, f, glow = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Glow x={0} y={-30} r={220} color="#FFF2C8" o={(0.3 + Math.sin(f / 10) * 0.08) * glow} />
    <path d="M-60,0 C-80,-40 -40,-80 0,-74 C40,-90 80,-50 62,-10 C50,14 -40,16 -60,0 Z" fill="#FFF6E2" stroke="#9A8A6A" strokeWidth={5} />
    <path d="M-30,-50 C-10,-66 20,-62 34,-48" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9} />
    <ellipse cx={10} cy={-20} rx={18} ry={10} fill="#EADCB8" />
  </g>
);

/** a camel carrying two frankincense sacks (drawn over a Camel at the same x, y, s, dir) */
export const CamelLoad: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; dark?: number }> = ({ x, y, s = 1, dir = 1, dark = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
    <Sack x={-70} y={-200} s={0.62} dark={dark} /><Sack x={60} y={-210} s={0.6} dark={dark} />
    <path d="M-120,-300 C-40,-330 40,-330 120,-300" stroke={mix('#8A2E2A', '#1a0f2e', dark)} strokeWidth={16} fill="none" />
  </g>
);

// ---------- al-Shihr ----------
/** the white town on the sea: flat-roofed white houses with small dark windows, a fort with round towers, a minaret; night dims it */
export const WhiteTown: React.FC<{ y: number; f: number; x0?: number; x1?: number; s?: number; night?: number; seed?: number }> = ({ y, f, x0 = -2400, x1 = 2400, s = 1, night = 0, seed = 3 }) => {
  const wall = mix('#F4EEE2', '#2a2448', night * 0.8), side = dk(wall, 0.18), win = night ? '#FFC66A' : '#3A3040';
  const items: React.ReactNode[] = [];
  let x = x0, i = 0;
  while (x < x1) {
    const w = (160 + rnd(seed * 11 + i) * 160) * s, h = (160 + rnd(seed * 5 + i) * 260) * s;
    if (i === 4) {
      items.push(<g key={'fort'}><rect x={x} y={y - 420 * s} width={460 * s} height={420 * s} fill={mix('#E9DCC4', '#2a2448', night * 0.8)} stroke={LN} strokeWidth={5} />
        {[0, 1].map((k) => <g key={k}><rect x={x - 40 * s + k * 460 * s} y={y - 560 * s} width={120 * s} height={560 * s} fill={mix('#E2D2B4', '#2a2448', night * 0.8)} stroke={LN} strokeWidth={5} />{Array.from({ length: 4 }, (_, j) => <rect key={j} x={x - 40 * s + k * 460 * s + j * 30 * s} y={y - 590 * s} width={18 * s} height={30 * s} fill={mix('#E2D2B4', '#2a2448', night * 0.8)} stroke={LN} strokeWidth={3} />)}</g>)}
        <rect x={x + 200 * s} y={y - 140 * s} width={80 * s} height={140 * s} fill="#5A3E2A" stroke={LN} strokeWidth={4} /></g>);
      x += 560 * s; i++; continue;
    }
    if (i === 8) {
      items.push(<g key={'min'}><rect x={x + 40 * s} y={y - 620 * s} width={70 * s} height={620 * s} fill={wall} stroke={LN} strokeWidth={5} /><path d={`M${x + 30 * s},${y - 620 * s} L${x + 75 * s},${y - 700 * s} L${x + 120 * s},${y - 620 * s} Z`} fill={side} stroke={LN} strokeWidth={4} /></g>);
    }
    items.push(<g key={i}><rect x={x} y={y - h} width={w} height={h} fill={wall} stroke={LN} strokeWidth={5} /><rect x={x + w * 0.8} y={y - h} width={w * 0.2} height={h} fill={side} />
      <rect x={x - 6} y={y - h - 16 * s} width={w + 12} height={16 * s} fill={side} stroke={LN} strokeWidth={3} />
      {Array.from({ length: Math.max(1, Math.floor(h / (120 * s))) }, (_, k) => <rect key={k} x={x + w * 0.3} y={y - h + 50 * s + k * 110 * s} width={w * 0.22} height={44 * s} fill={win} opacity={night ? 0.5 + Math.sin(f / 20 + k + i) * 0.2 : 1} />)}</g>);
    x += w + 10; i++;
  }
  return <g>{items}</g>;
};

/** a market stall: poles, a striped awning, goods on a low table */
export const Stall: React.FC<{ x: number; y: number; s?: number; f: number; c?: string; goods?: 'sacks' | 'cloth' | 'jars' }> = ({ x, y, s = 1, f, c = '#B5473C', goods = 'sacks' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-220,0 L-220,-360 M220,0 L220,-360" stroke="#5A3E2A" strokeWidth={16} />
    <path d={`M-260,-360 L260,-360 L240,${-300 + Math.sin(f / 14) * 6} L-240,${-300 + Math.sin(f / 14 + 1) * 6} Z`} fill={c} stroke={LN} strokeWidth={5} />
    {[-180, -60, 60, 180].map((sx, i) => <path key={i} d={`M${sx},-360 L${sx + 10},-300`} stroke="#F4EEE2" strokeWidth={22} opacity={0.6} />)}
    <rect x={-200} y={-120} width={400} height={30} fill="#7A5A3A" stroke={LN} strokeWidth={4} />
    {goods === 'sacks' && [-120, 0, 120].map((gx, i) => <Sack key={i} x={gx} y={-120} s={0.45} open />)}
    {goods === 'cloth' && [-130, -40, 50, 140].map((gx, i) => <rect key={i} x={gx - 40} y={-200} width={80} height={80} fill={['#2E6B8A', '#D9A441', '#8A2E5A', '#2E8A5A'][i]} stroke={LN} strokeWidth={4} />)}
    {goods === 'jars' && [-120, 0, 120].map((gx, i) => <path key={i} d={`M${gx - 40},-120 C${gx - 60},-180 ${gx - 30},-220 ${gx},-220 C${gx + 30},-220 ${gx + 60},-180 ${gx + 40},-120 Z`} fill="#B86A3A" stroke={LN} strokeWidth={4} />)}
  </g>
);

// ---------- the lost city ----------
export const Pillars: React.FC<{ x: number; y: number; s?: number; sink?: number; dark?: number }> = ({ x, y, s = 1, sink = 0, dark = 0 }) => {
  const c = mix('#D9B887', '#1a0f2e', dark);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-520, -260, 0, 260, 520].map((px, i) => { const h = [620, 420, 700, 300, 560][i] * (1 - sink * 0.5); return <g key={i}><rect x={px - 50} y={-h} width={100} height={h} fill={c} stroke={LN} strokeWidth={5} />{[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${px - 50},${-h * k} L${px + 50},${-h * k}`} stroke={dk(c, 0.2)} strokeWidth={4} />)}{i % 2 === 0 && <rect x={px - 72} y={-h - 30} width={144} height={30} fill={lt(c, 0.15)} stroke={LN} strokeWidth={4} />}</g>; })}
      <path d="M-700,0 C-500,-60 -300,-30 0,-50 C300,-70 500,-20 700,0 Z" fill={mix('#E2BC82', '#1a0f2e', dark)} />
    </g>
  );
};

// ---------- small things ----------
/** a small wooden box; open 0..1 lifts the lid and shows the white frankincense on cloth */
export const Box: React.FC<{ x: number; y: number; s?: number; f: number; open?: number }> = ({ x, y, s = 1, f, open = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-220} y={-160} width={440} height={160} fill="#7A4A2A" stroke={LN} strokeWidth={6} />
    <rect x={-220} y={-160} width={440} height={30} fill="#5A3420" />
    {[-150, 150].map((bx) => <rect key={bx} x={bx - 16} y={-160} width={32} height={160} fill="#C9A46A" stroke={LN} strokeWidth={3} />)}
    {open > 0 && <g><path d="M-200,-160 C-120,-200 120,-200 200,-160 Z" fill="#8A2E2A" /><Luban x={0} y={-170} s={0.9} f={f} glow={open} /></g>}
    <g transform={`translate(0,-160) rotate(${-open * 70} -220 0)`}><rect x={-230} y={-60} width={460} height={60} fill="#8A5A34" stroke={LN} strokeWidth={6} /><circle cx={0} cy={-30} r={14} fill="#C9A46A" stroke={LN} strokeWidth={3} /></g>
  </g>
);

/** old Salim's frankincense shop wall: shelves of jars and open sacks, burners */
export const ShopWall: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-3000} y={-2000} width={6000} height={2060} fill="#C9A47A" /><rect x={-3000} y={-2000} width={6000} height={2060} fill="#8A6A4A" opacity={0.25} />
    {[-760, -460].map((sy) => <rect key={sy} x={-1700} y={sy} width={3400} height={26} fill="#6A4630" stroke={LN} strokeWidth={4} />)}
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-1600 + i * 280},-760 C${-1630 + i * 280},-840 ${-1600 + i * 280},-890 ${-1560 + i * 280},-890 C${-1520 + i * 280},-890 ${-1490 + i * 280},-840 ${-1520 + i * 280},-760 Z`} fill={['#B86A3A', '#2E6B8A', '#D9A441'][i % 3]} stroke={LN} strokeWidth={4} />)}
    {Array.from({ length: 10 }, (_, i) => <rect key={'b' + i} x={-1600 + i * 330} y={-560} width={180} height={100} fill={['#E9E2D2', '#C9A87A'][i % 2]} stroke={LN} strokeWidth={4} />)}
    {[-1400, -800, 900, 1500].map((sx, i) => <Sack key={'s' + i} x={sx} y={60} s={0.9} open />)}
    <rect x={-3000} y={60} width={6000} height={1400} fill="#6A4A34" />
    <path d={`M600,-80 q${Math.sin(f / 20) * 30},-120 0,-240 q${-Math.sin(f / 20) * 30},-120 0,-240`} stroke="#E9E2D2" strokeWidth={14} fill="none" opacity={0.35} />
  </g>
);

// ---------- south Arabia ----------
const SA_PINS: Record<string, [number, number]> = { muscat: [1320, -760], salalah: [520, 120], dhofar: [560, 40], mahra: [60, 230], shihr: [-560, 330], mukalla: [-700, 320], hadramawt: [-560, 110], aden: [-1360, 470] };
/** a painted map of the south coast of Arabia: land, the Arabian Sea, Dhofar and Hadramawt shaded; route 0..1 draws the caravan path
 *  Salalah -> al-Shihr; pins {key: 0..1}; hop (0..1) a "?" pin hopping valley to valley */
export const SArabia: React.FC<{ f: number; route?: number; pins?: Record<string, number>; back?: number; hop?: number; dhofar?: number; hadra?: number }> = ({ f, route = 0, pins = {}, back = 0, hop = 0, dhofar = 0, hadra = 0 }) => {
  const P = SA_PINS;
  const rt = `M${P.salalah[0]},${P.salalah[1]} C300,220 160,260 ${P.mahra[0]},${P.mahra[1]} S-380,320 ${P.shihr[0]},${P.shihr[1]}`;
  const lab = (t: string, x: number, y: number) => <text x={x} y={y} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={46} fill="#4A3424" opacity={0.75}>{t}</text>;
  return (
    <g>
      <rect x={-2400} y={-1400} width={4800} height={2800} fill="#2E6B8A" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-2400,${300 + i * 120} C-1200,${280 + i * 120 + Math.sin(f / 40 + i) * 12} 0,${320 + i * 120} 2400,${300 + i * 120}`} stroke="#3A7A9A" strokeWidth={8} fill="none" opacity={0.5} />)}
      <path d="M-2400,-1400 L1700,-1400 L1700,-900 C1500,-820 1380,-700 1300,-560 C1200,-380 1000,-200 820,-60 C700,40 600,110 520,140 C380,190 200,230 40,250 C-200,280 -420,320 -600,350 C-860,390 -1100,430 -1380,480 L-2400,520 Z" fill="#E2C48E" stroke={LN} strokeWidth={8} />
      <path d="M200,-200 C400,-120 560,-60 700,-80 C760,0 640,90 520,120 C400,150 260,170 160,140 Z" fill="#9AB26A" opacity={0.55 * dhofar} />
      <path d="M-900,0 C-700,-60 -400,-40 -300,40 C-260,160 -420,260 -600,300 C-800,320 -980,260 -1000,160 Z" fill="#C98A5A" opacity={0.5 * hadra} />
      {lab('OMAN', 700, -500)}{lab('YEMEN', -1100, -300)}{lab('ARABIAN SEA', 200, 900)}
      {dhofar > 0.3 && lab('DHOFAR', 420, -40)}{hadra > 0.3 && lab('HADRAMAWT', -640, 60)}
      <path d={rt} stroke="#8A2E2A" strokeWidth={14} fill="none" strokeDasharray="30 20" pathLength={1} strokeDashoffset={0} opacity={route > 0 ? 1 : 0} style={{ strokeDasharray: `${route} 1` }} />
      {route > 0 && <path d={rt} stroke="#FFF6DA" strokeWidth={4} fill="none" pathLength={1} style={{ strokeDasharray: `${route} 1` }} opacity={0.7} />}
      {back > 0 && <path d={`M${P.shihr[0]},${P.shihr[1]} C-420,260 -300,250 -200,270`} stroke="#2E6B55" strokeWidth={14} fill="none" pathLength={1} style={{ strokeDasharray: `${back} 1` }} />}
      {Object.entries(pins).map(([k, v]) => v > 0.01 && P[k] ? <g key={k} transform={`translate(${P[k][0]},${P[k][1]}) scale(${v})`}><path d="M0,0 C-40,-60 -40,-110 0,-110 C40,-110 40,-60 0,0 Z" fill={k === 'shihr' ? '#C8102E' : '#2E6B55'} stroke={LN} strokeWidth={5} /><circle cx={0} cy={-76} r={14} fill="#FFF4DC" /></g> : null)}
      {hop > 0 && (() => { const k = Math.floor(f / 26) % 4; const xs = [-900, -600, -300, 0]; const hy = -Math.abs(Math.sin((f / 26) * Math.PI)) * 120; return <g transform={`translate(${xs[k]},${80 + hy}) scale(1.7)`} opacity={hop}><circle r={60} fill="#1A1220" stroke="#FFD27A" strokeWidth={6} /><text x={0} y={22} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={70} fill="#FFD27A">?</text></g>; })()}
    </g>
  );
};
export const saPin = (k: string) => SA_PINS[k];
