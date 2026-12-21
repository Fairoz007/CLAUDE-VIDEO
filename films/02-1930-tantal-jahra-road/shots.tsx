// The Tantal: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; palms sway, the bell swings, the Tantal breathes and grows, lamps flicker. Events land on a cue word.
import React from 'react';
import { E, clamp, kfPose, lerp } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Motes, Sky, Sea, Palm } from '../engine/nature';
import { Ground, OilLamp } from '../engine/sets';
import { Puppet, Look } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Dhow } from './gulfkit';
import { Barjeel, GulfMap, Skyline } from './darakit';
import { Dunes, KLamp } from './dukit';
import { Ripple } from './ghkit';
import { Canoe, Car, Chest, Costume, Donkey, HLamp, KWall, LongShadow, MudHouse, Needle, Reeds, SaltFlat, TC, Tantal, ThreePalms, Track, Well, Wolf, kid, man } from './tankit';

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
    // 4: tilt up (from the feet to the head)
    [{ ...c, y: c.y + c.h * 0.22, w: c.w * 0.9, h: c.h * 0.9 }, { ...c, y: c.y - c.h * 0.22, w: c.w * 0.95, h: c.h * 0.95 }],
  ][v % 5];
  return camAt(f, [[0, k[0]], [len + 4, k[1], E.soft]]);
};
// time 0..1 of an option given as true (from the start), a cue word (from that word) or a number
const fromCue = (o: O, v: any, f: number, at: (s: number) => number, d = 20, fr = 0.45): number => {
  if (v === undefined || v === false) return 0;
  if (typeof v === 'number') return v;
  if (v === true) return 1;
  return clamp((f - at(tw(o.n, String(v), fr))) / d);
};
/** a value that changes on a cue: number | [from, to, cue, frames] */
const val = (o: O, v: any, f: number, at: (s: number) => number, def = 0): number => {
  if (v === undefined) return def;
  if (typeof v === 'number') return v;
  if (Array.isArray(v)) return lerp(v[0], v[1], E.inOut(fromCue(o, v[2], f, at, v[3] ?? 40)));
  return def;
};

