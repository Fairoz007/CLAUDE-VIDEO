// Ubar: this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// Cast: Salim (12; old at 73 with a cane), his grandfather Musallam, his cousin Ahmad (16), the grandson (1992), a teller,
// Bertram Thomas and John Philby (generic figures, no portraits claimed), Nicholas Clapp, Juris Zarins, a scholar.
// Sets: the carved wall top and the half-buried tower that rise from the sand, the ghost city under the dunes, sound rings
// of the singing sand, the sand storm wall, the small carved stone incense burner, the faint caravan tracks, a frankincense
// tree, craters with black glass and iron, a meteor, a satellite, the satellite image with tracks meeting at Shisr, the
// Shisr fort tilting into its sinkhole, a parchment map, a newspaper, grains sliding on a dune face.
import React from 'react';
import { clamp, mix } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN } from './gulfkit';

const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.3) => mix(c, '#fff8ea', k);
const STONE = '#C9B48A';

// ---------- cast ----------
export const UC: Record<string, Look> = {
  salim: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E8DCC2', trim: '#D6C8AA', bottom: '#E8DCC2', hat: 'massar', hatColor: '#8A5A2E', child: true, eye: '#3A2414', seed: 201 },
  oldsalim: { skin: '#A8704C', hair: 'short', hairColor: '#D8D4CC', outfit: 'coat', top: '#EDE6D6', trim: '#D6CDB8', bottom: '#EDE6D6', hat: 'massar', hatColor: '#6A4A2A', beard: true, mustache: true, eye: '#3A2414', seed: 202 },
  musallam: { skin: '#8E5B40', hair: 'short', hairColor: '#E2DED6', outfit: 'coat', top: '#9A7A52', trim: '#6A5034', bottom: '#D9CBB0', hat: 'massar', hatColor: '#3A2E5A', beard: true, mustache: true, eye: '#3A2414', seed: 203 },
  ahmad: { skin: '#C08A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F0E8D6', trim: '#DCCFB2', bottom: '#F0E8D6', hat: 'massar', hatColor: '#B5473C', mustache: true, eye: '#3A2414', seed: 204 },
  grandson2: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F6F2EA', trim: '#E6DCC6', bottom: '#F6F2EA', hat: 'massar', hatColor: '#2E6B8A', eye: '#3A2414', seed: 205 },
  teller: { skin: '#9A6446', hair: 'short', hairColor: '#C9C4BA', outfit: 'coat', top: '#5A4A3A', trim: '#3A2E22', bottom: '#D9CBB0', hat: 'massar', hatColor: '#E9E2D2', beard: true, mustache: true, eye: '#3A2414', seed: 206 },
  thomas: { skin: '#E8B894', hair: 'short', hairColor: '#7A5A3A', outfit: 'coat', top: '#E2D6BC', trim: '#B89A6A', bottom: '#E2D6BC', hat: 'ghutra', hatColor: '#EDE8DC', mustache: true, eye: '#3A5A7A', seed: 207 },
  philby: { skin: '#E2AE88', hair: 'short', hairColor: '#5A4A3A', outfit: 'coat', top: '#8A7A5A', trim: '#5A4A34', bottom: '#D9CBB0', hat: 'ghutra', hatColor: '#C84A4A', beard: true, mustache: true, eye: '#3A5A7A', seed: 208 },
  clapp: { skin: '#EDBE9A', hair: 'short', hairColor: '#8A6A4A', outfit: 'coat', top: '#C9B07A', trim: '#9A8250', bottom: '#5A5A62', hat: 'none', mustache: true, eye: '#3A5A7A', seed: 209 },
  zarins: { skin: '#E8B894', hair: 'short', hairColor: '#B8B0A4', outfit: 'coat', top: '#7A8A5A', trim: '#5A6A3A', bottom: '#8A7A5A', hat: 'none', beard: true, mustache: true, eye: '#3A5A7A', seed: 210 },
  ublord: { skin: '#B07550', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#7C2E6B', trim: '#C9A55A', bottom: '#E9E2D2', hat: 'ghutra', hatColor: '#C9A55A', beard: true, mustache: true, seed: 211 },
};

// ---------- the carved wall top and the half-buried tower ----------
/** rise 0..1 lifts the stones out of the sand; cover 0..1 sand slides back over them; carve 0..1 shows the carvings */
export const Ruin: React.FC<{ x: number; y: number; s?: number; f: number; rise?: number; cover?: number; dark?: number; tower?: boolean; sand?: string }> = ({ x, y, s = 1, f, rise = 1, cover = 0, dark = 0, tower = true, sand = '#E2BC82' }) => {
  const st = mix(STONE, '#2a1f3e', dark * 0.8), h = 260 * rise;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`translate(0,${260 - h})`}>
        {Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={-700 + i * 200} y={-200 - (i % 2) * 14} width={196} height={110} fill={i % 2 ? dk(st, 0.08) : st} stroke={LN} strokeWidth={6} />
          <rect x={-700 + i * 200} y={-90} width={196} height={110} fill={i % 2 ? st : dk(st, 0.1)} stroke={LN} strokeWidth={6} />
          <path d={`M${-660 + i * 200},${-150 - (i % 2) * 14} q30,-30 60,0 q30,30 60,0`} stroke={dk(st, 0.4)} strokeWidth={7} fill="none" />
          <circle cx={-602 + i * 200} cy={-40} r={16} fill="none" stroke={dk(st, 0.4)} strokeWidth={6} /></g>)}
        {tower && <g transform="translate(820,0)"><path d="M-150,20 L-130,-420 L130,-420 L150,20 Z" fill={st} stroke={LN} strokeWidth={7} /><path d="M40,20 L50,-420 L130,-420 L150,20 Z" fill={dk(st, 0.18)} />
          {[-130, -60, 10, 80].map((bx, i) => <rect key={i} x={bx} y={-470} width={50} height={56} fill={st} stroke={LN} strokeWidth={6} />)}
          <path d="M-30,-300 L-30,-220 L30,-220 L30,-300 Q0,-330 -30,-300 Z" fill="#2A2030" stroke={LN} strokeWidth={5} />
          <path d="M-90,-140 l40,-40 l40,40 l40,-40 l40,40" stroke={dk(st, 0.45)} strokeWidth={8} fill="none" /></g>}
      </g>
      {/* the sand in front, with a lip that moves */}
      <path d={`M-4000,${40 - cover * 300} C-900,${10 - cover * 320 + Math.sin(f / 30) * 6} -300,${50 - cover * 300} 200,${20 - cover * 310} C600,${0 - cover * 320} 1000,${40 - cover * 300} 4000,${20 - cover * 300} L4000,900 L-4000,900 Z`} fill={sand} />
      <path d={`M-4000,${40 - cover * 300} C-900,${10 - cover * 320 + Math.sin(f / 30) * 6} -300,${50 - cover * 300} 200,${20 - cover * 310} C600,${0 - cover * 320} 1000,${40 - cover * 300} 4000,${20 - cover * 300}`} fill="none" stroke={LN} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, i) => { const u = (f / 50 + i / 6) % 1; return <path key={i} d={`M${-1000 + i * 380 + u * 200},${30 - cover * 300} q40,-10 80,0`} stroke={lt(sand, 0.5)} strokeWidth={5} opacity={1 - u} fill="none" />; })}
    </g>
  );
};

