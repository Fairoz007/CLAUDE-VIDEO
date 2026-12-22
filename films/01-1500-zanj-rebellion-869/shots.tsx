// Bani Bu Ali 1820-1821: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts, ships bob, palms and flags move. Events land on a cue word when given.
import React from 'react';
import { E, clamp, kfPose, rnd } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Sea, Sky, SkyKey, Wind } from '../engine/nature';
import { Ground, Lantern, Wall, Window } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Dhow, Fire, Flag, Fort, Letter, LN, Rocks } from './gulfkit';
import { Falaj, Grove } from './duwkit';
import { UKFlag } from './rkkit';
import { qlook, isFighter } from './qmkit';
import { zlook } from './znkit';
import { Colour, Dunes, Dust, FieldGun, GunSmoke, Ledger, Longboat, MudFort, MudHouse, Musket, OmanMap, Sheet, Shield, Sloop, Sword, SwordCase, Tent, look } from './bbkit';

// ---------- timing and words ----------
export type Words = {
  big?: { text?: string; sub?: string; count?: [number, number]; x?: number; y?: number; w?: string; suffix?: string };
  stamp?: { text: string; w?: string; x?: number; y?: number; rot?: number };
  tags?: { text: string; w?: string; x: number; y: number }[];
  name?: { name: string; sub?: string; w?: string };
};
export type O = Words & { n: number; v?: number; w?: string; [k: string]: any };
/** time (s) of word w in part n; falls back to a fraction of the part */
export const tw = (n: number, w: string | undefined, fr = 0.3): number => {
  const p = PARTS.find((x) => x.n === n);
  if (!p) return 0;
  if (w) { try { return cue(n, w); } catch (e) { /* fall through */ } }
  return p.start + p.dur * fr;
};
export const words = (o: O, at: (s: number) => number) => {
  const out: React.ReactNode[] = [];
  if (o.big) out.push(<Big key="big" text={o.big.text ?? ''} sub={o.big.sub} count={o.big.count ? [o.big.count[0], o.big.count[1], 26] : undefined} suffix={o.big.suffix} x={(o.big.text ?? '').length > 5 ? 0.5 : (o.big.x ?? 0.5)} y={o.big.y ?? 0.08} at={at(tw(o.n, o.big.w, 0.15)) - 3} />);
  if (o.stamp) out.push(<Stamp key="st" text={o.stamp.text} x={o.stamp.x ?? 0.7} y={o.stamp.y ?? 0.28} rot={o.stamp.rot ?? -9} at={at(tw(o.n, o.stamp.w, 0.5)) + 2} />);
  (o.tags ?? []).forEach((t, i) => out.push(<Tag key={'t' + i} text={t.text} x={t.x} y={t.y} at={at(tw(o.n, t.w, 0.2 + i * 0.15)) + 2} />));
  if (o.name) out.push(<NameCard key="nm" name={o.name.name} sub={o.name.sub} at={at(tw(o.n, o.name.w, 0.15))} />);
  return out;
};
/** camera: variant v chooses a move around a centre box */
export const move = (f: number, len: number, c: Cam, v = 0): Cam => {
  const k = [
    [{ ...c, w: c.w * 1.12, h: c.h * 1.12 }, { ...c, w: c.w * 0.9, h: c.h * 0.9 }],
    [{ ...c, x: c.x - c.w * 0.1 }, { ...c, x: c.x + c.w * 0.1 }],
    [{ ...c, w: c.w * 0.88, h: c.h * 0.88 }, { ...c, w: c.w * 1.08, h: c.h * 1.08 }],
    [{ ...c, x: c.x + c.w * 0.1, y: c.y + c.h * 0.04 }, { ...c, x: c.x - c.w * 0.08, y: c.y - c.h * 0.04, r: -1.5 }],
  ][v % 4];
  return camAt(f, [[0, k[0]], [len + 4, k[1], E.soft]]);
};
export const SK: Record<string, SkyKey> = { day: 'noon', noon: 'noon', peach: 'peach', night: 'night', dawn: 'dawn', dusk: 'dusk', gold: 'gold', morning: 'morning', clear: 'clear', storm: 'storm' };
export const dark = (k: SkyKey) => k === 'night';
export const sandC = (k: SkyKey) => (k === 'night' ? '#6A5A6A' : k === 'dusk' ? '#C89868' : k === 'dawn' ? '#E0B48A' : '#E7C48A');

