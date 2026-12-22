// Al Wajbah 1893: this story's own sets, in the kit's manner (dark outline, flat fill, one darker side, one light edge).
// Al Wajbah fort (two round towers with pointed balconies, two square towers, a gate), the Al Bidda garrison fort with
// the Ottoman flag, camels and horses with riders, a well with its rope (cut on cue), water skins, a chest of gold
// liras, a white cloth on a lance, and the Gulf map (Qatar, Basra, Kuwait, Al Ahsa, Al Bidda, Al Wajbah, Al Shaqab).
import React from 'react';
import { clamp, mix, rnd } from '../engine/core';
import { Look, Puppet } from '../engine/Puppet';
import { EMO, G } from '../engine/acting';
import { LN } from './gulfkit';
import { ZFlag } from './zzkit';

const dk = (c: string, k = 0.28) => mix(c, '#24093f', k);
const lt = (c: string, k = 0.32) => mix(c, '#fff8ea', k);
const STONE = '#D2AE7E';

const cren = (x0: number, x1: number, yy: number, c: string) => Array.from({ length: Math.floor((x1 - x0) / 46) }, (_, i) => <path key={i} d={`M${x0 + i * 46 + 8},${yy} l0,-24 l15,-14 l15,14 l0,24 Z`} fill={c} stroke={LN} strokeWidth={3} />);

/** Al Wajbah fort, base on y: a long wall with a gate, a round tower with a pointed balcony at each end of the front
 *  (north-west and south-east), and two square towers behind. dark 0..1 for dusk/night; flag: a red banner. */