// ---------- the ghost city under the dunes ----------
/** pale gold towers and walls drawn as outlines; o 0..1 */
export const GhostCity: React.FC<{ x: number; y: number; s?: number; f: number; o?: number }> = ({ x, y, s = 1, f, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o * (0.75 + 0.2 * Math.sin(f / 20))}>
    {[[-900, 380, 160], [-620, 520, 200], [-300, 440, 150], [0, 640, 240], [320, 460, 170], [620, 560, 190], [900, 360, 150]].map(([tx, th, tw], i) => (
      <g key={i}><path d={`M${tx - tw / 2},0 L${tx - tw / 2},${-th} L${tx + tw / 2},${-th} L${tx + tw / 2},0`} fill="#FFE3A6" fillOpacity={0.08} stroke="#FFE3A6" strokeWidth={6} strokeOpacity={0.8} />
        {Array.from({ length: 3 }, (_, j) => <rect key={j} x={tx - tw / 2 + j * (tw / 3)} y={-th - 40} width={tw / 3 - 14} height={40} fill="none" stroke="#FFE3A6" strokeWidth={5} strokeOpacity={0.7} />)}
        <path d={`M${tx - 22},${-th * 0.6} L${tx - 22},${-th * 0.6 + 60} L${tx + 22},${-th * 0.6 + 60} L${tx + 22},${-th * 0.6} Q${tx},${-th * 0.6 - 26} ${tx - 22},${-th * 0.6} Z`} fill="#FFE3A6" opacity={0.35 + 0.3 * Math.sin(f / 9 + i)} /></g>))}
    <path d="M-1100,0 L-1100,-180 L1100,-180 L1100,0" fill="none" stroke="#FFE3A6" strokeWidth={6} strokeOpacity={0.6} strokeDasharray="30 16" />
    <Glow x={0} y={-300} r={1100} color="#FFD27A" o={0.12} />
  </g>
);

