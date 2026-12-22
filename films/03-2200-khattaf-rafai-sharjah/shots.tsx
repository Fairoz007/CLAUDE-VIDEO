// Khattaf Rafai: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; the sea breathes, lamps flicker, the sail flutters with no wind. Events land on a cue word.
import React from 'react';
import { E, clamp, kfPose, lerp } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Motes, Sky, Sea, Gull } from '../engine/nature';
import { Ground, OilLamp } from '../engine/sets';
import { Puppet, Look } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Dhow, Fort } from './gulfkit';
import { Barjeel, GulfMap, Skyline, pinXY } from './darakit';
import { KLamp } from './dukit';
import { CoralWall, Door, Drag, NearWalls, Parapet, Ripple } from './ghkit';
import { Chest, HLamp } from './tankit';
import { Baby, BeachedDhow, Book, BrokenLamp, Bundle, CalPage, ClipStone, FarSail, KC, LimpFlag, Mats, MuseumCase, Phone, Rafai, Railing, Scale, Shayla, Silhouettes, kid, man, woman } from './khkit';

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
const lookOf = (c: string | number): Look => (typeof c === 'number' ? kid(c) : /^m\d+$/.test(c) ? man(+c.slice(1)) : /^k\d+$/.test(c) ? kid(+c.slice(1)) : /^w\d+$/.test(c) ? woman(+c.slice(1)) : KC[c] ?? man(1));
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
    case 'hide': return { ...EMO.scared, lean: 26, hipY: 110, tremble: 0.6, lhx: -40, lhy: -330, rhx: 60, rhy: -340, eyeY: 4, headTilt: 14 };
    case 'recite': return { ...EMO.scared, lean: 22, hipY: 100, tremble: 0.4, talk: 1, open: 0.15 + Math.abs(Math.sin(f / 4)) * 0.15, lhx: -50, lhy: -360, rhx: 50, rhy: -360, eyeY: 6, headTilt: 16 };
    case 'blind': return { ...EMO.neutral, lids: 0.92, smile: 0.1, headTilt: -8 + Math.sin(f / 30) * 3, lhx: -60, lhy: -210, rhx: 160, rhy: -300 };
    case 'shoutup': return { ...EMO.determined, lids: 0.9, open: 0.8, headTilt: -18, lhx: -60, lhy: -230, rhx: 170, rhy: -560 + Math.sin(f / 6) * 10 };
    case 'kind': return { ...EMO.warm, lids: 0.9, talk: 1, headTilt: 8 + Math.sin(f / 30) * 3, lhx: 120, lhy: -330, rhx: 160, rhy: -300 };
    case 'stick': return { ...EMO.happy, talk: 1, open: 0.5, lhx: -60, lhy: -230, rhx: 150 + Math.sin(f / 5) * 50, rhy: -480 - Math.sin(f / 5) * 40, headTilt: Math.sin(f / 8) * 6 };
    case 'hold': return { ...EMO.tender, lhx: 70, lhy: -330, rhx: 150, rhy: -310, eyeY: 6, headTilt: 12 + Math.sin(f / 30) * 3 };
    case 'lift': return { ...EMO.happy, talk: 1, lhx: 60, lhy: -560, rhx: 160, rhy: -560 + Math.sin(f / 10) * 10, eyeY: -6, headTilt: -10 };
    case 'count': return { ...EMO.worried, talk: 1, lhx: 40, lhy: -360, rhx: 120, rhy: -370 + Math.sin(f / 5) * 10, eyeY: -4, headTilt: -6 };
    case 'turn': return { ...EMO.grieving, lhx: 60, lhy: -300 + Math.sin(f / 10) * 10, rhx: 150, rhy: -310 - Math.sin(f / 10) * 10, eyeY: 8, headTilt: 14 };
    case 'ask': return { ...EMO.worried, talk: 1, ...G.clasp, headTilt: 10, eyeX: 5 };
    case 'cry': return { ...EMO.worried, wide: 1.2, talk: 1, open: 0.7, ...G.protect, tremble: 0.4 };
    case 'phone': return { ...EMO.worried, talk: 1, lhx: -60, lhy: -210, rhx: 60, rhy: -560, eyeX: 4 };
    case 'jog': return { ...EMO.happy, smile: 0.4, lhx: -60, lhy: -260, rhx: 60, rhy: -260, headTilt: Math.sin(f / 10) * 4 };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