export const WFort: React.FC<{ x: number; y: number; s?: number; f?: number; dark?: number; gate?: number; flag?: boolean; today?: boolean }> = ({ x, y, s = 1, f = 0, dark = 0, gate = 0, flag = false, today }) => {
  const c = mix(today ? '#E2C08E' : STONE, '#1a0f2e', dark * 0.7), sd = dk(c), li = lt(c);
  const round = (tx: number, h: number) => <g transform={`translate(${tx},0)`}>
    <path d={`M-120,0 L-110,${-h} L110,${-h} L120,0 Z`} fill={c} stroke={LN} strokeWidth={6} />
    <path d={`M40,0 L46,${-h} L110,${-h} L120,0 Z`} fill={sd} />
    <path d={`M-140,${-h} L140,${-h} L120,${-h - 50} L-120,${-h - 50} Z`} fill={li} stroke={LN} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-120 + i * 40},${-h - 50} l20,-46 l20,46 Z`} fill={c} stroke={LN} strokeWidth={3} />)}
    {[-h * 0.42, -h * 0.72].map((yy, i) => <rect key={i} x={-12} y={yy} width={24} height={60} rx={10} fill="#3A2A1A" />)}
    {Array.from({ length: 4 }, (_, i) => <path key={'g' + i} d={`M${-90 + i * 60},${-h + 8} l0,22`} stroke={LN} strokeWidth={6} />)}
  </g>;
  const square = (tx: number, h: number) => <g transform={`translate(${tx},0)`}>
    <rect x={-100} y={-h} width={200} height={h} fill={c} stroke={LN} strokeWidth={6} /><rect x={50} y={-h} width={50} height={h} fill={sd} />
    {cren(-100, 100, -h, c)}<rect x={-14} y={-h * 0.7} width={28} height={56} fill="#3A2A1A" />
  </g>;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {square(-420, 560)}{square(460, 540)}
      <rect x={-640} y={-360} width={1280} height={360} fill={c} stroke={LN} strokeWidth={6} />
      <rect x={-640} y={-360} width={1280} height={40} fill={li} opacity={0.6} />
      {cren(-640, 640, -360, c)}
      {Array.from({ length: 9 }, (_, i) => <path key={'sp' + i} d={`M${-560 + i * 140},-330 l0,26`} stroke={LN} strokeWidth={6} />)}
      <path d="M-110,0 L-110,-220 Q0,-300 110,-220 L110,0 Z" fill="#5A3A22" stroke={LN} strokeWidth={6} />
      <g transform={`translate(-110,0) scale(${1 - gate * 0.7},1)`}><path d="M0,0 L0,-220 Q55,-262 110,-262 L110,0 Z" fill="#7A4E2E" stroke={LN} strokeWidth={4} />{[40, 80].map((bx) => <rect key={bx} x={bx} y={-200} width={10} height={180} fill="#4A2E1A" />)}</g>
      <g transform="translate(110,0) scale(-1,1)"><g transform={`scale(${1 - gate * 0.7},1)`}><path d="M0,0 L0,-220 Q55,-262 110,-262 L110,0 Z" fill="#7A4E2E" stroke={LN} strokeWidth={4} /></g></g>
      {round(-640, 620)}{round(640, 600)}
      {flag && <ZFlag x={-640} y={-670} h={300} f={f} kind="zz" />}
      {dark > 0.4 && [-300, 300].map((wx, i) => <rect key={i} x={wx} y={-260} width={30} height={50} fill="#FFD98A" opacity={0.7} />)}
    </g>
  );
};

/** the Al Bidda garrison fort: square walls and a tall corner tower flying the Ottoman flag. hit 0..1 dust; ring: water skins on the wall */
export const BFort: React.FC<{ x: number; y: number; s?: number; f: number; dark?: number; flag?: boolean; white?: number }> = ({ x, y, s = 1, f, dark = 0, flag = true, white = 0 }) => {
  const c = mix('#CDA676', '#1a0f2e', dark * 0.7), sd = dk(c), li = lt(c);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-520} y={-400} width={1040} height={400} fill={c} stroke={LN} strokeWidth={6} /><rect x={400} y={-400} width={120} height={400} fill={sd} />
      <path d="M-520,-400 L520,-400" stroke={li} strokeWidth={8} />{cren(-520, 520, -400, c)}
      <g transform="translate(-520,0)"><rect x={-140} y={-700} width={280} height={700} fill={c} stroke={LN} strokeWidth={6} /><rect x={70} y={-700} width={70} height={700} fill={sd} />{cren(-140, 140, -700, c)}<rect x={-16} y={-560} width={32} height={70} fill="#3A2A1A" /></g>
      <path d="M-90,0 L-90,-210 Q0,-280 90,-210 L90,0 Z" fill="#4A3020" stroke={LN} strokeWidth={5} />
      {[-300, 200].map((wx, i) => <rect key={i} x={wx} y={-320} width={24} height={60} fill="#3A2A1A" />)}
      {flag && <ZFlag x={-520} y={-730} h={320} f={f} kind="ot" s={1.2} />}
      {white > 0.01 && <g opacity={clamp(white * 2)} transform={`translate(300,-430)`}><rect x={-6} y={-300} width={12} height={300} fill="#7A5A3A" stroke={LN} strokeWidth={3} /><path d={`M6,-300 Q60,${-290 + Math.sin(f / 5) * 12} 130,-300 L130,-210 Q60,${-200 + Math.sin(f / 5 + 1) * 12} 6,-210 Z`} fill="#F7F3EA" stroke={LN} strokeWidth={3} /></g>}
    </g>
  );
};

/** a camel (from the Daw al-Du'ayd'a kit) */
export const Camel: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; seed?: number; walk?: boolean; dark?: number }> = ({ x, y, s = 1, f, dir = 1, seed = 1, walk = false, dark = 0 }) => {
  const c = mix(seed % 3 === 0 ? '#EAD9B8' : '#C99A62', '#1a0f2e', dark), cd = dk(c, 0.28);
  const ph = walk ? f / 9 + seed : seed;
  const leg = (lx: number, k: number) => { const sw = walk ? Math.sin(ph + k) * 22 : 0; return <path key={lx} d={`M${lx},-210 L${lx + sw},-100 L${lx + sw * 0.6},0`} stroke={k % 2 ? cd : c} strokeWidth={22} strokeLinecap="round" fill="none" />; };
  const head = Math.sin(f / 30 + seed) * 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      {leg(-90, 0)}{leg(-60, Math.PI)}{leg(80, Math.PI)}{leg(110, 0)}
      <path d="M-140,-210 C-150,-300 -60,-330 -20,-380 C20,-330 110,-320 150,-260 C170,-230 160,-200 140,-190 L-120,-190 Z" fill={c} stroke={LN} strokeWidth={4} />
      <path d="M-20,-380 C20,-330 110,-320 150,-260 C120,-300 40,-320 -20,-380 Z" fill={lt(c, 0.25)} />
      <path d={`M140,-250 C190,-280 200,-360 210,-${420 + head} L250,-${430 + head} C270,-${425 + head} 280,-${405 + head} 260,-${395 + head} L230,-${390 + head} C220,-330 210,-260 160,-210 Z`} fill={c} stroke={LN} strokeWidth={4} />
      <circle cx={240} cy={-418 - head} r={6} fill={LN} />
      <path d="M-60,-330 L60,-330 L50,-280 L-50,-280 Z" fill="#8E2638" stroke={LN} strokeWidth={3} />
      <path d="M-140,-200 C-170,-180 -175,-140 -165,-110" stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** an Arabian horse in the same manner (no hump, arched neck, long tail) */
export const Horse: React.FC<{ x: number; y: number; s?: number; f: number; dir?: 1 | -1; seed?: number; walk?: boolean; dark?: number; run?: boolean }> = ({ x, y, s = 1, f, dir = 1, seed = 1, walk = false, dark = 0, run }) => {
  const c = mix(['#8A4E2E', '#5A3A2A', '#D8CBB4', '#A0643A'][seed % 4], '#1a0f2e', dark), cd = dk(c, 0.3), mane = seed % 4 === 2 ? '#B8AE9A' : '#2A1A14';
  const sp = run ? 4.5 : 9; const ph = walk || run ? f / sp + seed : seed; const amp = run ? 34 : 18;
  const leg = (lx: number, k: number) => { const sw = walk || run ? Math.sin(ph + k) * amp : 0; return <path key={lx} d={`M${lx},-190 L${lx + sw},-95 L${lx + sw * 0.5},0`} stroke={k % 2 ? cd : c} strokeWidth={18} strokeLinecap="round" fill="none" />; };
  const bob = run ? Math.abs(Math.sin(ph)) * 14 : 0, nod = Math.sin(f / 20 + seed) * 5 + (run ? Math.sin(ph) * 8 : 0);
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`}>
      {leg(-100, 0)}{leg(-70, Math.PI)}{leg(90, Math.PI)}{leg(120, 0)}
      <path d={`M-140,-250 C-200,-240 ${-230 + Math.sin(f / 8) * 10},-170 ${-210 + Math.sin(f / 7) * 14},-110`} stroke={mane} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M-150,-200 C-160,-270 -100,-290 0,-285 C80,-285 140,-280 160,-240 C170,-210 150,-180 120,-175 L-120,-175 Z" fill={c} stroke={LN} strokeWidth={4} />
      <path d="M-120,-280 C-40,-292 60,-292 140,-270 C60,-280 -40,-282 -120,-280 Z" fill={lt(c, 0.3)} />
      <g transform={`rotate(${nod} 140 -250)`}>
        <path d="M120,-230 C150,-300 170,-350 200,-390 L270,-330 C250,-320 230,-310 215,-300 C200,-260 180,-220 160,-200 Z" fill={c} stroke={LN} strokeWidth={4} />
        <path d="M120,-240 C140,-300 160,-350 190,-392" stroke={mane} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M198,-392 l6,-30 l14,26 Z" fill={c} stroke={LN} strokeWidth={3} />
        <circle cx={222} cy={-366} r={6} fill={LN} />
      </g>
      <path d="M-50,-290 L60,-290 L55,-250 L-45,-250 Z" fill="#2E4A6E" stroke={LN} strokeWidth={3} />
    </g>
  );
};