// ---------- acting ----------
type Who = [string | number, string, number, number?, number?]; // [cast key, act, x, y, scale]
const isTribe = (c: string | number) => (typeof c === 'number' ? c < 0 : isFighter(c) || ['chief', 'brother', 'hajri'].includes(c) || c.startsWith('tr'));
const isSepoy = (c: string | number) => typeof c === 'number' ? c >= 0 : /^sep/.test(c);
const isOff = (c: string | number) => typeof c === 'string' && (c === 'thompson' || c === 'smith' || c.startsWith('off'));
export const act = (f: number, a: string, i: number, tE: number) => {
  const sway = { headTilt: Math.sin(f / 22 + i) * 4 };
  switch (a) {
    case 'talk': return { ...EMO.warm, ...sway, talk: 1, ...(i % 2 ? G.chest : G.point) };
    case 'tell': return { ...EMO.determined, ...sway, talk: 1, ...kfPose(f, [[0, G.raise], [30, G.point], [60, G.chest], [90, G.raise]]) };
    case 'order': return { ...EMO.determined, ...sway, talk: 1, browIn: 5, ...kfPose(f, [[0, G.chest], [20, G.point], [50, G.dismiss], [80, G.point]]) };
    case 'point': return { ...EMO.determined, ...sway, ...G.point };
    case 'refuse': return { ...EMO.proud, smile: 0.1, talk: 1, headTilt: Math.sin(f / 9) * 9, ...G.dismiss };
    case 'proud': return { ...EMO.proud, ...sway, ...G.hips };
    case 'angry': return { ...EMO.determined, browIn: 9, smile: 0, talk: 1, ...sway, ...kfPose(f, [[0, G.point], [16, G.dismiss], [32, G.point]]) };
    case 'watch': return { ...EMO.worried, ...sway, turn: 0.6, eyeX: 4, ...G.behind };
    case 'listen': return { ...EMO.neutral, headTilt: 8 + Math.sin(f / 30) * 3, eyeX: 4, ...G.chin };
    case 'scared': return { ...EMO.scared, ...sway, tremble: 1, ...G.protect };
    case 'shock': return { ...kfPose(f, [[0, EMO.worried], [Math.max(1, tE), EMO.shocked]]), ...sway, ...G.face };
    case 'grieve': return { ...EMO.grieving, ...sway, ...G.chest };
    case 'read': return { ...EMO.neutral, lids: 0.3, ...G.paper, headTilt: Math.sin(f / 30) * 3 };
    case 'cheer': return { ...EMO.happy, ...G.cheer, headTilt: Math.sin(f / 8 + i) * 6 };
    case 'nod': return { ...EMO.warm, headY: Math.abs(Math.sin(f / 9)) * 8, ...G.chest };
    case 'guard': return { ...EMO.determined, ...sway, lhx: -60, lhy: -300, rhx: 90, rhy: -330 + Math.sin(f / 9 + i) * 10 };
    case 'raise': return { ...EMO.determined, browIn: 7, open: 0.4, ...sway, lhx: -70, lhy: -300, rhx: 70, rhy: -480 + Math.sin(f / 5 + i) * 18 };
    case 'aim': return { ...EMO.determined, browIn: 5, ...sway, lhx: 60, lhy: -330, rhx: 20, rhy: -300, tremble: 0.2 };
    case 'stand': return { ...EMO.neutral, ...sway, lhx: -70, lhy: -204, rhx: 60, rhy: -260, headY: Math.sin(f / 40 + i) * 2 };
    case 'load': return { ...EMO.worried, ...sway, lhx: 10, lhy: -290, rhx: 50 + Math.sin(f / 4) * 20, rhy: -420, tremble: 0.4 };
    case 'sit': return { ...EMO.neutral, ...sway, talk: i % 2 ? 1 : 0, ...G.clasp };
    case 'wounded': return { ...EMO.grieving, lean: 8, ...G.belly, tremble: 0.3 };
    case 'pull': return { ...EMO.determined, lean: -10 + Math.sin(f / 5) * 4, ...G.reach, lhy: -280, rhy: -300, tremble: 0.6 };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
export const holds = (c: string | number, a: string) => {
  if (isTribe(c) && a !== 'sit' && a !== 'wounded' && a !== 'talk' && a !== 'listen' && a !== 'refuse')
    return { holdR: <Sword rot={a === 'raise' || a === 'charge' ? -30 : -8} />, holdL: <Shield s={0.8} /> };
  if (isSepoy(c) && a !== 'wounded' && a !== 'grieve') return { holdR: <Musket rot={a === 'aim' ? -80 : a === 'flee' ? 20 : -4} s={0.9} /> };
  if (isOff(c) && (a === 'order' || a === 'point')) return { holdR: <Sword rot={-40} s={0.8} /> };
  return {};
};
/** a row of figures; walk/run/charge/flee move them across; x is the start */
export const cast = (o: O, f: number, tE: number, ys = 40, scale = 1) => (o.who ?? []).map(([c, a, x, y, s]: Who, i: number) => {
  const go = a === 'walk' || a === 'run' || a === 'charge' || a === 'flee';
  const dirX = a === 'flee' ? -1 : (o.dirX ?? (x < 0 ? 1 : -1));
  const wk = go ? (a === 'walk' ? walk(f + i * 9, { dir: dirX }) : run(f + i * 7, { dir: dirX })) : null;
  const pose = wk ? { ...(a === 'charge' ? { ...EMO.determined, browIn: 8, open: 0.5 } : a === 'flee' ? EMO.scared : EMO.determined), ...wk.pose, ...(a === 'charge' ? { rhx: 70, rhy: -470 } : {}) } : act(f, a, i, tE);
  const speed = a === 'walk' ? 2.2 : a === 'charge' ? (o.speed ?? 9) : 7;
  const t0 = a === 'charge' || a === 'flee' ? Math.max(0, f - Math.max(0, tE)) : f;
  const dx = go ? dirX * Math.min(t0 * speed, o.maxRun ?? 1e9) : Math.sin(f / 40 + i) * 10;
  return <Puppet key={i} look={zlook(c)} pose={pose} x={x + dx} y={y ?? ys} s={(s ?? 1) * scale} frame={f + i * 5} {...holds(c, a)} />;
});

// ---------- 1. ships at sea ----------
/** o: k, ships, coast (Omani coast with rocks), fort (a fort on shore: 'burn' to set fire on cue), swimmer, fleet, boats, sail, gulls, dhows */
export const SeaShip = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const n = o.ships ?? 1;
  const c: Cam = { x: o.cx ?? 0, y: o.cy ?? -380, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 };
  const burn = o.fort === 'burn' ? clamp((f - tE) / 40) : 0;
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} vignette={dark(k) ? 0.6 : 0.35}>
      <Sky k={k} horizon={-120} sun={k === 'night' ? null : [700, -700, 80]} moon={k === 'night' ? [-700, -800] : null} stars={k === 'night'} />
      <Clouds k={k} y={-900} n={5} speed={10} />
      {o.coast && <L p={0.3}><Rocks y={-120} h={360} color={k === 'dusk' ? '#8A5A4A' : '#A86B45'} seed={4} /></L>}
      {o.fort && <L p={0.35}><Fort x={-650} y={-150} s={0.6} f={f} flag="none" color="#D8B888" dark={burn * 0.4} />{burn > 0.02 && [0, 1, 2].map((i) => <g key={i} transform={`scale(${burn})`} style={{ transformOrigin: `${-760 + i * 160}px -300px` } as any}><Fire x={-760 + i * 160} y={-300} s={1.3} f={f + i * 7} seed={i} /></g>)}{burn > 0.02 && <Glow x={-650} y={-400} r={600} color="#FF7A3A" o={0.3 * burn} />}</L>}
      <L p={0.4}><Sea k={k} y={-120} rows={5} gap={44} amp={5} /></L>
      {o.fleet && <L p={0.55}>{Array.from({ length: 8 }, (_, i) => <Sloop key={i} x={-1300 + i * 360 + f * 1.4} y={-140 + (i % 3) * 30} s={0.22} f={f} seed={i + 2} />)}</L>}
      <L p={0.9}>
        {Array.from({ length: n }, (_, i) => <Sloop key={i} x={(o.sx ?? 0) + (n > 1 ? -650 + (i * 1300) / (n - 1) : 0) + (o.sail ? f * 2 * (o.dir ?? 1) : 0)} y={(i % 2) * 40} s={(o.s ?? 0.75) * (n > 2 ? 0.7 : 1)} f={f + i * 7} seed={i + 1} dir={o.dir ?? 1} dark={dark(k) ? 0.4 : 0} furl={o.furl} />)}
        {o.dhows && [0, 1, 2].map((i) => <Dhow key={'d' + i} x={-1000 + i * 700 + f * 2} y={60 + i * 50} s={0.5} f={f} seed={i} crew={3} />)}
        {o.boats && [0, 1].map((i) => <Longboat key={i} x={300 + i * 500 - clamp(f / len) * 500} y={150 + i * 40} s={0.7} f={f} seed={i} />)}
        {o.swimmer && (() => { const p = clamp((f - tE) / Math.max(30, len - tE)); return <g transform={`translate(${200 - p * 900},${160})`}><circle cx={0} cy={-30} r={28} fill="#8E5B40" stroke={LN} strokeWidth={3} /><rect x={-30} y={-10} width={60} height={14} fill="#F4F0E6" stroke={LN} strokeWidth={3} transform={`rotate(${Math.sin(f / 5) * 20})`} />{[0, 1].map((j) => <path key={j} d={`M${-40 - j * 40},10 q-30,-10 -60,0`} stroke="#E6FAFF" strokeWidth={6} fill="none" opacity={0.7} />)}</g>; })()}
      </L>
      <L p={1.3}><Sea k={k} y={230} rows={3} gap={90} amp={10} /></L>
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 200} y={-700 + i * 50} s={0.8} seed={i} />)}</L>}
      {k === 'night' && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. on the Company ship's deck ----------
/** o: k, who, coast (Omani rocks behind), letter, guns, boarding (sepoys walk on) */
export const Deck = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.35));
  const tilt = Math.sin(f / 31) * 1.2;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2000, h: (o.cw ?? 2000) * 0.5625 }, o.v ?? 0)} vignette={0.5}>
      <Sky k={k} horizon={-60} stars={k === 'night'} sun={k === 'night' ? null : [-600, -700, 70]} />
      <Clouds k={k} y={-900} n={6} speed={8} />
      <L p={0.35}><Sea k={k} y={-60} rows={4} gap={50} amp={6} />{o.coast && <Rocks y={-60} h={300} color="#A86B45" seed={7} />}{o.bombay && [-700, -350, 0].map((x, i) => <MudHouse key={i} x={x} y={-60} s={0.5} seed={i + 4} />)}</L>
      <L p={0.8}>
        <g transform={`rotate(${tilt})`}>
          <rect x={-120} y={-1400} width={40} height={1250} fill="#5A3A2A" stroke={LN} strokeWidth={4} />
          {[0, 1].map((i) => <g key={i}><rect x={-560 + i * 80} y={-1060 + i * 260} width={1000 - i * 160} height={18} fill="#5A3A2A" /><rect x={-540 + i * 80} y={-1046 + i * 260 + Math.sin(f / 14 + i) * 3} width={960 - i * 160} height={34} rx={16} fill="#F6EBD2" stroke={LN} strokeWidth={4} /></g>)}
          <path d="M-900,-200 L-120,-1350 M700,-200 L-80,-1350" stroke="#3A2A22" strokeWidth={5} />
        </g>
        <rect x={-2000} y={-200} width={4000} height={1200} fill="#9C6B45" />
        {Array.from({ length: 30 }, (_, i) => <path key={'pl' + i} d={`M-2000,${-200 + i * 40} L2000,${-200 + i * 40}`} stroke="#7A4E32" strokeWidth={4} />)}
        {o.guns && <><FieldGun x={-900} y={40} s={0.9} /><FieldGun x={800} y={60} s={0.8} dir={-1} /></>}
        {o.letter && <Letter x={o.letterX ?? 200} y={-120} s={1.1} rot={-6} seal={1} f={f} />}
        {o.omflag ? <g transform="translate(900,-380)"><Flag x={0} y={0} h={300} f={f} kind="om" /></g> : <g transform="translate(900,-180)"><UKFlag x={0} y={0} h={300} f={f} /></g>}
      </L>
      <L>{cast(o, f, tE)}</L>
      <L p={1.3}><rect x={-2200} y={260} width={4400} height={40} fill="#3A2A26" stroke={LN} strokeWidth={4} />{Array.from({ length: 22 }, (_, i) => <rect key={i} x={-2200 + i * 210} y={290} width={30} height={300} fill="#3A2A26" stroke={LN} strokeWidth={3} />)}<rect x={-2200} y={292} width={4400} height={18} fill="#E8B84A" /></L>
      {k === 'night' && <Wash color="#1a1440" o={0.28} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. the beach at Sur / Ras al-Jinz ----------
/** o: k, who, ships offshore, boats (landing), body (a still shape far off on the sand, never close), swimmer arriving, empty */
export const Beach = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const tE = at(tw(o.n, o.w, 0.3));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2200, h: (o.cw ?? 2200) * 0.5625 }, o.v ?? 0)} vignette={dark(k) ? 0.6 : 0.4}>
      <Sky k={k} horizon={-200} stars={k === 'night'} sun={k === 'night' ? null : [500, -560, 70]} />
      <Clouds k={k} y={-900} n={4} speed={8} />
      <L p={0.3}><Sea k={k} y={-200} rows={4} gap={40} amp={5} />{Array.from({ length: o.ships ?? 0 }, (_, i) => <Sloop key={i} x={-400 + i * 520} y={-200} s={0.22} f={f + i * 9} seed={i + 1} dark={dark(k) ? 0.4 : 0} />)}</L>
      <L p={0.55}><Rocks x={-1500} y={-60} w={1600} h={420} color={k === 'dusk' ? '#8A5A4A' : '#A86B45'} seed={9} />{o.town && [200, 600, 1000, 1400].map((x, i) => <MudHouse key={i} x={x} y={-40} s={0.55} seed={i + 2} />)}</L>
      <L><Ground y={40} color={sandC(k)} lip={dark(k) ? '#A89A8A' : '#FFE6B0'} />
        {o.boats && [0, 1].map((i) => <Longboat key={i} x={900 - clamp(f / len) * 300 + i * 420} y={140 + i * 40} s={0.8} f={f} seed={i} />)}
        {cast(o, f, tE, 60)}
      </L>
      <L p={1.3} blur={2}><Sea k={k} y={330} rows={2} gap={80} amp={10} /></L>
      {k === 'night' && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the map ----------
/** o: routes {key: 'draw'|n}, pins [], focus key, zoom, jaalan */
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const fc = ({ all: [300, 0], gulf: [200, -150], oman: [700, 150], jaalan: [790, 240], india: [1000, 300] } as Record<string, number[]>)[o.focus ?? 'all'] ?? [0, 0];
  const zoom = o.zoom ?? 3600;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  const routes: Record<string, number> = {};
  Object.entries(o.routes ?? {}).forEach(([k2, v]) => { routes[k2] = v === 'draw' ? clamp((f - tE) / Math.max(20, len * 0.7)) : (v as number); });
  return (
    <Scene cam={move(f, len, { x: fc[0], y: fc[1], w: zoom, h: zoom * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><OmanMap f={f} routes={routes} pins={pins} jaalan={o.jaalan ? clamp((f - tE) / 15) : 0} labels={o.labels ?? true} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. rooms: Muscat majlis, Bombay council, the talks tent ----------
/** o: kind 'majlis'|'council'|'tent', who, papers, stamp */
export const Room = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const kind = o.kind ?? 'majlis';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: o.cw ?? 1900, h: (o.cw ?? 1900) * 0.5625 }, o.v ?? 0)} vignette={0.5}>
      {kind === 'majlis' && <L p={0.5}><Wall color="#E9DCC0" stripe="#D8C8A6" floorY={60} wain="#7A4A2A" />
        {[-700, 0, 700].map((x, i) => <g key={i}><path d={`M${x - 180},-120 L${x - 180},-620 Q${x},-820 ${x + 180},-620 L${x + 180},-120 Z`} fill="#9FD0E8" stroke={LN} strokeWidth={6} /><path d={`M${x - 180},-560 Q${x},-700 ${x + 180},-560`} stroke="#E8B84A" strokeWidth={8} fill="none" />{i !== 1 && !o.noShips && <Galleonish x={x} f={f} />}</g>)}
        {!o.noFlag && <Flag x={-1100} y={-300} h={320} f={f} kind="om" />}
      </L>}
      {kind === 'council' && <L p={0.5}><Wall color="#F2EADA" stripe="#E2D6C0" floorY={60} wain="#5A4A3A" />
        {[-650, 650].map((x, i) => <Window key={i} x={x} y={-600} w={300} h={420} curtain="#2B3A67"><rect x={x - 150} y={-810} width={300} height={420} fill="#BFE6F2" /><Palm x={x} y={-420} s={0.5} seed={i} /></Window>)}
        <rect x={-180} y={-860} width={360} height={260} fill="#C9A24A" stroke={LN} strokeWidth={6} /><rect x={-150} y={-830} width={300} height={200} fill="#5A6A50" />
      </L>}
      {kind === 'tent' && <L p={0.5}><rect x={-2400} y={-1600} width={4800} height={1700} fill="#E8DCC4" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-2000 + i * 500},-1600 Q${-1750 + i * 500},${-1500 + Math.sin(f / 30 + i) * 20} ${-1500 + i * 500},-1600 L${-1500 + i * 500},60 L${-2000 + i * 500},60 Z`} fill={i % 2 ? '#D8CCB2' : '#E8DCC4'} stroke="#B8A888" strokeWidth={4} />)}<rect x={-30} y={-1600} width={60} height={1660} fill="#7A5A3A" stroke={LN} strokeWidth={4} /><Glow x={0} y={-500} r={900} color="#FFE6A8" o={0.25} /></L>}
      <L><rect x={-2400} y={60} width={4800} height={1200} fill={kind === 'council' ? '#6A4A36' : '#8E3A2E'} />
        {kind !== 'council' && Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-2400,${100 + i * 70} L2400,${100 + i * 70}`} stroke={i % 2 ? '#C9A24A' : '#5A1E2E'} strokeWidth={10} />)}
        {kind === 'council' && <rect x={-700} y={-60} width={1400} height={100} fill="#5A3A22" stroke={LN} strokeWidth={6} />}
        {o.papers && [0, 1].map((i) => <Sheet key={i} x={-240 + i * 420} y={-90} s={0.22} rot={-8 + i * 12} head="" seed={i + 3} />)}
        {cast(o, f, tE)}
      </L>
      {kind !== 'tent' && <L p={1.3}><Lantern x={-850} y={-120} s={1.4} /><Lantern x={860} y={-100} s={1.3} seed={3} /></L>}
      {words(o, at)}
    </Scene>
  );
};
const Galleonish: React.FC<{ x: number; f: number }> = ({ x, f }) => <g transform={`translate(${x},-280)`}><Sloop x={0} y={0} s={0.12} f={f} /></g>;

