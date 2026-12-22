// Al-Sultanah 1840: this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light
// edge). The Sultanah (a black three-master with a white band and the plain red flag of Muscat), the USS Peacock, the
// New York waterfront of 1840 (brick warehouses, masts, the pier at Rector Street), New Yorkers in tall hats and bonnets,
// the Omani crew, the world map with the outward and homeward routes, the cargo and the gifts, the Navy Yard, the steam
// train, the reception hall, the painter's easel and the portrait.
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Look, Puppet } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { LN, MC, omani } from './gulfkit';
import { look as bblook } from './bbkit';

const dk = (c: string, k = 0.25) => mix(c, '#1a0f2e', k);
const lt = (c: string, k = 0.25) => mix(c, '#fff8ea', k);

// ---------- cast ----------
const FAIR = ['#F0C6A0', '#EDBD96', '#E8B48E', '#F4CFAE', '#E2A882'];
const COATS = ['#2B2438', '#3A2A22', '#1E2A3A', '#4A3A2A', '#2E3A2E', '#3A1E2A'];
const DRESS = ['#7C2E6B', '#2E5E7E', '#9A6B1F', '#B5473C', '#2F6B55', '#5A2E4A'];
/** a New York man of 1840: dark frock coat, light waistcoat, tall hat */
export const nyman = (i: number): Look => ({ skin: FAIR[i % 5], hair: 'short', hairColor: ['#3A2116', '#5A3A22', '#8A5A2A', '#1A1210', '#8A8A8A'][i % 5], outfit: 'suit', top: COATS[i % 6], trim: '#F4F0E6', bottom: ['#3A3A4A', '#4A3A2A', '#2B2438'][i % 3], shoe: '#1A1210', hat: i % 4 === 3 ? 'none' : 'tophat', hatColor: ['#1A1418', '#2A2028', '#3A2A22'][i % 3], mustache: i % 3 === 1, beard: i % 5 === 4, seed: 600 + i });
/** a New York woman of 1840: long dress and bonnet */
export const nywoman = (i: number): Look => ({ skin: FAIR[(i + 2) % 5], hair: 'long', hairColor: ['#5A3A22', '#3A2116', '#B8864A', '#1A1210'][i % 4], outfit: 'dress', top: DRESS[i % 6], bottom: dk(DRESS[i % 6], 0.3), hat: 'bonnet', hatColor: ['#F2E6CC', '#E9C8A0', '#D9B8C8', '#C9D8E0'][i % 4], trim: '#F4F0E6', seed: 640 + i });
/** a New York child */
export const nykid = (i: number): Look => ({ ...(i % 2 ? nywoman(i) : nyman(i)), child: true, hat: i % 2 ? 'bonnet' : 'flatcap', hatColor: i % 2 ? '#F2E6CC' : '#4A3A2A', mustache: false, beard: false, seed: 680 + i });
/** an Omani sailor of the Sultanah */
export const crew = (i: number): Look => ({ ...omani(i), hatColor: ['#B5473C', '#2E5E7E', '#9A6B1F', '#7C2E6B', '#F4F0E6'][i % 5], top: ['#F4F0E6', '#E9DDC4', '#D9C7A0'][i % 3], beard: i % 2 === 0, seed: 700 + i });
/** an American sailor of 1835 */
export const yank = (i: number): Look => ({ skin: FAIR[i % 5], hair: 'short', hairColor: ['#3A2116', '#8A5A2A', '#1A1210'][i % 3], outfit: 'coat', top: '#1E2A4A', trim: '#F4F0E6', bottom: '#F4F0E6', shoe: '#1A1210', hat: 'flatcap', hatColor: '#1A1A22', seed: 720 + i });
export const SC: Record<string, Look> = {
  said: { ...MC.sultan, top: '#5A2238', trim: '#E8B84A', hatColor: '#B5473C', hairColor: '#3A2A22', beard: true, seed: 801 },
  ahmad: { skin: '#B87D55', hair: 'short', hairColor: '#4A4A4A', outfit: 'coat', top: '#2B2438', trim: '#E8B84A', bottom: '#2B2438', shoe: '#1A1210', hat: 'massar', hatColor: '#F2C14E', beard: true, mustache: true, seed: 802 },
  ahmadold: { skin: '#B87D55', hair: 'short', hairColor: '#E2DCD0', outfit: 'coat', top: '#2B2438', trim: '#E8B84A', bottom: '#2B2438', shoe: '#1A1210', hat: 'massar', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 803 },
  roberts: { skin: '#F0C6A0', hair: 'short', hairColor: '#8A8A8A', outfit: 'suit', top: '#1E1A22', trim: '#F4F0E6', bottom: '#1E1A22', shoe: '#1A1210', hat: 'none', seed: 804 },
  uscap: { skin: '#EDBD96', hair: 'short', hairColor: '#5A3A22', outfit: 'coat', top: '#16203A', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#1A1210', hat: 'none', mustache: true, seed: 805 },
  engcap: { skin: '#F0C6A0', hair: 'short', hairColor: '#B8864A', outfit: 'coat', top: '#2A2A3A', trim: '#E8B84A', bottom: '#2A2A3A', shoe: '#1A1210', hat: 'flatcap', hatColor: '#1A1A22', beard: true, seed: 806 },
  amcap: { skin: '#E8B48E', hair: 'short', hairColor: '#3A2116', outfit: 'coat', top: '#1E2A4A', trim: '#E8B84A', bottom: '#1E2A4A', shoe: '#1A1210', hat: 'flatcap', hatColor: '#1E2A4A', mustache: true, seed: 807 },
  trader: { ...nyman(1), top: '#3A2A22', hat: 'tophat', seed: 808 },
  trader2: { ...nyman(2), top: '#1E2A3A', seed: 809 },
  painter: { skin: '#F0C6A0', hair: 'short', hairColor: '#5A3A22', outfit: 'vest', top: '#F2E6CC', vest: '#7A4B2A', bottom: '#3B3350', hat: 'none', seed: 810 },
  governor: { ...nyman(0), top: '#1A1418', hat: 'none', hairColor: '#8A8A8A', beard: true, seed: 811 },
  vp: { ...nyman(4), top: '#2B2438', hat: 'none', hairColor: '#D8D2C6', seed: 812 },
  police: { skin: '#E8B48E', hair: 'short', hairColor: '#3A2116', outfit: 'coat', top: '#1E2A4A', trim: '#E8B84A', bottom: '#1E2A4A', shoe: '#1A1210', hat: 'flatcap', hatColor: '#1E2A4A', mustache: true, seed: 813 },
  newsboy: { ...nykid(0), top: '#7A4B2A', seed: 814 },
  reporter: { ...nyman(3), top: '#4A3A2A', hat: 'tophat', glasses: true, seed: 815 },
  vanburen: { skin: '#F0C6A0', hair: 'short', hairColor: '#E2DCD0', outfit: 'suit', top: '#1A1418', trim: '#F4F0E6', bottom: '#1A1418', shoe: '#1A1210', hat: 'none', seed: 816 },
  senator: { ...nyman(5), hat: 'none', seed: 817 },
  senator2: { ...nyman(2), hat: 'none', seed: 818 },
  diver: { ...omani(2), outfit: 'coat', top: '#E9DDC4', bottom: '#E9DDC4', hat: 'none', hairColor: '#120C0A', seed: 819 },
  groom: { ...crew(3), seed: 820 },
  carp: { ...yank(1), outfit: 'vest', top: '#F2E6CC', vest: '#5A3A2A', hat: 'flatcap', seed: 821 },
  carp2: { ...yank(2), outfit: 'vest', top: '#E9DDC4', vest: '#3A4A5A', hat: 'none', seed: 822 },
  porter: { ...omani(4), top: '#E9DDC4', hat: 'massar', hatColor: '#9A6B1F', seed: 823 },
  porter2: { ...omani(1), top: '#D9C7A0', hat: 'massar', hatColor: '#2E5E7E', seed: 824 },
  merchant: { ...nyman(4), top: '#3A2A22', seed: 825 },
  visitor: { skin: '#A8704C', hair: 'short', hairColor: '#120C0A', outfit: 'vest', top: '#F2E6CC', vest: '#2E6B55', bottom: '#3B3350', hat: 'none', seed: 826 },
  visitor2: { skin: '#E8B48E', hair: 'long', hairColor: '#8A5A2A', outfit: 'dress', top: '#C2506B', bottom: '#3B3350', hat: 'none', seed: 827 },
  kid: { skin: '#C98A62', hair: 'short', hairColor: '#120C0A', outfit: 'vest', top: '#F2E6CC', vest: '#B5473C', bottom: '#3B3350', hat: 'none', child: true, seed: 828 },
  auction: { ...nyman(0), top: '#4A3A2A', hat: 'none', mustache: true, seed: 829 },
};
/** cast key -> look: 'ny3' New York man, 'nw2' woman, 'nk1' child, 'cr4' Omani sailor, 'yk2' American sailor, numbers too */
export const lk = (k: string | number): Look => {
  if (typeof k === 'number') return k < 0 ? crew(-k) : nyman(k);
  if (SC[k]) return SC[k];
  const m = /^(ny|nw|nk|cr|yk)(\d+)$/.exec(k);
  if (m) { const i = +m[2]; return m[1] === 'ny' ? nyman(i) : m[1] === 'nw' ? nywoman(i) : m[1] === 'nk' ? nykid(i) : m[1] === 'cr' ? crew(i) : yank(i); }
  return bblook(k);
};

// ---------- flags ----------
/** 'om' the plain red flag of Muscat, 'us' the American flag of 1840 */
export const SFlag: React.FC<{ x: number; y: number; h?: number; f: number; kind?: 'om' | 'us'; w?: number }> = ({ x, y, h = 260, f, kind = 'om', w = 200 }) => {
  const wv = (i: number) => Math.sin(f / 6 + i) * 10;
  const fh = w * 0.62;
  const flag = (d: string, fill: string, k?: string) => <path key={k} d={d} fill={fill} />;
  const body = `M0,${-h} Q${w * 0.35},${-h + wv(0)} ${w * 0.7},${-h + wv(1) * 0.6} T${w},${-h + wv(2)} L${w},${-h + fh + wv(2)} Q${w * 0.65},${-h + fh + wv(1)} ${w * 0.35},${-h + fh + wv(0) * 0.6} T0,${-h + fh} Z`;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-5} y={-h - 10} width={10} height={h + 10} fill="#5A3A2A" stroke={LN} strokeWidth={3} />
      <defs><clipPath id={`fl${kind}${Math.round(x)}${Math.round(y)}`}><path d={body} /></clipPath></defs>
      {kind === 'om' ? <path d={body} fill="#C8102E" stroke={LN} strokeWidth={4} strokeLinejoin="round" /> : <g>
        <path d={body} fill="#F4F0E6" />
        <g clipPath={`url(#fl${kind}${Math.round(x)}${Math.round(y)})`}>
          {Array.from({ length: 7 }, (_, i) => flag(`M0,${-h + (i * 2) * fh / 13} L${w},${-h + (i * 2) * fh / 13} L${w},${-h + (i * 2 + 1) * fh / 13} L0,${-h + (i * 2 + 1) * fh / 13} Z`, '#B22234', 's' + i))}
          <rect x={0} y={-h - 20} width={w * 0.42} height={fh * 7 / 13 + 20} fill="#3C3B6E" />
          {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={10 + (i % 4) * w * 0.095} cy={-h + 8 + Math.floor(i / 4) * fh * 0.17} r={3.5} fill="#F4F0E6" />)}
        </g>
        <path d={body} fill="none" stroke={LN} strokeWidth={4} strokeLinejoin="round" />
      </g>}
    </g>
  );
};

