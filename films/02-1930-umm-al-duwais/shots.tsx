// Umm al-Duwais: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts, palms, water, smoke and fire move. Events land on a cue word.
import React from 'react';
import { E, clamp, kfPose, rnd } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Motes, Palm, Sea, Sky, SkyKey } from '../engine/nature';
import { Ground, Lamppost, OilLamp, Wall, Window } from '../engine/sets';
import { Puppet, Look } from '../engine/Puppet';
import { EMO, G, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Fire } from './gulfkit';
import { Barjeel, GulfMap } from './darakit';
import { Arish, Burner, Dallah, Drum, Duwais, Falaj, Grove, HoofPrint, Mosque, Prints, Sickle, Smoke, UC, man, wom } from './duwkit';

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
export const SEAK: Record<string, SkyKey> = { day: 'noon', noon: 'noon', peach: 'peach', storm: 'storm', night: 'night', dawn: 'dawn', dusk: 'dusk', gold: 'gold', morning: 'morning', clear: 'clear' };
const dark = (k: SkyKey) => k === 'night' || k === 'storm';

// ---------- people and their acting ----------
type Who = [string | number, string, number, number?]; // [cast key or crew index, act, x, y]
const lookOf = (c: string | number): Look => (typeof c === 'number' ? man(c) : /^w\d+$/.test(c) ? wom(+c.slice(1)) : UC[c] ?? man(1));
const act = (f: number, a: string, i: number, tE: number) => {
  const sway = { headTilt: Math.sin(f / 22 + i) * 4 };
  switch (a) {
    case 'talk': return { ...EMO.warm, ...sway, talk: 1, ...(i % 2 ? G.chest : G.point) };
    case 'tell': return { ...EMO.determined, ...sway, talk: 1, ...kfPose(f, [[0, G.raise], [30, G.point], [60, G.chest], [90, G.raise]]) };
    case 'warn': return { ...EMO.worried, ...sway, talk: 1, ...G.point, browIn: 6 };
    case 'watch': return { ...EMO.worried, ...sway, turn: 0.6, eyeX: 4, ...G.behind };
    case 'listen': return { ...EMO.worried, headTilt: 8 + Math.sin(f / 30) * 3, eyeX: 4, ...G.chin };
    case 'scared': return { ...EMO.scared, ...sway, tremble: 1, ...G.protect };
    case 'shock': return { ...kfPose(f, [[0, EMO.worried], [Math.max(1, tE), EMO.shocked]]), ...sway, ...G.face };
    case 'recite': return { ...EMO.determined, lids: 0.6, talk: 1, ...G.clasp, headTilt: Math.sin(f / 40) * 2 };
    case 'sing': return { ...EMO.happy, talk: 1, ...kfPose(f, [[0, G.raise], [40, G.cheer], [80, G.raise]]), headTilt: Math.sin(f / 12) * 8 };
    case 'pull': return { ...EMO.determined, lean: -10 + Math.sin(f / 5) * 4, ...G.reach, lhy: -280, rhy: -300, tremble: 0.6 };
    case 'laugh': return { ...EMO.happy, open: 0.7 + Math.sin(f / 4) * 0.2, ...G.belly, headTilt: Math.sin(f / 6 + i) * 6 };
    case 'grieve': return { ...EMO.grieving, ...sway, ...G.chest };
    case 'tender': return { ...EMO.tender, ...sway, ...G.reach };
    case 'wave': return { ...EMO.tender, ...sway, ...G.raise, rhx: 80 + Math.sin(f / 6 + i) * 40 };
    case 'cheer': return { ...EMO.happy, ...G.cheer, headTilt: Math.sin(f / 8 + i) * 6 };
    case 'sleepw': return { ...EMO.neutral, lids: 0.8, smile: 0, ...G.reach, lhy: -330, rhy: -330 };
    case 'tied': return { ...EMO.scared, ...G.behind, tremble: 0.7, headTilt: Math.sin(f / 9 + i) * 6 };
    case 'stare': return { ...EMO.neutral, wide: 1.2, smile: 0, eyeX: 3, headTilt: Math.sin(f / 50) * 2, ...G.behind };
    case 'count': return { ...EMO.worried, talk: 1, ...G.point, rhx: 120 + Math.sin(f / 8) * 60 };
    case 'give': return { ...EMO.tender, ...G.reach };
    case 'dance': return { ...EMO.happy, ...kfPose(f + i * 11, [[0, G.raise], [12, G.cheer], [24, G.raise]]), lean: Math.sin(f / 6 + i) * 8, headTilt: Math.sin(f / 6 + i) * 8 };
    case 'sniff': return { ...EMO.worried, headTilt: 10 + Math.sin(f / 12) * 6, eyeX: Math.sin(f / 25) * 5, ...G.chin, browUp: 6 };
    case 'back': return { ...EMO.scared, lids: 0.3, talk: 1, ...G.clasp, tremble: 0.5 };
    case 'yawn': return { ...EMO.neutral, open: 0.5 + Math.sin(f / 20) * 0.3, lids: 0.5, ...G.point };
    case 'rules': return { ...EMO.determined, talk: 1, ...G.point, rhy: -330 - Math.abs(Math.sin(f / 18)) * 40 };
    case 'downlook': return { ...EMO.scared, headTilt: 18, eyeY: 6, lids: 0.35, ...G.protect, tremble: 0.7 };
    case 'bismillah': return { ...EMO.scared, talk: 1, wide: 1.2, ...G.clasp, tremble: 0.8 };
    case 'hug': return { ...EMO.grieving, tear: 0.6, ...G.reach, lhx: 120, rhx: 160 };
    case 'climb': return { ...EMO.determined, ...G.reach, lhy: -360 - Math.sin(f / 8) * 30, rhy: -330 + Math.sin(f / 8) * 30 };
    case 'sit': return { ...EMO.neutral, wide: 1.15, smile: 0, eyeX: 2, headTilt: Math.sin(f / 50) * 2, ...G.clasp };
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
  <g>{who.map(([c, a, x, y], i) => {
    if (a === 'lie' || a === 'sick') return <Puppet key={i} look={lookOf(c)} pose={{ ...(a === 'sick' ? EMO.scared : EMO.neutral), lids: a === 'sick' ? 0.3 : 1, tremble: a === 'sick' ? 1 : 0, smile: 0 }} x={x} y={(y ?? 60) + Math.sin(f / 30 + i) * 3} s={s} rot={-90} frame={f + i * 5} />;
    const wk = a === 'walk' || a === 'sleepw' || a === 'back' || a === 'walkr' ? walk(f + i * 9, { dir: a === 'walkr' ? 1 : a === 'back' ? (x > 0 ? 1 : -1) : x > 0 ? -1 : 1, cps: a === 'sleepw' || a === 'back' ? 0.55 : 1.1 }) : null;
    const pose = act(f, a === 'walkr' ? 'walk' : a, i, tE);
    return <Puppet key={i} look={lookOf(c)} pose={wk ? { ...pose, ...wk.pose, ...(a === 'sleepw' ? { lhy: -330, rhy: -330, lhx: -110, rhx: 110 } : {}) } : pose} x={x + (wk ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 : Math.sin(f / 40 + i) * 10)} y={y ?? 60} s={(lookOf(c).child ? 0.95 : 1) * s} frame={f + i * 5} />;
  })}</g>
);

// time 0..1 of an option given as true (from the start), a cue word (from that word) or a number
const fromCue = (o: O, v: any, f: number, at: (s: number) => number, d = 20, fr = 0.45): number => {
  if (v === undefined || v === false) return 0;
  if (typeof v === 'number') return v;
  if (v === true) return 1;
  return clamp((f - at(tw(o.n, String(v), fr))) / d);
};

// ---------- 1. the palm grove lane at night ----------
/** o: k (night|dawn|day), who, moon (true | cue word: comes out from the cloud), still (wind drops: true or cue word),
 *  smoke {x, y, dir, grow (cue word)}, duw {x, hooves, blade, old, gone, scream, s} (each true, a number or a cue word),
 *  minaret (village mosque far off, lit), prints {t | cue word, x0}, down (camera tilts down to the ground over the shot),
 *  men (day search party), cx, cw, v */
export const Lane = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'night'] ?? 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const night = dark(k);
  const moonOut = o.moon === undefined ? 0 : fromCue(o, o.moon, f, at, 30);
  const still = o.still === undefined ? 0 : fromCue(o, o.still, f, at, 20);
  const wind = 0.12 * (1 - still);
  const cw = o.cw ?? 2100;
  let cam: Cam = move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: cw, h: cw * 0.5625 }, o.v ?? 0);
  if (o.down) { const u = E.soft(clamp(f / Math.max(30, len * 0.8))); cam = { ...cam, y: cam.y + u * 300, w: cam.w * (1 - u * 0.35), h: cam.h * (1 - u * 0.35) }; }
  const d = o.duw;
  const dv = (key: string) => (d ? fromCue(o, d[key], f, at, key === 'old' ? 40 : 18) : 0);
  const gone = dv('gone');
  const pr = o.prints ? (typeof o.prints.t === 'string' ? fromCue(o, o.prints.t, f, at, 40) : o.prints.t ?? clamp(f / 40)) : 0;
  const sm = o.smoke;
  const tree = night ? '#16203A' : undefined, tree2 = night ? '#0C1222' : undefined;
  return (
    <Scene cam={cam} shake={0} vignette={night ? 0.7 : 0.4}>
      <Sky k={k} horizon={-120} stars={night} moon={night ? [o.mx ?? 600, -760] : null} sun={night ? null : [-700, -650, 80]} />
      {night && <g opacity={1 - moonOut}><ellipse cx={(o.mx ?? 600) + moonOut * 400} cy={-760} rx={260} ry={90} fill="#1E2440" /><ellipse cx={(o.mx ?? 600) + 120 + moonOut * 400} cy={-720} rx={200} ry={70} fill="#262C4A" /></g>}
      {!night && <Clouds k={k} y={-900} n={3} speed={6} />}
      {o.minaret && <L p={0.3}><Mosque x={o.minx ?? -1100} y={-110} s={0.35} lit={1} /></L>}
      <L p={0.45}><Grove y={-110} n={11} s={1.1} dark={tree} seed={3} wind={wind} /></L>
      <L p={0.7}><Grove y={-40} n={7} s={1.5} dark={tree} seed={9} wind={wind} /></L>
      <L p={0.85}><Ground y={0} color={night ? '#4A4260' : '#D9B77E'} lip={night ? '#5E5478' : '#F2D49A'} /><Falaj y={-6} f={f} night={night} /></L>
      <L>
        <Ground y={70} color={night ? '#3E3652' : '#CFAE76'} lip={night ? '#544A6E' : '#E8C98E'} />
        {o.prints && <Prints x0={o.prints.x0 ?? -700} y0={150} n={o.prints.n ?? 8} dx={180} t={pr} wet={!night} s={night ? 1.3 : 1} />}
        {d && <Duwais x={d.x ?? 500} y={80} f={f} s={d.s ?? 1} hooves={dv('hooves')} blade={dv('blade')} old={dv('old')} o={1 - gone} scream={dv('scream')} dir={d.dir ?? -1} />}
        <People who={o.who ?? []} f={f} tE={tE} />
        {sm && <Smoke x={sm.x ?? -1600} y={sm.y ?? -60} f={f} len={sm.len ?? 2600} dir={sm.dir ?? 1} t={sm.grow ? 0.15 + 0.85 * fromCue(o, sm.grow, f, at, 50) : 1} o={sm.o ?? 0.75} />}
      </L>
      <L p={1.35}><Palm x={-1350} y={240} s={2.6} dark={tree2} wind={wind} seed={21} /><Palm x={1450} y={260} s={2.8} dark={tree2} wind={wind} seed={22} dir={1} /></L>
      {night && moonOut > 0 && <Glow x={(o.mx ?? 600) * 0.6} y={-300} r={1400} color="#9CC4FF" o={0.18 * moonOut} />}
      {night && <Wash color="#141038" o={0.34 - 0.08 * moonOut} />}
      {gone > 0 && d && <L><Smoke x={(d.x ?? 500) - 100} y={-200} f={f} len={700} dir={1} t={gone} o={0.6 * (1 - gone * 0.5)} w={60} color="#B8B0C8" /></L>}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. the village by day, dusk or now ----------
/** o: k, who, climb (Rashid up a palm), door (Moza at the door: true), houses, modern (lit road and lamps), burner (at the door) */
export const Village = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'morning'] ?? 'morning';
  const tE = at(tw(o.n, o.w, 0.3));
  const night = dark(k);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: o.cy ?? -380, w: o.cw ?? 2100, h: (o.cw ?? 2100) * 0.5625 }, o.v ?? 0)} vignette={0.45}>
      <Sky k={k} horizon={-150} stars={night} moon={night ? [700, -760] : null} sun={night ? null : [-700, -650, 80]} />
      {!night && <Clouds k={k} y={-900} n={4} speed={8} />}
      <L p={0.4}><Grove y={-130} n={12} s={0.9} dark={night ? '#16203A' : undefined} seed={5} /></L>
      <L p={0.65}>
        {o.modern ? [-1300, -700, 0, 700, 1300].map((x, i) => <Barjeel key={i} x={x} y={-30} s={0.8} seed={i + 2} lit={night ? 0.9 : 0} color="#EDE2CC" tower={i % 2 === 0} />)
          : [-1350, -800, 800, 1350].map((x, i) => <Arish key={i} x={x} y={-30} s={0.85} seed={i + 1} lit={night ? 0.6 : 0} />)}
        {!o.modern && <Mosque x={-80} y={-30} s={0.55} lit={night ? 1 : 0} />}
      </L>
      <L><Ground y={40} color={o.modern ? '#8A8A92' : '#E2C08A'} lip={o.modern ? '#A8A8B0' : '#F6DCA6'} />
        {o.modern && <g><rect x={-3000} y={120} width={6000} height={60} fill="#3A3A44" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-2900 + ((i * 520 - f * 4) % 6000 + 6000) % 6000} y={146} width={160} height={10} fill="#E8E2C8" />)}{[-1100, -300, 500, 1300].map((x, i) => <g key={i}><Lamppost x={x} y={100} s={1.2} on /><Glow x={x} y={-260} r={300} color="#FFD98A" o={night ? 0.4 : 0.1} /></g>)}</g>}
        {!o.modern && <Falaj y={160} f={f} />}
        {o.climb && <g><Palm x={o.px ?? 500} y={60} s={2.2} seed={7} /><g transform={`translate(${(o.px ?? 500) - 40},${-520 - Math.abs(Math.sin(f / 20)) * 60})`}><Puppet look={UC.rashid} pose={act(f, 'climb', 0, tE)} x={0} y={0} s={0.9} frame={f} /><ellipse cx={40} cy={-200} rx={90} ry={24} fill="none" stroke="#8A6A3A" strokeWidth={10} /></g></g>}
        {o.door && <g><rect x={-560} y={-210} width={160} height={250} fill="#4A3020" stroke="#2a1420" strokeWidth={5} /></g>}
        {o.burner && <Burner x={o.bx ?? -260} y={80} s={1} f={f} />}
        <People who={o.who ?? []} f={f} tE={tE} />
      </L>
      {o.warm && <Wash color="#FFB04A" o={0.2} mode="soft-light" />}
      {night && <Wash color="#141038" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. inside the house at night ----------
/** o: who, lamp (flickers; out: dies at cue), burner, day */
export const Room = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.4));
  const flick = 0.9 + Math.sin(f / 3) * 0.06 + Math.sin(f / 7.3) * 0.05;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.7}><Wall color="#8A6A4A" stripe="#7A5A3E" floorY={60} wain="#5A3E2A" />
        <Window x={o.wx ?? 420} y={-560} w={460} h={420} curtain="#5A2E4A">
          <g><Sky k={o.day ? 'morning' : 'night'} horizon={60} stars={!o.day} moon={o.day ? null : [60, -120]} /><Grove y={100} n={5} s={0.5} dark={o.day ? undefined : '#16203A'} seed={2} /></g>
        </Window>
      </L>
      <L><rect x={-2000} y={60} width={4000} height={60} fill="#7A2E3A" opacity={0.85} />{o.burner && <Burner x={o.bx ?? 300} y={110} s={0.9} f={f} />}<People who={o.who ?? []} f={f} tE={tE} /></L>
      <L p={1.25}><OilLamp x={o.lampx ?? -700} y={160} s={1.6} /><Glow x={o.lampx ?? -700} y={0} r={760} color="#FFB04A" o={0.42 * flick} /></L>
      {!o.day && <Wash color="#141038" o={0.22} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the wedding ----------
/** o: who (dancers etc.), drums (n), fire (dies after cue when o.dying), coffee, empty */
export const Wedding = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const die = o.dying ? clamp((f - tE) / 50) : 0;
  const who: Who[] = o.who ?? [[1, 'dance', -700], ['rashid', 'dance', -250], ['khalfan', 'laugh', 200], [4, 'dance', 650]];
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 2000, h: (o.cw ?? 2000) * 0.5625 }, o.v ?? 0)} vignette={0.6}>
      <Sky k="night" horizon={-180} stars moon={[-800, -760]} />
      <L p={0.45}><Grove y={-160} n={10} s={1} dark="#16203A" seed={4} /></L>
      <L p={0.65}>{[-1200, 1200].map((x, i) => <Arish key={i} x={x} y={-50} s={0.8} seed={i + 5} lit={0.8 * (1 - die)} />)}{(o.lanterns ?? true) && [-600, 0, 600].map((x, i) => <g key={i} opacity={1 - die}><path d={`M${x - 300},-520 Q${x},-460 ${x + 300},-520`} stroke="#3A2A22" strokeWidth={4} fill="none" /><Glow x={x} y={-480} r={200} color="#FFD98A" o={0.5} /><circle cx={x} cy={-480} r={16} fill="#FFE3A6" /></g>)}</L>
      <L><Ground y={40} color="#B89A6A" lip="#D8BA8A" />
        <Glow x={0} y={-40} r={900} color="#FF8A3A" o={(0.45 + Math.sin(f / 4) * 0.05) * (1 - die * 0.8)} />
        {!o.empty && <People who={who} f={f} tE={tE} />}
        <g transform={`translate(0,${150}) scale(${1 - die * 0.7})`}><Fire x={0} y={0} s={1.3} f={f} /></g>
        {(o.drums ?? 3) > 0 && Array.from({ length: o.drums ?? 3 }, (_, i) => <Drum key={i} x={-900 + i * 900} y={-300} s={0.8} f={f} seed={i} />)}
        {o.coffee && <g><Dallah x={-450} y={200} s={1.1} /><Dallah x={500} y={210} s={0.9} rot={-6} /><g>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-120 + i * 60} cy={230} rx={24} ry={10} fill="#6A3A1E" />)}</g></g>}
      </L>
      <Motes o={0.6 * (1 - die)} n={20} color="#FFB04A" />
      <Wash color="#141038" o={0.2 + die * 0.2} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. by the fire: grandmothers tell the tale, old Rashid and his grandson ----------
