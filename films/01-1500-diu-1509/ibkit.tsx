// Ahmad ibn Majid: this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// Ibn Majid as a boy, a young navigator, a master and an old man; his father and grandfather; Julfar's crews; Vasco da Gama,
// Bartolomeu Dias, Albuquerque and the Portuguese crews; the Sultan of Malindi; the Gujarati pilot; the Zamorin; al-Nahrawali;
// Gabriel Ferrand; Shumovsky; a historian. Julfar, Calicut and Lisbon skylines, Julfar's ruins, the kamal (board and knotted
// string), the 32-point star ring, manuscripts, the verse scroll, three volumes, the cartaz pass, a street sign, a starship.
// The world map's extra pins and routes (Julfar to Malacca, the spice road to Venice, Dias, da Gama, the crossing) and a
// South-East Asia patch so Malacca sits on land.
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Look } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { Palm } from '../engine/nature';
import { LN, omani, portu } from './gulfkit';
import { GKC, SPINS, ROUTES, ll } from './gskit';

const dk = (c: string, k = 0.25) => mix(c, '#1a0f2e', k);

// ---------- cast ----------
const ARAB = ['#B87D55', '#A8704C', '#C98A62', '#9A6646', '#C48E66'];
const SWA = ['#7A4E34', '#6A432C', '#8A5A3C', '#5E3C28'];
const majidBase: Look = { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#C9A24A', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'massar', hatColor: '#2F6B55', beard: true, mustache: true, eye: '#3A2414', seed: 2201 };
Object.assign(GKC, {
  majidK: { ...majidBase, child: true, beard: false, mustache: false, hatColor: '#E8D8B8', top: '#E9DDC4', seed: 2202 },
  majidY: { ...majidBase, beard: false, mustache: true, hatColor: '#E39A2B', top: '#E9DDC4', seed: 2203 },
  majid: { ...majidBase },
  majidO: { ...majidBase, hairColor: '#E8E3DA', top: '#EDE6D6', hatColor: '#F4F0E6', seed: 2204 },
  abu: { ...majidBase, hairColor: '#8A8A8A', top: '#E9DDC4', hatColor: '#7A2A2A', seed: 2205 },
  jad: { ...majidBase, hairColor: '#F2EEE6', top: '#D9C7A0', hatColor: '#F4F0E6', skin: '#9A6646', seed: 2206 },
  owner: { skin: '#C48E66', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#7A4B2A', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'massar', hatColor: '#B5473C', beard: true, mustache: true, seed: 2207 },
  vasco: { skin: '#E6B48C', hair: 'short', hairColor: '#2A1A10', outfit: 'coat', top: '#1E1A2A', trim: '#C9A24A', bottom: '#1E1A2A', shoe: '#1A1210', hat: 'flatcap', hatColor: '#1A1A22', beard: true, mustache: true, eye: '#3A2A1A', seed: 2210 },
  dias: { skin: '#EDBD96', hair: 'short', hairColor: '#5A3A22', outfit: 'coat', top: '#2B3A67', trim: '#C9A24A', bottom: '#2B2438', shoe: '#1A1210', hat: 'flatcap', hatColor: '#7A2A2A', beard: true, mustache: true, seed: 2211 },
  albuq: { skin: '#E6B48C', hair: 'short', hairColor: '#E8E3DA', outfit: 'coat', top: '#5A1E2A', trim: '#C9A24A', bottom: '#1E1A2A', shoe: '#1A1210', hat: 'flatcap', hatColor: '#1A1A22', beard: true, mustache: true, seed: 2212 },
  ptoff: { skin: '#F2C6A0', hair: 'short', hairColor: '#3A2116', outfit: 'suit', top: '#3A1E2A', trim: '#E8B84A', bottom: '#2B2438', shoe: '#1A1210', hat: 'flatcap', hatColor: '#1A1A22', mustache: true, seed: 2213 },
  sultanM: { skin: '#7A4E34', hair: 'short', hairColor: '#3A3A3A', outfit: 'coat', top: '#F4F0E6', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#C9A24A', hat: 'massar', hatColor: '#E8B84A', beard: true, mustache: true, seed: 2215 },
  malemo: { skin: '#A8704C', hair: 'short', hairColor: '#2A2A2A', outfit: 'coat', top: '#E9DDC4', trim: '#B5473C', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'pagri', hatColor: '#B5473C', beard: true, mustache: true, seed: 2216 },
  zamorin: { skin: '#8E5B40', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#C9A24A', hat: 'pagri', hatColor: '#E8B84A', mustache: true, seed: 2217 },
  nahra: { skin: '#B87D55', hair: 'short', hairColor: '#8A8A8A', outfit: 'coat', top: '#2E4A3A', trim: '#E6DCC6', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'pagri', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 2218 },
  ferrand: { skin: '#F0C6A0', hair: 'short', hairColor: '#8A8A8A', outfit: 'suit', top: '#2B2438', trim: '#F4F0E6', bottom: '#2B2438', shoe: '#1A1210', hat: 'none', mustache: true, glasses: true, seed: 2219 },
  shumov: { skin: '#EDBD96', hair: 'short', hairColor: '#C8C2B6', outfit: 'suit', top: '#4A4A54', trim: '#F4F0E6', bottom: '#3A3A44', shoe: '#1A1210', hat: 'none', glasses: true, seed: 2220 },
  hist: { skin: '#C48E66', hair: 'short', hairColor: '#2A2A2A', outfit: 'suit', top: '#3A4A5A', trim: '#F4F0E6', bottom: '#2B2438', shoe: '#1A1210', hat: 'none', mustache: true, glasses: true, seed: 2221 },
});
for (let i = 0; i < 14; i++) {
  (GKC as any)['om' + i] = { ...omani(i), skin: ARAB[i % 5] };
  (GKC as any)['pt' + i] = portu(i);
  (GKC as any)['sw' + i] = { ...omani(i + 3), skin: SWA[i % 4], top: ['#F4F0E6', '#E9DDC4', '#C9D8C8'][i % 3], hat: i % 2 ? 'massar' : 'none', hatColor: '#F4F0E6' };
}

// ---------- map: places and routes ----------
type LL = [number, number];
Object.assign(SPINS, {
  julfar: [[55.95, 25.8], 'JULFAR'], hormuz: [[56.45, 27.1], 'HORMUZ'], calicut: [[75.78, 11.25], 'CALICUT'], malindi: [[40.12, -3.22], 'MALINDI'],
  mombasa: [[39.67, -4.05], 'MOMBASA'], mozambique: [[40.73, -15.03], 'MOZAMBIQUE'], kilwa: [[39.5, -8.95], 'KILWA'], sofala: [[34.8, -20.2], 'SOFALA'],
  malacca: [[102.25, 2.2], 'MALACCA'], aden: [[45.03, 12.8], 'ADEN'], lisbon: [[-9.14, 38.72], 'LISBON'], venice: [[12.33, 45.44], 'VENICE'],
  cairo: [[31.24, 30.04], 'CAIRO'], gujarat: [[72.4, 22.6], 'GUJARAT'], eli: [[75.2, 12.05], 'MOUNT ELI'], mecca: [[39.83, 21.42], 'MECCA'],
  paris: [[2.35, 48.85], 'PARIS'], rak: [[55.95, 25.8], 'RAS AL-KHAIMAH'],
});
Object.assign(ROUTES, {
  gulfcal: [[55.95, 25.8], [56.45, 27.1], [60, 24.2], [66, 20], [72, 15], [75.78, 11.25]],
  muscmal: [[58.6, 23.6], [56, 16], [51, 8], [45, 1], [40.12, -3.22]],
  adensof: [[45.03, 12.8], [51, 11.6], [50, 5], [44, -1], [40.12, -3.22], [39.5, -8.95], [41.5, -15], [36.5, -20.2], [34.8, -20.2]],
  malacca: [[75.78, 11.25], [77.5, 7], [82, 5.5], [92, 5], [98, 3.8], [102.25, 2.2]],
  spice: [[75.78, 11.25], [65, 13], [52, 12.5], [43.4, 12.6], [39, 18], [34.5, 27], [32.5, 30], [31.24, 30.04], [28, 32.2], [20, 34], [17, 40], [12.33, 45.44]],
  dias: [[-9.14, 38.72], [-14, 28], [-18, 15], [-12, 3], [2, -8], [11, -20], [15, -32], [18.5, -36], [26, -35]],
  gama: [[-9.14, 38.72], [-14, 28], [-20, 14], [-24, 0], [-18, -20], [5, -33], [18.5, -36], [30, -33], [36, -25], [41, -15.03], [41.5, -8], [40.2, -4.3], [40.12, -3.22]],
  cross: [[40.12, -3.22], [48, 1], [58, 6], [67, 9.5], [75.2, 12.05], [75.78, 11.25]],
  homeL: [[75.78, 11.25], [62, 6], [47, -5], [42, -20], [30, -36], [18.5, -37], [5, -25], [-20, 0], [-22, 25], [-9.14, 38.72]],
  north: [[57, 12], [57, 16], [57, 20], [57, 24]],
});
const SEASIA: LL[] = [[86, 22], [92, 22], [94, 18], [97, 16], [98.5, 10], [100.5, 6], [103.5, 1.4], [104.2, 1.8], [103, 6], [101, 13], [105, 9], [109, 12], [108, 18], [106, 21], [110, 22], [118, 24], [118, 30], [86, 30]];
const SUMATRA: LL[] = [[95.3, 5.6], [98, 4], [101, 1.5], [104.5, -2], [106, -5.8], [102.3, -5], [98.6, -0.5], [95.3, 3]];
const LANKA: LL[] = [[79.8, 9.8], [81.2, 8.4], [81.8, 7], [80.6, 5.9], [79.8, 7.2]];
const poly = (pts: LL[]) => 'M' + pts.map((p) => ll(p).map((v) => v.toFixed(0)).join(',')).join(' L') + ' Z';
/** land patches the base world map lacks (South-East Asia, Sumatra, Sri Lanka) and the monsoon wind arrows (0..1) */
export const MapPlus: React.FC<{ f: number; monsoon?: number }> = ({ f, monsoon = 0 }) => (
  <g>
    {[SEASIA, SUMATRA, LANKA].map((p, i) => <g key={i}><path d={poly(p)} fill="#C9A870" transform="translate(8,10)" /><path d={poly(p)} fill="#E9D2A4" stroke="#7A5A3A" strokeWidth={5} strokeLinejoin="round" /></g>)}
    {monsoon > 0.01 && [0, 1, 2, 3].map((i) => {
      const ph = (f / 70 + i / 4) % 1; const sw = Math.sin(f / 50) > 0 ? 1 : -1;
      const [x0, y0] = ll([48 + i * 5, -2 + i * 3]); const [x1, y1] = ll([66 + i * 4, 6 + i * 4]);
      const a = sw > 0 ? [x0, y0, x1, y1] : [x1, y1, x0, y0];
      return <g key={i} opacity={monsoon * (1 - Math.abs(ph - 0.5) * 1.5)}><path d={`M${a[0]},${a[1]} Q${(a[0] + a[2]) / 2},${(a[1] + a[3]) / 2 - 60} ${a[2]},${a[3]}`} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeDasharray="26 18" strokeDashoffset={-f * 3} strokeLinecap="round" /><circle cx={a[2]} cy={a[3]} r={14} fill="#FFFFFF" /></g>;
    })}
  </g>
);

// ---------- skylines ----------
/** Julfar: low mud-brick houses, palm-frond huts, a round watchtower, palms */
export const JulfarSky: React.FC<{ y: number; s?: number; f: number; dark?: number }> = ({ y, s = 1, f, dark = 0 }) => {
  const mud = dk('#D2A877', dark), side = dk('#B08658', dark), frond = dk('#B89A62', dark);
  return (
    <g transform={`translate(0,${y}) scale(${s})`}>
      {[-2400, -1500, -500, 600, 1700].map((x, i) => <g key={'h' + i}><rect x={x} y={-260 - (i % 2) * 60} width={520} height={260 + (i % 2) * 60} fill={mud} stroke={LN} strokeWidth={5} /><rect x={x + 400} y={-260 - (i % 2) * 60} width={120} height={260 + (i % 2) * 60} fill={side} />{[0, 1, 2].map((j) => <rect key={j} x={x + 60 + j * 120} y={-200 - (i % 2) * 60} width={50} height={70} fill="#3A2418" stroke={LN} strokeWidth={3} />)}<path d={`M${x - 10},${-260 - (i % 2) * 60} L${x + 530},${-260 - (i % 2) * 60}`} stroke={LN} strokeWidth={8} /></g>)}
      {[-1950, -1000, 1150].map((x, i) => <g key={'b' + i}><path d={`M${x - 200},0 L${x - 200},-190 L${x},-280 L${x + 200},-190 L${x + 200},0 Z`} fill={frond} stroke={LN} strokeWidth={5} />{Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${x - 170 + j * 68},-10 L${x - 170 + j * 68},-200`} stroke={dk('#8A7040', dark)} strokeWidth={5} />)}</g>)}
      <g transform="translate(200,0)"><rect x={-130} y={-640} width={260} height={640} rx={40} fill={mud} stroke={LN} strokeWidth={6} /><rect x={60} y={-640} width={70} height={640} fill={side} />{[-90, -30, 30, 90].map((x) => <rect key={x} x={x - 18} y={-700} width={36} height={60} fill={mud} stroke={LN} strokeWidth={4} />)}<rect x={-30} y={-480} width={60} height={90} fill="#3A2418" /></g>
      {[-2600, -1250, -250, 1450, 2350].map((x, i) => <Palm key={'p' + i} x={x} y={0} s={1.1 + (i % 2) * 0.2} seed={i + 3} />)}
    </g>
  );
};
/** Calicut: tiled sloping roofs, coconut palms, a small minaret by the quay */
export const CalicutSky: React.FC<{ y: number; s?: number; f: number; dark?: number }> = ({ y, s = 1, f, dark = 0 }) => (
  <g transform={`translate(0,${y}) scale(${s})`}>
    {[-2300, -1400, -400, 700, 1700].map((x, i) => <g key={i}><rect x={x} y={-260} width={560} height={260} fill={dk('#EAD9B8', dark)} stroke={LN} strokeWidth={5} /><path d={`M${x - 80},-250 L${x + 280},-470 L${x + 640},-250 Z`} fill={dk('#A8442E', dark)} stroke={LN} strokeWidth={5} /><path d={`M${x + 280},-470 L${x + 640},-250 L${x + 520},-250 Z`} fill={dk('#86331F', dark)} />{[0, 1].map((j) => <rect key={j} x={x + 90 + j * 260} y={-190} width={90} height={120} fill="#3A2418" stroke={LN} strokeWidth={3} />)}</g>)}
    <g transform="translate(-900,0)"><rect x={-50} y={-760} width={100} height={760} fill={dk('#F4ECDC', dark)} stroke={LN} strokeWidth={5} /><path d="M-70,-760 L0,-880 L70,-760 Z" fill={dk('#2F6B55', dark)} stroke={LN} strokeWidth={5} /></g>
    {[-2550, -1700, -100, 1250, 2300].map((x, i) => <Palm key={'p' + i} x={x} y={0} s={1.4} seed={i + 7} />)}
  </g>
);
/** Lisbon: stone houses climbing a hill, a tower, a castle on top */
export const LisbonSky: React.FC<{ y: number; s?: number; dark?: number }> = ({ y, s = 1, dark = 0 }) => (
  <g transform={`translate(0,${y}) scale(${s})`}>
    <path d="M-2800,0 Q-1200,-520 0,-640 Q1200,-560 2800,0 Z" fill={dk('#9AA07A', dark + 0.1)} stroke={LN} strokeWidth={5} />
    <g transform="translate(0,-660)"><rect x={-360} y={-260} width={720} height={260} fill={dk('#C8BCA4', dark)} stroke={LN} strokeWidth={5} />{[-360, -200, -40, 120, 280].map((x) => <rect key={x} x={x} y={-310} width={80} height={60} fill={dk('#C8BCA4', dark)} stroke={LN} strokeWidth={4} />)}</g>
    {Array.from({ length: 12 }, (_, i) => { const x = -2200 + i * 380, h = 240 + (i % 3) * 60, yy = -Math.max(0, 560 - Math.abs(x) * 0.25) * 0.8; return <g key={i}><rect x={x} y={yy - h} width={320} height={h} fill={dk(['#EFE6D2', '#E8D2B0', '#F4EEE2'][i % 3], dark)} stroke={LN} strokeWidth={4} /><path d={`M${x - 20},${yy - h} L${x + 160},${yy - h - 90} L${x + 340},${yy - h} Z`} fill={dk('#B5583A', dark)} stroke={LN} strokeWidth={4} /></g>; })}
    <g transform="translate(1600,0)"><rect x={-120} y={-560} width={240} height={560} fill={dk('#E8DCC4', dark)} stroke={LN} strokeWidth={5} />{[-120, -40, 40].map((x) => <rect key={x} x={x} y={-610} width={70} height={50} fill={dk('#E8DCC4', dark)} stroke={LN} strokeWidth={4} />)}</g>
  </g>
);
/** Julfar's ruins today: low broken mud walls in the sand */
export const Ruins: React.FC<{ y: number; s?: number; dark?: number }> = ({ y, s = 1, dark = 0 }) => (
  <g transform={`translate(0,${y}) scale(${s})`}>
    {[-1800, -900, 100, 1100].map((x, i) => <g key={i}><path d={`M${x},0 L${x},-${120 + (i % 3) * 60} L${x + 120},-${150 + (i % 2) * 80} L${x + 220},-${90 + (i % 3) * 40} L${x + 360},-${130 + (i % 2) * 50} L${x + 420},0 Z`} fill={dk('#C49A68', dark)} stroke={LN} strokeWidth={5} /><path d={`M${x + 300},0 L${x + 360},-${130 + (i % 2) * 50} L${x + 420},0 Z`} fill={dk('#A47A50', dark)} /></g>)}
  </g>
);

// ---------- things ----------
/** the kamal: a small wooden board with a knotted string; s scale, knots shown */
export const Kamal: React.FC<{ x: number; y: number; s?: number; rot?: number; str?: number }> = ({ x, y, s = 1, rot = 0, str = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-48} width={140} height={96} rx={6} fill="#B07A44" stroke={LN} strokeWidth={5} /><rect x={36} y={-48} width={34} height={96} fill="#8A5A30" />
    <path d={`M0,0 L${-260 * str},${40 * str}`} stroke="#EFE2C6" strokeWidth={5} />
    {[0.3, 0.5, 0.7, 0.9].map((k) => <circle key={k} cx={-260 * str * k} cy={40 * str * k} r={8} fill="#EFE2C6" stroke={LN} strokeWidth={2} />)}
  </g>
);
/** the 32-point star ring around a horizon centre (cx, cy), radius r, drawn on by t 0..1 */
export const StarRing: React.FC<{ cx: number; cy: number; r: number; t: number; f: number }> = ({ cx, cy, r, t, f }) => (
  <g>
    <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.34} fill="none" stroke="#F2D58A" strokeWidth={6} strokeDasharray={`${t * 2 * Math.PI * r} 99999`} opacity={0.9} />
    {Array.from({ length: 32 }, (_, i) => { const a = (i / 32) * Math.PI * 2; const on = clamp(t * 32 - i); const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.34; return <g key={i} opacity={on}><path d={`M${px},${py} L${cx + Math.cos(a) * (r + 60)},${cy + Math.sin(a) * (r + 60) * 0.34}`} stroke="#F2D58A" strokeWidth={4} /><circle cx={cx + Math.cos(a) * (r + 80)} cy={cy + Math.sin(a) * (r + 80) * 0.34} r={10 + (i % 4 === 0 ? 6 : 0)} fill="#FFF4DC" opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 15 + i))} /></g>; })}
  </g>
);
/** a manuscript book, open: title on the left page, diagrams on the right (kind 'stars'|'moon'|'coast'|'verse'|'page') */
export const Manuscript: React.FC<{ x: number; y: number; s?: number; title?: string; kind?: string; flip?: number; f?: number }> = ({ x, y, s = 1, title, kind = 'stars', flip = 0, f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-620,40 L-620,-520 Q-320,-560 0,-500 Q320,-560 620,-520 L620,40 Q320,0 0,60 Q-320,0 -620,40 Z" fill="#6A3A22" stroke={LN} strokeWidth={6} />
    <path d="M-580,10 L-580,-490 Q-300,-520 -10,-470 L-10,40 Q-300,-10 -580,10 Z" fill="#F2E6C8" stroke={LN} strokeWidth={4} />
    <path d="M580,10 L580,-490 Q300,-520 10,-470 L10,40 Q300,-10 580,10 Z" fill="#F4ECD4" stroke={LN} strokeWidth={4} />
    {title && <text x={-295} y={-380} textAnchor="middle" fontFamily="Fraunces" fontWeight={800} fontSize={46} fill="#7A2A2A">{title}</text>}
    {Array.from({ length: title ? 7 : 10 }, (_, j) => <rect key={j} x={-520} y={(title ? -300 : -430) + j * 42} width={440 * (0.55 + rnd(j + 3) * 0.45)} height={10} fill="#5A5048" opacity={0.55} />)}
    {kind === 'stars' && <g transform="translate(295,-230)"><circle r={170} fill="none" stroke="#7A2A2A" strokeWidth={5} />{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <path key={i} d={`M0,0 L${Math.cos(a) * 170},${Math.sin(a) * 170}`} stroke="#7A2A2A" strokeWidth={2} opacity={0.6} />; })}<circle r={14} fill="#C9A24A" /></g>}
    {kind === 'moon' && <g transform="translate(295,-230)">{Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; const cx = Math.cos(a) * 150, cy = Math.sin(a) * 150; return <g key={i}><circle cx={cx} cy={cy} r={30} fill="#F2D58A" stroke={LN} strokeWidth={3} /><circle cx={cx + 30 * Math.cos(i)} cy={cy} r={28} fill="#F4ECD4" /></g>; })}</g>}
    {kind === 'coast' && <path d="M120,-420 Q200,-300 160,-200 Q260,-120 220,-20 M420,-440 Q380,-320 460,-220 Q400,-100 480,-10" stroke="#2E6B55" strokeWidth={8} fill="none" />}
    {kind === 'verse' && Array.from({ length: 9 }, (_, j) => <g key={j}><rect x={60} y={-430 + j * 46} width={220} height={10} fill="#5A5048" opacity={0.55} /><rect x={320} y={-430 + j * 46} width={220} height={10} fill="#5A5048" opacity={0.55} /></g>)}
    {flip > 0 && flip < 1 && <path d={`M10,-470 Q${300 - flip * 600},-560 ${580 - flip * 1160},-490 L${580 - flip * 1160},10 Q${300 - flip * 600},-30 10,40 Z`} fill="#FFF8E6" stroke={LN} strokeWidth={4} />}
  </g>
);
/** a closed book standing, its title on the cover */
export const BookCover: React.FC<{ x: number; y: number; s?: number; title: string; sub?: string; c?: string }> = ({ x, y, s = 1, title, sub, c = '#2E4A3A' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-300} y={-820} width={600} height={820} rx={14} fill={c} stroke={LN} strokeWidth={6} /><rect x={210} y={-820} width={90} height={820} fill={dk(c, 0.3)} />
    <rect x={-250} y={-760} width={440} height={700} fill="none" stroke="#C9A24A" strokeWidth={5} />
    {title.split('\n').map((t, i) => <text key={i} x={-30} y={-560 + i * 70} textAnchor="middle" fontFamily="Fraunces" fontWeight={800} fontSize={54} fill="#F2D58A">{t}</text>)}
    {sub && <text x={-30} y={-180} textAnchor="middle" fontFamily="Fraunces" fontStyle="italic" fontSize={40} fill="#E8D8B8">{sub}</text>}
  </g>
);
/** a verse scroll unrolling to open 0..1 */
export const Scroll: React.FC<{ x: number; y: number; s?: number; open?: number; title?: string; ships?: boolean }> = ({ x, y, s = 1, open = 1, title, ships }) => {
  const w = 120 + 1100 * clamp(open);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-w / 2} y={-560} width={w} height={600} fill="#F2E6C8" stroke={LN} strokeWidth={5} />
      {open > 0.4 && Array.from({ length: 9 }, (_, j) => <g key={j} opacity={clamp((open - 0.4) * 3)}><rect x={-w / 2 + 70} y={-400 + j * 44} width={w * 0.38} height={10} fill="#5A5048" opacity={0.55} /><rect x={w * 0.04} y={-400 + j * 44} width={w * 0.38} height={10} fill="#5A5048" opacity={0.55} /></g>)}
      {title && open > 0.5 && <text x={0} y={-470} textAnchor="middle" fontFamily="Fraunces" fontWeight={800} fontSize={48} fill="#7A2A2A">{title}</text>}
      {ships && open > 0.7 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${w / 2 - 160 - i * 70},${-60}) scale(0.35)`}><path d="M-60,0 L60,0 L40,24 L-40,24 Z" fill="#6A3A22" /><rect x={-3} y={-80} width={6} height={80} fill="#5A3A2A" /><path d="M-40,-70 L40,-70 L40,-20 L-40,-20 Z" fill="#F6EBD2" stroke="#C8102E" strokeWidth={6} /></g>)}
      {[-w / 2, w / 2].map((xx, i) => <rect key={i} x={xx - 30} y={-600} width={60} height={680} rx={30} fill="#8A5A30" stroke={LN} strokeWidth={5} />)}
    </g>
  );
};
/** a pass paper (cartaz) with a red seal */
export const Pass: React.FC<{ x: number; y: number; s?: number; seal?: number }> = ({ x, y, s = 1, seal = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-360} y={-560} width={720} height={540} fill="#F2E6C8" stroke={LN} strokeWidth={5} transform="rotate(-3)" />
    <text x={-10} y={-460} textAnchor="middle" fontFamily="Fraunces" fontWeight={800} fontSize={60} fill="#2a1420" transform="rotate(-3)">CARTAZ</text>
    {Array.from({ length: 6 }, (_, j) => <rect key={j} x={-290} y={-400 + j * 46} width={520 * (0.6 + rnd(j) * 0.4)} height={11} fill="#5A5048" opacity={0.55} transform="rotate(-3)" />)}
    <g transform={`translate(200,-110) scale(${0.4 + 0.6 * clamp(seal)})`} opacity={clamp(seal * 3)}><circle r={80} fill="#B01E2E" stroke={LN} strokeWidth={5} /><path d="M0,-50 V50 M-50,0 H50" stroke="#F2D58A" strokeWidth={14} /></g>
  </g>
);
/** a street sign on a pole and a gate plaque */
export const Sign: React.FC<{ x: number; y: number; s?: number; text: string }> = ({ x, y, s = 1, text }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-14} y={-700} width={28} height={700} fill="#5A5A64" stroke={LN} strokeWidth={4} />
    <rect x={-330} y={-760} width={660} height={130} rx={12} fill="#1E5A8A" stroke={LN} strokeWidth={6} /><rect x={-310} y={-742} width={620} height={94} rx={8} fill="none" stroke="#FFF4DC" strokeWidth={4} />
    <text x={0} y={-675} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={52} fill="#FFF4DC">{text}</text>
  </g>
);
/** a fictional starship (no real design), a simple saucer and hull */
export const Starship: React.FC<{ x: number; y: number; s?: number; f: number; label?: string }> = ({ x, y, s = 1, f, label }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={420} ry={90} fill="#C8CDD8" stroke={LN} strokeWidth={6} /><ellipse cx={0} cy={-20} rx={200} ry={40} fill="#E4E8F0" stroke={LN} strokeWidth={4} />
    <path d="M-80,60 L-500,170 L-560,140 L-140,40 Z" fill="#AEB4C2" stroke={LN} strokeWidth={5} /><path d="M80,60 L240,200 L-40,200 Z" fill="#AEB4C2" stroke={LN} strokeWidth={5} />
    {[-1, 1].map((d) => <ellipse key={d} cx={-520} cy={150 + d * 0} rx={90} ry={22} fill="#7AD8FF" opacity={0.6 + 0.3 * Math.sin(f / 5)} />)}
    {label && <text x={0} y={10} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={44} fill="#2a1420">{label}</text>}
  </g>
);
export { Glow };
