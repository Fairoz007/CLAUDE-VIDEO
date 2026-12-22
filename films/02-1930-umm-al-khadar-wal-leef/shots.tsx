// Al-Qutrub: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; lanterns flicker, the sea moves, the shape walks. Events land on a cue word.
import React from 'react';
import { E, clamp, kfPose, lerp, mix, rnd } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Motes, Sky, Sea, Palm } from '../engine/nature';
import { Ground } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Dhow, LN } from './gulfkit';
import { GulfMap, pinXY } from './darakit';
import { Basin, Beads, Bed, Boat, Book, Bug, Bundle, CoolBox, Cradle, CupBread, Door, Grave, Hull, Jar, Knife, Lantern, MudHouse, Paper, PotFire, Prints, Shade, Shovel, Stone, Stoop, Tally, Tracks, Twig, lookOf } from './qkit';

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
    [{ ...c, y: c.y + c.h * 0.22, w: c.w * 0.9, h: c.h * 0.9 }, { ...c, y: c.y - c.h * 0.22, w: c.w * 0.95, h: c.h * 0.95 }],
  ][v % 5];
  return camAt(f, [[0, k[0]], [len + 4, k[1], E.soft]]);
};
export const fromCue = (o: O, v: any, f: number, at: (s: number) => number, d = 20, fr = 0.45): number => {
  if (v === undefined || v === false) return 0;
  if (typeof v === 'number') return v;
  if (v === true) return 1;
  return clamp((f - at(tw(o.n, String(v), fr))) / d);
};
/** a value that changes on a cue: number | [from, to, cue, frames] */
export const val = (o: O, v: any, f: number, at: (s: number) => number, def = 0): number => {
  if (v === undefined) return def;
  if (typeof v === 'number') return v;
  if (Array.isArray(v)) return lerp(v[0], v[1], E.inOut(fromCue(o, v[2], f, at, v[3] ?? 40)));
  return def;
};

// ---------- people and their acting ----------
type Who = [string | number, string, number, number?, number?]; // [cast key | 'w1' woman | 'm1' young midwife | 'v1' villager, act, x, y, scale]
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
    case 'hold': return { ...EMO.tender, lhx: 40, lhy: -330, rhx: 140, rhy: -340, eyeY: 6, eyeX: 4, headTilt: 12 + Math.sin(f / 30) * 3 };
    case 'holdscared': return { ...EMO.scared, wide: 1.25, tremble: 0.5, lhx: 40, lhy: -330, rhx: 140, rhy: -340, eyeX: 6, headTilt: -4 };
    case 'rock': return { ...EMO.tender, lean: Math.sin(f / 14) * 6, lhx: 40, lhy: -330, rhx: 140, rhy: -340, eyeY: 6, headTilt: 12 + Math.sin(f / 14) * 5 };
    case 'doze': return { ...EMO.neutral, lids: 0.9, smile: 0, eyeY: 8, headTilt: 18 + Math.max(0, Math.sin(f / 20)) * 14, ...G.clasp };
    case 'wash': return { ...EMO.neutral, smile: 0.2, lean: 10, lhx: 60 + Math.sin(f / 4) * 20, lhy: -250, rhx: 120 - Math.sin(f / 4) * 20, rhy: -255, eyeY: 9, headTilt: 14 };
    case 'flint': return { ...EMO.worried, lean: 12, lhx: 80, lhy: -260, rhx: 130 + Math.abs(Math.sin(f / 3)) * 40, rhy: -280, eyeY: 8, headTilt: 12 };
    case 'draw': return { ...EMO.worried, lhx: -60, lhy: -230, rhx: 200, rhy: -480 + Math.sin(f / 6) * 50, eyeY: -4, eyeX: 6, headTilt: -6 };
    case 'tuck': return { ...EMO.tender, lean: 20, lhx: 140, lhy: -200, rhx: 220, rhy: -190 + Math.sin(f / 8) * 10, eyeY: 9, headTilt: 18 };
    case 'check': return { ...EMO.neutral, smile: 0.1, lean: 16, lhx: 120, lhy: -240, rhx: 200, rhy: -250 + Math.sin(f / 8) * 8, eyeY: 9, headTilt: 16 };
    case 'blade': return { ...EMO.determined, lhx: 60, lhy: -300, rhx: 210, rhy: -430 + Math.sin(f / 9) * 10, eyeX: 6, eyeY: -2, headTilt: 4 };
    case 'tired': return { ...EMO.grieving, lids: 0.65, smile: 0, eyeY: 4, headTilt: 10 + Math.sin(f / 40) * 4, lhx: 40, lhy: -330, rhx: 140, rhy: -340 };
    case 'height': return { ...EMO.scared, talk: 1, lhx: -60, lhy: -230, rhx: 160, rhy: -640 + Math.sin(f / 8) * 20, eyeY: -8, headTilt: -10 };
    case 'ululate': return { ...EMO.happy, open: 0.6, talk: 1, lhx: 60, lhy: -470, rhx: 130, rhy: -470 + Math.sin(f / 3) * 10, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'vacc': return { ...EMO.warm, talk: 1, lean: 8, lhx: 120, lhy: -320, rhx: 220, rhy: -330 + Math.sin(f / 10) * 6, eyeX: 5, eyeY: 4, headTilt: 8 };
    case 'teach': return { ...EMO.warm, talk: 1, ...kfPose(f, [[0, G.raise], [40, G.point], [80, G.chest], [120, G.raise]]), headTilt: Math.sin(f / 20) * 6 };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
/** people; acts 'walk' 'walkl' (walk right / left), 'run'; add '+B' to hold the wrapped baby, '+C' to carry the vaccine cool box */
export const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number; cry?: number }> = ({ who, f, tE, s = 1, cry = 0 }) => (
  <g>{who.map(([c, a0, x, y, sc], i) => {
    const m = a0.match(/\+([BC])$/); const extra = m ? m[1] : '';
    const a = a0.replace(/\+[BC]$/, '');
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
    if (extra === 'B' && !/^(hold|rock|holdscared|tired)$/.test(a)) pose = { ...pose, lhx: 40, lhy: -330, rhx: 140, rhy: -340 };
    if (extra === 'C') pose = { ...pose, rhx: 150, rhy: -300 };
    const hx = px + (pose.rhx ?? 150) * ks, hy = yy + ((pose.rhy ?? -300) + 20) * ks;
    return <g key={i}><Puppet look={look} pose={pose} x={px} y={yy} s={ks} frame={f + i * 5} />
      {extra === 'B' && <Bundle x={px + 95 * ks} y={yy - 330 * ks} s={0.62 * ks} f={f} cry={cry} sleep={cry > 0.1 ? 0 : 1} rot={-8} />}
      {extra === 'C' && <CoolBox x={hx} y={hy + 150 * ks} s={0.7 * ks} />}
    </g>;
  })}</g>
);

