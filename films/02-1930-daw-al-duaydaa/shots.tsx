// Daw al-Du'ayd'a: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts; the fire flickers, the ember breathes, the stars twinkle. Events land on a cue word.
import React from 'react';
import { E, clamp, kfPose } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Motes, Sky, Grass } from '../engine/nature';
import { Ground, OilLamp, Wall } from '../engine/sets';
import { Puppet, Look } from '../engine/Puppet';
import { EMO, G, run, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { GulfMap } from './darakit';
import { BlackTent, Camel, Campfire, CopperPot, DC, Dome, Dune, Dunes, Ember, KLamp, Phone, Prints, SAND, SUV, Sabkha, kid, man } from './dukit';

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
type Who = [string | number, string, number, number?]; // [cast key | 'm1' man | 'k1' child, act, x, y]
const lookOf = (c: string | number): Look => (typeof c === 'number' ? kid(c) : /^m\d+$/.test(c) ? man(+c.slice(1)) : /^k\d+$/.test(c) ? kid(+c.slice(1)) : DC[c] ?? kid(1));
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
    case 'point': return { ...EMO.shocked, ...G.reach, rhx: 230, rhy: -430, eyeX: 6, headTilt: -4 };
    case 'stare': return { ...EMO.neutral, wide: 1.2, smile: 0, eyeX: 3, headTilt: Math.sin(f / 50) * 2, ...G.behind };
    case 'look': return { ...EMO.worried, turn: 0.5, eyeX: 6, headTilt: Math.sin(f / 30) * 4, ...G.behind };
    case 'pour': return { ...EMO.warm, lhx: 40, lhy: -300, rhx: 150, rhy: -330 + Math.sin(f / 20) * 10, headTilt: 10 };
    case 'hold': return { ...EMO.scared, tremble: 0.6, lhx: -60, lhy: -240, rhx: 90, rhy: -470, headTilt: Math.sin(f / 9) * 2 };
    case 'strike': return { ...EMO.determined, lhx: -60, lhy: -260, rhx: 160, rhy: -340 + Math.abs(Math.sin(f / 5.7)) * 120 };
    case 'pull': return { ...EMO.determined, lean: -18 + Math.sin(f / 10) * 6, lhx: 120, lhy: -290, rhx: 200, rhy: -300 };
    case 'shout': return { ...EMO.scared, open: 0.9, ...G.reach, rhx: 190, rhy: -360, headTilt: Math.sin(f / 8) * 3 };
    case 'call': return { ...EMO.scared, open: 0.9, lhx: 50, lhy: -420, rhx: 110, rhy: -420 };
    case 'pray': return { ...EMO.tender, talk: 1, ...G.clasp, lids: 0.5 };
    case 'tender': return { ...EMO.tender, ...sway, ...G.reach };
    case 'hug': return { ...EMO.grieving, lhx: 120, lhy: -300, rhx: 190, rhy: -300, headTilt: 10 };
    case 'tired': return { ...EMO.neutral, lids: 0.5, smile: 0, lean: 10, ...G.brace, headTilt: 12 };
    case 'sit': return { ...EMO.neutral, wide: 1.1, smile: 0, eyeX: 2, headTilt: Math.sin(f / 50) * 2, ...G.clasp };
    case 'wave': return { ...EMO.tender, ...sway, ...G.raise, rhx: 80 + Math.sin(f / 6 + i) * 40 };
    case 'idle': return { ...EMO.neutral, ...sway, ...G.behind };
    case 'shrug': return { ...EMO.warm, shrug: 1, talk: 1, ...G.chest };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
  <g>{who.map(([c, a, x, y], i) => {
    const look = lookOf(c), ks = (look.child ? 0.72 : 1) * s, yy = y ?? 60;
    if (a === 'lie' || a === 'awake') return <Puppet key={i} look={look} pose={{ ...(a === 'awake' ? EMO.worried : EMO.neutral), lids: a === 'awake' ? 0.05 : 1, eyeX: a === 'awake' ? Math.sin(f / 40) * 5 : 0, smile: 0, open: a === 'lie' ? 0.05 + Math.sin(f / 25 + i) * 0.04 : 0 }} x={x} y={yy + Math.sin(f / 30 + i) * 3} s={ks} rot={-90} frame={f + i * 5} />;
    if (a === 'fall') return <Puppet key={i} look={look} pose={{ ...EMO.scared, ...G.brace }} x={x} y={yy} s={ks} rot={-70 * Math.abs(Math.sin(f / 22))} frame={f} />;
    if (a === 'run' || a === 'runl') {
      const dir = a === 'runl' ? -1 : 1; const r = run(f + i * 7, { dir, cps: 1.4 });
      return <Puppet key={i} look={look} pose={{ ...EMO.scared, ...r.pose }} x={x + clamp(r.dx / 1500, -0.3, 0.3) * 1500} y={yy} s={ks} frame={f + i * 5} />;
    }
    const wk = a === 'walk' || a === 'walkl' || a === 'creep' || a === 'walkh' ? walk(f + i * 9, { dir: a === 'walkl' ? -1 : 1, cps: a === 'creep' ? 0.6 : 1.0 }) : null;
    const pose = a === 'creep' ? { ...EMO.worried, ...G.behind, lean: 12 } : a === 'walkh' ? act(f, 'hold', i, tE) : act(f, wk ? 'look' : a, i, tE);
    const px = x + (wk ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 : Math.sin(f / 40 + i) * 10);
    const hold = a === 'hold' || a === 'walkh';
    return <g key={i}><Puppet look={look} pose={wk ? { ...pose, ...wk.pose, ...(hold ? { rhx: 90, rhy: -470 } : {}) } : pose} x={px} y={yy} s={ks} frame={f + i * 5} />
      {hold && <KLamp x={px + 90 * ks} y={yy - 430 * ks} s={0.9 * ks} f={f} swing={Math.sin(f / 14) * 6} />}
      {a === 'strike' && <CopperPot x={px + 260 * ks} y={yy} s={0.8 * ks} f={f} hit={1} />}
      {a === 'pour' && <path d={`M${px + 150 * ks},${yy - 300 * ks} q20,60 10,150`} stroke="#8A5A2A" strokeWidth={8} fill="none" opacity={0.8} />}
    </g>;
  })}</g>
);
// the ember: e {x, y, s, slide (cue: slides +dx away), dx, back (cue: creeps back -dx2), gone (cue), stop}
const emberOf = (o: O, e: any, f: number, at: (s: number) => number) => {
  if (!e) return null;
  const sl = e.slide ? E.inOut(fromCue(o, e.slide, f, at, e.sd ?? 40)) : 0;
  const bk = e.back ? E.inOut(fromCue(o, e.back, f, at, 50)) : 0;
  const drift = e.drift ? f * e.drift : 0;
  const gone = e.gone ? fromCue(o, e.gone, f, at, 30) : 0;
  const app = e.appear ? fromCue(o, e.appear, f, at, 25) : 1;
  return <Ember x={(e.x ?? 600) + sl * (e.dx ?? 400) - bk * (e.dx2 ?? 200) + drift} y={e.y ?? 0} s={e.s ?? 1} f={f} o={(1 - gone) * app} />;
};