/** people; acts 'walk' 'walkl' (walk right / left), 'run' 'runl', 'stickw' (blind walk with a stick); add '+L' to carry a lit lantern, '+S' for a stick */
const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
  <g>{who.map(([c, a0, x, y, sc], i) => {
    const lamp = a0.endsWith('+L'), stk = a0.endsWith('+S') || a0.startsWith('blind') || a0 === 'stickw' || a0 === 'shoutup' || a0 === 'kind' || a0 === 'stick';
    const a = a0.replace(/\+[LS]$/, '');
    const look = lookOf(c), ks = (look.child ? 0.72 : 1) * s * (sc ?? 1), yy = y ?? 60;
    let px = x, pose: any;
    if (a === 'run' || a === 'runl') {
      const dir = a === 'runl' ? -1 : 1; const r = run(f + i * 7, { dir, cps: 1.4 });
      px = x + clamp(r.dx / 1500, -0.3, 0.3) * 1500; pose = { ...EMO.scared, ...r.pose };
    } else {
      const isWalk = ['walk', 'walkl', 'stickw', 'walkd'].includes(a);
      const wk = isWalk ? walk(f + i * 9, { dir: a === 'walkl' ? -1 : 1, cps: a === 'stickw' ? 0.55 : a === 'walkd' ? 0.7 : 1.0 }) : null;
      const base = act(f, a === 'stickw' ? 'blind' : a === 'walkd' ? 'down' : wk ? 'look' : a, i, tE);
      px = x + (wk ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 : Math.sin(f / 40 + i) * 10);
      pose = wk ? { ...base, ...wk.pose, ...(a === 'stickw' ? { lids: 0.92, rhx: 160, rhy: -300 } : {}), ...(a === 'walkd' ? { eyeY: 9, headTilt: 16 } : {}) } : base;
    }
    if (lamp) pose = { ...pose, rhx: 170, rhy: -330 };
    const hx = px + (pose.rhx ?? 150) * ks, hy = yy + ((pose.rhy ?? -300) + 20) * ks;
    return <g key={i}><Puppet look={look} pose={pose} x={px} y={yy} s={ks} frame={f + i * 5} />
      {stk && <path d={`M${hx},${hy - 20 * ks} L${hx + (a === 'stick' || a === 'shoutup' ? 120 : 40) * ks},${a === 'stick' || a === 'shoutup' ? hy - 300 * ks : yy}`} stroke="#6A4A2A" strokeWidth={14 * ks} strokeLinecap="round" />}
      {lamp && <KLamp x={hx} y={hy + 160 * ks} s={0.9 * ks} on={1} swing={Math.sin(f / 5 + i) * 8 + (a.startsWith('run') ? Math.sin(f / 2) * 10 : 0)} f={f} />}
      {a === 'hold' && <Baby x={hx - 40 * ks} y={hy + 40 * ks} s={0.55 * ks} f={f} />}
      {a === 'turn' && <Shayla x={hx - 60 * ks} y={hy + 30 * ks} s={0.4 * ks} f={f} fly={0.2} />}
      {a === 'lift' && <Baby x={hx - 60 * ks} y={hy - 30 * ks} s={0.55 * ks} f={f} />}
    </g>;
  })}</g>
);
type RF = { x?: any; y?: number; s?: number; rise?: any; fold?: any; rope?: any; walk?: boolean; reach?: any; o?: any; flap?: number; dir?: 1 | -1 };
const rafaiOf = (o: O, r: RF | undefined, f: number, at: (s: number) => number) => r ? <Rafai x={val(o, r.x, f, at, 600)} y={r.y ?? 60} f={f} s={r.s ?? 1} rise={val(o, r.rise, f, at, 1)} fold={val(o, r.fold, f, at, 0)} rope={val(o, r.rope, f, at, 0)} walk={r.walk} reach={val(o, r.reach, f, at, 0)} o={val(o, r.o, f, at, 1)} flap={r.flap ?? 0.3} dir={r.dir ?? 1} /> : null;
const rippleOf = (o: O, r: any, f: number, at: (s: number) => number) => r ? <Ripple x={r.x ?? -600} y={r.y ?? -300} f={f} s={r.s ?? 1} text={r.text} o={r.at ? clamp(fromCue(o, r.at, f, at, 14)) : 1} /> : null;
/** the shawl flying off: {x0, y0, x1, y1, at (cue), d (frames)} */
const shawlOf = (o: O, sh: any, f: number, at: (s: number) => number) => {
  if (!sh) return null;
  const t = sh.at === undefined ? 1 : E.inOut(fromCue(o, sh.at, f, at, sh.d ?? 30));
  return <Shayla x={lerp(sh.x0 ?? 0, sh.x1 ?? 600, t)} y={lerp(sh.y0 ?? -500, sh.y1 ?? -1300, t)} s={sh.s ?? 0.8} rot={lerp(0, sh.rot ?? -40, t)} f={f} fly={t} o={sh.fade ? 1 - clamp((t - 0.7) / 0.3) : 1} />;
};
const skyK = (k: string) => (k === 'night' ? 'night' : k === 'dawn' ? 'dawn' : k === 'dusk' ? 'dusk' : k === 'gold' ? 'gold' : 'morning') as any;
const NIGHT = '#141038';

// ---------- 1. the shore of Sharjah (beach, sea behind, town at the side) ----------
/** o: k (night|dawn|day|dusk|gold), town ([x..] barjeel houses on the beach top), fort (x), lit (x: the midwife's lit window), hulls ([{x, dir, s, hatch, tilt}]),
 *  rafai {x, y, s, rise, fold, rope, walk, reach, o, flap} (values may be numbers or [a, b, cue, frames]), who, shawl {x0,y0,x1,y1,at}, broken (x), marks ([x0, len]),
 *  wash (cue: the waves wipe the marks), flag (x: limp flag), sails ([{x, y, s, dx}] dhows on the water), far (x: a far pale sail on the horizon), gulls, ripple {...},
 *  calm (no wind: flat sea, default at night), cx, cy, cw, v */