// ---------- 6. the oasis town ----------
/** o: k, who, still (no one), fort, falaj, haze, lit (windows), kids, smokeT (cooking smoke) */
export const Oasis = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const tE = at(tw(o.n, o.w, 0.3));
  const nt = dark(k);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -400, w: o.cw ?? 2200, h: (o.cw ?? 2200) * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.6 : 0.4}>
      <Sky k={k} horizon={-150} stars={nt} moon={nt ? [600, -760] : null} sun={nt ? null : [-600, -620, 80]} />
      <Clouds k={k} y={-920} n={3} speed={6} />
      <L p={0.25}><Rocks y={-150} h={300} color={nt ? '#4A3A5A' : k === 'dusk' ? '#8A5A4A' : '#B07A55'} seed={12} /></L>
      <L p={0.45}><Grove y={-120} n={10} s={1.2} seed={3} dark={nt ? '#2A2440' : undefined} />
        {(o.fort ?? true) && <MudFort x={o.fx ?? 500} y={-90} s={0.7} dark={nt ? 0.5 : 0} hit={o.shell ? clamp((f - tE) / 30) : 0} f={f} />}
        {[-900, -450, 1100].map((x, i) => <MudHouse key={i} x={x} y={-80} s={0.7} seed={i + 1} lit={o.lit ?? (nt ? 1 : 0)} dark={nt ? 0.45 : 0} />)}
      </L>
      <L p={0.8}><Ground y={30} color={sandC(k)} lip={nt ? '#8A7A8A' : '#F2D3A0'} />{(o.falaj ?? true) && <Falaj y={60} f={f} night={nt} x0={-2400} x1={2400} h={36} />}</L>
      <L>{o.guns && [0, 1].map((i) => <FieldGun key={'og' + i} x={-1000 + i * 380} y={220 + i * 60} s={1} fire={i === 0 ? clamp((f - tE + 10) / 20) : 0} />)}{cast(o, f, tE, 120)}
        {o.kids && [0, 1].map((i) => <Puppet key={'k' + i} look={look('boy')} pose={{ ...EMO.happy, headTilt: 6 + Math.sin(f / 20 + i) * 4, ...G.chin }} x={(o.kx ?? 300) + i * 180} y={140} s={0.9} frame={f + i * 7} />)}
      </L>
      <L p={1.3} blur={2}><Palm x={-1150} y={360} s={1.6} seed={21} dark={nt ? '#201A30' : undefined} /><Palm x={1250} y={380} s={1.5} seed={22} dark={nt ? '#201A30' : undefined} /></L>
      {k === 'noon' && <Wash color="#FFF2C0" o={0.12} />}
      {nt && <Wash color="#1a1440" o={0.28} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. the march across the sand / the camp ----------
/** o: k, sepoys n (a column walking right), levies n, guns (dragged), tents (camp), haze, rows */
export const March = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const ns = o.sepoys ?? 5, nl = o.levies ?? 0;
  const col = (n: number, kind: 'sep' | 'lev', y: number, x0: number, sc: number) => Array.from({ length: n }, (_, i) => {
    const wk = walk(f + i * 11, { dir: 1, cps: 1 });
    const x = x0 + i * 230 * sc + f * 2.4;
    return <Puppet key={kind + i} look={kind === 'sep' ? look(i) : look(-(i + 3))} pose={{ ...EMO.determined, ...wk.pose, sweat: o.hot ? 0.6 : 0 }} x={x} y={y} s={sc} frame={f + i * 5} holdR={kind === 'sep' ? <Musket rot={-4} s={0.9} /> : <Sword rot={-8} />} holdL={kind === 'lev' ? <Shield s={0.8} /> : undefined} />;
  });
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 0)} vignette={0.4}>
      <Sky k={k} horizon={-160} sun={dark(k) ? null : [600, -700, 90]} stars={dark(k)} />
      <L p={0.25}><Rocks y={-160} h={260} color={k === 'dusk' ? '#8A5A4A' : '#B88A60'} seed={15} /></L>
      <L p={0.5}><Dunes y={-80} color={mix2(sandC(k))} seed={4} />{o.tents && [-700, -300, 150, 600].map((x, i) => <Tent key={i} x={x} y={-30} s={0.55} seed={i} lit={dark(k) ? 1 : 0} />)}{o.palms && <Grove y={-60} x0={700} x1={2200} n={4} s={1} seed={5} />}</L>
      <L p={0.85}><Ground y={30} color={sandC(k)} lip="#F7DDA8" /></L>
      <L>
        {nl > 0 && col(nl, 'lev', 60, (o.lx ?? -1700), 0.85)}
        {col(ns, 'sep', 150, (o.sx ?? -1500), 1)}
        {o.guns && [0, 1].map((i) => { const gx = (o.gx ?? -500) + i * 700 + f * 2.4; return <g key={'g' + i}><FieldGun x={gx} y={200} s={0.9} roll={f * 0.04} /><path d={`M${gx + 180},120 L${gx + 300},90`} stroke="#8A6A3A" strokeWidth={6} />{Array.from({ length: 4 }, (_, j) => <circle key={j} cx={gx - 200 - j * 40} cy={230} r={20 + j * 6} fill="#D8B880" opacity={0.5 - j * 0.1} />)}</g>; })}
        {cast(o, f, tE, 160)}
      </L>
      {o.hot && <Wash color="#FFE6A0" o={0.12} />}
      <L p={1.3} blur={3}><Dunes y={420} color={sandC(k)} seed={9} h={120} /></L>
      {words(o, at)}
    </Scene>
  );
};
const mix2 = (c: string) => c;

