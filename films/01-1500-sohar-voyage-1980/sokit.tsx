// The Sohar voyage (1980-1981): this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side,
// one light edge). Tim Severin (plain cartoon figure), Omani sailors, the Sur yard's workers in green smocks, Indian
// craftsmen, scientists, Chinese welcomers, a storyteller, al-Muqaddasi, Abu Ubayda. Sets: the Sohar (a two-masted
// sewn ship with lateen sails: build frame, calm, broken yard, spare sail, flashing light), the stitched seam, an
// elephant hauling a log, rope coils and husk piles, a tanker and a container ship, a navy patrol boat, the Singapore
// and Canton skylines (with an old plain minaret), the Muscat roundabout with cars, shark fins, a shark, a diver,
// the Belitung wreck and its bowls, the tale-book pictures (whale island, the roc, rubies), and the map's China,
// Borneo and Java patches, pins and the voyage routes.
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Glow } from '../engine/stage';
import { Palm } from '../engine/nature';
import { LN, omani } from './gulfkit';
import { GKC, SPINS, ROUTES, ll } from './gskit';

const dk = (c: string, k = 0.25) => mix(c, '#1a0f2e', k);

// ---------- cast ----------
const ARABS = ['#B87D55', '#A8704C', '#C98A62', '#9A6646', '#C48E66'];
const IND = ['#8E5B40', '#7A4E34', '#9A6646', '#6A432C'];
Object.assign(GKC, {
  severin: { skin: '#EDBD96', hair: 'short', hairColor: '#6A4A30', outfit: 'vest', top: '#E8DCC0', trim: '#8A7A5A', bottom: '#5A6A4A', shoe: '#4A3020', hat: 'none', beard: true, mustache: true, eye: '#3A5A7A', seed: 3101 },
  severinD: { skin: '#EDBD96', hair: 'short', hairColor: '#6A4A30', outfit: 'vest', top: '#F4F0E6', trim: '#8A7A5A', bottom: '#3A4A5A', shoe: '#4A3020', hat: 'none', beard: true, mustache: true, eye: '#3A5A7A', seed: 3102 },
  muq: { skin: '#B87D55', hair: 'short', hairColor: '#4A4A4A', outfit: 'coat', top: '#2E4A3A', trim: '#E6DCC6', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'pagri', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 3103 },
  ubayda: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#C9A24A', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'massar', hatColor: '#2F6B55', beard: true, mustache: true, seed: 3104 },
  teller: { skin: '#9A6646', hair: 'short', hairColor: '#E8E3DA', outfit: 'coat', top: '#7A4B2A', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'massar', hatColor: '#B5473C', beard: true, mustache: true, seed: 3105 },
  sindbad: { skin: '#C48E66', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#2B3A67', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#C9A24A', hat: 'pagri', hatColor: '#E39A2B', beard: true, mustache: true, seed: 3106 },
  offc: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#C9A24A', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'massar', hatColor: '#7A2A5A', mustache: true, seed: 3107 },
  master: { skin: '#7A4E34', hair: 'short', hairColor: '#2A2A2A', outfit: 'vest', top: '#F4F0E6', trim: '#8A8A8A', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'none', mustache: true, seed: 3108 },
  doc: { skin: '#F0C6A0', hair: 'short', hairColor: '#8A6A3A', outfit: 'vest', top: '#9FC0D8', trim: '#F4F0E6', bottom: '#3A4A5A', shoe: '#2A1A10', hat: 'none', glasses: true, seed: 3109 },
  sci: { skin: '#EDBD96', hair: 'short', hairColor: '#C8A050', outfit: 'vest', top: '#E8C870', trim: '#F4F0E6', bottom: '#5A5A64', shoe: '#2A1A10', hat: 'none', beard: true, seed: 3110 },
  cam: { skin: '#E6B48C', hair: 'short', hairColor: '#2A1A10', outfit: 'vest', top: '#5A7A5A', trim: '#F4F0E6', bottom: '#3A3A44', shoe: '#2A1A10', hat: 'none', mustache: true, seed: 3111 },
  cook: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: '#F4F0E6', trim: '#C8402E', bottom: '#3A4A5A', shoe: '#2A1A10', hat: 'none', mustache: true, seed: 3112 },
  cnmin: { skin: '#E8C49A', hair: 'short', hairColor: '#C8C2B6', outfit: 'suit', top: '#3A4A5A', trim: '#F4F0E6', bottom: '#3A4A5A', shoe: '#1A1210', hat: 'none', glasses: true, seed: 3113 },
});
for (let i = 0; i < 14; i++) {
  (GKC as any)['gs' + i] = { ...omani(i + 5), skin: ARABS[i % 5], top: ['#2F7A4A', '#3A8A55', '#2A6A40'][i % 3], hat: i % 3 ? 'massar' : 'none' };
  (GKC as any)['in' + i] = { ...omani(i + 2), skin: IND[i % 4], top: ['#F4F0E6', '#E9DDC4', '#D8E0C8'][i % 3], bottom: '#F4F0E6', hat: i % 2 ? 'none' : 'pagri', hatColor: '#F4F0E6', beard: false };
  (GKC as any)['cn' + i] = { skin: ['#F0D0A8', '#E8C49A', '#F2D6B0'][i % 3], hair: 'short', hairColor: '#1A1210', outfit: i % 3 ? 'vest' : 'suit', top: ['#2E4A6A', '#F4F0E6', '#5A3A2A', '#3A5A4A'][i % 4], trim: '#F4F0E6', bottom: '#2B2438', shoe: '#1A1210', hat: 'none', seed: 3200 + i };
  (GKC as any)['wx' + i] = { skin: ['#F0C6A0', '#EDBD96', '#E6B48C'][i % 3], hair: 'short', hairColor: ['#6A4A30', '#C8A050', '#2A1A10'][i % 3], outfit: 'vest', top: ['#E8DCC0', '#9FC0D8', '#F4F0E6'][i % 3], trim: '#8A7A5A', bottom: '#5A6A4A', shoe: '#2A1A10', hat: 'none', beard: i % 2 === 0, seed: 3300 + i };
}

