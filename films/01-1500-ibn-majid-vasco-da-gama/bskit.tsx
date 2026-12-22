// Er-Rahmani 1775 (Basra): this film's own sets. Same manner as the Gulf kit: dark outline, flat fill, one darker side, one light edge.
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Glow } from '../engine/stage';
import { Palm } from '../engine/nature';
import { LN } from './gulfkit';

/** flags: om (red), ot (red, white crescent and star), pe (Zand: white field, gold sun, green edge), en (Company stripes) */
export type FK = 'om' | 'ot' | 'pe' | 'en';
export const Flag2: React.FC<{ x: number; y: number; h?: number; f: number; kind: FK; up?: number; s?: number }> = ({ x, y, h = 240, f, kind, up = 1, s = 1 }) => {
  const w = 150, fh = 96, top = -h + (1 - up) * (h - fh - 10);
  const wave = (i: number) => Math.sin(f / 5 + i * 0.9) * 10;
  const d = `M0,${top} ` + [0, 1, 2, 3].map((i) => `Q${(i + 0.5) * w / 4},${top + wave(i) * 1.4} ${(i + 1) * w / 4},${top + wave(i + 1)}`).join(' ') + ` L${w},${top + fh + wave(4)} ` + [3, 2, 1, 0].map((i) => `Q${(i + 0.5) * w / 4},${top + fh + wave(i) * 1.4} ${i * w / 4},${top + fh + wave(i)}`).join(' ') + ' Z';
  const fill = kind === 'om' ? '#C8102E' : kind === 'ot' ? '#C81E2E' : kind === 'pe' ? '#F4F0E6' : '#F4F0E6';
  const cy = top + fh / 2 + wave(2);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-6} y={-h - 10} width={12} height={h + 10} fill="#5A3A2A" stroke={LN} strokeWidth={3} />
      <circle cx={0} cy={-h - 14} r={10} fill="#E8B84A" stroke={LN} strokeWidth={3} />
      <path d={d} fill={fill} stroke={LN} strokeWidth={3} />
      {kind === 'ot' && <g><circle cx={w * 0.42} cy={cy} r={26} fill="#F4F0E6" /><circle cx={w * 0.47} cy={cy} r={21} fill="#C81E2E" /><circle cx={w * 0.66} cy={cy} r={8} fill="#F4F0E6" /></g>}
      {kind === 'pe' && <g><path d={`M0,${top + 8} L${w},${top + 8 + wave(4) - wave(0)}`} stroke="#2E7D4F" strokeWidth={12} /><path d={`M0,${top + fh - 8} L${w},${top + fh - 8 + wave(4) - wave(0)}`} stroke="#2E7D4F" strokeWidth={12} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${w / 2},${cy} l${Math.cos(i * 0.63) * 30},${Math.sin(i * 0.63) * 30}`} stroke="#E8A82A" strokeWidth={5} />)}<circle cx={w / 2} cy={cy} r={16} fill="#F2C24A" stroke={LN} strokeWidth={2} /></g>}
      {kind === 'en' && <g>{[1, 3, 5].map((i) => <path key={i} d={`M0,${top + (fh / 7) * i + wave(2) * 0.5} L${w},${top + (fh / 7) * i + wave(3) * 0.6}`} stroke="#C8102E" strokeWidth={fh / 7} />)}<rect x={0} y={top} width={w * 0.36} height={fh * 0.5} fill="#F4F0E6" stroke={LN} strokeWidth={2} /><path d={`M${w * 0.18},${top} v${fh * 0.5} M0,${top + fh * 0.25} h${w * 0.36}`} stroke="#C8102E" strokeWidth={8} /></g>}
    </g>
  );
};

/** the big Omani ship (a ghanja: high carved stern, two lateen sails, red flags). charge 0..1 leans her into a run. */
export const Ghanja: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; dir?: 1 | -1; dark?: number; lights?: boolean; charge?: number }> = ({ x, y, s = 1, f, seed = 1, dir = 1, dark = 0, lights, charge = 0 }) => {
  const bob = Math.sin(f / 17 + seed) * 8 * (1 - charge * 0.5), rock = Math.sin(f / 21 + seed) * 2.5 - charge * 2;
  const hull = mix('#8A5A34', '#1a0f2e', dark), sail = mix('#F6EBD2', '#1a0f2e', dark * 0.6), belly = 30 + Math.sin(f / 12 + seed) * 8 + charge * 30;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${rock}) scale(${s * dir},${s})`}>
      {/* hull: long low bow on the right, tall square stern on the left */}
      <path d="M-420,-230 L-300,-230 L-280,-90 L380,-80 L470,-170 L440,-70 Q260,70 -260,60 L-410,-40 Z" fill={hull} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-410,-40 Q-200,70 260,60 L440,-70" fill="none" stroke={mix(hull, '#000', 0.25)} strokeWidth={22} opacity={0.5} />
      <rect x={-410} y={-225} width={120} height={140} fill={mix('#6B3A24', '#1a0f2e', dark)} stroke={LN} strokeWidth={5} />
      {[0, 1, 2].map((i) => <rect key={i} x={-396 + i * 36} y={-200} width={24} height={34} rx={6} fill={lights ? '#FFD07A' : '#2a1420'} />)}
      <path d="M-405,-110 L-295,-110 M-405,-140 L-295,-140" stroke="#E8B84A" strokeWidth={5} />
      <path d="M-280,-60 L420,-56" stroke="#F2E6CC" strokeWidth={12} />
      {[-200, -100, 0, 100, 200, 300].map((px) => <rect key={px} x={px} y={-44} width={26} height={20} rx={4} fill="#2a1420" />)}
      {/* masts and lateen sails */}
      {[[-60, 640, 1], [240, 470, 0.78]].map(([mx, hh, k], i) => (
        <g key={i} transform={`translate(${mx},-80)`}>
          <rect x={-8} y={-hh} width={16} height={hh} fill="#5A3A2A" stroke={LN} strokeWidth={3} transform="rotate(6 0 0)" />
          <path d={`M${-300 * k},${-120 * k} L${190 * k},${-hh - 40 * k} Q${(80 + belly) * k},${-hh * 0.5} ${40 * k},-20 Z`} fill={sail} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M${-300 * k},${-120 * k} L${190 * k},${-hh - 40 * k}`} stroke="#5A3A2A" strokeWidth={11} />
          <path d={`M${-40 * k},${-hh * 0.42} Q${20 * k},${-hh * 0.3} ${30 * k},${-60}`} stroke={mix(sail, '#000', 0.12)} strokeWidth={5} fill="none" />
        </g>))}
      <g transform="translate(-350,-230)"><rect x={-5} y={-150} width={10} height={150} fill="#5A3A2A" /><path d={`M0,-150 L90,${-138 + Math.sin(f / 5) * 8} L0,-92 Z`} fill="#C8102E" stroke={LN} strokeWidth={3} /></g>
      <g transform="translate(-60,-730)"><path d={`M0,0 L80,${Math.sin(f / 6) * 8} L0,28 Z`} fill="#C8102E" stroke={LN} strokeWidth={3} /></g>
      {lights && <Glow x={-350} y={-180} r={160} color="#FFC060" o={0.35} />}
    </g>
  );
};

/** a Ka'b gallivat: long low boat, oars, small lateen sail */
export const Gallivat: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number; dir?: 1 | -1; dark?: number }> = ({ x, y, s = 1, f, seed = 1, dir = 1, dark = 0 }) => {
  const bob = Math.sin(f / 13 + seed) * 7, row = Math.sin(f / 6 + seed);
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s * dir},${s})`}>
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-180 + i * 70},-30 l${-30 + row * 30},90`} stroke="#4A3022" strokeWidth={8} strokeLinecap="round" />)}
      <path d="M-260,-50 L250,-50 L300,-110 L280,-40 Q120,30 -200,20 Z" fill={mix('#6E4A30', '#1a0f2e', dark)} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-240,-38 L260,-38" stroke={mix('#D8C49A', '#1a0f2e', dark)} strokeWidth={7} />
      {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${-170 + i * 80},${-56 + Math.sin(f / 7 + i) * 3})`}><circle cx={0} cy={-24} r={17} fill={mix('#9A6A48', '#1a0f2e', dark)} stroke={LN} strokeWidth={3} /><path d="M-18,-30 Q0,-56 18,-30 Z" fill={mix('#3A2A3A', '#1a0f2e', dark)} /></g>)}
      <rect x={-5} y={-300} width={10} height={260} fill="#5A3A2A" transform="rotate(8 0 -40)" />
      <path d={`M-140,-90 L80,-330 Q${40 + 18 + row * 5},-200 20,-70 Z`} fill={mix('#E8DCC0', '#1a0f2e', dark * 0.7)} stroke={LN} strokeWidth={4} />
    </g>
  );
};

