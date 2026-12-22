// Zheng He's treasure fleet (1405-1433): this story's cast and sets, in the kit's manner (dark outline, flat fill, one
// darker side, one light edge). Cast: Zheng He (young and old, red robe, black winged official hat, no beard), the
// Yongle, Hongxi and Xuande emperors (yellow robes, winged crown cap), Ma Huan the interpreter, Ming officials, sailors
// (cone hats), carpenters, the boy Ma He and his father (white caps), Hui pilgrims, the king of Dhofar, Dhofari
// townsmen and criers, Hormuz traders, Portuguese. Sets: the treasure ship (five masts, red battened sails, painted eye,
// lanterns), a small junk, the Ming throne hall, the palace gate, the Nanjing dock (ribs grow), Yunnan hills and a small
// mosque, Dhofar's Zafar (mud walls, minaret, round tower, palms, the Qara hills), market stalls, frankincense tree and
// tears, blue-white porcelain, shards, a square-holed coin, the giant rudder post, the Galle stone, a giraffe, an
// ostrich, a lion cage, a zebra, Ma Huan's book, a red edict, the hillside tomb, banners, the map's pins and routes.
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Glow } from '../engine/stage';
import { Palm } from '../engine/nature';
import { LN, omani } from './gulfkit';
import { GKC, SPINS, ROUTES } from './gskit';

const dk = (c: string, k = 0.25) => mix(c, '#1a0f2e', k);
const lt = (c: string, k = 0.25) => mix(c, '#fff8ea', k);

