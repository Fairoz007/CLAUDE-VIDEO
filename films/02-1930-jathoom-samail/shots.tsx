// Al-Mughayyab: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; the falaj runs, lamps flicker, palms sway, the light drifts between graves.
import React from 'react';
import { E, clamp, kfPose } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Motes, Sky, Clouds, Palm } from '../engine/nature';
import { Ground } from '../engine/sets';
import { Puppet, Look } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { OmanMap, OMAP, Pin, Stall, Dallah, Sidr, WindLines, Camel as LoadCamel } from './bahlakit';
import { BlackTent, Campfire, Camel, Dune, Dunes, SAND } from './dukit';
import { Falaj, Mosque } from './duwkit';
import { Dog, Song } from './silkit';
import { Bier, Flock, Grave, Graveyard, Hajar, Hand, MC, MudHouse, NizwaFort, OldBook, Palms, Quarter, Room, Shade, Wisp, kid, man, wom } from './mughkit';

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
  if (o.big) out.push(<Big key="big" text={o.big.text ?? ''} sub={o.big.sub} count={o.big.count ? [o.big.count[0], o.big.count[1], 26] : undefined} suffix={o.big.suffix} x={o.big.x ?? 0.5} y={o.big.y ?? 0.08} at={at(tw(o.n, o.big.w, 0.15)) - 3} />);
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
// time 0..1 of an option given as true (from the start), a cue word (from that word) or a number
export const fromCue = (o: O, v: any, f: number, at: (s: number) => number, d = 20, fr = 0.45): number => {
  if (v === undefined || v === false) return 0;
  if (typeof v === 'number') return v;
  if (v === true) return 1;
  return clamp((f - at(tw(o.n, String(v), fr))) / d);
};
export const SKY: Record<string, any> = { day: 'clear', dusk: 'dusk', night: 'night', dawn: 'dawn', gold: 'gold', noon: 'noon' };
export const darkOf = (k: string) => (k === 'night' ? 0.5 : k === 'dawn' ? 0.25 : k === 'dusk' ? 0.15 : 0);
export const grade = (k: string) => <>
  {k === 'night' && <Wash color="#141038" o={0.3} />}
  {k === 'dawn' && <Wash color="#7A8AFF" o={0.12} mode="soft-light" />}
  {k === 'dusk' && <Wash color="#FF8A5A" o={0.16} mode="soft-light" />}
  {k === 'gold' && <Wash color="#FFB060" o={0.14} mode="soft-light" />}
  {k === 'day' && <Wash color="#FFE6A0" o={0.1} mode="soft-light" />}
</>;

