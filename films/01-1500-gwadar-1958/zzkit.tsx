// Zanzibar 1896: this story's own sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// The seafront palace complex (palace with wooden balconies, harem wing, lighthouse, House of Wonders), steel warships of
// the 1890s, the wooden royal yacht Glasgow, a clock face, flags (Zanzibar red, British, German), clove trees, a consulate.
import React from 'react';
import { clamp, mix, noise, rnd } from '../engine/core';
import { LN, Fire } from './gulfkit';

const WHITE = '#F2ECDF', WOOD = '#7A4A2E', WOOD2 = '#5A3422';

/** a waving flag on a pole. kind: zz (plain red, the sultanate), uk (union flag), ens (white ensign), de (German) */
export const ZFlag: React.FC<{ x: number; y: number; h?: number; f: number; kind?: 'zz' | 'uk' | 'ens' | 'de' | 'ot'; up?: number; fall?: number; s?: number }> = ({ x, y, h = 260, f, kind = 'zz', up = 1, fall = 0, s = 1 }) => {
  const w = 160, fh = 100, top = -h + (1 - up) * (h - fh - 10);
  const wave = (i: number) => Math.sin(f / 5 + i * 0.9) * 10;
  const d = `M0,${top} ` + [0, 1, 2, 3].map((i) => `Q${(i + 0.5) * w / 4},${top + wave(i) * 1.4} ${(i + 1) * w / 4},${top + wave(i + 1)}`).join(' ') + ` L${w},${top + fh + wave(4)} ` + [3, 2, 1, 0].map((i) => `Q${(i + 0.5) * w / 4},${top + fh + wave(i) * 1.4} ${i * w / 4},${top + fh + wave(i)}`).join(' ') + ' Z';
  const id = `zf${kind}${Math.round(x)}${Math.round(y)}`;
  // fall: the top half of the pole snaps and drops with the flag
  const fr = clamp(fall);
  const snapY = -h * 0.45;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-6} y={snapY} width={12} height={-snapY} fill="#5A3A2A" stroke={LN} strokeWidth={3} />
      <g transform={`translate(0,${snapY}) rotate(${fr * 100}) translate(0,${fr * fr * 380}) translate(0,${-snapY})`} opacity={1 - clamp((fr - 0.8) / 0.2)}>
        <rect x={-6} y={-h - 10} width={12} height={h + 10 + snapY} fill="#5A3A2A" stroke={LN} strokeWidth={3} />
        <circle cx={0} cy={-h - 14} r={10} fill="#E8B84A" stroke={LN} strokeWidth={3} />
        <clipPath id={id}><path d={d} /></clipPath>
        <path d={d} fill={kind === 'zz' || kind === 'ot' ? '#C8102E' : kind === 'ens' ? '#F4F0E6' : kind === 'uk' ? '#1F3A7A' : '#F4F0E6'} stroke={LN} strokeWidth={3} />
        <g clipPath={`url(#${id})`}>
          {kind === 'ot' && <><circle cx={w * 0.42} cy={top + fh / 2 + wave(2) * 0.5} r={fh * 0.27} fill="#F4F0E6" /><circle cx={w * 0.47} cy={top + fh / 2 + wave(2) * 0.5} r={fh * 0.22} fill="#C8102E" /><path d={`M${w * 0.66},${top + fh / 2 - 14 + wave(2) * 0.5} l4,10 l11,0 l-9,7 l4,11 l-10,-7 l-10,7 l4,-11 l-9,-7 l11,0 Z`} fill="#F4F0E6" /></>}
          {kind === 'de' && <><rect x={0} y={top - 30} width={w} height={fh / 3 + 30} fill="#151515" /><rect x={0} y={top + fh * 0.66} width={w} height={fh / 3 + 30} fill="#C8102E" /></>}
          {kind === 'uk' && <><path d={`M0,${top} L${w},${top + fh} M${w},${top} L0,${top + fh}`} stroke="#F4F0E6" strokeWidth={22} /><path d={`M0,${top} L${w},${top + fh} M${w},${top} L0,${top + fh}`} stroke="#C8102E" strokeWidth={8} /><path d={`M${w / 2},${top - 20} v${fh + 40} M0,${top + fh / 2} h${w}`} stroke="#F4F0E6" strokeWidth={32} /><path d={`M${w / 2},${top - 20} v${fh + 40} M0,${top + fh / 2} h${w}`} stroke="#C8102E" strokeWidth={18} /></>}
          {kind === 'ens' && <><path d={`M${w * 0.62},${top - 20} v${fh + 40} M0,${top + fh / 2} h${w}`} stroke="#C8102E" strokeWidth={18} /><rect x={0} y={top - 20} width={w * 0.42} height={fh * 0.5 + 20} fill="#1F3A7A" /><path d={`M0,${top} L${w * 0.42},${top + fh * 0.5} M${w * 0.42},${top} L0,${top + fh * 0.5}`} stroke="#F4F0E6" strokeWidth={8} /><path d={`M${w * 0.21},${top - 10} v${fh * 0.5 + 10} M0,${top + fh * 0.25} h${w * 0.42}`} stroke="#C8102E" strokeWidth={8} /></>}
        </g>
      </g>
    </g>
  );
};

