// Sohar 1743: this film's cast, sets and shot templates, drawn in the kit's manner (dark outline, flat fill, one darker
// side, one light edge). Sohar fort (square keep, Omani merlons, corner towers, gate), the Persian siege lines (tents, guns,
// trenches), the wall walk at night, the souq, the Barka feast, objects on a table (scale, scroll, names, tree, letter,
// treasure, bill), the Oman map (the Er-Rahmani Gulf map with this story's pins and routes) and the title card.
// Templates: Siege, OnWall, Souq, Feast, Things, OMap, STitle. Uses shots.tsx (words, move, cast, act) and the
// Er-Rahmani and Bani Bu Ali kits (bskit, bbkit).
import React from 'react';
import { E, clamp, mix, rnd } from '../engine/core';
import { Shot, useShot } from '../engine/time';
import { Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Sea, Sky } from '../engine/nature';
import { Ground, Lantern } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G } from '../engine/acting';
import { ARAB } from '../engine/text';
import { Dhow, Fire, LN, MC, Rocks, omani } from './gulfkit';
import { BC, FieldGun, GunSmoke, Musket, Sheet, Tent, look, persian } from './bbkit';
import { Book, CoinChest, FK, Flag2, GPINS, GMAPF, GulfMap, Sack } from './bskit';
import { O, tw, words, move, cast, act, SK, dark } from './shots';

// ---------- cast ----------
Object.assign(BC, {
  ahmadY: { ...omani(2), top: '#E9DDC4', trim: '#C9B07A', hatColor: '#9A6B1F', beard: false, mustache: true, hairColor: '#1A1210', seed: 701 },
  ahmad: { ...omani(2), top: '#F4F0E6', trim: '#E8B84A', hatColor: '#2E5E7E', beard: true, mustache: true, hairColor: '#1A1210', seed: 702 },
  ahmadOld: { ...MC.sultan, top: '#3A2A22', trim: '#E8B84A', hatColor: '#F4F0E6', hairColor: '#A8A8A8', beard: true, seed: 703 },
  saif2: { ...omani(4), top: '#5A2238', trim: '#E8B84A', hat: 'massar', hatColor: '#E8B84A', beard: false, mustache: true, seed: 704 },
  saifBoy: { ...omani(4), child: true, beard: false, mustache: false, top: '#F4F0E6', hatColor: '#E8B84A', seed: 705 },
  sultan2: { ...MC.sultan, top: '#2E4A3A', trim: '#E8B84A', hatColor: '#F4F0E6', hairColor: '#6A6A6A', beard: true, seed: 706 },
  murshid: { ...omani(6), top: '#2B3A67', trim: '#E8B84A', hatColor: '#F4F0E6', beard: true, seed: 707 },
  khalaf: { ...omani(1), top: '#F4F0E6', hatColor: '#B5473C', beard: true, seed: 708 },
  mnasir: { ...omani(3), top: '#E2D6BC', hatColor: '#F4F0E6', beard: true, seed: 709 },
  nadir: { ...persian(0), top: '#7A2A2A', trim: '#E8B84A', hat: 'fez', hatColor: '#B5302E', beard: true, mustache: true, hairColor: '#2A1A12', seed: 710 },
  herder: { ...persian(1), top: '#8A6A4A', trim: '#6A4A2A', hat: 'none', beard: false, mustache: false, child: true, seed: 711 },
  taqi: { ...persian(2), top: '#2B4A6A', trim: '#E8B84A', hat: 'pagri', hatColor: '#F4F0E6', beard: true, seed: 712 },
  latif: { ...persian(1), top: '#5A4A2A', trim: '#E8B84A', hat: 'pagri', hatColor: '#8E2638', beard: true, seed: 713 },
  sch0: { ...omani(5), top: '#F4F0E6', hatColor: '#F4F0E6', hairColor: '#D8D2C6', beard: true, seed: 714 },
  sch1: { ...omani(7), top: '#E9DDC4', hatColor: '#F4F0E6', hairColor: '#A8A8A8', beard: true, seed: 715 },
  mother: { ...omani(3), hair: 'long', outfit: 'dress', top: '#2A2430', bottom: '#2A2430', hat: 'scarf', hatColor: '#1E1A22', beard: false, mustache: false, seed: 716 },
  baluch0: { ...omani(8), top: '#5A6A4A', bottom: '#E2D6BC', hat: 'pagri', hatColor: '#2A2A2A', beard: true, seed: 717 },
  baluch1: { ...omani(9), top: '#6A5A3A', bottom: '#E2D6BC', hat: 'pagri', hatColor: '#4A3A2A', beard: true, seed: 718 },
  crier: { ...omani(6), top: '#E9DDC4', hatColor: '#7C2E6B', beard: true, seed: 719 },
});

// ---------- sets ----------
/** Sohar fort: square keep, curtain wall with Omani stepped merlons, two round corner towers, the gate. hit 0..1 adds scars
 *  and dust; flash 0..1 lights the wall orange (a gun fired nearby) */