// ---------- the ships ----------
/** the Sultanah: black hull, white band with gun ports, three masts with square sails; furl: sails tied up (in harbour);
 *  tilt (degrees, a list), crew: small figures at the rail, dark (night), flag 'om'|'us' (the Peacock flies 'us') */
export const Sultanah: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; furl?: boolean; dark?: number; tilt?: number; seed?: number; flag?: 'om' | 'us'; hull?: string; crew?: number; storm?: boolean }> = ({ x, y, s = 1, f, dir = 1, furl = false, dark = 0, tilt = 0, seed = 1, flag = 'om', hull = '#1E1A22', crew: nc = 0, storm }) => {
  const rock = Math.sin(f / (storm ? 9 : 22) + seed) * (storm ? 7 : 2.2) + tilt, bob = Math.sin(f / (storm ? 8 : 18) + seed) * (storm ? 26 : 8);
  const H = mix(hull, '#1a0f2e', dark), band = mix('#F4F0E6', '#1a0f2e', dark * 0.8), sail = mix('#F6EBD2', '#1a0f2e', dark * 0.7), wood = mix('#5A3A2A', '#1a0f2e', dark);
  const masts = [[-230, 560], [20, 660], [250, 520]] as const;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rock}) scale(${s * dir},${s})`}>
      {/* bowsprit and stays */}
      <path d="M360,-140 L560,-250" stroke={wood} strokeWidth={12} strokeLinecap="round" />
      <path d={`M560,-250 L${masts[2][0]},${-110 - masts[2][1]} M-380,-130 L${masts[0][0]},${-110 - masts[0][1]}`} stroke={LN} strokeWidth={3} opacity={0.7} />
      {/* hull */}
      <path d="M-390,-150 L380,-150 Q400,-140 380,-100 L330,30 Q0,70 -330,30 L-380,-100 Q-400,-140 -390,-150 Z" fill={H} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-370,-112 L370,-112 L360,-78 L-362,-78 Z" fill={band} />
      {[-280, -200, -120, -40, 40, 120, 200, 280].map((px) => <rect key={px} x={px - 13} y={-106} width={26} height={22} rx={3} fill={H} />)}
      <path d="M-380,-150 L380,-150" stroke={lt(H, 0.35)} strokeWidth={6} />
      <path d="M-330,30 Q0,70 330,30" stroke={mix('#7A2A2A', '#1a0f2e', dark)} strokeWidth={10} fill="none" />
      {/* stern cabin */}
      <path d="M-390,-150 L-390,-200 L-300,-200 L-300,-150 Z" fill={H} stroke={LN} strokeWidth={4} />
      {[0, 1].map((i) => <rect key={i} x={-378 + i * 40} y={-192} width={26} height={30} rx={4} fill={dark > 0.3 ? '#FFD98A' : '#9FD0E8'} stroke={LN} strokeWidth={2} />)}
      {/* masts and sails */}
      {masts.map(([mx, mh], i) => (
        <g key={i} transform={`translate(${mx},-150)`}>
          <rect x={-8} y={-mh} width={16} height={mh} fill={wood} stroke={LN} strokeWidth={3} />
          {[0.12, 0.42, 0.72].map((k, j) => {
            const sw = (j === 2 ? 220 : j === 1 ? 190 : 140) * (i === 1 ? 1.12 : 1), sy = -mh * (1 - k), sh = mh * 0.26;
            const belly = (storm ? 26 : 16) + Math.sin(f / 14 + i + j) * 5;
            if (furl) return <g key={j}><rect x={-sw / 2 - 10} y={sy - 6} width={sw + 20} height={12} fill={wood} stroke={LN} strokeWidth={2} /><rect x={-sw / 2} y={sy - 2} width={sw} height={20} rx={10} fill={sail} stroke={LN} strokeWidth={3} /></g>;
            return (
              <g key={j}>
                <rect x={-sw / 2 - 12} y={sy - 6} width={sw + 24} height={10} fill={wood} stroke={LN} strokeWidth={2} />
                <path d={`M${-sw / 2},${sy} L${sw / 2},${sy} Q${sw / 2 + belly},${sy + sh / 2} ${sw / 2 - 6},${sy + sh} Q0,${sy + sh + belly} ${-sw / 2 + 6},${sy + sh} Q${-sw / 2 - belly * 0.4},${sy + sh / 2} ${-sw / 2},${sy} Z`} fill={sail} stroke={LN} strokeWidth={4} strokeLinejoin="round" />
                <path d={`M${-sw / 2 + 14},${sy + sh * 0.5} Q0,${sy + sh * 0.5 + belly * 0.6} ${sw / 2 - 14},${sy + sh * 0.5}`} stroke={dk(sail, 0.15)} strokeWidth={4} fill="none" />
              </g>
            );
          })}
        </g>
      ))}
      {/* flag at the main top */}
      <g transform={`translate(${masts[1][0]},${-150 - masts[1][1] + 8}) scale(${dir},1)`}><SFlag x={0} y={0} h={14} w={110} f={f} kind={flag} /></g>
      {/* a figure or two at the rail */}
      {Array.from({ length: nc }, (_, i) => <g key={'c' + i} transform={`translate(${-200 + i * 150},-150)`}><circle cx={0} cy={-48 + Math.sin(f / 12 + i) * 2} r={18} fill={mix('#B87D55', '#1a0f2e', dark)} stroke={LN} strokeWidth={3} /><path d="M-18,-30 L18,-30 L22,0 L-22,0 Z" fill={mix('#F4F0E6', '#1a0f2e', dark)} stroke={LN} strokeWidth={3} /><path d="M-18,-58 Q0,-80 18,-58 Z" fill={mix(['#B5473C', '#2E5E7E', '#9A6B1F'][i % 3], '#1a0f2e', dark)} stroke={LN} strokeWidth={2} /></g>)}
    </g>
  );
};

/** a small rowing boat with n rowers */
export const Rowboat: React.FC<{ x: number; y: number; s?: number; f: number; n?: number; dir?: 1 | -1; looks?: Look[] }> = ({ x, y, s = 1, f, n = 3, dir = 1, looks }) => {
  const ph = f / 6;
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 14) * 6}) scale(${s * dir},${s})`}>
      {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${-120 + i * 120},-40)`}>
        <path d={`M0,-10 L${-90 * Math.cos(ph)},${60 + 10 * Math.sin(ph)}`} stroke="#7A4B2A" strokeWidth={8} strokeLinecap="round" />
        <Puppet look={looks ? looks[i % looks.length] : yank(i)} pose={{ lhx: -60 - Math.cos(ph) * 30, lhy: -230, rhx: 40 - Math.cos(ph) * 30, rhy: -230, lean: Math.sin(ph) * 8 }} x={0} y={60} s={0.42} frame={f + i * 5} legs={false} shadow={false} />
      </g>)}
      <path d="M-230,-30 L230,-30 Q220,30 150,40 L-160,40 Q-230,20 -230,-30 Z" fill="#8A5A3A" stroke={LN} strokeWidth={4} />
      <path d="M-226,-24 L226,-24" stroke="#C99A62" strokeWidth={6} />
    </g>
  );
};

// ---------- New York, 1840 ----------
/** a brick warehouse or row house: w x h, windows in rows, a sign; lit = windows warm */
export const Brick: React.FC<{ x: number; y: number; w?: number; h?: number; color?: string; seed?: number; lit?: number; sign?: string; dark?: number }> = ({ x, y, w = 420, h = 620, color, seed = 1, lit = 0, sign, dark = 0 }) => {
  const c = mix(color ?? ['#A8503A', '#9A4A3A', '#B8664A', '#8E4434', '#C27A5A'][seed % 5], '#1a0f2e', dark);
  const rows = Math.max(2, Math.floor(h / 170)), cols = Math.max(2, Math.floor(w / 130));
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={c} stroke={LN} strokeWidth={5} />
      <rect x={w / 2 - 40} y={-h} width={40} height={h} fill={dk(c, 0.18)} />
      <rect x={-w / 2} y={-h - 30} width={w} height={34} fill={dk(c, 0.3)} stroke={LN} strokeWidth={4} />
      <path d={`M${-w / 2 + 6},${-h + 10} L${w / 2 - 46},${-h + 10}`} stroke={lt(c, 0.3)} strokeWidth={5} />
      {Array.from({ length: rows * cols }, (_, i) => { const r = Math.floor(i / cols), cc = i % cols; const wx = -w / 2 + (cc + 0.5) * (w - 40) / cols, wy = -h + 70 + r * ((h - 160) / rows); const on = lit > 0 && rnd(seed * 31 + i) > 0.35;
        return <g key={i}><rect x={wx - 26} y={wy} width={52} height={78} fill={on ? mix('#FFD98A', '#FFB347', rnd(i + seed) * 0.5) : mix('#3A4A5A', '#9FC8DA', 0.35 - dark * 0.3)} stroke={LN} strokeWidth={3} /><path d={`M${wx},${wy} L${wx},${wy + 78} M${wx - 26},${wy + 39} L${wx + 26},${wy + 39}`} stroke={LN} strokeWidth={2} /><rect x={wx - 32} y={wy + 76} width={64} height={8} fill={lt(c, 0.4)} /></g>; })}
      <rect x={-50} y={-130} width={100} height={130} fill={dk(c, 0.45)} stroke={LN} strokeWidth={4} />
      {sign && <g><rect x={-w * 0.4} y={-h + 18} width={w * 0.8} height={44} fill="#F2E6C8" stroke={LN} strokeWidth={3} /><text x={0} y={-h + 50} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={28} fill="#2a1420">{sign}</text></g>}
    </g>
  );
};
/** the waterfront row: warehouses from x0 to x1 */
export const Waterfront: React.FC<{ y: number; x0?: number; x1?: number; s?: number; lit?: number; dark?: number; signs?: boolean }> = ({ y, x0 = -2600, x1 = 2600, s = 1, lit = 0, dark = 0, signs = true }) => {
  const out: React.ReactNode[] = []; let x = x0, i = 0;
  const SG = ['SHIP CHANDLER', 'COFFEE & TEA', 'SAIL LOFT', 'DRY GOODS', 'RECTOR ST', 'MERCHANTS'];
  while (x < x1) { const w = (360 + rnd(i * 7) * 200) * s, h = (520 + rnd(i * 13) * 380) * s; out.push(<Brick key={i} x={x + w / 2} y={y} w={w} h={h} seed={i + 2} lit={lit} dark={dark} sign={signs && i % 2 === 1 ? SG[i % SG.length] : undefined} />); x += w + 20 * s; i++; }
  return <g>{out}</g>;
};
/** a forest of masts of other ships behind the pier */
export const Masts: React.FC<{ y: number; x0?: number; x1?: number; f: number; n?: number; dark?: number }> = ({ y, x0 = -2400, x1 = 2400, f, n = 9, dark = 0 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = x0 + (i + 0.5) * (x1 - x0) / n + Math.sin(i * 3) * 60, h = 600 + rnd(i * 5) * 400, sw = Math.sin(f / 30 + i) * 1.5; const c = mix('#4A3A32', '#1a0f2e', dark);
    return <g key={i} transform={`translate(${x},${y}) rotate(${sw})`}><rect x={-6} y={-h} width={12} height={h} fill={c} />{[0.25, 0.5, 0.75].map((k) => <rect key={k} x={-80 + k * 40} y={-h * (1 - k * 0.8)} width={160 - k * 80} height={8} fill={c} />)}<path d={`M0,${-h} L${-200},0 M0,${-h} L200,0`} stroke={c} strokeWidth={2} opacity={0.5} /></g>; })}</g>
);
/** the wooden pier: planks and posts, from x0 to x1, top at y */
export const PierDeck: React.FC<{ y: number; x0?: number; x1?: number; dark?: number }> = ({ y, x0 = -2600, x1 = 1000, dark = 0 }) => {
  const c = mix('#9C6B45', '#1a0f2e', dark);
  return (
    <g>
      <rect x={x0} y={y} width={x1 - x0} height={1400} fill={c} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${x0},${y + 30 + i * 46} L${x1},${y + 30 + i * 46}`} stroke={dk(c, 0.25)} strokeWidth={4} />)}
      <rect x={x0} y={y - 8} width={x1 - x0} height={18} fill={lt(c, 0.25)} stroke={LN} strokeWidth={3} />
      {Array.from({ length: Math.ceil((x1 - x0) / 420) }, (_, i) => <g key={'p' + i}><rect x={x0 + 120 + i * 420} y={y - 70} width={44} height={80} rx={8} fill={dk(c, 0.3)} stroke={LN} strokeWidth={4} /><rect x={x0 + 114 + i * 420} y={y - 80} width={56} height={18} rx={6} fill={dk(c, 0.45)} stroke={LN} strokeWidth={3} /></g>)}
      <rect x={x1 - 30} y={y} width={30} height={1400} fill={dk(c, 0.4)} stroke={LN} strokeWidth={4} />
    </g>
  );
};
/** an 1840 steam locomotive with n open carriages; x moves it */
export const Train: React.FC<{ x: number; y: number; s?: number; f: number; n?: number; looks?: Look[] }> = ({ x, y, s = 1, f, n = 2, looks }) => {
  const wheel = (cx: number, r: number, k: number) => <g key={k} transform={`translate(${cx},${-r}) rotate(${f * 12})`}><circle r={r} fill="#2A2028" stroke={LN} strokeWidth={4} /><path d={`M${-r},0 L${r},0 M0,${-r} L0,${r}`} stroke="#8A7A6A" strokeWidth={5} /><circle r={r * 0.25} fill="#C9A24A" /></g>;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* smoke */}
      {Array.from({ length: 6 }, (_, i) => { const t = ((f * 2 + i * 22) % 130) / 130; return <circle key={'sm' + i} cx={210 - t * 380} cy={-470 - t * 260} r={40 + t * 90} fill="#E8E2DA" opacity={(1 - t) * 0.75} stroke={LN} strokeWidth={2} />; })}
      {/* engine */}
      <rect x={20} y={-300} width={300} height={150} rx={60} fill="#2E4A3A" stroke={LN} strokeWidth={5} />
      <rect x={180} y={-460} width={50} height={170} fill="#2A2028" stroke={LN} strokeWidth={4} /><path d="M160,-470 L250,-470 L240,-440 L170,-440 Z" fill="#2A2028" stroke={LN} strokeWidth={4} />
      <rect x={-60} y={-360} width={110} height={210} fill="#7A2A2A" stroke={LN} strokeWidth={5} /><rect x={-40} y={-340} width={70} height={60} fill="#FFD98A" stroke={LN} strokeWidth={3} />
      <path d="M320,-180 L370,-120 L320,-120 Z" fill="#8A7A6A" stroke={LN} strokeWidth={3} />
      <rect x={-70} y={-160} width={420} height={30} fill="#3A2A22" stroke={LN} strokeWidth={4} />
      {wheel(250, 70, 0)}{wheel(60, 70, 1)}
      {/* carriages */}
      {Array.from({ length: n }, (_, i) => { const cx = -200 - i * 380; return <g key={'c' + i}>
        <rect x={cx - 160} y={-150} width={320} height={20} fill="#3A2A22" />
        {[0, 1, 2].map((j) => <g key={j} transform={`translate(${cx - 100 + j * 100},-200)`}><Puppet look={looks ? looks[(i * 3 + j) % looks.length] : nyman(i * 3 + j)} pose={{ lhx: -40, lhy: -230, rhx: j === 1 ? 60 : 50, rhy: j === 1 ? -420 + Math.sin(f / 6 + j) * 20 : -240, smile: 0.7, headTilt: Math.sin(f / 15 + j) * 6 }} x={0} y={60} s={0.4} frame={f + j * 7} legs={false} shadow={false} /></g>)}
        <path d={`M${cx - 170},-260 L${cx + 170},-260 L${cx + 160},-140 L${cx - 160},-140 Z`} fill={['#C9A24A', '#7C2E6B'][i % 2]} stroke={LN} strokeWidth={5} />
        <path d={`M${cx - 150},-240 L${cx + 150},-240`} stroke="#F2E6C8" strokeWidth={6} />
        {wheel(cx - 100, 50, 10 + i)}{wheel(cx + 100, 50, 20 + i)}
      </g>; })}
    </g>
  );
};
/** a chandelier with candles; lit 0..1 */
export const Chandelier: React.FC<{ x: number; y: number; s?: number; f: number; lit?: number }> = ({ x, y, s = 1, f, lit = 1 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 30) * 4}) scale(${s})`}>
    <path d="M0,-400 L0,-120" stroke="#C9A24A" strokeWidth={8} />
    <path d="M-220,-40 Q0,90 220,-40" stroke="#C9A24A" strokeWidth={14} fill="none" />
    <path d="M-130,-90 Q0,10 130,-90" stroke="#C9A24A" strokeWidth={10} fill="none" />
    <circle cx={0} cy={-120} r={26} fill="#E8B84A" stroke={LN} strokeWidth={4} />
    {[-220, -110, 0, 110, 220].map((cx, i) => <g key={i}><rect x={cx - 8} y={(i === 2 ? 50 : i % 2 ? 0 : -60) - 60} width={16} height={60} fill="#F4F0E6" stroke={LN} strokeWidth={2} /><path d={`M${cx},${(i === 2 ? 50 : i % 2 ? 0 : -60) - 64} q-10,-20 0,-40 q10,20 0,40`} fill="#FFC24A" opacity={lit} /><Glow x={cx} y={(i === 2 ? 50 : i % 2 ? 0 : -60) - 80} r={70} color="#FFD98A" o={0.5 * lit} /></g>)}
    {[-180, -60, 60, 180].map((cx, i) => <path key={'d' + i} d={`M${cx},${-20 + Math.abs(cx) * 0.1} l-10,40 l10,20 l10,-20 Z`} fill="#CFEFFF" stroke={LN} strokeWidth={2} opacity={0.9} />)}
  </g>
);
/** a tall gilt mirror */
export const Mirror: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-560} width={300} height={560} rx={30} fill="#C9A24A" stroke={LN} strokeWidth={5} />
    <rect x={-120} y={-530} width={240} height={500} rx={20} fill="#BFDCE8" stroke={LN} strokeWidth={4} />
    <path d={`M${-90 + (f % 90) * 2},-500 l60,0 l-120,440 l-60,0 Z`} fill="#FFFFFF" opacity={0.35} />
    <path d="M-150,-560 Q0,-640 150,-560" fill="#C9A24A" stroke={LN} strokeWidth={5} />
  </g>
);
/** a Colt revolver of the 1830s, flat on a cloth */
export const Colt: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-40} y={-40} width={260} height={34} rx={6} fill="#4A4A54" stroke={LN} strokeWidth={4} />
    <rect x={-70} y={-58} width={110} height={70} rx={16} fill="#5A5A64" stroke={LN} strokeWidth={4} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 34},-50 L${-60 + i * 34},6`} stroke="#3A3A44" strokeWidth={4} />)}
    <path d="M-70,6 Q-110,60 -150,150 L-90,170 Q-60,80 -30,10 Z" fill="#7A4B2A" stroke={LN} strokeWidth={4} />
    <path d="M-40,10 Q-30,50 0,40" stroke={LN} strokeWidth={5} fill="none" />
    <path d="M200,-38 L216,-38" stroke="#E8E8F0" strokeWidth={6} />
  </g>
);
/** a sack with a printed word */
export const Sack: React.FC<{ x: number; y: number; s?: number; word?: string; color?: string; seed?: number }> = ({ x, y, s = 1, word, color = '#D9C7A0', seed = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${(rnd(seed) - 0.5) * 8})`}>
    <path d="M-110,0 Q-130,-150 -80,-230 L-50,-260 L50,-260 L80,-230 Q130,-150 110,0 Z" fill={color} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-50,-260 Q0,-240 50,-260 L40,-290 Q0,-300 -40,-290 Z" fill={dk(color, 0.2)} stroke={LN} strokeWidth={4} />
    <path d="M70,-200 Q100,-120 90,-10" stroke={dk(color, 0.18)} strokeWidth={14} fill="none" />
    {word && <text x={0} y={-100} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={38} fill="#5A2E24">{word}</text>}
  </g>
);
/** a pair of ivory tusks */
export const Tusks: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{[0, 1].map((i) => <path key={i} d={`M${-200 + i * 40},${-i * 40} Q0,${-220 - i * 30} 220,${-80 - i * 60} Q210,${-60 - i * 60} 200,${-50 - i * 60} Q0,${-170 - i * 30} ${-190 + i * 40},${30 - i * 40} Z`} fill="#F4ECD8" stroke={LN} strokeWidth={5} />)}</g>
);
/** a rolled or flat Persian carpet; open 0..1 unrolls it */
export const Carpet: React.FC<{ x: number; y: number; s?: number; open?: number; seed?: number }> = ({ x, y, s = 1, open = 1, seed = 1 }) => {
  const w = 120 + 600 * open;
  const base = ['#8E2638', '#2E3A67', '#7A3A1E'][seed % 3];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-w / 2} y={-360} width={w} height={360} fill={base} stroke={LN} strokeWidth={5} />
      <rect x={-w / 2 + 24} y={-336} width={Math.max(0, w - 48)} height={312} fill="none" stroke="#E8B84A" strokeWidth={10} />
      {open > 0.6 && <><path d={`M0,-300 L120,-180 L0,-60 L-120,-180 Z`} fill="#E8B84A" stroke={LN} strokeWidth={3} opacity={clamp((open - 0.6) * 3)} /><path d="M0,-250 L70,-180 L0,-110 L-70,-180 Z" fill={dk(base, 0.2)} opacity={clamp((open - 0.6) * 3)} />{[-1, 1].map((d) => <circle key={d} cx={d * 250} cy={-180} r={36} fill="#2F6B55" stroke={LN} strokeWidth={3} opacity={clamp((open - 0.6) * 3)} />)}</>}
      <ellipse cx={w / 2} cy={-180} rx={50} ry={180} fill={dk(base, 0.15)} stroke={LN} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-w / 2},${-340 + i * 40} l-24,0`} stroke="#F2E6C8" strokeWidth={4} />)}
    </g>
  );
};
/** a string of pearls on velvet; gone hides it */
export const Pearls: React.FC<{ x: number; y: number; s?: number; f: number; gone?: number }> = ({ x, y, s = 1, f, gone = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-300} y={-260} width={600} height={300} rx={30} fill="#3A1E3A" stroke={LN} strokeWidth={5} />
    <rect x={-270} y={-230} width={540} height={240} rx={20} fill="#5A2E4A" />
    {gone < 1 && Array.from({ length: 23 }, (_, i) => { const a = Math.PI * (0.1 + 0.8 * i / 22); return <g key={i} opacity={1 - gone}><circle cx={Math.cos(a) * -200} cy={-60 - Math.sin(a) * -40 - 90 + Math.sin(a) * 60} r={17} fill="#F8F2EC" stroke={LN} strokeWidth={2} /><circle cx={Math.cos(a) * -200 - 5} cy={-60 - Math.sin(a) * -40 - 95 + Math.sin(a) * 60} r={5} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(f / 8 + i)} /></g>; })}
  </g>
);
/** the open logbook with lines of writing (squiggles, not real text); write 0..1 draws the lines */
export const Logbook: React.FC<{ x: number; y: number; s?: number; write?: number; rot?: number; ledger?: boolean }> = ({ x, y, s = 1, write = 1, rot = -4, ledger }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-420,-20 L-410,-420 Q-210,-450 0,-410 Q210,-450 410,-420 L420,-20 Q210,-50 0,-10 Q-210,-50 -420,-20 Z" fill="#5A3A22" stroke={LN} strokeWidth={5} />
    <path d="M-390,-40 L-385,-400 Q-200,-425 -10,-390 L-10,-30 Q-200,-65 -390,-40 Z" fill="#F2E6C8" stroke={LN} strokeWidth={4} />
    <path d="M390,-40 L385,-400 Q200,-425 10,-390 L10,-30 Q200,-65 390,-40 Z" fill="#EFE0BE" stroke={LN} strokeWidth={4} />
    {Array.from({ length: 16 }, (_, i) => { const side = i < 8 ? -1 : 1, r = i % 8; const k = clamp(write * 16 - i); if (k <= 0) return null; const x0 = side < 0 ? -60 : 340, len = 260 * k;
      return ledger && side > 0 ? <g key={i}><path d={`M${60},${-350 + r * 40} L${200},${-350 + r * 40}`} stroke="#3A2A4A" strokeWidth={4} opacity={0.6} /><text x={330} y={-342 + r * 40} textAnchor="end" fontFamily="Alfa Slab One" fontSize={28} fill={r === 7 ? '#8E2638' : '#3A2A4A'} opacity={k}>{r === 7 ? '+ 3%' : `${(rnd(i) * 900 + 100) | 0}`}</text></g>
        : <path key={i} d={`M${x0},${-350 + r * 40} q-20,-10 -40,0 t-40,0 t-40,-4 t-40,4 t-40,0 t-40,-2`.split(' ').slice(0, 2 + Math.ceil(k * 6)).join(' ')} stroke="#3A2A4A" strokeWidth={4} fill="none" opacity={0.8} />; })}
  </g>
);
/** a painter's easel with the envoy's portrait (a small puppet bust inside the frame); paint 0..1 fills it in */
export const Easel: React.FC<{ x: number; y: number; s?: number; f: number; paint?: number; frameOnly?: boolean }> = ({ x, y, s = 1, f, paint = 1, frameOnly }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {!frameOnly && <path d="M-160,0 L-40,-700 M160,0 L40,-700 M0,-700 L0,40" stroke="#7A4B2A" strokeWidth={22} strokeLinecap="round" />}
    {!frameOnly && <rect x={-240} y={-260} width={480} height={22} fill="#5A3A22" stroke={LN} strokeWidth={3} />}
    <rect x={-220} y={-760} width={440} height={500} fill={frameOnly ? '#C9A24A' : '#F2E6C8'} stroke={LN} strokeWidth={6} />
    <rect x={-190} y={-730} width={380} height={440} fill="#3A2A22" opacity={paint} />
    <defs><clipPath id="portrait"><rect x={-190} y={-730} width={380} height={440} /></clipPath></defs>
    <g clipPath="url(#portrait)" opacity={paint}>
      <rect x={-190} y={-730} width={380} height={440} fill="#4A3A2A" />
      <Glow x={-40} y={-560} r={240} color="#C89A62" o={0.4} />
      <Puppet look={SC.ahmad} pose={{ smile: 0.15, lids: 0.1, lhx: -60, lhy: -220, rhx: 50, rhy: -260, headTilt: Math.sin(f / 50) * 2 }} x={0} y={-80} s={1.1} frame={f} legs={false} shadow={false} />
    </g>
    {paint < 1 && <path d={`M-190,${-730 + 440 * paint} L190,${-730 + 440 * paint}`} stroke="#F2E6C8" strokeWidth={6} />}
  </g>
);
/** a pleasure barge with an awning */
export const Barge: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 16) * 6}) scale(${s})`}>
    <path d="M-420,-60 L420,-60 Q440,20 340,50 L-340,50 Q-440,20 -420,-60 Z" fill="#F4F0E6" stroke={LN} strokeWidth={5} />
    <path d="M-410,-40 L410,-40" stroke="#C9A24A" strokeWidth={12} />
    <path d="M420,-60 Q470,-120 460,-170" stroke="#C9A24A" strokeWidth={14} fill="none" strokeLinecap="round" />
    {[-260, 0, 260].map((px) => <rect key={px} x={px - 6} y={-280} width={12} height={220} fill="#7A4B2A" />)}
    <path d={`M-300,-280 Q0,${-330 + Math.sin(f / 14) * 8} 300,-280 L300,-250 Q0,-300 -300,-250 Z`} fill="#B22234" stroke={LN} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-300 + i * 120},-250 l60,30 l60,-30`} fill="#F4F0E6" stroke={LN} strokeWidth={2} />)}
  </g>
);
/** coral reef heads breaking the surface */
export const Reef: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{[-500, -250, 0, 260, 520].map((cx, i) => <g key={i}><path d={`M${cx - 120},20 Q${cx - 80},${-50 - (i % 2) * 30} ${cx},${-40 - (i % 3) * 20} Q${cx + 90},${-60} ${cx + 130},20 Z`} fill={['#C88A6A', '#B8705A', '#D8A07A'][i % 3]} stroke={LN} strokeWidth={4} /><path d={`M${cx - 140},20 q30,${-10 + Math.sin(f / 8 + i) * 6} 60,0 t60,0 t60,0 t60,0`} stroke="#F0FFFB" strokeWidth={6} fill="none" opacity={0.8} /></g>)}</g>
);
/** a sea cannon (the Peacock's) lying on the sand or in a sling */
export const SeaGun: React.FC<{ x: number; y: number; s?: number; rot?: number; weed?: boolean }> = ({ x, y, s = 1, rot = 0, weed }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-200,-40 L180,-26 Q200,0 180,26 L-200,40 Q-230,0 -200,-40 Z" fill="#3A3A44" stroke={LN} strokeWidth={5} />
    <circle cx={-224} cy={0} r={22} fill="#3A3A44" stroke={LN} strokeWidth={4} />
    {[-120, 40].map((px) => <rect key={px} x={px} y={-42} width={18} height={84} fill="#2A2A34" />)}
    {weed && <path d="M-100,-30 q10,-40 -10,-80 M60,-24 q-10,-50 10,-90" stroke="#3A6A4A" strokeWidth={8} fill="none" strokeLinecap="round" />}
  </g>
);
/** a museum frame on a wall with the portrait, and a little brass plate */
export const Portrait: React.FC<{ x: number; y: number; s?: number; f: number; plate?: string }> = ({ x, y, s = 1, f, plate = 'AHMAD BIN NA\'AMAN · 1840' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-260} y={-800} width={520} height={600} fill="#C9A24A" stroke={LN} strokeWidth={6} />
    <rect x={-236} y={-776} width={472} height={552} fill="#E8B84A" stroke={LN} strokeWidth={3} />
    <g transform="translate(0,-10) scale(1.15)"><Easel x={0} y={0} f={f} frameOnly paint={1} /></g>
    <rect x={-150} y={-170} width={300} height={44} fill="#C9A24A" stroke={LN} strokeWidth={3} />
    <text x={0} y={-140} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={20} fill="#2a1420">{plate}</text>
  </g>
);