// ---------- people and their acting ----------
type Who = [string | number, string, number, number?, number?]; // [cast key | 'm1' man | 'k1' child, act, x, y, scale]
const lookOf = (c: string | number): Look => (typeof c === 'number' ? kid(c) : /^m\d+$/.test(c) ? man(+c.slice(1)) : /^k\d+$/.test(c) ? kid(+c.slice(1)) : TC[c] ?? man(1));
const act = (f: number, a: string, i: number, tE: number) => {
  const sway = { headTilt: Math.sin(f / 22 + i) * 4 };
  switch (a) {
    case 'talk': return { ...EMO.warm, ...sway, talk: 1, ...(i % 2 ? G.chest : G.point) };
    case 'tell': return { ...EMO.determined, ...sway, talk: 1, ...kfPose(f, [[0, G.raise], [30, G.point], [60, G.chest], [90, G.raise]]) };
    case 'warn': return { ...EMO.worried, ...sway, talk: 1, ...G.pointUp, browIn: 6 };
    case 'listen': return { ...EMO.worried, headTilt: 8 + Math.sin(f / 30) * 3, eyeX: 4, ...G.chin };
    case 'scared': return { ...EMO.scared, ...sway, tremble: 1, ...G.protect };
    case 'shiver': return { ...EMO.scared, tremble: 1, ...G.clasp, headTilt: Math.sin(f / 5) * 3 };
    case 'shock': return { ...kfPose(f, [[0, EMO.worried], [Math.max(1, tE), EMO.shocked]]), ...sway, ...G.face };
    case 'laugh': return { ...EMO.happy, open: 0.7 + Math.sin(f / 4) * 0.2, ...G.belly, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'mock': return { ...EMO.happy, open: 0.5 + Math.sin(f / 5) * 0.2, ...G.reach, rhx: 170, rhy: -380 + Math.sin(f / 5) * 40, headTilt: Math.sin(f / 6) * 8 };
    case 'proud': return { ...EMO.proud, ...sway, talk: 1, ...G.hips, headTilt: -6 + Math.sin(f / 20) * 3 };
    case 'point': return { ...EMO.shocked, ...G.reach, rhx: 230, rhy: -430, eyeX: 6, headTilt: -4 };
    case 'pointup': return { ...EMO.worried, talk: 1, ...G.reach, rhx: 200, rhy: -520, eyeX: 6, eyeY: -6, headTilt: -10 };
    case 'wave': return { ...EMO.happy, talk: 1, lhx: -60, lhy: -210, rhx: 150 + Math.sin(f / 5) * 40, rhy: -470 };
    case 'stare': return { ...EMO.neutral, wide: 1.2, smile: 0, eyeX: 3, headTilt: Math.sin(f / 50) * 2, ...G.behind };
    case 'down': return { ...EMO.worried, eyeY: 9, headTilt: 16 + Math.sin(f / 30) * 3, ...G.behind };
    case 'look': return { ...EMO.worried, turn: 0.5, eyeX: 6, headTilt: Math.sin(f / 30) * 4, ...G.behind };
    case 'lookup': return { ...EMO.scared, wide: 1.25, eyeY: -10, headTilt: -16 + Math.sin(f / 9) * 2, tremble: 0.4, ...G.protect };
    case 'needle': return { ...EMO.determined, browIn: 8, smile: 0, eyeY: 10, headTilt: 18, tremble: 0.3, lhx: -60, lhy: -210, rhx: 60, rhy: -600 + Math.sin(f / 7) * 8 };
    case 'search': return { ...EMO.scared, tremble: 0.5, lean: 16, lhx: -40 + Math.sin(f / 4) * 40, lhy: -300, rhx: 60 - Math.sin(f / 4) * 40, rhy: -330, headTilt: 12 + Math.sin(f / 5) * 6 };
    case 'knot': return { ...EMO.worried, tremble: 0.6, lhx: -40, lhy: -420, rhx: 60, rhy: -430 + Math.sin(f / 3) * 6, eyeY: -4, headTilt: 8 };
    case 'sew': return { ...EMO.warm, lean: 10, lhx: -20, lhy: -200, rhx: 90 + Math.sin(f / 6) * 40, rhy: -230 - Math.abs(Math.sin(f / 6)) * 50, eyeY: 8, headTilt: 12 };
    case 'tie': return { ...EMO.tender, lhx: 120, lhy: -420, rhx: 170, rhy: -430 + Math.sin(f / 6) * 8, eyeX: 6, headTilt: -6 };
    case 'kiss': return { ...EMO.warm, lean: 20, lhx: 110, lhy: -300, rhx: 150, rhy: -320, headTilt: 18 };
    case 'pray': return { ...EMO.tender, talk: 1, lhx: -60, lhy: -330, rhx: 60, rhy: -330, eyeY: -4, headTilt: -6 };
    case 'wash': return { ...EMO.happy, lean: 24, lhx: 40, lhy: -390 + Math.sin(f / 6) * 20, rhx: 90, rhy: -390 - Math.sin(f / 6) * 20, headTilt: 20 };
    case 'sneak': return { ...EMO.happy, lean: 18, eyeX: 7, smile: 0.6, lhx: -40, lhy: -220, rhx: 210, rhy: -200 + Math.sin(f / 10) * 10, headTilt: 10 };
    case 'load': return { ...EMO.determined, lean: 12, lhx: 120, lhy: -380 + Math.sin(f / 8) * 20, rhx: 200, rhy: -390 - Math.sin(f / 8) * 20, headTilt: 6 };
    case 'pull': return { ...EMO.worried, lean: -10, lhx: 180, lhy: -300, rhx: 230, rhy: -310 + Math.sin(f / 5) * 8, eyeY: 6, headTilt: 10 };
    case 'push': return { ...EMO.scared, lean: 22, lhx: 170, lhy: -300 + Math.sin(f / 4) * 10, rhx: 220, rhy: -310, eyeY: 9, headTilt: 16, tremble: 0.4 };
    case 'sing': return { ...EMO.happy, talk: 1, open: 0.4 + Math.sin(f / 5) * 0.3, ...G.chest, headTilt: Math.sin(f / 12) * 8 };
    case 'greet': return { ...EMO.warm, talk: 1, lhx: -60, lhy: -210, rhx: 150, rhy: -380 };
    case 'guard': return { ...EMO.neutral, wide: 1.1, smile: 0, talk: 1, lhx: -60, lhy: -230, rhx: 110, rhy: -260, headTilt: Math.sin(f / 30) * 4 };
    case 'pale': return { ...EMO.shocked, wide: 1.3, smile: 0, tremble: 0.5, lhx: -60, lhy: -210, rhx: 60, rhy: -600, eyeY: 4 };
    case 'tired': return { ...EMO.grieving, lids: 0.45, smile: 0, eyeY: 6, headTilt: 10 + Math.sin(f / 40) * 3, ...G.clasp };
    case 'give': return { ...EMO.worried, lean: 8, lhx: -40, lhy: -210, rhx: 200, rhy: -300, eyeY: 4, headTilt: 8 };
    case 'confess': return { ...EMO.grieving, talk: 1, ...G.chest, eyeY: 8, headTilt: 12 };
    case 'no': return { ...EMO.scared, talk: 1, headTilt: Math.sin(f / 4) * 14, ...G.clasp };
    case 'crouch': return { ...EMO.happy, lean: 30, hipY: 90, eyeX: 7, lhx: 60, lhy: -150, rhx: 140, rhy: -170, headTilt: 10 };
    case 'drive': return { ...EMO.neutral, smile: 0, eyeX: 4, lhx: 120, lhy: -300, rhx: 180, rhy: -300 + Math.sin(f / 30) * 4, headTilt: Math.sin(f / 50) * 2 };
    case 'visor': return { ...EMO.determined, smile: 0, eyeY: 4, lhx: 120, lhy: -300, rhx: 80, rhy: -560 };
    case 'sit': return { ...EMO.neutral, wide: 1.1, smile: 0, eyeX: 2, headTilt: Math.sin(f / 50) * 2, ...G.clasp };
    case 'cheer': return { ...EMO.happy, ...G.cheer, open: 0.5, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'nod': return { ...EMO.warm, headTilt: Math.sin(f / 8) * 8, ...G.chin };
    case 'smile': return { ...EMO.warm, smile: 0.6, headTilt: 6 + Math.sin(f / 30) * 3, ...G.clasp };
    case 'idle': return { ...EMO.neutral, ...sway, ...G.behind };
    case 'shrug': return { ...EMO.warm, shrug: 1, talk: 1, ...G.chest };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
/** people; acts 'walk' 'walkl' (walk right / left), 'lead' (walk leading a donkey, eyes down), 'run' 'runl' */
const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
  <g>{who.map(([c, a, x, y, sc], i) => {
    const look = lookOf(c), ks = (look.child ? 0.72 : 1) * s * (sc ?? 1), yy = y ?? 60;
    if (a === 'run' || a === 'runl') {
      const dir = a === 'runl' ? -1 : 1; const r = run(f + i * 7, { dir, cps: 1.4 });
      return <Puppet key={i} look={look} pose={{ ...EMO.scared, ...r.pose }} x={x + clamp(r.dx / 1500, -0.35, 0.35) * 1500} y={yy} s={ks} frame={f + i * 5} />;
    }
    const isWalk = ['walk', 'walkl', 'lead', 'leadl', 'leadn', 'walkd'].includes(a);
    const wk = isWalk ? walk(f + i * 9, { dir: a === 'walkl' || a === 'leadl' ? -1 : 1, cps: a.startsWith('lead') || a === 'walkd' ? 0.7 : 1.0 }) : null;
    const base = a === 'lead' || a === 'leadl' || a === 'walkd' ? act(f, 'down', i, tE) : a === 'leadn' ? act(f, 'needle', i, tE) : act(f, wk ? 'look' : a, i, tE);
    const lead = a === 'lead' || a === 'leadl' ? { rhx: 170, rhy: -300 } : {};
    const px = x + (wk ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 : Math.sin(f / 40 + i) * 10);
    const pose = wk ? { ...base, ...wk.pose, ...lead, ...(a === 'leadn' ? { rhx: 60, rhy: -600 } : {}), ...(a === 'lead' || a === 'leadl' || a === 'walkd' || a === 'leadn' ? { eyeY: 9, headTilt: 16 } : {}) } : base;
    const needleUp = a === 'needle' || a === 'leadn' || a === 'pale';
    return <g key={i}><Puppet look={look} pose={pose} x={px} y={yy} s={ks} frame={f + i * 5} />
      {needleUp && <Needle x={px + 60 * ks} y={yy - 640 * ks} s={0.5 * ks} rot={-80} glint={1} f={f} />}
      {a === 'sew' && <Needle x={px + (90 + Math.sin(f / 6) * 40) * ks} y={yy - (240 + Math.abs(Math.sin(f / 6)) * 50) * ks} s={0.35 * ks} rot={-30} glint={0.3} f={f} />}
    </g>;
  })}</g>
);
const tantalOf = (o: O, t: any, f: number, at: (s: number) => number) => t ? <Tantal x={t.x ?? 500} y={t.y ?? 60} f={f} s={t.s ?? 1} h={val(o, t.h, f, at, 1)} bend={val(o, t.bend, f, at, 0)} walk={t.walk} eyes={val(o, t.eyes, f, at, 1)} o={val(o, t.o, f, at, 1)} dir={t.dir ?? -1} arms={val(o, t.arms, f, at, 0)} /> : null;
const donkeyOf = (o: O, d: any, f: number, at: (s: number) => number) => {
  if (!d) return null;
  const wk = d.walk ? walk(f, { cps: 0.7 }) : null;
  const dx = wk && d.move !== false ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 * (d.dir ?? 1) : 0;
  return <Donkey x={(d.x ?? 200) + dx} y={d.y ?? 60} f={f} s={d.s ?? 1} dir={d.dir ?? 1} walk={d.walk} stop={val(o, d.stop, f, at, 0)} ears={val(o, d.ears, f, at, 0)} load={d.load !== false} drink={d.drink ?? 0} needle={d.needle} />;
};
const rippleOf = (o: O, r: any, f: number, at: (s: number) => number) => r ? <Ripple x={r.x ?? -600} y={r.y ?? -300} f={f} s={r.s ?? 1} text={r.text} o={r.at ? clamp(fromCue(o, r.at, f, at, 14)) : 1} /> : null;

// ---------- 1. the road (salt flat, night / dawn / dusk) ----------
/** o: k (night|dawn|dusk), who, donkey {x, walk, stop, ears, dir, needle}, palms (x of the three palms), ps (palm size), tantal {x, h, bend, walk, eyes, o, arms, dir},
 *  shade {x, len (number|[a,b,cue]), dir} (its long shadow on the ground), dark (0..1 extra darkness under its shadow), jahra (lights behind: number|cue to fade),
 *  wolf {x, howl (cue)}, gust (cue: palms bend), ripple {..}, costume (x), cx, cy, cw, v */
export const Road = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const night = k === 'night', dawn = k === 'dawn';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2200;
  const gust = o.gust ? E.soft(fromCue(o, o.gust, f, at, 20)) * (1 - clamp((f - at(tw(o.n, o.gust, 0.45)) - 60) / 40)) : 0;
  const jl = o.jahra === undefined ? 0 : typeof o.jahra === 'number' ? o.jahra : 1 - fromCue(o, o.jahra, f, at, 60);
  const dark = val(o, o.dark, f, at, 0);
  const shadeLen = o.shade ? val(o, o.shade.len, f, at, 600) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.72 : 0.4}>
      <Sky k={night ? 'night' : dawn ? 'dawn' : 'dusk'} horizon={-120} stars={night} moon={night && o.moon !== false ? [o.mx ?? -700, -820] : null} />
      {night && <Glow x={o.mx ?? -700} y={-760} r={600} color="#BFD0FF" o={0.1} />}
      <L p={0.4}><Dunes y={-110} h={110} seed={o.seed ?? 4} color={night ? '#3E3858' : dawn ? '#B88A7A' : '#9A6A6A'} /></L>
      {jl > 0 && <L p={0.5}>{[-1900, -1750, -1600, -1450].map((x, i) => <Glow key={i} x={x + (o.jx ?? 0)} y={-120} r={40} color="#FFC86A" o={0.8 * jl} />)}{[-1900, -1650].map((x, i) => <Palm key={i} x={x + (o.jx ?? 0)} y={-100} s={0.45} dark="#1E1A2E" seed={i} />)}</L>}
      {o.wolf && <L p={0.5}><Wolf x={o.wolf.x ?? 1200} y={-90} s={1.3} howl={o.wolf.howl ? fromCue(o, o.wolf.howl, f, at, 14) * (0.8 + Math.sin(f / 9) * 0.2) : 0} /></L>}
      <L>
        <SaltFlat y={60} k={night ? 'night' : dawn ? 'dawn' : 'dusk'} f={f} />
        <Track y={0} k={k} />
        {o.palms !== undefined && <ThreePalms x={o.palms} y={60} s={o.ps ?? 1.6} wind={0.2 + gust * 1.4} dark={night ? '#1A1628' : undefined} />}
        {o.shade && <LongShadow x={o.shade.x ?? 500} y={60} len={shadeLen} dir={o.shade.dir ?? -1} o={0.55} f={f} />}
        {o.costume !== undefined && <Costume x={o.costume} y={120} s={0.8} />}
        {tantalOf(o, o.tantal, f, at)}
        {donkeyOf(o, o.donkey, f, at)}
        <People who={o.who ?? []} f={f} tE={tE} />
        {rippleOf(o, o.ripple, f, at)}
      </L>
      {dark > 0 && <Wash color="#0A0612" o={0.35 * dark} />}
      {night && <Wash color="#141038" o={0.3} />}
      {dawn && <Wash color="#FF9A7A" o={0.12} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. the oasis (Jahra) ----------
/** o: k (day|gold|dusk|night), who, donkey {...}, well (x), stone (x: the headcloth lying on the well stone), houses (true), lit (door lights), fronds (x: Badr carries fronds),
 *  cx, cy, cw, v */
export const Oasis = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'day';
  const night = k === 'night', dusk = k === 'dusk';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2300;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.7 : 0.35}>
      <Sky k={night ? 'night' : dusk ? 'dusk' : k === 'gold' ? 'gold' : 'clear'} horizon={-200} stars={night} moon={night ? [800, -860] : null} sun={night || dusk ? null : [-1000, -800, 80]} />
      <L p={0.45}>{Array.from({ length: 12 }, (_, i) => <Palm key={i} x={-2600 + i * 470} y={-120} s={0.8 + (i % 3) * 0.12} seed={i + 2} wind={0.18} dark={night ? '#1E2A2A' : undefined} />)}</L>
      <L p={0.7}>{(o.houses ?? true) && [-1600, -700, 900, 1800].map((x, i) => <MudHouse key={i} x={x} y={-20} s={0.9} seed={i + 3} lit={night || dusk ? (o.lit ?? 0.8) : 0} color={night ? '#6A5A6E' : '#C9A27A'} />)}</L>
      <L>
        <Ground y={60} color={night ? '#4A4058' : '#C9A46A'} lip={night ? '#6A6080' : '#E9C88A'} />
        {Array.from({ length: 4 }, (_, i) => <Palm key={i} x={[-1900, -1200, 1300, 2000][i]} y={60} s={1.5} seed={i + 9} wind={0.2} dark={night ? '#1A2424' : undefined} />)}
        {o.well !== undefined && <Well x={o.well} y={60} s={1} f={f} />}
        {o.stone !== undefined && <g><path d={`M${o.stone - 80},-80 q40,-30 90,-8 q30,20 70,0 l-10,30 q-80,20 -150,0 Z`} fill="#F4F0E6" stroke="#2a1420" strokeWidth={4} /><Needle x={o.stone + 20} y={-84} s={0.25} rot={-6} glint={0.8} f={f} /></g>}
        {donkeyOf(o, o.donkey, f, at)}
        <People who={o.who ?? []} f={f} tE={tE} />
        {o.fronds !== undefined && <g transform={`translate(${o.fronds},-160) rotate(-30)`}><path d="M0,0 L0,-300" stroke="#6A5A2A" strokeWidth={8} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0,${-30 - i * 28} l-50,-30 M0,${-30 - i * 28} l50,-30`} stroke="#4A7A3A" strokeWidth={8} />)}</g>}
      </L>
      {night && <Wash color="#141038" o={0.32} />}
      {dusk && <Wash color="#FF8A4A" o={0.14} mode="soft-light" />}
      {k === 'gold' && <Wash color="#FFB06A" o={0.14} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. the grandmother's room / doorway ----------
/** o.kind: home (mat, lamp, sacks), door (night doorway with the lamp, the road beyond); who, cx, cw, v */
export const Room = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.kind ?? 'home';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2000;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -360, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.62}>
      {k === 'door' ? <>
        <Sky k="night" horizon={-120} stars moon={[700, -860]} />
        <L p={0.5}>{[-900, -300, 400, 1000].map((x, i) => <Palm key={i} x={x} y={-80} s={1} seed={i + 3} wind={0.25} dark="#1A2424" />)}</L>
        <L p={0.9}><rect x={-3000} y={-1800} width={2400} height={1860} fill="#7A6A6E" /><rect x={600} y={-1800} width={2400} height={1860} fill="#7A6A6E" /><rect x={-3000} y={-1800} width={6000} height={700} fill="#6A5A60" />
          <rect x={-600} y={-1100} width={60} height={1160} fill="#5A3A26" /><rect x={540} y={-1100} width={60} height={1160} fill="#5A3A26" /></L>
      </> : <L p={0.7}>
        <rect x={-3000} y={-2000} width={6000} height={2060} fill="#8A6A52" />
        {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-2400 + i * 230} y={-1200 + (i % 3) * 40} width={30} height={60} rx={10} fill="#6A4A32" />)}
        <rect x={-3000} y={-1260} width={6000} height={40} fill="#4A3424" />
        {[-1500, 1500].map((x, i) => <path key={i} d={`M${x - 90},-300 L${x - 90},-560 Q${x},-660 ${x + 90},-560 L${x + 90},-300 Z`} fill="#5A4232" stroke="#2a1420" strokeWidth={4} />)}
        {[1100, 1350].map((x, i) => <path key={i} d={`M${x - 120},60 Q${x - 140},-200 ${x},-230 Q${x + 140},-200 ${x + 120},60 Z`} fill="#B88E5A" stroke="#2a1420" strokeWidth={5} />)}
      </L>}
      <L>
        {k === 'door' ? <Ground y={60} color="#4A4058" lip="#6A6080" /> : <rect x={-3000} y={60} width={6000} height={1400} fill="#7A5A3A" />}
        {k === 'home' && <rect x={-1300} y={70} width={2600} height={120} rx={16} fill="#C9A46A" stroke="#2a1420" strokeWidth={5} />}
        <OilLamp x={o.lampx ?? (k === 'door' ? -420 : 0)} y={k === 'home' ? 150 : 60} s={1.2} /><Glow x={o.lampx ?? (k === 'door' ? -420 : 0)} y={-40} r={850} color="#FFB04A" o={0.4 * (0.92 + Math.sin(f / 4) * 0.06)} />
        {donkeyOf(o, o.donkey, f, at)}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      <Wash color="#1A1030" o={k === 'door' ? 0.28 : 0.16} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the town wall and the Jahra Gate ----------
/** o: k (dawn|dusk|day), open (cue: doors open | number), close (cue: doors close), who, donkey, sea (town by the sea seen far), cx, cy, cw, v */
export const Gate = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'dawn';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2400;
  const open = o.close ? 1 - E.inOut(fromCue(o, o.close, f, at, 50)) : o.open === undefined ? 0 : typeof o.open === 'number' ? o.open : E.inOut(fromCue(o, o.open, f, at, 50));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.45}>
      <Sky k={k === 'dawn' ? 'dawn' : k === 'dusk' ? 'dusk' : 'clear'} horizon={-200} sun={k === 'day' ? [900, -820, 80] : null} />
      {o.sea && <L p={0.3}><Sea k={k === 'dusk' ? 'dusk' : 'clear'} y={-200} rows={4} w={3600} /></L>}
      <L p={0.55}>{[-1800, -900, 0, 900, 1800].map((x, i) => <Barjeel key={i} x={x} y={-340} s={0.8} tower={i % 2 === 0} seed={i * 5 + 1} color={k === 'dusk' ? '#B08070' : '#D9BE96'} />)}</L>
      <L p={0.85}><KWall y={60} f={f} open={open} gx={o.gx ?? 0} color={k === 'dusk' ? '#B88A6A' : '#C9A27A'} lit={k === 'dawn' ? 1 : 0} /></L>
      <L>
        <Ground y={60} color={k === 'dusk' ? '#B8906A' : '#D9B88A'} lip="#F2D9A8" />
        {donkeyOf(o, o.donkey, f, at)}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      {k === 'dawn' && <Wash color="#FF8A7A" o={0.12} mode="soft-light" />}
      {k === 'dusk' && <Wash color="#FF7A4A" o={0.16} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. the legend as a storybook picture ----------
/** o.kind: tantal (the tall figure on a road, a walker below), walker (a lone walker on an empty road), marsh (reeds; it turns: man, woman, cat, dog),
 *  needle (the long needle shining), granny (a grandmother warns by a lamp), treasure (marsh, a buried chest, the tall guard), sabkha (cracked flat, a walker strays),
 *  companion (a young man walks, a faint tall shadow beside him, a lamp behind), donkeys (a line of donkey drivers at night) */
export const Legend = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'tantal';
  const app = clamp((f - tE) / 40);
  const shape = Math.floor(f / 26) % 4;
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.65}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#1A1220" />
      {(k === 'tantal' || k === 'walker' || k === 'companion') && <g>
        <L p={0.5}><Sky k="night" horizon={-120} stars moon={[-700, -760]} /><Dunes y={-80} h={100} seed={5} color="#3E3858" /></L>
        <L><SaltFlat y={60} k="night" f={f} /><Track y={0} />
          {k === 'tantal' && <Tantal x={350} y={60} f={f} h={1.6 + app * 0.6} eyes={1} dir={-1} />}
          {k === 'companion' && <g><Tantal x={150} y={60} f={f} h={2.2} walk o={0.28 + Math.sin(f / 20) * 0.06} eyes={0.3} dir={-1} /><OilLamp x={-1000} y={60} s={1.1} /><Glow x={-1000} y={-60} r={500} color="#FFB04A" o={0.35} /></g>}
          <Puppet look={TC.walker} pose={{ ...(k === 'tantal' ? EMO.scared : EMO.neutral), ...walk(f, { dir: 1, cps: 0.7 }).pose, ...(k === 'companion' ? { eyeY: 9, headTilt: 16 } : {}) }} x={-450 + E.inOut(app) * 160} y={60} s={0.9} frame={f} />
        </L>
      </g>}
      {k === 'donkeys' && <g>
        <L p={0.5}><Sky k="night" horizon={-120} stars moon={[700, -760]} /><Dunes y={-80} h={100} seed={7} color="#3E3858" /></L>
        <L><SaltFlat y={60} k="night" f={f} />{[-900, -200, 500].map((x, i) => <g key={i}><Donkey x={x + walk(f + i * 9, { cps: 0.7 }).dx * 0.12} y={60} f={f + i * 7} s={0.7} walk /><Puppet look={man(i + 1)} pose={{ ...EMO.neutral, ...walk(f + i * 9, { cps: 0.7 }).pose, rhx: 170, rhy: -300 }} x={x + 220 + walk(f + i * 9, { cps: 0.7 }).dx * 0.12} y={60} s={0.7} frame={f + i * 5} /></g>)}</L>
      </g>}
      {(k === 'marsh' || k === 'treasure') && <g>
        <L p={0.5}><Sky k={k === 'marsh' ? 'dusk' : 'night'} horizon={-160} stars={k === 'treasure'} moon={k === 'treasure' ? [-700, -800] : null} /><Sea k={k === 'marsh' ? 'dusk' : 'night'} y={-160} rows={4} w={3600} amp={4} /></L>
        <L><Reeds y={60} f={f} n={34} seed={k === 'marsh' ? 3 : 7} color={k === 'marsh' ? '#2E4A3A' : '#1E2A2A'} />
          <rect x={-3000} y={60} width={6000} height={1400} fill={k === 'marsh' ? '#4A5A6A' : '#2A3040'} />
          {k === 'marsh' && <g><Canoe x={-700} y={80} s={0.8} f={f} />
            <Glow x={400} y={-200} r={380} color="#C9A0FF" o={0.2 + Math.sin(f / 6) * 0.06} />
            <g transform={`translate(400,60) scale(${1 + Math.sin(f / 4) * 0.04})`}>
              {shape === 0 && <Puppet look={TC.walker} pose={{ ...EMO.neutral, wide: 1.2 }} x={0} y={0} s={0.9} frame={f} />}
              {shape === 1 && <Puppet look={TC.woman} pose={{ ...EMO.neutral, wide: 1.2 }} x={0} y={0} s={0.9} frame={f} />}
              {shape === 2 && <g fill="#1A1424"><ellipse cx={0} cy={-80} rx={90} ry={50} /><circle cx={90} cy={-140} r={46} /><path d="M70,-180 l10,-40 l20,30 Z M100,-180 l20,-36 l10,40 Z" /><path d="M-90,-80 q-60,-40 -40,-120" stroke="#1A1424" strokeWidth={14} fill="none" />{[-1, 1].map((d) => <ellipse key={d} cx={90 + d * 16} cy={-144} rx={9} ry={5} fill="#FFB43A" />)}</g>}
              {shape === 3 && <g fill="#1A1424"><ellipse cx={0} cy={-120} rx={140} ry={60} /><path d="M-110,-90 l-10,90 M-70,-90 l0,90 M70,-90 l0,90 M110,-90 l10,90" stroke="#1A1424" strokeWidth={18} /><path d="M120,-150 L210,-180 L240,-150 L200,-120 Z" /><path d="M150,-170 l10,-40 l16,40 Z" />{[0].map((d) => <ellipse key={d} cx={200} cy={-160} rx={9} ry={5} fill="#FFB43A" />)}</g>}
            </g></g>}
          {k === 'treasure' && <g><Chest x={-200} y={140} s={1} f={f} /><Tantal x={500} y={60} f={f} h={2} eyes={1} dir={-1} arms={0.2} /></g>}
        </L>
      </g>}
      {k === 'needle' && <L><rect x={-2000} y={-1400} width={4000} height={2800} fill="#140E1C" /><Needle x={0} y={-300} s={3.2} rot={-12 + Math.sin(f / 30) * 4} glint={1} f={f} /><Motes o={0.4} n={14} color="#E6F0FF" /></L>}
      {k === 'granny' && <g>
        <L p={0.6}><rect x={-3000} y={-2000} width={6000} height={2060} fill="#3A2A3A" /></L>
        <L><rect x={-2000} y={60} width={4000} height={1200} fill="#4A3828" />
          <People who={[['hessa', 'warn', -300], ['mubarak', 'listen', 300]]} f={f} tE={tE} />
          <OilLamp x={900} y={160} s={1.4} /><Glow x={900} y={0} r={760} color="#FFB04A" o={0.4} /></L>
      </g>}
      {k === 'sabkha' && <g>
        <L p={0.5}><Sky k="night" horizon={-120} stars /></L>
        <L><SaltFlat y={60} k="night" f={f} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-1200 + i * 300},${200 + (i % 3) * 60} l${80},${-40} l${60},${50} l${90},${-30}`} stroke="#2A2440" strokeWidth={10} fill="none" />)}
          <ellipse cx={300} cy={260} rx={420} ry={70} fill="#3A3450" opacity={0.7} />
          <Puppet look={TC.walker} pose={{ ...EMO.scared, ...walk(f, { dir: 1, cps: 0.5 }).pose }} x={-200 + E.inOut(app) * 300} y={200} s={0.8} frame={f} /></L>
      </g>}
      <L p={1}><rect x={-1300} y={-1060} width={2600} height={1360} fill="none" stroke="#C9A46A" strokeWidth={26} /><rect x={-1260} y={-1020} width={2520} height={1280} fill="none" stroke="#6A4A2A" strokeWidth={8} /></L>
      <Wash color="#3A1A2A" o={0.14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. close-ups ----------
/** o.kind: knot (needle tied into the headcloth), empty (the knot opened: nothing), stitches (the sack mouth, close stitches), prick (a finger on the seam: a glint at cue),
 *  pull (the needle drawn out of the seam), raise (the hand holds the needle up to the sky), ears (between the donkey's ears: the road), bell (the bell swings),
 *  eyesdown (his eyes fixed down), breath (his neck, the huge head shadow, cold breath), lip (biting the lip), visor (the car's sun visor with the needle),
 *  palm (the needle laid in a palm), slip (a hand slips the needle out of the headcloth on the stone), costume (fronds, basket, robe on the sand), ripple (a voice in black) */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'knot';
  const after = (d = 20) => clamp((f - tE) / d);
  const cloth = (x: number, y: number) => <g><path d={`M${x - 900},${y - 200} Q${x},${y - 320} ${x + 900},${y - 220} L${x + 900},${y + 400} L${x - 900},${y + 400} Z`} fill="#F4F0E6" stroke="#2a1420" strokeWidth={8} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${x - 800 + i * 300},${y - 230} q40,200 -20,600`} stroke="#D9D0BE" strokeWidth={10} fill="none" />)}</g>;
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#120E1A" /></L>
      <L>
        {k === 'knot' && <g>{cloth(0, -200)}<g transform={`translate(0,-330) rotate(${Math.sin(f / 20) * 2})`}><Needle x={0} y={0} s={2.2} rot={-4} glint={0.7} f={f} /><circle cx={-180} cy={10} r={70} fill="#E6DCC6" stroke="#2a1420" strokeWidth={6} /><path d="M-240,-20 q60,40 120,0 M-240,40 q60,-40 120,0" stroke="#2a1420" strokeWidth={6} fill="none" /></g><Glow x={0} y={-330} r={500} color="#FFB04A" o={0.2} /></g>}
        {k === 'empty' && <g>{cloth(0, -200)}<g transform="translate(-100,-330)"><circle cx={0} cy={0} r={90 + after(20) * 30} fill="#E6DCC6" stroke="#2a1420" strokeWidth={6} /><path d={`M${-90 - after(20) * 60},0 q${60},${-30 * (1 - after(20))} 180,0`} stroke="#2a1420" strokeWidth={6} fill="none" /></g>
          {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 560},${-20 + Math.sin(f / 3 + d) * 10}) scale(${-d},1)`}><Hand /></g>)}<Wash color="#1A1030" o={0.2} /></g>}
        {(k === 'stitches' || k === 'prick' || k === 'pull') && <g transform="translate(0,230)">
          <path d="M-1800,-900 Q0,-1000 1800,-900 L1800,800 L-1800,800 Z" fill="#B88E5A" stroke="#2a1420" strokeWidth={8} />
          {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-1600 + i * 110},-560 l50,-40 l50,40`} stroke="#5A3A22" strokeWidth={10} fill="none" />)}
          <path d="M-1700,-560 L1700,-560" stroke="#8A6A3A" strokeWidth={4} />
          {Array.from({ length: 24 }, (_, i) => <path key={'w' + i} d={`M-1800,${-480 + i * 50} Q0,${-500 + i * 50} 1800,${-480 + i * 50}`} stroke="#A07A4A" strokeWidth={4} opacity={0.5} />)}
          {k === 'stitches' && <g><path d={`M${150 + Math.sin(f / 8) * 60},-575 Q${400},${-700 + Math.sin(f / 8) * 40} 700,-900`} stroke="#E9DCC0" strokeWidth={5} fill="none" /><Needle x={150 + Math.sin(f / 8) * 60} y={-590} s={1.6} rot={-25} glint={0.4} f={f} /></g>}
          {k !== 'stitches' && <g transform={`translate(${k === 'pull' ? after(24) * 260 : 0},${k === 'pull' ? -after(24) * 200 : 0})`}><Needle x={300} y={-575} s={2} rot={-3} glint={k === 'prick' ? after(10) : 1} f={f} /></g>}
          {(k === 'prick' || k === 'pull') && <g transform={`translate(${k === 'prick' ? 400 - after(20) * 60 : 400 + after(24) * 260},${k === 'prick' ? -470 : -560 - after(24) * 200})`}><Hand /></g>}
          {k === 'prick' && after(10) > 0 && <Glow x={460} y={-560} r={200} color="#FFFFFF" o={0.4 * (1 - after(30))} />}
          <Wash color="#1A1030" o={0.28} />
        </g>}
        {k === 'raise' && <g><Sky k="night" horizon={600} stars moon={[600, -900]} /><g transform={`translate(${Math.sin(f / 8) * 10},${300 - E.back(after(18)) * 300})`}><path d="M-160,900 L-110,-200 L110,-200 L160,900 Z" fill="#F4F0E6" stroke="#2a1420" strokeWidth={8} /><ellipse cx={0} cy={-260} rx={120} ry={100} fill="#B87D55" stroke="#2a1420" strokeWidth={6} /><Needle x={30} y={-620} s={2.4} rot={-82} glint={1} f={f} /></g>
          <Glow x={60} y={-700} r={700} color="#E6F0FF" o={0.2 + after(30) * 0.2} /></g>}
        {k === 'ears' && <g><Sky k="night" horizon={-200} stars moon={[-600, -800]} /><SaltFlat y={-200} k="night" f={f} /><path d="M-60,-200 L-600,900 L600,900 L60,-200 Z" fill="#B4B0CE" opacity={0.5} /><path d="M-700,400 Q0,250 700,400 L700,900 L-700,900 Z" fill="#8A8494" stroke="#2a1420" strokeWidth={8} />
          {[-1, 1].map((d) => <path key={d} d={`M${d * 300},500 Q${d * 330},0 ${d * 200 + Math.sin(f / 10 + d) * 14},${-330 - (o.up ? 90 : 0)}`} stroke="#8A8494" strokeWidth={120} strokeLinecap="round" fill="none" />)}
          {[-1, 1].map((d) => <path key={'i' + d} d={`M${d * 300},460 Q${d * 330},0 ${d * 205 + Math.sin(f / 10 + d) * 14},${-290 - (o.up ? 90 : 0)}`} stroke="#C9C2CC" strokeWidth={40} strokeLinecap="round" fill="none" />)}
          {o.shadow && <Wash color="#0A0612" o={0.4} />}</g>}
        {k === 'bell' && <g><rect x={-2000} y={-1400} width={4000} height={2800} fill="#3A3448" /><path d="M-1600,-1400 Q0,-600 1600,-1400 L1600,-200 Q0,400 -1600,-200 Z" fill="#8A8494" /><path d="M-300,-450 Q0,-300 300,-450" stroke="#6A4A2A" strokeWidth={30} fill="none" />
          <g transform={`translate(0,-300) rotate(${Math.sin(f / 5) * 24} 0 -80)`}><path d="M-160,200 Q-160,-120 0,-120 Q160,-120 160,200 Z" fill="#C9A441" stroke="#2a1420" strokeWidth={10} /><circle cx={0} cy={230} r={40} fill="#2a1420" /></g>
          {[0, 1, 2].map((i) => { const r = (f / 20 + i / 3) % 1; return <circle key={i} cx={0} cy={-200} r={300 + r * 600} fill="none" stroke="#FFE6A0" strokeWidth={8 * (1 - r)} opacity={(1 - r) * 0.5} />; })}</g>}
        {k === 'eyesdown' && <g transform="translate(0,-320)"><rect x={-700} y={-170} width={1400} height={340} rx={40} fill="#B87D55" />{[-260, 260].map((ex, i) => <g key={i} transform={`translate(${ex},0)`}><path d="M-170,0 Q0,-90 170,0 Q0,120 -170,0 Z" fill="#F4EEE6" stroke="#0E0A12" strokeWidth={14} /><circle cx={Math.sin(f / 40) * 8} cy={40} r={46} fill="#3A2414" /><path d="M-175,-4 Q0,-70 175,-4" stroke="#0E0A12" strokeWidth={30} fill="none" /></g>)}<rect x={-720} y={-330} width={1440} height={150} fill="#F4F0E6" /><Wash color="#3A2A6A" o={0.14} />{o.shadow && <Wash color="#0A0612" o={0.35 + Math.sin(f / 20) * 0.05} />}</g>}
        {k === 'breath' && <g><rect x={-2000} y={-1400} width={4000} height={2800} fill="#1A1424" /><path d="M-900,900 L-700,-200 Q-500,-560 -100,-560 Q300,-560 360,-200 L500,900 Z" fill="#F4F0E6" stroke="#2a1420" strokeWidth={8} /><path d="M-100,-200 Q0,100 -60,700" stroke="#D9D0BE" strokeWidth={14} fill="none" />
          <g transform={`translate(${1000 - after(60) * 300},${-900 + after(60) * 420})`}><ellipse cx={0} cy={0} rx={420} ry={460} fill="#0E0812" />{[-1, 1].map((d) => <ellipse key={d} cx={d * 150 - 60} cy={-20} rx={80} ry={42} fill="#FFB43A" opacity={0.7 + Math.sin(f / 9) * 0.2} />)}</g>
          {Array.from({ length: 4 }, (_, i) => { const r = ((f / 30) + i / 4) % 1; return <ellipse key={i} cx={600 - after(60) * 300 - r * 500} cy={-450 + after(60) * 300 + r * 140} rx={60 + r * 120} ry={30 + r * 50} fill="#DDE6FF" opacity={(1 - r) * 0.35 * after(30)} />; })}</g>}
        {k === 'lip' && <g transform="translate(0,-280)"><rect x={-600} y={-300} width={1200} height={600} rx={60} fill="#B87D55" /><path d="M-260,40 Q0,0 260,40 Q0,90 -260,40 Z" fill="#8A3A3A" stroke="#2a1420" strokeWidth={10} /><path d="M-120,30 L120,30" stroke="#F4EEE6" strokeWidth={22} strokeLinecap="round" /><path d="M-200,-200 Q-100,-240 -30,-200 M30,-200 Q100,-240 200,-200" stroke="#1A1210" strokeWidth={26} fill="none" strokeLinecap="round" /><Wash color="#3A2A6A" o={0.14} /></g>}
        {k === 'visor' && <g><rect x={-2000} y={-1400} width={4000} height={2800} fill="#1A1C26" /><rect x={-1600} y={-900} width={3200} height={500} rx={60} fill="#3A3C4A" stroke="#0E0A12" strokeWidth={10} />
          <rect x={-900} y={-500 - after(16) * 160} width={1800} height={300} rx={30} fill="#5A5C6A" stroke="#0E0A12" strokeWidth={8} /><Needle x={-100} y={-420 - after(16) * 160} s={2} rot={2} glint={0.6 + after(16) * 0.4} f={f} /><Glow x={0} y={-300} r={800} color="#FFD98A" o={0.12} /></g>}
        {k === 'palm' && <g><rect x={-2000} y={-1400} width={4000} height={2800} fill="#C9A46A" /><path d="M-700,800 Q-800,-100 -300,-260 Q200,-320 600,-120 Q900,100 700,800 Z" fill="#B87D55" stroke="#2a1420" strokeWidth={10} /><path d="M-300,100 Q0,0 300,120" stroke="#8A5A40" strokeWidth={10} fill="none" />
          <g transform={`translate(0,${-500 + E.out(after(20)) * 400})`}><Needle x={0} y={0} s={2.2} rot={-8} glint={0.8} f={f} /></g></g>}
        {k === 'slip' && <g><rect x={-2000} y={-1400} width={4000} height={2800} fill="#D9B88A" /><path d="M-1600,0 Q0,-120 1600,0 L1600,1400 L-1600,1400 Z" fill="#B8A08A" stroke="#2a1420" strokeWidth={8} />{cloth(0, 100)}
          <g transform={`translate(${-after(40) * 700},${-after(40) * 200})`}><Needle x={0} y={-140} s={2} rot={-6} glint={0.6} f={f} /><g transform="translate(220,-160)"><path d="M0,0 L500,-260 L620,-80 L120,100 Z" fill="#C98A62" stroke="#2a1420" strokeWidth={8} /><ellipse cx={0} cy={0} rx={90} ry={70} fill="#C98A62" stroke="#2a1420" strokeWidth={6} /></g></g></g>}
        {k === 'costume' && <g><Sky k="night" horizon={-300} stars /><SaltFlat y={-300} k="night" f={f} /><Costume x={0} y={120} s={2.2} /><Prints f={f} /></g>}
        {k === 'ripple' && <g><rect x={-2000} y={-1400} width={4000} height={2800} fill="#0E0A14" /><Ripple x={0} y={-150} f={f} s={1.6} text={o.text} /></g>}
      </L>
      <Motes o={0.25} n={10} color="#FFC86A" />
      {words(o, at)}
    </Scene>
  );
};
/** a hand: forearm, knuckles and an index finger pointing up-left (toward the seam) */
const Hand: React.FC = () => (
  <g><path d="M-60,700 L-90,80 L130,40 L170,700 Z" fill="#F4F0E6" stroke="#2a1420" strokeWidth={8} />
    <path d="M-110,90 Q-130,-60 -20,-90 L120,-80 Q190,-40 160,60 Q40,110 -110,90 Z" fill="#B87D55" stroke="#2a1420" strokeWidth={8} />
    <path d="M-40,-80 L-120,-230" stroke="#B87D55" strokeWidth={54} strokeLinecap="round" /><path d="M-40,-80 L-120,-230" stroke="#2a1420" strokeWidth={4} strokeLinecap="round" opacity={0.0} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${10 + i * 45},-70 q10,-40 30,-20`} stroke="#8A5A40" strokeWidth={6} fill="none" />)}</g>
);
/** running footprints away across the flat */
const Prints: React.FC<{ f: number }> = ({ f }) => <g>{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={600 + i * 220} cy={300 + (i % 2) * 70 - i * 30} rx={34} ry={18} fill="#6A6688" opacity={clamp(f / 10 - i * 0.3)} />)}</g>;

