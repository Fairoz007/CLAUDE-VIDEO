// Bu Darya: shot templates. Each template is a factory: T(options) -> Shot, so one drawing serves many beats.
// Every shot moves the camera, every figure acts, the sea and the lanterns move. Events land on a cue word.
import React from 'react';
import { E, clamp, kfPose, rnd } from '../engine/core';
import { Shot, PARTS, cue, useShot } from '../engine/time';
import { Cam, Glow, L, Scene, Wash } from '../engine/stage';
import { Clouds, Gull, Motes, Sea, Sky, SkyKey } from '../engine/nature';
import { Ground, Lantern, OilLamp, Wall, Window } from '../engine/sets';
import { Puppet, Look } from '../engine/Puppet';
import { EMO, G, walk } from '../engine/acting';
import { ARAB, Big, NameCard, Stamp, Tag } from '../engine/text';
import { camAt } from './common';
import { Fire } from './gulfkit';
import { Barjeel, GulfMap, Under } from './darakit';
import { BC, Creature, DebtPaper, DeepShadow, Fog, Footprint, Ghais, LegendBeast, MastNear, NoseClip, Oysters, Pearl, Planks, Rail, Rings, Sambuq, Shell, WebHand, crew, woman } from './bukit';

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
const SEAK: Record<string, SkyKey> = { day: 'noon', noon: 'noon', peach: 'peach', storm: 'storm', night: 'night', dawn: 'dawn', dusk: 'dusk', gold: 'gold', morning: 'morning', clear: 'clear' };
const dark = (k: SkyKey) => k === 'night' || k === 'storm';

// ---------- people and their acting ----------
type Who = [string | number, string, number, number?]; // [cast key or crew index, act, x, y]
const lookOf = (c: string | number): Look => (typeof c === 'number' ? crew(c) : c.startsWith('w') && /^w\d+$/.test(c) ? woman(+c.slice(1)) : BC[c] ?? crew(1));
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
    default: return { ...EMO.warm, ...sway, talk: i % 2 };
  }
};
const People: React.FC<{ who: Who[]; f: number; tE: number; s?: number }> = ({ who, f, tE, s = 1 }) => (
  <g>{who.map(([c, a, x, y], i) => {
    if (a === 'lie' || a === 'sick') return <Puppet key={i} look={lookOf(c)} pose={{ ...(a === 'sick' ? EMO.scared : EMO.neutral), lids: a === 'sick' ? 0.3 : 1, tremble: a === 'sick' ? 1 : 0, smile: 0 }} x={x} y={(y ?? 60) + Math.sin(f / 30 + i) * 3} s={s} rot={-90} frame={f + i * 5} />;
    const wk = a === 'walk' || a === 'sleepw' ? walk(f + i * 9, { dir: x > 0 ? -1 : 1, cps: a === 'sleepw' ? 0.6 : 1.1 }) : null;
    const pose = act(f, a, i, tE);
    return <Puppet key={i} look={lookOf(c)} pose={wk ? { ...pose, ...wk.pose, ...(a === 'sleepw' ? { lhy: -330, rhy: -330, lhx: -110, rhx: 110 } : {}) } : pose} x={x + (wk ? clamp(wk.dx / 1200, -0.25, 0.25) * 1200 : Math.sin(f / 40 + i) * 10)} y={y ?? 60} s={(lookOf(c).child ? 0.95 : 1) * s} frame={f + i * 5} />;
  })}</g>
);

// ---------- 1. on the dhow's deck ----------
/** o: k sky, who [[cast, act, x, y?]], sail full|dead|furled, lamps n, out (lantern dies at cue w), fog 0..1, call (rings on the
 *  water from cue), beast {hands, rise} (from cue), rope (Hamad's rope over the rail; tug: shakes after cue), shells, prints, tilt */