/** the iron chain across the river on floats; brk 0..1 parts it at gap (x); ends sag into the water */
export const Chain: React.FC<{ x0?: number; x1?: number; y: number; f: number; brk?: number; gap?: number; s?: number; light?: boolean }> = ({ x0 = -1600, x1 = 1600, y, f, brk = 0, gap = 0, s = 1, light }) => {
  const links: React.ReactNode[] = [];
  const n = Math.round((x1 - x0) / (30 * s));
  for (let i = 0; i <= n; i++) {
    const x = x0 + (i * (x1 - x0)) / n;
    const side = x < gap ? -1 : 1;
    const dist = Math.abs(x - gap);
    const sag = Math.sin(((x - x0) / (x1 - x0)) * Math.PI) * 30 + Math.sin(f / 12 + i * 0.4) * 3;
    const fall = brk > 0 ? brk * Math.max(0, 260 - dist * 0.25) : 0;
    const pull = brk > 0 ? side * brk * Math.max(0, 120 - dist * 0.08) : 0;
    links.push(<ellipse key={i} cx={x + pull} cy={y + sag + fall} rx={20 * s} ry={11 * s} fill="none" stroke={light ? (i % 2 ? '#9A9AAE' : '#C2C2D2') : (i % 2 ? '#3A3A44' : '#5A5A66')} strokeWidth={8 * s} transform={`rotate(${i % 2 ? 0 : 90} ${x + pull} ${y + sag + fall})`} />);
  }
  const floats = Array.from({ length: Math.floor((x1 - x0) / 420) }, (_, i) => x0 + 210 + i * 420).filter((x) => brk < 0.3 || Math.abs(x - gap) > 300);
  return (
    <g>
      {floats.map((x, i) => <g key={'fl' + i} transform={`translate(${x},${y + 30 + Math.sin(f / 14 + i) * 6})`}><ellipse cx={0} cy={0} rx={70 * s} ry={30 * s} fill="#6B4A30" stroke={LN} strokeWidth={4} /><path d={`M${-60 * s},-6 h${120 * s}`} stroke="#8A6A48" strokeWidth={5} /></g>)}
      {links}
    </g>
  );
};