/** o: who (default old women), smoke (a ribbon comes out of the palms toward the fire after cue), boy */
export const Fireside = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const who: Who[] = o.who ?? [['oldwoman', 'tell', -380], ['w1', 'listen', 120], ['grandson', 'listen', 480]];
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -380, w: o.cw ?? 1900, h: (o.cw ?? 1900) * 0.5625 }, o.v ?? 0)} vignette={0.66}>
      <Sky k="night" horizon={-200} stars moon={[800, -780]} />
      <L p={0.45}><Grove y={-180} n={10} s={1.1} dark="#16203A" seed={8} /></L>
      <L p={0.65}>{[-1300, -800].map((x, i) => <Arish key={i} x={x} y={-60} s={0.7} seed={i + 4} lit={0.5} />)}</L>
      <L><Ground y={40} color="#B89A6A" lip="#D8BA8A" /><Glow x={-100} y={-60} r={720} color="#FF8A3A" o={0.45 + Math.sin(f / 4) * 0.05} />
        <People who={who} f={f} tE={tE} />
        <Fire x={-100} y={140} s={1.3} f={f} />
        {o.smoke && <Smoke x={1700} y={-120} f={f} len={1700} dir={-1} t={0.1 + 0.9 * clamp((f - tE) / 70)} o={0.7} />}
      </L>
      <Motes o={0.6} n={20} color="#FFB04A" />
      <Wash color="#141038" o={0.24} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. the legend as a storybook picture ----------
