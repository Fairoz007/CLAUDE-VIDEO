// The Nasnas: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; fires and torches flicker, the thicket sways, the verse rises as letters,
// the hops land as sand puffs on their words. The creature is only ever a half shadow with one eye.
import React from 'react';
import { E, clamp, kfPose } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Motes, Sky, Clouds, Sea } from '../engine/nature';
import { Ground, OilLamp, Wall } from '../engine/sets';
import { Puppet, Look } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { Dhow, Rocks } from './gulfkit';
import { camAt } from './common';
import { BlackTent, Camel, Campfire, Dune, Dunes, KLamp, SAND, SUV, kid, man } from './dukit';
import { Dog, Song } from './silkit';
import { Box, CamelLoad, Hops, Luban, LubanTree, NC, Nasnas, OneEye, Pillars, Puff, SArabia, Sack, ShopWall, Stall, Thicket, Torch, WhiteTown } from './nnkit';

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
// time 0..1 of an option given as true (from the start), a cue word (from that word) or a number
const fromCue = (o: O, v: any, f: number, at: (s: number) => number, d = 20, fr = 0.45): number => {
  if (v === undefined || v === false) return 0;
  if (typeof v === 'number') return v;
  if (v === true) return 1;
  return clamp((f - at(tw(o.n, String(v), fr))) / d);
};
/** frame (in the shot) of a cue word, or a fraction of the part */
const fAt = (o: O, v: any, at: (s: number) => number, fr = 0.4) => (typeof v === 'string' ? at(tw(o.n, v, fr)) : typeof v === 'number' ? v : 0);