/** sparks where iron meets wood: t = frames since impact */
export const Sparks: React.FC<{ x: number; y: number; t: number; n?: number; s?: number }> = ({ x, y, t, n = 26, s = 1 }) => {
  if (t < 0 || t > 40) return null;
  const k = t / 40;
  return (
    <g>
      <Glow x={x} y={y} r={420 * s * (1 - k * 0.5)} color="#FFB040" o={0.6 * (1 - k)} />
      {Array.from({ length: n }, (_, i) => { const a = rnd(i * 3.3) * Math.PI * 2, v = 200 + rnd(i * 7.1) * 500; return <circle key={i} cx={x + Math.cos(a) * v * k * s} cy={y + Math.sin(a) * v * k * s + k * k * 300} r={(6 + rnd(i) * 6) * (1 - k)} fill={i % 3 ? '#FFD27A' : '#FFF4C8'} />; })}
    </g>
  );
};

/** an earth battery on the bank with a gun; fire 0..1 flash and smoke */
export const Battery: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; fire?: number; f: number; dark?: number }> = ({ x, y, s = 1, dir = 1, fire = 0, f, dark = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
    <path d="M-260,0 L-200,-140 L200,-140 L280,0 Z" fill={mix('#A88A5A', '#1a0f2e', dark)} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
    <path d="M200,-140 L280,0 L200,0 Z" fill={mix('#8A6E44', '#1a0f2e', dark)} />
    {[-140, -40, 60].map((bx, i) => <rect key={i} x={bx} y={-180} width={70} height={46} rx={8} fill={mix('#C2A070', '#1a0f2e', dark)} stroke={LN} strokeWidth={4} />)}
    <g transform="translate(120,-150) rotate(-8)"><rect x={0} y={-22} width={220} height={44} rx={16} fill="#3A3A44" stroke={LN} strokeWidth={5} /><rect x={200} y={-26} width={28} height={52} rx={6} fill="#2A2A32" /></g>
    {fire > 0 && fire < 1 && <g><Glow x={380} y={-170} r={260 * (1 - fire)} color="#FFB040" o={0.8 * (1 - fire)} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={380 + fire * (180 + i * 60)} cy={-180 - fire * (40 + i * 30)} r={(60 + i * 30) * (0.4 + fire)} fill="#E8E2D8" opacity={0.7 * (1 - fire)} />)}</g>}
  </g>
);