// ---------- sound rings of the singing sand ----------
export const Rings: React.FC<{ x: number; y: number; s?: number; f: number; o?: number; color?: string }> = ({ x, y, s = 1, f, o = 1, color = '#FFE3A6' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {Array.from({ length: 4 }, (_, i) => { const u = (f / 40 + i / 4) % 1; return <ellipse key={i} cx={0} cy={0} rx={120 + u * 700} ry={40 + u * 230} fill="none" stroke={color} strokeWidth={10 - u * 7} opacity={(1 - u) * 0.8} />; })}
  </g>
);

// ---------- the sand storm: a wall of sand walking over the dunes ----------
/** k 0..1 how far it has come (from the right) */
export const Storm: React.FC<{ f: number; k?: number; night?: boolean }> = ({ f, k = 1, night = false }) => {
  const x = 2600 - k * 2400, c = night ? '#6A5A6A' : '#C98A4A';
  return (
    <g>
      <rect x={-4000} y={-3000} width={8000} height={6000} fill={c} opacity={0.4 * clamp((k - 0.3) / 0.7)} />
      <path d={`M${x},400 C${x - 200},0 ${x - 120},-500 ${x + 60},-900 C${x + 200},-1200 ${x + 500},-1300 ${x + 900},-1200 L4000,-1300 L4000,400 Z`} fill={c} opacity={0.92} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => { const yy = -1000 + i * 150, b = Math.sin(f / 7 + i) * 40; return <path key={i} d={`M${x - 60 + b},${yy} q-200,40 -420,${10 + (i % 3) * 20}`} stroke={lt(c, 0.25)} strokeWidth={24} strokeLinecap="round" opacity={0.6} fill="none" />; })}
      {Array.from({ length: 30 }, (_, i) => { const u = ((f * (3 + (i % 4))) / 100 + i * 0.137) % 1; return <line key={'s' + i} x1={x + 300 - u * 3600} y1={-900 + (i * 61) % 1200} x2={x + 220 - u * 3600} y2={-900 + (i * 61) % 1200 + 6} stroke={lt(c, 0.4)} strokeWidth={6} opacity={k > 0.4 ? 0.7 : 0} />; })}
    </g>
  );
};