const NIGHT = '#141038';
export const skyK = (k: string) => (k === 'night' ? 'night' : k === 'dawn' ? 'dawn' : k === 'dusk' ? 'dusk' : k === 'gold' ? 'gold' : 'morning') as any;
export const grade = (k: string) => k === 'night' ? <Wash color={NIGHT} o={0.32} /> : k === 'dusk' ? <Wash color="#FF7A4A" o={0.16} mode="soft-light" /> : k === 'dawn' ? <Wash color="#7A9AFF" o={0.16} mode="soft-light" /> : k === 'gold' ? <Wash color="#FFB06A" o={0.14} mode="soft-light" /> : null;
/** Hajar ridges on the horizon */
const Ridges: React.FC<{ y: number; dark?: number; seed?: number; color?: string }> = ({ y, dark = 0, seed = 2, color }) => {
  const pts: string[] = []; const n = 24, x0 = -3400, x1 = 3400;
  for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; const h = 260 + Math.abs(Math.sin(i * 1.3 + seed)) * 380 + (i % 4) * 50; pts.push(`L${x},${y - h}`); }
  const c = color ?? (dark ? '#2A2440' : '#B07A55');
  return <g><path d={`M${x0},${y} ${pts.join(' ')} L${x1},${y} Z`} fill={c} stroke={LN} strokeWidth={5} /><path d={`M${x0},${y} ${pts.join(' ')}`} stroke={dark ? '#4A4468' : '#D8A07A'} strokeWidth={7} fill="none" opacity={0.6} /></g>;
};
/** a small clay oil lamp with a flame of brightness b (0 = out, a smoke line rises) */
const Lamp: React.FC<{ x: number; y: number; s?: number; b: number; f: number; smoke?: number }> = ({ x, y, s = 1, b, f, smoke = 0 }) => {
  const fl = b * (0.9 + Math.sin(f / 3) * 0.08 + Math.sin(f / 7.3) * 0.06);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-90,-10 Q-100,-70 0,-70 Q80,-70 120,-50 L150,-60 L130,-30 Q90,0 0,0 Q-80,0 -90,-10 Z" fill="#B5643A" stroke={LN} strokeWidth={6} />
      <ellipse cx={-10} cy={-66} rx={50} ry={12} fill="#5A2A1A" />
      {fl > 0.02 && <g transform={`translate(140,-62) scale(${0.4 + fl * 0.8},${0.3 + fl * 0.9})`}><path d={`M0,0 Q-34,-40 ${Math.sin(f / 4) * 10},-120 Q34,-40 0,0 Z`} fill="#FFB04A" stroke={LN} strokeWidth={3} /><path d="M0,-4 Q-14,-30 0,-64 Q14,-30 0,-4 Z" fill="#FFF2B0" /></g>}
      {smoke > 0.02 && <path d={`M140,-70 q${20 + Math.sin(f / 9) * 10},-60 0,-120 q-${20 + Math.sin(f / 7) * 10},-60 0,-120`} stroke="#C8C4D8" strokeWidth={8} fill="none" opacity={smoke * 0.7} strokeLinecap="round" />}
    </g>
  );
};

// ---------- 1. the mud room (inside) ----------
/** o: k (night|day|dawn), modern (painted modern room), lamp {x, b: number | [from,to,cue,frames]}, door {x, shade, tilt, sway, open},
 *  cradle {x, baby, cry, beads, swing}, bed {x, knife}, tally {x, y, n: number | [from,to,cue]}, pot {x, blade}, beads (x), jar (x), smoke (val),
 *  who, cry (val: the held baby cries), cx, cy, cw, v */