for (const k of Object.keys(GKC)) { const L = (GKC as any)[k]; if (L && L.outfit === 'vest' && !L.vest) L.vest = L.top; }

// ---------- map: pins, routes, land patches ----------
type LL = [number, number];
Object.assign(SPINS, {
  sur: [[59.53, 22.57], 'SUR'], sohar: [[56.75, 24.35], 'SOHAR'], muscat: [[58.59, 23.61], 'MUSCAT'], galle: [[80.22, 6.03], 'GALLE'],
  sabang: [[95.32, 5.89], 'SABANG'], singapore: [[103.82, 1.29], 'SINGAPORE'], canton: [[113.26, 23.13], 'CANTON'], hongkong: [[114.17, 22.3], 'HONG KONG'],
  belitung: [[107.9, -2.9], 'BELITUNG'], basra: [[47.8, 30.5], 'BASRA'], siraf: [[52.3, 27.7], 'SIRAF'],
});
Object.assign(ROUTES, {
  leg1: [[59.53, 22.57], [60.5, 20], [66, 15.5], [72, 12.5], [75.78, 11.25]],
  leg2: [[75.78, 11.25], [76.2, 8], [78, 6.3], [80.22, 6.03]],
  leg3: [[80.22, 6.03], [85, 4.5], [90, 4.8], [95.32, 5.89]],
  leg4: [[95.32, 5.89], [98, 4.2], [100.5, 2.8], [102.5, 1.6], [103.82, 1.29]],
  leg5: [[103.82, 1.29], [106, 3.5], [109.5, 8], [112, 14], [114, 19], [113.8, 22], [113.26, 23.13]],
  voyage: [[59.53, 22.57], [60.5, 20], [66, 15.5], [72, 12.5], [75.78, 11.25], [76.2, 8], [78, 6.3], [80.22, 6.03], [85, 4.5], [90, 4.8], [95.32, 5.89], [98, 4.2], [100.5, 2.8], [102.5, 1.6], [103.82, 1.29], [106, 3.5], [109.5, 8], [112, 14], [114, 19], [113.8, 22], [113.26, 23.13]],
  oldroad: [[56.75, 24.35], [58.9, 23.2], [61, 20], [66, 15.5], [72, 11], [77, 7], [82, 5.5], [92, 5], [98, 3.8], [102.25, 2.2], [104, 2], [107, 6], [110, 11], [113, 17], [113.26, 23.13]],
  home: [[114.17, 22.3], [112, 15], [108, 7], [104.5, 1.6], [99, 4], [92, 5.5], [82, 5.4], [74, 10], [66, 16], [60.5, 21], [58.59, 23.61]],
  jewel: [[58.59, 23.61], [61, 20], [68, 13], [76, 7], [80.22, 6.03], [86, 4.8], [94, 5.2], [98, 4], [101, 2.6], [103.82, 1.29]],
  wreckway: [[107.9, -2.9], [105, -0.5], [104, 1.5], [98, 4], [90, 5], [80, 5.5], [70, 10], [62, 18], [56.75, 24.35]],
});
const CHINA: LL[] = [[86, 22], [92, 22], [106, 21.4], [108, 21.6], [110, 21], [112, 21.8], [114, 22.2], [116.5, 23], [118, 24.5], [120, 26.5], [121.5, 30], [122, 32], [121, 37], [118, 38], [120, 40], [124, 40], [130, 43], [135, 48], [86, 48]];
const HAINAN: LL[] = [[108.6, 19.2], [110, 20.1], [111, 19.6], [110.4, 18.4], [109.2, 18.3]];
const BORNEO: LL[] = [[109, 1.8], [111, 2.7], [113.5, 3.5], [116, 6.8], [119, 5], [118, 1], [116.5, -3.8], [114, -3.5], [110.5, -3], [109, -0.5]];
const JAVA: LL[] = [[105.5, -6.8], [110, -6.9], [114.5, -7.8], [114, -8.6], [110, -8.1], [106, -7.4]];
const BELI: LL[] = [[107.5, -2.6], [108.3, -2.55], [108.4, -3.25], [107.6, -3.3]];
const LUZON: LL[] = [[120, 18.5], [122, 18.5], [122.2, 16], [124, 13], [121, 13.5], [120, 16]];
const TAIWAN: LL[] = [[120.2, 23], [121, 25.2], [122, 25], [121, 22]];
const poly = (pts: LL[]) => 'M' + pts.map((p) => ll(p).map((v) => v.toFixed(0)).join(',')).join(' L') + ' Z';
/** China, Hainan, Borneo, Java, Belitung, Luzon and Taiwan so the far end of the road sits on land */
export const MapChina: React.FC = () => (
  <g>{[CHINA, HAINAN, BORNEO, JAVA, BELI, LUZON, TAIWAN].map((p, i) => <g key={i}><path d={poly(p)} fill="#C9A870" transform="translate(8,10)" /><path d={poly(p)} fill="#E9D2A4" stroke="#7A5A3A" strokeWidth={5} strokeLinejoin="round" /></g>)}</g>
);

// ---------- the Sohar ----------
/** the sewn ship. build 0..1 draws only keel, ribs and planks (yard mode); masts false hides the rig; calm: sails hang limp;
 *  snap 0..1: the main yard breaks and falls; spare: a small sail on a short spar; strobe: a flashing light at the masthead;
 *  furl: sails bundled on the yards (the monument); stitch: show stitch rows; crew n small figures on deck */