/** o.kind: beauty (the woman on a road), turn (she turns old at cue), road (asks a man), man (the silent man by the falaj),
 *  sea | house | desert (her sisters), gallery (all three) */
export const Legend = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const k = o.kind ?? 'beauty';
  const old = k === 'turn' ? clamp((f - tE) / 30) : 0;
  const panel = (kind: string, x: number, s: number, key: number) => (
    <g key={key} transform={`translate(${x},0) scale(${s})`}>
      {kind === 'sea' && <g><rect x={-500} y={-900} width={1000} height={1200} fill="#16203A" /><Sea k="night" y={-250} rows={5} gap={50} amp={8} w={1000} />{[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={-150} rx={(60 + ((f * 2 + i * 70) % 210)) * 1.5} ry={(60 + ((f * 2 + i * 70) % 210)) * 0.4} fill="none" stroke="#BFE0E6" strokeWidth={6} opacity={1 - ((f * 2 + i * 70) % 210) / 210} />)}</g>}
      {kind === 'house' && <g><rect x={-500} y={-900} width={1000} height={1200} fill="#1E1830" /><Arish x={0} y={150} s={1.4} lit={0.8} seed={3} /><g transform={`translate(260,150) rotate(${Math.sin(f / 20) * 8})`}><path d="M-80,-60 Q0,30 80,-60" stroke="#C9A46A" strokeWidth={14} fill="none" /></g></g>}
      {kind === 'desert' && <g><rect x={-500} y={-900} width={1000} height={1200} fill="#1A1E3A" /><circle cx={200} cy={-600} r={60} fill="#EAF3FF" /><path d="M-500,0 Q-200,-200 0,-60 Q250,-220 500,-40 L500,300 L-500,300 Z" fill="#8A6A8A" />{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-300 + i * 110} cy={60 + (i % 2) * 20} rx={18} ry={10} fill="#5A4A6A" opacity={clamp((f - i * 8) / 10)} />)}</g>}
    </g>
  );
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.7}>
      <rect x={-3000} y={-2500} width={6000} height={5000} fill="#100C1E" />
      {(k === 'beauty' || k === 'turn' || k === 'road') && <g>
        <L p={0.5}><Sky k="night" horizon={-80} stars moon={[600, -760]} /><Grove y={-80} n={9} s={1.2} dark="#16203A" seed={11} /></L>
        <L><Ground y={60} color="#3E3652" lip="#544A6E" />
          <Duwais x={k === 'road' ? 350 : 0} y={80} f={f} s={1.15} old={old} blade={k === 'turn' ? old : 0} scream={old} />
          {k === 'road' && <Puppet look={man(2)} pose={act(f, 'walk', 0, 0)} x={-500 + Math.min(f * 3, 300)} y={60} frame={f} />}
          <Smoke x={-1500} y={-120} f={f} len={1800} dir={1} o={0.6} />
        </L>
        {old > 0 && <Wash color="#2A0A10" o={0.35 * old} />}
      </g>}
      {k === 'man' && <g>
        <L p={0.5}><Sky k="dawn" horizon={-80} /><Grove y={-80} n={9} s={1.2} seed={13} /></L>
        <L><Ground y={60} color="#CFAE76" lip="#E8C98E" /><Falaj y={-20} f={f} />
          <Puppet look={man(6)} pose={act(f, 'sit', 0, 0)} x={0} y={60} frame={f} />
          {[[-600, 'w2'], [-900, 3], [550, 5], [850, 'w3']].map(([x, c], i) => <Puppet key={i} look={typeof c === 'number' ? man(c) : wom(3)} pose={act(f, i % 2 ? 'worried' : 'watch', i, 0)} x={x as number} y={70} s={0.9} frame={f + i * 7} />)}
        </L>
        <Wash color="#FFB04A" o={0.18} mode="soft-light" />
      </g>}
      {(k === 'sea' || k === 'house' || k === 'desert') && <L>{panel(k, 0, 1.6, 0)}</L>}
      {k === 'gallery' && <L>{['sea', 'house', 'desert'].map((p, i) => <g key={i} opacity={clamp((f - i * 10) / 12)}><g transform="translate(0,-220)">{panel(p, -780 + i * 780, 0.6, i)}</g><rect x={-780 + i * 780 - 310} y={-770} width={620} height={740} fill="none" stroke="#C9A46A" strokeWidth={14} /></g>)}</L>}
      {k !== 'gallery' && <L p={1}><rect x={-1300} y={-1060} width={2600} height={1360} fill="none" stroke="#C9A46A" strokeWidth={26} /><rect x={-1260} y={-1020} width={2520} height={1280} fill="none" stroke="#6A4A2A" strokeWidth={8} /></L>}
      <Wash color="#3A2A60" o={0.22} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. close-ups ----------