// ---------- people and their acting ----------
type Who = [string | number, string, number, number?, number?]; // [cast key | 'm1' man | 'k1' child, act, x, y, opacity]
const lookOf = (c: string | number): Look => (typeof c === 'number' ? kid(c) : /^m\d+$/.test(c) ? man(+c.slice(1)) : /^k\d+$/.test(c) ? kid(+c.slice(1)) : NC[c] ?? man(1));
const act = (f: number, a: string, i: number, tE: number) => {
  const sway = { headTilt: Math.sin(f / 22 + i) * 4 };
  switch (a) {
    case 'talk': return { ...EMO.warm, ...sway, talk: 1, ...(i % 2 ? G.chest : G.point) };
    case 'ask': return { ...EMO.worried, ...sway, talk: 1, ...G.reach, rhx: 200, rhy: -400 };
    case 'tell': return { ...EMO.determined, ...sway, talk: 1, ...kfPose(f, [[0, G.raise], [30, G.point], [60, G.chest], [90, G.raise]]) };
    case 'warn': return { ...EMO.worried, ...sway, talk: 1, ...G.pointUp, browIn: 6 };
    case 'whisper': return { ...EMO.worried, talk: 1, lean: 16, ...G.chin, eyeX: 6, headTilt: 8 };
    case 'listen': return { ...EMO.worried, headTilt: 8 + Math.sin(f / 30) * 3, eyeX: 4, ...G.chin };
    case 'scared': return { ...EMO.scared, ...sway, tremble: 1, ...G.protect };
    case 'shiver': return { ...EMO.scared, tremble: 1, ...G.clasp, headTilt: Math.sin(f / 5) * 3 };
    case 'shock': return { ...kfPose(f, [[0, EMO.worried], [Math.max(1, tE), EMO.shocked]]), ...sway, ...G.face };
    case 'laugh': return { ...EMO.happy, open: 0.7 + Math.sin(f / 4) * 0.2, ...G.belly, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'angry': return { ...EMO.determined, browIn: 10, smile: 0, talk: 1, ...G.point, headTilt: Math.sin(f / 10) * 4 };
    case 'point': return { ...EMO.shocked, ...G.reach, rhx: 230, rhy: -430, eyeX: 6, headTilt: -4 };
    case 'scream': return { ...EMO.shocked, open: 0.8, ...G.reach, rhx: 240, rhy: -420, tremble: 0.5 };
    case 'stare': return { ...EMO.neutral, wide: 1.2, smile: 0, eyeX: 3, headTilt: Math.sin(f / 50) * 2, ...G.behind };
    case 'gaze': return { ...EMO.neutral, wide: 1.25, smile: 0, eyeX: 7, eyeY: -3, headTilt: -6 + Math.sin(f / 60) * 2, ...G.clasp };
    case 'stars': return { ...EMO.warm, eyeY: -8, headTilt: -14 + Math.sin(f / 50) * 3, ...G.pointUp };
    case 'look': return { ...EMO.worried, turn: 0.5, eyeX: 6, headTilt: Math.sin(f / 30) * 4, ...G.behind };
    case 'away': return { ...EMO.neutral, turn: 0.9, headTilt: Math.sin(f / 40) * 3, ...G.behind };
    case 'sing': return { ...EMO.tender, lids: 0.45, open: 0.25 + Math.sin(f / 9) * 0.15, headTilt: 8 + Math.sin(f / 26) * 5, ...G.clasp };
    case 'belt': return { ...EMO.determined, open: 0.45 + Math.sin(f / 7) * 0.2, headTilt: -10 + Math.sin(f / 20) * 4, ...G.cheer };
    case 'pant': return { ...EMO.worried, open: 0.4 + Math.abs(Math.sin(f / 5)) * 0.3, lean: 14 + Math.sin(f / 5) * 4, ...G.brace };
    case 'wave': return { ...EMO.tender, ...G.reach, rhx: 160 + Math.sin(f / 6) * 40, rhy: -560, headTilt: 6 };
    case 'pray': return { ...EMO.tender, talk: 1, lhx: -60, lhy: -520, rhx: 60, rhy: -520, headTilt: -10 };
    case 'tender': return { ...EMO.tender, ...sway, ...G.reach };
    case 'hug': return { ...EMO.tender, lhx: 120, lhy: -300, rhx: 190, rhy: -300, headTilt: 10 };
    case 'grief': return { ...EMO.grieving, lids: 0.5, ...G.clasp, headTilt: 14 };
    case 'work': return { ...EMO.warm, lean: 18, lhx: 80, lhy: -150 + Math.sin(f / 6) * 30, rhx: 160, rhy: -160 - Math.sin(f / 6) * 30, headTilt: 12 };
    case 'count': return { ...EMO.happy, lean: 10, lhx: 90, lhy: -300, rhx: 150, rhy: -300 + Math.abs(Math.sin(f / 5)) * -40, headTilt: 10 };
    case 'pull': return { ...EMO.determined, lean: -14 + Math.sin(f / 10) * 4, lhx: 170, lhy: -330, rhx: 230, rhy: -350 };
    case 'tug': return { ...EMO.worried, talk: 1, lean: 10, lhx: 160, lhy: -300, rhx: 220 + Math.sin(f / 5) * 20, rhy: -320 };
    case 'sit': return { ...EMO.neutral, wide: 1.1, smile: 0, eyeX: 2, headTilt: Math.sin(f / 50) * 2, ...G.clasp };
    case 'smile': return { ...EMO.happy, ...sway, ...G.behind };
    case 'proud': return { ...EMO.proud, ...sway, talk: 1, ...G.hips };
    case 'tired': return { ...EMO.neutral, lids: 0.5, smile: 0, lean: 10, ...G.brace, headTilt: 12 };
    case 'nod': return { ...EMO.warm, headTilt: Math.sin(f / 8) * 8, ...G.chin };
    case 'shake': return { ...EMO.neutral, smile: 0, turn: Math.sin(f / 7) * 0.3, ...G.behind };
    case 'shrug': return { ...EMO.warm, shrug: 1, talk: 1, ...G.chest };
    case 'offer': return { ...EMO.warm, ...G.reach, rhx: 220, rhy: -330, headTilt: 6 };
    case 'turnit': return { ...EMO.neutral, smile: 0, lhx: 60, lhy: -420, rhx: 120 + Math.sin(f / 8) * 20, rhy: -440, eyeY: 6, headTilt: 10 };
    case 'idle': return { ...EMO.neutral, ...sway, ...G.behind };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
const STICK = new Set(['bukhamis', 'shepherd']);
const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
  <g>{who.map(([c, a, x, y, op], i) => {
    const look = lookOf(c), ks = (look.child ? 0.72 : 1) * s, yy = y ?? 60, opc = op ?? 1;
    if (a === 'lie') return <Puppet key={i} look={look} pose={{ ...EMO.neutral, lids: 1, smile: 0, open: 0.05 }} x={x} y={yy + Math.sin(f / 30 + i) * 3} s={ks} rot={-90} frame={f + i * 5} opacity={opc} />;
    if (a === 'run' || a === 'runl') {
      const dir = a === 'runl' ? -1 : 1; const r = run(f + i * 7, { dir, cps: 1.4 });
      return <Puppet key={i} look={look} pose={{ ...EMO.scared, ...r.pose, open: 0.4 }} x={x + clamp(r.dx / 1500, -0.3, 0.3) * 1500} y={yy} s={ks} frame={f + i * 5} opacity={opc} />;
    }
    if (a === 'leave' || a === 'leavel') {
      const dir = a === 'leavel' ? -1 : 1; const wk = walk(f + i * 9, { dir, cps: 0.8 });
      return <Puppet key={i} look={look} pose={{ ...EMO.neutral, ...wk.pose, turn: 0.95 * dir }} x={x + dir * clamp(f / 90, 0, 1.6) * 420} y={yy - clamp(f / 90, 0, 1.6) * 40} s={ks * (1 - clamp(f / 90, 0, 1.6) * 0.12)} frame={f + i * 5} opacity={opc * (1 - clamp((f - tE) / 60) * 0.8)} />;
    }
    const wk = a === 'walk' || a === 'walkl' || a === 'creep' || a === 'creepl' ? walk(f + i * 9, { dir: a === 'walkl' || a === 'creepl' ? -1 : 1, cps: a.startsWith('creep') ? 0.6 : 1.0 }) : null;
    const pose = a.startsWith('creep') ? { ...EMO.worried, ...G.behind, lean: 14 } : act(f, wk ? 'look' : a, i, tE);
    const px = x + (wk ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 : Math.sin(f / 40 + i) * 10);
    const stick = STICK.has(String(c)) && a !== 'warn' && a !== 'stars' && a !== 'pull' || a === 'stickk';
    return <g key={i}><Puppet look={look} pose={wk ? { ...pose, ...wk.pose, ...(stick ? { rhx: 120, rhy: -330 } : {}) } : stick ? { ...pose, rhx: 120, rhy: -330 } : pose} x={px} y={yy} s={ks} frame={f + i * 5} opacity={opc} />
      {stick && <path d={`M${px + 120 * ks},${yy - 360 * ks} L${px + 170 * ks},${yy}`} stroke="#6A4630" strokeWidth={14 * ks} strokeLinecap="round" opacity={opc} />}
      {a === 'turnit' && <Luban x={px + 120 * ks} y={yy - 430 * ks} s={0.45 * ks} f={f} />}
      {a === 'count' && <g>{Array.from({ length: 1 + Math.floor(f / 12) % 6 }, (_, k) => <ellipse key={k} cx={px + 150 * ks} cy={yy - 250 * ks - k * 12} rx={34 * ks} ry={9 * ks} fill="#D8D8E0" stroke="#2a1420" strokeWidth={3} />)}</g>}
    </g>;
  })}</g>
);

/** the one shared night look */
const nightWash = (o = 0.32) => <Wash color="#141038" o={o} />;

// ---------- 1. the camp by the thicket (night | dusk | dawn | day) ----------
/** o: k, who, tent (x|false), fire {x, big}|false, camels n camx, ring (sacks in a ring at x), thick {x, y, w, shake (cue|number), p}, nas {x, y, s, hop, o (cue: appears), go (cue: hops away), dir},
 *  eye {x, y, at}, hops {ring {cx,cy,rx,ry,laps} | x0 y0 n dx dy, t (cue|number)}, puffs {x0, y, dx, n, at, every}, torches [x], dogs [{x, dir, bark}], song {x, y, at, s, full},
 *  stone {x, luban (cue|true)}, moon, cx, cy, cw, v */
export const Camp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const night = k === 'night', day = k === 'day', dusk = k === 'dusk';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 1850;
  const fire = o.fire === false ? null : { x: -100, ...(o.fire ?? {}) };
  const big = fire?.big ? (typeof fire.big === 'number' ? fire.big : E.soft(fromCue(o, fire.big, f, at, 40))) : 0;
  const th = o.thick;
  const shake = th ? (typeof th.shake === 'string' ? clamp(1 - Math.abs(f - fAt(o, th.shake, at)) / 50) : th.shake ?? 0) : 0;
  const nas = o.nas;
  const nasO = nas ? (nas.o === undefined ? 1 : typeof nas.o === 'number' ? nas.o : fromCue(o, nas.o, f, at, 14)) * (nas.go ? 1 - fromCue(o, nas.go, f, at, 30) : 1) : 0;
  const hopT = o.hops ? (typeof o.hops.t === 'string' ? fromCue(o, o.hops.t, f, at, 80) : o.hops.t ?? clamp(f / 80)) : 0;
  const ground = night ? SAND.nightNear : day ? '#E2C494' : dusk ? '#B89070' : '#D9AE84';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.7 : 0.35}>
      <Sky k={night ? 'night' : day ? 'clear' : dusk ? 'dusk' : 'dawn'} horizon={-160} stars={night} moon={night && o.moon !== false ? [o.mx ?? 900, -820] : null} sun={day ? [-900, -760, 90] : null} />
      {night && o.moon !== false && <g><circle cx={(o.mx ?? 900) - 30} cy={-820} r={70} fill="#141038" opacity={0.85} /></g>}
      <L p={0.35}><Rocks y={-120} h={220} color={night ? '#3A3456' : '#B8936A'} seed={5} /></L>
      <L p={0.6}><Dunes y={-40} h={110} seed={7} color={night ? SAND.night : day ? '#E2BC82' : SAND.dawn} />
        {th && (th.p ?? 0.6) < 1 && <Thicket x={th.x ?? 0} y={th.y ?? -20} w={th.w ?? 3000} s={th.s ?? 0.8} f={f} dark={night ? 0.55 : dusk ? 0.3 : 0} shake={shake} seed={3} />}
      </L>
      <L>
        <Ground y={60} color={ground} lip={night ? '#7E7698' : '#FFE6B0'} />
        {th && (th.p ?? 0.6) >= 1 && <Thicket x={th.x ?? 0} y={th.y ?? 70} w={th.w ?? 2400} s={th.s ?? 1} f={f} dark={night ? 0.55 : dusk ? 0.3 : 0} shake={shake} seed={4} />}
        {nas && <Nasnas x={nas.x + (nas.go ? fromCue(o, nas.go, f, at, 60) * (nas.dir ?? 1) * 500 : 0)} y={nas.y ?? 40} s={nas.s ?? 0.7} f={f} hop={nas.hop ?? (nas.go ? fromCue(o, nas.go, f, at, 10) : 0)} o={nasO} dir={nas.dir ?? 1} />}
        {th && th.front && <Thicket x={th.front} y={90} w={1400} s={1.1} f={f} dark={night ? 0.6 : 0.2} shake={shake} seed={8} />}
        {(o.tent ?? -650) !== false && <BlackTent x={o.tent ?? -650} y={64} s={o.ts ?? 1} lit={o.lit ?? (night ? 0.8 : 0)} />}
        {o.hops && <Hops x0={o.hops.x0 ?? -900} y0={o.hops.y0 ?? 180} n={o.hops.n ?? 14} dx={o.hops.dx ?? 260} dy={o.hops.dy ?? 0} t={hopT} s={o.hops.s ?? 1.1} ring={o.hops.ring} color={night ? '#2E2840' : '#4A2E1A'} />}
        {Array.from({ length: o.camels ?? 0 }, (_, i) => { const cx = (o.camx ?? 700) + i * 330, dir = i % 2 ? -1 : 1; return <g key={i}><Camel x={cx} y={70 - (i % 2) * 20} s={0.55} f={f} dir={dir} seed={i * 3} dark={night ? 0.45 : 0} walk={o.camwalk} />{o.loads && <CamelLoad x={cx} y={70 - (i % 2) * 20} s={0.55} dir={dir} dark={night ? 0.45 : 0} />}</g>; })}
        {o.ring !== undefined && Array.from({ length: 7 }, (_, i) => <Sack key={'s' + i} x={o.ring + Math.cos(i / 7 * 6.28) * 330} y={90 + Math.sin(i / 7 * 6.28) * 50} s={0.55} dark={night ? 0.4 : 0} empty={o.empty ? 1 : 0} />)}
        {o.stone !== undefined && <g><path d={`M${o.stone.x - 160},70 C${o.stone.x - 150},20 ${o.stone.x + 150},10 ${o.stone.x + 170},70 Z`} fill={night ? '#5A5070' : '#A89070'} stroke="#2a1420" strokeWidth={5} />{o.stone.luban && <g opacity={fromCue(o, o.stone.luban, f, at, 16)}><Luban x={o.stone.x} y={36} s={0.6} f={f} /></g>}</g>}
        {(o.dogs ?? []).map((d: any, i: number) => <Dog key={'d' + i} x={d.x + (d.run ? (f / 40) * 300 * (d.dir ?? 1) : 0)} y={80} s={1.1} f={f} dir={d.dir ?? 1} bark={d.bark} dark={night ? 0.2 : 0} />)}
        {fire && <Campfire x={fire.x} y={64} s={fire.s ?? 1} f={f} big={big} />}
        <People who={o.who ?? []} f={f} tE={tE} />
        {(o.torches ?? []).map((tx: number, i: number) => <Torch key={'tc' + i} x={tx + Math.sin(f / 13 + i) * 40} y={70 - (i % 2) * 30} s={1.1} f={f} seed={i} />)}
        {o.eye && <g opacity={fromCue(o, o.eye.at ?? true, f, at, 6) * (o.eye.out ? 1 - fromCue(o, o.eye.out, f, at, 8) : 1)}><OneEye x={o.eye.x} y={o.eye.y ?? -260} s={o.eye.s ?? 0.5} f={f} /></g>}
        {o.puffs && Array.from({ length: o.puffs.n ?? 3 }, (_, i) => <Puff key={'p' + i} x={(o.puffs.x0 ?? 400) + i * (o.puffs.dx ?? -260)} y={o.puffs.y ?? 90} f={f} f0={fAt(o, o.puffs.at ?? 10, at) + i * (o.puffs.every ?? 18)} s={1.2} color={night ? '#8A80A0' : '#D9C0A0'} />)}
        {o.song && <Song x={o.song.x ?? 0} y={o.song.y ?? -600} f={f} s={o.song.s ?? 0.8} o={(o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1) * (o.song.out ? 1 - fromCue(o, o.song.out, f, at, 20) : 1)} color={o.song.c ?? '#C9B8FF'} />}
      </L>
      {night && nightWash()}
      {night && fire && <Glow x={fire.x} y={-100} r={900 + big * 600} color="#FF9A3A" o={0.18 + big * 0.12} />}
      {night && (o.torches ?? []).length > 0 && <Glow x={(o.torches[0] ?? 0)} y={-250} r={1200} color="#FF8A2A" o={0.16} />}
      {k === 'dawn' && <Wash color="#FF9A6A" o={0.14} mode="soft-light" />}
      {dusk && <Wash color="#B04A6A" o={0.12} mode="soft-light" />}
      {day && <Wash color="#FFE6A0" o={0.12} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. the road: caravan travel, coast, hills, dunes ----------
/** o: k (day|dawn|dusk|night), coast (sea at the horizon), hills (Dhofar green hills), trees (frankincense trees: [x]), camels n camx (walking, loaded), dir,
 *  who, crest {x, y, w} (a dune top), thick {x, w} (far thicket), dogs [{x, dir, bark, run}], torches [x], song {x, y, at}, wadi (a dry riverbed), well (x), cx, cy, cw, v */
export const Road = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'day';
  const night = k === 'night', day = k === 'day', dusk = k === 'dusk';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 1950;
  const skyK = night ? 'night' : day ? 'clear' : dusk ? 'dusk' : 'dawn';
  const camDir = o.dir ?? -1;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.7 : 0.4}>
      <Sky k={skyK as any} horizon={-200} stars={night} moon={night ? [o.mx ?? -900, -860] : null} sun={day ? [900, -780, 80] : null} />
      {o.coast && <L p={0.2}><Sea k={skyK as any} y={-200} rows={3} gap={60} amp={6} w={4000} bottom={-40} /></L>}
      {o.hills && <L p={0.3}><Rocks y={-150} h={380} color={night ? '#3A4456' : '#7A8A5A'} seed={9} /><Rocks y={-120} h={240} color={night ? '#2E3848' : '#9AA66A'} seed={13} /></L>}
      {!o.coast && !o.hills && <L p={0.25}><Dunes y={-170} h={90} seed={11} color={night ? '#3E3858' : day ? '#D9B47A' : SAND.dawnFar} /></L>}
      <L p={0.5}><Dunes y={-110} h={o.coast ? 60 : 130} seed={15} color={night ? '#4A4366' : day ? '#E2BC82' : SAND.dawn} />
        {o.thick && <Thicket x={o.thick.x ?? 0} y={-100} w={o.thick.w ?? 2600} s={0.5} f={f} dark={night ? 0.6 : dusk ? 0.35 : 0.05} shake={o.thick.shake ?? 0} seed={6} />}
      </L>
      <L>
        {o.crest ? <Dune x={o.crest.x ?? 0} y={o.crest.y ?? -60} w={o.crest.w ?? 1500} color={night ? SAND.nightNear : '#D9AE84'} /> : <Ground y={60} color={night ? SAND.night : day ? (o.hills ? '#C9B080' : '#E8C894') : '#D9AE84'} lip={night ? '#7E7698' : '#FFE6B0'} />}
        {o.wadi && <path d="M-2400,160 C-1200,120 -600,220 0,170 C600,120 1200,220 2400,170 L2400,260 C1200,300 600,220 0,270 C-600,320 -1200,220 -2400,260 Z" fill={night ? '#4A4462' : '#BFA27A'} opacity={0.7} />}
        {(o.trees ?? []).map((tx: number, i: number) => <LubanTree key={'lt' + i} x={tx} y={70 - (i % 2) * 20} s={o.ts ?? 0.9} f={f} seed={i} tear={o.tear ? fromCue(o, o.tear, f, at, 30) : 0} dark={night ? 0.5 : 0} />)}
        {o.well !== undefined && <g transform={`translate(${o.well},70)`}><ellipse cx={0} cy={0} rx={160} ry={46} fill="#6E6684" stroke="#2a1420" strokeWidth={5} /><ellipse cx={0} cy={-6} rx={110} ry={26} fill="#1E2A4A" /><path d="M-140,-10 L-140,-200 L140,-200 L140,-10" stroke="#6A4630" strokeWidth={16} fill="none" /></g>}
        {Array.from({ length: o.camels ?? 0 }, (_, i) => { const cx = (o.camx ?? 600) + i * 340 * -camDir + (o.camwalk === false ? 0 : (f / len) * 260 * camDir); return <g key={i}><Camel x={cx} y={70 - (i % 2) * 14} s={o.cs ?? 0.55} f={f} dir={camDir as 1 | -1} seed={i * 3} dark={night ? 0.45 : 0} walk={o.camwalk !== false} />{o.loads !== false && <CamelLoad x={cx} y={70 - (i % 2) * 14} s={o.cs ?? 0.55} dir={camDir as 1 | -1} dark={night ? 0.45 : 0} />}</g>; })}
        {(o.dogs ?? []).map((d: any, i: number) => <Dog key={'d' + i} x={d.x + (d.run ? (f / 40) * 260 * (d.dir ?? 1) : 0)} y={80} s={1.1} f={f} dir={d.dir ?? 1} bark={d.bark} dark={night ? 0.2 : 0} />)}
        <People who={o.who ?? []} f={f} tE={tE} s={o.ps ?? 1} />
        {(o.torches ?? []).map((tx: number, i: number) => <Torch key={'tc' + i} x={tx + (o.torchRun ? (f / 40) * 220 * o.torchRun : 0) + Math.sin(f / 13 + i) * 40} y={70 - (i % 2) * 30} s={1.1} f={f} seed={i} />)}
        {o.song && <Song x={o.song.x ?? 0} y={o.song.y ?? -500} f={f} s={o.song.s ?? 0.9} o={o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1} />}
      </L>
      {night && nightWash(0.3)}
      {night && (o.torches ?? []).length > 0 && <Glow x={o.torches[0]} y={-250} r={1100} color="#FF8A2A" o={0.16} />}
      {k === 'dawn' && <Wash color="#FF9A6A" o={0.16} mode="soft-light" />}
      {dusk && <Wash color="#B04A6A" o={0.14} mode="soft-light" />}
      {day && <Wash color="#FFE6A0" o={0.1} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. al-Shihr: the white town, the market, the shore ----------
/** o: kind 'shore' (town on the sea, dhows) | 'market' (stalls, crowd), who, dogs [{x, dir, bark}], torches [x] (unlit poles carried: shown as torches),
 *  coins (count of coins), cx, cy, cw, v */
export const Town = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const kind = o.kind ?? 'shore';
  const cw = o.cw ?? 2400;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.35}>
      <Sky k={o.k ?? 'morning'} horizon={-180} sun={[-1000, -800, 80]} />
      {kind === 'shore' && <g>
        <L p={0.3}><Sea k="morning" y={-180} rows={3} gap={50} amp={6} w={4200} bottom={-60} />
          {[-1300, 200, 1200].map((dx, i) => <Dhow key={i} x={dx + Math.sin(f / 60 + i) * 30} y={-140} s={0.35} f={f} seed={i} dir={i % 2 ? -1 : 1} />)}</L>
        <L p={0.6}><WhiteTown y={-40} f={f} x0={-2600} x1={2600} s={0.8} /></L>
        <L><Ground y={60} color="#E8D2A8" lip="#FFF0C8" /><People who={o.who ?? []} f={f} tE={tE} /></L>
      </g>}
      {kind === 'market' && <g>
        <L p={0.5}><WhiteTown y={-60} f={f} x0={-2800} x1={2800} s={1} seed={7} /></L>
        <L p={0.8}>{[-1400, -700, 0, 700, 1400].map((sx, i) => <Stall key={i} x={sx} y={10} s={0.9} f={f} c={['#B5473C', '#2E6B8A', '#D9A441', '#2E8A5A', '#8A2E5A'][i]} goods={(['sacks', 'cloth', 'jars', 'sacks', 'cloth'] as const)[i]} />)}
          {[-1800, -1100, 300, 1000, 1700].map((px, i) => <Puppet key={'c' + i} look={man(i + 2)} pose={{ ...EMO.warm, ...walk(f + i * 20, { dir: i % 2 ? 1 : -1, cps: 0.7 }).pose }} x={px + Math.sin(f / 50 + i) * 60} y={30} s={0.6} frame={f + i * 7} />)}</L>
        <L><Ground y={60} color="#D9C29A" lip="#FFF0C8" />
          {(o.dogs ?? []).map((d: any, i: number) => <Dog key={'d' + i} x={d.x} y={80} s={1.1} f={f} dir={d.dir ?? 1} bark={d.bark} />)}
          {o.dogs && o.leash && (o.dogs as any[]).map((d: any, i: number) => <path key={'l' + i} d={`M${d.x + 100 * (d.dir ?? 1)},-50 Q${d.x + 180 * (d.dir ?? 1)},-180 ${o.leash[i] ?? d.x + 260},-320`} stroke="#5A3E2A" strokeWidth={6} fill="none" />)}
          <People who={o.who ?? []} f={f} tE={tE} />
          {(o.poles ?? []).map((px: number, i: number) => <path key={'pl' + i} d={`M${px},40 L${px + 60},-520`} stroke="#5A3E2A" strokeWidth={14} strokeLinecap="round" />)}
          {o.coins && <g transform="translate(0,-40)">{Array.from({ length: Math.min(o.coins, 1 + Math.floor(clamp(f / 60) * o.coins)) }, (_, i) => <g key={i} transform={`translate(${-120 + (i % 3) * 120},${-i * 18})`}><ellipse rx={56} ry={16} fill="#D8D8E0" stroke="#2a1420" strokeWidth={4} /></g>)}</g>}
        </L>
      </g>}
      <Wash color="#FFE6A0" o={0.1} mode="soft-light" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. rooms: Salalah home, the doorway, old Salim's shop ----------
/** o.kind: 'home' (mud room at night, oil lamp) | 'door' (a mud house doorway by day, palms) | 'shop' (frankincense shop); who; box (open: cue|number); cx, cw, v */
export const Room = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const kind = o.kind ?? 'home';
  const cw = o.cw ?? 2300;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={kind === 'home' ? 0.6 : 0.4}>
      {kind === 'home' && <g><L p={0.85}><Wall color="#8A6A4A" stripe="#7A5A3E" floorY={60} wain="#6A4A30" /><rect x={-2400} y={60} width={4800} height={1400} fill="#5A3E2A" />{Array.from({ length: 5 }, (_, i) => <rect key={i} x={-2000 + i * 820} y={100} width={700} height={160} fill={['#8A2E2A', '#B5473C', '#2E5A4A', '#8A6A2A', '#6A4A8A'][i]} opacity={0.5} />)}<rect x={500} y={-900} width={360} height={300} fill="#1A1A40" stroke="#2a1420" strokeWidth={10} /><circle cx={700} cy={-800} r={24} fill="#F4F0E6" opacity={0.8} /></L>
        <L><OilLamp x={o.lamp ?? -900} y={70} s={1.4} /><Glow x={o.lamp ?? -900} y={-120} r={900} color="#FFB04A" o={0.35 + Math.sin(f / 7) * 0.04} /><People who={o.who ?? []} f={f} tE={tE} />
          {o.song && <Song x={o.song.x ?? -300} y={o.song.y ?? -700} f={f} s={0.7} o={o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1} />}</L>
        <Wash color="#2A1430" o={0.16} /></g>}
      {kind === 'door' && <g><Sky k="morning" horizon={-200} sun={[900, -800, 70]} /><L p={0.6}><Rocks y={-150} h={280} color="#8A9A6A" seed={4} /></L>
        <L><Ground y={60} color="#D9C29A" lip="#FFF0C8" /><rect x={-900} y={-760} width={1300} height={820} fill="#C9A47A" stroke="#2a1420" strokeWidth={6} /><rect x={-900} y={-790} width={1300} height={40} fill="#A88460" stroke="#2a1420" strokeWidth={4} /><rect x={-500} y={-460} width={300} height={520} fill="#5A3420" stroke="#2a1420" strokeWidth={6} /><rect x={-100} y={-560} width={160} height={120} fill="#3A2A22" stroke="#2a1420" strokeWidth={5} />
          <People who={o.who ?? []} f={f} tE={tE} /></L>
        <Wash color="#FFE6A0" o={0.1} mode="soft-light" /></g>}
      {kind === 'shop' && <g><L p={0.85}><ShopWall f={f} /></L>
        <L>{o.box !== undefined && <Box x={o.boxx ?? 300} y={60} s={1} f={f} open={typeof o.box === 'number' ? o.box : E.out(fromCue(o, o.box, f, at, 30))} />}<People who={o.who ?? []} f={f} tE={tE} /></L>
        <Glow x={-600} y={-500} r={1200} color="#FFD08A" o={0.18} /></g>}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. the legend as a storybook picture ----------
/** o.kind: half (the half-man standing, its parts tagged), hop (hopping across a dune), branch (in the thicket, verse rising), iram (pillars sinking), kohl (a sorcerer's
 *  kohl stick at a man's eye; he turns half dark), shiqq (a half shadow on a road, a traveller backs away), jahiz (al-Jahiz at his desk), insult (a rich man points at poor folk),
 *  hunt (dogs chase a hopping half shadow, verse trailing), monkeys (a troop of animal shapes in the thicket), teller (a traveller tells a crowd; shapes in the bubble),
 *  shepherd (a lame shepherd sings at a fire), young (Bu Khamis as a boy hearing the voice), sea (a small boat far on a grey sea), granny (a storyteller with children by a lamp) */
export const Legend = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'half';
  const app = clamp((f - tE) / 40);
  const outdoorNight = ['half', 'hop', 'branch', 'shiqq', 'hunt', 'monkeys', 'young', 'shepherd'].includes(k);
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.65}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#1A1220" />
      {outdoorNight && <g>
        <Sky k="night" horizon={-120} stars moon={[700, -760]} />
        <L p={0.5}><Dunes y={-80} h={100} seed={5} color="#3E3858" />{(k === 'branch' || k === 'monkeys' || k === 'hunt' || k === 'young') && <Thicket x={0} y={-60} w={3600} s={0.7} f={f} dark={0.55} seed={2} shake={k === 'branch' ? 0.3 : 0} />}</L>
        <L><Ground y={60} color={SAND.night} lip="#7E7698" />
          {k === 'half' && <g><Nasnas x={0} y={60} s={1.05} f={f} o={0.4 + 0.6 * clamp(f / 20)} /><Glow x={0} y={-400} r={600} color="#7A6AB0" o={0.18} /></g>}
          {k === 'hop' && <g><Nasnas x={-700 + E.inOut(clamp(f / 150)) * 1300} y={60} s={0.8} f={f} hop={1} /><Hops x0={-1000} y0={140} n={8} dx={250} t={clamp(f / 150)} s={1} color="#2E2840" /></g>}
          {k === 'branch' && <g><Nasnas x={300} y={60} s={0.9} f={f} o={0.85} /><Thicket x={300} y={90} w={1200} s={1} f={f} dark={0.6} shake={0.2} seed={9} /><Song x={300} y={-620} f={f} s={0.9} /></g>}
          {k === 'shiqq' && <g><path d="M-1600,140 L1600,140" stroke="#8A7A6A" strokeWidth={10} strokeDasharray="40 30" /><Nasnas x={500} y={60} s={0.95} f={f} o={0.8} dir={-1} eye={0.8} /><Puppet look={man(3)} pose={{ ...EMO.scared, ...G.protect, tremble: 0.6, lean: -10 }} x={-500 - app * 160} y={60} s={0.85} frame={f} /></g>}
          {k === 'hunt' && <g><Nasnas x={600 + (f / 150) * 500} y={60} s={0.7} f={f} hop={1} /><Song x={500 + (f / 150) * 500} y={-500} f={f} s={0.6} />{[-200, -500, -800].map((dx, i) => <Dog key={i} x={dx + (f / 150) * 520} y={80} s={1} f={f} dir={1} bark dark={0.2} />)}<Torch x={-1100 + (f / 150) * 400} y={60} f={f} /><Puppet look={NC.hunter} pose={{ ...EMO.determined, ...run(f, { dir: 1, cps: 1.2 }).pose }} x={-1100 + (f / 150) * 400} y={60} s={0.8} frame={f} /></g>}
          {k === 'monkeys' && <g>{Array.from({ length: 6 }, (_, i) => { const bx = -900 + i * 330, hy = -Math.abs(Math.sin(f / 9 + i)) * 40; return <g key={i} transform={`translate(${bx},${40 + hy})`}><ellipse cx={0} cy={-90} rx={70} ry={90} fill="#0E0A16" /><circle cx={50} cy={-190} r={46} fill="#0E0A16" /><path d={`M-60,-60 q-80,${-40 + Math.sin(f / 7 + i) * 30} -120,-120`} stroke="#0E0A16" strokeWidth={14} fill="none" /><circle cx={62} cy={-196} r={7} fill="#FFD27A" /></g>; })}</g>}
          {k === 'young' && <g><Puppet look={NC.youngkhamis} pose={{ ...EMO.scared, ...G.clasp, tremble: 0.4, eyeX: 6 }} x={-400} y={60} s={1} frame={f} /><Campfire x={-800} y={64} s={0.7} f={f} /><Song x={500} y={-560} f={f} s={0.8} /></g>}
          {k === 'shepherd' && <g><Campfire x={-200} y={64} s={0.8} f={f} /><Puppet look={NC.shepherd} pose={{ ...EMO.tender, lids: 0.45, open: 0.25 + Math.sin(f / 9) * 0.15, headTilt: 8 + Math.sin(f / 26) * 5, rhx: 120, rhy: -330, lhx: -60, lhy: -240 }} x={250} y={60} s={1} frame={f} /><path d={`M${370},${-300} L${420},60`} stroke="#6A4630" strokeWidth={18} strokeLinecap="round" /><path d="M200,-40 l-30,100" stroke="#6A4630" strokeWidth={8} /><Song x={300} y={-760} f={f} s={0.6} /><Glow x={-200} y={-100} r={700} color="#FF9A3A" o={0.25} /></g>}
        </L>
      </g>}
      {k === 'iram' && <g><Sky k="dusk" horizon={-120} /><L p={0.5}><Dunes y={-80} h={100} seed={6} color="#8A5A4A" /></L><L><Ground y={60} color="#B8865A" lip="#D9A87A" /><Pillars x={0} y={70} s={1} sink={clamp(f / 120)} /><Dunes y={40 - clamp(f / 120) * 120} h={80} seed={2} color="#C99A6A" /></L></g>}
      {k === 'kohl' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#2A1A30" /><L>
        <Puppet look={man(2)} pose={{ ...EMO.worried, eyeX: -4 }} x={-200} y={260} s={1.15} frame={f} />
        <rect x={-200} y={-700} width={420} height={980} fill="#0E0A16" opacity={0.8 * clamp((f - tE) / 30)} />
        <g transform={`translate(${420 - clamp(f / 40) * 220},-470) rotate(-20)`}><rect x={0} y={-12} width={300} height={24} rx={12} fill="#2A1A10" stroke="#C9A46A" strokeWidth={4} /><circle cx={0} cy={0} r={16} fill="#0E0A10" /></g>
        <Puppet look={NC.sorcerer} pose={{ ...EMO.proud, ...G.reach, rhx: -240, rhy: -440 }} x={650} y={260} s={1.15} frame={f} />
      </L></g>}
      {k === 'jahiz' && <g><L p={0.7}><Wall color="#6A5A44" stripe="#5A4A38" floorY={60} wain="#4A3A2A" /></L><L><rect x={-2400} y={60} width={4800} height={1200} fill="#4A3828" />
        {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-1400 + i * 120} y={-700 + (i % 2) * 20} width={100} height={360} fill={['#8A2E2A', '#2E5A4A', '#8A6A2A', '#3A4A8A', '#6A3A2A'][i]} stroke="#2a1420" strokeWidth={4} />)}
        <rect x={-1500} y={-330} width={800} height={30} fill="#6A4630" />
        <Puppet look={NC.jahiz} pose={{ ...EMO.neutral, smile: 0.1, browIn: 6, talk: 1, ...kfPose(f, [[0, G.chin], [50, G.point], [100, G.chin]]), headTilt: Math.sin(f / 30) * 6 }} x={200} y={60} s={1} frame={f} />
        <rect x={500} y={-240} width={500} height={40} fill="#7A4A2A" stroke="#2a1420" strokeWidth={5} /><path d="M560,-250 L900,-250 L880,-300 L580,-300 Z" fill="#E8D8B0" stroke="#2a1420" strokeWidth={4} />
        <OilLamp x={-300} y={70} s={1.2} /><Glow x={-300} y={-100} r={700} color="#FFB04A" o={0.3} /></L></g>}
      {k === 'insult' && <g><Sky k="morning" horizon={-160} /><L p={0.6}><WhiteTown y={-40} f={f} s={0.8} seed={9} /></L><L><Ground y={60} color="#D9C29A" lip="#FFF0C8" />
        <People who={[['rich', 'angry', 600], ['m4', 'scared', -200], ['m5', 'grief', -500], ['m1', 'scared', -800]]} f={f} tE={tE} />
        <g opacity={app}><text x={200} y={-760} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={90} fill="#D7263D" stroke="#2a1420" strokeWidth={8} paintOrder="stroke">"NASNAS!"</text></g></L></g>}
      {k === 'teller' && <g><Sky k="dusk" horizon={-120} /><L p={0.5}><Dunes y={-80} h={100} seed={6} color="#6A4A6A" /></L><L><Ground y={60} color="#8A6A5A" lip="#AA8A7A" /><Campfire x={0} y={64} s={0.8} f={f} />
        <People who={[['m2', 'tell', -500], ['m3', 'listen', 400], ['k2', 'scared', 650], ['m4', 'listen', 900]]} f={f} tE={tE} />
        <g transform={`translate(-400,${-860 + Math.sin(f / 20) * 10})`}><ellipse cx={0} cy={0} rx={300} ry={170} fill="#2A2030" stroke="#C9A46A" strokeWidth={6} /><g transform={`scale(${0.25 + app * 0.15})`}><Nasnas x={0} y={500} s={1} f={f} /></g></g></L></g>}
      {k === 'sea' && <g><Sky k="storm" horizon={-120} /><Clouds k="storm" y={-760} n={6} o={0.8} /><L p={0.6}><Sea k="storm" y={-120} rows={5} gap={80} amp={16} w={4200} /></L>
        <L><Dhow x={200 + Math.sin(f / 30) * 40} y={-60 + Math.sin(f / 14) * 16} s={0.4} f={f} seed={2} dir={-1} /></L><Wash color="#2A3A5A" o={0.25} /></g>}
      {k === 'granny' && <g><L p={0.6}><Wall color="#3A2A3A" stripe="#2E222E" floorY={60} wain="#2A1E2A" /></L>
        <L><rect x={-2000} y={60} width={4000} height={1200} fill="#4A3828" /><People who={[['m6', 'tell', -500], [2, 'scared', 0], [3, 'listen', 300], [4, 'scared', 560]]} f={f} tE={tE} />
          <OilLamp x={900} y={160} s={1.4} /><Glow x={900} y={0} r={760} color="#FFB04A" o={0.4} /></L></g>}
      <L p={1}><rect x={-1300} y={-1060} width={2600} height={1360} fill="none" stroke="#C9A46A" strokeWidth={26} /><rect x={-1260} y={-1020} width={2520} height={1280} fill="none" stroke="#6A4A2A" strokeWidth={8} /></L>
      {outdoorNight && <Wash color="#141038" o={0.18} />}
      <Wash color="#3A1A2A" o={0.12} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. close-ups ----------