export const SoharShip: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; build?: number; masts?: boolean; calm?: boolean; snap?: number; spare?: boolean; strobe?: boolean; furl?: boolean; crew?: number; dark?: number; still?: boolean; heel?: number }> = ({ x, y, s = 1, f, dir = 1, build = 1, masts = true, calm = false, snap = 0, spare = false, strobe = false, furl = false, crew = 0, dark = 0, still = false, heel = 0 }) => {
  const bob = still ? 0 : Math.sin(f / 16) * 10, rock = still ? 0 : Math.sin(f / 21) * 2.2 + heel;
  const hull = dk('#9C6B45', dark), hullD = dk('#7A5034', dark), wood = dk('#5A3A2A', dark);
  const sail = dk(calm ? '#E6DCC4' : '#F6EBD2', dark), sailD = dk('#D8CCB0', dark);
  const belly = calm ? 0 : 60 + Math.sin(f / 11) * 14;
  const B = clamp(build);
  const hullPath = 'M-730,-290 L-650,-150 L620,-150 L790,-350 L720,-120 Q320,70 -320,60 Q-620,40 -730,-290 Z';
  const rows = [-110, -60, -10];
  const stitches = (yy: number) => Array.from({ length: 30 }, (_, i) => { const xx = -620 + i * 44; if (xx > 640 + (yy + 150) * 0.3) return null; return <path key={i} d={`M${xx},${yy - 9} L${xx + 8},${yy + 9}`} stroke={dk('#E8D8A8', dark)} strokeWidth={5} />; });
  if (B < 1) {
    const ribs = 14, pl = Math.round(B * 10);
    return (
      <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
        <path d="M-760,40 L780,40" stroke={hullD} strokeWidth={34} strokeLinecap="round" />
        <path d="M770,40 L820,-360" stroke={hullD} strokeWidth={30} strokeLinecap="round" /><path d="M-750,40 L-770,-300" stroke={hullD} strokeWidth={30} strokeLinecap="round" />
        {Array.from({ length: ribs }, (_, i) => { const xx = -640 + i * 96; const h = 170 + Math.sin((i / (ribs - 1)) * Math.PI) * 30; const on = clamp(B * 3 - i / ribs); return on > 0 ? <path key={i} d={`M${xx},40 Q${xx + 10},${-h * 0.5} ${xx},${-h}`} stroke={hull} strokeWidth={22} fill="none" opacity={on} /> : null; })}
        {Array.from({ length: pl }, (_, i) => { const yy = 20 - i * 18; return <g key={'p' + i}><path d={`M-680,${yy} Q0,${yy + 30} 700,${yy - (i > 5 ? 40 : 0)}`} stroke={hull} strokeWidth={20} fill="none" />{Array.from({ length: 16 }, (_, j) => <path key={j} d={`M${-600 + j * 80},${yy + 2 + Math.sin(j) * 3} l6,14`} stroke="#E8D8A8" strokeWidth={4} />)}</g>; })}
        {[-800, 820].map((xx, i) => <g key={i}><rect x={xx - 30} y={40} width={60} height={60} fill="#6A5A4A" stroke={LN} strokeWidth={4} /></g>)}
      </g>
    );
  }
  // yards: main from fore-low (590,-420) to top (-540,-1320); mizzen (-230,-380) to (-840,-920)
  const mf: [number, number] = [590, -420], mt: [number, number] = [-540, -1320];
  const bk: [number, number] = [mf[0] + (mt[0] - mf[0]) * 0.55, mf[1] + (mt[1] - mf[1]) * 0.55];
  const ang = snap * 95; // degrees the top piece swings down
  const a0 = Math.atan2(mt[1] - bk[1], mt[0] - bk[0]) - (ang * Math.PI) / 180;
  const lenTop = Math.hypot(mt[0] - bk[0], mt[1] - bk[1]);
  const tipS: [number, number] = snap > 0 ? [bk[0] + Math.cos(a0) * lenTop, Math.min(-170, bk[1] + Math.sin(a0) * lenTop)] : mt;
  const strobeOn = strobe && Math.floor(f / 7) % 3 === 0;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rock}) scale(${s * dir},${s})`}>
      {masts && <g>
        {/* mizzen */}
        <rect x={-500} y={-860} width={22} height={720} fill={wood} stroke={LN} strokeWidth={4} transform="rotate(-5 -489 -150)" />
        {!furl && <path d={`M-230,-380 L-840,-920 Q${-760 + belly * 0.6},-520 -760,-200 Z`} fill={sail} stroke={LN} strokeWidth={5} strokeLinejoin="round" />}
        {calm && !furl && [0, 1, 2].map((i) => <path key={i} d={`M${-360 - i * 120},${-480 - i * 110} q20,150 0,${240 + i * 30}`} stroke={sailD} strokeWidth={6} fill="none" />)}
        <path d="M-230,-380 L-840,-920" stroke={wood} strokeWidth={14} strokeLinecap="round" />
        {furl && <path d="M-260,-400 L-810,-890" stroke={sailD} strokeWidth={34} strokeLinecap="round" />}
        {/* main mast */}
        <rect x={80} y={-1160} width={30} height={1010} fill={wood} stroke={LN} strokeWidth={4} transform="rotate(-6 95 -150)" />
        {!spare && !furl && (snap <= 0
          ? <><path d={`M${mf[0]},${mf[1]} L${mt[0]},${mt[1]} Q${-330 + belly},-640 -420,-190 Z`} fill={sail} stroke={LN} strokeWidth={6} strokeLinejoin="round" /><path d={`M${(mf[0] + mt[0]) / 2},${(mf[1] + mt[1]) / 2} Q${-100 + belly * 0.6},-560 -120,-180`} stroke={sailD} strokeWidth={5} fill="none" opacity={0.7} />
            {calm && [0, 1, 2, 3].map((i) => <path key={i} d={`M${300 - i * 200},${-560 - i * 170} q30,180 -10,${300 + i * 40}`} stroke={sailD} strokeWidth={7} fill="none" />)}</>
          : <path d={`M${mf[0]},${mf[1]} L${bk[0]},${bk[1]} L${tipS[0]},${tipS[1]} Q${-200},${-160} -420,-190 Z`} fill={sail} stroke={LN} strokeWidth={6} strokeLinejoin="round" opacity={0.95} />)}
        {!spare && !furl && <path d={`M${mf[0]},${mf[1]} L${bk[0]},${bk[1]}`} stroke={wood} strokeWidth={20} strokeLinecap="round" />}
        {!spare && !furl && <path d={`M${bk[0]},${bk[1]} L${tipS[0]},${tipS[1]}`} stroke={wood} strokeWidth={20} strokeLinecap="round" />}
        {snap > 0 && snap < 0.6 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${bk[0]},${bk[1]} l${Math.cos(i * 1.3) * 80 * snap * 2},${Math.sin(i * 1.3) * 80 * snap * 2}`} stroke="#F2D58A" strokeWidth={8} />)}
        {furl && <><path d={`M${mf[0]},${mf[1]} L${mt[0]},${mt[1]}`} stroke={wood} strokeWidth={20} strokeLinecap="round" /><path d={`M${mf[0] - 30},${mf[1] - 20} L${mt[0] + 40},${mt[1] + 50}`} stroke={sailD} strokeWidth={44} strokeLinecap="round" /></>}
        {spare && <><path d="M420,-360 L-260,-900" stroke={wood} strokeWidth={16} strokeLinecap="round" /><path d={`M420,-360 L-260,-900 Q${-120 + belly * 0.7},-480 -200,-190 Z`} fill={sail} stroke={LN} strokeWidth={6} strokeLinejoin="round" /></>}
        {/* rigging lines */}
        <path d="M95,-1150 L760,-330 M95,-1150 L-700,-260" stroke={dk('#3A2A20', dark)} strokeWidth={3} opacity={0.7} />
        {strobe && <g><circle cx={30} cy={-1170} r={22} fill={strobeOn ? '#FFFFFF' : '#8A8A8A'} stroke={LN} strokeWidth={4} />{strobeOn && <Glow x={30} y={-1170} r={340} color="#FFFFFF" o={0.85} />}</g>}
      </g>}
      {Array.from({ length: crew }, (_, i) => <g key={i} transform={`translate(${-440 + i * 150},${-150 + Math.sin(f / 9 + i) * 3})`}><path d="M-26,0 L-20,-60 L20,-60 L26,0 Z" fill={['#F4F0E6', '#2F7A4A', '#E8DCC0', '#9FC0D8'][i % 4]} stroke={LN} strokeWidth={3} /><circle cx={0} cy={-84} r={26} fill={['#B87D55', '#EDBD96', '#A8704C', '#C98A62'][i % 4]} stroke={LN} strokeWidth={3} />{i % 2 === 0 && <path d="M-28,-96 Q0,-130 28,-96 Z" fill={['#2F6B55', '#E39A2B', '#B5473C'][i % 3]} stroke={LN} strokeWidth={3} />}</g>)}
      <path d={hullPath} fill={hull} stroke={LN} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-320,60 Q320,70 720,-120 L760,-200 Q300,20 -300,30 Z" fill={hullD} opacity={0.7} />
      {rows.map((yy, i) => <g key={i}><path d={`M-660,${yy} Q0,${yy + 20} ${700 - i * 20},${yy - 10}`} stroke={dk('#6A4630', dark)} strokeWidth={5} fill="none" />{stitches(yy + 6)}</g>)}
      <path d="M-650,-150 L620,-150" stroke={dk('#F2E6CC', dark)} strokeWidth={10} />
      <path d="M-700,-250 L-650,-150" stroke={dk('#F2E6CC', dark)} strokeWidth={8} />
    </g>
  );
};