// ---------- cast ----------
const CN = ['#F0D0A8', '#E8C49A', '#F2D6B0', '#E6BE94', '#EFCBA2'];
const ROBE = ['#2E4A6A', '#7A2A2A', '#2F6B55', '#5A3A6A', '#3A5A7A'];
const ARABS = ['#B87D55', '#A8704C', '#C98A62', '#9A6646', '#C48E66'];
Object.assign(GKC, {
  zheng: { skin: '#E8C49A', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#B5202E', trim: '#E8B84A', bottom: '#7A1A22', shoe: '#1A1210', hat: 'ming', hatColor: '#1A1A22', seed: 4101 },
  zhengOld: { skin: '#E2BC92', hair: 'short', hairColor: '#C8C2B6', outfit: 'coat', top: '#9A1E2A', trim: '#E8B84A', bottom: '#6A1A22', shoe: '#1A1210', hat: 'ming', hatColor: '#1A1A22', seed: 4102 },
  zhengY: { skin: '#E8C49A', hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: '#5A4A3A', vest: '#7A2A2A', trim: '#C9A24A', bottom: '#3A3030', shoe: '#1A1210', hat: 'helmet', hatColor: '#8A8A90', seed: 4103 },
  mahe: { skin: '#E8C49A', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E9DDC4', trim: '#8A7A5A', bottom: '#5A6A7A', shoe: '#3A2A22', hat: 'cap', hatColor: '#F4F0E6', child: true, seed: 4104 },
  hajji: { skin: '#E2BC92', hair: 'short', hairColor: '#3A3A3A', outfit: 'coat', top: '#F4F0E6', trim: '#8A7A5A', bottom: '#5A5A64', shoe: '#3A2A22', hat: 'cap', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 4105 },
  yongle: { skin: '#EFCBA2', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E8B83A', trim: '#B5202E', bottom: '#C8961E', shoe: '#1A1210', hat: 'crown', hatColor: '#1A1A22', beard: true, mustache: true, seed: 4106 },
  hongxi: { skin: '#F0D0A8', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E8B83A', trim: '#2E4A6A', bottom: '#C8961E', shoe: '#1A1210', hat: 'crown', hatColor: '#1A1A22', mustache: true, seed: 4107 },
  xuande: { skin: '#EFCBA2', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F0C04A', trim: '#2F6B55', bottom: '#C8961E', shoe: '#1A1210', hat: 'crown', hatColor: '#1A1A22', mustache: true, goatee: true, seed: 4108 },
  mahuan: { skin: '#E8C49A', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#2E4A6A', trim: '#E6DCC6', bottom: '#1E2A3A', shoe: '#1A1210', hat: 'ming', hatColor: '#1A1A22', mustache: true, seed: 4109 },
  hongbao: { skin: '#E6BE94', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#2F6B55', trim: '#E8B84A', bottom: '#1E3A2A', shoe: '#1A1210', hat: 'ming', hatColor: '#1A1A22', seed: 4110 },
  dking: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#F4F0E6', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#C9A24A', hat: 'pagri', hatColor: '#F4F0E6', beard: true, mustache: true, eye: '#3A2414', seed: 4111 },
  dcrier: { skin: '#9A6646', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#E9DDC4', trim: '#8A7A5A', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'massar', hatColor: '#B5473C', beard: true, mustache: true, seed: 4112 },
  hking: { skin: '#C98A62', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#2B3A67', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#C9A24A', hat: 'pagri', hatColor: '#E8D8B8', beard: true, mustache: true, seed: 4113 },
  dagama: { skin: '#EDBD96', hair: 'short', hairColor: '#3A2116', outfit: 'coat', top: '#2A2A34', trim: '#C9A24A', bottom: '#2A2A34', shoe: '#1A1210', hat: 'flatcap', hatColor: '#1A1A22', beard: true, mustache: true, seed: 4114 },
  liu: { skin: '#E8C49A', hair: 'short', hairColor: '#8A8A8A', outfit: 'coat', top: '#2A2A34', trim: '#8A7A5A', bottom: '#1A1A22', shoe: '#1A1210', hat: 'ming', hatColor: '#1A1A22', beard: true, mustache: true, seed: 4115 },
});
for (let i = 0; i < 14; i++) {
  (GKC as any)['co' + i] = { skin: CN[i % 5], hair: 'short', hairColor: i % 5 === 4 ? '#C8C2B6' : '#1A1210', outfit: 'coat', top: ROBE[i % 5], trim: '#E6DCC6', bottom: dk(ROBE[i % 5], 0.3), shoe: '#1A1210', hat: 'ming', hatColor: '#1A1A22', mustache: i % 3 === 0, beard: i % 5 === 4, seed: 4200 + i };
  (GKC as any)['cs' + i] = { skin: CN[(i + 2) % 5], hair: 'short', hairColor: '#1A1210', outfit: 'vest', top: ['#E9DDC4', '#5A6A7A', '#B8A47A', '#7A4A3A'][i % 4], vest: ['#3A4A5A', '#6A3A2A', '#2E4A3A'][i % 3], trim: '#8A7A5A', bottom: ['#3A3A44', '#4A3A2A', '#2E3A4A'][i % 3], shoe: '#2A1A10', hat: i % 3 === 2 ? 'none' : 'cone', hatColor: '#D8B870', seed: 4300 + i };
  (GKC as any)['cm' + i] = { skin: CN[(i + 1) % 5], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ['#F4F0E6', '#E9DDC4', '#D8E0C8'][i % 3], trim: '#8A7A5A', bottom: '#5A5A64', shoe: '#2A1A10', hat: 'cap', hatColor: '#F4F0E6', beard: i % 2 === 0, mustache: true, seed: 4400 + i };
  (GKC as any)['dh' + i] = { ...omani(i + 3), skin: ARABS[i % 5], top: ['#F4F0E6', '#E9DDC4', '#D9C7A0', '#C9D8C8'][i % 4], hat: i % 3 ? 'massar' : 'pagri', hatColor: ['#B5473C', '#2F6B55', '#E39A2B', '#F4F0E6', '#6A55A8'][i % 5] };
  (GKC as any)['ho' + i] = { ...omani(i + 7), skin: ['#C98A62', '#B87D55', '#8E5B40', '#D49A70'][i % 4], top: ['#2B3A67', '#7A2A2A', '#E9DDC4', '#2F6B55', '#9A6B1F'][i % 5], hat: 'pagri', hatColor: ['#E8D8B8', '#E39A2B', '#F4F0E6', '#B5473C'][i % 4] };
}
for (const k of Object.keys(GKC)) { const L = (GKC as any)[k]; if (L && L.outfit === 'vest' && !L.vest) L.vest = L.top; }

// ---------- map ----------
Object.assign(SPINS, {
  nanjing: [[118.78, 32.06], 'NANJING'], yunnan: [[102.7, 25.05], 'YUNNAN'], champa: [[109.2, 13.8], 'CHAMPA'], java: [[112.7, -7.25], 'JAVA'],
  galle: [[80.22, 6.03], 'GALLE'], bengal: [[90.4, 23.7], 'BENGAL'], dhofar: [[54.1, 17.0], 'DHOFAR'], mogadishu: [[45.34, 2.05], 'MOGADISHU'],
  brava: [[44.03, 1.1], 'BRAVA'], qalhat: [[59.37, 22.7], 'QALHAT'], jeddah: [[39.2, 21.5], 'JEDDAH'], beijing: [[116.4, 39.9], 'BEIJING'], cape: [[18.5, -34.4], 'CAPE OF GOOD HOPE'],
});
const ZH1: [number, number][] = [[118.78, 32.06], [121.5, 31.3], [122.2, 29], [120.2, 25], [117, 23], [114, 21.4], [110.5, 17], [109.6, 13.8], [107, 9.5], [104.5, 4.5], [102.25, 2.2], [98.5, 4.2], [93, 5.6], [84, 5.6], [80.22, 6.03], [77.4, 7.6], [75.78, 11.25]];
Object.assign(ROUTES, {
  zh1: ZH1,
  zhhome: [...ZH1].reverse(),
  zh4: [[75.78, 11.25], [70, 16], [64, 21], [60.2, 23.3], [57.2, 26.2], [56.45, 27.1]],
  zh5: [[75.78, 11.25], [66, 13.5], [56, 13.3], [50, 12.4], [45.03, 12.8]],
  zh5b: [[45.03, 12.8], [51.2, 11.6], [49.5, 6], [45.34, 2.05], [44.03, 1.1], [41.5, -1.5], [40.12, -3.22]],
  zh6: [[75.78, 11.25], [67, 14], [59, 15.6], [54.1, 16.6]],
  zhmecca: [[75.78, 11.25], [62, 13], [51, 12.2], [43.5, 12.7], [41.2, 17], [39.2, 21.5]],
  gir: [[40.12, -3.22], [52, 1], [66, 5], [79, 6.2], [84, 9], [88, 16], [90.4, 21.8]],
  gama: [[18.5, -34.4], [32, -32], [39, -24], [40.5, -14], [40.12, -3.22], [50, 1.5], [62, 6], [72, 10], [75.78, 11.25]],
  hajj: [[102.7, 25.05], [96, 22.8], [88, 22.5], [80.5, 16], [77.4, 7.6], [70, 12], [58, 14], [50, 12.5], [43.5, 12.7], [41.2, 17], [39.2, 21.5]],
});

// ---------- ships ----------
/** the treasure ship: long junk hull, high stern, painted eye, n masts with red battened sails (furl 0..1), flags, lanterns, crew dots */
export const TreasureShip: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; dark?: number; masts?: number; furl?: number; lights?: boolean; crew?: number; ghost?: number; seed?: number; rot?: number }> = ({ x, y, s = 1, f, dir = 1, dark = 0, masts = 5, furl = 0, lights, crew = 0, ghost = 1, seed = 1, rot = 0 }) => {
  const hull = mix('#6A3A22', '#1a0f2e', dark), hullD = dk(hull, 0.3), deck = mix('#A86A3A', '#1a0f2e', dark);
  const sail = mix('#C8402E', '#2a1428', dark), sailD = dk(sail, 0.25);
  const bob = Math.sin(f / 23 + seed) * 10, roll = Math.sin(f / 31 + seed) * 1.2 + rot;
  const xs = [-760, -380, 0, 380, 700].slice(0, masts).map((v, i) => masts < 5 ? -500 + i * (1100 / Math.max(1, masts - 1)) : v);
  const hs = [900, 1250, 1500, 1250, 820];
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s * dir},${s}) rotate(${roll})`} opacity={ghost}>
      {/* sails */}
      {xs.map((mx, i) => {
        const h = (masts < 5 ? [1000, 1350, 1000, 900][i] ?? 1000 : hs[i]);
        const w = h * 0.46;
        const top = -300 - h, bot = -360 - h * 0.08 - furl * (h * 0.78);
        const belly = Math.sin(f / 17 + i) * 18;
        return <g key={i}>
          <rect x={mx - 14} y={-300 - h - 80} width={28} height={h + 80} fill={mix('#4A2A1A', '#1a0f2e', dark)} stroke={LN} strokeWidth={5} />
          <path d={`M${mx - w * 0.5},${top} L${mx + w * 0.55},${top + 30} Q${mx + w * 0.62 + belly},${(top + bot) / 2} ${mx + w * 0.6},${bot} L${mx - w * 0.5},${bot} Q${mx - w * 0.44 + belly},${(top + bot) / 2} ${mx - w * 0.5},${top} Z`} fill={sail} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
          {Array.from({ length: Math.max(1, Math.round(7 * (1 - furl))) }, (_, b) => { const yy = top + 40 + b * ((bot - top - 40) / Math.max(1, Math.round(7 * (1 - furl)))); return <path key={b} d={`M${mx - w * 0.5},${yy} Q${mx + belly * 0.6},${yy + 10} ${mx + w * 0.58},${yy + 4}`} stroke={sailD} strokeWidth={7} fill="none" />; })}
          <path d={`M${mx - w * 0.46},${top + 20} L${mx - w * 0.46},${bot - 10}`} stroke={lt(sail, 0.4)} strokeWidth={8} opacity={0.5} />
          <path d={`M${mx},${-300 - h - 80} q${30 + Math.sin(f / 6 + i) * 14},-10 70,${8 + Math.sin(f / 5 + i) * 10} l-70,24 Z`} fill={i % 2 ? '#E8B84A' : '#F4F0E6'} stroke={LN} strokeWidth={3} />
        </g>;
      })}
      {/* hull */}
      <path d="M-1150,-330 Q-1180,-420 -1080,-520 L-820,-470 L760,-470 L980,-640 Q1120,-640 1150,-560 L1120,-330 Q1000,-40 600,20 L-700,20 Q-1050,-60 -1150,-330 Z" fill={hull} stroke={LN} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-1120,-300 Q-1000,-60 -700,0 L600,0 Q980,-50 1110,-300 L1110,-200 Q980,10 600,30 L-700,30 Q-1050,-40 -1120,-200 Z" fill={hullD} />
      <path d="M-1080,-500 L-820,-450 L760,-450 L980,-620" stroke={lt(hull, 0.35)} strokeWidth={10} fill="none" />
      <rect x={-1080} y={-340} width={2180} height={36} fill={mix('#E8B84A', '#1a0f2e', dark)} stroke={LN} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-900 + i * 150} y={-420} width={70} height={50} fill={mix('#2A1A12', '#1a0f2e', dark)} stroke={LN} strokeWidth={3} />)}
      {/* stern castle */}
      <path d="M720,-470 L760,-760 L1100,-760 L1150,-560 L980,-640 Z" fill={deck} stroke={LN} strokeWidth={7} strokeLinejoin="round" />
      <path d="M740,-760 L1120,-760 L1100,-820 L760,-820 Z" fill={mix('#B5202E', '#1a0f2e', dark)} stroke={LN} strokeWidth={6} />
      {[820, 920, 1020].map((wx) => <rect key={wx} x={wx} y={-720} width={50} height={60} fill={lights ? '#FFD27A' : mix('#2A1A12', '#1a0f2e', dark)} stroke={LN} strokeWidth={3} />)}
      {/* painted eye on the bow */}
      <g transform="translate(-980,-400)"><ellipse cx={0} cy={0} rx={56} ry={34} fill="#F4F0E6" stroke={LN} strokeWidth={4} /><circle cx={-8} cy={0} r={20} fill="#1A1210" /><circle cx={-14} cy={-6} r={6} fill="#FFFFFF" /></g>
      {lights && [-700, 0, 650].map((lx, i) => <g key={i}><circle cx={lx} cy={-560} r={22} fill="#FFB84A" stroke={LN} strokeWidth={3} /><Glow x={lx} y={-560} r={160} color="#FFB84A" o={0.5 + Math.sin(f / 7 + i) * 0.1} /></g>)}
      {crew > 0 && Array.from({ length: crew }, (_, i) => { const cx = -700 + i * (1300 / Math.max(1, crew - 1)); return <g key={i} transform={`translate(${cx},${-470 + Math.sin(f / 9 + i) * 3})`}><rect x={-16} y={-80} width={32} height={80} fill={['#5A6A7A', '#E9DDC4', '#7A4A3A'][i % 3]} stroke={LN} strokeWidth={3} /><circle cx={0} cy={-100} r={20} fill="#E8C49A" stroke={LN} strokeWidth={3} /><path d="M-36,-108 L0,-140 L36,-108 Z" fill="#D8B870" stroke={LN} strokeWidth={3} /></g>; })}
      <path d="M-1150,-330 L-1360,-460" stroke={mix('#4A2A1A', '#1a0f2e', dark)} strokeWidth={22} strokeLinecap="round" />
    </g>
  );
};

/** a European caravel / nau for size comparisons (simple, square sail with a red cross) */
export const Caravel: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; dark?: number; cross?: boolean }> = ({ x, y, s = 1, f, dir = 1, dark = 0, cross = true }) => {
  const hull = mix('#7A5030', '#1a0f2e', dark);
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 19) * 8}) scale(${s * dir},${s}) rotate(${Math.sin(f / 27) * 1.5})`}>
      <rect x={-12} y={-760} width={24} height={720} fill="#4A2A1A" stroke={LN} strokeWidth={4} />
      <rect x={-300} y={-260} width={18} height={220} fill="#4A2A1A" transform="rotate(-8 -290 -150)" />
      <path d={`M-220,-700 L230,-700 Q${260 + Math.sin(f / 15) * 14},-480 230,-300 L-220,-300 Q${-190 + Math.sin(f / 15) * 14},-480 -220,-700 Z`} fill="#F2E6CC" stroke={LN} strokeWidth={6} />
      {cross && <path d="M0,-660 V-340 M-130,-520 H130" stroke="#C8102E" strokeWidth={36} />}
      <path d="M-480,-120 L-420,-250 L420,-250 L520,-160 Q460,30 200,40 L-300,40 Q-440,0 -480,-120 Z" fill={hull} stroke={LN} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-450,-90 Q-380,20 -300,30 L200,30 Q420,10 500,-120 L500,-60 Q420,50 200,50 L-300,50 Q-420,20 -450,-40 Z" fill={dk(hull, 0.3)} />
      <path d="M300,-250 L320,-360 L500,-360 L520,-160 Z" fill={dk(hull, 0.1)} stroke={LN} strokeWidth={5} />
    </g>
  );
};

// ---------- buildings and places ----------
/** the Ming throne hall: red pillars, gold beams, a dragon screen (gold swirls), the throne on steps */
export const MingHall: React.FC<{ f: number; dark?: number; throne?: boolean; empty?: boolean; cloth?: boolean }> = ({ f, dark = 0, throne = true, empty, cloth }) => {
  const red = mix('#A8202A', '#1a0f2e', dark), gold = mix('#E8B84A', '#1a0f2e', dark);
  return (
    <g>
      <rect x={-3000} y={-2000} width={6000} height={2060} fill={mix('#5A1A1E', '#1a0f2e', dark)} />
      <rect x={-3000} y={-1500} width={6000} height={120} fill={gold} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-3000 + i * 200} y={-1380} width={120} height={60} fill={i % 2 ? '#2E6A5A' : '#2B3A67'} stroke={LN} strokeWidth={3} />)}
      {[-1800, -1100, 1100, 1800].map((x) => <g key={x}><rect x={x - 80} y={-1320} width={160} height={1380} fill={red} stroke={LN} strokeWidth={7} /><rect x={x - 80} y={-1320} width={40} height={1380} fill={lt(red, 0.15)} opacity={0.6} /><path d={`M${x - 80},${-900 + Math.sin(f / 30) * 4} q80,-60 160,0`} stroke={gold} strokeWidth={10} fill="none" /></g>)}
      {throne && <g>
        <rect x={-700} y={-1150} width={1400} height={900} rx={30} fill={gold} stroke={LN} strokeWidth={8} />
        <rect x={-640} y={-1090} width={1280} height={780} rx={20} fill={mix('#C8961E', '#1a0f2e', dark)} />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-560 + i * 280},${-700 + Math.sin(f / 25 + i) * 10} c60,-120 160,-120 140,0 c-20,90 -120,60 -100,-20`} stroke={lt(gold, 0.4)} strokeWidth={14} fill="none" />)}
        {[0, 1, 2].map((i) => <rect key={i} x={-600 + i * 80} y={-80 - i * 60} width={1200 - i * 160} height={60} fill={mix('#D8C8A8', '#1a0f2e', dark)} stroke={LN} strokeWidth={5} />)}
        <path d="M-260,-260 L-260,-520 Q0,-600 260,-520 L260,-260 Z" fill={red} stroke={LN} strokeWidth={7} />
        <rect x={-300} y={-280} width={600} height={60} fill={gold} stroke={LN} strokeWidth={5} />
        {empty && cloth && <path d="M-200,-300 Q0,-340 200,-300 L180,-250 Q0,-280 -180,-250 Z" fill="#F0C04A" stroke={LN} strokeWidth={4} />}
      </g>}
      <Glow x={0} y={-600} r={1200} color="#FFC060" o={0.22} />
    </g>
  );
};

/** the palace gate seen from outside: red walls, a yellow-tiled roof, a great door that opens (open 0..1) */
export const PalaceGate: React.FC<{ f: number; open?: number; dark?: number }> = ({ f, open = 1, dark = 0 }) => {
  const red = mix('#A8202A', '#1a0f2e', dark), roof = mix('#E8B83A', '#1a0f2e', dark);
  return (
    <g>
      <rect x={-3000} y={-900} width={6000} height={960} fill={red} stroke={LN} strokeWidth={8} />
      <path d="M-3000,-900 L3000,-900 L3000,-980 L-3000,-980 Z" fill={roof} stroke={LN} strokeWidth={6} />
      <path d="M-1100,-1000 L1100,-1000 L1350,-1300 L-1350,-1300 Z" fill={red} stroke={LN} strokeWidth={7} />
      <path d="M-1600,-1260 Q0,-1380 1600,-1260 L1400,-1500 Q0,-1580 -1400,-1500 Z" fill={roof} stroke={LN} strokeWidth={8} />
      {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${-1500 + i * 176},-1270 L${-1320 + i * 156},-1490`} stroke={dk(roof, 0.25)} strokeWidth={6} />)}
      <path d="M-1600,-1260 q-80,-10 -120,-80 M1600,-1260 q80,-10 120,-80" stroke={LN} strokeWidth={10} fill="none" />
      <path d="M-360,60 L-360,-600 Q0,-760 360,-600 L360,60 Z" fill="#2A1218" stroke={LN} strokeWidth={8} />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 360},0) scale(${d * (1 - open * 0.85)},1)`}><path d="M0,60 L0,-600 Q-180,-700 -360,-680 L-360,60 Z" fill={red} stroke={LN} strokeWidth={6} transform="scale(-1,1)" />{Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, c) => <circle key={r + '' + c} cx={60 + c * 100} cy={-520 + r * 140} r={18} fill={roof} stroke={LN} strokeWidth={3} />))}</g>)}
      {[-2400, -1800, 1800, 2400].map((x) => <path key={x} d={`M${x},-120 q${20 + Math.sin(f / 20) * 6},-60 0,-120`} stroke={dk(red)} strokeWidth={0} fill="none" />)}
    </g>
  );
};

/** green hills of Yunnan with terraces, a small village mosque with a plain roof and a crescent */
export const YunnanHills: React.FC<{ f: number; dark?: number; smoke?: number }> = ({ f, dark = 0, smoke = 0 }) => (
  <g>
    {[0, 1, 2].map((r) => <path key={r} d={`M-3200,${-300 + r * 120} Q-2000,${-900 + r * 200} -800,${-420 + r * 120} Q400,${-1000 + r * 220} 1600,${-380 + r * 110} Q2600,${-820 + r * 200} 3200,${-360 + r * 120} L3200,200 L-3200,200 Z`} fill={mix(['#6A9A6A', '#5A8A5A', '#4A7A4A'][r], '#1a0f2e', dark)} stroke={LN} strokeWidth={5} />)}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-2600,${-180 + i * 40} Q-1600,${-260 + i * 40} -600,${-180 + i * 40}`} stroke={mix('#8AB87A', '#1a0f2e', dark)} strokeWidth={6} fill="none" />)}
    <g transform="translate(900,-140)">
      <rect x={-260} y={-260} width={520} height={260} fill={mix('#E8DCC0', '#1a0f2e', dark)} stroke={LN} strokeWidth={6} />
      <path d="M-320,-260 L0,-420 L320,-260 Z" fill={mix('#5A4A4A', '#1a0f2e', dark)} stroke={LN} strokeWidth={6} />
      <path d="M-80,0 L-80,-150 Q0,-220 80,-150 L80,0 Z" fill="#3A2A22" stroke={LN} strokeWidth={4} />
      <rect x={-8} y={-520} width={16} height={110} fill={LN} /><path d="M10,-540 a26,26 0 1,0 0,40 a20,20 0 1,1 0,-40 Z" fill="#E8B84A" />
    </g>
    {[-1900, -1400].map((x, i) => <g key={i} transform={`translate(${x},-80)`}><rect x={-160} y={-180} width={320} height={180} fill={mix('#D8C8A8', '#1a0f2e', dark)} stroke={LN} strokeWidth={5} /><path d="M-200,-180 L0,-290 L200,-180 Z" fill={mix('#6A4A3A', '#1a0f2e', dark)} stroke={LN} strokeWidth={5} /></g>)}
    {smoke > 0 && [0, 1, 2, 3].map((i) => <circle key={i} cx={-1200 + i * 500 + Math.sin(f / 20 + i) * 40} cy={-700 - ((f * 2 + i * 60) % 300)} r={140 + i * 30} fill="#5A5A64" opacity={0.35 * smoke} />)}
  </g>
);

