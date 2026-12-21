// The Si'luwa: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; fires flicker, rain falls, lightning strikes on its word, the song rises.
import React from 'react';
import { E, clamp, kfPose } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Motes, Sky, Grass, Clouds } from '../engine/nature';
import { Ground, OilLamp, Wall } from '../engine/sets';
import { Puppet, Look } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { GulfMap } from './darakit';
import { BlackTent, Camel, Campfire, Dune, Dunes, KLamp, SAND, kid, man } from './dukit';
import { Bolt, Dog, ModernRoom, Rain, SC, Song, TentDoor, Tracks, Well, flash, strike } from './silkit';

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
/** lightning: o.bolt = cue word (one strike there) | true (a strike every 80 frames from frame 14) */
const boltT = (o: O, f: number, at: (s: number) => number) => {
  if (!o.bolt) return 0;
  if (o.bolt === true) return strike(f, 14, 80);
  const f0 = at(tw(o.n, String(o.bolt), 0.4));
  return Math.max(strike(f, f0), strike(f, f0 + 70));
};

// ---------- people and their acting ----------
type Who = [string | number, string, number, number?, number?]; // [cast key | 'm1' man | 'k1' child, act, x, y, opacity]
const lookOf = (c: string | number): Look => (typeof c === 'number' ? kid(c) : /^m\d+$/.test(c) ? man(+c.slice(1)) : /^k\d+$/.test(c) ? kid(+c.slice(1)) : SC[c] ?? kid(1));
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
    case 'stare': return { ...EMO.neutral, wide: 1.2, smile: 0, eyeX: 3, headTilt: Math.sin(f / 50) * 2, ...G.behind };
    case 'gaze': return { ...EMO.neutral, wide: 1.25, smile: 0, eyeX: 7, eyeY: -3, headTilt: -6 + Math.sin(f / 60) * 2, ...G.clasp };
    case 'look': return { ...EMO.worried, turn: 0.5, eyeX: 6, headTilt: Math.sin(f / 30) * 4, ...G.behind };
    case 'away': return { ...EMO.neutral, turn: 0.9, headTilt: Math.sin(f / 40) * 3, ...G.behind };
    case 'sing': return { ...EMO.tender, lids: 0.45, open: 0.25 + Math.sin(f / 9) * 0.15, headTilt: 8 + Math.sin(f / 26) * 5, ...G.clasp };
    case 'offer': return { ...EMO.warm, ...G.reach, rhx: 220, rhy: -330, turn: clamp((f - tE) / 20) * 0.7, headTilt: 6 };
    case 'hold': return { ...EMO.scared, tremble: 0.6, lhx: -60, lhy: -240, rhx: 90, rhy: -470, headTilt: Math.sin(f / 9) * 2 };
    case 'stick': return { ...EMO.worried, lhx: -40, lhy: -260, rhx: 120, rhy: -330, headTilt: Math.sin(f / 20) * 3 };
    case 'tie': return { ...EMO.determined, smile: 0, lean: 10, lhx: 150, lhy: -380 + Math.sin(f / 5) * 20, rhx: 210, rhy: -400 - Math.sin(f / 5) * 20, headTilt: 6 };
    case 'pull': return { ...EMO.happy, lean: -10 + Math.sin(f / 10) * 4, lhx: 150, lhy: -330, rhx: 210, rhy: -360 };
    case 'pray': return { ...EMO.tender, talk: 1, lhx: -60, lhy: -520, rhx: 60, rhy: -520, headTilt: -10 };
    case 'tender': return { ...EMO.tender, ...sway, ...G.reach };
    case 'hug': return { ...EMO.tender, lhx: 120, lhy: -300, rhx: 190, rhy: -300, headTilt: 10 };
    case 'cling': return { ...EMO.scared, tremble: 0.5, lhx: 140, lhy: -260, rhx: 170, rhy: -280, headTilt: 10 };
    case 'cry': return { ...EMO.grieving, tear: 1, ...G.face, headTilt: 10 + Math.sin(f / 8) * 3 };
    case 'grief': return { ...EMO.grieving, lids: 0.5, ...G.clasp, headTilt: 14 };
    case 'kneel': return { ...EMO.tender, lean: 26, lhx: 140, lhy: -200, rhx: 200, rhy: -220, headTilt: 18 + Math.sin(f / 20) * 4 };
    case 'work': return { ...EMO.warm, lean: 18, lhx: 80, lhy: -150 + Math.sin(f / 6) * 30, rhx: 160, rhy: -160 - Math.sin(f / 6) * 30, headTilt: 12 };
    case 'eat': return { ...EMO.neutral, smile: 0, rhx: 40, rhy: -560 + Math.abs(Math.sin(f / 14)) * 120, lhx: 60, lhy: -300, headTilt: 4 };
    case 'clap': return { ...EMO.happy, open: 0.5, lhx: 60, lhy: -420 + Math.abs(Math.sin(f / 5)) * 30, rhx: 90, rhy: -420 + Math.abs(Math.sin(f / 5)) * 30, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'cheer': return { ...EMO.happy, ...G.cheer, open: 0.5, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'sit': return { ...EMO.neutral, wide: 1.1, smile: 0, eyeX: 2, headTilt: Math.sin(f / 50) * 2, ...G.clasp };
    case 'smile': return { ...EMO.happy, ...sway, ...G.behind };
    case 'proud': return { ...EMO.proud, ...sway, talk: 1, ...G.hips };
    case 'tired': return { ...EMO.neutral, lids: 0.5, smile: 0, lean: 10, ...G.brace, headTilt: 12 };
    case 'nod': return { ...EMO.warm, headTilt: Math.sin(f / 8) * 8, ...G.chin };
    case 'shake': return { ...EMO.neutral, smile: 0, turn: Math.sin(f / 7) * 0.3, ...G.behind };
    case 'shrug': return { ...EMO.warm, shrug: 1, talk: 1, ...G.chest };
    case 'glass': return { ...EMO.tender, lids: 0.9, open: 0.2 + Math.sin(f / 9) * 0.12, ...G.reach, rhx: 240, rhy: -460, headTilt: 6 };
    case 'idle': return { ...EMO.neutral, ...sway, ...G.behind };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
  <g>{who.map(([c, a, x, y, op], i) => {
    const look = lookOf(c), ks = (look.child ? 0.66 : 1) * s, yy = y ?? 60, opc = op ?? 1;
    if (a === 'lie') return <Puppet key={i} look={look} pose={{ ...EMO.neutral, lids: 1, smile: 0, open: 0.05 }} x={x} y={yy + Math.sin(f / 30 + i) * 3} s={ks} rot={-90} frame={f + i * 5} opacity={opc} />;
    if (a === 'wake') return <Puppet key={i} look={look} pose={{ ...EMO.worried, lids: 0, eyeX: Math.sin(f / 30) * 6, ...G.brace }} x={x} y={yy} s={ks} rot={-70 * (1 - clamp(f / 30))} frame={f} opacity={opc} />;
    if (a === 'baby') return <g key={i}><Puppet look={look} pose={{ ...EMO.tender, lhx: 120, lhy: -320, rhx: 170, rhy: -330, headTilt: 12, open: 0.2 + Math.sin(f / 9) * 0.12 }} x={x} y={yy} s={ks} frame={f} opacity={opc} /><ellipse cx={x + 140 * ks} cy={yy - 330 * ks} rx={70 * ks} ry={42 * ks} fill="#F4E6D0" stroke="#2a1420" strokeWidth={4} /><circle cx={x + 105 * ks} cy={yy - 345 * ks} r={26 * ks} fill="#D2A07A" stroke="#2a1420" strokeWidth={3} /></g>;
    if (a === 'run' || a === 'runl') {
      const dir = a === 'runl' ? -1 : 1; const r = run(f + i * 7, { dir, cps: 1.4 });
      return <Puppet key={i} look={look} pose={{ ...EMO.scared, ...r.pose }} x={x + clamp(r.dx / 1500, -0.3, 0.3) * 1500} y={yy} s={ks} frame={f + i * 5} opacity={opc} />;
    }
    // 'leave': walks away right and fades into the dark from the cue
    if (a === 'leave' || a === 'leavel') {
      const dir = a === 'leavel' ? -1 : 1; const wk = walk(f + i * 9, { dir, cps: 0.8 });
      const fade = clamp((f - tE) / 50);
      return <Puppet key={i} look={look} pose={{ ...EMO.neutral, ...wk.pose, turn: 0.95 * dir }} x={x + dir * clamp(f / 90, 0, 1.6) * 420} y={yy - clamp(f / 90, 0, 1.6) * 40} s={ks * (1 - clamp(f / 90, 0, 1.6) * 0.12)} frame={f + i * 5} opacity={opc * (1 - fade * 0.95)} />;
    }
    const wk = a === 'walk' || a === 'walkl' || a === 'creep' || a === 'walks' ? walk(f + i * 9, { dir: a === 'walkl' ? -1 : 1, cps: a === 'creep' ? 0.6 : 1.0 }) : null;
    const pose = a === 'creep' ? { ...EMO.worried, ...G.behind, lean: 12 } : a === 'walks' ? act(f, 'stick', i, tE) : act(f, wk ? 'look' : a, i, tE);
    const px = x + (wk ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 : Math.sin(f / 40 + i) * 10);
    const stick = a === 'stick' || a === 'walks' || (c === 'hamad' && (a === 'idle' || a === 'walk' || a === 'walkl'));
    return <g key={i}><Puppet look={look} pose={wk ? { ...pose, ...wk.pose, ...(stick ? { rhx: 120, rhy: -330 } : {}) } : pose} x={px} y={yy} s={ks} frame={f + i * 5} opacity={opc} />
      {stick && <path d={`M${px + 120 * ks},${yy - 360 * ks} L${px + 170 * ks},${yy}`} stroke="#6A4630" strokeWidth={14 * ks} strokeLinecap="round" opacity={opc} />}
      {a === 'offer' && <path d={`M${px + 200 * ks},${yy - 360 * ks} q60,-10 80,40 q10,60 -60,70 q-60,0 -50,-60 Z`} fill="#8A5A3A" stroke="#2a1420" strokeWidth={4} />}
      {a === 'eat' && <ellipse cx={px + 60 * ks} cy={yy - 290 * ks} rx={70 * ks} ry={20 * ks} fill="#6A3A1A" stroke="#2a1420" strokeWidth={3} />}
    </g>;
  })}</g>
);

// ---------- 1. the camp (night | day | dawn | storm) ----------
/** o: k, who, tent (x | false), lit, tent2 (a second tent: the wedding tent at the edge, x), fire {x, big} | false, camels (n), camx,
 *  dogs [{x, dir, bark}], rain (true | cue), bolt (cue | true), clouds (true), dry (cracked ground, no grass), cx, cy, cw, v */
export const Camp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const storm = k === 'storm', night = k === 'night' || storm, day = k === 'day';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2200;
  const fire = o.fire === false || storm ? null : { x: -100, ...(o.fire ?? {}) };
  const big = fire?.big ? (typeof fire.big === 'number' ? fire.big : E.soft(fromCue(o, fire.big, f, at, 40))) : 0;
  const bt = boltT(o, f, at);
  const rain = o.rain ? (o.rain === true ? 1 : fromCue(o, o.rain, f, at, 30)) : storm ? 1 : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.7 : 0.35}>
      <Sky k={storm ? 'storm' : night ? 'night' : day ? 'clear' : 'dawn'} horizon={-160} stars={night && !storm && !o.clouds} moon={night && !storm && !o.clouds ? [900, -820] : null} sun={day ? [-900, -760, 90] : null} />
      {(o.clouds || storm) && <Clouds k="storm" y={-760} n={7} o={0.9} />}
      <L p={0.35}><Dunes y={-120} h={130} seed={3} color={night ? SAND.nightFar : day ? '#D9B47A' : SAND.dawnFar} /><Bolt x={o.bx ?? 600} y={-140} top={-1300} t={bt} s={0.8} seed={o.n} /></L>
      <L p={0.6}><Dunes y={-40} h={110} seed={7} color={night ? SAND.night : day ? (o.dry ? '#D9B47A' : '#E2BC82') : SAND.dawn} />
        {day && !o.dry && <Grass x={-1600} y={-20} n={40} w={3200} h={40} color="#8AA65A" seed={2} />}
      </L>
      <L>
        <Ground y={60} color={night ? SAND.nightNear : day ? (o.dry ? '#D9B07A' : '#E8C894') : '#D9AE84'} lip={night ? '#7E7698' : '#FFE6B0'} />
        {o.dry && Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-2000 + i * 300},${120 + (i % 3) * 60} l60,30 l-20,50 l70,20`} stroke="#9A7A52" strokeWidth={6} fill="none" />)}
        {day && !o.dry && <Grass x={-1800} y={64} n={30} w={3600} h={60} color="#7A9A4A" seed={5} />}
        {(o.tent ?? -650) !== false && <BlackTent x={o.tent ?? -650} y={64} s={o.ts ?? 1} lit={o.lit ?? (night ? 0.8 : 0)} />}
        {o.tent2 !== undefined && <BlackTent x={o.tent2} y={64} s={0.8} lit={night ? 0.9 : 0} />}
        {Array.from({ length: o.camels ?? 0 }, (_, i) => <Camel key={i} x={(o.camx ?? 700) + i * 330} y={70 - (i % 2) * 20} s={0.55} f={f} dir={i % 2 ? -1 : 1} seed={i * 3} dark={night ? 0.45 : 0} walk={o.camwalk} />)}
        {(o.dogs ?? []).map((d: any, i: number) => <Dog key={'d' + i} x={d.x} y={80} s={1.2} f={f} dir={d.dir ?? 1} bark={d.bark} back={d.back ? clamp(f / 40) : 0} dark={night ? 0.2 : 0} />)}
        {fire && <Campfire x={fire.x} y={64} s={fire.s ?? 1} f={f} big={big} />}
        <People who={o.who ?? []} f={f} tE={tE} />
        {o.song && <Song x={o.song.x ?? 0} y={o.song.y ?? -600} f={f} s={o.song.s ?? 0.8} o={o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1} />}
      </L>
      {rain > 0 && <L p={1.05}><Rain f={f} o={0.5 * rain} /></L>}
      {night && <Wash color="#141038" o={storm ? 0.22 : 0.32} />}
      {night && fire && <Glow x={fire.x} y={-100} r={900 + big * 600} color="#FF9A3A" o={0.18 + big * 0.12} />}
      {bt > 0 && <Wash color="#DDE8FF" o={flash(bt)} mode="screen" />}
      {k === 'dawn' && <Wash color="#FF9A6A" o={0.14} mode="soft-light" />}
      {day && <Wash color="#FFE6A0" o={0.12} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. the open desert / the well ----------
/** o: k (night|dawn|storm|day), who, well (x), fire (small fire x), smooth (dashed circle at the well: no footprints), tracks {x0, y, n, dx, dy, t, turn},
 *  prints, rain, bolt, campfar (x), camels (n, camx), crest {x, y, w}, same (identical dunes), cx, cy, cw, v */
export const Desert = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const storm = k === 'storm', night = k === 'night' || storm, day = k === 'day';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2400;
  const tr = o.tracks ? (typeof o.tracks.t === 'string' ? fromCue(o, o.tracks.t, f, at, 70) : o.tracks.t ?? clamp(f / 80)) : 0;
  const bt = boltT(o, f, at);
  const rain = o.rain ? (o.rain === true ? 1 : fromCue(o, o.rain, f, at, 30)) : storm ? 1 : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.7}>
      <Sky k={storm ? 'storm' : night ? 'night' : day ? 'clear' : 'dawn'} horizon={-200} stars={night && !storm} moon={night && !storm ? [o.mx ?? -900, -860] : null} sun={day ? [900, -780, 80] : null} />
      {storm && <Clouds k="storm" y={-780} n={7} o={0.9} />}
      <L p={0.25}><Dunes y={-170} h={90} seed={o.seed ?? 11} color={night ? '#3E3858' : day ? '#D9B47A' : SAND.dawnFar} /><Bolt x={o.bx ?? 500} y={-180} top={-1400} t={bt} s={0.9} seed={o.n + 3} /></L>
      <L p={0.45}><Dunes y={-110} h={150} seed={(o.seed ?? 11) + 4} color={night ? '#4A4366' : day ? '#E2BC82' : SAND.dawn} />
        {o.campfar !== undefined && <g><Campfire x={o.campfar} y={-150} s={0.3} f={f} /><KLamp x={o.campfar + 200} y={-330} s={0.22} f={f} /></g>}
      </L>
      {(o.same ?? false) && <L p={0.7}>{[-1800, -600, 600, 1800].map((x, i) => <Dune key={i} x={x} y={-10 + (i % 2) * 30} w={700} color={night ? '#544C70' : '#C9A07A'} />)}</L>}
      <L>
        {o.crest ? <Dune x={o.crest.x ?? 0} y={o.crest.y ?? -60} w={o.crest.w ?? 1500} color={night ? SAND.nightNear : '#D9AE84'} /> : <Ground y={60} color={night ? (storm ? '#4A4462' : SAND.night) : day ? '#E8C894' : '#D9AE84'} lip={night ? '#7E7698' : '#FFE6B0'} />}
        {o.well !== undefined && <Well x={o.well} y={70} s={o.ws ?? 1} f={f} night={night} />}
        {o.smooth && <g opacity={clamp(fromCue(o, o.smooth, f, at, 20))}><ellipse cx={o.well ?? 0} cy={110} rx={620} ry={110} fill="none" stroke="#FFD27A" strokeWidth={8} strokeDasharray="24 16" /></g>}
        {o.fire !== undefined && <Campfire x={o.fire} y={64} s={0.55} f={f} big={0} />}
        {Array.from({ length: o.camels ?? 0 }, (_, i) => <Camel key={i} x={(o.camx ?? 700) + i * 330} y={70 - (i % 2) * 20} s={0.55} f={f} dir={o.camdir ?? (i % 2 ? -1 : 1)} seed={i * 3} dark={night ? 0.45 : 0} walk={o.camwalk} />)}
        {o.tracks && <Tracks x0={o.tracks.x0 ?? -1100} y0={o.tracks.y ?? 150} n={o.tracks.n ?? 12} dx={o.tracks.dx ?? 190} dy={o.tracks.dy ?? 0} t={tr} turn={o.tracks.turn ?? 0.35} vanish={o.tracks.vanish ?? true} s={o.tracks.s ?? 1.3} color={night ? '#2E2840' : '#7A5A3A'} />}
        <People who={o.who ?? []} f={f} tE={tE} s={o.ps ?? 1} />
        {o.song && <Song x={o.song.x ?? 0} y={o.song.y ?? -500} f={f} s={o.song.s ?? 0.9} o={o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1} />}
      </L>
      {o.fire !== undefined && night && <Glow x={o.fire} y={-60} r={700} color="#FF9A3A" o={0.18} />}
      {rain > 0 && <L p={1.05}><Rain f={f} o={0.5 * rain} /></L>}
      {night && <Wash color="#141038" o={storm ? 0.22 : 0.3} />}
      {bt > 0 && <Wash color="#DDE8FF" o={flash(bt)} mode="screen" />}
      {k === 'dawn' && <Wash color="#FF9A6A" o={0.16} mode="soft-light" />}
      {day && <Wash color="#FFE6A0" o={0.12} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. the tent doorway, from inside ----------
/** o: open (number | cue: the flap opens), shut (cue: the flap closes), out ('storm' | 'night' | 'clouds'), bolt (cue | true), who (inside, in front),
 *  outside [cast, act, x, y] (figures seen through the gap), lit, cx, cw, v */
export const Door = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2300;
  const op = o.shut ? 1 - E.inOut(fromCue(o, o.shut, f, at, 30)) : o.open === undefined ? 0 : typeof o.open === 'number' ? o.open : E.inOut(fromCue(o, o.open, f, at, 30));
  const bt = boltT(o, f, at);
  const out = o.out ?? 'storm';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.65}>
      <L><TentDoor open={op} f={f} lit={o.lit ?? 0.8}>
        <g>
          <rect x={-800} y={-1200} width={1600} height={1000} fill={out === 'night' ? '#131C4A' : '#1B2A55'} />
          {out !== 'night' && [-500, -100, 300].map((cx, i) => <ellipse key={i} cx={cx + Math.sin(f / 60 + i) * 40} cy={-1000 + i * 60} rx={360} ry={110} fill="#2A3460" opacity={0.9} />)}
          <Dunes y={-260} h={120} seed={13} color={bt > 0 ? '#C8C8E0' : '#3A3456'} />
          <rect x={-800} y={-150} width={1600} height={300} fill={bt > 0 ? '#D8D4E8' : '#4A4462'} />
          <Bolt x={o.bx ?? 120} y={-260} top={-1200} t={bt} s={0.8} seed={o.n} />
          {out === 'storm' && <Rain f={f} o={0.6} w={900} top={-1100} bottom={100} n={30} />}
          <People who={o.outside ?? []} f={f} tE={tE} s={0.55} />
          {bt > 0 && <rect x={-800} y={-1200} width={1600} height={1300} fill="#FFFFFF" opacity={flash(bt) * 0.7} />}
        </g>
      </TentDoor></L>
      <L><People who={o.who ?? []} f={f} tE={tE} />
        {o.song && <Song x={o.song.x ?? -600} y={o.song.y ?? -700} f={f} s={0.7} o={o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1} />}
      </L>
      {bt > 0 && <Wash color="#DDE8FF" o={flash(bt) * 0.6} mode="screen" />}
      <Wash color="#1A1030" o={0.16} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the legend as a storybook picture ----------
/** o.kind: shape (a figure that changes colour and form), woman (a beautiful woman's silhouette on a dune), astray (a traveller led off the track by a woman's shape),
 *  wed (a wedding: man and woman by a tent), granny (a grandmother tells children by a lamp; a woman in the bubble), amr (man, woman, children by a tent),
 *  amrbolt (far lightning, the woman stands), amrgo (the woman walks toward the lightning), stranger (a stranger at the edge of a camp), lone (a walker swallowed by the dark) */
export const Legend = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'shape';
  const app = clamp((f - tE) / 40);
  const bt = k === 'amrbolt' || k === 'amrgo' ? strike(f, Math.max(8, tE), 90) : 0;
  const sil = (x: number, y: number, s: number, op = 1) => <Puppet look={SC.sada} pose={{ ...EMO.neutral, wide: 1.2, smile: 0.2, ...G.behind, headTilt: Math.sin(f / 40) * 3 }} x={x} y={y} s={s} frame={f} opacity={op} />;
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.65}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#1A1220" />
      {(k === 'shape' || k === 'woman' || k === 'astray' || k === 'lone' || k === 'amrbolt' || k === 'amrgo' || k === 'stranger') && <g>
        <Sky k={k === 'amrbolt' || k === 'amrgo' ? 'storm' : 'night'} horizon={-120} stars moon={k === 'woman' ? [700, -700] : null} />
        <L p={0.5}><Dunes y={-80} h={100} seed={5} color="#3E3858" /><Bolt x={600} y={-100} top={-1100} t={bt} s={0.7} seed={9} /></L>
        <L><Ground y={60} color={SAND.night} lip="#7E7698" />
          {k === 'shape' && <g><Glow x={300} y={-300} r={420} color={['#FF7A4A', '#7AFFB0', '#7A9AFF', '#FF4A9A'][Math.floor(f / 20) % 4]} o={0.3} />
            <g transform={`translate(300,60) scale(${1 + Math.sin(f / 9) * 0.15},${1 - Math.sin(f / 9) * 0.12}) translate(-300,-60)`}>{Math.floor(f / 30) % 2 === 0 ? sil(300, 60, 0.9, 0.9) : <g><ellipse cx={300} cy={-200} rx={120} ry={260} fill="#0E0A16" /><circle cx={300} cy={-500} r={90} fill="#0E0A16" /><circle cx={270} cy={-510} r={12} fill="#FFD27A" /><circle cx={330} cy={-510} r={12} fill="#FFD27A" /></g>}</g>
            <Puppet look={man(2)} pose={{ ...EMO.scared, ...G.protect, tremble: 0.6 }} x={-600} y={60} s={0.85} frame={f} /></g>}
          {k === 'woman' && <g>{sil(200, 60, 1.0, 0.4 + 0.6 * clamp(f / 30))}<Glow x={200} y={-300} r={500} color="#C9B8FF" o={0.15} /></g>}
          {k === 'astray' && <g>{sil(500 + Math.sin(f / 40) * 60, 60, 0.85, 0.75 + Math.sin(f / 15) * 0.15)}<Puppet look={man(1)} pose={{ ...EMO.neutral, wide: 1.2, ...walk(f, { dir: 1, cps: 0.8 }).pose }} x={-700 + E.inOut(clamp(f / 120)) * 500} y={60} s={0.85} frame={f} />
            <path d="M-1600,140 L-300,140" stroke="#8A7A6A" strokeWidth={10} strokeDasharray="40 30" /><path d="M-300,140 Q100,160 400,260" stroke="#FFD27A" strokeWidth={8} strokeDasharray="20 16" opacity={0.7} /></g>}
          {k === 'lone' && <g><Puppet look={man(3)} pose={{ ...EMO.scared, ...walk(f, { dir: 1, cps: 0.7 }).pose }} x={0} y={60} s={0.85} frame={f} opacity={1 - app * 0.8} /><Wash color="#0A0612" o={app * 0.5} /></g>}
          {k === 'stranger' && <g><BlackTent x={-700} y={64} s={0.7} lit={0.8} /><Puppet look={{ ...SC.sada, top: '#3A3440' }} pose={{ ...EMO.neutral, ...G.behind, turn: 0.4 }} x={500} y={60} s={0.85} frame={f} opacity={0.8} /><Tag text="?" x={0.62} y={0.3} at={4} /></g>}
          {(k === 'amrbolt' || k === 'amrgo') && <g><BlackTent x={-900} y={64} s={0.7} lit={0.8} />
            {k === 'amrbolt' && <People who={[['amr', 'shock', -400], ['sada', 'gaze', 150], [2, 'cling', 450], [3, 'cling', 600]]} f={f} tE={tE} />}
            {k === 'amrgo' && <People who={[['amr', 'grief', -500], [2, 'cry', -250], ['sada', 'leave', 150]]} f={f} tE={tE} />}</g>}
        </L>
      </g>}
      {(k === 'wed' || k === 'amr') && <g>
        <Sky k="dusk" horizon={-120} />
        <L p={0.5}><Dunes y={-80} h={100} seed={6} color="#6A4A6A" /></L>
        <L><Ground y={60} color="#8A6A5A" lip="#AA8A7A" /><BlackTent x={-300} y={64} s={0.9} lit={0.9} />
          {k === 'wed' && <People who={[['m1', 'smile', -700], ['sada', 'smile', 380], ['k2', 'clap', 750]]} f={f} tE={tE} />}
          {k === 'amr' && <People who={[['amr', 'smile', -700], ['sada', 'tender', 300], [2, 'smile', 600], [4, 'smile', 800]]} f={f} tE={tE} />}
        </L>
      </g>}
      {k === 'granny' && <g>
        <L p={0.6}><Wall color="#3A2A3A" stripe="#2E222E" floorY={60} wain="#2A1E2A" /></L>
        <L><rect x={-2000} y={60} width={4000} height={1200} fill="#4A3828" />
          <People who={[['umm', 'tell', -500], [2, 'scared', 0], [3, 'listen', 300], [4, 'scared', 560]]} f={f} tE={tE} />
          <g transform={`translate(-80,${-600 + Math.sin(f / 20) * 10})`}><ellipse cx={0} cy={-90} rx={220} ry={160} fill="#2A2030" stroke="#C9A46A" strokeWidth={6} /><g transform="translate(0,40) scale(0.32)">{sil(0, 0, 1)}</g></g>
          <OilLamp x={900} y={160} s={1.4} /><Glow x={900} y={0} r={760} color="#FFB04A" o={0.4} />
        </L>
      </g>}
      <L p={1}><rect x={-1300} y={-1060} width={2600} height={1360} fill="none" stroke="#C9A46A" strokeWidth={26} /><rect x={-1260} y={-1020} width={2520} height={1280} fill="none" stroke="#6A4A2A" strokeWidth={8} /></L>
      {bt > 0 && <Wash color="#DDE8FF" o={flash(bt) * 0.7} mode="screen" />}
      <Wash color="#3A1A2A" o={0.14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. close-ups ----------
/** o.kind: eyes (Sa'da's eyes, the fire in them), skin (a water skin held out), tracks (footprints turn into hoof marks), flap (a hand ties the door flap; rain outside),
 *  dates (a hand takes a date from a bowl), coins (a few coins: the dowry), bolt (a big lightning bolt), song (the song in the dark), book (an old manuscript page),
 *  dry (cracked earth), glass (a hand on a rainy window), wet (footprints under a window in wet sand, coming and going), kiss (a mother's kiss on a child's head) */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'eyes';
  const after = (d = 20) => clamp((f - tE) / d);
  const bright = k === 'dates' || k === 'coins' || k === 'book' || k === 'dry';
  const bt = k === 'bolt' ? strike(f, 6, 45) : k === 'glass' ? strike(f, Math.max(10, tE), 80) : 0;
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={0.62}>
      {k === 'bolt' ? <Sky k="storm" horizon={-100} /> : <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={bright ? (k === 'book' ? '#3A2A22' : k === 'dry' ? '#C9A07A' : '#6A4A2A') : '#120E1A'} /></L>}
      {k === 'bolt' && <Clouds k="storm" y={-800} n={6} />}
      <L>
        {k === 'eyes' && <g transform="translate(0,-320)"><rect x={-700} y={-170} width={1400} height={340} rx={40} fill="#D2A07A" />{[-260, 260].map((ex, i) => <g key={i} transform={`translate(${ex},0)`}><path d="M-170,0 Q0,-130 170,0 Q0,120 -170,0 Z" fill="#F4EEE6" stroke="#0E0A12" strokeWidth={14} /><circle cx={Math.sin(f / 40) * 14} cy={0} r={56} fill="#8A6A1A" /><circle cx={Math.sin(f / 40) * 14} cy={0} r={26} fill="#0E0A12" /><circle cx={Math.sin(f / 40) * 14 + 14} cy={-12} r={14} fill="#FFB04A" opacity={0.6 + Math.sin(f / 7) * 0.35} /></g>)}<rect x={-720} y={-360} width={1440} height={200} fill="#0E0A12" /><Glow x={0} y={0} r={700} color="#FF9A3A" o={0.18 + Math.sin(f / 6) * 0.05} /></g>}
        {k === 'skin' && <g><rect x={-2000} y={60} width={4000} height={1200} fill={SAND.nightNear} /><g transform={`translate(${-200 + E.out(after(30)) * 220},-280) rotate(${-10 + Math.sin(f / 20) * 3})`}><path d="M-160,-60 Q-200,120 0,160 Q200,120 160,-60 Q60,-110 -160,-60 Z" fill="#8A5A3A" stroke="#2a1420" strokeWidth={8} /><path d="M120,-80 l60,-80" stroke="#6A4630" strokeWidth={30} strokeLinecap="round" /></g><Campfire x={-700} y={60} s={0.9} f={f} /></g>}
        {k === 'tracks' && <g><rect x={-2000} y={-1200} width={4000} height={2400} fill={o.wet ? '#5A5070' : '#6E6684'} /><Tracks x0={-1300} y0={-260} n={10} dx={290} dy={-6} t={after(90)} s={1.6} turn={0.3} vanish={o.vanish ?? false} color="#2A2438" /></g>}
        {k === 'flap' && <g><TentDoor open={0.25 - after(40) * 0.25} f={f}><g><rect x={-800} y={-1200} width={1600} height={1300} fill="#1B2A55" /><Rain f={f} o={0.6} w={900} top={-1100} bottom={100} n={30} /></g></TentDoor><path d={`M300,-640 q${Math.sin(f / 4) * 40},40 0,90 q${-Math.sin(f / 4) * 40},40 0,90`} stroke="#C9A46A" strokeWidth={18} fill="none" /><g transform={`translate(${380 + Math.sin(f / 4) * 20},-560)`}><ellipse cx={0} cy={0} rx={70} ry={50} fill="#B87D55" stroke="#2a1420" strokeWidth={6} /></g></g>}
        {k === 'dates' && <g transform="translate(0,60)"><ellipse cx={0} cy={-60} rx={420} ry={110} fill="#C9A46A" stroke="#2a1420" strokeWidth={8} />{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={-300 + (i % 6) * 120} cy={-90 + Math.floor(i / 6) * 50} rx={44} ry={24} fill="#5A2A1A" stroke="#2a1420" strokeWidth={4} />)}<g transform={`translate(${60 + Math.sin(f / 14) * 20},${-260 - Math.abs(Math.sin(f / 14)) * 160})`}><ellipse cx={0} cy={0} rx={80} ry={60} fill="#D2A07A" stroke="#2a1420" strokeWidth={6} /><ellipse cx={0} cy={40} rx={40} ry={22} fill="#5A2A1A" /></g></g>}
        {k === 'coins' && <g transform="translate(0,0)">{Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${-300 + i * 150},${-200 + Math.sin(f / 10 + i) * 10})`}><circle r={60} fill="#D9A441" stroke="#2a1420" strokeWidth={6} /><circle r={40} fill="none" stroke="#A8782A" strokeWidth={5} /></g>)}<path d="M-500,-420 L500,-420" stroke="#FFF6DA" strokeWidth={0} /></g>}
        {k === 'bolt' && <g><Dunes y={-40} h={140} seed={15} color={bt > 0 ? '#C8C8E0' : '#3A3456'} /><Bolt x={100} y={-60} top={-1200} t={bt} s={1.3} seed={o.n} /><Rain f={f} o={0.5} /></g>}
        {k === 'song' && <g><Song x={0} y={-150} f={f} s={1.5} /></g>}
        {k === 'book' && <g transform="translate(0,-260)"><path d="M-760,-300 Q-380,-360 0,-300 Q380,-360 760,-300 L760,320 Q380,260 0,320 Q-380,260 -760,320 Z" fill="#E8D8B0" stroke="#2a1420" strokeWidth={8} /><path d="M0,-300 L0,320" stroke="#B89A6A" strokeWidth={8} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-680},${-220 + i * 58} L-80,${-220 + i * 58} M80,${-220 + i * 58} L680,${-220 + i * 58}`} stroke="#6A4A2A" strokeWidth={8} strokeDasharray={`${40 + (i % 3) * 20} 18`} opacity={0.7} />)}<path d="M240,-240 q80,-40 160,0" stroke="#8A2A1A" strokeWidth={10} fill="none" /><g opacity={after(30)}><circle cx={-380} cy={20} r={120} fill="none" stroke="#8A2A1A" strokeWidth={8} /><g transform="translate(-380,140) scale(0.3)"><Puppet look={SC.sada} pose={{ ...EMO.neutral, ...G.behind }} x={0} y={0} s={1} frame={f} /></g></g></g>}
        {k === 'dry' && <g><rect x={-2000} y={-800} width={4000} height={2000} fill="#C9A07A" />{Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${-1600 + (i % 8) * 420 + (Math.floor(i / 8) % 2) * 200},${-500 + Math.floor(i / 8) * 220} l90,40 l-30,80 l110,30`} stroke="#7A5A3A" strokeWidth={10} fill="none" strokeLinecap="round" />)}<path d="M-200,-100 q100,-200 140,-40 q20,-200 120,-60" stroke="#8A7A4A" strokeWidth={14} fill="none" /></g>}
        {k === 'glass' && <g><rect x={-1500} y={-1100} width={3000} height={1300} fill="#0E1430" /><Bolt x={300} y={-200} top={-1100} t={bt} s={0.7} seed={7} />{bt > 0 && <rect x={-1500} y={-1100} width={3000} height={1300} fill="#DDE8FF" opacity={flash(bt) * 0.7} />}{Array.from({ length: 26 }, (_, i) => { const ph = (f / 40 + i * 0.37) % 1; return <path key={i} d={`M${-1300 + ((i * 397) % 2600)},${-1000 + ph * 1100} l-4,50`} stroke="#AFC6E8" strokeWidth={8} opacity={0.6} strokeLinecap="round" />; })}<g transform={`translate(${-80 + Math.sin(f / 30) * 6},-420)`}><path d="M-120,180 L-120,-40 Q-120,-80 -90,-80 L-90,-180 Q-90,-220 -60,-220 Q-30,-220 -30,-180 L-30,-200 Q-30,-240 0,-240 Q30,-240 30,-200 L30,-180 Q30,-220 60,-220 Q90,-220 90,-180 L90,-60 Q120,-120 150,-80 Q170,-40 110,60 L60,180 Z" fill="#B07550" stroke="#2a1420" strokeWidth={8} opacity={0.95} /></g><Song x={600} y={-500} f={f} s={0.7} o={0.8} /></g>}
        {k === 'wet' && <g><rect x={-2000} y={-1200} width={4000} height={2400} fill="#8A7A6A" /><rect x={-2000} y={-1200} width={4000} height={900} fill="#E9E2D2" /><rect x={-2000} y={-320} width={4000} height={20} fill="#B8A890" /><rect x={-240} y={-680} width={480} height={300} fill="#1E2A4A" stroke="#2a1420" strokeWidth={12} /><path d="M0,-680 L0,-380" stroke="#2a1420" strokeWidth={8} /><Tracks x0={1150} y0={80} n={7} dx={-170} dy={-34} t={after(60)} s={1.4} turn={2} vanish={false} color="#4A3A2E" /><Tracks x0={130} y0={-130} n={7} dx={170} dy={36} t={clamp(after(60) * 1.6 - 0.6)} s={1.4} turn={2} vanish={false} color="#5A4A3E" />{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={-1500 + i * 420} cy={180 + (i % 3) * 60} rx={140} ry={18} fill="#9AA6B8" opacity={0.35 + Math.sin(f / 20 + i) * 0.1} />)}</g>}
        {k === 'kiss' && <g><rect x={-2000} y={-1200} width={4000} height={2400} fill="#221C26" /><Rain f={f} o={0.3} /><Puppet look={SC.amer} pose={{ ...EMO.scared, tear: 1, headTilt: -6 }} x={250} y={400} s={1.4} frame={f} /><Puppet look={SC.sada} pose={{ ...EMO.grieving, lids: 0.8, lean: 30, lhx: 160, lhy: -300, rhx: 220, rhy: -320, headTilt: 20 }} x={-250} y={500} s={1.5} frame={f} /></g>}
      </L>
      {bt > 0 && <Wash color="#DDE8FF" o={flash(bt) * 0.5} mode="screen" />}
      <Motes o={0.3} n={12} color={k === 'song' ? '#C9B8FF' : '#FFB07A'} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. map of the Gulf ----------
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? -300, y: o.mcy ?? -450, w: o.mw ?? 2400, h: (o.mw ?? 2400) * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><GulfMap f={f} route={0} pins={pins} />
        {o.desert && <g opacity={0.35 * clamp((f - tE) / 20)}>{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-1500 + i * 120},${-300 + i * 70} q120,-40 240,0 t240,0`} stroke="#A8783A" strokeWidth={14} fill="none" />)}</g>}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. dark card: a question, or the old verse in Arabic ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const bt = o.bolt ? strike(f, 10, 90) : 0;
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#140E1C'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#22182C" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#9A8AFF'} o={0.16 + Math.sin(f / 20) * 0.04} />
        <Bolt x={800} y={-200} top={-1300} t={bt} s={0.6} seed={5} /></L>
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#C9B8FF" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      {o.ar && <L><text x={0} y={-430} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={118} fill="#FFF6DA" stroke="#2a1410" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 14)}>{o.ar}</text>
        {o.ar2 && <text x={0} y={-270} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={118} fill="#C9B8FF" stroke="#2a1410" strokeWidth={10} paintOrder="stroke" opacity={clamp((f - 14) / 14)}>{o.ar2}</text>}</L>}
      {o.song && <L><Song x={0} y={-200} f={f} s={1.2} /></L>}
      {bt > 0 && <Wash color="#DDE8FF" o={flash(bt) * 0.5} mode="screen" />}
      <Motes o={0.45} n={16} color="#C9B8FF" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const bt = Math.max(strike(f, 8), strike(f, 60));
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.65}>
      <Sky k="storm" horizon={-100} /><Clouds k="storm" y={-800} n={6} />
      <L p={0.3}><Dunes y={-90} h={120} seed={4} color={bt > 0 ? '#B8B8D8' : '#3E3858'} /><Bolt x={650} y={-120} top={-1200} t={bt} s={0.8} seed={2} /></L>
      <L p={0.7}><Dunes y={40} h={90} seed={9} color={SAND.night} /><BlackTent x={-700} y={60} s={0.45} lit={0.9} /><Puppet look={SC.sada} pose={{ ...EMO.neutral, ...walk(f, { dir: 1, cps: 0.6 }).pose, turn: 0.9 }} x={-300 + clamp(f / 120) * 250} y={60} s={0.4} frame={f} opacity={0.9 - clamp(f / 120) * 0.5} /></L>
      <L p={1.05}><Rain f={f} o={0.35} /></L>
      <Wash color="#140A1A" o={0.3} />
      {bt > 0 && <Wash color="#DDE8FF" o={flash(bt) * 0.6} mode="screen" />}
      <L><text x={0} y={-600} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={210} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>السعلوة</text>
        <text x={0} y={-460} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={76} fill="#C9B8FF" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>THE SI'LUWA</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. today: the modern room ----------
/** o: who, bolt (cue: lightning in the window), song {at} (the song outside the window), cx, cw, v */
export const Home = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const bt = o.bolt ? (o.bolt === true ? strike(f, 14, 90) : Math.max(strike(f, at(tw(o.n, String(o.bolt), 0.4))), strike(f, at(tw(o.n, String(o.bolt), 0.4)) + 80))) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 0)} vignette={0.5}>
      <L p={0.85}><ModernRoom f={f} bolt={bt} rain={o.rain === false ? 0 : 1} winx={o.winx ?? 700} />
        {o.song && <Song x={(o.winx ?? 700) + 120} y={-700} f={f} s={0.45} o={o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1} />}</L>
      <L><People who={o.who ?? []} f={f} tE={tE} /></L>
      {bt > 0 && <Wash color="#DDE8FF" o={flash(bt) * 0.35} mode="screen" />}
      <Wash color="#1A1030" o={0.12} />
      {words(o, at)}
    </Scene>
  );
};
