// Ganj-i-Sawai 1695: this story's cast and sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// The great Mughal ghanjah Ganj-i-Sawai (green flag, carved stern, two lateen sails, a mainmast that can fall, a gun that can
// burst), the Fateh Muhammed, the pirate frigate Fancy (a dark three-master with the plain red flag), sloops, the convoy at
// night, Surat and Mocha skylines, Corunna's tower, Nassau, the Irish shore, London; pilgrims, Mughal guards, the captain,
// Aurangzeb, Khafi Khan, the Company men, the pirates, Henry Every, Governor Trott; chests, coins, jewels, the WANTED poster,
// the letter at Johanna, the proclamation; the world map's extra pins and routes.
import React from 'react';
import { clamp, mix, rnd, E } from '../engine/core';
import { Look, Puppet } from '../engine/Puppet';
import { Glow } from '../engine/stage';
import { Palm } from '../engine/nature';
import { LN } from './gulfkit';
import { Sultanah, lk, SPINS, ROUTES, ll } from './sukit';

const dk = (c: string, k = 0.25) => mix(c, '#1a0f2e', k);
const lt = (c: string, k = 0.25) => mix(c, '#fff8ea', k);

// ---------- cast ----------
const IND = ['#B87D55', '#A8704C', '#C98A62', '#8E5B40', '#D49A70'];
const ROBE = ['#F4F0E6', '#E9DDC4', '#D9C7A0', '#EDE2CC', '#C9D8C8'];
const PAGRI = ['#F4F0E6', '#E39A2B', '#2F6B55', '#B5473C', '#E8D8B8', '#6A55A8'];
const FAIR = ['#F0C6A0', '#EDBD96', '#E8B48E', '#F4CFAE', '#E2A882'];
/** a pilgrim or Surat man: long robe, turban */
export const pman = (i: number): Look => ({ skin: IND[i % 5], hair: 'short', hairColor: i % 4 === 3 ? '#D8D2C6' : '#1A1210', outfit: 'coat', top: ROBE[i % 5], trim: '#E6DCC6', bottom: ROBE[(i + 2) % 5], shoe: '#5A3A2A', hat: 'pagri', hatColor: PAGRI[i % 6], beard: i % 3 !== 1, mustache: true, seed: 900 + i });
/** a woman pilgrim: dress and scarf */
export const pwom = (i: number): Look => ({ skin: IND[(i + 2) % 5], hair: 'long', hairColor: '#1A1210', outfit: 'dress', top: ['#2E5E7E', '#7C2E6B', '#9A6B1F', '#2F6B55', '#5A2E4A'][i % 5], bottom: ['#1E3A4E', '#4E1E44', '#5A3A12', '#1E4A3A', '#3A1E30'][i % 5], hat: 'scarf', hatColor: ['#E9A93A', '#F4F0E6', '#C2506B', '#9FD0E8', '#E8D8B8'][i % 5], seed: 930 + i });
export const pkid = (i: number): Look => ({ ...(i % 2 ? pwom(i) : pman(i)), child: true, beard: false, mustache: false, hat: i % 2 ? 'scarf' : 'none', hair: i % 2 ? 'long' : 'short', seed: 960 + i });
/** a Mughal guard: red-brown coat, sash, turban, matchlock */
export const mguard = (i: number): Look => ({ skin: IND[(i + 1) % 5], hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: ['#8E2638', '#7A4B2A', '#2F6B55'][i % 3], trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#3A2A22', hat: 'pagri', hatColor: ['#E39A2B', '#F4F0E6', '#B5473C'][i % 3], beard: true, mustache: true, seed: 980 + i });
/** a pirate: shirt or short coat, kerchief or cap */
export const pirate = (i: number): Look => ({ skin: FAIR[i % 5], hair: ['short', 'long', 'curly', 'short', 'long'][i % 5] as any, hairColor: ['#3A2116', '#8A5A2A', '#1A1210', '#B8864A', '#5A3A22'][i % 5], outfit: i % 2 ? 'vest' : 'coat', top: ['#E9DDC4', '#7A2A2A', '#2E3A4A', '#F2E6CC', '#4A3A2A'][i % 5], vest: ['#3A2A22', '#2E4A3A', '#5A2238'][i % 3], trim: '#C9A24A', bottom: ['#3A3A4A', '#5A4A3A', '#2B2438'][i % 3], shoe: '#1A1210', hat: i % 3 === 0 ? 'flatcap' : i % 3 === 1 ? 'scarf' : 'none', hatColor: ['#B5473C', '#2B2438', '#1A1A22'][i % 3], beard: i % 2 === 0, mustache: true, seed: 1000 + i });
/** a Company man in Surat: dark coat, white cravat */
export const clerk = (i: number): Look => ({ skin: FAIR[(i + 1) % 5], hair: 'long', hairColor: ['#8A8A8A', '#5A3A22', '#B8864A'][i % 3], outfit: 'suit', top: ['#2B2438', '#3A2A22', '#1E2A3A'][i % 3], trim: '#F4F0E6', bottom: '#2B2438', shoe: '#1A1210', hat: 'none', seed: 1040 + i });
export const GKC: Record<string, Look> = {
  every: { skin: '#EDBD96', hair: 'long', hairColor: '#5A3A22', outfit: 'coat', top: '#7A2A2A', trim: '#E8B84A', bottom: '#2B2438', shoe: '#1A1210', hat: 'none', mustache: true, goatee: true, eye: '#2F5C74', seed: 1101 },
  everyY: { skin: '#F0C6A0', hair: 'long', hairColor: '#5A3A22', outfit: 'vest', top: '#F2E6CC', vest: '#2E3A4A', bottom: '#3A3A4A', shoe: '#1A1210', hat: 'flatcap', hatColor: '#2B2438', eye: '#2F5C74', seed: 1102 },
  everyOld: { skin: '#E8B48E', hair: 'long', hairColor: '#D8D2C6', outfit: 'coat', top: '#4A3A2A', trim: '#8A7A5A', bottom: '#3A3A4A', shoe: '#1A1210', hat: 'none', beard: true, mustache: true, seed: 1103 },
  cloak: { skin: '#EDBD96', hair: 'long', hairColor: '#5A3A22', outfit: 'coat', top: '#2A2A34', trim: '#2A2A34', bottom: '#2A2A34', shoe: '#1A1210', hat: 'flatcap', hatColor: '#1A1A22', mustache: true, seed: 1104 },
  tew: { skin: '#E2A882', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#1E3A5A', trim: '#E8B84A', bottom: '#2B2438', shoe: '#1A1210', hat: 'flatcap', hatColor: '#1A1A22', beard: true, mustache: true, seed: 1105 },
  gibson: { skin: '#F0C6A0', hair: 'short', hairColor: '#8A8A8A', outfit: 'coat', top: '#1E2A4A', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#1A1210', hat: 'none', mustache: true, seed: 1106 },
  ibrahim: { skin: '#A8704C', hair: 'short', hairColor: '#3A3A3A', outfit: 'coat', top: '#2F6B55', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'pagri', hatColor: '#F4F0E6', beard: true, mustache: true, eye: '#3A2414', seed: 1107 },
  aurangzeb: { skin: '#C98A62', hair: 'short', hairColor: '#E8E3DA', outfit: 'coat', top: '#F4F0E6', trim: '#C9A24A', bottom: '#F4F0E6', shoe: '#C9A24A', hat: 'pagri', hatColor: '#F4F0E6', beard: true, mustache: true, eye: '#3A2414', seed: 1108 },
  khafi: { skin: '#B87D55', hair: 'short', hairColor: '#4A4A4A', outfit: 'coat', top: '#5A2238', trim: '#E8B84A', bottom: '#E9DDC4', shoe: '#5A3A2A', hat: 'pagri', hatColor: '#E8D8B8', beard: true, mustache: true, glasses: false, seed: 1109 },
  ghaffar: { skin: '#C98A62', hair: 'short', hairColor: '#8A8A8A', outfit: 'coat', top: '#E8D8B8', trim: '#C9A24A', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'pagri', hatColor: '#E39A2B', beard: true, mustache: true, seed: 1110 },
  itimad: { skin: '#B87D55', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#8E2638', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#C9A24A', hat: 'pagri', hatColor: '#E8B84A', beard: true, mustache: true, seed: 1111 },
  official: { skin: '#A8704C', hair: 'short', hairColor: '#1A1210', outfit: 'coat', top: '#2F6B55', trim: '#E8B84A', bottom: '#F4F0E6', shoe: '#5A3A2A', hat: 'pagri', hatColor: '#F4F0E6', beard: true, mustache: true, seed: 1112 },
  gayer: { skin: '#F0C6A0', hair: 'long', hairColor: '#E2DCD0', outfit: 'suit', top: '#3A1E2A', trim: '#F4F0E6', bottom: '#2B2438', shoe: '#1A1210', hat: 'none', seed: 1113 },
  trott: { skin: '#F4CFAE', hair: 'long', hairColor: '#B8864A', outfit: 'suit', top: '#2E3A2E', trim: '#F4F0E6', bottom: '#2B2438', shoe: '#1A1210', hat: 'none', seed: 1114 },
  judge: { skin: '#F0C6A0', hair: 'curly', hairColor: '#F4F0E6', outfit: 'suit', top: '#8E1E2E', trim: '#F4F0E6', bottom: '#2B2438', shoe: '#1A1210', hat: 'none', seed: 1115 },
  crier: { skin: '#EDBD96', hair: 'short', hairColor: '#3A2116', outfit: 'coat', top: '#1E2A4A', trim: '#E8B84A', bottom: '#1E2A4A', shoe: '#1A1210', hat: 'flatcap', hatColor: '#1A1A22', mustache: true, seed: 1116 },
  actor: { skin: '#F4CFAE', hair: 'long', hairColor: '#1A1210', outfit: 'coat', top: '#C8102E', trim: '#E8B84A', bottom: '#2B2438', shoe: '#1A1210', hat: 'none', mustache: true, seed: 1117 },
};
/** cast key -> look: 'pm3' pilgrim man, 'pw2' woman, 'pk1' child, 'mg4' Mughal guard, 'pi5' pirate, 'ck1' Company clerk; else the Al-Sultanah cast */
export const gk = (k: string | number): Look => {
  if (typeof k === 'number') return k < 0 ? pirate(-k) : pman(k);
  if (GKC[k]) return GKC[k];
  const m = /^(pm|pw|pk|mg|pi|ck)(\d+)$/.exec(k);
  if (m) { const i = +m[2]; return m[1] === 'pm' ? pman(i) : m[1] === 'pw' ? pwom(i) : m[1] === 'pk' ? pkid(i) : m[1] === 'mg' ? mguard(i) : m[1] === 'pi' ? pirate(i) : clerk(i); }
  return lk(k);
};

// ---------- flags ----------
/** kind 'mg' Mughal green with a gold border and sun disc, 'ec' Company stripes with a red-cross canton, 'red' plain red; down 0..1 lowers it */
export const GFlag: React.FC<{ x: number; y: number; h?: number; w?: number; f: number; kind?: 'mg' | 'ec' | 'red'; down?: number; pole?: boolean }> = ({ x, y, h = 260, w = 200, f, kind = 'mg', down = 0, pole = true }) => {
  const wv = (i: number) => Math.sin(f / 6 + i) * 10 * (1 - down * 0.6);
  const fh = w * 0.62, top = -h + down * (h - fh - 10);
  const body = `M0,${top} Q${w * 0.35},${top + wv(0)} ${w * 0.7},${top + wv(1) * 0.6} T${w},${top + wv(2)} L${w},${top + fh + wv(2)} Q${w * 0.65},${top + fh + wv(1)} ${w * 0.35},${top + fh + wv(0) * 0.6} T0,${top + fh} Z`;
  const id = `gf${kind}${Math.round(x)}${Math.round(y)}`;
  return (
    <g transform={`translate(${x},${y})`}>
      {pole && <rect x={-5} y={-h - 10} width={10} height={h + 10} fill="#5A3A2A" stroke={LN} strokeWidth={3} />}
      <defs><clipPath id={id}><path d={body} /></clipPath></defs>
      {kind === 'red' && <path d={body} fill="#C8102E" stroke={LN} strokeWidth={4} strokeLinejoin="round" />}
      {kind === 'mg' && <g><path d={body} fill="#2F7A4A" /><g clipPath={`url(#${id})`}><circle cx={w * 0.5} cy={top + fh * 0.5} r={fh * 0.22} fill="#E8B84A" stroke={LN} strokeWidth={3} /><path d={`M0,${top} L${w},${top} L${w},${top + 12} L0,${top + 12} Z M0,${top + fh - 12} L${w},${top + fh - 12} L${w},${top + fh} L0,${top + fh} Z`} fill="#E8B84A" /></g><path d={body} fill="none" stroke={LN} strokeWidth={4} strokeLinejoin="round" /></g>}
      {kind === 'ec' && <g><path d={body} fill="#F4F0E6" /><g clipPath={`url(#${id})`}>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={0} y={top + (i * 2) * fh / 13 - 6} width={w + 20} height={fh / 13 + 2} fill="#B22234" />)}<rect x={0} y={top - 20} width={w * 0.4} height={fh * 0.5 + 20} fill="#F4F0E6" /><rect x={w * 0.17} y={top - 20} width={w * 0.07} height={fh * 0.5 + 20} fill="#C8102E" /><rect x={0} y={top + fh * 0.2} width={w * 0.4} height={fh * 0.09} fill="#C8102E" /></g><path d={body} fill="none" stroke={LN} strokeWidth={4} strokeLinejoin="round" /></g>}
    </g>
  );
};

// ---------- smoke and fire ----------
/** a rolling gun-smoke cloud that grows from t (0..1+) */
export const Puff: React.FC<{ x: number; y: number; t: number; s?: number; seed?: number; color?: string }> = ({ x, y, t, s = 1, seed = 1, color = '#E8E2DA' }) => {
  if (t <= 0) return null;
  const g = E.out(clamp(t)), o = clamp(1.6 - t) * 0.5;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={(rnd(seed + i) - 0.5) * 240 * g + i * 26 * g} cy={-(rnd(seed * 3 + i)) * 140 * g - t * 40} r={(40 + rnd(seed + i * 2) * 50) * (0.4 + g)} fill={i % 2 ? color : dk(color, 0.1)} opacity={0.7} />)}</g>;
};
/** a muzzle flash ramped (no one-frame white) */
export const Flash: React.FC<{ x: number; y: number; t: number; s?: number; dir?: 1 | -1 }> = ({ x, y, t, s = 1, dir = 1 }) => {
  if (t < 0 || t > 1) return null;
  const k = t < 0.25 ? t / 0.25 : 1 - (t - 0.25) / 0.75;
  return <g transform={`translate(${x},${y}) scale(${s * dir},${s})`} opacity={k * 0.9}><path d="M0,0 L120,-40 L90,0 L140,30 Z" fill="#FFB347" stroke="#E2572B" strokeWidth={4} /><Glow x={60} y={0} r={140} color="#FFC060" o={0.5 * k} /></g>;
};

// ---------- the ships ----------
/** the great Mughal ghanjah. o: mast 0 (up) .. 1 (fallen), burst t (gun bursting on deck, 0..1+), smoke, heads (people at the rail), flagDown 0..1,
 *  small (the Fateh Muhammed, fewer ports, one flag), lights, sailDown (sail lowered) */
export const GanjShip: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; dir?: 1 | -1; dark?: number; lights?: boolean; mast?: number; burst?: number; heads?: number; flagDown?: number; small?: boolean; sailDown?: number; fire?: number }> = ({ x, y, s = 1, f, seed = 1, dir = 1, dark = 0, lights, mast = 0, burst = -1, heads = 9, flagDown = 0, small, sailDown = 0, fire = -1 }) => {
  const bob = Math.sin(f / 19 + seed) * 8, rock = Math.sin(f / 23 + seed) * 2 + (mast > 0.5 ? 1.5 : 0);
  const hull = mix(small ? '#8A5A34' : '#7A4A2A', '#1a0f2e', dark), hull2 = mix('#5A3420', '#1a0f2e', dark), sail = mix('#F6EBD2', '#1a0f2e', dark * 0.6), gold = mix('#E8B84A', '#1a0f2e', dark * 0.6);
  const belly = 30 + Math.sin(f / 12 + seed) * 8;
  const ports = small ? [-150, -50, 50, 150, 250] : [-300, -220, -140, -60, 20, 100, 180, 260, 340];
  const fallA = E.in(clamp(mast)) * 82;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rock}) scale(${s * dir},${s})`}>
      {/* hull: tall carved stern on the left, long bow on the right */}
      <path d="M-500,-300 L-340,-300 L-320,-110 L420,-100 L540,-200 L500,-80 Q300,80 -300,70 L-490,-50 Z" fill={hull} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-490,-50 Q-240,80 300,70 L500,-80" fill="none" stroke={dk(hull, 0.3)} strokeWidth={24} opacity={0.5} />
      <rect x={-490} y={-295} width={150} height={190} fill={hull2} stroke={LN} strokeWidth={5} />
      {[0, 1, 2].map((r) => [0, 1, 2].map((i) => <rect key={r + '-' + i} x={-474 + i * 44} y={-276 + r * 56} width={30} height={38} rx={8} fill={lights ? '#FFD07A' : mix('#2a1420', '#1a0f2e', dark)} stroke={gold} strokeWidth={3} />))}
      <path d="M-495,-300 L-335,-300 M-495,-120 L-335,-120" stroke={gold} strokeWidth={7} />
      <path d="M-500,-300 Q-420,-350 -340,-300" fill={gold} stroke={LN} strokeWidth={4} />
      <path d="M-320,-76 L500,-70" stroke={mix('#F2E6CC', '#1a0f2e', dark)} strokeWidth={14} />
      {ports.map((px) => <rect key={px} x={px} y={-58} width={30} height={22} rx={4} fill="#2a1420" />)}
      {/* heads at the rail */}
      {Array.from({ length: heads }, (_, i) => <g key={'h' + i} transform={`translate(${-280 + i * (700 / Math.max(1, heads))},-112)`}><circle cx={0} cy={-26 + Math.sin(f / 11 + i) * 2} r={17} fill={mix(IND[i % 5], '#1a0f2e', dark)} stroke={LN} strokeWidth={3} /><path d={`M-17,${-34 + Math.sin(f / 11 + i) * 2} Q0,${-60 + Math.sin(f / 11 + i) * 2} 17,${-34 + Math.sin(f / 11 + i) * 2} Z`} fill={mix(i % 3 === 1 ? '#C2506B' : PAGRI[i % 6], '#1a0f2e', dark)} stroke={LN} strokeWidth={2} /></g>)}
      {/* masts and lateen sails (mast 0 is the mainmast: it can fall) */}
      {([[-60, small ? 560 : 760, 1], [280, small ? 420 : 540, 0.78]] as const).map(([mx, hh, k], i) => (
        <g key={i} transform={`translate(${mx},-100) rotate(${i === 0 ? fallA : 0} 0 0)`} opacity={i === 0 && mast >= 1 ? 0 : 1}>
          <rect x={-10} y={-hh} width={20} height={hh} fill={mix('#5A3A2A', '#1a0f2e', dark)} stroke={LN} strokeWidth={3} transform="rotate(5 0 0)" />
          <g transform={`translate(0,${sailDown * hh * 0.6}) scale(1,${1 - sailDown * 0.7})`}>
            <path d={`M${-330 * k},${-130 * k} L${210 * k},${-hh - 40 * k} Q${(90 + belly) * k},${-hh * 0.5} ${44 * k},-20 Z`} fill={sail} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M${-330 * k},${-130 * k} L${210 * k},${-hh - 40 * k}`} stroke={mix('#5A3A2A', '#1a0f2e', dark)} strokeWidth={12} />
            <path d={`M${-40 * k},${-hh * 0.42} Q${20 * k},${-hh * 0.3} ${30 * k},-60`} stroke={dk(sail, 0.12)} strokeWidth={5} fill="none" />
          </g>
          {i === 0 && <g transform={`translate(0,${-hh})`}><GFlag x={0} y={0} h={14} w={130} f={f} kind="mg" pole={false} down={flagDown} /></g>}
        </g>))}
      {/* the fallen mainmast lying over the side, once down */}
      {mast >= 1 && <g transform="translate(-60,-100) rotate(82)"><rect x={-10} y={-(small ? 560 : 760)} width={20} height={small ? 560 : 760} fill="#5A3A2A" stroke={LN} strokeWidth={3} /><path d="M-60,-500 L40,-760 L120,-300 Z" fill={dk(sail, 0.15)} stroke={LN} strokeWidth={4} /></g>}
      {/* stern flag */}
      {!small && <g transform="translate(-430,-300)"><GFlag x={0} y={0} h={170} w={120} f={f} kind="mg" down={flagDown} /></g>}
      {/* a gun bursting on deck */}
      {burst >= 0 && <g transform="translate(120,-130)"><Glow x={0} y={0} r={260} color="#FF9040" o={burst < 0.15 ? burst / 0.15 * 0.6 : clamp(0.6 - (burst - 0.15) * 0.8)} /><Puff x={0} y={0} t={burst} s={1.2} seed={seed + 5} color="#CFC6BC" /></g>}
      {fire >= 0 && [0, 1, 2].map((i) => <Flash key={i} x={-100 + i * 180} y={-50} t={fire - i * 0.1} s={0.7} />)}
      {lights && <Glow x={-420} y={-200} r={200} color="#FFC060" o={0.35} />}
    </g>
  );
};
/** the Fancy: a dark three-master with the plain red flag; fire t (broadside 0..1, flashes along the hull + smoke) */
export const Fancy: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; dark?: number; fire?: number; furl?: boolean; storm?: boolean; crew?: number; tilt?: number }> = ({ x, y, s = 1, f, dir = 1, dark = 0, fire = -1, furl, storm, crew = 3, tilt = 0 }) => (
  <g>
    <Sultanah x={x} y={y} s={s} f={f} dir={dir} dark={dark} hull="#2A2630" flag="om" furl={furl} storm={storm} crew={crew} tilt={tilt} />
    {fire >= 0 && [-280, -160, -40, 80, 200].map((px, i) => <g key={i}><Flash x={x + px * s * dir} y={y - 95 * s} t={(fire - i * 0.06) * 2.2} s={s * 1.2} dir={dir} /><Puff x={x + (px + 120 * dir) * s * dir} y={y - 90 * s} t={(fire - i * 0.06) * 1.4} s={s * 0.9} seed={i + 3} /></g>)}
  </g>
);
/** grappling lines between two hull rails (x0 to x1 at y), drawn in by t */
export const Grapples: React.FC<{ x0: number; x1: number; y: number; t: number }> = ({ x0, x1, y, t }) => (
  <g opacity={clamp(t * 3)}>{[0, 1, 2, 3].map((i) => { const xa = x0 + i * 60, xb = x1 - i * 40; const k = clamp(t * 1.4 - i * 0.1); return <path key={i} d={`M${xa},${y - i * 10} Q${(xa + xb) / 2},${y + 60 - i * 10} ${xa + (xb - xa) * k},${y - 20 - i * 6}`} stroke="#3A2A22" strokeWidth={5} fill="none" />; })}</g>
);