// ---------- 7. map of the Gulf ----------
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? -400, y: o.mcy ?? -560, w: o.mw ?? 1800, h: (o.mw ?? 1800) * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><GulfMap f={f} route={0} pins={pins} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. dark card ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#140E1C'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#22182C" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#FFB43A'} o={0.12 + Math.sin(f / 20) * 0.04} /></L>
      {o.tantal && <L><Tantal x={620} y={300} f={f} h={1.45} eyes={1} o={0.9} dir={-1} /></L>}
      {o.needle && <L><Needle x={-500} y={-250} s={1.8} rot={-30} glint={1} f={f} /></L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#FFC86A" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      <Motes o={0.4} n={16} color="#FFC86A" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -400, w: 2100, h: 1180 }, 0)} vignette={0.65}>
      <Sky k="night" horizon={-120} stars moon={[-800, -900]} />
      <L p={0.4}><Dunes y={-110} h={110} seed={4} color="#3E3858" /></L>
      <L><SaltFlat y={60} k="night" f={f} /><Track y={0} /><ThreePalms x={-750} y={60} s={1.7} dark="#1A1628" /><Tantal x={700} y={60} f={f} h={1.4 + clamp(f / 60) * 1.3} eyes={1} dir={-1} /></L>
      <Wash color="#140A1A" o={0.3} />
      <L><text x={0} y={-720} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={190} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'الطنطل'}</text>
        <text x={0} y={-590} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={76} fill="#FFC86A" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={8}>{o.en ?? 'THE TANTAL'}</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. today ----------
