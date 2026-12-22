// Wadi Abqar: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; the falaj runs, lamps flicker, palms sway, sand streams off the crests.
import React from 'react';
import { E, clamp, kfPose } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Motes, Sky, Clouds, Palm } from '../engine/nature';
import { LN } from './gulfkit';
import { Ground } from '../engine/sets';
import { Puppet, Look } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { OmanMap, OMAP, Pin, Stall, Dallah, Sidr, WindLines, Carpet, Camel as LoadCamel } from './bahlakit';
import { AC, Chest, Cradle, Ghaf, Lyre, Board, Mat, Memories, Notebook, Verse, Voice } from './abkit';
import { Rider } from './qkit';
import { BlackTent, Campfire, Camel, Dune, Dunes, KLamp, Prints, SAND } from './dukit';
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
const SKY: Record<string, any> = { day: 'clear', dusk: 'dusk', night: 'night', dawn: 'dawn', gold: 'gold', noon: 'noon' };
const darkOf = (k: string) => (k === 'night' ? 0.5 : k === 'dawn' ? 0.25 : k === 'dusk' ? 0.15 : 0);
const grade = (k: string) => <>
  {k === 'night' && <Wash color="#141038" o={0.3} />}
  {k === 'dawn' && <Wash color="#7A8AFF" o={0.12} mode="soft-light" />}
  {k === 'dusk' && <Wash color="#FF8A5A" o={0.16} mode="soft-light" />}
  {k === 'gold' && <Wash color="#FFB060" o={0.14} mode="soft-light" />}
  {k === 'day' && <Wash color="#FFE6A0" o={0.1} mode="soft-light" />}
</>;