// ---------- the world map ----------
type LL = [number, number];
const K = 17;
export const ll = ([lon, lat]: LL): [number, number] => [(lon + 10) * K, -(lat - 10) * K];
const poly = (pts: LL[]) => 'M' + pts.map((p) => ll(p).map((v) => v.toFixed(0)).join(',')).join(' L') + ' Z';
const AFRICA: LL[] = [[-17, 21], [-16, 12], [-8, 4.5], [9, 4], [9, -1], [13, -12], [12, -18], [15, -27], [18.5, -34.5], [25, -34], [32, -28], [35, -23], [40, -15], [40, -10], [39, -4], [43, 0], [51, 12], [43, 12], [39, 16], [35, 23], [33, 30], [25, 31.5], [20, 32], [10, 37], [-6, 35.8], [-10, 30], [-13, 27]];
const EURASIA: LL[] = [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [5, 52], [10, 55], [20, 58], [30, 66], [86, 66], [86, 22], [80, 16], [80, 10], [77, 8], [73, 15], [72, 21], [67, 24.8], [62, 25], [57.3, 25.6], [56.3, 27], [51, 28], [48.5, 30], [48, 29], [50, 26], [51, 24], [54, 24], [56, 26.2], [56.5, 24.5], [59.8, 22.5], [57.5, 19], [55, 17], [52, 16], [43, 12.5], [39, 16], [35, 28], [34, 31], [36, 36], [26, 40], [23, 37], [20, 40], [16, 38], [12, 44], [8, 44], [3, 43], [-1, 37], [-6, 36.2]];
const NAMER: LL[] = [[-106, 66], [-60, 66], [-55, 52], [-66, 45], [-70, 42], [-74, 40.5], [-76, 35], [-81, 31], [-80, 25], [-82, 27], [-84, 30], [-90, 29], [-97, 27], [-97, 22], [-92, 18], [-87, 21], [-88, 16], [-83, 10], [-78, 8], [-80, 9], [-106, 22]];
const SAMER: LL[] = [[-78, 8], [-72, 12], [-62, 10.5], [-50, 0], [-35, -7], [-39, -15], [-48, -26], [-58, -38], [-65, -42], [-68, -52], [-74, -52], [-72, -40], [-71, -30], [-70, -18], [-77, -12], [-81, -4], [-80, 1]];
const MADA: LL[] = [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]];
const BRIT: LL[] = [[-5, 50], [1, 51], [0, 54], [-3, 58], [-6, 57], [-4, 53]];
export const SPINS: Record<string, [LL, string]> = {
  muscat: [[58.6, 23.6], 'MUSCAT'], zanzibar: [[39.2, -6.2], 'ZANZIBAR'], cape: [[18.5, -34.4], 'CAPE OF GOOD HOPE'], helena: [[-5.7, -15.9], 'ST HELENA'],
  newyork: [[-74, 40.7], 'NEW YORK'], masirah: [[58.8, 20.5], 'MASIRAH'], salem: [[-70.9, 42.5], 'SALEM'], washington: [[-77, 38.9], 'WASHINGTON'], suez: [[32.5, 30], 'SUEZ'], hadd: [[59.8, 22.5], 'RAS AL HADD'],
};
export const ROUTES: Record<string, LL[]> = {
  out: [[58.6, 23.6], [60, 15], [52, 4], [42, -4], [39.2, -6.2], [42, -16], [36, -30], [25, -37.5], [16, -36], [6, -26], [-5.7, -15.9], [-20, -4], [-36, 12], [-56, 30], [-74, 40.7]],
  back: [[-74, 40.7], [-50, 30], [-30, 10], [-18, -15], [0, -36], [22, -40], [38, -32], [44, -18], [39.2, -6.2]],
  oman: [[58.6, 23.6], [60, 15], [52, 4], [42, -4], [39.2, -6.2]],
  salem: [[-70.9, 42.5], [-50, 28], [-30, 8], [-18, -15], [0, -36], [22, -40], [38, -32], [44, -18], [39.2, -6.2]],
};
const plen = (pts: LL[]) => { let L = 0; for (let i = 1; i < pts.length; i++) { const a = ll(pts[i - 1]), b = ll(pts[i]); L += Math.hypot(b[0] - a[0], b[1] - a[1]); } return L; };
/** point at fraction t along a route (for a moving ship marker) */
export const along = (key: string, t: number): [number, number, number] => {
  const pts = ROUTES[key]; const L = plen(pts) * clamp(t); let acc = 0;
  for (let i = 1; i < pts.length; i++) { const a = ll(pts[i - 1]), b = ll(pts[i]); const d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (acc + d >= L) { const k = (L - acc) / d; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[1] - a[1], b[0] - a[0])]; } acc += d; }
  const e = ll(pts[pts.length - 1]); return [e[0], e[1], 0];
};
/** the map: sea, land, routes {key: 0..1}, pins {key: 0..1}, ship {route, t}, suez cross 0..1, glow on a region */
export const WorldMap: React.FC<{ f: number; routes?: Record<string, number>; pins?: Record<string, number>; ship?: [string, number]; suez?: number; labels?: boolean; realm?: number }> = ({ f, routes = {}, pins = {}, ship, suez = 0, labels = true, realm = 0 }) => {
  const land = '#E9D2A4', edge = '#C9A870';
  return (
    <g>
      <rect x={-3600} y={-2400} width={7200} height={4800} fill="#2E6E8E" />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M-3600,${-2200 + i * 200} Q0,${-2180 + i * 200 + Math.sin(f / 40 + i) * 14} 3600,${-2200 + i * 200}`} stroke="#3A7E9E" strokeWidth={6} fill="none" opacity={0.6} />)}
      {Array.from({ length: 13 }, (_, i) => <path key={'g' + i} d={`M${(-110 + i * 15 + 10) * K},-2400 L${(-110 + i * 15 + 10) * K},2400`} stroke="#4A8EAE" strokeWidth={2} opacity={0.35} />)}
      {[AFRICA, EURASIA, NAMER, SAMER, MADA, BRIT].map((p, i) => <g key={i}><path d={poly(p)} fill={edge} transform="translate(8,10)" /><path d={poly(p)} fill={land} stroke="#7A5A3A" strokeWidth={5} strokeLinejoin="round" /></g>)}
      {realm > 0 && <g opacity={realm}><circle cx={ll([57, 22])[0]} cy={ll([57, 22])[1]} r={90} fill="#C8102E" opacity={0.35} /><circle cx={ll([39.5, -6])[0]} cy={ll([39.5, -6])[1]} r={80} fill="#C8102E" opacity={0.35} /><path d={'M' + ROUTES.oman.map((p) => ll(p).join(',')).join(' L')} stroke="#C8102E" strokeWidth={14} fill="none" strokeDasharray="4 22" strokeLinecap="round" /></g>}
      {Object.entries(routes).map(([k, v]) => { const pts = ROUTES[k]; if (!pts || v <= 0) return null; const L = plen(pts); const d = 'M' + pts.map((p) => ll(p).map((q) => q.toFixed(0)).join(',')).join(' L');
        return <g key={k}><path d={d} stroke="#1A1220" strokeWidth={22} fill="none" strokeDasharray={`${L * v} ${L}`} strokeLinecap="round" strokeLinejoin="round" opacity={0.35} /><path d={d} stroke={k === 'back' || k === 'salem' ? '#F2C14E' : '#C8102E'} strokeWidth={12} fill="none" strokeDasharray={`${L * v} ${L}`} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
      {suez > 0 && (() => { const [sx, sy] = ll(SPINS.suez[0]); return <g opacity={suez}><path d={`M${sx - 50},${sy - 50} L${sx + 50},${sy + 50} M${sx + 50},${sy - 50} L${sx - 50},${sy + 50}`} stroke="#C8102E" strokeWidth={22} strokeLinecap="round" /><text x={sx + 70} y={sy - 40} fontFamily="Alfa Slab One" fontSize={52} fill="#1A1220" stroke="#FFF4DC" strokeWidth={8} paintOrder="stroke">NO SUEZ CANAL</text></g>; })()}
      {Object.entries(pins).map(([k, v]) => { const p = SPINS[k]; if (!p || v <= 0) return null; const [px, py] = ll(p[0]); return <g key={k} transform={`translate(${px},${py}) scale(${v})`}><circle r={38} fill="#FFF4DC" stroke={LN} strokeWidth={7} /><circle r={18} fill="#C8102E" />{labels && <text x={k === 'newyork' || k === 'salem' || k === 'washington' ? -40 : 40} y={k === 'masirah' || k === 'washington' ? 100 : -34} textAnchor={k === 'newyork' || k === 'salem' || k === 'washington' ? 'end' : 'start'} fontFamily="Alfa Slab One" fontSize={84} fill="#1A1220" stroke="#FFF4DC" strokeWidth={14} paintOrder="stroke">{p[1]}</text>}</g>; })}
      {ship && (() => { const [sx, sy] = along(ship[0], ship[1]); return <g transform={`translate(${sx},${sy})`}><circle r={60} fill="#FFF4DC" opacity={0.35 + Math.sin(f / 6) * 0.1} /><g transform="scale(0.16)"><Sultanah x={0} y={60} f={f} /></g></g>; })()}
    </g>
  );
};
