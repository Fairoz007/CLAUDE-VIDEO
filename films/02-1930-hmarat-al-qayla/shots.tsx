// Hmarat al-Qayla: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; haze shimmers, the sea moves, the pulley swings. Events land on a cue word.
import React from 'react';
import { E, clamp, kfPose } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Sea, Sky, SkyKey } from '../engine/nature';
import { Ground, OilLamp, Wall, Window } from '../engine/sets';
import { Puppet, Look } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Dhow } from './gulfkit';
import { Barjeel, GulfMap } from './darakit';
import { HoofPrint } from './duwkit';
import { CamScreen, Dog, FootPrint, Haze, Hmara, InDoor, Jar, Mat, QC, StreetDoor, Sun, Tracks, Villa, Well, WellMouth, kid, mom } from './qaykit';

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
const SEAK: Record<string, SkyKey> = { noon: 'noon', day: 'noon', morning: 'morning', dusk: 'dusk', night: 'night', gold: 'gold', clear: 'clear', peach: 'peach' };
// time 0..1 of an option given as true (from the start), a cue word (from that word) or a number
const fromCue = (o: O, v: any, f: number, at: (s: number) => number, d = 20, fr = 0.45): number => {
  if (v === undefined || v === false) return 0;
  if (typeof v === 'number') return v;
  if (v === true) return 1;
  return clamp((f - at(tw(o.n, String(v), fr))) / d);
};