// ---------- places ----------
/** Surat: red-sandstone walls, domes, a minaret, the river quay; lit windows at night */
export const SuratSky: React.FC<{ y: number; s?: number; f: number; dark?: number; lit?: number }> = ({ y, s = 1, f, dark = 0, lit = 0 }) => {
  const st = mix('#C8805A', '#1a0f2e', dark), st2 = mix('#A8603E', '#1a0f2e', dark), wh = mix('#F4ECDC', '#1a0f2e', dark);
  return (
    <g transform={`translate(0,${y}) scale(${s})`}>
      <rect x={-2600} y={-260} width={5200} height={260} fill={st} stroke={LN} strokeWidth={5} />
      {Array.from({ length: 40 }, (_, i) => <rect key={i} x={-2600 + i * 130} y={-290} width={70} height={34} fill={st} stroke={LN} strokeWidth={3} />)}
      {[-1800, -900, 0, 900, 1800].map((x, i) => <g key={i}><rect x={x - 90} y={-430} width={180} height={430} fill={st2} stroke={LN} strokeWidth={5} /><path d={`M${x - 110},-430 Q${x},-560 ${x + 110},-430 Z`} fill={wh} stroke={LN} strokeWidth={4} /></g>)}
      {[-1350, -450, 450, 1350].map((x, i) => <g key={'d' + i}><rect x={x - 220} y={-480} width={440} height={220} fill={wh} stroke={LN} strokeWidth={5} /><path d={`M${x - 170},-480 Q${x - 170},-700 ${x},-730 Q${x + 170},-700 ${x + 170},-480 Z`} fill={wh} stroke={LN} strokeWidth={5} /><path d={`M${x},-730 L${x},-790`} stroke={mix('#C9A24A', '#1a0f2e', dark)} strokeWidth={8} />{[-120, 0, 120].map((dx) => <path key={dx} d={`M${x + dx - 26},-270 L${x + dx - 26},-360 Q${x + dx},-400 ${x + dx + 26},-360 L${x + dx + 26},-270 Z`} fill={lit ? '#FFD07A' : mix('#5A3A2A', '#1a0f2e', dark)} stroke={LN} strokeWidth={3} />)}</g>)}
      <g transform="translate(2200,0)"><rect x={-40} y={-900} width={80} height={900} fill={wh} stroke={LN} strokeWidth={5} /><rect x={-60} y={-700} width={120} height={30} fill={wh} stroke={LN} strokeWidth={4} /><path d="M-40,-900 Q0,-990 40,-900 Z" fill={wh} stroke={LN} strokeWidth={4} /></g>
      {lit > 0 && <Glow x={0} y={-300} r={1600} ry={300} color="#FFC060" o={0.2 * lit} />}
    </g>
  );
};
/** Mocha: white tower houses with dark windows, a minaret, palms */
export const MochaSky: React.FC<{ y: number; s?: number; f: number; dark?: number }> = ({ y, s = 1, f, dark = 0 }) => {
  const wh = mix('#F4F0E6', '#1a0f2e', dark), sh = mix('#D8D0C0', '#1a0f2e', dark);
  return (
    <g transform={`translate(0,${y}) scale(${s})`}>
      {Array.from({ length: 11 }, (_, i) => { const x = -2200 + i * 420, h = 360 + rnd(i * 3.3) * 320; return <g key={i}><rect x={x - 140} y={-h} width={280} height={h} fill={wh} stroke={LN} strokeWidth={5} /><rect x={x + 90} y={-h} width={50} height={h} fill={sh} />{Array.from({ length: Math.floor(h / 110) }, (_, j) => <rect key={j} x={x - 80 + (j % 2) * 90} y={-h + 50 + j * 100} width={50} height={56} fill={mix('#3A5A6A', '#1a0f2e', dark)} stroke={LN} strokeWidth={3} />)}{Array.from({ length: 5 }, (_, j) => <rect key={'c' + j} x={x - 140 + j * 60} y={-h - 22} width={30} height={22} fill={wh} stroke={LN} strokeWidth={3} />)}</g>; })}
      <g transform="translate(300,0)"><rect x={-45} y={-1000} width={90} height={1000} fill={wh} stroke={LN} strokeWidth={5} /><rect x={-65} y={-760} width={130} height={30} fill={wh} stroke={LN} strokeWidth={4} /><path d="M-45,-1000 Q0,-1090 45,-1000 Z" fill={wh} stroke={LN} strokeWidth={4} /></g>
      {[-2400, 2300].map((x, i) => <Palm key={i} x={x} y={0} s={1.3} seed={i + 2} />)}
    </g>
  );
};
/** Corunna: grey stone houses and the old lighthouse tower on its hill */
export const CorunnaSky: React.FC<{ y: number; s?: number; dark?: number; rainy?: boolean }> = ({ y, s = 1, dark = 0 }) => {
  const st = mix('#A8A4A0', '#1a0f2e', dark), rf = mix('#8A4A3A', '#1a0f2e', dark);
  return (
    <g transform={`translate(0,${y}) scale(${s})`}>
      <path d="M-2600,0 Q-1600,-260 -900,-200 Q-200,-160 600,-120 Q1600,-180 2600,-60 L2600,0 Z" fill={mix('#5A7A5A', '#1a0f2e', dark)} stroke={LN} strokeWidth={4} />
      <g transform="translate(-1500,-230)"><rect x={-80} y={-560} width={160} height={560} fill={st} stroke={LN} strokeWidth={5} /><rect x={-100} y={-600} width={200} height={50} fill={st} stroke={LN} strokeWidth={4} />{[0, 1, 2].map((i) => <rect key={i} x={-20} y={-500 + i * 150} width={40} height={60} fill="#2a1420" />)}</g>
      {Array.from({ length: 12 }, (_, i) => { const x = -700 + i * 260, h = 200 + rnd(i * 4.1) * 160; return <g key={i}><rect x={x - 110} y={-h} width={220} height={h} fill={st} stroke={LN} strokeWidth={4} /><path d={`M${x - 125},${-h} L${x},${-h - 90} L${x + 125},${-h} Z`} fill={rf} stroke={LN} strokeWidth={4} /><rect x={x - 30} y={-h + 50} width={50} height={60} fill={dark > 0.3 ? '#FFD07A' : '#3A4A5A'} stroke={LN} strokeWidth={3} /></g>; })}
    </g>
  );
};
/** Nassau 1696: a small stone fort, wooden houses, palms */
export const NassauSky: React.FC<{ y: number; s?: number; f: number; dark?: number }> = ({ y, s = 1, f, dark = 0 }) => (
  <g transform={`translate(0,${y}) scale(${s})`}>
    <path d="M-2600,0 Q-1300,-120 0,-90 Q1300,-140 2600,-40 L2600,0 Z" fill={mix('#E8D6A6', '#1a0f2e', dark)} stroke={LN} strokeWidth={4} />
    <g transform="translate(-900,-80)"><path d="M-320,0 L-280,-240 L280,-240 L320,0 Z" fill={mix('#D8C8A0', '#1a0f2e', dark)} stroke={LN} strokeWidth={5} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-270 + i * 70} y={-270} width={40} height={30} fill={mix('#D8C8A0', '#1a0f2e', dark)} stroke={LN} strokeWidth={3} />)}<GFlag x={0} y={-240} h={220} w={120} f={f} kind="red" /></g>
    {[0, 1, 2, 3].map((i) => { const x = 100 + i * 340; return <g key={i}><rect x={x - 120} y={-260} width={240} height={180} fill={mix(['#E9DDC4', '#C9D8E0', '#F2E6CC', '#D8C49A'][i], '#1a0f2e', dark)} stroke={LN} strokeWidth={4} /><path d={`M${x - 140},-260 L${x},-360 L${x + 140},-260 Z`} fill={mix('#7A5A3A', '#1a0f2e', dark)} stroke={LN} strokeWidth={4} /></g>; })}
    {[-2100, -1600, 1700, 2200].map((x, i) => <Palm key={i} x={x} y={-40} s={1.2} seed={i + 4} />)}
  </g>
);
/** green hills in mist (Ireland / Devon) */
export const Hills: React.FC<{ y: number; color?: string; dark?: number; seed?: number }> = ({ y, color = '#4A7A4A', dark = 0, seed = 1 }) => (
  <g>{[0, 1, 2].map((r) => <path key={r} d={`M-3000,${y} ` + Array.from({ length: 9 }, (_, i) => `Q${-2800 + i * 700},${y - 240 - rnd(seed + i + r * 9) * 260 + r * 90} ${-2450 + i * 700},${y - 60 + r * 40}`).join(' ') + ` L3000,${y + 600} L-3000,${y + 600} Z`} fill={mix(color, '#1a0f2e', dark + r * 0.08)} stroke={LN} strokeWidth={4} opacity={0.65 + r * 0.17} />)}</g>
);
/** a mist band */
export const Mist: React.FC<{ y: number; f: number; o?: number }> = ({ y, f, o = 0.6 }) => (
  <g opacity={o}>{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-2400 + i * 900 + ((f * 2 + i * 300) % 900)} cy={y + Math.sin(i) * 40} rx={900} ry={120} fill="#E8EEF0" opacity={0.5} />)}</g>
);