/** a drifting log for the river */
export const Log: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-220} y={-24} width={440} height={48} rx={24} fill="#6B4A30" stroke={LN} strokeWidth={5} />
    <ellipse cx={220} cy={0} rx={18} ry={24} fill="#B88A5A" stroke={LN} strokeWidth={4} />
    <path d="M-120,-30 l-40,-60 M40,-26 l30,-50" stroke="#5A3A22" strokeWidth={8} strokeLinecap="round" />
  </g>
);

/** Basra's mud-brick wall with towers, a gate (open 0..1), a minaret and palms behind; flag on the gate tower */
export const BasraWall: React.FC<{ x?: number; y: number; w?: number; f: number; flag?: FK; flagUp?: number; flag2?: FK; up2?: number; gate?: number; dark?: number; palms?: boolean; hit?: number }> = ({ x = 0, y, w = 3600, f, flag = 'ot', flagUp = 1, flag2, up2 = 0, gate = 0, dark = 0, palms = true }) => {
  const c = mix('#D6B07A', '#2a1a3a', dark), side = mix('#B88E5A', '#2a1a3a', dark), top = -380;
  const towers = Array.from({ length: Math.floor(w / 700) + 1 }, (_, i) => x - w / 2 + i * 700);
  return (
    <g>
      {palms && Array.from({ length: 12 }, (_, i) => <Palm key={'p' + i} x={x - w / 2 + 150 + i * (w / 12)} y={y - 200} s={0.75 + rnd(i * 4.4) * 0.3} seed={i + 3} dark={dark > 0.4 ? mix('#3A4A3A', '#1a1430', dark) : undefined} />)}
      {/* the minaret and a dome behind the wall */}
      <g transform={`translate(${x + 520},${y + top})`}><rect x={-34} y={-420} width={68} height={420} fill={mix('#E8D2A8', '#2a1a3a', dark)} stroke={LN} strokeWidth={5} /><rect x={-50} y={-330} width={100} height={22} fill={side} stroke={LN} strokeWidth={4} /><path d="M-34,-420 Q0,-500 34,-420 Z" fill={mix('#3E8A7A', '#2a1a3a', dark)} stroke={LN} strokeWidth={4} /></g>
      <g transform={`translate(${x - 620},${y + top})`}><path d="M-180,0 Q-180,-220 0,-240 Q180,-220 180,0 Z" fill={mix('#3E8A7A', '#2a1a3a', dark)} stroke={LN} strokeWidth={5} /></g>
      <rect x={x - w / 2} y={y + top} width={w} height={-top} fill={c} stroke={LN} strokeWidth={6} />
      {Array.from({ length: Math.floor(w / 90) }, (_, i) => <path key={'m' + i} d={`M${x - w / 2 + i * 90 + 15},${y + top} l0,-50 l60,0 l0,50`} fill={c} stroke={LN} strokeWidth={5} />)}
      {Array.from({ length: 6 }, (_, j) => <path key={'r' + j} d={`M${x - w / 2},${y + top + 60 + j * 55} H${x + w / 2}`} stroke={side} strokeWidth={4} opacity={0.6} />)}
      {towers.map((tx, i) => <g key={'t' + i}><rect x={tx - 110} y={y + top - 120} width={220} height={-top + 120} fill={c} stroke={LN} strokeWidth={6} /><rect x={tx + 50} y={y + top - 120} width={60} height={-top + 120} fill={side} />{[0, 1, 2].map((m) => <rect key={m} x={tx - 110 + m * 80} y={y + top - 170} width={60} height={50} fill={c} stroke={LN} strokeWidth={5} />)}<rect x={tx - 20} y={y + top - 40} width={40} height={70} rx={20} fill="#2a1420" /></g>)}
      {/* gate in the middle */}
      <g transform={`translate(${x},${y})`}>
        <rect x={-200} y={top - 180} width={400} height={-top + 180} fill={c} stroke={LN} strokeWidth={6} />
        <path d={`M-120,0 L-120,-210 Q0,-320 120,-210 L120,0 Z`} fill="#2a1420" />
        <g transform={`translate(-120,0) scale(${1 - gate * 0.85},1)`}><path d="M0,0 L0,-210 Q60,-268 120,-274 L120,0 Z" fill="#7A4A2A" stroke={LN} strokeWidth={4} /></g>
        <g transform={`translate(120,0) scale(${1 - gate * 0.85},1)`}><path d="M0,0 L0,-210 Q-60,-268 -120,-274 L-120,0 Z" fill="#6A3E22" stroke={LN} strokeWidth={4} /></g>
        {[0, 1, 2, 3].map((m) => <rect key={m} x={-200 + m * 110} y={top - 230} width={70} height={50} fill={c} stroke={LN} strokeWidth={5} />)}
        <Flag2 x={-60} y={top - 230} h={300} f={f} kind={flag} up={flagUp} />
        {flag2 && <Flag2 x={60} y={top - 230} h={300} f={f + 7} kind={flag2} up={up2} />}
      </g>
    </g>
  );
};

