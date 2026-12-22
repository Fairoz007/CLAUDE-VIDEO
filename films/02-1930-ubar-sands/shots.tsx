// Ubar: shot templates (built from the Wadi Abqar set). Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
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
import { UC, Ruin, GhostCity, Rings, Storm, Burner, Tracks, Frank, Craters, Meteor, Satellite, SatImage, SinkFort, Parchment, Paper, Grains, WellPull } from './ubkit';
import { Well, Skin } from './qkit';
import { SUV } from './dukit';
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
const lookOf = (c: string | number): Look => (typeof c === 'number' ? kid(c) : /^m\d+$/.test(c) ? man(+c.slice(1)) : /^w\d+$/.test(c) ? wom(+c.slice(1)) : /^k\d+$/.test(c) ? kid(+c.slice(1)) : UC[c] ?? AC[c] ?? MC[c] ?? kid(1));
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
        {o.ghost && <GhostCity x={o.ghost.x ?? 0} y={o.ghost.y ?? -60} s={o.ghost.s ?? 0.8} f={f} o={(o.ghost.at ? fromCue(o, o.ghost.at, f, at, 40) : 1) * (o.ghost.o ?? 0.8)} />}
        {o.ruin && <Ruin x={o.ruin.x ?? 0} y={o.ruin.y ?? 64} s={o.ruin.s ?? 0.8} f={f} rise={o.ruin.at ? fromCue(o, o.ruin.at, f, at, 60) : (o.ruin.rise ?? 1)} cover={o.ruin.cover ? fromCue(o, o.ruin.cover, f, at, 120) : 0} dark={d} tower={o.ruin.tower ?? true} sand={near} />}
        {o.tracks && <Tracks x={o.tracks.x ?? 0} y={o.tracks.y ?? 150} f={f} t={o.tracks.at ? fromCue(o, o.tracks.at, f, at, 40) : (o.tracks.t ?? 1)} w={o.tracks.w ?? 2600} />}
        {o.well && <Well x={o.well.x ?? -600} y={64} s={o.well.s ?? 0.8} f={f} />}
        {o.sink && <SinkFort x={o.sink.x ?? 0} y={64} s={o.sink.s ?? 0.9} f={f} fall={o.sink.at ? fromCue(o, o.sink.at, f, at, 60) : (o.sink.fall ?? 1)} />}
        {o.suv && <SUV x={o.suv.x ?? 900} y={70} s={o.suv.s ?? 0.6} dir={o.suv.dir ?? -1} />}
        <People who={o.who ?? []} f={f} tE={tE} s={o.ps ?? 1} />
        {o.prints && <Prints x0={o.prints.x0 ?? -1200} y0={o.prints.y0 ?? 140} n={o.prints.n ?? 12} dx={o.prints.dx ?? 160} t={o.prints.t ?? 1} />}
        {o.rider && <Rider x={(o.rider.x0 ?? -900) + ((o.rider.x1 ?? 600) - (o.rider.x0 ?? -900)) * clamp(f / Math.max(60, len))} y={o.rider.y ?? 80} s={o.rider.s ?? 0.8} f={f} look={UC[o.rider.c ?? 'musallam'] ?? AC[o.rider.c ?? 'hamad']} dir={(o.rider.x1 ?? 600) > (o.rider.x0 ?? -900) ? 1 : -1} walk={!o.rider.run} run={o.rider.run} dark={d} />}
        {(o.riders ?? []).map(([c, x0, x1, y]: [string, number, number, number?], i: number) => <Rider key={'rr' + i} x={x0 + (x1 - x0) * clamp(f / Math.max(60, len))} y={y ?? 80 + i * 24} s={0.72} f={f} look={UC[c] ?? man(i)} dir={x1 > x0 ? 1 : -1} walk dark={d} seed={i + 3} />)}
        {o.voice && !o.ridge && <Voice x={o.voice.x ?? 700} y={o.voice.y ?? -40} s={o.voice.s ?? 0.75} f={f} o={(o.voice.at ? fromCue(o, o.voice.at, f, at, 30) : 1) * (o.voice.o ?? 1) * (o.voice.out ? 1 - fromCue(o, o.voice.out, f, at, 45) : 1)} lean={o.voice.lean ?? 0.3} dir={-1} speak={o.voice.speak ? 1 : 0} />}
        {o.verse && <Verse x={o.verse.x ?? 0} y={o.verse.y ?? -700} s={o.verse.s ?? 0.6} f={f} k={o.verse.at ? fromCue(o, o.verse.at, f, at, 50) : clamp(f / 60)} half={o.verse.half} gold={o.verse.gold ?? true} wobble={o.verse.wobble ?? 0} o={o.verse.o ?? 1} />}
        {o.memories && <Memories x={o.memories.x ?? -300} y={o.memories.y ?? -400} s={o.memories.s ?? 1} f={f} k={o.memories.at ? fromCue(o, o.memories.at, f, at, 60) : clamp(f / 90)} />}
        {o.shade && <Shade x={o.shade.x ?? 600} y={64} s={o.shade.s ?? 0.9} f={f} o={o.shade.o ?? 0.85} walk={1} dir={o.shade.dir ?? 1} />}
        {o.song && <Song x={o.song.x ?? 0} y={o.song.y ?? -500} f={f} s={o.song.s ?? 0.7} color="#FFE3A6" o={o.song.at ? fromCue(o, o.song.at, f, at, 20) : 1} />}
        {o.burner && <Burner x={o.burner.x ?? 0} y={o.burner.y ?? 60} s={o.burner.s ?? 0.8} f={f} glow={o.burner.glow ?? 0.6} rot={o.burner.rot ?? 0} />}
        {(o.skins ?? []).map((sk: any, i: number) => <Skin key={'sk' + i} x={sk.x} y={sk.y ?? 40} s={sk.s ?? 0.9} full={sk.full ?? 0.3} />)}
        {o.rings && <Rings x={o.rings.x ?? 0} y={o.rings.y ?? -200} s={o.rings.s ?? 1} f={f} o={(o.rings.at ? fromCue(o, o.rings.at, f, at, 30) : 1) * (o.rings.off ? 1 - fromCue(o, o.rings.off, f, at, 12) : 1)} />}
      </L>
      {o.storm !== undefined && <L p={1.05}><Storm f={f} night={nt} k={typeof o.storm === 'number' ? o.storm : clamp((f - at(tw(o.n, o.storm, 0.2))) / 90)} /></L>}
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
/** o.kind: oasis (the rich city of palms, water and towers), proud (merchants count incense, a lord on his terrace),
 *  wind (a long wind buries roofs and wells), jinnland (empty dunes at night, a pale shape far off), lost (a traveller turns in
 *  circles, sand blowing back in his face), wallring (a dune crest with a wall line under it and sound rings),
 *  caravan (a night caravan, the teller by the fire, the city outline growing in the smoke), scholar (a scholar at his desk shakes his head),
 *  teller (an old teller warns, finger raised, children listen) */
