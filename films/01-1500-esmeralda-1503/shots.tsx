// Esmeralda 1503: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts, ships bob, flags wave. Events land on a cue word when one is given.
import React from 'react';
import { E, clamp, kfPose, rnd } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Lightning, Motes, Palm, Rain, Sea, Sky, SkyKey, Splash, Wind } from '../engine/nature';
import { Ground, Lantern, Wall, Window } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Cannon, Dhow, Flag, Fort, Galleon, Letter, LN, Rocks } from './gulfkit';
import { Diver, Under } from './darakit';
import { Anchor, Ball, Bell, Chest, Coin, Crown, Disc, Drift, Isle, Net, Page, Paper, Research, Sack, Screen, Skiff, Throne, Timbers, WorldMap, look } from './eskit';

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
const words = (o: O, at: (s: number) => number) => {
  const out: React.ReactNode[] = [];
  if (o.big) out.push(<Big key="big" text={o.big.text ?? ''} sub={o.big.sub} count={o.big.count ? [o.big.count[0], o.big.count[1], 26] : undefined} suffix={o.big.suffix} x={o.big.x ?? 0.5} y={o.big.y ?? 0.08} at={at(tw(o.n, o.big.w, 0.15)) - 3} />);
  if (o.stamp) out.push(<Stamp key="st" text={o.stamp.text} x={o.stamp.x ?? 0.7} y={o.stamp.y ?? 0.28} rot={o.stamp.rot ?? -9} at={at(tw(o.n, o.stamp.w, 0.5)) + 2} />);
  (o.tags ?? []).forEach((t, i) => out.push(<Tag key={'t' + i} text={t.text} x={t.x} y={t.y} at={at(tw(o.n, t.w, 0.2 + i * 0.15)) + 2} />));
  if (o.name) out.push(<NameCard key="nm" name={o.name.name} sub={o.name.sub} at={at(tw(o.n, o.name.w, 0.15))} />);
  return out;
};
/** camera: variant v chooses a move around a centre box */
const move = (f: number, len: number, c: Cam, v = 0): Cam => {
  const k = [
    [{ ...c, w: c.w * 1.12, h: c.h * 1.12 }, { ...c, w: c.w * 0.9, h: c.h * 0.9 }],
    [{ ...c, x: c.x - c.w * 0.1 }, { ...c, x: c.x + c.w * 0.1 }],
    [{ ...c, w: c.w * 0.88, h: c.h * 0.88 }, { ...c, w: c.w * 1.08, h: c.h * 1.08 }],
    [{ ...c, x: c.x + c.w * 0.1, y: c.y + c.h * 0.04 }, { ...c, x: c.x - c.w * 0.08, y: c.y - c.h * 0.04, r: -1.5 }],
  ][v % 4];
  return camAt(f, [[0, k[0]], [len + 4, k[1], E.soft]]);
};
const SEAK: Record<string, SkyKey> = { day: 'noon', noon: 'noon', peach: 'peach', storm: 'storm', night: 'night', dawn: 'dawn', dusk: 'dusk', gold: 'gold', morning: 'morning', clear: 'clear' };
const dark = (k: SkyKey) => k === 'night' || k === 'storm';