// ---------- 1. the camp at night (or day / dawn) ----------
/** o: k (night|day|dawn), who, tent (x | false), lit (tent glow), fire {x, big (cue|number), s} | false, camels (n) , shaqha (pale camel, x),
 *  missing (empty gap marked), ember {x,y,s} (on the far dunes), lamp (lantern on a dune top at x), pot (pot struck, x), cx, cy, cw, v */
export const Camp = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const night = k === 'night', day = k === 'day';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2200;
  const fire = o.fire === false ? null : { x: -100, ...(o.fire ?? {}) };
  const big = fire?.big ? (typeof fire.big === 'number' ? fire.big : E.soft(fromCue(o, fire.big, f, at, 40))) : 0;
  const lampOff = o.lampOff ? fromCue(o, o.lampOff, f, at, 12) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={night ? 0.7 : 0.35}>
      <Sky k={night ? 'night' : day ? 'clear' : 'dawn'} horizon={-160} stars={night} moon={night ? [900, -820] : null} sun={day ? [-900, -760, 90] : null} />
      <L p={0.35}><Dunes y={-120} h={130} seed={3} color={night ? SAND.nightFar : day ? '#D9B47A' : SAND.dawnFar} />{emberOf(o, o.ember, f, at)}</L>
      <L p={0.6}><Dunes y={-40} h={110} seed={7} color={night ? SAND.night : day ? '#E2BC82' : SAND.dawn} />
        {o.lamp !== undefined && <KLamp x={o.lamp} y={-150} s={0.7} f={f} />}
        {day && <Grass x={-1600} y={-20} n={40} w={3200} h={40} color="#8AA65A" seed={2} />}
      </L>
      <L>
        <Ground y={60} color={night ? SAND.nightNear : day ? '#E8C894' : '#D9AE84'} lip={night ? '#7E7698' : '#FFE6B0'} />
        {day && <Grass x={-1800} y={64} n={30} w={3600} h={60} color="#7A9A4A" seed={5} />}
        {(o.tent ?? -650) !== false && <BlackTent x={o.tent ?? -650} y={64} s={o.ts ?? 1} lit={o.lit ?? (night ? 0.8 : 0)} />}
        {Array.from({ length: o.camels ?? 0 }, (_, i) => <Camel key={i} x={(o.camx ?? 700) + i * 330} y={70 - (i % 2) * 20} s={0.55} f={f} dir={i % 2 ? -1 : 1} seed={i * 3} dark={night ? 0.45 : 0} />)}
        {o.shaqha !== undefined && <Camel x={o.shaqha} y={80} s={0.8} f={f} pale dark={night ? 0.35 : 0} seed={9} />}
        {o.missing && <g opacity={clamp(f / 20)}><ellipse cx={o.missing} cy={90} rx={150} ry={24} fill="none" stroke="#FFD27A" strokeWidth={8} strokeDasharray="20 14" /></g>}
        {fire && <Campfire x={fire.x} y={64} s={fire.s ?? 1} f={f} big={big} />}
        <People who={o.who ?? []} f={f} tE={tE} />
        {o.pot !== undefined && <CopperPot x={o.pot} y={70} s={0.8} f={f} hit={1} />}
      </L>
      {night && <Wash color="#141038" o={0.32 + lampOff * 0.15} />}
      {night && fire && <Glow x={fire.x} y={-100} r={900 + big * 600} color="#FF9A3A" o={0.18 + big * 0.12} />}
      {k === 'dawn' && <Wash color="#FF9A6A" o={0.14} mode="soft-light" />}
      {day && <Wash color="#FFE6A0" o={0.12} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. the open dunes at night ----------
/** o: k (night|dawn), who (on the near dune), ember {...}, crest (the dune top a figure stands on: x, y), campfar (small camp fire far away, x),
 *  bigcamp (the camp fire high: x), lampfar (a lantern above it), prints {x0, t|cue, n, dx}, same (a sea of identical dunes), cx, cy, cw, v */
export const Desert = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const night = k === 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2400;
  const tr = o.prints ? (typeof o.prints.t === 'string' ? fromCue(o, o.prints.t, f, at, 60) : o.prints.t ?? clamp(f / 70)) : 0;
  const crestY = o.crest?.y ?? -60;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -420, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.7}>
      <Sky k={night ? 'night' : 'dawn'} horizon={-200} stars={night} moon={night ? [o.mx ?? -900, -860] : null} />
      <L p={0.25}><Dunes y={-170} h={90} seed={o.seed ?? 11} color={night ? '#3E3858' : SAND.dawnFar} /></L>
      <L p={0.45}><Dunes y={-110} h={150} seed={(o.seed ?? 11) + 4} color={night ? '#4A4366' : SAND.dawn} />{emberOf(o, o.ember, f, at)}
        {o.campfar !== undefined && <g><Campfire x={o.campfar} y={-150} s={o.bigcamp ? 0.38 : 0.3} f={f} big={o.bigcamp ? 1 : 0} />{o.lampfar && <KLamp x={o.campfar + 200} y={-330} s={0.22} f={f} />}</g>}
      </L>
      {(o.same ?? false) && <L p={0.7}>{[-1800, -600, 600, 1800].map((x, i) => <Dune key={i} x={x} y={-10 + (i % 2) * 30} w={700} color={night ? '#544C70' : '#C9A07A'} />)}</L>}
      <L>
        {o.crest ? <Dune x={o.crest.x ?? 0} y={crestY} w={o.crest.w ?? 1500} color={night ? SAND.nightNear : '#D9AE84'} /> : <Ground y={60} color={night ? SAND.night : '#D9AE84'} lip={night ? '#7E7698' : '#FFE6B0'} />}
        {o.prints && <Prints x0={o.prints.x0 ?? -900} y0={o.prints.y ?? 140} n={o.prints.n ?? 10} dx={o.prints.dx ?? 190} dy={o.prints.dy ?? 0} t={tr} color={night ? '#2E2840' : '#8A6A4A'} />}
        {o.ember2 && emberOf(o, o.ember2, f, at)}
        <People who={o.who ?? []} f={f} tE={tE} s={o.ps ?? 1} />
      </L>
      {night && <Wash color="#141038" o={0.3} />}
      {k === 'dawn' && <Wash color="#FF9A6A" o={0.16} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. the sabkha ----------
/** o: k (night|dawn), who, ember {...} over the salt, crack (cue: the crust breaks at cx), campfar (x, the far fire and lamp), camel ('stuck' | 'out' at cue),
 *  ropes (men pulling: true), cut (cross-section of crust over mud), cx, cw, v */
export const SabkhaS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const night = k === 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const cw = o.cw ?? 2300;
  const crack = o.crack ? fromCue(o, o.crack, f, at, 18) : 0;
  const out = o.out ? E.soft(fromCue(o, o.out, f, at, 60)) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: cw, h: cw * 0.5625 }, o.v ?? 0)} vignette={0.65}>
      <Sky k={night ? 'night' : 'dawn'} horizon={-120} stars={night} moon={night ? [-700, -820] : null} />
      <L p={0.3}><Dunes y={-110} h={80} seed={21} color={night ? '#3E3858' : SAND.dawnFar} />
        {o.campfar !== undefined && <g><Campfire x={o.campfar} y={-130} s={0.2} f={f} big={1} /><KLamp x={o.campfar + 180} y={-260} s={0.18} f={f} /></g>}
      </L>
      <L p={0.55}><Sabkha y={-90} night={night} f={f} />{emberOf(o, o.ember, f, at)}</L>
      <L>
        <Sabkha y={60} night={night} crack={crack} cx={o.ccx ?? 200} f={f} />
        {o.camel && <g><Camel x={o.camelx ?? 300} y={60 + (1 - out) * 100} s={0.7} f={f} pale head={-30 + out * 30} />
          {out < 1 && <path d={`M${(o.camelx ?? 300) - 320},${110} Q${o.camelx ?? 300},${70} ${(o.camelx ?? 300) + 320},${110} Q${(o.camelx ?? 300) + 320},${180} ${o.camelx ?? 300},${185} Q${(o.camelx ?? 300) - 320},${180} ${(o.camelx ?? 300) - 320},${110} Z`} fill={night ? '#3A3440' : '#6A5A4A'} stroke="#2a1420" strokeWidth={4} opacity={1 - out} />}</g>}
        {o.ropes && <path d={`M${(o.camelx ?? 300) + 150},-150 Q${(o.camelx ?? 300) + 500},${-90 + Math.sin(f / 10) * 10} ${(o.camelx ?? 300) + 900},-200`} stroke="#C9A46A" strokeWidth={10} fill="none" />}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      {o.cut && <L p={1.1}><g transform="translate(0,-260)"><rect x={-900} y={-60} width={1800} height={60} fill={night ? '#C9CCDA' : '#ECE8DC'} stroke="#2a1420" strokeWidth={5} /><rect x={-900} y={0} width={1800} height={420} fill="#4A3E3A" stroke="#2a1420" strokeWidth={5} />{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-800 + i * 200} cy={180 + Math.sin(f / 15 + i) * 20} r={30} fill="#5E504A" />)}<path d={`M${-120},-60 L-120,${-60 + clamp(fromCue(o, o.cut, f, at, 40)) * 300}`} stroke="#E8C894" strokeWidth={60} strokeLinecap="round" /></g></L>}
      {night && <Wash color="#141038" o={0.28} />}
      {k === 'dawn' && <Wash color="#FF9A6A" o={0.14} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the legend as a storybook picture ----------
/** o.kind: ember (an ember in the dark, a figure comes, it drifts back), mother (a mother tells children by a lamp), whisper (an old man whispers),
 *  lost (a walker in the dark), near (a far light looks near), embers (an old fire's embers), star (a low star), reflect (light on sand) */
export const Legend = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'ember';
  const app = clamp((f - tE) / 40);
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.65}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#1A1220" />
      {(k === 'ember' || k === 'lost' || k === 'near' || k === 'star' || k === 'reflect' || k === 'embers') && <g>
        <L p={0.5}><Sky k="night" horizon={-120} stars moon={k === 'reflect' ? [700, -700] : null} /><Dunes y={-80} h={100} seed={5} color="#3E3858" /></L>
        <L><Ground y={60} color={SAND.night} lip="#7E7698" />
          {k === 'ember' && <g><Ember x={400 + E.inOut(app) * 400} y={40} f={f} /><Puppet look={DC.mubarak} pose={{ ...EMO.worried, ...walk(f, { dir: 1, cps: 0.9 }).pose }} x={-600 + E.inOut(app) * 400} y={60} s={0.9} frame={f} /></g>}
          {k === 'lost' && <g><Puppet look={man(2)} pose={{ ...EMO.scared, ...walk(f, { dir: 1, cps: 0.8 }).pose, turn: Math.sin(f / 30) }} x={0} y={60} s={0.9} frame={f} /><Ember x={900} y={-60} s={0.6} f={f} /></g>}
          {k === 'near' && <g><Ember x={300} y={-90} s={0.5 + Math.sin(f / 30) * 0.15} f={f} /><path d="M-700,40 L250,-90" stroke="#FFD27A" strokeWidth={6} strokeDasharray="30 20" opacity={0.7} /><Puppet look={man(1)} pose={{ ...EMO.worried, ...G.reach, rhx: 220, rhy: -420 }} x={-800} y={60} s={0.9} frame={f} /></g>}
          {k === 'embers' && <g><Campfire x={0} y={60} s={0.6} f={f} glow={0.4} /></g>}
          {k === 'star' && <g><circle cx={300} cy={-140} r={26} fill="#FFE6C0" /><Glow x={300} y={-140} r={160} color="#FFB07A" o={0.5 + Math.sin(f / 10) * 0.2} /></g>}
          {k === 'reflect' && <g><Glow x={200} y={60} r={420} ry={80} color="#FFE6A0" o={0.55 + Math.sin(f / 12) * 0.15} /><Glow x={700} y={-700} r={200} color="#FFF6DA" o={0.5} /></g>}
        </L>
      </g>}
      {(k === 'mother' || k === 'whisper') && <g>
        <L p={0.6}><Wall color="#3A2A3A" stripe="#2E222E" floorY={60} wain="#2A1E2A" /></L>
        <L><rect x={-2000} y={60} width={4000} height={1200} fill="#4A3828" />
          {k === 'mother' && <People who={[['mother', 'tell', -500], [2, 'scared', 0], [3, 'listen', 300], [4, 'scared', 560]]} f={f} tE={tE} />}
          {k === 'whisper' && <People who={[['grandpa', 'warn', -250], ['m2', 'listen', 250]]} f={f} tE={tE} />}
          {k === 'mother' && <g transform={`translate(-80,${-580 + Math.sin(f / 20) * 10})`}><ellipse cx={0} cy={-90} rx={210} ry={150} fill="#2A2030" stroke="#C9A46A" strokeWidth={6} /><Ember x={0} y={-40} s={0.45} f={f} /></g>}
          <OilLamp x={900} y={160} s={1.4} /><Glow x={900} y={0} r={760} color="#FFB04A" o={0.4} />
        </L>
      </g>}
      <L p={1}><rect x={-1300} y={-1060} width={2600} height={1360} fill="none" stroke="#C9A46A" strokeWidth={26} /><rect x={-1260} y={-1020} width={2520} height={1280} fill="none" stroke="#6A4A2A" strokeWidth={8} /></L>
      <Wash color="#3A1A2A" o={0.14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. close-ups ----------
/** o.kind: ember (big, breathing), eyes (Bader's eyes, ember in them), nosmoke, pot (struck), lamp (held up, shaking), crust (a foot, crust cracks at cue),
 *  mud (wet mud under a crust), prints (one line toward white ground), noash (empty sand, no ashes), coffee (pot pours), phone (dies at cue),
 *  books (scholar's desk), stars, steps (a step counter to 100) */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'ember';
  const after = (d = 20) => clamp((f - tE) / d);
  const bright = k === 'coffee' || k === 'books' || k === 'noash' || k === 'prints';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={bright ? (k === 'books' ? '#3A2A22' : '#C9A07A') : '#120E1A'} /></L>
      <L>
        {(k === 'ember' || k === 'nosmoke') && <g><rect x={-2000} y={60} width={4000} height={1200} fill={SAND.night} /><Ember x={0} y={60} s={2.6} f={f} /></g>}
        {k === 'eyes' && <g transform="translate(0,-320)"><rect x={-700} y={-170} width={1400} height={340} rx={40} fill="#C98A62" />{[-260, 260].map((ex, i) => <g key={i} transform={`translate(${ex},0)`}><path d="M-170,0 Q0,-130 170,0 Q0,120 -170,0 Z" fill="#F4EEE6" stroke="#0E0A12" strokeWidth={14} /><circle cx={Math.sin(f / 30) * 26} cy={0} r={52} fill="#3A2414" /><circle cx={Math.sin(f / 30) * 26 + 10} cy={-6} r={16} fill="#FF5A2A" opacity={0.6 + Math.sin(f / 13) * 0.3} /></g>)}<rect x={-720} y={-330} width={1440} height={150} fill="#1A1210" /><Wash color="#FF3A1A" o={0.08} /></g>}
        {k === 'pot' && <g><rect x={-2000} y={60} width={4000} height={1200} fill={SAND.nightNear} /><CopperPot x={0} y={120} s={2.4} f={f} hit={1} /><Glow x={-600} y={-200} r={800} color="#FF9A3A" o={0.35} /><g transform={`translate(260,${-200 + Math.abs(Math.sin(f / 5.7)) * 160}) rotate(-30)`}><rect x={-20} y={-300} width={40} height={360} rx={14} fill="#6A4630" stroke="#2a1420" strokeWidth={5} /></g></g>}
        {k === 'lamp' && <g><rect x={-2000} y={60} width={4000} height={1200} fill={SAND.nightNear} /><KLamp x={Math.sin(f / 3) * 6} y={60} s={3} f={f} swing={Math.sin(f / 9) * 5} /></g>}
        {k === 'crust' && <g><rect x={-2000} y={-1200} width={4000} height={2400} fill="#120E1A" /><g transform="translate(0,-260) scale(1.4)"><Sabkha y={0} night f={f} crack={after(16)} cx={0} /><g transform={`translate(-60,${90 - (1 - after(16)) * 120})`}><path d="M-120,0 C-120,-60 80,-70 140,-20 C160,0 140,30 100,30 L-100,30 C-130,30 -130,10 -120,0 Z" fill="#B87D55" stroke="#2a1420" strokeWidth={6} /></g></g><Ember x={500} y={-420} s={0.8} f={f} /></g>}
        {k === 'mud' && <g transform="translate(0,-200) scale(1.6)"><Sabkha y={-150} night f={f} crack={0.9} cx={0} /><ellipse cx={0} cy={-20} rx={240} ry={60} fill="#2A2430" /><ellipse cx={-40} cy={-30} rx={120} ry={16} fill="#9A9AB0" opacity={0.5 + Math.sin(f / 9) * 0.2} /></g>}
        {k === 'prints' && <g><rect x={-2000} y={-600} width={4000} height={1800} fill="#D9AE84" /><rect x={300} y={-600} width={1700} height={1800} fill="#ECE8DC" opacity={0.9} /><Prints x0={-1300} y0={-200} n={12} dx={170} dy={-6} t={after(80)} s={1.4} color="#6A4A2A" /></g>}
        {k === 'noash' && <g><rect x={-2000} y={-600} width={4000} height={1800} fill="#D9AE84" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-1600 + i * 400},${-300 + (i % 3) * 120} q200,-30 400,0`} stroke="#E8C894" strokeWidth={8} fill="none" />)}<circle cx={0} cy={-150} r={200 + Math.sin(f / 15) * 10} fill="none" stroke="#FFF6DA" strokeWidth={10} strokeDasharray="30 20" opacity={0.7} /></g>}
        {k === 'coffee' && <g transform="translate(0,60)"><rect x={-2000} y={0} width={4000} height={1200} fill="#6A4A2A" /><Campfire x={-500} y={0} s={1.1} f={f} /><g transform={`translate(250,-340) rotate(${-30 + Math.sin(f / 20) * 4})`}><path d="M-80,0 Q-100,-120 -40,-170 L40,-170 Q100,-120 80,0 Z M60,-120 Q160,-160 200,-220" fill="#D9A441" stroke="#2a1420" strokeWidth={6} /></g><path d={`M313,-630 q${10 + Math.sin(f / 8) * 6},180 20,360`} stroke="#8A5A2A" strokeWidth={10} fill="none" /><path d="M260,-260 L400,-260 L380,-180 L280,-180 Z" fill="#F4F0E6" stroke="#2a1420" strokeWidth={5} /></g>}
        {k === 'phone' && <g><rect x={-2000} y={-1000} width={4000} height={2400} fill="#120E1A" /><Phone x={0} y={-300} s={1.1} f={f} dead={o.dead ? after(14) : 0} /></g>}
        {k === 'books' && <g transform="translate(0,100)"><rect x={-900} y={-80} width={1800} height={60} fill="#8A4B2E" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-800 + i * 70} y={-80 - 160 - (i % 3) * 20} width={60} height={160 + (i % 3) * 20} fill={['#7A2E3A', '#2E4A6A', '#5A6A2E', '#8A6A2A'][i % 4]} stroke="#2a1420" strokeWidth={3} />)}<g transform={`rotate(${-4 + Math.sin(f / 50)} 450 -420)`}><rect x={140} y={-620} width={620} height={380} fill="#2a1420" /><svg x={150} y={-610} width={600} height={360} viewBox="-1100 -1000 2200 1320"><GulfMap f={f} pins={{ kuwait: 1 }} /></svg></g></g>}
        {k === 'stars' && <g><Sky k="night" horizon={200} stars /><path d="M-500,-700 L-250,-600 L0,-650 L200,-520 L450,-560 M200,-520 L260,-330" stroke="#9AB0E0" strokeWidth={4} opacity={0.6} fill="none" />{[[-500, -700], [-250, -600], [0, -650], [200, -520], [450, -560], [260, -330]].map(([sx, sy], i) => <g key={i}><circle cx={sx} cy={sy} r={14} fill="#FFF6DA" /><Glow x={sx} y={sy} r={60} color="#CFE0FF" o={0.5 + Math.sin(f / 9 + i) * 0.2} /></g>)}</g>}
        {k === 'steps' && <g><rect x={-2000} y={60} width={4000} height={1200} fill={SAND.night} /><Prints x0={-1200} y0={200} n={14} dx={170} t={clamp(f / 60)} s={1.6} color="#24203A" /><Ember x={600} y={-60} s={0.9} f={f} /></g>}
      </L>
      {o.count && <Big text="" count={[0, o.count, 26]} sub={o.csub} x={0.5} y={0.1} at={at(tw(o.n, o.cwd, 0.2))} />}
      <Motes o={0.3} n={12} color="#FFB07A" />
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
      <L><GulfMap f={f} route={0} pins={pins} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. dark card: the question ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#140E1C'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#22182C" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#FF7A4A'} o={0.16 + Math.sin(f / 20) * 0.04} /></L>
      {o.ember && <L><Ember x={o.ember.x ?? 500} y={o.ember.y ?? 100} s={o.ember.s ?? 1} f={f} /></L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#FFC27A" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      <Motes o={0.45} n={16} color="#FFB07A" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.65}>
      <L p={0.3}><Sky k="night" horizon={-100} stars moon={[-700, -780]} /><Dunes y={-90} h={120} seed={4} color="#3E3858" /><Ember x={650} y={-170} s={0.6} f={f} /></L>
      <L p={0.7}><Dunes y={40} h={90} seed={9} color={SAND.night} /></L>
      <Wash color="#140A1A" o={0.3} />
      <L><text x={0} y={-600} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={200} fill="#FFF6DA" stroke="#2a1410" strokeWidth={12} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'ضوء الدعيدعة'}</text>
        <text x={0} y={-460} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={76} fill="#FF9A5A" stroke="#2a1410" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? "DAW AL-DU'AYD'A"}</text>
      </L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. today: a modern desert camp ----------
/** o: k (night|dawn), who, fire {big}, ember {...}, suv lit, cx, cw, v */
export const Modern = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = o.k ?? 'night';
  const night = k === 'night';
  const tE = at(tw(o.n, o.w, 0.3));
  const big = o.fire?.big ? (typeof o.fire.big === 'number' ? o.fire.big : E.soft(fromCue(o, o.fire.big, f, at, 40))) : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -400, w: o.cw ?? 2300, h: (o.cw ?? 2300) * 0.5625 }, o.v ?? 0)} vignette={0.5}>
      <Sky k={night ? 'night' : 'dawn'} horizon={-180} stars={night} moon={night ? [800, -820] : null} />
      <L p={0.35}><Dunes y={-130} h={130} seed={31} color={night ? SAND.nightFar : SAND.dawnFar} />{emberOf(o, o.ember, f, at)}</L>
      <L p={0.6}><Dunes y={-50} h={100} seed={37} color={night ? SAND.night : SAND.dawn} /></L>
      <L>
        <Ground y={60} color={night ? SAND.nightNear : '#D9AE84'} lip={night ? '#7E7698' : '#FFE6B0'} />
        <SUV x={o.suvx ?? -900} y={64} s={0.8} lit={night ? 1 : 0} />
        <Dome x={o.domex ?? 900} y={64} s={0.9} lit={night ? 0.8 : 0} />
        {o.fire !== false && <Campfire x={o.fx ?? 0} y={64} f={f} big={big} glow={night ? 1 : 0.4} />}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      {night && <Wash color="#141038" o={0.28} />}
      {!night && <Wash color="#FF9A6A" o={0.14} mode="soft-light" />}
      {words(o, at)}
    </Scene>
  );
};
