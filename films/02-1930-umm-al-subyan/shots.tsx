// Umm al-Subyan: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; the lamp flickers, the cradle swings, the curtain breathes. Events land on a cue word.
import React from 'react';
import { E, clamp, kfPose, lerp, rnd } from '../engine/core';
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
import { Beads, Bed, Bundle, CharmPage, Clinic, CoolBox, Cradle, DayStrip, Door, Falaj, Jar, Knife, MudHouse, Notes, Paper, PotFire, Shade, Specks, Tally, Vial, lookOf } from './umkit';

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
const skyK = (k: string) => (k === 'night' ? 'night' : k === 'dawn' ? 'dawn' : k === 'dusk' ? 'dusk' : k === 'gold' ? 'gold' : 'morning') as any;
const grade = (k: string) => k === 'night' ? <Wash color={NIGHT} o={0.32} /> : k === 'dusk' ? <Wash color="#FF7A4A" o={0.16} mode="soft-light" /> : k === 'dawn' ? <Wash color="#7A9AFF" o={0.16} mode="soft-light" /> : k === 'gold' ? <Wash color="#FFB06A" o={0.14} mode="soft-light" /> : null;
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

// ---------- 2. the village, Mutrah, the ruins (outside) ----------
/** o: place (village | mutrah | ruins | centre), k (day|dusk|night|gold|dawn), wind (palms bend, dust), who, houses lit, falaj, cx, cy, cw, v */
export const Village = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const pl = o.place ?? 'village';
  const k = o.k ?? 'day';
  const night = k === 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2600;
  const wind = o.wind ? 0.6 : 0.15;
  const sand = night ? '#5E5672' : '#D9AE7A';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.7 : 0.4}>
      <Sky k={skyK(k)} horizon={-200} stars={night} moon={night ? [900, -950] : null} sun={k === 'day' ? [-1000, -880, 80] : k === 'gold' ? [-1200, -420, 120] : null} />
      <L p={0.3}><Ridges y={-160} dark={night ? 1 : 0} seed={pl === 'mutrah' ? 7 : 3} /></L>
      {pl === 'mutrah' && <L p={0.55}><Sea k={skyK(k)} y={-160} rows={4} amp={4} speed={0.5} w={4800} />{[-1700, 1700].map((x, i) => <Dhow key={i} x={x} y={-110} s={0.42} f={f} seed={i + 2} dir={i ? -1 : 1} crew={1} />)}</L>}
      <L p={0.6}>{pl !== 'mutrah' && Array.from({ length: 12 }, (_, i) => <Palm key={i} x={-3000 + i * 520 + rnd(i) * 120} y={-160} s={0.8 + rnd(i * 2) * 0.3} seed={i} wind={wind} dark={night ? '#1E1A34' : undefined} />)}</L>
      <L p={0.82}>
        {(pl === 'village' || pl === 'ruins' || pl === 'centre') && [-1900, -1100, 1300, 2100].map((x, i) => <MudHouse key={i} x={x} y={-40} s={0.75} lit={night ? (o.lit ?? (i === 1 ? 1 : 0.4)) : 0} dark={night ? 1 : 0} ruin={pl === 'ruins' ? 1 : 0} seed={i} />)}
        {pl === 'centre' && <Clinic x={300} y={-40} s={0.75} f={f} />}
        {pl === 'mutrah' && <g><Clinic x={600} y={-30} s={0.8} f={f} hospital /><MudHouse x={-1500} y={-30} s={0.7} /></g>}
      </L>
      <L>
        <Ground y={60} color={sand} lip={night ? '#8A84A8' : '#F0CC98'} />
        {(o.falaj ?? pl === 'village') && <Falaj x0={-3200} x1={3200} y={170} f={f} dark={night ? 1 : 0} />}
        {o.palmsNear && [-1500, 1600].map((x, i) => <Palm key={i} x={x} y={70} s={1.2} seed={i + 30} wind={wind} dark={night ? '#1E1A34' : undefined} />)}
        {o.bench && <rect x={o.bench - 220} y={-40} width={440} height={60} rx={10} fill="#8A5A2E" stroke={LN} strokeWidth={6} />}
        {o.pot && <PotFire x={o.pot.x ?? 900} y={170} s={0.6} f={f} blade />}
        <People who={o.who ?? []} f={f} tE={tE} />
        {o.wind && <g opacity={0.5}>{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${((i * 397 + f * 30) % 6000) - 3000},${-500 + (i % 6) * 110} l160,-10`} stroke={night ? '#8A84A8' : '#E8D0A8'} strokeWidth={6} strokeLinecap="round" />)}</g>}
      </L>
      {grade(k)}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. the legend as a storybook picture ----------
/** o.kind: walk (a tall woman's shape walks past lit windows at night), hooves (her hem: hooves under the dress), window (a cradle in a lit window, her shadow comes),
 *  map (glowing spots spread from Yemen to Iran and the Gulf), book (an old charm page), medbook (an old medicine book, a child's sick face icon),
 *  guards (icons land on cues: o.g = [['knife','cue'], ['lamp','cue'], ['women','cue'], ['door','cue']]), count (a grandmother counts lines; a big 7) */
export const Story = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'walk';
  const p = clamp(f / Math.max(1, len));
  const app = clamp((f - tE) / 30);
  const night = ['walk', 'hooves', 'window', 'count'].includes(k);
  return (
    <Scene cam={move(f, len, { x: 0, y: -420, w: 3400, h: 1912 }, o.v ?? 0)} vignette={0.6}>
      <rect x={-4000} y={-3000} width={8000} height={6000} fill="#2A1E1A" />
      <L><Paper id={'pp' + o.n + k + (o.v ?? 0)} night={night}>
        {night && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#1E1C44" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-1500 + ((i * 397) % 3000)} cy={-1250 + ((i * 211) % 700)} r={4 + (i % 3) * 2} fill="#FFF6DA" opacity={0.5 + 0.4 * Math.sin(f / 10 + i)} />)}<circle cx={-1000} cy={-1050} r={80} fill="#F2EED8" /></g>}
        {(k === 'walk' || k === 'window') && <g>{[-1100, -300, 500, 1300].map((x, i) => <MudHouse key={i} x={x} y={0} s={0.9} lit={1} dark={1} seed={i} />)}<rect x={-1600} y={0} width={3200} height={400} fill="#4A4466" /></g>}
        {k === 'walk' && <g transform={`translate(${lerp(-1300, 1300, p)},20)`}><Shade x={0} y={0} s={1.05} o={0.95} f={f} /></g>}
        {k === 'window' && <g><rect x={-200} y={-560} width={400} height={380} fill="#FFC86A" stroke={LN} strokeWidth={8} /><Cradle x={0} y={-180} s={0.5} f={f} baby top={-300} /><g opacity={0.85 * app}><Shade x={lerp(700, 420, E.out(app))} y={-120} s={0.55} o={1} f={f} /></g></g>}
        {k === 'hooves' && <g><rect x={-1600} y={0} width={3200} height={400} fill="#4A4466" /><g transform={`translate(${lerp(-300, 200, p)},0)`}><Shade x={0} y={-60} s={1.9} o={1} f={f} />{[-110, 110].map((hx, i) => <g key={i} transform={`translate(${hx + Math.sin(f / 8 + i * 3) * 24},${-Math.max(0, Math.sin(f / 8 + i * 3)) * 30})`}><path d="M-40,-150 L40,-150 L52,-30 L-52,-30 Z" fill="#6A5240" stroke={LN} strokeWidth={6} /><path d="M-60,-30 L60,-30 L56,10 L6,10 L0,-12 L-6,10 L-56,10 Z" fill="#1A1416" stroke={LN} strokeWidth={6} /></g>)}</g></g>}
        {k === 'map' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#E8D6A8" />
          <path d="M-1500,-900 C-900,-1000 -300,-1100 300,-1000 C700,-900 1100,-1000 1500,-1100 L1500,-1400 L-1500,-1400 Z" fill="#D2B482" stroke="#9A7A50" strokeWidth={6} />
          <path d="M-1500,-500 C-1100,-560 -800,-700 -500,-640 C-200,-560 100,-480 400,-420 C700,-360 900,-200 1000,0 L-1500,100 Z" fill="#D2B482" stroke="#9A7A50" strokeWidth={6} />
          {[['YEMEN', -900, -200], ['OMAN', 600, -250], ['THE GULF', 0, -720], ['IRAN', 600, -1150], ['LEVANT', -1200, -1100]].map(([t, x, y], i) => { const v = clamp((f - 10 - i * 14) / 14); return <g key={i} opacity={v}><circle cx={+x} cy={+y + 60} r={50 + Math.sin(f / 8 + i) * 8} fill="#C8102E" opacity={0.6} /><circle cx={+x} cy={+y + 60} r={20} fill="#C8102E" /><text x={+x} y={+y} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={64} fill="#2a1420">{t}</text></g>; })}
        </g>}
        {k === 'book' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#6A4630" /><CharmPage x={0} y={-560} s={1.3} ink={clamp(f / 30)} /></g>}
        {k === 'medbook' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#5A3A30" /><g transform="translate(0,-560)"><path d="M-900,-420 L0,-380 L900,-420 L900,420 L0,460 L-900,420 Z" fill="#E8D6A8" stroke={LN} strokeWidth={8} /><path d="M0,-380 L0,460" stroke={LN} strokeWidth={6} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-800,${-300 + i * 80} L-100,${-300 + i * 80}`} stroke="#8A7A5A" strokeWidth={10} opacity={0.6} />)}<g transform="translate(450,0)"><circle r={200} fill="#F2C890" stroke={LN} strokeWidth={6} /><circle cx={-60} cy={-30} r={14} fill={LN} /><circle cx={60} cy={-30} r={14} fill={LN} /><path d="M-60,80 Q0,40 60,80" stroke={LN} strokeWidth={10} fill="none" /><path d="M120,-220 q30,40 0,80" stroke="#5AA8E8" strokeWidth={14} fill="none" opacity={0.6 + Math.sin(f / 6) * 0.3} /></g></g></g>}
        {k === 'guards' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#F2DDB0" />
          {(o.g ?? []).map(([ic, w]: [string, string], i: number) => { const v = E.out(clamp((f - at(tw(o.n, w, 0.2 + i * 0.2)) + 4) / 14)); const x = -1050 + i * 700; return <g key={i} transform={`translate(${x},${-600 + (1 - v) * 80}) scale(${0.6 + v * 0.4})`} opacity={v}>
            <circle r={280} fill="#FFF4DC" stroke="#B98A55" strokeWidth={10} />
            {ic === 'knife' && <Knife x={0} y={0} s={0.7} rot={-20} glint={1} f={f} />}
            {ic === 'scissors' && <g stroke={LN} strokeWidth={8}>{[-1, 1].map((d) => <g key={d} transform={`rotate(${d * 18})`}><path d="M0,-180 L0,40" stroke="#B8C0CC" strokeWidth={26} /><circle cx={0} cy={110} r={60} fill="none" stroke="#6A3E22" strokeWidth={22} /></g>)}</g>}
            {ic === 'lamp' && <Lamp x={-60} y={80} s={1.6} b={1} f={f} />}
            {ic === 'women' && <People who={[['w1', 'idle', -90, 160, 0.42], ['w3', 'idle', 90, 160, 0.42]]} f={f} tE={0} />}
            {ic === 'door' && <g><path d="M-140,180 L-140,-120 Q0,-260 140,-120 L140,180 Z" fill="#FF9A5A" stroke={LN} strokeWidth={8} /><rect x={-140 + clamp((f - 20) / 30) * 0} y={-200} width={280 * clamp((f - at(tw(o.n, w, 0.5))) / 20)} height={380} fill="#6A3E22" stroke={LN} strokeWidth={6} /><circle cx={0} cy={-220} r={50} fill="#FF7A4A" /></g>}
          </g>; })}
        </g>}
        {k === 'count' && <g><rect x={-1600} y={-1400} width={3200} height={1500} fill="#8A6650" /><Tally x={-700} y={-500} s={1.6} n={lerp(1, 7, clamp(p * 1.4))} /><People who={[['granny', 'draw', -1050, 0, 1.2]]} f={f} tE={tE} />
          {p > 0.55 && <text x={900} y={-300} textAnchor="middle" fontFamily="'Alfa Slab One'" fontSize={520 + Math.sin(f / 6) * 20} fill="#E03A3A" stroke={LN} strokeWidth={14} opacity={clamp((p - 0.55) * 6)}>7</text>}
          <Glow x={-300} y={-500} r={900} color="#FFB04A" o={0.25} /></g>}
      </Paper></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. close-ups ----------