// ---------- people and their acting ----------
type Who = [string | number, string, number, number?, number?]; // [cast key | 'm1' man | 'w1' woman | 'k1' child, act, x, y, opacity]
const lookOf = (c: string | number): Look => (typeof c === 'number' ? kid(c) : /^m\d+$/.test(c) ? man(+c.slice(1)) : /^w\d+$/.test(c) ? wom(+c.slice(1)) : /^k\d+$/.test(c) ? kid(+c.slice(1)) : MC[c] ?? kid(1));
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
    case 'shock': return { ...kfPose(f, [[0, EMO.worried], [Math.max(1, tE), EMO.shocked]]), ...sway, ...G.face };
    case 'freeze': return { ...EMO.shocked, wide: 1.3, tremble: 0.3, ...G.behind, headTilt: Math.sin(f / 50) * 2 };
    case 'angry': return { ...EMO.determined, browIn: 10, smile: 0, talk: 1, ...G.point, headTilt: Math.sin(f / 10) * 4 };
    case 'dismiss': return { ...EMO.determined, browIn: 8, smile: 0, talk: 1, ...G.dismiss, headTilt: Math.sin(f / 10) * 4 };
    case 'point': return { ...EMO.shocked, ...G.reach, rhx: 230, rhy: -430, eyeX: 6, headTilt: -4 };
    case 'stare': return { ...EMO.neutral, wide: 1.2, smile: 0, eyeX: 3, headTilt: Math.sin(f / 50) * 2, ...G.behind };
    case 'gaze': return { ...EMO.neutral, wide: 1.25, smile: 0, eyeX: 7, eyeY: -3, headTilt: -6 + Math.sin(f / 60) * 2, ...G.clasp };
    case 'look': return { ...EMO.worried, turn: 0.5, eyeX: 6, headTilt: Math.sin(f / 30) * 4, ...G.behind };
    case 'away': return { ...EMO.neutral, turn: 0.9, headTilt: Math.sin(f / 40) * 3, ...G.behind };
    case 'sing': return { ...EMO.tender, lids: 0.45, open: 0.25 + Math.sin(f / 9) * 0.15, headTilt: 8 + Math.sin(f / 26) * 5, ...G.clasp };
    case 'blank': return { ...EMO.neutral, lids: 0.35, smile: 0, wide: 0.9, headTilt: 4 + Math.sin(f / 50) * 3, ...G.behind };
    case 'offer': return { ...EMO.warm, ...G.reach, rhx: 220, rhy: -330, turn: clamp((f - tE) / 20) * 0.7, headTilt: 6 };
    case 'palm': return { ...EMO.tender, lhx: -230 * clamp((f - tE + 20) / 20), lhy: -380, ...G.behind, headTilt: 6 };
    case 'stick': return { ...EMO.worried, lhx: -40, lhy: -260, rhx: 120, rhy: -330, headTilt: Math.sin(f / 20) * 3 };
    case 'carry': return { ...EMO.grieving, lids: 0.5, lhx: -40, lhy: -560, rhx: 40, rhy: -560, headTilt: 8 };
    case 'pray': return { ...EMO.tender, talk: 1, lhx: -90, lhy: -440, rhx: 90, rhy: -440, headTilt: -8 };
    case 'tender': return { ...EMO.tender, ...sway, ...G.reach };
    case 'hug': return { ...EMO.tender, lhx: 120, lhy: -300, rhx: 190, rhy: -300, headTilt: 10 };
    case 'cling': return { ...EMO.scared, tremble: 0.5, lhx: 140, lhy: -260, rhx: 170, rhy: -280, headTilt: 10 };
    case 'cry': return { ...EMO.grieving, tear: 1, ...G.face, headTilt: 10 + Math.sin(f / 8) * 3 };
    case 'grief': return { ...EMO.grieving, lids: 0.5, ...G.clasp, headTilt: 14 };
    case 'comfort': return { ...EMO.tender, lhx: 160, lhy: -380, rhx: 60, rhy: -260, headTilt: 12 + Math.sin(f / 20) * 3 };
    case 'kneel': return { ...EMO.tender, lean: 26, lhx: 140, lhy: -200, rhx: 200, rhy: -220, headTilt: 18 + Math.sin(f / 20) * 4 };
    case 'cloth': return { ...EMO.worried, lean: 22, lhx: 150, lhy: -230 + Math.sin(f / 14) * 16, rhx: 220, rhy: -250, headTilt: 16 };
    case 'work': return { ...EMO.warm, lean: 18, lhx: 80, lhy: -150 + Math.sin(f / 6) * 30, rhx: 160, rhy: -160 - Math.sin(f / 6) * 30, headTilt: 12 };
    case 'dig': return { ...EMO.neutral, lids: 0.3, smile: 0, lean: 24, lhx: 120, lhy: -200 + Math.sin(f / 7) * 50, rhx: 180, rhy: -220 + Math.sin(f / 7) * 50, headTilt: 10 };
    case 'clap': return { ...EMO.happy, open: 0.5, lhx: 60, lhy: -420 + Math.abs(Math.sin(f / 5)) * 30, rhx: 90, rhy: -420 + Math.abs(Math.sin(f / 5)) * 30, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'sit': return { ...EMO.neutral, wide: 1.1, smile: 0, eyeX: 2, headTilt: Math.sin(f / 50) * 2, ...G.clasp };
    case 'smile': return { ...EMO.happy, ...sway, ...G.behind };
    case 'proud': return { ...EMO.proud, ...sway, talk: 1, ...G.hips };
    case 'tired': return { ...EMO.neutral, lids: 0.5, smile: 0, lean: 10, ...G.brace, headTilt: 12 };
    case 'dizzy': return { ...EMO.worried, lids: 0.6, smile: 0, lean: 8, ...G.face, headTilt: 12 + Math.sin(f / 9) * 8 };
    case 'nod': return { ...EMO.warm, headTilt: Math.sin(f / 8) * 8, ...G.chin };
    case 'shake': return { ...EMO.neutral, smile: 0, turn: Math.sin(f / 7) * 0.3, ...G.behind };
    case 'shrug': return { ...EMO.warm, shrug: 1, talk: 1, ...G.chest };
    case 'sell': return { ...EMO.happy, talk: 1, ...G.reach, rhx: 220, rhy: -360, headTilt: Math.sin(f / 12 + i) * 6 };
    case 'idle': return { ...EMO.neutral, ...sway, ...G.behind };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
const STICK = new Set(['stick', 'walks']);
export const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
  <g>{who.map(([c, a, x, y, op], i) => {
    const look = lookOf(c), ks = (look.child ? 0.66 : 1) * s, yy = y ?? 60, opc = op ?? 1;
    if (a === 'lie' || a === 'sick') return <Puppet key={i} look={look} pose={{ ...(a === 'sick' ? EMO.worried : EMO.neutral), lids: a === 'sick' ? 0.7 : 1, smile: 0, open: 0.05, tremble: a === 'sick' ? 0.4 : 0 }} x={x} y={yy + Math.sin(f / 30 + i) * (a === 'sick' ? 4 : 1)} s={ks} rot={-90} frame={f + i * 5} opacity={opc} />;
    if (a === 'wake') return <Puppet key={i} look={look} pose={{ ...EMO.worried, lids: 0, eyeX: Math.sin(f / 30) * 6, ...G.brace }} x={x} y={yy} s={ks} rot={-70 * (1 - clamp(f / 30))} frame={f} opacity={opc} />;
    if (a === 'run' || a === 'runl') {
      const dir = a === 'runl' ? -1 : 1; const r = run(f + i * 7, { dir, cps: 1.4 });
      return <Puppet key={i} look={look} pose={{ ...EMO.determined, ...r.pose }} x={x + clamp(r.dx / 1500, -0.3, 0.3) * 1500} y={yy} s={ks} frame={f + i * 5} opacity={opc} />;
    }
    if (a === 'leave' || a === 'leavel') {
      const dir = a === 'leavel' ? -1 : 1; const wk = walk(f + i * 9, { dir, cps: 0.8 });
      const fade = clamp((f - tE) / 50);
      return <Puppet key={i} look={look} pose={{ ...EMO.neutral, ...wk.pose, turn: 0.95 * dir }} x={x + dir * clamp(f / 90, 0, 1.6) * 420} y={yy - clamp(f / 90, 0, 1.6) * 40} s={ks * (1 - clamp(f / 90, 0, 1.6) * 0.12)} frame={f + i * 5} opacity={opc * (1 - fade * 0.95)} />;
    }
    const wk = a === 'walk' || a === 'walkl' || a === 'creep' || a === 'walks' || a === 'carryw' ? walk(f + i * 9, { dir: a === 'walkl' ? -1 : 1, cps: a === 'creep' || a === 'carryw' ? 0.6 : 1.0 }) : null;
    const pose = a === 'creep' ? { ...EMO.worried, ...G.behind, lean: 12 } : a === 'walks' ? act(f, 'stick', i, tE) : a === 'carryw' ? act(f, 'carry', i, tE) : act(f, wk ? 'look' : a, i, tE);
    const px = x + (wk ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 : Math.sin(f / 40 + i) * 10);
    const stick = STICK.has(a);
    const keepHands = a === 'carryw' ? { lhx: -40, lhy: -560, rhx: 40, rhy: -560 } : stick ? { rhx: 120, rhy: -330 } : {};
    return <g key={i}><Puppet look={look} pose={wk ? { ...pose, ...wk.pose, ...keepHands } : pose} x={px} y={yy} s={ks} frame={f + i * 5} opacity={opc} />
      {stick && <path d={`M${px + 120 * ks},${yy - 360 * ks} L${px + 170 * ks},${yy}`} stroke="#6A4630" strokeWidth={14 * ks} strokeLinecap="round" opacity={opc} />}
      {a === 'cloth' && <rect x={px + 170 * ks} y={yy - 260 * ks + Math.sin(f / 14) * 16} width={110 * ks} height={40 * ks} rx={10} fill="#E8E2D2" stroke="#2a1420" strokeWidth={4} />}
      {a === 'sell' && <ellipse cx={px + 230 * ks} cy={yy - 370 * ks} rx={50 * ks} ry={22 * ks} fill="#7A3A22" stroke="#2a1420" strokeWidth={3} />}
    </g>;
  })}</g>
);