export const Room = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.k ?? 'night';
  const night = k === 'night';
  const cw = o.cw ?? 2000;
  const lx = o.lamp?.x ?? -300;
  const b = o.lamp === false ? 0 : val(o, o.lamp?.b, f, at, 1);
  const smoke = val(o, o.smoke, f, at, 0);
  const shade = o.door ? val(o, o.door.shade, f, at, 0) : 0;
  const tilt = o.door ? val(o, o.door.tilt, f, at, 0) : 0;
  const cry = val(o, o.cry, f, at, 0);
  const wall = o.modern ? '#E8D8C0' : '#A87A58';
  const held = (o.who ?? []).some((w: any) => /\+B$/.test(w[1]));
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.7 : 0.55}>
      <L p={0.75}>
        <rect x={-3200} y={-2200} width={6400} height={2260} fill={wall} />
        {!o.modern && Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-2800 + i * 230 + rnd(i) * 60},${-900 + rnd(i * 3) * 700} q40,-10 80,0`} stroke="#8A5E40" strokeWidth={10} opacity={0.5} />)}
        {!o.modern && <g><rect x={-3200} y={-1330} width={6400} height={70} fill="#5A3A22" />{Array.from({ length: 14 }, (_, i) => <g key={i}><rect x={-2900 + i * 440} y={-1360} width={60} height={110} rx={18} fill="#6A4A2A" stroke={LN} strokeWidth={4} /></g>)}</g>}
        {o.modern && <g><rect x={-3200} y={-200} width={6400} height={260} fill="#C8B89A" /><rect x={-1700} y={-900} width={500} height={420} fill="#9AC0D8" stroke={LN} strokeWidth={8} /><path d="M-1450,-900 L-1450,-480 M-1700,-690 L-1200,-690" stroke={LN} strokeWidth={6} /></g>}
        {!o.modern && <g><path d="M-1700,-560 L-1700,-820 Q-1580,-920 -1460,-820 L-1460,-560 Z" fill="#6A4630" stroke={LN} strokeWidth={6} /><Jar x={-1580} y={-570} s={0.55} /></g>}
        {o.shelf && <g transform={`translate(${o.shelf},-560)`}><rect x={-420} y={-40} width={840} height={30} fill="#6A4A2A" stroke={LN} strokeWidth={5} /><rect x={-420} y={-300} width={840} height={30} fill="#6A4A2A" stroke={LN} strokeWidth={5} />{Array.from({ length: 14 }, (_, i) => <rect key={i} x={-400 + i * 58} y={i % 2 ? -230 : -200} width={46} height={i % 2 ? 190 : 160} fill={['#8A2A2A', '#2E5E4E', '#B8862E', '#4A3A6A'][i % 4]} stroke={LN} strokeWidth={4} transform={i > 6 ? 'translate(0,260)' : undefined} />)}</g>}
        {o.tally && <Tally x={o.tally.x ?? 500} y={o.tally.y ?? -520} s={o.tally.s ?? 1} n={val(o, o.tally.n, f, at, 1)} />}
        {o.beads !== undefined && <Beads x={o.beads} y={-760} s={0.8} f={f} />}
        {o.door && <Door x={o.door.x ?? 1150} y={60} s={o.door.s ?? 1} f={f} night={night} dawn={k === 'dawn'} sway={o.door.sway ?? 0.4} open={o.door.open ?? 0.6} shade={shade} tilt={tilt} />}
      </L>
      <L>
        <rect x={-3200} y={60} width={6400} height={1400} fill={o.modern ? '#B8A080' : '#7A5640'} />
        <rect x={-1500} y={230} width={3000} height={260} rx={20} fill={o.modern ? '#5A7A9A' : '#8E2638'} stroke={LN} strokeWidth={6} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-1400 + i * 240},360 l60,-50 l60,50 l-60,50 Z`} fill={o.modern ? '#E6DCC6' : '#E8B84A'} stroke={LN} strokeWidth={3} />)}
        <path d="M-1500,260 L1500,260 M-1500,460 L1500,460" stroke={o.modern ? '#E6DCC6' : '#E8B84A'} strokeWidth={10} strokeDasharray="30 20" />
        {o.bed && <Bed x={o.bed.x ?? -500} y={150} s={o.bed.s ?? 1} knife={val(o, o.bed.knife, f, at, 1)} dark={night && b < 0.4 ? 1 : 0} f={f} />}
        {o.jar !== undefined && <Jar x={o.jar} y={170} s={0.8} />}
        {o.pot && <PotFire x={o.pot.x ?? 600} y={200} s={o.pot.s ?? 0.7} f={f} blade={o.pot.blade} />}
        {o.cradle && <Cradle x={o.cradle.x ?? 700} y={60} s={o.cradle.s ?? 1} f={f} swing={o.cradle.swing ?? 4} baby={o.cradle.baby && !held} cry={cry} beads={o.cradle.beads} dark={night && b < 0.3 ? 1 : 0} />}
        {o.lamp !== false && !o.modern && <Lamp x={lx} y={170} s={1.2} b={b} f={f} smoke={smoke} />}
        {b > 0.02 && <Glow x={lx + 150} y={-80} r={950} color="#FFB04A" o={0.45 * b * (0.92 + Math.sin(f / 4) * 0.06)} />}
        <People who={o.who ?? []} f={f} tE={tE} cry={cry} />
        {o.fg && <g opacity={0.9}>{o.fg}</g>}
      </L>
      {night && <Wash color="#0E0A26" o={0.26 + (1 - b) * 0.36} />}
      {night && b < 0.5 && o.door && <Glow x={o.door.x ?? 1150} y={-200} r={900} color="#7A90E8" o={0.18 * (1 - b)} />}
      {!night && !o.modern && <Wash color="#1A1030" o={0.1} />}
      {words(o, at)}
    </Scene>
  );
};

const pos = (o: O, v: any, f: number, at: (s: number) => number, def = 0): number => val(o, v, f, at, def);
const DEFG: [number, number, number][] = [[-2300, 90, 0.8], [-1500, 60, 0.9], [-700, 120, 1], [700, 120, 1], [1500, 60, 0.9], [2300, 90, 0.8], [-1900, -60, 0.6], [-300, -80, 0.62], [1100, -60, 0.6], [2700, -50, 0.55], [-2900, -40, 0.55]];

// ---------- 2. the graveyard on the sand hill above the sea ----------
/** o: k (night|dawn|day|dusk), grave (main grave at x 0: scrape val, fresh), graves false (only the main one), sea (default true), moon,
 *  stoop {x | [from,to,cue,frames], o val, walk, dig val, head val, dir, light val, s}, lantern {x, b val, s}, prints {t val, spots val, wipe val, x1},
 *  tracks {t val, r}, shovel {x, rot}, twig {x, snap val}, cup (x), who, cx, cy, cw, v */