// ---------- acting ----------
type Who = [string | number, string, number, number?]; // [cast key or sailor index, act, x, y]
const act = (f: number, a: string, i: number, tE: number) => {
  const sway = { headTilt: Math.sin(f / 22 + i) * 4 };
  switch (a) {
    case 'talk': return { ...EMO.warm, ...sway, talk: 1, ...(i % 2 ? G.chest : G.point) };
    case 'tell': return { ...EMO.determined, ...sway, talk: 1, ...kfPose(f, [[0, G.raise], [30, G.point], [60, G.chest], [90, G.raise]]) };
    case 'order': return { ...EMO.determined, ...sway, talk: 1, browIn: 5, ...kfPose(f, [[0, G.chest], [20, G.point], [50, G.dismiss], [80, G.point]]) };
    case 'warn': return { ...EMO.worried, ...sway, talk: 1, ...G.pointUp, browIn: 6, rhx: 96 + Math.sin(f / 7) * 20 };
    case 'point': return { ...EMO.worried, ...sway, ...G.point };
    case 'sky': return { ...EMO.worried, ...sway, ...G.pointUp, eyeY: -4, headY: -6 };
    case 'refuse': return { ...EMO.proud, smile: 0.1, talk: 1, headTilt: Math.sin(f / 9) * 9, ...G.dismiss };
    case 'proud': return { ...EMO.proud, ...sway, ...G.hips };
    case 'greed': return { ...EMO.happy, ...sway, ...G.reach, rhx: 150 + Math.sin(f / 6) * 30 };
    case 'angry': return { ...EMO.determined, browIn: 9, smile: 0, talk: 1, ...sway, ...kfPose(f, [[0, G.point], [16, G.dismiss], [32, G.point]]) };
    case 'watch': return { ...EMO.worried, ...sway, turn: 0.6, eyeX: 4, ...G.behind };
    case 'listen': return { ...EMO.worried, headTilt: 8 + Math.sin(f / 30) * 3, eyeX: 4, ...G.chin };
    case 'scared': return { ...EMO.scared, ...sway, tremble: 1, ...G.protect };
    case 'brace': return { ...EMO.scared, lean: Math.sin(f / 6) * 8, ...G.brace, tremble: 0.8 };
    case 'shock': return { ...kfPose(f, [[0, EMO.worried], [Math.max(1, tE), EMO.shocked]]), ...sway, ...G.face };
    case 'grieve': return { ...EMO.grieving, ...sway, ...G.chest };
    case 'pull': return { ...EMO.determined, lean: -10 + Math.sin(f / 5) * 4, ...G.reach, lhy: -280, rhy: -300, tremble: 0.6 };
    case 'net': return { ...EMO.warm, lean: Math.sin(f / 10) * 6, ...G.reach, rhy: -260 + Math.sin(f / 8) * 30 };
    case 'count': return { ...EMO.happy, talk: 1, ...G.paper, rhx: 60 + Math.sin(f / 5) * 30 };
    case 'read': return { ...EMO.neutral, lids: 0.3, ...G.paper, headTilt: Math.sin(f / 30) * 3 };
    case 'measure': return { ...EMO.determined, ...G.pointUp, lhx: -30, lhy: -430, eyeY: -5, headY: -5 };
    case 'cheer': return { ...EMO.happy, ...G.cheer, headTilt: Math.sin(f / 8 + i) * 6 };
    case 'nod': return { ...EMO.warm, headY: Math.abs(Math.sin(f / 9)) * 8, ...G.chest };
    case 'shake': return { ...EMO.proud, headTilt: Math.sin(f / 5) * 10, ...G.hips };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
const cast = (o: O, f: number, tE: number, ys = 40, scale = 1) => (o.who ?? []).map(([c, a, x, y]: Who, i: number) => {
  const wk = a === 'walk' || a === 'run' ? walk(f + i * 9, { dir: x < 0 ? 1 : -1, cps: a === 'run' ? 1.6 : 1 }) : null;
  const pose = wk ? { ...EMO.determined, ...wk.pose } : act(f, a, i, tE);
  const lk = look(c);
  return <g key={i}><Puppet look={lk} pose={pose} x={x + (wk ? (wk.dx % 500) * (x < 0 ? 1 : -1) * 0.6 : Math.sin(f / 40 + i) * 10)} y={y ?? ys} s={scale} frame={f + i * 5} />
    {c === 'king' && <Crown x={x} y={(y ?? ys) - 560 * scale} s={scale * 0.9} />}</g>;
});

// ---------- 1. ships at sea ----------
/** o: k, n ships, storm, drag (ships pushed toward the rocks), sink (one ship goes down from cue w), isle (island behind),
 *  chase (a dhow fleeing), fleet, far, drift, research, safe (calm bay), dhows, gulls, lightning */
export const SeaShip = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? (o.storm ? 'storm' : 'noon')] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const n = o.ships ?? 1;
  const sink = o.sink ? clamp((f - tE) / Math.max(30, len - tE)) : 0;
  const drag = o.drag ? clamp(f / Math.max(60, len)) : 0;
  const c: Cam = { x: o.cx ?? 0, y: o.cy ?? -380, w: (o.cw ?? 2300) * (o.far ? 1.25 : 1), h: (o.cw ?? 2300) * 0.5625 * (o.far ? 1.25 : 1) };
  const amp = o.storm ? 26 : 6;
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} shake={o.storm ? 4 + Math.sin(f / 3) * 2 : 0} vignette={dark(k) ? 0.6 : 0.35}>
      <Sky k={k} horizon={-120} sun={k === 'noon' || k === 'peach' || k === 'gold' || k === 'morning' ? [700, -700, 80] : null} moon={k === 'night' ? [-700, -800] : null} stars={k === 'night'} />
      <Clouds k={k} y={-900} n={o.storm ? 10 : 5} speed={o.storm ? 60 : 10} />
      {o.isle && <L p={0.35}><Isle x={o.isle === 'left' ? -900 : 900} y={-110} s={0.8} dark={dark(k) ? 0.5 : 0} dir={o.isle === 'left' ? -1 : 1} /></L>}
      <L p={0.4}><Sea k={k} y={-120} rows={5} gap={44} amp={amp * 0.6} /></L>
      {o.port && <L p={0.45}><Fort x={-900} y={-120} s={0.55} f={f} flag="om" /><Fort x={-400} y={-120} s={0.4} f={f} flag="none" /></L>}
      {o.fleet && <L p={0.55}>{Array.from({ length: 9 }, (_, i) => <Galleon key={i} x={-1300 + i * 330 + f * 1.6} y={-140 + (i % 3) * 30} s={0.28} f={f} seed={i + 2} />)}</L>}
      <L p={o.far ? 0.6 : 0.9}>
        {Array.from({ length: n }, (_, i) => {
          const sx = (o.sx ?? 0) + (n > 1 ? -700 + (i * 1400) / (n - 1) : 0) + (o.sail ? f * 2.2 * (o.dir ?? 1) : 0) + drag * 700;
          const isSink = o.sink && i === (o.sinkI ?? 0);
          const sy = (o.sy ?? 0) + (i % 2) * 40 + (isSink ? sink * 520 : 0);
          return <g key={i} opacity={isSink ? 1 - clamp((sink - 0.8) / 0.2) : 1} transform={isSink ? `rotate(${sink * 28} ${sx} ${sy})` : undefined}><Galleon x={sx} y={sy} s={(o.s ?? 0.85) * (o.far ? 0.6 : 1) * (n > 2 ? 0.7 : 1)} f={f + i * 7 + (o.storm ? f * 2 : 0)} seed={i + 1} dir={o.dir ?? 1} dark={dark(k) ? 0.35 : 0} /></g>;
        })}
        {o.chase && <Dhow x={(o.dir ?? 1) * (600 + f * 3.5)} y={60} s={0.6} f={f} seed={3} dir={o.dir ?? 1} crew={3} />}
        {o.research && <Research x={o.rx ?? 200} y={40} s={0.9} f={f} />}
        {o.dhows && [0, 1, 2].map((i) => <Dhow key={i} x={-1000 + i * 700 + f * 2} y={60 + i * 50} s={0.5} f={f} seed={i} crew={3} />)}
      </L>
      {o.rocks && <L p={1.05}><Isle x={1100} y={260} s={0.9} dark={dark(k) ? 0.5 : 0} /></L>}
      <L p={1.3}><Sea k={k} y={230} rows={3} gap={90} amp={amp * 1.4} /></L>
      {o.drift && <L p={1.2}><Drift f={f} y={250} /></L>}
      {o.splash && <Splash x={o.splash} y={200} at={Math.max(0, tE)} s={1.6} />}
      {o.storm && <><Rain amount={0.9} /><Wind amount={0.9} leaves={false} /></>}
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 200} y={-700 + i * 50} s={0.8} seed={i} />)}</L>}
      {o.lightning && <Lightning at={[Math.round(len * 0.3), Math.round(len * 0.75)]} x={0.75} />}
      {k === 'night' && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. on a carrack's deck ----------
/** o: k, who, storm, chest (open on cue), fishers (two fishermen at the rail), cannon, ropes (snap on cue), letter */
export const Deck = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? (o.storm ? 'storm' : 'noon')] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.35));
  const tilt = Math.sin(f / (o.storm ? 9 : 31)) * (o.storm ? 4 : 1.2);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2000, h: (o.cw ?? 2000) * 0.5625 }, o.v ?? 0)} shake={o.storm ? 6 : 0} vignette={0.5}>
      <Sky k={k} horizon={-60} stars={k === 'night'} sun={k === 'noon' || k === 'peach' ? [-600, -700, 70] : null} />
      <Clouds k={k} y={-900} n={6} speed={o.storm ? 60 : 8} />
      <L p={0.35}><Sea k={k} y={-60} rows={4} gap={50} amp={o.storm ? 22 : 6} />{o.isle && <Isle x={700} y={-60} s={0.45} dark={dark(k) ? 0.5 : 0} />}{o.coast && [-800, -300, 300].map((x, i) => <Palm key={i} x={x + f * 0.4} y={-60} s={0.4} seed={i} />)}</L>
      <L p={0.8}>
        <g transform={`rotate(${tilt})`}>
          <rect x={-120} y={-1400} width={40} height={1250} fill="#5A3A2A" stroke={LN} strokeWidth={4} />
          <path d={`M-560,-1250 Q-100,${-1150 + Math.sin(f / 14) * 20} 360,-1250 L330,-700 Q-100,${-640 + Math.sin(f / 14) * 20} -530,-700 Z`} fill="#F6EBD2" stroke={LN} strokeWidth={5} />
          <path d="M-100,-1180 L-100,-720 M-300,-950 L100,-950" stroke="#C8102E" strokeWidth={26} />
          <path d={`M-900,-200 L-120,-1350 M700,-200 L-80,-1350`} stroke="#3A2A22" strokeWidth={5} opacity={o.ropes && f > tE ? 0 : 1} />
        </g>
        <rect x={-2000} y={-200} width={4000} height={1200} fill="#9C6B45" />
        {Array.from({ length: 30 }, (_, i) => <path key={'pl' + i} d={`M-2000,${-200 + i * 40} L2000,${-200 + i * 40}`} stroke="#7A4E32" strokeWidth={4} />)}
        {o.cannon && <Cannon x={-900} y={-60} s={1.2} />}
        {o.chest && <Chest x={o.chestX ?? 250} y={60} s={1.1} open={clamp((f - tE) / 18)} f={f} />}
        {o.sacks && [0, 1, 2].map((i) => <Sack key={i} x={-700 + i * 200} y={60} s={0.9} c={['#B5473C', '#6A3A1A', '#C98A3A'][i]} />)}
        {o.letter && <Letter x={o.letterX ?? 200} y={-120} s={1.1} rot={-6} seal={1} f={f} />}
      </L>
      <L>{cast(o, f, tE)}{o.astro && <g transform={`translate(${96 + Math.sin(f / 40) * 10},-520)`}><Disc x={0} y={0} s={0.2} f={f} rot={Math.sin(f / 18) * 10} /></g>}</L>
      {o.fishers && <L>{[0, 1].map((i) => <Puppet key={i} look={look(i ? 'fisher2' : 'fisher')} pose={act(f, i ? 'sky' : 'warn', i, tE)} x={-650 - i * 260} y={60} frame={f + i * 4} />)}</L>}
      <L p={1.3}><rect x={-2200} y={260} width={4400} height={40} fill="#6E4028" stroke={LN} strokeWidth={4} />{Array.from({ length: 22 }, (_, i) => <rect key={i} x={-2200 + i * 210} y={290} width={30} height={300} fill="#6E4028" stroke={LN} strokeWidth={3} />)}</L>
      {o.storm && <><Rain amount={1} /><Wind amount={0.9} leaves={false} /></>}
      {o.lightning && <Lightning at={[Math.round(len * 0.4)]} x={0.3} />}
      {k === 'night' && <Wash color="#1a1440" o={0.28} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. the island shore ----------
/** o: k, who (fishermen), nets, skiffs, ships offshore n, storm, safe (four ships calm), survivors (men wade in on cue) */
export const Shore = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'peach'] ?? 'peach';
  const tE = at(tw(o.n, o.w, 0.3));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2200, h: (o.cw ?? 2200) * 0.5625 }, o.v ?? 0)} shake={o.storm ? 5 : 0} vignette={dark(k) ? 0.6 : 0.4}>
      <Sky k={k} horizon={-200} stars={k === 'night'} sun={k === 'peach' || k === 'gold' || k === 'dusk' ? [500, -500, 70] : null} />
      <Clouds k={k} y={-900} n={o.storm ? 9 : 4} speed={o.storm ? 60 : 8} />
      <L p={0.3}><Sea k={k} y={-200} rows={4} gap={40} amp={o.storm ? 20 : 5} />
        {(o.ships ?? 0) > 0 && Array.from({ length: o.ships }, (_, i) => <Galleon key={i} x={-400 + i * 420} y={-200} s={0.35} f={f + i * 9} seed={i + 1} dark={dark(k) ? 0.4 : 0} />)}
      </L>
      <L p={0.55}><Isle x={-1300} y={-60} s={1.1} dark={dark(k) ? 0.55 : 0} dir={-1} /></L>
      <L><Ground y={40} color={dark(k) ? '#8A7A6A' : '#E7C48A'} lip={dark(k) ? '#A89A8A' : '#FFE6B0'} />
        {o.nets && <Net x={-200} y={60} s={1} f={f} />}
        {o.skiffs && [0, 1].map((i) => <Skiff key={i} x={500 + i * 420} y={80 + i * 30} s={0.8} f={0} seed={i} />)}
        {cast(o, f, tE, 60)}
        {o.survivors && [0, 1, 2].map((i) => { const go = clamp((f - tE - i * 10) / 50); return <Puppet key={'s' + i} look={look(i)} pose={{ ...EMO.scared, ...G.reach, tremble: 0.5 }} x={900 - go * 500 + i * 160} y={260 - go * 160} s={0.85} frame={f + i * 6} legs={go > 0.6} />; })}
      </L>
      <L p={1.3} blur={2}><Sea k={k} y={330} rows={2} gap={80} amp={o.storm ? 26 : 10} />{o.drift && <Drift f={f} y={340} />}</L>
      {o.storm && <><Rain amount={0.9} /><Wind amount={0.9} leaves={false} /></>}
      {k === 'night' && <Wash color="#1a1440" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the map ----------
/** o: cape 'draw'|n, aden 'draw'|n, pins [], focus key, zoom, islands (ring), ship (a carrack on the route) */
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const fc = ({ all: [-500, 500], india: [1000, 300], arabia: [300, -100], islands: [480, 110], lisbon: [-2200, -800], aden: [100, 200] } as Record<string, number[]>)[o.focus ?? 'all'] ?? [0, 0];
  const zoom = o.zoom ?? 7200;
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  const draw = (v: any) => (v === 'draw' ? clamp((f - tE) / Math.max(20, len * 0.75)) : (v ?? 0));
  return (
    <Scene cam={move(f, len, { x: fc[0], y: fc[1], w: zoom, h: zoom * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><WorldMap f={f} cape={draw(o.cape)} aden={draw(o.aden)} islands={o.islands ? clamp((f - tE) / 15) : 0} pins={pins} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. the palace in Lisbon ----------
export const Palace = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  return (
    <Scene cam={move(f, len, { x: 0, y: -420, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.5}>
      <L p={0.5}><Wall color="#E9DCC0" stripe="#D8C8A6" floorY={60} wain="#7A4A2A" />
        {[-700, 700].map((x, i) => <Window key={i} x={x} y={-600} w={300} h={420} curtain="#7A1E2E"><rect x={x - 150} y={-810} width={300} height={420} fill="#9FD0E8" /></Window>)}
        <Flag x={-300} y={-300} h={320} f={f} kind="pt" />
      </L>
      <L><Throne x={o.kx ?? 0} y={60} s={0.9} />
        {cast({ ...o, who: [['king', o.kact ?? 'proud', o.kx ?? 0, 40], ...(o.who ?? [])] }, f, tE)}
        {o.gold && <Chest x={-520} y={110} s={1} open={1} f={f} />}
        {o.sacks && [0, 1].map((i) => <Sack key={i} x={500 + i * 220} y={110} s={1} c={i ? '#6A3A1A' : '#B5473C'} />)}
      </L>
      <L p={1.3}><Lantern x={-800} y={-120} s={1.4} /><Lantern x={820} y={-100} s={1.3} seed={3} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. the Indian coast ----------
/** o: who, palace (the ruler watches), ships n leaving, k */
export const India = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'gold'] ?? 'gold';
  const tE = at(tw(o.n, o.w, 0.3));
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2100, h: 1180 }, o.v ?? 0)} vignette={0.45}>
      <Sky k={k} horizon={-200} sun={[600, -560, 70]} />
      <L p={0.3}><Sea k={k} y={-200} rows={4} gap={40} amp={5} />{(o.ships ?? 0) > 0 && Array.from({ length: o.ships }, (_, i) => <Galleon key={i} x={-300 + i * 300 + f * 1.8} y={-200} s={0.28} f={f + i * 5} seed={i + 1} />)}</L>
      <L p={0.6}>{[-1100, -700, 700, 1100].map((x, i) => <Palm key={i} x={x} y={0} s={1} wind={0.2} seed={i} />)}
        {o.palace && <g transform="translate(-200,0)"><rect x={-400} y={-520} width={800} height={520} fill="#E2B87A" stroke={LN} strokeWidth={6} /><path d="M-460,-520 L0,-760 L460,-520 Z" fill="#B5473C" stroke={LN} strokeWidth={6} />{[-250, 0, 250].map((x) => <path key={x} d={`M${x - 60},0 L${x - 60},-260 Q${x},-340 ${x + 60},-260 L${x + 60},0 Z`} fill="#6A3A1A" />)}</g>}
      </L>
      <L><Ground y={40} color="#D9B07A" lip="#F2D3A0" />{cast(o, f, tE, 60)}</L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. under the sea ----------
/** o: dark, bury (sand over the wreck 0..1 or 'grow'), divers n, finds (glints), anchor (drags), objects bell|coin|disc|ball, time (fast sun) */
export const Below = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const bury = o.bury === 'grow' ? clamp(f / Math.max(30, len)) : (o.bury ?? 0.3);
  const lift = o.lift ? clamp((f - tE) / 50) : 0;
  return (
    <Scene cam={move(f, len, { x: 0, y: 120, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.5}>
      <L p={0.3}><Under f={f} dark={o.dark ?? 0.35} /></L>
      <L p={0.8}><Timbers bury={bury} f={f} /></L>
      <L>
        {o.anchor && <g transform={`translate(${-500 + clamp(f / len) * 800},${300 + Math.sin(f / 4) * 6})`}><Anchor x={0} y={0} s={0.9} rot={-70 + Math.sin(f / 6) * 6} /><path d={`M0,-200 L${-400},-1200`} stroke="#3A2A22" strokeWidth={10} />{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-80 - i * 60} cy={60 + Math.sin(f / 3 + i) * 10} r={30 + i * 10} fill="#C9B48A" opacity={0.5 - i * 0.08} />)}</g>}
        {o.finds && [0, 1, 2].map((i) => <circle key={i} cx={-500 + i * 500} cy={420 + rnd(i) * 60} r={18 + Math.sin(f / 6 + i) * 6} fill="#FFF4C8" opacity={0.7 + Math.sin(f / 5 + i) * 0.2} />)}
        {o.obj === 'bell' && <Bell x={o.ox ?? 200} y={430 - lift * 400} s={0.8} crust={1} />}
        {o.obj === 'ball' && [0, 1, 2].map((i) => <Ball key={i} x={-200 + i * 240} y={440} s={0.8} vs={i === 1 ? 1 : 0} />)}
        {o.obj === 'disc' && <Disc x={200} y={420 - lift * 400} s={0.6} rot={30} />}
        {o.obj === 'coin' && <Coin x={200} y={420 - lift * 400} s={0.6} f={f} />}
        {Array.from({ length: o.divers ?? 0 }, (_, i) => <Diver key={i} x={(o.dx ?? -500) + i * 600} y={-120 + i * 120 + (o.down ? clamp(f / len) * 300 - 300 : 0)} s={0.8} f={f + i * 20} />)}
        {o.fan && <g>{Array.from({ length: 8 }, (_, i) => { const ph = (f / 20 + i / 8) % 1; return <circle key={i} cx={150 + ph * 300} cy={430 - ph * 300} r={30 + ph * 60} fill="#C9B48A" opacity={0.5 * (1 - ph)} />; })}</g>}
        {o.grid && <g opacity={0.8}>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-1000 + i * 400},380 L${-1000 + i * 400},900 M-1000,${380 + i * 100} L1000,${380 + i * 100}`} stroke="#FFC93C" strokeWidth={5} strokeDasharray="20 14" />)}</g>}
      </L>
      {o.time && <Glow x={-800 + (f * 12) % 1600} y={-900} r={300} color="#FFF4C8" o={0.35} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. close-up of a find ----------
/** o: kind bell|coin|disc|ball|pages|letter|news|anchor|chest|gold, scan (reveal on cue), laser, bg */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const rev = clamp((f - tE) / 24);
  const kind = o.kind ?? 'bell';
  const lab = o.lab || o.scan || o.laser;
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={lab ? '#1A2A30' : o.bg ?? '#2A1A24'} /><Glow x={0} y={-300} r={800} color={lab ? '#7FFFE8' : '#FFD98A'} o={0.3 + Math.sin(f / 20) * 0.04} /></L>
      <L><rect x={-2000} y={60} width={4000} height={1200} fill={lab ? '#3A4650' : '#5A3428'} />
        {kind === 'bell' && (o.scan ? <Screen x={0} y={-320} w={900} h={620}><g transform="translate(0,200) scale(1.4)"><Bell x={0} y={0} crust={1 - rev * 0.6} scan={rev} f={f} /></g></Screen> : <Bell x={0} y={40} s={1.2} crust={o.crust ?? 0} f={f} swing={o.swing ?? 3} />)}
        {kind === 'coin' && <Coin x={0} y={-300} s={1.6} f={f} gold={o.gold} />}
        {kind === 'gold' && [0, 1, 2, 3, 4].map((i) => <Coin key={i} x={-480 + i * 240} y={-200 + (i % 2) * 60} s={0.8} f={f + i * 13} gold />)}
        {kind === 'disc' && <Disc x={0} y={-320} s={1.3} marks={o.laser ? rev : 0} f={f} rot={Math.sin(f / 40) * 6} />}
        {kind === 'disc' && o.laser && <path d={`M${-500 + ((f * 18) % 1000)},-640 L${-500 + ((f * 18) % 1000)},0`} stroke="#FF3B3B" strokeWidth={6} opacity={0.8} />}
        {kind === 'ball' && [0, 1, 2].map((i) => <Ball key={i} x={-460 + i * 460} y={-80 + (i === 1 ? -40 : 0)} s={i === 1 ? 1.5 : 1.1} vs={i === 1 ? rev : 0.6} />)}
        {kind === 'pages' && <g>{[0, 1, 2].map((i) => <Page key={i} x={-420 + i * 420} y={-200 + (i % 2) * 40} s={0.9} rot={-8 + i * 8} seed={i + 1} seal={i === 1} />)}<g transform={`translate(${-300 + Math.sin(f / 30) * 400},-240)`}><circle r={120} fill="#BFE8F0" opacity={0.35} stroke="#6A4630" strokeWidth={14} /><path d="M80,90 L200,220" stroke="#6A4630" strokeWidth={26} strokeLinecap="round" /></g></g>}
        {kind === 'letter' && <Letter x={0} y={-240} s={2} rot={-4} seal={1} f={f} />}
        {kind === 'news' && [0, 1, 2].map((i) => <Paper key={i} x={-480 + i * 480} y={-220} s={0.8} rot={-6 + i * 6} head={['ESMERALDA FOUND', 'OLDEST BELL', 'OLDEST ASTROLABE'][i]} />)}
        {kind === 'anchor' && <Anchor x={0} y={-60} s={1.6} rot={Math.sin(f / 30) * 4} />}
        {kind === 'chest' && <Chest x={0} y={40} s={2} open={clamp((f - tE) / 20)} f={f} />}
        {kind === 'trio' && <g><Bell x={-520} y={20} s={0.8} f={f} swing={2} /><Coin x={0} y={-200} s={0.9} f={f} /><Disc x={520} y={-200} s={0.7} f={f} /></g>}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. a modern room: the British team, Warwick lab ----------
export const Lab = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  return (
    <Scene cam={move(f, len, { x: 0, y: -360, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.5}>
      <L p={0.5}><Wall color="#D8DEE4" stripe="#C6CED6" floorY={60} wain="#5A6A78" /></L>
      <L><rect x={-900} y={-180} width={1800} height={60} fill="#7A8490" stroke={LN} strokeWidth={5} />
        {o.kind === 'disc' ? <><Disc x={0} y={-330} s={0.7} marks={clamp((f - tE) / 30)} f={f} /><path d={`M-300,-700 L${-200 + ((f * 14) % 400)},-330`} stroke="#FF3B3B" strokeWidth={5} /><rect x={-360} y={-760} width={120} height={80} fill="#2A2E36" stroke={LN} strokeWidth={4} /></> : <Screen x={0} y={-450} w={700} h={420}><Bell x={0} y={160} s={0.9} crust={0.4} scan={clamp((f - tE) / 24)} f={f} /></Screen>}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. dark card: numbers, questions ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const bg = o.bg ?? '#14202E';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={bg} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#1E3044" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#2FA3B5'} o={0.3 + Math.sin(f / 20) * 0.05} /></L>
      {o.ship && <L><g transform={`translate(0,${-160 + Math.sin(f / 30) * 10}) scale(0.7)`} opacity={0.6}><Galleon x={0} y={0} f={f} /></g></L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#D7263D" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      {o.ships && <L>{Array.from({ length: o.ships }, (_, i) => <Galleon key={i} x={-700 + i * 470} y={-80 + Math.sin(f / 20 + i) * 8} s={0.38} f={f + i * 4} seed={i + 1} />)}</L>}
      <Motes o={0.5} n={18} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 11. title card ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#0C1A26" /><Glow x={0} y={-320} r={700 + Math.sin(f / 15) * 40} color="#2FA3B5" o={0.35} /></L>
      <L p={0.7}><g transform={`translate(0,${-20 + Math.sin(f / 30) * 8}) scale(0.6)`} opacity={0.45}><Galleon x={0} y={0} f={f} dark={0.3} /></g></L>
      <L><text x={0} y={-560} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={190} fill="#FFF4DC" stroke="#2a1420" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'إزميرالدا'}</text>
        <text x={0} y={-420} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={84} fill="#7FE0D0" stroke="#2a1420" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'ESMERALDA · 1503'}</text>
      </L>
      <Motes o={0.6} n={22} />
      {words(o, at)}
    </Scene>
  );
};