/** o.kind: book (an old book of wonders opens on the half-man), tracks (one-footed prints close, a measuring stick), eye (one eye between leaves), luban (the white piece on
 *  a stone), resin (a hand scrapes resin off a frankincense tree), face (Salim's face close; bubble: his mother), whisper (Salim whispering, letters), sacks (folded empty sacks), song (the verse letters) */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'book';
  const after = (d = 20) => clamp((f - tE) / d);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={k === 'book' ? '#3A2A22' : k === 'resin' || k === 'sacks' ? '#B89A6A' : k === 'tracks' ? (o.day ? '#D9B88A' : '#6E6684') : '#120E1A'} /></L>
      <L>
        {k === 'book' && <g transform="translate(0,-260)"><path d="M-760,-300 Q-380,-360 0,-300 Q380,-360 760,-300 L760,320 Q380,260 0,320 Q-380,260 -760,320 Z" fill="#E8D8B0" stroke="#2a1420" strokeWidth={8} /><path d="M0,-300 L0,320" stroke="#B89A6A" strokeWidth={8} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M80,${-220 + i * 58} L680,${-220 + i * 58}`} stroke="#6A4A2A" strokeWidth={8} strokeDasharray={`${40 + (i % 3) * 20} 18`} opacity={0.7} />)}
          <g opacity={o.close ? 1 : clamp((f - 8) / 20)}><rect x={-680} y={-240} width={600} height={500} fill="#D9C8A0" stroke="#8A2A1A" strokeWidth={6} /><g transform="translate(-380,230) scale(0.55)"><Nasnas x={0} y={0} s={1} f={f} /></g></g>
          {o.close && <rect x={-760} y={-360} width={760 * clamp((f - at(tw(o.n, o.close, 0.5))) / 20)} height={700} fill="#6A3A22" stroke="#2a1420" strokeWidth={8} />}</g>}
        {k === 'tracks' && <g><Hops x0={-1200} y0={-260} n={7} dx={380} dy={-10} t={after(70)} s={1.7} color={o.day ? '#7A5A3A' : '#2A2438'} />{o.stick && <g opacity={clamp((f - tE - 30) / 16)}><rect x={-820} y={-180} width={380} height={30} fill="#C9A46A" stroke="#2a1420" strokeWidth={5} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-800 + i * 56},-180 l0,16`} stroke="#2a1420" strokeWidth={4} />)}</g>}</g>}
        {k === 'eye' && <g><Thicket x={0} y={300} w={3400} s={1.4} f={f} dark={0.7} shake={0.15} seed={5} /><g opacity={clamp((f - tE) / 6) * (o.out ? 1 - clamp((f - at(tw(o.n, o.out, 0.7))) / 8) : 1)}><OneEye x={o.ex ?? 120} y={-320} s={1.2} f={f} /></g><Thicket x={-200} y={500} w={3000} s={1.6} f={f} dark={0.75} seed={11} /></g>}
        {k === 'luban' && <g><path d="M-700,200 C-680,-80 680,-100 720,200 Z" fill={o.night ? '#5A5070' : '#A89070'} stroke="#2a1420" strokeWidth={8} /><g opacity={clamp(f / 14)}><Luban x={0} y={-60} s={2.6} f={f} /></g>{o.prints && <Hops x0={-1300} y0={260} n={6} dx={500} t={1} s={1.5} color="#7A5A3A" />}</g>}
        {k === 'resin' && <g><LubanTree x={-200} y={500} s={2.6} f={f} tear={after(60)} /><g transform={`translate(${200 + Math.sin(f / 6) * 30},-260)`}><ellipse cx={0} cy={0} rx={90} ry={60} fill="#B07550" stroke="#2a1420" strokeWidth={6} /><path d="M-60,0 L-200,-20" stroke="#8A8A90" strokeWidth={14} strokeLinecap="round" /></g><path d="M300,300 C300,200 600,200 600,300 Z" fill="#B88A4A" stroke="#2a1420" strokeWidth={6} /></g>}
        {k === 'face' && <g><Puppet look={NC.salim} pose={{ ...EMO.scared, wide: 1.3, lids: 0, eyeX: Math.sin(f / 40) * 6, tremble: 0.3, open: o.open ?? 0.1 }} x={-250} y={700} s={2.2} frame={f} />
          {o.bubble && <g opacity={after(24)} transform={`translate(500,${-560 + Math.sin(f / 20) * 10})`}><ellipse cx={0} cy={-60} rx={330} ry={260} fill="#2A2030" stroke="#C9B8FF" strokeWidth={6} /><g transform="translate(0,170) scale(0.6)"><Puppet look={NC.mother} pose={{ ...EMO.tender, lids: 0.45, open: 0.25 + Math.sin(f / 9) * 0.15, headTilt: 10, ...G.clasp }} x={0} y={0} s={1} frame={f} /></g></g>}
          {o.whisper && <Song x={300} y={-300} f={f} s={0.7} o={after(16)} />}<Glow x={-900} y={0} r={900} color="#FF9A3A" o={0.25} /></g>}
        {k === 'sacks' && <g>{[-500, -150, 200, 550].map((sx, i) => <Sack key={i} x={sx} y={100} s={1.2} empty={1} />)}</g>}
        {k === 'song' && <g><Song x={0} y={-150} f={f} s={1.5} /></g>}
      </L>
      <Motes o={0.3} n={12} color={k === 'eye' || k === 'song' ? '#C9B8FF' : '#FFB07A'} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. map of south Arabia ----------
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? -100, y: o.mcy ?? 0, w: o.mw ?? 3000, h: (o.mw ?? 3000) * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><SArabia f={f} pins={pins} route={o.route ? fromCue(o, o.route, f, at, 70) : 0} back={o.back ? fromCue(o, o.back, f, at, 50) : 0} hop={o.hop ? 1 : 0} dhofar={o.dhofar ? fromCue(o, o.dhofar, f, at, 20) : 0} hadra={o.hadra ? fromCue(o, o.hadra, f, at, 20) : 0} />
        {o.caravan && <g transform={`translate(${520 - fromCue(o, o.route, f, at, 70) * 1080},${120 + fromCue(o, o.route, f, at, 70) * 210}) scale(0.35)`}><Camel x={0} y={0} s={1} f={f} dir={-1} walk /><CamelLoad x={0} y={0} s={1} dir={-1} /></g>}</L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. dark card: a question, or the verse in Arabic ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#140E1C'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#22182C" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#9A8AFF'} o={0.16 + Math.sin(f / 20) * 0.04} /></L>
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#C9B8FF" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      {o.ar && <L><text x={0} y={-430} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={o.fs ?? 104} fill="#FFF6DA" stroke="#2a1410" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 14)}>{o.ar}</text>
        {o.ar2 && <text x={0} y={-270} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={o.fs ?? 104} fill="#C9B8FF" stroke="#2a1410" strokeWidth={10} paintOrder="stroke" opacity={o.ar2at ? fromCue(o, o.ar2at, f, at, 14) : clamp((f - 14) / 14)}>{o.ar2}</text>}
        {o.blank && <text x={0} y={-270} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={110} fill="#5A4A7A" opacity={0.5 + Math.sin(f / 8) * 0.3}>. . . . . . ?</text>}</L>}
      {o.song && <L><Song x={0} y={-150} f={f} s={1.1} /></L>}
      <Motes o={0.45} n={16} color="#C9B8FF" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.65}>
      <Sky k="night" horizon={-100} stars moon={[700, -820]} /><circle cx={670} cy={-820} r={70} fill="#141038" opacity={0.85} />
      <L p={0.4}><Dunes y={-90} h={120} seed={4} color="#3E3858" /></L>
      <L p={0.7}><Thicket x={0} y={40} w={3400} s={0.7} f={f} dark={0.6} shake={0.15} seed={7} /><Nasnas x={-500} y={60} s={0.5} f={f} o={0.85} eye={1} /></L>
      <Wash color="#140A1A" o={0.3} />
      <L><text x={0} y={-600} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={220} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>النسناس</text>
        <text x={0} y={-460} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={76} fill="#C9B8FF" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>THE NASNAS</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. 1990: the coast road, the car, the thicket at dusk ----------