/** one storey of the palace: white wall, arched windows and a wooden balcony with posts and a rail */
const Storey: React.FC<{ x0: number; x1: number; y: number; h: number; lit?: number; dark?: number; burn?: number; seed?: number; hit?: number }> = ({ x0, x1, y, h, lit = 0, dark = 0, burn = 0, seed = 1, hit = 0 }) => {
  const wall = mix(mix(WHITE, '#2A2030', dark * 0.6), '#3A2A26', burn * 0.55);
  const n = Math.max(2, Math.round((x1 - x0) / 120));
  const gap = (x1 - x0) / n;
  return (
    <g>
      <rect x={x0} y={y - h} width={x1 - x0} height={h} fill={wall} stroke={LN} strokeWidth={5} />
      <rect x={x1 - 26} y={y - h} width={26} height={h} fill={mix(wall, '#1a0f2e', 0.18)} />
      {Array.from({ length: n }, (_, i) => {
        const cx = x0 + gap * (i + 0.5);
        const broken = hit > 0 && rnd(seed * 13 + i) < hit * 0.6;
        const glow = lit > 0 && rnd(seed * 7 + i) > 0.25;
        return <g key={i}>
          <path d={`M${cx - 30},${y - 26} L${cx - 30},${y - h + 70} Q${cx},${y - h + 30} ${cx + 30},${y - h + 70} L${cx + 30},${y - 26} Z`} fill={broken ? '#1A1418' : glow ? mix('#FFD98A', '#FFF4C8', lit) : burn > 0.3 && rnd(seed + i * 3) > 0.5 ? '#FF8A3A' : mix('#5A7A8E', '#2A2A3A', dark)} stroke={LN} strokeWidth={4} />
          {!broken && <path d={`M${cx},${y - h + 40} V${y - 26} M${cx - 30},${y - h + 100} H${cx + 30}`} stroke={WOOD2} strokeWidth={4} />}
        </g>;
      })}
      {/* balcony: deck, posts, rail with lattice */}
      <rect x={x0 - 30} y={y - 18} width={x1 - x0 + 60} height={22} fill={WOOD} stroke={LN} strokeWidth={4} />
      {Array.from({ length: n + 1 }, (_, i) => (hit > 0 && rnd(seed * 31 + i) < hit * 0.4) ? null : <rect key={'p' + i} x={x0 - 24 + i * gap} y={y - h + 10} width={14} height={h - 24} fill={WOOD} stroke={LN} strokeWidth={3} />)}
      <rect x={x0 - 30} y={y - 70} width={x1 - x0 + 60} height={10} fill={WOOD} stroke={LN} strokeWidth={3} />
      {Array.from({ length: Math.round((x1 - x0 + 60) / 26) }, (_, i) => <path key={'l' + i} d={`M${x0 - 30 + i * 26},${y - 60} l13,40 l13,-40`} stroke={WOOD2} strokeWidth={3} fill="none" />)}
      <rect x={x0 - 40} y={y - h - 4} width={x1 - x0 + 80} height={18} fill={mix(WOOD, '#000000', 0.1)} stroke={LN} strokeWidth={4} />
    </g>
  );
};