// ---------- people and their acting ----------
type Who = [string | number, string, number, number?, number?]; // [cast key | 'm1' man | 'w1' woman | 'k1' child, act, x, y, opacity]
const lookOf = (c: string | number): Look => (typeof c === 'number' ? kid(c) : /^m\d+$/.test(c) ? man(+c.slice(1)) : /^w\d+$/.test(c) ? wom(+c.slice(1)) : /^k\d+$/.test(c) ? kid(+c.slice(1)) : AC[c] ?? MC[c] ?? kid(1));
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
    case 'recite': return { ...EMO.proud, talk: 1, headTilt: -6 + Math.sin(f / 14) * 5, ...kfPose(f, [[0, G.raise], [40, G.chest], [80, G.raise], [120, G.point]]) };
    case 'write': return { ...EMO.neutral, smile: 0, lean: 22, lids: 0.35, lhx: 90, lhy: -200, rhx: 170 + Math.sin(f / 5) * 30, rhy: -200, headTilt: 16 };
    case 'weave': return { ...EMO.tender, lean: 14, lids: 0.3, lhx: 120 + Math.sin(f / 7) * 20, lhy: -200, rhx: 200 - Math.sin(f / 7) * 20, rhy: -210, headTilt: 10 };
    case 'cheer': return { ...EMO.happy, open: 0.6, talk: 1, lhx: -120, lhy: -560 + Math.sin(f / 5 + i) * 20, rhx: 120, rhy: -560 - Math.sin(f / 5 + i) * 20, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'shout': return { ...EMO.determined, browIn: 10, open: 0.7, talk: 1, lhx: -160, lhy: -380, rhx: 200, rhy: -520, headTilt: -8 + Math.sin(f / 8) * 4 };
    case 'idle': return { ...EMO.neutral, ...sway, ...G.behind };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
const STICK = new Set(['stick', 'walks']);
const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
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
        {(o.riders ?? []).map(([c, x, dir]: [string, number, number], i: number) => <Rider key={'r' + i} x={x + (dir ?? 1) * clamp(f / Math.max(60, len)) * 500} y={80 + i * 20} s={0.75} f={f} look={AC[c] ?? man(i)} dir={(dir ?? 1) as 1 | -1} walk seed={i + 2} dark={d} />)}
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
const mix2 = (c: string, d: number) => { const n = (h: string) => parseInt(h, 16); const a = c.slice(1), b = '1a0f2e'; return '#' + [0, 2, 4].map((j) => Math.round(n(a.slice(j, j + 2)) * (1 - d) + n(b.slice(j, j + 2)) * d).toString(16).padStart(2, '0')).join(''); };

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
        {o.mat && <Mat x={o.mat.x ?? 250} y={150} s={o.mat.s ?? 1} f={f} t={o.mat.t ?? 1} />}
        {o.book && <g transform={`translate(${o.book.x ?? 200},120)`}><path d="M-160,0 L0,-20 L160,0 L160,-30 L0,-50 L-160,-30 Z" fill="#F2E8CE" stroke="#2a1420" strokeWidth={5} />{[0, 1, 2].map((j) => <path key={j} d={`M${140},${-34 + j * 8} L${20 + (j % 2) * 40},${-40 + j * 8}`} stroke="#2A2A4A" strokeWidth={4} opacity={o.book.lines ?? 1} />)}</g>}
        {o.crumpled && [0, 1, 2, 3].map((j) => <circle key={j} cx={-500 + j * 120} cy={160 + (j % 2) * 20} r={36} fill="#EDE0BE" stroke="#2a1420" strokeWidth={4} />)}
        {o.cradle && <Cradle x={o.cradle.x ?? 500} y={140} s={0.6} f={f} />}
        {o.verse && <Verse x={o.verse.x ?? 0} y={o.verse.y ?? -650} s={o.verse.s ?? 0.55} f={f} k={o.verse.at ? fromCue(o, o.verse.at, f, at, 50) : clamp(f / 60)} half={o.verse.half} gold={o.verse.gold ?? false} wobble={o.verse.wobble ?? 0} />}
        {o.song && <Song x={o.song.x ?? 0} y={o.song.y ?? -600} f={f} s={o.song.s ?? 0.6} color="#FFE3A6" o={1} />}
      </L>
      {lamp > 0 && k !== 'day' && <Glow x={o.lampx ?? -600} y={-60} r={900} color="#FFB04A" o={0.28 * lamp} />}
      {k === 'night' && <Wash color="#1A1040" o={0.2} />}
      {k === 'dawn' && <Wash color="#6A7ACF" o={0.16} />}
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
      {o.ridge && <L p={0.8}>{o.voice && <Voice x={(o.ridge.x ?? 500) + (o.voice.dx ?? 0)} y={(o.ridge.y ?? -380) + 320} s={o.voice.s ?? 0.8} f={f} o={(o.voice.at ? fromCue(o, o.voice.at, f, at, 30) : 1) * (o.voice.o ?? 1) * (o.voice.out ? 1 - fromCue(o, o.voice.out, f, at, 45) : 1)} lean={o.voice.lean ?? 0.3} dir={-1} speak={o.voice.speak ? 1 : 0} />}
        <Dune x={o.ridge.x ?? 500} y={o.ridge.y ?? -380} w={o.ridge.w ?? 1300} color={mid} />
        {Array.from({ length: 5 }, (_, i) => { const u = (f / 40 + i / 5) % 1; return <path key={i} d={`M${(o.ridge.x ?? 500) + 20 + u * 500},${(o.ridge.y ?? -380) + u * 40 - 10} q60,-20 120,0`} stroke="#F4E6D0" strokeWidth={5} opacity={(1 - u) * (nt ? 0.35 : 0.6)} fill="none" />; })}</L>}
      <L>
        {o.crest ? <Dune x={o.crest.x ?? 0} y={o.crest.y ?? -60} w={o.crest.w ?? 1600} color={near} /> : <Ground y={60} color={near} lip={nt ? '#7E7698' : '#FFE6B0'} />}
        {(o.tents ?? []).map((tx: number, i: number) => <BlackTent key={i} x={tx} y={64} s={0.85} lit={nt ? 0.85 : 0} />)}
        {o.fire !== undefined && <Campfire x={o.fire} y={64} s={0.7} f={f} />}
        {Array.from({ length: o.camels ?? 0 }, (_, i) => o.load
          ? <LoadCamel key={i} x={(o.camx ?? 700) + i * 340} y={70 - (i % 2) * 20} s={0.55} f={f} dir={o.camdir ?? 1} seed={i * 3} dark={d} />
          : <Camel key={i} x={(o.camx ?? 700) + i * 330} y={70 - (i % 2) * 20} s={0.55} f={f} dir={i % 2 ? -1 : 1} seed={i * 3} dark={d} walk={o.camwalk} />)}
        {o.flock && <Flock x={o.flock.x ?? -600} y={o.flock.y ?? 90} n={o.flock.n ?? 6} s={o.flock.s ?? 0.7} f={f} dark={d} dir={o.flock.dir ?? 1} spread={o.flock.spread ?? 200} />}
        <People who={o.who ?? []} f={f} tE={tE} s={o.ps ?? 1} />
        {o.prints && <Prints x0={o.prints.x0 ?? -1200} y0={o.prints.y0 ?? 140} n={o.prints.n ?? 12} dx={o.prints.dx ?? 160} t={o.prints.t ?? 1} />}
        {o.rider && <Rider x={(o.rider.x0 ?? -900) + ((o.rider.x1 ?? 600) - (o.rider.x0 ?? -900)) * clamp(f / Math.max(60, len))} y={o.rider.y ?? 80} s={o.rider.s ?? 0.8} f={f} look={AC[o.rider.c ?? 'hamad']} dir={(o.rider.x1 ?? 600) > (o.rider.x0 ?? -900) ? 1 : -1} walk={!o.rider.run} run={o.rider.run} dark={d} />}
        {o.voice && !o.ridge && <Voice x={o.voice.x ?? 700} y={o.voice.y ?? -40} s={o.voice.s ?? 0.75} f={f} o={(o.voice.at ? fromCue(o, o.voice.at, f, at, 30) : 1) * (o.voice.o ?? 1) * (o.voice.out ? 1 - fromCue(o, o.voice.out, f, at, 45) : 1)} lean={o.voice.lean ?? 0.3} dir={-1} speak={o.voice.speak ? 1 : 0} />}
        {o.verse && <Verse x={o.verse.x ?? 0} y={o.verse.y ?? -700} s={o.verse.s ?? 0.6} f={f} k={o.verse.at ? fromCue(o, o.verse.at, f, at, 50) : clamp(f / 60)} half={o.verse.half} gold={o.verse.gold ?? true} wobble={o.verse.wobble ?? 0} o={o.verse.o ?? 1} />}
        {o.memories && <Memories x={o.memories.x ?? -300} y={o.memories.y ?? -400} s={o.memories.s ?? 1} f={f} k={o.memories.at ? fromCue(o, o.memories.at, f, at, 60) : clamp(f / 90)} />}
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


// ---------- 6. the majlis under the ghaf tree ----------
/** o: k (night|dusk|day), crowd (n seated men), speaker [cast, act, x] (standing), who, verse {x,y,at,half,gold}, lanterns, cheer (cue: hands go up), camel (x), cx, cy, cw, v */
export const Majlis = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night', d = darkOf(k);
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2400;
  const n = o.crowd ?? 8;
  const ch = o.cheer ? fromCue(o, o.cheer, f, at, 10) : 0;
  const seated: Who[] = Array.from({ length: n }, (_, i) => ['m' + (i + 1), ch > 0 ? 'clap' : i % 3 === 0 ? 'nod' : i % 3 === 1 ? 'listen' : 'sit', -1100 + i * (2200 / Math.max(1, n - 1)), 150 + (i % 2) * 40]);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -440, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={k === 'night' ? 0.66 : 0.4}>
      <Sky k={SKY[k]} horizon={-200} stars={k === 'night'} moon={k === 'night' ? [-1000, -880] : null} sun={k === 'dusk' ? [900, -280, 110] : k === 'day' ? [900, -800, 80] : null} />
      <L p={0.3}><Quarter y={-140} s={0.5} seed={7} dark={d} lit={k === 'night' ? 0.8 : 0} f={f} /><NizwaFort x={-1500} y={-160} s={0.5} dark={d} glow={k === 'night' ? 0.6 : 0} f={f} /></L>
      <L p={0.55}><Palms y={-100} x0={600} x1={2800} n={5} s={1} seed={3} dark={k === 'night' ? '#1a1430' : undefined} /></L>
      <L>
        <Ground y={60} color={mix2('#D9AE7E', d)} lip={k === 'night' ? '#6E6684' : '#F2D2A0'} />
        <Ghaf x={o.gx ?? 200} y={64} s={1.25} f={f} dark={d} />
        <Carpet x={0} y={200} w={2600} />
        {(o.lanterns ?? [-700, 900]).map((lx: number, i: number) => <g key={i}><KLamp x={lx} y={-560 + Math.sin(f / 25 + i) * 6} s={0.9} on={k === 'night' ? 1 : 0.3} swing={1} f={f} />{k === 'night' && <Glow x={lx} y={-500} r={700} color="#FFB04A" o={0.22} />}</g>)}
        {o.camel !== undefined && <Camel x={o.camel} y={70} s={0.6} f={f} dir={-1} seed={4} dark={d} />}
        <People who={seated} f={f} tE={tE} s={0.82} />
        {o.speaker && <People who={[[o.speaker[0], o.speaker[1] ?? 'recite', o.speaker[2] ?? 0, 110]]} f={f} tE={tE} s={0.95} />}
        <People who={o.who ?? []} f={f} tE={tE} />
        {o.verse && <Verse x={o.verse.x ?? 0} y={o.verse.y ?? -700} s={o.verse.s ?? 0.7} f={f} k={o.verse.at ? fromCue(o, o.verse.at, f, at, 50) : clamp(f / 60)} half={o.verse.half} gold={o.verse.gold ?? true} wobble={o.verse.wobble ?? 0} />}
      </L>
      {grade(k)}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. the legend as a storybook picture ----------
/** o.kind: valley (the deep valley of Abqar between black rocks under stars), traveller (a man hurrying past the rocks at dusk),
 *  sleeper (a man asleep by a fire, the companion leaning over him, letters rising), wonder (a crowd gasps at a glowing wonder),
 *  poets (three old poets in a row, a pale shadow at each shoulder), lost (al-A'sha on his camel turning in the night sand),
 *  tent (one tent glowing in the dark; the host steps out), host (inside the tent: the host recites, his shadow on the wall grows),
 *  asha (al-A'sha astonished, close), storyteller (an old teller shrugs to children by a lamp), scholar (a scholar at his desk),
 *  muses (the lyre and the valley side by side) */
export const Legend = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'valley';
  const app = clamp((f - tE) / 40);
  const day = ['wonder', 'storyteller', 'scholar', 'muses'].includes(k);
  const sand = ['lost', 'tent', 'traveller', 'sleeper'].includes(k);
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.65}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#1A1220" />
      <Sky k={k === 'traveller' ? 'dusk' : day ? (k === 'wonder' ? 'gold' : 'clear') : 'night'} horizon={-120} stars={!day && k !== 'traveller'} moon={!day && k !== 'traveller' ? [700, -760] : null} />
      {(k === 'valley' || k === 'traveller' || k === 'poets') && <L p={0.4}><Hajar y={-120} color={k === 'traveller' ? '#5A3A4A' : '#2A2644'} seed={9} h={620} /></L>}
      {sand && <L p={0.5}><Dunes y={-80} h={110} seed={6} color="#3E3858" /></L>}
      <L>
        {['valley', 'poets'].includes(k) ? <Ground y={60} color="#3A3450" lip="#6E6684" /> : sand ? <Ground y={60} color={k === 'traveller' ? '#B88A6A' : SAND.night} lip="#7E7698" /> : <Ground y={60} color={k === 'wonder' ? '#D9AE7E' : '#8A6A5A'} lip="#C9A46A" />}
        {k === 'valley' && <g><path d="M-1400,60 L-500,-560 L-260,-200 L0,60 Z M1400,60 L520,-600 L280,-180 L0,60 Z" fill="#1E1A30" stroke={LN} strokeWidth={8} /><path d={`M-300,60 Q0,${-40 + Math.sin(f / 30) * 10} 300,60`} fill="#0E0A18" /><Motes o={0.6} n={18} color="#C9B8FF" /><Voice x={420} y={-160} s={0.45} f={f} o={0.5 + app * 0.3} lean={0.2} dir={-1} /></g>}
        {k === 'traveller' && <g><path d="M-1400,60 L-700,-500 L-400,60 Z M1400,60 L700,-520 L380,60 Z" fill="#3A2A3A" stroke={LN} strokeWidth={8} /><People who={[['m2', 'run', -200]]} f={f} tE={tE} /><Voice x={900} y={60} s={0.6} f={f} o={0.4} dir={-1} /></g>}
        {k === 'sleeper' && <g><Campfire x={-750} y={64} s={0.7} f={f} /><People who={[['poet3', 'lie', 0, 120]]} f={f} tE={tE} /><Voice x={380} y={80} s={0.65} f={f} lean={0.6} dir={-1} speak={1} /><Song x={150} y={-420} f={f} s={0.7} color="#FFE3A6" o={app} /><Glow x={-750} y={-60} r={700} color="#FF9A3A" o={0.25} /></g>}
        {k === 'wonder' && <g><Glow x={0} y={-400} r={600} color="#FFE3A6" o={0.5 + Math.sin(f / 8) * 0.1} /><circle cx={0} cy={-420} r={110 + Math.sin(f / 6) * 8} fill="#FFE3A6" stroke={LN} strokeWidth={6} /><People who={[['m1', 'shock', -700], ['w2', 'shock', -450], ['m3', 'point', 450], [2, 'shock', 700]]} f={f} tE={tE} /></g>}
        {k === 'poets' && <g>{[['poet1', -700], ['poet2', 0], ['poet3', 700]].map(([c, x], i) => <g key={i}><Voice x={(x as number) + 190} y={60} s={0.42} f={f + i * 30} o={0.35 + 0.3 * clamp((f - i * 15) / 20)} lean={0.5} dir={-1} speak={1} /><People who={[[c as string, 'recite', x as number]]} f={f + i * 11} tE={tE} /></g>)}</g>}
        {k === 'lost' && <g><Rider x={-300 + Math.sin(f / 40) * 260} y={80} s={0.85} f={f} look={AC.asha} dir={Math.cos(f / 40) > 0 ? 1 : -1} walk /><Prints x0={-1200} y0={160} n={14} dx={160} t={1} /></g>}
        {k === 'tent' && <g><BlackTent x={200} y={64} s={1.2} lit={1} /><Glow x={200} y={-120} r={700} color="#FFB04A" o={0.3} /><People who={[['host', 'offer', 700 - clamp(f / 60) * 200], ['asha', 'stare', -800]]} f={f} tE={tE} /></g>}
        {k === 'host' && <g><rect x={-1500} y={-1000} width={3000} height={1200} fill="#4A2A1E" /><path d="M-1500,-1000 L0,-1300 L1500,-1000" fill="#2A1A14" /><KLamp x={-100} y={-300} s={1} on={1} f={f} /><Glow x={-100} y={-280} r={900} color="#FFB04A" o={0.4} />
          <path d={`M300,0 C280,-400 ${360 + app * 80},-${700 + app * 300} ${480 + app * 60},-${780 + app * 380} C${600 + app * 60},-${800 + app * 380} 700,-500 720,0 Z`} fill="#0A0712" opacity={0.75} />
          <People who={[['host', 'recite', 500], ['asha', 'listen', -600]]} f={f} tE={tE} /><Song x={500} y={-640} f={f} s={0.6} color="#FFE3A6" /></g>}
        {k === 'asha' && <g><rect x={-1500} y={-1000} width={3000} height={1200} fill="#4A2A1E" /><Glow x={-300} y={-300} r={800} color="#FFB04A" o={0.4} /><People who={[['asha', 'shock', 0, 60]]} f={f} tE={tE} s={1.5} /></g>}
        {k === 'storyteller' && <g><People who={[['oldhamad', 'shrug', -400], [2, 'listen', 150], [3, 'listen', 400]]} f={f} tE={tE} /><g transform="translate(800,160)"><path d="M-50,0 Q-58,-40 0,-46 Q58,-40 50,0 Z" fill="#B8682E" stroke="#2a1420" strokeWidth={3} /><path d={`M40,-40 C52,-86 30,-92 42,-110 C54,-86 60,-60 44,-40 Z`} fill="#FFD15A" /></g><Glow x={800} y={60} r={700} color="#FFB04A" o={0.35} /></g>}
        {k === 'scholar' && <g><rect x={-1500} y={-1000} width={3000} height={1100} fill="#5A4A3A" /><rect x={-900} y={-180} width={1100} height={60} fill="#7A4A2A" stroke={LN} strokeWidth={5} /><OldBook x={-350} y={-230} s={0.45} open={1} /><People who={[['scholar', 'tell', 450]]} f={f} tE={tE} /></g>}
        {k === 'muses' && <g><rect x={-1500} y={-1100} width={1500} height={1200} fill="#3A5A7A" opacity={0.6} /><Lyre x={-650} y={-80} s={1} f={f} /><path d="M0,-1100 L0,100" stroke="#C9A46A" strokeWidth={14} /><path d="M200,60 L700,-500 L900,-160 L1100,-560 L1400,60 Z" fill="#2A2644" stroke={LN} strokeWidth={6} /><Voice x={820} y={60} s={0.4} f={f} o={0.8} dir={-1} /></g>}
      </L>
      <L p={1}><rect x={-1300} y={-1060} width={2600} height={1360} fill="none" stroke="#C9A46A" strokeWidth={26} /><rect x={-1260} y={-1020} width={2520} height={1280} fill="none" stroke="#6A4A2A" strokeWidth={8} /></L>
      <Wash color="#3A1A2A" o={0.12} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. close-ups ----------