/** a Gulf map: Persian coast north, Arabia south, the Shatt at top left, Hormuz and Muscat at bottom right.
 *  pins {key: 0..1}, routes {fleet|army|rivers|sea: 0..1}, persia 0..1 (colour spreads over the head of the Gulf) */
export const GPINS: Record<string, [number, number, string]> = {
  basra: [-1280, -620, 'BASRA'], baghdad: [-1720, -1180, 'BAGHDAD'], shiraz: [-80, -760, 'SHIRAZ'], bushehr: [-560, -470, 'BUSHEHR'],
  muscat: [1520, 560, 'MUSCAT'], sohar: [1180, 360, 'SOHAR'], kuwait: [-1180, -330, 'KUWAIT'], hormuz: [880, 0, 'HORMUZ'], istanbul: [-2050, -1480, 'TO ISTANBUL'],
};
export const GMAPF: Record<string, [number, number]> = { all: [-150, -250], north: [-1050, -650], south: [900, 200], persia: [-650, -650], route: [200, -100] };
export const GulfMap: React.FC<{ f: number; ts?: number; pins?: Record<string, number>; routes?: Record<string, number>; persia?: number; stop?: number }> = ({ f, ts = 1, pins = {}, routes = {}, persia = 0, stop = 0 }) => {
  const sea = '#7FB7C9', land = '#E9D4A6', land2 = '#DDBF88';
  const coastN = 'M-2600,-1700 L2600,-1700 L2600,-80 L1900,-60 L1500,-120 L1080,-40 L860,-90 L620,-260 L300,-330 L-80,-390 L-420,-430 L-700,-500 L-980,-560 L-1200,-600 L-1330,-640 L-1600,-600 L-2600,-600 Z';
  const coastS = 'M-2600,1700 L-2600,-560 L-1600,-560 L-1360,-600 L-1260,-560 L-1200,-380 L-1120,-300 L-1000,-180 L-860,-80 L-760,80 L-560,170 L-420,140 L-380,40 L-300,60 L-260,240 L-120,280 L120,200 L380,140 L600,100 L760,-20 L860,-60 L900,40 L980,180 L1120,300 L1300,420 L1500,520 L1700,700 L2000,900 L2600,1000 L2600,1700 Z';
  const pts = (k: string) => GPINS[k];
  const route = (path: string, p: number, col: string) => p > 0 && <path d={path} fill="none" stroke={col} strokeWidth={14 * ts} strokeLinecap="round" pathLength={1000} strokeDasharray={`${clamp(p) * 1000} 1000`} opacity={0.95} />;
  return (
    <g>
      <rect x={-3000} y={-2000} width={6000} height={4000} fill={sea} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-3000,${-1500 + i * 330} C-1000,${-1470 + i * 330 + Math.sin(f / 40 + i) * 12} 1000,${-1530 + i * 330} 3000,${-1500 + i * 330}`} stroke="#8EC4D4" strokeWidth={6} fill="none" opacity={0.5} />)}
      <path d={coastN} fill={land2} stroke={LN} strokeWidth={7} strokeLinejoin="round" />
      <path d={coastS} fill={land} stroke={LN} strokeWidth={7} strokeLinejoin="round" />
      {/* the Zagros hint and Hajar */}
      {Array.from({ length: 9 }, (_, i) => <path key={'z' + i} d={`M${-1100 + i * 260},${-900 + (i % 2) * 60} l90,-110 l90,110`} fill="#C9A26A" stroke={LN} strokeWidth={4} />)}
      {Array.from({ length: 5 }, (_, i) => <path key={'h' + i} d={`M${1000 + i * 170},${520 + i * 60} l70,-90 l70,90`} fill="#B88A5A" stroke={LN} strokeWidth={4} />)}
      {/* rivers: Tigris and Euphrates into the Shatt */}
      <path d="M-1900,-1250 C-1700,-1000 -1500,-820 -1330,-660" stroke={sea} strokeWidth={22} fill="none" />
      <path d="M-2400,-900 C-2000,-820 -1600,-720 -1330,-660" stroke={sea} strokeWidth={22} fill="none" />
      <path d="M-1330,-660 L-1270,-600" stroke={sea} strokeWidth={34} fill="none" />
      {routes.rivers !== undefined && <path d="M-1900,-1250 C-1700,-1000 -1500,-820 -1330,-660 M-2400,-900 C-2000,-820 -1600,-720 -1330,-660 L-1270,-600" stroke="#2E6FA8" strokeWidth={14} fill="none" pathLength={1000} strokeDasharray={`${clamp(routes.rivers) * 1000} 1000`} />}
      {persia > 0 && <path d="M-1500,-700 L-1500,-480 L-1150,-420 L-1000,-560 L-1100,-700 Z" fill="#2E7D4F" opacity={0.45 * persia} />}
      {persia > 0 && <path d="M-2600,-1700 L2600,-1700 L2600,-80 L1900,-60 L1500,-120 L1080,-40 L860,-90 L620,-260 L300,-330 L-80,-390 L-420,-430 L-700,-500 L-980,-560 L-1200,-600 L-1330,-640 L-1600,-600 L-1600,-1700 Z" fill="#2E7D4F" opacity={0.25 * persia} />}
      {persia > 0 && stop > 0 && <path d="M-1460,-520 l120,0 M-1400,-580 l0,120" stroke="#C8102E" strokeWidth={22 * stop} transform="rotate(45 -1400 -520)" />}
      {route('M1520,560 C1300,300 1000,80 880,0 C700,-160 300,-260 -560,-470 C-900,-540 -1150,-580 -1270,-600', routes.fleet ?? 0, '#C8102E')}
      {route('M-80,-760 C-500,-760 -900,-700 -1280,-620', routes.army ?? 0, '#2E7D4F')}
      {route('M-2050,-1480 C-1700,-900 -1500,-700 -1290,-630', routes.ot ?? 0, '#8E2638')}
      {route('M-1280,-620 C-600,-420 400,-200 1500,540', routes.trade ?? 0, '#E8B84A')}
      {Object.entries(pins).map(([k, v]) => { const p = pts(k); if (!p || v <= 0) return null; return (
        <g key={k} transform={`translate(${p[0]},${p[1]}) scale(${v * ts})`}>
          <circle cx={0} cy={0} r={30} fill={k === 'muscat' || k === 'sohar' ? '#C8102E' : k === 'shiraz' || k === 'bushehr' ? '#2E7D4F' : '#8E2638'} stroke="#FFF4DC" strokeWidth={8} />
          <text x={0} y={-56} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={64} fill="#2a1420" stroke="#FFF4DC" strokeWidth={10} paintOrder="stroke">{p[2]}</text>
        </g>); })}
    </g>
  );
};

/** Ibn Ruzayq's book: open pages with a drawn ship and a broken chain; hi 0..1 lights the drawing */
export const Book: React.FC<{ x: number; y: number; s?: number; f: number; hi?: number }> = ({ x, y, s = 1, f, hi = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-620,40 L-600,-460 Q-300,-500 0,-440 Q300,-500 600,-460 L620,40 Q300,0 0,60 Q-300,0 -620,40 Z" fill="#6A2E24" stroke={LN} strokeWidth={6} />
    <path d="M-580,0 L-570,-430 Q-290,-470 -10,-410 L-10,30 Q-290,-20 -580,0 Z" fill="#F2E6C8" stroke={LN} strokeWidth={5} />
    <path d="M580,0 L570,-430 Q290,-470 10,-410 L10,30 Q290,-20 580,0 Z" fill="#EFE0BE" stroke={LN} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-520,${-370 + i * 40} Q-300,${-380 + i * 40} -60,${-360 + i * 40}`} stroke="#6A5A4A" strokeWidth={6} opacity={0.55} strokeDasharray="40 14 70 10" />)}
    <g opacity={0.35 + hi * 0.65}>
      <g transform="translate(300,-170) scale(0.26)"><Ghanja x={0} y={0} f={f} /></g>
      <path d="M60,-60 q40,10 80,0 q40,-10 80,0 M380,-60 q40,10 80,0 q40,-10 80,0" stroke="#3A3A44" strokeWidth={10} fill="none" />
      <path d="M230,-80 l20,30 M350,-80 l-20,30" stroke="#C8642E" strokeWidth={6} />
    </g>
    {hi > 0 && <Glow x={300} y={-200} r={360} color="#FFD98A" o={0.25 * hi} />}
    <g transform={`translate(${-660 + Math.sin(f / 20) * 6},-500) rotate(-30)`}><path d="M0,0 L20,260 L40,0 Q20,-80 0,0 Z" fill="#F4F0E6" stroke={LN} strokeWidth={4} /></g>
  </g>
);