// ---------- the small carved stone incense burner ----------
export const Burner: React.FC<{ x: number; y: number; s?: number; f: number; glow?: number; rot?: number }> = ({ x, y, s = 1, f, glow = 0, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-60,0 L-80,-40 L80,-40 L60,0 Z" fill={dk(STONE, 0.15)} stroke={LN} strokeWidth={5} />
    <path d="M-40,-40 L-50,-120 L50,-120 L40,-40 Z" fill={STONE} stroke={LN} strokeWidth={5} /><path d="M10,-40 L14,-120 L50,-120 L40,-40 Z" fill={dk(STONE, 0.2)} />
    <path d="M-90,-120 L-90,-170 L90,-170 L90,-120 Z" fill={lt(STONE, 0.1)} stroke={LN} strokeWidth={5} />
    {[-60, -20, 20, 60].map((bx, i) => <path key={i} d={`M${bx - 12},-160 l12,-24 l12,24`} fill={STONE} stroke={LN} strokeWidth={4} />)}
    <path d="M-30,-95 q15,-20 30,0 q15,20 30,0" stroke={dk(STONE, 0.5)} strokeWidth={5} fill="none" />
    <circle cx={0} cy={-62} r={9} fill="none" stroke={dk(STONE, 0.5)} strokeWidth={4} />
    {glow > 0 && <Glow x={0} y={-100} r={260} color="#FFE3A6" o={0.3 * glow + 0.08 * Math.sin(f / 8)} />}
  </g>
);

// ---------- faint caravan tracks across the gravel ----------
/** t 0..1 how much glows; a = angle down-right */
export const Tracks: React.FC<{ x: number; y: number; t?: number; f: number; w?: number }> = ({ x, y, t = 1, f, w = 2400 }) => (
  <g transform={`translate(${x},${y})`}>
    {[-30, 0, 34, 70].map((dy, i) => <path key={i} d={`M${-w / 2},${dy + i * 6} C${-w / 4},${dy - 20} ${w / 4},${dy + 30} ${w / 2},${dy + 10}`} stroke="#FFF2C8" strokeWidth={7} strokeDasharray="18 16" fill="none" opacity={(0.25 + 0.55 * t) * (0.85 + 0.15 * Math.sin(f / 12 + i))} pathLength={1000} style={{ strokeDasharray: `${1000 * clamp(t * 1.2)} 1000` }} />)}
  </g>
);

// ---------- a frankincense tree on a slope ----------
export const Frank: React.FC<{ x: number; y: number; s?: number; f: number; tears?: number }> = ({ x, y, s = 1, f, tears = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-30,0 C-40,-120 -10,-220 -60,-340 M-20,-180 C40,-240 90,-260 140,-360 M-40,-260 C-120,-300 -160,-360 -200,-420" stroke="#8A7A6A" strokeWidth={34} strokeLinecap="round" fill="none" />
    <path d="M-30,0 C-40,-120 -10,-220 -60,-340" stroke={LN} strokeWidth={4} fill="none" opacity={0.5} />
    {[[-60, -360], [140, -380], [-200, -440], [40, -300], [-130, -330]].map(([cx, cy], i) => <ellipse key={i} cx={cx + Math.sin(f / 30 + i) * 6} cy={cy} rx={90} ry={50} fill={i % 2 ? '#7A9A5A' : '#6A8A4A'} stroke={LN} strokeWidth={5} />)}
    {Array.from({ length: 5 }, (_, i) => <ellipse key={'t' + i} cx={-34 + (i % 2) * 14} cy={-60 - i * 34} rx={10} ry={14} fill="#F6EED0" stroke={LN} strokeWidth={3} opacity={clamp(tears * 5 - i)} />)}
  </g>
);

// ---------- craters, black glass and iron ----------
export const Craters: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[[-600, 0, 420], [400, 30, 300]].map(([cx, cy, r], i) => <g key={i}><ellipse cx={cx} cy={cy} rx={r} ry={r * 0.32} fill="#F2E6CC" stroke={LN} strokeWidth={6} /><ellipse cx={cx} cy={cy + 10} rx={r * 0.78} ry={r * 0.22} fill="#C9A87A" stroke={LN} strokeWidth={4} /></g>)}
    {Array.from({ length: 16 }, (_, i) => { const gx = -1000 + ((i * 137) % 2000), gy = -40 + ((i * 53) % 140); return <path key={i} d={`M${gx},${gy} l26,-18 l22,10 l-8,22 l-30,6 Z`} fill="#141018" stroke={LN} strokeWidth={3} opacity={0.9} />; })}
    {Array.from({ length: 6 }, (_, i) => <circle key={'g' + i} cx={-900 + i * 340} cy={-30 + (i % 2) * 60} r={5} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(f / 6 + i)} />)}
    <path d="M120,80 C110,30 170,10 220,30 C270,50 270,100 230,110 C190,120 130,115 120,80 Z" fill="#5A4A4A" stroke={LN} strokeWidth={5} />
  </g>
);

