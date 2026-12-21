// Ghoul Alley: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; lamps flicker, the shadow sways, the voice ripples, boats bob. Events land on a cue word.
import React from 'react';
import { E, clamp, kfPose } from '../engine/core';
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
import { CopperPot, Dunes, KLamp } from './dukit';
import { CoralWall, Dallah, DarkBoat, Door, Drag, GC, NearWalls, Parapet, Ripple, STONE, Sack, Sandal, Shadow, Shops, kid, man } from './ghkit';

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

// ---------- people and their acting ----------
type Who = [string | number, string, number, number?, number?]; // [cast key | 'm1' man | 'k1' child, act, x, y, scale]
const lookOf = (c: string | number): Look => (typeof c === 'number' ? kid(c) : /^m\d+$/.test(c) ? man(+c.slice(1)) : /^k\d+$/.test(c) ? kid(+c.slice(1)) : GC[c] ?? kid(1));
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
    case 'dare': return { ...EMO.happy, talk: 1, ...G.reach, rhx: 240, rhy: -440 + Math.sin(f / 8) * 20, eyeX: 6 };
    case 'stare': return { ...EMO.neutral, wide: 1.2, smile: 0, eyeX: 3, headTilt: Math.sin(f / 50) * 2, ...G.behind };
    case 'down': return { ...EMO.worried, eyeY: 8, headTilt: 14 + Math.sin(f / 30) * 3, ...G.behind };
    case 'look': return { ...EMO.worried, turn: 0.5, eyeX: 6, headTilt: Math.sin(f / 30) * 4, ...G.behind };
    case 'peek': return { ...EMO.scared, wide: 1.25, lean: 14, eyeX: 7, ...G.clasp, headTilt: Math.sin(f / 25) * 2 };
    case 'half': return { ...kfPose(f, [[0, { ...EMO.worried, turn: 0 }], [Math.max(1, tE), { ...EMO.scared, turn: 0.45, open: 0.4 }], [tE + 26, { ...EMO.determined, turn: 0, open: 0 }]]), ...G.behind };
    case 'bite': return { ...EMO.determined, browIn: 8, smile: 0, open: 0, tremble: 0.4, ...G.clasp };
    case 'pour': return { ...EMO.warm, lhx: 40, lhy: -300, rhx: 150, rhy: -330 + Math.sin(f / 20) * 10, headTilt: 10 };
    case 'hold': return { ...EMO.scared, tremble: 0.6, lhx: -60, lhy: -240, rhx: 90, rhy: -470, headTilt: Math.sin(f / 9) * 2 };
    case 'lift': return { ...EMO.determined, lhx: -60, lhy: -240, rhx: 120, rhy: -620 + Math.sin(f / 10) * 10, headTilt: -8 };
    case 'strike': return { ...EMO.determined, open: 0.8, lhx: -60, lhy: -260, rhx: 160, rhy: -340 + Math.abs(Math.sin(f / 5.7)) * 120 };
    case 'tie': return { ...EMO.determined, smile: 0, lean: 22, lhx: 60, lhy: -150 + Math.sin(f / 6) * 20, rhx: 150, rhy: -160 - Math.sin(f / 6) * 20, headTilt: 16 };
    case 'mutter': return { ...EMO.determined, smile: 0, talk: 1, lean: 18, ...G.chin, eyeX: 6 };
    case 'shout': return { ...EMO.scared, open: 0.9, ...G.reach, rhx: 190, rhy: -360, headTilt: Math.sin(f / 8) * 3 };
    case 'call': return { ...EMO.scared, open: 0.9, lhx: 50, lhy: -420, rhx: 110, rhy: -420 };
    case 'lock': return { ...EMO.neutral, turn: 0.6, lhx: 120, lhy: -300, rhx: 170, rhy: -300 + Math.sin(f / 8) * 10, headTilt: 6 };
    case 'tender': return { ...EMO.tender, ...sway, ...G.reach };
    case 'hug': return { ...EMO.grieving, lhx: 120, lhy: -300, rhx: 190, rhy: -300, headTilt: 10 };
    case 'cling': return { ...EMO.scared, tremble: 0.5, lhx: 140, lhy: -260, rhx: 170, rhy: -280, headTilt: 10 };
    case 'sit': return { ...EMO.neutral, wide: 1.1, smile: 0, eyeX: 2, headTilt: Math.sin(f / 50) * 2, ...G.clasp };
    case 'cheer': return { ...EMO.happy, ...G.cheer, open: 0.5, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'nod': return { ...EMO.warm, headTilt: Math.sin(f / 8) * 8, ...G.chin };
    case 'idle': return { ...EMO.neutral, ...sway, ...G.behind };
    case 'shrug': return { ...EMO.warm, shrug: 1, talk: 1, ...G.chest };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
  <g>{who.map(([c, a, x, y, sc], i) => {
    const look = lookOf(c), ks = (look.child ? (c === 'fahad' ? 0.6 : 0.72) : 1) * s * (sc ?? 1), yy = y ?? 60;
    if (a === 'run' || a === 'runl') {
      const dir = a === 'runl' ? -1 : 1; const r = run(f + i * 7, { dir, cps: 1.4 });
      return <g key={i}><Puppet look={look} pose={{ ...EMO.scared, ...r.pose }} x={x + clamp(r.dx / 1500, -0.35, 0.35) * 1500} y={yy} s={ks} frame={f + i * 5} />
        {c !== 'stranger' && c !== 'saad' && /^m\d+$|khalid/.test(String(c)) && <KLamp x={x + clamp(r.dx / 1500, -0.35, 0.35) * 1500 + 90 * ks} y={yy - 440 * ks} s={0.8 * ks} f={f} swing={Math.sin(f / 6) * 12} />}
      </g>;
    }
    const wk = a === 'walk' || a === 'walkl' || a === 'creep' || a === 'walkh' || a === 'walkhl' ? walk(f + i * 9, { dir: a === 'walkl' || a === 'walkhl' ? -1 : 1, cps: a === 'creep' ? 0.6 : 1.0 }) : null;
    const pose = a === 'creep' ? { ...EMO.worried, ...G.behind, lean: 12 } : a === 'walkh' || a === 'walkhl' ? act(f, 'hold', i, tE) : act(f, wk ? 'look' : a, i, tE);
    const px = x + (wk ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 : Math.sin(f / 40 + i) * 10);
    const hold = a === 'hold' || a === 'walkh' || a === 'walkhl' || a === 'lift' || (a === 'shout' && c === 'saad');
    const hy = a === 'lift' ? -620 : -470, hx = a === 'shout' ? 190 : a === 'lift' ? 120 : 90;
    return <g key={i}><Puppet look={look} pose={wk ? { ...pose, ...wk.pose, ...(hold ? { rhx: 90, rhy: -470 } : {}) } : pose} x={px} y={yy} s={ks} frame={f + i * 5} />
      {hold && <KLamp x={px + hx * ks} y={yy + (hy + (a === 'shout' ? 110 : 0)) * ks} s={0.9 * ks} f={f} swing={Math.sin(f / 14) * 6} />}
      {hold && <Glow x={px + hx * ks} y={yy + (hy - 70) * ks} r={700 * ks} color="#FFC86A" o={0.22} />}
      {a === 'strike' && <CopperPot x={px + 240 * ks} y={yy} s={0.7 * ks} f={f} hit={1} />}
      {a === 'lock' && <g transform={`translate(${px + 190 * ks},${yy - 300 * ks}) rotate(${Math.sin(f / 8) * 20})`}><rect x={-8} y={-60} width={16} height={90} fill="#3A2A22" /><circle cx={0} cy={-70} r={20} fill="none" stroke="#3A2A22" strokeWidth={8} /></g>}
      {a === 'pour' && <Dallah x={px + 150 * ks} y={yy - 300 * ks} s={0.5 * ks} rot={-30} />}
    </g>;
  })}</g>
);
const shadowOf = (o: O, sh: any, f: number, at: (s: number) => number) => sh ? <Shadow x={sh.x ?? 400} y={sh.y ?? 60} s={sh.s ?? 1} f={f} grow={sh.grow === undefined ? 1 : E.soft(fromCue(o, sh.grow, f, at, 40))} reach={sh.reach ? E.soft(fromCue(o, sh.reach, f, at, 50)) : 0} o={sh.o ?? 0.72} man={sh.man} /> : null;
const rippleOf = (o: O, r: any, f: number, at: (s: number) => number) => r ? <Ripple x={r.x ?? -600} y={r.y ?? -300} f={f} s={r.s ?? 1} text={r.text} o={r.at ? clamp(fromCue(o, r.at, f, at, 14)) : 1} /> : null;