/** a close look at two planks stitched together: holes, cord pulled through by t 0..1, a needle on the moving end; swell 0..1 shows wadding swelling */
export const Seam: React.FC<{ x: number; y: number; s?: number; t?: number; f: number; swell?: number; wet?: number }> = ({ x, y, s = 1, t = 1, f, swell = 0, wet = 0 }) => {
  const n = 8, done = t * n;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-1, 1].map((d) => <g key={d}><rect x={-900} y={d < 0 ? -330 : 20} width={1800} height={310} fill={d < 0 ? '#A8754A' : '#9C6B45'} stroke={LN} strokeWidth={7} />{Array.from({ length: 6 }, (_, j) => <path key={j} d={`M-880,${(d < 0 ? -300 : 50) + j * 50} Q0,${(d < 0 ? -290 : 60) + j * 50 + Math.sin(j) * 10} 880,${(d < 0 ? -300 : 50) + j * 50}`} stroke="#8A5A36" strokeWidth={4} fill="none" opacity={0.6} />)}</g>)}
      <rect x={-900} y={-22 - swell * 14} width={1800} height={44 + swell * 28} fill={mix('#B89A62', '#7A6A4A', wet)} stroke={LN} strokeWidth={4} />
      {Array.from({ length: 40 }, (_, j) => <path key={j} d={`M${-880 + j * 45},${-10 - swell * 10} q10,${10 + swell * 10} 20,0`} stroke="#8A7040" strokeWidth={3} fill="none" />)}
      {Array.from({ length: n }, (_, i) => { const xx = -770 + i * 220; const on = clamp(done - i); return <g key={i}><circle cx={xx} cy={-90} r={18} fill="#3A2418" /><circle cx={xx + 40} cy={90} r={18} fill="#3A2418" />{on > 0 && <path d={`M${xx},-90 L${xx + 40 * on},${-90 + 180 * on}`} stroke="#E8D8A8" strokeWidth={14} strokeLinecap="round" />}{on > 0.99 && <path d={`M${xx + 40},90 Q${xx + 140},40 ${xx + 220},-90`} stroke="#D8C898" strokeWidth={10} fill="none" opacity={0.7} />}</g>; })}
      {t < 1 && (() => { const i = Math.floor(done), k = done - i; const xx = -770 + i * 220 + 40 * k; const yy = -90 + 180 * k; return <g transform={`translate(${xx},${yy - 60}) rotate(${20 + Math.sin(f / 4) * 6})`}><rect x={-8} y={-140} width={16} height={180} rx={6} fill="#C8C8D0" stroke={LN} strokeWidth={3} /></g>; })()}
      {wet > 0 && Array.from({ length: 10 }, (_, j) => <circle key={j} cx={-800 + j * 170 + Math.sin(f / 7 + j) * 10} cy={-60 + ((f * 2 + j * 40) % 120)} r={10} fill="#9FD0E8" opacity={0.7 * wet} />)}
    </g>
  );
};