// ---------- a meteor streaking down; k 0..1 ----------
export const Meteor: React.FC<{ k: number; x0?: number; y0?: number; x1?: number; y1?: number }> = ({ k, x0 = -1200, y0 = -1100, x1 = 500, y1 = 0 }) => {
  const x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k, flash = clamp((k - 0.95) / 0.05);
  return (
    <g>
      {k < 1 && <g><path d={`M${x},${y} L${x - (x1 - x0) * 0.25},${y - (y1 - y0) * 0.25}`} stroke="#FFD27A" strokeWidth={40} strokeLinecap="round" opacity={0.6} /><circle cx={x} cy={y} r={40} fill="#FFF6DA" stroke="#FF8A3A" strokeWidth={10} /><Glow x={x} y={y} r={300} color="#FF9A3A" o={0.5} /></g>}
      {flash > 0 && <Glow x={x1} y={y1} r={1400} color="#FFF0C0" o={0.8 * flash} />}
    </g>
  );
};

// ---------- a satellite crossing ----------
export const Satellite: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 40) * 6})`}>
    <rect x={-60} y={-50} width={120} height={100} rx={10} fill="#C9C9D4" stroke={LN} strokeWidth={5} />
    {[-1, 1].map((sd) => <g key={sd}><rect x={sd > 0 ? 80 : -300} y={-40} width={220} height={80} fill="#2E4A8A" stroke={LN} strokeWidth={5} />{[0, 1, 2, 3].map((j) => <line key={j} x1={(sd > 0 ? 80 : -300) + 55 * j} y1={-40} x2={(sd > 0 ? 80 : -300) + 55 * j} y2={40} stroke="#6A8ACF" strokeWidth={3} />)}<rect x={sd > 0 ? 60 : -80} y={-6} width={20} height={12} fill="#8A8A94" /></g>)}
    <path d="M0,50 L0,90 M-30,110 Q0,80 30,110" stroke="#8A8A94" strokeWidth={6} fill="none" />
  </g>
);

// ---------- the satellite image: faint lines meeting at one point ----------
/** k 0..1 how many lines have appeared; pt the meeting point */
export const SatImage: React.FC<{ f: number; k?: number }> = ({ f, k = 1 }) => (
  <g>
    <rect x={-900} y={-700} width={1800} height={1000} fill="#B8946A" stroke={LN} strokeWidth={10} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-900},${-640 + i * 72} C-300,${-600 + i * 72 + Math.sin(i) * 30} 300,${-680 + i * 72} 900,${-640 + i * 72}`} stroke="#A07E58" strokeWidth={22} fill="none" opacity={0.6} />)}
    {[[-900, -500], [-900, 100], [-400, 300], [400, 300], [900, -200], [600, -700], [-200, -700]].map(([sx, sy], i) => <path key={'l' + i} d={`M${sx},${sy} L120,-180`} stroke="#4A3A2A" strokeWidth={8} strokeDasharray="22 14" opacity={clamp(k * 8 - i) * 0.85} />)}
    <circle cx={120} cy={-180} r={30 + Math.sin(f / 6) * 6} fill="none" stroke="#C8102E" strokeWidth={10} opacity={clamp(k * 8 - 7)} />
    <path d="M-900,-700 L-760,-700 M-900,-700 L-900,-560 M900,300 L760,300 M900,300 L900,160" stroke="#FFFFFF" strokeWidth={10} />
  </g>
);