// ---------- 1. the lane: the mud quarter of Nizwa ----------
/** o: k, fort (x | false), fs, houses [{x, lamp, lit, w}], dogs [{x, y}], stalls (true), wisp {x,y}, wind, caravan (n camels walking in), palms, who, cx, cy, cw, v */
export const Lane = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'day', d = darkOf(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2400;
  const houses = o.houses ?? [{ x: -900 }, { x: 900 }];
  const lit = k === 'night' || k === 'dusk' ? 0.85 : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={k === 'night' ? 0.68 : 0.38}>
      <Sky k={SKY[k]} horizon={-220} stars={k === 'night'} moon={k === 'night' ? [-900, -860] : null} sun={k === 'day' ? [900, -800, 80] : k === 'dusk' ? [-700, -300, 110] : null} />
      <L p={0.2}><Hajar y={-220} color={k === 'night' ? '#2E2A4A' : k === 'dusk' ? '#7A4A5A' : '#8A6A7A'} seed={2} /></L>
      <L p={0.4}>{o.fort !== false && <NizwaFort x={o.fort ?? 700} y={-150} s={o.fs ?? 0.75} dark={d} glow={lit} f={f} />}
        {o.palms !== false && <Palms y={-120} n={7} s={1.1} seed={4} dark={k === 'night' ? '#1a1430' : undefined} />}</L>
      <L p={0.62}><Quarter y={-40} s={0.62} seed={o.seed ?? 5} dark={d} lit={lit} f={f} />
        {(o.dogs ?? []).map((g: any, i: number) => <Dog key={i} x={g.x} y={g.y ?? -260} s={0.8} f={f} dir={g.dir ?? 1} bark={g.bark ?? true} dark={d} />)}</L>
      <L>
        <Ground y={60} color={mix2('#D9AE7E', d)} lip={k === 'night' ? '#6E6684' : '#F2D2A0'} />
        {houses.map((h: any, i: number) => <MudHouse key={i} x={h.x} y={64} w={h.w ?? 560} h={h.h ?? 440} seed={i + 7} dark={d} lit={h.lit ?? lit} lamp={h.lamp === undefined ? 0 : fromCue(o, h.lamp, f, at, 20)} f={f} />)}
        {o.stalls && <g>{[-700, 0, 700].map((sx, i) => <Stall key={sx} x={sx} y={70} s={0.95} awn={['#B5473C', '#2F6B55', '#C9A23A'][i]} goods={i === 1 ? 'jars' : 'dates'} f={f} />)}<Dallah x={420} y={-90} s={0.9} steam={1} f={f} />
          <g transform="translate(-300,-110)">{[0, 1, 2].map((j) => <path key={j} d={`M${j * 70},0 l0,-170 l12,-24 l12,24 l0,170 Z`} fill="#D8D8E0" stroke="#2a1420" strokeWidth={3} />)}</g></g>}
        {o.caravan && Array.from({ length: o.caravan }, (_, i) => <LoadCamel key={i} x={(o.cvx ?? -1400) + i * 380 + clamp(f / 150) * 400} y={70 - (i % 2) * 20} s={0.6} f={f} seed={i * 3} dark={d} />)}
        <People who={o.who ?? []} f={f} tE={tE} />
        {o.wisp && <Wisp x={o.wisp.x ?? 0} y={o.wisp.y ?? -200} f={f} o={o.wisp.at ? fromCue(o, o.wisp.at, f, at, 20) : 1} />}
        {o.song && <Song x={o.song.x ?? 0} y={o.song.y ?? -600} f={f} s={o.song.s ?? 0.6} color="#FFE3A6" o={o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1} />}
      </L>
      {o.wind && <L p={1.1}><WindLines x={0} y={-500} f={f} n={8} w={2600} o={0.7} /></L>}
      {lit > 0 && houses.some((h: any) => h.lamp !== undefined) && <Glow x={houses[0].x} y={-100} r={600} color="#FFB04A" o={0.12} />}
      {grade(k)}
      {words(o, at)}
    </Scene>
  );
};
export const mix2 = (c: string, d: number) => { const n = (h: string) => parseInt(h, 16); const a = c.slice(1), b = '1a0f2e'; return '#' + [0, 2, 4].map((j) => Math.round(n(a.slice(j, j + 2)) * (1 - d) + n(b.slice(j, j + 2)) * d).toString(16).padStart(2, '0')).join(''); };