// ---------- people and their acting ----------
type Who = [string | number, string, number, number?]; // [cast key, mother index 'm1', child index 'k1', act, x, y]
const lookOf = (c: string | number): Look => (typeof c === 'number' ? kid(c) : /^m\d+$/.test(c) ? mom(+c.slice(1)) : /^k\d+$/.test(c) ? kid(+c.slice(1)) : QC[c] ?? kid(1));
const act = (f: number, a: string, i: number, tE: number) => {
  const sway = { headTilt: Math.sin(f / 22 + i) * 4 };
  switch (a) {
    case 'talk': return { ...EMO.warm, ...sway, talk: 1, ...(i % 2 ? G.chest : G.point) };
    case 'tell': return { ...EMO.determined, ...sway, talk: 1, ...kfPose(f, [[0, G.raise], [30, G.point], [60, G.chest], [90, G.raise]]) };
    case 'warn': return { ...EMO.worried, ...sway, talk: 1, ...G.point, browIn: 6 };
    case 'rules': return { ...EMO.determined, talk: 1, ...G.point, rhy: -330 - Math.abs(Math.sin(f / 18)) * 40 };
    case 'listen': return { ...EMO.worried, headTilt: 8 + Math.sin(f / 30) * 3, eyeX: 4, ...G.chin };
    case 'scared': return { ...EMO.scared, ...sway, tremble: 1, ...G.protect };
    case 'shock': return { ...kfPose(f, [[0, EMO.worried], [Math.max(1, tE), EMO.shocked]]), ...sway, ...G.face };
    case 'laugh': return { ...EMO.happy, open: 0.7 + Math.sin(f / 4) * 0.2, ...G.belly, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'mock': return { ...EMO.happy, open: 0.5 + Math.sin(f / 5) * 0.2, lhx: -60, lhy: -470 - Math.sin(f / 5) * 30, rhx: 60, rhy: -470 + Math.sin(f / 5) * 30, headTilt: Math.sin(f / 6) * 8 };
    case 'grip': return { ...EMO.determined, ...sway, ...G.reach, rhx: 150, rhy: -250 };
    case 'stare': return { ...EMO.neutral, wide: 1.2, smile: 0, eyeX: 3, headTilt: Math.sin(f / 50) * 2, ...G.behind };
    case 'hush': return { ...EMO.scared, wide: 1.2, ...G.reach, rhx: 140, rhy: -300, tremble: 0.5, headTilt: Math.sin(f / 30) * 3 };
    case 'bismillah': return { ...EMO.scared, talk: 1, wide: 1.2, ...G.clasp, tremble: 0.8 };
    case 'count': return { ...EMO.worried, ...G.pointUp, rhx: 60 + Math.sin(f / 10) * 50, lids: 0.3 + Math.sin(f / 40) * 0.25, headTilt: -14 };
    case 'drowsy': return { ...EMO.neutral, lids: 0.6 + Math.sin(f / 30) * 0.3, headTilt: 10 + Math.sin(f / 40) * 6, ...G.clasp };
    case 'look': return { ...EMO.worried, turn: 0.5, eyeX: 6, headTilt: Math.sin(f / 30) * 4, ...G.behind };
    case 'sway': return { ...EMO.neutral, lids: 0.55 + Math.sin(f / 12) * 0.2, lean: Math.sin(f / 10) * 9, ...G.brace, headTilt: Math.sin(f / 11) * 10 };
    case 'shout': return { ...EMO.scared, open: 0.9, ...G.reach, rhx: 190, rhy: -360, headTilt: Math.sin(f / 8) * 3 };
    case 'cool': return { ...EMO.tender, ...G.reach, rhx: 160, rhy: -200 + Math.sin(f / 10) * 30, headTilt: 12 };
    case 'tender': return { ...EMO.tender, ...sway, ...G.reach };
    case 'grieve': return { ...EMO.grieving, ...sway, ...G.chest };
    case 'weak': return { ...EMO.neutral, lids: 0.5, smile: 0, talk: 1, headTilt: 12, ...G.chest };
    case 'sit': return { ...EMO.neutral, wide: 1.1, smile: 0, eyeX: 2, headTilt: Math.sin(f / 50) * 2, ...G.clasp };
    case 'lock': return { ...EMO.determined, ...G.reach, rhx: 170, rhy: -300 + Math.sin(f / 6) * 10 };
    case 'wave': return { ...EMO.tender, ...sway, ...G.raise, rhx: 80 + Math.sin(f / 6 + i) * 40 };
    case 'sweep': return { ...EMO.determined, lean: Math.sin(f / 8) * 10, lhx: -40, lhy: -240, rhx: 60 + Math.sin(f / 8) * 80, rhy: -190 };
    case 'idle': return { ...EMO.neutral, ...sway, ...G.behind };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
  <g>{who.map(([c, a, x, y], i) => {
    const look = lookOf(c), ks = (look.child ? 0.72 : 1) * s;
    if (a === 'lie' || a === 'sick' || a === 'awake') return <Puppet key={i} look={look} pose={{ ...(a === 'sick' ? EMO.scared : a === 'awake' ? EMO.worried : EMO.neutral), lids: a === 'sick' ? 0.6 : a === 'awake' ? 0.05 : 1, eyeX: a === 'awake' ? Math.sin(f / 40) * 5 : 0, tremble: a === 'sick' ? 0.4 : 0, smile: 0, open: a === 'lie' ? 0.05 + Math.sin(f / 25 + i) * 0.04 : 0 }} x={x} y={(y ?? 60) + Math.sin(f / 30 + i) * 3} s={ks} rot={-90} frame={f + i * 5} />;
    if (a === 'carry') {
      const wk = walk(f, { dir: 1, cps: 0.8 });
      return <g key={i}><Puppet look={QC.jassim} pose={{ ...EMO.neutral, lids: 0.85, smile: 0 }} x={x - 60 + clamp(wk.dx / 1200, -0.25, 0.25) * 1200} y={(y ?? 60) - 120} s={0.6} rot={-25} frame={f} /><Puppet look={look} pose={{ ...EMO.determined, ...wk.pose, lhx: -60, lhy: -360, rhx: 60, rhy: -360, lean: 10 }} x={x + clamp(wk.dx / 1200, -0.25, 0.25) * 1200} y={y ?? 60} s={ks} frame={f} /></g>;
    }
    if (a === 'run' || a === 'runl') {
      const dir = a === 'runl' ? -1 : 1; const r = run(f + i * 7, { dir, cps: 1.4 });
      return <Puppet key={i} look={look} pose={{ ...EMO.scared, ...r.pose }} x={x + clamp(r.dx / 1500, -0.3, 0.3) * 1500} y={y ?? 60} s={ks} frame={f + i * 5} />;
    }
    const wk = a === 'walk' || a === 'walkr' ? walk(f + i * 9, { dir: a === 'walkr' ? 1 : x > 0 ? -1 : 1, cps: 1.0 }) : null;
    const pose = act(f, a, i, tE);
    return <Puppet key={i} look={look} pose={wk ? { ...pose, ...wk.pose } : pose} x={x + (wk ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 : Math.sin(f / 40 + i) * 10)} y={y ?? 60} s={ks} frame={f + i * 5} />;
  })}</g>
);
const hmOf = (o: O, f: number, at: (s: number) => number) => {
  const h = o.hm; if (!h) return null;
  const gone = fromCue(o, h.gone, f, at, 30), stomp = h.stomp ? fromCue(o, h.stomp, f, at, 24, 0.4) : 0;
  const walkX = h.walk ? (f * (h.walk as number)) : 0;
  return <Hmara x={(h.x ?? 600) + walkX} y={h.y ?? 80} f={f} s={h.s ?? 1} hooves={h.hooves ?? 1} haze={h.haze ?? 0} o={(h.o ?? 1) * (1 - gone)} dir={h.dir ?? -1} stomp={stomp} />;
};

// ---------- 1. the noon lane between coral-stone houses ----------
/** o: k (noon|morning|dusk|night), who, hm {x, haze, hooves, walk, gone, stomp, s, dir}, tracks {x0, t | cue, n, hooves, feet},
 *  doors (row of street doors, knock: cue word), haze (heat bands, default at noon), sun, dogs, cx, cw, cy, v */
export const Lane = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.35));
  const night = k === 'night', noon = k === 'noon';
  const cw = o.cw ?? 2100;
  const cam: Cam = move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: cw, h: cw * 0.5625 }, o.v ?? 0);
  const tr = o.tracks ? (typeof o.tracks.t === 'string' ? fromCue(o, o.tracks.t, f, at, 50) : o.tracks.t ?? clamp(f / 50)) : 0;
  const knock = o.knock ? (f > at(tw(o.n, o.knock, 0.4)) && f < at(tw(o.n, o.knock, 0.4)) + 30 ? Math.sin(f * 2.4) * 6 : 0) : 0;
  return (
    <Scene cam={cam} vignette={night ? 0.7 : 0.35}>
      <Sky k={k} horizon={-140} stars={night} moon={night ? [600, -760] : null} sun={null} />
      {noon && (o.sun ?? true) && <L p={0.2}><Sun x={o.sx ?? 200} y={-860} f={f} /></L>}
      {!night && !noon && <Clouds k={k} y={-900} n={3} speed={5} />}
      <L p={0.45}>{[-1700, -1100, -500, 100, 700, 1300, 1900].map((x, i) => <Barjeel key={i} x={x} y={-140} s={0.6} seed={i + 11} color="#D9BE92" tower={i % 3 === 0} lit={night ? 0.6 : 0} />)}</L>
      <L p={0.7}>{[-1500, -700, 700, 1500].map((x, i) => <Barjeel key={i} x={x} y={-60} s={0.95} seed={i + 3} color="#E6CDA2" tower={i % 2 === 1} lit={night ? 0.7 : 0} />)}</L>
      <L p={0.88}>{[-2300, -1350, 1350, 2300].map((x, i) => <Barjeel key={i} x={x} y={10} s={1.5} seed={i + 51} color="#EBD3A8" tower={i % 2 === 0} lit={night ? 0.7 : 0} />)}</L>
      <L>
        <Ground y={40} color={night ? '#4A4260' : '#E8C894'} lip={night ? '#5E5478' : '#FFE6B0'} />
        {(o.doors ?? false) && [-700, 700].map((x, i) => <StreetDoor key={i} x={x} y={44} s={0.9} knock={i === 1 ? knock : 0} color="#EAD3A8" />)}
        {o.tracks && <Tracks x0={o.tracks.x0 ?? -700} y0={170} n={o.tracks.n ?? 8} dx={190} t={tr} s={1} hooves={o.tracks.hooves ?? true} feet={o.tracks.feet ?? true} />}
        {hmOf(o, f, at)}
        <People who={o.who ?? []} f={f} tE={tE} />
        {(o.dogs ?? 0) > 0 && Array.from({ length: o.dogs }, (_, i) => <Dog key={i} x={(o.hm?.x ?? 600) + 220 + i * 170 + Math.sin(f / 20 + i) * 20} y={86} s={0.6} f={f} seed={i} />)}
        {!night && <g>{Array.from({ length: 3 }, (_, i) => <ellipse key={i} cx={-900 + i * 900 + Math.sin(f / 30 + i) * 30} cy={100} rx={120} ry={12} fill="#C9A46A" opacity={0.3} />)}</g>}
      </L>
      {(o.haze ?? noon) && <L><Haze f={f} y={40} o={0.8} /></L>}
      {noon && <Wash color="#FFE6A0" o={0.18} mode="soft-light" />}
      {noon && <Glow x={0} y={-500} r={1800} color="#FFF4D0" o={0.16} />}
      {night && <Wash color="#141038" o={0.3} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. the village on the coast, wide ----------
/** o: k, who, dhow (sails away from cue | true), dhows (moored), well (show the well on its rise), sun, cx, cw, v */
export const Shore = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'noon'] ?? 'noon';
  const tE = at(tw(o.n, o.w, 0.3));
  const away = o.dhow === true ? clamp(f / 150) : o.dhow ? fromCue(o, o.dhow, f, at, 90) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 0)} vignette={0.4}>
      <Sky k={k} horizon={-260} sun={k === 'noon' ? null : [-700, -650, 80]} />
      {k === 'noon' && <L p={0.2}><Sun x={-300} y={-880} f={f} r={110} /></L>}
      <Clouds k={k} y={-950} n={3} speed={5} />
      <L p={0.4}><Sea k={k} y={-260} rows={6} gap={46} amp={7} w={6000} />
        {o.dhow && <Dhow x={300 + away * 900} y={-240} s={0.5 * (1 - away * 0.5)} f={f} seed={2} />}
        {(o.dhows ?? true) && [-900, -400].map((x, i) => <Dhow key={i} x={x} y={-200} s={0.35} f={f} seed={i + 5} crew={0} />)}
        {Array.from({ length: 3 }, (_, i) => <Gull key={i} x={-400 + i * 500} y={-700} s={0.5} seed={i} />)}
      </L>
      <L p={0.7}>{o.well && <g><path d="M700,-150 Q1000,-330 1400,-150 Z" fill="#E2C08A" stroke="#B98A55" strokeWidth={6} /><Well x={1050} y={-250} s={0.45} f={f} /></g>}
        {[-1400, -900, -350, 250].map((x, i) => <Barjeel key={i} x={x} y={-120} s={0.75} seed={i + 21} color="#E2C9A0" tower={i % 2 === 0} />)}</L>
      <L><Ground y={40} color="#E8C894" lip="#FFE6B0" /><People who={o.who ?? []} f={f} tE={tE} />{o.jar && <Jar x={o.jx ?? 400} y={60} s={0.8} />}</L>
      {k === 'noon' && <L><Haze f={f} y={40} o={0.5} /></L>}
      {k === 'noon' && <Wash color="#FFE6A0" o={0.16} mode="soft-light" />}
      {k === 'dusk' && <Wash color="#FF8A5A" o={0.12} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. inside the house ----------
/** o: who (sleepers: 'lie'), door {x, bar (1|0), knock (cue: shakes for a while), pound (cue: shakes hard), shadow (cue: crosses crack),
 *  open (cue | number), hoof (cue)}, light (noon|dusk|night|evening), blade (a blade of light on the floor: true | cue), dust (cue),
 *  window (high window: shadow passes at cue in o.winShadow), jar, cx, cw, v */
export const Room = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.4));
  const lt = o.light ?? 'noon';
  const d = o.door ?? {};
  const shakeOf = (key: string, amp: number, dur: number) => { if (!d[key]) return 0; const t0 = at(tw(o.n, d[key], 0.4)); return f > t0 && f < t0 + dur ? amp : 0; };
  const shake = Math.max(shakeOf('knock', 5, 24), shakeOf('pound', 14, 70));
  const s0 = d.shadow ? at(tw(o.n, d.shadow === true ? undefined : d.shadow, 0.3)) : 0;
  const shadow = !d.shadow ? 0 : d.shadowStay ? clamp((f - s0) / 15) : clamp(Math.sin(clamp((f - s0) / 40) * Math.PI));
  const open = d.open === undefined ? 0 : fromCue(o, d.open, f, at, 25);
  const blade = o.blade ? fromCue(o, o.blade, f, at, 30) : 0;
  const dust = o.dust ? fromCue(o, o.dust, f, at, 40) : 0;
  const ws = o.winShadow ? clamp((f - at(tw(o.n, o.winShadow, 0.4))) / 40) : 0;
  const flick = 0.9 + Math.sin(f / 3) * 0.06;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -330, w: o.cw ?? 1600, h: (o.cw ?? 1600) * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.7}><Wall color="#C9A47A" stripe="#B8946A" floorY={60} wain="#8A6A4A" />
        {/* palm-beam ceiling */}
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-1500 + i * 260} y={-1100} width={60} height={110} fill="#6A4630" />)}
        <rect x={-1600} y={-1000} width={3200} height={30} fill="#7A5236" />
        <Window x={o.wx ?? 500} y={-760} w={220} h={160} curtain="#C9A46A">
          <g><Sky k={lt === 'night' ? 'night' : lt === 'dusk' ? 'dusk' : 'noon'} horizon={60} stars={lt === 'night'} /></g>
        </Window>
        {ws > 0 && ws < 1 && <rect x={(o.wx ?? 500) - 110 + ws * 220 - 40} y={-840} width={80} height={160} fill="#1A1210" opacity={0.85} />}
        {(o.door !== false) && <InDoor x={d.x ?? -500} y={60} s={1} f={f} bar={d.bar ?? 1} shadow={shadow} shake={shake} open={open} hoof={d.hoof ? fromCue(o, d.hoof, f, at, 15) : 0} />}
      </L>
      <L>
        <rect x={-2000} y={60} width={4000} height={1200} fill="#9A7A48" /><rect x={-2000} y={60} width={4000} height={14} fill="#B8945A" />
        <Mat x={o.mx ?? 300} y={70} w={900} />
        {blade > 0 && <path d={`M${(d.x ?? -500) + 230},60 L${(d.x ?? -500) + 260},60 L${(d.x ?? -500) + 900},240 L${(d.x ?? -500) + 700},240 Z`} fill="#FFF6DA" opacity={0.75 * blade} />}
        {o.jar && <Jar x={o.jx ?? 900} y={70} s={0.8} />}
        <People who={o.who ?? []} f={f} tE={tE} />
        {o.cloth && <rect x={(o.clothx ?? 300) - 50} y={-30} width={100} height={30} rx={8} fill="#E8F4F8" stroke="#2a1420" strokeWidth={3} opacity={0.95} />}
        {dust > 0 && dust < 1 && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-200 + i * 40 + Math.sin(i * 7) * 30} cy={-1000 + dust * (500 + (i % 4) * 140)} r={8 + (i % 3) * 4} fill="#C9A46A" opacity={1 - dust} />)}
      </L>
      {lt === 'night' && <L p={1.2}><OilLamp x={-900} y={160} s={1.4} /><Glow x={-900} y={0} r={760} color="#FFB04A" o={0.42 * flick} /></L>}
      {lt === 'noon' && <Glow x={o.wx ?? 500} y={-700} r={500} color="#FFF4D0" o={0.25} />}
      {lt === 'night' ? <Wash color="#141038" o={0.25} /> : lt === 'dusk' ? <Wash color="#FF8A5A" o={0.16} mode="soft-light" /> : <Wash color="#3A2416" o={0.18} />}
      {open > 0 && <Glow x={d.x ?? -500} y={-300} r={1400} color="#FFF6DA" o={0.35 * open} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the old well on its rise above the shore ----------
/** o: jassim ('rim' | 'sway' | 'fall' at cue | 'down' | false), hm {x, haze, stomp, gone}, maryam ('run' | 'shout' | 'kneel' | x),
 *  tracks (to the water), down (camera to the sand), cx, cw, v */
export const WellS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const fall = o.fall ? fromCue(o, o.fall, f, at, 16) : 0;
  const j = o.jassim ?? 'rim';
  const cw = o.cw ?? 2100;
  const tr = o.tracks ? (typeof o.tracks === 'string' ? fromCue(o, o.tracks, f, at, 60) : clamp(f / 60)) : 0;
  const jx = 0, rimY = -110;
  const jy = j === 'down' ? 60 : rimY + fall * 170;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.4}>
      <Sky k="noon" horizon={-120} sun={null} />
      <L p={0.2}><Sun x={-900} y={-900} f={f} r={120} /></L>
      <L p={0.45}><Sea k="noon" y={-120} rows={6} gap={46} amp={7} w={6000} />{(o.dhow ?? false) && <Dhow x={1200} y={-110} s={0.3} f={f} seed={4} />}</L>
      <L p={0.8}><path d="M-2600,60 Q-600,-200 0,-90 Q700,-20 2600,80 L2600,800 L-2600,800 Z" fill="#E2C08A" stroke="#B98A55" strokeWidth={6} /></L>
      <L>
        <Ground y={70} color="#E8C894" lip="#FFE6B0" />
        {o.tracks && <Tracks x0={200} y0={170} n={8} dx={210} t={tr} feet={false} />}
        <Well x={0} y={60} s={1} f={f} />
        {hmOf(o, f, at)}
        {j && j !== 'down' && <Puppet look={QC.jassim} pose={j === 'sway' || j === 'fall' ? { ...EMO.neutral, lids: 0.55 + Math.sin(f / 12) * 0.2, lean: Math.sin(f / 10) * 10 - fall * 30, ...G.brace, headTilt: Math.sin(f / 11) * 10 } : { ...EMO.warm, ...G.point, rhy: -420, turn: 0.4, headTilt: Math.sin(f / 30) * 4 }} x={jx - fall * 260} y={jy} s={0.72} rot={-fall * 70} frame={f} />}
        {j === 'down' && <Puppet look={QC.jassim} pose={{ ...EMO.neutral, lids: 0.7, smile: 0 }} x={-340} y={60} s={0.72} rot={-90} frame={f} />}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      <L><Haze f={f} y={60} o={0.85} /></L>
      <Wash color="#FFE6A0" o={0.18} mode="soft-light" />
      <Glow x={0} y={-500} r={1800} color="#FFF4D0" o={0.18} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. the legend as a storybook picture ----------