// ---------- props ----------
export const Coin: React.FC<{ x: number; y: number; s?: number; silver?: boolean; rot?: number }> = ({ x, y, s = 1, silver, rot = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}><ellipse rx={34} ry={28} fill={silver ? '#D8DCE2' : '#F2C24A'} stroke={silver ? '#7A8088' : '#8A6A1A'} strokeWidth={4} /><ellipse rx={20} ry={16} fill="none" stroke={silver ? '#A8B0B8' : '#C99A2A'} strokeWidth={3} /></g>
);
/** a heap of coins; grow 0..1 */
export const CoinHeap: React.FC<{ x: number; y: number; s?: number; grow?: number; seed?: number }> = ({ x, y, s = 1, grow = 1, seed = 1 }) => {
  const n = Math.round(60 * clamp(grow));
  return <g transform={`translate(${x},${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => { const row = Math.floor(Math.sqrt(i)), a = rnd(seed + i) - 0.5; return <Coin key={i} x={a * (420 - row * 40)} y={-row * 30 - rnd(seed * 2 + i) * 12} s={0.9} silver={i % 3 === 0} rot={a * 30} />; })}</g>;
};
export const Jewels: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{['#C8102E', '#2F7A4A', '#2E5E9E', '#C8102E', '#9A4AC8', '#2F7A4A'].map((c, i) => <g key={i} transform={`translate(${-150 + i * 60},${-20 - (i % 2) * 40})`}><path d="M0,-30 L26,-8 L16,26 L-16,26 L-26,-8 Z" fill={c} stroke={LN} strokeWidth={4} /><path d="M-10,-10 L4,-18" stroke="#FFF8EA" strokeWidth={5} opacity={0.4 + Math.sin(f / 7 + i) * 0.4} /></g>)}<path d="M-200,40 Q0,120 200,40" stroke="#E8B84A" strokeWidth={10} fill="none" />{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={-200 + i * 40} cy={40 + Math.sin(i / 10 * Math.PI) * 76} r={12} fill="#F4F0E6" stroke={LN} strokeWidth={3} />)}</g>
);
/** a WANTED poster; up 0..1 changes £500 to £1,000 */
export const Poster: React.FC<{ x: number; y: number; s?: number; up?: number; rot?: number }> = ({ x, y, s = 1, up = 0, rot = -3 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    <rect x={-300} y={-820} width={600} height={820} fill="#EFE2C0" stroke={LN} strokeWidth={6} />
    <text x={0} y={-700} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={96} fill="#2a1420">WANTED</text>
    <rect x={-170} y={-650} width={340} height={300} fill="#D8C8A0" stroke={LN} strokeWidth={4} />
    <g transform="translate(0,-380) scale(0.62)"><Puppet look={GKC.every} pose={{ browIn: 6, smile: 0, lhx: -70, lhy: -210, rhx: 70, rhy: -210 }} x={0} y={0} s={1} frame={0} legs={false} shadow={false} /></g>
    <text x={0} y={-280} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={50} fill="#2a1420">HENRY EVERY</text>
    <text x={0} y={-200} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={40} fill="#2a1420">PIRATE · ENEMY OF ALL MANKIND</text>
    <text x={0} y={-90} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={90} fill="#2a1420" opacity={1 - clamp(up * 2)}>£500</text>
    {up > 0 && <g><path d={`M-130,-115 L${-130 + 260 * clamp(up * 2)},-115`} stroke="#C8102E" strokeWidth={12} /><text x={0} y={-30} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={110} fill="#C8102E" opacity={clamp(up * 2 - 0.6)}>£1,000</text></g>}
  </g>
);
/** a letter nailed to a post (Johanna) */
export const PostLetter: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-40} y={-900} width={80} height={900} fill="#7A5A3A" stroke={LN} strokeWidth={5} />
    <g transform={`rotate(${-2 + Math.sin(f / 20) * 1.5} 0 -700)`}><rect x={-200} y={-820} width={400} height={300} fill="#F2E6C8" stroke={LN} strokeWidth={5} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-170} y={-780 + i * 30} width={340 * (0.6 + rnd(i) * 0.4)} height={10} fill="#5A5048" opacity={0.6} />)}<text x={150} y={-545} textAnchor="end" fontFamily="Fraunces" fontStyle="italic" fontSize={30} fill="#2a1420">H. E.</text><circle cx={0} cy={-810} r={14} fill="#5A5A64" stroke={LN} strokeWidth={3} /></g>
  </g>
);
/** a sealed permit / order with a big seal; seal 0..1 stamps it */
export const Farman: React.FC<{ x: number; y: number; s?: number; seal?: number; red?: boolean }> = ({ x, y, s = 1, seal = 1, red }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-340,-620 L340,-620 L320,0 L-320,0 Z" fill="#F2E6C8" stroke={LN} strokeWidth={6} />
    <rect x={-360} y={-660} width={720} height={60} rx={28} fill="#C9A24A" stroke={LN} strokeWidth={5} /><rect x={-340} y={-30} width={680} height={60} rx={28} fill="#C9A24A" stroke={LN} strokeWidth={5} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${260 - (i % 3) * 30},${-560 + i * 44} Q0,${-570 + i * 44} ${-260 + (i % 2) * 40},${-560 + i * 44}`} stroke="#5A5048" strokeWidth={6} fill="none" opacity={0.6} />)}
    {seal > 0 && <g transform={`translate(160,-120) scale(${E.back(clamp(seal))})`}><circle r={80} fill={red ? '#A8202E' : '#C9A24A'} stroke={LN} strokeWidth={5} /><circle r={56} fill="none" stroke={red ? '#E8B0A0' : '#8A6A1A'} strokeWidth={4} /></g>}
  </g>
);
/** a dropped turban cap and scarf on deck boards (what the living left; no bodies) */
export const Left: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-220,0 Q-120,-40 0,-10 Q120,20 240,-20 L250,20 Q120,60 0,40 Q-120,20 -230,40 Z" fill="#C2506B" stroke={LN} strokeWidth={4} /><g transform="translate(-60,-20)"><ellipse rx={80} ry={36} fill="#F4F0E6" stroke={LN} strokeWidth={4} /><path d="M-80,0 Q0,-60 80,0" fill="#E8D8B8" stroke={LN} strokeWidth={3} /></g></g>
);
/** a snapping thread (the Company's place in India) */
export const Thread: React.FC<{ y: number; t: number }> = ({ y, t }) => {
  const g = clamp(t) * 120;
  return <g><path d={`M-900,${y} Q-450,${y + 20} ${-g},${y + 30}`} stroke="#F4F0E6" strokeWidth={6} fill="none" /><path d={`M${g},${y + 30} Q450,${y + 20} 900,${y}`} stroke="#F4F0E6" strokeWidth={6} fill="none" /><rect x={-1000} y={y - 40} width={100} height={80} fill="#7A4B2A" stroke={LN} strokeWidth={4} /><rect x={900} y={y - 40} width={100} height={80} fill="#7A4B2A" stroke={LN} strokeWidth={4} /></g>;
};
/** a cloth bale */
export const Bale: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#E9DDC4' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-120} y={-150} width={240} height={150} rx={20} fill={c} stroke={LN} strokeWidth={5} /><path d="M-120,-100 L120,-100 M-120,-50 L120,-50 M-40,-150 L-40,0 M40,-150 L40,0" stroke={dk(c, 0.3)} strokeWidth={6} /></g>
);
/** a spyglass ring: the world seen through a telescope (dark outside the circle) */
export const Scope: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g opacity={o}><circle cx={0} cy={-170} r={540 + 2500} fill="none" stroke="#0E0A14" strokeWidth={5000} /><circle cx={0} cy={-170} r={540} fill="none" stroke="#2A2230" strokeWidth={30} /></g>
);