export const Legend = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'oasis';
  const app = clamp((f - tE) / 40);
  const day = ['oasis', 'proud', 'scholar'].includes(k);
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.65}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#1A1220" />
      <Sky k={k === 'wind' ? 'dusk' : day ? (k === 'oasis' ? 'gold' : 'clear') : 'night'} horizon={-120} stars={!day && k !== 'wind'} moon={!day && k !== 'wind' ? [700, -760] : null} />
      {k !== 'scholar' && <L p={0.5}><Dunes y={-80} h={110} seed={6} color={day ? '#D9A06A' : k === 'wind' ? '#B8784A' : '#3E3858'} /></L>}
      <L>
        {day && k !== 'scholar' ? <Ground y={60} color="#D9AE7E" lip="#F2D2A0" /> : k === 'wind' ? <Ground y={60} color="#C98A5A" lip="#E2B07A" /> : <Ground y={60} color={SAND.night} lip="#7E7698" />}
        {k === 'oasis' && <g><Palms y={20} n={8} s={1.2} seed={3} wind={0.05} /><g transform="translate(0,40)">{[-700, -350, 0, 380, 720].map((tx, i) => <g key={i}><rect x={tx - 110} y={-300 - (i % 2) * 120} width={220} height={300 + (i % 2) * 120} fill={i % 2 ? '#E6BE86' : '#D9A86A'} stroke={LN} strokeWidth={7} />{[0, 1, 2].map((j) => <rect key={j} x={tx - 110 + j * 76} y={-340 - (i % 2) * 120} width={60} height={44} fill={i % 2 ? '#E6BE86' : '#D9A86A'} stroke={LN} strokeWidth={5} />)}<path d={`M${tx - 26},${-150 - (i % 2) * 60} l0,70 l52,0 l0,-70 q-26,-30 -52,0 Z`} fill="#3A2A30" /></g>)}</g>
          <Falaj y={170} f={f} x0={-1600} x1={1600} h={60} /><Motes o={0.4} n={14} color="#FFE3A6" /></g>}
        {k === 'proud' && <g><rect x={-1500} y={-700} width={1100} height={760} fill="#D9A86A" stroke={LN} strokeWidth={8} /><rect x={-1500} y={-760} width={1100} height={60} fill="#B88A4A" stroke={LN} strokeWidth={6} />
          <People who={[['ublord', 'proud', -900, -60], ['m2', 'sell', 200], ['m3', 'talk', 650], ['m4', 'clap', 1050]]} f={f} tE={tE} />
          {[0, 1, 2, 3].map((j) => <ellipse key={j} cx={420 + j * 40} cy={150 - j * 20} rx={60} ry={24} fill="#F6EED0" stroke={LN} strokeWidth={4} />)}
          <LoadCamel x={-200} y={80} s={0.55} f={f} seed={2} /></g>}
        {k === 'wind' && <g><g transform={`translate(0,${clamp(f / 120) * 160})`}>{[-700, -300, 150, 600].map((tx, i) => <rect key={i} x={tx - 120} y={-260 + (i % 2) * 40} width={240} height={260} fill="#C99A60" stroke={LN} strokeWidth={6} />)}</g>
          <path d={`M-1600,60 C-900,${-60 - clamp(f / 120) * 240} 0,${-20 - clamp(f / 120) * 260} 1600,${-80 - clamp(f / 120) * 200} L1600,300 L-1600,300 Z`} fill="#E2B07A" stroke={LN} strokeWidth={6} />
          <WindLines x={0} y={-400} f={f} n={10} w={2800} o={0.9} /><Well x={900} y={60 + clamp(f / 120) * 120} s={0.6} f={f} /></g>}
        {k === 'jinnland' && <g><Motes o={0.5} n={18} color="#C9B8FF" /><Voice x={700} y={20} s={0.5} f={f} o={0.35 + app * 0.3} lean={0.2} dir={-1} /><Prints x0={-1200} y0={160} n={8} dx={160} t={1} /></g>}
        {k === 'lost' && <g><Rider x={-300 + Math.sin(f / 40) * 260} y={80} s={0.85} f={f} look={UC.teller} dir={Math.cos(f / 40) > 0 ? 1 : -1} walk /><Prints x0={-1200} y0={160} n={14} dx={160} t={1} /><WindLines x={-200} y={-300} f={f} n={7} w={1600} o={0.6} /></g>}
        {k === 'wallring' && <g><Dune x={0} y={-60} w={2200} color="#5E5672" /><path d="M-700,-120 L700,-120" stroke="#FFE3A6" strokeWidth={8} strokeDasharray="40 20" opacity={0.5 + 0.3 * Math.sin(f / 10)} /><Rings x={0} y={-160} s={0.9} f={f} o={0.4 + app * 0.6} /></g>}
        {k === 'caravan' && <g><GhostCity x={300} y={-80} s={0.55} f={f} o={0.3 + app * 0.6} /><Campfire x={-500} y={64} s={0.7} f={f} /><People who={[['teller', 'tell', -850], [2, 'listen', -150], ['m3', 'listen', 100]]} f={f} tE={tE} /><LoadCamel x={700} y={80} s={0.5} f={f} seed={4} /><Glow x={-500} y={-60} r={700} color="#FF9A3A" o={0.25} /></g>}
        {k === 'scholar' && <g><rect x={-1500} y={-1000} width={3000} height={1100} fill="#5A4A3A" /><rect x={-900} y={-180} width={1100} height={60} fill="#7A4A2A" stroke={LN} strokeWidth={5} /><OldBook x={-350} y={-230} s={0.45} open={1} /><People who={[['scholar', 'shake', 450]]} f={f} tE={tE} /></g>}
        {k === 'teller' && <g><Campfire x={0} y={64} s={0.7} f={f} /><People who={[['teller', 'warn', -500], [2, 'listen', 450], [3, 'scared', 750]]} f={f} tE={tE} /><Glow x={0} y={-60} r={800} color="#FF9A3A" o={0.3} /></g>}
      </L>
      <L p={1}><rect x={-1300} y={-1060} width={2600} height={1360} fill="none" stroke="#C9A46A" strokeWidth={26} /><rect x={-1260} y={-1020} width={2520} height={1280} fill="none" stroke="#6A4A2A" strokeWidth={8} /></L>
      <Wash color="#3A1A2A" o={0.12} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. close-ups ----------