/** the seafront palace complex, base on y. Left to right: harem wing, the palace (Beit al-Hukm) with the flagpole,
 *  the lighthouse, the House of Wonders. burn 0..1 sets the palace and harem alight; hit 0..1 breaks windows and posts;
 *  flag: 'up' | 'none'; flagFall 0..1; gone 0..1 takes the palace, harem and lighthouse away (demolished);
 *  clock puts the clock tower where the lighthouse stood; lit 0..1 lights the House of Wonders; dark 0..1 for dusk/night;
 *  salute 0..1 puffs of white smoke along the roof (a royal salute); wonders false hides the House of Wonders. */
export const Palace: React.FC<{ x: number; y: number; s?: number; f: number; burn?: number; hit?: number; flag?: 'up' | 'none'; flagFall?: number; gone?: number; clock?: boolean; lit?: number; dark?: number; salute?: number; wonders?: boolean; flagKind?: 'zz' | 'uk' }> = ({ x, y, s = 1, f, burn = 0, hit = 0, flag = 'up', flagFall = 0, gone = 0, clock = false, lit = 0, dark = 0, salute = 0, wonders = true, flagKind = 'zz' }) => {
  const g = 1 - clamp(gone);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* House of Wonders: square tiers, a ring of tall columns, a balcony on each floor */}
      {wonders && <g transform="translate(900,0)">
        <rect x={-330} y={-720} width={660} height={720} fill={mix(WHITE, '#2A2030', dark * 0.6)} stroke={LN} strokeWidth={6} />
        <rect x={300} y={-720} width={30} height={720} fill={mix(WHITE, '#1a0f2e', 0.2)} />
        {[0, 1, 2].map((r) => <g key={r}>
          <rect x={-360} y={-240 * r - 30} width={720} height={26} fill="#B9B2A4" stroke={LN} strokeWidth={4} />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-300 + i * 112} y={-240 * r - 220} width={46} height={190} fill={lit > 0 ? mix('#5A7A8E', '#FFE6A0', lit * (0.6 + 0.4 * rnd(r * 9 + i))) : mix('#5A7A8E', '#2A2A3A', dark)} stroke={LN} strokeWidth={4} />)}
        </g>)}
        {Array.from({ length: 8 }, (_, i) => <rect key={'c' + i} x={-350 + i * 96} y={-740} width={18} height={740} fill="#E2DACA" stroke={LN} strokeWidth={3} />)}
        <rect x={-380} y={-770} width={760} height={40} fill="#D8D0C0" stroke={LN} strokeWidth={5} />
        {clock && <g transform="translate(0,-770)"><rect x={-70} y={-300} width={140} height={300} fill={WHITE} stroke={LN} strokeWidth={5} /><circle cx={0} cy={-200} r={50} fill="#FFF8E8" stroke={LN} strokeWidth={5} /><path d={`M0,-200 L0,-236 M0,-200 L${Math.cos(f / 40) * 30},${-200 + Math.sin(f / 40) * 30}`} stroke={LN} strokeWidth={6} strokeLinecap="round" /><path d="M-90,-300 L0,-380 L90,-300 Z" fill="#8E3A2E" stroke={LN} strokeWidth={5} /></g>}
        {lit > 0 && <circle cx={0} cy={-400} r={500} fill="#FFE6A0" opacity={0.12 * lit} />}
      </g>}
      {g > 0.01 && <g opacity={g} transform={`translate(0,${(1 - g) * 200})`}>
        {/* lighthouse */}
        {!clock && <g transform="translate(470,0)">
          <path d="M-60,0 L-34,-980 L34,-980 L60,0 Z" fill={mix(WHITE, '#2A2030', dark * 0.6)} stroke={LN} strokeWidth={5} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-52 + i * 6} y={-220 - i * 220} width={104 - i * 12} height={22} fill="#8E3A2E" />)}
          <rect x={-50} y={-1060} width={100} height={80} fill={dark > 0.3 ? '#FFE6A0' : '#BFE6F2'} stroke={LN} strokeWidth={5} />
          <path d="M-60,-1060 L0,-1110 L60,-1060 Z" fill="#5A3422" stroke={LN} strokeWidth={5} />
        </g>}
        {/* harem wing */}
        <g transform="translate(-1000,0)">{[0, 1].map((r) => <Storey key={r} x0={-360} x1={360} y={-r * 240} h={240} dark={dark} burn={clamp(burn * 1.4 - 0.3)} seed={r + 20} hit={hit} />)}</g>
        {/* the palace (Beit al-Hukm): three storeys */}
        {[0, 1, 2].map((r) => <Storey key={r} x0={-560} x1={300} y={-r * 250} h={250} dark={dark} burn={burn} seed={r + 1} hit={hit} />)}
        <rect x={-600} y={-790} width={940} height={30} fill={mix(WHITE, '#2A2030', dark * 0.6)} stroke={LN} strokeWidth={5} />
        {Array.from({ length: 16 }, (_, i) => <rect key={'cr' + i} x={-596 + i * 58} y={-830} width={34} height={42} fill={mix(WHITE, '#2A2030', dark * 0.6)} stroke={LN} strokeWidth={4} />)}
        {flag === 'up' && <ZFlag x={-130} y={-830} h={360} f={f} kind={flagKind} fall={flagFall} />}
        {/* palace guns on the sea front */}
        {[-450, -150, 150].map((gx, i) => <g key={'g' + i} transform={`translate(${gx},-10)`}><rect x={-20} y={-30} width={130} height={30} rx={14} fill="#3A3A42" stroke={LN} strokeWidth={4} /><circle cx={0} cy={0} r={26} fill={WOOD} stroke={LN} strokeWidth={4} /></g>)}
        {salute > 0.01 && [-450, -150, 150].map((gx, i) => { const p = clamp(salute * 3 - i * 0.6); return p > 0 && p < 1 ? <circle key={'sm' + i} cx={gx + 160 + p * 90} cy={-40 - p * 120} r={50 + p * 140} fill="#F4F0E6" opacity={0.75 * (1 - p)} stroke={LN} strokeWidth={2} /> : null; })}
        {/* fire and smoke */}
        {burn > 0.02 && <>
          {[-480, -220, 60, -1150, -850].map((fx, i) => { const b = clamp(burn * 1.6 - i * 0.18); return b > 0.02 ? <g key={'fi' + i} transform={`translate(${fx},${-260 - (i % 3) * 230}) scale(${b * 1.4})`}><Fire x={0} y={0} s={1} f={f + i * 5} seed={i + 3} /></g> : null; })}
          {Array.from({ length: 7 }, (_, i) => { const ph = ((f / 50 + i / 7) % 1); return <circle key={'sk' + i} cx={-400 + Math.sin(i * 2.1) * 400 + ph * 260} cy={-900 - ph * 900} r={(120 + ph * 260) * clamp(burn * 1.5)} fill="#3A2E36" opacity={0.5 * (1 - ph)} />; })}
        </>}
      </g>}
    </g>
  );
};