// ---------- the world map: extra places and routes ----------
type LL = [number, number];
Object.assign(SPINS, {
  plymouth: [[-4.1, 50.4], 'PLYMOUTH'], corunna: [[-8.4, 43.4], 'CORUNNA'], capeverde: [[-23.5, 15], 'CAPE VERDE'], madagascar: [[47, -19], 'MADAGASCAR'],
  comoros: [[44.4, -12.2], 'JOHANNA'], mandeb: [[43.4, 12.6], 'BAB EL-MANDEB'], mocha: [[43.25, 13.3], 'MOCHA'], jeddah: [[39.2, 21.5], 'JEDDAH'],
  surat: [[72.8, 21.2], 'SURAT'], bombay: [[72.8, 19], 'BOMBAY'], reunion: [[55.5, -21.1], 'REUNION'], nassau: [[-77.3, 25.05], 'NASSAU'],
  ireland: [[-8, 53.3], 'IRELAND'], london: [[-0.1, 51.5], 'LONDON'], delhi: [[77.2, 28.6], 'DELHI'], agra: [[78, 27.2], 'AGRA'], ahmedabad: [[72.6, 23], 'AHMEDABAD'],
});
Object.assign(ROUTES, {
  hajj: [[72.8, 21.2], [66, 17], [56, 14], [48, 12.4], [43.4, 12.6], [43.25, 13.3], [41, 17], [39.2, 21.5]],
  home: [[43.25, 13.3], [43.6, 12.4], [50, 13], [60, 16], [68, 19.5], [72.8, 21.2]],
  every: [[-8.4, 43.4], [-14, 30], [-23.5, 15], [-15, 0], [0, -25], [18.5, -36], [35, -33], [45, -26], [47, -19], [44.4, -12.2], [50, -2], [52, 10], [43.6, 12.4]],
  chase: [[43.6, 12.4], [52, 13.5], [62, 17], [69, 19.6]],
  west: [[69, 19.6], [62, 0], [55.5, -21.1], [35, -36], [18, -36], [0, -20], [-30, 0], [-55, 18], [-77.3, 25.05]],
  irish: [[-77.3, 25.05], [-60, 35], [-30, 48], [-8, 53.3]],
  spain: [[-4.1, 50.4], [-7, 47], [-8.4, 43.4]],
});
const IRELAND: LL[] = [[-10, 51.6], [-6, 52], [-5.6, 54.5], [-7.5, 55.3], [-10, 54.2]];
const EMPIRE: LL[] = [[67, 24.5], [70, 30], [71.5, 34.5], [75, 35.5], [79, 31], [84, 28], [88, 26.5], [92, 25.5], [89, 22], [86, 20], [81, 17], [78, 12.5], [75, 13.5], [73.2, 17], [72.6, 21], [69, 22.5]];
const poly = (pts: LL[]) => 'M' + pts.map((p) => ll(p).map((v) => v.toFixed(0)).join(',')).join(' L') + ' Z';
/** overlay drawn over the WorldMap: Ireland, the Mughal empire glow, pins with chosen label sides, factories going dark */
export const MapExtra: React.FC<{ f: number; ps?: number; empire?: number; pins?: Record<string, number>; dim?: Record<string, number>; left?: string[]; below?: string[] }> = ({ f, ps = 1, empire = 0, pins = {}, dim = {}, left = [], below = [] }) => (
  <g>
    <path d={poly(IRELAND)} fill="#C9A870" transform="translate(8,10)" /><path d={poly(IRELAND)} fill="#E9D2A4" stroke="#7A5A3A" strokeWidth={5} strokeLinejoin="round" />
    {empire > 0 && <path d={poly(EMPIRE)} fill="#2F7A4A" opacity={0.45 * empire} stroke="#1E5A34" strokeWidth={6} strokeDasharray="16 10" />}
    {Object.entries(pins).map(([k, v]) => { const p = (SPINS as any)[k]; if (!p || v <= 0) return null; const [px, py] = ll(p[0]); const lf = left.includes(k), bl = below.includes(k); const off = clamp(dim[k] ?? 0);
      return <g key={k} transform={`translate(${px},${py}) scale(${v * ps})`}><circle r={38} fill={mix('#FFF4DC', '#3A3A44', off)} stroke={LN} strokeWidth={7} /><circle r={18} fill={mix('#C8102E', '#2A2A34', off)} /><text x={lf ? -46 : 46} y={bl ? 96 : -34} textAnchor={lf ? 'end' : 'start'} fontFamily="Alfa Slab One" fontSize={78} fill={mix('#1A1220', '#5A5A64', off)} stroke="#FFF4DC" strokeWidth={14} paintOrder="stroke">{p[1]}</text></g>; })}
  </g>
);
export { LN, ll, SPINS, ROUTES };