// ---------- 8. the battle ----------
/** mode: 'wait' (the line faces the still palms), 'charge' (swordsmen run out from the right on cue), 'volley' (smoke on cue),
 *  'clash' (men mixed in dust), 'break' (the sepoys run left), 'hold' (1821: the bayonet line holds, chargers stop), 'guns'
 *  (the field guns are left in the sand). o.k, o.year */
export const Battle = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const tE = at(tw(o.n, o.w, 0.3));
  const mode = o.mode ?? 'wait';
  const ns = o.sepoys ?? 6, nt = o.tribe ?? 6;
  const lineX = o.lineX ?? -700;
  const smokeT = mode === 'volley' || mode === 'charge' || mode === 'hold' ? clamp((f - (mode === 'volley' ? tE : tE + 30)) / 70) : 0;
  const run0 = Math.max(0, f - (mode === 'charge' || mode === 'hold' ? tE : -60));
  const tribeX = (i: number) => {
    const startX = 900 + i * 150;
    if (mode === 'wait' || mode === 'guns' || mode === 'break') return mode === 'break' ? startX - 1400 - run0 * 4 : startX + 300;
    const travel = run0 * 11;
    const stop = mode === 'hold' ? lineX + 330 + (i % 3) * 120 : lineX + 120 + (i % 3) * 80;
    return Math.max(stop, startX - travel);
  };
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2400, h: (o.cw ?? 2400) * 0.5625 }, o.v ?? 0)} shake={mode === 'clash' || mode === 'hold' ? 3 : 0} vignette={0.45}>
      <Sky k={k} horizon={-140} sun={[-700, -650, 80]} />
      <Clouds k={k} y={-900} n={3} speed={6} />
      <L p={0.3}><Rocks y={-140} h={280} color="#B07A55" seed={18} /></L>
      <L p={0.5}><Grove y={-110} x0={300} x1={2600} n={7} s={1.3} seed={8} /><MudFort x={1500} y={-90} s={0.5} f={f} hit={o.shell ? clamp((f - tE) / 30) : 0} /></L>
      <L p={0.85}><Ground y={30} color={sandC(k)} lip="#F7DDA8" /></L>
      <L>
        {mode !== 'break' && mode !== 'guns' && Array.from({ length: ns }, (_, i) => <Puppet key={'s' + i} look={i === 2 ? look('off1') : look(i)} pose={i === 2 ? act(f, 'order', i, tE) : mode === 'clash' ? act(f, 'load', i, tE) : act(f, 'aim', i, tE)} x={lineX - 120 - i * 60 + (i % 2) * 40} y={80 + (i % 2) * 70} s={1} frame={f + i * 4} {...(i === 2 ? holds('off1', 'order') : { holdR: <Musket rot={mode === 'clash' ? -20 : -80} s={0.9} /> })} />)}
        {mode === 'break' && Array.from({ length: ns }, (_, i) => { const r = run(f + i * 7, { dir: -1 }); return <Puppet key={'f' + i} look={look(i)} pose={{ ...EMO.scared, ...r.pose }} x={lineX - 100 - i * 140 - f * 7} y={80 + (i % 2) * 70} s={1} frame={f + i * 4} />; })}
        {(mode !== 'break') && [0, 1].map((i) => <FieldGun key={'g' + i} x={lineX + 140 + i * 40} y={160 + i * 90} s={0.9} fire={mode === 'volley' && i === 0 ? clamp((f - tE) / 20) : 0} />)}
        {mode !== 'wait' && mode !== 'volley' && mode !== 'guns' && Array.from({ length: nt }, (_, i) => { const x = tribeX(i); const moving = mode === 'charge' && x > lineX + 200; const r = run(f + i * 9, { dir: -1 }); return <Puppet key={'t' + i} look={look(-(i + 1))} pose={moving || mode === 'break' ? { ...EMO.determined, browIn: 8, open: 0.4, ...r.pose, rhx: 70, rhy: -470 } : act(f, 'raise', i, tE)} x={x} y={60 + (i % 3) * 60} s={1} frame={f + i * 6} holdR={<Sword rot={-30} glint={(Math.sin(f / 6 + i) + 1) / 2} />} holdL={<Shield s={0.8} />} />; })}
        {mode === 'guns' && [0, 1, 2].map((i) => <FieldGun key={'lg' + i} x={-500 + i * 450} y={160 + (i % 2) * 60} s={1} dir={i % 2 ? -1 : 1} />)}
        {mode === 'guns' && Array.from({ length: 3 }, (_, i) => <Puppet key={'gt' + i} look={look(-(i + 2))} pose={act(f, i === 1 ? 'raise' : 'guard', i, tE)} x={-200 + i * 500} y={100} s={0.95} frame={f + i * 4} holdR={<Sword rot={-10} />} holdL={<Shield s={0.8} />} />)}
        {cast(o, f, tE, 120)}
      </L>
      {(mode === 'clash' || mode === 'hold' || mode === 'break' || mode === 'charge') && <L p={1.05}><Dust x0={lineX - 300} x1={lineX + 1300} y={260} f={f} o={mode === 'charge' ? clamp(run0 / 40) * 0.6 : 0.7} /></L>}
      {smokeT > 0 && <L p={1.1}><GunSmoke x0={lineX - 200} x1={lineX + 700} y={-80} f={f} t={smokeT} /></L>}
      {mode === 'clash' && <L p={1.1}><g opacity={0.5}><GunSmoke x0={lineX - 400} x1={lineX + 900} y={-360} f={f} t={0.65} /></g></L>}
      <L p={1.3} blur={3}><Palm x={1300} y={420} s={1.6} seed={31} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. close action ----------