/** an elephant walking, a log on a rope behind it */
export const Elephant: React.FC<{ x: number; y: number; s?: number; f: number; log?: boolean; dir?: 1 | -1 }> = ({ x, y, s = 1, f, log = true, dir = 1 }) => {
  const st = Math.sin(f / 6), g = '#8A8A96', gd = '#6E6E7A';
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      {log && <><path d={`M-260,-200 L-700,-40`} stroke="#C8B080" strokeWidth={8} /><g transform={`translate(-1150,-60) rotate(${st * 1.5})`}><rect x={-480} y={-70} width={960} height={140} rx={70} fill="#8A5A36" stroke={LN} strokeWidth={6} /><ellipse cx={480} cy={0} rx={40} ry={70} fill="#C8A070" stroke={LN} strokeWidth={5} /><circle cx={480} cy={0} r={30} fill="none" stroke="#8A6A40" strokeWidth={4} /></g></>}
      {[[-180, 1], [130, -1], [-120, -1], [190, 1]].map(([lx, ph], i) => <rect key={i} x={lx - 45 + st * 20 * ph} y={-170} width={90} height={190} rx={30} fill={i < 2 ? gd : g} stroke={LN} strokeWidth={5} />)}
      <ellipse cx={0} cy={-300} rx={330} ry={210} fill={g} stroke={LN} strokeWidth={6} />
      <path d="M200,-420 Q340,-470 400,-360 Q440,-240 420,-80 Q415,-10 380,10" stroke={g} strokeWidth={70} fill="none" strokeLinecap="round" transform={`rotate(${st * 4} 380 -300)`} />
      <circle cx={320} cy={-380} r={130} fill={g} stroke={LN} strokeWidth={6} />
      <path d={`M240,-460 Q120,-480 110,-340 Q130,-230 250,-270 Z`} fill={gd} stroke={LN} strokeWidth={5} transform={`rotate(${Math.sin(f / 9) * 6} 250 -360)`} />
      <circle cx={370} cy={-410} r={14} fill="#1A1210" />
      <path d="M400,-310 q40,20 60,-10" stroke="#F4F0E6" strokeWidth={14} strokeLinecap="round" fill="none" />
      <path d="M-320,-300 q-50,40 -30,110" stroke={gd} strokeWidth={14} fill="none" />
    </g>
  );
};

/** coils of rope; n coils shown */
export const Coils: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 6 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => { const cx = -400 + (i % 4) * 260 + (Math.floor(i / 4) % 2) * 130; const cy = -Math.floor(i / 4) * 120; return <g key={i} transform={`translate(${cx},${cy})`}><ellipse cx={0} cy={0} rx={130} ry={60} fill="#B89A62" stroke={LN} strokeWidth={5} />{[0, 1, 2].map((j) => <ellipse key={j} cx={0} cy={-6 - j * 4} rx={110 - j * 28} ry={48 - j * 12} fill="none" stroke="#8A7040" strokeWidth={5} />)}<ellipse cx={0} cy={-18} rx={26} ry={12} fill="#5A4A30" /></g>; })}
  </g>
);
/** a pile of coconut husks growing with t */
export const Husks: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 1 }) => {
  const n = Math.round(clamp(t) * 60);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({ length: n }, (_, i) => { const row = Math.floor(Math.sqrt(i * 1.6)); const k = i - Math.floor(row * row / 1.6); const w = 12 - row; const xx = (k - (w > 0 ? w : 1) / 2) * 90 + (rnd(i) - 0.5) * 30; const yy = -row * 60; return <g key={i} transform={`translate(${xx},${yy}) rotate(${rnd(i + 4) * 60 - 30})`}><ellipse rx={56} ry={40} fill={['#A8783E', '#8E6232', '#B88A4E'][i % 3]} stroke={LN} strokeWidth={4} /><path d="M-40,-6 Q0,-24 40,-6" stroke="#6A4A26" strokeWidth={4} fill="none" /></g>; })}
    </g>
  );
};