export const Deck = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'night'] ?? 'night';
  const tE = at(tw(o.n, o.w, 0.35));
  const after = (d = 20) => clamp((f - tE) / d);
  const night = dark(k);
  const tilt = (o.tilt ? after(30) * 7 : 0) + Math.sin(f / 26) * 1.2;
  const c: Cam = { x: o.cx ?? 0, y: -300, w: o.cw ?? 2000, h: (o.cw ?? 2000) * 0.5625 };
  const cam = move(f, len, c, o.v ?? 0); cam.r = (cam.r ?? 0) + tilt;
  const lampO = o.out ? 1 - after(8) : 1;
  const fog = typeof o.fog === 'number' ? o.fog : o.fog === 'grow' ? after(60) : 0;
  const clip = `rc${o.n}_${Math.round(start * 10)}`;
  const yR = -120;
  const beastT = o.beast ? after(o.beast.slow ?? 50) : 0;
  return (
    <Scene cam={cam} shake={o.shakeOn && f > tE && f < tE + 20 ? 18 : 0} vignette={night ? 0.65 : 0.4}>
      <Sky k={k} horizon={-160} stars={night && !fog} sun={k === 'noon' || k === 'peach' || k === 'gold' || k === 'morning' ? [700, -700, 80] : null} />
      {!night && <Clouds k={k} y={-900} n={4} speed={o.still ? 2 : 10} />}
      <L p={0.35}><Sea k={k} y={-160} rows={5} gap={44} amp={o.still ? 1.5 : 6} />
        {o.call && <Rings x={o.callx ?? -300} y={-110} f={f} t0={tE} s={0.8} />}
        {o.fleet && [0, 1].map((i) => <Sambuq key={i} x={-1400 + i * 1900 + f * 0.6} y={-150} s={0.16} f={f} seed={i + 4} lit={night ? 1 : 0} sail={o.sail ?? 'full'} />)}
      </L>
      <defs><clipPath id={clip}><rect x={-3000} y={-3000} width={6000} height={3000 + yR - 20} /></clipPath></defs>
      {o.beast && <L p={0.8}><g clipPath={`url(#${clip})`}><Creature x={o.beast.x ?? -500} y={yR - 30} f={f} rise={o.beast.rise ? E.soft(clamp(beastT * 1.4 - 0.4)) * o.beast.rise : 0} s={0.9} /></g></L>}
      <L p={0.8}><Rail y={yR} /><Planks y={30} />
        {o.beast && <Creature x={o.beast.x ?? -500} y={yR - 30} f={f} hands={(o.beast.hands ?? 1) * beastT} s={0.9} />}
      </L>
      <L p={0.85}><MastNear x={o.mastx ?? 760} y={60} f={f} sail={o.sail ?? 'full'} ropes={o.tied ? 4 : 0} /></L>
      {(o.lamps ?? (night ? 1 : 0)) > 0 && <L p={0.9}>{Array.from({ length: o.lamps ?? 1 }, (_, i) => { const lx = (o.lx ?? -60) + i * 900; return <g key={i}><path d={`M${lx},-900 L${lx},-560`} stroke="#3A2A22" strokeWidth={6} /><g opacity={lampO}><Glow x={lx} y={-500} r={520} color="#FFB04A" o={(night ? 0.55 : 0.15) * (0.9 + Math.sin(f / 5 + i) * 0.1)} /></g><Lantern x={lx} y={-560} s={1.2} seed={i + 1} o={0.25 + 0.75 * lampO} /></g>; })}</L>}
      {o.shells && <L p={0.95}>{Array.from({ length: 11 }, (_, i) => <g key={i} opacity={clamp((f - i * 4) / 10)}><Shell x={-1300 + i * 190} y={120 + Math.sin(i) * 10} s={0.9} rot={i * 9} /></g>)}</L>}
      {o.prints && <L p={0.95}>{Array.from({ length: 8 }, (_, i) => <Footprint key={i} x={-900 + i * 200} y={60 + i * 18 - (i % 2) * 40} s={0.8} o={0.9 * clamp((f - i * 6) / 10)} flip={i % 2 === 1} />)}</L>}
      {o.rope && <L p={1}><path d={`M${(o.rope.x ?? 300) + 70},-300 Q${(o.rope.x ?? 300) - 200},${-200 + (o.tug ? Math.sin(f / 2) * 30 * after(4) : 0)} ${(o.rope.x ?? 300) - 420},${yR - 26}`} stroke="#D9B98A" strokeWidth={12} fill="none" /></L>}
      <L><People who={o.who ?? []} f={f} tE={tE} /></L>
      {o.tied && <L p={1.02}>{(o.who ?? []).filter((w: Who) => w[1] === 'tied').map((w: Who, i: number) => <path key={i} d={`M${w[2] - 90},-250 L${w[2] + 90},-230 M${w[2] - 90},-150 L${w[2] + 90},-170`} stroke="#C9A46A" strokeWidth={12} />)}</L>}
      {fog > 0 && <L p={1.1}><Fog f={f} o={fog} y={-260} n={14} seed={o.n} /></L>}
      {night && <Wash color="#141038" o={o.out ? 0.25 + 0.3 * after(8) : 0.28} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 2. the dhow at sea, wide ----------
/** o: k, sail, lit, fog, call (rings), shadow (under the hull), fleet (ships sailing), still, coast (Sur houses), tilt, far */
export const SeaView = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'night'] ?? 'night';
  const tE = at(tw(o.n, o.w, 0.3));
  const night = dark(k);
  const fog = typeof o.fog === 'number' ? o.fog : o.fog === 'grow' ? clamp((f - tE) / 60) : 0;
  const c: Cam = { x: o.cx ?? 0, y: o.cy ?? -380, w: o.cw ?? 2400, h: (o.cw ?? 2400) * 0.5625 };
  return (
    <Scene cam={move(f, len, c, o.v ?? 0)} vignette={night ? 0.6 : 0.35}>
      <Sky k={k} horizon={-120} stars={night && !fog} sun={k === 'noon' || k === 'peach' || k === 'gold' || k === 'morning' || k === 'dawn' ? [700, -560, 90] : null} />
      {!night && <Clouds k={k} y={-900} n={5} speed={o.still ? 2 : 10} />}
      {o.coast && <L p={0.3}>{[-1500, -1150, -800].map((x, i) => <Barjeel key={i} x={x} y={-120} s={0.4} seed={i + 2} lit={night ? 0.8 : 0} />)}</L>}
      <L p={0.35}><Sea k={k} y={-120} rows={5} gap={44} amp={o.still ? 1.5 : 7} /></L>
      {o.fleet && <L p={0.5}>{[0, 1, 2].map((i) => <Sambuq key={i} x={-1300 + i * 900 + f * (o.fleetDir ?? 1) * 2.2} y={-110 + i * 20} s={0.22} f={f} seed={i + 2} sail="full" />)}</L>}
      <L p={0.7}>
        {o.shadow && <ellipse cx={(o.sx ?? 0) + Math.sin(f / 50) * 120} cy={150} rx={900} ry={140} fill="#04101A" opacity={0.6 * clamp((f - tE) / 30)} />}
        {o.call && <Rings x={o.callx ?? 600} y={60} f={f} t0={tE} s={1.2} />}
        {o.ship !== false && <Sambuq x={(o.sx ?? 0) + (o.sail === 'full' ? f * (o.sdir ?? 1) * 1.2 : 0)} y={60} s={o.far ? 0.45 : 0.85} f={f} sail={o.sail ?? 'full'} lit={o.lit ?? (night ? 1 : 0)} tilt={o.tilt ? clamp((f - tE) / 30) * 6 : 0} dir={o.dir ?? 1} crew={o.crew ?? 5} />}
      </L>
      <L p={1.3}><Sea k={k} y={260} rows={3} gap={90} amp={o.still ? 3 : 12} /></L>
      {fog > 0 && <L p={1.1}><Fog f={f} o={fog} y={-200} n={16} seed={o.n} /></L>}
      {o.gulls && <L p={0.4}>{[0, 1, 2].map((i) => <Gull key={i} x={-500 + i * 200} y={-700 + i * 50} s={0.8} seed={i} />)}</L>}
      {night && <Wash color="#141038" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 3. under water ----------
/** o: dark 0..1, descend (diver sinks at the start), shadow, hand (webbed hand reaches at cue), tug (rope shakes after cue), reach (diver picks), two, look */
export const Below = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.4));
  const after = (d = 20) => clamp((f - tE) / d);
  const dy = o.descend ? -700 + E.soft(clamp(f / Math.max(40, len * 0.6))) * 700 : 0;
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -100, w: 2100, h: 1180 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><Under f={f} dark={o.dark ?? 0.3} /></L>
      {o.shadow && <L p={0.6}><DeepShadow x={o.shx ?? -300} y={300} f={f} o={clamp((f - tE + 20) / 30)} s={1.2} /></L>}
      <L p={0.8}><Oysters y={420} f={f} dark={o.dark ?? 0.3} /></L>
      <L>
        {o.two && <Ghais x={-600} y={120 + dy * 0.6} f={f + 30} s={0.8} reach={0.5 + Math.sin(f / 15) * 0.5} />}
        {o.diver !== false && <Ghais x={o.dx ?? 200} y={80 + dy} f={f} s={1} tug={o.tug ? after(4) : o.tugs ? (Math.sin(f / 5) > 0.6 ? 1 : 0) : 0} reach={o.reach ? 0.5 + Math.sin(f / 12) * 0.5 : o.hand ? 0 : 0.2} look={o.look ?? 0} />}
        {o.hand && <WebHand x={o.hx ?? -200} y={o.hy ?? 300} f={f} reach={E.soft(after(o.slow ?? 40))} s={1} rot={o.hrot ?? -8} />}
      </L>
      {o.pearl && <L p={1.1}><Pearl x={500} y={-200} r={40} f={f} /></L>}
      <Wash color={o.cold ? '#0A2A44' : '#0E3A48'} o={o.cold ? 0.45 : 0.25} />
      <Motes o={0.35} n={16} color="#CFF7F2" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 4. the beach at Sur ----------
/** o: k, who, ships (dhows at sea: 'leave' sail away, 'come' arrive, 'moored'), dot (one ship far away), warm (gold memory tint) */
export const Beach = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const k = SEAK[o.k ?? 'morning'] ?? 'morning';
  const tE = at(tw(o.n, o.w, 0.3));
  const night = dark(k);
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -360, w: o.cw ?? 2100, h: (o.cw ?? 2100) * 0.5625 }, o.v ?? 0)} vignette={0.45}>
      <Sky k={k} horizon={-200} stars={night} sun={night ? null : [-700, -650, 80]} />
      {!night && <Clouds k={k} y={-900} n={4} speed={8} />}
      <L p={0.3}><Sea k={k} y={-200} rows={4} gap={40} amp={5} />
        {o.ships === 'leave' && [0, 1, 2].map((i) => <Sambuq key={i} x={-200 + i * 600 + f * 3} y={-190 + i * 10} s={0.2 - f * 0.0003} f={f} seed={i} />)}
        {o.ships === 'come' && [0, 1].map((i) => <Sambuq key={i} x={900 + i * 500 - f * 3} y={-170 + i * 14} s={0.24 + f * 0.0004} f={f} seed={i + 1} dir={-1} />)}
        {o.ships === 'moored' && [0, 1, 2].map((i) => <Sambuq key={i} x={-300 + i * 650} y={-180} s={0.22} f={f} seed={i + 3} sail="furled" />)}
        {o.dot && <Sambuq x={600 + f * 0.6} y={-205} s={Math.max(0.02, 0.12 - f * 0.0006)} f={f} />}
      </L>
      <L p={0.6}>{o.town !== false && [-1400, -1000, -600].map((x, i) => <Barjeel key={i} x={x} y={-40} s={0.75} seed={i + 1} lit={night ? 0.7 : 0} tower={i !== 1} />)}</L>
      <L><Ground y={40} color="#E7C48A" lip="#FFE6B0" />
        {o.boats && <g>{[0, 1].map((i) => <g key={i} transform={`translate(${700 + i * 520},${120}) rotate(-4) scale(0.35)`}><Sambuq x={0} y={0} f={0} sail="furled" crew={0} /></g>)}</g>}
        {o.shoulders ? <g>
          <Puppet look={BC.father} pose={{ ...EMO.happy, ...G.raise, lhy: -440, rhy: -440, lhx: -60, rhx: 60, headTilt: Math.sin(f / 10) * 5 }} x={(o.fx ?? 0) + Math.sin(f / 25) * 40} y={80} frame={f} />
          <Puppet look={BC.boy} pose={{ ...EMO.happy, ...G.cheer, open: 0.5 }} x={(o.fx ?? 0) + Math.sin(f / 25) * 40} y={-330 + Math.abs(Math.sin(f / 6)) * -14} s={0.7} legs={false} frame={f + 3} />
        </g> : <People who={o.who ?? []} f={f} tE={tE} />}
      </L>
      <L p={1.3} blur={2}><Sea k={k} y={340} rows={2} gap={80} amp={10} /></L>
      {o.warm && <Wash color="#FFB04A" o={0.22} mode="soft-light" />}
      {night && <Wash color="#141038" o={0.25} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 5. a room by the sea at night ----------
/** o: who, shut (shutters close at cue), lamp (lamp lights at cue), day */
export const Room = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.4));
  const shut = o.shut ? E.soft(clamp((f - tE) / 18)) : 0;
  const lamp = o.lamp ? clamp((f - tE) / 10) : 1;
  const k: SkyKey = o.day ? 'morning' : 'night';
  return (
    <Scene cam={move(f, len, { x: o.cx ?? 0, y: -420, w: 1700, h: 956 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.7}><Wall color="#6A4A3A" stripe="#5A3A2E" floorY={60} wain="#4A2A22" />
        <Window x={o.wx ?? 380} y={-560} w={620} h={520} curtain="#2E5E7E">
          <g><Sky k={k} horizon={-60} stars={!o.day} /><Sea k={k} y={-60} rows={3} gap={40} amp={o.still ? 1.5 : 5} />{o.call && <Rings x={0} y={40} f={f} t0={0} s={0.4} />}</g>
        </Window>
        {[-1, 1].map((sd) => <rect key={sd} x={(o.wx ?? 380) + sd * (330 - shut * 160) - 160} y={-560 - 270} width={320} height={540} fill="#7A4B2E" stroke="#2a1420" strokeWidth={6} opacity={shut} />)}
      </L>
      <L>{o.debt && <DebtPaper x={-560} y={-200} s={0.5} rot={-6} />}<People who={o.who ?? []} f={f} tE={tE} /></L>
      <L p={1.25}><g opacity={0.3 + 0.7 * lamp}><OilLamp x={o.lampx ?? -700} y={160} s={1.6} /></g><Glow x={o.lampx ?? -700} y={0} r={700} color="#FFB04A" o={0.35 * lamp} /></L>
      {!o.day && <Wash color="#141038" o={0.3 - 0.12 * lamp} />}
      {words(o, at)}
    </Scene>
  );
};

// ---------- 6. old men tell the tale by a fire ----------
export const Elders = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const who: Who[] = o.who ?? [['old', 'tell', -380], [3, 'listen', 120], [5, 'listen', 520]];
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.65}>
      <Sky k="night" horizon={-200} stars />
      <L p={0.3}><Sea k="night" y={-200} rows={4} gap={40} amp={3} /></L>
      <L p={0.6}>{[-1300, -900].map((x, i) => <Barjeel key={i} x={x} y={-60} s={0.7} seed={i + 4} lit={0.6} />)}</L>
      <L><Ground y={40} color="#B89A6A" lip="#D8BA8A" /><Glow x={-100} y={-60} r={700} color="#FF8A3A" o={0.45 + Math.sin(f / 4) * 0.05} />
        <People who={who} f={f} tE={tE} />
        <Fire x={-100} y={140} s={1.3} f={f} />
      </L>
      <Motes o={0.6} n={20} color="#FFB04A" />
      <Wash color="#141038" o={0.22} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 7. the legend, as a storybook picture ----------