/** the Nanjing dock: a river, a slipway, the hull's ribs grow (build 0..1), scaffolds; launched: the ship slides into the river */
export const DockSet: React.FC<{ f: number; build?: number; dark?: number }> = ({ f, build = 1, dark = 0 }) => {
  const wood = mix('#8A5A30', '#1a0f2e', dark);
  const n = Math.round(clamp(build) * 16);
  return (
    <g>
      <path d="M-3000,-120 L3000,-120 L3000,60 L-3000,60 Z" fill={mix('#B89A6A', '#1a0f2e', dark)} />
      <path d="M-1400,40 Q0,-60 1400,40" fill="none" stroke={mix('#6A4A30', '#1a0f2e', dark)} strokeWidth={40} />
      {Array.from({ length: n }, (_, i) => { const x = -1300 + i * 170; const h = 260 + Math.sin((i / 15) * Math.PI) * 340; return <path key={i} d={`M${x},20 Q${x - 60},${-h * 0.6} ${x - 10},${-h}`} stroke={wood} strokeWidth={26} fill="none" strokeLinecap="round" />; })}
      {build > 0.4 && <path d={`M-1350,20 L${-1350 + 2700 * clamp((build - 0.4) / 0.6)},20`} stroke={dk(wood)} strokeWidth={60} />}
      {build >= 1 && <path d="M-1350,-20 Q0,-80 1350,-40" stroke={wood} strokeWidth={30} fill="none" />}
      {[-1500, 1500].map((x) => <g key={x}>{[0, 1, 2].map((r) => <path key={r} d={`M${x - 120},${-r * 260} L${x + 120},${-r * 260}`} stroke={dk(wood, 0.4)} strokeWidth={14} />)}<path d={`M${x - 120},40 L${x - 120},-640 M${x + 120},40 L${x + 120},-640`} stroke={dk(wood, 0.4)} strokeWidth={14} /></g>)}
      {[0, 1, 2].map((i) => <circle key={i} cx={-800 + i * 800} cy={-200 - ((f * 1.5 + i * 90) % 260)} r={18 + i * 4} fill="#E8D8B8" opacity={0.4} />)}
    </g>
  );
};