/** o.kind: hooves (hem lifts at cue), sickle, eyes (kohl eyes, no blink), prints, burner, dallah, face (her face turns at cue), ground */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'sickle';
  const after = (d = 20) => clamp((f - tE) / d);
  const nightBg = k === 'hooves' || k === 'eyes' || k === 'face' || k === 'sickle' || k === 'ground';
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={0.66}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={nightBg ? '#1A1830' : '#4A2E24'} /><Glow x={0} y={-300} r={800} color={nightBg ? '#9CC4FF' : '#FFD98A'} o={0.25 + Math.sin(f / 18) * 0.04} /></L>
      <L>
        {k === 'hooves' && <g transform="translate(0,-20) scale(2.6)"><rect x={-600} y={0} width={1200} height={300} fill="#5A5060" />{[0, 1, 2].map((i) => <path key={i} d={`M-600,${10 + i * 16} L600,${10 + i * 16}`} stroke="#4A4252" strokeWidth={3} />)}<Duwais x={0} y={0} f={f} s={1} hooves={E.soft(after(30))} /></g>}
        {k === 'ground' && <g transform="translate(0,-100) scale(1.6)"><rect x={-900} y={-300} width={1800} height={700} fill="#4A4260" /><HoofPrint x={-120} y={0} s={2} o={after(20)} rot={90} wet /><HoofPrint x={140} y={50} s={2} o={after(30)} rot={90} wet /></g>}
        {k === 'sickle' && <g transform={`translate(-150,${-150 + Math.sin(f / 20) * 10})`}><Sickle x={0} y={0} s={1.6} rot={-20 + Math.sin(f / 30) * 6} f={f} /></g>}
        {k === 'eyes' && <g transform="translate(0,-320)"><rect x={-700} y={-170} width={1400} height={340} rx={40} fill="#E2B48E" />{[-260, 260].map((ex, i) => <g key={i} transform={`translate(${ex},0)`}><path d="M-170,0 Q0,-120 170,0 Q0,110 -170,0 Z" fill="#F4EEE6" stroke="#0E0A12" strokeWidth={18} /><circle cx={Math.sin(f / 40) * 10} cy={0} r={62} fill="#2A1208" /><circle cx={Math.sin(f / 40) * 10 + 20} cy={-20} r={16} fill="#fff" /><path d="M-190,-10 L-240,-50" stroke="#0E0A12" strokeWidth={14} /></g>)}<rect x={-720} y={-300} width={1440} height={150} fill="#0B0910" /></g>}
        {k === 'face' && <g transform="translate(0,300) scale(2.2)"><Duwais x={0} y={0} f={f} s={1} old={after(30)} scream={after(30)} /></g>}
        {k === 'prints' && <g transform="translate(-700,-150) scale(1.4)"><rect x={-600} y={-300} width={2200} height={700} fill="#A88A5E" /><Prints x0={-300} y0={0} n={8} dx={220} t={after(60)} wet s={1.4} /><rect x={1200} y={-300} width={400} height={700} fill="#5AB0C8" /></g>}
        {k === 'burner' && <g transform="translate(0,100) scale(2.2)"><Burner x={0} y={0} f={f} /></g>}
        {k === 'dallah' && <g transform="translate(0,100) scale(2.2)"><Dallah x={-150} y={0} /><Dallah x={180} y={10} s={0.8} rot={-8} /></g>}
      </L>
      <Motes o={0.4} n={14} color={nightBg ? '#CFE0FF' : '#FFE3A6'} />
      {nightBg && <Wash color="#141038" o={0.22} />}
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
    <Scene cam={move(f, len, { x: o.mcx ?? 200, y: o.mcy ?? -200, w: o.mw ?? 3400, h: (o.mw ?? 3400) * 0.5625 }, o.v ?? 0)} vignette={0.3}>
      <L><GulfMap f={f} route={0} pins={pins} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. dark card: the question, the mask, the empty road ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.35));
  const slip = o.mask ? clamp((f - tE) / 30) : 0;
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.62}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#120E20'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#1E1830" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#B89AE0'} o={0.2 + Math.sin(f / 20) * 0.04} /></L>
      {o.road && <L><circle cx={600} cy={-650} r={60} fill="#EAF3FF" /><Glow x={600} y={-650} r={400} color="#9CC4FF" o={0.4} /><path d="M-500,400 L-50,-200 L50,-200 L500,400 Z" fill="#4A4466" stroke="#6A6488" strokeWidth={6} /><path d={`M0,${400 - ((f * 6) % 600)} L0,${340 - ((f * 6) % 600)}`} stroke="#8A84A0" strokeWidth={10} /><Grove y={-200} n={8} s={0.8} dark="#1E2A48" seed={17} /></L>}
      {o.mask && <L><g transform="translate(0,-300)"><ellipse rx={260} ry={340} fill="#0B0910" /><path d="M-200,-120 Q0,-200 200,-120 L170,200 Q0,300 -170,200 Z" fill="#F0E0CC" stroke="#2a1420" strokeWidth={8} transform={`translate(${slip * 60},${slip * 260}) rotate(${slip * 18})`} opacity={1 - slip * 0.6} /><g transform={`translate(${slip * 60},${slip * 260}) rotate(${slip * 18})`} opacity={1 - slip * 0.6}>{[-80, 80].map((ex, i) => <path key={i} d={`M${ex - 50},-40 Q${ex},-80 ${ex + 50},-40`} stroke="#2a1420" strokeWidth={10} fill="none" />)}<path d="M-60,120 Q0,170 60,120" stroke="#B5473C" strokeWidth={12} fill="none" /></g>{slip > 0.3 && [-90, 90].map((ex, i) => <circle key={i} cx={ex} cy={-40} r={22} fill="#E0321E" opacity={(slip - 0.3) / 0.7} />)}</g></L>}
      {o.smoke && <L><Smoke x={-1500} y={-250} f={f} len={3000} dir={1} o={0.6} /></L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#B89AE0" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      <Motes o={0.5} n={18} color="#E9E2F2" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><Sky k="night" horizon={-100} stars moon={[700, -760]} /><Grove y={-100} n={11} s={1} dark="#16203A" seed={6} /></L>
      <L p={0.7}><Duwais x={-700} y={40} f={f} s={0.6} /><Smoke x={-1600} y={-80} f={f} len={3200} dir={1} o={0.55} /></L>
      <L><text x={0} y={-600} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={200} fill="#F4EEE6" stroke="#0a0a1a" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'أم الدويس'}</text>
        <text x={0} y={-460} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={80} fill="#B89AE0" stroke="#0a0a1a" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'UMM AL-DUWAIS'}</text>
      </L>
      <Wash color="#141038" o={0.28} />
      {words(o, at)}
    </Scene>
  );
};