/** o: beast (rises from the sea), climb (a hand on a small ship), call (rings), sick */
export const Legend = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const up = E.soft(clamp((f - tE + 10) / 40));
  return (
    <Scene cam={move(f, len, { x: 0, y: -380, w: 2000, h: 1125 }, o.v ?? 0)} vignette={0.7}>
      <Sky k="night" horizon={-60} stars />
      <L p={0.4}><Sea k="night" y={-60} rows={5} gap={50} amp={8} /></L>
      {o.ship && <L p={0.6}><Sambuq x={o.beast ? 700 : 0} y={-40} s={o.beast ? 0.4 : 0.7} f={f} lit={1} sail="dead" /></L>}
      {o.beast && <L p={0.7}><g clipPath={`url(#lg${o.n})`}><LegendBeast x={o.bx ?? -300} y={200 + (1 - up) * 700} f={f} s={0.9} /></g><defs><clipPath id={`lg${o.n}`}><rect x={-3000} y={-3000} width={6000} height={3020} /></clipPath></defs></L>}
      {o.climb && <L p={0.8}><Creature x={-180} y={-60} f={f} hands={up} rise={0} s={0.5} /></L>}
      {o.call && <L p={0.6}><Rings x={-200} y={0} f={f} t0={0} s={1.4} /></L>}
      <L p={1.2}><Sea k="night" y={160} rows={3} gap={90} amp={14} /></L>
      {/* storybook frame */}
      <L p={1}><rect x={-1300} y={-1060} width={2600} height={1360} fill="none" stroke="#C9A46A" strokeWidth={26} /><rect x={-1260} y={-1020} width={2520} height={1280} fill="none" stroke="#6A4A2A" strokeWidth={8} /></L>
      <Wash color="#3A2A60" o={0.25} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 8. close-ups of things ----------
/** o.kind: clip | stone | pearls | wrist | ankle | shells | debt */
export const Prop = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.3));
  const k = o.kind ?? 'clip';
  const after = (d = 20) => clamp((f - tE) / d);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1500, h: 845 }, o.v ?? 0)} vignette={0.65}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.wet ? '#3A5A60' : '#4A2E24'} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-3000,${-1200 + i * 200} L3000,${-1200 + i * 200 + Math.sin(i) * 30}`} stroke={o.wet ? '#2E4A50' : '#3A2218'} strokeWidth={10} />)}<Glow x={0} y={-300} r={800} color="#FFD98A" o={0.35 + Math.sin(f / 18) * 0.04} /></L>
      <L>
        {k === 'clip' && <g transform={`translate(0,${-300 + Math.sin(f / 20) * 10}) rotate(${Math.sin(f / 30) * 6})`}><NoseClip x={0} y={0} s={2.2} /></g>}
        {k === 'stone' && <g><g transform={`translate(-300,${-200 + Math.sin(f / 18) * 6})`}><ellipse rx={260} ry={180} fill="#6A6A72" stroke="#2a1420" strokeWidth={8} /><path d="M-240,0 Q0,-60 240,0" stroke="#D9B98A" strokeWidth={22} fill="none" /></g><g transform="translate(420,-260)"><NoseClip x={0} y={0} s={1.2} /></g><g transform="translate(360,40)"><path d="M-160,-80 L160,-80 L120,140 L-120,140 Z" fill="#C9A46A" stroke="#2a1420" strokeWidth={6} /></g></g>}
        {k === 'pearls' && <g>{Array.from({ length: o.many ? 9 : 4 }, (_, i) => <g key={i} opacity={clamp((f - i * 5) / 8)}><Pearl x={-480 + (i % 5) * 240} y={-380 + Math.floor(i / 5) * 220 + Math.sin(f / 15 + i) * 6} r={50} f={f} /></g>)}{o.hands && <path d="M-800,200 Q-200,40 0,120 Q200,40 800,200 L800,600 L-800,600 Z" fill="#A8704C" stroke="#2a1420" strokeWidth={8} />}</g>}
        {k === 'wrist' && <g transform={`translate(0,${-260 + Math.sin(f / 25) * 8})`}><path d="M-1000,-60 Q-300,-90 120,-70 L140,70 Q-300,90 -1000,60 Z" fill="#B87D55" stroke="#2a1420" strokeWidth={8} /><path d="M150,-60 Q300,-40 330,10 Q300,60 150,60 Z" fill="#B87D55" stroke="#2a1420" strokeWidth={8} />{[-80, -40, 0].map((x, i) => <path key={i} d={`M${x},-90 Q${x + 20},0 ${x},90`} stroke="#D9B98A" strokeWidth={22} fill="none" />)}<path d={`M0,90 Q100,260 ${300 + Math.sin(f / 10) * 20},420 L${520 + Math.sin(f / 10) * 20},560`} stroke="#D9B98A" strokeWidth={20} fill="none" /><path d={`M${500 + Math.sin(f / 10) * 20},540 l40,10 l-14,16 l30,8`} stroke="#D9B98A" strokeWidth={10} fill="none" /></g>}
        {k === 'ankle' && <g transform="translate(0,-240)"><path d="M-900,-120 L120,-120 Q300,-120 420,40 L700,80 Q760,160 640,180 L-900,180 Z" fill="#B87D55" stroke="#2a1420" strokeWidth={8} />{[-200, -120, -40, 40].map((x, i) => <ellipse key={i} cx={x} cy={0} rx={24} ry={90} fill="#3A5A9A" opacity={0.75 * after(30)} transform={`rotate(12 ${x} 0)`} />)}</g>}
        {k === 'shells' && <g>{Array.from({ length: 9 }, (_, i) => <g key={i} opacity={clamp((f - i * 5) / 8)}><Shell x={-800 + i * 200} y={-200 + Math.sin(i * 0.9) * 30} s={2} rot={i * 11} /></g>)}</g>}
        {k === 'debt' && <g transform={`translate(0,${-300 + Math.sin(f / 30) * 6}) rotate(${-3 + Math.sin(f / 40) * 2})`}><DebtPaper x={0} y={0} s={1.2} /></g>}
      </L>
      <Motes o={0.4} n={14} />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 9. map of the coasts ----------
export const MapS = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tE = at(tw(o.n, o.w, 0.2));
  const pins: Record<string, number> = {};
  (o.pins ?? []).forEach((p: string, i: number) => { pins[p] = E.back(clamp((f - tE - i * 8) / 12)); });
  return (
    <Scene cam={move(f, len, { x: 200, y: -200, w: 3400, h: 1912 }, o.v ?? 0)} vignette={0.3}>
      <L><GulfMap f={f} route={0} pins={pins} /></L>
      {words(o, at)}
    </Scene>
  );
};

// ---------- 10. dark card: numbers, the question ----------
export const Card = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, o.v ?? 0)} vignette={0.6}>
      <L p={0.4}><rect x={-3000} y={-2000} width={6000} height={4000} fill={o.bg ?? '#0C1824'} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-3000,${-1300 + i * 190} C-900,${-1280 + i * 190 + Math.sin(f / 40 + i) * 20} 900,${-1330 + i * 190} 3000,${-1300 + i * 190}`} stroke="#16283A" strokeWidth={30} fill="none" />)}<Glow x={0} y={-300} r={900} color={o.glow ?? '#7AD0D8'} o={0.22 + Math.sin(f / 20) * 0.04} /></L>
      {o.ship && <L><g transform={`translate(0,${-160 + Math.sin(f / 30) * 10}) scale(0.5)`}><Sambuq x={0} y={0} f={f} lit={1} sail="dead" /></g></L>}
      {o.eyes && <L p={0.8}><g transform="translate(0,-300)">{[-90, 90].map((ex, i) => <circle key={i} cx={ex} cy={0} r={34 * (0.85 + Math.sin(f / 7) * 0.1)} fill="#F4FBF6" opacity={clamp(f / 20)} />)}</g><Fog f={f} o={0.8} y={-300} n={10} seed={o.n} /></L>}
      {o.people && <L>{Array.from({ length: o.people }, (_, i) => <g key={i} transform={`translate(${-900 + (i % 10) * 200},${-520 + Math.floor(i / 10) * 200}) scale(0.5)`} opacity={clamp((f - i * 0.8) / 6) * (o.missing && i === o.people - 1 ? 0.25 + 0.15 * Math.sin(f / 5) : 1)}><circle cx={0} cy={-200} r={60} fill={o.missing && i === o.people - 1 ? 'none' : '#E9DCC0'} stroke="#E9DCC0" strokeWidth={8} strokeDasharray={o.missing && i === o.people - 1 ? '18 14' : undefined} /><path d="M-90,0 Q-80,-120 0,-120 Q80,-120 90,0 Z" fill={o.missing && i === o.people - 1 ? 'none' : '#E9DCC0'} stroke="#E9DCC0" strokeWidth={8} strokeDasharray={o.missing && i === o.people - 1 ? '18 14' : undefined} /></g>)}</L>}
      {o.q && <L><text x={0} y={-150} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={620} fill="#7AD0D8" stroke="#2a1420" strokeWidth={18} opacity={clamp(f / 10)} transform={`rotate(${Math.sin(f / 15) * 4} 0 -350)`}>?</text></L>}
      <Motes o={0.5} n={18} color="#CFF7F2" />
      {words(o, at)}
    </Scene>
  );
};