export const Shore = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const night = k === 'night', dawn = k === 'dawn';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2400;
  const calm = o.calm ?? night;
  const wash = o.wash ? fromCue(o, o.wash, f, at, 60) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.7 : 0.38}>
      <Sky k={skyK(k)} horizon={-200} stars={night} moon={night && o.moon !== false ? [o.mx ?? 800, -860] : null} sun={k === 'day' ? [-900, -820, 80] : null} />
      {night && <Glow x={o.mx ?? 800} y={-800} r={600} color="#BFD0FF" o={0.1} />}
      <L p={0.5}><Sea k={skyK(k)} y={-200} rows={5} amp={calm ? 3 : 10} speed={calm ? 0.3 : 1} foam={calm ? 0.2 : 0.6} w={4200} />
        {o.far !== undefined && <FarSail x={o.far} y={-200} s={0.7} f={f} />}
        {(o.sails ?? []).map((d: any, i: number) => <Dhow key={i} x={(d.x ?? 0) + (d.dx ?? 0) * f} y={d.y ?? -150} s={d.s ?? 0.45} f={f} seed={i + 2} dir={d.dir ?? -1} crew={2} />)}
      </L>
      {k === 'day' && o.gulls !== false && <L p={0.6}>{[0, 1, 2].map((i) => <Gull key={i} x={-600 + i * 500} y={-700 - i * 60} s={0.9} seed={i} />)}</L>}
      <L p={0.8}>
        {(o.town ?? []).map((x: number, i: number) => <Barjeel key={i} x={x} y={-40} s={0.95} tower={i % 2 === 0} seed={i * 3 + 2} lit={night ? 0.2 : 0} color={night ? '#6A5E7E' : '#E2C9A0'} />)}
        {o.fort !== undefined && <Fort x={o.fort} y={-40} s={0.55} f={f} flag="none" color={night ? '#6A5E7E' : '#E0BF8C'} />}
        {o.lit !== undefined && <g><Barjeel x={o.lit} y={-40} s={0.95} tower={false} seed={9} lit={1} color={night ? '#7A6A7E' : '#E2C9A0'} /><Glow x={o.lit} y={-200} r={260} color="#FFC86A" o={0.45 * (0.9 + Math.sin(f / 5) * 0.08)} /></g>}
      </L>
      <L>
        <Ground y={20} color={night ? '#5E5672' : dawn ? '#C9A07A' : '#E2C08A'} lip={night ? '#8A84A8' : '#F6DDA8'} />
        <path d={`M-3000,20 Q0,${36 + Math.sin(f / 20) * 6} 3000,20`} stroke={night ? '#9AA6D0' : '#FFFFFF'} strokeWidth={10} opacity={0.5} fill="none" />
        {o.marks && <g opacity={1 - wash}><Drag x0={o.marks[0]} y={120} len={o.marks[1]} color={night ? '#3A3050' : '#9A7A5A'} /><Drag x0={o.marks[0] + 60} y={170} len={o.marks[1] * 0.9} color={night ? '#3A3050' : '#9A7A5A'} /></g>}
        {wash > 0 && <path d={`M-3000,${60 + wash * 200} Q0,${40 + wash * 200 + Math.sin(f / 8) * 20} 3000,${60 + wash * 200} L3000,0 L-3000,0 Z`} fill="#7EC8D8" opacity={0.5 * (1 - clamp((wash - 0.8) / 0.2))} />}
        {o.flag !== undefined && <LimpFlag x={o.flag} y={60} s={1} f={f} />}
        {(o.hulls ?? []).map((h: any, i: number) => <BeachedDhow key={i} x={h.x} y={h.y ?? 80} s={h.s ?? 0.7} dir={h.dir ?? 1} tilt={h.tilt ?? 10} seed={i + 1} hatch={h.hatch} color={night ? '#6A4A3A' : '#9C6B45'} />)}
        {o.broken !== undefined && <BrokenLamp x={o.broken} y={170} s={0.9} />}
        {rafaiOf(o, o.rafai, f, at)}
        <People who={o.who ?? []} f={f} tE={tE} />
        {(o.front ?? []).map((h: any, i: number) => <BeachedDhow key={'fr' + i} x={h.x} y={h.y ?? 420} s={h.s ?? 1.5} dir={h.dir ?? 1} tilt={h.tilt ?? 10} seed={i + 5} hatch={h.hatch} color={night ? '#5A3E32' : '#9C6B45'} />)}
        {shawlOf(o, o.shawl, f, at)}
        {rippleOf(o, o.ripple, f, at)}
      </L>
      {night && <Wash color={NIGHT} o={0.3} />}
      {dawn && <Wash color="#FF9A7A" o={0.12} mode="soft-light" />}
      {k === 'gold' && <Wash color="#FFB06A" o={0.14} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. a coral-stone lane ----------
/** o: k (night|day|dusk), who, doors ([x..]), lit (0..1 light in the vents), open (true: the lane ends, the open beach and sea beyond), blocked (x: a pale sail stands at the lane's end),
 *  near (false: no near walls), cx, cy, cw, v */
export const Lane = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const night = k === 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2300;
  const stone = night ? '#6A5E7E' : k === 'dusk' ? '#C99A7A' : '#E2C9A0';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -400, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.72 : 0.4}>
      <Sky k={skyK(k)} horizon={-200} stars={night} moon={night ? [-700, -900] : null} />
      {o.open ? <L p={0.5}><Sea k={skyK(k)} y={-180} rows={4} amp={3} speed={0.3} foam={0.2} w={3600} /><Ground y={-40} color={night ? '#5E5672' : '#E2C08A'} lip={night ? '#8A84A8' : '#F6DDA8'} />{o.litFar !== undefined && <g><Barjeel x={o.litFar} y={-40} s={0.5} tower={false} seed={9} lit={1} color="#7A6A7E" /><Glow x={o.litFar} y={-120} r={160} color="#FFC86A" o={0.5} /></g>}</L>
        : <L p={0.55}>{[-1700, -800, 300, 1300].map((x, i) => <Barjeel key={i} x={x} y={-500} s={0.9} tower seed={i * 7 + 3} color={night ? '#4A4060' : stone} />)}</L>}
      <L p={0.8}>{o.open ? <g><CoralWall x0={-2600} x1={-700} y={60} h={700} color={stone} seed={3} doors={[-1500]} lit={o.lit ?? 0.3} /><CoralWall x0={700} x1={2600} y={60} h={700} color={stone} seed={5} doors={[1400]} lit={o.lit ?? 0.3} /></g>
        : <CoralWall x0={-2600} x1={2600} y={60} h={700} color={stone} seed={o.seed ?? 3} doors={o.doors ?? [-1200, 300, 1500]} lit={o.lit ?? (night ? 0.3 : 0)} />}
        {o.blocked !== undefined && <Rafai x={o.blocked} y={60} f={f} s={0.55} walk={false} rope={0.4} flap={0.5} />}
      </L>
      <L>
        <Ground y={60} color={night ? '#4A4058' : '#D9B88A'} lip={night ? '#6A6080' : '#F2D9A8'} />
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      {o.near !== false && <L p={1.15}><NearWalls gap={o.gap ?? 1350} color={night ? '#2A2236' : '#8A6A52'} /></L>}
      {night && <Wash color={NIGHT} o={0.3} />}
      {k === 'dusk' && <Wash color="#FF8A4A" o={0.14} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. the rooftop at night ----------
/** o: k (night|dawn), who, mats (n), memory (true: a pale sail picture on the sea), lamp (x), cx, cy, cw, v */
export const Roof = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const night = k === 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2300;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <Sky k={night ? 'night' : 'dawn'} horizon={-120} stars={night} moon={night ? [900, -900] : null} />
      <L p={0.3}><Sea k={night ? 'night' : 'dawn'} y={-120} rows={3} amp={3} speed={0.3} w={3600} />{o.memory && <FarSail x={-500} y={-130} s={0.9} f={f} o={0.5 + Math.sin(f / 20) * 0.2} />}</L>
      <L p={0.6}>{[-1900, -1000, 1100, 2000].map((x, i) => <Barjeel key={i} x={x} y={-80} s={0.8} tower={i % 2 === 1} seed={i * 4 + 1} color={night ? '#4A4060' : '#C99A7A'} />)}</L>
      <L>
        <rect x={-3000} y={60} width={6000} height={1400} fill={night ? '#6A5E7E' : '#C9A07A'} />
        <Parapet y={60} color={night ? '#5A4E6E' : '#B8906A'} x0={-3000} x1={-1700} />
        <g transform="translate(950,60)"><rect x={-110} y={-700} width={220} height={700} fill={night ? '#5A4E6E' : '#C9A07A'} stroke="#2a1420" strokeWidth={6} />{[0, 1, 2].map((i) => <rect key={i} x={-80 + i * 60} y={-660} width={36} height={300} fill="#2A1E2A" />)}<rect x={-130} y={-730} width={260} height={40} fill={night ? '#7A6E8E' : '#E2C9A0'} stroke="#2a1420" strokeWidth={5} /></g>
        <rect x={-3000} y={-80} width={6000} height={150} fill={night ? '#5A4E6E' : '#B8906A'} stroke="#2a1420" strokeWidth={5} />{Array.from({ length: 40 }, (_, i) => <path key={'cr' + i} d={`M${-3000 + i * 150},-80 l0,-30 l20,-14 l20,14 l0,30 Z`} fill={night ? '#5A4E6E' : '#B8906A'} stroke="#2a1420" strokeWidth={3} />)}
        <Mats x={-200} y={160} n={o.mats ?? 3} s={0.9} />
        {o.lamp !== undefined && <g><OilLamp x={o.lamp} y={140} s={1.1} /><Glow x={o.lamp} y={-20} r={600} color="#FFB04A" o={0.35 * (0.92 + Math.sin(f / 4) * 0.06)} /></g>}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      <Wash color={night ? NIGHT : '#FF9A7A'} o={night ? 0.26 : 0.1} mode={night ? 'multiply' : 'soft-light'} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the room (lamp-lit coral room) ----------
/** o: k (night|day|dawn), who, curtain (x: a hanging curtain; Shamma stays behind it), baby (x), cry (cue: the curtain shakes), lampx, door (x: an open doorway to the night), cx, cy, cw, v */
export const Room = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2000;
  const k = o.k ?? 'night';
  const shake = o.cry ? fromCue(o, o.cry, f, at, 8) * Math.sin(f / 2) * 14 : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -360, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.7}>
        <rect x={-3000} y={-2000} width={6000} height={2060} fill={k === 'day' ? '#D9BE96' : '#8A6A6E'} />
        {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-2400 + i * 230} y={-1200 + (i % 3) * 40} width={30} height={60} rx={10} fill="#6A4A52" />)}
        <rect x={-3000} y={-1260} width={6000} height={40} fill="#4A3434" />
        {[-1500, 1500].map((x, i) => <path key={i} d={`M${x - 90},-300 L${x - 90},-560 Q${x},-660 ${x + 90},-560 L${x + 90},-300 Z`} fill="#5A4242" stroke="#2a1420" strokeWidth={4} />)}
        {o.door !== undefined && <g><path d={`M${o.door - 200},60 L${o.door - 200},-700 Q${o.door},-850 ${o.door + 200},-700 L${o.door + 200},60 Z`} fill="#141030" stroke="#2a1420" strokeWidth={6} />{[0, 1, 2].map((i) => <circle key={i} cx={o.door - 100 + i * 90} cy={-560 + (i % 2) * 60} r={5} fill="#FFF6DA" />)}</g>}
        {o.clip !== undefined && <ClipStone x={o.clip} y={-900} s={1.1} f={f} />}
      </L>
      <L>
        <rect x={-3000} y={60} width={6000} height={1400} fill="#6A4A3A" />
        <rect x={-1300} y={70} width={2600} height={120} rx={16} fill="#B8905A" stroke="#2a1420" strokeWidth={5} />
        {o.curtain !== undefined && <g transform={`translate(${o.curtain + shake},0)`}><rect x={-20} y={-1260} width={40} height={30} fill="#4A3424" /><path d={`M-600,-1240 L600,-1240 Q${560 + Math.sin(f / 30) * 20},-500 600,60 L-600,60 Q${-560 + Math.sin(f / 26) * 20},-500 -600,-1240 Z`} fill="#8A3A3A" stroke="#2a1420" strokeWidth={6} />{[-400, -150, 100, 350].map((x) => <path key={x} d={`M${x},-1240 Q${x + 20},-600 ${x},60`} stroke="#6A2A2A" strokeWidth={8} fill="none" />)}<path d="M-600,-300 L600,-300" stroke="#D9A441" strokeWidth={14} strokeDasharray="30 16" /></g>}
        <OilLamp x={o.lampx ?? 0} y={150} s={1.2} /><Glow x={o.lampx ?? 0} y={-40} r={850} color="#FFB04A" o={0.42 * (0.92 + Math.sin(f / 4) * 0.06)} />
        {o.baby !== undefined && <Baby x={o.baby} y={140} s={0.9} f={f} cry={o.babycry ? fromCue(o, o.babycry, f, at, 10) : 0} />}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      <Wash color="#1A1030" o={k === 'day' ? 0.06 : 0.18} />
      {k === 'dawn' && <Wash color="#FF9A7A" o={0.12} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. the open sea (departure, the pearl banks, the return) ----------
/** o: k (day|night|gold|dawn), boat (true: one big pearling dhow close, with its crew), crew (who on the deck), sails ([{x, y, s, dx, dir, at}] dhows; at: cue to appear),
 *  rafai {...}, fall {at, x} (something black falls onto the deck), shore (true: people on the near shore), cx, cy, cw, v */
export const SeaK = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'day';
  const night = k === 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2400;
  const fallT = o.fall ? E.in(fromCue(o, o.fall.at, f, at, 26)) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.7 : 0.38}>
      <Sky k={skyK(k)} horizon={-150} stars={night} moon={night ? [-800, -880] : null} sun={k === 'day' ? [900, -800, 80] : null} />
      <L p={0.6}><Sea k={skyK(k)} y={-150} rows={5} amp={night ? 3 : 10} speed={night ? 0.3 : 1} w={4200} />
        {(o.sails ?? []).map((d: any, i: number) => { const ap = d.at ? clamp(fromCue(o, d.at, f, at, 30)) : 1; return ap > 0 ? <g key={i} opacity={ap}><Dhow x={(d.x ?? 0) + (d.dx ?? 0) * f} y={d.y ?? -120} s={d.s ?? 0.5} f={f} seed={i + 1} dir={d.dir ?? 1} crew={2} /></g> : null; })}
      </L>
      <L>
        {o.boat && <g transform={`translate(${o.bx ?? 0},120) scale(2.2)`}><Dhow x={0} y={0} f={f} seed={3} crew={0} /></g>}
        {rafaiOf(o, o.rafai, f, at)}
        <People who={o.crew ?? []} f={f} tE={tE} s={o.cs ?? 0.8} />
        {o.fall && fallT > 0 && <Shayla x={o.fall.x ?? 200} y={lerp(-1300, -40, fallT)} s={0.55} rot={lerp(-30, 4, fallT)} f={f} fly={1 - fallT} />}
        {o.shore && <g><Ground y={180} color="#E2C08A" lip="#F6DDA8" /><People who={o.who ?? []} f={f} tE={tE} /></g>}
      </L>
      {night && <Wash color={NIGHT} o={0.3} />}
      {k === 'gold' && <Wash color="#FFB06A" o={0.14} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. close-ups ----------
/** o.kind: shawl (worn black shawl, fold true for folded), bundle (open: cue, shawl inside), lamp (the broken lantern in the sand), baby (cry: cue), scale (tip: cue),
 *  clip (nose clip and stone on a nail), book (encyclopedia, + Silhouettes; hi: cue to pick out the sail), case (museum case), cal (mark: cue, baby), phone, chest (open: cue),
 *  quran (a closed book on a wooden stand, a hand raised), rope (the rope whirling big against the night), limbs (the limbs scratching the sand by the hull), hull (wooden planks, the rope sliding),
 *  face (Maryam's face close, eyes shut, whispering), cx, v */
export const KProp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.kind ?? 'shawl';
  const night = ['rope', 'limbs', 'hull', 'face', 'lamp'].includes(k) && o.k !== 'day';
  const tA = (w: any, d = 30) => (w === undefined ? 1 : fromCue(o, w, f, at, d));
  const bg = o.bg ?? (night ? '#141024' : k === 'shawl' || k === 'bundle' ? '#7A6670' : '#2A1E2A');
  const tE = at(tw(o.n, o.w, 0.35));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -350, w: o.cw ?? 1700, h: (o.cw ?? 1700) * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill={bg} />
      <Glow x={0} y={-350} r={900} color={night ? '#BFD0FF' : '#FFB04A'} o={0.16 + Math.sin(f / 10) * 0.03} />
      <L>
        {k === 'shawl' && <Shayla x={0} y={-350} s={1.6} f={f} fly={o.fly ?? 0.2} fold={o.fold} rot={o.rot ?? 0} />}
        {k === 'bundle' && <g><rect x={-3000} y={0} width={6000} height={1400} fill="#6A4A3A" /><Bundle x={0} y={40} s={1.6} open={E.inOut(tA(o.open, 30))} />{tA(o.open, 30) > 0.6 && <Shayla x={0} y={-160 - tA(o.open, 40) * 200} s={1.5} f={f} fly={0.15} o={clamp((tA(o.open, 40) - 0.6) / 0.3)} />}</g>}
        {k === 'lamp' && <g><rect x={-3000} y={0} width={6000} height={1400} fill={o.k === 'day' ? '#E2C08A' : '#5E5672'} /><BrokenLamp x={0} y={40} s={2} />{o.marks && <Drag x0={-1400} y={160} len={2600} color="#9A7A5A" />}</g>}
        {k === 'baby' && <g><rect x={-1400} y={-200} width={2800} height={240} rx={30} fill="#B8905A" stroke="#2a1420" strokeWidth={6} /><Baby x={100} y={-140} s={1.8} f={f} cry={o.cry ? tA(o.cry, 8) : 0} /></g>}
        {k === 'scale' && <g><Scale x={-300} y={150} s={1.1} tip={E.inOut(tA(o.tip, 40))} f={f} /><g transform={`translate(600,${-700 + E.inOut(tA(o.tip, 40)) * 500})`}><path d="M0,0 L0,300 M-60,240 L0,320 L60,240" stroke="#C8102E" strokeWidth={30} fill="none" strokeLinecap="round" /></g></g>}
        {k === 'clip' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#8A6A6E" /><ClipStone x={0} y={-800} s={1.7} f={f} /></g>}
        {k === 'book' && <g><Book x={-600} y={-300} s={1.05} rot={-6} /><Silhouettes y={0} f={f} hi={o.hi ? (tA(o.hi, 10) > 0.5 ? 2 : -1) : -1} n={5} /></g>}
        {k === 'case' && <g><rect x={-3000} y={60} width={6000} height={1400} fill="#3A2E2A" /><MuseumCase x={0} y={60} s={1.05} f={f} /></g>}
        {k === 'cal' && <CalPage x={0} y={-330} s={0.9} mark={E.inOut(tA(o.mark, 30))} baby={o.baby} rot={Math.sin(f / 30) * 2} />}
        {k === 'phone' && <Phone x={0} y={-350} s={1.6} f={f} rot={-8 + Math.sin(f / 20) * 3} />}
        {k === 'chest' && <g><rect x={-3000} y={60} width={6000} height={1400} fill="#6A5A4A" /><Chest x={0} y={60} s={2.4} f={f} />{tA(o.open, 30) > 0.3 && <Shayla x={0} y={-460 - tA(o.open, 40) * 120} s={1} f={f} fly={0.1} o={clamp((tA(o.open, 40) - 0.3) / 0.4)} />}</g>}
        {k === 'quran' && <g><rect x={-3000} y={60} width={6000} height={1400} fill="#4A3434" /><g transform="translate(-300,60)"><path d="M-240,0 L240,-360 M240,0 L-240,-360" stroke="#7A4A2E" strokeWidth={40} strokeLinecap="round" /><path d="M-260,-380 L0,-300 L260,-380 L260,-420 L0,-340 L-260,-420 Z" fill="#2E5A3A" stroke="#2a1420" strokeWidth={8} /><path d="M-240,-410 L0,-340 L240,-410" stroke="#C9A441" strokeWidth={8} fill="none" /></g>
          <g transform={`translate(600,${-200 + Math.sin(f / 10) * 10})`}><path d="M-80,300 L-80,0 Q-80,-60 -40,-60 L-40,-260 Q-20,-300 0,-260 L0,-80 L20,-300 Q40,-330 60,-300 L50,-80 L80,-260 Q100,-290 120,-260 L100,-40 Q130,40 80,300 Z" fill="#B87D55" stroke="#2a1420" strokeWidth={8} /></g></g>}
        {k === 'rope' && <g><Rafai x={-270} y={954} f={f} s={1.2} rope={1} flap={0.6} /></g>}
        {k === 'limbs' && <g><rect x={-3000} y={60} width={6000} height={1400} fill="#5E5672" /><BeachedDhow x={-900} y={160} s={1.4} tilt={10} color="#5A3E32" /><g transform="translate(700,60)">{[0, 1, 2].map((i) => { const ph = Math.sin(f / 6 + i * 2); return <path key={i} d={`M${-300 + i * 220},-1400 L${-200 + i * 220 + ph * 40},-500 L${-260 + i * 200 + ph * 80},${-Math.max(0, ph) * 40}`} stroke="#7E86A0" strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })}{[0, 1, 2].map((i) => <path key={'s' + i} d={`M${-320 + i * 200},10 l120,${20 + i * 6}`} stroke="#3A3050" strokeWidth={8} opacity={0.7} />)}</g></g>}
        {k === 'hull' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#5A3E32" />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-3000} y={-1300 + i * 170} width={6000} height={150} fill={i % 2 ? '#6A4A3A' : '#5E4234'} stroke="#2a1420" strokeWidth={5} />)}{Array.from({ length: 12 }, (_, i) => <circle key={'n' + i} cx={-2000 + i * 360} cy={-1230 + (i % 3) * 170} r={10} fill="#2A1E1A" />)}
          <path d={`M${-1600 + ((f * 14) % 3200)},-1600 Q${-1200 + ((f * 14) % 3200)},-700 ${-1500 + ((f * 14) % 3200)},300`} stroke="#B89A6A" strokeWidth={22} fill="none" strokeLinecap="round" /></g>}
        {k === 'face' && <People who={[[o.who ?? 'maryamb', o.act ?? 'recite', 0, 360, 1.7]]} f={f} tE={tE} />}
      </L>
      {night && <Wash color={NIGHT} o={0.22} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. the legend as a storybook picture ----------
/** o.kind: stride (the sail strides out of the sea onto the sand), hover (the sail hovers over rooftops, sickness motes), storm (a dhow in waves under the sail),
 *  guard (a pale sail outline standing over the houses like a guard), join (a sea picture and a house picture joining), granny (a grandmother tells two children by a lamp),
 *  woman (a woman with a lantern in a lane, the sail's shadow behind), divers (divers telling tales on a deck under stars) */
export const Story = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'stride';
  const app = clamp((f - tE) / 40);
  return (
    <Scene cam={move(f, len, { x: 0, y: -400, w: 2100, h: 1180 }, o.v ?? 0)} vignette={0.66}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#1A1220" />
      <L p={0.5}><Sky k="night" horizon={-150} stars moon={[-800, -860]} /></L>
      {(k === 'stride' || k === 'storm') && <L p={0.7}><Sea k={k === 'storm' ? 'storm' : 'night'} y={-150} rows={5} amp={k === 'storm' ? 26 : 4} speed={k === 'storm' ? 2 : 0.4} w={4200} /></L>}
      <L>
        {k === 'stride' && <g><Ground y={120} color="#5E5672" lip="#8A84A8" /><Rafai x={lerp(-900, 300, E.inOut(clamp(f / Math.max(1, len))))} y={lerp(-60, 120, clamp(f / Math.max(1, len) * 1.5))} f={f} s={0.62} walk rope={0.5} flap={0.5} /></g>}
        {k === 'storm' && <g><g transform={`rotate(${Math.sin(f / 8) * 10} 0 0)`}><Dhow x={-300} y={-60} s={1.1} f={f} seed={2} crew={3} /></g><Rafai x={500} y={-60} f={f} s={0.7} rope={0.7} flap={0.8} o={0.85} /></g>}
        {k === 'hover' && <g><Ground y={60} color="#3A3050" lip="#5A5070" />{[-1500, -700, 100, 900, 1600].map((x, i) => <Barjeel key={i} x={x} y={60} s={1} tower={i % 2 === 0} seed={i * 3 + 1} color="#5A4E6E" />)}<Rafai x={0} y={-700 + Math.sin(f / 20) * 30} f={f} s={0.45} flap={0.6} o={0.9} /><Motes o={0.5} n={30} color="#B8E0A0" up={false} /></g>}
        {k === 'guard' && <g><Ground y={60} color="#3A3050" lip="#5A5070" />{[-1500, -700, 100, 900, 1600].map((x, i) => <Barjeel key={i} x={x} y={60} s={1} tower={i % 2 === 1} seed={i * 5 + 2} lit={0.8} color="#5A4E6E" />)}<g opacity={0.5 * app + 0.15}><Rafai x={0} y={60} f={f} s={1.1} flap={0.2} o={0.6} /></g></g>}
        {k === 'join' && <g><g transform={`translate(${lerp(-1300, -480, E.inOut(app))},0)`}><rect x={-450} y={-800} width={900} height={760} fill="#1E3A5A" stroke="#F2E6CC" strokeWidth={14} /><Dhow x={0} y={-200} s={0.7} f={f} crew={2} /></g><g transform={`translate(${lerp(1300, 480, E.inOut(app))},0)`}><rect x={-450} y={-800} width={900} height={760} fill="#5A3A2E" stroke="#F2E6CC" strokeWidth={14} /><Barjeel x={0} y={-60} s={1.1} seed={4} lit={1} /></g>{app > 0.8 && <Rafai x={0} y={-60} f={f} s={0.55} o={clamp((app - 0.8) / 0.2)} flap={0.4} />}</g>}
        {k === 'granny' && <g><rect x={-3000} y={60} width={6000} height={1400} fill="#4A3434" /><OilLamp x={0} y={140} s={1.2} /><Glow x={0} y={-60} r={800} color="#FFB04A" o={0.4} /><People who={[['hamda', 'warn', -450], ['k2', 'scared', 350], ['k3', 'listen', 650]]} f={f} tE={tE} /></g>}
        {k === 'woman' && <g><Ground y={60} color="#4A4058" lip="#6A6080" /><CoralWall x0={-2600} x1={2600} y={60} h={700} color="#6A5E7E" seed={7} doors={[-1100, 1300]} lit={0.2} /><g opacity={0.6}><path d="M400,-1000 L900,-1500 Q850,-1100 820,-600 Z" fill="#0E0A16" /></g><People who={[['w1', 'walk+L', -300]]} f={f} tE={tE} /></g>}
        {k === 'divers' && <g><g transform="translate(0,120) scale(2.2)"><Dhow x={0} y={0} f={f} seed={5} crew={0} /></g><People who={[['m1', 'tell', -400, -60], ['m2', 'listen', -80, -60], ['m3', 'scared', 260, -60]]} f={f} tE={tE} s={0.8} /></g>}
      </L>
      <Wash color="#140A1A" o={0.22} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. maps ----------
/** o: pins (names), banks (cue: draw the line from Sharjah out to the pearl banks), mcx, mcy, mw, v */
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const pins: Record<string, number> = {};
  (o.pins ?? ['sharjah']).forEach((k: string, i: number) => { pins[k] = clamp((f - i * 8) / 12); });
  const S = pinXY('sharjah'), B: [number, number] = [-80, -420];
  const bt = o.banks ? E.inOut(fromCue(o, o.banks, f, at, 40)) : 0;
  const mw = o.mw ?? 2600;
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? 300, y: o.mcy ?? -200, w: mw, h: mw * 0.5625 }, o.v ?? 2)} vignette={0.4}>
      <L><GulfMap f={f} pins={pins} />
        {bt > 0 && <g><path d={`M${S[0]},${S[1]} Q${(S[0] + B[0]) / 2},${S[1] - 300} ${lerp(S[0], B[0], bt)},${lerp(S[1], B[1], bt)}`} stroke="#FFF4DC" strokeWidth={12} strokeDasharray="30 20" fill="none" /><g opacity={clamp((bt - 0.8) / 0.2)}><circle cx={B[0]} cy={B[1]} r={40} fill="#F6F0E6" stroke="#2a1420" strokeWidth={6} /><circle cx={B[0] - 50} cy={B[1] + 30} r={22} fill="#F6F0E6" stroke="#2a1420" strokeWidth={4} /></g></g>}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. dark cards ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#140E1C'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#22182C" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#BFD0FF'} o={0.12 + Math.sin(f / 20) * 0.04} /></L>
      {o.sail && <L><Rafai x={620} y={360} f={f} s={0.62} flap={0.4} o={0.9} /></L>}
      {o.ar && <L><text x={0} y={-260} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={200} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar}</text></L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#FFC86A" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      <Motes o={0.4} n={16} color="#DCE6FF" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -450, w: 2200, h: 1240 }, 0)} vignette={0.65}>
      <Sky k="night" horizon={-150} stars moon={[-850, -900]} />
      <L p={0.5}><Sea k="night" y={-150} rows={5} amp={3} speed={0.3} w={4200} /></L>
      <L><Ground y={120} color="#5E5672" lip="#8A84A8" /><BeachedDhow x={-1000} y={220} s={0.9} tilt={14} color="#5A3E32" /><Rafai x={650} y={-40 + clamp(f / 60) * 60} f={f} s={0.62} rise={0.5 + clamp(f / 50) * 0.5} rope={0.6} flap={0.5} /></L>
      <Wash color="#140A1A" o={0.28} />
      <L><text x={0} y={-760} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={190} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'خطّاف رفّاي'}</text>
        <text x={0} y={-630} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={76} fill="#DCE6FF" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={8}>{o.en ?? 'KHATTAF RAFAI'}</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 11. today ----------