// ---------- 1. the lane ----------
/** o: k (night|dusk|day), who, doors (x list), shut (cue: doors close | number), lamps (x list of wall lamps), lampsOut (cue), shadow {x, grow, reach, s, man},
 *  ripple {x, y, at, text}, sandal (x), drag {x0, t (cue|number)}, ruin (x: the broken door with a faint glow), hung (x: a lantern hung at the mouth),
 *  narrow (near walls), moon, cx, cy, cw, v */
export const Lane = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const night = k === 'night', dusk = k === 'dusk';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 1900;
  const shut = o.open ? 1 - E.inOut(fromCue(o, o.open, f, at, 40)) : o.shut === undefined ? (night ? 1 : 0) : typeof o.shut === 'number' ? o.shut : E.inOut(fromCue(o, o.shut, f, at, 60));
  const out = o.lampsOut ? fromCue(o, o.lampsOut, f, at, 30) : 0;
  const lampOn = (i: number) => night && !o.lampsOut ? 0 : clamp(1 - out * 1.6 + i * 0.25);
  const dragT = o.drag ? (typeof o.drag.t === 'string' ? fromCue(o, o.drag.t, f, at, 50) : o.drag.t ?? clamp(f / 60)) : 0;
  const color = night ? STONE.night : dusk ? STONE.dusk : STONE.day;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -340, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.75 : 0.4}>
      <Sky k={night ? 'night' : dusk ? 'dusk' : 'clear'} horizon={-420} stars={night} moon={night && o.moon !== false ? [o.mx ?? 700, -820] : null} />
      <L p={0.6}>{[-2300, -1500, -700, 200, 1000, 1800, 2600].map((x, i) => <Barjeel key={i} x={x} y={-380 - (i % 2) * 40} s={1.1} tower={i % 3 === 1} lit={night ? 0.5 : 0} seed={i * 7 + (o.seed ?? 3)} color={night ? '#4E4666' : dusk ? '#B08070' : '#D9BE96'} />)}</L>
      {night && <Glow x={o.mx ?? 700} y={-700} r={900} color="#9AB0FF" o={0.12} />}
      <L p={0.92}>
        <CoralWall x0={-3000} x1={3000} y={60} h={o.h ?? 540} color={color} seed={o.seed ?? 3} doors={o.doors ?? [-900, 350, 1250]} shut={shut} lit={night ? 0.4 : 0} />
        {(o.lamps ?? []).map((lx: number, i: number) => <g key={i}><KLamp x={lx} y={-260} s={0.55} f={f} on={lampOn(i)} /><Glow x={lx} y={40} r={260} ry={60} color="#FFC86A" o={0.3 * lampOn(i)} /></g>)}
        {night && !(o.lamps ?? []).length && [-1400, 0, 1400].map((gx) => <Glow key={gx} x={gx} y={-200} r={220} color="#FFC86A" o={0.08 + Math.sin(f / 30 + gx) * 0.02} />)}
        {o.ruin !== undefined && <g><Door x={o.ruin} y={60} broken inside="#3A2A1A" s={1.15} /><Glow x={o.ruin} y={-120} r={300} color="#FFB04A" o={0.35 + Math.sin(f / 7) * 0.06} /></g>}
        {o.hung !== undefined && <g><path d={`M${o.hung},-470 l0,60`} stroke="#3A2A22" strokeWidth={6} /><KLamp x={o.hung} y={-280} s={0.7} f={f} swing={Math.sin(f / 20) * 4} /></g>}
        {shadowOf(o, o.shadow, f, at)}
      </L>
      <L>
        <Ground y={60} color={night ? '#5A5070' : dusk ? '#C99A70' : '#E2C08A'} lip={night ? '#7E7698' : '#FFE6B0'} />
        {o.drag && <Drag x0={o.drag.x0 ?? -1400} y={140} len={o.drag.len ?? 1300} t={dragT} color={night ? '#2E2840' : '#8A6A4A'} />}
        {o.sandal !== undefined && <Sandal x={o.sandal} y={120} s={0.55} rot={-8} />}
        <People who={o.who ?? []} f={f} tE={tE} />
        {rippleOf(o, o.ripple, f, at)}
      </L>
      {o.narrow && <L p={1.15}><NearWalls gap={o.gap ?? 1050} color={night ? '#241C30' : '#8A6A52'} /></L>}
      {night && <Wash color="#141038" o={0.34} />}
      {dusk && <Wash color="#FF8A4A" o={0.14} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. the open square (barha) ----------
/** o: k (day|afternoon|morning), who, lane (x: the dark lane mouth between houses), ball (true: a rag ball bounces), cx, cw, v */
export const Square = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'afternoon';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2400;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -400, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.35}>
      <Sky k={k === 'morning' ? 'morning' : k === 'day' ? 'clear' : 'gold'} horizon={-300} sun={[-1000, -820, 80]} />
      <L p={0.55}>
        {[-1900, -1300, -650, 650, 1300, 1900].map((x, i) => <Barjeel key={i} x={x} y={-80} s={1.1} tower={i === 1 || i === 4} seed={i * 3 + 1} color={['#E2C9A0', '#D9B48A', '#E9D2AA'][i % 3]} />)}
        {o.lane !== undefined && <g><rect x={o.lane - 110} y={-460} width={220} height={380} fill="#1A1220" stroke="#2a1420" strokeWidth={5} /><Glow x={o.lane} y={-260} r={200} color="#140A1C" o={0.5} /></g>}
      </L>
      <L>
        <Ground y={60} color="#E8C894" lip="#FFE6B0" />
        {o.ball && <circle cx={Math.sin(f / 18) * 500} cy={30 - Math.abs(Math.sin(f / 7)) * 160} r={36} fill="#C9603A" stroke="#2a1420" strokeWidth={5} />}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      {k !== 'morning' && <Wash color="#FFB06A" o={0.12} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. the shore ----------
/** o: k (day|night), dhows (n), leave (cue: the dhows sail out), boat {x, away (cue)}, who, town (houses on the left), cx, cw, v */
export const Shore = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'day';
  const night = k === 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2600;
  const lv = o.leave ? E.inOut(fromCue(o, o.leave, f, at, 120)) : 0;
  const aw = o.boat?.away ? E.inOut(fromCue(o, o.boat.away, f, at, 90)) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.7 : 0.35}>
      <Sky k={night ? 'night' : 'clear'} horizon={-260} stars={night} moon={night ? [-800, -900] : null} sun={night ? null : [900, -800, 70]} />
      <L><Sea k={night ? 'night' : 'clear'} y={-260} rows={5} w={3600} /></L>
      <L p={0.6}>{Array.from({ length: o.dhows ?? 0 }, (_, i) => <Dhow key={i} x={-600 + i * 520 + lv * (700 + i * 200)} y={-200 + (i % 2) * 40} s={(0.45 - (i % 2) * 0.08) * (1 - lv * 0.4)} f={f} seed={i} />)}
        {o.boat && <DarkBoat x={(o.boat.x ?? 400) + aw * 900} y={-180 - aw * 30} s={0.7 * (1 - aw * 0.6)} f={f} />}
      </L>
      <L>
        {o.town !== false && <g>{[-2200, -1700, -1250].map((x, i) => <Barjeel key={i} x={x} y={60} s={1.1} tower={i === 1} lit={night ? 0.6 : 0} seed={i * 5 + 2} />)}</g>}
        <path d="M-3000,60 L3000,60 L3000,1400 L-3000,1400 Z" fill={night ? '#5A5070' : '#E2C08A'} />
        <path d="M-3000,60 Q0,40 3000,64" stroke={night ? '#8A84A8' : '#FFF0C8'} strokeWidth={10} fill="none" />
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      {night && <Wash color="#141038" o={0.3} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. inside ----------
/** o.kind: home (mat, oil lamp), majlis (cushions, coffee), ruin (broken room: stranger, sack, small lamp, his tall shadow), door (locking the door);
 *  who, sack {x, move, open (cue)}, shadow {...}, crack (seen through a door crack), day (morning light), cx, cw, v */
export const Room = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.kind ?? 'home';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2100;
  const wall = k === 'ruin' ? '#5A4A44' : o.day ? '#E2CDA6' : '#8A6A52';
  const opn = o.sack?.open ? fromCue(o, o.sack.open, f, at, 20) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -360, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.7}>
        <rect x={-3000} y={-2000} width={6000} height={2060} fill={wall} />
        {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-2400 + i * 230} y={-1200 + (i % 3) * 40} width={30} height={60} rx={10} fill="#6A4A32" />)}
        <rect x={-3000} y={-1260} width={6000} height={40} fill="#4A3424" />
        {[-1500, -700, 700, 1500].map((x, i) => <path key={i} d={`M${x - 90},-300 L${x - 90},-560 Q${x},-660 ${x + 90},-560 L${x + 90},-300 Z`} fill={k === 'ruin' ? '#3A2E2A' : '#5A4232'} stroke="#2a1420" strokeWidth={4} />)}
        {k === 'ruin' && <path d="M-800,-900 l120,180 l-60,120 l140,200 M900,-1000 l-90,200 l70,90" stroke="#2a1420" strokeWidth={6} fill="none" />}
        {k === 'door' && <Door x={200} y={60} s={1.6} open={0} />}
        {shadowOf(o, o.shadow, f, at)}
      </L>
      <L>
        <rect x={-3000} y={60} width={6000} height={1400} fill={k === 'ruin' ? '#4A3A30' : '#7A5A3A'} />
        {(k === 'home' || k === 'majlis') && <rect x={-1300} y={70} width={2600} height={120} rx={16} fill={k === 'majlis' ? '#9A2E3A' : '#C9A46A'} stroke="#2a1420" strokeWidth={5} />}
        {k === 'majlis' && [-1400, -800, 800, 1400].map((x, i) => <rect key={i} x={x - 220} y={-40} width={440} height={110} rx={30} fill="#7A2E3A" stroke="#2a1420" strokeWidth={4} />)}
        {k === 'majlis' && <g><Dallah x={0} y={150} s={0.9} />{[-200, 200].map((x) => <path key={x} d={`M${x - 30},150 L${x + 30},150 L${x + 20},110 L${x - 20},110 Z`} fill="#F4F0E6" stroke="#2a1420" strokeWidth={4} />)}</g>}
        {(k === 'home' || k === 'ruin') && <g><OilLamp x={o.lampx ?? 0} y={k === 'home' ? 150 : 60} s={k === 'home' ? 1.3 : 0.9} /><Glow x={o.lampx ?? 0} y={-40} r={k === 'home' ? 900 : 600} color="#FFB04A" o={(k === 'home' ? 0.4 : 0.3) * (0.92 + Math.sin(f / 4) * 0.06)} /></g>}
        {o.sack && <Sack x={o.sack.x ?? 300} y={70} s={o.sack.s ?? 0.9} f={f} move={o.sack.move ?? 1} open={opn} />}
        {o.sack?.open && opn > 0.4 && <Puppet look={GC.fahad} pose={{ ...EMO.scared, tremble: 0.6, lhx: -60, lhy: -300, rhx: 60, rhy: -300 }} x={o.sack.x ?? 300} y={70 + (1 - clamp((opn - 0.4) * 2)) * 200} s={0.45} frame={f} />}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      {o.crack && <L p={1}><path d={`M-4000,-3000 L4000,-3000 L4000,3000 L-4000,3000 Z M${-420 + Math.sin(f / 30) * 10},-1400 L${380 + Math.sin(f / 30) * 10},-1400 L${300},800 L${-460},800 Z`} fill="#0E0A12" fillRule="evenodd" /><path d={`M${-420 + Math.sin(f / 30) * 10},-1400 L-460,800 M${380 + Math.sin(f / 30) * 10},-1400 L300,800`} stroke="#6A4A2E" strokeWidth={40} /></L>}
      {!o.day && <Wash color="#1A1030" o={k === 'ruin' ? 0.3 : 0.18} />}
      {o.day && <Wash color="#FFE6A0" o={0.12} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. on the roof ----------
/** o: who (on the roof), pot (x: the copper pot), doors (cue: lights rise below as doors open), roofs (neighbour roofs behind), cx, cw, v */
export const Roof = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 1750;
  const up = o.doors ? E.soft(fromCue(o, o.doors, f, at, 40)) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -330, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.7}>
      <Sky k="night" horizon={-60} stars moon={[-900, -940]} />
      <L p={0.5}>{[-2000, -1200, -400, 500, 1300, 2100].map((x, i) => <g key={i}><rect x={x - 380} y={-260 + (i % 2) * 40} width={760} height={400} fill={STONE.night} stroke="#2a1420" strokeWidth={4} />{Array.from({ length: 8 }, (_, j) => <path key={j} d={`M${x - 360 + j * 90},${-260 + (i % 2) * 40} l0,-30 l20,-14 l20,14 l0,30 Z`} fill={STONE.night} stroke="#2a1420" strokeWidth={2} />)}</g>)}
        {up > 0 && [-1500, -700, 300, 1100, 1800].map((x, i) => <Glow key={i} x={x} y={-200} r={300 + up * 200} color="#FFC86A" o={up * 0.45 * clamp(up * 3 - i * 0.4)} />)}
      </L>
      <L>
        <Parapet y={140} />
        <People who={o.who ?? []} f={f} tE={tE} />
        {o.pot !== undefined && <CopperPot x={o.pot} y={140} s={0.8} f={f} hit={1} />}
      </L>
      <Wash color="#141038" o={0.3} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. the legend as a storybook picture ----------