/** o.kind: creature (her in black, hem lifts at cue), knock (at a door), dogs (three black dogs follow), climb (on a wall),
 *  mothers (a mother tells it to children in the shade), play (children play the chasing game), dark (night room) */
export const Legend = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'creature';
  const hv = k === 'creature' ? E.soft(clamp((f - tE) / 30)) : 1;
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.65}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#2A1A12" />
      {(k === 'creature' || k === 'knock' || k === 'dogs' || k === 'climb') && <g>
        <L p={0.5}><Sky k="noon" horizon={-80} /><Sun x={600} y={-760} f={f} r={90} />{[-900, 0, 900].map((x, i) => <Barjeel key={i} x={x} y={-80} s={0.7} seed={i + 30} color="#E2C9A0" tower={i === 1} />)}</L>
        <L><Ground y={60} color="#E8C894" lip="#FFE6B0" />
          {k === 'knock' && <StreetDoor x={200} y={64} s={1} knock={Math.sin(f * 2.4) * (f % 40 < 14 ? 6 : 0)} color="#EAD3A8" />}
          {k === 'climb' ? <g transform={`translate(-200,${-260 - Math.abs(Math.sin(f / 18)) * 40}) rotate(-8)`}><rect x={-140} y={-40} width={500} height={420} fill="#E2C9A0" stroke="#2a1420" strokeWidth={5} /><Hmara x={60} y={0} f={f} s={0.9} /></g>
            : <Hmara x={k === 'knock' ? -80 : k === 'dogs' ? -500 + Math.min(f * 3, 300) : 0} y={80} f={f} s={1.15} hooves={hv} dir={k === 'knock' ? 1 : -1} />}
          {k === 'dogs' && [0, 1, 2].map((i) => <Dog key={i} x={-200 + Math.min(f * 3, 300) + i * 260} y={90} s={0.85} f={f} seed={i} />)}
        </L>
        <L><Haze f={f} y={60} o={0.6} /></L>
      </g>}
      {(k === 'mothers' || k === 'play') && <g>
        <L p={0.6}><Wall color="#C9A47A" stripe="#B8946A" floorY={60} wain="#8A6A4A" /></L>
        <L><rect x={-2000} y={60} width={4000} height={1200} fill="#9A7A48" />
          {k === 'mothers' && <People who={[['m1', 'tell', -500], [2, 'scared', 0], [3, 'listen', 300], [4, 'scared', 560]]} f={f} tE={tE} />}
          {k === 'mothers' && <g transform={`translate(-80,${-560 + Math.sin(f / 20) * 10})`}><ellipse cx={0} cy={-90} rx={200} ry={150} fill="#F4ECD8" stroke="#2a1420" strokeWidth={6} /><circle cx={-190} cy={60} r={22} fill="#F4ECD8" stroke="#2a1420" strokeWidth={5} /><Hmara x={0} y={20} f={f} s={0.3} /></g>}
          {k === 'play' && <People who={[[1, 'run', -700], [2, 'run', -300], ['k3', 'mock', 300], [4, 'run', 600]]} f={f} tE={tE} />}
        </L>
        <Wash color="#FFB04A" o={0.14} mode="soft-light" />
      </g>}
      <L p={1}><rect x={-1300} y={-1060} width={2600} height={1360} fill="none" stroke="#C9A46A" strokeWidth={26} /><rect x={-1260} y={-1020} width={2520} height={1280} fill="none" stroke="#6A4A2A" strokeWidth={8} /></L>
      <Wash color="#6A3A1A" o={0.12} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. close-ups ----------