/** o.kind: book (the old book opens), stone (a hand lifts a carved stone, the sand hisses), burner (the incense burner, glowing),
 *  skin (a nearly empty water skin), finger (the grandfather's raised finger over a stone), resin (a frankincense tree, tears),
 *  parchment (Ptolemy's map unrolls; mark circles the dot), glass (craters, black glass, iron), meteor (a fireball falls into the sand),
 *  sat (a satellite over the Earth), satimg (the satellite image: lines meet at Shisr), sinkhole (the fort tilts into the pit, section),
 *  news (the newspaper headline), quote (a quote card: o.quote), grains (sand sliding on a dune face makes sound), wellpull (water pulled
 *  from the well, the ground sags), face (a cast face close: o.who, o.act) */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'book';
  const after = (d = 20) => clamp((f - tE) / d);
  const bright = ['book', 'parchment', 'news', 'quote', 'resin', 'glass', 'grains', 'wellpull', 'sinkhole'].includes(k);
  const bg = ['book', 'parchment', 'quote'].includes(k) ? '#3A2A22' : k === 'news' ? '#4A3A30' : ['resin', 'glass', 'grains'].includes(k) ? '#8AB8D8' : ['wellpull', 'sinkhole'].includes(k) ? '#2E3A4A' : k === 'sat' ? '#05040C' : '#120E1A';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={bright ? 0.5 : 0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={bg} /></L>
      <L>
        {k === 'book' && <OldBook x={0} y={-60} s={0.85} open={E.out(clamp(f / 30))} mark={after(30)} title={1} />}
        {k === 'stone' && <g><path d="M-1200,100 C-600,40 600,60 1200,100 L1200,600 L-1200,600 Z" fill="#E2BC82" stroke={LN} strokeWidth={6} /><g transform={`translate(0,${-clamp(f / 40) * 220})`}><rect x={-160} y={-80} width={320} height={160} fill="#C9B48A" stroke={LN} strokeWidth={6} /><path d="M-110,0 q40,-40 80,0 q40,40 80,0" stroke="#8A7A5A" strokeWidth={8} fill="none" /><Hand x={60} y={-60} s={1.3} t={1} scar={0} /></g>{Array.from({ length: 10 }, (_, i) => { const u = (f / 20 + i / 10) % 1; return <circle key={i} cx={-200 + i * 45} cy={90 - u * 160} r={8} fill="#F2D2A0" opacity={1 - u} />; })}<Glow x={0} y={-100} r={600} color="#FFB04A" o={0.15} /></g>}
        {k === 'burner' && <g><Burner x={0} y={0} s={2.6} f={f} glow={1} /><Motes o={0.4} n={10} color="#FFE3A6" /></g>}
        {k === 'skin' && <g><Skin x={0} y={-300} s={3.2} full={0.25 - clamp(f / 120) * 0.2} rot={Math.sin(f / 20) * 6} /><Glow x={0} y={-300} r={700} color="#FF9A3A" o={0.15} /></g>}
        {k === 'finger' && <g><path d="M-1200,100 C-600,60 600,80 1200,100 L1200,600 L-1200,600 Z" fill="#E2BC82" /><rect x={-80} y={20} width={160} height={90} fill="#C9B48A" stroke={LN} strokeWidth={5} /><g transform={`translate(0,${-420 + Math.sin(f / 15) * 10})`}><rect x={-30} y={-240} width={60} height={200} rx={30} fill="#8E5B40" stroke={LN} strokeWidth={6} /><rect x={-90} y={-60} width={180} height={160} rx={50} fill="#8E5B40" stroke={LN} strokeWidth={6} /><rect x={-120} y={90} width={240} height={200} fill="#9A7A52" stroke={LN} strokeWidth={6} /></g></g>}
        {k === 'resin' && <g><path d="M-1400,200 C-600,0 200,80 1400,-100 L1400,600 L-1400,600 Z" fill="#B89A6A" stroke={LN} strokeWidth={6} /><Frank x={-100} y={140} s={1.5} f={f} tears={clamp(f / 60)} /><People who={[['m2', 'work', 380, 160]]} f={f} tE={tE} /></g>}
        {k === 'parchment' && <Parchment x={0} y={-300} s={1} f={f} k={E.out(clamp(f / 30))} mark={after(20)} />}
        {k === 'glass' && <g><Ground y={120} color="#E8D2A8" lip="#FFF0C8" /><Craters x={-150} y={90} s={0.6} f={f} /><People who={[['philby', 'stare', 480]]} f={f} tE={tE} /></g>}
        {k === 'meteor' && <g><Sky k="night" horizon={-60} stars moon={null} /><Dunes y={-40} h={100} seed={4} color="#3E3858" /><Ground y={80} color={SAND.night} lip="#7E7698" /><Meteor k={clamp(f / 75)} x0={-1100} y0={-1000} x1={400} y1={40} /></g>}
        {k === 'sat' && <g><Motes o={0.8} n={40} color="#FFFFFF" /><circle cx={0} cy={700} r={900} fill="#3A6A9A" stroke={LN} strokeWidth={8} /><path d="M-500,40 C-300,-60 0,-100 200,-60 C300,0 200,120 0,140 Z" fill="#D9B47A" stroke={LN} strokeWidth={5} /><Satellite x={-900 + clamp(f / Math.max(60, len)) * 1500} y={-560} s={1} f={f} /><path d={`M${-900 + clamp(f / Math.max(60, len)) * 1500},-480 L${-700 + clamp(f / Math.max(60, len)) * 1500},20 L${-1100 + clamp(f / Math.max(60, len)) * 1500},20 Z`} fill="#FFFFFF" opacity={0.12} /></g>}
        {k === 'satimg' && <SatImage f={f} k={clamp(f / 70)} />}
        {k === 'sinkhole' && <SinkFort x={0} y={-100} s={1} f={f} fall={clamp((f - 10) / 60)} diagram />}
        {k === 'news' && <Paper x={0} y={-300} s={0.9} f={f} k={E.out(clamp(f / 20))} head={o.head ?? 'ATLANTIS OF THE SANDS'} />}
        {k === 'quote' && <g><rect x={-800} y={-640} width={1600} height={680} fill="#EDE0BE" stroke={LN} strokeWidth={8} transform="rotate(-1.5)" /><text x={-720} y={-470} fontFamily="Alfa Slab One" fontSize={200} fill="#B8862A">“</text>
          {(o.quote ?? ['UBAR:', 'A REGION', 'AND A PEOPLE']).map((ln: string, i: number) => <text key={i} x={0} y={-420 + i * 120} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={96} fill="#2a1420" opacity={clamp(f / 10 - i)}>{ln}</text>)}
          {o.by && <text x={500} y={-20} textAnchor="end" fontFamily="Alfa Slab One" fontSize={52} fill="#6A4A2A" opacity={clamp(f / 10 - 3)}>{o.by}</text>}</g>}
        {k === 'grains' && <Grains f={f} k={1} />}
        {k === 'wellpull' && <g transform="translate(0,-420) scale(0.75)"><WellPull f={f} k={clamp(f / 90)} /></g>}
        {k === 'face' && <g><Glow x={0} y={-300} r={800} color={o.warm ? '#FF9A3A' : '#7A86FF'} o={0.25} /><People who={[[o.who ?? 'salim', o.act ?? 'freeze', 0, (UC[o.who ?? 'salim'] as any)?.child ? 330 : 660]]} f={f} tE={tE} s={(UC[o.who ?? 'salim'] as any)?.child ? 2.3 : 2.0} /></g>}
      </L>
      <Motes o={0.3} n={12} color={['burner', 'stone'].includes(k) ? '#FFE3A6' : '#FFB07A'} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. maps ----------
const PLACES: Record<string, [number, number]> = { ...OMAP, shisr: [400, 560], salalah: [500, 660], dhofar: [470, 620], rubkhali: [80, 420], wabar: [-40, 320], south: [-200, 700], ibri: [430, 230], muscat: [820, 150], najd: [-460, 60], hadramawt: [-80, 860], levant: [-1300, -1400], yabrin: [-180, 120], c1: [250, 380], c2: [120, 220], c3: [-60, 60], c4: [-260, -180], habarut: [330, 640], farwell: [250, 500] };
/** o: pins [place], routes [[from, to]], hi (the red pin), shade {x,y,rx,ry} (a wide region), mcx, mcy, mw, v */
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const r = clamp((f - tE) / 50);
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? 300, y: o.mcy ?? 400, w: o.mw ?? 1600, h: (o.mw ?? 1600) * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><OmanMap f={f} route={0} routes={[]} oman={o.oman ?? 1} />
        {o.shade && <ellipse cx={o.shade.x} cy={o.shade.y} rx={o.shade.rx} ry={o.shade.ry} fill="#C8102E" opacity={0.18 * r + 0.05} stroke="#C8102E" strokeWidth={8} strokeDasharray="30 20" />}
        {(o.routes ?? []).map(([a, b]: [string, string], i: number) => { const A = PLACES[a], B = PLACES[b]; const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 - 100; return <path key={i} d={`M${A[0]},${A[1]} Q${mx},${my} ${B[0]},${B[1]}`} stroke="#B5473C" strokeWidth={12} strokeDasharray="30 16" fill="none" pathLength={1000} style={{ strokeDasharray: `${1000 * clamp(r * 1.5 - i * 0.3)} 1000` }} />; })}
        {(o.pins ?? []).map((p: string, i: number) => <Pin key={p} at={PLACES[p]} k={E.back(clamp((f - tE - i * 10) / 12))} color={p === (o.hi ?? 'shisr') ? '#C8102E' : '#2E5E7E'} />)}
        {o.camels && Array.from({ length: 3 }, (_, i) => { const A = PLACES[o.camels[0]], B = PLACES[o.camels[1]]; const u = clamp(((f / 120) + i * 0.12) % 1); return <circle key={i} cx={A[0] + (B[0] - A[0]) * u} cy={A[1] + (B[1] - A[1]) * u} r={18} fill="#6A4A2A" stroke={LN} strokeWidth={4} />; })}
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
      <L p={0.6}><GhostCity x={300} y={-40} s={0.5} f={f} o={0.7} /><Dune x={500} y={40} w={1800} color={SAND.night} /></L>
      <L p={0.9}><Ground y={180} color={SAND.nightNear} lip="#7E7698" /><Campfire x={-700} y={190} s={0.5} f={f} /></L>
      <Wash color="#140A1A" o={0.28} />
      <L><text x={0} y={-600} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={230} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>وبار</text>
        <text x={0} y={-460} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={76} fill="#FFE3A6" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>UBAR</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 12. today: a desk, a blackboard, the dig ----------
/** o.kind: desk (Clapp reads Thomas's book at a desk), board (a scholar at a blackboard), end (closing card with a comments icon) */
export const Modern = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'desk';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 1900, h: (o.cw ?? 1900) * 0.5625 }, o.v ?? 0)} vignette={0.45}>
      <L p={0.6}><rect x={-3000} y={-2000} width={6000} height={2060} fill={k === 'board' ? '#E9E2D2' : k === 'end' ? '#140E1C' : '#D9CBB0'} /><rect x={-3000} y={60} width={6000} height={1200} fill={k === 'end' ? '#1E1626' : '#8A6A4A'} />
        {k === 'board' && <Board x={-200} y={-300} s={0.9} f={f} word={o.word ?? 'UBAR = A REGION'} />}
        {k === 'desk' && <g><rect x={300} y={-820} width={760} height={560} fill="#8AB8D8" stroke="#5A4A3A" strokeWidth={24} /><path d="M320,-360 C520,-440 760,-400 1040,-370 L1040,-280 L320,-280 Z" fill="#E2BC82" /></g>}
      </L>
      <L>
        {k === 'desk' && <g><rect x={-900} y={-60} width={1300} height={60} fill="#7A4A2A" stroke={LN} strokeWidth={5} /><OldBook x={-300} y={-110} s={0.45} open={1} mark={clamp(f / 40)} /><People who={[['clapp', 'stare', 250]]} f={f} tE={tE} /></g>}
        {k === 'board' && <People who={[['zarins', 'tell', 600]]} f={f} tE={tE} />}
        {k === 'end' && <g><GhostCity x={0} y={-60} s={0.6} f={f} o={0.5} /><g transform={`translate(0,-420) scale(${1 + Math.sin(f / 10) * 0.04})`}><rect x={-160} y={-120} width={320} height={200} rx={30} fill="#FFE3A6" stroke={LN} strokeWidth={8} /><path d="M-60,80 L-100,160 L20,80 Z" fill="#FFE3A6" stroke={LN} strokeWidth={8} />{[-70, 0, 70].map((dx) => <circle key={dx} cx={dx} cy={-20} r={18} fill="#2a1420" />)}</g></g>}
      </L>
      {words(o, at)}
    </Scene>
  );
};
export const _unused = [Clouds, Sidr, Hand, Graveyard, Grave, Bier, Flock, Wisp, Shade, Stall, Dallah, WindLines, Mosque, Dog, LoadCamel];