// ---------- the Shisr fort tilting into its sinkhole ----------
/** fall 0..1 */
export const SinkFort: React.FC<{ x: number; y: number; s?: number; f: number; fall?: number; diagram?: boolean }> = ({ x, y, s = 1, f, fall = 1, diagram = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {diagram && <g><rect x={-1100} y={0} width={2200} height={500} fill="#C9A06A" stroke={LN} strokeWidth={6} /><path d="M-1100,180 L1100,180" stroke="#A8804E" strokeWidth={10} strokeDasharray="40 20" /><ellipse cx={0} cy={420} rx={260} ry={60} fill="#4A7AA8" stroke={LN} strokeWidth={5} opacity={1 - fall * 0.6} /></g>}
    <path d={`M-380,0 C-300,${120 + fall * 200} 300,${120 + fall * 200} 380,0 Z`} fill="#3A2E2A" stroke={LN} strokeWidth={6} />
    <g transform={`translate(${-80 * fall},${180 * fall}) rotate(${-18 * fall})`}>
      <path d="M-260,0 L-250,-300 L250,-300 L260,0 Z" fill={STONE} stroke={LN} strokeWidth={6} /><path d="M120,0 L130,-300 L250,-300 L260,0 Z" fill={dk(STONE, 0.2)} />
      {[-250, -150, -50, 50, 150].map((bx, i) => <rect key={i} x={bx} y={-350} width={70} height={56} fill={STONE} stroke={LN} strokeWidth={5} />)}
      <path d="M-40,0 L-40,-140 Q0,-180 40,-140 L40,0 Z" fill="#2A2030" stroke={LN} strokeWidth={5} />
      <path d="M-200,-200 l50,60 l-30,50" stroke={LN} strokeWidth={5} fill="none" opacity={fall} />
    </g>
    {[-520, 520].map((wx, i) => <path key={i} d={`M${wx - 120},0 L${wx - 110},-150 L${wx + 110},-150 L${wx + 120},0 Z`} fill={dk(STONE, 0.05)} stroke={LN} strokeWidth={5} opacity={0.9} />)}
  </g>
);

// ---------- a parchment map (Ptolemy) ----------
export const Parchment: React.FC<{ x: number; y: number; s?: number; f: number; k?: number; mark?: number }> = ({ x, y, s = 1, f, k = 1, mark = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s * (0.2 + 0.8 * k)},${s})`}>
    <path d="M-700,-420 Q-680,-450 -640,-430 L640,-430 Q690,-450 700,-410 L700,420 Q680,450 640,430 L-640,430 Q-690,450 -700,410 Z" fill="#E9D8A8" stroke={LN} strokeWidth={8} />
    <path d="M-560,-300 C-300,-360 -100,-200 0,-120 C120,-40 260,40 360,160 C300,260 100,300 -100,280 C-300,260 -500,200 -560,60 Z" fill="none" stroke="#8A6A3A" strokeWidth={10} />
    {Array.from({ length: 7 }, (_, i) => <line key={i} x1={-640 + i * 210} y1={-400} x2={-640 + i * 210} y2={400} stroke="#C9B07A" strokeWidth={3} />)}
    {[[-300, -100], [-120, 60], [80, 160], [240, 120]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={14} fill="#6A4A2A" />)}
    {mark > 0 && <circle cx={80} cy={160} r={60 + Math.sin(f / 6) * 6} fill="none" stroke="#C8102E" strokeWidth={10} opacity={mark} />}
  </g>
);

// ---------- a newspaper ----------
export const Paper: React.FC<{ x: number; y: number; s?: number; f: number; head?: string; k?: number }> = ({ x, y, s = 1, f, head = 'ATLANTIS OF THE SANDS', k = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s * (0.4 + 0.6 * k)}) rotate(${(1 - k) * 200 - 3})`}>
    <rect x={-640} y={-440} width={1280} height={880} fill="#F2EEE2" stroke={LN} strokeWidth={8} />
    <rect x={-600} y={-400} width={1200} height={70} fill="#2a1420" />
    <text x={0} y={-230} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={84} fill="#2a1420">{head}</text>
    <rect x={-600} y={-170} width={560} height={360} fill="#C9A06A" stroke={LN} strokeWidth={5} />
    <path d="M-560,140 L-460,-20 L-380,60 L-300,-60 L-80,140 Z" fill="#8A6A4A" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={20} y={-160 + i * 42} width={560 - (i % 3) * 60} height={16} fill="#8A8480" />)}
    {Array.from({ length: 4 }, (_, i) => <rect key={'b' + i} x={-600} y={230 + i * 42} width={1180 - (i % 2) * 200} height={16} fill="#8A8480" />)}
  </g>
);