/** a rider on a camel or horse: the beast first, the rider seated on top (legs hidden by the saddle cloth) */
export const Rider: React.FC<{ x: number; y: number; s?: number; f: number; look: Look; mount?: 'camel' | 'horse'; dir?: 1 | -1; seed?: number; walk?: boolean; run?: boolean; dark?: number; gun?: React.ReactNode; raise?: boolean; pose?: any }> = ({ x, y, s = 1, f, look, mount = 'camel', dir = 1, seed = 1, walk, run, dark = 0, gun, raise, pose }) => {
  const seatY = mount === 'camel' ? -300 : -250, seatX = mount === 'camel' ? -10 : -10;
  const bob = run ? Math.abs(Math.sin(f / 4.5 + seed)) * 14 : walk ? Math.abs(Math.sin(f / 9 + seed)) * 6 : 0;
  const p = pose ?? (raise ? { ...EMO.determined, browIn: 7, open: 0.4, lhx: 40, lhy: -260, rhx: 60, rhy: -470 + Math.sin(f / 5 + seed) * 16 } : { ...EMO.determined, headTilt: Math.sin(f / 25 + seed) * 4, lhx: 50, lhy: -240, rhx: 70, rhy: -260 });
  return (
    <g>
      {mount === 'camel' ? <Camel x={x} y={y} s={s} f={f} dir={dir} seed={seed} walk={walk || run} dark={dark} /> : <Horse x={x} y={y} s={s} f={f} dir={dir} seed={seed} walk={walk} run={run} dark={dark} />}
      <g transform={`translate(${x + seatX * s * dir},${y + (seatY - bob) * s})`}><Puppet look={look} pose={{ ...p, turn: dir > 0 ? 0.3 : -0.3 }} x={0} y={170} s={0.72 * s} frame={f + seed * 7} holdR={gun} tint={dark > 0.3 ? '#1A1440' : undefined} tintK={dark > 0.3 ? 0.35 : undefined} /></g>
      <path d={`M${x - 70 * s * dir},${y + (seatY + 40 - bob) * s} L${x + 60 * s * dir},${y + (seatY + 40 - bob) * s} L${x + 50 * s * dir},${y + (seatY + 110 - bob) * s} L${x - 60 * s * dir},${y + (seatY + 110 - bob) * s} Z`} fill={mount === 'camel' ? '#8E2638' : '#2E4A6E'} stroke={LN} strokeWidth={3} />
    </g>
  );
};