export const SoharFort: React.FC<{ x: number; y: number; s?: number; f: number; flag?: FK; flagUp?: number; gate?: number; dark?: number; hit?: number; flash?: number; white?: boolean }> = ({ x, y, s = 1, f, flag = 'om', flagUp = 1, gate = 0, dark = 0, hit = 0, flash = 0, white }) => {
  const base = white ? '#F2EEE4' : '#E4D3AE';
  const c = mix(mix(base, '#FFB060', flash * 0.35), '#2a1a3a', dark), side = mix(mix(white ? '#D8D2C4' : '#C4A878', '#FF9040', flash * 0.3), '#2a1a3a', dark);
  const merl = (x0: number, x1: number, yy: number, k: string) => Array.from({ length: Math.floor((x1 - x0) / 70) }, (_, i) => <path key={k + i} d={`M${x0 + i * 70 + 8},${yy} l0,-26 l14,0 l0,-16 l26,0 l0,16 l14,0 l0,26`} fill={c} stroke={LN} strokeWidth={4} />);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* keep */}
      <rect x={-260} y={-860} width={520} height={560} fill={c} stroke={LN} strokeWidth={6} />
      <rect x={160} y={-860} width={100} height={560} fill={side} opacity={0.7} />
      {merl(-260, 260, -860, 'k')}
      {[-140, 0, 140].map((wx, i) => <rect key={'kw' + i} x={wx - 22} y={-760} width={44} height={70} rx={18} fill="#2a1420" />)}
      <rect x={-22} y={-560} width={44} height={60} rx={16} fill="#2a1420" />
      <Flag2 x={0} y={-900} h={300} f={f} kind={flag} up={flagUp} />
      {/* curtain wall */}
      <rect x={-900} y={-420} width={1800} height={420} fill={c} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 5 }, (_, j) => <path key={'r' + j} d={`M-900,${-360 + j * 70} H900`} stroke={side} strokeWidth={4} opacity={0.5} />)}
      {merl(-900, 900, -420, 'c')}
      {/* corner towers */}
      {[-900, 900].map((tx, i) => <g key={'t' + i}>
        <rect x={tx - 170} y={-600} width={340} height={600} rx={20} fill={c} stroke={LN} strokeWidth={6} />
        <rect x={tx + 70} y={-600} width={100} height={600} fill={side} opacity={0.6} />
        {merl(tx - 170, tx + 170, -600, 't' + i)}
        <rect x={tx - 20} y={-480} width={40} height={60} rx={14} fill="#2a1420" />
        <rect x={tx - 20} y={-300} width={40} height={60} rx={14} fill="#2a1420" />
      </g>)}
      {/* gate */}
      <g>
        <path d="M-150,0 L-150,-230 Q0,-340 150,-230 L150,0 Z" fill="#2a1420" />
        <g transform={`translate(-150,0) scale(${1 - gate * 0.85},1)`}><path d="M0,0 L0,-230 Q70,-300 150,-308 L150,0 Z" fill="#7A4A2A" stroke={LN} strokeWidth={4} />{[0, 1, 2].map((i) => <circle key={i} cx={60} cy={-60 - i * 70} r={9} fill="#3A2A1A" />)}</g>
        <g transform={`translate(150,0) scale(${1 - gate * 0.85},1)`}><path d="M0,0 L0,-230 Q-70,-300 -150,-308 L-150,0 Z" fill="#6A3E22" stroke={LN} strokeWidth={4} />{[0, 1, 2].map((i) => <circle key={i} cx={-60} cy={-60 - i * 70} r={9} fill="#3A2A1A" />)}</g>
      </g>
      {/* scars */}
      {hit > 0.01 && [[-600, -260], [420, -320], [-300, -720], [700, -180], [80, -650]].map(([hx, hy], i) => <g key={'h' + i} opacity={clamp(hit * 5 - i)}>
        <path d={`M${hx},${hy} l-30,-20 l10,30 l-40,10 l40,12 l-10,34 l30,-24 l26,26 l-4,-36 l40,-6 l-38,-16 l14,-30 Z`} fill="#5A4A3A" stroke={LN} strokeWidth={3} />
      </g>)}
      {flash > 0.01 && <Glow x={0} y={-300} r={1300} color="#FFA040" o={0.4 * flash} />}
    </g>
  );
};
/** the wall walk seen from inside: stepped merlons and the walkway */
const Parapet2: React.FC<{ y: number; dark?: number; lit?: number }> = ({ y, dark = 0, lit = 0 }) => {
  const c = mix(mix('#E4D3AE', '#FFB060', lit * 0.25), '#2a1a3a', dark);
  return (
    <g>
      <rect x={-2600} y={y - 140} width={5200} height={900} fill={c} stroke={LN} strokeWidth={6} />
      {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-2600 + i * 200 + 20},${y - 140} l0,-110 l40,0 l0,-50 l100,0 l0,50 l40,0 l0,110`} fill={c} stroke={LN} strokeWidth={5} />)}
      <rect x={-2600} y={y - 20} width={5200} height={30} fill={mix(c, '#000000', 0.15)} />
    </g>
  );
};
const Bundle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-120} y={-30 - i * 16} width={240 + (i % 3) * 20} height={18} rx={8} fill={i % 2 ? '#8A5A32' : '#A06A3A'} stroke={LN} strokeWidth={3} />)}<path d="M-30,-150 L-30,0 M40,-150 L40,0" stroke="#5A3A22" strokeWidth={8} /></g>
);
const Scale: React.FC<{ x: number; y: number; s?: number; tilt?: number; l?: string; r?: string; lo?: number; ro?: number }> = ({ x, y, s = 1, tilt = 0, l, r, lo = 1, ro = 1 }) => {
  const a = tilt * 12, rad = (a * Math.PI) / 180, dy = Math.sin(rad) * 420;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-30} y={-620} width={60} height={620} fill="#9A7A3A" stroke={LN} strokeWidth={5} /><ellipse cx={0} cy={0} rx={220} ry={40} fill="#7A5A2A" stroke={LN} strokeWidth={5} />
      <g transform={`translate(0,-620) rotate(${a})`}><rect x={-440} y={-14} width={880} height={28} rx={12} fill="#C9A24A" stroke={LN} strokeWidth={5} /></g>
      <circle cx={0} cy={-620} r={26} fill="#E8B84A" stroke={LN} strokeWidth={5} />
      {[-1, 1].map((d) => { const px = d * 420 * Math.cos(rad), py = -620 + d * dy; return <g key={d} transform={`translate(${px},${py})`}><path d="M0,0 L-150,240 M0,0 L150,240" stroke="#6A5A3A" strokeWidth={5} /><path d="M-170,240 Q0,320 170,240 Z" fill="#C9A24A" stroke={LN} strokeWidth={5} />
        {(d < 0 ? l : r) && <g opacity={d < 0 ? lo : ro}><rect x={-230} y={330} width={460} height={110} rx={16} fill="#FFF4DC" stroke={LN} strokeWidth={5} /><text x={0} y={405} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={52} fill="#2a1420">{d < 0 ? l : r}</text></g>}</g>; })}
    </g>
  );
};
const Lamp: React.FC<{ x: number; y: number; s?: number; f: number; on?: number; seed?: number }> = ({ x, y, s = 1, f, on = 1, seed = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-60,0 Q0,40 60,0 L40,-30 L-40,-30 Z" fill="#B87A3A" stroke={LN} strokeWidth={4} /><path d="M50,-20 L90,-34" stroke="#B87A3A" strokeWidth={10} strokeLinecap="round" />
    {on > 0.01 && <g opacity={on}><path d={`M90,-40 q-14,-40 0,-${70 + Math.sin(f / 4 + seed) * 10} q14,40 0,${70 + Math.sin(f / 4 + seed) * 10} Z`} fill="#FFD24A" /><Glow x={90} y={-80} r={200} color="#FFC060" o={0.5} /></g>}</g>
);
const Dish: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={150} ry={40} fill="#C9A24A" stroke={LN} strokeWidth={4} /><ellipse cx={0} cy={-14} rx={110} ry={40} fill={rnd(seed) > 0.5 ? '#F2E2B0' : '#E8C070'} stroke={LN} strokeWidth={3} />{rnd(seed * 2) > 0.4 && <ellipse cx={10} cy={-40} rx={60} ry={26} fill="#8A4A2A" stroke={LN} strokeWidth={3} />}</g>
);

// ---------- templates ----------
const fireT = (f: number, i: number, per = 54) => ((f + i * 23) % per) / 24; // 0..2.25: a gun fires when this passes 0..1
/** S1. Sohar fort from the land side: o: k; camp (Persian tents ring); guns n (Persian guns firing in turn, from cue);
 *  gate 'shut'|'open'|0..1; flag 'om'|'pe'|'om>pe'; defenders n (on the wall); lamp (a man with a lantern on the wall);
 *  trench (dug line in front); diggers n; siege n (soldiers waiting); ships (Persian boats arrive on the sea behind, on cue);
 *  sea (water behind the fort); white (today: no camp, gulls); smoke; cheer (people at the gate); who */
export const Siege = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'gold'] ?? 'gold';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const gate = o.gate === 'open' ? clamp((f - tE) / 30) : o.gate === 'shut' ? 1 - clamp((f - tE) / 24) : (o.gate ?? 0);
  let flag: FK = 'om', up = 1;
  if (typeof o.flag === 'string' && o.flag.includes('>')) { const sw = clamp((f - tE) / 30); flag = (sw < 0.5 ? o.flag.split('>')[0] : o.flag.split('>')[1]) as FK; up = sw < 0.5 ? 1 - sw * 2 : (sw - 0.5) * 2; } else if (o.flag) flag = o.flag;
  const ng = o.guns ?? 0;
  const g0 = o.gunsFrom === 'cue' ? tE : -999;
  const fires = Array.from({ length: ng }, (_, i) => (f > g0 ? fireT(f - Math.max(0, g0), i) : 9));
  const flash = Math.max(0, ...fires.map((t) => (t > 0 && t < 0.5 ? 1 - t * 2 : 0)));
  const sail = clamp((f - tE) / Math.max(30, len - tE));
  const fs = o.fs ?? 0.7;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: o.cw ?? 2500, h: (o.cw ?? 2500) * 0.5625 }, o.v ?? 0)} shake={flash > 0.6 ? 2 : 0} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-330} sun={nt ? null : [900, -740, 80]} moon={nt ? [-900, -820] : null} stars={nt} />
      <Clouds k={k} y={-960} n={4} speed={6} />
      {(o.sea ?? true) && <L p={0.35}><Sea k={k} y={-330} rows={3} gap={30} amp={4} speed={0.6} />
        {o.ships && [0, 1, 2].map((i) => <g key={'sh' + i} opacity={sail}><Dhow x={1800 - sail * 900 + i * 380} y={-330 + (i % 2) * 14} s={0.16} f={f + i * 5} seed={i + 2} crew={1} dir={-1} /></g>)}
        {o.white && [0, 1, 2].map((i) => <Gull key={'g' + i} x={-600 + i * 500 + Math.sin(f / 40 + i) * 80} y={-760 + i * 40} s={0.9} seed={i} />)}
      </L>}
      <L p={0.55}>
        {[-1500, 1500].map((x, i) => <Palm key={'p' + i} x={x} y={-80} s={1.1} seed={i + 4} dark={nt ? '#2A2440' : undefined} />)}
        <SoharFort x={o.fx ?? 0} y={-40} s={fs} f={f} flag={flag} flagUp={up} gate={gate} dark={nt ? 0.45 : 0} hit={o.hit ? clamp((f - tE) / 60) + 0.3 : 0} flash={flash * (nt ? 1 : 0.6)} white={o.white} />
        {(o.defenders ?? 0) > 0 && Array.from({ length: o.defenders }, (_, i) => <Puppet key={'df' + i} look={look(i % 3 === 0 ? 'tr' + i : 'so' + i)} pose={act(f, o.defAct ?? (i % 2 ? 'aim' : 'watch'), i, tE)} x={(o.fx ?? 0) - 560 * fs + i * (1120 * fs / Math.max(1, o.defenders - 1))} y={-40 - 420 * fs + 6} s={0.3 * fs / 0.7} frame={f + i * 4} holdR={<Musket rot={-60} s={0.9} />} />)}
        {o.lamp && <g><Puppet look={look('ahmad')} pose={{ ...EMO.determined, headTilt: Math.sin(f / 30) * 4, lhx: 80, lhy: -360, rhx: -60, rhy: -220 }} x={(o.fx ?? 0) + (o.lx ?? 160) * fs + Math.sin(f / 60) * 30} y={-40 - 420 * fs + 6} s={0.36 * fs / 0.7} frame={f} /><Glow x={(o.fx ?? 0) + (o.lx ?? 160) * fs + 30} y={-40 - 420 * fs - 120 * fs} r={260} color="#FFC060" o={0.6} /></g>}
      </L>
      <L p={0.8}><Ground y={60} color={nt ? '#5A5060' : '#C8A86E'} lip={nt ? '#7A7080' : '#E8CC90'} />
        {o.trench && <path d="M-2600,150 C-1200,130 -400,170 400,140 C1200,120 2000,160 2600,140 L2600,200 C2000,220 1200,180 400,200 C-400,230 -1200,190 -2600,210 Z" fill={nt ? '#3A3040' : '#8A6A42'} stroke={LN} strokeWidth={5} />}
        {o.camp && [-2000, -1450, 1450, 2000].map((x, i) => <g key={'t' + i}><Tent x={x} y={100} s={0.6} seed={i} lit={nt ? 1 : 0} /><Flag2 x={x + 170} y={100} h={260} f={f + i * 5} kind="pe" s={0.8} />{nt && <><Fire x={x + 270} y={150} s={0.7} f={f + i * 6} seed={i} /><Glow x={x + 270} y={110} r={300} color="#FFA040" o={0.35} /></>}</g>)}
      </L>
      <L>
        {fires.map((t, i) => <g key={'gn' + i}><FieldGun x={-900 + i * (1800 / Math.max(1, ng - 1 || 1)) - (ng === 1 ? -500 : 0)} y={170 + (i % 2) * 40} s={0.8} fire={t > 0 && t < 1 ? t : 0} roll={0} />
          {t > 0 && t < 1.6 && <g transform={`translate(${-560 + i * (1800 / Math.max(1, ng - 1 || 1))},110) scale(0.4)`}><GunSmoke x0={-300} x1={400} y={0} f={f} t={t / 1.6} seed={i + 2} /></g>}</g>)}
        {o.diggers && Array.from({ length: o.diggers }, (_, i) => <Puppet key={'dg' + i} look={look('pe' + (i + 3))} pose={act(f, 'pull', i, tE)} x={-1300 + i * 520} y={180} s={0.8} frame={f + i * 6} />)}
        {o.siege && Array.from({ length: o.siege }, (_, i) => <Puppet key={'sg' + i} look={look('pe' + i)} pose={act(f, i % 3 === 0 ? 'point' : 'guard', i, tE)} x={-1500 + i * (3000 / Math.max(1, o.siege - 1))} y={210 + (i % 2) * 40} s={0.8} frame={f + i * 5} holdR={<Musket rot={-4} s={0.9} />} />)}
        {o.cheer && Array.from({ length: 6 }, (_, i) => <Puppet key={'ch' + i} look={look(i % 3 === 1 ? 'bw' + i : 'tr' + i)} pose={act(f, 'cheer', i, 0)} x={-900 + i * 360} y={200 + (i % 2) * 30} s={0.8} frame={f + i * 5} />)}
        {cast(o, f, tE, 220, 0.9)}
      </L>
      {o.smoke && <L p={0.6}><g opacity={0.5} transform="translate(0,-200) scale(0.6)"><GunSmoke x0={-1800} x1={1800} y={0} f={f} t={0.45 + Math.sin(f / 40) * 0.05} seed={7} /></g></L>}
      {nt && <Wash color="#1a1440" o={0.24} />}
      {words(o, at)}
    </Scene>
  );
};

/** S2. on the wall walk looking out: o: k; camp (Persian tents and fires below); guns (flashes far off); who (on the walk,
 *  big); lamp (Ahmad with lantern walks along, from o.lx); sleepers n (tired men sitting against the merlons); months [a,b] count */
export const OnWall = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'night'] ?? 'night';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const fl = o.guns ? Math.max(0, ...[0, 1, 2].map((i) => { const t = fireT(f, i, 70); return t > 0 && t < 0.4 ? 1 - t / 0.4 : 0; })) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: o.cw ?? 2200, h: (o.cw ?? 2200) * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.6 : 0.45}>
      <Sky k={k} horizon={-260} sun={nt ? null : [600, -720, 70]} moon={nt ? [700, -820] : null} stars={nt} />
      <L p={0.25}><Rocks y={-260} h={220} color={nt ? '#3A3050' : '#B07A55'} seed={19} /></L>
      <L p={0.4}><Ground y={-250} color={nt ? '#4A4058' : '#C8A86E'} lip={nt ? '#5A5068' : '#E0C490'} />
        {(o.camp ?? true) && Array.from({ length: 9 }, (_, i) => { const x = -2200 + i * 550, yy = -230 + (i % 3) * 25; return <g key={'c' + i}><Tent x={x} y={yy} s={0.25} seed={i} lit={nt ? 1 : 0} />{nt && <><Fire x={x + 110} y={yy + 20} s={0.35} f={f + i * 5} seed={i} /><Glow x={x + 110} y={yy} r={160} color="#FFA040" o={0.4} /></>}</g>; })}
        {fl > 0 && <Glow x={-300} y={-240} r={900} color="#FFB050" o={0.5 * fl} />}
      </L>
      <L p={0.85}><Parapet2 y={60} dark={nt ? 0.4 : 0} lit={o.lamp ? 0.6 : 0} />
        {nt && [-1200, 1300].map((x, i) => <g key={'lt' + i}><Lantern x={x} y={-130} s={1.3} seed={i} /><Glow x={x} y={-100} r={320} color="#FFC060" o={0.35} /></g>)}
      </L>
      <L>
        {o.sleepers && Array.from({ length: o.sleepers }, (_, i) => <Puppet key={'sl' + i} look={look('so' + (i + 2))} pose={{ ...act(f, 'sit', i, 0), lids: 0.75 + Math.sin(f / 30 + i) * 0.15, headTilt: 14 + Math.sin(f / 40 + i) * 4 }} x={-1300 + i * 700} y={150} s={0.95} frame={f + i * 7} holdR={<Musket rot={30} s={0.9} />} />)}
        {o.lamp && (() => { const x = (o.lx ?? -800) + Math.min(f * 2.2, 1800); const wk = { ...EMO.determined, headTilt: Math.sin(f / 26) * 4, lhx: 90, lhy: -340, rhx: -60, rhy: -210, legL: Math.sin(f / 6) * 14, legR: -Math.sin(f / 6) * 14, bob: Math.abs(Math.sin(f / 6)) * 8 }; return <g><Puppet look={look('ahmad')} pose={wk as any} x={x} y={160} s={1.05} frame={f} /><g transform={`translate(${x + 120},${-200 + Math.sin(f / 10) * 6})`}><Lantern x={0} y={0} s={1.2} seed={5} /></g><Glow x={x + 120} y={-180} r={460} color="#FFC060" o={0.55} /></g>; })()}
        {cast(o, f, tE, 160, 1.05)}
        {o.months && (() => { const [a, b] = o.months as [number, number]; const p = clamp((f - tE) / Math.max(20, len * 0.6)); const m = Math.round(a + (b - a) * p); return <g transform="translate(900,-620)" opacity={clamp((f - tE + 10) / 10)}><rect x={-230} y={-150} width={460} height={220} rx={24} fill="#1E1A2A" stroke="#E8B84A" strokeWidth={8} /><text x={0} y={-10} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={130} fill="#FFF4DC">{m}</text><text x={0} y={50} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={44} fill="#E8B84A">{m === 1 ? 'MONTH' : 'MONTHS'}</text></g>; })()}
      </L>
      {nt && <Wash color="#1a1440" o={0.26} />}
      {words(o, at)}
    </Scene>
  );
};

/** S3. the souq: o: k; wood (firewood stacks and bundles); goods (sacks, cloth, jars); weigh (who[0] weighs at the counter);
 *  thin (few goods, empty sacks: siege days); queue n (people wait); ships (masts behind); who */
export const Souq = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.3));
  const thin = !!o.thin;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: o.cw ?? 2100, h: (o.cw ?? 2100) * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.6 : 0.45}>
      <Sky k={k} horizon={-400} sun={nt ? null : [-700, -780, 70]} moon={nt ? [700, -820] : null} stars={nt} />
      {o.ships && <L p={0.3}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-900 + i * 520},-400 L${-880 + i * 520 + Math.sin(f / 30 + i) * 6},-900`} stroke="#5A3A22" strokeWidth={14} />)}</L>}
      <L p={0.5}>
        {[-1500, -500, 500, 1500].map((x, i) => <g key={'st' + i}>
          <rect x={x - 420} y={-640} width={840} height={680} fill={nt ? '#4A3A40' : '#C9A26A'} stroke={LN} strokeWidth={5} />
          <path d={`M${x - 480},-640 L${x + 480},-640 L${x + 420},-500 L${x - 420},-500 Z`} fill={['#B5473C', '#2E5E7E', '#9A6B1F', '#2F6B55'][i]} stroke={LN} strokeWidth={5} />
          {Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${x - 480 + j * 160},-640 L${x - 420 + j * 140},-500`} stroke="#FFF4DC" strokeWidth={10} opacity={0.5} />)}
          <rect x={x - 380} y={-480} width={760} height={420} fill={nt ? '#2A1A24' : '#5A3A2A'} />
          {!thin && i % 2 === 0 && [0, 1, 2].map((j) => <rect key={'sh' + j} x={x - 340} y={-440 + j * 120} width={680} height={14} fill="#8A5A32" />)}
          {!thin && i % 2 === 0 && Array.from({ length: 6 }, (_, j) => <circle key={'jar' + j} cx={x - 280 + (j % 3) * 260} cy={-460 + Math.floor(j / 3) * 120} r={40} fill={['#C9A24A', '#B87A3A', '#7A5A9A'][j % 3]} stroke={LN} strokeWidth={4} />)}
        </g>)}
        {nt && [-1000, 1000].map((x, i) => <g key={'lt' + i}><Lantern x={x} y={-470} s={1.2} seed={i} /><Glow x={x} y={-430} r={380} color="#FFC060" o={0.35} /></g>)}
      </L>
      <L p={0.85}><Ground y={60} color={nt ? '#5A4A50' : '#D2B07A'} lip={nt ? '#7A6A70' : '#ECD0A0'} />
        {o.wood && [[-1400, 60, 1], [-1150, 60, 0.9], [-1270, -40, 0.85], [1200, 60, 1]].map(([x, y, s], i) => <Bundle key={'w' + i} x={x} y={y} s={s} />)}
        {(o.goods ?? !thin) && [[-700, 60], [-480, 60], [700, 60], [920, 60]].map(([x, y], i) => <Sack key={'s' + i} x={x} y={y} s={1.2} c={['#C9A26A', '#B8915A', '#D8B880', '#A88050'][i]} />)}
        {thin && [[-700, 60], [700, 60]].map(([x, y], i) => <Sack key={'se' + i} x={x} y={y} s={1.2} empty={0.8} />)}
        {o.weigh && <g transform="translate(0,40)"><rect x={-360} y={-120} width={720} height={130} fill="#8A5A32" stroke={LN} strokeWidth={5} /><Scale x={0} y={-120} s={0.36} tilt={Math.sin(f / 18) * 0.5} /></g>}
      </L>
      <L>
        {o.queue && Array.from({ length: o.queue }, (_, i) => <Puppet key={'q' + i} look={look(i % 3 === 1 ? 'bw' + i : 'tr' + (i + 2))} pose={act(f, i % 2 ? 'watch' : 'stand', i, 0)} x={500 + i * 260} y={170} s={0.9} frame={f + i * 6} />)}
        {cast(o, f, tE, 170)}
      </L>
      {nt && <Wash color="#1a1440" o={0.24} />}
      {words(o, at)}
    </Scene>
  );
};

/** S4. the Barka feast (Ibn Ruzayq's tale): o: k; guests n (seated around the carpet); lamps; crier (a man on the wall raises his
 *  hand on cue); fade (the scene goes to black from the cue: nothing shown); empty (dawn: the carpet left, lamps out); arrive (guests walk in) */
export const Feast = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'dusk'] ?? 'dusk';
  const nt = dark(k);
  const tE = at(tw(o.n, o.w, 0.4));
  const fade = o.fade ? clamp((f - tE - 10) / 40) : 0;
  const ng = o.empty ? 0 : (o.guests ?? 6);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 0)} vignette={0.55}>
      <Sky k={k} horizon={-300} sun={nt || k === 'dusk' ? null : [-800, -700, 70]} moon={nt ? [800, -800] : null} stars={nt} />
      <L p={0.5}><SoharFort x={0} y={-160} s={0.55} f={f} dark={nt ? 0.4 : k === 'dusk' ? 0.15 : 0} />
        {o.crier && <Puppet look={look('crier')} pose={f > tE ? act(f, 'raise', 0, 0) : act(f, 'stand', 0, 0)} x={-380} y={-160 - 420 * 0.55 + 6} s={0.28} frame={f} />}
        {[-1500, 1500].map((x, i) => <Palm key={i} x={x} y={-150} s={1.1} seed={i + 9} dark={nt ? '#2A2440' : undefined} />)}
      </L>
      <L p={0.85}><Ground y={60} color={nt ? '#5A4A50' : '#C8A06A'} lip={nt ? '#7A6A70' : '#E8C890'} />
        <path d="M-1500,120 L1500,120 L1700,330 L-1700,330 Z" fill="#8E2638" stroke={LN} strokeWidth={6} />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-1500 - i * 40},${150 + i * 38} L${1500 + i * 40},${150 + i * 38}`} stroke={i % 2 ? '#C9A24A' : '#5A1E2E'} strokeWidth={8} />)}
        {[-900, -300, 300, 900].map((x, i) => <Dish key={'d' + i} x={x} y={240} s={0.9} seed={i + 1} />)}
        {[-1200, -600, 0, 600, 1200].map((x, i) => <Lamp key={'l' + i} x={x} y={200} s={0.8} f={f} on={o.empty ? 0 : 1} seed={i} />)}
      </L>
      <L>
        {Array.from({ length: ng }, (_, i) => { const x = -1350 + i * (2700 / Math.max(1, ng - 1)); const walkIn = o.arrive ? Math.max(0, 600 - f * 6) : 0; return <Puppet key={'gs' + i} look={look(i % 2 ? 'pe' + i : 'so' + i)} pose={o.arrive && walkIn > 0 ? { ...EMO.warm, legL: Math.sin(f / 6 + i) * 14, legR: -Math.sin(f / 6 + i) * 14 } as any : { ...act(f, 'sit', i, 0), ...(i % 2 ? EMO.happy : EMO.warm), talk: (Math.floor(f / 20) + i) % 3 === 0 ? 1 : 0, ...G.clasp }} x={x - walkIn} y={110} s={0.8} frame={f + i * 6} />; })}
        {cast(o, f, tE, 120, 0.9)}
      </L>
      {nt && <Wash color="#1a1440" o={0.26} />}
      {fade > 0 && <Wash color="#000000" o={fade} mode="normal" />}
      {words(o, at)}
    </Scene>
  );
};