/** kind: 'save' (Sayyid Said pulls the gunner up, his hand is hit on cue), 'sword' (a swordsman close), 'loader' (a sepoy tries to load), 'line' (bayonets close), 'chief' (the wounded chief and his brother, seated) */
export const Close = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'morning'] ?? 'morning';
  const tE = at(tw(o.n, o.w, 0.4));
  const kind = o.kind ?? 'sword';
  const hit = clamp((f - tE) / 6);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: o.cw ?? 1500, h: (o.cw ?? 1500) * 0.5625 }, o.v ?? 0)} shake={kind === 'save' && f > tE && f < tE + 12 ? 6 : 0} vignette={0.55}>
      <Sky k={k} horizon={-100} sun={[-600, -600, 60]} />
      <L p={0.4}><Grove y={-90} n={6} s={1.1} seed={14} /><GunSmoke x0={-1200} x1={1200} y={-150} f={f} t={0.55} seed={5} /></L>
      <L p={0.85}><Ground y={30} color={sandC(k)} lip="#F7DDA8" /></L>
      <L>
        {kind === 'save' && <><Puppet look={look('gunner')} pose={{ ...EMO.scared, lean: 14 - clamp(f / 60) * 10, ...G.reach, lhy: -280, tremble: 0.6 }} x={180} y={120 - clamp(f / 40) * 40} s={0.95} frame={f} />
          <Puppet look={look('said')} pose={f < tE ? act(f, 'pull', 0, tE) : { ...EMO.scared, browIn: 6, ...G.chest, lhx: 40, lhy: -300, tremble: 0.5 }} x={-160} y={60} s={1.05} frame={f} holdR={<Sword rot={-20} s={0.9} />} />
          {hit > 0 && hit < 1 && <circle cx={-80} cy={-330} r={30 + hit * 60} fill="#FFF4C8" opacity={1 - hit} />}
          <FieldGun x={620} y={180} s={0.9} dir={-1} /></>}
        {kind === 'sword' && <Puppet look={look(-(o.i ?? 2))} pose={{ ...EMO.determined, browIn: 9, open: 0.4, headTilt: Math.sin(f / 9) * 4, lhx: -60, lhy: -300, rhx: 70, rhy: -470 + Math.sin(f / 5) * 20 }} x={0} y={60} s={1.15} frame={f} holdR={<Sword rot={-30} glint={(Math.sin(f / 6) + 1) / 2} />} holdL={<Shield s={0.8} />} />}
        {kind === 'loader' && <Puppet look={look(o.i ?? 1)} pose={act(f, 'load', 0, tE)} x={0} y={60} s={1.15} frame={f} holdR={<Musket rot={-10} s={0.9} />} />}
        {kind === 'line' && Array.from({ length: 5 }, (_, i) => <Puppet key={i} look={look(i)} pose={act(f, 'aim', i, tE)} x={-500 + i * 240} y={60 + (i % 2) * 30} s={1} frame={f + i * 4} holdR={<Musket rot={-80} s={0.9} />} />)}
        {kind === 'chief' && <><Puppet look={look('chief')} pose={act(f, 'wounded', 0, tE)} x={-160} y={80} s={1} frame={f} /><Puppet look={look('brother')} pose={act(f, 'wounded', 1, tE)} x={200} y={80} s={0.98} frame={f + 9} /><Puppet look={look(3)} pose={act(f, 'stand', 0, tE)} x={700} y={60} s={0.95} frame={f} holdR={<Musket rot={-4} s={0.9} />} /></>}
        {cast(o, f, tE)}
      </L>
      <Motes o={0.35} n={12} color="#F2DDB0" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. the camp at night ----------