/** a long rifle of the 1890s held at the hand (0,0) */
export const Rifle: React.FC<{ rot?: number; s?: number; flash?: number }> = ({ rot = -10, s = 1, flash = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-30,30 L-10,-10 L10,-6 L0,40 Z" fill="#6A4A2A" stroke={LN} strokeWidth={3} />
    <rect x={-4} y={-300} width={10} height={300} fill="#3A3A42" stroke={LN} strokeWidth={2} />
    <rect x={-8} y={-120} width={16} height={140} fill="#7A5232" stroke={LN} strokeWidth={2} />
    {flash > 0 && <><circle cx={1} cy={-318} r={22 + flash * 26} fill="#FFE9A0" opacity={flash} /><circle cx={1} cy={-318} r={10 + flash * 10} fill="#FFFFFF" opacity={flash} /></>}
  </g>
);

/** a stone well with a wooden frame, a pulley and a rope; cut 0..1 snaps the rope and the bucket drops */
export const Well: React.FC<{ x: number; y: number; s?: number; f: number; cut?: number }> = ({ x, y, s = 1, f, cut = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-60} y={-420} width={20} height={420} fill="#7A5A3A" stroke={LN} strokeWidth={4} /><rect x={40} y={-420} width={20} height={420} fill="#7A5A3A" stroke={LN} strokeWidth={4} />
    <rect x={-80} y={-440} width={160} height={24} fill="#5A3A22" stroke={LN} strokeWidth={4} /><circle cx={0} cy={-405} r={26} fill="#8A6A4A" stroke={LN} strokeWidth={4} />
    <path d="M-180,0 L-170,-150 L170,-150 L180,0 Z" fill={STONE} stroke={LN} strokeWidth={6} /><path d="M80,0 L90,-150 L170,-150 L180,0 Z" fill={dk(STONE)} />
    <ellipse cx={0} cy={-150} rx={170} ry={30} fill="#3A3040" stroke={LN} strokeWidth={4} />
    <path d={`M0,-405 L0,${-260 + Math.sin(f / 20) * 6}`} stroke="#C9A46A" strokeWidth={6} strokeDasharray={cut > 0.05 ? '120 1000' : undefined} />
    <g transform={`translate(0,${-260 + Math.sin(f / 20) * 6 + cut * cut * 200})`} opacity={1 - clamp((cut - 0.6) / 0.4)}><path d="M-40,0 L-30,70 L30,70 L40,0 Z" fill="#8A5A2A" stroke={LN} strokeWidth={4} /></g>
    {cut > 0.02 && <g transform={`translate(${-120 - cut * 60},${-300})`}><path d="M0,0 l40,-60" stroke="#C9A46A" strokeWidth={6} /></g>}
  </g>
);

/** a goat-skin water bag; full 0..1 */
export const Skin: React.FC<{ x: number; y: number; s?: number; full?: number; rot?: number }> = ({ x, y, s = 1, full = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M-60,-20 C${-90 - full * 30},40 ${-70 - full * 20},${110 + full * 20} 0,${110 + full * 20} C${70 + full * 20},${110 + full * 20} ${90 + full * 30},40 60,-20 Z`} fill={mix('#8A5A3A', '#5A3A26', 1 - full)} stroke={LN} strokeWidth={4} />
    <path d="M-20,-20 L-14,-60 L14,-60 L20,-20 Z" fill="#6A4A2A" stroke={LN} strokeWidth={3} />
  </g>
);

/** an open chest of gold coins; n 0..1 how full */
export const Chest: React.FC<{ x: number; y: number; s?: number; f: number; n?: number }> = ({ x, y, s = 1, f, n = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-300,-40 L-300,-300 Q0,-420 300,-300 L300,-40 Z" fill="#6A3A22" stroke={LN} strokeWidth={6} transform="translate(0,-160) rotate(-8 -300 -40)" />
    <rect x={-300} y={-200} width={600} height={240} fill="#7A4A2A" stroke={LN} strokeWidth={6} /><rect x={-300} y={-120} width={600} height={30} fill="#C9A24A" stroke={LN} strokeWidth={3} />
    {Array.from({ length: Math.round(24 * n) }, (_, i) => <ellipse key={i} cx={-250 + (i % 8) * 70 + rnd(i) * 20} cy={-200 - Math.floor(i / 8) * 30 + rnd(i + 9) * 10} rx={34} ry={14} fill={i % 3 ? '#F2C14E' : '#E8B84A'} stroke={LN} strokeWidth={3} />)}
    {Array.from({ length: 3 }, (_, i) => { const ph = (f / 30 + i / 3) % 1; return <path key={'g' + i} d={`M${-180 + i * 170},${-280} l10,-24 l10,24 l-10,24 Z`} fill="#FFF6D8" opacity={Math.sin(ph * Math.PI)} />; })}
  </g>
);

// ---------- the Gulf map ----------
// x = (lon - 50) * 400, y = -(lat - 26) * 400
const ARABIA = 'M-3200,-1800 L-880,-1800 L-600,-1560 L-760,-1400 L-808,-1348 L-700,-1250 L-560,-960 L-250,-560 L-140,-400 L60,-260 L40,-160 L80,140 L240,380 L320,500 L312,228 L412,8 L488,-60 L600,128 L612,284 L620,404 L532,560 L800,780 L1200,720 L1748,620 L2120,300 L2380,80 L2520,-140 L2620,-40 L2700,240 L3200,900 L3200,2400 L-3200,2400 Z';
const IRAN = 'M-3200,-2600 L3200,-2600 L3200,-600 L2520,-480 L2000,-560 L1000,-600 L600,-900 L320,-1180 L0,-1350 L-400,-1500 L-600,-1560 L-880,-1800 L-3200,-1800 Z';
const QATAR = 'M320,500 L312,228 L412,8 L488,-60 L600,128 L612,284 L620,404 L532,560 Z';
export const QPINS: Record<string, [number, number, string, number?]> = {
  basra: [-880, -1800, 'BASRA'], kuwait: [-808, -1348, 'KUWAIT'], ahsa: [-160, 248, 'AL AHSA (HOFUF)'], bahrain: [215, -20, 'BAHRAIN'],
  bidda: [612, 284, 'AL BIDDA (DOHA)'], wajbah: [552, 290, 'AL WAJBAH', -1], daayen: [586, 196, 'AL DAAYEN'], shaqab: [574, 262, 'AL SHAQAB', -1], lusail: [602, 222, 'LUSAIL'],
  rayyan: [560, 284, 'AL RAYYAN', -1],
};
const ROUTES: Record<string, [number, number][]> = {
  sea: [[-880, -1800], [-600, -1560], [-300, -1100], [200, -700], [560, -300], [700, 100], [640, 284]],
  kuwait: [[-808, -1348], [-600, -900], [-300, -400], [150, 0], [420, 200], [552, 290]],
  hofuf: [[612, 284], [450, 360], [200, 330], [-160, 248]],
  ahsa: [[-160, 248], [150, 270], [400, 280], [600, 280]],
  inland: [[612, 284], [586, 196], [552, 290]],
  column: [[612, 284], [580, 288], [552, 290]],
  back: [[552, 290], [574, 270], [612, 284]],
  istanbul: [[612, 284], [0, -800], [-1400, -1700], [-2800, -2300]],
};
const pathOf = (pts: [number, number][]) => 'M' + pts.map((p) => p.join(',')).join(' L');
const lenOf = (pts: [number, number][]) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

/** the Gulf map. q 0..1 lights Qatar; pins {k: 0..1}; routes {k: 0..1 drawn}; cut: a red X on the Kuwait route; ts: label scale (smaller when zoomed in) */
export const QMap: React.FC<{ f: number; q?: number; pins?: Record<string, number>; routes?: Record<string, number>; cut?: number; ts?: number; labels?: boolean }> = ({ f, q = 0, pins = {}, routes = {}, cut = 0, ts = 1, labels = true }) => (
  <g>
    <rect x={-3200} y={-2600} width={6400} height={5000} fill="#3FA0B0" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M-3200,${-2400 + i * 300} C-1000,${-2380 + i * 300 + Math.sin(f / 40 + i) * 16} 1000,${-2420 + i * 300} 3200,${-2400 + i * 300}`} stroke="#5AB4C2" strokeWidth={10} fill="none" opacity={0.5} />)}
    <path d={IRAN} fill="#C9A878" stroke={LN} strokeWidth={6} />
    <path d={ARABIA} fill="#E6C998" stroke={LN} strokeWidth={6} />
    <ellipse cx={215} cy={-20} rx={40} ry={70} fill="#E6C998" stroke={LN} strokeWidth={5} />
    <path d={QATAR} fill={mix('#E6C998', '#8E2638', q * 0.75)} stroke={LN} strokeWidth={6} />
    {q > 0 && <path d={QATAR} fill="none" stroke="#FFF2C8" strokeWidth={14} opacity={q * (0.5 + Math.sin(f / 8) * 0.3)} />}
    {labels && <g fontFamily="Alfa Slab One" fill="#5A3A22" opacity={0.75}>
      <text x={-1400} y={-600} fontSize={120}>ARABIA</text><text x={600} y={-1500} fontSize={110}>PERSIA</text><text x={600} y={-2000} fontSize={80} opacity={0.6}>GULF</text>
      <text x={-200} y={-900} fontSize={90} fill="#1E5A66">THE GULF</text>
    </g>}
    {Object.entries(routes).map(([k, v]) => { const pts = ROUTES[k]; if (!pts || v <= 0) return null; const L = lenOf(pts); return <path key={k} d={pathOf(pts)} stroke={k === 'kuwait' ? '#3A3040' : '#C8102E'} strokeWidth={k === 'column' || k === 'back' || k === 'inland' ? 6 * ts : 16 * ts} fill="none" strokeLinecap="round" strokeDasharray={`${L * clamp(v)} ${L * 2}`} />; })}
    {cut > 0.01 && <g transform={`translate(-200,-300) scale(${clamp(cut * 2)})`}><path d="M-110,-110 L110,110 M110,-110 L-110,110" stroke="#C8102E" strokeWidth={36} strokeLinecap="round" /></g>}
    {Object.entries(pins).map(([k, v]) => { const p = QPINS[k]; if (!p || v <= 0) return null; return <g key={k} transform={`translate(${p[0]},${p[1]}) scale(${v * ts})`}>
      <circle r={36} fill="#C8102E" stroke={LN} strokeWidth={6} /><circle r={14} fill="#FFF2C8" />
      <text x={(p[3] ?? 1) * 50} y={-30} textAnchor={(p[3] ?? 1) < 0 ? "end" : "start"} fontFamily="Alfa Slab One" fontSize={70} fill="#2A1420" stroke="#FFF6E0" strokeWidth={10} paintOrder="stroke">{p[2]}</text>
    </g>; })}
  </g>
);