/** o.kind: road (a car on the coast road), edge (the grandson at the thicket edge at dusk, the verse), bonnet (the car bonnet with the white frankincense and one footprint) */
export const Modern = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const kind = o.kind ?? 'road';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 0)} vignette={0.45}>
      {kind === 'road' && <g><Sky k="clear" horizon={-200} sun={[900, -800, 70]} /><L p={0.25}><Sea k="clear" y={-200} rows={3} gap={60} amp={6} w={4200} bottom={-60} /></L><L p={0.5}><Rocks y={-120} h={200} color="#C9A07A" seed={3} /></L>
        <L><Ground y={60} color="#D9B88A" lip="#FFE6B0" /><rect x={-2600} y={90} width={5200} height={120} fill="#4A4450" /><path d="M-2600,150 L2600,150" stroke="#F4F0E6" strokeWidth={10} strokeDasharray="80 60" strokeDashoffset={-f * 12} />
          <SUV x={-200 + Math.sin(f / 40) * 20} y={150} s={0.9} dir={-1} /></L><Wash color="#FFE6A0" o={0.1} mode="soft-light" /></g>}
      {kind === 'edge' && <g><Sky k="dusk" horizon={-160} /><L p={0.5}><Dunes y={-60} h={100} seed={8} color="#7A5A6A" /></L>
        <L><Ground y={60} color="#A88070" lip="#C9A08A" /><Thicket x={300} y={70} w={2600} s={1} f={f} dark={0.35} shake={o.shake ? fromCue(o, o.shake, f, at, 10) * 0.5 : 0.05} seed={12} /><People who={o.who ?? []} f={f} tE={tE} />
          {o.song && <Song x={o.song.x ?? -300} y={-700} f={f} s={0.7} o={o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1} />}
          {o.nas && <Nasnas x={o.nas.x ?? 700} y={40} s={0.6} f={f} o={fromCue(o, o.nas.at ?? true, f, at, 20) * (o.nas.go ? 1 - fromCue(o, o.nas.go, f, at, 30) : 1)} dir={-1} />}</L>
        <Wash color="#B04A6A" o={0.14} mode="soft-light" /></g>}
      {kind === 'bonnet' && <g><Sky k="dusk" horizon={-500} /><L><rect x={-2600} y={-500} width={5200} height={2000} fill="#C9A07A" />
        <path d="M-1500,-200 C-1000,-420 1000,-420 1500,-200 L1700,400 L-1700,400 Z" fill="#E9E2D2" stroke="#2a1420" strokeWidth={10} /><path d="M-1300,-180 C-900,-360 900,-360 1300,-180" stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={0.6} />
        <g opacity={clamp((f - tE) / 16)}><Luban x={0} y={-180} s={1.8} f={f} /></g>
        {o.print && <g opacity={clamp((f - at(tw(o.n, o.print, 0.7))) / 16)}><Hops x0={900} y0={520} n={1} t={1} s={2.2} color="#7A5A3A" /></g>}</L></g>}
      {words(o, at)}
    </Scene>
  );
};