export const Yard = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const night = k === 'night';
  const dk1 = night ? 1 : k === 'dusk' || k === 'dawn' ? 0.35 : 0;
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2600;
  const lb = o.lantern ? val(o, o.lantern.b, f, at, 1) : 0;
  const st = o.stoop;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -180, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.72 : 0.45}>
      <Sky k={skyK(k)} horizon={-260} stars={night} moon={night ? (o.moon ?? [-1100, -640]) : null} sun={k === 'day' ? [1100, -900, 80] : k === 'dawn' ? [1500, -300, 110] : null} />
      {o.sea !== false && <L p={0.3}><Sea k={skyK(k)} y={-260} rows={4} amp={4} speed={0.4} w={5200} />{night && <Glow x={(o.moon ?? [-1100])[0]} y={-200} r={700} ry={80} color="#DCE6FF" o={0.25} />}</L>}
      <L p={0.55}><path d="M-3600,-120 Q-1500,-190 0,-175 Q1600,-170 3600,-110 L3600,200 L-3600,200 Z" fill={mix('#C9A270', '#3A3656', dk1 * 0.7)} stroke={LN} strokeWidth={6} />
        {o.graves !== false && DEFG.filter((g) => g[1] < 0).map(([x, y, s], i) => <Grave key={i} x={x} y={-90 + y * 0.3} s={s * 0.6} dark={dk1} seed={i + 3} />)}</L>
      <L>
        <Ground y={60} color={mix('#D9B37E', '#4A4466', dk1 * 0.7)} lip={night ? '#8A84A8' : '#F0CC98'} />
        {o.graves !== false && DEFG.filter((g) => g[1] >= 0 && Math.abs(g[0]) > 400).map(([x, y, s], i) => <Grave key={i} x={x * 1.25} y={y + 60} s={s * 1.35} dark={dk1} seed={i} />)}
        {o.grave !== false && <Grave x={o.gx ?? 0} y={190} s={1.45} dark={dk1} scrape={val(o, o.grave?.scrape, f, at, 0)} fresh seed={9} />}
        {o.prints && <Prints x0={(o.gx ?? 0) + 200} y0={190} x1={o.prints.x1 ?? 2600} y1={o.prints.y1 ?? -120} t={val(o, o.prints.t, f, at, 1)} spots={val(o, o.prints.spots, f, at, 0)} wipe={val(o, o.prints.wipe, f, at, 0)} dark={dk1} s={0.9} />}
        {o.tracks && <Tracks cx={o.tracks.x ?? 0} cy={200} r={o.tracks.r ?? 650} t={val(o, o.tracks.t, f, at, 1)} dark={dk1} />}
        {o.shovel && <Shovel x={o.shovel.x ?? -500} y={230} s={0.9} rot={o.shovel.rot ?? -80} />}
        {o.twig && <Twig x={o.twig.x ?? 0} y={250} s={0.6} snap={val(o, o.twig.snap, f, at, 0)} />}
        {o.cup !== undefined && <CupBread x={o.cup} y={250} s={0.6} />}
        <People who={o.who ?? []} f={f} tE={tE} />
        {st && <Stoop x={pos(o, st.x, f, at, 600)} y={st.y ?? 160} s={st.s ?? 0.9} o={val(o, st.o, f, at, 1)} f={f} walk={st.walk} dig={val(o, st.dig, f, at, 0)} head={val(o, st.head, f, at, 0)} dir={st.dir ?? 1} light={val(o, st.light, f, at, 0)} />}
        {o.lantern && <Lantern x={o.lantern.x ?? -400} y={o.lantern.y ?? 230} s={o.lantern.s ?? 0.9} b={lb} f={f} swing={o.lantern.swing ?? 0} />}
        {o.wind && <g opacity={0.45}>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${((i * 397 + f * 26) % 6000) - 3000},${-500 + (i % 6) * 110} l160,-10`} stroke={night ? '#8A84A8' : '#E8D0A8'} strokeWidth={6} strokeLinecap="round" />)}</g>}
      </L>
      {night && <Wash color="#0E0A26" o={0.3 - lb * 0.12} />}
      {grade(k === 'night' ? 'none' : k)}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. the town: beach and yard, market lane, the creek, modern Sur ----------
/** o: place (beach | lane | khor | modern), k, who, boat {x, sand, afloat, gull}, hull (x), bench (x), cx, cy, cw, v */
export const Town = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const pl = o.place ?? 'beach';
  const k = o.k ?? (pl === 'modern' ? 'night' : 'day');
  const night = k === 'night';
  const dk1 = night ? 1 : 0;
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2600;
  const sea = pl !== 'lane';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.65 : 0.4}>
      <Sky k={skyK(k)} horizon={-200} stars={night} moon={night ? [900, -950] : null} sun={k === 'day' ? [-1000, -880, 80] : k === 'gold' ? [-1200, -420, 120] : k === 'dawn' ? [1300, -260, 110] : null} />
      <L p={0.3}><Ridges y={-200} dark={dk1} seed={5} /></L>
      {sea && <L p={0.5}><Sea k={skyK(k)} y={-180} rows={4} amp={5} speed={0.5} w={5200} />{[-1500, 1800].map((x, i) => <Dhow key={i} x={x} y={-130} s={0.4} f={f} seed={i + 4} dir={i ? -1 : 1} crew={1} />)}</L>}
      <L p={0.78}>
        {pl === 'lane' && [-2000, -1250, -500, 400, 1150, 1900].map((x, i) => <MudHouse key={i} x={x} y={-20} s={0.8} lit={night || k === 'dusk' ? (i % 2 ? 1 : 0.4) : 0} dark={dk1} seed={i} />)}
        {pl === 'beach' && <g><MudHouse x={-2200} y={-120} s={0.6} dark={dk1} /><MudHouse x={-1600} y={-120} s={0.55} dark={dk1} seed={2} /><MudHouse x={2200} y={-120} s={0.6} dark={dk1} seed={3} /></g>}
        {pl === 'modern' && Array.from({ length: 16 }, (_, i) => <g key={i}><rect x={-3000 + i * 380} y={-200 - (i % 4) * 90} width={300} height={200 + (i % 4) * 90} fill="#2A2A48" stroke={LN} strokeWidth={5} />{[0, 1, 2].map((q) => <rect key={q} x={-2960 + i * 380 + q * 90} y={-160 - (i % 4) * 60} width={50} height={50} fill="#FFD27A" opacity={0.6 + 0.3 * Math.sin(f / 20 + i + q)} />)}</g>)}
        {pl === 'modern' && Array.from({ length: 20 }, (_, i) => <circle key={i} cx={-3000 + i * 310} cy={-10} r={14} fill="#FFE8A8" />)}
      </L>
      <L>
        <Ground y={60} color={night ? '#4E4866' : '#E2C08A'} lip={night ? '#8A84A8' : '#F6DCA8'} />
        {o.hull !== undefined && <Hull x={o.hull} y={60} s={0.85} dark={dk1} />}
        {o.boat && <Boat x={o.boat.x ?? 900} y={o.boat.y ?? 170} s={o.boat.s ?? 0.8} sand={o.boat.sand ?? 0} f={f} afloat={o.boat.afloat} gull={o.boat.gull} />}
        {o.bench !== undefined && <g><rect x={o.bench - 260} y={-40} width={520} height={60} rx={10} fill="#8A5A2E" stroke={LN} strokeWidth={6} /><g transform={`translate(${o.bench + 300},10)`}><path d="M-40,-90 Q-50,-20 0,0 Q50,-20 40,-90 Z" fill="#C8963A" stroke={LN} strokeWidth={5} /><path d="M30,-80 Q90,-120 60,-150" stroke="#C8963A" strokeWidth={10} fill="none" /></g></g>}
        {pl === 'modern' && <g>{[-1200, 1100].map((x, i) => <Dhow key={i} x={x} y={120} s={0.6} f={f} seed={i + 7} dir={i ? -1 : 1} crew={0} />)}</g>}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      {grade(k)}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. storybook pictures ----------
/** o.kind: graves (the shape walks between stones on paper), wolf (a man's outline and a wolf's outline under the moon), granny (a grandmother tells children by a lamp),
 *  dict (an old dictionary page), bug (the little creature that never rests), door (a student waits at a teacher's door at dawn), icons (o.g = [[icon, cue]...]:
 *  crowd, sun, moon, graves, face, legs, feb), grief (two lines over months; o.hold cue for the high line), manual (two manuals DSM-5-TR and ICD-11), split (sad man | small tracks) */
export const Story = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'graves';
  const p = clamp(f / Math.max(1, len));
  const app = (w: any, d = 24) => (w === undefined ? 1 : fromCue(o, w, f, at, d));
  const night = ['graves', 'wolf', 'granny', 'door', 'split'].includes(k);
  return (
    <Scene cam={move(f, len, { x: 0, y: -420, w: 3400, h: 1912 }, o.v ?? 0)} vignette={0.6}>
      <rect x={-4000} y={-3000} width={8000} height={6000} fill="#2A1E1A" />
      <L><Paper id={'pp' + o.n + k + (o.v ?? 0)} night={night}>
        {night && k !== 'door' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#1E1C44" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-1500 + ((i * 397) % 3000)} cy={-1250 + ((i * 211) % 700)} r={4 + (i % 3) * 2} fill="#FFF6DA" opacity={0.5 + 0.4 * Math.sin(f / 10 + i)} />)}<circle cx={1000} cy={-1050} r={90} fill="#F2EED8" /></g>}
        {k === 'graves' && <g><rect x={-1600} y={-60} width={3200} height={460} fill="#4A4466" />{[-1300, -700, -100, 500, 1100].map((x, i) => <Grave key={i} x={x} y={20 + (i % 2) * 40} s={0.8} dark={1} seed={i} />)}<Stoop x={lerp(-1400, 1300, p)} y={60} s={1.05} f={f} walk o={0.95} /></g>}
        {k === 'wolf' && <g><rect x={-1600} y={-60} width={3200} height={460} fill="#4A4466" /><circle cx={0} cy={-900} r={260} fill="#F2EED8" />
          <g transform="translate(-420,0)"><path d="M-80,0 L-60,-420 Q0,-480 60,-420 L80,0 Z" fill="#0A0814" /><circle cx={0} cy={-500} r={70} fill="#0A0814" /></g>
          <g transform={`translate(420,0)`} opacity={app(o.at2 ?? 'wolf', 30)}><path d="M-260,0 L-220,-200 Q-100,-300 120,-260 L220,-330 L240,-250 Q300,-220 300,-180 L200,-160 L160,0 L100,0 L110,-140 L-120,-140 L-150,0 Z" fill="#0A0814" /></g>
          <text x={0} y={-60} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={160} fill="#DCE6FF" opacity={0.25 + 0.15 * Math.sin(f / 10)}>=</text></g>}
        {k === 'granny' && <g><rect x={-1600} y={-200} width={3200} height={600} fill="#5A3A2A" /><Glow x={0} y={-300} r={900} color="#FFB04A" o={0.35} /><People who={[['granny', 'warn', -500, 0, 1.1], ['kid1', 'afraid', 250, 0, 1.1], ['kid2', 'scared', 650, 0, 1.1]]} f={f} tE={tE} /><g transform="translate(-50,-120)"><ellipse cx={0} cy={0} rx={70} ry={30} fill="#B5643A" stroke={LN} strokeWidth={5} /><path d={`M30,-20 Q10,-60 ${30 + Math.sin(f / 4) * 6},-100 Q50,-60 30,-20 Z`} fill="#FFB04A" /></g></g>}
        {k === 'dict' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#5A3A30" /><Book x={0} y={-560} s={1.15} lines={clamp(f / 30)} /><g transform="translate(-480,-830)"><rect x={-180} y={-60} width={360} height={110} rx={20} fill="#A8302A" opacity={0.85 * app(o.at2, 20)} /></g></g>}
        {k === 'bug' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#E2C08A" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-1500 + rnd(i) * 3000} cy={-1300 + rnd(i * 2) * 1300} r={6 + rnd(i * 3) * 8} fill="#C8A06A" />)}<Bug x={0} y={-560} s={1.6} f={f} r={520} /></g>}
        {k === 'door' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#3A3A70" /><rect x={-1600} y={-700} width={3200} height={800} fill="#E8A878" opacity={0.5} /><MudHouse x={300} y={0} s={1.5} lit={0.3} seed={4} /><rect x={-1600} y={0} width={3200} height={400} fill="#8A6A52" />
          <People who={[['student', o.teacher ? 'listen' : 'idle', -350, 40, 1.05], ...(o.teacher ? [['teacher', 'tell', 300, 40, 1.05]] as any : [])]} f={f} tE={tE} />
          <g transform="translate(-180,-300)"><rect x={-70} y={-30} width={140} height={60} fill="#8A2A2A" stroke={LN} strokeWidth={5} /><rect x={-60} y={-80} width={120} height={50} fill="#2E5E4E" stroke={LN} strokeWidth={5} /></g></g>}
        {k === 'icons' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#F2DDB0" />
          {(o.g ?? []).map(([ic, w]: [string, string], i: number) => { const v = E.out(clamp((f - at(tw(o.n, w, 0.2 + i * 0.2)) + 4) / 14)); const n = (o.g ?? []).length; const x = (i - (n - 1) / 2) * 720; return <g key={i} transform={`translate(${x},${-600 + (1 - v) * 80}) scale(${0.6 + v * 0.4})`} opacity={v}>
            <circle r={290} fill="#FFF4DC" stroke="#B98A55" strokeWidth={10} />
            {ic === 'crowd' && <People who={[['v1', 'idle', -150, 170, 0.32], ['v2', 'idle', -60, 170, 0.32], ['juma', 'walk', 140, 170, 0.36]]} f={f} tE={0} />}
            {ic === 'sun' && <g><circle cx={-90} cy={-90} r={70} fill="#F4B63A" stroke={LN} strokeWidth={5} /><path d="M-20,180 L-20,-20 Q60,-80 140,-20 L140,180 Z" fill="#6A3E22" stroke={LN} strokeWidth={6} /></g>}
            {ic === 'moon' && <g><circle cx={-90} cy={-100} r={70} fill="#F2EED8" stroke={LN} strokeWidth={5} /><path d="M-20,180 L-20,-20 Q60,-80 140,-20 L140,180 Z" fill="#2A3466" stroke={LN} strokeWidth={6} /><Stoop x={20} y={170} s={0.32} f={f} walk /></g>}
            {ic === 'graves' && <g><Stone x={-120} y={150} s={0.9} /><Stone x={20} y={160} s={1.1} seed={2} /><Stone x={150} y={150} s={0.8} seed={1} /><path d="M-240,160 L240,160" stroke="#9A7448" strokeWidth={12} /></g>}
            {ic === 'face' && <g><circle r={170} fill="#CFC0A0" stroke={LN} strokeWidth={6} /><ellipse cx={-60} cy={-20} rx={40} ry={34} fill="#6A5A50" /><ellipse cx={60} cy={-20} rx={40} ry={34} fill="#6A5A50" /><circle cx={-60} cy={-14} r={12} fill={LN} /><circle cx={60} cy={-14} r={12} fill={LN} /><path d="M-50,90 Q0,70 50,90" stroke={LN} strokeWidth={8} fill="none" /></g>}
            {ic === 'legs' && <g>{[-60, 60].map((lx) => <g key={lx}><rect x={lx - 34} y={-200} width={68} height={380} rx={30} fill="#C08058" stroke={LN} strokeWidth={6} />{[0, 1, 2].map((q) => <rect key={q} x={lx - 40} y={-40 + q * 50} width={80} height={30} fill="#F4F0E6" stroke={LN} strokeWidth={4} />)}</g>)}</g>}
            {ic === 'feb' && <g><rect x={-170} y={-190} width={340} height={360} rx={20} fill="#FFFFFF" stroke={LN} strokeWidth={6} /><rect x={-170} y={-190} width={340} height={90} fill="#A8302A" /><text x={0} y={-125} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={62} fill="#FFF">FEB</text>{Array.from({ length: 12 }, (_, q) => <rect key={q} x={-140 + (q % 4) * 74} y={-70 + Math.floor(q / 4) * 74} width={50} height={50} fill="#DCE4EA" />)}</g>}
          </g>; })}
        </g>}
        {k === 'grief' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#1E2A3E" /><path d="M-1300,-100 L1400,-100 M-1300,-100 L-1300,-1200" stroke="#DCE6FF" strokeWidth={10} />
          {(() => { const t = clamp(f / 60); const pts = Array.from({ length: 30 }, (_, i) => { const x = i / 29; return [lerp(-1300, 1400, x), -100 - 1000 * (x < 0.08 ? x / 0.08 : Math.exp(-(x - 0.08) * 4))]; }); return <path d={'M' + pts.slice(0, Math.max(2, Math.floor(t * 30))).map((q) => q.join(',')).join(' L')} stroke="#5AB06A" strokeWidth={22} fill="none" strokeLinecap="round" />; })()}
          {(() => { const t = app(o.hold, 50); const pts = Array.from({ length: 30 }, (_, i) => { const x = i / 29; return [lerp(-1300, 1400, x), -100 - 1000 * (x < 0.08 ? x / 0.08 : 0.92 - x * 0.08)]; }); return t > 0.01 ? <path d={'M' + pts.slice(0, Math.max(2, Math.floor(t * 30))).map((q) => q.join(',')).join(' L')} stroke="#E0603A" strokeWidth={22} fill="none" strokeLinecap="round" /> : null; })()}
          <text x={0} y={-10} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={60} fill="#DCE6FF">MONTHS</text></g>}
        {k === 'manual' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#1E2A3E" />{[['DSM-5-TR', '2022', '#2E5E7E', -560], ['ICD-11', 'WHO', '#2E6B55', 560]].map(([t, s2, c, x], i) => { const v = E.out(clamp((f - 6 - i * 18) / 16)); return <g key={i} transform={`translate(${x},${-600 + (1 - v) * 60})`} opacity={v}><rect x={-330} y={-420} width={660} height={820} rx={20} fill={c as string} stroke={LN} strokeWidth={10} /><rect x={-330} y={-420} width={70} height={820} fill={dk(c as string)} /><text x={30} y={-120} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={92} fill="#FFF6DA">{t}</text><text x={30} y={20} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={80} fill="#FFF6DA">{s2}</text></g>; })}</g>}
        {k === 'split' && <g><rect x={-1600} y={-60} width={3200} height={460} fill="#4A4466" /><path d="M0,-1400 L0,400" stroke="#FFF4DC" strokeWidth={14} /><People who={[['juma', 'grim', -800, 40, 1]]} f={f} tE={tE} /><Tracks cx={800} cy={160} r={420} t={clamp(f / 50)} dark={1} /></g>}
      </Paper></L>
      {words(o, at)}
    </Scene>
  );
};
const dk = (c: string, k = 0.3) => mix(c, '#24093f', k);

// ---------- 5. close-ups ----------
/** o.kind: soil (the mound: scrape val; hands val smooth it), prints (footprints to the water; wave wipes; spots val), lantern (b val), twig (snap val), stone (a headstone),
 *  boat (sand in the hull, gull), cup (cup and bread), basin (water, bandages, laban, dates), tracks (small tracks circling, t val), face (who, act), lamp (b val), book (lines),
 *  shovel (lying on the sand), k (night|day|dawn), cx, cw, v */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.kind ?? 'soil';
  const tE = at(tw(o.n, o.w, 0.35));
  const night = (o.k ?? (['lantern', 'twig', 'lamp'].includes(k) ? 'night' : 'day')) === 'night';
  const dn = o.k === 'dawn';
  const sand = night ? '#5E5672' : dn ? '#B8A08A' : '#D9B37E';
  const bg = o.bg ?? (night ? '#16122A' : '#5A3E30');
  const b = val(o, o.b, f, at, 1);
  const cwv = o.cw ?? 1700;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -350, w: cwv, h: cwv * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill={bg} />
      <Glow x={0} y={-350} r={900} color={night ? '#8AA0FF' : '#FFB04A'} o={0.14 + Math.sin(f / 10) * 0.03} />
      <L>
        {['soil', 'stone', 'tracks', 'shovel', 'twig', 'cup', 'lantern'].includes(k) && <rect x={-3000} y={-500} width={6000} height={2000} fill={sand} />}
        {['soil', 'stone', 'tracks', 'shovel', 'twig', 'cup', 'lantern'].includes(k) && Array.from({ length: 26 }, (_, i) => <circle key={i} cx={-1500 + rnd(i) * 3000} cy={-460 + rnd(i * 2) * 900} r={6 + rnd(i * 3) * 10} fill={mix(sand, '#24093f', 0.15)} />)}
        {k === 'soil' && <g><Grave x={0} y={0} s={2.6} dark={night ? 1 : dn ? 0.35 : 0} scrape={val(o, o.scrape, f, at, 1)} fresh seed={9} />
          {o.hands !== undefined && <g transform={`translate(${Math.sin(f / 10) * 160},${-220})`} opacity={fromCue(o, o.hands, f, at, 20)}>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 180},0)`}><path d="M-80,-40 Q0,-70 80,-40 L90,30 Q0,50 -90,30 Z" fill={o.handc ?? '#B8A07A'} stroke={LN} strokeWidth={7} /><path d={`M${d * 50},20 L${d * 520},720`} stroke={o.sleeve ?? '#6A625A'} strokeWidth={70} strokeLinecap="round" /></g>)}</g>}</g>}
        {k === 'prints' && <g><Sea k={night ? 'night' : 'morning'} y={-700} rows={4} amp={6} speed={0.6} w={6000} /><rect x={-3000} y={-360} width={6000} height={2000} fill={sand} />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={-1500 + rnd(i) * 3000} cy={-300 + rnd(i * 2) * 700} r={6 + rnd(i * 3) * 10} fill={mix(sand, '#24093f', 0.15)} />)}<path d={`M-3000,-380 Q0,${-360 + Math.sin(f / 14) * 30} 3000,-380 L3000,-330 Q0,${-310 + Math.sin(f / 14) * 30} -3000,-330 Z`} fill="#F4F0E6" opacity={0.7} /><Prints x0={-1300} y0={300} x1={900} y1={-330} t={val(o, o.t, f, at, 1)} spots={val(o, o.spots, f, at, 0)} wipe={val(o, o.wipe, f, at, 0)} dark={night ? 1 : 0} s={2} /></g>}
        {k === 'stone' && <g><Stone x={0} y={300} s={3.2} h={220} dark={night ? 1 : 0} seed={2} /><path d="M-300,320 Q0,250 300,320" stroke={mix(sand, '#24093f', 0.3)} strokeWidth={20} fill="none" /></g>}
        {k === 'tracks' && <Tracks cx={0} cy={-100} r={800} t={val(o, o.t, f, at, 1)} dark={night ? 1 : 0} s={2.6} />}
        {k === 'shovel' && <Shovel x={-200} y={-120} s={2.2} rot={-75} />}
        {k === 'twig' && <g><Twig x={0} y={-250} s={1.8} snap={val(o, o.snap, f, at, 0)} /><g transform={`translate(${lerp(-900, -300, E.out(clamp(f / 20)))},-330)`}><path d="M-260,-60 L120,-80 Q220,-60 230,0 Q220,60 120,70 L-260,60 Z" fill="#6A4A2A" stroke={LN} strokeWidth={8} /><path d="M-260,-60 L-700,-100 L-700,100 L-260,60 Z" fill="#E2D6BC" stroke={LN} strokeWidth={8} /></g></g>}
        {k === 'cup' && <CupBread x={0} y={0} s={2.4} />}
        {k === 'lantern' && <g><Lantern x={0} y={250} s={2.6} b={b} f={f} swing={o.swing ?? 3} />{o.hand && <path d="M-1200,-400 Q-500,-460 -200,-420" stroke="#A8704C" strokeWidth={90} strokeLinecap="round" />}</g>}
        {k === 'boat' && <g><Sea k="morning" y={-600} rows={4} amp={5} speed={0.5} w={6000} /><rect x={-3000} y={-200} width={6000} height={1800} fill="#E2C08A" /><path d={`M-600,-100 Q-1200,${-300 + Math.sin(f / 20) * 10} -1800,-560`} stroke="#8A6A42" strokeWidth={14} fill="none" /><Boat x={0} y={250} s={1.8} sand={val(o, o.sand, f, at, 1)} f={f} gull={o.gull} /></g>}
        {k === 'basin' && <g><rect x={-3000} y={0} width={6000} height={1400} fill="#7A5640" /><Basin x={150} y={150} s={1.4} f={f} /></g>}
        {k === 'face' && <People who={[[o.who ?? 'saleh', o.act ?? 'worried', 0, /khalfan|kid|grandkid/.test(o.who ?? '') ? 120 : 360, 1.8]]} f={f} tE={tE} />}
        {k === 'lamp' && <g><rect x={-3000} y={0} width={6000} height={1400} fill="#3A2A30" /><g transform="translate(-150,60) scale(4)"><path d="M-90,-10 Q-100,-70 0,-70 Q80,-70 120,-50 L150,-60 L130,-30 Q90,0 0,0 Q-80,0 -90,-10 Z" fill="#B5643A" stroke={LN} strokeWidth={6} /><g transform={`translate(140,-62) scale(${0.4 + b * (0.8 + Math.sin(f / 3) * 0.1)},${0.3 + b * 0.9})`}><path d={`M0,0 Q-34,-40 ${Math.sin(f / 4) * 14},-120 Q34,-40 0,0 Z`} fill="#FFB04A" stroke={LN} strokeWidth={3} /></g></g><Glow x={300} y={-300} r={1100} color="#FFB04A" o={0.5 * b} /></g>}
        {k === 'book' && <g><rect x={-3000} y={-200} width={6000} height={1600} fill="#5A3A2A" /><Book x={0} y={-330} s={1.3} lines={o.lines ?? clamp(f / 40)} /><Glow x={-700} y={-500} r={700} color="#FFB04A" o={0.3 + Math.sin(f / 4) * 0.05} /></g>}
      </L>
      {night && !['lantern', 'lamp'].includes(k) && <Wash color={NIGHT} o={0.25} />}
      {night && k === 'lantern' && <Wash color={NIGHT} o={0.3 * (1 - b)} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. maps ----------
const XP: Record<string, [number, number, string]> = { bahrain: [...pinXY('bahrain'), 'Bahrain'] as any, qatar: [...pinXY('doha'), 'Qatar'] as any, kuwait: [...pinXY('kuwait'), 'Kuwait'] as any, dubai: [...pinXY('dubai'), 'UAE'] as any, sur: [905, 175, 'Sur'], muscat: [760, 80, 'Muscat'], basra: [...pinXY('basra'), 'Basra'] as any, zanzibar: [700, 640, 'Zanzibar'], india: [1250, 650, 'India'] };
/** o: pins (names from XP), oman (shade), mcx, mcy, mw, v */
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const mw = o.mw ?? 2200;
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? 600, y: o.mcy ?? 50, w: mw, h: mw * 0.5625 }, o.v ?? 2)} vignette={0.4}>
      <L><GulfMap f={f} pins={{}} oman={o.oman ?? 1} />
        {(o.pins ?? []).map((kk: string, i: number) => { const p = XP[kk]; const v = clamp((f - i * 8) / 12); return p && v > 0.01 ? <g key={kk} transform={`translate(${p[0]},${p[1]}) scale(${v})`}><path d="M0,0 C-40,-60 -40,-110 0,-110 C40,-110 40,-60 0,0 Z" fill={kk === 'sur' || kk === 'bahrain' ? '#C8102E' : '#2E6B55'} stroke={LN} strokeWidth={5} /><circle cx={0} cy={-76} r={14} fill="#FFF4DC" /><text x={50} textAnchor="start" y={-70} fontFamily="'Baloo 2'" fontWeight={800} fontSize={54} fill="#2a1420" stroke="#FFF4DC" strokeWidth={10} paintOrder="stroke">{p[2]}</text></g> : null; })}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. dark cards ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#141022'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#1E1832" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#FFB04A'} o={0.12 + Math.sin(f / 20) * 0.04} /></L>
      {o.lantern && <L><Lantern x={0} y={200} s={1.6} b={1} f={f} swing={4} /></L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#FFC86A" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      <Motes o={0.4} n={16} color="#FFE3A6" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -450, w: 2400, h: 1350 }, 0)} vignette={0.7}>
      <Sky k="night" horizon={-260} stars moon={[-800, -900]} />
      <L p={0.4}><Sea k="night" y={-260} rows={4} amp={4} speed={0.4} w={5200} /></L>
      <L><Ground y={60} color="#4A4466" lip="#8A84A8" />{[-1100, -500, 500, 1100].map((x, i) => <Grave key={i} x={x} y={120 + (i % 2) * 40} s={0.8} dark={1} seed={i} />)}<Stoop x={lerp(200, 600, clamp(f / 120))} y={160} s={1} f={f} walk o={clamp((f - 10) / 30)} /></L>
      <Wash color="#0A0818" o={0.3} />
      <L><text x={0} y={-830} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={190} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'القطرب'}</text>
        <text x={0} y={-700} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={70} fill="#DCE6FF" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'AL-QUTRUB'}</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};