/** S5. objects on a table: o: kind 'scale' (l, r labels; tilt -1..1 or 'level' on cue) | 'scroll' (an agreement unrolls on cue,
 *  seal) | 'paths' (two arrows: l, r) | 'names' (a board: names[], crossed one by one from cue) | 'tree' (a family tree grows) |
 *  'letter' (sealed letter) | 'treasure' (open chests) | 'bill' (torn in two on cue) | 'book' | 'chest' (empty) ; bg */
export const Things = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const rev = clamp((f - tE) / 24);
  const kind = o.kind ?? 'scale';
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: o.cw ?? 1900, h: (o.cw ?? 1900) * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1E24'} /><Glow x={0} y={-450} r={900} color="#FFD08A" o={0.22 + Math.sin(f / 20) * 0.03} /></L>
      <L p={0.8}><rect x={-2600} y={60} width={5200} height={1200} fill="#5A3A22" /><path d="M-2600,60 H2600" stroke="#8A5A32" strokeWidth={16} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-2600,${120 + i * 70} C-800,${110 + i * 70} 800,${135 + i * 70} 2600,${120 + i * 70}`} stroke="#4A2E1A" strokeWidth={6} />)}</L>
      <L>
        {kind === 'scale' && <Scale x={0} y={80} s={0.95} tilt={o.tilt === 'level' ? (1 - rev) * 0.8 * Math.cos(f / 12) : o.tilt === 'swing' ? Math.sin(f / 14) * 0.8 : (o.tilt ?? 0) * (0.6 + 0.4 * rev) + Math.sin(f / 20) * 0.08} l={o.l} r={o.r} lo={clamp((f - at(tw(o.n, o.lw, 0.2))) / 10)} ro={clamp((f - at(tw(o.n, o.rw, 0.5))) / 10)} />}
        {kind === 'scroll' && <g><rect x={-560} y={-640} width={1120} height={60 + 640 * E.soft(clamp(0.15 + rev))} fill="#F2E2B8" stroke={LN} strokeWidth={6} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M-460,${-540 + i * 80} H${300 + rnd(i) * 120}`} stroke="#6A4A2A" strokeWidth={10} opacity={clamp(rev * 8 - i)} />)}<ellipse cx={-620} cy={-640} rx={60} ry={70} fill="#C9A26A" stroke={LN} strokeWidth={5} /><ellipse cx={620} cy={-640} rx={60} ry={70} fill="#C9A26A" stroke={LN} strokeWidth={5} />{rev > 0.8 && <g transform={`translate(320,-120) scale(${E.back(clamp((rev - 0.8) * 5))})`}><circle r={90} fill="#B5302E" stroke={LN} strokeWidth={5} /><circle r={55} fill="none" stroke="#7A1A1A" strokeWidth={8} /></g>}</g>}
        {kind === 'paths' && <g><rect x={-900} y={-600} width={1800} height={640} fill="#E8D4A6" stroke={LN} strokeWidth={6} /><rect x={-80} y={-340} width={160} height={200} fill="#C4A878" stroke={LN} strokeWidth={5} /><path d="M-80,-140 L-80,-260 Q0,-330 80,-260 L80,-140" fill="#2a1420" />
          {[-1, 1].map((d, i) => <g key={d} opacity={clamp((f - at(tw(o.n, i ? o.rw : o.lw, 0.3 + i * 0.3))) / 12)}><path d={`M${d * 120},-240 C${d * 300},-260 ${d * 450},-400 ${d * 640},-420`} stroke={d < 0 ? '#2E7D4F' : '#B5302E'} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M${d * 640},-420 l${-d * 70},-30 l${d * 10},70 Z`} fill={d < 0 ? '#2E7D4F' : '#B5302E'} /><rect x={d * 640 - 260} y={-560} width={520} height={100} rx={14} fill="#FFF4DC" stroke={LN} strokeWidth={5} /><text x={d * 640} y={-492} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={46} fill="#2a1420">{d < 0 ? o.l : o.r}</text></g>)}</g>}
        {kind === 'names' && <g><rect x={-700} y={-720} width={1400} height={720} fill="#2E3A30" stroke="#8A5A32" strokeWidth={24} />{(o.names ?? []).map((nm: string, i: number) => { const x0 = at(tw(o.n, o.w, 0.2)) + i * 22; const cr = i < (o.names.length - 1) ? clamp((f - x0 - 18) / 10) : 0; return <g key={i} opacity={clamp((f - x0) / 8)}><text x={0} y={-520 + i * 190} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={80} fill="#F2EEE4">{nm}</text>{cr > 0 && <path d={`M-420,${-545 + i * 190} L${-420 + 840 * cr},${-545 + i * 190}`} stroke="#D7263D" strokeWidth={16} strokeLinecap="round" />}</g>; })}</g>}
        {kind === 'tree' && <g>{(() => { const g = clamp((f - tE + 10) / Math.max(30, len * 0.6)); const br = (x1: number, y1: number, x2: number, y2: number, t: number) => <path d={`M${x1},${y1} C${x1},${(y1 + y2) / 2} ${x2},${(y1 + y2) / 2} ${x2},${y2}`} stroke="#6A4A2A" strokeWidth={18} fill="none" pathLength={1000} strokeDasharray={`${clamp(t) * 1000} 1000`} />;
          const box = (x: number, y: number, t: string, a: number) => <g opacity={clamp(a)} transform={`translate(${x},${y})`}><rect x={-260} y={-60} width={520} height={110} rx={18} fill="#FFF4DC" stroke={LN} strokeWidth={5} /><text x={0} y={16} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={48} fill="#2a1420">{t}</text></g>;
          return <>{box(0, -700, o.root ?? 'AHMAD BIN SAID', 1)}{br(0, -640, -560, -340, g * 3)}{br(0, -640, 560, -340, g * 3 - 0.3)}{box(-560, -280, o.a ?? 'OMAN', g * 3 - 0.8)}{box(560, -280, o.b ?? 'ZANZIBAR', g * 3 - 1.1)}{br(-560, -220, -560, -40, g * 3 - 1.4)}{box(-560, 0, o.c ?? 'TODAY', g * 3 - 1.8)}</>; })()}</g>}
        {kind === 'letter' && <g transform={`translate(0,${-40 + Math.sin(f / 30) * 6})`}><Sheet x={0} y={-80} s={0.9} rot={-4} head={o.head ?? ''} seal seed={3} /></g>}
        {kind === 'treasure' && [[-560, 0, 1.6], [0, 30, 1.9], [560, 0, 1.6]].map(([x, y, s], i) => <g key={i}><CoinChest x={x} y={y} s={s} f={f + i * 7} open={clamp(rev * 1.5 - i * 0.2)} />{[0, 1, 2].map((j) => <circle key={j} cx={x - 60 + j * 60} cy={-200 + Math.sin(f / 10 + i + j) * 20} r={10} fill="#FFF4DC" opacity={(Math.sin(f / 6 + j * 2 + i) + 1) / 2} />)}</g>)}
        {kind === 'bill' && <g>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * rev * 220},${rev * 60}) rotate(${d * rev * 14})`}><path d={d < 0 ? 'M-420,-620 L0,-620 L-30,-480 L20,-360 L-20,-220 L10,-60 L-420,-60 Z' : 'M0,-620 L420,-620 L420,-60 L10,-60 L-20,-220 L20,-360 L-30,-480 Z'} fill="#F2E2B8" stroke={LN} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${d < 0 ? -360 : 60},${-540 + i * 100} h${260}`} stroke="#6A4A2A" strokeWidth={10} />)}</g>)}</g>}
        {kind === 'book' && <Book x={0} y={-60} s={1.05} f={f} hi={rev} />}
        {kind === 'chest' && <g transform={`rotate(${Math.sin(f / 30) * 1.5} 0 0)`}><path d="M-460,40 L-420,-300 L420,-300 L460,40 Z" fill="#7A4A2A" stroke={LN} strokeWidth={6} /><path d="M-400,-280 L400,-280 L380,-80 L-380,-80 Z" fill="#1E1218" /><path d="M-420,-300 L-380,-620 L420,-620 L420,-300" fill="#8A5A32" stroke={LN} strokeWidth={6} /><rect x={-60} y={-200} width={120} height={90} fill="#C9A24A" stroke={LN} strokeWidth={5} opacity={0.4} />{[-620, 620].map((x, i) => <Sack key={i} x={x} y={40} s={1.6} empty={0.85} />)}</g>}
        {kind === 'scale' && o.who && cast(o, f, tE, 160)}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- the map ----------
Object.assign(GPINS, {
  rak: [650, 60, 'JULFAR'], bandar: [940, -150, 'BANDAR ABBAS'], barka: [1380, 470, 'BARKA'], muttrah: [1440, 610, 'MUTTRAH'], rustaq: [1230, 650, 'RUSTAQ'],
  hazm: [1180, 520, 'AL HAZM'], adam: [1520, 900, 'ADAM'], jabrin: [1320, 790, 'JABRIN'], isfahan: [-450, -1400, 'ISFAHAN'], delhi: [1900, -1300, 'DELHI'],
});
Object.assign(GMAPF, { oman: [1250, 450], persia2: [200, -750], wide: [300, -300], gulf2: [900, 200] });
const MROUTES: Record<string, [string, string]> = {
  exp37: ['M940,-150 C900,-60 780,20 660,60', '#2E7D4F'],
  march: ['M660,70 C800,120 1000,250 1180,355', '#2E7D4F'],
  reinf: ['M940,-140 C1050,40 1150,200 1190,345', '#2E7D4F'],
  delhi: ['M-450,-1400 C400,-1700 1300,-1600 1900,-1300', '#B5302E'],
  home: ['M-80,-760 C300,-500 700,-260 940,-150', '#2E7D4F'],
};
/** S6. the Oman map: o: focus (oman|persia2|wide|gulf2|all|...), zoom, pins [], routes {key: 'draw'|n} (this film's: exp37, march,
 *  reinf, delhi, home; and GulfMap's fleet), persia ('grow'|n), split (Oman in two colours, on cue), red (pins in red ring), stop */
export const OMap = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const fc = GMAPF[o.focus ?? 'oman'] ?? [0, 0];
  const zoom = o.zoom ?? 2400;
  const ts = zoom / 2600;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = v === 'draw' ? clamp((f - tE) / Math.max(20, len * 0.7)) : (v as number); });
  const persia = o.persia === 'grow' ? clamp((f - tE) / 40) : (o.persia ?? 0);
  const split = o.split === 'cue' ? clamp((f - tE - 6) / 24) : (o.split ?? 0);
  return (
    <Scene cam={move(f, len, { x: fc[0], y: fc[1], w: zoom, h: zoom * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><GulfMap f={f} ts={ts} pins={{}} routes={{ fleet: routes.fleet ?? 0 }} persia={persia} />
        {split > 0 && <g opacity={0.55 * split}><path d="M700,120 L1180,350 L1300,420 L1200,1500 L500,1500 Z" fill="#B5302E" /><path d="M1300,420 L1500,520 L1700,700 L2000,900 L2600,1000 L2600,1500 L1200,1500 Z" fill="#F4F0E6" /><path d="M1300,420 L1200,1500" stroke="#2a1420" strokeWidth={12 * ts} strokeDasharray={`${40 * ts} ${30 * ts}`} /></g>}
        {Object.entries(MROUTES).map(([key, [d, col]]) => routes[key] > 0 ? <path key={key} d={d} fill="none" stroke={col} strokeWidth={14 * ts} strokeLinecap="round" pathLength={1000} strokeDasharray={`${clamp(routes[key]) * 1000} 1000`} /> : null)}
        {Object.entries(pins).map(([key, v]) => { const p = GPINS[key]; if (!p || v <= 0) return null; const persianSide = ['shiraz', 'bushehr', 'bandar', 'isfahan'].includes(key); return (
          <g key={key} transform={`translate(${p[0]},${p[1]}) scale(${v * ts})`}>
            <circle cx={0} cy={0} r={30} fill={persianSide ? '#2E7D4F' : key === 'delhi' ? '#B5302E' : '#C8102E'} stroke="#FFF4DC" strokeWidth={8} />
            {(o.ring ?? []).includes(key) && <circle cx={0} cy={0} r={70 + Math.sin(f / 6) * 8} fill="none" stroke="#FFD24A" strokeWidth={10} />}
            <text x={0} y={-56} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={64} fill="#2a1420" stroke="#FFF4DC" strokeWidth={10} paintOrder="stroke">{p[2]}</text>
          </g>); })}
        {o.ship && (() => { const [rk, mode] = o.ship as [string, string]; const p = mode === 'go' ? clamp((f - tE) / Math.max(20, len * 0.7)) : 1; const d = MROUTES[rk]?.[0]; if (!d) return null; const nums = d.match(/-?\d+/g)!.map(Number); const x0 = nums[0], y0 = nums[1], x1 = nums[nums.length - 2], y1 = nums[nums.length - 1]; return <Dhow x={x0 + (x1 - x0) * p} y={y0 + (y1 - y0) * p} s={0.18 * ts} f={f} crew={0} dir={x1 > x0 ? 1 : -1} />; })()}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- title ----------
export const STitle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#1A1220" /><Glow x={0} y={-320} r={700 + Math.sin(f / 15) * 40} color="#C8642E" o={0.35} /></L>
      <L p={0.7}><g opacity={0.45}><SoharFort x={0} y={420} s={0.8} f={f} dark={0.55} /></g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={170} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'صحار 1743'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={84} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'SOHAR · 1743'}</text>
      </L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};