/** a rich kaftan held up (unfold 0..1) */
export const Kaftan: React.FC<{ x: number; y: number; s?: number; unfold?: number }> = ({ x, y, s = 1, unfold = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s},${s * (0.3 + unfold * 0.7)})`}>
    <path d="M-160,-420 L160,-420 L300,-250 L230,-200 L170,-280 L200,120 L-200,120 L-170,-280 L-230,-200 L-300,-250 Z" fill="#2E4A8A" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
    <path d="M0,-420 L0,120" stroke="#E8B84A" strokeWidth={14} />
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-100 + (i % 2) * 200} cy={-300 + Math.floor(i / 2) * 140} r={22} fill="#E8B84A" opacity={0.8} />)}
    <path d="M-200,120 L200,120" stroke="#E8B84A" strokeWidth={16} />
  </g>
);

/** a chest of coins; open 0..1 */
export const CoinChest: React.FC<{ x: number; y: number; s?: number; open?: number; f: number }> = ({ x, y, s = 1, open = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-200} y={-160} width={400} height={160} fill="#7A4A2A" stroke={LN} strokeWidth={6} />
    {open > 0 && <g>{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-160 + (i % 7) * 52} cy={-170 - Math.floor(i / 7) * 30} r={26} fill="#F2C24A" stroke="#8A6A1A" strokeWidth={4} />)}<Glow x={0} y={-200} r={260} color="#FFD27A" o={0.3 * open + Math.sin(f / 10) * 0.05} /></g>}
    <g transform={`translate(0,-160) rotate(${-open * 70} -200 0)`}><path d="M-200,0 Q0,-120 200,0 Z" fill="#8A5A34" stroke={LN} strokeWidth={6} /></g>
    <rect x={-30} y={-110} width={60} height={50} fill="#E8B84A" stroke={LN} strokeWidth={4} />
  </g>
);

/** a big gate key */
export const Key: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <circle cx={0} cy={0} r={50} fill="none" stroke="#C9A24A" strokeWidth={22} />
    <rect x={40} y={-12} width={240} height={24} fill="#C9A24A" stroke={LN} strokeWidth={3} />
    <rect x={230} y={10} width={20} height={50} fill="#C9A24A" /><rect x={260} y={10} width={20} height={36} fill="#C9A24A" />
  </g>
);

/** a sack of grain or dates */
export const Sack: React.FC<{ x: number; y: number; s?: number; c?: string; empty?: number }> = ({ x, y, s = 1, c = '#C9A26A', empty = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s},${s * (1 - empty * 0.6)})`}>
    <path d="M-80,0 Q-110,-120 -50,-170 L-30,-200 L30,-200 L50,-170 Q110,-120 80,0 Z" fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-36,-180 Q0,-160 36,-180" stroke="#7A5A3A" strokeWidth={6} fill="none" />
  </g>
);