/** a steel warship of the 1890s, broadside. kind big (St George) | mid (Racoon) | small (gunboat). dir 1 faces right.
 *  fire: frames (in this ship's f) when it fires: flash and smoke from its guns. dark 0..1; lights at night. */
export const Warship: React.FC<{ x: number; y: number; s?: number; f: number; kind?: 'big' | 'mid' | 'small'; dir?: 1 | -1; fire?: number[]; dark?: number; lights?: boolean; seed?: number; signal?: number; ensign?: boolean; ot?: boolean }> = ({ x, y, s = 1, f, kind = 'mid', dir = 1, fire = [], dark = 0, lights = false, seed = 1, signal = 0, ensign = true, ot = false }) => {
  const L2 = kind === 'big' ? 1000 : kind === 'mid' ? 820 : 560;
  const hull = mix('#2C313C', '#151821', dark * 0.5), band = mix('#E8E2D2', '#5A5664', dark * 0.6), buff = mix('#D8B26A', '#6A5A4A', dark * 0.6);
  const bob = Math.sin(f / 26 + seed) * 6, roll = Math.sin(f / 33 + seed) * 0.8;
  const funnels = kind === 'small' ? [0] : [-90, 90];
  const guns = kind === 'small' ? [L2 * 0.32] : [L2 * 0.38, -L2 * 0.36];
  const last = fire.filter((t) => t <= f).pop();
  const since = last === undefined ? 999 : f - last;
  const flash = since < 8 ? 1 - since / 8 : 0;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${roll}) scale(${s * dir},${s})`}>
      {/* smoke from the funnels drifts back */}
      {funnels.map((fx, i) => Array.from({ length: 5 }, (_, j) => { const ph = ((f / 40 + j / 5 + i * 0.3) % 1); return <circle key={`fs${i}${j}`} cx={fx - 40 - ph * 420} cy={-420 - ph * 260} r={34 + ph * 90} fill="#4A4652" opacity={0.42 * (1 - ph)} />; }))}
      {/* masts */}
      {[-L2 * 0.28, L2 * 0.26].map((mx, i) => <g key={'m' + i}><rect x={mx - 9} y={-720} width={18} height={560} fill="#3A3A42" stroke={LN} strokeWidth={3} /><rect x={mx - 46} y={-560} width={92} height={40} rx={8} fill={hull} stroke={LN} strokeWidth={3} /><path d={`M${mx},-700 L${mx - L2 * 0.3},-170 M${mx},-700 L${mx + L2 * 0.3},-170`} stroke="#2a2430" strokeWidth={3} /></g>)}
      {signal > 0.01 && <g>{[0, 1, 2, 3].map((i) => <g key={'sg' + i} opacity={clamp(signal * 4 - i)}><path d={`M${L2 * 0.26 + 10},${-690 + i * 70} l${80 + Math.sin(f / 6 + i) * 8},16 l${-80 - Math.sin(f / 6 + i) * 8},16 Z`} fill={['#C8102E', '#E8B84A', '#1F3A7A', '#F4F0E6'][i]} stroke={LN} strokeWidth={3} /></g>)}</g>}
      {/* funnels */}
      {funnels.map((fx, i) => <g key={'fn' + i}><rect x={fx - 34} y={-430} width={68} height={250} fill={buff} stroke={LN} strokeWidth={4} /><rect x={fx - 34} y={-430} width={68} height={36} fill="#151515" /><rect x={fx + 18} y={-394} width={16} height={214} fill={mix(buff, '#1a0f2e', 0.25)} /></g>)}
      {/* superstructure */}
      <rect x={-L2 * 0.3} y={-230} width={L2 * 0.6} height={70} fill={band} stroke={LN} strokeWidth={4} />
      <rect x={L2 * 0.12} y={-300} width={120} height={80} fill={band} stroke={LN} strokeWidth={4} />
      {/* hull: dark below, pale band, ram bow */}
      <path d={`M${-L2 / 2},-160 L${L2 / 2 - 40},-160 L${L2 / 2 + 30},-20 L${L2 / 2 - 10},20 L${-L2 / 2 + 40},20 Q${-L2 / 2 - 10},-60 ${-L2 / 2},-160 Z`} fill={hull} stroke={LN} strokeWidth={5} />
      <rect x={-L2 / 2 + 6} y={-160} width={L2 - 46} height={34} fill={band} />
      <path d={`M${-L2 / 2 + 50},10 L${L2 / 2 - 20},10`} stroke="#8E2A2A" strokeWidth={14} />
      {Array.from({ length: Math.round(L2 / 90) }, (_, i) => <circle key={'po' + i} cx={-L2 / 2 + 80 + i * 90} cy={-90} r={10} fill={lights && dark > 0.3 ? '#FFE6A0' : '#151821'} />)}
      {/* guns */}
      {guns.map((gx, i) => <g key={'gu' + i}><path d={`M${gx - 60},-160 Q${gx},-240 ${gx + 60},-160 Z`} fill={band} stroke={LN} strokeWidth={4} /><rect x={gx} y={-208 - (flash > 0 ? 0 : 0)} width={170 - flash * 30} height={22} rx={8} fill="#3A3A42" stroke={LN} strokeWidth={4} transform={`rotate(${gx > 0 ? -6 : 186} ${gx} -198)`} /></g>)}
      {flash > 0 && guns.map((gx, i) => { const tx = gx > 0 ? gx + 190 : gx - 190; return <g key={'fl' + i}><circle cx={tx} cy={-215} r={40 + 80 * flash} fill="#FFE9A0" opacity={flash} /><circle cx={tx} cy={-215} r={20 + 40 * flash} fill="#FFFFFF" opacity={flash} /></g>; })}
      {since < 70 && guns.map((gx, i) => { const p = since / 70; const tx = gx > 0 ? gx + 220 : gx - 220; return <circle key={'gs' + i} cx={tx + (gx > 0 ? 1 : -1) * p * 160} cy={-220 - p * 140} r={50 + p * 160} fill="#E9E4EE" opacity={0.7 * (1 - p)} stroke={LN} strokeWidth={2} />; })}
      {ensign && <g transform={`translate(${-L2 / 2 + 20},-160) scale(${1 * dir},1)`}><ZFlag x={0} y={0} h={200} f={f} kind={ot ? 'ot' : 'ens'} s={0.7} /></g>}
      {lights && dark > 0.3 && <><circle cx={L2 * 0.26} cy={-720} r={14} fill="#FFE6A0" /><circle cx={L2 * 0.26} cy={-720} r={60} fill="#FFE6A0" opacity={0.25} /></>}
    </g>
  );
};

/** HHS Glasgow: the sultan's wooden yacht, three masts, white hull with a gold line. sink 0..1 settles her in the shallows
 *  (masts stay above water); fire: frames when she fires; surrender 0..1 raises a British flag on the mainmast. */
export const Glasgow: React.FC<{ x: number; y: number; s?: number; f: number; sink?: number; fire?: number[]; surrender?: number; dir?: 1 | -1; dark?: number; seaColor?: string }> = ({ x, y, s = 1, f, sink = 0, fire = [], surrender = 0, dir = 1, dark = 0, seaColor = '#2FA3B5' }) => {
  const sk = clamp(sink);
  const last = fire.filter((t) => t <= f).pop();
  const since = last === undefined ? 999 : f - last;
  const flash = since < 8 ? 1 - since / 8 : 0;
  const bob = Math.sin(f / 22) * 6 * (1 - sk);
  return (
    <g transform={`translate(${x},${y + bob + sk * 230}) rotate(${sk * 8}) scale(${s * dir},${s})`}>
      {[-260, 0, 240].map((mx, i) => <g key={i}><rect x={mx - 8} y={-760 + i * 40} width={16} height={620 - i * 40} fill="#5A3A2A" stroke={LN} strokeWidth={3} />{[0, 1, 2].map((j) => <rect key={j} x={mx - 110 + j * 20} y={-700 + i * 40 + j * 150} width={220 - j * 40} height={12} fill="#5A3A2A" />)}</g>)}
      <path d="M-420,-140 L-260,-740 M420,-140 L240,-700" stroke="#2a2430" strokeWidth={3} />
      <path d="M-470,-140 L470,-140 L420,20 L-430,20 Q-480,-60 -470,-140 Z" fill={mix('#F4F0E6', '#3A3440', dark * 0.5)} stroke={LN} strokeWidth={5} />
      <rect x={-466} y={-110} width={900} height={14} fill="#E8B84A" />
      {[-300, -150, 0, 150, 300].map((gx, i) => <rect key={i} x={gx - 14} y={-82} width={28} height={22} fill="#2A2430" />)}
      <path d="M470,-140 L560,-190" stroke="#5A3A2A" strokeWidth={10} />
      <g transform="translate(-460,-150)"><ZFlag x={0} y={0} h={160} f={f} kind="zz" s={0.6} /></g>
      {surrender > 0.01 && <g transform="translate(0,-560)"><ZFlag x={0} y={0} h={200} f={f} kind="uk" up={clamp(surrender)} s={0.8} /></g>}
      {flash > 0 && [-300, 0, 300].map((gx, i) => <g key={'fl' + i}><circle cx={gx} cy={-40} r={30 + 50 * flash} fill="#FFE9A0" opacity={flash} /></g>)}
      {since < 60 && [-300, 0, 300].map((gx, i) => { const p = since / 60; return <circle key={'sm' + i} cx={gx + p * 40} cy={-60 - p * 120} r={40 + p * 100} fill="#E9E4EE" opacity={0.6 * (1 - p)} />; })}
      {sk > 0.02 && <rect x={-700} y={-140 + (1 - sk) * 200 - sk * 40} width={1400} height={600} fill={seaColor} opacity={0.9} />}
      {sk > 0.02 && [0, 1, 2].map((i) => <path key={'r' + i} d={`M${-500 + i * 30},${-150 + (1 - sk) * 200 - sk * 40} q250,${-14 + Math.sin(f / 8 + i) * 6} 500,0 t500,0`} stroke="#E6FAFF" strokeWidth={8} fill="none" opacity={0.7} />)}
    </g>
  );
};

/** a clock face: h, m (fractional minutes ok); tick shakes the minute hand on each second */
export const ClockFace: React.FC<{ x: number; y: number; s?: number; h: number; m: number; f: number; face?: string }> = ({ x, y, s = 1, h, m, f, face = '#FFF6E0' }) => {
  const mA = (m / 60) * 360, hA = ((h % 12) / 12) * 360 + (m / 60) * 30;
  const tick = Math.sin(f / 30 * Math.PI * 2) > 0.95 ? 1.5 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={10} cy={14} r={330} fill="#1a0f14" opacity={0.35} />
      <circle cx={0} cy={0} r={330} fill="#B8862E" stroke={LN} strokeWidth={8} />
      <circle cx={0} cy={0} r={290} fill={face} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M0,-280 L0,${i % 5 ? -262 : -236}`} stroke={LN} strokeWidth={i % 5 ? 4 : 10} transform={`rotate(${i * 6})`} />)}
      {Array.from({ length: 12 }, (_, i) => { const a = ((i + 1) / 12) * Math.PI * 2; return <text key={'n' + i} x={Math.sin(a) * 200} y={-Math.cos(a) * 200 + 22} textAnchor="middle" fontFamily="Fraunces" fontWeight={800} fontSize={60} fill="#2a1420">{i + 1}</text>; })}
      <path d="M0,30 L0,-150" stroke="#2a1420" strokeWidth={22} strokeLinecap="round" transform={`rotate(${hA})`} />
      <path d="M0,40 L0,-235" stroke="#2a1420" strokeWidth={12} strokeLinecap="round" transform={`rotate(${mA + tick})`} />
      <path d="M0,50 L0,-250" stroke="#C8102E" strokeWidth={4} strokeLinecap="round" transform={`rotate(${(f % 30) * 0 + (f / 30) * 6 * 6})`} />
      <circle cx={0} cy={0} r={22} fill="#B8862E" stroke={LN} strokeWidth={5} />
      <path d="M-200,-180 Q-120,-250 -20,-260" stroke="#FFFFFF" strokeWidth={14} opacity={0.4} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** a clove tree: rounded dark crown with pink-red bud clusters */
