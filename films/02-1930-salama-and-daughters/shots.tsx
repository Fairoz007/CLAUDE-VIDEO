// Salama and her Daughters: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; the sea breathes, lanterns swing, the whirlpool turns. Events land on a cue word.
import React from 'react';
import { E, clamp, kfPose, lerp } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Motes, Sky, Sea, Gull, Palm } from '../engine/nature';
import { Ground, OilLamp } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Dhow, LN } from './gulfkit';
import { Boat, GulfMap, pinXY } from './darakit';
import { KLamp } from './dukit';
import { Boom, Chart, Compass, Currents, DECK_Y, DateFruit, Hut, Isle, Khiris, LogPage, MotorBoat, Paper, Sacks, Tanker, Teak, Throw, Whirl, lookOf } from './slkit';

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
    [{ ...c, y: c.y + c.h * 0.22, w: c.w * 0.9, h: c.h * 0.9 }, { ...c, y: c.y - c.h * 0.22, w: c.w * 0.95, h: c.h * 0.95 }],
  ][v % 5];
  return camAt(f, [[0, k[0]], [len + 4, k[1], E.soft]]);
};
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
type Who = [string | number, string, number, number?, number?]; // [cast key | 's1' sailor | 'g1' girl | 'p1' porter | 't1' townsman, act, x, y, scale]
const act = (f: number, a: string, i: number, tE: number) => {
  const sway = { headTilt: Math.sin(f / 22 + i) * 4 };
  switch (a) {
    case 'talk': return { ...EMO.warm, ...sway, talk: 1, ...(i % 2 ? G.chest : G.point) };
    case 'tell': return { ...EMO.determined, ...sway, talk: 1, ...kfPose(f, [[0, G.raise], [30, G.point], [60, G.chest], [90, G.raise]]) };
    case 'warn': return { ...EMO.worried, ...sway, talk: 1, ...G.pointUp, browIn: 6 };
    case 'shout': return { ...EMO.scared, open: 0.8, talk: 1, lhx: -60, lhy: -230, rhx: 200, rhy: -560 + Math.sin(f / 5) * 14, headTilt: -10 };
    case 'angry': return { ...EMO.determined, browIn: 12, smile: 0, talk: 1, open: 0.5, ...G.point, headTilt: Math.sin(f / 6) * 6 };
    case 'scheme': return { ...EMO.neutral, smile: 0.1, lids: 0.5, browIn: 8, eyeX: 6, ...G.chin, headTilt: 8 };
    case 'listen': return { ...EMO.worried, headTilt: 8 + Math.sin(f / 30) * 3, eyeX: 4, ...G.chin };
    case 'scared': return { ...EMO.scared, ...sway, tremble: 1, ...G.protect };
    case 'shield': return { ...EMO.scared, tremble: 0.4, lhx: -200, lhy: -300, rhx: -140, rhy: -260, eyeX: 6, headTilt: 6 };
    case 'stand': return { ...EMO.determined, browIn: 6, talk: 1, ...G.reach, rhx: 230, rhy: -420, headTilt: -4 };
    case 'shock': return { ...kfPose(f, [[0, EMO.worried], [Math.max(1, tE), EMO.shocked]]), ...sway, ...G.face };
    case 'laugh': return { ...EMO.happy, open: 0.7 + Math.sin(f / 4) * 0.2, ...G.belly, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'mock': return { ...EMO.happy, open: 0.4 + Math.sin(f / 5) * 0.2, talk: 1, lhx: -60, lhy: -220, rhx: 170, rhy: -380 + Math.sin(f / 5) * 30, headTilt: Math.sin(f / 6) * 8 };
    case 'no': return { ...EMO.determined, browIn: 8, smile: 0, talk: 1, lhx: -60, lhy: -220, rhx: 200 + Math.sin(f / 4) * 60, rhy: -330, headTilt: Math.sin(f / 5) * 10 };
    case 'proud': return { ...EMO.proud, ...sway, talk: 1, ...G.hips, headTilt: -6 + Math.sin(f / 20) * 3 };
    case 'point': return { ...EMO.shocked, ...G.reach, rhx: 230, rhy: -430, eyeX: 6, headTilt: -4 };
    case 'stare': return { ...EMO.neutral, wide: 1.2, smile: 0, eyeX: 3, headTilt: Math.sin(f / 50) * 2, ...G.behind };
    case 'down': return { ...EMO.worried, eyeY: 9, headTilt: 16 + Math.sin(f / 30) * 3, ...G.behind };
    case 'look': return { ...EMO.worried, turn: 0.5, eyeX: 6, headTilt: Math.sin(f / 30) * 4, ...G.behind };
    case 'lookup': return { ...EMO.scared, wide: 1.25, eyeY: -10, headTilt: -16 + Math.sin(f / 9) * 2, tremble: 0.4, ...G.protect };
    case 'sky': return { ...EMO.neutral, smile: 0, eyeY: -10, eyeX: 4, headTilt: -14 + Math.sin(f / 30) * 3, lhx: -60, lhy: -220, rhx: 100, rhy: -560 };
    case 'pray': return { ...EMO.tender, talk: 1, lhx: -60, lhy: -420, rhx: 60, rhy: -420, eyeY: -6, headTilt: -10 };
    case 'cling': return { ...EMO.scared, tremble: 0.6, lean: -8, lhx: 120, lhy: -520, rhx: 170, rhy: -540, eyeX: 6, headTilt: 6 + Math.sin(f / 4) * 4 };
    case 'row': { const r = Math.sin(f / 6 + i); return { ...EMO.determined, browIn: 6, lean: 14 + r * 12, lhx: 120 + r * 80, lhy: -300, rhx: 170 + r * 80, rhy: -310, eyeY: 4, headTilt: 8 }; }
    case 'tiller': return { ...EMO.determined, browIn: 8, lean: -10 + Math.sin(f / 7) * 6, lhx: -180, lhy: -300, rhx: -150, rhy: -310, eyeX: 6, headTilt: Math.sin(f / 9) * 4, tremble: 0.2 };
    case 'chart': return { ...EMO.proud, talk: 1, lean: 10, lhx: 100, lhy: -280, rhx: 200, rhy: -300 + Math.sin(f / 8) * 10, eyeY: 6, headTilt: 10 };
    case 'compass': return { ...EMO.neutral, smile: 0.3, lhx: 80, lhy: -300, rhx: 140, rhy: -310, eyeY: 8, headTilt: 14 };
    case 'carry': return { ...EMO.determined, lean: 6, lhx: 40, lhy: -470, rhx: 120, rhy: -480 + Math.sin(f / 8) * 8, headTilt: 6 };
    case 'load': return { ...EMO.determined, lean: 12, lhx: 120, lhy: -380 + Math.sin(f / 8) * 20, rhx: 200, rhy: -390 - Math.sin(f / 8) * 20, headTilt: 6 };
    case 'give': return { ...EMO.tender, lean: 10, lhx: 120, lhy: -300, rhx: 200, rhy: -310, eyeX: 5, headTilt: 10 };
    case 'take': return { ...EMO.happy, lean: 6, lhx: 140, lhy: -300, rhx: 200, rhy: -300, eyeY: 4, headTilt: 6 };
    case 'chest': return { ...EMO.worried, lhx: 40, lhy: -340, rhx: 80, rhy: -350, eyeY: 4, headTilt: 8 };
    case 'open': return { ...EMO.scared, tremble: 0.5, lhx: 60, lhy: -300, rhx: 140, rhy: -310 + Math.sin(f / 3) * 6, eyeY: 9, headTilt: 16 };
    case 'throw': { const k = (f % 40) / 40; return { ...EMO.determined, talk: 1, open: 0.1, lean: 8, lhx: -40, lhy: -300, rhx: lerp(80, 260, Math.sin(k * Math.PI)), rhy: lerp(-300, -470, Math.sin(k * Math.PI)), eyeX: 6, eyeY: 4, headTilt: 6 }; }
    case 'whisper': return { ...EMO.tender, talk: 1, open: 0.1 + Math.abs(Math.sin(f / 5)) * 0.1, lhx: -40, lhy: -330, rhx: 60, rhy: -340, eyeY: 6, headTilt: 12 };
    case 'write': return { ...EMO.neutral, smile: 0, lean: 14, lhx: 60, lhy: -260, rhx: 160 + Math.sin(f / 4) * 20, rhy: -270, eyeY: 9, headTilt: 18 };
    case 'count': return { ...EMO.worried, talk: 1, lhx: 40, lhy: -300, rhx: 120, rhy: -310 + Math.sin(f / 5) * 10, eyeY: 6, headTilt: 10 };
    case 'mend': return { ...EMO.warm, lean: 10, lhx: 40, lhy: -240, rhx: 120 + Math.sin(f / 6) * 30, rhy: -260, eyeY: 8, headTilt: 12 };
    case 'sit': return { ...EMO.neutral, wide: 1.1, smile: 0, eyeX: 2, headTilt: Math.sin(f / 50) * 2, ...G.clasp };
    case 'nod': return { ...EMO.warm, headTilt: Math.sin(f / 8) * 8, ...G.chin };
    case 'smile': return { ...EMO.warm, smile: 0.6, headTilt: 6 + Math.sin(f / 30) * 3, ...G.clasp };
    case 'ask': return { ...EMO.worried, talk: 1, ...G.clasp, headTilt: 10, eyeX: 5 };
    case 'cheer': return { ...EMO.happy, ...G.cheer, open: 0.5, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'idle': return { ...EMO.neutral, ...sway, ...G.behind };
    case 'shrug': return { ...EMO.warm, shrug: 1, talk: 1, ...G.chest };
    case 'grim': return { ...EMO.grieving, lids: 0.4, smile: 0, eyeY: 6, headTilt: 8 + Math.sin(f / 40) * 3, ...G.clasp };
    case 'afraid': return { ...EMO.scared, wide: 1.3, smile: 0, tremble: 0.3, eyeX: 4, headTilt: Math.sin(f / 8) * 3, ...G.behind };
    case 'drive': return { ...EMO.neutral, smile: 0.2, eyeX: 4, lhx: -160, lhy: -300, rhx: -120, rhy: -300 + Math.sin(f / 30) * 4, headTilt: Math.sin(f / 50) * 2 };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
/** people; acts 'walk' 'walkl' (walk right / left), 'run'; add '+L' to carry a lit lantern, '+K' to hold a date bag, '+D' a date sack on the shoulder */
export const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
  <g>{who.map(([c, a0, x, y, sc], i) => {
    const m = a0.match(/\+([LKD])$/); const extra = m ? m[1] : '';
    const a = a0.replace(/\+[LKD]$/, '');
    const look = lookOf(c), ks = (look.child ? 0.74 : 1) * s * (sc ?? 1), yy = y ?? 60;
    let px = x, pose: any;
    if (a === 'run' || a === 'runl') {
      const dir = a === 'runl' ? -1 : 1; const r = run(f + i * 7, { dir, cps: 1.4 });
      px = x + clamp(r.dx / 1500, -0.3, 0.3) * 1500; pose = { ...EMO.scared, ...r.pose };
    } else {
      const isWalk = a === 'walk' || a === 'walkl';
      const wk = isWalk ? walk(f + i * 9, { dir: a === 'walkl' ? -1 : 1, cps: 1.0 }) : null;
      const base = act(f, wk ? 'look' : a, i, tE);
      px = x + (wk ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 : Math.sin(f / 40 + i) * 10);
      pose = wk ? { ...base, ...wk.pose } : base;
    }
    if (extra === 'L') pose = { ...pose, rhx: 170, rhy: -330 };
    if (extra === 'K') pose = { ...pose, rhx: 150, rhy: -300 };
    if (extra === 'D') pose = { ...pose, rhx: 90, rhy: -520, lhx: 40, lhy: -500 };
    const hx = px + (pose.rhx ?? 150) * ks, hy = yy + ((pose.rhy ?? -300) + 20) * ks;
    return <g key={i}><Puppet look={look} pose={pose} x={px} y={yy} s={ks} frame={f + i * 5} />
      {extra === 'L' && <KLamp x={hx} y={hy + 160 * ks} s={0.9 * ks} on={1} swing={Math.sin(f / 5 + i) * 8} f={f} />}
      {extra === 'K' && <Khiris x={hx} y={hy + 90 * ks} s={0.42 * ks} f={f} />}
      {extra === 'D' && <Khiris x={hx - 40 * ks} y={hy + 40 * ks} s={0.9 * ks} f={f} rot={-12} />}
    </g>;
  })}</g>
);
const NIGHT = '#141038';
const skyK = (k: string) => (k === 'night' ? 'night' : k === 'dawn' ? 'dawn' : k === 'dusk' ? 'dusk' : k === 'gold' ? 'gold' : k === 'storm' ? 'storm' : 'morning') as any;
const grade = (k: string) => k === 'night' ? <Wash color={NIGHT} o={0.32} /> : k === 'dusk' ? <Wash color="#FF7A4A" o={0.16} mode="soft-light" /> : k === 'dawn' ? <Wash color="#FF9AB0" o={0.14} mode="soft-light" /> : k === 'gold' ? <Wash color="#FFB06A" o={0.14} mode="soft-light" /> : null;
/** grey Musandam ridges on the horizon */
const Ridges: React.FC<{ y: number; dark?: number; x0?: number; x1?: number; seed?: number }> = ({ y, dark = 0, x0 = -3200, x1 = 3200, seed = 2 }) => {
  const pts: string[] = []; const n = 22;
  for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; const h = 160 + Math.abs(Math.sin(i * 1.7 + seed)) * 260 + (i % 3) * 40; pts.push(`L${x},${y - h}`); }
  const c = dark ? '#2A2440' : '#8A8498';
  return <g><path d={`M${x0},${y} ${pts.join(' ')} L${x1},${y} Z`} fill={c} stroke={LN} strokeWidth={5} opacity={0.9} /><path d={`M${x0},${y} ${pts.join(' ')}`} stroke={dark ? '#4A4468' : '#B8B2C4'} strokeWidth={6} fill="none" opacity={0.6} /></g>;
};

// ---------- 1. the open sea (wide) ----------
/** o: k (night|dusk|dawn|day|gold), ship {x, y, s, sail, low, lamp, bags, cargo, spin (cue/number: the ship turns round), dx (drift per frame), rock},
 *  isle {x, y, s, face, foam, light, flash}, whirl {x, y, r, spin, at}, ridges (y), sails ([{x, y, s, dx, dir}] small dhows), thr {x0,y0,x1,y1,at},
 *  current (true: water streaks running past), calm, cx, cy, cw, v */
export const SeaS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'day';
  const night = k === 'night';
  const cw = o.cw ?? 2600;
  const calm = o.calm ?? (night || k === 'dusk');
  const sh = o.ship;
  const spinT = sh?.spin !== undefined ? fromCue(o, sh.spin, f, at, 1) : 0;
  const ang = spinT > 0 ? (f - (typeof sh.spin === 'string' ? at(tw(o.n, sh.spin, 0.45)) : 0)) * (sh.rate ?? 0.07) : 0;
  const wh = o.whirl;
  const whT = wh ? (wh.at ? clamp(fromCue(o, wh.at, f, at, 40)) : 1) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.72 : 0.4} shake={o.shake ? Math.sin(f / 2) * 4 : 0}>
      <Sky k={skyK(k)} horizon={-200} stars={night} moon={night && o.moon !== false ? [o.mx ?? -900, -900] : null} sun={k === 'day' ? [900, -820, 80] : k === 'dusk' ? [-200, -260, 120] : k === 'dawn' ? [-900, -240, 110] : null} />
      {night && <Glow x={o.mx ?? -900} y={-860} r={600} color="#BFD0FF" o={0.1} />}
      {o.ridges !== undefined && <L p={0.3}><Ridges y={-200} dark={night ? 1 : 0} /></L>}
      <L p={0.55}><Sea k={skyK(k)} y={-200} rows={6} amp={calm ? 3 : 10} speed={calm ? 0.3 : 1} foam={calm ? 0.2 : 0.6} w={4600} />
        {(o.sails ?? []).map((d: any, i: number) => <Dhow key={i} x={(d.x ?? 0) + (d.dx ?? 0) * f} y={d.y ?? -160} s={d.s ?? 0.35} f={f} seed={i + 2} dir={d.dir ?? -1} crew={2} />)}
      </L>
      <L p={0.8}>
        {o.isle && <Isle x={o.isle.x ?? 900} y={o.isle.y ?? -170} s={o.isle.s ?? 0.6} f={f} face={val(o, o.isle.face, f, at, 0)} foam={o.isle.foam ?? 0.6} dark={night ? 1 : k === 'dusk' ? 0.4 : 0} light={o.isle.light} flash={val(o, o.isle.flash, f, at, 0)} gold={k === 'dawn' || k === 'gold' ? 1 : 0} rocks={o.isle.rocks ?? 3} />}
        {o.current && Array.from({ length: 10 }, (_, i) => { const yy = -100 + i * 60, xx = ((f * (8 + i) + i * 400) % 5000) - 2500; return <path key={i} d={`M${xx},${yy} l300,${-10 + (i % 3) * 6}`} stroke={night ? '#6A7AB0' : '#E0F6FA'} strokeWidth={6} opacity={0.5} strokeLinecap="round" />; })}
      </L>
      <L>
        {wh && whT > 0 && <Whirl x={wh.x ?? 0} y={wh.y ?? 160} r={wh.r ?? 1100} f={f} spin={val(o, wh.spin, f, at, 1) * whT} night={night} />}
        {sh && <g transform={`translate(${(sh.x ?? 0) + (sh.dx ?? 0) * f},0)`}><g transform={`scale(${spinT > 0 ? Math.cos(ang) : 1},1)`}><Boom x={0} y={sh.y ?? 140} s={sh.s ?? 0.55} f={f} dir={sh.dir ?? 1} sail={val(o, sh.sail, f, at, 1)} low={sh.low ?? 0} lamp={sh.lamp ?? (night ? 1 : 0)} bags={sh.bags ?? 0} cargo={sh.cargo} dark={night ? 0.7 : 0} rock={val(o, sh.rock, f, at, 0) + (spinT > 0 ? Math.sin(f / 5) * 4 : 0)} /></g></g>}
        {o.small && <Boat x={o.small.x ?? 0} y={o.small.y ?? 120} s={o.small.s ?? 1} f={f} n={o.small.n ?? 2} oars={false} color="#7A5A3A" />}
        {o.motor && <g><g transform={`translate(${(o.motor.x ?? 0) + (o.motor.dx ?? 0) * f},${(o.motor.y ?? 120) - 60 * (o.motor.s ?? 0.7) + Math.sin(f / 9) * 8})`}><People who={o.motor.crew ?? []} f={f} tE={0} s={(o.motor.s ?? 0.7) * 0.75} /></g><MotorBoat x={(o.motor.x ?? 0) + (o.motor.dx ?? 0) * f} y={o.motor.y ?? 120} s={o.motor.s ?? 0.7} f={f} dir={o.motor.dir ?? 1} /></g>}
        {o.thr && <Throw x0={o.thr.x0 ?? 0} y0={o.thr.y0 ?? -300} x1={o.thr.x1 ?? 300} y1={o.thr.y1 ?? 200} t={E.out(fromCue(o, o.thr.at ?? true, f, at, 30))} n={o.thr.n ?? 8} seed={o.n} />}
        {o.floating && Array.from({ length: 9 }, (_, i) => <g key={i} opacity={1 - val(o, o.floating, f, at, 0)}><DateFruit x={-900 + i * 230 + Math.sin(f / 20 + i) * 20} y={200 + (i % 3) * 40 + Math.sin(f / 12 + i) * 6} s={1.4} rot={i * 40 + f} /></g>)}
      </L>
      {grade(k)}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. on board ----------
/** o: k, who (on the deck, y 60), isle {x, s, face, foam} behind the rail, mast (x of the mast foot, default 300), sail (0..1 the sail overhead), lamp (x of a lantern on the mast),
 *  bags ({x, n}), sacks ({x, n}), teak ({x}), spin (cue: the horizon sweeps past = the ship turning), tilt (deg), thr {x0,y0,x1,y1,at}, compass (x), chart (x), foam (cue: white water near),
 *  whirl (true: the spinning water shows past the rail), cx, cy, cw, v */
export const Deck = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'day';
  const night = k === 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2300;
  const spin = o.spin ? fromCue(o, o.spin, f, at, 30) : 0;
  const sweep = spin > 0 ? (f * 26 * spin) % 6000 : 0;
  const tilt = (o.tilt ?? 0) + Math.sin(f / 23) * 1.2 + (spin > 0 ? Math.sin(f / 7) * 3 * spin : 0);
  const mast = o.mast ?? 300;
  const sail = val(o, o.sail, f, at, 1);
  return (
    <Scene cam={{ ...move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0), r: tilt }} vignette={night ? 0.7 : 0.42}>
      <g>
        <Sky k={skyK(k)} horizon={-320} stars={night} moon={night && o.moon !== false ? [-800 + sweep * 0.2, -1000] : null} sun={k === 'day' ? [-900, -900, 80] : k === 'dusk' ? [700 - sweep * 0.2, -380, 120] : null} />
        {o.ridges && <L p={0.25}><g transform={`translate(${-sweep * 0.4},0)`}><Ridges y={-320} dark={night ? 1 : 0} x0={-6000} x1={6000} /></g></L>}
        <L p={0.45}><Sea k={skyK(k)} y={-320} rows={5} amp={o.calm ?? (night || k === 'dusk') ? 3 : 10} speed={0.5} w={5000} />
          {o.isle && <g transform={`translate(${spin > 0 ? ((o.isle.x ?? 700) - sweep + 9000) % 6000 - 3000 : o.isle.x ?? 700},0)`}><Isle x={0} y={-300} s={o.isle.s ?? 0.4} f={f} face={val(o, o.isle.face, f, at, 0)} foam={o.isle.foam ?? 0.6} dark={night ? 1 : k === 'dusk' ? 0.4 : 0} gold={k === 'dawn' ? 1 : 0} light={o.isle.light} /></g>}
          {o.whirl && Array.from({ length: 8 }, (_, i) => { const xx = ((f * 30 + i * 700) % 5600) - 2800; return <path key={i} d={`M${xx},${-250 + (i % 3) * 25} q200,-30 400,0`} stroke={night ? '#8AA6E0' : '#E0F6FA'} strokeWidth={8} fill="none" opacity={0.7} />; })}
        </L>
        <L>
          {/* rail and bulwark */}
          <rect x={-3200} y={-240} width={6400} height={300} fill={night ? '#4A3040' : '#8A5A3A'} stroke={LN} strokeWidth={6} />
          <rect x={-3200} y={-270} width={6400} height={40} fill={night ? '#6A4A54' : '#B07A4E'} stroke={LN} strokeWidth={5} />
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-3000 + i * 460} y={-240} width={26} height={300} fill={night ? '#3A2432' : '#6A4430'} />)}
          {/* mast and sail overhead */}
          <path d={`M${mast},60 L${mast + 160},-2400`} stroke={night ? '#3A2432' : '#6A4630'} strokeWidth={70} strokeLinecap="round" />
          <path d={`M${mast - 2400},-1500 L${mast + 2600},-1900`} stroke={night ? '#3A2432' : '#5A3A2A'} strokeWidth={40} opacity={sail > 0.2 ? 1 : 0.9} />
          {sail > 0.2 ? <path d={`M${mast - 2400},-1480 L${mast + 2600},-1880 Q${mast + 1200 + sail * 300},-1100 ${mast + 300},-700 Z`} fill={night ? '#6A647E' : '#F6EBD2'} stroke={LN} strokeWidth={8} opacity={0.95} />
            : <path d={`M${mast - 2400},-1480 L${mast + 2600},-1880 Q${mast + 400 + Math.sin(f / 30) * 20},-1500 ${mast + 100},-1400 Q${mast - 600},-1350 ${mast - 2400},-1480 Z`} fill={night ? '#6A647E' : '#F6EBD2'} stroke={LN} strokeWidth={8} />}
          {/* deck */}
          <rect x={-3200} y={60} width={6400} height={1500} fill={night ? '#5A4048' : '#B88A5A'} />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-3200,${100 + i * 90 + i * i * 6} L3200,${100 + i * 90 + i * i * 6}`} stroke={night ? '#4A3038' : '#9A6E46'} strokeWidth={6} />)}
          {o.sacks && <Sacks x={o.sacks.x ?? -1300} y={80} s={o.sacks.s ?? 0.8} n={o.sacks.n ?? 6} />}
          {o.teak && <Teak x={o.teak.x ?? -2200} y={90} s={0.7} />}
          {o.bags && Array.from({ length: o.bags.n ?? 4 }, (_, i) => <Khiris key={i} x={(o.bags.x ?? 900) + i * 150} y={80 + (i % 2) * 20} s={0.55} f={f} seed={i} />)}
          {o.lamp !== undefined && <g transform={`translate(${o.lamp},${-700 + Math.sin(f / 6) * 10}) rotate(${Math.sin(f / 7) * 12 * (spin > 0 ? 2 : 1)})`}><path d="M0,-80 L0,-20" stroke={LN} strokeWidth={5} /><rect x={-36} y={-24} width={72} height={96} rx={10} fill="#FFD27A" stroke={LN} strokeWidth={6} /><path d="M-40,-24 L40,-24 L0,-60 Z" fill="#5A3A2A" stroke={LN} strokeWidth={5} /><Glow x={0} y={20} r={700} color="#FFC86A" o={0.4 * (0.9 + Math.sin(f / 4) * 0.08)} /></g>}
          {o.chart !== undefined && <g><rect x={o.chart - 500} y={-60} width={1000} height={60} fill="#6A4630" stroke={LN} strokeWidth={5} /><Chart x={o.chart} y={-90} s={0.45} rot={-2} /></g>}
          {o.compass !== undefined && <Compass x={o.compass} y={-150} s={0.45} f={f} swing={spin > 0 ? 1 : 0.3} />}
          <People who={o.who ?? []} f={f} tE={tE} s={o.cs ?? 1} />
          {o.thr && <Throw x0={o.thr.x0 ?? 0} y0={o.thr.y0 ?? -350} x1={o.thr.x1 ?? 600} y1={o.thr.y1 ?? -200} t={E.out(fromCue(o, o.thr.at ?? true, f, at, 26))} n={o.thr.n ?? 8} seed={o.n} />}
          {o.foam && Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-2400 + i * 900 + Math.sin(f / 5 + i) * 40} cy={-280} rx={260} ry={40} fill="#FFFFFF" opacity={0.6 * fromCue(o, o.foam, f, at, 30)} />)}
        </L>
      </g>
      {o.spray && <Motes o={0.5} n={20} color="#E0F6FA" up={false} />}
      {grade(k)}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. shores and ports ----------
/** o.place: sur (the lagoon and shipyard), calicut (the port: porters and goods), basra (palms on the Shatt), kumzar (a cove village at night);
 *  k, who, boom ({x, s, sail, cargo, bags}), teak, sacks, cx, cy, cw, v */
export const Port = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const pl = o.place ?? 'sur';
  const k = o.k ?? (pl === 'kumzar' ? 'night' : 'day');
  const night = k === 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2400;
  const sand = night ? '#5E5672' : pl === 'calicut' ? '#C9A070' : pl === 'basra' ? '#C8B080' : '#E2C08A';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.7 : 0.4}>
      <Sky k={skyK(k)} horizon={-200} stars={night} moon={night ? [800, -900] : null} sun={k === 'day' ? [-900, -820, 80] : null} />
      {(pl === 'sur' || pl === 'kumzar') && <L p={0.3}><Ridges y={-200} dark={night ? 1 : 0} seed={pl === 'sur' ? 5 : 9} /></L>}
      <L p={0.55}><Sea k={skyK(k)} y={-200} rows={4} amp={4} speed={0.5} w={4600} />
        {pl === 'sur' && [-1600, 1700].map((x, i) => <Dhow key={i} x={x} y={-150} s={0.4} f={f} seed={i + 4} dir={i ? -1 : 1} crew={1} />)}
        {pl === 'basra' && Array.from({ length: 9 }, (_, i) => <Palm key={i} x={-2600 + i * 600} y={-180} s={0.7} seed={i} />)}
      </L>
      <L p={0.8}>
        {o.boom && <Boom x={o.boom.x ?? 500} y={o.boom.y ?? -60} s={o.boom.s ?? 0.45} f={f} sail={o.boom.sail ?? 0} cargo={o.boom.cargo} bags={o.boom.bags ?? 0} low={o.boom.low ?? 0} dark={night ? 0.7 : 0} lamp={night ? 1 : 0} />}
        {pl === 'calicut' && <g>{[-2200, -1500].map((x, i) => <g key={i} transform={`translate(${x},-40)`}><rect x={-260} y={-420} width={520} height={420} fill="#E2C9A0" stroke={LN} strokeWidth={6} /><path d="M-300,-420 L0,-600 L300,-420 Z" fill="#B5473C" stroke={LN} strokeWidth={6} /><rect x={-60} y={-200} width={120} height={200} fill="#5A3A2A" /></g>)}{Array.from({ length: 3 }, (_, i) => <Palm key={i} x={-2800 + i * 500} y={-40} s={0.9} seed={i + 3} />)}</g>}
        {pl === 'kumzar' && <g>{[-1700, -1100, -500].map((x, i) => <Hut key={i} x={x} y={-40} s={0.6} lit={i === 1 ? 1 : 0.3} dark={1} />)}<Glow x={-1100} y={-150} r={300} color="#FFC86A" o={0.4} /></g>}
      </L>
      <L>
        <Ground y={60} color={sand} lip={night ? '#8A84A8' : '#F6DDA8'} />
        {o.teak && <Teak x={o.teak.x ?? -1600} y={150} s={0.8} />}
        {o.sacks && <Sacks x={o.sacks.x ?? 1100} y={170} s={0.75} n={o.sacks.n ?? 7} word={o.sacks.word ?? 'RICE'} />}
        {o.fire && <g><OilLamp x={o.fire} y={160} s={1.4} /><Glow x={o.fire} y={-60} r={800} color="#FFB04A" o={0.42 * (0.9 + Math.sin(f / 4) * 0.08)} /></g>}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      {grade(k)}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. a room in Sur ----------
/** o: k (night|day), who, lamp (x), bag (x: a date bag on the floor), cx, cy, cw, v */
export const Room = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2000;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -360, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.7}>
        <rect x={-3000} y={-2000} width={6000} height={2060} fill="#8A6A5A" />
        {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-2400 + i * 230} y={-1200 + (i % 3) * 40} width={30} height={60} rx={10} fill="#6A4A42" />)}
        <rect x={-3000} y={-1260} width={6000} height={40} fill="#4A3434" />
        {[-1500, 1500].map((x, i) => <path key={i} d={`M${x - 90},-300 L${x - 90},-560 Q${x},-660 ${x + 90},-560 L${x + 90},-300 Z`} fill="#2A2040" stroke={LN} strokeWidth={4} />)}
        <g transform="translate(1500,-450)">{[0, 1].map((i) => <circle key={i} cx={-30 + i * 60} cy={-40 + i * 30} r={5} fill="#FFF6DA" />)}</g>
      </L>
      <L>
        <rect x={-3000} y={60} width={6000} height={1400} fill="#6A4A3A" />
        <rect x={-1300} y={70} width={2600} height={120} rx={16} fill="#B5473C" stroke={LN} strokeWidth={5} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-1250 + i * 260},90 l120,0`} stroke="#E8B84A" strokeWidth={8} />)}
        <OilLamp x={o.lamp ?? 0} y={150} s={1.2} /><Glow x={o.lamp ?? 0} y={-40} r={850} color="#FFB04A" o={0.42 * (0.92 + Math.sin(f / 4) * 0.06)} />
        {o.bag !== undefined && <Khiris x={o.bag} y={170} s={0.7} f={f} />}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      <Wash color="#1A1030" o={0.16} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. the legend as a storybook picture ----------