/** Dhofar's coast: the Qara hills behind, Zafar's mud walls, square houses, a mosque with a minaret, a round tower, palms */
export const ZafarSky: React.FC<{ y: number; s?: number; f: number; dark?: number; hormuz?: boolean }> = ({ y, s = 1, f, dark = 0, hormuz }) => {
  const mud = mix(hormuz ? '#E2D2B2' : '#D2A877', '#1a0f2e', dark), mudD = dk(mud, 0.22);
  return (
    <g transform={`translate(0,${y}) scale(${s})`}>
      {!hormuz && <path d="M-6000,0 Q-4600,-900 -3000,-620 Q-1600,-1100 0,-700 Q1600,-1150 3200,-640 Q4600,-1000 6000,-500 L6000,0 Z" fill={mix('#7A8A5A', '#1a0f2e', dark)} stroke={LN} strokeWidth={8} />}
      {!hormuz && <path d="M-6000,0 Q-3000,-420 0,-300 Q3000,-460 6000,-200 L6000,0 Z" fill={mix('#9A9A6A', '#1a0f2e', dark)} />}
      {hormuz && <path d="M-6000,0 Q-3000,-500 0,-380 Q3000,-560 6000,-300 L6000,0 Z" fill={mix('#C87A5A', '#1a0f2e', dark)} stroke={LN} strokeWidth={8} />}
      <rect x={-4200} y={-260} width={8400} height={260} fill={mudD} stroke={LN} strokeWidth={8} />
      {Array.from({ length: 28 }, (_, i) => <rect key={i} x={-4200 + i * 300} y={-300} width={150} height={50} fill={mudD} stroke={LN} strokeWidth={5} />)}
      {[-3400, -2600, -1700, -900, 600, 1500, 2400, 3300].map((x, i) => <g key={i}><rect x={x - 260} y={-600 - (i % 3) * 80} width={520} height={600 + (i % 3) * 80} fill={mud} stroke={LN} strokeWidth={7} /><rect x={x - 260} y={-600 - (i % 3) * 80} width={90} height={600 + (i % 3) * 80} fill={mudD} />{[0, 1].map((w) => <rect key={w} x={x - 120 + w * 140} y={-460 - (i % 3) * 80} width={70} height={100} fill={mix('#3A2A22', '#1a0f2e', dark)} stroke={LN} strokeWidth={4} />)}</g>)}
      <g transform="translate(-150,0)"><rect x={-70} y={-1500} width={140} height={1500} fill={mix('#F0E4C8', '#1a0f2e', dark)} stroke={LN} strokeWidth={8} /><rect x={-110} y={-1180} width={220} height={60} fill={mix('#F0E4C8', '#1a0f2e', dark)} stroke={LN} strokeWidth={6} /><path d="M-70,-1500 Q0,-1640 70,-1500 Z" fill={mix('#2F6B55', '#1a0f2e', dark)} stroke={LN} strokeWidth={6} /><rect x={-500} y={-560} width={1000} height={560} fill={mix('#F0E4C8', '#1a0f2e', dark)} stroke={LN} strokeWidth={7} /><path d="M-300,-560 Q0,-860 300,-560 Z" fill={mix('#F0E4C8', '#1a0f2e', dark)} stroke={LN} strokeWidth={7} />{[-300, 0, 300].map((x) => <path key={x} d={`M${x - 60},0 L${x - 60},-220 Q${x},-300 ${x + 60},-220 L${x + 60},0 Z`} fill="#3A2A22" stroke={LN} strokeWidth={4} />)}</g>
      <g transform="translate(3900,0)"><rect x={-300} y={-1100} width={600} height={1100} fill={mud} stroke={LN} strokeWidth={8} /><rect x={-300} y={-1100} width={110} height={1100} fill={mudD} />{Array.from({ length: 5 }, (_, i) => <rect key={i} x={-300 + i * 130} y={-1170} width={80} height={70} fill={mud} stroke={LN} strokeWidth={5} />)}</g>
      {[-4600, -2200, 200, 2000, 4600].map((x, i) => <Palm key={i} x={x} y={0} s={2.2} seed={i + 2} wind={0.2} />)}
    </g>
  );
};