/** o.kind: corniche (lit corniche at night, towers, lamps, railing, calm water; who walks), heart (restored coral houses and wind towers, visitors), home (a lit modern room);
 *  who, far (x: a far pale sail on the water), cx, cw, v */
export const Modern = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.kind ?? 'corniche';
  const tE = at(tw(o.n, o.w, 0.3));
  const cw = o.cw ?? 2300;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -400, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.5}>
      <Sky k={k === 'heart' ? 'dusk' : 'night'} horizon={-150} stars={k === 'corniche'} />
      {k === 'corniche' && <g><L p={0.35}><Skyline y={-300} color="#3A3458" lit={0.9} seed={7} /></L>
        <L p={0.6}><Sea k="night" y={-200} rows={4} amp={3} speed={0.3} w={4200} />{o.far !== undefined && <FarSail x={o.far} y={-200} s={0.6} f={f} o={0.7} />}</L>
        <L><Ground y={60} color="#7A7488" lip="#A8A2B8" /><Railing y={60} />{Array.from({ length: 6 }, (_, i) => <HLamp key={i} x={-2600 + i * 1000} y={60} s={0.8} />)}<People who={o.who ?? []} f={f} tE={tE} /></L></g>}
      {k === 'heart' && <g><L p={0.6}>{[-1800, -900, 0, 900, 1800].map((x, i) => <Barjeel key={i} x={x} y={-60} s={1.1} tower={i % 2 === 0} seed={i * 5 + 3} lit={0.8} color="#E2C9A0" />)}</L>
        <L><Ground y={60} color="#D9B88A" lip="#F2D9A8" />{[-1200, 1200].map((x, i) => <HLamp key={i} x={x} y={60} s={0.7} />)}<People who={o.who ?? []} f={f} tE={tE} /></L></g>}
      {k === 'home' && <g><L p={0.7}><rect x={-3000} y={-2000} width={6000} height={2060} fill="#5A5470" /><rect x={-1400} y={-900} width={800} height={600} fill="#1A1A30" stroke="#2a1420" strokeWidth={8} />{[-1300, -1100, -900].map((x, i) => <Glow key={i} x={x} y={-600} r={30} color="#FFD98A" o={0.7} />)}</L>
        <L><rect x={-3000} y={60} width={6000} height={1400} fill="#6A5A4A" /><rect x={-900} y={-260} width={1700} height={300} rx={40} fill="#8A3A3A" stroke="#2a1420" strokeWidth={5} />{o.shawl !== undefined && <Shayla x={o.shawl} y={-330} s={0.6} f={f} fly={0.1} />}<People who={o.who ?? []} f={f} tE={tE} /><Glow x={800} y={-300} r={700} color="#FFD98A" o={0.2} /></L></g>}
      <Wash color={NIGHT} o={k === 'heart' ? 0.05 : k === 'home' ? 0.1 : 0.2} />
      {k === 'heart' && <Wash color="#FF8A4A" o={0.12} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};