/** o.kind: book (the old book opens), genius (the word GENIUS as a stamp on paper), paper (Hamad's paper: lines crossed out, half lines),
 *  verse (a line of gold verse on dark), half (a broken half line), grey (Hamad's own plain line), counter (verses counted on a paper by embers),
 *  list (the notebook list writes itself; fade erases), struck (old notebook, half struck, last line), chest (the wooden box opens),
 *  cradle (a rocking cradle with blank lines where the words were), face (Hamad's face close: freeze or shock), prize (the she-camel with a red tassel) */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'book';
  const after = (d = 20) => clamp((f - tE) / d);
  const bright = ['book', 'genius', 'paper', 'list', 'struck', 'chest', 'prize'].includes(k);
  const bg = ['book', 'paper', 'list', 'struck'].includes(k) ? '#3A2A22' : k === 'genius' ? '#E9E2D2' : k === 'chest' ? '#4A3A30' : k === 'prize' ? '#D9AE7E' : '#120E1A';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={bright ? 0.5 : 0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={bg} /></L>
      <L>
        {k === 'book' && <OldBook x={0} y={-60} s={0.85} open={E.out(clamp(f / 30))} mark={after(30)} title={1} />}
        {k === 'genius' && <g transform={`translate(0,-300) rotate(${-4 + Math.sin(f / 40) * 2})`}><rect x={-620} y={-260} width={1240} height={520} fill="#F4EED8" stroke="#2a1420" strokeWidth={8} /><text x={0} y={60} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={200} fill="#8A2A1A" opacity={clamp(f / 8)} transform={`scale(${1 + (1 - E.out(clamp(f / 12))) * 0.5})`}>GENIUS</text></g>}
        {k === 'paper' && <g transform={`translate(0,-260) rotate(${-3 + Math.sin(f / 40)})`}><rect x={-560} y={-380} width={1120} height={760} fill="#EDE0BE" stroke="#2a1420" strokeWidth={8} />{Array.from({ length: 6 }, (_, i) => <g key={i}><path d={`M420,${-280 + i * 110} L${420 - (i % 2 ? 840 : 420)},${-280 + i * 110}`} stroke="#3A2A4A" strokeWidth={10} strokeDasharray="40 14" opacity={clamp(f / 10 - i)} /><path d={`M440,${-290 + i * 110} L${10 - (i % 2 ? 420 : 0)},${-270 + i * 110}`} stroke="#8A2A1A" strokeWidth={7} opacity={clamp(f / 10 - i - 1)} /></g>)}</g>}
        {k === 'verse' && <g><Verse x={0} y={-320} s={0.95} f={f} k={clamp(f / 50)} /><Glow x={0} y={-320} r={900} color="#FFB04A" o={0.15} /></g>}
        {k === 'half' && <Verse x={0} y={-320} s={0.95} f={f} k={clamp(f / 40)} half gold={false} />}
        {k === 'grey' && <Verse x={0} y={-320} s={0.95} f={f} k={clamp(f / 70)} gold={false} wobble={1} />}
        {k === 'counter' && <g><rect x={-520} y={-640} width={1040} height={720} fill="#EDE0BE" stroke="#2a1420" strokeWidth={8} transform={`rotate(-2)`} />{Array.from({ length: Math.min(12, 1 + Math.floor(f / 7)) }, (_, i) => <path key={i} d={`M380,${-580 + i * 52} L${-380 + (i % 3) * 60},${-580 + i * 52}`} stroke="#B8862A" strokeWidth={9} strokeDasharray="36 10" />)}<Campfire x={0} y={300} s={0.6} f={f} /><Glow x={0} y={200} r={800} color="#FF9A3A" o={0.3} /></g>}
        {k === 'list' && <Notebook x={0} y={-300} s={0.95} f={f} n={8} k={o.fade !== undefined ? 1 : clamp(f / 80)} fade={o.fade !== undefined ? (typeof o.fade === 'string' ? fromCue(o, o.fade, f, at, 60) * 6 : clamp(f / 90) * o.fade) : 0} />}
        {k === 'struck' && <Notebook x={0} y={-300} s={0.95} f={f} n={8} k={1} struck={Math.min(4, Math.floor(f / 10))} last={o.last} old />}
        {k === 'chest' && <g><Chest x={0} y={0} s={1.4} open={E.out(clamp(f / 30))} /><Glow x={0} y={-300} r={500} color="#FFE3A6" o={0.2 * clamp(f / 30)} /></g>}
        {k === 'cradle' && <g><Cradle x={-300} y={-80} s={1.3} f={f} />{[0, 1, 2].map((i) => <path key={i} d={`M300,${-520 + i * 120} L900,${-520 + i * 120}`} stroke="#D8D4E8" strokeWidth={10} strokeDasharray="16 22" opacity={0.6} />)}<text x={600} y={-600} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={160} fill="#FFE3A6" opacity={after(20)}>?</text></g>}
        {k === 'face' && <g><Glow x={0} y={-300} r={800} color={o.warm ? '#FF9A3A' : '#7A86FF'} o={0.25} /><People who={[['hamad', o.act ?? 'freeze', 0, 660]]} f={f} tE={tE} s={2.0} /></g>}
        {k === 'prize' && <g><Camel x={-80} y={120} s={1.05} f={f} pale seed={2} /><path d={`M110,-380 q20,${60 + Math.sin(f / 8) * 10} 0,120`} stroke="#C8102E" strokeWidth={30} strokeLinecap="round" fill="none" /></g>}
      </L>
      <Motes o={0.3} n={12} color={['verse', 'counter'].includes(k) ? '#FFE3A6' : '#FFB07A'} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. maps ----------
const PLACES: Record<string, [number, number]> = { ...OMAP, ibri: [430, 230], buraimi: [400, 70], nizwa: [600, 280], bahla: [530, 290], muscat: [820, 150], najd: [-460, 60], hadramawt: [-80, 860] };
/** o: pins [place], routes [[from, to]], hi (the red pin), mcx, mcy, mw, v */
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const r = clamp((f - tE) / 50);
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? 500, y: o.mcy ?? 200, w: o.mw ?? 1600, h: (o.mw ?? 1600) * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><OmanMap f={f} route={0} routes={[]} oman={o.oman ?? 1} />
        {(o.routes ?? []).map(([a, b]: [string, string], i: number) => { const A = PLACES[a], B = PLACES[b]; const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 - 100; return <path key={i} d={`M${A[0]},${A[1]} Q${mx},${my} ${B[0]},${B[1]}`} stroke="#B5473C" strokeWidth={10} fill="none" pathLength={1000} style={{ strokeDasharray: `${1000 * clamp(r * 1.5 - i * 0.3)} 1000` }} />; })}
        {(o.pins ?? []).map((p: string, i: number) => <Pin key={p} at={PLACES[p]} k={E.back(clamp((f - tE - i * 10) / 12))} color={p === (o.hi ?? 'ibri') ? '#C8102E' : '#2E5E7E'} />)}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. dark card: a question, or one Arabic word ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#140E1C'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#22182C" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#FFB04A'} o={0.14 + Math.sin(f / 20) * 0.04} /></L>
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#FFE3A6" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      {o.ar && <L><text x={0} y={-360} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={o.arSize ?? 190} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 14)}>{o.ar}</text></L>}
      {o.voice && <L><Voice x={o.voice.x ?? 500} y={300} s={0.7} f={f} o={0.9} lean={0.4} dir={-1} /></L>}
      <Motes o={0.45} n={16} color="#FFE3A6" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 11. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.65}>
      <Sky k="night" horizon={-100} stars moon={[-800, -800]} />
      <L p={0.25}><Dunes y={-100} h={120} seed={3} color={SAND.nightFar} /></L>
      <L p={0.6}><Dune x={500} y={40} w={1800} color={SAND.night} /><Voice x={600} y={-60} s={0.6} f={f} o={0.85} lean={0.3} dir={-1} /></L>
      <L p={0.9}><Ground y={180} color={SAND.nightNear} lip="#7E7698" /><Campfire x={-700} y={190} s={0.5} f={f} /></L>
      <Wash color="#140A1A" o={0.28} />
      <L><text x={0} y={-600} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={210} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>وادي عبقر</text>
        <text x={0} y={-460} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={76} fill="#FFE3A6" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>WADI ABQAR</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 12. today: a classroom, the grandson's room in 2005 ----------