/** o.kind: highway (lit highway at night, a car passes), gate (an old gate alone among lit roads), car (inside the car: old Mubarak drives, grandson beside),
 *  home (a lit modern room: grandson asks); who, far (a tall silhouette beyond the lamps: x), visor (true: needle in the visor), cx, cw, v */
export const Modern = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.kind ?? 'highway';
  const tE = at(tw(o.n, o.w, 0.3));
  const cw = o.cw ?? 2300;
  const scroll = (f * 22) % 700;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -400, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.5}>
      <Sky k="night" horizon={-150} stars={k !== 'home'} />
      {k === 'highway' && <g><L p={0.4}><Skyline y={-150} color="#3A3458" lit={0.8} seed={9} /></L>
        <L><Ground y={60} color="#3A3A4A" lip="#5A5A6A" />{Array.from({ length: 10 }, (_, i) => <HLamp key={i} x={-2600 + i * 700 - scroll} y={60} s={0.8} />)}
          {Array.from({ length: 14 }, (_, i) => <rect key={'d' + i} x={-2800 + i * 420 - (f * 30) % 420} y={240} width={200} height={14} fill="#FFE6A0" opacity={0.7} />)}
          {o.far !== undefined && <Tantal x={o.far} y={60} f={f} h={2.2} eyes={0.7} o={0.85} dir={-1} />}
          <Car x={-300 + Math.sin(f / 40) * 30} y={200} s={0.9} f={f} /></L></g>}
      {k === 'gate' && <g><L p={0.4}><Skyline y={-150} color="#3A3458" lit={0.8} seed={4} /></L>
        <L><Ground y={60} color="#3A3A4A" lip="#5A5A6A" />{[-1800, -1100, 1100, 1800].map((x, i) => <HLamp key={i} x={x} y={60} s={0.8} />)}
          <g transform="translate(0,60) scale(0.9)"><path d="M-300,0 L-300,-620 L300,-620 L300,0 Z" fill="#C9A27A" stroke="#2a1420" strokeWidth={6} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-290 + i * 100},-620 l10,-40 l60,0 l10,40 Z`} fill="#C9A27A" stroke="#2a1420" strokeWidth={3} />)}<path d="M-170,0 L-170,-330 Q0,-470 170,-330 L170,0 Z" fill="#2A1C24" /></g>
          <Glow x={0} y={-300} r={700} color="#FFD98A" o={0.18} />{Array.from({ length: 6 }, (_, i) => <rect key={'c' + i} x={-2600 + ((f * 40 + i * 900) % 5200)} y={250} width={140} height={20} rx={8} fill="#FF4A4A" opacity={0.6} />)}</L></g>}
      {k === 'car' && <g><L p={0.6}><Ground y={-100} color="#2A2A36" lip="#3A3A48" />{Array.from({ length: 8 }, (_, i) => <HLamp key={i} x={-2400 + i * 700 - scroll * 1.4} y={-100} s={0.5} on={o.dark ? 0.15 : 1} />)}
          {o.far !== undefined && <Tantal x={o.far} y={-100} f={f} h={2.4} s={0.6} eyes={0.8} o={0.9} dir={-1} />}</L>
        <L><People who={o.who ?? []} f={f} tE={tE} />
          <rect x={-1250} y={-380} width={2500} height={340} fill="#BFD0FF" opacity={0.08} />
          <path d="M-1400,-40 L1400,-40 L1450,300 L-1450,300 Z" fill="#2E3A5A" stroke="#0E0A12" strokeWidth={8} />
          <path d="M-1300,-430 L1300,-430 L1300,-380 L-1300,-380 Z" fill="#2E3A5A" stroke="#0E0A12" strokeWidth={8} />
          {[-1290, 0, 1250].map((x) => <rect key={x} x={x} y={-400} width={50} height={380} fill="#2E3A5A" stroke="#0E0A12" strokeWidth={6} />)}
          <rect x={-900} y={-385} width={500} height={60} rx={14} fill="#3A3C4A" stroke="#0E0A12" strokeWidth={5} />{o.visor && <Needle x={-650} y={-355} s={0.9} rot={1} glint={0.8} f={f} />}
          {[-900, 900].map((x) => <circle key={x} cx={x} cy={300} r={110} fill="#1A1A22" stroke="#0E0A12" strokeWidth={6} />)}
          <path d="M-1450,300 L1450,300 L1450,700 L-1450,700 Z" fill="#22242E" /></L></g>}
      {k === 'home' && <g><L p={0.7}><rect x={-3000} y={-2000} width={6000} height={2060} fill="#5A5470" /><rect x={-1400} y={-900} width={800} height={600} fill="#1A1A30" stroke="#2a1420" strokeWidth={8} />{[-1300, -1100, -900].map((x, i) => <Glow key={i} x={x} y={-600} r={30} color="#FFD98A" o={0.7} />)}</L>
        <L><rect x={-3000} y={60} width={6000} height={1400} fill="#6A5A4A" /><rect x={-900} y={-260} width={1700} height={300} rx={40} fill="#8A3A3A" stroke="#2a1420" strokeWidth={5} /><People who={o.who ?? []} f={f} tE={tE} /><Glow x={800} y={-300} r={700} color="#FFD98A" o={0.2} /></L></g>}
      <Wash color="#141038" o={k === 'home' ? 0.1 : 0.2} />
      {words(o, at)}
    </Scene>
  );
};