// ---------- 2. the falaj in the palm grove ----------
/** o: k, who, song {x,y,at}, water (stone the girl slips on: cue), mosque (x), cx, cy, cw, v */
export const Grove = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'day', d = darkOf(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2200;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -400, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={k === 'night' ? 0.68 : 0.36}>
      <Sky k={SKY[k]} horizon={-200} stars={k === 'night'} moon={k === 'night' ? [800, -860] : null} sun={k === 'day' ? [-900, -780, 80] : k === 'dusk' ? [800, -280, 110] : null} />
      <L p={0.2}><Hajar y={-200} color={k === 'night' ? '#2E2A4A' : k === 'dusk' ? '#7A4A5A' : '#8A6A7A'} seed={5} /></L>
      <L p={0.45}>{o.mosque !== undefined && <Mosque x={o.mosque} y={-80} s={0.7} lit={k === 'night' || k === 'dusk' ? 1 : 0} />}<Palms y={-60} n={9} s={1.2} seed={8} dark={k === 'night' ? '#1a1430' : undefined} wind={0.06} /></L>
      <L p={0.75}><Palms y={10} n={5} s={1.6} seed={2} x0={-2800} x1={2800} dark={k === 'night' ? '#1a1430' : undefined} wind={0.07} /></L>
      <L>
        <Ground y={60} color={mix2('#B89A62', d)} lip={k === 'night' ? '#6E6684' : '#E2C890'} />
        <Falaj y={150} f={f} x0={-2800} x1={2800} night={k === 'night'} h={70} />
        <People who={o.who ?? []} f={f} tE={tE} />
        {o.song && <Song x={o.song.x ?? 0} y={o.song.y ?? -600} f={f} s={o.song.s ?? 0.7} color="#FFE3A6" o={o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1} />}
        {o.wisp && <Wisp x={o.wisp.x ?? 300} y={o.wisp.y ?? -200} f={f} o={o.wisp.at ? fromCue(o, o.wisp.at, f, at, 20) : 1} />}
      </L>
      <L p={1.3} blur={2}><Palm x={o.fpx ?? 1500} y={600} s={2.4} wind={0.06} seed={9} dark={k === 'night' ? '#120E22' : undefined} /></L>
      {k === 'night' && <Wash color="#141038" o={0.3} />}
      {k !== 'night' && grade(k)}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. inside the mud room ----------
/** o: k (night|dawn|day), patient [cast, act, x] (lying on the mat), who, lamp (0..1), lampx, winx, cx, cw, v */
export const RoomS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const lamp = o.lamp === undefined ? 1 : typeof o.lamp === 'string' ? 1 - fromCue(o, o.lamp, f, at, 30) : o.lamp;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -300, w: o.cw ?? 1600, h: (o.cw ?? 1600) * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.85}><Room f={f} k={k} winx={o.winx ?? 700} lamp={lamp} lampx={o.lampx ?? -600} /></L>
      <L>
        {o.patient && <People who={[[o.patient[0], o.patient[1] ?? 'lie', o.patient[2] ?? 100, 150]]} f={f} tE={tE} />}
        <People who={o.who ?? []} f={f} tE={tE} />
        {o.herbs && <g transform="translate(-200,40)">{[0, 1, 2].map((j) => <path key={j} d={`M${j * 60},0 q-20,-120 10,-200 q30,80 10,200`} fill="#6A8A3A" stroke="#2a1420" strokeWidth={4} />)}</g>}
      </L>
      {lamp > 0 && k !== 'day' && <Glow x={o.lampx ?? -600} y={-60} r={900} color="#FFB04A" o={0.28 * lamp} />}
      {k === 'night' && <Wash color="#1A1040" o={0.2} />}
      {k === 'dawn' && <Wash color="#6A7ACF" o={0.16} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the graveyard outside the quarter ----------
/** o: k, grave {x, state, fresh, t (cue: the stone falls)}, bier {x0, x1} (carried by four men, moving), who, wisp {x,y,at}, dogs, cx, cy, cw, v */
export const GraveS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'dusk', d = darkOf(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2400;
  const g = o.grave;
  const bx = o.bier ? (o.bier.x0 ?? -900) + ((o.bier.x1 ?? 300) - (o.bier.x0 ?? -900)) * clamp(f / Math.max(60, len)) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -400, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={k === 'night' ? 0.72 : 0.45}>
      <Sky k={SKY[k]} horizon={-200} stars={k === 'night'} moon={k === 'night' ? [-800, -880] : null} sun={k === 'dusk' ? [-900, -260, 120] : k === 'day' ? [900, -800, 80] : null} />
      <L p={0.2}><Hajar y={-200} color={k === 'night' ? '#2A2644' : k === 'dusk' ? '#6A3A4A' : k === 'dawn' ? '#5A5A8A' : '#8A6A7A'} seed={7} h={600} /></L>
      <L p={0.45}>{o.town !== false && <g><Quarter y={-110} x0={-2800} x1={-600} s={0.45} seed={9} dark={d} lit={k === 'night' ? 0.8 : 0} f={f} /><NizwaFort x={-1400} y={-140} s={0.42} dark={d} glow={k === 'night' ? 0.8 : 0} f={f} /></g>}
        <Palms y={-90} x0={-200} x1={2800} n={6} s={0.9} seed={12} dark={k === 'night' ? '#1a1430' : undefined} /></L>
      <L p={0.7}><Graveyard y={-10} dark={d} seed={4} /></L>
      <L>
        <Ground y={60} color={mix2('#C9A27A', d)} lip={k === 'night' ? '#6E6684' : '#E8CCA0'} />
        <Graveyard y={70} x0={-2600} x1={-900} dark={d} seed={8} s={0.7} />
        <Graveyard y={70} x0={1000} x1={2600} dark={d} seed={11} s={0.7} />
        {g && <Grave x={g.x ?? 0} y={g.y ?? 110} s={g.s ?? 1.35} state={g.state ?? 'set'} fresh={g.fresh ?? 0} dark={d} t={g.t === undefined ? 1 : typeof g.t === 'string' ? fromCue(o, g.t, f, at, 18) : g.t} />}
        {o.bier && <g><People who={[['m1', 'carryw', bx - 280], ['m3', 'carryw', bx - 90], ['m2', 'carryw', bx + 110], ['hilal', 'carryw', bx + 300]]} f={f} tE={tE} /><Bier x={bx + 10} y={-470} s={0.9} dark={d} /></g>}
        <People who={o.who ?? []} f={f} tE={tE} />
        {o.wisp && <Wisp x={o.wisp.x ?? 300} y={o.wisp.y ?? -150} f={f} o={o.wisp.at ? fromCue(o, o.wisp.at, f, at, 20) : 1} />}
        {(o.dogs ?? []).map((dg: any, i: number) => <Dog key={i} x={dg.x} y={80} s={1.1} f={f} dir={dg.dir ?? 1} bark={dg.bark ?? true} dark={d} />)}
      </L>
      {grade(k)}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. the open desert and the Bedouin camp ----------
/** o: k (night|dawn|day|dusk|gold), tents [x], flock {x, n, dir}, camels (n), camx, load (caravan camels), fire (x), who, song {x,y,at}, crest, cx, cy, cw, v */
export const DesertS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'day', nt = k === 'night', d = nt ? 0.45 : 0;
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2400;
  const far = nt ? SAND.nightFar : k === 'dawn' ? SAND.dawnFar : k === 'dusk' || k === 'gold' ? '#C98A5A' : '#D9B47A';
  const mid = nt ? SAND.night : k === 'dawn' ? SAND.dawn : k === 'dusk' || k === 'gold' ? '#D9A06A' : '#E2BC82';
  const near = nt ? SAND.nightNear : k === 'dawn' ? '#D9AE84' : k === 'dusk' || k === 'gold' ? '#E2B07A' : '#E8C894';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={nt ? 0.7 : 0.4}>
      <Sky k={SKY[k]} horizon={-200} stars={nt} moon={nt ? [o.mx ?? 900, -860] : null} sun={k === 'day' ? [-900, -780, 80] : k === 'dusk' || k === 'gold' ? [900, -300, 120] : null} />
      <L p={0.25}><Dunes y={-170} h={90} seed={o.seed ?? 11} color={far} /></L>
      <L p={0.5}><Dunes y={-100} h={140} seed={(o.seed ?? 11) + 4} color={mid} />
        {(o.tentsfar ?? []).map((tx: number, i: number) => <BlackTent key={i} x={tx} y={-110} s={0.4} lit={nt ? 0.8 : 0} />)}</L>
      <L>
        {o.crest ? <Dune x={o.crest.x ?? 0} y={o.crest.y ?? -60} w={o.crest.w ?? 1600} color={near} /> : <Ground y={60} color={near} lip={nt ? '#7E7698' : '#FFE6B0'} />}
        {(o.tents ?? []).map((tx: number, i: number) => <BlackTent key={i} x={tx} y={64} s={0.85} lit={nt ? 0.85 : 0} />)}
        {o.fire !== undefined && <Campfire x={o.fire} y={64} s={0.7} f={f} />}
        {Array.from({ length: o.camels ?? 0 }, (_, i) => o.load
          ? <LoadCamel key={i} x={(o.camx ?? 700) + i * 340} y={70 - (i % 2) * 20} s={0.55} f={f} dir={o.camdir ?? 1} seed={i * 3} dark={d} />
          : <Camel key={i} x={(o.camx ?? 700) + i * 330} y={70 - (i % 2) * 20} s={0.55} f={f} dir={i % 2 ? -1 : 1} seed={i * 3} dark={d} walk={o.camwalk} />)}
        {o.flock && <Flock x={o.flock.x ?? -600} y={o.flock.y ?? 90} n={o.flock.n ?? 6} s={o.flock.s ?? 0.7} f={f} dark={d} dir={o.flock.dir ?? 1} spread={o.flock.spread ?? 200} />}
        <People who={o.who ?? []} f={f} tE={tE} s={o.ps ?? 1} />
        {o.shade && <Shade x={o.shade.x ?? 600} y={64} s={o.shade.s ?? 0.9} f={f} o={o.shade.o ?? 0.85} walk={1} dir={o.shade.dir ?? 1} />}
        {o.song && <Song x={o.song.x ?? 0} y={o.song.y ?? -500} f={f} s={o.song.s ?? 0.7} color="#FFE3A6" o={o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1} />}
      </L>
      {o.fire !== undefined && nt && <Glow x={o.fire} y={-60} r={800} color="#FF9A3A" o={0.2} />}
      {nt && <Wash color="#141038" o={0.28} />}
      {k === 'dawn' && <Wash color="#FF9A6A" o={0.14} mode="soft-light" />}
      {(k === 'dusk' || k === 'gold') && <Wash color="#FF8A4A" o={0.14} mode="soft-light" />}
      {k === 'day' && <Wash color="#FFE6A0" o={0.1} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. the legend as a storybook picture ----------
/** o.kind: village (a dark mud village under the moon), shadow (the shadow with a lamp over a sleeping house), family (a family grieving by a mound),
 *  worker (a pale man working a field by night), granny (a grandmother warns children by a lamp), carry (the shadow leads a small girl over the dunes),
 *  wake (a girl alone in the sand under the moon, waking), memory (the shadow walks away over the dunes with its lamp), beach (a man waking on a beach under palms),
 *  today (an Omani village today: old mud houses beside new ones) */
export const Legend = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'village';
  const app = clamp((f - tE) / 40);
  const nightK = !['beach', 'today', 'family'].includes(k);
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.65}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#1A1220" />
      <Sky k={k === 'beach' ? 'dawn' : k === 'today' ? 'clear' : k === 'family' ? 'dusk' : 'night'} horizon={-120} stars={nightK} moon={nightK ? [700, -760] : null} />
      {['village', 'shadow', 'worker', 'granny', 'family', 'today'].includes(k) && <L p={0.4}><Hajar y={-120} color={nightK ? '#2A2644' : k === 'family' ? '#6A3A4A' : '#8A6A7A'} seed={3} h={420} /></L>}
      {['carry', 'wake', 'memory'].includes(k) && <L p={0.5}><Dunes y={-80} h={100} seed={5} color="#3E3858" /></L>}
      <L>
        {['carry', 'wake', 'memory'].includes(k) ? <Ground y={60} color={SAND.night} lip="#7E7698" /> : <Ground y={60} color={k === 'beach' ? '#E2C9A0' : k === 'today' ? '#D9AE7E' : k === 'family' ? '#8A6A5A' : '#4A4262'} lip="#9A8AAA" />}
        {k === 'village' && <g><Quarter y={60} x0={-1300} x1={1300} s={0.7} seed={3} dark={0.55} lit={0.7} f={f} /><NizwaFort x={700} y={60} s={0.55} dark={0.55} glow={0.6} f={f} /></g>}
        {k === 'shadow' && <g><MudHouse x={-200} y={64} w={700} h={480} seed={4} dark={0.55} lit={0} /><Shade x={-1100 + E.inOut(clamp(f / 120)) * 500} y={64} s={1.05} f={f} walk={1} o={0.95} /></g>}
        {k === 'family' && <g><Grave x={200} y={100} state="set" fresh={1} /><People who={[['w1', 'cry', -600], ['m4', 'grief', -350], [2, 'cry', -120], ['w3', 'comfort', 600]]} f={f} tE={tE} /></g>}
        {k === 'worker' && <g><path d="M-1400,60 L1400,60 L1400,300 L-1400,300 Z" fill="#3A3048" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-1300 + i * 340},120 l200,0`} stroke="#5A4A6A" strokeWidth={14} />)}<People who={[['pale', 'dig', 0]]} f={f} tE={tE} /><Shade x={900} y={64} s={0.8} f={f} o={0.6} lamp /></g>}
        {k === 'granny' && <g><People who={[['mouza', 'warn', -500], [2, 'scared', 0], [3, 'listen', 300], [4, 'scared', 560]]} f={f} tE={tE} /><g transform={`translate(-80,${-640 + Math.sin(f / 20) * 10})`}><ellipse cx={0} cy={-90} rx={240} ry={170} fill="#2A2030" stroke="#C9A46A" strokeWidth={6} /><g transform="translate(0,40) scale(0.3)"><Puppet look={MC.pale} pose={{ ...EMO.neutral, lids: 0.35, ...G.behind }} x={0} y={0} s={1} frame={f} /></g></g>
          <g transform="translate(900,160)"><path d="M-50,0 Q-58,-40 0,-46 Q58,-40 50,0 Z" fill="#B8682E" stroke="#2a1420" strokeWidth={3} /><path d={`M40,-40 C52,-86 30,-92 42,-110 C54,-86 60,-60 44,-40 Z`} fill="#FFD15A" /></g><Glow x={900} y={60} r={760} color="#FFB04A" o={0.4} /></g>}
        {k === 'carry' && <g><Shade x={-600 + E.inOut(clamp(f / 150)) * 900} y={64} s={1.0} f={f} walk={1} /><Puppet look={MC.salma} pose={{ ...EMO.neutral, lids: 0.4, ...walk(f, { dir: 1, cps: 0.7 }).pose }} x={-1000 + E.inOut(clamp(f / 150)) * 900} y={60} s={0.62} frame={f} opacity={0.9} /></g>}
        {k === 'wake' && <People who={[['salma', 'wake', 0, 60]]} f={f} tE={tE} s={1.6} />}
        {k === 'memory' && <g><Shade x={200 + E.inOut(clamp(f / 150)) * 600} y={64} s={0.9 - clamp(f / 150) * 0.2} f={f} walk={1} o={0.95 - app * 0.5} dir={1} /><Wash color="#0A0612" o={app * 0.3} /></g>}
        {k === 'beach' && <g><path d="M-3000,-40 L3000,-40 L3000,40 L-3000,40 Z" fill="#5A9AB8" /><Palms y={-40} n={5} s={1.1} seed={6} /><People who={[['qman', 'wake', -100]]} f={f} tE={tE} /></g>}
        {k === 'today' && <g><Quarter y={60} x0={-1400} x1={0} s={0.7} seed={6} /><g transform="translate(700,60)"><rect x={-300} y={-420} width={600} height={420} fill="#F2ECE0" stroke="#2a1420" strokeWidth={4} /><rect x={-240} y={-340} width={140} height={110} fill="#6AA8C8" stroke="#2a1420" strokeWidth={4} /><rect x={80} y={-340} width={140} height={110} fill="#6AA8C8" stroke="#2a1420" strokeWidth={4} /><rect x={-50} y={-180} width={100} height={180} fill="#8A5A36" stroke="#2a1420" strokeWidth={4} /></g><People who={[['m2', 'talk', -300], [3, 'listen', -80]]} f={f} tE={tE} /></g>}
      </L>
      <L p={1}><rect x={-1300} y={-1060} width={2600} height={1360} fill="none" stroke="#C9A46A" strokeWidth={26} /><rect x={-1260} y={-1020} width={2520} height={1280} fill="none" stroke="#6A4A2A" strokeWidth={8} /></L>
      <Wash color="#3A1A2A" o={0.14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. close-ups ----------
/** o.kind: book (the old manuscript opens), poem (a page of verse with a question mark for the poet), book2 (a second book), hand (the left palm opens on its cue,
 *  scar shows), cut (the palm with a fresh cut), stone (a hand sets a stone at the head of a mound), fallen (the head stone lies on the ground), earth (the open grave,
 *  earth only), cloth (a wet cloth laid on a forehead), lamp (a small oil lamp by a door at night), nolamp (the doorstep with no lamp, warm light inside),
 *  goods (dates, silver, swords and coffee), eyes (the girl's eyes in the firelight), paper (a ruling with a stamp), shelf (modern books), song (the song in the dark),
 *  years (a counter of years on a dark wall) */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'book';
  const after = (d = 20) => clamp((f - tE) / d);
  const bright = ['book', 'book2', 'poem', 'goods', 'paper', 'shelf', 'stone', 'fallen', 'earth', 'hand', 'cut'].includes(k);
  const bg = k === 'book' || k === 'book2' || k === 'poem' || k === 'paper' ? '#3A2A22' : k === 'goods' ? '#6A4A2A' : k === 'shelf' ? '#E9E2D2' : ['stone', 'fallen', 'earth'].includes(k) ? (o.k === 'dawn' ? '#8A7AA0' : '#B8875A') : k === 'hand' || k === 'cut' ? (o.k === 'desert' ? '#C9A07A' : '#7A5A3A') : '#120E1A';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={bright ? 0.5 : 0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={bg} /></L>
      <L>
        {(k === 'book' || k === 'book2') && <OldBook x={0} y={-60} s={0.85} open={E.out(clamp(f / 30))} mark={after(30)} title={1} />}
        {k === 'book2' && <rect x={-760} y={-660} width={1520} height={60} fill="#2E4A6A" opacity={0.5} />}
        {k === 'poem' && <g><OldBook x={0} y={-60} s={0.85} open={1} /><text x={-380} y={-200} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={260} fill="#8A2A1A" opacity={after(20)} transform={`rotate(${Math.sin(f / 15) * 5} -380 -300)`}>?</text></g>}
        {(k === 'hand' || k === 'cut') && <Hand x={0} y={-200} s={1.1} t={k === 'cut' ? 1 : E.out(after(26))} scar={k === 'hand' ? 1 : 0} cut={k === 'cut' ? after(10) : 0} skin={o.skin ?? '#C98A62'} />}
        {k === 'stone' && <g><Grave x={200} y={-40} s={2.6} state="none" fresh={1} /><g transform={`translate(${-300},${-200 - (1 - E.out(clamp(f / 30))) * 200})`}><path d="M-70,0 L-60,-330 Q0,-390 60,-330 L70,0 Z" fill="#9A9086" stroke="#2a1420" strokeWidth={7} /><path d="M24,0 L28,-340 Q46,-336 60,-330 L70,0 Z" fill="#7A7068" /></g><g transform={`translate(${-180},${-420 - (1 - E.out(clamp(f / 30))) * 200})`}><path d="M-120,80 C-140,-20 -90,-90 0,-100 L100,-60 L90,80 Z" fill={o.skin ?? '#A8704C'} stroke="#2a1420" strokeWidth={7} />{[0, 1, 2, 3].map((j) => <rect key={j} x={-130 + j * 8} y={-60 + j * 34} width={70} height={30} rx={14} fill={o.skin ?? '#A8704C'} stroke="#2a1420" strokeWidth={5} />)}<rect x={60} y={-20} width={260} height={110} fill="#E9E2D2" stroke="#2a1420" strokeWidth={6} /></g></g>}
        {k === 'fallen' && <Grave x={250} y={-60} s={2.2} state="fallen" t={E.out(clamp(f / 24))} dark={o.k === 'dawn' ? 0.25 : 0} />}
        {k === 'earth' && <g><rect x={-2000} y={-140} width={4000} height={1200} fill={o.k === 'dawn' ? '#7A6A8A' : '#A8875A'} /><Grave x={0} y={-120} s={2.6} state="open" dark={o.k === 'dawn' ? 0.25 : 0} /></g>}
        {k === 'cloth' && <g><rect x={-2000} y={-1200} width={4000} height={2400} fill="#4A3428" /><g transform="translate(0,-160)"><ellipse cx={0} cy={60} rx={520} ry={360} fill="#C98A62" stroke="#2a1420" strokeWidth={10} /><path d="M-520,40 Q0,-460 520,40 Q300,-200 0,-220 Q-300,-200 -520,40 Z" fill="#1A1210" /><path d={`M-120,${230} Q0,${250} 120,230`} stroke="#2a1420" strokeWidth={10} fill="none" />{[-180, 180].map((ex) => <path key={ex} d={`M${ex - 80},90 Q${ex},${120 + Math.sin(f / 20) * 4} ${ex + 80},90`} stroke="#2a1420" strokeWidth={12} fill="none" strokeLinecap="round" />)}<path d="M0,110 L-30,180 L20,180" stroke="#8A5A3A" strokeWidth={8} fill="none" />{[-300, 300].map((cx) => <ellipse key={cx} cx={cx} cy={180} rx={60} ry={30} fill="#E0606A" opacity={0.35} />)}<g transform={`translate(${-40 + Math.sin(f / 18) * 8},${-90 - (1 - E.out(clamp(f / 24))) * 200})`}><rect x={-260} y={-50} width={520} height={100} rx={30} fill="#E8E2D2" stroke="#2a1420" strokeWidth={8} />{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-200 + i * 100} cy={60 + ((f + i * 9) % 30)} r={8} fill="#9CC4E8" opacity={0.7} />)}</g></g></g>}
        {(k === 'lamp' || k === 'nolamp') && <g><rect x={-2000} y={-1200} width={4000} height={2400} fill="#2A2034" /><rect x={-2000} y={-1200} width={1200} height={1400} fill="#5A4A3A" /><rect x={-800} y={-1200} width={900} height={1300} fill="#4A2A1E" stroke="#2a1420" strokeWidth={12} />{k === 'nolamp' && <g><path d={`M-800,-1200 L${-800 + 180 + E.inOut(clamp(f / 40)) * 120},-1200 L${-800 + 180 + E.inOut(clamp(f / 40)) * 120},100 L-800,100 Z`} fill="#FFC861" /><Glow x={-650} y={-500} r={1000} color="#FFB04A" o={0.5} /><ellipse cx={400} cy={110} rx={140} ry={30} fill="none" stroke="#4A3A2A" strokeWidth={8} strokeDasharray="20 14" /></g>}<rect x={-2000} y={100} width={4000} height={900} fill="#6A5A4A" />
          {k === 'lamp' && <g transform="translate(400,100)"><path d="M-110,0 Q-130,-90 0,-100 Q130,-90 110,0 Z" fill="#B8682E" stroke="#2a1420" strokeWidth={6} /><path d={`M90,-90 C120,${-190 - Math.sin(f / 4) * 30} 70,-210 96,-260 C126,-200 140,-140 100,-90 Z`} fill="#FFD15A" /><Glow x={96} y={-170} r={700} color="#FFB04A" o={0.5} /></g>}</g>}
        {k === 'goods' && <g transform="translate(0,-200)"><ellipse cx={-520} cy={60} rx={260} ry={80} fill="#C9A46A" stroke="#2a1420" strokeWidth={6} />{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={-680 + (i % 5) * 80} cy={30 + Math.floor(i / 5) * 40} rx={32} ry={18} fill="#5A2A1A" stroke="#2a1420" strokeWidth={3} />)}
          {[0, 1, 2].map((j) => <g key={j} transform={`translate(${-90 + j * 70},${100 + Math.sin(f / 12 + j) * 6}) rotate(${-8 + j * 6})`}><path d="M-12,0 L-12,-360 L0,-400 L12,-360 L12,0 Z" fill="#D8D8E0" stroke="#2a1420" strokeWidth={4} /><rect x={-36} y={0} width={72} height={20} fill="#8A6A2A" stroke="#2a1420" strokeWidth={3} /></g>)}
          {[0, 1, 2].map((j) => <circle key={j} cx={300 + j * 70} cy={40 - j * 20} r={40} fill="#E8E8F0" stroke="#2a1420" strokeWidth={4} />)}<Dallah x={620} y={100} s={2.2} steam={1} f={f} /></g>}
        {k === 'eyes' && <g transform="translate(0,-320)"><rect x={-700} y={-170} width={1400} height={340} rx={40} fill={o.skin ?? '#B87D55'} />{[-260, 260].map((ex, i) => <g key={i} transform={`translate(${ex},0)`}><path d="M-170,0 Q0,-130 170,0 Q0,120 -170,0 Z" fill="#F4EEE6" stroke="#0E0A12" strokeWidth={14} /><circle cx={Math.sin(f / 40) * 14} cy={0} r={56} fill="#5A3A1A" /><circle cx={Math.sin(f / 40) * 14} cy={0} r={26} fill="#0E0A12" /><circle cx={Math.sin(f / 40) * 14 + 14} cy={-12} r={12} fill="#FFE6A0" opacity={0.8} /></g>)}<rect x={-720} y={-360} width={1440} height={200} fill="#2A2226" /><Glow x={0} y={0} r={700} color="#FF9A3A" o={0.16 + Math.sin(f / 6) * 0.04} /></g>}
        {k === 'paper' && <g transform={`translate(0,-260) rotate(${-3 + Math.sin(f / 40) * 1})`}><rect x={-560} y={-380} width={1120} height={760} fill="#EDE0BE" stroke="#2a1420" strokeWidth={8} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-460,${-280 + i * 70} L460,${-280 + i * 70}`} stroke="#5A3A2A" strokeWidth={8} strokeDasharray={`${50 + (i % 3) * 20} 16`} opacity={0.7} />)}<circle cx={360} cy={260} r={80} fill="#8A2A1A" opacity={after(10) * 0.85} /></g>}
        {k === 'shelf' && <g transform="translate(0,-200)"><rect x={-900} y={160} width={1800} height={40} fill="#8A5A36" stroke="#2a1420" strokeWidth={5} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-860 + i * 145} y={160 - (300 + (i % 4) * 50) * clamp((f - i * 3) / 14)} width={120} height={(300 + (i % 4) * 50) * clamp((f - i * 3) / 14)} fill={['#2E5A7A', '#8A2A3A', '#3A6A4A', '#C9A23A', '#5A3A6A'][i % 5]} stroke="#2a1420" strokeWidth={4} />)}</g>}
        {k === 'song' && <Song x={0} y={-150} f={f} s={1.5} color="#FFE3A6" />}
        {k === 'years' && <g><rect x={-2000} y={-1200} width={4000} height={2400} fill="#2A2034" /><text x={0} y={-220} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={300} fill="#FFE3A6" stroke="#2a1420" strokeWidth={12} paintOrder="stroke">{Math.min(1 + Math.floor(f / 14), 7) > 6 ? '…' : String(Math.min(1 + Math.floor(f / 14), 6))}</text><text x={0} y={-60} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={90} fill="#C9B8FF">YEARS</text></g>}
      </L>
      <Motes o={0.3} n={12} color={k === 'song' ? '#FFE3A6' : '#FFB07A'} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. the map of Oman ----------