/** o.kind: desert (a traveller, a shape that changes), call (a voice calls the traveller), slip (the shadow leaves the desert for a lane),
 *  granny (a grandmother warns by a lamp), mother (a mother tells children), boat (a small boat slips out to sea at night),
 *  noon, palms, sea (three Gulf legends), ring (lanterns around the children), diagram (the stranger ahead, the voice behind) */
export const Legend = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'desert';
  const app = clamp((f - tE) / 40);
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.65}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#1A1220" />
      {(k === 'desert' || k === 'call') && <g>
        <L p={0.5}><Sky k="night" horizon={-120} stars moon={[700, -760]} /><Dunes y={-80} h={100} seed={5} color="#3E3858" /></L>
        <L><Ground y={60} color="#5E5672" lip="#7E7698" />
          <Puppet look={GC.traveller} pose={{ ...(k === 'call' ? EMO.worried : EMO.neutral), ...walk(f, { dir: 1, cps: 0.8 }).pose, turn: k === 'call' ? clamp(app) * 0.5 : 0 }} x={-600 + E.inOut(app) * 200} y={60} s={0.9} frame={f} />
          {k === 'desert' && <g><Glow x={500} y={-300} r={420} color={['#FF7A4A', '#7AFFB0', '#7A9AFF', '#FF4A9A'][Math.floor(f / 20) % 4]} o={0.25} /><g transform={`translate(500,60) scale(${1 + Math.sin(f / 9) * 0.15},${1 - Math.sin(f / 9) * 0.12}) translate(-500,-60)`}><Shadow x={500} y={60} s={0.55} f={f} grow={1} o={0.95} /></g></g>}
          {k === 'call' && <Ripple x={700} y={-250} f={f} o={app} />}
        </L>
      </g>}
      {k === 'slip' && <g>
        <L p={0.5}><Sky k="night" horizon={-120} stars /><Dunes y={-80} h={100} seed={8} color="#3E3858" /></L>
        <L><Ground y={60} color="#5E5672" lip="#7E7698" /><CoralWall x0={300} x1={2400} y={60} h={700} color={STONE.night} doors={[1100]} rafters={false} />
          <Shadow x={-500 + E.inOut(app) * 1300} y={60} s={0.7} f={f} grow={1} /></L>
      </g>}
      {(k === 'granny' || k === 'mother') && <g>
        <L p={0.6}><rect x={-3000} y={-2000} width={6000} height={2060} fill="#3A2A3A" /></L>
        <L><rect x={-2000} y={60} width={4000} height={1200} fill="#4A3828" />
          {k === 'granny' && <People who={[['granny', 'warn', -300], ['saad', 'listen', 250], ['fahad', 'scared', 520]]} f={f} tE={tE} />}
          {k === 'mother' && <People who={[['mother', 'tell', -500], [2, 'scared', 0], [3, 'listen', 300], [4, 'scared', 560]]} f={f} tE={tE} />}
          {k === 'mother' && <g transform={`translate(-80,${-560 + Math.sin(f / 20) * 10})`}><ellipse cx={0} cy={-90} rx={220} ry={150} fill="#2A2030" stroke="#C9A46A" strokeWidth={6} /><g transform="translate(0,-20) scale(0.25)"><Shadow x={0} y={0} f={f} grow={1} o={1} /></g></g>}
          <OilLamp x={900} y={160} s={1.4} /><Glow x={900} y={0} r={760} color="#FFB04A" o={0.4} />
        </L>
      </g>}
      {k === 'boat' && <g>
        <L p={0.5}><Sky k="night" horizon={-200} stars moon={[-700, -800]} /><Sea k="night" y={-200} rows={5} w={3600} /></L>
        <L><DarkBoat x={-300 + E.inOut(app) * 900} y={-120} s={0.8 * (1 - app * 0.5)} f={f} />
          <path d="M-2000,60 Q-1200,0 -900,140 L-2000,400 Z" fill="#5A5070" />{[-1700, -1400].map((x) => <Glow key={x} x={x} y={-40} r={120} color="#FFC86A" o={0.6} />)}</L>
      </g>}
      {k === 'noon' && <g><L p={0.5}><Sky k="noon" horizon={-120} sun={[0, -760, 140]} /><Dunes y={-80} h={100} seed={2} color="#E2B878" /></L>
        <L><Ground y={60} color="#EBC88A" lip="#FFF0C8" /><g opacity={0.55 + Math.sin(f / 6) * 0.15}><ellipse cx={500} cy={-100} rx={70} ry={190} fill="#1A1220" /><circle cx={500} cy={-320} r={50} fill="#1A1220" /></g>
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-1600,${-150 + i * 40} q400,${Math.sin(f / 8 + i) * 20} 800,0 t800,0 t800,0 t800,0`} stroke="#FFF6DA" strokeWidth={4} fill="none" opacity={0.35} />)}</L></g>}
      {k === 'palms' && <g><L p={0.5}><Sky k="dusk" horizon={-120} /></L><L><Ground y={60} color="#6A5A4A" lip="#8A7A6A" />{[-900, -300, 400, 1000].map((x, i) => <Palm key={i} x={x} y={60} s={1.1} seed={i} wind={0.2} />)}
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-200 + i * 80},${-200 - i * 40} q60,-40 0,-80 q-60,-40 0,-80`} stroke="#E0A0D0" strokeWidth={6} fill="none" opacity={0.5 + Math.sin(f / 10 + i) * 0.2} />)}</L></g>}
      {k === 'sea' && <g><L p={0.5}><Sky k="storm" horizon={-200} /><Sea k="storm" y={-200} rows={5} w={3600} amp={18} /></L>
        <L><Ripple x={0} y={-200} f={f} color="#9AD0E0" /></L></g>}
      {k === 'ring' && <g><L><rect x={-2000} y={60} width={4000} height={1200} fill="#4A3828" />
        <People who={[[2, 'sit', -200], [3, 'sit', 50], [4, 'sit', 300]]} f={f} tE={tE} />
        {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + f / 120, r = 700 - app * 120; return <KLamp key={i} x={50 + Math.cos(a) * r} y={-150 + Math.sin(a) * r * 0.35} s={0.5} f={f} />; })}</L></g>}
      {k === 'diagram' && <g><L><rect x={-2000} y={60} width={4000} height={1200} fill="#2A2232" />
        <rect x={350} y={-500} width={700} height={560} fill="none" stroke="#C9A46A" strokeWidth={10} strokeDasharray="30 20" />
        <People who={[['stranger', 'tie', 700], ['saad', 'hold', -200]]} f={f} tE={tE} />
        <path d="M-150,-650 L300,-650" stroke="#FFC86A" strokeWidth={14} markerEnd="" /><path d="M300,-650 l-50,-30 l0,60 Z" fill="#FFC86A" />
        <Ripple x={-1000} y={-300} f={f} o={app} />
        <path d="M-750,-450 L-350,-450" stroke="#BFD0FF" strokeWidth={14} opacity={app} /><path d="M-350,-450 l-50,-30 l0,60 Z" fill="#BFD0FF" opacity={app} /></L></g>}
      <L p={1}><rect x={-1300} y={-1060} width={2600} height={1360} fill="none" stroke="#C9A46A" strokeWidth={26} /><rect x={-1260} y={-1020} width={2520} height={1280} fill="none" stroke="#6A4A2A" strokeWidth={8} /></L>
      <Wash color="#3A1A2A" o={0.14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. close-ups ----------
/** o.kind: sandal (one sandal, toe to the dark), lamp (the lantern held up, flame trembling), eyes (Saad's eyes; shadow in them), drag (marks behind),
 *  key (a big key turns in the lock), pot (struck), sack (it opens at cue: Fahad), crack (an eye at the door crack, light inside), ripple (a voice in black),
 *  lip (biting the lip), heart (a hand on the chest, thumping) */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'lamp';
  const after = (d = 20) => clamp((f - tE) / d);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill="#120E1A" /></L>
      <L>
        {k === 'sandal' && <g><rect x={-2000} y={60} width={4000} height={1200} fill="#5A5070" /><rect x={300} y={-1400} width={1800} height={1460} fill="#0E0A12" /><rect x={-2000} y={-1400} width={2300} height={1460} fill={STONE.night} /><Sandal x={-100} y={130} s={2.2} rot={-6} /><Glow x={-700} y={-200} r={700} color="#FFC86A" o={0.2} /></g>}
        {k === 'lamp' && <g><rect x={-2000} y={-1400} width={4000} height={2800} fill="#1A1424" /><KLamp x={Math.sin(f / 3) * 8} y={100} s={3} f={f} swing={Math.sin(f / 9) * 6} />{Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${-1200 + i * 700},-1200 q${Math.sin(f / 10 + i) * 120},400 0,1300`} stroke="#0E0A14" strokeWidth={160} opacity={0.5} />)}</g>}
        {k === 'eyes' && <g transform="translate(0,-320)"><rect x={-700} y={-170} width={1400} height={340} rx={40} fill="#C98A62" />{[-260, 260].map((ex, i) => <g key={i} transform={`translate(${ex},0)`}><path d="M-170,0 Q0,-130 170,0 Q0,120 -170,0 Z" fill="#F4EEE6" stroke="#0E0A12" strokeWidth={14} /><circle cx={Math.sin(f / 30) * 26} cy={0} r={52 * (1 - after(20) * 0.3)} fill="#3A2414" /><path d={`M${Math.sin(f / 30) * 26 - 12},10 l12,-36 l12,36 Z`} fill="#140A1C" opacity={after(20)} /></g>)}<rect x={-720} y={-330} width={1440} height={150} fill="#1A1210" /><Wash color="#3A2A6A" o={0.12} /></g>}
        {k === 'drag' && <g><rect x={-2000} y={-200} width={4000} height={1600} fill="#5A5070" /><Drag x0={-1300} y={200} len={2400} t={clamp(f / 70)} /><Drag x0={-1300} y={420} len={2400} t={clamp((f - 10) / 70)} /></g>}
        {k === 'key' && <g><Door x={0} y={500} s={3} /><g transform={`translate(60,${140}) rotate(${-60 + after(20) * 90}) scale(2.2)`}><rect x={-14} y={-20} width={28} height={220} rx={10} fill="#3A2A22" stroke="#D9A441" strokeWidth={4} /><circle cx={0} cy={-60} r={50} fill="none" stroke="#3A2A22" strokeWidth={20} /><rect x={14} y={160} width={50} height={22} fill="#3A2A22" /></g></g>}
        {k === 'pot' && <g><Parapet y={160} /><CopperPot x={0} y={150} s={2.4} f={f} hit={1} /><g transform={`translate(260,${-220 + Math.abs(Math.sin(f / 5.7)) * 160}) rotate(-30)`}><ellipse cx={0} cy={0} rx={70} ry={50} fill="#8A847A" stroke="#2a1420" strokeWidth={5} /></g></g>}
        {k === 'sack' && <g><rect x={-2000} y={60} width={4000} height={1200} fill="#4A3A30" /><Sack x={0} y={200} s={2} f={f} move={1 - after(16)} open={after(16)} />{after(16) > 0.4 && <Puppet look={GC.fahad} pose={{ ...EMO.scared, tremble: 0.5, wide: 1.2 }} x={0} y={200 + (1 - clamp((after(16) - 0.4) * 2)) * 300} s={1} frame={f} />}<Glow x={0} y={-200} r={700} color="#FFC86A" o={0.3} /></g>}
        {k === 'crack' && <g><rect x={-2000} y={-1400} width={4000} height={2800} fill="#3A2416" /><rect x={-60} y={-1000} width={120} height={1200} fill="#FFB04A" opacity={0.6 + Math.sin(f / 7) * 0.1} /><g transform="translate(-260,-300)"><path d="M-170,0 Q0,-130 170,0 Q0,120 -170,0 Z" fill="#F4EEE6" stroke="#0E0A12" strokeWidth={14} /><circle cx={90 + Math.sin(f / 20) * 10} cy={0} r={50} fill="#3A2414" /><circle cx={100} cy={-12} r={14} fill="#FFE6A0" /></g><rect x={-2000} y={-1400} width={1440} height={2800} fill="#6A4A2E" opacity={0.0} /></g>}
        {k === 'ripple' && <g><rect x={-2000} y={-1400} width={4000} height={2800} fill="#0E0A14" /><Ripple x={0} y={-150} f={f} s={1.6} text={o.text} /></g>}
        {k === 'lip' && <g transform="translate(0,-280)"><rect x={-600} y={-300} width={1200} height={600} rx={60} fill="#C98A62" /><path d="M-260,40 Q0,0 260,40 Q0,90 -260,40 Z" fill="#8A3A3A" stroke="#2a1420" strokeWidth={10} /><path d="M-120,30 L120,30" stroke="#F4EEE6" strokeWidth={22} strokeLinecap="round" /><path d="M-200,-200 Q-100,-240 -30,-200 M30,-200 Q100,-240 200,-200" stroke="#1A1210" strokeWidth={26} fill="none" strokeLinecap="round" /><Wash color="#3A2A6A" o={0.1} /></g>}
        {k === 'heart' && <g><rect x={-2000} y={-1400} width={4000} height={2800} fill="#1A1424" /><path d="M-700,800 L-500,-300 Q0,-460 500,-300 L700,800 Z" fill="#F4F0E6" stroke="#2a1420" strokeWidth={8} /><g transform={`translate(-60,-120) scale(${1 + Math.max(0, Math.sin(f / 4)) * 0.12})`}><path d="M0,60 C-160,-60 -100,-200 0,-110 C100,-200 160,-60 0,60 Z" fill="#C8102E" opacity={0.75} /></g><Glow x={-60} y={-120} r={300} color="#FF3A3A" o={0.25 + Math.max(0, Math.sin(f / 4)) * 0.2} /></g>}
      </L>
      <Motes o={0.25} n={10} color="#FFC86A" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. map of the Gulf ----------
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? -200, y: o.mcy ?? -350, w: o.mw ?? 2200, h: (o.mw ?? 2200) * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><GulfMap f={f} route={0} pins={pins} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. dark card ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#140E1C'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#22182C" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#7A8AFF'} o={0.14 + Math.sin(f / 20) * 0.04} /></L>
      {o.shadow && <L><Shadow x={600} y={300} s={0.7} f={f} grow={1} o={0.9} /></L>}
      {o.ripple && <L><Ripple x={-500} y={-200} f={f} /></L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#BFD0FF" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      <Motes o={0.4} n={16} color="#BFD0FF" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.65}>
      <L p={0.3}><Sky k="night" horizon={-300} stars moon={[700, -900]} /></L>
      <L p={0.7}><CoralWall x0={-2600} x1={2600} y={300} h={700} color={STONE.night} doors={[-700, 900]} /><Shadow x={-150} y={300} s={0.9} f={f} grow={clamp(f / 40)} /></L>
      <Wash color="#140A1A" o={0.35} />
      <L><text x={0} y={-600} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={210} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'سكة الغول'}</text>
        <text x={0} y={-460} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={80} fill="#BFD0FF" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={8}>{o.en ?? 'GHOUL ALLEY'}</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 11. today ----------
/** o.kind: skyline (towers over the bay at night), market (old market lit; a dark gap between two shops: ripple), who, ripple {at, text}, cx, cw, v */
export const Modern = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.kind ?? 'market';
  const tE = at(tw(o.n, o.w, 0.3));
  const cw = o.cw ?? 2300;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -400, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.5}>
      <Sky k="night" horizon={-200} stars={false} />
      {k === 'skyline' && <g><L><Glow x={0} y={-500} r={1400} color="#FFB06A" o={0.18} /><Skyline y={-180} color="#3A3458" lit={0.8} seed={7} /><Sea k="night" y={-180} rows={5} w={3600} /></L>
        <L>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-2000 + i * 340} y={-180 + Math.sin(f / 10 + i) * 6} width={120} height={8} fill="#FFD98A" opacity={0.5} />)}<path d="M-3000,60 L3000,60 L3000,1400 L-3000,1400 Z" fill="#3A3A4A" /><path d="M-3000,64 L3000,64" stroke="#FFD98A" strokeWidth={6} opacity={0.6} /><People who={o.who ?? []} f={f} tE={tE} /></L></g>}
      {k === 'market' && <g><L p={0.85}><Shops y={60} f={f} gap={o.gap ?? 360} />
        {o.gap !== 0 && <g><rect x={-2400 + 4 * 600} y={-560} width={o.gap ?? 360} height={620} fill="#0E0A14" />{o.ripple && <Ripple x={-2400 + 4 * 600 + (o.gap ?? 360) / 2} y={-250} f={f} s={0.5} text={o.ripple.text} o={o.ripple.at ? fromCue(o, o.ripple.at, f, at, 14) : 1} />}</g>}</L>
        <L><Ground y={60} color="#8A7A6A" lip="#C9B89A" /><People who={o.who ?? []} f={f} tE={tE} /></L></g>}
      <Wash color="#141038" o={0.2} />
      {words(o, at)}
    </Scene>
  );
};