// ---------- 11. title ----------
export const Title = (o: O): Shot => ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  return (
    <Scene cam={move(f, len, { x: 0, y: -300, w: 1900, h: 1070 }, 0)} vignette={0.7}>
      <L p={0.3}><Sky k="night" horizon={-100} stars /><Sea k="night" y={-100} rows={4} gap={40} amp={2} /></L>
      <L p={0.6}><g transform={`translate(500,${-60 + Math.sin(f / 30) * 8}) scale(0.35)`}><Sambuq x={0} y={0} f={f} lit={1} sail="dead" /></g><Rings x={-300} y={-40} f={f} t0={0} s={0.7} /></L>
      <L><text x={0} y={-600} textAnchor="middle" fontFamily={ARAB} fontWeight={900} fontSize={200} fill="#EAF6F2" stroke="#0a1a24" strokeWidth={10} paintOrder="stroke" opacity={clamp(f / 10)}>{o.ar ?? 'بو دريا'}</text>
        <text x={0} y={-460} textAnchor="middle" fontFamily="Alfa Slab One" fontSize={80} fill="#7AD0D8" stroke="#0a1a24" strokeWidth={8} paintOrder="stroke" opacity={clamp((f - 8) / 10)} letterSpacing={6}>{o.en ?? 'BU DARYA · LORD OF THE SEA'}</text>
      </L>
      <L p={1.1}><Fog f={f} o={0.7} y={-150} n={10} seed={3} /></L>
      <Wash color="#141038" o={0.25} />
      {words(o, at)}
    </Scene>
  );
};