// ---------- grains sliding down a dune face (the singing sand explained) ----------
export const Grains: React.FC<{ f: number; k?: number }> = ({ f, k = 1 }) => (
  <g>
    <path d="M-1000,200 L200,-500 L1000,200 Z" fill="#E2BC82" stroke={LN} strokeWidth={8} />
    <path d="M200,-500 L1000,200 L700,200 Z" fill="#C9A06A" />
    {Array.from({ length: 40 }, (_, i) => { const u = ((f / 60) + i * 0.071) % 1; const px = 200 + u * 700 + (i % 5) * 18, py = -500 + u * 650 - (i % 4) * 16; return <circle key={i} cx={px} cy={py} r={12} fill="#F4E0B0" stroke={LN} strokeWidth={3} opacity={k} />; })}
    {Array.from({ length: 3 }, (_, i) => { const u = (f / 35 + i / 3) % 1; return <ellipse key={'r' + i} cx={600} cy={-150} rx={80 + u * 500} ry={30 + u * 180} fill="none" stroke="#FFE3A6" strokeWidth={8} opacity={(1 - u) * 0.8 * k} />; })}
  </g>
);

// ---------- the well drawn in section, water pulled up, the ground sagging ----------
export const WellPull: React.FC<{ f: number; k?: number }> = ({ f, k = 1 }) => (
  <g>
    <rect x={-1100} y={-300} width={2200} height={900} fill="#C9A06A" stroke={LN} strokeWidth={6} />
    <path d={`M-1100,-300 L-300,-300 C-200,${-300 + k * 140} 200,${-300 + k * 140} 300,-300 L1100,-300`} stroke={LN} strokeWidth={10} fill="#E2BC82" />
    <ellipse cx={0} cy={420} rx={900} ry={120 - k * 70} fill="#4A7AA8" stroke={LN} strokeWidth={5} />
    <rect x={-40} y={-300} width={80} height={720} fill="#3A2E2A" stroke={LN} strokeWidth={4} />
    {Array.from({ length: 5 }, (_, i) => { const u = (f / 30 + i / 5) % 1; return <circle key={i} cx={0} cy={400 - u * 700} r={16} fill="#8ABCE0" opacity={1 - u} />; })}
    <path d="M-200,-200 l60,80 l-40,60" stroke={LN} strokeWidth={6} fill="none" opacity={k} /><path d="M220,-210 l-50,70 l40,70" stroke={LN} strokeWidth={6} fill="none" opacity={k} />
  </g>
);