/** o.kind: home (the hut: the cruel fisherman comes home angry, Salama shields three girls), stand (Salama stands up to him), plan (the fisherman alone, scheming),
 *  boat (morning: the small boat at the shore, the family walks to it), far (the boat far out, a splash ring on the water), rise (the sea bulges, the mountain rises with the woman in it),
 *  rocks (three small rocks rise around it), gate (the mountain at the gate, a ship passing in fear), ring (a ship pulled into a spinning ring), dates (dates fall, the ring calms) */
export const Story = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'home';
  const p = clamp(f / Math.max(1, len));
  const app = clamp((f - tE) / 40);
  const sea = ['far', 'rise', 'rocks', 'gate', 'ring', 'dates'].includes(k);
  const night = ['plan', 'ring', 'dates'].includes(k);
  return (
    <Scene cam={move(f, len, { x: 0, y: -420, w: 3400, h: 1912 }, o.v ?? 0)} vignette={0.6}>
      <rect x={-4000} y={-3000} width={8000} height={6000} fill="#3A2A22" />
      <L><Paper id={'pp' + o.n + k}>
        <rect x={-1600} y={-1400} width={3200} height={1300} fill={night ? '#1A1A44' : k === 'boat' ? '#F2B49A' : '#F2C890'} />
        <rect x={-1600} y={-700} width={3200} height={600} fill={night ? '#2A2A5A' : k === 'boat' ? '#F8D4B0' : '#F8DDB0'} opacity={0.7} />
        {night ? Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-1500 + ((i * 397) % 3000)} cy={-1250 + ((i * 211) % 900)} r={4 + (i % 3) * 2} fill="#FFF6DA" opacity={0.5 + 0.4 * Math.sin(f / 10 + i)} />) : <circle cx={900} cy={-950} r={110} fill="#FFE9A0" opacity={0.9} />}
        {night && <circle cx={-1000} cy={-1000} r={80} fill="#F2EED8" />}
        <Sea k={night ? 'night' : 'gold'} y={-150} rows={5} amp={k === 'ring' ? 14 : 5} speed={0.6} w={3400} />
        {!sea && <g><Ground y={60} color={night ? '#5E5672' : '#E2C08A'} lip={night ? '#8A84A8' : '#F6DDA8'} /><Hut x={k === 'boat' ? -1100 : -700} y={60} s={1.1} lit={night ? 1 : 0.2} dark={night ? 1 : 0} /></g>}
        {k === 'home' && <People who={[['fisher', p < 0.25 ? 'walk' : 'angry', 300], ['salama', 'shield', -300], ['g0', 'scared', -620], ['g1', 'scared', -820], ['g2', 'scared', -470, 70]]} f={f} tE={tE} />}
        {k === 'stand' && <People who={[['salama', 'stand', -200], ['fisher', 'afraid', 450], ['g1', 'listen', -650]]} f={f} tE={tE} />}
        {k === 'plan' && <g><OilLamp x={200} y={140} s={1.2} /><Glow x={200} y={-60} r={700} color="#FFB04A" o={0.4} /><People who={[['fisher', 'scheme', 500]]} f={f} tE={tE} /></g>}
        {k === 'boat' && <g><Boat x={900} y={110} s={1.3} f={f} n={0} oars={false} color="#7A5A3A" /><People who={[['fisher', 'walk', 200], ['salama', 'walk', -200], ['g0', 'walk', -500], ['g1', 'walk', -700]]} f={f} tE={tE} /></g>}
        {k === 'far' && <g><Boat x={lerp(-200, 200, p)} y={-60} s={0.6} f={f} n={1} oars color="#7A5A3A" />{[0, 1, 2].map((i) => { const t = clamp((f - tE - i * 8) / 50); return t > 0 ? <ellipse key={i} cx={400} cy={-40} rx={60 + t * 400} ry={(60 + t * 400) * 0.25} fill="none" stroke="#FFF4DC" strokeWidth={10 * (1 - t)} /> : null; })}</g>}
        {k === 'rise' && <g transform={`translate(0,${lerp(800, 0, E.out(app))})`}><Isle x={0} y={-140} s={1.1} f={f} face={clamp((app - 0.4) / 0.4)} rocks={0} foam={0.8} gold={1} /></g>}
        {k === 'rocks' && <Isle x={-300} y={-140} s={1.1} f={f} face={0.8} rocks={Math.round(clamp(app * 1.2) * 3)} foam={0.8} gold={1} />}
        {k === 'gate' && <g><Isle x={-500} y={-140} s={0.9} f={f} face={0.5} foam={0.8} gold={1} /><Dhow x={lerp(1400, 900, p)} y={-90} s={0.6} f={f} dir={-1} crew={3} /></g>}
        {k === 'ring' && <g><Isle x={-800} y={-140} s={0.8} f={f} face={0.4} dark={0.8} /><Whirl x={500} y={60} r={900} f={f} spin={1} night /><g transform={`translate(500,40) scale(${Math.cos(f * 0.08)},1)`}><Dhow x={0} y={0} s={0.7} f={f} crew={3} /></g></g>}
        {k === 'dates' && <g><Isle x={-800} y={-140} s={0.8} f={f} face={0.4} dark={0.8} /><Whirl x={500} y={60} r={900} f={f} spin={1 - app} night /><Dhow x={500} y={0} s={0.7} f={f} crew={3} /><Throw x0={600} y0={-250} x1={300} y1={100} t={E.out(clamp((f - tE + 30) / 30))} n={10} /></g>}
      </Paper></L>
      {night && <Wash color={NIGHT} o={0.18} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. close-ups ----------
/** o.kind: bag (the khiris in two hands; open: cue), give (an old hand puts the bag into a young hand), dates (a handful falls into black water; at cue), empty (the empty bag),
 *  compass (swing), chart (a finger taps it), log (write: cue; line), oldlog (yellowed page with the line), sacks (the date sacks buried under rice), hands (rowers' hands on oars),
 *  face (who, act: a face close), balance (a scale: ship weight vs dates), cx, v */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.kind ?? 'bag';
  const night = ['dates', 'empty', 'hands', 'face', 'log'].includes(k) && o.k !== 'day';
  const tA = (w: any, d = 30) => (w === undefined ? 1 : fromCue(o, w, f, at, d));
  const tE = at(tw(o.n, o.w, 0.35));
  const bg = o.bg ?? (k === 'dates' ? '#0A0E22' : night ? '#1A1424' : k === 'oldlog' ? '#3A2A22' : '#4A3434');
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -350, w: o.cw ?? 1700, h: (o.cw ?? 1700) * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill={bg} />
      <Glow x={0} y={-350} r={900} color={night ? '#BFD0FF' : '#FFB04A'} o={0.16 + Math.sin(f / 10) * 0.03} />
      <L>
        {k === 'bag' && <g><Khiris x={0} y={0} s={2.3} f={f} open={E.inOut(tA(o.open, 30))} /><Hands f={f} y={-150} /></g>}
        {k === 'give' && <g><Khiris x={lerp(-260, 140, E.inOut(tA(o.at2 ?? true, 40)))} y={-40} s={1.6} f={f} />
          <g transform={`translate(${lerp(-760, -420, E.inOut(tA(true, 40)))},-160)`}><path d="M-900,40 L-900,260 L-170,200 L-150,60 Z" fill="#3A2A4A" stroke={LN} strokeWidth={8} /><path d="M-170,70 Q-60,40 -10,90 Q20,150 -40,180 L-170,195 Z" fill="#A8704C" stroke={LN} strokeWidth={8} /></g>
          <g transform="translate(420,-120)"><path d="M900,40 L900,260 L170,200 L150,60 Z" fill="#EDE4D0" stroke={LN} strokeWidth={8} /><path d="M170,70 Q60,40 10,90 Q-20,150 40,180 L170,195 Z" fill="#C08058" stroke={LN} strokeWidth={8} /></g></g>}
        {k === 'dates' && <g><Sea k="night" y={60} rows={5} amp={4} speed={0.4} w={4600} /><Throw x0={-200} y0={-700} x1={200} y1={200} t={E.in(tA(o.at2 ?? true, 34))} n={11} seed={o.n} />{o.whirl && <Whirl x={0} y={300} r={1300} f={f} spin={o.whirl} night />}</g>}
        {k === 'empty' && <g><Khiris x={0} y={0} s={2.3} f={f} open={1} empty /><Hands f={f} y={-150} /></g>}
        {k === 'compass' && <g><rect x={-3000} y={100} width={6000} height={1400} fill="#6A4630" /><Compass x={0} y={-300} s={1.4} f={f} swing={o.swing ?? 0.3} /></g>}
        {k === 'chart' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#6A4630" /><Chart x={0} y={-330} s={1.3} rot={-3} /><g transform={`translate(300,${-200 + Math.abs(Math.sin(f / 6)) * 30})`}><path d="M-40,400 L-40,40 Q-40,-20 0,-20 Q40,-20 40,40 L40,400 Z" fill="#B87D55" stroke={LN} strokeWidth={8} /></g></g>}
        {k === 'log' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#2A1E22" /><LogPage x={0} y={-330} s={1.2} write={E.inOut(tA(o.write, 50))} line={o.line} /><Glow x={300} y={-300} r={700} color="#FFC86A" o={0.25} /></g>}
        {k === 'oldlog' && <g><LogPage x={0} y={-330} s={1.25} write={1} line={o.line} old /></g>}
        {k === 'sacks' && <g><rect x={-3000} y={0} width={6000} height={1400} fill="#5A3A2A" /><Sacks x={-200} y={-20} s={1.5} n={7} /><g opacity={1 - tA(o.hide, 30)}>{[0, 1, 2].map((i) => <Khiris key={i} x={-700 + i * 400} y={180} s={0.9} f={f} />)}</g></g>}
        {k === 'hands' && <g>{[0, 1, 2].map((i) => { const r = Math.sin(f / 5 + i); return <g key={i} transform={`translate(${-900 + i * 900},${-200 + r * 40})`}><path d={`M-600,${300 + r * 60} L600,${-300 - r * 60}`} stroke="#8A5A2E" strokeWidth={60} strokeLinecap="round" />{[[-60, 20], [90, -55]].map(([hx, hy], j) => <g key={j}><path d={`M${hx - 40},${hy + 60} L${hx - 160},${hy + 700} L${hx + 120},${hy + 700} L${hx + 50},${hy + 60} Z`} fill="#EDE4D0" stroke={LN} strokeWidth={8} /><rect x={hx - 62} y={hy - 70} width={124} height={140} rx={50} fill="#A8704C" stroke={LN} strokeWidth={8} />{[0, 1, 2].map((q) => <path key={q} d={`M${hx - 50},${hy - 34 + q * 34} L${hx + 50},${hy - 34 + q * 34}`} stroke="#7A4A30" strokeWidth={6} />)}</g>)}</g>; })}</g>}
        {k === 'face' && <People who={[[o.who ?? 'hilal', o.act ?? 'whisper', 0, ['hilal', 'salim'].includes(o.who ?? 'hilal') ? 190 : 360, 1.8]]} f={f} tE={tE} />}
        {k === 'balance' && <g><rect x={-3000} y={100} width={6000} height={1400} fill="#3A3048" /><g transform="translate(0,0)"><path d="M0,100 L0,-500" stroke="#B8862E" strokeWidth={30} /><path d="M-100,100 L100,100" stroke="#B8862E" strokeWidth={40} /><g transform={`rotate(${lerp(-14, 10, E.inOut(tA(o.tip, 50)))} 0 -500)`}><path d="M-700,-500 L700,-500" stroke="#B8862E" strokeWidth={24} /><g transform="translate(-700,-500)"><path d="M0,0 L-150,260 M0,0 L150,260" stroke={LN} strokeWidth={5} /><path d="M-180,260 L180,260 Q160,330 0,340 Q-160,330 -180,260 Z" fill="#B8862E" stroke={LN} strokeWidth={6} /><Dhow x={0} y={250} s={0.5} f={f} crew={0} /></g><g transform="translate(700,-500)"><path d="M0,0 L-150,260 M0,0 L150,260" stroke={LN} strokeWidth={5} /><path d="M-180,260 L180,260 Q160,330 0,340 Q-160,330 -180,260 Z" fill="#B8862E" stroke={LN} strokeWidth={6} /><g opacity={1 - tA(o.tip, 50)}><Khiris x={0} y={250} s={0.55} f={f} /></g></g></g></g></g>}
      </L>
      {night && k !== 'dates' && <Wash color={NIGHT} o={0.22} />}
      {words(o, at)}
    </Scene>
  );
};
const Hands: React.FC<{ f: number; y: number }> = ({ f, y }) => (
  <g>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 330},${y + Math.sin(f / 4 + d) * 6}) scale(${d},1)`}>
    <path d="M900,40 L900,260 L170,200 L150,60 Z" fill="#EDE4D0" stroke={LN} strokeWidth={8} />
    <path d="M170,70 Q60,40 10,90 Q-20,150 40,180 L170,195 Z" fill="#C08058" stroke={LN} strokeWidth={8} />
    {[0, 1, 2, 3].map((q) => <path key={q} d={`M60,${96 + q * 22} Q0,${100 + q * 22} -6,${116 + q * 22}`} stroke={LN} strokeWidth={5} fill="none" />)}
    <path d="M90,60 Q40,20 30,-20" stroke="#C08058" strokeWidth={36} strokeLinecap="round" fill="none" /><path d="M90,60 Q40,20 30,-20" stroke={LN} strokeWidth={4} fill="none" opacity={0.6} />
  </g>)}</g>
);

// ---------- 7. maps ----------
const XP: Record<string, [number, number, string]> = {
  sur: [880, 210, 'Sur'], musandam: [500, -310, 'Musandam'], isles: [600, -390, 'Salama and her daughters'], kumzar: [500, -300, 'Kumzar'], khasab: [420, -220, 'Khasab'],
  calicut: [1430, 1450, 'Calicut'], basra: [-520, -760, 'Basra'], muscat: [760, 80, 'Muscat'], india: [1500, 400, 'India'],
};
/** o: pins (names from XP), route (cue: draw Sur -> Calicut -> Musandam -> Basra), strait (true: a ring on the strait), currents (cue: arrows from the ocean into the strait), oman (shade),
 *  mcx, mcy, mw, v */
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const mw = o.mw ?? 2800;
  const rt = o.route ? E.inOut(fromCue(o, o.route, f, at, 80)) : 0;
  const ct = o.currents ? fromCue(o, o.currents, f, at, 40) : 0;
  const R = `M${XP.sur[0]},${XP.sur[1]} C1100,500 1300,1100 ${XP.calicut[0]},${XP.calicut[1]} C1200,1100 1000,300 820,0 C700,-160 600,-300 ${XP.isles[0]},${XP.isles[1]} C300,-420 -100,-560 ${XP.basra[0]},${XP.basra[1]}`;
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? 400, y: o.mcy ?? -150, w: mw, h: mw * 0.5625 }, o.v ?? 2)} vignette={0.4}>
      <L><g transform="scale(1)"><rect x={-6000} y={-4000} width={12000} height={8000} fill="#2FA3B5" /><GulfMap f={f} pins={{}} oman={o.oman ?? 0} />
        <path d="M1250,650 C1320,900 1380,1200 1460,1700 L2600,1700 L2600,600 Z" fill="#E6C48A" stroke="#B98A55" strokeWidth={8} />
        {o.strait && <g><circle cx={XP.isles[0]} cy={XP.isles[1]} r={110 + Math.sin(f / 8) * 10} fill="none" stroke="#C8102E" strokeWidth={12} strokeDasharray="30 18" />{[0, 1, 2].map((i) => <circle key={i} cx={XP.isles[0] + i * 26 - 20} cy={XP.isles[1] - 30 + i * 6} r={14 - i * 3} fill="#6A5446" stroke={LN} strokeWidth={3} />)}</g>}
        {rt > 0 && <path d={R} fill="none" stroke="#FFF4DC" strokeWidth={14} strokeDasharray="34 22" pathLength={1000} style={{ strokeDasharray: `${rt * 1000} 1000` } as any} />}
        {ct > 0 && <g transform={`translate(${XP.isles[0] - 520},${XP.isles[1] + 240}) scale(0.5)`}><Currents f={f} t={ct} /></g>}
        {(o.pins ?? []).map((kk: string, i: number) => { const p = XP[kk]; const v = clamp((f - i * 8) / 12); return p && v > 0.01 ? <g key={kk} transform={`translate(${p[0]},${p[1]}) scale(${v})`}><path d="M0,0 C-40,-60 -40,-110 0,-110 C40,-110 40,-60 0,0 Z" fill={kk === 'isles' ? '#C8102E' : '#2E6B55'} stroke={LN} strokeWidth={5} /><circle cx={0} cy={-76} r={14} fill="#FFF4DC" /><text x={kk === 'khasab' || kk === 'kumzar' ? -50 : 50} textAnchor={kk === 'khasab' || kk === 'kumzar' ? 'end' : 'start'} y={-70} fontFamily="'Baloo 2'" fontWeight={800} fontSize={54} fill="#2a1420" stroke="#FFF4DC" strokeWidth={10} paintOrder="stroke">{p[2]}</text></g> : null; })}
      </g></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. diagram of the strait ----------
/** the strait seen from above: Musandam's fingers, the three islands, arrows of current running in; nowind (cue: the wind sign crossed out), ship (true: a sailing ship held against the arrows) */
export const Strait = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const ct = fromCue(o, o.at2 ?? true, f, at, 40);
  const nw = o.nowind ? fromCue(o, o.nowind, f, at, 16) : 0;
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2800, h: 1575 }, o.v ?? 1)} vignette={0.4}>
      <L>
        <rect x={-3000} y={-2500} width={6000} height={5000} fill="#2FA3B5" />
        {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-1600 + (i % 6) * 600 + Math.sin(f / 30 + i) * 20},${-1000 + Math.floor(i / 6) * 600} q30,-12 60,0 t60,0`} stroke="#7ED6DE" strokeWidth={6} fill="none" />)}
        <path d="M-3000,500 L-700,450 C-560,300 -460,160 -380,40 Q-330,-160 -290,-140 Q-270,-40 -240,0 Q-200,-200 -150,-210 Q-120,-80 -90,-30 Q-40,-240 10,-240 Q40,-100 70,-40 Q110,-180 150,-170 Q190,-40 220,20 C420,250 1100,350 3000,320 L3000,2500 L-3000,2500 Z" fill="#E6C48A" stroke="#B98A55" strokeWidth={8} />
        <path d="M-3000,-2500 L3000,-2500 L3000,-1000 C2000,-930 1000,-850 0,-980 C-1000,-1060 -2000,-950 -3000,-1020 Z" fill="#E6C48A" stroke="#B98A55" strokeWidth={8} />
        <text x={-1900} y={300} fontFamily="Fraunces" fontWeight={900} fontSize={110} fill="#B98A55" letterSpacing={10}>MUSANDAM</text>
        <text x={-300} y={-1080} fontFamily="Fraunces" fontWeight={900} fontSize={100} fill="#B98A55" letterSpacing={10}>IRAN</text>
        {[[-160, -520, 1.3], [80, -470, 0.8], [260, -440, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x},${y}) scale(${s})`}><path d="M-120,0 L-60,-100 L40,-130 L120,0 Z" fill="#6A5446" stroke={LN} strokeWidth={6} /></g>)}
        <text x={-420} y={-700} fontFamily="'Baloo 2'" fontWeight={800} fontSize={48} fill="#2a1420" stroke="#FFF4DC" strokeWidth={10} paintOrder="stroke">Salama and her daughters</text>
        <g transform="translate(-300,-380) scale(0.85)"><Currents f={f} t={ct} /></g>
        {o.ship && <g transform={`translate(${700 + Math.sin(f / 9) * 20},-420)`}><Dhow x={0} y={0} s={0.8} f={f} dir={-1} crew={2} /></g>}
        {o.nowind !== undefined && <g transform="translate(-1000,-700)"><circle r={170} fill="#FFF4DC" stroke={LN} strokeWidth={8} />{[0, 1, 2].map((i) => <path key={i} d={`M-110,${-50 + i * 50} q60,-30 120,0 t80,-10`} stroke="#2E5E7E" strokeWidth={14} fill="none" strokeLinecap="round" />)}<path d="M-120,-120 L120,120" stroke="#C8102E" strokeWidth={24 * nw} strokeLinecap="round" /></g>}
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
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#0E1424'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#182236" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#BFD0FF'} o={0.12 + Math.sin(f / 20) * 0.04} /></L>
      {o.isle && <L><Isle x={500} y={300} s={0.5} f={f} face={0.6} dark={0.8} /></L>}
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
    <Scene cam={move(f, len, { x: 0, y: -450, w: 2400, h: 1350 }, 0)} vignette={0.65}>
      <Sky k="night" horizon={-150} stars moon={[-950, -900]} />
      <L p={0.5}><Sea k="night" y={-150} rows={5} amp={3} speed={0.3} w={4600} /></L>
      <L><Isle x={350} y={-120} s={0.75} f={f} face={clamp(f / 60) * 0.7} dark={0.8} foam={0.7} /><Whirl x={-700} y={150} r={700} f={f} spin={0.8} night /></L>
      <Wash color="#0A0E1A" o={0.3} />
      <L><text x={0} y={-830} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={190} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'سلامة وبناتها'}</text>
        <text x={0} y={-700} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={70} fill="#DCE6FF" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'SALAMA AND HER DAUGHTERS'}</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 11. today ----------
/** o.kind: tankers (giant tankers in the strait passing the islands), light (the lighthouse at night, beam sweeping), build (1914: workers raise the lighthouse), steam (a steamship passes);
 *  who, cx, cw, v */
export const Modern = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.kind ?? 'tankers';
  const tE = at(tw(o.n, o.w, 0.3));
  const cw = o.cw ?? 2600;
  const night = k === 'light';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.5}>
      <Sky k={night ? 'night' : k === 'build' ? 'morning' : 'gold'} horizon={-200} stars={night} sun={night ? null : [-900, -800, 80]} />
      <L p={0.55}><Sea k={night ? 'night' : 'gold'} y={-200} rows={5} amp={6} speed={0.6} w={4600} /></L>
      <L p={0.8}>
        <Isle x={k === 'build' ? -1400 : -500} y={-170} s={k === 'build' ? 0.5 : 0.55} f={f} face={o.face ?? 0} dark={night ? 1 : 0} light={k !== 'build'} flash={night ? 0.7 + Math.sin(f / 3) * 0.3 : 0} gold={night ? 0 : 1} />
        {k === 'tankers' && <g><Tanker x={((f * 6) % 6000) - 1800} y={-120} s={0.28} f={f} dir={-1} seed={2} /><Tanker x={1300 - ((f * 4) % 6000)} y={40} s={0.42} f={f} dir={-1} seed={5} /></g>}
        {k === 'steam' && <g transform={`translate(${1600 - f * 5},-60) scale(0.5)`}><path d="M-600,0 L600,0 L700,-120 L-700,-120 Z" fill="#2A2A3A" stroke={LN} strokeWidth={8} /><rect x={-300} y={-300} width={500} height={180} fill="#F4F0E6" stroke={LN} strokeWidth={6} /><rect x={-60} y={-560} width={90} height={260} fill="#2A2A3A" stroke={LN} strokeWidth={6} />{[0, 1, 2].map((i) => <circle key={i} cx={-30 - i * 60 + Math.sin(f / 10 + i) * 10} cy={-620 - i * 90 - (f % 30)} r={60 + i * 20} fill="#5A5468" opacity={0.6 - i * 0.15} />)}</g>}
      </L>
      <L>
        {k === 'build' && <g><Ground y={60} color="#8A7466" lip="#B8A294" /><g transform="translate(300,60)"><path d={`M-90,0 L-50,${-lerp(300, 900, E.inOut(clamp(f / Math.max(1, len))))} L50,${-lerp(300, 900, E.inOut(clamp(f / Math.max(1, len))))} L90,0 Z`} fill="#F4F0E6" stroke={LN} strokeWidth={8} /></g><People who={o.who ?? [['t1', 'carry', -500], ['t2', 'load', 900], ['t3', 'carry', -900]]} f={f} tE={tE} /></g>}
      </L>
      {night && <Wash color={NIGHT} o={0.28} />}
      {!night && k !== 'build' && <Wash color="#FFB06A" o={0.1} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};