/** o.kind: crack (the door crack: shadow at cue, hooves under it), tracks (feet and hooves in the sand), hoofonly, mouth (into the dry
 *  well, a pebble at cue), sun, hoof (a hoof strikes the ground at cue), eyes (Maryam's eyes, wide), jar (cloth and water),
 *  screen (the doorbell camera, prints at cue), step (dust on a modern doorstep, prints at cue), books (a scholar's desk), fly */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'tracks';
  const after = (d = 20) => clamp((f - tE) / d);
  const dark = k === 'crack' || k === 'mouth' || k === 'eyes';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={dark ? '#2A1A12' : '#E8C894'} /><Glow x={0} y={-300} r={800} color="#FFF4D0" o={0.25 + Math.sin(f / 18) * 0.04} /></L>
      <L>
        {k === 'crack' && <g><rect x={-1200} y={-1000} width={2400} height={1500} fill="#7A4A2A" />{[-600, -300, 300, 600].map((x, i) => <path key={i} d={`M${x},-1000 L${x},500`} stroke="#5A3420" strokeWidth={10} />)}<rect x={-30} y={-1000} width={60} height={1500} fill="#FFF6DA" /><rect x={-30} y={-1000 + 0} width={60} height={1500} fill="#1A1210" opacity={clamp(Math.sin(after(50) * Math.PI) * 1.2) * (o.stay ? 0 : 1)} />{o.stay && <rect x={-30} y={-1000} width={60} height={1500} fill="#1A1210" opacity={after(20) * 0.9} />}{(o.hoof ?? false) && <g opacity={after(25)}><rect x={-30} y={160} width={60} height={120} fill="#0E0C14" /></g>}<Glow x={0} y={-300} r={300} ry={900} color="#FFF2C0" o={0.5} /></g>}
        {k === 'tracks' && <g transform="translate(-700,-250) scale(1.4)"><rect x={-600} y={-300} width={2400} height={700} fill="#E0BE88" /><Tracks x0={-300} y0={60} n={8} dx={230} t={o.feetOnly ? 1 : after(60)} s={1.2} hooves={!o.feetOnly} /></g>}
        {k === 'hoofonly' && <g transform="translate(0,-200) scale(1.6)"><rect x={-900} y={-300} width={1800} height={700} fill="#E0BE88" /><HoofPrint x={-120} y={0} s={2.2} o={after(20)} rot={90} /><HoofPrint x={160} y={60} s={2.2} o={after(32)} rot={90} /></g>}
        {k === 'mouth' && <WellMouth f={f} drop={o.drop ? after(40) : 0} />}
        {k === 'sun' && <g><rect x={-3000} y={-2000} width={6000} height={4000} fill="#FFE6A0" /><Sun x={0} y={-350} r={220} f={f} /></g>}
        {k === 'hoof' && <g transform="translate(0,-120) scale(2)"><rect x={-900} y={0} width={1800} height={400} fill="#E0BE88" /><Hmara x={0} y={0} f={f} s={1} stomp={after(24)} /></g>}
        {k === 'eyes' && <g transform="translate(0,-320)"><rect x={-700} y={-170} width={1400} height={340} rx={40} fill="#C98A62" />{[-260, 260].map((ex, i) => <g key={i} transform={`translate(${ex},0)`}><path d="M-170,0 Q0,-130 170,0 Q0,120 -170,0 Z" fill="#F4EEE6" stroke="#0E0A12" strokeWidth={14} /><circle cx={Math.sin(f / 30) * 26} cy={0} r={52} fill="#3A2414" /><circle cx={Math.sin(f / 30) * 26 + 18} cy={-18} r={14} fill="#fff" /></g>)}<rect x={-720} y={-330} width={1440} height={150} fill="#1E3A3A" /></g>}
        {k === 'jar' && <g transform="translate(0,120) scale(1.8)"><Jar x={-200} y={0} /><g transform={`translate(150,${-120 + Math.sin(f / 12) * 20})`}><rect x={-90} y={-30} width={180} height={60} rx={10} fill="#E8F4F8" stroke="#2a1420" strokeWidth={4} />{Array.from({ length: 4 }, (_, i) => <circle key={i} cx={-60 + i * 40} cy={40 + ((f * 3 + i * 20) % 80)} r={8} fill="#7AB8D0" opacity={1 - ((f * 3 + i * 20) % 80) / 80} />)}</g></g>}
        {k === 'screen' && <g transform="translate(0,250)"><CamScreen f={f} prints={o.prints ? after(30) : 0} /></g>}
        {k === 'step' && <g transform="translate(0,-150) scale(1.5)"><rect x={-900} y={-300} width={1800} height={240} fill="#D9D2C4" /><rect x={-900} y={-60} width={1800} height={500} fill="#C9C0AE" />{Array.from({ length: 20 }, (_, i) => <circle key={i} cx={-800 + i * 85} cy={60 + (i % 3) * 60} r={4} fill="#A89A80" />)}<HoofPrint x={-110} y={80} s={1.2} o={after(30)} rot={90} /><HoofPrint x={110} y={130} s={1.2} o={after(42)} rot={90} /></g>}
        {k === 'books' && <g transform="translate(0,100)"><rect x={-900} y={-80} width={1800} height={60} fill="#8A4B2E" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-800 + i * 70} y={-80 - 160 - (i % 3) * 20} width={60} height={160 + (i % 3) * 20} fill={['#7A2E3A', '#2E4A6A', '#5A6A2E', '#8A6A2A'][i % 4]} stroke="#2a1420" strokeWidth={3} />)}<g transform={`rotate(${-4 + Math.sin(f / 50)} 450 -420)`}><rect x={140} y={-620} width={620} height={380} fill="#2a1420" /><svg x={150} y={-610} width={600} height={360} viewBox="-1100 -1000 2200 1320"><GulfMap f={f} pins={{ doha: 1, kuwait: 1, dubai: 1, bahrain: 1 }} /></svg></g><rect x={-180} y={-170} width={300} height={90} fill="#F4ECD8" stroke="#2a1420" strokeWidth={3} transform={`rotate(${3 + Math.sin(f / 40) * 2})`} /></g>}
        {k === 'fly' && <g><rect x={-1500} y={-1200} width={3000} height={1800} fill="#C9A47A" /><g transform={`translate(${Math.sin(f / 9) * 200},${-300 + Math.cos(f / 7) * 120})`}><ellipse rx={30} ry={20} fill="#1A1210" /><ellipse cx={-14} cy={-24} rx={22} ry={12} fill="#CFE6F2" opacity={0.6 + Math.sin(f * 3) * 0.3} /><ellipse cx={14} cy={-24} rx={22} ry={12} fill="#CFE6F2" opacity={0.6 - Math.sin(f * 3) * 0.3} /></g></g>}
      </L>
      <Motes o={0.35} n={14} color="#FFE3A6" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. map of the Gulf ----------
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  return (
    <Scene cam={move(f, len, { x: o.mcx ?? -100, y: o.mcy ?? -350, w: o.mw ?? 2600, h: (o.mw ?? 2600) * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><GulfMap f={f} route={0} pins={pins} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. dark card: the question ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#2A1610'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#3A2218" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#FFC27A'} o={0.2 + Math.sin(f / 20) * 0.04} /></L>
      {o.hm && <L><g opacity={0.8}><Hmara x={o.hm.x ?? 500} y={200} f={f} s={0.9} haze={0.8} /></g></L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#FFC27A" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      <Motes o={0.5} n={18} color="#FFE3A6" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.6}>
      <L p={0.3}><Sky k="noon" horizon={-100} /><Sun x={700} y={-800} f={f} r={110} />{[-1100, -400, 400, 1100].map((x, i) => <Barjeel key={i} x={x} y={-100} s={0.6} seed={i + 40} color="#D9BE92" tower={i % 2 === 0} />)}</L>
      <L p={0.7}><Ground y={40} color="#E8C894" lip="#FFE6B0" /><Hmara x={-700} y={60} f={f} s={0.65} haze={0.6} /></L>
      <L><Haze f={f} y={40} o={0.6} /></L>
      <Wash color="#3A1A0A" o={0.3} />
      <L><text x={0} y={-600} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={200} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'حمارة القايلة'}</text>
        <text x={0} y={-460} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={80} fill="#FFC27A" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'HMARAT AL-QAYLA'}</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. today: the villa street at noon ----------
/** o: who, open (the door opens at cue), kids, oldjassim (next door), tracks? (prints on the step at cue), cx, cw, v */
export const Modern = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const open = o.open ? fromCue(o, o.open, f, at, 25) : 0;
  const pr = o.prints ? fromCue(o, o.prints, f, at, 30) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -400, w: o.cw ?? 2200, h: (o.cw ?? 2200) * 0.5625 }, o.v ?? 0)} vignette={0.35}>
      <Sky k="noon" horizon={-200} />
      <L p={0.2}><Sun x={-800} y={-880} f={f} r={110} /></L>
      <L p={0.45}>{[-1800, -900, 900, 1800].map((x, i) => <g key={i}><rect x={x - 300} y={-560} width={600} height={420} fill="#E2D8C4" stroke="#2a1420" strokeWidth={4} /><rect x={x - 200} y={-480} width={160} height={120} fill="#7AB8D0" /></g>)}</L>
      <L p={0.7}><Palm x={-1300} y={-60} s={1.4} seed={3} /><Palm x={1350} y={-60} s={1.5} seed={4} dir={1} /></L>
      <L>
        <Ground y={40} color="#B8B0A0" lip="#D9D2C4" />
        <rect x={-3000} y={150} width={6000} height={300} fill="#5A5A62" />
        <Villa x={0} y={44} s={1} f={f} open={open} />
        {pr > 0 && [[-80, 100], [60, 120]].map(([px, py], i) => <HoofPrint key={i} x={px} y={py} s={0.9} o={clamp(pr * 2 - i)} rot={90} />)}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      <L><Haze f={f} y={150} o={0.6} /></L>
      <Wash color="#FFE6A0" o={0.14} mode="soft-light" />
      {words(o, at)}
    </Scene>
  );
};
export { FootPrint };