/** a market stall: an awning on poles and goods on a mat: 'incense' (white-gold tears), 'resin' (red), 'silk' (bolts), 'bowls' (blue-white) */
export const Stall: React.FC<{ x: number; y: number; s?: number; f: number; goods: string; awning?: string; pop?: number }> = ({ x, y, s = 1, f, goods, awning = '#C8402E', pop = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-260, 260].map((px) => <rect key={px} x={px - 10} y={-520} width={20} height={520} fill="#6A4A30" stroke={LN} strokeWidth={3} />)}
    <path d={`M-320,-540 L320,-540 L300,-440 Q0,${-420 + Math.sin(f / 18) * 10} -300,-440 Z`} fill={awning} stroke={LN} strokeWidth={5} />
    {[-200, 0, 200].map((sx) => <path key={sx} d={`M${sx},-540 L${sx},-430`} stroke="#F4E8C8" strokeWidth={14} />)}
    <rect x={-300} y={-40} width={600} height={40} fill="#B8864A" stroke={LN} strokeWidth={4} />
    <g transform={`translate(0,-40) scale(${pop})`}>
      {goods === 'incense' && [-170, 0, 170].map((bx, i) => <g key={i} transform={`translate(${bx},0)`}><path d="M-80,0 L-70,-90 L70,-90 L80,0 Z" fill="#9A6A3A" stroke={LN} strokeWidth={4} />{Array.from({ length: 9 }, (_, j) => <ellipse key={j} cx={-50 + (j % 4) * 32} cy={-100 - Math.floor(j / 4) * 18} rx={18} ry={13} fill={['#F2E2B0', '#E8D08A', '#F8EED0'][j % 3]} stroke={LN} strokeWidth={2} />)}</g>)}
      {goods === 'resin' && [-170, 0, 170].map((bx, i) => <g key={i} transform={`translate(${bx},0)`}><path d="M-80,0 L-70,-90 L70,-90 L80,0 Z" fill="#9A6A3A" stroke={LN} strokeWidth={4} />{Array.from({ length: 8 }, (_, j) => <ellipse key={j} cx={-50 + (j % 4) * 32} cy={-100 - Math.floor(j / 4) * 18} rx={17} ry={12} fill={i === 0 ? '#9A1E1E' : i === 1 ? '#7A4A1E' : '#5A3A22'} stroke={LN} strokeWidth={2} />)}</g>)}
      {goods === 'silk' && [0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-210 + i * 140},0)`}><rect x={-60} y={-150} width={120} height={150} rx={20} fill={['#C8402E', '#2E6A9A', '#E8B84A', '#2F7A5A'][i]} stroke={LN} strokeWidth={4} /><path d="M-60,-110 L60,-110 M-60,-60 L60,-60" stroke="#FFFFFF" strokeWidth={4} opacity={0.4} /></g>)}
      {goods === 'bowls' && [0, 1, 2].map((r) => Array.from({ length: 4 - r }, (_, i) => <Bowl key={r + '-' + i} x={-180 + r * 60 + i * 120} y={-r * 70} s={0.5} />))}
    </g>
  </g>
);

// ---------- things ----------
/** a blue-white porcelain bowl */
export const Bowl: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    <path d="M-120,-100 Q-110,0 0,10 Q110,0 120,-100 Z" fill="#F6F4EE" stroke={LN} strokeWidth={6} />
    <ellipse cx={0} cy={-100} rx={120} ry={26} fill="#E8E6DE" stroke={LN} strokeWidth={6} />
    <path d="M-100,-70 Q-60,-30 -20,-70 Q20,-110 60,-70 Q90,-40 100,-70" stroke="#2E5A9A" strokeWidth={9} fill="none" />
    <path d="M-80,-30 Q0,-10 80,-30" stroke="#2E5A9A" strokeWidth={6} fill="none" />
    <rect x={-40} y={0} width={80} height={14} fill="#E8E6DE" stroke={LN} strokeWidth={4} />
  </g>
);
/** porcelain shards half in the sand */
export const Shards: React.FC<{ x: number; y: number; s?: number; n?: number; glint?: number }> = ({ x, y, s = 1, n = 5, glint = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => { const sx = -300 + i * 150 + rnd(i) * 40, sy = -20 + rnd(i + 5) * 40, r = rnd(i + 9) * 60 - 30; return <g key={i} transform={`translate(${sx},${sy}) rotate(${r})`}><path d="M-60,0 L-40,-50 L30,-60 L70,-10 L20,20 Z" fill="#F6F4EE" stroke={LN} strokeWidth={4} /><path d="M-40,-20 Q-10,-45 30,-25" stroke="#2E5A9A" strokeWidth={6} fill="none" /></g>; })}
    {glint > 0 && <Glow x={0} y={-30} r={220} color="#FFFFFF" o={0.4 * glint} />}
  </g>
);
/** an old round coin with a square hole */
export const SqCoin: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    <circle r={140} fill="#9A7A3A" stroke={LN} strokeWidth={8} /><circle r={120} fill="none" stroke="#7A5A22" strokeWidth={6} />
    <rect x={-36} y={-36} width={72} height={72} fill="#2A1E18" stroke={LN} strokeWidth={6} />
    {[[0, -80], [0, 80], [-80, 0], [80, 0]].map(([cx, cy], i) => <path key={i} d={`M${cx - 18},${cy - 14} h36 M${cx},${cy - 20} v40 M${cx - 14},${cy + 10} h28`} stroke="#5A4218" strokeWidth={7} />)}
    <path d="M-100,-60 A120,120 0 0 1 -40,-112" stroke="#E8C870" strokeWidth={10} fill="none" opacity={0.7} />
  </g>
);
/** a frankincense tree: twisted trunk, small leaves, resin tears that glint */
export const FrankTree: React.FC<{ x: number; y: number; s?: number; f: number; drops?: number }> = ({ x, y, s = 1, f, drops = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-40,0 Q-90,-200 -20,-360 Q40,-480 -60,-620 M-20,-360 Q120,-420 220,-560 M-40,-200 Q-200,-280 -300,-420" stroke="#8A6A4A" strokeWidth={46} fill="none" strokeLinecap="round" />
    <path d="M-40,0 Q-90,-200 -20,-360" stroke="#B8946A" strokeWidth={12} fill="none" opacity={0.6} />
    {[[-60, -640], [220, -580], [-300, -440], [80, -500], [-160, -560]].map(([lx, ly], i) => <ellipse key={i} cx={lx + Math.sin(f / 25 + i) * 6} cy={ly} rx={130} ry={70} fill={['#7A9A4A', '#6A8A3A', '#8AAA5A'][i % 3]} stroke={LN} strokeWidth={5} />)}
    {drops > 0 && [[-50, -150], [-10, -300], [40, -400], [-120, -250], [100, -440]].map(([dx, dy], i) => <g key={i} opacity={clamp(drops * 1.4 - i * 0.15)}><path d={`M${dx},${dy} q14,24 0,36 q-14,-12 0,-36 Z`} fill="#F4E4A8" stroke={LN} strokeWidth={3} /><Glow x={dx} y={dy + 20} r={30} color="#FFF4C8" o={0.4 + 0.3 * Math.sin(f / 8 + i)} /></g>)}
  </g>
);
/** the giraffe; walk animates the legs */
export const Giraffe: React.FC<{ x: number; y: number; s?: number; f: number; walk?: boolean; dir?: 1 | -1; look?: number }> = ({ x, y, s = 1, f, walk, dir = 1, look = 0 }) => {
  const ph = walk ? f / 7 : 0; const nk = Math.sin(f / 30) * 4 + look;
  const leg = (lx: number, o: number) => { const a = walk ? Math.sin(ph + o) * 16 : 0; return <g transform={`translate(${lx},-380) rotate(${a})`}><rect x={-16} y={0} width={32} height={380} rx={14} fill="#E8B060" stroke={LN} strokeWidth={5} /><rect x={-18} y={350} width={36} height={30} fill="#3A2A22" /></g>; };
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      {leg(-150, 0)}{leg(140, Math.PI)}
      <path d="M-230,-420 Q-240,-560 -60,-580 Q200,-600 250,-480 Q260,-380 160,-370 L-180,-370 Q-240,-380 -230,-420 Z" fill="#F0BC6A" stroke={LN} strokeWidth={6} />
      <g transform={`rotate(${nk} 200 -520)`}>
        <path d="M150,-520 L230,-1220 L310,-1210 L270,-500 Z" fill="#F0BC6A" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
        <path d="M210,-1240 Q260,-1330 380,-1290 Q440,-1250 400,-1200 Q330,-1170 240,-1180 Z" fill="#F0BC6A" stroke={LN} strokeWidth={6} />
        {[[-1, 240], [1, 290]].map(([, hx], i) => <g key={i}><path d={`M${hx},-1290 L${hx + 6},-1360`} stroke="#8A5A2A" strokeWidth={10} /><circle cx={hx + 6} cy={-1366} r={12} fill="#8A5A2A" /></g>)}
        <circle cx={330} cy={-1260} r={11} fill="#1A1210" /><circle cx={334} cy={-1264} r={4} fill="#FFFFFF" />
        <path d="M150,-520 L230,-1220" stroke="#8A5A2A" strokeWidth={14} strokeDasharray="22 16" />
        {[[200, -700], [240, -900], [260, -1080], [220, -800]].map(([sx, sy], i) => <path key={i} d={`M${sx - 22},${sy} l18,-24 l24,6 l2,26 l-24,12 Z`} fill="#A86A2A" />)}
      </g>
      {leg(-90, Math.PI)}{leg(200, 0)}
      {[[-150, -490], [-40, -520], [80, -500], [-100, -420], [30, -430], [150, -440]].map(([sx, sy], i) => <path key={i} d={`M${sx - 30},${sy} l24,-30 l34,6 l4,32 l-30,16 Z`} fill="#A86A2A" />)}
      <path d="M-230,-430 q-60,30 -50,120" stroke="#8A5A2A" strokeWidth={10} fill="none" />
    </g>
  );
};
/** an ostrich ("camel bird") */
export const Ostrich: React.FC<{ x: number; y: number; s?: number; f: number; walk?: boolean; dir?: 1 | -1 }> = ({ x, y, s = 1, f, walk, dir = 1 }) => {
  const ph = walk ? f / 6 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      {[0, Math.PI].map((o, i) => <g key={i} transform={`translate(${i ? 30 : -30},-300) rotate(${walk ? Math.sin(ph + o) * 20 : 0})`}><path d="M0,0 L0,280 L40,300" stroke="#E8B090" strokeWidth={18} fill="none" strokeLinecap="round" /></g>)}
      <ellipse cx={0} cy={-380} rx={180} ry={120} fill="#2A2228" stroke={LN} strokeWidth={6} />
      <path d="M-170,-400 q-90,-30 -110,40 q60,10 110,-10 Z" fill="#F4F0E6" stroke={LN} strokeWidth={4} />
      <path d={`M130,-420 Q${170 + Math.sin(f / 9) * 10},-640 ${150 + Math.sin(f / 9) * 14},-760`} stroke="#E8B090" strokeWidth={26} fill="none" strokeLinecap="round" />
      <ellipse cx={160 + Math.sin(f / 9) * 14} cy={-780} rx={40} ry={30} fill="#E8B090" stroke={LN} strokeWidth={5} />
      <path d={`M${195 + Math.sin(f / 9) * 14},-782 l40,8 l-40,8`} fill="#C89060" stroke={LN} strokeWidth={3} />
      <circle cx={170 + Math.sin(f / 9) * 14} cy={-790} r={7} fill="#1A1210" />
    </g>
  );
};
/** a lion in a wooden cage */
export const LionCage: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-300} y={-420} width={600} height={420} fill="#3A2A22" stroke={LN} strokeWidth={6} />
    <g transform={`translate(${Math.sin(f / 30) * 40},0)`}>
      <ellipse cx={0} cy={-130} rx={170} ry={90} fill="#D8A050" stroke={LN} strokeWidth={5} />
      <circle cx={140} cy={-230} r={110} fill="#8A4A1E" stroke={LN} strokeWidth={5} />
      <circle cx={160} cy={-220} r={70} fill="#E8B060" stroke={LN} strokeWidth={5} />
      <circle cx={180} cy={-240} r={8} fill="#1A1210" /><path d="M200,-200 q10,10 0,20" stroke={LN} strokeWidth={4} fill="none" />
      <path d={`M-170,-140 q-80,-40 -60,${-100 + Math.sin(f / 10) * 20}`} stroke="#D8A050" strokeWidth={16} fill="none" strokeLinecap="round" />
    </g>
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-290 + i * 96} y={-420} width={22} height={420} fill="#8A5A30" stroke={LN} strokeWidth={3} />)}
    <rect x={-310} y={-440} width={620} height={40} fill="#8A5A30" stroke={LN} strokeWidth={4} /><rect x={-310} y={-20} width={620} height={40} fill="#8A5A30" stroke={LN} strokeWidth={4} />
  </g>
);
/** a zebra */
export const Zebra: React.FC<{ x: number; y: number; s?: number; f: number; walk?: boolean; dir?: 1 | -1 }> = ({ x, y, s = 1, f, walk, dir = 1 }) => {
  const ph = walk ? f / 7 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      {[-150, -90, 120, 180].map((lx, i) => <g key={i} transform={`translate(${lx},-250) rotate(${walk ? Math.sin(ph + (i % 2) * Math.PI) * 14 : 0})`}><rect x={-16} y={0} width={32} height={250} rx={12} fill="#F4F0E6" stroke={LN} strokeWidth={5} />{[60, 130, 200].map((yy) => <rect key={yy} x={-16} y={yy} width={32} height={18} fill="#1A1210" />)}</g>)}
      <ellipse cx={0} cy={-320} rx={230} ry={110} fill="#F4F0E6" stroke={LN} strokeWidth={6} />
      {[-150, -90, -30, 30, 90, 150].map((sx) => <path key={sx} d={`M${sx},-420 q20,100 0,200`} stroke="#1A1210" strokeWidth={18} fill="none" />)}
      <path d={`M170,-360 L290,-${560 + Math.sin(f / 15) * 10} L360,-520 L250,-330 Z`} fill="#F4F0E6" stroke={LN} strokeWidth={6} />
      <path d="M260,-480 l60,20 M240,-420 l60,20" stroke="#1A1210" strokeWidth={14} />
      <circle cx={310} cy={-530} r={8} fill="#1A1210" />
    </g>
  );
};
/** the giant rudder post being dug up (rise 0..1) */
export const Rudder: React.FC<{ x: number; y: number; s?: number; rise?: number }> = ({ x, y, s = 1, rise = 1 }) => (
  <g transform={`translate(${x},${y - rise * 160}) scale(${s}) rotate(-6)`}>
    <rect x={-60} y={-60} width={1900} height={120} rx={30} fill="#5A3A22" stroke={LN} strokeWidth={8} />
    <path d="M-60,-40 L1840,-40" stroke="#7A5A3A" strokeWidth={14} />
    {[200, 600, 1000, 1400].map((cx) => <path key={cx} d={`M${cx},-60 q20,60 0,120`} stroke="#3A2414" strokeWidth={8} fill="none" />)}
    <path d="M1840,-60 L2100,-260 L2100,260 L1840,60 Z" fill="#6A4A2A" stroke={LN} strokeWidth={8} />
  </g>
);
/** the Galle stone: three bands of carved script (abstract) */
export const GalleStone: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 3 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-320,0 L-320,-900 Q0,-1040 320,-900 L320,0 Z" fill="#8A8A86" stroke={LN} strokeWidth={8} />
    <path d="M-320,0 L-320,-900 Q-260,-940 -220,-950 L-220,0 Z" fill="#6E6E6A" />
    {[0, 1, 2].map((b) => <g key={b} opacity={b < lit ? 1 : 0.25}>{b === 0 && Array.from({ length: 4 }, (_, c) => Array.from({ length: 6 }, (_, r) => <rect key={c + '' + r} x={-220 + c * 120} y={-860 + r * 34} width={60} height={22} fill="#4A4A48" />))}{b === 1 && Array.from({ length: 5 }, (_, r) => <path key={r} d={`M-240,${-580 + r * 40} q30,-20 60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0`} stroke="#4A4A48" strokeWidth={8} fill="none" />)}{b === 2 && Array.from({ length: 5 }, (_, r) => <path key={r} d={`M240,${-320 + r * 44} q-40,18 -80,0 q-30,-24 -60,0 q-40,20 -90,-4 q-40,-18 -90,4`} stroke="#4A4A48" strokeWidth={8} fill="none" />)}</g>)}
    {[-640, -380].map((ly) => <path key={ly} d={`M-280,${ly} L280,${ly}`} stroke="#6E6E6A" strokeWidth={6} />)}
  </g>
);
/** Ma Huan's book: open pages with brush columns that fill (fill 0..1) */
export const ZBook: React.FC<{ x: number; y: number; s?: number; fill?: number; title?: string; shut?: number }> = ({ x, y, s = 1, fill = 1, title, shut = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {shut < 0.5 ? <>
      <path d="M-640,0 L-640,-760 Q-320,-820 0,-760 L0,0 Q-320,-60 -640,0 Z" fill="#F2E6C8" stroke={LN} strokeWidth={7} />
      <path d="M640,0 L640,-760 Q320,-820 0,-760 L0,0 Q320,-60 640,0 Z" fill="#EADDB8" stroke={LN} strokeWidth={7} />
      {Array.from({ length: Math.round(16 * clamp(fill)) }, (_, i) => { const side = i < 8 ? 1 : -1; const cx = side > 0 ? 560 - i * 66 : -80 - (i - 8) * 66; return <g key={i}>{Array.from({ length: 9 }, (_, r) => <rect key={r} x={cx - 18} y={-700 + r * 72} width={36} height={40} rx={6} fill="#3A2A22" opacity={0.75} />)}</g>; })}
      {title && <text x={-320} y={-60} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={56} fill="#7A2A2A">{title}</text>}
    </> : <><rect x={-420} y={-800} width={840} height={800} rx={16} fill="#2E4A6A" stroke={LN} strokeWidth={8} /><rect x={-340} y={-720} width={200} height={640} fill="#F2E6C8" stroke={LN} strokeWidth={4} />{title && <text x={60} y={-380} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={60} fill="#E8B84A">{title}</text>}</>}
  </g>
);
/** a red edict scroll (open 0..1) */
export const Edict: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 1 }) => {
  const w = 120 + 900 * clamp(open);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-w / 2} y={-260} width={w} height={520} fill="#F0C04A" stroke={LN} strokeWidth={7} />
      <rect x={-w / 2 + 30} y={-230} width={Math.max(0, w - 60)} height={460} fill="#F8E6A8" />
      {open > 0.4 && Array.from({ length: Math.round(10 * clamp((open - 0.4) / 0.6)) }, (_, i) => <g key={i}>{Array.from({ length: 6 }, (_, r) => <rect key={r} x={w / 2 - 110 - i * 80} y={-200 + r * 66} width={30} height={34} fill="#3A2A22" opacity={0.7} />)}</g>)}
      <rect x={-w / 2 - 30} y={-300} width={60} height={600} rx={20} fill="#B5202E" stroke={LN} strokeWidth={6} />
      <rect x={w / 2 - 30} y={-300} width={60} height={600} rx={20} fill="#B5202E" stroke={LN} strokeWidth={6} />
      {open > 0.8 && <rect x={-w / 2 + 60} y={120} width={90} height={90} fill="#C8102E" opacity={0.85} />}
    </g>
  );
};
/** a hillside tomb: steps up to a domed stone marker */
export const Tomb: React.FC<{ x: number; y: number; s?: number; dark?: number }> = ({ x, y, s = 1, dark = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-500 + i * 40} y={-i * 50} width={1000 - i * 80} height={50} fill={mix('#B8B4A8', '#1a0f2e', dark)} stroke={LN} strokeWidth={4} />)}
    <path d="M-200,-350 Q0,-560 200,-350 Z" fill={mix('#8A8A86', '#1a0f2e', dark)} stroke={LN} strokeWidth={6} />
    <rect x={-60} y={-560} width={120} height={200} fill={mix('#9A968A', '#1a0f2e', dark)} stroke={LN} strokeWidth={5} />
  </g>
);
/** a banner on a pole: 'mongol' (dark blue, falls with down) or 'ming' (red with gold) */
export const Banner: React.FC<{ x: number; y: number; s?: number; f: number; kind: 'mongol' | 'ming'; down?: number; up?: number }> = ({ x, y, s = 1, f, kind, down = 0, up = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${down * 70})`} opacity={(1 - down * 0.6) * clamp((up - 0.1) * 5)}>
    <rect x={-12} y={-900 * up} width={24} height={900 * up} fill="#4A2A1A" stroke={LN} strokeWidth={4} />
    <path d={`M12,${-900 * up} L${380},${-880 * up + Math.sin(f / 9) * 20} L${360},${-560 * up + Math.sin(f / 11) * 20} L12,${-560 * up} Z`} fill={kind === 'ming' ? '#C8202E' : '#2B3A67'} stroke={LN} strokeWidth={5} />
    {kind === 'ming' ? <circle cx={190} cy={-730 * up} r={70} fill="#E8B84A" stroke={LN} strokeWidth={4} /> : <path d={`M120,${-760 * up} l60,-50 l60,50 l-60,50 Z`} fill="#E8E0D0" stroke={LN} strokeWidth={4} />}
  </g>
);
/** a long wall across hills (the danger from the north) */
export const NorthWall: React.FC<{ f: number; build?: number; dark?: number }> = ({ f, build = 1, dark = 0 }) => (
  <g>
    <path d="M-3200,0 Q-2000,-700 -800,-300 Q400,-800 1600,-250 Q2600,-600 3200,-200 L3200,200 L-3200,200 Z" fill={mix('#8A8A6A', '#1a0f2e', dark)} stroke={LN} strokeWidth={6} />
    <path d={`M-3200,-80 Q-2000,-780 -800,-380 Q400,-880 1600,-330 Q2600,-680 3200,-280`} stroke={mix('#B8A890', '#1a0f2e', dark)} strokeWidth={70} fill="none" strokeDasharray={`${6400 * clamp(build)} 9000`} strokeLinecap="round" />
    <path d={`M-3200,-130 Q-2000,-830 -800,-430 Q400,-930 1600,-380 Q2600,-730 3200,-330`} stroke={mix('#8A7A64', '#1a0f2e', dark)} strokeWidth={30} fill="none" strokeDasharray={`40 30`} opacity={clamp(build * 1.5)} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-1800 + i * 600 + ((f * 2) % 600)},-1100 l60,120`} stroke="#E8E0D0" strokeWidth={4} opacity={0.3} />)}
  </g>
);