/** o.kind: class (a teacher praises a boy at the blackboard), room (the grandson's room: window to the dunes, the chest), window (the grandson at the window, dunes and a crest beyond) */
export const Modern = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'class';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 1900, h: (o.cw ?? 1900) * 0.5625 }, o.v ?? 0)} vignette={0.45}>
      <L p={0.6}><rect x={-3000} y={-2000} width={6000} height={2060} fill={k === 'class' ? '#E9E2D2' : '#D9CBB0'} /><rect x={-3000} y={60} width={6000} height={1200} fill={k === 'class' ? '#B89A72' : '#8A6A4A'} />
        {k === 'class' ? <Board x={-200} y={-300} s={0.9} f={f} word={o.word ?? 'GENIUS'} /> : <g><rect x={300} y={-820} width={760} height={560} fill={k === 'window' ? '#2A2650' : '#8AB8D8'} stroke="#5A4A3A" strokeWidth={24} />{k === 'window' && <g><path d="M320,-320 C500,-420 700,-380 1040,-330 L1040,-280 L320,-280 Z" fill="#4A4468" /><Voice x={820} y={-330} s={0.12} f={f} o={clamp((f - tE) / 20) * (1 - clamp((f - tE - 40) / 20))} dir={-1} /></g>}{k === 'room' && <path d="M320,-360 C520,-440 760,-400 1040,-370 L1040,-280 L320,-280 Z" fill="#E2BC82" />}</g>}
      </L>
      <L>
        {k === 'class' && <People who={[['m3', 'tell', 600], ['boy', 'smile', 200], [3, 'clap', -700], [2, 'clap', -950]]} f={f} tE={tE} />}
        {k === 'room' && <g><Chest x={-600} y={140} s={0.8} open={E.out(clamp(f / 30))} /><People who={o.who ?? [['grandson', 'kneel', -200]]} f={f} tE={tE} /></g>}
        {k === 'window' && <People who={[['grandson', 'gaze', 100]]} f={f} tE={tE} />}
      </L>
      {words(o, at)}
    </Scene>
  );
};

export const _unused = [Clouds, Sidr, Hand, Graveyard, Grave, Bier, Flock, Wisp, Shade, Stall, Dallah, WindLines, Mosque, Dog, LoadCamel];