export const CloveTree: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 1 }) => {
  const sw = Math.sin(f / 40 + seed) * 4;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-18,0 L-12,-260 L12,-260 L18,0 Z" fill="#6A4A32" stroke={LN} strokeWidth={4} />
      <g transform={`rotate(${sw} 0 -260)`}>
        {[[-90, -360, 130], [80, -380, 140], [0, -480, 150], [-40, -300, 120], [60, -290, 110]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#2F6B3A' : '#3A7A44'} stroke={LN} strokeWidth={4} />)}
        {Array.from({ length: 14 }, (_, i) => <circle key={'b' + i} cx={-150 + rnd(seed * 9 + i) * 300} cy={-560 + rnd(seed * 5 + i) * 320} r={12} fill={i % 3 ? '#D2504A' : '#E8907A'} stroke={LN} strokeWidth={2} />)}
        <path d="M-100,-470 Q-20,-540 60,-520" stroke="#7ABF6A" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** the German consulate: white wall with a gate, a two-storey house behind, the German flag; gate 0..1 opens; seaGate shows water through it */
export const Consulate: React.FC<{ x: number; y: number; s?: number; f: number; gate?: number; seaGate?: boolean; dark?: number }> = ({ x, y, s = 1, f, gate = 0, seaGate = false, dark = 0 }) => {
  const w = mix(WHITE, '#2A2030', dark * 0.6);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-500} y={-760} width={1000} height={520} fill={mix('#EAD9B8', '#2A2030', dark * 0.6)} stroke={LN} strokeWidth={5} />
      {[-350, -120, 120, 350].map((wx, i) => <rect key={i} x={wx - 50} y={-680} width={100} height={150} fill={mix('#5A7A8E', '#2A2A3A', dark)} stroke={LN} strokeWidth={4} />)}
      <path d="M-540,-760 L0,-900 L540,-760 Z" fill="#8E3A2E" stroke={LN} strokeWidth={5} />
      <ZFlag x={380} y={-880} h={300} f={f} kind="de" />
      <rect x={-1100} y={-300} width={2200} height={300} fill={w} stroke={LN} strokeWidth={5} />
      {Array.from({ length: 22 }, (_, i) => <rect key={'w' + i} x={-1100 + i * 100} y={-320} width={60} height={24} fill={w} stroke={LN} strokeWidth={3} />)}
      <rect x={-170} y={-280} width={340} height={280} fill={seaGate ? '#2FA3B5' : '#3A2A26'} stroke={LN} strokeWidth={5} />
      {seaGate && <path d={`M-170,-120 q85,-12 170,0 t170,0`} stroke="#E6FAFF" strokeWidth={8} fill="none" transform={`translate(${Math.sin(f / 10) * 10},0)`} />}
      {[-1, 1].map((d) => { const wd = 170 * (1 - clamp(gate) * 0.85); return <rect key={d} x={d < 0 ? -170 : 170 - wd} y={-280} width={wd} height={280} fill={WOOD} stroke={LN} strokeWidth={4} />; })}
    </g>
  );
};

export const waveNoise = (f: number, i: number) => noise(f / 30, i);