// ---------- modern ships ----------
/** an oil tanker side on (very long, low, a white bridge at the stern); lights at night */
export const Tanker: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; lit?: boolean; c?: string }> = ({ x, y, s = 1, f, dir = 1, lit, c = '#7A2A2A' }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 40) * 3}) scale(${s * dir},${s})`}>
    <path d="M-2200,-260 L2050,-260 L2250,-120 L2150,80 L-2150,80 Z" fill={c} stroke={LN} strokeWidth={8} />
    <rect x={-2200} y={-260} width={4400} height={70} fill="#1E1A22" />
    <path d="M-2150,0 L2180,0" stroke="#1E1A22" strokeWidth={30} opacity={0.5} />
    <g transform="translate(-1800,-260)"><rect x={0} y={-520} width={420} height={520} fill="#F4F0E6" stroke={LN} strokeWidth={6} />{[0, 1, 2, 3].map((r) => <rect key={r} x={20} y={-480 + r * 110} width={380} height={44} fill={lit ? '#FFE08A' : '#3A4A5A'} />)}<rect x={300} y={-700} width={70} height={180} fill="#C8402E" stroke={LN} strokeWidth={5} /></g>
    {[-1000, -300, 400, 1100, 1700].map((xx) => <path key={xx} d={`M${xx},-260 L${xx},-320 L${xx + 300},-320 L${xx + 300},-260`} stroke="#5A5A64" strokeWidth={8} fill="none" />)}
    {lit && [[-1600, -800], [2100, -330]].map(([lx, ly], i) => <g key={i}><circle cx={lx} cy={ly} r={18} fill={i ? '#FF4040' : '#FFFFFF'} /><Glow x={lx} y={ly} r={160} color={i ? '#FF4040' : '#FFFFFF'} o={0.5} /></g>)}
  </g>
);
/** a container ship with stacked coloured boxes */
export const Boxer: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; lit?: boolean }> = ({ x, y, s = 1, f, dir = 1, lit }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 38 + 1) * 3}) scale(${s * dir},${s})`}>
    {Array.from({ length: 13 }, (_, i) => Array.from({ length: 3 }, (_, r) => <rect key={i + '-' + r} x={-1500 + i * 220} y={-380 - r * 110} width={210} height={104} fill={['#C8402E', '#2E6A9A', '#E8B84A', '#3A7A4A', '#8A4A8A'][(i * 3 + r) % 5]} stroke={LN} strokeWidth={4} />))}
    <path d="M-1800,-270 L1650,-270 L1850,-120 L1750,80 L-1750,80 Z" fill="#2B3A4A" stroke={LN} strokeWidth={8} />
    <g transform="translate(1350,-490)"><rect x={0} y={-320} width={260} height={320} fill="#F4F0E6" stroke={LN} strokeWidth={6} />{[0, 1, 2].map((r) => <rect key={r} x={16} y={-290 + r * 90} width={228} height={36} fill={lit ? '#FFE08A' : '#3A4A5A'} />)}</g>
  </g>
);
/** a grey navy patrol boat */
export const Patrol: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1 }> = ({ x, y, s = 1, f, dir = 1 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 13) * 6}) scale(${s * dir},${s})`}>
    <path d="M-600,-120 L520,-120 L680,-220 L600,40 L-560,40 Z" fill="#8A929C" stroke={LN} strokeWidth={6} />
    <rect x={-300} y={-330} width={360} height={210} fill="#AEB6C0" stroke={LN} strokeWidth={5} /><rect x={-260} y={-300} width={280} height={50} fill="#3A4A5A" />
    <rect x={-120} y={-520} width={20} height={190} fill="#5A5A64" /><path d={`M-100,-510 L${-20 + Math.sin(f / 5) * 6},-490 L-100,-470 Z`} fill="#C8102E" stroke={LN} strokeWidth={3} />
    <path d="M-560,0 L600,0" stroke="#5A626C" strokeWidth={12} />
  </g>
);

// ---------- places ----------
/** Singapore 1981: harbour cranes and towers */
export const SingaporeSky: React.FC<{ y: number; s?: number; f: number; dark?: number }> = ({ y, s = 1, f, dark = 0 }) => (
  <g transform={`translate(0,${y}) scale(${s})`}>
    {[[-1500, 900, '#C8C4BC'], [-1150, 1300, '#A8B4C0'], [-800, 1050, '#D8D0C0'], [-450, 1500, '#9AA8B8'], [-80, 1150, '#C8C0B0'], [260, 1700, '#B0BAC6'], [640, 1250, '#D0C8B8']].map(([x, h, c], i) => <g key={i}><rect x={x as number} y={-(h as number)} width={300} height={h as number} fill={dk(c as string, dark)} stroke={LN} strokeWidth={5} />{Array.from({ length: Math.floor((h as number) / 120) }, (_, r) => <rect key={r} x={(x as number) + 30} y={-(h as number) + 40 + r * 120} width={240} height={40} fill={dark > 0.3 ? (rnd(i * 9 + r) > 0.4 ? '#FFE08A' : '#3A4A5A') : '#6A7A8A'} opacity={0.8} />)}</g>)}
    {[1300, 1900, 2400].map((x, i) => <g key={'c' + i}><rect x={x} y={-1100} width={50} height={1100} fill={dk('#E8B84A', dark)} stroke={LN} strokeWidth={4} /><path d={`M${x - 500},-1100 L${x + 600},-1100`} stroke={dk('#E8B84A', dark)} strokeWidth={40} /><path d={`M${x + 25},-1100 L${x + 25},-1300 L${x - 500},-1100 M${x + 25},-1300 L${x + 600},-1100`} stroke={LN} strokeWidth={5} /><path d={`M${x + 300 + Math.sin(f / 40 + i) * 120},-1100 L${x + 300 + Math.sin(f / 40 + i) * 120},-700`} stroke={LN} strokeWidth={4} /></g>)}
  </g>
);
/** Canton 1981: river front blocks, a tall tower, and the old mosque's plain white minaret */
export const CantonSky: React.FC<{ y: number; s?: number; f: number; dark?: number; minaret?: boolean }> = ({ y, s = 1, f, dark = 0, minaret = true }) => (
  <g transform={`translate(0,${y}) scale(${s})`}>
    {Array.from({ length: 11 }, (_, i) => { const x = -2400 + i * 440, h = 380 + (i % 4) * 160 + (i === 6 ? 700 : 0); return <g key={i}><rect x={x} y={-h} width={400} height={h} fill={dk(['#D8CCB0', '#C8BCA4', '#E0D4BC', '#B8B0A0'][i % 4], dark)} stroke={LN} strokeWidth={5} />{Array.from({ length: Math.floor(h / 110) }, (_, r) => <rect key={r} x={x + 30} y={-h + 36 + r * 110} width={340} height={34} fill={dark > 0.3 ? '#FFE08A' : '#5A6A7A'} opacity={0.75} />)}</g>; })}
    {minaret && <g transform="translate(-700,0)"><rect x={-70} y={-1500} width={140} height={1500} fill={dk('#F4F0E6', dark)} stroke={LN} strokeWidth={6} /><rect x={30} y={-1500} width={40} height={1500} fill={dk('#D8D2C4', dark)} /><path d="M-90,-1500 L0,-1760 L90,-1500 Z" fill={dk('#E8E2D4', dark)} stroke={LN} strokeWidth={6} />{[-1200, -900, -600].map((yy) => <path key={yy} d={`M-70,${yy} L70,${yy}`} stroke="#C8C2B4" strokeWidth={6} />)}</g>}
    {[-1600, 1500].map((x, i) => <path key={i} d={`M${x - 220},-200 L${x},-360 L${x + 220},-200 Z`} fill={dk('#A8442E', dark)} stroke={LN} strokeWidth={5} />)}
  </g>
);
/** Muscat: the Hajar ridges and the roundabout island, the ship on its plinth, cars going round */
export const Roundabout: React.FC<{ f: number; dark?: number; lights?: number; cars?: number }> = ({ f, dark = 0, lights = 0, cars = 6 }) => {
  const rx = 1500, ry = 330;
  const carsL = Array.from({ length: cars }, (_, i) => { const a = f / 60 + (i / cars) * Math.PI * 2; return { a, x: Math.cos(a) * (rx + 260), y: Math.sin(a) * (ry + 90), i }; });
  const car = (c: { x: number; y: number; i: number; a: number }) => <g key={c.i} transform={`translate(${c.x},${c.y + 40}) scale(${(0.85 + 0.15 * Math.sin(c.a)) * (Math.cos(c.a + Math.PI / 2) > 0 ? 1 : -1)},${0.85 + 0.15 * Math.sin(c.a)})`}><rect x={-160} y={-110} width={320} height={90} rx={30} fill={['#F4F0E6', '#C8402E', '#2E6A9A', '#3A3A44', '#E8B84A', '#9AA4AE'][c.i % 6]} stroke={LN} strokeWidth={5} /><path d="M-90,-110 L-60,-170 L70,-170 L100,-110 Z" fill="#9FC0D8" stroke={LN} strokeWidth={4} /><circle cx={-90} cy={-20} r={34} fill="#1E1A22" /><circle cx={90} cy={-20} r={34} fill="#1E1A22" />{lights > 0 && <Glow x={150} y={-70} r={120} color="#FFE8A0" o={0.6 * lights} />}</g>;
  return (
    <g>
      <rect x={-4000} y={-60} width={8000} height={1600} fill={dk('#5A5A64', dark)} />
      {carsL.filter((c) => Math.sin(c.a) < 0).map(car)}
      <ellipse cx={0} cy={60} rx={rx + 40} ry={ry + 20} fill={dk('#E8DCC4', dark)} stroke={LN} strokeWidth={6} />
      <ellipse cx={0} cy={40} rx={rx} ry={ry} fill={dk('#6AA05A', dark)} stroke={LN} strokeWidth={5} />
      {[-1100, 1100].map((x, i) => <Palm key={i} x={x} y={40} s={1.1} seed={i + 2} />)}
      <rect x={-760} y={-40} width={1520} height={90} fill={dk('#D8C8A8', dark)} stroke={LN} strokeWidth={5} />
      <SoharShip x={0} y={-60} s={0.9} f={f} furl still dark={dark * 0.8} />
      {lights > 0 && <><Glow x={-500} y={-300} r={500} color="#FFE8A0" o={0.35 * lights} /><Glow x={500} y={-300} r={500} color="#FFE8A0" o={0.35 * lights} /></>}
      {carsL.filter((c) => Math.sin(c.a) >= 0).map(car)}
    </g>
  );
};

// ---------- the sea's creatures, the wreck ----------
/** shark fins circling a centre (cx, cy) on the water */
export const Fins: React.FC<{ cx: number; cy: number; f: number; n?: number; r?: number; s?: number }> = ({ cx, cy, f, n = 3, r = 900, s = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const a = f / 40 + (i / n) * Math.PI * 2; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.18; const d = Math.sin(a) > 0 ? 1 : -1; return <g key={i} transform={`translate(${x},${y}) scale(${s * d * -1},${s})`}><path d="M-70,0 Q-20,-60 30,-150 Q40,-60 90,0 Z" fill="#5A6470" stroke={LN} strokeWidth={5} /><path d="M-120,4 Q0,-10 140,4" stroke="#E8F2F8" strokeWidth={6} fill="none" opacity={0.8} /></g>; })}</g>
);
/** a shark seen underwater */
export const Shark: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1 }> = ({ x, y, s = 1, f, dir = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
    <path d={`M-520,${Math.sin(f / 5) * 40} L-640,-110 L-600,0 L-640,110 Z`} fill="#6A7480" stroke={LN} strokeWidth={5} />
    <path d="M-560,0 Q-200,-170 260,-80 Q420,-40 460,10 Q380,70 200,80 Q-200,110 -560,0 Z" fill="#7A8490" stroke={LN} strokeWidth={6} />
    <path d="M-400,20 Q-100,90 300,60" fill="none" stroke="#E8ECF0" strokeWidth={30} opacity={0.7} />
    <path d="M-60,-130 L20,-300 L120,-110 Z" fill="#6A7480" stroke={LN} strokeWidth={5} /><path d="M-20,60 L-80,200 L60,80 Z" fill="#6A7480" stroke={LN} strokeWidth={5} />
    <circle cx={330} cy={-20} r={12} fill="#1A1210" />{[0, 1, 2].map((i) => <path key={i} d={`M${170 - i * 30},-40 q-10,40 0,70`} stroke="#4A525C" strokeWidth={4} fill="none" />)}
  </g>
);
/** a diver underwater (mask, tank, fins), kicking */
export const Diver: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1 }> = ({ x, y, s = 1, f, dir = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
    {[-1, 1].map((d) => <g key={d} transform={`rotate(${Math.sin(f / 6) * 14 * d} -200 0)`}><path d="M-200,0 L-460,30 L-560,0 L-560,70 L-460,60 Z" fill={d < 0 ? '#2E4A6A' : '#3A5A7A'} stroke={LN} strokeWidth={4} /></g>)}
    <rect x={-240} y={-90} width={360} height={120} rx={60} fill="#1E2A3A" stroke={LN} strokeWidth={5} />
    <rect x={-160} y={-150} width={240} height={60} rx={30} fill="#C8C8D0" stroke={LN} strokeWidth={4} />
    <circle cx={190} cy={-40} r={70} fill="#E6B48C" stroke={LN} strokeWidth={5} /><rect x={180} y={-80} width={90} height={60} rx={14} fill="#9FD0E8" stroke={LN} strokeWidth={5} opacity={0.9} />
    <path d={`M100,0 L${260 + Math.sin(f / 9) * 20},${60 + Math.sin(f / 9) * 20}`} stroke="#1E2A3A" strokeWidth={34} strokeLinecap="round" />
  </g>
);
/** the Belitung wreck on the sand: ribs and stitch holes, piles of bowls (t 0..1 reveals the cargo) */
export const Wreck: React.FC<{ x: number; y: number; s?: number; t?: number; f: number }> = ({ x, y, s = 1, t = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={40} rx={1300} ry={160} fill="#C8B080" opacity={0.6} />
    <path d="M-1150,0 Q0,140 1150,0" stroke="#5A4A3A" strokeWidth={34} fill="none" strokeLinecap="round" />
    {Array.from({ length: 13 }, (_, i) => { const xx = -1000 + i * 166; return <path key={i} d={`M${xx},${50 + Math.sin(i) * 6} Q${xx + 20},${-80} ${xx - 10},${-170 - (i % 3) * 30}`} stroke="#6A5440" strokeWidth={22} fill="none" strokeLinecap="round" />; })}
    {Array.from({ length: 22 }, (_, i) => <circle key={'h' + i} cx={-1000 + i * 95} cy={20 + Math.sin(i * 0.8) * 10} r={9} fill="#2A2018" />)}
    {Array.from({ length: Math.round(clamp(t) * 40) }, (_, i) => { const col = i % 10, row = Math.floor(i / 10); return <g key={'b' + i} transform={`translate(${-700 + col * 150 + (row % 2) * 60},${-20 - row * 46})`}><path d="M-60,0 Q0,40 60,0 Z" fill={i % 3 ? '#E8EEF4' : '#A8743A'} stroke={LN} strokeWidth={4} /><path d="M-40,8 Q0,24 40,8" stroke={i % 3 ? '#2E5A9A' : '#6A4A20'} strokeWidth={5} fill="none" /></g>; })}
    {Array.from({ length: 6 }, (_, i) => <circle key={'f' + i} cx={-900 + i * 360 + Math.sin(f / 20 + i) * 40} cy={-300 - (i % 2) * 90} r={8} fill="#E8F4FA" opacity={0.4} />)}
  </g>
);

// ---------- tale pictures ----------
/** a page picture from the tales: 'whale' (sailors on a whale that looks like an island), 'roc' (a giant bird over a ship), 'rubies' (Sindbad and red gems) */
export const TalePic: React.FC<{ x: number; y: number; s?: number; kind: string; f: number }> = ({ x, y, s = 1, kind, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-520} y={-420} width={1040} height={760} rx={16} fill="#F2E6C8" stroke={LN} strokeWidth={6} />
    <rect x={-480} y={-380} width={960} height={680} fill={kind === 'rubies' ? '#E8D8B0' : '#9FC8D8'} stroke="#7A5A3A" strokeWidth={4} />
    {kind !== 'rubies' && <path d="M-480,160 Q-240,130 0,160 Q240,190 480,160 L480,300 L-480,300 Z" fill="#4A8AAE" />}
    {kind === 'whale' && <g transform={`translate(0,${150 + Math.sin(f / 14) * 8})`}><path d="M-360,0 Q-200,-170 160,-140 Q330,-110 360,0 Z" fill="#6A7A6A" stroke={LN} strokeWidth={5} /><Palm x={-60} y={-150} s={0.35} seed={3} /><circle cx={250} cy={-50} r={10} fill="#1A1210" /><path d={`M300,-140 q-20,${-60 - Math.sin(f / 6) * 20} -60,-90 M300,-140 q20,${-60 - Math.sin(f / 6) * 20} 60,-90`} stroke="#E8F4FA" strokeWidth={8} fill="none" />{[-220, -150].map((xx, i) => <g key={i} transform={`translate(${xx},-140)`}><circle cy={-50} r={18} fill="#C48E66" stroke={LN} strokeWidth={3} /><rect x={-14} y={-34} width={28} height={40} fill="#F4F0E6" stroke={LN} strokeWidth={3} /></g>)}</g>}
    {kind === 'roc' && <g><g transform="translate(-150,150) scale(0.5)"><path d="M-260,-70 L250,-60 L320,-150 L300,-60 Q140,60 -200,40 Z" fill="#9C6B45" stroke={LN} strokeWidth={8} /><path d="M-250,-120 L120,-520 Q60,-300 30,-90 Z" fill="#F6EBD2" stroke={LN} strokeWidth={8} /></g><g transform={`translate(${120 + Math.sin(f / 20) * 40},-180)`}><path d={`M-300,${-40 + Math.sin(f / 5) * 60} Q-150,-60 0,0 Q150,-60 300,${-40 + Math.sin(f / 5) * 60} Q150,20 0,40 Q-150,20 -300,${-40 + Math.sin(f / 5) * 60} Z`} fill="#6A4A3A" stroke={LN} strokeWidth={5} /><circle cx={0} cy={0} r={34} fill="#7A5A4A" stroke={LN} strokeWidth={4} /><path d="M20,10 L60,20 L20,30 Z" fill="#E8B84A" /></g></g>}
    {kind === 'rubies' && <g>{Array.from({ length: 9 }, (_, i) => <path key={i} transform={`translate(${-250 + (i % 5) * 120},${100 - Math.floor(i / 5) * 90})`} d="M0,-40 L34,-10 L20,34 L-20,34 L-34,-10 Z" fill="#C8102E" stroke={LN} strokeWidth={4} />)}<Glow x={0} y={60} r={300} color="#FF4060" o={0.3 + 0.1 * Math.sin(f / 8)} /></g>}
  </g>
);
/** an old letter with a royal seal (no person shown) */
export const SealLetter: React.FC<{ x: number; y: number; s?: number; seal?: number; title?: string }> = ({ x, y, s = 1, seal = 1, title }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-420} y={-640} width={840} height={660} fill="#F4ECDC" stroke={LN} strokeWidth={6} transform="rotate(-2)" />
    {title && <text x={-10} y={-540} textAnchor="middle" fontFamily="Fraunces" fontWeight={800} fontSize={34} fill="#2a1420" transform="rotate(-2)">{title}</text>}
    {Array.from({ length: 7 }, (_, j) => <rect key={j} x={-340} y={-470 + j * 50} width={640 * (0.6 + rnd(j + 2) * 0.4)} height={12} fill="#5A5048" opacity={0.55} transform="rotate(-2)" />)}
    <g transform={`translate(240,-90) scale(${0.4 + 0.6 * clamp(seal)})`} opacity={clamp(seal * 3)}><circle r={90} fill="#B01E2E" stroke={LN} strokeWidth={6} /><circle r={60} fill="none" stroke="#F2D58A" strokeWidth={6} /><path d="M-30,10 L0,-30 L30,10 Z M-36,24 L36,24" stroke="#F2D58A" strokeWidth={8} fill="none" /></g>
  </g>
);
export { Glow };