const PLACES: Record<string, [number, number]> = { ...OMAP, nizwa: [600, 280], sands: [560, 520], qurayat: [880, 215], liwa: [555, 0], muscat: [820, 150], samail: [745, 195] };
/** o: pins [place], routes [[from, to]], mcx, mcy, mw, v */
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const r = clamp((f - tE) / 50);
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? 500, y: o.mcy ?? 200, w: o.mw ?? 1600, h: (o.mw ?? 1600) * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><OmanMap f={f} route={0} routes={[]} />
        {(o.routes ?? []).map(([a, b]: [string, string], i: number) => { const A = PLACES[a], B = PLACES[b]; const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 - 100; return <path key={i} d={`M${A[0]},${A[1]} Q${mx},${my} ${B[0]},${B[1]}`} stroke="#B5473C" strokeWidth={10} fill="none" pathLength={1000} style={{ strokeDasharray: `${1000 * r} 1000` }} />; })}
        {(o.pins ?? []).map((p: string, i: number) => <Pin key={p} at={PLACES[p]} k={E.back(clamp((f - tE - i * 10) / 12))} color={p === 'nizwa' ? '#C8102E' : '#2E5E7E'} />)}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. dark card: a question, or one Arabic word ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#140E1C'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#22182C" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#FFB04A'} o={0.14 + Math.sin(f / 20) * 0.04} /></L>
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#FFE3A6" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      {o.ar && <L><text x={0} y={-360} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={o.arSize ?? 190} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 14)}>{o.ar}</text></L>}
      {o.shade && <L><Shade x={o.shade.x ?? 600} y={200} s={0.9} f={f} walk={1} o={0.9} /></L>}
      {o.wisp && <L><Wisp x={0} y={-300} f={f} s={1.4} /></L>}
      <Motes o={0.45} n={16} color="#FFE3A6" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.65}>
      <Sky k="night" horizon={-100} stars moon={[-800, -800]} />
      <L p={0.25}><Hajar y={-100} color="#2A2644" seed={4} h={460} /></L>
      <L p={0.6}><Graveyard y={40} dark={0.5} seed={6} s={0.5} /><Wisp x={200} y={-80} f={f} s={0.7} /></L>
      <L p={0.9}><Ground y={140} color="#3A3450" lip="#6E6684" /><Grave x={-500} y={160} s={0.9} state="fallen" dark={0.5} /></L>
      <Wash color="#140A1A" o={0.3} />
      <L><text x={0} y={-600} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={210} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>المغيَّب</text>
        <text x={0} y={-460} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={76} fill="#FFE3A6" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>AL-MUGHAYYAB</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// keep these imports referenced for tree-shaking-free type checks
export const _unused = [Clouds, Sidr];