/** o: k, raid (figures slip in on cue), alarm (lanterns swing, men run), fire, wounded (men lying under blankets: shown as seated figures) */
export const Camp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SK[o.k ?? 'night'] ?? 'night';
  const tE = at(tw(o.n, o.w, 0.3));
  const nt = dark(k);
  const raid = o.raid ? clamp((f - tE) / 50) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -400, w: o.cw ?? 2200, h: (o.cw ?? 2200) * 0.5625 }, o.v ?? 0)} shake={o.alarm ? 2 : 0} vignette={0.6}>
      <Sky k={k} horizon={-150} stars={nt} moon={nt ? [-700, -800] : null} sun={nt ? null : [600, -600, 70]} />
      <L p={0.3}><Dunes y={-120} color={nt ? '#5A4A6A' : '#D8B07A'} seed={21} h={140} /></L>
      <L p={0.55}>{[-1100, -600, -100, 400, 900].map((x, i) => <Tent key={i} x={x} y={-30} s={0.75} seed={i} lit={nt ? 1 : 0} />)}</L>
      <L p={0.85}><Ground y={30} color={nt ? '#6A5A6A' : '#E0B88A'} lip="#9A8A9A" />{(o.fire ?? true) && <><Fire x={0} y={140} s={1.2} f={f} /><Glow x={0} y={60} r={700} color="#FFA040" o={0.35} /></>}</L>
      <L>
        {o.raid && Array.from({ length: 4 }, (_, i) => { const x = 1500 + i * 140 - raid * 900; const r = run(f + i * 8, { dir: -1 }); return <Puppet key={'r' + i} look={look(-(i + 4))} pose={{ ...EMO.determined, browIn: 8, ...r.pose, rhx: 70, rhy: -470 }} x={x} y={100 + (i % 2) * 60} s={0.95} frame={f + i * 5} tint="#1A1440" tintK={0.4} holdR={<Sword rot={-30} />} holdL={<Shield s={0.8} />} />; })}
        {o.alarm && Array.from({ length: 4 }, (_, i) => { const r = run(f + i * 6, { dir: i % 2 ? 1 : -1 }); return <Puppet key={'a' + i} look={i === 0 ? look('off2') : look(i + 4)} pose={{ ...EMO.scared, ...r.pose }} x={-500 + i * 300 + (i % 2 ? 1 : -1) * (f * 3 % 300)} y={120} s={0.95} frame={f + i * 5} holdR={i ? <Musket rot={20} s={0.9} /> : undefined} />; })}
        {o.alarm && [-700, 300].map((x, i) => <Lantern key={i} x={x} y={-300} s={1.2} swing={18} seed={i} />)}
        {cast(o, f, tE, 120)}
      </L>
      {nt && <Wash color="#1a1440" o={0.22} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 11. close-up of an object ----------
/** kind: letter, treaty, sheets (orders), file (Thompson's file, stamped), case (the gift sword), arms (sword and shield), musket, colours (stitch on cue), ledger (hi on cue), guns (the recovered guns) */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const rev = clamp((f - tE) / 30);
  const kind = o.kind ?? 'letter';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1A24'} /><Glow x={0} y={-300} r={800} color="#FFD98A" o={0.3 + Math.sin(f / 20) * 0.04} /></L>
      <L><rect x={-2000} y={60} width={4000} height={1200} fill={o.floor ?? '#5A3428'} />
        {kind === 'letter' && <Letter x={0} y={-240} s={2} rot={-4} seal={1} ink={o.ink ? rev : 1} f={f} />}
        {kind === 'treaty' && <g><Sheet x={-60} y={-330} s={0.9} rot={-3} head="GENERAL TREATY · 1820" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-200 + i * 110} cy={-30} r={34 * clamp(rev * 4 - i)} fill="#A8202E" stroke={LN} strokeWidth={4} />)}</g>}
        {kind === 'sheets' && [0, 1, 2].map((i) => <Sheet key={i} x={-420 + i * 420} y={-300 + (i % 2) * 40} s={0.7} rot={-8 + i * 8} seed={i + 1} head={o.heads ? o.heads[i] : undefined} />)}
        {kind === 'file' && <Sheet x={0} y={-320} s={0.95} rot={2} head={o.head ?? 'CAPT. T. P. THOMPSON'} />}
        {kind === 'case' && <SwordCase x={0} y={-200} s={1.1} f={f} open={clamp(rev * 1.5)} />}
        {kind === 'arms' && <g><g transform="translate(-160,-80)"><Sword rot={-20 + Math.sin(f / 30) * 4} s={2.2} glint={(Math.sin(f / 8) + 1) / 2} /></g><g transform="translate(260,-320)"><Shield s={2.4} /></g></g>}
        {kind === 'musket' && <g transform="translate(0,-60) rotate(-70)"><Musket rot={0} s={2.2} /></g>}
        {kind === 'colours' && <Colour x={0} y={60} s={0.85} f={f} stitch={o.stitch === false ? 1 : rev} />}
        {kind === 'ledger' && <Ledger x={0} y={-300} s={1} hi={rev} />}
        {kind === 'guns' && [0, 1, 2].map((i) => <FieldGun key={i} x={-480 + i * 480} y={-40 + (i % 2) * 60} s={1.5} roll={Math.sin(f / 30 + i) * 0.2} />)}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 12. dark card: numbers, questions ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const bg = o.bg ?? '#1E1A2A';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={bg} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#2A2438" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#C8102E'} o={0.25 + Math.sin(f / 20) * 0.05} /></L>
      {o.swords && <L><g opacity={0.55}>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 120},-250) rotate(${d * 35 + Math.sin(f / 30) * 3})`}><Sword rot={0} s={2.4} glint={(Math.sin(f / 8 + d) + 1) / 2} /></g>)}</g></L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#D7263D" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      {o.gun && <L><g opacity={0.6} transform={`translate(0,${-100 + Math.sin(f / 30) * 8})`}><FieldGun x={0} y={0} s={1.6} /></g></L>}
      <Motes o={0.5} n={18} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 13. title card ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#1A1220" /><Glow x={0} y={-320} r={700 + Math.sin(f / 15) * 40} color="#C8642E" o={0.35} /></L>
      <L p={0.7}><g opacity={0.35}><Grove y={200} n={7} s={1.1} seed={2} dark="#3A2A30" /></g><g opacity={0.5}>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 90},-60) rotate(${d * 30})`}><Sword rot={0} s={1.6} glint={(Math.sin(f / 8 + d) + 1) / 2} /></g>)}</g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={170} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'بنو بو علي'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={84} fill="#F2B04A" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'BANI BU ALI · 1820'}</text>
      </L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};
export { rnd };