/** o.kind: hand (a hand slides under the pillow to the knife; glint), knife (the knife alone, glinting), rag (the household knife and a rag), pot (boiling pot with blade and thread),
 *  wrap (hands wrap the baby in white cloth), baby (the baby's face; cry val, nurse), lamp (the flame: b val; smoke), flint (sparks then flame), tally (n val), beads, jar,
 *  vial (vaccine vial and syringe), face (who, act), days (day strip 1-14, band and peak on cues), germs (soil specks; clean: a clean blade beside), world (map greening),
 *  split (knife under pillow | blade in the pot), balance (TIRED EYES vs UMM AL-SUBYAN), cradle (empty cradle swinging), curtain (an empty doorway, curtain swaying), cx, v */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.kind ?? 'knife';
  const tE = at(tw(o.n, o.w, 0.35));
  const tA = (w: any, d = 30) => (w === undefined ? 1 : fromCue(o, w, f, at, d));
  const night = o.k === 'night' || ['hand', 'lamp', 'flint', 'curtain', 'cradle'].includes(k) && o.k !== 'day';
  const bg = o.bg ?? (night ? '#16122A' : ['days', 'germs', 'world', 'balance', 'vial'].includes(k) ? '#1E2A3E' : '#5A3E30');
  const b = val(o, o.b, f, at, 1);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? (k === 'hand' ? -150 : 0), y: o.cy ?? (k === 'hand' ? -260 : -350), w: o.cw ?? (k === 'hand' ? 1250 : 1700), h: (o.cw ?? (k === 'hand' ? 1250 : 1700)) * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill={bg} />
      <Glow x={0} y={-350} r={900} color={night ? '#8AA0FF' : '#FFB04A'} o={0.14 + Math.sin(f / 10) * 0.03} />
      <L>
        {k === 'hand' && <g><rect x={-3000} y={-200} width={6000} height={1400} fill="#3A2440" /><path d="M-1400,-200 Q-1500,-700 -900,-700 L500,-660 Q800,-640 780,-200 Z" fill="#C9C0D8" stroke={LN} strokeWidth={8} />
          <Knife x={lerp(260, 200, tA(o.at2, 30))} y={-160} s={1.3} rot={-3} glint={tA(o.at2, 20)} f={f} />
          <g transform={`translate(${lerp(-1400, -320, E.inOut(clamp(f / 40)))},-150)`}><path d="M-1200,-60 L-200,-90 L-180,60 L-1200,80 Z" fill="#2E7A8A" stroke={LN} strokeWidth={8} /><path d="M-200,-90 Q-60,-110 30,-60 Q80,-10 40,40 Q-60,80 -180,60 Z" fill="#C08058" stroke={LN} strokeWidth={8} />{[0, 1, 2].map((q) => <path key={q} d={`M-60,${-60 + q * 30} L40,${-50 + q * 30}`} stroke={LN} strokeWidth={5} />)}</g></g>}
        {k === 'knife' && <g><rect x={-3000} y={-100} width={6000} height={1400} fill="#4A3434" /><Knife x={0} y={-330} s={2.4} rot={-6} glint={1} f={f} /></g>}
        {k === 'rag' && <g><rect x={-3000} y={-100} width={6000} height={1400} fill="#6A4630" /><Knife x={-300} y={-330} s={1.9} rot={8} rust={0.5} /><path d="M300,-500 Q500,-560 700,-480 Q760,-300 640,-160 Q420,-120 300,-220 Q240,-380 300,-500 Z" fill="#9A8A6A" stroke={LN} strokeWidth={8} />{[0, 1, 2].map((q) => <circle key={q} cx={420 + q * 90} cy={-360 + (q % 2) * 60} r={26} fill="#6A5A3A" />)}</g>}
        {k === 'pot' && <g><rect x={-3000} y={0} width={6000} height={1400} fill="#5A3A2A" /><PotFire x={0} y={250} s={1.5} f={f} blade={o.blade !== false} /></g>}
        {k === 'wrap' && <g><rect x={-3000} y={-200} width={6000} height={1400} fill="#B5473C" /><Bundle x={0} y={-330} s={2.6} f={f} cry={val(o, o.cry, f, at, 0)} sleep={1} rot={0} cloth={'#FFFFFF'} />{[-1, 1].map((d) => <g key={d} transform={`translate(${d * (520 - Math.sin(f / 8) * 40)},-300) scale(${d},1)`}><path d="M900,40 L900,260 L170,200 L150,60 Z" fill="#8A5A2E" stroke={LN} strokeWidth={8} /><path d="M170,70 Q60,40 10,90 Q-20,150 40,180 L170,195 Z" fill="#8E5B40" stroke={LN} strokeWidth={8} /></g>)}</g>}
        {k === 'baby' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill={o.bg ?? '#2E7A8A'} /><Bundle x={100} y={-300} s={3.2} f={f} cry={val(o, o.cry, f, at, 0)} sleep={o.awake ? 0 : 1} rot={-6} /></g>}
        {k === 'lamp' && <g><rect x={-3000} y={0} width={6000} height={1400} fill="#3A2A30" /><Lamp x={-150} y={60} s={4} b={b} f={f} smoke={val(o, o.smoke, f, at, 0)} />{b > 0.02 && <Glow x={300} y={-300} r={1100} color="#FFB04A" o={0.5 * b} />}</g>}
        {k === 'flint' && <g><rect x={-3000} y={0} width={6000} height={1400} fill="#3A2A30" /><Lamp x={-150} y={60} s={4} b={tA(o.light ?? true, 30)} f={f} />{tA(o.light ?? true, 30) > 0.02 && <Glow x={300} y={-300} r={1100} color="#FFB04A" o={0.5 * tA(o.light ?? true, 30)} />}{tA(o.light ?? true, 30) < 1 && Array.from({ length: 10 }, (_, i) => { const t = ((f + i * 3) % 12) / 12; return <circle key={i} cx={420 + Math.cos(i * 2.4) * t * 260} cy={-260 + Math.sin(i * 2.4) * t * 200} r={10 * (1 - t)} fill="#FFE08A" />; })}<g transform={`translate(${520 + Math.sin(f / 2) * 30},-250)`}><rect x={-80} y={-50} width={160} height={100} rx={30} fill="#7A7A8A" stroke={LN} strokeWidth={6} /></g></g>}
        {k === 'tally' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#A87A58" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-1400 + i * 150},${-800 + rnd(i * 3) * 700} q40,-10 80,0`} stroke="#8A5E40" strokeWidth={10} opacity={0.5} />)}<Tally x={o.tx ?? -600} y={-150} s={2} n={val(o, o.nn, f, at, 1)} /></g>}
        {k === 'beads' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#8A6650" /><Beads x={0} y={-200} s={1.8} f={f} /></g>}
        {k === 'jar' && <g><rect x={-3000} y={0} width={6000} height={1400} fill="#6A4630" /><Jar x={-200} y={150} s={1.6} /><g transform={`translate(400,${-600 + Math.sin(f / 6) * 10})`}><path d="M-120,0 L120,0 L90,160 L-90,160 Z" fill="#9A5A36" stroke={LN} strokeWidth={6} transform="rotate(30)" /><path d={`M60,120 Q0,300 -560,400`} stroke="#E8B84A" strokeWidth={22} fill="none" opacity={0.9} /></g></g>}
        {k === 'vial' && <g><Vial x={-200} y={60} s={1.6} f={f} push={tA(o.at2 ?? true, 40)} /></g>}
        {k === 'face' && <People who={[[o.who ?? 'maryam', o.act ?? 'worried', 0, 360, 1.8]]} f={f} tE={tE} cry={val(o, o.cry, f, at, 0)} />}
        {k === 'days' && <g><DayStrip x={0} y={-320} s={1.3} t={clamp(f / 40)} band={tA(o.band, 30)} peak={tA(o.peak, 20)} /></g>}
        {k === 'germs' && <g><rect x={-3000} y={0} width={6000} height={1400} fill="#6A4A30" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-1400 + rnd(i) * 2800} cy={40 + rnd(i * 2) * 400} r={10 + rnd(i * 3) * 20} fill="#4A3220" />)}
          <circle cx={-400} cy={-380} r={420} fill="#2A3A4A" stroke="#C9D0DA" strokeWidth={24} /><Specks x={-400} y={-380} s={0.9} f={f} o={clamp(f / 20)} /><path d="M-100,-80 L200,220" stroke="#8A6A4A" strokeWidth={60} strokeLinecap="round" />
          {o.clean !== undefined && <g opacity={tA(o.clean, 20)}><Knife x={750} y={-520} s={1.1} rot={-6} rust={0.6} /><Knife x={750} y={-220} s={1.1} rot={-6} glint={1} f={f} /><path d="M1300,-560 L1380,-480 M1380,-560 L1300,-480" stroke="#E03A3A" strokeWidth={22} strokeLinecap="round" /><path d="M1290,-230 L1330,-190 L1400,-270" stroke="#3AB06A" strokeWidth={22} fill="none" strokeLinecap="round" /></g>}</g>}
        {k === 'world' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#2F7FA5" />{Array.from({ length: 9 }, (_, i) => { const cx = -1200 + (i % 3) * 1000 + rnd(i) * 200, cy = -700 + Math.floor(i / 3) * 360; const g = clamp((f - i * 6) / 20); return <path key={i} d={`M${cx - 300},${cy} Q${cx - 200},${cy - 160} ${cx},${cy - 140} Q${cx + 260},${cy - 120} ${cx + 300},${cy + 20} Q${cx + 100},${cy + 160} ${cx - 200},${cy + 120} Z`} fill={g > 0.5 ? '#5AB06A' : '#D9C090'} stroke={LN} strokeWidth={6} />; })}</g>}
        {k === 'split' && <g><rect x={-3000} y={-2500} width={3000} height={5000} fill="#3A2440" /><rect x={0} y={-2500} width={3000} height={5000} fill="#5A3A2A" /><path d="M0,-1200 L0,600" stroke="#FFF4DC" strokeWidth={14} />
          <g transform="translate(-420,0)"><path d="M-500,-200 Q-520,-500 -200,-500 L300,-480 Q420,-460 400,-200 Z" fill="#C9C0D8" stroke={LN} strokeWidth={8} /><Knife x={60} y={-170} s={1} rot={-3} glint={1} f={f} /></g>
          <PotFire x={420} y={200} s={0.95} f={f} blade /></g>}
        {k === 'balance' && <g><g><path d="M0,100 L0,-500" stroke="#B8862E" strokeWidth={30} /><path d="M-100,100 L100,100" stroke="#B8862E" strokeWidth={40} /><g transform={`rotate(${Math.sin(f / 18) * 10} 0 -500)`}><path d="M-700,-500 L700,-500" stroke="#B8862E" strokeWidth={24} />{[-700, 700].map((bx, i) => <g key={i} transform={`translate(${bx},-500)`}><path d="M0,0 L-150,260 M0,0 L150,260" stroke={LN} strokeWidth={5} /><path d="M-180,260 L180,260 Q160,330 0,340 Q-160,330 -180,260 Z" fill="#B8862E" stroke={LN} strokeWidth={6} />{i === 0 ? <g transform="translate(0,170)"><ellipse rx={90} ry={50} fill="#F4F0E6" stroke={LN} strokeWidth={6} /><circle r={30} fill="#3A2414" /><path d="M-90,0 Q0,-50 90,0" stroke={LN} strokeWidth={8} fill="none" /></g> : <Shade x={0} y={260} s={0.3} o={1} f={f} />}</g>)}</g></g></g>}
        {k === 'cradle' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#2A2034" /><Cradle x={0} y={160} s={1.4} f={f} swing={o.swing ?? 5} baby={o.baby} top={-520} dark={o.baby ? 0 : 0.6} /><Glow x={-500} y={-500} r={800} color={o.baby ? '#FFB04A' : '#7A90E8'} o={0.2} /></g>}
        {k === 'curtain' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#3A2A30" /><Door x={0} y={240} s={1.15} f={f} night={o.k !== 'day'} dawn={o.k === 'dawn'} sway={o.sway ?? 1} open={0.5} shade={val(o, o.shade, f, at, 0)} tilt={val(o, o.tilt, f, at, 0)} />{o.smoke && <path d={`M-500,-100 q${30 + Math.sin(f / 9) * 10},-80 0,-160 q-30,-80 0,-160`} stroke="#C8C4D8" strokeWidth={10} fill="none" opacity={0.5} />}</g>}
        {k === 'hum' && <g><rect x={-3000} y={-2500} width={6000} height={5000} fill="#1A1834" /><MudHouse x={-700} y={300} s={1.1} dark={1} lit={0.2} /><MudHouse x={900} y={300} s={1.1} dark={1} lit={0} /><rect x={-3000} y={300} width={6000} height={600} fill="#3A3458" /><Notes x={-300} y={-200} f={f} dx={1} /></g>}
      </L>
      {night && !['lamp', 'flint'].includes(k) && <Wash color={NIGHT} o={0.2} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. maps ----------
const XP: Record<string, [number, number, string]> = { sharqiya: [820, 230, 'Sharqiya'], mutrah: [740, 60, 'Mutrah'], muscat: [780, 90, 'Muscat'] };
/** o: pins (names from XP), route (cue: a dashed line Sharqiya -> Mutrah), oman (shade), mcx, mcy, mw, v */
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const mw = o.mw ?? 2200;
  const rt = o.route ? E.inOut(fromCue(o, o.route, f, at, 60)) : 0;
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? 600, y: o.mcy ?? 50, w: mw, h: mw * 0.5625 }, o.v ?? 2)} vignette={0.4}>
      <L><GulfMap f={f} pins={{}} oman={o.oman ?? 1} />
        {rt > 0 && <path d={`M${XP.sharqiya[0]},${XP.sharqiya[1]} Q700,160 ${XP.mutrah[0]},${XP.mutrah[1]}`} fill="none" stroke="#FFF4DC" strokeWidth={14} strokeDasharray="30 20" pathLength={1000} style={{ strokeDasharray: `${rt * 1000} 1000` } as any} />}
        {(o.pins ?? []).map((kk: string, i: number) => { const p = XP[kk]; const v = clamp((f - i * 8) / 12); return p && v > 0.01 ? <g key={kk} transform={`translate(${p[0]},${p[1]}) scale(${v})`}><path d="M0,0 C-40,-60 -40,-110 0,-110 C40,-110 40,-60 0,0 Z" fill={kk === 'sharqiya' ? '#C8102E' : '#2E6B55'} stroke={LN} strokeWidth={5} /><circle cx={0} cy={-76} r={14} fill="#FFF4DC" /><text x={kk === 'mutrah' ? -50 : 50} textAnchor={kk === 'mutrah' ? 'end' : 'start'} y={-70} fontFamily="'Baloo 2'" fontWeight={800} fontSize={54} fill="#2a1420" stroke="#FFF4DC" strokeWidth={10} paintOrder="stroke">{p[2]}</text></g> : null; })}
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. dark cards ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#141022'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#1E1832" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#FFB04A'} o={0.12 + Math.sin(f / 20) * 0.04} /></L>
      {o.lamp && <L><Lamp x={-80} y={150} s={2} b={1} f={f} /></L>}
      {o.ar && <L><text x={0} y={-260} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={200} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar}</text></L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#FFC86A" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      {o.choices && <L>{o.choices.map((c: string, i: number) => { const v = clamp((f - 6 - i * 10) / 10); return <g key={i} transform={`translate(${-560 + i * 560},${-300 + (1 - v) * 40})`} opacity={v}><rect x={-250} y={-90} width={500} height={180} rx={30} fill="#FFF4DC" stroke={LN} strokeWidth={8} /><text x={0} y={22} textAnchor="middle" fontFamily="'Baloo 2'" fontWeight={800} fontSize={c.length > 12 ? 48 : 62} fill="#2a1420">{c}</text></g>; })}</L>}
      <Motes o={0.4} n={16} color="#FFE3A6" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -450, w: 2400, h: 1350 }, 0)} vignette={0.7}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#1A1230" />
      <L p={0.7}><Door x={650} y={200} s={1.1} f={f} night sway={0.8} open={0.5} shade={clamp((f - 20) / 40)} tilt={clamp((f - 50) / 40) * 12} /></L>
      <L><Cradle x={-700} y={200} s={0.9} f={f} swing={5} baby top={-560} dark={1} /><Lamp x={-1100} y={260} s={1.2} b={0.25} f={f} smoke={1} /></L>
      <Wash color="#0A0818" o={0.3} />
      <L><text x={0} y={-830} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={190} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'أم الصبيان'}</text>
        <text x={0} y={-700} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={70} fill="#DCE6FF" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'UMM AL-SUBYAN'}</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};
